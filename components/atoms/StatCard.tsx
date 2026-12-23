import Card from "./Card"
import { Headline, Overline, Subtle } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

export function StatCard({
  label,
  value,
  detail,
  className,
}: {
  label: string
  value: string
  detail?: string
  className?: string
}) {
  return (
    <Card spacing="none" className={cn("text-center", className)}>
      <Overline className="mb-1">{label}</Overline>
      <Headline level={3} as="p" className="mb-0 text-3xl tabular-nums">
        {value}
      </Headline>
      {detail ? <Subtle className="mt-1">{detail}</Subtle> : null}
    </Card>
  )
}
