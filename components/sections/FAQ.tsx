"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { BOOKING_URL } from "@/lib/constants";
import { BlurFade } from "@/components/ui/blur-fade";

const faqs = [
  {
    q: "How exactly does the sales service work?",
    a: "We act as your in-house closers or as consultants guiding your team. Once a lead is generated, we step in and handle calls on your behalf, following a proven structure to build trust, handle objections, and close — while representing your brand completely.",
  },
  {
    q: "Will you understand my product well enough to actually sell it?",
    a: "Absolutely. Before taking a single call, Amit personally goes through your offer, ICP, objections, and use cases in detail. We also conduct mock calls to ensure we speak your language and reflect your brand values.",
  },
  {
    q: "What types of businesses do you work with?",
    a: "Coaches, consultants, agency owners, real estate professionals, SaaS founders, and high-ticket service providers. If your offer is priced above ₹30K, we can help you close more of those deals consistently.",
  },
  {
    q: "Can you handle international leads?",
    a: "Yes. We have sales reps fluent in English, trained to close both Indian and international clients across the US, UK, UAE, Canada, and more.",
  },
  {
    q: "How are you different from hiring an in-house sales rep?",
    a: "We bring data-backed strategies, scripts, objection frameworks, and performance tracking from day one. Hiring in-house means high fixed costs, long training, and inconsistent performance. We bring proven systems from the first call.",
  },
  {
    q: "How do you track and report performance?",
    a: "Weekly performance reports including show-up rate, close rate, average deal value, and call recordings for full transparency. We proactively suggest funnel improvements where needed.",
  },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="w-full bg-linen py-24 sm:py-32 px-6 sm:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 sm:gap-16">
          {/* Left: Heading */}
          <BlurFade delay={0.1} className="lg:col-span-2">
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-forest leading-tight mb-6">
              Questions.
            </h2>
            <p className="text-xl text-muted mb-8">
              We get asked these all the time. Clear answers, no pitch.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sand hover:text-sand/80 font-semibold text-sm transition-colors"
            >
              Or just book a call →
            </a>
          </BlurFade>

          {/* Right: Accordion */}
          <div className="lg:col-span-3 space-y-0 divide-y divide-border">
            {faqs.map((faq, idx) => (
              <BlurFade key={idx} delay={0.2 + idx * 0.06}>
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full py-6 text-left group flex items-center justify-between hover:text-sand transition-colors"
                >
                  <h3 className="text-xl font-semibold text-forest group-hover:text-sand transition-colors">
                    {faq.q}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-sand transition-transform duration-300 flex-shrink-0 ml-4 ${
                      openIdx === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIdx === idx && (
                  <div className="pb-6 text-base leading-relaxed text-muted">
                    {faq.a}
                  </div>
                )}
              </BlurFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
