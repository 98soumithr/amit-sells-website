"use client";

import { useEffect } from "react";
// @ts-ignore
import confetti from "canvas-confetti";

interface ConfettiProps {
  trigger?: boolean;
  position?: "center" | "left" | "right" | "both";
}

export function Confetti({ trigger = true, position = "both" }: ConfettiProps) {
  useEffect(() => {
    if (!trigger) return;

    const timer = setTimeout(() => {
      const confettiDefaults = {
        spread: 360,
        ticks: 50,
        gravity: 0,
        decay: 0.94,
        startVelocity: 45,
        colors: ["#E8C882", "#1A3C34", "#FAF6EE"],
      };

      if (position === "left" || position === "both") {
        confetti({
          ...confettiDefaults,
          particleCount: 40,
          origin: { x: 0, y: 0.5 },
          spread: 100,
          angle: 60,
        });
      }

      if (position === "right" || position === "both") {
        confetti({
          ...confettiDefaults,
          particleCount: 40,
          origin: { x: 1, y: 0.5 },
          spread: 100,
          angle: 120,
        });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [trigger, position]);

  return null;
}
