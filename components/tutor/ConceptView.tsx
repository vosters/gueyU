"use client"

import Link from "next/link"
import { Shell } from "./Shell"
import { useTutor } from "./useTutor"
import { ConceptStatusLabel } from "./ConceptStatus"
import { BackLink, Card, ConjugationSet, ConjugationTable, LinkCard, PhraseTable } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Headline, Muted, Paragraph, StatusText } from "@/components/ui/typography"
import { getConcept, relatedConcepts } from "@/lib/tutor/concepts"
import { conjugationTable, conjugationTablesForVerb, verbIdForConcept } from "@/lib/tutor/conjugations"
import { isConceptDue, recentConceptAttempts } from "@/lib/tutor/concept-mastery"
import { getLessonMeta } from "@/lib/tutor/curriculum"
import type { ConceptMastery } from "@/lib/tutor/types"

function nextReviewLabel(mastery: ConceptMastery): string {
  if (isConceptDue(mastery)) return "Due now"
  const when = new Date(mastery.nextReviewAt)
  return when.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "America/Mexico_City",
  })
}

const VERDICT = {
  correct: "Correct",
  partial: "Partial",
  incorrect: "Missed",
  unanswered: "Skipped",
} as const

const VERDICT_TONE = {
  correct: "success",
  partial: "warning",
  incorrect: "error",
  unanswered: "info",
} as const

export function ConceptView({ id }: { id: string }) {
  const { state } = useTutor()
  const concept = getConcept(id)
  if (!concept) return null
  if (!state) {
    return (
      <Shell>
        <Muted>Loading concept…</Muted>
      </Shell>
    )
  }

  const mastery = state.conceptMastery ? state.conceptMastery[concept.id] : undefined
  const related = relatedConcepts(concept.id)
  const attempts = recentConceptAttempts(state, concept.id)
  const lesson = getLessonMeta(concept.introducedIn)
  const verbId = verbIdForConcept(concept.id)
  const table = conjugationTable(concept.id)

  return (
    <Shell>
      <BackLink href="/progress">Back to mastery</BackLink>
      <Headline level={1} className="mb-0">
        {concept.label}
      </Headline>
      <Paragraph className="mt-2 mb-0 font-medium text-foreground">{concept.meaning}</Paragraph>
      {concept.note ? (
        <Muted as="p" className="mt-2 mb-0">
          {concept.note}
        </Muted>
      ) : null}

      <Card className="mt-5" spacing="default" title="Mastery" titleLevel={2}>
        {mastery ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Muted as="span">Status</Muted>
              <ConceptStatusLabel status={mastery.status} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Muted as="span">Next review</Muted>
              <Paragraph size="small" className="mb-0">
                {nextReviewLabel(mastery)}
              </Paragraph>
            </div>
            <div className="flex items-center justify-between gap-3">
              <Muted as="span">Attempts</Muted>
              <Paragraph size="small" className="mb-0">
                {mastery.attempts}
              </Paragraph>
            </div>
            <Button asChild size="full" className="mt-3">
              <Link href={"/session?mode=review&concept=" + concept.id}>
                Practice this concept
              </Link>
            </Button>
          </div>
        ) : (
          <Paragraph size="small" className="mb-0">
            You haven’t met this concept yet. It starts in lesson {concept.introducedIn}.
          </Paragraph>
        )}
      </Card>

      {verbId && (verbId === concept.id || table) ? (
        <Card className="mt-5" spacing="default" title="Conjugations" titleLevel={2}>
          {verbId === concept.id ? (
            <ConjugationSet tables={conjugationTablesForVerb(concept.id)} />
          ) : table ? (
            <ConjugationTable table={table} />
          ) : null}
        </Card>
      ) : null}

      <Card className="mt-5" spacing="default" title="Examples" titleLevel={2}>
        <PhraseTable examples={concept.examples} />
      </Card>

      {related.length > 0 ? (
        <Card className="mt-5" spacing="default" title="Related" titleLevel={2}>
          <div className="space-y-2">
            {related.map(function (item) {
              return (
                <LinkCard
                  key={item.id}
                  href={"/concepts/" + item.id}
                  title={item.label}
                  description={item.meaning}
                />
              )
            })}
          </div>
        </Card>
      ) : null}

      <Card className="mt-5" spacing="default" title="Recent attempts" titleLevel={2}>
        {attempts.length === 0 ? (
          <Muted as="p" className="mb-0">
            No attempts yet.
          </Muted>
        ) : (
          <ul className="space-y-3">
            {attempts.map(function (attempt) {
              return (
                <li key={attempt.id} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Paragraph size="small" className="mb-0 font-medium text-foreground">
                      {attempt.expected}
                    </Paragraph>
                    <Muted as="p" className="mb-0">
                      You: {attempt.answer || "—"}
                    </Muted>
                  </div>
                  <StatusText type={VERDICT_TONE[attempt.verdict]}>
                    {VERDICT[attempt.verdict]}
                  </StatusText>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      <div className="mt-5">
        <LinkCard
          href={"/curriculum#" + lesson.number}
          title={lesson.number + ". " + lesson.theme}
          description="Introduced in this lesson"
        />
      </div>
    </Shell>
  )
}
