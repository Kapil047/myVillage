"use client";

import { FadeIn } from "../common";
import { SearchIcon, FilterIcon } from "../common/Icons";

interface DirectorySearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function DirectorySearchBar({ searchQuery, onSearchChange }: DirectorySearchBarProps) {
  return (
    <section className="py-6 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="relative flex items-center">
            <div className="absolute left-4 text-gray-400">
              <SearchIcon className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search by name, shop, or service…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-12 pr-14 py-4 bg-white rounded-2xl border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-transparent transition-all duration-300 shadow-sm"
            />
            <button className="absolute right-3 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-300">
              <FilterIcon className="w-5 h-5" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
