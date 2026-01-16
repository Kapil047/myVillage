"use client";

import { useEffect, useState } from "react";
import { DirectoryEntry } from "./directoryData";
import { PhoneIcon, MapPinIcon, UserCircleIcon } from "../common/Icons";

interface DirectoryProfileModalProps {
  entry: DirectoryEntry | null;
  isOpen: boolean;
  onClose: () => void;
}

const categoryLabels = {
  doctor: "Doctor",
  emergency: "Emergency",
  shop: "Shop",
  villager: "Villager",
};

// Get high quality image URL (for expanded view)
const getHighQualityImage = (url: string) => {
  if (url.includes("unsplash.com")) {
    return url.replace(/w=\d+/, "w=800").replace(/q=\d+/, "q=90");
  }
  return url;
};

export default function DirectoryProfileModal({ entry, isOpen, onClose }: DirectoryProfileModalProps) {
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setIsImageExpanded(false);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !entry) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Expanded Image - absolute inset-0 inside modal with smooth transition */}
        <div 
          className={`absolute inset-0 z-20 bg-black flex items-center justify-center cursor-pointer transition-all duration-500 ease-in-out ${
            isImageExpanded ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={() => setIsImageExpanded(false)}
        >
          {entry.photo && (
            <img 
              src={getHighQualityImage(entry.photo)} 
              alt={entry.name} 
              className={`w-full h-full object-cover transition-transform duration-500 ease-in-out ${
                isImageExpanded ? "scale-100" : "scale-90"
              }`}
            />
          )}
          <button
            onClick={() => setIsImageExpanded(false)}
            className={`absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 ${
              isImageExpanded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            }`}
          >
            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors z-10"
        >
          <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="relative pt-8 pb-6 px-6 text-center overflow-hidden">
          {/* Background Image */}
          {entry.photo && (
            <div className="absolute inset-0 z-0">
              <img src={entry.photo} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            </div>
          )}
          {!entry.photo && <div className="absolute inset-0 bg-gray-50 z-0" />}
          
          {/* Content */}
          <div className="relative z-10">
            <div 
              onClick={() => entry.photo && setIsImageExpanded(true)}
              className={`w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg transition-all duration-300 ${
                entry.photo ? "cursor-pointer hover:ring-4 hover:ring-white/40 hover:scale-105" : ""
              }`}
            >
              {entry.photo ? (
                <img src={entry.photo} alt={entry.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <UserCircleIcon className="w-12 h-12 text-gray-400" />
                </div>
              )}
            </div>
            <h2 className={`text-xl font-bold ${entry.photo ? "text-white" : "text-gray-900"}`}>{entry.name}</h2>
            {entry.nickname && (
              <p className={`text-sm italic mt-1 ${entry.photo ? "text-white/80" : "text-gray-500"}`}>&quot;{entry.nickname}&quot;</p>
            )}
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-3 ${entry.photo ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"}`}>
              {categoryLabels[entry.category]}
            </span>
          </div>
        </div>

        <div className="p-6">
          {entry.description && (
            <div className="mb-4">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">About</p>
              <p className="text-gray-700">{entry.description}</p>
            </div>
          )}
          
          <div className="mb-6">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Phone</p>
            <p className="text-lg font-semibold text-gray-900">{entry.phone}</p>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-all duration-300">
              <PhoneIcon className="w-4 h-4" />
              Call
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-all duration-300">
              <MapPinIcon className="w-4 h-4" />
              Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
