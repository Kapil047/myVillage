"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "../common";
import { SunIcon, CloudSunIcon, CloudIcon, CloudRainIcon } from "./weatherIcons";
import { ForecastDay, VILLAGE_COORDS, getWeatherForecast } from "@/app/helper/weather";

// Map icon code to our components
const getIconComponent = (iconCode: string) => {
  if (!iconCode) return SunIcon;
  if (iconCode.includes('01')) return SunIcon;
  if (iconCode.includes('02')) return CloudSunIcon;
  if (iconCode.includes('03') || iconCode.includes('04')) return CloudIcon;
  if (iconCode.includes('09') || iconCode.includes('10') || iconCode.includes('11')) return CloudRainIcon;
  if (iconCode.includes('13')) return CloudRainIcon;
  return SunIcon;
};

export default function WeatherForecastSection() {
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const data = await getWeatherForecast(VILLAGE_COORDS.lat, VILLAGE_COORDS.lon);
        if (data && data.length > 0) {
          setForecast(data);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, []);

  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-gray-200 rounded mx-auto mb-4" />
            <div className="h-12 w-64 bg-gray-200 rounded mx-auto mb-8" />
            <div className="flex gap-3 justify-center flex-wrap">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-28 h-28 bg-gray-200 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || forecast.length === 0) {
    return (
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-2 text-sm font-medium text-black/70 bg-gray-100 rounded-full mb-4">
            5-Day Outlook
          </span>
          <p className="text-gray-500">Unable to fetch forecast data</p>
        </div>
      </section>
    );
  }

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

        <FadeIn delay={100}>
          <div className="flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible scrollbar-hide">
            {forecast.map((day) => {
              const IconComponent = getIconComponent(day.icon);
              return (
                <div key={day.day} className="group cursor-pointer flex-shrink-0">
                  <div 
                    className={`w-28 h-28 md:w-auto md:h-auto md:aspect-square rounded-2xl md:rounded-3xl relative overflow-hidden transition-all duration-300 ${
                      day.isToday 
                        ? "bg-black ring-4 ring-black/10" 
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-3 md:p-4">
                      <p className={`text-xs font-medium mb-2 ${
                        day.isToday ? "text-white/60" : "text-gray-500"
                      }`}>
                        {day.day}
                      </p>

                      <IconComponent className={`w-8 h-8 md:w-10 md:h-10 mb-2 md:mb-3 transition-transform duration-300 group-hover:scale-110 ${
                        day.isToday ? "text-white" : "text-black"
                      }`} />

                      <p className={`text-xl md:text-2xl font-bold ${
                        day.isToday ? "text-white" : "text-black"
                      }`}>
                        {day.high}°
                      </p>

                      <p className={`text-xs ${
                        day.isToday ? "text-white/40" : "text-gray-400"
                      }`}>
                        {day.low}°
                      </p>
                    </div>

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