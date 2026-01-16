"use client";

import { FadeIn } from "../common";
import { CalendarIcon, ArrowRightIcon } from "../common/Icons";
import Link from "next/link";

const featuredNews = {
  id: 1,
  slug: "pm-kisan-samman-nidhi-extended-2026",
  title: "New Government Scheme: PM Kisan Samman Nidhi Extended for 2026",
  description: "The central government has announced the extension of PM Kisan Samman Nidhi scheme with increased benefits for small and marginal farmers. The new guidelines include additional support for organic farming initiatives.",
  category: "Schemes",
  date: "Jan 14, 2026",
  image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
};

export default function FeaturedNewsSection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <Link href={`/news/${featuredNews.slug}`}>
            <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500">
              {/* Full Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${featuredNews.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              {/* Featured Badge - Top Left with glassmorphism */}
              <div className="absolute top-6 left-6">
                <span className="px-4 py-2 text-sm font-bold rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                  ✨ Featured
                </span>
              </div>

              {/* Date Badge - Top Right */}
              <div className="absolute top-6 right-6">
                <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                  {featuredNews.date}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                {/* Category as subtle text */}
                <span className="text-sm font-medium text-white/70 uppercase tracking-wider mb-2 block">
                  {featuredNews.category}
                </span>
                
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight max-w-3xl">
                  {featuredNews.title}
                </h2>
                
                <p className="text-white/80 mb-6 leading-relaxed max-w-2xl line-clamp-2 md:line-clamp-3">
                  {featuredNews.description}
                </p>
                
                <div className="flex items-center gap-2 text-white">
                  <CalendarIcon className="w-5 h-5" />
                  <span className="text-base font-medium">Read Full Story</span>
                  <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </div>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
