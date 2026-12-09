import { getWorkbooks } from "@/lib/data"
import { Shell } from "@/components/tutor/Shell"
import { Alert, BackLink, LinkCard } from "@/components/atoms"
import { Headline, Paragraph } from "@/components/ui/typography"

export default function WorkbooksPage() {
  const workbooks = getWorkbooks()

  return (
    <Shell>
      <BackLink href="/archive">Back to archive</BackLink>
      <Headline level={1} className="mb-0">
        Workbook extracts
      </Headline>
      <Paragraph size="small" className="mt-2">
        Archived workbook files. Kept for future phrase mining — not assigned as
        tutor coursework.
      </Paragraph>

      {workbooks.length === 0 ? (
        <Alert
          className="mt-6"
          variant="warning"
          title="No workbooks found"
          description="Run npm run extract-pdfs"
        />
      ) : (
        <div className="mt-6 space-y-3">
          {workbooks.map((workbook) => (
            <LinkCard
              key={workbook.lessonNumber}
              href={`/workbooks/${workbook.lessonNumber}`}
              title={workbook.title}
              description={`${workbook.exercises.length} exercises`}
            />
          ))}
        </div>
      )}
    </Shell>
  )
}
