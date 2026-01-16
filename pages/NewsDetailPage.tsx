"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  NewsDetailHero,
  NewsDetailContent,
  RelatedNewsSection,
} from "@/components/news";
import { allNewsItems, getNewsBySlug } from "@/components/news/newsData";
import { notFound } from "next/navigation";

interface NewsDetailPageProps {
  slug: string;
}

export default function NewsDetailPage({ slug }: NewsDetailPageProps) {
  const news = getNewsBySlug(slug);

  if (!news) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <NewsDetailHero
        title={news.title}
        category={news.category}
        date={news.date}
        image={news.image}
        readTime={news.readTime}
      />
      <NewsDetailContent content={news.content} />
      <RelatedNewsSection news={allNewsItems} currentSlug={slug} />
      <Footer />
    </main>
  );
}
