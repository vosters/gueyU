import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import type { ConjugationTableData } from "@/lib/tutor/conjugations"

const conjugationTableVariants = cva("overflow-hidden", {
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

export function ConjugationTable({
  table,
  className,
  tone,
}: {
  table: ConjugationTableData
  className?: string
} & VariantProps<typeof conjugationTableVariants>) {
  if (!table.rows.length) return null

  return (
    <div className={cn(conjugationTableVariants({ tone }), className)}>
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="border-b border-border px-3 py-2 text-left text-sm font-medium text-muted-foreground">
          {table.title}
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th className="w-2/5 px-3 py-2 text-sm font-medium text-muted-foreground">
              Person
            </th>
            <th className="w-3/5 border-l border-border px-3 py-2 text-sm font-medium text-muted-foreground">
              Form
            </th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map(function (row) {
            return (
              <tr
                key={row.person + row.form}
                className="border-b border-border/80 last:border-0"
              >
                <td className="px-3 py-2.5 align-top text-base text-foreground/80">
                  {row.person}
                </td>
                <td className="border-l border-border px-3 py-2.5 align-top text-base font-medium leading-6 text-foreground">
                  {row.form}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export function ConjugationSet({
  tables,
  className,
  tone,
}: {
  tables: ConjugationTableData[]
  className?: string
} & VariantProps<typeof conjugationTableVariants>) {
  if (!tables.length) return null
  return (
    <div className={cn("space-y-4", className)}>
      {tables.map(function (table) {
        return <ConjugationTable key={table.job} table={table} tone={tone} />
      })}
    </div>
  )
}
