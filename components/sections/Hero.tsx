"use client";

import Image from "next/image";
import { BOOKING_URL } from "@/lib/constants";
import { BlurFade } from "@/components/ui/blur-fade";

export function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden pt-20">
      {/* Background Image - Mountain Landscape */}
      <Image
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
        alt="Mountain Landscape"
        fill
        className="object-cover -z-10"
        priority
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-forest/40 -z-10" />

      {/* Content */}
      <div className="w-full h-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center justify-center text-center">
        {/* Eyebrow */}
        <BlurFade delay={0.1}>
          <div className="inline-block mb-8 px-4 py-2 bg-forest/20 rounded-full border border-sand/30">
            <span className="text-xs tracking-widest font-semibold text-sand uppercase">
              INDIA'S #1 HIGH-TICKET CLOSER
            </span>
          </div>
        </BlurFade>

        {/* H1 */}
        <BlurFade delay={0.2} className="mb-8">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-tight max-w-5xl">
            <span className="font-light text-linen block">Your leads</span>
            <span className="font-bold text-linen block">aren't closing.</span>
          </h1>
        </BlurFade>

        {/* Subheading */}
        <BlurFade delay={0.3} className="mb-10">
          <p className="text-xl sm:text-2xl max-w-3xl text-linen/80">
            100+ founders scaled 300%+ without taking a single sales call.
          </p>
        </BlurFade>

        {/* CTAs */}
        <BlurFade delay={0.4} className="flex gap-4 justify-center mb-16 flex-col sm:flex-row">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-sand text-forest rounded-full font-bold text-xl hover:bg-sand/90 transition-colors shadow-sm inline-block"
          >
            Apply for Consultation
          </a>
          <a
            href="#results"
            className="px-10 py-4 border border-linen/40 text-linen rounded-full font-semibold text-xl hover:bg-linen/10 transition-colors inline-block"
          >
            See Results →
          </a>
        </BlurFade>

        {/* Stats Strip */}
        <BlurFade delay={0.5} className="w-full border-t border-b border-linen/20 py-8 mt-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-sand">₹14.40 Cr</div>
              <div className="text-sm sm:text-base text-linen/60 mt-2">Lifetime Closed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-sand">₹3.5 Cr</div>
              <div className="text-sm sm:text-base text-linen/60 mt-2">Single Deal</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-sand">2000+</div>
              <div className="text-sm sm:text-base text-linen/60 mt-2">Calls Closed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-sand">41%+</div>
              <div className="text-sm sm:text-base text-linen/60 mt-2">Close Rate</div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
