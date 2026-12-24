"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { Shell } from "./Shell"
import { isTextEntryTarget } from "./keyboard"
import { speakSpanish, stopSpeaking } from "./speak"
import { playCelebrationSound, playGradeSound } from "./sounds"
import { lessonStepsDone, SessionCelebration } from "./SessionCelebration"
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
import { introduceConcepts } from "@/lib/tutor/concept-mastery"
import { getConcept } from "@/lib/tutor/concepts"
import { TodaysMastery } from "./TodaysMastery"
import { getLessonMeta, NODE_LABELS, NODE_ORDER } from "@/lib/tutor/curriculum"
import type { ConceptStatus, Exercise, Grade, NodeKind } from "@/lib/tutor/types"
import { OverviewLesson } from "./OverviewLesson"
import { ListeningExercise, ListeningFeedbackTranscript } from "./ListeningExercise"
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
  concept,
  status,
}: {
  mode: "review" | "lesson"
  lessonNumber?: number
  nodeKind?: NodeKind
  concept?: string | null
  status?: ConceptStatus | null
}) {
  const router = useRouter()
  const { state, update } = useTutor()
  const latest = useRef(state)
  const advanceRef = useRef<(() => void) | null>(null)
  const backRef = useRef<(() => void) | null>(null)
  const hintRef = useRef<(() => void) | null>(null)
  const choiceSelectRef = useRef<((letterIndex: number) => void) | null>(null)
  const talkGradeRequestRef = useRef(0)
  useEffect(
    function () {
      latest.current = state
    },
    [state]
  )

  const [index, setIndex] = useState(0)
  const [draft, setDraft] = useState("")
  const [hint, setHint] = useState(false)
  const [showConcepts, setShowConcepts] = useState(false)
  const [grade, setGrade] = useState<Grade | null>(null)
  const [grading, setGrading] = useState(false)
  const [batchAnswers, setBatchAnswers] = useState<string[]>([])
  const [batchHints, setBatchHints] = useState<boolean[]>([])
  const [batchGrades, setBatchGrades] = useState<Grade[] | null>(null)
  const [resultIndex, setResultIndex] = useState(0)
  const [summary, setSummary] = useState(false)
  const [previousLessonSteps, setPreviousLessonSteps] = useState(0)
  const [startedAt, setStartedAt] = useState(function () {
    return Date.now()
  })

  useEffect(
    function () {
      talkGradeRequestRef.current += 1
      setIndex(0)
      setDraft("")
      setHint(false)
      setShowConcepts(false)
      setGrade(null)
      setGrading(false)
      setBatchAnswers([])
      setBatchHints([])
      setBatchGrades(null)
      setResultIndex(0)
      setSummary(false)
      setPreviousLessonSteps(0)
      setStartedAt(Date.now())
    },
    [mode, lessonNumber, nodeKind, concept, status]
  )

  useEffect(
    function () {
      function onKeyDown(event: KeyboardEvent) {
        if (event.repeat) return
        if (event.metaKey || event.ctrlKey || event.altKey) return
        if (isTextEntryTarget(event.target)) return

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

  const reviewQueue = useRef<Exercise[] | null>(null)
  const reviewKey = useRef("")
  const exercises = useMemo(
    function () {
      if (!state) return []
      if (mode === "review") {
        const key = (concept || "") + "|" + (status || "")
        if (!reviewQueue.current || reviewKey.current !== key) {
          reviewQueue.current = buildReview(state, 8, { concept, status })
          reviewKey.current = key
        }
        return reviewQueue.current
      }
      if (!lessonNumber || !nodeKind) return []
      return getNode(lessonNumber, nodeKind).exercises
    },
    [state, mode, lessonNumber, nodeKind, concept, status]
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
        !exercise.listening &&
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

  const focus = concept ? getConcept(concept) : undefined
  const title =
    mode === "review"
      ? focus
        ? "Review · " + focus.label
        : status
          ? "Review · " + status
          : "Review"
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
    if (mode === "lesson" && lessonNumber) {
      setPreviousLessonSteps(lessonStepsDone(current, lessonNumber))
    }
    commit(completeNode(current, nodeId, minutesSpent()))
    playCelebrationSound()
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
        conceptIds: item.conceptIds,
        exerciseKind: item.kind,
        hinted: hint,
        countsTowardScore: counts,
      })
    )
  }

  async function checkCurrent(answer: string) {
    if (!exercise || grading) return

    if (exercise.kind === "talk") {
      const requestId = talkGradeRequestRef.current + 1
      talkGradeRequestRef.current = requestId
      setGrading(true)
      try {
        const result = await gradeTalkAnswer({
          prompt: exercise.prompt,
          answer,
          rule: exercise.rule,
          samples: exercise.accept || [],
        })
        if (talkGradeRequestRef.current !== requestId) return
        const capped =
          hint && result.score > 0.5
            ? { ...result, score: 0.5, verdict: "partial" as const }
            : result
        const current = latest.current
        if (!current) return
        const captured = maybeCaptureTalkGrade(
          current,
          capped,
          exercise.rule,
          new Date(),
          exercise.conceptIds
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
            conceptIds: exercise.conceptIds,
            exerciseKind: exercise.kind,
            hinted: hint,
            countsTowardScore: true,
          })
        )
        playGradeSound(captured.grade.verdict)
        setGrade(captured.grade)
      } finally {
        if (talkGradeRequestRef.current === requestId) setGrading(false)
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
    if (exercise && (exercise.kind === "listen" || exercise.kind === "note") && exercise.conceptIds) {
      const current = latest.current
      if (current) {
        const conceptMastery = introduceConcepts(current.conceptMastery || {}, exercise.conceptIds)
        if (conceptMastery !== current.conceptMastery) {
          commit({ ...current, conceptMastery })
        }
      }
    }
    setDraft("")
    setHint(false)
    setShowConcepts(false)
    setGrade(null)
    setGrading(false)
    if (index + 1 >= exercises.length) finish()
    else setIndex(index + 1)
  }

  function goBack() {
    talkGradeRequestRef.current += 1
    setGrading(false)
    stopSpeaking()
    if (summary) return
    if (batchGrades) {
      if (resultIndex > 0) setResultIndex(resultIndex - 1)
      return
    }
    if (index === 0 && !grade) {
      if (mode === "review") {
        router.push("/")
      } else if (lessonNumber) {
        router.push("/curriculum#" + lessonNumber)
      } else {
        router.push("/curriculum")
      }
      return
    }
    if (index > 0) {
      setGrade(null)
      setHint(false)
      setShowConcepts(false)
      if (review && batchAnswers.length > 0) {
        const restored = batchAnswers[batchAnswers.length - 1] || ""
          setBatchAnswers(batchAnswers.slice(0, -1))
          setBatchHints(batchHints.slice(0, -1))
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
    if (summary || grading) return false
    if (batchGrades) return resultIndex > 0
    return true
  }

  function storeBatchAnswer() {
    const next = batchAnswers.concat([draft])
    const hints = batchHints.concat([hint])
    setBatchHints(hints)
    setDraft("")
    setHint(false)
    if (index + 1 >= exercises.length) {
      const grades = exercises.map(function (item, itemIndex) {
        const graded = gradeAnswer(next[itemIndex] || "", item.accept || [])
        if (hints[itemIndex] && graded.score > 0.5) {
          return { ...graded, score: 0.5, verdict: "partial" as const }
        }
        return graded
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
            conceptIds: item.conceptIds,
            exerciseKind: item.kind,
            hinted: hints[itemIndex],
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
    const nodeIndex = nodeKind ? NODE_ORDER.indexOf(nodeKind) : -1
    const nextKind =
      mode === "lesson" && nodeIndex >= 0 && nodeIndex < NODE_ORDER.length - 1
        ? NODE_ORDER[nodeIndex + 1]
        : null
    const nextHref =
      nextKind && lessonNumber
        ? "/session?lesson=" + lessonNumber + "&node=" + nextKind
        : null
    const goToday = function () {
      router.push("/")
    }
    const goNext = function () {
      if (nextHref) router.push(nextHref)
      else goToday()
    }
    choiceSelectRef.current = null
    hintRef.current = null
    backRef.current = goToday
    advanceRef.current = goNext
    const score =
      lessonNumber && latest.current
        ? lessonProductionScore(latest.current, lessonNumber)
        : null
    const passed = score !== null && score >= 0.7
    return (
      <Shell>
        <Muted as="p" className="mb-3 font-medium">
          {title}
        </Muted>
        {latest.current ? (
          <SessionCelebration
            state={latest.current}
            minutes={minutesSpent()}
            lessonNumber={mode === "lesson" ? lessonNumber || null : null}
            previousLessonSteps={previousLessonSteps}
            detail={
              nodeKind === "recap" && score !== null
                ? "Theme production is " +
                  Math.round(score * 100) +
                  "%. " +
                  (passed
                    ? "That clears 70%."
                    : "70% is the line for accomplished.")
                : undefined
            }
          />
        ) : null}
        {latest.current ? <TodaysMastery state={latest.current} /> : null}
        {nextHref ? (
          <>
            <Button className="mt-4" size="full" onClick={goNext}>
              <EnterActionLabel>Next</EnterActionLabel>
            </Button>
            <Button
              type="button"
              variant="muted"
              size="fullSm"
              className="mt-3"
              onClick={goToday}
            >
              <ShortcutKey size="sm">←</ShortcutKey>
              Back to today
            </Button>
          </>
        ) : (
          <Button asChild size="full" className="mt-4">
            <Link href="/">
              <EnterActionLabel>Back to today</EnterActionLabel>
            </Link>
          </Button>
        )}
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
    hintRef.current =
      grading || !exercise.rule
        ? null
        : function () {
            setHint(function (open) {
              return !open
            })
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
      {exercise.listening && !(grade && !review) ? (
        <ListeningExercise
          exercise={exercise}
          draft={draft}
          onDraft={setDraft}
          onChoose={function (choice) {
            setDraft(choice)
            void checkCurrent(choice)
          }}
          onCheck={function () {
            void checkCurrent(draft)
          }}
          onContinue={goNext}
          onBack={stepBack}
          onHint={function () {
            setHint(function (open) {
              return !open
            })
          }}
          hint={hint}
          grading={grading}
        >
          {hint && exercise.rule ? (
            <Alert className="mt-3" variant="info" title="Hint" description={exercise.rule} />
          ) : null}
        </ListeningExercise>
      ) : exercise.kind === "listen" || exercise.kind === "note" ? (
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
                  size="choice"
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
        <Card
          spacing="none"
          className={
            !review && nodeKind === "grammar"
              ? "overflow-hidden p-0 md:p-0"
              : undefined
          }
        >
          {!review && nodeKind === "grammar" ? (
            <div className="mb-4 border-b border-border px-5 py-4">
              <div className="mb-1 flex items-center justify-between gap-3">
                <Muted as="p" className="mb-0">
                  Translate into Spanish.
                </Muted>
                {exercise.conceptIds && exercise.conceptIds.length > 0 ? (
                  <Button
                    variant="muted"
                    size="xs"
                    className="shrink-0"
                    aria-expanded={showConcepts}
                    onClick={function () {
                      setShowConcepts(!showConcepts)
                    }}
                  >
                    {showConcepts ? "Hide concept" : "See concept"}
                  </Button>
                ) : null}
              </div>
              <Headline level={2} className="mb-0 text-2xl">
                {exercise.prompt}
              </Headline>
              {showConcepts && exercise.conceptIds && exercise.conceptIds.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-2" aria-label="Concepts in this drill">
                  {exercise.conceptIds.map(function (id) {
                    const concept = getConcept(id)
                    if (!concept) return null
                    return (
                      <li key={id}>
                        <Link
                          href={"/concepts/" + concept.id}
                          className="inline-flex min-h-8 items-center rounded-full border border-border bg-card px-2.5 text-sm font-medium text-foreground hover:bg-[hsl(var(--surface-hover))]"
                        >
                          {concept.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              ) : null}
            </div>
          ) : (
            <>
              <Muted as="p" className="mb-2">
                {review
                  ? "Translate. No hints unless you ask."
                  : exercise.kind === "talk"
                    ? "Write at least two sentences in Spanish. Use the form the prompt names, and invent your own reply."
                    : exercise.kind === "dictation"
                      ? "Type what you hear."
                      : "Translate into Spanish."}
              </Muted>
              <Paragraph size="large" className="mb-4 font-medium text-foreground">
                {exercise.prompt}
              </Paragraph>
            </>
          )}
          <div className={!review && nodeKind === "grammar" ? "px-5 pb-4" : undefined}>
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
              aria-label="Your answer in Spanish"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
              disabled={grading}
            />
          ) : (
            <Input
              key={exercise.id}
              aria-label="Your answer in Spanish"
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
            {exercise.rule ? (
              <Button
                variant="outline"
                width="grow"
                disabled={grading}
                aria-expanded={hint}
                onClick={function () {
                  setHint(function (open) {
                    return !open
                  })
                }}
              >
                <ShortcutKey size="sm">H</ShortcutKey>
                Hint
              </Button>
            ) : null}
            <Button
              width="grow"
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
        <Muted as="p" className="mb-0 font-medium">
          {title}
        </Muted>
        <Muted as="span" className="tabular-nums">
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
      variant="muted"
      size="fullSm"
      className="mt-3"
      onClick={onBack}
    >
      <ShortcutKey size="sm">←</ShortcutKey>
      Back
    </Button>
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
      <OverviewLesson
        overview={exercise.overview}
        footer={exercise.rule}
        onNext={onNext}
        back={<StepBackButton onBack={onBack} />}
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
        if (isTextEntryTarget(event.target)) return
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
      variant="outline"
      className={className}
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
              highlight && mode === "expected" && "font-bold text-success"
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
  const parts = correct && !openTalk ? null : diffAnswer(answer || "", result.expected)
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
          {(openTalk || !correct) && result.expected ? (
            <div className="border-t border-border pt-4">
              <Overline className="mb-2">
                {openTalk ? "Your reply, corrected" : "Correction"}
              </Overline>
              {parts ? (
                <DiffText parts={parts.expected} mode="expected" />
              ) : (
                <Paragraph className="mb-0 text-lg text-foreground">
                  {result.expected}
                </Paragraph>
              )}
              {openTalk && result.english ? (
                <Muted as="p" className="mt-2 mb-0">
                  {result.english}
                </Muted>
              ) : null}
            </div>
          ) : null}
          {item.listening && item.listening.transcript === "after" ? (
            <ListeningFeedbackTranscript scene={item.listening.scene} />
          ) : null}
          {item.speak && !item.listening ? (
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
              title="Why"
              description={tip}
            />
          ) : null}
          {openTalk && result.mistakes && result.mistakes.length > 0 ? (
            <Alert
              variant="warning"
              title="Language mistakes"
              description={
                <ul className="mb-0 list-disc space-y-1 pl-5">
                  {result.mistakes.map(function (mistake) {
                    return <li key={mistake}>{mistake}</li>
                  })}
                </ul>
              }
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
