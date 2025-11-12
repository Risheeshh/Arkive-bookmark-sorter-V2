const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const User = require('../models/User');
const Bookmark = require('../models/Bookmark');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
});

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { displayName, bio, preferences } = req.body;
    
    const updates = {};
    if (displayName !== undefined) updates.displayName = displayName;
    if (bio !== undefined) updates.bio = bio;
    if (preferences !== undefined) updates.preferences = preferences;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ user });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Upload profile image
router.post('/profile/image', auth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    // Convert buffer to base64
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(dataURI, {
      folder: 'bookmark-sorter/profiles',
      transformation: [
        { width: 400, height: 400, crop: 'fill', gravity: 'face' },
        { quality: 'auto' }
      ]
    });

    // Update user profile
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profileImage: result.secure_url },
      { new: true }
    ).select('-password');

    res.json({ 
      user,
      message: 'Profile image updated successfully' 
    });
  } catch (error) {
    console.error('Image upload error:', error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

// Get user statistics
router.get('/stats', auth, async (req, res) => {
  try {
    // Get bookmark statistics
    const bookmarkStats = await Bookmark.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$genre',
          count: { $sum: 1 },
          totalVisits: { $sum: '$stats.visits' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    // Get total bookmarks and visits
    const totalBookmarks = await Bookmark.countDocuments({ user: req.user._id });
    const totalVisits = await Bookmark.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, total: { $sum: '$stats.visits' } } }
    ]);

    // Get favorite bookmarks count
    const favoriteCount = await Bookmark.countDocuments({
      user: req.user._id,
      'stats.isFavorite': true
    });

    // Get recent activity
    const recentBookmarks = await Bookmark.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    // Get most visited bookmarks
    const mostVisited = await Bookmark.find({ user: req.user._id })
      .sort({ 'stats.visits': -1 })
      .limit(5);

    // Get monthly trends for the last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await Bookmark.aggregate([
      { 
        $match: { 
          user: req.user._id,
          createdAt: { $gte: sixMonthsAgo }
        } 
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      bookmarkStats,
      totalBookmarks,
      totalVisits: totalVisits[0]?.total || 0,
      favoriteCount,
      recentBookmarks,
      mostVisited,
      monthlyTrends
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to fetch user statistics' });
  }
});

// Get user activity timeline
router.get('/activity', auth, async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    const activity = await Bookmark.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select('title url genre createdAt stats.visits stats.isFavorite');

    res.json(activity);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

// Delete user account
router.delete('/account', auth, async (req, res) => {
  try {
    // Delete all user's bookmarks
    await Bookmark.deleteMany({ user: req.user._id });
    
    // Delete user account
    await User.findByIdAndDelete(req.user._id);

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete account' });
  }
});

// Change password
router.put('/password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new password are required' });
    }

    // Verify current password
    const user = await User.findById(req.user._id);
    const isPasswordValid = await user.comparePassword(currentPassword);
    
    if (!isPasswordValid) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Failed to update password' });
  }
});

module.exports = router; 