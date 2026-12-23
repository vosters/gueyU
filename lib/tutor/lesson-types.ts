export interface Pair {
  es: string
  en: string
  rule?: string
}

export interface OverviewExample {
  es: string
  en: string
}

export interface OverviewRelated {
  form: string
  meaning: string
  /** Extra explanation when the gloss is not enough. */
  note?: string
  examples: OverviewExample[]
}

export interface OverviewWord {
  word: string
  meaning: string
  /** Extra explanation when the gloss is not enough. */
  note?: string
  examples: OverviewExample[]
  related?: OverviewRelated[]
}

export interface TalkTurn {
  prompt: string
  accept: string[]
  rule?: string
}

export interface LessonDef {
  dialogue: string
  dialogueEn: string
  gist: string
  gistAnswer: string
  gistChoices: string[]
  detail: string
  detailAnswer: string
  detailChoices: string[]
  pairs: Pair[]
  grammarRule: string
  grammar: Pair[]
  talk: TalkTurn[]
  /** Extra overview bullets (idioms, conjugations, watch-outs). */
  focusNotes?: string[]
}
