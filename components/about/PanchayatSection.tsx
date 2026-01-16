"use client";

import { FadeIn, SectionHeader } from "../common";

export default function PanchayatSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Leadership"
          title="Village Panchayat"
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
                    backgroundImage: `url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80)`,
                  }}
                />
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Shri Rampal Singh
              </h3>

              {/* Title */}
              <p className="text-gray-500 font-medium mb-4">
                Sarpanch (Panchayat President)
              </p>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed max-w-lg mx-auto">
                Serving Kalirawan village since 2020, Shri Rampal Singh has been 
                instrumental in bringing digital initiatives and infrastructure 
                development to our community. Under his leadership, the village 
                has seen significant improvements in roads, water supply, and 
                educational facilities.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
