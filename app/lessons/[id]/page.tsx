import { notFound } from "next/navigation"
import Link from "next/link"
import { getLesson } from "@/lib/data"
import { Shell } from "@/components/tutor/Shell"
import { BackLink, Card } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Headline, Muted, Paragraph } from "@/components/ui/typography"

interface PageProps {
  params: {
    id: string
  }
}

export default function LessonPage({ params }: PageProps) {
  const lessonNumber = parseInt(params.id)
  const lesson = getLesson(lessonNumber)

  if (!lesson) {
    notFound()
  }

  return (
    <Shell className="max-w-2xl">
      <BackLink href="/lessons">Back to lessons</BackLink>
      <Headline level={1} className="mb-0">
        {lesson.title}
      </Headline>
      <div className="mt-4 flex gap-2">
        {lesson.lessonNumber > 1 ? (
          <Button asChild variant="outline" size="sm">
            <Link href={`/lessons/${lesson.lessonNumber - 1}`}>Previous</Link>
          </Button>
        ) : null}
        {lesson.lessonNumber < 12 ? (
          <Button asChild variant="outline" size="sm">
            <Link href={`/lessons/${lesson.lessonNumber + 1}`}>Next</Link>
          </Button>
        ) : null}
      </div>

      <div className="mt-6 space-y-4">
        {lesson.sections.map((section, index) => (
          <Card
            key={index}
            spacing="none"
            title={section.title || `Section ${index + 1}`}
            titleRight={section.type}
          >
            <Paragraph className="mb-0 max-w-[62ch] whitespace-pre-wrap font-sans">
              {section.content}
            </Paragraph>
          </Card>
        ))}
      </div>
      <Muted as="p" className="mt-6 text-center text-xs">
        Source archive · not tutor coursework
      </Muted>
    </Shell>
  )
}
