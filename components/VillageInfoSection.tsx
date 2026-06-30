"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Population", value: "2,500+" },
  { label: "Area", value: "1,200 acres" },
  { label: "Main Crops", value: "Wheat, Mustard, Rice" },
  { label: "Panchayat Head", value: "Shri Ramesh Kumar" },
];

export default function VillageInfoSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Sarangpur Village</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Sarangpur is an agriculture-based village in Haryana with over 2,500 residents. The village is known for its farming culture, strong community bonds, and growing digital awareness. This platform connects villagers with important information, services, and opportunities in one simple place.
            </p>
          </div>

          <div className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="bg-white/20 backdrop-blur-md border border-white/30 shadow-lg rounded-2xl p-8 bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
                  <svg className="w-10 h-10 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Panchayat Head</p>
                  <p className="font-semibold text-gray-900">Shri Ramesh Kumar</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {stats.slice(0, 3).map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-white/50 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className="font-semibold text-gray-900 text-sm">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
