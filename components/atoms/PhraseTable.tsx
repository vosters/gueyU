import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import type { OverviewExample } from "@/lib/tutor/lesson-types"

const phraseTableVariants = cva("overflow-hidden", {
  variants: {
    tone: {
      default: "border-y border-border bg-muted/70",
      inset: "border-y border-border",
    },
  },
  defaultVariants: {
    tone: "default",
  },
})

export function PhraseTable({
  examples,
  className,
  hideIfSameAs,
  tone,
}: {
  examples: OverviewExample[]
  className?: string
  hideIfSameAs?: string
} & VariantProps<typeof phraseTableVariants>) {
  if (examples.length === 0) return null
  if (
    hideIfSameAs &&
    examples.length === 1 &&
    examples[0].es === hideIfSameAs
  ) {
    return null
  }

  return (
    <div className={cn(phraseTableVariants({ tone }), className)}>
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            <th className="w-1/2 px-3 py-2 text-sm font-medium text-muted-foreground">
              Spanish
            </th>
            <th className="w-1/2 border-l border-border px-3 py-2 text-sm font-medium text-muted-foreground">
              English
            </th>
          </tr>
        </thead>
        <tbody>
          {examples.map(function (example) {
            return (
              <tr
                key={example.es + example.en}
                className="border-b border-border/80 last:border-0"
              >
                <td className="px-3 py-2.5 align-top text-base font-medium leading-6 text-foreground">
                  {example.es}
                </td>
                <td className="border-l border-border px-3 py-2.5 align-top text-base leading-6 text-foreground/80">
                  {example.en}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
