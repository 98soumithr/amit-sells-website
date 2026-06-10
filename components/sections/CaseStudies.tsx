"use client";

import { Trophy, TrendingUp } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";

const caseStudies = [
  {
    number: "₹3.5 Cr",
    tag: "SINGLE DEAL",
    timeframe: "120 minutes",
    story:
      "Closed a ₹3.5 Cr deal in one call that had been unsold for 4 months. Our proven closing frameworks turned objections into agreements.",
    client: "High-Ticket Coach",
    icon: Trophy,
  },
  {
    number: "2→5L/mo",
    tag: "REVENUE SCALE",
    timeframe: "1.5 years",
    story:
      "Took company from ₹2–5L to ₹50–70L per month as sole closer, bringing in 94% of all revenue. Proof that one great closer changes everything.",
    client: "Coaching Business",
    icon: TrendingUp,
  },
];

export function CaseStudies() {
  return (
    <section className="w-full bg-linen py-24 sm:py-32 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <BlurFade delay={0.1} className="mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm tracking-widest font-semibold text-forest uppercase">
              PROOF
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-forest mb-4">
            Not theory. Actual numbers.
          </h2>
        </BlurFade>

        <div className="space-y-8">
          {caseStudies.map((study, idx) => {
            const IconComponent = study.icon;
            return (
              <BlurFade key={idx} delay={0.2 + idx * 0.1}>
                <div className="relative group bg-white border border-forest/10 rounded-2xl p-10 sm:p-14 overflow-hidden hover:border-forest/20 transition-colors">
                  <BorderBeam
                    size={300}
                    duration={12}
                    delay={idx * 2}
                    colorFrom="#0D7B6E"
                    colorTo="#E8C882"
                    opacity={0.1}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-10 items-start relative z-10">
                    {/* Icon + Number */}
                    <div className="flex flex-col items-start gap-4 sm:col-span-3">
                      <div className="w-14 h-14 rounded-xl bg-sand/15 flex items-center justify-center">
                        <IconComponent className="w-7 h-7 text-sand" strokeWidth={2} />
                      </div>
                      <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-forest font-display leading-tight break-words">
                        {study.number}
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="hidden sm:block sm:col-span-1 w-px h-32 bg-gradient-to-b from-forest/30 to-transparent" />

                    {/* Details */}
                    <div className="sm:col-span-8 space-y-4">
                      <div className="mb-2">
                        <span className="inline-block text-xs tracking-widest font-semibold text-sand uppercase bg-sand/10 px-3 py-1.5 rounded-full mb-4">
                          {study.tag}
                        </span>
                      </div>
                      <p className="text-forest text-lg sm:text-xl leading-relaxed mb-6 font-medium">
                        {study.story}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <span className="font-semibold text-forest text-base">
                          {study.client}
                        </span>
                        <span className="hidden sm:block w-1 h-1 rounded-full bg-forest/30" />
                        <span className="text-forest/60 text-base">
                          {study.timeframe}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
