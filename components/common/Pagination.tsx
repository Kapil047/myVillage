"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Suspense } from "react";
import FadeIn from "./FadeIn";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
}

function PaginationInner({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const handlePageChange = (page: number) => {
    if (onPageChange) {
      onPageChange(page);
    }
    
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) pages.push(i);
      
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    
    return pages;
  };

  return (
    <div className="flex justify-center items-center gap-2">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
          currentPage === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white border border-gray-200 text-gray-700 hover:border-black hover:bg-gray-50"
        }`}
      >
        Previous
      </button>
      
      {getPageNumbers().map((page, index) => (
        typeof page === "string" ? (
          <span key={`ellipsis-${index}`} className="px-2 text-gray-400">
            {page}
          </span>
        ) : (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-10 h-10 rounded-full text-sm font-medium transition-all duration-300 ${
              currentPage === page
                ? "bg-black text-white shadow-lg"
                : "bg-white border border-gray-200 text-gray-700 hover:border-black"
            }`}
          >
            {page}
          </button>
        )
      ))}
      
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
          currentPage === totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-white border border-gray-200 text-gray-700 hover:border-black hover:bg-gray-50"
        }`}
      >
        Next
      </button>
    </div>
  );
}

export default function Pagination(props: PaginationProps) {
  if (props.totalPages <= 1) return null;

  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <Suspense fallback={<div className="h-10" />}>
            <PaginationInner {...props} />
          </Suspense>
        </FadeIn>
      </div>
    </section>
  );
}
