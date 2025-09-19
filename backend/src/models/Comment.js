const mongoose = require('mongoose');

const regularCommentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Comment text is required'],
    trim: true,
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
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
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
    default: null
  },
  replies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment'
  }],
  likes: {
    type: Number,
    default: 0
  },
  dislikes: {
    type: Number,
    default: 0
  },
  likedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  dislikedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  isEdited: {
    type: Boolean,
    default: false
  },
  editedAt: {
    type: Date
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
  isVisible: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
regularCommentSchema.index({ video: 1, createdAt: -1 });
regularCommentSchema.index({ user: 1 });
regularCommentSchema.index({ parentComment: 1 });
regularCommentSchema.index({ video: 1, isVisible: 1, moderationStatus: 1 });

// Virtual for replies count
regularCommentSchema.virtual('repliesCount', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'parentComment',
  count: true
});

// Ensure virtual fields are serialized
regularCommentSchema.set('toJSON', { virtuals: true });

// Static method to get comments with replies for a video
regularCommentSchema.statics.getVideoComments = function(videoId, page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  
  return this.find({
    video: videoId,
    parentComment: null,
    isVisible: true,
    moderationStatus: 'approved'
  })
  .populate('user', 'username avatar')
  .populate({
    path: 'replies',
    populate: {
      path: 'user',
      select: 'username avatar'
    },
    match: { isVisible: true, moderationStatus: 'approved' },
    options: { sort: { createdAt: 1 } }
  })
  .sort({ createdAt: -1 })
  .skip(skip)
  .limit(limit);
};

module.exports = mongoose.model('Comment', regularCommentSchema);