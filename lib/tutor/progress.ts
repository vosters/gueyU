import { BANK } from "./bank"
import { buildLessonNodes } from "./nodes"
import {
  introduceConcepts,
  introduceCompletedLessons,
  lessonConceptIds,
  recordConceptEvidence,
  seedConceptMastery,
} from "./concept-mastery"
import { getLessonMeta, LESSONS, NODE_ORDER } from "./curriculum"
import type {
  AttemptRecord,
  BankItem,
  Grade,
  LessonStatus,
  MasteryState,
  NodeKind,
  TutorState,
  Verdict,
} from "./types"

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
  const mastery = seedMastery(now)
  return {
    version: 6,
    completedNodes: [],
    attempts: [],
    sessions: [],
    mastery,
    conceptMastery: seedConceptMastery(mastery, [], now),
    extraBank: [],
    accomplished: {},
    weakRecaps: {},
    unlockedThrough: 1,
  }
}

export function allBankItems(state: TutorState): BankItem[] {
  const extra = state.extraBank || []
  if (extra.length === 0) return BANK
  return BANK.concat(extra)
}

function normalizeBankSpanish(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function hashPhrase(value: string): string {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash.toString(36)
}

function trimReviewPhrase(spanish: string): string {
  const cleaned = spanish.replace(/\s+/g, " ").trim()
  if (!cleaned) return ""
  const parts = cleaned.split(/(?<=[.!?…])\s+/)
  const first = parts[0] || cleaned
  if (first.length <= 140) return first
  return first.slice(0, 137).trim() + "…"
}

function findBankItemBySpanish(
  state: TutorState,
  spanish: string
): BankItem | undefined {
  const key = normalizeBankSpanish(spanish)
  if (!key) return undefined
  const items = allBankItems(state)
  for (let i = 0; i < items.length; i++) {
    if (normalizeBankSpanish(items[i].spanish) === key) return items[i]
  }
  return undefined
}

/**
 * Queue a short corrected talk phrase for Review (SRS).
 * Dedupes against the curated bank + prior captures; due immediately.
 */
export function captureTalkCorrection(
  state: TutorState,
  input: {
    spanish: string
    english: string
    rule?: string
    conceptIds?: string[]
  },
  now = new Date()
): { state: TutorState; captured: boolean; item?: BankItem } {
  const spanish = trimReviewPhrase(input.spanish)
  const english = input.english.replace(/\s+/g, " ").trim()
  if (spanish.length < 8 || english.length < 3) {
    return { state, captured: false }
  }

  const existing = findBankItemBySpanish(state, spanish)
  if (existing) {
    const mastery = { ...state.mastery }
    const current = mastery[existing.id] || {
      level: 2 as const,
      intervalIndex: 0,
      nextReviewAt: now.toISOString(),
    }
    mastery[existing.id] = {
      ...current,
      intervalIndex: 0,
      nextReviewAt: now.toISOString(),
    }
    return {
      state: { ...state, mastery },
      captured: true,
      item: existing,
    }
  }

  const item: BankItem = {
    id: "talk-" + hashPhrase(normalizeBankSpanish(spanish)),
    english,
    spanish,
    level: 2,
    rule: input.rule,
    conceptIds: input.conceptIds || [],
  }
  const mastery = { ...state.mastery }
  mastery[item.id] = {
    level: 2,
    intervalIndex: 0,
    nextReviewAt: now.toISOString(),
  }
  return {
    state: {
      ...state,
      extraBank: (state.extraBank || []).concat([item]),
      mastery,
    },
    captured: true,
    item,
  }
}

/** After a talk miss/partial, save a review card from the correction when possible. */
export function maybeCaptureTalkGrade(
  state: TutorState,
  result: Grade,
  fallbackRule?: string,
  now = new Date(),
  conceptIds?: string[]
): { state: TutorState; grade: Grade; bankId?: string } {
  if (result.verdict !== "partial" && result.verdict !== "incorrect") {
    return { state, grade: result }
  }
  const spanish = (result.expected || "").trim()
  const english = (result.english || "").trim()
  if (!spanish || !english) {
    return { state, grade: result }
  }
  const captured = captureTalkCorrection(
    state,
    {
      spanish,
      english,
      rule: fallbackRule || result.tip,
      conceptIds,
    },
    now
  )
  if (!captured.captured || !captured.item) {
    return { state, grade: result }
  }
  return {
    state: captured.state,
    grade: { ...result, queuedForReview: true },
    bankId: captured.item.id,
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
  return allBankItems(state)
    .filter(function (item) {
      const mastery = state.mastery[item.id]
      if (!mastery) return true
      return new Date(mastery.nextReviewAt).getTime() <= now.getTime()
    })
    .sort(function (a, b) {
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
  const index = NODE_ORDER.indexOf(kind)
  if (index <= 0) return true
  for (let i = 0; i < index; i++) {
    if (!isNodeComplete(state, lessonNumber, NODE_ORDER[i])) return false
  }
  return true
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
    overview: isNodeComplete(state, lessonNumber, "overview"),
    vocab: isNodeComplete(state, lessonNumber, "chunks_a") && isNodeComplete(state, lessonNumber, "chunks_b"),
    grammar: isNodeComplete(state, lessonNumber, "grammar"),
    listening: isNodeComplete(state, lessonNumber, "listening"),
    conversation: isNodeComplete(state, lessonNumber, "conversation"),
  }
}

export function checklistComplete(state: TutorState, lessonNumber: number): boolean {
  const list = lessonChecklist(state, lessonNumber)
  return (
    list.overview &&
    list.vocab &&
    list.grammar &&
    list.listening &&
    list.conversation
  )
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

  const conceptMastery = introduceConcepts(
    state.conceptMastery || {},
    lessonConceptIds(lessonNumber),
    now
  )

  return {
    ...state,
    completedNodes: completed,
    accomplished,
    weakRecaps,
    unlockedThrough,
    conceptMastery,
    sessions: state.sessions.concat([session]),
  }
}

export function recordAttempt(state: TutorState, attempt: AttemptRecord, now = new Date()): TutorState {
  const mastery = { ...state.mastery }
  if (attempt.bankId && mastery[attempt.bankId] && attempt.verdict !== "unanswered") {
    mastery[attempt.bankId] = scheduleMastery(mastery[attempt.bankId], attempt.verdict, now)
  }
  const conceptMastery = recordConceptEvidence(state.conceptMastery || {}, attempt, now)
  return {
    ...state,
    attempts: state.attempts.concat([attempt]),
    mastery,
    conceptMastery,
  }
}

/** Seed concept mastery from saved phrase mastery and completed lessons. */
export function migrateConceptMastery(state: TutorState, now = new Date()): TutorState {
  let conceptMastery = seedConceptMastery(state.mastery || {}, state.extraBank || [], now)
  conceptMastery = introduceCompletedLessons(conceptMastery, state.completedNodes || [], now)
  const lookup = attemptConceptLookup(state)
  const attempts = (state.attempts || []).map(function (attempt) {
    if (attempt.conceptIds && attempt.conceptIds.length > 0) return attempt
    const conceptIds = lookup[attempt.exerciseId] || (attempt.bankId ? lookup["bank:" + attempt.bankId] : undefined) || []
    return { ...attempt, conceptIds, exerciseKind: attempt.exerciseKind || inferKind(attempt.exerciseId, attempt.nodeKind) }
  })
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i]
    if (!attempt.conceptIds || attempt.conceptIds.length === 0) continue
    conceptMastery = recordConceptEvidence(conceptMastery, attempt, new Date(attempt.at || now))
  }
  return { ...state, version: 6, conceptMastery, attempts }
}

function inferKind(exerciseId: string, nodeKind: AttemptRecord["nodeKind"]): AttemptRecord["exerciseKind"] {
  if (nodeKind === "review") return "produce"
  if (exerciseId.indexOf("-hear-") !== -1 || exerciseId.indexOf("-open") !== -1 || exerciseId.indexOf("listen") !== -1) return "listen"
  if (exerciseId.indexOf("-rec-") !== -1) return "recognize"
  if (exerciseId.indexOf("-gist") !== -1 || exerciseId.indexOf("-detail") !== -1) return "choice"
  if (exerciseId.indexOf("-dict") !== -1) return "dictation"
  if (exerciseId.indexOf("-talk-") !== -1) return "talk"
  if (exerciseId.indexOf("-overview") !== -1 || exerciseId.indexOf("-g-rule") !== -1) return "note"
  return "produce"
}

function attemptConceptLookup(state: TutorState): Record<string, string[]> {
  const lookup: Record<string, string[]> = {}
  const bank = allBankItems(state)
  for (let i = 0; i < bank.length; i++) {
    const ids = bank[i].conceptIds || []
    lookup["bank:" + bank[i].id] = ids
    lookup["review-" + bank[i].id] = ids
  }
  for (let n = 1; n <= 42; n++) {
    const nodes = buildLessonNodes(n)
    for (let i = 0; i < nodes.length; i++) {
      const exercises = nodes[i].exercises
      for (let j = 0; j < exercises.length; j++) {
        lookup[exercises[j].id] = exercises[j].conceptIds || []
      }
    }
  }
  return lookup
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
