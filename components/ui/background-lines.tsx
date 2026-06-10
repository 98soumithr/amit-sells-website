"use client";

import React, { useEffect, useRef } from "react";

interface BackgroundLinesProps {
  children: React.ReactNode;
  className?: string;
}

export const BackgroundLines = ({
  children,
  className = "",
}: BackgroundLinesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const lines: Array<{ x: number; y: number; speedX: number; speedY: number }> = [];

    for (let i = 0; i < 20; i++) {
      lines.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(232, 200, 130, 0.2)";
      ctx.lineWidth = 1;

      lines.forEach((line) => {
        line.x += line.speedX;
        line.y += line.speedY;

        if (line.x < 0 || line.x > canvas.width) line.speedX *= -1;
        if (line.y < 0 || line.y > canvas.height) line.speedY *= -1;

        ctx.beginPath();
        ctx.arc(line.x, line.y, 2, 0, Math.PI * 2);
        ctx.stroke();
      });

      for (let i = 0; i < lines.length; i++) {
        for (let j = i + 1; j < lines.length; j++) {
          const dx = lines[i].x - lines[j].x;
          const dy = lines[i].y - lines[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.strokeStyle = `rgba(232, 200, 130, ${0.2 * (1 - dist / 150)})`;
            ctx.beginPath();
            ctx.moveTo(lines[i].x, lines[i].y);
            ctx.lineTo(lines[j].x, lines[j].y);
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full bg-forest"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
