"use client";

import { FadeIn, SectionHeader } from "../common";
import { MapPinIcon } from "../common/Icons";

export default function MapSection() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge={<><MapPinIcon className="w-4 h-4 inline mr-2" />Location</>}
          title="Find Us on Map"
          description="Sarangpur, Haryana, India"
        />

        <FadeIn delay={100}>
          <div className="relative">
            {/* Map Embed */}
            <div className="aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden border border-gray-200 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27844.27659844!2d75.7!3d29.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391232e!2sHisar%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sarangpur Village Location"
                className="w-full h-full"
              />
            </div>

            {/* Location label */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                <span className="font-medium">Address:</span> Sarangpur Village, Hisar District, Haryana, India
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
