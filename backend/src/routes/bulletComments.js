const express = require('express');
const { body } = require('express-validator');
const {
  getBulletComments,
  createBulletComment,
  updateBulletComment,
  deleteBulletComment,
  toggleLike,
  reportComment
} = require('../controllers/bulletCommentController');
const { auth, optionalAuth } = require('../middleware/auth');
const { bulletCommentLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Validation rules
const createBulletCommentValidation = [
  body('text')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Comment text must be between 1 and 100 characters'),
  body('video')
    .isMongoId()
    .withMessage('Invalid video ID'),
  body('timestamp')
    .isNumeric()
    .withMessage('Timestamp must be a number')
    .custom(value => value >= 0)
    .withMessage('Timestamp must be non-negative'),
  body('type')
    .isIn(['scroll', 'top', 'bottom'])
    .withMessage('Invalid comment type'),
  body('color')
    .optional()
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('Color must be a valid hex color'),
  body('fontSize')
    .optional()
    .isInt({ min: 12, max: 32 })
    .withMessage('Font size must be between 12 and 32'),
  body('speed')
    .optional()
    .isFloat({ min: 0.5, max: 3 })
    .withMessage('Speed must be between 0.5 and 3')
];

const updateBulletCommentValidation = [
  body('text')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Comment text must be between 1 and 100 characters'),
  body('color')
    .optional()
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
    .withMessage('Color must be a valid hex color')
];

const reportCommentValidation = [
  body('reason')
    .optional()
    .isIn(['spam', 'inappropriate', 'harassment', 'other'])
    .withMessage('Invalid report reason')
];

// Routes
router.get('/:videoId', getBulletComments);
router.post('/', auth, bulletCommentLimiter, createBulletCommentValidation, createBulletComment);
router.put('/:id', auth, updateBulletCommentValidation, updateBulletComment);
router.delete('/:id', auth, deleteBulletComment);
router.post('/:id/like', auth, toggleLike);
router.post('/:id/report', auth, reportCommentValidation, reportComment);

module.exports = router;