import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import type { HTMLAttributes, ReactNode } from "react"

const shortcutKeyVariants = cva(
  "inline-flex shrink-0 items-center justify-center font-sans uppercase tracking-wide",
  {
    variants: {
      size: {
        sm: "h-5 min-w-5 rounded px-1 text-[10px] leading-none",
        md: "h-6 min-w-6 rounded-md px-1.5 text-[11px] leading-none",
      },
      tone: {
        default: "bg-muted font-semibold text-muted-foreground",
        /** On filled primary buttons — theme foreground glyph. */
        onPrimary: "bg-transparent font-semibold text-primary-foreground",
        /** On filled primary — darker/lighter green for readable ↵ hints. */
        onPrimaryTonal:
          "bg-transparent font-semibold text-[hsl(89_55%_18%)] dark:text-[hsl(89_40%_14%)]",
      },
      bordered: {
        true: "",
        false: "border-0",
      },
    },
    compoundVariants: [
      {
        tone: "default",
        bordered: true,
        class: "border border-border/80",
      },
      {
        tone: "onPrimary",
        bordered: true,
        class: "border-2 border-primary-foreground",
      },
      {
        tone: "onPrimaryTonal",
        bordered: true,
        class:
          "border-2 border-[hsl(89_55%_18%)] dark:border-[hsl(89_40%_14%)]",
      },
      {
        bordered: false,
        size: "sm",
        class: "h-6 min-w-6 text-sm",
      },
      {
        bordered: false,
        size: "md",
        class: "h-7 min-w-7 text-base",
      },
    ],
    defaultVariants: {
      size: "md",
      tone: "default",
      bordered: true,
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
  tone,
  bordered,
  children,
  ...props
}: ShortcutKeyProps) {
  return (
    <kbd
      className={cn(shortcutKeyVariants({ size, tone, bordered }), className)}
      aria-hidden="true"
      {...props}
    >
      {children}
    </kbd>
  )
}

/** Centered label with a borderless ↵ hint pinned to the right edge. */
export function EnterActionLabel({
  children,
  size = "md",
  tone = "onPrimaryTonal",
}: {
  children: ReactNode
  size?: "sm" | "md"
  tone?: "onPrimary" | "onPrimaryTonal"
}) {
  return (
    <span className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2">
      <span aria-hidden="true" />
      <span className="text-center">{children}</span>
      <span className="justify-self-end">
        <ShortcutKey tone={tone} bordered={false} size={size}>
          ↵
        </ShortcutKey>
      </span>
    </span>
  )
}

export function choiceShortcutLabel(index: number) {
  if (index < 0 || index > 25) return null
  return String.fromCharCode(65 + index)
}
