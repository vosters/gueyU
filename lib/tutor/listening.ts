import type { ListeningScene } from "./lesson-types"

/** A new two-person scene for the listening node of each lesson. */
export const LISTENING_SCENES: Record<number, ListeningScene> = {
  "1": {
    "setup": "Mariana runs into her cousin Luis outside a café.",
    "speakers": {
      "a": {
        "name": "Mariana",
        "voice": "coral"
      },
      "b": {
        "name": "Luis",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¡Luis! Te ves distinto con barba.",
        "en": "Luis! You look different with a beard."
      },
      {
        "speaker": "b",
        "es": "Me la dejé crecer. ¿Cómo me veo?",
        "en": "I grew it out. How do I look?"
      },
      {
        "speaker": "a",
        "es": "Te ves más grande. Aunque pareces de buen humor.",
        "en": "You look older. You seem in a good mood, though."
      },
      {
        "speaker": "b",
        "es": "Dormí poquito. Con esta camisa me veo mayor.",
        "en": "I slept a little. In this shirt I look older."
      },
      {
        "speaker": "a",
        "es": "No. Te pareces a tu tío cuando sonríes.",
        "en": "No. You look like your uncle when you smile."
      },
      {
        "speaker": "b",
        "es": "Eso dice mi mamá. Parece mentira que ya tenga treinta.",
        "en": "That's what my mom says. It seems unreal that I'm already thirty."
      },
      {
        "speaker": "a",
        "es": "Se ve que el viaje te sentó bien.",
        "en": "You can tell the trip did you good."
      },
      {
        "speaker": "b",
        "es": "Sí. Parece que me voy a quedar en la ciudad.",
        "en": "Yes. It looks like I'm going to stay in the city."
      },
      {
        "speaker": "a",
        "es": "Bueno, pues quédate. Se ve que te gusta aquí.",
        "en": "Okay, then stay. You can tell you like it here."
      },
      {
        "speaker": "b",
        "es": "Sí. Parece que ya me acostumbré.",
        "en": "Yes. It looks like I already got used to it."
      }
    ],
    "gist": {
      "prompt": "What are Mariana and Luis mostly talking about?",
      "answer": "How Luis looks and seems",
      "choices": [
        "How Luis looks and seems",
        "Where they will eat tonight",
        "A rent increase",
        "A job Luis already accepted"
      ],
      "conceptIds": [
        "verse",
        "parecer"
      ]
    },
    "detail": {
      "prompt": "What has Luis grown?",
      "answer": "A beard",
      "choices": [
        "A beard",
        "Long hair",
        "Only a mustache",
        "Nothing"
      ],
      "conceptIds": [
        "con-feature",
        "verse"
      ]
    },
    "inference": {
      "prompt": "What does Luis expect to do?",
      "answer": "Stay in the city",
      "choices": [
        "Stay in the city",
        "Go back home tomorrow",
        "Shave tonight",
        "Visit his uncle"
      ],
      "conceptIds": [
        "parece-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Te ves más grande.",
      "choices": [
        "Te ves más grande.",
        "Pareces más grande.",
        "Te pareces más grande.",
        "Me veo más grande."
      ],
      "conceptIds": [
        "verse",
        "parecer"
      ],
      "rule": "Te ves is how you look. Pareces is how you seem.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "It looks like I'm going to stay in the city.",
      "choices": [
        "It looks like I'm going to stay in the city.",
        "It seems unreal that I stayed in the city.",
        "I look like the city.",
        "You can tell I left the city."
      ],
      "conceptIds": [
        "parece-que"
      ],
      "rule": "Parece que… means it looks like…",
      "line": 7
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "como-me-veo",
        "verse"
      ],
      "rule": "¿Cómo me veo? asks how I look."
    }
  },
  "2": {
    "setup": "Sofía and Diego are comparing apartments.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Diego",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Ya viste el departamento de la Roma?",
        "en": "Did you already see the apartment in Roma?"
      },
      {
        "speaker": "b",
        "es": "Quise verlo ayer, pero ya lo habían apartado.",
        "en": "I tried to see it yesterday, but they had already reserved it."
      },
      {
        "speaker": "a",
        "es": "Yo quería uno con elevador.",
        "en": "I wanted one with an elevator."
      },
      {
        "speaker": "b",
        "es": "El de Narvarte tiene elevador y la renta no está tan alta.",
        "en": "The one in Narvarte has an elevator and the rent isn't that high."
      },
      {
        "speaker": "a",
        "es": "Quería pagar menos, pero ese me gusta.",
        "en": "I wanted to pay less, but I like that one."
      },
      {
        "speaker": "b",
        "es": "Yo no quise el de Coyoacán porque era muy oscuro.",
        "en": "I didn't want the one in Coyoacán because it was very dark."
      },
      {
        "speaker": "a",
        "es": "Si me mudo, necesito un lugar cerca del metro.",
        "en": "If I move, I need a place near the metro."
      },
      {
        "speaker": "b",
        "es": "Entonces vamos a verlo el sábado.",
        "en": "Then let's go see it on Saturday."
      },
      {
        "speaker": "a",
        "es": "Bueno. Si el elevador sirve, me mudo el sábado.",
        "en": "Okay. If the elevator works, I'll move on Saturday."
      },
      {
        "speaker": "b",
        "es": "Yo también quiero un lugar con luz. Vale la pena verlo.",
        "en": "I also want a bright place. It's worth seeing it."
      }
    ],
    "gist": {
      "prompt": "What are they deciding?",
      "answer": "Which apartment to rent",
      "choices": [
        "Which apartment to rent",
        "Which café to visit",
        "Whether to sell a business",
        "Where to spend vacation"
      ],
      "conceptIds": [
        "departamento",
        "mudarse"
      ]
    },
    "detail": {
      "prompt": "Why didn't Diego want the Coyoacán apartment?",
      "answer": "It was very dark.",
      "choices": [
        "It was very dark.",
        "It had no elevator.",
        "The rent was too high.",
        "It was already reserved."
      ],
      "conceptIds": [
        "no-quise",
        "departamento"
      ]
    },
    "inference": {
      "prompt": "When will they look at the Narvarte apartment?",
      "answer": "Saturday",
      "choices": [
        "Saturday",
        "Today",
        "Tomorrow morning",
        "Next month"
      ],
      "conceptIds": [
        "departamento"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Yo quería uno con elevador.",
      "choices": [
        "Yo quería uno con elevador.",
        "Yo quise uno con elevador.",
        "Yo no quise uno con elevador.",
        "Yo quiero uno sin elevador."
      ],
      "conceptIds": [
        "queria",
        "quise-vs-queria"
      ],
      "rule": "Quería is the ongoing wish. Quise is the attempt.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I tried to see it yesterday, but they had already reserved it.",
      "choices": [
        "I tried to see it yesterday, but they had already reserved it.",
        "I wanted to see it yesterday, and it was still free.",
        "I didn't want to see it yesterday.",
        "I moved there yesterday."
      ],
      "conceptIds": [
        "quise",
        "apartar",
        "past-perfect"
      ],
      "rule": "Quise is the completed attempt. Apartar is to reserve.",
      "line": 1
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "departamento"
      ]
    }
  },
  "3": {
    "setup": "Carla and Iván talk about the club.",
    "speakers": {
      "a": {
        "name": "Carla",
        "voice": "coral"
      },
      "b": {
        "name": "Iván",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Decidí quedarme con el club este año.",
        "en": "I decided to keep the club this year."
      },
      {
        "speaker": "b",
        "es": "¿Y las juntas de los lunes?",
        "en": "And the Monday meetings?"
      },
      {
        "speaker": "a",
        "es": "Dejé de ir. Intento mejorar el margen.",
        "en": "I stopped going. I'm trying to improve the margin."
      },
      {
        "speaker": "b",
        "es": "Yo estoy pensando en abrir otra sucursal.",
        "en": "I'm thinking about opening another branch."
      },
      {
        "speaker": "a",
        "es": "Acabo de hablar con la contadora. Dice que vale la pena.",
        "en": "I just talked with the accountant. She says it's worth it."
      },
      {
        "speaker": "b",
        "es": "Entonces termino de revisar los números hoy.",
        "en": "Then I'll finish reviewing the numbers today."
      },
      {
        "speaker": "a",
        "es": "No te preocupes por el préstamo. Yo lo arreglo.",
        "en": "Don't worry about the loan. I'll handle it."
      },
      {
        "speaker": "b",
        "es": "Sale. Mañana empiezo a armar el plan.",
        "en": "Okay. Tomorrow I start putting the plan together."
      },
      {
        "speaker": "a",
        "es": "Vale. Yo sigo cuidando el margen del club.",
        "en": "Okay. I'll keep looking after the club's margin."
      },
      {
        "speaker": "b",
        "es": "Y yo pienso en la sucursal. Empezamos el lunes.",
        "en": "And I'll think about the branch. We start Monday."
      }
    ],
    "gist": {
      "prompt": "What is the conversation about?",
      "answer": "Whether the club is worth keeping and expanding",
      "choices": [
        "Whether the club is worth keeping and expanding",
        "A doctor's appointment",
        "A weekend trip",
        "A restaurant order"
      ],
      "conceptIds": [
        "decidir",
        "vale-la-pena"
      ]
    },
    "detail": {
      "prompt": "Who did Carla just talk with?",
      "answer": "The accountant",
      "choices": [
        "The accountant",
        "The landlord",
        "Her sister",
        "The waiter"
      ],
      "conceptIds": [
        "acabar-de"
      ]
    },
    "inference": {
      "prompt": "What will Iván do tomorrow?",
      "answer": "Start putting the plan together",
      "choices": [
        "Start putting the plan together",
        "Stop working at the club",
        "Close the branch",
        "Take a Monday meeting"
      ],
      "conceptIds": [
        "empezar-a"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Dejé de ir.",
      "choices": [
        "Dejé de ir.",
        "Dejo de ir.",
        "Decidí ir.",
        "Intento ir."
      ],
      "conceptIds": [
        "dejar-de"
      ],
      "rule": "Dejar de + infinitive means to stop doing something.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I'm thinking about opening another branch.",
      "choices": [
        "I'm thinking about opening another branch.",
        "I decided to close the branch.",
        "I stopped opening branches.",
        "I just opened another branch."
      ],
      "conceptIds": [
        "pensar-en"
      ],
      "rule": "Pensar en + infinitive is thinking about doing something.",
      "line": 3
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "acabar-de",
        "vale-la-pena"
      ]
    }
  },
  "4": {
    "setup": "Ana tells Pablo some news about Laura.",
    "speakers": {
      "a": {
        "name": "Ana",
        "voice": "coral"
      },
      "b": {
        "name": "Pablo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Acabo de enterarme de que Laura está soltera.",
        "en": "I just found out Laura is single."
      },
      {
        "speaker": "b",
        "es": "¿En serio? ¿Quién te lo dijo?",
        "en": "Seriously? Who told you?"
      },
      {
        "speaker": "a",
        "es": "Me lo contó mi hermana. La verdad me cae muy bien.",
        "en": "My sister told me. Honestly, I really like her."
      },
      {
        "speaker": "b",
        "es": "Entonces invítala a salir.",
        "en": "Then ask her out."
      },
      {
        "speaker": "a",
        "es": "Quiero escribirle, pero no sé si la llamo.",
        "en": "I want to write to her, but I don't know if I'll call her."
      },
      {
        "speaker": "b",
        "es": "Llámala. Si la extrañas, díselo.",
        "en": "Call her. If you miss her, tell her."
      },
      {
        "speaker": "a",
        "es": "Busco a alguien que quiera platicar en serio.",
        "en": "I'm looking for someone who wants to talk seriously."
      },
      {
        "speaker": "b",
        "es": "Ella es así. No lo pienses tanto.",
        "en": "She's like that. Don't overthink it."
      },
      {
        "speaker": "a",
        "es": "Está bien. Le escribo ahorita y le digo que la extraño.",
        "en": "Okay. I'll write to her now and tell her I miss her."
      },
      {
        "speaker": "b",
        "es": "Eso. Y no te preocupes tanto por lo que va a decir.",
        "en": "That's it. And don't worry so much about what she'll say."
      }
    ],
    "gist": {
      "prompt": "What is Ana unsure about?",
      "answer": "Whether to write to Laura or call her",
      "choices": [
        "Whether to write to Laura or call her",
        "Whether to move apartments",
        "Whether to keep the club",
        "Whether to see a doctor"
      ],
      "conceptIds": [
        "alguien-que",
        "caer-bien"
      ]
    },
    "detail": {
      "prompt": "Who told Ana the news?",
      "answer": "Her sister",
      "choices": [
        "Her sister",
        "Pablo",
        "Laura herself",
        "A coworker"
      ],
      "conceptIds": [
        "double-object-pronouns",
        "enterarse-de"
      ]
    },
    "inference": {
      "prompt": "What does Pablo want Ana to do?",
      "answer": "Call Laura",
      "choices": [
        "Call Laura",
        "Ignore Laura",
        "Ask his sister",
        "Wait a month"
      ],
      "conceptIds": [
        "object-pronouns",
        "extranar"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Me lo contó mi hermana.",
      "choices": [
        "Me lo contó mi hermana.",
        "Me la contó mi hermana.",
        "Le lo contó mi hermana.",
        "Se me contó mi hermana."
      ],
      "conceptIds": [
        "double-object-pronouns"
      ],
      "rule": "Me lo is the double object pronoun.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I just found out Laura is single.",
      "choices": [
        "I just found out Laura is single.",
        "I stopped finding out Laura is single.",
        "I want Laura to stay single.",
        "Laura just found out about me."
      ],
      "conceptIds": [
        "acabar-de",
        "enterarse-de"
      ],
      "rule": "Acabar de is to have just done something.",
      "line": 0
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "object-pronouns"
      ]
    }
  },
  "5": {
    "setup": "Elena and Mateo are on their way to an interview.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Mateo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Me puse nerviosa antes de la entrevista.",
        "en": "I got nervous before the interview."
      },
      {
        "speaker": "b",
        "es": "Espero que te vaya bien.",
        "en": "I hope it goes well for you."
      },
      {
        "speaker": "a",
        "es": "Me da gusto que hayas venido.",
        "en": "I'm glad you came."
      },
      {
        "speaker": "b",
        "es": "No me enojé contigo. Me enojé con el metro.",
        "en": "I didn't get mad at you. I got mad at the metro."
      },
      {
        "speaker": "a",
        "es": "Temo que lleguemos tarde.",
        "en": "I'm afraid we'll arrive late."
      },
      {
        "speaker": "b",
        "es": "Tranquila. Espero que nos reciban.",
        "en": "Relax. I hope they see us."
      },
      {
        "speaker": "a",
        "es": "Me pongo contenta cuando me acompañas.",
        "en": "I get happy when you come with me."
      },
      {
        "speaker": "a",
        "es": "Gracias. Me da gusto que estés aquí conmigo.",
        "en": "Thanks. I'm glad you're here with me."
      },
      {
        "speaker": "b",
        "es": "Espero que todo salga bien. Te acompaño.",
        "en": "I hope everything goes well. I'll come with you."
      },
      {
        "speaker": "a",
        "es": "Si llegamos tarde, no importa. Lo intentamos con calma.",
        "en": "If we arrive late, it doesn't matter. We'll try calmly."
      },
      {
        "speaker": "b",
        "es": "Espero que nos vean. Me da gusto que estés aquí.",
        "en": "I hope they see us. I'm glad you're here."
      }
    ],
    "gist": {
      "prompt": "What is happening?",
      "answer": "They're heading to an interview.",
      "choices": [
        "They're heading to an interview.",
        "They're arguing about rent.",
        "They're ordering dinner.",
        "They're planning a trip."
      ],
      "conceptIds": [
        "ponerse",
        "cita"
      ]
    },
    "detail": {
      "prompt": "What was Mateo mad at?",
      "answer": "The metro",
      "choices": [
        "The metro",
        "Elena",
        "The interviewer",
        "The rain"
      ],
      "conceptIds": [
        "enojarse"
      ]
    },
    "inference": {
      "prompt": "What is Elena afraid of?",
      "answer": "That they will arrive late",
      "choices": [
        "That they will arrive late",
        "That Mateo will leave",
        "That the metro is closed",
        "That she will get angry"
      ],
      "conceptIds": [
        "sentir-temer-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Me puse nerviosa antes de la entrevista.",
      "choices": [
        "Me puse nerviosa antes de la entrevista.",
        "Me pongo nerviosa antes de la entrevista.",
        "Me enojé antes de la entrevista.",
        "Me volví nerviosa antes de la entrevista."
      ],
      "conceptIds": [
        "ponerse"
      ],
      "rule": "Ponerse is becoming a mood or state.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I'm glad you came.",
      "choices": [
        "I'm glad you came.",
        "I hope you come.",
        "I'm afraid you came.",
        "I got mad that you came."
      ],
      "conceptIds": [
        "me-da-gusto-que"
      ],
      "rule": "Me da gusto que + subjunctive.",
      "line": 2
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "esperar-que"
      ]
    }
  },
  "6": {
    "setup": "Rosa and Andrés talk about yesterday.",
    "speakers": {
      "a": {
        "name": "Rosa",
        "voice": "coral"
      },
      "b": {
        "name": "Andrés",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ayer apenas dormí.",
        "en": "Yesterday I barely slept."
      },
      {
        "speaker": "b",
        "es": "No sabía que estabas en la ciudad.",
        "en": "I didn't know you were in the city."
      },
      {
        "speaker": "a",
        "es": "Supe tarde que venías.",
        "en": "I found out late that you were coming."
      },
      {
        "speaker": "b",
        "es": "Antes, cuando vivía en Guadalajara, trabajaba de noche.",
        "en": "Before, when I lived in Guadalajara, I worked nights."
      },
      {
        "speaker": "a",
        "es": "¿Y ayer qué hiciste?",
        "en": "And what did you do yesterday?"
      },
      {
        "speaker": "b",
        "es": "Fui al mercado y compré fruta.",
        "en": "I went to the market and bought fruit."
      },
      {
        "speaker": "a",
        "es": "Yo casi no salí de la casa.",
        "en": "I hardly left the house."
      },
      {
        "speaker": "a",
        "es": "Antes no sabía eso. Ahora ya lo sé.",
        "en": "I didn't know that before. Now I know."
      },
      {
        "speaker": "b",
        "es": "Pues sí. Antes yo vivía más lejos.",
        "en": "Well, yes. I used to live farther away."
      },
      {
        "speaker": "a",
        "es": "Ayer trabajé de noche y apenas dormí.",
        "en": "Yesterday I worked nights and barely slept."
      },
      {
        "speaker": "b",
        "es": "Yo supe eso después, cuando llegué a la casa.",
        "en": "I found that out later, when I got home."
      }
    ],
    "gist": {
      "prompt": "What are they mainly talking about?",
      "answer": "What happened yesterday and how life used to be",
      "choices": [
        "What happened yesterday and how life used to be",
        "A plan for next year",
        "A restaurant bill",
        "A new apartment"
      ],
      "conceptIds": [
        "preterite",
        "imperfect"
      ]
    },
    "detail": {
      "prompt": "Where did Andrés used to live?",
      "answer": "Guadalajara",
      "choices": [
        "Guadalajara",
        "Puebla",
        "The United States",
        "Oaxaca"
      ],
      "conceptIds": [
        "imperfect"
      ]
    },
    "inference": {
      "prompt": "When did Rosa learn Andrés was coming?",
      "answer": "Late",
      "choices": [
        "Late",
        "A week before",
        "She still doesn't know",
        "In the morning, on time"
      ],
      "conceptIds": [
        "supe",
        "supe-vs-sabia"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Supe tarde que venías.",
      "choices": [
        "Supe tarde que venías.",
        "Sabía tarde que venías.",
        "Supe tarde que viniste.",
        "Sabía que venías."
      ],
      "conceptIds": [
        "supe",
        "supe-vs-sabia"
      ],
      "rule": "Supe is the moment of finding out.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Before, when I lived in Guadalajara, I worked nights.",
      "choices": [
        "Before, when I lived in Guadalajara, I worked nights.",
        "Before I lived in Guadalajara, I worked one night.",
        "I want to live in Guadalajara.",
        "I just started working nights."
      ],
      "conceptIds": [
        "imperfect"
      ],
      "rule": "Imperfect describes a past habit.",
      "line": 3
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "preterite"
      ]
    }
  },
  "7": {
    "setup": "Lucía and Jorge are looking for a new place.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Jorge",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Quería rentar el departamento, pero no quise firmar sin verlo.",
        "en": "I wanted to rent the apartment, but I refused to sign without seeing it."
      },
      {
        "speaker": "b",
        "es": "Decidí acompañarte. Apenas dormí.",
        "en": "I decided to come with you. I barely slept."
      },
      {
        "speaker": "a",
        "es": "No sabía que ibas a venir.",
        "en": "I didn't know you were going to come."
      },
      {
        "speaker": "b",
        "es": "Te ves cansada.",
        "en": "You look tired."
      },
      {
        "speaker": "a",
        "es": "Se ve que tú también.",
        "en": "You can tell you are too."
      },
      {
        "speaker": "b",
        "es": "Vale la pena verlo hoy.",
        "en": "It's worth seeing it today."
      },
      {
        "speaker": "a",
        "es": "Intenté llamar al dueño, pero no contestó.",
        "en": "I tried to call the owner, but he didn't answer."
      },
      {
        "speaker": "a",
        "es": "Si no contesta, intentamos otra vez mañana.",
        "en": "If he doesn't answer, we'll try again tomorrow."
      },
      {
        "speaker": "b",
        "es": "Decidí quedarme hasta que conteste. Vale la pena.",
        "en": "I decided to stay until he answers. It's worth it."
      },
      {
        "speaker": "a",
        "es": "Te ves bien, aunque estés cansada.",
        "en": "You look good, even if you're tired."
      },
      {
        "speaker": "b",
        "es": "Decidí quedarme. Vale la pena verlo.",
        "en": "I decided to stay. It's worth seeing it."
      }
    ],
    "gist": {
      "prompt": "What are they trying to do?",
      "answer": "Look at an apartment before signing",
      "choices": [
        "Look at an apartment before signing",
        "Order lunch",
        "Open a club",
        "Renew a residence permit"
      ],
      "conceptIds": [
        "departamento",
        "decidir"
      ]
    },
    "detail": {
      "prompt": "Why didn't Lucía want to sign?",
      "answer": "She hadn't seen the apartment.",
      "choices": [
        "She hadn't seen the apartment.",
        "The rent was too high.",
        "There was no elevator.",
        "Jorge didn't want her to."
      ],
      "conceptIds": [
        "no-quise",
        "departamento"
      ]
    },
    "inference": {
      "prompt": "What happened when Lucía called the owner?",
      "answer": "He didn't answer.",
      "choices": [
        "He didn't answer.",
        "He lowered the rent.",
        "He asked them to come tomorrow.",
        "He had already rented it."
      ],
      "conceptIds": [
        "intentar",
        "contestar"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Quería rentar el departamento, pero no quise firmar sin verlo.",
      "choices": [
        "Quería rentar el departamento, pero no quise firmar sin verlo.",
        "Quise rentar el departamento, pero no quería firmar sin verlo.",
        "Quiero rentar el departamento, pero no quiero firmar sin verlo.",
        "Quería vender el departamento, pero no quise firmar sin verlo."
      ],
      "conceptIds": [
        "quise-vs-queria",
        "queria"
      ],
      "rule": "Quería is the wish. Quise is the decision or attempt.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "It's worth seeing it today.",
      "choices": [
        "It's worth seeing it today.",
        "I decided to see it today.",
        "I tried to see it today.",
        "I stopped seeing it today."
      ],
      "conceptIds": [
        "vale-la-pena"
      ],
      "rule": "Vale la pena means it's worth it.",
      "line": 5
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "verse"
      ]
    }
  },
  "8": {
    "setup": "Paola and Hugo talk about their trip.",
    "speakers": {
      "a": {
        "name": "Paola",
        "voice": "coral"
      },
      "b": {
        "name": "Hugo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El viaje a Puebla salió mejor de lo que esperaba.",
        "en": "The trip to Puebla turned out better than I expected."
      },
      {
        "speaker": "b",
        "es": "Pensé que íbamos a perder el camión.",
        "en": "I thought we were going to miss the bus."
      },
      {
        "speaker": "a",
        "es": "Lo perdimos, pero conocí a una señora muy amable.",
        "en": "We missed it, but I met a very kind lady."
      },
      {
        "speaker": "b",
        "es": "Yo pensé que iba a llover todo el día.",
        "en": "I thought it was going to rain all day."
      },
      {
        "speaker": "a",
        "es": "Al final la pasamos muy bien.",
        "en": "In the end we had a great time."
      },
      {
        "speaker": "b",
        "es": "La próxima vez salimos más temprano.",
        "en": "Next time we leave earlier."
      },
      {
        "speaker": "a",
        "es": "Sí. Quiero conocer a más gente de allá.",
        "en": "Yes. I want to meet more people from there."
      },
      {
        "speaker": "a",
        "es": "La próxima vez conocemos a más gente de Puebla.",
        "en": "Next time we'll meet more people from Puebla."
      },
      {
        "speaker": "b",
        "es": "Sí. Al final salió mejor de lo que esperaba.",
        "en": "Yes. In the end it turned out better than I expected."
      },
      {
        "speaker": "a",
        "es": "Conocí a más gente de Puebla ese día.",
        "en": "I met more people from Puebla that day."
      },
      {
        "speaker": "b",
        "es": "La pasamos muy bien al final.",
        "en": "We had a great time in the end."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "Their trip to Puebla",
      "choices": [
        "Their trip to Puebla",
        "A new apartment",
        "A doctor's visit",
        "A business meeting"
      ],
      "conceptIds": [
        "salir",
        "pasarla"
      ]
    },
    "detail": {
      "prompt": "Who did Paola meet?",
      "answer": "A very kind lady",
      "choices": [
        "A very kind lady",
        "Hugo's cousin",
        "The bus driver",
        "An old friend"
      ],
      "conceptIds": [
        "conocer-a"
      ]
    },
    "inference": {
      "prompt": "What will they do next time?",
      "answer": "Leave earlier",
      "choices": [
        "Leave earlier",
        "Stay home",
        "Take a later bus",
        "Skip Puebla"
      ],
      "conceptIds": [
        "salir"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Al final la pasamos muy bien.",
      "choices": [
        "Al final la pasamos muy bien.",
        "Al final lo pasamos muy mal.",
        "Por fin la pasamos muy bien.",
        "Al final la pasamos muy mal."
      ],
      "conceptIds": [
        "al-final",
        "pasarla"
      ],
      "rule": "Pasarla is to have a time. Al final is in the end.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I thought we were going to miss the bus.",
      "choices": [
        "I thought we were going to miss the bus.",
        "We missed the bus.",
        "I think we will miss the bus.",
        "I thought we had missed the bus."
      ],
      "conceptIds": [
        "future-in-the-past",
        "perder"
      ],
      "rule": "Iba a is the future seen from the past.",
      "line": 1
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "salir",
        "mejor-de-lo-que-esperaba"
      ]
    }
  },
  "9": {
    "setup": "A diner talks with a server.",
    "speakers": {
      "a": {
        "name": "Nina",
        "voice": "coral"
      },
      "b": {
        "name": "Ramón",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Buenas tardes. ¿Me trae un agua mineral, por favor?",
        "en": "Good afternoon. Could you bring me a mineral water, please?"
      },
      {
        "speaker": "b",
        "es": "Claro. ¿Algo más?",
        "en": "Of course. Anything else?"
      },
      {
        "speaker": "a",
        "es": "Pídale al cocinero que no le ponga chile.",
        "en": "Ask the cook not to put chile on it."
      },
      {
        "speaker": "b",
        "es": "Se lo digo. ¿La cuenta al final?",
        "en": "I'll tell him. The check at the end?"
      },
      {
        "speaker": "a",
        "es": "Sí, y no me traiga el postre todavía.",
        "en": "Yes, and don't bring me dessert yet."
      },
      {
        "speaker": "b",
        "es": "Perfecto. Se lo traigo ahorita.",
        "en": "Perfect. I'll bring it to you right away."
      },
      {
        "speaker": "a",
        "es": "Gracias. Dígale que está muy rico.",
        "en": "Thanks. Tell him it's very good."
      },
      {
        "speaker": "a",
        "es": "Y otra agua mineral, por favor.",
        "en": "And another mineral water, please."
      },
      {
        "speaker": "b",
        "es": "Enseguida se la traigo. No se preocupe.",
        "en": "I'll bring it right away. Don't worry."
      },
      {
        "speaker": "a",
        "es": "¿Me trae la cuenta, por favor?",
        "en": "Can you bring me the check, please?"
      },
      {
        "speaker": "b",
        "es": "Claro. Se la traigo enseguida.",
        "en": "Of course. I'll bring it right away."
      }
    ],
    "gist": {
      "prompt": "Where are they?",
      "answer": "At a restaurant",
      "choices": [
        "At a restaurant",
        "At the doctor's",
        "At a bank",
        "At the bus station"
      ],
      "conceptIds": [
        "polite-request"
      ]
    },
    "detail": {
      "prompt": "What should the cook leave off?",
      "answer": "Chile",
      "choices": [
        "Chile",
        "Salt",
        "Cheese",
        "Onion"
      ],
      "conceptIds": [
        "sin-chile",
        "pidele-que"
      ]
    },
    "inference": {
      "prompt": "When does Nina want the check?",
      "answer": "At the end",
      "choices": [
        "At the end",
        "Right now",
        "Before the food",
        "She doesn't want a check"
      ],
      "conceptIds": [
        "polite-request"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Sí, y no me traiga el postre todavía.",
      "choices": [
        "Sí, y no me traiga el postre todavía.",
        "Sí, y tráigame el postre todavía.",
        "Sí, y no me traes el postre todavía.",
        "Sí, y no me traiga el agua todavía."
      ],
      "conceptIds": [
        "negative-commands"
      ],
      "rule": "No + subjunctive is a negative command.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Ask the cook not to put chile on it.",
      "choices": [
        "Ask the cook not to put chile on it.",
        "Tell the cook to add chile.",
        "Don't ask the cook for chile.",
        "The cook asked for chile."
      ],
      "conceptIds": [
        "pidele-que",
        "sin-chile"
      ],
      "rule": "Pídale que… is ask him to…",
      "line": 2
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "polite-request"
      ]
    }
  },
  "10": {
    "setup": "A patient talks with a doctor.",
    "speakers": {
      "a": {
        "name": "Clara",
        "voice": "coral"
      },
      "b": {
        "name": "Doctor",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Me duele la cabeza desde anoche.",
        "en": "My head has hurt since last night."
      },
      {
        "speaker": "b",
        "es": "¿Tiene fiebre?",
        "en": "Do you have a fever?"
      },
      {
        "speaker": "a",
        "es": "Un poco. Quiero que me revise.",
        "en": "A little. I want you to check me."
      },
      {
        "speaker": "b",
        "es": "No es nada grave. Le voy a recetar algo para la tos.",
        "en": "It's nothing serious. I'm going to prescribe something for the cough."
      },
      {
        "speaker": "a",
        "es": "¿Y si me sigue doliendo?",
        "en": "And if it keeps hurting?"
      },
      {
        "speaker": "b",
        "es": "Regrese el jueves.",
        "en": "Come back on Thursday."
      },
      {
        "speaker": "a",
        "es": "Gracias, doctor. Espero que se me quite.",
        "en": "Thank you, doctor. I hope it goes away."
      },
      {
        "speaker": "a",
        "es": "Quiero que me recete algo para la tos.",
        "en": "I want you to prescribe something for the cough."
      },
      {
        "speaker": "b",
        "es": "Sí. No es nada grave. Descanse.",
        "en": "Yes. It's nothing serious. Rest."
      },
      {
        "speaker": "a",
        "es": "Quiero que me revise otra vez si sigue.",
        "en": "I want you to check me again if it continues."
      },
      {
        "speaker": "b",
        "es": "No es nada grave. Descanse hoy.",
        "en": "It's nothing serious. Rest today."
      }
    ],
    "gist": {
      "prompt": "What is this visit about?",
      "answer": "A headache and a cough",
      "choices": [
        "A headache and a cough",
        "A stomach ache",
        "A broken arm",
        "A residency permit"
      ],
      "conceptIds": [
        "doler",
        "tener-fiebre-tos"
      ]
    },
    "detail": {
      "prompt": "When should Clara come back?",
      "answer": "Thursday",
      "choices": [
        "Thursday",
        "Tonight",
        "Monday",
        "In a month"
      ],
      "conceptIds": [
        "tener-fiebre-tos"
      ]
    },
    "inference": {
      "prompt": "How serious does the doctor think it is?",
      "answer": "Not serious",
      "choices": [
        "Not serious",
        "Very serious",
        "He isn't sure",
        "She needs surgery"
      ],
      "conceptIds": [
        "nada-grave"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Un poco. Quiero que me revise.",
      "choices": [
        "Un poco. Quiero que me revise.",
        "Un poco. Quiero que me revisa.",
        "Un poco. Quiero revisarme.",
        "Un poco. Quiero que me revisen."
      ],
      "conceptIds": [
        "querer-que"
      ],
      "rule": "Quiero que + subjunctive.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "My head has hurt since last night.",
      "choices": [
        "My head has hurt since last night.",
        "My head hurt last night only.",
        "My throat has hurt since last night.",
        "I don't want my head to hurt."
      ],
      "conceptIds": [
        "doler"
      ],
      "rule": "Doler is to hurt.",
      "line": 0
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "tener-fiebre-tos"
      ]
    }
  },
  "11": {
    "setup": "Two coworkers are catching up on a file.",
    "speakers": {
      "a": {
        "name": "Valeria",
        "voice": "coral"
      },
      "b": {
        "name": "Emilio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Sigo trabajando desde casa esta semana.",
        "en": "I'm still working from home this week."
      },
      {
        "speaker": "b",
        "es": "Yo estoy en llamadas toda la tarde.",
        "en": "I'm on calls all afternoon."
      },
      {
        "speaker": "a",
        "es": "Acabo de mandarte el archivo.",
        "en": "I just sent you the file."
      },
      {
        "speaker": "b",
        "es": "Tardo en contestar. Lo abro en la computadora.",
        "en": "I take a while to answer. I'll open it on the computer."
      },
      {
        "speaker": "a",
        "es": "¿Me lo puedes firmar hoy?",
        "en": "Can you sign it for me today?"
      },
      {
        "speaker": "b",
        "es": "Sí, te lo regreso antes de las seis.",
        "en": "Yes, I'll send it back before six."
      },
      {
        "speaker": "a",
        "es": "Perfecto. Sigo aquí si necesitas algo.",
        "en": "Perfect. I'll stay here if you need anything."
      },
      {
        "speaker": "a",
        "es": "Sigo esperando el archivo. No tardo.",
        "en": "I'm still waiting for the file. I won't be long."
      },
      {
        "speaker": "b",
        "es": "Te lo mando en un rato. Sigo en llamadas.",
        "en": "I'll send it to you in a bit. I'm still on calls."
      },
      {
        "speaker": "a",
        "es": "Acabo de abrirlo. Te lo mando ahorita.",
        "en": "I just opened it. I'll send it now."
      },
      {
        "speaker": "b",
        "es": "Sigo aquí. Gracias por avisar.",
        "en": "I'm still here. Thanks for letting me know."
      }
    ],
    "gist": {
      "prompt": "What are they handling?",
      "answer": "A file sent for work",
      "choices": [
        "A file sent for work",
        "A doctor's prescription",
        "A restaurant bill",
        "A house move"
      ],
      "conceptIds": [
        "mandar-correo",
        "desde-casa"
      ]
    },
    "detail": {
      "prompt": "Why does Emilio take a while to answer?",
      "answer": "He's on calls.",
      "choices": [
        "He's on calls.",
        "He's asleep.",
        "He lost the file.",
        "He's at the doctor."
      ],
      "conceptIds": [
        "tardar-en",
        "estar-en-llamadas"
      ]
    },
    "inference": {
      "prompt": "When will Emilio send the file back?",
      "answer": "Before six",
      "choices": [
        "Before six",
        "Next week",
        "Tomorrow morning",
        "He won't send it"
      ],
      "conceptIds": [
        "object-pronouns"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Sigo trabajando desde casa esta semana.",
      "choices": [
        "Sigo trabajando desde casa esta semana.",
        "Sigo trabajar desde casa esta semana.",
        "Sigo trabajando en casa esta semana.",
        "Seguí trabajando desde casa esta semana."
      ],
      "conceptIds": [
        "seguir",
        "desde-casa"
      ],
      "rule": "Seguir + gerund means to keep doing something.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I just sent you the file.",
      "choices": [
        "I just sent you the file.",
        "I stopped sending you the file.",
        "I'm about to send you the file.",
        "I finished reading the file."
      ],
      "conceptIds": [
        "acabar-de",
        "mandar-correo"
      ],
      "rule": "Acabar de + infinitive.",
      "line": 2
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "object-pronouns",
        "double-object-pronouns"
      ]
    }
  },
  "12": {
    "setup": "A clerk explains a residency renewal.",
    "speakers": {
      "a": {
        "name": "Irene",
        "voice": "coral"
      },
      "b": {
        "name": "Agente",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Tengo que renovar mi residencia antes del viernes.",
        "en": "I have to renew my residency before Friday."
      },
      {
        "speaker": "b",
        "es": "Hay que llevar el pasaporte.",
        "en": "You have to bring the passport."
      },
      {
        "speaker": "a",
        "es": "Me dijeron que debo sacar la cita en línea.",
        "en": "They told me I should book the appointment online."
      },
      {
        "speaker": "b",
        "es": "Necesitas un comprobante de domicilio.",
        "en": "You need a proof of address."
      },
      {
        "speaker": "a",
        "es": "¿Y si no tengo cita?",
        "en": "And if I don't have an appointment?"
      },
      {
        "speaker": "b",
        "es": "Sin la cita no te atienden.",
        "en": "Without the appointment they won't see you."
      },
      {
        "speaker": "a",
        "es": "Entonces la saco hoy mismo.",
        "en": "Then I'll book it today."
      },
      {
        "speaker": "a",
        "es": "Tengo que llevar el pasaporte y el comprobante.",
        "en": "I have to bring the passport and the proof."
      },
      {
        "speaker": "b",
        "es": "Sí. Hay que llegar temprano antes del viernes.",
        "en": "Yes. You have to arrive early before Friday."
      },
      {
        "speaker": "a",
        "es": "Necesito la cita antes del viernes.",
        "en": "I need the appointment before Friday."
      },
      {
        "speaker": "b",
        "es": "Hay que sacarla hoy mismo.",
        "en": "You have to book it today."
      }
    ],
    "gist": {
      "prompt": "What does Irene need to do?",
      "answer": "Renew her residency",
      "choices": [
        "Renew her residency",
        "Rent an apartment",
        "See a doctor",
        "Pay a bill"
      ],
      "conceptIds": [
        "tener-que",
        "cita"
      ]
    },
    "detail": {
      "prompt": "What does she need to bring?",
      "answer": "Her passport",
      "choices": [
        "Her passport",
        "A ticket",
        "A contract",
        "Cash"
      ],
      "conceptIds": [
        "hay-que"
      ]
    },
    "inference": {
      "prompt": "When will she book the appointment?",
      "answer": "Today",
      "choices": [
        "Today",
        "On Friday",
        "Next month",
        "She won't book it"
      ],
      "conceptIds": [
        "cita",
        "deber"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Me dijeron que debo sacar la cita en línea.",
      "choices": [
        "Me dijeron que debo sacar la cita en línea.",
        "Me dijeron que debo sacar la cita en persona.",
        "Me dijeron que debo cancelar la cita en línea.",
        "Me dicen que debo sacar la cita en línea."
      ],
      "conceptIds": [
        "deber",
        "cita"
      ],
      "rule": "Debo is I should.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "You need a proof of address.",
      "choices": [
        "You need a proof of address.",
        "You have to bring the passport.",
        "I need a proof of address.",
        "They need a new address."
      ],
      "conceptIds": [
        "necesitar"
      ],
      "rule": "Necesitar is to need.",
      "line": 3
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "hay-que"
      ]
    }
  },
  "13": {
    "setup": "Two colleagues prepare for a meeting.",
    "speakers": {
      "a": {
        "name": "Gabriela",
        "voice": "coral"
      },
      "b": {
        "name": "Tomás",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Aunque esté cansada, voy a la junta.",
        "en": "Even if I'm tired, I'm going to the meeting."
      },
      {
        "speaker": "b",
        "es": "Traigo el contrato por si lo piden.",
        "en": "I'm bringing the contract in case they ask for it."
      },
      {
        "speaker": "a",
        "es": "Explícalo despacio para que todos entiendan.",
        "en": "Explain it slowly so that everyone understands."
      },
      {
        "speaker": "b",
        "es": "No es que sea difícil, es que hay muchos detalles.",
        "en": "It's not that it's hard, it's that there are a lot of details."
      },
      {
        "speaker": "a",
        "es": "Aunque llueva, no nos vamos a rendir.",
        "en": "Even if it rains, we aren't going to give up."
      },
      {
        "speaker": "b",
        "es": "Sale. Vale la pena llegar temprano.",
        "en": "Okay. It's worth arriving early."
      },
      {
        "speaker": "a",
        "es": "Aunque esté caro, lo intento esta semana.",
        "en": "Even if it's expensive, I'll try this week."
      },
      {
        "speaker": "b",
        "es": "Por si acaso, trae el contrato.",
        "en": "Just in case, bring the contract."
      },
      {
        "speaker": "a",
        "es": "Aunque llueva, seguimos con la junta.",
        "en": "Even if it rains, we keep going with the meeting."
      },
      {
        "speaker": "b",
        "es": "Vale la pena.",
        "en": "It's worth it."
      }
    ],
    "gist": {
      "prompt": "What are they getting ready for?",
      "answer": "A meeting",
      "choices": [
        "A meeting",
        "A dinner",
        "A flight",
        "A doctor's visit"
      ],
      "conceptIds": [
        "aunque"
      ]
    },
    "detail": {
      "prompt": "What is Tomás bringing?",
      "answer": "The contract",
      "choices": [
        "The contract",
        "A sweater",
        "The bill",
        "His passport"
      ],
      "conceptIds": [
        "por-si"
      ]
    },
    "inference": {
      "prompt": "What will they do if it rains?",
      "answer": "Keep going anyway",
      "choices": [
        "Keep going anyway",
        "Cancel the meeting",
        "Give up",
        "Stay home"
      ],
      "conceptIds": [
        "aunque-subjunctive",
        "rendirse"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Aunque esté cansada, voy a la junta.",
      "choices": [
        "Aunque esté cansada, voy a la junta.",
        "Aunque estoy cansada, voy a la junta.",
        "Aunque esté cansada, no voy a la junta.",
        "Aunque esté cansado, voy a la junta."
      ],
      "conceptIds": [
        "aunque-subjunctive",
        "aunque"
      ],
      "rule": "Aunque + subjunctive.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Explain it slowly so that everyone understands.",
      "choices": [
        "Explain it slowly so that everyone understands.",
        "Explain it slowly in case they ask.",
        "Explain it quickly so that everyone understands.",
        "Don't explain it so that everyone understands."
      ],
      "conceptIds": [
        "para-que"
      ],
      "rule": "Para que + subjunctive.",
      "line": 2
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "por-si"
      ]
    }
  },
  "14": {
    "setup": "Friends are deciding whether to go out.",
    "speakers": {
      "a": {
        "name": "Camila",
        "voice": "coral"
      },
      "b": {
        "name": "Bruno",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Aunque me duele la garganta, voy a cenar.",
        "en": "Even though my throat hurts, I'm going to dinner."
      },
      {
        "speaker": "b",
        "es": "Tienes que pasar al doctor primero.",
        "en": "You have to stop by the doctor first."
      },
      {
        "speaker": "a",
        "es": "Hay que salir temprano para que no perdamos el camión.",
        "en": "We have to leave early so we don't miss the bus."
      },
      {
        "speaker": "b",
        "es": "Si seguimos aquí, se nos va a hacer tarde.",
        "en": "If we stay here, it's going to get late on us."
      },
      {
        "speaker": "a",
        "es": "La última vez la pasamos muy bien.",
        "en": "Last time we had a great time."
      },
      {
        "speaker": "b",
        "es": "Dile a tu hermano que venga.",
        "en": "Tell your brother to come."
      },
      {
        "speaker": "a",
        "es": "Sale. Lo llamo y nos vemos afuera.",
        "en": "Okay. I'll call him and we'll meet outside."
      },
      {
        "speaker": "a",
        "es": "Hay que salir ya para que lleguemos.",
        "en": "We have to leave now so we arrive."
      },
      {
        "speaker": "b",
        "es": "Aunque esté lejos, vamos juntos.",
        "en": "Even if it's far, we'll go together."
      },
      {
        "speaker": "a",
        "es": "Aunque me duela, voy contigo.",
        "en": "Even if it hurts, I'll go with you."
      },
      {
        "speaker": "b",
        "es": "Tienes que descansar después.",
        "en": "You have to rest afterwards."
      }
    ],
    "gist": {
      "prompt": "What are they planning?",
      "answer": "Going out to dinner",
      "choices": [
        "Going out to dinner",
        "Renting an apartment",
        "Opening a branch",
        "Seeing a movie"
      ],
      "conceptIds": [
        "aunque",
        "tener-que"
      ]
    },
    "detail": {
      "prompt": "What hurts?",
      "answer": "Her throat",
      "choices": [
        "Her throat",
        "Her head",
        "Her stomach",
        "Her back"
      ],
      "conceptIds": [
        "doler"
      ]
    },
    "inference": {
      "prompt": "Why should they leave early?",
      "answer": "So they don't miss the bus",
      "choices": [
        "So they don't miss the bus",
        "So they can see the doctor",
        "Because the restaurant closes",
        "Because it might rain"
      ],
      "conceptIds": [
        "para-que",
        "perder"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Aunque me duele la garganta, voy a cenar.",
      "choices": [
        "Aunque me duele la garganta, voy a cenar.",
        "Aunque me duela la garganta, voy a cenar.",
        "Aunque me duele la cabeza, voy a cenar.",
        "Aunque me duele la garganta, no voy a cenar."
      ],
      "conceptIds": [
        "aunque-indicative",
        "doler"
      ],
      "rule": "Aunque + indicative states a known fact.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Tell your brother to come.",
      "choices": [
        "Tell your brother to come.",
        "Don't tell your brother to come.",
        "Ask your brother if he came.",
        "Your brother told me to come."
      ],
      "conceptIds": [
        "affirmative-commands"
      ],
      "rule": "Dile que… is tell him to…",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "tener-que"
      ]
    }
  },
  "15": {
    "setup": "Friends are making plans for the evening.",
    "speakers": {
      "a": {
        "name": "Renata",
        "voice": "coral"
      },
      "b": {
        "name": "Héctor",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Quedamos en el parque a las siete.",
        "en": "We're meeting at the park at seven."
      },
      {
        "speaker": "b",
        "es": "Traigo una chamarra por si refresca.",
        "en": "I'll bring a jacket in case it cools off."
      },
      {
        "speaker": "a",
        "es": "En caso de que cierren, nos vamos al café.",
        "en": "In case they close, we'll go to the café."
      },
      {
        "speaker": "b",
        "es": "Me llevo bien con tus amigos.",
        "en": "I get along with your friends."
      },
      {
        "speaker": "a",
        "es": "La vamos a pasar bien.",
        "en": "We're going to have a good time."
      },
      {
        "speaker": "b",
        "es": "Ándale. Nos vemos ahí.",
        "en": "All right. See you there."
      },
      {
        "speaker": "a",
        "es": "Quedamos ahí a las siete.",
        "en": "We'll meet there at seven."
      },
      {
        "speaker": "b",
        "es": "Sale. Nos vemos en el parque.",
        "en": "Okay. See you at the park."
      },
      {
        "speaker": "a",
        "es": "Traigo una chamarra por si acaso.",
        "en": "I'll bring a jacket just in case."
      },
      {
        "speaker": "b",
        "es": "Nos vemos ahí a las siete.",
        "en": "See you there at seven."
      }
    ],
    "gist": {
      "prompt": "What are they arranging?",
      "answer": "A meetup at the park",
      "choices": [
        "A meetup at the park",
        "A bank deposit",
        "A doctor's appointment",
        "A move"
      ],
      "conceptIds": [
        "quedar"
      ]
    },
    "detail": {
      "prompt": "What will Héctor bring?",
      "answer": "A jacket",
      "choices": [
        "A jacket",
        "A sweater",
        "The contract",
        "Some food"
      ],
      "conceptIds": [
        "por-si"
      ]
    },
    "inference": {
      "prompt": "Where will they go if the park closes?",
      "answer": "The café",
      "choices": [
        "The café",
        "Home",
        "The metro",
        "A club"
      ],
      "conceptIds": [
        "en-caso-de-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Traigo una chamarra por si refresca.",
      "choices": [
        "Traigo una chamarra por si refresca.",
        "Traigo una chamarra para que refresque.",
        "Traigo un suéter por si refresca.",
        "Traigo una chamarra aunque refresque."
      ],
      "conceptIds": [
        "por-si"
      ],
      "rule": "Por si is in case.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I get along with your friends.",
      "choices": [
        "I get along with your friends.",
        "I'll meet your friends.",
        "I don't get along with your friends.",
        "I'm bringing your friends."
      ],
      "conceptIds": [
        "llevarse-bien"
      ],
      "rule": "Llevarse bien con is to get along with.",
      "line": 3
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "quedar"
      ]
    }
  },
  "16": {
    "setup": "Neighbors talk about a clumsy morning.",
    "speakers": {
      "a": {
        "name": "Ximena",
        "voice": "coral"
      },
      "b": {
        "name": "Óscar",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Se me olvidaron las llaves.",
        "en": "I forgot the keys."
      },
      {
        "speaker": "b",
        "es": "¿Otra vez? Se me cayó el celular.",
        "en": "Again? I dropped my phone."
      },
      {
        "speaker": "a",
        "es": "No se me ocurrió revisar la mochila.",
        "en": "It didn't occur to me to check the backpack."
      },
      {
        "speaker": "b",
        "es": "Se me hizo tarde por el metro.",
        "en": "I ended up late because of the metro."
      },
      {
        "speaker": "a",
        "es": "Perdón. No fue a propósito.",
        "en": "Sorry. It wasn't on purpose."
      },
      {
        "speaker": "b",
        "es": "Está bien. Vamos a buscarlas.",
        "en": "It's okay. Let's go look for them."
      },
      {
        "speaker": "a",
        "es": "Se me olvidó el nombre de la calle.",
        "en": "I forgot the name of the street."
      },
      {
        "speaker": "b",
        "es": "No se me ocurrió preguntar antes.",
        "en": "It didn't occur to me to ask before."
      },
      {
        "speaker": "a",
        "es": "Se me hizo tarde por el tráfico.",
        "en": "I ended up late because of traffic."
      },
      {
        "speaker": "b",
        "es": "No fue a propósito. Perdón.",
        "en": "It wasn't on purpose. Sorry."
      }
    ],
    "gist": {
      "prompt": "What kind of morning was it?",
      "answer": "A clumsy morning of accidents",
      "choices": [
        "A clumsy morning of accidents",
        "A planned celebration",
        "A business negotiation",
        "A doctor's visit"
      ],
      "conceptIds": [
        "accidental-se"
      ]
    },
    "detail": {
      "prompt": "What did Óscar drop?",
      "answer": "His phone",
      "choices": [
        "His phone",
        "The keys",
        "The backpack",
        "His wallet"
      ],
      "conceptIds": [
        "accidental-se"
      ]
    },
    "inference": {
      "prompt": "Why was Óscar late?",
      "answer": "Because of the metro",
      "choices": [
        "Because of the metro",
        "Because he forgot",
        "Because he overslept",
        "Because of traffic"
      ],
      "conceptIds": [
        "se-me-hizo-tarde"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Se me olvidaron las llaves.",
      "choices": [
        "Se me olvidaron las llaves.",
        "Se me olvidó las llaves.",
        "Se me cayeron las llaves.",
        "Se me olvidaron la llave."
      ],
      "conceptIds": [
        "se-me-olvido",
        "accidental-se"
      ],
      "rule": "Se me olvidaron agrees with the plural keys.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "It didn't occur to me to check the backpack.",
      "choices": [
        "It didn't occur to me to check the backpack.",
        "I forgot the backpack.",
        "I dropped the backpack.",
        "I don't want to check the backpack."
      ],
      "conceptIds": [
        "no-se-me-ocurrio"
      ],
      "rule": "No se me ocurrió means it didn't occur to me.",
      "line": 2
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "se-me-hizo-tarde"
      ]
    }
  },
  "17": {
    "setup": "Two partners talk about how things have changed.",
    "speakers": {
      "a": {
        "name": "Natalia",
        "voice": "coral"
      },
      "b": {
        "name": "Sergio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Me puse nerviosa en la junta.",
        "en": "I got nervous in the meeting."
      },
      {
        "speaker": "b",
        "es": "Con el tiempo te has vuelto más paciente.",
        "en": "Over time you've become more patient."
      },
      {
        "speaker": "a",
        "es": "El hobby se convirtió en negocio.",
        "en": "The hobby turned into a business."
      },
      {
        "speaker": "b",
        "es": "Mi socio se hizo socio cuando dejó su trabajo.",
        "en": "My partner became a partner when he left his job."
      },
      {
        "speaker": "a",
        "es": "La empresa se está volviendo más rentable.",
        "en": "The company is becoming more profitable."
      },
      {
        "speaker": "b",
        "es": "Sí. Me he puesto más tranquilo.",
        "en": "Yes. I've become calmer."
      },
      {
        "speaker": "a",
        "es": "Me he vuelto más paciente con el tiempo.",
        "en": "I've become more patient over time."
      },
      {
        "speaker": "b",
        "es": "Se ve. Me da gusto verte así.",
        "en": "You can tell. I'm glad to see you like this."
      },
      {
        "speaker": "a",
        "es": "Me puse nerviosa otra vez.",
        "en": "I got nervous again."
      },
      {
        "speaker": "b",
        "es": "Se ve. Te ves mejor.",
        "en": "You can tell. You look better."
      }
    ],
    "gist": {
      "prompt": "What are they discussing?",
      "answer": "How people and the business have changed",
      "choices": [
        "How people and the business have changed",
        "A childhood memory",
        "A restaurant order",
        "A lost set of keys"
      ],
      "conceptIds": [
        "volverse",
        "hacerse"
      ]
    },
    "detail": {
      "prompt": "What did the hobby become?",
      "answer": "A business",
      "choices": [
        "A business",
        "A problem",
        "A trip",
        "A club"
      ],
      "conceptIds": [
        "convertirse-en"
      ]
    },
    "inference": {
      "prompt": "When did Sergio's partner become a partner?",
      "answer": "When he left his job",
      "choices": [
        "When he left his job",
        "When the company became profitable",
        "When he got nervous",
        "Last night"
      ],
      "conceptIds": [
        "hacerse"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Con el tiempo te has vuelto más paciente.",
      "choices": [
        "Con el tiempo te has vuelto más paciente.",
        "Con el tiempo te has hecho más paciente.",
        "Con el tiempo te has vuelto menos paciente.",
        "Con el tiempo me he vuelto más paciente."
      ],
      "conceptIds": [
        "volverse",
        "present-perfect"
      ],
      "rule": "Volverse is a change over time.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "The company is becoming more profitable.",
      "choices": [
        "The company is becoming more profitable.",
        "The company became profitable once.",
        "The company is less profitable.",
        "The company turned into a hobby."
      ],
      "conceptIds": [
        "volverse"
      ],
      "rule": "Volverse is becoming.",
      "line": 4
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "ponerse"
      ]
    }
  },
  "18": {
    "setup": "Two organizers talk about an event.",
    "speakers": {
      "a": {
        "name": "Adriana",
        "voice": "coral"
      },
      "b": {
        "name": "Felipe",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Creo que el evento va a funcionar.",
        "en": "I think the event is going to work."
      },
      {
        "speaker": "b",
        "es": "No creo que alcance el tiempo.",
        "en": "I don't think there's going to be enough time."
      },
      {
        "speaker": "a",
        "es": "Es verdad que está caro.",
        "en": "It's true that it's expensive."
      },
      {
        "speaker": "b",
        "es": "Dudo que encontremos otro lugar.",
        "en": "I doubt we'll find another place."
      },
      {
        "speaker": "a",
        "es": "Parece que sí vamos a abrir.",
        "en": "It looks like we are going to open."
      },
      {
        "speaker": "b",
        "es": "Ojalá. Yo también lo creo.",
        "en": "I hope so. I think so too."
      },
      {
        "speaker": "a",
        "es": "Creo que sí vamos a abrir.",
        "en": "I think we are going to open."
      },
      {
        "speaker": "b",
        "es": "No creo que falle el evento.",
        "en": "I don't think the event will fail."
      },
      {
        "speaker": "a",
        "es": "Dudo que funcione así.",
        "en": "I doubt it will work like that."
      },
      {
        "speaker": "b",
        "es": "Parece que sí funciona.",
        "en": "It looks like it does work."
      },
      {
        "speaker": "a",
        "es": "Si abrimos, yo me quedo hasta el final del evento.",
        "en": "If we open, I'll stay until the end of the event."
      },
      {
        "speaker": "b",
        "es": "Yo también creo que va a funcionar si llegamos a tiempo.",
        "en": "I also think it will work if we arrive on time."
      }
    ],
    "gist": {
      "prompt": "What are they weighing?",
      "answer": "Whether the event will work",
      "choices": [
        "Whether the event will work",
        "Whether to rent an apartment",
        "A childhood story",
        "A doctor's visit"
      ],
      "conceptIds": [
        "creo-que"
      ]
    },
    "detail": {
      "prompt": "What does Felipe doubt?",
      "answer": "That they'll find another place",
      "choices": [
        "That they'll find another place",
        "That the event is cheap",
        "That Adriana is right",
        "That it will rain"
      ],
      "conceptIds": [
        "dudar-que"
      ]
    },
    "inference": {
      "prompt": "What does Adriana expect?",
      "answer": "That they will open",
      "choices": [
        "That they will open",
        "That they'll cancel",
        "That they'll lose money",
        "That the place is cheap"
      ],
      "conceptIds": [
        "parece-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "No creo que alcance el tiempo.",
      "choices": [
        "No creo que alcance el tiempo.",
        "Creo que alcanza el tiempo.",
        "No creo que alcanza el tiempo.",
        "Dudo que alcance el tiempo."
      ],
      "conceptIds": [
        "no-creo-que"
      ],
      "rule": "No creo que + subjunctive.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I think the event is going to work.",
      "choices": [
        "I think the event is going to work.",
        "I don't think the event is going to work.",
        "I doubt the event will work.",
        "It seems the event worked."
      ],
      "conceptIds": [
        "creo-que"
      ],
      "rule": "Creo que + indicative.",
      "line": 0
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "es-verdad-que"
      ]
    }
  },
  "19": {
    "setup": "Siblings remember childhood.",
    "speakers": {
      "a": {
        "name": "Daniela",
        "voice": "coral"
      },
      "b": {
        "name": "Ricardo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "De niña vivíamos en un departamento chico.",
        "en": "As a kid we lived in a small apartment."
      },
      {
        "speaker": "b",
        "es": "Mi mamá cocinaba y yo hacía la tarea.",
        "en": "My mom cooked and I did homework."
      },
      {
        "speaker": "a",
        "es": "Un día se fue la luz.",
        "en": "One day the power went out."
      },
      {
        "speaker": "b",
        "es": "Terminamos platicando a oscuras.",
        "en": "We ended up talking in the dark."
      },
      {
        "speaker": "a",
        "es": "Yo perdí mi cuaderno esa noche.",
        "en": "I lost my notebook that night."
      },
      {
        "speaker": "b",
        "es": "Yo me acuerdo. Fue divertido.",
        "en": "I remember. It was fun."
      },
      {
        "speaker": "a",
        "es": "Antes vivíamos más lejos de aquí.",
        "en": "We used to live farther from here."
      },
      {
        "speaker": "b",
        "es": "Sí. Me acuerdo de esa noche.",
        "en": "Yes. I remember that night."
      },
      {
        "speaker": "a",
        "es": "Se fue la luz otra vez.",
        "en": "The power went out again."
      },
      {
        "speaker": "b",
        "es": "La pasamos bien.",
        "en": "We had a good time."
      },
      {
        "speaker": "a",
        "es": "De niño yo dormía en el cuarto de atrás y me gustaba.",
        "en": "As a kid I slept in the back room and I liked it."
      },
      {
        "speaker": "b",
        "es": "Y yo me acuerdo de esa noche porque se fue la luz.",
        "en": "And I remember that night because the power went out."
      }
    ],
    "gist": {
      "prompt": "What are they remembering?",
      "answer": "Childhood at home",
      "choices": [
        "Childhood at home",
        "A trip to Puebla",
        "A business meeting",
        "A doctor's visit"
      ],
      "conceptIds": [
        "imperfect"
      ]
    },
    "detail": {
      "prompt": "What went out?",
      "answer": "The power",
      "choices": [
        "The power",
        "The water",
        "The bus",
        "The internet"
      ],
      "conceptIds": [
        "irse-la-luz"
      ]
    },
    "inference": {
      "prompt": "How did the evening end?",
      "answer": "Talking in the dark",
      "choices": [
        "Talking in the dark",
        "Going to bed early",
        "Cooking dinner",
        "Losing the keys"
      ],
      "conceptIds": [
        "terminar-gerund"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "De niña vivíamos en un departamento chico.",
      "choices": [
        "De niña vivíamos en un departamento chico.",
        "De niña vivimos en un departamento chico.",
        "De niña vivíamos en un departamento grande.",
        "De niña vivía en un departamento chico."
      ],
      "conceptIds": [
        "imperfect",
        "departamento"
      ],
      "rule": "Imperfect describes a past state.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "We ended up talking in the dark.",
      "choices": [
        "We ended up talking in the dark.",
        "We finished talking in the dark.",
        "We started talking in the dark.",
        "We kept talking in the dark."
      ],
      "conceptIds": [
        "terminar-gerund"
      ],
      "rule": "Terminar + gerund is ending up doing something.",
      "line": 3
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "irse-la-luz",
        "preterite"
      ]
    }
  },
  "20": {
    "setup": "Two organizers check on a big event.",
    "speakers": {
      "a": {
        "name": "Paulina",
        "voice": "coral"
      },
      "b": {
        "name": "Arturo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "He vivido aquí tres meses.",
        "en": "I've lived here three months."
      },
      {
        "speaker": "b",
        "es": "Nunca había organizado un evento tan grande.",
        "en": "I had never organized such a big event."
      },
      {
        "speaker": "a",
        "es": "Cuando llegué, ya habían vendido la mitad de los boletos.",
        "en": "When I arrived, they had already sold half the tickets."
      },
      {
        "speaker": "b",
        "es": "Has visto la lista, ¿verdad?",
        "en": "You've seen the list, right?"
      },
      {
        "speaker": "a",
        "es": "Sí. He hablado con la banda.",
        "en": "Yes. I've talked with the band."
      },
      {
        "speaker": "b",
        "es": "Entonces ya casi está.",
        "en": "Then it's almost ready."
      },
      {
        "speaker": "a",
        "es": "He visto la lista. Ya casi está.",
        "en": "I've seen the list. It's almost ready."
      },
      {
        "speaker": "b",
        "es": "Ya habían vendido más boletos.",
        "en": "They had already sold more tickets."
      },
      {
        "speaker": "a",
        "es": "He hablado con ellos.",
        "en": "I've talked with them."
      },
      {
        "speaker": "b",
        "es": "Ya casi está.",
        "en": "It's almost ready."
      },
      {
        "speaker": "a",
        "es": "He visto la lista y ya casi está todo listo.",
        "en": "I've seen the list and everything is almost ready."
      },
      {
        "speaker": "b",
        "es": "Cuando llegué, ya habían vendido la mitad de los boletos.",
        "en": "When I arrived, they had already sold half the tickets."
      }
    ],
    "gist": {
      "prompt": "What is the situation?",
      "answer": "A big event they are organizing",
      "choices": [
        "A big event they are organizing",
        "A childhood memory",
        "A doctor's visit",
        "A house move"
      ],
      "conceptIds": [
        "present-perfect"
      ]
    },
    "detail": {
      "prompt": "How long has Paulina lived here?",
      "answer": "Three months",
      "choices": [
        "Three months",
        "Three years",
        "One week",
        "Six months"
      ],
      "conceptIds": [
        "present-perfect"
      ]
    },
    "inference": {
      "prompt": "How many tickets had been sold?",
      "answer": "Half of them",
      "choices": [
        "Half of them",
        "All of them",
        "None of them",
        "Three tickets"
      ],
      "conceptIds": [
        "past-perfect"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Nunca había organizado un evento tan grande.",
      "choices": [
        "Nunca había organizado un evento tan grande.",
        "Nunca he organizado un evento tan grande.",
        "Nunca organicé un evento tan grande.",
        "Nunca había organizado un evento tan chico."
      ],
      "conceptIds": [
        "past-perfect"
      ],
      "rule": "Había + participle is the past perfect.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "When I arrived, they had already sold half the tickets.",
      "choices": [
        "When I arrived, they had already sold half the tickets.",
        "When I arrive, they will sell half the tickets.",
        "When I arrived, they sold half the tickets.",
        "When I arrived, they had not sold the tickets."
      ],
      "conceptIds": [
        "past-perfect"
      ],
      "rule": "Habían vendido is had sold.",
      "line": 2
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "present-perfect"
      ]
    }
  },
  "21": {
    "setup": "Two partners talk about the future of the club.",
    "speakers": {
      "a": {
        "name": "Jimena",
        "voice": "coral"
      },
      "b": {
        "name": "Mauricio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El año que viene voy a abrir otra fecha.",
        "en": "Next year I'm going to open another date."
      },
      {
        "speaker": "b",
        "es": "Si tuviera más dinero, me retiraría.",
        "en": "If I had more money, I would retire."
      },
      {
        "speaker": "a",
        "es": "Me gustaría vivir aquí otros cinco años.",
        "en": "I'd like to live here another five years."
      },
      {
        "speaker": "b",
        "es": "¿Vendrías de socio?",
        "en": "Would you come in as a partner?"
      },
      {
        "speaker": "a",
        "es": "Si me dieras tiempo, lo pensaría.",
        "en": "If you gave me time, I would think about it."
      },
      {
        "speaker": "b",
        "es": "Piénsalo. Te espero.",
        "en": "Think about it. I'll wait for you."
      },
      {
        "speaker": "a",
        "es": "Me gustaría quedarme otros cinco años.",
        "en": "I'd like to stay another five years."
      },
      {
        "speaker": "b",
        "es": "Si quieres, te ayudo con la fecha.",
        "en": "If you want, I'll help you with the date."
      },
      {
        "speaker": "a",
        "es": "Me retiraría si pudiera.",
        "en": "I would retire if I could."
      },
      {
        "speaker": "b",
        "es": "Lo pensaría.",
        "en": "I'd think about it."
      },
      {
        "speaker": "a",
        "es": "Si tuviera tiempo, me quedaría otro año.",
        "en": "If I had time, I would stay another year."
      },
      {
        "speaker": "b",
        "es": "Me gustaría que te quedaras con nosotros.",
        "en": "I'd like you to stay with us."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "Future plans for the club",
      "choices": [
        "Future plans for the club",
        "A childhood memory",
        "A lost phone",
        "A restaurant bill"
      ],
      "conceptIds": [
        "future",
        "conditional"
      ]
    },
    "detail": {
      "prompt": "What would Mauricio do with more money?",
      "answer": "Retire",
      "choices": [
        "Retire",
        "Open another date",
        "Move away",
        "Sell the club"
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "me-retiro"
      ]
    },
    "inference": {
      "prompt": "What does Jimena need before deciding?",
      "answer": "Time",
      "choices": [
        "Time",
        "More money",
        "A partner",
        "A contract"
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Si tuviera más dinero, me retiraría.",
      "choices": [
        "Si tuviera más dinero, me retiraría.",
        "Si tuviera más dinero, me retiro.",
        "Si tengo más dinero, me retiraría.",
        "Si tuviera más dinero, me retiraba."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "me-retiro"
      ],
      "rule": "Si + imperfect subjunctive, then conditional.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Would you come in as a partner?",
      "choices": [
        "Would you come in as a partner?",
        "Will you come in as a partner?",
        "Did you come in as a partner?",
        "Would you leave as a partner?"
      ],
      "conceptIds": [
        "conditional"
      ],
      "rule": "Vendrías is conditional.",
      "line": 3
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "future"
      ]
    }
  },
  "22": {
    "setup": "Friends talk about the kind of person they want.",
    "speakers": {
      "a": {
        "name": "Fernanda",
        "voice": "coral"
      },
      "b": {
        "name": "Rodrigo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Quiero a alguien que me entienda.",
        "en": "I want someone who understands me."
      },
      {
        "speaker": "b",
        "es": "Buscas a alguien con quien puedas hablar.",
        "en": "You're looking for someone you can talk with."
      },
      {
        "speaker": "a",
        "es": "No busco a alguien que ya lo tenga todo resuelto.",
        "en": "I'm not looking for someone who already has everything figured out."
      },
      {
        "speaker": "b",
        "es": "Necesito un departamento más grande.",
        "en": "I need a bigger apartment."
      },
      {
        "speaker": "a",
        "es": "Apenas llegué y ya quiero quedarme.",
        "en": "I just arrived and I already want to stay."
      },
      {
        "speaker": "b",
        "es": "Te entiendo. Yo también.",
        "en": "I understand you. Me too."
      },
      {
        "speaker": "a",
        "es": "Busco a alguien que me entienda de verdad.",
        "en": "I'm looking for someone who really understands me."
      },
      {
        "speaker": "b",
        "es": "Yo también quiero a alguien así.",
        "en": "I also want someone like that."
      },
      {
        "speaker": "a",
        "es": "Necesito a alguien.",
        "en": "I need someone."
      },
      {
        "speaker": "b",
        "es": "Te entiendo.",
        "en": "I understand you."
      },
      {
        "speaker": "a",
        "es": "Busco a alguien que quiera quedarse aquí.",
        "en": "I'm looking for someone who wants to stay here."
      },
      {
        "speaker": "b",
        "es": "Yo también necesito a alguien que me entienda.",
        "en": "I also need someone who understands me."
      }
    ],
    "gist": {
      "prompt": "What are they looking for?",
      "answer": "Someone who understands them",
      "choices": [
        "Someone who understands them",
        "A cheaper apartment",
        "A new job",
        "A doctor"
      ],
      "conceptIds": [
        "alguien-que"
      ]
    },
    "detail": {
      "prompt": "What does Rodrigo need?",
      "answer": "A bigger apartment",
      "choices": [
        "A bigger apartment",
        "More money",
        "A partner",
        "More time"
      ],
      "conceptIds": [
        "necesitar",
        "departamento"
      ]
    },
    "inference": {
      "prompt": "What kind of person is Fernanda not looking for?",
      "answer": "Someone who already has everything figured out",
      "choices": [
        "Someone who already has everything figured out",
        "Someone who understands her",
        "Someone she can talk with",
        "Someone from the city"
      ],
      "conceptIds": [
        "alguien-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Quiero a alguien que me entienda.",
      "choices": [
        "Quiero a alguien que me entienda.",
        "Quiero a alguien que me entiende.",
        "Quiero alguien que me entienda.",
        "Busco a alguien que me entienda."
      ],
      "conceptIds": [
        "alguien-que"
      ],
      "rule": "Subjunctive for an unspecified person.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "You're looking for someone you can talk with.",
      "choices": [
        "You're looking for someone you can talk with.",
        "You're looking for someone you can see.",
        "I found someone I can talk with.",
        "You're looking for someone who can talk."
      ],
      "conceptIds": [
        "con-quien-pueda"
      ],
      "rule": "Con quien pueda.",
      "line": 1
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "apenas"
      ]
    }
  },
  "23": {
    "setup": "Two people negotiate a booking.",
    "speakers": {
      "a": {
        "name": "Andrea",
        "voice": "coral"
      },
      "b": {
        "name": "Client",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Podríamos mover la fecha una semana?",
        "en": "Could we move the date a week?"
      },
      {
        "speaker": "b",
        "es": "Nos ayudaría mucho.",
        "en": "It would help us a lot."
      },
      {
        "speaker": "a",
        "es": "Si bajaran el depósito, firmaríamos hoy.",
        "en": "If they lowered the deposit, we would sign today."
      },
      {
        "speaker": "b",
        "es": "¿Les parecería bien el jueves?",
        "en": "Would Thursday seem all right to you?"
      },
      {
        "speaker": "a",
        "es": "Quisiera confirmarlo por escrito.",
        "en": "I'd like to confirm it in writing."
      },
      {
        "speaker": "b",
        "es": "Claro. Se lo mando hoy.",
        "en": "Of course. I'll send it to you today."
      },
      {
        "speaker": "a",
        "es": "Quisiera el jueves si se puede.",
        "en": "I'd like Thursday if possible."
      },
      {
        "speaker": "b",
        "es": "Nos parecería bien el jueves.",
        "en": "Thursday would seem fine."
      },
      {
        "speaker": "a",
        "es": "Quisiera firmar hoy.",
        "en": "I'd like to sign today."
      },
      {
        "speaker": "b",
        "es": "Nos ayudaría.",
        "en": "It would help us."
      },
      {
        "speaker": "a",
        "es": "¿Podríamos confirmarlo hoy por escrito?",
        "en": "Could we confirm it today in writing?"
      },
      {
        "speaker": "b",
        "es": "Quisiera ver el contrato antes de firmar.",
        "en": "I'd like to see the contract before signing."
      }
    ],
    "gist": {
      "prompt": "What are they negotiating?",
      "answer": "Moving a booking date",
      "choices": [
        "Moving a booking date",
        "A doctor's visit",
        "A childhood memory",
        "A restaurant order"
      ],
      "conceptIds": [
        "mover-reunion",
        "polite-conditional"
      ]
    },
    "detail": {
      "prompt": "What would make them sign today?",
      "answer": "A lower deposit",
      "choices": [
        "A lower deposit",
        "A later date",
        "A bigger room",
        "A written email"
      ],
      "conceptIds": [
        "si-imperfect-subjunctive"
      ]
    },
    "inference": {
      "prompt": "Which day does the client suggest?",
      "answer": "Thursday",
      "choices": [
        "Thursday",
        "Friday",
        "Monday",
        "Saturday"
      ],
      "conceptIds": [
        "polite-conditional"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Podríamos mover la fecha una semana?",
      "choices": [
        "¿Podríamos mover la fecha una semana?",
        "¿Podemos mover la fecha una semana?",
        "¿Podríamos mover la fecha un mes?",
        "¿Quisiera mover la fecha una semana?"
      ],
      "conceptIds": [
        "polite-conditional",
        "mover-reunion"
      ],
      "rule": "Podríamos is a polite conditional.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "If they lowered the deposit, we would sign today.",
      "choices": [
        "If they lowered the deposit, we would sign today.",
        "If they lower the deposit, we sign today.",
        "If they lowered the deposit, we signed today.",
        "If they raised the deposit, we would sign today."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ],
      "rule": "Si + imperfect subjunctive.",
      "line": 2
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "conditional"
      ]
    }
  },
  "24": {
    "setup": "A crew deals with a sound problem.",
    "speakers": {
      "a": {
        "name": "Laura",
        "voice": "coral"
      },
      "b": {
        "name": "Técnico",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El sonido falló a la mitad.",
        "en": "The sound failed halfway through."
      },
      {
        "speaker": "b",
        "es": "Díganle al técnico que lo revise.",
        "en": "Tell the technician to check it."
      },
      {
        "speaker": "a",
        "es": "No me digan que no hay otro micrófono.",
        "en": "Don't tell me there isn't another microphone."
      },
      {
        "speaker": "b",
        "es": "Quiero que lo cambien antes de la banda.",
        "en": "I want them to change it before the band."
      },
      {
        "speaker": "a",
        "es": "Sigan tocando mientras.",
        "en": "Keep playing meanwhile."
      },
      {
        "speaker": "b",
        "es": "Necesito cinco minutos.",
        "en": "I need five minutes."
      },
      {
        "speaker": "a",
        "es": "No me digan eso otra vez.",
        "en": "Don't tell me that again."
      },
      {
        "speaker": "b",
        "es": "Queremos que funcione el sonido.",
        "en": "We want the sound to work."
      },
      {
        "speaker": "a",
        "es": "Quiero que lo cambien.",
        "en": "I want them to change it."
      },
      {
        "speaker": "b",
        "es": "Sigan.",
        "en": "Keep going."
      },
      {
        "speaker": "a",
        "es": "Quiero que lo revisen ya, antes de la banda.",
        "en": "I want them to check it now, before the band."
      },
      {
        "speaker": "b",
        "es": "Sigan tocando. Yo me encargo.",
        "en": "Keep playing. I'll handle it."
      }
    ],
    "gist": {
      "prompt": "What went wrong?",
      "answer": "The sound failed.",
      "choices": [
        "The sound failed.",
        "The lights went out.",
        "The band left.",
        "The bus was late."
      ],
      "conceptIds": [
        "fallar"
      ]
    },
    "detail": {
      "prompt": "What do they need?",
      "answer": "Another microphone",
      "choices": [
        "Another microphone",
        "Another speaker",
        "A new band",
        "Five tickets"
      ],
      "conceptIds": [
        "negative-commands"
      ]
    },
    "inference": {
      "prompt": "When should they change it?",
      "answer": "Before the band",
      "choices": [
        "Before the band",
        "After the show",
        "Tomorrow",
        "Next week"
      ],
      "conceptIds": [
        "querer-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Díganle al técnico que lo revise.",
      "choices": [
        "Díganle al técnico que lo revise.",
        "Díganle al técnico que lo revisa.",
        "Dígale al técnico que lo revise.",
        "Díganle al técnico que lo cambie."
      ],
      "conceptIds": [
        "ustedes-commands"
      ],
      "rule": "Díganle is a ustedes command.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I want them to change it before the band.",
      "choices": [
        "I want them to change it before the band.",
        "I want them to change it after the band.",
        "They want to change it before the band.",
        "I want to change it before the band."
      ],
      "conceptIds": [
        "querer-que"
      ],
      "rule": "Quiero que + subjunctive.",
      "line": 3
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "fallar"
      ]
    }
  },
  "25": {
    "setup": "Two people sort out a payment.",
    "speakers": {
      "a": {
        "name": "Mónica",
        "voice": "coral"
      },
      "b": {
        "name": "Contador",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Pagué el depósito por el salón.",
        "en": "I paid the deposit for the hall."
      },
      {
        "speaker": "b",
        "es": "El resto es para el viernes.",
        "en": "The rest is for Friday."
      },
      {
        "speaker": "a",
        "es": "Pasé por el banco por si acaso.",
        "en": "I stopped by the bank just in case."
      },
      {
        "speaker": "b",
        "es": "¿Me das el recibo para mi contador?",
        "en": "Can you give me the receipt for my accountant?"
      },
      {
        "speaker": "a",
        "es": "Aquí está. Lo guardé para ti.",
        "en": "Here it is. I kept it for you."
      },
      {
        "speaker": "b",
        "es": "Gracias. Lo mando hoy.",
        "en": "Thanks. I'll send it today."
      },
      {
        "speaker": "a",
        "es": "Lo hago por ti y por el salón.",
        "en": "I'll do it for you and for the hall."
      },
      {
        "speaker": "b",
        "es": "Es para el viernes. Te lo agradezco.",
        "en": "It's for Friday. I appreciate it."
      },
      {
        "speaker": "a",
        "es": "Es para ti.",
        "en": "It's for you."
      },
      {
        "speaker": "b",
        "es": "Gracias.",
        "en": "Thanks."
      },
      {
        "speaker": "a",
        "es": "Es para el viernes, así que lo guardo.",
        "en": "It's for Friday, so I'll keep it."
      },
      {
        "speaker": "b",
        "es": "Gracias por el recibo. Nos vemos.",
        "en": "Thanks for the receipt. See you."
      }
    ],
    "gist": {
      "prompt": "What are they sorting out?",
      "answer": "A payment for the hall",
      "choices": [
        "A payment for the hall",
        "A doctor's visit",
        "A bus ticket",
        "A dinner reservation"
      ],
      "conceptIds": [
        "por-vs-para"
      ]
    },
    "detail": {
      "prompt": "When is the rest due?",
      "answer": "Friday",
      "choices": [
        "Friday",
        "Today",
        "Monday",
        "Next month"
      ],
      "conceptIds": [
        "para"
      ]
    },
    "inference": {
      "prompt": "Who is the receipt for?",
      "answer": "The accountant",
      "choices": [
        "The accountant",
        "The bank",
        "The landlord",
        "The band"
      ],
      "conceptIds": [
        "para"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Pagué el depósito por el salón.",
      "choices": [
        "Pagué el depósito por el salón.",
        "Pagué el depósito para el salón.",
        "Pago el depósito por el salón.",
        "Pagué el depósito por el banco."
      ],
      "conceptIds": [
        "por",
        "por-vs-para"
      ],
      "rule": "Por is the reason for the payment.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I stopped by the bank just in case.",
      "choices": [
        "I stopped by the bank just in case.",
        "I paid at the bank just in case.",
        "I stopped by the bank so that it works.",
        "I'll stop by the bank later."
      ],
      "conceptIds": [
        "por"
      ],
      "rule": "Por here is a stop along the way.",
      "line": 2
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "para"
      ]
    }
  },
  "26": {
    "setup": "Friends stuck in traffic.",
    "speakers": {
      "a": {
        "name": "Karla",
        "voice": "coral"
      },
      "b": {
        "name": "Beto",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Está cañón el tráfico hoy.",
        "en": "Traffic is rough today."
      },
      {
        "speaker": "b",
        "es": "Ándale, ya casi llegamos.",
        "en": "Come on, we're almost there."
      },
      {
        "speaker": "a",
        "es": "No manches, ¿otra vez la misma calle?",
        "en": "No way, the same street again?"
      },
      {
        "speaker": "b",
        "es": "Sale, nos vemos al rato en la esquina.",
        "en": "Okay, see you in a bit on the corner."
      },
      {
        "speaker": "a",
        "es": "Échale ganas. Ya falta poco.",
        "en": "Give it your best. We're almost there."
      },
      {
        "speaker": "b",
        "es": "No, en serio. Ya llegamos.",
        "en": "No, seriously. We're here."
      },
      {
        "speaker": "a",
        "es": "Ándale, ya casi llegamos.",
        "en": "Come on, we're almost there."
      },
      {
        "speaker": "b",
        "es": "No manches, qué tráfico.",
        "en": "No way, what traffic."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale, nos vemos al rato en la esquina.",
        "en": "Okay, see you later on the corner."
      },
      {
        "speaker": "b",
        "es": "Ándale, ya casi llegamos.",
        "en": "Come on, we're almost there."
      }
    ],
    "gist": {
      "prompt": "What is going on?",
      "answer": "They're stuck in traffic.",
      "choices": [
        "They're stuck in traffic.",
        "They're ordering food.",
        "They're at the bank.",
        "They're moving apartments."
      ],
      "conceptIds": [
        "canon"
      ]
    },
    "detail": {
      "prompt": "Where will they meet?",
      "answer": "On the corner",
      "choices": [
        "On the corner",
        "At the bank",
        "At the café",
        "At home"
      ],
      "conceptIds": [
        "sale"
      ]
    },
    "inference": {
      "prompt": "What does Beto want Karla to do?",
      "answer": "Give it her best",
      "choices": [
        "Give it her best",
        "Turn around",
        "Stay in the car",
        "Call a friend"
      ],
      "conceptIds": [
        "echale-ganas"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "No manches, ¿otra vez la misma calle?",
      "choices": [
        "No manches, ¿otra vez la misma calle?",
        "No manches, ¿otra vez la misma casa?",
        "Ándale, ¿otra vez la misma calle?",
        "No manches, ¿otra vez la misma esquina?"
      ],
      "conceptIds": [
        "no-manches"
      ],
      "rule": "No manches is informal: no way.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Traffic is rough today.",
      "choices": [
        "Traffic is rough today.",
        "Traffic is easy today.",
        "The street is rough today.",
        "Traffic was rough yesterday."
      ],
      "conceptIds": [
        "canon"
      ],
      "rule": "Cañón is informal slang for rough or intense.",
      "line": 0
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "sale"
      ]
    }
  },
  "27": {
    "setup": "Two friends retell a show.",
    "speakers": {
      "a": {
        "name": "Xóchitl",
        "voice": "coral"
      },
      "b": {
        "name": "Iván",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Primero pensé que nadie iba a llegar.",
        "en": "At first I thought nobody was going to show up."
      },
      {
        "speaker": "b",
        "es": "Luego se llenó la sala.",
        "en": "Then the room filled up."
      },
      {
        "speaker": "a",
        "es": "Al final la banda tocó otra rola.",
        "en": "In the end the band played another song."
      },
      {
        "speaker": "b",
        "es": "O sea, salió mucho mejor de lo que esperaba.",
        "en": "I mean, it turned out much better than I expected."
      },
      {
        "speaker": "a",
        "es": "Por eso vale la pena.",
        "en": "That's why it's worth it."
      },
      {
        "speaker": "b",
        "es": "Quería irme temprano, pero me quedé.",
        "en": "I wanted to leave early, but I stayed."
      },
      {
        "speaker": "a",
        "es": "Luego nos vemos en la esquina.",
        "en": "See you later on the corner."
      },
      {
        "speaker": "b",
        "es": "Al final sí llegamos.",
        "en": "In the end we did arrive."
      },
      {
        "speaker": "a",
        "es": "O sea, sí.",
        "en": "I mean, yes."
      },
      {
        "speaker": "b",
        "es": "Por eso.",
        "en": "That's why."
      },
      {
        "speaker": "a",
        "es": "Luego nos vemos en la esquina del parque.",
        "en": "See you later on the park corner."
      },
      {
        "speaker": "b",
        "es": "Al final sí llegamos y la pasamos bien.",
        "en": "In the end we arrived and had a good time."
      }
    ],
    "gist": {
      "prompt": "What are they retelling?",
      "answer": "How the show went",
      "choices": [
        "How the show went",
        "A childhood story",
        "A bank deposit",
        "A doctor's visit"
      ],
      "conceptIds": [
        "primero",
        "luego"
      ]
    },
    "detail": {
      "prompt": "What did the band play at the end?",
      "answer": "Another song",
      "choices": [
        "Another song",
        "The first song",
        "Nothing",
        "A slow song"
      ],
      "conceptIds": [
        "al-final"
      ]
    },
    "inference": {
      "prompt": "Why did Iván stay?",
      "answer": "Because it turned out better than expected",
      "choices": [
        "Because it turned out better than expected",
        "Because he wanted to leave",
        "Because the room was empty",
        "Because the band left"
      ],
      "conceptIds": [
        "por-eso",
        "mejor-de-lo-que-esperaba"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Primero pensé que nadie iba a llegar.",
      "choices": [
        "Primero pensé que nadie iba a llegar.",
        "Luego pensé que nadie iba a llegar.",
        "Primero pensé que nadie llegó.",
        "Primero pienso que nadie iba a llegar."
      ],
      "conceptIds": [
        "primero",
        "future-in-the-past"
      ],
      "rule": "Iba a is future in the past.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I mean, it turned out much better than I expected.",
      "choices": [
        "I mean, it turned out much better than I expected.",
        "I mean, it turned out worse than I expected.",
        "So it will turn out better.",
        "I mean, it left better than I expected."
      ],
      "conceptIds": [
        "o-sea",
        "mejor-de-lo-que-esperaba"
      ],
      "rule": "O sea means I mean.",
      "line": 3
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "luego"
      ]
    }
  },
  "28": {
    "setup": "Friends look back on a few months in the city.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Mateo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "He vivido aquí tres meses.",
        "en": "I've lived here three months."
      },
      {
        "speaker": "b",
        "es": "El hobby se convirtió en negocio.",
        "en": "The hobby became a business."
      },
      {
        "speaker": "a",
        "es": "Ayer se me cayó el celular.",
        "en": "Yesterday I dropped my phone."
      },
      {
        "speaker": "b",
        "es": "Si tuviera más calma, me retiraría.",
        "en": "If I had more calm, I would retire."
      },
      {
        "speaker": "a",
        "es": "Aunque la verdad no quiero.",
        "en": "Although honestly I don't want to."
      },
      {
        "speaker": "b",
        "es": "No creo que sea el momento.",
        "en": "I don't think it's the moment."
      },
      {
        "speaker": "a",
        "es": "Creo que ya está bien.",
        "en": "I think it's fine now."
      },
      {
        "speaker": "b",
        "es": "Aunque no quiera, lo intento.",
        "en": "Even if I don't want to, I'll try."
      },
      {
        "speaker": "a",
        "es": "No creo que sea tarde.",
        "en": "I don't think it's late."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Creo que ya está listo el evento.",
        "en": "I think the event is ready."
      },
      {
        "speaker": "b",
        "es": "Aunque no quiera, sigo con esto.",
        "en": "Even if I don't want to, I'll keep at this."
      }
    ],
    "gist": {
      "prompt": "What is the conversation about?",
      "answer": "Life and business after three months",
      "choices": [
        "Life and business after three months",
        "A restaurant order",
        "A childhood story",
        "Traffic"
      ],
      "conceptIds": [
        "present-perfect"
      ]
    },
    "detail": {
      "prompt": "What did Elena drop?",
      "answer": "Her phone",
      "choices": [
        "Her phone",
        "Her keys",
        "Her notebook",
        "The deposit"
      ],
      "conceptIds": [
        "accidental-se"
      ]
    },
    "inference": {
      "prompt": "What would Mateo do with more calm?",
      "answer": "Retire",
      "choices": [
        "Retire",
        "Open another date",
        "Move",
        "Stay longer"
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "He vivido aquí tres meses.",
      "choices": [
        "He vivido aquí tres meses.",
        "Viví aquí tres meses.",
        "He vivido aquí tres años.",
        "Había vivido aquí tres meses."
      ],
      "conceptIds": [
        "present-perfect"
      ],
      "rule": "He + participle.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I don't think it's the moment.",
      "choices": [
        "I don't think it's the moment.",
        "I think it's the moment.",
        "I doubt it's the moment.",
        "I don't think it was the moment."
      ],
      "conceptIds": [
        "no-creo-que"
      ],
      "rule": "No creo que + subjunctive.",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "convertirse-en"
      ]
    }
  },
  "29": {
    "setup": "Two partners consider changing a date.",
    "speakers": {
      "a": {
        "name": "Carla",
        "voice": "coral"
      },
      "b": {
        "name": "Diego",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si tuviera otra semana, movería la fecha.",
        "en": "If I had another week, I would move the date."
      },
      {
        "speaker": "b",
        "es": "No es que quiera cancelar.",
        "en": "It's not that I want to cancel."
      },
      {
        "speaker": "a",
        "es": "Si el salón estuviera libre, lo apartaría.",
        "en": "If the hall were free, I would reserve it."
      },
      {
        "speaker": "b",
        "es": "Ojalá pudiera decidirlo sin tanto ruido.",
        "en": "I wish I could decide it without so much noise."
      },
      {
        "speaker": "a",
        "es": "Hablas como si ya estuviera firmado.",
        "en": "You talk as if it were already signed."
      },
      {
        "speaker": "b",
        "es": "Todavía no. Lo pienso esta noche.",
        "en": "Not yet. I'll think about it tonight."
      },
      {
        "speaker": "a",
        "es": "Ojalá funcione esta vez.",
        "en": "I hope it works this time."
      },
      {
        "speaker": "b",
        "es": "Si pudiera, lo haría hoy.",
        "en": "If I could, I'd do it today."
      },
      {
        "speaker": "a",
        "es": "Ojalá.",
        "en": "I hope so."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Ojalá funcione y podamos firmar.",
        "en": "I hope it works and we can sign."
      },
      {
        "speaker": "b",
        "es": "Si pudiera, lo haría hoy mismo.",
        "en": "If I could, I'd do it today."
      }
    ],
    "gist": {
      "prompt": "What are they considering?",
      "answer": "Whether to move the date",
      "choices": [
        "Whether to move the date",
        "A completed cancellation",
        "A restaurant order",
        "A childhood memory"
      ],
      "conceptIds": [
        "si-imperfect-subjunctive"
      ]
    },
    "detail": {
      "prompt": "What would Carla reserve if the hall were free?",
      "answer": "The hall",
      "choices": [
        "The hall",
        "A table",
        "A ticket",
        "A microphone"
      ],
      "conceptIds": [
        "apartar"
      ]
    },
    "inference": {
      "prompt": "When will Diego decide?",
      "answer": "Tonight",
      "choices": [
        "Tonight",
        "Next week",
        "Today",
        "Never"
      ],
      "conceptIds": [
        "decidir"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Si tuviera otra semana, movería la fecha.",
      "choices": [
        "Si tuviera otra semana, movería la fecha.",
        "Si tuviera otra semana, moveré la fecha.",
        "Si tengo otra semana, movería la fecha.",
        "Si tuviera otra semana, moviera la fecha."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ],
      "rule": "Si + imperfect subjunctive, then conditional.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I wish I could decide it without so much noise.",
      "choices": [
        "I wish I could decide it without so much noise.",
        "I hope I can decide it without so much noise.",
        "If I could, I would decide it.",
        "I wish I had decided it."
      ],
      "conceptIds": [
        "ojala"
      ],
      "rule": "Ojalá + subjunctive.",
      "line": 3
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "no-es-que"
      ]
    }
  },
  "30": {
    "setup": "Friends talk about a regret.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Luis",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si hubiera sabido que ibas a venir, me habría quedado en casa.",
        "en": "If I had known you were going to come, I would have stayed home."
      },
      {
        "speaker": "b",
        "es": "Si hubiera sabido el precio, no lo habría comprado.",
        "en": "If I had known the price, I wouldn't have bought it."
      },
      {
        "speaker": "a",
        "es": "No me di cuenta a tiempo.",
        "en": "I didn't realize in time."
      },
      {
        "speaker": "b",
        "es": "Te lo habría dicho antes.",
        "en": "I would have told you before."
      },
      {
        "speaker": "a",
        "es": "No es un reclamo.",
        "en": "It's not a complaint."
      },
      {
        "speaker": "b",
        "es": "Lo sé. La próxima vez avísame.",
        "en": "I know. Next time let me know."
      },
      {
        "speaker": "a",
        "es": "Me habría quedado en casa.",
        "en": "I would have stayed home."
      },
      {
        "speaker": "b",
        "es": "Lo sé. No te preocupes.",
        "en": "I know. Don't worry."
      },
      {
        "speaker": "a",
        "es": "Lo sé.",
        "en": "I know."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Lo sé. No te preocupes por eso.",
        "en": "I know. Don't worry about that."
      },
      {
        "speaker": "b",
        "es": "Si hubiera sabido, te habría avisado.",
        "en": "If I had known, I would have told you."
      }
    ],
    "gist": {
      "prompt": "What is the tone?",
      "answer": "A regret about not knowing sooner",
      "choices": [
        "A regret about not knowing sooner",
        "A future plan",
        "A restaurant order",
        "A joke about traffic"
      ],
      "conceptIds": [
        "conditional-perfect"
      ]
    },
    "detail": {
      "prompt": "What would Sofía have done?",
      "answer": "Stayed home",
      "choices": [
        "Stayed home",
        "Bought it",
        "Left early",
        "Called Luis"
      ],
      "conceptIds": [
        "conditional-perfect"
      ]
    },
    "inference": {
      "prompt": "What would Luis not have bought?",
      "answer": "The thing with that price",
      "choices": [
        "The thing with that price",
        "A ticket",
        "A house",
        "A microphone"
      ],
      "conceptIds": [
        "conditional-perfect"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Si hubiera sabido que ibas a venir, me habría quedado en casa.",
      "choices": [
        "Si hubiera sabido que ibas a venir, me habría quedado en casa.",
        "Si tuviera sabido que ibas a venir, me habría quedado en casa.",
        "Si hubiera sabido que ibas a venir, me quedaría en casa.",
        "Si hubiera sabido que ibas a venir, me habría quedado en casa hoy."
      ],
      "conceptIds": [
        "conditional-perfect"
      ],
      "rule": "Si hubiera + participle, then habría.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I would have told you before.",
      "choices": [
        "I would have told you before.",
        "I would tell you before.",
        "I told you before.",
        "I will tell you before."
      ],
      "conceptIds": [
        "pronoun-habria"
      ],
      "rule": "Te lo habría dicho.",
      "line": 3
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "darse-cuenta"
      ]
    }
  },
  "31": {
    "setup": "Partners discuss selling part of the business.",
    "speakers": {
      "a": {
        "name": "Laura",
        "voice": "coral"
      },
      "b": {
        "name": "Pablo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Por un lado, vender una parte nos daría aire.",
        "en": "On one hand, selling a share would give us room."
      },
      {
        "speaker": "b",
        "es": "Por otro, perderíamos el control.",
        "en": "On the other, we would lose control."
      },
      {
        "speaker": "a",
        "es": "Dicho esto, el margen ya mejoró.",
        "en": "That said, the margin has already improved."
      },
      {
        "speaker": "b",
        "es": "Aun así, no firmaría sin una cláusula de salida.",
        "en": "Even so, I wouldn't sign without an exit clause."
      },
      {
        "speaker": "a",
        "es": "Vale la pena intentarlo.",
        "en": "It's worth trying."
      },
      {
        "speaker": "b",
        "es": "Lo intento esta semana.",
        "en": "I'll try it this week."
      },
      {
        "speaker": "a",
        "es": "Por un lado, sí conviene.",
        "en": "On one hand, yes, it suits us."
      },
      {
        "speaker": "b",
        "es": "Por otro, no estoy seguro.",
        "en": "On the other, I'm not sure."
      },
      {
        "speaker": "a",
        "es": "Aun así.",
        "en": "Even so."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Aun así, seguimos intentándolo.",
        "en": "Even so, we keep trying."
      },
      {
        "speaker": "b",
        "es": "Por otro lado, vale la pena.",
        "en": "On the other hand, it's worth it."
      }
    ],
    "gist": {
      "prompt": "What is the decision?",
      "answer": "Whether to sell a share",
      "choices": [
        "Whether to sell a share",
        "Whether to rent a hall",
        "Whether to open a branch",
        "Whether to cancel"
      ],
      "conceptIds": [
        "por-un-lado",
        "por-otro"
      ]
    },
    "detail": {
      "prompt": "What would they lose?",
      "answer": "Control",
      "choices": [
        "Control",
        "Money",
        "The margin",
        "The hall"
      ],
      "conceptIds": [
        "por-otro"
      ]
    },
    "inference": {
      "prompt": "Without what would Pablo refuse to sign?",
      "answer": "An exit clause",
      "choices": [
        "An exit clause",
        "A deposit",
        "A contract",
        "A partner"
      ],
      "conceptIds": [
        "clausula-de-salida"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Aun así, no firmaría sin una cláusula de salida.",
      "choices": [
        "Aun así, no firmaría sin una cláusula de salida.",
        "Aun así, no firmaré sin una cláusula de salida.",
        "Aun así, firmaría sin una cláusula de salida.",
        "Aun así, no firmaría con una cláusula de salida."
      ],
      "conceptIds": [
        "aun-asi",
        "clausula-de-salida"
      ],
      "rule": "Aun así means even so.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "On the other, we would lose control.",
      "choices": [
        "On the other, we would lose control.",
        "On the other, we lost control.",
        "On one hand, we would lose control.",
        "On the other, we will lose control."
      ],
      "conceptIds": [
        "por-otro"
      ],
      "rule": "Por otro is on the other hand.",
      "line": 1
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "dicho-esto"
      ]
    }
  },
  "32": {
    "setup": "Colleagues describe a coworker's habits.",
    "speakers": {
      "a": {
        "name": "Ana",
        "voice": "coral"
      },
      "b": {
        "name": "Tomás",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "No es que sea frío. Se cierra cuando hay presión.",
        "en": "It's not that he's cold. He shuts down under pressure."
      },
      {
        "speaker": "b",
        "es": "Tiende a dudar y luego a decidir de golpe.",
        "en": "He tends to hesitate and then decide all at once."
      },
      {
        "speaker": "a",
        "es": "A mí me pasa al revés.",
        "en": "With me it's the opposite."
      },
      {
        "speaker": "b",
        "es": "Me acelero y después me arrepiento.",
        "en": "I speed up and then I regret it."
      },
      {
        "speaker": "a",
        "es": "Yo también. Lo intento otra vez.",
        "en": "Me too. I'll try again."
      },
      {
        "speaker": "b",
        "es": "Vale la pena hablarlo.",
        "en": "It's worth talking about."
      },
      {
        "speaker": "a",
        "es": "Tiende a dudar antes de decidir.",
        "en": "He tends to doubt before deciding."
      },
      {
        "speaker": "b",
        "es": "A mí me pasa al revés siempre.",
        "en": "With me it's always the opposite."
      },
      {
        "speaker": "a",
        "es": "Me arrepiento.",
        "en": "I regret it."
      },
      {
        "speaker": "b",
        "es": "Yo también.",
        "en": "Me too."
      },
      {
        "speaker": "a",
        "es": "Me arrepiento a veces de decidir tan rápido.",
        "en": "I sometimes regret deciding so quickly."
      },
      {
        "speaker": "b",
        "es": "Yo también. Tiende a pasar.",
        "en": "Me too. It tends to happen."
      }
    ],
    "gist": {
      "prompt": "What are they describing?",
      "answer": "How someone tends to react",
      "choices": [
        "How someone tends to react",
        "A new apartment",
        "A restaurant order",
        "A bus trip"
      ],
      "conceptIds": [
        "tender-a"
      ]
    },
    "detail": {
      "prompt": "When does he shut down?",
      "answer": "Under pressure",
      "choices": [
        "Under pressure",
        "After lunch",
        "At home",
        "On Mondays"
      ],
      "conceptIds": [
        "cerrarse"
      ]
    },
    "inference": {
      "prompt": "What happens to Tomás?",
      "answer": "He speeds up and then regrets it.",
      "choices": [
        "He speeds up and then regrets it.",
        "He hesitates and then decides.",
        "He shuts down.",
        "He leaves."
      ],
      "conceptIds": [
        "arrepentirse"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Tiende a dudar y luego a decidir de golpe.",
      "choices": [
        "Tiende a dudar y luego a decidir de golpe.",
        "Tiende dudar y luego a decidir de golpe.",
        "Tiende a dudar y luego decide de golpe.",
        "Tiende a dudar y después a decidir de golpe."
      ],
      "conceptIds": [
        "tender-a"
      ],
      "rule": "Tiende a + infinitive.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "It's not that he's cold. He shuts down under pressure.",
      "choices": [
        "It's not that he's cold. He shuts down under pressure.",
        "He's cold under pressure.",
        "It's not that he's cold. He opens up under pressure.",
        "He isn't cold."
      ],
      "conceptIds": [
        "no-es-que",
        "cerrarse"
      ],
      "rule": "No es que + subjunctive.",
      "line": 0
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "al-reves"
      ]
    }
  },
  "33": {
    "setup": "Two coworkers report what someone said.",
    "speakers": {
      "a": {
        "name": "Irene",
        "voice": "coral"
      },
      "b": {
        "name": "Sergio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Me dijo que ya había mandado el contrato.",
        "en": "He told me he had already sent the contract."
      },
      {
        "speaker": "b",
        "es": "Le pregunté si podía esperar al viernes.",
        "en": "I asked him if he could wait until Friday."
      },
      {
        "speaker": "a",
        "es": "Me pidió que lo confirmara por escrito.",
        "en": "He asked me to confirm it in writing."
      },
      {
        "speaker": "b",
        "es": "Según ella, el viernes está libre.",
        "en": "According to her, Friday is free."
      },
      {
        "speaker": "a",
        "es": "Yo le contesté que sí.",
        "en": "I answered him that yes."
      },
      {
        "speaker": "b",
        "es": "Perfecto. Lo mando hoy.",
        "en": "Perfect. I'll send it today."
      },
      {
        "speaker": "a",
        "es": "Según él, el viernes está libre.",
        "en": "According to him, Friday is free."
      },
      {
        "speaker": "b",
        "es": "Me pidió que lo confirmara hoy.",
        "en": "He asked me to confirm it today."
      },
      {
        "speaker": "a",
        "es": "Le contesté.",
        "en": "I answered him."
      },
      {
        "speaker": "b",
        "es": "Perfecto.",
        "en": "Perfect."
      },
      {
        "speaker": "a",
        "es": "Le contesté que sí, que lo confirmaba.",
        "en": "I answered him that yes, I'd confirm it."
      },
      {
        "speaker": "b",
        "es": "Perfecto. Según ella, quedamos así.",
        "en": "Perfect. According to her, that's settled."
      }
    ],
    "gist": {
      "prompt": "What are they reporting?",
      "answer": "What someone said about the contract",
      "choices": [
        "What someone said about the contract",
        "A childhood story",
        "A restaurant order",
        "Traffic"
      ],
      "conceptIds": [
        "dijo-que"
      ]
    },
    "detail": {
      "prompt": "Until when could he wait?",
      "answer": "Friday",
      "choices": [
        "Friday",
        "Today",
        "Monday",
        "Next week"
      ],
      "conceptIds": [
        "pregunte-si"
      ]
    },
    "inference": {
      "prompt": "How does he want it confirmed?",
      "answer": "In writing",
      "choices": [
        "In writing",
        "By phone",
        "In person",
        "On Friday"
      ],
      "conceptIds": [
        "pidio-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Me dijo que ya había mandado el contrato.",
      "choices": [
        "Me dijo que ya había mandado el contrato.",
        "Me dijo que ya mandó el contrato.",
        "Le dijo que ya había mandado el contrato.",
        "Me dijo que ya había mandado el correo."
      ],
      "conceptIds": [
        "dijo-que",
        "past-perfect"
      ],
      "rule": "Dijo que reports what someone said.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "According to her, Friday is free.",
      "choices": [
        "According to her, Friday is free.",
        "According to him, Friday is free.",
        "According to her, Friday is busy.",
        "She said Friday is free."
      ],
      "conceptIds": [
        "segun"
      ],
      "rule": "Según means according to.",
      "line": 3
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "pregunte-si"
      ]
    }
  },
  "34": {
    "setup": "Two people disagree about a plan.",
    "speakers": {
      "a": {
        "name": "Gabriela",
        "voice": "coral"
      },
      "b": {
        "name": "Emilio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Entiendo el argumento, y aun así no me convence.",
        "en": "I understand the argument, and even so it doesn't convince me."
      },
      {
        "speaker": "b",
        "es": "Tiene razón en el costo.",
        "en": "He's right about the cost."
      },
      {
        "speaker": "a",
        "es": "Donde no coincido es en la solución.",
        "en": "Where I don't agree is on the solution."
      },
      {
        "speaker": "b",
        "es": "Se puede reconocer el problema sin aceptar esa salida.",
        "en": "You can recognize the problem without accepting that way out."
      },
      {
        "speaker": "a",
        "es": "Aun así, lo pienso.",
        "en": "Even so, I'll think about it."
      },
      {
        "speaker": "b",
        "es": "Sale. Lo vemos mañana.",
        "en": "Okay. We'll see it tomorrow."
      },
      {
        "speaker": "a",
        "es": "Entiendo el argumento, en serio.",
        "en": "I understand the argument, seriously."
      },
      {
        "speaker": "b",
        "es": "Aun así, no estoy de acuerdo.",
        "en": "Even so, I don't agree."
      },
      {
        "speaker": "a",
        "es": "Aun así, sí.",
        "en": "Even so, yes."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Aun así, seguimos hablando del costo.",
        "en": "Even so, we keep talking about the cost."
      },
      {
        "speaker": "b",
        "es": "Entiendo el argumento. Lo vemos.",
        "en": "I understand the argument. We'll see."
      }
    ],
    "gist": {
      "prompt": "What is the disagreement about?",
      "answer": "The solution",
      "choices": [
        "The solution",
        "The cost",
        "The margin",
        "The date"
      ],
      "conceptIds": [
        "donde-no-coincido"
      ]
    },
    "detail": {
      "prompt": "Where is he right?",
      "answer": "On the cost",
      "choices": [
        "On the cost",
        "On the solution",
        "On the schedule",
        "On the price of rent"
      ],
      "conceptIds": [
        "tiene-razon-en"
      ]
    },
    "inference": {
      "prompt": "What can you do without accepting that way out?",
      "answer": "Recognize the problem",
      "choices": [
        "Recognize the problem",
        "Ignore the problem",
        "Sell the majority",
        "Leave early"
      ],
      "conceptIds": [
        "reconocer"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Entiendo el argumento, y aun así no me convence.",
      "choices": [
        "Entiendo el argumento, y aun así no me convence.",
        "Entiendo el argumento, y aun así me convence.",
        "Entendí el argumento, y aun así no me convence.",
        "Entiendo el argumento, aunque no me convence."
      ],
      "conceptIds": [
        "entender-argumento",
        "aun-asi"
      ],
      "rule": "Aun así means even so.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Where I don't agree is on the solution.",
      "choices": [
        "Where I don't agree is on the solution.",
        "Where I agree is on the solution.",
        "I don't agree with the cost.",
        "Where I don't agree is on the cost."
      ],
      "conceptIds": [
        "donde-no-coincido"
      ],
      "rule": "Donde no coincido.",
      "line": 2
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "tiene-razon-en"
      ]
    }
  },
  "35": {
    "setup": "Friends joke about traffic.",
    "speakers": {
      "a": {
        "name": "Karla",
        "voice": "coral"
      },
      "b": {
        "name": "Beto",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Sí, claro, el tráfico de las diez es un spa.",
        "en": "Yes, of course, ten o'clock traffic is a spa."
      },
      {
        "speaker": "b",
        "es": "Qué relax.",
        "en": "So relaxing."
      },
      {
        "speaker": "a",
        "es": "No, en serio, salimos a las ocho.",
        "en": "No, seriously, we leave at eight."
      },
      {
        "speaker": "b",
        "es": "¿O prefieres meditar en el periférico?",
        "en": "Or would you rather meditate on the beltway?"
      },
      {
        "speaker": "a",
        "es": "Era broma.",
        "en": "It was a joke."
      },
      {
        "speaker": "b",
        "es": "Ya entendí. Está cañón.",
        "en": "I got it. It's rough."
      },
      {
        "speaker": "a",
        "es": "Qué relax, ¿no?",
        "en": "So relaxing, right?"
      },
      {
        "speaker": "b",
        "es": "Era broma, no te enojes.",
        "en": "It was a joke, don't get mad."
      },
      {
        "speaker": "a",
        "es": "No, en serio.",
        "en": "No, seriously."
      },
      {
        "speaker": "b",
        "es": "Ya entendí.",
        "en": "I got it."
      },
      {
        "speaker": "a",
        "es": "No, en serio. Salimos a las ocho.",
        "en": "No, seriously. We leave at eight."
      },
      {
        "speaker": "b",
        "es": "Ya entendí. Era broma.",
        "en": "I got it. It was a joke."
      }
    ],
    "gist": {
      "prompt": "What are they joking about?",
      "answer": "The traffic",
      "choices": [
        "The traffic",
        "A spa day",
        "A new apartment",
        "A restaurant"
      ],
      "conceptIds": [
        "que-relax"
      ]
    },
    "detail": {
      "prompt": "What time will they leave?",
      "answer": "Eight",
      "choices": [
        "Eight",
        "Ten",
        "One",
        "Six"
      ],
      "conceptIds": [
        "salir-leave"
      ]
    },
    "inference": {
      "prompt": "What was the spa comment?",
      "answer": "A joke",
      "choices": [
        "A joke",
        "A serious plan",
        "A complaint",
        "A compliment"
      ],
      "conceptIds": [
        "era-broma"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "No, en serio, salimos a las ocho.",
      "choices": [
        "No, en serio, salimos a las ocho.",
        "No, en serio, salimos a las diez.",
        "En serio, salimos a las ocho.",
        "No, en serio, salimos a la una."
      ],
      "conceptIds": [
        "no-en-serio",
        "salir-leave"
      ],
      "rule": "No, en serio drops the joke.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I got it. It's rough.",
      "choices": [
        "I got it. It's rough.",
        "I don't understand. It's rough.",
        "I got it. It's easy.",
        "I already understood it yesterday."
      ],
      "conceptIds": [
        "ya-entendi",
        "canon"
      ],
      "rule": "Ya entendí means I got it.",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "que-relax"
      ]
    }
  },
  "36": {
    "setup": "Two friends compare how to talk to a client.",
    "speakers": {
      "a": {
        "name": "Mónica",
        "voice": "coral"
      },
      "b": {
        "name": "Héctor",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Con mis amigos está cañón, pero sale.",
        "en": "With my friends it's rough, but okay."
      },
      {
        "speaker": "b",
        "es": "Con el cliente el traslado está complicado.",
        "en": "With the client, the transfer is complicated."
      },
      {
        "speaker": "a",
        "es": "Prefiero confirmar la hora.",
        "en": "I'd rather confirm the time."
      },
      {
        "speaker": "b",
        "es": "Quedo al pendiente.",
        "en": "I'll stay on it."
      },
      {
        "speaker": "a",
        "es": "Mismo hecho, otro registro.",
        "en": "Same fact, different register."
      },
      {
        "speaker": "b",
        "es": "No se los mezcles.",
        "en": "Don't mix them."
      },
      {
        "speaker": "a",
        "es": "Con el cliente, sí, con calma.",
        "en": "With the client, yes, calmly."
      },
      {
        "speaker": "b",
        "es": "Sale. Quedo al pendiente.",
        "en": "Okay. I'll stay on it."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale. Quedo al pendiente.",
        "en": "Okay. I'll stay on it."
      },
      {
        "speaker": "b",
        "es": "Ándale. Nos vemos.",
        "en": "Come on. See you."
      }
    ],
    "gist": {
      "prompt": "What are they choosing between?",
      "answer": "Friend register and client register",
      "choices": [
        "Friend register and client register",
        "Two apartments",
        "Two restaurants",
        "Two buses"
      ],
      "conceptIds": [
        "register"
      ]
    },
    "detail": {
      "prompt": "What is complicated with the client?",
      "answer": "The transfer",
      "choices": [
        "The transfer",
        "The price",
        "The meeting",
        "The time"
      ],
      "conceptIds": [
        "client-register"
      ]
    },
    "inference": {
      "prompt": "What will Héctor do?",
      "answer": "Stay on it",
      "choices": [
        "Stay on it",
        "Leave early",
        "Cancel",
        "Call later"
      ],
      "conceptIds": [
        "quedo-al-pendiente"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Con mis amigos está cañón, pero sale.",
      "choices": [
        "Con mis amigos está cañón, pero sale.",
        "Con mis amigos está complicado, pero sale.",
        "Con el cliente está cañón, pero sale.",
        "Con mis amigos está cañón, pero no."
      ],
      "conceptIds": [
        "canon",
        "friend-register"
      ],
      "rule": "Cañón is friend register.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I'll stay on it.",
      "choices": [
        "I'll stay on it.",
        "I'm waiting for you.",
        "I'll stay here.",
        "See you later."
      ],
      "conceptIds": [
        "quedo-al-pendiente"
      ],
      "rule": "Quedo al pendiente.",
      "line": 3
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "double-object-pronouns",
        "register"
      ]
    }
  },
  "37": {
    "setup": "A friend tells a story about getting home.",
    "speakers": {
      "a": {
        "name": "Paulina",
        "voice": "coral"
      },
      "b": {
        "name": "Arturo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Mira, te lo cuento rápido.",
        "en": "Look, I'll tell you quickly."
      },
      {
        "speaker": "b",
        "es": "Salí de la oficina y el camión se tardó.",
        "en": "I left the office and the bus took forever."
      },
      {
        "speaker": "a",
        "es": "Cuando llegué a la esquina ya se habían ido.",
        "en": "When I got to the corner they had already left."
      },
      {
        "speaker": "b",
        "es": "Les marqué y no contestaron.",
        "en": "I called them and they didn't answer."
      },
      {
        "speaker": "a",
        "es": "Mejor me fui caminando a la Juárez.",
        "en": "I ended up walking to Juárez."
      },
      {
        "speaker": "b",
        "es": "No estaba enojado. Tenía hambre.",
        "en": "I wasn't angry. I was hungry."
      },
      {
        "speaker": "a",
        "es": "Te lo cuento completo.",
        "en": "I'll tell you the whole thing."
      },
      {
        "speaker": "b",
        "es": "Ya, cuéntame.",
        "en": "Okay, tell me."
      },
      {
        "speaker": "a",
        "es": "Tenía hambre.",
        "en": "I was hungry."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Tenía hambre, por eso me fui.",
        "en": "I was hungry, that's why I left."
      },
      {
        "speaker": "b",
        "es": "Sale. Nos vemos luego.",
        "en": "Okay. See you later."
      }
    ],
    "gist": {
      "prompt": "What is the story about?",
      "answer": "A late arrival",
      "choices": [
        "A late arrival",
        "A restaurant order",
        "A business plan",
        "A childhood memory"
      ],
      "conceptIds": [
        "se-tardo"
      ]
    },
    "detail": {
      "prompt": "How did Arturo get to Juárez?",
      "answer": "Walking",
      "choices": [
        "Walking",
        "By bus",
        "By taxi",
        "By metro"
      ],
      "conceptIds": [
        "irse-caminando"
      ]
    },
    "inference": {
      "prompt": "Why wasn't he angry?",
      "answer": "He was hungry.",
      "choices": [
        "He was hungry.",
        "He was tired.",
        "He was late.",
        "He was cold."
      ],
      "conceptIds": [
        "tener-hambre"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Les marqué y no contestaron.",
      "choices": [
        "Les marqué y no contestaron.",
        "Les marqué y contestaron.",
        "Les llamé y no contestaron.",
        "Les marqué y no contestaron hoy."
      ],
      "conceptIds": [
        "marcar",
        "contestar"
      ],
      "rule": "Marcar is to call.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "When I got to the corner they had already left.",
      "choices": [
        "When I got to the corner they had already left.",
        "When I get to the corner they will leave.",
        "When I left they had already arrived.",
        "When I got to the corner they were leaving."
      ],
      "conceptIds": [
        "past-perfect"
      ],
      "rule": "Habían ido is past perfect.",
      "line": 2
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "tener-hambre",
        "enojarse"
      ]
    }
  },
  "38": {
    "setup": "Two friends remember a night the power went out.",
    "speakers": {
      "a": {
        "name": "Daniela",
        "voice": "coral"
      },
      "b": {
        "name": "Ricardo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Había dicho que no iba a hablar.",
        "en": "I had said I wasn't going to speak."
      },
      {
        "speaker": "b",
        "es": "A la mitad conté la historia.",
        "en": "Halfway through I told the story."
      },
      {
        "speaker": "a",
        "es": "De cuando se nos fue la luz.",
        "en": "About when the power went out on us."
      },
      {
        "speaker": "b",
        "es": "Para entonces ya todos se reían.",
        "en": "By then everyone was already laughing."
      },
      {
        "speaker": "a",
        "es": "Si lo hubiera planeado, no habría salido tan bien.",
        "en": "If I had planned it, it wouldn't have turned out so well."
      },
      {
        "speaker": "b",
        "es": "Fue una buena noche.",
        "en": "It was a good night."
      },
      {
        "speaker": "a",
        "es": "Fue una buena noche para todos.",
        "en": "It was a good night for everyone."
      },
      {
        "speaker": "b",
        "es": "Sí, salió bien al final.",
        "en": "Yes, it turned out well in the end."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale. Lo contamos otra vez.",
        "en": "Okay. We'll tell it again."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      }
    ],
    "gist": {
      "prompt": "What are they remembering?",
      "answer": "The night the power went out",
      "choices": [
        "The night the power went out",
        "A future plan",
        "A business sale",
        "A doctor's visit"
      ],
      "conceptIds": [
        "irse-la-luz"
      ]
    },
    "detail": {
      "prompt": "What was everyone doing?",
      "answer": "Laughing",
      "choices": [
        "Laughing",
        "Sleeping",
        "Eating",
        "Leaving"
      ],
      "conceptIds": [
        "imperfect"
      ]
    },
    "inference": {
      "prompt": "What would have happened if he had planned it?",
      "answer": "It wouldn't have turned out so well.",
      "choices": [
        "It wouldn't have turned out so well.",
        "It would have been better.",
        "It would have been worse.",
        "It wouldn't have happened."
      ],
      "conceptIds": [
        "conditional-perfect"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Había dicho que no iba a hablar.",
      "choices": [
        "Había dicho que no iba a hablar.",
        "Había dicho que no iba a hablar hoy.",
        "Había dicho que iba a hablar.",
        "Dije que no iba a hablar."
      ],
      "conceptIds": [
        "past-perfect",
        "future-in-the-past"
      ],
      "rule": "Había dicho is past perfect.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "If I had planned it, it wouldn't have turned out so well.",
      "choices": [
        "If I had planned it, it wouldn't have turned out so well.",
        "If I planned it, it wouldn't turn out so well.",
        "If I had planned it, it would have turned out well.",
        "If I plan it, it won't turn out well."
      ],
      "conceptIds": [
        "conditional-perfect"
      ],
      "rule": "Si hubiera + participle.",
      "line": 4
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "preterite"
      ]
    }
  },
  "39": {
    "setup": "Two colleagues compare a message to a friend and a client.",
    "speakers": {
      "a": {
        "name": "Andrea",
        "voice": "coral"
      },
      "b": {
        "name": "Mauricio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "A mi amigo le digo: oye, ¿le movemos la junta?",
        "en": "To my friend I say: hey, should we move the meeting?"
      },
      {
        "speaker": "b",
        "es": "Al cliente: ¿podríamos recorrer la reunión al jueves?",
        "en": "To the client: could we push the meeting to Thursday?"
      },
      {
        "speaker": "a",
        "es": "Mándale un correo.",
        "en": "Send him an email."
      },
      {
        "speaker": "b",
        "es": "Quedo al pendiente.",
        "en": "I'll stay on it."
      },
      {
        "speaker": "a",
        "es": "Me parece bien.",
        "en": "That seems fine to me."
      },
      {
        "speaker": "b",
        "es": "Sale. Nos vemos el jueves.",
        "en": "Okay. See you Thursday."
      },
      {
        "speaker": "a",
        "es": "Me parece bien el jueves.",
        "en": "Thursday seems fine to me."
      },
      {
        "speaker": "b",
        "es": "Quedo al pendiente del correo.",
        "en": "I'll stay on the email."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale. Quedo al pendiente.",
        "en": "Okay. I'll stay on it."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      }
    ],
    "gist": {
      "prompt": "What are they comparing?",
      "answer": "How to ask a friend and a client",
      "choices": [
        "How to ask a friend and a client",
        "Two apartments",
        "Two restaurants",
        "Two buses"
      ],
      "conceptIds": [
        "register"
      ]
    },
    "detail": {
      "prompt": "When would they move the meeting?",
      "answer": "Thursday",
      "choices": [
        "Thursday",
        "Friday",
        "Monday",
        "Today"
      ],
      "conceptIds": [
        "podriamos-recorrer"
      ]
    },
    "inference": {
      "prompt": "What should be sent?",
      "answer": "An email",
      "choices": [
        "An email",
        "A text",
        "A contract",
        "A deposit"
      ],
      "conceptIds": [
        "mandar-correo"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "A mi amigo le digo: oye, ¿le movemos la junta?",
      "choices": [
        "A mi amigo le digo: oye, ¿le movemos la junta?",
        "A mi amigo le digo: oye, ¿movemos la junta?",
        "Al cliente le digo: oye, ¿le movemos la junta?",
        "A mi amigo le digo: oye, ¿le movemos la reunión?"
      ],
      "conceptIds": [
        "oye-le-movemos"
      ],
      "rule": "Informal register.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Could we push the meeting to Thursday?",
      "choices": [
        "Could we push the meeting to Thursday?",
        "Can we push the meeting to Thursday?",
        "Could we push the meeting to Friday?",
        "Would you push the meeting to Thursday?"
      ],
      "conceptIds": [
        "podriamos-recorrer"
      ],
      "rule": "Podríamos is polite.",
      "line": 1
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "mandar-correo"
      ]
    }
  },
  "40": {
    "setup": "Partners debate a sale.",
    "speakers": {
      "a": {
        "name": "Laura",
        "voice": "coral"
      },
      "b": {
        "name": "Pablo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Concedo que el costo importa.",
        "en": "I grant that cost matters."
      },
      {
        "speaker": "b",
        "es": "Ahora bien, el costo no es el único criterio.",
        "en": "Now, cost is not the only criterion."
      },
      {
        "speaker": "a",
        "es": "En cambio, perder el control sí cambia el negocio.",
        "en": "By contrast, losing control does change the business."
      },
      {
        "speaker": "b",
        "es": "Por lo tanto, no vendería la mayoría.",
        "en": "Therefore, I would not sell the majority."
      },
      {
        "speaker": "a",
        "es": "Aun así, lo decidimos mañana.",
        "en": "Even so, we'll decide it tomorrow."
      },
      {
        "speaker": "b",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "a",
        "es": "Concedo que sí importa.",
        "en": "I grant that it does matter."
      },
      {
        "speaker": "b",
        "es": "Por lo tanto, seguimos así.",
        "en": "Therefore, we continue like this."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale. Por lo tanto, seguimos.",
        "en": "Okay. Therefore, we continue."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      }
    ],
    "gist": {
      "prompt": "What are they debating?",
      "answer": "Whether to sell the majority",
      "choices": [
        "Whether to sell the majority",
        "Whether to rent",
        "Whether to move",
        "Whether to retire"
      ],
      "conceptIds": [
        "vender-mayoria"
      ]
    },
    "detail": {
      "prompt": "What is not the only criterion?",
      "answer": "Cost",
      "choices": [
        "Cost",
        "Control",
        "Time",
        "The majority"
      ],
      "conceptIds": [
        "ahora-bien"
      ]
    },
    "inference": {
      "prompt": "What will they do tomorrow?",
      "answer": "Decide it",
      "choices": [
        "Decide it",
        "Sell it",
        "Leave",
        "Sign"
      ],
      "conceptIds": [
        "decidir"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Por lo tanto, no vendería la mayoría.",
      "choices": [
        "Por lo tanto, no vendería la mayoría.",
        "Por lo tanto, no venderé la mayoría.",
        "Por lo tanto, vendería la mayoría.",
        "Por eso, no vendería la mayoría."
      ],
      "conceptIds": [
        "por-lo-tanto",
        "vender-mayoria"
      ],
      "rule": "Por lo tanto means therefore.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "By contrast, losing control does change the business.",
      "choices": [
        "By contrast, losing control does change the business.",
        "By contrast, losing control doesn't change the business.",
        "Therefore, losing control changes the business.",
        "By contrast, keeping control changes the business."
      ],
      "conceptIds": [
        "en-cambio"
      ],
      "rule": "En cambio means by contrast.",
      "line": 2
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "concedo-que"
      ]
    }
  },
  "41": {
    "setup": "A friend follows up on yesterday.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Luis",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Y luego qué hiciste?",
        "en": "And then what did you do?"
      },
      {
        "speaker": "b",
        "es": "Me fui caminando.",
        "en": "I walked."
      },
      {
        "speaker": "a",
        "es": "¿No te enojaste?",
        "en": "Weren't you angry?"
      },
      {
        "speaker": "b",
        "es": "No. Tenía hambre.",
        "en": "No. I was hungry."
      },
      {
        "speaker": "a",
        "es": "¿Y la junta?",
        "en": "And the meeting?"
      },
      {
        "speaker": "b",
        "es": "La moví al jueves.",
        "en": "I moved it to Thursday."
      },
      {
        "speaker": "a",
        "es": "¿Y luego qué pasó?",
        "en": "And then what happened?"
      },
      {
        "speaker": "b",
        "es": "La moví al jueves.",
        "en": "I moved it to Thursday."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale. ¿Y luego qué hiciste?",
        "en": "Okay. And then what did you do?"
      },
      {
        "speaker": "b",
        "es": "Ándale. La moví al jueves.",
        "en": "Come on. I moved it to Thursday."
      }
    ],
    "gist": {
      "prompt": "What is Sofía doing?",
      "answer": "Following up on yesterday",
      "choices": [
        "Following up on yesterday",
        "Ordering food",
        "Renting a place",
        "Seeing a doctor"
      ],
      "conceptIds": [
        "follow-up-answers"
      ]
    },
    "detail": {
      "prompt": "How did Luis get there?",
      "answer": "Walking",
      "choices": [
        "Walking",
        "By bus",
        "By car",
        "By metro"
      ],
      "conceptIds": [
        "irse-caminando"
      ]
    },
    "inference": {
      "prompt": "When was the meeting moved to?",
      "answer": "Thursday",
      "choices": [
        "Thursday",
        "Friday",
        "Today",
        "Next week"
      ],
      "conceptIds": [
        "mover-reunion"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Y luego qué hiciste?",
      "choices": [
        "¿Y luego qué hiciste?",
        "¿Y luego qué haces?",
        "¿Luego qué hiciste?",
        "¿Y luego qué hiciste tú?"
      ],
      "conceptIds": [
        "follow-up-answers"
      ],
      "rule": "Follow-up question.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "No. I was hungry.",
      "choices": [
        "No. I was hungry.",
        "No. I'm hungry.",
        "Yes. I was hungry.",
        "No. I was angry."
      ],
      "conceptIds": [
        "tener-hambre"
      ],
      "rule": "Tener hambre.",
      "line": 3
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "mover-reunion"
      ]
    }
  },
  "42": {
    "setup": "Partners review a day of decisions.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Jorge",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si hubiera sabido el tráfico, habría salido antes.",
        "en": "If I had known the traffic, I would have left earlier."
      },
      {
        "speaker": "b",
        "es": "Aun así, la junta salió bien.",
        "en": "Even so, the meeting went well."
      },
      {
        "speaker": "a",
        "es": "Le dije al cliente que podíamos recorrerla.",
        "en": "I told the client we could push it."
      },
      {
        "speaker": "b",
        "es": "A mis amigos les dije que estaba cañón.",
        "en": "I told my friends it was rough."
      },
      {
        "speaker": "a",
        "es": "Por lo tanto, no vendo la mayoría.",
        "en": "Therefore, I'm not selling the majority."
      },
      {
        "speaker": "b",
        "es": "Quedo al pendiente.",
        "en": "I'll stay on it."
      },
      {
        "speaker": "a",
        "es": "Aun así, no vendo.",
        "en": "Even so, I won't sell."
      },
      {
        "speaker": "b",
        "es": "Quedo al pendiente del jueves.",
        "en": "I'll stay on Thursday."
      },
      {
        "speaker": "a",
        "es": "Sale.",
        "en": "Okay."
      },
      {
        "speaker": "b",
        "es": "Ándale.",
        "en": "Come on."
      },
      {
        "speaker": "a",
        "es": "Sale. Por lo tanto, no vendo.",
        "en": "Okay. Therefore, I won't sell."
      },
      {
        "speaker": "b",
        "es": "Ándale. Quedo al pendiente.",
        "en": "Come on. I'll stay on it."
      }
    ],
    "gist": {
      "prompt": "What is the decision?",
      "answer": "Not selling the majority",
      "choices": [
        "Not selling the majority",
        "Selling the majority",
        "Moving the meeting",
        "Leaving early"
      ],
      "conceptIds": [
        "vender-mayoria"
      ]
    },
    "detail": {
      "prompt": "What would have happened if she had known the traffic?",
      "answer": "She would have left earlier.",
      "choices": [
        "She would have left earlier.",
        "She would leave earlier.",
        "She left earlier.",
        "She will leave earlier."
      ],
      "conceptIds": [
        "conditional-perfect"
      ]
    },
    "inference": {
      "prompt": "What did she tell her friends?",
      "answer": "That it was rough",
      "choices": [
        "That it was rough",
        "That it was easy",
        "That they could push it",
        "That she was hungry"
      ],
      "conceptIds": [
        "friend-register",
        "canon"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Aun así, la junta salió bien.",
      "choices": [
        "Aun así, la junta salió bien.",
        "Aun así, la junta salió mal.",
        "Aun así, la junta sale bien.",
        "Por lo tanto, la junta salió bien."
      ],
      "conceptIds": [
        "aun-asi",
        "salir"
      ],
      "rule": "Aun así.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Therefore, I'm not selling the majority.",
      "choices": [
        "Therefore, I'm not selling the majority.",
        "Therefore, I'm selling the majority.",
        "Even so, I'm not selling the majority.",
        "Therefore, I wouldn't sell the majority."
      ],
      "conceptIds": [
        "por-lo-tanto",
        "vender-mayoria"
      ],
      "rule": "Por lo tanto.",
      "line": 4
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "quedo-al-pendiente"
      ]
    }
  },
  "43": {
    "setup": "Paula and Andrés meet outside the gym.",
    "speakers": {
      "a": {
        "name": "Paula",
        "voice": "coral"
      },
      "b": {
        "name": "Andrés",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Andrés, te ves más alto con esos tenis.",
        "en": "Andrés, you look taller in those sneakers."
      },
      {
        "speaker": "b",
        "es": "Ojalá. Mi hermana es más alta que yo.",
        "en": "I wish. My sister is taller than me."
      },
      {
        "speaker": "a",
        "es": "Hoy estoy ocupada, pero puedo quedarme un rato.",
        "en": "I’m busy today, but I can stay a bit."
      },
      {
        "speaker": "b",
        "es": "Yo estoy preocupado. Mi jefe está de malas.",
        "en": "I’m worried. My boss is in a bad mood."
      },
      {
        "speaker": "a",
        "es": "No estés triste. No estás loco por pedir el día.",
        "en": "Don’t be sad. You’re not crazy for asking for the day."
      },
      {
        "speaker": "b",
        "es": "El jefe es mayor, y el gimnasio es pequeño.",
        "en": "The boss is older, and the gym is small."
      },
      {
        "speaker": "a",
        "es": "Es un buen día para hablar con él.",
        "en": "It’s a good day to talk to him."
      },
      {
        "speaker": "b",
        "es": "Va. Luego te busco en el primer piso.",
        "en": "Okay. I’ll find you later on the first floor."
      }
    ],
    "gist": {
      "prompt": "What is this conversation mainly about?",
      "answer": "Andrés is worried about work, and Paula stays a bit.",
      "choices": [
        "Andrés is worried about work, and Paula stays a bit.",
        "They are renting a taller apartment.",
        "Paula is quitting the gym.",
        "Andrés is moving to the first floor."
      ],
      "conceptIds": [
        "preocupado",
        "ocupado"
      ]
    },
    "detail": {
      "prompt": "Who is taller than Andrés?",
      "answer": "His sister",
      "choices": [
        "His sister",
        "Paula",
        "His boss",
        "Nobody"
      ],
      "conceptIds": [
        "alto"
      ]
    },
    "inference": {
      "prompt": "Why does Paula tell him he is not crazy?",
      "answer": "He wants to ask for the day.",
      "choices": [
        "He wants to ask for the day.",
        "He wants to quit his job tonight.",
        "He wants to buy the gym.",
        "He forgot his sister’s name."
      ],
      "conceptIds": [
        "loco"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Mi hermana es más alta que yo.",
      "choices": [
        "Mi hermana es más alta que yo.",
        "Mi hermana es más baja que yo.",
        "Mi jefe es más alto que yo.",
        "Paula es más alta que yo."
      ],
      "conceptIds": [
        "alto"
      ],
      "rule": "Alta matches hermana.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "It’s a good day to talk to him.",
      "choices": [
        "It’s a good day to talk to him.",
        "It’s a bad day to talk to him.",
        "The gym is closed today.",
        "He is busy today."
      ],
      "conceptIds": [
        "buen"
      ],
      "rule": "Un buen día.",
      "line": 6
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "preocupado"
      ],
      "rule": "Estar preocupado."
    }
  },
  "44": {
    "setup": "Lucía and Marco compare two apartments.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Marco",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El depa nuevo es pequeño, pero la renta es importante.",
        "en": "The new apartment is small, but the rent matters."
      },
      {
        "speaker": "b",
        "es": "¿Es posible pagar menos?",
        "en": "Is it possible to pay less?"
      },
      {
        "speaker": "a",
        "es": "No es igual al de antes. El otro era raro.",
        "en": "It isn’t the same as the last one. The other one was strange."
      },
      {
        "speaker": "b",
        "es": "Este es normal. Es necesario firmar hoy.",
        "en": "This one is normal. It’s necessary to sign today."
      },
      {
        "speaker": "a",
        "es": "Estoy segura. El barrio es seguro.",
        "en": "I’m sure. The neighborhood is safe."
      },
      {
        "speaker": "b",
        "es": "Ven rápido, antes de que llegue alguien más.",
        "en": "Come quickly, before someone else arrives."
      },
      {
        "speaker": "a",
        "es": "No es imposible. Solo hay que decidir.",
        "en": "It isn’t impossible. We just have to decide."
      },
      {
        "speaker": "b",
        "es": "Es diferente a lo que pensé, pero me gusta.",
        "en": "It’s different from what I thought, but I like it."
      }
    ],
    "gist": {
      "prompt": "What are they deciding?",
      "answer": "Whether to take the new apartment today.",
      "choices": [
        "Whether to take the new apartment today.",
        "Whether to buy a car.",
        "Whether to leave the city.",
        "Whether to paint the old apartment."
      ],
      "conceptIds": [
        "nuevo",
        "necesario"
      ]
    },
    "detail": {
      "prompt": "What does Lucía say about the neighborhood?",
      "answer": "It is safe.",
      "choices": [
        "It is safe.",
        "It is strange.",
        "It is far.",
        "It is closed."
      ],
      "conceptIds": [
        "seguro"
      ]
    },
    "inference": {
      "prompt": "Why does Marco say to come quickly?",
      "answer": "Someone else might take the apartment.",
      "choices": [
        "Someone else might take the apartment.",
        "The metro is about to close.",
        "Lucía is late for work.",
        "The rent already went up."
      ],
      "conceptIds": [
        "rapido"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Es posible pagar menos?",
      "choices": [
        "¿Es posible pagar menos?",
        "¿Es necesario pagar menos?",
        "¿Es imposible pagar menos?",
        "¿Es normal pagar menos?"
      ],
      "conceptIds": [
        "posible"
      ],
      "rule": "Es posible.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I’m sure. The neighborhood is safe.",
      "choices": [
        "I’m sure. The neighborhood is safe.",
        "I’m safe. The neighborhood is sure.",
        "I’m tired. The neighborhood is new.",
        "I’m busy. The neighborhood is small."
      ],
      "conceptIds": [
        "seguro"
      ],
      "rule": "Estoy segura is sure. Es seguro is safe.",
      "line": 4
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "normal",
        "necesario"
      ],
      "rule": "Es necesario firmar hoy."
    }
  },
  "45": {
    "setup": "Elena tells Raúl about Sunday.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Raúl",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Mi familia llega el domingo.",
        "en": "My family arrives on Sunday."
      },
      {
        "speaker": "b",
        "es": "¿Vienen tu padre y tu madre?",
        "en": "Are your father and mother coming?"
      },
      {
        "speaker": "a",
        "es": "Sí. Mi hijo y mi hija se quedan con mi abuela.",
        "en": "Yes. My son and my daughter stay with my grandmother."
      },
      {
        "speaker": "b",
        "es": "¿Y tu esposa?",
        "en": "And your wife?"
      },
      {
        "speaker": "a",
        "es": "Trabaja ese día. Mi hermano recoge a todos.",
        "en": "She works that day. My brother picks everyone up."
      },
      {
        "speaker": "b",
        "es": "En la terminal hay mucha gente.",
        "en": "There are a lot of people at the station."
      },
      {
        "speaker": "a",
        "es": "Por eso salimos temprano.",
        "en": "That’s why we leave early."
      },
      {
        "speaker": "b",
        "es": "Si quieres, una mujer de mi oficina puede ayudar.",
        "en": "If you want, a woman from my office can help."
      }
    ],
    "gist": {
      "prompt": "What is Elena arranging?",
      "answer": "Her family’s arrival on Sunday.",
      "choices": [
        "Her family’s arrival on Sunday.",
        "A new job for her brother.",
        "A school trip for her daughter.",
        "A move to Puebla."
      ],
      "conceptIds": [
        "familia"
      ]
    },
    "detail": {
      "prompt": "Who picks everyone up?",
      "answer": "Elena’s brother",
      "choices": [
        "Elena’s brother",
        "Elena’s wife",
        "Raúl’s mother",
        "A man at the station"
      ],
      "conceptIds": [
        "hermano"
      ]
    },
    "inference": {
      "prompt": "Why do they leave early?",
      "answer": "The station will be crowded.",
      "choices": [
        "The station will be crowded.",
        "The children are sick.",
        "The bus leaves at night.",
        "Elena’s wife asked them to."
      ],
      "conceptIds": [
        "gente"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Mi familia llega el domingo.",
      "choices": [
        "Mi familia llega el domingo.",
        "Mi familia llega el lunes.",
        "Mi hermano llega el domingo.",
        "Mi madre llega el domingo."
      ],
      "conceptIds": [
        "familia"
      ],
      "rule": "Familia.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "There are a lot of people at the station.",
      "choices": [
        "There are a lot of people at the station.",
        "There is one person at the station.",
        "The station is closed.",
        "The family is already home."
      ],
      "conceptIds": [
        "gente"
      ],
      "rule": "Hay mucha gente.",
      "line": 5
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "hijo",
        "hija",
        "abuelo"
      ],
      "rule": "Hijo, hija, abuela."
    }
  },
  "46": {
    "setup": "Sofía arrives late to meet Diego.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Diego",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Hola, buenos días. Perdón por llegar tarde.",
        "en": "Hi, good morning. Sorry for arriving late."
      },
      {
        "speaker": "b",
        "es": "No hay de qué. Siéntate.",
        "en": "Don’t mention it. Sit down."
      },
      {
        "speaker": "a",
        "es": "¿Me pasas la sal, por favor?",
        "en": "Can you pass me the salt, please?"
      },
      {
        "speaker": "b",
        "es": "Claro. Qué genial que viniste.",
        "en": "Sure. How great that you came."
      },
      {
        "speaker": "a",
        "es": "Estoy segura de que el café está bueno.",
        "en": "I’m sure the coffee is good."
      },
      {
        "speaker": "b",
        "es": "Suerte en la junta.",
        "en": "Good luck in the meeting."
      },
      {
        "speaker": "a",
        "es": "Gracias. Luego te marco.",
        "en": "Thanks. I’ll call you later."
      },
      {
        "speaker": "b",
        "es": "Adiós, nos vemos.",
        "en": "Bye, see you."
      }
    ],
    "gist": {
      "prompt": "What happens first?",
      "answer": "Sofía arrives late and apologizes.",
      "choices": [
        "Sofía arrives late and apologizes.",
        "Diego cancels the meeting.",
        "They argue about the bill.",
        "Sofía leaves without ordering."
      ],
      "conceptIds": [
        "hola",
        "perdon"
      ]
    },
    "detail": {
      "prompt": "What does Sofía ask Diego to pass?",
      "answer": "The salt",
      "choices": [
        "The salt",
        "The coffee",
        "The phone",
        "The bill"
      ],
      "conceptIds": [
        "por-favor"
      ]
    },
    "inference": {
      "prompt": "Why does Diego wish her luck?",
      "answer": "She has a meeting.",
      "choices": [
        "She has a meeting.",
        "She is taking a test at school.",
        "She is moving apartments.",
        "She lost her keys."
      ],
      "conceptIds": [
        "suerte"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Me pasas la sal, por favor?",
      "choices": [
        "¿Me pasas la sal, por favor?",
        "¿Me pasas el café, por favor?",
        "¿Me pasas la cuenta, por favor?",
        "¿Me ayudas, por favor?"
      ],
      "conceptIds": [
        "por-favor"
      ],
      "rule": "Por favor.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Good luck in the meeting.",
      "choices": [
        "Good luck in the meeting.",
        "See you at the meeting.",
        "The meeting was canceled.",
        "I’m late for the meeting."
      ],
      "conceptIds": [
        "suerte"
      ],
      "rule": "Suerte.",
      "line": 5
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "adios"
      ],
      "rule": "Adiós, nos vemos."
    }
  },
  "47": {
    "setup": "Carmen cannot find her keys, and Iván helps.",
    "speakers": {
      "a": {
        "name": "Carmen",
        "voice": "coral"
      },
      "b": {
        "name": "Iván",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Dime qué pasó. Te oyes nerviosa.",
        "en": "Tell me what happened. You sound nervous."
      },
      {
        "speaker": "b",
        "es": "Mira, no encuentro las llaves.",
        "en": "Look, I can’t find the keys."
      },
      {
        "speaker": "a",
        "es": "Escucha: las dejaste en la mesa.",
        "en": "Listen: you left them on the table."
      },
      {
        "speaker": "b",
        "es": "No están. Entra y busca en la cocina.",
        "en": "They’re not there. Go in and look in the kitchen."
      },
      {
        "speaker": "a",
        "es": "Va. Yo pongo el agua.",
        "en": "Okay. I’ll put the water on."
      },
      {
        "speaker": "b",
        "es": "Si no aparecen, te ayudo a comprar otras.",
        "en": "If they don’t turn up, I’ll help you buy others."
      },
      {
        "speaker": "a",
        "es": "Gracias. Luego comemos.",
        "en": "Thanks. Then we eat."
      },
      {
        "speaker": "b",
        "es": "Aquí están. Estaban en la puerta.",
        "en": "Here they are. They were in the door."
      }
    ],
    "gist": {
      "prompt": "What is the problem?",
      "answer": "Carmen cannot find her keys.",
      "choices": [
        "Carmen cannot find her keys.",
        "Iván burned the food.",
        "The kitchen door is locked from outside.",
        "They cannot buy coffee."
      ],
      "conceptIds": [
        "encontrar"
      ]
    },
    "detail": {
      "prompt": "Where does Carmen ask Iván to look?",
      "answer": "In the kitchen",
      "choices": [
        "In the kitchen",
        "In the car",
        "At the store",
        "On the bed"
      ],
      "conceptIds": [
        "buscar",
        "entrar"
      ]
    },
    "inference": {
      "prompt": "Where were the keys?",
      "answer": "In the door",
      "choices": [
        "In the door",
        "On the table",
        "In the kitchen",
        "At the store"
      ],
      "conceptIds": [
        "encontrar"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Mira, no encuentro las llaves.",
      "choices": [
        "Mira, no encuentro las llaves.",
        "Mira, no compro las llaves.",
        "Escucha, no encuentro las llaves.",
        "Dime, no busco las llaves."
      ],
      "conceptIds": [
        "mirar",
        "encontrar"
      ],
      "rule": "No encuentro.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "If they don’t turn up, I’ll help you buy others.",
      "choices": [
        "If they don’t turn up, I’ll help you buy others.",
        "If they don’t turn up, I’ll eat first.",
        "If they turn up, I’ll put the water on.",
        "If they don’t turn up, I’ll look on the table."
      ],
      "conceptIds": [
        "ayudar",
        "comprar"
      ],
      "rule": "Te ayudo a comprar.",
      "line": 5
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "entrar",
        "buscar"
      ],
      "rule": "Entra y busca en la cocina."
    }
  },
  "48": {
    "setup": "Mónica is leaving the apartment, and Pablo is still inside.",
    "speakers": {
      "a": {
        "name": "Mónica",
        "voice": "coral"
      },
      "b": {
        "name": "Pablo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Dejé la ropa en la cama y el libro en el baño.",
        "en": "I left the clothes on the bed and the book in the bathroom."
      },
      {
        "speaker": "b",
        "es": "La comida está en la mesa.",
        "en": "The food is on the table."
      },
      {
        "speaker": "a",
        "es": "¿Me pasas el teléfono?",
        "en": "Can you pass me the phone?"
      },
      {
        "speaker": "b",
        "es": "Aquí está. ¿Vas a la tienda?",
        "en": "Here it is. Are you going to the store?"
      },
      {
        "speaker": "a",
        "es": "Sí, y luego a la escuela por mi hija.",
        "en": "Yes, and then to the school for my daughter."
      },
      {
        "speaker": "b",
        "es": "El carro está afuera. En México casi todos dicen carro.",
        "en": "The car is outside. In Mexico almost everyone says carro."
      },
      {
        "speaker": "a",
        "es": "Coche también se entiende.",
        "en": "Coche is also understood."
      },
      {
        "speaker": "b",
        "es": "Cierra la puerta al salir.",
        "en": "Close the door when you leave."
      }
    ],
    "gist": {
      "prompt": "What is Mónica about to do?",
      "answer": "Go to the store and then the school.",
      "choices": [
        "Go to the store and then the school.",
        "Cook dinner and stay home.",
        "Look for a book at the library.",
        "Return the car."
      ],
      "conceptIds": [
        "tienda",
        "escuela"
      ]
    },
    "detail": {
      "prompt": "Where is the food?",
      "answer": "On the table",
      "choices": [
        "On the table",
        "On the bed",
        "In the bathroom",
        "In the car"
      ],
      "conceptIds": [
        "comida"
      ]
    },
    "inference": {
      "prompt": "Why does Pablo mention carro?",
      "answer": "That is the usual word in Mexico.",
      "choices": [
        "That is the usual word in Mexico.",
        "The car is broken.",
        "Mónica asked him to sell it.",
        "Coche is the only word people use."
      ],
      "conceptIds": [
        "carro",
        "coche"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Me pasas el teléfono?",
      "choices": [
        "¿Me pasas el teléfono?",
        "¿Me pasas el libro?",
        "¿Me pasas la ropa?",
        "¿Me pasas la comida?"
      ],
      "conceptIds": [
        "telefono"
      ],
      "rule": "El teléfono.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Close the door when you leave.",
      "choices": [
        "Close the door when you leave.",
        "Open the door when you arrive.",
        "Lock the car when you leave.",
        "Close the store when you leave."
      ],
      "conceptIds": [
        "puerta"
      ],
      "rule": "La puerta.",
      "line": 7
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "ropa",
        "cama",
        "libro",
        "bano"
      ],
      "rule": "Ropa, cama, libro, baño."
    }
  },
  "49": {
    "setup": "Two friends wait for coffee near a shop that closes soon.",
    "speakers": {
      "a": {
        "name": "Nora",
        "voice": "coral"
      },
      "b": {
        "name": "Hugo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El café está demasiado caliente.",
        "en": "The coffee is too hot."
      },
      {
        "speaker": "b",
        "es": "Espera un minuto. Yo siempre pido el de olla.",
        "en": "Wait a minute. I always order the pot coffee."
      },
      {
        "speaker": "a",
        "es": "Todavía no llega el mío.",
        "en": "Mine still hasn’t arrived."
      },
      {
        "speaker": "b",
        "es": "Tampoco quiero el de la esquina: está bastante lejos.",
        "en": "I don’t want the one on the corner either: it’s pretty far."
      },
      {
        "speaker": "a",
        "es": "Además, la tienda cierra pronto.",
        "en": "Besides, the store closes soon."
      },
      {
        "speaker": "b",
        "es": "El baño está arriba, a la derecha.",
        "en": "The bathroom is upstairs, on the right."
      },
      {
        "speaker": "a",
        "es": "¿Y la caja?",
        "en": "And the register?"
      },
      {
        "speaker": "b",
        "es": "Adentro, no afuera.",
        "en": "Inside, not outside."
      }
    ],
    "gist": {
      "prompt": "What are they doing?",
      "answer": "Waiting for coffee and asking where things are.",
      "choices": [
        "Waiting for coffee and asking where things are.",
        "Buying a car.",
        "Looking for a school.",
        "Leaving the city."
      ],
      "conceptIds": [
        "demasiado",
        "todavia"
      ]
    },
    "detail": {
      "prompt": "Where is the bathroom?",
      "answer": "Upstairs, on the right",
      "choices": [
        "Upstairs, on the right",
        "Downstairs, on the left",
        "Outside, by the corner",
        "Inside the car"
      ],
      "conceptIds": [
        "arriba",
        "derecha"
      ]
    },
    "inference": {
      "prompt": "Why don’t they go to the corner place?",
      "answer": "It is pretty far, and the store closes soon.",
      "choices": [
        "It is pretty far, and the store closes soon.",
        "The coffee there is free.",
        "Hugo works there.",
        "The bathroom is closed."
      ],
      "conceptIds": [
        "bastante",
        "pronto",
        "tampoco"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "El café está demasiado caliente.",
      "choices": [
        "El café está demasiado caliente.",
        "El café está muy frío.",
        "El café está bastante lejos.",
        "El café todavía no llega."
      ],
      "conceptIds": [
        "demasiado"
      ],
      "rule": "Demasiado caliente.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Besides, the store closes soon.",
      "choices": [
        "Besides, the store closes soon.",
        "Besides, the store opens soon.",
        "The store is pretty far.",
        "The store is upstairs."
      ],
      "conceptIds": [
        "ademas",
        "pronto"
      ],
      "rule": "Además and pronto.",
      "line": 4
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "adentro",
        "afuera"
      ],
      "rule": "Adentro, no afuera."
    }
  },
  "50": {
    "setup": "Ana and Beto talk about a café they went back to.",
    "speakers": {
      "a": {
        "name": "Ana",
        "voice": "coral"
      },
      "b": {
        "name": "Beto",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "La última vez el café estaba malo.",
        "en": "Last time the coffee was bad."
      },
      {
        "speaker": "b",
        "es": "Hoy pedí el segundo, y está correcto.",
        "en": "Today I ordered the second one, and it’s correct."
      },
      {
        "speaker": "a",
        "es": "El vaso es bonito.",
        "en": "The glass is pretty."
      },
      {
        "speaker": "b",
        "es": "La próxima semana vuelvo.",
        "en": "Next week I’ll come back."
      },
      {
        "speaker": "a",
        "es": "El trato fue perfecto, y el lugar está tranquilo.",
        "en": "The service was perfect, and the place is calm."
      },
      {
        "speaker": "b",
        "es": "Mi abuela dice que la taza es hermosa.",
        "en": "My grandmother says the cup is beautiful."
      },
      {
        "speaker": "a",
        "es": "Vinimos juntos.",
        "en": "We came together."
      },
      {
        "speaker": "b",
        "es": "Tranquilo. Nos vemos la próxima semana.",
        "en": "Don’t worry. See you next week."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "A café visit that went better than last time.",
      "choices": [
        "A café visit that went better than last time.",
        "A closed store.",
        "A family trip to Puebla.",
        "A lost phone."
      ],
      "conceptIds": [
        "ultimo",
        "malo"
      ]
    },
    "detail": {
      "prompt": "When will Beto come back?",
      "answer": "Next week",
      "choices": [
        "Next week",
        "Tomorrow morning",
        "Last week",
        "In a minute"
      ],
      "conceptIds": [
        "proximo"
      ]
    },
    "inference": {
      "prompt": "Why does Ana say the place is calm?",
      "answer": "The visit went well this time.",
      "choices": [
        "The visit went well this time.",
        "The café is closed.",
        "The coffee is still bad.",
        "They arrived separately."
      ],
      "conceptIds": [
        "tranquilo",
        "perfecto"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "La última vez el café estaba malo.",
      "choices": [
        "La última vez el café estaba malo.",
        "La próxima vez el café estaba malo.",
        "La última vez el café estaba bueno.",
        "La última semana el café estaba malo."
      ],
      "conceptIds": [
        "ultimo",
        "malo"
      ],
      "rule": "Última and malo.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "We came together.",
      "choices": [
        "We came together.",
        "We came separately.",
        "We came late.",
        "We came yesterday."
      ],
      "conceptIds": [
        "junto"
      ],
      "rule": "Juntos.",
      "line": 6
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "proximo"
      ],
      "rule": "La próxima semana."
    }
  },
  "51": {
    "setup": "Diana and Omar are outside a clothing store.",
    "speakers": {
      "a": {
        "name": "Diana",
        "voice": "coral"
      },
      "b": {
        "name": "Omar",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Quiero la camisa negra, no la blanca.",
        "en": "I want the black shirt, not the white one."
      },
      {
        "speaker": "b",
        "es": "La roja es más larga.",
        "en": "The red one is longer."
      },
      {
        "speaker": "a",
        "es": "Luego quiero un café especial.",
        "en": "Then I want a special coffee."
      },
      {
        "speaker": "b",
        "es": "El libro de la vitrina está interesante.",
        "en": "The book in the window looks interesting."
      },
      {
        "speaker": "a",
        "es": "La tienda está abierta. A las ocho está cerrada.",
        "en": "The store is open. At eight it’s closed."
      },
      {
        "speaker": "b",
        "es": "Hoy el café de enfrente está peor.",
        "en": "Today the coffee across the street is worse."
      },
      {
        "speaker": "a",
        "es": "Y el pan está duro.",
        "en": "And the bread is hard."
      },
      {
        "speaker": "b",
        "es": "Qué día tan lindo para caminar.",
        "en": "What a lovely day to walk."
      }
    ],
    "gist": {
      "prompt": "What is Diana doing?",
      "answer": "Choosing a shirt and planning coffee.",
      "choices": [
        "Choosing a shirt and planning coffee.",
        "Closing the store.",
        "Looking for her brother.",
        "Returning a red car."
      ],
      "conceptIds": [
        "negro",
        "especial"
      ]
    },
    "detail": {
      "prompt": "When does the store close?",
      "answer": "At eight",
      "choices": [
        "At eight",
        "At noon",
        "Next week",
        "It is already closed"
      ],
      "conceptIds": [
        "cerrado"
      ]
    },
    "inference": {
      "prompt": "Why might they skip the coffee across the street?",
      "answer": "Today it is worse.",
      "choices": [
        "Today it is worse.",
        "It is a special coffee.",
        "The store is open.",
        "The shirt is black."
      ],
      "conceptIds": [
        "peor"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Quiero la camisa negra, no la blanca.",
      "choices": [
        "Quiero la camisa negra, no la blanca.",
        "Quiero la camisa blanca, no la negra.",
        "Quiero la camisa roja, no la negra.",
        "Quiero el carro negro."
      ],
      "conceptIds": [
        "negro",
        "blanco"
      ],
      "rule": "Negra and blanca.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "The store is open. At eight it’s closed.",
      "choices": [
        "The store is open. At eight it’s closed.",
        "The store is closed. At eight it’s open.",
        "The store is far. At eight it opens.",
        "The door is hard. At eight it opens."
      ],
      "conceptIds": [
        "abierto",
        "cerrado"
      ],
      "rule": "Abierta and cerrada.",
      "line": 4
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "rojo",
        "largo"
      ],
      "rule": "La roja es más larga."
    }
  },
  "52": {
    "setup": "Ana and Luis leave a movie and look for the next street.",
    "speakers": {
      "a": {
        "name": "Ana",
        "voice": "coral"
      },
      "b": {
        "name": "Luis",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "La película es divertida. Tu hermano es gracioso.",
        "en": "The movie is fun. Your brother is funny."
      },
      {
        "speaker": "b",
        "es": "La señora de la taquilla fue muy amable.",
        "en": "The woman at the ticket window was very kind."
      },
      {
        "speaker": "a",
        "es": "Tuve un día terrible. El tráfico está horrible.",
        "en": "I had a terrible day. The traffic is horrible."
      },
      {
        "speaker": "b",
        "es": "Aun así, la tarde está agradable.",
        "en": "Even so, the afternoon is pleasant."
      },
      {
        "speaker": "a",
        "es": "El servicio del cine fue excelente.",
        "en": "The service at the cinema was excellent."
      },
      {
        "speaker": "b",
        "es": "La siguiente calle es Reforma. ¿Ya estás preparada?",
        "en": "The next street is Reforma. Are you ready?"
      },
      {
        "speaker": "a",
        "es": "Sí. Qué lugar tan precioso.",
        "en": "Yes. What a lovely place."
      },
      {
        "speaker": "b",
        "es": "No seas tonta, el café está a dos cuadras.",
        "en": "Don’t be silly, the café is two blocks away."
      }
    ],
    "gist": {
      "prompt": "What are they doing?",
      "answer": "Leaving a movie and talking about the day.",
      "choices": [
        "Leaving a movie and talking about the day.",
        "Buying a car.",
        "Closing a store.",
        "Looking for a lost phone."
      ],
      "conceptIds": [
        "divertido"
      ]
    },
    "detail": {
      "prompt": "Which street is next?",
      "answer": "Reforma",
      "choices": [
        "Reforma",
        "Juárez",
        "Insurgentes",
        "The cinema"
      ],
      "conceptIds": [
        "siguiente"
      ]
    },
    "inference": {
      "prompt": "Why does Luis say the afternoon is pleasant?",
      "answer": "Ana had a hard day, and he is softening it.",
      "choices": [
        "Ana had a hard day, and he is softening it.",
        "The movie was cancelled.",
        "The street is closed.",
        "They are lost."
      ],
      "conceptIds": [
        "agradable",
        "terrible"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "La película es divertida. Tu hermano es gracioso.",
      "choices": [
        "La película es divertida. Tu hermano es gracioso.",
        "La película es horrible. Tu hermano es amable.",
        "La película es simple. Tu hermano es tonto.",
        "La película es excelente. Tu hermano es inteligente."
      ],
      "conceptIds": [
        "divertido",
        "gracioso"
      ],
      "rule": "Divertida and gracioso.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "The next street is Reforma. Are you ready?",
      "choices": [
        "The next street is Reforma. Are you ready?",
        "The last street is Reforma. Are you lost?",
        "The next street is closed.",
        "The street is dangerous."
      ],
      "conceptIds": [
        "siguiente",
        "preparado"
      ],
      "rule": "Siguiente and preparada.",
      "line": 5
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "terrible",
        "horrible"
      ],
      "rule": "Terrible and horrible."
    }
  },
  "53": {
    "setup": "Ana writes to a friend after getting lost on the way over.",
    "speakers": {
      "a": {
        "name": "Ana",
        "voice": "coral"
      },
      "b": {
        "name": "Diego",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Estoy perdida. Creo que estás equivocado.",
        "en": "I’m lost. I think you’re wrong."
      },
      {
        "speaker": "b",
        "es": "Esa calle es peligrosa de noche. Ven por la otra.",
        "en": "That street is dangerous at night. Come the other way."
      },
      {
        "speaker": "a",
        "es": "Tengo mi propio carro, pero el documento todavía no es oficial.",
        "en": "I have my own car, but the document isn’t official yet."
      },
      {
        "speaker": "b",
        "es": "Ella es capaz de ayudarte. No es un error humano.",
        "en": "She is able to help you. It isn’t a human error."
      },
      {
        "speaker": "a",
        "es": "Estoy orgullosa de haber llegado.",
        "en": "I’m proud I made it."
      },
      {
        "speaker": "b",
        "es": "Querida Ana, gracias por esperar.",
        "en": "Dear Ana, thanks for waiting."
      },
      {
        "speaker": "a",
        "es": "Estoy muerta de cansancio.",
        "en": "I’m dead tired."
      },
      {
        "speaker": "b",
        "es": "Nos vemos en un lugar público, no aquí.",
        "en": "We’ll meet in a public place, not here."
      }
    ],
    "gist": {
      "prompt": "What happened to Ana?",
      "answer": "She got lost on the way.",
      "choices": [
        "She got lost on the way.",
        "She sold her car.",
        "She closed the office.",
        "She missed the movie."
      ],
      "conceptIds": [
        "perdido"
      ]
    },
    "detail": {
      "prompt": "Why should she avoid that street?",
      "answer": "It is dangerous at night.",
      "choices": [
        "It is dangerous at night.",
        "It is a public place.",
        "It is official.",
        "It is closed."
      ],
      "conceptIds": [
        "peligroso"
      ]
    },
    "inference": {
      "prompt": "Why isn’t she driving with that document?",
      "answer": "It isn’t official yet.",
      "choices": [
        "It isn’t official yet.",
        "The car is fake.",
        "She is proud of the car.",
        "The street is pleasant."
      ],
      "conceptIds": [
        "oficial",
        "propio"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Estoy perdida. Creo que estás equivocado.",
      "choices": [
        "Estoy perdida. Creo que estás equivocado.",
        "Estoy ocupada. Creo que estás listo.",
        "Estoy cansada. Creo que estás seguro.",
        "Estoy preparada. Creo que estás amable."
      ],
      "conceptIds": [
        "perdido",
        "equivocado"
      ],
      "rule": "Perdida and equivocado.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I’m dead tired.",
      "choices": [
        "I’m dead tired.",
        "I’m lost.",
        "I’m proud.",
        "I’m ready."
      ],
      "conceptIds": [
        "muerto"
      ],
      "rule": "Muerta de cansancio.",
      "line": 6
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "propio",
        "oficial"
      ],
      "rule": "Propio and oficial."
    }
  },
  "54": {
    "setup": "Two neighbors meet in the lobby of their building.",
    "speakers": {
      "a": {
        "name": "Marisol",
        "voice": "coral"
      },
      "b": {
        "name": "Héctor",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Con permiso, ¿me deja pasar? El elevador ya viene.",
        "en": "Excuse me, can I get by? The elevator is coming."
      },
      {
        "speaker": "b",
        "es": "Adelante. Cuidado con la puerta.",
        "en": "Go ahead. Careful with the door."
      },
      {
        "speaker": "a",
        "es": "Perdón, te pisé. Fue sin querer.",
        "en": "Sorry, I stepped on your foot. It was an accident."
      },
      {
        "speaker": "b",
        "es": "No pasa nada.",
        "en": "It’s fine."
      },
      {
        "speaker": "a",
        "es": "¿Le detengo la puerta? Trae las bolsas.",
        "en": "Do you want me to hold the door? You’ve got the bags."
      },
      {
        "speaker": "b",
        "es": "Sí, gracias. Pase usted primero.",
        "en": "Yes, thanks. After you."
      },
      {
        "speaker": "a",
        "es": "Disculpe, lo siento, llegué tarde a la junta de vecinos.",
        "en": "Excuse me, I’m sorry, I was late to the neighbors’ meeting."
      },
      {
        "speaker": "b",
        "es": "No se preocupe. Todavía no empezamos.",
        "en": "Don’t worry. We haven’t started yet."
      }
    ],
    "gist": {
      "prompt": "Where are they?",
      "answer": "In the lobby of their building.",
      "choices": [
        "In the lobby of their building.",
        "At a restaurant.",
        "On a bus to Puebla.",
        "At the supermarket."
      ],
      "conceptIds": [
        "con-permiso"
      ]
    },
    "detail": {
      "prompt": "What does Marisol offer to hold?",
      "answer": "The door",
      "choices": [
        "The door",
        "The elevator",
        "A bag",
        "The phone"
      ],
      "conceptIds": [
        "detener-puerta",
        "puerta"
      ]
    },
    "inference": {
      "prompt": "Why does Marisol say lo siento?",
      "answer": "She was late to the neighbors’ meeting.",
      "choices": [
        "She was late to the neighbors’ meeting.",
        "She broke the elevator.",
        "She lost the bags.",
        "She closed the store."
      ],
      "conceptIds": [
        "lo-siento"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Con permiso, ¿me deja pasar? El elevador ya viene.",
      "choices": [
        "Con permiso, ¿me deja pasar? El elevador ya viene.",
        "Lo siento, ¿me deja pasar? El elevador ya viene.",
        "Con permiso, ¿le detengo la puerta?",
        "Perdón, el elevador ya se fue."
      ],
      "conceptIds": [
        "con-permiso",
        "me-deja-pasar"
      ],
      "rule": "Con permiso asks to pass.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Do you want me to hold the door? You’ve got the bags.",
      "choices": [
        "Do you want me to hold the door? You’ve got the bags.",
        "Can I get by? You’ve got the bags.",
        "I’m sorry I dropped the bags.",
        "Don’t worry, the door is closed."
      ],
      "conceptIds": [
        "detener-puerta"
      ],
      "rule": "¿Le detengo la puerta?",
      "line": 4
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "perdon",
        "fue-sin-querer"
      ],
      "rule": "Perdón, fue sin querer."
    }
  },
  "55": {
    "setup": "A short check-in before a family visit.",
    "speakers": {
      "a": {
        "name": "Lila",
        "voice": "coral"
      },
      "b": {
        "name": "Tomás",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Hola. Mi hermano está ocupado, así que yo busco el carro.",
        "en": "Hi. My brother is busy, so I’m looking for the car."
      },
      {
        "speaker": "b",
        "es": "El depa nuevo es pequeño, pero el barrio es seguro.",
        "en": "The new apartment is small, but the neighborhood is safe."
      },
      {
        "speaker": "a",
        "es": "Mi familia llega pronto.",
        "en": "My family arrives soon."
      },
      {
        "speaker": "b",
        "es": "¿Me ayudas, por favor?",
        "en": "Can you help me, please?"
      },
      {
        "speaker": "a",
        "es": "Claro. La comida está adentro.",
        "en": "Sure. The food is inside."
      },
      {
        "speaker": "b",
        "es": "Estoy seguro. No encuentro el teléfono.",
        "en": "I’m sure. I can’t find the phone."
      },
      {
        "speaker": "a",
        "es": "Está en la mesa. Es importante llegar pronto.",
        "en": "It’s on the table. It’s important to arrive soon."
      },
      {
        "speaker": "b",
        "es": "Suerte. Adiós.",
        "en": "Good luck. Bye."
      }
    ],
    "gist": {
      "prompt": "What is Lila doing?",
      "answer": "Looking for the car because her brother is busy.",
      "choices": [
        "Looking for the car because her brother is busy.",
        "Signing a new lease.",
        "Closing the store.",
        "Waiting at school."
      ],
      "conceptIds": [
        "buscar",
        "carro",
        "ocupado"
      ]
    },
    "detail": {
      "prompt": "Where is the food?",
      "answer": "Inside",
      "choices": [
        "Inside",
        "In the car",
        "At the store",
        "Upstairs"
      ],
      "conceptIds": [
        "comida",
        "adentro"
      ]
    },
    "inference": {
      "prompt": "Why does Lila say it is important to arrive soon?",
      "answer": "Her family is arriving soon.",
      "choices": [
        "Her family is arriving soon.",
        "The neighborhood is unsafe.",
        "The store already closed.",
        "Tomás is moving out tonight."
      ],
      "conceptIds": [
        "familia",
        "pronto",
        "importante"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Me ayudas, por favor?",
      "choices": [
        "¿Me ayudas, por favor?",
        "¿Me pasas el teléfono?",
        "¿Me buscas el carro?",
        "¿Me dices la hora?"
      ],
      "conceptIds": [
        "ayudar",
        "por-favor"
      ],
      "rule": "Por favor.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I’m sure. I can’t find the phone.",
      "choices": [
        "I’m sure. I can’t find the phone.",
        "I’m safe. I can’t find the car.",
        "I’m busy. I can’t find the food.",
        "I’m worried. I can’t find the keys."
      ],
      "conceptIds": [
        "seguro",
        "encontrar",
        "telefono"
      ],
      "rule": "Estoy seguro is sure.",
      "line": 5
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "familia",
        "pronto"
      ],
      "rule": "Mi familia llega pronto."
    }
  },
  "56": {
    "setup": "Two coworkers leave a late meeting and compare notes.",
    "speakers": {
      "a": {
        "name": "Renata",
        "voice": "coral"
      },
      "b": {
        "name": "Omar",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Desde ya, gracias por quedarte. ¿Qué tal la junta?",
        "en": "Thanks in advance for staying. How was the meeting?"
      },
      {
        "speaker": "b",
        "es": "Larga. Yo pienso lo mismo: al menos ya terminó.",
        "en": "Long. I think the same: at least it’s over."
      },
      {
        "speaker": "a",
        "es": "Tal vez el jefe mande el resumen mañana.",
        "en": "Maybe the boss will send the summary tomorrow."
      },
      {
        "speaker": "b",
        "es": "Llámame ya mismo si cambia la hora.",
        "en": "Call me right now if the time changes."
      },
      {
        "speaker": "a",
        "es": "No voy a preguntar una y otra vez.",
        "en": "I’m not going to ask again and again."
      },
      {
        "speaker": "b",
        "es": "Yo no salgo a menos que me avisen.",
        "en": "I’m not leaving unless they let me know."
      },
      {
        "speaker": "a",
        "es": "Claro, desde ya. Nos vemos.",
        "en": "Sure, of course. See you."
      },
      {
        "speaker": "b",
        "es": "Al menos sabemos dónde está el archivo.",
        "en": "At least we know where the file is."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "A late meeting and what happens next.",
      "choices": [
        "A late meeting and what happens next.",
        "A trip to the beach.",
        "A doctor’s appointment.",
        "Buying a car."
      ],
      "conceptIds": [
        "desde-ya",
        "que-tal"
      ]
    },
    "detail": {
      "prompt": "What does Omar want if the time changes?",
      "answer": "A call right now",
      "choices": [
        "A call right now",
        "A new job",
        "The meeting notes next week",
        "Coffee"
      ],
      "conceptIds": [
        "ya-mismo"
      ]
    },
    "inference": {
      "prompt": "Why does Renata thank Omar at the start?",
      "answer": "He stayed for the meeting.",
      "choices": [
        "He stayed for the meeting.",
        "He fixed her car.",
        "He paid the bill.",
        "He found her keys."
      ],
      "conceptIds": [
        "desde-ya"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Desde ya, gracias por quedarte. ¿Qué tal la junta?",
      "choices": [
        "Desde ya, gracias por quedarte. ¿Qué tal la junta?",
        "Larga. Yo pienso lo mismo: al menos ya terminó.",
        "Tal vez el jefe mande el resumen mañana.",
        "Llámame ya mismo si cambia la hora."
      ],
      "conceptIds": [
        "desde-ya",
        "que-tal"
      ],
      "rule": "Desde ya, gracias por quedarte. ¿Qué tal la junta?",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Call me right now if the time changes.",
      "choices": [
        "Call me right now if the time changes.",
        "I’m not going to ask again and again.",
        "I’m not leaving unless they let me know.",
        "Sure, of course. See you."
      ],
      "conceptIds": [
        "ya-mismo"
      ],
      "rule": "Llámame ya mismo si cambia la hora.",
      "line": 3
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "desde-ya"
      ],
      "rule": "No voy a preguntar una y otra vez."
    }
  },
  "57": {
    "setup": "Two neighbors talk about a building meeting that keeps running late.",
    "speakers": {
      "a": {
        "name": "Paola",
        "voice": "coral"
      },
      "b": {
        "name": "Iván",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Cada vez más gente llega tarde a la junta.",
        "en": "More and more people arrive late to the meeting."
      },
      {
        "speaker": "b",
        "es": "Por tal razón cambiamos la hora.",
        "en": "For that reason we changed the time."
      },
      {
        "speaker": "a",
        "es": "Vamos a empezar al mismo tiempo, no todo a la vez.",
        "en": "We’re going to start at the same time, not everything at once."
      },
      {
        "speaker": "b",
        "es": "Luis lo va a hacer él mismo.",
        "en": "Luis is going to do it himself."
      },
      {
        "speaker": "a",
        "es": "Está muy seguro de sí mismo.",
        "en": "He’s very sure of himself."
      },
      {
        "speaker": "b",
        "es": "Y, como tal, casi nunca pide ayuda.",
        "en": "And, as such, he almost never asks for help."
      },
      {
        "speaker": "a",
        "es": "Por alguna razón hoy hay menos gente.",
        "en": "For some reason there are fewer people today."
      },
      {
        "speaker": "b",
        "es": "Cada vez menos vecinos vienen.",
        "en": "Fewer and fewer neighbors come."
      }
    ],
    "gist": {
      "prompt": "What problem do they mention first?",
      "answer": "More and more people arrive late.",
      "choices": [
        "More and more people arrive late.",
        "The elevator is broken.",
        "There is no water.",
        "The store is closed."
      ],
      "conceptIds": [
        "cada-vez-mas"
      ]
    },
    "detail": {
      "prompt": "Who is going to do it himself?",
      "answer": "Luis",
      "choices": [
        "Luis",
        "Paola",
        "The doorman",
        "Iván’s sister"
      ],
      "conceptIds": [
        "el-mismo"
      ]
    },
    "inference": {
      "prompt": "Why does Iván say Luis almost never asks for help?",
      "answer": "Luis is very sure of himself.",
      "choices": [
        "Luis is very sure of himself.",
        "Luis is sick.",
        "Luis lost his keys.",
        "Luis already left."
      ],
      "conceptIds": [
        "seguro-de-si-mismo",
        "como-tal"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Por tal razón cambiamos la hora.",
      "choices": [
        "Por tal razón cambiamos la hora.",
        "Vamos a empezar al mismo tiempo, no todo a la vez.",
        "Luis lo va a hacer él mismo.",
        "Está muy seguro de sí mismo."
      ],
      "conceptIds": [
        "cada-vez-mas"
      ],
      "rule": "Por tal razón cambiamos la hora.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "He’s very sure of himself.",
      "choices": [
        "He’s very sure of himself.",
        "And, as such, he almost never asks for help.",
        "For some reason there are fewer people today.",
        "Fewer and fewer neighbors come."
      ],
      "conceptIds": [
        "el-mismo"
      ],
      "rule": "Está muy seguro de sí mismo.",
      "line": 4
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "cada-vez-mas"
      ],
      "rule": "Cada vez más gente llega tarde a la junta."
    }
  },
  "58": {
    "setup": "Two friends look for a lost folder before leaving the office.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Mateo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Tienes razón: no estamos de acuerdo.",
        "en": "You’re right: we don’t agree."
      },
      {
        "speaker": "b",
        "es": "Todo el mundo lo buscó por todas partes.",
        "en": "Everyone looked for it everywhere."
      },
      {
        "speaker": "a",
        "es": "A veces pasa. Es momento de irnos.",
        "en": "Sometimes that happens. It’s time to go."
      },
      {
        "speaker": "b",
        "es": "Lo más difícil para mí es esperar.",
        "en": "The hardest thing for me is waiting."
      },
      {
        "speaker": "a",
        "es": "O sea, ya lo buscamos desde la mañana hasta la noche.",
        "en": "I mean, we already looked from morning to night."
      },
      {
        "speaker": "b",
        "es": "Está claro que no está aquí.",
        "en": "It’s clear that it isn’t here."
      },
      {
        "speaker": "a",
        "es": "Después entendí que había estado mal.",
        "en": "Later I understood that it had been wrong."
      },
      {
        "speaker": "b",
        "es": "De acuerdo. Mañana seguimos.",
        "en": "Agreed. We’ll continue tomorrow."
      }
    ],
    "gist": {
      "prompt": "What are they doing?",
      "answer": "Looking for a lost folder and deciding to leave.",
      "choices": [
        "Looking for a lost folder and deciding to leave.",
        "Ordering dinner.",
        "Planning a wedding.",
        "Fixing a bike."
      ],
      "conceptIds": [
        "por-todas-partes",
        "es-momento-de"
      ]
    },
    "detail": {
      "prompt": "What is the hardest thing for Mateo?",
      "answer": "Waiting",
      "choices": [
        "Waiting",
        "Driving",
        "Cooking",
        "Calling his boss"
      ],
      "conceptIds": [
        "lo-mas-dificil"
      ]
    },
    "inference": {
      "prompt": "Why does Sofía say está claro?",
      "answer": "They already searched and the folder is not there.",
      "choices": [
        "They already searched and the folder is not there.",
        "The office is closed on Sunday.",
        "Mateo found the folder.",
        "They agree on the new plan."
      ],
      "conceptIds": [
        "esta-claro"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "A veces pasa. Es momento de irnos.",
      "choices": [
        "A veces pasa. Es momento de irnos.",
        "Lo más difícil para mí es esperar.",
        "O sea, ya lo buscamos desde la mañana hasta la noche.",
        "Está claro que no está aquí."
      ],
      "conceptIds": [
        "por-todas-partes",
        "es-momento-de"
      ],
      "rule": "A veces pasa. Es momento de irnos.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "You’re right: we don’t agree.",
      "choices": [
        "You’re right: we don’t agree.",
        "Everyone looked for it everywhere.",
        "Sometimes that happens. It’s time to go.",
        "The hardest thing for me is waiting."
      ],
      "conceptIds": [
        "lo-mas-dificil"
      ],
      "rule": "Tienes razón: no estamos de acuerdo.",
      "line": 0
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "tienes-razon"
      ],
      "rule": "Todo el mundo lo buscó por todas partes."
    }
  },
  "59": {
    "setup": "A new neighbor asks how long the other person has lived in the building.",
    "speakers": {
      "a": {
        "name": "Camila",
        "voice": "coral"
      },
      "b": {
        "name": "Diego",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Y tú qué haces aquí? Hace tres años que vivo en este edificio.",
        "en": "And what are you doing here? I’ve been living in this building for three years."
      },
      {
        "speaker": "b",
        "es": "Busco la llave. ¿Cómo se hace para entrar?",
        "en": "I’m looking for the key. How do you get in?"
      },
      {
        "speaker": "a",
        "es": "Si se puede, te ayudo. Puede que no sea seguro dejarla así.",
        "en": "If it’s possible, I’ll help you. It might not be safe to leave it like that."
      },
      {
        "speaker": "b",
        "es": "Eso puede ser un problema.",
        "en": "That might be a problem."
      },
      {
        "speaker": "a",
        "es": "No voy a hacerlo sin ti. Al hacerlo, avísame.",
        "en": "I’m not going to do it without you. When you do it, let me know."
      },
      {
        "speaker": "b",
        "es": "Bueno, hazlo. Hace dos horas que no encuentro la llave.",
        "en": "Fine, do it. I haven’t found the key for two hours."
      },
      {
        "speaker": "a",
        "es": "Solo se puede entrar con la tarjeta.",
        "en": "You can only get in with the card."
      },
      {
        "speaker": "b",
        "es": "Entonces no voy a poder hacerlo solo.",
        "en": "Then I’m not going to be able to do it alone."
      }
    ],
    "gist": {
      "prompt": "What is Diego trying to do?",
      "answer": "Get into the building after losing the key.",
      "choices": [
        "Get into the building after losing the key.",
        "Sell the apartment.",
        "Call a doctor.",
        "Cook dinner."
      ],
      "conceptIds": [
        "que-haces-aqui",
        "se-puede"
      ]
    },
    "detail": {
      "prompt": "How long has Camila lived there?",
      "answer": "Three years",
      "choices": [
        "Three years",
        "Two hours",
        "One week",
        "Ten years"
      ],
      "conceptIds": [
        "hace-que"
      ]
    },
    "inference": {
      "prompt": "Why can’t Diego get in alone?",
      "answer": "Entry needs the card, and he can’t do it by himself.",
      "choices": [
        "Entry needs the card, and he can’t do it by himself.",
        "Camila locked him out on purpose.",
        "The building is closed forever.",
        "He does not live in Mexico."
      ],
      "conceptIds": [
        "se-puede",
        "hacerlo"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Y tú qué haces aquí? Hace tres años que vivo en este edificio.",
      "choices": [
        "¿Y tú qué haces aquí? Hace tres años que vivo en este edificio.",
        "Busco la llave. ¿Cómo se hace para entrar?",
        "Si se puede, te ayudo. Puede que no sea seguro dejarla así.",
        "Eso puede ser un problema."
      ],
      "conceptIds": [
        "que-haces-aqui",
        "se-puede"
      ],
      "rule": "¿Y tú qué haces aquí? Hace tres años que vivo en este edificio.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "If it’s possible, I’ll help you. It might not be safe to leave it like that.",
      "choices": [
        "If it’s possible, I’ll help you. It might not be safe to leave it like that.",
        "That might be a problem.",
        "I’m not going to do it without you. When you do it, let me know.",
        "Fine, do it. I haven’t found the key for two hours."
      ],
      "conceptIds": [
        "hace-que"
      ],
      "rule": "Si se puede, te ayudo. Puede que no sea seguro dejarla así.",
      "line": 2
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "hace-que"
      ],
      "rule": "No voy a hacerlo sin ti. Al hacerlo, avísame."
    }
  },
  "60": {
    "setup": "Two siblings argue about weekend plans.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Andrés",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Quiero a mi familia, pero quiero más tiempo libre.",
        "en": "I love my family, but I want more free time."
      },
      {
        "speaker": "b",
        "es": "Cuando quise decir que sí, dije otra cosa.",
        "en": "When I meant to say yes, I said something else."
      },
      {
        "speaker": "a",
        "es": "No pude salir porque la puerta no abría.",
        "en": "I couldn’t get out because the door wouldn’t open."
      },
      {
        "speaker": "b",
        "es": "¿Podrías ayudarme con eso?",
        "en": "Could you help me with that?"
      },
      {
        "speaker": "a",
        "es": "Puedes hacer lo que quieras el domingo.",
        "en": "You can do whatever you want on Sunday."
      },
      {
        "speaker": "b",
        "es": "No me gusta que hagas planes sin mí.",
        "en": "I don’t like you making plans without me."
      },
      {
        "speaker": "a",
        "es": "Nadie hace que yo quiera quedarme.",
        "en": "Nobody makes me want to stay."
      },
      {
        "speaker": "b",
        "es": "Cuando pueda, lo arreglo.",
        "en": "When I can, I’ll fix it."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "Family, free time, and weekend plans.",
      "choices": [
        "Family, free time, and weekend plans.",
        "A missed flight.",
        "A broken phone.",
        "A school exam."
      ],
      "conceptIds": [
        "querer-a"
      ]
    },
    "detail": {
      "prompt": "Why couldn’t Lucía get out?",
      "answer": "The door wouldn’t open.",
      "choices": [
        "The door wouldn’t open.",
        "It was raining.",
        "Andrés took her keys.",
        "The bus never came."
      ],
      "conceptIds": [
        "no-pude"
      ]
    },
    "inference": {
      "prompt": "How does Andrés ask for help?",
      "answer": "Softly, with podrías.",
      "choices": [
        "Softly, with podrías.",
        "With a command.",
        "By hanging up.",
        "By saying he doesn’t care."
      ],
      "conceptIds": [
        "podrias"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Podrías ayudarme con eso?",
      "choices": [
        "¿Podrías ayudarme con eso?",
        "Puedes hacer lo que quieras el domingo.",
        "No me gusta que hagas planes sin mí.",
        "Nadie hace que yo quiera quedarme."
      ],
      "conceptIds": [
        "querer-a"
      ],
      "rule": "¿Podrías ayudarme con eso?",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "You can do whatever you want on Sunday.",
      "choices": [
        "You can do whatever you want on Sunday.",
        "I don’t like you making plans without me.",
        "Nobody makes me want to stay.",
        "When I can, I’ll fix it."
      ],
      "conceptIds": [
        "no-pude"
      ],
      "rule": "Puedes hacer lo que quieras el domingo.",
      "line": 4
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "querer-a"
      ],
      "rule": "Cuando quise decir que sí, dije otra cosa."
    }
  },
  "61": {
    "setup": "Two friends try to find a book one of them lent out.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Raúl",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ni siquiera sé dónde está el libro.",
        "en": "I don’t even know where the book is."
      },
      {
        "speaker": "b",
        "es": "¿Siquiera preguntaste en la biblioteca?",
        "en": "Did you even ask at the library?"
      },
      {
        "speaker": "a",
        "es": "Igual, yo creo que puede haber problemas.",
        "en": "Still, I think there might be problems."
      },
      {
        "speaker": "b",
        "es": "Es medio difícil encontrarlo ahora.",
        "en": "It’s kind of hard to find it now."
      },
      {
        "speaker": "a",
        "es": "No es nada fácil. Nunca jamás presto libros.",
        "en": "It isn’t easy at all. I’m never ever lending books."
      },
      {
        "speaker": "b",
        "es": "Basta. Dale, vamos a buscarlo.",
        "en": "Stop. Sure, let’s go look for it."
      },
      {
        "speaker": "a",
        "es": "¿Habías oído acerca de este libro?",
        "en": "Had you heard about this book?"
      },
      {
        "speaker": "b",
        "es": "Casi. Tampoco lo he leído.",
        "en": "Almost. I haven’t read it either."
      }
    ],
    "gist": {
      "prompt": "What are they looking for?",
      "answer": "A book.",
      "choices": [
        "A book.",
        "A dog.",
        "A ticket.",
        "A restaurant."
      ],
      "conceptIds": [
        "ni-siquiera"
      ]
    },
    "detail": {
      "prompt": "Where does Raúl ask if Elena checked?",
      "answer": "The library",
      "choices": [
        "The library",
        "The airport",
        "The hospital",
        "The bank"
      ],
      "conceptIds": [
        "siquiera"
      ]
    },
    "inference": {
      "prompt": "How does Elena feel about lending books now?",
      "answer": "She never wants to lend them again.",
      "choices": [
        "She never wants to lend them again.",
        "She wants to open a bookstore.",
        "She already found the book.",
        "She does not care about reading."
      ],
      "conceptIds": [
        "jamas"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Ni siquiera sé dónde está el libro.",
      "choices": [
        "Ni siquiera sé dónde está el libro.",
        "¿Siquiera preguntaste en la biblioteca?",
        "Igual, yo creo que puede haber problemas.",
        "Es medio difícil encontrarlo ahora."
      ],
      "conceptIds": [
        "ni-siquiera"
      ],
      "rule": "Ni siquiera sé dónde está el libro.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "It’s kind of hard to find it now.",
      "choices": [
        "It’s kind of hard to find it now.",
        "It isn’t easy at all. I’m never ever lending books.",
        "Stop. Sure, let’s go look for it.",
        "Had you heard about this book?"
      ],
      "conceptIds": [
        "siquiera"
      ],
      "rule": "Es medio difícil encontrarlo ahora.",
      "line": 3
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "ni-siquiera"
      ],
      "rule": "Basta. Dale, vamos a buscarlo."
    }
  },
  "62": {
    "setup": "Two coworkers review why a client left.",
    "speakers": {
      "a": {
        "name": "Jimena",
        "voice": "coral"
      },
      "b": {
        "name": "Pablo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "En primer lugar, hace un mes hablé con Ignacio.",
        "en": "In the first place, I talked with Ignacio a month ago."
      },
      {
        "speaker": "b",
        "es": "En cuanto a la casa, cuanto más busco, más encuentro.",
        "en": "As for the house, the more I search, the more I find."
      },
      {
        "speaker": "a",
        "es": "Por cierto, lo hicieron justo después.",
        "en": "By the way, they did it right after."
      },
      {
        "speaker": "b",
        "es": "Hay como mil personas en la lista.",
        "en": "There are about a thousand people on the list."
      },
      {
        "speaker": "a",
        "es": "Una vez que ella esté aquí, lo hacemos.",
        "en": "Once she’s here, we’ll do it."
      },
      {
        "speaker": "b",
        "es": "Hay muchos reportes, los cuales son buenos.",
        "en": "There are many reports, which are good."
      },
      {
        "speaker": "a",
        "es": "Se llevó todo, hasta la casa.",
        "en": "They took everything, even the house."
      },
      {
        "speaker": "b",
        "es": "Estaba aquí ayer, lo cual era raro.",
        "en": "He was here yesterday, which was strange."
      }
    ],
    "gist": {
      "prompt": "What are they reviewing?",
      "answer": "A client situation and some reports.",
      "choices": [
        "A client situation and some reports.",
        "A birthday party.",
        "A soccer game.",
        "A cooking class."
      ],
      "conceptIds": [
        "en-primer-lugar"
      ]
    },
    "detail": {
      "prompt": "When did Jimena talk with Ignacio?",
      "answer": "A month ago",
      "choices": [
        "A month ago",
        "Yesterday",
        "Next week",
        "This morning"
      ],
      "conceptIds": [
        "hace-un-mes"
      ]
    },
    "inference": {
      "prompt": "When will they do the work?",
      "answer": "Once she is here.",
      "choices": [
        "Once she is here.",
        "Never.",
        "Last year.",
        "Only if the list is empty."
      ],
      "conceptIds": [
        "una-vez-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Por cierto, lo hicieron justo después.",
      "choices": [
        "Por cierto, lo hicieron justo después.",
        "Hay como mil personas en la lista.",
        "Una vez que ella esté aquí, lo hacemos.",
        "Hay muchos reportes, los cuales son buenos."
      ],
      "conceptIds": [
        "en-primer-lugar"
      ],
      "rule": "Por cierto, lo hicieron justo después.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Once she’s here, we’ll do it.",
      "choices": [
        "Once she’s here, we’ll do it.",
        "There are many reports, which are good.",
        "They took everything, even the house.",
        "He was here yesterday, which was strange."
      ],
      "conceptIds": [
        "hace-un-mes"
      ],
      "rule": "Una vez que ella esté aquí, lo hacemos.",
      "line": 4
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "en-primer-lugar"
      ],
      "rule": "En primer lugar, hace un mes hablé con Ignacio."
    }
  },
  "63": {
    "setup": "Two friends pick something to read on a quiet afternoon.",
    "speakers": {
      "a": {
        "name": "Nora",
        "voice": "coral"
      },
      "b": {
        "name": "Hugo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "No sé, me da igual. Me da lo mismo el libro.",
        "en": "I don’t know, it’s all the same to me. I don’t care which book."
      },
      {
        "speaker": "b",
        "es": "Supongo que sí. Por supuesto que puedes elegir.",
        "en": "I suppose so. Of course you can choose."
      },
      {
        "speaker": "a",
        "es": "Dime qué quieres leer.",
        "en": "Tell me what you want to read."
      },
      {
        "speaker": "b",
        "es": "Hay quien dice que nadie termina este.",
        "en": "There are those who say nobody finishes this one."
      },
      {
        "speaker": "a",
        "es": "En cuanto llegue, se lo digo.",
        "en": "As soon as I arrive, I’ll tell him."
      },
      {
        "speaker": "b",
        "es": "Ya le dije a mi papá que estaba aquí.",
        "en": "I already told my dad that I was here."
      },
      {
        "speaker": "a",
        "es": "Dame algo y lo leo.",
        "en": "Give me something and I’ll read it."
      },
      {
        "speaker": "b",
        "es": "Por supuesto. Dinos qué te gusta.",
        "en": "Of course. Tell us what you like."
      }
    ],
    "gist": {
      "prompt": "What are they deciding?",
      "answer": "What to read.",
      "choices": [
        "What to read.",
        "Where to eat.",
        "Who to call.",
        "When to leave town."
      ],
      "conceptIds": [
        "me-da-igual"
      ]
    },
    "detail": {
      "prompt": "Who did Hugo already tell?",
      "answer": "His dad",
      "choices": [
        "His dad",
        "Nora’s boss",
        "The librarian",
        "A neighbor"
      ],
      "conceptIds": [
        "le-redundante"
      ]
    },
    "inference": {
      "prompt": "How does Nora feel about which book they pick?",
      "answer": "She doesn’t care.",
      "choices": [
        "She doesn’t care.",
        "She hates every book.",
        "She already finished it.",
        "She wants to buy a new one."
      ],
      "conceptIds": [
        "me-da-igual",
        "me-da-lo-mismo"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Dime qué quieres leer.",
      "choices": [
        "Dime qué quieres leer.",
        "Hay quien dice que nadie termina este.",
        "En cuanto llegue, se lo digo.",
        "Ya le dije a mi papá que estaba aquí."
      ],
      "conceptIds": [
        "me-da-igual"
      ],
      "rule": "Dime qué quieres leer.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I don’t know, it’s all the same to me. I don’t care which book.",
      "choices": [
        "I don’t know, it’s all the same to me. I don’t care which book.",
        "I suppose so. Of course you can choose.",
        "Tell me what you want to read.",
        "There are those who say nobody finishes this one."
      ],
      "conceptIds": [
        "le-redundante"
      ],
      "rule": "No sé, me da igual. Me da lo mismo el libro.",
      "line": 0
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "me-da-igual"
      ],
      "rule": "En cuanto llegue, se lo digo."
    }
  },
  "64": {
    "setup": "A sister calls her brother over to look at a problem.",
    "speakers": {
      "a": {
        "name": "Mariana",
        "voice": "coral"
      },
      "b": {
        "name": "Leo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ponte aquí, a mi lado. ¡Ven!",
        "en": "Get over here, next to me. Come on!"
      },
      {
        "speaker": "b",
        "es": "Me puse feliz cuando llegué.",
        "en": "I got happy when I arrived."
      },
      {
        "speaker": "a",
        "es": "Se puso a pensar y luego se dio cuenta.",
        "en": "He started thinking and then he realized."
      },
      {
        "speaker": "b",
        "es": "No le hagas caso.",
        "en": "Don’t pay attention to him."
      },
      {
        "speaker": "a",
        "es": "Los pudo poner en mi contra.",
        "en": "He was able to turn them against me."
      },
      {
        "speaker": "b",
        "es": "Habló de que estaba cansada.",
        "en": "She talked about how she was tired."
      },
      {
        "speaker": "a",
        "es": "Deberías venir. Hubo un problema.",
        "en": "You should come. There was a problem."
      },
      {
        "speaker": "b",
        "es": "Así supe la verdad.",
        "en": "That’s how I found out the truth."
      }
    ],
    "gist": {
      "prompt": "What does Mariana want Leo to do?",
      "answer": "Come over and look at a problem.",
      "choices": [
        "Come over and look at a problem.",
        "Buy groceries.",
        "Cancel a trip.",
        "Paint the kitchen."
      ],
      "conceptIds": [
        "ven",
        "deberia"
      ]
    },
    "detail": {
      "prompt": "What happened after someone started thinking?",
      "answer": "He realized something.",
      "choices": [
        "He realized something.",
        "He fell asleep.",
        "He left the city.",
        "He called a taxi."
      ],
      "conceptIds": [
        "ponerse-a"
      ]
    },
    "inference": {
      "prompt": "Why does Mariana say no le hagas caso?",
      "answer": "Someone tried to turn people against her.",
      "choices": [
        "Someone tried to turn people against her.",
        "The radio is too loud.",
        "Leo forgot his keys.",
        "The store is closed."
      ],
      "conceptIds": [
        "hacer-caso",
        "poner-en-contra"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Ponte aquí, a mi lado. ¡Ven!",
      "choices": [
        "Ponte aquí, a mi lado. ¡Ven!",
        "Me puse feliz cuando llegué.",
        "Se puso a pensar y luego se dio cuenta.",
        "No le hagas caso."
      ],
      "conceptIds": [
        "ven",
        "deberia"
      ],
      "rule": "Ponte aquí, a mi lado. ¡Ven!",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "You should come. There was a problem.",
      "choices": [
        "You should come. There was a problem.",
        "That’s how I found out the truth.",
        "Get over here, next to me. Come on!",
        "I got happy when I arrived."
      ],
      "conceptIds": [
        "ponerse-a"
      ],
      "rule": "Deberías venir. Hubo un problema.",
      "line": 6
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "ponerse"
      ],
      "rule": "No le hagas caso."
    }
  },
  "65": {
    "setup": "Two roommates realize the fridge is empty before a visit.",
    "speakers": {
      "a": {
        "name": "Valeria",
        "voice": "coral"
      },
      "b": {
        "name": "Tomás",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Me di cuenta de que no había nadie en la tienda.",
        "en": "I realized nobody was in the store."
      },
      {
        "speaker": "b",
        "es": "Me hace falta tiempo. ¿Le haces caso a tu mamá?",
        "en": "I need time. Do you listen to your mom?"
      },
      {
        "speaker": "a",
        "es": "Hagamos de cuenta que somos hermanos y compartimos.",
        "en": "Let’s pretend we’re siblings and share."
      },
      {
        "speaker": "b",
        "es": "Eso no tiene sentido. No tiene la culpa.",
        "en": "That doesn’t make sense. It isn’t his fault."
      },
      {
        "speaker": "a",
        "es": "De hecho, mis papás me dijeron que me tengo que ir.",
        "en": "In fact, my parents told me I have to leave."
      },
      {
        "speaker": "b",
        "es": "¿De veras? Quiero ir a Oaxaca de vuelta.",
        "en": "Really? I want to go back to Oaxaca."
      },
      {
        "speaker": "a",
        "es": "Nos hacen falta un par de cosas.",
        "en": "We need a couple of things."
      },
      {
        "speaker": "b",
        "es": "Me doy cuenta de que hay que tener cuidado.",
        "en": "I’m realizing we have to be careful."
      }
    ],
    "gist": {
      "prompt": "What did Valeria notice?",
      "answer": "Nobody was in the store.",
      "choices": [
        "Nobody was in the store.",
        "The bus was free.",
        "Tomás was asleep.",
        "The visit was canceled."
      ],
      "conceptIds": [
        "darse-cuenta"
      ]
    },
    "detail": {
      "prompt": "Where does Tomás want to go again?",
      "answer": "Oaxaca",
      "choices": [
        "Oaxaca",
        "The store",
        "His office",
        "The airport"
      ],
      "conceptIds": [
        "de-vuelta"
      ]
    },
    "inference": {
      "prompt": "Why does Valeria say de hecho?",
      "answer": "She is adding that her parents told her to leave.",
      "choices": [
        "She is adding that her parents told her to leave.",
        "She found the missing keys.",
        "She wants to cook.",
        "She disagrees about the weather."
      ],
      "conceptIds": [
        "de-hecho"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿De veras? Quiero ir a Oaxaca de vuelta.",
      "choices": [
        "¿De veras? Quiero ir a Oaxaca de vuelta.",
        "Nos hacen falta un par de cosas.",
        "Me doy cuenta de que hay que tener cuidado.",
        "Me di cuenta de que no había nadie en la tienda."
      ],
      "conceptIds": [
        "darse-cuenta"
      ],
      "rule": "¿De veras? Quiero ir a Oaxaca de vuelta.",
      "line": 5
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "I need time. Do you listen to your mom?",
      "choices": [
        "I need time. Do you listen to your mom?",
        "Let’s pretend we’re siblings and share.",
        "That doesn’t make sense. It isn’t his fault.",
        "In fact, my parents told me I have to leave."
      ],
      "conceptIds": [
        "de-vuelta"
      ],
      "rule": "Me hace falta tiempo. ¿Le haces caso a tu mamá?",
      "line": 1
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "darse-cuenta"
      ],
      "rule": "Hagamos de cuenta que somos hermanos y compartimos."
    }
  },
  "66": {
    "setup": "Two friends wrap up a long search and decide what to do next.",
    "speakers": {
      "a": {
        "name": "Inés",
        "voice": "coral"
      },
      "b": {
        "name": "Marco",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "De todas formas, vine a buscarlo.",
        "en": "One way or another, I came to look for him."
      },
      {
        "speaker": "b",
        "es": "Al final el niño tenía razón.",
        "en": "In the end the kid was right."
      },
      {
        "speaker": "a",
        "es": "Bueno, en fin, esa es la historia.",
        "en": "Well, anyway, that’s the story."
      },
      {
        "speaker": "b",
        "es": "¿Me das una mano? Vamos a dar una vuelta.",
        "en": "Can you give me a hand? Let’s take a walk."
      },
      {
        "speaker": "a",
        "es": "Necesito un par de días. El agua está fría.",
        "en": "I need a couple of days. The water is cold."
      },
      {
        "speaker": "b",
        "es": "Entra por la puerta de atrás.",
        "en": "Come in through the back door."
      },
      {
        "speaker": "a",
        "es": "No estaba en ningún lado. En ese entonces el pueblo era chico.",
        "en": "It wasn’t anywhere. Back then the town was small."
      },
      {
        "speaker": "b",
        "es": "Bajo ese punto de vista, es mala idea.",
        "en": "From that point of view, it’s a bad idea."
      }
    ],
    "gist": {
      "prompt": "How does Inés close the story?",
      "answer": "She says anyway, that’s the story.",
      "choices": [
        "She says anyway, that’s the story.",
        "She asks for the bill.",
        "She starts a new argument.",
        "She leaves without speaking."
      ],
      "conceptIds": [
        "en-fin"
      ]
    },
    "detail": {
      "prompt": "Which door does Marco mention?",
      "answer": "The back door",
      "choices": [
        "The back door",
        "The elevator door",
        "The car door",
        "The store door"
      ],
      "conceptIds": [
        "puerta-de-atras"
      ]
    },
    "inference": {
      "prompt": "Why does Inés say she needs a couple of days?",
      "answer": "The search was long and she wants a pause.",
      "choices": [
        "The search was long and she wants a pause.",
        "She is moving to another country tonight.",
        "She lost her job.",
        "The water is boiling."
      ],
      "conceptIds": [
        "un-par-de"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿Me das una mano? Vamos a dar una vuelta.",
      "choices": [
        "¿Me das una mano? Vamos a dar una vuelta.",
        "Necesito un par de días. El agua está fría.",
        "Entra por la puerta de atrás.",
        "No estaba en ningún lado. En ese entonces el pueblo era chico."
      ],
      "conceptIds": [
        "en-fin"
      ],
      "rule": "¿Me das una mano? Vamos a dar una vuelta.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "In the end the kid was right.",
      "choices": [
        "In the end the kid was right.",
        "Well, anyway, that’s the story.",
        "Can you give me a hand? Let’s take a walk.",
        "I need a couple of days. The water is cold."
      ],
      "conceptIds": [
        "puerta-de-atras"
      ],
      "rule": "Al final el niño tenía razón.",
      "line": 1
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "de-todas-formas"
      ],
      "rule": "De todas formas, vine a buscarlo."
    }
  },
  "67": {
    "setup": "A short check-in before two friends meet.",
    "speakers": {
      "a": {
        "name": "Carla",
        "voice": "coral"
      },
      "b": {
        "name": "Emilio",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Desde ya, gracias. Tienes razón: me da igual el lugar.",
        "en": "Thanks in advance. You’re right: I don’t care about the place."
      },
      {
        "speaker": "b",
        "es": "Puede que llegue tarde. Ni siquiera sé la dirección.",
        "en": "I might arrive late. I don’t even know the address."
      },
      {
        "speaker": "a",
        "es": "De hecho, me hace falta una mano.",
        "en": "In fact, I need a hand."
      },
      {
        "speaker": "b",
        "es": "De todas formas, en cuanto llegue, te aviso ya mismo.",
        "en": "One way or another, as soon as I arrive, I’ll let you know right away."
      },
      {
        "speaker": "a",
        "es": "No salgo a menos que me avisen.",
        "en": "I’m not leaving unless they let me know."
      },
      {
        "speaker": "b",
        "es": "Todo el mundo estaba de acuerdo.",
        "en": "Everyone agreed."
      },
      {
        "speaker": "a",
        "es": "Me di cuenta de que no tenía sentido.",
        "en": "I realized it didn’t make sense."
      },
      {
        "speaker": "b",
        "es": "Al final dimos una vuelta.",
        "en": "In the end we took a walk."
      }
    ],
    "gist": {
      "prompt": "What are they arranging?",
      "answer": "Meeting up, with thanks and a possible late arrival.",
      "choices": [
        "Meeting up, with thanks and a possible late arrival.",
        "A job interview.",
        "A hospital visit.",
        "A flight change."
      ],
      "conceptIds": [
        "desde-ya",
        "puede-que"
      ]
    },
    "detail": {
      "prompt": "What does Emilio not even know?",
      "answer": "The address",
      "choices": [
        "The address",
        "Carla’s name",
        "The time of the movie",
        "The price"
      ],
      "conceptIds": [
        "ni-siquiera"
      ]
    },
    "inference": {
      "prompt": "Why does Carla say she needs a hand?",
      "answer": "She is adding a real request after agreeing on the place.",
      "choices": [
        "She is adding a real request after agreeing on the place.",
        "She broke her phone.",
        "She wants to cancel.",
        "She already left town."
      ],
      "conceptIds": [
        "de-hecho",
        "hacer-falta"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Puede que llegue tarde. Ni siquiera sé la dirección.",
      "choices": [
        "Puede que llegue tarde. Ni siquiera sé la dirección.",
        "De hecho, me hace falta una mano.",
        "De todas formas, en cuanto llegue, te aviso ya mismo.",
        "No salgo a menos que me avisen."
      ],
      "conceptIds": [
        "desde-ya",
        "puede-que"
      ],
      "rule": "Puede que llegue tarde. Ni siquiera sé la dirección.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "One way or another, as soon as I arrive, I’ll let you know right away.",
      "choices": [
        "One way or another, as soon as I arrive, I’ll let you know right away.",
        "I’m not leaving unless they let me know.",
        "Everyone agreed.",
        "I realized it didn’t make sense."
      ],
      "conceptIds": [
        "ni-siquiera"
      ],
      "rule": "De todas formas, en cuanto llegue, te aviso ya mismo.",
      "line": 3
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "desde-ya"
      ],
      "rule": "Desde ya, gracias. Tienes razón: me da igual el lugar."
    }
  },
  "68": {
    "setup": "Two coworkers review who completed each part of a report.",
    "speakers": {
      "a": {
        "name": "Paula",
        "voice": "coral"
      },
      "b": {
        "name": "Ernesto",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Me vi cansada, pero terminé mi parte yo misma.",
        "en": "I looked tired, but I finished my part myself."
      },
      {
        "speaker": "b",
        "es": "Tú misma dijiste que querías revisarlo. ¿Vienes conmigo?",
        "en": "You yourself said you wanted to review it. Are you coming with me?"
      },
      {
        "speaker": "a",
        "es": "Ana se quedó una copia para sí misma.",
        "en": "Ana kept a copy for herself."
      },
      {
        "speaker": "b",
        "es": "Ella misma terminó esa parte y luego habló consigo misma.",
        "en": "She finished that part herself and then talked to herself."
      },
      {
        "speaker": "a",
        "es": "Nosotros mismos revisamos todo y guardamos una copia para nosotros.",
        "en": "We reviewed everything ourselves and kept a copy for us."
      },
      {
        "speaker": "b",
        "es": "Los demás se prepararon y lo hicieron ellos mismos.",
        "en": "The others got themselves ready and did it themselves."
      },
      {
        "speaker": "a",
        "es": "Después se ayudaron el uno al otro.",
        "en": "Afterward they helped each other."
      },
      {
        "speaker": "b",
        "es": "Sí, y hablaron entre sí antes de enviarlo.",
        "en": "Yes, and they talked among themselves before sending it."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "Who completed each part of a report.",
      "choices": [
        "Who completed each part of a report.",
        "A missed flight.",
        "A restaurant bill.",
        "A broken elevator."
      ],
      "conceptIds": [
        "el-mismo",
        "reflexive-se"
      ]
    },
    "detail": {
      "prompt": "Who kept a copy for herself?",
      "answer": "Ana",
      "choices": [
        "Ana",
        "Paula",
        "Ernesto",
        "The office manager"
      ],
      "conceptIds": [
        "self-forms-third-singular",
        "mi-preposicion"
      ]
    },
    "inference": {
      "prompt": "What does se ayudaron mean here?",
      "answer": "They helped each other.",
      "choices": [
        "They helped each other.",
        "They each helped themselves.",
        "They called Ana.",
        "They left the office."
      ],
      "conceptIds": [
        "uno-al-otro"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Tú misma dijiste que querías revisarlo. ¿Vienes conmigo?",
      "choices": [
        "Tú misma dijiste que querías revisarlo. ¿Vienes conmigo?",
        "Tú mismo dijiste que querías revisarlo. ¿Vienes contigo?",
        "Me vi cansada, pero terminé mi parte yo misma.",
        "Ana se quedó una copia para sí misma."
      ],
      "conceptIds": [
        "self-forms-tu",
        "el-mismo",
        "conmigo"
      ],
      "rule": "Tú misma for emphasis; conmigo after con for the speaker.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "We reviewed everything ourselves and kept a copy for us.",
      "choices": [
        "We reviewed everything ourselves and kept a copy for us.",
        "They reviewed everything by themselves.",
        "I reviewed my own copy.",
        "You reviewed everything with us."
      ],
      "conceptIds": [
        "self-forms-nosotros",
        "el-mismo"
      ],
      "rule": "Nosotros mismos for emphasis; para nosotros after a preposition.",
      "line": 4
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "self-forms-third-plural",
        "reflexive-se",
        "el-mismo"
      ],
      "rule": "Los demás se prepararon y lo hicieron ellos mismos."
    }
  },
  "69": {
    "setup": "Two coworkers realize they missed a meeting and talk about what they would have done.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Raúl",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si hubiera sabido el horario, te habría avisado.",
        "en": "If I had known the schedule, I would have told you."
      },
      {
        "speaker": "b",
        "es": "Yo también. Si hubiera tenido tiempo, habría ido.",
        "en": "Me too. If I had had time, I would have gone."
      },
      {
        "speaker": "a",
        "es": "Tal vez haya lugar en la siguiente junta.",
        "en": "Maybe there’s space in the next meeting."
      },
      {
        "speaker": "b",
        "es": "Una vez que Marta haya salido, preguntamos.",
        "en": "Once Marta has left, we’ll ask."
      },
      {
        "speaker": "a",
        "es": "El guardia me dijo que habría tenido que irme esa noche.",
        "en": "The guard told me I would have had to leave that night."
      },
      {
        "speaker": "b",
        "es": "Si él hubiera sido más claro, no habría pasado.",
        "en": "If he had been clearer, it wouldn’t have happened."
      },
      {
        "speaker": "a",
        "es": "De hecho, habría tenido que llamar antes.",
        "en": "In fact, I would have had to call earlier."
      },
      {
        "speaker": "b",
        "es": "Sí. No habría ido ahí sin avisar.",
        "en": "Yes. I wouldn’t have gone there without letting you know."
      }
    ],
    "gist": {
      "prompt": "What are they talking about?",
      "answer": "A missed meeting and what they would have done.",
      "choices": [
        "A missed meeting and what they would have done.",
        "A birthday party.",
        "A broken phone.",
        "A new job."
      ],
      "conceptIds": [
        "hubiera",
        "conditional-perfect"
      ]
    },
    "detail": {
      "prompt": "When will they ask about the next meeting?",
      "answer": "Once Marta has left.",
      "choices": [
        "Once Marta has left.",
        "Right now.",
        "Tomorrow morning.",
        "After lunch only."
      ],
      "conceptIds": [
        "una-vez-que-haya"
      ]
    },
    "inference": {
      "prompt": "What does habría tenido que irme mean here?",
      "answer": "I would have had to leave.",
      "choices": [
        "I would have had to leave.",
        "I already left.",
        "I want to stay.",
        "I never arrived."
      ],
      "conceptIds": [
        "habria-tenido-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Tal vez haya lugar en la siguiente junta.",
      "choices": [
        "Tal vez haya lugar en la siguiente junta.",
        "Tal vez hay lugar en la siguiente junta.",
        "Si hubiera sabido el horario, te habría avisado.",
        "De hecho, habría tenido que llamar antes."
      ],
      "conceptIds": [
        "haya"
      ],
      "rule": "Haya, not hay.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "If he had been clearer, it wouldn’t have happened.",
      "choices": [
        "If he had been clearer, it wouldn’t have happened.",
        "If he is clear, it will happen.",
        "He was clear and it happened.",
        "He never spoke."
      ],
      "conceptIds": [
        "hubiera"
      ],
      "rule": "Si hubiera sido.",
      "line": 5
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "hubiera",
        "conditional-perfect"
      ],
      "rule": "Si hubiera sabido el horario, te habría avisado."
    }
  },
  "70": {
    "setup": "Two friends react to surprising news and thank each other.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Diego",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿De veras? No lo sabía.",
        "en": "Really? I didn’t know."
      },
      {
        "speaker": "b",
        "es": "De hecho, el guardia le dijo que habría tenido que irse.",
        "en": "In fact, the guard told him he would have had to leave."
      },
      {
        "speaker": "a",
        "es": "¿En serio quieres ir?",
        "en": "Do you seriously want to go?"
      },
      {
        "speaker": "b",
        "es": "En verdad, no estoy seguro.",
        "en": "Actually, I’m not sure."
      },
      {
        "speaker": "a",
        "es": "Realmente no sé la hora.",
        "en": "I really don’t know the time."
      },
      {
        "speaker": "b",
        "es": "En serio, no es broma.",
        "en": "Seriously, it’s not a joke."
      },
      {
        "speaker": "a",
        "es": "De verdad, gracias.",
        "en": "Really, thank you."
      },
      {
        "speaker": "b",
        "es": "De nada.",
        "en": "You’re welcome."
      }
    ],
    "gist": {
      "prompt": "What are they doing?",
      "answer": "Reacting to surprising news and thanking each other.",
      "choices": [
        "Reacting to surprising news and thanking each other.",
        "Ordering food.",
        "Buying tickets.",
        "Fixing a car."
      ],
      "conceptIds": [
        "de-veras",
        "de-hecho"
      ]
    },
    "detail": {
      "prompt": "What did the guard say?",
      "answer": "He would have had to leave.",
      "choices": [
        "He would have had to leave.",
        "He could stay.",
        "He was late for lunch.",
        "He found the keys."
      ],
      "conceptIds": [
        "de-hecho",
        "habria-tenido-que"
      ]
    },
    "inference": {
      "prompt": "Why does Diego say en verdad?",
      "answer": "He is not sure he wants to go.",
      "choices": [
        "He is not sure he wants to go.",
        "He already left.",
        "He is joking.",
        "He is thanking Sofía."
      ],
      "conceptIds": [
        "en-verdad"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "¿En serio quieres ir?",
      "choices": [
        "¿En serio quieres ir?",
        "¿De veras quieres ir ahora?",
        "Realmente no sé la hora.",
        "De nada."
      ],
      "conceptIds": [
        "en-serio"
      ],
      "rule": "¿En serio quieres ir?",
      "line": 2
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Really? I didn’t know.",
      "choices": [
        "Really? I didn’t know.",
        "You’re welcome.",
        "I already knew.",
        "Don’t go."
      ],
      "conceptIds": [
        "de-veras"
      ],
      "rule": "¿De veras?",
      "line": 0
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "de-nada"
      ],
      "rule": "De nada."
    }
  },
  "71": {
    "setup": "Two friends make a plan that has to happen either way.",
    "speakers": {
      "a": {
        "name": "Camila",
        "voice": "coral"
      },
      "b": {
        "name": "Andrés",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ni bien llegue, te aviso.",
        "en": "As soon as I arrive, I’ll let you know."
      },
      {
        "speaker": "b",
        "es": "Sea lo que sea, te ayudo.",
        "en": "No matter what, I’ll help you."
      },
      {
        "speaker": "a",
        "es": "Toma el que sea. No importa.",
        "en": "Take whichever one. It doesn’t matter."
      },
      {
        "speaker": "b",
        "es": "Sí o sí tengo que ir.",
        "en": "I have to go, one way or another."
      },
      {
        "speaker": "a",
        "es": "Entonces lo arreglamos de una vez por todas.",
        "en": "Then we’ll fix it once and for all."
      },
      {
        "speaker": "b",
        "es": "Hay que tener cuidado.",
        "en": "You have to be careful."
      },
      {
        "speaker": "a",
        "es": "No importa, igual vamos.",
        "en": "It doesn’t matter, we’re going anyway."
      },
      {
        "speaker": "b",
        "es": "Sí o sí vamos mañana.",
        "en": "We’re going tomorrow, no matter what."
      }
    ],
    "gist": {
      "prompt": "What are they planning?",
      "answer": "A plan that has to happen either way.",
      "choices": [
        "A plan that has to happen either way.",
        "A cancelled trip.",
        "A quiet night at home.",
        "A job interview."
      ],
      "conceptIds": [
        "si-o-si",
        "sea-lo-que-sea"
      ]
    },
    "detail": {
      "prompt": "When will Camila let Andrés know?",
      "answer": "As soon as she arrives.",
      "choices": [
        "As soon as she arrives.",
        "Next week.",
        "Never.",
        "After the meeting only."
      ],
      "conceptIds": [
        "ni-bien"
      ]
    },
    "inference": {
      "prompt": "What does sí o sí tengo que ir mean?",
      "answer": "I have to go, one way or another.",
      "choices": [
        "I have to go, one way or another.",
        "I might stay.",
        "I already went.",
        "I don’t want to go."
      ],
      "conceptIds": [
        "si-o-si"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Sea lo que sea, te ayudo.",
      "choices": [
        "Sea lo que sea, te ayudo.",
        "Sea lo que sea, me voy.",
        "Ni bien llegue, te aviso.",
        "Hay que tener cuidado."
      ],
      "conceptIds": [
        "sea-lo-que-sea"
      ],
      "rule": "Sea lo que sea.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Then we’ll fix it once and for all.",
      "choices": [
        "Then we’ll fix it once and for all.",
        "We’ll wait another month.",
        "We already fixed it.",
        "It doesn’t matter."
      ],
      "conceptIds": [
        "de-una-vez-por-todas"
      ],
      "rule": "De una vez por todas.",
      "line": 4
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "ni-bien"
      ],
      "rule": "Ni bien llegue, te aviso."
    }
  },
  "72": {
    "setup": "Two friends explain a delay and reassure each other.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Mateo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Es que no la tengo. Se me olvidó en casa.",
        "en": "The thing is, I don’t have it. I left it at home."
      },
      {
        "speaker": "b",
        "es": "No te preocupes. Por suerte hay otra copia.",
        "en": "Don’t worry. Fortunately there’s another copy."
      },
      {
        "speaker": "a",
        "es": "Es más, ya hablé con ella.",
        "en": "What’s more, I already talked with her."
      },
      {
        "speaker": "b",
        "es": "Para entonces ya se habrá ido.",
        "en": "By then she will already have left."
      },
      {
        "speaker": "a",
        "es": "Era tiempo de estar en casa.",
        "en": "It was time to be home."
      },
      {
        "speaker": "b",
        "es": "Estuve mejor que nunca cuando llegué.",
        "en": "I felt better than ever when I arrived."
      },
      {
        "speaker": "a",
        "es": "No seas así. Sobre todo hoy.",
        "en": "Don’t be like that. Especially today."
      },
      {
        "speaker": "b",
        "es": "Qué bueno que seas tú. Gracias.",
        "en": "How nice that it’s you. Thanks."
      }
    ],
    "gist": {
      "prompt": "What is happening?",
      "answer": "They explain a delay and reassure each other.",
      "choices": [
        "They explain a delay and reassure each other.",
        "They order dinner.",
        "They miss a flight.",
        "They buy a house."
      ],
      "conceptIds": [
        "es-que",
        "por-suerte"
      ]
    },
    "detail": {
      "prompt": "Why doesn’t Lucía have it?",
      "answer": "She left it at home.",
      "choices": [
        "She left it at home.",
        "She sold it.",
        "Mateo took it.",
        "It never existed."
      ],
      "conceptIds": [
        "es-que"
      ]
    },
    "inference": {
      "prompt": "What does para entonces ya se habrá ido mean?",
      "answer": "By then she will already have left.",
      "choices": [
        "By then she will already have left.",
        "She just arrived.",
        "She is staying all day.",
        "She never left."
      ],
      "conceptIds": [
        "para-entonces"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Qué bueno que seas tú. Gracias.",
      "choices": [
        "Qué bueno que seas tú. Gracias.",
        "Qué bueno que eres tú. Gracias.",
        "No seas así. Sobre todo hoy.",
        "Es que no la tengo. Se me olvidó en casa."
      ],
      "conceptIds": [
        "que-bueno-que"
      ],
      "rule": "Seas, not eres.",
      "line": 7
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Don’t worry. Fortunately there’s another copy.",
      "choices": [
        "Don’t worry. Fortunately there’s another copy.",
        "There is no copy.",
        "You have to leave.",
        "I don’t care."
      ],
      "conceptIds": [
        "no-se-preocupe",
        "por-suerte"
      ],
      "rule": "Por suerte.",
      "line": 1
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "es-que"
      ],
      "rule": "Es que no la tengo. Se me olvidó en casa."
    }
  },
  "73": {
    "setup": "Two roommates settle a problem in the apartment.",
    "speakers": {
      "a": {
        "name": "Paula",
        "voice": "coral"
      },
      "b": {
        "name": "Iván",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si lo hubieras hecho con cariño, no estaríamos así.",
        "en": "If you had done it nicely, we wouldn’t be like this."
      },
      {
        "speaker": "b",
        "es": "Tienes razón. Hagamos un trato.",
        "en": "You’re right. Let’s make a deal."
      },
      {
        "speaker": "a",
        "es": "La casa es pequeña, pero tiene de todo.",
        "en": "The house is small, but it has some of everything."
      },
      {
        "speaker": "b",
        "es": "Ponte aquí a mi lado y lo vemos.",
        "en": "Get over here next to me and we’ll look at it."
      },
      {
        "speaker": "a",
        "es": "Me tuve que ir temprano, por eso no lo vi.",
        "en": "I had to leave early, that’s why I didn’t see it."
      },
      {
        "speaker": "b",
        "es": "En ese caso no lo haría otra vez.",
        "en": "In that case I wouldn’t do it again."
      },
      {
        "speaker": "a",
        "es": "No había ni café ni pan.",
        "en": "There was neither coffee nor bread."
      },
      {
        "speaker": "b",
        "es": "Gracias a Dios ya hay. ¡Qué suerte!",
        "en": "Thank God there is now. What luck!"
      }
    ],
    "gist": {
      "prompt": "What are they doing?",
      "answer": "Settling a problem in the apartment.",
      "choices": [
        "Settling a problem in the apartment.",
        "Planning a wedding.",
        "Buying a car.",
        "Studying for an exam."
      ],
      "conceptIds": [
        "hacer-un-trato",
        "me-tuve-que-ir"
      ]
    },
    "detail": {
      "prompt": "Why didn’t Paula see it?",
      "answer": "She had to leave early.",
      "choices": [
        "She had to leave early.",
        "She was asleep all day.",
        "Iván hid it.",
        "She was out of town for a month."
      ],
      "conceptIds": [
        "me-tuve-que-ir"
      ]
    },
    "inference": {
      "prompt": "What does hagamos un trato mean?",
      "answer": "Let’s make a deal.",
      "choices": [
        "Let’s make a deal.",
        "Let’s leave.",
        "Let’s eat.",
        "Let’s call the landlord."
      ],
      "conceptIds": [
        "hacer-un-trato"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Ponte aquí a mi lado y lo vemos.",
      "choices": [
        "Ponte aquí a mi lado y lo vemos.",
        "Ponte aquí atrás y lo vemos.",
        "La casa es pequeña, pero tiene de todo.",
        "Hagamos un trato."
      ],
      "conceptIds": [
        "a-mi-lado"
      ],
      "rule": "A mi lado.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "There was neither coffee nor bread.",
      "choices": [
        "There was neither coffee nor bread.",
        "There was coffee and bread.",
        "We need a weapon.",
        "Thank God."
      ],
      "conceptIds": [
        "ni-ni"
      ],
      "rule": "Ni … ni.",
      "line": 6
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "me-tuve-que-ir"
      ],
      "rule": "Me tuve que ir temprano, por eso no lo vi."
    }
  },
  "74": {
    "setup": "Two friends recap a hard week and make a new plan.",
    "speakers": {
      "a": {
        "name": "Natalia",
        "voice": "coral"
      },
      "b": {
        "name": "Hugo",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si hubiera sabido, te habría avisado.",
        "en": "If I had known, I would have told you."
      },
      {
        "speaker": "b",
        "es": "De hecho, habría tenido que irme.",
        "en": "In fact, I would have had to leave."
      },
      {
        "speaker": "a",
        "es": "¿De veras? ¿En serio quieres ir ahora?",
        "en": "Really? Do you seriously want to go now?"
      },
      {
        "speaker": "b",
        "es": "Sí. Ni bien llegue, te aviso.",
        "en": "Yes. As soon as I arrive, I’ll let you know."
      },
      {
        "speaker": "a",
        "es": "Sea lo que sea, te ayudo.",
        "en": "No matter what, I’ll help you."
      },
      {
        "speaker": "b",
        "es": "Es que no la tengo. Por suerte hay otra.",
        "en": "The thing is, I don’t have it. Fortunately there’s another one."
      },
      {
        "speaker": "a",
        "es": "Me tuve que ir temprano.",
        "en": "I had to leave early."
      },
      {
        "speaker": "b",
        "es": "No importa. De nada, igual.",
        "en": "It doesn’t matter. You’re welcome, anyway."
      }
    ],
    "gist": {
      "prompt": "What are they doing?",
      "answer": "Recapping a hard week and making a new plan.",
      "choices": [
        "Recapping a hard week and making a new plan.",
        "Ordering coffee only.",
        "Watching a movie.",
        "Moving furniture."
      ],
      "conceptIds": [
        "hubiera",
        "sea-lo-que-sea"
      ]
    },
    "detail": {
      "prompt": "When will Hugo let Natalia know?",
      "answer": "As soon as he arrives.",
      "choices": [
        "As soon as he arrives.",
        "Next month.",
        "Never.",
        "After she leaves."
      ],
      "conceptIds": [
        "ni-bien"
      ]
    },
    "inference": {
      "prompt": "What does habría tenido que irme mean?",
      "answer": "I would have had to leave.",
      "choices": [
        "I would have had to leave.",
        "I want to stay.",
        "I already arrived.",
        "I don’t care."
      ],
      "conceptIds": [
        "habria-tenido-que"
      ]
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Sea lo que sea, te ayudo.",
      "choices": [
        "Sea lo que sea, te ayudo.",
        "Sea lo que sea, me voy.",
        "Si hubiera sabido, te habría avisado.",
        "Me tuve que ir temprano."
      ],
      "conceptIds": [
        "sea-lo-que-sea"
      ],
      "rule": "Sea lo que sea.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Really? Do you seriously want to go now?",
      "choices": [
        "Really? Do you seriously want to go now?",
        "You’re welcome.",
        "I had to leave early.",
        "It doesn’t matter."
      ],
      "conceptIds": [
        "de-veras",
        "en-serio"
      ],
      "rule": "De veras and en serio.",
      "line": 2
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "hubiera",
        "conditional-perfect"
      ],
      "rule": "Si hubiera sabido, te habría avisado."
    }
  }
}
