import type { Grade } from "./types"

function stripPunctuation(value: string): string {
  return value
    .toLowerCase()
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function stripAccents(value: string): string {
  return stripPunctuation(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function levenshtein(a: string, b: string): number {
  const rows = a.length
  const cols = b.length
  const row = Array.from({ length: cols + 1 }, function (_, index) {
    return index
  })
  for (let i = 1; i <= rows; i++) {
    let previous = row[0]
    row[0] = i
    for (let j = 1; j <= cols; j++) {
      const current = row[j]
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      row[j] = Math.min(previous + cost, row[j] + 1, row[j - 1] + 1)
      previous = current
    }
  }
  return row[cols]
}

export function gradeAnswer(input: string, accept: string[]): Grade {
  const expected = accept[0] || ""
  if (!input.trim()) {
    return { verdict: "unanswered", score: 0, expected }
  }

  const typed = stripPunctuation(input)
  const typedLoose = stripAccents(input)
  let accentOnly = false
  let closest = expected
  let closestDistance = Number.POSITIVE_INFINITY

  for (let i = 0; i < accept.length; i++) {
    const candidate = accept[i]
    if (stripPunctuation(candidate) === typed) {
      return { verdict: "correct", score: 1, expected: candidate }
    }
    if (stripAccents(candidate) === typedLoose) {
      accentOnly = true
      closest = candidate
    }
    const distance = levenshtein(typedLoose, stripAccents(candidate))
    if (distance < closestDistance) {
      closestDistance = distance
      if (!accentOnly) closest = candidate
    }
  }

  if (accentOnly) {
    return { verdict: "partial", score: 0.5, expected: closest }
  }
  if (closestDistance <= 2) {
    return { verdict: "partial", score: 0.5, expected: closest }
  }
  return { verdict: "incorrect", score: 0, expected }
}

export function gradeChoice(input: string, answer: string): Grade {
  if (!input.trim()) {
    return { verdict: "unanswered", score: 0, expected: answer }
  }
  if (stripPunctuation(input) === stripPunctuation(answer)) {
    return { verdict: "correct", score: 1, expected: answer }
  }
  return { verdict: "incorrect", score: 0, expected: answer }
}
