"use client";

import { FadeIn } from "../common";
import { CalendarIcon } from "../common/Icons";
import Link from "next/link";
import { NewsItem } from "./newsData";

interface RelatedNewsSectionProps {
  news: any;
  currentSlug: string;
}

export default function RelatedNewsSection({ news, currentSlug }: RelatedNewsSectionProps) {
  const relatedNews = news.filter((item:any) => item.slug !== currentSlug).slice(0, 3);

  if (relatedNews.length === 0) return null;

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-white rounded-full">
              Keep Reading
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Related News</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedNews.map((item:any, index:any) => (
            <FadeIn key={item.id} delay={index * 100}>
              <Link href={`/news/${item.slug}`}>
                <div className="relative h-72 rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  {/* Full Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Date Badge - Top Right with glassmorphism */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                      {item.date}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    {/* Category as subtle text */}
                    <span className="text-xs font-medium text-white/70 uppercase tracking-wider mb-1 block">
                      {item.category}
                    </span>
                    
                    <h3 className="text-base font-bold text-white mb-2 line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-white/90">
                      <CalendarIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">Read More</span>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
