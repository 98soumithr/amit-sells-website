"use client";

import Image from "next/image";
import { useState } from "react";

interface Card {
  title: string;
  src: string;
}

interface FocusCardsProps {
  cards: Card[];
}

export function FocusCards({ cards }: FocusCardsProps) {
  const [focused, setFocused] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="relative group rounded-2xl overflow-hidden cursor-pointer h-96 bg-white"
          onMouseEnter={() => setFocused(idx)}
          onMouseLeave={() => setFocused(null)}
          onClick={() => setFocused(focused === idx ? null : idx)}
        >
          <Image
            src={card.src}
            alt={card.title}
            fill
            className={`object-cover transition-transform duration-300 ${
              focused === idx ? "scale-110" : "scale-100"
            }`}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t from-forest/80 to-transparent flex items-end p-6 transition-opacity duration-300 ${
              focused === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <h3 className="text-white font-bold text-xl">{card.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
