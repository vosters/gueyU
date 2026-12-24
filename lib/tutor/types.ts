export type LessonStatus =
  | "not_started"
  | "introduced"
  | "in_progress"
  | "practiced_earlier"
  | "accomplished"

export type NodeKind =
  | "overview"
  | "chunks_a"
  | "chunks_b"
  | "grammar"
  | "listening"
  | "conversation"
  | "recap"

export type ExerciseKind =
  | "listen"
  | "note"
  | "recognize"
  | "choice"
  | "produce"
  | "dictation"
  | "talk"

export interface LessonMeta {
  number: number
  module: 1 | 2 | 3 | 4 | 5 | 6
  theme: string
  grammar: string
  canDo: string
  seedStatus: LessonStatus
  assessment?: boolean
}

export interface OverviewContent {
  theme: string
  canDo: string
  grammarFocus: string
  grammarRule: string
  focusNotes?: string[]
  words?: import("./lesson-types").OverviewWord[]
}

export interface Exercise {
  id: string
  kind: ExerciseKind
  prompt: string
  spanish?: string
  accept?: string[]
  choices?: string[]
  answer?: string
  rule?: string
  speak?: string
  /** Two-voice clips for a cold-open dialogue. Names are not spoken. */
  speakClips?: Array<{ text: string; voice: string }>
  bankId?: string
  conceptIds?: string[]
  /** Concept this review item was chosen to practice. */
  conceptId?: string
  /** Structured lesson opener (rendered with proper headings). */
  overview?: OverviewContent
  /** Two-voice listening scene for the listening node. */
  listening?: ListeningExercise
}

export interface ListeningExercise {
  scene: import("./lesson-types").ListeningScene
  /** Short label for this step, such as "Gist" or "Catch the form". */
  label: string
  /** Play the whole scene, or only the line named by `line`. */
  scope: "scene" | "line"
  line?: number
  autoplay: boolean
  /** `after` hides the transcript until the answer is checked. `open` shows it. */
  transcript: "after" | "open"
}

export interface LessonNode {
  id: string
  lessonNumber: number
  kind: NodeKind
  title: string
  exercises: Exercise[]
}

export type Verdict = "correct" | "partial" | "incorrect" | "unanswered"

export interface Grade {
  verdict: Verdict
  score: number
  expected: string
  /** English gloss of `expected` — used when queuing a review card from talk. */
  english?: string
  /** Learner-facing explanation (especially for open talk turns). */
  tip?: string
  /** Specific language mistakes in the learner's own sentence. */
  mistakes?: string[]
  /** local = phrase match; ai = open conversation grading */
  source?: "local" | "ai"
  /** Set after a talk miss/partial is saved into the review bank. */
  queuedForReview?: boolean
}

export interface BankItem {
  id: string
  english: string
  spanish: string
  level: 1 | 2 | 3 | 4 | 5
  rule?: string
  conceptIds?: string[]
}

export type ConceptStatus = "new" | "weak" | "developing" | "practiced" | "strong"

export interface ConceptMastery {
  status: ConceptStatus
  score: number
  intervalIndex: number
  nextReviewAt: string
  lastSeenAt?: string
  attempts: number
  lapses: number
  /** Distinct Mexico City days with a correct production answer. */
  productionDays?: string[]
  /** Correct production answers after a delay. */
  delayedSuccesses?: number
  /** Spanish of the last practice item used for this concept. */
  lastExample?: string
  /** True when the starting estimate came from the old phrase bank. */
  seeded?: boolean
}

export interface MasteryState {
  level: 1 | 2 | 3 | 4 | 5
  intervalIndex: number
  nextReviewAt: string
}

export interface AttemptRecord {
  id: string
  at: string
  lessonNumber: number | null
  nodeKind: NodeKind | "review"
  exerciseId: string
  prompt: string
  answer: string
  expected: string
  verdict: Verdict
  score: number
  bankId?: string
  conceptIds?: string[]
  exerciseKind?: ExerciseKind
  hinted?: boolean
  countsTowardScore?: boolean
}

export interface StudySession {
  id: string
  endedAt: string
  minutes: number
  nodeId: string
}

export type PlacementResult = "tested_out" | "needs_practice"

export interface PlacementState {
  completedAt?: string
  results: Record<string, PlacementResult>
}

export interface TutorState {
  version: 8
  completedNodes: string[]
  attempts: AttemptRecord[]
  sessions: StudySession[]
  mastery: Record<string, MasteryState>
  conceptMastery: Record<string, ConceptMastery>
  /** Phrases captured from conversation corrections (merged into review). */
  extraBank: BankItem[]
  accomplished: Record<number, string>
  weakRecaps: Record<number, number>
  unlockedThrough: number
  placement: PlacementState
}
