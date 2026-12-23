import type { ReactNode } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const progressRingVariants = cva("relative inline-flex items-center justify-center", {
  variants: {
    size: {
      sm: "h-16 w-16",
      md: "h-28 w-28",
      lg: "h-36 w-36",
    },
  },
  defaultVariants: {
    size: "md",
  },
})

const indicatorVariants = cva("", {
  variants: {
    variant: {
      default: "stroke-primary",
      accent: "stroke-accent",
      secondary: "stroke-secondary",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface ProgressRingProps
  extends VariantProps<typeof progressRingVariants>,
    VariantProps<typeof indicatorVariants> {
  value: number
  className?: string
  children?: ReactNode
  "aria-label"?: string
}

export function ProgressRing({
  value,
  size,
  variant,
  className,
  children,
  "aria-label": ariaLabel,
}: ProgressRingProps) {
  const clamped = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - clamped / 100)

  return (
    <div
      className={cn(progressRingVariants({ size }), className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      aria-label={ariaLabel}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="8"
          className="stroke-muted"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={indicatorVariants({ variant })}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  )
}
