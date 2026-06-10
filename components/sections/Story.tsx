"use client";

import Image from "next/image";
import { BlurFade } from "@/components/ui/blur-fade";

const storyText = `In 2023, Amit joined a coaching company doing ₹2–5 Lakhs per month. Within 1.5 years of relentless execution — he single-handedly took the company from ₹2–5L to ₹50–70 Lakhs per month. He brought in 94% of all sales revenue. Alone.

Then came the clarity: "If I can do this for one company, I can do it for a hundred." He resigned. Started his own firm. In 1.5 months — ₹42 Lakhs in sales.

Today, Amit doesn't just close deals. He represents brands, listens to leads, makes them feel heard, and converts them with trust — not tactics.`;

const milestones = [
  { number: "₹50–70L/mo", label: "Peak Revenue Driven" },
  { number: "94%", label: "Revenue Contribution" },
  { number: "87%+", label: "Close Rate Peak" },
  { number: "₹42L", label: "First 1.5 Months Solo" },
];

export function Story() {
  return (
    <section id="story" className="w-full bg-linen py-24 sm:py-32 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow */}
        <BlurFade delay={0.1} className="mb-8">
          <span className="text-xs tracking-widest font-semibold text-forest/60 uppercase">
            THE ORIGIN
          </span>
        </BlurFade>

        {/* Pull Quote - Main Focus in Box */}
        <BlurFade delay={0.2} className="mb-16 sm:mb-20">
          <div className="relative p-8 sm:p-12 lg:p-16 bg-white border-l-6 sm:border-l-8 border-sand rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            {/* Accent corner */}
            <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-10 sm:w-12 h-10 sm:h-12 bg-sand/20 rounded-full" />

            <h2 className="text-4xl sm:text-6xl lg:text-8xl font-bold text-forest leading-tight max-w-4xl relative z-10">
              <BlurFade delay={0.3}>
                <span className="font-light block">From</span>
              </BlurFade>
              <BlurFade delay={0.4}>
                <span className="text-sand font-bold block">₹2L to ₹70L/mo.</span>
              </BlurFade>
              <BlurFade delay={0.5}>
                <span className="font-light italic block">Alone.</span>
              </BlurFade>
            </h2>
          </div>
        </BlurFade>

        {/* Story Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 mb-16 sm:mb-20">
          {/* Portrait */}
          <BlurFade delay={0.3} className="lg:col-span-1">
            <div className="relative rounded-3xl overflow-hidden h-96 lg:h-full min-h-96">
              <Image
                src="/images/amit-portrait.jpeg"
                alt="Amit Singh"
                fill
                className="object-cover"
              />
            </div>
          </BlurFade>

          {/* Story Text */}
          <div className="lg:col-span-2 space-y-10">
            {storyText.split("\n\n").map((para, idx) => (
              <BlurFade key={idx} delay={0.6 + idx * 0.12}>
                <div className="p-8 bg-white/60 rounded-xl border-l-4 border-forest/20 hover:border-sand/40 transition-colors">
                  <p className="text-lg sm:text-xl leading-relaxed text-forest font-medium">
                    {para}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>

        {/* Milestones Section */}
        <BlurFade delay={0.7} className="border-t border-forest/10 pt-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-forest mb-10">Key Achievements</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <BlurFade key={idx} delay={0.8 + idx * 0.08}>
                <div className="p-8 bg-white rounded-2xl border border-forest/10 hover:border-sand/30 transition-all hover:shadow-md">
                  <div className="text-3xl sm:text-4xl font-bold text-sand mb-3">
                    {m.number}
                  </div>
                  <p className="text-sm text-forest/70">
                    {m.label}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
