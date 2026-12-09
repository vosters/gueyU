"use client"

import { Shell } from "./Shell"
import { useTutor } from "./useTutor"
import { BANK } from "@/lib/tutor/bank"
import { resetState } from "@/lib/tutor/store"
import {
  accomplishedCount,
  recentMisses,
  streak,
  totalMinutes,
} from "@/lib/tutor/progress"
import { Alert, BackLink, Card, StatCard } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import {
  Headline,
  Muted,
  Overline,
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

      <Overline className="mt-8 mb-3">Skill map</Overline>
      {levels.map(function (level) {
        const items = BANK.filter(function (item) {
          const mastery = state.mastery[item.id]
          return mastery && mastery.level === level
        })
        if (items.length === 0) return null
        return (
          <Card
            key={level}
            spacing="default"
            title={`Level ${level}`}
            titleRight={`${items.length} items`}
          >
            <ul className="space-y-2">
              {items.map(function (item) {
                return (
                  <li key={item.id} className="text-sm text-foreground/85">
                    {item.spanish}
                  </li>
                )
              })}
            </ul>
          </Card>
        )
      })}

      <Overline className="mt-4 mb-3">Recent misses</Overline>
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

      <Overline className="mt-8 mb-3">Baseline · 27 Nov 2026</Overline>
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
          update(resetState())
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
