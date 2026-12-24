import { CONCEPTS } from "./concepts"
import { conjugationTablesForVerb, isVerbConcept, lemmaTables, verbIdForConcept } from "./conjugations"
import { LESSON_DEFS } from "./lesson-data"
import { LISTENING_SCENES } from "./listening"
import { LESSON_OVERVIEWS } from "./overviews"
import { PATH_ORDER } from "./path"
import type { OverviewWord } from "./lesson-types"

const FUNCTION_WORDS = [
  "a", "al", "algo", "alguien", "algun", "alguna", "algunas", "alguno", "algunos",
  "ante", "antes", "aquel", "aquella", "aquellas", "aquello", "aquellos", "aqui",
  "asi", "aun", "aunque", "bajo", "bien", "cada", "casi", "como", "con", "contra",
  "cual", "cuales", "cuando", "cuanto", "de", "del", "desde", "despues", "donde",
  "dos", "el", "ella", "ellas", "ello", "ellos", "en", "entre", "era", "eres",
  "es", "esa", "esas", "ese", "eso", "esos", "esta", "estas", "este", "esto",
  "estos", "estoy", "fue", "ha", "han", "hasta", "hay", "he", "hacia", "hoy",
  "la", "las", "le", "les", "lo", "los", "mas", "me", "mi", "mis", "mucho",
  "mucha", "muchas", "muchos", "muy", "nada", "ni", "no", "nos", "nosotras",
  "nosotros", "nunca", "o", "otra", "otras", "otro", "otros", "para", "pero",
  "poco", "por", "porque", "que", "quien", "quienes", "se", "si", "sin", "sobre",
  "solo", "son", "soy", "su", "sus", "tal", "tambien", "tan", "tanto", "te",
  "ti", "todo", "toda", "todas", "todos", "tu", "tus", "un", "una", "unas",
  "uno", "unos", "usted", "ustedes", "va", "van", "voy", "y", "ya", "yo",
  "aqui", "ahi", "alla", "ahora", "ayer", "manana", "siempre", "entonces",
  "luego", "despues", "antes", "durante", "mientras", "mismo", "misma",
]

const HIGH_FREQUENCY = [
  "casa", "dia", "dias", "noche", "tarde", "manana", "semana", "mes", "ano",
  "hora", "horas", "tiempo", "vez", "veces", "cosa", "cosas", "gente", "persona",
  "personas", "hombre", "mujer", "nino", "nina", "amigo", "amiga", "familia",
  "padre", "madre", "papa", "mama", "hermano", "hermana", "hijo", "hija",
  "trabajo", "escuela", "clase", "oficina", "tienda", "calle", "ciudad",
  "pais", "mexico", "agua", "cafe", "comida", "pan", "leche", "mesa", "puerta",
  "ventana", "cuarto", "bano", "cocina", "coche", "metro", "camion", "dinero",
  "peso", "pesos", "nombre", "numero", "pregunta", "respuesta", "problema",
  "idea", "parte", "lugar", "lado", "forma", "manera", "vida", "mundo",
  "libro", "telefono", "celular", "musica", "pelicula", "fiesta", "junta",
  "reunion", "cita", "favor", "gracias", "favor", "permiso", "perdon",
  "bueno", "buena", "buenos", "buenas", "malo", "mala", "grande", "pequeno",
  "pequena", "nuevo", "nueva", "viejo", "vieja", "joven", "mejor", "peor",
  "mismo", "misma", "otro", "otra", "primero", "ultimo", "importante",
  "facil", "dificil", "posible", "claro", "clara", "cansado", "cansada", "cansados",
  "contento", "contenta", "feliz", "triste", "enojado", "enojada",
  "puntual", "paciente", "listo", "lista", "listos", "ocupado", "ocupada",
  "sincero", "temprano", "junto", "juntos", "rapido", "seguro", "segura",
  "mayor", "menor", "largo", "chico", "libre", "libres", "quieto", "grosero",
  "ahorita", "tantito", "despacio", "derecho", "vivo", "viva", "vemos",
  "vecino", "vecinos", "vecina", "disenador", "disenadora", "error", "errores",
  "espacio", "esquina", "lugar", "lugares", "momento", "razon", "ruido",
  "trafico", "cambio", "cambios", "abierto", "abierta", "cerrado", "cerrada",
  "cine", "taco", "tacos", "plan", "verdad", "cuidado", "prisa", "paciencia",
  "departamento", "depa", "depto", "renta", "rentar", "barrio", "senora",
  "salida", "vaso", "mapa", "caja", "caro", "cara", "minuto", "minutos",
  "efectivo", "tarjeta", "anos", "hijos", "hermanos", "padres", "abuela",
  "tio", "tia", "chamarra", "camisa", "vestido", "noticia", "perro",
  "anoche", "direccion", "historia", "luz", "tarea", "viaje", "hotel",
  "fecha", "empresa", "precio", "proyecto", "computadora", "internet",
  "traeme", "dime", "avisame", "oye", "hemos", "ha", "has", "he",
  "bueno", "buena", "buen", "buenos", "buenas", "mal", "malo", "mala",
  "amigas", "amigos", "funcion", "funciones", "ultima", "ultimo",
  "lleno", "llena", "empiezar", "empezar", "preferir", "invitar",
  "descansar", "olvidar", "fin", "final", "dulce", "terror",
  "llevar", "avisar", "preocupar", "preocuparse", "estudiar", "llamar",
  "pasar", "pedir", "pagar", "andar", "invitar", "tirar", "preferir",
  "vivir", "empezar", "terminar", "tanta", "tanto",
  "hermana", "hermanas", "pasaporte", "pesado", "pesada", "vamonos",
  "olla", "terraza", "pastor", "estorbar", "esquina",
  "laura", "lucia", "oaxaca", "puebla",
  "aqui", "ahi", "alla", "cerca", "lejos", "arriba", "abajo", "dentro", "fuera",
  "mucho", "poco", "mas", "menos", "bastante", "demasiado", "todavia",
  "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "veinte", "treinta",
  "cien", "mil", "lunes", "martes", "miercoles", "jueves", "viernes",
  "sabado", "domingo", "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  "hablar", "decir", "hacer", "poder", "querer", "tener", "ir", "ver", "dar",
  "saber", "llegar", "pasar", "quedar", "deber", "poner", "parecer", "quedarse",
  "creer", "dejar", "seguir", "encontrar", "llamar", "venir", "pensar",
  "salir", "volver", "tomar", "conocer", "vivir", "sentir", "tratar", "mirar",
  "contar", "empezar", "esperar", "buscar", "entrar", "trabajar", "escribir",
  "perder", "producir", "ocurrir", "entender", "pedir", "recibir", "recordar",
  "terminar", "permitir", "aparecer", "conseguir", "comenzar", "servir",
  "sacar", "necesitar", "mantener", "resultar", "leer", "caer", "cambiar",
  "presentar", "crear", "abrir", "considerar", "oir", "acabar", "convertir",
  "ganar", "formar", "traer", "partir", "morir", "aceptar", "realizar",
  "suponer", "comprender", "lograr", "explicar", "preguntar", "tocar",
  "reconocer", "estudiar", "alcanzar", "nacer", "dirigir", "correr", "usar",
  "pagar", "ayudar", "gustar", "jugar", "escuchar", "cumplir", "ofrecer",
  "descubrir", "levantar", "intentar", "usar", "comer", "beber", "dormir",
  "comprar", "vender", "aprender", "ensenar", "caminar", "viajar", "llorar",
  "reir", "cantar", "bailar", "nadar", "cocinar", "limpiar", "abrir", "cerrar",
  "llueve", "lluvia", "sol", "frio", "calor", "parque", "banco", "hospital",
  "doctor", "doctora", "amigo", "amiga", "vecino", "vecina", "jefe", "jefa",
  "cliente", "mensaje", "correo", "foto", "fotos", "boleto", "boletos",
  "llave", "llaves", "bolsa", "ropa", "zapato", "zapatos", "mano", "cabeza",
  "ojo", "ojos", "boca", "cara", "cuerpo", "salud", "hambre", "sed",
]

const PROPER = [
  "ana", "luis", "maria", "carlos", "sofia", "diego", "juan", "pedro",
  "mexico", "juarez", "roma", "condesa", "coyoacan", "cdmx",
]

/** Instruction words allowed in conversation prompts. Sample replies still stay in lesson vocabulary. */
const TALK_PROMPT_WORDS = [
  "imagina", "responde", "escribe", "oracion", "oraciones", "usando", "usar", "usa",
  "verbo", "forma", "formas", "infinitivo", "preterito", "imperfecto", "futuro",
  "condicional", "gerundio", "participio", "subjuntivo", "imperativo", "comando",
  "pregunta", "preguntale", "cuentale", "platicale", "explica", "explicarle",
  "pide", "pideles", "dile", "diles", "aconseja", "aconsejalo", "tranquiliza",
  "tranquilizalo", "animalo", "inventa", "situacion", "menos",
]

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ñ/g, "n")
}

function addInflections(target: Record<string, boolean>, token: string) {
  target[token] = true
  if (token.length < 4) return
  if (/[aeiou]$/.test(token)) target[token + "s"] = true
  else if (!/s$/.test(token)) target[token + "es"] = true
  if (/o$/.test(token)) {
    const stem = token.slice(0, -1)
    target[stem + "a"] = true
    target[stem + "os"] = true
    target[stem + "as"] = true
  } else if (/a$/.test(token)) {
    const stem = token.slice(0, -1)
    target[stem + "o"] = true
    target[stem + "os"] = true
    target[stem + "as"] = true
  } else if (/os$/.test(token)) {
    const stem = token.slice(0, -2)
    target[stem + "o"] = true
    target[stem + "a"] = true
    target[stem + "as"] = true
  } else if (/as$/.test(token)) {
    const stem = token.slice(0, -2)
    target[stem + "o"] = true
    target[stem + "a"] = true
    target[stem + "os"] = true
  }
}

function addWords(target: Record<string, boolean>, text: string) {
  const tokens = fold(text).match(/[a-z]+/g) || []
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    target[token] = true
    if (FUNCTION_WORDS.indexOf(token) === -1) addInflections(target, token)
  }
}

const CLITICS = ["melo", "mela", "melos", "melas", "telo", "tela", "selo", "sela", "nos", "les", "los", "las", "me", "te", "se", "lo", "la", "le"]

function stripClitic(token: string): string {
  for (let i = 0; i < CLITICS.length; i++) {
    const clitic = CLITICS[i]
    if (token.length > clitic.length + 2 && token.slice(-clitic.length) === clitic) {
      return token.slice(0, token.length - clitic.length)
    }
  }
  return token
}

function seedBase(): Record<string, boolean> {
  const known: Record<string, boolean> = {}
  const lists = [FUNCTION_WORDS, HIGH_FREQUENCY, PROPER]
  for (let i = 0; i < lists.length; i++) {
    for (let j = 0; j < lists[i].length; j++) known[fold(lists[i][j])] = true
  }
  for (let i = 0; i < HIGH_FREQUENCY.length; i++) {
    const word = HIGH_FREQUENCY[i]
    if (/(ar|er|ir|arse|erse|irse)$/.test(word)) addVerbForms(known, word)
  }
  return known
}

function addVerbForms(target: Record<string, boolean>, verbId: string) {
  const tables = lemmaTables(verbId)
  for (let i = 0; i < tables.length; i++) {
    const rows = tables[i].rows
    for (let j = 0; j < rows.length; j++) addWords(target, rows[j].form)
  }
}

function overviewTargets(words: OverviewWord[]): string[] {
  const texts: string[] = []
  for (let i = 0; i < words.length; i++) {
    texts.push(words[i].word)
    const related = words[i].related || []
    for (let j = 0; j < related.length; j++) texts.push(related[j].form)
  }
  return texts
}

function overviewSentences(words: OverviewWord[]): string[] {
  const texts: string[] = []
  for (let i = 0; i < words.length; i++) {
    const examples = words[i].examples || []
    for (let j = 0; j < examples.length; j++) texts.push(examples[j].es)
    const related = words[i].related || []
    for (let j = 0; j < related.length; j++) {
      const relatedExamples = related[j].examples || []
      for (let k = 0; k < relatedExamples.length; k++) texts.push(relatedExamples[k].es)
    }
  }
  return texts
}

export function tokensIn(text: string): string[] {
  return fold(text).match(/[a-z]+/g) || []
}

export function knownBeforeLesson(lessonNumber: number): Record<string, boolean> {
  const known = seedBase()
  for (let i = 0; i < PATH_ORDER.length; i++) {
    const number = PATH_ORDER[i]
    if (number === lessonNumber) break
    const overview = LESSON_OVERVIEWS[number] || []
    const targets = overviewTargets(overview)
    for (let j = 0; j < targets.length; j++) addWords(known, targets[j])
    for (let j = 0; j < overview.length; j++) {
      const verbId = verbIdForConcept(overview[j].conceptId)
      if (verbId) addVerbForms(known, verbId)
    }
  }
  for (let i = 0; i < CONCEPTS.length; i++) {
    if (CONCEPTS[i].introducedIn === lessonNumber) continue
    let earlier = false
    for (let j = 0; j < PATH_ORDER.length; j++) {
      if (PATH_ORDER[j] === lessonNumber) break
      if (PATH_ORDER[j] === CONCEPTS[i].introducedIn) earlier = true
    }
    if (!earlier) continue
    addWords(known, CONCEPTS[i].label)
    if (isVerbConcept(CONCEPTS[i].id) && verbIdForConcept(CONCEPTS[i].id) === CONCEPTS[i].id) {
      addVerbForms(known, CONCEPTS[i].id)
    }
  }
  return known
}

export function allowedForLesson(lessonNumber: number): Record<string, boolean> {
  const known = knownBeforeLesson(lessonNumber)
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  const targets = overviewTargets(overview)
  for (let i = 0; i < targets.length; i++) addWords(known, targets[i])
  for (let i = 0; i < overview.length; i++) {
    const verbId = verbIdForConcept(overview[i].conceptId)
    if (verbId) addVerbForms(known, verbId)
  }
  for (let i = 0; i < CONCEPTS.length; i++) {
    if (CONCEPTS[i].introducedIn !== lessonNumber) continue
    addWords(known, CONCEPTS[i].label)
    if (isVerbConcept(CONCEPTS[i].id) && verbIdForConcept(CONCEPTS[i].id) === CONCEPTS[i].id) {
      addVerbForms(known, CONCEPTS[i].id)
    }
  }
  return known
}

function talkPromptAllowList(lessonNumber: number): Record<string, boolean> {
  const allowed = allowedForLesson(lessonNumber)
  for (let i = 0; i < TALK_PROMPT_WORDS.length; i++) allowed[TALK_PROMPT_WORDS[i]] = true
  return allowed
}

function missingTokens(
  allowed: Record<string, boolean>,
  text: string
): string[] {
  const tokens = tokensIn(text)
  const missing: string[] = []
  const seen: Record<string, boolean> = {}
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    const stem = stripClitic(token)
    if (allowed[token] || allowed[stem] || seen[token]) continue
    if (token.length <= 1) continue
    seen[token] = true
    missing.push(token)
  }
  return missing
}

export function unknownTokens(lessonNumber: number, text: string): string[] {
  return missingTokens(allowedForLesson(lessonNumber), text)
}

export function unknownTalkPromptTokens(lessonNumber: number, text: string): string[] {
  return missingTokens(talkPromptAllowList(lessonNumber), text)
}

export function unknownInLesson(lessonNumber: number): Array<{ where: string; tokens: string[] }> {
  const found: Array<{ where: string; tokens: string[] }> = []
  const overview = LESSON_OVERVIEWS[lessonNumber] || []
  const sentences = overviewSentences(overview)
  for (let i = 0; i < sentences.length; i++) {
    const tokens = unknownTokens(lessonNumber, sentences[i])
    if (tokens.length) found.push({ where: sentences[i], tokens: tokens })
  }
  const def = LESSON_DEFS[lessonNumber]
  if (def) {
    const extra = [def.dialogue].concat(
      (def.pairs || []).map(function (pair) {
        return pair.es
      }),
      (def.grammar || []).map(function (pair) {
        return pair.es
      })
    )
    for (let i = 0; i < extra.length; i++) {
      const tokens = unknownTokens(lessonNumber, extra[i] || "")
      if (tokens.length) found.push({ where: extra[i], tokens: tokens })
    }
    const talk = def.talk || []
    for (let i = 0; i < talk.length; i++) {
      const promptTokens = unknownTalkPromptTokens(lessonNumber, talk[i].prompt || "")
      if (promptTokens.length) {
        found.push({ where: "talk prompt: " + talk[i].prompt, tokens: promptTokens })
      }
      const samples = talk[i].accept || []
      for (let j = 0; j < samples.length; j++) {
        const sampleTokens = unknownTokens(lessonNumber, samples[j])
        if (sampleTokens.length) {
          found.push({ where: "talk sample: " + samples[j], tokens: sampleTokens })
        }
      }
    }
  }
  const scene = LISTENING_SCENES[lessonNumber]
  if (scene) {
    const lines = scene.lines || []
    for (let i = 0; i < lines.length; i++) {
      const tokens = unknownTokens(lessonNumber, lines[i].es || "")
      if (tokens.length) found.push({ where: "listening: " + lines[i].es, tokens: tokens })
    }
  }
  for (let i = 0; i < CONCEPTS.length; i++) {
    if (CONCEPTS[i].introducedIn !== lessonNumber) continue
    const examples = CONCEPTS[i].examples || []
    for (let j = 0; j < examples.length; j++) {
      const tokens = unknownTokens(lessonNumber, examples[j].es)
      if (tokens.length) found.push({ where: CONCEPTS[i].id + ": " + examples[j].es, tokens: tokens })
    }
  }
  return found
}

export function knownWordList(lessonNumber: number): string[] {
  const known = allowedForLesson(lessonNumber)
  return Object.keys(known).sort()
}
