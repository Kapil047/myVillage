"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { FadeIn, Button, WheatIcon, ArrowRightIcon } from "./common";

import "swiper/css";
import "swiper/css/effect-fade";

const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80",
    alt: "Golden wheat field at sunset",
  },
  {
    url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80",
    alt: "Green rice paddy fields",
  },
  {
    url: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80",
    alt: "Farmer working in field",
  },
  {
    url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=80",
    alt: "Rural village landscape",
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={1500}
          className="h-full w-full"
        >
          {heroImages.map((image, index) => (
            <SwiperSlide key={index} className="h-full w-full">
              <div
                className="h-full w-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${image.url})` }}
                aria-label={image.alt}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto text-center px-6 py-20">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium text-white/90 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 shadow-sm">
            <WheatIcon className="w-5 h-5" />
            Empowering Rural Communities
          </span>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
            Smart Village
            <span className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              Platform
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md">
            Connecting farmers, services, and communities through digital innovation. 
            Building a sustainable future for rural India.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary">
              <span className="flex items-center gap-2">
                Get Started
                <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Button>
            <Button variant="secondary">Learn More</Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
