"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "../common";

const facts = [
  {
    value: 2500,
    suffix: "+",
    label: "Population",
    description: "Residents call Kalirawan home",
  },
  {
    value: 1200,
    suffix: "",
    label: "Acres",
    description: "Of fertile agricultural land",
  },
  {
    value: 3,
    suffix: "",
    label: "Main Crops",
    description: "Wheat, Mustard & Rice",
  },
  {
    value: 1,
    suffix: "",
    label: "District",
    description: "Hisar, Haryana",
  },
];

function useCountUp(end: number, duration: number = 1500, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);

  return count;
}


function FactCard({ 
  value, 
  suffix, 
  label, 
  description, 
  index 
}: { 
  value: number; 
  suffix: string; 
  label: string; 
  description: string; 
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [startCount, setStartCount] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 1500, startCount);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
            setStartCount(true);
          }, index * 150);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`relative group transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {/* Glow effect */}
      <div className="absolute -inset-2 bg-gray-900/5 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card */}
      <div className="relative bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 opacity-50 rounded-full -translate-y-1/2 translate-x-1/2" />
        
        {/* Number */}
        <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">
          {label === "District" ? "" : count}{suffix}
          {label === "District" && "Hisar"}
        </div>
        
        {/* Label */}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{label}</h3>
        
        {/* Description */}
        <p className="text-gray-500 text-sm">{description}</p>
        
        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </div>
  );
}

export default function KeyFactsSection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 via-white to-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-gray-100 rounded-full">
              Quick Facts
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Village at a Glance
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Key numbers that define our thriving community
            </p>
          </div>
        </FadeIn>

        {/* Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((fact, index) => (
            <FactCard key={fact.label} {...fact} index={index} />
          ))}
        </div>

        {/* Bottom decorative element */}
        <FadeIn delay={600}>
          <div className="mt-16 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gray-300" />
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <div className="w-2 h-2 rounded-full bg-gray-500" />
              <div className="w-2 h-2 rounded-full bg-gray-600" />
              <div className="w-2 h-2 rounded-full bg-gray-700" />
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gray-300" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
