import { initialState, migrateConceptMastery } from "./progress"
import type { TutorState } from "./types"

const KEY = "guey-tutor-v6"
const LEGACY_KEYS = [
  "spanish-tutor-v1",
  "guey-tutor-v1",
  "guey-tutor-v2",
  "guey-tutor-v3",
  "guey-tutor-v4",
  "guey-tutor-v5",
]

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

function migrateState(parsed: Record<string, unknown>): TutorState | null {
  if (!parsed || typeof parsed !== "object" || !parsed.mastery) return null

  let version = typeof parsed.version === "number" ? parsed.version : 0
  let completedNodes = Array.isArray(parsed.completedNodes)
    ? (parsed.completedNodes as string[])
    : []
  let extraBank = Array.isArray(parsed.extraBank) ? parsed.extraBank : []

  if (version === 3) {
    completedNodes = backfillOverview(completedNodes)
    version = 4
  }
  if (version === 4) {
    version = 5
    if (!Array.isArray(extraBank)) extraBank = []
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

export function loadState(): TutorState {
  if (typeof window === "undefined") return initialState()
  const raw = window.localStorage.getItem(KEY)
  if (!raw) {
    for (let i = 0; i < LEGACY_KEYS.length; i++) {
      const legacyRaw = window.localStorage.getItem(LEGACY_KEYS[i])
      if (legacyRaw) {
        try {
          const legacy = JSON.parse(legacyRaw) as Record<string, unknown>
          const migrated = migrateState(legacy)
          if (migrated) {
            saveState(migrated)
            window.localStorage.removeItem(LEGACY_KEYS[i])
            return migrated
          }
        } catch {
          // fall through to wipe legacy key
        }
        window.localStorage.removeItem(LEGACY_KEYS[i])
      }
    }
    const fresh = initialState()
    saveState(fresh)
    return fresh
  }
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const migrated = migrateState(parsed)
    if (!migrated) {
      const fresh = initialState()
      saveState(fresh)
      return fresh
    }
    saveState(migrated)
    return migrated
  } catch {
    const fresh = initialState()
    saveState(fresh)
    return fresh
  }
}

export function saveState(state: TutorState) {
  window.localStorage.setItem(KEY, JSON.stringify(state))
}

export function resetState(): TutorState {
  const fresh = initialState()
  saveState(fresh)
  return fresh
}
