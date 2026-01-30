import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* App Header */}
      <header className="bg-green-600 text-white p-4 text-center text-xl font-bold">
        Smart Recipe Generator 🍲
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-4">
        <Home />
      </main>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 p-4">
        © 2026 Smart Recipe Generator
      </footer>
    </div>
  );
}
