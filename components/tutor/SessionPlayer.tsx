"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Shell } from "./Shell"
import { speakSpanish, stopSpeaking } from "./speak"
import { playGradeSound } from "./sounds"
import { useTutor } from "./useTutor"
import { gradeAnswer, gradeChoice } from "@/lib/tutor/grade"
import { gradeTalkAnswer } from "@/lib/tutor/grade-talk"
import { getNode } from "@/lib/tutor/nodes"
import {
  completeNode,
  lessonProductionScore,
  maybeCaptureTalkGrade,
  recordAttempt,
} from "@/lib/tutor/progress"
import { buildReview } from "@/lib/tutor/review"
import { getLessonMeta, NODE_LABELS } from "@/lib/tutor/curriculum"
import type { Exercise, Grade, NodeKind, OverviewContent } from "@/lib/tutor/types"
import { diffAnswer, type DiffPart } from "@/lib/tutor/diff"
import { correctionTip } from "@/lib/tutor/tips"
import {
  Alert,
  BackLink,
  Card,
  ProgressBar,
  EnterActionLabel,
  ShortcutKey,
  choiceShortcutLabel,
} from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
  const backRef = useRef<(() => void) | null>(null)
  const hintRef = useRef<(() => void) | null>(null)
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
  const [grading, setGrading] = useState(false)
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

        if (event.key === "ArrowLeft") {
          if (!backRef.current) return
          event.preventDefault()
          backRef.current()
          return
        }

        const letter = event.key.length === 1 ? event.key.toLowerCase() : ""
        if (letter === "h" && hintRef.current) {
          event.preventDefault()
          hintRef.current()
          return
        }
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
    backRef.current = null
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
        NODE_LABELS[nodeKind || "overview"]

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
        nodeKind: mode === "review" ? "review" : nodeKind || "overview",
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

  async function checkCurrent(answer: string) {
    if (!exercise || grading) return

    if (exercise.kind === "talk") {
      setGrading(true)
      try {
        const result = await gradeTalkAnswer({
          prompt: exercise.prompt,
          answer,
          rule: exercise.rule,
          samples: exercise.accept || [],
        })
        const capped =
          hint && result.score > 0.5
            ? { ...result, score: 0.5, verdict: "partial" as const }
            : result
        const current = latest.current
        if (!current) return
        const captured = maybeCaptureTalkGrade(
          current,
          capped,
          exercise.rule
        )
        commit(
          recordAttempt(captured.state, {
            id: exercise.id + "-" + Date.now(),
            at: new Date().toISOString(),
            lessonNumber: lessonNumber || null,
            nodeKind: nodeKind || "conversation",
            exerciseId: exercise.id,
            prompt: exercise.prompt,
            answer,
            expected: captured.grade.expected,
            verdict: captured.grade.verdict,
            score: captured.grade.score,
            bankId: captured.bankId,
            countsTowardScore: true,
          })
        )
        playGradeSound(captured.grade.verdict)
        setGrade(captured.grade)
      } finally {
        setGrading(false)
      }
      return
    }

    const result =
      exercise.kind === "recognize" || exercise.kind === "choice"
        ? gradeChoice(answer, exercise.answer || "")
        : gradeAnswer(answer, exercise.accept || [])
    const capped =
      hint && result.score > 0.5
        ? { ...result, score: 0.5, verdict: "partial" as const }
        : result
    playGradeSound(capped.verdict)
    setGrade(capped)
    saveAttempt(exercise, capped, answer)
  }

  function goNext() {
    setDraft("")
    setHint(false)
    setGrade(null)
    setGrading(false)
    if (index + 1 >= exercises.length) finish()
    else setIndex(index + 1)
  }

  function goBack() {
    stopSpeaking()
    if (summary) return
    if (batchGrades) {
      if (resultIndex > 0) setResultIndex(resultIndex - 1)
      return
    }
    if (index > 0) {
      setGrade(null)
      setHint(false)
      if (review && batchAnswers.length > 0) {
        const restored = batchAnswers[batchAnswers.length - 1] || ""
        setBatchAnswers(batchAnswers.slice(0, -1))
        setDraft(restored)
      } else {
        setDraft("")
      }
      setIndex(index - 1)
      return
    }
    if (grade) {
      setGrade(null)
      setHint(false)
    }
  }

  function canGoBack() {
    if (summary) return false
    if (batchGrades) return resultIndex > 0
    if (index > 0) return true
    return Boolean(grade)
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
    backRef.current = null
    hintRef.current = null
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
        <Button asChild size="full" className="mt-4">
          <Link href="/">
            <EnterActionLabel>Back to today</EnterActionLabel>
          </Link>
        </Button>
      </Shell>
    )
  }

  if (batchGrades && review) {
    choiceSelectRef.current = null
    hintRef.current = null
    const item = exercises[resultIndex]
    const result = batchGrades[resultIndex]
    const answer = batchAnswers[resultIndex] || ""
    backRef.current = canGoBack() ? goBack : null
    advanceRef.current = function () {
      if (resultIndex + 1 >= exercises.length) finish()
      else setResultIndex(resultIndex + 1)
    }
    return (
      <Shell>
        <SessionChrome
          title={title}
          index={resultIndex}
          total={exercises.length}
        />
        <FeedbackCard item={item} answer={answer} result={result} />
        <Button
          className="mt-4"
          size="full"
          onClick={function () {
            if (resultIndex + 1 >= exercises.length) finish()
            else setResultIndex(resultIndex + 1)
          }}
        >
          <EnterActionLabel>
            {resultIndex + 1 >= exercises.length
              ? "Finish review"
              : "Next result"}
          </EnterActionLabel>
        </Button>
        <StepBackButton
          onBack={canGoBack() ? goBack : undefined}
        />
      </Shell>
    )
  }

  if (!exercise) {
    choiceSelectRef.current = null
    advanceRef.current = null
    backRef.current = null
    hintRef.current = null
    return null
  }

  backRef.current = canGoBack() ? goBack : null

  if (exercise.kind === "listen" || exercise.kind === "note") {
    choiceSelectRef.current = null
    hintRef.current = null
    advanceRef.current = goNext
  } else if (grade && !review) {
    choiceSelectRef.current = null
    hintRef.current = null
    advanceRef.current = goNext
  } else if (exercise.kind === "recognize" || exercise.kind === "choice") {
    advanceRef.current = null
    hintRef.current = null
    choiceSelectRef.current = function (letterIndex) {
      const choices = exercise.choices || []
      if (letterIndex < 0 || letterIndex >= choices.length) return
      const choice = choices[letterIndex]
      setDraft(choice)
      checkCurrent(choice)
    }
  } else {
    choiceSelectRef.current = null
    hintRef.current = grading
      ? null
      : function () {
          setHint(true)
        }
    advanceRef.current = function () {
      if (review) storeBatchAnswer()
      else checkCurrent(draft)
    }
  }

  const stepBack = canGoBack() ? goBack : undefined

  return (
    <Shell>
      <SessionChrome
        title={title}
        index={index}
        total={exercises.length}
      />
      {exercise.kind === "listen" || exercise.kind === "note" ? (
        <Passive
          exercise={exercise}
          onNext={goNext}
          onBack={stepBack}
        />
      ) : grade && !review ? (
        <div>
          <FeedbackCard item={exercise} answer={draft} result={grade} />
          <Button className="mt-4" size="full" onClick={goNext}>
            <EnterActionLabel>Continue</EnterActionLabel>
          </Button>
          <StepBackButton onBack={stepBack} />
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
          <StepBackButton onBack={stepBack} />
        </Card>
      ) : (
        <Card spacing="none">
          <Muted as="p" className="mb-2">
            {review
              ? "Translate. No hints unless you ask."
              : exercise.kind === "talk"
                ? "Answer in Spanish however fits the situation. There isn’t one scripted reply."
                : exercise.kind === "dictation"
                  ? "Type what you hear."
                  : "Translate into Spanish."}
          </Muted>
          <Paragraph size="large" className="mb-4 font-medium text-foreground">
            {exercise.prompt}
          </Paragraph>
          {exercise.kind === "dictation" ? (
            <PlayAgainButton
              className="mb-3"
              onPlay={function () {
                speakSpanish(exercise.speak || "")
              }}
            />
          ) : null}
          {exercise.kind === "talk" ? (
            <Textarea
              key={exercise.id}
              value={draft}
              onChange={function (event) {
                setDraft(event.target.value)
              }}
              onKeyDown={function (event) {
                if (event.key !== "Enter" || event.shiftKey) return
                event.preventDefault()
                void checkCurrent(draft)
              }}
              placeholder="Spanish"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
              disabled={grading}
            />
          ) : (
            <Input
              key={exercise.id}
              value={draft}
              onChange={function (event) {
                setDraft(event.target.value)
              }}
              onKeyDown={function (event) {
                if (event.key !== "Enter") return
                event.preventDefault()
                if (review) storeBatchAnswer()
                else void checkCurrent(draft)
              }}
              placeholder="Spanish"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
              disabled={grading}
            />
          )}
          {hint && exercise.rule ? (
            <Alert
              className="mt-3"
              variant="info"
              title="Hint"
              description={exercise.rule}
            />
          ) : null}
          {grading ? (
            <Muted as="p" className="mt-3 mb-0">
              Grading your reply…
            </Muted>
          ) : null}
          <div className="mt-4 flex gap-2">
            <Button
              variant="outline"
              className="flex-1 gap-2"
              disabled={grading}
              onClick={function () {
                setHint(true)
              }}
            >
              <ShortcutKey size="sm">H</ShortcutKey>
              Hint
            </Button>
            <Button
              className="flex-1"
              disabled={grading}
              isLoading={grading}
              loadingText="Grading"
              onClick={function () {
                if (review) storeBatchAnswer()
                else void checkCurrent(draft)
              }}
            >
              <EnterActionLabel size="sm">
                {review
                  ? index + 1 >= exercises.length
                    ? "Submit batch"
                    : "Next"
                  : "Check"}
              </EnterActionLabel>
            </Button>
          </div>
          <StepBackButton onBack={stepBack} />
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

function StepBackButton({ onBack }: { onBack?: () => void }) {
  if (!onBack) return null
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="mt-3 h-9 w-full gap-2 text-muted-foreground"
      onClick={onBack}
    >
      <ShortcutKey size="sm">←</ShortcutKey>
      Back
    </Button>
  )
}

function OverviewSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="space-y-1.5">
      <Headline level={4} className="mb-0">
        {title}
      </Headline>
      {children}
    </section>
  )
}

function OverviewNote({
  overview,
  footer,
  onNext,
  onBack,
}: {
  overview: OverviewContent
  footer?: string
  onNext: () => void
  onBack?: () => void
}) {
  const patterns =
    overview.patterns && overview.patterns.length > 0
      ? overview.patterns
      : null
  const watchFor =
    overview.watchFor && overview.watchFor.length > 0
      ? overview.watchFor
      : null

  return (
    <Card spacing="none">
      <Overline className="mb-1">What you’ll learn</Overline>
      <Headline level={2} className="mb-0">
        {overview.theme}
      </Headline>

      <div className="mt-5 space-y-5">
        <OverviewSection title="Can-do">
          <Paragraph className="mb-0 text-foreground">{overview.canDo}</Paragraph>
        </OverviewSection>

        <OverviewSection title="Grammar focus">
          <Paragraph className="mb-1 font-medium text-foreground">
            {overview.grammarFocus}
          </Paragraph>
          <Paragraph size="small" className="mb-0">
            {overview.grammarRule}
          </Paragraph>
        </OverviewSection>

        {watchFor ? (
          <OverviewSection title="Watch for">
            <ul className="list-disc space-y-1.5 pl-5">
              {watchFor.map(function (item) {
                return (
                  <li key={item}>
                    <Paragraph size="small" className="mb-0">
                      {item}
                    </Paragraph>
                  </li>
                )
              })}
            </ul>
          </OverviewSection>
        ) : null}

        {patterns ? (
          <OverviewSection title="Patterns in this theme">
            <ul className="list-disc space-y-1.5 pl-5">
              {patterns.map(function (item) {
                return (
                  <li key={item}>
                    <Paragraph size="small" className="mb-0">
                      {item}
                    </Paragraph>
                  </li>
                )
              })}
            </ul>
          </OverviewSection>
        ) : null}
      </div>

      {footer ? (
        <Muted as="p" className="mt-5 mb-0">
          {footer}
        </Muted>
      ) : null}

      <Button className="mt-6" size="full" onClick={onNext}>
        <EnterActionLabel>Continue</EnterActionLabel>
      </Button>
      <StepBackButton onBack={onBack} />
    </Card>
  )
}

function Passive({
  exercise,
  onNext,
  onBack,
}: {
  exercise: Exercise
  onNext: () => void
  onBack?: () => void
}) {
  if (exercise.overview) {
    return (
      <OverviewNote
        overview={exercise.overview}
        footer={exercise.rule}
        onNext={onNext}
        onBack={onBack}
      />
    )
  }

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
        <PlayAgainButton
          onPlay={function () {
            speakSpanish(exercise.speak || exercise.spanish || "")
          }}
        />
      )}
      <Button className="mt-6" size="full" onClick={onNext}>
        <EnterActionLabel>Continue</EnterActionLabel>
      </Button>
      <StepBackButton onBack={onBack} />
    </Card>
  )
}

function PlayAgainButton({
  onPlay,
  className,
  label = "Play again",
}: {
  onPlay: () => void
  className?: string
  label?: string
}) {
  const onPlayRef = useRef(onPlay)
  onPlayRef.current = onPlay

  useEffect(
    function () {
      function onKeyDown(event: KeyboardEvent) {
        if (event.repeat) return
        if (event.metaKey || event.ctrlKey || event.altKey) return
        const isP =
          event.code === "KeyP" ||
          (event.key.length === 1 && event.key.toLowerCase() === "p")
        if (!isP) return
        event.preventDefault()
        event.stopPropagation()
        onPlayRef.current()
      }
      window.addEventListener("keydown", onKeyDown, true)
      return function () {
        window.removeEventListener("keydown", onKeyDown, true)
      }
    },
    []
  )

  return (
    <Button
      variant="link"
      className={cn("h-auto gap-2 p-0", className)}
      onClick={onPlay}
    >
      <ShortcutKey size="sm">P</ShortcutKey>
      {label}
    </Button>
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
  const openTalk = item.kind === "talk" || result.source === "ai"
  const parts =
    correct || openTalk ? null : diffAnswer(answer || "", result.expected)
  const tip = openTalk
    ? result.tip ||
      (correct
        ? null
        : correctionTip(answer || "", result.expected, item.rule))
    : correct
      ? null
      : correctionTip(answer || "", result.expected, item.rule)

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
          {!correct && result.expected ? (
            <div className="border-t border-border pt-4">
              <Overline className="mb-2">
                {openTalk ? "One natural version" : "Correction"}
              </Overline>
              {parts ? (
                <DiffText parts={parts.expected} mode="expected" />
              ) : (
                <Paragraph className="mb-0 text-lg text-foreground">
                  {result.expected}
                </Paragraph>
              )}
            </div>
          ) : null}
          {item.speak ? (
            <PlayAgainButton
              label="Hear it"
              onPlay={function () {
                speakSpanish(result.expected)
              }}
            />
          ) : null}
        </div>
      </Card>
      {tip || result.verdict === "partial" || result.queuedForReview ? (
        <div className="space-y-2">
          {tip ? (
            <Alert
              variant="info"
              title={openTalk ? "Feedback" : "Why"}
              description={tip}
            />
          ) : null}
          {result.verdict === "partial" ? (
            <StatusText type="warning" as="p" className="mb-0">
              Partial credit · 0.5
            </StatusText>
          ) : null}
          {result.queuedForReview ? (
            <StatusText type="info" as="p" className="mb-0">
              Added the correction to Review
            </StatusText>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
