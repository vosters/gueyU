"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { SessionPlayer } from "@/components/tutor/SessionPlayer"
import { Shell } from "@/components/tutor/Shell"
import type { NodeKind } from "@/lib/tutor/types"
import { isConceptStatus } from "@/lib/tutor/review"
import { Muted } from "@/components/ui/typography"

const NODES: NodeKind[] = [
  "overview",
  "chunks_a",
  "chunks_b",
  "grammar",
  "listening",
  "conversation",
  "recap",
]

function SessionRoute() {
  const params = useSearchParams()
  const mode = params.get("mode") === "review" ? "review" : "lesson"
  const lessonNumber = Number(params.get("lesson") || "1")
  const requested = params.get("node") || "overview"
  const nodeKind =
    NODES.indexOf(requested as NodeKind) === -1
      ? "overview"
      : (requested as NodeKind)
  const concept = params.get("concept")
  const requestedStatus = params.get("status")
  const status = isConceptStatus(requestedStatus) ? requestedStatus : null

  return (
    <SessionPlayer
      mode={mode}
      lessonNumber={lessonNumber}
      nodeKind={nodeKind}
      concept={concept}
      status={status}
    />
  )
}

export default function SessionPage() {
  return (
    <Suspense
      fallback={
        <Shell>
          <Muted as="p">Loading the lesson…</Muted>
        </Shell>
      }
    >
      <SessionRoute />
    </Suspense>
  )
}
