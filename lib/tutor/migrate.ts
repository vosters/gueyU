import { migrateConceptMastery } from "./progress"
import type { TutorState } from "./types"

function backfillOverview(completedNodes: string[]): string[] {
  const next = new Set<string>(completedNodes)
  for (let i = 0; i < completedNodes.length; i++) {
    const id = completedNodes[i]
    const parts = id.split(":")
    if (parts.length !== 2 || parts[1] === "overview") continue
    next.add(parts[0] + ":overview")
  }
  return Array.from(next)
}

export function migrateState(parsed: Record<string, unknown>): TutorState | null {
  if (!parsed || typeof parsed !== "object" || !parsed.mastery) return null

  let version = typeof parsed.version === "number" ? parsed.version : 0
  let completedNodes = Array.isArray(parsed.completedNodes)
    ? (parsed.completedNodes as string[])
    : []
  const extraBank = Array.isArray(parsed.extraBank) ? parsed.extraBank : []

  if (version === 3) {
    completedNodes = backfillOverview(completedNodes)
    version = 4
  }
  if (version === 4) {
    version = 5
  }
  if (version !== 5 && version !== 6) return null

  const restored = {
    ...(parsed as unknown as TutorState),
    version: 6 as const,
    completedNodes,
    extraBank: extraBank as TutorState["extraBank"],
  }
  if (version === 6 && restored.conceptMastery) return restored
  return migrateConceptMastery(restored)
}
