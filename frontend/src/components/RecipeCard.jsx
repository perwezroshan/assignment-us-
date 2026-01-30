export default function RecipeCard({ recipe }) {
  return (
    <div className="border p-4 rounded">
      <h2 className="text-xl font-bold">{recipe.name}</h2>
      <p>Calories: {recipe.nutrition.calories}</p>
      <p>Protein: {recipe.nutrition.protein}g</p>
    </div>
  );
}
