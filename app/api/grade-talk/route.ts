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
  mistakes?: unknown
  addressesPrompt?: unknown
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

function isToneAdvice(value: string): boolean {
  return /\b(positive|neutral language|negative language|instead of comparing|rather than comparing|unkind|rude|polite tone|not your father|not compare|instead of your father|describes your father|describe your sister)\b/i.test(
    value
  )
}

function sentenceCount(text: string): number {
  return text
    .split(/[.!?]+/)
    .map(function (part) {
      return part.trim()
    })
    .filter(Boolean).length
}

function isSentenceCountComplaint(value: string): boolean {
  return /sentence|oraci[oó]n/i.test(value)
}

function looksSpanish(value: string): boolean {
  const text = value.toLowerCase()
  if (/[áéíóúñ¿¡]/.test(text)) return true
  return /\b(el|la|los|las|de|que|se|me|mi|tu|es|está|un|una|y|no)\b/.test(text)
}

function contentWords(value: string): string[] {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, " ")
    .split(/\s+/)
    .filter(function (word) {
      return word.length > 3
    })
}

function isNotACorrection(value: string, prompt: string, answer: string): boolean {
  const text = value.toLowerCase().trim()
  if (!text) return true
  if (/^(describe|contesta|responde|explica|di cómo|write|answer)\b/.test(text)) return true
  const promptText = prompt.toLowerCase().replace(/[¿?¡!.]/g, "").trim()
  if (promptText && text.replace(/[¿?¡!.]/g, "").trim() === promptText) return true
  if (!looksSpanish(value)) return true
  const learner = contentWords(answer)
  if (learner.length === 0) return false
  const corrected = contentWords(value)
  let shared = 0
  for (let i = 0; i < learner.length; i++) {
    if (corrected.indexOf(learner[i]) !== -1) shared += 1
  }
  return shared === 0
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
    const requestGrade = function (extra: string) {
      return openai.chat.completions.create({
      model: process.env.OPENAI_GRADE_MODEL || "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: [
            "You grade open-ended Mexican Spanish (es-MX) conversation practice for an adult learner.",
            "There is NO single correct script. Accept any reply that reasonably does what the visible Prompt asks.",
            "Grade only the tasks written in the Prompt. Do not add extra required details from sample replies, language hints, or the lesson theme.",
            "If the Prompt asks for two things, both must appear for a correct verdict. If the Prompt asks for one thing, do not mark the reply down for omitting a sample's extra sentence.",
            "If the Prompt asks for al menos dos oraciones, a correct reply needs at least two Spanish sentences and must use the form the Prompt names. A question counts as a sentence. ¿Cómo me veo? Esta camisa me queda rara. is two sentences. One sentence is partial even when the idea is right. If the learner already wrote two sentences, do not mark the reply down for sentence count and do not say they need two sentences.",
            "Prefer meaning and usefulness over matching sample answers.",
            "Samples are only optional natural models, not required wording.",
            "A language hint describes useful Spanish. It is not an extra required task unless the Prompt itself asks for that content.",
            "Be fair to slang and informal register when the scene is casual (friends, CDMX vibe).",
            "Do not judge the learner's opinion or tone. Positive, negative, blunt, or unkind content is acceptable if it answers the prompt. Never ask the learner to use positive or neutral language. Comparing someone to a family member is a valid way to describe appearance. If the learner describes the person named in the prompt, addressesPrompt is true.",
            "Mark incorrect only when the answer is not Spanish, does not address the prompt, or is too broken to understand. A grammar mistake alone is not enough for incorrect when the idea is understandable.",
            "Mark partial when the learner addresses the prompt but the grammar or wording is shaky, or only part of the prompt is covered.",
            "Mark correct when the learner answered the prompt in understandable Spanish, even if wording differs from samples.",
            "tip: 1–3 English sentences. The first sentence must say why this verdict was given: whether the reply answers the prompt. Then say what was wrong in the Spanish. Do not give tone advice.",
            "expected: the learner's OWN sentences corrected into natural Mexican Spanish. Keep their meaning, opinion, and tone. Fix grammar, word choice, and agreement. Do not add a new sentence the learner did not write. Do not replace them with a different answer. Do not restate or translate the prompt. It must be a reply in Spanish, never an instruction such as 'Describe...' or 'Describe cómo...'.",
            "english: natural English meaning of that corrected Spanish reply. Not a translation of the prompt.",
            "mistakes: an array of short English notes, one for each language mistake in the learner's reply. Empty array if the Spanish is already fine.",
            "addressesPrompt: true when the learner talks about the subject the prompt asks about. Grammar errors do not make this false. If the prompt asks how your sister looks and the learner describes your sister, addressesPrompt is true even if the description is negative or uses resemblance.",
            "Return JSON only with keys: verdict, score, expected, english, tip, mistakes, addressesPrompt.",
            "verdict must be correct | partial | incorrect.",
            "score must be 1 for correct, 0.5 for partial, 0 for incorrect.",
            extra,
          ].join(" "),
        },
        {
          role: "user",
          content: [
            "Prompt:\n" + prompt,
            rule ? "Language hint (not an extra required task):\n" + rule : "",
            "Optional sample replies:\n" + sampleBlock,
            "Learner answer:\n" + answer,
          ]
            .filter(Boolean)
            .join("\n\n"),
        },
      ],
    })
    }

    let completion = await requestGrade("")
    let parsed = JSON.parse(completion.choices[0]?.message?.content || "{}") as Partial<ModelGrade>
    let expected = asString(parsed.expected)
    let english = asString(parsed.english)
    if (isNotACorrection(expected, prompt, answer)) {
      completion = await requestGrade(
        "Your previous expected was not a correction of the learner's own sentences. expected MUST keep the learner's meaning and only fix their Spanish. tip MUST explain why the verdict was given."
      )
      parsed = JSON.parse(completion.choices[0]?.message?.content || "{}") as Partial<ModelGrade>
      expected = asString(parsed.expected)
      english = asString(parsed.english)
    }
    let verdict = normalizeVerdict(parsed.verdict)
    let addressesPrompt = parsed.addressesPrompt !== false
    if (
      !addressesPrompt &&
      /c[oó]mo se ve|c[oó]mo te ves|how .* look/i.test(prompt) &&
      /\b(se ve|te ves|me veo|parece|pareces|parezco|se parece)\b/i.test(answer)
    ) {
      addressesPrompt = true
    }
    if (addressesPrompt && verdict === "incorrect" && looksSpanish(answer)) {
      verdict = "partial"
    }
    if (isNotACorrection(expected, prompt, answer)) {
      if (english && !isNotACorrection(english, prompt, answer)) {
        const swapped = expected
        expected = english
        english = looksSpanish(swapped) ? "" : swapped
      } else {
        expected = answer
        english = ""
      }
    }
    const needsTwoSentences = /al menos dos oraciones/i.test(prompt)
    const shortReply = needsTwoSentences && sentenceCount(answer) < 2
    const rawMistakes = asStringArray(parsed.mistakes)
    const mistakes = rawMistakes.filter(function (mistake) {
      if (isToneAdvice(mistake)) return false
      if (!shortReply && isSentenceCountComplaint(mistake)) return false
      return true
    })
    const modelTip = asString(parsed.tip)
      .split(/(?<=[.!?])\s+/)
      .filter(function (sentence) {
        if (isToneAdvice(sentence)) return false
        if (!shortReply && isSentenceCountComplaint(sentence)) return false
        return true
      })
      .join(" ")
    if (!shortReply && sentenceCount(expected) > sentenceCount(answer)) {
      expected = answer
    }
    const sentenceOnlyPartial =
      !shortReply &&
      verdict === "partial" &&
      mistakes.length === 0 &&
      looksSpanish(answer)
    if (sentenceOnlyPartial && addressesPrompt && looksSpanish(answer)) {
      verdict = "correct"
      parsed.score = 1
    }
    if (shortReply && verdict === "correct") {
      verdict = "partial"
    }
    if (verdict === "correct" && looksSpanish(answer)) {
      expected = answer
    }
    const reason = !addressesPrompt
      ? "This is marked " + verdict + " because it does not answer the prompt."
      : shortReply
        ? "This is marked partial because the prompt asks for at least two sentences."
        : verdict === "correct"
          ? "This answers the prompt."
          : "This answers the prompt, but the Spanish needs work."
    const grade: Grade = {
      verdict,
      score:
        shortReply || (verdict === "partial" && parsed.verdict === "incorrect")
          ? 0.5
          : normalizeScore(verdict, parsed.score),
      expected,
      english: english || undefined,
      mistakes,
      tip: modelTip ? reason + " " + modelTip : reason,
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
