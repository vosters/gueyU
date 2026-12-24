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
  /** Sibling or near-meaning concepts that are not parent/child. */
  relatedIds?: string[]
  examples: OverviewExample[]
}

export const CONCEPTS: Concept[] = [
  {
    "id": "verse",
    "label": "Verse",
    "kind": "word",
    "meaning": "How you look.",
    "note": "Use verse for appearance in the moment: tired, older in this light, good today. It is not who you resemble.",
    "introducedIn": 20,
    "relatedIds": [
      "parecer",
      "parecerse-a"
    ],
    "examples": [
      {
        "es": "Te ves cansado.",
        "en": "You look tired."
      },
      {
        "es": "Me veo mayor con esta luz.",
        "en": "I look older in this light."
      },
      {
        "es": "Se ve bien hoy.",
        "en": "He/She looks good today."
      },
      {
        "es": "Te ves bien.",
        "en": "You look good."
      },
      {
        "es": "Se ve que dormiste mal.",
        "en": "It’s obvious you slept badly."
      },
      {
        "es": "Te ves bien hoy.",
        "en": "You look good today."
      },
      {
        "es": "Nos vemos cansados después del viaje.",
        "en": "We look tired after the trip."
      },
      {
        "es": "Me veo cansado.",
        "en": "I look tired."
      },
      {
        "es": "Nos vemos al rato.",
        "en": "See you in a bit."
      },
      {
        "es": "Sale, nos vemos.",
        "en": "Ok, see you."
      }
    ]
  },
  {
    "id": "parecer",
    "label": "Parecer",
    "kind": "word",
    "meaning": "How you seem.",
    "note": "Parecer is an impression, and the impression can be wrong. Pareces cansado is a vibe, not a family resemblance.",
    "introducedIn": 20,
    "relatedIds": [
      "verse",
      "parecerse-a"
    ],
    "examples": [
      {
        "es": "Pareces más joven.",
        "en": "You seem younger."
      },
      {
        "es": "Parezco enojado, pero no lo estoy.",
        "en": "I seem angry, but I’m not."
      },
      {
        "es": "Parece fácil, pero no lo es.",
        "en": "It seems easy, but it isn’t."
      },
      {
        "es": "Pareces enojado.",
        "en": "You seem angry."
      },
      {
        "es": "¿Le parece bien el jueves?",
        "en": "Does Thursday work for you?"
      }
    ]
  },
  {
    "id": "parecerse-a",
    "label": "Parecerse a",
    "kind": "word",
    "meaning": "Who you resemble.",
    "note": "Use parecerse a with a person. Me parezco a mi papá is family resemblance, not a mood.",
    "introducedIn": 20,
    "relatedIds": [
      "verse",
      "parecer",
      "parece-que"
    ],
    "examples": [
      {
        "es": "Me parezco a mi papá.",
        "en": "I look like my dad."
      },
      {
        "es": "Te pareces a tu mamá.",
        "en": "You look like your mom."
      },
      {
        "es": "Ella se parece a su hermana.",
        "en": "She looks like her sister."
      },
      {
        "es": "No te pareces nada a tu hermano.",
        "en": "You don't look anything like your brother."
      },
      {
        "es": "Ella se parece a su mamá.",
        "en": "She looks like her mom."
      }
    ]
  },
  {
    "id": "como-me-veo",
    "label": "¿Cómo me veo?",
    "kind": "phrase",
    "meaning": "How do I look?",
    "introducedIn": 20,
    "parentId": "verse",
    "examples": [
      {
        "es": "¿Cómo me veo?",
        "en": "How do I look?"
      },
      {
        "es": "¿Cómo me veo con esto?",
        "en": "How do I look in this?"
      }
    ]
  },
  {
    "id": "se-ve-que",
    "label": "Se ve que…",
    "kind": "phrase",
    "meaning": "It’s obvious that… / you can tell that…",
    "note": "This is not a literal “it sees that.” In casual Mexican Spanish, prefer it over es obvio que.",
    "introducedIn": 20,
    "parentId": "verse",
    "examples": [
      {
        "es": "Se ve que tienes prisa.",
        "en": "It’s obvious you’re in a hurry."
      },
      {
        "es": "Se ve que estudiaste.",
        "en": "You can tell you studied."
      }
    ]
  },
  {
    "id": "con-feature",
    "label": "Con + feature",
    "kind": "pattern",
    "meaning": "After con, skip the article.",
    "note": "Say con barba or con gafas for a general look. Keep the article only when you mean one specific item.",
    "introducedIn": 20,
    "parentId": "verse",
    "examples": [
      {
        "es": "Me veo distinto con barba.",
        "en": "I look different with a beard."
      },
      {
        "es": "Nos vemos distintos con gafas.",
        "en": "We look different with glasses."
      }
    ]
  },
  {
    "id": "parece-que",
    "label": "Parece que…",
    "kind": "phrase",
    "meaning": "It looks like… / it seems that…",
    "note": "Use this for a prediction or a general impression, such as weather or what someone is about to do.",
    "introducedIn": 20,
    "parentId": "parecer",
    "relatedIds": [
      "parecerse-a",
      "verse"
    ],
    "examples": [
      {
        "es": "Parece que va a llover.",
        "en": "It looks like it’s going to rain."
      },
      {
        "es": "Parece que ya llegaron.",
        "en": "It looks like they already arrived."
      },
      {
        "es": "Me parece que sí.",
        "en": "I think so."
      }
    ]
  },
  {
    "id": "parece-mentira-que",
    "label": "Parece mentira que…",
    "kind": "phrase",
    "meaning": "It seems unreal that… Often with the subjunctive.",
    "note": "This is stronger than parece que. It marks disbelief that something is already true.",
    "introducedIn": 20,
    "parentId": "parecer",
    "examples": [
      {
        "es": "Parece mentira que ya sea marzo.",
        "en": "It seems unreal that it’s already March."
      },
      {
        "es": "Parece mentira que ya se hayan ido.",
        "en": "It seems unreal that they already left."
      }
    ]
  },
  {
    "id": "mudarse",
    "label": "Mudarse",
    "kind": "word",
    "meaning": "To move residence.",
    "note": "Mudarse a names the destination. Mudarse de names the place you are leaving.",
    "introducedIn": 21,
    "examples": [
      {
        "es": "Me mudé el mes pasado.",
        "en": "I moved last month."
      },
      {
        "es": "Se mudaron a Roma Norte.",
        "en": "They moved to Roma Norte."
      },
      {
        "es": "Me voy a mudar a otro departamento.",
        "en": "I’m going to move to another apartment."
      }
    ]
  },
  {
    "id": "apartar",
    "label": "Apartar",
    "kind": "word",
    "meaning": "To reserve or put a hold on something.",
    "note": "Apartar is common for holding a table or an apartment. Reservar is also everyday Mexican Spanish, especially for hotels, flights, and restaurants.",
    "introducedIn": 21,
    "relatedIds": [
      "reservar",
      "reservacion"
    ],
    "examples": [
      {
        "es": "Ya lo habían apartado.",
        "en": "Someone had already reserved it."
      },
      {
        "es": "¿Me apartas una mesa para las ocho?",
        "en": "Can you reserve a table for eight o’clock?"
      },
      {
        "es": "Quiero apartar el departamento.",
        "en": "I want to put a hold on the apartment."
      }
    ]
  },
  {
    "id": "quise-vs-queria",
    "label": "Quise vs. quería",
    "kind": "contrast",
    "meaning": "A specific past occasion or period vs. a past desire without emphasizing when it began or ended.",
    "note": "Quise is preterite. Quería is imperfect. The contrast is not tried versus wanted.",
    "introducedIn": 21,
    "relatedIds": [
      "quise",
      "queria",
      "intentar"
    ],
    "examples": [
      {
        "es": "Quise mudarme a la Juárez.",
        "en": "I wanted to move to Juárez."
      },
      {
        "es": "Quería un lugar con luz.",
        "en": "I wanted a place with light."
      },
      {
        "es": "Quería salir, así que salí.",
        "en": "I wanted to go out, so I did."
      },
      {
        "es": "Quise salir, pero no pude.",
        "en": "I wanted to go out, but I couldn’t."
      },
      {
        "es": "Quise rentar este departamento.",
        "en": "I wanted to rent this apartment."
      },
      {
        "es": "Quisiste hablar con el dueño.",
        "en": "You wanted to talk to the landlord."
      },
      {
        "es": "Quiso apartarlo ayer.",
        "en": "He wanted to reserve it yesterday."
      },
      {
        "es": "Quería un lugar más grande.",
        "en": "I wanted a bigger place."
      },
      {
        "es": "Queríamos vivir cerca del metro.",
        "en": "We wanted to live near the metro."
      },
      {
        "es": "No quise firmar el contrato.",
        "en": "I chose not to sign the contract."
      },
      {
        "es": "No quería pelear con el administrador.",
        "en": "I didn't want to argue with the building manager."
      },
      {
        "es": "No quería ir a la fiesta, pero fui.",
        "en": "I didn’t want to go to the party, but I went."
      },
      {
        "es": "No quise ir a la fiesta, así que me quedé en casa.",
        "en": "I chose not to go to the party, so I stayed home."
      },
      {
        "es": "Quería luz más que un lugar barato.",
        "en": "I wanted light more than a cheap place."
      },
      {
        "es": "Quise hablar con el dueño, pero no contestó.",
        "en": "I wanted to talk to the landlord, but he didn't answer."
      },
      {
        "es": "Quería vivir cerca del metro.",
        "en": "I wanted to live near the metro."
      },
      {
        "es": "Quisimos ver el depto el sábado.",
        "en": "We wanted to see the apartment on Saturday."
      },
      {
        "es": "Quería un departamento con luz.",
        "en": "I wanted an apartment with light."
      }
    ]
  },
  {
    "id": "acostumbrarse-a",
    "label": "Acostumbrarse a",
    "kind": "pattern",
    "meaning": "To get used to.",
    "note": "Acostumbrarse takes a, not de.",
    "introducedIn": 21,
    "examples": [
      {
        "es": "Me estoy acostumbrando a vivir solo.",
        "en": "I'm getting used to living alone."
      },
      {
        "es": "Todavía no me acostumbro al tráfico.",
        "en": "I still haven’t gotten used to the traffic."
      }
    ]
  },
  {
    "id": "madrugar",
    "label": "Madrugar",
    "kind": "word",
    "meaning": "To get up early.",
    "note": "Madrugar is not reflexive.",
    "introducedIn": 21,
    "examples": [
      {
        "es": "Todavía me estoy acostumbrando a madrugar.",
        "en": "I'm still getting used to waking up early."
      },
      {
        "es": "Mañana tengo que madrugar.",
        "en": "Tomorrow I have to get up early."
      }
    ]
  },
  {
    "id": "departamento",
    "label": "Departamento",
    "kind": "word",
    "meaning": "Apartment.",
    "introducedIn": 21,
    "examples": [
      {
        "es": "El departamento está en la Juárez.",
        "en": "The apartment is in La Juárez."
      },
      {
        "es": "Buscamos un departamento más cerca.",
        "en": "We’re looking for a closer apartment."
      },
      {
        "es": "Quise rentar este departamento.",
        "en": "I wanted to rent this apartment."
      }
    ]
  },
  {
    "id": "elevador",
    "label": "Elevador",
    "kind": "word",
    "meaning": "Elevator.",
    "introducedIn": 21,
    "examples": [
      {
        "es": "El edificio no tiene elevador.",
        "en": "The building doesn't have an elevator."
      },
      {
        "es": "El elevador está descompuesto.",
        "en": "The elevator is out of order."
      }
    ]
  },
  {
    "id": "renta",
    "label": "Renta",
    "kind": "word",
    "meaning": "Rent.",
    "introducedIn": 21,
    "examples": [
      {
        "es": "La renta incluye el agua.",
        "en": "The rent includes water."
      },
      {
        "es": "La renta subió este año.",
        "en": "The rent went up this year."
      }
    ]
  },
  {
    "id": "quise",
    "label": "Quise",
    "kind": "word",
    "meaning": "I wanted to, referring to a specific past occasion or period.",
    "note": "Quise is the preterite of querer. It looks at that wanting as a whole, whether it lasted a moment or longer. It can imply an attempt, but it does not guarantee one. Intenté is the precise verb for I tried.",
    "introducedIn": 21,
    "parentId": "quise-vs-queria",
    "relatedIds": [
      "queria",
      "intentar"
    ],
    "examples": [
      {
        "es": "Quise rentar este departamento.",
        "en": "I wanted to rent this apartment."
      },
      {
        "es": "Quiso apartarlo ayer.",
        "en": "He wanted to reserve it yesterday."
      },
      {
        "es": "Quise llamarte, pero no tenía tu número.",
        "en": "I wanted to call you, but I didn’t have your number."
      },
      {
        "es": "Quise salir, pero no pude.",
        "en": "I wanted to go out, but I couldn’t."
      },
      {
        "es": "Quise abrir la puerta, pero no pude.",
        "en": "I wanted to open the door, but I couldn’t."
      }
    ]
  },
  {
    "id": "no-quise",
    "label": "No quise",
    "kind": "phrase",
    "meaning": "I didn’t want to, often implying a decision not to do something.",
    "note": "The preterite presents that unwillingness as a whole, whether it lasted a moment or years. It does not always mean a hard refusal.",
    "introducedIn": 21,
    "parentId": "quise",
    "relatedIds": [
      "no-queria"
    ],
    "examples": [
      {
        "es": "No quise firmar el contrato.",
        "en": "I chose not to sign the contract."
      },
      {
        "es": "No quise molestarte.",
        "en": "I didn’t mean to bother you."
      },
      {
        "es": "No quise salir anoche.",
        "en": "I didn’t want to go out last night."
      },
      {
        "es": "Durante años, no quise hablar con él.",
        "en": "For years, I didn’t want to talk to him."
      },
      {
        "es": "No quise ir a la fiesta, así que me quedé en casa.",
        "en": "I chose not to go to the party, so I stayed home."
      }
    ]
  },
  {
    "id": "queria",
    "label": "Quería",
    "kind": "word",
    "meaning": "I wanted to, describing a past desire without emphasizing when it began or ended.",
    "note": "Quería is the imperfect of querer. You can act on that desire. The contrast with quise is preterite versus imperfect.",
    "introducedIn": 21,
    "parentId": "quise-vs-queria",
    "relatedIds": [
      "quise",
      "no-queria"
    ],
    "examples": [
      {
        "es": "Quería un lugar más grande.",
        "en": "I wanted a bigger place."
      },
      {
        "es": "Queríamos vivir cerca del metro.",
        "en": "We wanted to live near the metro."
      },
      {
        "es": "Quería vivir en México, así que me mudé.",
        "en": "I wanted to live in Mexico, so I moved."
      },
      {
        "es": "Quería salir, así que salí.",
        "en": "I wanted to go out, so I did."
      },
      {
        "es": "El público no se quería ir.",
        "en": "The crowd didn't want to leave."
      }
    ]
  },
  {
    "id": "no-queria",
    "label": "No quería",
    "kind": "phrase",
    "meaning": "I didn’t want to, describing how I felt at the time.",
    "note": "No quería describes how you felt then. No quise presents that unwillingness as a completed whole.",
    "introducedIn": 21,
    "parentId": "queria",
    "relatedIds": [
      "no-quise"
    ],
    "examples": [
      {
        "es": "No quería firmar el contrato.",
        "en": "I didn’t want to sign the contract."
      },
      {
        "es": "No quería pelear con el administrador.",
        "en": "I didn’t want to argue with the building manager."
      },
      {
        "es": "No quería ir a la fiesta, pero fui.",
        "en": "I didn’t want to go to the party, but I went."
      }
    ]
  },
  {
    "id": "decidir",
    "label": "Decidir + infinitive",
    "kind": "word",
    "meaning": "To decide. Follow it with a bare infinitive.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Decidí quedarme en México.",
        "en": "I decided to stay in Mexico."
      },
      {
        "es": "¿Ya decidiste vender?",
        "en": "Did you already decide to sell?"
      },
      {
        "es": "Decidimos crecer el equipo.",
        "en": "We decided to grow the team."
      },
      {
        "es": "Todavía no decido.",
        "en": "I still haven't decided."
      },
      {
        "es": "Luego decide de golpe.",
        "en": "Then he decides all at once."
      },
      {
        "es": "Dicho de otro modo, el precio no decide solo.",
        "en": "In other words, price doesn't decide alone."
      }
    ]
  },
  {
    "id": "intentar",
    "label": "Intentar + infinitive",
    "kind": "word",
    "meaning": "To try. Follow it with a bare infinitive, no a.",
    "introducedIn": 22,
    "relatedIds": [
      "quise"
    ],
    "examples": [
      {
        "es": "Intento mejorar mi español.",
        "en": "I’m trying to improve my Spanish."
      },
      {
        "es": "Intenté llamar dos veces.",
        "en": "I tried to call twice."
      },
      {
        "es": "Intento vender más boletos.",
        "en": "I'm trying to sell more tickets."
      },
      {
        "es": "Intento hablar mejor.",
        "en": "I'm trying to speak better."
      }
    ]
  },
  {
    "id": "dejar-de",
    "label": "Dejar de",
    "kind": "pattern",
    "meaning": "To stop doing something.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Dejé de tomar alcohol.",
        "en": "I stopped drinking alcohol."
      },
      {
        "es": "Dejamos de gastar en anuncios.",
        "en": "We stopped spending on ads."
      }
    ]
  },
  {
    "id": "pensar-en",
    "label": "Pensar en",
    "kind": "pattern",
    "meaning": "To think about doing something.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Estoy pensando en vender mi negocio.",
        "en": "I’m thinking about selling my business."
      },
      {
        "es": "¿En qué estás pensando?",
        "en": "What are you thinking about?"
      },
      {
        "es": "Estamos pensando en contratar.",
        "en": "We're thinking about hiring."
      }
    ]
  },
  {
    "id": "acabar-de",
    "label": "Acabar de",
    "kind": "pattern",
    "meaning": "To have just done something.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Acabo de terminar de trabajar.",
        "en": "I just finished working."
      },
      {
        "es": "Acaban de firmar el contrato.",
        "en": "They just signed the contract."
      },
      {
        "es": "Acabo de mandar el archivo.",
        "en": "I just sent the file."
      },
      {
        "es": "Acabo de colgar.",
        "en": "I just hung up."
      },
      {
        "es": "Acabo de terminar la junta.",
        "en": "I just finished the meeting."
      }
    ]
  },
  {
    "id": "vale-la-pena",
    "label": "Vale la pena",
    "kind": "phrase",
    "meaning": "It’s worth doing. Follow it with an infinitive.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Vale la pena intentarlo.",
        "en": "It’s worth trying."
      },
      {
        "es": "No vale la pena pelear.",
        "en": "It’s not worth fighting."
      },
      {
        "es": "Vale la pena quedarse.",
        "en": "It's worth staying."
      },
      {
        "es": "Vale la pena solo si mantenemos el control.",
        "en": "It's worth it only if we keep control."
      }
    ]
  },
  {
    "id": "tener-ganas",
    "label": "Tener ganas de",
    "kind": "pattern",
    "meaning": "To feel like doing something.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Tengo ganas de salir.",
        "en": "I feel like going out."
      },
      {
        "es": "No tengo ganas de cocinar.",
        "en": "I don’t feel like cooking."
      }
    ]
  },
  {
    "id": "resulta-que",
    "label": "Resulta que",
    "kind": "phrase",
    "meaning": "It turns out that.",
    "note": "Use resulta que when something turns out to be the case.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Resulta que tenemos mucho en común.",
        "en": "It turns out we have a lot in common."
      },
      {
        "es": "Resulta que ya lo sabían.",
        "en": "It turns out they already knew."
      }
    ]
  },
  {
    "id": "terminar-de",
    "label": "Terminar de + infinitive",
    "kind": "pattern",
    "meaning": "To finish doing something.",
    "note": "Terminar de + infinitive means to finish. Terminar + gerund means to end up.",
    "introducedIn": 22,
    "relatedIds": [
      "terminar-gerund"
    ],
    "examples": [
      {
        "es": "Acabo de terminar de trabajar.",
        "en": "I just finished working."
      },
      {
        "es": "Cuando termine de comer, te marco.",
        "en": "When I finish eating, I’ll call you."
      }
    ]
  },
  {
    "id": "empezar-a",
    "label": "Empezar a",
    "kind": "pattern",
    "meaning": "To start doing something.",
    "note": "Empezar takes a. Empecé, not empecí.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Empecé a hacer ejercicio otra vez.",
        "en": "I started exercising again."
      },
      {
        "es": "Empiezo a trabajar a las nueve.",
        "en": "I start working at nine."
      }
    ]
  },
  {
    "id": "costar",
    "label": "Costar trabajo",
    "kind": "phrase",
    "meaning": "To be hard for someone.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Me cuesta trabajo tomar decisiones.",
        "en": "I struggle with making decisions."
      },
      {
        "es": "Me cuesta trabajo levantarme temprano.",
        "en": "It’s hard for me to get up early."
      }
    ]
  },
  {
    "id": "preocuparse-por",
    "label": "Preocuparse por",
    "kind": "pattern",
    "meaning": "To worry about.",
    "introducedIn": 22,
    "examples": [
      {
        "es": "Decidí dejar de preocuparme por cosas que no puedo controlar.",
        "en": "I decided to stop worrying about things I can't control."
      },
      {
        "es": "No te preocupes por eso.",
        "en": "Don’t worry about that."
      },
      {
        "es": "Decidí dejar de preocuparme.",
        "en": "I decided to stop worrying."
      }
    ]
  },
  {
    "id": "object-pronouns",
    "label": "Object pronouns",
    "kind": "pattern",
    "meaning": "They stand in for the person or thing. Put them before a conjugated verb, or attach them to an infinitive.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "La llamo mañana.",
        "en": "I’ll call her tomorrow."
      },
      {
        "es": "Le escribí anoche.",
        "en": "I wrote to her/him last night."
      },
      {
        "es": "Quiero invitarla a salir.",
        "en": "I want to ask her out."
      },
      {
        "es": "La quiero invitar a cenar.",
        "en": "I want to invite her to dinner."
      },
      {
        "es": "Te llamo mañana.",
        "en": "I'll call you tomorrow."
      },
      {
        "es": "No la conozco bien.",
        "en": "I don't know her well."
      },
      {
        "es": "La quiero llamar.",
        "en": "I want to call her."
      },
      {
        "es": "¿Puedes abrirlo en tu computadora?",
        "en": "Can you open it on your computer?"
      }
    ]
  },
  {
    "id": "enterarse-de",
    "label": "Enterarse de que",
    "kind": "word",
    "meaning": "To find out about something.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "Acabo de enterarme de que está soltera.",
        "en": "I just found out that she’s single."
      },
      {
        "es": "¿Cómo te enteraste?",
        "en": "How did you find out?"
      },
      {
        "es": "Se enteraron ayer.",
        "en": "They found out yesterday."
      }
    ]
  },
  {
    "id": "caer-bien",
    "label": "Caer bien",
    "kind": "phrase",
    "meaning": "To like someone’s vibe.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "Me caes muy bien.",
        "en": "I really like you (as a person)."
      },
      {
        "es": "Tu hermana me cae muy bien.",
        "en": "I really like your sister."
      }
    ]
  },
  {
    "id": "terminar-con",
    "label": "Terminar con",
    "kind": "phrase",
    "meaning": "To break up with someone.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "Terminó con su novio.",
        "en": "She broke up with her boyfriend."
      },
      {
        "es": "Terminé con ella el mes pasado.",
        "en": "I broke up with her last month."
      },
      {
        "es": "¿Ya terminaron?",
        "en": "Did they already break up?"
      }
    ]
  },
  {
    "id": "darse-cuenta",
    "label": "Darse cuenta de que",
    "kind": "phrase",
    "meaning": "To realize that.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "Me di cuenta de que estaba perdiendo el tiempo.",
        "en": "I realized I was wasting my time."
      },
      {
        "es": "¿Te diste cuenta de que ya es tarde?",
        "en": "Did you realize it’s already late?"
      },
      {
        "es": "No me di cuenta a tiempo.",
        "en": "I didn't realize in time."
      },
      {
        "es": "Me di cuenta de que no había nadie.",
        "en": "I realized nobody was there."
      },
      {
        "es": "Me doy cuenta de que no es verdad.",
        "en": "I’m realizing it isn’t true."
      },
      {
        "es": "Se dio cuenta de que la cosa era buena.",
        "en": "She realized the thing was good."
      },
      {
        "es": "Me di cuenta de que no tenía sentido.",
        "en": "I realized it didn’t make sense."
      }
    ]
  },
  {
    "id": "nada-que-ver",
    "label": "Nada que ver",
    "kind": "phrase",
    "meaning": "Nothing to do with.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "No tiene nada que ver conmigo.",
        "en": "It has nothing to do with me."
      },
      {
        "es": "Eso no tiene nada que ver.",
        "en": "That has nothing to do with it."
      }
    ]
  },
  {
    "id": "extranar",
    "label": "Extrañar",
    "kind": "word",
    "meaning": "To miss someone.",
    "introducedIn": 23,
    "examples": [
      {
        "es": "Te extraño.",
        "en": "I miss you."
      },
      {
        "es": "Extraño a mi familia.",
        "en": "I miss my family."
      }
    ]
  },
  {
    "id": "double-object-pronouns",
    "label": "Me lo / te lo / se lo",
    "kind": "pattern",
    "meaning": "Indirect pronoun first, then direct.",
    "introducedIn": 23,
    "parentId": "object-pronouns",
    "examples": [
      {
        "es": "Me lo dijo Ana.",
        "en": "Ana told me."
      },
      {
        "es": "Se lo voy a contar mañana.",
        "en": "I’m going to tell him/her tomorrow."
      },
      {
        "es": "¿Quién te lo dijo?",
        "en": "Who told you?"
      },
      {
        "es": "Se lo dije a Ana.",
        "en": "I told Ana (about it)."
      },
      {
        "es": "No se los mezcles.",
        "en": "Don't mix them."
      },
      {
        "es": "En cuanto llegue, se lo digo.",
        "en": "As soon as I arrive, I’ll tell him."
      }
    ]
  },
  {
    "id": "ponerse",
    "label": "Ponerse",
    "kind": "word",
    "meaning": "A feeling that comes over you.",
    "note": "Ponerse is the change that comes over you in the moment, like getting nervous in a meeting.",
    "introducedIn": 24,
    "relatedIds": [
      "poner"
    ],
    "examples": [
      {
        "es": "Me puse nervioso.",
        "en": "I got nervous."
      },
      {
        "es": "Se puso contenta.",
        "en": "She got happy."
      },
      {
        "es": "Me pongo nervioso antes de hablar.",
        "en": "I get nervous before speaking."
      },
      {
        "es": "Te pusiste triste.",
        "en": "You got sad."
      },
      {
        "es": "Me puse rojo cuando habló.",
        "en": "I blushed when he spoke."
      },
      {
        "es": "Me puse triste.",
        "en": "I got sad."
      },
      {
        "es": "Ponte aquí, a mi lado.",
        "en": "Get over here, next to me."
      },
      {
        "es": "Se puso feliz.",
        "en": "She got happy."
      },
      {
        "es": "Nos pusimos felices.",
        "en": "We got happy."
      }
    ]
  },
  {
    "id": "enojarse",
    "label": "Enojarse",
    "kind": "word",
    "meaning": "To get angry. Use con or por to name the trigger.",
    "introducedIn": 24,
    "examples": [
      {
        "es": "Me enojé.",
        "en": "I got angry."
      },
      {
        "es": "Me enojé con el tráfico.",
        "en": "I got angry at the traffic."
      },
      {
        "es": "No te enojes conmigo.",
        "en": "Don't get mad at me."
      },
      {
        "es": "No estaba enojado.",
        "en": "I wasn't angry."
      }
    ]
  },
  {
    "id": "esperar-que",
    "label": "Esperar que",
    "kind": "pattern",
    "meaning": "To hope that. The next verb is subjunctive.",
    "introducedIn": 24,
    "examples": [
      {
        "es": "Espero que todo salga bien.",
        "en": "I hope everything goes well."
      },
      {
        "es": "Espero que te diviertas.",
        "en": "I hope you have a good time."
      }
    ]
  },
  {
    "id": "me-da-gusto-que",
    "label": "Me da gusto que",
    "kind": "pattern",
    "meaning": "I’m glad that. The next verb is subjunctive.",
    "introducedIn": 24,
    "examples": [
      {
        "es": "Me da gusto que estés aquí.",
        "en": "I’m glad you’re here."
      },
      {
        "es": "Me alegra que hayas venido.",
        "en": "I’m glad you came."
      }
    ]
  },
  {
    "id": "sentir-temer-que",
    "label": "Sentir / temer que",
    "kind": "pattern",
    "meaning": "Sorry that / afraid that. The next verb is subjunctive.",
    "introducedIn": 24,
    "examples": [
      {
        "es": "Siento que no puedas venir.",
        "en": "I’m sorry you can’t come."
      },
      {
        "es": "Temo que llegue tarde.",
        "en": "I’m afraid he’ll arrive late."
      }
    ]
  },
  {
    "id": "desear",
    "label": "Desear",
    "kind": "word",
    "meaning": "To wish someone something.",
    "introducedIn": 24,
    "examples": [
      {
        "es": "Te deseo lo mejor.",
        "en": "I wish you the best."
      },
      {
        "es": "Les deseo un buen viaje.",
        "en": "I wish them a good trip."
      }
    ]
  },
  {
    "id": "preterite",
    "label": "Preterite",
    "kind": "pattern",
    "meaning": "One completed event.",
    "note": "Use the preterite when the action starts and ends in the story: last night, at eleven, yesterday.",
    "introducedIn": 19,
    "examples": [
      {
        "es": "Apenas dormí anoche.",
        "en": "I barely slept last night."
      },
      {
        "es": "Llegué a las once.",
        "en": "I arrived at eleven."
      },
      {
        "es": "Ayer terminé tarde.",
        "en": "I finished late yesterday."
      },
      {
        "es": "Un día se fue la luz.",
        "en": "One day the power went out."
      },
      {
        "es": "Esa noche no dormí.",
        "en": "That night I didn’t sleep."
      },
      {
        "es": "En medio de la reunión, conté la historia.",
        "en": "In the middle of the meeting, I told the story."
      },
      {
        "es": "No dormí nada el martes.",
        "en": "I didn't sleep at all on Tuesday."
      },
      {
        "es": "Ese día perdí el camión.",
        "en": "That day I missed the bus."
      }
    ]
  },
  {
    "id": "imperfect",
    "label": "Imperfect",
    "kind": "pattern",
    "meaning": "Background, a scene, or a habit.",
    "note": "The imperfect paints what was already true: a habit, a scene, or knowledge that was already there.",
    "introducedIn": 19,
    "examples": [
      {
        "es": "No sabía que venías.",
        "en": "I didn’t know you were coming."
      },
      {
        "es": "Antes dormía tarde.",
        "en": "I used to go to bed late."
      },
      {
        "es": "De niño jugaba en la calle.",
        "en": "As a kid I used to play in the street."
      },
      {
        "es": "De niño vivíamos en un departamento chico.",
        "en": "As a kid we lived in a small apartment."
      },
      {
        "es": "Mi mamá cocinaba mientras yo hacía la tarea.",
        "en": "My mom would cook while I did homework."
      },
      {
        "es": "Para entonces ya se reían.",
        "en": "By then they were already laughing."
      },
      {
        "es": "Cuando vivía en Estados Unidos, trabajaba de noche.",
        "en": "When I lived in the United States, I worked nights."
      },
      {
        "es": "Trabajábamos juntos en ese entonces.",
        "en": "We used to work together back then."
      },
      {
        "es": "Cuando vivíamos allá, salíamos mucho.",
        "en": "When we lived there, we went out a lot."
      },
      {
        "es": "Antes jugaba en la calle.",
        "en": "I used to play in the street."
      },
      {
        "es": "Cuando era niño, leía mucho.",
        "en": "When I was a kid, I used to read a lot."
      }
    ]
  },
  {
    "id": "supe-vs-sabia",
    "label": "Supe vs. sabía",
    "kind": "contrast",
    "meaning": "Already knew vs. found out.",
    "note": "Sabía is knowledge you already had. Supe is the moment the news arrived.",
    "introducedIn": 19,
    "examples": [
      {
        "es": "No sabía que ibas a pasar.",
        "en": "I didn’t know you were going to come by."
      },
      {
        "es": "Supe que ibas a pasar ayer.",
        "en": "I found out yesterday that you were going to come by."
      },
      {
        "es": "No sabía que venías.",
        "en": "I didn't know you were coming."
      },
      {
        "es": "¿Sabías que vivía ahí?",
        "en": "Did you know he/she lived there?"
      },
      {
        "es": "Supe la noticia ayer.",
        "en": "I found out the news yesterday."
      },
      {
        "es": "Lo supe por Ana.",
        "en": "I found out through Ana."
      },
      {
        "es": "Cuando supe, ya era tarde.",
        "en": "When I found out, it was already late."
      },
      {
        "es": "Sabía la dirección, pero no la recordé.",
        "en": "I knew the address, but I didn't remember it."
      },
      {
        "es": "No sabía que estabas aquí.",
        "en": "I didn't know you were here."
      },
      {
        "es": "Supe que estabas aquí ayer.",
        "en": "I found out you were here yesterday."
      },
      {
        "es": "Supe la hora ayer.",
        "en": "I found out the time yesterday."
      }
    ]
  },
  {
    "id": "apenas",
    "label": "Apenas",
    "kind": "word",
    "meaning": "Barely / just.",
    "introducedIn": 19,
    "examples": [
      {
        "es": "Apenas dormí anoche.",
        "en": "I barely slept last night."
      },
      {
        "es": "Apenas la conozco.",
        "en": "I barely know her."
      }
    ]
  },
  {
    "id": "supe",
    "label": "Supe",
    "kind": "word",
    "meaning": "The moment you found out.",
    "note": "Supe is the click of finding out. Sabía is knowledge you already had before that moment.",
    "introducedIn": 19,
    "parentId": "supe-vs-sabia",
    "examples": [
      {
        "es": "Supe la noticia ayer.",
        "en": "I found out the news yesterday."
      },
      {
        "es": "Cuando supe, ya era tarde.",
        "en": "When I found out, it was already late."
      },
      {
        "es": "Así supe la verdad.",
        "en": "That’s how I found out the truth."
      },
      {
        "es": "¿Cómo supo eso?",
        "en": "How did he find that out?"
      }
    ]
  },
  {
    "id": "sabia",
    "label": "Sabía",
    "kind": "word",
    "meaning": "Knowledge you already had.",
    "introducedIn": 19,
    "parentId": "supe-vs-sabia",
    "examples": [
      {
        "es": "Sabía la dirección, pero no la recordé.",
        "en": "I knew the address, but I didn’t remember it."
      },
      {
        "es": "Ya sabía que ibas a llegar tarde.",
        "en": "I already knew you were going to arrive late."
      }
    ]
  },
  {
    "id": "decidir-vale-la-pena",
    "label": "Decidir / vale la pena",
    "kind": "contrast",
    "meaning": "A decision, or something worth doing. Both take an infinitive.",
    "introducedIn": 25,
    "examples": [
      {
        "es": "Decidí quedarme.",
        "en": "I decided to stay."
      },
      {
        "es": "Vale la pena intentarlo.",
        "en": "It’s worth trying."
      }
    ]
  },
  {
    "id": "salir",
    "label": "Salir",
    "kind": "word",
    "meaning": "How something turned out.",
    "introducedIn": 26,
    "examples": [
      {
        "es": "El viaje salió mejor de lo que esperaba.",
        "en": "The trip turned out better than I expected."
      },
      {
        "es": "El hotel salió caro.",
        "en": "The hotel turned out expensive."
      },
      {
        "es": "Al final todo salió bien.",
        "en": "In the end everything turned out well."
      },
      {
        "es": "El evento salió bien.",
        "en": "The event turned out well."
      },
      {
        "es": "Salió mejor sin plan.",
        "en": "It turned out better without a plan."
      }
    ]
  },
  {
    "id": "pasarla",
    "label": "Pasarla",
    "kind": "phrase",
    "meaning": "To have a good or bad time.",
    "introducedIn": 26,
    "examples": [
      {
        "es": "La pasamos muy bien.",
        "en": "We had a great time."
      },
      {
        "es": "La pasé increíble en Oaxaca.",
        "en": "I had an amazing time in Oaxaca."
      },
      {
        "es": "La pasamos bien.",
        "en": "We had a good time."
      },
      {
        "es": "La pasamos increíble.",
        "en": "We had an amazing time."
      }
    ]
  },
  {
    "id": "future-in-the-past",
    "label": "Future in the past",
    "kind": "pattern",
    "meaning": "A past expectation. Use iba a, not vaya a.",
    "introducedIn": 26,
    "examples": [
      {
        "es": "Pensé que iba a ser más difícil.",
        "en": "I thought it was going to be harder."
      },
      {
        "es": "Pensábamos que iba a llover.",
        "en": "We thought it was going to rain."
      },
      {
        "es": "Pensé que iba a llover.",
        "en": "I thought it was going to rain."
      },
      {
        "es": "Pensé que iba a ser más fácil.",
        "en": "I thought it was going to be easier."
      }
    ]
  },
  {
    "id": "perder",
    "label": "Perder",
    "kind": "word",
    "meaning": "To miss a bus or flight.",
    "introducedIn": 26,
    "examples": [
      {
        "es": "Perdimos el camión.",
        "en": "We missed the bus."
      },
      {
        "es": "Perdí el vuelo.",
        "en": "I missed the flight."
      },
      {
        "es": "Perdemos el camión.",
        "en": "We're missing the bus."
      }
    ]
  },
  {
    "id": "mejor-de-lo-que-esperaba",
    "label": "Mejor de lo que esperaba",
    "kind": "phrase",
    "meaning": "Better than I expected.",
    "introducedIn": 26,
    "examples": [
      {
        "es": "Todo salió mejor de lo que esperaba.",
        "en": "Everything turned out better than I expected."
      },
      {
        "es": "La comida estuvo mejor de lo que esperaba.",
        "en": "The food was better than I expected."
      },
      {
        "es": "El viaje salió mejor de lo que esperaba.",
        "en": "The trip turned out better than I expected."
      }
    ]
  },
  {
    "id": "conocer-a",
    "label": "Conocer a",
    "kind": "pattern",
    "meaning": "To meet someone.",
    "note": "Use a before a person you meet.",
    "introducedIn": 26,
    "examples": [
      {
        "es": "Conocimos a unos amigos.",
        "en": "We met some friends."
      },
      {
        "es": "Quiero conocer a tu mamá.",
        "en": "I want to meet your mom."
      }
    ]
  },
  {
    "id": "affirmative-commands",
    "label": "Affirmative commands",
    "kind": "pattern",
    "meaning": "Attach the pronoun to the command.",
    "introducedIn": 27,
    "examples": [
      {
        "es": "Tráeme otra agua.",
        "en": "Bring me another water."
      },
      {
        "es": "Dile con calma.",
        "en": "Tell him calmly."
      },
      {
        "es": "Pídele la cuenta.",
        "en": "Ask him for the check."
      },
      {
        "es": "Tráeme la carta.",
        "en": "Bring me the menu."
      },
      {
        "es": "Tráeme la cuenta.",
        "en": "Bring me the check."
      }
    ]
  },
  {
    "id": "negative-commands",
    "label": "Negative commands",
    "kind": "pattern",
    "meaning": "Put the pronoun before the verb.",
    "introducedIn": 27,
    "examples": [
      {
        "es": "No me traigas postre.",
        "en": "Don’t bring me dessert."
      },
      {
        "es": "No le hables así.",
        "en": "Don’t talk to him like that."
      }
    ]
  },
  {
    "id": "pidele-que",
    "label": "Pídele que",
    "kind": "pattern",
    "meaning": "Ask someone to do something. The next verb is subjunctive.",
    "introducedIn": 27,
    "examples": [
      {
        "es": "Pídele al mesero que lo quite.",
        "en": "Ask the waiter to take it off."
      },
      {
        "es": "Diles que esperen.",
        "en": "Tell them to wait."
      }
    ]
  },
  {
    "id": "polite-request",
    "label": "Polite request",
    "kind": "pattern",
    "meaning": "A present-tense request that stays polite.",
    "introducedIn": 27,
    "examples": [
      {
        "es": "¿Me traes la cuenta, por favor?",
        "en": "Can you bring me the check, please?"
      },
      {
        "es": "¿Me pasa el menú, por favor?",
        "en": "Can you pass me the menu, please?"
      }
    ]
  },
  {
    "id": "sin-chile",
    "label": "Sin chile",
    "kind": "phrase",
    "meaning": "Without chili.",
    "introducedIn": 27,
    "examples": [
      {
        "es": "Quiero la carne sin chile.",
        "en": "I want the meat without chili."
      },
      {
        "es": "Los tacos, sin chile, por favor.",
        "en": "The tacos, without chili, please."
      }
    ]
  },
  {
    "id": "doler",
    "label": "Doler",
    "kind": "word",
    "meaning": "The body part is the subject. Singular duele, plural duelen.",
    "introducedIn": 28,
    "examples": [
      {
        "es": "Me duele la garganta.",
        "en": "My throat hurts."
      },
      {
        "es": "Me duelen los pies.",
        "en": "My feet hurt."
      },
      {
        "es": "Le duele la espalda.",
        "en": "His/Her back hurts."
      },
      {
        "es": "Me duele la cabeza.",
        "en": "My head hurts."
      }
    ]
  },
  {
    "id": "tener-fiebre-tos",
    "label": "Tener fiebre / tos",
    "kind": "phrase",
    "meaning": "To have a fever or a cough.",
    "introducedIn": 28,
    "examples": [
      {
        "es": "Tengo un poco de fiebre.",
        "en": "I have a slight fever."
      },
      {
        "es": "Tengo tos desde ayer.",
        "en": "I’ve had a cough since yesterday."
      },
      {
        "es": "¿Me puede recetar algo para la tos?",
        "en": "Can you prescribe something for the cough?"
      }
    ]
  },
  {
    "id": "querer-que",
    "label": "Querer que",
    "kind": "pattern",
    "meaning": "What you want someone else to do. The next verb is subjunctive.",
    "introducedIn": 28,
    "examples": [
      {
        "es": "Quiero que el doctor me revise.",
        "en": "I want the doctor to check me."
      },
      {
        "es": "Quiero que me revises.",
        "en": "I want you to check me."
      },
      {
        "es": "Quiero que lo cambien.",
        "en": "I want them to change it."
      },
      {
        "es": "Quiero que me llamen.",
        "en": "I want them to call me."
      }
    ]
  },
  {
    "id": "nada-grave",
    "label": "No es nada grave",
    "kind": "phrase",
    "meaning": "It's nothing serious.",
    "introducedIn": 28,
    "examples": [
      {
        "es": "No es nada grave.",
        "en": "It's nothing serious."
      },
      {
        "es": "No te preocupes, no es nada grave.",
        "en": "Don’t worry, it’s nothing serious."
      }
    ]
  },
  {
    "id": "seguir",
    "label": "Seguir + gerund",
    "kind": "word",
    "meaning": "Still doing something. Follow it with a gerund.",
    "introducedIn": 29,
    "examples": [
      {
        "es": "Sigo trabajando.",
        "en": "I’m still working."
      },
      {
        "es": "Siguen hablando del proyecto.",
        "en": "They’re still talking about the project."
      },
      {
        "es": "Seguimos en la junta.",
        "en": "We're still in the meeting."
      },
      {
        "es": "Sigo en una llamada.",
        "en": "I'm still on a call."
      },
      {
        "es": "Esto no puede seguir así.",
        "en": "This can't go on like this."
      }
    ]
  },
  {
    "id": "tardar-en",
    "label": "Tardar en",
    "kind": "pattern",
    "meaning": "To take a while to do something.",
    "introducedIn": 29,
    "examples": [
      {
        "es": "Tardo en contestar.",
        "en": "I take a while to answer."
      },
      {
        "es": "Tardé en mandar el correo.",
        "en": "I took a while to send the email."
      }
    ]
  },
  {
    "id": "estar-en-llamadas",
    "label": "Estar en llamadas",
    "kind": "phrase",
    "meaning": "To be on calls.",
    "introducedIn": 29,
    "examples": [
      {
        "es": "Estoy en llamadas.",
        "en": "I'm on calls."
      },
      {
        "es": "Ahorita estoy en llamadas.",
        "en": "I’m on calls right now."
      }
    ]
  },
  {
    "id": "desde-casa",
    "label": "Desde casa",
    "kind": "phrase",
    "meaning": "From home.",
    "introducedIn": 29,
    "examples": [
      {
        "es": "Trabajo desde casa esta semana.",
        "en": "I'm working from home this week."
      },
      {
        "es": "Hoy trabajo desde casa.",
        "en": "Today I’m working from home."
      }
    ]
  },
  {
    "id": "tener-que",
    "label": "Tener que",
    "kind": "pattern",
    "meaning": "A personal must.",
    "introducedIn": 30,
    "examples": [
      {
        "es": "Tengo que renovar mi residencia.",
        "en": "I have to renew my residency."
      },
      {
        "es": "Tienes que llegar temprano.",
        "en": "You have to arrive early."
      },
      {
        "es": "Tengo que pasar al doctor.",
        "en": "I have to stop by the doctor."
      },
      {
        "es": "Tenemos que sacar la cita.",
        "en": "We have to book the appointment."
      }
    ]
  },
  {
    "id": "hay-que",
    "label": "Hay que",
    "kind": "pattern",
    "meaning": "An impersonal you-have-to.",
    "note": "Hay que is the everyday form. Haber que is the infinitive wording of the same obligation.",
    "introducedIn": 2,
    "examples": [
      {
        "es": "Hay que ir al banco.",
        "en": "You have to go to the bank."
      },
      {
        "es": "Hay que tener las llaves.",
        "en": "You have to have the keys."
      },
      {
        "es": "Hay que llevar el pasaporte.",
        "en": "You have to bring your passport."
      },
      {
        "es": "Hay que pagar en el banco.",
        "en": "You have to pay at the bank."
      },
      {
        "es": "Hay que tener cuidado.",
        "en": "You have to be careful."
      },
      {
        "es": "Hay que ir de noche.",
        "en": "You have to go at night."
      }
    ]
  },
  {
    "id": "deber",
    "label": "Deber",
    "kind": "word",
    "meaning": "Must or should.",
    "introducedIn": 30,
    "examples": [
      {
        "es": "Debo sacar la cita en línea.",
        "en": "I must book the appointment online."
      },
      {
        "es": "Debo llevar copias.",
        "en": "I must bring copies."
      }
    ]
  },
  {
    "id": "necesitar",
    "label": "Necesitar",
    "kind": "word",
    "meaning": "A concrete need.",
    "introducedIn": 30,
    "examples": [
      {
        "es": "Necesito un comprobante de domicilio.",
        "en": "I need a proof of address."
      },
      {
        "es": "Necesito hablar contigo.",
        "en": "I need to talk to you."
      },
      {
        "es": "Necesito una solución hoy.",
        "en": "I need a solution today."
      }
    ]
  },
  {
    "id": "cita",
    "label": "Cita",
    "kind": "word",
    "meaning": "Appointment.",
    "introducedIn": 30,
    "examples": [
      {
        "es": "Sin la cita no me atienden.",
        "en": "They won't see me without an appointment."
      },
      {
        "es": "Tengo cita con el dentista.",
        "en": "I have a dentist appointment."
      },
      {
        "es": "Nos pusimos nerviosos antes de la cita.",
        "en": "We got nervous before the date."
      },
      {
        "es": "La cita es antes del viernes.",
        "en": "The appointment is before Friday."
      }
    ]
  },
  {
    "id": "aunque",
    "label": "Aunque",
    "kind": "word",
    "meaning": "Even if, or even though.",
    "note": "The mood tells the listener whether the situation is hypothetical or already true.",
    "introducedIn": 31,
    "examples": [
      {
        "es": "Aunque esté cansado, voy.",
        "en": "Even if I’m tired, I’m going."
      },
      {
        "es": "Aunque estoy cansado, voy.",
        "en": "Even though I’m tired, I’m going."
      },
      {
        "es": "Aunque pierda dinero, vale la pena.",
        "en": "Even if I lose money, it's worth it."
      },
      {
        "es": "Aunque no quiero retirarme.",
        "en": "Even though I don't want to retire."
      }
    ]
  },
  {
    "id": "por-si",
    "label": "Por si",
    "kind": "phrase",
    "meaning": "In case. The next verb is indicative.",
    "note": "Por si lo piden is a backup plan for something that might happen.",
    "introducedIn": 31,
    "examples": [
      {
        "es": "Traigo el contrato por si lo piden.",
        "en": "I’m bringing the contract in case they ask for it."
      },
      {
        "es": "Voy por si acaso.",
        "en": "I’m going just in case."
      },
      {
        "es": "Traigo un suéter por si refresca.",
        "en": "I’m bringing a sweater in case it cools off."
      },
      {
        "es": "Traigo efectivo por si no aceptan tarjetas.",
        "en": "I’m bringing cash in case they don’t accept cards."
      },
      {
        "es": "Llevo una chamarra por si llueve.",
        "en": "I'm bringing a jacket in case it rains."
      },
      {
        "es": "Por si acaso, salgo temprano.",
        "en": "Just in case, I'm leaving early."
      }
    ]
  },
  {
    "id": "para-que",
    "label": "Para que",
    "kind": "phrase",
    "meaning": "So that. The next verb is subjunctive.",
    "note": "Para que names the purpose of the first action, and the next verb stays in the subjunctive.",
    "introducedIn": 31,
    "examples": [
      {
        "es": "Lo explico para que todos lo entiendan.",
        "en": "I explain it so that everyone understands it."
      },
      {
        "es": "Hablo claro para que me entiendas.",
        "en": "I speak clearly so that you understand me."
      },
      {
        "es": "Lo explico para que me entiendas.",
        "en": "I explain it so that you understand me."
      }
    ]
  },
  {
    "id": "rendirse",
    "label": "Rendirse",
    "kind": "word",
    "meaning": "To give up.",
    "introducedIn": 31,
    "examples": [
      {
        "es": "No te rindas.",
        "en": "Don't give up."
      },
      {
        "es": "No voy a rendirme.",
        "en": "I'm not going to give up."
      },
      {
        "es": "Aunque fracase, no voy a rendirme.",
        "en": "Even if I fail, I'm not going to give up."
      }
    ]
  },
  {
    "id": "aunque-subjunctive",
    "label": "Aunque + subjunctive",
    "kind": "pattern",
    "meaning": "Even if. The situation is hypothetical or set aside.",
    "note": "Aunque esté cansado treats tiredness as a possibility you are willing to ignore.",
    "introducedIn": 31,
    "parentId": "aunque",
    "examples": [
      {
        "es": "Aunque fracase, no voy a rendirme.",
        "en": "Even if I fail, I’m not going to give up."
      },
      {
        "es": "Aunque esté cansado, voy.",
        "en": "Even if I’m tired, I’m going."
      }
    ]
  },
  {
    "id": "aunque-indicative",
    "label": "Aunque + indicative",
    "kind": "pattern",
    "meaning": "Even though. The situation is a fact.",
    "note": "Aunque estoy cansado says you are tired right now, and you are still going.",
    "introducedIn": 31,
    "parentId": "aunque",
    "examples": [
      {
        "es": "Aunque estoy cansado, voy.",
        "en": "Even though I’m tired, I’m going."
      },
      {
        "es": "Aunque está lloviendo, salimos.",
        "en": "Even though it’s raining, we’re going out."
      }
    ]
  },
  {
    "id": "en-caso-de-que",
    "label": "En caso de que",
    "kind": "phrase",
    "meaning": "In case / if. The next verb is subjunctive.",
    "note": "This is the more formal cousin of por si. The next verb stays in the subjunctive.",
    "introducedIn": 33,
    "examples": [
      {
        "es": "En caso de que cierren, nos metemos al bar.",
        "en": "If they close, we’ll go into the bar."
      },
      {
        "es": "En caso de que llegues tarde, te guardo un lugar.",
        "en": "In case you arrive late, I’ll save you a seat."
      }
    ]
  },
  {
    "id": "quedar",
    "label": "Quedar",
    "kind": "word",
    "meaning": "To arrange to meet.",
    "introducedIn": 33,
    "examples": [
      {
        "es": "Quedamos a las ocho.",
        "en": "We’re meeting at eight."
      },
      {
        "es": "¿Quedamos mañana en el café?",
        "en": "Shall we meet tomorrow at the café?"
      }
    ]
  },
  {
    "id": "llevarse-bien",
    "label": "Llevarse bien",
    "kind": "phrase",
    "meaning": "To get along.",
    "introducedIn": 33,
    "examples": [
      {
        "es": "Nos llevamos muy bien.",
        "en": "We get along very well."
      },
      {
        "es": "Me llevo bien con mis vecinos.",
        "en": "I get along with my neighbors."
      }
    ]
  },
  {
    "id": "accidental-se",
    "label": "Accidental se",
    "kind": "pattern",
    "meaning": "The thing is the subject. You are not the grammatical subject.",
    "note": "This construction says the mishap happened to you. Se me olvidaron las llaves puts the keys in charge of the verb.",
    "introducedIn": 34,
    "examples": [
      {
        "es": "Se me olvidaron las llaves.",
        "en": "I forgot my keys."
      },
      {
        "es": "Se me cayó el celular.",
        "en": "I dropped my phone."
      },
      {
        "es": "Se me perdió la cartera.",
        "en": "I lost my wallet."
      },
      {
        "es": "No fue a propósito.",
        "en": "It wasn't on purpose."
      },
      {
        "es": "Se me cayeron los vasos.",
        "en": "I dropped the glasses."
      },
      {
        "es": "Se me acabó la batería.",
        "en": "My battery died on me."
      }
    ]
  },
  {
    "id": "se-me-olvido",
    "label": "Se me olvidó / olvidaron",
    "kind": "phrase",
    "meaning": "Match the verb to the thing: singular olvidó, plural olvidaron.",
    "introducedIn": 34,
    "parentId": "accidental-se",
    "examples": [
      {
        "es": "Se me olvidó tu nombre.",
        "en": "I forgot your name."
      },
      {
        "es": "Se me olvidaron las llaves.",
        "en": "I forgot my keys."
      }
    ]
  },
  {
    "id": "se-me-hizo-tarde",
    "label": "Se me hizo tarde",
    "kind": "phrase",
    "meaning": "I ended up running late.",
    "introducedIn": 34,
    "parentId": "accidental-se",
    "examples": [
      {
        "es": "Se me hizo tarde.",
        "en": "I ended up running late."
      },
      {
        "es": "Perdón, se me hizo tarde.",
        "en": "Sorry, I ended up running late."
      }
    ]
  },
  {
    "id": "no-se-me-ocurrio",
    "label": "No se me ocurrió",
    "kind": "phrase",
    "meaning": "It didn’t occur to me.",
    "introducedIn": 34,
    "parentId": "accidental-se",
    "examples": [
      {
        "es": "No se me ocurrió revisar.",
        "en": "It didn’t occur to me to check."
      },
      {
        "es": "No se me ocurrió preguntar.",
        "en": "It didn’t occur to me to ask."
      }
    ]
  },
  {
    "id": "volverse",
    "label": "Volverse",
    "kind": "word",
    "meaning": "A change in character. The participle is vuelto.",
    "note": "Volverse is a slower change in how someone is, not a one-meeting mood.",
    "introducedIn": 35,
    "relatedIds": [
      "hacerse",
      "convertirse-en"
    ],
    "examples": [
      {
        "es": "Con el tiempo, me he vuelto más paciente.",
        "en": "Over time, I’ve become more patient."
      },
      {
        "es": "Mi empresa se está volviendo más rentable.",
        "en": "My company is becoming more profitable."
      }
    ]
  },
  {
    "id": "hacerse",
    "label": "Hacerse",
    "kind": "word",
    "meaning": "A change in status or identity.",
    "note": "Hacerse is becoming something you were not: rich, famous, viral.",
    "introducedIn": 35,
    "relatedIds": [
      "volverse",
      "convertirse-en"
    ],
    "examples": [
      {
        "es": "Se hizo rico.",
        "en": "He became rich."
      },
      {
        "es": "Su video se hizo viral.",
        "en": "Her video went viral."
      },
      {
        "es": "Se hizo famosa.",
        "en": "She became famous."
      }
    ]
  },
  {
    "id": "convertirse-en",
    "label": "Convertirse en",
    "kind": "pattern",
    "meaning": "A transformation into something else.",
    "note": "Convertirse en is the thing turning into a different thing, like a hobby becoming a business.",
    "introducedIn": 35,
    "relatedIds": [
      "hacerse",
      "volverse"
    ],
    "examples": [
      {
        "es": "Mi hobby se convirtió en un negocio.",
        "en": "My hobby became a business."
      },
      {
        "es": "Se convirtió en un negocio.",
        "en": "It became a business."
      },
      {
        "es": "Se convirtió en mi mejor amiga.",
        "en": "She became my best friend."
      }
    ]
  },
  {
    "id": "creo-que",
    "label": "Creo que",
    "kind": "pattern",
    "meaning": "I think that. Certainty takes the indicative.",
    "note": "If you are presenting the idea as your belief, keep the next verb in the indicative.",
    "introducedIn": 36,
    "relatedIds": [
      "no-creo-que",
      "es-verdad-que"
    ],
    "examples": [
      {
        "es": "Creo que va a funcionar.",
        "en": "I think it’s going to work."
      },
      {
        "es": "Es verdad que está cara.",
        "en": "It’s true that it’s expensive."
      },
      {
        "es": "Creo que tienes razón.",
        "en": "I think you're right."
      }
    ]
  },
  {
    "id": "no-creo-que",
    "label": "No creo que",
    "kind": "pattern",
    "meaning": "I don’t think that. Doubt takes the subjunctive.",
    "note": "Negating the belief flips the next verb into the subjunctive.",
    "introducedIn": 36,
    "relatedIds": [
      "creo-que"
    ],
    "examples": [
      {
        "es": "No creo que alcance el tiempo.",
        "en": "I don’t think there’ll be enough time."
      },
      {
        "es": "No creo que lleguen a tiempo.",
        "en": "I don’t think they’ll arrive on time."
      },
      {
        "es": "No creo que llueva.",
        "en": "I don't think it'll rain."
      },
      {
        "es": "No creo que alcance.",
        "en": "I don't think it'll be enough."
      }
    ]
  },
  {
    "id": "dudar-que",
    "label": "Dudar que",
    "kind": "pattern",
    "meaning": "To doubt that. The next verb is subjunctive.",
    "introducedIn": 36,
    "examples": [
      {
        "es": "Dudo que encontremos otro lugar.",
        "en": "I doubt we’ll find another place."
      },
      {
        "es": "No es cierto que sea fácil.",
        "en": "It’s not true that it’s easy."
      },
      {
        "es": "Dudo que lleguen a tiempo.",
        "en": "I doubt they'll arrive on time."
      }
    ]
  },
  {
    "id": "es-verdad-que",
    "label": "Es verdad que",
    "kind": "pattern",
    "meaning": "It's true that.",
    "note": "Es verdad que states a fact, so the next verb stays in the indicative. No creo que flips it to the subjunctive.",
    "introducedIn": 36,
    "relatedIds": [
      "creo-que",
      "no-creo-que"
    ],
    "examples": [
      {
        "es": "Es verdad que está cara.",
        "en": "It's true that it's expensive."
      },
      {
        "es": "Es verdad que ya se fue.",
        "en": "It’s true that he already left."
      }
    ]
  },
  {
    "id": "terminar-gerund",
    "label": "Terminar + gerund",
    "kind": "pattern",
    "meaning": "How that stretch of time ended up.",
    "note": "Terminar + gerund is how the stretch ended. Terminar de + infinitive means you finished the action.",
    "introducedIn": 37,
    "relatedIds": [
      "terminar-de"
    ],
    "examples": [
      {
        "es": "Terminamos platicando a oscuras.",
        "en": "We ended up talking in the dark."
      },
      {
        "es": "Terminé trabajando hasta tarde.",
        "en": "I ended up working late."
      },
      {
        "es": "Terminamos quedándonos en casa.",
        "en": "We ended up staying home."
      }
    ]
  },
  {
    "id": "irse-la-luz",
    "label": "Se fue la luz",
    "kind": "phrase",
    "meaning": "The power went out.",
    "introducedIn": 37,
    "examples": [
      {
        "es": "Un día se fue la luz.",
        "en": "One day the power went out."
      },
      {
        "es": "Se nos fue la luz.",
        "en": "The power went out on us."
      }
    ]
  },
  {
    "id": "present-perfect",
    "label": "He + participle",
    "kind": "pattern",
    "meaning": "Experience or a state up to now.",
    "introducedIn": 38,
    "examples": [
      {
        "es": "He vivido aquí tres meses.",
        "en": "I’ve lived here for three months."
      },
      {
        "es": "¿Has visto la lista?",
        "en": "Have you seen the list?"
      },
      {
        "es": "Todavía no he comido.",
        "en": "I still haven’t eaten."
      },
      {
        "es": "Con el tiempo, me he vuelto más paciente.",
        "en": "Over time, I've become more patient."
      },
      {
        "es": "He estado en Oaxaca.",
        "en": "I've been to Oaxaca."
      }
    ]
  },
  {
    "id": "past-perfect",
    "label": "Había + participle",
    "kind": "pattern",
    "meaning": "The earlier past, before another past moment.",
    "introducedIn": 38,
    "examples": [
      {
        "es": "Nunca había organizado un evento tan grande.",
        "en": "I had never organized such a big event."
      },
      {
        "es": "Cuando llegué, ya había empezado.",
        "en": "When I arrived, it had already started."
      },
      {
        "es": "Ya se habían ido.",
        "en": "They had already left."
      },
      {
        "es": "Había dicho que no iba a hablar.",
        "en": "I had said I wasn’t going to speak."
      },
      {
        "es": "Ya lo habían apartado.",
        "en": "Someone had already reserved it."
      },
      {
        "es": "Ya habían vendido la mitad.",
        "en": "They had already sold half."
      },
      {
        "es": "No había venido antes.",
        "en": "I hadn't come before."
      },
      {
        "es": "Había prometido llegar temprano.",
        "en": "I had promised to arrive early."
      },
      {
        "es": "Cuando hablé, ya se habían sentado.",
        "en": "When I spoke, they had already sat down."
      }
    ]
  },
  {
    "id": "llevar-gerund",
    "label": "Llevar + gerund",
    "kind": "pattern",
    "meaning": "To have been doing something for a length of time.",
    "introducedIn": 38,
    "examples": [
      {
        "es": "Llevo tres meses viviendo aquí.",
        "en": "I've been living here for three months."
      },
      {
        "es": "Llevo dos años estudiando español.",
        "en": "I’ve been studying Spanish for two years."
      }
    ]
  },
  {
    "id": "future",
    "label": "Voy a / future",
    "kind": "pattern",
    "meaning": "A plan.",
    "introducedIn": 39,
    "examples": [
      {
        "es": "El año que viene voy a abrir otra fecha.",
        "en": "Next year I’m going to set another date."
      },
      {
        "es": "Mañana voy a llamar al médico.",
        "en": "Tomorrow I’m going to call the doctor."
      }
    ]
  },
  {
    "id": "conditional",
    "label": "Conditional",
    "kind": "pattern",
    "meaning": "What would happen. Hypothetical.",
    "introducedIn": 39,
    "examples": [
      {
        "es": "Me gustaría vivir aquí otros cinco años.",
        "en": "I’d like to live here another five years."
      },
      {
        "es": "¿Vendrías de socio?",
        "en": "Would you come in as a partner?"
      },
      {
        "es": "Sería un buen año.",
        "en": "It would be a good year."
      },
      {
        "es": "Si tuviera más calma, me retiraría.",
        "en": "If I had more calm, I would retire."
      },
      {
        "es": "Me gustaría hablar mejor.",
        "en": "I'd like to speak better."
      },
      {
        "es": "¿Me ayudarías con la lista?",
        "en": "Would you help me with the list?"
      }
    ]
  },
  {
    "id": "me-retiro",
    "label": "Retirarse",
    "kind": "word",
    "meaning": "To retire.",
    "introducedIn": 39,
    "examples": [
      {
        "es": "Todavía no me retiro.",
        "en": "I'm not retiring yet."
      },
      {
        "es": "Se retiró el año pasado.",
        "en": "He retired last year."
      }
    ]
  },
  {
    "id": "si-imperfect-subjunctive",
    "label": "Si + imperfect subjunctive",
    "kind": "pattern",
    "meaning": "If something were true, then the conditional.",
    "note": "Si tuviera otra semana is a situation that is not true right now. The result uses the conditional: movería.",
    "introducedIn": 39,
    "parentId": "conditional",
    "examples": [
      {
        "es": "Si tuviera más dinero, me retiraría.",
        "en": "If I had more money, I would retire."
      },
      {
        "es": "Si tuviera otra semana, movería la fecha.",
        "en": "If I had another week, I’d move the date."
      },
      {
        "es": "Si el salón estuviera libre, lo apartaría.",
        "en": "If the hall were free, I’d book it."
      },
      {
        "es": "Si pudiera, viajaría más.",
        "en": "If I could, I would travel more."
      },
      {
        "es": "Si viviera en Oaxaca, viajaría menos.",
        "en": "If I lived in Oaxaca, I would travel less."
      },
      {
        "es": "Si pudiera, lo haría.",
        "en": "If I could, I would do it."
      }
    ]
  },
  {
    "id": "alguien-que",
    "label": "Subjunctive for unspecified people",
    "kind": "pattern",
    "meaning": "When the person is not someone you already know, the clause takes the subjunctive.",
    "introducedIn": 40,
    "examples": [
      {
        "es": "Quiero a alguien que me entienda.",
        "en": "I want someone who understands me."
      },
      {
        "es": "Busco a alguien que me haga feliz.",
        "en": "I’m looking for someone who makes me happy."
      },
      {
        "es": "No busco a alguien que lo tenga todo.",
        "en": "I’m not looking for someone who has it all."
      },
      {
        "es": "Quiero a alguien que me haga sentir querido.",
        "en": "I want someone who makes me feel loved."
      },
      {
        "es": "Busco un departamento que tenga luz.",
        "en": "I'm looking for an apartment that has light."
      },
      {
        "es": "Quiero un socio que entienda el negocio.",
        "en": "I want a partner who understands the business."
      },
      {
        "es": "Necesito a alguien que pueda viajar.",
        "en": "I need someone who can travel."
      }
    ]
  },
  {
    "id": "con-quien-pueda",
    "label": "Con quien pueda",
    "kind": "phrase",
    "meaning": "With whom I can. Also subjunctive.",
    "introducedIn": 40,
    "parentId": "alguien-que",
    "examples": [
      {
        "es": "Quiero a alguien con quien pueda compartir mi vida.",
        "en": "I want someone with whom I can share my life."
      },
      {
        "es": "Busco a alguien con quien pueda platicar.",
        "en": "I’m looking for someone I can talk with."
      }
    ]
  },
  {
    "id": "polite-conditional",
    "label": "Polite conditional",
    "kind": "pattern",
    "meaning": "Softens a real request.",
    "introducedIn": 41,
    "examples": [
      {
        "es": "¿Podríamos mover la fecha?",
        "en": "Could we move the date?"
      },
      {
        "es": "Nos ayudaría mucho.",
        "en": "It would help us a lot."
      },
      {
        "es": "¿Les parecería bien el jueves?",
        "en": "Would Thursday work for you?"
      },
      {
        "es": "Si bajaran el depósito, firmaríamos hoy.",
        "en": "If they lowered the deposit, we'd sign today."
      },
      {
        "es": "¿Me haría el favor de revisarlo?",
        "en": "Would you do me the favor of looking it over?"
      },
      {
        "es": "¿Podría pasarme la propuesta?",
        "en": "Could you send me the proposal?"
      },
      {
        "es": "Preferiría el viernes.",
        "en": "I'd prefer Friday."
      },
      {
        "es": "¿Les importaría esperar?",
        "en": "Would you mind waiting?"
      }
    ]
  },
  {
    "id": "quisiera",
    "label": "Quisiera",
    "kind": "word",
    "meaning": "I’d like. Polite.",
    "introducedIn": 41,
    "parentId": "polite-conditional",
    "examples": [
      {
        "es": "Quisiera confirmarlo por escrito.",
        "en": "I’d like to confirm it in writing."
      },
      {
        "es": "Quisiera un café, por favor.",
        "en": "I’d like a coffee, please."
      }
    ]
  },
  {
    "id": "ustedes-commands",
    "label": "Ustedes commands",
    "kind": "pattern",
    "meaning": "Attach pronouns to affirmative commands. Put them first on negative commands.",
    "introducedIn": 42,
    "examples": [
      {
        "es": "Díganle al técnico que lo revise.",
        "en": "Tell the technician to check it."
      },
      {
        "es": "No me digan que no hay otro.",
        "en": "Don’t tell me there isn’t another one."
      },
      {
        "es": "Dígame la verdad.",
        "en": "Tell me the truth."
      },
      {
        "es": "No lo dejen así.",
        "en": "Don't leave it like that."
      }
    ]
  },
  {
    "id": "fallar",
    "label": "Fallar",
    "kind": "word",
    "meaning": "To fail.",
    "introducedIn": 42,
    "examples": [
      {
        "es": "El sonido falló.",
        "en": "The sound failed."
      },
      {
        "es": "No me falles esta vez.",
        "en": "Don’t let me down this time."
      }
    ]
  },
  {
    "id": "por-vs-para",
    "label": "Por vs. para",
    "kind": "contrast",
    "meaning": "Choose by the relationship you want to express, not by the English word “for.”",
    "note": "The same place can be a route with por or a destination with para.",
    "introducedIn": 18,
    "parentId": "",
    "relatedIds": [
      "por",
      "para"
    ],
    "examples": [
      {
        "es": "Pagué cien pesos por los boletos.",
        "en": "I paid a hundred pesos for the tickets."
      },
      {
        "es": "El segundo pago es para el viernes.",
        "en": "The second payment is due Friday."
      },
      {
        "es": "Salgo para el parque.",
        "en": "I’m leaving for the park."
      },
      {
        "es": "Caminamos por el parque.",
        "en": "We walk through the park."
      },
      {
        "es": "Pasé por el banco.",
        "en": "I stopped by the bank."
      },
      {
        "es": "El recibo es para mi amigo.",
        "en": "The receipt is for my friend."
      },
      {
        "es": "Gracias por la espera.",
        "en": "Thanks for waiting."
      },
      {
        "es": "Esto es para mis amigos.",
        "en": "This is for my friends."
      },
      {
        "es": "Lo compré por cien pesos.",
        "en": "I bought it for a hundred pesos."
      },
      {
        "es": "Salgo para el banco.",
        "en": "I’m heading to the bank."
      },
      {
        "es": "Trabajo para mi empresa.",
        "en": "I work for my company."
      }
    ]
  },
  {
    "id": "por",
    "label": "Por",
    "kind": "word",
    "meaning": "Exchange, cause, route, or duration.",
    "note": "Ask what’s traded, what prompted it, where you pass, or how long it lasts.",
    "introducedIn": 18,
    "parentId": "por-vs-para",
    "relatedIds": [
      "por-exchange",
      "por-cause",
      "por-through",
      "por-duration"
    ],
    "examples": [
      {
        "es": "Pagué cien pesos por los boletos.",
        "en": "I paid a hundred pesos for the tickets."
      },
      {
        "es": "Pasé por el banco.",
        "en": "I stopped by the bank."
      },
      {
        "es": "Gracias por la espera.",
        "en": "Thanks for waiting."
      },
      {
        "es": "Gracias por la paciencia.",
        "en": "Thank you for your patience."
      }
    ]
  },
  {
    "id": "para",
    "label": "Para",
    "kind": "word",
    "meaning": "Destination, deadline, recipient, or purpose.",
    "note": "Ask where it’s headed, when it’s due, who it’s for, or what it’s meant to accomplish.",
    "introducedIn": 18,
    "parentId": "por-vs-para",
    "relatedIds": [
      "para-destination",
      "para-deadline",
      "para-recipient",
      "para-purpose"
    ],
    "examples": [
      {
        "es": "El segundo pago es para el viernes.",
        "en": "The second payment is due Friday."
      },
      {
        "es": "El recibo es para mi amigo.",
        "en": "The receipt is for my friend."
      },
      {
        "es": "Esto es para mis amigos.",
        "en": "This is for my friends."
      }
    ]
  },
  {
    "id": "canon",
    "label": "Cañón",
    "kind": "word",
    "meaning": "Rough or intense. Informal.",
    "note": "Use this with friends. With a client, say complicado or pesado instead.",
    "introducedIn": 43,
    "examples": [
      {
        "es": "Está cañón el tráfico.",
        "en": "Traffic is rough."
      },
      {
        "es": "La tarea está cañón.",
        "en": "The homework is rough."
      },
      {
        "es": "Está cañón el examen.",
        "en": "The exam is brutal."
      }
    ]
  },
  {
    "id": "no-manches",
    "label": "No manches",
    "kind": "phrase",
    "meaning": "No way / you’re kidding. Informal.",
    "note": "This is a casual reaction. Keep it with friends, not in a client email.",
    "introducedIn": 43,
    "examples": [
      {
        "es": "No manches.",
        "en": "No way. / You’re kidding."
      },
      {
        "es": "No manches, ¿en serio?",
        "en": "No way, seriously?"
      }
    ]
  },
  {
    "id": "andale",
    "label": "Ándale",
    "kind": "word",
    "meaning": "Come on / that’s right.",
    "introducedIn": 43,
    "examples": [
      {
        "es": "Ándale.",
        "en": "Come on. / That’s right."
      },
      {
        "es": "Ándale, ya vámonos.",
        "en": "Come on, let’s go already."
      }
    ]
  },
  {
    "id": "sale",
    "label": "Sale",
    "kind": "word",
    "meaning": "Ok / deal.",
    "note": "Sale closes a plan among friends. With a client, está bien or de acuerdo is safer.",
    "introducedIn": 43,
    "examples": [
      {
        "es": "Sale.",
        "en": "Ok. / Deal."
      },
      {
        "es": "Sale, te veo a las ocho.",
        "en": "Ok, I’ll see you at eight."
      }
    ]
  },
  {
    "id": "echale-ganas",
    "label": "Échale ganas",
    "kind": "phrase",
    "meaning": "Give it your best.",
    "introducedIn": 43,
    "examples": [
      {
        "es": "Échale ganas.",
        "en": "Give it your best."
      },
      {
        "es": "Échale ganas a la chamba.",
        "en": "Give the job your best."
      }
    ]
  },
  {
    "id": "primero",
    "label": "Primero",
    "kind": "word",
    "meaning": "At first. Opens the story.",
    "introducedIn": 44,
    "examples": [
      {
        "es": "Primero pensé que nadie iba a llegar.",
        "en": "At first I thought nobody was going to arrive."
      },
      {
        "es": "Primero desayuno y luego salgo.",
        "en": "First I eat breakfast and then I leave."
      },
      {
        "es": "Vivo en el primer piso.",
        "en": "I live on the first floor."
      },
      {
        "es": "Primero dudé. Luego acepté.",
        "en": "First I hesitated. Then I accepted."
      }
    ]
  },
  {
    "id": "luego",
    "label": "Luego",
    "kind": "word",
    "meaning": "Then. The next event.",
    "introducedIn": 44,
    "examples": [
      {
        "es": "Luego se llenó la sala.",
        "en": "Then the room filled up."
      },
      {
        "es": "Luego te marco.",
        "en": "Then I’ll call you."
      }
    ]
  },
  {
    "id": "al-final",
    "label": "Al final",
    "kind": "phrase",
    "meaning": "In the end.",
    "introducedIn": 44,
    "examples": [
      {
        "es": "Al final tocaron otra rola.",
        "en": "In the end they played another song."
      },
      {
        "es": "Al final sí llegamos a tiempo.",
        "en": "In the end we did arrive on time."
      },
      {
        "es": "Al final todo salió bien.",
        "en": "In the end everything turned out well."
      },
      {
        "es": "Al final salió bien.",
        "en": "In the end it turned out well."
      },
      {
        "es": "Al final el niño tenía razón.",
        "en": "In the end the kid was right."
      },
      {
        "es": "Al final no era nada.",
        "en": "In the end it was nothing."
      },
      {
        "es": "Al final dimos una vuelta.",
        "en": "In the end we took a walk."
      }
    ]
  },
  {
    "id": "o-sea",
    "label": "O sea",
    "kind": "phrase",
    "meaning": "I mean. Restates the point.",
    "introducedIn": 44,
    "examples": [
      {
        "es": "O sea, salió mucho mejor.",
        "en": "I mean, it turned out much better."
      },
      {
        "es": "O sea, no pudiste venir.",
        "en": "I mean, you couldn’t come."
      },
      {
        "es": "O sea, valió la pena.",
        "en": "I mean, it was worth it."
      },
      {
        "es": "O sea, ya lo hablamos.",
        "en": "I mean, we already talked about it."
      }
    ]
  },
  {
    "id": "por-eso",
    "label": "Por eso",
    "kind": "phrase",
    "meaning": "That's why.",
    "introducedIn": 44,
    "examples": [
      {
        "es": "Por eso me quedé hasta el final.",
        "en": "That's why I stayed until the end."
      },
      {
        "es": "Por eso no contesté.",
        "en": "That’s why I didn’t answer."
      }
    ]
  },
  {
    "id": "ojala",
    "label": "Ojalá",
    "kind": "word",
    "meaning": "I wish. With the imperfect subjunctive, the wish is not real now.",
    "note": "Ojalá lleguen is a hope about something still open, so it takes the present subjunctive. Ojalá pudiera is a wish that is not true now, so it takes the imperfect subjunctive.",
    "introducedIn": 46,
    "examples": [
      {
        "es": "Ojalá pudiera decidirlo hoy.",
        "en": "I wish I could decide it today."
      },
      {
        "es": "Ojalá lleguen a tiempo.",
        "en": "I hope they arrive on time."
      },
      {
        "es": "Ojalá estuvieras aquí.",
        "en": "I wish you were here."
      }
    ]
  },
  {
    "id": "no-es-que",
    "label": "No es que",
    "kind": "phrase",
    "meaning": "It’s not that. The next verb is subjunctive.",
    "introducedIn": 46,
    "examples": [
      {
        "es": "No es que quiera cancelar.",
        "en": "It’s not that I want to cancel."
      },
      {
        "es": "No es que sea frío.",
        "en": "It’s not that he’s cold."
      },
      {
        "es": "No es que sea difícil.",
        "en": "It's not that it's hard."
      },
      {
        "es": "No es que no le importe.",
        "en": "It's not that he doesn't care."
      }
    ]
  },
  {
    "id": "como-si",
    "label": "Como si",
    "kind": "phrase",
    "meaning": "As if.",
    "note": "Como si takes the imperfect subjunctive.",
    "introducedIn": 46,
    "examples": [
      {
        "es": "Como si no importara.",
        "en": "As if it didn't matter."
      },
      {
        "es": "Habla como si fuera el jefe.",
        "en": "He talks as if he were the boss."
      }
    ]
  },
  {
    "id": "conditional-perfect",
    "label": "Conditional perfect",
    "kind": "pattern",
    "meaning": "If I had done something. Then habría + participle.",
    "note": "Si hubiera plus a participle is the past perfect subjunctive in the if-clause. Habría plus a participle is the conditional perfect result.",
    "introducedIn": 47,
    "examples": [
      {
        "es": "Si hubiera sabido que venías, me habría quedado.",
        "en": "If I had known you were coming, I would have stayed."
      },
      {
        "es": "Si hubiera sabido el precio, no lo habría comprado.",
        "en": "If I had known the price, I wouldn’t have bought it."
      },
      {
        "es": "Si lo hubiera planeado, no habría salido tan bien.",
        "en": "If I had planned it, it wouldn’t have turned out so well."
      },
      {
        "es": "Si hubiera sabido, habría salido antes.",
        "en": "If I had known, I would have left earlier."
      },
      {
        "es": "Si fuera más fácil, ya lo habría hecho.",
        "en": "If it were easier, I'd have done it already."
      },
      {
        "es": "Habría llamado antes.",
        "en": "I would have called earlier."
      },
      {
        "es": "Si hubiera sabido, te habría esperado.",
        "en": "If I had known, I would have waited for you."
      },
      {
        "es": "No lo habría dicho.",
        "en": "I wouldn't have said it."
      },
      {
        "es": "Habríamos llegado temprano.",
        "en": "We would have arrived early."
      },
      {
        "es": "No lo habría contado.",
        "en": "I wouldn't have told it."
      },
      {
        "es": "No lo habría comprado.",
        "en": "I wouldn't have bought it."
      },
      {
        "es": "No habría ido ahí.",
        "en": "I wouldn’t have gone there."
      },
      {
        "es": "Si él hubiera sido más claro, no habría pasado.",
        "en": "If he had been clearer, it wouldn’t have happened."
      }
    ]
  },
  {
    "id": "pronoun-habria",
    "label": "Pronoun + habría",
    "kind": "pattern",
    "meaning": "The pronoun goes before habría.",
    "introducedIn": 47,
    "parentId": "conditional-perfect",
    "examples": [
      {
        "es": "No lo habría comprado.",
        "en": "I wouldn’t have bought it."
      },
      {
        "es": "Te lo habría dicho antes.",
        "en": "I would have told you earlier."
      },
      {
        "es": "Si fuera más fácil, ya lo habría hecho.",
        "en": "If it were easier, I'd have done it already."
      }
    ]
  },
  {
    "id": "por-un-lado",
    "label": "Por un lado",
    "kind": "phrase",
    "meaning": "On one hand.",
    "introducedIn": 48,
    "examples": [
      {
        "es": "Por un lado, nos daría aire.",
        "en": "On one hand, it would give us room."
      },
      {
        "es": "Por un lado, sí me conviene.",
        "en": "On one hand, it does work for me."
      },
      {
        "es": "Por un lado, es más barato.",
        "en": "On one hand, it's cheaper."
      }
    ]
  },
  {
    "id": "por-otro",
    "label": "Por otro lado",
    "kind": "phrase",
    "meaning": "On the other hand.",
    "note": "Por otro lado is the usual Mexican form. Por otro also appears after por un lado.",
    "introducedIn": 48,
    "examples": [
      {
        "es": "Por otro lado, perderíamos el control.",
        "en": "On the other hand, we’d lose control."
      },
      {
        "es": "Por otro lado, no tengo tiempo.",
        "en": "On the other hand, I don’t have time."
      },
      {
        "es": "Por otro lado, es más lento.",
        "en": "On the other hand, it's slower."
      }
    ]
  },
  {
    "id": "dicho-esto",
    "label": "Dicho esto",
    "kind": "phrase",
    "meaning": "That said.",
    "introducedIn": 48,
    "examples": [
      {
        "es": "Dicho esto, el margen mejoró.",
        "en": "That said, the margin improved."
      },
      {
        "es": "Dicho esto, podemos intentarlo.",
        "en": "That said, we can try it."
      }
    ]
  },
  {
    "id": "aun-asi",
    "label": "Aun así",
    "kind": "phrase",
    "meaning": "Even so.",
    "introducedIn": 48,
    "examples": [
      {
        "es": "Aun así, no firmaría.",
        "en": "Even so, I wouldn’t sign."
      },
      {
        "es": "Aun así, no me convence.",
        "en": "Even so, it doesn’t convince me."
      },
      {
        "es": "Aun así, salió bien.",
        "en": "Even so, it went well."
      },
      {
        "es": "Aun así, lo intentaría.",
        "en": "Even so, I would try it."
      },
      {
        "es": "Aun así, lo haría de otra forma.",
        "en": "Even so, I would do it differently."
      },
      {
        "es": "Aun así, escucho la otra propuesta.",
        "en": "Even so, I'll hear the other proposal."
      }
    ]
  },
  {
    "id": "clausula-de-salida",
    "label": "Cláusula de salida",
    "kind": "phrase",
    "meaning": "Exit clause.",
    "introducedIn": 48,
    "examples": [
      {
        "es": "Sin una cláusula de salida, no.",
        "en": "Without an exit clause, no."
      },
      {
        "es": "Necesitamos una cláusula de salida.",
        "en": "We need an exit clause."
      }
    ]
  },
  {
    "id": "tender-a",
    "label": "Tender a",
    "kind": "pattern",
    "meaning": "To tend to.",
    "introducedIn": 49,
    "examples": [
      {
        "es": "Tiende a dudar.",
        "en": "He tends to hesitate."
      },
      {
        "es": "Tiendo a llegar tarde.",
        "en": "I tend to arrive late."
      },
      {
        "es": "Tiende a hablar de más.",
        "en": "He tends to say too much."
      }
    ]
  },
  {
    "id": "cerrarse",
    "label": "Cerrarse",
    "kind": "word",
    "meaning": "To shut down.",
    "introducedIn": 49,
    "examples": [
      {
        "es": "Se cierra cuando hay presión.",
        "en": "He shuts down when there’s pressure."
      },
      {
        "es": "No te cierres, platícalo.",
        "en": "Don’t shut down, talk it through."
      }
    ]
  },
  {
    "id": "arrepentirse",
    "label": "Arrepentirse",
    "kind": "word",
    "meaning": "To regret.",
    "introducedIn": 49,
    "examples": [
      {
        "es": "Me acelero y después me arrepiento.",
        "en": "I speed up and then I regret it."
      },
      {
        "es": "No me arrepiento de haber venido.",
        "en": "I don’t regret coming."
      },
      {
        "es": "Se arrepiente rápido.",
        "en": "He regrets it quickly."
      }
    ]
  },
  {
    "id": "al-reves",
    "label": "Al revés",
    "kind": "phrase",
    "meaning": "The other way around.",
    "introducedIn": 49,
    "examples": [
      {
        "es": "Me pasa al revés.",
        "en": "It happens the other way around for me."
      },
      {
        "es": "Lo pusiste al revés.",
        "en": "You put it the other way around."
      }
    ]
  },
  {
    "id": "dijo-que",
    "label": "Dijo que",
    "kind": "pattern",
    "meaning": "Reported speech. The tense usually steps back.",
    "introducedIn": 50,
    "examples": [
      {
        "es": "Me dijo que ya lo había mandado.",
        "en": "He told me he had already sent it."
      },
      {
        "es": "Le dije que lo haría esa tarde.",
        "en": "I told him I would do it that afternoon."
      },
      {
        "es": "Me dijo que venía.",
        "en": "He told me he was coming."
      }
    ]
  },
  {
    "id": "pregunte-si",
    "label": "Pregunté si",
    "kind": "pattern",
    "meaning": "A reported question.",
    "note": "A yes/no question uses si: Le pregunté si podía esperar. A question word stays: Le pregunté dónde estaba.",
    "introducedIn": 50,
    "examples": [
      {
        "es": "Le pregunté si podía esperar.",
        "en": "I asked him if he could wait."
      },
      {
        "es": "Me preguntó si ya había comido.",
        "en": "He asked me if I had already eaten."
      },
      {
        "es": "Le pregunté dónde estaba.",
        "en": "I asked him where he was."
      }
    ]
  },
  {
    "id": "pidio-que",
    "label": "Pidió que",
    "kind": "pattern",
    "meaning": "Asked someone to do something. The next verb is subjunctive.",
    "note": "A reported request can also use contestó que plus the subjunctive: Me contestó que lo confirmara por escrito.",
    "introducedIn": 50,
    "examples": [
      {
        "es": "Me contestó que lo confirmara por escrito.",
        "en": "He told me to confirm it in writing."
      },
      {
        "es": "Me pidió que llamara.",
        "en": "He asked me to call."
      },
      {
        "es": "Me pidió que no llegara tarde.",
        "en": "He asked me not to arrive late."
      }
    ]
  },
  {
    "id": "segun",
    "label": "Según",
    "kind": "word",
    "meaning": "According to.",
    "introducedIn": 50,
    "examples": [
      {
        "es": "Según él, ya estaba listo.",
        "en": "According to him, it was already ready."
      },
      {
        "es": "Según el mapa, está cerca.",
        "en": "According to the map, it’s close."
      }
    ]
  },
  {
    "id": "tiene-razon-en",
    "label": "Tiene razón en",
    "kind": "phrase",
    "meaning": "He’s right about. Grant a point.",
    "introducedIn": 51,
    "examples": [
      {
        "es": "Tiene razón en el costo.",
        "en": "He’s right about the cost."
      },
      {
        "es": "Tienes razón en eso.",
        "en": "You’re right about that."
      }
    ]
  },
  {
    "id": "donde-no-coincido",
    "label": "Donde no coincido",
    "kind": "phrase",
    "meaning": "Where I don’t agree. Locate the disagreement.",
    "introducedIn": 51,
    "examples": [
      {
        "es": "Donde no coincido es en la solución.",
        "en": "Where I don’t agree is on the solution."
      },
      {
        "es": "Donde no coincido es en el precio.",
        "en": "Where I don’t agree is on the price."
      },
      {
        "es": "No coincido en el plazo.",
        "en": "I don't agree on the timeline."
      }
    ]
  },
  {
    "id": "reconocer",
    "label": "Reconocer",
    "kind": "word",
    "meaning": "To acknowledge.",
    "introducedIn": 51,
    "examples": [
      {
        "es": "Se puede reconocer el problema.",
        "en": "You can acknowledge the problem."
      },
      {
        "es": "Tengo que reconocer que te extraño.",
        "en": "I have to admit that I miss you."
      },
      {
        "es": "Se puede reconocer el problema sin aceptar esa salida.",
        "en": "You can acknowledge the problem without accepting that way out."
      }
    ]
  },
  {
    "id": "que-relax",
    "label": "Qué relax",
    "kind": "phrase",
    "meaning": "Said against an obvious mess, this is sarcasm.",
    "introducedIn": 52,
    "examples": [
      {
        "es": "Sí, claro, qué relax.",
        "en": "Yes, of course, so relaxing."
      },
      {
        "es": "Qué relax, se nos fue el camión.",
        "en": "So relaxing, we missed the bus."
      },
      {
        "es": "¿Prefieres meditar en el tráfico?",
        "en": "Would you rather meditate in traffic?"
      },
      {
        "es": "Qué puntual, ¿no?",
        "en": "So punctual, right?"
      }
    ]
  },
  {
    "id": "no-en-serio",
    "label": "No, en serio",
    "kind": "phrase",
    "meaning": "No, seriously. The repair after the joke.",
    "introducedIn": 52,
    "examples": [
      {
        "es": "No, en serio.",
        "en": "No, seriously."
      },
      {
        "es": "No, en serio, sí pasó.",
        "en": "No, seriously, it did happen."
      },
      {
        "es": "No manches, ¿en serio?",
        "en": "No way, seriously?"
      },
      {
        "es": "No, ya en serio, ¿a qué hora?",
        "en": "No, seriously now, what time?"
      }
    ]
  },
  {
    "id": "era-broma",
    "label": "Era broma",
    "kind": "phrase",
    "meaning": "It was a joke.",
    "introducedIn": 52,
    "examples": [
      {
        "es": "Era broma.",
        "en": "It was a joke."
      },
      {
        "es": "Era broma, no te enojes.",
        "en": "It was a joke, don’t get mad."
      },
      {
        "es": "Estás bromeando.",
        "en": "You're joking."
      }
    ]
  },
  {
    "id": "ya-entendi",
    "label": "Ya entendí",
    "kind": "phrase",
    "meaning": "Okay, I get it.",
    "introducedIn": 52,
    "examples": [
      {
        "es": "Ya, ya entendí.",
        "en": "Okay, okay, I get it."
      },
      {
        "es": "Ya entendí, no hace falta repetirlo.",
        "en": "I get it, you don’t need to repeat it."
      }
    ]
  },
  {
    "id": "salir-leave",
    "label": "Salir",
    "kind": "word",
    "meaning": "To leave or go out.",
    "introducedIn": 52,
    "examples": [
      {
        "es": "Salimos a las ocho.",
        "en": "We leave at eight."
      },
      {
        "es": "¿A qué hora sales?",
        "en": "What time do you leave?"
      },
      {
        "es": "Ayer salí tarde.",
        "en": "Yesterday I left late."
      },
      {
        "es": "Salimos a las ocho o llegamos a la una.",
        "en": "We leave at eight or we arrive at one."
      }
    ]
  },
  {
    "id": "friend-register",
    "label": "Friend register",
    "kind": "contrast",
    "meaning": "Friend register.",
    "note": "These words sound natural with a friend. They sound too casual in a client thread.",
    "introducedIn": 53,
    "examples": [
      {
        "es": "Está cañón, pero sale.",
        "en": "It’s rough, but ok."
      },
      {
        "es": "No manches, está cañón.",
        "en": "No way, it’s rough."
      },
      {
        "es": "Sale, nos vemos.",
        "en": "Ok, see you."
      }
    ]
  },
  {
    "id": "client-register",
    "label": "Client register",
    "kind": "contrast",
    "meaning": "Client register.",
    "note": "Same idea as cañón and sale, said in a calmer professional voice.",
    "introducedIn": 53,
    "examples": [
      {
        "es": "El traslado está complicado.",
        "en": "The transfer is complicated."
      },
      {
        "es": "Prefiero confirmar la hora.",
        "en": "I’d rather confirm the time."
      },
      {
        "es": "Con gusto lo reviso.",
        "en": "I'll gladly look it over."
      },
      {
        "es": "Está pesado el tráfico.",
        "en": "Traffic is heavy."
      }
    ]
  },
  {
    "id": "quedo-al-pendiente",
    "label": "Quedo al pendiente",
    "kind": "phrase",
    "meaning": "I’ll keep an eye on it. Professional.",
    "introducedIn": 53,
    "examples": [
      {
        "es": "Quedo al pendiente.",
        "en": "I’ll keep an eye on it."
      },
      {
        "es": "Quedo al pendiente de su respuesta.",
        "en": "I’ll keep an eye out for your reply."
      },
      {
        "es": "Cualquier cosa, me dices.",
        "en": "Anything comes up, let me know."
      }
    ]
  },
  {
    "id": "se-tardo",
    "label": "Se tardó",
    "kind": "phrase",
    "meaning": "Took a long time.",
    "introducedIn": 54,
    "examples": [
      {
        "es": "El camión se tardó.",
        "en": "The bus took forever."
      },
      {
        "es": "Me tardé en el tráfico.",
        "en": "I took a long time in traffic."
      }
    ]
  },
  {
    "id": "marcar",
    "label": "Marcar",
    "kind": "word",
    "meaning": "To call someone, in casual Mexican Spanish.",
    "introducedIn": 54,
    "examples": [
      {
        "es": "Les marqué y no contestaron.",
        "en": "I called them and they didn’t answer."
      },
      {
        "es": "¿Me marcas cuando llegues?",
        "en": "Will you call me when you arrive?"
      }
    ]
  },
  {
    "id": "irse-caminando",
    "label": "Irse caminando",
    "kind": "phrase",
    "meaning": "To leave on foot.",
    "introducedIn": 54,
    "examples": [
      {
        "es": "Me fui caminando.",
        "en": "I left on foot."
      },
      {
        "es": "Me fui a pie.",
        "en": "I left on foot."
      }
    ]
  },
  {
    "id": "contestar",
    "label": "Contestar",
    "kind": "word",
    "meaning": "To answer.",
    "introducedIn": 54,
    "examples": [
      {
        "es": "Les marqué y no contestaron.",
        "en": "I called them and they didn't answer."
      },
      {
        "es": "No contestó el mensaje.",
        "en": "He didn’t answer the message."
      },
      {
        "es": "Quise hablar con el dueño, pero no contestó.",
        "en": "I wanted to talk to the landlord, but he didn't answer."
      },
      {
        "es": "No contestó.",
        "en": "He didn't answer."
      }
    ]
  },
  {
    "id": "tener-hambre",
    "label": "Tener hambre",
    "kind": "phrase",
    "meaning": "To be hungry.",
    "introducedIn": 54,
    "examples": [
      {
        "es": "Estaba hambriento.",
        "en": "I was starving."
      },
      {
        "es": "Tenía hambre.",
        "en": "I was hungry."
      }
    ]
  },
  {
    "id": "oye-le-movemos",
    "label": "Oye, ¿le movemos?",
    "kind": "phrase",
    "meaning": "Informal. Fits in a text.",
    "introducedIn": 56,
    "examples": [
      {
        "es": "Oye, ¿le movemos la junta?",
        "en": "Hey, can we move the meeting?"
      },
      {
        "es": "Oye, ¿le movemos para mañana?",
        "en": "Hey, can we move it to tomorrow?"
      }
    ]
  },
  {
    "id": "podriamos-recorrer",
    "label": "¿Podríamos recorrer…?",
    "kind": "phrase",
    "meaning": "Professional. Fits in an email.",
    "introducedIn": 56,
    "examples": [
      {
        "es": "¿Podríamos recorrer la reunión al jueves?",
        "en": "Could we push the meeting to Thursday?"
      },
      {
        "es": "¿Podríamos recorrer la cita una hora?",
        "en": "Could we push the appointment an hour?"
      }
    ]
  },
  {
    "id": "mandar-correo",
    "label": "Mandar el correo",
    "kind": "phrase",
    "meaning": "To send the email.",
    "introducedIn": 56,
    "examples": [
      {
        "es": "Te mando el correo hoy.",
        "en": "I'll send you the email today."
      },
      {
        "es": "¿Ya mandaste el correo?",
        "en": "Did you already send the email?"
      },
      {
        "es": "Tardé en mandar el correo.",
        "en": "I took a while to send the email."
      }
    ]
  },
  {
    "id": "mover-reunion",
    "label": "Mover la reunión",
    "kind": "phrase",
    "meaning": "To move a meeting.",
    "introducedIn": 56,
    "examples": [
      {
        "es": "¿Puedes moverla?",
        "en": "Can you move it?"
      },
      {
        "es": "Tuvimos que mover la reunión.",
        "en": "We had to move the meeting."
      },
      {
        "es": "¿Podríamos mover la fecha?",
        "en": "Could we move the date?"
      }
    ]
  },
  {
    "id": "concedo-que",
    "label": "Concedo que",
    "kind": "phrase",
    "meaning": "I grant that. Opens the other side.",
    "note": "Concedo que is a formal concession. In everyday Mexican talk, reconozco que is more common.",
    "introducedIn": 57,
    "examples": [
      {
        "es": "Concedo que el costo importa.",
        "en": "I grant that cost matters."
      },
      {
        "es": "Concedo que tienes un punto.",
        "en": "I grant that you have a point."
      },
      {
        "es": "Concedo el punto.",
        "en": "I grant the point."
      }
    ]
  },
  {
    "id": "ahora-bien",
    "label": "Ahora bien",
    "kind": "phrase",
    "meaning": "That said. Turns the argument.",
    "introducedIn": 57,
    "examples": [
      {
        "es": "Ahora bien, no es el único criterio.",
        "en": "That said, it is not the only criterion."
      },
      {
        "es": "Ahora bien, falta ver el costo.",
        "en": "That said, we still need to see the cost."
      },
      {
        "es": "Ahora bien, falta el plazo.",
        "en": "That said, the timeline is still missing."
      }
    ]
  },
  {
    "id": "en-cambio",
    "label": "En cambio",
    "kind": "phrase",
    "meaning": "By contrast.",
    "introducedIn": 57,
    "examples": [
      {
        "es": "En cambio, el control sí cambia el negocio.",
        "en": "By contrast, control does change the business."
      },
      {
        "es": "En cambio, esta opción es más barata.",
        "en": "By contrast, this option is cheaper."
      }
    ]
  },
  {
    "id": "entender-argumento",
    "label": "Entiendo el argumento",
    "kind": "phrase",
    "meaning": "I understand the argument.",
    "introducedIn": 51,
    "examples": [
      {
        "es": "Entiendo el argumento.",
        "en": "I understand the argument."
      },
      {
        "es": "Entiendo el argumento, pero no coincido.",
        "en": "I understand the argument, but I don’t agree."
      }
    ]
  },
  {
    "id": "vender-mayoria",
    "label": "Vender la mayoría",
    "kind": "phrase",
    "meaning": "To sell the majority stake.",
    "introducedIn": 57,
    "examples": [
      {
        "es": "No vendo la mayoría.",
        "en": "I'm not selling the majority."
      },
      {
        "es": "No quiero vender la mayoría.",
        "en": "I don’t want to sell the majority stake."
      }
    ]
  },
  {
    "id": "por-lo-tanto",
    "label": "Por lo tanto",
    "kind": "phrase",
    "meaning": "Therefore. Lands the conclusion.",
    "introducedIn": 57,
    "examples": [
      {
        "es": "Por lo tanto, no vendería la mayoría.",
        "en": "Therefore I would not sell the majority."
      },
      {
        "es": "Por lo tanto, seguimos como estamos.",
        "en": "Therefore, we stay as we are."
      },
      {
        "es": "Por lo tanto, esperaría.",
        "en": "Therefore I would wait."
      }
    ]
  },
  {
    "id": "follow-up-answers",
    "label": "Follow-up answers",
    "kind": "pattern",
    "meaning": "Answer the question you were asked, in one or two sentences, then stop.",
    "introducedIn": 58,
    "examples": [
      {
        "es": "Me fui caminando.",
        "en": "I walked."
      },
      {
        "es": "No me enojé. Tenía hambre.",
        "en": "I didn’t get angry. I was hungry."
      },
      {
        "es": "La moví al jueves.",
        "en": "I moved it to Thursday."
      },
      {
        "es": "Se lo dije al cliente por correo.",
        "en": "I told the client by email."
      },
      {
        "es": "A mis amigos, por mensaje.",
        "en": "My friends, by text."
      },
      {
        "es": "Luego me fui a cenar.",
        "en": "Then I went to dinner."
      },
      {
        "es": "Porque ya se habían ido.",
        "en": "Because they had already left."
      },
      {
        "es": "No, no lo había planeado.",
        "en": "No, I hadn't planned it."
      },
      {
        "es": "Sí, valió la pena.",
        "en": "Yes, it was worth it."
      }
    ]
  },
  {
    "id": "register",
    "label": "Register",
    "kind": "contrast",
    "meaning": "Same day, two ways of saying it.",
    "introducedIn": 59,
    "examples": [
      {
        "es": "Le dije que podíamos recorrerla.",
        "en": "I told him we could push it."
      },
      {
        "es": "Les dije que estaba cañón.",
        "en": "I told them it was rough."
      },
      {
        "es": "Mismo hecho, otro registro.",
        "en": "Same fact, different register."
      },
      {
        "es": "Mismo pedido, otro tono.",
        "en": "Same request, different tone."
      },
      {
        "es": "Mismo día, dos registros.",
        "en": "Same day, two registers."
      }
    ]
  },
  {
    "id": "alto",
    "label": "Alto",
    "kind": "word",
    "meaning": "Tall, or high.",
    "note": "Alto is tall for a person and high for a thing. It agrees: alto, alta, altos, altas.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "Mi hermano es más alto que yo.",
        "en": "My brother is taller than me."
      },
      {
        "es": "Una mujer alta entró a la oficina.",
        "en": "A tall woman walked into the office."
      },
      {
        "es": "Mi hermana es más alta que yo.",
        "en": "My sister is taller than me."
      }
    ]
  },
  {
    "id": "bajo",
    "label": "Bajo",
    "kind": "word",
    "meaning": "Short, or low.",
    "note": "Bajo is short for a person and low for a thing, like a table or a ceiling.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "La mesa es baja.",
        "en": "The table is low."
      },
      {
        "es": "Mi hermana es baja.",
        "en": "My sister is short."
      },
      {
        "es": "El sillón es bajo.",
        "en": "The armchair is low."
      }
    ]
  },
  {
    "id": "fuerte",
    "label": "Fuerte",
    "kind": "word",
    "meaning": "Strong.",
    "note": "Fuerte does not change for gender. A loud noise can also be fuerte.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "Yo soy más fuerte.",
        "en": "I’m stronger."
      },
      {
        "es": "El café está fuerte.",
        "en": "The coffee is strong."
      }
    ]
  },
  {
    "id": "ocupado",
    "label": "Ocupado",
    "kind": "word",
    "meaning": "Busy.",
    "note": "Estar ocupado is busy right now. A bathroom can also be ocupado: taken.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "Hoy está ocupado.",
        "en": "He’s busy today."
      },
      {
        "es": "Estoy ocupada hoy.",
        "en": "I’m busy today."
      },
      {
        "es": "Mi hermano está ocupado.",
        "en": "My brother is busy."
      }
    ]
  },
  {
    "id": "preocupado",
    "label": "Preocupado",
    "kind": "word",
    "meaning": "Worried.",
    "note": "Estar preocupado is the feeling. Preocuparse por is the verb, already in lesson 22.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "Está un poco preocupado.",
        "en": "He’s a little worried."
      },
      {
        "es": "Estoy preocupada.",
        "en": "I’m worried."
      }
    ]
  },
  {
    "id": "triste",
    "label": "Triste",
    "kind": "word",
    "meaning": "Sad.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "Estoy triste porque se canceló.",
        "en": "I’m sad because it was canceled."
      },
      {
        "es": "Ella está triste hoy.",
        "en": "She is sad today."
      }
    ]
  },
  {
    "id": "loco",
    "label": "Loco",
    "kind": "word",
    "meaning": "Crazy.",
    "note": "¿Estás loco? is common and blunt. It is not a diagnosis in casual talk.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "No estoy loco.",
        "en": "I’m not crazy."
      },
      {
        "es": "¿Estás loca?",
        "en": "Are you crazy?"
      },
      {
        "es": "Ella está loca de contenta.",
        "en": "She’s crazy happy."
      }
    ]
  },
  {
    "id": "viejo",
    "label": "Viejo",
    "kind": "word",
    "meaning": "Old.",
    "note": "Viejo is normal for things. Pointed at a person it can sound blunt, so mayor is kinder.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "El libro es viejo.",
        "en": "The book is old."
      },
      {
        "es": "Su jefe es viejo.",
        "en": "His boss is old."
      },
      {
        "es": "La casa es vieja.",
        "en": "The house is old."
      }
    ]
  },
  {
    "id": "mayor",
    "label": "Mayor",
    "kind": "word",
    "meaning": "Older, or elderly.",
    "note": "Mayor is the safer word for an older person. It can also mean bigger or main.",
    "introducedIn": 11,
    "parentId": "viejo",
    "examples": [
      {
        "es": "Mi abuelo es mayor.",
        "en": "My grandfather is elderly."
      },
      {
        "es": "Mi abuela ya es mayor.",
        "en": "My grandmother is already elderly."
      }
    ]
  },
  {
    "id": "pequeno",
    "label": "Pequeño",
    "kind": "word",
    "meaning": "Small.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "El departamento es pequeño.",
        "en": "The apartment is small."
      },
      {
        "es": "La caja es pequeña.",
        "en": "The box is small."
      },
      {
        "es": "La cama es pequeña.",
        "en": "The bed is small."
      }
    ]
  },
  {
    "id": "buen",
    "label": "Buen",
    "kind": "word",
    "meaning": "Good, before a masculine singular noun.",
    "note": "Bueno becomes buen only in that slot: un buen día, un buen café. After the noun it stays bueno.",
    "introducedIn": 11,
    "examples": [
      {
        "es": "Es un buen día para caminar.",
        "en": "It’s a good day to walk."
      },
      {
        "es": "Un buen café, por favor.",
        "en": "A good coffee, please."
      }
    ]
  },
  {
    "id": "primer",
    "label": "Primer",
    "kind": "word",
    "meaning": "First, before a masculine singular noun.",
    "note": "Primero becomes primer here: el primer piso, el primer día.",
    "introducedIn": 11,
    "parentId": "primero",
    "examples": [
      {
        "es": "Vivo en el primer piso.",
        "en": "I live on the first floor."
      },
      {
        "es": "Es mi primer día aquí.",
        "en": "It’s my first day here."
      }
    ]
  },
  {
    "id": "nuevo",
    "label": "Nuevo",
    "kind": "word",
    "meaning": "New.",
    "note": "Nuevo usually follows the noun: un celular nuevo. Before the noun it can mean another one.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "Tengo un celular nuevo.",
        "en": "I have a new phone."
      },
      {
        "es": "El depa nuevo es pequeño.",
        "en": "The new apartment is small."
      },
      {
        "es": "La chamarra es nueva.",
        "en": "The jacket is new."
      },
      {
        "es": "El carro es nuevo.",
        "en": "The car is new."
      }
    ]
  },
  {
    "id": "importante",
    "label": "Importante",
    "kind": "word",
    "meaning": "Important.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "La renta es importante.",
        "en": "The rent is important."
      },
      {
        "es": "Es importante llegar temprano.",
        "en": "It’s important to arrive early."
      },
      {
        "es": "Es importante llegar pronto.",
        "en": "It’s important to arrive soon."
      }
    ]
  },
  {
    "id": "posible",
    "label": "Posible",
    "kind": "word",
    "meaning": "Possible.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "¿Es posible pagar menos?",
        "en": "Is it possible to pay less?"
      },
      {
        "es": "Es posible que llueva.",
        "en": "It’s possible that it will rain."
      }
    ]
  },
  {
    "id": "imposible",
    "label": "Imposible",
    "kind": "word",
    "meaning": "Impossible.",
    "introducedIn": 12,
    "parentId": "posible",
    "examples": [
      {
        "es": "No es imposible.",
        "en": "It isn’t impossible."
      },
      {
        "es": "Es imposible llegar a tiempo.",
        "en": "It’s impossible to arrive on time."
      }
    ]
  },
  {
    "id": "igual",
    "label": "Igual",
    "kind": "word",
    "meaning": "The same.",
    "note": "Igual a means the same as. Igual can also mean equally.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "No es igual al de antes.",
        "en": "It isn’t the same as the last one."
      },
      {
        "es": "No es igual a la foto.",
        "en": "It isn’t the same as the photo."
      }
    ]
  },
  {
    "id": "raro",
    "label": "Raro",
    "kind": "word",
    "meaning": "Strange, or odd.",
    "note": "In everyday talk raro is strange. Rare, as in uncommon, is less often the meaning you need.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "El otro era raro.",
        "en": "The other one was strange."
      },
      {
        "es": "Esa pregunta es rara.",
        "en": "That question is strange."
      }
    ]
  },
  {
    "id": "normal",
    "label": "Normal",
    "kind": "word",
    "meaning": "Normal.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "Este es normal.",
        "en": "This one is normal."
      },
      {
        "es": "Es normal tener sueño.",
        "en": "It’s normal to be sleepy."
      }
    ]
  },
  {
    "id": "necesario",
    "label": "Necesario",
    "kind": "word",
    "meaning": "Necessary.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "Es necesario firmar hoy.",
        "en": "It’s necessary to sign today."
      },
      {
        "es": "No es necesario esperar.",
        "en": "It isn’t necessary to wait."
      },
      {
        "es": "Es necesario esperar.",
        "en": "It’s necessary to wait."
      }
    ]
  },
  {
    "id": "rapido",
    "label": "Rápido",
    "kind": "word",
    "meaning": "Fast, or quickly.",
    "note": "After a noun it is an adjective. After a verb it is an adverb: ven rápido.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "Ven rápido.",
        "en": "Come quickly."
      },
      {
        "es": "El camión es rápido.",
        "en": "The bus is fast."
      },
      {
        "es": "La moto es rápida.",
        "en": "The motorcycle is fast."
      }
    ]
  },
  {
    "id": "seguro",
    "label": "Seguro",
    "kind": "word",
    "meaning": "Sure, or safe.",
    "note": "Estoy seguro means I am sure. Es seguro means it is safe. The verb chooses the meaning.",
    "introducedIn": 12,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Estoy seguro de que sí.",
        "en": "I’m sure the answer is yes."
      },
      {
        "es": "Estoy segura de que sí.",
        "en": "I’m sure the answer is yes."
      },
      {
        "es": "El parque es seguro.",
        "en": "The park is safe."
      },
      {
        "es": "Estoy seguro.",
        "en": "I’m sure."
      },
      {
        "es": "La casa es segura.",
        "en": "The house is safe."
      }
    ]
  },
  {
    "id": "diferente",
    "label": "Diferente",
    "kind": "word",
    "meaning": "Different.",
    "note": "En México, diferente a is the everyday form.",
    "introducedIn": 12,
    "examples": [
      {
        "es": "Es diferente a lo que pensé.",
        "en": "It’s different from what I thought."
      },
      {
        "es": "Esta camisa es diferente.",
        "en": "This shirt is different."
      }
    ]
  },
  {
    "id": "familia",
    "label": "Familia",
    "kind": "word",
    "meaning": "Family.",
    "note": "Familia is singular: la familia llega, not llegan.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi familia llega el domingo.",
        "en": "My family arrives on Sunday."
      },
      {
        "es": "Voy a ver a mi familia.",
        "en": "I’m going to see my family."
      },
      {
        "es": "Toda la familia come aquí.",
        "en": "The whole family eats here."
      },
      {
        "es": "Mi familia llega pronto.",
        "en": "My family arrives soon."
      }
    ]
  },
  {
    "id": "padre",
    "label": "Padre",
    "kind": "word",
    "meaning": "Father.",
    "note": "Padre is a bit careful. At home people say papá.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi padre viene en camión.",
        "en": "My father comes by bus."
      },
      {
        "es": "Mi papá viene el domingo.",
        "en": "My dad comes on Sunday."
      },
      {
        "es": "Mis padres llegan mañana.",
        "en": "My parents arrive tomorrow."
      }
    ]
  },
  {
    "id": "madre",
    "label": "Madre",
    "kind": "word",
    "meaning": "Mother.",
    "note": "Madre is a bit careful. At home people say mamá.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi madre trabaja ese día.",
        "en": "My mother works that day."
      },
      {
        "es": "Mi mamá llega el domingo.",
        "en": "My mom arrives on Sunday."
      },
      {
        "es": "Mi hija se queda con mi madre.",
        "en": "My daughter stays with my mother."
      },
      {
        "es": "Mi madre viene el domingo.",
        "en": "My mother comes on Sunday."
      }
    ]
  },
  {
    "id": "hijo",
    "label": "Hijo",
    "kind": "word",
    "meaning": "Son.",
    "note": "Hijos can mean sons, or children of either gender.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi hijo se queda con mi abuela.",
        "en": "My son stays with my grandmother."
      },
      {
        "es": "Tienen dos hijos.",
        "en": "They have two children."
      }
    ]
  },
  {
    "id": "hija",
    "label": "Hija",
    "kind": "word",
    "meaning": "Daughter.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi hija tiene ocho años.",
        "en": "My daughter is eight."
      },
      {
        "es": "Su hija estudia aquí.",
        "en": "His daughter studies here."
      }
    ]
  },
  {
    "id": "esposa",
    "label": "Esposa",
    "kind": "word",
    "meaning": "Wife.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi esposa trabaja el domingo.",
        "en": "My wife works on Sunday."
      },
      {
        "es": "Voy con mi esposa.",
        "en": "I’m going with my wife."
      },
      {
        "es": "Su esposa se llama Laura.",
        "en": "His wife’s name is Laura."
      }
    ]
  },
  {
    "id": "esposo",
    "label": "Esposo",
    "kind": "word",
    "meaning": "Husband.",
    "note": "Marido is also common for husband.",
    "introducedIn": 9,
    "parentId": "esposa",
    "examples": [
      {
        "es": "Él es mi esposo.",
        "en": "He is my husband."
      },
      {
        "es": "Mi esposo trabaja hoy.",
        "en": "My husband is working today."
      }
    ]
  },
  {
    "id": "hermano",
    "label": "Hermano",
    "kind": "word",
    "meaning": "Brother.",
    "note": "Hermanos can mean siblings, not only brothers. Hermana is sister.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi hermano recoge a todos.",
        "en": "My brother picks everyone up."
      },
      {
        "es": "Mis hermanos llegan juntos.",
        "en": "My siblings arrive together."
      }
    ]
  },
  {
    "id": "gente",
    "label": "Gente",
    "kind": "word",
    "meaning": "People.",
    "note": "Gente is singular: hay mucha gente.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Hay mucha gente en la terminal.",
        "en": "There are a lot of people at the station."
      },
      {
        "es": "La gente ya se fue.",
        "en": "The people already left."
      },
      {
        "es": "Hay mucha gente.",
        "en": "There are a lot of people."
      }
    ]
  },
  {
    "id": "hombre",
    "label": "Hombre",
    "kind": "word",
    "meaning": "Man.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Un hombre preguntó por la salida.",
        "en": "A man asked about the exit."
      },
      {
        "es": "Ese hombre es mi tío.",
        "en": "That man is my uncle."
      }
    ]
  },
  {
    "id": "mujer",
    "label": "Mujer",
    "kind": "word",
    "meaning": "Woman.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Una mujer espera en la puerta.",
        "en": "A woman is waiting at the door."
      },
      {
        "es": "Esa mujer es mi jefa.",
        "en": "That woman is my boss."
      }
    ]
  },
  {
    "id": "abuelo",
    "label": "Abuelo",
    "kind": "word",
    "meaning": "Grandfather.",
    "note": "Abuela is grandmother. Abuelos can mean grandparents.",
    "introducedIn": 9,
    "examples": [
      {
        "es": "Mi abuelo vive en Puebla.",
        "en": "My grandfather lives in Puebla."
      },
      {
        "es": "Mi hijo se queda con mi abuela.",
        "en": "My son stays with my grandmother."
      },
      {
        "es": "Mi abuelo es mayor.",
        "en": "My grandfather is elderly."
      }
    ]
  },
  {
    "id": "hola",
    "label": "Hola",
    "kind": "phrase",
    "meaning": "Hi.",
    "note": "Use it to open a conversation.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Hola, ¿cómo estás?",
        "en": "Hi, how are you?"
      },
      {
        "es": "Hola, buen día.",
        "en": "Hi, good morning."
      },
      {
        "es": "Hola, buenos días.",
        "en": "Hi, good morning."
      }
    ]
  },
  {
    "id": "buenos-dias",
    "label": "Buenos días",
    "kind": "phrase",
    "meaning": "Good morning.",
    "note": "Use buenos días until about noon.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Hola, buenos días.",
        "en": "Hi, good morning."
      },
      {
        "es": "Buenos días, ¿cómo está?",
        "en": "Good morning, how are you?"
      },
      {
        "es": "Buenos días, señora.",
        "en": "Good morning, ma’am."
      }
    ]
  },
  {
    "id": "buenas-tardes",
    "label": "Buenas tardes",
    "kind": "phrase",
    "meaning": "Good afternoon.",
    "note": "Use buenas tardes after noon.",
    "introducedIn": 5,
    "parentId": "buenos-dias",
    "relatedIds": [],
    "examples": [
      {
        "es": "Buenas tardes.",
        "en": "Good afternoon."
      },
      {
        "es": "Buenas tardes, ¿cómo está?",
        "en": "Good afternoon, how are you?"
      }
    ]
  },
  {
    "id": "perdon",
    "label": "Perdón",
    "kind": "phrase",
    "meaning": "Sorry.",
    "note": "Perdón is the short sorry. Disculpe is more careful with a stranger.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [
      "disculpe",
      "lo-siento",
      "con-permiso"
    ],
    "examples": [
      {
        "es": "Perdón por llegar tarde.",
        "en": "Sorry for arriving late."
      },
      {
        "es": "Perdón, no te vi.",
        "en": "Sorry, I didn’t see you."
      },
      {
        "es": "Perdón, ¿dónde está el baño?",
        "en": "Sorry, where’s the bathroom?"
      },
      {
        "es": "Perdón, ¿qué hora es?",
        "en": "Sorry, what time is it?"
      },
      {
        "es": "Perdón, fue sin querer.",
        "en": "Sorry, it was an accident."
      }
    ]
  },
  {
    "id": "por-favor",
    "label": "Por favor",
    "kind": "phrase",
    "meaning": "Please.",
    "note": "It sounds natural at the end of a request.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Agua, por favor.",
        "en": "Water, please."
      },
      {
        "es": "Un café, por favor.",
        "en": "A coffee, please."
      },
      {
        "es": "¿Me ayudas, por favor?",
        "en": "Can you help me, please?"
      }
    ]
  },
  {
    "id": "claro",
    "label": "Claro",
    "kind": "word",
    "meaning": "Sure. Of course.",
    "note": "Claro is the everyday yes. Claro que sí is warmer. It is not only the adjective clear.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Claro.",
        "en": "Sure."
      },
      {
        "es": "Claro que sí.",
        "en": "Of course."
      }
    ]
  },
  {
    "id": "genial",
    "label": "Genial",
    "kind": "word",
    "meaning": "Great. Awesome.",
    "note": "Use it to react to good news or a plan you like.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "¡Qué genial!",
        "en": "That’s awesome!"
      },
      {
        "es": "¡Genial! Nos vemos el viernes.",
        "en": "Great! See you Friday."
      }
    ]
  },
  {
    "id": "suerte",
    "label": "Suerte",
    "kind": "word",
    "meaning": "Luck.",
    "note": "Suerte on its own is good luck. Tener suerte is to be lucky.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "¡Suerte hoy!",
        "en": "Good luck today!"
      },
      {
        "es": "Tengo mucha suerte.",
        "en": "I’m very lucky."
      },
      {
        "es": "Suerte.",
        "en": "Good luck."
      }
    ]
  },
  {
    "id": "adios",
    "label": "Adiós",
    "kind": "phrase",
    "meaning": "Goodbye.",
    "note": "Adiós is goodbye. Nos vemos is a casual see you.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Adiós, nos vemos.",
        "en": "Bye, see you."
      },
      {
        "es": "Adiós, nos vemos el viernes.",
        "en": "Bye, see you Friday."
      },
      {
        "es": "Adiós.",
        "en": "Goodbye."
      },
      {
        "es": "Suerte. Adiós.",
        "en": "Good luck. Bye."
      }
    ]
  },
  {
    "id": "gracias",
    "label": "Gracias",
    "kind": "phrase",
    "meaning": "Thank you.",
    "note": "Reply to gracias with no hay de qué.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Gracias. No hay de qué.",
        "en": "Thanks. Don’t mention it."
      },
      {
        "es": "Muchas gracias por el café.",
        "en": "Thank you very much for the coffee."
      }
    ]
  },
  {
    "id": "decir",
    "label": "Decir",
    "kind": "word",
    "meaning": "To say, or to tell.",
    "note": "Decir is irregular: digo, dices, dice. Dime is tell me.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Dime qué pasó.",
        "en": "Tell me what happened."
      },
      {
        "es": "Digo la verdad.",
        "en": "I tell the truth."
      },
      {
        "es": "¿Qué dices?",
        "en": "What are you saying?"
      }
    ]
  },
  {
    "id": "mirar",
    "label": "Mirar",
    "kind": "word",
    "meaning": "To look at.",
    "note": "Mirar is to look. Ver is to see.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Mira, no encuentro las llaves.",
        "en": "Look, I can’t find the keys."
      },
      {
        "es": "Estoy mirando el mapa.",
        "en": "I’m looking at the map."
      }
    ]
  },
  {
    "id": "encontrar",
    "label": "Encontrar",
    "kind": "word",
    "meaning": "To find.",
    "note": "The stem changes: encuentro, encuentras, encuentra.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "No encuentro el teléfono.",
        "en": "I can’t find the phone."
      },
      {
        "es": "¿Encontraste las llaves?",
        "en": "Did you find the keys?"
      }
    ]
  },
  {
    "id": "escuchar",
    "label": "Escuchar",
    "kind": "word",
    "meaning": "To listen.",
    "note": "Escuchar is to listen. Oír is to hear.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Escucha un momento.",
        "en": "Listen for a moment."
      },
      {
        "es": "No te escucho bien.",
        "en": "I can’t hear you well."
      }
    ]
  },
  {
    "id": "entrar",
    "label": "Entrar",
    "kind": "word",
    "meaning": "To go in.",
    "note": "In everyday Mexican Spanish, entrar a: entro a la cocina.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Entra a la cocina.",
        "en": "Go into the kitchen."
      },
      {
        "es": "Entré a la casa sin llaves.",
        "en": "I went into the house without keys."
      },
      {
        "es": "Entro a la oficina a las nueve.",
        "en": "I go into the office at nine."
      }
    ]
  },
  {
    "id": "buscar",
    "label": "Buscar",
    "kind": "word",
    "meaning": "To look for.",
    "note": "Buscar already includes for. Busco las llaves, not busco para las llaves.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Busca en la cocina.",
        "en": "Look in the kitchen."
      },
      {
        "es": "Estoy buscando mi celular.",
        "en": "I’m looking for my cell phone."
      },
      {
        "es": "Busco un departamento.",
        "en": "I’m looking for an apartment."
      }
    ]
  },
  {
    "id": "poner",
    "label": "Poner",
    "kind": "word",
    "meaning": "To put.",
    "note": "Poner is irregular: pongo, pones, pone. The tú command is pon.",
    "introducedIn": 7,
    "relatedIds": [
      "ponerse"
    ],
    "examples": [
      {
        "es": "Yo pongo el agua.",
        "en": "I’ll put the water on."
      },
      {
        "es": "Ponlo en la mesa.",
        "en": "Put it on the table."
      },
      {
        "es": "Pongo las llaves aquí.",
        "en": "I put the keys here."
      }
    ]
  },
  {
    "id": "ayudar",
    "label": "Ayudar",
    "kind": "word",
    "meaning": "To help.",
    "note": "Use ayudar con for the thing you’re helping with: Te ayudo con esto.",
    "introducedIn": 7,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Te ayudo con esto.",
        "en": "I’ll help you with this."
      },
      {
        "es": "¿Me ayudas con esto?",
        "en": "Can you help me with this?"
      },
      {
        "es": "¿Me ayudas, por favor?",
        "en": "Can you help me, please?"
      },
      {
        "es": "Ella me ayuda.",
        "en": "She helps me."
      },
      {
        "es": "Nosotros te ayudamos.",
        "en": "We’ll help you."
      },
      {
        "es": "Ellos nos ayudan.",
        "en": "They help us."
      }
    ]
  },
  {
    "id": "comprar",
    "label": "Comprar",
    "kind": "word",
    "meaning": "To buy.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Hay que comprar otras.",
        "en": "We have to buy others."
      },
      {
        "es": "Compré pan en la tienda.",
        "en": "I bought bread at the store."
      }
    ]
  },
  {
    "id": "comer",
    "label": "Comer",
    "kind": "word",
    "meaning": "To eat.",
    "introducedIn": 7,
    "examples": [
      {
        "es": "Luego comemos.",
        "en": "Then we eat."
      },
      {
        "es": "Como en casa.",
        "en": "I eat at home."
      }
    ]
  },
  {
    "id": "ropa",
    "label": "Ropa",
    "kind": "word",
    "meaning": "Clothes.",
    "note": "Ropa is singular: la ropa está limpia.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "Dejé la ropa en la cama.",
        "en": "I left the clothes on the bed."
      },
      {
        "es": "Tengo que lavar la ropa.",
        "en": "I have to wash the clothes."
      },
      {
        "es": "La ropa está en la cama.",
        "en": "The clothes are on the bed."
      }
    ]
  },
  {
    "id": "cama",
    "label": "Cama",
    "kind": "word",
    "meaning": "Bed.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "La cama es pequeña.",
        "en": "The bed is small."
      },
      {
        "es": "Ya me voy a la cama.",
        "en": "I’m going to bed now."
      }
    ]
  },
  {
    "id": "libro",
    "label": "Libro",
    "kind": "word",
    "meaning": "Book.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "El libro está en el baño.",
        "en": "The book is in the bathroom."
      },
      {
        "es": "Estoy leyendo un libro.",
        "en": "I’m reading a book."
      },
      {
        "es": "Compré un libro.",
        "en": "I bought a book."
      }
    ]
  },
  {
    "id": "bano",
    "label": "Baño",
    "kind": "word",
    "meaning": "Bathroom.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "Voy al baño.",
        "en": "I’m going to the bathroom."
      },
      {
        "es": "El baño está ocupado.",
        "en": "The bathroom is occupied."
      },
      {
        "es": "Cierra la puerta del baño.",
        "en": "Close the bathroom door."
      }
    ]
  },
  {
    "id": "comida",
    "label": "Comida",
    "kind": "word",
    "meaning": "Food, or a meal.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "La comida está en la mesa.",
        "en": "The food is on the table."
      },
      {
        "es": "¿Ya está la comida?",
        "en": "Is the food ready yet?"
      },
      {
        "es": "Necesito comprar comida.",
        "en": "I need to buy food."
      },
      {
        "es": "La comida está adentro.",
        "en": "The food is inside."
      }
    ]
  },
  {
    "id": "telefono",
    "label": "Teléfono",
    "kind": "word",
    "meaning": "Phone.",
    "note": "Teléfono is the general word. For a mobile, people usually say celular.",
    "introducedIn": 10,
    "relatedIds": [
      "celular"
    ],
    "examples": [
      {
        "es": "¿Me pasas el teléfono?",
        "en": "Can you pass me the phone?"
      },
      {
        "es": "El teléfono está sonando.",
        "en": "The phone is ringing."
      },
      {
        "es": "¿Dónde está mi teléfono?",
        "en": "Where is my phone?"
      }
    ]
  },
  {
    "id": "celular",
    "label": "Celular",
    "kind": "word",
    "meaning": "Cell phone.",
    "introducedIn": 10,
    "parentId": "telefono",
    "examples": [
      {
        "es": "El celular no tiene batería.",
        "en": "The phone has no battery."
      },
      {
        "es": "Dejé el celular en el carro.",
        "en": "I left the cell phone in the car."
      }
    ]
  },
  {
    "id": "tienda",
    "label": "Tienda",
    "kind": "word",
    "meaning": "Store.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "Voy a la tienda.",
        "en": "I’m going to the store."
      },
      {
        "es": "La tienda cierra a las nueve.",
        "en": "The store closes at nine."
      },
      {
        "es": "La tienda abre a las nueve.",
        "en": "The store opens at nine."
      },
      {
        "es": "La tienda cierra pronto.",
        "en": "The store closes soon."
      }
    ]
  },
  {
    "id": "escuela",
    "label": "Escuela",
    "kind": "word",
    "meaning": "School.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "Luego voy a la escuela.",
        "en": "Then I’m going to the school."
      },
      {
        "es": "Mis hijos van a la escuela.",
        "en": "My kids go to school."
      },
      {
        "es": "Mi hija sale de la escuela a las dos.",
        "en": "My daughter leaves school at two."
      }
    ]
  },
  {
    "id": "carro",
    "label": "Carro",
    "kind": "word",
    "meaning": "Car.",
    "note": "Carro is the everyday word in Mexico.",
    "introducedIn": 10,
    "examples": [
      {
        "es": "El carro está afuera.",
        "en": "The car is outside."
      },
      {
        "es": "Voy en carro.",
        "en": "I’m going by car."
      },
      {
        "es": "El carro es nuevo.",
        "en": "The car is new."
      },
      {
        "es": "Busco el carro.",
        "en": "I’m looking for the car."
      }
    ]
  },
  {
    "id": "coche",
    "label": "Coche",
    "kind": "word",
    "meaning": "Car.",
    "note": "Coche is understood in Mexico and more common in Spain. Carro is what you will hear more in Mexico City.",
    "introducedIn": 10,
    "parentId": "carro",
    "examples": [
      {
        "es": "El coche está en la calle.",
        "en": "The car is on the street."
      },
      {
        "es": "Dejé el coche en el estacionamiento.",
        "en": "I left the car in the parking lot."
      }
    ]
  },
  {
    "id": "puerta",
    "label": "Puerta",
    "kind": "word",
    "meaning": "Door.",
    "note": "La puerta means “the door.”",
    "introducedIn": 10,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "¿Dónde está la puerta del baño?",
        "en": "Where’s the bathroom door?"
      },
      {
        "es": "La puerta está abierta.",
        "en": "The door is open."
      },
      {
        "es": "¿Le detengo la puerta?",
        "en": "Do you want me to hold the door for you?"
      }
    ]
  },
  {
    "id": "demasiado",
    "label": "Demasiado",
    "kind": "word",
    "meaning": "Too. Too much.",
    "note": "Demasiado caliente is too hot. Muy caliente is very hot.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "El café está demasiado caliente.",
        "en": "The coffee is too hot."
      },
      {
        "es": "Hay demasiada gente.",
        "en": "There are too many people."
      },
      {
        "es": "Está demasiado caro.",
        "en": "It’s too expensive."
      },
      {
        "es": "Está demasiado lejos.",
        "en": "It’s too far."
      }
    ]
  },
  {
    "id": "minuto",
    "label": "Minuto",
    "kind": "word",
    "meaning": "Minute.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Espera un minuto.",
        "en": "Wait a minute."
      },
      {
        "es": "Llego en cinco minutos.",
        "en": "I’ll be there in five minutes."
      }
    ]
  },
  {
    "id": "siempre",
    "label": "Siempre",
    "kind": "word",
    "meaning": "Always.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Siempre pido el de olla.",
        "en": "I always order the pot coffee."
      },
      {
        "es": "Siempre llego temprano.",
        "en": "I always arrive early."
      },
      {
        "es": "Siempre espero un minuto.",
        "en": "I always wait a minute."
      }
    ]
  },
  {
    "id": "todavia",
    "label": "Todavía",
    "kind": "word",
    "meaning": "Still. Yet.",
    "note": "Todavía no means still not, or not yet.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Todavía no llega.",
        "en": "It still hasn’t arrived."
      },
      {
        "es": "Todavía estoy aquí.",
        "en": "I’m still here."
      },
      {
        "es": "Todavía no estoy listo.",
        "en": "I’m not ready yet."
      }
    ]
  },
  {
    "id": "tampoco",
    "label": "Tampoco",
    "kind": "word",
    "meaning": "Neither. Not either.",
    "note": "Tampoco is the negative of también.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Tampoco quiero ese.",
        "en": "I don’t want that one either."
      },
      {
        "es": "Yo tampoco.",
        "en": "Me neither."
      },
      {
        "es": "Tampoco es de día.",
        "en": "It isn’t daytime either."
      }
    ]
  },
  {
    "id": "bastante",
    "label": "Bastante",
    "kind": "word",
    "meaning": "Quite. Enough.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Está bastante lejos.",
        "en": "It’s pretty far."
      },
      {
        "es": "Hay bastante comida.",
        "en": "There’s plenty of food."
      }
    ]
  },
  {
    "id": "ademas",
    "label": "Además",
    "kind": "word",
    "meaning": "Besides. Also.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Además, cierra pronto.",
        "en": "Besides, it closes soon."
      },
      {
        "es": "Además, no tengo efectivo.",
        "en": "Besides, I don’t have cash."
      }
    ]
  },
  {
    "id": "pronto",
    "label": "Pronto",
    "kind": "word",
    "meaning": "Soon.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Llego pronto.",
        "en": "I’ll arrive soon."
      },
      {
        "es": "Nos vemos pronto.",
        "en": "See you soon."
      }
    ]
  },
  {
    "id": "arriba",
    "label": "Arriba",
    "kind": "word",
    "meaning": "Up. Upstairs.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "El baño está arriba.",
        "en": "The bathroom is upstairs."
      },
      {
        "es": "Mira hacia arriba.",
        "en": "Look up."
      }
    ]
  },
  {
    "id": "derecha",
    "label": "Derecha",
    "kind": "word",
    "meaning": "Right.",
    "note": "A la derecha is on the right.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Está a la derecha.",
        "en": "It’s on the right."
      },
      {
        "es": "Sigue derecho y luego a la derecha.",
        "en": "Go straight and then to the right."
      },
      {
        "es": "El baño está a la derecha.",
        "en": "The bathroom is on the right."
      }
    ]
  },
  {
    "id": "izquierda",
    "label": "Izquierda",
    "kind": "word",
    "meaning": "Left.",
    "note": "A la izquierda is on the left.",
    "introducedIn": 8,
    "parentId": "derecha",
    "examples": [
      {
        "es": "Gira a la izquierda.",
        "en": "Turn left."
      },
      {
        "es": "La tienda está a la izquierda.",
        "en": "The store is on the left."
      }
    ]
  },
  {
    "id": "adentro",
    "label": "Adentro",
    "kind": "word",
    "meaning": "Inside.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "La caja está adentro.",
        "en": "The register is inside."
      },
      {
        "es": "Pasa adentro, por favor.",
        "en": "Come inside, please."
      }
    ]
  },
  {
    "id": "afuera",
    "label": "Afuera",
    "kind": "word",
    "meaning": "Outside.",
    "introducedIn": 8,
    "parentId": "adentro",
    "examples": [
      {
        "es": "No está afuera.",
        "en": "It isn’t outside."
      },
      {
        "es": "Te espero afuera.",
        "en": "I’ll wait for you outside."
      }
    ]
  },
  {
    "id": "ultimo",
    "label": "Último",
    "kind": "word",
    "meaning": "Last, or latest.",
    "note": "Último usually comes before the noun: la última vez.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "Es la última vez.",
        "en": "It’s the last time."
      },
      {
        "es": "El último tren sale a las once.",
        "en": "The last train leaves at eleven."
      },
      {
        "es": "La última semana fue difícil.",
        "en": "Last week was difficult."
      },
      {
        "es": "La última vez el café estaba malo.",
        "en": "Last time the coffee was bad."
      }
    ]
  },
  {
    "id": "malo",
    "label": "Malo",
    "kind": "word",
    "meaning": "Bad.",
    "note": "Malo becomes mal before a masculine singular noun: mal tiempo.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "La comida estaba mala.",
        "en": "The food was bad."
      },
      {
        "es": "Hace mal tiempo.",
        "en": "The weather is bad."
      }
    ]
  },
  {
    "id": "segundo",
    "label": "Segundo",
    "kind": "word",
    "meaning": "Second.",
    "note": "Segundo is second in order. It can also mean a second of time.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "Pedí el segundo.",
        "en": "I ordered the second one."
      },
      {
        "es": "Espera un segundo.",
        "en": "Wait a second."
      }
    ]
  },
  {
    "id": "correcto",
    "label": "Correcto",
    "kind": "word",
    "meaning": "Correct. Right.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "La respuesta es correcta.",
        "en": "The answer is correct."
      },
      {
        "es": "Sí, es correcto.",
        "en": "Yes, that’s correct."
      },
      {
        "es": "Está correcto.",
        "en": "It’s correct."
      }
    ]
  },
  {
    "id": "bonito",
    "label": "Bonito",
    "kind": "word",
    "meaning": "Pretty.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "El vaso es bonito.",
        "en": "The glass is pretty."
      },
      {
        "es": "La casa es bonita.",
        "en": "The house is pretty."
      }
    ]
  },
  {
    "id": "proximo",
    "label": "Próximo",
    "kind": "word",
    "meaning": "Next.",
    "note": "Próximo usually comes before the noun: la próxima semana.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "La próxima semana vuelvo.",
        "en": "Next week I’ll come back."
      },
      {
        "es": "El próximo mes nos mudamos.",
        "en": "Next month we’re moving."
      },
      {
        "es": "Nos vemos la próxima semana.",
        "en": "See you next week."
      }
    ]
  },
  {
    "id": "perfecto",
    "label": "Perfecto",
    "kind": "word",
    "meaning": "Perfect.",
    "note": "In a shop or cafe, el trato can mean the way they treated you.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "El trato fue perfecto.",
        "en": "The service was perfect."
      },
      {
        "es": "Perfecto, nos vemos ahí.",
        "en": "Perfect, see you there."
      }
    ]
  },
  {
    "id": "tranquilo",
    "label": "Tranquilo",
    "kind": "word",
    "meaning": "Calm.",
    "note": "Tranquilo can also mean don’t worry.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "El lugar está tranquilo.",
        "en": "The place is calm."
      },
      {
        "es": "Ella está tranquila.",
        "en": "She is calm."
      },
      {
        "es": "Tranquilo, no pasa nada.",
        "en": "Don’t worry, it’s fine."
      },
      {
        "es": "Quédate tranquila.",
        "en": "Stay calm."
      }
    ]
  },
  {
    "id": "hermoso",
    "label": "Hermoso",
    "kind": "word",
    "meaning": "Beautiful.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "La taza es hermosa.",
        "en": "The cup is beautiful."
      },
      {
        "es": "El parque es hermoso.",
        "en": "The park is beautiful."
      }
    ]
  },
  {
    "id": "junto",
    "label": "Junto",
    "kind": "word",
    "meaning": "Together.",
    "note": "Juntos means together. It is not the noun junta, a meeting.",
    "introducedIn": 13,
    "examples": [
      {
        "es": "Vinimos juntos.",
        "en": "We came together."
      },
      {
        "es": "Vamos juntos.",
        "en": "Let’s go together."
      },
      {
        "es": "Llegamos juntos.",
        "en": "We arrived together."
      }
    ]
  },
  {
    "id": "negro",
    "label": "Negro",
    "kind": "word",
    "meaning": "Black.",
    "note": "Colors follow the noun and agree: una camisa negra.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "Quiero la camisa negra.",
        "en": "I want the black shirt."
      },
      {
        "es": "El carro es negro.",
        "en": "The car is black."
      },
      {
        "es": "Tengo un carro negro.",
        "en": "I have a black car."
      }
    ]
  },
  {
    "id": "blanco",
    "label": "Blanco",
    "kind": "word",
    "meaning": "White.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "No la blanca.",
        "en": "Not the white one."
      },
      {
        "es": "Quiero el pan blanco.",
        "en": "I want the white bread."
      }
    ]
  },
  {
    "id": "rojo",
    "label": "Rojo",
    "kind": "word",
    "meaning": "Red.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "La roja es más larga.",
        "en": "The red one is longer."
      },
      {
        "es": "El semáforo está en rojo.",
        "en": "The light is red."
      }
    ]
  },
  {
    "id": "largo",
    "label": "Largo",
    "kind": "word",
    "meaning": "Long.",
    "note": "Largo is long. A person’s height uses alto, not largo.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "La calle es larga.",
        "en": "The street is long."
      },
      {
        "es": "El día fue muy largo.",
        "en": "The day was very long."
      }
    ]
  },
  {
    "id": "especial",
    "label": "Especial",
    "kind": "word",
    "meaning": "Special.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "Es un café especial.",
        "en": "It’s a special coffee."
      },
      {
        "es": "Hoy es un día especial.",
        "en": "Today is a special day."
      }
    ]
  },
  {
    "id": "interesante",
    "label": "Interesante",
    "kind": "word",
    "meaning": "Interesting.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "Es una pregunta interesante.",
        "en": "It’s an interesting question."
      },
      {
        "es": "El libro está interesante.",
        "en": "The book is interesting."
      }
    ]
  },
  {
    "id": "pobre",
    "label": "Pobre",
    "kind": "word",
    "meaning": "Poor.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "El barrio no es pobre.",
        "en": "The neighborhood isn’t poor."
      },
      {
        "es": "Pobre, se le olvidó.",
        "en": "Poor thing, he forgot."
      }
    ]
  },
  {
    "id": "peor",
    "label": "Peor",
    "kind": "word",
    "meaning": "Worse. Worst.",
    "note": "Peor is worse. Mejor is better.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "Hoy el café está peor.",
        "en": "Today the coffee is worse."
      },
      {
        "es": "Esto es peor de lo que pensé.",
        "en": "This is worse than I thought."
      },
      {
        "es": "Este café está peor que el de ayer.",
        "en": "This coffee is worse than yesterday’s."
      }
    ]
  },
  {
    "id": "abierto",
    "label": "Abierto",
    "kind": "word",
    "meaning": "Open.",
    "note": "A place that is open takes estar: la tienda está abierta.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "La tienda está abierta.",
        "en": "The store is open."
      },
      {
        "es": "El banco está abierto.",
        "en": "The bank is open."
      }
    ]
  },
  {
    "id": "cerrado",
    "label": "Cerrado",
    "kind": "word",
    "meaning": "Closed.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "A las ocho está cerrada.",
        "en": "At eight it’s closed."
      },
      {
        "es": "El banco ya está cerrado.",
        "en": "The bank is already closed."
      },
      {
        "es": "La puerta está cerrada.",
        "en": "The door is closed."
      }
    ]
  },
  {
    "id": "duro",
    "label": "Duro",
    "kind": "word",
    "meaning": "Hard.",
    "note": "Duro is hard to the touch. A hard day is un día duro.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "El pan está duro.",
        "en": "The bread is hard."
      },
      {
        "es": "Fue un día duro.",
        "en": "It was a hard day."
      }
    ]
  },
  {
    "id": "lindo",
    "label": "Lindo",
    "kind": "word",
    "meaning": "Pretty. Lovely.",
    "note": "Lindo is very common in Mexico.",
    "introducedIn": 14,
    "examples": [
      {
        "es": "Qué día tan lindo.",
        "en": "What a lovely day."
      },
      {
        "es": "Qué casa tan linda.",
        "en": "What a pretty house."
      },
      {
        "es": "Qué vestido tan lindo.",
        "en": "What a pretty dress."
      }
    ]
  },
  {
    "id": "divertido",
    "label": "Divertido",
    "kind": "word",
    "meaning": "Fun.",
    "note": "Divertida matches película.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "La película es divertida.",
        "en": "The movie is fun."
      },
      {
        "es": "El juego está divertido.",
        "en": "The game is fun."
      },
      {
        "es": "La fiesta fue divertida.",
        "en": "The party was fun."
      }
    ]
  },
  {
    "id": "gracioso",
    "label": "Gracioso",
    "kind": "word",
    "meaning": "Funny.",
    "note": "Gracioso is the person who makes you laugh.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Mi hermano es gracioso.",
        "en": "My brother is funny."
      },
      {
        "es": "Mi hermana es graciosa.",
        "en": "My sister is funny."
      }
    ]
  },
  {
    "id": "amable",
    "label": "Amable",
    "kind": "word",
    "meaning": "Kind.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "La señora es muy amable.",
        "en": "The woman is very kind."
      },
      {
        "es": "El mesero fue muy amable.",
        "en": "The waiter was very kind."
      },
      {
        "es": "El mesero es amable.",
        "en": "The waiter is kind."
      }
    ]
  },
  {
    "id": "inteligente",
    "label": "Inteligente",
    "kind": "word",
    "meaning": "Smart.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Es una pregunta inteligente.",
        "en": "It’s a smart question."
      },
      {
        "es": "Tu hijo es muy inteligente.",
        "en": "Your son is very smart."
      }
    ]
  },
  {
    "id": "horrible",
    "label": "Horrible",
    "kind": "word",
    "meaning": "Horrible.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "El tráfico está horrible.",
        "en": "The traffic is horrible."
      },
      {
        "es": "La película estuvo horrible.",
        "en": "The movie was horrible."
      }
    ]
  },
  {
    "id": "terrible",
    "label": "Terrible",
    "kind": "word",
    "meaning": "Terrible.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Tuve un día terrible.",
        "en": "I had a terrible day."
      },
      {
        "es": "Hace un frío terrible.",
        "en": "It’s terribly cold."
      }
    ]
  },
  {
    "id": "excelente",
    "label": "Excelente",
    "kind": "word",
    "meaning": "Excellent.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "El servicio fue excelente.",
        "en": "The service was excellent."
      },
      {
        "es": "La comida estuvo excelente.",
        "en": "The food was excellent."
      },
      {
        "es": "El plan es excelente.",
        "en": "The plan is excellent."
      }
    ]
  },
  {
    "id": "fantastico",
    "label": "Fantástico",
    "kind": "word",
    "meaning": "Fantastic.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Qué idea tan fantástica.",
        "en": "What a fantastic idea."
      },
      {
        "es": "El concierto fue fantástico.",
        "en": "The concert was fantastic."
      }
    ]
  },
  {
    "id": "maravilloso",
    "label": "Maravilloso",
    "kind": "word",
    "meaning": "Wonderful.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Fue un viaje maravilloso.",
        "en": "It was a wonderful trip."
      },
      {
        "es": "Qué noticia tan maravillosa.",
        "en": "What wonderful news."
      },
      {
        "es": "Qué día tan maravilloso.",
        "en": "What a wonderful day."
      }
    ]
  },
  {
    "id": "siguiente",
    "label": "Siguiente",
    "kind": "word",
    "meaning": "Next. Following.",
    "note": "Siguiente usually comes before the noun.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "La siguiente calle es Reforma.",
        "en": "The next street is Reforma."
      },
      {
        "es": "El siguiente es el mío.",
        "en": "The next one is mine."
      },
      {
        "es": "La siguiente pregunta es fácil.",
        "en": "The next question is easy."
      }
    ]
  },
  {
    "id": "agradable",
    "label": "Agradable",
    "kind": "word",
    "meaning": "Pleasant.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "La tarde está agradable.",
        "en": "The afternoon is pleasant."
      },
      {
        "es": "Es una persona agradable.",
        "en": "He’s a pleasant person."
      }
    ]
  },
  {
    "id": "simple",
    "label": "Simple",
    "kind": "word",
    "meaning": "Simple.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Es una receta simple.",
        "en": "It’s a simple recipe."
      },
      {
        "es": "Es un cambio simple.",
        "en": "It’s a simple change."
      }
    ]
  },
  {
    "id": "precioso",
    "label": "Precioso",
    "kind": "word",
    "meaning": "Lovely.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Qué lugar tan precioso.",
        "en": "What a lovely place."
      },
      {
        "es": "Qué vestido tan precioso.",
        "en": "What a lovely dress."
      }
    ]
  },
  {
    "id": "tonto",
    "label": "Tonto",
    "kind": "word",
    "meaning": "Silly.",
    "note": "Tonto is blunt.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "No seas tonto.",
        "en": "Don’t be silly."
      },
      {
        "es": "No seas tonta.",
        "en": "Don’t be silly."
      }
    ]
  },
  {
    "id": "preparado",
    "label": "Preparado",
    "kind": "word",
    "meaning": "Prepared. Ready.",
    "note": "Estar preparado means ready.",
    "introducedIn": 15,
    "examples": [
      {
        "es": "Ya estoy preparado.",
        "en": "I’m ready now."
      },
      {
        "es": "Ella ya está preparada.",
        "en": "She’s already ready."
      },
      {
        "es": "Estoy preparada.",
        "en": "I’m ready."
      }
    ]
  },
  {
    "id": "muerto",
    "label": "Muerto",
    "kind": "word",
    "meaning": "Dead. Exhausted.",
    "note": "Estoy muerto de cansancio means I’m exhausted.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Estoy muerto de cansancio.",
        "en": "I’m dead tired."
      },
      {
        "es": "Estoy muerta de cansancio.",
        "en": "I’m dead tired."
      }
    ]
  },
  {
    "id": "querido",
    "label": "Querido",
    "kind": "word",
    "meaning": "Dear.",
    "note": "Querida opens a note to a woman.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Querida Ana, gracias por esperar.",
        "en": "Dear Ana, thanks for waiting."
      },
      {
        "es": "Querido Luis, gracias por venir.",
        "en": "Dear Luis, thanks for coming."
      }
    ]
  },
  {
    "id": "verdadero",
    "label": "Verdadero",
    "kind": "word",
    "meaning": "True. Real.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Esa es la verdadera razón.",
        "en": "That is the real reason."
      },
      {
        "es": "Ese es su verdadero nombre.",
        "en": "That is his real name."
      }
    ]
  },
  {
    "id": "capaz",
    "label": "Capaz",
    "kind": "word",
    "meaning": "Able. Capable.",
    "note": "Capaz de + infinitive.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Ella es capaz de hacerlo.",
        "en": "She is able to do it."
      },
      {
        "es": "Soy capaz de hacerlo solo.",
        "en": "I’m able to do it myself."
      }
    ]
  },
  {
    "id": "peligroso",
    "label": "Peligroso",
    "kind": "word",
    "meaning": "Dangerous.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Esa calle es peligrosa de noche.",
        "en": "That street is dangerous at night."
      },
      {
        "es": "Ese perro es peligroso.",
        "en": "That dog is dangerous."
      },
      {
        "es": "El barrio es peligroso de noche.",
        "en": "The neighborhood is dangerous at night."
      }
    ]
  },
  {
    "id": "perdido",
    "label": "Perdido",
    "kind": "word",
    "meaning": "Lost.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Estoy perdido.",
        "en": "I’m lost."
      },
      {
        "es": "Estoy perdida.",
        "en": "I’m lost."
      }
    ]
  },
  {
    "id": "equivocado",
    "label": "Equivocado",
    "kind": "word",
    "meaning": "Wrong. Mistaken.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Estás equivocado.",
        "en": "You’re wrong."
      },
      {
        "es": "Estás equivocada.",
        "en": "You’re wrong."
      },
      {
        "es": "Creo que estás equivocada.",
        "en": "I think you’re wrong."
      }
    ]
  },
  {
    "id": "falso",
    "label": "Falso",
    "kind": "word",
    "meaning": "False. Fake.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Ese billete es falso.",
        "en": "That bill is fake."
      },
      {
        "es": "Esa noticia es falsa.",
        "en": "That news is false."
      }
    ]
  },
  {
    "id": "orgulloso",
    "label": "Orgulloso",
    "kind": "word",
    "meaning": "Proud.",
    "note": "Orgulloso de.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Estoy orgulloso de ti.",
        "en": "I’m proud of you."
      },
      {
        "es": "Estoy orgullosa de ti.",
        "en": "I’m proud of you."
      }
    ]
  },
  {
    "id": "propio",
    "label": "Propio",
    "kind": "word",
    "meaning": "Own.",
    "note": "Propio usually comes before the noun.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Tengo mi propio carro.",
        "en": "I have my own car."
      },
      {
        "es": "Tiene su propia casa.",
        "en": "She has her own house."
      },
      {
        "es": "Es mi propia decisión.",
        "en": "It’s my own decision."
      }
    ]
  },
  {
    "id": "humano",
    "label": "Humano",
    "kind": "word",
    "meaning": "Human.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Es un error humano.",
        "en": "It’s a human error."
      },
      {
        "es": "Es una reacción humana.",
        "en": "It’s a human reaction."
      }
    ]
  },
  {
    "id": "oficial",
    "label": "Oficial",
    "kind": "word",
    "meaning": "Official.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Todavía no es oficial.",
        "en": "It isn’t official yet."
      },
      {
        "es": "Ya salió la lista oficial.",
        "en": "The official list is already out."
      },
      {
        "es": "La noticia ya es oficial.",
        "en": "The news is official now."
      }
    ]
  },
  {
    "id": "publico",
    "label": "Público",
    "kind": "word",
    "meaning": "Public.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Nos vemos en un lugar público.",
        "en": "We’ll meet in a public place."
      },
      {
        "es": "Es un parque público.",
        "en": "It’s a public park."
      }
    ]
  },
  {
    "id": "estupido",
    "label": "Estúpido",
    "kind": "word",
    "meaning": "Stupid.",
    "note": "Estúpido is blunt.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Fue un error estúpido.",
        "en": "It was a stupid mistake."
      },
      {
        "es": "No seas estúpida.",
        "en": "Don’t be stupid."
      }
    ]
  },
  {
    "id": "idiota",
    "label": "Idiota",
    "kind": "word",
    "meaning": "Idiotic.",
    "note": "Idiota is blunt.",
    "introducedIn": 16,
    "examples": [
      {
        "es": "Qué comentario tan idiota.",
        "en": "What an idiotic comment."
      },
      {
        "es": "No seas idiota.",
        "en": "Don’t be an idiot."
      }
    ]
  },
  {
    "id": "con-permiso",
    "label": "Con permiso",
    "kind": "phrase",
    "meaning": "Excuse me. Coming through.",
    "note": "Say con permiso before you pass someone or enter a space. It is not an apology for a bump.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [
      "perdon",
      "disculpe",
      "lo-siento"
    ],
    "examples": [
      {
        "es": "Con permiso, ¿me deja pasar?",
        "en": "Excuse me, can I get by?"
      },
      {
        "es": "Con permiso, vamos a pasar.",
        "en": "Excuse us, we’re coming through."
      },
      {
        "es": "Con permiso.",
        "en": "Excuse me. Coming through."
      }
    ]
  },
  {
    "id": "lo-siento",
    "label": "Lo siento",
    "kind": "phrase",
    "meaning": "I’m sorry.",
    "note": "Lo siento expresses regret. Perdón is the quick sorry after a bump or an interruption.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [
      "perdon",
      "disculpe",
      "con-permiso"
    ],
    "examples": [
      {
        "es": "Lo siento, llegué tarde.",
        "en": "I’m sorry, I arrived late."
      },
      {
        "es": "Lo siento mucho.",
        "en": "I’m very sorry."
      },
      {
        "es": "Lo siento, no pude ir.",
        "en": "I’m sorry, I couldn’t go."
      }
    ]
  },
  {
    "id": "disculpe",
    "label": "Disculpe",
    "kind": "phrase",
    "meaning": "Excuse me.",
    "note": "Disculpe is the polite usted form. It can open a request or follow a small mistake.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [
      "disculpa",
      "con-permiso",
      "lo-siento"
    ],
    "examples": [
      {
        "es": "Disculpe, no lo vi.",
        "en": "Excuse me, I didn’t see you."
      },
      {
        "es": "Disculpe, ¿me deja pasar?",
        "en": "Excuse me, can I get by?"
      }
    ]
  },
  {
    "id": "disculpa",
    "label": "Disculpa",
    "kind": "phrase",
    "meaning": "Sorry. Excuse me.",
    "note": "Disculpa is the tú form.",
    "introducedIn": 6,
    "parentId": "disculpe",
    "relatedIds": [],
    "examples": [
      {
        "es": "Disculpa, ¿me dejas pasar?",
        "en": "Sorry, can you let me by?"
      },
      {
        "es": "Disculpa, ¿qué hora es?",
        "en": "Sorry, what time is it?"
      }
    ]
  },
  {
    "id": "me-deja-pasar",
    "label": "¿Me deja pasar?",
    "kind": "phrase",
    "meaning": "Can I get by? Will you let me pass?",
    "note": "¿Me deja pasar? is usted. ¿Me dejas pasar? is tú. ¿Puedo pasar? also works.",
    "introducedIn": 6,
    "parentId": "con-permiso",
    "relatedIds": [],
    "examples": [
      {
        "es": "Con permiso, ¿me deja pasar?",
        "en": "Excuse me, can I get by?"
      },
      {
        "es": "¿Puedo pasar?",
        "en": "Can I get by?"
      }
    ]
  },
  {
    "id": "detener-puerta",
    "label": "¿Le detengo la puerta?",
    "kind": "phrase",
    "meaning": "Do you want me to hold the door for you?",
    "note": "Le is for usted. ¿Te detengo la puerta? is for tú. To offer to open it, say ¿Le abro la puerta?",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "¿Le detengo la puerta?",
        "en": "Do you want me to hold the door for you?"
      },
      {
        "es": "¿Te detengo la puerta?",
        "en": "Want me to hold the door?"
      }
    ]
  },
  {
    "id": "adelante",
    "label": "Adelante",
    "kind": "phrase",
    "meaning": "Go ahead.",
    "note": "Adelante lets the other person go first, through a door or into a room.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Adelante.",
        "en": "Go ahead."
      },
      {
        "es": "Adelante, pasa.",
        "en": "Go ahead, come in."
      }
    ]
  },
  {
    "id": "pase-usted",
    "label": "Pase usted",
    "kind": "phrase",
    "meaning": "After you.",
    "note": "Use it with someone you address as usted.",
    "introducedIn": 6,
    "parentId": "adelante",
    "relatedIds": [],
    "examples": [
      {
        "es": "Pase usted.",
        "en": "After you."
      },
      {
        "es": "Pase usted primero.",
        "en": "You go first."
      }
    ]
  },
  {
    "id": "despues-de-usted",
    "label": "Después de usted",
    "kind": "phrase",
    "meaning": "After you.",
    "note": "Say this when you want the other person to go first.",
    "introducedIn": 6,
    "parentId": "adelante",
    "relatedIds": [],
    "examples": [
      {
        "es": "Después de usted.",
        "en": "After you."
      },
      {
        "es": "No, después de usted.",
        "en": "No, after you."
      }
    ]
  },
  {
    "id": "no-pasa-nada",
    "label": "No pasa nada",
    "kind": "phrase",
    "meaning": "It’s fine. No harm done.",
    "note": "No pasa nada is the usual answer to a small sorry.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "No pasa nada.",
        "en": "It’s fine. No harm done."
      },
      {
        "es": "No pasa nada, de verdad.",
        "en": "It’s fine, really."
      }
    ]
  },
  {
    "id": "fue-sin-querer",
    "label": "Fue sin querer",
    "kind": "phrase",
    "meaning": "It was an accident.",
    "note": "Sin querer means you did not mean to do it.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Perdón, fue sin querer.",
        "en": "Sorry, it was an accident."
      },
      {
        "es": "Fue sin querer. Lo siento.",
        "en": "It was an accident. I’m sorry."
      },
      {
        "es": "Fue sin querer.",
        "en": "It was an accident."
      },
      {
        "es": "Fue sin querer. ¿Estás bien?",
        "en": "It was an accident. Are you okay?"
      }
    ]
  },
  {
    "id": "cuidado",
    "label": "Cuidado",
    "kind": "phrase",
    "meaning": "Careful.",
    "note": "Use cuidado con to say what to watch out for.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Cuidado.",
        "en": "Careful."
      },
      {
        "es": "Cuidado con la puerta.",
        "en": "Watch out for the door."
      },
      {
        "es": "Hay que tener cuidado.",
        "en": "You have to be careful."
      }
    ]
  },
  {
    "id": "no-se-preocupe",
    "label": "No se preocupe",
    "kind": "phrase",
    "meaning": "Don’t worry.",
    "note": "No se preocupe is usted. No te preocupes is tú.",
    "introducedIn": 6,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "No se preocupe.",
        "en": "Don’t worry."
      },
      {
        "es": "No te preocupes.",
        "en": "Don’t worry."
      },
      {
        "es": "No te preocupes, todo está bien.",
        "en": "Don’t worry, everything’s fine."
      }
    ]
  },
  {
    "id": "a-menos-que",
    "label": "A menos que",
    "kind": "phrase",
    "meaning": "Unless.",
    "note": "The verb after a menos que is always subjunctive. Unless is still open, so Spanish does not state it as a fact.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "No salgo a menos que me avisen.",
        "en": "I’m not leaving unless they let me know."
      },
      {
        "es": "A menos que llueva, nos vemos en el parque.",
        "en": "Unless it rains, we’ll meet in the park."
      },
      {
        "es": "No firmo a menos que lo lea.",
        "en": "I won’t sign unless I read it."
      }
    ]
  },
  {
    "id": "al-menos",
    "label": "Al menos",
    "kind": "phrase",
    "meaning": "At least.",
    "note": "Al menos softens bad news: at least this part is true.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "Al menos llegamos a tiempo.",
        "en": "At least we arrived on time."
      },
      {
        "es": "Al menos sé dónde está.",
        "en": "At least I know where it is."
      },
      {
        "es": "Al menos llegamos.",
        "en": "At least we arrived."
      }
    ]
  },
  {
    "id": "desde-ya",
    "label": "Desde ya",
    "kind": "phrase",
    "meaning": "Thanks in advance.",
    "note": "Desde ya, muchas gracias is a thanks-in-advance you will hear, especially in Argentina and Uruguay. In Mexico the usual form is gracias de antemano.",
    "introducedIn": 60,
    "relatedIds": [
      "gracias-de-antemano"
    ],
    "examples": [
      {
        "es": "Desde ya, muchas gracias.",
        "en": "Thanks so much in advance."
      },
      {
        "es": "Desde ya, te agradezco.",
        "en": "Thank you in advance."
      },
      {
        "es": "Desde ya, gracias.",
        "en": "Thanks in advance."
      },
      {
        "es": "Gracias de antemano por tu ayuda.",
        "en": "Thanks in advance for your help."
      }
    ]
  },
  {
    "id": "gracias-de-antemano",
    "label": "Gracias de antemano",
    "kind": "phrase",
    "meaning": "Thanks in advance. The usual Mexican form.",
    "note": "Use gracias de antemano or de antemano, gracias when you thank someone before they help.",
    "introducedIn": 60,
    "parentId": "desde-ya",
    "relatedIds": [
      "desde-ya"
    ],
    "examples": [
      {
        "es": "Gracias de antemano por tu ayuda.",
        "en": "Thanks in advance for your help."
      },
      {
        "es": "De antemano, gracias por venir.",
        "en": "Thanks in advance for coming."
      },
      {
        "es": "Gracias de antemano.",
        "en": "Thanks in advance."
      }
    ]
  },
  {
    "id": "lo-mismo",
    "label": "Lo mismo",
    "kind": "phrase",
    "meaning": "The same thing.",
    "note": "Use lo mismo when there is no noun after it: pienso lo mismo.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "Yo pienso lo mismo.",
        "en": "I think the same."
      },
      {
        "es": "Ellos hacen lo mismo.",
        "en": "They do the same."
      }
    ]
  },
  {
    "id": "que-tal",
    "label": "¿Qué tal?",
    "kind": "phrase",
    "meaning": "How was it? How’s it going?",
    "note": "¿Qué tal tu día? asks how the day went. It is not asking what the day is.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "¿Qué tal tu día?",
        "en": "How was your day?"
      },
      {
        "es": "¿Qué tal la junta?",
        "en": "How was the meeting?"
      }
    ]
  },
  {
    "id": "tal-vez",
    "label": "Tal vez",
    "kind": "phrase",
    "meaning": "Maybe.",
    "note": "Tal vez can take either mood. Subjunctive keeps the maybe open. Indicative means you think it is more likely.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "Tal vez empiecen tarde.",
        "en": "Maybe they’ll start late."
      },
      {
        "es": "Tal vez empiezan tarde.",
        "en": "Maybe they’ll start late. I think they probably will."
      },
      {
        "es": "Tal vez tenga un lugar.",
        "en": "Maybe there’s a spot."
      }
    ]
  },
  {
    "id": "tal-vez-subjunctive",
    "label": "Tal vez + subjunctive",
    "kind": "pattern",
    "meaning": "Maybe, and you are not sure.",
    "note": "This is the safer choice when the outcome is still a guess. Quizás works the same way.",
    "introducedIn": 60,
    "parentId": "tal-vez",
    "examples": [
      {
        "es": "Tal vez empiecen tarde.",
        "en": "Maybe they’ll start late."
      },
      {
        "es": "Tal vez no venga.",
        "en": "Maybe he won’t come."
      }
    ]
  },
  {
    "id": "tal-vez-indicative",
    "label": "Tal vez + indicative",
    "kind": "pattern",
    "meaning": "Maybe, and you think it is likely.",
    "note": "Use the ordinary present or future when you think the maybe is more likely.",
    "introducedIn": 60,
    "parentId": "tal-vez",
    "examples": [
      {
        "es": "Tal vez empiezan tarde.",
        "en": "Maybe they’ll start late. I think they probably will."
      },
      {
        "es": "Tal vez ya están aquí.",
        "en": "Maybe they’re already here. I think they probably are."
      }
    ]
  },
  {
    "id": "una-y-otra-vez",
    "label": "Una y otra vez",
    "kind": "phrase",
    "meaning": "Again and again.",
    "note": "Una y otra vez means the same thing happened repeatedly.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "Lo leí una y otra vez.",
        "en": "I read it again and again."
      },
      {
        "es": "Me lo explicó una y otra vez.",
        "en": "He explained it to me again and again."
      }
    ]
  },
  {
    "id": "ya-mismo",
    "label": "Ya mismo",
    "kind": "phrase",
    "meaning": "Right now.",
    "note": "Ya mismo is right now, with urgency.",
    "introducedIn": 60,
    "examples": [
      {
        "es": "Llámame ya mismo.",
        "en": "Call me right now."
      },
      {
        "es": "Hazlo ya mismo.",
        "en": "Do it right now."
      },
      {
        "es": "Te aviso ya mismo.",
        "en": "I’ll let you know right now."
      }
    ]
  },
  {
    "id": "a-la-vez",
    "label": "A la vez",
    "kind": "phrase",
    "meaning": "At once. All at the same time.",
    "note": "A la vez means all at once, often too many things together.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "No hagas todas las cosas a la vez.",
        "en": "Don’t do all the things at once."
      },
      {
        "es": "No puedo hacer todo a la vez.",
        "en": "I can’t do everything at once."
      }
    ]
  },
  {
    "id": "al-mismo-tiempo",
    "label": "Al mismo tiempo",
    "kind": "phrase",
    "meaning": "At the same time.",
    "note": "Al mismo tiempo is two things happening together.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Empezamos al mismo tiempo.",
        "en": "We start at the same time."
      },
      {
        "es": "Mis amigas llegaron al mismo tiempo.",
        "en": "My friends arrived at the same time."
      }
    ]
  },
  {
    "id": "cada-vez-mas",
    "label": "Cada vez más",
    "kind": "phrase",
    "meaning": "More and more.",
    "note": "Spanish says cada vez más, not más y más.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Cada vez más gente llega tarde.",
        "en": "More and more people arrive late."
      },
      {
        "es": "El café está cada vez más caro.",
        "en": "Coffee is getting more and more expensive."
      }
    ]
  },
  {
    "id": "cada-vez-menos",
    "label": "Cada vez menos",
    "kind": "phrase",
    "meaning": "Less and less.",
    "note": "Cada vez menos is the opposite of cada vez más.",
    "introducedIn": 61,
    "parentId": "cada-vez-mas",
    "examples": [
      {
        "es": "Tengo cada vez menos tiempo.",
        "en": "I have less and less time."
      },
      {
        "es": "Cada vez menos gente viene.",
        "en": "Fewer and fewer people come."
      }
    ]
  },
  {
    "id": "como-tal",
    "label": "Como tal",
    "kind": "phrase",
    "meaning": "As such.",
    "note": "Como tal means as such, because of what was just said.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Y, como tal, no pide ayuda.",
        "en": "And, as such, he doesn’t ask for help."
      },
      {
        "es": "Y, como tal, casi se fue.",
        "en": "And, as such, he almost left."
      }
    ]
  },
  {
    "id": "el-mismo",
    "label": "Él mismo",
    "kind": "phrase",
    "meaning": "Himself. Oneself, for emphasis.",
    "note": "Él mismo, yo misma, and nosotros mismos stress the person, not a reflexive object.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Él lo va a hacer él mismo.",
        "en": "He’s going to do it himself."
      },
      {
        "es": "Lo tenemos nosotros mismos.",
        "en": "We have it ourselves."
      },
      {
        "es": "Lo hice yo misma.",
        "en": "I did it myself."
      }
    ]
  },
  {
    "id": "por-alguna-razon",
    "label": "Por alguna razón",
    "kind": "phrase",
    "meaning": "For some reason.",
    "note": "Por alguna razón leaves the reason unnamed.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Por alguna razón no contestó.",
        "en": "For some reason he didn’t answer."
      },
      {
        "es": "Por alguna razón no llegó.",
        "en": "For some reason it didn’t arrive."
      }
    ]
  },
  {
    "id": "por-tal-razon",
    "label": "Por tal razón",
    "kind": "phrase",
    "meaning": "For that reason.",
    "note": "Por tal razón is a bit more formal than por eso.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Por tal razón cambiamos la hora.",
        "en": "For that reason we changed the time."
      },
      {
        "es": "Por tal razón me fui.",
        "en": "For that reason I left."
      }
    ]
  },
  {
    "id": "seguro-de-si-mismo",
    "label": "Seguro de sí mismo",
    "kind": "phrase",
    "meaning": "Sure of himself. Confident.",
    "note": "Sí here means himself or herself, not the word for yes.",
    "introducedIn": 61,
    "examples": [
      {
        "es": "Está muy seguro de sí mismo.",
        "en": "He’s very sure of himself."
      },
      {
        "es": "Es muy segura de sí misma.",
        "en": "She’s very sure of herself."
      },
      {
        "es": "Él está seguro de sí mismo.",
        "en": "He’s sure of himself."
      }
    ]
  },
  {
    "id": "a-veces",
    "label": "A veces",
    "kind": "phrase",
    "meaning": "Sometimes.",
    "note": "A veces means sometimes, literally at times.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "A veces pasa.",
        "en": "Sometimes it happens."
      },
      {
        "es": "A veces pienso que no voy a poder.",
        "en": "Sometimes I think I won’t be able to."
      }
    ]
  },
  {
    "id": "de-acuerdo",
    "label": "De acuerdo",
    "kind": "phrase",
    "meaning": "Agreed. In agreement.",
    "note": "Estar de acuerdo means to agree. De acuerdo alone means agreed.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "No estamos de acuerdo.",
        "en": "We don’t agree."
      },
      {
        "es": "De acuerdo. Nos vemos.",
        "en": "Agreed. See you."
      },
      {
        "es": "Ellos no están de acuerdo.",
        "en": "They don’t agree."
      },
      {
        "es": "Todo el mundo estaba de acuerdo.",
        "en": "Everyone agreed."
      }
    ]
  },
  {
    "id": "desde-hasta",
    "label": "Desde … hasta …",
    "kind": "pattern",
    "meaning": "From … to ….",
    "note": "Desde la mañana hasta la noche means from morning to night.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Hablamos desde la mañana hasta la noche.",
        "en": "We talked from morning to night."
      },
      {
        "es": "Trabajo desde las nueve hasta las seis.",
        "en": "I work from nine to six."
      }
    ]
  },
  {
    "id": "es-momento-de",
    "label": "Es momento de",
    "kind": "phrase",
    "meaning": "It’s time to.",
    "note": "Es momento de plus an infinitive means it’s time to do that.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Es momento de irnos.",
        "en": "It’s time for us to go."
      },
      {
        "es": "Es momento de tener algo más.",
        "en": "It’s time to have something else."
      }
    ]
  },
  {
    "id": "esta-claro",
    "label": "Está claro",
    "kind": "phrase",
    "meaning": "It’s clear.",
    "note": "Está claro que means it’s clear that.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Está claro que no están.",
        "en": "It’s clear that they aren’t here."
      },
      {
        "es": "Está claro que hay que esperar.",
        "en": "It’s clear that we have to wait."
      }
    ]
  },
  {
    "id": "estar-mal",
    "label": "Estar mal",
    "kind": "phrase",
    "meaning": "To be wrong. To be unwell.",
    "note": "Mal can mean wrong, and bien can mean right, not only badly and well.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Entendí que había estado mal.",
        "en": "I understood that it had been wrong."
      },
      {
        "es": "Después entendí que había estado bien.",
        "en": "Later I understood that it had been right."
      }
    ]
  },
  {
    "id": "lo-mas-dificil",
    "label": "Lo más difícil",
    "kind": "phrase",
    "meaning": "The hardest thing.",
    "note": "Lo más difícil para mí names the hardest thing for me.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Lo más difícil para mí es esperar.",
        "en": "The hardest thing for me is waiting."
      },
      {
        "es": "Lo más difícil ya pasó.",
        "en": "The hardest part is already over."
      }
    ]
  },
  {
    "id": "por-todas-partes",
    "label": "Por todas partes",
    "kind": "phrase",
    "meaning": "Everywhere.",
    "note": "Por todas partes means in every place.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Lo busqué por todas partes.",
        "en": "I looked for it everywhere."
      },
      {
        "es": "Hay puestos por todas partes.",
        "en": "There are stalls everywhere."
      }
    ]
  },
  {
    "id": "tienes-razon",
    "label": "Tienes razón",
    "kind": "phrase",
    "meaning": "You’re right.",
    "note": "Tener razón is how you admit someone is right.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Tienes razón.",
        "en": "You’re right."
      },
      {
        "es": "Tienes razón, este libro es buenísimo.",
        "en": "You’re right, this book is great."
      }
    ]
  },
  {
    "id": "todo-el-mundo",
    "label": "Todo el mundo",
    "kind": "phrase",
    "meaning": "Everyone.",
    "note": "Todo el mundo takes a singular verb: todo el mundo estaba seguro.",
    "introducedIn": 62,
    "examples": [
      {
        "es": "Todo el mundo estaba seguro.",
        "en": "Everyone was sure."
      },
      {
        "es": "Todo el mundo en la casa va a ese lugar.",
        "en": "Everyone in the house goes to that place."
      },
      {
        "es": "Todo el mundo estaba de acuerdo.",
        "en": "Everyone agreed."
      }
    ]
  },
  {
    "id": "al-hacerlo",
    "label": "Al hacerlo",
    "kind": "phrase",
    "meaning": "Upon doing it.",
    "note": "Al plus an infinitive means when or upon doing that.",
    "introducedIn": 63,
    "parentId": "hacerlo",
    "examples": [
      {
        "es": "Al hacerlo, avísame.",
        "en": "When you do it, let me know."
      },
      {
        "es": "Al salir, cierra la puerta.",
        "en": "When you leave, close the door."
      }
    ]
  },
  {
    "id": "hace-que",
    "label": "Hace … que",
    "kind": "pattern",
    "meaning": "Has been … for.",
    "note": "Hace tres años que vives aquí uses the present because it is still true.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "Hace tres años que vives aquí.",
        "en": "You’ve been living here for three years."
      },
      {
        "es": "Hace dos horas que no estás.",
        "en": "You haven’t been here for two hours."
      },
      {
        "es": "Hace cuatro días que no lo tengo.",
        "en": "I haven’t had it for four days."
      }
    ]
  },
  {
    "id": "hacerlo",
    "label": "Hacerlo",
    "kind": "pattern",
    "meaning": "To do it. Do it.",
    "note": "Attach the pronoun to an infinitive or a command: hacerlo, hazlo.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "No voy a hacerlo.",
        "en": "I’m not going to do it."
      },
      {
        "es": "Bueno, hazlo.",
        "en": "Fine, do it."
      },
      {
        "es": "No voy a poder hacerlo.",
        "en": "I’m not going to be able to do it."
      },
      {
        "es": "Sin hacerlo, se fue a su casa.",
        "en": "Without doing it, she went home."
      }
    ]
  },
  {
    "id": "puede-que",
    "label": "Puede que",
    "kind": "phrase",
    "meaning": "It might be that.",
    "note": "Puede que means it might be, and the next verb is subjunctive.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "Puede que no sea seguro.",
        "en": "It might not be safe."
      },
      {
        "es": "Puede que estén ahí.",
        "en": "They might be there."
      },
      {
        "es": "Puede que llegue tarde.",
        "en": "I might arrive late."
      }
    ]
  },
  {
    "id": "puede-ser",
    "label": "Puede ser",
    "kind": "phrase",
    "meaning": "It might be.",
    "note": "Puede ser means maybe. Puede before another verb can also mean might.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "Eso puede ser un problema.",
        "en": "That might be a problem."
      },
      {
        "es": "Puede haber problemas.",
        "en": "There might be problems."
      }
    ]
  },
  {
    "id": "que-haces-aqui",
    "label": "¿Qué haces aquí?",
    "kind": "phrase",
    "meaning": "What are you doing here?",
    "note": "¿Y tú qué haces aquí? is the everyday question.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "¿Y tú qué haces aquí?",
        "en": "And what are you doing here?"
      },
      {
        "es": "¿Qué haces aquí tan tarde?",
        "en": "What are you doing here so late?"
      }
    ]
  },
  {
    "id": "se-hace",
    "label": "Se hace",
    "kind": "phrase",
    "meaning": "It is done.",
    "note": "¿Cómo se hace? means how is this done.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "¿Cómo se hace esto?",
        "en": "How is this done?"
      },
      {
        "es": "Esto siempre se hace así.",
        "en": "This is always done that way."
      }
    ]
  },
  {
    "id": "se-puede",
    "label": "Se puede",
    "kind": "phrase",
    "meaning": "It’s possible. One can.",
    "note": "Se puede, by itself, means it’s possible or one can. Se puede hacer means it can be done.",
    "introducedIn": 63,
    "examples": [
      {
        "es": "Si se puede, lo hacemos.",
        "en": "If it’s possible, we’ll do it."
      },
      {
        "es": "Solo se puede ir de noche.",
        "en": "You can only go at night."
      },
      {
        "es": "Cuando pueda ir, lo haré.",
        "en": "When I’m able to go, I’ll do it."
      }
    ]
  },
  {
    "id": "hacer-que",
    "label": "Hacer que",
    "kind": "pattern",
    "meaning": "To make something happen.",
    "note": "Hacer que plus subjunctive means to make someone do something, or to make it so.",
    "introducedIn": 64,
    "examples": [
      {
        "es": "Él hace que nadie quiera ir.",
        "en": "He makes it so that nobody wants to go."
      },
      {
        "es": "Puedo hacer que no quieras hacerlo.",
        "en": "I can make it so that you don’t want to do it."
      }
    ]
  },
  {
    "id": "hacerse-amigo",
    "label": "Hacerse amigo",
    "kind": "phrase",
    "meaning": "To become friends.",
    "note": "Hacerse amigo or amiga means to become a friend.",
    "introducedIn": 64,
    "parentId": "hacerse",
    "examples": [
      {
        "es": "Se hizo muy amiga de Ana.",
        "en": "She became a close friend of Ana."
      },
      {
        "es": "Me hice amigo de mi vecino.",
        "en": "I became friends with my neighbor."
      }
    ]
  },
  {
    "id": "lo-que-quieras",
    "label": "Lo que quieras",
    "kind": "phrase",
    "meaning": "Whatever you want.",
    "note": "Lo que plus subjunctive means whatever.",
    "introducedIn": 64,
    "examples": [
      {
        "es": "Puedes hacer lo que quieras.",
        "en": "You can do whatever you want."
      },
      {
        "es": "Podemos hacer lo que queramos.",
        "en": "We can do whatever we want."
      }
    ]
  },
  {
    "id": "no-me-gusta-que",
    "label": "No me gusta que",
    "kind": "pattern",
    "meaning": "I don’t like that.",
    "note": "No me gusta que plus subjunctive: no me gusta que hagas eso.",
    "introducedIn": 64,
    "examples": [
      {
        "es": "No me gusta que hagas eso.",
        "en": "I don’t like you doing that."
      },
      {
        "es": "No me gusta que me hagan favores.",
        "en": "I don’t like people doing me favors."
      }
    ]
  },
  {
    "id": "no-pude",
    "label": "No pude",
    "kind": "phrase",
    "meaning": "I couldn’t, after trying.",
    "note": "No pude means you tried at that moment and couldn’t. No podía is a general inability.",
    "introducedIn": 64,
    "examples": [
      {
        "es": "No pude salir.",
        "en": "I couldn’t get out."
      },
      {
        "es": "No podía salir.",
        "en": "I wasn’t able to get out."
      },
      {
        "es": "No pude, porque no estaban.",
        "en": "I couldn’t, because they weren’t there."
      }
    ]
  },
  {
    "id": "podrias",
    "label": "¿Podrías?",
    "kind": "phrase",
    "meaning": "Could you?",
    "note": "¿Podrías…? is softer than ¿Puedes…?",
    "introducedIn": 64,
    "parentId": "polite-conditional",
    "examples": [
      {
        "es": "¿Podrías ayudarme?",
        "en": "Could you help me?"
      },
      {
        "es": "¿Podrías hacer el trabajo?",
        "en": "Could you do the work?"
      }
    ]
  },
  {
    "id": "querer-a",
    "label": "Querer a",
    "kind": "pattern",
    "meaning": "To love a person.",
    "note": "Put a before a person: quiero a mi hermana. Skip a for a thing.",
    "introducedIn": 64,
    "examples": [
      {
        "es": "Quiero a mi familia.",
        "en": "I love my family."
      },
      {
        "es": "Quiero más tiempo.",
        "en": "I want more time."
      },
      {
        "es": "Quiere a su hermana.",
        "en": "He loves his sister."
      },
      {
        "es": "Quieren más dinero.",
        "en": "They want more money."
      }
    ]
  },
  {
    "id": "quise-intentar",
    "label": "Quise",
    "kind": "word",
    "meaning": "I meant to / I wanted to, sometimes implying a try.",
    "note": "Quise is still a bounded past desire or intention. In some contexts it can sound like I meant to or I tried. Intenté is clearer when the point is the attempt.",
    "introducedIn": 64,
    "parentId": "quise",
    "examples": [
      {
        "es": "Cuando quise decir que sí, dije otra cosa.",
        "en": "When I meant to say yes, I said something else."
      },
      {
        "es": "Quise llamarte, pero no pude.",
        "en": "I meant to call you, but I couldn’t."
      }
    ]
  },
  {
    "id": "acerca-de",
    "label": "Acerca de",
    "kind": "phrase",
    "meaning": "About.",
    "note": "Acerca de means about, like sobre.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "¿Habías oído acerca de este libro?",
        "en": "Had you heard about this book?"
      },
      {
        "es": "Hablamos acerca de la casa.",
        "en": "We talked about the house."
      }
    ]
  },
  {
    "id": "basta",
    "label": "Basta",
    "kind": "word",
    "meaning": "Stop. That’s enough.",
    "note": "Basta cuts the conversation off.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Basta. Ya te dije.",
        "en": "Stop. I already told you."
      },
      {
        "es": "Basta, ya entendí.",
        "en": "That’s enough, I already got it."
      }
    ]
  },
  {
    "id": "casi",
    "label": "Casi",
    "kind": "word",
    "meaning": "Almost.",
    "note": "Casi means almost: casi es de día.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Casi es de día.",
        "en": "It’s almost daytime."
      },
      {
        "es": "Casi llego tarde.",
        "en": "I almost arrived late."
      }
    ]
  },
  {
    "id": "dale",
    "label": "Dale",
    "kind": "word",
    "meaning": "Sure. Go ahead.",
    "note": "Dale means sure, or go ahead. In Mexico, ándale is the more local version.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Dale, nos vemos.",
        "en": "Sure, see you."
      },
      {
        "es": "Dale, te espero.",
        "en": "Sure, I’ll wait for you."
      }
    ]
  },
  {
    "id": "igual-aun",
    "label": "Igual",
    "kind": "word",
    "meaning": "Still. Even so.",
    "note": "Igual at the start of a sentence means still or anyway. It is not the adjective for the same.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Igual, yo creo que puede haber problemas.",
        "en": "Still, I think there might be problems."
      },
      {
        "es": "Igual, al final todo salió bien.",
        "en": "Still, in the end everything turned out fine."
      }
    ]
  },
  {
    "id": "jamas",
    "label": "Jamás",
    "kind": "word",
    "meaning": "Never. Never ever.",
    "note": "Jamás is a stronger never than nunca.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Nunca jamás vuelvo.",
        "en": "I’m never ever going back."
      },
      {
        "es": "No, jamás.",
        "en": "No, never."
      }
    ]
  },
  {
    "id": "medio",
    "label": "Medio",
    "kind": "word",
    "meaning": "Kind of.",
    "note": "Medio before an adjective means kind of: medio difícil.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Es medio difícil.",
        "en": "It’s kind of hard."
      },
      {
        "es": "Es medio caro.",
        "en": "It’s kind of expensive."
      }
    ]
  },
  {
    "id": "ni-siquiera",
    "label": "Ni siquiera",
    "kind": "phrase",
    "meaning": "Not even.",
    "note": "Ni siquiera means not even.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "Ni siquiera sé dónde está.",
        "en": "I don’t even know where it is."
      },
      {
        "es": "Ni siquiera sabes dónde está.",
        "en": "You don’t even know where it is."
      },
      {
        "es": "Ni siquiera sé la dirección.",
        "en": "I don’t even know the address."
      }
    ]
  },
  {
    "id": "no-es-nada",
    "label": "No es nada",
    "kind": "phrase",
    "meaning": "Not at all.",
    "note": "No es nada plus an adjective means not at all. Para nada also works.",
    "introducedIn": 65,
    "examples": [
      {
        "es": "No es nada fácil.",
        "en": "It isn’t easy at all."
      },
      {
        "es": "No es así para nada.",
        "en": "It’s not like that at all."
      },
      {
        "es": "No es nada difícil.",
        "en": "It isn’t hard at all."
      }
    ]
  },
  {
    "id": "siquiera",
    "label": "Siquiera",
    "kind": "word",
    "meaning": "Even. In a question, at least or even.",
    "note": "¿Siquiera preguntaste? asks whether the person even asked, or at least asked. Ni siquiera is the everyday not even.",
    "introducedIn": 65,
    "parentId": "ni-siquiera",
    "examples": [
      {
        "es": "¿Siquiera preguntaste?",
        "en": "Did you even ask?"
      },
      {
        "es": "Ni siquiera me avisó.",
        "en": "He didn’t even let me know."
      }
    ]
  },
  {
    "id": "como-mil",
    "label": "Como mil",
    "kind": "phrase",
    "meaning": "About a thousand.",
    "note": "Como before a number means about, or like.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Hay como mil personas.",
        "en": "There are about a thousand people."
      },
      {
        "es": "Costó como mil pesos.",
        "en": "It cost about a thousand pesos."
      }
    ]
  },
  {
    "id": "cuanto-mas",
    "label": "Cuanto más … más",
    "kind": "pattern",
    "meaning": "The more … the more ….",
    "note": "Cuanto más busco, más encuentro.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Cuanto más busco, más encuentro.",
        "en": "The more I search, the more I find."
      },
      {
        "es": "Cuanto más tienen, más quieren.",
        "en": "The more they have, the more they want."
      }
    ]
  },
  {
    "id": "en-cuanto-a",
    "label": "En cuanto a",
    "kind": "phrase",
    "meaning": "As for. Regarding.",
    "note": "En cuanto a means as for, or regarding.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "En cuanto a la casa, es pequeña.",
        "en": "As for the house, it’s small."
      },
      {
        "es": "En cuanto a eso, no sé.",
        "en": "As for that, I don’t know."
      }
    ]
  },
  {
    "id": "en-primer-lugar",
    "label": "En primer lugar",
    "kind": "phrase",
    "meaning": "In the first place.",
    "note": "En primer lugar starts a list of reasons. Primero shortens to primer before lugar.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "En primer lugar, no tengo tiempo.",
        "en": "In the first place, I don’t have time."
      },
      {
        "es": "En primer lugar, gracias por venir.",
        "en": "In the first place, thanks for coming."
      }
    ]
  },
  {
    "id": "hace-un-mes",
    "label": "Hace un mes",
    "kind": "phrase",
    "meaning": "A month ago.",
    "note": "Hace plus a time, then a past verb, means ago.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Hace un mes hablé con Ignacio.",
        "en": "A month ago I talked with Ignacio."
      },
      {
        "es": "Hace unos días lo hice.",
        "en": "A few days ago I did it."
      }
    ]
  },
  {
    "id": "hasta-incluso",
    "label": "Hasta",
    "kind": "word",
    "meaning": "Even.",
    "note": "Hasta can mean even: todo, hasta la casa.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Se llevó todo, hasta la casa.",
        "en": "They took everything, even the house."
      },
      {
        "es": "Invitó a todos, hasta a mí.",
        "en": "He invited everyone, even me."
      }
    ]
  },
  {
    "id": "justo-despues",
    "label": "Justo después",
    "kind": "phrase",
    "meaning": "Right after.",
    "note": "Justo después de means right after. Justo antes de means right before.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Lo hicieron justo después.",
        "en": "They did it right after."
      },
      {
        "es": "Lo hicimos justo antes de eso.",
        "en": "We did it right before that."
      }
    ]
  },
  {
    "id": "lo-cual",
    "label": "Lo cual",
    "kind": "phrase",
    "meaning": "Which.",
    "note": "Lo cual refers to a whole fact. Los cuales agrees with a plural noun.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Hay muchos libros, los cuales son buenos.",
        "en": "There are many books, which are good."
      },
      {
        "es": "Estaba aquí ayer, lo cual era raro.",
        "en": "He was here yesterday, which was strange."
      }
    ]
  },
  {
    "id": "los-anos",
    "label": "Los años sesenta",
    "kind": "phrase",
    "meaning": "The sixties.",
    "note": "Los años sesenta names a decade.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Es de los años sesenta.",
        "en": "It’s from the sixties."
      },
      {
        "es": "Nací en los años noventa.",
        "en": "I was born in the nineties."
      }
    ]
  },
  {
    "id": "por-cierto",
    "label": "Por cierto",
    "kind": "phrase",
    "meaning": "By the way. In fact.",
    "note": "Por cierto can mean by the way, or in fact.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Por cierto, tu mamá está aquí.",
        "en": "By the way, your mom is here."
      },
      {
        "es": "Por cierto, ya llegué.",
        "en": "By the way, I already arrived."
      }
    ]
  },
  {
    "id": "una-vez-que",
    "label": "Una vez que",
    "kind": "phrase",
    "meaning": "Once.",
    "note": "Una vez que means once. The next verb is often subjunctive when it is still future.",
    "introducedIn": 66,
    "examples": [
      {
        "es": "Una vez que ella esté aquí, lo hacemos.",
        "en": "Once she’s here, we’ll do it."
      },
      {
        "es": "Una vez que lo hagan, nos vamos.",
        "en": "Once they do it, we’ll leave."
      }
    ]
  },
  {
    "id": "dime",
    "label": "Dime",
    "kind": "word",
    "meaning": "Tell me.",
    "note": "Dime, dinos, and dile attach the pronoun to the command.",
    "introducedIn": 67,
    "examples": [
      {
        "es": "Dime qué quieres.",
        "en": "Tell me what you want."
      },
      {
        "es": "Dame algo y lo leo.",
        "en": "Give me something and I’ll read it."
      },
      {
        "es": "Dinos qué quieren.",
        "en": "Tell us what you all want."
      }
    ]
  },
  {
    "id": "hay-quien",
    "label": "Hay quien",
    "kind": "phrase",
    "meaning": "There are those who.",
    "note": "Hay quien takes a singular verb: hay quien dice.",
    "introducedIn": 67,
    "examples": [
      {
        "es": "Hay quien dice que nadie está.",
        "en": "There are those who say nobody is there."
      },
      {
        "es": "Hay quien dice que no vuelven.",
        "en": "There are those who say they don’t come back."
      }
    ]
  },
  {
    "id": "le-redundante",
    "label": "Le dije a…",
    "kind": "pattern",
    "meaning": "I told him or her.",
    "note": "Keep le even when you name the person: le dije a mi papá.",
    "introducedIn": 67,
    "examples": [
      {
        "es": "Le dije a mi papá que estaba aquí.",
        "en": "I told my dad that I was here."
      },
      {
        "es": "Les dije a mis amigos que sí.",
        "en": "I told my friends yes."
      }
    ]
  },
  {
    "id": "me-da-igual",
    "label": "Me da igual",
    "kind": "phrase",
    "meaning": "I don’t care. It’s all the same to me.",
    "note": "Me da igual is the casual I don’t care.",
    "introducedIn": 67,
    "examples": [
      {
        "es": "No sé, me da igual.",
        "en": "I don’t know, it’s all the same to me."
      },
      {
        "es": "Me da igual qué libro leamos.",
        "en": "I don’t care which book we read."
      },
      {
        "es": "Me da igual el lugar.",
        "en": "I don’t care about the place."
      }
    ]
  },
  {
    "id": "me-da-lo-mismo",
    "label": "Me da lo mismo",
    "kind": "phrase",
    "meaning": "I don’t really care.",
    "note": "Me da lo mismo means the same as me da igual.",
    "introducedIn": 67,
    "parentId": "me-da-igual",
    "examples": [
      {
        "es": "No sé, me da lo mismo.",
        "en": "I don’t know, I don’t really care."
      },
      {
        "es": "Me da lo mismo.",
        "en": "It’s all the same to me."
      }
    ]
  },
  {
    "id": "por-supuesto",
    "label": "Por supuesto",
    "kind": "phrase",
    "meaning": "Of course.",
    "note": "Por supuesto means of course.",
    "introducedIn": 67,
    "examples": [
      {
        "es": "¡Por supuesto!",
        "en": "Of course!"
      },
      {
        "es": "Por supuesto que puedes venir.",
        "en": "Of course you can come."
      },
      {
        "es": "¡Por supuesto! ¿En serio quieres ir?",
        "en": "Of course! Do you really want to go?"
      },
      {
        "es": "Por supuesto que sí.",
        "en": "Of course."
      }
    ]
  },
  {
    "id": "supongo",
    "label": "Supongo que sí",
    "kind": "phrase",
    "meaning": "I suppose so.",
    "note": "Supongo que sí means I suppose so.",
    "introducedIn": 67,
    "examples": [
      {
        "es": "Supongo que sí.",
        "en": "I suppose so."
      },
      {
        "es": "Supongo que están por ahí.",
        "en": "I suppose they’re around."
      },
      {
        "es": "Supongo que fue ahí.",
        "en": "I suppose he went there."
      }
    ]
  },
  {
    "id": "deberia",
    "label": "Debería",
    "kind": "word",
    "meaning": "Should.",
    "note": "Debería is the softer should.",
    "introducedIn": 68,
    "parentId": "deber",
    "examples": [
      {
        "es": "Deberías venir.",
        "en": "You should come."
      },
      {
        "es": "No deberías entrar así.",
        "en": "You shouldn’t come in like that."
      },
      {
        "es": "Deberían hacerlo en otra parte.",
        "en": "They should do that somewhere else."
      }
    ]
  },
  {
    "id": "hablar-de-que",
    "label": "Hablar de que",
    "kind": "phrase",
    "meaning": "To talk about how.",
    "note": "Hablar de a topic. Hablar de que joins a whole statement.",
    "introducedIn": 68,
    "examples": [
      {
        "es": "Habló de que estaba cansada.",
        "en": "She talked about how she was tired."
      },
      {
        "es": "Hablamos de eso con mis papás.",
        "en": "We talked about that with my parents."
      }
    ]
  },
  {
    "id": "hacer-caso",
    "label": "Hacer caso",
    "kind": "phrase",
    "meaning": "To pay attention. To listen to someone.",
    "note": "Hacer caso a alguien means to pay attention to them, or to do what they say.",
    "introducedIn": 68,
    "examples": [
      {
        "es": "No le hagas caso.",
        "en": "Don’t pay attention to him."
      },
      {
        "es": "Les hago caso a mis papás.",
        "en": "I listen to my parents."
      },
      {
        "es": "¿Le haces caso a tu mamá?",
        "en": "Do you listen to your mom?"
      },
      {
        "es": "Yo les hago caso a mis papás.",
        "en": "I listen to my parents."
      }
    ]
  },
  {
    "id": "hubo",
    "label": "Hubo",
    "kind": "word",
    "meaning": "There was.",
    "note": "Hubo is there was, for an event: hubo un problema.",
    "introducedIn": 68,
    "examples": [
      {
        "es": "Hubo un problema.",
        "en": "There was a problem."
      },
      {
        "es": "Ayer hubo un temblor.",
        "en": "Yesterday there was an earthquake."
      }
    ]
  },
  {
    "id": "poner-en-contra",
    "label": "Poner en contra",
    "kind": "phrase",
    "meaning": "To turn someone against someone.",
    "note": "Poner a alguien en mi contra means to turn them against me.",
    "introducedIn": 68,
    "examples": [
      {
        "es": "Los pudo poner en mi contra.",
        "en": "He was able to turn them against me."
      },
      {
        "es": "La pudo poner en mi contra.",
        "en": "He was able to turn her against me."
      }
    ]
  },
  {
    "id": "ponerse-a",
    "label": "Ponerse a",
    "kind": "phrase",
    "meaning": "To start doing.",
    "note": "Ponerse a plus an infinitive means to start doing it.",
    "introducedIn": 68,
    "parentId": "ponerse",
    "examples": [
      {
        "es": "Se puso a pensar.",
        "en": "He started thinking."
      },
      {
        "es": "Me pongo a pensar.",
        "en": "I start thinking."
      }
    ]
  },
  {
    "id": "ven",
    "label": "Ven",
    "kind": "word",
    "meaning": "Come. Come on.",
    "note": "Ven is the tú command of venir. Vengan is for ustedes.",
    "introducedIn": 68,
    "examples": [
      {
        "es": "¡Ven!",
        "en": "Come on!"
      },
      {
        "es": "Ven acá un momento.",
        "en": "Come here a moment."
      }
    ]
  },
  {
    "id": "de-hecho",
    "label": "De hecho",
    "kind": "phrase",
    "meaning": "In fact.",
    "note": "De hecho means in fact.",
    "introducedIn": 69,
    "examples": [
      {
        "es": "De hecho, me tengo que ir.",
        "en": "In fact, I have to leave."
      },
      {
        "es": "De hecho, ya lo sabía.",
        "en": "In fact, I already knew."
      },
      {
        "es": "De hecho, el guardia le dijo que habría tenido que irse.",
        "en": "In fact, the guard told him he would have had to leave."
      },
      {
        "es": "De hecho, me hace falta una mano.",
        "en": "In fact, I need a hand."
      },
      {
        "es": "De hecho, habría tenido que irme esa noche.",
        "en": "In fact, I would have had to leave that night."
      }
    ]
  },
  {
    "id": "de-veras",
    "label": "¿De veras?",
    "kind": "phrase",
    "meaning": "Really?",
    "note": "¿De veras? is a surprised really?",
    "introducedIn": 69,
    "examples": [
      {
        "es": "¿De veras?",
        "en": "Really?"
      },
      {
        "es": "¿De veras? No lo sabía.",
        "en": "Really? I didn’t know."
      },
      {
        "es": "¿De veras? Gracias.",
        "en": "Really? Thanks."
      }
    ]
  },
  {
    "id": "de-vuelta",
    "label": "De vuelta",
    "kind": "phrase",
    "meaning": "Again. Back.",
    "note": "De vuelta means again, with the idea of going back.",
    "introducedIn": 69,
    "examples": [
      {
        "es": "Quiero ir a Oaxaca de vuelta.",
        "en": "I want to go back to Oaxaca."
      },
      {
        "es": "Ya estoy de vuelta.",
        "en": "I’m back now."
      }
    ]
  },
  {
    "id": "hacer-de-cuenta",
    "label": "Hacer de cuenta",
    "kind": "phrase",
    "meaning": "To pretend.",
    "note": "Hacer de cuenta que means to pretend that.",
    "introducedIn": 69,
    "examples": [
      {
        "es": "Hagamos de cuenta que somos hermanos.",
        "en": "Let’s pretend we’re siblings."
      },
      {
        "es": "Hacen de cuenta que son hermanos.",
        "en": "They pretend they’re siblings."
      }
    ]
  },
  {
    "id": "hacer-falta",
    "label": "Me hace falta",
    "kind": "phrase",
    "meaning": "I need. I’m missing.",
    "note": "Me hace falta takes the thing you need as the subject.",
    "introducedIn": 69,
    "examples": [
      {
        "es": "Me hace falta tiempo.",
        "en": "I need time."
      },
      {
        "es": "Nos hacen falta un par de años.",
        "en": "We need a couple more years."
      },
      {
        "es": "Te hace falta practicar.",
        "en": "You still need to practice."
      },
      {
        "es": "De hecho, me hace falta una mano.",
        "en": "In fact, I need a hand."
      }
    ]
  },
  {
    "id": "tener-culpa",
    "label": "Tener la culpa",
    "kind": "phrase",
    "meaning": "To be at fault.",
    "note": "No tiene la culpa means it isn’t his or her fault.",
    "introducedIn": 69,
    "examples": [
      {
        "es": "No tiene la culpa.",
        "en": "It isn’t his fault."
      },
      {
        "es": "Yo tengo la culpa.",
        "en": "It’s my fault."
      }
    ]
  },
  {
    "id": "tener-sentido",
    "label": "Tener sentido",
    "kind": "phrase",
    "meaning": "To make sense.",
    "note": "No tiene sentido means it doesn’t make sense.",
    "introducedIn": 69,
    "examples": [
      {
        "es": "Eso no tiene sentido.",
        "en": "That doesn’t make sense."
      },
      {
        "es": "Pueden no tener sentido.",
        "en": "They might not make sense."
      },
      {
        "es": "Me di cuenta de que no tenía sentido.",
        "en": "I realized it didn’t make sense."
      }
    ]
  },
  {
    "id": "a-la-espera",
    "label": "A la espera de",
    "kind": "phrase",
    "meaning": "Waiting for.",
    "note": "A la espera de means waiting for something.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "Estoy a la espera de una respuesta.",
        "en": "I’m waiting for an answer."
      },
      {
        "es": "Sigo a la espera del paquete.",
        "en": "I’m still waiting for the package."
      }
    ]
  },
  {
    "id": "dar-una-mano",
    "label": "Dar una mano",
    "kind": "phrase",
    "meaning": "To give a hand.",
    "note": "¿Me das una mano? asks for help.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "¿Me das una mano?",
        "en": "Can you give me a hand?"
      },
      {
        "es": "¿Te doy una mano con las bolsas?",
        "en": "Can I give you a hand with the bags?"
      }
    ]
  },
  {
    "id": "dar-una-vuelta",
    "label": "Dar una vuelta",
    "kind": "phrase",
    "meaning": "To take a walk.",
    "note": "Dar una vuelta means to take a walk, or a spin around.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "Vamos a dar una vuelta.",
        "en": "Let’s take a walk."
      },
      {
        "es": "Demos una vuelta por la ciudad.",
        "en": "Let’s take a walk around the city."
      },
      {
        "es": "Al final dimos una vuelta.",
        "en": "In the end we took a walk."
      }
    ]
  },
  {
    "id": "de-todas-formas",
    "label": "De todas formas",
    "kind": "phrase",
    "meaning": "Anyway. Regardless.",
    "note": "De todas formas means anyway or regardless. The everyday English is usually anyway, not one way or another.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "De todas formas, vine a buscarlo.",
        "en": "Anyway, I came to look for him."
      },
      {
        "es": "De todas formas, la tengo.",
        "en": "Anyway, I have it."
      },
      {
        "es": "De todas formas, te aviso.",
        "en": "Anyway, I’ll let you know."
      }
    ]
  },
  {
    "id": "el-agua",
    "label": "El agua",
    "kind": "phrase",
    "meaning": "The water.",
    "note": "Agua is feminine, but it takes el: el agua fría.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "El agua está fría.",
        "en": "The water is cold."
      },
      {
        "es": "Hay que encontrar el agua.",
        "en": "We have to find the water."
      }
    ]
  },
  {
    "id": "en-ese-entonces",
    "label": "En ese entonces",
    "kind": "phrase",
    "meaning": "Back then.",
    "note": "En ese entonces means at that time, back then.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "En ese entonces el pueblo era chico.",
        "en": "Back then the town was small."
      },
      {
        "es": "En ese entonces vivía en Puebla.",
        "en": "Back then I lived in Puebla."
      }
    ]
  },
  {
    "id": "en-fin",
    "label": "En fin",
    "kind": "phrase",
    "meaning": "Anyway. In short.",
    "note": "En fin wraps up a story and moves on.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "Bueno, en fin, esa es la historia.",
        "en": "Well, anyway, that’s the story."
      },
      {
        "es": "En fin, esa es mi pregunta.",
        "en": "Anyway, that’s my question."
      },
      {
        "es": "En fin, nos vemos.",
        "en": "Anyway, see you."
      }
    ]
  },
  {
    "id": "ningun-lado",
    "label": "En ningún lado",
    "kind": "phrase",
    "meaning": "Nowhere. Anywhere.",
    "note": "En ningún lado means nowhere, or anywhere in a negative sentence.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "No estaba en ningún lado.",
        "en": "It wasn’t anywhere."
      },
      {
        "es": "No lo encuentro en ningún lado.",
        "en": "I can’t find it anywhere."
      }
    ]
  },
  {
    "id": "puerta-de-atras",
    "label": "La puerta de atrás",
    "kind": "phrase",
    "meaning": "The back door.",
    "note": "La puerta de atrás is the back door. La puerta de adelante is the front door.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "Entra por la puerta de atrás.",
        "en": "Come in through the back door."
      },
      {
        "es": "La puerta de atrás está abierta.",
        "en": "The back door is open."
      }
    ]
  },
  {
    "id": "punto-de-vista",
    "label": "Punto de vista",
    "kind": "phrase",
    "meaning": "Point of view.",
    "note": "Bajo ese punto de vista means from that point of view.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "Bajo ese punto de vista, es mala idea.",
        "en": "From that point of view, it’s a bad idea."
      },
      {
        "es": "Desde mi punto de vista, sí conviene.",
        "en": "From my point of view, it is worth it."
      }
    ]
  },
  {
    "id": "un-par-de",
    "label": "Un par de",
    "kind": "phrase",
    "meaning": "A couple of.",
    "note": "Un par de means a couple of, usually two or a few.",
    "introducedIn": 70,
    "examples": [
      {
        "es": "Necesito un par de días.",
        "en": "I need a couple of days."
      },
      {
        "es": "Un par de casas de la escuela.",
        "en": "A couple of houses away from the school."
      }
    ]
  },
  {
    "id": "self-forms-map",
    "label": "Self forms by subject and job",
    "kind": "pattern",
    "meaning": "Choose the subject first, then choose the form’s job.",
    "note": "The four jobs are: with the verb, emphasis with mismo, after a preposition, and after con.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Me veo. Lo hice yo mismo. Es para mí. Ven conmigo.",
        "en": "I see myself. I did it myself. It’s for me. Come with me."
      },
      {
        "es": "Te ves. Lo hiciste tú misma. Es para ti. Ven conmigo.",
        "en": "You see yourself. You did it yourself. It’s for you. Come with me."
      },
      {
        "es": "Me veo.",
        "en": "I see myself. The verb acts back on me."
      },
      {
        "es": "Lo hice yo mismo.",
        "en": "I did it myself. Emphasis on who did it."
      },
      {
        "es": "Lo guardé para mí.",
        "en": "I kept it for myself. After a preposition."
      },
      {
        "es": "Ven conmigo.",
        "en": "Come with me. The special form after con."
      }
    ]
  },
  {
    "id": "self-forms-yo",
    "label": "Yo: me, yo mismo, mí, conmigo",
    "kind": "pattern",
    "meaning": "The self forms for yo.",
    "introducedIn": 72,
    "parentId": "self-forms-map",
    "examples": [
      {
        "es": "Me veo en el espejo.",
        "en": "I see myself in the mirror."
      },
      {
        "es": "Lo hice yo mismo.",
        "en": "I did it myself."
      },
      {
        "es": "Lo guardé para mí.",
        "en": "I kept it for myself."
      },
      {
        "es": "Ven conmigo.",
        "en": "Come with me."
      },
      {
        "es": "Lo hice yo mismo / yo misma.",
        "en": "I did it myself."
      }
    ]
  },
  {
    "id": "self-forms-tu",
    "label": "Tú: te, tú mismo, ti, contigo",
    "kind": "pattern",
    "meaning": "The self forms for tú.",
    "introducedIn": 72,
    "parentId": "self-forms-map",
    "examples": [
      {
        "es": "Te ves en la foto.",
        "en": "You see yourself in the photo."
      },
      {
        "es": "Lo hiciste tú misma.",
        "en": "You did it yourself."
      },
      {
        "es": "Esto es para ti.",
        "en": "This is for you."
      },
      {
        "es": "Quiero ir contigo.",
        "en": "I want to go with you."
      },
      {
        "es": "Lo hiciste tú mismo / tú misma.",
        "en": "You did it yourself."
      },
      {
        "es": "Lo arreglaste tú mismo.",
        "en": "You fixed it yourself."
      }
    ]
  },
  {
    "id": "self-forms-third-singular",
    "label": "Él, ella, usted: se, mismo, sí, consigo",
    "kind": "pattern",
    "meaning": "The self forms for él, ella, and usted.",
    "introducedIn": 72,
    "parentId": "self-forms-map",
    "examples": [
      {
        "es": "Ella se ve en el espejo.",
        "en": "She sees herself in the mirror."
      },
      {
        "es": "Ella lo hizo ella misma.",
        "en": "She did it herself."
      },
      {
        "es": "Lo guardó para sí misma.",
        "en": "She kept it for herself."
      },
      {
        "es": "Habla consigo misma.",
        "en": "She talks to herself."
      },
      {
        "es": "Él confía en sí mismo.",
        "en": "He trusts himself."
      }
    ]
  },
  {
    "id": "self-forms-nosotros",
    "label": "Nosotros: nos, mismos, nosotros, con nosotros",
    "kind": "pattern",
    "meaning": "The self forms for nosotros and nosotras.",
    "introducedIn": 72,
    "parentId": "self-forms-map",
    "examples": [
      {
        "es": "Nos vemos en el espejo.",
        "en": "We see ourselves in the mirror."
      },
      {
        "es": "Lo hicimos nosotros mismos.",
        "en": "We did it ourselves."
      },
      {
        "es": "Lo guardamos para nosotros mismos.",
        "en": "We kept it for ourselves."
      },
      {
        "es": "Viene con nosotros.",
        "en": "She is coming with us."
      },
      {
        "es": "Lo hicimos nosotros mismos / nosotras mismas.",
        "en": "We did it ourselves."
      },
      {
        "es": "Nos ayudamos el uno al otro.",
        "en": "We help each other."
      }
    ]
  },
  {
    "id": "self-forms-third-plural",
    "label": "Ellos, ellas, ustedes: se, mismos, sí, consigo",
    "kind": "pattern",
    "meaning": "The self forms for ellos, ellas, and ustedes.",
    "introducedIn": 72,
    "parentId": "self-forms-map",
    "examples": [
      {
        "es": "Ellos se prepararon.",
        "en": "They got themselves ready."
      },
      {
        "es": "Ellas lo hicieron ellas mismas.",
        "en": "They did it themselves."
      },
      {
        "es": "Lo guardaron para sí mismos.",
        "en": "They kept it for themselves."
      },
      {
        "es": "Hablan consigo mismos.",
        "en": "They talk to themselves."
      },
      {
        "es": "Se ayudaron el uno al otro.",
        "en": "They helped each other."
      }
    ]
  },
  {
    "id": "reflexive-se",
    "label": "Reflexive me, te, se, nos",
    "kind": "pattern",
    "meaning": "The person marked by the verb is also receiving the action.",
    "note": "Use me for yo, te for tú, se for él, ella, usted, ellos, ellas, and ustedes, and nos for nosotros.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Me veo en el espejo.",
        "en": "I see myself in the mirror."
      },
      {
        "es": "Se cortó con el cuchillo.",
        "en": "He cut himself with the knife."
      },
      {
        "es": "Te ves en la foto.",
        "en": "You see yourself in the photo."
      },
      {
        "es": "Ella se ve en el espejo.",
        "en": "She sees herself in the mirror."
      },
      {
        "es": "Nos vemos en el espejo.",
        "en": "We see ourselves in the mirror."
      },
      {
        "es": "Ellos se prepararon.",
        "en": "They got themselves ready."
      }
    ]
  },
  {
    "id": "mi-preposicion",
    "label": "Self forms after a preposition",
    "kind": "pattern",
    "meaning": "Mí, ti, sí, nosotros, and ustedes after para, de, por, en, or another preposition.",
    "note": "Mí has an accent. Mi without an accent means my. Add mismo, misma, mismos, or mismas when the self meaning needs to be explicit.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Lo compré para mí.",
        "en": "I bought it for myself."
      },
      {
        "es": "Habla de sí misma.",
        "en": "She talks about herself."
      },
      {
        "es": "Lo guardé para mí.",
        "en": "I kept it for myself."
      },
      {
        "es": "Esto es para ti.",
        "en": "This is for you."
      },
      {
        "es": "Lo guardó para sí misma.",
        "en": "She kept it for herself."
      },
      {
        "es": "Él confía en sí mismo.",
        "en": "He trusts himself."
      },
      {
        "es": "Lo guardamos para nosotros mismos.",
        "en": "We kept it for ourselves."
      },
      {
        "es": "Lo guardaron para sí mismos.",
        "en": "They kept it for themselves."
      }
    ]
  },
  {
    "id": "conmigo",
    "label": "Forms after con",
    "kind": "pattern",
    "meaning": "Conmigo, contigo, consigo, and con nosotros.",
    "note": "Conmigo and contigo are one word. Use consigo when a third-person subject is with himself or herself. Use con nosotros for with us.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Ven conmigo.",
        "en": "Come with me."
      },
      {
        "es": "Quiero ir contigo.",
        "en": "I want to go with you."
      },
      {
        "es": "Habla consigo misma.",
        "en": "She talks to herself."
      },
      {
        "es": "Viene con nosotros.",
        "en": "She is coming with us."
      }
    ]
  },
  {
    "id": "consigo",
    "label": "Consigo",
    "kind": "word",
    "meaning": "With himself, herself, or themselves.",
    "note": "Consigo mismo means with himself. Consigo is not the verb conseguir.",
    "introducedIn": 72,
    "parentId": "conmigo",
    "examples": [
      {
        "es": "Habla consigo mismo.",
        "en": "He talks to himself."
      },
      {
        "es": "Siempre lleva las llaves consigo.",
        "en": "She always carries the keys with her."
      },
      {
        "es": "Hablan con ellos mismos.",
        "en": "They talk to themselves."
      }
    ]
  },
  {
    "id": "a-si-mismo",
    "label": "A sí mismo",
    "kind": "phrase",
    "meaning": "To himself. To herself.",
    "note": "A mí mismo is to myself. A sí mismo is to himself or herself.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Se miente a sí mismo.",
        "en": "He lies to himself."
      },
      {
        "es": "Se habla a sí misma en el espejo.",
        "en": "She talks to herself in the mirror."
      },
      {
        "es": "Me hablo a mí mismo.",
        "en": "I talk to myself."
      },
      {
        "es": "Te estás mintiendo a ti mismo.",
        "en": "You’re lying to yourself."
      }
    ]
  },
  {
    "id": "por-si-mismo",
    "label": "Por sí mismo",
    "kind": "phrase",
    "meaning": "By himself. By herself.",
    "note": "Por sí mismo means without help. Solo can also mean alone.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Lo hizo por sí mismo.",
        "en": "He did it by himself."
      },
      {
        "es": "Ella lo resolvió por sí misma.",
        "en": "She solved it by herself."
      },
      {
        "es": "Lo hice por mí misma.",
        "en": "I did it by myself."
      },
      {
        "es": "Lo hiciste por ti misma.",
        "en": "You did it by yourself."
      },
      {
        "es": "Ella lo armó por sí misma.",
        "en": "She assembled it by herself."
      },
      {
        "es": "Lo hicimos por nosotros mismos.",
        "en": "We did it by ourselves."
      }
    ]
  },
  {
    "id": "uno-al-otro",
    "label": "El uno al otro",
    "kind": "phrase",
    "meaning": "Each other.",
    "note": "Se miraron can mean they looked at each other. El uno al otro makes that clear.",
    "introducedIn": 72,
    "examples": [
      {
        "es": "Se miraron el uno al otro.",
        "en": "They looked at each other."
      },
      {
        "es": "Nos ayudamos.",
        "en": "We help each other."
      },
      {
        "es": "Hablaron entre sí.",
        "en": "They talked among themselves."
      },
      {
        "es": "Se ayudaron el uno al otro.",
        "en": "They helped each other."
      },
      {
        "es": "Nos ayudamos el uno al otro.",
        "en": "We help each other."
      }
    ]
  },
  {
    "id": "hubiera",
    "label": "Hubiera",
    "kind": "pattern",
    "meaning": "If I had. Past subjunctive of haber.",
    "note": "Si hubiera plus a participle puts any verb in the unreal past: si hubiera sabido.",
    "introducedIn": 73,
    "examples": [
      {
        "es": "Si hubiera sabido, te habría avisado.",
        "en": "If I had known, I would have told you."
      },
      {
        "es": "Si hubiera tenido tiempo, habría ido.",
        "en": "If I had had time, I would have gone."
      },
      {
        "es": "Si hubieras querido hacerlo, ya lo habrías hecho.",
        "en": "If you had wanted to do it, you already would have done it."
      },
      {
        "es": "Si hubiera estado aquí, te habría visto.",
        "en": "If I had been here, I would have seen you."
      }
    ]
  },
  {
    "id": "habria-tenido-que",
    "label": "Habría tenido que",
    "kind": "pattern",
    "meaning": "Would have had to.",
    "note": "Habría tenido que is the conditional perfect of tener que. It reports a past obligation that did not happen, or that someone claimed.",
    "introducedIn": 73,
    "parentId": "conditional-perfect",
    "examples": [
      {
        "es": "Habría tenido que llamar antes.",
        "en": "I would have had to call earlier."
      },
      {
        "es": "Me dijo que habría tenido que esperar.",
        "en": "He told me I would have had to wait."
      },
      {
        "es": "De hecho, el guardia le dijo que habría tenido que irse.",
        "en": "In fact, the guard told him he would have had to leave."
      },
      {
        "es": "El guardia le dijo que habría tenido que irse.",
        "en": "The guard told him he would have had to leave."
      },
      {
        "es": "Me dijo que habría tenido que irse.",
        "en": "He told me he would have had to leave."
      },
      {
        "es": "Habría tenido que esperar.",
        "en": "I would have had to wait."
      },
      {
        "es": "Habría tenido que irme.",
        "en": "I would have had to leave."
      }
    ]
  },
  {
    "id": "haya",
    "label": "Haya",
    "kind": "word",
    "meaning": "There be. Subjunctive of hay.",
    "note": "Haya replaces hay after tal vez, quiero que, and other subjunctive triggers.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Tal vez haya lugar.",
        "en": "Maybe there’s space."
      },
      {
        "es": "Quiero que haya espacio.",
        "en": "I want there to be space."
      },
      {
        "es": "Tal vez haya un problema.",
        "en": "Maybe there’s a problem."
      }
    ]
  },
  {
    "id": "una-vez-que-haya",
    "label": "Una vez que haya",
    "kind": "pattern",
    "meaning": "Once someone has done it.",
    "note": "Una vez que haya plus a participle means once that thing has happened.",
    "introducedIn": 73,
    "parentId": "una-vez-que",
    "examples": [
      {
        "es": "Una vez que el hombre haya salido, empezamos.",
        "en": "Once the man has left, we’ll start."
      },
      {
        "es": "Una vez que hayas comido, salimos.",
        "en": "Once you have eaten, we’ll go out."
      },
      {
        "es": "Una vez que Marta haya salido, empezamos.",
        "en": "Once Marta has left, we’ll start."
      },
      {
        "es": "Una vez que ella haya llegado, salimos.",
        "en": "Once she has arrived, we’ll leave."
      }
    ]
  },
  {
    "id": "en-serio",
    "label": "En serio",
    "kind": "phrase",
    "meaning": "Seriously. Really.",
    "note": "¿En serio? asks if someone means it. En serio after a statement means you are not joking.",
    "introducedIn": 74,
    "examples": [
      {
        "es": "¿En serio quieres ir?",
        "en": "Do you seriously want to go?"
      },
      {
        "es": "En serio, no es broma.",
        "en": "Seriously, it’s not a joke."
      },
      {
        "es": "¿En serio?",
        "en": "Seriously?"
      }
    ]
  },
  {
    "id": "en-verdad",
    "label": "En verdad",
    "kind": "phrase",
    "meaning": "Actually. In truth.",
    "note": "En verdad and de verdad both mean actually, or truly.",
    "introducedIn": 74,
    "examples": [
      {
        "es": "En verdad, no estoy seguro.",
        "en": "Actually, I’m not sure."
      },
      {
        "es": "De verdad, gracias.",
        "en": "Really, thank you."
      },
      {
        "es": "En verdad, todavía no termino.",
        "en": "Actually, I’m still not finished."
      }
    ]
  },
  {
    "id": "de-nada",
    "label": "De nada",
    "kind": "phrase",
    "meaning": "You’re welcome.",
    "note": "De nada is the everyday reply to gracias.",
    "introducedIn": 74,
    "examples": [
      {
        "es": "De nada.",
        "en": "You’re welcome."
      },
      {
        "es": "De nada, fue un gusto.",
        "en": "You’re welcome, it was a pleasure."
      }
    ]
  },
  {
    "id": "realmente",
    "label": "Realmente",
    "kind": "word",
    "meaning": "Really. Truly.",
    "note": "Realmente sits with the verb: realmente no sé.",
    "introducedIn": 74,
    "examples": [
      {
        "es": "Realmente no sé dónde está.",
        "en": "I really don’t know where it is."
      },
      {
        "es": "Realmente me gustó.",
        "en": "I really liked it."
      },
      {
        "es": "Realmente no sé la hora.",
        "en": "I really don’t know the time."
      }
    ]
  },
  {
    "id": "ni-bien",
    "label": "Ni bien",
    "kind": "phrase",
    "meaning": "As soon as.",
    "note": "Ni bien is casual as soon as. En cuanto is the more neutral version.",
    "introducedIn": 75,
    "examples": [
      {
        "es": "Ni bien llegue, te aviso.",
        "en": "As soon as I arrive, I’ll let you know."
      },
      {
        "es": "Ni bien termine, te llamo.",
        "en": "As soon as I finish, I’ll call you."
      },
      {
        "es": "Ni bien eso pase, se lo digo.",
        "en": "As soon as that happens, I’ll tell him."
      },
      {
        "es": "Ni bien llegue, te llamo.",
        "en": "As soon as I arrive, I’ll call you."
      }
    ]
  },
  {
    "id": "sea-lo-que-sea",
    "label": "Sea lo que sea",
    "kind": "phrase",
    "meaning": "Whatever it is. No matter what.",
    "note": "Sea lo que sea means no matter what happens.",
    "introducedIn": 75,
    "examples": [
      {
        "es": "Sea lo que sea, te ayudo.",
        "en": "No matter what, I’ll help you."
      },
      {
        "es": "Sea lo que sea, avísame.",
        "en": "Whatever it is, let me know."
      },
      {
        "es": "Sea lo que sea, voy a estar ahí.",
        "en": "No matter what, I’m going to be there."
      }
    ]
  },
  {
    "id": "el-que-sea",
    "label": "El que sea",
    "kind": "phrase",
    "meaning": "Whichever one.",
    "note": "El que sea, la que sea, and lo que sea mean whichever, or whatever.",
    "introducedIn": 75,
    "parentId": "sea-lo-que-sea",
    "examples": [
      {
        "es": "Toma el que sea.",
        "en": "Take whichever one."
      },
      {
        "es": "Dame la que sea.",
        "en": "Give me whichever one."
      },
      {
        "es": "Puedes tomar el que sea.",
        "en": "You can take whichever one."
      }
    ]
  },
  {
    "id": "si-o-si",
    "label": "Sí o sí",
    "kind": "phrase",
    "meaning": "One way or another. Definitely.",
    "note": "Sí o sí means it will happen either way.",
    "introducedIn": 75,
    "examples": [
      {
        "es": "Sí o sí tengo que ir.",
        "en": "I have to go, one way or another."
      },
      {
        "es": "Sí o sí hay que pagar hoy.",
        "en": "We have to pay today, one way or another."
      },
      {
        "es": "Sí o sí vamos mañana.",
        "en": "We’re going tomorrow, no matter what."
      }
    ]
  },
  {
    "id": "de-una-vez-por-todas",
    "label": "De una vez por todas",
    "kind": "phrase",
    "meaning": "Once and for all.",
    "introducedIn": 75,
    "examples": [
      {
        "es": "Lo hizo de una vez por todas.",
        "en": "He did it once and for all."
      },
      {
        "es": "Dímelo de una vez por todas.",
        "en": "Tell me once and for all."
      },
      {
        "es": "Lo terminamos de una vez por todas.",
        "en": "We’ll finish it once and for all."
      }
    ]
  },
  {
    "id": "no-importa",
    "label": "No importa",
    "kind": "phrase",
    "meaning": "It doesn’t matter.",
    "introducedIn": 75,
    "examples": [
      {
        "es": "No importa.",
        "en": "It doesn’t matter."
      },
      {
        "es": "No importa, igual vamos.",
        "en": "It doesn’t matter, we’re going anyway."
      }
    ]
  },
  {
    "id": "es-que",
    "label": "Es que",
    "kind": "phrase",
    "meaning": "It’s that. The thing is.",
    "note": "Es que opens the reason: es que no la tengo.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Es que no la tengo.",
        "en": "The thing is, I don’t have it."
      },
      {
        "es": "Es que no tuve tiempo.",
        "en": "The thing is, I didn’t have time."
      },
      {
        "es": "Es que se había ido.",
        "en": "The thing is, she had left."
      },
      {
        "es": "Es que no está.",
        "en": "The thing is, it isn’t here."
      }
    ]
  },
  {
    "id": "es-mas",
    "label": "Es más",
    "kind": "phrase",
    "meaning": "What’s more.",
    "note": "Es más adds a stronger point after the first one.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Es más, es muy bueno.",
        "en": "What’s more, it’s very good."
      },
      {
        "es": "Es más, ya lo terminé.",
        "en": "What’s more, I already finished it."
      },
      {
        "es": "Es más, ya hablamos.",
        "en": "What’s more, we already talked."
      },
      {
        "es": "Es más, ya lo sabía.",
        "en": "What’s more, I already knew."
      }
    ]
  },
  {
    "id": "para-entonces",
    "label": "Para entonces",
    "kind": "phrase",
    "meaning": "By then.",
    "note": "Para entonces looks forward to a later moment: para entonces ya se habrá ido.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Para entonces ya se habrá ido.",
        "en": "By then she will already have left."
      },
      {
        "es": "Para entonces ya habremos llegado.",
        "en": "By then we will already have arrived."
      }
    ]
  },
  {
    "id": "era-tiempo-de",
    "label": "Era tiempo de",
    "kind": "phrase",
    "meaning": "It was time to.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Era tiempo de estar en casa.",
        "en": "It was time to be home."
      },
      {
        "es": "Ya era tiempo de irnos.",
        "en": "It was already time for us to leave."
      }
    ]
  },
  {
    "id": "mejor-que-nunca",
    "label": "Mejor que nunca",
    "kind": "phrase",
    "meaning": "Better than ever.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Estuve mejor que nunca.",
        "en": "I was better than ever."
      },
      {
        "es": "Hoy me siento mejor que nunca.",
        "en": "Today I feel better than ever."
      }
    ]
  },
  {
    "id": "no-seas-asi",
    "label": "No seas así",
    "kind": "phrase",
    "meaning": "Don’t be like that.",
    "note": "No seas así is tú. No sea así is usted.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "No seas así.",
        "en": "Don’t be like that."
      },
      {
        "es": "No sea así, por favor.",
        "en": "Don’t be like that, please."
      }
    ]
  },
  {
    "id": "por-suerte",
    "label": "Por suerte",
    "kind": "phrase",
    "meaning": "Fortunately.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Por suerte no tengo que preocuparme.",
        "en": "Fortunately I don’t have to worry."
      },
      {
        "es": "Por suerte ya llegamos.",
        "en": "Fortunately we already arrived."
      },
      {
        "es": "Por suerte llegamos a tiempo.",
        "en": "Fortunately we arrived on time."
      },
      {
        "es": "Por suerte hay lugar.",
        "en": "Fortunately there’s space."
      }
    ]
  },
  {
    "id": "sobre-todo",
    "label": "Sobre todo",
    "kind": "phrase",
    "meaning": "Especially.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Sobre todo con el dinero.",
        "en": "Especially with money."
      },
      {
        "es": "Me gusta, sobre todo el pan.",
        "en": "I like it, especially the bread."
      },
      {
        "es": "Sobre todo hoy.",
        "en": "Especially today."
      }
    ]
  },
  {
    "id": "que-bueno-que",
    "label": "Qué bueno que",
    "kind": "phrase",
    "meaning": "How nice that.",
    "note": "Qué bueno que takes the subjunctive: qué bueno que seas tú.",
    "introducedIn": 76,
    "examples": [
      {
        "es": "Qué bueno que seas tú.",
        "en": "How nice that it’s you."
      },
      {
        "es": "Qué bueno que hayas venido.",
        "en": "How nice that you came."
      },
      {
        "es": "Qué bueno que estés aquí.",
        "en": "How nice that you’re here."
      }
    ]
  },
  {
    "id": "con-carino",
    "label": "Con cariño",
    "kind": "phrase",
    "meaning": "Nicely. With affection.",
    "note": "Hacer algo con cariño means to do it nicely.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "Si lo hubieras hecho con cariño, lo habría hecho.",
        "en": "If you had done it nicely, I would have done it."
      },
      {
        "es": "Lo preparé con cariño.",
        "en": "I prepared it with care."
      },
      {
        "es": "Hazlo con cariño.",
        "en": "Do it nicely."
      }
    ]
  },
  {
    "id": "que-suerte",
    "label": "Qué suerte",
    "kind": "phrase",
    "meaning": "What luck.",
    "introducedIn": 77,
    "parentId": "suerte",
    "examples": [
      {
        "es": "¡Qué suerte! Muchas gracias.",
        "en": "What luck! Thanks so much."
      },
      {
        "es": "Qué suerte que te encontré.",
        "en": "What luck that I found you."
      },
      {
        "es": "¡Qué suerte!",
        "en": "What luck!"
      }
    ]
  },
  {
    "id": "gracias-a-dios",
    "label": "Gracias a Dios",
    "kind": "phrase",
    "meaning": "Thank God.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "Gracias a Dios lo encontró.",
        "en": "Thank God he found it."
      },
      {
        "es": "Gracias a Dios no pasó nada.",
        "en": "Thank God nothing happened."
      }
    ]
  },
  {
    "id": "ni-ni",
    "label": "Ni … ni",
    "kind": "pattern",
    "meaning": "Neither … nor.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "No había ni comida ni dinero.",
        "en": "There was neither food nor money."
      },
      {
        "es": "No quiero ni café ni té.",
        "en": "I want neither coffee nor tea."
      }
    ]
  },
  {
    "id": "dar-un-paso",
    "label": "Dar un paso",
    "kind": "phrase",
    "meaning": "To take a step.",
    "note": "Spanish gives a step: dar un paso. Dar unos pasos atrás is to step back.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "Dio un paso atrás.",
        "en": "He took a step back."
      },
      {
        "es": "Da un paso adelante.",
        "en": "Take a step forward."
      }
    ]
  },
  {
    "id": "a-mi-lado",
    "label": "A mi lado",
    "kind": "phrase",
    "meaning": "Next to me.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "Ponte aquí a mi lado.",
        "en": "Get over here next to me."
      },
      {
        "es": "Siéntate a mi lado.",
        "en": "Sit next to me."
      }
    ]
  },
  {
    "id": "tiene-de-todo",
    "label": "Tiene de todo",
    "kind": "phrase",
    "meaning": "It has everything.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "La casa es pequeña, pero tiene de todo.",
        "en": "The house is small, but it has everything."
      },
      {
        "es": "Ese mercado tiene de todo.",
        "en": "That market has everything."
      }
    ]
  },
  {
    "id": "me-tuve-que-ir",
    "label": "Me tuve que ir",
    "kind": "phrase",
    "meaning": "I had to leave.",
    "note": "Me tuve que ir means I had to leave, often because something forced it.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "Me tuve que ir de la ciudad.",
        "en": "I had to leave the city."
      },
      {
        "es": "Me tuve que ir temprano.",
        "en": "I had to leave early."
      },
      {
        "es": "Me tuve que ir.",
        "en": "I had to leave."
      }
    ]
  },
  {
    "id": "en-ese-caso",
    "label": "En ese caso",
    "kind": "phrase",
    "meaning": "In that case.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "En ese caso no lo haría.",
        "en": "In that case I wouldn’t do it."
      },
      {
        "es": "En ese caso, mejor esperamos.",
        "en": "In that case, we’d better wait."
      }
    ]
  },
  {
    "id": "hacer-un-trato",
    "label": "Hacer un trato",
    "kind": "phrase",
    "meaning": "To make a deal.",
    "introducedIn": 77,
    "examples": [
      {
        "es": "Hagamos un trato.",
        "en": "Let’s make a deal."
      },
      {
        "es": "Hicimos un trato.",
        "en": "We made a deal."
      }
    ]
  },
  {
    "id": "el-arma",
    "label": "El arma",
    "kind": "word",
    "meaning": "The weapon.",
    "note": "Arma is feminine, but it takes el: el arma nueva.",
    "introducedIn": 77,
    "parentId": "el-agua",
    "examples": [
      {
        "es": "Hay que encontrar el arma.",
        "en": "We have to find the weapon."
      },
      {
        "es": "El arma nueva está en la caja.",
        "en": "The new weapon is in the box."
      },
      {
        "es": "El arma está nueva.",
        "en": "The weapon is new."
      }
    ]
  },
  {
    "id": "ser",
    "label": "Ser",
    "kind": "word",
    "meaning": "To be, for identity, origin, time, and lasting traits.",
    "note": "Soy de la Ciudad de México names origin. Es lunes names the day. Está cansado is a state, so that one is estar. La junta es a las diez uses ser for clock time. In Mexico a work meeting is usually la junta; la reunión also works, and la cita is an appointment or a date.",
    "introducedIn": 1,
    "relatedIds": [
      "estar",
      "hay"
    ],
    "examples": [
      {
        "es": "Soy de la Ciudad de México.",
        "en": "I’m from Mexico City."
      },
      {
        "es": "Ellos son mis vecinos.",
        "en": "They are my neighbors."
      },
      {
        "es": "La junta es a las diez.",
        "en": "The meeting is at ten."
      },
      {
        "es": "La reunión es a las once.",
        "en": "The meeting is at eleven."
      },
      {
        "es": "Soy diseñador, pero hoy estoy cansado.",
        "en": "I’m a designer, but today I’m tired."
      },
      {
        "es": "La junta es aquí.",
        "en": "The meeting is here."
      }
    ]
  },
  {
    "id": "estar",
    "label": "Estar",
    "kind": "word",
    "meaning": "To be, for location, current state, and ongoing actions.",
    "note": "Estoy en la Roma names location. Estoy cansado names a current state. Soy cansado would sound like a lasting trait.",
    "introducedIn": 1,
    "relatedIds": [
      "ser",
      "hay"
    ],
    "examples": [
      {
        "es": "Estoy en la Roma.",
        "en": "I’m in Roma."
      },
      {
        "es": "¿Estás listo?",
        "en": "Are you ready?"
      },
      {
        "es": "El café está cerrado.",
        "en": "The café is closed."
      },
      {
        "es": "El estudio está en la Condesa.",
        "en": "The studio is in Condesa."
      }
    ]
  },
  {
    "id": "hay",
    "label": "Hay",
    "kind": "word",
    "meaning": "There is / there are.",
    "note": "Hay is the present form for there is or there are. It does not change for plural: hay un café, hay dos cafés. Había is the past. Haya is the subjunctive.",
    "introducedIn": 1,
    "relatedIds": [
      "ser",
      "estar",
      "haya"
    ],
    "examples": [
      {
        "es": "Hay un café en la esquina.",
        "en": "There’s a café on the corner."
      },
      {
        "es": "¿Hay lugar para dos?",
        "en": "Is there room for two?"
      },
      {
        "es": "Ayer había mucha gente.",
        "en": "Yesterday there were a lot of people."
      },
      {
        "es": "Hay dos lugares libres.",
        "en": "There are two free seats."
      }
    ]
  },
  {
    "id": "tener",
    "label": "Tener",
    "kind": "word",
    "meaning": "To have.",
    "note": "Tengo hambre and tengo frío use tener for states English often puts with be. Tener que is obligation.",
    "introducedIn": 2,
    "relatedIds": [
      "ir"
    ],
    "examples": [
      {
        "es": "Tengo dos hermanas.",
        "en": "I have two sisters."
      },
      {
        "es": "¿Tienes tiempo ahorita?",
        "en": "Do you have time right now?"
      },
      {
        "es": "Tenemos que salir a las ocho.",
        "en": "We have to leave at eight."
      },
      {
        "es": "Tengo hambre.",
        "en": "I’m hungry."
      },
      {
        "es": "Tengo que ir al banco.",
        "en": "I have to go to the bank."
      },
      {
        "es": "¿Tienes frío?",
        "en": "Are you cold?"
      }
    ]
  },
  {
    "id": "ir",
    "label": "Ir",
    "kind": "word",
    "meaning": "To go.",
    "note": "Voy a + infinitive is the everyday future. Ir a also names a destination: Voy a la oficina.",
    "introducedIn": 2,
    "relatedIds": [
      "tener"
    ],
    "examples": [
      {
        "es": "Voy al trabajo en metro.",
        "en": "I go to work by metro."
      },
      {
        "es": "¿Vas a la junta?",
        "en": "Are you going to the meeting?"
      },
      {
        "es": "Vamos a pedir ahora.",
        "en": "We’re going to order now."
      },
      {
        "es": "Fui al banco en la mañana.",
        "en": "I went to the bank in the morning."
      },
      {
        "es": "Vamos a llegar tarde.",
        "en": "We’re going to arrive late."
      },
      {
        "es": "Ellos van en camión.",
        "en": "They go by bus."
      }
    ]
  },
  {
    "id": "hacer",
    "label": "Hacer",
    "kind": "word",
    "meaning": "To do or make.",
    "note": "Present on the parent card; impersonal hace also covers weather and elapsed time.",
    "introducedIn": 3,
    "parentId": "",
    "relatedIds": [
      "poder",
      "querer"
    ],
    "examples": [
      {
        "es": "Ellos hacen café los viernes.",
        "en": "They make coffee on Fridays."
      },
      {
        "es": "¿Qué haces el sábado?",
        "en": "What are you doing on Saturday?"
      },
      {
        "es": "Hace frío en la mañana.",
        "en": "It’s cold in the morning."
      },
      {
        "es": "Hace dos años que vivo aquí.",
        "en": "I’ve lived here for two years."
      }
    ]
  },
  {
    "id": "poder",
    "label": "Poder",
    "kind": "word",
    "meaning": "Can; to be able to.",
    "note": "Use with an infinitive for ability or permission.",
    "introducedIn": 3,
    "parentId": "",
    "relatedIds": [
      "querer",
      "hacer"
    ],
    "examples": [
      {
        "es": "¿Puedes hablar más despacio?",
        "en": "Can you speak more slowly?"
      },
      {
        "es": "Aquí se puede pagar con tarjeta.",
        "en": "You can pay by card here."
      },
      {
        "es": "Puedo hacerlo mañana.",
        "en": "I can do it tomorrow."
      }
    ]
  },
  {
    "id": "querer",
    "label": "Querer",
    "kind": "word",
    "meaning": "To want.",
    "note": "Use a noun for what you want or an infinitive for what you want to do.",
    "introducedIn": 3,
    "parentId": "",
    "relatedIds": [
      "gustar",
      "querer-preterite",
      "querer-imperfect"
    ],
    "examples": [
      {
        "es": "Quiero un café de olla.",
        "en": "I want a café de olla."
      },
      {
        "es": "¿Quieres ir al cine?",
        "en": "Do you want to go to the movies?"
      },
      {
        "es": "Queremos una mesa cerca de la ventana.",
        "en": "We want a table by the window."
      },
      {
        "es": "Quiero lo que te gusta a ti.",
        "en": "I want what you like."
      }
    ]
  },
  {
    "id": "gustar",
    "label": "Gustar",
    "kind": "word",
    "meaning": "To like.",
    "note": "The pronoun identifies the person; the verb agrees with what they like.",
    "introducedIn": 3,
    "parentId": "",
    "relatedIds": [
      "querer"
    ],
    "examples": [
      {
        "es": "Me gusta caminar por la Roma.",
        "en": "I like walking around Roma."
      },
      {
        "es": "¿Te gustan los tacos al pastor?",
        "en": "Do you like tacos al pastor?"
      },
      {
        "es": "A ella le gusta llegar temprano.",
        "en": "She likes to arrive early."
      }
    ]
  },
  {
    "id": "que-interrogative",
    "label": "Qué",
    "kind": "word",
    "meaning": "What.",
    "note": "Qué takes an accent in questions. Que without an accent joins clauses.",
    "introducedIn": 4,
    "relatedIds": [
      "quien",
      "como-interrogative"
    ],
    "examples": [
      {
        "es": "¿Qué quieres tomar?",
        "en": "What do you want to drink?"
      },
      {
        "es": "¿Qué hora es?",
        "en": "What time is it?"
      }
    ]
  },
  {
    "id": "quien",
    "label": "Quién",
    "kind": "word",
    "meaning": "Who.",
    "note": "Quién asks about a person. Quiénes is the plural.",
    "introducedIn": 4,
    "relatedIds": [
      "que-interrogative"
    ],
    "examples": [
      {
        "es": "¿Quién habla?",
        "en": "Who’s speaking?"
      },
      {
        "es": "¿Con quién vas?",
        "en": "Who are you going with?"
      }
    ]
  },
  {
    "id": "donde",
    "label": "Dónde",
    "kind": "word",
    "meaning": "Where.",
    "note": "Dónde asks for a place. Adónde asks where someone is going. De dónde asks origin.",
    "introducedIn": 4,
    "relatedIds": [
      "cuando"
    ],
    "examples": [
      {
        "es": "¿Dónde está el baño?",
        "en": "Where is the bathroom?"
      },
      {
        "es": "¿De dónde eres?",
        "en": "Where are you from?"
      }
    ]
  },
  {
    "id": "cuando",
    "label": "Cuándo",
    "kind": "word",
    "meaning": "When.",
    "note": "Cuándo with an accent asks a question. Cuando without an accent means when in a clause.",
    "introducedIn": 4,
    "relatedIds": [
      "donde"
    ],
    "examples": [
      {
        "es": "¿Cuándo llegas?",
        "en": "When do you arrive?"
      },
      {
        "es": "¿Desde cuándo vives aquí?",
        "en": "Since when have you lived here?"
      }
    ]
  },
  {
    "id": "como-interrogative",
    "label": "Cómo",
    "kind": "word",
    "meaning": "How.",
    "note": "Cómo with an accent asks how. Como without an accent means like or as, or since.",
    "introducedIn": 4,
    "relatedIds": [
      "que-interrogative",
      "como-me-veo"
    ],
    "examples": [
      {
        "es": "¿Cómo estás?",
        "en": "How are you?"
      },
      {
        "es": "¿Cómo se dice esto?",
        "en": "How do you say this?"
      }
    ]
  },
  {
    "id": "cuanto",
    "label": "Cuánto",
    "kind": "word",
    "meaning": "How much / how many.",
    "note": "Cuánto changes with gender and number: cuánta agua, cuántos tacos.",
    "introducedIn": 4,
    "relatedIds": [
      "que-interrogative"
    ],
    "examples": [
      {
        "es": "¿Cuánto cuesta?",
        "en": "How much does it cost?"
      },
      {
        "es": "¿Cuántos son?",
        "en": "How many of you are there?"
      },
      {
        "es": "¿Cuántos tacos quieres?",
        "en": "How many tacos do you want?"
      }
    ]
  },
  {
    "id": "por-que",
    "label": "Por qué",
    "kind": "phrase",
    "meaning": "Why.",
    "note": "Por qué is two words in a question. Porque is because. El porqué is the reason.",
    "introducedIn": 4,
    "relatedIds": [
      "que-interrogative"
    ],
    "examples": [
      {
        "es": "¿Por qué llegaste tarde?",
        "en": "Why did you arrive late?"
      },
      {
        "es": "No sé por qué cerraron.",
        "en": "I don’t know why they closed."
      }
    ]
  },
  {
    "id": "reservar",
    "label": "Reservar",
    "kind": "word",
    "meaning": "To reserve.",
    "note": "In Mexico both reservar and apartar work for a table. Hotels, flights, and many restaurants use reservar. The usual noun is reservación.",
    "introducedIn": 21,
    "relatedIds": [
      "apartar",
      "reservacion"
    ],
    "examples": [
      {
        "es": "Quiero reservar una mesa para las ocho.",
        "en": "I want to reserve a table for eight."
      },
      {
        "es": "¿Ya reservaste el hotel?",
        "en": "Did you already reserve the hotel?"
      },
      {
        "es": "Reservamos el vuelo ayer.",
        "en": "We reserved the flight yesterday."
      }
    ]
  },
  {
    "id": "reservacion",
    "label": "Reservación",
    "kind": "word",
    "meaning": "Reservation.",
    "note": "In Mexico the everyday noun is reservación. Reserva is also understood.",
    "introducedIn": 21,
    "parentId": "reservar",
    "relatedIds": [
      "apartar"
    ],
    "examples": [
      {
        "es": "Tengo una reservación a nombre de Luis.",
        "en": "I have a reservation under Luis."
      },
      {
        "es": "¿Me confirmas la reservación?",
        "en": "Can you confirm the reservation for me?"
      }
    ]
  },
  {
    "id": "ser-infinitive",
    "label": "ser",
    "kind": "pattern",
    "meaning": "To be, as an infinitive.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Quiero ser puntual.",
        "en": "I want to be on time."
      },
      {
        "es": "Es difícil ser claro.",
        "en": "It’s hard to be clear."
      }
    ]
  },
  {
    "id": "ser-preterite",
    "label": "fui / fue / fuimos",
    "kind": "pattern",
    "meaning": "Was, for a completed identity or event.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Fui muy puntual ayer.",
        "en": "I was very punctual yesterday."
      },
      {
        "es": "La junta fue a las diez.",
        "en": "The meeting was at ten."
      },
      {
        "es": "Fuimos vecinos un año.",
        "en": "We were neighbors for a year."
      }
    ]
  },
  {
    "id": "ser-imperfect",
    "label": "era / eras / éramos",
    "kind": "pattern",
    "meaning": "Was, for a background identity or scene.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Era de noche.",
        "en": "It was nighttime."
      },
      {
        "es": "Éramos vecinos.",
        "en": "We were neighbors."
      },
      {
        "es": "Eras muy puntual.",
        "en": "You were very punctual."
      }
    ]
  },
  {
    "id": "ser-future",
    "label": "seré / será / seremos",
    "kind": "pattern",
    "meaning": "Will be.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Mañana será martes.",
        "en": "Tomorrow will be Tuesday."
      },
      {
        "es": "Seré más claro.",
        "en": "I’ll be clearer."
      },
      {
        "es": "La junta será aquí.",
        "en": "The meeting will be here."
      }
    ]
  },
  {
    "id": "ser-conditional",
    "label": "sería / seríamos",
    "kind": "pattern",
    "meaning": "Would be.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Sería mejor esperar.",
        "en": "It would be better to wait."
      },
      {
        "es": "Yo sería más puntual.",
        "en": "I would be more punctual."
      }
    ]
  },
  {
    "id": "ser-gerund",
    "label": "siendo",
    "kind": "pattern",
    "meaning": "Being.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Siendo sincero, no me gustó.",
        "en": "Being honest, I didn’t like it."
      },
      {
        "es": "Sigue siendo el mismo café.",
        "en": "It’s still the same café."
      }
    ]
  },
  {
    "id": "ser-participle",
    "label": "sido",
    "kind": "pattern",
    "meaning": "Been, with haber.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Ha sido un día largo.",
        "en": "It has been a long day."
      },
      {
        "es": "He sido paciente.",
        "en": "I have been patient."
      }
    ]
  },
  {
    "id": "ser-subjunctive",
    "label": "sea / seas / seamos",
    "kind": "pattern",
    "meaning": "Be, after a subjunctive trigger.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Puede que sea tarde.",
        "en": "It may be late."
      },
      {
        "es": "Quiero que seas puntual.",
        "en": "I want you to be on time."
      }
    ]
  },
  {
    "id": "ser-imperfect-subjunctive",
    "label": "fuera / fuéramos",
    "kind": "pattern",
    "meaning": "Were, in a hypothetical.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Si fuera más fácil, lo haría.",
        "en": "If it were easier, I would do it."
      },
      {
        "es": "Si yo fuera tú, esperaría.",
        "en": "If I were you, I would wait."
      }
    ]
  },
  {
    "id": "ser-commands",
    "label": "sé / no seas",
    "kind": "pattern",
    "meaning": "Be. Don’t be.",
    "introducedIn": 1,
    "parentId": "ser",
    "examples": [
      {
        "es": "Sé puntual.",
        "en": "Be on time."
      },
      {
        "es": "No seas grosero.",
        "en": "Don’t be rude."
      }
    ]
  },
  {
    "id": "estar-infinitive",
    "label": "estar",
    "kind": "pattern",
    "meaning": "To be, as an infinitive.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Necesito estar listo.",
        "en": "I need to be ready."
      },
      {
        "es": "Quiero estar en casa.",
        "en": "I want to be at home."
      }
    ]
  },
  {
    "id": "estar-preterite",
    "label": "estuve / estuvo / estuvimos",
    "kind": "pattern",
    "meaning": "Was, for a finished stay or state.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Ayer estuve en la Roma.",
        "en": "Yesterday I was in Roma."
      },
      {
        "es": "El café estuvo cerrado.",
        "en": "The café was closed."
      }
    ]
  },
  {
    "id": "estar-imperfect",
    "label": "estaba / estábamos",
    "kind": "pattern",
    "meaning": "Was, for a background location or state.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Estaba en casa.",
        "en": "I was at home."
      },
      {
        "es": "Estábamos cansados.",
        "en": "We were tired."
      }
    ]
  },
  {
    "id": "estar-future",
    "label": "estaré / estará",
    "kind": "pattern",
    "meaning": "Will be.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Mañana estaré aquí.",
        "en": "Tomorrow I’ll be here."
      },
      {
        "es": "El café estará abierto.",
        "en": "The café will be open."
      }
    ]
  },
  {
    "id": "estar-conditional",
    "label": "estaría",
    "kind": "pattern",
    "meaning": "Would be.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Estaría mejor en casa.",
        "en": "I would be better off at home."
      },
      {
        "es": "Estaría cerrado a esta hora.",
        "en": "It would be closed at this hour."
      }
    ]
  },
  {
    "id": "estar-gerund",
    "label": "estando",
    "kind": "pattern",
    "meaning": "Being, for estar.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Estando en casa, trabajo mejor.",
        "en": "Being at home, I work better."
      },
      {
        "es": "Estando cansado, me fui.",
        "en": "Being tired, I left."
      }
    ]
  },
  {
    "id": "estar-participle",
    "label": "estado",
    "kind": "pattern",
    "meaning": "Been, with haber.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "He estado ocupado.",
        "en": "I have been busy."
      },
      {
        "es": "Ha estado cerrado.",
        "en": "It has been closed."
      }
    ]
  },
  {
    "id": "estar-subjunctive",
    "label": "esté / estés",
    "kind": "pattern",
    "meaning": "Be, after a subjunctive trigger.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Cuando estés listo, avísame.",
        "en": "When you’re ready, let me know."
      },
      {
        "es": "Espero que esté abierto.",
        "en": "I hope it’s open."
      }
    ]
  },
  {
    "id": "estar-imperfect-subjunctive",
    "label": "estuviera / estuviéramos",
    "kind": "pattern",
    "meaning": "Were, in a hypothetical.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Si estuviera en casa, abriría.",
        "en": "If I were at home, I would open up."
      },
      {
        "es": "Si estuviéramos listos, saldríamos.",
        "en": "If we were ready, we would leave."
      }
    ]
  },
  {
    "id": "estar-commands",
    "label": "está / no estés",
    "kind": "pattern",
    "meaning": "Be. Don’t be.",
    "introducedIn": 1,
    "parentId": "estar",
    "examples": [
      {
        "es": "Está quieto un momento.",
        "en": "Be still for a moment."
      },
      {
        "es": "No estés triste.",
        "en": "Don’t be sad."
      }
    ]
  },
  {
    "id": "hay-infinitive",
    "label": "haber",
    "kind": "pattern",
    "meaning": "To have, or there to be, as an infinitive.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Tiene que haber una razón.",
        "en": "There has to be a reason."
      },
      {
        "es": "Puede haber un error.",
        "en": "There may be a mistake."
      }
    ]
  },
  {
    "id": "hay-preterite",
    "label": "hubo",
    "kind": "pattern",
    "meaning": "There was, for a finished event.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Hubo un problema.",
        "en": "There was a problem."
      },
      {
        "es": "Ayer hubo mucha gente.",
        "en": "Yesterday there were a lot of people."
      }
    ]
  },
  {
    "id": "hay-imperfect",
    "label": "había",
    "kind": "pattern",
    "meaning": "There was, as background.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Había dos lugares libres.",
        "en": "There were two free seats."
      },
      {
        "es": "Había mucho ruido.",
        "en": "There was a lot of noise."
      }
    ]
  },
  {
    "id": "hay-future",
    "label": "habrá",
    "kind": "pattern",
    "meaning": "There will be.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Habrá lugar mañana.",
        "en": "There will be room tomorrow."
      },
      {
        "es": "Habrá tráfico.",
        "en": "There will be traffic."
      }
    ]
  },
  {
    "id": "hay-conditional",
    "label": "habría",
    "kind": "pattern",
    "meaning": "There would be.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Habría más tiempo.",
        "en": "There would be more time."
      },
      {
        "es": "Habría lugar si llegáramos temprano.",
        "en": "There would be room if we arrived early."
      }
    ]
  },
  {
    "id": "hay-gerund",
    "label": "habiendo",
    "kind": "pattern",
    "meaning": "There being.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Habiendo tanta gente, esperamos.",
        "en": "There being so many people, we waited."
      },
      {
        "es": "Habiendo un café cerca, no fuimos lejos.",
        "en": "There being a café nearby, we didn’t go far."
      }
    ]
  },
  {
    "id": "hay-participle",
    "label": "ha habido",
    "kind": "pattern",
    "meaning": "There has been.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Ha habido un problema.",
        "en": "There has been a problem."
      },
      {
        "es": "Ha habido cambios.",
        "en": "There have been changes."
      }
    ]
  },
  {
    "id": "hay-imperfect-subjunctive",
    "label": "hubiera",
    "kind": "pattern",
    "meaning": "There were, in a hypothetical.",
    "introducedIn": 1,
    "parentId": "hay",
    "examples": [
      {
        "es": "Si hubiera tiempo, iría.",
        "en": "If there were time, I would go."
      },
      {
        "es": "Si hubiera café, pediría uno.",
        "en": "If there were coffee, I would order one."
      }
    ]
  },
  {
    "id": "tener-infinitive",
    "label": "tener",
    "kind": "pattern",
    "meaning": "To have, as an infinitive.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Quiero tener tiempo.",
        "en": "I want to have time."
      },
      {
        "es": "Es bueno tener un plan.",
        "en": "It’s good to have a plan."
      }
    ]
  },
  {
    "id": "tener-preterite",
    "label": "tuve / tuvo / tuvimos",
    "kind": "pattern",
    "meaning": "Had, for a finished occasion.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Ayer tuve una junta.",
        "en": "Yesterday I had a meeting."
      },
      {
        "es": "Tuvo que salir temprano.",
        "en": "He had to leave early."
      }
    ]
  },
  {
    "id": "tener-imperfect",
    "label": "tenía / tenías / teníamos",
    "kind": "pattern",
    "meaning": "Had, as background.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Tenía hambre.",
        "en": "I was hungry."
      },
      {
        "es": "Teníamos prisa.",
        "en": "We were in a hurry."
      },
      {
        "es": "¿Tenías tiempo ayer?",
        "en": "Did you have time yesterday?"
      }
    ]
  },
  {
    "id": "tener-future",
    "label": "tendré / tendrá",
    "kind": "pattern",
    "meaning": "Will have.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Mañana tendré tiempo.",
        "en": "Tomorrow I’ll have time."
      },
      {
        "es": "Tendrás que salir temprano.",
        "en": "You’ll have to leave early."
      }
    ]
  },
  {
    "id": "tener-conditional",
    "label": "tendría",
    "kind": "pattern",
    "meaning": "Would have.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Tendría más tiempo el viernes.",
        "en": "I would have more time on Friday."
      },
      {
        "es": "Tendría que salir ya.",
        "en": "I would have to leave now."
      }
    ]
  },
  {
    "id": "tener-gerund",
    "label": "teniendo",
    "kind": "pattern",
    "meaning": "Having.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Teniendo tiempo, te ayudo.",
        "en": "If I have time, I’ll help you."
      },
      {
        "es": "Teniendo hambre, pedimos algo.",
        "en": "Being hungry, we ordered something."
      }
    ]
  },
  {
    "id": "tener-participle",
    "label": "tenido",
    "kind": "pattern",
    "meaning": "Had, with haber.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "He tenido un día pesado.",
        "en": "I’ve had a heavy day."
      },
      {
        "es": "Ha tenido que salir.",
        "en": "He has had to leave."
      }
    ]
  },
  {
    "id": "tener-subjunctive",
    "label": "tenga / tengas",
    "kind": "pattern",
    "meaning": "Have, after a subjunctive trigger.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Espero que tengas tiempo.",
        "en": "I hope you have time."
      },
      {
        "es": "Cuando tenga las llaves, entro.",
        "en": "When I have the keys, I’ll go in."
      }
    ]
  },
  {
    "id": "tener-imperfect-subjunctive",
    "label": "tuviera / tuviéramos",
    "kind": "pattern",
    "meaning": "Had, in a hypothetical.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Si tuviera tiempo, iría.",
        "en": "If I had time, I would go."
      },
      {
        "es": "Si tuviéramos las llaves, entraríamos.",
        "en": "If we had the keys, we would go in."
      }
    ]
  },
  {
    "id": "tener-commands",
    "label": "ten / no tengas",
    "kind": "pattern",
    "meaning": "Have. Don’t have.",
    "introducedIn": 2,
    "parentId": "tener",
    "examples": [
      {
        "es": "Ten paciencia.",
        "en": "Have patience."
      },
      {
        "es": "No tengas prisa.",
        "en": "Don’t be in a hurry."
      }
    ]
  },
  {
    "id": "ir-preterite",
    "label": "fui / fuiste / fuimos",
    "kind": "pattern",
    "meaning": "Went.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "¿Fuiste al banco?",
        "en": "Did you go to the bank?"
      },
      {
        "es": "Fuimos juntos en metro.",
        "en": "We went together by metro."
      },
      {
        "es": "Fueron a la oficina.",
        "en": "They went to the office."
      }
    ]
  },
  {
    "id": "ir-infinitive",
    "label": "ir",
    "kind": "pattern",
    "meaning": "To go, as an infinitive.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Quiero ir al banco.",
        "en": "I want to go to the bank."
      },
      {
        "es": "Es fácil ir en metro.",
        "en": "It’s easy to go by metro."
      }
    ]
  },
  {
    "id": "ir-imperfect",
    "label": "iba / íbamos",
    "kind": "pattern",
    "meaning": "Was going.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Iba al trabajo.",
        "en": "I was going to work."
      },
      {
        "es": "Íbamos en metro.",
        "en": "We were going by metro."
      }
    ]
  },
  {
    "id": "ir-future",
    "label": "iré / irá",
    "kind": "pattern",
    "meaning": "Will go.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Mañana iré al banco.",
        "en": "Tomorrow I’ll go to the bank."
      },
      {
        "es": "Iremos juntos.",
        "en": "We’ll go together."
      }
    ]
  },
  {
    "id": "ir-conditional",
    "label": "iría",
    "kind": "pattern",
    "meaning": "Would go.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Iría, pero tengo una junta.",
        "en": "I would go, but I have a meeting."
      },
      {
        "es": "Iríamos en metro.",
        "en": "We would go by metro."
      }
    ]
  },
  {
    "id": "ir-gerund",
    "label": "yendo",
    "kind": "pattern",
    "meaning": "Going.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Voy yendo al banco.",
        "en": "I’m on my way to the bank."
      },
      {
        "es": "Yendo en metro, llego más rápido.",
        "en": "Going by metro, I arrive faster."
      }
    ]
  },
  {
    "id": "ir-participle",
    "label": "ido",
    "kind": "pattern",
    "meaning": "Gone.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Ya he ido al banco.",
        "en": "I’ve already gone to the bank."
      },
      {
        "es": "Ha ido a la oficina.",
        "en": "He has gone to the office."
      }
    ]
  },
  {
    "id": "ir-subjunctive",
    "label": "vaya / vayas / vayan",
    "kind": "pattern",
    "meaning": "Go, after a subjunctive trigger.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Quiero que vayas al banco.",
        "en": "I want you to go to the bank."
      },
      {
        "es": "Cuando vaya, te aviso.",
        "en": "When I go, I’ll let you know."
      }
    ]
  },
  {
    "id": "ir-imperfect-subjunctive",
    "label": "fuera / fuéramos",
    "kind": "pattern",
    "meaning": "Went, in a hypothetical.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Si fuera al banco, pagaría hoy.",
        "en": "If I went to the bank, I would pay today."
      },
      {
        "es": "Si fuéramos en metro, llegaríamos antes.",
        "en": "If we went by metro, we would arrive sooner."
      }
    ]
  },
  {
    "id": "ir-commands",
    "label": "ve / vete / no vayas",
    "kind": "pattern",
    "meaning": "Go. Don’t go.",
    "introducedIn": 2,
    "parentId": "ir",
    "examples": [
      {
        "es": "Ve al banco ahora.",
        "en": "Go to the bank now."
      },
      {
        "es": "No vayas solo.",
        "en": "Don’t go alone."
      },
      {
        "es": "Vete ya, vas tarde.",
        "en": "Leave now, you’re late."
      },
      {
        "es": "Vámonos, ya es hora.",
        "en": "Let’s go, it’s time."
      }
    ]
  },
  {
    "id": "hacer-infinitive",
    "label": "hacer",
    "kind": "pattern",
    "meaning": "To do or make.",
    "note": "Unchanged after quiero or hay que.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Quiero hacer la tarea.",
        "en": "I want to do my homework."
      },
      {
        "es": "Hay que hacer un plan.",
        "en": "We need to make a plan."
      }
    ]
  },
  {
    "id": "hacer-preterite",
    "label": "hice / hizo",
    "kind": "pattern",
    "meaning": "Did or made on a finished occasion.",
    "note": "Use hice for yo and hizo for él, ella, or usted.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [
      "hacer-imperfect"
    ],
    "examples": [
      {
        "es": "Ayer hice café.",
        "en": "I made coffee yesterday."
      },
      {
        "es": "Ayer hizo frío en la mañana.",
        "en": "It was cold yesterday morning."
      }
    ]
  },
  {
    "id": "hacer-imperfect",
    "label": "hacía / hacíamos",
    "kind": "pattern",
    "meaning": "Used to do or was doing.",
    "note": "Past habit or scene-setting.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [
      "hacer-preterite"
    ],
    "examples": [
      {
        "es": "Antes hacíamos la comida los viernes.",
        "en": "We used to make lunch on Fridays."
      },
      {
        "es": "Hacía frío cuando salí.",
        "en": "It was cold when I left."
      }
    ]
  },
  {
    "id": "hacer-future",
    "label": "haré / hará",
    "kind": "pattern",
    "meaning": "Will do or make.",
    "note": "Future stem har-.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Mañana haré la tarea.",
        "en": "I’ll do my homework tomorrow."
      },
      {
        "es": "Hará frío en la mañana.",
        "en": "It’ll be cold in the morning."
      }
    ]
  },
  {
    "id": "hacer-conditional",
    "label": "haría",
    "kind": "pattern",
    "meaning": "Would do or make.",
    "note": "A hypothetical action or advice.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Con más tiempo, Ana haría la comida el viernes.",
        "en": "With more time, Ana would make lunch on Friday."
      },
      {
        "es": "Yo haría un plan primero.",
        "en": "I’d make a plan first."
      }
    ]
  },
  {
    "id": "hacer-gerund",
    "label": "haciendo",
    "kind": "pattern",
    "meaning": "Doing or making.",
    "note": "Use with estar for ongoing action.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Estoy haciendo la tarea.",
        "en": "I’m doing my homework."
      },
      {
        "es": "Estamos haciendo la comida.",
        "en": "We’re making lunch."
      }
    ]
  },
  {
    "id": "hacer-participle",
    "label": "hecho",
    "kind": "pattern",
    "meaning": "Done or made.",
    "note": "Irregular participle after haber.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Ya he hecho la tarea.",
        "en": "I’ve already done my homework."
      },
      {
        "es": "Ha hecho frío estos días.",
        "en": "It’s been cold these past few days."
      }
    ]
  },
  {
    "id": "hacer-subjunctive",
    "label": "haga / hagas",
    "kind": "pattern",
    "meaning": "Do or make in a wish or pending situation.",
    "note": "Use after a trigger such as quiero que.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Quiero que hagas la tarea.",
        "en": "I want you to do your homework."
      },
      {
        "es": "Cuando haga frío, voy a cerrar la ventana.",
        "en": "When it gets cold, I’ll close the window."
      }
    ]
  },
  {
    "id": "hacer-imperfect-subjunctive",
    "label": "hiciera",
    "kind": "pattern",
    "meaning": "Did or made in an imagined condition.",
    "note": "Use in the si clause of a hypothetical.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Si hiciera frío, me quedaría en casa.",
        "en": "If it were cold, I’d stay home."
      },
      {
        "es": "Si hiciera la tarea hoy, podría salir mañana.",
        "en": "If I did my homework today, I could go out tomorrow."
      }
    ]
  },
  {
    "id": "hacer-commands",
    "label": "haz / no hagas",
    "kind": "pattern",
    "meaning": "Do; don't do.",
    "note": "Affirmative and negative tú commands.",
    "introducedIn": 3,
    "parentId": "hacer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Haz la tarea ahora.",
        "en": "Do your homework now."
      },
      {
        "es": "No hagas ruido.",
        "en": "Don’t make noise."
      }
    ]
  },
  {
    "id": "poder-infinitive",
    "label": "poder",
    "kind": "pattern",
    "meaning": "To be able to.",
    "note": "Unchanged in a chain such as quiero poder ir.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "Quiero poder ir.",
        "en": "I want to be able to go."
      },
      {
        "es": "Es bueno poder descansar.",
        "en": "It’s good to be able to rest."
      }
    ]
  },
  {
    "id": "poder-imperfect",
    "label": "podía / podíamos",
    "kind": "pattern",
    "meaning": "Could, as background.",
    "note": "Describe what was possible at the time.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [
      "poder-preterite"
    ],
    "examples": [
      {
        "es": "No podía entrar porque la puerta estaba cerrada.",
        "en": "I couldn’t get in because the door was closed."
      },
      {
        "es": "Antes podíamos pagar con tarjeta.",
        "en": "We used to be able to pay by card."
      }
    ]
  },
  {
    "id": "poder-future",
    "label": "podré / podrás / podrá",
    "kind": "pattern",
    "meaning": "Will be able to.",
    "note": "Future stem podr-.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "Mañana podré ir.",
        "en": "I’ll be able to go tomorrow."
      },
      {
        "es": "¿Podrás hablar más tarde?",
        "en": "Will you be able to talk later?"
      }
    ]
  },
  {
    "id": "poder-conditional",
    "label": "podría / podrías",
    "kind": "pattern",
    "meaning": "Could; would be able to.",
    "note": "Offer an option or soften a request.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "Podría hacerlo mañana.",
        "en": "I could do it tomorrow."
      },
      {
        "es": "¿Podrías hablar más despacio?",
        "en": "Could you speak more slowly?"
      }
    ]
  },
  {
    "id": "poder-gerund",
    "label": "pudiendo",
    "kind": "pattern",
    "meaning": "Being able to.",
    "note": "Notice the stem vowel u.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "Aun pudiendo ir en coche, prefiero ir en Metro.",
        "en": "Even though I could go by car, I prefer taking the Metro."
      },
      {
        "es": "¿Por qué pagaste en efectivo pudiendo pagar con tarjeta?",
        "en": "Why did you pay cash when you could’ve paid by card?"
      }
    ]
  },
  {
    "id": "poder-participle",
    "label": "podido",
    "kind": "pattern",
    "meaning": "Been able to.",
    "note": "Use with haber to look back up to now.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "No he podido entrar.",
        "en": "I haven’t been able to get in."
      },
      {
        "es": "Por fin hemos podido pagar.",
        "en": "We’ve finally been able to pay."
      }
    ]
  },
  {
    "id": "poder-subjunctive",
    "label": "pueda / puedas",
    "kind": "pattern",
    "meaning": "Be able to in a hope or pending situation.",
    "note": "Espero que calls for the subjunctive. No only negates the action.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "Espero que puedas venir.",
        "en": "I hope you can come."
      },
      {
        "es": "Cuando pueda, te llamo.",
        "en": "When I can, I’ll call you."
      },
      {
        "es": "Que no puedas venir no es un problema.",
        "en": "It’s not a problem that you can’t come."
      }
    ]
  },
  {
    "id": "poder-imperfect-subjunctive",
    "label": "pudiera / pudieras",
    "kind": "pattern",
    "meaning": "Could in an imagined condition.",
    "note": "Use in the si clause of a hypothetical.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [],
    "examples": [
      {
        "es": "Si pudiera, iría.",
        "en": "If I could, I’d go."
      },
      {
        "es": "Si pudieras salir temprano, iríamos juntos.",
        "en": "If you could leave early, we’d go together."
      }
    ]
  },
  {
    "id": "poder-negative-command",
    "label": "poder · commands",
    "kind": "pattern",
    "meaning": "No everyday command pair.",
    "note": "Poder has no everyday command. Prohibit with the action verb, or state the rule with no se puede.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [
      "poder-subjunctive"
    ],
    "examples": [
      {
        "es": "No entres.",
        "en": "Don’t go in."
      },
      {
        "es": "Aquí no se puede entrar.",
        "en": "You can’t go in here."
      }
    ]
  },
  {
    "id": "querer-infinitive",
    "label": "querer",
    "kind": "pattern",
    "meaning": "To want.",
    "note": "Also appears in sin querer, ‘by accident.’",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "No es malo querer descansar.",
        "en": "It’s not bad to want to rest."
      },
      {
        "es": "Tiré el vaso sin querer.",
        "en": "I knocked over the glass by accident."
      }
    ]
  },
  {
    "id": "querer-preterite",
    "label": "quise / quiso",
    "kind": "pattern",
    "meaning": "Wanted on a particular occasion.",
    "note": "Not automatically ‘tried.’",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [
      "querer-imperfect"
    ],
    "examples": [
      {
        "es": "Ayer quise ir al cine, pero no encontré boletos.",
        "en": "Yesterday I wanted to go to the movies, but I couldn’t find tickets."
      },
      {
        "es": "Me invitaron, pero no quise salir.",
        "en": "They invited me, but I decided not to go out."
      }
    ]
  },
  {
    "id": "querer-imperfect",
    "label": "quería / queríamos",
    "kind": "pattern",
    "meaning": "Wanted, as background.",
    "note": "Describe a desire someone already had.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [
      "querer-preterite"
    ],
    "examples": [
      {
        "es": "Quería ir al cine cuando me llamaste.",
        "en": "I wanted to go to the movies when you called me."
      },
      {
        "es": "Queríamos una mesa cerca de la ventana, pero el café estaba lleno.",
        "en": "We wanted a table by the window, but the café was full."
      }
    ]
  },
  {
    "id": "querer-future",
    "label": "querré / querrás / querrá",
    "kind": "pattern",
    "meaning": "Will want.",
    "note": "Future stem querr-.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Después del viaje querré descansar.",
        "en": "After the trip I’ll want to rest."
      },
      {
        "es": "Seguro Ana querrá un café cuando llegue.",
        "en": "I’m sure Ana will want a coffee when she gets here."
      }
    ]
  },
  {
    "id": "querer-conditional",
    "label": "querría",
    "kind": "pattern",
    "meaning": "Would want.",
    "note": "A desire under a condition.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Con este calor, yo no querría caminar tanto.",
        "en": "In this heat, I wouldn’t want to walk that far."
      },
      {
        "es": "Si viviera más cerca, querría ir más seguido.",
        "en": "If I lived closer, I’d want to go more often."
      }
    ]
  },
  {
    "id": "querer-gerund",
    "label": "queriendo",
    "kind": "pattern",
    "meaning": "Wanting or intending.",
    "note": "Show the intention behind an action.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Queriendo ayudar, terminé estorbando.",
        "en": "I was trying to help and ended up getting in the way."
      },
      {
        "es": "Por andar queriendo hacer todo a la vez, se me olvidaron las llaves.",
        "en": "I was trying to do everything at once and forgot my keys."
      }
    ]
  },
  {
    "id": "querer-participle",
    "label": "querido",
    "kind": "pattern",
    "meaning": "Wanted.",
    "note": "Use with haber, often for a long-standing wish.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Siempre he querido ir a Oaxaca.",
        "en": "I’ve always wanted to go to Oaxaca."
      },
      {
        "es": "Desde hace tiempo hemos querido conocer ese cine.",
        "en": "We’ve wanted to check out that movie theater for a while."
      }
    ]
  },
  {
    "id": "querer-subjunctive",
    "label": "quiera / quieras",
    "kind": "pattern",
    "meaning": "Want in a hope or open choice.",
    "note": "Cuando quieras leaves the timing open.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Cuando quieras, salimos.",
        "en": "Whenever you want, we’ll leave."
      },
      {
        "es": "Espero que Ana quiera venir.",
        "en": "I hope Ana wants to come."
      }
    ]
  },
  {
    "id": "querer-imperfect-subjunctive",
    "label": "quisiera",
    "kind": "pattern",
    "meaning": "Would like; wanted in a hypothetical.",
    "note": "Use for a polite request or after hypothetical si.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Quisiera un café de olla, por favor.",
        "en": "I’d like a café de olla, please."
      },
      {
        "es": "Si quisiera ir, te avisaría.",
        "en": "If I wanted to go, I’d let you know."
      }
    ]
  },
  {
    "id": "querer-commands",
    "label": "quiere / no quieras",
    "kind": "pattern",
    "meaning": "Love; don’t try to.",
    "note": "Affirmative quiere is uncommon as a command; no quieras is useful in advice.",
    "introducedIn": 3,
    "parentId": "querer",
    "relatedIds": [],
    "examples": [
      {
        "es": "Quiérete tantito.",
        "en": "Show yourself a little love."
      },
      {
        "es": "No quieras hacerlo todo hoy.",
        "en": "Don’t try to do everything today."
      }
    ]
  },
  {
    "id": "gustar-infinitive",
    "label": "gustar",
    "kind": "pattern",
    "meaning": "To like after another verb.",
    "note": "Keep the person pronoun.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Te va a gustar el plan.",
        "en": "You’re going to like the plan."
      },
      {
        "es": "Puede gustarle el café.",
        "en": "He might like the coffee."
      }
    ]
  },
  {
    "id": "gustar-preterite",
    "label": "gustó / gustaron",
    "kind": "pattern",
    "meaning": "Liked on a specific occasion.",
    "note": "Give a verdict; agree with what was liked.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [
      "gustar-imperfect"
    ],
    "examples": [
      {
        "es": "Me gustó la película.",
        "en": "I liked the movie."
      },
      {
        "es": "Nos gustaron los tacos.",
        "en": "We liked the tacos."
      }
    ]
  },
  {
    "id": "gustar-imperfect",
    "label": "gustaba / gustaban",
    "kind": "pattern",
    "meaning": "Used to like; liked as background.",
    "note": "Describe an established past taste.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [
      "gustar-preterite"
    ],
    "examples": [
      {
        "es": "De niño me gustaba el pan dulce.",
        "en": "As a kid I liked Mexican sweet bread."
      },
      {
        "es": "Antes nos gustaban los tacos de ese puesto.",
        "en": "We used to like the tacos from that stand."
      }
    ]
  },
  {
    "id": "gustar-future",
    "label": "gustará / gustarán",
    "kind": "pattern",
    "meaning": "Will like.",
    "note": "Predict a reaction; agree with what will be liked.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Te gustará este café.",
        "en": "You’ll like this coffee."
      },
      {
        "es": "Les gustarán los tacos.",
        "en": "They’ll like the tacos."
      }
    ]
  },
  {
    "id": "gustar-conditional",
    "label": "gustaría",
    "kind": "pattern",
    "meaning": "Would like.",
    "note": "Make a polite request or proposal.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Me gustaría un café de olla.",
        "en": "I’d like a café de olla."
      },
      {
        "es": "Me gustaría ir al cine.",
        "en": "I’d like to go to the movies."
      }
    ]
  },
  {
    "id": "gustar-gerund",
    "label": "gustando",
    "kind": "pattern",
    "meaning": "Liking.",
    "note": "Use with estar or seguir for a developing or continuing reaction.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Me está gustando este café.",
        "en": "I’m liking this coffee."
      },
      {
        "es": "Sigue gustándome caminar por la Roma.",
        "en": "I still like walking around Roma."
      }
    ]
  },
  {
    "id": "gustar-participle",
    "label": "gustado",
    "kind": "pattern",
    "meaning": "Liked up to now.",
    "note": "Change ha to han with plural things; keep gustado unchanged.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Hasta ahora me ha gustado la película.",
        "en": "I’ve liked the movie so far."
      },
      {
        "es": "Siempre nos han gustado los tacos de aquí.",
        "en": "We’ve always liked the tacos here."
      }
    ]
  },
  {
    "id": "gustar-subjunctive",
    "label": "guste / gusten",
    "kind": "pattern",
    "meaning": "Like in a hope or open choice.",
    "note": "Keep the normal gustar agreement after espero que.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Espero que te guste el café.",
        "en": "I hope you like the coffee."
      },
      {
        "es": "Espero que te gusten los tacos.",
        "en": "I hope you like the tacos."
      }
    ]
  },
  {
    "id": "gustar-imperfect-subjunctive",
    "label": "gustara",
    "kind": "pattern",
    "meaning": "Liked in an imagined condition.",
    "note": "Use after hypothetical si.",
    "introducedIn": 3,
    "parentId": "gustar",
    "relatedIds": [],
    "examples": [
      {
        "es": "Si me gustara más el café de ahí, iría seguido.",
        "en": "If I liked the coffee there more, I’d go often."
      },
      {
        "es": "Si te gustara el cine de terror, iríamos a esa función.",
        "en": "If you liked horror movies, we’d go to that showing."
      }
    ]
  },
  {
    "id": "decir-infinitive",
    "label": "decir",
    "kind": "pattern",
    "meaning": "To say, as an infinitive.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Quiero decir la verdad.",
        "en": "I want to tell the truth."
      },
      {
        "es": "Es fácil decir la verdad.",
        "en": "It’s easy to tell the truth."
      }
    ]
  },
  {
    "id": "decir-preterite",
    "label": "dije",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Ayer dije la verdad.",
        "en": "Yesterday I told the truth."
      },
      {
        "es": "En la mañana dije la verdad.",
        "en": "In the morning I told the truth."
      }
    ]
  },
  {
    "id": "decir-imperfect",
    "label": "decía",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Antes decía la verdad.",
        "en": "I used to tell the truth."
      },
      {
        "es": "Siempre decía la verdad.",
        "en": "I always used to tell the truth."
      }
    ]
  },
  {
    "id": "decir-future",
    "label": "diré",
    "kind": "pattern",
    "meaning": "Will say.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Mañana diré la verdad.",
        "en": "Tomorrow I’ll tell the truth."
      },
      {
        "es": "Luego diré la verdad.",
        "en": "Later I’ll tell the truth."
      }
    ]
  },
  {
    "id": "decir-conditional",
    "label": "diría",
    "kind": "pattern",
    "meaning": "Would say.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Yo diría la verdad.",
        "en": "I would tell the truth."
      },
      {
        "es": "Diría la verdad si pudiera.",
        "en": "I would tell the truth if I could."
      }
    ]
  },
  {
    "id": "decir-gerund",
    "label": "diciendo",
    "kind": "pattern",
    "meaning": "Saying.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Estoy diciendo la verdad.",
        "en": "I’m saying the truth."
      },
      {
        "es": "Sigo diciendo la verdad.",
        "en": "I’m still saying the truth."
      }
    ]
  },
  {
    "id": "decir-participle",
    "label": "dicho",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Ya he dicho la verdad.",
        "en": "I’ve already told the truth."
      },
      {
        "es": "Hoy he dicho la verdad.",
        "en": "Today I’ve told the truth."
      }
    ]
  },
  {
    "id": "decir-subjunctive",
    "label": "diga",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Quiero que digas la verdad.",
        "en": "I want you to tell the truth."
      },
      {
        "es": "Cuando diga la verdad, te aviso.",
        "en": "When I tell the truth, I’ll let you know."
      }
    ]
  },
  {
    "id": "decir-imperfect-subjunctive",
    "label": "dijera",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Si dijera la verdad, te avisaría.",
        "en": "If I told the truth, I would let you know."
      },
      {
        "es": "Si dijeras la verdad, sería más fácil.",
        "en": "If you told the truth, it would be easier."
      }
    ]
  },
  {
    "id": "decir-commands",
    "label": "di / no digas",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "decir",
    "examples": [
      {
        "es": "Di la verdad.",
        "en": "Tell the truth."
      },
      {
        "es": "No digas la verdad.",
        "en": "Don’t tell the truth."
      }
    ]
  },
  {
    "id": "mirar-infinitive",
    "label": "mirar",
    "kind": "pattern",
    "meaning": "To look at, as an infinitive.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Quiero mirar el mapa.",
        "en": "I want to look at the map."
      },
      {
        "es": "Es fácil mirar el mapa.",
        "en": "It’s easy to look at the map."
      }
    ]
  },
  {
    "id": "mirar-preterite",
    "label": "miré",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Ayer miré el mapa.",
        "en": "Yesterday I looked at the map."
      },
      {
        "es": "En la mañana miré el mapa.",
        "en": "In the morning I looked at the map."
      }
    ]
  },
  {
    "id": "mirar-imperfect",
    "label": "miraba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Antes miraba el mapa.",
        "en": "I used to look at the map."
      },
      {
        "es": "Siempre miraba el mapa.",
        "en": "I always used to look at the map."
      }
    ]
  },
  {
    "id": "mirar-future",
    "label": "miraré",
    "kind": "pattern",
    "meaning": "Will look at.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Mañana miraré el mapa.",
        "en": "Tomorrow I’ll look at the map."
      },
      {
        "es": "Luego miraré el mapa.",
        "en": "Later I’ll look at the map."
      }
    ]
  },
  {
    "id": "mirar-conditional",
    "label": "miraría",
    "kind": "pattern",
    "meaning": "Would look at.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Yo miraría el mapa.",
        "en": "I would look at the map."
      },
      {
        "es": "Miraría el mapa si pudiera.",
        "en": "I would look at the map if I could."
      }
    ]
  },
  {
    "id": "mirar-gerund",
    "label": "mirando",
    "kind": "pattern",
    "meaning": "Look ating.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Estoy mirando el mapa.",
        "en": "I’m looking at the map."
      },
      {
        "es": "Sigo mirando el mapa.",
        "en": "I’m still looking at the map."
      }
    ]
  },
  {
    "id": "mirar-participle",
    "label": "mirado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Ya he mirado el mapa.",
        "en": "I’ve already looked at the map."
      },
      {
        "es": "Hoy he mirado el mapa.",
        "en": "Today I’ve looked at the map."
      }
    ]
  },
  {
    "id": "mirar-subjunctive",
    "label": "mire",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Quiero que mires el mapa.",
        "en": "I want you to look at the map."
      },
      {
        "es": "Cuando mire el mapa, te aviso.",
        "en": "When I look at the map, I’ll let you know."
      }
    ]
  },
  {
    "id": "mirar-imperfect-subjunctive",
    "label": "mirara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Si mirara el mapa, te avisaría.",
        "en": "If I looked at the map, I would let you know."
      },
      {
        "es": "Si miraras el mapa, sería más fácil.",
        "en": "If you looked at the map, it would be easier."
      }
    ]
  },
  {
    "id": "mirar-commands",
    "label": "mira / no mires",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "mirar",
    "examples": [
      {
        "es": "Mira el mapa.",
        "en": "Look at the map."
      },
      {
        "es": "No mires el mapa.",
        "en": "Don’t look at the map."
      }
    ]
  },
  {
    "id": "encontrar-infinitive",
    "label": "encontrar",
    "kind": "pattern",
    "meaning": "To find, as an infinitive.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Quiero encontrar las llaves.",
        "en": "I want to find the keys."
      },
      {
        "es": "Es fácil encontrar las llaves.",
        "en": "It’s easy to find the keys."
      }
    ]
  },
  {
    "id": "encontrar-preterite",
    "label": "encontré",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Ayer encontré las llaves.",
        "en": "Yesterday I found the keys."
      },
      {
        "es": "En la mañana encontré las llaves.",
        "en": "In the morning I found the keys."
      }
    ]
  },
  {
    "id": "encontrar-imperfect",
    "label": "encontraba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Antes encontraba las llaves.",
        "en": "I used to find the keys."
      },
      {
        "es": "Siempre encontraba las llaves.",
        "en": "I always used to find the keys."
      }
    ]
  },
  {
    "id": "encontrar-future",
    "label": "encontraré",
    "kind": "pattern",
    "meaning": "Will find.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Mañana encontraré las llaves.",
        "en": "Tomorrow I’ll find the keys."
      },
      {
        "es": "Luego encontraré las llaves.",
        "en": "Later I’ll find the keys."
      }
    ]
  },
  {
    "id": "encontrar-conditional",
    "label": "encontraría",
    "kind": "pattern",
    "meaning": "Would find.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Yo encontraría las llaves.",
        "en": "I would find the keys."
      },
      {
        "es": "Encontraría las llaves si pudiera.",
        "en": "I would find the keys if I could."
      }
    ]
  },
  {
    "id": "encontrar-gerund",
    "label": "encontrando",
    "kind": "pattern",
    "meaning": "Finding.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Estoy encontrando las llaves.",
        "en": "I’m finding the keys."
      },
      {
        "es": "Sigo encontrando las llaves.",
        "en": "I’m still finding the keys."
      }
    ]
  },
  {
    "id": "encontrar-participle",
    "label": "encontrado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Ya he encontrado las llaves.",
        "en": "I’ve already found the keys."
      },
      {
        "es": "Hoy he encontrado las llaves.",
        "en": "Today I’ve found the keys."
      }
    ]
  },
  {
    "id": "encontrar-subjunctive",
    "label": "encuentre",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Quiero que encuentres las llaves.",
        "en": "I want you to find the keys."
      },
      {
        "es": "Cuando encuentre las llaves, te aviso.",
        "en": "When I find the keys, I’ll let you know."
      }
    ]
  },
  {
    "id": "encontrar-imperfect-subjunctive",
    "label": "encontrara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Si encontrara las llaves, te avisaría.",
        "en": "If I found the keys, I would let you know."
      },
      {
        "es": "Si encontraras las llaves, sería más fácil.",
        "en": "If you found the keys, it would be easier."
      }
    ]
  },
  {
    "id": "encontrar-commands",
    "label": "encuentra / no encuentres",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "encontrar",
    "examples": [
      {
        "es": "Encuentra las llaves.",
        "en": "Find the keys."
      },
      {
        "es": "No encuentres las llaves.",
        "en": "Don’t find the keys."
      }
    ]
  },
  {
    "id": "escuchar-infinitive",
    "label": "escuchar",
    "kind": "pattern",
    "meaning": "To listen, as an infinitive.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Quiero escuchar esto.",
        "en": "I want to listen to this."
      },
      {
        "es": "Es fácil escuchar esto.",
        "en": "It’s easy to listen to this."
      }
    ]
  },
  {
    "id": "escuchar-preterite",
    "label": "escuché",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Ayer escuché esto.",
        "en": "Yesterday I listened to this."
      },
      {
        "es": "En la mañana escuché esto.",
        "en": "In the morning I listened to this."
      }
    ]
  },
  {
    "id": "escuchar-imperfect",
    "label": "escuchaba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Antes escuchaba esto.",
        "en": "I used to listen to this."
      },
      {
        "es": "Siempre escuchaba esto.",
        "en": "I always used to listen to this."
      }
    ]
  },
  {
    "id": "escuchar-future",
    "label": "escucharé",
    "kind": "pattern",
    "meaning": "Will listen.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Mañana escucharé esto.",
        "en": "Tomorrow I’ll listen to this."
      },
      {
        "es": "Luego escucharé esto.",
        "en": "Later I’ll listen to this."
      }
    ]
  },
  {
    "id": "escuchar-conditional",
    "label": "escucharía",
    "kind": "pattern",
    "meaning": "Would listen.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Yo escucharía esto.",
        "en": "I would listen to this."
      },
      {
        "es": "Escucharía esto si pudiera.",
        "en": "I would listen to this if I could."
      }
    ]
  },
  {
    "id": "escuchar-gerund",
    "label": "escuchando",
    "kind": "pattern",
    "meaning": "Listening.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Estoy escuchando esto.",
        "en": "I’m listening to this."
      },
      {
        "es": "Sigo escuchando esto.",
        "en": "I’m still listening to this."
      }
    ]
  },
  {
    "id": "escuchar-participle",
    "label": "escuchado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Ya he escuchado esto.",
        "en": "I’ve already listened to this."
      },
      {
        "es": "Hoy he escuchado esto.",
        "en": "Today I’ve listened to this."
      }
    ]
  },
  {
    "id": "escuchar-subjunctive",
    "label": "escuche",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Quiero que escuches esto.",
        "en": "I want you to listen to this."
      },
      {
        "es": "Cuando escuche esto, te aviso.",
        "en": "When I listen to this, I’ll let you know."
      }
    ]
  },
  {
    "id": "escuchar-imperfect-subjunctive",
    "label": "escuchara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Si escuchara esto, te avisaría.",
        "en": "If I listened to this, I would let you know."
      },
      {
        "es": "Si escucharas esto, sería más fácil.",
        "en": "If you listened to this, it would be easier."
      }
    ]
  },
  {
    "id": "escuchar-commands",
    "label": "escucha / no escuches",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "escuchar",
    "examples": [
      {
        "es": "Escucha esto.",
        "en": "Listen to this."
      },
      {
        "es": "No escuches esto.",
        "en": "Don’t listen to this."
      }
    ]
  },
  {
    "id": "entrar-infinitive",
    "label": "entrar",
    "kind": "pattern",
    "meaning": "To go in, as an infinitive.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Quiero entrar a la cocina.",
        "en": "I want to go into the kitchen."
      },
      {
        "es": "Es fácil entrar a la cocina.",
        "en": "It’s easy to go into the kitchen."
      }
    ]
  },
  {
    "id": "entrar-preterite",
    "label": "entré",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Ayer entré a la cocina.",
        "en": "Yesterday I went into the kitchen."
      },
      {
        "es": "En la mañana entré a la cocina.",
        "en": "In the morning I went into the kitchen."
      }
    ]
  },
  {
    "id": "entrar-imperfect",
    "label": "entraba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Antes entraba a la cocina.",
        "en": "I used to go into the kitchen."
      },
      {
        "es": "Siempre entraba a la cocina.",
        "en": "I always used to go into the kitchen."
      }
    ]
  },
  {
    "id": "entrar-future",
    "label": "entraré",
    "kind": "pattern",
    "meaning": "Will go in.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Mañana entraré a la cocina.",
        "en": "Tomorrow I’ll go into the kitchen."
      },
      {
        "es": "Luego entraré a la cocina.",
        "en": "Later I’ll go into the kitchen."
      }
    ]
  },
  {
    "id": "entrar-conditional",
    "label": "entraría",
    "kind": "pattern",
    "meaning": "Would go in.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Yo entraría a la cocina.",
        "en": "I would go into the kitchen."
      },
      {
        "es": "Entraría a la cocina si pudiera.",
        "en": "I would go into the kitchen if I could."
      }
    ]
  },
  {
    "id": "entrar-gerund",
    "label": "entrando",
    "kind": "pattern",
    "meaning": "Go ining.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Estoy entrando a la cocina.",
        "en": "I’m going into the kitchen."
      },
      {
        "es": "Sigo entrando a la cocina.",
        "en": "I’m still going into the kitchen."
      }
    ]
  },
  {
    "id": "entrar-participle",
    "label": "entrado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Ya he entrado a la cocina.",
        "en": "I’ve already gone into the kitchen."
      },
      {
        "es": "Hoy he entrado a la cocina.",
        "en": "Today I’ve gone into the kitchen."
      }
    ]
  },
  {
    "id": "entrar-subjunctive",
    "label": "entre",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Quiero que entres a la cocina.",
        "en": "I want you to go into the kitchen."
      },
      {
        "es": "Cuando entre a la cocina, te aviso.",
        "en": "When I go into the kitchen, I’ll let you know."
      }
    ]
  },
  {
    "id": "entrar-imperfect-subjunctive",
    "label": "entrara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Si entrara a la cocina, te avisaría.",
        "en": "If I went into the kitchen, I would let you know."
      },
      {
        "es": "Si entraras a la cocina, sería más fácil.",
        "en": "If you went into the kitchen, it would be easier."
      }
    ]
  },
  {
    "id": "entrar-commands",
    "label": "entra / no entres",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "entrar",
    "examples": [
      {
        "es": "Entra a la cocina.",
        "en": "Go into the kitchen."
      },
      {
        "es": "No entres a la cocina.",
        "en": "Don’t go into the kitchen."
      }
    ]
  },
  {
    "id": "buscar-infinitive",
    "label": "buscar",
    "kind": "pattern",
    "meaning": "To look for, as an infinitive.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Quiero buscar el celular.",
        "en": "I want to look for the cell phone."
      },
      {
        "es": "Es fácil buscar el celular.",
        "en": "It’s easy to look for the cell phone."
      }
    ]
  },
  {
    "id": "buscar-preterite",
    "label": "busqué",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Ayer busqué el celular.",
        "en": "Yesterday I looked for the cell phone."
      },
      {
        "es": "En la mañana busqué el celular.",
        "en": "In the morning I looked for the cell phone."
      }
    ]
  },
  {
    "id": "buscar-imperfect",
    "label": "buscaba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Antes buscaba el celular.",
        "en": "I used to look for the cell phone."
      },
      {
        "es": "Siempre buscaba el celular.",
        "en": "I always used to look for the cell phone."
      }
    ]
  },
  {
    "id": "buscar-future",
    "label": "buscaré",
    "kind": "pattern",
    "meaning": "Will look for.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Mañana buscaré el celular.",
        "en": "Tomorrow I’ll look for the cell phone."
      },
      {
        "es": "Luego buscaré el celular.",
        "en": "Later I’ll look for the cell phone."
      }
    ]
  },
  {
    "id": "buscar-conditional",
    "label": "buscaría",
    "kind": "pattern",
    "meaning": "Would look for.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Yo buscaría el celular.",
        "en": "I would look for the cell phone."
      },
      {
        "es": "Buscaría el celular si pudiera.",
        "en": "I would look for the cell phone if I could."
      }
    ]
  },
  {
    "id": "buscar-gerund",
    "label": "buscando",
    "kind": "pattern",
    "meaning": "Look foring.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Estoy buscando el celular.",
        "en": "I’m looking for the cell phone."
      },
      {
        "es": "Sigo buscando el celular.",
        "en": "I’m still looking for the cell phone."
      }
    ]
  },
  {
    "id": "buscar-participle",
    "label": "buscado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Ya he buscado el celular.",
        "en": "I’ve already looked for the cell phone."
      },
      {
        "es": "Hoy he buscado el celular.",
        "en": "Today I’ve looked for the cell phone."
      }
    ]
  },
  {
    "id": "buscar-subjunctive",
    "label": "busque",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Quiero que busques el celular.",
        "en": "I want you to look for the cell phone."
      },
      {
        "es": "Cuando busque el celular, te aviso.",
        "en": "When I look for the cell phone, I’ll let you know."
      }
    ]
  },
  {
    "id": "buscar-imperfect-subjunctive",
    "label": "buscara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Si buscara el celular, te avisaría.",
        "en": "If I looked for the cell phone, I would let you know."
      },
      {
        "es": "Si buscaras el celular, sería más fácil.",
        "en": "If you looked for the cell phone, it would be easier."
      }
    ]
  },
  {
    "id": "buscar-commands",
    "label": "busca / no busques",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "buscar",
    "examples": [
      {
        "es": "Busca el celular.",
        "en": "Look for the cell phone."
      },
      {
        "es": "No busques el celular.",
        "en": "Don’t look for the cell phone."
      }
    ]
  },
  {
    "id": "poner-infinitive",
    "label": "poner",
    "kind": "pattern",
    "meaning": "To put, as an infinitive.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Quiero poner las llaves aquí.",
        "en": "I want to put the keys here."
      },
      {
        "es": "Es fácil poner las llaves aquí.",
        "en": "It’s easy to put the keys here."
      }
    ]
  },
  {
    "id": "poner-preterite",
    "label": "puse",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Ayer puse las llaves aquí.",
        "en": "Yesterday I put the keys here."
      },
      {
        "es": "En la mañana puse las llaves aquí.",
        "en": "In the morning I put the keys here."
      }
    ]
  },
  {
    "id": "poner-imperfect",
    "label": "ponía",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Antes ponía las llaves aquí.",
        "en": "I used to put the keys here."
      },
      {
        "es": "Siempre ponía las llaves aquí.",
        "en": "I always used to put the keys here."
      }
    ]
  },
  {
    "id": "poner-future",
    "label": "pondré",
    "kind": "pattern",
    "meaning": "Will put.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Mañana pondré las llaves aquí.",
        "en": "Tomorrow I’ll put the keys here."
      },
      {
        "es": "Luego pondré las llaves aquí.",
        "en": "Later I’ll put the keys here."
      }
    ]
  },
  {
    "id": "poner-conditional",
    "label": "pondría",
    "kind": "pattern",
    "meaning": "Would put.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Yo pondría las llaves aquí.",
        "en": "I would put the keys here."
      },
      {
        "es": "Pondría las llaves aquí si pudiera.",
        "en": "I would put the keys here if I could."
      }
    ]
  },
  {
    "id": "poner-gerund",
    "label": "poniendo",
    "kind": "pattern",
    "meaning": "Puting.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Estoy poniendo las llaves aquí.",
        "en": "I’m putting the keys here."
      },
      {
        "es": "Sigo poniendo las llaves aquí.",
        "en": "I’m still putting the keys here."
      }
    ]
  },
  {
    "id": "poner-participle",
    "label": "puesto",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Ya he puesto las llaves aquí.",
        "en": "I’ve already put the keys here."
      },
      {
        "es": "Hoy he puesto las llaves aquí.",
        "en": "Today I’ve put the keys here."
      }
    ]
  },
  {
    "id": "poner-subjunctive",
    "label": "ponga",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Quiero que pongas las llaves aquí.",
        "en": "I want you to put the keys here."
      },
      {
        "es": "Cuando ponga las llaves aquí, te aviso.",
        "en": "When I put the keys here, I’ll let you know."
      }
    ]
  },
  {
    "id": "poner-imperfect-subjunctive",
    "label": "pusiera",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Si pusiera las llaves aquí, te avisaría.",
        "en": "If I put the keys here, I would let you know."
      },
      {
        "es": "Si pusieras las llaves aquí, sería más fácil.",
        "en": "If you put the keys here, it would be easier."
      }
    ]
  },
  {
    "id": "poner-commands",
    "label": "pon / no pongas",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "poner",
    "examples": [
      {
        "es": "Pon las llaves aquí.",
        "en": "Put the keys here."
      },
      {
        "es": "No pongas las llaves aquí.",
        "en": "Don’t put the keys here."
      }
    ]
  },
  {
    "id": "ayudar-infinitive",
    "label": "ayudar",
    "kind": "pattern",
    "meaning": "To help, as an infinitive.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Quiero ayudar a tu hermana.",
        "en": "I want to help your sister."
      },
      {
        "es": "Es fácil ayudar a tu hermana.",
        "en": "It’s easy to help your sister."
      }
    ]
  },
  {
    "id": "ayudar-preterite",
    "label": "ayudé",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Ayer ayudé a tu hermana.",
        "en": "Yesterday I helped your sister."
      },
      {
        "es": "En la mañana ayudé a tu hermana.",
        "en": "In the morning I helped your sister."
      }
    ]
  },
  {
    "id": "ayudar-imperfect",
    "label": "ayudaba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Antes ayudaba a tu hermana.",
        "en": "I used to help your sister."
      },
      {
        "es": "Siempre ayudaba a tu hermana.",
        "en": "I always used to help your sister."
      }
    ]
  },
  {
    "id": "ayudar-future",
    "label": "ayudaré",
    "kind": "pattern",
    "meaning": "Will help.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Mañana ayudaré a tu hermana.",
        "en": "Tomorrow I’ll help your sister."
      },
      {
        "es": "Luego ayudaré a tu hermana.",
        "en": "Later I’ll help your sister."
      }
    ]
  },
  {
    "id": "ayudar-conditional",
    "label": "ayudaría",
    "kind": "pattern",
    "meaning": "Would help.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Yo ayudaría a tu hermana.",
        "en": "I would help your sister."
      },
      {
        "es": "Ayudaría a tu hermana si pudiera.",
        "en": "I would help your sister if I could."
      }
    ]
  },
  {
    "id": "ayudar-gerund",
    "label": "ayudando",
    "kind": "pattern",
    "meaning": "Helping.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Estoy ayudando a tu hermana.",
        "en": "I’m helping your sister."
      },
      {
        "es": "Sigo ayudando a tu hermana.",
        "en": "I’m still helping your sister."
      }
    ]
  },
  {
    "id": "ayudar-participle",
    "label": "ayudado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Ya he ayudado a tu hermana.",
        "en": "I’ve already helped your sister."
      },
      {
        "es": "Hoy he ayudado a tu hermana.",
        "en": "Today I’ve helped your sister."
      }
    ]
  },
  {
    "id": "ayudar-subjunctive",
    "label": "ayude",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Quiero que ayudes a tu hermana.",
        "en": "I want you to help your sister."
      },
      {
        "es": "Cuando ayude a tu hermana, te aviso.",
        "en": "When I help your sister, I’ll let you know."
      }
    ]
  },
  {
    "id": "ayudar-imperfect-subjunctive",
    "label": "ayudara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Si ayudara a tu hermana, te avisaría.",
        "en": "If I helped your sister, I would let you know."
      },
      {
        "es": "Si ayudaras a tu hermana, sería más fácil.",
        "en": "If you helped your sister, it would be easier."
      }
    ]
  },
  {
    "id": "ayudar-commands",
    "label": "ayuda / no ayudes",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "ayudar",
    "examples": [
      {
        "es": "Ayuda a tu hermana.",
        "en": "Help your sister."
      },
      {
        "es": "No ayudes a tu hermana.",
        "en": "Don’t help your sister."
      }
    ]
  },
  {
    "id": "comprar-infinitive",
    "label": "comprar",
    "kind": "pattern",
    "meaning": "To buy, as an infinitive.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Quiero comprar pan.",
        "en": "I want to buy bread."
      },
      {
        "es": "Es fácil comprar pan.",
        "en": "It’s easy to buy bread."
      }
    ]
  },
  {
    "id": "comprar-preterite",
    "label": "compré",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Ayer compré pan.",
        "en": "Yesterday I bought bread."
      },
      {
        "es": "En la mañana compré pan.",
        "en": "In the morning I bought bread."
      }
    ]
  },
  {
    "id": "comprar-imperfect",
    "label": "compraba",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Antes compraba pan.",
        "en": "I used to buy bread."
      },
      {
        "es": "Siempre compraba pan.",
        "en": "I always used to buy bread."
      }
    ]
  },
  {
    "id": "comprar-future",
    "label": "compraré",
    "kind": "pattern",
    "meaning": "Will buy.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Mañana compraré pan.",
        "en": "Tomorrow I’ll buy bread."
      },
      {
        "es": "Luego compraré pan.",
        "en": "Later I’ll buy bread."
      }
    ]
  },
  {
    "id": "comprar-conditional",
    "label": "compraría",
    "kind": "pattern",
    "meaning": "Would buy.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Yo compraría pan.",
        "en": "I would buy bread."
      },
      {
        "es": "Compraría pan si pudiera.",
        "en": "I would buy bread if I could."
      }
    ]
  },
  {
    "id": "comprar-gerund",
    "label": "comprando",
    "kind": "pattern",
    "meaning": "Buying.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Estoy comprando pan.",
        "en": "I’m buying bread."
      },
      {
        "es": "Sigo comprando pan.",
        "en": "I’m still buying bread."
      }
    ]
  },
  {
    "id": "comprar-participle",
    "label": "comprado",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Ya he comprado pan.",
        "en": "I’ve already bought bread."
      },
      {
        "es": "Hoy he comprado pan.",
        "en": "Today I’ve bought bread."
      }
    ]
  },
  {
    "id": "comprar-subjunctive",
    "label": "compre",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Quiero que compres pan.",
        "en": "I want you to buy bread."
      },
      {
        "es": "Cuando compre pan, te aviso.",
        "en": "When I buy bread, I’ll let you know."
      }
    ]
  },
  {
    "id": "comprar-imperfect-subjunctive",
    "label": "comprara",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Si comprara pan, te avisaría.",
        "en": "If I bought bread, I would let you know."
      },
      {
        "es": "Si compraras pan, sería más fácil.",
        "en": "If you bought bread, it would be easier."
      }
    ]
  },
  {
    "id": "comprar-commands",
    "label": "compra / no compres",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "comprar",
    "examples": [
      {
        "es": "Compra pan.",
        "en": "Buy bread."
      },
      {
        "es": "No compres pan.",
        "en": "Don’t buy bread."
      }
    ]
  },
  {
    "id": "comer-infinitive",
    "label": "comer",
    "kind": "pattern",
    "meaning": "To eat, as an infinitive.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Quiero comer en casa.",
        "en": "I want to eat at home."
      },
      {
        "es": "Es fácil comer en casa.",
        "en": "It’s easy to eat at home."
      }
    ]
  },
  {
    "id": "comer-preterite",
    "label": "comí",
    "kind": "pattern",
    "meaning": "Did, for a finished occasion.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Ayer comí en casa.",
        "en": "Yesterday I ate at home."
      },
      {
        "es": "En la mañana comí en casa.",
        "en": "In the morning I ate at home."
      }
    ]
  },
  {
    "id": "comer-imperfect",
    "label": "comía",
    "kind": "pattern",
    "meaning": "Used to, or was doing.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Antes comía en casa.",
        "en": "I used to eat at home."
      },
      {
        "es": "Siempre comía en casa.",
        "en": "I always used to eat at home."
      }
    ]
  },
  {
    "id": "comer-future",
    "label": "comeré",
    "kind": "pattern",
    "meaning": "Will eat.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Mañana comeré en casa.",
        "en": "Tomorrow I’ll eat at home."
      },
      {
        "es": "Luego comeré en casa.",
        "en": "Later I’ll eat at home."
      }
    ]
  },
  {
    "id": "comer-conditional",
    "label": "comería",
    "kind": "pattern",
    "meaning": "Would eat.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Yo comería en casa.",
        "en": "I would eat at home."
      },
      {
        "es": "Comería en casa si pudiera.",
        "en": "I would eat at home if I could."
      }
    ]
  },
  {
    "id": "comer-gerund",
    "label": "comiendo",
    "kind": "pattern",
    "meaning": "Eating.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Estoy comiendo en casa.",
        "en": "I’m eating at home."
      },
      {
        "es": "Sigo comiendo en casa.",
        "en": "I’m still eating at home."
      }
    ]
  },
  {
    "id": "comer-participle",
    "label": "comido",
    "kind": "pattern",
    "meaning": "Past participle, with haber.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Ya he comido en casa.",
        "en": "I’ve already eaten at home."
      },
      {
        "es": "Hoy he comido en casa.",
        "en": "Today I’ve eaten at home."
      }
    ]
  },
  {
    "id": "comer-subjunctive",
    "label": "coma",
    "kind": "pattern",
    "meaning": "After a subjunctive trigger.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Quiero que comas en casa.",
        "en": "I want you to eat at home."
      },
      {
        "es": "Cuando coma en casa, te aviso.",
        "en": "When I eat at home, I’ll let you know."
      }
    ]
  },
  {
    "id": "comer-imperfect-subjunctive",
    "label": "comiera",
    "kind": "pattern",
    "meaning": "In a hypothetical.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Si comiera en casa, te avisaría.",
        "en": "If I ate at home, I would let you know."
      },
      {
        "es": "Si comieras en casa, sería más fácil.",
        "en": "If you ate at home, it would be easier."
      }
    ]
  },
  {
    "id": "comer-commands",
    "label": "come / no comas",
    "kind": "pattern",
    "meaning": "Command and negative command.",
    "introducedIn": 7,
    "parentId": "comer",
    "examples": [
      {
        "es": "Come en casa.",
        "en": "Eat at home."
      },
      {
        "es": "No comas en casa.",
        "en": "Don’t eat at home."
      }
    ]
  },
  {
    "id": "por-aqui",
    "label": "por aquí",
    "kind": "phrase",
    "meaning": "Around here.",
    "introducedIn": 1,
    "examples": [
      {
        "es": "Hay un café por aquí.",
        "en": "There’s a café around here."
      },
      {
        "es": "Vivo por aquí.",
        "en": "I live around here."
      }
    ]
  },
  {
    "id": "al-estar",
    "label": "al estar",
    "kind": "phrase",
    "meaning": "Upon being. When you are.",
    "introducedIn": 1,
    "examples": [
      {
        "es": "Al estar listo, salimos.",
        "en": "When I’m ready, we leave."
      },
      {
        "es": "Al estar en casa, te llamo.",
        "en": "When I’m at home, I’ll call you."
      }
    ],
    "note": "Al estar plus a state means when you are in that state: al estar listo, salimos."
  },
  {
    "id": "no-esta",
    "label": "no está",
    "kind": "phrase",
    "meaning": "He isn’t around. It isn’t here.",
    "introducedIn": 1,
    "examples": [
      {
        "es": "Luis no está.",
        "en": "Luis isn’t around."
      },
      {
        "es": "El jefe no está ahorita.",
        "en": "The boss isn’t in right now."
      }
    ],
    "note": "No está can mean the person isn’t around, not only that a thing is missing."
  },
  {
    "id": "ya-esta",
    "label": "ya está",
    "kind": "phrase",
    "meaning": "It’s done. It’s okay.",
    "introducedIn": 1,
    "examples": [
      {
        "es": "Ya está, no te preocupes.",
        "en": "It’s okay, don’t worry."
      },
      {
        "es": "Ya está listo el café.",
        "en": "The coffee is ready now."
      }
    ]
  },
  {
    "id": "donde-estar",
    "label": "dónde estar",
    "kind": "phrase",
    "meaning": "A place to be.",
    "introducedIn": 1,
    "examples": [
      {
        "es": "No tengo dónde estar.",
        "en": "I don’t have a place to be."
      },
      {
        "es": "Busco dónde estar esta noche.",
        "en": "I’m looking for a place to stay tonight."
      }
    ]
  },
  {
    "id": "nunca-esta-de-mas",
    "label": "Nunca está de más",
    "kind": "phrase",
    "meaning": "It couldn’t hurt.",
    "introducedIn": 1,
    "examples": [
      {
        "es": "Nunca está de más preguntar.",
        "en": "It couldn’t hurt to ask."
      },
      {
        "es": "Nunca está de más llevar agua.",
        "en": "It couldn’t hurt to bring water."
      }
    ]
  },
  {
    "id": "ir-por",
    "label": "ir por",
    "kind": "phrase",
    "meaning": "To go pick up. To go get.",
    "introducedIn": 2,
    "examples": [
      {
        "es": "Voy por pan.",
        "en": "I’m going to get bread."
      },
      {
        "es": "¿Vas por las llaves?",
        "en": "Are you going to pick up the keys?"
      }
    ]
  },
  {
    "id": "por-donde",
    "label": "por dónde",
    "kind": "phrase",
    "meaning": "Which way. How far.",
    "introducedIn": 4,
    "examples": [
      {
        "es": "¿Por dónde queda el baño?",
        "en": "Which way is the bathroom?"
      },
      {
        "es": "¿Por dónde vamos?",
        "en": "Which way are we going?"
      }
    ]
  },
  {
    "id": "como-que",
    "label": "cómo que",
    "kind": "phrase",
    "meaning": "What do you mean. How is it that.",
    "introducedIn": 4,
    "examples": [
      {
        "es": "¿Cómo que no vas?",
        "en": "What do you mean you’re not going?"
      },
      {
        "es": "¿Cómo que no hay lugar?",
        "en": "What do you mean there’s no room?"
      }
    ]
  },
  {
    "id": "oh",
    "label": "oh",
    "kind": "word",
    "meaning": "Oh.",
    "note": "Oh is a short reaction.",
    "introducedIn": 5,
    "parentId": "",
    "relatedIds": [],
    "examples": [
      {
        "es": "Oh, ¿sí?",
        "en": "Oh, really?"
      },
      {
        "es": "Oh, qué bueno.",
        "en": "Oh, that’s good."
      }
    ]
  },
  {
    "id": "de-vez-en-cuando",
    "label": "de vez en cuando",
    "kind": "phrase",
    "meaning": "Once in a while.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "De vez en cuando pido café de olla.",
        "en": "Once in a while I order café de olla."
      },
      {
        "es": "Voy al cine de vez en cuando.",
        "en": "I go to the movies once in a while."
      }
    ]
  },
  {
    "id": "tiempo-al-tiempo",
    "label": "tiempo al tiempo",
    "kind": "phrase",
    "meaning": "Give it time.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Tiempo al tiempo, ya vas a ver.",
        "en": "Give it time, you’ll see."
      },
      {
        "es": "No te preocupes, tiempo al tiempo.",
        "en": "Don’t worry, give it time."
      }
    ]
  },
  {
    "id": "ya-que",
    "label": "ya que",
    "kind": "phrase",
    "meaning": "Since. Given that.",
    "introducedIn": 8,
    "examples": [
      {
        "es": "Ya que estás aquí, pasa.",
        "en": "Since you’re here, come in."
      },
      {
        "es": "Ya que hay tiempo, esperamos.",
        "en": "Since there’s time, we’ll wait."
      }
    ]
  },
  {
    "id": "lo-que",
    "label": "lo que",
    "kind": "phrase",
    "meaning": "What; the thing that.",
    "note": "Lo que does not stand in for a specific gendered noun. It can refer to known content, as in Eso es lo que te dije.",
    "introducedIn": 3,
    "parentId": "",
    "relatedIds": [
      "el-que",
      "la-que"
    ],
    "examples": [
      {
        "es": "Quiero lo que te gusta a ti.",
        "en": "I want what you like."
      },
      {
        "es": "Dime lo que pasó.",
        "en": "Tell me what happened."
      }
    ]
  },
  {
    "id": "por-exchange",
    "label": "Por: exchange",
    "kind": "pattern",
    "meaning": "Marks a price or what you get in return.",
    "note": "With a purchase, por can introduce the amount paid.",
    "introducedIn": 18,
    "parentId": "por",
    "relatedIds": [
      "para-recipient"
    ],
    "examples": [
      {
        "es": "Lo compré por cien pesos.",
        "en": "I bought it for a hundred pesos."
      },
      {
        "es": "Pagué cien pesos por los boletos.",
        "en": "I paid a hundred pesos for the tickets."
      }
    ]
  },
  {
    "id": "por-cause",
    "label": "Por: cause",
    "kind": "pattern",
    "meaning": "Marks what prompted an action or reaction.",
    "note": "In gracias por, por introduces what you’re thanking someone for.",
    "introducedIn": 18,
    "parentId": "por",
    "relatedIds": [
      "para-purpose"
    ],
    "examples": [
      {
        "es": "Gracias por la espera.",
        "en": "Thanks for waiting."
      },
      {
        "es": "Cambiamos la fecha por la lluvia.",
        "en": "We changed the date because of the rain."
      }
    ]
  },
  {
    "id": "por-through",
    "label": "Por: through or by",
    "kind": "pattern",
    "meaning": "Marks a place along a route or an area you move around in.",
    "note": "With pasar, por names the place you pass through or stop by. The stop can be intentional.",
    "introducedIn": 18,
    "parentId": "por",
    "relatedIds": [
      "para-destination"
    ],
    "examples": [
      {
        "es": "Camino por el parque.",
        "en": "I walk through the park."
      },
      {
        "es": "Pasé por el banco.",
        "en": "I stopped by the bank."
      }
    ]
  },
  {
    "id": "por-duration",
    "label": "Por: duration",
    "kind": "pattern",
    "meaning": "Marks a length of time.",
    "note": "Por is possible but often optional with a time span.",
    "introducedIn": 18,
    "parentId": "por",
    "relatedIds": [
      "para-deadline"
    ],
    "examples": [
      {
        "es": "Me quedé en casa por dos horas.",
        "en": "I stayed home for two hours."
      },
      {
        "es": "Esperé por dos horas.",
        "en": "I waited for two hours."
      }
    ]
  },
  {
    "id": "para-destination",
    "label": "Para: destination",
    "kind": "pattern",
    "meaning": "Marks where someone or something is headed.",
    "note": "Salir para names the destination.",
    "introducedIn": 18,
    "parentId": "para",
    "relatedIds": [
      "por-through"
    ],
    "examples": [
      {
        "es": "Salgo para el parque.",
        "en": "I’m leaving for the park."
      },
      {
        "es": "Salgo para el banco.",
        "en": "I’m heading to the bank."
      }
    ]
  },
  {
    "id": "para-deadline",
    "label": "Para: deadline",
    "kind": "pattern",
    "meaning": "Marks the date or time by which something is due.",
    "note": "A deadline is a point on the calendar, not a time span.",
    "introducedIn": 18,
    "parentId": "para",
    "relatedIds": [
      "por-duration"
    ],
    "examples": [
      {
        "es": "El segundo pago es para el viernes.",
        "en": "The second payment is due Friday."
      },
      {
        "es": "Los boletos tienen que estar listos para el viernes.",
        "en": "The tickets have to be ready by Friday."
      }
    ]
  },
  {
    "id": "para-recipient",
    "label": "Para: recipient",
    "kind": "pattern",
    "meaning": "Marks who something is intended for.",
    "note": "With trabajar, para can also identify who you work for.",
    "introducedIn": 18,
    "parentId": "para",
    "relatedIds": [
      "por-exchange"
    ],
    "examples": [
      {
        "es": "El recibo es para mi amigo.",
        "en": "The receipt is for my friend."
      },
      {
        "es": "Esto es para mis amigos.",
        "en": "This is for my friends."
      }
    ]
  },
  {
    "id": "para-purpose",
    "label": "Para: purpose",
    "kind": "pattern",
    "meaning": "Marks the intended outcome of an action.",
    "note": "Use para + infinitive to express what the person doing the action wants to accomplish.",
    "introducedIn": 18,
    "parentId": "para",
    "relatedIds": [
      "por-cause"
    ],
    "examples": [
      {
        "es": "Cambiamos la fecha para comer en el parque.",
        "en": "We changed the date to eat in the park."
      },
      {
        "es": "Pasé por el banco para sacar efectivo.",
        "en": "I stopped by the bank to get cash."
      }
    ]
  },
  {
    "id": "poder-preterite",
    "label": "pude / pudiste / pudo",
    "kind": "pattern",
    "meaning": "What was or wasn’t possible on a specific occasion.",
    "note": "Pude describes what was possible on that occasion. In a story about an attempt, it often means managed to.",
    "introducedIn": 3,
    "parentId": "poder",
    "relatedIds": [
      "poder-imperfect"
    ],
    "examples": [
      {
        "es": "No pude entrar.",
        "en": "I couldn’t get in."
      },
      {
        "es": "¿Pudiste entrar al cine?",
        "en": "Did you manage to get into the movie theater?"
      },
      {
        "es": "Al final, Ana pudo entrar.",
        "en": "In the end, Ana managed to get in."
      }
    ]
  },
  {
    "id": "el-que",
    "label": "el que",
    "kind": "phrase",
    "meaning": "The one that or who, masculine singular.",
    "note": "El que está en la esquina means el cine que está en la esquina.",
    "introducedIn": 3,
    "parentId": "lo-que",
    "relatedIds": [
      "la-que"
    ],
    "examples": [
      {
        "es": "¿Cuál cine? El que está en la esquina.",
        "en": "Which movie theater? The one on the corner."
      },
      {
        "es": "Prefiero el que tiene terraza.",
        "en": "I prefer the one with a patio."
      }
    ]
  },
  {
    "id": "la-que",
    "label": "la que",
    "kind": "phrase",
    "meaning": "The one that or who, feminine singular.",
    "note": "La que llegó primero means la amiga que llegó primero.",
    "introducedIn": 3,
    "parentId": "lo-que",
    "relatedIds": [
      "el-que"
    ],
    "examples": [
      {
        "es": "¿Cuál de tus amigas es Ana? La que llegó primero.",
        "en": "Which of your friends is Ana? The one who got here first."
      },
      {
        "es": "Prefiero la que empieza a las cinco.",
        "en": "I prefer the one that starts at five."
      }
    ]
  }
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

export function relatedConcepts(id: string): Concept[] {
  const concept = getConcept(id)
  if (!concept) return []
  const ids: string[] = []
  function add(otherId: string | undefined) {
    if (!otherId || otherId === id || ids.indexOf(otherId) !== -1) return
    if (!getConcept(otherId)) return
    ids.push(otherId)
  }
  add(concept.parentId)
  const children = childConcepts(id)
  for (let i = 0; i < children.length; i++) add(children[i].id)
  const related = concept.relatedIds || []
  for (let i = 0; i < related.length; i++) add(related[i])
  for (let i = 0; i < CONCEPTS.length; i++) {
    const other = CONCEPTS[i]
    const otherRelated = other.relatedIds || []
    if (otherRelated.indexOf(id) !== -1) add(other.id)
  }
  return ids.map(function (relatedId) {
    return getConcept(relatedId) as Concept
  })
}
