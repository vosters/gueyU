import type { OverviewWord } from "./lesson-types"

export const LESSON_OVERVIEWS: Record<number, OverviewWord[]> = {
  "1": [
    {
      "conceptId": "ser",
      "word": "ser",
      "meaning": "To be, for identity, origin, time, and lasting traits.",
      "note": "Soy de la Ciudad de México names origin. Es lunes names the day. Está cansado is a state, so that one is estar. La junta es a las diez uses ser for clock time. In Mexico a work meeting is usually la junta; la reunión also works, and la cita is an appointment or a date.",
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
      ],
      "related": [
        {
          "conceptId": "ser-infinitive",
          "form": "ser",
          "meaning": "To be, as an infinitive.",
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
          "conceptId": "ser-preterite",
          "form": "fui / fue / fuimos",
          "meaning": "Was, for a completed identity or event.",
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
          "conceptId": "ser-imperfect",
          "form": "era / eras / éramos",
          "meaning": "Was, for a background identity or scene.",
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
          "conceptId": "ser-future",
          "form": "seré / será / seremos",
          "meaning": "Will be.",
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
          "conceptId": "ser-conditional",
          "form": "sería / seríamos",
          "meaning": "Would be.",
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
          "conceptId": "ser-gerund",
          "form": "siendo",
          "meaning": "Being.",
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
          "conceptId": "ser-participle",
          "form": "sido",
          "meaning": "Been, with haber.",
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
          "conceptId": "ser-subjunctive",
          "form": "sea / seas / seamos",
          "meaning": "Be, after a subjunctive trigger.",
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
          "conceptId": "ser-imperfect-subjunctive",
          "form": "fuera / fuéramos",
          "meaning": "Were, in a hypothetical.",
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
          "conceptId": "ser-commands",
          "form": "sé / no seas",
          "meaning": "Be. Don’t be.",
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
        }
      ]
    },
    {
      "conceptId": "estar",
      "word": "estar",
      "meaning": "To be, for location, current state, and ongoing actions.",
      "note": "Estoy en la Roma names location. Estoy cansado names a current state. Soy cansado would sound like a lasting trait.",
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
      ],
      "related": [
        {
          "conceptId": "estar-infinitive",
          "form": "estar",
          "meaning": "To be, as an infinitive.",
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
          "conceptId": "estar-preterite",
          "form": "estuve / estuvo / estuvimos",
          "meaning": "Was, for a finished stay or state.",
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
          "conceptId": "estar-imperfect",
          "form": "estaba / estábamos",
          "meaning": "Was, for a background location or state.",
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
          "conceptId": "estar-future",
          "form": "estaré / estará",
          "meaning": "Will be.",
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
          "conceptId": "estar-conditional",
          "form": "estaría",
          "meaning": "Would be.",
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
          "conceptId": "estar-gerund",
          "form": "estando",
          "meaning": "Being, for estar.",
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
          "conceptId": "estar-participle",
          "form": "estado",
          "meaning": "Been, with haber.",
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
          "conceptId": "estar-subjunctive",
          "form": "esté / estés",
          "meaning": "Be, after a subjunctive trigger.",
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
          "conceptId": "estar-imperfect-subjunctive",
          "form": "estuviera / estuviéramos",
          "meaning": "Were, in a hypothetical.",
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
          "conceptId": "estar-commands",
          "form": "está / no estés",
          "meaning": "Be. Don’t be.",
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
        }
      ]
    },
    {
      "conceptId": "hay",
      "word": "hay",
      "meaning": "There is / there are.",
      "note": "Hay is the present form for there is or there are. It does not change for plural: hay un café, hay dos cafés. Había is the past. Haya is the subjunctive.",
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
        },
        {
          "es": "Tal vez haya lugar.",
          "en": "Maybe there’s space."
        },
        {
          "es": "Quiero que haya espacio.",
          "en": "I want there to be space."
        }
      ],
      "related": [
        {
          "conceptId": "hay-infinitive",
          "form": "haber",
          "meaning": "To have, or there to be, as an infinitive.",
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
          "conceptId": "hay-preterite",
          "form": "hubo",
          "meaning": "There was, for a finished event.",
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
          "conceptId": "hay-imperfect",
          "form": "había",
          "meaning": "There was, as background.",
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
          "conceptId": "hay-future",
          "form": "habrá",
          "meaning": "There will be.",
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
          "conceptId": "hay-conditional",
          "form": "habría",
          "meaning": "There would be.",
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
          "conceptId": "hay-gerund",
          "form": "habiendo",
          "meaning": "There being.",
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
          "conceptId": "hay-participle",
          "form": "ha habido",
          "meaning": "There has been.",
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
          "conceptId": "hay-imperfect-subjunctive",
          "form": "hubiera",
          "meaning": "There were, in a hypothetical.",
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
          "conceptId": "haya",
          "form": "haya",
          "meaning": "There be. Subjunctive of hay.",
          "note": "Haya replaces hay after tal vez, quiero que, and other subjunctive triggers.",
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
        }
      ]
    },
    {
      "conceptId": "por-aqui",
      "word": "por aquí",
      "meaning": "Around here.",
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
      "conceptId": "al-estar",
      "word": "al estar",
      "meaning": "Upon being. When you are.",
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
      "conceptId": "no-esta",
      "word": "no está",
      "meaning": "He isn’t around. It isn’t here.",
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
      "conceptId": "ya-esta",
      "word": "ya está",
      "meaning": "It’s done. It’s okay.",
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
      "conceptId": "donde-estar",
      "word": "dónde estar",
      "meaning": "A place to be.",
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
      "conceptId": "nunca-esta-de-mas",
      "word": "Nunca está de más",
      "meaning": "It couldn’t hurt.",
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
    }
  ],
  "2": [
    {
      "conceptId": "tener",
      "word": "tener",
      "meaning": "To have.",
      "note": "Tengo hambre and tengo frío use tener for states English often puts with be. Tener que is obligation.",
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
      ],
      "related": [
        {
          "conceptId": "tener-infinitive",
          "form": "tener",
          "meaning": "To have, as an infinitive.",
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
          "conceptId": "tener-preterite",
          "form": "tuve / tuvo / tuvimos",
          "meaning": "Had, for a finished occasion.",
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
          "conceptId": "tener-imperfect",
          "form": "tenía / tenías / teníamos",
          "meaning": "Had, as background.",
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
          "conceptId": "tener-future",
          "form": "tendré / tendrá",
          "meaning": "Will have.",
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
          "conceptId": "tener-conditional",
          "form": "tendría",
          "meaning": "Would have.",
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
          "conceptId": "tener-gerund",
          "form": "teniendo",
          "meaning": "Having.",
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
          "conceptId": "tener-participle",
          "form": "tenido",
          "meaning": "Had, with haber.",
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
          "conceptId": "tener-subjunctive",
          "form": "tenga / tengas",
          "meaning": "Have, after a subjunctive trigger.",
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
          "conceptId": "tener-imperfect-subjunctive",
          "form": "tuviera / tuviéramos",
          "meaning": "Had, in a hypothetical.",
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
          "conceptId": "tener-commands",
          "form": "ten / no tengas",
          "meaning": "Have. Don’t have.",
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
        }
      ]
    },
    {
      "conceptId": "ir",
      "word": "ir",
      "meaning": "To go.",
      "note": "Voy a + infinitive is the everyday future. Ir a also names a destination: Voy a la oficina.",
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
      ],
      "related": [
        {
          "conceptId": "ir-preterite",
          "form": "fui / fuiste / fuimos",
          "meaning": "Went.",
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
          "conceptId": "ir-infinitive",
          "form": "ir",
          "meaning": "To go, as an infinitive.",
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
          "conceptId": "ir-imperfect",
          "form": "iba / íbamos",
          "meaning": "Was going.",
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
          "conceptId": "ir-future",
          "form": "iré / irá",
          "meaning": "Will go.",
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
          "conceptId": "ir-conditional",
          "form": "iría",
          "meaning": "Would go.",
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
          "conceptId": "ir-gerund",
          "form": "yendo",
          "meaning": "Going.",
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
          "conceptId": "ir-participle",
          "form": "ido",
          "meaning": "Gone.",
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
          "conceptId": "ir-subjunctive",
          "form": "vaya / vayas / vayan",
          "meaning": "Go, after a subjunctive trigger.",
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
          "conceptId": "ir-imperfect-subjunctive",
          "form": "fuera / fuéramos",
          "meaning": "Went, in a hypothetical.",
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
          "conceptId": "ir-commands",
          "form": "ve / vete / no vayas",
          "meaning": "Go. Don’t go.",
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
        }
      ]
    },
    {
      "conceptId": "ir-por",
      "word": "ir por",
      "meaning": "To go pick up. To go get.",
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
      "conceptId": "hay-que",
      "word": "hay que",
      "meaning": "You have to. There is a need to.",
      "examples": [
        {
          "es": "Hay que ir al banco.",
          "en": "You have to go to the bank."
        },
        {
          "es": "Hay que tener las llaves.",
          "en": "You have to have the keys."
        }
      ],
      "note": "Hay que is the everyday form. Haber que is the infinitive wording of the same obligation."
    }
  ],
  "3": [
    {
      "conceptId": "hacer",
      "word": "hacer",
      "meaning": "To do or make.",
      "decision": "Use hago, haces, or hace for what someone does, makes, or has on their schedule.",
      "note": "Impersonal hace also describes weather or tells how long something has been true.",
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
      ],
      "related": [
        {
          "conceptId": "hacer-infinitive",
          "form": "hacer · infinitive",
          "meaning": "To do or make.",
          "note": "Stack the verbs: after quiero or hay que, leave hacer unchanged.",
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
          "conceptId": "hacer-preterite",
          "form": "hice / hizo · preterite",
          "meaning": "Did or made.",
          "note": "Report what happened on a finished occasion. Remember hice for yo and hizo for él, ella, or usted.",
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
          "conceptId": "hacer-imperfect",
          "form": "hacía / hacíamos · imperfect",
          "meaning": "Used to do; was doing.",
          "note": "Set the scene or describe what used to happen, rather than reporting a finished event.",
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
          "conceptId": "hacer-future",
          "form": "haré / hará · future",
          "meaning": "Will do or make.",
          "note": "Look ahead with har-, not hacer-, before the future ending.",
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
          "conceptId": "hacer-conditional",
          "form": "haría · conditional",
          "meaning": "Would do or make.",
          "note": "Use the same har- stem for what you would do under a condition or what you would do in someone’s place.",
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
          "conceptId": "hacer-gerund",
          "form": "haciendo · gerund",
          "meaning": "Doing or making.",
          "note": "Use estar + haciendo to show the activity in progress.",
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
          "conceptId": "hacer-participle",
          "form": "hecho · past participle",
          "meaning": "Done or made.",
          "note": "After forms of haber such as he or ha, use hecho, not hacido.",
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
          "conceptId": "hacer-subjunctive",
          "form": "haga / hagas · present subjunctive",
          "meaning": "Do or make, in a wish or a pending situation.",
          "note": "Compare quiero hacer, where I do it, with quiero que hagas, where I want you to do it.",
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
          "conceptId": "hacer-imperfect-subjunctive",
          "form": "hiciera · imperfect subjunctive",
          "meaning": "Did or made, in an imagined condition.",
          "note": "Put hiciera in the si clause; put the would-form in the result.",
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
          "conceptId": "hacer-commands",
          "form": "haz / no hagas · tú commands",
          "meaning": "Do / make; don’t do / make.",
          "note": "Tell one person what to do with haz and what not to do with no hagas.",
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
        }
      ]
    },
    {
      "conceptId": "poder",
      "word": "poder",
      "meaning": "Can; to be able to.",
      "decision": "Use puedo or puedes + an infinitive for ability, permission, or a request.",
      "note": "Use se puede when it’s about what people in general are allowed or able to do.",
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
      ],
      "related": [
        {
          "conceptId": "poder-infinitive",
          "form": "poder · infinitive",
          "meaning": "To be able to.",
          "note": "In a chain like quiero poder ir, only quiero is conjugated.",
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
          "conceptId": "poder-preterite",
          "form": "pude / pudiste / pudo · preterite",
          "meaning": "What was or wasn’t possible on a specific occasion.",
          "note": "Pude, pudiste, and pudo describe what was or wasn’t possible on a specific occasion. In a story about an attempt, they often mean managed to or couldn’t.",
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
          "conceptId": "poder-imperfect",
          "form": "podía / podíamos · imperfect",
          "meaning": "Could; was able to.",
          "note": "Describe the ability or obstacle at the time. No podía entrar sets the scene; no pude entrar reports the outcome.",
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
          "conceptId": "poder-future",
          "form": "podré / podrás / podrá · future",
          "meaning": "Will be able to.",
          "note": "Use podr- when you’re talking about what will be possible later.",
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
          "conceptId": "poder-conditional",
          "form": "podría / podrías · conditional",
          "meaning": "Could; would be able to.",
          "note": "Use podría to float an option or ¿podrías…? to make a softer request than ¿puedes…?",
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
          "conceptId": "poder-gerund",
          "form": "pudiendo · gerund",
          "meaning": "Being able to.",
          "note": "Notice the u in pudiendo. In everyday speech, aun pudiendo is a useful way to say ‘even though someone could.’",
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
          "conceptId": "poder-participle",
          "form": "podido · past participle",
          "meaning": "Been able to.",
          "note": "Use he podido or no he podido to say what you’ve managed or haven’t managed to do up to now.",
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
          "conceptId": "poder-subjunctive",
          "form": "pueda / puedas · present subjunctive",
          "meaning": "Be able to, in a hope or pending situation.",
          "note": "Espero que calls for the subjunctive. No only negates the action: Cuando puedas venir, and Cuando no puedas venir.",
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
              "es": "Si llega el día en que no puedas venir, avísame.",
              "en": "If there comes a day when you can’t come, let me know."
            },
            {
              "es": "Que no puedas venir no es un problema.",
              "en": "It’s not a problem that you can’t come."
            }
          ]
        },
        {
          "conceptId": "poder-imperfect-subjunctive",
          "form": "pudiera / pudieras · imperfect subjunctive",
          "meaning": "Could, in an imagined condition.",
          "note": "Use si pudiera for ‘if I could,’ not si podría.",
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
          "conceptId": "poder-negative-command",
          "form": "poder · commands",
          "meaning": "No everyday command pair.",
          "note": "Poder doesn’t normally have a useful command in everyday Spanish. To prohibit an action, use the command of the action verb: No entres. To state a rule, say Aquí no se puede entrar.",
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
        }
      ]
    },
    {
      "conceptId": "querer",
      "word": "querer",
      "meaning": "To want.",
      "decision": "Use quiero + a thing you want or + an action you want to do yourself.",
      "note": "With people, querer can also mean ‘to love’ or ‘to care about.’ Querer says what you want; gustar says what you like.",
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
      ],
      "related": [
        {
          "conceptId": "querer-infinitive",
          "form": "querer · infinitive",
          "meaning": "To want.",
          "note": "Keep querer in the infinitive when you’re talking about wanting something as an idea. In sin querer, it means ‘without meaning to.’",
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
          "conceptId": "querer-preterite",
          "form": "quise / quiso · preterite",
          "meaning": "Wanted, on a particular occasion.",
          "note": "Frame the desire as part of what happened on that occasion. No quise can imply a refusal; quise does not automatically mean ‘I tried.’",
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
          "conceptId": "querer-imperfect",
          "form": "quería / queríamos · imperfect",
          "meaning": "Wanted, as background.",
          "note": "Use quería for the desire you already had as the story unfolds, rather than presenting it as a decision.",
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
          "conceptId": "querer-future",
          "form": "querré / querrás / querrá · future",
          "meaning": "Will want.",
          "note": "Use querr- to predict what someone will want later, rather than asking what they want right now.",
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
          "conceptId": "querer-conditional",
          "form": "querría · conditional",
          "meaning": "Would want.",
          "note": "Use querr- here too, but for a desire that depends on a condition. For an everyday café order, quisiera or me gustaría usually sounds more natural.",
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
          "conceptId": "querer-gerund",
          "form": "queriendo · gerund",
          "meaning": "Wanting; intending.",
          "note": "Use queriendo to show the intention behind an action, even when it doesn’t turn out as planned.",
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
          "conceptId": "querer-participle",
          "form": "querido · past participle",
          "meaning": "Wanted.",
          "note": "Use he querido for a wish that reaches into the present. Siempre and desde hace tiempo are useful time cues.",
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
          "conceptId": "querer-subjunctive",
          "form": "quiera / quieras · present subjunctive",
          "meaning": "Want, in a hope or open choice.",
          "note": "Cuando quieras leaves the time up to the other person. Espero que quiera expresses hope about what someone else wants.",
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
          "conceptId": "querer-imperfect-subjunctive",
          "form": "quisiera · imperfect subjunctive",
          "meaning": "Would like; wanted in an imagined condition.",
          "note": "Use quisiera by itself for a polite request, or si quisiera for ‘if I wanted.’",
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
          "conceptId": "querer-commands",
          "form": "quiere / no quieras · tú commands",
          "meaning": "Love; don’t try to.",
          "note": "The affirmative quiere is uncommon as a command and sounds most natural when it means ‘love.’ In advice, no quieras + infinitive can mean ‘don’t try to.’",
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
        }
      ]
    },
    {
      "conceptId": "gustar",
      "word": "gustar",
      "meaning": "To like; literally, to be pleasing.",
      "decision": "Pick the person with me, te, le, nos, or les. Then match gusta or gustan to what they like.",
      "note": "Use gusta with one thing or an activity and gustan with plural things. A mí or a ella adds emphasis or clarity; it doesn’t replace me or le.",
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
      ],
      "related": [
        {
          "conceptId": "gustar-infinitive",
          "form": "gustar · infinitive",
          "meaning": "To like, after another verb.",
          "note": "With a verb like puede or va a, leave gustar in the infinitive and keep the pronoun for the person who likes it.",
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
          "conceptId": "gustar-preterite",
          "form": "gustó / gustaron · preterite",
          "meaning": "Liked, as a reaction to an experience.",
          "note": "Give your verdict after a specific experience. Use gustaron if what you liked was plural.",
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
          "conceptId": "gustar-imperfect",
          "form": "gustaba / gustaban · imperfect",
          "meaning": "Liked; used to like.",
          "note": "Describe a taste that was already true back then, not a verdict on one experience.",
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
          "conceptId": "gustar-future",
          "form": "gustará / gustarán · future",
          "meaning": "Will like.",
          "note": "Predict someone’s reaction. One thing takes gustará; plural things take gustarán.",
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
          "conceptId": "gustar-conditional",
          "form": "gustaría · conditional",
          "meaning": "Would like.",
          "note": "Use me gustaría to request something or float an idea, not to state a taste you already have.",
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
          "conceptId": "gustar-gerund",
          "form": "gustando · gerund",
          "meaning": "Liking, as it develops or continues.",
          "note": "Use estar + gustando for a reaction in progress or seguir + gustando for a taste that continues.",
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
          "conceptId": "gustar-participle",
          "form": "gustado · past participle",
          "meaning": "Liked, looking back up to now.",
          "note": "Gustado stays the same after haber. With plural things, change ha to han.",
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
          "conceptId": "gustar-subjunctive",
          "form": "guste / gusten · present subjunctive",
          "meaning": "Like, in a hope or an open choice.",
          "note": "After espero que, choose guste or gusten by what you hope the person will like.",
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
          "conceptId": "gustar-imperfect-subjunctive",
          "form": "gustara · imperfect subjunctive",
          "meaning": "Liked, in an imagined condition.",
          "note": "Use si + gustara for an imagined taste, then use a would-form for the result.",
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
        }
      ]
    },
    {
      "conceptId": "lo-que",
      "word": "lo que",
      "meaning": "What; the thing that.",
      "decision": "Use lo que for what or the thing that, without a gendered noun. Use el que or la que when the noun is understood.",
      "note": "Lo que doesn’t change for gender, even when the content is known: Eso es lo que te dije. With el que and la que, match the gender of the noun you’re leaving out.",
      "examples": [
        {
          "es": "Quiero lo que te gusta a ti.",
          "en": "I want what you like."
        },
        {
          "es": "Dime lo que pasó.",
          "en": "Tell me what happened."
        }
      ],
      "related": [
        {
          "conceptId": "el-que",
          "form": "el que · the one that",
          "meaning": "The one that; the one who.",
          "note": "El que está en la esquina means el cine que está en la esquina. The full phrase identifies which one.",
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
          "conceptId": "la-que",
          "form": "la que · the one that",
          "meaning": "The one that; the one who.",
          "note": "La que llegó primero means la amiga que llegó primero. The full phrase identifies which one.",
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
    }
  ],
  "4": [
    {
      "conceptId": "que-interrogative",
      "word": "qué",
      "meaning": "What.",
      "note": "Qué takes an accent in questions. Que without an accent joins clauses.",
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
      "conceptId": "quien",
      "word": "quién",
      "meaning": "Who.",
      "note": "Quién asks about a person. Quiénes is the plural.",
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
      "conceptId": "donde",
      "word": "dónde",
      "meaning": "Where.",
      "note": "Dónde asks for a place. Adónde asks where someone is going. De dónde asks origin.",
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
      "conceptId": "cuando",
      "word": "cuándo",
      "meaning": "When.",
      "note": "Cuándo with an accent asks a question. Cuando without an accent means when in a clause.",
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
      "conceptId": "como-interrogative",
      "word": "cómo",
      "meaning": "How.",
      "note": "Cómo with an accent asks how. Como without an accent means like or as, or since.",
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
      "conceptId": "cuanto",
      "word": "cuánto",
      "meaning": "How much / how many.",
      "note": "Cuánto changes with gender and number: cuánta agua, cuántos tacos.",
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
      "conceptId": "por-que",
      "word": "por qué",
      "meaning": "Why.",
      "note": "Por qué is two words in a question. Porque is because. El porqué is the reason.",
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
      "conceptId": "por-donde",
      "word": "por dónde",
      "meaning": "Which way. How far.",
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
      "conceptId": "como-que",
      "word": "cómo que",
      "meaning": "What do you mean. How is it that.",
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
    }
  ],
  "5": [
    {
      "conceptId": "hola",
      "word": "hola",
      "meaning": "Hi.",
      "decision": "Start with hola when you see someone.",
      "note": "Hola works at any time of day.",
      "examples": [
        {
          "es": "Hola, ¿cómo estás?",
          "en": "Hi, how are you?"
        },
        {
          "es": "Hola, buenos días.",
          "en": "Hi, good morning."
        },
        {
          "es": "Hola, buen día.",
          "en": "Hi, good morning."
        }
      ],
      "related": []
    },
    {
      "conceptId": "buenos-dias",
      "word": "buenos días",
      "meaning": "Good morning.",
      "decision": "Before noon, say buenos días; after noon, say buenas tardes.",
      "note": "Buenos días until about noon.",
      "examples": [
        {
          "es": "Buenos días, señora.",
          "en": "Good morning, ma’am."
        },
        {
          "es": "Hola, buenos días.",
          "en": "Hi, good morning."
        },
        {
          "es": "Buenos días, ¿cómo está?",
          "en": "Good morning, how are you?"
        }
      ],
      "related": [
        {
          "conceptId": "buenas-tardes",
          "form": "buenas tardes",
          "meaning": "Good afternoon.",
          "note": "Use buenas tardes from about noon until evening.",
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
        }
      ]
    },
    {
      "conceptId": "perdon",
      "word": "perdón",
      "meaning": "Sorry.",
      "decision": "Say perdón for a small mistake or to open a question politely.",
      "note": "Disculpe is more careful with a stranger.",
      "examples": [
        {
          "es": "Perdón por llegar tarde.",
          "en": "Sorry for arriving late."
        },
        {
          "es": "Perdón, ¿dónde está el banco?",
          "en": "Excuse me, where’s the bank?"
        },
        {
          "es": "Perdón, no te vi.",
          "en": "Sorry, I didn’t see you."
        }
      ],
      "related": []
    },
    {
      "conceptId": "por-favor",
      "word": "por favor",
      "meaning": "Please.",
      "decision": "Put por favor at the end of a request to make it polite.",
      "note": "You can use it when ordering or asking for help.",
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
      ],
      "related": []
    },
    {
      "conceptId": "claro",
      "word": "claro",
      "meaning": "Sure. Of course.",
      "decision": "Use claro as a quick yes, or claro que sí for a warmer yes.",
      "note": "Claro is not only the adjective clear.",
      "examples": [
        {
          "es": "Claro.",
          "en": "Sure."
        },
        {
          "es": "Claro que sí.",
          "en": "Of course."
        }
      ],
      "related": []
    },
    {
      "conceptId": "genial",
      "word": "genial",
      "meaning": "Great. Awesome.",
      "decision": "React to good news with ¡Qué genial!",
      "note": "Genial also works on its own.",
      "examples": [
        {
          "es": "¡Qué genial!",
          "en": "That’s awesome!"
        },
        {
          "es": "¡Genial! Nos vemos el viernes.",
          "en": "Great! See you Friday."
        }
      ],
      "related": []
    },
    {
      "conceptId": "seguro",
      "word": "seguro",
      "meaning": "Sure, or safe.",
      "decision": "Think estar for being sure and ser for being safe.",
      "note": "Use seguro or segura to match who or what you’re describing.",
      "examples": [
        {
          "es": "Estoy seguro de que sí.",
          "en": "I’m sure the answer is yes."
        },
        {
          "es": "El parque es seguro.",
          "en": "The park is safe."
        },
        {
          "es": "Estoy segura de que sí.",
          "en": "I’m sure the answer is yes."
        }
      ],
      "related": []
    },
    {
      "conceptId": "suerte",
      "word": "suerte",
      "meaning": "Luck.",
      "decision": "Say ¡Suerte! on its own to wish someone good luck.",
      "note": "Buena suerte also works.",
      "examples": [
        {
          "es": "¡Suerte hoy!",
          "en": "Good luck today!"
        },
        {
          "es": "Suerte.",
          "en": "Good luck."
        },
        {
          "es": "Tengo mucha suerte.",
          "en": "I’m very lucky."
        }
      ],
      "related": []
    },
    {
      "conceptId": "adios",
      "word": "adiós",
      "meaning": "Goodbye.",
      "decision": "Say adiós for goodbye or nos vemos for a casual see you.",
      "note": "You can say both together.",
      "examples": [
        {
          "es": "Adiós, nos vemos.",
          "en": "Bye, see you."
        },
        {
          "es": "Adiós.",
          "en": "Goodbye."
        },
        {
          "es": "Adiós, nos vemos el viernes.",
          "en": "Bye, see you Friday."
        }
      ],
      "related": []
    },
    {
      "conceptId": "gracias",
      "word": "gracias",
      "meaning": "Thank you.",
      "decision": "Say gracias to thank someone; answer with no hay de qué.",
      "note": "Muchas gracias means thank you very much.",
      "examples": [
        {
          "es": "Gracias. No hay de qué.",
          "en": "Thanks. Don’t mention it."
        },
        {
          "es": "Muchas gracias por el café.",
          "en": "Thank you very much for the coffee."
        }
      ],
      "related": []
    },
    {
      "conceptId": "ayudar",
      "word": "Ayudar",
      "meaning": "To help.",
      "decision": "Use te ayudo to offer help and ¿me ayudas? to ask for it.",
      "note": "Use ayudar con for the thing you’re helping with: Te ayudo con esto.",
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
      ],
      "related": []
    },
    {
      "conceptId": "oh",
      "word": "oh",
      "meaning": "Oh.",
      "decision": "Use oh as a quick reaction to something you just heard.",
      "note": "Oh, qué bueno is a reaction to good news.",
      "examples": [
        {
          "es": "Oh, ¿sí?",
          "en": "Oh, really?"
        },
        {
          "es": "Oh, qué bueno.",
          "en": "Oh, that’s good."
        }
      ],
      "related": []
    }
  ],
  "6": [
    {
      "conceptId": "con-permiso",
      "word": "con permiso",
      "meaning": "Excuse me. Coming through.",
      "decision": "Need to get by? Say con permiso before you move.",
      "note": "Use it before you pass someone or enter a space. It is not an apology.",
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
        },
        {
          "es": "¿Puedo pasar?",
          "en": "Can I get by?"
        }
      ],
      "related": [
        {
          "conceptId": "me-deja-pasar",
          "form": "¿me deja pasar?",
          "meaning": "Can I get by? Will you let me pass?",
          "note": "¿Me deja pasar? is usted. ¿Me dejas pasar? is tú. ¿Puedo pasar? also works.",
          "examples": [
            {
              "es": "¿Puedo pasar?",
              "en": "Can I get by?"
            },
            {
              "es": "Con permiso, ¿me deja pasar?",
              "en": "Excuse me, can I get by?"
            }
          ]
        }
      ]
    },
    {
      "conceptId": "perdon",
      "word": "perdón",
      "meaning": "Sorry, for a small bump or interruption.",
      "decision": "Small bump or interruption? Say perdón.",
      "note": "Perdón is lighter than lo siento. You can also use it to get someone’s attention.",
      "examples": [
        {
          "es": "Perdón, no te vi.",
          "en": "Sorry, I didn’t see you."
        },
        {
          "es": "Perdón, fue sin querer.",
          "en": "Sorry, it was an accident."
        },
        {
          "es": "Perdón por llegar tarde.",
          "en": "Sorry for arriving late."
        },
        {
          "es": "Perdón, ¿qué hora es?",
          "en": "Sorry, what time is it?"
        }
      ],
      "related": []
    },
    {
      "conceptId": "lo-siento",
      "word": "lo siento",
      "meaning": "I’m sorry.",
      "decision": "Want to show you really regret what happened? Say lo siento.",
      "note": "Lo siento is stronger than perdón. Add mucho to say you’re very sorry.",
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
      ],
      "related": []
    },
    {
      "conceptId": "disculpe",
      "word": "disculpe",
      "meaning": "Excuse me.",
      "decision": "Use disculpe with usted and disculpa with tú.",
      "note": "Disculpe can start a request or follow a small mistake.",
      "examples": [
        {
          "es": "Disculpe, no lo vi.",
          "en": "Excuse me, I didn’t see you."
        },
        {
          "es": "Disculpe, ¿me deja pasar?",
          "en": "Excuse me, can I get by?"
        },
        {
          "es": "Disculpa, ¿me dejas pasar?",
          "en": "Sorry, can you let me by?"
        }
      ],
      "related": [
        {
          "conceptId": "disculpa",
          "form": "disculpa",
          "meaning": "Sorry. Excuse me.",
          "note": "Disculpa is the tú form.",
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
        }
      ]
    },
    {
      "conceptId": "detener-puerta",
      "word": "¿le detengo la puerta?",
      "meaning": "Do you want me to hold the door for you?",
      "decision": "Offer to hold the door: le for usted, te for tú.",
      "note": "With a friend, say ¿Te detengo la puerta? You can also offer to open it: ¿Le abro la puerta?",
      "examples": [
        {
          "es": "¿Le detengo la puerta?",
          "en": "Do you want me to hold the door for you?"
        },
        {
          "es": "¿Te detengo la puerta?",
          "en": "Want me to hold the door?"
        },
        {
          "es": "¿Le detengo la puerta?",
          "en": "Shall I hold the door for you?"
        }
      ],
      "related": []
    },
    {
      "conceptId": "adelante",
      "word": "adelante",
      "meaning": "Go ahead.",
      "decision": "Let the other person go first: adelante.",
      "note": "Pase usted and después de usted are polite ways to say “After you.”",
      "examples": [
        {
          "es": "Adelante.",
          "en": "Go ahead."
        },
        {
          "es": "Adelante, pasa.",
          "en": "Go ahead, come in."
        },
        {
          "es": "Pase usted.",
          "en": "After you."
        },
        {
          "es": "Después de usted.",
          "en": "After you."
        }
      ],
      "related": [
        {
          "conceptId": "pase-usted",
          "form": "pase usted",
          "meaning": "After you.",
          "note": "Use it with someone you address as usted.",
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
          "conceptId": "despues-de-usted",
          "form": "después de usted",
          "meaning": "After you.",
          "note": "Say this when you want the other person to go first.",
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
        }
      ]
    },
    {
      "conceptId": "no-pasa-nada",
      "word": "no pasa nada",
      "meaning": "It’s fine. No harm done.",
      "decision": "Someone says perdón for something small? Answer no pasa nada.",
      "note": "This is a common way to tell someone it’s fine.",
      "examples": [
        {
          "es": "No pasa nada.",
          "en": "It’s fine. No harm done."
        },
        {
          "es": "No pasa nada, de verdad.",
          "en": "It’s fine, really."
        }
      ],
      "related": []
    },
    {
      "conceptId": "fue-sin-querer",
      "word": "fue sin querer",
      "meaning": "It was an accident.",
      "decision": "Didn’t mean to do it? Say fue sin querer.",
      "note": "Sin querer means “by accident” or “without meaning to.”",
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
        }
      ],
      "related": []
    },
    {
      "conceptId": "cuidado",
      "word": "cuidado",
      "meaning": "Careful.",
      "decision": "Warn someone quickly with ¡Cuidado!",
      "note": "Use cuidado con to say what to watch out for.",
      "examples": [
        {
          "es": "Cuidado.",
          "en": "Careful."
        },
        {
          "es": "Cuidado con la puerta.",
          "en": "Watch out for the door."
        }
      ],
      "related": []
    },
    {
      "conceptId": "no-se-preocupe",
      "word": "no se preocupe",
      "meaning": "Don’t worry.",
      "decision": "Reassure someone: no se preocupe for usted, no te preocupes for tú.",
      "note": "Both forms mean “Don’t worry.”",
      "examples": [
        {
          "es": "No se preocupe.",
          "en": "Don’t worry."
        },
        {
          "es": "No te preocupes.",
          "en": "Don’t worry."
        }
      ],
      "related": []
    },
    {
      "conceptId": "puerta",
      "word": "Puerta",
      "meaning": "Door.",
      "decision": "Remember the noun with its article: la puerta.",
      "note": "La puerta means “the door.”",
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
      ],
      "related": []
    }
  ],
  "7": [
    {
      "conceptId": "decir",
      "word": "decir",
      "meaning": "To say, or to tell.",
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
      ],
      "note": "Digo, dices, dice. Dime is tell me.",
      "related": [
        {
          "conceptId": "decir-infinitive",
          "form": "decir",
          "meaning": "Infinitive.",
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
          "conceptId": "decir-preterite",
          "form": "dije",
          "meaning": "Preterite.",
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
          "conceptId": "decir-imperfect",
          "form": "decía",
          "meaning": "Imperfect.",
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
          "conceptId": "decir-future",
          "form": "diré",
          "meaning": "Future.",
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
          "conceptId": "decir-conditional",
          "form": "diría",
          "meaning": "Conditional.",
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
          "conceptId": "decir-gerund",
          "form": "diciendo",
          "meaning": "Gerund.",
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
          "conceptId": "decir-participle",
          "form": "dicho",
          "meaning": "Past participle.",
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
          "conceptId": "decir-subjunctive",
          "form": "diga",
          "meaning": "Present subjunctive.",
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
          "conceptId": "decir-imperfect-subjunctive",
          "form": "dijera",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "decir-commands",
          "form": "di / no digas",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "mirar",
      "word": "mirar",
      "meaning": "To look at.",
      "examples": [
        {
          "es": "Mira, no encuentro las llaves.",
          "en": "Look, I can’t find the keys."
        },
        {
          "es": "Estoy mirando el mapa.",
          "en": "I’m looking at the map."
        }
      ],
      "note": "Mirar is to look. Ver is to see.",
      "related": [
        {
          "conceptId": "mirar-infinitive",
          "form": "mirar",
          "meaning": "Infinitive.",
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
          "conceptId": "mirar-preterite",
          "form": "miré",
          "meaning": "Preterite.",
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
          "conceptId": "mirar-imperfect",
          "form": "miraba",
          "meaning": "Imperfect.",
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
          "conceptId": "mirar-future",
          "form": "miraré",
          "meaning": "Future.",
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
          "conceptId": "mirar-conditional",
          "form": "miraría",
          "meaning": "Conditional.",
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
          "conceptId": "mirar-gerund",
          "form": "mirando",
          "meaning": "Gerund.",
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
          "conceptId": "mirar-participle",
          "form": "mirado",
          "meaning": "Past participle.",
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
          "conceptId": "mirar-subjunctive",
          "form": "mire",
          "meaning": "Present subjunctive.",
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
          "conceptId": "mirar-imperfect-subjunctive",
          "form": "mirara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "mirar-commands",
          "form": "mira / no mires",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "encontrar",
      "word": "encontrar",
      "meaning": "To find.",
      "examples": [
        {
          "es": "No encuentro el teléfono.",
          "en": "I can’t find the phone."
        },
        {
          "es": "¿Encontraste las llaves?",
          "en": "Did you find the keys?"
        }
      ],
      "note": "Encuentro, encuentras, encuentra.",
      "related": [
        {
          "conceptId": "encontrar-infinitive",
          "form": "encontrar",
          "meaning": "Infinitive.",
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
          "conceptId": "encontrar-preterite",
          "form": "encontré",
          "meaning": "Preterite.",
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
          "conceptId": "encontrar-imperfect",
          "form": "encontraba",
          "meaning": "Imperfect.",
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
          "conceptId": "encontrar-future",
          "form": "encontraré",
          "meaning": "Future.",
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
          "conceptId": "encontrar-conditional",
          "form": "encontraría",
          "meaning": "Conditional.",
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
          "conceptId": "encontrar-gerund",
          "form": "encontrando",
          "meaning": "Gerund.",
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
          "conceptId": "encontrar-participle",
          "form": "encontrado",
          "meaning": "Past participle.",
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
          "conceptId": "encontrar-subjunctive",
          "form": "encuentre",
          "meaning": "Present subjunctive.",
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
          "conceptId": "encontrar-imperfect-subjunctive",
          "form": "encontrara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "encontrar-commands",
          "form": "encuentra / no encuentres",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "escuchar",
      "word": "escuchar",
      "meaning": "To listen.",
      "examples": [
        {
          "es": "Escucha un momento.",
          "en": "Listen for a moment."
        },
        {
          "es": "No te escucho bien.",
          "en": "I can’t hear you well."
        }
      ],
      "note": "Escuchar is to listen. Oír is to hear.",
      "related": [
        {
          "conceptId": "escuchar-infinitive",
          "form": "escuchar",
          "meaning": "Infinitive.",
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
          "conceptId": "escuchar-preterite",
          "form": "escuché",
          "meaning": "Preterite.",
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
          "conceptId": "escuchar-imperfect",
          "form": "escuchaba",
          "meaning": "Imperfect.",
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
          "conceptId": "escuchar-future",
          "form": "escucharé",
          "meaning": "Future.",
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
          "conceptId": "escuchar-conditional",
          "form": "escucharía",
          "meaning": "Conditional.",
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
          "conceptId": "escuchar-gerund",
          "form": "escuchando",
          "meaning": "Gerund.",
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
          "conceptId": "escuchar-participle",
          "form": "escuchado",
          "meaning": "Past participle.",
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
          "conceptId": "escuchar-subjunctive",
          "form": "escuche",
          "meaning": "Present subjunctive.",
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
          "conceptId": "escuchar-imperfect-subjunctive",
          "form": "escuchara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "escuchar-commands",
          "form": "escucha / no escuches",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "entrar",
      "word": "entrar",
      "meaning": "To go in.",
      "examples": [
        {
          "es": "Entra a la cocina.",
          "en": "Go into the kitchen."
        },
        {
          "es": "Entro a la oficina a las nueve.",
          "en": "I go into the office at nine."
        },
        {
          "es": "Entré a la casa sin llaves.",
          "en": "I went into the house without keys."
        }
      ],
      "note": "Entrar a, in everyday Mexican Spanish.",
      "related": [
        {
          "conceptId": "entrar-infinitive",
          "form": "entrar",
          "meaning": "Infinitive.",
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
          "conceptId": "entrar-preterite",
          "form": "entré",
          "meaning": "Preterite.",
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
          "conceptId": "entrar-imperfect",
          "form": "entraba",
          "meaning": "Imperfect.",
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
          "conceptId": "entrar-future",
          "form": "entraré",
          "meaning": "Future.",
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
          "conceptId": "entrar-conditional",
          "form": "entraría",
          "meaning": "Conditional.",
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
          "conceptId": "entrar-gerund",
          "form": "entrando",
          "meaning": "Gerund.",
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
          "conceptId": "entrar-participle",
          "form": "entrado",
          "meaning": "Past participle.",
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
          "conceptId": "entrar-subjunctive",
          "form": "entre",
          "meaning": "Present subjunctive.",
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
          "conceptId": "entrar-imperfect-subjunctive",
          "form": "entrara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "entrar-commands",
          "form": "entra / no entres",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "buscar",
      "word": "buscar",
      "meaning": "To look for.",
      "examples": [
        {
          "es": "Busca en la cocina.",
          "en": "Look in the kitchen."
        },
        {
          "es": "Busco un departamento.",
          "en": "I’m looking for an apartment."
        },
        {
          "es": "Estoy buscando mi celular.",
          "en": "I’m looking for my cell phone."
        }
      ],
      "note": "Do not add para after buscar.",
      "related": [
        {
          "conceptId": "buscar-infinitive",
          "form": "buscar",
          "meaning": "Infinitive.",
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
          "conceptId": "buscar-preterite",
          "form": "busqué",
          "meaning": "Preterite.",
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
          "conceptId": "buscar-imperfect",
          "form": "buscaba",
          "meaning": "Imperfect.",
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
          "conceptId": "buscar-future",
          "form": "buscaré",
          "meaning": "Future.",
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
          "conceptId": "buscar-conditional",
          "form": "buscaría",
          "meaning": "Conditional.",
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
          "conceptId": "buscar-gerund",
          "form": "buscando",
          "meaning": "Gerund.",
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
          "conceptId": "buscar-participle",
          "form": "buscado",
          "meaning": "Past participle.",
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
          "conceptId": "buscar-subjunctive",
          "form": "busque",
          "meaning": "Present subjunctive.",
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
          "conceptId": "buscar-imperfect-subjunctive",
          "form": "buscara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "buscar-commands",
          "form": "busca / no busques",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "poner",
      "word": "poner",
      "meaning": "To put.",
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
      ],
      "note": "Pongo, pones, pone. The tú command is pon.",
      "related": [
        {
          "conceptId": "poner-infinitive",
          "form": "poner",
          "meaning": "Infinitive.",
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
          "conceptId": "poner-preterite",
          "form": "puse",
          "meaning": "Preterite.",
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
          "conceptId": "poner-imperfect",
          "form": "ponía",
          "meaning": "Imperfect.",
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
          "conceptId": "poner-future",
          "form": "pondré",
          "meaning": "Future.",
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
          "conceptId": "poner-conditional",
          "form": "pondría",
          "meaning": "Conditional.",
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
          "conceptId": "poner-gerund",
          "form": "poniendo",
          "meaning": "Gerund.",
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
          "conceptId": "poner-participle",
          "form": "puesto",
          "meaning": "Past participle.",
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
          "conceptId": "poner-subjunctive",
          "form": "ponga",
          "meaning": "Present subjunctive.",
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
          "conceptId": "poner-imperfect-subjunctive",
          "form": "pusiera",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "poner-commands",
          "form": "pon / no pongas",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "ayudar",
      "word": "ayudar",
      "meaning": "To help.",
      "examples": [
        {
          "es": "Te ayudo a buscar.",
          "en": "I’ll help you look."
        },
        {
          "es": "Te ayudo a cocinar.",
          "en": "I’ll help you cook."
        },
        {
          "es": "¿Me ayudas con esto?",
          "en": "Can you help me with this?"
        }
      ],
      "note": "Ayudar a + infinitive.",
      "related": [
        {
          "conceptId": "ayudar-infinitive",
          "form": "ayudar",
          "meaning": "Infinitive.",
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
          "conceptId": "ayudar-preterite",
          "form": "ayudé",
          "meaning": "Preterite.",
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
          "conceptId": "ayudar-imperfect",
          "form": "ayudaba",
          "meaning": "Imperfect.",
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
          "conceptId": "ayudar-future",
          "form": "ayudaré",
          "meaning": "Future.",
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
          "conceptId": "ayudar-conditional",
          "form": "ayudaría",
          "meaning": "Conditional.",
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
          "conceptId": "ayudar-gerund",
          "form": "ayudando",
          "meaning": "Gerund.",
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
          "conceptId": "ayudar-participle",
          "form": "ayudado",
          "meaning": "Past participle.",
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
          "conceptId": "ayudar-subjunctive",
          "form": "ayude",
          "meaning": "Present subjunctive.",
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
          "conceptId": "ayudar-imperfect-subjunctive",
          "form": "ayudara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "ayudar-commands",
          "form": "ayuda / no ayudes",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "comprar",
      "word": "comprar",
      "meaning": "To buy.",
      "examples": [
        {
          "es": "Hay que comprar otras.",
          "en": "We have to buy others."
        },
        {
          "es": "Compré pan en la tienda.",
          "en": "I bought bread at the store."
        }
      ],
      "related": [
        {
          "conceptId": "comprar-infinitive",
          "form": "comprar",
          "meaning": "Infinitive.",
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
          "conceptId": "comprar-preterite",
          "form": "compré",
          "meaning": "Preterite.",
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
          "conceptId": "comprar-imperfect",
          "form": "compraba",
          "meaning": "Imperfect.",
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
          "conceptId": "comprar-future",
          "form": "compraré",
          "meaning": "Future.",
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
          "conceptId": "comprar-conditional",
          "form": "compraría",
          "meaning": "Conditional.",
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
          "conceptId": "comprar-gerund",
          "form": "comprando",
          "meaning": "Gerund.",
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
          "conceptId": "comprar-participle",
          "form": "comprado",
          "meaning": "Past participle.",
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
          "conceptId": "comprar-subjunctive",
          "form": "compre",
          "meaning": "Present subjunctive.",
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
          "conceptId": "comprar-imperfect-subjunctive",
          "form": "comprara",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "comprar-commands",
          "form": "compra / no compres",
          "meaning": "Commands.",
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
        }
      ]
    },
    {
      "conceptId": "comer",
      "word": "comer",
      "meaning": "To eat.",
      "examples": [
        {
          "es": "Luego comemos.",
          "en": "Then we eat."
        },
        {
          "es": "Como en casa.",
          "en": "I eat at home."
        }
      ],
      "related": [
        {
          "conceptId": "comer-infinitive",
          "form": "comer",
          "meaning": "Infinitive.",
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
          "conceptId": "comer-preterite",
          "form": "comí",
          "meaning": "Preterite.",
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
          "conceptId": "comer-imperfect",
          "form": "comía",
          "meaning": "Imperfect.",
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
          "conceptId": "comer-future",
          "form": "comeré",
          "meaning": "Future.",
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
          "conceptId": "comer-conditional",
          "form": "comería",
          "meaning": "Conditional.",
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
          "conceptId": "comer-gerund",
          "form": "comiendo",
          "meaning": "Gerund.",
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
          "conceptId": "comer-participle",
          "form": "comido",
          "meaning": "Past participle.",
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
          "conceptId": "comer-subjunctive",
          "form": "coma",
          "meaning": "Present subjunctive.",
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
          "conceptId": "comer-imperfect-subjunctive",
          "form": "comiera",
          "meaning": "Imperfect subjunctive.",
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
          "conceptId": "comer-commands",
          "form": "come / no comas",
          "meaning": "Commands.",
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
        }
      ]
    }
  ],
  "8": [
    {
      "conceptId": "demasiado",
      "word": "demasiado",
      "meaning": "Too. Too much.",
      "examples": [
        {
          "es": "El café está demasiado caliente.",
          "en": "The coffee is too hot."
        },
        {
          "es": "Está demasiado caro.",
          "en": "It’s too expensive."
        },
        {
          "es": "Hay demasiada gente.",
          "en": "There are too many people."
        }
      ],
      "note": "Demasiado is too. Muy is very."
    },
    {
      "conceptId": "minuto",
      "word": "minuto",
      "meaning": "Minute.",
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
      "conceptId": "siempre",
      "word": "siempre",
      "meaning": "Always.",
      "examples": [
        {
          "es": "Siempre pido el de olla.",
          "en": "I always order the pot coffee."
        },
        {
          "es": "Siempre espero un minuto.",
          "en": "I always wait a minute."
        },
        {
          "es": "Siempre llego temprano.",
          "en": "I always arrive early."
        }
      ]
    },
    {
      "conceptId": "todavia",
      "word": "todavía",
      "meaning": "Still. Yet.",
      "examples": [
        {
          "es": "Todavía no llega.",
          "en": "It still hasn’t arrived."
        },
        {
          "es": "Todavía no estoy listo.",
          "en": "I’m not ready yet."
        },
        {
          "es": "Todavía estoy aquí.",
          "en": "I’m still here."
        }
      ],
      "note": "Todavía no means not yet."
    },
    {
      "conceptId": "tampoco",
      "word": "tampoco",
      "meaning": "Neither. Not either.",
      "examples": [
        {
          "es": "Tampoco quiero ese.",
          "en": "I don’t want that one either."
        },
        {
          "es": "Yo tampoco.",
          "en": "Me neither."
        }
      ]
    },
    {
      "conceptId": "bastante",
      "word": "bastante",
      "meaning": "Quite. Enough.",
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
      "conceptId": "ademas",
      "word": "además",
      "meaning": "Besides. Also.",
      "examples": [
        {
          "es": "Además, cierra pronto.",
          "en": "Besides, it closes soon."
        },
        {
          "es": "Además, no tengo efectivo.",
          "en": "Besides, I don’t have cash."
        }
      ],
      "related": [
        {
          "conceptId": "pronto",
          "form": "pronto",
          "meaning": "Soon.",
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
        }
      ]
    },
    {
      "conceptId": "arriba",
      "word": "arriba",
      "meaning": "Up. Upstairs.",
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
      "conceptId": "derecha",
      "word": "derecha",
      "meaning": "Right.",
      "examples": [
        {
          "es": "Está a la derecha.",
          "en": "It’s on the right."
        },
        {
          "es": "El baño está a la derecha.",
          "en": "The bathroom is on the right."
        },
        {
          "es": "Sigue derecho y luego a la derecha.",
          "en": "Go straight and then to the right."
        }
      ],
      "note": "A la derecha.",
      "related": [
        {
          "conceptId": "izquierda",
          "form": "izquierda",
          "meaning": "Left.",
          "examples": [
            {
              "es": "Gira a la izquierda.",
              "en": "Turn left."
            },
            {
              "es": "La tienda está a la izquierda.",
              "en": "The store is on the left."
            }
          ],
          "note": "A la izquierda."
        }
      ]
    },
    {
      "conceptId": "adentro",
      "word": "adentro",
      "meaning": "Inside.",
      "examples": [
        {
          "es": "La caja está adentro.",
          "en": "The register is inside."
        },
        {
          "es": "Pasa adentro, por favor.",
          "en": "Come inside, please."
        }
      ],
      "related": [
        {
          "conceptId": "afuera",
          "form": "afuera",
          "meaning": "Outside.",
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
        }
      ]
    },
    {
      "conceptId": "de-vez-en-cuando",
      "word": "de vez en cuando",
      "meaning": "Once in a while.",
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
      "conceptId": "tiempo-al-tiempo",
      "word": "tiempo al tiempo",
      "meaning": "Give it time.",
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
      "conceptId": "ya-que",
      "word": "ya que",
      "meaning": "Since. Given that.",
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
    }
  ],
  "9": [
    {
      "conceptId": "familia",
      "word": "familia",
      "meaning": "Family.",
      "examples": [
        {
          "es": "Mi familia llega el domingo.",
          "en": "My family arrives on Sunday."
        },
        {
          "es": "Toda la familia come aquí.",
          "en": "The whole family eats here."
        },
        {
          "es": "Voy a ver a mi familia.",
          "en": "I’m going to see my family."
        }
      ],
      "note": "Familia is singular."
    },
    {
      "conceptId": "padre",
      "word": "padre",
      "meaning": "Father.",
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
      ],
      "note": "At home, papá is more natural than padre."
    },
    {
      "conceptId": "madre",
      "word": "madre",
      "meaning": "Mother.",
      "examples": [
        {
          "es": "Mi madre trabaja ese día.",
          "en": "My mother works that day."
        },
        {
          "es": "Mi hija se queda con mi madre.",
          "en": "My daughter stays with my mother."
        },
        {
          "es": "Mi mamá llega el domingo.",
          "en": "My mom arrives on Sunday."
        }
      ],
      "note": "At home, mamá is more natural than madre."
    },
    {
      "conceptId": "hijo",
      "word": "hijo",
      "meaning": "Son.",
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
      "conceptId": "hija",
      "word": "hija",
      "meaning": "Daughter.",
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
      "conceptId": "esposa",
      "word": "esposa",
      "meaning": "Wife.",
      "examples": [
        {
          "es": "Mi esposa trabaja el domingo.",
          "en": "My wife works on Sunday."
        },
        {
          "es": "Su esposa se llama Laura.",
          "en": "His wife’s name is Laura."
        },
        {
          "es": "Voy con mi esposa.",
          "en": "I’m going with my wife."
        }
      ],
      "related": [
        {
          "conceptId": "esposo",
          "form": "esposo",
          "meaning": "Husband.",
          "examples": [
            {
              "es": "Él es mi esposo.",
              "en": "He is my husband."
            },
            {
              "es": "Mi esposo trabaja hoy.",
              "en": "My husband is working today."
            }
          ],
          "note": "Marido is also common for husband."
        }
      ]
    },
    {
      "conceptId": "hermano",
      "word": "hermano",
      "meaning": "Brother.",
      "examples": [
        {
          "es": "Mi hermano recoge a todos.",
          "en": "My brother picks everyone up."
        },
        {
          "es": "Mis hermanos llegan juntos.",
          "en": "My siblings arrive together."
        }
      ],
      "note": "Hermanos can mean siblings."
    },
    {
      "conceptId": "gente",
      "word": "gente",
      "meaning": "People.",
      "examples": [
        {
          "es": "Hay mucha gente en la terminal.",
          "en": "There are a lot of people at the station."
        },
        {
          "es": "Hay mucha gente.",
          "en": "There are a lot of people."
        },
        {
          "es": "La gente ya se fue.",
          "en": "The people already left."
        }
      ],
      "note": "Gente is singular."
    },
    {
      "conceptId": "hombre",
      "word": "hombre",
      "meaning": "Man.",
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
      "conceptId": "mujer",
      "word": "mujer",
      "meaning": "Woman.",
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
      "conceptId": "abuelo",
      "word": "abuelo",
      "meaning": "Grandfather.",
      "examples": [
        {
          "es": "Mi abuelo vive en Puebla.",
          "en": "My grandfather lives in Puebla."
        },
        {
          "es": "Mi abuelo es mayor.",
          "en": "My grandfather is elderly."
        },
        {
          "es": "Mi hijo se queda con mi abuela.",
          "en": "My son stays with my grandmother."
        }
      ],
      "note": "Abuela is grandmother."
    }
  ],
  "10": [
    {
      "conceptId": "ropa",
      "word": "ropa",
      "meaning": "Clothes.",
      "examples": [
        {
          "es": "Dejé la ropa en la cama.",
          "en": "I left the clothes on the bed."
        },
        {
          "es": "La ropa está en la cama.",
          "en": "The clothes are on the bed."
        },
        {
          "es": "Tengo que lavar la ropa.",
          "en": "I have to wash the clothes."
        }
      ],
      "note": "Ropa is singular."
    },
    {
      "conceptId": "cama",
      "word": "cama",
      "meaning": "Bed.",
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
      "conceptId": "libro",
      "word": "libro",
      "meaning": "Book.",
      "examples": [
        {
          "es": "El libro está en el baño.",
          "en": "The book is in the bathroom."
        },
        {
          "es": "Compré un libro.",
          "en": "I bought a book."
        },
        {
          "es": "Estoy leyendo un libro.",
          "en": "I’m reading a book."
        }
      ]
    },
    {
      "conceptId": "bano",
      "word": "baño",
      "meaning": "Bathroom.",
      "examples": [
        {
          "es": "Voy al baño.",
          "en": "I’m going to the bathroom."
        },
        {
          "es": "Cierra la puerta del baño.",
          "en": "Close the bathroom door."
        },
        {
          "es": "El baño está ocupado.",
          "en": "The bathroom is occupied."
        }
      ]
    },
    {
      "conceptId": "comida",
      "word": "comida",
      "meaning": "Food, or a meal.",
      "examples": [
        {
          "es": "La comida está en la mesa.",
          "en": "The food is on the table."
        },
        {
          "es": "Necesito comprar comida.",
          "en": "I need to buy food."
        },
        {
          "es": "¿Ya está la comida?",
          "en": "Is the food ready yet?"
        }
      ]
    },
    {
      "conceptId": "telefono",
      "word": "teléfono",
      "meaning": "Phone.",
      "examples": [
        {
          "es": "¿Me pasas el teléfono?",
          "en": "Can you pass me the phone?"
        },
        {
          "es": "¿Dónde está mi teléfono?",
          "en": "Where is my phone?"
        },
        {
          "es": "El teléfono está sonando.",
          "en": "The phone is ringing."
        }
      ],
      "note": "For a mobile, people usually say celular.",
      "related": [
        {
          "conceptId": "celular",
          "form": "celular",
          "meaning": "Cell phone.",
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
        }
      ]
    },
    {
      "conceptId": "tienda",
      "word": "tienda",
      "meaning": "Store.",
      "examples": [
        {
          "es": "Voy a la tienda.",
          "en": "I’m going to the store."
        },
        {
          "es": "La tienda abre a las nueve.",
          "en": "The store opens at nine."
        },
        {
          "es": "La tienda cierra a las nueve.",
          "en": "The store closes at nine."
        }
      ]
    },
    {
      "conceptId": "escuela",
      "word": "escuela",
      "meaning": "School.",
      "examples": [
        {
          "es": "Luego voy a la escuela.",
          "en": "Then I’m going to the school."
        },
        {
          "es": "Mi hija sale de la escuela a las dos.",
          "en": "My daughter leaves school at two."
        },
        {
          "es": "Mis hijos van a la escuela.",
          "en": "My kids go to school."
        }
      ]
    },
    {
      "conceptId": "carro",
      "word": "carro",
      "meaning": "Car.",
      "examples": [
        {
          "es": "El carro está afuera.",
          "en": "The car is outside."
        },
        {
          "es": "El carro es nuevo.",
          "en": "The car is new."
        },
        {
          "es": "Voy en carro.",
          "en": "I’m going by car."
        }
      ],
      "note": "Carro is the everyday word in Mexico.",
      "related": [
        {
          "conceptId": "coche",
          "form": "coche",
          "meaning": "Car.",
          "examples": [
            {
              "es": "El coche está en la calle.",
              "en": "The car is on the street."
            },
            {
              "es": "Dejé el coche en el estacionamiento.",
              "en": "I left the car in the parking lot."
            }
          ],
          "note": "Coche is understood in Mexico and more common in Spain."
        }
      ]
    },
    {
      "conceptId": "puerta",
      "word": "puerta",
      "meaning": "Door.",
      "examples": [
        {
          "es": "Cierra la puerta del baño.",
          "en": "Close the bathroom door."
        },
        {
          "es": "Alguien tocó la puerta.",
          "en": "Someone knocked on the door."
        }
      ]
    },
    {
      "conceptId": "pequeno",
      "word": "Pequeño",
      "meaning": "Small.",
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
      "conceptId": "nuevo",
      "word": "Nuevo",
      "meaning": "New.",
      "note": "Nuevo usually follows the noun: un celular nuevo. Before the noun it can mean another one.",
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
    }
  ],
  "11": [
    {
      "conceptId": "alto",
      "word": "alto",
      "meaning": "Tall, or high.",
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
      ],
      "note": "Alto agrees with the noun. Más alto que means taller than."
    },
    {
      "conceptId": "bajo",
      "word": "bajo",
      "meaning": "Short, or low.",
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
      ],
      "note": "Bajo is short for a person and low for a thing."
    },
    {
      "conceptId": "fuerte",
      "word": "fuerte",
      "meaning": "Strong.",
      "examples": [
        {
          "es": "Yo soy más fuerte.",
          "en": "I’m stronger."
        },
        {
          "es": "El café está fuerte.",
          "en": "The coffee is strong."
        }
      ],
      "note": "Fuerte does not change for gender. A loud sound can also be fuerte."
    },
    {
      "conceptId": "ocupado",
      "word": "ocupado",
      "meaning": "Busy.",
      "examples": [
        {
          "es": "Hoy está ocupado.",
          "en": "He’s busy today."
        },
        {
          "es": "Estoy ocupada hoy.",
          "en": "I’m busy today."
        }
      ],
      "note": "Estar ocupado is a state today. A bathroom can also be ocupado."
    },
    {
      "conceptId": "preocupado",
      "word": "preocupado",
      "meaning": "Worried.",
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
      "conceptId": "triste",
      "word": "triste",
      "meaning": "Sad.",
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
      "conceptId": "loco",
      "word": "loco",
      "meaning": "Crazy.",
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
      ],
      "note": "¿Estás loco? is common and blunt."
    },
    {
      "conceptId": "viejo",
      "word": "viejo",
      "meaning": "Old.",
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
      ],
      "note": "Viejo is normal for things. For a person, mayor is kinder.",
      "related": [
        {
          "conceptId": "mayor",
          "form": "mayor",
          "meaning": "Older, or elderly.",
          "examples": [
            {
              "es": "Mi abuelo es mayor.",
              "en": "My grandfather is elderly."
            },
            {
              "es": "Mi abuela ya es mayor.",
              "en": "My grandmother is already elderly."
            }
          ],
          "note": "Mayor is the safer word for an older person."
        }
      ]
    },
    {
      "conceptId": "pequeno",
      "word": "pequeño",
      "meaning": "Small.",
      "examples": [
        {
          "es": "El departamento es pequeño.",
          "en": "The apartment is small."
        },
        {
          "es": "La caja es pequeña.",
          "en": "The box is small."
        }
      ]
    },
    {
      "conceptId": "buen",
      "word": "buen",
      "meaning": "Good, before a masculine singular noun.",
      "examples": [
        {
          "es": "Es un buen día para caminar.",
          "en": "It’s a good day to walk."
        },
        {
          "es": "Un buen café, por favor.",
          "en": "A good coffee, please."
        }
      ],
      "note": "Bueno becomes buen only before a masculine singular noun.",
      "related": [
        {
          "conceptId": "primer",
          "form": "primer",
          "meaning": "First, before a masculine singular noun.",
          "examples": [
            {
              "es": "Vivo en el primer piso.",
              "en": "I live on the first floor."
            },
            {
              "es": "Es mi primer día aquí.",
              "en": "It’s my first day here."
            }
          ],
          "note": "Primero becomes primer in that same slot."
        }
      ]
    },
    {
      "conceptId": "primero",
      "word": "Primero",
      "meaning": "At first. Opens the story.",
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
        }
      ]
    }
  ],
  "12": [
    {
      "conceptId": "nuevo",
      "word": "nuevo",
      "meaning": "New.",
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
        }
      ],
      "note": "Nuevo usually follows the noun."
    },
    {
      "conceptId": "importante",
      "word": "importante",
      "meaning": "Important.",
      "examples": [
        {
          "es": "La renta es importante.",
          "en": "The rent is important."
        },
        {
          "es": "Es importante llegar temprano.",
          "en": "It’s important to arrive early."
        }
      ]
    },
    {
      "conceptId": "posible",
      "word": "posible",
      "meaning": "Possible.",
      "examples": [
        {
          "es": "¿Es posible pagar menos?",
          "en": "Is it possible to pay less?"
        },
        {
          "es": "Es posible que llueva.",
          "en": "It’s possible that it will rain."
        }
      ],
      "related": [
        {
          "conceptId": "imposible",
          "form": "imposible",
          "meaning": "Impossible.",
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
        }
      ]
    },
    {
      "conceptId": "igual",
      "word": "igual",
      "meaning": "The same.",
      "examples": [
        {
          "es": "No es igual al de antes.",
          "en": "It isn’t the same as the last one."
        },
        {
          "es": "No es igual a la foto.",
          "en": "It isn’t the same as the photo."
        }
      ],
      "note": "Igual a means the same as. Igual can also mean equally."
    },
    {
      "conceptId": "raro",
      "word": "raro",
      "meaning": "Strange, or odd.",
      "examples": [
        {
          "es": "El otro era raro.",
          "en": "The other one was strange."
        },
        {
          "es": "Esa pregunta es rara.",
          "en": "That question is strange."
        }
      ],
      "note": "In everyday talk, raro is strange."
    },
    {
      "conceptId": "normal",
      "word": "normal",
      "meaning": "Normal.",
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
      "conceptId": "necesario",
      "word": "necesario",
      "meaning": "Necessary.",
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
      "conceptId": "rapido",
      "word": "rápido",
      "meaning": "Fast, or quickly.",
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
      ],
      "note": "After a verb, rápido means quickly."
    },
    {
      "conceptId": "seguro",
      "word": "seguro",
      "meaning": "Sure, or safe.",
      "examples": [
        {
          "es": "Estoy seguro de que sí.",
          "en": "I’m sure of it."
        },
        {
          "es": "El barrio es seguro.",
          "en": "The neighborhood is safe."
        },
        {
          "es": "Estoy segura de que sí.",
          "en": "I’m sure of it."
        },
        {
          "es": "Estoy seguro.",
          "en": "I’m sure."
        },
        {
          "es": "La calle es segura de noche.",
          "en": "The street is safe at night."
        }
      ],
      "note": "Estar seguro is sure. Ser seguro is safe."
    },
    {
      "conceptId": "diferente",
      "word": "diferente",
      "meaning": "Different.",
      "examples": [
        {
          "es": "Es diferente a lo que pensé.",
          "en": "It’s different from what I thought."
        },
        {
          "es": "Esta camisa es diferente.",
          "en": "This shirt is different."
        }
      ],
      "note": "En México, diferente a is the everyday form."
    }
  ],
  "13": [
    {
      "conceptId": "ultimo",
      "word": "último",
      "meaning": "Last, or latest.",
      "note": "Último usually comes before the noun.",
      "examples": [
        {
          "es": "Es la última vez.",
          "en": "It’s the last time."
        },
        {
          "es": "La última semana fue difícil.",
          "en": "Last week was difficult."
        },
        {
          "es": "El último tren sale a las once.",
          "en": "The last train leaves at eleven."
        },
        {
          "es": "La última vez el café estaba malo.",
          "en": "Last time the coffee was bad."
        }
      ]
    },
    {
      "conceptId": "malo",
      "word": "malo",
      "meaning": "Bad.",
      "note": "Malo becomes mal before a masculine singular noun: mal tiempo.",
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
      "conceptId": "segundo",
      "word": "segundo",
      "meaning": "Second.",
      "note": "Segundo can also mean a second of time.",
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
      "conceptId": "correcto",
      "word": "correcto",
      "meaning": "Correct. Right.",
      "examples": [
        {
          "es": "Está correcto.",
          "en": "It’s correct."
        },
        {
          "es": "La respuesta es correcta.",
          "en": "The answer is correct."
        },
        {
          "es": "Sí, es correcto.",
          "en": "Yes, that’s correct."
        }
      ]
    },
    {
      "conceptId": "bonito",
      "word": "bonito",
      "meaning": "Pretty.",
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
      "conceptId": "proximo",
      "word": "próximo",
      "meaning": "Next.",
      "note": "Próximo usually comes before the noun.",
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
      "conceptId": "perfecto",
      "word": "perfecto",
      "meaning": "Perfect.",
      "note": "In a shop or cafe, el trato can mean the way they treated you.",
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
      "conceptId": "tranquilo",
      "word": "tranquilo",
      "meaning": "Calm.",
      "note": "Tranquilo can also mean don’t worry.",
      "examples": [
        {
          "es": "El lugar está tranquilo.",
          "en": "The place is calm."
        },
        {
          "es": "Tranquilo, no pasa nada.",
          "en": "Don’t worry, it’s fine."
        },
        {
          "es": "Ella está tranquila.",
          "en": "She is calm."
        },
        {
          "es": "Quédate tranquila.",
          "en": "Stay calm."
        }
      ]
    },
    {
      "conceptId": "hermoso",
      "word": "hermoso",
      "meaning": "Beautiful.",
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
      "conceptId": "junto",
      "word": "junto",
      "meaning": "Together.",
      "note": "Juntos means together. Junta is a meeting.",
      "examples": [
        {
          "es": "Vinimos juntos.",
          "en": "We came together."
        },
        {
          "es": "Llegamos juntos.",
          "en": "We arrived together."
        },
        {
          "es": "Vamos juntos.",
          "en": "Let’s go together."
        }
      ]
    }
  ],
  "14": [
    {
      "conceptId": "negro",
      "word": "negro",
      "meaning": "Black.",
      "note": "Colors follow the noun and agree.",
      "examples": [
        {
          "es": "Quiero la camisa negra.",
          "en": "I want the black shirt."
        },
        {
          "es": "Tengo un carro negro.",
          "en": "I have a black car."
        },
        {
          "es": "El carro es negro.",
          "en": "The car is black."
        }
      ]
    },
    {
      "conceptId": "blanco",
      "word": "blanco",
      "meaning": "White.",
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
      "conceptId": "rojo",
      "word": "rojo",
      "meaning": "Red.",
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
      "conceptId": "largo",
      "word": "largo",
      "meaning": "Long.",
      "note": "Largo is length. Height uses alto.",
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
      "conceptId": "especial",
      "word": "especial",
      "meaning": "Special.",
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
      "conceptId": "interesante",
      "word": "interesante",
      "meaning": "Interesting.",
      "examples": [
        {
          "es": "El libro está interesante.",
          "en": "The book is interesting."
        },
        {
          "es": "Es una pregunta interesante.",
          "en": "It’s an interesting question."
        }
      ]
    },
    {
      "conceptId": "pobre",
      "word": "pobre",
      "meaning": "Poor.",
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
      "conceptId": "peor",
      "word": "peor",
      "meaning": "Worse. Worst.",
      "note": "Mejor is better.",
      "examples": [
        {
          "es": "Hoy el café está peor.",
          "en": "Today the coffee is worse."
        },
        {
          "es": "Este café está peor que el de ayer.",
          "en": "This coffee is worse than yesterday’s."
        },
        {
          "es": "Esto es peor de lo que pensé.",
          "en": "This is worse than I thought."
        }
      ]
    },
    {
      "conceptId": "abierto",
      "word": "abierto",
      "meaning": "Open.",
      "note": "Estar abierta: the store is open right now.",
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
      "conceptId": "cerrado",
      "word": "cerrado",
      "meaning": "Closed.",
      "examples": [
        {
          "es": "A las ocho está cerrada.",
          "en": "At eight it’s closed."
        },
        {
          "es": "La puerta está cerrada.",
          "en": "The door is closed."
        },
        {
          "es": "El banco ya está cerrado.",
          "en": "The bank is already closed."
        }
      ]
    },
    {
      "conceptId": "duro",
      "word": "duro",
      "meaning": "Hard.",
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
      "conceptId": "lindo",
      "word": "lindo",
      "meaning": "Pretty. Lovely.",
      "note": "Lindo is very common in Mexico.",
      "examples": [
        {
          "es": "Qué vestido tan lindo.",
          "en": "What a pretty dress."
        },
        {
          "es": "Qué día tan lindo.",
          "en": "What a lovely day."
        },
        {
          "es": "Qué casa tan linda.",
          "en": "What a pretty house."
        }
      ]
    }
  ],
  "15": [
    {
      "conceptId": "divertido",
      "word": "divertido",
      "meaning": "Fun.",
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
      ],
      "note": "Divertida matches película."
    },
    {
      "conceptId": "gracioso",
      "word": "gracioso",
      "meaning": "Funny.",
      "examples": [
        {
          "es": "Mi hermano es gracioso.",
          "en": "My brother is funny."
        },
        {
          "es": "Mi hermana es graciosa.",
          "en": "My sister is funny."
        }
      ],
      "note": "Gracioso is the person who makes you laugh."
    },
    {
      "conceptId": "amable",
      "word": "amable",
      "meaning": "Kind.",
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
      "conceptId": "inteligente",
      "word": "inteligente",
      "meaning": "Smart.",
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
      "conceptId": "horrible",
      "word": "horrible",
      "meaning": "Horrible.",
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
      "conceptId": "terrible",
      "word": "terrible",
      "meaning": "Terrible.",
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
      "conceptId": "excelente",
      "word": "excelente",
      "meaning": "Excellent.",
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
      "conceptId": "fantastico",
      "word": "fantástico",
      "meaning": "Fantastic.",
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
      "conceptId": "maravilloso",
      "word": "maravilloso",
      "meaning": "Wonderful.",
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
      "conceptId": "siguiente",
      "word": "siguiente",
      "meaning": "Next. Following.",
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
      ],
      "note": "Siguiente usually comes before the noun."
    },
    {
      "conceptId": "agradable",
      "word": "agradable",
      "meaning": "Pleasant.",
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
      "conceptId": "simple",
      "word": "simple",
      "meaning": "Simple.",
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
      "conceptId": "precioso",
      "word": "precioso",
      "meaning": "Lovely.",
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
      "conceptId": "tonto",
      "word": "tonto",
      "meaning": "Silly.",
      "examples": [
        {
          "es": "No seas tonto.",
          "en": "Don’t be silly."
        },
        {
          "es": "No seas tonta.",
          "en": "Don’t be silly."
        }
      ],
      "note": "Tonto is blunt."
    },
    {
      "conceptId": "preparado",
      "word": "preparado",
      "meaning": "Prepared. Ready.",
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
      ],
      "note": "Estar preparado means ready."
    }
  ],
  "16": [
    {
      "conceptId": "muerto",
      "word": "muerto",
      "meaning": "Dead. Exhausted.",
      "examples": [
        {
          "es": "Estoy muerto de cansancio.",
          "en": "I’m dead tired."
        },
        {
          "es": "Estoy muerta de cansancio.",
          "en": "I’m dead tired."
        }
      ],
      "note": "Estoy muerto de cansancio means I’m exhausted."
    },
    {
      "conceptId": "querido",
      "word": "querido",
      "meaning": "Dear.",
      "examples": [
        {
          "es": "Querida Ana, gracias por esperar.",
          "en": "Dear Ana, thanks for waiting."
        },
        {
          "es": "Querido Luis, gracias por venir.",
          "en": "Dear Luis, thanks for coming."
        }
      ],
      "note": "Querida opens a note to a woman."
    },
    {
      "conceptId": "verdadero",
      "word": "verdadero",
      "meaning": "True. Real.",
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
      "conceptId": "capaz",
      "word": "capaz",
      "meaning": "Able. Capable.",
      "examples": [
        {
          "es": "Ella es capaz de hacerlo.",
          "en": "She is able to do it."
        },
        {
          "es": "Soy capaz de hacerlo solo.",
          "en": "I’m able to do it myself."
        }
      ],
      "note": "Capaz de + infinitive."
    },
    {
      "conceptId": "peligroso",
      "word": "peligroso",
      "meaning": "Dangerous.",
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
      "conceptId": "perdido",
      "word": "perdido",
      "meaning": "Lost.",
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
      "conceptId": "equivocado",
      "word": "equivocado",
      "meaning": "Wrong. Mistaken.",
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
      "conceptId": "falso",
      "word": "falso",
      "meaning": "False. Fake.",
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
      "conceptId": "orgulloso",
      "word": "orgulloso",
      "meaning": "Proud.",
      "examples": [
        {
          "es": "Estoy orgulloso de ti.",
          "en": "I’m proud of you."
        },
        {
          "es": "Estoy orgullosa de ti.",
          "en": "I’m proud of you."
        }
      ],
      "note": "Orgulloso de."
    },
    {
      "conceptId": "propio",
      "word": "propio",
      "meaning": "Own.",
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
      ],
      "note": "Propio usually comes before the noun."
    },
    {
      "conceptId": "humano",
      "word": "humano",
      "meaning": "Human.",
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
      "conceptId": "oficial",
      "word": "oficial",
      "meaning": "Official.",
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
      "conceptId": "publico",
      "word": "público",
      "meaning": "Public.",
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
      "conceptId": "estupido",
      "word": "estúpido",
      "meaning": "Stupid.",
      "examples": [
        {
          "es": "Fue un error estúpido.",
          "en": "It was a stupid mistake."
        },
        {
          "es": "No seas estúpida.",
          "en": "Don’t be stupid."
        }
      ],
      "note": "Estúpido is blunt."
    },
    {
      "conceptId": "idiota",
      "word": "idiota",
      "meaning": "Idiotic.",
      "examples": [
        {
          "es": "Qué comentario tan idiota.",
          "en": "What an idiotic comment."
        },
        {
          "es": "No seas idiota.",
          "en": "Don’t be an idiot."
        }
      ],
      "note": "Idiota is blunt."
    }
  ],
  "17": [
    {
      "conceptId": "hola",
      "word": "hola",
      "meaning": "Hi.",
      "examples": [
        {
          "es": "Hola, buenos días.",
          "en": "Hi, good morning."
        },
        {
          "es": "Hola, ¿cómo estás?",
          "en": "Hi, how are you?"
        },
        {
          "es": "Hola, buen día.",
          "en": "Hi, good morning."
        }
      ]
    },
    {
      "conceptId": "ocupado",
      "word": "ocupado",
      "meaning": "Busy.",
      "examples": [
        {
          "es": "Mi hermano está ocupado.",
          "en": "My brother is busy."
        },
        {
          "es": "Hoy está ocupado.",
          "en": "He’s busy today."
        },
        {
          "es": "Estoy ocupada hoy.",
          "en": "I’m busy today."
        }
      ]
    },
    {
      "conceptId": "carro",
      "word": "carro",
      "meaning": "Car.",
      "examples": [
        {
          "es": "Busco el carro.",
          "en": "I’m looking for the car."
        },
        {
          "es": "El carro está afuera.",
          "en": "The car is outside."
        },
        {
          "es": "Voy en carro.",
          "en": "I’m going by car."
        }
      ]
    },
    {
      "conceptId": "seguro",
      "word": "seguro",
      "meaning": "Sure, or safe.",
      "examples": [
        {
          "es": "El barrio es seguro.",
          "en": "The neighborhood is safe."
        },
        {
          "es": "Estoy seguro.",
          "en": "I’m sure."
        },
        {
          "es": "Estoy seguro de que sí.",
          "en": "I’m sure of it."
        },
        {
          "es": "Estoy segura de que sí.",
          "en": "I’m sure of it."
        }
      ],
      "note": "Ser seguro is safe. Estar seguro is sure."
    },
    {
      "conceptId": "familia",
      "word": "familia",
      "meaning": "Family.",
      "examples": [
        {
          "es": "Mi familia llega pronto.",
          "en": "My family arrives soon."
        },
        {
          "es": "Mi familia llega el domingo.",
          "en": "My family arrives on Sunday."
        },
        {
          "es": "Voy a ver a mi familia.",
          "en": "I’m going to see my family."
        }
      ]
    },
    {
      "conceptId": "por-favor",
      "word": "por favor",
      "meaning": "Please.",
      "examples": [
        {
          "es": "¿Me ayudas, por favor?",
          "en": "Can you help me, please?"
        },
        {
          "es": "¿Me pasas la sal, por favor?",
          "en": "Can you pass me the salt, please?"
        },
        {
          "es": "Un café, por favor.",
          "en": "A coffee, please."
        }
      ]
    },
    {
      "conceptId": "comida",
      "word": "comida",
      "meaning": "Food, or a meal.",
      "examples": [
        {
          "es": "La comida está adentro.",
          "en": "The food is inside."
        },
        {
          "es": "La comida está en la mesa.",
          "en": "The food is on the table."
        },
        {
          "es": "¿Ya está la comida?",
          "en": "Is the food ready yet?"
        }
      ]
    },
    {
      "conceptId": "adios",
      "word": "adiós",
      "meaning": "Goodbye.",
      "examples": [
        {
          "es": "Suerte. Adiós.",
          "en": "Good luck. Bye."
        },
        {
          "es": "Adiós, nos vemos.",
          "en": "Bye, see you."
        },
        {
          "es": "Adiós, que te vaya bien.",
          "en": "Goodbye, take care."
        }
      ]
    },
    {
      "conceptId": "nuevo",
      "word": "Nuevo",
      "meaning": "New.",
      "note": "Nuevo usually follows the noun: un celular nuevo. Before the noun it can mean another one.",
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
        }
      ]
    },
    {
      "conceptId": "importante",
      "word": "Importante",
      "meaning": "Important.",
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
      "conceptId": "encontrar",
      "word": "Encontrar",
      "meaning": "To find.",
      "note": "The stem changes: encuentro, encuentras, encuentra.",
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
      "conceptId": "preocupado",
      "word": "Preocupado",
      "meaning": "Worried.",
      "note": "Estar preocupado is the feeling. Preocuparse por is the verb, already in lesson 22.",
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
      "conceptId": "madre",
      "word": "Madre",
      "meaning": "Mother.",
      "note": "Madre is a bit careful. At home people say mamá.",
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
          "es": "Mi madre viene el domingo.",
          "en": "My mother comes on Sunday."
        }
      ]
    },
    {
      "conceptId": "decir",
      "word": "Decir",
      "meaning": "To say, or to tell.",
      "note": "Decir is irregular: digo, dices, dice. Dime is tell me.",
      "examples": [
        {
          "es": "Dime qué pasó.",
          "en": "Tell me what happened."
        },
        {
          "es": "Digo la verdad.",
          "en": "I tell the truth."
        }
      ]
    },
    {
      "conceptId": "demasiado",
      "word": "Demasiado",
      "meaning": "Too. Too much.",
      "note": "Demasiado caliente is too hot. Muy caliente is very hot.",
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
          "es": "Está demasiado lejos.",
          "en": "It’s too far."
        }
      ]
    },
    {
      "conceptId": "tienda",
      "word": "Tienda",
      "meaning": "Store.",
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
          "es": "La tienda cierra pronto.",
          "en": "The store closes soon."
        }
      ]
    },
    {
      "conceptId": "claro",
      "word": "Claro",
      "meaning": "Sure. Of course.",
      "note": "Claro is the everyday yes. Claro que sí is warmer. It is not only the adjective clear.",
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
    }
  ],
  "18": [
    {
      "conceptId": "por-vs-para",
      "word": "Por vs. para",
      "meaning": "Two prepositions with different jobs, even when English uses “for” for both.",
      "decision": "Name the job before you choose: por gives the price, cause, route, or duration; para gives the destination, deadline, recipient, or purpose.",
      "note": "Same place, different job.",
      "examples": [
        {
          "es": "Salgo para el parque.",
          "en": "I’m leaving for the park."
        },
        {
          "es": "Camino por el parque.",
          "en": "I walk through the park."
        }
      ],
      "related": []
    },
    {
      "conceptId": "por",
      "word": "por",
      "meaning": "Marks an exchange, a cause, a route, or a length of time.",
      "decision": "Choose por when you can say “in exchange for,” “because of,” “through or by,” or “for this long.”",
      "note": "Two ways to hear “for”: money in exchange for the tickets, and thanks because someone waited.",
      "examples": [
        {
          "es": "Pagué cien pesos por los boletos.",
          "en": "I paid a hundred pesos for the tickets."
        },
        {
          "es": "Gracias por la espera.",
          "en": "Thanks for waiting."
        }
      ],
      "related": [
        {
          "conceptId": "por-exchange",
          "form": "por — exchange",
          "meaning": "The price paid or what you get in return.",
          "note": "Use por for the price or what you give or get in exchange. Use para for the person who receives it.",
          "examples": [
            {
              "es": "Lo compré por cien pesos.",
              "en": "I bought it for a hundred pesos."
            },
            {
              "es": "Pagué cien pesos por los boletos.",
              "en": "I paid a hundred pesos for the tickets."
            },
            {
              "es": "Compré dos boletos para Ana.",
              "en": "I bought two tickets for Ana."
            }
          ]
        },
        {
          "conceptId": "por-cause",
          "form": "por — cause",
          "meaning": "The reason something happens or the reason you’re thanking someone.",
          "note": "Choose por if you’re answering “What prompted it?”",
          "examples": [
            {
              "es": "Gracias por la espera.",
              "en": "Thanks for waiting."
            },
            {
              "es": "Gracias por la paciencia.",
              "en": "Thank you for your patience."
            },
            {
              "es": "Cambiamos la fecha por la lluvia.",
              "en": "We changed the date because of the rain."
            },
            {
              "es": "Cambiamos la fecha para comer en el parque.",
              "en": "We changed the date to eat in the park."
            }
          ]
        },
        {
          "conceptId": "por-through",
          "form": "por — through or by",
          "meaning": "The place you pass through, walk around, or stop by.",
          "note": "With pasar, por names the place you pass through or stop by. The stop can be intentional. Salí para el banco says where you headed.",
          "examples": [
            {
              "es": "Camino por el parque.",
              "en": "I walk through the park."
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
              "es": "Salgo para el parque.",
              "en": "I’m leaving for the park."
            }
          ]
        },
        {
          "conceptId": "por-duration",
          "form": "por — duration",
          "meaning": "How long something lasts.",
          "note": "Choose por when you’re measuring a stretch of time, not naming a due date. In everyday speech you can often leave por out: Esperé dos horas. — I waited two hours.",
          "examples": [
            {
              "es": "Me quedé en casa por dos horas.",
              "en": "I stayed home for two hours."
            },
            {
              "es": "Esperé por dos horas.",
              "en": "I waited for two hours."
            },
            {
              "es": "Los boletos tienen que estar listos para el viernes.",
              "en": "The tickets have to be ready by Friday."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "para",
      "word": "para",
      "meaning": "Marks a destination, a deadline, a recipient, or a purpose.",
      "decision": "Choose para when you can point to a target: where it’s headed, when it’s due, who it’s for, or what it’s meant to accomplish.",
      "note": "Two targets in the same conversation: a date for the payment and a person for the receipt.",
      "examples": [
        {
          "es": "El segundo pago es para el viernes.",
          "en": "The second payment is due Friday."
        },
        {
          "es": "El recibo es para mi amigo.",
          "en": "The receipt is for my friend."
        }
      ],
      "related": [
        {
          "conceptId": "para-destination",
          "form": "para — destination",
          "meaning": "The place you’re headed.",
          "note": "Choose para if the place is your destination, not part of the route.",
          "examples": [
            {
              "es": "Salgo para el parque.",
              "en": "I’m leaving for the park."
            },
            {
              "es": "Salgo para el banco.",
              "en": "I’m heading to the bank."
            },
            {
              "es": "Camino por el parque.",
              "en": "I walk through the park."
            }
          ]
        },
        {
          "conceptId": "para-deadline",
          "form": "para — deadline",
          "meaning": "When something is due or needs to be ready.",
          "note": "Choose para when you’re answering “By when?” rather than “For how long?”",
          "examples": [
            {
              "es": "El segundo pago es para el viernes.",
              "en": "The second payment is due Friday."
            },
            {
              "es": "Los boletos tienen que estar listos para el viernes.",
              "en": "The tickets have to be ready by Friday."
            },
            {
              "es": "Me quedé en casa por dos horas.",
              "en": "I stayed home for two hours."
            }
          ]
        },
        {
          "conceptId": "para-recipient",
          "form": "para — recipient",
          "meaning": "The person or group something is intended for.",
          "note": "Choose para if you’re answering “Who gets it?” or, with trabajar, “Who do you work for?”",
          "examples": [
            {
              "es": "El recibo es para mi amigo.",
              "en": "The receipt is for my friend."
            },
            {
              "es": "Esto es para mis amigos.",
              "en": "This is for my friends."
            },
            {
              "es": "Compré dos boletos para Ana.",
              "en": "I bought two tickets for Ana."
            },
            {
              "es": "Trabajo para mi empresa.",
              "en": "I work for my company."
            },
            {
              "es": "Lo compré por cien pesos.",
              "en": "I bought it for a hundred pesos."
            }
          ]
        },
        {
          "conceptId": "para-purpose",
          "form": "para — purpose",
          "meaning": "What you want an action to accomplish.",
          "note": "Choose para + infinitive when you can say “in order to” and the same person does both actions.",
          "examples": [
            {
              "es": "Cambiamos la fecha para comer en el parque.",
              "en": "We changed the date to eat in the park."
            },
            {
              "es": "Pasé por el banco para sacar efectivo.",
              "en": "I stopped by the bank to get cash."
            },
            {
              "es": "Cambiamos la fecha por la lluvia.",
              "en": "We changed the date because of the rain."
            }
          ]
        }
      ]
    }
  ],
  "19": [
    {
      "conceptId": "preterite",
      "word": "preterite",
      "meaning": "One completed event.",
      "note": "Use the preterite when the action starts and ends in the story: last night, at eleven, yesterday.",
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
        }
      ]
    },
    {
      "conceptId": "imperfect",
      "word": "imperfect",
      "meaning": "Background, a scene, or a habit.",
      "note": "The imperfect paints what was already true: a habit, a scene, or knowledge that was already there.",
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
        }
      ]
    },
    {
      "conceptId": "supe",
      "word": "supe",
      "meaning": "The moment you found out.",
      "note": "Supe is the click of finding out. Sabía is knowledge you already had before that moment.",
      "examples": [
        {
          "es": "Supe la noticia ayer.",
          "en": "I found out the news yesterday."
        },
        {
          "es": "Cuando supe, ya era tarde.",
          "en": "When I found out, it was already late."
        }
      ],
      "related": [
        {
          "conceptId": "sabia",
          "form": "sabía",
          "meaning": "Knowledge you already had.",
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
        }
      ]
    },
    {
      "conceptId": "apenas",
      "word": "Apenas",
      "meaning": "Barely / just.",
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
      "conceptId": "supe-vs-sabia",
      "word": "Supe vs. sabía",
      "meaning": "Already knew vs. found out.",
      "note": "Sabía is knowledge you already had. Supe is the moment the news arrived.",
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
        }
      ]
    }
  ],
  "20": [
    {
      "conceptId": "verse",
      "word": "verse",
      "meaning": "How you look.",
      "note": "Use verse for appearance in the moment: tired, older in this light, good today. It is not who you resemble.",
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
        }
      ],
      "related": [
        {
          "conceptId": "como-me-veo",
          "form": "¿Cómo me veo?",
          "meaning": "How do I look?",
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
          "conceptId": "se-ve-que",
          "form": "se ve que…",
          "meaning": "It’s obvious that… / you can tell that…",
          "note": "This is not a literal “it sees that.” In casual Mexican Spanish, prefer it over es obvio que.",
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
          "conceptId": "con-feature",
          "form": "con + feature",
          "meaning": "After con, skip the article.",
          "note": "Say con barba or con gafas for a general look. Keep the article only when you mean one specific item.",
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
        }
      ]
    },
    {
      "conceptId": "parecer",
      "word": "parecer",
      "meaning": "How you seem.",
      "note": "Parecer is an impression, and the impression can be wrong. Pareces cansado is a vibe, not a family resemblance.",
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
        }
      ],
      "related": [
        {
          "conceptId": "parece-que",
          "form": "parece que…",
          "meaning": "It looks like… / it seems that…",
          "note": "Use this for a prediction or a general impression, such as weather or what someone is about to do.",
          "examples": [
            {
              "es": "Parece que va a llover.",
              "en": "It looks like it’s going to rain."
            },
            {
              "es": "Parece que ya llegaron.",
              "en": "It looks like they already arrived."
            }
          ]
        },
        {
          "conceptId": "parece-mentira-que",
          "form": "parece mentira que…",
          "meaning": "It seems unreal that… Often with the subjunctive.",
          "note": "This is stronger than parece que. It marks disbelief that something is already true.",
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
        }
      ]
    },
    {
      "conceptId": "parecerse-a",
      "word": "parecerse a",
      "meaning": "Who you resemble.",
      "note": "Use parecerse a with a person. Me parezco a mi papá is family resemblance, not a mood.",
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
    }
  ],
  "21": [
    {
      "conceptId": "quise",
      "word": "quise",
      "meaning": "I wanted to, referring to a specific past occasion or period.",
      "note": "Quise is the preterite of querer. It looks at that wanting as a whole, whether it lasted a moment or longer. It can imply an attempt, but it does not guarantee one. If you need to say you tried, intenté is more precise.",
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
      ],
      "related": [
        {
          "conceptId": "no-quise",
          "form": "no quise",
          "meaning": "I didn’t want to, often implying a decision not to do something.",
          "note": "The preterite presents that unwillingness as a whole, whether it lasted a moment or years. It does not always mean a hard refusal. No quise molestarte is I didn’t mean to bother you.",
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
        }
      ]
    },
    {
      "conceptId": "queria",
      "word": "quería",
      "meaning": "I wanted to, describing a past desire without emphasizing when it began or ended.",
      "note": "Quería is the imperfect of querer. You can still act on that desire: Quería vivir en México, así que me mudé. The contrast with quise is preterite versus imperfect, not tried versus wanted.",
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
        }
      ],
      "related": [
        {
          "conceptId": "no-queria",
          "form": "no quería",
          "meaning": "I didn’t want to, describing how I felt at the time.",
          "note": "No quería describes how you felt then. No quise presents that unwillingness as a completed whole.",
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
        }
      ]
    },
    {
      "conceptId": "mudarse",
      "word": "mudarse",
      "meaning": "To move residence.",
      "note": "Mudarse a names the destination. Mudarse de names the place you are leaving.",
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
      "conceptId": "apartar",
      "word": "apartar",
      "meaning": "To reserve or put a hold on something.",
      "note": "Apartar is common for holding a table or an apartment. Reservar is also everyday Mexican Spanish, especially for hotels, flights, and restaurants.",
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
      ],
      "related": [
        {
          "conceptId": "reservar",
          "form": "reservar",
          "meaning": "To reserve.",
          "note": "In Mexico both reservar and apartar work for a table. Hotels, flights, and many restaurants use reservar. The usual noun is reservación.",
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
          "conceptId": "reservacion",
          "form": "reservación",
          "meaning": "Reservation.",
          "note": "In Mexico the everyday noun is reservación. Reserva is also understood.",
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
        }
      ]
    },
    {
      "conceptId": "departamento",
      "word": "Departamento",
      "meaning": "Apartment.",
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
      "conceptId": "quise-vs-queria",
      "word": "Quise vs. quería",
      "meaning": "A specific past occasion or period vs. a past desire without emphasizing when it began or ended.",
      "note": "Quise is preterite. Quería is imperfect. The contrast is not tried versus wanted.",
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
        }
      ]
    },
    {
      "conceptId": "elevador",
      "word": "Elevador",
      "meaning": "Elevator.",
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
      "conceptId": "renta",
      "word": "Renta",
      "meaning": "Rent.",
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
      "conceptId": "past-perfect",
      "word": "Había + participle",
      "meaning": "The earlier past, before another past moment.",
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
        }
      ]
    },
    {
      "conceptId": "contestar",
      "word": "Contestar",
      "meaning": "To answer.",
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
        }
      ]
    }
  ],
  "22": [
    {
      "conceptId": "decidir",
      "word": "decidir",
      "meaning": "To decide. Follow it with a bare infinitive.",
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
        }
      ]
    },
    {
      "conceptId": "intentar",
      "word": "intentar",
      "meaning": "To try. Follow it with a bare infinitive, no a.",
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
        }
      ]
    },
    {
      "conceptId": "dejar-de",
      "word": "dejar de",
      "meaning": "To stop doing something.",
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
      "conceptId": "pensar-en",
      "word": "pensar en",
      "meaning": "To think about doing something.",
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
      "conceptId": "acabar-de",
      "word": "acabar de",
      "meaning": "To have just done something.",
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
      "conceptId": "vale-la-pena",
      "word": "vale la pena",
      "meaning": "It’s worth doing. Follow it with an infinitive.",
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
        }
      ]
    },
    {
      "conceptId": "terminar-de",
      "word": "Terminar de + infinitive",
      "meaning": "To finish doing something.",
      "note": "Terminar de + infinitive means to finish. Terminar + gerund means to end up.",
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
      "conceptId": "preocuparse-por",
      "word": "Preocuparse por",
      "meaning": "To worry about.",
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
    }
  ],
  "23": [
    {
      "conceptId": "object-pronouns",
      "word": "object pronouns",
      "meaning": "They stand in for the person or thing. Put them before a conjugated verb, or attach them to an infinitive.",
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
        }
      ],
      "related": [
        {
          "conceptId": "double-object-pronouns",
          "form": "me lo / te lo / se lo",
          "meaning": "Indirect pronoun first, then direct.",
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
            }
          ]
        }
      ]
    },
    {
      "conceptId": "enterarse-de",
      "word": "enterarse de",
      "meaning": "To find out about something.",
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
      "conceptId": "caer-bien",
      "word": "caer bien",
      "meaning": "To like someone’s vibe.",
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
      "conceptId": "terminar-con",
      "word": "terminar con",
      "meaning": "To break up with someone.",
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
      "conceptId": "extranar",
      "word": "Extrañar",
      "meaning": "To miss someone.",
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
    }
  ],
  "24": [
    {
      "conceptId": "ponerse",
      "word": "ponerse",
      "meaning": "A feeling that comes over you.",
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
        }
      ]
    },
    {
      "conceptId": "enojarse",
      "word": "enojarse",
      "meaning": "To get angry. Use con or por to name the trigger.",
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
        }
      ]
    },
    {
      "conceptId": "esperar-que",
      "word": "esperar que",
      "meaning": "To hope that. The next verb is subjunctive.",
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
      "conceptId": "me-da-gusto-que",
      "word": "me da gusto que",
      "meaning": "I’m glad that. The next verb is subjunctive.",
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
      "conceptId": "sentir-temer-que",
      "word": "sentir / temer que",
      "meaning": "Sorry that / afraid that. The next verb is subjunctive.",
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
      "conceptId": "cita",
      "word": "Cita",
      "meaning": "Appointment.",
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
        }
      ]
    }
  ],
  "25": [
    {
      "conceptId": "verse",
      "word": "verse",
      "meaning": "How you look. Review from lesson 20.",
      "examples": [
        {
          "es": "Te ves bien.",
          "en": "You look good."
        },
        {
          "es": "Se ve que dormiste mal.",
          "en": "It’s obvious you slept badly."
        },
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
          "es": "Me veo cansado.",
          "en": "I look tired."
        }
      ]
    },
    {
      "conceptId": "quise-vs-queria",
      "word": "quise / quería",
      "meaning": "A specific past occasion or period vs. a past desire without emphasizing when it began or ended.",
      "note": "Quise is preterite. Quería is imperfect. Quise mudarme can mean I wanted to move, and sometimes that I tried. Quería un lugar con luz is what you wanted, even if you later acted on it.",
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
          "es": "Quería un departamento con luz.",
          "en": "I wanted an apartment with light."
        }
      ]
    },
    {
      "conceptId": "decidir-vale-la-pena",
      "word": "decidir / vale la pena",
      "meaning": "A decision, or something worth doing. Both take an infinitive.",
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
      "conceptId": "supe-vs-sabia",
      "word": "sabía / supe",
      "meaning": "Already knew vs. found out.",
      "note": "Sabía is knowledge you already had. Supe is the moment the news arrived.",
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
          "es": "Supe la hora ayer.",
          "en": "I found out the time yesterday."
        }
      ]
    },
    {
      "conceptId": "apenas",
      "word": "Apenas",
      "meaning": "Barely / just.",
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
      "conceptId": "intentar",
      "word": "Intentar + infinitive",
      "meaning": "To try. Follow it with a bare infinitive, no a.",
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
          "es": "Intento hablar mejor.",
          "en": "I'm trying to speak better."
        }
      ]
    }
  ],
  "26": [
    {
      "conceptId": "salir",
      "word": "salir",
      "meaning": "How something turned out.",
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
        }
      ]
    },
    {
      "conceptId": "pasarla",
      "word": "pasarla",
      "meaning": "To have a good or bad time.",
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
      "conceptId": "future-in-the-past",
      "word": "pensé que iba a…",
      "meaning": "A past expectation. Use iba a, not vaya a.",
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
        }
      ]
    },
    {
      "conceptId": "perder",
      "word": "perder",
      "meaning": "To miss a bus or flight.",
      "examples": [
        {
          "es": "Perdimos el camión.",
          "en": "We missed the bus."
        },
        {
          "es": "Perdí el vuelo.",
          "en": "I missed the flight."
        }
      ]
    },
    {
      "conceptId": "mejor-de-lo-que-esperaba",
      "word": "Mejor de lo que esperaba",
      "meaning": "Better than I expected.",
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
      "conceptId": "conocer-a",
      "word": "Conocer a",
      "meaning": "To meet someone.",
      "note": "Use a before a person you meet.",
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
      "conceptId": "al-final",
      "word": "Al final",
      "meaning": "In the end.",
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
        }
      ]
    }
  ],
  "27": [
    {
      "conceptId": "affirmative-commands",
      "word": "affirmative commands",
      "meaning": "Attach the pronoun to the command.",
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
        }
      ]
    },
    {
      "conceptId": "negative-commands",
      "word": "negative commands",
      "meaning": "Put the pronoun before the verb.",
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
      "conceptId": "pidele-que",
      "word": "pídele que",
      "meaning": "Ask someone to do something. The next verb is subjunctive.",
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
      "conceptId": "polite-request",
      "word": "Polite request",
      "meaning": "A present-tense request that stays polite.",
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
      "conceptId": "sin-chile",
      "word": "Sin chile",
      "meaning": "Without chili.",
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
    }
  ],
  "28": [
    {
      "conceptId": "doler",
      "word": "doler",
      "meaning": "The body part is the subject. Singular duele, plural duelen.",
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
      "conceptId": "tener-fiebre-tos",
      "word": "tener fiebre / tos",
      "meaning": "To have a fever or a cough.",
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
      "conceptId": "querer-que",
      "word": "querer que",
      "meaning": "What you want someone else to do. The next verb is subjunctive.",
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
        }
      ]
    },
    {
      "conceptId": "nada-grave",
      "word": "No es nada grave",
      "meaning": "It's nothing serious.",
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
    }
  ],
  "29": [
    {
      "conceptId": "seguir",
      "word": "seguir",
      "meaning": "Still doing something. Follow it with a gerund.",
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
        }
      ]
    },
    {
      "conceptId": "tardar-en",
      "word": "tardar en",
      "meaning": "To take a while to do something.",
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
      "conceptId": "acabar-de",
      "word": "acabar de",
      "meaning": "To have just done something.",
      "examples": [
        {
          "es": "Acabo de mandar el archivo.",
          "en": "I just sent the file."
        },
        {
          "es": "Acabo de colgar.",
          "en": "I just hung up."
        },
        {
          "es": "Acabo de terminar de trabajar.",
          "en": "I just finished working."
        },
        {
          "es": "Acaban de firmar el contrato.",
          "en": "They just signed the contract."
        }
      ]
    },
    {
      "conceptId": "mandar-correo",
      "word": "Mandar el correo",
      "meaning": "To send the email.",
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
      "conceptId": "estar-en-llamadas",
      "word": "Estar en llamadas",
      "meaning": "To be on calls.",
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
      "conceptId": "desde-casa",
      "word": "Desde casa",
      "meaning": "From home.",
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
      "conceptId": "object-pronouns",
      "word": "Object pronouns",
      "meaning": "They stand in for the person or thing. Put them before a conjugated verb, or attach them to an infinitive.",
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
          "es": "¿Puedes abrirlo en tu computadora?",
          "en": "Can you open it on your computer?"
        }
      ]
    }
  ],
  "30": [
    {
      "conceptId": "tener-que",
      "word": "tener que",
      "meaning": "A personal must.",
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
      "conceptId": "hay-que",
      "word": "hay que",
      "meaning": "An impersonal you-have-to.",
      "examples": [
        {
          "es": "Hay que llevar el pasaporte.",
          "en": "You have to bring your passport."
        },
        {
          "es": "Hay que pagar en el banco.",
          "en": "You have to pay at the bank."
        }
      ]
    },
    {
      "conceptId": "deber",
      "word": "deber",
      "meaning": "Must or should.",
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
      "conceptId": "necesitar",
      "word": "necesitar",
      "meaning": "A concrete need.",
      "examples": [
        {
          "es": "Necesito un comprobante de domicilio.",
          "en": "I need a proof of address."
        },
        {
          "es": "Necesito hablar contigo.",
          "en": "I need to talk to you."
        }
      ]
    },
    {
      "conceptId": "cita",
      "word": "Cita",
      "meaning": "Appointment.",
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
          "es": "La cita es antes del viernes.",
          "en": "The appointment is before Friday."
        }
      ]
    }
  ],
  "31": [
    {
      "conceptId": "aunque",
      "word": "aunque",
      "meaning": "Even if, or even though.",
      "note": "The mood tells the listener whether the situation is hypothetical or already true.",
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
        }
      ],
      "related": [
        {
          "conceptId": "aunque-subjunctive",
          "form": "aunque + subjunctive",
          "meaning": "Even if. The situation is hypothetical or set aside.",
          "note": "Aunque esté cansado treats tiredness as a possibility you are willing to ignore.",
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
          "conceptId": "aunque-indicative",
          "form": "aunque + indicative",
          "meaning": "Even though. The situation is a fact.",
          "note": "Aunque estoy cansado says you are tired right now, and you are still going.",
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
        }
      ]
    },
    {
      "conceptId": "por-si",
      "word": "por si",
      "meaning": "In case. The next verb is indicative.",
      "note": "Por si lo piden is a backup plan for something that might happen.",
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
        }
      ]
    },
    {
      "conceptId": "para-que",
      "word": "para que",
      "meaning": "So that. The next verb is subjunctive.",
      "note": "Para que names the purpose of the first action, and the next verb stays in the subjunctive.",
      "examples": [
        {
          "es": "Lo explico para que todos lo entiendan.",
          "en": "I explain it so that everyone understands it."
        },
        {
          "es": "Hablo claro para que me entiendas.",
          "en": "I speak clearly so that you understand me."
        }
      ]
    },
    {
      "conceptId": "rendirse",
      "word": "Rendirse",
      "meaning": "To give up.",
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
      "conceptId": "no-es-que",
      "word": "No es que",
      "meaning": "It’s not that. The next verb is subjunctive.",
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
        }
      ]
    }
  ],
  "32": [
    {
      "conceptId": "aunque",
      "word": "aunque",
      "meaning": "Even if. Review connector.",
      "examples": [
        {
          "es": "Aunque esté cansado, voy.",
          "en": "Even if I’m tired, I’m going."
        },
        {
          "es": "Aunque estoy cansado, voy.",
          "en": "Even though I’m tired, I’m going."
        }
      ]
    },
    {
      "conceptId": "tener-que",
      "word": "tener que",
      "meaning": "A personal obligation.",
      "examples": [
        {
          "es": "Tengo que pasar al doctor.",
          "en": "I have to stop by the doctor."
        },
        {
          "es": "Tengo que renovar mi residencia.",
          "en": "I have to renew my residency."
        },
        {
          "es": "Tienes que llegar temprano.",
          "en": "You have to arrive early."
        }
      ]
    },
    {
      "conceptId": "doler",
      "word": "doler",
      "meaning": "The body part is the subject.",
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
        }
      ]
    },
    {
      "conceptId": "pasarla",
      "word": "pasarla",
      "meaning": "To have a good time.",
      "examples": [
        {
          "es": "La pasamos bien.",
          "en": "We had a good time."
        },
        {
          "es": "La pasamos muy bien.",
          "en": "We had a great time."
        },
        {
          "es": "La pasé increíble en Oaxaca.",
          "en": "I had an amazing time in Oaxaca."
        }
      ]
    },
    {
      "conceptId": "perder",
      "word": "Perder",
      "meaning": "To miss a bus or flight.",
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
      "conceptId": "seguir",
      "word": "Seguir + gerund",
      "meaning": "Still doing something. Follow it with a gerund.",
      "examples": [
        {
          "es": "Sigo trabajando.",
          "en": "I’m still working."
        },
        {
          "es": "Siguen hablando del proyecto.",
          "en": "They’re still talking about the project."
        }
      ]
    },
    {
      "conceptId": "hay-que",
      "word": "Hay que",
      "meaning": "An impersonal you-have-to.",
      "examples": [
        {
          "es": "Hay que llevar el pasaporte.",
          "en": "You have to bring your passport."
        },
        {
          "es": "Hay que pagar en el banco.",
          "en": "You have to pay at the bank."
        }
      ]
    },
    {
      "conceptId": "affirmative-commands",
      "word": "Affirmative commands",
      "meaning": "Attach the pronoun to the command.",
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
          "es": "Tráeme la cuenta.",
          "en": "Bring me the check."
        }
      ]
    },
    {
      "conceptId": "para-que",
      "word": "Para que",
      "meaning": "So that. The next verb is subjunctive.",
      "note": "Para que names the purpose of the first action, and the next verb stays in the subjunctive.",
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
    }
  ],
  "33": [
    {
      "conceptId": "por-si",
      "word": "por si",
      "meaning": "In case. The next verb is indicative.",
      "note": "You already pack the sweater because the weather might turn.",
      "examples": [
        {
          "es": "Traigo un suéter por si refresca.",
          "en": "I’m bringing a sweater in case it cools off."
        },
        {
          "es": "Traigo efectivo por si no aceptan tarjetas.",
          "en": "I’m bringing cash in case they don’t accept cards."
        },
        {
          "es": "Traigo el contrato por si lo piden.",
          "en": "I’m bringing the contract in case they ask for it."
        },
        {
          "es": "Voy por si acaso.",
          "en": "I’m going just in case."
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
      "conceptId": "en-caso-de-que",
      "word": "en caso de que",
      "meaning": "In case / if. The next verb is subjunctive.",
      "note": "This is the more formal cousin of por si. The next verb stays in the subjunctive.",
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
      "conceptId": "quedar",
      "word": "quedar",
      "meaning": "To arrange to meet.",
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
      "conceptId": "llevarse-bien",
      "word": "Llevarse bien",
      "meaning": "To get along.",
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
      "conceptId": "pasarla",
      "word": "Pasarla",
      "meaning": "To have a good or bad time.",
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
    }
  ],
  "34": [
    {
      "conceptId": "accidental-se",
      "word": "accidental se",
      "meaning": "The thing is the subject. You are not the grammatical subject.",
      "note": "This construction says the mishap happened to you. Se me olvidaron las llaves puts the keys in charge of the verb.",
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
      ],
      "related": [
        {
          "conceptId": "se-me-olvido",
          "form": "se me olvidó / olvidaron",
          "meaning": "Match the verb to the thing: singular olvidó, plural olvidaron.",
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
          "conceptId": "se-me-hizo-tarde",
          "form": "se me hizo tarde",
          "meaning": "I ended up running late.",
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
          "conceptId": "no-se-me-ocurrio",
          "form": "no se me ocurrió",
          "meaning": "It didn’t occur to me.",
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
        }
      ]
    }
  ],
  "35": [
    {
      "conceptId": "ponerse",
      "word": "ponerse",
      "meaning": "A feeling or a short physical change.",
      "note": "Ponerse is the change that comes over you in the moment, like getting nervous in a meeting.",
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
          "es": "Me puse triste.",
          "en": "I got sad."
        }
      ]
    },
    {
      "conceptId": "volverse",
      "word": "volverse",
      "meaning": "A change in character. The participle is vuelto.",
      "note": "Volverse is a slower change in how someone is, not a one-meeting mood.",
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
      "conceptId": "hacerse",
      "word": "hacerse",
      "meaning": "A change in status or identity.",
      "note": "Hacerse is becoming something you were not: rich, famous, viral.",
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
      "conceptId": "convertirse-en",
      "word": "convertirse en",
      "meaning": "A transformation into something else.",
      "note": "Convertirse en is the thing turning into a different thing, like a hobby becoming a business.",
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
      "conceptId": "present-perfect",
      "word": "He + participle",
      "meaning": "Experience or a state up to now.",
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
        }
      ]
    }
  ],
  "36": [
    {
      "conceptId": "creo-que",
      "word": "creo que",
      "meaning": "I think that. Certainty takes the indicative.",
      "note": "If you are presenting the idea as your belief, keep the next verb in the indicative.",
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
      "conceptId": "no-creo-que",
      "word": "no creo que",
      "meaning": "I don’t think that. Doubt takes the subjunctive.",
      "note": "Negating the belief flips the next verb into the subjunctive.",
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
        }
      ]
    },
    {
      "conceptId": "dudar-que",
      "word": "dudar que",
      "meaning": "To doubt that. The next verb is subjunctive.",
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
      "conceptId": "es-verdad-que",
      "word": "Es verdad que",
      "meaning": "It's true that.",
      "note": "Es verdad que states a fact, so the next verb stays in the indicative. No creo que flips it to the subjunctive.",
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
      "conceptId": "parece-que",
      "word": "Parece que…",
      "meaning": "It looks like… / it seems that…",
      "note": "Use this for a prediction or a general impression, such as weather or what someone is about to do.",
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
    }
  ],
  "37": [
    {
      "conceptId": "imperfect",
      "word": "imperfect",
      "meaning": "How things used to be.",
      "examples": [
        {
          "es": "De niño vivíamos en un departamento chico.",
          "en": "As a kid we lived in a small apartment."
        },
        {
          "es": "Mi mamá cocinaba mientras yo hacía la tarea.",
          "en": "My mom would cook while I did homework."
        },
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
          "es": "Para entonces ya se reían.",
          "en": "By then they were already laughing."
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
      "conceptId": "preterite",
      "word": "preterite",
      "meaning": "The night or day something happened.",
      "examples": [
        {
          "es": "Un día se fue la luz.",
          "en": "One day the power went out."
        },
        {
          "es": "Esa noche no dormí.",
          "en": "That night I didn’t sleep."
        },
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
          "es": "En medio de la reunión, conté la historia.",
          "en": "In the middle of the meeting, I told the story."
        },
        {
          "es": "Ese día perdí el camión.",
          "en": "That day I missed the bus."
        }
      ]
    },
    {
      "conceptId": "terminar-gerund",
      "word": "terminar + gerund",
      "meaning": "How that stretch of time ended up.",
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
      "conceptId": "irse-la-luz",
      "word": "Se fue la luz",
      "meaning": "The power went out.",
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
    }
  ],
  "38": [
    {
      "conceptId": "present-perfect",
      "word": "he + participle",
      "meaning": "Experience or a state up to now.",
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
          "es": "He estado en Oaxaca.",
          "en": "I've been to Oaxaca."
        }
      ]
    },
    {
      "conceptId": "past-perfect",
      "word": "había + participle",
      "meaning": "The earlier past, before another past moment.",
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
          "es": "Ya habían vendido la mitad.",
          "en": "They had already sold half."
        },
        {
          "es": "No había venido antes.",
          "en": "I hadn't come before."
        }
      ]
    }
  ],
  "39": [
    {
      "conceptId": "future",
      "word": "voy a / future",
      "meaning": "A plan.",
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
      "conceptId": "conditional",
      "word": "conditional",
      "meaning": "What would happen. Hypothetical.",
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
      ],
      "related": [
        {
          "conceptId": "si-imperfect-subjunctive",
          "form": "si + imperfect subjunctive",
          "meaning": "If something were true, then the conditional.",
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
            }
          ]
        }
      ]
    },
    {
      "conceptId": "me-retiro",
      "word": "Retirarse",
      "meaning": "To retire.",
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
    }
  ],
  "40": [
    {
      "conceptId": "alguien-que",
      "word": "alguien que",
      "meaning": "When the person is not someone you already know, the clause takes the subjunctive.",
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
      ],
      "related": [
        {
          "conceptId": "con-quien-pueda",
          "form": "con quien pueda",
          "meaning": "With whom I can. Also subjunctive.",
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
        }
      ]
    },
    {
      "conceptId": "apenas",
      "word": "Apenas",
      "meaning": "Barely / just.",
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
    }
  ],
  "41": [
    {
      "conceptId": "polite-conditional",
      "word": "conditional",
      "meaning": "Softens a real request.",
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
      ],
      "related": [
        {
          "conceptId": "quisiera",
          "form": "quisiera",
          "meaning": "I’d like. Polite.",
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
        }
      ]
    },
    {
      "conceptId": "mover-reunion",
      "word": "Mover la reunión",
      "meaning": "To move a meeting.",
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
    }
  ],
  "42": [
    {
      "conceptId": "ustedes-commands",
      "word": "ustedes commands",
      "meaning": "Attach pronouns to affirmative commands. Put them first on negative commands.",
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
      "conceptId": "querer-que",
      "word": "querer que",
      "meaning": "What you want someone else to do. The next verb is subjunctive.",
      "examples": [
        {
          "es": "Quiero que lo cambien.",
          "en": "I want them to change it."
        },
        {
          "es": "Quiero que el doctor me revise.",
          "en": "I want the doctor to check me."
        },
        {
          "es": "Quiero que me revises.",
          "en": "I want you to check me."
        },
        {
          "es": "Quiero que me llamen.",
          "en": "I want them to call me."
        }
      ]
    },
    {
      "conceptId": "fallar",
      "word": "Fallar",
      "meaning": "To fail.",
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
      "conceptId": "seguir",
      "word": "Seguir + gerund",
      "meaning": "Still doing something. Follow it with a gerund.",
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
          "es": "Esto no puede seguir así.",
          "en": "This can't go on like this."
        }
      ]
    },
    {
      "conceptId": "necesitar",
      "word": "Necesitar",
      "meaning": "A concrete need.",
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
    }
  ],
  "43": [
    {
      "conceptId": "canon",
      "word": "cañón",
      "meaning": "Rough or intense. Informal.",
      "note": "Use this with friends. With a client, say complicado or pesado instead.",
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
      "conceptId": "no-manches",
      "word": "no manches",
      "meaning": "No way / you’re kidding. Informal.",
      "note": "This is a casual reaction. Keep it with friends, not in a client email.",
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
      "conceptId": "andale",
      "word": "ándale",
      "meaning": "Come on / that’s right.",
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
      "conceptId": "sale",
      "word": "sale",
      "meaning": "Ok / deal.",
      "note": "Sale closes a plan among friends. With a client, está bien or de acuerdo is safer.",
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
      "conceptId": "echale-ganas",
      "word": "échale ganas",
      "meaning": "Give it your best.",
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
      "conceptId": "no-en-serio",
      "word": "No, en serio",
      "meaning": "No, seriously. The repair after the joke.",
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
        }
      ]
    },
    {
      "conceptId": "verse",
      "word": "Verse",
      "meaning": "How you look.",
      "note": "Use verse for appearance in the moment: tired, older in this light, good today. It is not who you resemble.",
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
          "es": "Nos vemos al rato.",
          "en": "See you in a bit."
        },
        {
          "es": "Sale, nos vemos.",
          "en": "Ok, see you."
        }
      ]
    }
  ],
  "44": [
    {
      "conceptId": "primero",
      "word": "primero",
      "meaning": "At first. Opens the story.",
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
          "es": "Primero dudé. Luego acepté.",
          "en": "First I hesitated. Then I accepted."
        }
      ]
    },
    {
      "conceptId": "luego",
      "word": "luego",
      "meaning": "Then. The next event.",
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
      "conceptId": "al-final",
      "word": "al final",
      "meaning": "In the end.",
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
          "es": "Al final salió bien.",
          "en": "In the end it turned out well."
        }
      ]
    },
    {
      "conceptId": "o-sea",
      "word": "o sea",
      "meaning": "I mean. Restates the point.",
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
        }
      ]
    },
    {
      "conceptId": "por-eso",
      "word": "Por eso",
      "meaning": "That's why.",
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
      "conceptId": "queria",
      "word": "Quería",
      "meaning": "I wanted to, describing a past desire without emphasizing when it began or ended.",
      "note": "Quería is the imperfect of querer. You can act on that desire. The contrast with quise is preterite versus imperfect.",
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
    }
  ],
  "45": [
    {
      "conceptId": "present-perfect",
      "word": "he vivido",
      "meaning": "Experience up to now.",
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
        }
      ]
    },
    {
      "conceptId": "convertirse-en",
      "word": "convertirse en",
      "meaning": "To turn into something else.",
      "examples": [
        {
          "es": "Se convirtió en un negocio.",
          "en": "It became a business."
        },
        {
          "es": "Mi hobby se convirtió en un negocio.",
          "en": "My hobby became a business."
        }
      ]
    },
    {
      "conceptId": "accidental-se",
      "word": "accidental se",
      "meaning": "The thing is the subject.",
      "examples": [
        {
          "es": "Se me cayó el celular.",
          "en": "I dropped my phone."
        },
        {
          "es": "Se me olvidaron las llaves.",
          "en": "I forgot my keys."
        },
        {
          "es": "Se me perdió la cartera.",
          "en": "I lost my wallet."
        }
      ]
    },
    {
      "conceptId": "conditional",
      "word": "conditional",
      "meaning": "What would happen.",
      "examples": [
        {
          "es": "Si tuviera más calma, me retiraría.",
          "en": "If I had more calm, I would retire."
        },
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
        }
      ]
    },
    {
      "conceptId": "salir",
      "word": "Salir",
      "meaning": "How something turned out.",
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
        }
      ]
    },
    {
      "conceptId": "aunque",
      "word": "Aunque",
      "meaning": "Even if, or even though.",
      "note": "The mood tells the listener whether the situation is hypothetical or already true.",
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
          "es": "Aunque no quiero retirarme.",
          "en": "Even though I don't want to retire."
        }
      ]
    },
    {
      "conceptId": "no-creo-que",
      "word": "No creo que",
      "meaning": "I don’t think that. Doubt takes the subjunctive.",
      "note": "Negating the belief flips the next verb into the subjunctive.",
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
          "es": "No creo que alcance.",
          "en": "I don't think it'll be enough."
        }
      ]
    },
    {
      "conceptId": "alguien-que",
      "word": "Subjunctive for unspecified people",
      "meaning": "When the person is not someone you already know, the clause takes the subjunctive.",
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
        }
      ]
    }
  ],
  "46": [
    {
      "conceptId": "si-imperfect-subjunctive",
      "word": "si + imperfect subjunctive",
      "meaning": "If something were true. Then use the conditional.",
      "note": "Si tuviera otra semana is a situation that is not true right now. The result uses the conditional: movería.",
      "examples": [
        {
          "es": "Si tuviera otra semana, movería la fecha.",
          "en": "If I had another week, I’d move the date."
        },
        {
          "es": "Si el salón estuviera libre, lo apartaría.",
          "en": "If the hall were free, I’d book it."
        },
        {
          "es": "Si tuviera más dinero, me retiraría.",
          "en": "If I had more money, I would retire."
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
      "conceptId": "ojala",
      "word": "ojalá",
      "meaning": "I wish. With the imperfect subjunctive, the wish is not real now.",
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
      "conceptId": "no-es-que",
      "word": "no es que",
      "meaning": "It’s not that. The next verb is subjunctive.",
      "examples": [
        {
          "es": "No es que quiera cancelar.",
          "en": "It’s not that I want to cancel."
        },
        {
          "es": "No es que sea frío.",
          "en": "It’s not that he’s cold."
        }
      ]
    },
    {
      "conceptId": "conditional-perfect",
      "word": "Conditional perfect",
      "meaning": "If I had done something. Then habría + participle.",
      "note": "Si hubiera plus a participle is the past perfect subjunctive in the if-clause. Habría plus a participle is the conditional perfect result.",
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
        }
      ]
    },
    {
      "conceptId": "pronoun-habria",
      "word": "Pronoun + habría",
      "meaning": "The pronoun goes before habría.",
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
      "conceptId": "como-si",
      "word": "Como si",
      "meaning": "As if.",
      "note": "Como si takes the imperfect subjunctive.",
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
    }
  ],
  "47": [
    {
      "conceptId": "conditional-perfect",
      "word": "si hubiera + participle",
      "meaning": "If I had done something. Then habría + participle.",
      "note": "Si hubiera plus a participle is the past perfect subjunctive in the if-clause. Habría plus a participle is the conditional perfect result.",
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
        }
      ],
      "related": [
        {
          "conceptId": "pronoun-habria",
          "form": "pronoun + habría",
          "meaning": "The pronoun goes before habría.",
          "examples": [
            {
              "es": "No lo habría comprado.",
              "en": "I wouldn’t have bought it."
            },
            {
              "es": "Te lo habría dicho antes.",
              "en": "I would have told you earlier."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "darse-cuenta",
      "word": "Darse cuenta de que",
      "meaning": "To realize that.",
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
        }
      ]
    },
    {
      "conceptId": "future-in-the-past",
      "word": "Future in the past",
      "meaning": "A past expectation. Use iba a, not vaya a.",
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
          "es": "Pensé que iba a ser más fácil.",
          "en": "I thought it was going to be easier."
        }
      ]
    }
  ],
  "48": [
    {
      "conceptId": "por-un-lado",
      "word": "por un lado",
      "meaning": "On one hand.",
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
      "conceptId": "por-otro",
      "word": "por otro lado",
      "meaning": "On the other hand.",
      "note": "Por otro lado is the usual Mexican form. Por otro also appears after por un lado.",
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
      "conceptId": "dicho-esto",
      "word": "dicho esto",
      "meaning": "That said.",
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
      "conceptId": "aun-asi",
      "word": "aun así",
      "meaning": "Even so.",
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
        }
      ]
    },
    {
      "conceptId": "clausula-de-salida",
      "word": "Cláusula de salida",
      "meaning": "Exit clause.",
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
      "conceptId": "vale-la-pena",
      "word": "Vale la pena",
      "meaning": "It’s worth doing. Follow it with an infinitive.",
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
          "es": "Vale la pena solo si mantenemos el control.",
          "en": "It's worth it only if we keep control."
        }
      ]
    }
  ],
  "49": [
    {
      "conceptId": "no-es-que",
      "word": "no es que",
      "meaning": "It’s not that. Denies an explanation without attacking the person.",
      "examples": [
        {
          "es": "No es que sea frío.",
          "en": "It’s not that he’s cold."
        },
        {
          "es": "No es que quiera cancelar.",
          "en": "It’s not that I want to cancel."
        },
        {
          "es": "No es que no le importe.",
          "en": "It's not that he doesn't care."
        }
      ]
    },
    {
      "conceptId": "tender-a",
      "word": "tender a",
      "meaning": "To tend to.",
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
      "conceptId": "cerrarse",
      "word": "cerrarse",
      "meaning": "To shut down.",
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
      "conceptId": "arrepentirse",
      "word": "arrepentirse",
      "meaning": "To regret.",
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
      "conceptId": "al-reves",
      "word": "Al revés",
      "meaning": "The other way around.",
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
      "conceptId": "decidir",
      "word": "Decidir + infinitive",
      "meaning": "To decide. Follow it with a bare infinitive.",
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
          "es": "Luego decide de golpe.",
          "en": "Then he decides all at once."
        }
      ]
    }
  ],
  "50": [
    {
      "conceptId": "dijo-que",
      "word": "dijo que",
      "meaning": "Reported speech. The tense usually steps back.",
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
      "conceptId": "pregunte-si",
      "word": "pregunté si",
      "meaning": "A reported question.",
      "note": "A yes/no question uses si: Le pregunté si podía esperar. A question word stays: Le pregunté dónde estaba.",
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
      "conceptId": "pidio-que",
      "word": "pidió que",
      "meaning": "Asked someone to do something. The next verb is subjunctive.",
      "note": "A reported request can also use contestó que plus the subjunctive: Me contestó que lo confirmara por escrito.",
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
      "conceptId": "segun",
      "word": "Según",
      "meaning": "According to.",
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
    }
  ],
  "51": [
    {
      "conceptId": "tiene-razon-en",
      "word": "tiene razón en",
      "meaning": "He’s right about. Grant a point.",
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
      "conceptId": "donde-no-coincido",
      "word": "donde no coincido",
      "meaning": "Where I don’t agree. Locate the disagreement.",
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
      "conceptId": "aun-asi",
      "word": "aun así",
      "meaning": "Even so. Keep your position after the concession.",
      "examples": [
        {
          "es": "Aun así, no me convence.",
          "en": "Even so, it doesn’t convince me."
        },
        {
          "es": "Aun así, no firmaría.",
          "en": "Even so, I wouldn’t sign."
        },
        {
          "es": "Aun así, salió bien.",
          "en": "Even so, it went well."
        },
        {
          "es": "Aun así, lo haría de otra forma.",
          "en": "Even so, I would do it differently."
        }
      ]
    },
    {
      "conceptId": "entender-argumento",
      "word": "Entiendo el argumento",
      "meaning": "I understand the argument.",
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
      "conceptId": "reconocer",
      "word": "Reconocer",
      "meaning": "To acknowledge.",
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
    }
  ],
  "52": [
    {
      "conceptId": "que-relax",
      "word": "qué relax",
      "meaning": "Said against an obvious mess, this is sarcasm.",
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
      "conceptId": "no-en-serio",
      "word": "no, en serio",
      "meaning": "No, seriously. The repair after the joke.",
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
          "es": "No, ya en serio, ¿a qué hora?",
          "en": "No, seriously now, what time?"
        }
      ]
    },
    {
      "conceptId": "era-broma",
      "word": "era broma",
      "meaning": "It was a joke.",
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
      "conceptId": "salir-leave",
      "word": "Salir",
      "meaning": "To leave or go out.",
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
      "conceptId": "ya-entendi",
      "word": "Ya entendí",
      "meaning": "Okay, I get it.",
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
    }
  ],
  "53": [
    {
      "conceptId": "friend-register",
      "word": "cañón / sale",
      "meaning": "Friend register.",
      "note": "These words sound natural with a friend. They sound too casual in a client thread.",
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
      "conceptId": "client-register",
      "word": "complicado / prefiero",
      "meaning": "Client register.",
      "note": "Same idea as cañón and sale, said in a calmer professional voice.",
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
      "conceptId": "quedo-al-pendiente",
      "word": "quedo al pendiente",
      "meaning": "I’ll keep an eye on it. Professional.",
      "examples": [
        {
          "es": "Quedo al pendiente.",
          "en": "I’ll keep an eye on it."
        },
        {
          "es": "Quedo al pendiente de su respuesta.",
          "en": "I’ll keep an eye out for your reply."
        }
      ]
    },
    {
      "conceptId": "register",
      "word": "Register",
      "meaning": "Same day, two ways of saying it.",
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
        }
      ]
    },
    {
      "conceptId": "double-object-pronouns",
      "word": "Me lo / te lo / se lo",
      "meaning": "Indirect pronoun first, then direct.",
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
          "es": "No se los mezcles.",
          "en": "Don't mix them."
        }
      ]
    }
  ],
  "54": [
    {
      "conceptId": "se-tardo",
      "word": "se tardó",
      "meaning": "Took a long time.",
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
      "conceptId": "past-perfect",
      "word": "ya se habían ido",
      "meaning": "They had already left.",
      "examples": [
        {
          "es": "Ya se habían ido.",
          "en": "They had already left."
        },
        {
          "es": "Nunca había organizado un evento tan grande.",
          "en": "I had never organized such a big event."
        },
        {
          "es": "Cuando llegué, ya había empezado.",
          "en": "When I arrived, it had already started."
        },
        {
          "es": "Había dicho que no iba a hablar.",
          "en": "I had said I wasn’t going to speak."
        }
      ]
    },
    {
      "conceptId": "marcar",
      "word": "marcar",
      "meaning": "To call someone, in casual Mexican Spanish.",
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
      "conceptId": "irse-caminando",
      "word": "Irse caminando",
      "meaning": "To leave on foot.",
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
      "conceptId": "tener-hambre",
      "word": "Tener hambre",
      "meaning": "To be hungry.",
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
      "conceptId": "enojarse",
      "word": "Enojarse",
      "meaning": "To get angry. Use con or por to name the trigger.",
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
          "es": "No estaba enojado.",
          "en": "I wasn't angry."
        }
      ]
    },
    {
      "conceptId": "contestar",
      "word": "Contestar",
      "meaning": "To answer.",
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
          "es": "No contestó.",
          "en": "He didn't answer."
        }
      ]
    }
  ],
  "55": [
    {
      "conceptId": "past-perfect",
      "word": "había dicho",
      "meaning": "What was already said before the night.",
      "examples": [
        {
          "es": "Había dicho que no iba a hablar.",
          "en": "I had said I wasn’t going to speak."
        },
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
      "conceptId": "preterite",
      "word": "conté",
      "meaning": "The event of that night.",
      "examples": [
        {
          "es": "En medio de la reunión, conté la historia.",
          "en": "In the middle of the meeting, I told the story."
        },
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
        }
      ]
    },
    {
      "conceptId": "imperfect",
      "word": "ya se reían",
      "meaning": "The scene while he spoke.",
      "examples": [
        {
          "es": "Para entonces ya se reían.",
          "en": "By then they were already laughing."
        },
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
        }
      ]
    },
    {
      "conceptId": "conditional-perfect",
      "word": "si lo hubiera planeado",
      "meaning": "Unreal past. Then habría.",
      "examples": [
        {
          "es": "Si lo hubiera planeado, no habría salido tan bien.",
          "en": "If I had planned it, it wouldn’t have turned out so well."
        },
        {
          "es": "Si hubiera sabido que venías, me habría quedado.",
          "en": "If I had known you were coming, I would have stayed."
        },
        {
          "es": "Si hubiera sabido el precio, no lo habría comprado.",
          "en": "If I had known the price, I wouldn’t have bought it."
        },
        {
          "es": "Si hubiera sabido, habría salido antes.",
          "en": "If I had known, I would have left earlier."
        },
        {
          "es": "No lo habría contado.",
          "en": "I wouldn't have told it."
        }
      ]
    },
    {
      "conceptId": "irse-la-luz",
      "word": "Se fue la luz",
      "meaning": "The power went out.",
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
      "conceptId": "salir",
      "word": "Salir",
      "meaning": "How something turned out.",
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
          "es": "Salió mejor sin plan.",
          "en": "It turned out better without a plan."
        }
      ]
    }
  ],
  "56": [
    {
      "conceptId": "oye-le-movemos",
      "word": "oye, ¿le movemos?",
      "meaning": "Informal. Fits in a text.",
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
      "conceptId": "podriamos-recorrer",
      "word": "¿podríamos recorrer…?",
      "meaning": "Professional. Fits in an email.",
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
      "conceptId": "quedo-al-pendiente",
      "word": "quedo al pendiente",
      "meaning": "I’ll keep an eye on it.",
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
      "conceptId": "register",
      "word": "Register",
      "meaning": "Same day, two ways of saying it.",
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
          "es": "Mismo pedido, otro tono.",
          "en": "Same request, different tone."
        }
      ]
    },
    {
      "conceptId": "mandar-correo",
      "word": "Mandar el correo",
      "meaning": "To send the email.",
      "examples": [
        {
          "es": "Te mando el correo hoy.",
          "en": "I'll send you the email today."
        },
        {
          "es": "¿Ya mandaste el correo?",
          "en": "Did you already send the email?"
        }
      ]
    },
    {
      "conceptId": "mover-reunion",
      "word": "Mover la reunión",
      "meaning": "To move a meeting.",
      "examples": [
        {
          "es": "¿Puedes moverla?",
          "en": "Can you move it?"
        },
        {
          "es": "Tuvimos que mover la reunión.",
          "en": "We had to move the meeting."
        }
      ]
    },
    {
      "conceptId": "parecer",
      "word": "Parecer",
      "meaning": "How you seem.",
      "note": "Parecer is an impression, and the impression can be wrong. Pareces cansado is a vibe, not a family resemblance.",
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
          "es": "¿Le parece bien el jueves?",
          "en": "Does Thursday work for you?"
        }
      ]
    },
    {
      "conceptId": "por",
      "word": "Por",
      "meaning": "Exchange, cause, or the place you pass through.",
      "note": "Pagué el depósito por el salón means the money was in exchange for using the hall.",
      "examples": [
        {
          "es": "Pagué el depósito por el salón.",
          "en": "I paid the deposit for the hall."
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
    }
  ],
  "57": [
    {
      "conceptId": "concedo-que",
      "word": "concedo que",
      "meaning": "I grant that. Opens the other side.",
      "note": "Concedo que is a formal concession. In everyday Mexican talk, reconozco que is more common.",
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
      "conceptId": "ahora-bien",
      "word": "ahora bien",
      "meaning": "That said. Turns the argument.",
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
      "conceptId": "en-cambio",
      "word": "en cambio",
      "meaning": "By contrast.",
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
      "conceptId": "por-lo-tanto",
      "word": "por lo tanto",
      "meaning": "Therefore. Lands the conclusion.",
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
      "conceptId": "decidir",
      "word": "Decidir + infinitive",
      "meaning": "To decide. Follow it with a bare infinitive.",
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
          "es": "Dicho de otro modo, el precio no decide solo.",
          "en": "In other words, price doesn't decide alone."
        }
      ]
    },
    {
      "conceptId": "aun-asi",
      "word": "Aun así",
      "meaning": "Even so.",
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
          "es": "Aun así, escucho la otra propuesta.",
          "en": "Even so, I'll hear the other proposal."
        }
      ]
    }
  ],
  "58": [
    {
      "conceptId": "follow-up-answers",
      "word": "follow-up answers",
      "meaning": "Answer the question you were asked, in one or two sentences, then stop.",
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
    }
  ],
  "59": [
    {
      "conceptId": "conditional-perfect",
      "word": "si hubiera sabido",
      "meaning": "If I had known. Then habría.",
      "examples": [
        {
          "es": "Si hubiera sabido, habría salido antes.",
          "en": "If I had known, I would have left earlier."
        },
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
          "es": "No lo habría comprado.",
          "en": "I wouldn't have bought it."
        }
      ]
    },
    {
      "conceptId": "aun-asi",
      "word": "aun así",
      "meaning": "Even so.",
      "examples": [
        {
          "es": "Aun así, salió bien.",
          "en": "Even so, it went well."
        },
        {
          "es": "Aun así, no firmaría.",
          "en": "Even so, I wouldn’t sign."
        },
        {
          "es": "Aun así, no me convence.",
          "en": "Even so, it doesn’t convince me."
        }
      ]
    },
    {
      "conceptId": "register",
      "word": "register",
      "meaning": "Same day, two ways of saying it.",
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
          "es": "Mismo día, dos registros.",
          "en": "Same day, two registers."
        }
      ]
    },
    {
      "conceptId": "vender-mayoria",
      "word": "Vender la mayoría",
      "meaning": "To sell the majority stake.",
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
      "conceptId": "por-lo-tanto",
      "word": "Por lo tanto",
      "meaning": "Therefore. Lands the conclusion.",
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
      "conceptId": "quedo-al-pendiente",
      "word": "Quedo al pendiente",
      "meaning": "I’ll keep an eye on it. Professional.",
      "examples": [
        {
          "es": "Quedo al pendiente.",
          "en": "I’ll keep an eye on it."
        },
        {
          "es": "Quedo al pendiente de su respuesta.",
          "en": "I’ll keep an eye out for your reply."
        }
      ]
    }
  ],
  "60": [
    {
      "conceptId": "desde-ya",
      "word": "Desde ya",
      "meaning": "Thanks in advance.",
      "note": "Desde ya, muchas gracias is a thanks-in-advance you will hear, especially in Argentina and Uruguay. In Mexico the usual form is gracias de antemano.",
      "examples": [
        {
          "es": "Desde ya, muchas gracias.",
          "en": "Thanks so much in advance."
        },
        {
          "es": "Desde ya, te agradezco.",
          "en": "Thank you in advance."
        }
      ],
      "related": [
        {
          "conceptId": "gracias-de-antemano",
          "form": "gracias de antemano",
          "meaning": "Thanks in advance. The usual Mexican form.",
          "note": "Use gracias de antemano or de antemano, gracias when you thank someone before they help.",
          "examples": [
            {
              "es": "Gracias de antemano por tu ayuda.",
              "en": "Thanks in advance for your help."
            },
            {
              "es": "De antemano, gracias por venir.",
              "en": "Thanks in advance for coming."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "al-menos",
      "word": "Al menos",
      "meaning": "At least.",
      "note": "Al menos softens bad news: at least this part is true.",
      "examples": [
        {
          "es": "Al menos llegamos a tiempo.",
          "en": "At least we arrived on time."
        },
        {
          "es": "Al menos sé dónde está.",
          "en": "At least I know where it is."
        }
      ]
    },
    {
      "conceptId": "a-menos-que",
      "word": "A menos que",
      "meaning": "Unless.",
      "note": "The verb after a menos que is always subjunctive. Unless is still open, so Spanish does not state it as a fact.",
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
      "conceptId": "tal-vez",
      "word": "Tal vez",
      "meaning": "Maybe.",
      "note": "Tal vez can take either mood. Subjunctive keeps the maybe open. Indicative means you think it is more likely.",
      "examples": [
        {
          "es": "Tal vez empiecen tarde.",
          "en": "Maybe they’ll start late."
        },
        {
          "es": "Tal vez tenga un lugar.",
          "en": "Maybe there’s a spot."
        },
        {
          "es": "Tal vez empiezan tarde.",
          "en": "Maybe they’ll start late. I think they probably will."
        }
      ],
      "related": [
        {
          "conceptId": "tal-vez-subjunctive",
          "form": "tal vez + subjunctive",
          "meaning": "Maybe, and you are not sure.",
          "note": "This is the safer choice when the outcome is still a guess. Quizás works the same way.",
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
          "conceptId": "tal-vez-indicative",
          "form": "tal vez + indicative",
          "meaning": "Maybe, and you think it is likely.",
          "note": "Use the ordinary present or future when you think the maybe is more likely. Tal vez ya están aquí means you think they are probably here.",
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
        }
      ]
    },
    {
      "conceptId": "que-tal",
      "word": "¿Qué tal?",
      "meaning": "How was it? How’s it going?",
      "note": "¿Qué tal tu día? asks how the day went. It is not asking what the day is.",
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
      "conceptId": "lo-mismo",
      "word": "Lo mismo",
      "meaning": "The same thing.",
      "note": "Use lo mismo when there is no noun after it: pienso lo mismo.",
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
      "conceptId": "ya-mismo",
      "word": "Ya mismo",
      "meaning": "Right now.",
      "note": "Ya mismo is right now, with urgency.",
      "examples": [
        {
          "es": "Llámame ya mismo.",
          "en": "Call me right now."
        },
        {
          "es": "Hazlo ya mismo.",
          "en": "Do it right now."
        }
      ]
    },
    {
      "conceptId": "una-y-otra-vez",
      "word": "Una y otra vez",
      "meaning": "Again and again.",
      "note": "Una y otra vez means the same thing happened repeatedly.",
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
    }
  ],
  "61": [
    {
      "conceptId": "cada-vez-mas",
      "word": "Cada vez más",
      "meaning": "More and more.",
      "note": "Spanish says cada vez más, not más y más.",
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
      "conceptId": "cada-vez-menos",
      "word": "Cada vez menos",
      "meaning": "Less and less.",
      "note": "Cada vez menos is the opposite of cada vez más.",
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
      "conceptId": "por-tal-razon",
      "word": "Por tal razón",
      "meaning": "For that reason.",
      "note": "Por tal razón is a bit more formal than por eso.",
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
      "conceptId": "como-tal",
      "word": "Como tal",
      "meaning": "As such.",
      "note": "Como tal means as such, because of what was just said.",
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
      "conceptId": "al-mismo-tiempo",
      "word": "Al mismo tiempo",
      "meaning": "At the same time.",
      "note": "Al mismo tiempo is two things happening together.",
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
      "conceptId": "a-la-vez",
      "word": "A la vez",
      "meaning": "At once. All at the same time.",
      "note": "A la vez means all at once, often too many things together.",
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
      "conceptId": "el-mismo",
      "word": "Él mismo",
      "meaning": "Himself. Oneself, for emphasis.",
      "note": "Él mismo, yo misma, and nosotros mismos stress the person, not a reflexive object.",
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
      "conceptId": "seguro-de-si-mismo",
      "word": "Seguro de sí mismo",
      "meaning": "Sure of himself. Confident.",
      "note": "Sí here means himself or herself, not the word for yes.",
      "examples": [
        {
          "es": "Está muy seguro de sí mismo.",
          "en": "He’s very sure of himself."
        },
        {
          "es": "Es muy segura de sí misma.",
          "en": "She’s very sure of herself."
        }
      ]
    },
    {
      "conceptId": "por-alguna-razon",
      "word": "Por alguna razón",
      "meaning": "For some reason.",
      "note": "Por alguna razón leaves the reason unnamed.",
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
    }
  ],
  "62": [
    {
      "conceptId": "tienes-razon",
      "word": "Tienes razón",
      "meaning": "You’re right.",
      "note": "Tener razón is how you admit someone is right.",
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
      "conceptId": "de-acuerdo",
      "word": "De acuerdo",
      "meaning": "Agreed. In agreement.",
      "note": "Estar de acuerdo means to agree. De acuerdo alone means agreed.",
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
        }
      ]
    },
    {
      "conceptId": "todo-el-mundo",
      "word": "Todo el mundo",
      "meaning": "Everyone.",
      "note": "Todo el mundo takes a singular verb: todo el mundo estaba seguro.",
      "examples": [
        {
          "es": "Todo el mundo estaba seguro.",
          "en": "Everyone was sure."
        },
        {
          "es": "Todo el mundo en la casa va a ese lugar.",
          "en": "Everyone in the house goes to that place."
        }
      ]
    },
    {
      "conceptId": "por-todas-partes",
      "word": "Por todas partes",
      "meaning": "Everywhere.",
      "note": "Por todas partes means in every place.",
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
      "conceptId": "a-veces",
      "word": "A veces",
      "meaning": "Sometimes.",
      "note": "A veces means sometimes, literally at times.",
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
      "conceptId": "es-momento-de",
      "word": "Es momento de",
      "meaning": "It’s time to.",
      "note": "Es momento de plus an infinitive means it’s time to do that.",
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
      "conceptId": "lo-mas-dificil",
      "word": "Lo más difícil",
      "meaning": "The hardest thing.",
      "note": "Lo más difícil para mí names the hardest thing for me.",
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
      "conceptId": "o-sea",
      "word": "o sea",
      "meaning": "I mean.",
      "examples": [
        {
          "es": "O sea, ya lo hablamos.",
          "en": "I mean, we already talked about it."
        },
        {
          "es": "O sea, salió mucho mejor.",
          "en": "I mean, it turned out much better."
        },
        {
          "es": "O sea, no pudiste venir.",
          "en": "I mean, you couldn’t come."
        }
      ]
    },
    {
      "conceptId": "desde-hasta",
      "word": "Desde … hasta …",
      "meaning": "From … to ….",
      "note": "Desde la mañana hasta la noche means from morning to night.",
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
      "conceptId": "estar-mal",
      "word": "Estar mal",
      "meaning": "To be wrong. To be unwell.",
      "note": "Mal can mean wrong, and bien can mean right, not only badly and well.",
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
      "conceptId": "esta-claro",
      "word": "Está claro",
      "meaning": "It’s clear.",
      "note": "Está claro que means it’s clear that.",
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
    }
  ],
  "63": [
    {
      "conceptId": "hace-que",
      "word": "Hace … que",
      "meaning": "Has been … for.",
      "note": "Hace tres años que vives aquí uses the present because it is still true.",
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
      "conceptId": "se-hace",
      "word": "Se hace",
      "meaning": "It is done.",
      "note": "¿Cómo se hace? means how is this done.",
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
      "conceptId": "se-puede",
      "word": "Se puede",
      "meaning": "It’s possible. One can.",
      "note": "Se puede, by itself, means it’s possible or one can. Se puede hacer means it can be done.",
      "examples": [
        {
          "es": "Si se puede, lo hacemos.",
          "en": "If it’s possible, we’ll do it."
        },
        {
          "es": "Solo se puede ir de noche.",
          "en": "You can only go at night."
        }
      ]
    },
    {
      "conceptId": "puede-que",
      "word": "Puede que",
      "meaning": "It might be that.",
      "note": "Puede que means it might be, and the next verb is subjunctive.",
      "examples": [
        {
          "es": "Puede que no sea seguro.",
          "en": "It might not be safe."
        },
        {
          "es": "Puede que estén ahí.",
          "en": "They might be there."
        }
      ]
    },
    {
      "conceptId": "puede-ser",
      "word": "Puede ser",
      "meaning": "It might be.",
      "note": "Puede ser means maybe. Puede before another verb can also mean might.",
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
      "conceptId": "hacerlo",
      "word": "Hacerlo",
      "meaning": "To do it. Do it.",
      "note": "Attach the pronoun to an infinitive or a command: hacerlo, hazlo.",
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
      "conceptId": "al-hacerlo",
      "word": "Al hacerlo",
      "meaning": "Upon doing it.",
      "note": "Al plus an infinitive means when or upon doing that.",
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
      "conceptId": "fue-sin-querer",
      "word": "sin querer",
      "meaning": "Without meaning to.",
      "examples": [
        {
          "es": "Sin querer, tiré el vaso.",
          "en": "Without meaning to, I knocked over the glass."
        },
        {
          "es": "Perdón, fue sin querer.",
          "en": "Sorry, it was an accident."
        },
        {
          "es": "Fue sin querer, lo juro.",
          "en": "It was an accident, I swear."
        }
      ]
    },
    {
      "conceptId": "que-haces-aqui",
      "word": "¿Qué haces aquí?",
      "meaning": "What are you doing here?",
      "note": "¿Y tú qué haces aquí? is the everyday question.",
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
    }
  ],
  "64": [
    {
      "conceptId": "querer-a",
      "word": "Querer a",
      "meaning": "To love a person.",
      "note": "Put a before a person: quiero a mi hermana. Skip a for a thing.",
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
      "conceptId": "quise-intentar",
      "word": "Quise",
      "meaning": "I meant to / I wanted to, sometimes implying a try.",
      "note": "Quise is still a bounded past desire or intention. In some contexts it can sound like I meant to or I tried. Intenté is clearer when the point is the attempt.",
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
      "conceptId": "no-pude",
      "word": "No pude",
      "meaning": "I couldn’t, after trying.",
      "note": "No pude means you tried at that moment and couldn’t. No podía is a general inability.",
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
      "conceptId": "podrias",
      "word": "¿Podrías?",
      "meaning": "Could you?",
      "note": "¿Podrías…? is softer than ¿Puedes…?",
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
      "conceptId": "lo-que-quieras",
      "word": "Lo que quieras",
      "meaning": "Whatever you want.",
      "note": "Lo que plus subjunctive means whatever.",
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
      "conceptId": "no-me-gusta-que",
      "word": "No me gusta que",
      "meaning": "I don’t like that.",
      "note": "No me gusta que plus subjunctive: no me gusta que hagas eso.",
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
      "conceptId": "hacer-que",
      "word": "Hacer que",
      "meaning": "To make something happen.",
      "note": "Hacer que plus subjunctive means to make someone do something, or to make it so.",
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
      "conceptId": "hacerse-amigo",
      "word": "Hacerse amigo",
      "meaning": "To become friends.",
      "note": "Hacerse amigo or amiga means to become a friend.",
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
      "conceptId": "se-puede",
      "word": "Se puede",
      "meaning": "It’s possible. One can.",
      "note": "Se puede, by itself, means it’s possible or one can. Se puede hacer means it can be done.",
      "examples": [
        {
          "es": "Cuando pueda ir, lo haré.",
          "en": "When I’m able to go, I’ll do it."
        },
        {
          "es": "Si se puede, lo hacemos.",
          "en": "If it’s possible, we’ll do it."
        },
        {
          "es": "Solo se puede ir de noche.",
          "en": "You can only go at night."
        }
      ]
    }
  ],
  "65": [
    {
      "conceptId": "ni-siquiera",
      "word": "Ni siquiera",
      "meaning": "Not even.",
      "note": "Ni siquiera means not even.",
      "examples": [
        {
          "es": "Ni siquiera sé dónde está.",
          "en": "I don’t even know where it is."
        },
        {
          "es": "Ni siquiera sabes dónde está.",
          "en": "You don’t even know where it is."
        }
      ]
    },
    {
      "conceptId": "siquiera",
      "word": "Siquiera",
      "meaning": "Even. In a question, at least or even.",
      "note": "¿Siquiera preguntaste? asks whether the person even asked, or at least asked. Ni siquiera is the everyday not even.",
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
      "conceptId": "igual-aun",
      "word": "Igual",
      "meaning": "Still. Even so.",
      "note": "Igual at the start of a sentence means still or anyway. It is not the adjective for the same.",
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
      "conceptId": "medio",
      "word": "Medio",
      "meaning": "Kind of.",
      "note": "Medio before an adjective means kind of: medio difícil.",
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
      "conceptId": "no-es-nada",
      "word": "No es nada",
      "meaning": "Not at all.",
      "note": "No es nada plus an adjective means not at all. Para nada also works.",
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
      "conceptId": "jamas",
      "word": "Jamás",
      "meaning": "Never. Never ever.",
      "note": "Jamás is a stronger never than nunca.",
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
      "conceptId": "basta",
      "word": "Basta",
      "meaning": "Stop. That’s enough.",
      "note": "Basta cuts the conversation off.",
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
      "conceptId": "dale",
      "word": "Dale",
      "meaning": "Sure. Go ahead.",
      "note": "Dale means sure, or go ahead. In Mexico, ándale is the more local version.",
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
      "conceptId": "acerca-de",
      "word": "Acerca de",
      "meaning": "About.",
      "note": "Acerca de means about, like sobre.",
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
      "conceptId": "tampoco",
      "word": "tampoco",
      "meaning": "Neither. Not either.",
      "examples": [
        {
          "es": "Tampoco es de día.",
          "en": "It isn’t daytime either."
        },
        {
          "es": "Tampoco quiero ese.",
          "en": "I don’t want that one either."
        },
        {
          "es": "Yo tampoco.",
          "en": "Me neither."
        }
      ]
    },
    {
      "conceptId": "casi",
      "word": "Casi",
      "meaning": "Almost.",
      "note": "Casi means almost: casi es de día.",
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
    }
  ],
  "66": [
    {
      "conceptId": "en-primer-lugar",
      "word": "En primer lugar",
      "meaning": "In the first place.",
      "note": "En primer lugar starts a list of reasons. Primero shortens to primer before lugar.",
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
      "conceptId": "hace-un-mes",
      "word": "Hace un mes",
      "meaning": "A month ago.",
      "note": "Hace plus a time, then a past verb, means ago.",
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
      "conceptId": "en-cuanto-a",
      "word": "En cuanto a",
      "meaning": "As for. Regarding.",
      "note": "En cuanto a means as for, or regarding.",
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
      "conceptId": "cuanto-mas",
      "word": "Cuanto más … más",
      "meaning": "The more … the more ….",
      "note": "Cuanto más busco, más encuentro.",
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
      "conceptId": "por-cierto",
      "word": "Por cierto",
      "meaning": "By the way. In fact.",
      "note": "Por cierto can mean by the way, or in fact.",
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
      "conceptId": "justo-despues",
      "word": "Justo después",
      "meaning": "Right after.",
      "note": "Justo después de means right after. Justo antes de means right before.",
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
      "conceptId": "como-mil",
      "word": "Como mil",
      "meaning": "About a thousand.",
      "note": "Como before a number means about, or like.",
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
      "conceptId": "una-vez-que",
      "word": "Una vez que",
      "meaning": "Once.",
      "note": "Una vez que means once. The next verb is often subjunctive when it is still future.",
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
      "conceptId": "lo-cual",
      "word": "Lo cual",
      "meaning": "Which.",
      "note": "Lo cual refers to a whole fact. Los cuales agrees with a plural noun.",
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
      "conceptId": "hasta-incluso",
      "word": "Hasta",
      "meaning": "Even.",
      "note": "Hasta can mean even: todo, hasta la casa.",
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
      "conceptId": "los-anos",
      "word": "Los años sesenta",
      "meaning": "The sixties.",
      "note": "Los años sesenta names a decade.",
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
    }
  ],
  "67": [
    {
      "conceptId": "me-da-igual",
      "word": "Me da igual",
      "meaning": "I don’t care. It’s all the same to me.",
      "note": "Me da igual is the casual I don’t care.",
      "examples": [
        {
          "es": "No sé, me da igual.",
          "en": "I don’t know, it’s all the same to me."
        },
        {
          "es": "Me da igual qué libro leamos.",
          "en": "I don’t care which book we read."
        }
      ]
    },
    {
      "conceptId": "me-da-lo-mismo",
      "word": "Me da lo mismo",
      "meaning": "I don’t really care.",
      "note": "Me da lo mismo means the same as me da igual.",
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
      "conceptId": "supongo",
      "word": "Supongo que sí",
      "meaning": "I suppose so.",
      "note": "Supongo que sí means I suppose so.",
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
      "conceptId": "por-supuesto",
      "word": "Por supuesto",
      "meaning": "Of course.",
      "note": "Por supuesto means of course.",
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
        }
      ]
    },
    {
      "conceptId": "dime",
      "word": "Dime",
      "meaning": "Tell me.",
      "note": "Dime, dinos, and dile attach the pronoun to the command.",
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
      "conceptId": "hay-quien",
      "word": "Hay quien",
      "meaning": "There are those who.",
      "note": "Hay quien takes a singular verb: hay quien dice.",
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
      "conceptId": "double-object-pronouns",
      "word": "se lo",
      "meaning": "It to him or her.",
      "examples": [
        {
          "es": "En cuanto llegue, se lo digo.",
          "en": "As soon as I arrive, I’ll tell him."
        },
        {
          "es": "Me lo dijo Ana.",
          "en": "Ana told me."
        },
        {
          "es": "Se lo voy a contar mañana.",
          "en": "I’m going to tell him/her tomorrow."
        }
      ]
    },
    {
      "conceptId": "le-redundante",
      "word": "Le dije a…",
      "meaning": "I told him or her.",
      "note": "Keep le even when you name the person: le dije a mi papá.",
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
    }
  ],
  "68": [
    {
      "conceptId": "ponerse",
      "word": "ponerse",
      "meaning": "To get a certain way.",
      "examples": [
        {
          "es": "Ponte aquí, a mi lado.",
          "en": "Get over here, next to me."
        },
        {
          "es": "Se puso feliz.",
          "en": "She got happy."
        },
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
          "es": "Nos pusimos felices.",
          "en": "We got happy."
        }
      ]
    },
    {
      "conceptId": "ponerse-a",
      "word": "Ponerse a",
      "meaning": "To start doing.",
      "note": "Ponerse a plus an infinitive means to start doing it.",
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
      "conceptId": "hacer-caso",
      "word": "Hacer caso",
      "meaning": "To pay attention. To listen to someone.",
      "note": "Hacer caso a alguien means to pay attention to them, or to do what they say.",
      "examples": [
        {
          "es": "No le hagas caso.",
          "en": "Don’t pay attention to him."
        },
        {
          "es": "Les hago caso a mis papás.",
          "en": "I listen to my parents."
        }
      ]
    },
    {
      "conceptId": "poner-en-contra",
      "word": "Poner en contra",
      "meaning": "To turn someone against someone.",
      "note": "Poner a alguien en mi contra means to turn them against me.",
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
      "conceptId": "hablar-de-que",
      "word": "Hablar de que",
      "meaning": "To talk about how.",
      "note": "Hablar de a topic. Hablar de que joins a whole statement.",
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
      "conceptId": "deberia",
      "word": "Debería",
      "meaning": "Should.",
      "note": "Debería is the softer should.",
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
      "conceptId": "ven",
      "word": "Ven",
      "meaning": "Come. Come on.",
      "note": "Ven is the tú command of venir. Vengan is for ustedes.",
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
      "conceptId": "supe",
      "word": "supe",
      "meaning": "I found out.",
      "examples": [
        {
          "es": "Así supe la verdad.",
          "en": "That’s how I found out the truth."
        },
        {
          "es": "¿Cómo supo eso?",
          "en": "How did he find that out?"
        },
        {
          "es": "Supe la noticia ayer.",
          "en": "I found out the news yesterday."
        },
        {
          "es": "Cuando supe, ya era tarde.",
          "en": "When I found out, it was already late."
        }
      ]
    },
    {
      "conceptId": "hubo",
      "word": "Hubo",
      "meaning": "There was.",
      "note": "Hubo is there was, for an event: hubo un problema.",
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
    }
  ],
  "69": [
    {
      "conceptId": "darse-cuenta",
      "word": "darse cuenta",
      "meaning": "To realize.",
      "examples": [
        {
          "es": "Me di cuenta de que no había nadie.",
          "en": "I realized nobody was there."
        },
        {
          "es": "Me doy cuenta de que no es verdad.",
          "en": "I’m realizing it isn’t true."
        },
        {
          "es": "Me di cuenta de que estaba perdiendo el tiempo.",
          "en": "I realized I was wasting my time."
        },
        {
          "es": "¿Te diste cuenta de que ya es tarde?",
          "en": "Did you realize it’s already late?"
        },
        {
          "es": "Se dio cuenta de que la cosa era buena.",
          "en": "She realized the thing was good."
        }
      ]
    },
    {
      "conceptId": "hacer-falta",
      "word": "Me hace falta",
      "meaning": "I need. I’m missing.",
      "note": "Me hace falta takes the thing you need as the subject.",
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
        }
      ]
    },
    {
      "conceptId": "hacer-caso",
      "word": "Hacer caso",
      "meaning": "To pay attention. To listen to someone.",
      "note": "Hacer caso a alguien means to pay attention to them, or to do what they say.",
      "examples": [
        {
          "es": "¿Le haces caso a tu mamá?",
          "en": "Do you listen to your mom?"
        },
        {
          "es": "Yo les hago caso a mis papás.",
          "en": "I listen to my parents."
        },
        {
          "es": "No le hagas caso.",
          "en": "Don’t pay attention to him."
        },
        {
          "es": "Les hago caso a mis papás.",
          "en": "I listen to my parents."
        }
      ]
    },
    {
      "conceptId": "hacer-de-cuenta",
      "word": "Hacer de cuenta",
      "meaning": "To pretend.",
      "note": "Hacer de cuenta que means to pretend that.",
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
      "conceptId": "tener-sentido",
      "word": "Tener sentido",
      "meaning": "To make sense.",
      "note": "No tiene sentido means it doesn’t make sense.",
      "examples": [
        {
          "es": "Eso no tiene sentido.",
          "en": "That doesn’t make sense."
        },
        {
          "es": "Pueden no tener sentido.",
          "en": "They might not make sense."
        }
      ]
    },
    {
      "conceptId": "tener-culpa",
      "word": "Tener la culpa",
      "meaning": "To be at fault.",
      "note": "No tiene la culpa means it isn’t his or her fault.",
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
      "conceptId": "de-hecho",
      "word": "De hecho",
      "meaning": "In fact.",
      "note": "De hecho means in fact. It can open a short fact or a longer reported sentence.",
      "examples": [
        {
          "es": "De hecho, me tengo que ir.",
          "en": "In fact, I have to leave."
        },
        {
          "es": "De hecho, el guardia le dijo que habría tenido que irse.",
          "en": "In fact, the guard told him he would have had to leave."
        },
        {
          "es": "De hecho, ya lo sabía.",
          "en": "In fact, I already knew."
        }
      ]
    },
    {
      "conceptId": "de-veras",
      "word": "¿De veras?",
      "meaning": "Really?",
      "note": "¿De veras? is a surprised really?",
      "examples": [
        {
          "es": "¿De veras?",
          "en": "Really?"
        },
        {
          "es": "¿De veras? No lo sabía.",
          "en": "Really? I didn’t know."
        }
      ]
    },
    {
      "conceptId": "de-vuelta",
      "word": "De vuelta",
      "meaning": "Again. Back.",
      "note": "De vuelta means again, with the idea of going back.",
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
      "conceptId": "cuidado",
      "word": "tener cuidado",
      "meaning": "To be careful.",
      "examples": [
        {
          "es": "Hay que tener cuidado.",
          "en": "You have to be careful."
        },
        {
          "es": "Cuidado.",
          "en": "Careful."
        },
        {
          "es": "Cuidado con el escalón.",
          "en": "Watch the step."
        }
      ]
    },
    {
      "conceptId": "habria-tenido-que",
      "word": "Habría tenido que",
      "meaning": "Would have had to.",
      "note": "Habría tenido que is the conditional perfect of tener que. It reports a past obligation that did not happen, or that someone claimed.",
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
        }
      ]
    }
  ],
  "70": [
    {
      "conceptId": "de-todas-formas",
      "word": "De todas formas",
      "meaning": "Anyway. Regardless.",
      "note": "De todas formas means anyway or regardless. The everyday English is usually anyway, not one way or another.",
      "examples": [
        {
          "es": "De todas formas, vine a buscarlo.",
          "en": "Anyway, I came to look for him."
        },
        {
          "es": "De todas formas, la tengo.",
          "en": "Anyway, I have it."
        }
      ]
    },
    {
      "conceptId": "al-final",
      "word": "al final",
      "meaning": "In the end.",
      "examples": [
        {
          "es": "Al final el niño tenía razón.",
          "en": "In the end the kid was right."
        },
        {
          "es": "Al final no era nada.",
          "en": "In the end it was nothing."
        },
        {
          "es": "Al final tocaron otra rola.",
          "en": "In the end they played another song."
        },
        {
          "es": "Al final sí llegamos a tiempo.",
          "en": "In the end we did arrive on time."
        }
      ]
    },
    {
      "conceptId": "en-fin",
      "word": "En fin",
      "meaning": "Anyway. In short.",
      "note": "En fin wraps up a story and moves on.",
      "examples": [
        {
          "es": "Bueno, en fin, esa es la historia.",
          "en": "Well, anyway, that’s the story."
        },
        {
          "es": "En fin, esa es mi pregunta.",
          "en": "Anyway, that’s my question."
        }
      ]
    },
    {
      "conceptId": "dar-una-mano",
      "word": "Dar una mano",
      "meaning": "To give a hand.",
      "note": "¿Me das una mano? asks for help.",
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
      "conceptId": "dar-una-vuelta",
      "word": "Dar una vuelta",
      "meaning": "To take a walk.",
      "note": "Dar una vuelta means to take a walk, or a spin around.",
      "examples": [
        {
          "es": "Vamos a dar una vuelta.",
          "en": "Let’s take a walk."
        },
        {
          "es": "Demos una vuelta por la ciudad.",
          "en": "Let’s take a walk around the city."
        }
      ]
    },
    {
      "conceptId": "un-par-de",
      "word": "Un par de",
      "meaning": "A couple of.",
      "note": "Un par de means a couple of, usually two or a few.",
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
      "conceptId": "el-agua",
      "word": "El agua",
      "meaning": "The water.",
      "note": "Agua is feminine, but it takes el: el agua fría.",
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
      "conceptId": "puerta-de-atras",
      "word": "La puerta de atrás",
      "meaning": "The back door.",
      "note": "La puerta de atrás is the back door. La puerta de adelante is the front door.",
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
      "conceptId": "ningun-lado",
      "word": "En ningún lado",
      "meaning": "Nowhere. Anywhere.",
      "note": "En ningún lado means nowhere, or anywhere in a negative sentence.",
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
      "conceptId": "en-ese-entonces",
      "word": "En ese entonces",
      "meaning": "Back then.",
      "note": "En ese entonces means at that time, back then.",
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
      "conceptId": "punto-de-vista",
      "word": "Punto de vista",
      "meaning": "Point of view.",
      "note": "Bajo ese punto de vista means from that point of view.",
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
      "conceptId": "a-la-espera",
      "word": "A la espera de",
      "meaning": "Waiting for.",
      "note": "A la espera de means waiting for something.",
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
    }
  ],
  "71": [
    {
      "conceptId": "desde-ya",
      "word": "Desde ya",
      "meaning": "Thanks in advance.",
      "note": "Desde ya, muchas gracias is a thanks-in-advance you will hear, especially in Argentina and Uruguay. In Mexico the usual form is gracias de antemano.",
      "examples": [
        {
          "es": "Desde ya, gracias.",
          "en": "Thanks in advance."
        },
        {
          "es": "Desde ya, muchas gracias.",
          "en": "Thanks so much in advance."
        },
        {
          "es": "Gracias de antemano por tu ayuda.",
          "en": "Thanks in advance for your help."
        }
      ],
      "related": [
        {
          "conceptId": "gracias-de-antemano",
          "form": "gracias de antemano",
          "meaning": "Thanks in advance. The usual Mexican form.",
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
        }
      ]
    },
    {
      "conceptId": "tienes-razon",
      "word": "Tienes razón",
      "meaning": "You’re right.",
      "note": "Tener razón is how you admit someone is right.",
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
      "conceptId": "me-da-igual",
      "word": "Me da igual",
      "meaning": "I don’t care. It’s all the same to me.",
      "note": "Me da igual is the casual I don’t care.",
      "examples": [
        {
          "es": "Me da igual el lugar.",
          "en": "I don’t care about the place."
        },
        {
          "es": "No sé, me da igual.",
          "en": "I don’t know, it’s all the same to me."
        },
        {
          "es": "Me da igual qué libro leamos.",
          "en": "I don’t care which book we read."
        }
      ]
    },
    {
      "conceptId": "puede-que",
      "word": "Puede que",
      "meaning": "It might be that.",
      "note": "Puede que means it might be, and the next verb is subjunctive.",
      "examples": [
        {
          "es": "Puede que llegue tarde.",
          "en": "I might arrive late."
        },
        {
          "es": "Puede que no sea seguro.",
          "en": "It might not be safe."
        },
        {
          "es": "Puede que estén ahí.",
          "en": "They might be there."
        }
      ]
    },
    {
      "conceptId": "ni-siquiera",
      "word": "Ni siquiera",
      "meaning": "Not even.",
      "note": "Ni siquiera means not even.",
      "examples": [
        {
          "es": "Ni siquiera sé la dirección.",
          "en": "I don’t even know the address."
        },
        {
          "es": "Ni siquiera sé dónde está.",
          "en": "I don’t even know where it is."
        },
        {
          "es": "Ni siquiera sabes dónde está.",
          "en": "You don’t even know where it is."
        }
      ]
    },
    {
      "conceptId": "de-hecho",
      "word": "De hecho",
      "meaning": "In fact.",
      "note": "De hecho means in fact.",
      "examples": [
        {
          "es": "De hecho, me hace falta una mano.",
          "en": "In fact, I need a hand."
        },
        {
          "es": "De hecho, me tengo que ir.",
          "en": "In fact, I have to leave."
        },
        {
          "es": "De hecho, ya lo sabía.",
          "en": "In fact, I already knew."
        }
      ]
    },
    {
      "conceptId": "hacer-falta",
      "word": "Me hace falta",
      "meaning": "I need. I’m missing.",
      "note": "Me hace falta takes the thing you need as the subject.",
      "examples": [
        {
          "es": "De hecho, me hace falta una mano.",
          "en": "In fact, I need a hand."
        },
        {
          "es": "Me hace falta tiempo.",
          "en": "I need time."
        },
        {
          "es": "Nos hacen falta un par de años.",
          "en": "We need a couple more years."
        }
      ]
    },
    {
      "conceptId": "de-todas-formas",
      "word": "De todas formas",
      "meaning": "Anyway. Regardless.",
      "note": "De todas formas means anyway or regardless. The everyday English is usually anyway, not one way or another.",
      "examples": [
        {
          "es": "De todas formas, te aviso.",
          "en": "Anyway, I’ll let you know."
        },
        {
          "es": "De todas formas, vine a buscarlo.",
          "en": "Anyway, I came to look for him."
        },
        {
          "es": "De todas formas, la tengo.",
          "en": "Anyway, I have it."
        }
      ]
    },
    {
      "conceptId": "ya-mismo",
      "word": "Ya mismo",
      "meaning": "Right now.",
      "note": "Ya mismo is right now, with urgency.",
      "examples": [
        {
          "es": "Te aviso ya mismo.",
          "en": "I’ll let you know right now."
        },
        {
          "es": "Llámame ya mismo.",
          "en": "Call me right now."
        },
        {
          "es": "Hazlo ya mismo.",
          "en": "Do it right now."
        }
      ]
    },
    {
      "conceptId": "a-menos-que",
      "word": "A menos que",
      "meaning": "Unless.",
      "note": "The verb after a menos que is always subjunctive. Unless is still open, so Spanish does not state it as a fact.",
      "examples": [
        {
          "es": "No salgo a menos que me avisen.",
          "en": "I’m not leaving unless they let me know."
        },
        {
          "es": "A menos que llueva, nos vemos en el parque.",
          "en": "Unless it rains, we’ll meet in the park."
        }
      ]
    },
    {
      "conceptId": "todo-el-mundo",
      "word": "Todo el mundo",
      "meaning": "Everyone.",
      "note": "Todo el mundo takes a singular verb: todo el mundo estaba seguro.",
      "examples": [
        {
          "es": "Todo el mundo estaba de acuerdo.",
          "en": "Everyone agreed."
        },
        {
          "es": "Todo el mundo estaba seguro.",
          "en": "Everyone was sure."
        },
        {
          "es": "Todo el mundo en la casa va a ese lugar.",
          "en": "Everyone in the house goes to that place."
        }
      ]
    },
    {
      "conceptId": "de-acuerdo",
      "word": "De acuerdo",
      "meaning": "Agreed. In agreement.",
      "note": "Estar de acuerdo means to agree. De acuerdo alone means agreed.",
      "examples": [
        {
          "es": "Todo el mundo estaba de acuerdo.",
          "en": "Everyone agreed."
        },
        {
          "es": "No estamos de acuerdo.",
          "en": "We don’t agree."
        },
        {
          "es": "De acuerdo. Nos vemos.",
          "en": "Agreed. See you."
        }
      ]
    },
    {
      "conceptId": "darse-cuenta",
      "word": "darse cuenta",
      "meaning": "To realize.",
      "examples": [
        {
          "es": "Me di cuenta de que no tenía sentido.",
          "en": "I realized it didn’t make sense."
        },
        {
          "es": "Me di cuenta de que estaba perdiendo el tiempo.",
          "en": "I realized I was wasting my time."
        },
        {
          "es": "¿Te diste cuenta de que ya es tarde?",
          "en": "Did you realize it’s already late?"
        }
      ]
    },
    {
      "conceptId": "tener-sentido",
      "word": "Tener sentido",
      "meaning": "To make sense.",
      "note": "No tiene sentido means it doesn’t make sense.",
      "examples": [
        {
          "es": "Me di cuenta de que no tenía sentido.",
          "en": "I realized it didn’t make sense."
        },
        {
          "es": "Eso no tiene sentido.",
          "en": "That doesn’t make sense."
        },
        {
          "es": "Pueden no tener sentido.",
          "en": "They might not make sense."
        }
      ]
    },
    {
      "conceptId": "al-final",
      "word": "al final",
      "meaning": "In the end.",
      "examples": [
        {
          "es": "Al final dimos una vuelta.",
          "en": "In the end we took a walk."
        },
        {
          "es": "Al final tocaron otra rola.",
          "en": "In the end they played another song."
        },
        {
          "es": "Al final sí llegamos a tiempo.",
          "en": "In the end we did arrive on time."
        }
      ]
    },
    {
      "conceptId": "dar-una-vuelta",
      "word": "Dar una vuelta",
      "meaning": "To take a walk.",
      "note": "Dar una vuelta means to take a walk, or a spin around.",
      "examples": [
        {
          "es": "Al final dimos una vuelta.",
          "en": "In the end we took a walk."
        },
        {
          "es": "Vamos a dar una vuelta.",
          "en": "Let’s take a walk."
        },
        {
          "es": "Demos una vuelta por la ciudad.",
          "en": "Let’s take a walk around the city."
        }
      ]
    },
    {
      "conceptId": "al-menos",
      "word": "Al menos",
      "meaning": "At least.",
      "note": "Al menos softens bad news: at least this part is true.",
      "examples": [
        {
          "es": "Al menos llegamos.",
          "en": "At least we arrived."
        },
        {
          "es": "Al menos llegamos a tiempo.",
          "en": "At least we arrived on time."
        },
        {
          "es": "Al menos sé dónde está.",
          "en": "At least I know where it is."
        }
      ]
    },
    {
      "conceptId": "por-supuesto",
      "word": "Por supuesto",
      "meaning": "Of course.",
      "note": "Por supuesto means of course.",
      "examples": [
        {
          "es": "Por supuesto que sí.",
          "en": "Of course."
        },
        {
          "es": "¡Por supuesto!",
          "en": "Of course!"
        },
        {
          "es": "Por supuesto que puedes venir.",
          "en": "Of course you can come."
        }
      ]
    },
    {
      "conceptId": "de-veras",
      "word": "¿De veras?",
      "meaning": "Really?",
      "note": "¿De veras? is a surprised really?",
      "examples": [
        {
          "es": "¿De veras?",
          "en": "Really?"
        },
        {
          "es": "¿De veras? No lo sabía.",
          "en": "Really? I didn’t know."
        }
      ]
    },
    {
      "conceptId": "es-momento-de",
      "word": "Es momento de",
      "meaning": "It’s time to.",
      "note": "Es momento de plus an infinitive means it’s time to do that.",
      "examples": [
        {
          "es": "Es momento de irnos.",
          "en": "It’s time to go."
        },
        {
          "es": "Es momento de tener algo más.",
          "en": "It’s time to have something else."
        }
      ]
    },
    {
      "conceptId": "hacer-caso",
      "word": "Hacer caso",
      "meaning": "To pay attention. To listen to someone.",
      "note": "Hacer caso a alguien means to pay attention to them, or to do what they say.",
      "examples": [
        {
          "es": "No le hagas caso.",
          "en": "Don’t pay attention to him."
        },
        {
          "es": "Les hago caso a mis papás.",
          "en": "I listen to my parents."
        }
      ]
    },
    {
      "conceptId": "en-fin",
      "word": "En fin",
      "meaning": "Anyway. In short.",
      "note": "En fin wraps up a story and moves on.",
      "examples": [
        {
          "es": "En fin, nos vemos.",
          "en": "Anyway, see you."
        },
        {
          "es": "Bueno, en fin, esa es la historia.",
          "en": "Well, anyway, that’s the story."
        },
        {
          "es": "En fin, esa es mi pregunta.",
          "en": "Anyway, that’s my question."
        }
      ]
    }
  ],
  "72": [
    {
      "conceptId": "self-forms-map",
      "word": "Start here: choose the job",
      "meaning": "Spanish uses a different self-form for each job in the sentence.",
      "note": "First choose the subject. Then ask which job you need: the verb acts back on that person, you are emphasizing who did it, the form follows a preposition, or the word is with.",
      "examples": [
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
        },
        {
          "es": "Me veo. Lo hice yo mismo. Es para mí. Ven conmigo.",
          "en": "I see myself. I did it myself. It’s for me. Come with me."
        },
        {
          "es": "Te ves. Lo hiciste tú misma. Es para ti. Ven conmigo.",
          "en": "You see yourself. You did it yourself. It’s for you. Come with me."
        }
      ],
      "related": [
        {
          "conceptId": "reflexive-se",
          "form": "me / te / se / nos",
          "meaning": "The verb acts back on the same person.",
          "note": "Use me for yo, te for tú, se for él, ella, usted, ellos, ellas, and ustedes, and nos for nosotros.",
          "examples": [
            {
              "es": "Me veo en el espejo.",
              "en": "I see myself in the mirror."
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
            },
            {
              "es": "Se cortó con el cuchillo.",
              "en": "He cut himself with the knife."
            }
          ]
        },
        {
          "conceptId": "mi-preposicion",
          "form": "mí / ti / sí",
          "meaning": "The self form after a preposition.",
          "note": "Mí has an accent. Mi without an accent means my. Add mismo, misma, mismos, or mismas when the self meaning needs to be explicit.",
          "examples": [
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
            },
            {
              "es": "Lo compré para mí.",
              "en": "I bought it for myself."
            },
            {
              "es": "Habla de sí misma.",
              "en": "She talks about herself."
            }
          ]
        },
        {
          "conceptId": "conmigo",
          "form": "conmigo / contigo / consigo",
          "meaning": "The special forms after con.",
          "note": "Conmigo and contigo are one word. Use consigo when a third-person subject is with himself or herself. Use con nosotros for with us.",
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
        }
      ]
    },
    {
      "conceptId": "self-forms-yo",
      "word": "yo → me / yo mismo(a) / mí / conmigo",
      "meaning": "The four forms for I and myself.",
      "note": "Read every subject card in the same order: with the verb, emphasis, after a preposition, then with. Mismo is used by a man; misma by a woman.",
      "examples": [
        {
          "es": "Me veo en el espejo.",
          "en": "I see myself in the mirror."
        },
        {
          "es": "Lo hice yo mismo / yo misma.",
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
          "es": "Lo hice yo mismo.",
          "en": "I did it myself."
        }
      ],
      "related": [
        {
          "conceptId": "a-si-mismo",
          "form": "a mí mismo / a mí misma",
          "meaning": "To myself.",
          "examples": [
            {
              "es": "Me hablo a mí mismo.",
              "en": "I talk to myself."
            },
            {
              "es": "Se miente a sí mismo.",
              "en": "He lies to himself."
            },
            {
              "es": "Se habla a sí misma en el espejo.",
              "en": "She talks to herself in the mirror."
            }
          ]
        },
        {
          "conceptId": "por-si-mismo",
          "form": "por mí mismo / por mí misma",
          "meaning": "By myself, without help.",
          "examples": [
            {
              "es": "Lo hice por mí misma.",
              "en": "I did it by myself."
            },
            {
              "es": "Lo hizo por sí mismo.",
              "en": "He did it by himself."
            },
            {
              "es": "Ella lo resolvió por sí misma.",
              "en": "She solved it by herself."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "self-forms-tu",
      "word": "tú → te / tú mismo(a) / ti / contigo",
      "meaning": "The four forms for you and yourself.",
      "note": "Tú has an accent when it means you. Ti never has an accent. Mismo or misma agrees with the person.",
      "examples": [
        {
          "es": "Te ves en la foto.",
          "en": "You see yourself in the photo."
        },
        {
          "es": "Lo hiciste tú mismo / tú misma.",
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
          "es": "Lo hiciste tú misma.",
          "en": "You did it yourself."
        },
        {
          "es": "Lo arreglaste tú mismo.",
          "en": "You fixed it yourself."
        }
      ],
      "related": [
        {
          "conceptId": "a-si-mismo",
          "form": "a ti mismo / a ti misma",
          "meaning": "To yourself.",
          "examples": [
            {
              "es": "Te estás mintiendo a ti mismo.",
              "en": "You’re lying to yourself."
            },
            {
              "es": "Se miente a sí mismo.",
              "en": "He lies to himself."
            },
            {
              "es": "Se habla a sí misma en el espejo.",
              "en": "She talks to herself in the mirror."
            }
          ]
        },
        {
          "conceptId": "por-si-mismo",
          "form": "por ti mismo / por ti misma",
          "meaning": "By yourself, without help.",
          "examples": [
            {
              "es": "Lo hiciste por ti misma.",
              "en": "You did it by yourself."
            },
            {
              "es": "Lo hizo por sí mismo.",
              "en": "He did it by himself."
            },
            {
              "es": "Ella lo resolvió por sí misma.",
              "en": "She solved it by herself."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "self-forms-third-singular",
      "word": "él / ella / usted → se / mismo(a) / sí / consigo",
      "meaning": "The forms for himself, herself, and yourself formal.",
      "note": "Use se with the verb. For emphasis, name the subject: él mismo, ella misma, or usted mismo/a. Use sí when the preposition refers back to that same person.",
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
      ],
      "related": [
        {
          "conceptId": "seguro-de-si-mismo",
          "form": "seguro de sí mismo / segura de sí misma",
          "meaning": "Sure of himself or herself. Confident.",
          "examples": [
            {
              "es": "Él está seguro de sí mismo.",
              "en": "He’s sure of himself."
            },
            {
              "es": "Está muy seguro de sí mismo.",
              "en": "He’s very sure of himself."
            },
            {
              "es": "Es muy segura de sí misma.",
              "en": "She’s very sure of herself."
            }
          ]
        },
        {
          "conceptId": "por-si-mismo",
          "form": "por sí mismo / por sí misma",
          "meaning": "By himself or herself, without help.",
          "examples": [
            {
              "es": "Ella lo armó por sí misma.",
              "en": "She assembled it by herself."
            },
            {
              "es": "Lo hizo por sí mismo.",
              "en": "He did it by himself."
            },
            {
              "es": "Ella lo resolvió por sí misma.",
              "en": "She solved it by herself."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "self-forms-nosotros",
      "word": "nosotros(as) → nos / mismos(as) / nosotros(as) / con nosotros(as)",
      "meaning": "The forms for we and ourselves.",
      "note": "Nosotros does not turn into sí after a preposition. Keep nosotros or nosotras, and add mismos or mismas when you need explicit ourselves.",
      "examples": [
        {
          "es": "Nos vemos en el espejo.",
          "en": "We see ourselves in the mirror."
        },
        {
          "es": "Lo hicimos nosotros mismos / nosotras mismas.",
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
          "es": "Lo hicimos nosotros mismos.",
          "en": "We did it ourselves."
        },
        {
          "es": "Nos ayudamos el uno al otro.",
          "en": "We help each other."
        }
      ],
      "related": [
        {
          "conceptId": "por-si-mismo",
          "form": "por nosotros mismos / por nosotras mismas",
          "meaning": "By ourselves, without help.",
          "examples": [
            {
              "es": "Lo hicimos por nosotros mismos.",
              "en": "We did it by ourselves."
            },
            {
              "es": "Lo hizo por sí mismo.",
              "en": "He did it by himself."
            },
            {
              "es": "Ella lo resolvió por sí misma.",
              "en": "She solved it by herself."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "self-forms-third-plural",
      "word": "ellos / ellas / ustedes → se / mismos(as) / sí / consigo",
      "meaning": "The forms for themselves and yourselves plural.",
      "note": "Use se with the verb. For emphasis, use ellos mismos, ellas mismas, or ustedes mismos/as. After a preposition that points back to the same group, use sí mismos/as.",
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
      ],
      "related": [
        {
          "conceptId": "consigo",
          "form": "con ellos mismos / con ellas mismas",
          "meaning": "With themselves.",
          "note": "In everyday Mexican Spanish, con él mismo, con ella misma, or con ellos mismos often sounds more natural than consigo.",
          "examples": [
            {
              "es": "Hablan con ellos mismos.",
              "en": "They talk to themselves."
            },
            {
              "es": "Habla consigo mismo.",
              "en": "He talks to himself."
            },
            {
              "es": "Siempre lleva las llaves consigo.",
              "en": "She always carries the keys with her."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "uno-al-otro",
      "word": "each other → nos / se",
      "meaning": "Ourselves and themselves can become each other in context.",
      "note": "Nos and se can point inward to each person or across to the other people. Add el uno al otro, la una a la otra, or entre sí when the sentence could be unclear.",
      "examples": [
        {
          "es": "Nos ayudamos.",
          "en": "We help each other."
        },
        {
          "es": "Se miraron el uno al otro.",
          "en": "They looked at each other."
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
    }
  ],
  "73": [
    {
      "conceptId": "hubiera",
      "word": "Si hubiera",
      "meaning": "If I had.",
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
      ],
      "note": "Si hubiera plus a participle puts the if-clause in the unreal past. The result uses habría."
    },
    {
      "conceptId": "conditional-perfect",
      "word": "Habría",
      "meaning": "Would have.",
      "examples": [
        {
          "es": "No habría ido ahí.",
          "en": "I wouldn’t have gone there."
        },
        {
          "es": "Si él hubiera sido más claro, no habría pasado.",
          "en": "If he had been clearer, it wouldn’t have happened."
        },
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
        }
      ],
      "note": "Habría plus a participle is would have. The pronoun goes before habría: no lo habría comprado."
    },
    {
      "conceptId": "habria-tenido-que",
      "word": "Habría tenido que",
      "meaning": "Would have had to.",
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
        }
      ],
      "note": "This is the past of tendría que. It shows up when someone reports what would have been required."
    },
    {
      "conceptId": "haya",
      "word": "Haya",
      "meaning": "There be. Subjunctive of hay.",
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
      ],
      "note": "Hay becomes haya after tal vez, quiero que, and other subjunctive triggers."
    },
    {
      "conceptId": "una-vez-que-haya",
      "word": "Una vez que haya",
      "meaning": "Once someone has done it.",
      "examples": [
        {
          "es": "Una vez que Marta haya salido, empezamos.",
          "en": "Once Marta has left, we’ll start."
        },
        {
          "es": "Una vez que el hombre haya salido, empezamos.",
          "en": "Once the man has left, we’ll start."
        },
        {
          "es": "Una vez que hayas comido, salimos.",
          "en": "Once you have eaten, we’ll go out."
        },
        {
          "es": "Una vez que ella haya llegado, salimos.",
          "en": "Once she has arrived, we’ll leave."
        }
      ],
      "note": "Una vez que haya plus a participle means once that thing has happened."
    },
    {
      "conceptId": "de-hecho",
      "word": "De hecho",
      "meaning": "In fact.",
      "examples": [
        {
          "es": "De hecho, habría tenido que irme esa noche.",
          "en": "In fact, I would have had to leave that night."
        },
        {
          "es": "De hecho, me tengo que ir.",
          "en": "In fact, I have to leave."
        },
        {
          "es": "De hecho, ya lo sabía.",
          "en": "In fact, I already knew."
        }
      ],
      "note": "De hecho can introduce a longer reported fact, including habría tenido que."
    }
  ],
  "74": [
    {
      "conceptId": "de-veras",
      "word": "¿De veras?",
      "meaning": "Really?",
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
      ],
      "note": "¿De veras? is a surprised really? Lesson 69 introduced it. This lesson puts it next to the other really phrases."
    },
    {
      "conceptId": "de-hecho",
      "word": "De hecho",
      "meaning": "In fact.",
      "examples": [
        {
          "es": "De hecho, ya lo sabía.",
          "en": "In fact, I already knew."
        },
        {
          "es": "De hecho, el guardia le dijo que habría tenido que irse.",
          "en": "In fact, the guard told him he would have had to leave."
        },
        {
          "es": "De hecho, me tengo que ir.",
          "en": "In fact, I have to leave."
        }
      ],
      "note": "De hecho can open a short fact or a longer reported sentence."
    },
    {
      "conceptId": "en-serio",
      "word": "En serio",
      "meaning": "Seriously. Really.",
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
      ],
      "note": "¿En serio? asks if someone means it. En serio after a statement means you are not joking."
    },
    {
      "conceptId": "en-verdad",
      "word": "En verdad",
      "meaning": "Actually. In truth.",
      "examples": [
        {
          "es": "En verdad, no estoy seguro.",
          "en": "Actually, I’m not sure."
        },
        {
          "es": "En verdad, todavía no termino.",
          "en": "Actually, I’m still not finished."
        },
        {
          "es": "De verdad, gracias.",
          "en": "Really, thank you."
        }
      ],
      "note": "En verdad and de verdad both mean actually, or truly.",
      "related": [
        {
          "conceptId": "en-verdad",
          "form": "de verdad",
          "meaning": "Really. Truly.",
          "examples": [
            {
              "es": "De verdad, gracias.",
              "en": "Really, thank you."
            },
            {
              "es": "En verdad, no estoy seguro.",
              "en": "Actually, I’m not sure."
            }
          ]
        }
      ]
    },
    {
      "conceptId": "realmente",
      "word": "Realmente",
      "meaning": "Really. Truly.",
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
      ],
      "note": "Realmente sits with the verb: realmente no sé."
    },
    {
      "conceptId": "de-nada",
      "word": "De nada",
      "meaning": "You’re welcome.",
      "examples": [
        {
          "es": "De nada.",
          "en": "You’re welcome."
        },
        {
          "es": "De nada, fue un gusto.",
          "en": "You’re welcome, it was a pleasure."
        }
      ],
      "note": "De nada is the everyday reply to gracias."
    }
  ],
  "75": [
    {
      "conceptId": "ni-bien",
      "word": "Ni bien",
      "meaning": "As soon as.",
      "examples": [
        {
          "es": "Ni bien llegue, te aviso.",
          "en": "As soon as I arrive, I’ll let you know."
        },
        {
          "es": "Ni bien eso pase, se lo digo.",
          "en": "As soon as that happens, I’ll tell him."
        },
        {
          "es": "Ni bien termine, te llamo.",
          "en": "As soon as I finish, I’ll call you."
        },
        {
          "es": "Ni bien llegue, te llamo.",
          "en": "As soon as I arrive, I’ll call you."
        }
      ],
      "note": "Ni bien is a casual as soon as. The next verb is often subjunctive when the moment is still ahead."
    },
    {
      "conceptId": "sea-lo-que-sea",
      "word": "Sea lo que sea",
      "meaning": "Whatever it is. No matter what.",
      "examples": [
        {
          "es": "Sea lo que sea, te ayudo.",
          "en": "No matter what, I’ll help you."
        },
        {
          "es": "Sea lo que sea, voy a estar ahí.",
          "en": "No matter what, I’m going to be there."
        },
        {
          "es": "Sea lo que sea, avísame.",
          "en": "Whatever it is, let me know."
        }
      ],
      "note": "Sea lo que sea means no matter what happens.",
      "related": [
        {
          "conceptId": "el-que-sea",
          "form": "el que sea",
          "meaning": "Whichever one.",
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
          ],
          "note": "Lo que sea means whatever."
        }
      ]
    },
    {
      "conceptId": "si-o-si",
      "word": "Sí o sí",
      "meaning": "One way or another. Definitely.",
      "examples": [
        {
          "es": "Sí o sí tengo que ir.",
          "en": "I have to go, one way or another."
        },
        {
          "es": "Sí o sí vamos mañana.",
          "en": "We’re going tomorrow, no matter what."
        },
        {
          "es": "Sí o sí hay que pagar hoy.",
          "en": "We have to pay today, one way or another."
        }
      ],
      "note": "Sí o sí means it will happen either way."
    },
    {
      "conceptId": "de-una-vez-por-todas",
      "word": "De una vez por todas",
      "meaning": "Once and for all.",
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
      "conceptId": "no-importa",
      "word": "No importa",
      "meaning": "It doesn’t matter.",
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
      "conceptId": "hay-que",
      "word": "Hay que",
      "meaning": "You have to.",
      "examples": [
        {
          "es": "Hay que tener cuidado.",
          "en": "You have to be careful."
        },
        {
          "es": "Hay que ir de noche.",
          "en": "You have to go at night."
        },
        {
          "es": "Hay que llevar el pasaporte.",
          "en": "You have to bring your passport."
        },
        {
          "es": "Hay que pagar en el banco.",
          "en": "You have to pay at the bank."
        }
      ],
      "note": "Hay que is an impersonal you-have-to. It does not name who."
    }
  ],
  "76": [
    {
      "conceptId": "es-que",
      "word": "Es que",
      "meaning": "It’s that. The thing is.",
      "examples": [
        {
          "es": "Es que no la tengo.",
          "en": "The thing is, I don’t have it."
        },
        {
          "es": "Es que se había ido.",
          "en": "The thing is, she had left."
        },
        {
          "es": "Es que no tuve tiempo.",
          "en": "The thing is, I didn’t have time."
        },
        {
          "es": "Es que no está.",
          "en": "The thing is, it isn’t here."
        }
      ],
      "note": "Es que opens the reason."
    },
    {
      "conceptId": "es-mas",
      "word": "Es más",
      "meaning": "What’s more.",
      "examples": [
        {
          "es": "Es más, es muy bueno.",
          "en": "What’s more, it’s very good."
        },
        {
          "es": "Es más, ya hablamos.",
          "en": "What’s more, we already talked."
        },
        {
          "es": "Es más, ya lo terminé.",
          "en": "What’s more, I already finished it."
        },
        {
          "es": "Es más, ya lo sabía.",
          "en": "What’s more, I already knew."
        }
      ],
      "note": "Es más adds a stronger point after the first one."
    },
    {
      "conceptId": "para-entonces",
      "word": "Para entonces",
      "meaning": "By then.",
      "examples": [
        {
          "es": "Para entonces ya se habrá ido.",
          "en": "By then she will already have left."
        },
        {
          "es": "Para entonces ya habremos llegado.",
          "en": "By then we will already have arrived."
        }
      ],
      "note": "Para entonces looks forward to a later moment."
    },
    {
      "conceptId": "era-tiempo-de",
      "word": "Era tiempo de",
      "meaning": "It was time to.",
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
      "conceptId": "mejor-que-nunca",
      "word": "Mejor que nunca",
      "meaning": "Better than ever.",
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
      "conceptId": "no-seas-asi",
      "word": "No seas así",
      "meaning": "Don’t be like that.",
      "examples": [
        {
          "es": "No seas así.",
          "en": "Don’t be like that."
        },
        {
          "es": "No sea así, por favor.",
          "en": "Don’t be like that, please."
        }
      ],
      "note": "No seas así is tú. No sea así is usted."
    },
    {
      "conceptId": "por-suerte",
      "word": "Por suerte",
      "meaning": "Fortunately.",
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
        }
      ]
    },
    {
      "conceptId": "sobre-todo",
      "word": "Sobre todo",
      "meaning": "Especially.",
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
      "conceptId": "que-bueno-que",
      "word": "Qué bueno que",
      "meaning": "How nice that.",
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
      ],
      "note": "Qué bueno que takes the subjunctive: seas, not eres."
    },
    {
      "conceptId": "no-se-preocupe",
      "word": "No te preocupes",
      "meaning": "Don’t worry.",
      "examples": [
        {
          "es": "No te preocupes, lo vas a encontrar.",
          "en": "Don’t worry, you’re going to find it."
        },
        {
          "es": "No se preocupe.",
          "en": "Don’t worry."
        },
        {
          "es": "No te preocupes.",
          "en": "Don’t worry."
        }
      ],
      "note": "No te preocupes is tú. No se preocupe is usted."
    }
  ],
  "77": [
    {
      "conceptId": "con-carino",
      "word": "Con cariño",
      "meaning": "Nicely. With affection.",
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
      ],
      "note": "Hacer algo con cariño means to do it nicely."
    },
    {
      "conceptId": "que-suerte",
      "word": "Qué suerte",
      "meaning": "What luck.",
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
      "conceptId": "gracias-a-dios",
      "word": "Gracias a Dios",
      "meaning": "Thank God.",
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
      "conceptId": "como-si",
      "word": "Como si",
      "meaning": "As if.",
      "examples": [
        {
          "es": "Habla como si fuera el jefe.",
          "en": "He talks as if he were the boss."
        },
        {
          "es": "Como si no importara.",
          "en": "As if it didn't matter."
        }
      ],
      "note": "Como si takes the imperfect subjunctive: fuera, not es."
    },
    {
      "conceptId": "ni-ni",
      "word": "Ni … ni",
      "meaning": "Neither … nor.",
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
      "conceptId": "dar-un-paso",
      "word": "Dar un paso",
      "meaning": "To take a step.",
      "examples": [
        {
          "es": "Dio un paso atrás.",
          "en": "He took a step back."
        },
        {
          "es": "Da un paso adelante.",
          "en": "Take a step forward."
        }
      ],
      "note": "Spanish gives a step: dar un paso."
    },
    {
      "conceptId": "a-mi-lado",
      "word": "A mi lado",
      "meaning": "Next to me.",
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
      "conceptId": "tiene-de-todo",
      "word": "Tiene de todo",
      "meaning": "It has everything.",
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
      "conceptId": "me-tuve-que-ir",
      "word": "Me tuve que ir",
      "meaning": "I had to leave.",
      "examples": [
        {
          "es": "Me tuve que ir de la ciudad.",
          "en": "I had to leave the city."
        },
        {
          "es": "Me tuve que ir temprano.",
          "en": "I had to leave early."
        }
      ],
      "note": "Me tuve que ir often means something forced the leaving."
    },
    {
      "conceptId": "en-ese-caso",
      "word": "En ese caso",
      "meaning": "In that case.",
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
      "conceptId": "hacer-un-trato",
      "word": "Hacer un trato",
      "meaning": "To make a deal.",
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
      "conceptId": "el-arma",
      "word": "El arma",
      "meaning": "The weapon.",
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
      ],
      "note": "Arma is feminine, but it takes el: el arma nueva."
    }
  ],
  "78": [
    {
      "conceptId": "hubiera",
      "word": "Si hubiera",
      "meaning": "If I had.",
      "examples": [
        {
          "es": "Si hubiera sabido, te habría avisado.",
          "en": "If I had known, I would have told you."
        },
        {
          "es": "Si hubiera tenido tiempo, habría ido.",
          "en": "If I had had time, I would have gone."
        }
      ]
    },
    {
      "conceptId": "habria-tenido-que",
      "word": "Habría tenido que",
      "meaning": "Would have had to.",
      "examples": [
        {
          "es": "Habría tenido que irme.",
          "en": "I would have had to leave."
        },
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
        }
      ]
    },
    {
      "conceptId": "de-veras",
      "word": "¿De veras?",
      "meaning": "Really?",
      "examples": [
        {
          "es": "¿De veras?",
          "en": "Really?"
        },
        {
          "es": "¿De veras? No lo sabía.",
          "en": "Really? I didn’t know."
        }
      ]
    },
    {
      "conceptId": "en-serio",
      "word": "En serio",
      "meaning": "Seriously.",
      "examples": [
        {
          "es": "¿En serio quieres ir?",
          "en": "Do you seriously want to go?"
        },
        {
          "es": "En serio, no es broma.",
          "en": "Seriously, it’s not a joke."
        }
      ]
    },
    {
      "conceptId": "ni-bien",
      "word": "Ni bien",
      "meaning": "As soon as.",
      "examples": [
        {
          "es": "Ni bien llegue, te aviso.",
          "en": "As soon as I arrive, I’ll let you know."
        },
        {
          "es": "Ni bien termine, te llamo.",
          "en": "As soon as I finish, I’ll call you."
        }
      ]
    },
    {
      "conceptId": "sea-lo-que-sea",
      "word": "Sea lo que sea",
      "meaning": "No matter what.",
      "examples": [
        {
          "es": "Sea lo que sea, te ayudo.",
          "en": "No matter what, I’ll help you."
        },
        {
          "es": "Sea lo que sea, avísame.",
          "en": "Whatever it is, let me know."
        }
      ]
    },
    {
      "conceptId": "es-que",
      "word": "Es que",
      "meaning": "The thing is.",
      "examples": [
        {
          "es": "Es que no la tengo.",
          "en": "The thing is, I don’t have it."
        },
        {
          "es": "Es que no tuve tiempo.",
          "en": "The thing is, I didn’t have time."
        }
      ]
    },
    {
      "conceptId": "por-suerte",
      "word": "Por suerte",
      "meaning": "Fortunately.",
      "examples": [
        {
          "es": "Por suerte hay lugar.",
          "en": "Fortunately there’s space."
        },
        {
          "es": "Por suerte no tengo que preocuparme.",
          "en": "Fortunately I don’t have to worry."
        },
        {
          "es": "Por suerte ya llegamos.",
          "en": "Fortunately we already arrived."
        }
      ]
    },
    {
      "conceptId": "me-tuve-que-ir",
      "word": "Me tuve que ir",
      "meaning": "I had to leave.",
      "examples": [
        {
          "es": "Me tuve que ir.",
          "en": "I had to leave."
        },
        {
          "es": "Me tuve que ir de la ciudad.",
          "en": "I had to leave the city."
        },
        {
          "es": "Me tuve que ir temprano.",
          "en": "I had to leave early."
        }
      ]
    },
    {
      "conceptId": "de-nada",
      "word": "De nada",
      "meaning": "You’re welcome.",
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
      "conceptId": "haya",
      "word": "Haya",
      "meaning": "There be.",
      "examples": [
        {
          "es": "Tal vez haya lugar.",
          "en": "Maybe there’s space."
        },
        {
          "es": "Quiero que haya espacio.",
          "en": "I want there to be space."
        }
      ]
    },
    {
      "conceptId": "no-importa",
      "word": "No importa",
      "meaning": "It doesn’t matter.",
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
      "conceptId": "si-o-si",
      "word": "Sí o sí",
      "meaning": "One way or another. Definitely.",
      "note": "Sí o sí means it will happen either way.",
      "examples": [
        {
          "es": "Sí o sí tengo que ir.",
          "en": "I have to go, one way or another."
        },
        {
          "es": "Sí o sí hay que pagar hoy.",
          "en": "We have to pay today, one way or another."
        }
      ]
    },
    {
      "conceptId": "que-bueno-que",
      "word": "Qué bueno que",
      "meaning": "How nice that.",
      "note": "Qué bueno que takes the subjunctive: qué bueno que seas tú.",
      "examples": [
        {
          "es": "Qué bueno que seas tú.",
          "en": "How nice that it’s you."
        },
        {
          "es": "Qué bueno que hayas venido.",
          "en": "How nice that you came."
        }
      ]
    },
    {
      "conceptId": "a-mi-lado",
      "word": "A mi lado",
      "meaning": "Next to me.",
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
      "conceptId": "hacer-un-trato",
      "word": "Hacer un trato",
      "meaning": "To make a deal.",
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
    }
  ]
}
