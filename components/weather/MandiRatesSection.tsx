"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FadeIn, Pagination } from "../common";
import { cropRates, CropRate } from "./mandiData";
import CropDetailModal from "./CropDetailModal";

const ITEMS_PER_PAGE = 9;

function TrendIcon({ trend }: { trend: CropRate["trend"] }) {
  if (trend === "stable") {
    return (
      <svg className="w-4 h-4 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14" />
      </svg>
    );
  }
  return (
    <svg
      className={`w-4 h-4 ${trend === "up" ? "text-white" : "text-white/70 rotate-180"}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

function MandiRatesInner() {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page");
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const [selectedCrop, setSelectedCrop] = useState<CropRate | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalPages = Math.ceil(cropRates.length / ITEMS_PER_PAGE);
  const validPage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (validPage - 1) * ITEMS_PER_PAGE;
  const paginatedCrops = cropRates.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCardClick = (crop: CropRate) => {
    setSelectedCrop(crop);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCrop(null);
  };

  return (
    <>
      <FadeIn>
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-500 text-sm">
            Showing {paginatedCrops.length} of {cropRates.length} crops
          </p>
          <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full">
            Updated today
          </span>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {paginatedCrops.map((item, index) => (
          <FadeIn key={item.id} delay={index * 30}>
            <div
              onClick={() => handleCardClick(item)}
              className="group relative h-52 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-5">
                {/* Top - Mandi Badge */}
                <div className="flex justify-end">
                  <span className="px-3 py-1 text-xs font-medium bg-white/20 backdrop-blur-sm rounded-full text-white border border-white/20">
                    {item.mandi}
                  </span>
                </div>

                {/* Bottom - Crop Info */}
                <div>
                  <div className="mb-3">
                    <h3 className="text-xl font-bold text-white">{item.crop}</h3>
                    <p className="text-sm text-white/70">{item.cropHindi}</p>
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold text-white">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                      <p className="text-xs text-white/60">per {item.unit}</p>
                    </div>

                    {/* Trend */}
                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/10 backdrop-blur-sm rounded-lg border border-white/10">
                      <TrendIcon trend={item.trend} />
                      <span className="text-sm font-medium text-white">
                        {item.trend === "stable"
                          ? "—"
                          : `${item.trend === "up" ? "+" : "-"}₹${item.change}`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/0 group-hover:bg-white transition-all duration-300" />
            </div>
          </FadeIn>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-10">
          <Pagination
            currentPage={validPage}
            totalPages={totalPages}
          />
        </div>
      )}

      <CropDetailModal
        crop={selectedCrop}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}

export default function MandiRatesSection() {
  return (
    <section id="mandi-rates" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 text-sm font-medium text-black/70 bg-gray-100 rounded-full mb-4">
              Market Prices
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-3">
              Latest Mandi Rates
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Current crop prices from nearby mandis to help you plan your sales
            </p>
          </div>
        </FadeIn>

        <Suspense fallback={<div className="py-12 text-center text-gray-500">Loading...</div>}>
          <MandiRatesInner />
        </Suspense>
      </div>
    </section>
  );
}
