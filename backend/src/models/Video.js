const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Video title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Video description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  src: {
    type: String,
    required: [true, 'Video source URL is required']
  },
  thumbnail: {
    type: String,
    required: [true, 'Video thumbnail is required']
  },
  duration: {
    type: String,
    required: [true, 'Video duration is required']
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  dislikes: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    required: [true, 'Video category is required'],
    enum: ['Animation', 'Gaming', 'Music', 'Technology', 'Education', 'Entertainment', 'Sports', 'News', 'Other']
  },
  tags: [{
    type: String,
    trim: true
  }],
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  bulletCommentsEnabled: {
    type: Boolean,
    default: true
  },
  bulletCommentSettings: {
    maxSpeed: {
      type: Number,
      default: 3,
      min: 1,
      max: 5
    },
    maxOpacity: {
      type: Number,
      default: 1,
      min: 0.1,
      max: 1
    },
    allowedTypes: [{
      type: String,
      enum: ['scroll', 'top', 'bottom'],
      default: ['scroll', 'top', 'bottom']
    }]
  },
  processingStatus: {
    type: String,
    enum: ['processing', 'completed', 'failed'],
    default: 'completed'
  }
}, {
  timestamps: true
});

// Index for better query performance
videoSchema.index({ category: 1 });
videoSchema.index({ uploadedBy: 1 });
videoSchema.index({ views: -1 });
videoSchema.index({ createdAt: -1 });
videoSchema.index({ tags: 1 });

// Virtual for total bullet comments count
videoSchema.virtual('bulletCommentsCount', {
  ref: 'BulletComment',
  localField: '_id',
  foreignField: 'video',
  count: true
});

// Ensure virtual fields are serialized
videoSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Video', videoSchema);