"use client"

import Link from "next/link"
import { Shell } from "./Shell"
import { useTutor } from "./useTutor"
import { getLessonMeta, NODE_LABELS, NODE_ORDER } from "@/lib/tutor/curriculum"
import { PATH_GROUPS, pathStatus } from "@/lib/tutor/path"
import {
  isNodeComplete,
  lessonProductionScore,
} from "@/lib/tutor/progress"
import { BackLink, Card } from "@/components/atoms"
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
  tested_out: "Tested out",
  needs_practice: "Needs practice",
  recommended: "Recommended",
}

export function CurriculumMap() {
  const { state } = useTutor()
  if (!state) {
    return (
      <Shell>
        <Muted>Loading the path…</Muted>
      </Shell>
    )
  }

  return (
    <Shell>
      <BackLink href="/">Back to today</BackLink>
      <Headline level={1} className="mb-0">
        Path
      </Headline>
      <Paragraph className="mt-2">
        Lesson numbers follow this path. Getting started comes first, then
        everyday words, por and para, life situations, opinions and
        conversation, and idioms. You can open any lesson.
      </Paragraph>

      {!state.placement.completedAt ? (
        <Card
          className="mt-6"
          spacing="none"
          title="Placement check"
          titleLevel={2}
          description="Test out known high-frequency concepts before the path recommends a lesson."
        >
          <Button asChild size="sm">
            <Link href="/placement">Start placement</Link>
          </Button>
        </Card>
      ) : null}

      {PATH_GROUPS.map(function (group) {
        return (
          <section key={group.id} className="mt-8">
            <Headline level={2} className="mb-0 text-xl">
              {group.label}
            </Headline>
            <div className="mt-3 space-y-3">
              {group.lessons.map(function (lessonNumber) {
                const lesson = getLessonMeta(lessonNumber)
                const status = pathStatus(state, lesson.number)
                const score = lessonProductionScore(state, lesson.number)
                const when = state.accomplished[lesson.number]
                return (
                  <Card
                    id={String(lesson.number)}
                    key={lesson.number}
                    spacing="none"
                    title={`${lesson.number}. ${lesson.theme}`}
                    titleLevel={3}
                    titleRight={STATUS_LABEL[status]}
                    description={lesson.canDo}
                  >
                    <Muted as="p" className="mb-3">
                      {lesson.grammar}
                    </Muted>
                    {score !== null ? (
                      <Muted as="p" className="mb-2">
                        Production {Math.round(score * 100)}%
                      </Muted>
                    ) : null}
                    {when ? (
                      <Muted as="p" className="mb-3">
                        Accomplished{" "}
                        {new Date(when).toLocaleDateString("en-CA", {
                          timeZone: "America/Mexico_City",
                        })}
                      </Muted>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      {NODE_ORDER.map(function (kind) {
                        const done = isNodeComplete(state, lesson.number, kind)
                        return (
                          <Button
                            key={kind}
                            asChild
                            size="sm"
                            variant={done ? "default" : "outline"}
                          >
                            <Link
                              href={
                                "/session?lesson=" +
                                lesson.number +
                                "&node=" +
                                kind
                              }
                            >
                              {NODE_LABELS[kind]}
                            </Link>
                          </Button>
                        )
                      })}
                    </div>
                  </Card>
                )
              })}
            </div>
          </section>
        )
      })}
    </Shell>
  )
}
