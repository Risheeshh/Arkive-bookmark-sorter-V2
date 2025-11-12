const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  url: {
    type: String,
    required: [true, 'URL is required'],
    trim: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  genre: {
    type: String,
    required: true,
    enum: [
      'Tech', 'Design', 'News', 'Tools', 'Education', 
      'Social', 'Entertainment', 'Business', 'Health', 
      'Science', 'Sports', 'Travel', 'Food', 'Other'
    ]
  },
  tags: {
    type: [String],
    default: [],
    validate: {
      validator: function(tags) {
        return tags.length <= 10; // Maximum 10 tags per bookmark
      },
      message: 'Cannot have more than 10 tags'
    }
  },
  favicon: {
    type: String,
    default: null
  },
  image: {
    type: String,
    default: null
  },
  domain: {
    type: String,
    required: true,
    trim: true
  },
  metadata: {
    author: String,
    publishedDate: Date,
    readingTime: Number,
    tags: [String]
  },
  stats: {
    visits: {
      type: Number,
      default: 0
    },
    lastVisited: {
      type: Date,
      default: null
    },
    isFavorite: {
      type: Boolean,
      default: false
    }
  },
  aiAnalysis: {
    confidence: {
      type: Number,
      min: 0,
      max: 1,
      default: 0
    },
    keywords: [String],
    sentiment: {
      type: String,
      enum: ['positive', 'neutral', 'negative'],
      default: 'neutral'
    }
  }
}, {
  timestamps: true
});

// Index for efficient queries
bookmarkSchema.index({ user: 1, genre: 1 });
bookmarkSchema.index({ user: 1, tags: 1 });
bookmarkSchema.index({ user: 1, createdAt: -1 });
bookmarkSchema.index({ user: 1, 'stats.visits': -1 });

// Virtual for formatted date
bookmarkSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
});

// Method to increment visit count
bookmarkSchema.methods.incrementVisit = function() {
  this.stats.visits += 1;
  this.stats.lastVisited = new Date();
  return this.save();
};

// Method to toggle favorite status
bookmarkSchema.methods.toggleFavorite = function() {
  this.stats.isFavorite = !this.stats.isFavorite;
  return this.save();
};

// Method to add tags
bookmarkSchema.methods.addTags = function(newTags) {
  const uniqueTags = [...new Set([...this.tags, ...newTags])];
  if (uniqueTags.length > 10) {
    throw new Error('Cannot have more than 10 tags');
  }
  this.tags = uniqueTags;
  return this.save();
};

// Method to remove tags
bookmarkSchema.methods.removeTags = function(tagsToRemove) {
  this.tags = this.tags.filter(tag => !tagsToRemove.includes(tag));
  return this.save();
};

// Static method to get user's bookmarks by genre
bookmarkSchema.statics.getByGenre = function(userId, genre) {
  return this.find({ user: userId, genre }).sort({ createdAt: -1 });
};

// Static method to get user's bookmarks by tag
bookmarkSchema.statics.getByTag = function(userId, tag) {
  return this.find({ user: userId, tags: tag }).sort({ createdAt: -1 });
};

// Static method to get all unique tags for a user
bookmarkSchema.statics.getUserTags = function(userId) {
  return this.distinct('tags', { user: userId });
};

// Static method to get user's favorite bookmarks
bookmarkSchema.statics.getFavorites = function(userId) {
  return this.find({ user: userId, 'stats.isFavorite': true }).sort({ createdAt: -1 });
};

// Static method to get most visited bookmarks
bookmarkSchema.statics.getMostVisited = function(userId, limit = 10) {
  return this.find({ user: userId })
    .sort({ 'stats.visits': -1 })
    .limit(limit);
};

module.exports = mongoose.model('Bookmark', bookmarkSchema); 