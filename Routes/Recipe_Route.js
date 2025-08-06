const express = require("express");
const {
  createRecipe,
  getAllRecipes,
  getRecipeByID,
  updateRecipe,
  deleteRecipe
} = require("../Controllers/RecipeConrtollers.js"); 

const router = express.Router();

// Create a new recipe
router.post("/create", createRecipe);

// Get all recipes
router.get("/all", getAllRecipes);

// Get single recipe by ID
router.get("/:id", getRecipeByID);

// Update recipe by ID
router.put("/update/:id", updateRecipe);

// Delete recipe by ID
router.delete("/delete/:id", deleteRecipe);

module.exports = router;
