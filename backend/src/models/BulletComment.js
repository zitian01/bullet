const mongoose = require('mongoose');

const bulletCommentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Comment text is required'],
    trim: true,
    maxlength: [100, 'Comment cannot exceed 100 characters']
  },
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  timestamp: {
    type: Number,
    required: [true, 'Video timestamp is required'],
    min: 0
  },
  type: {
    type: String,
    enum: ['scroll', 'top', 'bottom'],
    default: 'scroll'
  },
  color: {
    type: String,
    default: '#ffffff',
    match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please enter a valid hex color']
  },
  fontSize: {
    type: Number,
    default: 18,
    min: 12,
    max: 32
  },
  speed: {
    type: Number,
    default: 1,
    min: 0.5,
    max: 3
  },
  duration: {
    type: Number,
    default: 8000,
    min: 3000,
    max: 15000
  },
  isVisible: {
    type: Boolean,
    default: true
  },
  isReported: {
    type: Boolean,
    default: false
  },
  reportedBy: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['spam', 'inappropriate', 'harassment', 'other']
    },
    reportedAt: {
      type: Date,
      default: Date.now
    }
  }],
  moderationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved'
  },
  likes: {
    type: Number,
    default: 0
  },
  likedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

// Index for better query performance
bulletCommentSchema.index({ video: 1, timestamp: 1 });
bulletCommentSchema.index({ user: 1 });
bulletCommentSchema.index({ createdAt: -1 });
bulletCommentSchema.index({ video: 1, isVisible: 1, moderationStatus: 1 });

// Static method to get comments for a video at specific timestamp range
bulletCommentSchema.statics.getCommentsForTimeRange = function(videoId, startTime, endTime) {
  return this.find({
    video: videoId,
    timestamp: { $gte: startTime, $lte: endTime },
    isVisible: true,
    moderationStatus: 'approved'
  }).populate('user', 'username avatar').sort({ timestamp: 1 });
};

// Static method to get recent comments for a video
bulletCommentSchema.statics.getRecentComments = function(videoId, limit = 50) {
  return this.find({
    video: videoId,
    isVisible: true,
    moderationStatus: 'approved'
  }).populate('user', 'username avatar')
    .sort({ createdAt: -1 })
    .limit(limit);
};

module.exports = mongoose.model('BulletComment', bulletCommentSchema);