"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ContactHeroSection,
  ContactFormSection,
  PanchayatOfficeSection,
  QuickContactSection,
  MapSection,
  FAQSection,
} from "@/components/contact";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <ContactHeroSection />
      <ContactFormSection />
      <PanchayatOfficeSection />
      <QuickContactSection />
      <MapSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
