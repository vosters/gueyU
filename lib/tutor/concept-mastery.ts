import { BANK } from "./bank"
import { CONCEPTS, childConcepts, getConcept } from "./concepts"
import { LESSON_OVERVIEWS } from "./overviews"
import { LESSON_DEFS } from "./lesson-data"
import type {
  AttemptRecord,
  BankItem,
  ConceptMastery,
  ConceptStatus,
  ExerciseKind,
  MasteryState,
  TutorState,
  Verdict,
} from "./types"

export const CONCEPT_LADDER = [0, 1, 3, 7, 14, 30]
const DAY = 24 * 60 * 60 * 1000

export const CONCEPT_STATUS_ORDER: ConceptStatus[] = [
  "weak",
  "developing",
  "new",
  "practiced",
  "strong",
]

export const CONCEPT_STATUS_LABEL: Record<ConceptStatus, string> = {
  new: "New",
  weak: "Weak",
  developing: "Developing",
  practiced: "Practiced",
  strong: "Strong",
}

function dayKey(date: Date): string {
  return date.toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" })
}

function addDays(from: Date, days: number): string {
  return new Date(from.getTime() + days * DAY).toISOString()
}

function isProduction(kind: ExerciseKind | undefined): boolean {
  return kind === "produce" || kind === "dictation" || kind === "talk"
}

function isRecognition(kind: ExerciseKind | undefined): boolean {
  return kind === "recognize" || kind === "choice"
}

export function freshConcept(now = new Date()): ConceptMastery {
  return {
    status: "new",
    score: 0,
    intervalIndex: 0,
    nextReviewAt: now.toISOString(),
    attempts: 0,
    lapses: 0,
    productionDays: [],
    delayedSuccesses: 0,
  }
}

function seedFromBank(mastery: MasteryState): ConceptMastery {
  let status: ConceptStatus = "practiced"
  let score = 0.75
  if (mastery.level <= 1) {
    status = "weak"
    score = 0.3
  } else if (mastery.level === 2) {
    status = "developing"
    score = 0.55
  }
  return {
    status,
    score,
    intervalIndex: Math.min(CONCEPT_LADDER.length - 1, Math.max(0, mastery.intervalIndex)),
    nextReviewAt: mastery.nextReviewAt,
    attempts: 0,
    lapses: 0,
    productionDays: [],
    delayedSuccesses: 0,
    seeded: true,
  }
}

function weaker(a: ConceptMastery, b: ConceptMastery): ConceptMastery {
  const rank: Record<ConceptStatus, number> = {
    weak: 0,
    developing: 1,
    new: 2,
    practiced: 3,
    strong: 4,
  }
  if (rank[a.status] !== rank[b.status]) return rank[a.status] < rank[b.status] ? a : b
  return a.score <= b.score ? a : b
}

function bankItemsOf(state: Pick<TutorState, "extraBank">): BankItem[] {
  return BANK.concat(state.extraBank || [])
}

/** Starting estimate from the old phrase bank. Never Strong. */
export function seedConceptMastery(
  bankMastery: Record<string, MasteryState>,
  extraBank: BankItem[] = [],
  now = new Date()
): Record<string, ConceptMastery> {
  const concepts: Record<string, ConceptMastery> = {}
  const items = BANK.concat(extraBank || [])
  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    const mastery = bankMastery[item.id]
    if (!mastery) continue
    const ids = item.conceptIds || []
    for (let j = 0; j < ids.length; j++) {
      const id = ids[j]
      if (!getConcept(id)) continue
      const seeded = seedFromBank(mastery)
      seeded.lastExample = item.spanish
      const existing = concepts[id]
      concepts[id] = existing ? weaker(existing, seeded) : seeded
    }
  }
  return concepts
}

export function introduceConcepts(
  mastery: Record<string, ConceptMastery>,
  ids: string[],
  now = new Date()
): Record<string, ConceptMastery> {
  let next = mastery
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    if (!getConcept(id) || next[id]) continue
    if (next === mastery) next = { ...mastery }
    next[id] = freshConcept(now)
  }
  return next
}

export function lessonConceptIds(lessonNumber: number): string[] {
  const ids: string[] = []
  function add(id: string | undefined) {
    if (id && getConcept(id) && ids.indexOf(id) === -1) ids.push(id)
  }
  const words = LESSON_OVERVIEWS[lessonNumber] || []
  for (let i = 0; i < words.length; i++) {
    add(words[i].conceptId)
    const related = words[i].related || []
    for (let j = 0; j < related.length; j++) add(related[j].conceptId)
  }
  const def = LESSON_DEFS[lessonNumber]
  if (def) {
    const pairs = def.pairs.concat(def.grammar)
    for (let i = 0; i < pairs.length; i++) {
      const tagged = pairs[i].conceptIds || []
      for (let j = 0; j < tagged.length; j++) add(tagged[j])
    }
    for (let i = 0; i < def.talk.length; i++) {
      const tagged = def.talk[i].conceptIds || []
      for (let j = 0; j < tagged.length; j++) add(tagged[j])
    }
  }
  return ids
}

function outcomeOf(verdict: Verdict, hinted: boolean): number | null {
  if (verdict === "unanswered") return null
  if (hinted && verdict === "correct") return 0.5
  if (verdict === "correct") return 1
  if (verdict === "partial") return 0.5
  return 0
}

function deriveStatus(
  score: number,
  attempts: number,
  lastOutcome: number,
  productionDays: string[],
  delayedSuccesses: number
): ConceptStatus {
  if (attempts === 0) return "new"
  if (lastOutcome === 0 || score < 0.45) return "weak"
  if (score < 0.72) return "developing"
  if (delayedSuccesses >= 1 && productionDays.length >= 2 && score >= 0.78) return "strong"
  return "practiced"
}

/**
 * Update one concept from a graded attempt.
 * Production counts more than recognition. A hinted answer is partial.
 * The same concept cannot become Strong from repeats in one day.
 */
export function applyConceptEvidence(
  current: ConceptMastery | undefined,
  attempt: AttemptRecord,
  now = new Date()
): ConceptMastery {
  const base = current || freshConcept(now)
  const kind = attempt.exerciseKind
  if (kind === "listen" || kind === "note") {
    return current || freshConcept(now)
  }
  const outcome = outcomeOf(attempt.verdict, Boolean(attempt.hinted))
  if (outcome === null) return base

  const production = isProduction(kind)
  const recognition = isRecognition(kind) || (!production && kind !== undefined)
  const weight = production ? 0.55 : recognition ? 0.25 : 0.4
  const prior = base.attempts === 0 && !base.seeded ? outcome : base.score
  const score = Math.max(0, Math.min(1, prior * (1 - weight) + outcome * weight))

  const today = dayKey(now)
  const previousSeen = base.lastSeenAt ? new Date(base.lastSeenAt) : null
  const sameDay = previousSeen ? dayKey(previousSeen) === today : false
  const wasDue = new Date(base.nextReviewAt).getTime() <= now.getTime()
  const delayed =
    production &&
    outcome === 1 &&
    base.attempts > 0 &&
    previousSeen !== null &&
    !sameDay &&
    wasDue

  let intervalIndex = base.intervalIndex
  let nextReviewAt = base.nextReviewAt
  let lapses = base.lapses
  const productionDays = (base.productionDays || []).slice()
  let delayedSuccesses = base.delayedSuccesses || 0

  if (outcome === 0) {
    lapses += 1
    intervalIndex = Math.max(0, intervalIndex - 1)
    nextReviewAt = now.toISOString()
  } else if (outcome < 1) {
    intervalIndex = Math.max(0, intervalIndex - 1)
    nextReviewAt = now.toISOString()
  } else if (production) {
    if (productionDays.indexOf(today) === -1) productionDays.push(today)
    if (delayed) delayedSuccesses += 1
    if (!sameDay || base.attempts === 0) {
      if (wasDue || base.attempts === 0 || base.seeded) {
        intervalIndex = Math.min(CONCEPT_LADDER.length - 1, intervalIndex + 1)
      }
      const days = CONCEPT_LADDER[intervalIndex]
      nextReviewAt = days === 0 ? now.toISOString() : addDays(now, days)
    }
  } else if (recognition) {
    // Recognition can start the ladder, but it does not lengthen a later gap by itself.
    if (intervalIndex === 0 && (!sameDay || base.attempts === 0)) {
      intervalIndex = 1
      nextReviewAt = addDays(now, CONCEPT_LADDER[1])
    } else if (wasDue && !sameDay) {
      nextReviewAt = addDays(now, CONCEPT_LADDER[Math.max(1, intervalIndex)])
    }
  }

  const attempts = base.attempts + 1
  let status = deriveStatus(score, attempts, outcome, productionDays, delayedSuccesses)
  if (status === "strong" && !production && base.status !== "strong") {
    status = "practiced"
  }
  if (status === "strong" && sameDay && base.status !== "strong" && !delayed) {
    status = "practiced"
  }

  return {
    status,
    score: Math.round(score * 1000) / 1000,
    intervalIndex,
    nextReviewAt,
    lastSeenAt: now.toISOString(),
    attempts,
    lapses,
    productionDays,
    delayedSuccesses,
    lastExample: attempt.expected || base.lastExample,
    seeded: false,
  }
}

export function recordConceptEvidence(
  mastery: Record<string, ConceptMastery>,
  attempt: AttemptRecord,
  now = new Date()
): Record<string, ConceptMastery> {
  const ids = attempt.conceptIds || []
  if (ids.length === 0) return mastery
  if (attempt.verdict === "unanswered") return introduceConcepts(mastery, ids, now)
  const next = { ...mastery }
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    if (!getConcept(id)) continue
    next[id] = applyConceptEvidence(next[id], attempt, now)
  }
  return capVerbParents(next)
}

const TENSE_JOB = /-(infinitive|preterite|imperfect|future|conditional|gerund|participle|subjunctive|imperfect-subjunctive|commands|negative-command)$/

function tenseChildren(id: string) {
  return childConcepts(id).filter(function (child) {
    return TENSE_JOB.test(child.id) || child.id === "haya"
  })
}

function capVerbParents(mastery: Record<string, ConceptMastery>): Record<string, ConceptMastery> {
  const next = { ...mastery }
  const ids = Object.keys(next)
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    const parent = next[id]
    if (!parent || parent.status !== "strong") continue
    const children = tenseChildren(id)
    if (children.length === 0) continue
    for (let j = 0; j < children.length; j++) {
      const child = next[children[j].id]
      if (!child || (child.status !== "practiced" && child.status !== "strong")) {
        next[id] = { ...parent, status: "practiced" }
        break
      }
    }
  }
  return next
}

export function isConceptDue(mastery: ConceptMastery, now = new Date()): boolean {
  return new Date(mastery.nextReviewAt).getTime() <= now.getTime()
}

export function metConceptIds(state: TutorState): string[] {
  const map = state.conceptMastery || {}
  const ids: string[] = []
  for (let i = 0; i < CONCEPTS.length; i++) {
    if (map[CONCEPTS[i].id]) ids.push(CONCEPTS[i].id)
  }
  return ids
}

export function dueConceptIds(state: TutorState, now = new Date()): string[] {
  return metConceptIds(state).filter(function (id) {
    return isConceptDue(state.conceptMastery[id], now)
  })
}

/** Concepts with graded practice on a Mexico City calendar day. */
export function conceptsPracticedOn(state: TutorState, day: string): string[] {
  const ids: string[] = []
  const attempts = state.attempts || []
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i]
    if (attempt.verdict === "unanswered") continue
    if (attempt.exerciseKind === "listen" || attempt.exerciseKind === "note") continue
    if (dayKey(new Date(attempt.at)) !== day) continue
    const tagged = attempt.conceptIds || []
    for (let j = 0; j < tagged.length; j++) {
      const id = tagged[j]
      if (getConcept(id) && ids.indexOf(id) === -1) ids.push(id)
    }
  }
  return ids
}

export function recentConceptAttempts(state: TutorState, conceptId: string, limit = 6): AttemptRecord[] {
  const matches = (state.attempts || []).filter(function (attempt) {
    return (
      attempt.verdict !== "unanswered" &&
      attempt.exerciseKind !== "listen" &&
      attempt.exerciseKind !== "note" &&
      (attempt.conceptIds || []).indexOf(conceptId) !== -1
    )
  })
  return matches.slice(Math.max(0, matches.length - limit)).reverse()
}

export function statusRank(status: ConceptStatus): number {
  return CONCEPT_STATUS_ORDER.indexOf(status)
}

/** Concepts introduced by lessons the learner has already opened. */
export function introduceCompletedLessons(
  mastery: Record<string, ConceptMastery>,
  completedNodes: string[],
  now = new Date()
): Record<string, ConceptMastery> {
  let next = mastery
  const seen: Record<string, boolean> = {}
  for (let i = 0; i < completedNodes.length; i++) {
    const lesson = Number(completedNodes[i].split(":")[0])
    if (!lesson || seen[lesson]) continue
    seen[lesson] = true
    next = introduceConcepts(next, lessonConceptIds(lesson), now)
  }
  return next
}

export function conceptsFromBank(state: TutorState): string[] {
  const ids: string[] = []
  const items = bankItemsOf(state)
  for (let i = 0; i < items.length; i++) {
    const tagged = items[i].conceptIds || []
    for (let j = 0; j < tagged.length; j++) {
      if (ids.indexOf(tagged[j]) === -1) ids.push(tagged[j])
    }
  }
  return ids
}
