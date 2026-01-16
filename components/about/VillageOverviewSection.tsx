"use client";

import { FadeIn, SectionHeader } from "../common";

export default function VillageOverviewSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Our Story"
          title="Our Village"
          description="A glimpse into the heart of Kalirawan"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <FadeIn delay={100}>
            <div className="space-y-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                Kalirawan is a vibrant village nestled in the heart of Haryana, India. 
                Our village has a rich history spanning generations, with deep roots in 
                agricultural traditions and community values.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The fertile lands of Kalirawan have been home to hardworking farmers 
                who cultivate wheat, mustard, and rice. Our farming culture is not just 
                an occupation—it&apos;s a way of life passed down through generations.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Community life in Kalirawan is built on strong bonds of togetherness. 
                From celebrating festivals together to supporting each other during 
                harvests, our village exemplifies the spirit of rural India. Every 
                family here is part of one large extended family.
              </p>
            </div>
          </FadeIn>

          {/* Image Placeholder */}
          <FadeIn delay={200}>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80)`,
                  }}
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl -z-10" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
