"use client";

import { FadeIn, Card } from "../common";
import { ArrowRightIcon, CalendarIcon } from "../common/Icons";

const allNewsItems = [
  {
    id: 1,
    title: "Gram Sabha Meeting Scheduled for January 20th",
    description: "Monthly village assembly meeting to discuss water supply improvements and road repair projects.",
    category: "Panchayat",
    date: "Jan 13, 2026",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=400&q=80",
  },
  {
    id: 2,
    title: "Annual Harvest Festival Celebrations",
    description: "Join us for the traditional harvest festival with cultural programs, local food stalls, and community activities.",
    category: "Events",
    date: "Jan 12, 2026",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80",
  },
  {
    id: 3,
    title: "New Organic Farming Training Program",
    description: "Free training sessions on organic farming techniques starting next week at the Community Center.",
    category: "Farming",
    date: "Jan 11, 2026",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80",
  },
  {
    id: 4,
    title: "Water Supply Schedule Update",
    description: "Revised water distribution timings for all wards effective from January 15th.",
    category: "Panchayat",
    date: "Jan 10, 2026",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80",
  },
  {
    id: 5,
    title: "Subsidy Available for Solar Pumps",
    description: "Government offering 60% subsidy on solar water pumps for agricultural use. Apply before January 31st.",
    category: "Schemes",
    date: "Jan 9, 2026",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80",
  },
  {
    id: 6,
    title: "Youth Sports Tournament Registration Open",
    description: "Register for the inter-village cricket and kabaddi tournament. Prizes worth ₹50,000.",
    category: "Events",
    date: "Jan 8, 2026",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80",
  },
  {
    id: 7,
    title: "New Primary Health Center Inauguration",
    description: "State health minister to inaugurate the new PHC with modern facilities and 24/7 emergency services.",
    category: "Panchayat",
    date: "Jan 7, 2026",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80",
  },
  {
    id: 8,
    title: "Kisan Credit Card Camp This Weekend",
    description: "Special camp for KCC applications and renewals. Bring Aadhaar and land documents.",
    category: "Schemes",
    date: "Jan 6, 2026",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
  },
  {
    id: 9,
    title: "Drip Irrigation Workshop for Farmers",
    description: "Learn water-efficient farming techniques from agricultural experts. Free registration.",
    category: "Farming",
    date: "Jan 5, 2026",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80",
  },
  {
    id: 10,
    title: "Republic Day Celebration Plans",
    description: "Flag hoisting ceremony followed by cultural programs at the village ground.",
    category: "Events",
    date: "Jan 4, 2026",
    image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=400&q=80",
  },
  {
    id: 11,
    title: "Street Light Installation in Ward 3",
    description: "New solar street lights to be installed along the main road and market area.",
    category: "Panchayat",
    date: "Jan 3, 2026",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
  },
  {
    id: 12,
    title: "Crop Insurance Deadline Extended",
    description: "Last date for Pradhan Mantri Fasal Bima Yojana registration extended to February 15th.",
    category: "Schemes",
    date: "Jan 2, 2026",
    image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=400&q=80",
  },
];

export { allNewsItems };

interface NewsGridSectionProps {
  activeCategory: string;
  currentPage: number;
  itemsPerPage: number;
}

export default function NewsGridSection({ activeCategory, currentPage, itemsPerPage }: NewsGridSectionProps) {
  const filteredNews = activeCategory === "all" 
    ? allNewsItems 
    : allNewsItems.filter(news => news.category.toLowerCase() === activeCategory);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedNews = filteredNews.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-gray-100 rounded-full">
              {activeCategory === "all" ? "All Updates" : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Latest News</h2>
          </div>
        </FadeIn>
        
        {paginatedNews.length === 0 ? (
          <FadeIn>
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📰</span>
              </div>
              <p className="text-gray-500 text-lg">No news found in this category.</p>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedNews.map((news, index) => (
              <FadeIn key={news.id} delay={index * 100}>
                <Card className="overflow-hidden p-0 h-full flex flex-col group bg-white">
                  <div className="relative h-52 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${news.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-white text-black text-xs font-semibold rounded-full shadow-sm">
                        {news.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3 text-gray-400">
                      <CalendarIcon className="w-4 h-4" />
                      <span className="text-sm">{news.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-black mb-3 line-clamp-2 group-hover:text-gray-700 transition-colors leading-snug">
                      {news.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-5 line-clamp-3 flex-1 leading-relaxed">
                      {news.description}
                    </p>
                    <button className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-gray-600 transition-colors group/btn">
                      Read More
                      <ArrowRightIcon className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
