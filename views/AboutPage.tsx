"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  AboutHeroSection,
  VillageOverviewSection,
  KeyFactsSection,
  PanchayatSection,
  CultureFestivalsSection,
  VillageMapSection,
} from "@/components/about";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <AboutHeroSection />
      <VillageOverviewSection />
      <KeyFactsSection />
      <PanchayatSection />
      <CultureFestivalsSection />
      <VillageMapSection />
      <Footer />
    </main>
  );
}
