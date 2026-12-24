import type { LessonMeta } from "./types"

export const MODULE_LABELS: Record<1 | 2 | 3 | 4 | 5 | 6, string> = {
  1: "Life situations",
  2: "Stories and plans",
  3: "Opinions and conversation",
  4: "Everyday words",
  5: "Idioms and set phrases",
  6: "Getting started",
}

export const NODE_ORDER = [
  "overview",
  "chunks_a",
  "chunks_b",
  "grammar",
  "listening",
  "conversation",
  "recap",
] as const

export const NODE_LABELS: Record<(typeof NODE_ORDER)[number], string> = {
  overview: "Overview",
  chunks_a: "Chunks A",
  chunks_b: "Chunks B",
  grammar: "Grammar",
  listening: "Listening",
  conversation: "Conversation",
  recap: "Recap",
}

export const LESSONS: LessonMeta[] = [
  { number: 1, module: 6, theme: "Ser, estar, and hay", grammar: "Identity, location, existence, and every tense of those verbs", canDo: "Say who you are, where you are, and what there is, in the tenses those verbs actually use.", seedStatus: "not_started" },
  { number: 2, module: 6, theme: "Tener and ir", grammar: "Have, have to, going, and every tense of those verbs", canDo: "Say what you have, what you have to do, and where you are going, across the tenses of tener and ir.", seedStatus: "not_started" },
  { number: 3, module: 6, theme: "Hacer, poder, querer, and gustar", grammar: "Do, can, want, like, and the required forms of those verbs", canDo: "Say what you do, what you can do, what you want, and what you like, in the required forms of those verbs.", seedStatus: "not_started" },
  { number: 4, module: 6, theme: "Question words", grammar: "Qué, quién, dónde, cuándo, cómo, cuánto, por qué", canDo: "Ask what, who, where, when, how, how much, and why.", seedStatus: "not_started" },
  { number: 5, module: 4, theme: "Greetings and reactions", grammar: "Set phrases", canDo: "Greet, ask, thank, and say goodbye.", seedStatus: "not_started" },
  { number: 6, module: 4, theme: "Passing people and apologizing", grammar: "Con permiso, perdón, lo siento", canDo: "Get past someone, hold a door, and choose the right sorry.", seedStatus: "not_started" },
  { number: 7, module: 4, theme: "Everyday verbs", grammar: "Common verbs in every required tense", canDo: "Say, look, find, put, help, buy, and eat, in the tenses those verbs actually use.", seedStatus: "not_started" },
  { number: 8, module: 4, theme: "Quantity, time, and place", grammar: "Small words that change the sentence", canDo: "Say too much, still, soon, and where something is.", seedStatus: "not_started" },
  { number: 9, module: 4, theme: "Family and people", grammar: "Possessives and family nouns", canDo: "Talk about your family and the people around you.", seedStatus: "not_started" },
  { number: 10, module: 4, theme: "Home and daily things", grammar: "Gender of everyday nouns", canDo: "Name the things you use at home and on the way out.", seedStatus: "not_started" },
  { number: 11, module: 4, theme: "Describing people", grammar: "Adjective agreement", canDo: "Describe how someone looks and how they are today.", seedStatus: "not_started" },
  { number: 12, module: 4, theme: "Describing things", grammar: "Ser and estar with adjectives", canDo: "Say what something is like, and whether you are sure.", seedStatus: "not_started" },
  { number: 13, module: 4, theme: "More common adjectives", grammar: "Último, próximo, and malo", canDo: "Say last, next, bad, correct, and together.", seedStatus: "not_started" },
  { number: 14, module: 4, theme: "Colors and states", grammar: "Colors after the noun", canDo: "Name a color and say whether a place is open or closed.", seedStatus: "not_started" },
  { number: 15, module: 4, theme: "Praise and character", grammar: "Adjectives of opinion", canDo: "Praise something and describe how a person comes across.", seedStatus: "not_started" },
  { number: 16, module: 4, theme: "Judgment and state", grammar: "Estar perdido, ser oficial", canDo: "Say what is true, wrong, ready, or risky.", seedStatus: "not_started" },
  { number: 17, module: 4, theme: "Everyday words assessment", grammar: "Everyday words", canDo: "Use the everyday words from this module in a short conversation.", seedStatus: "not_started", assessment: true },
  { number: 18, module: 2, theme: "Por and para", grammar: "Por vs. para", canDo: "Choose por or para for exchange, cause, a route or stop, duration, destination, deadline, recipient, and purpose.", seedStatus: "not_started" },
  { number: 19, module: 1, theme: "Daily life", grammar: "Preterite vs. imperfect", canDo: "Tell what happened and what you used to do.", seedStatus: "not_started" },
  { number: 20, module: 1, theme: "Appearance", grammar: "Parecer, verse, parecerse", canDo: "Describe how someone looks and how they seem.", seedStatus: "not_started" },
  { number: 21, module: 1, theme: "Housing and moving", grammar: "Quise vs. quería", canDo: "Talk about finding a place and what you wanted.", seedStatus: "not_started" },
  { number: 22, module: 1, theme: "Business", grammar: "Verb + infinitive", canDo: "Talk about decisions in your company.", seedStatus: "not_started" },
  { number: 23, module: 1, theme: "Dating and relationships", grammar: "Object pronouns", canDo: "Ask someone out and say what you want in a partner.", seedStatus: "not_started" },
  { number: 24, module: 1, theme: "Emotions", grammar: "Subjunctive after emotions", canDo: "Say how you feel and what you hope.", seedStatus: "not_started" },
  { number: 25, module: 1, theme: "Cumulative review", grammar: "Conversation and assessment", canDo: "Hold a conversation with the language from lessons 19–24.", seedStatus: "not_started", assessment: true },
  { number: 26, module: 1, theme: "Travel", grammar: "Narrating experiences", canDo: "Tell a short story about a trip.", seedStatus: "not_started" },
  { number: 27, module: 1, theme: "Food and restaurants", grammar: "Requests and commands", canDo: "Order, ask for something, and handle the bill.", seedStatus: "not_started" },
  { number: 28, module: 1, theme: "Health and doctors", grammar: "Describing symptoms", canDo: "Explain what hurts and what you need.", seedStatus: "not_started" },
  { number: 29, module: 1, theme: "Technology and work", grammar: "Verb patterns", canDo: "Talk about your workday and your tools.", seedStatus: "not_started" },
  { number: 30, module: 1, theme: "Immigration and government", grammar: "Obligations and requirements", canDo: "Explain what you have to file and by when.", seedStatus: "not_started" },
  { number: 31, module: 1, theme: "Connectors", grammar: "Connecting complex thoughts", canDo: "Link ideas with aunque, por si, and para que.", seedStatus: "not_started" },
  { number: 32, module: 1, theme: "Cumulative assessment", grammar: "Review and conversation", canDo: "Show you can use the life-situation language in conversation.", seedStatus: "not_started", assessment: true },
  { number: 33, module: 2, theme: "Friendships and social plans", grammar: "Por si / en caso de que", canDo: "Make plans and say what you are bringing just in case.", seedStatus: "not_started" },
  { number: 34, module: 2, theme: "Accidents and inconveniences", grammar: "Accidental se", canDo: "Say what got dropped, forgotten, or lost.", seedStatus: "not_started" },
  { number: 35, module: 2, theme: "Personal changes", grammar: "Ponerse, hacerse, volverse, convertirse en", canDo: "Describe how you or a situation changed.", seedStatus: "not_started" },
  { number: 36, module: 2, theme: "Opinions and beliefs", grammar: "Indicative vs. subjunctive", canDo: "Give an opinion and mark what is still uncertain.", seedStatus: "not_started" },
  { number: 37, module: 2, theme: "Childhood and memories", grammar: "Past storytelling", canDo: "Tell a memory with the right past tense.", seedStatus: "not_started" },
  { number: 38, module: 2, theme: "Life experiences", grammar: "Perfect tenses", canDo: "Say what you have done and what you had already done.", seedStatus: "not_started" },
  { number: 39, module: 2, theme: "Goals and ambitions", grammar: "Future and conditional", canDo: "Talk about plans and what you would do.", seedStatus: "not_started" },
  { number: 40, module: 2, theme: "Dating and desires", grammar: "Subjunctive", canDo: "Describe the person you are looking for.", seedStatus: "not_started" },
  { number: 41, module: 2, theme: "Negotiation", grammar: "Polite conditional", canDo: "Ask for a better price or a later date without sounding blunt.", seedStatus: "not_started" },
  { number: 42, module: 2, theme: "Problems and complaints", grammar: "Commands and pronouns", canDo: "Complain clearly and say what you want done.", seedStatus: "not_started" },
  { number: 43, module: 2, theme: "Mexican culture", grammar: "Idioms and slang", canDo: "Follow a casual conversation in Mexico City.", seedStatus: "not_started" },
  { number: 44, module: 2, theme: "Storytelling", grammar: "Connectors", canDo: "Tell a story with a beginning, a turn, and a result.", seedStatus: "not_started" },
  { number: 45, module: 2, theme: "Stories and plans assessment", grammar: "All language skills", canDo: "Handle a conversation across the topics so far.", seedStatus: "not_started", assessment: true },
  { number: 46, module: 3, theme: "Hypothetical situations", grammar: "Imperfect subjunctive", canDo: "Say what you would do if things were different.", seedStatus: "not_started" },
  { number: 47, module: 3, theme: "Regrets", grammar: "Conditional perfect", canDo: "Say what you would have done.", seedStatus: "not_started" },
  { number: 48, module: 3, theme: "Business strategy", grammar: "Complex argumentation", canDo: "Lay out a business decision with reasons and a caveat.", seedStatus: "not_started" },
  { number: 49, module: 3, theme: "Psychology and personality", grammar: "Nuanced vocabulary", canDo: "Describe how someone tends to react.", seedStatus: "not_started" },
  { number: 50, module: 3, theme: "Conflict and communication", grammar: "Reported speech", canDo: "Report what someone said and what you asked.", seedStatus: "not_started" },
  { number: 51, module: 3, theme: "Politics and society", grammar: "Balanced opinions", canDo: "Disagree without flattening the other side.", seedStatus: "not_started" },
  { number: 52, module: 3, theme: "Humor and sarcasm", grammar: "Implicit meaning", canDo: "Catch a joke and answer in the same register.", seedStatus: "not_started" },
  { number: 53, module: 3, theme: "Mexican slang", grammar: "Register", canDo: "Switch between a friend and a client.", seedStatus: "not_started" },
  { number: 54, module: 3, theme: "Native-speed listening", grammar: "Comprehension", canDo: "Follow a short story at a natural pace.", seedStatus: "not_started" },
  { number: 55, module: 3, theme: "Advanced storytelling", grammar: "Complex tense combinations", canDo: "Tell a story that moves between past layers.", seedStatus: "not_started" },
  { number: 56, module: 3, theme: "Professional communication", grammar: "Formal vs. informal", canDo: "Write and say the same point to a friend and to a partner.", seedStatus: "not_started" },
  { number: 57, module: 3, theme: "Debating", grammar: "Advanced connectors", canDo: "Concede a point and still hold your position.", seedStatus: "not_started" },
  { number: 58, module: 3, theme: "Spontaneous conversation", grammar: "Fluency", canDo: "Answer follow-up questions without stalling.", seedStatus: "not_started" },
  { number: 59, module: 3, theme: "Opinions and conversation assessment", grammar: "All language skills", canDo: "Sustain a conversation on work, life, and opinions.", seedStatus: "not_started", assessment: true },
  { number: 60, module: 5, theme: "Thanks, unless, and maybe", grammar: "Desde ya, a menos que, tal vez", canDo: "Thank someone in advance, say unless, and ask how something went.", seedStatus: "not_started" },
  { number: 61, module: 5, theme: "More and more", grammar: "Cada vez más, él mismo", canDo: "Say more and more, at the same time, and that someone did it themselves.", seedStatus: "not_started" },
  { number: 62, module: 5, theme: "You’re right", grammar: "Tienes razón, de acuerdo", canDo: "Agree, say everyone, and say it’s time to go.", seedStatus: "not_started" },
  { number: 63, module: 5, theme: "It’s possible", grammar: "Se puede, puede que, hace … que", canDo: "Say how long something has lasted and whether it might be true.", seedStatus: "not_started" },
  { number: 64, module: 5, theme: "Love, try, and make happen", grammar: "Querer a, no pude, hacer que", canDo: "Say who you love, what you tried, and what you can do.", seedStatus: "not_started" },
  { number: 65, module: 5, theme: "Not even", grammar: "Ni siquiera, igual, medio", canDo: "Say not even, still, kind of, and not at all.", seedStatus: "not_started" },
  { number: 66, module: 5, theme: "As for, once, and about", grammar: "En cuanto a, una vez que", canDo: "List a reason, say once, and talk about a number.", seedStatus: "not_started" },
  { number: 67, module: 5, theme: "I don’t care", grammar: "Me da igual, por supuesto", canDo: "Say you don’t care, of course, and tell someone something.", seedStatus: "not_started" },
  { number: 68, module: 5, theme: "Get started and listen", grammar: "Ponerse a, hacer caso, debería", canDo: "Tell someone to come over, start doing something, and say should.", seedStatus: "not_started" },
  { number: 69, module: 5, theme: "Realize and need", grammar: "Darse cuenta, me hace falta", canDo: "Say you realized something, that you need it, and that it makes sense.", seedStatus: "not_started" },
  { number: 70, module: 5, theme: "Anyway, a walk, a hand", grammar: "De todas formas, en fin", canDo: "Say anyway, wrap up a story, ask for a hand, and take a walk.", seedStatus: "not_started" },
  { number: 71, module: 5, theme: "Idioms assessment", grammar: "Idioms and set phrases", canDo: "Use the idiom lessons in a short conversation.", seedStatus: "not_started", assessment: true },
  { number: 72, module: 5, theme: "Every self-form", grammar: "Self forms by subject and job", canDo: "Pick the right form of myself, yourself, himself, herself, ourselves, or themselves.", seedStatus: "not_started" },
  { number: 73, module: 5, theme: "If I had", grammar: "Hubiera, habría, habría tenido que", canDo: "Say what you would have done, and what you would have had to do.", seedStatus: "not_started" },
  { number: 74, module: 5, theme: "Really, seriously, in fact", grammar: "De veras, de hecho, en serio", canDo: "React with really, say in fact, and answer thanks.", seedStatus: "not_started" },
  { number: 75, module: 5, theme: "As soon as, no matter what", grammar: "Ni bien, sea lo que sea, sí o sí", canDo: "Say as soon as, no matter what, and once and for all.", seedStatus: "not_started" },
  { number: 76, module: 5, theme: "The thing is", grammar: "Es que, es más, para entonces", canDo: "Open a reason, add a stronger point, and say by then.", seedStatus: "not_started" },
  { number: 77, module: 5, theme: "Nicely, a deal, I had to leave", grammar: "Con cariño, ni … ni, me tuve que ir", canDo: "Say nicely, neither nor, and that you had to leave.", seedStatus: "not_started" },
  { number: 78, module: 5, theme: "Workbook catch-up check", grammar: "Hubiera, de veras, ni bien", canDo: "Use the remaining workbook phrases in a short conversation.", seedStatus: "not_started", assessment: true },
]

export const LAST_LESSON = LESSONS[LESSONS.length - 1].number

export function getLessonMeta(number: number): LessonMeta {
  const lesson = LESSONS.find(function (item) {
    return item.number === number
  })
  if (!lesson) {
    throw new Error("Unknown lesson " + number)
  }
  return lesson
}
