const express = require('express');
const { createRecipe, getRecipes, getRecipe, updateRecipe, deleteRecipe, getMyRecipes } = require('../controllers/recipeController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.route('/')
  .get(getRecipes)
  .post(protect, authorize('user', 'admin'), createRecipe);

router.get('/myrecipes', protect, getMyRecipes);

router.route('/:id')
  .get(getRecipe)
  .put(protect, authorize('user', 'admin'), updateRecipe)
  .delete(protect, authorize('user', 'admin'), deleteRecipe);

module.exports = router;
