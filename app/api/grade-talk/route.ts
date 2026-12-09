import OpenAI from "openai"
import { NextResponse } from "next/server"
import type { Grade, Verdict } from "@/lib/tutor/types"

const MAX_CHARS = 2000

interface GradeTalkBody {
  prompt?: unknown
  answer?: unknown
  rule?: unknown
  samples?: unknown
}

interface ModelGrade {
  verdict: Verdict
  score: number
  expected: string
  english: string
  tip: string
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter(function (item) {
      return typeof item === "string" && item.trim()
    })
    .map(function (item) {
      return (item as string).trim()
    })
}

function normalizeVerdict(value: unknown): Verdict {
  if (value === "correct" || value === "partial" || value === "incorrect") {
    return value
  }
  return "incorrect"
}

function normalizeScore(verdict: Verdict, score: unknown): number {
  if (typeof score === "number" && (score === 0 || score === 0.5 || score === 1)) {
    return score
  }
  if (verdict === "correct") return 1
  if (verdict === "partial") return 0.5
  return 0
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured" },
      { status: 503 }
    )
  }

  let body: GradeTalkBody
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const prompt = asString(body.prompt)
  const answer = asString(body.answer)
  const rule = asString(body.rule)
  const samples = asStringArray(body.samples)

  if (!prompt) {
    return NextResponse.json({ error: "prompt is required" }, { status: 400 })
  }
  if (!answer) {
    return NextResponse.json(
      {
        verdict: "unanswered",
        score: 0,
        expected: samples[0] || "",
        tip: "Write something in Spanish for this situation.",
        source: "ai",
      } satisfies Grade,
      { status: 200 }
    )
  }
  if (answer.length > MAX_CHARS) {
    return NextResponse.json(
      { error: `answer exceeds ${MAX_CHARS} characters` },
      { status: 400 }
    )
  }

  const openai = new OpenAI({ apiKey })
  const sampleBlock =
    samples.length > 0
      ? samples.map(function (item, index) {
          return index + 1 + ". " + item
        }).join("\n")
      : "(none)"

  try {
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_GRADE_MODEL || "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: [
            "You grade open-ended Mexican Spanish (es-MX) conversation practice for an adult learner.",
            "There is NO single correct script. Accept any reply that reasonably does what the prompt asks.",
            "Prefer meaning and usefulness over matching sample answers.",
            "Samples are only optional natural models, not required wording.",
            "Be fair to slang and informal register when the scene is casual (friends, CDMX vibe).",
            "Mark incorrect mainly when the answer is not Spanish, ignores the prompt, or is too broken to understand.",
            "Mark partial when the idea is there but grammar/meaning is shaky or only half the prompt is covered.",
            "Mark correct when the learner answered the prompt in understandable Spanish, even if wording differs from samples.",
            "tip: short, concrete coaching in English (1–3 sentences). Say what worked and one improvement if needed.",
            "expected: one natural Mexican Spanish rewrite that fits the prompt (not 'the only answer'). Prefer one short sentence when possible.",
            "english: natural English meaning of `expected` only — a flashcard front (short). Not a translation of the whole prompt.",
            "Return JSON only with keys: verdict, score, expected, english, tip.",
            "verdict must be correct | partial | incorrect.",
            "score must be 1 for correct, 0.5 for partial, 0 for incorrect.",
          ].join(" "),
        },
        {
          role: "user",
          content: [
            "Prompt:\n" + prompt,
            rule ? "Teaching note:\n" + rule : "",
            "Optional sample replies:\n" + sampleBlock,
            "Learner answer:\n" + answer,
          ]
            .filter(Boolean)
            .join("\n\n"),
        },
      ],
    })

    const raw = completion.choices[0]?.message?.content || "{}"
    const parsed = JSON.parse(raw) as Partial<ModelGrade>
    const verdict = normalizeVerdict(parsed.verdict)
    const grade: Grade = {
      verdict,
      score: normalizeScore(verdict, parsed.score),
      expected:
        asString(parsed.expected) || samples[0] || answer,
      english: asString(parsed.english) || undefined,
      tip:
        asString(parsed.tip) ||
        (verdict === "correct"
          ? "That works for this prompt."
          : "Try answering the full prompt in clear Mexican Spanish."),
      source: "ai",
    }
    return NextResponse.json(grade)
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Talk grading failed"
    console.error("[grade-talk]", message)
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
