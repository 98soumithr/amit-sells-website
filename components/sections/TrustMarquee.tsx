"use client";

import { Marquee } from "@/components/ui/marquee";
import { BlurFade } from "@/components/ui/blur-fade";

const industryLabels = [
  "Coaches",
  "Consultants",
  "Agency Owners",
  "Real Estate Pros",
  "SaaS Founders",
  "Course Creators",
  "Service Providers",
  "E-commerce",
];

export function TrustMarquee() {
  return (
    <section className="w-full bg-linen-deep py-16 sm:py-24 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <BlurFade delay={0.1} className="text-center mb-12">
          <p className="text-xs sm:text-sm tracking-widest font-semibold text-forest/60 uppercase">
            TRUSTED BY —
          </p>
        </BlurFade>

        <BlurFade delay={0.2}>
          <Marquee>
            {industryLabels.map((label, idx) => (
              <div key={idx} className="flex items-center gap-4 px-8">
                <span className="text-lg sm:text-xl font-medium text-forest">{label}</span>
                {idx < industryLabels.length - 1 && (
                  <span className="text-sand text-2xl">·</span>
                )}
              </div>
            ))}
          </Marquee>
        </BlurFade>
      </div>
    </section>
  );
}
