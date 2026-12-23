import type { ConceptStatus, Exercise, TutorState } from "./types"
import { allBankItems, dueBankItems } from "./progress"
import { getConcept } from "./concepts"
import { LAST_LESSON } from "./curriculum"
import { LESSON_DEFS } from "./lesson-data"
import { isConceptDue, metConceptIds, statusRank } from "./concept-mastery"

export interface ReviewOptions {
  concept?: string | null
  status?: ConceptStatus | null
}

interface PracticePhrase {
  es: string
  en: string
  rule?: string
  conceptIds: string[]
  bankId?: string
}

function phraseKey(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function phrasesFor(state: TutorState, conceptId: string): PracticePhrase[] {
  const phrases: PracticePhrase[] = []
  const seen: Record<string, boolean> = {}
  function add(phrase: PracticePhrase) {
    const key = phraseKey(phrase.es)
    if (!key || seen[key]) return
    seen[key] = true
    phrases.push(phrase)
  }
  const bank = allBankItems(state)
  for (let i = 0; i < bank.length; i++) {
    const item = bank[i]
    if ((item.conceptIds || []).indexOf(conceptId) === -1) continue
    add({
      es: item.spanish,
      en: item.english,
      rule: item.rule,
      conceptIds: item.conceptIds || [conceptId],
      bankId: item.id,
    })
  }
  for (let n = 1; n <= LAST_LESSON; n++) {
    const def = LESSON_DEFS[n]
    if (!def) continue
    const pairs = def.pairs.concat(def.grammar)
    for (let i = 0; i < pairs.length; i++) {
      const pair = pairs[i]
      if ((pair.conceptIds || []).indexOf(conceptId) === -1) continue
      add({
        es: pair.es,
        en: pair.en,
        rule: pair.rule,
        conceptIds: pair.conceptIds,
      })
    }
  }
  const concept = getConcept(conceptId)
  if (concept) {
    for (let i = 0; i < concept.examples.length; i++) {
      const example = concept.examples[i]
      add({
        es: example.es,
        en: example.en,
        rule: concept.meaning,
        conceptIds: [conceptId],
      })
    }
  }
  return phrases
}

function pickPhrase(state: TutorState, conceptId: string, used: Record<string, boolean>): PracticePhrase | null {
  const phrases = phrasesFor(state, conceptId).filter(function (phrase) {
    return !used[phraseKey(phrase.es)]
  })
  if (phrases.length === 0) return null
  const last = state.conceptMastery[conceptId] && state.conceptMastery[conceptId].lastExample
  if (!last || phrases.length === 1) return phrases[0]
  const lastKey = phraseKey(last)
  for (let i = 0; i < phrases.length; i++) {
    if (phraseKey(phrases[i].es) === lastKey) {
      return phrases[(i + 1) % phrases.length]
    }
  }
  return phrases[0]
}

function toExercise(conceptId: string, phrase: PracticePhrase, index: number): Exercise {
  return {
    id: "review-" + conceptId + "-" + index,
    kind: "produce",
    prompt: phrase.en,
    spanish: phrase.es,
    accept: [phrase.es],
    rule: phrase.rule,
    bankId: phrase.bankId,
    conceptId,
    conceptIds: phrase.conceptIds,
  }
}

function compareConcepts(state: TutorState, a: string, b: string, now: Date): number {
  const left = state.conceptMastery[a]
  const right = state.conceptMastery[b]
  const leftDue = isConceptDue(left, now) ? 0 : 1
  const rightDue = isConceptDue(right, now) ? 0 : 1
  if (leftDue !== rightDue) return leftDue - rightDue
  const rank = statusRank(left.status) - statusRank(right.status)
  if (rank !== 0) return rank
  return left.score - right.score
}

/**
 * Choose concepts first, then one phrase for each concept.
 * Weak and due concepts fill most of the queue. Strong concepts return for maintenance.
 */
export function buildReview(state: TutorState, count = 8, options: ReviewOptions = {}, now = new Date()): Exercise[] {
  const mastery = state.conceptMastery || {}
  const met = metConceptIds(state)
  const used: Record<string, boolean> = {}
  const exercises: Exercise[] = []

  if (options.concept) {
    const concept = getConcept(options.concept)
    if (!concept || !mastery[concept.id]) return []
    const phrases = phrasesFor(state, concept.id)
    if (phrases.length === 0) return []
    const last = mastery[concept.id].lastExample
    let start = 0
    if (last) {
      for (let i = 0; i < phrases.length; i++) {
        if (phraseKey(phrases[i].es) === phraseKey(last)) {
          start = (i + 1) % phrases.length
          break
        }
      }
    }
    const total = Math.min(count, Math.max(phrases.length, 1))
    for (let i = 0; i < total; i++) {
      const phrase = phrases[(start + i) % phrases.length]
      exercises.push(toExercise(concept.id, phrase, i))
    }
    return exercises
  }

  const eligible = met.filter(function (id) {
    if (!mastery[id]) return false
    if (options.status && mastery[id].status !== options.status) return false
    return true
  })
  eligible.sort(function (a, b) {
    return compareConcepts(state, a, b, now)
  })

  const due = eligible.filter(function (id) {
    return isConceptDue(mastery[id], now)
  })
  const later = eligible.filter(function (id) {
    const status = mastery[id].status
    return !isConceptDue(mastery[id], now) && (status === "weak" || status === "developing")
  })

  const chosen: string[] = []
  const queue = options.status ? eligible : due.concat(later)
  for (let i = 0; i < queue.length && chosen.length < count; i++) {
    chosen.push(queue[i])
  }

  for (let i = 0; i < chosen.length; i++) {
    const conceptId = chosen[i]
    const phrase = pickPhrase(state, conceptId, used)
    if (!phrase) continue
    used[phraseKey(phrase.es)] = true
    exercises.push(toExercise(conceptId, phrase, i))
  }

  if (exercises.length === 0 && !options.status) {
    return dueBankItems(state, now).slice(0, count).map(function (item) {
      return {
        id: "review-" + item.id,
        kind: "produce" as const,
        prompt: item.english,
        spanish: item.spanish,
        accept: [item.spanish],
        rule: item.rule,
        bankId: item.id,
        conceptIds: item.conceptIds || [],
      }
    })
  }
  return exercises
}

export function dueConceptCount(state: TutorState, now = new Date()): number {
  return metConceptIds(state).filter(function (id) {
    return isConceptDue(state.conceptMastery[id], now)
  }).length
}

/** Concepts the adaptive review would practice now. */
export function reviewConceptCount(state: TutorState, now = new Date()): number {
  return dueConceptCount(state, now)
}

export function isConceptStatus(value: string | null): value is ConceptStatus {
  return value === "new" || value === "weak" || value === "developing" || value === "practiced" || value === "strong"
}