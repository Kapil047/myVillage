"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  NewsDetailHero,
  NewsDetailContent,
  RelatedNewsSection,
} from "@/components/news"; 
import { notFound } from "next/navigation";
import { NewsItem } from "@/app/interfaces/News";

interface NewsDetailPageProps {
  data: NewsItem[];
}

export default function NewsDetailPage({ data }: NewsDetailPageProps) {
  if (!data || data.length === 0) {
    notFound();
  }

  const mainData = data[0];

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
