"use client";

import { FadeIn } from "../common";
import { CalendarIcon, MapPinIcon, ArrowRightIcon } from "../common/Icons";
import Link from "next/link";
import { formatEventDate, getCountdownText } from "./eventsData";

interface EventDetailHeroProps {
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  image: string;
}

export default function EventDetailHero({ title, category, date, time, location, image }: EventDetailHeroProps) {
  const countdown = getCountdownText(date);
  const isPast = countdown === "Past";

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
            href="/events"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors text-sm"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            Back to Events
          </Link>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-4 py-1.5 bg-white text-black text-sm font-semibold rounded-full capitalize">
              {category}
            </span>
            <span className={`px-4 py-1.5 text-sm font-semibold rounded-full ${
              isPast 
                ? "bg-gray-500/80 text-white" 
                : "bg-white/20 backdrop-blur-sm text-white border border-white/30"
            }`}>
              {countdown}
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg mb-6">
            {title}
          </h1>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="flex flex-wrap items-center gap-6 text-white/80">
            <span className="flex items-center gap-2 text-sm">
              <CalendarIcon className="w-5 h-5" />
              {formatEventDate(date)} • {time}
            </span>
            <span className="flex items-center gap-2 text-sm">
              <MapPinIcon className="w-5 h-5" />
              {location}
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
