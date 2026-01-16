import {
  Header,
  HeroSection,
  FeaturesGridSection,
  VillageInfoSection,
  LiveStatsSection,
  CTABannerSection,
  Footer,
} from "@/components";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <main>
        <HeroSection />
        <FeaturesGridSection />
        <VillageInfoSection />
        <LiveStatsSection />
        <CTABannerSection />
      </main>
      <Footer />
    </div>
  );
}
