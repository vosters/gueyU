"use client"

import Link from "next/link"
import { Shell } from "./Shell"
import { useTutor } from "./useTutor"
import { LESSONS, MODULE_LABELS, NODE_LABELS, NODE_ORDER } from "@/lib/tutor/curriculum"
import {
  canOpenLesson,
  canOpenNode,
  displayStatus,
  isNodeComplete,
  lessonProductionScore,
} from "@/lib/tutor/progress"
import { BackLink, Card } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import {
  Headline,
  Muted,
  Overline,
  Paragraph,
  Subtle,
} from "@/components/ui/typography"

const STATUS_LABEL: Record<string, string> = {
  not_started: "Not started",
  introduced: "Introduced",
  in_progress: "In progress",
  practiced_earlier: "Practiced earlier",
  accomplished: "Accomplished",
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
      <Paragraph size="small" className="mt-2">
        Forty-two themes. A theme is accomplished when its check passes, with a
        date.
      </Paragraph>

      {[1, 2, 3].map(function (moduleNumber) {
        const moduleId = moduleNumber as 1 | 2 | 3
        const lessons = LESSONS.filter(function (lesson) {
          return lesson.module === moduleId
        })
        return (
          <section key={moduleId} className="mt-8">
            <Overline>{MODULE_LABELS[moduleId]}</Overline>
            <div className="mt-3 space-y-3">
              {lessons.map(function (lesson) {
                const status = displayStatus(state, lesson.number)
                const score = lessonProductionScore(state, lesson.number)
                const open = canOpenLesson(state, lesson.number)
                const when = state.accomplished[lesson.number]
                return (
                  <Card
                    id={String(lesson.number)}
                    key={lesson.number}
                    spacing="none"
                    title={`${lesson.number}. ${lesson.theme}`}
                    titleRight={STATUS_LABEL[status]}
                    description={lesson.canDo}
                  >
                    <Subtle as="p" className="mb-3">
                      {lesson.grammar}
                    </Subtle>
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
                    {open ? (
                      <div className="flex flex-wrap gap-2">
                        {NODE_ORDER.map(function (kind) {
                          const done = isNodeComplete(state, lesson.number, kind)
                          const allowed = canOpenNode(state, lesson.number, kind)
                          if (!allowed && !done) {
                            return (
                              <span
                                key={kind}
                                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                              >
                                {NODE_LABELS[kind]}
                              </span>
                            )
                          }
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
                    ) : (
                      <Muted as="p" className="mb-0 text-xs">
                        Locked until the current theme moves forward.
                      </Muted>
                    )}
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
