import axios from "axios";

export const generateAIRecipe = async ingredients => {
  const prompt = `Create a simple recipe using ${ingredients.join(", ")}`;

  const response = await axios.post(
    "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=" +
      process.env.GEMINI_KEY,
    {
      contents: [{ parts: [{ text: prompt }] }]
    }
  );

  return response.data.candidates[0].content.parts[0].text;
};
