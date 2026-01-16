"use client";

import { FadeIn, Button, Card } from "../common";
import { CalendarIcon, ArrowRightIcon } from "../common/Icons";

const featuredNews = {
  id: 1,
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
          <Card className="overflow-hidden p-0 group">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-72 md:h-auto min-h-[320px]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${featuredNews.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                <div className="absolute top-5 left-5">
                  <span className="px-4 py-1.5 bg-black text-white text-xs font-semibold rounded-full">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-4 mb-5">
                  <span className="px-3 py-1.5 bg-gray-100 text-black text-xs font-semibold rounded-full">
                    {featuredNews.category}
                  </span>
                  <span className="text-sm text-gray-400 flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4" />
                    {featuredNews.date}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-5 leading-tight group-hover:text-gray-700 transition-colors">
                  {featuredNews.title}
                </h2>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  {featuredNews.description}
                </p>
                <Button variant="primary" className="w-fit px-6 py-3 text-base">
                  <span className="flex items-center gap-2">
                    Read Full Story
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </Button>
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
