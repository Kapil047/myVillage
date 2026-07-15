"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "../common";
import { SunIcon, CloudRainIcon, CloudIcon, CloudSunIcon } from "./weatherIcons";
import { getCurrentWeather, VILLAGE_COORDS, CurrentWeather } from "@/app/helper/weather";

// Get weather icon based on description
const getWeatherIcon = (desc: string) => {
  if (!desc) return SunIcon;
  const lower = desc.toLowerCase();
  if (lower.includes('rain') || lower.includes('drizzle')) return CloudRainIcon;
  if (lower.includes('cloud') && lower.includes('clear')) return CloudSunIcon;
  if (lower.includes('cloud')) return CloudIcon;
  return SunIcon;
};

export default function WeatherHeroSection() {
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await getCurrentWeather(VILLAGE_COORDS.lat, VILLAGE_COORDS.lon);
        if (data) {
          setWeather(data);
        }
      } catch (err) {
        console.error('Error fetching weather:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const WeatherIconComponent = weather ? getWeatherIcon(weather.description) : SunIcon;

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-20">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 text-sm font-medium text-white/90 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
            <SunIcon className="w-5 h-5" />
            Live Updates
          </span>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
            Weather &
            <span className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              Mandi Rates
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Live weather updates and latest crop market prices for Sarangpur farmers.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            {/* Temperature Card - Live */}
            <div className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 min-w-[140px]">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                {loading ? (
                  <div className="w-6 h-6 animate-pulse bg-white/20 rounded" />
                ) : (
                  <WeatherIconComponent className="w-6 h-6 text-white" />
                )}
              </div>
              <div className="text-left">
                <p className="text-white/60 text-xs">Current</p>
                <p className="text-white font-semibold text-lg">
                  {loading ? '--' : `${weather?.temp || '--'}°C`}
                </p>
              </div>
            </div>

            {/* Weather Condition Card */}
            <div className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 min-w-[140px]">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🌤️</span>
              </div>
              <div className="text-left">
                <p className="text-white/60 text-xs">Condition</p>
                <p className="text-white font-semibold text-sm capitalize truncate max-w-[80px]">
                  {loading ? '--' : weather?.description || 'Clear'}
                </p>
              </div>
            </div>

            {/* Forecast Days Card */}
            <div className="flex items-center gap-3 px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 min-w-[140px]">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">7</span>
              </div>
              <div className="text-left">
                <p className="text-white/60 text-xs">Day</p>
                <p className="text-white font-semibold">Forecast</p>
              </div>
            </div>
          </div>

          {/* Live Weather Status */}
          {!loading && weather && (
            <div className="mt-6">
              <p className="text-white/50 text-sm">
                {weather.humidity > 0 && `💧 ${weather.humidity}% humidity`}
                {weather.windSpeed > 0 && ` • 💨 ${weather.windSpeed} km/h wind`}
                {weather.rainChance !== undefined && weather.rainChance > 0 && ` • ☔ ${weather.rainChance}% rain chance`}
              </p>
            </div>
          )}

          {/* Loading Skeleton */}
          {loading && (
            <div className="mt-6">
              <p className="text-white/40 text-sm animate-pulse">Loading weather data...</p>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}