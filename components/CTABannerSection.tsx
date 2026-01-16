"use client";

import { useEffect, useRef, useState } from "react";

export default function CTABannerSection() {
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
    <section ref={ref} className="py-20 px-6 bg-gradient-to-br from-gray-100 via-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.03)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.02)_0%,transparent_50%)]" />
      
      <div className={`max-w-4xl mx-auto relative z-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="bg-white/70 backdrop-blur-md border border-gray-200/80 shadow-xl rounded-2xl p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Join the Kalirawan Digital Community
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Stay connected, informed, and empowered with your village — all from your mobile phone.
          </p>
          <button className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/20 active:scale-95">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
