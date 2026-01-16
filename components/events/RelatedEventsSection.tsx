"use client";

import { FadeIn } from "../common";
import { CalendarIcon } from "../common/Icons";
import Link from "next/link";
import { Event, formatEventDate, getCountdownText } from "./eventsData";

interface RelatedEventsSectionProps {
  events: Event[];
  currentSlug: string;
}

export default function RelatedEventsSection({ events, currentSlug }: RelatedEventsSectionProps) {
  const relatedEvents = events.filter(item => item.slug !== currentSlug).slice(0, 3);

  if (relatedEvents.length === 0) return null;

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-white rounded-full">
              Explore More
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Related Events</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedEvents.map((event, index) => (
            <FadeIn key={event.id} delay={index * 100}>
              <Link href={`/events/${event.slug}`}>
                <div className="relative h-72 rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  {/* Full Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${event.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Countdown Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                      {getCountdownText(event.date)}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="text-xs font-medium text-white/70 uppercase tracking-wider mb-1 block">
                      {event.category}
                    </span>
                    
                    <h3 className="text-base font-bold text-white mb-2 line-clamp-2 leading-snug">
                      {event.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-white/90">
                      <CalendarIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">{formatEventDate(event.date)}</span>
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
