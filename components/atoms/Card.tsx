import { Card as ShadcnCard, CardHeader } from "@/components/ui/card"
import { CardTitle as TypographyCardTitle, Muted } from "@/components/ui/typography"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { HTMLAttributes, forwardRef, type ReactNode } from "react"

const cardVariants = cva("p-5 md:p-6", {
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      ghost: "border-transparent bg-transparent shadow-none",
    },
    spacing: {
      default: "mb-6",
      none: "mb-0",
    },
  },
  defaultVariants: {
    variant: "default",
    spacing: "default",
  },
})

interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof cardVariants> {
  children?: React.ReactNode
  className?: string
  title?: React.ReactNode
  titleLevel?: 2 | 3 | 4
  titleClassName?: string
  titleRight?: React.ReactNode
  description?: ReactNode
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      children,
      title,
      titleLevel = 2,
      titleClassName,
      titleRight,
      description,
      variant,
      spacing,
      ...props
    },
    ref
  ) => {
    return (
      <ShadcnCard
        ref={ref}
        className={cn(cardVariants({ variant, spacing }), className)}
        {...props}
      >
        {title || titleRight ? (
          <CardHeader
            className={cn(
              "mb-4 p-0",
              !description && !children && "mb-0"
            )}
          >
            <div className="flex items-center justify-between gap-4">
              {title ? (
                <TypographyCardTitle
                  level={titleLevel}
                  className={cn("mb-0", titleClassName)}
                >
                  {title}
                </TypographyCardTitle>
              ) : (
                <span />
              )}
              {titleRight ? (
                <div className="shrink-0 font-sans text-sm font-normal text-muted-foreground">
                  {titleRight}
                </div>
              ) : null}
            </div>
          </CardHeader>
        ) : null}
        {description ? (
          <div className={cn("mb-4", title || titleRight ? "-mt-2" : "")}>
            <Muted as="div" className="mb-0">
              {description}
            </Muted>
          </div>
        ) : null}
        {children}
      </ShadcnCard>
    )
  }
)

Card.displayName = "Card"

export default Card
