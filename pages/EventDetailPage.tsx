"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  EventDetailHero,
  EventDetailContent,
  RelatedEventsSection,
  allEvents,
  getEventBySlug,
} from "@/components/events";
import { notFound } from "next/navigation";

interface EventDetailPageProps {
  slug: string;
}

export default function EventDetailPage({ slug }: EventDetailPageProps) {
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <EventDetailHero
        title={event.title}
        category={event.category}
        date={event.date}
        time={event.time}
        location={event.location}
        image={event.image}
      />
      <EventDetailContent event={event} />
      <RelatedEventsSection events={allEvents} currentSlug={slug} />
      <Footer />
    </main>
  );
}
