interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  opacity?: number;
}

export function BorderBeam({
  size = 300,
  duration = 15,
  delay = 0,
  colorFrom = "#0D7B6E",
  colorTo = "#E8C882",
  opacity = 0.3,
}: BorderBeamProps) {
  return (
    <div
      style={{
        position: "absolute",
        pointerEvents: "none",
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${colorFrom}, ${colorTo})`,
        opacity: opacity,
        animation: `beam ${duration}s infinite`,
        animationDelay: `${delay}s`,
        filter: "blur(40px)",
      }}
    >
      <style>{`
        @keyframes beam {
          0%, 100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          50% {
            opacity: ${opacity};
          }
        }
      `}</style>
    </div>
  );
}
