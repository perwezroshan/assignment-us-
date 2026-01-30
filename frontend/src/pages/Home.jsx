import { useState } from "react";
import ImageUpload from "../components/ImageUpload";
import RecipeCard from "../components/RecipeCard";
import { fetchRecipes } from "../services/api";

export default function Home() {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const getRecipes = async () => {
    const res = await fetchRecipes(ingredients);
    setRecipes(res.data.recipes || []);
  };

  return (
    <div className="p-4">
      <ImageUpload setIngredients={setIngredients} />
      <button onClick={getRecipes} className="bg-blue-500 text-white p-2">
        Get Recipes
      </button>

      {recipes.map(r => (
        <RecipeCard key={r._id} recipe={r} />
      ))}
    </div>
  );
}
