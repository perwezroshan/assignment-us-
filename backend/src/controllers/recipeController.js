import Recipe from "../models/Recipe.js";
import { matchRecipes } from "../utils/recipeMatcher.js";
import { generateAIRecipe } from "../utils/aiRecipe.js";

export const getRecipes = async (req, res) => {
  const { ingredients } = req.body;
  const recipes = await Recipe.find();

  const matched = matchRecipes(recipes, ingredients);

  if (matched.length === 0) {
    const aiRecipe = await generateAIRecipe(ingredients);
    return res.json({ aiRecipe });
  }

  res.json({ recipes: matched });
};
