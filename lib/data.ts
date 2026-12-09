import { Lesson, VocabularyEntry, Workbook } from '@/types'
import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data', 'extracted')

export function getLessons(): Lesson[] {
  try {
    const filePath = path.join(DATA_DIR, 'lessons.json')
    const fileContents = fs.readFileSync(filePath, 'utf8')
    return JSON.parse(fileContents)
  } catch (error) {
    console.error('Error reading lessons:', error)
    return []
  }
}

export function getLesson(lessonNumber: number): Lesson | null {
  const lessons = getLessons()
  return lessons.find(l => l.lessonNumber === lessonNumber) || null
}

export function getVocabulary(): VocabularyEntry[] {
  try {
    const filePath = path.join(DATA_DIR, 'vocabulary.json')
    const fileContents = fs.readFileSync(filePath, 'utf8')
    return JSON.parse(fileContents)
  } catch (error) {
    console.error('Error reading vocabulary:', error)
    return []
  }
}

export function getVocabularyByLesson(lessonNumber: number): VocabularyEntry[] {
  const vocabulary = getVocabulary()
  return vocabulary.filter(v => v.lesson === lessonNumber)
}

export function getWorkbooks(): Workbook[] {
  try {
    const filePath = path.join(DATA_DIR, 'workbooks.json')
    const fileContents = fs.readFileSync(filePath, 'utf8')
    return JSON.parse(fileContents)
  } catch (error) {
    console.error('Error reading workbooks:', error)
    return []
  }
}

export function getWorkbook(lessonNumber: number): Workbook | null {
  const workbooks = getWorkbooks()
  return workbooks.find(w => w.lessonNumber === lessonNumber) || null
}
