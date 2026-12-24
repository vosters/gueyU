import type { LessonDef } from "../lesson-types"

export const MODULE_2: Record<number, LessonDef> = {
  "18": {
    "dialogue": "Cliente: Hola. Ya pagué cien pesos por los boletos.\nAna: Sí, ya vi tu pago. El segundo pago es para el viernes.\nCliente: Pasé por el banco para sacar efectivo. ¿Te puedo pagar de una vez?\nAna: Claro. ¿Te doy el recibo?\nCliente: Sí, por favor. El recibo es para mi amigo.",
    "dialogueEn": "Customer: Hi. I already paid a hundred pesos for the tickets.\nAna: Yes, I saw your payment. The second payment is due Friday.\nCustomer: I stopped by the bank to get cash. Can I pay you now?\nAna: Of course. Would you like the receipt?\nCustomer: Yes, please. The receipt is for my friend.",
    "grammarRule": "Choose por for exchange, cause, movement through or by a place, and duration. Choose para for destination, deadline, recipient, and purpose. Ask what the phrase is doing before you translate “for.”",
    "focusNotes": [
      "Lesson 18 can-do: Choose por or para for exchange, cause, a route or stop, duration, destination, deadline, recipient, and purpose.",
      "Route vs. destination: Is that where you pass or where you’re headed?",
      "Duration vs. deadline: How long, or by when?",
      "Cause vs. purpose: What prompted it, or what were you trying to accomplish?",
      "Exchange vs. recipient: What did you pay or get in return, or who is it for?"
    ],
    "pairs": [
      {
        "es": "Pagué cien pesos por los boletos.",
        "en": "I paid a hundred pesos for the tickets.",
        "rule": "Por introduces what you’re paying for: the tickets.",
        "conceptIds": [
          "por",
          "por-exchange",
          "por-vs-para"
        ]
      },
      {
        "es": "El segundo pago es para el viernes.",
        "en": "The second payment is due Friday.",
        "rule": "Para introduces the deadline.",
        "conceptIds": [
          "para",
          "para-deadline",
          "por-vs-para"
        ]
      },
      {
        "es": "Pasé por el banco.",
        "en": "I stopped by the bank.",
        "rule": "Por marks a stop along the route.",
        "conceptIds": [
          "por",
          "por-through",
          "por-vs-para"
        ]
      },
      {
        "es": "El recibo es para mi amigo.",
        "en": "The receipt is for my friend.",
        "rule": "Para identifies the intended recipient.",
        "conceptIds": [
          "para",
          "para-recipient",
          "por-vs-para"
        ]
      },
      {
        "es": "Gracias por la espera.",
        "en": "Thanks for waiting.",
        "rule": "Por introduces the reason for the thanks.",
        "conceptIds": [
          "por",
          "por-cause",
          "por-vs-para"
        ]
      },
      {
        "es": "Esto es para mis amigos.",
        "en": "This is for my friends.",
        "rule": "Para identifies the group this is intended for.",
        "conceptIds": [
          "para",
          "para-recipient",
          "por-vs-para"
        ]
      },
      {
        "es": "Me quedé en casa por dos horas.",
        "en": "I stayed home for two hours.",
        "rule": "Por marks how long I stayed home.",
        "conceptIds": [
          "por",
          "por-duration",
          "por-vs-para"
        ]
      },
      {
        "es": "Pasé por el banco para sacar efectivo.",
        "en": "I stopped by the bank to get cash.",
        "rule": "Por marks the stop along the route; para + infinitive gives the purpose.",
        "conceptIds": [
          "por",
          "por-through",
          "para",
          "para-purpose",
          "por-vs-para"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Lo compré por cien pesos.",
        "en": "I bought it for a hundred pesos.",
        "rule": "Por marks the price.",
        "conceptIds": [
          "por",
          "por-exchange",
          "por-vs-para"
        ]
      },
      {
        "es": "Compré dos boletos para Ana.",
        "en": "I bought two tickets for Ana.",
        "rule": "Para marks who the tickets are for, not what they cost.",
        "conceptIds": [
          "para",
          "para-recipient",
          "por-vs-para"
        ]
      },
      {
        "es": "Salgo para el parque.",
        "en": "I’m leaving for the park.",
        "rule": "Para marks where you’re headed.",
        "conceptIds": [
          "para",
          "para-destination",
          "por-vs-para"
        ]
      },
      {
        "es": "Camino por el parque.",
        "en": "I walk through the park.",
        "rule": "Por marks where you walk, not where you’re headed.",
        "conceptIds": [
          "por",
          "por-through",
          "por-vs-para"
        ]
      },
      {
        "es": "Los boletos tienen que estar listos para el viernes.",
        "en": "The tickets have to be ready by Friday.",
        "rule": "Para marks the cutoff: by Friday.",
        "conceptIds": [
          "para",
          "para-deadline",
          "por-vs-para"
        ]
      },
      {
        "es": "Esperé por dos horas.",
        "en": "I waited for two hours.",
        "rule": "Por introduces a duration, not a deadline.",
        "conceptIds": [
          "por",
          "por-duration",
          "por-vs-para"
        ]
      },
      {
        "es": "Cambiamos la fecha por la lluvia.",
        "en": "We changed the date because of the rain.",
        "rule": "Por marks what prompted the change.",
        "conceptIds": [
          "por",
          "por-cause",
          "por-vs-para"
        ]
      },
      {
        "es": "Cambiamos la fecha para comer en el parque.",
        "en": "We changed the date to eat in the park.",
        "rule": "Para + infinitive marks what we wanted to accomplish.",
        "conceptIds": [
          "para",
          "para-purpose",
          "por-vs-para"
        ]
      },
      {
        "es": "Salgo para el banco.",
        "en": "I’m heading to the bank.",
        "rule": "Para marks where you’re headed.",
        "conceptIds": [
          "para",
          "para-destination",
          "por-vs-para"
        ]
      },
      {
        "es": "Trabajo para mi empresa.",
        "en": "I work for my company.",
        "rule": "With trabajar, para marks who you work for.",
        "conceptIds": [
          "para",
          "para-recipient",
          "por-vs-para"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Vas a ver a un amigo. Escribe dos oraciones: di adónde vas y por dónde vas a caminar. Usa para y por.",
        "accept": [
          "Ya salgo para el café. Voy a caminar por el parque.",
          "En diez minutos salgo para tu casa. Voy a caminar por el centro."
        ],
        "rule": "Use para for the destination and por for the route.",
        "conceptIds": [
          "por-vs-para",
          "para-destination",
          "por-through"
        ]
      },
      {
        "prompt": "Estás organizando una fiesta. Escribe dos oraciones: di cuánto pagaste por algo y por dónde pasaste.",
        "accept": [
          "Pagué trescientos pesos por el pastel. Antes de ir a casa, pasé por el banco.",
          "Compré los boletos por doscientos pesos. De regreso pasé por el café."
        ],
        "rule": "Use por for the exchange and for a stop along the way.",
        "conceptIds": [
          "por",
          "por-exchange",
          "por-through"
        ]
      },
      {
        "prompt": "Un cliente compró unos boletos. Escribe dos oraciones con para: di cuándo tiene que pagar y para quién es el recibo.",
        "accept": [
          "El segundo pago es para el viernes. El recibo es para su amigo.",
          "El pago es para mañana. El recibo es para Ana."
        ],
        "rule": "Use para for a deadline and an intended recipient.",
        "conceptIds": [
          "para",
          "para-deadline",
          "para-recipient"
        ]
      },
      {
        "prompt": "Compraste dos cosas. Escribe dos oraciones con por para decir cuánto pagaste por cada cosa.",
        "accept": [
          "Compré un café por cincuenta pesos. Compré un pan por treinta pesos.",
          "Compré un libro por trescientos pesos. También compré un boleto por cien pesos."
        ],
        "rule": "Use por to introduce a price.",
        "conceptIds": [
          "por-exchange"
        ]
      },
      {
        "prompt": "Cambiaste la hora de una comida con amigos. Di por qué cambiaste la hora y dales las gracias por esperar. Usa por en las dos oraciones.",
        "accept": [
          "Cambiamos la hora por el tráfico. Gracias por esperar.",
          "Cambiamos la hora por la lluvia. Gracias por la espera."
        ],
        "rule": "Use por for what prompted the change and what you’re thanking someone for.",
        "conceptIds": [
          "por-cause"
        ]
      },
      {
        "prompt": "Le cuentas a un amigo cómo llegaste al café. Escribe dos oraciones con por: di por dónde caminaste y en qué lugar paraste.",
        "accept": [
          "Caminé por el parque. Antes de llegar al café, pasé por el banco.",
          "Caminé por el centro. Luego pasé por la casa de Ana."
        ],
        "rule": "Use por for a route and for a stop along the way.",
        "conceptIds": [
          "por-through"
        ]
      },
      {
        "prompt": "Escribe dos oraciones sobre lo que hiciste ayer. Usa por para decir cuánto tiempo duró cada cosa.",
        "accept": [
          "Me quedé en casa por dos horas. Caminé por una hora.",
          "Esperé por media hora. Estudié por dos horas."
        ],
        "rule": "Use por for how long each activity lasts.",
        "conceptIds": [
          "por-duration"
        ]
      },
      {
        "prompt": "Mándale un mensaje a un amigo. Escribe dos oraciones con para: di adónde vas primero y adónde vas después.",
        "accept": [
          "Ahorita salgo para el parque. Después salgo para el banco.",
          "En la mañana salgo para el café. Desde ahí salgo para tu casa."
        ],
        "rule": "Use para to name where you’re headed.",
        "conceptIds": [
          "para-destination"
        ]
      },
      {
        "prompt": "Escribe dos oraciones con para. Di cuándo es el pago y cuándo tienen que estar listos los boletos.",
        "accept": [
          "El pago es para el viernes. Los boletos tienen que estar listos para el lunes.",
          "Tengo que pagar para mañana. Necesito los boletos para el jueves."
        ],
        "rule": "Use para to say by when something is needed.",
        "conceptIds": [
          "para-deadline"
        ]
      },
      {
        "prompt": "Tienes boletos y un regalo. Escribe dos oraciones con para: di para quién son los boletos y para quién es el regalo.",
        "accept": [
          "Estos boletos son para mis amigos. El regalo es para Ana.",
          "Los boletos son para mi mamá. Este regalo es para mi amigo."
        ],
        "rule": "Use para for the intended recipient.",
        "conceptIds": [
          "para-recipient"
        ]
      },
      {
        "prompt": "Hoy fuiste a dos lugares. Escribe dos oraciones para decir qué fuiste a hacer a cada lugar. Usa para con un verbo como comprar o comer.",
        "accept": [
          "Pasé por el banco para sacar efectivo. Fui al café para comer.",
          "Fui al cine para comprar boletos. Pasé a casa para ver a mi mamá."
        ],
        "rule": "Use para + infinitive to express the purpose of each errand.",
        "conceptIds": [
          "para-purpose"
        ]
      }
    ]
  },
  "33": {
    "dialogue": "Quedamos en la Juárez a las ocho. Traigo un suéter por si refresca. En caso de que cierren la terraza, nos metemos al bar de abajo.",
    "dialogueEn": "We're meeting in Juárez at eight. I'm bringing a sweater in case it cools off. If they close the terrace, we'll go into the bar downstairs.",
    "grammarRule": "Por si takes the indicative. En caso de que takes the subjunctive.",
    "pairs": [
      {
        "es": "Quedamos a las ocho.",
        "en": "We're meeting at eight.",
        "conceptIds": [
          "quedar"
        ]
      },
      {
        "es": "Traigo un suéter por si refresca.",
        "en": "I'm bringing a sweater in case it cools off.",
        "rule": "Por si + indicative.",
        "conceptIds": [
          "por-si"
        ]
      },
      {
        "es": "En caso de que cierren, nos metemos al bar.",
        "en": "If they close, we'll go into the bar.",
        "rule": "En caso de que + subjunctive.",
        "conceptIds": [
          "en-caso-de-que"
        ]
      },
      {
        "es": "Traigo efectivo por si no aceptan tarjetas.",
        "en": "I'm bringing cash in case they don't accept cards.",
        "conceptIds": [
          "por-si"
        ]
      },
      {
        "es": "Nos llevamos muy bien.",
        "en": "We get along very well.",
        "conceptIds": [
          "llevarse-bien"
        ]
      },
      {
        "es": "La pasamos increíble.",
        "en": "We had an amazing time.",
        "conceptIds": [
          "pasarla"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Llevo una chamarra por si llueve.",
        "en": "I'm bringing a jacket in case it rains.",
        "conceptIds": [
          "por-si"
        ]
      },
      {
        "es": "En caso de que llegues tarde, te guardo un lugar.",
        "en": "In case you arrive late, I'll save you a seat.",
        "conceptIds": [
          "en-caso-de-que"
        ]
      },
      {
        "es": "Por si acaso, salgo temprano.",
        "en": "Just in case, I'm leaving early.",
        "conceptIds": [
          "por-si"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Vas a ir a una fiesta al aire libre y estás pensando en llevar un paraguas. Explica por qué lo llevas usando 'por si'. Escribe al menos dos oraciones.",
        "accept": [
          "Voy a llevar un paraguas por si llueve. No quiero mojarme en caso de que cambie el clima.",
          "Siempre llevo un paraguas por si el tiempo se pone feo. Prefiero prevenir antes que lamentar."
        ],
        "rule": "Use por si with indicative to explain why you are bringing something.",
        "conceptIds": [
          "por-si"
        ]
      },
      {
        "prompt": "Estás organizando un picnic y hay una pequeña posibilidad de que haga frío. Explica qué harás usando 'en caso de que'. Escribe al menos dos oraciones.",
        "accept": [
          "Voy a llevar mantas en caso de que haga frío. No quiero que mis amigos se sientan incómodos si baja la temperatura.",
          "En caso de que haga frío, he preparado bebidas calientes. Quiero que todos estén a gusto pase lo que pase."
        ],
        "rule": "Use en caso de que with subjunctive to explain what you plan to do if something happens.",
        "conceptIds": [
          "en-caso-de-que"
        ]
      },
      {
        "prompt": "Quieres reunirte con un amigo el próximo sábado. Explica cómo vas a organizar el encuentro usando 'quedar'. Escribe al menos dos oraciones.",
        "accept": [
          "Voy a quedar con mi amigo en la plaza a las cinco de la tarde. Le voy a enviar un mensaje para confirmar la hora.",
          "Hemos quedado en ir al cine el sábado por la noche. Todavía tengo que decidir la película que vamos a ver."
        ],
        "rule": "Use quedar to describe how you arrange to meet someone.",
        "conceptIds": [
          "quedar"
        ]
      },
      {
        "prompt": "Habla sobre cómo te llevas con tus compañeros de trabajo. Usa 'llevarse bien' y escribe al menos dos oraciones.",
        "accept": [
          "Me llevo bien con todos mis compañeros de trabajo. Siempre estamos dispuestos a ayudarnos mutuamente.",
          "Con mis compañeros me llevo muy bien, y eso hace el ambiente laboral más agradable. Nos entendemos y colaboramos sin problemas."
        ],
        "rule": "Use llevarse bien to describe how you get along with people.",
        "conceptIds": [
          "llevarse-bien"
        ]
      },
      {
        "prompt": "Describe cómo la pasaste en la última reunión familiar. Usa 'pasarla' y escribe al menos dos oraciones.",
        "accept": [
          "La pasé muy bien en la última reunión familiar. Disfruté mucho conversando con mis primos y tíos.",
          "Aunque al principio estaba nervioso, la pasé excelente. Fue un día lleno de risas y buenos momentos."
        ],
        "rule": "Use pasarla to describe how you had a good or bad time.",
        "conceptIds": [
          "pasarla"
        ]
      }
    ]
  },
  "34": {
    "dialogue": "Se me olvidaron las llaves y se me cayó el celular en la banqueta. No se me ocurrió revisar la bolsa. Perdón, no fue a propósito.",
    "dialogueEn": "I forgot my keys and I dropped my phone on the sidewalk. It didn't occur to me to check my bag. Sorry, it wasn't on purpose.",
    "grammarRule": "Accidental se: the thing is the subject. Se me olvidaron las llaves. Se me cayó el celular. You are not the grammatical subject.",
    "pairs": [
      {
        "es": "Se me olvidaron las llaves.",
        "en": "I forgot my keys.",
        "rule": "The keys are the subject, so olvidaron.",
        "conceptIds": [
          "se-me-olvido",
          "accidental-se"
        ]
      },
      {
        "es": "Se me cayó el celular.",
        "en": "I dropped my phone.",
        "conceptIds": [
          "accidental-se"
        ]
      },
      {
        "es": "Se me hizo tarde.",
        "en": "I ended up running late.",
        "conceptIds": [
          "se-me-hizo-tarde",
          "accidental-se"
        ]
      },
      {
        "es": "No se me ocurrió revisar.",
        "en": "It didn't occur to me to check.",
        "conceptIds": [
          "no-se-me-ocurrio",
          "accidental-se"
        ]
      },
      {
        "es": "Se me perdió la cartera.",
        "en": "I lost my wallet.",
        "conceptIds": [
          "perder",
          "accidental-se"
        ]
      },
      {
        "es": "No fue a propósito.",
        "en": "It wasn't on purpose.",
        "conceptIds": [
          "accidental-se"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Se me olvidó tu nombre.",
        "en": "I forgot your name.",
        "rule": "Singular thing: olvidó.",
        "conceptIds": [
          "se-me-olvido",
          "accidental-se"
        ]
      },
      {
        "es": "Se me cayeron los vasos.",
        "en": "I dropped the glasses.",
        "conceptIds": [
          "accidental-se"
        ]
      },
      {
        "es": "Se me acabó la batería.",
        "en": "My battery died on me.",
        "conceptIds": [
          "accidental-se"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Acabas de darte cuenta de que se te cayó el teléfono. Describe la situación usando el accidental se. Escribe al menos dos oraciones.",
        "accept": [
          "Se me cayó el teléfono y se rompió la pantalla. No puedo creer que se me haya caído, fue un accidente.",
          "Se me cayó el teléfono mientras caminaba por la calle. Ahora tengo que arreglarlo porque se dañó."
        ],
        "rule": "Use se + me/te/le + verb to describe accidents.",
        "conceptIds": [
          "accidental-se"
        ]
      },
      {
        "prompt": "Estás en la tienda y te das cuenta de que olvidaste algo importante en casa. Usa se me olvidó / olvidaron para explicar lo que pasó. Escribe al menos dos oraciones.",
        "accept": [
          "Se me olvidó la lista de compras en la casa. Ahora no estoy seguro de qué necesitaba comprar.",
          "Se me olvidaron las llaves del coche en la mesa. Tendré que regresar a buscarlas."
        ],
        "rule": "Use singular verb for one item, plural for multiple.",
        "conceptIds": [
          "se-me-olvido"
        ]
      },
      {
        "prompt": "Llegas tarde a una reunión importante. Explica la situación usando se me hizo tarde. Escribe al menos dos oraciones.",
        "accept": [
          "Se me hizo tarde porque había mucho tráfico. Intenté llegar a tiempo, pero no lo logré.",
          "Se me hizo tarde porque no sonó mi alarma. Ahora tendré que disculparme con todos."
        ],
        "rule": "Say you ended up running late.",
        "conceptIds": [
          "se-me-hizo-tarde"
        ]
      },
      {
        "prompt": "Alguien te pregunta por qué no llevaste un paraguas y está lloviendo. Usa no se me ocurrió para explicar tu olvido. Escribe al menos dos oraciones.",
        "accept": [
          "No se me ocurrió llevar un paraguas y ahora estoy empapado. La verdad es que no pensé que llovería.",
          "No se me ocurrió que podría llover hoy. Debería haber revisado el pronóstico del tiempo."
        ],
        "rule": "Say it didn't occur to you.",
        "conceptIds": [
          "no-se-me-ocurrio"
        ]
      }
    ]
  },
  "35": {
    "dialogue": "Me puse nervioso en la junta, pero con el tiempo me he vuelto más paciente. El hobby se convirtió en un negocio y la empresa se está volviendo más rentable. Mi socio se hizo socio de verdad cuando dejó su trabajo.",
    "dialogueEn": "I got nervous in the meeting, but over time I've become more patient. The hobby turned into a business and the company is becoming more profitable. My partner really became a partner when he quit his job.",
    "grammarRule": "Ponerse is a feeling or a short physical change. Volverse is a change in character. Hacerse is status or identity. Convertirse en is a transformation into something else.",
    "pairs": [
      {
        "es": "Me puse nervioso.",
        "en": "I got nervous.",
        "rule": "Ponerse.",
        "conceptIds": [
          "ponerse"
        ]
      },
      {
        "es": "Con el tiempo, me he vuelto más paciente.",
        "en": "Over time, I've become more patient.",
        "rule": "Volverse. Vuelto, not volvido.",
        "conceptIds": [
          "volverse",
          "present-perfect"
        ]
      },
      {
        "es": "Mi empresa se está volviendo más rentable.",
        "en": "My company is becoming more profitable.",
        "conceptIds": [
          "volverse"
        ]
      },
      {
        "es": "Se hizo rico.",
        "en": "He became rich.",
        "rule": "Hacerse.",
        "conceptIds": [
          "hacerse"
        ]
      },
      {
        "es": "Mi hobby se convirtió en un negocio.",
        "en": "My hobby became a business.",
        "rule": "Convertirse en.",
        "conceptIds": [
          "convertirse-en"
        ]
      },
      {
        "es": "Su video se hizo viral.",
        "en": "Her video went viral.",
        "conceptIds": [
          "hacerse"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Me puse triste.",
        "en": "I got sad.",
        "conceptIds": [
          "ponerse"
        ]
      },
      {
        "es": "Se convirtió en mi mejor amiga.",
        "en": "She became my best friend.",
        "conceptIds": [
          "convertirse-en"
        ]
      },
      {
        "es": "Se hizo famosa.",
        "en": "She became famous.",
        "conceptIds": [
          "hacerse"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Piensa en una situación reciente donde experimentaste un cambio emocional o físico repentino. Describe cómo te sentiste usando el verbo 'ponerse'. Escribe al menos dos oraciones.",
        "accept": [
          "Me puse muy nervioso antes de la presentación, pero después todo salió bien. Me puse rojo cuando me hicieron una pregunta inesperada.",
          "Me puse contenta cuando recibí la noticia de que había pasado el examen. Al escuchar la música, me puse a bailar de inmediato."
        ],
        "rule": "Ponerse is used for sudden emotional or physical changes.",
        "conceptIds": [
          "ponerse"
        ]
      },
      {
        "prompt": "Reflexiona sobre un cambio que hayas experimentado en tu carácter o forma de ser. Describe este cambio usando el verbo 'volverse'. Escribe al menos dos oraciones.",
        "accept": [
          "Con el tiempo, me volví más paciente con mis compañeros de trabajo. Antes me desesperaba fácilmente, pero ahora comprendo mejor las situaciones.",
          "Me volví más organizado después de comenzar a trabajar desde casa. Ahora planeo mi día con anticipación y tengo menos estrés."
        ],
        "rule": "Volverse is used for gradual changes in character.",
        "conceptIds": [
          "volverse"
        ]
      },
      {
        "prompt": "Piensa en un cambio significativo en tu vida que implique un cambio de estatus o identidad. Describe este cambio usando el verbo 'hacerse'. Escribe al menos dos oraciones.",
        "accept": [
          "Después de años de estudio, me hice ingeniero y ahora trabajo en una gran empresa. Me hice más responsable al asumir este nuevo rol.",
          "Al mudarme a otra ciudad, me hice más independiente y aprendí a tomar decisiones por mi cuenta. Me hice también más sociable al conocer gente nueva."
        ],
        "rule": "Hacerse is used for changes in status or identity.",
        "conceptIds": [
          "hacerse"
        ]
      },
      {
        "prompt": "Imagina un pasatiempo que se transformó en algo más importante en tu vida. Describe esta transformación usando 'convertirse en'. Escribe al menos dos oraciones.",
        "accept": [
          "Lo que comenzó como un simple pasatiempo, se convirtió en mi carrera profesional. Mi amor por la cocina se convirtió en un exitoso negocio de catering.",
          "Mi afición por la fotografía se convirtió en una fuente de ingresos. Ahora, mi pasatiempo se ha convertido en una parte fundamental de mi vida."
        ],
        "rule": "Convertirse en is used for transformations into something else.",
        "conceptIds": [
          "convertirse-en"
        ]
      },
      {
        "prompt": "Describe una experiencia o estado que has tenido hasta ahora en tu vida. Usa la estructura 'he + participio'. Escribe al menos dos oraciones.",
        "accept": [
          "He viajado a varios países en los últimos años y he aprendido mucho de sus culturas. También he conocido a personas increíbles en cada lugar que he visitado.",
          "He trabajado en diferentes empresas y he adquirido mucha experiencia. He aprendido a adaptarme a diferentes ambientes de trabajo."
        ],
        "rule": "He + participle is used to describe experiences or states up to now.",
        "conceptIds": [
          "present-perfect"
        ]
      }
    ]
  },
  "36": {
    "dialogue": "Creo que el evento va a funcionar. No creo que alcance el tiempo si abrimos la puerta a las diez. Es verdad que la Juárez está cara, pero dudo que encontremos un mejor lugar.",
    "dialogueEn": "I think the event is going to work. I don't think there'll be enough time if we open the door at ten. It's true that Juárez is expensive, but I doubt we'll find a better place.",
    "grammarRule": "Certainty and affirmation take the indicative: creo que va, es verdad que está. Doubt and denial take the subjunctive: no creo que alcance, dudo que encontremos.",
    "pairs": [
      {
        "es": "Creo que va a funcionar.",
        "en": "I think it's going to work.",
        "rule": "Creo que + indicative.",
        "conceptIds": [
          "creo-que"
        ]
      },
      {
        "es": "No creo que alcance el tiempo.",
        "en": "I don't think there'll be enough time.",
        "rule": "No creo que + subjunctive.",
        "conceptIds": [
          "no-creo-que",
          "creo-que"
        ]
      },
      {
        "es": "Es verdad que está cara.",
        "en": "It's true that it's expensive.",
        "conceptIds": [
          "es-verdad-que"
        ]
      },
      {
        "es": "Dudo que encontremos otro lugar.",
        "en": "I doubt we'll find another place.",
        "conceptIds": [
          "dudar-que"
        ]
      },
      {
        "es": "No es cierto que sea fácil.",
        "en": "It's not true that it's easy.",
        "conceptIds": [
          "dudar-que"
        ]
      },
      {
        "es": "Me parece que sí.",
        "en": "I think so.",
        "conceptIds": [
          "parece-que",
          "parecer"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Creo que tienes razón.",
        "en": "I think you're right.",
        "conceptIds": [
          "creo-que"
        ]
      },
      {
        "es": "No creo que llueva.",
        "en": "I don't think it'll rain.",
        "conceptIds": [
          "no-creo-que",
          "creo-que"
        ]
      },
      {
        "es": "Dudo que lleguen a tiempo.",
        "en": "I doubt they'll arrive on time.",
        "conceptIds": [
          "dudar-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en una cena familiar y te preguntan sobre tu opinión acerca de la educación en línea. Da tu opinión utilizando 'creo que' y explica por qué piensas de esa manera. Escribe al menos dos oraciones.",
        "accept": [
          "Creo que la educación en línea es una buena opción para muchas personas. Permite estudiar desde cualquier lugar y a cualquier hora.",
          "Creo que la educación en línea puede ser un reto para algunos estudiantes. Sin embargo, ofrece flexibilidad y acceso a una variedad de recursos."
        ],
        "rule": "Certainty takes the indicative.",
        "conceptIds": [
          "creo-que"
        ]
      },
      {
        "prompt": "Estás conversando con un amigo sobre un nuevo restaurante en la ciudad. Expresa tus dudas utilizando 'no creo que' y justifica tu opinión. Escribe al menos dos oraciones.",
        "accept": [
          "No creo que el nuevo restaurante sea tan bueno como dicen. He escuchado que el servicio es lento.",
          "No creo que el restaurante tenga los mejores platillos. Me han dicho que los precios son muy altos para la calidad."
        ],
        "rule": "Doubt takes the subjunctive.",
        "conceptIds": [
          "no-creo-que"
        ]
      },
      {
        "prompt": "Estás hablando con un compañero de trabajo sobre la posibilidad de que el jefe apruebe un nuevo proyecto. Expresa tus dudas utilizando 'dudar que' y explica por qué no estás seguro. Escribe al menos dos oraciones.",
        "accept": [
          "Dudo que el jefe apruebe el nuevo proyecto. No parece estar convencido de su viabilidad.",
          "Dudo que tengamos el presupuesto necesario para el proyecto. Hay muchas prioridades en la empresa en este momento."
        ],
        "rule": "The next verb is subjunctive.",
        "conceptIds": [
          "dudar-que"
        ]
      },
      {
        "prompt": "Estás comentando una noticia con tus amigos sobre el cambio climático. Afirma un hecho utilizando 'es verdad que' y explica por qué es importante. Escribe al menos dos oraciones.",
        "accept": [
          "Es verdad que el cambio climático está afectando al planeta. Debemos tomar medidas para reducir nuestro impacto ambiental.",
          "Es verdad que las temperaturas globales están aumentando. Esto puede tener consecuencias graves para el futuro."
        ],
        "rule": "Es verdad que states a fact, so the next verb stays in the indicative.",
        "conceptIds": [
          "es-verdad-que"
        ]
      },
      {
        "prompt": "Estás viendo el clima en la televisión y comentas con tu familia. Haz una predicción utilizando 'parece que' y explica tu impresión. Escribe al menos dos oraciones.",
        "accept": [
          "Parece que va a llover toda la semana. Deberíamos preparar nuestros paraguas.",
          "Parece que el clima será agradable para el fin de semana. Podríamos planear una salida al aire libre."
        ],
        "rule": "Use this for a prediction or a general impression.",
        "conceptIds": [
          "parece-que"
        ]
      }
    ]
  },
  "37": {
    "dialogue": "De niño vivíamos en un departamento chico. Mi mamá cocinaba y yo hacía la tarea en la mesa de la cocina. Un día se fue la luz y terminamos platicando a oscuras.",
    "dialogueEn": "As a kid we lived in a small apartment. My mom would cook and I would do homework at the kitchen table. One day the power went out and we ended up talking in the dark.",
    "grammarRule": "Imperfect for how things used to be. Preterite for the night something happened. Terminar + gerund is how that night ended up.",
    "pairs": [
      {
        "es": "De niño vivíamos en un departamento chico.",
        "en": "As a kid we lived in a small apartment.",
        "conceptIds": [
          "departamento",
          "imperfect"
        ]
      },
      {
        "es": "Mi mamá cocinaba mientras yo hacía la tarea.",
        "en": "My mom would cook while I did homework.",
        "conceptIds": [
          "imperfect"
        ]
      },
      {
        "es": "Un día se fue la luz.",
        "en": "One day the power went out.",
        "conceptIds": [
          "irse-la-luz",
          "preterite"
        ]
      },
      {
        "es": "Terminamos platicando a oscuras.",
        "en": "We ended up talking in the dark.",
        "rule": "Terminar + gerund.",
        "conceptIds": [
          "terminar-gerund"
        ]
      },
      {
        "es": "Antes jugaba en la calle.",
        "en": "I used to play in the street.",
        "conceptIds": [
          "imperfect"
        ]
      },
      {
        "es": "Esa noche no dormí.",
        "en": "That night I didn't sleep.",
        "conceptIds": [
          "preterite"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Cuando era niño, leía mucho.",
        "en": "When I was a kid, I used to read a lot.",
        "conceptIds": [
          "imperfect"
        ]
      },
      {
        "es": "Ese día perdí el camión.",
        "en": "That day I missed the bus.",
        "conceptIds": [
          "perder",
          "preterite"
        ]
      },
      {
        "es": "Terminamos quedándonos en casa.",
        "en": "We ended up staying home.",
        "conceptIds": [
          "terminar-gerund"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Piensa en una tarde de verano de tu infancia y descríbela usando el imperfecto. Escribe al menos dos oraciones sobre cómo solías pasar esas tardes.",
        "accept": [
          "Cuando era niño, solía pasar las tardes de verano jugando en el parque con mis amigos. Siempre había una brisa fresca que hacía que el calor fuera más llevadero.",
          "Recuerdo que en las tardes de verano, mi abuela preparaba limonada y nos sentábamos en el jardín. Mis primos y yo jugábamos a las escondidas hasta que caía la noche."
        ],
        "rule": "Use the imperfect tense to describe habitual actions in the past.",
        "conceptIds": [
          "imperfect"
        ]
      },
      {
        "prompt": "Recuerda tu primer día de clases en la primaria y cuéntame qué pasó usando el pretérito. Escribe al menos dos oraciones sobre ese momento.",
        "accept": [
          "El primer día de clases, conocí a mi mejor amigo en el recreo y jugamos juntos todo el día. La maestra nos dio una bienvenida cálida y nos explicó las reglas de la escuela.",
          "Aquel día, me levanté muy temprano y mi mamá me llevó a la escuela. Al llegar, sentí un poco de nervios, pero todo salió bien."
        ],
        "rule": "Use the preterite tense to describe specific events that happened.",
        "conceptIds": [
          "preterite"
        ]
      },
      {
        "prompt": "Piensa en una actividad que solías hacer de niño, como jugar al fútbol, y describe cómo solía terminar usando terminar + gerundio. Escribe al menos dos oraciones.",
        "accept": [
          "Siempre que jugábamos al fútbol en la calle, terminábamos riendo y cubiertos de polvo. A veces terminábamos comiendo helados para refrescarnos.",
          "Después de correr por todo el parque, terminábamos sentados en el pasto contando historias. Solíamos terminar agotados pero felices."
        ],
        "rule": "Use terminar + gerund to describe how an activity concluded.",
        "conceptIds": [
          "terminar-gerund"
        ]
      },
      {
        "prompt": "Imagina que estás en una reunión familiar y de repente se fue la luz. Escribe al menos dos oraciones sobre cómo reaccionaron todos.",
        "accept": [
          "Estábamos contando historias cuando de repente se fue la luz y todos empezaron a buscar velas. Mis primos aprovecharon la oscuridad para jugar a los fantasmas.",
          "Se fue la luz justo cuando estábamos por cortar el pastel y todos comenzaron a reír. Al final, iluminamos el lugar con las linternas de los celulares."
        ],
        "rule": "Use 'se fue la luz' to describe a power outage.",
        "conceptIds": [
          "irse-la-luz"
        ]
      }
    ]
  },
  "38": {
    "dialogue": "He vivido en la Juárez tres meses. Nunca había organizado un evento tan grande. Cuando llegué, ya habían vendido la mitad de los boletos. Has visto la lista, ¿verdad?",
    "dialogueEn": "I've lived in Juárez for three months. I had never organized such a big event. When I arrived, they had already sold half the tickets. You've seen the list, right?",
    "grammarRule": "He + past participle is the experience up to now. Había + participle is the earlier past, before another past moment.",
    "pairs": [
      {
        "es": "He vivido aquí tres meses.",
        "en": "I've lived here for three months.",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "es": "Nunca había organizado un evento tan grande.",
        "en": "I had never organized such a big event.",
        "conceptIds": [
          "past-perfect"
        ]
      },
      {
        "es": "Ya habían vendido la mitad.",
        "en": "They had already sold half.",
        "conceptIds": [
          "past-perfect"
        ]
      },
      {
        "es": "¿Has visto la lista?",
        "en": "Have you seen the list?",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "es": "Todavía no he comido.",
        "en": "I still haven't eaten.",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "es": "Cuando llegué, ya había empezado.",
        "en": "When I arrived, it had already started.",
        "conceptIds": [
          "past-perfect"
        ]
      }
    ],
    "grammar": [
      {
        "es": "He estado en Oaxaca.",
        "en": "I've been to Oaxaca.",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "es": "No había venido antes.",
        "en": "I hadn't come before.",
        "conceptIds": [
          "past-perfect"
        ]
      },
      {
        "es": "Ya se habían ido.",
        "en": "They had already left.",
        "conceptIds": [
          "past-perfect"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Cuéntame sobre una experiencia que has tenido recientemente en la Ciudad de México. Usa el perfecto (he + participio) y escribe al menos dos oraciones.",
        "accept": [
          "He visitado el Museo Frida Kahlo y fue una experiencia increíble. También he comido tacos en un puesto local y me encantaron.",
          "He caminado por el Centro Histórico y he visto muchos lugares interesantes. Además, he probado el famoso chocolate mexicano y me gustó mucho."
        ],
        "rule": "Use he + participle to describe recent experiences.",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "prompt": "Piensa en un evento importante en tu vida. Describe algo que ya habías hecho antes de que ocurriera ese evento. Usa el pluscuamperfecto (había + participio) y escribe al menos dos oraciones.",
        "accept": [
          "Antes de mudarme a la Ciudad de México, había vivido en Guadalajara por cinco años. También había trabajado en una empresa de tecnología durante ese tiempo.",
          "Había terminado mi carrera universitaria antes de conseguir mi primer trabajo. Además, ya había viajado a varios países antes de establecerme aquí."
        ],
        "rule": "Use había + participle to describe actions completed before a past event.",
        "conceptIds": [
          "past-perfect"
        ]
      }
    ]
  },
  "39": {
    "dialogue": "El año que viene voy a abrir otra fecha. Si tuviera más dinero, me retiraría, pero todavía no. Me gustaría vivir aquí otros cinco años. ¿Vendrías de socio?",
    "dialogueEn": "Next year I'm going to set another date. If I had more money, I would retire, but not yet. I'd like to live here another five years. Would you come in as a partner?",
    "grammarRule": "Voy a and the simple future are plans. The conditional is hypothetical: me retiraría, me gustaría, ¿vendrías?",
    "pairs": [
      {
        "es": "El año que viene voy a abrir otra fecha.",
        "en": "Next year I'm going to set another date.",
        "conceptIds": [
          "future"
        ]
      },
      {
        "es": "Si tuviera más dinero, me retiraría.",
        "en": "If I had more money, I would retire.",
        "conceptIds": [
          "si-imperfect-subjunctive",
          "conditional"
        ]
      },
      {
        "es": "Me gustaría vivir aquí otros cinco años.",
        "en": "I'd like to live here another five years.",
        "conceptIds": [
          "conditional"
        ]
      },
      {
        "es": "¿Vendrías de socio?",
        "en": "Would you come in as a partner?",
        "conceptIds": [
          "conditional"
        ]
      },
      {
        "es": "Todavía no me retiro.",
        "en": "I'm not retiring yet.",
        "conceptIds": [
          "me-retiro"
        ]
      },
      {
        "es": "Sería un buen año.",
        "en": "It would be a good year.",
        "conceptIds": [
          "conditional"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Me gustaría hablar mejor.",
        "en": "I'd like to speak better.",
        "conceptIds": [
          "conditional"
        ]
      },
      {
        "es": "¿Me ayudarías con la lista?",
        "en": "Would you help me with the list?",
        "conceptIds": [
          "conditional"
        ]
      },
      {
        "es": "Si pudiera, viajaría más.",
        "en": "If I could, I would travel more.",
        "conceptIds": [
          "si-imperfect-subjunctive",
          "conditional"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Imagina que estás pensando en aprender un nuevo hobby el próximo año. Escribe al menos dos oraciones sobre lo que vas a hacer para aprender ese hobby, usando \"voy a\" o el futuro. ¿Qué hobby es y cómo piensas desarrollarlo?",
        "accept": [
          "Voy a aprender a tocar la guitarra. Voy a tomar clases cada semana y practicar en casa todos los días.",
          "El próximo año aprenderé a cocinar platos internacionales. Iré a un curso de cocina y experimentaré con nuevas recetas en casa."
        ],
        "rule": "Use \"voy a\" or future tense for plans.",
        "conceptIds": [
          "future"
        ]
      },
      {
        "prompt": "Piensa en un proyecto que siempre has querido realizar. Escribe al menos dos oraciones sobre lo que harías si tuvieras el tiempo y los recursos necesarios, usando el condicional. ¿Cómo sería este proyecto?",
        "accept": [
          "Si tuviera el tiempo y el dinero, construiría una casa en la playa. Pasaría mis días disfrutando del mar y la tranquilidad.",
          "Me gustaría abrir una cafetería si pudiera. Sería un lugar acogedor donde la gente pudiera relajarse y disfrutar de un buen café."
        ],
        "rule": "Use conditional tense for hypothetical situations.",
        "conceptIds": [
          "conditional"
        ]
      },
      {
        "prompt": "Imagina que decides mudarte a otro país. Escribe al menos dos oraciones sobre lo que harías si te mudaras, usando \"si\" + imperfecto de subjuntivo. ¿Qué país elegirías y por qué?",
        "accept": [
          "Si me mudara a Japón, aprendería japonés y exploraría su cultura. Probaría todos los tipos de sushi que pudiera encontrar.",
          "Si viviera en Italia, viajaría por todas sus ciudades históricas. Me encantaría aprender a preparar pasta auténtica."
        ],
        "rule": "Use \"si\" + imperfect subjunctive for hypothetical conditions.",
        "conceptIds": [
          "si-imperfect-subjunctive"
        ]
      },
      {
        "prompt": "Imagina que ya es momento de retirarte del trabajo. Escribe al menos dos oraciones sobre cómo te gustaría pasar tu tiempo después de retirarte, usando el verbo \"retirarse\". ¿Qué actividades harías?",
        "accept": [
          "Cuando me retire, me gustaría viajar por el mundo. También me dedicaría a la jardinería y a pasar tiempo con mis nietos.",
          "Me retiraré en cinco años y planeo mudarme al campo. Pasaría mis días pintando y disfrutando de la naturaleza."
        ],
        "rule": "Use the verb \"retirarse\" to talk about retiring.",
        "conceptIds": [
          "me-retiro"
        ]
      }
    ]
  },
  "40": {
    "dialogue": "Quiero a alguien que me entienda y con quien pueda hablar de verdad. Busco a alguien que me haga sentir en casa. No busco a alguien que ya lo tenga todo resuelto.",
    "dialogueEn": "I want someone who understands me and with whom I can really talk. I'm looking for someone who makes me feel at home. I'm not looking for someone who already has everything figured out.",
    "grammarRule": "When the person is not a specific one you already know, the clause takes the subjunctive: alguien que me entienda, con quien pueda.",
    "pairs": [
      {
        "es": "Quiero a alguien que me entienda.",
        "en": "I want someone who understands me.",
        "rule": "Not me hace.",
        "conceptIds": [
          "alguien-que"
        ]
      },
      {
        "es": "Busco a alguien que me haga feliz.",
        "en": "I'm looking for someone who makes me happy.",
        "conceptIds": [
          "alguien-que"
        ]
      },
      {
        "es": "Quiero a alguien que me haga sentir querido.",
        "en": "I want someone who makes me feel loved.",
        "conceptIds": [
          "alguien-que"
        ]
      },
      {
        "es": "Quiero a alguien con quien pueda compartir mi vida.",
        "en": "I want someone with whom I can share my life.",
        "conceptIds": [
          "con-quien-pueda",
          "alguien-que"
        ]
      },
      {
        "es": "No busco a alguien que lo tenga todo.",
        "en": "I'm not looking for someone who has it all.",
        "conceptIds": [
          "alguien-que"
        ]
      },
      {
        "es": "Apenas la conozco.",
        "en": "I barely know her.",
        "conceptIds": [
          "apenas"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Busco un departamento que tenga luz.",
        "en": "I'm looking for an apartment that has light.",
        "conceptIds": [
          "alguien-que",
          "departamento"
        ]
      },
      {
        "es": "Quiero un socio que entienda el negocio.",
        "en": "I want a partner who understands the business.",
        "conceptIds": [
          "alguien-que"
        ]
      },
      {
        "es": "Necesito a alguien que pueda viajar.",
        "en": "I need someone who can travel.",
        "conceptIds": [
          "necesitar",
          "alguien-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Imagina que estás en una cita a ciegas y debes describir a la persona ideal para ti. Usa la forma \"alguien que\" para hablar de sus características. Escribe al menos dos oraciones.",
        "accept": [
          "Busco a alguien que sea amable y que le guste viajar. También quiero a alguien que tenga un buen sentido del humor.",
          "Quiero conocer a alguien que comparta mis intereses y que sea apasionado por la música. Me gustaría que esa persona sea aventurera y abierta a nuevas experiencias."
        ],
        "rule": "Use 'alguien que' with subjunctive for unknown persons.",
        "conceptIds": [
          "alguien-que"
        ]
      },
      {
        "prompt": "Piensa en las actividades que te gustaría compartir con una pareja ideal. Usa la forma \"con quien pueda\" para describirlas. Escribe al menos dos oraciones.",
        "accept": [
          "Quiero estar con alguien con quien pueda disfrutar de largas caminatas en el parque. También busco a alguien con quien pueda tener conversaciones profundas.",
          "Me gustaría encontrar a alguien con quien pueda viajar y explorar nuevos lugares. Quiero a alguien con quien pueda reírme y disfrutar de la vida."
        ],
        "rule": "Use 'con quien pueda' to express shared activities.",
        "conceptIds": [
          "con-quien-pueda"
        ]
      },
      {
        "prompt": "Describe una situación reciente en la que apenas lograste hacer algo a tiempo. Usa la palabra \"apenas\" para relatar tu experiencia. Escribe al menos dos oraciones.",
        "accept": [
          "Apenas llegué a la estación antes de que el tren se fuera. Fue una carrera contra el tiempo, pero lo logré.",
          "Apenas terminé mi trabajo antes de la fecha límite. Estuve trabajando toda la noche para lograrlo."
        ],
        "rule": "Use 'apenas' to express 'barely' or 'just'.",
        "conceptIds": [
          "apenas"
        ]
      }
    ]
  },
  "41": {
    "dialogue": "¿Podríamos mover la fecha una semana? Nos ayudaría mucho. Si bajaran el depósito, firmaríamos hoy. ¿Les parecería bien el jueves?",
    "dialogueEn": "Could we move the date a week? It would help us a lot. If they lowered the deposit, we'd sign today. Would Thursday work for you?",
    "grammarRule": "The conditional softens a request: ¿podríamos?, nos ayudaría, ¿les parecería? It is a real ask, not a fairy tale.",
    "pairs": [
      {
        "es": "¿Podríamos mover la fecha?",
        "en": "Could we move the date?",
        "conceptIds": [
          "mover-reunion",
          "polite-conditional"
        ]
      },
      {
        "es": "Nos ayudaría mucho.",
        "en": "It would help us a lot.",
        "conceptIds": [
          "conditional",
          "polite-conditional"
        ]
      },
      {
        "es": "Si bajaran el depósito, firmaríamos hoy.",
        "en": "If they lowered the deposit, we'd sign today.",
        "conceptIds": [
          "si-imperfect-subjunctive",
          "conditional",
          "polite-conditional"
        ]
      },
      {
        "es": "¿Les parecería bien el jueves?",
        "en": "Would Thursday work for you?",
        "conceptIds": [
          "conditional",
          "polite-conditional"
        ]
      },
      {
        "es": "Quisiera confirmarlo por escrito.",
        "en": "I'd like to confirm it in writing.",
        "conceptIds": [
          "quisiera",
          "polite-conditional"
        ]
      },
      {
        "es": "¿Me haría el favor de revisarlo?",
        "en": "Would you do me the favor of looking it over?",
        "conceptIds": [
          "conditional",
          "polite-conditional"
        ]
      }
    ],
    "grammar": [
      {
        "es": "¿Podría pasarme la propuesta?",
        "en": "Could you send me the proposal?",
        "conceptIds": [
          "polite-conditional"
        ]
      },
      {
        "es": "Preferiría el viernes.",
        "en": "I'd prefer Friday.",
        "conceptIds": [
          "conditional",
          "polite-conditional"
        ]
      },
      {
        "es": "¿Les importaría esperar?",
        "en": "Would you mind waiting?",
        "conceptIds": [
          "conditional",
          "polite-conditional"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Estás en un mercado comprando frutas y notas que el precio por kilo de las manzanas es más alto de lo que esperabas. Usa el condicional para pedir amablemente un descuento. Escribe al menos dos oraciones.",
        "accept": [
          "Me gustaría saber si podría ofrecerme un mejor precio por las manzanas. Me encantaría comprarlas si fuera posible obtener un descuento.",
          "¿Habría alguna posibilidad de que me dieran un precio más bajo? Me interesaría mucho llevarme varias si el precio fuera más accesible."
        ],
        "rule": "Use conditional to soften a request.",
        "conceptIds": [
          "polite-conditional"
        ]
      },
      {
        "prompt": "Te encuentras en un restaurante y ves que el menú tiene un platillo que te gustaría probar. Usa 'quisiera' para hacer tu pedido de manera amable. Escribe al menos dos oraciones.",
        "accept": [
          "Quisiera pedir el platillo especial del día, por favor. Me han dicho que es muy bueno y me gustaría probarlo.",
          "Quisiera saber si tienen alguna opción vegetariana disponible. Me encantaría ordenar algo que se ajuste a mis preferencias."
        ],
        "rule": "Use 'quisiera' to express polite desire.",
        "conceptIds": [
          "quisiera"
        ]
      },
      {
        "prompt": "Tienes una reunión programada para el viernes, pero necesitas moverla a la próxima semana. Usa 'mover la reunión' para solicitar este cambio de manera educada. Escribe al menos dos oraciones.",
        "accept": [
          "Me gustaría saber si podríamos mover la reunión al próximo lunes. Tengo un compromiso el viernes y me sería de gran ayuda cambiar la fecha.",
          "¿Sería posible mover la reunión para otro día la próxima semana? Tengo una situación que atender y agradecería mucho la flexibilidad."
        ],
        "rule": "Use 'mover la reunión' to suggest a change in meeting date.",
        "conceptIds": [
          "mover-reunion"
        ]
      }
    ]
  },
  "42": {
    "dialogue": "El sonido falló a la mitad. Díganle al técnico que lo revise ya. No me digan que no hay otro micrófono. Quiero que lo cambien antes de la siguiente banda.",
    "dialogueEn": "The sound failed halfway through. Tell the technician to check it now. Don't tell me there isn't another microphone. I want them to change it before the next band.",
    "grammarRule": "Affirmative usted/ustedes commands attach pronouns: díganle. Negative commands put the pronoun first: no me digan. Quiero que takes the subjunctive.",
    "pairs": [
      {
        "es": "El sonido falló.",
        "en": "The sound failed.",
        "conceptIds": [
          "fallar"
        ]
      },
      {
        "es": "Díganle al técnico que lo revise.",
        "en": "Tell the technician to check it.",
        "rule": "Díganle: pronoun attached.",
        "conceptIds": [
          "ustedes-commands"
        ]
      },
      {
        "es": "No me digan que no hay otro.",
        "en": "Don't tell me there isn't another one.",
        "conceptIds": [
          "negative-commands",
          "ustedes-commands"
        ]
      },
      {
        "es": "Quiero que lo cambien.",
        "en": "I want them to change it.",
        "conceptIds": [
          "querer-que"
        ]
      },
      {
        "es": "Esto no puede seguir así.",
        "en": "This can't go on like this.",
        "conceptIds": [
          "seguir"
        ]
      },
      {
        "es": "Necesito una solución hoy.",
        "en": "I need a solution today.",
        "conceptIds": [
          "necesitar"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Dígame la verdad.",
        "en": "Tell me the truth.",
        "conceptIds": [
          "ustedes-commands"
        ]
      },
      {
        "es": "No lo dejen así.",
        "en": "Don't leave it like that.",
        "conceptIds": [
          "negative-commands",
          "ustedes-commands"
        ]
      },
      {
        "es": "Quiero que me llamen.",
        "en": "I want them to call me.",
        "conceptIds": [
          "querer-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Imagina que estás en un hotel y tu habitación no ha sido limpiada correctamente. Quieres pedirle al personal de limpieza que lo solucione. Escribe al menos dos oraciones usando comandos en forma de ustedes. Asegúrate de incluir pronombres en los comandos.",
        "accept": [
          "Por favor, limpien la habitación y háganlo bien. No la dejen sucia otra vez.",
          "Revisen las sábanas y cámbienlas si están sucias. No se olviden de limpiar el baño también."
        ],
        "rule": "Attach pronouns to affirmative commands. Put them first on negative commands.",
        "conceptIds": [
          "ustedes-commands"
        ]
      },
      {
        "prompt": "Imagina que compraste un teléfono y no funciona correctamente. Estás hablando con el servicio al cliente y quieres expresar lo que deseas que hagan para resolver el problema. Escribe al menos dos oraciones usando 'querer que'.",
        "accept": [
          "Quiero que me cambien el teléfono por uno nuevo. También quiero que me reembolsen el costo del envío.",
          "Quiero que reparen el teléfono sin costo adicional. Quiero que me den una garantía extendida."
        ],
        "rule": "What you want someone else to do. The next verb is subjunctive.",
        "conceptIds": [
          "querer-que"
        ]
      },
      {
        "prompt": "Imagina que tu computadora ha estado fallando y necesitas explicarle al técnico qué sucede. Describe el problema en al menos dos oraciones usando la palabra 'fallar'.",
        "accept": [
          "La computadora ha estado fallando desde la semana pasada. A veces se apaga sola y no enciende de inmediato.",
          "El sistema operativo está fallando constantemente. Las aplicaciones se cierran sin motivo aparente."
        ],
        "rule": "To fail.",
        "conceptIds": [
          "fallar"
        ]
      },
      {
        "prompt": "Estás en una reunión de trabajo y notas que un compañero sigue haciendo la misma pregunta. Describe la situación usando 'seguir' seguido de un gerundio. Escribe al menos dos oraciones.",
        "accept": [
          "Mi compañero sigue preguntando lo mismo en cada reunión. No entiendo por qué sigue insistiendo en ese tema.",
          "A pesar de que ya le respondieron, sigue preguntando sobre el presupuesto. Creo que sigue sin entender los números."
        ],
        "rule": "Still doing something. Follow it with a gerund.",
        "conceptIds": [
          "seguir"
        ]
      },
      {
        "prompt": "Estás organizando una fiesta y te das cuenta de que te faltan algunos elementos. Describe lo que necesitas en al menos dos oraciones usando 'necesitar'.",
        "accept": [
          "Necesito más sillas para los invitados. También necesito comprar más bebidas.",
          "Para la fiesta, necesito contratar un DJ. Además, necesito encontrar un buen servicio de catering."
        ],
        "rule": "A concrete need.",
        "conceptIds": [
          "necesitar"
        ]
      }
    ]
  },
  "43": {
    "dialogue": "Está cañón el tráfico hoy. Ándale, ya casi llegamos. No manches, ¿otra vez la misma calle? Sale, nos vemos al rato en la esquina. Échale ganas.",
    "dialogueEn": "Traffic is rough today. Come on, we're almost there. No way, the same street again? Ok, see you in a bit on the corner. Give it your best.",
    "grammarRule": "These are informal. Use them with friends, not with a landlord, a doctor, or a new client. Cañón means rough or intense. No manches is disbelief. Sale is ok, agreed.",
    "pairs": [
      {
        "es": "Está cañón el tráfico.",
        "en": "Traffic is rough.",
        "rule": "Cañón: intense, difficult.",
        "conceptIds": [
          "canon"
        ]
      },
      {
        "es": "No manches.",
        "en": "No way. / You're kidding.",
        "rule": "Disbelief. Informal.",
        "conceptIds": [
          "no-manches"
        ]
      },
      {
        "es": "Ándale.",
        "en": "Come on. / That's right.",
        "conceptIds": [
          "andale"
        ]
      },
      {
        "es": "Sale.",
        "en": "Ok. / Deal.",
        "conceptIds": [
          "sale"
        ]
      },
      {
        "es": "Nos vemos al rato.",
        "en": "See you in a bit.",
        "conceptIds": [
          "verse"
        ]
      },
      {
        "es": "Échale ganas.",
        "en": "Give it your best.",
        "conceptIds": [
          "echale-ganas"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Está cañón el examen.",
        "en": "The exam is brutal.",
        "conceptIds": [
          "canon"
        ]
      },
      {
        "es": "Sale, nos vemos.",
        "en": "Ok, see you.",
        "conceptIds": [
          "verse",
          "sale"
        ]
      },
      {
        "es": "No manches, ¿en serio?",
        "en": "No way, seriously?",
        "conceptIds": [
          "no-manches",
          "no-en-serio"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Tu amigo te está contando que su semana en el trabajo ha sido muy intensa. Usa la palabra 'cañón' para mostrar que entiendes lo difícil que ha sido para él. Escribe al menos dos oraciones.",
        "accept": [
          "¡Qué cañón, amigo! Espero que el fin de semana puedas descansar un poco.",
          "Entiendo, suena cañón lo que estás pasando. Ojalá las cosas se calmen pronto."
        ],
        "rule": "Use 'cañón' to express something intense.",
        "conceptIds": [
          "canon"
        ]
      },
      {
        "prompt": "Tu amigo te cuenta una historia increíble sobre su fin de semana. Usa la expresión 'no manches' para mostrar tu sorpresa. Escribe al menos dos oraciones.",
        "accept": [
          "¡No manches, eso suena increíble! Nunca pensé que te pasaría algo así.",
          "¡No manches, qué aventura! Debiste haber estado muy emocionado."
        ],
        "rule": "Use 'no manches' to show surprise.",
        "conceptIds": [
          "no-manches"
        ]
      },
      {
        "prompt": "Tu amigo está dudando en seguir con un proyecto importante. Usa la palabra 'ándale' para motivarlo a continuar. Escribe al menos dos oraciones.",
        "accept": [
          "Ándale, no te rindas ahora. Estás muy cerca de lograrlo.",
          "Ándale, tú puedes con esto. Sé que tienes todo lo necesario para triunfar."
        ],
        "rule": "Use 'ándale' to encourage someone.",
        "conceptIds": [
          "andale"
        ]
      },
      {
        "prompt": "Estás organizando una salida con tus amigos y ya tienen todos los detalles listos. Usa la palabra 'sale' para cerrar el acuerdo. Escribe al menos dos oraciones.",
        "accept": [
          "Entonces, nos vemos a las ocho, ¿sale? Estoy emocionado por la salida.",
          "Perfecto, ya quedó todo listo, ¿sale? Va a ser una noche divertida."
        ],
        "rule": "Use 'sale' to close a plan with friends.",
        "conceptIds": [
          "sale"
        ]
      },
      {
        "prompt": "Tu amigo está pasando por un momento difícil y necesita apoyo. Usa la frase 'échale ganas' para animarlo. Escribe al menos dos oraciones.",
        "accept": [
          "Échale ganas, estoy seguro de que puedes superar esto. Siempre has sido muy fuerte.",
          "Vamos, échale ganas, no estás solo en esto. Estoy aquí para ayudarte."
        ],
        "rule": "Use 'échale ganas' to encourage someone to give their best.",
        "conceptIds": [
          "echale-ganas"
        ]
      },
      {
        "prompt": "Acabas de hacer una broma y tu amigo no se la tomó bien. Usa la frase 'No, en serio' para aclarar que estás hablando en serio ahora. Escribe al menos dos oraciones.",
        "accept": [
          "No, en serio, sabes que siempre te apoyo. Perdón si te ofendí.",
          "No, en serio, lo dije de corazón. Eres muy importante para mí."
        ],
        "rule": "Use 'No, en serio' to clarify you are serious after a joke.",
        "conceptIds": [
          "no-en-serio"
        ]
      },
      {
        "prompt": "Quieres saber cómo te ves hoy antes de salir de casa. Pregunta a tu amigo usando la forma 'verse'. Escribe al menos dos oraciones.",
        "accept": [
          "¿Cómo me veo para la reunión de hoy? ¿Crees que este atuendo está bien?",
          "¿Me veo bien con este peinado? Quiero causar buena impresión."
        ],
        "rule": "Use 'verse' to ask how you look.",
        "conceptIds": [
          "verse"
        ]
      }
    ]
  },
  "44": {
    "dialogue": "Primero pensé que nadie iba a llegar. Luego se llenó la sala. Al final la banda tocó otra rola porque el público no se quería ir. O sea, salió mucho mejor de lo que esperaba.",
    "dialogueEn": "At first I thought nobody was going to show up. Then the room filled up. In the end the band played another song because the crowd didn't want to leave. I mean, it turned out much better than I expected.",
    "grammarRule": "Primero, luego, al final, and o sea keep a story in order. The events stay in the preterite. Iba a marks what he thought would happen.",
    "pairs": [
      {
        "es": "Primero pensé que nadie iba a llegar.",
        "en": "At first I thought nobody was going to arrive.",
        "conceptIds": [
          "future-in-the-past",
          "primero"
        ]
      },
      {
        "es": "Luego se llenó la sala.",
        "en": "Then the room filled up.",
        "conceptIds": [
          "luego"
        ]
      },
      {
        "es": "Al final tocaron otra rola.",
        "en": "In the end they played another song.",
        "conceptIds": [
          "al-final"
        ]
      },
      {
        "es": "El público no se quería ir.",
        "en": "The crowd didn't want to leave.",
        "conceptIds": [
          "queria",
          "quise-vs-queria"
        ]
      },
      {
        "es": "O sea, salió mucho mejor.",
        "en": "I mean, it turned out much better.",
        "conceptIds": [
          "salir",
          "o-sea"
        ]
      },
      {
        "es": "Por eso me quedé hasta el final.",
        "en": "That's why I stayed until the end.",
        "conceptIds": [
          "por-eso"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Primero dudé. Luego acepté.",
        "en": "First I hesitated. Then I accepted.",
        "conceptIds": [
          "primero",
          "luego"
        ]
      },
      {
        "es": "Al final salió bien.",
        "en": "In the end it turned out well.",
        "conceptIds": [
          "salir",
          "al-final"
        ]
      },
      {
        "es": "O sea, valió la pena.",
        "en": "I mean, it was worth it.",
        "conceptIds": [
          "vale-la-pena",
          "o-sea"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Imagina que estás contando una historia sobre tu primer día en un nuevo trabajo. Usa la palabra 'primero' para comenzar tu relato. Escribe al menos dos oraciones describiendo lo que sucedió al principio de tu día.",
        "accept": [
          "Primero, llegué a la oficina y conocí a mi jefe. Me explicó las tareas que tendría que realizar durante la semana.",
          "Primero, me presenté a mis nuevos compañeros de trabajo. Todos fueron muy amables y me mostraron el lugar."
        ],
        "rule": "Primero se usa para iniciar una historia.",
        "conceptIds": [
          "primero"
        ]
      },
      {
        "prompt": "Estás contando una historia sobre un viaje que hiciste. Usa la palabra 'luego' para describir lo que sucedió después de llegar a tu destino. Escribe al menos dos oraciones.",
        "accept": [
          "Llegué al hotel y dejé mis maletas. Luego, salí a explorar la ciudad y probé la comida local.",
          "Primero revisé el mapa para no perderme. Luego, visité varios museos y disfruté del arte local."
        ],
        "rule": "Luego indica el siguiente evento en una secuencia.",
        "conceptIds": [
          "luego"
        ]
      },
      {
        "prompt": "Estás contando una historia sobre un proyecto importante que completaste. Usa la frase 'al final' para describir el resultado del proyecto. Escribe al menos dos oraciones.",
        "accept": [
          "Al final, logramos terminar el proyecto a tiempo y con éxito. Todos en el equipo estuvieron muy satisfechos con los resultados.",
          "Al final, después de muchos esfuerzos, el proyecto fue un éxito. La presentación fue bien recibida por todos."
        ],
        "rule": "Al final se usa para describir el resultado de una historia.",
        "conceptIds": [
          "al-final"
        ]
      },
      {
        "prompt": "Estás explicando por qué decidiste cambiar de carrera. Usa la frase 'o sea' para aclarar tu punto de vista. Escribe al menos dos oraciones.",
        "accept": [
          "No me sentía satisfecho con mi trabajo actual, o sea, necesitaba un cambio en mi vida. Quería hacer algo que realmente me apasionara.",
          "Estaba buscando algo más desafiante, o sea, una carrera donde pudiera aprender y crecer. Eso me llevó a tomar la decisión de cambiar."
        ],
        "rule": "O sea aclara o explica un punto.",
        "conceptIds": [
          "o-sea"
        ]
      },
      {
        "prompt": "Estás hablando sobre una decisión importante que tomaste. Usa la frase 'por eso' para explicar la razón detrás de tu decisión. Escribe al menos dos oraciones.",
        "accept": [
          "Me ofrecieron una gran oportunidad en otra ciudad. Por eso decidí mudarme y empezar de nuevo.",
          "La empresa estaba creciendo rápidamente. Por eso acepté el puesto para tener más oportunidades de desarrollo."
        ],
        "rule": "Por eso explica la razón de una decisión.",
        "conceptIds": [
          "por-eso"
        ]
      },
      {
        "prompt": "Estás recordando un deseo del pasado. Usa la palabra 'quería' para describir lo que deseabas en ese momento. Escribe al menos dos oraciones.",
        "accept": [
          "Quería viajar por todo el mundo y conocer nuevas culturas. Siempre me ha gustado aprender de diferentes lugares.",
          "Cuando era niño, quería ser astronauta y explorar el espacio. Esa idea me emocionaba mucho."
        ],
        "rule": "Quería expresa un deseo pasado de manera continua.",
        "conceptIds": [
          "queria"
        ]
      }
    ]
  },
  "45": {
    "dialogue": "He vivido aquí tres meses y el hobby ya se convirtió en un negocio. Ayer se me cayó el celular, pero el evento salió bien. Si tuviera más calma, me retiraría, aunque la verdad no quiero.",
    "dialogueEn": "I've lived here three months and the hobby has already become a business. Yesterday I dropped my phone, but the event turned out well. If I had more calm, I'd retire, though honestly I don't want to.",
    "grammarRule": "Stories and plans check. Use the construction the English sentence is aiming at: accidental se, convertirse en, a perfect tense, or the conditional.",
    "pairs": [
      {
        "es": "He vivido aquí tres meses.",
        "en": "I've lived here for three months.",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "es": "Se convirtió en un negocio.",
        "en": "It became a business.",
        "conceptIds": [
          "convertirse-en"
        ]
      },
      {
        "es": "Se me cayó el celular.",
        "en": "I dropped my phone.",
        "conceptIds": [
          "accidental-se"
        ]
      },
      {
        "es": "El evento salió bien.",
        "en": "The event turned out well.",
        "conceptIds": [
          "salir"
        ]
      },
      {
        "es": "Si tuviera más calma, me retiraría.",
        "en": "If I had more calm, I would retire.",
        "conceptIds": [
          "si-imperfect-subjunctive",
          "conditional"
        ]
      },
      {
        "es": "Aunque no quiero retirarme.",
        "en": "Even though I don't want to retire.",
        "conceptIds": [
          "aunque",
          "aunque-indicative"
        ]
      }
    ],
    "grammar": [
      {
        "es": "Se me olvidaron las llaves.",
        "en": "I forgot my keys.",
        "conceptIds": [
          "se-me-olvido",
          "accidental-se"
        ]
      },
      {
        "es": "No creo que alcance.",
        "en": "I don't think it'll be enough.",
        "conceptIds": [
          "no-creo-que",
          "creo-que"
        ]
      },
      {
        "es": "Quiero a alguien que me entienda.",
        "en": "I want someone who understands me.",
        "conceptIds": [
          "alguien-que"
        ]
      }
    ],
    "talk": [
      {
        "prompt": "Describe tu experiencia de vivir en la Ciudad de México. Usa el presente perfecto para contar lo que has vivido hasta ahora. Escribe al menos dos oraciones.",
        "accept": [
          "He vivido en la Ciudad de México durante cinco años y ha sido una experiencia increíble. He conocido a muchas personas interesantes y he aprendido mucho sobre la cultura mexicana.",
          "He vivido aquí desde el 2018 y he disfrutado cada momento. He explorado muchos barrios y he probado una gran variedad de comida deliciosa."
        ],
        "rule": "Use 'he + participle' to describe past experiences.",
        "conceptIds": [
          "present-perfect"
        ]
      },
      {
        "prompt": "Cuenta cómo un pasatiempo tuyo se ha convertido en algo más. Usa el verbo convertirse en y escribe al menos dos oraciones.",
        "accept": [
          "Mi pasatiempo de tocar la guitarra se ha convertido en una parte esencial de mi vida. Ahora, incluso doy clases a niños los fines de semana.",
          "Lo que comenzó como un interés por la cocina se ha convertido en una pasión. Ahora, paso horas experimentando con recetas nuevas."
        ],
        "rule": "Use 'convertirse en' to show transformation.",
        "conceptIds": [
          "convertirse-en"
        ]
      },
      {
        "prompt": "Describe una situación en la que algo se te cayó o se te rompió. Usa el se accidental y escribe al menos dos oraciones.",
        "accept": [
          "Se me cayó el teléfono y se rompió la pantalla. Ahora tengo que llevarlo a reparar.",
          "Se me olvidaron las llaves en casa y tuve que llamar a un cerrajero. Fue un día muy complicado."
        ],
        "rule": "Focus on the thing as the subject, not the doer.",
        "conceptIds": [
          "accidental-se"
        ]
      },
      {
        "prompt": "Imagina que tienes más tiempo libre. Usa el condicional para describir qué harías con ese tiempo. Escribe al menos dos oraciones.",
        "accept": [
          "Si tuviera más tiempo libre, viajaría por todo México. También dedicaría más tiempo a aprender a pintar.",
          "Con más tiempo libre, leería todos los libros que tengo pendientes. Además, tomaría clases de yoga para relajarme."
        ],
        "rule": "Use 'would' to express hypothetical actions.",
        "conceptIds": [
          "conditional"
        ]
      },
      {
        "prompt": "Cuenta cómo salió un evento o un plan reciente. Usa 'salir' como en 'salió bien' y escribe al menos dos oraciones.",
        "accept": [
          "El evento salió bien, aunque empezó tarde. Al final todos se quedaron a platicar.",
          "La junta salió mejor de lo que esperaba. El cliente salió contento."
        ],
        "rule": "Salir bien means it turned out well.",
        "conceptIds": [
          "salir"
        ]
      },
      {
        "prompt": "Alguien te invita a salir y tú estás cansado, pero igual quieres ir. Usa 'aunque' con un hecho real y escribe al menos dos oraciones.",
        "accept": [
          "Aunque estoy cansado, sí voy. Aunque no quiero retirarme todavía, me gustaría descansar.",
          "Aunque no tengo mucho tiempo, paso un rato. Aunque llovió, la pasamos bien."
        ],
        "rule": "Aunque + indicative for something already true.",
        "conceptIds": [
          "aunque"
        ]
      },
      {
        "prompt": "Un amigo propone un plan caro y tú dudas de que el dinero alcance. Usa 'no creo que' y escribe al menos dos oraciones.",
        "accept": [
          "No creo que alcance el presupuesto. No creo que podamos reservar ese hotel.",
          "No creo que lleguemos a tiempo. No creo que el camión pase todavía."
        ],
        "rule": "No creo que takes the subjunctive.",
        "conceptIds": [
          "no-creo-que"
        ]
      },
      {
        "prompt": "Estás buscando a alguien para un proyecto. Usa 'alguien que' con subjuntivo y escribe al menos dos oraciones.",
        "accept": [
          "Quiero a alguien que me entienda. También busco a alguien que pueda viajar.",
          "Necesito a alguien que sepa de diseño. Prefiero a alguien que viva cerca."
        ],
        "rule": "Alguien que takes the subjunctive when the person is not yet identified.",
        "conceptIds": [
          "alguien-que"
        ]
      }
    ]
  }
}
