"use client";

import { BlurFade } from "@/components/ui/blur-fade";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description: "We dig into your offer, ICP, objections, and unique positioning.",
  },
  {
    number: "02",
    title: "Deep Qualification",
    description: "Mock calls to ensure we speak your language and represent your brand.",
  },
  {
    number: "03",
    title: "Take Calls",
    description: "We step in as your in-house closer, following proven frameworks.",
  },
  {
    number: "04",
    title: "Build Relationships",
    description: "Not just closes — we build long-term client relationships for you.",
  },
  {
    number: "05",
    title: "Weekly Reporting",
    description: "Full transparency on show-up rates, close rates, and deal values.",
  },
  {
    number: "06",
    title: "Continuous Improvement",
    description: "Proactive feedback loop to optimize your funnel and objection handling.",
  },
];

export function Process() {
  return (
    <section className="w-full bg-white py-24 sm:py-32 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <BlurFade delay={0.1} className="mb-16">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-forest">
            How it works
          </h2>
          <p className="text-xl text-muted mt-4">
            Built from 2,000+ calls and refined through every edge case.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <BlurFade key={idx} delay={0.2 + idx * 0.08}>
              <div className="group p-8 rounded-2xl bg-linen/50 hover:bg-sand/10 transition-colors border border-transparent hover:border-sand/30 h-full">
                {/* Step Number */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-sand/20 flex items-center justify-center">
                    <span className="font-bold text-forest font-display text-lg">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-forest mb-3 group-hover:text-sand transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-base text-muted leading-relaxed">{step.description}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
