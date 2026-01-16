"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  DirectoryHeroSection,
  DirectorySearchBar,
  DirectoryCategoryFilter,
  DirectoryGridSection,
  EmergencyContactsSection,
} from "@/components/directory";

export default function DirectoryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <DirectoryHeroSection />
      <EmergencyContactsSection />
      <DirectorySearchBar 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
      />
      <DirectoryCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <DirectoryGridSection 
        activeCategory={activeCategory}
        searchQuery={searchQuery}
      />
      <Footer />
    </main>
  );
}
