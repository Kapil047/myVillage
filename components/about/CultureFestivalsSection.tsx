"use client";

import { FadeIn, SectionHeader } from "../common";

const festivals = [
  {
    title: "Holi Celebration",
    image: "https://images.unsplash.com/photo-1576398289164-c48dc021b4e1?w=600&q=80",
    description: "The festival of colors brings the entire village together with music, dance, and traditional sweets.",
    category: "Festival",
  },
  {
    title: "Village Fair (Mela)",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80",
    description: "Annual village fair featuring local crafts, food stalls, and cultural performances.",
    category: "Annual Event",
  },
  {
    title: "Community Gatherings",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
    description: "Regular community meetings and celebrations that strengthen our village bonds.",
    category: "Community",
  },
];

export default function CultureFestivalsSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Traditions"
          title="Culture & Festivals"
          description="Celebrating our rich heritage and traditions"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {festivals.map((festival, index) => (
            <FadeIn key={festival.title} delay={index * 100}>
              <div className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Full Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${festival.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Category Badge - Top Right with glassmorphism */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                    {festival.category}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                    {festival.title}
                  </h3>
                  
                  <p className="text-sm text-white/80 line-clamp-2">
                    {festival.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
