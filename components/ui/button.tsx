import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const buttonVariants = cva("btn-tutor", {
  variants: {
    variant: {
      default: "btn-tutor-primary",
      secondary: "btn-tutor-secondary",
      outline: "btn-tutor-outline",
      ghost: "btn-tutor-ghost",
      muted: "btn-tutor-ghost text-muted-foreground",
      link: "border-transparent bg-transparent text-secondary underline-offset-4 hover:underline",
      destructive:
        "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    },
    size: {
      default: "h-10 px-5 py-2",
      xs: "h-7 px-2 text-xs",
      sm: "h-9 px-3 text-xs",
      lg: "h-12 px-6 text-base",
      icon: "h-10 w-10",
      full: "h-12 w-full px-5 text-base",
      fullSm: "h-9 w-full px-3 text-xs",
      choice:
        "h-auto justify-start gap-3 whitespace-normal rounded-xl px-3 py-3 text-left",
    },
    width: {
      auto: "",
      grow: "flex-1",
      full: "w-full",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
    width: "auto",
  },
})

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  isLoading?: boolean
  loadingText?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      width,
      asChild = false,
      isLoading = false,
      loadingText,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"
    const isDisabled = disabled || isLoading

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, width }), className)}
        ref={ref}
        disabled={isDisabled}
        {...props}
      >
        {isLoading && !asChild ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {loadingText || children}
          </>
        ) : (
          children
        )}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
