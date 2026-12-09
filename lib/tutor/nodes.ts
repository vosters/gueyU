import { getLessonMeta, NODE_LABELS, NODE_ORDER } from "./curriculum"
import { LESSON_DEFS } from "./lesson-data"
import type { LessonDef } from "./lesson-types"
import type { Exercise, LessonMeta, LessonNode, NodeKind } from "./types"
import type { Pair } from "./lesson-types"

function shuffle(items: string[], seed: string): string[] {
  const copy = items.slice()
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0
    const j = hash % (i + 1)
    const swap = copy[i]
    copy[i] = copy[j]
    copy[j] = swap
  }
  return copy
}

function recognizeChoices(correct: string, pool: string[], seed: string): string[] {
  const others = pool.filter(function (item) {
    return item !== correct
  })
  const choices = [correct]
  for (let i = 0; i < others.length && choices.length < 4; i++) {
    choices.push(others[i])
  }
  return shuffle(choices, seed)
}

function pairExercises(
  lessonNumber: number,
  kind: NodeKind,
  pairs: Pair[],
  pool: string[]
): Exercise[] {
  const exercises: Exercise[] = []
  for (let i = 0; i < pairs.length; i++) {
    const pair = pairs[i]
    exercises.push({
      id: lessonNumber + "-" + kind + "-hear-" + i,
      kind: "listen",
      prompt: "Listen. The text stays hidden.",
      spanish: pair.es,
      speak: pair.es,
    })
    exercises.push({
      id: lessonNumber + "-" + kind + "-rec-" + i,
      kind: "recognize",
      prompt: pair.es,
      speak: pair.es,
      spanish: pair.es,
      choices: recognizeChoices(pair.en, pool, lessonNumber + "-" + kind + "-" + i),
      answer: pair.en,
      rule: pair.rule,
    })
    exercises.push({
      id: lessonNumber + "-" + kind + "-prod-" + i,
      kind: "produce",
      prompt: pair.en,
      spanish: pair.es,
      accept: [pair.es],
      rule: pair.rule,
    })
  }
  return exercises
}

function uniqueRules(pairs: Pair[], limit: number): string[] {
  const seen: Record<string, boolean> = {}
  const rules: string[] = []
  for (let i = 0; i < pairs.length && rules.length < limit; i++) {
    const rule = (pairs[i].rule || "").trim()
    if (!rule || seen[rule]) continue
    seen[rule] = true
    rules.push(rule)
  }
  return rules
}

function normalizeKey(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:"""'`´]/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

/** Prefer the pair/grammar line’s own rule over the lesson-wide blurb. */
function ruleForPair(def: LessonDef, pair: Pair): string | undefined {
  if (pair.rule && pair.rule.trim()) return pair.rule.trim()
  const key = normalizeKey(pair.es)
  for (let i = 0; i < def.pairs.length; i++) {
    const other = def.pairs[i]
    if (!other.rule) continue
    if (normalizeKey(other.es) === key) return other.rule.trim()
    // Share idiom tips when the same lead pattern appears (se ve que…, parece que…).
    const lead = normalizeKey(other.es).split(" ").slice(0, 3).join(" ")
    if (lead && key.indexOf(lead) === 0 && other.rule) return other.rule.trim()
  }
  return undefined
}

function buildOverview(meta: LessonMeta, def: LessonDef) {
  return {
    theme: meta.theme,
    canDo: meta.canDo,
    grammarFocus: meta.grammar,
    grammarRule: def.grammarRule,
    watchFor: def.focusNotes && def.focusNotes.length > 0 ? def.focusNotes : undefined,
    patterns: uniqueRules(def.pairs, 8),
  }
}

export function buildLessonNodes(lessonNumber: number): LessonNode[] {
  const meta = getLessonMeta(lessonNumber)
  const def = LESSON_DEFS[lessonNumber]
  if (!def) {
    throw new Error("Missing lesson content " + lessonNumber)
  }
  const pool = def.pairs.map(function (pair) {
    return pair.en
  })
  const mid = Math.max(1, Math.ceil(def.pairs.length / 2))
  const first = def.pairs.slice(0, mid)
  const second = def.pairs.slice(mid)
  const nodes: LessonNode[] = []

  nodes.push({
    id: lessonNumber + ":overview",
    lessonNumber,
    kind: "overview",
    title: "Overview",
    exercises: [
      {
        id: lessonNumber + "-overview",
        kind: "note",
        prompt: meta.theme,
        overview: buildOverview(meta, def),
        rule: "Skim once. Next you’ll hear the phrases, then produce them with conjugations and idioms.",
      },
    ],
  })

  nodes.push({
    id: lessonNumber + ":chunks_a",
    lessonNumber,
    kind: "chunks_a",
    title: "Chunks A",
    exercises: [
      {
        id: lessonNumber + "-open",
        kind: "listen",
        prompt: "Cold open. Listen once before you see the words.",
        spanish: def.dialogue,
        speak: def.dialogue,
      },
      ...pairExercises(lessonNumber, "chunks_a", first, pool),
    ],
  })

  const recall = first[0]
  nodes.push({
    id: lessonNumber + ":chunks_b",
    lessonNumber,
    kind: "chunks_b",
    title: "Chunks B",
    exercises: [
      ...pairExercises(
        lessonNumber,
        "chunks_b",
        second.length > 0 ? second : first.slice(0, 1),
        pool
      ),
      {
        id: lessonNumber + "-recall",
        kind: "produce",
        prompt: recall.en,
        spanish: recall.es,
        accept: [recall.es],
        rule: "Same scene, a bit later. " + (recall.rule || ""),
      },
    ],
  })

  const grammarExercises: Exercise[] = [
    {
      id: lessonNumber + "-g-try",
      kind: "produce",
      prompt: def.grammar[0].en,
      spanish: def.grammar[0].es,
      accept: [def.grammar[0].es],
      rule: ruleForPair(def, def.grammar[0]),
    },
    {
      id: lessonNumber + "-g-rule",
      kind: "note",
      prompt: meta.grammar,
      spanish:
        def.grammarRule +
        (def.focusNotes && def.focusNotes.length
          ? "\n\n" +
            def.focusNotes
              .map(function (note) {
                return "• " + note
              })
              .join("\n")
          : ""),
      rule: "These are the patterns this theme drills. Idioms below matter as much as the core verbs.",
    },
  ]
  for (let i = 1; i < def.grammar.length; i++) {
    grammarExercises.push({
      id: lessonNumber + "-g-" + i,
      kind: "produce",
      prompt: def.grammar[i].en,
      spanish: def.grammar[i].es,
      accept: [def.grammar[i].es],
      rule: ruleForPair(def, def.grammar[i]),
    })
  }
  nodes.push({
    id: lessonNumber + ":grammar",
    lessonNumber,
    kind: "grammar",
    title: meta.grammar,
    exercises: grammarExercises,
  })

  nodes.push({
    id: lessonNumber + ":listening",
    lessonNumber,
    kind: "listening",
    title: "Listening",
    exercises: [
      {
        id: lessonNumber + "-listen-again",
        kind: "listen",
        prompt:
          "The same conversation, one more time. Answer before you open the text.",
        spanish: def.dialogue,
        speak: def.dialogue,
      },
      {
        id: lessonNumber + "-gist",
        kind: "choice",
        prompt: def.gist,
        choices: def.gistChoices,
        answer: def.gistAnswer,
        speak: def.dialogue,
      },
      {
        id: lessonNumber + "-detail",
        kind: "choice",
        prompt: def.detail,
        choices: def.detailChoices,
        answer: def.detailAnswer,
        speak: def.dialogue,
      },
      {
        id: lessonNumber + "-dict",
        kind: "dictation",
        prompt: "Type the sentence you hear.",
        spanish: def.pairs[0].es,
        speak: def.pairs[0].es,
        accept: [def.pairs[0].es],
      },
    ],
  })

  nodes.push({
    id: lessonNumber + ":conversation",
    lessonNumber,
    kind: "conversation",
    title: meta.canDo,
    exercises: def.talk.map(function (turn, index) {
      return {
        id: lessonNumber + "-talk-" + index,
        kind: "talk" as const,
        prompt: turn.prompt,
        spanish: turn.accept[0],
        accept: turn.accept,
        rule: turn.rule,
      }
    }),
  })

  const recapCount = Math.min(6, def.pairs.length)
  nodes.push({
    id: lessonNumber + ":recap",
    lessonNumber,
    kind: "recap",
    title: "Recap",
    exercises: def.pairs.slice(0, recapCount).map(function (pair, index) {
      return {
        id: lessonNumber + "-recap-" + index,
        kind: "produce" as const,
        prompt: pair.en,
        spanish: pair.es,
        accept: [pair.es],
        rule: pair.rule,
      }
    }),
  })

  return nodes
}

export function getNode(lessonNumber: number, kind: NodeKind): LessonNode {
  const nodes = buildLessonNodes(lessonNumber)
  const node = nodes.find(function (item) {
    return item.kind === kind
  })
  if (!node) {
    throw new Error("Missing node")
  }
  return node
}

export function nodeTitle(kind: NodeKind): string {
  return NODE_LABELS[kind]
}

export { NODE_ORDER }
