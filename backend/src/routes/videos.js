const express = require('express');
const { body } = require('express-validator');
const {
  getVideos,
  getVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  toggleFavorite,
  getCategories
} = require('../controllers/videoController');
const { auth, optionalAuth } = require('../middleware/auth');
const { uploadLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Validation rules
const videoValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('description')
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Description must be between 1 and 2000 characters'),
  body('src')
    .isURL()
    .withMessage('Video source must be a valid URL'),
  body('thumbnail')
    .isURL()
    .withMessage('Thumbnail must be a valid URL'),
  body('duration')
    .notEmpty()
    .withMessage('Duration is required'),
  body('category')
    .isIn(['Animation', 'Gaming', 'Music', 'Technology', 'Education', 'Entertainment', 'Sports', 'News', 'Other'])
    .withMessage('Invalid category'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('isPublic')
    .optional()
    .isBoolean()
    .withMessage('isPublic must be a boolean'),
  body('bulletCommentsEnabled')
    .optional()
    .isBoolean()
    .withMessage('bulletCommentsEnabled must be a boolean')
];

const updateVideoValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title must be between 1 and 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Description must be between 1 and 2000 characters'),
  body('category')
    .optional()
    .isIn(['Animation', 'Gaming', 'Music', 'Technology', 'Education', 'Entertainment', 'Sports', 'News', 'Other'])
    .withMessage('Invalid category'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('isPublic')
    .optional()
    .isBoolean()
    .withMessage('isPublic must be a boolean'),
  body('bulletCommentsEnabled')
    .optional()
    .isBoolean()
    .withMessage('bulletCommentsEnabled must be a boolean')
];

// Routes
router.get('/categories', getCategories);
router.get('/', optionalAuth, getVideos);
router.get('/:id', optionalAuth, getVideo);
router.post('/', auth, uploadLimiter, videoValidation, createVideo);
router.put('/:id', auth, updateVideoValidation, updateVideo);
router.delete('/:id', auth, deleteVideo);
router.post('/:id/favorite', auth, toggleFavorite);

module.exports = router;