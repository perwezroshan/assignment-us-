export const matchRecipes = (recipes, ingredients) => {
  return recipes
    .map(recipe => {
      const matched = recipe.ingredients.filter(i =>
        ingredients.includes(i)
      );
      return {
        ...recipe._doc,
        score: matched.length / recipe.ingredients.length
      };
    })
    .filter(r => r.score > 0.3)
    .sort((a, b) => b.score - a.score);
};
