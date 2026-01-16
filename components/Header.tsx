"use client";

import { useState, useEffect } from "react";
import { WheatIcon } from "./common";

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "News", href: "/news" },
    { label: "Farmers", href: "#farmers" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setIsAtTop(currentScrollY < 10);
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        isAtTop 
          ? "bg-transparent" 
          : "bg-white/95 backdrop-blur-md shadow-lg"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a 
          href="#" 
          className={`flex items-center gap-2 text-xl font-bold transition-colors duration-300 ${
            isAtTop ? "text-white" : "text-gray-900"
          }`}
        >
          <WheatIcon className="w-6 h-6" />
          Smart Village
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative text-sm font-medium transition-colors duration-300 hover:opacity-80 ${
                isAtTop ? "text-white" : "text-gray-700 hover:text-gray-900"
              } after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-current after:transition-all after:duration-300 hover:after:w-full`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button 
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 ${
            isAtTop 
              ? "bg-white text-gray-900 hover:bg-white/90 shadow-lg" 
              : "bg-gray-900 text-white hover:bg-gray-800 shadow-md"
          }`}
        >
          Sign In
        </button>
      </div>
    </header>
  );
}
