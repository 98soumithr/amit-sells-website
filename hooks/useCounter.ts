"use client";

import { useEffect, useRef, useState } from "react";

export function useCounter(target: number, duration: number = 800, shouldStart: boolean = true) {
  const [count, setCount] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!shouldStart) return;

    const increment = target / (duration / 50);
    let current = 0;

    intervalRef.current = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        if (intervalRef.current) clearInterval(intervalRef.current);
      } else {
        setCount(Math.floor(current));
      }
    }, 50);

    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current);
    };
  }, [target, duration, shouldStart]);

  return count;
}
