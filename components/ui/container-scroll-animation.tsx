"use client";

import React, { useRef, useEffect, useState } from "react";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const element = containerRef.current;
        const rect = element.getBoundingClientRect();
        const scrollPercent = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScroll(scrollPercent);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scale = 0.9 + scroll * 0.1;
  const rotate = 20 * (1 - scroll);
  const opacity = Math.max(0, Math.min(1, 1 - scroll * 0.5));

  return (
    <div
      className="h-[60rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-20 w-full"
      ref={containerRef}
    >
      <div className="py-10 md:py-40 w-full relative" style={{ perspective: "1000px" }}>
        <div className="max-w-5xl mx-auto text-center mb-20 opacity-100">
          {titleComponent}
        </div>
        <div
          className="max-w-5xl -mt-12 mx-auto h-[30rem] md:h-[40rem] w-full border-4 border-forest/20 p-6 bg-linen/50 rounded-[30px] shadow-2xl"
          style={{
            transform: `perspective(1000px) rotateX(${rotate}deg) scale(${scale})`,
            opacity: opacity,
            transition: "transform 0.5s ease-out",
          }}
        >
          <div className="bg-white h-full w-full rounded-[20px] overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
