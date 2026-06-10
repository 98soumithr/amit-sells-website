"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BOOKING_URL } from "@/lib/constants";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-linen/95 backdrop-blur border-b border-border/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold text-forest">
          AmitSells
        </Link>

        {/* Center Links - hidden on mobile */}
        <div className="hidden sm:flex items-center gap-10">
          <a href="#results" className="text-base text-forest/70 hover:text-forest transition-colors font-medium">
            Results
          </a>
          <a href="#story" className="text-base text-forest/70 hover:text-forest transition-colors font-medium">
            Story
          </a>
          <a href="#faq" className="text-base text-forest/70 hover:text-forest transition-colors font-medium">
            FAQ
          </a>
        </div>

        {/* CTA Button */}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-7 py-2.5 bg-forest text-white rounded-full font-semibold text-base hover:bg-forest-dark transition-colors shadow-sm"
        >
          Book a Call
        </a>
      </div>
    </nav>
  );
}
