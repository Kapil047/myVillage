"use client";

import { useState, useEffect   } from "react";
import { WheatIcon, NewspaperIcon, CalendarIcon, DirectoryIcon, PhoneIcon, UsersIcon } from "./common";
// import { useSearchParams } from "next/navigation"; 

const HomeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const WeatherIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="M4.93 4.93l1.41 1.41" />
    <path d="M17.66 17.66l1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="M6.34 17.66l-1.41 1.41" />
    <path d="M19.07 4.93l-1.41 1.41" />
  </svg>
);

const InfoIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//  const searchParams = useSearchParams();
//   const lang = searchParams.get('lang');

  const navLinks = [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "About", href: "/about", icon: InfoIcon },
    { label: "News", href: "/news", icon: NewspaperIcon },
    { label: "Events", href: "/events", icon: CalendarIcon },
    { label: "Directory", href: "/directory", icon: DirectoryIcon },
    { label: "Weather", href: "/weather", icon: WeatherIcon },
    { label: "Contact", href: "/contact", icon: PhoneIcon },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 10);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMobileMenuOpen(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
     {/* <Suspense fallback={null}>
        <LangParam onLang={setLang} />
      </Suspense> */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          isAtTop && !isMobileMenuOpen
            ? "bg-transparent" 
            : "bg-white/95 backdrop-blur-md shadow-lg"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a 
            href="/" 
            className={`flex items-center gap-2 text-xl font-bold transition-colors duration-300 z-50 ${
              isAtTop && !isMobileMenuOpen ? "text-white" : "text-gray-900"
            }`}
          >
            <WheatIcon className="w-6 h-6" />
            Smart Village
          </a>

          {/* Desktop Navigation */}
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

          <div className="flex items-center gap-3">
            <a
              href="/admin"
              className={`hidden md:block px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 ${
                isAtTop 
                  ? "bg-white text-gray-900 hover:bg-white/90 shadow-lg" 
                  : "bg-gray-900 text-white hover:bg-gray-800 shadow-md"
              }`}
            >
              Sign In
            </a>

            {/* Mobile Menu Button - Square with bold lines */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden relative w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-300 z-50 overflow-hidden group ${
                isAtTop && !isMobileMenuOpen
                  ? "bg-white/15 backdrop-blur-md border border-white/20" 
                  : "bg-gray-900 border border-gray-800"
              }`}
            >
              {/* Hover glow effect */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isAtTop && !isMobileMenuOpen 
                  ? "bg-white/10" 
                  : "bg-white/5"
              }`} />
              
              <div className="relative w-5 h-5 flex flex-col justify-center items-center">
                <span 
                  className={`absolute block h-[3.5px] rounded-full transition-all duration-300 bg-white ${
                    isMobileMenuOpen ? "w-5 rotate-45" : "w-5 -translate-y-2"
                  }`} 
                />
                <span 
                  className={`absolute block h-[3.5px] rounded-full transition-all duration-200 bg-white ${
                    isMobileMenuOpen ? "w-0 opacity-0" : "w-1/2 -translate-x-[5px]"
                  }`} 
                />
                <span 
                  className={`absolute block h-[3.5px] rounded-full transition-all duration-300 bg-white ${
                    isMobileMenuOpen ? "w-5 -rotate-45" : "w-5 translate-y-2"
                  }`} 
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Enhanced Glassmorphism */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        {/* Blur Backdrop */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/80 backdrop-blur-2xl transition-opacity duration-500 ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Decorative Elements */}
        <div className={`absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl transition-all duration-700 ${isMobileMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />
        <div className={`absolute bottom-40 right-5 w-40 h-40 bg-white/5 rounded-full blur-3xl transition-all duration-700 delay-200 ${isMobileMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />

        {/* Menu Panel */}
        <div 
          className={`absolute right-0 top-0 h-full w-[80%] max-w-xs bg-white/5 backdrop-blur-3xl border-l border-white/10 shadow-2xl transition-transform duration-500 ease-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Close hint */}
          <div 
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full px-2 py-4 transition-all duration-500 ${
              isMobileMenuOpen ? "opacity-60 delay-500" : "opacity-0"
            }`}
          >
            <div className="flex flex-col items-center gap-1 text-white/60">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              <span className="text-xs writing-mode-vertical rotate-180" style={{ writingMode: "vertical-rl" }}>tap to close</span>
            </div>
          </div>

          <div className="flex flex-col h-full pt-24 pb-8 px-5">
            {/* Logo in menu */}
            <div 
              className={`flex items-center gap-3 mb-8 pb-6 border-b border-white/10 transition-all duration-500 ${
                isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? "100ms" : "0ms" }}
            >
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <WheatIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                {/* <p className="text-white font-semibold">Smart Village</p> */}
                <p className="text-white/50 text-xs">Sarangpur</p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 space-y-1">
              {navLinks.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-4 py-3.5 px-4 rounded-xl text-white transition-all duration-300 hover:bg-white/10 active:scale-[0.98] ${
                      isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                    }`}
                    style={{ transitionDelay: isMobileMenuOpen ? `${200 + index * 60}ms` : "0ms" }}
                  >
                    <IconComponent className="w-5 h-5 text-white/70" />
                    <span className="font-medium">{item.label}</span>
                    <svg className="w-4 h-4 ml-auto text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </a>
                );
              })}
            </nav>

            {/* Bottom Section */}
            <div 
              className={`space-y-4 transition-all duration-500 ${
                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? "500ms" : "0ms" }}
            >
              <button className="w-full py-4 bg-white text-gray-900 rounded-2xl font-semibold hover:bg-white/90 transition-all duration-300 shadow-lg active:scale-[0.98]">
                Sign In
              </button>
              <div className="flex items-center justify-center gap-4 pt-2">
                <div className="h-px flex-1 bg-white/10" />
                <p className="text-white/40 text-xs">© 2026</p>
                <div className="h-px flex-1 bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
