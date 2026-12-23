import { notFound } from "next/navigation"
import { getWorkbook } from "@/lib/data"
import { Shell } from "@/components/tutor/Shell"
import { BackLink, Card } from "@/components/atoms"
import { Headline, Muted, Paragraph } from "@/components/ui/typography"

interface PageProps {
  params: {
    id: string
  }
}

export default function WorkbookPage({ params }: PageProps) {
  const lessonNumber = parseInt(params.id)
  const workbook = getWorkbook(lessonNumber)

  if (!workbook) {
    notFound()
  }

  return (
    <Shell className="max-w-2xl">
      <BackLink href="/workbooks">Back to workbooks</BackLink>
      <Headline level={1} className="mb-0">
        {workbook.title}
      </Headline>
      <div className="mt-6 space-y-4">
        {workbook.exercises.map((exercise, index) => (
          <Card
            key={index}
            spacing="none"
            title={exercise.question || `Exercise ${index + 1}`}
          >
            {exercise.instructions ? (
              <Muted as="p" className="mb-3 italic">
                {exercise.instructions}
              </Muted>
            ) : null}
              <Paragraph className="mb-0 max-w-[62ch] whitespace-pre-wrap">
              {exercise.content}
            </Paragraph>
          </Card>
        ))}
      </div>
    </Shell>
  )
}
