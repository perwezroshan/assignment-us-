export default function ImageUpload({ setIngredients }) {
  const handleDetect = async () => {
    const res = await fetch("http://localhost:5000/api/image/detect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl: "IMAGE_URL_HERE" })
    });

    const data = await res.json();
    setIngredients(data.ingredients);
  };

  return (
    <button onClick={handleDetect} className="bg-green-500 text-white p-2">
      Detect Ingredients
    </button>
  );
}
