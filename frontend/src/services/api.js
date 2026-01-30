import axios from "axios";

export const detectIngredients = imageUrl =>
  axios.post("http://localhost:5000/api/image/detect", { imageUrl });

export const fetchRecipes = ingredients =>
  axios.post("http://localhost:5000/api/recipes/match", { ingredients });
