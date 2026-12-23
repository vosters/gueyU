import type { OverviewExample } from "./lesson-types"

export type ConceptKind = "word" | "phrase" | "pattern" | "contrast"

export interface Concept {
  id: string
  label: string
  kind: ConceptKind
  meaning: string
  note?: string
  introducedIn: number
  parentId?: string
  examples: OverviewExample[]
}

export const CONCEPTS: Concept[] = [
  {
    id: "verse",
    label: "Verse",
    kind: "word",
    meaning: "How you look.",
    note: "Use verse for appearance in the moment: tired, older in this light, good today. It is not who you resemble.",
    introducedIn: 1,
    examples: [
      { es: "Te ves cansado.", en: "You look tired." },
      { es: "Me veo mayor con esta luz.", en: "I look older in this light." },
      { es: "Se ve bien hoy.", en: "He/She looks good today." },
      { es: "Te ves bien.", en: "You look good." },
      { es: "Se ve que dormiste mal.", en: "It’s obvious you slept badly." },
    ],
  },
  {
    id: "parecer",
    label: "Parecer",
    kind: "word",
    meaning: "How you seem.",
    note: "Parecer is an impression, and the impression can be wrong. Pareces cansado is a vibe, not a family resemblance.",
    introducedIn: 1,
    examples: [
      { es: "Pareces más joven.", en: "You seem younger." },
      { es: "Parezco enojado, pero no lo estoy.", en: "I seem angry, but I’m not." },
      { es: "Parece fácil, pero no lo es.", en: "It seems easy, but it isn’t." },
    ],
  },
  {
    id: "parecerse-a",
    label: "Parecerse a",
    kind: "word",
    meaning: "Who you resemble.",
    note: "Use parecerse a with a person. Me parezco a mi papá is family resemblance, not a mood.",
    introducedIn: 1,
    examples: [
      { es: "Me parezco a mi papá.", en: "I look like my dad." },
      { es: "Te pareces a tu mamá.", en: "You look like your mom." },
      { es: "Ella se parece a su hermana.", en: "She looks like her sister." },
    ],
  },
  {
    id: "como-me-veo",
    label: "¿Cómo me veo?",
    kind: "phrase",
    meaning: "How do I look?",
    introducedIn: 1,
    parentId: "verse",
    examples: [
      { es: "¿Cómo me veo?", en: "How do I look?" },
    ],
  },
  {
    id: "se-ve-que",
    label: "Se ve que…",
    kind: "phrase",
    meaning: "It’s obvious that… / you can tell that…",
    note: "This is not a literal “it sees that.” In casual Mexican Spanish, prefer it over es obvio que.",
    introducedIn: 1,
    parentId: "verse",
    examples: [
      { es: "Se ve que tienes prisa.", en: "It’s obvious you’re in a hurry." },
      { es: "Se ve que estudiaste.", en: "You can tell you studied." },
    ],
  },
  {
    id: "con-feature",
    label: "Con + feature",
    kind: "pattern",
    meaning: "After con, skip the article.",
    note: "Say con barba or con gafas for a general look. Keep the article only when you mean one specific item.",
    introducedIn: 1,
    parentId: "verse",
    examples: [
      { es: "Me veo distinto con barba.", en: "I look different with a beard." },
      { es: "Nos vemos distintos con gafas.", en: "We look different with glasses." },
    ],
  },
  {
    id: "parece-que",
    label: "Parece que…",
    kind: "phrase",
    meaning: "It looks like… / it seems that…",
    note: "Use this for a prediction or a general impression, such as weather or what someone is about to do.",
    introducedIn: 1,
    parentId: "parecer",
    examples: [
      { es: "Parece que va a llover.", en: "It looks like it’s going to rain." },
    ],
  },
  {
    id: "parece-mentira-que",
    label: "Parece mentira que…",
    kind: "phrase",
    meaning: "It seems unreal that… Often with the subjunctive.",
    note: "This is stronger than parece que. It marks disbelief that something is already true.",
    introducedIn: 1,
    parentId: "parecer",
    examples: [
      { es: "Parece mentira que ya sea marzo.", en: "It seems unreal that it’s already March." },
    ],
  },
  {
    id: "mudarse",
    label: "Mudarse",
    kind: "word",
    meaning: "To move residence.",
    introducedIn: 2,
    examples: [
      { es: "Me mudé el mes pasado.", en: "I moved last month." },
      { es: "Se mudaron a Roma Norte.", en: "They moved to Roma Norte." },
    ],
  },
  {
    id: "apartar",
    label: "Apartar",
    kind: "word",
    meaning: "To reserve or put a hold on a place.",
    introducedIn: 2,
    examples: [
      { es: "Ya lo habían apartado.", en: "Someone had already put a hold on it." },
    ],
  },
  {
    id: "quise-vs-queria",
    label: "Quise vs. quería",
    kind: "contrast",
    meaning: "A finished attempt vs. an ongoing wish.",
    note: "Quise mudarme is the try that already happened. Quería un lugar con luz is what you wanted.",
    introducedIn: 2,
    examples: [
      { es: "Quise mudarme a la Juárez.", en: "I tried to move to Juárez." },
      { es: "Quería un lugar con luz.", en: "I wanted a place with light." },
    ],
  },
  {
    id: "acostumbrarse-a",
    label: "Acostumbrarse a",
    kind: "pattern",
    meaning: "To get used to.",
    note: "Acostumbrarse takes a, not de.",
    introducedIn: 2,
    examples: [
      { es: "Me estoy acostumbrando a vivir solo.", en: "I'm getting used to living alone." },
    ],
  },
  {
    id: "madrugar",
    label: "Madrugar",
    kind: "word",
    meaning: "To get up early.",
    note: "Madrugar is not reflexive.",
    introducedIn: 2,
    examples: [
      { es: "Todavía me estoy acostumbrando a madrugar.", en: "I'm still getting used to waking up early." },
    ],
  },
  {
    id: "departamento",
    label: "Departamento",
    kind: "word",
    meaning: "Apartment.",
    introducedIn: 2,
    examples: [
      { es: "El departamento está en la Juárez.", en: "The apartment is in La Juárez." },
    ],
  },
  {
    id: "elevador",
    label: "Elevador",
    kind: "word",
    meaning: "Elevator.",
    introducedIn: 2,
    examples: [
      { es: "El edificio no tiene elevador.", en: "The building doesn't have an elevator." },
    ],
  },
  {
    id: "renta",
    label: "Renta",
    kind: "word",
    meaning: "Rent.",
    introducedIn: 2,
    examples: [
      { es: "La renta incluye el agua.", en: "The rent includes water." },
    ],
  },
  {
    id: "quise",
    label: "Quise",
    kind: "word",
    meaning: "A specific attempt that is over.",
    note: "Quise rentar means you tried, and that try is finished. It is not the same as wanting something over a stretch of time.",
    introducedIn: 2,
    parentId: "quise-vs-queria",
    examples: [
      { es: "Quise rentar este departamento.", en: "I tried to rent this apartment." },
      { es: "Quiso apartarlo ayer.", en: "He/She tried to put a hold on it yesterday." },
    ],
  },
  {
    id: "no-quise",
    label: "No quise",
    kind: "phrase",
    meaning: "I refused / I chose not to.",
    note: "No quise firmar is a decision, not a long reluctance.",
    introducedIn: 2,
    parentId: "quise",
    examples: [
      { es: "No quise firmar el contrato.", en: "I refused to sign the contract." },
    ],
  },
  {
    id: "queria",
    label: "Quería",
    kind: "word",
    meaning: "A desire that lasted, or a wish you did not act on in one moment.",
    note: "Quería un lugar con luz describes what you wanted, even if you never got it.",
    introducedIn: 2,
    parentId: "quise-vs-queria",
    examples: [
      { es: "Quería un lugar más grande.", en: "I wanted a bigger place." },
      { es: "Queríamos vivir cerca del metro.", en: "We wanted to live near the metro." },
      { es: "No quería pelear con el administrador.", en: "I didn’t want to argue with the building manager." },
    ],
  },
  {
    id: "decidir",
    label: "Decidir + infinitive",
    kind: "word",
    meaning: "To decide. Follow it with a bare infinitive.",
    introducedIn: 3,
    examples: [
      { es: "Decidí quedarme en México.", en: "I decided to stay in Mexico." },
      { es: "¿Ya decidiste vender?", en: "Did you already decide to sell?" },
    ],
  },
  {
    id: "intentar",
    label: "Intentar + infinitive",
    kind: "word",
    meaning: "To try. Follow it with a bare infinitive, no a.",
    introducedIn: 3,
    examples: [
      { es: "Intento mejorar mi español.", en: "I’m trying to improve my Spanish." },
      { es: "Intenté llamar dos veces.", en: "I tried to call twice." },
    ],
  },
  {
    id: "dejar-de",
    label: "Dejar de",
    kind: "pattern",
    meaning: "To stop doing something.",
    introducedIn: 3,
    examples: [
      { es: "Dejé de tomar alcohol.", en: "I stopped drinking alcohol." },
      { es: "Dejamos de gastar en anuncios.", en: "We stopped spending on ads." },
    ],
  },
  {
    id: "pensar-en",
    label: "Pensar en",
    kind: "pattern",
    meaning: "To think about doing something.",
    introducedIn: 3,
    examples: [
      { es: "Estoy pensando en vender mi negocio.", en: "I’m thinking about selling my business." },
      { es: "¿En qué estás pensando?", en: "What are you thinking about?" },
    ],
  },
  {
    id: "acabar-de",
    label: "Acabar de",
    kind: "pattern",
    meaning: "To have just done something.",
    introducedIn: 3,
    examples: [
      { es: "Acabo de terminar de trabajar.", en: "I just finished working." },
      { es: "Acaban de firmar el contrato.", en: "They just signed the contract." },
      { es: "Acabo de mandar el archivo.", en: "I just sent the file." },
      { es: "Acabo de colgar.", en: "I just hung up." },
    ],
  },
  {
    id: "vale-la-pena",
    label: "Vale la pena",
    kind: "phrase",
    meaning: "It’s worth doing. Follow it with an infinitive.",
    introducedIn: 3,
    examples: [
      { es: "Vale la pena intentarlo.", en: "It’s worth trying." },
      { es: "No vale la pena pelear.", en: "It’s not worth fighting." },
    ],
  },
  {
    id: "tener-ganas",
    label: "Tener ganas de",
    kind: "pattern",
    meaning: "To feel like doing something.",
    introducedIn: 3,
    examples: [
      { es: "Tengo ganas de salir.", en: "I feel like going out." },
    ],
  },
  {
    id: "resulta-que",
    label: "Resulta que",
    kind: "phrase",
    meaning: "It turns out that.",
    note: "Use resulta que when something turns out to be the case.",
    introducedIn: 3,
    examples: [
      { es: "Resulta que tenemos mucho en común.", en: "It turns out we have a lot in common." },
    ],
  },
  {
    id: "terminar-de",
    label: "Terminar de + infinitive",
    kind: "pattern",
    meaning: "To finish doing something.",
    note: "Terminar de + infinitive means to finish. Terminar + gerund means to end up.",
    introducedIn: 3,
    examples: [
      { es: "Acabo de terminar de trabajar.", en: "I just finished working." },
    ],
  },
  {
    id: "empezar-a",
    label: "Empezar a",
    kind: "pattern",
    meaning: "To start doing something.",
    note: "Empezar takes a. Empecé, not empecí.",
    introducedIn: 3,
    examples: [
      { es: "Empecé a hacer ejercicio otra vez.", en: "I started exercising again." },
    ],
  },
  {
    id: "costar",
    label: "Costar trabajo",
    kind: "phrase",
    meaning: "To be hard for someone.",
    introducedIn: 3,
    examples: [
      { es: "Me cuesta trabajo tomar decisiones.", en: "I struggle with making decisions." },
    ],
  },
  {
    id: "preocuparse-por",
    label: "Preocuparse por",
    kind: "pattern",
    meaning: "To worry about.",
    introducedIn: 3,
    examples: [
      { es: "Decidí dejar de preocuparme por cosas que no puedo controlar.", en: "I decided to stop worrying about things I can't control." },
    ],
  },
  {
    id: "object-pronouns",
    label: "Object pronouns",
    kind: "pattern",
    meaning: "They stand in for the person or thing. Put them before a conjugated verb, or attach them to an infinitive.",
    introducedIn: 4,
    examples: [
      { es: "La llamo mañana.", en: "I’ll call her tomorrow." },
      { es: "Le escribí anoche.", en: "I wrote to her/him last night." },
      { es: "Quiero invitarla a salir.", en: "I want to ask her out." },
    ],
  },
  {
    id: "enterarse-de",
    label: "Enterarse de que",
    kind: "word",
    meaning: "To find out about something.",
    introducedIn: 4,
    examples: [
      { es: "Acabo de enterarme de que está soltera.", en: "I just found out that she’s single." },
      { es: "¿Cómo te enteraste?", en: "How did you find out?" },
    ],
  },
  {
    id: "caer-bien",
    label: "Caer bien",
    kind: "phrase",
    meaning: "To like someone’s vibe.",
    introducedIn: 4,
    examples: [
      { es: "Me caes muy bien.", en: "I really like you (as a person)." },
    ],
  },
  {
    id: "terminar-con",
    label: "Terminar con",
    kind: "phrase",
    meaning: "To break up with someone.",
    introducedIn: 4,
    examples: [
      { es: "Terminó con su novio.", en: "She broke up with her boyfriend." },
    ],
  },
  {
    id: "darse-cuenta",
    label: "Darse cuenta de que",
    kind: "phrase",
    meaning: "To realize that.",
    introducedIn: 4,
    examples: [
      { es: "Me di cuenta de que estaba perdiendo el tiempo.", en: "I realized I was wasting my time." },
    ],
  },
  {
    id: "nada-que-ver",
    label: "Nada que ver",
    kind: "phrase",
    meaning: "Nothing to do with.",
    introducedIn: 4,
    examples: [
      { es: "No tiene nada que ver conmigo.", en: "It has nothing to do with me." },
    ],
  },
  {
    id: "extranar",
    label: "Extrañar",
    kind: "word",
    meaning: "To miss someone.",
    introducedIn: 4,
    examples: [
      { es: "Te extraño.", en: "I miss you." },
    ],
  },
  {
    id: "double-object-pronouns",
    label: "Me lo / te lo / se lo",
    kind: "pattern",
    meaning: "Indirect pronoun first, then direct.",
    introducedIn: 4,
    parentId: "object-pronouns",
    examples: [
      { es: "Me lo dijo Ana.", en: "Ana told me." },
      { es: "Se lo voy a contar mañana.", en: "I’m going to tell him/her tomorrow." },
    ],
  },
  {
    id: "ponerse",
    label: "Ponerse",
    kind: "word",
    meaning: "A feeling that comes over you.",
    note: "Ponerse is the change that comes over you in the moment, like getting nervous in a meeting.",
    introducedIn: 5,
    examples: [
      { es: "Me puse nervioso.", en: "I got nervous." },
      { es: "Se puso contenta.", en: "She got happy." },
      { es: "Me pongo nervioso antes de hablar.", en: "I get nervous before speaking." },
    ],
  },
  {
    id: "enojarse",
    label: "Enojarse",
    kind: "word",
    meaning: "To get angry. Use con or por to name the trigger.",
    introducedIn: 5,
    examples: [
      { es: "Me enojé.", en: "I got angry." },
      { es: "Me enojé con el tráfico.", en: "I got angry at the traffic." },
    ],
  },
  {
    id: "esperar-que",
    label: "Esperar que",
    kind: "pattern",
    meaning: "To hope that. The next verb is subjunctive.",
    introducedIn: 5,
    examples: [
      { es: "Espero que todo salga bien.", en: "I hope everything goes well." },
      { es: "Espero que te diviertas.", en: "I hope you have a good time." },
    ],
  },
  {
    id: "me-da-gusto-que",
    label: "Me da gusto que",
    kind: "pattern",
    meaning: "I’m glad that. The next verb is subjunctive.",
    introducedIn: 5,
    examples: [
      { es: "Me da gusto que estés aquí.", en: "I’m glad you’re here." },
      { es: "Me alegra que hayas venido.", en: "I’m glad you came." },
    ],
  },
  {
    id: "sentir-temer-que",
    label: "Sentir / temer que",
    kind: "pattern",
    meaning: "Sorry that / afraid that. The next verb is subjunctive.",
    introducedIn: 5,
    examples: [
      { es: "Siento que no puedas venir.", en: "I’m sorry you can’t come." },
      { es: "Temo que llegue tarde.", en: "I’m afraid he’ll arrive late." },
    ],
  },
  {
    id: "desear",
    label: "Desear",
    kind: "word",
    meaning: "To wish someone something.",
    introducedIn: 5,
    examples: [
      { es: "Te deseo lo mejor.", en: "I wish you the best." },
    ],
  },
  {
    id: "preterite",
    label: "Preterite",
    kind: "pattern",
    meaning: "One completed event.",
    note: "Use the preterite when the action starts and ends in the story: last night, at eleven, yesterday.",
    introducedIn: 6,
    examples: [
      { es: "Apenas dormí anoche.", en: "I barely slept last night." },
      { es: "Llegué a las once.", en: "I arrived at eleven." },
      { es: "Ayer terminé tarde.", en: "I finished late yesterday." },
      { es: "Un día se fue la luz.", en: "One day the power went out." },
      { es: "Esa noche no dormí.", en: "That night I didn’t sleep." },
      { es: "A la mitad conté la historia.", en: "Halfway through I told the story." },
    ],
  },
  {
    id: "imperfect",
    label: "Imperfect",
    kind: "pattern",
    meaning: "Background, a scene, or a habit.",
    note: "The imperfect paints what was already true: a habit, a scene, or knowledge that was already there.",
    introducedIn: 6,
    examples: [
      { es: "No sabía que venías.", en: "I didn’t know you were coming." },
      { es: "Antes dormía tarde.", en: "I used to go to bed late." },
      { es: "De niño jugaba en la calle.", en: "As a kid I used to play in the street." },
      { es: "De niño vivíamos en un departamento chico.", en: "As a kid we lived in a small apartment." },
      { es: "Mi mamá cocinaba mientras yo hacía la tarea.", en: "My mom would cook while I did homework." },
      { es: "Para entonces ya se reían.", en: "By then they were already laughing." },
    ],
  },
  {
    id: "supe-vs-sabia",
    label: "Supe vs. sabía",
    kind: "contrast",
    meaning: "Already knew vs. found out.",
    note: "Sabía is knowledge you already had. Supe is the moment the news arrived.",
    introducedIn: 6,
    examples: [
      { es: "No sabía que ibas a pasar.", en: "I didn’t know you were going to come by." },
      { es: "Supe que ibas a pasar ayer.", en: "I found out yesterday that you were going to come by." },
    ],
  },
  {
    id: "apenas",
    label: "Apenas",
    kind: "word",
    meaning: "Barely / just.",
    introducedIn: 6,
    examples: [
      { es: "Apenas dormí anoche.", en: "I barely slept last night." },
      { es: "Apenas la conozco.", en: "I barely know her." },
    ],
  },
  {
    id: "supe",
    label: "Supe",
    kind: "word",
    meaning: "The moment you found out.",
    note: "Supe is the click of finding out. Sabía is knowledge you already had before that moment.",
    introducedIn: 6,
    parentId: "supe-vs-sabia",
    examples: [
      { es: "Supe la noticia ayer.", en: "I found out the news yesterday." },
      { es: "Cuando supe, ya era tarde.", en: "When I found out, it was already late." },
    ],
  },
  {
    id: "sabia",
    label: "Sabía",
    kind: "word",
    meaning: "Knowledge you already had.",
    introducedIn: 6,
    parentId: "supe-vs-sabia",
    examples: [
      { es: "Sabía la dirección, pero no la recordé.", en: "I knew the address, but I didn’t remember it." },
    ],
  },
  {
    id: "decidir-vale-la-pena",
    label: "Decidir / vale la pena",
    kind: "contrast",
    meaning: "A decision, or something worth doing. Both take an infinitive.",
    introducedIn: 7,
    examples: [
      { es: "Decidí quedarme.", en: "I decided to stay." },
      { es: "Vale la pena intentarlo.", en: "It’s worth trying." },
    ],
  },
  {
    id: "salir",
    label: "Salir",
    kind: "word",
    meaning: "How something turned out.",
    introducedIn: 8,
    examples: [
      { es: "El viaje salió mejor de lo que esperaba.", en: "The trip turned out better than I expected." },
      { es: "El hotel salió caro.", en: "The hotel turned out expensive." },
      { es: "Al final todo salió bien.", en: "In the end everything turned out well." },
    ],
  },
  {
    id: "pasarla",
    label: "Pasarla",
    kind: "phrase",
    meaning: "To have a good or bad time.",
    introducedIn: 8,
    examples: [
      { es: "La pasamos muy bien.", en: "We had a great time." },
      { es: "La pasé increíble en Oaxaca.", en: "I had an amazing time in Oaxaca." },
      { es: "La pasamos bien.", en: "We had a good time." },
    ],
  },
  {
    id: "future-in-the-past",
    label: "Future in the past",
    kind: "pattern",
    meaning: "A past expectation. Use iba a, not vaya a.",
    introducedIn: 8,
    examples: [
      { es: "Pensé que iba a ser más difícil.", en: "I thought it was going to be harder." },
      { es: "Pensábamos que iba a llover.", en: "We thought it was going to rain." },
    ],
  },
  {
    id: "perder",
    label: "Perder",
    kind: "word",
    meaning: "To miss a bus or flight.",
    introducedIn: 8,
    examples: [
      { es: "Perdimos el camión.", en: "We missed the bus." },
      { es: "Perdí el vuelo.", en: "I missed the flight." },
    ],
  },
  {
    id: "mejor-de-lo-que-esperaba",
    label: "Mejor de lo que esperaba",
    kind: "phrase",
    meaning: "Better than I expected.",
    introducedIn: 8,
    examples: [
      { es: "Todo salió mejor de lo que esperaba.", en: "Everything turned out better than I expected." },
    ],
  },
  {
    id: "conocer-a",
    label: "Conocer a",
    kind: "pattern",
    meaning: "To meet someone.",
    note: "Use a before a person you meet.",
    introducedIn: 8,
    examples: [
      { es: "Conocimos a unos amigos.", en: "We met some friends." },
    ],
  },
  {
    id: "affirmative-commands",
    label: "Affirmative commands",
    kind: "pattern",
    meaning: "Attach the pronoun to the command.",
    introducedIn: 9,
    examples: [
      { es: "Tráeme otra agua.", en: "Bring me another water." },
      { es: "Dile con calma.", en: "Tell him calmly." },
      { es: "Pídele la cuenta.", en: "Ask him for the check." },
    ],
  },
  {
    id: "negative-commands",
    label: "Negative commands",
    kind: "pattern",
    meaning: "Put the pronoun before the verb.",
    introducedIn: 9,
    examples: [
      { es: "No me traigas postre.", en: "Don’t bring me dessert." },
      { es: "No le hables así.", en: "Don’t talk to him like that." },
    ],
  },
  {
    id: "pidele-que",
    label: "Pídele que",
    kind: "pattern",
    meaning: "Ask someone to do something. The next verb is subjunctive.",
    introducedIn: 9,
    examples: [
      { es: "Pídele al mesero que lo quite.", en: "Ask the waiter to take it off." },
      { es: "Diles que esperen.", en: "Tell them to wait." },
    ],
  },
  {
    id: "polite-request",
    label: "Polite request",
    kind: "pattern",
    meaning: "A present-tense request that stays polite.",
    introducedIn: 9,
    examples: [
      { es: "¿Me traes la cuenta, por favor?", en: "Can you bring me the check, please?" },
    ],
  },
  {
    id: "sin-chile",
    label: "Sin chile",
    kind: "phrase",
    meaning: "Without chili.",
    introducedIn: 9,
    examples: [
      { es: "Quiero la carne sin chile.", en: "I want the meat without chili." },
    ],
  },
  {
    id: "doler",
    label: "Doler",
    kind: "word",
    meaning: "The body part is the subject. Singular duele, plural duelen.",
    introducedIn: 10,
    examples: [
      { es: "Me duele la garganta.", en: "My throat hurts." },
      { es: "Me duelen los pies.", en: "My feet hurt." },
      { es: "Le duele la espalda.", en: "His/Her back hurts." },
    ],
  },
  {
    id: "tener-fiebre-tos",
    label: "Tener fiebre / tos",
    kind: "phrase",
    meaning: "To have a fever or a cough.",
    introducedIn: 10,
    examples: [
      { es: "Tengo un poco de fiebre.", en: "I have a slight fever." },
      { es: "Tengo tos desde ayer.", en: "I’ve had a cough since yesterday." },
    ],
  },
  {
    id: "querer-que",
    label: "Querer que",
    kind: "pattern",
    meaning: "What you want someone else to do. The next verb is subjunctive.",
    introducedIn: 10,
    examples: [
      { es: "Quiero que el doctor me revise.", en: "I want the doctor to check me." },
      { es: "Quiero que me revises.", en: "I want you to check me." },
      { es: "Quiero que lo cambien.", en: "I want them to change it." },
    ],
  },
  {
    id: "nada-grave",
    label: "No es nada grave",
    kind: "phrase",
    meaning: "It's nothing serious.",
    introducedIn: 10,
    examples: [
      { es: "No es nada grave.", en: "It's nothing serious." },
    ],
  },
  {
    id: "seguir",
    label: "Seguir + gerund",
    kind: "word",
    meaning: "Still doing something. Follow it with a gerund.",
    introducedIn: 11,
    examples: [
      { es: "Sigo trabajando.", en: "I’m still working." },
      { es: "Siguen hablando del proyecto.", en: "They’re still talking about the project." },
    ],
  },
  {
    id: "tardar-en",
    label: "Tardar en",
    kind: "pattern",
    meaning: "To take a while to do something.",
    introducedIn: 11,
    examples: [
      { es: "Tardo en contestar.", en: "I take a while to answer." },
      { es: "Tardé en mandar el correo.", en: "I took a while to send the email." },
    ],
  },
  {
    id: "estar-en-llamadas",
    label: "Estar en llamadas",
    kind: "phrase",
    meaning: "To be on calls.",
    introducedIn: 11,
    examples: [
      { es: "Estoy en llamadas.", en: "I'm on calls." },
    ],
  },
  {
    id: "desde-casa",
    label: "Desde casa",
    kind: "phrase",
    meaning: "From home.",
    introducedIn: 11,
    examples: [
      { es: "Trabajo desde casa esta semana.", en: "I'm working from home this week." },
    ],
  },
  {
    id: "tener-que",
    label: "Tener que",
    kind: "pattern",
    meaning: "A personal must.",
    introducedIn: 12,
    examples: [
      { es: "Tengo que renovar mi residencia.", en: "I have to renew my residency." },
      { es: "Tienes que llegar temprano.", en: "You have to arrive early." },
      { es: "Tengo que pasar al doctor.", en: "I have to stop by the doctor." },
    ],
  },
  {
    id: "hay-que",
    label: "Hay que",
    kind: "pattern",
    meaning: "An impersonal you-have-to.",
    introducedIn: 12,
    examples: [
      { es: "Hay que llevar el pasaporte.", en: "You have to bring your passport." },
      { es: "Hay que pagar en el banco.", en: "You have to pay at the bank." },
    ],
  },
  {
    id: "deber",
    label: "Deber",
    kind: "word",
    meaning: "Must or should.",
    introducedIn: 12,
    examples: [
      { es: "Debo sacar la cita en línea.", en: "I must book the appointment online." },
      { es: "Debo llevar copias.", en: "I must bring copies." },
    ],
  },
  {
    id: "necesitar",
    label: "Necesitar",
    kind: "word",
    meaning: "A concrete need.",
    introducedIn: 12,
    examples: [
      { es: "Necesito un comprobante de domicilio.", en: "I need a proof of address." },
    ],
  },
  {
    id: "cita",
    label: "Cita",
    kind: "word",
    meaning: "Appointment.",
    introducedIn: 12,
    examples: [
      { es: "Sin la cita no me atienden.", en: "They won't see me without an appointment." },
    ],
  },
  {
    id: "aunque",
    label: "Aunque",
    kind: "word",
    meaning: "Even if, or even though.",
    note: "The mood tells the listener whether the situation is hypothetical or already true.",
    introducedIn: 13,
    examples: [
      { es: "Aunque esté cansado, voy.", en: "Even if I’m tired, I’m going." },
      { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
    ],
  },
  {
    id: "por-si",
    label: "Por si",
    kind: "phrase",
    meaning: "In case. The next verb is indicative.",
    note: "Por si lo piden is a backup plan for something that might happen.",
    introducedIn: 13,
    examples: [
      { es: "Traigo el contrato por si lo piden.", en: "I’m bringing the contract in case they ask for it." },
      { es: "Voy por si acaso.", en: "I’m going just in case." },
      { es: "Traigo un suéter por si refresca.", en: "I’m bringing a sweater in case it cools off." },
      { es: "Traigo efectivo por si no aceptan tarjetas.", en: "I’m bringing cash in case they don’t accept cards." },
    ],
  },
  {
    id: "para-que",
    label: "Para que",
    kind: "phrase",
    meaning: "So that. The next verb is subjunctive.",
    note: "Para que names the purpose of the first action, and the next verb stays in the subjunctive.",
    introducedIn: 13,
    examples: [
      { es: "Lo explico para que todos lo entiendan.", en: "I’ll explain it so that everyone understands it." },
      { es: "Hablo claro para que me entiendas.", en: "I speak clearly so that you understand me." },
    ],
  },
  {
    id: "rendirse",
    label: "Rendirse",
    kind: "word",
    meaning: "To give up.",
    introducedIn: 13,
    examples: [
      { es: "No te rindas.", en: "Don't give up." },
      { es: "No voy a rendirme.", en: "I'm not going to give up." },
    ],
  },
  {
    id: "aunque-subjunctive",
    label: "Aunque + subjunctive",
    kind: "pattern",
    meaning: "Even if. The situation is hypothetical or set aside.",
    note: "Aunque esté cansado treats tiredness as a possibility you are willing to ignore.",
    introducedIn: 13,
    parentId: "aunque",
    examples: [
      { es: "Aunque fracase, no voy a rendirme.", en: "Even if I fail, I’m not going to give up." },
    ],
  },
  {
    id: "aunque-indicative",
    label: "Aunque + indicative",
    kind: "pattern",
    meaning: "Even though. The situation is a fact.",
    note: "Aunque estoy cansado says you are tired right now, and you are still going.",
    introducedIn: 13,
    parentId: "aunque",
    examples: [
      { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
    ],
  },
  {
    id: "en-caso-de-que",
    label: "En caso de que",
    kind: "phrase",
    meaning: "In case / if. The next verb is subjunctive.",
    note: "This is the more formal cousin of por si. The next verb stays in the subjunctive.",
    introducedIn: 15,
    examples: [
      { es: "En caso de que cierren, nos metemos al bar.", en: "If they close, we’ll go into the bar." },
      { es: "En caso de que llegues tarde, te guardo un lugar.", en: "In case you arrive late, I’ll save you a seat." },
    ],
  },
  {
    id: "quedar",
    label: "Quedar",
    kind: "word",
    meaning: "To arrange to meet.",
    introducedIn: 15,
    examples: [
      { es: "Quedamos a las ocho.", en: "We’re meeting at eight." },
    ],
  },
  {
    id: "llevarse-bien",
    label: "Llevarse bien",
    kind: "phrase",
    meaning: "To get along.",
    introducedIn: 15,
    examples: [
      { es: "Nos llevamos muy bien.", en: "We get along very well." },
    ],
  },
  {
    id: "accidental-se",
    label: "Accidental se",
    kind: "pattern",
    meaning: "The thing is the subject. You are not the grammatical subject.",
    note: "This construction says the mishap happened to you. Se me olvidaron las llaves puts the keys in charge of the verb.",
    introducedIn: 16,
    examples: [
      { es: "Se me olvidaron las llaves.", en: "I forgot my keys." },
      { es: "Se me cayó el celular.", en: "I dropped my phone." },
      { es: "Se me perdió la cartera.", en: "I lost my wallet." },
    ],
  },
  {
    id: "se-me-olvido",
    label: "Se me olvidó / olvidaron",
    kind: "phrase",
    meaning: "Match the verb to the thing: singular olvidó, plural olvidaron.",
    introducedIn: 16,
    parentId: "accidental-se",
    examples: [
      { es: "Se me olvidó tu nombre.", en: "I forgot your name." },
      { es: "Se me olvidaron las llaves.", en: "I forgot my keys." },
    ],
  },
  {
    id: "se-me-hizo-tarde",
    label: "Se me hizo tarde",
    kind: "phrase",
    meaning: "I ended up running late.",
    introducedIn: 16,
    parentId: "accidental-se",
    examples: [
      { es: "Se me hizo tarde.", en: "I ended up running late." },
    ],
  },
  {
    id: "no-se-me-ocurrio",
    label: "No se me ocurrió",
    kind: "phrase",
    meaning: "It didn’t occur to me.",
    introducedIn: 16,
    parentId: "accidental-se",
    examples: [
      { es: "No se me ocurrió revisar.", en: "It didn’t occur to me to check." },
    ],
  },
  {
    id: "volverse",
    label: "Volverse",
    kind: "word",
    meaning: "A change in character. The participle is vuelto.",
    note: "Volverse is a slower change in how someone is, not a one-meeting mood.",
    introducedIn: 17,
    examples: [
      { es: "Con el tiempo, me he vuelto más paciente.", en: "Over time, I’ve become more patient." },
      { es: "Mi empresa se está volviendo más rentable.", en: "My company is becoming more profitable." },
    ],
  },
  {
    id: "hacerse",
    label: "Hacerse",
    kind: "word",
    meaning: "A change in status or identity.",
    note: "Hacerse is becoming something you were not: rich, famous, viral.",
    introducedIn: 17,
    examples: [
      { es: "Se hizo rico.", en: "He became rich." },
      { es: "Su video se hizo viral.", en: "Her video went viral." },
    ],
  },
  {
    id: "convertirse-en",
    label: "Convertirse en",
    kind: "pattern",
    meaning: "A transformation into something else.",
    note: "Convertirse en is the thing turning into a different thing, like a hobby becoming a business.",
    introducedIn: 17,
    examples: [
      { es: "Mi hobby se convirtió en un negocio.", en: "My hobby became a business." },
      { es: "Se convirtió en un negocio.", en: "It became a business." },
    ],
  },
  {
    id: "creo-que",
    label: "Creo que",
    kind: "pattern",
    meaning: "I think that. Certainty takes the indicative.",
    note: "If you are presenting the idea as your belief, keep the next verb in the indicative.",
    introducedIn: 18,
    examples: [
      { es: "Creo que va a funcionar.", en: "I think it’s going to work." },
      { es: "Es verdad que está cara.", en: "It’s true that it’s expensive." },
    ],
  },
  {
    id: "no-creo-que",
    label: "No creo que",
    kind: "pattern",
    meaning: "I don’t think that. Doubt takes the subjunctive.",
    note: "Negating the belief flips the next verb into the subjunctive.",
    introducedIn: 18,
    examples: [
      { es: "No creo que alcance el tiempo.", en: "I don’t think there’ll be enough time." },
    ],
  },
  {
    id: "dudar-que",
    label: "Dudar que",
    kind: "pattern",
    meaning: "To doubt that. The next verb is subjunctive.",
    introducedIn: 18,
    examples: [
      { es: "Dudo que encontremos otro lugar.", en: "I doubt we’ll find another place." },
      { es: "No es cierto que sea fácil.", en: "It’s not true that it’s easy." },
    ],
  },
  {
    id: "es-verdad-que",
    label: "Es verdad que",
    kind: "pattern",
    meaning: "It's true that.",
    introducedIn: 18,
    examples: [
      { es: "Es verdad que está cara.", en: "It's true that it's expensive." },
    ],
  },
  {
    id: "terminar-gerund",
    label: "Terminar + gerund",
    kind: "pattern",
    meaning: "How that stretch of time ended up.",
    introducedIn: 19,
    examples: [
      { es: "Terminamos platicando a oscuras.", en: "We ended up talking in the dark." },
    ],
  },
  {
    id: "irse-la-luz",
    label: "Se fue la luz",
    kind: "phrase",
    meaning: "The power went out.",
    introducedIn: 19,
    examples: [
      { es: "Un día se fue la luz.", en: "One day the power went out." },
      { es: "Se nos fue la luz.", en: "The power went out on us." },
    ],
  },
  {
    id: "present-perfect",
    label: "He + participle",
    kind: "pattern",
    meaning: "Experience or a state up to now.",
    introducedIn: 20,
    examples: [
      { es: "He vivido aquí tres meses.", en: "I’ve lived here for three months." },
      { es: "¿Has visto la lista?", en: "Have you seen the list?" },
      { es: "Todavía no he comido.", en: "I still haven’t eaten." },
    ],
  },
  {
    id: "past-perfect",
    label: "Había + participle",
    kind: "pattern",
    meaning: "The earlier past, before another past moment.",
    introducedIn: 20,
    examples: [
      { es: "Nunca había organizado un evento tan grande.", en: "I had never organized such a big event." },
      { es: "Cuando llegué, ya había empezado.", en: "When I arrived, it had already started." },
      { es: "Ya se habían ido.", en: "They had already left." },
      { es: "Había dicho que no iba a hablar.", en: "I had said I wasn’t going to speak." },
    ],
  },
  {
    id: "llevar-gerund",
    label: "Llevar + gerund",
    kind: "pattern",
    meaning: "To have been doing something for a length of time.",
    introducedIn: 20,
    examples: [
      { es: "Llevo tres meses viviendo aquí.", en: "I've been living here for three months." },
    ],
  },
  {
    id: "future",
    label: "Voy a / future",
    kind: "pattern",
    meaning: "A plan.",
    introducedIn: 21,
    examples: [
      { es: "El año que viene voy a abrir otra fecha.", en: "Next year I’m going to open another date." },
    ],
  },
  {
    id: "conditional",
    label: "Conditional",
    kind: "pattern",
    meaning: "What would happen. Hypothetical.",
    introducedIn: 21,
    examples: [
      { es: "Me gustaría vivir aquí otros cinco años.", en: "I’d like to live here another five years." },
      { es: "¿Vendrías de socio?", en: "Would you come in as a partner?" },
      { es: "Sería un buen año.", en: "It would be a good year." },
      { es: "Si tuviera más calma, me retiraría.", en: "If I had more calm, I would retire." },
    ],
  },
  {
    id: "me-retiro",
    label: "Retirarse",
    kind: "word",
    meaning: "To retire.",
    introducedIn: 21,
    examples: [
      { es: "Todavía no me retiro.", en: "I'm not retiring yet." },
    ],
  },
  {
    id: "si-imperfect-subjunctive",
    label: "Si + imperfect subjunctive",
    kind: "pattern",
    meaning: "If something were true, then the conditional.",
    note: "Si tuviera otra semana is a situation that is not true right now. The result uses the conditional: movería.",
    introducedIn: 21,
    parentId: "conditional",
    examples: [
      { es: "Si tuviera más dinero, me retiraría.", en: "If I had more money, I would retire." },
      { es: "Si tuviera otra semana, movería la fecha.", en: "If I had another week, I’d move the date." },
      { es: "Si el salón estuviera libre, lo apartaría.", en: "If the hall were free, I’d book it." },
    ],
  },
  {
    id: "alguien-que",
    label: "Subjunctive for unspecified people",
    kind: "pattern",
    meaning: "When the person is not someone you already know, the clause takes the subjunctive.",
    introducedIn: 22,
    examples: [
      { es: "Quiero a alguien que me entienda.", en: "I want someone who understands me." },
      { es: "Busco a alguien que me haga feliz.", en: "I’m looking for someone who makes me happy." },
      { es: "No busco a alguien que lo tenga todo.", en: "I’m not looking for someone who has it all." },
    ],
  },
  {
    id: "con-quien-pueda",
    label: "Con quien pueda",
    kind: "phrase",
    meaning: "With whom I can. Also subjunctive.",
    introducedIn: 22,
    parentId: "alguien-que",
    examples: [
      { es: "Quiero a alguien con quien pueda compartir mi vida.", en: "I want someone with whom I can share my life." },
    ],
  },
  {
    id: "polite-conditional",
    label: "Polite conditional",
    kind: "pattern",
    meaning: "Softens a real request.",
    introducedIn: 23,
    examples: [
      { es: "¿Podríamos mover la fecha?", en: "Could we move the date?" },
      { es: "Nos ayudaría mucho.", en: "It would help us a lot." },
      { es: "¿Les parecería bien el jueves?", en: "Would Thursday work for you?" },
    ],
  },
  {
    id: "quisiera",
    label: "Quisiera",
    kind: "word",
    meaning: "I’d like. Polite.",
    introducedIn: 23,
    parentId: "polite-conditional",
    examples: [
      { es: "Quisiera confirmarlo por escrito.", en: "I’d like to confirm it in writing." },
    ],
  },
  {
    id: "ustedes-commands",
    label: "Ustedes commands",
    kind: "pattern",
    meaning: "Attach pronouns to affirmative commands. Put them first on negative commands.",
    introducedIn: 24,
    examples: [
      { es: "Díganle al técnico que lo revise.", en: "Tell the technician to check it." },
      { es: "No me digan que no hay otro.", en: "Don’t tell me there isn’t another one." },
    ],
  },
  {
    id: "fallar",
    label: "Fallar",
    kind: "word",
    meaning: "To fail.",
    introducedIn: 24,
    examples: [
      { es: "El sonido falló.", en: "The sound failed." },
    ],
  },
  {
    id: "por-vs-para",
    label: "Por vs. para",
    kind: "contrast",
    meaning: "Por and para both mean for, but they mark different reasons.",
    note: "Por is exchange, movement through, or cause. Para is a deadline, a recipient, or a destination.",
    introducedIn: 25,
    examples: [
      { es: "Pagué el depósito por el salón.", en: "I paid the deposit for the hall." },
      { es: "El resto es para el viernes.", en: "The rest is due Friday." },
    ],
  },
  {
    id: "por",
    label: "Por",
    kind: "word",
    meaning: "Exchange, cause, or the place you pass through.",
    note: "Pagué el depósito por el salón means the money was in exchange for using the hall.",
    introducedIn: 25,
    parentId: "por-vs-para",
    examples: [
      { es: "Pagué el depósito por el salón.", en: "I paid the deposit for the hall." },
      { es: "Pasé por el banco.", en: "I stopped by the bank." },
      { es: "Gracias por la espera.", en: "Thanks for waiting." },
    ],
  },
  {
    id: "para",
    label: "Para",
    kind: "word",
    meaning: "Destination, deadline, or recipient.",
    note: "Para el viernes is the due date. Para mi contador is who the receipt is for.",
    introducedIn: 25,
    parentId: "por-vs-para",
    examples: [
      { es: "El resto es para el viernes.", en: "The rest is due Friday." },
      { es: "El recibo es para mi contador.", en: "The receipt is for my accountant." },
      { es: "Esto es para los artistas.", en: "This is for the artists." },
    ],
  },
  {
    id: "canon",
    label: "Cañón",
    kind: "word",
    meaning: "Rough or intense. Informal.",
    note: "Use this with friends. With a client, say complicado or pesado instead.",
    introducedIn: 26,
    examples: [
      { es: "Está cañón el tráfico.", en: "Traffic is rough." },
    ],
  },
  {
    id: "no-manches",
    label: "No manches",
    kind: "phrase",
    meaning: "No way / you’re kidding. Informal.",
    note: "This is a casual reaction. Keep it with friends, not in a client email.",
    introducedIn: 26,
    examples: [
      { es: "No manches.", en: "No way. / You’re kidding." },
    ],
  },
  {
    id: "andale",
    label: "Ándale",
    kind: "word",
    meaning: "Come on / that’s right.",
    introducedIn: 26,
    examples: [
      { es: "Ándale.", en: "Come on. / That’s right." },
    ],
  },
  {
    id: "sale",
    label: "Sale",
    kind: "word",
    meaning: "Ok / deal.",
    note: "Sale closes a plan among friends. With a client, está bien or de acuerdo is safer.",
    introducedIn: 26,
    examples: [
      { es: "Sale.", en: "Ok. / Deal." },
    ],
  },
  {
    id: "echale-ganas",
    label: "Échale ganas",
    kind: "phrase",
    meaning: "Give it your best.",
    introducedIn: 26,
    examples: [
      { es: "Échale ganas.", en: "Give it your best." },
    ],
  },
  {
    id: "primero",
    label: "Primero",
    kind: "word",
    meaning: "At first. Opens the story.",
    introducedIn: 27,
    examples: [
      { es: "Primero pensé que nadie iba a llegar.", en: "At first I thought nobody was going to arrive." },
    ],
  },
  {
    id: "luego",
    label: "Luego",
    kind: "word",
    meaning: "Then. The next event.",
    introducedIn: 27,
    examples: [
      { es: "Luego se llenó la sala.", en: "Then the room filled up." },
    ],
  },
  {
    id: "al-final",
    label: "Al final",
    kind: "phrase",
    meaning: "In the end.",
    introducedIn: 27,
    examples: [
      { es: "Al final tocaron otra rola.", en: "In the end they played another song." },
    ],
  },
  {
    id: "o-sea",
    label: "O sea",
    kind: "phrase",
    meaning: "I mean. Restates the point.",
    introducedIn: 27,
    examples: [
      { es: "O sea, salió mucho mejor.", en: "I mean, it turned out much better." },
    ],
  },
  {
    id: "por-eso",
    label: "Por eso",
    kind: "phrase",
    meaning: "That's why.",
    introducedIn: 27,
    examples: [
      { es: "Por eso me quedé hasta el final.", en: "That's why I stayed until the end." },
    ],
  },
  {
    id: "ojala",
    label: "Ojalá",
    kind: "word",
    meaning: "I wish. With the imperfect subjunctive, the wish is not real now.",
    introducedIn: 29,
    examples: [
      { es: "Ojalá pudiera decidirlo hoy.", en: "I wish I could decide it today." },
    ],
  },
  {
    id: "no-es-que",
    label: "No es que",
    kind: "phrase",
    meaning: "It’s not that. The next verb is subjunctive.",
    introducedIn: 29,
    examples: [
      { es: "No es que quiera cancelar.", en: "It’s not that I want to cancel." },
      { es: "No es que sea frío.", en: "It’s not that he’s cold." },
    ],
  },
  {
    id: "como-si",
    label: "Como si",
    kind: "phrase",
    meaning: "As if.",
    note: "Como si takes the imperfect subjunctive.",
    introducedIn: 29,
    examples: [
      { es: "Como si no importara.", en: "As if it didn't matter." },
    ],
  },
  {
    id: "conditional-perfect",
    label: "Conditional perfect",
    kind: "pattern",
    meaning: "If I had done something. Then habría + participle.",
    introducedIn: 30,
    examples: [
      { es: "Si hubiera sabido que venías, me habría quedado.", en: "If I had known you were coming, I would have stayed." },
      { es: "Si hubiera sabido el precio, no lo habría comprado.", en: "If I had known the price, I wouldn’t have bought it." },
      { es: "Si lo hubiera planeado, no habría salido tan bien.", en: "If I had planned it, it wouldn’t have turned out so well." },
      { es: "Si hubiera sabido, habría salido antes.", en: "If I had known, I would have left earlier." },
    ],
  },
  {
    id: "pronoun-habria",
    label: "Pronoun + habría",
    kind: "pattern",
    meaning: "The pronoun goes before habría.",
    introducedIn: 30,
    parentId: "conditional-perfect",
    examples: [
      { es: "No lo habría comprado.", en: "I wouldn’t have bought it." },
    ],
  },
  {
    id: "por-un-lado",
    label: "Por un lado",
    kind: "phrase",
    meaning: "On one hand.",
    introducedIn: 31,
    examples: [
      { es: "Por un lado, nos daría aire.", en: "On one hand, it would give us room." },
    ],
  },
  {
    id: "por-otro",
    label: "Por otro",
    kind: "phrase",
    meaning: "On the other.",
    introducedIn: 31,
    examples: [
      { es: "Por otro, perderíamos el control.", en: "On the other, we’d lose control." },
    ],
  },
  {
    id: "dicho-esto",
    label: "Dicho esto",
    kind: "phrase",
    meaning: "That said.",
    introducedIn: 31,
    examples: [
      { es: "Dicho esto, el margen mejoró.", en: "That said, the margin improved." },
    ],
  },
  {
    id: "aun-asi",
    label: "Aun así",
    kind: "phrase",
    meaning: "Even so.",
    introducedIn: 31,
    examples: [
      { es: "Aun así, no firmaría.", en: "Even so, I wouldn’t sign." },
      { es: "Aun así, no me convence.", en: "Even so, it doesn’t convince me." },
      { es: "Aun así, salió bien.", en: "Even so, it went well." },
    ],
  },
  {
    id: "clausula-de-salida",
    label: "Cláusula de salida",
    kind: "phrase",
    meaning: "Exit clause.",
    introducedIn: 31,
    examples: [
      { es: "Sin una cláusula de salida, no.", en: "Without an exit clause, no." },
    ],
  },
  {
    id: "tender-a",
    label: "Tender a",
    kind: "pattern",
    meaning: "To tend to.",
    introducedIn: 32,
    examples: [
      { es: "Tiende a dudar.", en: "He tends to hesitate." },
    ],
  },
  {
    id: "cerrarse",
    label: "Cerrarse",
    kind: "word",
    meaning: "To shut down.",
    introducedIn: 32,
    examples: [
      { es: "Se cierra cuando hay presión.", en: "He shuts down when there’s pressure." },
    ],
  },
  {
    id: "arrepentirse",
    label: "Arrepentirse",
    kind: "word",
    meaning: "To regret.",
    introducedIn: 32,
    examples: [
      { es: "Me acelero y después me arrepiento.", en: "I speed up and then I regret it." },
    ],
  },
  {
    id: "al-reves",
    label: "Al revés",
    kind: "phrase",
    meaning: "The other way around.",
    introducedIn: 32,
    examples: [
      { es: "Me pasa al revés.", en: "It happens the other way around for me." },
    ],
  },
  {
    id: "dijo-que",
    label: "Dijo que",
    kind: "pattern",
    meaning: "Reported speech. The tense usually steps back.",
    introducedIn: 33,
    examples: [
      { es: "Me dijo que ya lo había mandado.", en: "He told me he had already sent it." },
      { es: "Le dije que lo haría esa tarde.", en: "I told him I would do it that afternoon." },
    ],
  },
  {
    id: "pregunte-si",
    label: "Pregunté si",
    kind: "pattern",
    meaning: "A reported yes/no question.",
    introducedIn: 33,
    examples: [
      { es: "Le pregunté si podía esperar.", en: "I asked him if he could wait." },
    ],
  },
  {
    id: "pidio-que",
    label: "Pidió que",
    kind: "pattern",
    meaning: "Asked someone to do something. The next verb is subjunctive.",
    introducedIn: 33,
    examples: [
      { es: "Me contestó que lo confirmara por escrito.", en: "He told me to confirm it in writing." },
      { es: "Me pidió que llamara.", en: "He asked me to call." },
    ],
  },
  {
    id: "segun",
    label: "Según",
    kind: "word",
    meaning: "According to.",
    introducedIn: 33,
    examples: [
      { es: "Según él, ya estaba listo.", en: "According to him, it was already ready." },
    ],
  },
  {
    id: "tiene-razon-en",
    label: "Tiene razón en",
    kind: "phrase",
    meaning: "He’s right about. Grant a point.",
    introducedIn: 34,
    examples: [
      { es: "Tiene razón en el costo.", en: "He’s right about the cost." },
    ],
  },
  {
    id: "donde-no-coincido",
    label: "Donde no coincido",
    kind: "phrase",
    meaning: "Where I don’t agree. Locate the disagreement.",
    introducedIn: 34,
    examples: [
      { es: "Donde no coincido es en la solución.", en: "Where I don’t agree is on the solution." },
    ],
  },
  {
    id: "reconocer",
    label: "Reconocer",
    kind: "word",
    meaning: "To acknowledge.",
    introducedIn: 34,
    examples: [
      { es: "Se puede reconocer el problema.", en: "You can acknowledge the problem." },
    ],
  },
  {
    id: "que-relax",
    label: "Qué relax",
    kind: "phrase",
    meaning: "Said against an obvious mess, this is sarcasm.",
    introducedIn: 35,
    examples: [
      { es: "Sí, claro, qué relax.", en: "Yes, of course, so relaxing." },
    ],
  },
  {
    id: "no-en-serio",
    label: "No, en serio",
    kind: "phrase",
    meaning: "No, seriously. The repair after the joke.",
    introducedIn: 35,
    examples: [
      { es: "No, en serio.", en: "No, seriously." },
    ],
  },
  {
    id: "era-broma",
    label: "Era broma",
    kind: "phrase",
    meaning: "It was a joke.",
    introducedIn: 35,
    examples: [
      { es: "Era broma.", en: "It was a joke." },
    ],
  },
  {
    id: "ya-entendi",
    label: "Ya entendí",
    kind: "phrase",
    meaning: "Okay, I get it.",
    introducedIn: 35,
    examples: [
      { es: "Ya, ya entendí.", en: "Okay, okay, I get it." },
    ],
  },
  {
    id: "salir-leave",
    label: "Salir",
    kind: "word",
    meaning: "To leave or go out.",
    introducedIn: 35,
    examples: [
      { es: "Salimos a las ocho.", en: "We leave at eight." },
    ],
  },
  {
    id: "friend-register",
    label: "Friend register",
    kind: "contrast",
    meaning: "Friend register.",
    note: "These words sound natural with a friend. They sound too casual in a client thread.",
    introducedIn: 36,
    examples: [
      { es: "Está cañón, pero sale.", en: "It’s rough, but ok." },
    ],
  },
  {
    id: "client-register",
    label: "Client register",
    kind: "contrast",
    meaning: "Client register.",
    note: "Same idea as cañón and sale, said in a calmer professional voice.",
    introducedIn: 36,
    examples: [
      { es: "El traslado está complicado.", en: "The transfer is complicated." },
      { es: "Prefiero confirmar la hora.", en: "I’d rather confirm the time." },
    ],
  },
  {
    id: "quedo-al-pendiente",
    label: "Quedo al pendiente",
    kind: "phrase",
    meaning: "I’ll keep an eye on it. Professional.",
    introducedIn: 36,
    examples: [
      { es: "Quedo al pendiente.", en: "I’ll keep an eye on it." },
    ],
  },
  {
    id: "se-tardo",
    label: "Se tardó",
    kind: "phrase",
    meaning: "Took a long time.",
    introducedIn: 37,
    examples: [
      { es: "El camión se tardó.", en: "The bus took forever." },
    ],
  },
  {
    id: "marcar",
    label: "Marcar",
    kind: "word",
    meaning: "To call someone, in casual Mexican Spanish.",
    introducedIn: 37,
    examples: [
      { es: "Les marqué y no contestaron.", en: "I called them and they didn’t answer." },
    ],
  },
  {
    id: "irse-caminando",
    label: "Irse caminando",
    kind: "phrase",
    meaning: "To leave on foot.",
    introducedIn: 37,
    examples: [
      { es: "Me fui caminando.", en: "I left on foot." },
      { es: "Me fui a pie.", en: "I left on foot." },
    ],
  },
  {
    id: "contestar",
    label: "Contestar",
    kind: "word",
    meaning: "To answer.",
    introducedIn: 37,
    examples: [
      { es: "Les marqué y no contestaron.", en: "I called them and they didn't answer." },
    ],
  },
  {
    id: "tener-hambre",
    label: "Tener hambre",
    kind: "phrase",
    meaning: "To be hungry.",
    introducedIn: 37,
    examples: [
      { es: "Estaba hambriento.", en: "I was starving." },
      { es: "Tenía hambre.", en: "I was hungry." },
    ],
  },
  {
    id: "oye-le-movemos",
    label: "Oye, ¿le movemos?",
    kind: "phrase",
    meaning: "Informal. Fits in a text.",
    introducedIn: 39,
    examples: [
      { es: "Oye, ¿le movemos la junta?", en: "Hey, can we move the meeting?" },
    ],
  },
  {
    id: "podriamos-recorrer",
    label: "¿Podríamos recorrer…?",
    kind: "phrase",
    meaning: "Professional. Fits in an email.",
    introducedIn: 39,
    examples: [
      { es: "¿Podríamos recorrer la reunión al jueves?", en: "Could we push the meeting to Thursday?" },
    ],
  },
  {
    id: "mandar-correo",
    label: "Mandar el correo",
    kind: "phrase",
    meaning: "To send the email.",
    introducedIn: 39,
    examples: [
      { es: "Te mando el correo hoy.", en: "I'll send you the email today." },
    ],
  },
  {
    id: "mover-reunion",
    label: "Mover la reunión",
    kind: "phrase",
    meaning: "To move a meeting.",
    introducedIn: 39,
    examples: [
      { es: "¿Puedes moverla?", en: "Can you move it?" },
    ],
  },
  {
    id: "concedo-que",
    label: "Concedo que",
    kind: "phrase",
    meaning: "I grant that. Opens the other side.",
    introducedIn: 40,
    examples: [
      { es: "Concedo que el costo importa.", en: "I grant that cost matters." },
    ],
  },
  {
    id: "ahora-bien",
    label: "Ahora bien",
    kind: "phrase",
    meaning: "Now. Turns the argument.",
    introducedIn: 40,
    examples: [
      { es: "Ahora bien, no es el único criterio.", en: "Now, it is not the only criterion." },
    ],
  },
  {
    id: "en-cambio",
    label: "En cambio",
    kind: "phrase",
    meaning: "By contrast.",
    introducedIn: 40,
    examples: [
      { es: "En cambio, el control sí cambia el negocio.", en: "By contrast, control does change the business." },
    ],
  },
  {
    id: "entender-argumento",
    label: "Entiendo el argumento",
    kind: "phrase",
    meaning: "I understand the argument.",
    introducedIn: 34,
    examples: [
      { es: "Entiendo el argumento.", en: "I understand the argument." },
    ],
  },
  {
    id: "vender-mayoria",
    label: "Vender la mayoría",
    kind: "phrase",
    meaning: "To sell the majority stake.",
    introducedIn: 40,
    examples: [
      { es: "No vendo la mayoría.", en: "I'm not selling the majority." },
    ],
  },
  {
    id: "por-lo-tanto",
    label: "Por lo tanto",
    kind: "phrase",
    meaning: "Therefore. Lands the conclusion.",
    introducedIn: 40,
    examples: [
      { es: "Por lo tanto, no vendería la mayoría.", en: "Therefore I would not sell the majority." },
    ],
  },
  {
    id: "follow-up-answers",
    label: "Follow-up answers",
    kind: "pattern",
    meaning: "Answer the question you were asked, in one or two sentences, then stop.",
    introducedIn: 41,
    examples: [
      { es: "Me fui caminando.", en: "I walked." },
      { es: "No me enojé. Tenía hambre.", en: "I didn’t get angry. I was hungry." },
      { es: "La moví al jueves.", en: "I moved it to Thursday." },
    ],
  },
  {
    id: "register",
    label: "Register",
    kind: "contrast",
    meaning: "Same day, two ways of saying it.",
    introducedIn: 42,
    examples: [
      { es: "Le dije que podíamos recorrerla.", en: "I told him we could push it." },
      { es: "Les dije que estaba cañón.", en: "I told them it was rough." },
    ],
  },
  {
    id: "alto",
    label: "Alto",
    kind: "word",
    meaning: "Tall, or high.",
    note: "Alto is tall for a person and high for a thing. It agrees: alto, alta, altos, altas.",
    introducedIn: 43,
    examples: [
      { es: "Mi hermano es más alto que yo.", en: "My brother is taller than me." },
      { es: "Una mujer alta entró a la oficina.", en: "A tall woman walked into the office." }
    ],
  },
  {
    id: "bajo",
    label: "Bajo",
    kind: "word",
    meaning: "Short, or low.",
    note: "Bajo is short for a person and low for a thing, like a table or a ceiling.",
    introducedIn: 43,
    examples: [
      { es: "La mesa es baja.", en: "The table is low." },
      { es: "Mi hermana es baja.", en: "My sister is short." }
    ],
  },
  {
    id: "fuerte",
    label: "Fuerte",
    kind: "word",
    meaning: "Strong.",
    note: "Fuerte does not change for gender. A loud noise can also be fuerte.",
    introducedIn: 43,
    examples: [
      { es: "Yo soy más fuerte.", en: "I’m stronger." },
      { es: "El café está fuerte.", en: "The coffee is strong." }
    ],
  },
  {
    id: "ocupado",
    label: "Ocupado",
    kind: "word",
    meaning: "Busy.",
    note: "Estar ocupado is busy right now. A bathroom can also be ocupado: taken.",
    introducedIn: 43,
    examples: [
      { es: "Hoy está ocupado.", en: "He’s busy today." },
      { es: "Estoy ocupada hoy.", en: "I’m busy today." }
    ],
  },
  {
    id: "preocupado",
    label: "Preocupado",
    kind: "word",
    meaning: "Worried.",
    note: "Estar preocupado is the feeling. Preocuparse por is the verb, already in lesson 3.",
    introducedIn: 43,
    examples: [
      { es: "Está un poco preocupado.", en: "He’s a little worried." },
      { es: "Estoy preocupada.", en: "I’m worried." }
    ],
  },
  {
    id: "triste",
    label: "Triste",
    kind: "word",
    meaning: "Sad.",
    introducedIn: 43,
    examples: [
      { es: "Estoy triste porque se canceló.", en: "I’m sad because it was canceled." }
    ],
  },
  {
    id: "loco",
    label: "Loco",
    kind: "word",
    meaning: "Crazy.",
    note: "¿Estás loco? is common and blunt. It is not a diagnosis in casual talk.",
    introducedIn: 43,
    examples: [
      { es: "No estoy loco.", en: "I’m not crazy." },
      { es: "¿Estás loca?", en: "Are you crazy?" }
    ],
  },
  {
    id: "viejo",
    label: "Viejo",
    kind: "word",
    meaning: "Old.",
    note: "Viejo is normal for things. Pointed at a person it can sound blunt, so mayor is kinder.",
    introducedIn: 43,
    examples: [
      { es: "El libro es viejo.", en: "The book is old." },
      { es: "Su jefe es viejo.", en: "His boss is old." }
    ],
  },
  {
    id: "mayor",
    label: "Mayor",
    kind: "word",
    meaning: "Older, or elderly.",
    note: "Mayor is the safer word for an older person. It can also mean bigger or main.",
    introducedIn: 43,
    parentId: "viejo",
    examples: [
      { es: "Mi abuelo es mayor.", en: "My grandfather is elderly." }
    ],
  },
  {
    id: "pequeno",
    label: "Pequeño",
    kind: "word",
    meaning: "Small.",
    introducedIn: 43,
    examples: [
      { es: "El departamento es pequeño.", en: "The apartment is small." },
      { es: "La caja es pequeña.", en: "The box is small." }
    ],
  },
  {
    id: "buen",
    label: "Buen",
    kind: "word",
    meaning: "Good, before a masculine singular noun.",
    note: "Bueno becomes buen only in that slot: un buen día, un buen café. After the noun it stays bueno.",
    introducedIn: 43,
    examples: [
      { es: "Es un buen día para caminar.", en: "It’s a good day to walk." },
      { es: "Un buen café, por favor.", en: "A good coffee, please." }
    ],
  },
  {
    id: "primer",
    label: "Primer",
    kind: "word",
    meaning: "First, before a masculine singular noun.",
    note: "Primero becomes primer here: el primer piso, el primer día.",
    introducedIn: 43,
    parentId: "primero",
    examples: [
      { es: "Vivo en el primer piso.", en: "I live on the first floor." }
    ],
  },
  {
    id: "nuevo",
    label: "Nuevo",
    kind: "word",
    meaning: "New.",
    note: "Nuevo usually follows the noun: un celular nuevo. Before the noun it can mean another one.",
    introducedIn: 44,
    examples: [
      { es: "Tengo un celular nuevo.", en: "I have a new phone." },
      { es: "El depa nuevo es pequeño.", en: "The new apartment is small." }
    ],
  },
  {
    id: "importante",
    label: "Importante",
    kind: "word",
    meaning: "Important.",
    introducedIn: 44,
    examples: [
      { es: "La renta es importante.", en: "The rent is important." },
      { es: "Es importante llegar temprano.", en: "It’s important to arrive early." }
    ],
  },
  {
    id: "posible",
    label: "Posible",
    kind: "word",
    meaning: "Possible.",
    introducedIn: 44,
    examples: [
      { es: "¿Es posible pagar menos?", en: "Is it possible to pay less?" }
    ],
  },
  {
    id: "imposible",
    label: "Imposible",
    kind: "word",
    meaning: "Impossible.",
    introducedIn: 44,
    parentId: "posible",
    examples: [
      { es: "No es imposible.", en: "It isn’t impossible." }
    ],
  },
  {
    id: "igual",
    label: "Igual",
    kind: "word",
    meaning: "The same.",
    note: "Igual a means the same as. Igual can also mean equally.",
    introducedIn: 44,
    examples: [
      { es: "No es igual al de antes.", en: "It isn’t the same as the last one." },
      { es: "No es igual a la foto.", en: "It isn’t the same as the photo." }
    ],
  },
  {
    id: "raro",
    label: "Raro",
    kind: "word",
    meaning: "Strange, or odd.",
    note: "In everyday talk raro is strange. Rare, as in uncommon, is less often the meaning you need.",
    introducedIn: 44,
    examples: [
      { es: "El otro era raro.", en: "The other one was strange." }
    ],
  },
  {
    id: "normal",
    label: "Normal",
    kind: "word",
    meaning: "Normal.",
    introducedIn: 44,
    examples: [
      { es: "Este es normal.", en: "This one is normal." }
    ],
  },
  {
    id: "necesario",
    label: "Necesario",
    kind: "word",
    meaning: "Necessary.",
    introducedIn: 44,
    examples: [
      { es: "Es necesario firmar hoy.", en: "It’s necessary to sign today." }
    ],
  },
  {
    id: "rapido",
    label: "Rápido",
    kind: "word",
    meaning: "Fast, or quickly.",
    note: "After a noun it is an adjective. After a verb it is an adverb: ven rápido.",
    introducedIn: 44,
    examples: [
      { es: "Ven rápido.", en: "Come quickly." },
      { es: "El camión es rápido.", en: "The bus is fast." }
    ],
  },
  {
    id: "seguro",
    label: "Seguro",
    kind: "word",
    meaning: "Sure, or safe.",
    note: "Estoy seguro means I am sure. Es seguro means it is safe. The verb chooses the meaning.",
    introducedIn: 44,
    examples: [
      { es: "Estoy seguro de que sí.", en: "I’m sure that yes." },
      { es: "El barrio es seguro.", en: "The neighborhood is safe." }
    ],
  },
  {
    id: "diferente",
    label: "Diferente",
    kind: "word",
    meaning: "Different.",
    note: "En México, diferente a is the everyday form.",
    introducedIn: 44,
    examples: [
      { es: "Es diferente a lo que pensé.", en: "It’s different from what I thought." }
    ],
  },
  {
    id: "familia",
    label: "Familia",
    kind: "word",
    meaning: "Family.",
    note: "Familia is singular: la familia llega, not llegan.",
    introducedIn: 45,
    examples: [
      { es: "Mi familia llega el domingo.", en: "My family arrives on Sunday." }
    ],
  },
  {
    id: "padre",
    label: "Padre",
    kind: "word",
    meaning: "Father.",
    note: "Padre is a bit careful. At home people say papá.",
    introducedIn: 45,
    examples: [
      { es: "Mi padre viene en camión.", en: "My father comes by bus." },
      { es: "Mi papá viene el domingo.", en: "My dad comes on Sunday." }
    ],
  },
  {
    id: "madre",
    label: "Madre",
    kind: "word",
    meaning: "Mother.",
    note: "Madre is a bit careful. At home people say mamá.",
    introducedIn: 45,
    examples: [
      { es: "Mi madre trabaja ese día.", en: "My mother works that day." }
    ],
  },
  {
    id: "hijo",
    label: "Hijo",
    kind: "word",
    meaning: "Son.",
    note: "Hijos can mean sons, or children of either gender.",
    introducedIn: 45,
    examples: [
      { es: "Mi hijo se queda con mi abuela.", en: "My son stays with my grandmother." }
    ],
  },
  {
    id: "hija",
    label: "Hija",
    kind: "word",
    meaning: "Daughter.",
    introducedIn: 45,
    examples: [
      { es: "Mi hija tiene ocho años.", en: "My daughter is eight." }
    ],
  },
  {
    id: "esposa",
    label: "Esposa",
    kind: "word",
    meaning: "Wife.",
    introducedIn: 45,
    examples: [
      { es: "Mi esposa trabaja el domingo.", en: "My wife works on Sunday." }
    ],
  },
  {
    id: "esposo",
    label: "Esposo",
    kind: "word",
    meaning: "Husband.",
    note: "Marido is also common for husband.",
    introducedIn: 45,
    parentId: "esposa",
    examples: [
      { es: "Él es mi esposo.", en: "He is my husband." }
    ],
  },
  {
    id: "hermano",
    label: "Hermano",
    kind: "word",
    meaning: "Brother.",
    note: "Hermanos can mean siblings, not only brothers. Hermana is sister.",
    introducedIn: 45,
    examples: [
      { es: "Mi hermano recoge a todos.", en: "My brother picks everyone up." },
      { es: "Mis hermanos llegan juntos.", en: "My siblings arrive together." }
    ],
  },
  {
    id: "gente",
    label: "Gente",
    kind: "word",
    meaning: "People.",
    note: "Gente is singular: hay mucha gente.",
    introducedIn: 45,
    examples: [
      { es: "Hay mucha gente en la terminal.", en: "There are a lot of people at the station." }
    ],
  },
  {
    id: "hombre",
    label: "Hombre",
    kind: "word",
    meaning: "Man.",
    introducedIn: 45,
    examples: [
      { es: "Un hombre preguntó por la salida.", en: "A man asked about the exit." }
    ],
  },
  {
    id: "mujer",
    label: "Mujer",
    kind: "word",
    meaning: "Woman.",
    introducedIn: 45,
    examples: [
      { es: "Una mujer espera en la puerta.", en: "A woman is waiting at the door." }
    ],
  },
  {
    id: "abuelo",
    label: "Abuelo",
    kind: "word",
    meaning: "Grandfather.",
    note: "Abuela is grandmother. Abuelos can mean grandparents.",
    introducedIn: 45,
    examples: [
      { es: "Mi abuelo vive en Puebla.", en: "My grandfather lives in Puebla." },
      { es: "Mi hijo se queda con mi abuela.", en: "My son stays with my grandmother." }
    ],
  },
  {
    id: "hola",
    label: "Hola",
    kind: "phrase",
    meaning: "Hi.",
    introducedIn: 46,
    examples: [
      { es: "Hola, ¿cómo estás?", en: "Hi, how are you?" }
    ],
  },
  {
    id: "buenos-dias",
    label: "Buenos días",
    kind: "phrase",
    meaning: "Good morning.",
    introducedIn: 46,
    examples: [
      { es: "Hola, buenos días.", en: "Hi, good morning." }
    ],
  },
  {
    id: "buenas-tardes",
    label: "Buenas tardes",
    kind: "phrase",
    meaning: "Good afternoon.",
    introducedIn: 46,
    parentId: "buenos-dias",
    examples: [
      { es: "Buenas tardes.", en: "Good afternoon." }
    ],
  },
  {
    id: "perdon",
    label: "Perdón",
    kind: "phrase",
    meaning: "Sorry.",
    note: "Perdón is the short sorry. Disculpe is more careful with a stranger.",
    introducedIn: 46,
    examples: [
      { es: "Perdón por llegar tarde.", en: "Sorry for arriving late." }
    ],
  },
  {
    id: "por-favor",
    label: "Por favor",
    kind: "phrase",
    meaning: "Please.",
    introducedIn: 46,
    examples: [
      { es: "¿Me pasas la sal, por favor?", en: "Can you pass me the salt, please?" }
    ],
  },
  {
    id: "claro",
    label: "Claro",
    kind: "word",
    meaning: "Sure. Of course.",
    note: "Claro is the everyday yes. Claro que sí is warmer. It is not only the adjective clear.",
    introducedIn: 46,
    examples: [
      { es: "Claro.", en: "Sure." },
      { es: "Claro que sí.", en: "Of course." }
    ],
  },
  {
    id: "genial",
    label: "Genial",
    kind: "word",
    meaning: "Great. Awesome.",
    introducedIn: 46,
    examples: [
      { es: "Qué genial que viniste.", en: "How great that you came." }
    ],
  },
  {
    id: "suerte",
    label: "Suerte",
    kind: "word",
    meaning: "Luck.",
    note: "Suerte on its own is good luck. Tener suerte is to be lucky.",
    introducedIn: 46,
    examples: [
      { es: "Suerte en la junta.", en: "Good luck in the meeting." }
    ],
  },
  {
    id: "adios",
    label: "Adiós",
    kind: "phrase",
    meaning: "Goodbye.",
    note: "Adiós is a real goodbye. Nos vemos is the lighter I’ll see you.",
    introducedIn: 46,
    examples: [
      { es: "Adiós, nos vemos.", en: "Bye, see you." }
    ],
  },
  {
    id: "gracias",
    label: "Gracias",
    kind: "phrase",
    meaning: "Thank you.",
    introducedIn: 46,
    examples: [
      { es: "Gracias. No hay de qué.", en: "Thanks. Don’t mention it." }
    ],
  },
  {
    id: "decir",
    label: "Decir",
    kind: "word",
    meaning: "To say, or to tell.",
    note: "Decir is irregular: digo, dices, dice. Dime is tell me.",
    introducedIn: 47,
    examples: [
      { es: "Dime qué pasó.", en: "Tell me what happened." },
      { es: "Digo la verdad.", en: "I tell the truth." }
    ],
  },
  {
    id: "mirar",
    label: "Mirar",
    kind: "word",
    meaning: "To look at.",
    note: "Mirar is to look. Ver is to see.",
    introducedIn: 47,
    examples: [
      { es: "Mira, no encuentro las llaves.", en: "Look, I can’t find the keys." }
    ],
  },
  {
    id: "encontrar",
    label: "Encontrar",
    kind: "word",
    meaning: "To find.",
    note: "The stem changes: encuentro, encuentras, encuentra.",
    introducedIn: 47,
    examples: [
      { es: "No encuentro el teléfono.", en: "I can’t find the phone." }
    ],
  },
  {
    id: "escuchar",
    label: "Escuchar",
    kind: "word",
    meaning: "To listen.",
    note: "Escuchar is to listen. Oír is to hear.",
    introducedIn: 47,
    examples: [
      { es: "Escucha un momento.", en: "Listen for a moment." }
    ],
  },
  {
    id: "entrar",
    label: "Entrar",
    kind: "word",
    meaning: "To go in.",
    note: "In everyday Mexican Spanish, entrar a: entro a la cocina.",
    introducedIn: 47,
    examples: [
      { es: "Entra a la cocina.", en: "Go into the kitchen." }
    ],
  },
  {
    id: "buscar",
    label: "Buscar",
    kind: "word",
    meaning: "To look for.",
    note: "Buscar already includes for. Busco las llaves, not busco para las llaves.",
    introducedIn: 47,
    examples: [
      { es: "Busca en la cocina.", en: "Look in the kitchen." }
    ],
  },
  {
    id: "poner",
    label: "Poner",
    kind: "word",
    meaning: "To put.",
    note: "Poner is irregular: pongo, pones, pone. The tú command is pon.",
    introducedIn: 47,
    examples: [
      { es: "Yo pongo el agua.", en: "I’ll put the water on." },
      { es: "Ponlo en la mesa.", en: "Put it on the table." }
    ],
  },
  {
    id: "ayudar",
    label: "Ayudar",
    kind: "word",
    meaning: "To help.",
    note: "Ayudar a + person or infinitive: te ayudo a buscar.",
    introducedIn: 47,
    examples: [
      { es: "Te ayudo a buscar.", en: "I’ll help you look." }
    ],
  },
  {
    id: "comprar",
    label: "Comprar",
    kind: "word",
    meaning: "To buy.",
    introducedIn: 47,
    examples: [
      { es: "Hay que comprar otras.", en: "We have to buy others." }
    ],
  },
  {
    id: "comer",
    label: "Comer",
    kind: "word",
    meaning: "To eat.",
    introducedIn: 47,
    examples: [
      { es: "Luego comemos.", en: "Then we eat." },
      { es: "Como en casa.", en: "I eat at home." }
    ],
  },
  {
    id: "ropa",
    label: "Ropa",
    kind: "word",
    meaning: "Clothes.",
    note: "Ropa is singular: la ropa está limpia.",
    introducedIn: 48,
    examples: [
      { es: "Dejé la ropa en la cama.", en: "I left the clothes on the bed." }
    ],
  },
  {
    id: "cama",
    label: "Cama",
    kind: "word",
    meaning: "Bed.",
    introducedIn: 48,
    examples: [
      { es: "La cama es pequeña.", en: "The bed is small." }
    ],
  },
  {
    id: "libro",
    label: "Libro",
    kind: "word",
    meaning: "Book.",
    introducedIn: 48,
    examples: [
      { es: "El libro está en el baño.", en: "The book is in the bathroom." }
    ],
  },
  {
    id: "bano",
    label: "Baño",
    kind: "word",
    meaning: "Bathroom.",
    introducedIn: 48,
    examples: [
      { es: "Voy al baño.", en: "I’m going to the bathroom." }
    ],
  },
  {
    id: "comida",
    label: "Comida",
    kind: "word",
    meaning: "Food, or a meal.",
    introducedIn: 48,
    examples: [
      { es: "La comida está en la mesa.", en: "The food is on the table." }
    ],
  },
  {
    id: "telefono",
    label: "Teléfono",
    kind: "word",
    meaning: "Phone.",
    note: "Teléfono is the general word. For a mobile, people usually say celular.",
    introducedIn: 48,
    examples: [
      { es: "¿Me pasas el teléfono?", en: "Can you pass me the phone?" }
    ],
  },
  {
    id: "celular",
    label: "Celular",
    kind: "word",
    meaning: "Cell phone.",
    introducedIn: 48,
    parentId: "telefono",
    examples: [
      { es: "El celular no tiene batería.", en: "The phone has no battery." }
    ],
  },
  {
    id: "tienda",
    label: "Tienda",
    kind: "word",
    meaning: "Store.",
    introducedIn: 48,
    examples: [
      { es: "Voy a la tienda.", en: "I’m going to the store." }
    ],
  },
  {
    id: "escuela",
    label: "Escuela",
    kind: "word",
    meaning: "School.",
    introducedIn: 48,
    examples: [
      { es: "Luego voy a la escuela.", en: "Then I’m going to the school." }
    ],
  },
  {
    id: "carro",
    label: "Carro",
    kind: "word",
    meaning: "Car.",
    note: "Carro is the everyday word in Mexico.",
    introducedIn: 48,
    examples: [
      { es: "El carro está afuera.", en: "The car is outside." }
    ],
  },
  {
    id: "coche",
    label: "Coche",
    kind: "word",
    meaning: "Car.",
    note: "Coche is understood in Mexico and more common in Spain. Carro is what you will hear more in Mexico City.",
    introducedIn: 48,
    parentId: "carro",
    examples: [
      { es: "El coche está en la calle.", en: "The car is on the street." }
    ],
  },
  {
    id: "puerta",
    label: "Puerta",
    kind: "word",
    meaning: "Door.",
    introducedIn: 48,
    examples: [
      { es: "Cierra la puerta del baño.", en: "Close the bathroom door." }
    ],
  },
  {
    id: "demasiado",
    label: "Demasiado",
    kind: "word",
    meaning: "Too. Too much.",
    note: "Demasiado caliente is too hot. Muy caliente is very hot.",
    introducedIn: 49,
    examples: [
      { es: "El café está demasiado caliente.", en: "The coffee is too hot." }
    ],
  },
  {
    id: "minuto",
    label: "Minuto",
    kind: "word",
    meaning: "Minute.",
    introducedIn: 49,
    examples: [
      { es: "Espera un minuto.", en: "Wait a minute." }
    ],
  },
  {
    id: "siempre",
    label: "Siempre",
    kind: "word",
    meaning: "Always.",
    introducedIn: 49,
    examples: [
      { es: "Siempre pido el de olla.", en: "I always order the pot coffee." }
    ],
  },
  {
    id: "todavia",
    label: "Todavía",
    kind: "word",
    meaning: "Still. Yet.",
    note: "Todavía no means still not, or not yet.",
    introducedIn: 49,
    examples: [
      { es: "Todavía no llega.", en: "It still hasn’t arrived." }
    ],
  },
  {
    id: "tampoco",
    label: "Tampoco",
    kind: "word",
    meaning: "Neither. Not either.",
    note: "Tampoco is the negative of también.",
    introducedIn: 49,
    examples: [
      { es: "Tampoco quiero ese.", en: "I don’t want that one either." },
      { es: "Yo tampoco.", en: "Me neither." }
    ],
  },
  {
    id: "bastante",
    label: "Bastante",
    kind: "word",
    meaning: "Quite. Enough.",
    introducedIn: 49,
    examples: [
      { es: "Está bastante lejos.", en: "It’s pretty far." }
    ],
  },
  {
    id: "ademas",
    label: "Además",
    kind: "word",
    meaning: "Besides. Also.",
    introducedIn: 49,
    examples: [
      { es: "Además, cierra pronto.", en: "Besides, it closes soon." }
    ],
  },
  {
    id: "pronto",
    label: "Pronto",
    kind: "word",
    meaning: "Soon.",
    introducedIn: 49,
    examples: [
      { es: "Llego pronto.", en: "I’ll arrive soon." }
    ],
  },
  {
    id: "arriba",
    label: "Arriba",
    kind: "word",
    meaning: "Up. Upstairs.",
    introducedIn: 49,
    examples: [
      { es: "El baño está arriba.", en: "The bathroom is upstairs." }
    ],
  },
  {
    id: "derecha",
    label: "Derecha",
    kind: "word",
    meaning: "Right.",
    note: "A la derecha is on the right.",
    introducedIn: 49,
    examples: [
      { es: "Está a la derecha.", en: "It’s on the right." }
    ],
  },
  {
    id: "izquierda",
    label: "Izquierda",
    kind: "word",
    meaning: "Left.",
    note: "A la izquierda is on the left.",
    introducedIn: 49,
    parentId: "derecha",
    examples: [
      { es: "Gira a la izquierda.", en: "Turn left." }
    ],
  },
  {
    id: "adentro",
    label: "Adentro",
    kind: "word",
    meaning: "Inside.",
    introducedIn: 49,
    examples: [
      { es: "La caja está adentro.", en: "The register is inside." }
    ],
  },
  {
    id: "afuera",
    label: "Afuera",
    kind: "word",
    meaning: "Outside.",
    introducedIn: 49,
    parentId: "adentro",
    examples: [
      { es: "No está afuera.", en: "It isn’t outside." }
    ],
  },
  {
    id: "ultimo",
    label: "Último",
    kind: "word",
    meaning: "Last, or latest.",
    note: "Último usually comes before the noun: la última vez.",
    introducedIn: 50,
    examples: [
      { es: "Es la última vez.", en: "It’s the last time." }
    ],
  },
  {
    id: "malo",
    label: "Malo",
    kind: "word",
    meaning: "Bad.",
    note: "Malo becomes mal before a masculine singular noun: mal tiempo.",
    introducedIn: 50,
    examples: [
      { es: "La comida estaba mala.", en: "The food was bad." },
      { es: "Hace mal tiempo.", en: "The weather is bad." }
    ],
  },
  {
    id: "segundo",
    label: "Segundo",
    kind: "word",
    meaning: "Second.",
    note: "Segundo is second in order. It can also mean a second of time.",
    introducedIn: 50,
    examples: [
      { es: "Pedí el segundo.", en: "I ordered the second one." }
    ],
  },
  {
    id: "correcto",
    label: "Correcto",
    kind: "word",
    meaning: "Correct. Right.",
    introducedIn: 50,
    examples: [
      { es: "La respuesta es correcta.", en: "The answer is correct." }
    ],
  },
  {
    id: "bonito",
    label: "Bonito",
    kind: "word",
    meaning: "Pretty.",
    introducedIn: 50,
    examples: [
      { es: "El vaso es bonito.", en: "The glass is pretty." }
    ],
  },
  {
    id: "proximo",
    label: "Próximo",
    kind: "word",
    meaning: "Next.",
    note: "Próximo usually comes before the noun: la próxima semana.",
    introducedIn: 50,
    examples: [
      { es: "La próxima semana vuelvo.", en: "Next week I’ll come back." }
    ],
  },
  {
    id: "perfecto",
    label: "Perfecto",
    kind: "word",
    meaning: "Perfect.",
    introducedIn: 50,
    examples: [
      { es: "El trato fue perfecto.", en: "The service was perfect." }
    ],
  },
  {
    id: "tranquilo",
    label: "Tranquilo",
    kind: "word",
    meaning: "Calm.",
    note: "Tranquilo can also mean don’t worry.",
    introducedIn: 50,
    examples: [
      { es: "El lugar está tranquilo.", en: "The place is calm." },
      { es: "Tranquilo, no pasa nada.", en: "Don’t worry, it’s fine." }
    ],
  },
  {
    id: "hermoso",
    label: "Hermoso",
    kind: "word",
    meaning: "Beautiful.",
    introducedIn: 50,
    examples: [
      { es: "La taza es hermosa.", en: "The cup is beautiful." }
    ],
  },
  {
    id: "junto",
    label: "Junto",
    kind: "word",
    meaning: "Together.",
    note: "Juntos means together. It is not the noun junta, a meeting.",
    introducedIn: 50,
    examples: [
      { es: "Vinimos juntos.", en: "We came together." }
    ],
  },
  {
    id: "negro",
    label: "Negro",
    kind: "word",
    meaning: "Black.",
    note: "Colors follow the noun and agree: una camisa negra.",
    introducedIn: 51,
    examples: [
      { es: "Quiero la camisa negra.", en: "I want the black shirt." }
    ],
  },
  {
    id: "blanco",
    label: "Blanco",
    kind: "word",
    meaning: "White.",
    introducedIn: 51,
    examples: [
      { es: "No la blanca.", en: "Not the white one." }
    ],
  },
  {
    id: "rojo",
    label: "Rojo",
    kind: "word",
    meaning: "Red.",
    introducedIn: 51,
    examples: [
      { es: "La roja es más larga.", en: "The red one is longer." }
    ],
  },
  {
    id: "largo",
    label: "Largo",
    kind: "word",
    meaning: "Long.",
    note: "Largo is long. A person’s height uses alto, not largo.",
    introducedIn: 51,
    examples: [
      { es: "La calle es larga.", en: "The street is long." }
    ],
  },
  {
    id: "especial",
    label: "Especial",
    kind: "word",
    meaning: "Special.",
    introducedIn: 51,
    examples: [
      { es: "Es un café especial.", en: "It’s a special coffee." }
    ],
  },
  {
    id: "interesante",
    label: "Interesante",
    kind: "word",
    meaning: "Interesting.",
    introducedIn: 51,
    examples: [
      { es: "Es una pregunta interesante.", en: "It’s an interesting question." }
    ],
  },
  {
    id: "pobre",
    label: "Pobre",
    kind: "word",
    meaning: "Poor.",
    introducedIn: 51,
    examples: [
      { es: "El barrio no es pobre.", en: "The neighborhood isn’t poor." }
    ],
  },
  {
    id: "peor",
    label: "Peor",
    kind: "word",
    meaning: "Worse. Worst.",
    note: "Peor is worse. Mejor is better.",
    introducedIn: 51,
    examples: [
      { es: "Hoy el café está peor.", en: "Today the coffee is worse." }
    ],
  },
  {
    id: "abierto",
    label: "Abierto",
    kind: "word",
    meaning: "Open.",
    note: "A place that is open takes estar: la tienda está abierta.",
    introducedIn: 51,
    examples: [
      { es: "La tienda está abierta.", en: "The store is open." }
    ],
  },
  {
    id: "cerrado",
    label: "Cerrado",
    kind: "word",
    meaning: "Closed.",
    introducedIn: 51,
    examples: [
      { es: "A las ocho está cerrada.", en: "At eight it’s closed." }
    ],
  },
  {
    id: "duro",
    label: "Duro",
    kind: "word",
    meaning: "Hard.",
    note: "Duro is hard to the touch. A hard day is un día duro.",
    introducedIn: 51,
    examples: [
      { es: "El pan está duro.", en: "The bread is hard." }
    ],
  },
  {
    id: "lindo",
    label: "Lindo",
    kind: "word",
    meaning: "Pretty. Lovely.",
    note: "Lindo is very common in Mexico.",
    introducedIn: 51,
    examples: [
      { es: "Qué día tan lindo.", en: "What a lovely day." }
    ],
  },
  {
    id: "divertido",
    label: "Divertido",
    kind: "word",
    meaning: "Fun.",
    note: "Divertida matches película.",
    introducedIn: 52,
    examples: [
      { es: "La película es divertida.", en: "The movie is fun." },
    ],
  },
  {
    id: "gracioso",
    label: "Gracioso",
    kind: "word",
    meaning: "Funny.",
    note: "Gracioso is the person who makes you laugh.",
    introducedIn: 52,
    examples: [
      { es: "Mi hermano es gracioso.", en: "My brother is funny." },
    ],
  },
  {
    id: "amable",
    label: "Amable",
    kind: "word",
    meaning: "Kind.",
    introducedIn: 52,
    examples: [
      { es: "La señora es muy amable.", en: "The woman is very kind." },
    ],
  },
  {
    id: "inteligente",
    label: "Inteligente",
    kind: "word",
    meaning: "Smart.",
    introducedIn: 52,
    examples: [
      { es: "Es una pregunta inteligente.", en: "It’s a smart question." },
    ],
  },
  {
    id: "horrible",
    label: "Horrible",
    kind: "word",
    meaning: "Horrible.",
    introducedIn: 52,
    examples: [
      { es: "El tráfico está horrible.", en: "The traffic is horrible." },
    ],
  },
  {
    id: "terrible",
    label: "Terrible",
    kind: "word",
    meaning: "Terrible.",
    introducedIn: 52,
    examples: [
      { es: "Tuve un día terrible.", en: "I had a terrible day." },
    ],
  },
  {
    id: "excelente",
    label: "Excelente",
    kind: "word",
    meaning: "Excellent.",
    introducedIn: 52,
    examples: [
      { es: "El servicio fue excelente.", en: "The service was excellent." },
    ],
  },
  {
    id: "fantastico",
    label: "Fantástico",
    kind: "word",
    meaning: "Fantastic.",
    introducedIn: 52,
    examples: [
      { es: "Qué idea tan fantástica.", en: "What a fantastic idea." },
    ],
  },
  {
    id: "maravilloso",
    label: "Maravilloso",
    kind: "word",
    meaning: "Wonderful.",
    introducedIn: 52,
    examples: [
      { es: "Fue un viaje maravilloso.", en: "It was a wonderful trip." },
    ],
  },
  {
    id: "siguiente",
    label: "Siguiente",
    kind: "word",
    meaning: "Next. Following.",
    note: "Siguiente usually comes before the noun.",
    introducedIn: 52,
    examples: [
      { es: "La siguiente calle es Reforma.", en: "The next street is Reforma." },
    ],
  },
  {
    id: "agradable",
    label: "Agradable",
    kind: "word",
    meaning: "Pleasant.",
    introducedIn: 52,
    examples: [
      { es: "La tarde está agradable.", en: "The afternoon is pleasant." },
    ],
  },
  {
    id: "simple",
    label: "Simple",
    kind: "word",
    meaning: "Simple.",
    introducedIn: 52,
    examples: [
      { es: "Es una receta simple.", en: "It’s a simple recipe." },
    ],
  },
  {
    id: "precioso",
    label: "Precioso",
    kind: "word",
    meaning: "Lovely.",
    introducedIn: 52,
    examples: [
      { es: "Qué lugar tan precioso.", en: "What a lovely place." },
    ],
  },
  {
    id: "tonto",
    label: "Tonto",
    kind: "word",
    meaning: "Silly.",
    note: "Tonto is blunt.",
    introducedIn: 52,
    examples: [
      { es: "No seas tonto.", en: "Don’t be silly." },
    ],
  },
  {
    id: "preparado",
    label: "Preparado",
    kind: "word",
    meaning: "Prepared. Ready.",
    note: "Estar preparado means ready.",
    introducedIn: 52,
    examples: [
      { es: "Ya estoy preparado.", en: "I’m ready now." },
    ],
  },
  {
    id: "muerto",
    label: "Muerto",
    kind: "word",
    meaning: "Dead. Exhausted.",
    note: "Estoy muerto de cansancio means I’m exhausted.",
    introducedIn: 53,
    examples: [
      { es: "Estoy muerto de cansancio.", en: "I’m dead tired." },
    ],
  },
  {
    id: "querido",
    label: "Querido",
    kind: "word",
    meaning: "Dear.",
    note: "Querida opens a note to a woman.",
    introducedIn: 53,
    examples: [
      { es: "Querida Ana, gracias por esperar.", en: "Dear Ana, thanks for waiting." },
    ],
  },
  {
    id: "verdadero",
    label: "Verdadero",
    kind: "word",
    meaning: "True. Real.",
    introducedIn: 53,
    examples: [
      { es: "Esa es la verdadera razón.", en: "That is the real reason." },
    ],
  },
  {
    id: "capaz",
    label: "Capaz",
    kind: "word",
    meaning: "Able. Capable.",
    note: "Capaz de + infinitive.",
    introducedIn: 53,
    examples: [
      { es: "Ella es capaz de hacerlo.", en: "She is able to do it." },
    ],
  },
  {
    id: "peligroso",
    label: "Peligroso",
    kind: "word",
    meaning: "Dangerous.",
    introducedIn: 53,
    examples: [
      { es: "Esa calle es peligrosa de noche.", en: "That street is dangerous at night." },
    ],
  },
  {
    id: "perdido",
    label: "Perdido",
    kind: "word",
    meaning: "Lost.",
    introducedIn: 53,
    examples: [
      { es: "Estoy perdido.", en: "I’m lost." },
    ],
  },
  {
    id: "equivocado",
    label: "Equivocado",
    kind: "word",
    meaning: "Wrong. Mistaken.",
    introducedIn: 53,
    examples: [
      { es: "Estás equivocado.", en: "You’re wrong." },
    ],
  },
  {
    id: "falso",
    label: "Falso",
    kind: "word",
    meaning: "False. Fake.",
    introducedIn: 53,
    examples: [
      { es: "Ese billete es falso.", en: "That bill is fake." },
    ],
  },
  {
    id: "orgulloso",
    label: "Orgulloso",
    kind: "word",
    meaning: "Proud.",
    note: "Orgulloso de.",
    introducedIn: 53,
    examples: [
      { es: "Estoy orgulloso de ti.", en: "I’m proud of you." },
    ],
  },
  {
    id: "propio",
    label: "Propio",
    kind: "word",
    meaning: "Own.",
    note: "Propio usually comes before the noun.",
    introducedIn: 53,
    examples: [
      { es: "Tengo mi propio carro.", en: "I have my own car." },
    ],
  },
  {
    id: "humano",
    label: "Humano",
    kind: "word",
    meaning: "Human.",
    introducedIn: 53,
    examples: [
      { es: "Es un error humano.", en: "It’s a human error." },
    ],
  },
  {
    id: "oficial",
    label: "Oficial",
    kind: "word",
    meaning: "Official.",
    introducedIn: 53,
    examples: [
      { es: "Todavía no es oficial.", en: "It isn’t official yet." },
    ],
  },
  {
    id: "publico",
    label: "Público",
    kind: "word",
    meaning: "Public.",
    introducedIn: 53,
    examples: [
      { es: "Nos vemos en un lugar público.", en: "We’ll meet in a public place." },
    ],
  },
  {
    id: "estupido",
    label: "Estúpido",
    kind: "word",
    meaning: "Stupid.",
    note: "Estúpido is blunt.",
    introducedIn: 53,
    examples: [
      { es: "Fue un error estúpido.", en: "It was a stupid mistake." },
    ],
  },
  {
    id: "idiota",
    label: "Idiota",
    kind: "word",
    meaning: "Idiotic.",
    note: "Idiota is blunt.",
    introducedIn: 53,
    examples: [
      { es: "Qué comentario tan idiota.", en: "What an idiotic comment." },
    ],
  },
  {
    id: "con-permiso",
    label: "Con permiso",
    kind: "phrase",
    meaning: "Excuse me. Coming through.",
    note: "Say con permiso before you pass someone or enter a space. It is not an apology for a bump.",
    introducedIn: 54,
    examples: [
      { es: "Con permiso, ¿me deja pasar?", en: "Excuse me, can I get by?" },
      { es: "Con permiso, voy a bajar.", en: "Excuse me, I’m getting off." }
    ],
  },
  {
    id: "lo-siento",
    label: "Lo siento",
    kind: "phrase",
    meaning: "I’m sorry.",
    note: "Lo siento is a real apology. Perdón is the small sorry after a bump or an interruption.",
    introducedIn: 54,
    examples: [
      { es: "Lo siento, llegué tarde.", en: "I’m sorry, I arrived late." },
      { es: "Lo siento mucho.", en: "I’m very sorry." }
    ],
  },
  {
    id: "disculpe",
    label: "Disculpe",
    kind: "phrase",
    meaning: "Excuse me.",
    note: "Disculpe is the careful usted form with a stranger. It can open a request or follow a small mistake.",
    introducedIn: 54,
    examples: [
      { es: "Disculpe, no lo vi.", en: "Excuse me, I didn’t see you." },
      { es: "Disculpe, ¿me deja pasar?", en: "Excuse me, can I get by?" }
    ],
  },
  {
    id: "disculpa",
    label: "Disculpa",
    kind: "phrase",
    meaning: "Sorry. Excuse me.",
    note: "Disculpa is the tú form of disculpe.",
    introducedIn: 54,
    parentId: "disculpe",
    examples: [
      { es: "Disculpa, ¿me dejas pasar?", en: "Sorry, can you let me by?" }
    ],
  },
  {
    id: "me-deja-pasar",
    label: "¿Me deja pasar?",
    kind: "phrase",
    meaning: "Can I get by? Will you let me pass?",
    note: "¿Me deja pasar? is usted. ¿Me dejas pasar? is tú. ¿Puedo pasar? also works.",
    introducedIn: 54,
    parentId: "con-permiso",
    examples: [
      { es: "Con permiso, ¿me deja pasar?", en: "Excuse me, can I get by?" },
      { es: "¿Puedo pasar?", en: "Can I get by?" }
    ],
  },
  {
    id: "detener-puerta",
    label: "¿Le detengo la puerta?",
    kind: "phrase",
    meaning: "Do you want me to hold the door for you?",
    note: "Le is usted. ¿Te detengo la puerta? is tú. ¿Le abro la puerta? also works.",
    introducedIn: 54,
    examples: [
      { es: "¿Le detengo la puerta?", en: "Do you want me to hold the door for you?" },
      { es: "¿Te detengo la puerta?", en: "Want me to hold the door?" }
    ],
  },
  {
    id: "adelante",
    label: "Adelante",
    kind: "phrase",
    meaning: "Go ahead.",
    note: "Adelante lets the other person go first, through a door or into a room.",
    introducedIn: 54,
    examples: [
      { es: "Adelante.", en: "Go ahead." }
    ],
  },
  {
    id: "pase-usted",
    label: "Pase usted",
    kind: "phrase",
    meaning: "After you.",
    introducedIn: 54,
    parentId: "adelante",
    examples: [
      { es: "Pase usted.", en: "After you." }
    ],
  },
  {
    id: "despues-de-usted",
    label: "Después de usted",
    kind: "phrase",
    meaning: "After you.",
    introducedIn: 54,
    parentId: "adelante",
    examples: [
      { es: "Después de usted.", en: "After you." }
    ],
  },
  {
    id: "no-pasa-nada",
    label: "No pasa nada",
    kind: "phrase",
    meaning: "It’s fine. No harm done.",
    note: "No pasa nada is the usual answer to a small sorry.",
    introducedIn: 54,
    examples: [
      { es: "No pasa nada.", en: "It’s fine. No harm done." }
    ],
  },
  {
    id: "fue-sin-querer",
    label: "Fue sin querer",
    kind: "phrase",
    meaning: "It was an accident.",
    note: "Sin querer means you did not mean to do it.",
    introducedIn: 54,
    examples: [
      { es: "Perdón, fue sin querer.", en: "Sorry, it was an accident." }
    ],
  },
  {
    id: "cuidado",
    label: "Cuidado",
    kind: "phrase",
    meaning: "Careful.",
    introducedIn: 54,
    examples: [
      { es: "Cuidado.", en: "Careful." }
    ],
  },
  {
    id: "no-se-preocupe",
    label: "No se preocupe",
    kind: "phrase",
    meaning: "Don’t worry.",
    note: "No se preocupe is usted. No te preocupes is tú.",
    introducedIn: 54,
    examples: [
      { es: "No se preocupe.", en: "Don’t worry." }
    ],
  },
  {
    id: "a-menos-que",
    label: "A menos que",
    kind: "phrase",
    meaning: "Unless.",
    note: "The verb after a menos que is always subjunctive. Unless is still open, so Spanish does not state it as a fact.",
    introducedIn: 56,
    examples: [
      { es: "No salgo a menos que me avisen.", en: "I’m not leaving unless they let me know." },
      { es: "A menos que llueva, nos vemos en el parque.", en: "Unless it rains, we’ll meet in the park." },
    ],
  },
  {
    id: "al-menos",
    label: "Al menos",
    kind: "phrase",
    meaning: "At least.",
    note: "Al menos softens bad news: at least this part is true.",
    introducedIn: 56,
    examples: [
      { es: "Al menos llegamos a tiempo.", en: "At least we arrived on time." },
      { es: "Al menos sé dónde está.", en: "At least I know where it is." },
    ],
  },
  {
    id: "desde-ya",
    label: "Desde ya",
    kind: "phrase",
    meaning: "Thanks in advance. Also of course.",
    note: "Desde ya, gracias thanks someone before they help. Claro, desde ya is closer to of course.",
    introducedIn: 56,
    examples: [
      { es: "Desde ya, muchas gracias.", en: "Thanks so much in advance." },
      { es: "Claro, desde ya.", en: "Sure, of course." },
    ],
  },
  {
    id: "lo-mismo",
    label: "Lo mismo",
    kind: "phrase",
    meaning: "The same thing.",
    note: "Use lo mismo when there is no noun after it: pienso lo mismo.",
    introducedIn: 56,
    examples: [
      { es: "Yo pienso lo mismo.", en: "I think the same." },
      { es: "Ellos hacen lo mismo.", en: "They do the same." },
    ],
  },
  {
    id: "que-tal",
    label: "¿Qué tal?",
    kind: "phrase",
    meaning: "How was it? How’s it going?",
    note: "¿Qué tal tu día? asks how the day went. It is not asking what the day is.",
    introducedIn: 56,
    examples: [
      { es: "¿Qué tal tu día?", en: "How was your day?" },
      { es: "¿Qué tal la junta?", en: "How was the meeting?" },
    ],
  },
  {
    id: "tal-vez",
    label: "Tal vez",
    kind: "phrase",
    meaning: "Maybe.",
    note: "Tal vez can take either mood. Subjunctive keeps the maybe open. Indicative means you lean toward yes.",
    introducedIn: 56,
    examples: [
      { es: "Tal vez empiecen tarde.", en: "Maybe they’ll start late." },
      { es: "Tal vez empiezan tarde.", en: "Maybe they’ll start late. I think they probably will." },
    ],
  },
  {
    id: "tal-vez-subjunctive",
    label: "Tal vez + subjunctive",
    kind: "pattern",
    meaning: "Maybe, and you are not sure.",
    note: "This is the safer choice when the outcome is still a guess. Quizás works the same way.",
    introducedIn: 56,
    parentId: "tal-vez",
    examples: [
      { es: "Tal vez empiecen tarde.", en: "Maybe they’ll start late." },
      { es: "Tal vez no venga.", en: "Maybe he won’t come." },
    ],
  },
  {
    id: "tal-vez-indicative",
    label: "Tal vez + indicative",
    kind: "pattern",
    meaning: "Maybe, and you think it is likely.",
    note: "Use the ordinary present or future when you lean toward yes.",
    introducedIn: 56,
    parentId: "tal-vez",
    examples: [
      { es: "Tal vez empiezan tarde.", en: "Maybe they’ll start late. I think they probably will." },
      { es: "Tal vez ya están aquí.", en: "Maybe they’re already here. I think they probably are." },
    ],
  },
  {
    id: "una-y-otra-vez",
    label: "Una y otra vez",
    kind: "phrase",
    meaning: "Again and again.",
    note: "Una y otra vez means the same thing happened repeatedly.",
    introducedIn: 56,
    examples: [
      { es: "Lo leí una y otra vez.", en: "I read it again and again." },
      { es: "Me lo explicó una y otra vez.", en: "He explained it to me again and again." },
    ],
  },
  {
    id: "ya-mismo",
    label: "Ya mismo",
    kind: "phrase",
    meaning: "Right now.",
    note: "Ya mismo is right now, with urgency.",
    introducedIn: 56,
    examples: [
      { es: "Llámame ya mismo.", en: "Call me right now." },
      { es: "Hazlo ya mismo.", en: "Do it right now." },
    ],
  },
  {
    id: "a-la-vez",
    label: "A la vez",
    kind: "phrase",
    meaning: "At once. All at the same time.",
    note: "A la vez means all at once, often too many things together.",
    introducedIn: 57,
    examples: [
      { es: "No hagas todas las cosas a la vez.", en: "Don’t do all the things at once." },
      { es: "No puedo hacer todo a la vez.", en: "I can’t do everything at once." },
    ],
  },
  {
    id: "al-mismo-tiempo",
    label: "Al mismo tiempo",
    kind: "phrase",
    meaning: "At the same time.",
    note: "Al mismo tiempo is two things happening together.",
    introducedIn: 57,
    examples: [
      { es: "Empezamos al mismo tiempo.", en: "We start at the same time." },
      { es: "Mis amigas llegaron al mismo tiempo.", en: "My friends arrived at the same time." },
    ],
  },
  {
    id: "cada-vez-mas",
    label: "Cada vez más",
    kind: "phrase",
    meaning: "More and more.",
    note: "Spanish says cada vez más, not más y más.",
    introducedIn: 57,
    examples: [
      { es: "Cada vez más gente llega tarde.", en: "More and more people arrive late." },
      { es: "Cada vez más caro está el café.", en: "Coffee is getting more and more expensive." },
    ],
  },
  {
    id: "cada-vez-menos",
    label: "Cada vez menos",
    kind: "phrase",
    meaning: "Less and less.",
    note: "Cada vez menos is the opposite of cada vez más.",
    introducedIn: 57,
    parentId: "cada-vez-mas",
    examples: [
      { es: "Cada vez menos tiempo tengo.", en: "I have less and less time." },
      { es: "Cada vez menos gente viene.", en: "Fewer and fewer people come." },
    ],
  },
  {
    id: "como-tal",
    label: "Como tal",
    kind: "phrase",
    meaning: "As such.",
    note: "Como tal means as such, because of what was just said.",
    introducedIn: 57,
    examples: [
      { es: "Y, como tal, no pide ayuda.", en: "And, as such, he doesn’t ask for help." },
      { es: "Y, como tal, casi se fue.", en: "And, as such, he almost left." },
    ],
  },
  {
    id: "el-mismo",
    label: "Él mismo",
    kind: "phrase",
    meaning: "Himself. Oneself, for emphasis.",
    note: "Él mismo, yo misma, and nosotros mismos stress the person, not a reflexive object.",
    introducedIn: 57,
    examples: [
      { es: "Él lo va a hacer él mismo.", en: "He’s going to do it himself." },
      { es: "Lo tenemos nosotros mismos.", en: "We have it ourselves." },
    ],
  },
  {
    id: "por-alguna-razon",
    label: "Por alguna razón",
    kind: "phrase",
    meaning: "For some reason.",
    note: "Por alguna razón leaves the reason unnamed.",
    introducedIn: 57,
    examples: [
      { es: "Por alguna razón no contestó.", en: "For some reason he didn’t answer." },
    ],
  },
  {
    id: "por-tal-razon",
    label: "Por tal razón",
    kind: "phrase",
    meaning: "For that reason.",
    note: "Por tal razón is a bit more formal than por eso.",
    introducedIn: 57,
    examples: [
      { es: "Por tal razón cambiamos la hora.", en: "For that reason we changed the time." },
      { es: "Por tal razón me fui.", en: "For that reason I left." },
    ],
  },
  {
    id: "seguro-de-si-mismo",
    label: "Seguro de sí mismo",
    kind: "phrase",
    meaning: "Sure of himself. Confident.",
    note: "Sí here means himself or herself, not the word for yes.",
    introducedIn: 57,
    examples: [
      { es: "Está muy seguro de sí mismo.", en: "He’s very sure of himself." },
      { es: "Es muy segura de sí misma.", en: "She’s very sure of herself." },
    ],
  },
  {
    id: "a-veces",
    label: "A veces",
    kind: "phrase",
    meaning: "Sometimes.",
    note: "A veces means sometimes, literally at times.",
    introducedIn: 58,
    examples: [
      { es: "A veces pasa.", en: "Sometimes it happens." },
      { es: "A veces pienso que no voy a poder.", en: "Sometimes I think I won’t be able to." },
    ],
  },
  {
    id: "de-acuerdo",
    label: "De acuerdo",
    kind: "phrase",
    meaning: "Agreed. In agreement.",
    note: "Estar de acuerdo means to agree. De acuerdo alone means agreed.",
    introducedIn: 58,
    examples: [
      { es: "No estamos de acuerdo.", en: "We don’t agree." },
      { es: "De acuerdo. Nos vemos.", en: "Agreed. See you." },
    ],
  },
  {
    id: "desde-hasta",
    label: "Desde … hasta …",
    kind: "pattern",
    meaning: "From … to ….",
    note: "Desde la mañana hasta la noche means from morning to night.",
    introducedIn: 58,
    examples: [
      { es: "Hablamos desde la mañana hasta la noche.", en: "We talked from morning to night." },
    ],
  },
  {
    id: "es-momento-de",
    label: "Es momento de",
    kind: "phrase",
    meaning: "It’s time to.",
    note: "Es momento de plus an infinitive means it’s time to do that.",
    introducedIn: 58,
    examples: [
      { es: "Es momento de irnos.", en: "It’s time for us to go." },
      { es: "Es momento de tener algo más.", en: "It’s time to have something else." },
    ],
  },
  {
    id: "esta-claro",
    label: "Está claro",
    kind: "phrase",
    meaning: "It’s clear.",
    note: "Está claro que means it’s clear that.",
    introducedIn: 58,
    examples: [
      { es: "Está claro que no están.", en: "It’s clear that they aren’t here." },
    ],
  },
  {
    id: "estar-mal",
    label: "Estar mal",
    kind: "phrase",
    meaning: "To be wrong. To be unwell.",
    note: "Mal can mean wrong, and bien can mean right, not only badly and well.",
    introducedIn: 58,
    examples: [
      { es: "Entendí que había estado mal.", en: "I understood that it had been wrong." },
      { es: "Después entendí que había estado bien.", en: "Later I understood that it had been right." },
    ],
  },
  {
    id: "lo-mas-dificil",
    label: "Lo más difícil",
    kind: "phrase",
    meaning: "The hardest thing.",
    note: "Lo más difícil para mí names the hardest thing for me.",
    introducedIn: 58,
    examples: [
      { es: "Lo más difícil para mí es esperar.", en: "The hardest thing for me is waiting." },
    ],
  },
  {
    id: "por-todas-partes",
    label: "Por todas partes",
    kind: "phrase",
    meaning: "Everywhere.",
    note: "Por todas partes means in every place.",
    introducedIn: 58,
    examples: [
      { es: "Lo busqué por todas partes.", en: "I looked for it everywhere." },
    ],
  },
  {
    id: "tienes-razon",
    label: "Tienes razón",
    kind: "phrase",
    meaning: "You’re right.",
    note: "Tener razón is how you admit someone is right.",
    introducedIn: 58,
    examples: [
      { es: "Tienes razón.", en: "You’re right." },
      { es: "Tienes razón, este libro es buenísimo.", en: "You’re right, this book is great." },
    ],
  },
  {
    id: "todo-el-mundo",
    label: "Todo el mundo",
    kind: "phrase",
    meaning: "Everyone.",
    note: "Todo el mundo takes a singular verb: todo el mundo estaba seguro.",
    introducedIn: 58,
    examples: [
      { es: "Todo el mundo estaba seguro.", en: "Everyone was sure." },
      { es: "Todo el mundo en la casa va a ese lugar.", en: "Everyone in the house goes to that place." },
    ],
  },
  {
    id: "al-hacerlo",
    label: "Al hacerlo",
    kind: "phrase",
    meaning: "Upon doing it.",
    note: "Al plus an infinitive means when or upon doing that.",
    introducedIn: 59,
    parentId: "hacerlo",
    examples: [
      { es: "Al hacerlo, avísame.", en: "When you do it, let me know." },
    ],
  },
  {
    id: "hace-que",
    label: "Hace … que",
    kind: "pattern",
    meaning: "Has been … for.",
    note: "Hace tres años que vives aquí uses the present because it is still true.",
    introducedIn: 59,
    examples: [
      { es: "Hace tres años que vives aquí.", en: "You’ve been living here for three years." },
      { es: "Hace dos horas que no estás.", en: "You haven’t been here for two hours." },
    ],
  },
  {
    id: "hacerlo",
    label: "Hacerlo",
    kind: "pattern",
    meaning: "To do it. Do it.",
    note: "Attach the pronoun to an infinitive or a command: hacerlo, hazlo.",
    introducedIn: 59,
    examples: [
      { es: "No voy a hacerlo.", en: "I’m not going to do it." },
      { es: "Bueno, hazlo.", en: "Fine, do it." },
    ],
  },
  {
    id: "puede-que",
    label: "Puede que",
    kind: "phrase",
    meaning: "It might be that.",
    note: "Puede que means it might be, and the next verb is subjunctive.",
    introducedIn: 59,
    examples: [
      { es: "Puede que no sea seguro.", en: "It might not be safe." },
      { es: "Puede que estén ahí.", en: "They might be there." },
    ],
  },
  {
    id: "puede-ser",
    label: "Puede ser",
    kind: "phrase",
    meaning: "It might be.",
    note: "Puede ser means maybe. Puede before another verb can also mean might.",
    introducedIn: 59,
    examples: [
      { es: "Eso puede ser un problema.", en: "That might be a problem." },
      { es: "Puede haber problemas.", en: "There might be problems." },
    ],
  },
  {
    id: "que-haces-aqui",
    label: "¿Qué haces aquí?",
    kind: "phrase",
    meaning: "What are you doing here?",
    note: "¿Y tú qué haces aquí? is the everyday question.",
    introducedIn: 59,
    examples: [
      { es: "¿Y tú qué haces aquí?", en: "And what are you doing here?" },
    ],
  },
  {
    id: "se-hace",
    label: "Se hace",
    kind: "phrase",
    meaning: "It is done.",
    note: "¿Cómo se hace? means how is this done.",
    introducedIn: 59,
    examples: [
      { es: "¿Cómo se hace esto?", en: "How is this done?" },
      { es: "Esto siempre se hace así.", en: "This is always done that way." },
    ],
  },
  {
    id: "se-puede",
    label: "Se puede",
    kind: "phrase",
    meaning: "It’s possible.",
    note: "Se puede, by itself, means it’s possible. Se puede hacer means it can be done.",
    introducedIn: 59,
    examples: [
      { es: "Si se puede, lo hacemos.", en: "If it’s possible, we’ll do it." },
      { es: "Solo se puede ir de noche.", en: "You can only go at night." },
    ],
  },
  {
    id: "hacer-que",
    label: "Hacer que",
    kind: "pattern",
    meaning: "To make something happen.",
    note: "Hacer que plus subjunctive means to make someone do something, or to make it so.",
    introducedIn: 60,
    examples: [
      { es: "Él hace que nadie quiera ir.", en: "He makes it so that nobody wants to go." },
      { es: "Puedo hacer que no quieras hacerlo.", en: "I can make it so that you don’t want to do it." },
    ],
  },
  {
    id: "hacerse-amigo",
    label: "Hacerse amigo",
    kind: "phrase",
    meaning: "To become friends.",
    note: "Hacerse amigo or amiga means to become a friend.",
    introducedIn: 60,
    parentId: "hacerse",
    examples: [
      { es: "Se hizo muy amiga de Ana.", en: "She became a close friend of Ana." },
    ],
  },
  {
    id: "lo-que-quieras",
    label: "Lo que quieras",
    kind: "phrase",
    meaning: "Whatever you want.",
    note: "Lo que plus subjunctive means whatever.",
    introducedIn: 60,
    examples: [
      { es: "Puedes hacer lo que quieras.", en: "You can do whatever you want." },
      { es: "Podemos hacer lo que queramos.", en: "We can do whatever we want." },
    ],
  },
  {
    id: "no-me-gusta-que",
    label: "No me gusta que",
    kind: "pattern",
    meaning: "I don’t like that.",
    note: "No me gusta que plus subjunctive: no me gusta que hagas eso.",
    introducedIn: 60,
    examples: [
      { es: "No me gusta que hagas eso.", en: "I don’t like you doing that." },
      { es: "No me gusta que me hagan favores.", en: "I don’t like people doing me favors." },
    ],
  },
  {
    id: "no-pude",
    label: "No pude",
    kind: "phrase",
    meaning: "I couldn’t, after trying.",
    note: "No pude means you tried at that moment and couldn’t. No podía is a general inability.",
    introducedIn: 60,
    examples: [
      { es: "No pude salir.", en: "I couldn’t get out." },
      { es: "No podía salir.", en: "I wasn’t able to get out." },
    ],
  },
  {
    id: "podrias",
    label: "¿Podrías?",
    kind: "phrase",
    meaning: "Could you?",
    note: "¿Podrías…? is softer than ¿Puedes…?",
    introducedIn: 60,
    parentId: "polite-conditional",
    examples: [
      { es: "¿Podrías ayudarme?", en: "Could you help me?" },
      { es: "¿Podrías hacer el trabajo?", en: "Could you do the work?" },
    ],
  },
  {
    id: "querer-a",
    label: "Querer a",
    kind: "pattern",
    meaning: "To love a person.",
    note: "Put a before a person: quiero a mi hermana. Skip a for a thing.",
    introducedIn: 60,
    examples: [
      { es: "Quiero a mi familia.", en: "I love my family." },
      { es: "Quiero más tiempo.", en: "I want more time." },
    ],
  },
  {
    id: "quise-intentar",
    label: "Quise",
    kind: "word",
    meaning: "I meant to. I tried to.",
    note: "Quise can mean I meant to, or I tried, not only I wanted.",
    introducedIn: 60,
    parentId: "quise",
    examples: [
      { es: "Cuando quise decir que sí, dije otra cosa.", en: "When I meant to say yes, I said something else." },
    ],
  },
  {
    id: "acerca-de",
    label: "Acerca de",
    kind: "phrase",
    meaning: "About.",
    note: "Acerca de means about, like sobre.",
    introducedIn: 61,
    examples: [
      { es: "¿Habías oído acerca de este libro?", en: "Had you heard about this book?" },
      { es: "Hablamos acerca de la casa.", en: "We talked about the house." },
    ],
  },
  {
    id: "basta",
    label: "Basta",
    kind: "word",
    meaning: "Stop. That’s enough.",
    note: "Basta cuts the conversation off.",
    introducedIn: 61,
    examples: [
      { es: "Basta. Ya te dije.", en: "Stop. I already told you." },
    ],
  },
  {
    id: "casi",
    label: "Casi",
    kind: "word",
    meaning: "Almost.",
    note: "Casi means almost: casi es de día.",
    introducedIn: 61,
    examples: [
      { es: "Casi es de día.", en: "It’s almost daytime." },
    ],
  },
  {
    id: "dale",
    label: "Dale",
    kind: "word",
    meaning: "Sure. Go ahead.",
    note: "Dale means sure, or go ahead. In Mexico, ándale is the more local version.",
    introducedIn: 61,
    examples: [
      { es: "Dale, nos vemos.", en: "Sure, see you." },
    ],
  },
  {
    id: "igual-aun",
    label: "Igual",
    kind: "word",
    meaning: "Still. Even so.",
    note: "Igual at the start of a sentence means still or anyway. It is not the adjective for the same.",
    introducedIn: 61,
    examples: [
      { es: "Igual, yo creo que puede haber problemas.", en: "Still, I think there might be problems." },
      { es: "Igual, al final todo salió bien.", en: "Still, in the end everything turned out fine." },
    ],
  },
  {
    id: "jamas",
    label: "Jamás",
    kind: "word",
    meaning: "Never. Never ever.",
    note: "Jamás is a stronger never than nunca.",
    introducedIn: 61,
    examples: [
      { es: "Nunca jamás vuelvo.", en: "I’m never ever going back." },
      { es: "No, jamás.", en: "No, never." },
    ],
  },
  {
    id: "medio",
    label: "Medio",
    kind: "word",
    meaning: "Kind of.",
    note: "Medio before an adjective means kind of: medio difícil.",
    introducedIn: 61,
    examples: [
      { es: "Es medio difícil.", en: "It’s kind of hard." },
      { es: "Es medio caro.", en: "It’s kind of expensive." },
    ],
  },
  {
    id: "ni-siquiera",
    label: "Ni siquiera",
    kind: "phrase",
    meaning: "Not even.",
    note: "Ni siquiera means not even.",
    introducedIn: 61,
    examples: [
      { es: "Ni siquiera sé dónde está.", en: "I don’t even know where it is." },
      { es: "Ni siquiera sabes dónde está.", en: "You don’t even know where she is." },
    ],
  },
  {
    id: "no-es-nada",
    label: "No es nada",
    kind: "phrase",
    meaning: "Not at all.",
    note: "No es nada plus an adjective means not at all. Para nada also works.",
    introducedIn: 61,
    examples: [
      { es: "No es nada fácil.", en: "It isn’t easy at all." },
      { es: "No es así para nada.", en: "It’s not like that at all." },
    ],
  },
  {
    id: "siquiera",
    label: "Siquiera",
    kind: "word",
    meaning: "Even.",
    note: "Siquiera in a question means even: ¿Siquiera preguntaste?",
    introducedIn: 61,
    parentId: "ni-siquiera",
    examples: [
      { es: "¿Siquiera preguntaste?", en: "Did you even ask?" },
    ],
  },
  {
    id: "como-mil",
    label: "Como mil",
    kind: "phrase",
    meaning: "About a thousand.",
    note: "Como before a number means about, or like.",
    introducedIn: 62,
    examples: [
      { es: "Hay como mil personas.", en: "There are about a thousand people." },
    ],
  },
  {
    id: "cuanto-mas",
    label: "Cuanto más … más",
    kind: "pattern",
    meaning: "The more … the more ….",
    note: "Cuanto más busco, más encuentro.",
    introducedIn: 62,
    examples: [
      { es: "Cuanto más busco, más encuentro.", en: "The more I search, the more I find." },
      { es: "Cuanto más tienen, más quieren.", en: "The more they have, the more they want." },
    ],
  },
  {
    id: "en-cuanto-a",
    label: "En cuanto a",
    kind: "phrase",
    meaning: "As for. Regarding.",
    note: "En cuanto a means as for, or regarding.",
    introducedIn: 62,
    examples: [
      { es: "En cuanto a la casa, es pequeña.", en: "As for the house, it’s small." },
      { es: "En cuanto a eso, no sé.", en: "As for that, I don’t know." },
    ],
  },
  {
    id: "en-primer-lugar",
    label: "En primer lugar",
    kind: "phrase",
    meaning: "In the first place.",
    note: "En primer lugar starts a list of reasons. Primero shortens to primer before lugar.",
    introducedIn: 62,
    examples: [
      { es: "En primer lugar, no tengo tiempo.", en: "In the first place, I don’t have time." },
    ],
  },
  {
    id: "hace-un-mes",
    label: "Hace un mes",
    kind: "phrase",
    meaning: "A month ago.",
    note: "Hace plus a time, then a past verb, means ago.",
    introducedIn: 62,
    examples: [
      { es: "Hace un mes hablé con Ignacio.", en: "A month ago I talked with Ignacio." },
      { es: "Hace unos días lo hice.", en: "A few days ago I did it." },
    ],
  },
  {
    id: "hasta-incluso",
    label: "Hasta",
    kind: "word",
    meaning: "Even.",
    note: "Hasta can mean even: todo, hasta la casa.",
    introducedIn: 62,
    examples: [
      { es: "Se llevó todo, hasta la casa.", en: "They took everything, even the house." },
    ],
  },
  {
    id: "justo-despues",
    label: "Justo después",
    kind: "phrase",
    meaning: "Right after.",
    note: "Justo después de means right after. Justo antes de means right before.",
    introducedIn: 62,
    examples: [
      { es: "Lo hicieron justo después.", en: "They did it right after." },
      { es: "Lo hicimos justo antes de eso.", en: "We did it right before that." },
    ],
  },
  {
    id: "lo-cual",
    label: "Lo cual",
    kind: "phrase",
    meaning: "Which.",
    note: "Lo cual refers to a whole fact. Los cuales agrees with a plural noun.",
    introducedIn: 62,
    examples: [
      { es: "Hay muchos libros, los cuales son buenos.", en: "There are many books, which are good." },
      { es: "Estaba aquí ayer, lo cual era raro.", en: "He was here yesterday, which was strange." },
    ],
  },
  {
    id: "los-anos",
    label: "Los años sesenta",
    kind: "phrase",
    meaning: "The sixties.",
    note: "Los años sesenta names a decade.",
    introducedIn: 62,
    examples: [
      { es: "Es de los años sesenta.", en: "It’s from the sixties." },
    ],
  },
  {
    id: "por-cierto",
    label: "Por cierto",
    kind: "phrase",
    meaning: "By the way. In fact.",
    note: "Por cierto can mean by the way, or in fact.",
    introducedIn: 62,
    examples: [
      { es: "Por cierto, tu mamá está aquí.", en: "By the way, your mom is here." },
      { es: "Por cierto, ya llegué.", en: "By the way, I already arrived." },
    ],
  },
  {
    id: "una-vez-que",
    label: "Una vez que",
    kind: "phrase",
    meaning: "Once.",
    note: "Una vez que means once. The next verb is often subjunctive when it is still future.",
    introducedIn: 62,
    examples: [
      { es: "Una vez que ella esté aquí, lo hacemos.", en: "Once she’s here, we’ll do it." },
      { es: "Una vez que lo hagan, nos vamos.", en: "Once they do it, we’ll leave." },
    ],
  },
  {
    id: "dime",
    label: "Dime",
    kind: "word",
    meaning: "Tell me.",
    note: "Dime, dinos, and dile attach the pronoun to the command.",
    introducedIn: 63,
    examples: [
      { es: "Dime qué quieres.", en: "Tell me what you want." },
      { es: "Dame algo y lo leo.", en: "Give me something and I’ll read it." },
    ],
  },
  {
    id: "hay-quien",
    label: "Hay quien",
    kind: "phrase",
    meaning: "There are those who.",
    note: "Hay quien takes a singular verb: hay quien dice.",
    introducedIn: 63,
    examples: [
      { es: "Hay quien dice que nadie está.", en: "There are those who say nobody is there." },
      { es: "Hay quien dice que no vuelven.", en: "There are those who say they don’t come back." },
    ],
  },
  {
    id: "le-redundante",
    label: "Le dije a…",
    kind: "pattern",
    meaning: "I told him or her.",
    note: "Keep le even when you name the person: le dije a mi papá.",
    introducedIn: 63,
    examples: [
      { es: "Le dije a mi papá que estaba aquí.", en: "I told my dad that I was here." },
      { es: "Les dije a mis amigos que sí.", en: "I told my friends yes." },
    ],
  },
  {
    id: "me-da-igual",
    label: "Me da igual",
    kind: "phrase",
    meaning: "I don’t care. It’s all the same to me.",
    note: "Me da igual is the casual I don’t care.",
    introducedIn: 63,
    examples: [
      { es: "No sé, me da igual.", en: "I don’t know, it’s all the same to me." },
      { es: "Me da igual qué libro leamos.", en: "I don’t care which book we read." },
    ],
  },
  {
    id: "me-da-lo-mismo",
    label: "Me da lo mismo",
    kind: "phrase",
    meaning: "I don’t really care.",
    note: "Me da lo mismo means the same as me da igual.",
    introducedIn: 63,
    parentId: "me-da-igual",
    examples: [
      { es: "No sé, me da lo mismo.", en: "I don’t know, I don’t really care." },
      { es: "Me da lo mismo.", en: "It’s all the same to me." },
    ],
  },
  {
    id: "por-supuesto",
    label: "Por supuesto",
    kind: "phrase",
    meaning: "Of course.",
    note: "Por supuesto means of course.",
    introducedIn: 63,
    examples: [
      { es: "¡Por supuesto!", en: "Of course!" },
      { es: "Por supuesto que puedes venir.", en: "Of course you can come." },
    ],
  },
  {
    id: "supongo",
    label: "Supongo que sí",
    kind: "phrase",
    meaning: "I suppose so.",
    note: "Supongo que sí means I suppose so.",
    introducedIn: 63,
    examples: [
      { es: "Supongo que sí.", en: "I suppose so." },
      { es: "Supongo que están por ahí.", en: "I suppose they’re around." },
    ],
  },
  {
    id: "deberia",
    label: "Debería",
    kind: "word",
    meaning: "Should.",
    note: "Debería is the softer should.",
    introducedIn: 64,
    parentId: "deber",
    examples: [
      { es: "Deberías venir.", en: "You should come." },
      { es: "No deberías entrar así.", en: "You shouldn’t come in like that." },
    ],
  },
  {
    id: "hablar-de-que",
    label: "Hablar de que",
    kind: "phrase",
    meaning: "To talk about how.",
    note: "Hablar de a topic. Hablar de que joins a whole statement.",
    introducedIn: 64,
    examples: [
      { es: "Habló de que estaba cansada.", en: "She talked about how she was tired." },
      { es: "Hablamos de eso con mis papás.", en: "We talked about that with my parents." },
    ],
  },
  {
    id: "hacer-caso",
    label: "Hacer caso",
    kind: "phrase",
    meaning: "To pay attention. To listen to someone.",
    note: "Hacer caso a alguien means to pay attention to them, or to do what they say.",
    introducedIn: 64,
    examples: [
      { es: "No le hagas caso.", en: "Don’t pay attention to him." },
      { es: "Les hago caso a mis papás.", en: "I listen to my parents." },
    ],
  },
  {
    id: "hubo",
    label: "Hubo",
    kind: "word",
    meaning: "There was.",
    note: "Hubo is there was, for an event: hubo un problema.",
    introducedIn: 64,
    examples: [
      { es: "Hubo un problema.", en: "There was a problem." },
    ],
  },
  {
    id: "poner-en-contra",
    label: "Poner en contra",
    kind: "phrase",
    meaning: "To turn someone against someone.",
    note: "Poner a alguien en mi contra means to turn them against me.",
    introducedIn: 64,
    examples: [
      { es: "Los pudo poner en mi contra.", en: "He was able to turn them against me." },
      { es: "La pudo poner en mi contra.", en: "He was able to turn her against me." },
    ],
  },
  {
    id: "ponerse-a",
    label: "Ponerse a",
    kind: "phrase",
    meaning: "To start doing.",
    note: "Ponerse a plus an infinitive means to start doing it.",
    introducedIn: 64,
    parentId: "ponerse",
    examples: [
      { es: "Se puso a pensar.", en: "He started thinking." },
      { es: "Me pongo a pensar.", en: "I start thinking." },
    ],
  },
  {
    id: "ven",
    label: "Ven",
    kind: "word",
    meaning: "Come. Come on.",
    note: "Ven is the tú command of venir. Vengan is for ustedes.",
    introducedIn: 64,
    examples: [
      { es: "¡Ven!", en: "Come on!" },
    ],
  },
  {
    id: "de-hecho",
    label: "De hecho",
    kind: "phrase",
    meaning: "In fact.",
    note: "De hecho means in fact.",
    introducedIn: 65,
    examples: [
      { es: "De hecho, me tengo que ir.", en: "In fact, I have to leave." },
      { es: "De hecho, ya lo sabía.", en: "In fact, I already knew." },
    ],
  },
  {
    id: "de-veras",
    label: "¿De veras?",
    kind: "phrase",
    meaning: "Really?",
    note: "¿De veras? is a surprised really?",
    introducedIn: 65,
    examples: [
      { es: "¿De veras?", en: "Really?" },
      { es: "¿De veras?", en: "Really?" },
    ],
  },
  {
    id: "de-vuelta",
    label: "De vuelta",
    kind: "phrase",
    meaning: "Again. Back.",
    note: "De vuelta means again, with the idea of going back.",
    introducedIn: 65,
    examples: [
      { es: "Quiero ir a Oaxaca de vuelta.", en: "I want to go back to Oaxaca." },
    ],
  },
  {
    id: "hacer-de-cuenta",
    label: "Hacer de cuenta",
    kind: "phrase",
    meaning: "To pretend.",
    note: "Hacer de cuenta que means to pretend that.",
    introducedIn: 65,
    examples: [
      { es: "Hagamos de cuenta que somos hermanos.", en: "Let’s pretend we’re siblings." },
      { es: "Hacen de cuenta que son hermanos.", en: "They pretend they’re siblings." },
    ],
  },
  {
    id: "hacer-falta",
    label: "Me hace falta",
    kind: "phrase",
    meaning: "I need. I’m missing.",
    note: "Me hace falta takes the thing you need as the subject.",
    introducedIn: 65,
    examples: [
      { es: "Me hace falta tiempo.", en: "I need time." },
      { es: "Nos hacen falta un par de años.", en: "We need a couple more years." },
    ],
  },
  {
    id: "tener-culpa",
    label: "Tener la culpa",
    kind: "phrase",
    meaning: "To be at fault.",
    note: "No tiene la culpa means it isn’t his or her fault.",
    introducedIn: 65,
    examples: [
      { es: "No tiene la culpa.", en: "It isn’t his fault." },
    ],
  },
  {
    id: "tener-sentido",
    label: "Tener sentido",
    kind: "phrase",
    meaning: "To make sense.",
    note: "No tiene sentido means it doesn’t make sense.",
    introducedIn: 65,
    examples: [
      { es: "Eso no tiene sentido.", en: "That doesn’t make sense." },
      { es: "Pueden no tener sentido.", en: "They might not make sense." },
    ],
  },
  {
    id: "a-la-espera",
    label: "A la espera de",
    kind: "phrase",
    meaning: "Waiting for.",
    note: "A la espera de means waiting for something.",
    introducedIn: 66,
    examples: [
      { es: "Estoy a la espera de una respuesta.", en: "I’m waiting for an answer." },
    ],
  },
  {
    id: "dar-una-mano",
    label: "Dar una mano",
    kind: "phrase",
    meaning: "To give a hand.",
    note: "¿Me das una mano? asks for help.",
    introducedIn: 66,
    examples: [
      { es: "¿Me das una mano?", en: "Can you give me a hand?" },
    ],
  },
  {
    id: "dar-una-vuelta",
    label: "Dar una vuelta",
    kind: "phrase",
    meaning: "To take a walk.",
    note: "Dar una vuelta means to take a walk, or a spin around.",
    introducedIn: 66,
    examples: [
      { es: "Vamos a dar una vuelta.", en: "Let’s take a walk." },
      { es: "Demos una vuelta por la ciudad.", en: "Let’s take a walk around the city." },
    ],
  },
  {
    id: "de-todas-formas",
    label: "De todas formas",
    kind: "phrase",
    meaning: "One way or another. Regardless.",
    note: "De todas formas means regardless, or one way or another.",
    introducedIn: 66,
    examples: [
      { es: "De todas formas, vine a buscarlo.", en: "One way or another, I came to look for him." },
      { es: "De todas formas, la tengo.", en: "One way or another, I have it." },
    ],
  },
  {
    id: "el-agua",
    label: "El agua",
    kind: "phrase",
    meaning: "The water.",
    note: "Agua is feminine, but it takes el: el agua fría.",
    introducedIn: 66,
    examples: [
      { es: "El agua está fría.", en: "The water is cold." },
      { es: "Hay que encontrar el agua.", en: "We have to find the water." },
    ],
  },
  {
    id: "en-ese-entonces",
    label: "En ese entonces",
    kind: "phrase",
    meaning: "Back then.",
    note: "En ese entonces means at that time, back then.",
    introducedIn: 66,
    examples: [
      { es: "En ese entonces el pueblo era chico.", en: "Back then the town was small." },
    ],
  },
  {
    id: "en-fin",
    label: "En fin",
    kind: "phrase",
    meaning: "Anyway. In short.",
    note: "En fin wraps up a story and moves on.",
    introducedIn: 66,
    examples: [
      { es: "Bueno, en fin, esa es la historia.", en: "Well, anyway, that’s the story." },
      { es: "En fin, esa es mi pregunta.", en: "Anyway, that’s my question." },
    ],
  },
  {
    id: "ningun-lado",
    label: "En ningún lado",
    kind: "phrase",
    meaning: "Nowhere. Anywhere.",
    note: "En ningún lado means nowhere, or anywhere in a negative sentence.",
    introducedIn: 66,
    examples: [
      { es: "No estaba en ningún lado.", en: "It wasn’t anywhere." },
    ],
  },
  {
    id: "puerta-de-atras",
    label: "La puerta de atrás",
    kind: "phrase",
    meaning: "The back door.",
    note: "La puerta de atrás is the back door. La puerta de adelante is the front door.",
    introducedIn: 66,
    examples: [
      { es: "Entra por la puerta de atrás.", en: "Come in through the back door." },
    ],
  },
  {
    id: "punto-de-vista",
    label: "Punto de vista",
    kind: "phrase",
    meaning: "Point of view.",
    note: "Bajo ese punto de vista means from that point of view.",
    introducedIn: 66,
    examples: [
      { es: "Bajo ese punto de vista, es mala idea.", en: "From that point of view, it’s a bad idea." },
    ],
  },
  {
    id: "un-par-de",
    label: "Un par de",
    kind: "phrase",
    meaning: "A couple of.",
    note: "Un par de means a couple of, usually two or a few.",
    introducedIn: 66,
    examples: [
      { es: "Necesito un par de días.", en: "I need a couple of days." },
      { es: "Un par de casas de la escuela.", en: "A couple of houses from the school." },
    ],
  },
  {
    id: "self-forms-map",
    label: "Self forms by subject and job",
    kind: "pattern",
    meaning: "Choose the subject first, then choose the form’s job.",
    note: "The four jobs are: with the verb, emphasis with mismo, after a preposition, and after con.",
    introducedIn: 68,
    examples: [
      { es: "Me veo. Lo hice yo mismo. Es para mí. Ven conmigo.", en: "I see myself. I did it myself. It’s for me. Come with me." },
    ],
  },
  {
    id: "self-forms-yo",
    label: "Yo: me, yo mismo, mí, conmigo",
    kind: "pattern",
    meaning: "The self forms for yo.",
    introducedIn: 68,
    parentId: "self-forms-map",
    examples: [
      { es: "Me veo en el espejo.", en: "I see myself in the mirror." },
      { es: "Lo hice yo mismo.", en: "I did it myself." },
      { es: "Lo guardé para mí.", en: "I kept it for myself." },
      { es: "Ven conmigo.", en: "Come with me." },
    ],
  },
  {
    id: "self-forms-tu",
    label: "Tú: te, tú mismo, ti, contigo",
    kind: "pattern",
    meaning: "The self forms for tú.",
    introducedIn: 68,
    parentId: "self-forms-map",
    examples: [
      { es: "Te ves en la foto.", en: "You see yourself in the photo." },
      { es: "Lo hiciste tú misma.", en: "You did it yourself." },
      { es: "Esto es para ti.", en: "This is for you." },
      { es: "Quiero ir contigo.", en: "I want to go with you." },
    ],
  },
  {
    id: "self-forms-third-singular",
    label: "Él, ella, usted: se, mismo, sí, consigo",
    kind: "pattern",
    meaning: "The self forms for él, ella, and usted.",
    introducedIn: 68,
    parentId: "self-forms-map",
    examples: [
      { es: "Ella se ve en el espejo.", en: "She sees herself in the mirror." },
      { es: "Ella lo hizo ella misma.", en: "She did it herself." },
      { es: "Lo guardó para sí misma.", en: "She kept it for herself." },
      { es: "Habla consigo misma.", en: "She talks to herself." },
    ],
  },
  {
    id: "self-forms-nosotros",
    label: "Nosotros: nos, mismos, nosotros, con nosotros",
    kind: "pattern",
    meaning: "The self forms for nosotros and nosotras.",
    introducedIn: 68,
    parentId: "self-forms-map",
    examples: [
      { es: "Nos vemos en el espejo.", en: "We see ourselves in the mirror." },
      { es: "Lo hicimos nosotros mismos.", en: "We did it ourselves." },
      { es: "Lo guardamos para nosotros mismos.", en: "We kept it for ourselves." },
      { es: "Viene con nosotros.", en: "She is coming with us." },
    ],
  },
  {
    id: "self-forms-third-plural",
    label: "Ellos, ellas, ustedes: se, mismos, sí, consigo",
    kind: "pattern",
    meaning: "The self forms for ellos, ellas, and ustedes.",
    introducedIn: 68,
    parentId: "self-forms-map",
    examples: [
      { es: "Ellos se prepararon.", en: "They got themselves ready." },
      { es: "Ellas lo hicieron ellas mismas.", en: "They did it themselves." },
      { es: "Lo guardaron para sí mismos.", en: "They kept it for themselves." },
      { es: "Hablan consigo mismos.", en: "They talk to themselves." },
    ],
  },
  {
    id: "reflexive-se",
    label: "Reflexive me, te, se, nos",
    kind: "pattern",
    meaning: "The person marked by the verb is also receiving the action.",
    note: "Use me for yo, te for tú, se for él, ella, usted, ellos, ellas, and ustedes, and nos for nosotros.",
    introducedIn: 68,
    examples: [
      { es: "Me veo en el espejo.", en: "I see myself in the mirror." },
      { es: "Se cortó con el cuchillo.", en: "He cut himself with the knife." },
    ],
  },
  {
    id: "mi-preposicion",
    label: "Self forms after a preposition",
    kind: "pattern",
    meaning: "Mí, ti, sí, nosotros, and ustedes after para, de, por, en, or another preposition.",
    note: "Mí has an accent. Mi without an accent means my. Add mismo, misma, mismos, or mismas when the self meaning needs to be explicit.",
    introducedIn: 68,
    examples: [
      { es: "Lo compré para mí.", en: "I bought it for myself." },
      { es: "Habla de sí misma.", en: "She talks about herself." },
    ],
  },
  {
    id: "conmigo",
    label: "Forms after con",
    kind: "pattern",
    meaning: "Conmigo, contigo, consigo, and con nosotros.",
    note: "Conmigo and contigo are one word. Use consigo when a third-person subject is with himself or herself. Use con nosotros for with us.",
    introducedIn: 68,
    examples: [
      { es: "Ven conmigo.", en: "Come with me." },
      { es: "Quiero ir contigo.", en: "I want to go with you." },
      { es: "Viene con nosotros.", en: "She is coming with us." },
    ],
  },
  {
    id: "consigo",
    label: "Consigo",
    kind: "word",
    meaning: "With himself, herself, or themselves.",
    note: "Consigo mismo means with himself. Consigo is not the verb conseguir.",
    introducedIn: 68,
    parentId: "conmigo",
    examples: [
      { es: "Habla consigo mismo.", en: "He talks to himself." },
    ],
  },
  {
    id: "a-si-mismo",
    label: "A sí mismo",
    kind: "phrase",
    meaning: "To himself. To herself.",
    note: "A mí mismo is to myself. A sí mismo is to himself or herself.",
    introducedIn: 68,
    examples: [
      { es: "Se miente a sí mismo.", en: "He lies to himself." },
    ],
  },
  {
    id: "por-si-mismo",
    label: "Por sí mismo",
    kind: "phrase",
    meaning: "By himself. By herself.",
    note: "Por sí mismo means without help. Solo can also mean alone.",
    introducedIn: 68,
    examples: [
      { es: "Lo hizo por sí mismo.", en: "He did it by himself." },
    ],
  },
  {
    id: "uno-al-otro",
    label: "El uno al otro",
    kind: "phrase",
    meaning: "Each other.",
    note: "Se miraron can mean they looked at each other. El uno al otro makes that clear.",
    introducedIn: 68,
    examples: [
      { es: "Se miraron el uno al otro.", en: "They looked at each other." },
      { es: "Nos ayudamos.", en: "We help each other." },
    ],
  },
  {
    id: "hubiera",
    label: "Hubiera",
    kind: "pattern",
    meaning: "If I had. Past subjunctive of haber.",
    note: "Si hubiera plus a participle puts any verb in the unreal past: si hubiera sabido.",
    introducedIn: 69,
    examples: [
      { es: "Si hubiera sabido, te habría avisado.", en: "If I had known, I would have told you." },
      { es: "Si hubiera tenido tiempo, habría ido.", en: "If I had had time, I would have gone." },
    ],
  },
  {
    id: "habria-tenido-que",
    label: "Habría tenido que",
    kind: "pattern",
    meaning: "Would have had to.",
    note: "Habría tenido que is the conditional perfect of tener que. It reports a past obligation that did not happen, or that someone claimed.",
    introducedIn: 69,
    parentId: "conditional-perfect",
    examples: [
      { es: "Habría tenido que llamar antes.", en: "I would have had to call earlier." },
      { es: "Me dijo que habría tenido que esperar.", en: "He told me I would have had to wait." },
    ],
  },
  {
    id: "haya",
    label: "Haya",
    kind: "word",
    meaning: "There be. Subjunctive of hay.",
    note: "Haya replaces hay after tal vez, quiero que, and other subjunctive triggers.",
    introducedIn: 69,
    examples: [
      { es: "Tal vez haya lugar.", en: "Maybe there’s space." },
      { es: "Quiero que haya espacio.", en: "I want there to be space." },
    ],
  },
  {
    id: "una-vez-que-haya",
    label: "Una vez que haya",
    kind: "pattern",
    meaning: "Once someone has done it.",
    note: "Una vez que haya plus a participle means once that thing has happened.",
    introducedIn: 69,
    parentId: "una-vez-que",
    examples: [
      { es: "Una vez que el hombre haya salido, empezamos.", en: "Once the man has left, we’ll start." },
    ],
  },
  {
    id: "en-serio",
    label: "En serio",
    kind: "phrase",
    meaning: "Seriously. Really.",
    note: "¿En serio? asks if someone means it. En serio after a statement means you are not joking.",
    introducedIn: 70,
    examples: [
      { es: "¿En serio quieres ir?", en: "Do you seriously want to go?" },
      { es: "En serio, no es broma.", en: "Seriously, it’s not a joke." },
    ],
  },
  {
    id: "en-verdad",
    label: "En verdad",
    kind: "phrase",
    meaning: "Actually. In truth.",
    note: "En verdad and de verdad both mean actually, or truly.",
    introducedIn: 70,
    examples: [
      { es: "En verdad, no estoy seguro.", en: "Actually, I’m not sure." },
      { es: "De verdad, gracias.", en: "Really, thank you." },
    ],
  },
  {
    id: "de-nada",
    label: "De nada",
    kind: "phrase",
    meaning: "You’re welcome.",
    note: "De nada is the everyday reply to gracias.",
    introducedIn: 70,
    examples: [
      { es: "De nada.", en: "You’re welcome." },
      { es: "De nada, fue un gusto.", en: "You’re welcome, it was a pleasure." },
    ],
  },
  {
    id: "realmente",
    label: "Realmente",
    kind: "word",
    meaning: "Really. Truly.",
    note: "Realmente sits with the verb: realmente no sé.",
    introducedIn: 70,
    examples: [
      { es: "Realmente no sé dónde está.", en: "I really don’t know where it is." },
    ],
  },
  {
    id: "ni-bien",
    label: "Ni bien",
    kind: "phrase",
    meaning: "As soon as.",
    note: "Ni bien is casual as soon as. En cuanto is the more neutral version.",
    introducedIn: 71,
    examples: [
      { es: "Ni bien llegue, te aviso.", en: "As soon as I arrive, I’ll let you know." },
    ],
  },
  {
    id: "sea-lo-que-sea",
    label: "Sea lo que sea",
    kind: "phrase",
    meaning: "Whatever it is. No matter what.",
    note: "Sea lo que sea means no matter what happens.",
    introducedIn: 71,
    examples: [
      { es: "Sea lo que sea, te ayudo.", en: "No matter what, I’ll help you." },
    ],
  },
  {
    id: "el-que-sea",
    label: "El que sea",
    kind: "phrase",
    meaning: "Whichever one.",
    note: "El que sea, la que sea, and lo que sea mean whichever, or whatever.",
    introducedIn: 71,
    parentId: "sea-lo-que-sea",
    examples: [
      { es: "Toma el que sea.", en: "Take whichever one." },
    ],
  },
  {
    id: "si-o-si",
    label: "Sí o sí",
    kind: "phrase",
    meaning: "One way or another. Definitely.",
    note: "Sí o sí means it will happen either way.",
    introducedIn: 71,
    examples: [
      { es: "Sí o sí tengo que ir.", en: "I have to go, one way or another." },
    ],
  },
  {
    id: "de-una-vez-por-todas",
    label: "De una vez por todas",
    kind: "phrase",
    meaning: "Once and for all.",
    introducedIn: 71,
    examples: [
      { es: "Lo hizo de una vez por todas.", en: "He did it once and for all." },
    ],
  },
  {
    id: "no-importa",
    label: "No importa",
    kind: "phrase",
    meaning: "It doesn’t matter.",
    introducedIn: 71,
    examples: [
      { es: "No importa.", en: "It doesn’t matter." },
      { es: "No importa, igual vamos.", en: "It doesn’t matter, we’re going anyway." },
    ],
  },
  {
    id: "es-que",
    label: "Es que",
    kind: "phrase",
    meaning: "It’s that. The thing is.",
    note: "Es que opens the reason: es que no la tengo.",
    introducedIn: 72,
    examples: [
      { es: "Es que no la tengo.", en: "The thing is, I don’t have it." },
    ],
  },
  {
    id: "es-mas",
    label: "Es más",
    kind: "phrase",
    meaning: "What’s more.",
    note: "Es más adds a stronger point after the first one.",
    introducedIn: 72,
    examples: [
      { es: "Es más, es muy bueno.", en: "What’s more, it’s very good." },
    ],
  },
  {
    id: "para-entonces",
    label: "Para entonces",
    kind: "phrase",
    meaning: "By then.",
    note: "Para entonces looks forward to a later moment: para entonces ya se habrá ido.",
    introducedIn: 72,
    examples: [
      { es: "Para entonces ya se habrá ido.", en: "By then she will already have left." },
    ],
  },
  {
    id: "era-tiempo-de",
    label: "Era tiempo de",
    kind: "phrase",
    meaning: "It was time to.",
    introducedIn: 72,
    examples: [
      { es: "Era tiempo de estar en casa.", en: "It was time to be home." },
    ],
  },
  {
    id: "mejor-que-nunca",
    label: "Mejor que nunca",
    kind: "phrase",
    meaning: "Better than ever.",
    introducedIn: 72,
    examples: [
      { es: "Estuve mejor que nunca.", en: "I’ve been better than ever." },
    ],
  },
  {
    id: "no-seas-asi",
    label: "No seas así",
    kind: "phrase",
    meaning: "Don’t be like that.",
    note: "No seas así is tú. No sea así is usted.",
    introducedIn: 72,
    examples: [
      { es: "No seas así.", en: "Don’t be like that." },
    ],
  },
  {
    id: "por-suerte",
    label: "Por suerte",
    kind: "phrase",
    meaning: "Fortunately.",
    introducedIn: 72,
    examples: [
      { es: "Por suerte no tengo que preocuparme.", en: "Fortunately I don’t have to worry." },
    ],
  },
  {
    id: "sobre-todo",
    label: "Sobre todo",
    kind: "phrase",
    meaning: "Especially.",
    introducedIn: 72,
    examples: [
      { es: "Sobre todo con el dinero.", en: "Especially with money." },
    ],
  },
  {
    id: "que-bueno-que",
    label: "Qué bueno que",
    kind: "phrase",
    meaning: "How nice that.",
    note: "Qué bueno que takes the subjunctive: qué bueno que seas tú.",
    introducedIn: 72,
    examples: [
      { es: "Qué bueno que seas tú.", en: "How nice that it’s you." },
    ],
  },
  {
    id: "con-carino",
    label: "Con cariño",
    kind: "phrase",
    meaning: "Nicely. With affection.",
    note: "Hacer algo con cariño means to do it nicely.",
    introducedIn: 73,
    examples: [
      { es: "Si lo hubieras hecho con cariño, lo habría hecho.", en: "If you had done it nicely, I would have done it." },
    ],
  },
  {
    id: "que-suerte",
    label: "Qué suerte",
    kind: "phrase",
    meaning: "What luck.",
    introducedIn: 73,
    parentId: "suerte",
    examples: [
      { es: "¡Qué suerte! Muchas gracias.", en: "What luck! Thanks so much." },
    ],
  },
  {
    id: "gracias-a-dios",
    label: "Gracias a Dios",
    kind: "phrase",
    meaning: "Thank God.",
    introducedIn: 73,
    examples: [
      { es: "Gracias a Dios lo encontró.", en: "Thank God he found it." },
    ],
  },
  {
    id: "ni-ni",
    label: "Ni … ni",
    kind: "pattern",
    meaning: "Neither … nor.",
    introducedIn: 73,
    examples: [
      { es: "No había ni comida ni dinero.", en: "There was neither food nor money." },
    ],
  },
  {
    id: "dar-un-paso",
    label: "Dar un paso",
    kind: "phrase",
    meaning: "To take a step.",
    note: "Spanish gives a step: dar un paso. Dar unos pasos atrás is to step back.",
    introducedIn: 73,
    examples: [
      { es: "Dio un paso atrás.", en: "He took a step back." },
    ],
  },
  {
    id: "a-mi-lado",
    label: "A mi lado",
    kind: "phrase",
    meaning: "Next to me.",
    introducedIn: 73,
    examples: [
      { es: "Ponte aquí a mi lado.", en: "Get over here next to me." },
    ],
  },
  {
    id: "tiene-de-todo",
    label: "Tiene de todo",
    kind: "phrase",
    meaning: "It has some of everything.",
    introducedIn: 73,
    examples: [
      { es: "La casa es pequeña, pero tiene de todo.", en: "The house is small, but it has some of everything." },
    ],
  },
  {
    id: "me-tuve-que-ir",
    label: "Me tuve que ir",
    kind: "phrase",
    meaning: "I had to leave.",
    note: "Me tuve que ir means I had to leave, often because something forced it.",
    introducedIn: 73,
    examples: [
      { es: "Me tuve que ir de la ciudad.", en: "I had to leave the city." },
    ],
  },
  {
    id: "en-ese-caso",
    label: "En ese caso",
    kind: "phrase",
    meaning: "In that case.",
    introducedIn: 73,
    examples: [
      { es: "En ese caso no lo haría.", en: "In that case she wouldn’t do it." },
    ],
  },
  {
    id: "hacer-un-trato",
    label: "Hacer un trato",
    kind: "phrase",
    meaning: "To make a deal.",
    introducedIn: 73,
    examples: [
      { es: "Hagamos un trato.", en: "Let’s make a deal." },
    ],
  },
  {
    id: "el-arma",
    label: "El arma",
    kind: "word",
    meaning: "The weapon.",
    note: "Arma is feminine, but it takes el: el arma nueva.",
    introducedIn: 73,
    parentId: "el-agua",
    examples: [
      { es: "Hay que encontrar el arma.", en: "We have to find the weapon." },
    ],
  },
]

const BY_ID: Record<string, Concept> = {}
CONCEPTS.forEach(function (concept) {
  BY_ID[concept.id] = concept
})

export function getConcept(id: string): Concept | undefined {
  return BY_ID[id]
}

export function childConcepts(id: string): Concept[] {
  return CONCEPTS.filter(function (concept) {
    return concept.parentId === id
  })
}
