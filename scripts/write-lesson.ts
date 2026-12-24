import fs from "fs"
import path from "path"
import OpenAI from "openai"
import { LESSONS, getLessonMeta } from "../lib/tutor/curriculum"
import { LESSON_DEFS } from "../lib/tutor/lesson-data"
import { LESSON_OVERVIEWS } from "../lib/tutor/overviews"
import { CONCEPTS, getConcept, type Concept } from "../lib/tutor/concepts"
import { loadProjectEnv, lessonModel } from "../lib/tutor/openai-lesson"
import { allowedForLesson, unknownTalkPromptTokens, unknownTokens } from "../lib/tutor/known-vocab"
import { conjugationTable, isVerbConcept } from "../lib/tutor/conjugations"
import { MODULE_1 } from "../lib/tutor/packs/module1"
import { MODULE_2 } from "../lib/tutor/packs/module2"
import { MODULE_3 } from "../lib/tutor/packs/module3"
import { MODULE_4 } from "../lib/tutor/packs/module4"
import { MODULE_5 } from "../lib/tutor/packs/module5"
import { REPAIR } from "../lib/tutor/packs/repair"
import type { LessonDef, OverviewWord, Pair, TalkTurn } from "../lib/tutor/lesson-types"

const ROOT = path.resolve(__dirname, "..")
const DRAFT_DIR = path.join(ROOT, "data", "lesson-drafts")

interface LessonDraft {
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
  name: "lesson_draft",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["overview", "concepts", "pack"],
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
    },
  },
} as const

function argValue(name: string): string | undefined {
  const index = process.argv.indexOf(name)
  if (index === -1 || index + 1 >= process.argv.length) return undefined
  return process.argv[index + 1]
}

function hasFlag(name: string): boolean {
  return process.argv.indexOf(name) !== -1
}

function emptyToUndef(value: string | undefined): string | undefined {
  if (!value || !value.trim()) return undefined
  return value.trim()
}

function tidyNote(value: string | undefined): string | undefined {
  const note = emptyToUndef(value)
  if (!note) return undefined
  const kept = note
    .split(/\n+/)
    .map(function (line) {
      return line.trim()
    })
    .filter(function (line) {
      return line && line.indexOf("•") !== 0 && line.indexOf("Compare:") !== 0
    })
  const cleaned = kept.join(" ").replace(/:\s*$/, ".").trim()
  return emptyToUndef(cleaned)
}

function cleanDraft(raw: LessonDraft): LessonDraft {
  const overview = raw.overview.map(function (word) {
    const next: OverviewWord = {
      conceptId: word.conceptId,
      word: word.word,
      meaning: word.meaning,
      examples: word.examples,
    }
    const decision = emptyToUndef(word.decision)
    const note = tidyNote(word.note)
    if (decision) next.decision = decision
    if (note) next.note = note
    if (word.related && word.related.length > 0) {
      next.related = word.related.map(function (related) {
        const item = {
          conceptId: related.conceptId,
          form: related.form,
          meaning: related.meaning,
          examples: related.examples,
        } as OverviewWord["related"] extends (infer R)[] | undefined ? R : never
        const relatedNote = tidyNote(related.note)
        if (relatedNote) item.note = relatedNote
        return item
      })
    }
    return next
  })
  const concepts = raw.concepts.map(function (concept) {
    const next: Concept = {
      id: concept.id,
      label: concept.label,
      kind: concept.kind,
      meaning: concept.meaning,
      introducedIn: concept.introducedIn,
      examples: concept.examples,
    }
    const note = emptyToUndef(concept.note)
    if (note) next.note = note
    const parentId = emptyToUndef(concept.parentId)
    if (parentId) next.parentId = parentId
    if (concept.relatedIds && concept.relatedIds.length > 0) next.relatedIds = concept.relatedIds
    return next
  })
  return { overview, concepts, pack: raw.pack }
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

function validateDraft(lessonNumber: number, draft: LessonDraft): string[] {
  const errors: string[] = []
  if (!draft.overview || draft.overview.length === 0) errors.push("overview is empty")
  const seen = overviewSentences(draft.overview || [])
  const ids = overviewIds(draft.overview || [])
  const pairs = (draft.pack && draft.pack.pairs) || []
  const grammar = (draft.pack && draft.pack.grammar) || []
  const talk = (draft.pack && draft.pack.talk) || []
  for (let i = 0; i < pairs.length; i++) {
    if (!seen[pairs[i].es]) errors.push("pair missing from overview: " + pairs[i].es)
    if (!pairs[i].conceptIds || pairs[i].conceptIds.length === 0) errors.push("pair missing conceptIds: " + pairs[i].es)
  }
  for (let i = 0; i < grammar.length; i++) {
    if (!seen[grammar[i].es]) errors.push("grammar missing from overview: " + grammar[i].es)
  }
  for (let i = 0; i < ids.length; i++) {
    let found = false
    for (let j = 0; j < talk.length; j++) {
      if ((talk[j].conceptIds || []).indexOf(ids[i]) !== -1) found = true
    }
    if (!found) errors.push("no conversation turn for " + ids[i])
  }
  for (let i = 0; i < talk.length; i++) {
    if (talk[i].prompt.indexOf("al menos dos oraciones") === -1) {
      errors.push("talk prompt missing al menos dos oraciones")
    }
  }
  const conceptIds: Record<string, boolean> = {}
  for (let i = 0; i < CONCEPTS.length; i++) conceptIds[CONCEPTS[i].id] = true
  for (let i = 0; i < (draft.concepts || []).length; i++) conceptIds[draft.concepts[i].id] = true
  for (let i = 0; i < ids.length; i++) {
    if (!conceptIds[ids[i]]) errors.push("overview concept missing from catalog: " + ids[i])
  }
  for (let i = 0; i < (draft.concepts || []).length; i++) {
    if (!draft.concepts[i].examples || draft.concepts[i].examples.length < 2) {
      errors.push("concept needs two examples: " + draft.concepts[i].id)
    }
  }
  if (lessonNumber === 18) {
    const blob = JSON.stringify(draft.overview).toLowerCase()
    if (blob.indexOf("caminamos por") === -1 && blob.indexOf("camino por") === -1 && blob.indexOf("paso por") === -1) {
      errors.push("por/para lesson needs a through-versus-destination pair")
    }
  }
  const allowed = allowedForLesson(lessonNumber)
  const draftTargets: Record<string, boolean> = {}
  for (let i = 0; i < (draft.overview || []).length; i++) {
    const word = draft.overview[i]
    word.word.split(/\s+/).forEach(function (part) {
      draftTargets[part.toLowerCase()] = true
    })
    const related = word.related || []
    for (let j = 0; j < related.length; j++) {
      related[j].form.split(/\s+/).forEach(function (part) {
        draftTargets[part.toLowerCase()] = true
      })
    }
  }
  function checkVocab(where: string, text: string) {
    const missing = unknownTokens(lessonNumber, text).filter(function (token) {
      return !allowed[token]
    })
    const still: string[] = []
    for (let i = 0; i < missing.length; i++) {
      if (!draftTargets[missing[i]]) still.push(missing[i])
    }
    if (still.length) errors.push("untaught words in " + where + ": " + still.join(", ") + " — " + text)
  }
  for (let i = 0; i < (draft.overview || []).length; i++) {
    const examples = draft.overview[i].examples || []
    for (let j = 0; j < examples.length; j++) checkVocab("overview", examples[j].es)
    const related = draft.overview[i].related || []
    for (let j = 0; j < related.length; j++) {
      const relatedExamples = related[j].examples || []
      for (let k = 0; k < relatedExamples.length; k++) checkVocab("related", relatedExamples[k].es)
    }
    if (isVerbConcept(draft.overview[i].conceptId) && conjugationTable(draft.overview[i].conceptId)) {
      const blob = examples
        .map(function (example) {
          return example.es.toLowerCase()
        })
        .join(" ")
      const persons = ["yo ", "tú ", "él ", "ella ", "usted ", "nosotros ", "ellos ", "ellas "]
      let hits = 0
      if (/\b(soy|estoy|tengo|voy|hago|puedo|quiero|digo)\b/.test(blob) || /\bme /.test(blob)) hits += 1
      if (/\b(eres|estás|estas|tienes|vas|haces|puedes|quieres|dices)\b/.test(blob) || /\bte /.test(blob)) hits += 1
      if (/\b(somos|estamos|tenemos|vamos|hacemos|podemos|queremos)\b/.test(blob) || /\bnos /.test(blob)) hits += 1
      if (/\b(son|están|estan|tienen|van|hacen|pueden|quieren|dicen)\b/.test(blob) || /\b(ellos|ellas)\b/.test(blob)) hits += 1
      if (hits < 2) errors.push("verb examples need more than one subject: " + draft.overview[i].word)
    }
  }
  for (let i = 0; i < pairs.length; i++) checkVocab("pair", pairs[i].es)
  for (let i = 0; i < grammar.length; i++) checkVocab("grammar", grammar[i].es)
  for (let i = 0; i < talk.length; i++) {
    const promptMissing = unknownTalkPromptTokens(lessonNumber, talk[i].prompt || "")
    if (promptMissing.length) {
      errors.push("untaught words in talk prompt: " + promptMissing.join(", ") + " — " + talk[i].prompt)
    }
    const samples = talk[i].accept || []
    for (let j = 0; j < samples.length; j++) checkVocab("talk sample", samples[j])
  }
  return errors
}

function currentPayload(lessonNumber: number): string {
  const meta = getLessonMeta(lessonNumber)
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  const def = LESSON_DEFS[lessonNumber]
  const ids = overviewIds(overview)
  const concepts = ids.map(function (id) {
    return getConcept(id) || { id, missing: true }
  })
  return JSON.stringify(
    {
      meta,
      overview,
      concepts,
      pack: def,
    },
    null,
    2
  )
}

function teacherPrompt(): string {
  return [
    "You are an expert Mexican Spanish teacher writing one gueyU lesson for an adult learner in Mexico City.",
    "Write explanations in clear, engaging English. Write Spanish in everyday es-MX. Do not use vosotros, ordenador, or vale as the default yes.",
    "The Overview is the teaching step. Organize it so the learner can remember the choice, then see the sentences the drills will ask for.",
    "Each overview card needs a short meaning, a decision line that names the choice or memory hook, an optional note, and at least two examples.",
    "Keep each note to one or two teaching sentences. Do not repeat the example table inside the note.",
    "Give every overview word and every related form its own conversation turn.",
    "A contrast lesson such as por versus para, ser versus estar, or preterite versus imperfect must be organized by the jobs of the choice. Put each job in related forms, and pair near-miss examples.",
    "For por and para, teach exchange, cause, through, duration, destination, deadline, recipient, and purpose. Include a through-versus-destination pair that uses already taught places, such as Voy para la casa versus Camino por el parque.",
    "Use only words the learner has already met in earlier lessons, the words this lesson is teaching, or the most common everyday Spanish. Do not use later-lesson nouns such as depósito, salón, or contador in an earlier lesson. Keep conversation prompts, sample replies, and any listening language inside that same vocabulary. Conversation prompts may use short instruction words such as imagina, responde, escribe, and oraciones.",
    "If the lesson teaches a verb as a concept, present stays on the parent card. Add related forms for infinitive, preterite, imperfect, future, conditional, gerund, past participle, present subjunctive, imperfect subjunctive, and commands. The Overview conjugation table is generated in the app, so the examples must still vary the subject: yo, tú, él/ella/usted, nosotros, and ellos/ellas/ustedes. Poder skips a fake affirmative command. Teach no puedas as negative subjunctive after que, not as a direct command. Gustar and doler skip commands. Haber and hay use their own jobs.",
    "Every concept needs at least two examples copied from the matching overview card or related form.",
    "Pude reports what was or was not possible on a specific occasion. It does not always mean someone tried.",
    "Use lo que for what or the thing that without a gendered noun. Use el que or la que when the noun is understood.",
    "Every pair and grammar sentence must appear as an overview example with its English gloss.",
    "Keep every existing concept id. Do not delete catalog concepts. You may add a child concept for a tense job or a missing idiom.",
    "Keep every existing overview word. Add missing required tense jobs as related forms with natural examples, then add matching pairs, grammar drills, and conversation turns.",
    "Reuse an existing concept when the same word or pattern already exists.",
    "pairs and grammar need conceptIds. talk needs one situated prompt for every overview word and related form, the exact words al menos dos oraciones, and two sample replies of at least two sentences.",
    "Do not dump every sentence into one undifferentiated list. Teach the job, then show the examples.",
    "Keep the lesson theme and can-do. You may improve the dialogue if the current one is thin.",
    "Return JSON only.",
  ].join(" ")
}

async function writeLesson(openai: OpenAI, lessonNumber: number, force: boolean): Promise<LessonDraft> {
  const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
  if (!force && fs.existsSync(draftPath)) {
    const cached = cleanDraft(JSON.parse(fs.readFileSync(draftPath, "utf8")) as LessonDraft)
    if (validateDraft(lessonNumber, cached).length === 0) {
      console.log("lesson " + lessonNumber + ": using draft")
      return cached
    }
  }

  const extra = argValue("--brief") || ""
  let lastErrors: string[] = []
  for (let attempt = 1; attempt <= 3; attempt++) {
    const completion = await openai.chat.completions.create({
      model: lessonModel(),
      response_format: {
        type: "json_schema",
        json_schema: LESSON_SCHEMA,
      },
      messages: [
        { role: "system", content: teacherPrompt() },
        {
          role: "user",
          content:
            "Revise this lesson so it teaches like an expert tutor. Keep the same lesson number and concept ids unless a required child concept is missing.\n\n" +
            currentPayload(lessonNumber) +
            "\n\nWords already allowed for this lesson include earlier lesson targets and common everyday Spanish. Prefer casa, parque, café, viernes, pesos, boletos, banco, and other taught words over later nouns.\n" +
            (extra ? "\n\nExtra brief:\n" + extra : "") +
            (lastErrors.length ? "\n\nFix these problems:\n- " + lastErrors.join("\n- ") : ""),
        },
      ],
    })
    const raw =
      completion.choices[0] && completion.choices[0].message
        ? completion.choices[0].message.content || "{}"
        : "{}"
    const draft = cleanDraft(JSON.parse(raw) as LessonDraft)
    fillConceptExamples(draft.overview, draft.concepts)
    lastErrors = validateDraft(lessonNumber, draft)
    if (lastErrors.length === 0) {
      fs.writeFileSync(draftPath, JSON.stringify(draft, null, 2) + "\n")
      console.log("lesson " + lessonNumber + ": wrote draft")
      return draft
    }
    console.log("lesson " + lessonNumber + ": retry " + attempt + " (" + lastErrors.length + " problems)")
  }
  throw new Error("Lesson " + lessonNumber + " draft is invalid: " + lastErrors.join("; "))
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

function examplesForConcept(overview: OverviewWord[], conceptId: string) {
  const found: { es: string; en: string }[] = []
  for (let i = 0; i < overview.length; i++) {
    if (overview[i].conceptId === conceptId) {
      const examples = overview[i].examples || []
      for (let j = 0; j < examples.length; j++) found.push(examples[j])
    }
    const related = overview[i].related || []
    for (let j = 0; j < related.length; j++) {
      if (related[j].conceptId === conceptId) {
        const examples = related[j].examples || []
        for (let k = 0; k < examples.length; k++) found.push(examples[k])
      }
    }
  }
  return found
}

function fillConceptExamples(overview: OverviewWord[], concepts: Concept[]) {
  for (let i = 0; i < concepts.length; i++) {
    if (concepts[i].examples && concepts[i].examples.length >= 2) continue
    const filled = examplesForConcept(overview, concepts[i].id)
    if (filled.length >= 2) concepts[i].examples = filled.slice(0, 4)
  }
}

function applyDraft(lessonNumber: number, draft: LessonDraft) {
  LESSON_OVERVIEWS[lessonNumber] = draft.overview
  fillConceptExamples(draft.overview, draft.concepts)
  mergeConcepts(draft.concepts)
  const current = LESSON_DEFS[lessonNumber]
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
  if (!current) throw new Error("Missing current lesson " + lessonNumber)
}

function persistPacks(lessonNumbers: number[]) {
  const files: Record<string, boolean> = {}
  for (let i = 0; i < lessonNumbers.length; i++) {
    const lessonNumber = lessonNumbers[i]
    if (MODULE_1[lessonNumber]) files["lib/tutor/packs/module1.ts"] = true
    if (MODULE_2[lessonNumber]) files["lib/tutor/packs/module2.ts"] = true
    if (MODULE_3[lessonNumber]) files["lib/tutor/packs/module3.ts"] = true
    if (MODULE_4[lessonNumber]) files["lib/tutor/packs/module4.ts"] = true
    if (MODULE_5[lessonNumber]) files["lib/tutor/packs/module5.ts"] = true
    if (REPAIR[lessonNumber]) files["lib/tutor/packs/repair.ts"] = true
  }
  if (files["lib/tutor/packs/module1.ts"]) writePack("lib/tutor/packs/module1.ts", "MODULE_1", MODULE_1)
  if (files["lib/tutor/packs/module2.ts"]) writePack("lib/tutor/packs/module2.ts", "MODULE_2", MODULE_2)
  if (files["lib/tutor/packs/module3.ts"]) writePack("lib/tutor/packs/module3.ts", "MODULE_3", MODULE_3)
  if (files["lib/tutor/packs/module4.ts"]) writePack("lib/tutor/packs/module4.ts", "MODULE_4", MODULE_4)
  if (files["lib/tutor/packs/module5.ts"]) writePack("lib/tutor/packs/module5.ts", "MODULE_5", MODULE_5)
  if (files["lib/tutor/packs/repair.ts"]) writePack("lib/tutor/packs/repair.ts", "REPAIR", REPAIR)
}

async function main() {
  loadProjectEnv()
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured")
  fs.mkdirSync(DRAFT_DIR, { recursive: true })

  const only = argValue("--lesson")
  const from = Number(argValue("--from") || "1")
  const to = Number(argValue("--to") || String(LESSONS[LESSONS.length - 1].number))
  const force = hasFlag("--force")
  const applyOnly = hasFlag("--apply-only")
  const numbers = only
    ? [Number(only)]
    : LESSONS.map(function (lesson) {
        return lesson.number
      }).filter(function (number) {
        return number >= from && number <= to
      })

  const openai = new OpenAI({ apiKey })
  const drafts: Record<number, LessonDraft> = {}
  if (!applyOnly) {
    for (let i = 0; i < numbers.length; i++) {
      drafts[numbers[i]] = await writeLesson(openai, numbers[i], force)
    }
  }

  if (!hasFlag("--apply") && !applyOnly) {
    console.log("draft ready; run with --apply to write the lesson files")
    return
  }

  for (let i = 0; i < numbers.length; i++) {
    const lessonNumber = numbers[i]
    const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
    const draft = drafts[lessonNumber] || cleanDraft(JSON.parse(fs.readFileSync(draftPath, "utf8")) as LessonDraft)
    const errors = validateDraft(lessonNumber, draft)
    if (errors.length) throw new Error("Lesson " + lessonNumber + " draft is invalid: " + errors.join("; "))
    applyDraft(lessonNumber, draft)
    console.log("applied lesson " + lessonNumber)
  }
  writeOverviews()
  writeConcepts()
  persistPacks(numbers)
}

main().catch(function (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
