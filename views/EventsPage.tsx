"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Pagination } from "@/components/common";
import {
  EventsHeroSection,
  EventsCategoryFilter,
  EventsGridSection,
  CalendarViewSection,
  PastEventsSection,
  upcomingEvents,
} from "@/components/events";

const ITEMS_PER_PAGE = 6;

function EventsPageContent(eventdata: any) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const pageParam = searchParams.get("page");
  const categoryParam = searchParams.get("category");

  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const [activeCategory, setActiveCategory] = useState(categoryParam || "all");

  const filteredEvents = activeCategory === "all"
    ? eventdata?.eventData?.eventsData
    : eventdata?.eventData?.eventsData?.filter((event: { category: string; }) => event.category === activeCategory);
  // console.log(eventdata?.eventData?.eventsData)
  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const validPage = Math.min(Math.max(1, currentPage), totalPages || 1);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Reset to page 1 when category changes
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", category);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      <EventsHeroSection />
      <EventsCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      <div id="upcoming-events">
        <EventsGridSection
          eventData={eventdata}
          activeCategory={activeCategory}
          currentPage={validPage}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </div>
      <Pagination
        currentPage={validPage}
        totalPages={totalPages}
      />
      <CalendarViewSection />
      <PastEventsSection />
    </>
  );
}

export default function EventsPage(eventsData : any) {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Suspense fallback={<div className="py-12 text-center text-gray-500">Loading...</div>}>
        <EventsPageContent eventData={eventsData} />
      </Suspense>
      <Footer />
    </main>
  );
}
