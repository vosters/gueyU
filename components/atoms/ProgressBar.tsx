import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const progressTrackVariants = cva(
  "relative w-full overflow-hidden rounded-full bg-muted",
  {
    variants: {
      size: {
        sm: "h-1.5",
        md: "h-2",
        lg: "h-3",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

const progressIndicatorVariants = cva(
  "absolute inset-y-0 left-0 rounded-full transition-[width] duration-300 ease-out",
  {
    variants: {
      variant: {
        default: "bg-primary",
        primary: "bg-primary",
        secondary: "bg-secondary",
        accent: "bg-accent",
        muted: "bg-foreground/25",
        success: "bg-success",
        warning: "bg-warning",
        danger: "bg-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface ProgressBarProps
  extends VariantProps<typeof progressTrackVariants>,
    VariantProps<typeof progressIndicatorVariants> {
  value: number
  className?: string
  "aria-label"?: string
}

export function ProgressBar({
  value,
  size,
  variant,
  className,
  "aria-label": ariaLabel,
}: ProgressBarProps) {
  const clamped = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0

  return (
    <div
      className={cn(progressTrackVariants({ size }), className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      aria-label={ariaLabel}
    >
      <div
        className={progressIndicatorVariants({ variant })}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
