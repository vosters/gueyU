"use client"

import Link from "next/link"
import { Card } from "@/components/atoms"
import { Muted, Paragraph } from "@/components/ui/typography"
import { ConceptStatusLabel } from "./ConceptStatus"
import { conceptsPracticedOn, statusRank } from "@/lib/tutor/concept-mastery"
import { getConcept } from "@/lib/tutor/concepts"
import { mexicoCityDay } from "@/lib/tutor/progress"
import type { TutorState } from "@/lib/tutor/types"

export function TodaysMastery({ state }: { state: TutorState }) {
  const today = mexicoCityDay(new Date())
  const ids = conceptsPracticedOn(state, today).slice()
  ids.sort(function (a, b) {
    const left = state.conceptMastery[a]
    const right = state.conceptMastery[b]
    if (!left || !right) return 0
    return statusRank(left.status) - statusRank(right.status)
  })

  return (
    <Card className="mt-6" spacing="default" title="Today’s mastery" titleLevel={2}>
      {ids.length === 0 ? (
        <Paragraph size="small" className="mb-0">
          Concepts you practice today will show up here.
        </Paragraph>
      ) : (
        <ul className="space-y-3">
          {ids.map(function (id) {
            const concept = getConcept(id)
            const mastery = state.conceptMastery[id]
            if (!concept || !mastery) return null
            return (
              <li key={id} className="flex items-start justify-between gap-3">
                <Link href={"/concepts/" + concept.id} className="min-w-0 hover:underline">
                  <span className="block font-medium text-foreground">{concept.label}</span>
                  <Muted as="span" className="block text-sm">
                    {concept.meaning}
                  </Muted>
                </Link>
                <ConceptStatusLabel status={mastery.status} />
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}
