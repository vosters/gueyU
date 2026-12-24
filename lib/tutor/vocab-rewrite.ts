import fs from "fs"
import path from "path"
import OpenAI from "openai"
import { getLessonMeta } from "./curriculum"
import { LESSON_DEFS } from "./lesson-data"
import { LESSON_OVERVIEWS } from "./overviews"
import { CONCEPTS, getConcept, type Concept } from "./concepts"
import { loadProjectEnv, lessonModel } from "./openai-lesson"
import { unknownInLesson, unknownTalkPromptTokens, unknownTokens } from "./known-vocab"
import { LISTENING_SCENES } from "./listening"
import { MODULE_1 } from "./packs/module1"
import { MODULE_2 } from "./packs/module2"
import { MODULE_3 } from "./packs/module3"
import { MODULE_4 } from "./packs/module4"
import { MODULE_5 } from "./packs/module5"
import { REPAIR } from "./packs/repair"
import type { LessonDef, ListeningScene, OverviewWord, Pair, TalkTurn } from "./lesson-types"

const ROOT = process.cwd()
const DRAFT_DIR = path.join(ROOT, "data", "vocab-drafts")
const STATUS_PATH = path.join(ROOT, "data", "lesson-rewrites.json")

export interface LessonDraft {
  overview: OverviewWord[]
  concepts: Concept[]
  pack: {
    dialogue: string
    dialogueEn: string
    grammarRule: string
    focusNotes: string[]
    pairs: Pair[]
    grammar: Pair[]
    talk: TalkTurn[]
  }
  listening: ListeningScene
}

export interface LessonRewriteStatus {
  rewrittenAt: string
  vocabClear: boolean
}

const EXAMPLE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["es", "en"],
  properties: {
    es: { type: "string" },
    en: { type: "string" },
  },
} as const

const LESSON_SCHEMA = {
  name: "vocab_rewrite",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["overview", "concepts", "pack", "listening"],
    properties: {
      overview: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["conceptId", "word", "meaning", "decision", "note", "examples", "related"],
          properties: {
            conceptId: { type: "string" },
            word: { type: "string" },
            meaning: { type: "string" },
            decision: { type: "string" },
            note: { type: "string" },
            examples: { type: "array", minItems: 2, items: EXAMPLE_SCHEMA },
            related: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: false,
                required: ["conceptId", "form", "meaning", "note", "examples"],
                properties: {
                  conceptId: { type: "string" },
                  form: { type: "string" },
                  meaning: { type: "string" },
                  note: { type: "string" },
                  examples: { type: "array", minItems: 2, items: EXAMPLE_SCHEMA },
                },
              },
            },
          },
        },
      },
      concepts: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["id", "label", "kind", "meaning", "note", "introducedIn", "parentId", "relatedIds", "examples"],
          properties: {
            id: { type: "string" },
            label: { type: "string" },
            kind: { type: "string", enum: ["word", "phrase", "pattern", "contrast"] },
            meaning: { type: "string" },
            note: { type: "string" },
            introducedIn: { type: "number" },
            parentId: { type: "string" },
            relatedIds: { type: "array", items: { type: "string" } },
            examples: { type: "array", minItems: 2, items: EXAMPLE_SCHEMA },
          },
        },
      },
      pack: {
        type: "object",
        additionalProperties: false,
        required: ["dialogue", "dialogueEn", "grammarRule", "focusNotes", "pairs", "grammar", "talk"],
        properties: {
          dialogue: { type: "string" },
          dialogueEn: { type: "string" },
          grammarRule: { type: "string" },
          focusNotes: { type: "array", items: { type: "string" } },
          pairs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["es", "en", "rule", "conceptIds"],
              properties: {
                es: { type: "string" },
                en: { type: "string" },
                rule: { type: "string" },
                conceptIds: { type: "array", items: { type: "string" } },
              },
            },
          },
          grammar: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["es", "en", "rule", "conceptIds"],
              properties: {
                es: { type: "string" },
                en: { type: "string" },
                rule: { type: "string" },
                conceptIds: { type: "array", items: { type: "string" } },
              },
            },
          },
          talk: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["prompt", "accept", "rule", "conceptIds"],
              properties: {
                prompt: { type: "string" },
                accept: { type: "array", minItems: 2, maxItems: 2, items: { type: "string" } },
                rule: { type: "string" },
                conceptIds: { type: "array", items: { type: "string" } },
              },
            },
          },
        },
      },
      listening: {
        type: "object",
        additionalProperties: false,
        required: ["setup", "speakers", "lines", "gist", "detail", "inference", "ear", "meaning", "dictation"],
        properties: {
          setup: { type: "string" },
          speakers: {
            type: "object",
            additionalProperties: false,
            required: ["a", "b"],
            properties: {
              a: {
                type: "object",
                additionalProperties: false,
                required: ["name", "voice"],
                properties: { name: { type: "string" }, voice: { type: "string" } },
              },
              b: {
                type: "object",
                additionalProperties: false,
                required: ["name", "voice"],
                properties: { name: { type: "string" }, voice: { type: "string" } },
              },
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
          gist: {
            type: "object",
            additionalProperties: false,
            required: ["prompt", "answer", "choices", "conceptIds", "rule"],
            properties: {
              prompt: { type: "string" },
              answer: { type: "string" },
              choices: { type: "array", minItems: 4, maxItems: 4, items: { type: "string" } },
              conceptIds: { type: "array", items: { type: "string" } },
              rule: { type: "string" },
            },
          },
          detail: {
            type: "object",
            additionalProperties: false,
            required: ["prompt", "answer", "choices", "conceptIds", "rule"],
            properties: {
              prompt: { type: "string" },
              answer: { type: "string" },
              choices: { type: "array", minItems: 4, maxItems: 4, items: { type: "string" } },
              conceptIds: { type: "array", items: { type: "string" } },
              rule: { type: "string" },
            },
          },
          inference: {
            type: "object",
            additionalProperties: false,
            required: ["prompt", "answer", "choices", "conceptIds", "rule"],
            properties: {
              prompt: { type: "string" },
              answer: { type: "string" },
              choices: { type: "array", minItems: 4, maxItems: 4, items: { type: "string" } },
              conceptIds: { type: "array", items: { type: "string" } },
              rule: { type: "string" },
            },
          },
          ear: {
            type: "object",
            additionalProperties: false,
            required: ["prompt", "answer", "choices", "conceptIds", "rule", "line"],
            properties: {
              prompt: { type: "string" },
              answer: { type: "string" },
              choices: { type: "array", minItems: 4, maxItems: 4, items: { type: "string" } },
              conceptIds: { type: "array", items: { type: "string" } },
              rule: { type: "string" },
              line: { type: "integer" },
            },
          },
          meaning: {
            type: "object",
            additionalProperties: false,
            required: ["prompt", "answer", "choices", "conceptIds", "rule", "line"],
            properties: {
              prompt: { type: "string" },
              answer: { type: "string" },
              choices: { type: "array", minItems: 4, maxItems: 4, items: { type: "string" } },
              conceptIds: { type: "array", items: { type: "string" } },
              rule: { type: "string" },
              line: { type: "integer" },
            },
          },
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
    },
  },
} as const

function overviewIds(overview: OverviewWord[]): string[] {
  const ids: string[] = []
  function add(id: string) {
    if (id && ids.indexOf(id) === -1) ids.push(id)
  }
  for (let i = 0; i < overview.length; i++) {
    add(overview[i].conceptId)
    const related = overview[i].related || []
    for (let j = 0; j < related.length; j++) add(related[j].conceptId)
  }
  return ids
}

function overviewSentences(overview: OverviewWord[]): Record<string, boolean> {
  const seen: Record<string, boolean> = {}
  for (let i = 0; i < overview.length; i++) {
    const examples = overview[i].examples || []
    for (let j = 0; j < examples.length; j++) seen[examples[j].es] = true
    const related = overview[i].related || []
    for (let j = 0; j < related.length; j++) {
      const relatedExamples = related[j].examples || []
      for (let k = 0; k < relatedExamples.length; k++) seen[relatedExamples[k].es] = true
    }
  }
  return seen
}

function currentPayload(lessonNumber: number): string {
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  const def = LESSON_DEFS[lessonNumber]
  const ids = overviewIds(overview)
  return JSON.stringify(
    {
      meta: getLessonMeta(lessonNumber),
      overview,
      concepts: ids.map(function (id) {
        return getConcept(id) || { id, missing: true }
      }),
      pack: def,
      listening: LISTENING_SCENES[lessonNumber],
      untaught: unknownInLesson(lessonNumber),
    },
    null,
    2
  )
}

function draftUnknown(lessonNumber: number, draft: LessonDraft): string[] {
  const found: string[] = []
  function check(text: string) {
    const tokens = unknownTokens(lessonNumber, text)
    if (tokens.length) found.push(tokens.join(", ") + " — " + text)
  }
  const overview = draft.overview || []
  for (let i = 0; i < overview.length; i++) {
    const examples = overview[i].examples || []
    for (let j = 0; j < examples.length; j++) check(examples[j].es)
    const related = overview[i].related || []
    for (let j = 0; j < related.length; j++) {
      const relatedExamples = related[j].examples || []
      for (let k = 0; k < relatedExamples.length; k++) check(relatedExamples[k].es)
    }
  }
  check(draft.pack.dialogue)
  const pairs = draft.pack.pairs || []
  for (let i = 0; i < pairs.length; i++) check(pairs[i].es)
  const grammar = draft.pack.grammar || []
  for (let i = 0; i < grammar.length; i++) check(grammar[i].es)
  const concepts = draft.concepts || []
  for (let i = 0; i < concepts.length; i++) {
    const examples = concepts[i].examples || []
    for (let j = 0; j < examples.length; j++) check(examples[j].es)
  }
  const talk = (draft.pack && draft.pack.talk) || []
  for (let i = 0; i < talk.length; i++) {
    const promptTokens = unknownTalkPromptTokens(lessonNumber, talk[i].prompt || "")
    if (promptTokens.length) found.push(promptTokens.join(", ") + " — " + talk[i].prompt)
    const samples = talk[i].accept || []
    for (let j = 0; j < samples.length; j++) check(samples[j])
  }
  const lines = (draft.listening && draft.listening.lines) || []
  for (let i = 0; i < lines.length; i++) check(lines[i].es)
  return found
}

function placeholderDecision(value: string | undefined): boolean {
  const text = (value || "").trim().toLowerCase()
  return text === "keep" || text === "rewrite"
}

export function validateDraft(lessonNumber: number, draft: LessonDraft): string[] {
  const errors: string[] = []
  const seen = overviewSentences(draft.overview || [])
  const pairs = (draft.pack && draft.pack.pairs) || []
  const grammar = (draft.pack && draft.pack.grammar) || []
  for (let i = 0; i < pairs.length; i++) {
    if (!seen[pairs[i].es]) errors.push("pair missing from overview: " + pairs[i].es)
  }
  for (let i = 0; i < grammar.length; i++) {
    if (!seen[grammar[i].es]) errors.push("grammar missing from overview: " + grammar[i].es)
  }
  const overview = draft.overview || []
  for (let i = 0; i < overview.length; i++) {
    if (placeholderDecision(overview[i].decision)) {
      errors.push("overview decision is a placeholder: " + overview[i].word)
    }
  }
  if (!draft.listening || !draft.listening.lines || draft.listening.lines.length < 8) {
    errors.push("listening scene is missing")
  }
  const unknown = draftUnknown(lessonNumber, draft)
  for (let i = 0; i < unknown.length; i++) errors.push("untaught: " + unknown[i])
  return errors
}

function readStatus(): Record<string, LessonRewriteStatus> {
  if (!fs.existsSync(STATUS_PATH)) return {}
  try {
    return JSON.parse(fs.readFileSync(STATUS_PATH, "utf8")) as Record<string, LessonRewriteStatus>
  } catch {
    return {}
  }
}

function writeStatus(lessonNumber: number) {
  const status = readStatus()
  status[String(lessonNumber)] = {
    rewrittenAt: new Date().toISOString(),
    vocabClear: unknownInLesson(lessonNumber).length === 0,
  }
  fs.mkdirSync(path.dirname(STATUS_PATH), { recursive: true })
  fs.writeFileSync(STATUS_PATH, JSON.stringify(status, null, 2) + "\n")
}

export function lessonRewriteStatus(lessonNumber: number): LessonRewriteStatus | null {
  return readStatus()[String(lessonNumber)] || null
}

export function lessonAlreadyRewritten(lessonNumber: number): boolean {
  if (unknownInLesson(lessonNumber).length === 0) return true
  const status = lessonRewriteStatus(lessonNumber)
  return Boolean(status && status.vocabClear && unknownInLesson(lessonNumber).length === 0)
}

export function markLessonRewrittenIfClear(lessonNumber: number) {
  if (unknownInLesson(lessonNumber).length === 0) writeStatus(lessonNumber)
}

async function rewriteLesson(openai: OpenAI, lessonNumber: number, force: boolean): Promise<LessonDraft | null> {
  if (!force && unknownInLesson(lessonNumber).length === 0) return null
  fs.mkdirSync(DRAFT_DIR, { recursive: true })
  const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
  if (!force && fs.existsSync(draftPath)) {
    const cached = JSON.parse(fs.readFileSync(draftPath, "utf8")) as LessonDraft
    if (validateDraft(lessonNumber, cached).length === 0) return cached
  }

  let lastErrors: string[] = []
  for (let attempt = 1; attempt <= 3; attempt++) {
    const completion = await openai.chat.completions.create({
      model: lessonModel(),
      response_format: {
        type: "json_schema",
        json_schema: LESSON_SCHEMA,
      },
      messages: [
        {
          role: "system",
          content: [
            "You are an expert Mexican Spanish teacher revising one gueyU lesson.",
            "Keep the same lesson number, concept ids, overview card order, related forms, pair count, grammar count, and conversation turns.",
            "Rewrite only the Spanish and matching English that use words the learner has not met yet.",
            "Use previously taught words, this lesson's own targets, or the most common everyday Spanish such as casa, parque, café, viernes, pesos, boletos, banco, and amigo.",
            "Do not use later nouns such as depósito, salón, contador, or aeropuerto unless this lesson is teaching that word.",
            "Keep every pair and grammar sentence on the Overview.",
            "Keep each Overview decision as the memory hook the learner should remember. Never write keep or rewrite as the decision.",
            "Rewrite concept examples, conversation prompts, conversation sample replies, and listening lines that still use untaught words.",
            "Conversation prompts may use short instruction words such as imagina, responde, escribe, and oraciones. Sample replies and listening lines may not.",
            "Keep the listening scene as one continuous situation, with 8 to 12 alternating speaker lines, and keep gist, detail, inference, ear, meaning, and dictation aligned with the new lines.",
            "If the lesson teaches a verb, vary the subject across yo, tú, él/ella/usted, nosotros, and ellos.",
            "Write everyday es-MX. Return JSON only.",
          ].join(" "),
        },
        {
          role: "user",
          content:
            "Rewrite the untaught surrounding words in this lesson.\n\n" +
            currentPayload(lessonNumber) +
            (lastErrors.length ? "\n\nFix these problems:\n- " + lastErrors.slice(0, 40).join("\n- ") : ""),
        },
      ],
    })
    const raw =
      completion.choices[0] && completion.choices[0].message
        ? completion.choices[0].message.content || "{}"
        : "{}"
    const draft = JSON.parse(raw) as LessonDraft
    lastErrors = validateDraft(lessonNumber, draft)
    if (lastErrors.length === 0) {
      fs.writeFileSync(draftPath, JSON.stringify(draft, null, 2) + "\n")
      return draft
    }
  }
  throw new Error("Lesson " + lessonNumber + " vocab draft is invalid: " + lastErrors.slice(0, 12).join("; "))
}

function writeOverviews() {
  fs.writeFileSync(
    path.join(ROOT, "lib/tutor/overviews.ts"),
    "import type { OverviewWord } from \"./lesson-types\"\n\nexport const LESSON_OVERVIEWS: Record<number, OverviewWord[]> = " +
      JSON.stringify(LESSON_OVERVIEWS, null, 2) +
      "\n"
  )
}

function writeConcepts() {
  const src = fs.readFileSync(path.join(ROOT, "lib/tutor/concepts.ts"), "utf8")
  const start = src.indexOf("export const CONCEPTS: Concept[] = ")
  const end = src.indexOf("\nconst BY_ID")
  const next = src.slice(0, start) + "export const CONCEPTS: Concept[] = " + JSON.stringify(CONCEPTS, null, 2) + "\n" + src.slice(end)
  fs.writeFileSync(path.join(ROOT, "lib/tutor/concepts.ts"), next)
}

function writePack(file: string, exportName: string, data: Record<number, LessonDef>) {
  fs.writeFileSync(
    path.join(ROOT, file),
    "import type { LessonDef } from \"../lesson-types\"\n\nexport const " + exportName + ": Record<number, LessonDef> = " +
      JSON.stringify(data, null, 2) +
      "\n"
  )
}

function mergeConcepts(updates: Concept[]) {
  for (let i = 0; i < updates.length; i++) {
    const update = updates[i]
    let found = false
    for (let j = 0; j < CONCEPTS.length; j++) {
      if (CONCEPTS[j].id === update.id) {
        CONCEPTS[j] = update
        found = true
        break
      }
    }
    if (!found) CONCEPTS.push(update)
  }
}

function applyDraft(lessonNumber: number, draft: LessonDraft) {
  LESSON_OVERVIEWS[lessonNumber] = draft.overview
  mergeConcepts(draft.concepts)
  const next: LessonDef = {
    dialogue: draft.pack.dialogue,
    dialogueEn: draft.pack.dialogueEn,
    grammarRule: draft.pack.grammarRule,
    focusNotes: draft.pack.focusNotes,
    pairs: draft.pack.pairs,
    grammar: draft.pack.grammar,
    talk: draft.pack.talk,
  }
  LESSON_DEFS[lessonNumber] = next
  if (MODULE_1[lessonNumber]) MODULE_1[lessonNumber] = next
  if (MODULE_2[lessonNumber]) MODULE_2[lessonNumber] = next
  if (MODULE_3[lessonNumber]) MODULE_3[lessonNumber] = next
  if (MODULE_4[lessonNumber]) MODULE_4[lessonNumber] = next
  if (MODULE_5[lessonNumber]) MODULE_5[lessonNumber] = next
  if (REPAIR[lessonNumber]) REPAIR[lessonNumber] = next
  if (draft.listening) LISTENING_SCENES[lessonNumber] = draft.listening
}

function writeListening() {
  fs.writeFileSync(
    path.join(ROOT, "lib/tutor/listening.ts"),
    "import type { ListeningScene } from \"./lesson-types\"\n\n" +
      "/** A new two-person scene for the listening node of each lesson. */\n" +
      "export const LISTENING_SCENES: Record<number, ListeningScene> = " +
      JSON.stringify(LISTENING_SCENES, null, 2) +
      "\n"
  )
}

function persistPacks(lessonNumber: number) {
  if (MODULE_1[lessonNumber]) writePack("lib/tutor/packs/module1.ts", "MODULE_1", MODULE_1)
  if (MODULE_2[lessonNumber]) writePack("lib/tutor/packs/module2.ts", "MODULE_2", MODULE_2)
  if (MODULE_3[lessonNumber]) writePack("lib/tutor/packs/module3.ts", "MODULE_3", MODULE_3)
  if (MODULE_4[lessonNumber]) writePack("lib/tutor/packs/module4.ts", "MODULE_4", MODULE_4)
  if (MODULE_5[lessonNumber]) writePack("lib/tutor/packs/module5.ts", "MODULE_5", MODULE_5)
  if (REPAIR[lessonNumber]) writePack("lib/tutor/packs/repair.ts", "REPAIR", REPAIR)
}

export function applyLessonDraft(lessonNumber: number, draft: LessonDraft) {
  const errors = validateDraft(lessonNumber, draft)
  if (errors.length) {
    throw new Error("Lesson " + lessonNumber + " vocab draft is invalid: " + errors.slice(0, 12).join("; "))
  }
  applyDraft(lessonNumber, draft)
  writeOverviews()
  writeConcepts()
  persistPacks(lessonNumber)
  writeListening()
  const leftover = unknownInLesson(lessonNumber)
  if (leftover.length) {
    throw new Error(
      "Lesson " +
        lessonNumber +
        " still has untaught words after apply: " +
        leftover[0].tokens.join(", ") +
        " — " +
        leftover[0].where
    )
  }
  writeStatus(lessonNumber)
}

export async function draftLessonRewrite(lessonNumber: number, force: boolean): Promise<LessonDraft | null> {
  loadProjectEnv()
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured")
  const openai = new OpenAI({ apiKey })
  return rewriteLesson(openai, lessonNumber, force)
}
