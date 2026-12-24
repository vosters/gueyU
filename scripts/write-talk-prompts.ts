import fs from "fs"
import path from "path"
import OpenAI from "openai"
import { LESSONS, getLessonMeta } from "../lib/tutor/curriculum"
import { LESSON_DEFS } from "../lib/tutor/lesson-data"
import { LESSON_OVERVIEWS } from "../lib/tutor/overviews"
import { getConcept } from "../lib/tutor/concepts"
import type { OverviewWord, TalkTurn } from "../lib/tutor/lesson-types"
import { unknownTalkPromptTokens, unknownTokens } from "../lib/tutor/known-vocab"

const ROOT = path.resolve(__dirname, "..")
const DRAFT_DIR = path.join(ROOT, "data", "talk-drafts")

const TALK_SCHEMA = {
  name: "talk_turns",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["turns"],
    properties: {
      turns: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["conceptId", "prompt", "accept", "rule"],
          properties: {
            conceptId: { type: "string" },
            prompt: { type: "string" },
            accept: {
              type: "array",
              minItems: 2,
              maxItems: 2,
              items: { type: "string" },
            },
            rule: { type: "string" },
          },
        },
      },
    },
  },
} as const

interface ConceptBrief {
  conceptId: string
  form: string
  meaning: string
  note?: string
}

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/)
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

function overviewConcepts(lessonNumber: number): ConceptBrief[] {
  const words = LESSON_OVERVIEWS[lessonNumber] || []
  const out: ConceptBrief[] = []
  const seen: Record<string, boolean> = {}
  function add(conceptId: string, form: string, meaning: string, note?: string) {
    if (!conceptId) return
    const key = conceptId + "|" + form
    if (seen[key]) return
    seen[key] = true
    const concept = getConcept(conceptId)
    out.push({
      conceptId,
      form: form || (concept ? concept.label : conceptId),
      meaning: meaning || (concept ? concept.meaning : ""),
      note,
    })
  }
  for (let i = 0; i < words.length; i++) {
    const word: OverviewWord = words[i]
    add(word.conceptId, word.word, word.meaning, word.note)
    const related = word.related || []
    for (let j = 0; j < related.length; j++) {
      add(related[j].conceptId, related[j].form, related[j].meaning, related[j].note)
    }
  }
  return out
}

function sentenceCount(text: string): number {
  return text
    .split(/[.!?]+/)
    .map(function (part) {
      return part.trim()
    })
    .filter(Boolean).length
}

const SPANISH_NAMES: Record<string, string[]> = {
  preterite: ["preterito", "pretérito"],
  imperfect: ["imperfecto"],
  "object pronouns": ["pronombre", "pronombres", "lo", "la", "me", "te"],
  "affirmative commands": ["imperativo", "manda", "comando"],
  "negative commands": ["no ", "imperativo"],
  "he + participle": ["he ", "participio", "perfecto"],
  "había + participle": ["habia", "había", "participio"],
  "voy a / future": ["voy a", "futuro", "ire", "iré"],
  conditional: ["condicional"],
  "follow-up answers": ["contesta", "pregunta"],
  register: ["tu", "tú", "usted", "informal", "formal"],
  "Start here: choose the job": ["mismo", "conmigo", "mi", "mí"],
  "each other → nos / se": ["nos", "se", "uno al otro", "el uno"],
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function formTokens(form: string): string[] {
  return fold(form)
    .replace(/[¿?¡!…+→()]/g, " ")
    .split(/[\s/]+/)
    .filter(function (word) {
      return (
        word.length > 1 &&
        ["the", "and", "for", "start", "here", "choose", "job", "each", "other"].indexOf(word) === -1
      )
    })
}

function promptNamesForm(prompt: string, form: string): boolean {
  const text = fold(prompt)
  if (form.indexOf("con +") !== -1) return /\bcon\b/.test(text)
  const aliases = SPANISH_NAMES[form] || []
  for (let i = 0; i < aliases.length; i++) {
    if (text.indexOf(fold(aliases[i])) !== -1) return true
  }
  const cleaned = form.replace(/…/g, "").trim()
  if (cleaned && text.indexOf(fold(cleaned)) !== -1) return true
  const tokens = formTokens(form)
  if (tokens.length === 0) return true
  for (let i = 0; i < tokens.length; i++) {
    if (text.indexOf(tokens[i]) !== -1) return true
  }
  return false
}

function validateTurns(lessonNumber: number, turns: TalkTurn[]): string[] {
  const errors: string[] = []
  const needed = overviewConcepts(lessonNumber)
  if (turns.length !== needed.length) {
    errors.push("need one turn per overview concept")
  }
  const seen: Record<string, boolean> = {}
  for (let i = 0; i < turns.length; i++) {
    const turn = turns[i]
    const brief = needed[i]
    if (!turn.prompt) errors.push("turn " + i + " missing prompt")
    if (turn.prompt.indexOf("al menos dos oraciones") === -1) {
      errors.push("turn " + i + " must ask for at least two sentences")
    }
    if (brief && !promptNamesForm(turn.prompt, brief.form)) {
      errors.push("turn " + i + " must name the form " + brief.form)
    }
    if (!turn.accept || turn.accept.length < 2) errors.push("turn " + i + " needs two sample replies")
    for (let j = 0; j < (turn.accept || []).length; j++) {
      if (sentenceCount(turn.accept[j]) < 2) {
        errors.push("turn " + i + " sample " + j + " needs two sentences")
      }
    }
    const promptMissing = unknownTalkPromptTokens(lessonNumber, turn.prompt || "")
    if (promptMissing.length) {
      errors.push("turn " + i + " prompt uses untaught words: " + promptMissing.join(", "))
    }
    for (let j = 0; j < (turn.accept || []).length; j++) {
      const sampleMissing = unknownTokens(lessonNumber, turn.accept[j])
      if (sampleMissing.length) {
        errors.push("turn " + i + " sample " + j + " uses untaught words: " + sampleMissing.join(", "))
      }
    }
    if (!turn.rule) errors.push("turn " + i + " needs a hint")
    if (!turn.conceptIds || turn.conceptIds.length !== 1) {
      errors.push("turn " + i + " must tag exactly one concept")
    } else if (brief && turn.conceptIds[0] !== brief.conceptId) {
      errors.push("turn " + i + " concept order must follow the overview")
    }
    if (turn.conceptIds && turn.conceptIds[0]) seen[turn.conceptIds[0]] = true
  }
  return errors
}

function lessonBrief(lessonNumber: number): string {
  const meta = getLessonMeta(lessonNumber)
  const def = LESSON_DEFS[lessonNumber]
  const concepts = overviewConcepts(lessonNumber)
  return [
    "Lesson " + meta.number + ": " + meta.theme,
    "Can-do: " + meta.canDo,
    "Grammar: " + meta.grammar,
    "Current talk prompts, for tone only. Do not copy them:\n" +
      def.talk
        .map(function (turn) {
          return "- " + turn.prompt
        })
        .join("\n"),
    "Write one turn for each concept, in this order:\n" +
      concepts
        .map(function (concept, index) {
          return (
            index +
            1 +
            ". " +
            concept.conceptId +
            " | form: " +
            concept.form +
            (SPANISH_NAMES[concept.form]
              ? " | name in the prompt: " + SPANISH_NAMES[concept.form].join(" / ")
              : "") +
            " | meaning: " +
            concept.meaning +
            (concept.note ? " | note: " + concept.note : "")
          )
        })
        .join("\n"),
  ].join("\n\n")
}

async function writeLesson(openai: OpenAI, lessonNumber: number, force: boolean): Promise<TalkTurn[]> {
  const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
  if (!force && fs.existsSync(draftPath)) {
    const cached = JSON.parse(fs.readFileSync(draftPath, "utf8")) as TalkTurn[]
    if (validateTurns(lessonNumber, cached).length === 0) {
      console.log("lesson " + lessonNumber + ": using draft")
      return cached
    }
  }

  const model = process.env.OPENAI_SCENE_MODEL || "gpt-6.2-sol"
  let lastErrors: string[] = []
  for (let attempt = 1; attempt <= 3; attempt++) {
    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.6,
      response_format: {
        type: "json_schema",
        json_schema: TALK_SCHEMA,
      },
      messages: [
        {
          role: "system",
          content: [
            "You write conversation prompts for an adult Mexican Spanish tutor in Mexico City.",
            "Always write the prompt and sample replies in Mexican Spanish (es-MX).",
            "Do not use Spain Spanish such as vosotros or ordenador.",
            "Keep the prompt and both sample replies inside words the learner already knows, the words this lesson teaches, or the most common everyday Spanish.",
            "The prompt may use short instruction words such as imagina, responde, escribe, and oraciones. Sample replies may not use later nouns such as museo, picnic, or salsa unless this lesson teaches them.",
            "Write one situated prompt per concept, in the given order.",
            "Each prompt is a real situation, not 'write three sentences using this word'.",
            "Each prompt must tell the learner to write at least two sentences: include the exact words 'al menos dos oraciones'.",
            "Each prompt must name the Spanish form the learner has to use, and the learner must produce that form. Do not ask the learner to imagine someone else's reply.",
            "If the overview label is English, name the Spanish form instead, such as pretérito, imperfecto, pronombres, imperativo, he + participle, or condicional.",
            "If the same concept appears for different people or nearby forms, write a separate situation for each form.",
            "If the form is a question such as ¿Cómo me veo?, put the learner in the situation of asking it.",
            "If the form is 'con + feature', the prompt must include the word con and ask for a look such as con barba or con gafas, without an article after con.",
            "The learner should invent their own reply. Do not script the whole answer.",
            "accept must contain two different sample replies. Each sample must be at least two sentences, each ending with a period or question mark, and the sample itself must use the target form.",
            "rule is one short English hint about the form, not a full answer.",
            "conceptId must match the concept for that turn.",
            "Return only JSON.",
          ].join(" "),
        },
        {
          role: "user",
          content:
            lessonBrief(lessonNumber) +
            (lastErrors.length ? "\n\nFix these problems:\n- " + lastErrors.join("\n- ") : ""),
        },
      ],
    })
    const raw =
      completion.choices[0] && completion.choices[0].message
        ? completion.choices[0].message.content || "{}"
        : "{}"
    const parsed = JSON.parse(raw) as {
      turns: Array<{ conceptId: string; prompt: string; accept: string[]; rule: string }>
    }
    const rawTurns: TalkTurn[] = (parsed.turns || []).map(function (turn) {
      return {
        prompt: turn.prompt,
        accept: turn.accept,
        rule: turn.rule,
        conceptIds: [turn.conceptId],
      }
    })
    const needed = overviewConcepts(lessonNumber)
    const unused = rawTurns.slice()
    const turns: TalkTurn[] = []
    for (let i = 0; i < needed.length; i++) {
      let found = -1
      for (let j = 0; j < unused.length; j++) {
        if (unused[j].conceptIds[0] === needed[i].conceptId) {
          found = j
          break
        }
      }
      if (found === -1) continue
      turns.push(unused[found])
      unused.splice(found, 1)
    }
    const ordered = (turns.length === needed.length ? turns : rawTurns).map(function (turn, index) {
      return {
        prompt: turn.prompt,
        accept: turn.accept,
        rule: turn.rule,
        conceptIds: needed[index] ? [needed[index].conceptId] : turn.conceptIds,
      }
    })
    lastErrors = validateTurns(lessonNumber, ordered)
    if (lastErrors.length) {
      console.log(
        "lesson " +
          lessonNumber +
          " ids: " +
          rawTurns
            .map(function (turn) {
              return turn.conceptIds[0]
            })
            .join(", ")
      )
    }
    if (lastErrors.length === 0) {
      fs.writeFileSync(draftPath, JSON.stringify(ordered, null, 2) + "\n")
      console.log("lesson " + lessonNumber + ": wrote draft")
      return ordered
    }
    console.log("lesson " + lessonNumber + " attempt " + attempt + ": " + lastErrors.join("; "))
  }
  throw new Error("Lesson " + lessonNumber + " failed: " + lastErrors.join("; "))
}

function formatTurn(turn: TalkTurn): string {
  return (
    "      { prompt: " +
    JSON.stringify(turn.prompt) +
    ", accept: " +
    JSON.stringify(turn.accept) +
    ", rule: " +
    JSON.stringify(turn.rule) +
    ", conceptIds: " +
    JSON.stringify(turn.conceptIds) +
    " }"
  )
}

function replaceTalkBlocks(filePath: string, talks: Record<number, TalkTurn[]>) {
  let text = fs.readFileSync(filePath, "utf8")
  const lessonStarts: Array<{ number: number; index: number }> = []
  const startRe = /\n\s+(\d+):\s*\{/g
  let match: RegExpExecArray | null
  while ((match = startRe.exec(text))) {
    lessonStarts.push({ number: Number(match[1]), index: match.index })
  }
  for (let i = lessonStarts.length - 1; i >= 0; i--) {
    const lessonNumber = lessonStarts[i].number
    const turns = talks[lessonNumber]
    if (!turns) continue
    const from = lessonStarts[i].index
    const to = i + 1 < lessonStarts.length ? lessonStarts[i + 1].index : text.length
    const block = text.slice(from, to)
    const talkMatch = block.match(/\n\s+talk:\s*\[/)
    if (!talkMatch || talkMatch.index === undefined) {
      throw new Error("No talk block in lesson " + lessonNumber)
    }
    const talkStart = talkMatch.index
    const after = block.slice(talkStart)
    const open = after.indexOf("[")
    if (open === -1) {
      throw new Error("Could not find talk array in lesson " + lessonNumber)
    }
    let depth = 0
    let end = -1
    for (let cursor = open; cursor < after.length; cursor++) {
      const ch = after[cursor]
      if (ch === "[") depth += 1
      if (ch === "]") {
        depth -= 1
        if (depth === 0) {
          end = cursor
          break
        }
      }
    }
    if (end === -1) {
      throw new Error("Could not find end of talk in lesson " + lessonNumber)
    }
    const replacement =
      "\n    talk: [\n" +
      turns
        .map(function (turn) {
          return formatTurn(turn)
        })
        .join(",\n") +
      ",\n    ],"
    const comma = after[end + 1] === "," ? 1 : 0
    const nextBlock = block.slice(0, talkStart) + replacement + after.slice(end + 1 + comma)
    text = text.slice(0, from) + nextBlock + text.slice(to)
  }
  fs.writeFileSync(filePath, text)
}

function packPath(lessonNumber: number): string {
  const packs = ["repair.ts", "module1.ts", "module2.ts", "module3.ts", "module4.ts", "module5.ts"]
  const key = new RegExp("^  " + lessonNumber + ": \\{", "m")
  for (let i = 0; i < packs.length; i++) {
    const file = path.join(ROOT, "lib", "tutor", "packs", packs[i])
    if (key.test(fs.readFileSync(file, "utf8"))) return file
  }
  throw new Error("No pack file for lesson " + lessonNumber)
}

async function main() {
  loadEnvFile(path.join(ROOT, ".env.local"))
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured")
  fs.mkdirSync(DRAFT_DIR, { recursive: true })

  const only = argValue("--lesson")
  const from = Number(argValue("--from") || "1")
  const to = Number(argValue("--to") || String(LESSONS[LESSONS.length - 1].number))
  const force = hasFlag("--force")
  const applyOnly = hasFlag("--apply")
  const numbers = only
    ? [Number(only)]
    : LESSONS.map(function (lesson) {
        return lesson.number
      }).filter(function (number) {
        return number >= from && number <= to
      })

  const openai = new OpenAI({ apiKey })
  const talks: Record<number, TalkTurn[]> = {}
  if (!applyOnly) {
    const concurrency = Math.max(1, Number(argValue("--concurrency") || "3"))
    let next = 0
    const worker = async function () {
      while (next < numbers.length) {
        const index = next
        next += 1
        const lessonNumber = numbers[index]
        try {
          talks[lessonNumber] = await writeLesson(openai, lessonNumber, force)
        } catch (error) {
          console.error(error instanceof Error ? error.message : error)
        }
      }
    }
    const workers = []
    for (let i = 0; i < Math.min(concurrency, numbers.length); i++) workers.push(worker())
    await Promise.all(workers)
  }

  const applyNumbers = only || argValue("--from") || argValue("--to")
    ? numbers
    : LESSONS.map(function (lesson) {
        return lesson.number
      })

  for (let i = 0; i < applyNumbers.length; i++) {
    const lessonNumber = applyNumbers[i]
    const draftPath = path.join(DRAFT_DIR, lessonNumber + ".json")
    if (!fs.existsSync(draftPath)) continue
    const turns = JSON.parse(fs.readFileSync(draftPath, "utf8")) as TalkTurn[]
    const errors = validateTurns(lessonNumber, turns)
    if (errors.length) throw new Error("Lesson " + lessonNumber + " draft is invalid: " + errors.join("; "))
    talks[lessonNumber] = turns
  }

  if (!hasFlag("--apply") && (only || argValue("--from") || argValue("--to"))) {
    console.log("draft ready; run with --apply to write the module packs")
    return
  }
  if (!only && !argValue("--from") && !argValue("--to") && Object.keys(talks).length !== LESSONS.length) {
    console.log("drafts ready; run again with --apply after every lesson is written")
    return
  }

  const byFile: Record<string, Record<number, TalkTurn[]>> = {}
  for (let i = 0; i < applyNumbers.length; i++) {
    const lessonNumber = applyNumbers[i]
    if (!talks[lessonNumber]) continue
    const file = packPath(lessonNumber)
    if (!byFile[file]) byFile[file] = {}
    byFile[file][lessonNumber] = talks[lessonNumber]
  }
  const files = Object.keys(byFile)
  for (let i = 0; i < files.length; i++) {
    replaceTalkBlocks(files[i], byFile[files[i]])
    console.log("updated " + files[i])
  }
}

main().catch(function (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
