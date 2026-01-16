"use client";

import { FadeIn } from "../common";
import { SunIcon, CloudSunIcon, CloudIcon, CloudRainIcon } from "./weatherIcons";

const forecastData = [
  { day: "Today", date: "16", month: "Jan", high: 24, low: 18, icon: SunIcon, isToday: true },
  { day: "Sat", date: "17", month: "Jan", high: 26, low: 19, icon: CloudSunIcon, isToday: false },
  { day: "Sun", date: "18", month: "Jan", high: 25, low: 20, icon: CloudIcon, isToday: false },
  { day: "Mon", date: "19", month: "Jan", high: 22, low: 17, icon: CloudRainIcon, isToday: false },
  { day: "Tue", date: "20", month: "Jan", high: 24, low: 18, icon: SunIcon, isToday: false },
];

export default function WeatherForecastSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 text-sm font-medium text-black/70 bg-gray-100 rounded-full mb-4">
              5-Day Outlook
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Weather Forecast
            </h2>
          </div>
        </FadeIn>

        {/* Square Cards - Horizontal scroll on mobile, grid on desktop */}
        <FadeIn delay={100}>
          <div className="flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible scrollbar-hide">
            {forecastData.map((day) => {
              const IconComponent = day.icon;
              return (
                <div
                  key={day.day}
                  className="group cursor-pointer flex-shrink-0"
                >
                  <div 
                    className={`w-28 h-28 md:w-auto md:h-auto md:aspect-square rounded-2xl md:rounded-3xl relative overflow-hidden transition-all duration-300 ${
                      day.isToday 
                        ? "bg-black ring-4 ring-black/10" 
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-3 md:p-4">
                      {/* Day */}
                      <p className={`text-xs font-medium mb-2 ${
                        day.isToday ? "text-white/60" : "text-gray-500"
                      }`}>
                        {day.day}
                      </p>

                      {/* Icon */}
                      <IconComponent className={`w-8 h-8 md:w-10 md:h-10 mb-2 md:mb-3 transition-transform duration-300 group-hover:scale-110 ${
                        day.isToday ? "text-white" : "text-black"
                      }`} />

                      {/* Temperature */}
                      <p className={`text-xl md:text-2xl font-bold ${
                        day.isToday ? "text-white" : "text-black"
                      }`}>
                        {day.high}°
                      </p>

                      {/* Low temp */}
                      <p className={`text-xs ${
                        day.isToday ? "text-white/40" : "text-gray-400"
                      }`}>
                        {day.low}°
                      </p>
                    </div>

                    {/* Today indicator dot */}
                    {day.isToday && (
                      <div className="absolute top-2 right-2 md:top-3 md:right-3">
                        <span className="w-2 h-2 bg-white rounded-full block animate-pulse" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
