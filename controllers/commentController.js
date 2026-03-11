const Comment = require('../models/Comment');
const Recipe = require('../models/Recipe');

exports.addComment = async (req, res) => {
  req.body.author = req.user.id;
  req.body.recipe = req.params.recipeId;
  try {
    const comment = await Comment.create(req.body);
    await Recipe.findByIdAndUpdate(req.params.recipeId, { $push: { comments: comment._id } });
    res.status(201).json({ success: true, data: comment });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, error: 'Comment not found' });
    }
    if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, error: 'User not authorized' });
    }
    await comment.deleteOne();
    await Recipe.findByIdAndUpdate(comment.recipe, { $pull: { comments: comment._id } });
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
