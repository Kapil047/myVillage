"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  WeatherHeroSection,
  CurrentWeatherSection,
  WeatherForecastSection,
  MandiRatesSection,
} from "@/components/weather";

export default function WeatherPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <WeatherHeroSection />
      <CurrentWeatherSection />
      <WeatherForecastSection />
      <MandiRatesSection />
      <Footer />
    </main>
  );
}
