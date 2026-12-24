import { getLessonMeta, NODE_LABELS, NODE_ORDER } from "./curriculum"
import { LESSON_DEFS } from "./lesson-data"
import type { LessonDef } from "./lesson-types"
import type { Exercise, LessonMeta, LessonNode, NodeKind } from "./types"
import type { OverviewWord, Pair } from "./lesson-types"
import { LESSON_OVERVIEWS } from "./overviews"
import { LISTENING_SCENES } from "./listening"
import type { ListeningQuestion, ListeningScene, TalkTurn } from "./lesson-types"
import { getConcept } from "./concepts"
import { dialogueClips, spokenDialogue } from "./dialogue"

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

function acceptForPair(pair: Pair): string[] {
  if (pair.accept && pair.accept.length > 0) {
    const answers = [pair.es]
    for (let i = 0; i < pair.accept.length; i++) {
      if (answers.indexOf(pair.accept[i]) === -1) answers.push(pair.accept[i])
    }
    return answers
  }
  return [pair.es]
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
      conceptIds: pair.conceptIds,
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
      conceptIds: pair.conceptIds,
    })
    exercises.push({
      id: lessonNumber + "-" + kind + "-prod-" + i,
      kind: "produce",
      prompt: pair.en,
      spanish: pair.es,
      accept: acceptForPair(pair),
      rule: pair.rule,
      conceptIds: pair.conceptIds,
    })
  }
  return exercises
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

function conceptHint(conceptIds: string[]): string | undefined {
  const bits: string[] = []
  for (let i = 0; i < conceptIds.length; i++) {
    const concept = getConcept(conceptIds[i])
    if (!concept) continue
    bits.push(concept.label + ": " + concept.meaning)
  }
  if (bits.length === 0) return undefined
  return bits.join(" ")
}

function talkHint(turn: TalkTurn): string | undefined {
  if (turn.rule && turn.rule.trim()) return turn.rule.trim()
  return conceptHint(turn.conceptIds)
}

function fallbackOverviewWords(meta: LessonMeta, def: LessonDef): OverviewWord[] {
  return [
    {
      conceptId: def.pairs[0] && def.pairs[0].conceptIds[0] ? def.pairs[0].conceptIds[0] : "lesson-" + meta.number,
      word: meta.grammar,
      meaning: def.grammarRule,
      examples: def.pairs.slice(0, 4).map(function (pair) {
        return { es: pair.es, en: pair.en }
      }),
    },
  ]
}

function overviewConceptIds(meta: LessonMeta, def: LessonDef): string[] {
  const words = LESSON_OVERVIEWS[meta.number]
  const ids: string[] = []
  function add(id: string) {
    if (id && ids.indexOf(id) === -1) ids.push(id)
  }
  if (words && words.length > 0) {
    for (let i = 0; i < words.length; i++) {
      add(words[i].conceptId)
      const related = words[i].related || []
      for (let j = 0; j < related.length; j++) add(related[j].conceptId)
    }
    return ids
  }
  for (let i = 0; i < def.pairs.length; i++) {
    const pairIds = def.pairs[i].conceptIds || []
    for (let j = 0; j < pairIds.length; j++) add(pairIds[j])
  }
  return ids
}

function buildOverview(meta: LessonMeta, def: LessonDef) {
  const words = LESSON_OVERVIEWS[meta.number]
  return {
    theme: meta.theme,
    canDo: meta.canDo,
    grammarFocus: meta.grammar,
    grammarRule: def.grammarRule,
    focusNotes: def.focusNotes,
    words: words && words.length > 0 ? words : fallbackOverviewWords(meta, def),
  }
}

function sceneText(scene: ListeningScene): string {
  return scene.lines
    .map(function (line) {
      return line.es
    })
    .join(" ")
}

function listeningChoice(
  lessonNumber: number,
  id: string,
  label: string,
  scene: ListeningScene,
  question: ListeningQuestion,
  scope: "scene" | "line",
  line?: number
): Exercise {
  const spoken =
    scope === "line" && line !== undefined ? scene.lines[line].es : sceneText(scene)
  return {
    id: lessonNumber + "-" + id,
    kind: "choice",
    prompt: question.prompt,
    spanish: spoken,
    speak: spoken,
    choices: shuffle(question.choices, lessonNumber + "-" + id),
    answer: question.answer,
    rule: question.rule,
    conceptIds: question.conceptIds,
    listening: {
      scene,
      label,
      scope,
      line,
      autoplay: scope === "line",
      transcript: "after",
    },
  }
}

function listeningExercises(lessonNumber: number): Exercise[] {
  const scene = LISTENING_SCENES[lessonNumber]
  if (!scene) {
    throw new Error("Missing listening scene " + lessonNumber)
  }
  const whole = sceneText(scene)
  const sceneIds: string[] = []
  const questions = [scene.gist, scene.detail, scene.inference, scene.ear, scene.meaning]
  for (let i = 0; i < questions.length; i++) {
    const ids = questions[i].conceptIds
    for (let j = 0; j < ids.length; j++) {
      if (sceneIds.indexOf(ids[j]) === -1) sceneIds.push(ids[j])
    }
  }
  const dict = scene.lines[scene.dictation.line]
  return [
    {
      id: lessonNumber + "-listen-scene",
      kind: "listen",
      prompt: "Listen to this new conversation. The text stays hidden.",
      spanish: whole,
      speak: whole,
      conceptIds: sceneIds,
      listening: {
        scene,
        label: "Listen",
        scope: "scene",
        autoplay: true,
        transcript: "after",
      },
    },
    listeningChoice(lessonNumber, "listen-gist", "Gist", scene, scene.gist, "scene"),
    listeningChoice(lessonNumber, "listen-detail", "Detail", scene, scene.detail, "scene"),
    listeningChoice(lessonNumber, "listen-inference", "Inference", scene, scene.inference, "scene"),
    listeningChoice(
      lessonNumber,
      "listen-ear",
      "Catch the form",
      scene,
      scene.ear,
      "line",
      scene.ear.line
    ),
    listeningChoice(
      lessonNumber,
      "listen-meaning",
      "Meaning",
      scene,
      scene.meaning,
      "line",
      scene.meaning.line
    ),
    {
      id: lessonNumber + "-listen-dict",
      kind: "dictation",
      prompt: "Type the sentence you hear.",
      spanish: dict.es,
      speak: dict.es,
      accept: scene.dictation.accept && scene.dictation.accept.length > 0 ? scene.dictation.accept : [dict.es],
      rule: scene.dictation.rule || conceptHint(scene.dictation.conceptIds),
      conceptIds: scene.dictation.conceptIds,
      listening: {
        scene,
        label: "Dictation",
        scope: "line",
        line: scene.dictation.line,
        autoplay: true,
        transcript: "after",
      },
    },
    {
      id: lessonNumber + "-listen-transcript",
      kind: "listen",
      prompt: "Now read the conversation.",
      spanish: whole,
      speak: whole,
      conceptIds: sceneIds,
      listening: {
        scene,
        label: "Transcript",
        scope: "scene",
        autoplay: false,
        transcript: "open",
      },
    },
  ]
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
        conceptIds: overviewConceptIds(meta, def),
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
        spanish: spokenDialogue(def.dialogue),
        speak: spokenDialogue(def.dialogue),
        speakClips: dialogueClips(def.dialogue),
        conceptIds: overviewConceptIds(meta, def),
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
        accept: acceptForPair(recall),
        rule: "Same scene, a bit later. " + (recall.rule || ""),
        conceptIds: recall.conceptIds,
      },
    ],
  })

  const grammarExercises: Exercise[] = [
    {
      id: lessonNumber + "-g-try",
      kind: "produce",
      prompt: def.grammar[0].en,
      spanish: def.grammar[0].es,
      accept: acceptForPair(def.grammar[0]),
      rule: ruleForPair(def, def.grammar[0]),
      conceptIds: def.grammar[0].conceptIds,
    },
  ]
  for (let i = 1; i < def.grammar.length; i++) {
    grammarExercises.push({
      id: lessonNumber + "-g-" + i,
      kind: "produce",
      prompt: def.grammar[i].en,
      spanish: def.grammar[i].es,
      accept: acceptForPair(def.grammar[i]),
      rule: ruleForPair(def, def.grammar[i]),
      conceptIds: def.grammar[i].conceptIds,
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
    exercises: listeningExercises(lessonNumber),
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
        rule: talkHint(turn),
        conceptIds: turn.conceptIds,
      }
    }),
  })

  nodes.push({
    id: lessonNumber + ":recap",
    lessonNumber,
    kind: "recap",
    title: "Recap",
    exercises: def.pairs.map(function (pair, index) {
      return {
        id: lessonNumber + "-recap-" + index,
        kind: "produce" as const,
        prompt: pair.en,
        spanish: pair.es,
        accept: acceptForPair(pair),
        rule: pair.rule,
        conceptIds: pair.conceptIds,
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
