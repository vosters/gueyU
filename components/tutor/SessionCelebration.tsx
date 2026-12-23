"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { createPortal } from "react-dom"
import { Card, ProgressRing } from "@/components/atoms"
import { Headline, Muted, Paragraph } from "@/components/ui/typography"
import { NODE_ORDER } from "@/lib/tutor/curriculum"
import { isNodeComplete, mexicoCityDay, minutesOnDay } from "@/lib/tutor/progress"
import type { TutorState } from "@/lib/tutor/types"

const DAILY_GOAL = 60

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

const CONFETTI_COLORS = ["bg-primary", "bg-accent", "bg-secondary", "bg-destructive"]

const CONFETTI = Array.from({ length: 72 }, function (_, index) {
  const fromLeft = index % 2 === 0
  const spread = ((index * 37) % 100) / 100
  return {
    left: fromLeft ? 6 + spread * 38 : 56 + spread * 38,
    drift: (fromLeft ? 1 : -1) * (8 + ((index * 13) % 28)),
    delay: ((index * 7) % 40) / 100,
    duration: 3.2 + ((index * 11) % 12) / 10,
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    round: index % 3 === 0,
    width: 9 + (index % 6),
    height: index % 3 === 0 ? 9 + (index % 6) : 6 + (index % 4),
  }
})

function Confetti() {
  const [visible, setVisible] = useState(false)
  useEffect(function () {
    if (prefersReducedMotion()) return
    setVisible(true)
    const timer = window.setTimeout(function () {
      setVisible(false)
    }, 5200)
    return function () {
      window.clearTimeout(timer)
    }
  }, [])
  if (!visible || typeof document === "undefined") return null
  return createPortal(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {CONFETTI.map(function (piece, index) {
        return (
          <span
            key={index}
            className={
              "celebration-confetti absolute top-0 block motion-reduce:hidden " +
              piece.color +
              (piece.round ? " rounded-full" : " rounded-sm")
            }
            style={
              {
                left: piece.left + "%",
                width: piece.width,
                height: piece.height,
                animationDelay: piece.delay + "s",
                animationDuration: piece.duration + "s",
                "--drift": piece.drift + "vw",
              } as CSSProperties
            }
          />
        )
      })}
    </div>,
    document.body
  )
}

function useCountUp(from: number, to: number, duration = 1100) {
  const [value, setValue] = useState(from)
  useEffect(
    function () {
      if (prefersReducedMotion() || from === to) {
        setValue(to)
        return
      }
      let frame = 0
      const started = performance.now()
      function tick(now: number) {
        const t = Math.min(1, (now - started) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setValue(from + (to - from) * eased)
        if (t < 1) frame = window.requestAnimationFrame(tick)
      }
      frame = window.requestAnimationFrame(tick)
      return function () {
        window.cancelAnimationFrame(frame)
      }
    },
    [from, to, duration]
  )
  return value
}

export function lessonStepsDone(state: TutorState, lessonNumber: number): number {
  let done = 0
  for (let i = 0; i < NODE_ORDER.length; i++) {
    if (isNodeComplete(state, lessonNumber, NODE_ORDER[i])) done += 1
  }
  return done
}

export function SessionCelebration({
  state,
  minutes,
  lessonNumber,
  previousLessonSteps,
  detail,
}: {
  state: TutorState
  minutes: number
  lessonNumber: number | null
  previousLessonSteps: number
  detail?: string
}) {
  useEffect(function () {
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [])

  const today = mexicoCityDay(new Date())
  const after = minutesOnDay(state, today)
  const before = Math.max(0, after - minutes)
  const shown = useCountUp(before, after)
  const ringValue = (shown / DAILY_GOAL) * 100

  const lessonAfter = lessonNumber ? lessonStepsDone(state, lessonNumber) : 0
  const lessonShown = useCountUp(previousLessonSteps, lessonAfter)
  const lessonPct = lessonNumber ? (lessonShown / NODE_ORDER.length) * 100 : 0

  return (
    <div className="relative">
      <Confetti />
      <Card spacing="default" className="text-center">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <ProgressRing
            size="lg"
            variant="accent"
            value={ringValue}
            aria-label="Minutes studied today"
          >
            <span className="text-3xl font-semibold tabular-nums text-foreground">
              {Math.round(shown)}
            </span>
            <Muted as="span" className="text-sm">
              of {DAILY_GOAL} min
            </Muted>
          </ProgressRing>
          {lessonNumber ? (
            <ProgressRing
              size="lg"
              variant="default"
              value={lessonPct}
              aria-label="Lesson steps completed"
            >
              <span className="text-3xl font-semibold tabular-nums text-foreground">
                {Math.round(lessonPct)}%
              </span>
              <Muted as="span" className="text-sm">
                of this lesson
              </Muted>
            </ProgressRing>
          ) : null}
        </div>
        <Headline level={1} className="mt-5 mb-0">
          Saved
        </Headline>
        <Paragraph className="mt-2 mb-0">
          {minutes} {minutes === 1 ? "minute" : "minutes"} recorded.
          {detail ? " " + detail : ""}
        </Paragraph>
        <Muted as="p" className="mt-1 mb-0">
          {"Today is now " + after + (after === 1 ? " minute." : " minutes.")}
        </Muted>
      </Card>
    </div>
  )
}
