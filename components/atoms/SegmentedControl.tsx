"use client"

import type { ReactNode } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const segmentedControlVariants = cva(
  "inline-flex items-center gap-0.5 border border-border bg-background/40 p-0.5 text-xs",
  {
    variants: {
      shape: {
        pill: "rounded-full",
        rounded: "rounded-md",
      },
    },
    defaultVariants: {
      shape: "pill",
    },
  }
)

const segmentedControlOptionVariants = cva(
  "inline-flex min-h-9 items-center px-3 py-1.5 font-medium transition-colors",
  {
    variants: {
      shape: {
        pill: "rounded-full",
        rounded: "rounded",
      },
      active: {
        true: "bg-foreground text-background",
        false: "text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: {
      shape: "pill",
      active: false,
    },
  }
)

export interface SegmentedControlOption<T extends string = string> {
  value: T
  label: ReactNode
}

export interface SegmentedControlProps<T extends string = string>
  extends VariantProps<typeof segmentedControlVariants> {
  value: T
  onChange: (value: T) => void
  options: readonly SegmentedControlOption<T>[]
  "aria-label": string
  disabled?: boolean
  className?: string
}

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  "aria-label": ariaLabel,
  disabled,
  shape,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(segmentedControlVariants({ shape }), className)}
    >
      {options.map(function (option) {
        const isActive = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            aria-pressed={isActive}
            onClick={function () {
              onChange(option.value)
            }}
            className={cn(
              segmentedControlOptionVariants({ shape, active: isActive }),
              disabled && "cursor-not-allowed opacity-50"
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
