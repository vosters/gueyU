"use client"

import Link from "next/link"
import { Shell } from "./Shell"
import { useTutor } from "./useTutor"
import { resetState } from "@/lib/tutor/store"
import {
  accomplishedCount,
  recentMisses,
  streak,
  totalMinutes,
} from "@/lib/tutor/progress"
import { CONCEPTS } from "@/lib/tutor/concepts"
import { CONCEPT_STATUS_LABEL, CONCEPT_STATUS_ORDER } from "@/lib/tutor/concept-mastery"
import { Alert, BackLink, Card, LinkCard, StatCard } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import {
  Headline,
  Muted,
  Paragraph,
  Subtle,
} from "@/components/ui/typography"

const BASELINE = [
  ["Grammar", "55%"],
  ["Vocabulary", "45%"],
  ["Reading", "79%"],
  ["Listening", "50%"],
  ["Speaking", "70%"],
  ["Overall", "59.4%"],
]

export function ProgressView() {
  const { state, update } = useTutor()
  if (!state) {
    return (
      <Shell>
        <Muted>Loading progress…</Muted>
      </Shell>
    )
  }

  const hours = Math.round((totalMinutes(state) / 60) * 10) / 10
  const misses = recentMisses(state, 8)
  const mastery = state.conceptMastery || {}
  const met = CONCEPTS.filter(function (concept) {
    return Boolean(mastery[concept.id])
  })

  return (
    <Shell>
      <BackLink href="/">Back to today</BackLink>
      <Headline level={1} className="mb-0">
        Progress
      </Headline>
      <div className="mt-5 grid grid-cols-3 gap-3">
        <StatCard label="Hours" value={String(hours)} />
        <StatCard label="Streak" value={String(streak(state))} />
        <StatCard label="Done" value={String(accomplishedCount(state))} />
      </div>
      <Paragraph size="small" className="mt-3">
        Hours and the streak count only sessions saved in this app. Strong stays
        empty until a concept is produced correctly again after a gap.
      </Paragraph>

      <Headline level={2} className="mt-8 mb-3 text-xl">
        Mastery library
      </Headline>
      {met.length === 0 ? (
        <Card spacing="none">
          <Muted as="p" className="mb-0">
            Concepts you meet in lessons and review will show up here.
          </Muted>
        </Card>
      ) : (
        <div className="space-y-4">
          {CONCEPT_STATUS_ORDER.map(function (band) {
            const concepts = met.filter(function (concept) {
              return mastery[concept.id].status === band
            })
            if (concepts.length === 0) return null
            return (
              <Card
                key={band}
                spacing="default"
                title={CONCEPT_STATUS_LABEL[band]}
                titleLevel={3}
                titleRight={`${concepts.length} concepts`}
              >
                <Button asChild variant="outline" size="sm" className="mb-3">
                  <Link href={"/session?mode=review&status=" + band}>
                    Practice {CONCEPT_STATUS_LABEL[band].toLowerCase()}
                  </Link>
                </Button>
                <div className="space-y-2">
                  {concepts.map(function (concept) {
                    return (
                      <LinkCard
                        key={concept.id}
                        href={"/concepts/" + concept.id}
                        title={concept.label}
                        description={concept.meaning}
                      />
                    )
                  })}
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Headline level={2} className="mt-8 mb-3 text-xl">
        Recent misses
      </Headline>
      {misses.length === 0 ? (
        <Card spacing="none">
          <Muted as="p" className="mb-0">
            None yet.
          </Muted>
        </Card>
      ) : (
        <div className="space-y-3">
          {misses.map(function (miss) {
            return (
              <Alert
                key={miss.id}
                variant="destructive"
                title={miss.prompt}
                description={
                  <>
                    <span className="block">You: {miss.answer || "—"}</span>
                    <span className="block">Target: {miss.expected}</span>
                  </>
                }
              />
            )
          })}
        </div>
      )}

      <Headline level={2} className="mt-8 mb-3 text-xl">
        Baseline · 27 Nov 2026
      </Headline>
      <Card
        spacing="none"
        description="Informal assessment from before this app. It is not a live score."
      >
        <ul className="space-y-2 text-sm">
          {BASELINE.map(function (row) {
            return (
              <li key={row[0]} className="flex justify-between">
                <span>{row[0]}</span>
                <span className="font-medium">{row[1]}</span>
              </li>
            )
          })}
        </ul>
      </Card>

      <Button
        variant="muted"
        width="full"
        className="mt-10"
          onClick={function () {
            if (
              window.confirm(
                "Reset all lesson progress and review history on this device and in the local progress file?"
              )
            ) {
              update(resetState())
            }
          }}
      >
        Reset progress on this device
      </Button>
      <Subtle as="p" className="mt-2 text-center">
        This clears progress in this browser and in data/progress.json.
      </Subtle>
    </Shell>
  )
}
