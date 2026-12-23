"use client"

import { Shell } from "./Shell"
import { useTutor } from "./useTutor"
import { resetState } from "@/lib/tutor/store"
import {
  accomplishedCount,
  allBankItems,
  recentMisses,
  streak,
  totalMinutes,
} from "@/lib/tutor/progress"
import { Alert, BackLink, Card, PhraseTable, StatCard } from "@/components/atoms"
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
  const levels = [1, 2, 3, 4, 5]
  const misses = recentMisses(state, 8)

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
        Hours and the streak count only sessions saved in this app. Level 5 stays
        empty until a later review and real conversation both land.
      </Paragraph>

      <Headline level={2} className="mt-8 mb-3 text-xl">
        Skill map
      </Headline>
      {levels.map(function (level) {
        const items = allBankItems(state).filter(function (item) {
          const mastery = state.mastery[item.id]
          return mastery && mastery.level === level
        })
        if (items.length === 0) return null
        return (
          <Card
            key={level}
              spacing="default"
              title={`Level ${level}`}
              titleLevel={3}
              titleRight={`${items.length} items`}
          >
            <PhraseTable
              examples={items.map(function (item) {
                return { es: item.spanish, en: item.english }
              })}
            />
          </Card>
        )
      })}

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
        variant="ghost"
        className="mt-10 w-full text-muted-foreground"
          onClick={function () {
            if (
              window.confirm(
                "Reset all lesson progress and review history on this device?"
              )
            ) {
              update(resetState())
            }
          }}
      >
        Reset progress on this device
      </Button>
      <Subtle as="p" className="mt-2 text-center">
        This only clears localStorage for this browser.
      </Subtle>
    </Shell>
  )
}
