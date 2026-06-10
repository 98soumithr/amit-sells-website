"use client";

import Link from "next/link";
import { BOOKING_URL } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-forest-dark border-t border-linen/10 py-12 sm:py-16 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-12">
          {/* Left: Wordmark + Tagline */}
          <div>
            <h3 className="text-3xl font-bold text-linen mb-3">Amit.</h3>
            <p className="text-base text-linen/60 max-w-xs">
              India's #1 high-ticket closer. Scale revenue without burning out on sales calls.
            </p>
            <p className="text-xs text-linen/40 mt-6">
              © {currentYear} Amit Sells. All rights reserved.
            </p>
          </div>

          {/* Center: Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-linen uppercase tracking-widest mb-6">
              Navigation
            </h4>
            <nav className="space-y-3">
              <a
                href="#results"
                className="block text-sm text-linen/70 hover:text-linen transition-colors"
              >
                Results
              </a>
              <a
                href="#story"
                className="block text-sm text-linen/70 hover:text-linen transition-colors"
              >
                Story
              </a>
              <a
                href="#faq"
                className="block text-sm text-linen/70 hover:text-linen transition-colors"
              >
                FAQ
              </a>
            </nav>
          </div>

          {/* Right: CTA */}
          <div>
            <h4 className="text-sm font-semibold text-linen uppercase tracking-widest mb-6">
              Ready to scale?
            </h4>
            <p className="text-sm text-linen/70 mb-6">
              Book a call with Amit to discuss your sales challenges.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2.5 bg-sand text-forest rounded-full font-semibold text-sm hover:bg-sand/90 transition-colors"
            >
              Book a Call
            </a>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-linen/10" />
      </div>
    </footer>
  );
}
