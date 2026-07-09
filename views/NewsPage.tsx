"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Pagination } from "@/components/common";
import {
  NewsHeroSection,
  NewsCategoryFilter,
  FeaturedNewsSection,
  NewsGridSection,
} from "@/components/news";

const ITEMS_PER_PAGE = 6;

function NewsPageContent({ data }: any) {
  // console.log(data)
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const pageParam = searchParams.get("page");
  const categoryParam = searchParams.get("category");

  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const [activeCategory, setActiveCategory] = useState(categoryParam || "all");

  const filteredNews = activeCategory === "all"
    ? data
    : data.filter((news: any) => news.category.toLowerCase() === activeCategory);

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const validPage = Math.min(Math.max(1, currentPage), totalPages || 1);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Reset to page 1 when category changes
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", category);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      <NewsHeroSection />
      <NewsCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      <FeaturedNewsSection />
      <NewsGridSection
        data={data}
        activeCategory={activeCategory}
        currentPage={validPage}
        itemsPerPage={ITEMS_PER_PAGE}
      />
      <Pagination
        currentPage={validPage}
        totalPages={totalPages}
      />
    </>
  );
}

export default function NewsPage({ data }: any) {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Suspense fallback={<div className="py-12 text-center text-gray-500">Loading...</div>}>
        <NewsPageContent data={data} />
      </Suspense>
      <Footer />
    </main>
  );
}
