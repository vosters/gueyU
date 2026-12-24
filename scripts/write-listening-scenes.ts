import fs from "fs"
import path from "path"
import OpenAI from "openai"
import { LESSONS, getLessonMeta } from "../lib/tutor/curriculum"
import { LESSON_DEFS } from "../lib/tutor/lesson-data"
import { LESSON_OVERVIEWS } from "../lib/tutor/overviews"
import { getConcept } from "../lib/tutor/concepts"
import type { ListeningQuestion, ListeningScene } from "../lib/tutor/lesson-types"
import { unknownTokens } from "../lib/tutor/known-vocab"

const ROOT = path.resolve(__dirname, "..")
const DRAFT_DIR = path.join(ROOT, "data", "listening-drafts")
const OUT_FILE = path.join(ROOT, "lib", "tutor", "listening.ts")

const SCENE_SCHEMA = {
  name: "listening_scene",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: [
      "setup",
      "speakers",
      "lines",
      "gist",
      "detail",
      "inference",
      "ear",
      "meaning",
      "dictation",
    ],
    properties: {
      setup: { type: "string" },
      speakers: {
        type: "object",
        additionalProperties: false,
        required: ["a", "b"],
        properties: {
          a: personSchema(),
          b: personSchema(),
        },
      },
      lines: {
        type: "array",
        minItems: 8,
        maxItems: 12,
        items: {
          type: "object",
          additionalProperties: false,
          required: ["speaker", "es", "en"],
          properties: {
            speaker: { type: "string", enum: ["a", "b"] },
            es: { type: "string" },
            en: { type: "string" },
          },
        },
      },
      gist: questionSchema(false),
      detail: questionSchema(false),
      inference: questionSchema(false),
      ear: questionSchema(true),
      meaning: questionSchema(true),
      dictation: {
        type: "object",
        additionalProperties: false,
        required: ["line", "conceptIds", "rule"],
        properties: {
          line: { type: "integer" },
          conceptIds: { type: "array", items: { type: "string" } },
          rule: { type: "string" },
        },
      },
    },
  },
} as const

function personSchema() {
  return {
    type: "object",
    additionalProperties: false,
    required: ["name", "voice"],
    properties: {
      name: { type: "string" },
      voice: { type: "string" },
    },
  }
}

function questionSchema(withLine: boolean) {
  const required = withLine
    ? ["prompt", "answer", "choices", "conceptIds", "rule", "line"]
    : ["prompt", "answer", "choices", "conceptIds", "rule"]
  const properties: Record<string, unknown> = {
    prompt: { type: "string" },
    answer: { type: "string" },
    choices: {
      type: "array",
      minItems: 4,
      maxItems: 4,
      items: { type: "string" },
    },
    conceptIds: { type: "array", items: { type: "string" } },
    rule: { type: "string" },
  }
  if (withLine) properties.line = { type: "integer" }
  return {
    type: "object",
    additionalProperties: false,
    required,
    properties,
  }
}

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return
  const text = fs.readFileSync(filePath, "utf8")
  const lines = text.split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line || line.startsWith("#")) continue
    const eq = line.indexOf("=")
    if (eq < 1) continue
    const key = line.slice(0, eq).trim()
    let value = line.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = value
  }
}

function argValue(name: string): string | undefined {
  const index = process.argv.indexOf(name)
  if (index === -1 || index + 1 >= process.argv.length) return undefined
  return process.argv[index + 1]
}

function hasFlag(name: string): boolean {
  return process.argv.indexOf(name) !== -1
}

function unique(ids: string[]): string[] {
  const out: string[] = []
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] && out.indexOf(ids[i]) === -1) out.push(ids[i])
  }
  return out
}

function choiceKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[¿?¡!.,;:]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function uniqueChoices(choices: string[]): boolean {
  const keys: string[] = []
  for (let i = 0; i < choices.length; i++) {
    const key = choiceKey(choices[i])
    if (!key || keys.indexOf(key) !== -1) return false
    keys.push(key)
  }
  return keys.length === 4
}

function lessonConceptIds(lessonNumber: number): string[] {
  const ids: string[] = []
  const def = LESSON_DEFS[lessonNumber]
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  for (let i = 0; i < overview.length; i++) {
    ids.push(overview[i].conceptId)
    const related = overview[i].related || []
    for (let j = 0; j < related.length; j++) ids.push(related[j].conceptId)
  }
  if (def) {
    for (let i = 0; i < def.pairs.length; i++) {
      const pairIds = def.pairs[i].conceptIds || []
      for (let j = 0; j < pairIds.length; j++) ids.push(pairIds[j])
    }
  }
  return unique(ids)
}

function lessonBrief(lessonNumber: number): string {
  const meta = getLessonMeta(lessonNumber)
  const def = LESSON_DEFS[lessonNumber]
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  const conceptIds = lessonConceptIds(lessonNumber)
  const concepts = conceptIds
    .map(function (id) {
      const concept = getConcept(id)
      if (!concept) return id
      return id + " — " + concept.label + ": " + concept.meaning
    })
    .join("\n")
  const phrases = def.pairs
    .map(function (pair) {
      return "- " + pair.es + " / " + pair.en
    })
    .join("\n")
  const words = overview
    .map(function (word) {
      return "- " + word.word + ": " + word.meaning
    })
    .join("\n")
  return [
    "Lesson " + meta.number + ": " + meta.theme,
    "Can-do: " + meta.canDo,
    "Grammar: " + meta.grammar,
    meta.assessment ? "This is an assessment lesson. Recycle language from the lessons this check covers." : "",
    "Chunks dialogue to avoid copying:\n" + def.dialogue,
    "Lesson words:\n" + words,
    "Practiced phrases:\n" + phrases,
    "Concept ids you may tag:\n" + concepts,
  ]
    .filter(Boolean)
    .join("\n\n")
}

function isQuestion(value: unknown, withLine: boolean): value is ListeningQuestion & { line?: number } {
  if (!value || typeof value !== "object") return false
  const question = value as ListeningQuestion & { line?: number }
  if (!question.prompt || !question.answer || !Array.isArray(question.choices)) return false
  if (question.choices.length !== 4) return false
  if (question.choices.indexOf(question.answer) === -1) return false
  if (!uniqueChoices(question.choices)) return false
  if (!Array.isArray(question.conceptIds) || question.conceptIds.length === 0) return false
  if (!question.rule) return false
  if (withLine && typeof question.line !== "number") return false
  return true
}

function validateScene(lessonNumber: number, scene: ListeningScene): string[] {
  const errors: string[] = []
  const allowed = lessonConceptIds(lessonNumber)
  if (!scene.setup) errors.push("missing setup")
  if (!scene.speakers || !scene.speakers.a || !scene.speakers.b) errors.push("missing speakers")
  if (!Array.isArray(scene.lines) || scene.lines.length < 8 || scene.lines.length > 12) {
    errors.push("need 8 to 12 lines")
  }
  const speakers = scene.lines || []
  const def = LESSON_DEFS[lessonNumber]
  if (def && speakers[0]) {
    const first = choiceKey(speakers[0].es)
    const opening = choiceKey(def.dialogue.split(/[.?!]/)[0] || "")
    if (first && opening && first === opening) {
      errors.push("first line copies the Chunks dialogue")
    }
  }
  for (let i = 0; i < speakers.length; i++) {
    const line = speakers[i]
    const expected = i % 2 === 0 ? "a" : "b"
    if (line.speaker !== expected) errors.push("line " + i + " should be speaker " + expected)
    if (!line.es || !line.en) errors.push("line " + i + " needs es and en")
    const missing = unknownTokens(lessonNumber, line.es || "")
    if (missing.length) errors.push("line " + i + " uses untaught words: " + missing.join(", "))
    if (/\bvosotros\b|\bvosotr[oa]s\b|\bordenador\b/i.test(line.es)) {
      errors.push("line " + i + " uses Spain Spanish")
    }
  }
  const questions: Array<[string, ListeningQuestion, boolean]> = [
    ["gist", scene.gist, false],
    ["detail", scene.detail, false],
    ["inference", scene.inference, false],
    ["ear", scene.ear, true],
    ["meaning", scene.meaning, true],
  ]
  for (let i = 0; i < questions.length; i++) {
    const name = questions[i][0]
    const question = questions[i][1]
    const withLine = questions[i][2]
    if (!isQuestion(question, withLine)) {
      errors.push(name + " is incomplete")
      continue
    }
    for (let j = 0; j < question.conceptIds.length; j++) {
      if (allowed.indexOf(question.conceptIds[j]) === -1 && !getConcept(question.conceptIds[j])) {
        errors.push(name + " tags unknown concept " + question.conceptIds[j])
      }
    }
  }
  if (scene.ear && scene.lines[scene.ear.line]) {
    if (scene.ear.answer !== scene.lines[scene.ear.line].es) {
      errors.push("ear answer must match the spoken line exactly")
    }
  } else {
    errors.push("ear line is out of range")
  }
  if (scene.meaning && scene.lines[scene.meaning.line]) {
    if (scene.meaning.answer !== scene.lines[scene.meaning.line].en) {
      errors.push("meaning answer must match that line's English")
    }
  } else {
    errors.push("meaning line is out of range")
  }
  if (!scene.dictation || !scene.lines[scene.dictation.line]) {
    errors.push("dictation line is out of range")
  } else if (!scene.dictation.conceptIds || scene.dictation.conceptIds.length === 0) {
    errors.push("dictation needs conceptIds")
  }
  return errors
}

function ensureChoice(question: ListeningQuestion, answer: string) {
  question.answer = answer
  if (question.choices.indexOf(answer) === -1) {
    question.choices[0] = answer
  }
  question.choices = unique(question.choices).slice(0, 4)
}

function repairLineIndex(scene: ListeningScene, line: number, match?: string): number {
  const last = scene.lines.length - 1
  if (line >= 0 && line <= last) {
    if (!match) return line
    const current = scene.lines[line]
    if (current.es === match || current.en === match) return line
  }
  const oneBased = line - 1
  if (oneBased >= 0 && oneBased <= last) {
    if (!match) return oneBased
    const current = scene.lines[oneBased]
    if (current.es === match || current.en === match) return oneBased
  }
  if (match) {
    for (let i = 0; i < scene.lines.length; i++) {
      if (scene.lines[i].es === match || scene.lines[i].en === match) return i
    }
  }
  if (line > last) return last
  if (line < 0) return 0
  return line
}

function repairScene(scene: ListeningScene): ListeningScene {
  scene.speakers.a.voice = "coral"
  scene.speakers.b.voice = "ash"
  if (scene.ear) {
    scene.ear.line = repairLineIndex(scene, scene.ear.line, scene.ear.answer)
    if (scene.lines[scene.ear.line]) {
      ensureChoice(scene.ear, scene.lines[scene.ear.line].es)
    }
  }
  if (scene.meaning) {
    scene.meaning.line = repairLineIndex(scene, scene.meaning.line, scene.meaning.answer)
    if (scene.lines[scene.meaning.line]) {
      ensureChoice(scene.meaning, scene.lines[scene.meaning.line].en)
    }
  }
  if (scene.dictation) {
    scene.dictation.line = repairLineIndex(scene, scene.dictation.line)
  }
  const questions = [scene.gist, scene.detail, scene.inference, scene.ear, scene.meaning]
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i]
    if (!question) continue
    if (question.answer) ensureChoice(question, question.answer)
  }
  return scene
}

function fillConceptIds(lessonNumber: number, scene: ListeningScene): ListeningScene {
  const fallback = lessonConceptIds(lessonNumber)
  const questions = [scene.gist, scene.detail, scene.inference, scene.ear, scene.meaning]
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i]
    if (!question) continue
    if (!question.conceptIds || question.conceptIds.length === 0) {
      question.conceptIds = fallback.slice(0, 2)
    }
  }
  if (scene.dictation && (!scene.dictation.conceptIds || scene.dictation.conceptIds.length === 0)) {
    scene.dictation.conceptIds = fallback.slice(0, 2)
  }
  return scene
}

async function writeLesson(openai: OpenAI, lessonNumber: number, force: boolean): Promise<ListeningScene> {
  const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
  if (!force && fs.existsSync(draftPath)) {
    const cached = JSON.parse(fs.readFileSync(draftPath, "utf8")) as ListeningScene
    const cachedErrors = validateScene(lessonNumber, cached)
    if (cachedErrors.length === 0) {
      console.log("lesson " + lessonNumber + ": using draft")
      return cached
    }
  }

  const model = process.env.OPENAI_SCENE_MODEL || "gpt-6.2-sol"
  let lastErrors: string[] = []
  for (let attempt = 1; attempt <= 3; attempt++) {
    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.7,
      response_format: {
        type: "json_schema",
        json_schema: SCENE_SCHEMA,
      },
      messages: [
        {
          role: "system",
          content: [
            "You write listening scenes for an adult Mexican Spanish tutor in Mexico City.",
            "Always write Mexican Spanish (es-MX). Use everyday Mexico City wording such as celular, platicar, rentar, departamento, ahorita, and computadora when those words fit.",
            "Keep every Spanish line inside words the learner already knows, the words this lesson teaches, or the most common everyday Spanish. Do not use later nouns such as museo, picnic, or aeropuerto unless this lesson teaches them.",
            "Do not use Spain Spanish: no vosotros, no ordenador, no vale as the default yes.",
            "Write one continuous two-person conversation. Each line must answer or continue the previous line.",
            "The conversation must actually use the lesson's core grammar and several of the practiced phrases. Do not write a generic chat that only mentions the theme.",
            "Invent a new situation. Do not retell the Chunks story with the same events.",
            "Stay in one situation from the first line to the last. The last line should close or continue that same situation.",
            "Do not jump topics just to insert a lesson phrase. Use the practiced words because the situation needs them.",
            "Keep the scene new. Do not copy the Chunks dialogue, and do not reuse its opening line or its opening situation.",
            "Gist, detail, and inference choices must be clearly different from each other. Do not repeat the same choice with only punctuation changed. Inference must follow from the lines in the order they were said.",
            "Speaker a uses voice coral. Speaker b uses voice ash. Give them Mexican first names.",
            "setup is one English sentence naming the place, the people, and this conversation's actual topic.",
            "Write 8 to 12 alternating lines. Start with speaker a.",
            "Every line needs natural Spanish and a natural English translation.",
            "gist, detail, and inference are English comprehension questions about the whole scene.",
            "Line indexes are 0-based. The first line is 0. The last line is lines.length - 1. Never use 1-based indexes.",
            "ear: the learner hears one Spanish line. answer must be exactly that line's es. Distractors are close Spanish near-misses.",
            "meaning: the learner hears one Spanish line. answer must be exactly that line's en. Distractors are close English near-misses.",
            "dictation.line is a different useful line from this same scene.",
            "Every question needs exactly 4 unique choices, and answer must be one of those choices.",
            "Tag conceptIds from the provided list.",
            "rule is one short English hint.",
            "Return only the JSON object.",
          ].join(" "),
        },
        {
          role: "user",
          content:
            lessonBrief(lessonNumber) +
            (lastErrors.length
              ? "\n\nThe previous draft failed these checks:\n- " + lastErrors.join("\n- ")
              : ""),
        },
      ],
    })
    const raw = completion.choices[0] && completion.choices[0].message
      ? completion.choices[0].message.content || "{}"
      : "{}"
    const scene = fillConceptIds(lessonNumber, repairScene(JSON.parse(raw) as ListeningScene))
    lastErrors = validateScene(lessonNumber, scene)
    if (lastErrors.length === 0) {
      fs.writeFileSync(draftPath, JSON.stringify(scene, null, 2) + "\n")
      console.log("lesson " + lessonNumber + ": wrote draft")
      return scene
    }
    fs.writeFileSync(
      path.join(DRAFT_DIR, lessonNumber + ".failed.json"),
      JSON.stringify(scene, null, 2) + "\n"
    )
    fs.writeFileSync(
      path.join(DRAFT_DIR, lessonNumber + ".errors.txt"),
      lastErrors.join("\n") + "\n"
    )
    console.log("lesson " + lessonNumber + " attempt " + attempt + ": " + lastErrors.join("; "))
  }
  throw new Error("Lesson " + lessonNumber + " failed: " + lastErrors.join("; "))
}

function writeListeningFile(scenes: Record<number, ListeningScene>) {
  const body = JSON.stringify(scenes, null, 2)
  const text =
    'import type { ListeningScene } from "./lesson-types"\n\n' +
    "/** A new two-person scene for the listening node of each lesson. */\n" +
    "export const LISTENING_SCENES: Record<number, ListeningScene> = " +
    body +
    "\n"
  fs.writeFileSync(OUT_FILE, text)
}

async function main() {
  loadEnvFile(path.join(ROOT, ".env.local"))
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured")
  }
  fs.mkdirSync(DRAFT_DIR, { recursive: true })

  const only = argValue("--lesson")
  const from = Number(argValue("--from") || "1")
  const to = Number(argValue("--to") || String(LESSONS[LESSONS.length - 1].number))
  const force = hasFlag("--force")
  const assembleOnly = hasFlag("--assemble")
  const numbers = only
    ? [Number(only)]
    : LESSONS.map(function (lesson) {
        return lesson.number
      }).filter(function (number) {
        return number >= from && number <= to
      })

  const openai = new OpenAI({ apiKey })
  const scenes: Record<number, ListeningScene> = {}
  const concurrency = Math.max(1, Number(argValue("--concurrency") || "3"))

  if (!assembleOnly) {
    let next = 0
    const worker = async function () {
      while (next < numbers.length) {
        const index = next
        next += 1
        const lessonNumber = numbers[index]
        try {
          scenes[lessonNumber] = await writeLesson(openai, lessonNumber, force)
        } catch (error) {
          console.error(error instanceof Error ? error.message : error)
        }
      }
    }
    const workers = []
    for (let i = 0; i < Math.min(concurrency, numbers.length); i++) {
      workers.push(worker())
    }
    await Promise.all(workers)
  }

  for (let i = 0; i < LESSONS.length; i++) {
    const lessonNumber = LESSONS[i].number
    const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
    if (!fs.existsSync(draftPath)) {
      if (assembleOnly || numbers.length === LESSONS.length) {
        throw new Error("Missing draft for lesson " + lessonNumber)
      }
      continue
    }
    const scene = JSON.parse(fs.readFileSync(draftPath, "utf8")) as ListeningScene
    const errors = validateScene(lessonNumber, scene)
    if (errors.length) {
      throw new Error("Lesson " + lessonNumber + " draft is invalid: " + errors.join("; "))
    }
    scenes[lessonNumber] = scene
  }

  if (Object.keys(scenes).length === LESSONS.length) {
    writeListeningFile(scenes)
    console.log("wrote " + OUT_FILE)
  } else {
    console.log("drafts ready; run again with --assemble after every lesson is written")
  }
}

main().catch(function (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
