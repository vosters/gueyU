import Link from "next/link"
import { type ReactNode } from "react"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export interface BackLinkProps {
  href: string
  children: ReactNode
  className?: string
}

export function BackLink({ href, children, className }: BackLinkProps) {
  return (
    <div className={cn("mb-4", className)}>
      <Link
        href={href}
        className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
        {children}
      </Link>
    </div>
  )
}
