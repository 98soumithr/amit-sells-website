"use client";

import { FocusCards } from "@/components/ui/focus-cards";
import { BlurFade } from "@/components/ui/blur-fade";

const testimonialCards = [
  // Row 1 - Founder photos
  {
    title: "Ashutosh Sharma",
    src: "/images/founder-ashutosh.png",
  },
  {
    title: "Ishika Chandel",
    src: "/images/founder-ishika.png",
  },
  {
    title: "Sabeena Khan",
    src: "/images/founder-sabeena.png",
  },
  // Row 2 - Avatar photos
  {
    title: "Sadiya Bano",
    src: "/images/avatar-sadiya.png",
  },
  {
    title: "Rajat Dikshit",
    src: "/images/avatar-rajat.png",
  },
  {
    title: "Abhilasha Sharma",
    src: "/images/avatar-abhilasha.png",
  },
];

export function Testimonials() {
  return (
    <section className="w-full bg-white py-24 sm:py-32 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <BlurFade delay={0.1} className="mb-16">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-forest">
            Words from founders <br /> who've been there.
          </h2>
        </BlurFade>

        <BlurFade delay={0.2}>
          <FocusCards cards={testimonialCards} />
        </BlurFade>
      </div>
    </section>
  );
}
