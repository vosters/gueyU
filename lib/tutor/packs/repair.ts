import type { LessonDef } from "../lesson-types"

export const REPAIR: Record<number, LessonDef> = {
  "1": {
    "dialogue": "¿Hay un café cerca? Sí, el de la esquina está abierto. Es un lugar chico, pero el pan es muy bueno. Estoy cansado, así que vamos.",
    "dialogueEn": "Is there a café nearby? Yes, the one on the corner is open. It’s a small place, but the bread is very good. I’m tired, so let’s go.",
    "grammarRule": "Ser is identity, origin, time, and lasting traits. Estar is location and current state. Hay means there is or there are. Each of those verbs also has infinitive, past, future, conditional, gerund, participle, subjunctive, and command forms.",
    "focusNotes": [
      "Soy de México. Estoy en México.",
      "Es alto is a trait. Está cansado is a state.",
      "Hay un café. Hay dos cafés."
    ],
    "pairs": [
      {
        "es": "Soy de la Ciudad de México.",
        "en": "I’m from Mexico City.",
        "rule": "Ser for origin.",
        "conceptIds": [
          "ser"
        ]
      },
      {
        "es": "Ellos son mis vecinos.",
        "en": "They are my neighbors.",
        "rule": "Ser for identity.",
        "conceptIds": [
          "ser"
        ]
      },
      {
        "es": "La junta es a las diez.",
        "en": "The meeting is at ten.",
        "rule": "Ser for clock time. In Mexico a work meeting is usually la junta. La reunión is also correct.",
        "conceptIds": [
          "ser"
        ],
        "accept": [
          "La junta es a las diez.",
          "La reunión es a las diez."
        ]
      },
      {
        "es": "Estoy en la Roma.",
        "en": "I’m in Roma.",
        "rule": "Estar for location.",
        "conceptIds": [
          "estar"
        ]
      },
      {
        "es": "¿Estás listo?",
        "en": "Are you ready?",
        "rule": "Estar for a current state.",
        "conceptIds": [
          "estar"
        ]
      },
      {
        "es": "El café está cerrado.",
        "en": "The café is closed.",
        "rule": "Estar for a current condition.",
        "conceptIds": [
          "estar"
        ]
      },
      {
        "es": "Hay un café en la esquina.",
        "en": "There’s a café on the corner.",
        "rule": "Hay for existence.",
        "conceptIds": [
          "hay"
        ]
      },
      {
        "es": "¿Hay lugar para dos?",
        "en": "Is there room for two?",
        "rule": "Hay stays hay with plural too.",
        "conceptIds": [
          "hay"
        ]
      },
      {
        "es": "Quiero ser puntual.",
        "en": "I want to be on time.",
        "rule": "Use the infinitive ser after another verb or after es difícil.",
        "conceptIds": [
          "ser-infinitive"
        ]
      },
      {
        "es": "Fui muy puntual ayer.",
        "en": "I was very punctual yesterday.",
        "rule": "Fui, fue, and fuimos are the preterite of ser. Use them for a finished occasion.",
        "conceptIds": [
          "ser-preterite"
        ]
      },
      {
        "es": "Era de noche.",
        "en": "It was nighttime.",
        "rule": "Era and éramos paint what was already true, not a single finished event.",
        "conceptIds": [
          "ser-imperfect"
        ]
      },
      {
        "es": "Mañana será martes.",
        "en": "Tomorrow will be Tuesday.",
        "rule": "Será is the future of ser. Voy a ser also works in everyday talk.",
        "conceptIds": [
          "ser-future"
        ]
      },
      {
        "es": "Sería mejor esperar.",
        "en": "It would be better to wait.",
        "rule": "Sería softens a suggestion or names a hypothetical.",
        "conceptIds": [
          "ser-conditional"
        ]
      },
      {
        "es": "Siendo sincero, no me gustó.",
        "en": "Being honest, I didn’t like it.",
        "rule": "Siendo is the gerund of ser. Siendo sincero is a common opener.",
        "conceptIds": [
          "ser-gerund"
        ]
      },
      {
        "es": "Ha sido un día largo.",
        "en": "It has been a long day.",
        "rule": "Sido is the participle of ser. He sido, ha sido.",
        "conceptIds": [
          "ser-participle"
        ]
      },
      {
        "es": "Puede que sea tarde.",
        "en": "It may be late.",
        "rule": "Sea and seas are the present subjunctive of ser.",
        "conceptIds": [
          "ser-subjunctive"
        ]
      },
      {
        "es": "Si fuera más fácil, lo haría.",
        "en": "If it were easier, I would do it.",
        "rule": "Fuera is the imperfect subjunctive of ser. It also looks like a past form of ir; the sentence tells you which verb it is.",
        "conceptIds": [
          "ser-imperfect-subjunctive"
        ]
      },
      {
        "es": "Sé puntual.",
        "en": "Be on time.",
        "rule": "Sé is the tú command of ser. The negative command is no seas, not no sé.",
        "conceptIds": [
          "ser-commands"
        ]
      },
      {
        "es": "Necesito estar listo.",
        "en": "I need to be ready.",
        "rule": "Estar stays an infinitive after necesito or quiero.",
        "conceptIds": [
          "estar-infinitive"
        ]
      },
      {
        "es": "Ayer estuve en la Roma.",
        "en": "Yesterday I was in Roma.",
        "rule": "Estuve and estuvo are the preterite of estar.",
        "conceptIds": [
          "estar-preterite"
        ]
      },
      {
        "es": "Estaba en casa.",
        "en": "I was at home.",
        "rule": "Estaba paints the scene that was already true.",
        "conceptIds": [
          "estar-imperfect"
        ]
      },
      {
        "es": "Mañana estaré aquí.",
        "en": "Tomorrow I’ll be here.",
        "rule": "Estaré and estará are the future of estar.",
        "conceptIds": [
          "estar-future"
        ]
      },
      {
        "es": "Estaría mejor en casa.",
        "en": "I would be better off at home.",
        "rule": "Estaría is the conditional of estar.",
        "conceptIds": [
          "estar-conditional"
        ]
      },
      {
        "es": "Estando en casa, trabajo mejor.",
        "en": "Being at home, I work better.",
        "rule": "Estando is the gerund of estar.",
        "conceptIds": [
          "estar-gerund"
        ]
      },
      {
        "es": "He estado ocupado.",
        "en": "I have been busy.",
        "rule": "Estado is the participle of estar. He estado, ha estado.",
        "conceptIds": [
          "estar-participle"
        ]
      },
      {
        "es": "Cuando estés listo, avísame.",
        "en": "When you’re ready, let me know.",
        "rule": "Esté and estés are the present subjunctive of estar.",
        "conceptIds": [
          "estar-subjunctive"
        ]
      },
      {
        "es": "Si estuviera en casa, abriría.",
        "en": "If I were at home, I would open up.",
        "rule": "Estuviera is the imperfect subjunctive of estar.",
        "conceptIds": [
          "estar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Está quieto un momento.",
        "en": "Be still for a moment.",
        "rule": "The tú command of estar is está. The negative command is no estés.",
        "conceptIds": [
          "estar-commands"
        ]
      },
      {
        "es": "Tiene que haber una razón.",
        "en": "There has to be a reason.",
        "rule": "Haber is the infinitive. Tiene que haber and puede haber are everyday.",
        "conceptIds": [
          "hay-infinitive"
        ]
      },
      {
        "es": "Hubo un problema.",
        "en": "There was a problem.",
        "rule": "Hubo is the preterite of hay: there was, there were.",
        "conceptIds": [
          "hay-preterite"
        ]
      },
      {
        "es": "Había dos lugares libres.",
        "en": "There were two free seats.",
        "rule": "Había paints what was already there.",
        "conceptIds": [
          "hay-imperfect"
        ]
      },
      {
        "es": "Habrá lugar mañana.",
        "en": "There will be room tomorrow.",
        "rule": "Habrá is the future of hay.",
        "conceptIds": [
          "hay-future"
        ]
      },
      {
        "es": "Habría más tiempo.",
        "en": "There would be more time.",
        "rule": "Habría is the conditional of hay.",
        "conceptIds": [
          "hay-conditional"
        ]
      },
      {
        "es": "Habiendo tanta gente, esperamos.",
        "en": "There being so many people, we waited.",
        "rule": "Habiendo is the gerund of haber.",
        "conceptIds": [
          "hay-gerund"
        ]
      },
      {
        "es": "Ha habido un problema.",
        "en": "There has been a problem.",
        "rule": "Ha habido is the present perfect of hay.",
        "conceptIds": [
          "hay-participle"
        ]
      },
      {
        "es": "Si hubiera tiempo, iría.",
        "en": "If there were time, I would go.",
        "rule": "Si hubiera lugar is the imperfect subjunctive of hay. Si hubiera sabido is the perfect, taught later.",
        "conceptIds": [
          "hay-imperfect-subjunctive"
        ]
      },
      {
        "es": "Hay un café por aquí.",
        "en": "There’s a café around here.",
        "rule": "Por aquí means around here.",
        "conceptIds": [
          "por-aqui"
        ]
      },
      {
        "es": "Al estar listo, salimos.",
        "en": "When I’m ready, we leave.",
        "rule": "Al estar means upon being, or when you are.",
        "conceptIds": [
          "al-estar"
        ]
      },
      {
        "es": "Luis no está.",
        "en": "Luis isn’t around.",
        "rule": "No está can mean someone isn’t around.",
        "conceptIds": [
          "no-esta"
        ]
      },
      {
        "es": "Ya está, no te preocupes.",
        "en": "It’s okay, don’t worry.",
        "rule": "Ya está can close a problem: it’s done, it’s okay.",
        "conceptIds": [
          "ya-esta"
        ]
      },
      {
        "es": "No tengo dónde estar.",
        "en": "I don’t have a place to be.",
        "rule": "Dónde estar is a place to be.",
        "conceptIds": [
          "donde-estar"
        ]
      },
      {
        "es": "Nunca está de más preguntar.",
        "en": "It couldn’t hurt to ask.",
        "rule": "Nunca está de más means it couldn’t hurt.",
        "conceptIds": [
          "nunca-esta-de-mas"
        ]
      },
      {
        "es": "Tal vez haya lugar.",
        "en": "Maybe there’s space.",
        "rule": "Haya is the subjunctive of hay.",
        "conceptIds": [
          "haya"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Soy diseñador, pero hoy estoy cansado.",
        "en": "I’m a designer, but today I’m tired.",
        "rule": "Ser for identity, estar for today’s state.",
        "conceptIds": [
          "ser",
          "estar"
        ]
      },
      {
        "es": "El estudio está en la Condesa.",
        "en": "The studio is in Condesa.",
        "rule": "Estar for location.",
        "conceptIds": [
          "estar"
        ]
      },
      {
        "es": "Hay dos lugares libres.",
        "en": "There are two free seats.",
        "rule": "Hay stays hay with singular and plural nouns.",
        "conceptIds": [
          "hay"
        ]
      },
      {
        "es": "La junta es aquí.",
        "en": "The meeting is here.",
        "rule": "Events use ser for where they take place. La reunión es aquí is also correct.",
        "conceptIds": [
          "ser"
        ],
        "accept": [
          "La junta es aquí.",
          "La reunión es aquí."
        ]
      },
      {
        "es": "Es difícil ser claro.",
        "en": "It’s hard to be clear.",
        "rule": "Use the infinitive ser after another verb or after es difícil.",
        "conceptIds": [
          "ser-infinitive"
        ]
      },
      {
        "es": "La junta fue a las diez.",
        "en": "The meeting was at ten.",
        "rule": "Fui, fue, and fuimos are the preterite of ser. Use them for a finished occasion.",
        "conceptIds": [
          "ser-preterite"
        ]
      },
      {
        "es": "Éramos vecinos.",
        "en": "We were neighbors.",
        "rule": "Era and éramos paint what was already true, not a single finished event.",
        "conceptIds": [
          "ser-imperfect"
        ]
      },
      {
        "es": "Seré más claro.",
        "en": "I’ll be clearer.",
        "rule": "Será is the future of ser. Voy a ser also works in everyday talk.",
        "conceptIds": [
          "ser-future"
        ]
      },
      {
        "es": "Yo sería más puntual.",
        "en": "I would be more punctual.",
        "rule": "Sería softens a suggestion or names a hypothetical.",
        "conceptIds": [
          "ser-conditional"
        ]
      },
      {
        "es": "Sigue siendo el mismo café.",
        "en": "It’s still the same café.",
        "rule": "Siendo is the gerund of ser. Siendo sincero is a common opener.",
        "conceptIds": [
          "ser-gerund"
        ]
      },
      {
        "es": "He sido paciente.",
        "en": "I have been patient.",
        "rule": "Sido is the participle of ser. He sido, ha sido.",
        "conceptIds": [
          "ser-participle"
        ]
      },
      {
        "es": "Quiero que seas puntual.",
        "en": "I want you to be on time.",
        "rule": "Sea and seas are the present subjunctive of ser.",
        "conceptIds": [
          "ser-subjunctive"
        ]
      },
      {
        "es": "Si yo fuera tú, esperaría.",
        "en": "If I were you, I would wait.",
        "rule": "Fuera is the imperfect subjunctive of ser. It also looks like a past form of ir; the sentence tells you which verb it is.",
        "conceptIds": [
          "ser-imperfect-subjunctive"
        ]
      },
      {
        "es": "No seas grosero.",
        "en": "Don’t be rude.",
        "rule": "Sé is the tú command of ser. The negative command is no seas, not no sé.",
        "conceptIds": [
          "ser-commands"
        ]
      },
      {
        "es": "Quiero estar en casa.",
        "en": "I want to be at home.",
        "rule": "Estar stays an infinitive after necesito or quiero.",
        "conceptIds": [
          "estar-infinitive"
        ]
      },
      {
        "es": "El café estuvo cerrado.",
        "en": "The café was closed.",
        "rule": "Estuve and estuvo are the preterite of estar.",
        "conceptIds": [
          "estar-preterite"
        ]
      },
      {
        "es": "Estábamos cansados.",
        "en": "We were tired.",
        "rule": "Estaba paints the scene that was already true.",
        "conceptIds": [
          "estar-imperfect"
        ]
      },
      {
        "es": "El café estará abierto.",
        "en": "The café will be open.",
        "rule": "Estaré and estará are the future of estar.",
        "conceptIds": [
          "estar-future"
        ]
      },
      {
        "es": "Estaría cerrado a esta hora.",
        "en": "It would be closed at this hour.",
        "rule": "Estaría is the conditional of estar.",
        "conceptIds": [
          "estar-conditional"
        ]
      },
      {
        "es": "Estando cansado, me fui.",
        "en": "Being tired, I left.",
        "rule": "Estando is the gerund of estar.",
        "conceptIds": [
          "estar-gerund"
        ]
      },
      {
        "es": "Ha estado cerrado.",
        "en": "It has been closed.",
        "rule": "Estado is the participle of estar. He estado, ha estado.",
        "conceptIds": [
          "estar-participle"
        ]
      },
      {
        "es": "Espero que esté abierto.",
        "en": "I hope it’s open.",
        "rule": "Esté and estés are the present subjunctive of estar.",
        "conceptIds": [
          "estar-subjunctive"
        ]
      },
      {
        "es": "Si estuviéramos listos, saldríamos.",
        "en": "If we were ready, we would leave.",
        "rule": "Estuviera is the imperfect subjunctive of estar.",
        "conceptIds": [
          "estar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No estés triste.",
        "en": "Don’t be sad.",
        "rule": "The tú command of estar is está. The negative command is no estés.",
        "conceptIds": [
          "estar-commands"
        ]
      },
      {
        "es": "Puede haber un error.",
        "en": "There may be a mistake.",
        "rule": "Haber is the infinitive. Tiene que haber and puede haber are everyday.",
        "conceptIds": [
          "hay-infinitive"
        ]
      },
      {
        "es": "Ayer hubo mucha gente.",
        "en": "Yesterday there were a lot of people.",
        "rule": "Hubo is the preterite of hay: there was, there were.",
        "conceptIds": [
          "hay-preterite"
        ]
      },
      {
        "es": "Había mucho ruido.",
        "en": "There was a lot of noise.",
        "rule": "Había paints what was already there.",
        "conceptIds": [
          "hay-imperfect"
        ]
      },
      {
        "es": "Habrá tráfico.",
        "en": "There will be traffic.",
        "rule": "Habrá is the future of hay.",
        "conceptIds": [
          "hay-future"
        ]
      },
      {
        "es": "Habría lugar si llegáramos temprano.",
        "en": "There would be room if we arrived early.",
        "rule": "Habría is the conditional of hay.",
        "conceptIds": [
          "hay-conditional"
        ]
      },
      {
        "es": "Habiendo un café cerca, no fuimos lejos.",
        "en": "There being a café nearby, we didn’t go far.",
        "rule": "Habiendo is the gerund of haber.",
        "conceptIds": [
          "hay-gerund"
        ]
      },
      {
        "es": "Ha habido cambios.",
        "en": "There have been changes.",
        "rule": "Ha habido is the present perfect of hay.",
        "conceptIds": [
          "hay-participle"
        ]
      },
      {
        "es": "Si hubiera café, pediría uno.",
        "en": "If there were coffee, I would order one.",
        "rule": "Si hubiera lugar is the imperfect subjunctive of hay. Si hubiera sabido is the perfect, taught later.",
        "conceptIds": [
          "hay-imperfect-subjunctive"
        ]
      },
      {
        "es": "Vivo por aquí.",
        "en": "I live around here.",
        "rule": "Por aquí.",
        "conceptIds": [
          "por-aqui"
        ]
      },
      {
        "es": "Al estar en casa, te llamo.",
        "en": "When I’m at home, I’ll call you.",
        "rule": "Al estar.",
        "conceptIds": [
          "al-estar"
        ]
      },
      {
        "es": "El jefe no está ahorita.",
        "en": "The boss isn’t in right now.",
        "rule": "No está.",
        "conceptIds": [
          "no-esta"
        ]
      },
      {
        "es": "Ya está listo el café.",
        "en": "The coffee is ready now.",
        "rule": "Ya está.",
        "conceptIds": [
          "ya-esta"
        ]
      },
      {
        "es": "Busco dónde estar esta noche.",
        "en": "I’m looking for a place to stay tonight.",
        "rule": "Dónde estar.",
        "conceptIds": [
          "donde-estar"
        ]
      },
      {
        "es": "Nunca está de más llevar agua.",
        "en": "It couldn’t hurt to bring water.",
        "rule": "Nunca está de más.",
        "conceptIds": [
          "nunca-esta-de-mas"
        ]
      },
      {
        "es": "Quiero que haya espacio.",
        "en": "I want there to be space.",
        "rule": "Haya after quiero que.",
        "conceptIds": [
          "haya"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Imagina que estás en una junta y alguien te pregunta de dónde eres y qué te gusta hacer en tu tiempo libre. Responde usando el verbo ser. Escribe al menos dos oraciones.",
        "accept": [
          "Soy de Guadalajara y me encanta bailar salsa. También soy ingeniero y disfruto mucho de mi trabajo.",
          "Soy de Monterrey y mi pasatiempo favorito es leer. Además, soy una persona muy curiosa y siempre busco aprender cosas nuevas."
        ],
        "rule": "Use ser for identity and origin. In Mexico a work meeting is usually la junta.",
        "conceptIds": [
          "ser"
        ]
      },
      {
        "prompt": "Tu amigo quiere saber dónde estás y cómo te sientes después de un largo día de trabajo. Responde usando el verbo estar. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy en casa descansando después de un día pesado. Estoy un poco cansado, pero contento de estar aquí.",
          "Estoy en el parque disfrutando del aire fresco. Estoy relajado y feliz después de un día largo."
        ],
        "rule": "Use estar for location and current state.",
        "conceptIds": [
          "estar"
        ]
      },
      {
        "prompt": "Un turista te pregunta qué hay de interesante cerca de tu casa. Responde usando el verbo hay. Escribe al menos dos oraciones.",
        "accept": [
          "Hay un museo muy interesante a dos cuadras de aquí. También hay un parque bonito donde puedes hacer un picnic.",
          "Hay varios restaurantes deliciosos cerca de mi casa. Además, hay una librería con una gran colección de libros."
        ],
        "rule": "Use hay to express existence.",
        "conceptIds": [
          "hay"
        ]
      },
      {
        "prompt": "Tu amigo te pregunta qué es importante en una junta de trabajo. Responde usando el infinitivo ser. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero ser puntual en la junta. También quiero ser claro con el equipo.",
          "Para mí es importante ser honesto. No es fácil ser claro cuando hay prisa."
        ],
        "rule": "Use the infinitive ser after another verb or after es difícil.",
        "conceptIds": [
          "ser-infinitive"
        ]
      },
      {
        "prompt": "Cuéntale a un amigo cómo fue la junta de ayer y cómo fuiste tú en esa junta. Usa fui, fue o fuimos. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer fui puntual. La junta fue corta y clara.",
          "La junta fue a las diez. Fuimos pocos, pero salió bien."
        ],
        "rule": "Fui, fue, and fuimos are the preterite of ser. Use them for a finished occasion.",
        "conceptIds": [
          "ser-preterite"
        ]
      },
      {
        "prompt": "Un amigo te pregunta cómo era tu barrio y cómo eras tú de niño. Usa era, eras o éramos. Escribe al menos dos oraciones.",
        "accept": [
          "De niño éramos vecinos con mi primo. El barrio era tranquilo.",
          "Yo era muy tímido. En la noche la calle era oscura."
        ],
        "rule": "Era and éramos paint what was already true, not a single finished event.",
        "conceptIds": [
          "ser-imperfect"
        ]
      },
      {
        "prompt": "Alguien te pregunta cómo será la junta de mañana y dónde será. Usa será, seré o seremos. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana la junta será aquí. Seré más claro con los pendientes.",
          "La junta será a las diez. Seremos puntuales."
        ],
        "rule": "Será is the future of ser. Voy a ser also works in everyday talk.",
        "conceptIds": [
          "ser-future"
        ]
      },
      {
        "prompt": "Tu compañero quiere empezar la junta ya, pero falta una persona. Responde con sería. Escribe al menos dos oraciones.",
        "accept": [
          "Sería mejor esperar cinco minutos. Yo sería más paciente.",
          "Sería más claro hablar después. Sería un mejor plan."
        ],
        "rule": "Sería softens a suggestion or names a hypothetical.",
        "conceptIds": [
          "ser-conditional"
        ]
      },
      {
        "prompt": "Da tu opinión de un café nuevo. Usa siendo, por ejemplo siendo sincero. Escribe al menos dos oraciones.",
        "accept": [
          "Siendo sincero, el pan está mejor que el café. Sigue siendo un lugar agradable.",
          "Siendo honesto, no me gustó el ruido. Siendo así, prefiero el café de la esquina."
        ],
        "rule": "Siendo is the gerund of ser. Siendo sincero is a common opener.",
        "conceptIds": [
          "ser-gerund"
        ]
      },
      {
        "prompt": "Termina el día y platícale a un amigo cómo ha sido. Usa ha sido o he sido. Escribe al menos dos oraciones.",
        "accept": [
          "Ha sido un día largo. He sido paciente con el equipo.",
          "La junta ha sido clara. He sido puntual todo el día."
        ],
        "rule": "Sido is the participle of ser. He sido, ha sido.",
        "conceptIds": [
          "ser-participle"
        ]
      },
      {
        "prompt": "Le pides a un compañero que llegue a tiempo a la junta. Usa sea o seas. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que seas puntual. Puede que sea una junta corta.",
          "Es importante que la junta sea aquí. Ojalá seas claro."
        ],
        "rule": "Sea and seas are the present subjunctive of ser.",
        "conceptIds": [
          "ser-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo no sabe si esperar o irse. Aconséjalo con si yo fuera tú o si fuera. Escribe al menos dos oraciones.",
        "accept": [
          "Si yo fuera tú, esperaría. Si fuera más fácil, ya habríamos empezado.",
          "Si la junta fuera más tarde, llegaría. Si yo fuera tú, mandaría un mensaje."
        ],
        "rule": "Fuera is the imperfect subjunctive of ser. It also looks like a past form of ir; the sentence tells you which verb it is.",
        "conceptIds": [
          "ser-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Le das un consejo a un amigo antes de una junta. Usa sé y no seas. Escribe al menos dos oraciones.",
        "accept": [
          "Sé puntual, por favor. No seas grosero si alguien llega tarde.",
          "Sé claro con el equipo. No seas tan duro contigo."
        ],
        "rule": "Sé is the tú command of ser. The negative command is no seas, not no sé.",
        "conceptIds": [
          "ser-commands"
        ]
      },
      {
        "prompt": "Tu amigo te pregunta qué necesitas antes de salir. Usa el infinitivo estar. Escribe al menos dos oraciones.",
        "accept": [
          "Necesito estar listo a las ocho. Quiero estar en la oficina temprano.",
          "Antes de salir, necesito estar tranquilo. Quiero estar en casa un rato."
        ],
        "rule": "Estar stays an infinitive after necesito or quiero.",
        "conceptIds": [
          "estar-infinitive"
        ]
      },
      {
        "prompt": "Cuéntale a alguien dónde estuviste ayer y cómo estuvo el café. Usa estuve o estuvo. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer estuve en la Roma. El café estuvo cerrado, así que caminé más.",
          "Estuve en casa en la mañana. En la tarde el estudio estuvo lleno."
        ],
        "rule": "Estuve and estuvo are the preterite of estar.",
        "conceptIds": [
          "estar-preterite"
        ]
      },
      {
        "prompt": "Tu amigo te llama y no contestaste. Explica dónde estabas y cómo estaban las cosas. Usa estaba o estábamos. Escribe al menos dos oraciones.",
        "accept": [
          "Estaba en casa y no oí el teléfono. Estábamos cenando.",
          "Estaba en el metro. El celular estaba sin batería."
        ],
        "rule": "Estaba paints the scene that was already true.",
        "conceptIds": [
          "estar-imperfect"
        ]
      },
      {
        "prompt": "Alguien te pregunta dónde estarás mañana y si el café estará abierto. Usa estaré o estará. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana estaré aquí a las diez. El café estará abierto temprano.",
          "Estaré en la Roma. El estudio estará cerrado el domingo."
        ],
        "rule": "Estaré and estará are the future of estar.",
        "conceptIds": [
          "estar-future"
        ]
      },
      {
        "prompt": "Es tarde y un amigo quiere ir a un café. Responde con estaría. Escribe al menos dos oraciones.",
        "accept": [
          "A esta hora el café estaría cerrado. Yo estaría mejor en casa.",
          "Estaría más tranquilo si salimos mañana. El lugar estaría lleno ahorita."
        ],
        "rule": "Estaría is the conditional of estar.",
        "conceptIds": [
          "estar-conditional"
        ]
      },
      {
        "prompt": "Explica cuándo trabajas mejor y qué haces si estás cansado. Usa estando. Escribe al menos dos oraciones.",
        "accept": [
          "Estando en casa, trabajo mejor. Estando en la oficina, me distraigo más.",
          "Estando cansado, me fui temprano. Estando aquí, puedo terminar la junta."
        ],
        "rule": "Estando is the gerund of estar.",
        "conceptIds": [
          "estar-gerund"
        ]
      },
      {
        "prompt": "Un amigo te pregunta por qué no has contestado. Usa he estado o ha estado. Escribe al menos dos oraciones.",
        "accept": [
          "He estado ocupado todo el día. El café ha estado cerrado.",
          "He estado en juntas. El estudio ha estado lleno."
        ],
        "rule": "Estado is the participle of estar. He estado, ha estado.",
        "conceptIds": [
          "estar-participle"
        ]
      },
      {
        "prompt": "Quedas de verte con un amigo en un café. Usa estés o esté. Escribe al menos dos oraciones.",
        "accept": [
          "Cuando estés listo, avísame. Espero que el café esté abierto.",
          "Avísame cuando estés en la Roma. Ojalá esté cerca."
        ],
        "rule": "Esté and estés are the present subjunctive of estar.",
        "conceptIds": [
          "estar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina que un amigo te pide un favor y tú no estás en casa. Usa estuviera o estuviéramos. Escribe al menos dos oraciones.",
        "accept": [
          "Si estuviera en casa, te abriría. Si estuviéramos listos, saldríamos ya.",
          "Si el café estuviera abierto, iríamos. Si yo estuviera ahí, te ayudaría."
        ],
        "rule": "Estuviera is the imperfect subjunctive of estar.",
        "conceptIds": [
          "estar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo está nervioso antes de una junta. Usa está and no estés. Escribe al menos dos oraciones.",
        "accept": [
          "Está quieto un momento y respira. No estés triste, la junta va a salir bien.",
          "Está listo a las diez. No estés nervioso."
        ],
        "rule": "The tú command of estar is está. The negative command is no estés.",
        "conceptIds": [
          "estar-commands"
        ]
      },
      {
        "prompt": "Algo salió mal en la junta y no sabes por qué. Usa haber. Escribe al menos dos oraciones.",
        "accept": [
          "Tiene que haber una razón. Puede haber un error en el correo.",
          "Debe haber otra opción. No puede haber tanta confusión."
        ],
        "rule": "Haber is the infinitive. Tiene que haber and puede haber are everyday.",
        "conceptIds": [
          "hay-infinitive"
        ]
      },
      {
        "prompt": "Cuéntale a un amigo qué pasó ayer en el café. Usa hubo. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer hubo mucha gente. Hubo un problema con la caja.",
          "Hubo una junta larga. No hubo tiempo para comer."
        ],
        "rule": "Hubo is the preterite of hay: there was, there were.",
        "conceptIds": [
          "hay-preterite"
        ]
      },
      {
        "prompt": "Describe el café cuando llegaste. Usa había. Escribe al menos dos oraciones.",
        "accept": [
          "Había dos lugares libres. Había mucho ruido en la barra.",
          "Había un café en la esquina. No había mesas cerca de la ventana."
        ],
        "rule": "Había paints what was already there.",
        "conceptIds": [
          "hay-imperfect"
        ]
      },
      {
        "prompt": "Un amigo quiere ir al café mañana. Usa habrá. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana habrá lugar. Habrá menos gente temprano.",
          "Habrá tráfico en la tarde. Habrá una mesa si llegamos a las diez."
        ],
        "rule": "Habrá is the future of hay.",
        "conceptIds": [
          "hay-future"
        ]
      },
      {
        "prompt": "Tu amigo quiere llegar tarde al café. Responde con habría. Escribe al menos dos oraciones.",
        "accept": [
          "Si llegáramos temprano, habría lugar. Habría más tiempo para platicar.",
          "Habría menos ruido en la mañana. Habría una mesa junto a la ventana."
        ],
        "rule": "Habría is the conditional of hay.",
        "conceptIds": [
          "hay-conditional"
        ]
      },
      {
        "prompt": "Explica por qué esperaron o por qué no fueron lejos. Usa habiendo. Escribe al menos dos oraciones.",
        "accept": [
          "Habiendo tanta gente, esperamos afuera. Habiendo un café cerca, no fuimos lejos.",
          "Habiendo poco tiempo, pedimos rápido. Habiendo lugar, nos sentamos junto a la ventana."
        ],
        "rule": "Habiendo is the gerund of haber.",
        "conceptIds": [
          "hay-gerund"
        ]
      },
      {
        "prompt": "Algo cambió en el café o en la oficina. Usa ha habido. Escribe al menos dos oraciones.",
        "accept": [
          "Ha habido un problema con el pedido. Ha habido cambios en el menú.",
          "Ha habido mucha gente esta semana. Ha habido retrasos en la mañana."
        ],
        "rule": "Ha habido is the present perfect of hay.",
        "conceptIds": [
          "hay-participle"
        ]
      },
      {
        "prompt": "Un amigo te invita a salir y tú no tienes tiempo. Usa si hubiera. Escribe al menos dos oraciones.",
        "accept": [
          "Si hubiera tiempo, iría contigo. Si hubiera un café cerca, te esperaría ahí.",
          "Si hubiera lugar, nos sentaríamos. Si hubiera menos tráfico, llegaría antes."
        ],
        "rule": "Si hubiera lugar is the imperfect subjunctive of hay. Si hubiera sabido is the perfect, taught later.",
        "conceptIds": [
          "hay-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Un turista te pregunta qué hay cerca. Responde usando por aquí. Escribe al menos dos oraciones.",
        "accept": [
          "Hay un café por aquí. También hay un parque por aquí.",
          "Vivo por aquí. El metro queda por aquí."
        ],
        "rule": "Por aquí means around here.",
        "conceptIds": [
          "por-aqui"
        ]
      },
      {
        "prompt": "Explícale a un amigo qué haces cuando ya estás listo o en casa. Usa al estar. Escribe al menos dos oraciones.",
        "accept": [
          "Al estar listo, salimos. Al estar en casa, te llamo.",
          "Al estar cansado, me quedo. Al estar en la oficina, apago el celular."
        ],
        "rule": "Al estar plus a state.",
        "conceptIds": [
          "al-estar"
        ]
      },
      {
        "prompt": "Alguien busca a un compañero en la oficina. Responde usando no está. Escribe al menos dos oraciones.",
        "accept": [
          "Luis no está. El jefe no está ahorita.",
          "Ana no está. No está en su lugar."
        ],
        "rule": "No está.",
        "conceptIds": [
          "no-esta"
        ]
      },
      {
        "prompt": "Un amigo se disculpa por un retraso pequeño. Tranquilízalo usando ya está. Escribe al menos dos oraciones.",
        "accept": [
          "Ya está, no te preocupes. Ya está todo bien.",
          "Ya está, llegaste. Ya está listo el café."
        ],
        "rule": "Ya está.",
        "conceptIds": [
          "ya-esta"
        ]
      },
      {
        "prompt": "Un amigo llega a la ciudad y no tiene hotel. Habla de dónde estar. Escribe al menos dos oraciones.",
        "accept": [
          "No tengo dónde estar esta noche. Busco dónde estar cerca del centro.",
          "Puedes decirme dónde estar. No es fácil encontrar dónde estar hoy."
        ],
        "rule": "Dónde estar.",
        "conceptIds": [
          "donde-estar"
        ]
      },
      {
        "prompt": "Un amigo duda si preguntar una dirección. Anímalo usando nunca está de más. Escribe al menos dos oraciones.",
        "accept": [
          "Nunca está de más preguntar. Nunca está de más llevar un mapa.",
          "Nunca está de más confirmar la hora. Nunca está de más llegar temprano."
        ],
        "rule": "Nunca está de más.",
        "conceptIds": [
          "nunca-esta-de-mas"
        ]
      },
      {
        "prompt": "Estás buscando mesa en un café lleno. Usa haya. Escribe al menos dos oraciones.",
        "accept": [
          "Tal vez haya lugar más tarde. Quiero que haya espacio para dos.",
          "Espero que haya una mesa libre. Ojalá haya café de olla."
        ],
        "rule": "Haya is the subjunctive of hay.",
        "conceptIds": [
          "haya"
        ]
      }
    ]
  },
  "2": {
    "dialogue": "¿Tienes tiempo ahorita? Un poco. Tengo que ir al banco y luego voy a la oficina. Si quieres, vamos juntos en metro.",
    "dialogueEn": "Do you have time right now? A little. I have to go to the bank and then I’m going to the office. If you want, we can go together on the metro.",
    "grammarRule": "Tener covers possession and several states English puts with be. Ir names movement. Both verbs also move through preterite, imperfect, future, conditional, gerund, participle, subjunctive, and commands.",
    "focusNotes": [
      "Tengo hambre. Tengo que salir.",
      "Voy al trabajo. Voy a pedir ahora."
    ],
    "pairs": [
      {
        "es": "Tengo dos hermanas.",
        "en": "I have two sisters.",
        "rule": "Tener for possession.",
        "conceptIds": [
          "tener"
        ]
      },
      {
        "es": "¿Tienes tiempo ahorita?",
        "en": "Do you have time right now?",
        "rule": "Tener tiempo.",
        "conceptIds": [
          "tener"
        ]
      },
      {
        "es": "Tenemos que salir a las ocho.",
        "en": "We have to leave at eight.",
        "rule": "Tener que plus infinitive.",
        "conceptIds": [
          "tener"
        ]
      },
      {
        "es": "Tengo hambre.",
        "en": "I’m hungry.",
        "rule": "Tener for hunger, thirst, cold, heat.",
        "conceptIds": [
          "tener"
        ]
      },
      {
        "es": "Voy al trabajo en metro.",
        "en": "I go to work by metro.",
        "rule": "Ir a for destination.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "es": "¿Vas a la junta?",
        "en": "Are you going to the meeting?",
        "rule": "Vas a.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "es": "Vamos a pedir ahora.",
        "en": "We’re going to order now.",
        "rule": "Ir a plus infinitive.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "es": "Fui al banco en la mañana.",
        "en": "I went to the bank in the morning.",
        "rule": "Fui is the preterite of ir.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "es": "Quiero tener tiempo.",
        "en": "I want to have time.",
        "rule": "Tener stays an infinitive after quiero or es bueno.",
        "conceptIds": [
          "tener-infinitive"
        ]
      },
      {
        "es": "Ayer tuve una junta.",
        "en": "Yesterday I had a meeting.",
        "rule": "Tuve and tuvo are the preterite of tener.",
        "conceptIds": [
          "tener-preterite"
        ]
      },
      {
        "es": "Tenía hambre.",
        "en": "I was hungry.",
        "rule": "Tenía is the imperfect of tener.",
        "conceptIds": [
          "tener-imperfect"
        ]
      },
      {
        "es": "Mañana tendré tiempo.",
        "en": "Tomorrow I’ll have time.",
        "rule": "Tendré and tendrás are the future of tener.",
        "conceptIds": [
          "tener-future"
        ]
      },
      {
        "es": "Tendría más tiempo el viernes.",
        "en": "I would have more time on Friday.",
        "rule": "Tendría is the conditional of tener.",
        "conceptIds": [
          "tener-conditional"
        ]
      },
      {
        "es": "Teniendo tiempo, te ayudo.",
        "en": "If I have time, I’ll help you.",
        "rule": "Teniendo is the gerund of tener.",
        "conceptIds": [
          "tener-gerund"
        ]
      },
      {
        "es": "He tenido un día pesado.",
        "en": "I’ve had a heavy day.",
        "rule": "Tenido is the participle of tener.",
        "conceptIds": [
          "tener-participle"
        ]
      },
      {
        "es": "Espero que tengas tiempo.",
        "en": "I hope you have time.",
        "rule": "Tenga and tengas are the present subjunctive of tener.",
        "conceptIds": [
          "tener-subjunctive"
        ]
      },
      {
        "es": "Si tuviera tiempo, iría.",
        "en": "If I had time, I would go.",
        "rule": "Tuviera is the imperfect subjunctive of tener.",
        "conceptIds": [
          "tener-imperfect-subjunctive"
        ]
      },
      {
        "es": "Ten paciencia.",
        "en": "Have patience.",
        "rule": "Ten is the tú command of tener. The negative command is no tengas.",
        "conceptIds": [
          "tener-commands"
        ]
      },
      {
        "es": "¿Fuiste al banco?",
        "en": "Did you go to the bank?",
        "rule": "Fui, fuiste, and fuimos are the preterite of ir. They look like the preterite of ser; the sentence tells you which verb it is.",
        "conceptIds": [
          "ir-preterite"
        ]
      },
      {
        "es": "Quiero ir al banco.",
        "en": "I want to go to the bank.",
        "rule": "Ir stays an infinitive after quiero or es fácil.",
        "conceptIds": [
          "ir-infinitive"
        ]
      },
      {
        "es": "Iba al trabajo.",
        "en": "I was going to work.",
        "rule": "Iba is the imperfect of ir.",
        "conceptIds": [
          "ir-imperfect"
        ]
      },
      {
        "es": "Mañana iré al banco.",
        "en": "Tomorrow I’ll go to the bank.",
        "rule": "Iré is the future of ir. Voy a ir is the everyday spoken future.",
        "conceptIds": [
          "ir-future"
        ]
      },
      {
        "es": "Iría, pero tengo una junta.",
        "en": "I would go, but I have a meeting.",
        "rule": "Iría is the conditional of ir.",
        "conceptIds": [
          "ir-conditional"
        ]
      },
      {
        "es": "Voy yendo al banco.",
        "en": "I’m on my way to the bank.",
        "rule": "Yendo is the gerund of ir. In Mexico, voy yendo is a natural way to say you’re on the way.",
        "conceptIds": [
          "ir-gerund"
        ]
      },
      {
        "es": "Ya he ido al banco.",
        "en": "I’ve already gone to the bank.",
        "rule": "Ido is the participle of ir.",
        "conceptIds": [
          "ir-participle"
        ]
      },
      {
        "es": "Quiero que vayas al banco.",
        "en": "I want you to go to the bank.",
        "rule": "Vaya, vayas, and vayan are the present subjunctive of ir.",
        "conceptIds": [
          "ir-subjunctive"
        ]
      },
      {
        "es": "Si fuera al banco, pagaría hoy.",
        "en": "If I went to the bank, I would pay today.",
        "rule": "Fuera can be ir or ser. Si fuera al banco is ir. Si yo fuera tú is ser.",
        "conceptIds": [
          "ir-imperfect-subjunctive"
        ]
      },
      {
        "es": "Ve al banco ahora.",
        "en": "Go to the bank now.",
        "rule": "Ve is the tú command of ir. Vete means leave. Vámonos means let’s go. The negative command is no vayas.",
        "conceptIds": [
          "ir-commands"
        ]
      },
      {
        "es": "Voy por pan.",
        "en": "I’m going to get bread.",
        "rule": "Ir por means go get or go pick up.",
        "conceptIds": [
          "ir-por"
        ]
      },
      {
        "es": "Hay que ir al banco.",
        "en": "You have to go to the bank.",
        "rule": "Hay que is impersonal. Haber que is the same obligation in infinitive wording.",
        "conceptIds": [
          "hay-que"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Tengo que ir al banco.",
        "en": "I have to go to the bank.",
        "rule": "Tener que plus ir.",
        "conceptIds": [
          "tener",
          "ir"
        ]
      },
      {
        "es": "¿Tienes frío?",
        "en": "Are you cold?",
        "rule": "Tener frío.",
        "conceptIds": [
          "tener"
        ]
      },
      {
        "es": "Vamos a llegar tarde.",
        "en": "We’re going to arrive late.",
        "rule": "Ir a plus infinitive.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "es": "Ellos van en camión.",
        "en": "They go by bus.",
        "rule": "Van for they go. In Mexico a city bus is camión.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "es": "Es bueno tener un plan.",
        "en": "It’s good to have a plan.",
        "rule": "Tener stays an infinitive after quiero or es bueno.",
        "conceptIds": [
          "tener-infinitive"
        ]
      },
      {
        "es": "Tuvo que salir temprano.",
        "en": "He had to leave early.",
        "rule": "Tuve and tuvo are the preterite of tener.",
        "conceptIds": [
          "tener-preterite"
        ]
      },
      {
        "es": "Teníamos prisa.",
        "en": "We were in a hurry.",
        "rule": "Tenía is the imperfect of tener.",
        "conceptIds": [
          "tener-imperfect"
        ]
      },
      {
        "es": "¿Tenías tiempo ayer?",
        "en": "Did you have time yesterday?",
        "rule": "Tenías is the tú imperfect of tener.",
        "conceptIds": [
          "tener-imperfect"
        ]
      },
      {
        "es": "Tendrás que salir temprano.",
        "en": "You’ll have to leave early.",
        "rule": "Tendré and tendrás are the future of tener.",
        "conceptIds": [
          "tener-future"
        ]
      },
      {
        "es": "Tendría que salir ya.",
        "en": "I would have to leave now.",
        "rule": "Tendría is the conditional of tener.",
        "conceptIds": [
          "tener-conditional"
        ]
      },
      {
        "es": "Teniendo hambre, pedimos algo.",
        "en": "Being hungry, we ordered something.",
        "rule": "Teniendo is the gerund of tener.",
        "conceptIds": [
          "tener-gerund"
        ]
      },
      {
        "es": "Ha tenido que salir.",
        "en": "He has had to leave.",
        "rule": "Tenido is the participle of tener.",
        "conceptIds": [
          "tener-participle"
        ]
      },
      {
        "es": "Cuando tenga las llaves, entro.",
        "en": "When I have the keys, I’ll go in.",
        "rule": "Tenga and tengas are the present subjunctive of tener.",
        "conceptIds": [
          "tener-subjunctive"
        ]
      },
      {
        "es": "Si tuviéramos las llaves, entraríamos.",
        "en": "If we had the keys, we would go in.",
        "rule": "Tuviera is the imperfect subjunctive of tener.",
        "conceptIds": [
          "tener-imperfect-subjunctive"
        ]
      },
      {
        "es": "No tengas prisa.",
        "en": "Don’t be in a hurry.",
        "rule": "Ten is the tú command of tener. The negative command is no tengas.",
        "conceptIds": [
          "tener-commands"
        ]
      },
      {
        "es": "Fuimos juntos en metro.",
        "en": "We went together by metro.",
        "rule": "Fui, fuiste, and fuimos are the preterite of ir. They look like the preterite of ser; the sentence tells you which verb it is.",
        "conceptIds": [
          "ir-preterite"
        ]
      },
      {
        "es": "Es fácil ir en metro.",
        "en": "It’s easy to go by metro.",
        "rule": "Ir stays an infinitive after quiero or es fácil.",
        "conceptIds": [
          "ir-infinitive"
        ]
      },
      {
        "es": "Íbamos en metro.",
        "en": "We were going by metro.",
        "rule": "Iba is the imperfect of ir.",
        "conceptIds": [
          "ir-imperfect"
        ]
      },
      {
        "es": "Iremos juntos.",
        "en": "We’ll go together.",
        "rule": "Iré is the future of ir. Voy a ir is the everyday spoken future.",
        "conceptIds": [
          "ir-future"
        ]
      },
      {
        "es": "Iríamos en metro.",
        "en": "We would go by metro.",
        "rule": "Iría is the conditional of ir.",
        "conceptIds": [
          "ir-conditional"
        ]
      },
      {
        "es": "Yendo en metro, llego más rápido.",
        "en": "Going by metro, I arrive faster.",
        "rule": "Yendo is the gerund of ir. In Mexico, voy yendo is a natural way to say you’re on the way.",
        "conceptIds": [
          "ir-gerund"
        ]
      },
      {
        "es": "Ha ido a la oficina.",
        "en": "He has gone to the office.",
        "rule": "Ido is the participle of ir.",
        "conceptIds": [
          "ir-participle"
        ]
      },
      {
        "es": "Cuando vaya, te aviso.",
        "en": "When I go, I’ll let you know.",
        "rule": "Vaya, vayas, and vayan are the present subjunctive of ir.",
        "conceptIds": [
          "ir-subjunctive"
        ]
      },
      {
        "es": "Si fuéramos en metro, llegaríamos antes.",
        "en": "If we went by metro, we would arrive sooner.",
        "rule": "Fuera can be ir or ser. Si fuera al banco is ir. Si yo fuera tú is ser.",
        "conceptIds": [
          "ir-imperfect-subjunctive"
        ]
      },
      {
        "es": "No vayas solo.",
        "en": "Don’t go alone.",
        "rule": "Ve is the tú command of ir. Vete means leave. Vámonos means let’s go. The negative command is no vayas.",
        "conceptIds": [
          "ir-commands"
        ]
      },
      {
        "es": "¿Vas por las llaves?",
        "en": "Are you going to pick up the keys?",
        "rule": "Ir por.",
        "conceptIds": [
          "ir-por"
        ]
      },
      {
        "es": "Hay que tener las llaves.",
        "en": "You have to have the keys.",
        "rule": "Hay que.",
        "conceptIds": [
          "hay-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en casa y alguien te pregunta qué cosas tienes en tu mochila. Responde usando tener. Escribe al menos dos oraciones.",
        "accept": [
          "Tengo un cuaderno y unos lápices en mi mochila. También tengo una botella de agua y mis llaves.",
          "En mi mochila tengo una laptop y mis audífonos. Además, tengo algunos libros y un paraguas."
        ],
        "rule": "Use 'tener' to describe possessions or states.",
        "conceptIds": [
          "tener"
        ]
      },
      {
        "prompt": "Estás planeando tus vacaciones y alguien te pregunta a dónde vas. Responde usando ir. Escribe al menos dos oraciones.",
        "accept": [
          "Voy a la playa el próximo mes. También planeo ir a las montañas.",
          "Este verano voy a visitar a mi familia en Guadalajara. Después, voy a ir a Cancún para relajarme."
        ],
        "rule": "Use 'ir' to describe movement or future plans.",
        "conceptIds": [
          "ir"
        ]
      },
      {
        "prompt": "Un amigo te pregunta qué quieres este mes. Usa el infinitivo tener. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero tener tiempo para mi familia. Es bueno tener un plan.",
          "Necesito tener las llaves. Prefiero tener todo listo."
        ],
        "rule": "Tener stays an infinitive after quiero or es bueno.",
        "conceptIds": [
          "tener-infinitive"
        ]
      },
      {
        "prompt": "Cuéntale a alguien qué tuviste ayer y por qué alguien tuvo que salir. Usa tuve o tuvo. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer tuve una junta larga. Mi compañero tuvo que salir temprano.",
          "Tuve poco tiempo para comer. Tuvimos que cambiar la hora."
        ],
        "rule": "Tuve and tuvo are the preterite of tener.",
        "conceptIds": [
          "tener-preterite"
        ]
      },
      {
        "prompt": "Explica cómo te sentías antes de comer y por qué no te detuviste. Usa tenía o teníamos. Escribe al menos dos oraciones.",
        "accept": [
          "Tenía hambre, pero no había tiempo. Teníamos prisa por la junta.",
          "Tenía frío en el metro. Teníamos que llegar a las diez."
        ],
        "rule": "Tenía is the imperfect of tener.",
        "conceptIds": [
          "tener-imperfect"
        ]
      },
      {
        "prompt": "Alguien te pide ayuda mañana. Usa tendré or tendrás. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana tendré tiempo en la tarde. Tendrás que avisarme temprano.",
          "Tendré una junta a las diez. Tendremos que salir antes."
        ],
        "rule": "Tendré and tendrás are the future of tener.",
        "conceptIds": [
          "tener-future"
        ]
      },
      {
        "prompt": "Un amigo te pide quedar hoy, pero tu agenda está llena. Usa tendría. Escribe al menos dos oraciones.",
        "accept": [
          "Hoy no puedo. Tendría más tiempo el viernes.",
          "Si la junta se alarga, tendría que salir ya. Tendría hambre después."
        ],
        "rule": "Tendría is the conditional of tener.",
        "conceptIds": [
          "tener-conditional"
        ]
      },
      {
        "prompt": "Explica en qué caso ayudas a un amigo. Usa teniendo. Escribe al menos dos oraciones.",
        "accept": [
          "Teniendo tiempo, te ayudo con la mudanza. Teniendo prisa, te llamo después.",
          "Teniendo hambre, pedimos tacos. Teniendo las llaves, entramos."
        ],
        "rule": "Teniendo is the gerund of tener.",
        "conceptIds": [
          "tener-gerund"
        ]
      },
      {
        "prompt": "Un amigo te pregunta cómo te ha ido. Usa he tenido o ha tenido. Escribe al menos dos oraciones.",
        "accept": [
          "He tenido un día pesado. He tenido tres juntas.",
          "Mi jefe ha tenido que salir. Hemos tenido poco tiempo."
        ],
        "rule": "Tenido is the participle of tener.",
        "conceptIds": [
          "tener-participle"
        ]
      },
      {
        "prompt": "Le pides a un amigo que te avise si puede verte. Usa tenga or tengas. Escribe al menos dos oraciones.",
        "accept": [
          "Espero que tengas tiempo mañana. Avísame cuando tengas las llaves.",
          "Quiero que la junta tenga una hora clara. Ojalá tengamos un plan."
        ],
        "rule": "Tenga and tengas are the present subjunctive of tener.",
        "conceptIds": [
          "tener-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo te invita y tú no puedes. Usa si tuviera. Escribe al menos dos oraciones.",
        "accept": [
          "Si tuviera tiempo, iría contigo. Si tuviéramos las llaves, entraríamos ya.",
          "Si tuviera hambre, pediría tacos. Si tuvieras un minuto, te explico."
        ],
        "rule": "Tuviera is the imperfect subjunctive of tener.",
        "conceptIds": [
          "tener-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo está nervioso y apurado. Usa ten and no tengas. Escribe al menos dos oraciones.",
        "accept": [
          "Ten paciencia, ya casi llegamos. No tengas prisa.",
          "Ten las llaves a la mano. No tengas miedo de preguntar."
        ],
        "rule": "Ten is the tú command of tener. The negative command is no tengas.",
        "conceptIds": [
          "tener-commands"
        ]
      },
      {
        "prompt": "Cuéntale a un amigo a dónde fuiste hoy y con quién fuiste. Usa fui, fuiste o fuimos. Escribe al menos dos oraciones.",
        "accept": [
          "Hoy fui al banco. Fuimos juntos en metro.",
          "Fui a la oficina en la mañana. ¿Tú fuiste también?"
        ],
        "rule": "Fui, fuiste, and fuimos are the preterite of ir. They look like the preterite of ser; the sentence tells you which verb it is.",
        "conceptIds": [
          "ir-preterite"
        ]
      },
      {
        "prompt": "Un amigo te pregunta cómo moverte por la ciudad. Usa el infinitivo ir. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero ir al banco en la mañana. Es fácil ir en metro.",
          "Prefiero ir caminando. No quiero ir en carro hoy."
        ],
        "rule": "Ir stays an infinitive after quiero or es fácil.",
        "conceptIds": [
          "ir-infinitive"
        ]
      },
      {
        "prompt": "Cuéntale a un amigo qué hacías cuando te llamó. Usa iba or íbamos. Escribe al menos dos oraciones.",
        "accept": [
          "Iba al trabajo cuando me llamaste. Íbamos en metro.",
          "Iba al banco. Íbamos tarde."
        ],
        "rule": "Iba is the imperfect of ir.",
        "conceptIds": [
          "ir-imperfect"
        ]
      },
      {
        "prompt": "Haz un plan con un amigo para mañana. Usa iré or iremos. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana iré al banco. Iremos juntos en metro.",
          "Iré a la oficina a las diez. Iremos a comer después."
        ],
        "rule": "Iré is the future of ir. Voy a ir is the everyday spoken future.",
        "conceptIds": [
          "ir-future"
        ]
      },
      {
        "prompt": "Un amigo te invita y no puedes hoy. Usa iría. Escribe al menos dos oraciones.",
        "accept": [
          "Iría, pero tengo una junta. Iríamos en metro si salimos temprano.",
          "Iría contigo el viernes. Iría caminando si no llueve."
        ],
        "rule": "Iría is the conditional of ir.",
        "conceptIds": [
          "ir-conditional"
        ]
      },
      {
        "prompt": "Alguien te pregunta dónde vas ahorita. Usa yendo. Escribe al menos dos oraciones.",
        "accept": [
          "Voy yendo al banco. Yendo en metro, llego más rápido.",
          "Voy yendo a la oficina. Yendo por Insurgentes, hay tráfico."
        ],
        "rule": "Yendo is the gerund of ir. In Mexico, voy yendo is a natural way to say you’re on the way.",
        "conceptIds": [
          "ir-gerund"
        ]
      },
      {
        "prompt": "Alguien pregunta si ya hiciste el trámite. Usa he ido or ha ido. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he ido al banco. He ido dos veces esta semana.",
          "Mi hermano ha ido a la oficina. Hemos ido juntos."
        ],
        "rule": "Ido is the participle of ir.",
        "conceptIds": [
          "ir-participle"
        ]
      },
      {
        "prompt": "Le pides a un compañero que haga un trámite. Usa vaya or vayas. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que vayas al banco hoy. Cuando vaya, te aviso.",
          "Es mejor que vayamos juntos. Ojalá vayan temprano."
        ],
        "rule": "Vaya, vayas, and vayan are the present subjunctive of ir.",
        "conceptIds": [
          "ir-subjunctive"
        ]
      },
      {
        "prompt": "Haz un plan hipotético con un amigo. Usa si fuera or si fuéramos. Escribe al menos dos oraciones.",
        "accept": [
          "Si fuera al banco, pagaría hoy. Si fuéramos en metro, llegaríamos antes.",
          "Si yo fuera al centro, te buscaría. Si fuéramos juntos, sería más fácil."
        ],
        "rule": "Fuera can be ir or ser. Si fuera al banco is ir. Si yo fuera tú is ser.",
        "conceptIds": [
          "ir-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Tu amigo va tarde y no sabe si salir. Usa ve, vete, vámonos, or no vayas. Escribe al menos dos oraciones.",
        "accept": [
          "Vete ya, vas tarde. No vayas solo en la noche.",
          "Ve al banco ahora. Vámonos, ya es hora."
        ],
        "rule": "Ve is the tú command of ir. Vete means leave. Vámonos means let’s go. The negative command is no vayas.",
        "conceptIds": [
          "ir-commands"
        ]
      },
      {
        "prompt": "Vas a salir un momento de casa. Dile a tu compañero qué vas a recoger. Usa ir por. Escribe al menos dos oraciones.",
        "accept": [
          "Voy por pan. Luego voy por las llaves.",
          "Voy por café. ¿Vas por la comida?"
        ],
        "rule": "Ir por.",
        "conceptIds": [
          "ir-por"
        ]
      },
      {
        "prompt": "Explícale a un visitante qué hay que hacer para entrar al edificio. Usa hay que. Escribe al menos dos oraciones.",
        "accept": [
          "Hay que ir al banco primero. Hay que tener las llaves.",
          "Hay que llegar temprano. Hay que preguntar en la puerta."
        ],
        "rule": "Hay que.",
        "conceptIds": [
          "hay-que"
        ]
      }
    ]
  },
  "3": {
    "dialogue": "Lucía: ¿Qué haces el sábado? Quiero ir al cine.\nDiego: Puedo después de las cinco. ¿A cuál cine quieres ir?\nLucía: Al que está en la esquina. Me gustan las funciones de la tarde.\nDiego: Hay una a las cinco y otra a las siete. ¿Cuál quieres?\nLucía: La que empieza a las siete. La última vez no pude entrar porque llegué tarde.\nDiego: Va. Llegamos temprano y pedimos un café. Yo pido lo que tú pidas.",
    "dialogueEn": "Lucía: What are you doing on Saturday? I want to go to the movies.\nDiego: I can go after five. Which movie theater do you want to go to?\nLucía: The one on the corner. I like the afternoon showings.\nDiego: There’s one at five and another at seven. Which one do you want?\nLucía: The one that starts at seven. Last time I couldn’t get in because I got there late.\nDiego: Sounds good. Let’s get there early and order coffee. I’ll have whatever you order.",
    "grammarRule": "For lesson 3, choose the message first: use hacer for what you do, poder for what you can do, querer for what you want, and gustar for what you like. Then choose the form for the job: pude describes what was possible on a specific occasion, podía describes what was possible at the time, and podría offers an option.",
    "focusNotes": [
      "Can-do: Say what you do, what you can do, what you want, and what you like, in the required forms of those verbs.",
      "Start with the present cards. Then compare the two past jobs: report what happened, or describe what was already true.",
      "Use quiero + infinitive when the subject stays the same. Use quiero que + subjunctive when the subject changes.",
      "When the thing liked is plural, gustar usually goes plural too. The person pronoun answers a separate question: who likes it?",
      "Use lo que for what or the thing that. Use el que or la que when the noun is understood. In the dialogue, a + el que becomes al que."
    ],
    "pairs": [
      {
        "es": "Ellos hacen café los viernes.",
        "en": "They make coffee on Fridays.",
        "rule": "Present: a regular activity.",
        "conceptIds": [
          "hacer"
        ]
      },
      {
        "es": "Quiero hacer la tarea.",
        "en": "I want to do my homework.",
        "rule": "Want and do have the same subject: use the infinitive.",
        "conceptIds": [
          "hacer-infinitive",
          "querer"
        ]
      },
      {
        "es": "Ayer hice café.",
        "en": "I made coffee yesterday.",
        "rule": "Preterite: what happened yesterday.",
        "conceptIds": [
          "hacer-preterite"
        ]
      },
      {
        "es": "Antes hacíamos la comida los viernes.",
        "en": "We used to make lunch on Fridays.",
        "rule": "Imperfect: what used to happen.",
        "conceptIds": [
          "hacer-imperfect"
        ]
      },
      {
        "es": "Mañana haré la tarea.",
        "en": "I’ll do my homework tomorrow.",
        "rule": "Future: har- plus -é for yo.",
        "conceptIds": [
          "hacer-future"
        ]
      },
      {
        "es": "Con más tiempo, Ana haría la comida el viernes.",
        "en": "With more time, Ana would make lunch on Friday.",
        "rule": "Conditional: a choice under different circumstances.",
        "conceptIds": [
          "hacer-conditional"
        ]
      },
      {
        "es": "Estoy haciendo la tarea.",
        "en": "I’m doing my homework.",
        "rule": "Estar + gerund: in progress.",
        "conceptIds": [
          "hacer-gerund"
        ]
      },
      {
        "es": "Ya he hecho la tarea.",
        "en": "I’ve already done my homework.",
        "rule": "He hecho means I’ve done. Ya adds already.",
        "conceptIds": [
          "hacer-participle"
        ]
      },
      {
        "es": "Quiero que hagas la tarea.",
        "en": "I want you to do your homework.",
        "rule": "Different subjects: quiero que + subjunctive.",
        "conceptIds": [
          "hacer-subjunctive",
          "querer"
        ]
      },
      {
        "es": "Si hiciera frío, me quedaría en casa.",
        "en": "If it were cold, I’d stay home.",
        "rule": "Imagine the weather with si + hiciera.",
        "conceptIds": [
          "hacer-imperfect-subjunctive"
        ]
      },
      {
        "es": "Haz la tarea ahora.",
        "en": "Do your homework now.",
        "rule": "Haz is the affirmative tú command.",
        "conceptIds": [
          "hacer-commands"
        ]
      },
      {
        "es": "¿Puedes hablar más despacio?",
        "en": "Can you speak more slowly?",
        "rule": "Here, ¿Puedes + infinitive? is a request: you’re asking the other person to do something.",
        "conceptIds": [
          "poder"
        ]
      },
      {
        "es": "Quiero poder ir.",
        "en": "I want to be able to go.",
        "rule": "Only quiero is conjugated in this verb chain.",
        "conceptIds": [
          "poder-infinitive"
        ]
      },
      {
        "es": "No pude entrar.",
        "en": "I couldn’t get in.",
        "rule": "Pude reports the outcome for yo.",
        "conceptIds": [
          "poder-preterite"
        ]
      },
      {
        "es": "¿Pudiste entrar al cine?",
        "en": "Did you manage to get into the movie theater?",
        "rule": "Pudiste asks how the attempt turned out for tú.",
        "conceptIds": [
          "poder-preterite"
        ]
      },
      {
        "es": "No podía entrar porque la puerta estaba cerrada.",
        "en": "I couldn’t get in because the door was closed.",
        "rule": "Podía describes the obstacle at the time.",
        "conceptIds": [
          "poder-imperfect"
        ]
      },
      {
        "es": "Mañana podré ir.",
        "en": "I’ll be able to go tomorrow.",
        "rule": "Podré predicts future availability.",
        "conceptIds": [
          "poder-future"
        ]
      },
      {
        "es": "¿Podrías hablar más despacio?",
        "en": "Could you speak more slowly?",
        "rule": "Podrías softens the request compared with puedes.",
        "conceptIds": [
          "poder-conditional"
        ]
      },
      {
        "es": "Aun pudiendo ir en coche, prefiero ir en Metro.",
        "en": "Even though I could go by car, I prefer taking the Metro.",
        "rule": "Aun pudiendo acknowledges an available option.",
        "conceptIds": [
          "poder-gerund"
        ]
      },
      {
        "es": "No he podido entrar.",
        "en": "I haven’t been able to get in.",
        "rule": "He podido looks back from now.",
        "conceptIds": [
          "poder-participle"
        ]
      },
      {
        "es": "Espero que puedas venir.",
        "en": "I hope you can come.",
        "rule": "A hope about someone else: espero que puedas.",
        "conceptIds": [
          "poder-subjunctive"
        ]
      },
      {
        "es": "Si pudiera, iría.",
        "en": "If I could, I’d go.",
        "rule": "Put pudiera in the hypothetical si clause.",
        "conceptIds": [
          "poder-imperfect-subjunctive"
        ]
      },
      {
        "es": "Que no puedas venir no es un problema.",
        "en": "It’s not a problem that you can’t come.",
        "rule": "No puedas is part of the que clause, not an order.",
        "conceptIds": [
          "poder-subjunctive"
        ]
      },
      {
        "es": "Quiero un café de olla.",
        "en": "I want a café de olla.",
        "rule": "Quiero + noun names what you want.",
        "conceptIds": [
          "querer"
        ]
      },
      {
        "es": "No es malo querer descansar.",
        "en": "It’s not bad to want to rest.",
        "rule": "Use the infinitive for wanting as an idea.",
        "conceptIds": [
          "querer-infinitive"
        ]
      },
      {
        "es": "Ayer quise ir al cine, pero no encontré boletos.",
        "en": "Yesterday I wanted to go to the movies, but I couldn’t find tickets.",
        "rule": "Quise frames the desire as part of a specific occasion.",
        "conceptIds": [
          "querer-preterite"
        ]
      },
      {
        "es": "Quería ir al cine cuando me llamaste.",
        "en": "I wanted to go to the movies when you called me.",
        "rule": "Quería describes the desire that was already there.",
        "conceptIds": [
          "querer-imperfect"
        ]
      },
      {
        "es": "Después del viaje querré descansar.",
        "en": "After the trip I’ll want to rest.",
        "rule": "Predict a future desire with querré.",
        "conceptIds": [
          "querer-future"
        ]
      },
      {
        "es": "Con este calor, yo no querría caminar tanto.",
        "en": "In this heat, I wouldn’t want to walk that far.",
        "rule": "Use querría for what you would want under those conditions.",
        "conceptIds": [
          "querer-conditional"
        ]
      },
      {
        "es": "Queriendo ayudar, terminé estorbando.",
        "en": "I was trying to help and ended up getting in the way.",
        "rule": "Queriendo supplies the intention behind the action.",
        "conceptIds": [
          "querer-gerund"
        ]
      },
      {
        "es": "Siempre he querido ir a Oaxaca.",
        "en": "I’ve always wanted to go to Oaxaca.",
        "rule": "He querido connects a long-standing wish to now.",
        "conceptIds": [
          "querer-participle"
        ]
      },
      {
        "es": "Cuando quieras, salimos.",
        "en": "Whenever you want, we’ll leave.",
        "rule": "Cuando quieras leaves the time open.",
        "conceptIds": [
          "querer-subjunctive"
        ]
      },
      {
        "es": "Quisiera un café de olla, por favor.",
        "en": "I’d like a café de olla, please.",
        "rule": "Quisiera by itself is a polite request.",
        "conceptIds": [
          "querer-imperfect-subjunctive"
        ]
      },
      {
        "es": "Quiérete tantito.",
        "en": "Show yourself a little love.",
        "rule": "Attach te to the affirmative command; keep the stress with an accent.",
        "conceptIds": [
          "querer-commands"
        ]
      },
      {
        "es": "Me gusta caminar por la Roma.",
        "en": "I like walking around Roma.",
        "rule": "An activity takes gusta.",
        "conceptIds": [
          "gustar"
        ]
      },
      {
        "es": "Te va a gustar el plan.",
        "en": "You’re going to like the plan.",
        "rule": "After va a, use gustar; te tells us who will like it.",
        "conceptIds": [
          "gustar-infinitive"
        ]
      },
      {
        "es": "Me gustó la película.",
        "en": "I liked the movie.",
        "rule": "Gustó gives a verdict on one movie.",
        "conceptIds": [
          "gustar-preterite"
        ]
      },
      {
        "es": "De niño me gustaba el pan dulce.",
        "en": "As a kid I liked Mexican sweet bread.",
        "rule": "Gustaba describes a taste you had back then.",
        "conceptIds": [
          "gustar-imperfect"
        ]
      },
      {
        "es": "Te gustará este café.",
        "en": "You’ll like this coffee.",
        "rule": "One thing takes gustará.",
        "conceptIds": [
          "gustar-future"
        ]
      },
      {
        "es": "Me gustaría un café de olla.",
        "en": "I’d like a café de olla.",
        "rule": "Gustaría makes a request rather than describing a taste.",
        "conceptIds": [
          "gustar-conditional"
        ]
      },
      {
        "es": "Me está gustando este café.",
        "en": "I’m liking this coffee.",
        "rule": "Está gustando shows a reaction in progress.",
        "conceptIds": [
          "gustar-gerund"
        ]
      },
      {
        "es": "Hasta ahora me ha gustado la película.",
        "en": "I’ve liked the movie so far.",
        "rule": "Ha gustado sums up the reaction up to now.",
        "conceptIds": [
          "gustar-participle"
        ]
      },
      {
        "es": "Espero que te guste el café.",
        "en": "I hope you like the coffee.",
        "rule": "After espero que, one thing takes guste.",
        "conceptIds": [
          "gustar-subjunctive"
        ]
      },
      {
        "es": "Si me gustara más el café de ahí, iría seguido.",
        "en": "If I liked the coffee there more, I’d go often.",
        "rule": "Si me gustara imagines a different taste.",
        "conceptIds": [
          "gustar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Dime lo que pasó.",
        "en": "Tell me what happened.",
        "rule": "Lo que introduces the event you’re asking about.",
        "conceptIds": [
          "lo-que"
        ]
      },
      {
        "es": "¿Cuál cine? El que está en la esquina.",
        "en": "Which movie theater? The one on the corner.",
        "rule": "El que está en la esquina means el cine que está en la esquina. The que clause identifies which one.",
        "conceptIds": [
          "el-que"
        ]
      },
      {
        "es": "¿Cuál de tus amigas es Ana? La que llegó primero.",
        "en": "Which of your friends is Ana? The one who got here first.",
        "rule": "La que llegó primero means la amiga que llegó primero. The que clause identifies which one.",
        "conceptIds": [
          "la-que"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Hace dos años que vivo aquí.",
        "en": "I’ve lived here for two years.",
        "rule": "Hace + duration + que + present for a situation that continues.",
        "conceptIds": [
          "hacer"
        ]
      },
      {
        "es": "Hay que hacer un plan.",
        "en": "We need to make a plan.",
        "rule": "Hay que takes the infinitive.",
        "conceptIds": [
          "hacer-infinitive"
        ]
      },
      {
        "es": "Ayer hizo frío en la mañana.",
        "en": "It was cold yesterday morning.",
        "rule": "Hizo sums up the weather in a finished time window.",
        "conceptIds": [
          "hacer-preterite"
        ]
      },
      {
        "es": "Hacía frío cuando salí.",
        "en": "It was cold when I left.",
        "rule": "Hacía gives the weather as the backdrop.",
        "conceptIds": [
          "hacer-imperfect"
        ]
      },
      {
        "es": "Hará frío en la mañana.",
        "en": "It’ll be cold in the morning.",
        "rule": "Use impersonal hará to predict the weather.",
        "conceptIds": [
          "hacer-future"
        ]
      },
      {
        "es": "Yo haría un plan primero.",
        "en": "I’d make a plan first.",
        "rule": "Haría gives advice by saying what you’d do.",
        "conceptIds": [
          "hacer-conditional"
        ]
      },
      {
        "es": "Estamos haciendo la comida.",
        "en": "We’re making lunch.",
        "rule": "Estamos changes for we; haciendo stays the same.",
        "conceptIds": [
          "hacer-gerund"
        ]
      },
      {
        "es": "Ha hecho frío estos días.",
        "en": "It’s been cold these past few days.",
        "rule": "Ha hecho looks back over a stretch that reaches the present.",
        "conceptIds": [
          "hacer-participle"
        ]
      },
      {
        "es": "Cuando haga frío, voy a cerrar la ventana.",
        "en": "When it gets cold, I’ll close the window.",
        "rule": "Future cuando takes the subjunctive.",
        "conceptIds": [
          "hacer-subjunctive"
        ]
      },
      {
        "es": "Si hiciera la tarea hoy, podría salir mañana.",
        "en": "If I did my homework today, I could go out tomorrow.",
        "rule": "Hiciera is the imagined condition; podría is its result.",
        "conceptIds": [
          "hacer-imperfect-subjunctive",
          "poder-conditional"
        ]
      },
      {
        "es": "No hagas ruido.",
        "en": "Don’t make noise.",
        "rule": "Use no hagas, not no haz.",
        "conceptIds": [
          "hacer-commands"
        ]
      },
      {
        "es": "Puedo hacerlo mañana.",
        "en": "I can do it tomorrow.",
        "rule": "Conjugate poder, not hacer; attach lo to the infinitive here.",
        "conceptIds": [
          "poder",
          "hacer-infinitive"
        ]
      },
      {
        "es": "Es bueno poder descansar.",
        "en": "It’s good to be able to rest.",
        "rule": "Use poder unchanged when the ability itself is the topic.",
        "conceptIds": [
          "poder-infinitive"
        ]
      },
      {
        "es": "Al final, Ana pudo entrar.",
        "en": "In the end, Ana managed to get in.",
        "rule": "Pudo gives the outcome for Ana.",
        "conceptIds": [
          "poder-preterite"
        ]
      },
      {
        "es": "Antes podíamos pagar con tarjeta.",
        "en": "We used to be able to pay by card.",
        "rule": "Podíamos describes what was available before.",
        "conceptIds": [
          "poder-imperfect"
        ]
      },
      {
        "es": "¿Podrás hablar más tarde?",
        "en": "Will you be able to talk later?",
        "rule": "Podrás asks about future availability for tú.",
        "conceptIds": [
          "poder-future"
        ]
      },
      {
        "es": "Podría hacerlo mañana.",
        "en": "I could do it tomorrow.",
        "rule": "Podría offers an option rather than making a commitment.",
        "conceptIds": [
          "poder-conditional"
        ]
      },
      {
        "es": "¿Por qué pagaste en efectivo pudiendo pagar con tarjeta?",
        "en": "Why did you pay cash when you could’ve paid by card?",
        "rule": "Pudiendo shows an option that was available at the time.",
        "conceptIds": [
          "poder-gerund"
        ]
      },
      {
        "es": "Por fin hemos podido pagar.",
        "en": "We’ve finally been able to pay.",
        "rule": "Hemos changes for we; podido stays the same.",
        "conceptIds": [
          "poder-participle"
        ]
      },
      {
        "es": "Cuando pueda, te llamo.",
        "en": "When I can, I’ll call you.",
        "rule": "Use pueda for an opportunity that hasn’t come yet.",
        "conceptIds": [
          "poder-subjunctive"
        ]
      },
      {
        "es": "Si pudieras salir temprano, iríamos juntos.",
        "en": "If you could leave early, we’d go together.",
        "rule": "Pudieras is the tú form in a hypothetical si clause.",
        "conceptIds": [
          "poder-imperfect-subjunctive"
        ]
      },
      {
        "es": "Si llega el día en que no puedas venir, avísame.",
        "en": "If there comes a day when you can’t come, let me know.",
        "rule": "No puedas describes a possible future situation; avísame is the command.",
        "conceptIds": [
          "poder-subjunctive"
        ]
      },
      {
        "es": "¿Quieres ir al cine?",
        "en": "Do you want to go to the movies?",
        "rule": "¿Quieres + infinitive? asks whether someone wants to do the named activity.",
        "conceptIds": [
          "querer"
        ]
      },
      {
        "es": "Tiré el vaso sin querer.",
        "en": "I knocked over the glass by accident.",
        "rule": "Sin querer uses the infinitive, not the gerund.",
        "conceptIds": [
          "querer-infinitive"
        ]
      },
      {
        "es": "Me invitaron, pero no quise salir.",
        "en": "They invited me, but I decided not to go out.",
        "rule": "No quise presents the refusal as part of what happened.",
        "conceptIds": [
          "querer-preterite"
        ]
      },
      {
        "es": "Queríamos una mesa cerca de la ventana, pero el café estaba lleno.",
        "en": "We wanted a table by the window, but the café was full.",
        "rule": "Queríamos sets up what we already wanted.",
        "conceptIds": [
          "querer-imperfect"
        ]
      },
      {
        "es": "Seguro Ana querrá un café cuando llegue.",
        "en": "I’m sure Ana will want a coffee when she gets here.",
        "rule": "Querrá predicts someone else’s future desire.",
        "conceptIds": [
          "querer-future"
        ]
      },
      {
        "es": "Si viviera más cerca, querría ir más seguido.",
        "en": "If I lived closer, I’d want to go more often.",
        "rule": "Querría goes in the result, not the si clause.",
        "conceptIds": [
          "querer-conditional"
        ]
      },
      {
        "es": "Por andar queriendo hacer todo a la vez, se me olvidaron las llaves.",
        "en": "I was trying to do everything at once and forgot my keys.",
        "rule": "Here, por andar queriendo gives the reason for the mishap: because I was trying to do everything at once. It does not mean walking around.",
        "conceptIds": [
          "querer-gerund"
        ]
      },
      {
        "es": "Desde hace tiempo hemos querido conocer ese cine.",
        "en": "We’ve wanted to check out that movie theater for a while.",
        "rule": "Hemos querido can express a desire that is still current.",
        "conceptIds": [
          "querer-participle"
        ]
      },
      {
        "es": "Espero que Ana quiera venir.",
        "en": "I hope Ana wants to come.",
        "rule": "Quiera is the subjunctive form for Ana after espero que.",
        "conceptIds": [
          "querer-subjunctive"
        ]
      },
      {
        "es": "Si quisiera ir, te avisaría.",
        "en": "If I wanted to go, I’d let you know.",
        "rule": "After hypothetical si, quisiera means ‘wanted,’ not a polite request.",
        "conceptIds": [
          "querer-imperfect-subjunctive"
        ]
      },
      {
        "es": "No quieras hacerlo todo hoy.",
        "en": "Don’t try to do everything today.",
        "rule": "Use no quieras to advise someone against trying to do too much.",
        "conceptIds": [
          "querer-commands"
        ]
      },
      {
        "es": "¿Te gustan los tacos al pastor?",
        "en": "Do you like tacos al pastor?",
        "rule": "Te marks the person; the plural tacos calls for gustan.",
        "conceptIds": [
          "gustar"
        ]
      },
      {
        "es": "Puede gustarle el café.",
        "en": "He might like the coffee.",
        "rule": "The person pronoun le can attach to the infinitive.",
        "conceptIds": [
          "gustar-infinitive"
        ]
      },
      {
        "es": "Nos gustaron los tacos.",
        "en": "We liked the tacos.",
        "rule": "The plural tacos calls for gustaron; nos means ‘to us.’",
        "conceptIds": [
          "gustar-preterite"
        ]
      },
      {
        "es": "Antes nos gustaban los tacos de ese puesto.",
        "en": "We used to like the tacos from that stand.",
        "rule": "Gustaban describes a past taste for plural things.",
        "conceptIds": [
          "gustar-imperfect"
        ]
      },
      {
        "es": "Les gustarán los tacos.",
        "en": "They’ll like the tacos.",
        "rule": "Plural tacos calls for gustarán.",
        "conceptIds": [
          "gustar-future"
        ]
      },
      {
        "es": "Me gustaría ir al cine.",
        "en": "I’d like to go to the movies.",
        "rule": "Gustaría + infinitive floats a plan.",
        "conceptIds": [
          "gustar-conditional"
        ]
      },
      {
        "es": "Sigue gustándome caminar por la Roma.",
        "en": "I still like walking around Roma.",
        "rule": "Seguir + gerund shows continuation; me attaches here.",
        "conceptIds": [
          "gustar-gerund"
        ]
      },
      {
        "es": "Siempre nos han gustado los tacos de aquí.",
        "en": "We’ve always liked the tacos here.",
        "rule": "Plural tacos calls for han; gustado does not change.",
        "conceptIds": [
          "gustar-participle"
        ]
      },
      {
        "es": "Espero que te gusten los tacos.",
        "en": "I hope you like the tacos.",
        "rule": "Plural tacos calls for gusten even after a subjunctive trigger.",
        "conceptIds": [
          "gustar-subjunctive"
        ]
      },
      {
        "es": "Si te gustara el cine de terror, iríamos a esa función.",
        "en": "If you liked horror movies, we’d go to that showing.",
        "rule": "Use gustara for the imagined taste, then iríamos for the result.",
        "conceptIds": [
          "gustar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Quiero lo que te gusta a ti.",
        "en": "I want what you like.",
        "rule": "Use lo que for what or the thing that, without naming a gendered noun.",
        "conceptIds": [
          "lo-que",
          "querer",
          "gustar"
        ]
      },
      {
        "es": "Prefiero el que tiene terraza.",
        "en": "I prefer the one with a patio.",
        "rule": "If you’re choosing between cafés, el que has an understood café.",
        "conceptIds": [
          "el-que"
        ]
      },
      {
        "es": "Prefiero la que empieza a las cinco.",
        "en": "I prefer the one that starts at five.",
        "rule": "If you’re choosing between showings, la que has an understood función.",
        "conceptIds": [
          "la-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Un amigo te pregunta qué haces los fines de semana. Escribe al menos dos oraciones con hacer en presente.",
        "accept": [
          "Hago ejercicio los sábados. Los domingos hago la comida con mi familia.",
          "Hago la limpieza temprano. En la tarde hago un postre."
        ],
        "rule": "Use present hacer for routines.",
        "conceptIds": [
          "hacer"
        ]
      },
      {
        "prompt": "Tu roomie te pregunta qué falta antes de salir. Escribe al menos dos oraciones con el infinitivo hacer.",
        "accept": [
          "Tengo que hacer la comida. Después necesito hacer la maleta.",
          "Hay que hacer un plan. Yo quiero hacer la lista."
        ],
        "rule": "Use the infinitive hacer in constructions like tengo que hacer, necesito hacer, quiero hacer, and hay que hacer.",
        "conceptIds": [
          "hacer-infinitive"
        ]
      },
      {
        "prompt": "Tu equipo quiere saber qué hicieron ayer. Escribe al menos dos oraciones con hice o hizo.",
        "accept": [
          "Ayer hice la lista de pendientes. Ana hizo las llamadas.",
          "Hice el presupuesto. Diego hizo la presentación."
        ],
        "rule": "Report finished actions with hice or hizo.",
        "conceptIds": [
          "hacer-preterite"
        ]
      },
      {
        "prompt": "En una reunión, cuentas cómo eran tus viernes antes. Escribe al menos dos oraciones con hacía o hacíamos.",
        "accept": [
          "Antes hacía café los viernes. En la tarde hacía la comida con mi hermana.",
          "Hacíamos pan los viernes. Mi papá hacía café para todos."
        ],
        "rule": "Describe what used to happen.",
        "conceptIds": [
          "hacer-imperfect"
        ]
      },
      {
        "prompt": "Tu familia pregunta quién se encarga de la comida de mañana. Escribe al menos dos oraciones con el futuro de hacer.",
        "accept": [
          "Yo haré la comida. Mi hermano hará la salsa.",
          "Haremos tacos para todos. Yo haré el agua de jamaica."
        ],
        "rule": "Use har- for what will happen.",
        "conceptIds": [
          "hacer-future"
        ]
      },
      {
        "prompt": "Un amigo te pide consejo para organizar una salida. Escribe al menos dos oraciones con haría.",
        "accept": [
          "Yo haría un plan primero. Haría la reservación hoy.",
          "Haría una lista de lugares. Luego haría una encuesta en el chat."
        ],
        "rule": "Use haría for what you’d do in their place.",
        "conceptIds": [
          "hacer-conditional"
        ]
      },
      {
        "prompt": "Te llaman justo cuando estás ocupado en casa. Escribe al menos dos oraciones y usa haciendo.",
        "accept": [
          "Estoy haciendo la comida. Te marco en diez minutos.",
          "Estoy haciendo la tarea. Cuando termine, te mando mensaje."
        ],
        "rule": "Use estar + haciendo for an activity in progress.",
        "conceptIds": [
          "hacer-gerund"
        ]
      },
      {
        "prompt": "Tu equipo pregunta qué avances llevan esta semana. Escribe al menos dos oraciones con hecho y haber.",
        "accept": [
          "Ya he hecho el presupuesto. También he hecho la lista de compras.",
          "Hemos hecho las llamadas. Ana ha hecho el calendario."
        ],
        "rule": "Use haber + hecho for progress up to now.",
        "conceptIds": [
          "hacer-participle"
        ]
      },
      {
        "prompt": "Organizas una comida y repartes pendientes. Escribe al menos dos oraciones con quiero que y el subjuntivo de hacer.",
        "accept": [
          "Quiero que hagas la salsa. Quiero que Ana haga el postre.",
          "Quiero que hagamos la lista hoy. Quiero que Diego haga las compras mañana."
        ],
        "rule": "Use quiero que + subjunctive when the subject changes, including a group that includes you.",
        "conceptIds": [
          "hacer-subjunctive"
        ]
      },
      {
        "prompt": "Tú y un amigo imaginan un cambio de clima para la salida. Escribe al menos dos oraciones con si hiciera.",
        "accept": [
          "Si hiciera mucho calor, iríamos al cine. Si hiciera frío, pediríamos chocolate caliente.",
          "Si hiciera frío, me quedaría en casa. Si hiciera buen tiempo, iríamos a Chapultepec."
        ],
        "rule": "Use si hiciera for an imagined condition.",
        "conceptIds": [
          "hacer-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Tu roomie te ayuda a preparar la casa para una visita. Escribe al menos dos oraciones con haz y no hagas.",
        "accept": [
          "Haz café, porfa. No hagas ruido porque Ana sigue dormida.",
          "Haz una lista de lo que falta. No hagas toda la limpieza tú solo."
        ],
        "rule": "Give an affirmative and a negative tú command.",
        "conceptIds": [
          "hacer-commands"
        ]
      },
      {
        "prompt": "Un amigo te pide ayuda con su mudanza. Escribe al menos dos oraciones con puedo o no puedo para decir cuándo tienes tiempo.",
        "accept": [
          "Puedo ayudarte el sábado. El domingo no puedo salir temprano.",
          "Hoy no puedo cargar cajas. Mañana puedo pasar por ellas."
        ],
        "rule": "Use present poder for availability.",
        "conceptIds": [
          "poder"
        ]
      },
      {
        "prompt": "Le cuentas a un amigo qué quieres lograr en tu clase de español. Escribe al menos dos oraciones con el infinitivo poder.",
        "accept": [
          "Quiero poder pedir la comida en español. También quiero poder platicar con mis vecinos.",
          "Quiero poder hacer llamadas sin nervios. Para mí es importante poder entender los anuncios del Metro."
        ],
        "rule": "Keep poder in the infinitive after quiero or es importante.",
        "conceptIds": [
          "poder-infinitive"
        ]
      },
      {
        "prompt": "Tu grupo intentó entrar a un concierto. Cuenta cómo les fue y pregúntale a un amigo por su experiencia. Escribe al menos dos oraciones con pude, pudiste o pudo.",
        "accept": [
          "Yo no pude entrar porque perdí mi boleto. ¿Tú pudiste entrar?",
          "Al final, Ana pudo entrar sin problema. ¿Tú pudiste entrar?"
        ],
        "rule": "Pude describes what was possible on that occasion. In a story about an attempt, it often means managed to or couldn’t.",
        "conceptIds": [
          "poder-preterite"
        ]
      },
      {
        "prompt": "Le cuentas a un vecino cómo era tu edificio anterior. Escribe al menos dos oraciones con podía o podíamos.",
        "accept": [
          "Podíamos usar la terraza los domingos. No podíamos subir con la bici en el elevador.",
          "Podía trabajar en el patio. También podía dejar la bici en la entrada."
        ],
        "rule": "Describe what was possible at the time.",
        "conceptIds": [
          "poder-imperfect"
        ]
      },
      {
        "prompt": "Alguien quiere organizar una llamada para mañana. Escribe al menos dos oraciones con el futuro de poder.",
        "accept": [
          "Mañana podré hablar después de las seis. ¿Podrás conectarte a esa hora?",
          "Podré hablar en la mañana. Después de comer no podré contestar."
        ],
        "rule": "Use podr- for future availability.",
        "conceptIds": [
          "poder-future"
        ]
      },
      {
        "prompt": "Estás en un café y quieres pedir un favor sin sonar exigente. Escribe al menos dos oraciones y usa podría o podrías al menos una vez.",
        "accept": [
          "¿Podría traerme un vaso de agua? También quisiera pedir la cuenta.",
          "¿Podrías guardar mi lugar un momento? Voy a pedir un café."
        ],
        "rule": "Use the conditional to soften a request.",
        "conceptIds": [
          "poder-conditional"
        ]
      },
      {
        "prompt": "Un amigo te pregunta por qué elegiste un transporte más lento. Escribe al menos dos oraciones y usa aun pudiendo.",
        "accept": [
          "Aun pudiendo ir en coche, me fui en Metro. No quería buscar estacionamiento.",
          "Aun pudiendo pedir un taxi, me fui caminando. Quería conocer el barrio."
        ],
        "rule": "Use aun pudiendo to acknowledge the option you didn’t choose.",
        "conceptIds": [
          "poder-gerund"
        ]
      },
      {
        "prompt": "Un amigo te pregunta si ya reservaste los boletos. Escribe al menos dos oraciones con podido y haber.",
        "accept": [
          "No he podido entrar a la página. Tampoco he podido reservar los boletos.",
          "Por fin he podido comprar los boletos. Todavía no he podido descargar el comprobante."
        ],
        "rule": "Say what you have or haven’t managed to do so far.",
        "conceptIds": [
          "poder-participle"
        ]
      },
      {
        "prompt": "Invita a alguien a una comida, pero deja abierta la hora. Escribe al menos dos oraciones con pueda o puedas.",
        "accept": [
          "Espero que puedas venir. Avísame cuando puedas confirmar.",
          "Ojalá puedas salir temprano. Cuando pueda, te mando la dirección."
        ],
        "rule": "Use present subjunctive for a hope or pending opportunity.",
        "conceptIds": [
          "poder-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo te invita a viajar, pero tienes poco tiempo libre. Escribe al menos dos oraciones y usa si pudiera.",
        "accept": [
          "Si pudiera faltar el viernes, me iría contigo. Esta semana tengo una junta importante.",
          "Si pudiera cambiar mi turno, iría. Voy a preguntarle a mi compañera."
        ],
        "rule": "Use si pudiera to imagine a different ability or situation.",
        "conceptIds": [
          "poder-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo quiere entrar a un lugar cerrado. Dile que no entre y explica la regla. Escribe al menos dos oraciones y usa No entres o Aquí no se puede entrar.",
        "accept": [
          "No entres. Aquí no se puede entrar sin boleto.",
          "No entres todavía. Aquí no se puede entrar después de las diez."
        ],
        "rule": "Poder has no everyday command. Prohibit with the action verb, or state the rule with no se puede.",
        "conceptIds": [
          "poder-negative-command"
        ]
      },
      {
        "prompt": "Estás en una cafetería y dices qué quieres pedir y dónde te quieres sentar. Escribe al menos dos oraciones con querer en presente.",
        "accept": [
          "Quiero un café de olla. Quiero sentarme junto a la ventana.",
          "Queremos dos cafés y un pan dulce para compartir. Queremos sentarnos en la terraza."
        ],
        "rule": "Use present querer with a noun or an infinitive.",
        "conceptIds": [
          "querer"
        ]
      },
      {
        "prompt": "Un amigo tumbó tu café por accidente. Escribe al menos dos oraciones para tranquilizarlo y usa sin querer.",
        "accept": [
          "Sé que lo tiraste sin querer. No te preocupes.",
          "Yo también he tirado el café sin querer. Vamos por otro."
        ],
        "rule": "Use the infinitive in the expression sin querer.",
        "conceptIds": [
          "querer-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué pasó cuando te invitaron a salir ayer. Escribe al menos dos oraciones y usa quise o no quise.",
        "accept": [
          "Quise ir al cine, pero ya no había boletos. Mejor nos fuimos a cenar.",
          "No quise salir tan tarde. Les dije que mejor nos viéramos el sábado."
        ],
        "rule": "Frame the desire or refusal as part of a particular occasion.",
        "conceptIds": [
          "querer-preterite"
        ]
      },
      {
        "prompt": "Cuenta cómo iba tu plan antes de que se llenara el café. Escribe al menos dos oraciones con quería o queríamos.",
        "accept": [
          "Queríamos una mesa junto a la ventana. Yo quería pedir un café de olla.",
          "Quería sentarme afuera. Mi amiga quería un lugar más tranquilo."
        ],
        "rule": "Use quería for the desire that was already there.",
        "conceptIds": [
          "querer-imperfect"
        ]
      },
      {
        "prompt": "Planeas qué ofrecer después de un viaje largo. Escribe al menos dos oraciones con el futuro de querer.",
        "accept": [
          "Después del viaje querré descansar. Ana querrá comer algo caliente.",
          "Seguro querrás una ducha cuando llegues. Los niños querrán una botana."
        ],
        "rule": "Predict what someone will want later.",
        "conceptIds": [
          "querer-future"
        ]
      },
      {
        "prompt": "Un amigo pregunta si te mudarías más lejos. Imagina qué querrías en ese caso y escribe al menos dos oraciones.",
        "accept": [
          "Si viviera más lejos, querría trabajar desde casa. No querría pasar dos horas en el tráfico.",
          "Querría vivir cerca del Metro. Así podría ver a mis amigos sin usar el coche."
        ],
        "rule": "Use querría for a desire under imagined conditions.",
        "conceptIds": [
          "querer-conditional"
        ]
      },
      {
        "prompt": "Le cuentas a alguien cómo intentaste ayudar en una comida y acabaste causando un problema. Escribe al menos dos oraciones y usa queriendo.",
        "accept": [
          "Queriendo ayudar, moví la olla caliente. Se me cayó la tapa.",
          "Por andar queriendo servir todo a la vez, tiré la salsa. Al final me puse a limpiar."
        ],
        "rule": "Use queriendo to show the intention behind what happened.",
        "conceptIds": [
          "querer-gerund"
        ]
      },
      {
        "prompt": "Un amigo te pregunta qué lugar llevas años soñando con visitar. Escribe al menos dos oraciones y usa he querido.",
        "accept": [
          "Siempre he querido ir a Oaxaca. Me encantaría conocer los mercados.",
          "Desde hace tiempo he querido visitar Mérida. Quiero probar la comida de allá."
        ],
        "rule": "Use he querido for a wish that reaches into the present.",
        "conceptIds": [
          "querer-participle"
        ]
      },
      {
        "prompt": "Tu amigo aún no sabe a qué hora saldrá del trabajo. Escribe al menos dos oraciones y usa cuando quieras para dejar abierta la hora.",
        "accept": [
          "Cuando quieras, nos vemos en el café. Yo puedo después de las seis.",
          "Nos vamos cuando quieras. Nada más mándame un mensaje antes."
        ],
        "rule": "Use cuando quieras to leave the timing open.",
        "conceptIds": [
          "querer-subjunctive"
        ]
      },
      {
        "prompt": "Entras a un café y haces un pedido con cortesía. Escribe al menos dos oraciones y usa quisiera.",
        "accept": [
          "Quisiera un café de olla, por favor. ¿Me trae también un pan dulce?",
          "Quisiera una mesa para dos. Si se puede, prefiero sentarme cerca de la ventana."
        ],
        "rule": "Use quisiera to make a polite request.",
        "conceptIds": [
          "querer-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo anda estresado porque tiene demasiados pendientes. Dale un consejo en al menos dos oraciones y usa no quieras.",
        "accept": [
          "No quieras hacerlo todo hoy. Empieza por lo más urgente.",
          "No quieras quedar bien con todos. Descansa un rato y luego seguimos."
        ],
        "rule": "Use no quieras + infinitive to advise against overdoing something.",
        "conceptIds": [
          "querer-commands"
        ]
      },
      {
        "prompt": "En una taquería, dile a un amigo qué te gusta pedir. Escribe al menos dos oraciones con gusta y gustan.",
        "accept": [
          "Me gusta pedir agua de jamaica. Me gustan mucho los tacos al pastor.",
          "Me gusta la salsa verde. Me gustan las quesadillas de flor de calabaza."
        ],
        "rule": "Choose gusta or gustan based on what you like.",
        "conceptIds": [
          "gustar"
        ]
      },
      {
        "prompt": "Recomiéndale a un amigo un café nuevo. Escribe al menos dos oraciones con va a gustar o puede gustar y el pronombre correspondiente.",
        "accept": [
          "Te va a gustar el patio. A Ana puede gustarle el café de olla.",
          "Va a gustarte la música. A tus papás les va a gustar el pan dulce."
        ],
        "rule": "Keep gustar in the infinitive and retain the person pronoun.",
        "conceptIds": [
          "gustar-infinitive"
        ]
      },
      {
        "prompt": "Acabas de regresar del cine y de cenar. Da tu opinión en al menos dos oraciones con gustó o gustaron.",
        "accept": [
          "Me gustó la película. También me gustaron los tacos.",
          "Nos gustó el cine. No nos gustaron las palomitas."
        ],
        "rule": "Use the preterite to give a verdict on a finished experience.",
        "conceptIds": [
          "gustar-preterite"
        ]
      },
      {
        "prompt": "Cuéntale a un amigo qué te gustaba de niño. Escribe al menos dos oraciones con gustaba o gustaban.",
        "accept": [
          "De niño me gustaba el pan dulce. También me gustaban los domingos en casa de mi abuela.",
          "Me gustaba ir al mercado. Me gustaban mucho los puestos de juguetes."
        ],
        "rule": "Use the imperfect to describe established past tastes.",
        "conceptIds": [
          "gustar-imperfect"
        ]
      },
      {
        "prompt": "Un amigo va a visitar tu barrio por primera vez. Escribe al menos dos oraciones con gustará o gustarán para predecir qué le va a gustar.",
        "accept": [
          "Te gustará el parque. También te gustarán los puestos de comida.",
          "Te gustará el café de la esquina. A tus hijos les gustarán los juegos del parque."
        ],
        "rule": "Use the future to predict a reaction, with singular or plural agreement.",
        "conceptIds": [
          "gustar-future"
        ]
      },
      {
        "prompt": "Tu grupo no sabe qué hacer el sábado. Propón una salida en al menos dos oraciones y usa me gustaría.",
        "accept": [
          "Me gustaría ir al cine. Después podríamos cenar en la Roma.",
          "Me gustaría caminar por Chapultepec. También me gustaría comprar un helado."
        ],
        "rule": "Use me gustaría to float a plan.",
        "conceptIds": [
          "gustar-conditional"
        ]
      },
      {
        "prompt": "Un amigo te pregunta qué tal va la película que estás viendo. Escribe al menos dos oraciones y usa gustando.",
        "accept": [
          "Me está gustando la película. Quiero saber cómo acaba.",
          "No me está gustando mucho la historia. La música sí me está gustando."
        ],
        "rule": "Use estar + gustando for a reaction still in progress.",
        "conceptIds": [
          "gustar-gerund"
        ]
      },
      {
        "prompt": "Un amigo te pregunta qué te ha parecido tu curso hasta ahora. Escribe al menos dos oraciones con gustado y haber.",
        "accept": [
          "Me ha gustado practicar con mis compañeros. También me han gustado las conversaciones en clase.",
          "Me ha gustado el ritmo del curso. No me han gustado tanto los ejercicios largos."
        ],
        "rule": "Use ha or han + gustado to look back up to now.",
        "conceptIds": [
          "gustar-participle"
        ]
      },
      {
        "prompt": "Preparaste comida para una visita. Escribe al menos dos oraciones con espero que y el subjuntivo de gustar.",
        "accept": [
          "Espero que te guste el café. También espero que te gusten las conchas.",
          "Espero que les gusten los tacos. También espero que les guste la salsa."
        ],
        "rule": "After espero que, use guste for one thing and gusten for plural things.",
        "conceptIds": [
          "gustar-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo te propone una película de terror, pero no te gusta el género. Escribe al menos dos oraciones y usa si me gustara.",
        "accept": [
          "Si me gustara el terror, iría contigo. Mejor nos vemos después para cenar.",
          "Si me gustara ese género, compraría el boleto. ¿Qué tal si vemos una comedia?"
        ],
        "rule": "Use si me gustara to imagine having a different taste.",
        "conceptIds": [
          "gustar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Un amigo conoce el menú mejor que tú. Pídele una recomendación y dile qué pedirás en al menos dos oraciones con lo que.",
        "accept": [
          "Dime lo que recomiendas. Voy a pedir lo que te gusta a ti.",
          "Quiero lo que te gusta. Dime lo que más te gusta de aquí."
        ],
        "rule": "Use lo que for an unspecified thing or for the content of a recommendation.",
        "conceptIds": [
          "lo-que"
        ]
      },
      {
        "prompt": "Tu amigo está eligiendo entre dos cafés. Señala cuál prefieres con el que y escribe al menos dos oraciones.",
        "accept": [
          "Prefiero el que está en la esquina. Tiene buenas conchas.",
          "Vamos al que tiene terraza. Ahí podemos platicar con calma."
        ],
        "rule": "Omit café when it is understood, keep el, and use the que clause to identify which one.",
        "conceptIds": [
          "el-que"
        ]
      },
      {
        "prompt": "Tú y una amiga comparan dos funciones del cine. Elige una con la que y escribe al menos dos oraciones.",
        "accept": [
          "Prefiero la que empieza a las cinco. Así podemos cenar después.",
          "Vamos a la que tiene subtítulos. Me gusta escuchar las voces originales."
        ],
        "rule": "Omit función when it is understood, keep la, and use the que clause to identify which one.",
        "conceptIds": [
          "la-que"
        ]
      }
    ]
  },
  "4": {
    "dialogue": "¿Qué buscas? Un lugar para comer. ¿Dónde hay uno bueno? En la otra cuadra. ¿Cuánto cuesta más o menos? Y ¿por qué hay tanta gente?",
    "dialogueEn": "What are you looking for? A place to eat. Where is a good one? On the next block. About how much does it cost? And why are there so many people?",
    "grammarRule": "Question words carry an accent: qué, quién, dónde, cuándo, cómo, cuánto, por qué. The same forms without that job often lose the accent.",
    "focusNotes": [
      "¿Qué quieres? Dijo que viene.",
      "¿Cómo estás? Camino como siempre.",
      "¿Por qué? Porque sí."
    ],
    "pairs": [
      {
        "es": "¿Qué quieres tomar?",
        "en": "What do you want to drink?",
        "rule": "Qué asks what.",
        "conceptIds": [
          "que-interrogative"
        ]
      },
      {
        "es": "¿Quién habla?",
        "en": "Who’s speaking?",
        "rule": "Quién asks who.",
        "conceptIds": [
          "quien"
        ]
      },
      {
        "es": "¿Dónde está el baño?",
        "en": "Where is the bathroom?",
        "rule": "Dónde asks where.",
        "conceptIds": [
          "donde"
        ]
      },
      {
        "es": "¿Cuándo llegas?",
        "en": "When do you arrive?",
        "rule": "Cuándo asks when.",
        "conceptIds": [
          "cuando"
        ]
      },
      {
        "es": "¿Cómo estás?",
        "en": "How are you?",
        "rule": "Cómo asks how.",
        "conceptIds": [
          "como-interrogative"
        ]
      },
      {
        "es": "¿Cuánto cuesta?",
        "en": "How much does it cost?",
        "rule": "Cuánto asks how much.",
        "conceptIds": [
          "cuanto"
        ]
      },
      {
        "es": "¿Por qué llegaste tarde?",
        "en": "Why did you arrive late?",
        "rule": "Por qué asks why.",
        "conceptIds": [
          "por-que"
        ]
      },
      {
        "es": "¿De dónde eres?",
        "en": "Where are you from?",
        "rule": "De dónde asks origin.",
        "conceptIds": [
          "donde"
        ]
      },
      {
        "es": "¿Por dónde queda el baño?",
        "en": "Which way is the bathroom?",
        "rule": "Por dónde asks which way.",
        "conceptIds": [
          "por-donde"
        ]
      },
      {
        "es": "¿Cómo que no vas?",
        "en": "What do you mean you’re not going?",
        "rule": "Cómo que reacts with surprise: what do you mean.",
        "conceptIds": [
          "como-que"
        ]
      }
    ],
    "grammar": [
      {
        "es": "¿Qué hora es?",
        "en": "What time is it?",
        "rule": "Qué in a question.",
        "conceptIds": [
          "que-interrogative"
        ]
      },
      {
        "es": "¿Con quién vas?",
        "en": "Who are you going with?",
        "rule": "Quién after a preposition.",
        "conceptIds": [
          "quien"
        ]
      },
      {
        "es": "¿Cuántos tacos quieres?",
        "en": "How many tacos do you want?",
        "rule": "Cuántos agrees.",
        "conceptIds": [
          "cuanto"
        ]
      },
      {
        "es": "No sé por qué cerraron.",
        "en": "I don’t know why they closed.",
        "rule": "Por qué stays two words.",
        "conceptIds": [
          "por-que"
        ]
      },
      {
        "es": "¿Por dónde vamos?",
        "en": "Which way are we going?",
        "rule": "Por dónde.",
        "conceptIds": [
          "por-donde"
        ]
      },
      {
        "es": "¿Cómo que no hay lugar?",
        "en": "What do you mean there’s no room?",
        "rule": "Cómo que.",
        "conceptIds": [
          "como-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en una tienda de ropa y ves muchas opciones. Pregunta al vendedor qué colores tienen y qué talla te recomiendan. Escribe al menos dos oraciones usando qué.",
        "accept": [
          "¿Qué colores tienen disponibles? Necesito saber qué talla me recomiendan para este modelo.",
          "Me gustaría saber qué colores tienen en este diseño. ¿Podrían decirme qué talla sería la mejor para mí?"
        ],
        "rule": "Qué takes an accent in questions. Que without an accent joins clauses.",
        "conceptIds": [
          "que-interrogative"
        ]
      },
      {
        "prompt": "Recibes una llamada inesperada y no reconoces la voz. Pregunta quién está llamando y con quién desea hablar. Escribe al menos dos oraciones usando quién.",
        "accept": [
          "¿Quién habla? Me gustaría saber con quién desea hablar.",
          "Perdón, ¿quién es? Necesito saber con quién quiere comunicarse."
        ],
        "rule": "Quién asks about a person. Quiénes is the plural.",
        "conceptIds": [
          "quien"
        ]
      },
      {
        "prompt": "Estás en un centro comercial y necesitas encontrar el baño. Pregunta dónde está y de dónde puedes ver el mapa del lugar. Escribe al menos dos oraciones usando dónde.",
        "accept": [
          "¿Dónde está el baño más cercano? También, ¿dónde puedo ver el mapa del centro comercial?",
          "Por favor, ¿me podría decir dónde están los baños? Necesito saber dónde puedo encontrar un mapa del lugar."
        ],
        "rule": "Dónde asks for a place. Adónde asks where someone is going. De dónde asks origin.",
        "conceptIds": [
          "donde"
        ]
      },
      {
        "prompt": "Estás planeando unas vacaciones y necesitas saber cuándo es el mejor momento para viajar. Pregunta cuándo es la temporada alta y cuándo hay menos turistas. Escribe al menos dos oraciones usando cuándo.",
        "accept": [
          "¿Cuándo es la temporada alta para visitar este lugar? Me gustaría saber cuándo hay menos turistas.",
          "Por favor, ¿me podrían decir cuándo es el mejor momento para viajar? Necesito saber cuándo hay menos gente."
        ],
        "rule": "Cuándo with an accent asks a question. Cuando without an accent means when in a clause.",
        "conceptIds": [
          "cuando"
        ]
      },
      {
        "prompt": "Estás en una clase de cocina y no entiendes un paso. Pregunta cómo se hace y cómo se usa un ingrediente específico. Escribe al menos dos oraciones usando cómo.",
        "accept": [
          "¿Cómo se hace este paso? También, ¿cómo se usa este ingrediente en la receta?",
          "Perdón, ¿me podría explicar cómo se realiza esta parte? Necesito saber cómo se incorpora este ingrediente."
        ],
        "rule": "Cómo with an accent asks how. Como without an accent means like or as, or since.",
        "conceptIds": [
          "como-interrogative"
        ]
      },
      {
        "prompt": "Vas a comprar fruta en el mercado y quieres saber el precio. Pregunta cuánto cuesta el kilo de manzanas y cuántos kilos puedes llevar con tu presupuesto. Escribe al menos dos oraciones usando cuánto.",
        "accept": [
          "¿Cuánto cuesta el kilo de manzanas? Me gustaría saber cuántos kilos puedo llevar con mi presupuesto.",
          "Por favor, ¿me podría decir cuánto vale el kilo de manzanas? Necesito calcular cuántos kilos puedo comprar."
        ],
        "rule": "Cuánto changes with gender and number: cuánta agua, cuántos tacos.",
        "conceptIds": [
          "cuanto"
        ]
      },
      {
        "prompt": "Tu amigo no asistió a tu fiesta y quieres saber la razón. Pregunta por qué no vino y expresa que te sorprendió. Escribe al menos dos oraciones usando por qué.",
        "accept": [
          "¿Por qué no viniste a la fiesta? Me sorprendió mucho que no estuvieras.",
          "Oye, ¿puedo saber por qué no asististe a mi fiesta? No entiendo por qué no viniste."
        ],
        "rule": "Por qué is two words in a question. Porque is because. El porqué is the reason.",
        "conceptIds": [
          "por-que"
        ]
      },
      {
        "prompt": "Estás perdido en un centro comercial. Pregunta por dónde queda un lugar. Escribe al menos dos oraciones usando por dónde.",
        "accept": [
          "¿Por dónde queda el baño? ¿Por dónde está la salida?",
          "¿Por dónde vamos al estacionamiento? ¿Por dónde queda el elevador?"
        ],
        "rule": "Por dónde.",
        "conceptIds": [
          "por-donde"
        ]
      },
      {
        "prompt": "Un amigo cancela a última hora. Reacciona usando cómo que. Escribe al menos dos oraciones.",
        "accept": [
          "¿Cómo que no vas? ¿Cómo que no hay lugar?",
          "¿Cómo que ya cerraron? ¿Cómo que no puedes?"
        ],
        "rule": "Cómo que.",
        "conceptIds": [
          "como-que"
        ]
      }
    ]
  }
}
