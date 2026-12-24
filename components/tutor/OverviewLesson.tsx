import type { ReactNode } from "react"
import Link from "next/link"
import { Card, ConjugationTable, EnterActionLabel, PhraseTable } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Headline, Muted, Paragraph } from "@/components/ui/typography"
import { conjugationTable } from "@/lib/tutor/conjugations"
import type { OverviewRelated, OverviewWord } from "@/lib/tutor/lesson-types"
import type { OverviewContent } from "@/lib/tutor/types"

export function wordAnchor(index: number) {
  return "overview-word-" + index
}

function OverviewRelatedBlock({ related }: { related: OverviewRelated }) {
  const table = conjugationTable(related.conceptId)
  return (
    <div className="space-y-2 py-4 first:pt-0 last:pb-0">
      <div className="space-y-1">
        <Headline level={4} className="mb-0">
          <Link href={"/concepts/" + related.conceptId} className="hover:underline">
            {related.form}
          </Link>
        </Headline>
        <Paragraph size="small" className="mb-0 font-medium text-foreground">
          {related.meaning}
        </Paragraph>
        {related.note ? (
          <Muted as="p" className="mb-0">
            {related.note}
          </Muted>
        ) : null}
      </div>
      {table ? <ConjugationTable table={table} tone="inset" /> : null}
      <PhraseTable
        tone="inset"
        examples={related.examples}
        hideIfSameAs={related.form}
      />
    </div>
  )
}

export function OverviewWordBlock({
  item,
  index,
}: {
  item: OverviewWord
  index: number
}) {
  const table = conjugationTable(item.conceptId)
  return (
    <Card
      id={wordAnchor(index)}
      spacing="none"
      className="scroll-mt-20 overflow-hidden p-0 md:p-0"
    >
      <div className="border-b border-border px-5 py-4">
          <Headline level={2} className="mb-0 text-2xl">
            <Link href={"/concepts/" + item.conceptId} className="hover:underline">
              {item.word}
            </Link>
          </Headline>
        <Paragraph className="mt-1 mb-0 font-medium text-foreground">
          {item.meaning}
        </Paragraph>
        {item.decision ? (
          <Paragraph size="small" className="mt-2 mb-0 text-foreground">
            {item.decision}
          </Paragraph>
        ) : null}
        {item.note ? (
          <Muted as="p" className="mt-2 mb-0">
            {item.note}
          </Muted>
        ) : null}
      </div>
      <div className="space-y-4 px-5 py-4">
        {table ? <ConjugationTable table={table} /> : null}
        <PhraseTable examples={item.examples} />
      </div>

      {item.related && item.related.length > 0 ? (
        <div className="border-t border-border bg-muted px-5 py-4">
          <Headline level={3} className="mb-3 text-sm text-muted-foreground">
            Related forms
          </Headline>
          <div className="divide-y divide-border">
            {item.related.map(function (related) {
              return <OverviewRelatedBlock key={related.form} related={related} />
            })}
          </div>
        </div>
      ) : null}
    </Card>
  )
}

export function OverviewWordLinks({ words }: { words: OverviewWord[] }) {
  return (
    <nav aria-label="Words in this lesson" className="mt-4">
      <ul className="flex flex-wrap gap-2">
        {words.map(function (item, index) {
          return (
            <li key={item.word}>
              <a
                href={"#" + wordAnchor(index)}
                className="inline-flex min-h-10 items-center rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground hover:bg-[hsl(var(--surface-hover))]"
              >
                {item.word}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function OverviewLesson({
  overview,
  footer,
  onNext,
  back,
}: {
  overview: OverviewContent
  footer?: string
  onNext: () => void
  back?: ReactNode
}) {
  const words =
    overview.words && overview.words.length > 0 ? overview.words : null

  return (
    <div className="space-y-5">
      <header>
        <Headline level={1} className="mb-0">
          {overview.theme}
        </Headline>
        <Paragraph className="mt-2 mb-0 text-foreground">
          {overview.canDo}
        </Paragraph>
        {words && words.length > 1 ? <OverviewWordLinks words={words} /> : null}
      </header>

      <div className="space-y-6">
        {words ? (
          words.map(function (item, index) {
            return <OverviewWordBlock key={item.word} item={item} index={index} />
          })
        ) : (
          <Card spacing="none">
            <Headline level={4} className="mb-1">
              {overview.grammarFocus}
            </Headline>
            <Paragraph size="small" className="mb-0">
              {overview.grammarRule}
            </Paragraph>
          </Card>
        )}
      </div>

      {overview.focusNotes && overview.focusNotes.length > 0 ? (
        <Card spacing="none" className="overflow-hidden p-0 md:p-0">
          <div className="border-b border-border px-5 py-4">
            <Headline level={2} className="mb-0 text-2xl">
              Keep in mind
            </Headline>
            <Paragraph className="mt-1 mb-0 font-medium text-foreground">
              {overview.grammarRule}
            </Paragraph>
          </div>
          <div className="bg-muted px-5 py-4">
            <ul className="divide-y divide-border">
              {overview.focusNotes.map(function (note) {
                return (
                  <li key={note} className="py-3 first:pt-0 last:pb-0">
                    <Paragraph size="small" className="mb-0 text-foreground">
                      {note}
                    </Paragraph>
                  </li>
                )
              })}
            </ul>
          </div>
        </Card>
      ) : null}

      <div>
        {footer ? (
          <Muted as="p" className="mb-0">
            {footer}
          </Muted>
        ) : null}
        <Button className="mt-4" size="full" onClick={onNext}>
          <EnterActionLabel>Continue</EnterActionLabel>
        </Button>
        {back}
      </div>
    </div>
  )
}
