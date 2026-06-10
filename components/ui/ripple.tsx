import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"

interface RippleProps extends ComponentPropsWithoutRef<"div"> {
  mainCircleSize?: number
  mainCircleOpacity?: number
  numCircles?: number
  borderColor?: string
}

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 350,
  mainCircleOpacity = 0.8,
  numCircles = 8,
  borderColor = "#E8C882",
  className,
  ...props
}: RippleProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 select-none",
        className
      )}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70
        const opacity = mainCircleOpacity - i * 0.08
        const animationDelay = `${i * 0.06}s`

        return (
          <div
            key={i}
            className="animate-ripple absolute rounded-full"
            style={
              {
                "--i": i,
                width: `${size}px`,
                height: `${size}px`,
                opacity: Math.max(opacity, 0.1),
                animationDelay,
                borderWidth: "2.5px",
                borderColor: borderColor,
                borderStyle: "solid",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) scale(1)",
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
})

Ripple.displayName = "Ripple"

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}
