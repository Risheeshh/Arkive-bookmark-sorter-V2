const express = require('express');
const Bookmark = require('../models/Bookmark');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all bookmarks for user
router.get('/', auth, async (req, res) => {
  try {
    const { genre, search, sort = 'createdAt', order = 'desc' } = req.query;
    
    let query = { user: req.user._id };
    
    // Filter by genre
    if (genre && genre !== 'all') {
      query.genre = genre;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { domain: { $regex: search, $options: 'i' } }
      ];
    }
    
    const bookmarks = await Bookmark.find(query)
      .sort({ [sort]: order === 'desc' ? -1 : 1 })
      .limit(100);
    
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookmarks' });
  }
});

// Get bookmarks by genre
router.get('/genre/:genre', auth, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      user: req.user.id,
      genre: req.params.genre
    });
    res.json(bookmarks);
  } catch (error) {
    console.error('Error fetching bookmarks by genre:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get favorite bookmarks
router.get('/favorites', auth, async (req, res) => {
  try {
    const bookmarks = await Bookmark.getFavorites(req.user._id);
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch favorite bookmarks' });
  }
});

// Get most visited bookmarks
router.get('/most-visited', auth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const bookmarks = await Bookmark.getMostVisited(req.user._id, parseInt(limit));
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch most visited bookmarks' });
  }
});

// Create new bookmark
router.post('/', auth, async (req, res) => {
  try {
    const {
      url,
      title,
      description,
      genre,
      favicon,
      image,
      domain,
      metadata,
      tags
    } = req.body;

    if (!url || !title || !genre || !domain) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const bookmark = new Bookmark({
      user: req.user._id,
      url,
      title,
      description,
      genre,
      favicon,
      image,
      domain,
      metadata,
      tags: tags || []
    });

    await bookmark.save();

    // Update user's total bookmarks count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'stats.totalBookmarks': 1 }
    });

    res.status(201).json(bookmark);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Failed to create bookmark' });
  }
});

// Update bookmark
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const bookmark = await Bookmark.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!bookmark) {
      return res.status(404).json({ error: 'Bookmark not found' });
    }

    res.json(bookmark);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }
    res.status(500).json({ error: 'Failed to update bookmark' });
  }
});

// Delete bookmark
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const bookmark = await Bookmark.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!bookmark) {
      return res.status(404).json({ error: 'Bookmark not found' });
    }

    // Update user's total bookmarks count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'stats.totalBookmarks': -1 }
    });

    res.json({ message: 'Bookmark deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete bookmark' });
  }
});
router.patch('/:id', auth, async (req, res) => {
  try {
    const bookmark = await Bookmark.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: { genre: req.body.genre } },
      { new: true }
    );
    
    if (!bookmark) {
      return res.status(404).json({ message: 'Bookmark not found' });
    }
    
    res.json(bookmark);
  } catch (error) {
    console.error('Error updating bookmark:', error);
    res.status(500).json({ message: 'Server error' });
  }
});
// Toggle favorite status
router.patch('/:id/favorite', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const bookmark = await Bookmark.findOne({ _id: id, user: req.user._id });
    if (!bookmark) {
      return res.status(404).json({ error: 'Bookmark not found' });
    }

    await bookmark.toggleFavorite();
    res.json(bookmark);
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle favorite status' });
  }
});

// Increment visit count
router.patch('/:id/visit', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const bookmark = await Bookmark.findOne({ _id: id, user: req.user._id });
    if (!bookmark) {
      return res.status(404).json({ error: 'Bookmark not found' });
    }

    await bookmark.incrementVisit();
    res.json(bookmark);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update visit count' });
  }
});

// Get bookmark statistics
router.get('/stats/overview', auth, async (req, res) => {
  try {
    const stats = await Bookmark.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: '$genre',
          count: { $sum: 1 },
          totalVisits: { $sum: '$stats.visits' },
          avgVisits: { $avg: '$stats.visits' }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const totalBookmarks = await Bookmark.countDocuments({ user: req.user._id });
    const totalVisits = await Bookmark.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, total: { $sum: '$stats.visits' } } }
    ]);

    const recentBookmarks = await Bookmark.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      genreStats: stats,
      totalBookmarks,
      totalVisits: totalVisits[0]?.total || 0,
      recentBookmarks
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get monthly bookmark trends
router.get('/stats/trends', auth, async (req, res) => {
  try {
    const trends = await Bookmark.aggregate([
      { $match: { user: req.user._id } },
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

    res.json(trends);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trends' });
  }
});

// Get all unique tags for user
router.get('/tags', auth, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id });
    const tags = [...new Set(bookmarks.flatMap(bookmark => bookmark.tags))];
    res.json(tags);
  } catch (error) {
    console.error('Error fetching tags:', error);
    res.status(500).json({ message: 'Server error while fetching tags' });
  }
});

// Get bookmarks by tag
router.get('/tag/:tag', auth, async (req, res) => {
  try {
    const { tag } = req.params;
    const bookmarks = await Bookmark.getByTag(req.user._id, tag);
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookmarks by tag' });
  }
});

// Update bookmark tags
router.patch('/:id/tags', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { tags } = req.body;

    if (!Array.isArray(tags)) {
      return res.status(400).json({ error: 'Tags must be an array' });
    }

    const bookmark = await Bookmark.findOne({ _id: id, user: req.user._id });
    if (!bookmark) {
      return res.status(404).json({ error: 'Bookmark not found' });
    }

    bookmark.tags = tags;
    await bookmark.save();

    res.json(bookmark);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update bookmark tags' });
  }
});

module.exports = router; 