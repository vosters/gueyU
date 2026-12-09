import Link from "next/link"
import { getLessons } from "@/lib/data"
import { Shell } from "@/components/tutor/Shell"
import { BackLink, LinkCard } from "@/components/atoms"
import { Headline, Paragraph } from "@/components/ui/typography"

export default function LessonsPage() {
  const lessons = getLessons()

  return (
    <Shell>
      <BackLink href="/archive">Back to archive</BackLink>
      <Headline level={1} className="mb-0">
        Lesson extracts
      </Headline>
      <Paragraph size="small" className="mt-2">
        Archived Accelerated Spanish text for reference. Not part of daily tutor
        coursework — the path uses phrases only.
      </Paragraph>

      {lessons.length === 0 ? (
        <Paragraph>
          No lessons found. Run <code>npm run extract-pdfs</code>.
        </Paragraph>
      ) : (
        <div className="mt-6 space-y-3">
          {lessons.map((lesson) => (
            <LinkCard
              key={lesson.lessonNumber}
              href={`/lessons/${lesson.lessonNumber}`}
              title={lesson.title}
              description={`${lesson.sections.length} sections`}
            />
          ))}
        </div>
      )}

      <div className="mt-6 flex gap-4 text-sm">
        <Link href="/vocabulary" className="text-secondary underline-offset-2 hover:underline">
          Vocabulary
        </Link>
        <Link href="/workbooks" className="text-secondary underline-offset-2 hover:underline">
          Workbooks
        </Link>
      </div>
    </Shell>
  )
}
