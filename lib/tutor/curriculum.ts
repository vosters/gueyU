import type { LessonMeta } from "./types"

export const MODULE_LABELS: Record<1 | 2 | 3, string> = {
  1: "Module 1 · A2 to B1",
  2: "Module 2 · B1",
  3: "Module 3 · B2",
}

export const NODE_ORDER = [
  "chunks_a",
  "chunks_b",
  "grammar",
  "listening",
  "conversation",
  "recap",
] as const

export const NODE_LABELS: Record<(typeof NODE_ORDER)[number], string> = {
  chunks_a: "Chunks A",
  chunks_b: "Chunks B",
  grammar: "Grammar",
  listening: "Listening",
  conversation: "Conversation",
  recap: "Recap",
}

export const LESSONS: LessonMeta[] = [
  { number: 1, module: 1, theme: "Appearance", grammar: "Parecer, verse, parecerse", canDo: "Describe how someone looks and how they seem.", seedStatus: "practiced_earlier" },
  { number: 2, module: 1, theme: "Housing and moving", grammar: "Quise vs. quería", canDo: "Talk about finding a place and what you wanted.", seedStatus: "practiced_earlier" },
  { number: 3, module: 1, theme: "Business", grammar: "Verb + infinitive", canDo: "Talk about decisions in your company.", seedStatus: "practiced_earlier" },
  { number: 4, module: 1, theme: "Dating and relationships", grammar: "Object pronouns", canDo: "Ask someone out and say what you want in a partner.", seedStatus: "in_progress" },
  { number: 5, module: 1, theme: "Emotions", grammar: "Subjunctive after emotions", canDo: "Say how you feel and what you hope.", seedStatus: "introduced" },
  { number: 6, module: 1, theme: "Daily life", grammar: "Preterite vs. imperfect", canDo: "Tell what happened and what you used to do.", seedStatus: "practiced_earlier" },
  { number: 7, module: 1, theme: "Cumulative review", grammar: "Conversation and assessment", canDo: "Hold a conversation with the language from lessons 1–6.", seedStatus: "not_started", assessment: true },
  { number: 8, module: 1, theme: "Travel", grammar: "Narrating experiences", canDo: "Tell a short story about a trip.", seedStatus: "not_started" },
  { number: 9, module: 1, theme: "Food and restaurants", grammar: "Requests and commands", canDo: "Order, ask for something, and handle the bill.", seedStatus: "not_started" },
  { number: 10, module: 1, theme: "Health and doctors", grammar: "Describing symptoms", canDo: "Explain what hurts and what you need.", seedStatus: "not_started" },
  { number: 11, module: 1, theme: "Technology and work", grammar: "Verb patterns", canDo: "Talk about your workday and your tools.", seedStatus: "not_started" },
  { number: 12, module: 1, theme: "Immigration and government", grammar: "Obligations and requirements", canDo: "Explain what you have to file and by when.", seedStatus: "not_started" },
  { number: 13, module: 1, theme: "Connectors", grammar: "Connecting complex thoughts", canDo: "Link ideas with aunque, por si, and para que.", seedStatus: "not_started" },
  { number: 14, module: 1, theme: "Cumulative assessment", grammar: "Review and conversation", canDo: "Show you can use the Module 1 language in conversation.", seedStatus: "not_started", assessment: true },
  { number: 15, module: 2, theme: "Friendships and social plans", grammar: "Por si / en caso de que", canDo: "Make plans and say what you are bringing just in case.", seedStatus: "not_started" },
  { number: 16, module: 2, theme: "Accidents and inconveniences", grammar: "Accidental se", canDo: "Say what got dropped, forgotten, or lost.", seedStatus: "not_started" },
  { number: 17, module: 2, theme: "Personal changes", grammar: "Ponerse, hacerse, volverse, convertirse en", canDo: "Describe how you or a situation changed.", seedStatus: "not_started" },
  { number: 18, module: 2, theme: "Opinions and beliefs", grammar: "Indicative vs. subjunctive", canDo: "Give an opinion and mark what is still uncertain.", seedStatus: "not_started" },
  { number: 19, module: 2, theme: "Childhood and memories", grammar: "Past storytelling", canDo: "Tell a memory with the right past tense.", seedStatus: "not_started" },
  { number: 20, module: 2, theme: "Life experiences", grammar: "Perfect tenses", canDo: "Say what you have done and what you had already done.", seedStatus: "not_started" },
  { number: 21, module: 2, theme: "Goals and ambitions", grammar: "Future and conditional", canDo: "Talk about plans and what you would do.", seedStatus: "not_started" },
  { number: 22, module: 2, theme: "Dating and desires", grammar: "Subjunctive", canDo: "Describe the person you are looking for.", seedStatus: "not_started" },
  { number: 23, module: 2, theme: "Negotiation", grammar: "Polite conditional", canDo: "Ask for a better price or a later date without sounding blunt.", seedStatus: "not_started" },
  { number: 24, module: 2, theme: "Problems and complaints", grammar: "Commands and pronouns", canDo: "Complain clearly and say what you want done.", seedStatus: "not_started" },
  { number: 25, module: 2, theme: "Money and banking", grammar: "Por vs. para", canDo: "Explain a payment, a deadline, and a reason.", seedStatus: "not_started" },
  { number: 26, module: 2, theme: "Mexican culture", grammar: "Idioms and slang", canDo: "Follow a casual conversation in Mexico City.", seedStatus: "not_started" },
  { number: 27, module: 2, theme: "Storytelling", grammar: "Connectors", canDo: "Tell a story with a beginning, a turn, and a result.", seedStatus: "not_started" },
  { number: 28, module: 2, theme: "B1 assessment", grammar: "All language skills", canDo: "Handle a B1 conversation across the topics so far.", seedStatus: "not_started", assessment: true },
  { number: 29, module: 3, theme: "Hypothetical situations", grammar: "Imperfect subjunctive", canDo: "Say what you would do if things were different.", seedStatus: "not_started" },
  { number: 30, module: 3, theme: "Regrets", grammar: "Conditional perfect", canDo: "Say what you would have done.", seedStatus: "not_started" },
  { number: 31, module: 3, theme: "Business strategy", grammar: "Complex argumentation", canDo: "Lay out a business decision with reasons and a caveat.", seedStatus: "not_started" },
  { number: 32, module: 3, theme: "Psychology and personality", grammar: "Nuanced vocabulary", canDo: "Describe how someone tends to react.", seedStatus: "not_started" },
  { number: 33, module: 3, theme: "Conflict and communication", grammar: "Reported speech", canDo: "Report what someone said and what you asked.", seedStatus: "not_started" },
  { number: 34, module: 3, theme: "Politics and society", grammar: "Balanced opinions", canDo: "Disagree without flattening the other side.", seedStatus: "not_started" },
  { number: 35, module: 3, theme: "Humor and sarcasm", grammar: "Implicit meaning", canDo: "Catch a joke and answer in the same register.", seedStatus: "not_started" },
  { number: 36, module: 3, theme: "Mexican slang", grammar: "Register", canDo: "Switch between a friend and a client.", seedStatus: "not_started" },
  { number: 37, module: 3, theme: "Native-speed listening", grammar: "Comprehension", canDo: "Follow a short story at a natural pace.", seedStatus: "not_started" },
  { number: 38, module: 3, theme: "Advanced storytelling", grammar: "Complex tense combinations", canDo: "Tell a story that moves between past layers.", seedStatus: "not_started" },
  { number: 39, module: 3, theme: "Professional communication", grammar: "Formal vs. informal", canDo: "Write and say the same point to a friend and to a partner.", seedStatus: "not_started" },
  { number: 40, module: 3, theme: "Debating", grammar: "Advanced connectors", canDo: "Concede a point and still hold your position.", seedStatus: "not_started" },
  { number: 41, module: 3, theme: "Spontaneous conversation", grammar: "Fluency", canDo: "Answer follow-up questions without stalling.", seedStatus: "not_started" },
  { number: 42, module: 3, theme: "B2 assessment", grammar: "All language skills", canDo: "Sustain a B2 conversation on work, life, and opinions.", seedStatus: "not_started", assessment: true },
]

export function getLessonMeta(number: number): LessonMeta {
  const lesson = LESSONS.find(function (item) {
    return item.number === number
  })
  if (!lesson) {
    throw new Error("Unknown lesson " + number)
  }
  return lesson
}
