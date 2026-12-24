"use server"

import { readProgressFile, writeProgressFile } from "@/lib/tutor/progress-file"
import type { TutorState } from "@/lib/tutor/types"

export async function loadProgressFile() {
  return readProgressFile()
}

export async function saveProgressFile(state: TutorState, savedAt?: string) {
  try {
    return { ok: true as const, file: await writeProgressFile(state, savedAt) }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save progress"
    console.error("[progress-file]", message)
    return { ok: false as const, error: message }
  }
}
