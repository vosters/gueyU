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
  module: 1 | 2 | 3
  theme: string
  grammar: string
  canDo: string
  seedStatus: LessonStatus
  assessment?: boolean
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
  bankId?: string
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
  /** Learner-facing explanation (especially for open talk turns). */
  tip?: string
  /** local = phrase match; ai = open conversation grading */
  source?: "local" | "ai"
}

export interface BankItem {
  id: string
  english: string
  spanish: string
  level: 1 | 2 | 3 | 4 | 5
  rule?: string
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
  countsTowardScore?: boolean
}

export interface StudySession {
  id: string
  endedAt: string
  minutes: number
  nodeId: string
}

export interface TutorState {
  version: 4
  completedNodes: string[]
  attempts: AttemptRecord[]
  sessions: StudySession[]
  mastery: Record<string, MasteryState>
  accomplished: Record<number, string>
  weakRecaps: Record<number, number>
  unlockedThrough: number
}
