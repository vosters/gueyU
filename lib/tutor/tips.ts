function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function stripArticles(value: string): string {
  return normalize(value)
    .replace(/\b(un|una|unos|unas|el|la|los|las)\b/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

function countMatches(value: string, pattern: RegExp): number {
  return (value.match(pattern) || []).length
}

/**
 * Build a learner-facing tip for a wrong/partial answer.
 * Prefer the exercise rule, then add a short pattern note when it helps.
 */
export function correctionTip(
  answer: string,
  expected: string,
  rule?: string
): string | null {
  const parts: string[] = []
  if (rule && rule.trim()) parts.push(rule.trim())

  const typed = normalize(answer)
  const target = normalize(expected)
  if (!typed || !target || typed === target) {
    return parts.length ? parts.join(" ") : null
  }

  const articleTip = articlePatternTip(typed, target)
  if (articleTip && parts.indexOf(articleTip) === -1) {
    // Avoid duplicating if the rule already covers articles heavily
    const ruleMentionsArticle =
      rule &&
      /\b(article|un\/una|el\/la|sin articulo|no article|con barba|con gafas)\b/i.test(
        rule
      )
    if (!ruleMentionsArticle) parts.push(articleTip)
  }

  const cliticTip = pronounPatternTip(typed, target)
  if (cliticTip && parts.indexOf(cliticTip) === -1) parts.push(cliticTip)

  if (parts.length === 0) {
    return "Compare the highlighted words. Match the correction’s wording and grammar on the next try."
  }
  return parts.join(" ")
}

function articlePatternTip(typed: string, target: string): string | null {
  if (stripArticles(typed) !== stripArticles(target)) return null

  const typedIndef = countMatches(typed, /\b(un|una|unos|unas)\b/g)
  const targetIndef = countMatches(target, /\b(un|una|unos|unas)\b/g)
  const typedDef = countMatches(typed, /\b(el|la|los|las)\b/g)
  const targetDef = countMatches(target, /\b(el|la|los|las)\b/g)

  if (typedIndef > targetIndef || typedDef > targetDef) {
    return "Spanish often drops the article after con with looks or body features (con barba, con gafas, con pelo corto) unless you mean one specific item."
  }
  if (typedIndef < targetIndef || typedDef < targetDef) {
    return "This phrase keeps the article (un/una/el/la). Use it for a countable or specific noun, not a general trait."
  }
  return "The wording matches once articles are ignored — check un/una/el/la against the correction."
}

function pronounPatternTip(typed: string, target: string): string | null {
  const typedPronouns = countMatches(typed, /\b(lo|la|le|los|las|les|me|te|se|nos)\b/g)
  const targetPronouns = countMatches(target, /\b(lo|la|le|los|las|les|me|te|se|nos)\b/g)
  if (typedPronouns === targetPronouns) return null
  if (stripArticles(typed.replace(/\b(lo|la|le|los|las|les|me|te|se|nos)\b/g, "")) ===
    stripArticles(target.replace(/\b(lo|la|le|los|las|les|me|te|se|nos)\b/g, ""))) {
    return "Watch object pronouns (lo/la/le, me/te/se). They usually go before a conjugated verb, or attached to an infinitive/gerund."
  }
  return null
}
