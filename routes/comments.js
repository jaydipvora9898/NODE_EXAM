const express = require('express');
const { addComment, deleteComment } = require('../controllers/commentController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.post('/:recipeId', protect, authorize('user', 'admin'), addComment);
router.delete('/:id', protect, authorize('user', 'admin'), deleteComment);

module.exports = router;
