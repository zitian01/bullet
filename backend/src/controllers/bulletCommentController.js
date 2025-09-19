const { validationResult } = require('express-validator');
const BulletComment = require('../models/BulletComment');
const Video = require('../models/Video');

// @desc    Get bullet comments for a video
// @route   GET /api/bullet-comments/:videoId
// @access  Public
const getBulletComments = async (req, res) => {
  try {
    const { videoId } = req.params;
    const { startTime, endTime, limit = 50 } = req.query;

    // Check if video exists
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    let query = {
      video: videoId,
      isVisible: true,
      moderationStatus: 'approved'
    };

    // If time range provided, filter by timestamp
    if (startTime !== undefined && endTime !== undefined) {
      query.timestamp = {
        $gte: parseFloat(startTime),
        $lte: parseFloat(endTime)
      };
    }

    const comments = await BulletComment.find(query)
      .populate('user', 'username avatar')
      .sort({ timestamp: 1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: {
        comments
      }
    });
  } catch (error) {
    console.error('Get bullet comments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bullet comments'
    });
  }
};

// @desc    Create bullet comment
// @route   POST /api/bullet-comments
// @access  Private
const createBulletComment = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { video: videoId, text, timestamp, type, color, fontSize, speed } = req.body;

    // Check if video exists and bullet comments are enabled
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    if (!video.bulletCommentsEnabled) {
      return res.status(400).json({
        success: false,
        message: 'Bullet comments are disabled for this video'
      });
    }

    // Check if comment type is allowed
    if (!video.bulletCommentSettings.allowedTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: `Comment type '${type}' is not allowed for this video`
      });
    }

    // Validate speed and opacity limits
    if (speed > video.bulletCommentSettings.maxSpeed) {
      return res.status(400).json({
        success: false,
        message: `Speed cannot exceed ${video.bulletCommentSettings.maxSpeed}`
      });
    }

    const bulletComment = new BulletComment({
      text,
      video: videoId,
      user: req.user.id,
      timestamp: parseFloat(timestamp),
      type,
      color: color || '#ffffff',
      fontSize: fontSize || 18,
      speed: speed || 1,
      duration: type === 'scroll' ? 8000 : 4000
    });

    await bulletComment.save();
    await bulletComment.populate('user', 'username avatar');

    // Emit real-time event through Socket.io
    if (req.io) {
      req.io.to(`video-${videoId}`).emit('newBulletComment', {
        comment: bulletComment
      });
    }

    res.status(201).json({
      success: true,
      message: 'Bullet comment created successfully',
      data: {
        comment: bulletComment
      }
    });
  } catch (error) {
    console.error('Create bullet comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating bullet comment'
    });
  }
};

// @desc    Update bullet comment
// @route   PUT /api/bullet-comments/:id
// @access  Private (Owner only)
const updateBulletComment = async (req, res) => {
  try {
    const comment = await BulletComment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Bullet comment not found'
      });
    }

    // Check if user owns the comment
    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this comment'
      });
    }

    // Only allow updating text and color
    const { text, color } = req.body;
    
    if (text !== undefined) comment.text = text;
    if (color !== undefined) comment.color = color;

    await comment.save();
    await comment.populate('user', 'username avatar');

    res.json({
      success: true,
      message: 'Bullet comment updated successfully',
      data: {
        comment
      }
    });
  } catch (error) {
    console.error('Update bullet comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating bullet comment'
    });
  }
};

// @desc    Delete bullet comment
// @route   DELETE /api/bullet-comments/:id
// @access  Private (Owner or Admin)
const deleteBulletComment = async (req, res) => {
  try {
    const comment = await BulletComment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Bullet comment not found'
      });
    }

    // Check if user owns the comment or is admin
    if (comment.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment'
      });
    }

    await BulletComment.findByIdAndDelete(req.params.id);

    // Emit real-time event
    if (req.io) {
      req.io.to(`video-${comment.video}`).emit('deleteBulletComment', {
        commentId: req.params.id
      });
    }

    res.json({
      success: true,
      message: 'Bullet comment deleted successfully'
    });
  } catch (error) {
    console.error('Delete bullet comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting bullet comment'
    });
  }
};

// @desc    Toggle bullet comment like
// @route   POST /api/bullet-comments/:id/like
// @access  Private
const toggleLike = async (req, res) => {
  try {
    const comment = await BulletComment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Bullet comment not found'
      });
    }

    const isLiked = comment.likedBy.includes(req.user.id);

    if (isLiked) {
      // Remove like
      comment.likedBy = comment.likedBy.filter(
        userId => userId.toString() !== req.user.id
      );
      comment.likes = Math.max(0, comment.likes - 1);
    } else {
      // Add like
      comment.likedBy.push(req.user.id);
      comment.likes += 1;
    }

    await comment.save();

    res.json({
      success: true,
      message: isLiked ? 'Like removed' : 'Comment liked',
      data: {
        isLiked: !isLiked,
        likesCount: comment.likes
      }
    });
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while toggling like'
    });
  }
};

// @desc    Report bullet comment
// @route   POST /api/bullet-comments/:id/report
// @access  Private
const reportComment = async (req, res) => {
  try {
    const { reason } = req.body;
    const comment = await BulletComment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Bullet comment not found'
      });
    }

    // Check if user already reported this comment
    const alreadyReported = comment.reportedBy.some(
      report => report.user.toString() === req.user.id
    );

    if (alreadyReported) {
      return res.status(400).json({
        success: false,
        message: 'You have already reported this comment'
      });
    }

    comment.reportedBy.push({
      user: req.user.id,
      reason: reason || 'other'
    });

    comment.isReported = true;

    // If multiple reports, set to pending moderation
    if (comment.reportedBy.length >= 3) {
      comment.moderationStatus = 'pending';
    }

    await comment.save();

    res.json({
      success: true,
      message: 'Comment reported successfully'
    });
  } catch (error) {
    console.error('Report comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while reporting comment'
    });
  }
};

module.exports = {
  getBulletComments,
  createBulletComment,
  updateBulletComment,
  deleteBulletComment,
  toggleLike,
  reportComment
};