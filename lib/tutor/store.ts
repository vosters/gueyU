import { initialState } from "./progress"
import type { TutorState } from "./types"

const KEY = "guey-tutor-v4"
const LEGACY_KEYS = [
  "spanish-tutor-v1",
  "guey-tutor-v1",
  "guey-tutor-v2",
  "guey-tutor-v3",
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

function migrateState(parsed: TutorState): TutorState | null {
  if (!parsed || !parsed.mastery) return null
  if (parsed.version === 4) return parsed
  if (parsed.version === 3) {
    return {
      ...parsed,
      version: 4,
      completedNodes: backfillOverview(parsed.completedNodes || []),
    }
  }
  return null
}

export function loadState(): TutorState {
  if (typeof window === "undefined") return initialState()
  const raw = window.localStorage.getItem(KEY)
  if (!raw) {
    for (let i = 0; i < LEGACY_KEYS.length; i++) {
      const legacyRaw = window.localStorage.getItem(LEGACY_KEYS[i])
      if (legacyRaw) {
        try {
          const legacy = JSON.parse(legacyRaw) as TutorState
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
    const parsed = JSON.parse(raw) as TutorState
    const migrated = migrateState(parsed)
    if (!migrated) {
      const fresh = initialState()
      saveState(fresh)
      return fresh
    }
    if (migrated !== parsed) saveState(migrated)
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
