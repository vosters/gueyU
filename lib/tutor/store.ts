import { initialState } from "./progress"
import type { TutorState } from "./types"

const KEY = "guey-tutor-v3"
const LEGACY_KEYS = ["spanish-tutor-v1", "guey-tutor-v1", "guey-tutor-v2"]

export function loadState(): TutorState {
  if (typeof window === "undefined") return initialState()
  const raw = window.localStorage.getItem(KEY)
  if (!raw) {
    for (let i = 0; i < LEGACY_KEYS.length; i++) {
      window.localStorage.removeItem(LEGACY_KEYS[i])
    }
    const fresh = initialState()
    saveState(fresh)
    return fresh
  }
  try {
    const parsed = JSON.parse(raw) as TutorState
    if (!parsed || parsed.version !== 3 || !parsed.mastery) {
      const fresh = initialState()
      saveState(fresh)
      return fresh
    }
    return parsed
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
