export interface Lesson {
  lessonNumber: number
  title: string
  content: string
  sections: LessonSection[]
  extractedAt: string
}

export interface LessonSection {
  title?: string
  content: string
  type?: 'text' | 'grammar' | 'vocabulary' | 'exercise'
}

export interface VocabularyEntry {
  spanish: string
  english: string
  category?: string
  lesson?: number
  context?: string
}

export interface Workbook {
  lessonNumber: number
  title: string
  content: string
  exercises: WorkbookExercise[]
  extractedAt: string
}

export interface WorkbookExercise {
  question?: string
  instructions?: string
  content: string
  type?: string
}

export interface Progress {
  lessonId: number
  completed: boolean
  lastViewed: string
  score?: number
}
