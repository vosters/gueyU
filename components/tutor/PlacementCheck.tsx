"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { PlayAgainButton } from "./PlayAgainButton"
import { Shell } from "./Shell"
import { StepBackButton } from "./StepBackButton"
import { isTextEntryTarget } from "./keyboard"
import { speakSpanish, stopSpeaking } from "./speak"
import { useTutor } from "./useTutor"
import { Alert, BackLink, Card, EnterActionLabel, ProgressBar } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Headline, Muted, Paragraph } from "@/components/ui/typography"
import {
  applyPlacementResults,
  gradePlacementAnswer,
  PLACEMENT_ITEMS,
} from "@/lib/tutor/placement"
import type { Grade, Verdict } from "@/lib/tutor/types"

export function PlacementCheck() {
  const router = useRouter()
  const { state, update } = useTutor()
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState("")
  const [grade, setGrade] = useState<Grade | null>(null)
  const [answers, setAnswers] = useState<Record<string, { verdict: Verdict; answer: string }>>({})
  const checkRef = useRef(function () {})
  const nextRef = useRef(function () {})
  const backRef = useRef(function () {})

  const item = PLACEMENT_ITEMS[index]
  const done = index >= PLACEMENT_ITEMS.length
  const feedback = grade ? grade.verdict : null
  const testedOut = useMemo(
    function () {
      if (!state || !state.placement) return 0
      return Object.keys(state.placement.results).filter(function (id) {
        return state.placement.results[id] === "tested_out"
      }).length
    },
    [state]
  )
  const needsPractice = useMemo(
    function () {
      if (!state || !state.placement) return 0
      return Object.keys(state.placement.results).filter(function (id) {
        return state.placement.results[id] === "needs_practice"
      }).length
    },
    [state]
  )

  function check() {
    if (!item || !answer.trim()) return
    const nextGrade = gradePlacementAnswer(answer, item)
    setGrade(nextGrade)
    setAnswers(function (current) {
      return { ...current, [item.id]: { verdict: nextGrade.verdict, answer } }
    })
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }

  function next() {
    if (!state || !item) return
    if (index + 1 >= PLACEMENT_ITEMS.length) {
      const finished = applyPlacementResults(state, {
        ...answers,
        [item.id]: answers[item.id] || {
          verdict: feedback || "unanswered",
          answer,
        },
      })
      update(finished)
      setIndex(PLACEMENT_ITEMS.length)
      return
    }
    setIndex(index + 1)
    setAnswer("")
    setGrade(null)
  }

  function goBack() {
    stopSpeaking()
    if (done) {
      const last = PLACEMENT_ITEMS[PLACEMENT_ITEMS.length - 1]
      const previous = last ? answers[last.id] : null
      setIndex(PLACEMENT_ITEMS.length - 1)
      setAnswer(previous ? previous.answer : "")
      setGrade(null)
      return
    }
    if (index > 0) {
      const previous = PLACEMENT_ITEMS[index - 1]
      const saved = previous ? answers[previous.id] : null
      setIndex(index - 1)
      setAnswer(saved ? saved.answer : "")
      setGrade(null)
      return
    }
    if (grade) {
      setGrade(null)
      return
    }
    router.push("/")
  }

  useEffect(
    function () {
      if (!item || item.kind !== "listen") return
      void speakSpanish(item.spanish)
      return function () {
        stopSpeaking()
      }
    },
    [item]
  )

  useEffect(
    function () {
      function onKeyDown(event: KeyboardEvent) {
        if (event.repeat) return
        if (event.metaKey || event.ctrlKey || event.altKey) return
        if (isTextEntryTarget(event.target)) return

        if (event.key === "ArrowLeft") {
          event.preventDefault()
          backRef.current()
          return
        }

        if (event.key !== "Enter") return
        if (done) {
          event.preventDefault()
          router.push("/")
          return
        }
        if (feedback) {
          event.preventDefault()
          nextRef.current()
          return
        }
        if (!answer.trim()) return
        event.preventDefault()
        checkRef.current()
      }
      window.addEventListener("keydown", onKeyDown)
      return function () {
        window.removeEventListener("keydown", onKeyDown)
      }
    },
    [answer, done, feedback, router]
  )

  checkRef.current = check
  nextRef.current = next
  backRef.current = goBack

  if (!state) {
    return (
      <Shell>
        <Muted>Loading placement…</Muted>
      </Shell>
    )
  }

  const feedbackText = grade
    ? [grade.expected, item && item.rule, grade.tip].filter(Boolean).join(" — ")
    : ""

  return (
    <Shell>
      <BackLink href="/">Back to today</BackLink>
      <Headline level={1} className="mb-0">
        Placement
      </Headline>
      <Paragraph className="mt-2">
        Produce or type what you hear. A correct answer tests that concept out
        for now. Review will check it again later. A miss assigns focused practice
        only for that concept.
      </Paragraph>

      {state.placement.completedAt && done === false && index === 0 && Object.keys(answers).length === 0 ? (
        <Alert
          className="mt-4"
          variant="info"
          title="Placement already saved"
          description="You can take it again. New results replace the last check."
        />
      ) : null}

      {done ? (
        <Card className="mt-6" spacing="none" title="Placement saved" titleLevel={2}>
          <Paragraph className="mb-3">
            {testedOut} concepts tested out. {needsPractice} need focused practice.
            Same-day success is not mastery. Those concepts come back in review.
          </Paragraph>
          <Button asChild size="full">
            <Link href="/">
              <EnterActionLabel>Continue to today</EnterActionLabel>
            </Link>
          </Button>
          <StepBackButton onBack={goBack} />
        </Card>
      ) : (
        <>
          <ProgressBar
            className="mt-5"
            value={((index + (feedback ? 1 : 0)) / PLACEMENT_ITEMS.length) * 100}
            size="sm"
            variant="accent"
            aria-label="Placement progress"
          />
          <Card className="mt-4" spacing="none" title={"Item " + (index + 1) + " of " + PLACEMENT_ITEMS.length} titleLevel={2}>
            <Muted as="p" className="mb-2">
              {item.kind === "listen" ? "Type what you hear." : "Translate into Spanish."}
            </Muted>
            <Paragraph size="large" className="mb-4 font-medium text-foreground">
              {item.prompt}
            </Paragraph>
            {item.kind === "listen" ? (
              <PlayAgainButton
                className="mb-3"
                label="Hear it"
                onPlay={function () {
                  void speakSpanish(item.spanish)
                }}
              />
            ) : null}
            <Input
              value={answer}
              onChange={function (event) {
                setAnswer(event.target.value)
              }}
              onKeyDown={function (event) {
                if (event.key !== "Enter") return
                event.preventDefault()
                check()
              }}
              placeholder="Escribe en español"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              disabled={Boolean(feedback)}
              autoFocus={!feedback}
            />
            {feedback ? (
              <Alert
                className="mt-3"
                variant={feedback === "correct" ? "success" : feedback === "partial" ? "warning" : "destructive"}
                title={feedback === "correct" ? "Correct" : feedback === "partial" ? "Almost" : "Not yet"}
                description={feedbackText}
              />
            ) : null}
            <div className="mt-4">
              {feedback ? (
                <Button type="button" size="full" onClick={next}>
                  <EnterActionLabel>
                    {index + 1 >= PLACEMENT_ITEMS.length ? "Save placement" : "Next"}
                  </EnterActionLabel>
                </Button>
              ) : (
                <Button type="button" size="full" onClick={check} disabled={!answer.trim()}>
                  <EnterActionLabel>Check</EnterActionLabel>
                </Button>
              )}
            </div>
            <StepBackButton onBack={goBack} />
          </Card>
          <Button
            type="button"
            variant="muted"
            size="full"
            className="mt-3"
            onClick={function () {
              router.push("/")
            }}
          >
            Skip for now
          </Button>
        </>
      )}
    </Shell>
  )
}
