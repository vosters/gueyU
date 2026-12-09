import { Shell } from "@/components/tutor/Shell"
import { BackLink, Card, LinkCard } from "@/components/atoms"
import { Headline, Paragraph } from "@/components/ui/typography"

export default function ArchivePage() {
  return (
    <Shell>
      <BackLink href="/">Back to today</BackLink>
      <Headline level={1} className="mb-0">
        Source archive
      </Headline>
      <Paragraph size="small" className="mt-2">
        Accelerated Spanish PDFs and extracts live here for reference. They are
        not the tutor course. Coursework uses high-frequency phrases and short
        dialogues only — not the full lesson text.
      </Paragraph>
      <Card className="mt-6" spacing="none" title="What the tutor uses">
        <Paragraph size="small" className="mb-0">
          Review and lessons pull from the phrase bank and theme packs in the
          app. Long dictionary, dialogue, and workbook prose from the course
          files stays in this archive unless we deliberately lift a phrase into
          the bank later.
        </Paragraph>
      </Card>
      <div className="mt-6 space-y-3">
        <LinkCard
          href="/lessons"
          title="Lesson PDFs (extracted)"
          description="Full Accelerated Spanish lesson text"
        />
        <LinkCard
          href="/vocabulary"
          title="Dictionary extract"
          description="Raw vocabulary dump — not the tutor review bank"
        />
        <LinkCard
          href="/workbooks"
          title="Workbook extract"
          description="Workbook files kept for future phrase mining"
        />
      </div>
    </Shell>
  )
}
