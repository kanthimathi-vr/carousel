import React from "react";
import AutoPlayCarousel from "./components/AutoPlayCarousel";

export default function App() {
  return (
    <div className="bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-white text-center mb-8">
        React Tailwind Carousel
      </h1>
      <AutoPlayCarousel />
    </div>
  );
}
