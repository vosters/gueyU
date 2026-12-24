"use client"

import Link from "next/link"
import { Check as CheckIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Shell } from "./Shell"
import { isInteractiveTarget } from "./keyboard"
import { useTutor } from "./useTutor"
import { getLessonMeta, NODE_LABELS } from "@/lib/tutor/curriculum"
import { pathNeighbors } from "@/lib/tutor/path"
import { reviewConceptCount } from "@/lib/tutor/review"
import { TodaysMastery } from "./TodaysMastery"
import {
  accomplishedCount,
  currentLessonNumber,
  displayStatus,
  lessonChecklist,
  lessonProductionScore,
  mexicoCityDay,
  minutesOnDay,
  nextLessonNode,
  streak,
} from "@/lib/tutor/progress"
import {
  Card,
  EnterActionLabel,
  LinkCard,
  ProgressBar,
  StatCard,
} from "@/components/atoms"
import { Button } from "@/components/ui/button"
import {
  Headline,
  Muted,
  Paragraph,
} from "@/components/ui/typography"

const STATUS_LABEL: Record<string, string> = {
  not_started: "Not started",
  introduced: "Introduced",
  in_progress: "In progress",
  practiced_earlier: "Practiced earlier",
  accomplished: "Accomplished",
}

export function TutorHome() {
  const router = useRouter()
  const { state } = useTutor()
  const next = state ? nextLessonNode(state) : null
  const placementPending = Boolean(state && (!state.placement || !state.placement.completedAt))
  const continueHref = placementPending
    ? "/placement"
    : next
      ? "/session?lesson=" + next.lessonNumber + "&node=" + next.kind
      : null

  useEffect(
    function () {
      if (!continueHref) return
      const href = continueHref
      function onKeyDown(event: KeyboardEvent) {
        if (event.key !== "Enter" || event.repeat) return
        if (event.metaKey || event.ctrlKey || event.altKey) return
        if (isInteractiveTarget(event.target)) return
        event.preventDefault()
        router.push(href)
      }
      window.addEventListener("keydown", onKeyDown)
      return function () {
        window.removeEventListener("keydown", onKeyDown)
      }
    },
    [continueHref, router]
  )

  if (!state) {
    return (
      <Shell>
        <Muted>Loading your progress…</Muted>
      </Shell>
    )
  }

  const today = mexicoCityDay(new Date())
  const minutes = minutesOnDay(state, today)
  const due = reviewConceptCount(state)
  const lesson = getLessonMeta(currentLessonNumber(state))
  const status = displayStatus(state, lesson.number)
  const checks = lessonChecklist(state, lesson.number)
  const score = lessonProductionScore(state, lesson.number)
  const neighbors = pathNeighbors(lesson.number)
  const previous = neighbors.previous ? getLessonMeta(neighbors.previous) : null
  const following = neighbors.next ? getLessonMeta(neighbors.next) : null

  return (
    <Shell>
      <Muted as="p" className="mb-1">
        Michael · Mexico City
      </Muted>
      <Headline level={1} className="mt-1 mb-0">
        Today
      </Headline>
      <Paragraph size="small" className="mt-2 mb-0">
        Listening is the weak skill.{" "}
        {accomplishedCount(state)} themes accomplished in the app. The path
        follows frequency and what you still need to produce.
      </Paragraph>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <StatCard label="Streak" value={String(streak(state))} detail="days" />
        <StatCard label="Today" value={String(minutes)} detail="of 60 min" />
        <StatCard label="Due" value={String(due)} detail="to review" />
      </div>
      <ProgressBar
        className="mt-3"
        value={(minutes / 60) * 100}
        size="sm"
        variant="accent"
        aria-label="Minutes toward the daily target"
      />

      {placementPending ? (
        <Card
          className="mt-6"
          spacing="none"
          title="Placement check"
          titleLevel={2}
          description="A short production and listening check. Known material can be tested out. Misses assign only that concept."
        >
          <Muted as="p" className="mb-0">
            About 20 minutes. Recognition alone does not count.
          </Muted>
        </Card>
      ) : null}

      <Card
        className="mt-6"
        spacing="none"
        title={`${lesson.number}. ${lesson.theme}`}
        titleLevel={2}
        titleRight={STATUS_LABEL[status]}
        description={lesson.canDo}
      >
        {score !== null ? (
          <Muted as="p" className="mb-3">
            Production {Math.round(score * 100)}%
          </Muted>
        ) : null}
        <ul className="space-y-2">
          <Check done={checks.overview} label="Overview" />
          <Check done={checks.vocab} label="Vocabulary waves" />
          <Check done={checks.grammar} label="Grammar production" />
          <Check done={checks.listening} label="Listening attempted" />
          <Check done={checks.conversation} label="Conversation" />
        </ul>
      </Card>

      <div className="mt-5 flex flex-col gap-3">
        {continueHref ? (
          <Button asChild size="full">
            <Link href={continueHref}>
              <EnterActionLabel>
                {placementPending
                  ? "Continue · Placement"
                  : next
                    ? "Continue · " + NODE_LABELS[next.kind]
                    : "Continue"}
              </EnterActionLabel>
            </Link>
          </Button>
        ) : (
          <Muted as="p" className="text-center">
            This theme’s nodes are finished. Open the path for the result.
          </Muted>
        )}
        {due > 0 ? (
          <Button asChild variant="outline" size="full">
            <Link href="/session?mode=review">Review due · {due}</Link>
          </Button>
        ) : null}
      </div>

      <TodaysMastery state={state} />

      <Headline level={2} className="mt-8 mb-3 text-xl">
        On the path
      </Headline>
      <div className="space-y-3">
        {previous ? (
          <LinkCard
            href={"/curriculum#" + previous.number}
            title={`${previous.number}. ${previous.theme}`}
            description="Previous"
          />
        ) : null}
        <LinkCard
          href={"/curriculum#" + lesson.number}
          title={`${lesson.number}. ${lesson.theme}`}
          description="Now"
          className="border-primary/40"
        />
        {following ? (
          <LinkCard
            href={"/curriculum#" + following.number}
            title={`${following.number}. ${following.theme}`}
            description="Next"
          />
        ) : null}
      </div>
    </Shell>
  )
}

function Check({ done, label }: { done: boolean; label: string }) {
  return (
    <li className="flex items-center gap-2 text-sm">
      <span
        className={
          done
            ? "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
            : "inline-flex h-6 w-6 shrink-0 rounded-full border border-muted-foreground/50"
        }
        aria-hidden
      >
        {done ? <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} /> : null}
      </span>
      <span className={done ? "text-foreground" : "text-muted-foreground"}>
        {label}
      </span>
    </li>
  )
}
