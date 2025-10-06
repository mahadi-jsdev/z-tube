"use client";

import { useState } from "react";

const categories = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "Mixes",
  "News",
  "Sports",
  "Comedy",
  "Trailers",
  "Recently uploaded",
  "Technology",
  "Cooking",
  "Fitness",
  "Travel",
  "Education",
  "Art",
];

export default function VideoOptions() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="sticky top-[72px] bg-[var(--background-color)] py-4 px-6 border-b border-[var(--surface-color)] overflow-x-auto whitespace-nowrap scrollbar-hide">
      <div className="flex gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === category
                ? "bg-white text-black shadow-lg"
                : "bg-[var(--surface-color)] text-white hover:bg-[#3f3f3f] hover:scale-105"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
