"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { Shell } from "./Shell"
import { speakSpanish, stopSpeaking } from "./speak"
import { useTutor } from "./useTutor"
import { gradeAnswer, gradeChoice } from "@/lib/tutor/grade"
import { getNode } from "@/lib/tutor/nodes"
import { completeNode, lessonProductionScore, recordAttempt } from "@/lib/tutor/progress"
import { buildReview } from "@/lib/tutor/review"
import { getLessonMeta, NODE_LABELS } from "@/lib/tutor/curriculum"
import type { Exercise, Grade, NodeKind } from "@/lib/tutor/types"
import { diffAnswer, type DiffPart } from "@/lib/tutor/diff"
import {
  Alert,
  BackLink,
  Card,
  ProgressBar,
  ShortcutKey,
  choiceShortcutLabel,
} from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Headline,
  Muted,
  Overline,
  Paragraph,
  StatusText,
} from "@/components/ui/typography"
import { cn } from "@/lib/utils"

const VERDICT_LABEL = {
  correct: "Completely correct",
  partial: "Partially correct",
  incorrect: "Incorrect",
  unanswered: "Unanswered",
}

const VERDICT_VARIANT = {
  correct: "success" as const,
  partial: "partial" as const,
  incorrect: "destructive" as const,
  unanswered: "warning" as const,
}

export function SessionPlayer({
  mode,
  lessonNumber,
  nodeKind,
}: {
  mode: "review" | "lesson"
  lessonNumber?: number
  nodeKind?: NodeKind
}) {
  const router = useRouter()
  const { state, update } = useTutor()
  const latest = useRef(state)
  const advanceRef = useRef<(() => void) | null>(null)
  const choiceSelectRef = useRef<((letterIndex: number) => void) | null>(null)
  useEffect(
    function () {
      latest.current = state
    },
    [state]
  )

  const [index, setIndex] = useState(0)
  const [draft, setDraft] = useState("")
  const [hint, setHint] = useState(false)
  const [grade, setGrade] = useState<Grade | null>(null)
  const [batchAnswers, setBatchAnswers] = useState<string[]>([])
  const [batchGrades, setBatchGrades] = useState<Grade[] | null>(null)
  const [resultIndex, setResultIndex] = useState(0)
  const [summary, setSummary] = useState(false)
  const [startedAt] = useState(function () {
    return Date.now()
  })

  useEffect(
    function () {
      function onKeyDown(event: KeyboardEvent) {
        if (event.repeat) return
        if (event.metaKey || event.ctrlKey || event.altKey) return
        const target = event.target as HTMLElement | null
        if (target) {
          const tag = target.tagName
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
          if (target.isContentEditable) return
        }

        const letter = event.key.length === 1 ? event.key.toLowerCase() : ""
        if (
          choiceSelectRef.current &&
          letter >= "a" &&
          letter <= "z"
        ) {
          event.preventDefault()
          choiceSelectRef.current(letter.charCodeAt(0) - 97)
          return
        }

        if (event.key !== "Enter") return
        if (!advanceRef.current) return
        event.preventDefault()
        advanceRef.current()
      }
      window.addEventListener("keydown", onKeyDown)
      return function () {
        window.removeEventListener("keydown", onKeyDown)
      }
    },
    []
  )

  const exercises = useMemo(
    function () {
      if (!state) return []
      if (mode === "review") return buildReview(state)
      if (!lessonNumber || !nodeKind) return []
      return getNode(lessonNumber, nodeKind).exercises
    },
    [state, mode, lessonNumber, nodeKind]
  )

  const exercise = exercises[index]
  const review = mode === "review"

  useEffect(
    function () {
      return function () {
        stopSpeaking()
      }
    },
    []
  )

  useEffect(
    function () {
      if (!exercise) return
      if (
        exercise.speak &&
        (exercise.kind === "listen" ||
          exercise.kind === "dictation" ||
          exercise.kind === "choice")
      ) {
        speakSpanish(exercise.speak)
      }
      return function () {
        stopSpeaking()
      }
    },
    [exercise]
  )

  if (!state) {
    return (
      <Shell>
        <Muted>Loading…</Muted>
      </Shell>
    )
  }

  if (exercises.length === 0) {
    choiceSelectRef.current = null
    advanceRef.current = function () {
      router.push("/")
    }
    return (
      <Shell>
        <BackLink href="/">Back to today</BackLink>
        <Card spacing="none" title="Nothing due">
          <Paragraph size="small" className="mb-0">
            The review queue is empty. Continue a theme instead.
          </Paragraph>
          <Button asChild className="mt-4" size="full">
            <Link href="/">Back to today</Link>
          </Button>
        </Card>
      </Shell>
    )
  }

  const title =
    mode === "review"
      ? "Review"
      : getLessonMeta(lessonNumber || 1).theme +
        " · " +
        NODE_LABELS[nodeKind || "chunks_a"]

  function minutesSpent() {
    const raw = Math.round((Date.now() - startedAt) / 60000)
    if (raw < 1) return 1
    if (raw > 25) return 25
    return raw
  }

  function commit(next: NonNullable<typeof state>) {
    latest.current = next
    update(next)
  }

  function finish() {
    const current = latest.current
    if (!current) return
    const nodeId =
      mode === "review" ? "review" : (lessonNumber || 0) + ":" + nodeKind
    commit(completeNode(current, nodeId, minutesSpent()))
    setSummary(true)
  }

  function saveAttempt(item: Exercise, result: Grade, answer: string) {
    const current = latest.current
    if (!current) return
    const counts =
      item.kind === "produce" ||
      item.kind === "dictation" ||
      item.kind === "talk"
    commit(
      recordAttempt(current, {
        id: item.id + "-" + Date.now(),
        at: new Date().toISOString(),
        lessonNumber: mode === "review" ? null : lessonNumber || null,
        nodeKind: mode === "review" ? "review" : nodeKind || "chunks_a",
        exerciseId: item.id,
        prompt: item.prompt,
        answer,
        expected: result.expected,
        verdict: result.verdict,
        score: result.score,
        bankId: item.bankId,
        countsTowardScore: counts,
      })
    )
  }

  function checkCurrent(answer: string) {
    if (!exercise) return
    const result =
      exercise.kind === "recognize" || exercise.kind === "choice"
        ? gradeChoice(answer, exercise.answer || "")
        : gradeAnswer(answer, exercise.accept || [])
    const capped =
      hint && result.score > 0.5
        ? { ...result, score: 0.5, verdict: "partial" as const }
        : result
    setGrade(capped)
    saveAttempt(exercise, capped, answer)
  }

  function goNext() {
    setDraft("")
    setHint(false)
    setGrade(null)
    if (index + 1 >= exercises.length) finish()
    else setIndex(index + 1)
  }

  function storeBatchAnswer() {
    const next = batchAnswers.concat([draft])
    setDraft("")
    setHint(false)
    if (index + 1 >= exercises.length) {
      const grades = exercises.map(function (item, itemIndex) {
        return gradeAnswer(next[itemIndex] || "", item.accept || [])
      })
      let current = latest.current
      if (current) {
        for (let itemIndex = 0; itemIndex < exercises.length; itemIndex++) {
          const item = exercises[itemIndex]
          const result = grades[itemIndex]
          current = recordAttempt(current, {
            id: item.id + "-" + Date.now() + "-" + itemIndex,
            at: new Date().toISOString(),
            lessonNumber: null,
            nodeKind: "review",
            exerciseId: item.id,
            prompt: item.prompt,
            answer: next[itemIndex] || "",
            expected: result.expected,
            verdict: result.verdict,
            score: result.score,
            bankId: item.bankId,
            countsTowardScore: false,
          })
        }
        commit(current)
      }
      setBatchAnswers(next)
      setBatchGrades(grades)
      setResultIndex(0)
    } else {
      setBatchAnswers(next)
      setIndex(index + 1)
    }
  }

  if (summary) {
    choiceSelectRef.current = null
    advanceRef.current = function () {
      router.push("/")
    }
    const score =
      lessonNumber && latest.current
        ? lessonProductionScore(latest.current, lessonNumber)
        : null
    const passed = score !== null && score >= 0.7
    return (
      <Shell>
        <Overline>{title}</Overline>
        <Headline level={1} className="mt-1 mb-0">
          Saved
        </Headline>
        <Paragraph className="mt-3">
          {minutesSpent()} minutes recorded.
          {nodeKind === "recap" && score !== null
            ? " Theme production is " +
              Math.round(score * 100) +
              "%. " +
              (passed
                ? "That clears 70%."
                : "70% is the line for accomplished.")
            : ""}
        </Paragraph>
        <Button asChild size="full" className="relative mt-4 justify-center">
          <Link href="/">
            <ShortcutKey className="absolute left-4 top-1/2 -translate-y-1/2">
              ↵
            </ShortcutKey>
            Back to today
          </Link>
        </Button>
      </Shell>
    )
  }

  if (batchGrades && review) {
    choiceSelectRef.current = null
    advanceRef.current = function () {
      if (resultIndex + 1 >= exercises.length) finish()
      else setResultIndex(resultIndex + 1)
    }
    const item = exercises[resultIndex]
    const result = batchGrades[resultIndex]
    const answer = batchAnswers[resultIndex] || ""
    return (
      <Shell>
        <SessionChrome
          title={title}
          index={resultIndex}
          total={exercises.length}
        />
        <FeedbackCard item={item} answer={answer} result={result} />
        <Button
          className="relative mt-6 justify-center"
          size="full"
          onClick={function () {
            if (resultIndex + 1 >= exercises.length) finish()
            else setResultIndex(resultIndex + 1)
          }}
        >
          <ShortcutKey className="absolute left-4 top-1/2 -translate-y-1/2">
            ↵
          </ShortcutKey>
          {resultIndex + 1 >= exercises.length ? "Finish review" : "Next result"}
        </Button>
      </Shell>
    )
  }

  if (!exercise) {
    choiceSelectRef.current = null
    advanceRef.current = null
    return null
  }

  if (exercise.kind === "listen" || exercise.kind === "note") {
    choiceSelectRef.current = null
    advanceRef.current = goNext
  } else if (grade && !review) {
    choiceSelectRef.current = null
    advanceRef.current = goNext
  } else if (exercise.kind === "recognize" || exercise.kind === "choice") {
    advanceRef.current = null
    choiceSelectRef.current = function (letterIndex) {
      const choices = exercise.choices || []
      if (letterIndex < 0 || letterIndex >= choices.length) return
      const choice = choices[letterIndex]
      setDraft(choice)
      checkCurrent(choice)
    }
  } else {
    choiceSelectRef.current = null
    advanceRef.current = function () {
      if (review) storeBatchAnswer()
      else checkCurrent(draft)
    }
  }

  return (
    <Shell>
      <SessionChrome title={title} index={index} total={exercises.length} />
      {exercise.kind === "listen" || exercise.kind === "note" ? (
        <Passive exercise={exercise} onNext={goNext} />
      ) : grade && !review ? (
        <div>
          <FeedbackCard item={exercise} answer={draft} result={grade} />
          <Button className="relative mt-6 justify-center" size="full" onClick={goNext}>
            <ShortcutKey className="absolute left-4 top-1/2 -translate-y-1/2">
              ↵
            </ShortcutKey>
            Continue
          </Button>
        </div>
      ) : exercise.kind === "recognize" || exercise.kind === "choice" ? (
        <Card spacing="none">
          <Paragraph size="large" className="mb-4 font-medium text-foreground">
            {exercise.prompt}
          </Paragraph>
          <div className="flex flex-col gap-2">
            {(exercise.choices || []).map(function (choice, choiceIndex) {
              const shortcut = choiceShortcutLabel(choiceIndex)
              return (
                <Button
                  key={choice}
                  variant="outline"
                  className="h-auto justify-start gap-3 whitespace-normal rounded-xl px-3 py-3 text-left"
                  onClick={function () {
                    setDraft(choice)
                    checkCurrent(choice)
                  }}
                >
                  {shortcut ? <ShortcutKey>{shortcut}</ShortcutKey> : null}
                  <span className="min-w-0 flex-1 text-left leading-snug">
                    {choice}
                  </span>
                </Button>
              )
            })}
          </div>
        </Card>
      ) : (
        <Card spacing="none">
          <Muted as="p" className="mb-2">
            {review
              ? "Translate. No hints unless you ask."
              : exercise.kind === "talk"
                ? "Answer in Spanish."
                : exercise.kind === "dictation"
                  ? "Type what you hear."
                  : "Translate into Spanish."}
          </Muted>
          <Paragraph size="large" className="mb-4 font-medium text-foreground">
            {exercise.prompt}
          </Paragraph>
          {exercise.kind === "dictation" ? (
            <Button
              variant="link"
              className="mb-3 h-auto p-0"
              onClick={function () {
                speakSpanish(exercise.speak || "")
              }}
            >
              Play again
            </Button>
          ) : null}
          <Input
            value={draft}
            onChange={function (event) {
              setDraft(event.target.value)
            }}
            onKeyDown={function (event) {
              if (event.key !== "Enter") return
              event.preventDefault()
              if (review) storeBatchAnswer()
              else checkCurrent(draft)
            }}
            placeholder="Spanish"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
          />
          {hint && exercise.rule ? (
            <Alert
              className="mt-3"
              variant="info"
              title="Hint"
              description={exercise.rule}
            />
          ) : null}
          <div className="mt-4 flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={function () {
                setHint(true)
              }}
            >
              Hint
            </Button>
            <Button
              className="relative flex-1 justify-center"
              onClick={function () {
                review ? storeBatchAnswer() : checkCurrent(draft)
              }}
            >
              <ShortcutKey className="absolute left-3 top-1/2 -translate-y-1/2" size="sm">
                ↵
              </ShortcutKey>
              {review
                ? index + 1 >= exercises.length
                  ? "Submit batch"
                  : "Next"
                : "Check"}
            </Button>
          </div>
        </Card>
      )}
    </Shell>
  )
}

function SessionChrome({
  title,
  index,
  total,
}: {
  title: string
  index: number
  total: number
}) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <Overline className="mb-0">{title}</Overline>
        <Muted as="span">
          {index + 1} of {total}
        </Muted>
      </div>
      <ProgressBar
        value={((index + 1) / total) * 100}
        size="sm"
        aria-label="Lesson progress"
      />
    </div>
  )
}

function Passive({
  exercise,
  onNext,
}: {
  exercise: Exercise
  onNext: () => void
}) {
  return (
    <Card spacing="none">
      <Paragraph size="large" className="mb-4 font-medium text-foreground">
        {exercise.prompt}
      </Paragraph>
      {exercise.kind === "note" ? (
        <div className="space-y-3">
          <Paragraph className="mb-0 whitespace-pre-wrap text-foreground">
            {exercise.spanish}
          </Paragraph>
          <Paragraph size="small" className="mb-0">
            {exercise.rule}
          </Paragraph>
        </div>
      ) : (
        <Button
          variant="link"
          className="h-auto p-0"
          onClick={function () {
            speakSpanish(exercise.speak || exercise.spanish || "")
          }}
        >
          Play again
        </Button>
      )}
      <Button className="relative mt-6 justify-center" size="full" onClick={onNext}>
        <ShortcutKey className="absolute left-4 top-1/2 -translate-y-1/2">
          ↵
        </ShortcutKey>
        Continue
      </Button>
    </Card>
  )
}

function DiffText({
  parts,
  mode,
}: {
  parts: DiffPart[]
  mode: "answer" | "expected"
}) {
  return (
    <p className="mb-0 text-lg leading-8 text-foreground">
      {parts.map(function (part, index) {
        const highlight =
          mode === "answer" ? part.kind === "del" : part.kind === "add"
        return (
          <span
            key={index}
            className={cn(
              highlight && mode === "answer" && "font-bold text-destructive",
              highlight && mode === "expected" && "font-bold text-primary"
            )}
          >
            {part.text}
          </span>
        )
      })}
    </p>
  )
}

function FeedbackCard({
  item,
  answer,
  result,
}: {
  item: Exercise
  answer: string
  result: Grade
}) {
  const correct = result.verdict === "correct"
  const parts = correct
    ? null
    : diffAnswer(answer || "", result.expected)

  return (
    <div className="space-y-4">
      <Alert
        variant={VERDICT_VARIANT[result.verdict]}
        title={VERDICT_LABEL[result.verdict]}
      />
      <Card spacing="none">
        <div className="space-y-4">
          <div>
            <Overline className="mb-2">You wrote</Overline>
            {parts ? (
              <DiffText parts={parts.answer} mode="answer" />
            ) : (
              <Paragraph className="mb-0 text-lg text-foreground">
                {answer || "—"}
              </Paragraph>
            )}
          </div>
          {!correct ? (
            <div className="border-t border-border pt-4">
              <Overline className="mb-2">Correction</Overline>
              {parts ? (
                <DiffText parts={parts.expected} mode="expected" />
              ) : (
                <Paragraph className="mb-0 text-lg text-foreground">
                  {result.expected}
                </Paragraph>
              )}
              {item.rule ? (
                <Paragraph size="small" className="mt-3 mb-0">
                  {item.rule}
                </Paragraph>
              ) : null}
            </div>
          ) : null}
          {item.speak ? (
            <Button
              variant="link"
              className="h-auto p-0"
              onClick={function () {
                speakSpanish(result.expected)
              }}
            >
              Hear it
            </Button>
          ) : null}
        </div>
      </Card>
      {result.verdict === "partial" ? (
        <StatusText type="warning">Partial credit · 0.5</StatusText>
      ) : null}
    </div>
  )
}
