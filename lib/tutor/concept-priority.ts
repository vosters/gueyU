import inventory from "@/data/curriculum/concept-priority.json"

export interface ConceptPriorityRow {
  conceptId: string
  label: string
  kind: string
  introducedIn: number
  lemmas: string[]
  creaFormRank: number | null
  frequencyBand: string
  laraFundamental: boolean
  mexicanNecessity: boolean
  generative: boolean
  personalGap: boolean
  volume1Exposure: boolean
  targetBand: string
  priority: number
  sources: string[]
  disagreement: string | null
}

export interface ConceptPriorityInventory {
  version: number
  builtFrom: string[]
  notes: string[]
  concepts: ConceptPriorityRow[]
}

export const CONCEPT_PRIORITY = inventory as ConceptPriorityInventory

const BY_ID: Record<string, ConceptPriorityRow> = {}
for (let i = 0; i < CONCEPT_PRIORITY.concepts.length; i++) {
  const row = CONCEPT_PRIORITY.concepts[i]
  BY_ID[row.conceptId] = row
}

export function getConceptPriority(conceptId: string): ConceptPriorityRow | undefined {
  return BY_ID[conceptId]
}
