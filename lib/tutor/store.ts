import { loadProgressFile, saveProgressFile } from "@/lib/actions/progress-actions"
import { initialState } from "./progress"
import { migrateState } from "./migrate"
import type { TutorState } from "./types"

const KEY = "guey-tutor-v8"
const SAVED_AT_KEY = "guey-tutor-saved-at"
const LEGACY_KEYS = [
  "spanish-tutor-v1",
  "guey-tutor-v1",
  "guey-tutor-v2",
  "guey-tutor-v3",
  "guey-tutor-v4",
  "guey-tutor-v5",
  "guey-tutor-v6",
  "guey-tutor-v7",
]

let persistQueue: Promise<void> = Promise.resolve()

function readLocalSavedAt(): string {
  return window.localStorage.getItem(SAVED_AT_KEY) || new Date(0).toISOString()
}

function writeLocal(state: TutorState, savedAt: string) {
  window.localStorage.setItem(KEY, JSON.stringify(state))
  window.localStorage.setItem(SAVED_AT_KEY, savedAt)
}

function persistFile(state: TutorState, savedAt: string) {
  persistQueue = persistQueue
    .then(async function () {
      const result = await saveProgressFile(state, savedAt)
      if (!result.ok) {
        console.error(result.error)
      }
    })
    .catch(function (error) {
      console.error("Could not save progress file", error)
    })
}

function readLocalState(): { state: TutorState; savedAt: string } | null {
  const raw = window.localStorage.getItem(KEY)
  if (!raw) {
    for (let i = 0; i < LEGACY_KEYS.length; i++) {
      const legacyRaw = window.localStorage.getItem(LEGACY_KEYS[i])
      if (!legacyRaw) continue
      try {
        const legacy = JSON.parse(legacyRaw) as Record<string, unknown>
        const migrated = migrateState(legacy)
        window.localStorage.removeItem(LEGACY_KEYS[i])
        if (migrated) {
          return { state: migrated, savedAt: readLocalSavedAt() }
        }
      } catch {
        window.localStorage.removeItem(LEGACY_KEYS[i])
      }
    }
    return null
  }

  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const migrated = migrateState(parsed)
    if (!migrated) return null
    return { state: migrated, savedAt: readLocalSavedAt() }
  } catch {
    return null
  }
}

export function loadState(): TutorState {
  if (typeof window === "undefined") return initialState()
  const local = readLocalState()
  if (!local) return initialState()
  writeLocal(local.state, local.savedAt)
  return local.state
}

export async function hydrateState(): Promise<TutorState> {
  const local = readLocalState()
  let remote: { state: TutorState; savedAt: string } | null = null
  try {
    remote = await Promise.race([
      loadProgressFile(),
      new Promise<null>(function (resolve) {
        window.setTimeout(function () {
          resolve(null)
        }, 4000)
      }),
    ])
  } catch (error) {
    console.error("Could not load progress file", error)
  }

  if (!local && !remote) {
    const fresh = initialState()
    saveState(fresh)
    return fresh
  }

  if (remote && local) {
    const remoteScore = progressWeight(remote.state)
    const localScore = progressWeight(local.state)
    if (remoteScore > localScore || (remoteScore === localScore && remote.savedAt >= local.savedAt)) {
      writeLocal(remote.state, remote.savedAt)
      return remote.state
    }
  } else if (remote) {
    writeLocal(remote.state, remote.savedAt)
    return remote.state
  }

  const winner = local as { state: TutorState; savedAt: string }
  const savedAt =
    winner.savedAt === new Date(0).toISOString()
      ? new Date().toISOString()
      : winner.savedAt
  writeLocal(winner.state, savedAt)
  persistFile(winner.state, savedAt)
  return winner.state
}

function progressWeight(state: TutorState): number {
  return (
    (state.completedNodes ? state.completedNodes.length : 0) * 10000 +
    (state.attempts ? state.attempts.length : 0) * 10 +
    (state.sessions ? state.sessions.length : 0) +
    (state.extraBank ? state.extraBank.length : 0)
  )
}

export function saveState(state: TutorState) {
  const savedAt = new Date().toISOString()
  writeLocal(state, savedAt)
  persistFile(state, savedAt)
}

export function resetState(): TutorState {
  const fresh = initialState()
  saveState(fresh)
  return fresh
}
