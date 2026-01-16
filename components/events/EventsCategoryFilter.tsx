"use client";

import { FadeIn } from "../common";

const categories = [
  { id: "all", label: "All" },
  { id: "festival", label: "Festival" },
  { id: "panchayat", label: "Panchayat Meeting" },
  { id: "health", label: "Health Camp" },
  { id: "community", label: "Community Program" },
];

interface EventsCategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function EventsCategoryFilter({ activeCategory, onCategoryChange }: EventsCategoryFilterProps) {
  return (
    <section className="py-8 px-6 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-md z-40">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-black text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
