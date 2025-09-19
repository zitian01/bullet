const { validationResult } = require('express-validator');
const Video = require('../models/Video');
const User = require('../models/User');
const BulletComment = require('../models/BulletComment');

// @desc    Get all videos with pagination and filtering
// @route   GET /api/videos
// @access  Public
const getVideos = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 16;
    const skip = (page - 1) * limit;
    
    const { category, search, sort = '-createdAt', featured } = req.query;
    
    // Build query
    const query = { isPublic: true };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (featured === 'true') {
      query.isFeatured = true;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Execute query
    const [videos, total] = await Promise.all([
      Video.find(query)
        .populate('uploadedBy', 'username avatar')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Video.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        videos,
        pagination: {
          currentPage: page,
          totalPages,
          totalVideos: total,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get videos error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching videos'
    });
  }
};

// @desc    Get single video by ID
// @route   GET /api/videos/:id
// @access  Public
const getVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate('uploadedBy', 'username avatar')
      .populate('bulletCommentsCount');

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    // Increment view count
    video.views += 1;
    await video.save();

    // Add to user's watch history if authenticated
    if (req.user) {
      const user = await User.findById(req.user.id);
      
      // Remove existing entry if exists
      user.watchHistory = user.watchHistory.filter(
        item => item.video.toString() !== video._id.toString()
      );
      
      // Add to beginning of watch history
      user.watchHistory.unshift({
        video: video._id,
        watchedAt: new Date()
      });
      
      // Keep only last 50 watched videos
      if (user.watchHistory.length > 50) {
        user.watchHistory = user.watchHistory.slice(0, 50);
      }
      
      await user.save();
    }

    res.json({
      success: true,
      data: {
        video
      }
    });
  } catch (error) {
    console.error('Get video error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching video'
    });
  }
};

// @desc    Create new video
// @route   POST /api/videos
// @access  Private
const createVideo = async (req, res) => {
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

    const videoData = {
      ...req.body,
      uploadedBy: req.user.id
    };

    const video = new Video(videoData);
    await video.save();

    await video.populate('uploadedBy', 'username avatar');

    res.status(201).json({
      success: true,
      message: 'Video created successfully',
      data: {
        video
      }
    });
  } catch (error) {
    console.error('Create video error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating video'
    });
  }
};

// @desc    Update video
// @route   PUT /api/videos/:id
// @access  Private (Owner or Admin)
const updateVideo = async (req, res) => {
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

    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    // Check if user owns the video or is admin
    if (video.uploadedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this video'
      });
    }

    const updatedVideo = await Video.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('uploadedBy', 'username avatar');

    res.json({
      success: true,
      message: 'Video updated successfully',
      data: {
        video: updatedVideo
      }
    });
  } catch (error) {
    console.error('Update video error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating video'
    });
  }
};

// @desc    Delete video
// @route   DELETE /api/videos/:id
// @access  Private (Owner or Admin)
const deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    // Check if user owns the video or is admin
    if (video.uploadedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this video'
      });
    }

    // Delete associated bullet comments
    await BulletComment.deleteMany({ video: req.params.id });

    // Delete video
    await Video.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Video deleted successfully'
    });
  } catch (error) {
    console.error('Delete video error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting video'
    });
  }
};

// @desc    Toggle video favorite
// @route   POST /api/videos/:id/favorite
// @access  Private
const toggleFavorite = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    const user = await User.findById(req.user.id);
    const isFavorited = user.favorites.includes(req.params.id);

    if (isFavorited) {
      // Remove from favorites
      user.favorites = user.favorites.filter(
        fav => fav.toString() !== req.params.id
      );
    } else {
      // Add to favorites
      user.favorites.push(req.params.id);
    }

    await user.save();

    res.json({
      success: true,
      message: isFavorited ? 'Removed from favorites' : 'Added to favorites',
      data: {
        isFavorited: !isFavorited
      }
    });
  } catch (error) {
    console.error('Toggle favorite error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while toggling favorite'
    });
  }
};

// @desc    Get video categories
// @route   GET /api/videos/categories
// @access  Public
const getCategories = async (req, res) => {
  try {
    const categories = await Video.distinct('category', { isPublic: true });
    
    res.json({
      success: true,
      data: {
        categories
      }
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching categories'
    });
  }
};

module.exports = {
  getVideos,
  getVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  toggleFavorite,
  getCategories
};