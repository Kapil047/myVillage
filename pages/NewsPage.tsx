"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  NewsHeroSection,
  NewsCategoryFilter,
  FeaturedNewsSection,
  NewsGridSection,
  NewsPagination,
} from "@/components/news";
import { allNewsItems } from "@/components/news/NewsGridSection";

const ITEMS_PER_PAGE = 6;

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredNews = activeCategory === "all"
    ? allNewsItems
    : allNewsItems.filter(news => news.category.toLowerCase() === activeCategory);

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to news grid
    window.scrollTo({ top: 600, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <NewsHeroSection />
      <NewsCategoryFilter 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      <FeaturedNewsSection />
      <NewsGridSection 
        activeCategory={activeCategory}
        currentPage={currentPage}
        itemsPerPage={ITEMS_PER_PAGE}
      />
      <NewsPagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <Footer />
    </main>
  );
}
