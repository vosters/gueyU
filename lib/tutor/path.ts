import { LESSONS, getLessonMeta } from "./curriculum"
import { lessonConceptIds } from "./concept-mastery"
import type { TutorState } from "./types"

/** Lesson numbers follow the teaching path. */
export const PATH_ORDER: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
  51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
  61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
  71, 72, 73, 74, 75, 76, 77, 78,
]

export const PATH_GROUPS: Array<{ id: string; label: string; lessons: number[] }> = [
  { id: "starter", label: "Getting started", lessons: [1, 2, 3, 4] },
  { id: "everyday", label: "Everyday words", lessons: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17] },
  { id: "gap", label: "Por and para", lessons: [18] },
  { id: "situations", label: "Life situations", lessons: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45] },
  { id: "conversation", label: "Opinions and conversation", lessons: [46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59] },
  { id: "idioms", label: "Idioms and set phrases", lessons: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78] },
]

export type PathLessonStatus =
  | "not_started"
  | "in_progress"
  | "accomplished"
  | "tested_out"
  | "needs_practice"
  | "recommended"

function startedLesson(state: TutorState, lessonNumber: number): boolean {
  return state.completedNodes.some(function (id) {
    return id.indexOf(lessonNumber + ":") === 0
  })
}

export function lessonIsTestedOut(state: TutorState, lessonNumber: number): boolean {
  if (state.accomplished[lessonNumber]) return false
  const ids = lessonConceptIds(lessonNumber)
  if (ids.length === 0) return false
  const results = state.placement && state.placement.results ? state.placement.results : {}
  for (let i = 0; i < ids.length; i++) {
    const result = results[ids[i]]
    const mastery = state.conceptMastery[ids[i]]
    if (result === "tested_out") continue
    if (mastery && mastery.status === "strong") continue
    return false
  }
  return true
}

export function lessonNeedsPractice(state: TutorState, lessonNumber: number): boolean {
  const ids = lessonConceptIds(lessonNumber)
  const results = state.placement && state.placement.results ? state.placement.results : {}
  for (let i = 0; i < ids.length; i++) {
    if (results[ids[i]] === "needs_practice") return true
    const mastery = state.conceptMastery[ids[i]]
    if (mastery && mastery.status === "weak") return true
  }
  return false
}

export function inProgressLesson(state: TutorState): number | null {
  for (let i = 0; i < PATH_ORDER.length; i++) {
    const number = PATH_ORDER[i]
    if (state.accomplished[number]) continue
    if (startedLesson(state, number)) return number
  }
  return null
}

export function recommendedLessonNumber(state: TutorState): number {
  const started = inProgressLesson(state)
  if (started) return started

  for (let i = 0; i < PATH_ORDER.length; i++) {
    const number = PATH_ORDER[i]
    if (state.accomplished[number]) continue
    if (lessonNeedsPractice(state, number) && !lessonIsTestedOut(state, number)) {
      return number
    }
  }

  for (let i = 0; i < PATH_ORDER.length; i++) {
    const number = PATH_ORDER[i]
    if (state.accomplished[number]) continue
    if (lessonIsTestedOut(state, number)) continue
    return number
  }
  return PATH_ORDER[PATH_ORDER.length - 1]
}

export function pathNeighbors(lessonNumber: number): {
  previous: number | null
  next: number | null
} {
  const index = PATH_ORDER.indexOf(lessonNumber)
  if (index === -1) return { previous: null, next: null }
  return {
    previous: index > 0 ? PATH_ORDER[index - 1] : null,
    next: index < PATH_ORDER.length - 1 ? PATH_ORDER[index + 1] : null,
  }
}

export function pathStatus(state: TutorState, lessonNumber: number): PathLessonStatus {
  if (state.accomplished[lessonNumber]) return "accomplished"
  if (recommendedLessonNumber(state) === lessonNumber) return "recommended"
  if (startedLesson(state, lessonNumber)) return "in_progress"
  if (lessonNeedsPractice(state, lessonNumber)) return "needs_practice"
  if (lessonIsTestedOut(state, lessonNumber)) return "tested_out"
  return "not_started"
}

export function pathLessonMeta(lessonNumber: number) {
  return getLessonMeta(lessonNumber)
}

export function assertPathCoversLessons() {
  const seen: Record<number, boolean> = {}
  for (let i = 0; i < PATH_ORDER.length; i++) seen[PATH_ORDER[i]] = true
  for (let i = 0; i < LESSONS.length; i++) {
    if (!seen[LESSONS[i].number]) {
      throw new Error("PATH_ORDER is missing lesson " + LESSONS[i].number)
    }
  }
}
