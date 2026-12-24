import fs from "fs"
import path from "path"
import OpenAI from "openai"
import { LESSONS, getLessonMeta } from "../lib/tutor/curriculum"
import { LESSON_DEFS } from "../lib/tutor/lesson-data"
import { LESSON_OVERVIEWS } from "../lib/tutor/overviews"
import { LISTENING_SCENES } from "../lib/tutor/listening"
import { getConcept } from "../lib/tutor/concepts"
import type { OverviewWord } from "../lib/tutor/lesson-types"

const ROOT = path.resolve(__dirname, "..")
const REVIEW_DIR = path.join(ROOT, "data", "lesson-reviews")

const REVIEW_SCHEMA = {
  name: "lesson_review",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: ["overall", "issues"],
    properties: {
      overall: { type: "string", enum: ["accurate", "needs_revision"] },
      issues: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["severity", "area", "problem", "fix"],
          properties: {
            severity: { type: "string", enum: ["error", "warning"] },
            area: { type: "string" },
            problem: { type: "string" },
            fix: { type: "string" },
          },
        },
      },
    },
  },
} as const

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

function overviewConceptIds(words: OverviewWord[]): string[] {
  const ids: string[] = []
  const seen: Record<string, boolean> = {}
  for (let i = 0; i < words.length; i++) {
    if (!seen[words[i].conceptId]) {
      seen[words[i].conceptId] = true
      ids.push(words[i].conceptId)
    }
    const related = words[i].related || []
    for (let j = 0; j < related.length; j++) {
      if (!seen[related[j].conceptId]) {
        seen[related[j].conceptId] = true
        ids.push(related[j].conceptId)
      }
    }
  }
  return ids
}

function lessonPayload(lessonNumber: number): string {
  const meta = getLessonMeta(lessonNumber)
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  const def = LESSON_DEFS[lessonNumber]
  const scene = LISTENING_SCENES[lessonNumber]
  const concepts = overviewConceptIds(overview).map(function (id) {
    return getConcept(id) || { id, missing: true }
  })
  return JSON.stringify(
    {
      meta,
      overview,
      concepts,
      pack: {
        dialogue: def.dialogue,
        dialogueEn: def.dialogueEn,
        grammarRule: def.grammarRule,
        focusNotes: def.focusNotes,
        pairs: def.pairs,
        grammar: def.grammar,
        talk: def.talk,
      },
      listening: scene,
    },
    null,
    2
  )
}

async function reviewLesson(openai: OpenAI, lessonNumber: number, force: boolean) {
  const outPath = path.join(REVIEW_DIR, lessonNumber + ".json")
  if (!force && fs.existsSync(outPath)) {
    console.log("lesson " + lessonNumber + ": using review")
    return
  }
  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_SCENE_MODEL || "gpt-4o",
    temperature: 0.2,
    response_format: {
      type: "json_schema",
      json_schema: REVIEW_SCHEMA,
    },
    messages: [
      {
        role: "system",
        content: [
          "You are a careful Mexican Spanish teacher reviewing one gueyU lesson for an adult learner.",
          "Check accuracy of Spanish, English translations, grammar explanations, notes, examples, pairs, listening lines, and conversation prompts.",
          "Prefer Mexico City usage. Flag Spain-only defaults such as vosotros or ordenador.",
          "Flag oversimplifications that would teach the wrong contrast, such as treating quise as always meaning I tried.",
          "Flag translation errors, unnatural Spanish, wrong gender or agreement, and English that does not match the Spanish.",
          "Do not nitpick optional extra examples or harmless style. Report only real accuracy problems or teaching errors.",
          "severity error means the learner would learn something false or misleading. warning means a useful correction that is not a false rule.",
          "If the lesson is accurate enough to teach, overall is accurate even if there are warnings.",
          "Return JSON only.",
        ].join(" "),
      },
      {
        role: "user",
        content: "Review this lesson and suggest concrete fixes.\n\n" + lessonPayload(lessonNumber),
      },
    ],
  })
  const raw =
    completion.choices[0] && completion.choices[0].message
      ? completion.choices[0].message.content || "{}"
      : "{}"
  const parsed = JSON.parse(raw)
  fs.writeFileSync(outPath, JSON.stringify(parsed, null, 2) + "\n")
  const errors = (parsed.issues || []).filter(function (issue: { severity: string }) {
    return issue.severity === "error"
  }).length
  console.log(
    "lesson " +
      lessonNumber +
      ": " +
      parsed.overall +
      ", " +
      (parsed.issues || []).length +
      " issues, " +
      errors +
      " errors"
  )
}

async function main() {
  loadEnvFile(path.join(ROOT, ".env.local"))
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured")
  fs.mkdirSync(REVIEW_DIR, { recursive: true })

  const only = argValue("--lesson")
  const from = Number(argValue("--from") || "1")
  const to = Number(argValue("--to") || String(LESSONS[LESSONS.length - 1].number))
  const force = hasFlag("--force")
  const numbers = only
    ? [Number(only)]
    : LESSONS.map(function (lesson) {
        return lesson.number
      }).filter(function (number) {
        return number >= from && number <= to
      })

  const openai = new OpenAI({ apiKey })
  const concurrency = Math.max(1, Number(argValue("--concurrency") || "3"))
  let next = 0
  const worker = async function () {
    while (next < numbers.length) {
      const index = next
      next += 1
      const lessonNumber = numbers[index]
      try {
        await reviewLesson(openai, lessonNumber, force)
      } catch (error) {
        console.error(
          "lesson " + lessonNumber + " failed: " + (error instanceof Error ? error.message : error)
        )
      }
    }
  }
  const workers = []
  for (let i = 0; i < Math.min(concurrency, numbers.length); i++) workers.push(worker())
  await Promise.all(workers)
}

main().catch(function (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
