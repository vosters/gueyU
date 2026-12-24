import type { LessonDef } from "../lesson-types"

export const MODULE_4: Record<number, LessonDef> = {
  "5": {
    "dialogue": "Hola, buenos días. Perdón por llegar tarde. Está bien. Un café, por favor. Claro. ¡Qué genial! Estoy seguro de que el café está bueno. ¡Suerte hoy! Adiós, nos vemos.",
    "dialogueEn": "Hi, good morning. Sorry for arriving late. It’s okay. A coffee, please. Sure. That’s awesome! I’m sure the coffee is good. Good luck today! Bye, see you.",
    "grammarRule": "Hola opens. Por favor softens a request. Perdón is for a small fault. Gracias closes it. Buenos días is morning; buenas tardes starts after noon.",
    "focusNotes": [
      "Claro means sure, or of course. It is not only the adjective clear.",
      "Suerte on its own is good luck. Tener suerte is to be lucky.",
      "Adiós is goodbye. Nos vemos is the everyday see you."
    ],
    "pairs": [
      {
        "es": "Hola, buenos días.",
        "en": "Hi, good morning.",
        "rule": "Buenos días until about noon.",
        "conceptIds": [
          "hola",
          "buenos-dias"
        ]
      },
      {
        "es": "Buenas tardes.",
        "en": "Good afternoon.",
        "rule": "Buenas tardes after noon, until evening.",
        "conceptIds": [
          "buenas-tardes"
        ]
      },
      {
        "es": "Perdón por llegar tarde.",
        "en": "Sorry for arriving late.",
        "rule": "Perdón is the short sorry. Disculpe is more careful.",
        "conceptIds": [
          "perdon"
        ]
      },
      {
        "es": "Agua, por favor.",
        "en": "Water, please.",
        "rule": "Por favor at the end of the request.",
        "conceptIds": [
          "por-favor"
        ]
      },
      {
        "es": "Claro.",
        "en": "Sure.",
        "rule": "Claro means of course. Claro que sí is warmer.",
        "conceptIds": [
          "claro"
        ]
      },
      {
        "es": "¡Qué genial!",
        "en": "That’s awesome!",
        "rule": "Genial is great, awesome. Qué genial.",
        "conceptIds": [
          "genial"
        ]
      },
      {
        "es": "Estoy seguro de que sí.",
        "en": "I’m sure the answer is yes.",
        "rule": "Estar seguro de que.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "¡Suerte hoy!",
        "en": "Good luck today!",
        "rule": "Suerte is the wish. Buena suerte also works.",
        "conceptIds": [
          "suerte"
        ]
      },
      {
        "es": "Adiós, nos vemos.",
        "en": "Bye, see you.",
        "rule": "Adiós is goodbye. Nos vemos is lighter.",
        "conceptIds": [
          "adios"
        ]
      },
      {
        "es": "Gracias. No hay de qué.",
        "en": "Thanks. Don’t mention it.",
        "rule": "No hay de qué answers gracias.",
        "conceptIds": [
          "gracias"
        ]
      },
      {
        "es": "¿Me ayudas, por favor?",
        "en": "Can you help me, please?",
        "rule": "Por favor after the request.",
        "conceptIds": [
          "por-favor",
          "ayudar"
        ]
      },
      {
        "es": "Claro que sí.",
        "en": "Of course.",
        "rule": "Claro que sí is a clear yes.",
        "conceptIds": [
          "claro"
        ]
      },
      {
        "es": "Oh, ¿sí?",
        "en": "Oh, really?",
        "rule": "Oh is a short reaction.",
        "conceptIds": [
          "oh"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Hola, ¿cómo estás?",
        "en": "Hi, how are you?",
        "rule": "Hola is informal and fine with almost anyone you already know.",
        "conceptIds": [
          "hola"
        ]
      },
      {
        "es": "Buenos días, señora.",
        "en": "Good morning, ma’am.",
        "rule": "Buenos días plus a title is the careful greeting.",
        "conceptIds": [
          "buenos-dias"
        ]
      },
      {
        "es": "Perdón, ¿dónde está el banco?",
        "en": "Excuse me, where’s the bank?",
        "rule": "Perdón can also open a question to a stranger.",
        "conceptIds": [
          "perdon"
        ]
      },
      {
        "es": "Un café, por favor.",
        "en": "A coffee, please.",
        "rule": "Por favor.",
        "conceptIds": [
          "por-favor"
        ]
      },
      {
        "es": "Suerte.",
        "en": "Good luck.",
        "rule": "Suerte alone is enough.",
        "conceptIds": [
          "suerte"
        ]
      },
      {
        "es": "Adiós.",
        "en": "Goodbye.",
        "rule": "Adiós.",
        "conceptIds": [
          "adios"
        ]
      },
      {
        "es": "Oh, qué bueno.",
        "en": "Oh, that’s good.",
        "rule": "Oh.",
        "conceptIds": [
          "oh"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Ves a un amigo en un café. Di «hola» y agrega dos frases.",
        "accept": [
          "Hola. ¿Cómo estás? ¿Quieres un café?",
          "Hola, amigo. ¿Todo bien? ¿Nos vemos el viernes?"
        ],
        "rule": "Use 'hola' to greet someone informally.",
        "conceptIds": [
          "hola"
        ]
      },
      {
        "prompt": "Es de mañana. Di «buenos días» y agrega dos frases.",
        "accept": [
          "Buenos días. ¿Cómo está? ¿Quiere un café?",
          "Buenos días a todos. ¿Todo bien? Yo estoy bien."
        ],
        "rule": "Use 'buenos días' to greet in the morning.",
        "conceptIds": [
          "buenos-dias"
        ]
      },
      {
        "prompt": "Es de tarde. Di «buenas tardes» y agrega dos frases.",
        "accept": [
          "Buenas tardes. ¿Cómo está? ¿Quiere agua?",
          "Buenas tardes a todos. ¿Todo bien? ¿Quieren un café?"
        ],
        "rule": "Use 'buenas tardes' to greet in the afternoon.",
        "conceptIds": [
          "buenas-tardes"
        ]
      },
      {
        "prompt": "No viste a alguien en la calle. Di «perdón» y agrega dos frases.",
        "accept": [
          "Perdón. No te vi. ¿Estás bien?",
          "Perdón. ¿Está bien? ¿Le ayudo?"
        ],
        "rule": "Use 'perdón' to apologize casually.",
        "conceptIds": [
          "perdon"
        ]
      },
      {
        "prompt": "Estás en una tienda. Pide ayuda con «por favor» y agrega dos frases.",
        "accept": [
          "¿Me ayudas, por favor? Quiero esto. ¿Cuánto cuesta?",
          "¿Me ayuda, por favor? Quiero agua. ¿Dónde está?"
        ],
        "rule": "Use 'por favor' to request politely.",
        "conceptIds": [
          "por-favor"
        ]
      },
      {
        "prompt": "Un amigo quiere ir al parque contigo. Di «claro» y agrega dos frases.",
        "accept": [
          "Claro. Vamos al parque. ¿A qué hora?",
          "Claro que sí. Yo puedo el viernes. ¿Y tú?"
        ],
        "rule": "Use 'claro' to agree to a request.",
        "conceptIds": [
          "claro"
        ]
      },
      {
        "prompt": "Un amigo quiere ir por un café el viernes. Di «genial» y agrega dos frases.",
        "accept": [
          "¡Genial! Sí, quiero ir. ¿A qué hora?",
          "¡Qué genial! Yo puedo el viernes. Nos vemos en el café."
        ],
        "rule": "Use 'genial' to express enthusiasm.",
        "conceptIds": [
          "genial"
        ]
      },
      {
        "prompt": "Un amigo te pregunta si puedes ir el viernes. Contesta con «seguro» y agrega dos frases.",
        "accept": [
          "Sí, estoy seguro de que puedo ir. Nos vemos el viernes. ¿A qué hora?",
          "Seguro que sí. Yo puedo ir. Nos vemos en el café."
        ],
        "rule": "Use 'seguro' to confirm certainty.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "prompt": "Tu hermana tiene un examen mañana. Di «suerte» y agrega dos frases.",
        "accept": [
          "¡Suerte mañana! Estoy seguro de que te va a ir bien. Nos vemos en casa.",
          "¡Buena suerte! Tú puedes. Nos vemos mañana."
        ],
        "rule": "Use 'suerte' to wish good luck.",
        "conceptIds": [
          "suerte"
        ]
      },
      {
        "prompt": "Ya te vas del café. Di «adiós» y agrega dos frases.",
        "accept": [
          "Adiós. Gracias por el café. Nos vemos el viernes.",
          "Adiós. Ya me voy a casa. Nos vemos mañana."
        ],
        "rule": "Use 'adiós' to say goodbye.",
        "conceptIds": [
          "adios"
        ]
      },
      {
        "prompt": "Un amigo te ayuda. Di «gracias» y agrega dos frases.",
        "accept": [
          "¡Gracias! Ya estoy bien. Nos vemos mañana.",
          "Muchas gracias. Yo te ayudo mañana. ¿Está bien?"
        ],
        "rule": "Use 'gracias' to express gratitude.",
        "conceptIds": [
          "gracias"
        ]
      },
      {
        "prompt": "Un amigo necesita ayuda. Usa «ayudar» y agrega dos frases.",
        "accept": [
          "Te ayudo. Estoy en casa. ¿Vienes?",
          "Nosotros te ayudamos. Podemos ir hoy. ¿A qué hora?"
        ],
        "rule": "Use 'ayudar' to offer assistance.",
        "conceptIds": [
          "ayudar"
        ]
      },
      {
        "prompt": "Un amigo te da una buena noticia. Usa «oh» en dos frases.",
        "accept": [
          "Oh, ¿sí? Oh, qué bueno.",
          "Oh, ¡qué genial! ¿En serio?"
        ],
        "rule": "Oh.",
        "conceptIds": [
          "oh"
        ]
      }
    ]
  },
  "6": {
    "dialogue": "En el café:\n—Con permiso, ¿me deja pasar?\n—Perdón, fue sin querer.\n—No pasa nada.\n—¿Le detengo la puerta?\n—Sí, gracias.\n—Adelante.\n—Disculpe, lo siento, llegué tarde.\n—No se preocupe.",
    "dialogueEn": "At the café:\n—Excuse me, can I get by?\n—Sorry, it was an accident.\n—It’s fine.\n—Do you want me to hold the door?\n—Yes, thanks.\n—Go ahead.\n—Excuse me. I’m sorry I’m late.\n—Don’t worry.",
    "grammarRule": "Con permiso is for passing or entering, before you do it. Perdón is a quick sorry after a bump or an interruption. Lo siento expresses regret. Disculpe is the polite usted form; disculpa is for tú.",
    "focusNotes": [
      "Con permiso is not an apology. Say it before you pass someone.",
      "If you bump someone, say perdón or disculpe. Use lo siento to express regret.",
      "¿Le detengo la puerta? is for usted. ¿Te detengo la puerta? is for tú. Adelante or pase lets the other person go first."
    ],
    "pairs": [
      {
        "es": "Con permiso, ¿me deja pasar?",
        "en": "Excuse me, can I get by?",
        "rule": "Con permiso before you pass. ¿Me deja pasar? asks them to let you through.",
        "conceptIds": [
          "con-permiso",
          "me-deja-pasar"
        ]
      },
      {
        "es": "Con permiso.",
        "en": "Excuse me. Coming through.",
        "rule": "Con permiso alone is enough when you need to get by.",
        "conceptIds": [
          "con-permiso"
        ]
      },
      {
        "es": "¿Puedo pasar?",
        "en": "Can I get by?",
        "rule": "¿Puedo pasar? asks to pass. Add con permiso to soften it.",
        "conceptIds": [
          "me-deja-pasar",
          "con-permiso"
        ]
      },
      {
        "es": "Perdón, no te vi.",
        "en": "Sorry, I didn’t see you.",
        "rule": "Perdón after a small bump. Te is for tú.",
        "conceptIds": [
          "perdon"
        ]
      },
      {
        "es": "Disculpe, no lo vi.",
        "en": "Excuse me, I didn’t see you.",
        "rule": "Disculpe is the usted form for a stranger.",
        "conceptIds": [
          "disculpe"
        ]
      },
      {
        "es": "Disculpa, ¿me dejas pasar?",
        "en": "Sorry, can you let me by?",
        "rule": "Disculpa is the tú form.",
        "conceptIds": [
          "disculpa",
          "me-deja-pasar"
        ]
      },
      {
        "es": "Lo siento, llegué tarde.",
        "en": "I’m sorry, I arrived late.",
        "rule": "Lo siento expresses regret and is stronger than perdón.",
        "conceptIds": [
          "lo-siento"
        ]
      },
      {
        "es": "Lo siento mucho.",
        "en": "I’m very sorry.",
        "rule": "Lo siento mucho when the other person was hurt or let down.",
        "conceptIds": [
          "lo-siento"
        ]
      },
      {
        "es": "¿Le detengo la puerta?",
        "en": "Do you want me to hold the door for you?",
        "rule": "¿Le detengo la puerta? is for usted. Detener la puerta means to hold the door.",
        "conceptIds": [
          "detener-puerta",
          "puerta"
        ]
      },
      {
        "es": "¿Te detengo la puerta?",
        "en": "Want me to hold the door?",
        "rule": "Use te when you’re talking to someone you call tú.",
        "conceptIds": [
          "detener-puerta"
        ]
      },
      {
        "es": "Adelante.",
        "en": "Go ahead.",
        "rule": "Adelante lets the other person go first.",
        "conceptIds": [
          "adelante"
        ]
      },
      {
        "es": "Pase usted.",
        "en": "After you.",
        "rule": "Pase usted is the polite usted form. Después de usted also works.",
        "conceptIds": [
          "pase-usted",
          "adelante"
        ]
      },
      {
        "es": "No pasa nada.",
        "en": "It’s fine. No harm done.",
        "rule": "No pasa nada answers a small sorry.",
        "conceptIds": [
          "no-pasa-nada"
        ]
      },
      {
        "es": "Fue sin querer.",
        "en": "It was an accident.",
        "rule": "Sin querer means you did not mean to.",
        "conceptIds": [
          "fue-sin-querer"
        ]
      },
      {
        "es": "Cuidado.",
        "en": "Careful.",
        "rule": "Cuidado warns someone to watch out.",
        "conceptIds": [
          "cuidado"
        ]
      },
      {
        "es": "No se preocupe.",
        "en": "Don’t worry.",
        "rule": "No se preocupe is usted. No te preocupes is tú.",
        "conceptIds": [
          "no-se-preocupe"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Con permiso, vamos a pasar.",
        "en": "Excuse us, we’re coming through.",
        "rule": "Con permiso works before you pass, whether you’re alone or with others.",
        "conceptIds": [
          "con-permiso"
        ]
      },
      {
        "es": "Perdón, fue sin querer.",
        "en": "Sorry, it was an accident.",
        "rule": "Perdón for the bump. Sin querer says you did not mean it.",
        "conceptIds": [
          "perdon",
          "fue-sin-querer"
        ]
      },
      {
        "es": "Lo siento, no pude ir.",
        "en": "I’m sorry, I couldn’t go.",
        "rule": "Use lo siento to say you regret what happened.",
        "conceptIds": [
          "lo-siento"
        ]
      },
      {
        "es": "Disculpe, ¿me deja pasar?",
        "en": "Excuse me, can I get by?",
        "rule": "Disculpe + the request, with a stranger.",
        "conceptIds": [
          "disculpe",
          "me-deja-pasar"
        ]
      },
      {
        "es": "¿Le detengo la puerta?",
        "en": "Shall I hold the door for you?",
        "rule": "Le for usted.",
        "conceptIds": [
          "detener-puerta"
        ]
      },
      {
        "es": "Después de usted.",
        "en": "After you.",
        "rule": "Después de usted lets the other person go first.",
        "conceptIds": [
          "despues-de-usted",
          "adelante"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en un café y quieres pasar. Usa «con permiso» en dos oraciones.",
        "accept": [
          "Con permiso. Voy al baño.",
          "Con permiso, ¿puedo pasar? Gracias."
        ],
        "rule": "Use 'con permiso' to ask to pass someone.",
        "conceptIds": [
          "con-permiso"
        ]
      },
      {
        "prompt": "Quieres pasar, pero hay una persona en la puerta. Usa «¿me deja pasar?» en dos oraciones.",
        "accept": [
          "¿Me deja pasar, por favor? Gracias.",
          "Disculpe. ¿Me deja pasar?"
        ],
        "rule": "Ask '¿me deja pasar?' to request someone to let you through.",
        "conceptIds": [
          "me-deja-pasar"
        ]
      },
      {
        "prompt": "Estás en un café y chocas con un amigo. Usa «perdón» en dos oraciones.",
        "accept": [
          "Perdón, no te vi. ¿Estás bien?",
          "Perdón. Fue sin querer."
        ],
        "rule": "Use 'perdón' for small accidental bumps.",
        "conceptIds": [
          "perdon"
        ]
      },
      {
        "prompt": "Llegaste tarde al café y tu amigo te espera. Usa «lo siento» en dos oraciones.",
        "accept": [
          "Lo siento, llegué tarde. Gracias por esperar.",
          "Lo siento mucho. ¿Estás bien?"
        ],
        "rule": "Use 'lo siento' for sincere apologies.",
        "conceptIds": [
          "lo-siento"
        ]
      },
      {
        "prompt": "Estás en un café y no sabes dónde está el baño. Usa «disculpe» en dos oraciones.",
        "accept": [
          "Disculpe, ¿dónde está el baño? Gracias.",
          "Disculpe. ¿Me puede decir dónde está el baño?"
        ],
        "rule": "Use 'disculpe' to politely get a stranger's attention.",
        "conceptIds": [
          "disculpe"
        ]
      },
      {
        "prompt": "Tu amigo está hablando y tú empiezas a hablar. Usa «disculpa» en dos oraciones.",
        "accept": [
          "Disculpa. ¿Qué decías?",
          "Disculpa, sigue. Te escucho."
        ],
        "rule": "Use 'disculpa' for informal apologies.",
        "conceptIds": [
          "disculpa"
        ]
      },
      {
        "prompt": "Una persona va a pasar por la puerta. Usa «¿le detengo la puerta?» en dos oraciones.",
        "accept": [
          "¿Le detengo la puerta? Pase usted.",
          "Hola, buenos días. ¿Le detengo la puerta?"
        ],
        "rule": "Offer to hold the door with '¿le detengo la puerta?'.",
        "conceptIds": [
          "detener-puerta"
        ]
      },
      {
        "prompt": "Estás en la puerta del café. Quieres que otra persona pase primero. Usa «adelante» en dos oraciones.",
        "accept": [
          "Adelante. Pase usted primero.",
          "Adelante, por favor. Yo puedo esperar."
        ],
        "rule": "Use 'adelante' to let someone go first.",
        "conceptIds": [
          "adelante"
        ]
      },
      {
        "prompt": "Tú y otra persona llegan a la puerta del banco. Quieres que la otra persona pase primero. Usa «pase usted» en dos oraciones.",
        "accept": [
          "Pase usted. Yo puedo esperar.",
          "Pase usted primero, por favor. Adelante."
        ],
        "rule": "Use 'pase usted' to be courteous and let someone go first.",
        "conceptIds": [
          "pase-usted"
        ]
      },
      {
        "prompt": "Estás en la puerta y prefieres pasar después. Usa «después de usted» en dos oraciones.",
        "accept": [
          "Después de usted. Yo puedo esperar.",
          "No, después de usted. Pase, por favor."
        ],
        "rule": "Use 'después de usted' to let someone pass first.",
        "conceptIds": [
          "despues-de-usted"
        ]
      },
      {
        "prompt": "Tu amigo dice «perdón» y tú estás bien. Usa «no pasa nada» en dos oraciones.",
        "accept": [
          "No pasa nada, no te preocupes. Estoy bien.",
          "No pasa nada. Todo está bien."
        ],
        "rule": "Use 'no pasa nada' to say it's fine.",
        "conceptIds": [
          "no-pasa-nada"
        ]
      },
      {
        "prompt": "Chocas con un amigo al pasar por la puerta. Usa «fue sin querer» en dos oraciones.",
        "accept": [
          "Perdón, fue sin querer. ¿Estás bien?",
          "Lo siento. Fue sin querer."
        ],
        "rule": "Explain an accident with 'fue sin querer'.",
        "conceptIds": [
          "fue-sin-querer"
        ]
      },
      {
        "prompt": "Tu amigo no ve el agua en el piso. Usa «cuidado» en dos oraciones.",
        "accept": [
          "¡Cuidado! Hay agua en el piso.",
          "Cuidado con el agua. Está aquí."
        ],
        "rule": "Warn someone with 'cuidado'.",
        "conceptIds": [
          "cuidado"
        ]
      },
      {
        "prompt": "En un café, una persona dice «perdón». No hay problema. Usa «no se preocupe» en dos oraciones.",
        "accept": [
          "No se preocupe. Fue sin querer.",
          "No se preocupe. Todo está bien."
        ],
        "rule": "Use 'no se preocupe' to reassure someone.",
        "conceptIds": [
          "no-se-preocupe"
        ]
      },
      {
        "prompt": "Estás en un café y quieres saber qué puerta puedes usar para salir. Usa «puerta» en dos oraciones.",
        "accept": [
          "Disculpe, ¿puedo salir por esta puerta? Gracias.",
          "Quiero salir. ¿Qué puerta puedo usar?"
        ],
        "rule": "Ask about a door using 'puerta'.",
        "conceptIds": [
          "puerta"
        ]
      }
    ]
  },
  "7": {
    "dialogue": "Dime qué pasó. Mira, no encuentro las llaves. Escucha: las dejé en la mesa. Entra y busca en la cocina. Yo pongo el agua. Si no aparecen, te ayudo a comprar otras. Luego comemos.",
    "dialogueEn": "Tell me what happened. Look, I can’t find the keys. Listen: I left them on the table. Go in and look in the kitchen. I’ll put the water on. If they don’t turn up, I’ll help you buy others. Then we eat.",
    "grammarRule": "These verbs carry everyday talk: decir, mirar, escuchar, encontrar, entrar, poner, buscar, ayudar, comprar, comer. Each one also has infinitive, past, future, conditional, gerund, participle, subjunctive, and command forms.",
    "focusNotes": [
      "Buscar already means to look for. Do not add para: busco las llaves.",
      "Entrar a is the Mexican form: entro a la cocina.",
      "Ayudar a + person: te ayudo. Ayudar a + infinitive: te ayudo a buscar."
    ],
    "pairs": [
      {
        "es": "Dime qué pasó.",
        "en": "Tell me what happened.",
        "rule": "Decir: digo, dices, dice. Dime is the tú command.",
        "conceptIds": [
          "decir"
        ]
      },
      {
        "es": "Mira, no encuentro las llaves.",
        "en": "Look, I can’t find the keys.",
        "rule": "Mirar is to look at. Encontrar is to find.",
        "conceptIds": [
          "mirar",
          "encontrar"
        ]
      },
      {
        "es": "Escucha un momento.",
        "en": "Listen for a moment.",
        "rule": "Escuchar is to listen. Oír is to hear.",
        "conceptIds": [
          "escuchar"
        ]
      },
      {
        "es": "Entra a la cocina.",
        "en": "Go into the kitchen.",
        "rule": "Entrar a, not entrar en, in everyday Mexican Spanish.",
        "conceptIds": [
          "entrar"
        ]
      },
      {
        "es": "Busca en la cocina.",
        "en": "Look in the kitchen.",
        "rule": "Buscar + the thing. No para.",
        "conceptIds": [
          "buscar"
        ]
      },
      {
        "es": "Yo pongo el agua.",
        "en": "I’ll put the water on.",
        "rule": "Poner: pongo, pones, pone. Puse in the past.",
        "conceptIds": [
          "poner"
        ]
      },
      {
        "es": "Te ayudo a buscar.",
        "en": "I’ll help you look.",
        "rule": "Ayudar a + infinitive.",
        "conceptIds": [
          "ayudar",
          "buscar"
        ]
      },
      {
        "es": "Hay que comprar otras.",
        "en": "We have to buy others.",
        "rule": "Comprar.",
        "conceptIds": [
          "comprar"
        ]
      },
      {
        "es": "Luego comemos.",
        "en": "Then we eat.",
        "rule": "Comer: como, comes, come.",
        "conceptIds": [
          "comer"
        ]
      },
      {
        "es": "No encuentro el teléfono.",
        "en": "I can’t find the phone.",
        "rule": "Encontrar: encuentro, encuentras. The stem changes.",
        "conceptIds": [
          "encontrar"
        ]
      },
      {
        "es": "¿Qué dices?",
        "en": "What are you saying?",
        "rule": "Dices is decir, not a form of dar.",
        "conceptIds": [
          "decir"
        ]
      },
      {
        "es": "Ponlo en la mesa.",
        "en": "Put it on the table.",
        "rule": "Pon is the tú command of poner. Ponlo.",
        "conceptIds": [
          "poner"
        ]
      },
      {
        "es": "Quiero decir la verdad.",
        "en": "I want to tell the truth.",
        "rule": "Infinitive decir.",
        "conceptIds": [
          "decir-infinitive"
        ]
      },
      {
        "es": "Ayer dije la verdad.",
        "en": "Yesterday I told the truth.",
        "rule": "dije is the preterite.",
        "conceptIds": [
          "decir-preterite"
        ]
      },
      {
        "es": "Antes decía la verdad.",
        "en": "I used to tell the truth.",
        "rule": "decía is the imperfect.",
        "conceptIds": [
          "decir-imperfect"
        ]
      },
      {
        "es": "Mañana diré la verdad.",
        "en": "Tomorrow I’ll tell the truth.",
        "rule": "diré is the future.",
        "conceptIds": [
          "decir-future"
        ]
      },
      {
        "es": "Yo diría la verdad.",
        "en": "I would tell the truth.",
        "rule": "diría is the conditional.",
        "conceptIds": [
          "decir-conditional"
        ]
      },
      {
        "es": "Estoy diciendo la verdad.",
        "en": "I’m saying the truth.",
        "rule": "diciendo is the gerund.",
        "conceptIds": [
          "decir-gerund"
        ]
      },
      {
        "es": "Ya he dicho la verdad.",
        "en": "I’ve already told the truth.",
        "rule": "dicho is the participle.",
        "conceptIds": [
          "decir-participle"
        ]
      },
      {
        "es": "Quiero que digas la verdad.",
        "en": "I want you to tell the truth.",
        "rule": "diga is the present subjunctive.",
        "conceptIds": [
          "decir-subjunctive"
        ]
      },
      {
        "es": "Si dijera la verdad, te avisaría.",
        "en": "If I told the truth, I would let you know.",
        "rule": "dijera is the imperfect subjunctive.",
        "conceptIds": [
          "decir-imperfect-subjunctive"
        ]
      },
      {
        "es": "Di la verdad.",
        "en": "Tell the truth.",
        "rule": "Tú command di. Negative no digas.",
        "conceptIds": [
          "decir-commands"
        ]
      },
      {
        "es": "Quiero mirar el mapa.",
        "en": "I want to look at the map.",
        "rule": "Infinitive mirar.",
        "conceptIds": [
          "mirar-infinitive"
        ]
      },
      {
        "es": "Ayer miré el mapa.",
        "en": "Yesterday I looked at the map.",
        "rule": "miré is the preterite.",
        "conceptIds": [
          "mirar-preterite"
        ]
      },
      {
        "es": "Antes miraba el mapa.",
        "en": "I used to look at the map.",
        "rule": "miraba is the imperfect.",
        "conceptIds": [
          "mirar-imperfect"
        ]
      },
      {
        "es": "Mañana miraré el mapa.",
        "en": "Tomorrow I’ll look at the map.",
        "rule": "miraré is the future.",
        "conceptIds": [
          "mirar-future"
        ]
      },
      {
        "es": "Yo miraría el mapa.",
        "en": "I would look at the map.",
        "rule": "miraría is the conditional.",
        "conceptIds": [
          "mirar-conditional"
        ]
      },
      {
        "es": "Estoy mirando el mapa.",
        "en": "I’m looking at the map.",
        "rule": "mirando is the gerund.",
        "conceptIds": [
          "mirar-gerund"
        ]
      },
      {
        "es": "Ya he mirado el mapa.",
        "en": "I’ve already looked at the map.",
        "rule": "mirado is the participle.",
        "conceptIds": [
          "mirar-participle"
        ]
      },
      {
        "es": "Quiero que mires el mapa.",
        "en": "I want you to look at the map.",
        "rule": "mire is the present subjunctive.",
        "conceptIds": [
          "mirar-subjunctive"
        ]
      },
      {
        "es": "Si mirara el mapa, te avisaría.",
        "en": "If I looked at the map, I would let you know.",
        "rule": "mirara is the imperfect subjunctive.",
        "conceptIds": [
          "mirar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Mira el mapa.",
        "en": "Look at the map.",
        "rule": "Tú command mira. Negative no mires.",
        "conceptIds": [
          "mirar-commands"
        ]
      },
      {
        "es": "Quiero encontrar las llaves.",
        "en": "I want to find the keys.",
        "rule": "Infinitive encontrar.",
        "conceptIds": [
          "encontrar-infinitive"
        ]
      },
      {
        "es": "Ayer encontré las llaves.",
        "en": "Yesterday I found the keys.",
        "rule": "encontré is the preterite.",
        "conceptIds": [
          "encontrar-preterite"
        ]
      },
      {
        "es": "Antes encontraba las llaves.",
        "en": "I used to find the keys.",
        "rule": "encontraba is the imperfect.",
        "conceptIds": [
          "encontrar-imperfect"
        ]
      },
      {
        "es": "Mañana encontraré las llaves.",
        "en": "Tomorrow I’ll find the keys.",
        "rule": "encontraré is the future.",
        "conceptIds": [
          "encontrar-future"
        ]
      },
      {
        "es": "Yo encontraría las llaves.",
        "en": "I would find the keys.",
        "rule": "encontraría is the conditional.",
        "conceptIds": [
          "encontrar-conditional"
        ]
      },
      {
        "es": "Estoy encontrando las llaves.",
        "en": "I’m finding the keys.",
        "rule": "encontrando is the gerund.",
        "conceptIds": [
          "encontrar-gerund"
        ]
      },
      {
        "es": "Ya he encontrado las llaves.",
        "en": "I’ve already found the keys.",
        "rule": "encontrado is the participle.",
        "conceptIds": [
          "encontrar-participle"
        ]
      },
      {
        "es": "Quiero que encuentres las llaves.",
        "en": "I want you to find the keys.",
        "rule": "encuentre is the present subjunctive.",
        "conceptIds": [
          "encontrar-subjunctive"
        ]
      },
      {
        "es": "Si encontrara las llaves, te avisaría.",
        "en": "If I found the keys, I would let you know.",
        "rule": "encontrara is the imperfect subjunctive.",
        "conceptIds": [
          "encontrar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Encuentra las llaves.",
        "en": "Find the keys.",
        "rule": "Tú command encuentra. Negative no encuentres.",
        "conceptIds": [
          "encontrar-commands"
        ]
      },
      {
        "es": "Quiero escuchar esto.",
        "en": "I want to listen to this.",
        "rule": "Infinitive escuchar.",
        "conceptIds": [
          "escuchar-infinitive"
        ]
      },
      {
        "es": "Ayer escuché esto.",
        "en": "Yesterday I listened to this.",
        "rule": "escuché is the preterite.",
        "conceptIds": [
          "escuchar-preterite"
        ]
      },
      {
        "es": "Antes escuchaba esto.",
        "en": "I used to listen to this.",
        "rule": "escuchaba is the imperfect.",
        "conceptIds": [
          "escuchar-imperfect"
        ]
      },
      {
        "es": "Mañana escucharé esto.",
        "en": "Tomorrow I’ll listen to this.",
        "rule": "escucharé is the future.",
        "conceptIds": [
          "escuchar-future"
        ]
      },
      {
        "es": "Yo escucharía esto.",
        "en": "I would listen to this.",
        "rule": "escucharía is the conditional.",
        "conceptIds": [
          "escuchar-conditional"
        ]
      },
      {
        "es": "Estoy escuchando esto.",
        "en": "I’m listening to this.",
        "rule": "escuchando is the gerund.",
        "conceptIds": [
          "escuchar-gerund"
        ]
      },
      {
        "es": "Ya he escuchado esto.",
        "en": "I’ve already listened to this.",
        "rule": "escuchado is the participle.",
        "conceptIds": [
          "escuchar-participle"
        ]
      },
      {
        "es": "Quiero que escuches esto.",
        "en": "I want you to listen to this.",
        "rule": "escuche is the present subjunctive.",
        "conceptIds": [
          "escuchar-subjunctive"
        ]
      },
      {
        "es": "Si escuchara esto, te avisaría.",
        "en": "If I listened to this, I would let you know.",
        "rule": "escuchara is the imperfect subjunctive.",
        "conceptIds": [
          "escuchar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Escucha esto.",
        "en": "Listen to this.",
        "rule": "Tú command escucha. Negative no escuches.",
        "conceptIds": [
          "escuchar-commands"
        ]
      },
      {
        "es": "Quiero entrar a la cocina.",
        "en": "I want to go into the kitchen.",
        "rule": "Infinitive entrar.",
        "conceptIds": [
          "entrar-infinitive"
        ]
      },
      {
        "es": "Ayer entré a la cocina.",
        "en": "Yesterday I went into the kitchen.",
        "rule": "entré is the preterite.",
        "conceptIds": [
          "entrar-preterite"
        ]
      },
      {
        "es": "Antes entraba a la cocina.",
        "en": "I used to go into the kitchen.",
        "rule": "entraba is the imperfect.",
        "conceptIds": [
          "entrar-imperfect"
        ]
      },
      {
        "es": "Mañana entraré a la cocina.",
        "en": "Tomorrow I’ll go into the kitchen.",
        "rule": "entraré is the future.",
        "conceptIds": [
          "entrar-future"
        ]
      },
      {
        "es": "Yo entraría a la cocina.",
        "en": "I would go into the kitchen.",
        "rule": "entraría is the conditional.",
        "conceptIds": [
          "entrar-conditional"
        ]
      },
      {
        "es": "Estoy entrando a la cocina.",
        "en": "I’m going into the kitchen.",
        "rule": "entrando is the gerund.",
        "conceptIds": [
          "entrar-gerund"
        ]
      },
      {
        "es": "Ya he entrado a la cocina.",
        "en": "I’ve already gone into the kitchen.",
        "rule": "entrado is the participle.",
        "conceptIds": [
          "entrar-participle"
        ]
      },
      {
        "es": "Quiero que entres a la cocina.",
        "en": "I want you to go into the kitchen.",
        "rule": "entre is the present subjunctive.",
        "conceptIds": [
          "entrar-subjunctive"
        ]
      },
      {
        "es": "Si entrara a la cocina, te avisaría.",
        "en": "If I went into the kitchen, I would let you know.",
        "rule": "entrara is the imperfect subjunctive.",
        "conceptIds": [
          "entrar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Entra a la cocina.",
        "en": "Go into the kitchen.",
        "rule": "Tú command entra. Negative no entres.",
        "conceptIds": [
          "entrar-commands"
        ]
      },
      {
        "es": "Quiero buscar el celular.",
        "en": "I want to look for the cell phone.",
        "rule": "Infinitive buscar.",
        "conceptIds": [
          "buscar-infinitive"
        ]
      },
      {
        "es": "Ayer busqué el celular.",
        "en": "Yesterday I looked for the cell phone.",
        "rule": "busqué is the preterite.",
        "conceptIds": [
          "buscar-preterite"
        ]
      },
      {
        "es": "Antes buscaba el celular.",
        "en": "I used to look for the cell phone.",
        "rule": "buscaba is the imperfect.",
        "conceptIds": [
          "buscar-imperfect"
        ]
      },
      {
        "es": "Mañana buscaré el celular.",
        "en": "Tomorrow I’ll look for the cell phone.",
        "rule": "buscaré is the future.",
        "conceptIds": [
          "buscar-future"
        ]
      },
      {
        "es": "Yo buscaría el celular.",
        "en": "I would look for the cell phone.",
        "rule": "buscaría is the conditional.",
        "conceptIds": [
          "buscar-conditional"
        ]
      },
      {
        "es": "Estoy buscando el celular.",
        "en": "I’m looking for the cell phone.",
        "rule": "buscando is the gerund.",
        "conceptIds": [
          "buscar-gerund"
        ]
      },
      {
        "es": "Ya he buscado el celular.",
        "en": "I’ve already looked for the cell phone.",
        "rule": "buscado is the participle.",
        "conceptIds": [
          "buscar-participle"
        ]
      },
      {
        "es": "Quiero que busques el celular.",
        "en": "I want you to look for the cell phone.",
        "rule": "busque is the present subjunctive.",
        "conceptIds": [
          "buscar-subjunctive"
        ]
      },
      {
        "es": "Si buscara el celular, te avisaría.",
        "en": "If I looked for the cell phone, I would let you know.",
        "rule": "buscara is the imperfect subjunctive.",
        "conceptIds": [
          "buscar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Busca el celular.",
        "en": "Look for the cell phone.",
        "rule": "Tú command busca. Negative no busques.",
        "conceptIds": [
          "buscar-commands"
        ]
      },
      {
        "es": "Quiero poner las llaves aquí.",
        "en": "I want to put the keys here.",
        "rule": "Infinitive poner.",
        "conceptIds": [
          "poner-infinitive"
        ]
      },
      {
        "es": "Ayer puse las llaves aquí.",
        "en": "Yesterday I put the keys here.",
        "rule": "puse is the preterite.",
        "conceptIds": [
          "poner-preterite"
        ]
      },
      {
        "es": "Antes ponía las llaves aquí.",
        "en": "I used to put the keys here.",
        "rule": "ponía is the imperfect.",
        "conceptIds": [
          "poner-imperfect"
        ]
      },
      {
        "es": "Mañana pondré las llaves aquí.",
        "en": "Tomorrow I’ll put the keys here.",
        "rule": "pondré is the future.",
        "conceptIds": [
          "poner-future"
        ]
      },
      {
        "es": "Yo pondría las llaves aquí.",
        "en": "I would put the keys here.",
        "rule": "pondría is the conditional.",
        "conceptIds": [
          "poner-conditional"
        ]
      },
      {
        "es": "Estoy poniendo las llaves aquí.",
        "en": "I’m putting the keys here.",
        "rule": "poniendo is the gerund.",
        "conceptIds": [
          "poner-gerund"
        ]
      },
      {
        "es": "Ya he puesto las llaves aquí.",
        "en": "I’ve already put the keys here.",
        "rule": "puesto is the participle.",
        "conceptIds": [
          "poner-participle"
        ]
      },
      {
        "es": "Quiero que pongas las llaves aquí.",
        "en": "I want you to put the keys here.",
        "rule": "ponga is the present subjunctive.",
        "conceptIds": [
          "poner-subjunctive"
        ]
      },
      {
        "es": "Si pusiera las llaves aquí, te avisaría.",
        "en": "If I put the keys here, I would let you know.",
        "rule": "pusiera is the imperfect subjunctive.",
        "conceptIds": [
          "poner-imperfect-subjunctive"
        ]
      },
      {
        "es": "Pon las llaves aquí.",
        "en": "Put the keys here.",
        "rule": "Tú command pon. Negative no pongas.",
        "conceptIds": [
          "poner-commands"
        ]
      },
      {
        "es": "Quiero ayudar a tu hermana.",
        "en": "I want to help your sister.",
        "rule": "Infinitive ayudar.",
        "conceptIds": [
          "ayudar-infinitive"
        ]
      },
      {
        "es": "Ayer ayudé a tu hermana.",
        "en": "Yesterday I helped your sister.",
        "rule": "ayudé is the preterite.",
        "conceptIds": [
          "ayudar-preterite"
        ]
      },
      {
        "es": "Antes ayudaba a tu hermana.",
        "en": "I used to help your sister.",
        "rule": "ayudaba is the imperfect.",
        "conceptIds": [
          "ayudar-imperfect"
        ]
      },
      {
        "es": "Mañana ayudaré a tu hermana.",
        "en": "Tomorrow I’ll help your sister.",
        "rule": "ayudaré is the future.",
        "conceptIds": [
          "ayudar-future"
        ]
      },
      {
        "es": "Yo ayudaría a tu hermana.",
        "en": "I would help your sister.",
        "rule": "ayudaría is the conditional.",
        "conceptIds": [
          "ayudar-conditional"
        ]
      },
      {
        "es": "Estoy ayudando a tu hermana.",
        "en": "I’m helping your sister.",
        "rule": "ayudando is the gerund.",
        "conceptIds": [
          "ayudar-gerund"
        ]
      },
      {
        "es": "Ya he ayudado a tu hermana.",
        "en": "I’ve already helped your sister.",
        "rule": "ayudado is the participle.",
        "conceptIds": [
          "ayudar-participle"
        ]
      },
      {
        "es": "Quiero que ayudes a tu hermana.",
        "en": "I want you to help your sister.",
        "rule": "ayude is the present subjunctive.",
        "conceptIds": [
          "ayudar-subjunctive"
        ]
      },
      {
        "es": "Si ayudara a tu hermana, te avisaría.",
        "en": "If I helped your sister, I would let you know.",
        "rule": "ayudara is the imperfect subjunctive.",
        "conceptIds": [
          "ayudar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Ayuda a tu hermana.",
        "en": "Help your sister.",
        "rule": "Tú command ayuda. Negative no ayudes.",
        "conceptIds": [
          "ayudar-commands"
        ]
      },
      {
        "es": "Quiero comprar pan.",
        "en": "I want to buy bread.",
        "rule": "Infinitive comprar.",
        "conceptIds": [
          "comprar-infinitive"
        ]
      },
      {
        "es": "Ayer compré pan.",
        "en": "Yesterday I bought bread.",
        "rule": "compré is the preterite.",
        "conceptIds": [
          "comprar-preterite"
        ]
      },
      {
        "es": "Antes compraba pan.",
        "en": "I used to buy bread.",
        "rule": "compraba is the imperfect.",
        "conceptIds": [
          "comprar-imperfect"
        ]
      },
      {
        "es": "Mañana compraré pan.",
        "en": "Tomorrow I’ll buy bread.",
        "rule": "compraré is the future.",
        "conceptIds": [
          "comprar-future"
        ]
      },
      {
        "es": "Yo compraría pan.",
        "en": "I would buy bread.",
        "rule": "compraría is the conditional.",
        "conceptIds": [
          "comprar-conditional"
        ]
      },
      {
        "es": "Estoy comprando pan.",
        "en": "I’m buying bread.",
        "rule": "comprando is the gerund.",
        "conceptIds": [
          "comprar-gerund"
        ]
      },
      {
        "es": "Ya he comprado pan.",
        "en": "I’ve already bought bread.",
        "rule": "comprado is the participle.",
        "conceptIds": [
          "comprar-participle"
        ]
      },
      {
        "es": "Quiero que compres pan.",
        "en": "I want you to buy bread.",
        "rule": "compre is the present subjunctive.",
        "conceptIds": [
          "comprar-subjunctive"
        ]
      },
      {
        "es": "Si comprara pan, te avisaría.",
        "en": "If I bought bread, I would let you know.",
        "rule": "comprara is the imperfect subjunctive.",
        "conceptIds": [
          "comprar-imperfect-subjunctive"
        ]
      },
      {
        "es": "Compra pan.",
        "en": "Buy bread.",
        "rule": "Tú command compra. Negative no compres.",
        "conceptIds": [
          "comprar-commands"
        ]
      },
      {
        "es": "Quiero comer en casa.",
        "en": "I want to eat at home.",
        "rule": "Infinitive comer.",
        "conceptIds": [
          "comer-infinitive"
        ]
      },
      {
        "es": "Ayer comí en casa.",
        "en": "Yesterday I ate at home.",
        "rule": "comí is the preterite.",
        "conceptIds": [
          "comer-preterite"
        ]
      },
      {
        "es": "Antes comía en casa.",
        "en": "I used to eat at home.",
        "rule": "comía is the imperfect.",
        "conceptIds": [
          "comer-imperfect"
        ]
      },
      {
        "es": "Mañana comeré en casa.",
        "en": "Tomorrow I’ll eat at home.",
        "rule": "comeré is the future.",
        "conceptIds": [
          "comer-future"
        ]
      },
      {
        "es": "Yo comería en casa.",
        "en": "I would eat at home.",
        "rule": "comería is the conditional.",
        "conceptIds": [
          "comer-conditional"
        ]
      },
      {
        "es": "Estoy comiendo en casa.",
        "en": "I’m eating at home.",
        "rule": "comiendo is the gerund.",
        "conceptIds": [
          "comer-gerund"
        ]
      },
      {
        "es": "Ya he comido en casa.",
        "en": "I’ve already eaten at home.",
        "rule": "comido is the participle.",
        "conceptIds": [
          "comer-participle"
        ]
      },
      {
        "es": "Quiero que comas en casa.",
        "en": "I want you to eat at home.",
        "rule": "coma is the present subjunctive.",
        "conceptIds": [
          "comer-subjunctive"
        ]
      },
      {
        "es": "Si comiera en casa, te avisaría.",
        "en": "If I ate at home, I would let you know.",
        "rule": "comiera is the imperfect subjunctive.",
        "conceptIds": [
          "comer-imperfect-subjunctive"
        ]
      },
      {
        "es": "Come en casa.",
        "en": "Eat at home.",
        "rule": "Tú command come. Negative no comas.",
        "conceptIds": [
          "comer-commands"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Digo la verdad.",
        "en": "I tell the truth.",
        "rule": "Digo, not deco.",
        "conceptIds": [
          "decir"
        ]
      },
      {
        "es": "Pongo las llaves aquí.",
        "en": "I put the keys here.",
        "rule": "Pongo.",
        "conceptIds": [
          "poner"
        ]
      },
      {
        "es": "Busco un departamento.",
        "en": "I’m looking for an apartment.",
        "rule": "Buscar, no buscar para.",
        "conceptIds": [
          "buscar"
        ]
      },
      {
        "es": "Entro a la oficina a las nueve.",
        "en": "I go into the office at nine.",
        "rule": "Entrar a.",
        "conceptIds": [
          "entrar"
        ]
      },
      {
        "es": "Te ayudo a cocinar.",
        "en": "I’ll help you cook.",
        "rule": "Ayudar a + infinitive.",
        "conceptIds": [
          "ayudar"
        ]
      },
      {
        "es": "Como en casa.",
        "en": "I eat at home.",
        "rule": "Como is comer, I eat.",
        "conceptIds": [
          "comer"
        ]
      },
      {
        "es": "Es fácil decir la verdad.",
        "en": "It’s easy to tell the truth.",
        "rule": "Infinitive decir.",
        "conceptIds": [
          "decir-infinitive"
        ]
      },
      {
        "es": "En la mañana dije la verdad.",
        "en": "In the morning I told the truth.",
        "rule": "dije is the preterite.",
        "conceptIds": [
          "decir-preterite"
        ]
      },
      {
        "es": "Siempre decía la verdad.",
        "en": "I always used to tell the truth.",
        "rule": "decía is the imperfect.",
        "conceptIds": [
          "decir-imperfect"
        ]
      },
      {
        "es": "Luego diré la verdad.",
        "en": "Later I’ll tell the truth.",
        "rule": "diré is the future.",
        "conceptIds": [
          "decir-future"
        ]
      },
      {
        "es": "Diría la verdad si pudiera.",
        "en": "I would tell the truth if I could.",
        "rule": "diría is the conditional.",
        "conceptIds": [
          "decir-conditional"
        ]
      },
      {
        "es": "Sigo diciendo la verdad.",
        "en": "I’m still saying the truth.",
        "rule": "diciendo is the gerund.",
        "conceptIds": [
          "decir-gerund"
        ]
      },
      {
        "es": "Hoy he dicho la verdad.",
        "en": "Today I’ve told the truth.",
        "rule": "dicho is the participle.",
        "conceptIds": [
          "decir-participle"
        ]
      },
      {
        "es": "Cuando diga la verdad, te aviso.",
        "en": "When I tell the truth, I’ll let you know.",
        "rule": "diga is the present subjunctive.",
        "conceptIds": [
          "decir-subjunctive"
        ]
      },
      {
        "es": "Si dijeras la verdad, sería más fácil.",
        "en": "If you told the truth, it would be easier.",
        "rule": "dijera is the imperfect subjunctive.",
        "conceptIds": [
          "decir-imperfect-subjunctive"
        ]
      },
      {
        "es": "No digas la verdad.",
        "en": "Don’t tell the truth.",
        "rule": "Tú command di. Negative no digas.",
        "conceptIds": [
          "decir-commands"
        ]
      },
      {
        "es": "Es fácil mirar el mapa.",
        "en": "It’s easy to look at the map.",
        "rule": "Infinitive mirar.",
        "conceptIds": [
          "mirar-infinitive"
        ]
      },
      {
        "es": "En la mañana miré el mapa.",
        "en": "In the morning I looked at the map.",
        "rule": "miré is the preterite.",
        "conceptIds": [
          "mirar-preterite"
        ]
      },
      {
        "es": "Siempre miraba el mapa.",
        "en": "I always used to look at the map.",
        "rule": "miraba is the imperfect.",
        "conceptIds": [
          "mirar-imperfect"
        ]
      },
      {
        "es": "Luego miraré el mapa.",
        "en": "Later I’ll look at the map.",
        "rule": "miraré is the future.",
        "conceptIds": [
          "mirar-future"
        ]
      },
      {
        "es": "Miraría el mapa si pudiera.",
        "en": "I would look at the map if I could.",
        "rule": "miraría is the conditional.",
        "conceptIds": [
          "mirar-conditional"
        ]
      },
      {
        "es": "Sigo mirando el mapa.",
        "en": "I’m still looking at the map.",
        "rule": "mirando is the gerund.",
        "conceptIds": [
          "mirar-gerund"
        ]
      },
      {
        "es": "Hoy he mirado el mapa.",
        "en": "Today I’ve looked at the map.",
        "rule": "mirado is the participle.",
        "conceptIds": [
          "mirar-participle"
        ]
      },
      {
        "es": "Cuando mire el mapa, te aviso.",
        "en": "When I look at the map, I’ll let you know.",
        "rule": "mire is the present subjunctive.",
        "conceptIds": [
          "mirar-subjunctive"
        ]
      },
      {
        "es": "Si miraras el mapa, sería más fácil.",
        "en": "If you looked at the map, it would be easier.",
        "rule": "mirara is the imperfect subjunctive.",
        "conceptIds": [
          "mirar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No mires el mapa.",
        "en": "Don’t look at the map.",
        "rule": "Tú command mira. Negative no mires.",
        "conceptIds": [
          "mirar-commands"
        ]
      },
      {
        "es": "Es fácil encontrar las llaves.",
        "en": "It’s easy to find the keys.",
        "rule": "Infinitive encontrar.",
        "conceptIds": [
          "encontrar-infinitive"
        ]
      },
      {
        "es": "En la mañana encontré las llaves.",
        "en": "In the morning I found the keys.",
        "rule": "encontré is the preterite.",
        "conceptIds": [
          "encontrar-preterite"
        ]
      },
      {
        "es": "Siempre encontraba las llaves.",
        "en": "I always used to find the keys.",
        "rule": "encontraba is the imperfect.",
        "conceptIds": [
          "encontrar-imperfect"
        ]
      },
      {
        "es": "Luego encontraré las llaves.",
        "en": "Later I’ll find the keys.",
        "rule": "encontraré is the future.",
        "conceptIds": [
          "encontrar-future"
        ]
      },
      {
        "es": "Encontraría las llaves si pudiera.",
        "en": "I would find the keys if I could.",
        "rule": "encontraría is the conditional.",
        "conceptIds": [
          "encontrar-conditional"
        ]
      },
      {
        "es": "Sigo encontrando las llaves.",
        "en": "I’m still finding the keys.",
        "rule": "encontrando is the gerund.",
        "conceptIds": [
          "encontrar-gerund"
        ]
      },
      {
        "es": "Hoy he encontrado las llaves.",
        "en": "Today I’ve found the keys.",
        "rule": "encontrado is the participle.",
        "conceptIds": [
          "encontrar-participle"
        ]
      },
      {
        "es": "Cuando encuentre las llaves, te aviso.",
        "en": "When I find the keys, I’ll let you know.",
        "rule": "encuentre is the present subjunctive.",
        "conceptIds": [
          "encontrar-subjunctive"
        ]
      },
      {
        "es": "Si encontraras las llaves, sería más fácil.",
        "en": "If you found the keys, it would be easier.",
        "rule": "encontrara is the imperfect subjunctive.",
        "conceptIds": [
          "encontrar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No encuentres las llaves.",
        "en": "Don’t find the keys.",
        "rule": "Tú command encuentra. Negative no encuentres.",
        "conceptIds": [
          "encontrar-commands"
        ]
      },
      {
        "es": "Es fácil escuchar esto.",
        "en": "It’s easy to listen to this.",
        "rule": "Infinitive escuchar.",
        "conceptIds": [
          "escuchar-infinitive"
        ]
      },
      {
        "es": "En la mañana escuché esto.",
        "en": "In the morning I listened to this.",
        "rule": "escuché is the preterite.",
        "conceptIds": [
          "escuchar-preterite"
        ]
      },
      {
        "es": "Siempre escuchaba esto.",
        "en": "I always used to listen to this.",
        "rule": "escuchaba is the imperfect.",
        "conceptIds": [
          "escuchar-imperfect"
        ]
      },
      {
        "es": "Luego escucharé esto.",
        "en": "Later I’ll listen to this.",
        "rule": "escucharé is the future.",
        "conceptIds": [
          "escuchar-future"
        ]
      },
      {
        "es": "Escucharía esto si pudiera.",
        "en": "I would listen to this if I could.",
        "rule": "escucharía is the conditional.",
        "conceptIds": [
          "escuchar-conditional"
        ]
      },
      {
        "es": "Sigo escuchando esto.",
        "en": "I’m still listening to this.",
        "rule": "escuchando is the gerund.",
        "conceptIds": [
          "escuchar-gerund"
        ]
      },
      {
        "es": "Hoy he escuchado esto.",
        "en": "Today I’ve listened to this.",
        "rule": "escuchado is the participle.",
        "conceptIds": [
          "escuchar-participle"
        ]
      },
      {
        "es": "Cuando escuche esto, te aviso.",
        "en": "When I listen to this, I’ll let you know.",
        "rule": "escuche is the present subjunctive.",
        "conceptIds": [
          "escuchar-subjunctive"
        ]
      },
      {
        "es": "Si escucharas esto, sería más fácil.",
        "en": "If you listened to this, it would be easier.",
        "rule": "escuchara is the imperfect subjunctive.",
        "conceptIds": [
          "escuchar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No escuches esto.",
        "en": "Don’t listen to this.",
        "rule": "Tú command escucha. Negative no escuches.",
        "conceptIds": [
          "escuchar-commands"
        ]
      },
      {
        "es": "Es fácil entrar a la cocina.",
        "en": "It’s easy to go into the kitchen.",
        "rule": "Infinitive entrar.",
        "conceptIds": [
          "entrar-infinitive"
        ]
      },
      {
        "es": "En la mañana entré a la cocina.",
        "en": "In the morning I went into the kitchen.",
        "rule": "entré is the preterite.",
        "conceptIds": [
          "entrar-preterite"
        ]
      },
      {
        "es": "Siempre entraba a la cocina.",
        "en": "I always used to go into the kitchen.",
        "rule": "entraba is the imperfect.",
        "conceptIds": [
          "entrar-imperfect"
        ]
      },
      {
        "es": "Luego entraré a la cocina.",
        "en": "Later I’ll go into the kitchen.",
        "rule": "entraré is the future.",
        "conceptIds": [
          "entrar-future"
        ]
      },
      {
        "es": "Entraría a la cocina si pudiera.",
        "en": "I would go into the kitchen if I could.",
        "rule": "entraría is the conditional.",
        "conceptIds": [
          "entrar-conditional"
        ]
      },
      {
        "es": "Sigo entrando a la cocina.",
        "en": "I’m still going into the kitchen.",
        "rule": "entrando is the gerund.",
        "conceptIds": [
          "entrar-gerund"
        ]
      },
      {
        "es": "Hoy he entrado a la cocina.",
        "en": "Today I’ve gone into the kitchen.",
        "rule": "entrado is the participle.",
        "conceptIds": [
          "entrar-participle"
        ]
      },
      {
        "es": "Cuando entre a la cocina, te aviso.",
        "en": "When I go into the kitchen, I’ll let you know.",
        "rule": "entre is the present subjunctive.",
        "conceptIds": [
          "entrar-subjunctive"
        ]
      },
      {
        "es": "Si entraras a la cocina, sería más fácil.",
        "en": "If you went into the kitchen, it would be easier.",
        "rule": "entrara is the imperfect subjunctive.",
        "conceptIds": [
          "entrar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No entres a la cocina.",
        "en": "Don’t go into the kitchen.",
        "rule": "Tú command entra. Negative no entres.",
        "conceptIds": [
          "entrar-commands"
        ]
      },
      {
        "es": "Es fácil buscar el celular.",
        "en": "It’s easy to look for the cell phone.",
        "rule": "Infinitive buscar.",
        "conceptIds": [
          "buscar-infinitive"
        ]
      },
      {
        "es": "En la mañana busqué el celular.",
        "en": "In the morning I looked for the cell phone.",
        "rule": "busqué is the preterite.",
        "conceptIds": [
          "buscar-preterite"
        ]
      },
      {
        "es": "Siempre buscaba el celular.",
        "en": "I always used to look for the cell phone.",
        "rule": "buscaba is the imperfect.",
        "conceptIds": [
          "buscar-imperfect"
        ]
      },
      {
        "es": "Luego buscaré el celular.",
        "en": "Later I’ll look for the cell phone.",
        "rule": "buscaré is the future.",
        "conceptIds": [
          "buscar-future"
        ]
      },
      {
        "es": "Buscaría el celular si pudiera.",
        "en": "I would look for the cell phone if I could.",
        "rule": "buscaría is the conditional.",
        "conceptIds": [
          "buscar-conditional"
        ]
      },
      {
        "es": "Sigo buscando el celular.",
        "en": "I’m still looking for the cell phone.",
        "rule": "buscando is the gerund.",
        "conceptIds": [
          "buscar-gerund"
        ]
      },
      {
        "es": "Hoy he buscado el celular.",
        "en": "Today I’ve looked for the cell phone.",
        "rule": "buscado is the participle.",
        "conceptIds": [
          "buscar-participle"
        ]
      },
      {
        "es": "Cuando busque el celular, te aviso.",
        "en": "When I look for the cell phone, I’ll let you know.",
        "rule": "busque is the present subjunctive.",
        "conceptIds": [
          "buscar-subjunctive"
        ]
      },
      {
        "es": "Si buscaras el celular, sería más fácil.",
        "en": "If you looked for the cell phone, it would be easier.",
        "rule": "buscara is the imperfect subjunctive.",
        "conceptIds": [
          "buscar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No busques el celular.",
        "en": "Don’t look for the cell phone.",
        "rule": "Tú command busca. Negative no busques.",
        "conceptIds": [
          "buscar-commands"
        ]
      },
      {
        "es": "Es fácil poner las llaves aquí.",
        "en": "It’s easy to put the keys here.",
        "rule": "Infinitive poner.",
        "conceptIds": [
          "poner-infinitive"
        ]
      },
      {
        "es": "En la mañana puse las llaves aquí.",
        "en": "In the morning I put the keys here.",
        "rule": "puse is the preterite.",
        "conceptIds": [
          "poner-preterite"
        ]
      },
      {
        "es": "Siempre ponía las llaves aquí.",
        "en": "I always used to put the keys here.",
        "rule": "ponía is the imperfect.",
        "conceptIds": [
          "poner-imperfect"
        ]
      },
      {
        "es": "Luego pondré las llaves aquí.",
        "en": "Later I’ll put the keys here.",
        "rule": "pondré is the future.",
        "conceptIds": [
          "poner-future"
        ]
      },
      {
        "es": "Pondría las llaves aquí si pudiera.",
        "en": "I would put the keys here if I could.",
        "rule": "pondría is the conditional.",
        "conceptIds": [
          "poner-conditional"
        ]
      },
      {
        "es": "Sigo poniendo las llaves aquí.",
        "en": "I’m still putting the keys here.",
        "rule": "poniendo is the gerund.",
        "conceptIds": [
          "poner-gerund"
        ]
      },
      {
        "es": "Hoy he puesto las llaves aquí.",
        "en": "Today I’ve put the keys here.",
        "rule": "puesto is the participle.",
        "conceptIds": [
          "poner-participle"
        ]
      },
      {
        "es": "Cuando ponga las llaves aquí, te aviso.",
        "en": "When I put the keys here, I’ll let you know.",
        "rule": "ponga is the present subjunctive.",
        "conceptIds": [
          "poner-subjunctive"
        ]
      },
      {
        "es": "Si pusieras las llaves aquí, sería más fácil.",
        "en": "If you put the keys here, it would be easier.",
        "rule": "pusiera is the imperfect subjunctive.",
        "conceptIds": [
          "poner-imperfect-subjunctive"
        ]
      },
      {
        "es": "No pongas las llaves aquí.",
        "en": "Don’t put the keys here.",
        "rule": "Tú command pon. Negative no pongas.",
        "conceptIds": [
          "poner-commands"
        ]
      },
      {
        "es": "Es fácil ayudar a tu hermana.",
        "en": "It’s easy to help your sister.",
        "rule": "Infinitive ayudar.",
        "conceptIds": [
          "ayudar-infinitive"
        ]
      },
      {
        "es": "En la mañana ayudé a tu hermana.",
        "en": "In the morning I helped your sister.",
        "rule": "ayudé is the preterite.",
        "conceptIds": [
          "ayudar-preterite"
        ]
      },
      {
        "es": "Siempre ayudaba a tu hermana.",
        "en": "I always used to help your sister.",
        "rule": "ayudaba is the imperfect.",
        "conceptIds": [
          "ayudar-imperfect"
        ]
      },
      {
        "es": "Luego ayudaré a tu hermana.",
        "en": "Later I’ll help your sister.",
        "rule": "ayudaré is the future.",
        "conceptIds": [
          "ayudar-future"
        ]
      },
      {
        "es": "Ayudaría a tu hermana si pudiera.",
        "en": "I would help your sister if I could.",
        "rule": "ayudaría is the conditional.",
        "conceptIds": [
          "ayudar-conditional"
        ]
      },
      {
        "es": "Sigo ayudando a tu hermana.",
        "en": "I’m still helping your sister.",
        "rule": "ayudando is the gerund.",
        "conceptIds": [
          "ayudar-gerund"
        ]
      },
      {
        "es": "Hoy he ayudado a tu hermana.",
        "en": "Today I’ve helped your sister.",
        "rule": "ayudado is the participle.",
        "conceptIds": [
          "ayudar-participle"
        ]
      },
      {
        "es": "Cuando ayude a tu hermana, te aviso.",
        "en": "When I help your sister, I’ll let you know.",
        "rule": "ayude is the present subjunctive.",
        "conceptIds": [
          "ayudar-subjunctive"
        ]
      },
      {
        "es": "Si ayudaras a tu hermana, sería más fácil.",
        "en": "If you helped your sister, it would be easier.",
        "rule": "ayudara is the imperfect subjunctive.",
        "conceptIds": [
          "ayudar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No ayudes a tu hermana.",
        "en": "Don’t help your sister.",
        "rule": "Tú command ayuda. Negative no ayudes.",
        "conceptIds": [
          "ayudar-commands"
        ]
      },
      {
        "es": "Es fácil comprar pan.",
        "en": "It’s easy to buy bread.",
        "rule": "Infinitive comprar.",
        "conceptIds": [
          "comprar-infinitive"
        ]
      },
      {
        "es": "En la mañana compré pan.",
        "en": "In the morning I bought bread.",
        "rule": "compré is the preterite.",
        "conceptIds": [
          "comprar-preterite"
        ]
      },
      {
        "es": "Siempre compraba pan.",
        "en": "I always used to buy bread.",
        "rule": "compraba is the imperfect.",
        "conceptIds": [
          "comprar-imperfect"
        ]
      },
      {
        "es": "Luego compraré pan.",
        "en": "Later I’ll buy bread.",
        "rule": "compraré is the future.",
        "conceptIds": [
          "comprar-future"
        ]
      },
      {
        "es": "Compraría pan si pudiera.",
        "en": "I would buy bread if I could.",
        "rule": "compraría is the conditional.",
        "conceptIds": [
          "comprar-conditional"
        ]
      },
      {
        "es": "Sigo comprando pan.",
        "en": "I’m still buying bread.",
        "rule": "comprando is the gerund.",
        "conceptIds": [
          "comprar-gerund"
        ]
      },
      {
        "es": "Hoy he comprado pan.",
        "en": "Today I’ve bought bread.",
        "rule": "comprado is the participle.",
        "conceptIds": [
          "comprar-participle"
        ]
      },
      {
        "es": "Cuando compre pan, te aviso.",
        "en": "When I buy bread, I’ll let you know.",
        "rule": "compre is the present subjunctive.",
        "conceptIds": [
          "comprar-subjunctive"
        ]
      },
      {
        "es": "Si compraras pan, sería más fácil.",
        "en": "If you bought bread, it would be easier.",
        "rule": "comprara is the imperfect subjunctive.",
        "conceptIds": [
          "comprar-imperfect-subjunctive"
        ]
      },
      {
        "es": "No compres pan.",
        "en": "Don’t buy bread.",
        "rule": "Tú command compra. Negative no compres.",
        "conceptIds": [
          "comprar-commands"
        ]
      },
      {
        "es": "Es fácil comer en casa.",
        "en": "It’s easy to eat at home.",
        "rule": "Infinitive comer.",
        "conceptIds": [
          "comer-infinitive"
        ]
      },
      {
        "es": "En la mañana comí en casa.",
        "en": "In the morning I ate at home.",
        "rule": "comí is the preterite.",
        "conceptIds": [
          "comer-preterite"
        ]
      },
      {
        "es": "Siempre comía en casa.",
        "en": "I always used to eat at home.",
        "rule": "comía is the imperfect.",
        "conceptIds": [
          "comer-imperfect"
        ]
      },
      {
        "es": "Luego comeré en casa.",
        "en": "Later I’ll eat at home.",
        "rule": "comeré is the future.",
        "conceptIds": [
          "comer-future"
        ]
      },
      {
        "es": "Comería en casa si pudiera.",
        "en": "I would eat at home if I could.",
        "rule": "comería is the conditional.",
        "conceptIds": [
          "comer-conditional"
        ]
      },
      {
        "es": "Sigo comiendo en casa.",
        "en": "I’m still eating at home.",
        "rule": "comiendo is the gerund.",
        "conceptIds": [
          "comer-gerund"
        ]
      },
      {
        "es": "Hoy he comido en casa.",
        "en": "Today I’ve eaten at home.",
        "rule": "comido is the participle.",
        "conceptIds": [
          "comer-participle"
        ]
      },
      {
        "es": "Cuando coma en casa, te aviso.",
        "en": "When I eat at home, I’ll let you know.",
        "rule": "coma is the present subjunctive.",
        "conceptIds": [
          "comer-subjunctive"
        ]
      },
      {
        "es": "Si comieras en casa, sería más fácil.",
        "en": "If you ate at home, it would be easier.",
        "rule": "comiera is the imperfect subjunctive.",
        "conceptIds": [
          "comer-imperfect-subjunctive"
        ]
      },
      {
        "es": "No comas en casa.",
        "en": "Don’t eat at home.",
        "rule": "Tú command come. Negative no comas.",
        "conceptIds": [
          "comer-commands"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en una fiesta y alguien te pregunta cómo llegaste aquí. Usa el verbo 'decir' para explicar tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "Digo que llegué en coche. También digo que tardé unos 30 minutos.",
          "Digo que vine con mi amigo. Le digo que el tráfico estaba muy pesado."
        ],
        "rule": "Use 'decir' to explain or narrate.",
        "conceptIds": [
          "decir"
        ]
      },
      {
        "prompt": "Estás en un museo y ves una pintura interesante. Usa el verbo 'mirar' para describir lo que haces. Escribe al menos dos oraciones.",
        "accept": [
          "Miro la pintura con atención. Me gusta mirar los detalles y colores.",
          "Miro la obra desde varios ángulos. Siempre me tomo mi tiempo para mirar el arte."
        ],
        "rule": "Use 'mirar' for observing or examining.",
        "conceptIds": [
          "mirar"
        ]
      },
      {
        "prompt": "Perdiste tu celular en casa. Usa el verbo 'encontrar' para describir cómo lo buscas. Escribe al menos dos oraciones.",
        "accept": [
          "Encuentro mi celular debajo del sofá. Siempre encuentro cosas en lugares inesperados.",
          "No encuentro mi celular en la sala. Lo encuentro finalmente en la cocina."
        ],
        "rule": "Use 'encontrar' to describe the process of finding something.",
        "conceptIds": [
          "encontrar"
        ]
      },
      {
        "prompt": "Estás esperando una llamada importante. Usa el verbo 'escuchar' para contar cómo prestas atención al teléfono. Escribe al menos dos oraciones.",
        "accept": [
          "Escucho el tono de llamada con atención. Siempre escucho el teléfono cuando espero algo importante.",
          "Escucho cualquier sonido que venga del teléfono. Me aseguro de escuchar bien para no perder la llamada."
        ],
        "rule": "Use 'escuchar' for attentive listening.",
        "conceptIds": [
          "escuchar"
        ]
      },
      {
        "prompt": "Llegaste a una cafetería nueva. Usa el verbo 'entrar' para describir tu experiencia al llegar. Escribe al menos dos oraciones.",
        "accept": [
          "Entro a la cafetería y veo que está llena. Me gusta entrar a lugares nuevos y explorar.",
          "Entro a la cafetería y me recibe un aroma delicioso. Siempre entro con curiosidad a nuevos sitios."
        ],
        "rule": "Use 'entrar' to describe going into a place.",
        "conceptIds": [
          "entrar"
        ]
      },
      {
        "prompt": "Necesitas un libro para un proyecto. Usa el verbo 'buscar' para describir cómo lo encuentras. Escribe al menos dos oraciones.",
        "accept": [
          "Busco el libro en la biblioteca. También busco en internet si no lo encuentro allí.",
          "Busco en las estanterías de la librería. A veces busco en varias secciones para hallarlo."
        ],
        "rule": "Use 'buscar' to describe the act of searching for something.",
        "conceptIds": [
          "buscar"
        ]
      },
      {
        "prompt": "Estás preparando la mesa para cenar. Usa el verbo 'poner' para contar cómo organizas todo. Escribe al menos dos oraciones.",
        "accept": [
          "Pongo los platos en la mesa primero. Luego pongo los cubiertos y servilletas.",
          "Pongo las copas junto a los platos. Siempre pongo todo de manera ordenada."
        ],
        "rule": "Use 'poner' to describe arranging or placing items.",
        "conceptIds": [
          "poner"
        ]
      },
      {
        "prompt": "Tu amigo está organizando una fiesta y necesita apoyo. Usa el verbo 'ayudar' para explicar cómo colaboras. Escribe al menos dos oraciones.",
        "accept": [
          "Ayudo a decorar la sala para la fiesta. También ayudo a preparar la comida.",
          "Ayudo a mi amigo a hacer la lista de invitados. Siempre ayudo a organizar las actividades."
        ],
        "rule": "Use 'ayudar' to describe assisting someone.",
        "conceptIds": [
          "ayudar"
        ]
      },
      {
        "prompt": "Estás en el supermercado y necesitas ingredientes para la cena. Usa el verbo 'comprar' para describir tu compra. Escribe al menos dos oraciones.",
        "accept": [
          "Compro tomates y cebollas para la salsa. También compro pasta y queso.",
          "Compro todos los ingredientes frescos. Me gusta comprar lo que necesito para la semana."
        ],
        "rule": "Use 'comprar' to describe purchasing items.",
        "conceptIds": [
          "comprar"
        ]
      },
      {
        "prompt": "Estás en un restaurante probando un platillo nuevo. Usa el verbo 'comer' para describir tu experiencia. Escribe al menos dos oraciones.",
        "accept": [
          "Como un platillo de mariscos por primera vez. Me gusta comer cosas nuevas y diferentes.",
          "Como lentamente para disfrutar cada sabor. Siempre como con curiosidad cuando pruebo algo nuevo."
        ],
        "rule": "Use 'comer' to describe the act of eating.",
        "conceptIds": [
          "comer"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo decir. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero decir la verdad. Es fácil decir la verdad.",
          "Necesito decir la verdad. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive decir.",
        "conceptIds": [
          "decir-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa dije. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer dije la verdad. Luego descansé.",
          "En la mañana dije la verdad. Fue rápido."
        ],
        "rule": "dije is the preterite.",
        "conceptIds": [
          "decir-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa decía. Escribe al menos dos oraciones.",
        "accept": [
          "Antes decía la verdad. Siempre decía la verdad.",
          "De niño decía la verdad. Lo hacía con calma."
        ],
        "rule": "decía is the imperfect.",
        "conceptIds": [
          "decir-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa diré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana diré la verdad. Luego diré la verdad.",
          "El sábado diré la verdad. Te aviso cuando termine."
        ],
        "rule": "diré is the future.",
        "conceptIds": [
          "decir-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa diría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo diría la verdad. Lo haría si pudiera.",
          "Con más tiempo, diría la verdad. Te avisaría después."
        ],
        "rule": "diría is the conditional.",
        "conceptIds": [
          "decir-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa diciendo. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy diciendo la verdad. Te marco al rato.",
          "Sigo diciendo la verdad. Dame un minuto."
        ],
        "rule": "diciendo is the gerund.",
        "conceptIds": [
          "decir-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he dicho. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he dicho la verdad. Ya terminé.",
          "Hoy he dicho la verdad. Ya puedo salir."
        ],
        "rule": "dicho is the participle.",
        "conceptIds": [
          "decir-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa diga. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que digas la verdad. Cuando diga la verdad, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "diga is the present subjunctive.",
        "conceptIds": [
          "decir-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si dijera. Escribe al menos dos oraciones.",
        "accept": [
          "Si dijera la verdad, te avisaría. Sería más fácil.",
          "Si dijeras la verdad, te ayudaría. Avísame."
        ],
        "rule": "dijera is the imperfect subjunctive.",
        "conceptIds": [
          "decir-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa di y no digas. Escribe al menos dos oraciones.",
        "accept": [
          "Di la verdad. No digas todavía.",
          "Di con calma. No te apures."
        ],
        "rule": "Tú command di. Negative no digas.",
        "conceptIds": [
          "decir-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo mirar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero mirar el mapa. Es fácil mirar el mapa.",
          "Necesito mirar el mapa. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive mirar.",
        "conceptIds": [
          "mirar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa miré. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer miré el mapa. Luego descansé.",
          "En la mañana miré el mapa. Fue rápido."
        ],
        "rule": "miré is the preterite.",
        "conceptIds": [
          "mirar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa miraba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes miraba el mapa. Siempre miraba el mapa.",
          "De niño miraba el mapa. Lo hacía con calma."
        ],
        "rule": "miraba is the imperfect.",
        "conceptIds": [
          "mirar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa miraré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana miraré el mapa. Luego miraré el mapa.",
          "El sábado miraré el mapa. Te aviso cuando termine."
        ],
        "rule": "miraré is the future.",
        "conceptIds": [
          "mirar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa miraría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo miraría el mapa. Lo haría si pudiera.",
          "Con más tiempo, miraría el mapa. Te avisaría después."
        ],
        "rule": "miraría is the conditional.",
        "conceptIds": [
          "mirar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa mirando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy mirando el mapa. Te marco al rato.",
          "Sigo mirando el mapa. Dame un minuto."
        ],
        "rule": "mirando is the gerund.",
        "conceptIds": [
          "mirar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he mirado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he mirado el mapa. Ya terminé.",
          "Hoy he mirado el mapa. Ya puedo salir."
        ],
        "rule": "mirado is the participle.",
        "conceptIds": [
          "mirar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa mire. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que mires el mapa. Cuando mire el mapa, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "mire is the present subjunctive.",
        "conceptIds": [
          "mirar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si mirara. Escribe al menos dos oraciones.",
        "accept": [
          "Si mirara el mapa, te avisaría. Sería más fácil.",
          "Si miraras el mapa, te ayudaría. Avísame."
        ],
        "rule": "mirara is the imperfect subjunctive.",
        "conceptIds": [
          "mirar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa mira y no mires. Escribe al menos dos oraciones.",
        "accept": [
          "Mira el mapa. No mires todavía.",
          "Mira con calma. No te apures."
        ],
        "rule": "Tú command mira. Negative no mires.",
        "conceptIds": [
          "mirar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo encontrar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero encontrar las llaves. Es fácil encontrar las llaves.",
          "Necesito encontrar las llaves. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive encontrar.",
        "conceptIds": [
          "encontrar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa encontré. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer encontré las llaves. Luego descansé.",
          "En la mañana encontré las llaves. Fue rápido."
        ],
        "rule": "encontré is the preterite.",
        "conceptIds": [
          "encontrar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa encontraba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes encontraba las llaves. Siempre encontraba las llaves.",
          "De niño encontraba las llaves. Lo hacía con calma."
        ],
        "rule": "encontraba is the imperfect.",
        "conceptIds": [
          "encontrar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa encontraré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana encontraré las llaves. Luego encontraré las llaves.",
          "El sábado encontraré las llaves. Te aviso cuando termine."
        ],
        "rule": "encontraré is the future.",
        "conceptIds": [
          "encontrar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa encontraría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo encontraría las llaves. Lo haría si pudiera.",
          "Con más tiempo, encontraría las llaves. Te avisaría después."
        ],
        "rule": "encontraría is the conditional.",
        "conceptIds": [
          "encontrar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa encontrando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy encontrando las llaves. Te marco al rato.",
          "Sigo encontrando las llaves. Dame un minuto."
        ],
        "rule": "encontrando is the gerund.",
        "conceptIds": [
          "encontrar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he encontrado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he encontrado las llaves. Ya terminé.",
          "Hoy he encontrado las llaves. Ya puedo salir."
        ],
        "rule": "encontrado is the participle.",
        "conceptIds": [
          "encontrar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa encuentre. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que encuentres las llaves. Cuando encuentre las llaves, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "encuentre is the present subjunctive.",
        "conceptIds": [
          "encontrar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si encontrara. Escribe al menos dos oraciones.",
        "accept": [
          "Si encontrara las llaves, te avisaría. Sería más fácil.",
          "Si encontraras las llaves, te ayudaría. Avísame."
        ],
        "rule": "encontrara is the imperfect subjunctive.",
        "conceptIds": [
          "encontrar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa encuentra y no encuentres. Escribe al menos dos oraciones.",
        "accept": [
          "Encuentra las llaves. No encuentres todavía.",
          "Encuentra con calma. No te apures."
        ],
        "rule": "Tú command encuentra. Negative no encuentres.",
        "conceptIds": [
          "encontrar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo escuchar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero escuchar esto. Es fácil escuchar esto.",
          "Necesito escuchar esto. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive escuchar.",
        "conceptIds": [
          "escuchar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa escuché. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer escuché esto. Luego descansé.",
          "En la mañana escuché esto. Fue rápido."
        ],
        "rule": "escuché is the preterite.",
        "conceptIds": [
          "escuchar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa escuchaba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes escuchaba esto. Siempre escuchaba esto.",
          "De niño escuchaba esto. Lo hacía con calma."
        ],
        "rule": "escuchaba is the imperfect.",
        "conceptIds": [
          "escuchar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa escucharé. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana escucharé esto. Luego escucharé esto.",
          "El sábado escucharé esto. Te aviso cuando termine."
        ],
        "rule": "escucharé is the future.",
        "conceptIds": [
          "escuchar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa escucharía. Escribe al menos dos oraciones.",
        "accept": [
          "Yo escucharía esto. Lo haría si pudiera.",
          "Con más tiempo, escucharía esto. Te avisaría después."
        ],
        "rule": "escucharía is the conditional.",
        "conceptIds": [
          "escuchar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa escuchando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy escuchando esto. Te marco al rato.",
          "Sigo escuchando esto. Dame un minuto."
        ],
        "rule": "escuchando is the gerund.",
        "conceptIds": [
          "escuchar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he escuchado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he escuchado esto. Ya terminé.",
          "Hoy he escuchado esto. Ya puedo salir."
        ],
        "rule": "escuchado is the participle.",
        "conceptIds": [
          "escuchar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa escuche. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que escuches esto. Cuando escuche esto, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "escuche is the present subjunctive.",
        "conceptIds": [
          "escuchar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si escuchara. Escribe al menos dos oraciones.",
        "accept": [
          "Si escuchara esto, te avisaría. Sería más fácil.",
          "Si escucharas esto, te ayudaría. Avísame."
        ],
        "rule": "escuchara is the imperfect subjunctive.",
        "conceptIds": [
          "escuchar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa escucha y no escuches. Escribe al menos dos oraciones.",
        "accept": [
          "Escucha esto. No escuches todavía.",
          "Escucha con calma. No te apures."
        ],
        "rule": "Tú command escucha. Negative no escuches.",
        "conceptIds": [
          "escuchar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo entrar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero entrar a la cocina. Es fácil entrar a la cocina.",
          "Necesito entrar a la cocina. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive entrar.",
        "conceptIds": [
          "entrar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa entré. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer entré a la cocina. Luego descansé.",
          "En la mañana entré a la cocina. Fue rápido."
        ],
        "rule": "entré is the preterite.",
        "conceptIds": [
          "entrar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa entraba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes entraba a la cocina. Siempre entraba a la cocina.",
          "De niño entraba a la cocina. Lo hacía con calma."
        ],
        "rule": "entraba is the imperfect.",
        "conceptIds": [
          "entrar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa entraré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana entraré a la cocina. Luego entraré a la cocina.",
          "El sábado entraré a la cocina. Te aviso cuando termine."
        ],
        "rule": "entraré is the future.",
        "conceptIds": [
          "entrar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa entraría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo entraría a la cocina. Lo haría si pudiera.",
          "Con más tiempo, entraría a la cocina. Te avisaría después."
        ],
        "rule": "entraría is the conditional.",
        "conceptIds": [
          "entrar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa entrando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy entrando a la cocina. Te marco al rato.",
          "Sigo entrando a la cocina. Dame un minuto."
        ],
        "rule": "entrando is the gerund.",
        "conceptIds": [
          "entrar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he entrado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he entrado a la cocina. Ya terminé.",
          "Hoy he entrado a la cocina. Ya puedo salir."
        ],
        "rule": "entrado is the participle.",
        "conceptIds": [
          "entrar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa entre. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que entres a la cocina. Cuando entre a la cocina, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "entre is the present subjunctive.",
        "conceptIds": [
          "entrar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si entrara. Escribe al menos dos oraciones.",
        "accept": [
          "Si entrara a la cocina, te avisaría. Sería más fácil.",
          "Si entraras a la cocina, te ayudaría. Avísame."
        ],
        "rule": "entrara is the imperfect subjunctive.",
        "conceptIds": [
          "entrar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa entra y no entres. Escribe al menos dos oraciones.",
        "accept": [
          "Entra a la cocina. No entres todavía.",
          "Entra con calma. No te apures."
        ],
        "rule": "Tú command entra. Negative no entres.",
        "conceptIds": [
          "entrar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo buscar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero buscar el celular. Es fácil buscar el celular.",
          "Necesito buscar el celular. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive buscar.",
        "conceptIds": [
          "buscar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa busqué. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer busqué el celular. Luego descansé.",
          "En la mañana busqué el celular. Fue rápido."
        ],
        "rule": "busqué is the preterite.",
        "conceptIds": [
          "buscar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa buscaba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes buscaba el celular. Siempre buscaba el celular.",
          "De niño buscaba el celular. Lo hacía con calma."
        ],
        "rule": "buscaba is the imperfect.",
        "conceptIds": [
          "buscar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa buscaré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana buscaré el celular. Luego buscaré el celular.",
          "El sábado buscaré el celular. Te aviso cuando termine."
        ],
        "rule": "buscaré is the future.",
        "conceptIds": [
          "buscar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa buscaría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo buscaría el celular. Lo haría si pudiera.",
          "Con más tiempo, buscaría el celular. Te avisaría después."
        ],
        "rule": "buscaría is the conditional.",
        "conceptIds": [
          "buscar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa buscando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy buscando el celular. Te marco al rato.",
          "Sigo buscando el celular. Dame un minuto."
        ],
        "rule": "buscando is the gerund.",
        "conceptIds": [
          "buscar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he buscado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he buscado el celular. Ya terminé.",
          "Hoy he buscado el celular. Ya puedo salir."
        ],
        "rule": "buscado is the participle.",
        "conceptIds": [
          "buscar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa busque. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que busques el celular. Cuando busque el celular, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "busque is the present subjunctive.",
        "conceptIds": [
          "buscar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si buscara. Escribe al menos dos oraciones.",
        "accept": [
          "Si buscara el celular, te avisaría. Sería más fácil.",
          "Si buscaras el celular, te ayudaría. Avísame."
        ],
        "rule": "buscara is the imperfect subjunctive.",
        "conceptIds": [
          "buscar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa busca y no busques. Escribe al menos dos oraciones.",
        "accept": [
          "Busca el celular. No busques todavía.",
          "Busca con calma. No te apures."
        ],
        "rule": "Tú command busca. Negative no busques.",
        "conceptIds": [
          "buscar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo poner. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero poner las llaves aquí. Es fácil poner las llaves aquí.",
          "Necesito poner las llaves aquí. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive poner.",
        "conceptIds": [
          "poner-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa puse. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer puse las llaves aquí. Luego descansé.",
          "En la mañana puse las llaves aquí. Fue rápido."
        ],
        "rule": "puse is the preterite.",
        "conceptIds": [
          "poner-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa ponía. Escribe al menos dos oraciones.",
        "accept": [
          "Antes ponía las llaves aquí. Siempre ponía las llaves aquí.",
          "De niño ponía las llaves aquí. Lo hacía con calma."
        ],
        "rule": "ponía is the imperfect.",
        "conceptIds": [
          "poner-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa pondré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana pondré las llaves aquí. Luego pondré las llaves aquí.",
          "El sábado pondré las llaves aquí. Te aviso cuando termine."
        ],
        "rule": "pondré is the future.",
        "conceptIds": [
          "poner-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa pondría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo pondría las llaves aquí. Lo haría si pudiera.",
          "Con más tiempo, pondría las llaves aquí. Te avisaría después."
        ],
        "rule": "pondría is the conditional.",
        "conceptIds": [
          "poner-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa poniendo. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy poniendo las llaves aquí. Te marco al rato.",
          "Sigo poniendo las llaves aquí. Dame un minuto."
        ],
        "rule": "poniendo is the gerund.",
        "conceptIds": [
          "poner-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he puesto. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he puesto las llaves aquí. Ya terminé.",
          "Hoy he puesto las llaves aquí. Ya puedo salir."
        ],
        "rule": "puesto is the participle.",
        "conceptIds": [
          "poner-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa ponga. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que pongas las llaves aquí. Cuando ponga las llaves aquí, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "ponga is the present subjunctive.",
        "conceptIds": [
          "poner-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si pusiera. Escribe al menos dos oraciones.",
        "accept": [
          "Si pusiera las llaves aquí, te avisaría. Sería más fácil.",
          "Si pusieras las llaves aquí, te ayudaría. Avísame."
        ],
        "rule": "pusiera is the imperfect subjunctive.",
        "conceptIds": [
          "poner-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa pon y no pongas. Escribe al menos dos oraciones.",
        "accept": [
          "Pon las llaves aquí. No pongas todavía.",
          "Pon con calma. No te apures."
        ],
        "rule": "Tú command pon. Negative no pongas.",
        "conceptIds": [
          "poner-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo ayudar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero ayudar a tu hermana. Es fácil ayudar a tu hermana.",
          "Necesito ayudar a tu hermana. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive ayudar.",
        "conceptIds": [
          "ayudar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa ayudé. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer ayudé a tu hermana. Luego descansé.",
          "En la mañana ayudé a tu hermana. Fue rápido."
        ],
        "rule": "ayudé is the preterite.",
        "conceptIds": [
          "ayudar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa ayudaba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes ayudaba a tu hermana. Siempre ayudaba a tu hermana.",
          "De niño ayudaba a tu hermana. Lo hacía con calma."
        ],
        "rule": "ayudaba is the imperfect.",
        "conceptIds": [
          "ayudar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa ayudaré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana ayudaré a tu hermana. Luego ayudaré a tu hermana.",
          "El sábado ayudaré a tu hermana. Te aviso cuando termine."
        ],
        "rule": "ayudaré is the future.",
        "conceptIds": [
          "ayudar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa ayudaría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo ayudaría a tu hermana. Lo haría si pudiera.",
          "Con más tiempo, ayudaría a tu hermana. Te avisaría después."
        ],
        "rule": "ayudaría is the conditional.",
        "conceptIds": [
          "ayudar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa ayudando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy ayudando a tu hermana. Te marco al rato.",
          "Sigo ayudando a tu hermana. Dame un minuto."
        ],
        "rule": "ayudando is the gerund.",
        "conceptIds": [
          "ayudar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he ayudado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he ayudado a tu hermana. Ya terminé.",
          "Hoy he ayudado a tu hermana. Ya puedo salir."
        ],
        "rule": "ayudado is the participle.",
        "conceptIds": [
          "ayudar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa ayude. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que ayudes a tu hermana. Cuando ayude a tu hermana, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "ayude is the present subjunctive.",
        "conceptIds": [
          "ayudar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si ayudara. Escribe al menos dos oraciones.",
        "accept": [
          "Si ayudara a tu hermana, te avisaría. Sería más fácil.",
          "Si ayudaras a tu hermana, te ayudaría. Avísame."
        ],
        "rule": "ayudara is the imperfect subjunctive.",
        "conceptIds": [
          "ayudar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa ayuda y no ayudes. Escribe al menos dos oraciones.",
        "accept": [
          "Ayuda a tu hermana. No ayudes todavía.",
          "Ayuda con calma. No te apures."
        ],
        "rule": "Tú command ayuda. Negative no ayudes.",
        "conceptIds": [
          "ayudar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo comprar. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero comprar pan. Es fácil comprar pan.",
          "Necesito comprar pan. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive comprar.",
        "conceptIds": [
          "comprar-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa compré. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer compré pan. Luego descansé.",
          "En la mañana compré pan. Fue rápido."
        ],
        "rule": "compré is the preterite.",
        "conceptIds": [
          "comprar-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa compraba. Escribe al menos dos oraciones.",
        "accept": [
          "Antes compraba pan. Siempre compraba pan.",
          "De niño compraba pan. Lo hacía con calma."
        ],
        "rule": "compraba is the imperfect.",
        "conceptIds": [
          "comprar-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa compraré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana compraré pan. Luego compraré pan.",
          "El sábado compraré pan. Te aviso cuando termine."
        ],
        "rule": "compraré is the future.",
        "conceptIds": [
          "comprar-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa compraría. Escribe al menos dos oraciones.",
        "accept": [
          "Yo compraría pan. Lo haría si pudiera.",
          "Con más tiempo, compraría pan. Te avisaría después."
        ],
        "rule": "compraría is the conditional.",
        "conceptIds": [
          "comprar-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa comprando. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy comprando pan. Te marco al rato.",
          "Sigo comprando pan. Dame un minuto."
        ],
        "rule": "comprando is the gerund.",
        "conceptIds": [
          "comprar-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he comprado. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he comprado pan. Ya terminé.",
          "Hoy he comprado pan. Ya puedo salir."
        ],
        "rule": "comprado is the participle.",
        "conceptIds": [
          "comprar-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa compre. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que compres pan. Cuando compre pan, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "compre is the present subjunctive.",
        "conceptIds": [
          "comprar-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si comprara. Escribe al menos dos oraciones.",
        "accept": [
          "Si comprara pan, te avisaría. Sería más fácil.",
          "Si compraras pan, te ayudaría. Avísame."
        ],
        "rule": "comprara is the imperfect subjunctive.",
        "conceptIds": [
          "comprar-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa compra y no compres. Escribe al menos dos oraciones.",
        "accept": [
          "Compra pan. No compres todavía.",
          "Compra con calma. No te apures."
        ],
        "rule": "Tú command compra. Negative no compres.",
        "conceptIds": [
          "comprar-commands"
        ]
      },
      {
        "prompt": "Habla de un plan. Usa el infinitivo comer. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero comer en casa. Es fácil comer en casa.",
          "Necesito comer en casa. Prefiero hacerlo temprano."
        ],
        "rule": "Infinitive comer.",
        "conceptIds": [
          "comer-infinitive"
        ]
      },
      {
        "prompt": "Cuenta qué hiciste ayer. Usa comí. Escribe al menos dos oraciones.",
        "accept": [
          "Ayer comí en casa. Luego descansé.",
          "En la mañana comí en casa. Fue rápido."
        ],
        "rule": "comí is the preterite.",
        "conceptIds": [
          "comer-preterite"
        ]
      },
      {
        "prompt": "Habla de un hábito viejo. Usa comía. Escribe al menos dos oraciones.",
        "accept": [
          "Antes comía en casa. Siempre comía en casa.",
          "De niño comía en casa. Lo hacía con calma."
        ],
        "rule": "comía is the imperfect.",
        "conceptIds": [
          "comer-imperfect"
        ]
      },
      {
        "prompt": "Di un plan para mañana. Usa comeré. Escribe al menos dos oraciones.",
        "accept": [
          "Mañana comeré en casa. Luego comeré en casa.",
          "El sábado comeré en casa. Te aviso cuando termine."
        ],
        "rule": "comeré is the future.",
        "conceptIds": [
          "comer-future"
        ]
      },
      {
        "prompt": "Di qué harías si tuvieras tiempo. Usa comería. Escribe al menos dos oraciones.",
        "accept": [
          "Yo comería en casa. Lo haría si pudiera.",
          "Con más tiempo, comería en casa. Te avisaría después."
        ],
        "rule": "comería is the conditional.",
        "conceptIds": [
          "comer-conditional"
        ]
      },
      {
        "prompt": "Alguien te llama y estás ocupado. Usa comiendo. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy comiendo en casa. Te marco al rato.",
          "Sigo comiendo en casa. Dame un minuto."
        ],
        "rule": "comiendo is the gerund.",
        "conceptIds": [
          "comer-gerund"
        ]
      },
      {
        "prompt": "Alguien te pregunta si ya terminaste. Usa he comido. Escribe al menos dos oraciones.",
        "accept": [
          "Ya he comido en casa. Ya terminé.",
          "Hoy he comido en casa. Ya puedo salir."
        ],
        "rule": "comido is the participle.",
        "conceptIds": [
          "comer-participle"
        ]
      },
      {
        "prompt": "Pídele algo a un amigo. Usa coma. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero que comas en casa. Cuando coma en casa, te aviso.",
          "Es mejor que lo hagas hoy. Ojalá salga bien."
        ],
        "rule": "coma is the present subjunctive.",
        "conceptIds": [
          "comer-subjunctive"
        ]
      },
      {
        "prompt": "Imagina otra situación. Usa si comiera. Escribe al menos dos oraciones.",
        "accept": [
          "Si comiera en casa, te avisaría. Sería más fácil.",
          "Si comieras en casa, te ayudaría. Avísame."
        ],
        "rule": "comiera is the imperfect subjunctive.",
        "conceptIds": [
          "comer-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Dale una instrucción a un amigo. Usa come y no comas. Escribe al menos dos oraciones.",
        "accept": [
          "Come en casa. No comas todavía.",
          "Come con calma. No te apures."
        ],
        "rule": "Tú command come. Negative no comas.",
        "conceptIds": [
          "comer-commands"
        ]
      }
    ]
  },
  "8": {
    "dialogue": "El café está demasiado caliente. Espera un minuto. Yo siempre pido el de olla, y todavía no llega. Tampoco quiero el de la esquina: está bastante lejos. Además, la tienda cierra pronto. El baño está arriba, a la derecha. La caja está adentro, no afuera.",
    "dialogueEn": "The coffee is too hot. Wait a minute. I always order the pot coffee, and it still hasn’t arrived. I don’t want the one on the corner either: it’s pretty far. Besides, the store closes soon. The bathroom is upstairs, on the right. The register is inside, not outside.",
    "grammarRule": "Demasiado means too much. Bastante means quite, or enough. Siempre is always. Todavía is still. Tampoco is neither. Además adds a point. Pronto is soon.",
    "focusNotes": [
      "Demasiado caliente is too hot, not very hot. Muy caliente is very hot.",
      "A la derecha, a la izquierda. Arriba is upstairs or up. Adentro is inside.",
      "Minuto is the noun. Espera un minuto."
    ],
    "pairs": [
      {
        "es": "El café está demasiado caliente.",
        "en": "The coffee is too hot.",
        "rule": "Demasiado + adjective means too.",
        "conceptIds": [
          "demasiado"
        ]
      },
      {
        "es": "Espera un minuto.",
        "en": "Wait a minute.",
        "rule": "Un minuto.",
        "conceptIds": [
          "minuto"
        ]
      },
      {
        "es": "Siempre pido el de olla.",
        "en": "I always order the pot coffee.",
        "rule": "Siempre usually goes before the verb.",
        "conceptIds": [
          "siempre"
        ]
      },
      {
        "es": "Todavía no llega.",
        "en": "It still hasn’t arrived.",
        "rule": "Todavía no means still not.",
        "conceptIds": [
          "todavia"
        ]
      },
      {
        "es": "Tampoco quiero ese.",
        "en": "I don’t want that one either.",
        "rule": "Tampoco is the negative of también.",
        "conceptIds": [
          "tampoco"
        ]
      },
      {
        "es": "Está bastante lejos.",
        "en": "It’s pretty far.",
        "rule": "Bastante means quite, or enough.",
        "conceptIds": [
          "bastante"
        ]
      },
      {
        "es": "Además, cierra pronto.",
        "en": "Besides, it closes soon.",
        "rule": "Además adds another reason. Pronto is soon.",
        "conceptIds": [
          "ademas",
          "pronto"
        ]
      },
      {
        "es": "El baño está arriba.",
        "en": "The bathroom is upstairs.",
        "rule": "Arriba. Abajo is downstairs.",
        "conceptIds": [
          "arriba"
        ]
      },
      {
        "es": "Está a la derecha.",
        "en": "It’s on the right.",
        "rule": "A la derecha. A la izquierda is on the left.",
        "conceptIds": [
          "derecha",
          "izquierda"
        ]
      },
      {
        "es": "La caja está adentro.",
        "en": "The register is inside.",
        "rule": "Adentro is inside. Afuera is outside.",
        "conceptIds": [
          "adentro"
        ]
      },
      {
        "es": "No está afuera.",
        "en": "It isn’t outside.",
        "rule": "Afuera.",
        "conceptIds": [
          "afuera",
          "adentro"
        ]
      },
      {
        "es": "Gira a la izquierda.",
        "en": "Turn left.",
        "rule": "A la izquierda.",
        "conceptIds": [
          "izquierda"
        ]
      },
      {
        "es": "De vez en cuando pido café de olla.",
        "en": "Once in a while I order café de olla.",
        "rule": "De vez en cuando means once in a while.",
        "conceptIds": [
          "de-vez-en-cuando"
        ]
      },
      {
        "es": "Tiempo al tiempo, ya vas a ver.",
        "en": "Give it time, you’ll see.",
        "rule": "Tiempo al tiempo means give it time.",
        "conceptIds": [
          "tiempo-al-tiempo"
        ]
      },
      {
        "es": "Ya que estás aquí, pasa.",
        "en": "Since you’re here, come in.",
        "rule": "Ya que means since.",
        "conceptIds": [
          "ya-que"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Está demasiado caro.",
        "en": "It’s too expensive.",
        "rule": "Demasiado, not muy, when you mean too.",
        "conceptIds": [
          "demasiado"
        ]
      },
      {
        "es": "Todavía no estoy listo.",
        "en": "I’m not ready yet.",
        "rule": "Todavía no.",
        "conceptIds": [
          "todavia"
        ]
      },
      {
        "es": "Yo tampoco.",
        "en": "Me neither.",
        "rule": "Tampoco.",
        "conceptIds": [
          "tampoco"
        ]
      },
      {
        "es": "Llego pronto.",
        "en": "I’ll arrive soon.",
        "rule": "Pronto.",
        "conceptIds": [
          "pronto"
        ]
      },
      {
        "es": "El baño está a la derecha.",
        "en": "The bathroom is on the right.",
        "rule": "A la derecha.",
        "conceptIds": [
          "derecha"
        ]
      },
      {
        "es": "Siempre espero un minuto.",
        "en": "I always wait a minute.",
        "rule": "Siempre before the verb.",
        "conceptIds": [
          "siempre",
          "minuto"
        ]
      },
      {
        "es": "Voy al cine de vez en cuando.",
        "en": "I go to the movies once in a while.",
        "rule": "De vez en cuando.",
        "conceptIds": [
          "de-vez-en-cuando"
        ]
      },
      {
        "es": "No te preocupes, tiempo al tiempo.",
        "en": "Don’t worry, give it time.",
        "rule": "Tiempo al tiempo.",
        "conceptIds": [
          "tiempo-al-tiempo"
        ]
      },
      {
        "es": "Ya que hay tiempo, esperamos.",
        "en": "Since there’s time, we’ll wait.",
        "rule": "Ya que.",
        "conceptIds": [
          "ya-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en un restaurante y te sirven una porción muy grande de comida. Expresa que es demasiada comida para ti. Escribe al menos dos oraciones usando \"demasiado\".",
        "accept": [
          "Esta porción es demasiado grande para mí. No creo que pueda terminarla.",
          "Es demasiada comida para una sola persona. Me gustaría compartirla."
        ],
        "rule": "Demasiado is too much, not just very.",
        "conceptIds": [
          "demasiado"
        ]
      },
      {
        "prompt": "Llegas tarde a una reunión y pides a tus compañeros que te esperen. Escribe al menos dos oraciones usando \"minuto\".",
        "accept": [
          "Por favor, espérenme un minuto, ya voy llegando. Solo necesito un minuto más para estar listo.",
          "Denme un minuto, estoy terminando algo importante. En un minuto estoy con ustedes."
        ],
        "rule": "Minuto is a minute, a short amount of time.",
        "conceptIds": [
          "minuto"
        ]
      },
      {
        "prompt": "Habla sobre una tradición familiar que repites cada año. Escribe al menos dos oraciones usando \"siempre\".",
        "accept": [
          "Siempre celebramos el cumpleaños de mi abuela con una gran fiesta. Es una tradición que nunca falta.",
          "En mi familia, siempre hacemos una cena especial en Navidad. No importa lo que pase, siempre estamos juntos."
        ],
        "rule": "Siempre is always, indicating frequency.",
        "conceptIds": [
          "siempre"
        ]
      },
      {
        "prompt": "Te preguntan si ya terminaste tu tarea, pero no es así. Responde usando \"todavía\". Escribe al menos dos oraciones.",
        "accept": [
          "Todavía no termino mi tarea, me falta un poco más. Todavía necesito revisar algunos detalles.",
          "Todavía estoy trabajando en ella, no he terminado. Me llevará un poco más de tiempo."
        ],
        "rule": "Todavía means still, indicating something is not finished.",
        "conceptIds": [
          "todavia"
        ]
      },
      {
        "prompt": "Alguien te invita a una fiesta, pero no quieres ir y sabes que tu amigo tampoco quiere ir. Responde usando \"tampoco\". Escribe al menos dos oraciones.",
        "accept": [
          "No quiero ir a la fiesta, y mi amigo tampoco quiere ir. Preferimos quedarnos en casa.",
          "Tampoco tengo ganas de ir, igual que mi amigo. No es nuestro tipo de evento."
        ],
        "rule": "Tampoco means neither or not either, expressing agreement in the negative.",
        "conceptIds": [
          "tampoco"
        ]
      },
      {
        "prompt": "Comenta sobre la cantidad de trabajo que tienes esta semana. Escribe al menos dos oraciones usando \"bastante\".",
        "accept": [
          "Tengo bastante trabajo esta semana, no sé si podré descansar. Es bastante agotador.",
          "Hay bastante que hacer en la oficina, más de lo normal. Estoy bastante ocupado."
        ],
        "rule": "Bastante can mean quite a lot or enough, depending on context.",
        "conceptIds": [
          "bastante"
        ]
      },
      {
        "prompt": "Explica por qué no puedes asistir a un evento, mencionando otra razón. Escribe al menos dos oraciones usando \"además\".",
        "accept": [
          "No puedo asistir al evento porque tengo otro compromiso. Además, no me siento muy bien.",
          "Estoy demasiado ocupado con el trabajo para ir. Además, el evento es bastante lejos."
        ],
        "rule": "Además introduces an additional reason or fact.",
        "conceptIds": [
          "ademas"
        ]
      },
      {
        "prompt": "Hablas con un amigo sobre tus planes de vacaciones. Escribe al menos dos oraciones usando \"pronto\".",
        "accept": [
          "Voy a ir de vacaciones pronto, ya estoy haciendo los planes. Espero que todo salga bien pronto.",
          "Pronto estaré en la playa disfrutando del sol. Estoy emocionado porque pronto podré descansar."
        ],
        "rule": "Pronto means soon, indicating something will happen shortly.",
        "conceptIds": [
          "pronto"
        ]
      },
      {
        "prompt": "Estás dando instrucciones a alguien para encontrar un cuarto de hotel. Escribe al menos dos oraciones usando \"arriba\".",
        "accept": [
          "El cuarto está arriba, en el segundo piso. Solo tienes que subir las escaleras.",
          "Arriba encontrarás la recepción del hotel. Sigue las señales para llegar arriba."
        ],
        "rule": "Arriba means up or upstairs, indicating a higher location.",
        "conceptIds": [
          "arriba"
        ]
      },
      {
        "prompt": "Le das indicaciones a alguien para llegar a tu casa. Escribe al menos dos oraciones usando \"derecha\".",
        "accept": [
          "Cuando llegues al semáforo, gira a la derecha. Mi casa está a la derecha, después de la panadería.",
          "Sigue derecho hasta la esquina y luego dobla a la derecha. Verás mi casa a la derecha, es la que tiene el portón azul."
        ],
        "rule": "A la derecha means to the right, indicating direction.",
        "conceptIds": [
          "derecha"
        ]
      },
      {
        "prompt": "Indica a alguien cómo llegar al parque desde tu ubicación. Escribe al menos dos oraciones usando \"izquierda\".",
        "accept": [
          "Camina dos cuadras y luego gira a la izquierda. El parque está a la izquierda, junto a la escuela.",
          "Después del semáforo, da vuelta a la izquierda. A la izquierda verás la entrada del parque."
        ],
        "rule": "A la izquierda means to the left, indicating direction.",
        "conceptIds": [
          "izquierda"
        ]
      },
      {
        "prompt": "Habla sobre un lugar donde prefieres estar en un día lluvioso. Escribe al menos dos oraciones usando \"adentro\".",
        "accept": [
          "Me gusta quedarme adentro cuando llueve, es más cómodo. Adentro puedo leer un libro o ver una película.",
          "Prefiero estar adentro en un día lluvioso, así no me mojo. Adentro puedo disfrutar de una taza de café caliente."
        ],
        "rule": "Adentro means inside, indicating within a space.",
        "conceptIds": [
          "adentro"
        ]
      },
      {
        "prompt": "Describe lo que te gusta hacer en un día soleado. Escribe al menos dos oraciones usando \"afuera\".",
        "accept": [
          "Me encanta estar afuera disfrutando del sol. Afuera puedo pasear por el parque o hacer un picnic.",
          "En un día soleado, prefiero estar afuera jugando con mis amigos. Afuera el clima es perfecto para actividades al aire libre."
        ],
        "rule": "Afuera means outside, indicating an outdoor location.",
        "conceptIds": [
          "afuera"
        ]
      },
      {
        "prompt": "Habla de un gusto que no haces todos los días. Usa de vez en cuando. Escribe al menos dos oraciones.",
        "accept": [
          "De vez en cuando pido café de olla. Voy al cine de vez en cuando.",
          "De vez en cuando como tacos. Salgo de vez en cuando con amigos."
        ],
        "rule": "De vez en cuando.",
        "conceptIds": [
          "de-vez-en-cuando"
        ]
      },
      {
        "prompt": "Un amigo está impaciente porque algo no sale todavía. Usa tiempo al tiempo. Escribe al menos dos oraciones.",
        "accept": [
          "Tiempo al tiempo, ya vas a ver. No te preocupes, tiempo al tiempo.",
          "Tiempo al tiempo, esto se acomoda. Dale tiempo al tiempo."
        ],
        "rule": "Tiempo al tiempo.",
        "conceptIds": [
          "tiempo-al-tiempo"
        ]
      },
      {
        "prompt": "Un amigo llega sin avisar. Invítalo usando ya que. Escribe al menos dos oraciones.",
        "accept": [
          "Ya que estás aquí, pasa. Ya que hay tiempo, tomamos un café.",
          "Ya que viniste, quédate. Ya que está cerca, vamos juntos."
        ],
        "rule": "Ya que.",
        "conceptIds": [
          "ya-que"
        ]
      }
    ]
  },
  "9": {
    "dialogue": "Mi familia llega el domingo. Mi padre y mi madre vienen en camión. Mi hijo y mi hija se quedan con mi abuela. Mi esposa trabaja ese día, y mi hermano recoge a todos en la terminal. Hay mucha gente, así que salimos temprano.",
    "dialogueEn": "My family arrives on Sunday. My father and my mother come by bus. My son and my daughter stay with my grandmother. My wife works that day, and my brother picks everyone up at the station. There are a lot of people, so we leave early.",
    "grammarRule": "Family nouns take the article or a possessive: mi padre, la madre de Ana. Padres can mean parents. Hermanos can mean siblings, not only brothers.",
    "focusNotes": [
      "Papá and mamá are what you say at home. Padre and madre are a bit more careful.",
      "Esposo and esposa are spouse. Marido is also common for husband.",
      "Hombre and mujer are man and woman. Un hombre, una mujer."
    ],
    "pairs": [
      {
        "es": "Mi familia llega el domingo.",
        "en": "My family arrives on Sunday.",
        "rule": "Familia is singular even when you mean the people in it.",
        "conceptIds": [
          "familia"
        ]
      },
      {
        "es": "Mi padre viene en camión.",
        "en": "My father comes by bus.",
        "rule": "Padre. At home, mi papá is more natural.",
        "conceptIds": [
          "padre"
        ]
      },
      {
        "es": "Mi madre trabaja ese día.",
        "en": "My mother works that day.",
        "rule": "Madre. At home, mi mamá.",
        "conceptIds": [
          "madre"
        ]
      },
      {
        "es": "Mi hijo se queda con mi abuela.",
        "en": "My son stays with my grandmother.",
        "rule": "Hijo is son. Hija is daughter.",
        "conceptIds": [
          "hijo",
          "abuelo"
        ]
      },
      {
        "es": "Mi hija tiene ocho años.",
        "en": "My daughter is eight.",
        "rule": "Hija. Tener + años for age.",
        "conceptIds": [
          "hija"
        ]
      },
      {
        "es": "Mi esposa trabaja el domingo.",
        "en": "My wife works on Sunday.",
        "rule": "Esposa. Esposo is husband.",
        "conceptIds": [
          "esposa",
          "esposo"
        ]
      },
      {
        "es": "Mi hermano recoge a todos.",
        "en": "My brother picks everyone up.",
        "rule": "Hermano. Hermanos can mean brothers and sisters.",
        "conceptIds": [
          "hermano"
        ]
      },
      {
        "es": "Hay mucha gente en la terminal.",
        "en": "There are a lot of people at the station.",
        "rule": "Gente is singular: hay mucha gente, not hay muchas gentes.",
        "conceptIds": [
          "gente"
        ]
      },
      {
        "es": "Un hombre preguntó por la salida.",
        "en": "A man asked about the exit.",
        "rule": "Hombre. Señora and señor are the polite titles.",
        "conceptIds": [
          "hombre"
        ]
      },
      {
        "es": "Una mujer espera en la puerta.",
        "en": "A woman is waiting at the door.",
        "rule": "Mujer.",
        "conceptIds": [
          "mujer"
        ]
      },
      {
        "es": "Mis padres llegan mañana.",
        "en": "My parents arrive tomorrow.",
        "rule": "Padres means parents, not only fathers.",
        "conceptIds": [
          "padre",
          "madre"
        ]
      },
      {
        "es": "Mi abuelo vive en Puebla.",
        "en": "My grandfather lives in Puebla.",
        "rule": "Abuelo. Abuela is grandmother.",
        "conceptIds": [
          "abuelo"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Mi papá viene el domingo.",
        "en": "My dad comes on Sunday.",
        "rule": "Papá at home. Padre is more careful.",
        "conceptIds": [
          "padre"
        ]
      },
      {
        "es": "Mis hermanos llegan juntos.",
        "en": "My siblings arrive together.",
        "rule": "Hermanos can mean the whole set of siblings.",
        "conceptIds": [
          "hermano"
        ]
      },
      {
        "es": "Hay mucha gente.",
        "en": "There are a lot of people.",
        "rule": "Gente stays singular.",
        "conceptIds": [
          "gente"
        ]
      },
      {
        "es": "Su esposa se llama Laura.",
        "en": "His wife’s name is Laura.",
        "rule": "Esposa.",
        "conceptIds": [
          "esposa"
        ]
      },
      {
        "es": "Mi hija se queda con mi madre.",
        "en": "My daughter stays with my mother.",
        "rule": "Hija and madre.",
        "conceptIds": [
          "hija",
          "madre"
        ]
      },
      {
        "es": "Toda la familia come aquí.",
        "en": "The whole family eats here.",
        "rule": "Familia takes singular verbs: come.",
        "conceptIds": [
          "familia"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe cómo es tu familia. Escribe al menos dos oraciones usando la palabra familia.",
        "accept": [
          "Mi familia es muy unida y siempre estamos en contacto. Nos gusta reunirnos los domingos para comer juntos.",
          "Tengo una familia pequeña, solo somos mis padres y yo. Pero nos llevamos muy bien y siempre nos apoyamos."
        ],
        "rule": "Familia is singular, so use singular verbs.",
        "conceptIds": [
          "familia"
        ]
      },
      {
        "prompt": "Habla sobre tu padre y alguna de sus características. Escribe al menos dos oraciones usando la palabra padre.",
        "accept": [
          "Mi padre es una persona muy trabajadora y siempre me da buenos consejos. Le encanta la música y toca la guitarra.",
          "Mi padre es muy alto y tiene el cabello canoso. Siempre ha sido un gran ejemplo para mí."
        ],
        "rule": "Use padre to refer to your father, but papá is more natural at home.",
        "conceptIds": [
          "padre"
        ]
      },
      {
        "prompt": "Describe a tu madre y lo que le gusta hacer. Escribe al menos dos oraciones usando la palabra madre.",
        "accept": [
          "Mi madre es muy cariñosa y le encanta cocinar. Siempre prepara platillos deliciosos para la familia.",
          "Mi madre es una persona muy creativa. Disfruta mucho de la jardinería y siempre tiene plantas hermosas en casa."
        ],
        "rule": "Use madre to refer to your mother, but mamá is more natural at home.",
        "conceptIds": [
          "madre"
        ]
      },
      {
        "prompt": "Habla sobre tu hijo y algo que le guste hacer. Escribe al menos dos oraciones usando la palabra hijo.",
        "accept": [
          "Mi hijo es muy curioso y le encanta aprender sobre dinosaurios. Siempre está leyendo libros sobre ellos.",
          "Mi hijo es muy bueno en los deportes. Le gusta mucho jugar fútbol y es parte del equipo de la escuela."
        ],
        "rule": "Use hijo to talk about your son.",
        "conceptIds": [
          "hijo"
        ]
      },
      {
        "prompt": "Describe a tu hija y alguna de sus aficiones. Escribe al menos dos oraciones usando la palabra hija.",
        "accept": [
          "Mi hija es muy talentosa y le gusta pintar. Tiene muchos cuadros en su habitación que ella misma ha hecho.",
          "Mi hija disfruta mucho de la música y toca el piano. Le encanta participar en recitales y conciertos."
        ],
        "rule": "Use hija to talk about your daughter.",
        "conceptIds": [
          "hija"
        ]
      },
      {
        "prompt": "Habla sobre tu esposa y alguna de sus cualidades. Escribe al menos dos oraciones usando la palabra esposa.",
        "accept": [
          "Mi esposa es muy amable y siempre está dispuesta a ayudar a los demás. Disfruta mucho de leer en su tiempo libre.",
          "Mi esposa es muy organizada y lleva las cuentas de la casa. También le gusta mucho salir a caminar en el parque."
        ],
        "rule": "Use esposa to talk about your wife.",
        "conceptIds": [
          "esposa"
        ]
      },
      {
        "prompt": "Describe a tu esposo y algo que le guste hacer. Escribe al menos dos oraciones usando la palabra esposo.",
        "accept": [
          "Mi esposo es muy inteligente y le gusta resolver crucigramas. Siempre está buscando nuevos desafíos.",
          "Mi esposo es muy apasionado por la cocina. Le encanta experimentar con nuevas recetas los fines de semana."
        ],
        "rule": "Use esposo to talk about your husband; marido is also common.",
        "conceptIds": [
          "esposo"
        ]
      },
      {
        "prompt": "Habla sobre tu hermano y alguna actividad que realicen juntos. Escribe al menos dos oraciones usando la palabra hermano.",
        "accept": [
          "Mi hermano y yo disfrutamos mucho de ir a pescar los fines de semana. También nos gusta jugar videojuegos juntos.",
          "Tengo un hermano menor que es muy divertido. Siempre hacemos bromas y nos reímos mucho cuando estamos juntos."
        ],
        "rule": "Use hermano for brother; hermanos can mean siblings.",
        "conceptIds": [
          "hermano"
        ]
      },
      {
        "prompt": "Describe una situación en la que hay mucha gente. Escribe al menos dos oraciones usando la palabra gente.",
        "accept": [
          "En el concierto había mucha gente y todos estaban muy emocionados. La gente aplaudía y cantaba todas las canciones.",
          "El mercado estaba lleno de gente comprando frutas y verduras. La gente se movía de un puesto a otro buscando las mejores ofertas."
        ],
        "rule": "Gente is singular, so use singular verbs.",
        "conceptIds": [
          "gente"
        ]
      },
      {
        "prompt": "Habla sobre un hombre que admires y por qué. Escribe al menos dos oraciones usando la palabra hombre.",
        "accept": [
          "Admiro mucho a un hombre que trabaja en mi oficina. Siempre tiene una actitud positiva y es muy trabajador.",
          "Conozco a un hombre que es muy generoso y siempre ayuda a los demás. Lo respeto mucho por su compromiso con la comunidad."
        ],
        "rule": "Use hombre to refer to a man.",
        "conceptIds": [
          "hombre"
        ]
      },
      {
        "prompt": "Describe a una mujer que te inspire y sus cualidades. Escribe al menos dos oraciones usando la palabra mujer.",
        "accept": [
          "Una mujer que me inspira es mi profesora de matemáticas. Es muy sabia y siempre encuentra maneras de hacer las clases interesantes.",
          "Conozco a una mujer que es muy valiente y siempre lucha por lo que cree. Es un ejemplo de perseverancia y dedicación."
        ],
        "rule": "Use mujer to refer to a woman.",
        "conceptIds": [
          "mujer"
        ]
      },
      {
        "prompt": "Habla sobre tu abuelo y alguna de sus historias favoritas. Escribe al menos dos oraciones usando la palabra abuelo.",
        "accept": [
          "Mi abuelo siempre cuenta historias de cuando era joven y vivía en el campo. Sus relatos son muy interesantes y llenos de aventuras.",
          "Mi abuelo tiene muchas anécdotas divertidas de sus viajes. Le encanta compartirlas con todos durante las reuniones familiares."
        ],
        "rule": "Use abuelo for grandfather; abuela is grandmother.",
        "conceptIds": [
          "abuelo"
        ]
      }
    ]
  },
  "10": {
    "dialogue": "Dejé la ropa en la cama y el libro en el baño. La comida está en la mesa. ¿Me pasas el teléfono? Voy a la tienda, y luego a la escuela por mi hija. En México casi todos dicen carro. Coche también se entiende.",
    "dialogueEn": "I left the clothes on the bed and the book in the bathroom. The food is on the table. Can you pass me the phone? I’m going to the store, and then to the school for my daughter. In Mexico almost everyone says carro. Coche is also understood.",
    "grammarRule": "These nouns name the day’s things: cama, baño, comida, libro, ropa, carro, teléfono, escuela, tienda. Use el or la: la cama, el baño, la ropa.",
    "focusNotes": [
      "Ropa is clothing in general, and it is singular: la ropa está limpia.",
      "Carro is the everyday Mexican word. Coche is understood and more common in Spain.",
      "Teléfono is the word on the frequency list. In speech, celular is what people usually say for a mobile phone."
    ],
    "pairs": [
      {
        "es": "Dejé la ropa en la cama.",
        "en": "I left the clothes on the bed.",
        "rule": "La ropa, la cama. Both feminine.",
        "conceptIds": [
          "ropa",
          "cama"
        ]
      },
      {
        "es": "El libro está en el baño.",
        "en": "The book is in the bathroom.",
        "rule": "El libro, el baño.",
        "conceptIds": [
          "libro",
          "bano"
        ]
      },
      {
        "es": "La comida está en la mesa.",
        "en": "The food is on the table.",
        "rule": "Comida is the meal, or food in general.",
        "conceptIds": [
          "comida"
        ]
      },
      {
        "es": "¿Me pasas el teléfono?",
        "en": "Can you pass me the phone?",
        "rule": "El teléfono. For a mobile, el celular is what you will hear.",
        "conceptIds": [
          "telefono"
        ]
      },
      {
        "es": "Voy a la tienda.",
        "en": "I’m going to the store.",
        "rule": "La tienda. Ir a.",
        "conceptIds": [
          "tienda"
        ]
      },
      {
        "es": "Luego voy a la escuela.",
        "en": "Then I’m going to the school.",
        "rule": "La escuela.",
        "conceptIds": [
          "escuela"
        ]
      },
      {
        "es": "El carro está afuera.",
        "en": "The car is outside.",
        "rule": "Carro in Mexico. Coche is the other common word.",
        "conceptIds": [
          "carro",
          "coche"
        ]
      },
      {
        "es": "Cierra la puerta del baño.",
        "en": "Close the bathroom door.",
        "rule": "La puerta.",
        "conceptIds": [
          "puerta",
          "bano"
        ]
      },
      {
        "es": "La cama es pequeña.",
        "en": "The bed is small.",
        "rule": "Cama is feminine.",
        "conceptIds": [
          "cama",
          "pequeno"
        ]
      },
      {
        "es": "Necesito comprar comida.",
        "en": "I need to buy food.",
        "rule": "Comida without an article when you mean food in general.",
        "conceptIds": [
          "comida",
          "comprar"
        ]
      },
      {
        "es": "Mi hija sale de la escuela a las dos.",
        "en": "My daughter leaves school at two.",
        "rule": "Salir de la escuela.",
        "conceptIds": [
          "escuela",
          "hija"
        ]
      },
      {
        "es": "El celular no tiene batería.",
        "en": "The phone has no battery.",
        "rule": "Celular is the everyday Mexican word for a mobile phone.",
        "conceptIds": [
          "celular",
          "telefono"
        ]
      }
    ],
    "grammar": [
      {
        "es": "La ropa está en la cama.",
        "en": "The clothes are on the bed.",
        "rule": "Ropa is singular: está, not están.",
        "conceptIds": [
          "ropa",
          "cama"
        ]
      },
      {
        "es": "Voy al baño.",
        "en": "I’m going to the bathroom.",
        "rule": "Al baño.",
        "conceptIds": [
          "bano"
        ]
      },
      {
        "es": "El carro es nuevo.",
        "en": "The car is new.",
        "rule": "Carro in Mexico.",
        "conceptIds": [
          "carro",
          "nuevo"
        ]
      },
      {
        "es": "¿Dónde está mi teléfono?",
        "en": "Where is my phone?",
        "rule": "Teléfono or celular.",
        "conceptIds": [
          "telefono"
        ]
      },
      {
        "es": "La tienda abre a las nueve.",
        "en": "The store opens at nine.",
        "rule": "La tienda.",
        "conceptIds": [
          "tienda"
        ]
      },
      {
        "es": "Compré un libro.",
        "en": "I bought a book.",
        "rule": "Un libro.",
        "conceptIds": [
          "libro"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Imagina que estás en tu casa y necesitas hablar sobre la ropa que vas a usar hoy. Describe al menos dos oraciones usando la palabra ropa.",
        "accept": [
          "La ropa que voy a usar hoy es muy cómoda. Elegí un conjunto de ropa casual para estar en casa.",
          "Hoy quiero usar ropa ligera porque hace calor. Mi ropa favorita es una camiseta y pantalones cortos."
        ],
        "rule": "Ropa is singular.",
        "conceptIds": [
          "ropa"
        ]
      },
      {
        "prompt": "Estás en tu habitación y alguien te pregunta sobre tu cama. Describe al menos dos oraciones usando la palabra cama.",
        "accept": [
          "Mi cama es muy cómoda y grande. Me encanta mi cama porque tiene sábanas suaves.",
          "La cama está al lado de la ventana. Siempre hago la cama por la mañana."
        ],
        "rule": "Cama is feminine.",
        "conceptIds": [
          "cama"
        ]
      },
      {
        "prompt": "Alguien te pregunta sobre el libro que estás leyendo actualmente. Responde con al menos dos oraciones usando la palabra libro.",
        "accept": [
          "El libro que estoy leyendo es muy interesante. Me gusta leer un libro cada mes.",
          "Estoy leyendo un libro sobre historia. Este libro tiene muchas ilustraciones."
        ],
        "rule": "Libro is masculine.",
        "conceptIds": [
          "libro"
        ]
      },
      {
        "prompt": "Estás en casa y necesitas hablar sobre el baño. Describe al menos dos oraciones usando la palabra baño.",
        "accept": [
          "El baño está limpio y ordenado. Siempre uso toallas blancas en el baño.",
          "Voy a remodelar el baño pronto. El baño tiene una ducha muy grande."
        ],
        "rule": "Baño is masculine.",
        "conceptIds": [
          "bano"
        ]
      },
      {
        "prompt": "Estás organizando una comida en casa y alguien te pregunta sobre lo que vas a preparar. Responde con al menos dos oraciones usando la palabra comida.",
        "accept": [
          "Voy a preparar una comida mexicana para mis amigos. La comida incluirá tacos y guacamole.",
          "La comida será a las dos de la tarde. Me encanta preparar comida tradicional para mis invitados."
        ],
        "rule": "Comida is feminine.",
        "conceptIds": [
          "comida"
        ]
      },
      {
        "prompt": "Necesitas llamar a alguien y buscas el teléfono. Habla sobre el teléfono usando al menos dos oraciones.",
        "accept": [
          "El teléfono está en la mesa del comedor. Necesito el teléfono para hacer una llamada importante.",
          "No encuentro el teléfono por ningún lado. Creo que dejé el teléfono en la sala."
        ],
        "rule": "Teléfono is masculine.",
        "conceptIds": [
          "telefono"
        ]
      },
      {
        "prompt": "Vas a salir y necesitas tu celular. Describe al menos dos oraciones usando la palabra celular.",
        "accept": [
          "Mi celular siempre está conmigo cuando salgo. No puedo olvidar el celular porque lo uso para todo.",
          "El celular está cargado y listo para usar. Siempre llevo mi celular en el bolso."
        ],
        "rule": "Celular is masculine.",
        "conceptIds": [
          "celular"
        ]
      },
      {
        "prompt": "Vas a salir a la tienda y alguien te pregunta qué necesitas comprar. Responde con al menos dos oraciones usando la palabra tienda.",
        "accept": [
          "Voy a la tienda a comprar leche y pan. La tienda está cerca de mi casa, así que no tardaré mucho.",
          "Necesito ir a la tienda por algunas frutas. La tienda tiene una buena selección de productos frescos."
        ],
        "rule": "Tienda is feminine.",
        "conceptIds": [
          "tienda"
        ]
      },
      {
        "prompt": "Alguien te pregunta sobre tu experiencia en la escuela. Describe al menos dos oraciones usando la palabra escuela.",
        "accept": [
          "La escuela fue una etapa muy importante en mi vida. Aprendí mucho en la escuela y conocí a muchos amigos.",
          "Siempre recuerdo con cariño mi escuela primaria. La escuela tenía un gran patio de juegos."
        ],
        "rule": "Escuela is feminine.",
        "conceptIds": [
          "escuela"
        ]
      },
      {
        "prompt": "Estás planeando un viaje y mencionas el carro. Describe al menos dos oraciones usando la palabra carro.",
        "accept": [
          "Voy a revisar el carro antes de salir de viaje. El carro necesita una limpieza y revisar el aceite.",
          "El carro está listo para el viaje. Siempre reviso las llantas del carro antes de un viaje largo."
        ],
        "rule": "Carro is masculine.",
        "conceptIds": [
          "carro"
        ]
      },
      {
        "prompt": "Alguien te pregunta sobre el coche que viste en el concesionario. Describe al menos dos oraciones usando la palabra coche.",
        "accept": [
          "El coche que vi era de color rojo y muy moderno. Me gustó mucho el diseño del coche.",
          "Estoy pensando en comprar ese coche. El coche tiene un buen precio y es muy eficiente."
        ],
        "rule": "Coche is masculine.",
        "conceptIds": [
          "coche"
        ]
      },
      {
        "prompt": "Estás en casa y alguien te pregunta sobre la puerta principal. Describe al menos dos oraciones usando la palabra puerta.",
        "accept": [
          "La puerta principal es de madera y muy resistente. Siempre cierro la puerta con llave por seguridad.",
          "Pinté la puerta de un color azul claro. La puerta tiene una hermosa manija de bronce."
        ],
        "rule": "Puerta is feminine.",
        "conceptIds": [
          "puerta"
        ]
      },
      {
        "prompt": "Alguien te pregunta por tu nuevo apartamento. Describe al menos dos oraciones usando la palabra pequeño.",
        "accept": [
          "El apartamento es pequeño pero muy acogedor. Me gusta el diseño compacto y moderno del lugar.",
          "Aunque el apartamento es pequeño, tiene todo lo necesario. Disfruto la comodidad de un espacio pequeño."
        ],
        "rule": "Pequeño means small.",
        "conceptIds": [
          "pequeno"
        ]
      },
      {
        "prompt": "Vas a comprar un celular nuevo. Describe al menos dos oraciones usando la palabra nuevo.",
        "accept": [
          "Quiero un celular nuevo que tenga buena cámara. Estoy buscando un modelo nuevo que sea rápido y eficiente.",
          "Voy a ahorrar para un celular nuevo. Siempre me emociono con la tecnología nueva."
        ],
        "rule": "Nuevo usually follows the noun.",
        "conceptIds": [
          "nuevo"
        ]
      }
    ]
  },
  "11": {
    "dialogue": "Mi hermano es más alto que yo, pero yo soy más fuerte. Hoy está ocupado y un poco preocupado. Su jefe es viejo y muy serio. Yo estoy triste porque se canceló la junta. No estoy loco: sí era importante.",
    "dialogueEn": "My brother is taller than me, but I’m stronger. Today he’s busy and a little worried. His boss is old and very serious. I’m sad because the meeting was canceled. I’m not crazy: it really was important.",
    "grammarRule": "Most adjectives follow the noun and agree with it: un hombre alto, una mujer alta. A few shorten before a masculine singular noun: un buen día, el primer piso.",
    "focusNotes": [
      "Fuerte and triste keep one form for both genders. Alto and bajo change: alto, alta, bajo, baja.",
      "Viejo is normal for things. For a person, mayor is kinder.",
      "Estar ocupado, estar preocupado, and estar triste describe a state today, not a personality."
    ],
    "pairs": [
      {
        "es": "Mi hermano es más alto que yo.",
        "en": "My brother is taller than me.",
        "rule": "Alto agrees: alto, alta, altos, altas. Más alto que means taller than.",
        "conceptIds": [
          "alto"
        ]
      },
      {
        "es": "La mesa es baja.",
        "en": "The table is low.",
        "rule": "Bajo is short for a person and low for a thing.",
        "conceptIds": [
          "bajo"
        ]
      },
      {
        "es": "Yo soy más fuerte.",
        "en": "I’m stronger.",
        "rule": "Fuerte does not change for gender. Más fuerte que.",
        "conceptIds": [
          "fuerte"
        ]
      },
      {
        "es": "Hoy está ocupado.",
        "en": "He’s busy today.",
        "rule": "Estar ocupado is a state. Ser ocupado would mean a busy kind of person.",
        "conceptIds": [
          "ocupado"
        ]
      },
      {
        "es": "Está un poco preocupado.",
        "en": "He’s a little worried.",
        "rule": "Preocupado agrees: preocupado, preocupada.",
        "conceptIds": [
          "preocupado"
        ]
      },
      {
        "es": "Estoy triste porque se canceló.",
        "en": "I’m sad because it was canceled.",
        "rule": "Estar triste is how you feel now.",
        "conceptIds": [
          "triste"
        ]
      },
      {
        "es": "No estoy loco.",
        "en": "I’m not crazy.",
        "rule": "Loco agrees: loco, loca. ¿Estás loco? is common and blunt.",
        "conceptIds": [
          "loco"
        ]
      },
      {
        "es": "Su jefe es viejo.",
        "en": "His boss is old.",
        "rule": "Viejo for a person can sound blunt. Mayor is safer.",
        "conceptIds": [
          "viejo",
          "mayor"
        ]
      },
      {
        "es": "El departamento es pequeño.",
        "en": "The apartment is small.",
        "rule": "Pequeño agrees: pequeño, pequeña.",
        "conceptIds": [
          "pequeno"
        ]
      },
      {
        "es": "Es un buen día para caminar.",
        "en": "It’s a good day to walk.",
        "rule": "Bueno becomes buen before a masculine singular noun.",
        "conceptIds": [
          "buen"
        ]
      },
      {
        "es": "Vivo en el primer piso.",
        "en": "I live on the first floor.",
        "rule": "Primero becomes primer before a masculine singular noun.",
        "conceptIds": [
          "primer",
          "primero"
        ]
      },
      {
        "es": "Una mujer alta entró a la oficina.",
        "en": "A tall woman walked into the office.",
        "rule": "Alta matches mujer. The adjective follows the noun.",
        "conceptIds": [
          "alto"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Mi hermana es más alta que yo.",
        "en": "My sister is taller than me.",
        "rule": "Alta matches hermana.",
        "conceptIds": [
          "alto"
        ]
      },
      {
        "es": "Estoy ocupada hoy.",
        "en": "I’m busy today.",
        "rule": "A woman says ocupada. Estar, not ser.",
        "conceptIds": [
          "ocupado"
        ]
      },
      {
        "es": "El sillón es bajo.",
        "en": "The armchair is low.",
        "rule": "Bajo for a low thing.",
        "conceptIds": [
          "bajo"
        ]
      },
      {
        "es": "Un buen café, por favor.",
        "en": "A good coffee, please.",
        "rule": "Buen, not bueno, before café.",
        "conceptIds": [
          "buen"
        ]
      },
      {
        "es": "Mi abuelo es mayor.",
        "en": "My grandfather is elderly.",
        "rule": "Mayor is the kinder word for an older person.",
        "conceptIds": [
          "mayor",
          "viejo"
        ]
      },
      {
        "es": "La caja es pequeña.",
        "en": "The box is small.",
        "rule": "Pequeña matches caja.",
        "conceptIds": [
          "pequeno"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe a algún amigo o amiga tuyo usando la palabra 'alto'. ¿Es más alto o más baja que tú? Escribe al menos dos oraciones.",
        "accept": [
          "Mi amiga Laura es muy alta. Ella es más alta que yo por unos centímetros.",
          "Mi amigo Juan es alto y siempre destaca en las fotos. Es más alto que todos en su familia."
        ],
        "rule": "Alto agrees with the noun. Más alto que means taller than.",
        "conceptIds": [
          "alto"
        ]
      },
      {
        "prompt": "Piensa en un objeto que tengas en casa y descríbelo usando la palabra 'bajo'. Escribe al menos dos oraciones.",
        "accept": [
          "Tengo una mesa baja en la sala. Es perfecta para tomar café y leer.",
          "El sofá de la sala es bastante bajo. Es cómodo para descansar los pies."
        ],
        "rule": "Bajo is short for a person and low for a thing.",
        "conceptIds": [
          "bajo"
        ]
      },
      {
        "prompt": "Describe una persona que conoces usando la palabra 'fuerte'. Escribe al menos dos oraciones.",
        "accept": [
          "Mi hermano es muy fuerte. Siempre me ayuda a cargar cosas pesadas.",
          "Conozco a una mujer que tiene una voz muy fuerte. Se escucha desde lejos cuando habla."
        ],
        "rule": "Fuerte does not change for gender. A loud sound can also be fuerte.",
        "conceptIds": [
          "fuerte"
        ]
      },
      {
        "prompt": "Habla sobre cómo te sientes hoy usando la palabra 'ocupado'. Escribe al menos dos oraciones.",
        "accept": [
          "Hoy me siento muy ocupado. Tengo muchas tareas que terminar antes de la noche.",
          "Esta semana he estado ocupado con el trabajo. No he tenido tiempo para descansar."
        ],
        "rule": "Estar ocupado is a state today. A bathroom can also be ocupado.",
        "conceptIds": [
          "ocupado"
        ]
      },
      {
        "prompt": "Piensa en una situación que te haya tenido 'preocupado' recientemente y descríbela. Escribe al menos dos oraciones.",
        "accept": [
          "Estuve preocupado por mi examen de matemáticas. No sabía si iba a aprobar.",
          "La salud de mi abuela me ha tenido preocupado últimamente. Espero que se recupere pronto."
        ],
        "rule": "Preocupado.",
        "conceptIds": [
          "preocupado"
        ]
      },
      {
        "prompt": "Describe un momento reciente en el que te hayas sentido 'triste'. Escribe al menos dos oraciones.",
        "accept": [
          "Me sentí muy triste cuando mi amigo se mudó a otra ciudad. Lo voy a extrañar mucho.",
          "Hace poco vi una película que me hizo sentir triste. La historia era muy conmovedora."
        ],
        "rule": "Triste.",
        "conceptIds": [
          "triste"
        ]
      },
      {
        "prompt": "Imagina que alguien te dice que tu idea es una locura. Responde usando la palabra 'loco'. Escribe al menos dos oraciones.",
        "accept": [
          "¿Estás loco? Mi idea es genial y diferente. A veces hay que pensar fuera de lo común.",
          "No estoy loco, simplemente soy creativo. Las mejores ideas parecen locuras al principio."
        ],
        "rule": "¿Estás loco? is common and blunt.",
        "conceptIds": [
          "loco"
        ]
      },
      {
        "prompt": "Describe un objeto que tengas en casa y que sea 'viejo'. Escribe al menos dos oraciones.",
        "accept": [
          "Tengo un reloj viejo que perteneció a mi abuelo. Aunque no funciona, lo conservo por su valor sentimental.",
          "En mi sala hay un sillón viejo que he tenido por años. Es muy cómodo a pesar de su edad."
        ],
        "rule": "Viejo is normal for things. For a person, mayor is kinder.",
        "conceptIds": [
          "viejo"
        ]
      },
      {
        "prompt": "Habla sobre una persona que conoces que sea 'mayor' que tú. Escribe al menos dos oraciones.",
        "accept": [
          "Mi tía es mayor que yo por veinte años. Siempre me da consejos muy sabios.",
          "Conozco a un señor mayor que vive en mi vecindario. Es muy amable y siempre tiene una sonrisa."
        ],
        "rule": "Mayor is the safer word for an older person.",
        "conceptIds": [
          "mayor"
        ]
      },
      {
        "prompt": "Describe un lugar que conoces usando la palabra 'pequeño'. Escribe al menos dos oraciones.",
        "accept": [
          "Hay un café pequeño cerca de mi casa que me encanta. Es acogedor y tranquilo.",
          "El jardín de mi abuela es pequeño pero muy bonito. Tiene muchas flores de colores."
        ],
        "rule": "Pequeño.",
        "conceptIds": [
          "pequeno"
        ]
      },
      {
        "prompt": "Habla sobre un 'buen' amigo que tengas. Escribe al menos dos oraciones.",
        "accept": [
          "Tengo un buen amigo que siempre está a mi lado. Nos conocemos desde la infancia.",
          "Mi buen amigo Carlos es muy leal. Siempre puedo contar con él en momentos difíciles."
        ],
        "rule": "Bueno becomes buen only before a masculine singular noun.",
        "conceptIds": [
          "buen"
        ]
      },
      {
        "prompt": "Describe tu 'primer' día en un trabajo o escuela. Escribe al menos dos oraciones.",
        "accept": [
          "Mi primer día en la universidad fue emocionante. Conocí a muchos compañeros nuevos.",
          "El primer día en mi nuevo trabajo fue un poco abrumador. Había mucho que aprender."
        ],
        "rule": "Primero becomes primer in that same slot.",
        "conceptIds": [
          "primer"
        ]
      },
      {
        "prompt": "Usa 'primero' para comenzar una historia. Escribe al menos dos oraciones.",
        "accept": [
          "Primero, me desperté temprano para preparar todo. Luego, salí de casa rumbo al aeropuerto.",
          "Primero, pensé que sería un día normal. Pero todo cambió cuando recibí una llamada inesperada."
        ],
        "rule": "Primero opens the story.",
        "conceptIds": [
          "primero"
        ]
      }
    ]
  },
  "12": {
    "dialogue": "El depa nuevo es pequeño, pero la renta es importante. ¿Es posible pagar menos? No es igual al de antes. El otro era raro y estaba lejos. Este es normal, y es necesario firmar hoy. Rápido, antes de que llegue alguien más.",
    "dialogueEn": "The new apartment is small, but the rent matters. Is it possible to pay less? It isn’t the same as the last one. The other one was strange and far away. This one is normal, and we need to sign today. Quickly, before someone else arrives.",
    "grammarRule": "Ser names what something is like: es nuevo, es importante. Estar names a state: está ocupado, está cerrado. Seguro changes: es seguro means it is safe, estoy seguro means I am sure.",
    "focusNotes": [
      "Nuevo usually follows the noun: un depa nuevo. Before the noun it can mean another one: un nuevo intento.",
      "Igual a means the same as. Diferente de or diferente a both appear; en México, diferente a is common.",
      "Rápido can be an adjective or an adverb: un camión rápido, ven rápido."
    ],
    "pairs": [
      {
        "es": "El depa nuevo es pequeño.",
        "en": "The new apartment is small.",
        "rule": "Nuevo follows the noun and agrees: nuevo, nueva.",
        "conceptIds": [
          "nuevo",
          "pequeno"
        ]
      },
      {
        "es": "La renta es importante.",
        "en": "The rent is important.",
        "rule": "Importante does not change for gender. Es importante + infinitive also works.",
        "conceptIds": [
          "importante"
        ]
      },
      {
        "es": "¿Es posible pagar menos?",
        "en": "Is it possible to pay less?",
        "rule": "Es posible + infinitive.",
        "conceptIds": [
          "posible"
        ]
      },
      {
        "es": "No es igual al de antes.",
        "en": "It isn’t the same as the last one.",
        "rule": "Igual a, not igual que, when you mean the same as a thing.",
        "conceptIds": [
          "igual"
        ]
      },
      {
        "es": "El otro era raro.",
        "en": "The other one was strange.",
        "rule": "Raro is strange or odd, not rare in everyday talk.",
        "conceptIds": [
          "raro"
        ]
      },
      {
        "es": "Este es normal.",
        "en": "This one is normal.",
        "rule": "Normal stays normal for both genders.",
        "conceptIds": [
          "normal"
        ]
      },
      {
        "es": "Es necesario firmar hoy.",
        "en": "It’s necessary to sign today.",
        "rule": "Es necesario + infinitive.",
        "conceptIds": [
          "necesario"
        ]
      },
      {
        "es": "Ven rápido.",
        "en": "Come quickly.",
        "rule": "Rápido after a verb is an adverb: quickly.",
        "conceptIds": [
          "rapido"
        ]
      },
      {
        "es": "Estoy seguro de que sí.",
        "en": "I’m sure of it.",
        "rule": "Estoy seguro means I am sure. Es seguro means it is safe.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "El barrio es seguro.",
        "en": "The neighborhood is safe.",
        "rule": "Ser seguro is safe. Estar seguro is sure.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "No es imposible.",
        "en": "It isn’t impossible.",
        "rule": "Imposible is the opposite of posible.",
        "conceptIds": [
          "imposible",
          "posible"
        ]
      },
      {
        "es": "Es diferente a lo que pensé.",
        "en": "It’s different from what I thought.",
        "rule": "Diferente a is the everyday Mexican form.",
        "conceptIds": [
          "diferente"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Tengo un celular nuevo.",
        "en": "I have a new phone.",
        "rule": "Nuevo after the noun.",
        "conceptIds": [
          "nuevo"
        ]
      },
      {
        "es": "Es importante llegar temprano.",
        "en": "It’s important to arrive early.",
        "rule": "Es importante + infinitive.",
        "conceptIds": [
          "importante"
        ]
      },
      {
        "es": "Estoy seguro.",
        "en": "I’m sure.",
        "rule": "Estar seguro: sure.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "La calle es segura de noche.",
        "en": "The street is safe at night.",
        "rule": "Ser seguro: safe. Segura matches calle.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "No es igual a la foto.",
        "en": "It isn’t the same as the photo.",
        "rule": "Igual a.",
        "conceptIds": [
          "igual"
        ]
      },
      {
        "es": "Es necesario esperar.",
        "en": "It’s necessary to wait.",
        "rule": "Es necesario + infinitive.",
        "conceptIds": [
          "necesario"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás comprando un teléfono. Describe cómo es el teléfono que te interesa. Usa la palabra \"nuevo\" y escribe al menos dos oraciones.",
        "accept": [
          "El teléfono que quiero comprar es nuevo. Tiene todas las características modernas que necesito.",
          "Es un modelo nuevo y tiene una cámara excelente. Me gusta que sea tan innovador."
        ],
        "rule": "Nuevo usually follows the noun.",
        "conceptIds": [
          "nuevo"
        ]
      },
      {
        "prompt": "Estás hablando sobre un proyecto en el trabajo. Explica por qué es importante. Usa la palabra \"importante\" y escribe al menos dos oraciones.",
        "accept": [
          "Este proyecto es importante para la empresa porque aumentará las ventas. Además, es importante para mi desarrollo profesional.",
          "Es importante terminar el proyecto a tiempo para cumplir con nuestros objetivos. También es importante para mejorar nuestra reputación en el mercado."
        ],
        "rule": "Importante is used to indicate significance.",
        "conceptIds": [
          "importante"
        ]
      },
      {
        "prompt": "Estás planeando unas vacaciones. Comenta si es posible viajar el próximo mes. Usa la palabra \"posible\" y escribe al menos dos oraciones.",
        "accept": [
          "Es posible que viajemos el próximo mes si encontramos buenos precios. También es posible que visitemos varios lugares interesantes.",
          "Viajar el próximo mes es posible si obtenemos los días libres en el trabajo. Además, es posible que podamos ahorrar suficiente dinero."
        ],
        "rule": "Posible suggests something can happen.",
        "conceptIds": [
          "posible"
        ]
      },
      {
        "prompt": "Te preguntan si puedes asistir a un evento mañana. Explica por qué es imposible para ti. Usa la palabra \"imposible\" y escribe al menos dos oraciones.",
        "accept": [
          "Es imposible asistir al evento porque tengo una reunión importante. Además, es imposible cambiar mis planes a última hora.",
          "Mañana será imposible para mí porque tengo que trabajar todo el día. También es imposible porque ya tengo compromisos familiares."
        ],
        "rule": "Imposible is used when something cannot happen.",
        "conceptIds": [
          "imposible"
        ]
      },
      {
        "prompt": "Estás comparando dos camisas. Describe cómo son y si son igual. Usa la palabra \"igual\" y escribe al menos dos oraciones.",
        "accept": [
          "Las camisas son casi igual en color, pero una es más cara. No son igual en diseño, una es más formal.",
          "Ambas camisas son igual en calidad, pero una es más grande. Me gustan porque son igual de cómodas."
        ],
        "rule": "Igual a means the same as.",
        "conceptIds": [
          "igual"
        ]
      },
      {
        "prompt": "Te encuentras un objeto en casa que nunca habías visto. Comenta por qué te parece raro. Usa la palabra \"raro\" y escribe al menos dos oraciones.",
        "accept": [
          "Este objeto es raro porque nunca lo había visto antes. Además, es raro que esté en mi casa sin que yo lo haya comprado.",
          "Es raro encontrar algo así aquí, parece muy antiguo. También es raro que nadie sepa de dónde vino."
        ],
        "rule": "Raro is used to describe something strange.",
        "conceptIds": [
          "raro"
        ]
      },
      {
        "prompt": "Alguien te pregunta cómo fue tu día. Describe si fue normal. Usa la palabra \"normal\" y escribe al menos dos oraciones.",
        "accept": [
          "Mi día fue bastante normal, sin sorpresas. Todo fue como de costumbre en el trabajo.",
          "Hoy fue un día normal, hice mis tareas diarias. No ocurrió nada fuera de lo normal."
        ],
        "rule": "Normal describes something usual or typical.",
        "conceptIds": [
          "normal"
        ]
      },
      {
        "prompt": "Hablas sobre un trámite que tienes que hacer. Explica por qué es necesario. Usa la palabra \"necesario\" y escribe al menos dos oraciones.",
        "accept": [
          "Es necesario completar este trámite para obtener el permiso. También es necesario para evitar multas en el futuro.",
          "El trámite es necesario para poder viajar al extranjero. Además, es necesario para cumplir con los requisitos legales."
        ],
        "rule": "Necesario indicates something essential or required.",
        "conceptIds": [
          "necesario"
        ]
      },
      {
        "prompt": "Alguien te pregunta cómo haces ejercicio. Explica si lo haces rápido. Usa la palabra \"rápido\" y escribe al menos dos oraciones.",
        "accept": [
          "Hago ejercicio rápido porque tengo poco tiempo. Me gusta hacerlo rápido para mantener un buen ritmo cardiaco.",
          "Prefiero hacer ejercicio rápido para quemar más calorías. Además, hacerlo rápido me ayuda a terminar antes."
        ],
        "rule": "Rápido means quickly after a verb.",
        "conceptIds": [
          "rapido"
        ]
      },
      {
        "prompt": "Alguien te pregunta si estás seguro de tus planes. Responde y luego comenta si el lugar es seguro. Usa la palabra \"seguro\" y escribe al menos dos oraciones.",
        "accept": [
          "Sí, estoy seguro de mis planes para mañana. Además, el lugar donde iremos es muy seguro.",
          "Estoy seguro de que todo saldrá bien. El lugar es seguro, así que no hay de qué preocuparse."
        ],
        "rule": "Estar seguro is sure. Ser seguro is safe.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "prompt": "Hablas sobre dos películas que viste. Explica por qué son diferente. Usa la palabra \"diferente\" y escribe al menos dos oraciones.",
        "accept": [
          "Las películas son diferente en estilo, una es de comedia y la otra es de drama. Además, son diferente en el mensaje que transmiten.",
          "Una película es diferente a la otra porque tiene un enfoque más artístico. También son diferente en la forma en que desarrollan a los personajes."
        ],
        "rule": "Diferente a is used in Mexico for different from.",
        "conceptIds": [
          "diferente"
        ]
      }
    ]
  },
  "13": {
    "dialogue": "La última vez el café estaba malo. Hoy pedí el segundo, y está correcto. El vaso es bonito. La próxima semana vuelvo. El trato fue perfecto, y el lugar está tranquilo. Mi abuela dice que la taza es hermosa. Vinimos juntos.",
    "dialogueEn": "Last time the coffee was bad. Today I ordered the second one, and it’s correct. The glass is pretty. Next week I’ll come back. The service was perfect, and the place is calm. My grandmother says the cup is beautiful. We came together.",
    "grammarRule": "Último and próximo usually come before the noun: la última vez, la próxima semana. Malo becomes mal before a masculine singular noun: mal tiempo.",
    "focusNotes": [
      "Juntos means together. Junta, as a meeting, is a different word.",
      "Correcto is right, as in the correct answer. Tranquilo is calm, and also “don’t worry.”",
      "Hermoso and bonito both mean beautiful or pretty. Bonito is the lighter everyday word."
    ],
    "pairs": [
      {
        "es": "La última vez el café estaba malo.",
        "en": "Last time the coffee was bad.",
        "rule": "Última matches vez. Malo agrees: malo, mala.",
        "conceptIds": [
          "ultimo",
          "malo"
        ]
      },
      {
        "es": "Pedí el segundo.",
        "en": "I ordered the second one.",
        "rule": "Segundo. Segundo can also mean a second of time.",
        "conceptIds": [
          "segundo"
        ]
      },
      {
        "es": "Está correcto.",
        "en": "It’s correct.",
        "rule": "Correcto.",
        "conceptIds": [
          "correcto"
        ]
      },
      {
        "es": "El vaso es bonito.",
        "en": "The glass is pretty.",
        "rule": "Bonito agrees: bonito, bonita.",
        "conceptIds": [
          "bonito"
        ]
      },
      {
        "es": "La próxima semana vuelvo.",
        "en": "Next week I’ll come back.",
        "rule": "Próxima matches semana. Próximo usually comes before the noun.",
        "conceptIds": [
          "proximo"
        ]
      },
      {
        "es": "El trato fue perfecto.",
        "en": "The service was perfect.",
        "rule": "Perfecto agrees: perfecto, perfecta.",
        "conceptIds": [
          "perfecto"
        ]
      },
      {
        "es": "El lugar está tranquilo.",
        "en": "The place is calm.",
        "rule": "Tranquilo. Tranquilo also means don’t worry.",
        "conceptIds": [
          "tranquilo"
        ]
      },
      {
        "es": "La taza es hermosa.",
        "en": "The cup is beautiful.",
        "rule": "Hermosa matches taza.",
        "conceptIds": [
          "hermoso"
        ]
      },
      {
        "es": "Vinimos juntos.",
        "en": "We came together.",
        "rule": "Juntos. Juntas if everyone is feminine.",
        "conceptIds": [
          "junto"
        ]
      },
      {
        "es": "Hace mal tiempo.",
        "en": "The weather is bad.",
        "rule": "Malo becomes mal before a masculine singular noun.",
        "conceptIds": [
          "malo"
        ]
      },
      {
        "es": "Es la última vez.",
        "en": "It’s the last time.",
        "rule": "Última vez.",
        "conceptIds": [
          "ultimo"
        ]
      },
      {
        "es": "Tranquilo, no pasa nada.",
        "en": "Don’t worry, it’s fine.",
        "rule": "Tranquilo can calm someone down.",
        "conceptIds": [
          "tranquilo"
        ]
      }
    ],
    "grammar": [
      {
        "es": "La última semana fue difícil.",
        "en": "Last week was difficult.",
        "rule": "Última before semana.",
        "conceptIds": [
          "ultimo"
        ]
      },
      {
        "es": "La comida estaba mala.",
        "en": "The food was bad.",
        "rule": "Mala matches comida.",
        "conceptIds": [
          "malo"
        ]
      },
      {
        "es": "Nos vemos la próxima semana.",
        "en": "See you next week.",
        "rule": "Próxima semana.",
        "conceptIds": [
          "proximo"
        ]
      },
      {
        "es": "La respuesta es correcta.",
        "en": "The answer is correct.",
        "rule": "Correcta matches respuesta.",
        "conceptIds": [
          "correcto"
        ]
      },
      {
        "es": "Quédate tranquila.",
        "en": "Stay calm.",
        "rule": "Tranquila if you are speaking to a woman.",
        "conceptIds": [
          "tranquilo"
        ]
      },
      {
        "es": "Llegamos juntos.",
        "en": "We arrived together.",
        "rule": "Juntos.",
        "conceptIds": [
          "junto"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe la última película que viste. Usa la palabra 'último' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "La última película que vi fue muy emocionante. Me gustó mucho el último giro de la trama.",
          "Mi último viaje al cine fue para ver una película de acción. La última escena fue increíble."
        ],
        "rule": "Último usually comes before the noun.",
        "conceptIds": [
          "ultimo"
        ]
      },
      {
        "prompt": "Habla de un día con mal clima que recuerdes. Usa la palabra 'malo' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "Recuerdo un día con mal tiempo, llovió todo el día. Fue un día malo para salir a pasear.",
          "El clima estuvo muy malo el fin de semana pasado. No pudimos hacer nuestro picnic por el mal tiempo."
        ],
        "rule": "Malo becomes mal before a masculine singular noun: mal tiempo.",
        "conceptIds": [
          "malo"
        ]
      },
      {
        "prompt": "Cuenta algo que pasó en el segundo día de tu último viaje. Usa la palabra 'segundo' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "El segundo día de mi viaje fuimos a la playa. Fue el mejor día del viaje.",
          "En el segundo día visitamos un museo. El segundo evento del día fue una cena en un restaurante local."
        ],
        "rule": "Segundo can also mean a second of time.",
        "conceptIds": [
          "segundo"
        ]
      },
      {
        "prompt": "Describe una situación en la que alguien te dio la respuesta correcta. Usa la palabra 'correcto' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "En el examen, mi compañero me dio la respuesta correcta. Gracias a eso, saqué una buena nota.",
          "Le pregunté al profesor y él me dio la respuesta correcta. Ahora entiendo mejor el tema."
        ],
        "rule": "Correcto means correct or right.",
        "conceptIds": [
          "correcto"
        ]
      },
      {
        "prompt": "Describe un lugar bonito que hayas visitado recientemente. Usa la palabra 'bonito' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "Visité un parque muy bonito el fin de semana pasado. Las flores eran especialmente bonitas.",
          "Encontré un café muy bonito en el centro de la ciudad. El ambiente era tan bonito que no quería irme."
        ],
        "rule": "Bonito means pretty.",
        "conceptIds": [
          "bonito"
        ]
      },
      {
        "prompt": "Habla sobre tus planes para el próximo fin de semana. Usa la palabra 'próximo' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "El próximo fin de semana planeo ir a la montaña. Espero que el clima esté mejor que el fin de semana pasado.",
          "Quiero descansar el próximo sábado y el próximo domingo. Tal vez vea una película el próximo sábado."
        ],
        "rule": "Próximo usually comes before the noun.",
        "conceptIds": [
          "proximo"
        ]
      },
      {
        "prompt": "Describe un momento perfecto que hayas vivido. Usa la palabra 'perfecto' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "El día de mi graduación fue perfecto. Todo salió como lo había planeado.",
          "Fui a una cena con amigos y fue un momento perfecto. La comida y la compañía eran perfectas."
        ],
        "rule": "Perfecto means perfect.",
        "conceptIds": [
          "perfecto"
        ]
      },
      {
        "prompt": "Describe un lugar tranquilo donde te gusta pasar el tiempo. Usa la palabra 'tranquilo' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "Me encanta ir al parque porque es muy tranquilo. Es mi lugar tranquilo favorito para leer.",
          "Hay un café tranquilo cerca de mi casa. Me gusta ir allí cuando quiero estar tranquilo."
        ],
        "rule": "Tranquilo can also mean don’t worry.",
        "conceptIds": [
          "tranquilo"
        ]
      },
      {
        "prompt": "Describe un paisaje hermoso que hayas visto. Usa la palabra 'hermoso' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "Vi un paisaje hermoso en mi último viaje a la montaña. Los colores del atardecer eran verdaderamente hermosos.",
          "El mar en Cancún tiene un color hermoso. El paisaje es tan hermoso que te deja sin palabras."
        ],
        "rule": "Hermoso means beautiful.",
        "conceptIds": [
          "hermoso"
        ]
      },
      {
        "prompt": "Habla sobre una actividad que haces junto a alguien más. Usa la palabra 'junto' en tu respuesta. Escribe al menos dos oraciones.",
        "accept": [
          "Me gusta correr junto a mi perro cada mañana. Es un momento especial para nosotros.",
          "Siempre cocino junto a mi madre los domingos. Disfrutamos mucho estar juntos en la cocina."
        ],
        "rule": "Juntos means together.",
        "conceptIds": [
          "junto"
        ]
      }
    ]
  },
  "14": {
    "dialogue": "Quiero la camisa negra, no la blanca. La roja es más larga. Es un café especial, y el libro está interesante. El barrio no es pobre, pero hoy el café está peor. La tienda está abierta. A las ocho está cerrada. El pan está duro.",
    "dialogueEn": "I want the black shirt, not the white one. The red one is longer. It’s a special coffee, and the book is interesting. The neighborhood isn’t poor, but today the coffee is worse. The store is open. At eight it’s closed. The bread is hard.",
    "grammarRule": "Colors follow the noun and agree: una camisa negra. Abierto and cerrado describe a state, so they take estar: la tienda está abierta.",
    "focusNotes": [
      "Peor is worse. Mejor is better.",
      "Largo is long. Corto is short for length, not for a person’s height.",
      "Lindo is pretty, very common in Mexico. Bonito is close."
    ],
    "pairs": [
      {
        "es": "Quiero la camisa negra.",
        "en": "I want the black shirt.",
        "rule": "Negra matches camisa. The color follows the noun.",
        "conceptIds": [
          "negro"
        ]
      },
      {
        "es": "No la blanca.",
        "en": "Not the white one.",
        "rule": "Blanca.",
        "conceptIds": [
          "blanco"
        ]
      },
      {
        "es": "La roja es más larga.",
        "en": "The red one is longer.",
        "rule": "Roja and larga.",
        "conceptIds": [
          "rojo",
          "largo"
        ]
      },
      {
        "es": "Es un café especial.",
        "en": "It’s a special coffee.",
        "rule": "Especial does not change for gender.",
        "conceptIds": [
          "especial"
        ]
      },
      {
        "es": "El libro está interesante.",
        "en": "The book is interesting.",
        "rule": "Interesante. Estar here is how it feels right now; ser interesante is also common.",
        "conceptIds": [
          "interesante"
        ]
      },
      {
        "es": "El barrio no es pobre.",
        "en": "The neighborhood isn’t poor.",
        "rule": "Pobre does not change for gender.",
        "conceptIds": [
          "pobre"
        ]
      },
      {
        "es": "Hoy el café está peor.",
        "en": "Today the coffee is worse.",
        "rule": "Peor is worse. Mejor is better.",
        "conceptIds": [
          "peor"
        ]
      },
      {
        "es": "La tienda está abierta.",
        "en": "The store is open.",
        "rule": "Estar abierta.",
        "conceptIds": [
          "abierto"
        ]
      },
      {
        "es": "A las ocho está cerrada.",
        "en": "At eight it’s closed.",
        "rule": "Estar cerrada.",
        "conceptIds": [
          "cerrado"
        ]
      },
      {
        "es": "El pan está duro.",
        "en": "The bread is hard.",
        "rule": "Duro. A hard day can also be un día duro.",
        "conceptIds": [
          "duro"
        ]
      },
      {
        "es": "Qué vestido tan lindo.",
        "en": "What a pretty dress.",
        "rule": "Lindo is the everyday pretty in Mexico.",
        "conceptIds": [
          "lindo"
        ]
      },
      {
        "es": "La calle es larga.",
        "en": "The street is long.",
        "rule": "Larga matches calle.",
        "conceptIds": [
          "largo"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Tengo un carro negro.",
        "en": "I have a black car.",
        "rule": "Negro after the noun.",
        "conceptIds": [
          "negro"
        ]
      },
      {
        "es": "La puerta está cerrada.",
        "en": "The door is closed.",
        "rule": "Estar cerrada.",
        "conceptIds": [
          "cerrado"
        ]
      },
      {
        "es": "La tienda está abierta.",
        "en": "The store is open.",
        "rule": "Estar abierta.",
        "conceptIds": [
          "abierto"
        ]
      },
      {
        "es": "Este café está peor que el de ayer.",
        "en": "This coffee is worse than yesterday’s.",
        "rule": "Peor que.",
        "conceptIds": [
          "peor"
        ]
      },
      {
        "es": "Es una pregunta interesante.",
        "en": "It’s an interesting question.",
        "rule": "Interesante.",
        "conceptIds": [
          "interesante"
        ]
      },
      {
        "es": "Qué día tan lindo.",
        "en": "What a lovely day.",
        "rule": "Lindo.",
        "conceptIds": [
          "lindo"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe tu ropa favorita usando el color negro. Escribe al menos dos oraciones usando la palabra negro.",
        "accept": [
          "Mi chaqueta favorita es de cuero negro. Siempre me siento elegante cuando la uso.",
          "Tengo un vestido negro que uso para ocasiones especiales. Me encanta cómo resalta mi estilo."
        ],
        "rule": "Colors follow the noun and agree.",
        "conceptIds": [
          "negro"
        ]
      },
      {
        "prompt": "Describe un objeto en tu casa que sea de color blanco. Escribe al menos dos oraciones usando la palabra blanco.",
        "accept": [
          "En mi sala tengo un sofá blanco muy cómodo. Siempre lo mantengo limpio porque es mi favorito.",
          "La mesa de mi comedor es de mármol blanco. Me gusta cómo se ve con la luz del sol."
        ],
        "rule": "Colors follow the noun and agree.",
        "conceptIds": [
          "blanco"
        ]
      },
      {
        "prompt": "Habla sobre una experiencia que tuviste con un objeto rojo. Escribe al menos dos oraciones usando la palabra rojo.",
        "accept": [
          "Recibí un coche nuevo de color rojo como regalo. Es muy llamativo y siempre recibo cumplidos.",
          "Compré un bolso rojo que combina con todo. Me hace sentir más segura cuando lo llevo."
        ],
        "rule": "Colors follow the noun and agree.",
        "conceptIds": [
          "rojo"
        ]
      },
      {
        "prompt": "Describe un viaje largo que hayas hecho. Escribe al menos dos oraciones usando la palabra largo.",
        "accept": [
          "El año pasado hice un viaje largo a la playa. Fueron más de diez horas en carretera, pero valió la pena.",
          "Recuerdo un vuelo largo a Europa que me dejó exhausto. Sin embargo, la aventura fue increíble."
        ],
        "rule": "Largo is length. Height uses alto.",
        "conceptIds": [
          "largo"
        ]
      },
      {
        "prompt": "Describe un momento especial que hayas vivido. Escribe al menos dos oraciones usando la palabra especial.",
        "accept": [
          "El día de mi graduación fue muy especial para mí. Toda mi familia estuvo presente para celebrarlo.",
          "Mi cumpleaños de este año fue especial porque lo celebré con mis amigos más cercanos. Recibí muchos regalos y cariño."
        ],
        "rule": "Use 'especial' to describe something unique or important.",
        "conceptIds": [
          "especial"
        ]
      },
      {
        "prompt": "Describe un libro interesante que hayas leído recientemente. Escribe al menos dos oraciones usando la palabra interesante.",
        "accept": [
          "Leí un libro interesante sobre la historia de México. Aprendí muchas cosas nuevas que no sabía.",
          "Acabo de terminar una novela interesante que me recomendó un amigo. La trama me mantuvo enganchado hasta el final."
        ],
        "rule": "Use 'interesante' to describe something that captures attention or curiosity.",
        "conceptIds": [
          "interesante"
        ]
      },
      {
        "prompt": "Describe una situación en la que te sentiste pobre. Escribe al menos dos oraciones usando la palabra pobre.",
        "accept": [
          "Durante mis estudios universitarios, a menudo me sentía pobre. Tuve que trabajar mucho para poder pagar mis gastos.",
          "Hubo un tiempo en que mi familia pasó por dificultades económicas y nos sentíamos pobres. Sin embargo, siempre nos mantuvimos unidos."
        ],
        "rule": "Use 'pobre' to describe a lack of wealth or resources.",
        "conceptIds": [
          "pobre"
        ]
      },
      {
        "prompt": "Habla sobre un momento en que algo fue peor de lo esperado. Escribe al menos dos oraciones usando la palabra peor.",
        "accept": [
          "El clima fue peor de lo que imaginaba durante mis vacaciones. Llovió casi todos los días y no pudimos disfrutar de la playa.",
          "La comida en el restaurante fue peor de lo que esperaba. Los platillos llegaron fríos y el servicio fue lento."
        ],
        "rule": "Use 'peor' to compare something negatively.",
        "conceptIds": [
          "peor"
        ]
      },
      {
        "prompt": "Describe un lugar que está abierto ahora mismo y que te gusta visitar. Escribe al menos dos oraciones usando la palabra abierto.",
        "accept": [
          "El café de la esquina está abierto ahora mismo y es mi lugar favorito. Me encanta ir por un café y leer un libro allí.",
          "La librería del centro siempre está abierta hasta tarde. A menudo voy a buscar nuevos libros para mi colección."
        ],
        "rule": "Estar abierta: the store is open right now.",
        "conceptIds": [
          "abierto"
        ]
      },
      {
        "prompt": "Habla sobre un lugar que estaba cerrado cuando intentaste visitarlo. Escribe al menos dos oraciones usando la palabra cerrado.",
        "accept": [
          "Quise ir al museo el lunes, pero estaba cerrado. Me sentí decepcionado porque tenía muchas ganas de ver la exposición.",
          "Llegué al restaurante a las diez de la noche y ya estaba cerrado. Tendré que planear mejor mi próxima visita."
        ],
        "rule": "Use 'cerrado' to describe a place that is not open.",
        "conceptIds": [
          "cerrado"
        ]
      },
      {
        "prompt": "Describe un alimento que resultó ser duro cuando lo comiste. Escribe al menos dos oraciones usando la palabra duro.",
        "accept": [
          "El pan que compré ayer estaba muy duro. No pude comerlo y tuve que hacer tostadas en su lugar.",
          "La carne en mi plato estaba tan dura que fue difícil de cortar. La próxima vez pediré algo diferente."
        ],
        "rule": "Use 'duro' to describe something difficult to chew or break.",
        "conceptIds": [
          "duro"
        ]
      },
      {
        "prompt": "Describe un lugar lindo que hayas visitado recientemente. Escribe al menos dos oraciones usando la palabra lindo.",
        "accept": [
          "Visité un parque muy lindo el fin de semana pasado. Las flores estaban en plena floración y el paisaje era impresionante.",
          "El pueblo que conocí durante mis vacaciones era muy lindo. Sus calles empedradas y casas coloridas eran encantadoras."
        ],
        "rule": "Use 'lindo' to describe something pretty or charming.",
        "conceptIds": [
          "lindo"
        ]
      }
    ]
  },
  "15": {
    "dialogue": "La película es divertida y mi hermano es gracioso. La señora de la taquilla es amable. Tuve un día terrible: el tráfico está horrible. Aun así, la tarde está agradable. El servicio fue excelente. La siguiente calle es Reforma. Ya estoy preparado.",
    "dialogueEn": "The movie is fun and my brother is funny. The woman at the ticket window is kind. I had a terrible day: the traffic is horrible. Even so, the afternoon is pleasant. The service was excellent. The next street is Reforma. I’m ready now.",
    "grammarRule": "Opinion adjectives follow the noun and agree: una película divertida, un día terrible. Siguiente usually comes before the noun: la siguiente calle.",
    "focusNotes": [
      "Divertido is fun. Gracioso is funny, the kind of person who makes you laugh.",
      "Tonto is silly. It is lighter than estúpido.",
      "Preparado with estar means ready."
    ],
    "pairs": [
      {
        "es": "La película es divertida.",
        "en": "The movie is fun.",
        "rule": "Divertida matches película.",
        "conceptIds": [
          "divertido"
        ]
      },
      {
        "es": "Mi hermano es gracioso.",
        "en": "My brother is funny.",
        "rule": "Gracioso is funny.",
        "conceptIds": [
          "gracioso"
        ]
      },
      {
        "es": "La señora es muy amable.",
        "en": "The woman is very kind.",
        "rule": "Amable does not change for gender.",
        "conceptIds": [
          "amable"
        ]
      },
      {
        "es": "Es una pregunta inteligente.",
        "en": "It’s a smart question.",
        "rule": "Inteligente.",
        "conceptIds": [
          "inteligente"
        ]
      },
      {
        "es": "El tráfico está horrible.",
        "en": "The traffic is horrible.",
        "rule": "Horrible.",
        "conceptIds": [
          "horrible"
        ]
      },
      {
        "es": "Tuve un día terrible.",
        "en": "I had a terrible day.",
        "rule": "Terrible.",
        "conceptIds": [
          "terrible"
        ]
      },
      {
        "es": "El servicio fue excelente.",
        "en": "The service was excellent.",
        "rule": "Excelente.",
        "conceptIds": [
          "excelente"
        ]
      },
      {
        "es": "Qué idea tan fantástica.",
        "en": "What a fantastic idea.",
        "rule": "Fantástica matches idea.",
        "conceptIds": [
          "fantastico"
        ]
      },
      {
        "es": "Fue un viaje maravilloso.",
        "en": "It was a wonderful trip.",
        "rule": "Maravilloso.",
        "conceptIds": [
          "maravilloso"
        ]
      },
      {
        "es": "La siguiente calle es Reforma.",
        "en": "The next street is Reforma.",
        "rule": "Siguiente usually comes before the noun.",
        "conceptIds": [
          "siguiente"
        ]
      },
      {
        "es": "La tarde está agradable.",
        "en": "The afternoon is pleasant.",
        "rule": "Agradable.",
        "conceptIds": [
          "agradable"
        ]
      },
      {
        "es": "Es una receta simple.",
        "en": "It’s a simple recipe.",
        "rule": "Simple.",
        "conceptIds": [
          "simple"
        ]
      },
      {
        "es": "Qué lugar tan precioso.",
        "en": "What a lovely place.",
        "rule": "Precioso.",
        "conceptIds": [
          "precioso"
        ]
      },
      {
        "es": "No seas tonto.",
        "en": "Don’t be silly.",
        "rule": "Tonto is silly, and it is blunt.",
        "conceptIds": [
          "tonto"
        ]
      },
      {
        "es": "Ya estoy preparado.",
        "en": "I’m ready now.",
        "rule": "Estar preparado means ready.",
        "conceptIds": [
          "preparado"
        ]
      }
    ],
    "grammar": [
      {
        "es": "La fiesta fue divertida.",
        "en": "The party was fun.",
        "rule": "Divertida matches fiesta.",
        "conceptIds": [
          "divertido"
        ]
      },
      {
        "es": "El mesero es amable.",
        "en": "The waiter is kind.",
        "rule": "Amable.",
        "conceptIds": [
          "amable"
        ]
      },
      {
        "es": "La siguiente pregunta es fácil.",
        "en": "The next question is easy.",
        "rule": "Siguiente before the noun.",
        "conceptIds": [
          "siguiente"
        ]
      },
      {
        "es": "El plan es excelente.",
        "en": "The plan is excellent.",
        "rule": "Excelente.",
        "conceptIds": [
          "excelente"
        ]
      },
      {
        "es": "Estoy preparada.",
        "en": "I’m ready.",
        "rule": "A woman says preparada.",
        "conceptIds": [
          "preparado"
        ]
      },
      {
        "es": "Qué día tan maravilloso.",
        "en": "What a wonderful day.",
        "rule": "Maravilloso.",
        "conceptIds": [
          "maravilloso"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe una situación reciente que fue muy divertida y explica por qué lo fue. Usa la palabra \"divertido\" y escribe al menos dos oraciones.",
        "accept": [
          "La fiesta del sábado fue muy divertida. Todos bailamos y nos reímos mucho.",
          "El viaje al parque de diversiones fue divertido. Nos subimos a todas las montañas rusas."
        ],
        "rule": "Divertida matches película.",
        "conceptIds": [
          "divertido"
        ]
      },
      {
        "prompt": "Piensa en alguien que conozcas que sea muy gracioso. Describe cómo te hace sentir y por qué te gusta su humor. Usa la palabra \"gracioso\" y escribe al menos dos oraciones.",
        "accept": [
          "Mi primo es muy gracioso. Siempre cuenta chistes que me hacen reír.",
          "Mi amiga Ana es graciosa. Su forma de imitar a las personas es muy cómica."
        ],
        "rule": "Gracioso is the person who makes you laugh.",
        "conceptIds": [
          "gracioso"
        ]
      },
      {
        "prompt": "Piensa en una persona que consideres muy amable y describe una situación en la que demostró su amabilidad. Usa la palabra \"amable\" y escribe al menos dos oraciones.",
        "accept": [
          "Mi vecina es muy amable. Siempre me ayuda con las compras cuando lo necesito.",
          "Mi profesor es amable. Siempre tiene tiempo para resolver nuestras dudas."
        ],
        "rule": "Amable means kind.",
        "conceptIds": [
          "amable"
        ]
      },
      {
        "prompt": "Describe a alguien que consideres muy inteligente y menciona una situación que lo demuestre. Usa la palabra \"inteligente\" y escribe al menos dos oraciones.",
        "accept": [
          "Mi hermana es muy inteligente. Siempre saca las mejores calificaciones en la escuela.",
          "Mi jefe es inteligente. Siempre encuentra soluciones rápidas a los problemas."
        ],
        "rule": "Inteligente means smart.",
        "conceptIds": [
          "inteligente"
        ]
      },
      {
        "prompt": "Piensa en una experiencia que hayas tenido que fue horrible y describe por qué lo fue. Usa la palabra \"horrible\" y escribe al menos dos oraciones.",
        "accept": [
          "El tráfico esta mañana fue horrible. Me tomó dos horas llegar al trabajo.",
          "La película que vimos ayer fue horrible. No entendí nada de la trama."
        ],
        "rule": "Horrible means horrible.",
        "conceptIds": [
          "horrible"
        ]
      },
      {
        "prompt": "Describe un día que fue terrible para ti y explica las razones. Usa la palabra \"terrible\" y escribe al menos dos oraciones.",
        "accept": [
          "Ayer fue un día terrible. Perdí mi cartera y llegué tarde al trabajo.",
          "El clima hoy es terrible. No ha dejado de llover desde la mañana."
        ],
        "rule": "Terrible means terrible.",
        "conceptIds": [
          "terrible"
        ]
      },
      {
        "prompt": "Piensa en un servicio que recibiste recientemente que fue excelente y explica por qué lo consideraste así. Usa la palabra \"excelente\" y escribe al menos dos oraciones.",
        "accept": [
          "El servicio en el restaurante fue excelente. Los meseros fueron muy atentos.",
          "La atención en la tienda fue excelente. Me ayudaron a encontrar justo lo que buscaba."
        ],
        "rule": "Excelente means excellent.",
        "conceptIds": [
          "excelente"
        ]
      },
      {
        "prompt": "Recuerda un evento que fue fantástico para ti y describe qué lo hizo especial. Usa la palabra \"fantástico\" y escribe al menos dos oraciones.",
        "accept": [
          "El concierto al que fui el sábado fue fantástico. La banda tocó todas mis canciones favoritas.",
          "La fiesta de cumpleaños de mi amiga fue fantástica. Hubo música en vivo y una decoración increíble."
        ],
        "rule": "Fantástico means fantastic.",
        "conceptIds": [
          "fantastico"
        ]
      },
      {
        "prompt": "Describe un lugar que hayas visitado que te pareció maravilloso y explica por qué. Usa la palabra \"maravilloso\" y escribe al menos dos oraciones.",
        "accept": [
          "El paisaje de la playa era maravilloso. El agua era cristalina y la arena muy suave.",
          "El museo que visité en el centro fue maravilloso. Las exposiciones eran muy interesantes."
        ],
        "rule": "Maravilloso means wonderful.",
        "conceptIds": [
          "maravilloso"
        ]
      },
      {
        "prompt": "Imagina que estás dando instrucciones a alguien. Usa la palabra \"siguiente\" para indicar el próximo paso y escribe al menos dos oraciones.",
        "accept": [
          "Después de doblar a la izquierda, la siguiente calle es donde debes girar a la derecha. Ahí verás un parque.",
          "Toma el autobús número 5 y bájate en la siguiente parada. Ahí encontrarás la tienda que buscas."
        ],
        "rule": "Siguiente usually comes before the noun.",
        "conceptIds": [
          "siguiente"
        ]
      },
      {
        "prompt": "Piensa en una actividad que encuentres muy agradable y describe por qué disfrutas hacerla. Usa la palabra \"agradable\" y escribe al menos dos oraciones.",
        "accept": [
          "Leer un libro en el jardín es muy agradable. Me relaja y me ayuda a desconectar del mundo.",
          "Pasear en bicicleta por el parque es una actividad agradable. Me encanta sentir el viento en la cara."
        ],
        "rule": "Agradable means pleasant.",
        "conceptIds": [
          "agradable"
        ]
      },
      {
        "prompt": "Describe algo que consideres simple pero eficaz y explica por qué lo crees así. Usa la palabra \"simple\" y escribe al menos dos oraciones.",
        "accept": [
          "El diseño de la silla es simple, pero muy cómodo. No necesita adornos para ser funcional.",
          "La receta de la sopa es simple, pero deliciosa. Solo lleva tres ingredientes."
        ],
        "rule": "Simple means simple.",
        "conceptIds": [
          "simple"
        ]
      },
      {
        "prompt": "Piensa en algo que encuentres precioso y describe por qué lo consideras así. Usa la palabra \"precioso\" y escribe al menos dos oraciones.",
        "accept": [
          "El anillo que me regaló mi abuela es precioso. Tiene un diseño único y muchos recuerdos.",
          "El atardecer en la playa es precioso. Los colores del cielo son impresionantes."
        ],
        "rule": "Precioso means lovely.",
        "conceptIds": [
          "precioso"
        ]
      },
      {
        "prompt": "Describe una situación en la que alguien actuó de forma tonta y explica por qué lo consideras así. Usa la palabra \"tonto\" y escribe al menos dos oraciones.",
        "accept": [
          "Mi amigo se olvidó de apagar el horno, fue muy tonto. Afortunadamente, no pasó nada grave.",
          "Fue tonto de mi parte salir sin paraguas cuando estaba nublado. Me empapé por completo."
        ],
        "rule": "Tonto means silly.",
        "conceptIds": [
          "tonto"
        ]
      },
      {
        "prompt": "Cuenta sobre una vez que estuviste muy preparado para algo importante y cómo te sentiste. Usa la palabra \"preparado\" y escribe al menos dos oraciones.",
        "accept": [
          "Estaba muy preparado para mi entrevista de trabajo. Había estudiado todas las posibles preguntas.",
          "Me sentí preparado para la presentación. Practiqué varias veces frente al espejo."
        ],
        "rule": "Estar preparado means ready.",
        "conceptIds": [
          "preparado"
        ]
      }
    ]
  },
  "16": {
    "dialogue": "Estoy perdido y creo que estás equivocado. Esa calle es peligrosa de noche. Tengo mi propio carro, pero el documento todavía no es oficial. Estoy orgulloso de haber llegado. Querida Ana, gracias por esperar. Estoy muerto de cansancio.",
    "dialogueEn": "I’m lost and I think you’re wrong. That street is dangerous at night. I have my own car, but the document isn’t official yet. I’m proud I made it. Dear Ana, thanks for waiting. I’m dead tired.",
    "grammarRule": "Estar perdido, estar equivocado, and estar orgulloso are states. Ser peligroso and ser oficial describe what something is.",
    "focusNotes": [
      "Muerto can mean dead. Estoy muerto de cansancio means I’m exhausted.",
      "Querido is dear, as in a letter: querida Ana.",
      "Estúpido and idiota are blunt. Use them only with people who talk that way with you."
    ],
    "pairs": [
      {
        "es": "Estoy muerto de cansancio.",
        "en": "I’m dead tired.",
        "rule": "Estoy muerto here means exhausted.",
        "conceptIds": [
          "muerto"
        ]
      },
      {
        "es": "Querida Ana, gracias por esperar.",
        "en": "Dear Ana, thanks for waiting.",
        "rule": "Querida opens a note to a woman.",
        "conceptIds": [
          "querido"
        ]
      },
      {
        "es": "Esa es la verdadera razón.",
        "en": "That is the real reason.",
        "rule": "Verdadera matches razón.",
        "conceptIds": [
          "verdadero"
        ]
      },
      {
        "es": "Ella es capaz de hacerlo.",
        "en": "She is able to do it.",
        "rule": "Capaz de + infinitive.",
        "conceptIds": [
          "capaz"
        ]
      },
      {
        "es": "Esa calle es peligrosa de noche.",
        "en": "That street is dangerous at night.",
        "rule": "Peligrosa matches calle.",
        "conceptIds": [
          "peligroso"
        ]
      },
      {
        "es": "Estoy perdido.",
        "en": "I’m lost.",
        "rule": "Estar perdido.",
        "conceptIds": [
          "perdido"
        ]
      },
      {
        "es": "Estás equivocado.",
        "en": "You’re wrong.",
        "rule": "Estar equivocado means mistaken.",
        "conceptIds": [
          "equivocado"
        ]
      },
      {
        "es": "Ese billete es falso.",
        "en": "That bill is fake.",
        "rule": "Falso.",
        "conceptIds": [
          "falso"
        ]
      },
      {
        "es": "Estoy orgulloso de ti.",
        "en": "I’m proud of you.",
        "rule": "Orgulloso de.",
        "conceptIds": [
          "orgulloso"
        ]
      },
      {
        "es": "Tengo mi propio carro.",
        "en": "I have my own car.",
        "rule": "Propio usually comes before the noun.",
        "conceptIds": [
          "propio",
          "carro"
        ]
      },
      {
        "es": "Es un error humano.",
        "en": "It’s a human error.",
        "rule": "Humano.",
        "conceptIds": [
          "humano"
        ]
      },
      {
        "es": "Todavía no es oficial.",
        "en": "It isn’t official yet.",
        "rule": "Oficial. Todavía no.",
        "conceptIds": [
          "oficial",
          "todavia"
        ]
      },
      {
        "es": "Nos vemos en un lugar público.",
        "en": "We’ll meet in a public place.",
        "rule": "Público agrees: público, pública.",
        "conceptIds": [
          "publico"
        ]
      },
      {
        "es": "Fue un error estúpido.",
        "en": "It was a stupid mistake.",
        "rule": "Estúpido is blunt.",
        "conceptIds": [
          "estupido"
        ]
      },
      {
        "es": "Qué comentario tan idiota.",
        "en": "What an idiotic comment.",
        "rule": "Idiota does not change for gender.",
        "conceptIds": [
          "idiota"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Estoy perdida.",
        "en": "I’m lost.",
        "rule": "A woman says perdida.",
        "conceptIds": [
          "perdido"
        ]
      },
      {
        "es": "Creo que estás equivocada.",
        "en": "I think you’re wrong.",
        "rule": "Equivocada if you are speaking to a woman.",
        "conceptIds": [
          "equivocado"
        ]
      },
      {
        "es": "El barrio es peligroso de noche.",
        "en": "The neighborhood is dangerous at night.",
        "rule": "Peligroso.",
        "conceptIds": [
          "peligroso"
        ]
      },
      {
        "es": "Es mi propia decisión.",
        "en": "It’s my own decision.",
        "rule": "Propia matches decisión.",
        "conceptIds": [
          "propio"
        ]
      },
      {
        "es": "La noticia ya es oficial.",
        "en": "The news is official now.",
        "rule": "Oficial.",
        "conceptIds": [
          "oficial"
        ]
      },
      {
        "es": "Estoy orgullosa de ti.",
        "en": "I’m proud of you.",
        "rule": "A woman says orgullosa.",
        "conceptIds": [
          "orgulloso"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe cómo te sientes después de un largo día de trabajo. Usa la expresión \"muerto de cansancio\" y escribe al menos dos oraciones.",
        "accept": [
          "Hoy tuve un día muy pesado en la oficina. Estoy muerto de cansancio y solo quiero dormir.",
          "Después de correr 10 kilómetros, estoy muerto de cansancio. Necesito descansar urgentemente."
        ],
        "rule": "Use \"muerto de cansancio\" to express exhaustion.",
        "conceptIds": [
          "muerto"
        ]
      },
      {
        "prompt": "Escribe un saludo para una carta dirigida a un amigo. Usa la palabra \"querido\" y escribe al menos dos oraciones.",
        "accept": [
          "Querido Juan, espero que estés bien. Quería contarte sobre mi nuevo trabajo.",
          "Querida Ana, te extraño mucho. Espero que podamos vernos pronto."
        ],
        "rule": "Use \"querido\" or \"querida\" to address someone in a letter.",
        "conceptIds": [
          "querido"
        ]
      },
      {
        "prompt": "Escribe sobre algo que consideras verdadero en tu vida. Usa la palabra \"verdadero\" y escribe al menos dos oraciones.",
        "accept": [
          "El verdadero amor es incondicional. Creo que es la base de cualquier relación.",
          "Para mí, la verdadera felicidad está en las pequeñas cosas. Disfruto mucho de los momentos simples."
        ],
        "rule": "Use \"verdadero\" to express truth or reality.",
        "conceptIds": [
          "verdadero"
        ]
      },
      {
        "prompt": "Describe algo que sabes hacer bien. Usa la expresión \"capaz de\" y escribe al menos dos oraciones.",
        "accept": [
          "Soy capaz de cocinar una cena deliciosa en poco tiempo. Me encanta experimentar con nuevas recetas.",
          "Soy capaz de resolver problemas complejos de matemáticas. Siempre he disfrutado de los desafíos intelectuales."
        ],
        "rule": "Use \"capaz de\" followed by an infinitive to express ability.",
        "conceptIds": [
          "capaz"
        ]
      },
      {
        "prompt": "Piensa en un lugar que consideras peligroso y descríbelo. Usa la palabra \"peligroso\" y escribe al menos dos oraciones.",
        "accept": [
          "El callejón detrás de mi casa es muy peligroso por la noche. Prefiero no pasar por ahí cuando está oscuro.",
          "La carretera antigua es peligrosa porque está llena de baches. Es mejor tomar la nueva ruta."
        ],
        "rule": "Use \"peligroso\" to describe something unsafe.",
        "conceptIds": [
          "peligroso"
        ]
      },
      {
        "prompt": "Imagina que estás en una ciudad desconocida. Describe cómo te sientes usando la palabra \"perdido\" y escribe al menos dos oraciones.",
        "accept": [
          "Estoy completamente perdido en esta ciudad. No reconozco ninguna de las calles.",
          "Me siento perdido sin un mapa. Necesito encontrar a alguien que me pueda ayudar."
        ],
        "rule": "Use \"perdido\" to express feeling lost.",
        "conceptIds": [
          "perdido"
        ]
      },
      {
        "prompt": "Recuerda una vez que cometiste un error. Describe la situación usando la palabra \"equivocado\" y escribe al menos dos oraciones.",
        "accept": [
          "Pensé que la reunión era a las 3, pero estaba equivocado. Llegué una hora tarde.",
          "Estaba equivocado al pensar que podía hacerlo solo. Necesité la ayuda de mis amigos."
        ],
        "rule": "Use \"equivocado\" to express being wrong or mistaken.",
        "conceptIds": [
          "equivocado"
        ]
      },
      {
        "prompt": "Habla sobre algo que descubriste que era falso. Usa la palabra \"falso\" y escribe al menos dos oraciones.",
        "accept": [
          "La noticia sobre el cierre de la tienda era falsa. Todavía está abierta y funcionando.",
          "Me vendieron un reloj que resultó ser falso. Fue una gran decepción."
        ],
        "rule": "Use \"falso\" to describe something untrue or fake.",
        "conceptIds": [
          "falso"
        ]
      },
      {
        "prompt": "Comparte un momento en el que te sentiste orgulloso de algo. Usa la expresión \"orgulloso de\" y escribe al menos dos oraciones.",
        "accept": [
          "Estoy muy orgulloso de mi hijo por sus logros en la escuela. Ha trabajado muy duro este año.",
          "Me siento orgulloso de haber terminado mi primer maratón. Fue un desafío personal enorme."
        ],
        "rule": "Use \"orgulloso de\" to express pride in something.",
        "conceptIds": [
          "orgulloso"
        ]
      },
      {
        "prompt": "Imagina que acabas de comprar un auto. Describe la emoción de tener tu propio vehículo usando la palabra \"propio\" y escribe al menos dos oraciones.",
        "accept": [
          "Estoy emocionado de finalmente tener mi propio coche. Ahora puedo viajar cuando quiera.",
          "Es increíble tener mi propio auto. Ya no tengo que depender del transporte público."
        ],
        "rule": "Use \"propio\" to express ownership.",
        "conceptIds": [
          "propio"
        ]
      },
      {
        "prompt": "Describe una característica que consideras muy humana. Usa la palabra \"humano\" y escribe al menos dos oraciones.",
        "accept": [
          "La empatía es una característica muy humana. Nos permite conectar con los demás a un nivel profundo.",
          "Cometer errores es algo muy humano. Todos aprendemos de nuestras experiencias."
        ],
        "rule": "Use \"humano\" to describe human traits.",
        "conceptIds": [
          "humano"
        ]
      },
      {
        "prompt": "Habla sobre un documento que necesitas que sea oficial. Usa la palabra \"oficial\" y escribe al menos dos oraciones.",
        "accept": [
          "Necesito que mi título universitario sea oficial para poder trabajar en el extranjero. Es un proceso que lleva tiempo.",
          "El contrato aún no es oficial. Estamos esperando las firmas finales."
        ],
        "rule": "Use \"oficial\" to describe something legally recognized.",
        "conceptIds": [
          "oficial"
        ]
      },
      {
        "prompt": "Describe un evento al que asististe que fue público. Usa la palabra \"público\" y escribe al menos dos oraciones.",
        "accept": [
          "El concierto en el parque fue un evento público increíble. Había miles de personas disfrutando de la música.",
          "Asistí a una exposición de arte público la semana pasada. Fue una experiencia muy enriquecedora."
        ],
        "rule": "Use \"público\" to describe something open to everyone.",
        "conceptIds": [
          "publico"
        ]
      },
      {
        "prompt": "Recuerda una situación en la que alguien hizo algo estúpido. Usa la palabra \"estúpido\" y escribe al menos dos oraciones.",
        "accept": [
          "Fue estúpido de mi parte olvidar las llaves dentro del coche. Ahora tengo que esperar al cerrajero.",
          "Fue estúpido intentar cruzar la calle sin mirar. Casi me atropellan."
        ],
        "rule": "Use \"estúpido\" to describe something foolish or silly.",
        "conceptIds": [
          "estupido"
        ]
      },
      {
        "prompt": "Describe una situación en la que alguien actuó como un idiota. Usa la palabra \"idiota\" y escribe al menos dos oraciones.",
        "accept": [
          "El conductor que se pasó el semáforo en rojo fue un idiota. Puso en peligro a todos los que estaban en la calle.",
          "Fue idiota de mi parte no leer las instrucciones antes de armar el mueble. Ahora tengo que empezar de nuevo."
        ],
        "rule": "Use \"idiota\" to describe idiotic behavior.",
        "conceptIds": [
          "idiota"
        ]
      }
    ]
  },
  "17": {
    "dialogue": "Hola. Mi hermano está ocupado, así que yo busco el carro. El depa nuevo es pequeño, pero el barrio es seguro. Mi familia llega pronto. ¿Me ayudas, por favor? La comida está adentro. Suerte, y adiós.",
    "dialogueEn": "Hi. My brother is busy, so I’m looking for the car. The new apartment is small, but the neighborhood is safe. My family arrives soon. Can you help me, please? The food is inside. Good luck, and bye.",
    "grammarRule": "Everyday words check. Use the everyday word the sentence needs, and make the adjective agree.",
    "focusNotes": [
      "This check uses the everyday words: people, places, greetings, and the small words that hold a sentence together.",
      "Estar for a state today: ocupado, triste, seguro as in sure. Ser for a quality: seguro as in safe, importante, nuevo."
    ],
    "pairs": [
      {
        "es": "Hola, buenos días.",
        "en": "Hi, good morning.",
        "rule": "Hola and buenos días.",
        "conceptIds": [
          "hola",
          "buenos-dias"
        ]
      },
      {
        "es": "Mi hermano está ocupado.",
        "en": "My brother is busy.",
        "rule": "Estar ocupado.",
        "conceptIds": [
          "hermano",
          "ocupado"
        ]
      },
      {
        "es": "Busco el carro.",
        "en": "I’m looking for the car.",
        "rule": "Buscar, and carro in Mexico.",
        "conceptIds": [
          "buscar",
          "carro"
        ]
      },
      {
        "es": "El depa nuevo es pequeño.",
        "en": "The new apartment is small.",
        "rule": "Nuevo and pequeño agree.",
        "conceptIds": [
          "nuevo",
          "pequeno"
        ]
      },
      {
        "es": "El barrio es seguro.",
        "en": "The neighborhood is safe.",
        "rule": "Ser seguro: safe.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "Mi familia llega pronto.",
        "en": "My family arrives soon.",
        "rule": "Familia and pronto.",
        "conceptIds": [
          "familia",
          "pronto"
        ]
      },
      {
        "es": "¿Me ayudas, por favor?",
        "en": "Can you help me, please?",
        "rule": "Ayudar and por favor.",
        "conceptIds": [
          "ayudar",
          "por-favor"
        ]
      },
      {
        "es": "La comida está adentro.",
        "en": "The food is inside.",
        "rule": "Comida and adentro.",
        "conceptIds": [
          "comida",
          "adentro"
        ]
      },
      {
        "es": "Estoy seguro.",
        "en": "I’m sure.",
        "rule": "Estar seguro: sure.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "es": "Suerte. Adiós.",
        "en": "Good luck. Bye.",
        "rule": "Suerte and adiós.",
        "conceptIds": [
          "suerte",
          "adios"
        ]
      },
      {
        "es": "Es importante llegar pronto.",
        "en": "It’s important to arrive soon.",
        "rule": "Es importante + infinitive.",
        "conceptIds": [
          "importante",
          "pronto"
        ]
      },
      {
        "es": "No encuentro el teléfono.",
        "en": "I can’t find the phone.",
        "rule": "Encontrar.",
        "conceptIds": [
          "encontrar",
          "telefono"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Estoy preocupada.",
        "en": "I’m worried.",
        "rule": "Estar preocupada.",
        "conceptIds": [
          "preocupado"
        ]
      },
      {
        "es": "Mi madre viene el domingo.",
        "en": "My mother comes on Sunday.",
        "rule": "Madre.",
        "conceptIds": [
          "madre"
        ]
      },
      {
        "es": "Dime qué pasó.",
        "en": "Tell me what happened.",
        "rule": "Decir.",
        "conceptIds": [
          "decir"
        ]
      },
      {
        "es": "Está demasiado lejos.",
        "en": "It’s too far.",
        "rule": "Demasiado.",
        "conceptIds": [
          "demasiado"
        ]
      },
      {
        "es": "La tienda cierra pronto.",
        "en": "The store closes soon.",
        "rule": "Tienda and pronto.",
        "conceptIds": [
          "tienda",
          "pronto"
        ]
      },
      {
        "es": "Claro que sí.",
        "en": "Of course.",
        "rule": "Claro.",
        "conceptIds": [
          "claro"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en una fiesta y acabas de llegar. Saluda a los invitados usando 'hola'. Escribe al menos dos oraciones para iniciar una conversación.",
        "accept": [
          "Hola a todos, ¿cómo están? Espero que estén disfrutando de la fiesta.",
          "Hola, me alegra verlos. ¿Qué tal ha estado su día?"
        ],
        "rule": "Use 'hola' to greet.",
        "conceptIds": [
          "hola"
        ]
      },
      {
        "prompt": "Tu amigo te escribe para invitarte a un evento, pero tienes mucho trabajo. Explica que estás ocupado. Escribe al menos dos oraciones.",
        "accept": [
          "Lo siento, no puedo ir al evento porque estoy muy ocupado con el trabajo. Tal vez la próxima vez pueda acompañarte.",
          "Estoy trabajando en un proyecto importante y no podré asistir. Espero que podamos vernos en otra ocasión."
        ],
        "rule": "Use 'ocupado' to say busy.",
        "conceptIds": [
          "ocupado"
        ]
      },
      {
        "prompt": "Alguien te pregunta cómo llegaste al centro comercial. Explica que llegaste en carro. Escribe al menos dos oraciones.",
        "accept": [
          "Llegué al centro comercial en mi carro. Me gusta manejar cuando el tráfico no está tan pesado.",
          "Vine en carro porque es más rápido que el transporte público. Además, encontré estacionamiento fácilmente."
        ],
        "rule": "Use 'carro' to say car.",
        "conceptIds": [
          "carro"
        ]
      },
      {
        "prompt": "Un amigo te pregunta si el vecindario donde vives es seguro. Describe que es un lugar seguro. Escribe al menos dos oraciones.",
        "accept": [
          "Sí, mi vecindario es muy seguro. Siempre hay vigilancia y las calles están bien iluminadas.",
          "Me siento muy seguro viviendo aquí. Es un lugar tranquilo y la comunidad es muy unida."
        ],
        "rule": "Use 'seguro' to say safe.",
        "conceptIds": [
          "seguro"
        ]
      },
      {
        "prompt": "Estás en un evento y alguien te pregunta con quién viniste. Explica que estás con tu familia. Escribe al menos dos oraciones.",
        "accept": [
          "Vine con mi familia, estamos disfrutando mucho del evento. Nos gusta pasar tiempo juntos en actividades como esta.",
          "Estoy aquí con mi familia. Nos encanta salir los fines de semana y hacer algo diferente."
        ],
        "rule": "Use 'familia' to say family.",
        "conceptIds": [
          "familia"
        ]
      },
      {
        "prompt": "Estás en un restaurante y necesitas que te traigan la carta. Pide la carta al mesero usando 'por favor'. Escribe al menos dos oraciones.",
        "accept": [
          "Disculpe, ¿podría traerme la carta, por favor? Me gustaría ver las opciones del menú.",
          "Por favor, ¿me trae la carta cuando pueda? Quiero pedir algo de comer."
        ],
        "rule": "Use 'por favor' to say please.",
        "conceptIds": [
          "por-favor"
        ]
      },
      {
        "prompt": "Estás en una comida familiar y alguien te pregunta qué tal estuvo la comida. Describe tu opinión sobre la comida. Escribe al menos dos oraciones.",
        "accept": [
          "La comida estuvo deliciosa, realmente me gustó mucho. Los sabores eran increíbles y todo estaba bien cocinado.",
          "Disfruté mucho la comida, fue excelente. El postre fue mi parte favorita."
        ],
        "rule": "Use 'comida' to say food or meal.",
        "conceptIds": [
          "comida"
        ]
      },
      {
        "prompt": "Estás saliendo de una reunión y quieres despedirte de todos. Di adiós a los presentes. Escribe al menos dos oraciones.",
        "accept": [
          "Adiós a todos, fue un placer verlos. Espero que nos volvamos a encontrar pronto.",
          "Gracias por la reunión, me despido. ¡Adiós y cuídense mucho!"
        ],
        "rule": "Use 'adiós' to say goodbye.",
        "conceptIds": [
          "adios"
        ]
      },
      {
        "prompt": "Acabas de comprar un celular nuevo y un amigo te pregunta sobre él. Describe tu celular nuevo. Escribe al menos dos oraciones.",
        "accept": [
          "Compré un celular nuevo y me encanta. Tiene muchas funciones modernas y la cámara es excelente.",
          "Mi celular nuevo es increíble. Es más rápido que el anterior y tiene una pantalla más grande."
        ],
        "rule": "Use 'nuevo' to say new.",
        "conceptIds": [
          "nuevo"
        ]
      },
      {
        "prompt": "Tu jefe te pregunta sobre la reunión de hoy. Explica que fue importante. Escribe al menos dos oraciones.",
        "accept": [
          "La reunión de hoy fue muy importante porque discutimos temas clave para el proyecto. Necesitamos seguir trabajando en los puntos tratados.",
          "Fue una reunión importante ya que tomamos decisiones cruciales para el futuro de la empresa. Espero que tengamos buenos resultados."
        ],
        "rule": "Use 'importante' to say important.",
        "conceptIds": [
          "importante"
        ]
      },
      {
        "prompt": "Un amigo te pregunta si lograste encontrar el libro que buscabas. Responde usando 'encontrar'. Escribe al menos dos oraciones.",
        "accept": [
          "Sí, logré encontrar el libro que buscaba. Estaba en una librería del centro.",
          "Finalmente pude encontrar el libro en línea. Fue una búsqueda difícil, pero valió la pena."
        ],
        "rule": "Use 'encontrar' to say to find.",
        "conceptIds": [
          "encontrar"
        ]
      },
      {
        "prompt": "Un amigo te pregunta cómo te sientes acerca del examen próximo. Explica que estás preocupado. Escribe al menos dos oraciones.",
        "accept": [
          "Estoy un poco preocupado por el examen. He estado estudiando mucho, pero aún tengo dudas.",
          "Me siento preocupado porque es un examen importante. Espero poder hacerlo bien."
        ],
        "rule": "Use 'preocupado' to say worried.",
        "conceptIds": [
          "preocupado"
        ]
      },
      {
        "prompt": "Estás hablando con un amigo sobre tu madre. Describe cómo es ella. Escribe al menos dos oraciones.",
        "accept": [
          "Mi madre es una persona muy amable y trabajadora. Siempre está dispuesta a ayudar a los demás.",
          "Ella es muy cariñosa y siempre me apoya en todo. Estoy muy agradecido por tener una madre como ella."
        ],
        "rule": "Use 'madre' to say mother.",
        "conceptIds": [
          "madre"
        ]
      },
      {
        "prompt": "Alguien te pregunta qué piensas de la nueva película. Usa 'decir' para expresar tu opinión. Escribe al menos dos oraciones.",
        "accept": [
          "Puedo decir que la nueva película es increíble. La historia es muy emocionante y los efectos especiales son impresionantes.",
          "Diría que la película es bastante entretenida. Me mantuvo interesado de principio a fin."
        ],
        "rule": "Use 'decir' to say or tell.",
        "conceptIds": [
          "decir"
        ]
      },
      {
        "prompt": "Estás en una tienda de ropa y ves un abrigo que te gusta, pero es muy caro. Expresa que es demasiado caro. Escribe al menos dos oraciones.",
        "accept": [
          "Me encanta este abrigo, pero es demasiado caro para mí. Tendré que esperar a que esté en oferta.",
          "El abrigo es bonito, pero el precio es demasiado alto. No puedo permitírmelo ahora."
        ],
        "rule": "Use 'demasiado' to say too, or too much.",
        "conceptIds": [
          "demasiado"
        ]
      },
      {
        "prompt": "Estás en el centro comercial y alguien te pregunta qué tienda te gusta más. Describe tu tienda favorita. Escribe al menos dos oraciones.",
        "accept": [
          "Mi tienda favorita es la que vende ropa deportiva. Siempre encuentro buenas ofertas y productos de calidad.",
          "Me encanta la tienda de libros, tienen una gran variedad de títulos. Podría pasar horas allí."
        ],
        "rule": "Use 'tienda' to say store.",
        "conceptIds": [
          "tienda"
        ]
      },
      {
        "prompt": "Un amigo te pregunta si puedes ayudarlo a mudarse el fin de semana. Responde usando 'claro'. Escribe al menos dos oraciones.",
        "accept": [
          "¡Claro que sí! Estaré encantado de ayudarte a mudarte. Avísame a qué hora necesitas que llegue.",
          "Claro, cuenta conmigo para la mudanza. Llevaré algunas cajas para ayudarte."
        ],
        "rule": "Use 'claro' to say sure or of course.",
        "conceptIds": [
          "claro"
        ]
      }
    ]
  }
}
