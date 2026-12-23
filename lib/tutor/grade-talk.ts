import type { Grade } from "./types"
import { gradeAnswer } from "./grade"

/** Grade an open conversation turn via the server (OpenAI). Falls back to local samples if the API fails. */
export async function gradeTalkAnswer(input: {
  prompt: string
  answer: string
  rule?: string
  samples?: string[]
}): Promise<Grade> {
  const samples = input.samples || []
  try {
    const response = await fetch("/api/grade-talk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: input.prompt,
        answer: input.answer,
        rule: input.rule,
        samples,
      }),
    })
    if (!response.ok) {
      throw new Error("grade-talk " + response.status)
    }
    const data = (await response.json()) as Grade
    return {
      verdict: data.verdict,
      score: data.score,
      expected: data.expected || samples[0] || "",
      english: data.english,
      tip: data.tip,
      mistakes: Array.isArray(data.mistakes) ? data.mistakes : undefined,
      source: "ai",
    }
  } catch {
    // Offline / API failure: only exact-ish sample matches count as correct.
    const local = gradeAnswer(input.answer, samples)
    return {
      ...local,
      tip:
        local.verdict === "correct"
          ? "Matched a sample reply (AI grading unavailable)."
          : "AI grading unavailable. For open conversation, any clear Spanish that answers the prompt can work — try again when online, or roughly match a sample.",
      source: "local",
    }
  }
}
