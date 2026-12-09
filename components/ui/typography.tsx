import { ReactNode, ElementType } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const typographyVariants = cva("", {
  variants: {
    variant: {
      h1: "font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl",
      h2: "font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl",
      h3: "font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl",
      h4: "font-heading text-lg font-semibold text-foreground",
      h5: "font-heading text-base font-semibold text-foreground",
      h6: "font-heading text-sm font-semibold text-foreground",
      paragraph: "font-sans text-base leading-7 mb-4 text-foreground/80",
      paragraphLarge: "font-sans text-lg leading-8 mb-4 text-foreground/80",
      paragraphSmall: "font-sans text-sm leading-6 mb-3 text-foreground/80",
      paragraphXs: "font-sans text-xs leading-fine mb-3 text-foreground/80",
      lead: "font-sans text-lg leading-8 text-foreground/70",
      muted: "font-sans text-sm leading-6 text-muted-foreground",
      subtle: "font-sans text-xs leading-fine text-muted-foreground/80",
      overline:
        "font-sans text-xs font-medium uppercase tracking-wide text-muted-foreground leading-fine",
      cardTitle: "font-heading text-xl font-semibold text-foreground",
      success: "text-success",
      warning: "text-warning",
      error: "text-destructive",
      info: "text-secondary",
    },
  },
  defaultVariants: {
    variant: "paragraph",
  },
})

type TypographyVariantProps = VariantProps<typeof typographyVariants>

interface BaseProps {
  children: ReactNode
  className?: string
  as?: ElementType
}

export function Typography({
  variant,
  children,
  className,
  as: Component = "p",
}: BaseProps & TypographyVariantProps) {
  return (
    <Component className={cn(typographyVariants({ variant }), className)}>
      {children}
    </Component>
  )
}

export function Headline({
  level = 1,
  children,
  className,
  as,
}: BaseProps & { level?: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const variant = `h${level}` as TypographyVariantProps["variant"]
  const defaultElement = `h${level}` as ElementType
  return (
    <Typography variant={variant} as={as || defaultElement} className={className}>
      {children}
    </Typography>
  )
}

export function Paragraph({
  size = "base",
  children,
  className,
  as = "p",
}: BaseProps & { size?: "xs" | "small" | "base" | "large" }) {
  const variant =
    size === "xs"
      ? "paragraphXs"
      : size === "small"
        ? "paragraphSmall"
        : size === "large"
          ? "paragraphLarge"
          : "paragraph"
  return (
    <Typography variant={variant} as={as} className={className}>
      {children}
    </Typography>
  )
}

export function Muted({ children, className, as = "span" }: BaseProps) {
  return (
    <Typography variant="muted" as={as} className={className}>
      {children}
    </Typography>
  )
}

export function Subtle({ children, className, as = "span" }: BaseProps) {
  return (
    <Typography variant="subtle" as={as} className={className}>
      {children}
    </Typography>
  )
}

export function Lead({ children, className, as = "p" }: BaseProps) {
  return (
    <Typography variant="lead" as={as} className={className}>
      {children}
    </Typography>
  )
}

export function Overline({ children, className, as = "p" }: BaseProps) {
  return (
    <Typography variant="overline" as={as} className={className}>
      {children}
    </Typography>
  )
}

export function CardTitle({
  children,
  className,
  as = "h3",
  level = 3,
}: BaseProps & { level?: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const Element = as || (`h${level}` as ElementType)
  return (
    <Typography variant="cardTitle" as={Element} className={cn("mb-0", className)}>
      {children}
    </Typography>
  )
}

export function StatusText({
  type = "info",
  children,
  className,
  as = "span",
}: BaseProps & { type?: "success" | "warning" | "error" | "info" }) {
  return (
    <Typography variant={type} as={as} className={className}>
      {children}
    </Typography>
  )
}
