import axios from "axios";

export const detectIngredients = async (req, res) => {
  try {
    const imageUrl = req.body.imageUrl;

    const response = await axios.post(
      "https://api.clarifai.com/v2/models/food-item-recognition/outputs",
      {
        inputs: [{ data: { image: { url: imageUrl } } }]
      },
      {
        headers: {
          Authorization: `Key ${process.env.CLARIFAI_API_KEY}`
        }
      }
    );

    const ingredients =
      response.data.outputs[0].data.concepts.map(c => c.name);

    res.json({ ingredients });
  } catch (error) {
    res.status(500).json({ message: "Image recognition failed" });
  }
};
