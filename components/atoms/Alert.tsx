import * as React from "react"
import {
  Alert as BaseAlert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { CheckCircle2, CircleAlert, Info, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

type AlertVariant = "default" | "success" | "destructive" | "warning" | "info" | "partial"

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant
  message?: string
  detailMessage?: string | null
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  showIcon?: boolean
  children?: React.ReactNode
}

function defaultIcon(variant: AlertVariant) {
  switch (variant) {
    case "success":
      return <CheckCircle2 className="h-4 w-4" />
    case "destructive":
      return <XCircle className="h-4 w-4" />
    case "warning":
    case "partial":
      return <CircleAlert className="h-4 w-4" />
    case "info":
      return <Info className="h-4 w-4" />
    default:
      return null
  }
}

export function Alert({
  variant = "default",
  message,
  detailMessage,
  title,
  description,
  icon,
  showIcon = true,
  children,
  className,
  ...props
}: AlertProps) {
  const resolvedTitle = title ?? message
  const resolvedDescription = description ?? detailMessage
  const resolvedIcon = showIcon ? icon ?? defaultIcon(variant) : null

  if (children) {
    return (
      <BaseAlert variant={variant} className={className} {...props}>
        {resolvedIcon}
        {children}
      </BaseAlert>
    )
  }

  return (
    <BaseAlert variant={variant} className={cn(className)} {...props}>
      {resolvedIcon}
      {resolvedTitle ? <AlertTitle>{resolvedTitle}</AlertTitle> : null}
      {resolvedDescription ? (
        <AlertDescription>{resolvedDescription}</AlertDescription>
      ) : null}
    </BaseAlert>
  )
}
