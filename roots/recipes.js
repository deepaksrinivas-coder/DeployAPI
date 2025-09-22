const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const DATA_FILE = path.join(__dirname, '../data/recipes.json');

// Helper: Read recipes
const readRecipes = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

// Helper: Write recipes
const writeRecipes = (recipes) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(recipes, null, 2), 'utf-8');
};

// GET /api/recipes
router.get('/', (req, res) => {
  try {
    const recipes = readRecipes();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: 'Could not read recipes.' });
  }
});

// POST /api/recipes
router.post('/', (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  if (!title || !ingredients || !instructions) {
    return res
      .status(400)
      .json({ error: 'Title, ingredients, and instructions are required.' });
  }

  const newRecipe = {
    id: Date.now(),
    title,
    ingredients,
    instructions,
    cookTime: cookTime || null,
    difficulty: difficulty || 'medium',
  };

  try {
    const recipes = readRecipes();
    recipes.push(newRecipe);
    writeRecipes(recipes);
    res.status(201).json(newRecipe);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save recipe.' });
  }
});

module.exports = router;
