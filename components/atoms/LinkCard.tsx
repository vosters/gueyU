import Link from "next/link"
import Card from "./Card"
import { cn } from "@/lib/utils"

export interface LinkCardProps {
  href: string
  title: string
  description?: string
  className?: string
}

export function LinkCard({ href, title, description, className }: LinkCardProps) {
  return (
    <Link href={href} className="block h-full">
      <Card
        title={title}
        description={description}
        spacing="none"
        className={cn(
          "h-full transition-colors hover:border-primary/40 hover:bg-[hsl(var(--surface-hover))]",
          className
        )}
      />
    </Link>
  )
}
