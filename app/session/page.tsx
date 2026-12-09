"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { SessionPlayer } from "@/components/tutor/SessionPlayer"
import { Shell } from "@/components/tutor/Shell"
import type { NodeKind } from "@/lib/tutor/types"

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

  return <SessionPlayer mode={mode} lessonNumber={lessonNumber} nodeKind={nodeKind} />
}

export default function SessionPage() {
  return (
    <Suspense
      fallback={
        <Shell>
          <p className="text-sm opacity-70">Loading the lesson…</p>
        </Shell>
      }
    >
      <SessionRoute />
    </Suspense>
  )
}
