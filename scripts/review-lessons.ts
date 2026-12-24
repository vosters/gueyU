import fs from "fs"
import path from "path"
import OpenAI from "openai"
import { LESSONS, getLessonMeta } from "../lib/tutor/curriculum"
import { LESSON_DEFS } from "../lib/tutor/lesson-data"
import { LESSON_OVERVIEWS } from "../lib/tutor/overviews"
import { LISTENING_SCENES } from "../lib/tutor/listening"
import { getConcept } from "../lib/tutor/concepts"
import { loadProjectEnv, lessonModel } from "../lib/tutor/openai-lesson"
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
    model: lessonModel(),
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
          "Flag any pair or grammar sentence that does not appear on the overview. The learner must see a production sentence before Chunks or Grammar tests it.",
          "Flag production examples, conversation prompts, conversation sample replies, and listening lines that use words the learner has not met yet, such as a later housing noun in an earlier lesson. Prefer previously taught words or the most common everyday Spanish.",
          "If the lesson teaches a verb, flag examples that stay only in the yo form. Examples should vary yo, tú, él/ella/usted, nosotros, and ellos.",
          "If the lesson teaches a verb, flag a missing required tense job: infinitive, present, preterite, imperfect, future, conditional, gerund, past participle, present subjunctive, imperfect subjunctive, affirmative command, and negative command. Haber and hay use their own jobs. Poder has no everyday command pair: the command slot should say that, and no puedas belongs with the subjunctive. Gustar skips commands.",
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
  const pedagogy = await reviewPedagogy(openai, lessonNumber)
  const issues = (parsed.issues || []).concat(pedagogy.issues || [])
  const errors = issues.filter(function (issue: { severity: string }) {
    return issue.severity === "error"
  }).length
  const overall =
    parsed.overall === "needs_revision" || pedagogy.overall === "needs_revision"
      ? "needs_revision"
      : "accurate"
  fs.writeFileSync(
    outPath,
    JSON.stringify({ overall, accuracy: parsed.overall, pedagogy: pedagogy.overall, issues }, null, 2) + "\n"
  )
  console.log(
    "lesson " +
      lessonNumber +
      ": " +
      overall +
      ", " +
      issues.length +
      " issues, " +
      errors +
      " errors"
  )
}

async function reviewPedagogy(openai: OpenAI, lessonNumber: number) {
  const completion = await openai.chat.completions.create({
    model: lessonModel(),
    response_format: {
      type: "json_schema",
      json_schema: REVIEW_SCHEMA,
    },
    messages: [
      {
        role: "system",
        content: [
          "You are an expert Mexican Spanish teacher reviewing whether one gueyU lesson is easy to understand and remember.",
          "Judge the Overview first. A good Overview names the choice, teaches each job in order, and uses paired near-miss examples.",
          "Fail the lesson if the Overview is a dump of sentences, if a contrast such as por versus para is not organized by jobs, if the voice is stiff or textbook, or if a common trap is missing.",
          "For por and para, look for exchange, cause, through, duration, destination, deadline, recipient, and purpose.",
          "If the lesson teaches a verb, the Overview should show the required tense jobs as related forms with natural examples that vary the subject. The app also shows a full conjugation table, so the examples should not stay only in the yo form.",
          "Fail production examples that rely on words from later lessons. Surrounding nouns should already be taught or be among the most common everyday words.",
          "Exercises should practice the same organized jobs, not introduce a new production sentence.",
          "severity error means the learner would struggle to remember or would practice the wrong organization. warning means a useful teaching improvement.",
          "If the lesson is clear enough to teach, overall is accurate even if there are warnings.",
          "Return JSON only.",
        ].join(" "),
      },
      {
        role: "user",
        content: "Review the teaching quality of this lesson.\n\n" + lessonPayload(lessonNumber),
      },
    ],
  })
  const raw =
    completion.choices[0] && completion.choices[0].message
      ? completion.choices[0].message.content || "{}"
      : "{}"
  return JSON.parse(raw)
}

async function main() {
  loadProjectEnv()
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
