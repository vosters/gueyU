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
  }
}
