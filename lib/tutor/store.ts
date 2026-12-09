import { initialState } from "./progress"
import type { TutorState } from "./types"

const KEY = "spanish-tutor-v1"

export function loadState(): TutorState {
  if (typeof window === "undefined") return initialState()
  const raw = window.localStorage.getItem(KEY)
  if (!raw) return initialState()
  try {
    const parsed = JSON.parse(raw) as TutorState
    if (!parsed || parsed.version !== 1 || !parsed.mastery) return initialState()
    return parsed
  } catch {
    return initialState()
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
