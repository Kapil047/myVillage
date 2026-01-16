"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FadeIn } from "../common";
import { Pagination } from "../common";
import DirectoryCard from "./DirectoryCard";
import DirectoryProfileModal from "./DirectoryProfileModal";
import { directoryEntries, DirectoryEntry } from "./directoryData";

interface DirectoryGridSectionProps {
  activeCategory: string;
  searchQuery: string;
}

const ITEMS_PER_PAGE = 12;

function DirectoryGridInner({ activeCategory, searchQuery }: DirectoryGridSectionProps) {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page");
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  
  const [selectedEntry, setSelectedEntry] = useState<DirectoryEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredEntries = directoryEntries.filter((entry) => {
    const matchesCategory = activeCategory === "all" || entry.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.nickname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredEntries.length / ITEMS_PER_PAGE);
  const validPage = Math.min(Math.max(1, currentPage), totalPages || 1);
  const startIndex = (validPage - 1) * ITEMS_PER_PAGE;
  const paginatedEntries = filteredEntries.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCardClick = (entry: DirectoryEntry) => {
    setSelectedEntry(entry);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEntry(null);
  };

  return (
    <>
      <FadeIn>
        <div className="mb-4">
          <p className="text-gray-500 text-sm">
            Showing {paginatedEntries.length} of {filteredEntries.length} results
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {paginatedEntries.map((entry, index) => (
          <FadeIn key={entry.id} delay={index * 30}>
            <DirectoryCard entry={entry} onClick={() => handleCardClick(entry)} />
          </FadeIn>
        ))}
      </div>

      {filteredEntries.length === 0 && (
        <FadeIn>
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No results found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter</p>
          </div>
        </FadeIn>
      )}

      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination currentPage={validPage} totalPages={totalPages} />
        </div>
      )}

      <DirectoryProfileModal entry={selectedEntry} isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}

export default function DirectoryGridSection(props: DirectoryGridSectionProps) {
  return (
    <section className="py-8 px-6">
      <div className="max-w-6xl mx-auto">
        <Suspense fallback={<div className="py-12 text-center text-gray-500">Loading...</div>}>
          <DirectoryGridInner {...props} />
        </Suspense>
      </div>
    </section>
  );
}
