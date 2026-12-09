import fs from 'fs/promises'
import path from 'path'
import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'

interface Lesson {
  lessonNumber: number
  title: string
  content: string
  sections: LessonSection[]
  extractedAt: string
}

interface LessonSection {
  title?: string
  content: string
  type?: 'text' | 'grammar' | 'vocabulary' | 'exercise'
}

interface VocabularyEntry {
  spanish: string
  english: string
  category?: string
  lesson?: number
  context?: string
}

interface Workbook {
  lessonNumber: number
  title: string
  content: string
  exercises: WorkbookExercise[]
  extractedAt: string
}

interface WorkbookExercise {
  question?: string
  instructions?: string
  content: string
  type?: string
}

const PDFS_DIR = path.join(process.cwd(), 'pdfs')
const OUTPUT_DIR = path.join(process.cwd(), 'data', 'extracted')

async function ensureDirectory(dir: string) {
  try {
    await fs.mkdir(dir, { recursive: true })
  } catch (error) {
    // Directory might already exist
  }
}

async function extractPDF(filePath: string): Promise<string> {
  const dataBuffer = await fs.readFile(filePath)
  const data = await pdfParse(dataBuffer)
  return data.text
}

async function extractDOCX(filePath: string): Promise<string> {
  const dataBuffer = await fs.readFile(filePath)
  const result = await mammoth.extractRawText({ buffer: dataBuffer })
  return result.value
}

function parseLessonContent(content: string, lessonNumber: number): Lesson {
  const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0)
  
  // Try to identify sections (headers are usually in uppercase or have special formatting)
  const sections: LessonSection[] = []
  let currentSection: LessonSection = { content: '' }
  
  for (const line of lines) {
    // Check if this looks like a section header (all caps, short line, or specific patterns)
    if (line.length < 100 && (
      line.toUpperCase() === line && line.length > 3 && line.length < 50 ||
      line.match(/^(Chapter|Section|Part|Grammar|Vocabulary|Exercise)/i) ||
      line.match(/^[A-Z][a-z]+ [A-Z][a-z]+:/) // Pattern like "Lesson 1:" or "Grammar:"
    )) {
      if (currentSection.content.trim()) {
        sections.push(currentSection)
      }
      currentSection = {
        title: line,
        content: '',
        type: inferSectionType(line)
      }
    } else {
      currentSection.content += (currentSection.content ? '\n' : '') + line
    }
  }
  
  if (currentSection.content.trim()) {
    sections.push(currentSection)
  }
  
  // If no sections were found, create one section with all content
  if (sections.length === 0) {
    sections.push({ content })
  }
  
  return {
    lessonNumber,
    title: `Lesson ${lessonNumber}`,
    content,
    sections,
    extractedAt: new Date().toISOString()
  }
}

function inferSectionType(title: string): LessonSection['type'] {
  const lowerTitle = title.toLowerCase()
  if (lowerTitle.includes('grammar')) return 'grammar'
  if (lowerTitle.includes('vocabulary') || lowerTitle.includes('vocab')) return 'vocabulary'
  if (lowerTitle.includes('exercise') || lowerTitle.includes('practice')) return 'exercise'
  return 'text'
}

function extractVocabulary(content: string): VocabularyEntry[] {
  const entries: VocabularyEntry[] = []
  const lines = content.split('\n')
  
  // Look for patterns like "Spanish - English" or "Spanish: English" or "Spanish / English"
  for (const line of lines) {
    const patterns = [
      /^([^—–-]+)[—–-]\s*(.+)$/,  // Spanish — English
      /^([^:]+):\s*(.+)$/,          // Spanish: English
      /^([^/]+)\/\s*(.+)$/,         // Spanish / English
      /^(.+?)\s*\((.+?)\)$/,        // Spanish (English)
    ]
    
    for (const pattern of patterns) {
      const match = line.match(pattern)
      if (match && match[1].trim() && match[2].trim()) {
        entries.push({
          spanish: match[1].trim(),
          english: match[2].trim()
        })
        break
      }
    }
  }
  
  return entries
}

async function extractLessons() {
  console.log('Extracting lessons...')
  const lessonsDir = path.join(PDFS_DIR, 'lessons')
  const files = await fs.readdir(lessonsDir)
  const lessonFiles = files.filter(f => f.startsWith('Accelerated Spanish, Lesson') && f.endsWith('.pdf'))
  
  const lessons: Lesson[] = []
  
  for (const file of lessonFiles.sort()) {
    const match = file.match(/Lesson (\d+)/)
    if (match) {
      const lessonNumber = parseInt(match[1])
      console.log(`Processing Lesson ${lessonNumber}...`)
      
      const filePath = path.join(lessonsDir, file)
      const content = await extractPDF(filePath)
      const lesson = parseLessonContent(content, lessonNumber)
      lessons.push(lesson)
    }
  }
  
  return lessons
}

async function extractDictionary() {
  console.log('Extracting dictionary...')
  const dictPath = path.join(PDFS_DIR, 'lessons', 'Volume 1 Dictionary of Vocabulary and Idioms.pdf')
  
  try {
    const content = await extractPDF(dictPath)
    const vocabulary = extractVocabulary(content)
    
    // Also try to parse structured dictionary entries
    const lines = content.split('\n').map(l => l.trim())
    for (const line of lines) {
      // Additional patterns for dictionary format
      const dictPatterns = [
        /^([A-ZÁÉÍÓÚÑ][^—–-]+)[—–-]\s*(.+)$/i,
      ]
      
      for (const pattern of dictPatterns) {
        const match = line.match(pattern)
        if (match && match[1].trim() && match[2].trim() && 
            !vocabulary.find(v => v.spanish === match[1].trim())) {
          vocabulary.push({
            spanish: match[1].trim(),
            english: match[2].trim(),
            category: 'dictionary'
          })
        }
      }
    }
    
    return vocabulary
  } catch (error) {
    console.error('Error extracting dictionary:', error)
    return []
  }
}

async function extractWorkbooks() {
  console.log('Extracting workbooks...')
  const workbooksDir = path.join(PDFS_DIR, 'workbooks')
  const files = await fs.readdir(workbooksDir)
  
  // Focus on PDF and docx files (we'll handle docx separately if needed)
  const workbookFiles = files.filter(f => 
    (f.includes('Workbook') || f.includes('workbook')) && 
    (f.endsWith('.pdf') || f.endsWith('.docx'))
  )
  
  const workbooks: Workbook[] = []
  
  for (const file of workbookFiles) {
    // Try to extract lesson number
    const match = file.match(/(?:Lesson|L)(\d+)/i)
    if (match) {
      const lessonNumber = parseInt(match[1])
      console.log(`Processing Workbook for Lesson ${lessonNumber}...`)
      
      const filePath = path.join(workbooksDir, file)
      
      if (file.endsWith('.pdf')) {
        try {
          const content = await extractPDF(filePath)
          workbooks.push({
            lessonNumber,
            title: `Workbook ${lessonNumber}`,
            content,
            exercises: [{ content }], // Simple structure for now
            extractedAt: new Date().toISOString()
          })
        } catch (error) {
          console.error(`Error processing workbook ${file}:`, error)
        }
      } else if (file.endsWith('.docx')) {
        try {
          const content = await extractDOCX(filePath)
          workbooks.push({
            lessonNumber,
            title: `Workbook ${lessonNumber}`,
            content,
            exercises: [{ content }], // Simple structure for now
            extractedAt: new Date().toISOString()
          })
        } catch (error) {
          console.error(`Error processing workbook ${file}:`, error)
        }
      }
    }
  }
  
  return workbooks
}

async function main() {
  console.log('Starting PDF extraction...')
  
  await ensureDirectory(OUTPUT_DIR)
  
  // Extract lessons
  const lessons = await extractLessons()
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'lessons.json'),
    JSON.stringify(lessons, null, 2)
  )
  console.log(`Extracted ${lessons.length} lessons`)
  
  // Extract dictionary
  const vocabulary = await extractDictionary()
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'vocabulary.json'),
    JSON.stringify(vocabulary, null, 2)
  )
  console.log(`Extracted ${vocabulary.length} vocabulary entries`)
  
  // Extract workbooks
  const workbooks = await extractWorkbooks()
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'workbooks.json'),
    JSON.stringify(workbooks, null, 2)
  )
  console.log(`Extracted ${workbooks.length} workbooks`)
  
  // Create summary
  const summary = {
    extractedAt: new Date().toISOString(),
    lessonsCount: lessons.length,
    vocabularyCount: vocabulary.length,
    workbooksCount: workbooks.length
  }
  
  await fs.writeFile(
    path.join(OUTPUT_DIR, 'summary.json'),
    JSON.stringify(summary, null, 2)
  )
  
  console.log('\nExtraction complete!')
  console.log(`Summary:`, summary)
}

main().catch(console.error)
