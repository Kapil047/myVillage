"use client";

import { DirectoryEntry } from "./directoryData";
import { UserCircleIcon } from "../common/Icons";

interface DirectoryCardProps {
  entry: DirectoryEntry;
  onClick: () => void;
}

const categoryLabels = {
  doctor: "Doctor",
  emergency: "Emergency",
  shop: "Shop",
  villager: "Villager",
};

export default function DirectoryCard({ entry, onClick }: DirectoryCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      <div className="flex flex-col items-center text-center gap-2">
        {/* Avatar */}
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {entry.photo ? (
            <img 
              src={entry.photo} 
              alt={entry.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <UserCircleIcon className="w-8 h-8 text-gray-400" />
          )}
        </div>

        {/* Info */}
        <div className="w-full">
          <h3 className="text-sm font-semibold text-gray-900 truncate">{entry.name}</h3>
          {entry.nickname && (
            <p className="text-xs text-gray-500 italic truncate">&quot;{entry.nickname}&quot;</p>
          )}
          <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-1 bg-gray-100 text-gray-600">
            {categoryLabels[entry.category]}
          </span>
        </div>
      </div>
    </div>
  );
}
