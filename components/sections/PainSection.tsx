"use client";

import { useEffect, useRef, useState } from "react";
import { useCounter } from "@/hooks/useCounter";
import { BlurFade } from "@/components/ui/blur-fade";
import { Ripple } from "@/components/ui/ripple";

const painPoints = [
  "You're losing deals because you don't have time for every sales call.",
  "Your team isn't trained in high-ticket closing. Objections kill deals.",
  "You're burning out juggling leads + closings + operations.",
  "Low conversion rates are eating into your profit margins.",
  "Inconsistent follow-ups mean leads go cold and opportunities die.",
  "You're stuck at a ceiling because closings can't scale without you.",
];

export function PainSection() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(Array(6).fill(false));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const index = parseInt(element.dataset.index || "0");
            setTimeout(() => {
              setVisibleItems((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 80);
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = containerRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="results" className="relative w-full bg-white py-24 sm:py-32 px-6 sm:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left: Heading with Ripple Effect */}
          <BlurFade delay={0.1} className="relative flex items-center justify-center h-64 sm:h-80 lg:h-auto">
            <Ripple
              mainCircleSize={250}
              mainCircleOpacity={0.9}
              numCircles={5}
              borderColor="#E8C882"
            />
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-forest leading-tight text-center relative z-10">
              Sounds familiar?
            </h2>
          </BlurFade>

          {/* Right: Pain Points */}
          <div className="space-y-0 divide-y divide-forest/10" ref={containerRef}>
            {painPoints.map((point, idx) => (
              <PainPointItem
                key={idx}
                point={point}
                index={idx}
                isVisible={visibleItems[idx]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PainPointItem({
  point,
  index,
  isVisible,
}: {
  point: string;
  index: number;
  isVisible: boolean;
}) {
  const count = useCounter(index + 1, 600, isVisible);

  return (
    <div
      data-index={index}
      className={`group py-5 px-4 hover:translate-x-1 transition-all duration-500 cursor-pointer transform ${
        isVisible
          ? "opacity-100 translate-x-0 scale-100"
          : "opacity-0 translate-x-8 scale-95"
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="text-3xl font-black text-sand group-hover:text-sand/80 transition-colors font-display tracking-tight">
          {String(count).padStart(2, "0")}
        </span>
        <p className="text-black group-hover:text-forest transition-colors text-lg leading-relaxed">
          {point}
        </p>
      </div>
    </div>
  );
}
