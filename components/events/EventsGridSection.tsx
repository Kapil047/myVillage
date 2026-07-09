"use client";

import Link from "next/link";
import { FadeIn } from "../common";
import { CalendarIcon } from "../common/Icons";
import { upcomingEvents, formatEventDate, getCountdownText } from "../../app/helper/eventsData";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

interface EventsGridSectionProps {
  activeCategory: string;
  currentPage: number;
  itemsPerPage: number;
  eventData: any
}

export default function EventsGridSection({ activeCategory, currentPage, itemsPerPage, eventData }: EventsGridSectionProps) {
  const CMS_HOST_URL = process.env.API_HOST_URL ?? "";
  const filteredEvents = activeCategory === "all"
    ? eventData?.eventData?.eventsData
    : eventData?.eventData?.eventsData?.filter((event: { category: string; }) => event?.category === activeCategory);
  // console.log(eventData)
  // console.log(filteredEvents)
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEvents = filteredEvents?.slice(startIndex, startIndex + itemsPerPage);
  // console.log(paginatedEvents.length)

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-black/70 bg-gray-100 rounded-full">
              Mark Your Calendar
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Upcoming Events</h2>
          </div>
        </FadeIn>

        {(!paginatedEvents || paginatedEvents.length === 0) ? (
          <FadeIn>
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CalendarIcon className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 text-lg">No events found in this category.</p>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedEvents?.map((event: { id: Key | null | undefined; slug: any; image?: { url?: string | number }; date: string; category: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; title: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; time: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: number) => (
              <FadeIn key={event.id} delay={index * 100}>
                <Link href={`/events/${event.slug}`}>
                  <div className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                    {/* Full Background Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${CMS_HOST_URL + (event.image?.url ?? "")})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Countdown Badge - Top Right */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                        {getCountdownText(event.date)}
                      </span>
                    </div>

                    {/* Bottom Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      {/* Category as subtle text */}
                      <span className="text-xs font-medium text-white/70 uppercase tracking-wider mb-1 block">
                        {event.category}
                      </span>

                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 leading-snug">
                        {event.title}
                      </h3>

                      <div className="flex items-center gap-2 text-white/90">
                        <CalendarIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">{formatEventDate(event.date)} • {event.time}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
