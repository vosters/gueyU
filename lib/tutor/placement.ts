import { introduceConcepts, recordConceptEvidence } from "./concept-mastery"
import { gradeAnswer } from "./grade"
import type { AttemptRecord, Grade, TutorState, Verdict } from "./types"

export type PlacementKind = "produce" | "listen"

export interface PlacementItem {
  id: string
  kind: PlacementKind
  prompt: string
  spanish: string
  accept: string[]
  /** Close forms that keep the idea but miss a local rule. Graded partial. */
  partialAccept?: string[]
  conceptIds: string[]
  rule: string
  /** Extra teaching shown after the answer, even when the sentence is accepted. */
  teach?: string
}

/**
 * Placement pool:
 * - Volume 1 dictionary families in data/curriculum/volume1-exposure.json
 * - high-frequency core concepts from data/curriculum/concept-priority.json
 * - the por/para samples named in the frequency-first plan
 *
 * Surrounding words stay inside Volume 1 or everyday high-frequency Spanish.
 * Volume 1 appearance is exposure, not mastery.
 */
export const PLACEMENT_ITEMS: PlacementItem[] = [
  {
    id: "place-ser",
    kind: "produce",
    prompt: "I’m from here.",
    spanish: "Soy de aquí.",
    accept: ["Soy de aquí.", "Soy de acá."],
    conceptIds: ["ser"],
    rule: "Ser for origin.",
  },
  {
    id: "place-estar",
    kind: "produce",
    prompt: "I’m at home.",
    spanish: "Estoy en casa.",
    accept: ["Estoy en casa.", "Estoy en la casa."],
    conceptIds: ["estar"],
    rule: "Estar for location.",
  },
  {
    id: "place-hay",
    kind: "produce",
    prompt: "There’s someone at home.",
    spanish: "Hay alguien en casa.",
    accept: ["Hay alguien en casa.", "Hay alguien en la casa."],
    conceptIds: ["hay"],
    rule: "Hay for there is / there are.",
  },
  {
    id: "place-tener",
    kind: "produce",
    prompt: "We have to go now.",
    spanish: "Tenemos que ir ahora.",
    accept: ["Tenemos que ir ahora."],
    conceptIds: ["tener", "ir"],
    rule: "Tener que plus infinitive.",
  },
  {
    id: "place-ir",
    kind: "produce",
    prompt: "I’m going home now.",
    spanish: "Voy a casa ahora.",
    accept: ["Voy a casa ahora.", "Voy a la casa ahora."],
    conceptIds: ["ir"],
    rule: "Ir a for destination.",
  },
  {
    id: "place-hacer",
    kind: "produce",
    prompt: "What are you doing?",
    spanish: "¿Qué haces?",
    accept: ["¿Qué haces?", "Qué haces?"],
    conceptIds: ["hacer", "que-interrogative"],
    rule: "Hacer for what someone is doing.",
  },
  {
    id: "place-poder",
    kind: "produce",
    prompt: "Can you go now?",
    spanish: "¿Puedes ir ahora?",
    accept: ["¿Puedes ir ahora?", "Puedes ir ahora?"],
    conceptIds: ["poder", "ir"],
    rule: "Poder plus infinitive.",
  },
  {
    id: "place-querer",
    kind: "produce",
    prompt: "I want to go now.",
    spanish: "Quiero ir ahora.",
    accept: ["Quiero ir ahora."],
    conceptIds: ["querer", "ir"],
    rule: "Querer plus infinitive.",
  },
  {
    id: "place-gustar",
    kind: "produce",
    prompt: "I like this house.",
    spanish: "Me gusta esta casa.",
    accept: ["Me gusta esta casa.", "Me gusta la casa."],
    conceptIds: ["gustar"],
    rule: "Gustar agrees with the thing liked.",
  },
  {
    id: "place-donde",
    kind: "produce",
    prompt: "Where is the house?",
    spanish: "¿Dónde está la casa?",
    accept: ["¿Dónde está la casa?", "Dónde está la casa?"],
    conceptIds: ["donde", "estar"],
    rule: "Dónde asks where.",
  },
  {
    id: "place-quien",
    kind: "produce",
    prompt: "Who is it?",
    spanish: "¿Quién es?",
    accept: ["¿Quién es?", "Quién es?"],
    conceptIds: ["quien", "ser"],
    rule: "Quién asks who.",
  },
  {
    id: "place-cuando",
    kind: "produce",
    prompt: "When are we going?",
    spanish: "¿Cuándo vamos?",
    accept: ["¿Cuándo vamos?", "Cuándo vamos?"],
    conceptIds: ["cuando", "ir"],
    rule: "Cuándo asks when.",
  },
  {
    id: "place-como",
    kind: "produce",
    prompt: "How are you?",
    spanish: "¿Cómo estás?",
    accept: ["¿Cómo estás?", "Cómo estás?"],
    conceptIds: ["como-interrogative", "estar"],
    rule: "Cómo asks how.",
  },
  {
    id: "place-para-dest",
    kind: "produce",
    prompt: "I’m leaving for the airport.",
    spanish: "Salgo para el aeropuerto.",
    accept: ["Salgo para el aeropuerto.", "Me voy para el aeropuerto."],
    conceptIds: ["para", "por-vs-para"],
    rule: "Para names a destination.",
  },
  {
    id: "place-por-through",
    kind: "produce",
    prompt: "We walk through the park.",
    spanish: "Caminamos por el parque.",
    accept: ["Caminamos por el parque."],
    conceptIds: ["por", "por-vs-para"],
    rule: "Por names movement through a place.",
  },
  {
    id: "place-por-cause",
    kind: "produce",
    prompt: "Thanks for helping me.",
    spanish: "Gracias por ayudarme.",
    accept: ["Gracias por ayudarme."],
    conceptIds: ["por", "por-vs-para", "gracias"],
    rule: "Por marks the cause or reason.",
  },
  {
    id: "place-para-deadline",
    kind: "produce",
    prompt: "This is for tomorrow.",
    spanish: "Esto es para mañana.",
    accept: ["Esto es para mañana."],
    conceptIds: ["para", "por-vs-para", "ser"],
    rule: "Para marks a deadline.",
  },
  {
    id: "place-por-exchange",
    kind: "produce",
    prompt: "I work for money.",
    spanish: "Trabajo por dinero.",
    accept: ["Trabajo por dinero."],
    conceptIds: ["por", "por-vs-para"],
    rule: "Por marks exchange.",
  },
  {
    id: "place-listen-aqui",
    kind: "listen",
    prompt: "Type the sentence you hear.",
    spanish: "Estoy aquí.",
    accept: ["Estoy aquí.", "Estoy acá."],
    conceptIds: ["estar"],
    rule: "Estar for location.",
  },
  {
    id: "place-listen-donde",
    kind: "listen",
    prompt: "Type the sentence you hear.",
    spanish: "¿Dónde está la casa?",
    accept: ["¿Dónde está la casa?", "Dónde está la casa?"],
    conceptIds: ["donde", "estar"],
    rule: "Dónde asks where.",
  },
  {
    id: "place-listen-porque",
    kind: "listen",
    prompt: "Type the sentence you hear.",
    spanish: "¿Por qué no vamos ahora?",
    accept: ["¿Por qué no vamos ahora?", "Por qué no vamos ahora?"],
    conceptIds: ["por-que", "ir"],
    rule: "Por qué asks why.",
  },
  {
    id: "place-listen-tener",
    kind: "listen",
    prompt: "Type the sentence you hear.",
    spanish: "Tenemos que ir ahora.",
    accept: ["Tenemos que ir ahora."],
    conceptIds: ["tener", "ir"],
    rule: "Tener que plus infinitive.",
  },
  {
    id: "place-ser-imperfect",
    kind: "produce",
    prompt: "It was nighttime.",
    spanish: "Era de noche.",
    accept: ["Era de noche."],
    conceptIds: ["ser-imperfect"],
    rule: "Era is the imperfect of ser.",
  },
  {
    id: "place-estar-future",
    kind: "produce",
    prompt: "Tomorrow I’ll be here.",
    spanish: "Mañana estaré aquí.",
    accept: ["Mañana estaré aquí.", "Mañana estaré acá."],
    conceptIds: ["estar-future"],
    rule: "Estaré is the future of estar.",
  },
  {
    id: "place-hay-preterite",
    kind: "produce",
    prompt: "There was a problem.",
    spanish: "Hubo un problema.",
    accept: ["Hubo un problema."],
    conceptIds: ["hay-preterite"],
    rule: "Hubo is the preterite of hay.",
  },
  {
    id: "place-tener-conditional",
    kind: "produce",
    prompt: "I would have more time on Friday.",
    spanish: "Tendría más tiempo el viernes.",
    accept: ["Tendría más tiempo el viernes."],
    conceptIds: ["tener-conditional"],
    rule: "Tendría is the conditional of tener.",
  },
  {
    id: "place-ir-command",
    kind: "produce",
    prompt: "Don’t go alone.",
    spanish: "No vayas solo.",
    accept: ["No vayas solo.", "No vayas sola."],
    conceptIds: ["ir-commands"],
    rule: "No vayas is the negative tú command of ir.",
  },
  {
    id: "place-listen-ser-subjunctive",
    kind: "listen",
    prompt: "Type the sentence you hear.",
    spanish: "Quiero que seas puntual.",
    accept: ["Quiero que seas puntual."],
    conceptIds: ["ser-subjunctive"],
    rule: "Seas is the present subjunctive of ser.",
  },
  {
    id: "place-listen-hay",
    kind: "listen",
    prompt: "Type the sentence you hear.",
    spanish: "Hay alguien aquí.",
    accept: ["Hay alguien aquí.", "Hay alguien acá."],
    conceptIds: ["hay"],
    rule: "Hay for there is / there are.",
  },
]

export function placementConceptIds(): string[] {
  const ids: string[] = []
  for (let i = 0; i < PLACEMENT_ITEMS.length; i++) {
    const tagged = PLACEMENT_ITEMS[i].conceptIds
    for (let j = 0; j < tagged.length; j++) {
      if (ids.indexOf(tagged[j]) === -1) ids.push(tagged[j])
    }
  }
  return ids
}

export function gradePlacementAnswer(input: string, item: PlacementItem): Grade {
  const exact = gradeAnswer(input, item.accept)
  if (exact.verdict === "correct") {
    return item.teach ? { ...exact, tip: item.teach } : exact
  }
  if (item.partialAccept && item.partialAccept.length > 0) {
    const close = gradeAnswer(input, item.partialAccept)
    if (close.verdict === "correct") {
      return {
        verdict: "partial",
        score: 0.5,
        expected: item.spanish,
        tip: item.teach || item.rule,
      }
    }
  }
  return item.teach ? { ...exact, tip: item.teach } : exact
}

export function applyPlacementResults(
  state: TutorState,
  answers: Record<string, { verdict: Verdict; answer: string }>,
  now = new Date()
): TutorState {
  const conceptHits: Record<string, { seen: number; correct: number }> = {}
  let next = introduceConcepts(state.conceptMastery || {}, placementConceptIds(), now)
  const attempts = state.attempts.slice()

  for (let i = 0; i < PLACEMENT_ITEMS.length; i++) {
    const item = PLACEMENT_ITEMS[i]
    const result = answers[item.id]
    if (!result) continue
    const attempt: AttemptRecord = {
      id: now.toISOString() + "-" + item.id,
      at: now.toISOString(),
      lessonNumber: null,
      nodeKind: "review",
      exerciseId: item.id,
      prompt: item.prompt,
      answer: result.answer,
      expected: item.spanish,
      verdict: result.verdict,
      score: result.verdict === "correct" ? 1 : result.verdict === "partial" ? 0.5 : 0,
      conceptIds: item.conceptIds,
      exerciseKind: item.kind === "listen" ? "dictation" : "produce",
      countsTowardScore: true,
    }
    attempts.push(attempt)
    next = recordConceptEvidence(next, attempt, now)
    for (let j = 0; j < item.conceptIds.length; j++) {
      const id = item.conceptIds[j]
      if (!conceptHits[id]) conceptHits[id] = { seen: 0, correct: 0 }
      conceptHits[id].seen += 1
      if (result.verdict === "correct") conceptHits[id].correct += 1
    }
  }

  const results: Record<string, "tested_out" | "needs_practice"> = {
    ...(state.placement && state.placement.results ? state.placement.results : {}),
  }
  const ids = Object.keys(conceptHits)
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    const hit = conceptHits[id]
    results[id] = hit.correct === hit.seen ? "tested_out" : "needs_practice"
    if (results[id] === "tested_out" && next[id]) {
      next[id] = {
        ...next[id],
        nextReviewAt: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
      }
    }
  }

  return {
    ...state,
    attempts,
    placement: {
      completedAt: now.toISOString(),
      results,
    },
  }
}
