const Recipe = require("../Model/recipe_Schema");

// Create a new recipe
exports.createRecipe = async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();
    res.status(201).json({ message: "Recipe created", data: recipe });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all recipes
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json({ data: recipes });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get single recipe by ID
exports.getRecipeByID = async (req, res) => {
  try {
    const recipe = await Recipe.findOne({ id: req.params.id }); // ✅ params
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json({ data: recipe });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update recipe by ID
exports.updateRecipe = async (req, res) => {
  try {
    const result = await Recipe.updateOne({ id: req.params.id }, { $set: req.body }); // ✅ params
    if (result.modifiedCount === 0)
      return res.status(404).json({ message: "Recipe not found or no changes" });
    res.json({ message: "Recipe updated" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete recipe by ID
exports.deleteRecipe = async (req, res) => {
  try {
    const result = await Recipe.deleteOne({ id: req.params.id }); // ✅ params
    if (result.deletedCount === 0)
      return res.status(404).json({ message: "Recipe not found" });
    res.json({ message: "Recipe deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
