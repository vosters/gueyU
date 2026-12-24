export interface Pair {
  es: string
  en: string
  rule?: string
  /** Extra Spanish answers that still match the English prompt. */
  accept?: string[]
  /** Stable concept ids this practice item exercises. */
  conceptIds: string[]
}

export interface OverviewExample {
  es: string
  en: string
}

export interface OverviewRelated {
  conceptId: string
  form: string
  meaning: string
  /** Extra explanation when the gloss is not enough. */
  note?: string
  examples: OverviewExample[]
}

export interface OverviewWord {
  conceptId: string
  word: string
  meaning: string
  /** The choice or memory hook the learner should keep. */
  decision?: string
  /** Extra explanation when the gloss is not enough. */
  note?: string
  examples: OverviewExample[]
  related?: OverviewRelated[]
}

export interface TalkTurn {
  prompt: string
  accept: string[]
  rule?: string
  /** Stable concept ids this turn exercises. */
  conceptIds: string[]
}

export type ListeningSpeaker = "a" | "b"

export interface ListeningPerson {
  name: string
  voice: string
}

export interface ListeningLine {
  speaker: ListeningSpeaker
  es: string
  en: string
}

export interface ListeningQuestion {
  prompt: string
  answer: string
  choices: string[]
  conceptIds: string[]
  rule?: string
}

export interface ListeningLineQuestion extends ListeningQuestion {
  /** Index into the scene lines. This line is what the learner hears. */
  line: number
}

/** A fresh two-person scene used only by the listening node. */
export interface ListeningScene {
  setup: string
  speakers: { a: ListeningPerson; b: ListeningPerson }
  lines: ListeningLine[]
  gist: ListeningQuestion
  detail: ListeningQuestion
  inference: ListeningQuestion
  ear: ListeningLineQuestion
  meaning: ListeningLineQuestion
  dictation: {
    line: number
    accept?: string[]
    conceptIds: string[]
    rule?: string
  }
}

export interface LessonDef {
  dialogue: string
  dialogueEn: string
  pairs: Pair[]
  grammarRule: string
  grammar: Pair[]
  talk: TalkTurn[]
  /** Extra overview bullets (idioms, conjugations, watch-outs). */
  focusNotes?: string[]
}
