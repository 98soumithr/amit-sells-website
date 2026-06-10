"use client";

import React, { useEffect, useRef } from "react";

interface WavyBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  blur?: number;
  speed?: string;
  waveOpacity?: number;
}

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors = ["#1A3C34", "#E8C882"],
  waveWidth = 50,
  blur = 10,
  speed = "slow",
  waveOpacity = 0.5,
}: WavyBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let wave = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      wave += 0.5;

      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = colors[i % colors.length];
        ctx.lineWidth = 2;
        ctx.globalAlpha = waveOpacity - i * 0.1;
        ctx.beginPath();

        for (let x = 0; x < canvas.width; x += 5) {
          const y =
            canvas.height / 2 +
            Math.sin((x + wave) * 0.01) * waveWidth +
            Math.sin((x - wave) * 0.005) * waveWidth;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, [colors, waveWidth, waveOpacity]);

  return (
    <div className={`relative w-full overflow-hidden ${containerClassName}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{
          filter: `blur(${blur}px)`,
        }}
      />
      <div className={`relative z-10 ${className}`}>{children}</div>
    </div>
  );
};
