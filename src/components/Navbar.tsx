"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-4" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 via-cyan-400 to-pink-500 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-violet-500/50 transition-shadow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
              <path
                d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="text-xl font-bold gradient-text">SoundWave</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Gallery", "Testimonials", "Contact"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-text-secondary hover:text-white transition-colors group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-medium btn-glow">
            Get Started
          </button>
        </div>

        <button
          className="md:hidden glass p-2 rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass mt-4 mx-6 rounded-2xl p-6 animate-slide-up">
          <div className="flex flex-col gap-4">
            {["Features", "Gallery", "Testimonials", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-text-secondary hover:text-white transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </Link>
            ))}
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-medium mt-2">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
