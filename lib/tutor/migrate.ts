import { migrateConceptMastery } from "./progress"
import type { AttemptRecord, TutorState } from "./types"

/** Lesson numbers before they were aligned with path order. */
const PREVIOUS_PATH_ORDER = [
  75, 76, 77, 78,
  46, 54, 47, 49, 45, 48, 43, 44, 50, 51, 52, 53, 55,
  25,
  6, 1, 2, 3, 4, 5, 7,
  8, 9, 10, 11, 12, 13, 14,
  15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28,
  29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42,
  56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67,
  68, 69, 70, 71, 72, 73, 74,
]

function remapLessonNumber(oldNumber: number): number {
  const index = PREVIOUS_PATH_ORDER.indexOf(oldNumber)
  return index === -1 ? oldNumber : index + 1
}

function remapNodeId(id: string): string {
  const parts = id.split(":")
  if (parts.length !== 2) return id
  const lessonNumber = Number(parts[0])
  if (!lessonNumber) return id
  return remapLessonNumber(lessonNumber) + ":" + parts[1]
}

function remapRecordKeys(record: Record<number, string> | Record<string, string> | undefined): Record<number, string> {
  const next: Record<number, string> = {}
  if (!record) return next
  const keys = Object.keys(record)
  for (let i = 0; i < keys.length; i++) {
    const oldNumber = Number(keys[i])
    if (!oldNumber) continue
    next[remapLessonNumber(oldNumber)] = record[keys[i] as keyof typeof record] as string
  }
  return next
}

function remapCountKeys(record: Record<number, number> | Record<string, number> | undefined): Record<number, number> {
  const next: Record<number, number> = {}
  if (!record) return next
  const keys = Object.keys(record)
  for (let i = 0; i < keys.length; i++) {
    const oldNumber = Number(keys[i])
    if (!oldNumber) continue
    next[remapLessonNumber(oldNumber)] = record[keys[i] as keyof typeof record] as number
  }
  return next
}

function remapAttempt(attempt: AttemptRecord): AttemptRecord {
  if (!attempt.lessonNumber) return attempt
  const oldNumber = attempt.lessonNumber
  const prefix = oldNumber + "-"
  return {
    ...attempt,
    lessonNumber: remapLessonNumber(oldNumber),
    exerciseId: attempt.exerciseId.indexOf(prefix) === 0
      ? remapLessonNumber(oldNumber) + "-" + attempt.exerciseId.slice(prefix.length)
      : attempt.exerciseId,
  }
}

function remapPathLessonNumbers(state: TutorState): TutorState {
  return {
    ...state,
    version: 8,
    completedNodes: (state.completedNodes || []).map(remapNodeId),
    attempts: (state.attempts || []).map(remapAttempt),
    sessions: (state.sessions || []).map(function (session) {
      return { ...session, nodeId: remapNodeId(session.nodeId) }
    }),
    accomplished: remapRecordKeys(state.accomplished),
    weakRecaps: remapCountKeys(state.weakRecaps),
    unlockedThrough: remapLessonNumber(state.unlockedThrough || 1),
  }
}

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

function withPlacement(state: TutorState): TutorState {
  return {
    ...state,
    version: 8,
    placement: state.placement && state.placement.results
      ? state.placement
      : { results: {} },
  }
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
  if (version !== 5 && version !== 6 && version !== 7 && version !== 8) return null

  const restored = {
    ...(parsed as unknown as TutorState),
    version: (version === 8 ? 8 : version === 7 ? 7 : 6) as 6 | 7 | 8,
    completedNodes,
    extraBank: extraBank as TutorState["extraBank"],
    placement:
      parsed.placement && typeof parsed.placement === "object"
        ? (parsed.placement as TutorState["placement"])
        : { results: {} },
  }

  let next: TutorState
  if ((version === 6 || version === 7 || version === 8) && restored.conceptMastery) {
    next = withPlacement(restored as TutorState)
  } else {
    next = withPlacement(migrateConceptMastery(restored as unknown as TutorState))
  }

  if (version !== 8) return remapPathLessonNumbers(next)
  return next
}
