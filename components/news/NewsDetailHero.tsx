"use client";

import { FadeIn } from "../common";
import { CalendarIcon, ArrowRightIcon } from "../common/Icons";
import Link from "next/link";

interface NewsDetailHeroProps {
  title: string;
  category: string;
  date: string;
  image: string;
  readTime?: string;
}

export default function NewsDetailHero({ title, category, date, image, readTime = "5 min read" }: NewsDetailHeroProps) {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pb-16 w-full">
        <FadeIn>
          <Link 
            href="/news"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors text-sm"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            Back to News
          </Link>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-1.5 bg-white text-black text-sm font-semibold rounded-full">
              {category}
            </span>
            <span className="text-white/70 flex items-center gap-2 text-sm">
              <CalendarIcon className="w-4 h-4" />
              {date}
            </span>
            <span className="text-white/70 text-sm">•</span>
            <span className="text-white/70 text-sm">{readTime}</span>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg">
            {title}
          </h1>
        </FadeIn>
      </div>
    </section>
  );
}
