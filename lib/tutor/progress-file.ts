import { mkdir, readFile, rename, writeFile } from "fs/promises"
import path from "path"
import { migrateState } from "./migrate"
import type { TutorState } from "./types"

export const PROGRESS_FILE = path.join(process.cwd(), "data", "progress.json")

export interface ProgressFile {
  savedAt: string
  state: TutorState
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value)
}

export async function readProgressFile(): Promise<ProgressFile | null> {
  try {
    const raw = await readFile(PROGRESS_FILE, "utf8")
    const parsed = JSON.parse(raw) as unknown
    if (!isRecord(parsed)) return null

    const wrappedState = isRecord(parsed.state) ? parsed.state : parsed
    const state = migrateState(wrappedState)
    if (!state) return null

    const savedAt =
      typeof parsed.savedAt === "string" && parsed.savedAt
        ? parsed.savedAt
        : new Date(0).toISOString()
    return { savedAt, state }
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code?: string }).code)
        : ""
    if (code === "ENOENT") return null
    console.error("Could not read progress file", error)
    return null
  }
}

export async function writeProgressFile(
  state: TutorState,
  savedAt = new Date().toISOString()
): Promise<ProgressFile> {
  const migrated = migrateState(state as unknown as Record<string, unknown>)
  if (!migrated) {
    throw new Error("Progress state is not valid")
  }

  const payload: ProgressFile = { savedAt, state: migrated }
  const dir = path.dirname(PROGRESS_FILE)
  const temp = PROGRESS_FILE + ".tmp"
  await mkdir(dir, { recursive: true })
  await writeFile(temp, JSON.stringify(payload, null, 2) + "\n", "utf8")
  await rename(temp, PROGRESS_FILE)
  return payload
}
