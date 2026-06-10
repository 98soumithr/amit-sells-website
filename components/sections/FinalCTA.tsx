"use client";

import { BackgroundLines } from "@/components/ui/background-lines";
import { BOOKING_URL } from "@/lib/constants";
import { BlurFade } from "@/components/ui/blur-fade";

export function FinalCTA() {
  return (
    <BackgroundLines className="w-full relative flex items-center justify-center py-32 sm:py-40 px-6 sm:px-12 min-h-screen">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <BlurFade delay={0.2}>
          <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-tight mb-8">
            <span className="text-linen block font-light">Your leads</span>
            <span className="text-linen block font-bold">deserve a closer</span>
            <span className="text-sand italic font-light block">who actually closes.</span>
          </h2>
        </BlurFade>

        <BlurFade delay={0.3} className="mb-10">
          <p className="text-xl sm:text-2xl text-linen/70 max-w-3xl mx-auto">
            Stop burning out on calls. Start scaling revenue with a proven closer on your team.
          </p>
        </BlurFade>

        <BlurFade delay={0.4}>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-sand text-forest rounded-full font-bold text-lg hover:bg-sand/90 transition-colors shadow-lg"
          >
            Book Your Free Consultation
          </a>
        </BlurFade>

        <BlurFade delay={0.5} className="mt-8">
          <p className="text-xs sm:text-sm text-linen/50">
            Availability is limited · 50+ calls/month only
          </p>
        </BlurFade>
      </div>
    </BackgroundLines>
  );
}
