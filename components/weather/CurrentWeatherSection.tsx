"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "../common";
import { 
  SunIcon, DropletIcon, WindIcon, MapPinIcon, 
  CloudRainIcon, CloudIcon, CloudSunIcon 
} from "./weatherIcons";
import { 
  CurrentWeather, 
  ExtendedForecast,
  getCurrentWeather, 
  getExtendedForecast,
  VILLAGE_COORDS,
  isRainExpected,
  getRainAlert
} from "@/app/helper/weather";

// Get weather icon based on description
const getWeatherIcon = (desc: string) => {
  if (!desc) return SunIcon;
  const lower = desc.toLowerCase();
  if (lower.includes('rain') || lower.includes('drizzle')) return CloudRainIcon;
  if (lower.includes('cloud') && lower.includes('clear')) return CloudSunIcon;
  if (lower.includes('cloud')) return CloudIcon;
  return SunIcon;
};

export default function CurrentWeatherSection() {
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<ExtendedForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const [weatherData, forecastData] = await Promise.all([
          getCurrentWeather(VILLAGE_COORDS.lat, VILLAGE_COORDS.lon),
          getExtendedForecast(VILLAGE_COORDS.lat, VILLAGE_COORDS.lon),
        ]);

        if (weatherData) {
          setWeather(weatherData);
        } else {
          setError(true);
        }

        if (forecastData) {
          setForecast(forecastData);
        }
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, []);

  const getFormattedDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  // Loading state
  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 text-sm font-medium text-black/70 bg-gray-100 rounded-full mb-4">
              Current Conditions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Today&apos;s Weather</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse">
              <div className="bg-gray-200 rounded-3xl h-64 md:h-72 w-full" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error || !weather) {
    return (
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 text-sm font-medium text-black/70 bg-gray-100 rounded-full mb-4">
              Current Conditions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-black">Today&apos;s Weather</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-black rounded-3xl p-10 text-center">
              <p className="text-white/70">Unable to fetch weather data</p>
              <p className="text-white/40 text-sm mt-2">Please try again later</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const WeatherIconComponent = getWeatherIcon(weather.description);
  const hasRain = isRainExpected(weather.rainChance || 0);
  const rainAlert = getRainAlert(weather.rainChance || 0);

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
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2 text-white/70">
                      <MapPinIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {weather.city}, {weather.country}
                      </span>
                    </div>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 rounded-full">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      <span className="text-[10px] text-white font-medium">LIVE</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-6 mb-4">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-2xl flex items-center justify-center">
                      <WeatherIconComponent className="w-12 h-12 md:w-14 md:h-14 text-white" />
                    </div>
                    <div>
                      <div className="flex items-start">
                        <span className="text-7xl md:text-8xl font-bold text-white leading-none">
                          {weather.temp}
                        </span>
                        <span className="text-2xl md:text-3xl text-white/50 mt-2">°C</span>
                      </div>
                      <p className="text-white/60 text-lg capitalize">{weather.description}</p>
                    </div>
                  </div>

                  {/* Rain Alert */}
                  {hasRain && (
                    <div className="mb-4 p-3 bg-blue-500/20 border border-blue-400/30 rounded-xl">
                      <p className="text-blue-300 text-sm font-medium">
                        {rainAlert} ({weather.rainChance}% chance)
                      </p>
                    </div>
                  )}

                  <p className="text-white/40 text-sm">{getFormattedDate()}</p>
                </div>

                {/* Right Side - Details */}
                <div className="bg-white/5 p-8 md:p-10 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <DropletIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Humidity</p>
                        <p className="text-white text-xl font-semibold">{weather.humidity}%</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: `${weather.humidity}%` }} />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <WindIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Wind Speed</p>
                        <p className="text-white text-xl font-semibold">{weather.windSpeed} km/h</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: `${Math.min(weather.windSpeed / 20 * 100, 100)}%` }} />
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <SunIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Feels Like</p>
                        <p className="text-white text-xl font-semibold">{weather.feelsLike}°C</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-white rounded-full" style={{ width: `${(weather.feelsLike / 50) * 100}%` }} />
                      </div>
                    </div>

                    {/* Rain Chance */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                        <CloudRainIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white/50 text-sm">Rain Chance</p>
                        <p className="text-white text-xl font-semibold">{weather.rainChance || 0}%</p>
                      </div>
                      <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${hasRain ? 'bg-blue-400' : 'bg-white/30'}`} 
                          style={{ width: `${Math.min(weather.rainChance || 0, 100)}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tomorrow & Day After Forecast */}
              {forecast && (forecast.tomorrow || forecast.dayAfter) && (
                <div className="border-t border-white/10 p-6 md:p-8">
                  <p className="text-white/50 text-sm font-medium mb-4">📅 Coming Days</p>
                  <div className="grid grid-cols-2 gap-4">
                    {forecast.tomorrow && (
                      <div className="bg-white/5 rounded-2xl p-4">
                        <p className="text-white/60 text-xs font-medium">Tomorrow</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            {getWeatherIcon(forecast.tomorrow.description)({ className: "w-6 h-6 text-white/70" })}
                            <span className="text-white text-sm capitalize">{forecast.tomorrow.description}</span>
                          </div>
                          <div>
                            <span className="text-white font-bold">{forecast.tomorrow.high}°</span>
                            <span className="text-white/40 text-sm ml-1">/{forecast.tomorrow.low}°</span>
                          </div>
                        </div>
                        {forecast.tomorrow.rainChance > 0 && (
                          <p className={`text-xs mt-1 ${forecast.tomorrow.rainChance >= 50 ? 'text-blue-300' : 'text-white/40'}`}>
                            ☔ {forecast.tomorrow.rainChance}% rain
                          </p>
                        )}
                      </div>
                    )}

                    {forecast.dayAfter && (
                      <div className="bg-white/5 rounded-2xl p-4">
                        <p className="text-white/60 text-xs font-medium">Day After</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            {getWeatherIcon(forecast.dayAfter.description)({ className: "w-6 h-6 text-white/70" })}
                            <span className="text-white text-sm capitalize">{forecast.dayAfter.description}</span>
                          </div>
                          <div>
                            <span className="text-white font-bold">{forecast.dayAfter.high}°</span>
                            <span className="text-white/40 text-sm ml-1">/{forecast.dayAfter.low}°</span>
                          </div>
                        </div>
                        {forecast.dayAfter.rainChance > 0 && (
                          <p className={`text-xs mt-1 ${forecast.dayAfter.rainChance >= 50 ? 'text-blue-300' : 'text-white/40'}`}>
                            ☔ {forecast.dayAfter.rainChance}% rain
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}