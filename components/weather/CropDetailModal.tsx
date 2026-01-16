    "use client";

import { useEffect } from "react";
import { CropRate } from "./mandiData";

interface CropDetailModalProps {
  crop: CropRate | null;
  isOpen: boolean;
  onClose: () => void;
}

function TrendIcon({ trend, className = "w-4 h-4" }: { trend: CropRate["trend"]; className?: string }) {
  if (trend === "stable") {
    return (
      <svg className={`${className} text-gray-400`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14" />
      </svg>
    );
  }
  return (
    <svg
      className={`${className} ${trend === "up" ? "text-black" : "text-gray-400 rotate-180"}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

export default function CropDetailModal({ crop, isOpen, onClose }: CropDetailModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !crop) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-lg transition-colors z-20"
        >
          <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Header with Image */}
        <div className="relative h-48 flex-shrink-0">
          <img
            src={crop.image}
            alt={crop.crop}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* Crop Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{crop.crop}</h2>
                <p className="text-white/70">{crop.cropHindi}</p>
              </div>
              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white border border-white/20">
                {crop.mandi} Mandi
              </span>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Current Price Card */}
          <div className="bg-gray-50 rounded-2xl p-5 mb-6">
            <p className="text-sm text-gray-500 mb-2">Current Price</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-4xl font-bold text-black">
                  ₹{crop.price.toLocaleString("en-IN")}
                </p>
                <p className="text-gray-400">per {crop.unit}</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-gray-200">
                <TrendIcon trend={crop.trend} className="w-5 h-5" />
                <span
                  className={`font-semibold ${
                    crop.trend === "up"
                      ? "text-black"
                      : crop.trend === "down"
                      ? "text-gray-500"
                      : "text-gray-400"
                  }`}
                >
                  {crop.trend === "stable"
                    ? "No change"
                    : `${crop.trend === "up" ? "+" : "-"}₹${crop.change}`}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">About</p>
            <p className="text-gray-700">{crop.description}</p>
          </div>

          {/* Old Rates */}
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-3">Price History</p>
            <div className="space-y-2">
              {crop.oldRates.map((rate, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl"
                >
                  <span className="text-gray-600">{rate.date}</span>
                  <span className="font-semibold text-black">
                    ₹{rate.price.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 p-6 border-t border-gray-100">
          <p className="text-center text-xs text-gray-400">
            Prices updated today • Source: {crop.mandi} Agricultural Market
          </p>
        </div>
      </div>
    </div>
  );
}
