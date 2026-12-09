import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import type { HTMLAttributes } from "react"

const shortcutKeyVariants = cva(
  "inline-flex shrink-0 items-center justify-center border border-border/80 bg-muted font-sans font-semibold uppercase tracking-wide text-muted-foreground",
  {
    variants: {
      size: {
        sm: "h-6 min-w-6 rounded-md px-1.5 text-[11px] leading-none",
        md: "h-7 min-w-7 rounded-lg px-2 text-xs leading-none",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

export interface ShortcutKeyProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof shortcutKeyVariants> {}

/** Typeform-style key hint (A / B / ↵). Decorative — pair with real keyboard handlers. */
export function ShortcutKey({
  className,
  size,
  children,
  ...props
}: ShortcutKeyProps) {
  return (
    <kbd
      className={cn(shortcutKeyVariants({ size }), className)}
      aria-hidden="true"
      {...props}
    >
      {children}
    </kbd>
  )
}

export function choiceShortcutLabel(index: number) {
  if (index < 0 || index > 25) return null
  return String.fromCharCode(65 + index)
}
