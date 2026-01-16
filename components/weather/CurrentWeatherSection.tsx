"use client";

import { FadeIn } from "../common";
import { SunIcon, DropletIcon, WindIcon, MapPinIcon } from "./weatherIcons";

export default function CurrentWeatherSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 text-sm font-medium text-black/70 bg-gray-100 rounded-full mb-4">
              Current Conditions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Today&apos;s Weather
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="max-w-4xl mx-auto">
            <div className="bg-black rounded-3xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                {/* Left Side - Main Weather */}
                <div className="p-8 md:p-10">
                  {/* Location & Live Badge */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2 text-white/70">
                      <MapPinIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">Kalirawan, Haryana</span>
                    </div>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 rounded-full">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      <span className="text-[10px] text-white font-medium">LIVE</span>
                    </span>
                  </div>

                  {/* Temperature & Icon */}
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-2xl flex items-center justify-center">
                      <SunIcon className="w-12 h-12 md:w-14 md:h-14 text-white" />
                    </div>
                    <div>
                      <div className="flex items-start">
                        <span className="text-7xl md:text-8xl font-bold text-white leading-none">24</span>
                        <span className="text-2xl md:text-3xl text-white/50 mt-2">°C</span>
                      </div>
                      <p className="text-white/60 text-lg">Sunny</p>
                    </div>
                  </div>

                  {/* Date */}
                  <p className="text-white/40 text-sm">
                    Friday, 16 January 2026
                  </p>
                </div>

                {/* Right Side - Details */}
                <div className="bg-white/5 p-8 md:p-10 flex flex-col justify-center">
                  <div className="space-y-6">
                    {/* Humidity */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <DropletIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Humidity</p>
                        <p className="text-white text-xl font-semibold">70%</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: "70%" }} />
                      </div>
                    </div>

                    {/* Wind */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <WindIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Wind Speed</p>
                        <p className="text-white text-xl font-semibold">8 km/h</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: "32%" }} />
                      </div>
                    </div>

                    {/* Feels Like */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <SunIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Feels Like</p>
                        <p className="text-white text-xl font-semibold">26°C</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: "52%" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
