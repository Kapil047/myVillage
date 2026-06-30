"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  NewsDetailHero,
  NewsDetailContent,
  RelatedNewsSection,
} from "@/components/news";
import { NewsItem } from "@/components/news/newsData";
import { notFound } from "next/navigation";

interface NewsDetailPageProps {
  data: NewsItem[];
}

export default function NewsDetailPage({ data }: NewsDetailPageProps) {
  const mainData = data[0]

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <NewsDetailHero
        data={mainData}
      />
      <NewsDetailContent content={mainData} />
      <RelatedNewsSection news={data} currentSlug={mainData.slug} />
      <Footer />
    </main>
  );
}
