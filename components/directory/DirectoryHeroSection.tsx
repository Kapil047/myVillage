"use client";

import { FadeIn } from "../common";
import { DirectoryIcon } from "../common/Icons";

export default function DirectoryHeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-20">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 text-sm font-medium text-white/90 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
            <DirectoryIcon className="w-5 h-5" />
            Local Services
          </span>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
            Village Directory
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Find doctors, emergency numbers, and local shops in Kalirawan.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">3</span>
              </div>
              <div className="text-left">
                <p className="text-white/60 text-xs">Available</p>
                <p className="text-white font-semibold">Doctors</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">5</span>
              </div>
              <div className="text-left">
                <p className="text-white/60 text-xs">Local</p>
                <p className="text-white font-semibold">Shops</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">4</span>
              </div>
              <div className="text-left">
                <p className="text-white/60 text-xs">Emergency</p>
                <p className="text-white font-semibold">Contacts</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
