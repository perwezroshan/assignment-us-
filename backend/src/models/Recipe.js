import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  name: String,
  cuisine: String,
  ingredients: [String],
  steps: [String],
  difficulty: String,
  cookingTime: Number,
  diet: [String],
  nutrition: {
    calories: Number,
    protein: Number
  }
});

export default mongoose.model("Recipe", recipeSchema);
