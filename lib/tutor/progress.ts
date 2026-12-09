import { BANK } from "./bank"
import { getLessonMeta, LESSONS, NODE_ORDER } from "./curriculum"
import type { AttemptRecord, LessonStatus, MasteryState, NodeKind, TutorState, Verdict } from "./types"

const LADDER = [0, 1, 3, 7, 14, 30]
const DAY = 24 * 60 * 60 * 1000

export function mexicoCityDay(date: Date): string {
  return date.toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" })
}

function addDays(from: Date, days: number): string {
  return new Date(from.getTime() + days * DAY).toISOString()
}

export function seedMastery(now = new Date()): Record<string, MasteryState> {
  const mastery: Record<string, MasteryState> = {}
  for (let i = 0; i < BANK.length; i++) {
    const item = BANK[i]
    mastery[item.id] = {
      level: item.level,
      intervalIndex: Math.min(3, Math.max(1, item.level)),
      // Fresh installs start with an empty review queue until items are practiced.
      nextReviewAt: addDays(now, 30),
    }
  }
  return mastery
}

export function initialState(now = new Date()): TutorState {
  return {
    version: 3,
    completedNodes: [],
    attempts: [],
    sessions: [],
    mastery: seedMastery(now),
    accomplished: {},
    weakRecaps: {},
    unlockedThrough: 1,
  }
}

export function scheduleMastery(
  current: MasteryState,
  verdict: Verdict,
  now = new Date()
): MasteryState {
  let intervalIndex = current.intervalIndex
  let level = current.level
  if (verdict === "incorrect") {
    intervalIndex = Math.max(0, intervalIndex - 1)
    level = Math.max(1, level - 1) as MasteryState["level"]
  } else if (verdict === "partial") {
    intervalIndex = Math.max(0, intervalIndex - 1)
  } else if (verdict === "correct") {
    const delayed = current.intervalIndex >= 1 && new Date(current.nextReviewAt).getTime() <= now.getTime()
    intervalIndex = Math.min(LADDER.length - 1, intervalIndex + 1)
    if (delayed && level < 4) {
      level = (level + 1) as MasteryState["level"]
    }
  }
  const days = LADDER[intervalIndex]
  return {
    level,
    intervalIndex,
    nextReviewAt: days === 0 ? now.toISOString() : addDays(now, days),
  }
}

export function dueBankItems(state: TutorState, now = new Date()) {
  return BANK.filter(function (item) {
    const mastery = state.mastery[item.id]
    if (!mastery) return true
    return new Date(mastery.nextReviewAt).getTime() <= now.getTime()
  }).sort(function (a, b) {
    const left = state.mastery[a.id] ? state.mastery[a.id].level : 1
    const right = state.mastery[b.id] ? state.mastery[b.id].level : 1
    return left - right
  })
}

export function nodeId(lessonNumber: number, kind: NodeKind): string {
  return lessonNumber + ":" + kind
}

export function isNodeComplete(state: TutorState, lessonNumber: number, kind: NodeKind): boolean {
  return state.completedNodes.indexOf(nodeId(lessonNumber, kind)) !== -1
}

export function lessonIsComplete(state: TutorState, lessonNumber: number): boolean {
  if (state.accomplished[lessonNumber]) return true
  for (let i = 0; i < NODE_ORDER.length; i++) {
    if (!isNodeComplete(state, lessonNumber, NODE_ORDER[i])) return false
  }
  return true
}

/** Earliest lesson that still has unfinished nodes (or isn’t marked accomplished). */
export function currentLessonNumber(state: TutorState): number {
  for (let number = 1; number <= 42; number++) {
    if (!lessonIsComplete(state, number)) return number
  }
  return 42
}

export function canOpenLesson(state: TutorState, lessonNumber: number): boolean {
  return lessonNumber <= state.unlockedThrough
}

export function canOpenNode(state: TutorState, lessonNumber: number, kind: NodeKind): boolean {
  if (!canOpenLesson(state, lessonNumber)) return false
  if (kind === "chunks_a") return true
  if (kind === "chunks_b" || kind === "grammar") {
    return isNodeComplete(state, lessonNumber, "chunks_a") && (kind === "chunks_b" || isNodeComplete(state, lessonNumber, "chunks_b"))
  }
  if (kind === "listening") {
    return isNodeComplete(state, lessonNumber, "chunks_a") && isNodeComplete(state, lessonNumber, "chunks_b")
  }
  if (kind === "conversation") {
    return isNodeComplete(state, lessonNumber, "grammar")
  }
  return isNodeComplete(state, lessonNumber, "conversation")
}

export function nextLessonNode(state: TutorState): { lessonNumber: number; kind: NodeKind } | null {
  const lessonNumber = currentLessonNumber(state)
  for (let i = 0; i < NODE_ORDER.length; i++) {
    const kind = NODE_ORDER[i]
    if (!isNodeComplete(state, lessonNumber, kind)) {
      return { lessonNumber, kind }
    }
  }
  return null
}

export function lessonProductionScore(state: TutorState, lessonNumber: number): number | null {
  const graded = state.attempts.filter(function (attempt) {
    return (
      attempt.lessonNumber === lessonNumber &&
      attempt.countsTowardScore !== false &&
      attempt.nodeKind !== "review" &&
      attempt.verdict !== "unanswered"
    )
  })
  if (graded.length === 0) return null
  const total = graded.reduce(function (sum, attempt) {
    return sum + attempt.score
  }, 0)
  return total / graded.length
}

export function lessonChecklist(state: TutorState, lessonNumber: number) {
  return {
    vocab: isNodeComplete(state, lessonNumber, "chunks_a") && isNodeComplete(state, lessonNumber, "chunks_b"),
    grammar: isNodeComplete(state, lessonNumber, "grammar"),
    listening: isNodeComplete(state, lessonNumber, "listening"),
    conversation: isNodeComplete(state, lessonNumber, "conversation"),
  }
}

export function checklistComplete(state: TutorState, lessonNumber: number): boolean {
  const list = lessonChecklist(state, lessonNumber)
  return list.vocab && list.grammar && list.listening && list.conversation
}

export function displayStatus(state: TutorState, lessonNumber: number): LessonStatus {
  if (state.accomplished[lessonNumber] || lessonIsComplete(state, lessonNumber)) {
    return "accomplished"
  }
  const started = state.completedNodes.some(function (id) {
    return id.indexOf(lessonNumber + ":") === 0
  })
  if (started) return "in_progress"
  return "not_started"
}

function nextUnlockTarget(fromLesson: number): number {
  return Math.min(42, fromLesson + 1)
}

export function completeNode(state: TutorState, id: string, minutes: number, now = new Date()): TutorState {
  const parts = id.split(":")
  const lessonNumber = Number(parts[0])
  const session = {
    id: now.toISOString() + "-" + id,
    endedAt: now.toISOString(),
    minutes,
    nodeId: id,
  }
  if (!lessonNumber) {
    return { ...state, sessions: state.sessions.concat([session]) }
  }
  const completed = state.completedNodes.indexOf(id) === -1 ? state.completedNodes.concat([id]) : state.completedNodes.slice()
  const kind = parts[1] as NodeKind
  const accomplished = { ...state.accomplished }
  const weakRecaps = { ...state.weakRecaps }
  let unlockedThrough = state.unlockedThrough

  if (kind === "recap") {
    const draft = { ...state, completedNodes: completed }
    const score = lessonProductionScore(draft, lessonNumber)
    const passed = checklistComplete(draft, lessonNumber) && score !== null && score >= 0.7
    if (passed) {
      accomplished[lessonNumber] = now.toISOString()
      unlockedThrough = Math.max(unlockedThrough, nextUnlockTarget(lessonNumber))
    } else {
      weakRecaps[lessonNumber] = (weakRecaps[lessonNumber] || 0) + 1
      if (weakRecaps[lessonNumber] >= 2) {
        unlockedThrough = Math.max(unlockedThrough, nextUnlockTarget(lessonNumber))
      }
    }
  }

  return {
    ...state,
    completedNodes: completed,
    accomplished,
    weakRecaps,
    unlockedThrough,
    sessions: state.sessions.concat([session]),
  }
}

export function recordAttempt(state: TutorState, attempt: AttemptRecord, now = new Date()): TutorState {
  const mastery = { ...state.mastery }
  if (attempt.bankId && mastery[attempt.bankId] && attempt.verdict !== "unanswered") {
    mastery[attempt.bankId] = scheduleMastery(mastery[attempt.bankId], attempt.verdict, now)
  }
  return {
    ...state,
    attempts: state.attempts.concat([attempt]),
    mastery,
  }
}

export function minutesOnDay(state: TutorState, day: string): number {
  return state.sessions.reduce(function (sum, session) {
    const key = mexicoCityDay(new Date(session.endedAt))
    return key === day ? sum + session.minutes : sum
  }, 0)
}

export function totalMinutes(state: TutorState): number {
  return state.sessions.reduce(function (sum, session) {
    return sum + session.minutes
  }, 0)
}

export function streak(state: TutorState, now = new Date()): number {
  const days: string[] = []
  for (let i = 0; i < state.sessions.length; i++) {
    const key = mexicoCityDay(new Date(state.sessions[i].endedAt))
    if (days.indexOf(key) === -1) days.push(key)
  }
  if (days.length === 0) return 0
  days.sort()
  const today = mexicoCityDay(now)
  const yesterday = mexicoCityDay(new Date(now.getTime() - DAY))
  const last = days[days.length - 1]
  if (last !== today && last !== yesterday) return 0
  let count = 1
  for (let i = days.length - 1; i > 0; i--) {
    const current = new Date(days[i] + "T12:00:00-06:00")
    const previous = new Date(days[i - 1] + "T12:00:00-06:00")
    const gap = Math.round((current.getTime() - previous.getTime()) / DAY)
    if (gap === 1) count += 1
    else break
  }
  return count
}

export function accomplishedCount(state: TutorState): number {
  return LESSONS.filter(function (lesson) {
    return Boolean(state.accomplished[lesson.number])
  }).length
}

export function recentMisses(state: TutorState, limit: number): AttemptRecord[] {
  const misses = state.attempts.filter(function (attempt) {
    return attempt.verdict === "incorrect" || attempt.verdict === "partial"
  })
  return misses.slice(Math.max(0, misses.length - limit)).reverse()
}
