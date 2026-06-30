"use client";

import { villageInfo, sarpanchInfo } from "@/app/helper/villageData";
import { FadeIn, SectionHeader } from "../common"; 

export default function PanchayatSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Leadership"
          title={`${villageInfo.name} Village Panchayat`}
          description="Meet the elected representatives serving our community"
        />

        <FadeIn delay={100}>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 shadow-lg text-center">
              {/* Circular Photo Placeholder */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${sarpanchInfo.photoUrl})`,
                  }}
                />
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {sarpanchInfo.name}
              </h3>

              {/* Title */}
              <p className="text-gray-500 font-medium mb-4">
                {sarpanchInfo.title}
              </p>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
                {sarpanchInfo.description}
              </p>

              {/* Village meta info */}
              <p className="text-gray-400 text-sm mt-4">
                {villageInfo.name}, {villageInfo.district}, {villageInfo.state} - {villageInfo.pincode}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}