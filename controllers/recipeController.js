const Recipe = require('../models/Recipe');
const User = require('../models/User');

exports.createRecipe = async (req, res) => {
  req.body.author = req.user.id;
  try {
    const recipe = await Recipe.create(req.body);
    await User.findByIdAndUpdate(req.user.id, { $push: { recipes: recipe._id } });
    res.status(201).json({ success: true, data: recipe });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().populate('author', 'username').populate('comments');
    res.status(200).json({ success: true, count: recipes.length, data: recipes });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('author', 'username').populate('comments');
    if (!recipe) {
      return res.status(404).json({ success: false, error: 'Recipe not found' });
    }
    res.status(200).json({ success: true, data: recipe });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.updateRecipe = async (req, res) => {
  try {
    let recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, error: 'Recipe not found' });
    }
    if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, error: 'User not authorized' });
    }
    recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, data: recipe });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, error: 'Recipe not found' });
    }
    if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, error: 'User not authorized' });
    }
    await recipe.deleteOne();
    await User.findByIdAndUpdate(recipe.author, { $pull: { recipes: recipe._id } });
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ author: req.user.id });
    res.status(200).json({ success: true, count: recipes.length, data: recipes });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
