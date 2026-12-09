import type { Grade } from "./types"

/** Subject pronouns Spanish often drops when the verb already marks person. */
const LEADING_SUBJECT =
  /^(yo|tú|tu|usted|él|el|ella|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes)\s+/i

function stripPunctuation(value: string): string {
  return value
    .toLowerCase()
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function stripAccents(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function stripLeadingSubject(value: string): string {
  return value.replace(LEADING_SUBJECT, "").trim()
}

function hasLeadingSubject(value: string): boolean {
  return LEADING_SUBJECT.test(value)
}

/**
 * Allow omitting (or adding) an optional leading subject, but not swapping
 * one subject for another (él… vs ella…).
 */
function flexibleForms(normalized: string): string[] {
  const forms = [normalized]
  const without = stripLeadingSubject(normalized)
  if (without !== normalized) forms.push(without)
  return forms
}

function sameMeaning(typed: string, candidate: string): boolean {
  if (typed === candidate) return true

  const typedHasSubject = hasLeadingSubject(typed)
  const candHasSubject = hasLeadingSubject(candidate)

  // Different explicit subjects → not the same (él vs ella).
  if (typedHasSubject && candHasSubject && typed !== candidate) {
    const typedSubject = typed.match(LEADING_SUBJECT)
    const candSubject = candidate.match(LEADING_SUBJECT)
    if (
      typedSubject &&
      candSubject &&
      typedSubject[1].toLowerCase() !== candSubject[1].toLowerCase()
    ) {
      return false
    }
  }

  const typedForms = flexibleForms(typed)
  const candForms = flexibleForms(candidate)
  for (let i = 0; i < typedForms.length; i++) {
    for (let j = 0; j < candForms.length; j++) {
      if (typedForms[i] === candForms[j]) return true
    }
  }
  return false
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

function coreForDistance(value: string): string {
  return stripAccents(stripLeadingSubject(value))
}

export function gradeAnswer(input: string, accept: string[]): Grade {
  const expected = accept[0] || ""
  if (!input.trim()) {
    return { verdict: "unanswered", score: 0, expected }
  }

  const typed = stripPunctuation(input)
  const typedLoose = stripAccents(typed)
  let accentOnly = false
  let closest = expected
  let closestDistance = Number.POSITIVE_INFINITY

  for (let i = 0; i < accept.length; i++) {
    const candidate = accept[i]
    const cand = stripPunctuation(candidate)
    const candLoose = stripAccents(cand)

    if (sameMeaning(typed, cand)) {
      return { verdict: "correct", score: 1, expected: candidate }
    }
    if (sameMeaning(typedLoose, candLoose)) {
      accentOnly = true
      closest = candidate
    }

    const distance = Math.min(
      levenshtein(typedLoose, candLoose),
      levenshtein(coreForDistance(typed), coreForDistance(cand))
    )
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
