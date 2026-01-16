"use client";

import { useState, useEffect } from "react";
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

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEvents = activeCategory === "all"
    ? upcomingEvents
    : upcomingEvents.filter(event => event.category === activeCategory);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 600, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <EventsHeroSection />
      <EventsCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <div id="upcoming-events">
        <EventsGridSection 
          activeCategory={activeCategory}
          currentPage={currentPage}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <CalendarViewSection />
      <PastEventsSection />
      <Footer />
    </main>
  );
}
