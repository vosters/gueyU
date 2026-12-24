import type { ListeningScene } from "./lesson-types"

/** A new two-person scene for the listening node of each lesson. */
export const LISTENING_SCENES: Record<number, ListeningScene> = {
  "1": {
    "setup": "In a café in Roma, two friends discuss their plans.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Hay un café bueno cerca de aquí?",
        "en": "Is there a good café nearby?"
      },
      {
        "speaker": "b",
        "es": "Sí, hay uno en la esquina que es muy popular.",
        "en": "Yes, there's one on the corner that is very popular."
      },
      {
        "speaker": "a",
        "es": "Perfecto, porque estoy en la Roma y quiero probar algo nuevo.",
        "en": "Perfect, because I'm in Roma and I want to try something new."
      },
      {
        "speaker": "b",
        "es": "Este café es famoso por su pan dulce.",
        "en": "This café is famous for its sweet bread."
      },
      {
        "speaker": "a",
        "es": "¿Estás lista para ir ahora?",
        "en": "Are you ready to go now?"
      },
      {
        "speaker": "b",
        "es": "Sí, pero primero, ¿sabes si el café está abierto?",
        "en": "Yes, but first, do you know if the café is open?"
      },
      {
        "speaker": "a",
        "es": "La última vez que pasé, el café estaba abierto hasta tarde.",
        "en": "The last time I passed by, the café was open until late."
      },
      {
        "speaker": "b",
        "es": "Genial, entonces vamos. Soy de la Ciudad de México, pero nunca he ido a este café.",
        "en": "Great, then let's go. I'm from Mexico City, but I've never been to this café."
      }
    ],
    "gist": {
      "prompt": "What are Luis and Ana planning to do?",
      "answer": "They are planning to go to a café.",
      "choices": [
        "They are planning to go to a café.",
        "They are planning to attend a meeting.",
        "They are planning to visit friends.",
        "They are planning to go shopping."
      ],
      "conceptIds": [
        "hay"
      ],
      "rule": "Consider the main action they are discussing."
    },
    "detail": {
      "prompt": "What is this café famous for?",
      "answer": "It is famous for its sweet bread.",
      "choices": [
        "It is famous for its sweet bread.",
        "It is famous for its coffee.",
        "It is famous for its sandwiches.",
        "It is famous for its decor."
      ],
      "conceptIds": [
        "ser",
        "estar"
      ],
      "rule": "Listen for what Ana says about the café's specialty."
    },
    "inference": {
      "prompt": "Why does Ana mention she is from Mexico City?",
      "answer": "To indicate she hasn't been to the café despite being local.",
      "choices": [
        "To indicate she hasn't been to the café despite being local.",
        "To suggest she knows many local cafes.",
        "To show she is familiar with the area.",
        "To explain why she wants to try something new."
      ],
      "conceptIds": [
        "ser"
      ],
      "rule": "Think about the context in which she mentions her origin."
    },
    "ear": {
      "prompt": "What does Luis ask Ana in line 4?",
      "answer": "¿Estás lista para ir ahora?",
      "choices": [
        "¿Hay un café bueno cerca de aquí?",
        "¿Estás lista para ir ahora?",
        "¿Sabes si el café está abierto?",
        "¿Hay lugar para dos?"
      ],
      "conceptIds": [
        "estar"
      ],
      "rule": "Focus on Luis's question about Ana's readiness.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Ana say about the café in line 3?",
      "answer": "Yes, there's one on the corner that is very popular.",
      "choices": [
        "Yes, there's one on the corner that is very popular.",
        "Yes, there's one that is very new.",
        "No, there isn't any good café nearby.",
        "No, the café is closed now."
      ],
      "conceptIds": [
        "hay"
      ],
      "rule": "Understand what Ana says about the café's popularity.",
      "line": 1
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "ser"
      ],
      "rule": "Focus on Ana's statement about being from Mexico City."
    }
  },
  "2": {
    "setup": "In a Mexico City apartment, Ana and Luis discuss their afternoon plans.",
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
        "es": "Luis, ¿tienes tiempo para platicar ahorita?",
        "en": "Luis, do you have time to chat right now?"
      },
      {
        "speaker": "b",
        "es": "Sí, tengo un poco de tiempo antes de ir al gimnasio.",
        "en": "Yes, I have a little time before going to the gym."
      },
      {
        "speaker": "a",
        "es": "Perfecto. Tengo que ir al supermercado y luego voy a mi clase de pintura.",
        "en": "Perfect. I have to go to the supermarket and then I'm going to my painting class."
      },
      {
        "speaker": "b",
        "es": "¿Vas a la clase todos los jueves?",
        "en": "Do you go to the class every Thursday?"
      },
      {
        "speaker": "a",
        "es": "Sí, pero hoy tengo que pasar por el supermercado primero porque tengo hambre.",
        "en": "Yes, but today I have to stop by the supermarket first because I'm hungry."
      },
      {
        "speaker": "b",
        "es": "Entiendo. Yo fui al supermercado en la mañana, así que no tengo que ir ahora.",
        "en": "I understand. I went to the supermarket in the morning, so I don't have to go now."
      },
      {
        "speaker": "a",
        "es": "Qué bien. Oye, ¿tienes ganas de rentar una película este fin de semana?",
        "en": "Great. Hey, do you feel like renting a movie this weekend?"
      },
      {
        "speaker": "b",
        "es": "Sí, suena bien. Podemos ver una después de que regrese del gimnasio.",
        "en": "Yes, sounds good. We can watch one after I return from the gym."
      }
    ],
    "gist": {
      "prompt": "What are Ana and Luis discussing?",
      "answer": "Their afternoon plans and possibly renting a movie this weekend.",
      "choices": [
        "Their afternoon plans and possibly renting a movie this weekend.",
        "Their morning routines and a trip to the cinema.",
        "Their work schedules and a dinner reservation.",
        "Their weekend getaway and a concert ticket."
      ],
      "conceptIds": [
        "tener",
        "ir"
      ],
      "rule": "Consider the overall topic of their conversation."
    },
    "detail": {
      "prompt": "Why does Ana have to go to the supermarket?",
      "answer": "Because she's hungry.",
      "choices": [
        "Because she's hungry.",
        "To buy art supplies for her class.",
        "To get groceries for the week.",
        "To meet a friend there."
      ],
      "conceptIds": [
        "tener"
      ],
      "rule": "Look for specific reasons Ana gives for going to the supermarket."
    },
    "inference": {
      "prompt": "What can be inferred about Luis's schedule?",
      "answer": "Luis plans to go to the gym before watching a movie.",
      "choices": [
        "Luis plans to go to the gym before watching a movie.",
        "Luis has to work after going to the gym.",
        "Luis is going to the supermarket after gym.",
        "Luis has to attend a meeting after the gym."
      ],
      "conceptIds": [
        "ir"
      ],
      "rule": "Consider Luis's stated plans and the order he mentions them."
    },
    "ear": {
      "prompt": "Select the line you hear.",
      "answer": "Entiendo. Yo fui al supermercado en la mañana, así que no tengo que ir ahora.",
      "choices": [
        "Entiendo. Yo fui al supermercado en la mañana, así que no tengo que ir ahora.",
        "Entiendo. Yo fui al gimnasio en la mañana, así que no tengo que ir ahora.",
        "Entiendo. Yo voy al supermercado en la tarde, así que no tengo que ir ahora.",
        "Entiendo. Yo fui al supermercado en la tarde, así que no tengo que ir ahora."
      ],
      "conceptIds": [
        "tener"
      ],
      "rule": "Listen for key details about Luis's supermarket trip.",
      "line": 5
    },
    "meaning": {
      "prompt": "What does Luis say about his morning?",
      "answer": "I understand. I went to the supermarket in the morning, so I don't have to go now.",
      "choices": [
        "I understand. I went to the supermarket in the morning, so I don't have to go now.",
        "I went to the gym in the morning, so I don't have to go now.",
        "I have to go to the supermarket in the morning.",
        "I need to go to the supermarket now."
      ],
      "conceptIds": [
        "tener",
        "ir"
      ],
      "rule": "Identify what Luis accomplished earlier today.",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "tener",
        "ir"
      ],
      "rule": "Capture the natural flow of conversation and tense here."
    }
  },
  "3": {
    "setup": "In a café in Mexico City, two friends discuss their weekend plans.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Hola, Ana. ¿Qué haces el sábado?",
        "en": "Hi Ana, what are you doing on Saturday?"
      },
      {
        "speaker": "b",
        "es": "Hola, Carlos. Quiero ir al museo. ¿Te gustaría venir conmigo?",
        "en": "Hi Carlos, I want to go to the museum. Would you like to come with me?"
      },
      {
        "speaker": "a",
        "es": "Sí, me gusta mucho el arte. ¿A qué hora quieres ir?",
        "en": "Yes, I really like art. What time do you want to go?"
      },
      {
        "speaker": "b",
        "es": "Podemos ir por la tarde, después de comer unos tacos al pastor.",
        "en": "We can go in the afternoon, after eating some tacos al pastor."
      },
      {
        "speaker": "a",
        "es": "Perfecto, me encantan los tacos al pastor. ¿Dónde los comemos?",
        "en": "Perfect, I love tacos al pastor. Where do we eat them?"
      },
      {
        "speaker": "b",
        "es": "Conozco un lugar en la Roma que te va a gustar.",
        "en": "I know a place in Roma that you will like."
      },
      {
        "speaker": "a",
        "es": "Genial, entonces nos vemos el sábado. ¿Puedes enviar un mensaje para confirmar?",
        "en": "Great, then see you on Saturday. Can you send a message to confirm?"
      },
      {
        "speaker": "b",
        "es": "Claro, te mando un mensaje el viernes por la noche.",
        "en": "Sure, I'll send you a message on Friday night."
      }
    ],
    "gist": {
      "prompt": "What main activity are Carlos and Ana planning to do on Saturday?",
      "answer": "They are planning to go to the museum.",
      "choices": [
        "They are planning to go to the museum.",
        "They are planning to watch a movie.",
        "They are planning to visit a park.",
        "They are planning to go shopping."
      ],
      "conceptIds": [
        "querer"
      ],
      "rule": "Focus on the main plan they discuss."
    },
    "detail": {
      "prompt": "Where do they plan to eat tacos al pastor?",
      "answer": "In a place in Roma that Ana knows.",
      "choices": [
        "In a place in Roma that Ana knows.",
        "In Carlos's favorite taco stand.",
        "At a new restaurant in Condesa.",
        "In the café where they are now."
      ],
      "conceptIds": [
        "gustar"
      ],
      "rule": "Listen for the specific location Ana mentions."
    },
    "inference": {
      "prompt": "Why does Carlos agree to go to the museum with Ana?",
      "answer": "Because he really likes art.",
      "choices": [
        "Because he really likes art.",
        "Because he has nothing else to do.",
        "Because Ana insists.",
        "Because he wants to eat tacos."
      ],
      "conceptIds": [
        "gustar"
      ],
      "rule": "Consider Carlos's interests mentioned in the conversation."
    },
    "ear": {
      "prompt": "What does Ana say about the museum visit?",
      "answer": "Hola, Carlos. Quiero ir al museo. ¿Te gustaría venir conmigo?",
      "choices": [
        "Hola, Carlos. Quiero ir al museo. ¿Te gustaría venir conmigo?",
        "Me gustaría ir al cine. ¿Quieres venir?",
        "Quiero ir al parque. ¿Te gustaría caminar?",
        "Me gusta el arte. ¿Quieres acompañarme?"
      ],
      "conceptIds": [
        "querer",
        "gustar"
      ],
      "rule": "Identify Ana's specific plan.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Carlos ask Ana to do for confirmation?",
      "answer": "Great, then see you on Saturday. Can you send a message to confirm?",
      "choices": [
        "Great, then see you on Saturday. Can you send a message to confirm?",
        "Can you call me to confirm?",
        "Can you meet me to confirm?",
        "Can you email me to confirm?"
      ],
      "conceptIds": [
        "poder"
      ],
      "rule": "Focus on Carlos's request to Ana.",
      "line": 6
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "gustar"
      ],
      "rule": "Listen for how Ana says Carlos is going to like the place."
    }
  },
  "4": {
    "setup": "On a Mexico City sidewalk, Sofía asks a passerby how to get to a nearby market.",
    "speakers": {
      "a": {
        "name": "Sofía",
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
        "es": "Perdón, ¿qué mercado queda cerca de aquí?",
        "en": "Sorry, which market is near here?"
      },
      {
        "speaker": "b",
        "es": "El de Coyoacán. ¿Con quién vas?",
        "en": "The one in Coyoacán. Who are you going with?"
      },
      {
        "speaker": "a",
        "es": "Voy sola. ¿Dónde está la entrada principal?",
        "en": "I’m going alone. Where is the main entrance?"
      },
      {
        "speaker": "b",
        "es": "A dos cuadras, frente al kiosco. ¿Cuándo quieres llegar?",
        "en": "Two blocks away, across from the kiosk. When do you want to arrive?"
      },
      {
        "speaker": "a",
        "es": "Ahorita, si se puede. ¿Cómo llego más rápido?",
        "en": "Right now, if possible. How do I get there faster?"
      },
      {
        "speaker": "b",
        "es": "Camina derecho y cruza en el semáforo. ¿Cuánto tiempo tienes?",
        "en": "Walk straight and cross at the light. How much time do you have?"
      },
      {
        "speaker": "a",
        "es": "Como veinte minutos. ¿Por qué hay tanta gente en esa esquina?",
        "en": "About twenty minutes. Why are there so many people on that corner?"
      },
      {
        "speaker": "b",
        "es": "Porque hoy hay tianguis. Si quieres, te acompaño hasta la entrada.",
        "en": "Because there’s a street market today. If you want, I’ll walk you to the entrance."
      }
    ],
    "gist": {
      "prompt": "What is Sofía trying to do?",
      "answer": "Find a nearby market and how to get there.",
      "choices": [
        "Find a nearby market and how to get there.",
        "Buy a metro ticket.",
        "Reserve a restaurant table.",
        "Ask about a job interview."
      ],
      "conceptIds": [
        "donde",
        "como-interrogative"
      ],
      "rule": "Identify Sofía’s goal."
    },
    "detail": {
      "prompt": "Where is the main entrance?",
      "answer": "Two blocks away, across from the kiosk.",
      "choices": [
        "Two blocks away, across from the kiosk.",
        "Inside the metro station.",
        "Behind the café on the corner.",
        "Next to the taxi stand downtown."
      ],
      "conceptIds": [
        "donde"
      ],
      "rule": "Listen for Raúl’s directions."
    },
    "inference": {
      "prompt": "Why are there so many people on that corner?",
      "answer": "Because there is a street market today.",
      "choices": [
        "Because there is a street market today.",
        "Because the metro is closed.",
        "Because a concert just ended.",
        "Because it is raining."
      ],
      "conceptIds": [
        "por-que"
      ],
      "rule": "Use Raúl’s last explanation."
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "El de Coyoacán. ¿Con quién vas?",
      "choices": [
        "El de Coyoacán. ¿Con quién vas?",
        "El de Coyoacán. ¿Cuándo llegas?",
        "El de Coyoacán. ¿Cuánto cuesta?",
        "El de Coyoacán. ¿Por qué vas sola?"
      ],
      "conceptIds": [
        "quien"
      ],
      "rule": "Choose the Spanish you heard.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "About twenty minutes. Why are there so many people on that corner?",
      "choices": [
        "About twenty minutes. Why are there so many people on that corner?",
        "About twenty pesos. Where is the market?",
        "About two hours. Who is waiting there?",
        "About twenty minutes. When does the market close?"
      ],
      "conceptIds": [
        "por-que",
        "cuanto"
      ],
      "rule": "Choose the English of the line you heard.",
      "line": 6
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "como-interrogative"
      ],
      "rule": "Type the full Spanish line."
    }
  },
  "5": {
    "setup": "In a Mexico City café, two friends discuss plans for the weekend.",
    "speakers": {
      "a": {
        "name": "Sofía",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Hola, buenos días, Carlos.",
        "en": "Hi, good morning, Carlos."
      },
      {
        "speaker": "b",
        "es": "Hola, Sofía. ¿Cómo estás?",
        "en": "Hi, Sofía. How are you?"
      },
      {
        "speaker": "a",
        "es": "Bien, gracias. ¿Y tú?",
        "en": "Good, thank you. And you?"
      },
      {
        "speaker": "b",
        "es": "También bien, gracias. ¿Tienes algún plan para el fin de semana?",
        "en": "Also good, thank you. Do you have any plans for the weekend?"
      },
      {
        "speaker": "a",
        "es": "Voy a rentar unas bicicletas para ir al parque. ¿Te gustaría venir?",
        "en": "I'm going to rent some bicycles to go to the park. Would you like to come?"
      },
      {
        "speaker": "b",
        "es": "¡Claro! Suena genial. ¿A qué hora nos vemos?",
        "en": "Of course! Sounds great. What time do we meet?"
      },
      {
        "speaker": "a",
        "es": "A las diez de la mañana, ¿te parece bien?",
        "en": "At ten in the morning, does that work for you?"
      },
      {
        "speaker": "b",
        "es": "Sí, estoy seguro de que sí. Nos vemos entonces.",
        "en": "Yes, I'm sure it does. See you then."
      },
      {
        "speaker": "a",
        "es": "Perfecto, nos vemos. Adiós.",
        "en": "Perfect, see you. Goodbye."
      }
    ],
    "gist": {
      "prompt": "What is Sofía planning for the weekend?",
      "answer": "She is planning to rent bicycles and go to the park.",
      "choices": [
        "She is planning to rent bicycles and go to the park.",
        "She is going to a meeting in the morning.",
        "She is visiting a friend.",
        "She is going to a café."
      ],
      "conceptIds": [
        "genial",
        "adios"
      ],
      "rule": "Look for Sofía's specific weekend activity."
    },
    "detail": {
      "prompt": "What time are Sofía and Carlos planning to meet?",
      "answer": "At ten in the morning.",
      "choices": [
        "At ten in the morning.",
        "At nine in the morning.",
        "At eleven in the morning.",
        "At ten in the evening."
      ],
      "conceptIds": [
        "buenos-dias"
      ],
      "rule": "Check the time they agreed upon for meeting."
    },
    "inference": {
      "prompt": "How does Carlos feel about the plan to rent bicycles and go to the park?",
      "answer": "He thinks it sounds great.",
      "choices": [
        "He thinks it sounds great.",
        "He is unsure about the plan.",
        "He prefers to do something else.",
        "He doesn't like it."
      ],
      "conceptIds": [
        "genial",
        "claro"
      ],
      "rule": "Consider Carlos's reaction to the plan."
    },
    "ear": {
      "prompt": "What does Sofía say to Carlos when they agree on the time?",
      "answer": "A las diez de la mañana, ¿te parece bien?",
      "choices": [
        "A las doce de la tarde, ¿te parece bien?",
        "A las diez de la mañana, ¿te parece bien?",
        "A las nueve de la mañana, ¿te parece bien?",
        "A las once de la mañana, ¿te parece bien?"
      ],
      "conceptIds": [
        "buenos-dias"
      ],
      "rule": "Match Sofía's question about the meeting time.",
      "line": 6
    },
    "meaning": {
      "prompt": "What does Carlos say at the end of the conversation?",
      "answer": "Yes, I'm sure it does. See you then.",
      "choices": [
        "Yes, I'm sure it does. See you then.",
        "No, I'm not sure. Let's talk later.",
        "Maybe, I'll let you know.",
        "I don't think it works for me."
      ],
      "conceptIds": [
        "seguro"
      ],
      "rule": "Find Carlos's final response about the plan.",
      "line": 7
    },
    "dictation": {
      "line": 8,
      "conceptIds": [
        "adios"
      ],
      "rule": "Practice writing the farewell phrase."
    }
  },
  "6": {
    "setup": "In a busy cafe, Carlos and Ana discuss how to navigate the crowded space.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ana, con permiso, ¿puedo pasar?",
        "en": "Ana, excuse me, can I get by?"
      },
      {
        "speaker": "b",
        "es": "Claro, Carlos, adelante.",
        "en": "Sure, Carlos, go ahead."
      },
      {
        "speaker": "a",
        "es": "Gracias. Oye, ¿le detengo la puerta a la señora?",
        "en": "Thanks. Hey, should I hold the door for the lady?"
      },
      {
        "speaker": "b",
        "es": "Sí, por favor. Es cortés hacerlo.",
        "en": "Yes, please. It's polite to do so."
      },
      {
        "speaker": "a",
        "es": "Perdón, señora, con permiso.",
        "en": "Sorry, ma'am, excuse me."
      },
      {
        "speaker": "b",
        "es": "Cuidado, Carlos, el piso está mojado.",
        "en": "Careful, Carlos, the floor is wet."
      },
      {
        "speaker": "a",
        "es": "Lo siento, casi me caigo.",
        "en": "I'm sorry, I almost fell."
      },
      {
        "speaker": "b",
        "es": "No pasa nada, todos hemos estado ahí.",
        "en": "It's fine, we've all been there."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana discussing in the cafe?",
      "answer": "How to navigate the crowded space politely.",
      "choices": [
        "A new coffee flavor they like.",
        "How to navigate the crowded space politely.",
        "The menu items to order.",
        "The weather outside."
      ],
      "conceptIds": [
        "con-permiso",
        "detener-puerta",
        "perdon",
        "cuidado",
        "lo-siento",
        "no-pasa-nada"
      ],
      "rule": "Focus on the main activity they are doing."
    },
    "detail": {
      "prompt": "Why does Carlos ask Ana if he should hold the door for the lady?",
      "answer": "Because it's polite to do so.",
      "choices": [
        "Because it's polite to do so.",
        "The door is broken.",
        "It's polite to do so.",
        "He knows the lady."
      ],
      "conceptIds": [
        "detener-puerta"
      ],
      "rule": "Consider the reason for holding the door."
    },
    "inference": {
      "prompt": "What can be inferred about Carlos's character from the conversation?",
      "answer": "He is considerate and polite.",
      "choices": [
        "He is in a hurry.",
        "He dislikes crowded places.",
        "He is considerate and polite.",
        "He is clumsy."
      ],
      "conceptIds": [
        "detener-puerta",
        "perdon",
        "cuidado"
      ],
      "rule": "Think about how Carlos interacts with others."
    },
    "ear": {
      "prompt": "What does Carlos say to excuse himself?",
      "answer": "Perdón, señora, con permiso.",
      "choices": [
        "Perdón, señora, con permiso.",
        "Lo siento, casi me caigo.",
        "Cuidado, Carlos, el piso está mojado.",
        "No pasa nada, todos hemos estado ahí."
      ],
      "conceptIds": [
        "perdon",
        "con-permiso"
      ],
      "rule": "Listen for the phrase used to excuse himself.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Ana say when warning Carlos?",
      "answer": "Careful, Carlos, the floor is wet.",
      "choices": [
        "Sorry, Carlos, watch out.",
        "Careful, Carlos, the floor is wet.",
        "It's fine, don't worry.",
        "Go ahead, Carlos."
      ],
      "conceptIds": [
        "cuidado"
      ],
      "rule": "Focus on the warning given by Ana.",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "adelante"
      ],
      "rule": "Translate the line to practice understanding the response."
    }
  },
  "7": {
    "setup": "In a Mexico City apartment, two friends, Fernanda and Luis, discuss missing items.",
    "speakers": {
      "a": {
        "name": "Fernanda",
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
        "es": "Luis, no encuentro mi celular. ¿Lo has visto?",
        "en": "Luis, I can't find my phone. Have you seen it?"
      },
      {
        "speaker": "b",
        "es": "No lo he visto. ¿Dónde lo pusiste la última vez?",
        "en": "I haven't seen it. Where did you put it last time?"
      },
      {
        "speaker": "a",
        "es": "Creo que lo dejé en la sala. ¿Puedes ayudarme a buscarlo?",
        "en": "I think I left it in the living room. Can you help me look for it?"
      },
      {
        "speaker": "b",
        "es": "Claro, vamos a mirar en la sala juntos.",
        "en": "Sure, let's look in the living room together."
      },
      {
        "speaker": "a",
        "es": "Mientras buscas, voy a poner agua para el café.",
        "en": "While you look, I'll put water on for coffee."
      },
      {
        "speaker": "b",
        "es": "Perfecto, así luego comemos algo también.",
        "en": "Perfect, then we can eat something too."
      },
      {
        "speaker": "a",
        "es": "Si no lo encontramos, tendremos que comprar otro.",
        "en": "If we don't find it, we'll have to buy another one."
      },
      {
        "speaker": "b",
        "es": "Espero que no sea necesario. Ahorita revisamos bien.",
        "en": "I hope it's not necessary. We'll check thoroughly right now."
      }
    ],
    "gist": {
      "prompt": "What are Fernanda and Luis discussing?",
      "answer": "They are looking for Fernanda's phone.",
      "choices": [
        "They are planning a meal.",
        "They are looking for Fernanda's phone.",
        "They are buying a new phone.",
        "They are discussing a coffee recipe."
      ],
      "conceptIds": [
        "encontrar",
        "buscar",
        "ayudar",
        "comprar"
      ],
      "rule": "Focus on the main action or topic they are discussing."
    },
    "detail": {
      "prompt": "What does Fernanda plan to do while Luis looks for the phone?",
      "answer": "She plans to put water on for coffee.",
      "choices": [
        "She plans to call someone.",
        "She plans to put water on for coffee.",
        "She plans to eat something.",
        "She plans to clean the living room."
      ],
      "conceptIds": [
        "poner",
        "comer"
      ],
      "rule": "Look for actions Fernanda mentions doing."
    },
    "inference": {
      "prompt": "What does Luis suggest they do if they can't find the phone?",
      "answer": "He suggests they check thoroughly right now.",
      "choices": [
        "He suggests buying a new phone.",
        "He suggests they give up looking.",
        "He suggests they check thoroughly right now.",
        "He suggests calling Fernanda's number."
      ],
      "conceptIds": [
        "buscar",
        "encontrar"
      ],
      "rule": "Consider Luis's response to not finding the phone."
    },
    "ear": {
      "prompt": "¿Puedes ayudarme a buscarlo?",
      "answer": "Creo que lo dejé en la sala. ¿Puedes ayudarme a buscarlo?",
      "choices": [
        "Creo que lo dejé en la sala. ¿Puedes ayudarme a buscarlo?",
        "¿Puedes ayudarme a encontrarlo?",
        "¿Puedes ayudarme a mirarlo?",
        "¿Puedes ayudarme a ponerlo?"
      ],
      "conceptIds": [
        "ayudar",
        "buscar"
      ],
      "rule": "Listen for the full sentence.",
      "line": 2
    },
    "meaning": {
      "prompt": "¿Puedes ayudarme a buscarlo?",
      "answer": "I think I left it in the living room. Can you help me look for it?",
      "choices": [
        "I think I left it in the living room. Can you help me look for it?",
        "Can you help me look for it?",
        "Can you help me put it away?",
        "Can you help me call it?"
      ],
      "conceptIds": [
        "ayudar",
        "buscar"
      ],
      "rule": "Focus on the action Fernanda is asking Luis to do.",
      "line": 2
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "encontrar",
        "comprar"
      ],
      "rule": "Transcribe the full line as you hear it."
    }
  },
  "8": {
    "setup": "In a Mexico City café, Ana and Luis discuss coffee preferences and waiting times.",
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
        "es": "Luis, el café está demasiado caliente para mí.",
        "en": "Luis, the coffee is too hot for me."
      },
      {
        "speaker": "b",
        "es": "Espera un minuto, Ana. Se va a enfriar.",
        "en": "Wait a minute, Ana. It will cool down."
      },
      {
        "speaker": "a",
        "es": "Siempre me pasa esto. ¿Por qué no pides el de olla?",
        "en": "This always happens to me. Why don't you order the pot coffee?"
      },
      {
        "speaker": "b",
        "es": "Porque todavía no llega al menú de hoy.",
        "en": "Because it still hasn’t arrived on today's menu."
      },
      {
        "speaker": "a",
        "es": "Tampoco quiero el que está en la esquina, está bastante lejos.",
        "en": "I don’t want the one on the corner either, it's pretty far."
      },
      {
        "speaker": "b",
        "es": "Además, ese lugar cierra pronto.",
        "en": "Besides, that place closes soon."
      },
      {
        "speaker": "a",
        "es": "¿Sabes si el baño está arriba?",
        "en": "Do you know if the bathroom is upstairs?"
      },
      {
        "speaker": "b",
        "es": "Sí, está a la derecha.",
        "en": "Yes, it's on the right."
      },
      {
        "speaker": "a",
        "es": "Perfecto, la caja está adentro, ¿verdad?",
        "en": "Perfect, the register is inside, right?"
      },
      {
        "speaker": "b",
        "es": "Sí, no está afuera, está adentro.",
        "en": "Yes, it isn't outside, it's inside."
      }
    ],
    "gist": {
      "prompt": "Where are Ana and Luis having their conversation?",
      "answer": "In a Mexico City café.",
      "choices": [
        "In a Mexico City café.",
        "At a friend's house.",
        "On a bus.",
        "In a park."
      ],
      "conceptIds": [
        "adentro"
      ],
      "rule": "Consider the setting and context of the conversation."
    },
    "detail": {
      "prompt": "Why doesn't Luis order the pot coffee?",
      "answer": "Because it still hasn’t arrived on today's menu.",
      "choices": [
        "Because it's too expensive.",
        "Because it still hasn’t arrived on today's menu.",
        "Because it's not available anymore.",
        "Because he doesn't like it."
      ],
      "conceptIds": [
        "todavia"
      ],
      "rule": "Look for the reason Luis gives."
    },
    "inference": {
      "prompt": "What does Ana imply about her coffee experiences?",
      "answer": "She often finds her coffee too hot.",
      "choices": [
        "She often finds her coffee too hot.",
        "She prefers cold drinks.",
        "She doesn't like coffee.",
        "She always visits the same café."
      ],
      "conceptIds": [
        "demasiado"
      ],
      "rule": "Think about Ana's complaint and what she says always happens."
    },
    "ear": {
      "prompt": "What does Luis suggest when Ana says her coffee is too hot?",
      "answer": "Espera un minuto, Ana. Se va a enfriar.",
      "choices": [
        "Espera un minuto, Ana. Se va a enfriar.",
        "Siempre me pasa esto. ¿Por qué no pides el de olla?",
        "Porque todavía no llega al menú de hoy.",
        "Sí, está a la derecha."
      ],
      "conceptIds": [
        "minuto"
      ],
      "rule": "Listen for Luis's suggestion to Ana's problem.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Ana ask Luis about the bathroom?",
      "answer": "Do you know if the bathroom is upstairs?",
      "choices": [
        "Do you know if the bathroom is upstairs?",
        "Do you know if the bathroom is downstairs?",
        "Do you know where the bathroom is?",
        "Do you know if the bathroom is outside?"
      ],
      "conceptIds": [
        "arriba"
      ],
      "rule": "Focus on the location Ana is asking about.",
      "line": 6
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "todavia"
      ],
      "rule": "Write the Spanish line exactly as you hear it."
    }
  },
  "9": {
    "setup": "In a park, David is talking to his friend Carla about his family visit next weekend.",
    "speakers": {
      "a": {
        "name": "David",
        "voice": "coral"
      },
      "b": {
        "name": "Carla",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Mi familia llega el próximo viernes.",
        "en": "My family arrives next Friday."
      },
      {
        "speaker": "b",
        "es": "¡Qué emoción! ¿Cuántos vienen?",
        "en": "How exciting! How many are coming?"
      },
      {
        "speaker": "a",
        "es": "Vienen mis padres y mi hermano.",
        "en": "My parents and my brother are coming."
      },
      {
        "speaker": "b",
        "es": "¿Y tu esposa no viene?",
        "en": "And your wife isn't coming?"
      },
      {
        "speaker": "a",
        "es": "No, mi esposa trabaja ese día.",
        "en": "No, my wife works that day."
      },
      {
        "speaker": "b",
        "es": "¿Tienen algún plan especial para el fin de semana?",
        "en": "Do you have any special plans for the weekend?"
      },
      {
        "speaker": "a",
        "es": "Sí, queremos llevar a mis padres a conocer el centro de la ciudad.",
        "en": "Yes, we want to take my parents to see the city center."
      },
      {
        "speaker": "b",
        "es": "Estoy segura de que les va a encantar.",
        "en": "I'm sure they'll love it."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of the conversation?",
      "answer": "David's family visit next weekend.",
      "choices": [
        "David's family visit next weekend.",
        "Carla's plans for the weekend.",
        "A new restaurant in the city center.",
        "David's wife's job."
      ],
      "conceptIds": [
        "familia"
      ],
      "rule": "Identify the central subject of their discussion."
    },
    "detail": {
      "prompt": "What plans does David have for the weekend with his parents?",
      "answer": "Take them to see the city center.",
      "choices": [
        "Take them to see the city center.",
        "Have a dinner at home.",
        "Visit a new restaurant.",
        "Go to a concert."
      ],
      "conceptIds": [
        "familia",
        "padre",
        "madre"
      ],
      "rule": "Look for specific weekend activities mentioned."
    },
    "inference": {
      "prompt": "Why isn't David's wife joining the family visit?",
      "answer": "She works that day.",
      "choices": [
        "She works that day.",
        "She's visiting her own family.",
        "She doesn't like traveling.",
        "She's attending an event."
      ],
      "conceptIds": [
        "esposa"
      ],
      "rule": "Consider the reason given for her absence."
    },
    "ear": {
      "prompt": "Listen and choose the correct line.",
      "answer": "Vienen mis padres y mi hermano.",
      "choices": [
        "Vienen mis padres y mi hermano.",
        "Viene mi hermano y mi esposa.",
        "Vienen mis padres y mi abuelo.",
        "Viene mi esposa y mi hija."
      ],
      "conceptIds": [
        "familia",
        "padre",
        "madre",
        "hermano"
      ],
      "rule": "Match exactly what you hear.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does 'Vienen mis padres y mi hermano.' mean?",
      "answer": "My parents and my brother are coming.",
      "choices": [
        "My parents and my brother are coming.",
        "My brother and my wife are coming.",
        "My grandparents are coming.",
        "My parents are arriving tomorrow."
      ],
      "conceptIds": [
        "familia",
        "padre",
        "madre",
        "hermano"
      ],
      "rule": "Choose the direct English translation.",
      "line": 2
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "familia",
        "padre",
        "madre"
      ],
      "rule": "Transcribe the line as you hear it."
    }
  },
  "10": {
    "setup": "In a Mexico City apartment, two friends discuss their daily home routines and errands.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Dejé la ropa en la cama. ¿Tú dónde la dejas normalmente?",
        "en": "I left the clothes on the bed. Where do you usually leave them?"
      },
      {
        "speaker": "b",
        "es": "Normalmente la dejo en el sillón hasta que la guardo.",
        "en": "I usually leave it on the couch until I put it away."
      },
      {
        "speaker": "a",
        "es": "El libro está en el baño, ¿lo viste?",
        "en": "The book is in the bathroom, did you see it?"
      },
      {
        "speaker": "b",
        "es": "Sí, lo vi. La comida está en la mesa, ¿quieres comer ahora?",
        "en": "Yes, I saw it. The food is on the table, do you want to eat now?"
      },
      {
        "speaker": "a",
        "es": "Ahorita no, pero voy a la tienda a comprar más cosas.",
        "en": "Not right now, but I'm going to the store to buy more things."
      },
      {
        "speaker": "b",
        "es": "Luego voy a la escuela a recoger a mi hija.",
        "en": "Then I'm going to the school to pick up my daughter."
      },
      {
        "speaker": "a",
        "es": "Perfecto. El carro está afuera, podemos usarlo para ir.",
        "en": "Perfect. The car is outside, we can use it to go."
      },
      {
        "speaker": "b",
        "es": "Genial, pero primero cierra la puerta del baño, por favor.",
        "en": "Great, but first close the bathroom door, please."
      },
      {
        "speaker": "a",
        "es": "Claro, ya la cierro. ¿Estás lista?",
        "en": "Of course, I'll close it now. Are you ready?"
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana mainly discussing?",
      "answer": "Their daily home routines and errands.",
      "choices": [
        "Their daily home routines and errands.",
        "A new movie they watched.",
        "Their weekend plans.",
        "A book they both read."
      ],
      "conceptIds": [
        "ropa",
        "cama",
        "libro",
        "bano",
        "comida",
        "tienda",
        "escuela",
        "carro",
        "puerta",
        "hija"
      ],
      "rule": "Consider the overall topic of their conversation."
    },
    "detail": {
      "prompt": "Where does Ana usually leave her clothes?",
      "answer": "She usually leaves it on the couch.",
      "choices": [
        "She usually leaves it on the couch.",
        "She usually leaves it on the bed.",
        "She usually leaves it in the bathroom.",
        "She usually leaves it in the kitchen."
      ],
      "conceptIds": [
        "ropa",
        "cama"
      ],
      "rule": "Look for the line where Ana talks about where she leaves her clothes."
    },
    "inference": {
      "prompt": "Why does Carlos mention the car?",
      "answer": "They can use it to go to the store and school.",
      "choices": [
        "They can use it to go to the store and school.",
        "He wants to sell it.",
        "He needs to wash it.",
        "He wants to show it to Ana."
      ],
      "conceptIds": [
        "carro",
        "tienda",
        "escuela"
      ],
      "rule": "Look at how the car is related to their plans."
    },
    "ear": {
      "prompt": "Select the line you heard.",
      "answer": "El libro está en el baño, ¿lo viste?",
      "choices": [
        "El libro está en el baño, ¿lo viste?",
        "El libro está en la cama, ¿lo viste?",
        "El libro está en la mesa, ¿lo viste?",
        "El libro está en la puerta, ¿lo viste?"
      ],
      "conceptIds": [
        "libro",
        "bano"
      ],
      "rule": "Match the exact Spanish line you heard.",
      "line": 2
    },
    "meaning": {
      "prompt": "Select the English translation you heard.",
      "answer": "Perfect. The car is outside, we can use it to go.",
      "choices": [
        "Perfect. The car is outside, we can use it to go.",
        "Perfect. The car is inside, we can use it to go.",
        "Perfect. The car is outside, we can't use it to go.",
        "Perfect. The car is outside, we will use it to go."
      ],
      "conceptIds": [
        "carro"
      ],
      "rule": "Match the exact English line you heard.",
      "line": 6
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "tienda",
        "comprar"
      ],
      "rule": "Practice listening by writing down the sentence you hear."
    }
  },
  "11": {
    "setup": "In a coffee shop, Carlos and Ana describe people they see outside.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Mira, esa mujer alta que está cruzando la calle.",
        "en": "Look, that tall woman crossing the street."
      },
      {
        "speaker": "b",
        "es": "Sí, parece que está un poco preocupada.",
        "en": "Yes, she seems a little worried."
      },
      {
        "speaker": "a",
        "es": "Y el hombre que la acompaña es bastante fuerte.",
        "en": "And the man accompanying her is quite strong."
      },
      {
        "speaker": "b",
        "es": "Ese hombre es más bajo que ella, pero se ve ocupado.",
        "en": "That man is shorter than her, but he looks busy."
      },
      {
        "speaker": "a",
        "es": "Tal vez están buscando una dirección.",
        "en": "Maybe they're looking for an address."
      },
      {
        "speaker": "b",
        "es": "Puede ser, aunque él no parece preocupado.",
        "en": "Could be, although he doesn't seem worried."
      },
      {
        "speaker": "a",
        "es": "Ah, y es un buen día para caminar, ¿no crees?",
        "en": "Ah, and it's a good day to walk, don't you think?"
      },
      {
        "speaker": "b",
        "es": "Sí, el clima está perfecto para dar un paseo.",
        "en": "Yes, the weather is perfect for a walk."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana doing in this scene?",
      "answer": "They are describing people they see outside a coffee shop.",
      "choices": [
        "They are planning a trip.",
        "They are describing people they see outside a coffee shop.",
        "They are talking about their work projects.",
        "They are arguing about the weather."
      ],
      "conceptIds": [
        "alto",
        "bajo",
        "fuerte",
        "ocupado",
        "preocupado",
        "buen"
      ],
      "rule": "Identify the main action or topic of the conversation."
    },
    "detail": {
      "prompt": "What does Ana think about the tall woman?",
      "answer": "She seems a little worried.",
      "choices": [
        "She seems very happy.",
        "She seems a little worried.",
        "She looks very relaxed.",
        "She is very busy."
      ],
      "conceptIds": [
        "alto",
        "preocupado"
      ],
      "rule": "Focus on specific descriptions given by the characters."
    },
    "inference": {
      "prompt": "Why might Carlos think they are looking for an address?",
      "answer": "Because they seem busy and concerned.",
      "choices": [
        "Because they are carrying a map.",
        "Because they seem busy and concerned.",
        "Because they are asking for directions.",
        "Because they are smiling."
      ],
      "conceptIds": [
        "ocupado",
        "preocupado"
      ],
      "rule": "Consider the context of their actions and appearance."
    },
    "ear": {
      "prompt": "What did Carlos say about the woman?",
      "answer": "Mira, esa mujer alta que está cruzando la calle.",
      "choices": [
        "Mira, esa mujer baja que está cruzando la calle.",
        "Mira, esa mujer alta que está cruzando la calle.",
        "Mira, esa mujer fuerte que está cruzando la calle.",
        "Mira, esa mujer ocupada que está cruzando la calle."
      ],
      "conceptIds": [
        "alto"
      ],
      "rule": "Listen for the specific description Carlos uses.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Carlos say about the day?",
      "answer": "Ah, and it's a good day to walk, don't you think?",
      "choices": [
        "It's a bad day for walking.",
        "Ah, and it's a good day to walk, don't you think?",
        "It's too hot for a walk.",
        "It's raining, so let's not walk."
      ],
      "conceptIds": [
        "buen"
      ],
      "rule": "Focus on Carlos's opinion about the day's suitability for walking.",
      "line": 6
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "bajo",
        "ocupado"
      ],
      "rule": "Listen for descriptions of people."
    }
  },
  "12": {
    "setup": "Renato and Marisol are discussing the new apartment they are considering renting.",
    "speakers": {
      "a": {
        "name": "Renato",
        "voice": "coral"
      },
      "b": {
        "name": "Marisol",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El depa nuevo es pequeño, pero la ubicación es buena.",
        "en": "The new apartment is small, but the location is good."
      },
      {
        "speaker": "b",
        "es": "¿Estás seguro de que es un buen lugar?",
        "en": "Are you sure it's a good place?"
      },
      {
        "speaker": "a",
        "es": "Sí, el barrio es seguro y tiene todo cerca.",
        "en": "Yes, the neighborhood is safe and has everything nearby."
      },
      {
        "speaker": "b",
        "es": "Eso es importante. ¿La renta es alta?",
        "en": "That's important. Is the rent high?"
      },
      {
        "speaker": "a",
        "es": "Es un poco alta, pero es posible negociar.",
        "en": "It's a bit high, but it's possible to negotiate."
      },
      {
        "speaker": "b",
        "es": "Perfecto, sería bueno pagar menos. ¿Cuándo podemos firmar?",
        "en": "Perfect, it would be good to pay less. When can we sign?"
      },
      {
        "speaker": "a",
        "es": "Es necesario firmar pronto, antes de que alguien más lo rente.",
        "en": "It's necessary to sign soon, before someone else rents it."
      },
      {
        "speaker": "b",
        "es": "Entonces, ven rápido para verlo de nuevo.",
        "en": "Then, come quickly to see it again."
      }
    ],
    "gist": {
      "prompt": "What are Renato and Marisol discussing?",
      "answer": "They are discussing renting a new apartment.",
      "choices": [
        "They are planning a vacation.",
        "They are discussing renting a new apartment.",
        "They are buying furniture.",
        "They are talking about a car."
      ],
      "conceptIds": [
        "nuevo",
        "importante",
        "posible",
        "necesario",
        "rapido",
        "seguro",
        "diferente",
        "pequeno"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "Why does Renato think the apartment's location is good?",
      "answer": "The neighborhood is safe and has everything nearby.",
      "choices": [
        "It's in the city center.",
        "The neighborhood is safe and has everything nearby.",
        "It's close to the beach.",
        "It's near his work."
      ],
      "conceptIds": [
        "importante",
        "seguro"
      ],
      "rule": "Listen for specific reasons Renato gives for the location being good."
    },
    "inference": {
      "prompt": "Why is it necessary to sign soon?",
      "answer": "Before someone else rents it.",
      "choices": [
        "To get a discount.",
        "Before someone else rents it.",
        "The price will go up.",
        "To secure a parking spot."
      ],
      "conceptIds": [
        "necesario"
      ],
      "rule": "Consider the urgency Renato expresses about signing."
    },
    "ear": {
      "prompt": "What does Marisol ask about the rent?",
      "answer": "Eso es importante. ¿La renta es alta?",
      "choices": [
        "Eso es importante. ¿La renta es alta?",
        "La renta es alta.",
        "La renta es posible.",
        "La renta es segura."
      ],
      "conceptIds": [
        "importante"
      ],
      "rule": "Identify the question Marisol asks about the rent.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does Marisol ask about the rent?",
      "answer": "That's important. Is the rent high?",
      "choices": [
        "That's important. Is the rent high?",
        "Is the rent reasonable?",
        "Is the rent high?",
        "Is the rent negotiable?"
      ],
      "conceptIds": [
        "importante"
      ],
      "rule": "Translate Marisol's question about the rent into English.",
      "line": 3
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "seguro"
      ],
      "rule": "Write the line that mentions the neighborhood's safety."
    }
  },
  "13": {
    "setup": "In a Mexico City café, two friends discuss their recent experiences with the service.",
    "speakers": {
      "a": {
        "name": "Diego",
        "voice": "coral"
      },
      "b": {
        "name": "Mariana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "La última vez que vinimos aquí, el servicio fue malo.",
        "en": "The last time we came here, the service was bad."
      },
      {
        "speaker": "b",
        "es": "Sí, pero hoy todo parece estar correcto.",
        "en": "Yes, but today everything seems to be correct."
      },
      {
        "speaker": "a",
        "es": "Ahorita el café está mucho mejor que la vez pasada.",
        "en": "Right now, the coffee is much better than last time."
      },
      {
        "speaker": "b",
        "es": "Estoy de acuerdo, el vaso también es bonito.",
        "en": "I agree, the glass is also pretty."
      },
      {
        "speaker": "a",
        "es": "Espero que la próxima vez que vengamos, el servicio sea perfecto.",
        "en": "I hope that the next time we come, the service will be perfect."
      },
      {
        "speaker": "b",
        "es": "¿Volvemos juntos la próxima semana?",
        "en": "Shall we come back together next week?"
      },
      {
        "speaker": "a",
        "es": "Claro, sería bueno repetir esta experiencia.",
        "en": "Sure, it would be nice to repeat this experience."
      },
      {
        "speaker": "b",
        "es": "Entonces, la próxima semana venimos juntos.",
        "en": "So, next week we come together."
      }
    ],
    "gist": {
      "prompt": "What are the friends discussing in the café?",
      "answer": "Their recent experiences with the service.",
      "choices": [
        "Their recent experiences with the service.",
        "A new coffee recipe.",
        "The design of the café.",
        "Their plans for tonight."
      ],
      "conceptIds": [
        "malo",
        "correcto",
        "bonito",
        "proximo"
      ],
      "rule": "Identify the overall topic of the conversation."
    },
    "detail": {
      "prompt": "What does Diego hope for the next visit?",
      "answer": "That the service will be perfect.",
      "choices": [
        "That the service will be perfect.",
        "That the coffee will be cheaper.",
        "That the café will offer a new menu.",
        "That they will get a discount."
      ],
      "conceptIds": [
        "proximo",
        "malo",
        "perfecto"
      ],
      "rule": "Pay attention to Diego's hopes for the next visit."
    },
    "inference": {
      "prompt": "Why does Mariana suggest coming back together next week?",
      "answer": "Because they had a good experience this time.",
      "choices": [
        "Because they had a good experience this time.",
        "Because she loves the café's decor.",
        "Because it's a new tradition.",
        "Because they have a discount coupon."
      ],
      "conceptIds": [
        "junto",
        "proximo",
        "bonito"
      ],
      "rule": "Consider Mariana's motivation based on their current experience."
    },
    "ear": {
      "prompt": "Choose the correct sentence Diego said about the service previously.",
      "answer": "La última vez que vinimos aquí, el servicio fue malo.",
      "choices": [
        "La última vez que estuvimos aquí, el servicio fue malo.",
        "La última vez que vinimos aquí, el servicio fue malo.",
        "La última vez que comimos aquí, el servicio fue bueno.",
        "La última vez que vinimos, el servicio fue perfecto."
      ],
      "conceptIds": [
        "ultimo",
        "malo"
      ],
      "rule": "Focus on Diego's statement about the past service experience.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Mariana mean by \"el vaso también es bonito\"?",
      "answer": "I agree, the glass is also pretty.",
      "choices": [
        "I agree, the glass is also pretty.",
        "The table is also clean.",
        "The coffee is also tasty.",
        "The service is also fast."
      ],
      "conceptIds": [
        "bonito"
      ],
      "rule": "Understand what Mariana is complimenting.",
      "line": 3
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "proximo",
        "junto"
      ],
      "rule": "Write a line about their plans for next week."
    }
  },
  "14": {
    "setup": "In a Mexico City clothing store, Juan and Ana discuss the colors of shirts and store hours.",
    "speakers": {
      "a": {
        "name": "Juan",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Quiero la camisa negra, pero no estoy seguro si la tienda está abierta.",
        "en": "I want the black shirt, but I'm not sure if the store is open."
      },
      {
        "speaker": "b",
        "es": "Creo que ahorita está abierta. ¿No prefieres la roja?",
        "en": "I think it's open right now. Don't you prefer the red one?"
      },
      {
        "speaker": "a",
        "es": "La roja es más larga y no me gusta tanto.",
        "en": "The red one is longer and I don't like it as much."
      },
      {
        "speaker": "b",
        "es": "Entiendo. La negra es especial, y combina con todo.",
        "en": "I understand. The black one is special, and it matches everything."
      },
      {
        "speaker": "a",
        "es": "Sí, además, el negro nunca pasa de moda.",
        "en": "Yes, besides, black never goes out of style."
      },
      {
        "speaker": "b",
        "es": "Es cierto. ¿Sabes si cierran a las ocho?",
        "en": "That's true. Do you know if they close at eight?"
      },
      {
        "speaker": "a",
        "es": "Sí, a las ocho está cerrada, pero tenemos tiempo.",
        "en": "Yes, at eight it's closed, but we have time."
      },
      {
        "speaker": "b",
        "es": "Perfecto. Entonces, vamos a buscar la camisa negra.",
        "en": "Perfect. Then, let's go find the black shirt."
      }
    ],
    "gist": {
      "prompt": "What are Juan and Ana discussing?",
      "answer": "The color of shirts and store hours.",
      "choices": [
        "The color of shirts and store hours.",
        "The price of shirts and store locations.",
        "The material of shirts and their quality.",
        "The design of shirts and popular brands."
      ],
      "conceptIds": [
        "negro",
        "rojo",
        "abierto",
        "cerrado"
      ],
      "rule": "Identify the main topics discussed."
    },
    "detail": {
      "prompt": "Why doesn't Juan like the red shirt?",
      "answer": "Because it's longer and he doesn't like it as much.",
      "choices": [
        "Because it's longer and he doesn't like it as much.",
        "Because it's more expensive and not on sale.",
        "Because it's not available in his size.",
        "Because it's out of style and too bright."
      ],
      "conceptIds": [
        "rojo",
        "largo"
      ],
      "rule": "Find the specific reason Juan gives."
    },
    "inference": {
      "prompt": "What can be inferred about Ana's opinion on the black shirt?",
      "answer": "She thinks it's versatile and special.",
      "choices": [
        "She thinks it's versatile and special.",
        "She thinks it's too plain and boring.",
        "She thinks it's too expensive.",
        "She thinks it's not suitable for the season."
      ],
      "conceptIds": [
        "negro",
        "especial"
      ],
      "rule": "Consider Ana's comments about the black shirt."
    },
    "ear": {
      "prompt": "What does Ana believe about the store's current status?",
      "answer": "Creo que ahorita está abierta. ¿No prefieres la roja?",
      "choices": [
        "Creo que ahorita está abierta. ¿No prefieres la roja?",
        "Creo que ahorita está cerrada.",
        "Creo que está abierta mañana.",
        "Creo que siempre está cerrada."
      ],
      "conceptIds": [
        "abierto"
      ],
      "rule": "Focus on Ana's belief about the store.",
      "line": 1
    },
    "meaning": {
      "prompt": "Translate: \"Es cierto. ¿Sabes si cierran a las ocho?\"",
      "answer": "That's true. Do you know if they close at eight?",
      "choices": [
        "That's true. Do you know if they close at eight?",
        "That's true. Do they open at eight?",
        "That's right. Do you know if they open at nine?",
        "Indeed. Do you know when they open?"
      ],
      "conceptIds": [
        "cerrado"
      ],
      "rule": "Translate Ana's question about store hours.",
      "line": 5
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "negro"
      ],
      "rule": "Listen to how Juan talks about fashion."
    }
  },
  "15": {
    "setup": "In a Mexico City coffee shop, two friends discuss their weekend experiences.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Cómo estuvo tu fin de semana, Ana?",
        "en": "How was your weekend, Ana?"
      },
      {
        "speaker": "b",
        "es": "Fue fantástico, Carlos. Fui a un concierto increíble.",
        "en": "It was fantastic, Carlos. I went to an amazing concert."
      },
      {
        "speaker": "a",
        "es": "Eso suena maravilloso. ¿La banda era buena?",
        "en": "That sounds wonderful. Was the band good?"
      },
      {
        "speaker": "b",
        "es": "Sí, fueron excelentes. La música fue muy divertida.",
        "en": "Yes, they were excellent. The music was a lot of fun."
      },
      {
        "speaker": "a",
        "es": "¡Qué bien! Yo fui al cine, pero la película fue horrible.",
        "en": "That's great! I went to the movies, but the film was horrible."
      },
      {
        "speaker": "b",
        "es": "Vaya, qué terrible. Espero que al menos el cine fuera agradable.",
        "en": "Wow, how terrible. I hope at least the cinema was pleasant."
      },
      {
        "speaker": "a",
        "es": "Sí, el lugar era precioso, pero la película no lo salvó.",
        "en": "Yes, the place was lovely, but the movie didn't save it."
      },
      {
        "speaker": "b",
        "es": "Bueno, al menos la compañía era amable, ¿verdad?",
        "en": "Well, at least the company was kind, right?"
      },
      {
        "speaker": "a",
        "es": "Sí, definitivamente, fui con un amigo muy gracioso.",
        "en": "Yes, definitely, I went with a very funny friend."
      }
    ],
    "gist": {
      "prompt": "What did Ana do over the weekend?",
      "answer": "She went to an amazing concert.",
      "choices": [
        "She went to an amazing concert.",
        "She watched a horrible movie.",
        "She visited a lovely place.",
        "She had a terrible day."
      ],
      "conceptIds": [
        "fantastico",
        "maravilloso",
        "excelente"
      ],
      "rule": "Look for hints about weekend activities."
    },
    "detail": {
      "prompt": "What did Carlos think about the movie he watched?",
      "answer": "The film was horrible.",
      "choices": [
        "The film was horrible.",
        "The film was lovely.",
        "The film was wonderful.",
        "The film was excellent."
      ],
      "conceptIds": [
        "horrible",
        "precioso",
        "maravilloso",
        "excelente"
      ],
      "rule": "Focus on Carlos's opinion about the movie."
    },
    "inference": {
      "prompt": "How does Carlos describe his friend's company at the cinema?",
      "answer": "Very funny.",
      "choices": [
        "Very funny.",
        "Very silly.",
        "Very kind.",
        "Very smart."
      ],
      "conceptIds": [
        "gracioso",
        "tonto",
        "amable",
        "inteligente"
      ],
      "rule": "Consider Carlos's adjectives for his friend."
    },
    "ear": {
      "prompt": "Select the sentence you heard.",
      "answer": "Sí, definitivamente, fui con un amigo muy gracioso.",
      "choices": [
        "Sí, definitivamente, fui con un amigo muy gracioso.",
        "Sí, definitivamente, fui con un amigo muy amable.",
        "Sí, definitivamente, fui con un amigo muy tonto.",
        "Sí, definitivamente, fui con un amigo muy inteligente."
      ],
      "conceptIds": [
        "gracioso",
        "amable",
        "tonto",
        "inteligente"
      ],
      "rule": "Listen for the adjectives describing the friend.",
      "line": 8
    },
    "meaning": {
      "prompt": "What does Carlos say about his friend's company at the cinema?",
      "answer": "Yes, definitely, I went with a very funny friend.",
      "choices": [
        "Yes, definitely, I went with a very funny friend.",
        "I went with a very kind friend.",
        "I went with a very silly friend.",
        "I went with a very smart friend."
      ],
      "conceptIds": [
        "gracioso",
        "amable",
        "tonto",
        "inteligente"
      ],
      "rule": "Focus on Carlos's description of his friend.",
      "line": 8
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "fantastico",
        "maravilloso"
      ],
      "rule": "Practice describing experiences with adjectives."
    }
  },
  "16": {
    "setup": "In a bookstore in Mexico City, two friends discuss the authenticity of a rare book.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "María",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Mira, este libro parece muy antiguo. ¿Será verdadero?",
        "en": "Look, this book looks very old. Could it be real?"
      },
      {
        "speaker": "b",
        "es": "No estoy segura. A veces los libros antiguos son falsos.",
        "en": "I'm not sure. Sometimes old books are fake."
      },
      {
        "speaker": "a",
        "es": "¿Cómo podemos estar seguros de que no es un billete falso?",
        "en": "How can we be sure it's not a fake bill?"
      },
      {
        "speaker": "b",
        "es": "Podemos verificar con un experto. Él sabrá si es oficial.",
        "en": "We can check with an expert. He will know if it's official."
      },
      {
        "speaker": "a",
        "es": "Buena idea. No quiero gastar dinero en algo que no sea verdadero.",
        "en": "Good idea. I don't want to spend money on something that's not real."
      },
      {
        "speaker": "b",
        "es": "Exacto, además, sería un error humano comprar algo sin estar seguros.",
        "en": "Exactly, also, it would be a human error to buy something without being sure."
      },
      {
        "speaker": "a",
        "es": "Entonces, vamos a preguntar ahorita mismo.",
        "en": "Then, let's ask right now."
      },
      {
        "speaker": "b",
        "es": "Sí, es mejor estar seguros y no equivocados.",
        "en": "Yes, it's better to be sure and not mistaken."
      }
    ],
    "gist": {
      "prompt": "What are Luis and María discussing in the bookstore?",
      "answer": "The authenticity of a rare book.",
      "choices": [
        "The authenticity of a rare book.",
        "The price of a new book.",
        "The location of the bookstore.",
        "The opening hours of the bookstore."
      ],
      "conceptIds": [
        "falso",
        "verdadero",
        "oficial"
      ],
      "rule": "Identify the topic from the context."
    },
    "detail": {
      "prompt": "Why do Luis and María want to check if the book is real?",
      "answer": "They don't want to spend money on something that's not real.",
      "choices": [
        "They don't want to spend money on something that's not real.",
        "They want to sell it for a higher price.",
        "They are collectors of rare books.",
        "They are curious about its history."
      ],
      "conceptIds": [
        "falso",
        "verdadero",
        "oficial"
      ],
      "rule": "Look for the reason behind their decision."
    },
    "inference": {
      "prompt": "What does María suggest to confirm the book's authenticity?",
      "answer": "Checking with an expert.",
      "choices": [
        "Checking with an expert.",
        "Reading reviews online.",
        "Comparing it with another book.",
        "Asking the bookstore owner."
      ],
      "conceptIds": [
        "falso",
        "verdadero",
        "oficial"
      ],
      "rule": "Identify the suggested action based on the dialogue."
    },
    "ear": {
      "prompt": "What does Luis suggest doing ahorita?",
      "answer": "Entonces, vamos a preguntar ahorita mismo.",
      "choices": [
        "Entonces, vamos a preguntar ahorita mismo.",
        "Vamos a comprar el libro ahorita.",
        "Preguntemos ahorita sobre el precio.",
        "Ahorita busquemos otro libro."
      ],
      "conceptIds": [
        "falso",
        "verdadero",
        "oficial"
      ],
      "rule": "Pick the line with 'ahorita' from the dialogue.",
      "line": 6
    },
    "meaning": {
      "prompt": "What does Luis mean by \"Buena idea\"?",
      "answer": "Good idea. I don't want to spend money on something that's not real.",
      "choices": [
        "Good idea. I don't want to spend money on something that's not real.",
        "Bad idea.",
        "Let's go.",
        "I'm not sure."
      ],
      "conceptIds": [
        "falso",
        "verdadero",
        "oficial"
      ],
      "rule": "Translate 'Buena idea' into English.",
      "line": 4
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "humano"
      ],
      "rule": "Listen to the line about human error."
    }
  },
  "17": {
    "setup": "In a Mexico City apartment, two friends discuss helping with a family arrival.",
    "speakers": {
      "a": {
        "name": "Javier",
        "voice": "coral"
      },
      "b": {
        "name": "Clara",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Hola, Clara. Mi familia llega pronto.",
        "en": "Hi, Clara. My family arrives soon."
      },
      {
        "speaker": "b",
        "es": "Hola, Javier. ¿Necesitas ayuda con algo?",
        "en": "Hi, Javier. Do you need help with anything?"
      },
      {
        "speaker": "a",
        "es": "Sí, mi hermano está ocupado y no encuentro el teléfono.",
        "en": "Yes, my brother is busy and I can't find the phone."
      },
      {
        "speaker": "b",
        "es": "¿El teléfono? A lo mejor está en la cocina.",
        "en": "The phone? Maybe it's in the kitchen."
      },
      {
        "speaker": "a",
        "es": "Lo busqué ahí, pero no lo vi.",
        "en": "I looked there, but I didn't see it."
      },
      {
        "speaker": "b",
        "es": "Bueno, te ayudo a buscarlo. ¿Dónde más lo usaste?",
        "en": "Okay, I'll help you look for it. Where else did you use it?"
      },
      {
        "speaker": "a",
        "es": "Creo que lo dejé en el carro.",
        "en": "I think I left it in the car."
      },
      {
        "speaker": "b",
        "es": "Vamos a buscarlo. Es importante encontrarlo antes de que llegue tu familia.",
        "en": "Let's go look for it. It's important to find it before your family arrives."
      },
      {
        "speaker": "a",
        "es": "Gracias, Clara. La comida está adentro, si tienes hambre después.",
        "en": "Thanks, Clara. The food is inside if you're hungry afterward."
      },
      {
        "speaker": "b",
        "es": "Perfecto, primero el teléfono. Ahorita vamos al carro.",
        "en": "Perfect, first the phone. Let's go to the car now."
      }
    ],
    "gist": {
      "prompt": "What is Javier mainly concerned about?",
      "answer": "Finding the phone before his family arrives.",
      "choices": [
        "Finding the phone before his family arrives.",
        "Preparing food for his family.",
        "Cleaning the apartment.",
        "Greeting his family at the door."
      ],
      "conceptIds": [
        "familia",
        "telefono",
        "encontrar",
        "pronto"
      ],
      "rule": "Focus on the main concern expressed by Javier."
    },
    "detail": {
      "prompt": "Where does Clara suggest looking for the phone first?",
      "answer": "In the kitchen.",
      "choices": [
        "In the kitchen.",
        "In the car.",
        "In the living room.",
        "On the balcony."
      ],
      "conceptIds": [
        "telefono",
        "encontrar",
        "adentro"
      ],
      "rule": "Listen for Clara's suggestion about the phone's location."
    },
    "inference": {
      "prompt": "Why does Clara think it's important to find the phone soon?",
      "answer": "Because Javier's family is arriving soon.",
      "choices": [
        "Because Javier's family is arriving soon.",
        "Because the phone might be lost.",
        "Because she needs to make a call.",
        "Because it's an expensive phone."
      ],
      "conceptIds": [
        "importante",
        "pronto",
        "familia"
      ],
      "rule": "Consider the urgency related to the family arrival."
    },
    "ear": {
      "prompt": "¿El teléfono? A lo mejor está en la cocina.",
      "answer": "¿El teléfono? A lo mejor está en la cocina.",
      "choices": [
        "¿El teléfono? A lo mejor está en la cocina.",
        "El teléfono está en la sala.",
        "Lo busqué en la cocina.",
        "Ahorita vamos al carro."
      ],
      "conceptIds": [
        "telefono",
        "encontrar"
      ],
      "rule": "Identify the sentence where Clara suggests a possible location for the phone.",
      "line": 3
    },
    "meaning": {
      "prompt": "¿El teléfono? A lo mejor está en la cocina.",
      "answer": "The phone? Maybe it's in the kitchen.",
      "choices": [
        "The phone? Maybe it's in the kitchen.",
        "The phone is probably in the car.",
        "I haven't seen the phone.",
        "Let's look for it in the living room."
      ],
      "conceptIds": [
        "telefono",
        "encontrar"
      ],
      "rule": "Match Clara's suggestion about the phone to its English equivalent.",
      "line": 3
    },
    "dictation": {
      "line": 8,
      "conceptIds": [
        "comida",
        "adentro",
        "gracias"
      ],
      "rule": "Write the Spanish sentence where Javier offers food."
    }
  },
  "18": {
    "setup": "In a Mexico City apartment, two friends discuss rent payment and deadlines.",
    "speakers": {
      "a": {
        "name": "Miguel",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Hoy pagué una parte de la renta del departamento.",
        "en": "Today I paid part of the apartment rent."
      },
      {
        "speaker": "b",
        "es": "¿Y el comprobante es para el dueño?",
        "en": "And is the proof of payment for the landlord?"
      },
      {
        "speaker": "a",
        "es": "Sí, le mando una copia y guardo otra para mis registros.",
        "en": "Yes, I’ll send him a copy and keep another for my records."
      },
      {
        "speaker": "b",
        "es": "Entiendo, y el resto es para el fin de semana, ¿verdad?",
        "en": "I see, and the rest is due by the weekend, right?"
      },
      {
        "speaker": "a",
        "es": "Así es, el pago completo es para el sábado.",
        "en": "That's right, the full payment is due by Saturday."
      },
      {
        "speaker": "b",
        "es": "Pasé por el banco para asegurarme de tener suficiente dinero.",
        "en": "I stopped by the bank to make sure I have enough money."
      },
      {
        "speaker": "a",
        "es": "Gracias por pasar al banco. Este sobre es para el dueño.",
        "en": "Thanks for stopping by the bank. This envelope is for the landlord."
      },
      {
        "speaker": "b",
        "es": "Perfecto, entonces todo está listo para el sábado.",
        "en": "Perfect, then everything is set for Saturday."
      }
    ],
    "gist": {
      "prompt": "What are Miguel and Ana discussing?",
      "answer": "Rent payment and deadlines for the apartment.",
      "choices": [
        "Rent payment and deadlines for the apartment.",
        "A vacation plan for the weekend.",
        "A party they are organizing.",
        "Banking procedures and receipts."
      ],
      "conceptIds": [
        "por-vs-para"
      ],
      "rule": "Identify the main topic of their conversation."
    },
    "detail": {
      "prompt": "When is the full payment due according to Miguel?",
      "answer": "By Saturday.",
      "choices": [
        "By Friday.",
        "By Saturday.",
        "By Sunday.",
        "By the end of the month."
      ],
      "conceptIds": [
        "para"
      ],
      "rule": "Listen for the deadline mentioned."
    },
    "inference": {
      "prompt": "Why did Ana stop by the bank?",
      "answer": "To ensure she has enough money for the payment.",
      "choices": [
        "To deposit a check.",
        "To ensure she has enough money for the payment.",
        "To withdraw cash for a trip.",
        "To meet a friend."
      ],
      "conceptIds": [
        "por",
        "para"
      ],
      "rule": "Think about the purpose of her visit to the bank."
    },
    "ear": {
      "prompt": "What does Ana say about the bank?",
      "answer": "Pasé por el banco para asegurarme de tener suficiente dinero.",
      "choices": [
        "Pasé por el banco para asegurarme de tener suficiente dinero.",
        "El comprobante es para el dueño.",
        "Hoy pagué una parte de la renta del departamento.",
        "Este sobre es para el dueño."
      ],
      "conceptIds": [
        "por",
        "para"
      ],
      "rule": "Listen for the line about stopping by the bank.",
      "line": 5
    },
    "meaning": {
      "prompt": "What does Miguel say about the proof of payment?",
      "answer": "Yes, I’ll send him a copy and keep another for my records.",
      "choices": [
        "Yes, I’ll send him a copy and keep another for my records.",
        "No, it's only for the landlord.",
        "I lost the proof of payment.",
        "It's not necessary."
      ],
      "conceptIds": [
        "para"
      ],
      "rule": "Understand what Miguel will do with the proof of payment.",
      "line": 2
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "para"
      ],
      "rule": "This line includes a deadline for a payment."
    }
  },
  "19": {
    "setup": "In a Mexico City cafe, two friends discuss their recent experiences with work and sleep habits.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Lucía",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Apenas dormí anoche, el proyecto me tuvo despierto.",
        "en": "I barely slept last night, the project kept me awake."
      },
      {
        "speaker": "b",
        "es": "¿Terminaste el proyecto ayer?",
        "en": "Did you finish the project yesterday?"
      },
      {
        "speaker": "a",
        "es": "Sí, lo terminé pero llegué a casa a las once.",
        "en": "Yes, I finished it but I got home at eleven."
      },
      {
        "speaker": "b",
        "es": "Antes dormías tarde, ¿no?",
        "en": "You used to go to bed late, right?"
      },
      {
        "speaker": "a",
        "es": "Sí, pero ahora trato de dormir temprano.",
        "en": "Yes, but now I try to sleep early."
      },
      {
        "speaker": "b",
        "es": "¿Sabías que también trabajábamos juntos en ese entonces?",
        "en": "Did you know we used to work together back then?"
      },
      {
        "speaker": "a",
        "es": "Claro, lo supe por Ana el otro día.",
        "en": "Of course, I found out through Ana the other day."
      },
      {
        "speaker": "b",
        "es": "Cuando vivía aquí, también tenía problemas para dormir.",
        "en": "When I lived here, I also had trouble sleeping."
      },
      {
        "speaker": "a",
        "es": "Es que la ciudad nunca duerme, ¿verdad?",
        "en": "It's that the city never sleeps, right?"
      }
    ],
    "gist": {
      "prompt": "Why did Carlos barely sleep last night?",
      "answer": "The project kept him awake.",
      "choices": [
        "He went to a party.",
        "He was watching a movie.",
        "The project kept him awake.",
        "He forgot to set his alarm."
      ],
      "conceptIds": [
        "apenas"
      ],
      "rule": "Find the reason for Carlos's lack of sleep."
    },
    "detail": {
      "prompt": "How did Carlos find out about working together with Lucía?",
      "answer": "He found out through Ana.",
      "choices": [
        "He read it in a book.",
        "Lucía told him directly.",
        "He found out through Ana.",
        "He heard it on the news."
      ],
      "conceptIds": [
        "supe"
      ],
      "rule": "Look for how Carlos learned about their past work."
    },
    "inference": {
      "prompt": "What does Carlos's sleeping pattern suggest about his current lifestyle?",
      "answer": "He's trying to adopt a healthier routine.",
      "choices": [
        "He's trying to adopt a healthier routine.",
        "He prefers partying at night.",
        "He works multiple jobs.",
        "He has insomnia."
      ],
      "conceptIds": [
        "imperfect"
      ],
      "rule": "Consider Carlos's efforts to change his sleeping habits."
    },
    "ear": {
      "prompt": "¿Sabías que también trabajábamos juntos en ese entonces?",
      "answer": "¿Sabías que también trabajábamos juntos en ese entonces?",
      "choices": [
        "¿Sabías que también trabajábamos juntos en ese entonces?",
        "¿Sabías que trabajábamos en el café?",
        "¿Sabías que vivíamos juntos en ese entonces?",
        "¿Sabías que trabajábamos juntos el año pasado?"
      ],
      "conceptIds": [
        "sabia"
      ],
      "rule": "Match the exact Spanish sentence you hear.",
      "line": 5
    },
    "meaning": {
      "prompt": "What does \"Claro, lo supe por Ana el otro día.\" mean?",
      "answer": "Of course, I found out through Ana the other day.",
      "choices": [
        "Of course, I found out through Ana the other day.",
        "Of course, Ana told me yesterday.",
        "Of course, Ana mentioned it last week.",
        "Of course, I heard it from Ana yesterday."
      ],
      "conceptIds": [
        "supe"
      ],
      "rule": "Match the Spanish sentence to its English translation.",
      "line": 6
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "preterite"
      ],
      "rule": "Listen to the line and write down what you hear."
    }
  },
  "20": {
    "setup": "In a Mexico City café, Diego and Karla discuss their appearances.",
    "speakers": {
      "a": {
        "name": "Diego",
        "voice": "coral"
      },
      "b": {
        "name": "Karla",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Karla, ¿cómo me veo con esta camisa?",
        "en": "Karla, how do I look in this shirt?"
      },
      {
        "speaker": "b",
        "es": "Te ves muy bien, Diego. Ese color te queda.",
        "en": "You look great, Diego. That color suits you."
      },
      {
        "speaker": "a",
        "es": "Gracias. A veces me veo demasiado formal.",
        "en": "Thanks. Sometimes I look too formal."
      },
      {
        "speaker": "b",
        "es": "No aquí, te ves casual pero elegante.",
        "en": "Not here, you look casual but elegant."
      },
      {
        "speaker": "a",
        "es": "¿Y tú, cómo te ves con esa chaqueta?",
        "en": "And you, how do you look in that jacket?"
      },
      {
        "speaker": "b",
        "es": "Creo que me veo más profesional. ¿Tú qué piensas?",
        "en": "I think I look more professional. What do you think?"
      },
      {
        "speaker": "a",
        "es": "Sí, parece que estás lista para una reunión importante.",
        "en": "Yes, it looks like you're ready for an important meeting."
      },
      {
        "speaker": "b",
        "es": "Perfecto, porque tengo una ahorita.",
        "en": "Perfect, because I have one right now."
      }
    ],
    "gist": {
      "prompt": "What are Diego and Karla discussing in the café?",
      "answer": "Their appearances and clothing choices.",
      "choices": [
        "Their appearances and clothing choices.",
        "Their favorite foods.",
        "A recent movie they watched.",
        "Upcoming travel plans."
      ],
      "conceptIds": [
        "verse",
        "como-me-veo"
      ],
      "rule": "Focus on the topic of their conversation."
    },
    "detail": {
      "prompt": "What does Karla say about Diego's shirt?",
      "answer": "That color suits him.",
      "choices": [
        "It looks too formal.",
        "That color suits him.",
        "It doesn't match his pants.",
        "It's too bright."
      ],
      "conceptIds": [
        "verse"
      ],
      "rule": "Look for Karla's specific opinion on Diego's shirt."
    },
    "inference": {
      "prompt": "Why does Karla mention having a meeting right now?",
      "answer": "To explain why she needs to look professional.",
      "choices": [
        "To explain why she needs to look professional.",
        "To change the topic.",
        "To suggest they leave the café.",
        "To inform Diego about her schedule."
      ],
      "conceptIds": [
        "parece-que"
      ],
      "rule": "Consider Karla's reason for discussing her appearance."
    },
    "ear": {
      "prompt": "Listen to the Spanish and choose what you hear.",
      "answer": "Gracias. A veces me veo demasiado formal.",
      "choices": [
        "Gracias. A veces me veo demasiado formal.",
        "Gracias. A veces te ves demasiado formal.",
        "Gracias. A veces me veo demasiado informal.",
        "Gracias. A veces me ves demasiado formal."
      ],
      "conceptIds": [
        "verse"
      ],
      "rule": "Select the exact line you hear.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does \"Te ves muy bien, Diego. Ese color te queda.\" mean?",
      "answer": "You look great, Diego. That color suits you.",
      "choices": [
        "You look great, Diego. That color suits you.",
        "You look tired, Diego. That color doesn't fit.",
        "You look great, Diego. That style suits you.",
        "You look tired, Diego. That shirt fits."
      ],
      "conceptIds": [
        "verse"
      ],
      "rule": "Choose the correct English translation.",
      "line": 1
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "parece-que"
      ],
      "rule": "Practice writing useful lines to reinforce learning."
    }
  },
  "21": {
    "setup": "In a Mexico City restaurant, Mariana calls ahead and then talks with the host about a table.",
    "speakers": {
      "a": {
        "name": "Mariana",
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
        "es": "Hola, quiero reservar una mesa para las ocho. Somos cuatro.",
        "en": "Hi, I want to reserve a table for eight. There are four of us."
      },
      {
        "speaker": "b",
        "es": "Claro. ¿A nombre de quién dejo la reservación?",
        "en": "Of course. Under whose name should I leave the reservation?"
      },
      {
        "speaker": "a",
        "es": "A nombre de Mariana. Quise llamar más temprano, pero se me fue el día.",
        "en": "Under Mariana. I wanted to call earlier, but the day got away from me."
      },
      {
        "speaker": "b",
        "es": "No hay problema. ¿Querían una mesa cerca de la ventana?",
        "en": "No problem. Did you want a table near the window?"
      },
      {
        "speaker": "a",
        "es": "Sí. Quería luz y un lugar tranquilo, más que una mesa grande.",
        "en": "Yes. I wanted light and a quiet spot, more than a big table."
      },
      {
        "speaker": "b",
        "es": "Perfecto. Ya aparté una junto a la ventana. ¿Me confirmas la reservación?",
        "en": "Perfect. I already held one by the window. Can you confirm the reservation for me?"
      },
      {
        "speaker": "a",
        "es": "Sí, la confirmo. No quería llegar sin avisar, por eso llamé.",
        "en": "Yes, I confirm it. I didn’t want to arrive without letting you know, that’s why I called."
      },
      {
        "speaker": "b",
        "es": "Listo. Te esperamos a las ocho. Si no puedes venir, avísanos.",
        "en": "Done. We’ll expect you at eight. If you can’t come, let us know."
      }
    ],
    "gist": {
      "prompt": "What is Mariana doing in this conversation?",
      "answer": "She is reserving a restaurant table for eight.",
      "choices": [
        "She is reserving a restaurant table for eight.",
        "She is canceling a hotel stay.",
        "She is asking about apartment rent.",
        "She is ordering food to go."
      ],
      "conceptIds": [
        "reservar",
        "reservacion"
      ],
      "rule": "Identify the main action of the call."
    },
    "detail": {
      "prompt": "What kind of table did Mariana want?",
      "answer": "A table with light and a quiet spot.",
      "choices": [
        "A table with light and a quiet spot.",
        "The biggest table in the restaurant.",
        "A table outside on the sidewalk.",
        "A private room upstairs."
      ],
      "conceptIds": [
        "queria"
      ],
      "rule": "Listen for what Mariana says she wanted."
    },
    "inference": {
      "prompt": "Why did Mariana call instead of just showing up?",
      "answer": "She didn’t want to arrive without letting them know.",
      "choices": [
        "She didn’t want to arrive without letting them know.",
        "The restaurant was already closed.",
        "She wanted to change the reservation to tomorrow.",
        "Diego asked her to come immediately."
      ],
      "conceptIds": [
        "no-queria",
        "reservar"
      ],
      "rule": "Use Mariana’s last explanation."
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Hola, quiero reservar una mesa para las ocho. Somos cuatro.",
      "choices": [
        "Hola, quiero reservar una mesa para las ocho. Somos cuatro.",
        "Hola, quiero apartar un departamento para el viernes.",
        "Hola, quiero cancelar una mesa para las ocho.",
        "Hola, quiero pedir la cuenta para llevar."
      ],
      "conceptIds": [
        "reservar"
      ],
      "rule": "Choose the Spanish you heard.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does this line mean?",
      "answer": "Under Mariana. I wanted to call earlier, but the day got away from me.",
      "choices": [
        "Under Mariana. I wanted to call earlier, but the day got away from me.",
        "Under Diego. I called yesterday and nobody answered.",
        "Under Mariana. I already confirmed the reservation this morning.",
        "Under Luis. I wanted a table for two people."
      ],
      "conceptIds": [
        "quise",
        "reservacion"
      ],
      "rule": "Choose the English of the line you heard.",
      "line": 2
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "apartar",
        "reservacion"
      ],
      "rule": "Type the full Spanish line."
    }
  },
  "22": {
    "setup": "In the office, two colleagues are discussing business strategies.",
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
        "es": "¿Ya decidiste qué estrategia vamos a seguir este trimestre?",
        "en": "Have you already decided which strategy we will follow this quarter?"
      },
      {
        "speaker": "b",
        "es": "Todavía no decido, pero estoy pensando en diversificar nuestros servicios.",
        "en": "I still haven't decided, but I'm thinking about diversifying our services."
      },
      {
        "speaker": "a",
        "es": "Me parece buena idea. Intenté hacer un análisis de mercado para eso.",
        "en": "I think it's a good idea. I tried to do a market analysis for that."
      },
      {
        "speaker": "b",
        "es": "¿Y cómo te fue con el análisis?",
        "en": "And how did the analysis go?"
      },
      {
        "speaker": "a",
        "es": "Acabo de terminarlo y creo que vale la pena considerarlo.",
        "en": "I just finished it and I think it's worth considering."
      },
      {
        "speaker": "b",
        "es": "Perfecto, entonces podemos discutirlo en la próxima reunión.",
        "en": "Perfect, then we can discuss it in the next meeting."
      },
      {
        "speaker": "a",
        "es": "Sí, y también deberíamos dejar de gastar tanto en papel.",
        "en": "Yes, and we should also stop spending so much on paper."
      },
      {
        "speaker": "b",
        "es": "Estoy de acuerdo, mejor invertir en tecnología para ser más eficientes.",
        "en": "I agree, better to invest in technology to be more efficient."
      },
      {
        "speaker": "a",
        "es": "Decidimos crecer el equipo para manejar mejor los nuevos proyectos.",
        "en": "We decided to grow the team to better handle the new projects."
      }
    ],
    "gist": {
      "prompt": "What are Mariana and Luis mainly discussing?",
      "answer": "Business strategies for the quarter.",
      "choices": [
        "Business strategies for the quarter.",
        "Personal goals for the year.",
        "Company's financial issues.",
        "Upcoming team events."
      ],
      "conceptIds": [
        "decidir",
        "pensar-en",
        "intentar",
        "acabar-de",
        "vale-la-pena"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "What did Mariana just finish doing?",
      "answer": "She just finished a market analysis.",
      "choices": [
        "She just finished a market analysis.",
        "She just completed a financial report.",
        "She just ended a meeting.",
        "She just read a business article."
      ],
      "conceptIds": [
        "acabar-de",
        "vale-la-pena"
      ],
      "rule": "Look for what Mariana completed recently."
    },
    "inference": {
      "prompt": "Why does Luis agree to stop spending on paper?",
      "answer": "To invest in technology for efficiency.",
      "choices": [
        "To invest in technology for efficiency.",
        "To save money for team outings.",
        "To reduce environmental impact.",
        "To follow company policy."
      ],
      "conceptIds": [
        "dejar-de"
      ],
      "rule": "Consider Luis's reasoning for agreeing with Mariana."
    },
    "ear": {
      "prompt": "What does Luis say about diversifying services?",
      "answer": "Todavía no decido, pero estoy pensando en diversificar nuestros servicios.",
      "choices": [
        "Todavía no decido, pero estoy pensando en diversificar nuestros servicios.",
        "Todavía no decido, pero quiero invertir en tecnología.",
        "Todavía no decido, pero estoy planeando reducir gastos.",
        "Todavía no decido, pero quiero aumentar el equipo."
      ],
      "conceptIds": [
        "decidir",
        "pensar-en"
      ],
      "rule": "Focus on Luis's thoughts about diversifying.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Luis suggest discussing in the next meeting?",
      "answer": "Perfect, then we can discuss it in the next meeting.",
      "choices": [
        "Perfect, then we can discuss it in the next meeting.",
        "Planning the next team outing.",
        "Reviewing the company's finances.",
        "Introducing new team members."
      ],
      "conceptIds": [
        "acabar-de",
        "vale-la-pena"
      ],
      "rule": "Understand what Luis wants to address next meeting.",
      "line": 5
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "dejar-de"
      ],
      "rule": "Write the sentence about reducing paper use."
    }
  },
  "23": {
    "setup": "In a cafe, two friends discuss inviting someone out.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "Clara",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Oye, Clara, acabo de enterarme de que Marta está soltera.",
        "en": "Hey, Clara, I just found out that Marta is single."
      },
      {
        "speaker": "b",
        "es": "¿Cómo te enteraste?",
        "en": "How did you find out?"
      },
      {
        "speaker": "a",
        "es": "Me lo dijo Ana ayer en la fiesta.",
        "en": "Ana told me yesterday at the party."
      },
      {
        "speaker": "b",
        "es": "¿Y qué piensas hacer?",
        "en": "And what do you plan to do?"
      },
      {
        "speaker": "a",
        "es": "Quiero invitarla a salir este fin de semana.",
        "en": "I want to ask her out this weekend."
      },
      {
        "speaker": "b",
        "es": "Eso suena bien. ¿Ya le escribiste o la llamaste?",
        "en": "That sounds good. Did you write to her or call her yet?"
      },
      {
        "speaker": "a",
        "es": "No la he llamado todavía. Estoy un poco nervioso.",
        "en": "I haven't called her yet. I'm a bit nervous."
      },
      {
        "speaker": "b",
        "es": "No te preocupes, Luis. Le caes muy bien.",
        "en": "Don't worry, Luis. She really likes you."
      },
      {
        "speaker": "a",
        "es": "Gracias, Clara. Me animas mucho.",
        "en": "Thanks, Clara. You really encourage me."
      }
    ],
    "gist": {
      "prompt": "What are Luis and Clara talking about?",
      "answer": "Luis wants to ask Marta out on a date.",
      "choices": [
        "Luis wants to ask Marta out on a date.",
        "Luis broke up with Marta.",
        "Clara is planning a party for Luis.",
        "Marta is moving to another city."
      ],
      "conceptIds": [
        "enterarse-de",
        "caer-bien"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "How did Luis find out Marta is single?",
      "answer": "Ana told him yesterday at the party.",
      "choices": [
        "Ana told him yesterday at the party.",
        "He read it online.",
        "Marta told him directly.",
        "He overheard a conversation."
      ],
      "conceptIds": [
        "enterarse-de"
      ],
      "rule": "Focus on the information source mentioned."
    },
    "inference": {
      "prompt": "Why is Luis nervous about calling Marta?",
      "answer": "He's nervous because he likes her and wants to make a good impression.",
      "choices": [
        "He's nervous because he likes her and wants to make a good impression.",
        "He's worried about what Clara might think.",
        "He's unsure if he has her number.",
        "He's afraid of being rejected."
      ],
      "conceptIds": [
        "caer-bien"
      ],
      "rule": "Consider Luis's feelings towards Marta."
    },
    "ear": {
      "prompt": "Select the Spanish for: 'How did you find out?'",
      "answer": "¿Cómo te enteraste?",
      "choices": [
        "¿Cómo te enteraste?",
        "¿Cómo lo supiste?",
        "¿Quién te lo contó?",
        "¿Cómo lo descubriste?"
      ],
      "conceptIds": [
        "enterarse-de"
      ],
      "rule": "Listen for the phrase asking about finding out information.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does 'Quiero invitarla a salir este fin de semana.' mean?",
      "answer": "I want to ask her out this weekend.",
      "choices": [
        "I want to ask her out this weekend.",
        "I want to meet her this weekend.",
        "I will call her this weekend.",
        "I want to see her next weekend."
      ],
      "conceptIds": [
        "object-pronouns"
      ],
      "rule": "Translate the intention to invite someone out.",
      "line": 4
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "enterarse-de",
        "double-object-pronouns"
      ],
      "rule": "Practice understanding sentences with double object pronouns."
    }
  },
  "24": {
    "setup": "In a Mexico City cafe, Sofia and Luis discuss their emotions about an upcoming event.",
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
        "es": "Me pongo nerviosa antes de la presentación.",
        "en": "I get nervous before the presentation."
      },
      {
        "speaker": "b",
        "es": "No te preocupes, espero que todo salga bien.",
        "en": "Don't worry, I hope everything goes well."
      },
      {
        "speaker": "a",
        "es": "Gracias, Luis. Me da gusto que estés aquí para apoyarme.",
        "en": "Thank you, Luis. I'm glad you're here to support me."
      },
      {
        "speaker": "b",
        "es": "¡Claro! No te enojes si cometo algún error durante mi parte.",
        "en": "Of course! Don't get mad if I make a mistake during my part."
      },
      {
        "speaker": "a",
        "es": "No te preocupes, todos cometemos errores.",
        "en": "Don't worry, we all make mistakes."
      },
      {
        "speaker": "b",
        "es": "Bueno, me puse nervioso pensando en eso.",
        "en": "Well, I got nervous thinking about it."
      },
      {
        "speaker": "a",
        "es": "Es normal, pero espero que te diviertas presentando.",
        "en": "It's normal, but I hope you have a good time presenting."
      },
      {
        "speaker": "b",
        "es": "Gracias, Sofía. Me alegra que hayamos practicado juntos.",
        "en": "Thank you, Sofía. I'm glad we practiced together."
      }
    ],
    "gist": {
      "prompt": "What are Sofía and Luis discussing at the cafe?",
      "answer": "Their emotions about an upcoming presentation.",
      "choices": [
        "Their emotions about an upcoming presentation.",
        "A recent vacation they took.",
        "A movie they watched together.",
        "The weather in Mexico City."
      ],
      "conceptIds": [
        "ponerse",
        "esperar-que",
        "me-da-gusto-que"
      ],
      "rule": "Focus on the main topic they are discussing."
    },
    "detail": {
      "prompt": "Why is Sofía glad Luis is there?",
      "answer": "To support her during the presentation.",
      "choices": [
        "To support her during the presentation.",
        "To go out for dinner later.",
        "To help her with homework.",
        "To give her a gift."
      ],
      "conceptIds": [
        "me-da-gusto-que"
      ],
      "rule": "Look for reasons Sofía mentions for being glad."
    },
    "inference": {
      "prompt": "What emotion does Luis express about making a mistake?",
      "answer": "He gets nervous thinking about it.",
      "choices": [
        "He gets nervous thinking about it.",
        "He feels excited about it.",
        "He is indifferent to it.",
        "He is happy about it."
      ],
      "conceptIds": [
        "ponerse"
      ],
      "rule": "Consider how Luis feels about the possibility of making a mistake."
    },
    "ear": {
      "prompt": "What does Sofía say after Luis expresses his nerves?",
      "answer": "Es normal, pero espero que te diviertas presentando.",
      "choices": [
        "Es normal, pero espero que te diviertas presentando.",
        "No te preocupes, espero que todo salga bien.",
        "Me pongo nerviosa antes de la presentación.",
        "Gracias, Luis. Me da gusto que estés aquí para apoyarme."
      ],
      "conceptIds": [
        "esperar-que"
      ],
      "rule": "Listen for Sofía's response to Luis's feelings.",
      "line": 6
    },
    "meaning": {
      "prompt": "What does Luis say after Sofía thanks him?",
      "answer": "Of course! Don't get mad if I make a mistake during my part.",
      "choices": [
        "Of course! Don't get mad if I make a mistake during my part.",
        "I'm glad we practiced together.",
        "I get nervous before the presentation.",
        "It's normal, but I hope you have a good time presenting."
      ],
      "conceptIds": [
        "enojarse"
      ],
      "rule": "Identify Luis's response to Sofía's gratitude.",
      "line": 3
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "ponerse"
      ],
      "rule": "Transcribe a line where a character expresses their feelings."
    }
  },
  "25": {
    "setup": "In a Mexico City café, friends Ana and Luis discuss a recent event.",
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
        "es": "Te ves bien hoy, Luis.",
        "en": "You look good today, Luis."
      },
      {
        "speaker": "b",
        "es": "Gracias, Ana. Ayer apenas dormí porque estaba preocupado.",
        "en": "Thanks, Ana. I barely slept yesterday because I was worried."
      },
      {
        "speaker": "a",
        "es": "¿Por qué estabas preocupado?",
        "en": "Why were you worried?"
      },
      {
        "speaker": "b",
        "es": "Supe que ibas a pasar por mi departamento y no estaba listo.",
        "en": "I found out you were going to come by my apartment and it wasn't ready."
      },
      {
        "speaker": "a",
        "es": "No te preocupes, sabía que podrías estar ocupado.",
        "en": "Don't worry, I knew you might be busy."
      },
      {
        "speaker": "b",
        "es": "Quise dejar todo en orden, pero no pude.",
        "en": "I tried to get everything in order, but I couldn't."
      },
      {
        "speaker": "a",
        "es": "Está bien, decidí visitarte otra vez el fin de semana.",
        "en": "It's okay, I decided to visit you again this weekend."
      },
      {
        "speaker": "b",
        "es": "Eso vale la pena. Nos vemos el sábado entonces.",
        "en": "That's worth it. See you on Saturday then."
      }
    ],
    "gist": {
      "prompt": "What was the main topic of Ana and Luis's conversation?",
      "answer": "Luis was worried about Ana visiting his apartment.",
      "choices": [
        "Luis was worried about Ana visiting his apartment.",
        "Ana was concerned about Luis's health.",
        "They discussed a new restaurant opening.",
        "They planned a vacation together."
      ],
      "conceptIds": [
        "sabia",
        "supe"
      ],
      "rule": "Focus on the main topic discussed in the conversation."
    },
    "detail": {
      "prompt": "Why did Luis barely sleep yesterday?",
      "answer": "He was worried because Ana was going to visit his apartment and it wasn't ready.",
      "choices": [
        "He was worried because Ana was going to visit his apartment and it wasn't ready.",
        "He had a lot of work to do.",
        "He was excited about a trip.",
        "He couldn't stop reading a book."
      ],
      "conceptIds": [
        "apenas",
        "supe"
      ],
      "rule": "Look for the specific reason Luis mentioned for barely sleeping."
    },
    "inference": {
      "prompt": "What can be inferred about Ana's reaction to Luis's apartment not being ready?",
      "answer": "Ana was understanding and decided to visit again.",
      "choices": [
        "Ana was understanding and decided to visit again.",
        "Ana was upset and canceled all plans.",
        "Ana didn't care and changed the subject.",
        "Ana insisted on visiting immediately."
      ],
      "conceptIds": [
        "sabia",
        "decidir"
      ],
      "rule": "Consider Ana's response and future plans regarding the visit."
    },
    "ear": {
      "prompt": "Select the sentence you heard.",
      "answer": "Gracias, Ana. Ayer apenas dormí porque estaba preocupado.",
      "choices": [
        "Gracias, Ana. Ayer apenas dormí porque estaba preocupado.",
        "Gracias, Ana. Ayer dormí bien porque estaba relajado.",
        "Gracias, Ana. Hoy apenas dormí porque estaba emocionado.",
        "Gracias, Ana. Mañana apenas dormiré porque estaré ocupado."
      ],
      "conceptIds": [
        "apenas"
      ],
      "rule": "Match the exact sentence you heard.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does 'Eso vale la pena. Nos vemos el sábado entonces.' mean?",
      "answer": "That's worth it. See you on Saturday then.",
      "choices": [
        "That's worth it. See you on Saturday then.",
        "It's a waste of time. Let's meet on Sunday instead.",
        "It was fun. Let's see each other tomorrow.",
        "That's too much trouble. We'll talk next week."
      ],
      "conceptIds": [
        "vale-la-pena"
      ],
      "rule": "Choose the correct English translation of the given Spanish sentence.",
      "line": 7
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "verse"
      ],
      "rule": "Listen and write down the exact Spanish sentence."
    }
  },
  "26": {
    "setup": "In a Mexico City café, two friends discuss a recent trip to Guanajuato.",
    "speakers": {
      "a": {
        "name": "Mariana",
        "voice": "coral"
      },
      "b": {
        "name": "Javier",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Cómo te fue en Guanajuato?",
        "en": "How was your time in Guanajuato?"
      },
      {
        "speaker": "b",
        "es": "La pasé increíble, pero casi pierdo el vuelo.",
        "en": "I had an amazing time, but I almost missed the flight."
      },
      {
        "speaker": "a",
        "es": "¿En serio? Pensé que iba a ser un viaje tranquilo.",
        "en": "Really? I thought it was going to be a calm trip."
      },
      {
        "speaker": "b",
        "es": "Sí, pero al final todo salió bien y conocí a gente muy amable.",
        "en": "Yes, but in the end everything turned out well and I met very nice people."
      },
      {
        "speaker": "a",
        "es": "Qué bueno, a veces los contratiempos hacen el viaje más interesante.",
        "en": "That's good, sometimes setbacks make the trip more interesting."
      },
      {
        "speaker": "b",
        "es": "Exacto, además el hotel salió más barato de lo que esperaba.",
        "en": "Exactly, plus the hotel turned out cheaper than I expected."
      },
      {
        "speaker": "a",
        "es": "Eso es genial. ¿Qué fue lo que más te gustó?",
        "en": "That's great. What did you like the most?"
      },
      {
        "speaker": "b",
        "es": "Sin duda, las callejoneadas. ¡Fue una experiencia única!",
        "en": "Without a doubt, the alleyway tours. It was a unique experience!"
      }
    ],
    "gist": {
      "prompt": "What are Mariana and Javier discussing?",
      "answer": "Javier's recent trip to Guanajuato.",
      "choices": [
        "A future trip to Oaxaca.",
        "Javier's recent trip to Guanajuato.",
        "Their favorite foods in Mexico.",
        "Plans for a weekend getaway."
      ],
      "conceptIds": [
        "pasarla"
      ],
      "rule": "Focus on the main topic of the conversation."
    },
    "detail": {
      "prompt": "What unexpected thing happened to Javier during his trip?",
      "answer": "He almost missed the flight.",
      "choices": [
        "The hotel was more expensive than expected.",
        "He almost missed the flight.",
        "He lost his luggage.",
        "It rained the whole time."
      ],
      "conceptIds": [
        "perder"
      ],
      "rule": "Look for specific details mentioned in their conversation."
    },
    "inference": {
      "prompt": "How did Javier feel about his trip in the end?",
      "answer": "He was pleased because he had a unique experience.",
      "choices": [
        "He wished he hadn't gone.",
        "He was pleased because he had a unique experience.",
        "He was disappointed by the hotel.",
        "He regretted missing the flight."
      ],
      "conceptIds": [
        "salir",
        "mejor-de-lo-que-esperaba"
      ],
      "rule": "Consider Javier's overall impression of the trip."
    },
    "ear": {
      "prompt": "Select the exact line you hear.",
      "answer": "La pasé increíble, pero casi pierdo el vuelo.",
      "choices": [
        "La pasé increíble, pero casi pierdo el vuelo.",
        "La pasé bien, pero casi pierdo el camión.",
        "La pasé increíble, pero perdí el vuelo.",
        "La pasé bien, pero casi pierdo el vuelo."
      ],
      "conceptIds": [
        "pasarla",
        "perder"
      ],
      "rule": "Listen for specific words and their sequence.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Javier say about his experience?",
      "answer": "I had an amazing time, but I almost missed the flight.",
      "choices": [
        "I had an amazing time, but I almost missed the flight.",
        "I had a terrible time, but I caught the flight.",
        "I had a calm time and caught the flight.",
        "I was bored, and I missed the flight."
      ],
      "conceptIds": [
        "pasarla",
        "perder"
      ],
      "rule": "Match Javier's summary to the English meaning.",
      "line": 1
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "al-final",
        "salir",
        "conocer-a"
      ],
      "rule": "Write down a complete line from the dialogue."
    }
  },
  "27": {
    "setup": "Lucía and Javier are at a restaurant in Mexico City discussing their order and handling the bill.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Javier",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Puedes pedirle al mesero que nos traiga la carta?",
        "en": "Can you ask the waiter to bring us the menu?"
      },
      {
        "speaker": "b",
        "es": "Claro, ahorita le digo. ¿Quieres algo de beber?",
        "en": "Sure, I'll tell him right now. Do you want something to drink?"
      },
      {
        "speaker": "a",
        "es": "Sí, tráeme un agua mineral, por favor.",
        "en": "Yes, bring me a mineral water, please."
      },
      {
        "speaker": "b",
        "es": "Perfecto. Oye, ¿quieres la carne con o sin chile?",
        "en": "Perfect. Hey, do you want the meat with or without chili?"
      },
      {
        "speaker": "a",
        "es": "Quiero la carne sin chile, por favor.",
        "en": "I want the meat without chili, please."
      },
      {
        "speaker": "b",
        "es": "Está bien, le pediré que lo quite.",
        "en": "Okay, I'll ask him to take it off."
      },
      {
        "speaker": "a",
        "es": "Gracias. Ah, y pídele la cuenta cuando terminemos.",
        "en": "Thanks. Oh, and ask him for the check when we're done."
      },
      {
        "speaker": "b",
        "es": "De acuerdo, no te preocupes. Yo me encargo.",
        "en": "Alright, don't worry. I'll take care of it."
      }
    ],
    "gist": {
      "prompt": "What are Lucía and Javier discussing at the restaurant?",
      "answer": "Their order and handling the bill.",
      "choices": [
        "Their order and handling the bill.",
        "The restaurant's decoration.",
        "Upcoming plans after the meal.",
        "The weather in Mexico City."
      ],
      "conceptIds": [
        "polite-request",
        "sin-chile"
      ],
      "rule": "Summarize the main focus of the conversation."
    },
    "detail": {
      "prompt": "Which drink does Lucía request?",
      "answer": "A mineral water.",
      "choices": [
        "A mineral water.",
        "A soda.",
        "A glass of wine.",
        "A cocktail."
      ],
      "conceptIds": [
        "polite-request"
      ],
      "rule": "Identify the specific drink Lucía asks for."
    },
    "inference": {
      "prompt": "What is Javier's responsibility during the meal?",
      "answer": "To communicate with the waiter about their requests and handle the check.",
      "choices": [
        "To communicate with the waiter about their requests and handle the check.",
        "To choose the restaurant's background music.",
        "To decide what both should eat.",
        "To find a new restaurant."
      ],
      "conceptIds": [
        "polite-request",
        "pidele-que"
      ],
      "rule": "Consider what tasks Javier takes on in the conversation."
    },
    "ear": {
      "prompt": "Which sentence did you hear?",
      "answer": "Claro, ahorita le digo. ¿Quieres algo de beber?",
      "choices": [
        "Claro, ahorita le digo. ¿Quieres algo de beber?",
        "Claro, ahorita le pido. ¿Quieres algo de cenar?",
        "Claro, ahorita le hablo. ¿Quieres algo de postre?",
        "Claro, ahorita le pregunto. ¿Quieres algo de entrada?"
      ],
      "conceptIds": [
        "polite-request"
      ],
      "rule": "Match the spoken sentence to its text.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Lucía ask Javier to do in line 0?",
      "answer": "Can you ask the waiter to bring us the menu?",
      "choices": [
        "Can you ask the waiter to bring us the menu?",
        "Can you ask the waiter to take our order?",
        "Can you ask the waiter to bring us the check?",
        "Can you ask the waiter to bring us some water?"
      ],
      "conceptIds": [
        "polite-request",
        "pidele-que"
      ],
      "rule": "Translate Lucía's request to English.",
      "line": 0
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "pidele-que"
      ],
      "rule": "Write out the spoken line verbatim."
    }
  },
  "28": {
    "setup": "In a Mexico City apartment, Elena visits her friend Carlos to check on his health.",
    "speakers": {
      "a": {
        "name": "Elena",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Carlos, ¿cómo te sientes hoy?",
        "en": "Carlos, how are you feeling today?"
      },
      {
        "speaker": "b",
        "es": "Me duele la cabeza y tengo un poco de fiebre.",
        "en": "My head hurts and I have a slight fever."
      },
      {
        "speaker": "a",
        "es": "¿Desde cuándo te sientes así?",
        "en": "Since when have you been feeling like this?"
      },
      {
        "speaker": "b",
        "es": "Desde ayer por la tarde. Quiero que me revises.",
        "en": "Since yesterday afternoon. I want you to check me."
      },
      {
        "speaker": "a",
        "es": "Claro, déjame ver. ¿Te duele algo más?",
        "en": "Sure, let me see. Does anything else hurt?"
      },
      {
        "speaker": "b",
        "es": "Me duele la garganta también, pero no es nada grave.",
        "en": "My throat hurts too, but it's nothing serious."
      },
      {
        "speaker": "a",
        "es": "Bueno, parece que es solo un resfriado.",
        "en": "Well, it seems like it's just a cold."
      },
      {
        "speaker": "b",
        "es": "¿Crees que deba ir al doctor?",
        "en": "Do you think I should go to the doctor?"
      },
      {
        "speaker": "a",
        "es": "No creo que sea necesario, pero descansa y toma líquidos.",
        "en": "I don't think it's necessary, but rest and drink fluids."
      },
      {
        "speaker": "b",
        "es": "Gracias, Elena. Haré eso ahorita.",
        "en": "Thanks, Elena. I'll do that now."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Elena and Carlos's conversation?",
      "answer": "Carlos's health symptoms and what he should do.",
      "choices": [
        "Carlos's health symptoms and what he should do.",
        "Plans for the weekend.",
        "A recent trip Elena took.",
        "Carlos's new job opportunity."
      ],
      "conceptIds": [
        "doler",
        "tener-fiebre-tos",
        "nada-grave"
      ],
      "rule": "Identify the primary focus of the conversation."
    },
    "detail": {
      "prompt": "What does Carlos ask Elena to do for him?",
      "answer": "He wants Elena to check him.",
      "choices": [
        "He wants Elena to check him.",
        "He wants Elena to call a doctor.",
        "He wants Elena to make him soup.",
        "He wants Elena to buy him medicine."
      ],
      "conceptIds": [
        "querer-que"
      ],
      "rule": "Look for specific requests Carlos makes."
    },
    "inference": {
      "prompt": "Why does Elena suggest resting and drinking fluids instead of going to the doctor?",
      "answer": "Because she thinks it's just a cold and not serious.",
      "choices": [
        "Because she thinks it's just a cold and not serious.",
        "Because she doesn't know any doctors nearby.",
        "Because Carlos doesn't have insurance.",
        "Because she thinks Carlos is exaggerating."
      ],
      "conceptIds": [
        "nada-grave"
      ],
      "rule": "Consider Elena's assessment of Carlos's symptoms."
    },
    "ear": {
      "prompt": "What does Elena say after Carlos mentions his headache and fever?",
      "answer": "¿Desde cuándo te sientes así?",
      "choices": [
        "¿Desde cuándo te sientes así?",
        "Me duele la cabeza y tengo un poco de fiebre.",
        "Carlos, ¿cómo te sientes hoy?",
        "Claro, déjame ver. ¿Te duele algo más?"
      ],
      "conceptIds": [
        "tener-fiebre-tos"
      ],
      "rule": "Listen for the question about symptom duration.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does Carlos say about his throat?",
      "answer": "My throat hurts too, but it's nothing serious.",
      "choices": [
        "My throat hurts too, but it's nothing serious.",
        "My throat is fine, but I have a fever.",
        "My throat feels better now.",
        "My throat doesn't hurt at all."
      ],
      "conceptIds": [
        "doler",
        "nada-grave"
      ],
      "rule": "Focus on Carlos's description of his throat symptoms.",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "doler",
        "tener-fiebre-tos"
      ],
      "rule": "Practice listening to Carlos's symptom description."
    }
  },
  "29": {
    "setup": "In a Mexico City coffee shop, two friends discuss their workday and technology.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "Mariana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Oye, sigo trabajando desde casa esta semana.",
        "en": "Hey, I'm still working from home this week."
      },
      {
        "speaker": "b",
        "es": "Yo también, pero tardo en contestar porque estoy en llamadas.",
        "en": "Me too, but I take a while to answer because I'm on calls."
      },
      {
        "speaker": "a",
        "es": "Acabo de colgar, pero sigo en la computadora.",
        "en": "I just hung up, but I'm still on the computer."
      },
      {
        "speaker": "b",
        "es": "¿Puedes abrir el archivo que te mandé?",
        "en": "Can you open the file I sent you?"
      },
      {
        "speaker": "a",
        "es": "Claro, déjame buscarlo en mi correo.",
        "en": "Sure, let me look for it in my email."
      },
      {
        "speaker": "b",
        "es": "Tardé en mandar el correo, lo siento.",
        "en": "I took a while to send the email, sorry."
      },
      {
        "speaker": "a",
        "es": "No te preocupes, ya lo encontré.",
        "en": "Don't worry, I found it."
      },
      {
        "speaker": "b",
        "es": "Perfecto, seguimos trabajando juntos entonces.",
        "en": "Perfect, we're still working together then."
      }
    ],
    "gist": {
      "prompt": "What are Luis and Mariana discussing in the coffee shop?",
      "answer": "Their workday and technology.",
      "choices": [
        "Their workday and technology.",
        "A new project proposal.",
        "An upcoming vacation.",
        "A recent movie they watched."
      ],
      "conceptIds": [
        "seguir",
        "tardar-en",
        "acabar-de",
        "contestar",
        "mandar-correo",
        "estar-en-llamadas",
        "object-pronouns",
        "desde-casa"
      ],
      "rule": "Identify the main topic of conversation."
    },
    "detail": {
      "prompt": "Why does Mariana take a while to answer?",
      "answer": "Because she's on calls.",
      "choices": [
        "Because she's on calls.",
        "Because she's busy with a project.",
        "Because she's out of the office.",
        "Because she's having lunch."
      ],
      "conceptIds": [
        "tardar-en",
        "estar-en-llamadas"
      ],
      "rule": "Look for an explanation given by Mariana."
    },
    "inference": {
      "prompt": "Why might Luis still be on the computer after hanging up?",
      "answer": "He might still have work to do on the computer.",
      "choices": [
        "He might still have work to do on the computer.",
        "He is playing games.",
        "He is watching videos.",
        "He forgot to log off."
      ],
      "conceptIds": [
        "seguir",
        "acabar-de"
      ],
      "rule": "Consider why someone might remain on the computer after a call."
    },
    "ear": {
      "prompt": "What does Luis say about his current work situation?",
      "answer": "Oye, sigo trabajando desde casa esta semana.",
      "choices": [
        "Oye, sigo trabajando desde casa esta semana.",
        "Oye, sigo trabajando desde la oficina.",
        "Oye, sigo trabajando en mi proyecto.",
        "Oye, sigo trabajando en el café."
      ],
      "conceptIds": [
        "seguir",
        "desde-casa"
      ],
      "rule": "Listen for what Luis says about where he is working.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Mariana say about her response time?",
      "answer": "Me too, but I take a while to answer because I'm on calls.",
      "choices": [
        "Me too, but I take a while to answer because I'm on calls.",
        "I quickly answer because I'm free.",
        "I can't answer because I'm busy.",
        "I respond immediately."
      ],
      "conceptIds": [
        "tardar-en",
        "contestar",
        "estar-en-llamadas"
      ],
      "rule": "Look for what Mariana says about why she takes a while.",
      "line": 1
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "tardar-en",
        "mandar-correo"
      ],
      "rule": "Transcribe the line where Mariana explains her delay in sending an email."
    }
  },
  "30": {
    "setup": "In a Mexico City office, Carlos and Ana discuss immigration document deadlines.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ana, tengo que renovar mi residencia esta semana.",
        "en": "Ana, I have to renew my residency this week."
      },
      {
        "speaker": "b",
        "es": "¿Tienes todo listo para la cita?",
        "en": "Do you have everything ready for the appointment?"
      },
      {
        "speaker": "a",
        "es": "Todavía no. Debo sacar la cita en línea primero.",
        "en": "Not yet. I must book the appointment online first."
      },
      {
        "speaker": "b",
        "es": "Recuerda que hay que llevar el pasaporte.",
        "en": "Remember, you have to bring your passport."
      },
      {
        "speaker": "a",
        "es": "Sí, y también necesito un comprobante de domicilio.",
        "en": "Yes, and I also need a proof of address."
      },
      {
        "speaker": "b",
        "es": "Sin la cita, no te van a atender.",
        "en": "Without the appointment, they won't see you."
      },
      {
        "speaker": "a",
        "es": "Lo sé. Debo hacerlo ahorita mismo.",
        "en": "I know. I must do it right now."
      },
      {
        "speaker": "b",
        "es": "No olvides que hay que pagar en el banco antes de ir.",
        "en": "Don't forget that you have to pay at the bank before going."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana discussing?",
      "answer": "Carlos's immigration document deadlines and requirements.",
      "choices": [
        "Carlos's new job application.",
        "Carlos's immigration document deadlines and requirements.",
        "Ana's travel plans.",
        "A meeting they have at work."
      ],
      "conceptIds": [
        "cita",
        "tener-que",
        "hay-que",
        "deber",
        "necesitar"
      ],
      "rule": "Identify the main topic they are discussing."
    },
    "detail": {
      "prompt": "What does Carlos need to do online?",
      "answer": "He must book the appointment online first.",
      "choices": [
        "He must book the appointment online first.",
        "He needs to pay online.",
        "He has to submit his documents online.",
        "He should email his documents."
      ],
      "conceptIds": [
        "cita",
        "deber"
      ],
      "rule": "Look for what Carlos mentions he needs to do online."
    },
    "inference": {
      "prompt": "Why must Carlos pay at the bank before going?",
      "answer": "It's a requirement for his appointment.",
      "choices": [
        "It's a requirement for his appointment.",
        "He needs to pay for a new phone.",
        "It's for a parking permit.",
        "He wants to avoid carrying cash."
      ],
      "conceptIds": [
        "cita",
        "hay-que"
      ],
      "rule": "Consider why Carlos has to make a payment related to his appointment."
    },
    "ear": {
      "prompt": "Which line talks about the appointment being necessary?",
      "answer": "Sin la cita, no te van a atender.",
      "choices": [
        "Sin la cita, no te van a atender.",
        "Debo hacerlo ahorita mismo.",
        "Todavía no. Debo sacar la cita en línea primero.",
        "Ana, tengo que renovar mi residencia esta semana."
      ],
      "conceptIds": [
        "cita"
      ],
      "rule": "Identify the line mentioning the necessity of an appointment.",
      "line": 5
    },
    "meaning": {
      "prompt": "What does \"Recuerda que hay que llevar el pasaporte.\" mean in English?",
      "answer": "Remember, you have to bring your passport.",
      "choices": [
        "Remember, you have to bring your passport.",
        "You have to book your passport online.",
        "Don't forget to make a passport copy.",
        "You must pay for your passport."
      ],
      "conceptIds": [
        "hay-que"
      ],
      "rule": "Find the line about bringing the passport and translate it.",
      "line": 3
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "hay-que"
      ],
      "rule": "Choose a line emphasizing a necessary action before the meeting."
    }
  },
  "31": {
    "setup": "In a Mexico City coffee shop, two friends discuss weekend plans.",
    "speakers": {
      "a": {
        "name": "Mariana",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Carlos, ¿quieres ir al parque el sábado?",
        "en": "Carlos, do you want to go to the park on Saturday?"
      },
      {
        "speaker": "b",
        "es": "Me gustaría, pero aunque no tenga clases, tengo que estudiar.",
        "en": "I'd like to, but even if I don't have classes, I have to study."
      },
      {
        "speaker": "a",
        "es": "Podemos llevar los libros y estudiar allá, por si necesitas un cambio de ambiente.",
        "en": "We can take the books and study there, in case you need a change of scenery."
      },
      {
        "speaker": "b",
        "es": "Eso suena bien, pero te aviso que aunque lleve los libros, a veces me distraigo.",
        "en": "That sounds good, but I'll warn you that even if I bring the books, sometimes I get distracted."
      },
      {
        "speaker": "a",
        "es": "No te preocupes, te ayudaré a concentrarte para que aproveches al máximo.",
        "en": "Don't worry, I'll help you concentrate so that you make the most of it."
      },
      {
        "speaker": "b",
        "es": "Gracias, Mariana. Lo intentaré. De todos modos, llevaré un poco de efectivo por si queremos comprar algo ahí.",
        "en": "Thanks, Mariana. I'll try. Anyway, I'll bring some cash in case we want to buy something there."
      },
      {
        "speaker": "a",
        "es": "Perfecto, entonces nos vemos el sábado. Va a ser divertido, aunque terminemos estudiando.",
        "en": "Perfect, then see you on Saturday. It's going to be fun, even if we end up studying."
      },
      {
        "speaker": "b",
        "es": "Sí, y aunque sea un día productivo, vale la pena pasar tiempo juntos.",
        "en": "Yes, and even if it's a productive day, it's worth spending time together."
      }
    ],
    "gist": {
      "prompt": "What are Mariana and Carlos planning to do?",
      "answer": "They are planning to go to the park and study together.",
      "choices": [
        "They are planning to go to the park and study together.",
        "They are planning to go shopping and eat out.",
        "They are planning to go to a movie theater.",
        "They are planning to attend a music concert."
      ],
      "conceptIds": [
        "aunque",
        "por-si",
        "para-que"
      ],
      "rule": "Look for their main activity plan."
    },
    "detail": {
      "prompt": "Why does Carlos agree to study at the park?",
      "answer": "He needs a change of scenery.",
      "choices": [
        "He needs a change of scenery.",
        "He wants to see his friends.",
        "He wants to play sports.",
        "He wants to attend a concert."
      ],
      "conceptIds": [
        "por-si"
      ],
      "rule": "Find why a new study location might help Carlos."
    },
    "inference": {
      "prompt": "What is implied about their study habits?",
      "answer": "They might get distracted easily.",
      "choices": [
        "They might get distracted easily.",
        "They are very disciplined.",
        "They only study at night.",
        "They prefer studying alone."
      ],
      "conceptIds": [
        "aunque-subjunctive"
      ],
      "rule": "Look at what they say about bringing books and concentrating."
    },
    "ear": {
      "prompt": "What does Mariana offer to do to help Carlos?",
      "answer": "No te preocupes, te ayudaré a concentrarte para que aproveches al máximo.",
      "choices": [
        "No te preocupes, te ayudaré a concentrarte para que aproveches al máximo.",
        "Podemos llevar los libros y estudiar allá, por si necesitas un cambio de ambiente.",
        "Gracias, Mariana. Lo intentaré.",
        "Eso suena bien, pero te aviso que aunque lleve los libros, a veces me distraigo."
      ],
      "conceptIds": [
        "para-que"
      ],
      "rule": "Listen for the offer and the reasoning.",
      "line": 4
    },
    "meaning": {
      "prompt": "Translate: \"Llevaré un poco de efectivo por si queremos comprar algo ahí.\"",
      "answer": "Thanks, Mariana. I'll try. Anyway, I'll bring some cash in case we want to buy something there.",
      "choices": [
        "Thanks, Mariana. I'll try. Anyway, I'll bring some cash in case we want to buy something there.",
        "I'll bring some snacks in case we get hungry.",
        "I'll bring a book in case I need to read.",
        "I'll bring my phone in case we need to call someone."
      ],
      "conceptIds": [
        "por-si"
      ],
      "rule": "Listen for what is being brought and why.",
      "line": 5
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "por-si"
      ],
      "rule": "Use the opening invitation as practice."
    }
  },
  "32": {
    "setup": "In a park, María and José are discussing their weekend plans.",
    "speakers": {
      "a": {
        "name": "María",
        "voice": "coral"
      },
      "b": {
        "name": "José",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Qué planes tienes para el fin de semana, José?",
        "en": "What plans do you have for the weekend, José?"
      },
      {
        "speaker": "b",
        "es": "Aunque esté cansado, quiero ir al cine.",
        "en": "Even if I'm tired, I want to go to the movies."
      },
      {
        "speaker": "a",
        "es": "Yo también quiero ir, pero tengo que terminar un proyecto primero.",
        "en": "I also want to go, but I have to finish a project first."
      },
      {
        "speaker": "b",
        "es": "¿Te duele la cabeza de tanto trabajar?",
        "en": "Does your head hurt from working so much?"
      },
      {
        "speaker": "a",
        "es": "No, pero sigo trabajando hasta tarde todos los días.",
        "en": "No, but I'm still working late every day."
      },
      {
        "speaker": "b",
        "es": "Si seguimos así, perdemos el sábado entero.",
        "en": "If we keep this up, we'll lose the whole Saturday."
      },
      {
        "speaker": "a",
        "es": "Bueno, al menos la pasamos bien la última vez que fuimos al cine.",
        "en": "Well, at least we had a good time the last time we went to the movies."
      },
      {
        "speaker": "b",
        "es": "Es cierto, deberíamos repetirlo pronto.",
        "en": "That's true, we should do it again soon."
      }
    ],
    "gist": {
      "prompt": "What are María and José discussing?",
      "answer": "Their weekend plans and going to the movies.",
      "choices": [
        "Their weekend plans and going to the movies.",
        "Their work projects and deadlines.",
        "Their health issues and doctor visits.",
        "Their plans for a vacation."
      ],
      "conceptIds": [
        "aunque",
        "tener-que",
        "doler",
        "pasarla"
      ],
      "rule": "Summarize the main topic of the conversation."
    },
    "detail": {
      "prompt": "What does María have to do before going to the movies?",
      "answer": "Finish a project.",
      "choices": [
        "Finish a project.",
        "Visit the doctor.",
        "Take a nap.",
        "Prepare dinner."
      ],
      "conceptIds": [
        "tener-que"
      ],
      "rule": "Look for any tasks María mentions needing to complete."
    },
    "inference": {
      "prompt": "Why might María be working late every day?",
      "answer": "She has a project to finish.",
      "choices": [
        "She has a project to finish.",
        "She loves working.",
        "She feels unwell.",
        "She likes staying up late."
      ],
      "conceptIds": [
        "seguir"
      ],
      "rule": "Consider why someone might work late every day."
    },
    "ear": {
      "prompt": "Select the line you heard.",
      "answer": "No, pero sigo trabajando hasta tarde todos los días.",
      "choices": [
        "No, pero sigo trabajando hasta tarde todos los días.",
        "Aunque esté cansado, quiero ir al cine.",
        "Es cierto, deberíamos repetirlo pronto.",
        "Si seguimos así, perdemos el sábado entero."
      ],
      "conceptIds": [
        "seguir"
      ],
      "rule": "Find the line that matches exactly.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does José want to do even if he's tired?",
      "answer": "Even if I'm tired, I want to go to the movies.",
      "choices": [
        "Even if I'm tired, I want to go to the movies.",
        "Visit a friend.",
        "Work on a project.",
        "Go for a run."
      ],
      "conceptIds": [
        "aunque",
        "aunque-subjunctive"
      ],
      "rule": "Identify José's desired activity despite being tired.",
      "line": 1
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "doler"
      ],
      "rule": "Listen and write down what you hear."
    }
  },
  "33": {
    "setup": "In a Mexico City coffee shop, two friends discuss their evening plans and what to bring.",
    "speakers": {
      "a": {
        "name": "Javier",
        "voice": "coral"
      },
      "b": {
        "name": "Laura",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Cuándo quedamos para ir al cine?",
        "en": "When are we meeting to go to the movies?"
      },
      {
        "speaker": "b",
        "es": "Quedamos a las ocho. Te veo en el centro comercial.",
        "en": "We're meeting at eight. I'll see you at the mall."
      },
      {
        "speaker": "a",
        "es": "Perfecto, traigo efectivo por si no aceptan tarjetas.",
        "en": "Perfect, I'm bringing cash in case they don't accept cards."
      },
      {
        "speaker": "b",
        "es": "Buena idea. En caso de que llueva, traigo un paraguas.",
        "en": "Good idea. In case it rains, I'm bringing an umbrella."
      },
      {
        "speaker": "a",
        "es": "¿Y después del cine, qué hacemos?",
        "en": "And after the movie, what do we do?"
      },
      {
        "speaker": "b",
        "es": "Podemos ir a ese café nuevo. Dicen que la pasamos increíble ahí.",
        "en": "We can go to that new café. They say we have an amazing time there."
      },
      {
        "speaker": "a",
        "es": "Sí, nos llevamos muy bien con el dueño, seguro nos recibe bien.",
        "en": "Yes, we get along very well with the owner, he will surely welcome us."
      },
      {
        "speaker": "b",
        "es": "Entonces, nos vemos en el cine a las ocho.",
        "en": "So, we'll see each other at the movies at eight."
      }
    ],
    "gist": {
      "prompt": "What are Javier and Laura planning to do?",
      "answer": "They are planning to go to the movies and then a café.",
      "choices": [
        "They are planning to go to the movies and then a café.",
        "They are planning to go to a concert.",
        "They are planning to go shopping.",
        "They are planning to visit a museum."
      ],
      "conceptIds": [
        "quedar"
      ],
      "rule": "Look for activities they mention."
    },
    "detail": {
      "prompt": "Why is Javier bringing cash?",
      "answer": "In case they don't accept cards.",
      "choices": [
        "In case they don't accept cards.",
        "In case he loses his wallet.",
        "In case he needs to pay for parking.",
        "In case they run out of change."
      ],
      "conceptIds": [
        "por-si"
      ],
      "rule": "Listen for \"por si\" and its reason."
    },
    "inference": {
      "prompt": "How does Javier feel about the café owner?",
      "answer": "He feels they get along well.",
      "choices": [
        "He feels they get along well.",
        "He feels the owner won't remember him.",
        "He feels indifferent about the owner.",
        "He feels the owner is unkind."
      ],
      "conceptIds": [
        "llevarse-bien"
      ],
      "rule": "Consider how he describes their relationship."
    },
    "ear": {
      "prompt": "What does Javier say about cash?",
      "answer": "Perfecto, traigo efectivo por si no aceptan tarjetas.",
      "choices": [
        "Perfecto, traigo efectivo por si no aceptan tarjetas.",
        "Perfecto, traigo un suéter por si refresca.",
        "Perfecto, traigo un paraguas por si llueve.",
        "Perfecto, traigo una chamarra por si hace frío."
      ],
      "conceptIds": [
        "por-si"
      ],
      "rule": "Find the line where he mentions bringing cash.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does Laura say about the new café?",
      "answer": "We can go to that new café. They say we have an amazing time there.",
      "choices": [
        "We can go to that new café. They say we have an amazing time there.",
        "They say it is too crowded.",
        "They say it has bad service.",
        "They say it is too expensive."
      ],
      "conceptIds": [
        "pasarla"
      ],
      "rule": "Look for her opinion about the café.",
      "line": 5
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "llevarse-bien"
      ],
      "rule": "Write the line about their relationship with the café owner."
    }
  },
  "34": {
    "setup": "In a Mexico City coffee shop, two friends discuss a recent incident.",
    "speakers": {
      "a": {
        "name": "Alejandra",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Carlos, se me cayó el café en la computadora.",
        "en": "Carlos, I spilled coffee on the laptop."
      },
      {
        "speaker": "b",
        "es": "¡No puede ser! ¿Y qué vas a hacer ahora?",
        "en": "No way! What are you going to do now?"
      },
      {
        "speaker": "a",
        "es": "Se me ocurrió intentar limpiarla inmediatamente.",
        "en": "It occurred to me to try cleaning it immediately."
      },
      {
        "speaker": "b",
        "es": "Espero que no se te haya olvidado apagarla antes.",
        "en": "I hope you didn't forget to turn it off first."
      },
      {
        "speaker": "a",
        "es": "No, no se me olvidó, pero se me hizo tarde para la reunión.",
        "en": "No, I didn't forget, but I ended up running late for the meeting."
      },
      {
        "speaker": "b",
        "es": "Bueno, por lo menos no fue a propósito.",
        "en": "Well, at least it wasn't on purpose."
      },
      {
        "speaker": "a",
        "es": "Sí, pero se me perdió el cargador también.",
        "en": "Yes, but I also lost the charger."
      },
      {
        "speaker": "b",
        "es": "Vaya, parece que hoy no es tu día.",
        "en": "Wow, it seems like today is not your day."
      }
    ],
    "gist": {
      "prompt": "What is the main issue Alejandra is dealing with?",
      "answer": "She spilled coffee on her laptop.",
      "choices": [
        "She spilled coffee on her laptop.",
        "She forgot her meeting.",
        "She lost her phone.",
        "She missed the bus."
      ],
      "conceptIds": [
        "accidental-se"
      ],
      "rule": "Identify the main problem from the conversation."
    },
    "detail": {
      "prompt": "What additional problem did Alejandra encounter after spilling coffee?",
      "answer": "She lost the charger.",
      "choices": [
        "She lost the charger.",
        "She forgot the meeting.",
        "She spilled more coffee.",
        "She missed the bus."
      ],
      "conceptIds": [
        "perder"
      ],
      "rule": "Look for specific problems mentioned."
    },
    "inference": {
      "prompt": "Why does Carlos say 'at least it wasn't on purpose'?",
      "answer": "To comfort Alejandra about the accident.",
      "choices": [
        "To comfort Alejandra about the accident.",
        "To tease her about her day.",
        "To suggest it could have been avoided.",
        "To highlight her forgetfulness."
      ],
      "conceptIds": [
        "accidental-se"
      ],
      "rule": "Understand Carlos's intention with his comment."
    },
    "ear": {
      "prompt": "What does Alejandra say about the charger?",
      "answer": "Sí, pero se me perdió el cargador también.",
      "choices": [
        "Sí, pero se me perdió el cargador también.",
        "No, no se me olvidó, pero se me hizo tarde.",
        "Se me ocurrió intentar limpiarla inmediatamente.",
        "Se me cayó el café en la computadora."
      ],
      "conceptIds": [
        "accidental-se",
        "perder"
      ],
      "rule": "Listen for Alejandra's issue with the charger.",
      "line": 6
    },
    "meaning": {
      "prompt": "What does Alejandra mean when she says 'Se me hizo tarde para la reunión'?",
      "answer": "No, I didn't forget, but I ended up running late for the meeting.",
      "choices": [
        "No, I didn't forget, but I ended up running late for the meeting.",
        "I forgot about the meeting.",
        "I canceled the meeting.",
        "I was on time for the meeting."
      ],
      "conceptIds": [
        "se-me-hizo-tarde"
      ],
      "rule": "Translate Alejandra's statement to understand her situation.",
      "line": 4
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "no-se-me-ocurrio"
      ],
      "rule": "Write down the useful line for practice."
    }
  },
  "35": {
    "setup": "In a Mexico City cafe, two friends discuss personal changes.",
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
        "es": "¿Te acuerdas cuando me puse nerviosa al hablar en público?",
        "en": "Do you remember when I got nervous speaking in public?"
      },
      {
        "speaker": "b",
        "es": "Sí, pero ahora te has vuelto más segura, ¿no?",
        "en": "Yes, but now you've become more confident, right?"
      },
      {
        "speaker": "a",
        "es": "Exacto, con el tiempo me he vuelto más paciente conmigo misma.",
        "en": "Exactly, over time I've become more patient with myself."
      },
      {
        "speaker": "b",
        "es": "¿Y qué hay de tu proyecto de fotografía?",
        "en": "And what about your photography project?"
      },
      {
        "speaker": "a",
        "es": "Mi hobby se convirtió en un negocio el año pasado.",
        "en": "My hobby became a business last year."
      },
      {
        "speaker": "b",
        "es": "¡Eso es increíble! ¿Y es rentable?",
        "en": "That's amazing! And is it profitable?"
      },
      {
        "speaker": "a",
        "es": "Sí, mi empresa se está volviendo más rentable cada mes.",
        "en": "Yes, my company is becoming more profitable every month."
      },
      {
        "speaker": "b",
        "es": "Te hiciste una empresaria exitosa. ¡Felicidades!",
        "en": "You became a successful businesswoman. Congratulations!"
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Lucía and Andrés's conversation?",
      "answer": "Lucía's personal and professional changes.",
      "choices": [
        "Lucía's personal and professional changes.",
        "A travel plan they are discussing.",
        "Andrés's new job and challenges.",
        "A new movie they both watched."
      ],
      "conceptIds": [
        "ponerse",
        "volverse",
        "hacerse",
        "convertirse-en"
      ],
      "rule": "Identify the central theme of their discussion."
    },
    "detail": {
      "prompt": "How did Lucía's hobby change?",
      "answer": "It became a business.",
      "choices": [
        "It became a business.",
        "It was abandoned.",
        "It turned into a competition.",
        "It became a charity event."
      ],
      "conceptIds": [
        "convertirse-en"
      ],
      "rule": "Look for a transformation described in the conversation."
    },
    "inference": {
      "prompt": "What can be inferred about Lucía's confidence over time?",
      "answer": "She has become more confident.",
      "choices": [
        "She has become more confident.",
        "She still gets nervous.",
        "Her confidence has decreased.",
        "She never lacked confidence."
      ],
      "conceptIds": [
        "present-perfect",
        "volverse"
      ],
      "rule": "Consider Lucía's progress in confidence."
    },
    "ear": {
      "prompt": "What did Lucía say about her photography project?",
      "answer": "Mi hobby se convirtió en un negocio el año pasado.",
      "choices": [
        "Mi hobby se convirtió en un negocio el año pasado.",
        "Mi hobby se convirtió en una competencia.",
        "Mi hobby se volvió más rentable el año pasado.",
        "Mi hobby se hizo viral el año pasado."
      ],
      "conceptIds": [
        "convertirse-en"
      ],
      "rule": "Focus on the specific change Lucía describes.",
      "line": 4
    },
    "meaning": {
      "prompt": "What did Lucía say about her photography project?",
      "answer": "My hobby became a business last year.",
      "choices": [
        "My hobby became a business last year.",
        "My hobby became a competition last year.",
        "My hobby became a charity event last year.",
        "My hobby was abandoned last year."
      ],
      "conceptIds": [
        "convertirse-en"
      ],
      "rule": "Understand the transformation Lucía describes.",
      "line": 4
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "volverse"
      ],
      "rule": "Write down the sentence about the company's profitability."
    }
  },
  "36": {
    "setup": "In a Mexico City coffee shop, two friends discuss their weekend plans.",
    "speakers": {
      "a": {
        "name": "José",
        "voice": "coral"
      },
      "b": {
        "name": "Laura",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Vas a ir al concierto este sábado?",
        "en": "Are you going to the concert this Saturday?"
      },
      {
        "speaker": "b",
        "es": "No creo que pueda ir. Tengo mucho trabajo.",
        "en": "I don't think I can go. I have a lot of work."
      },
      {
        "speaker": "a",
        "es": "Es verdad que tienes un horario muy ocupado.",
        "en": "It's true that you have a very busy schedule."
      },
      {
        "speaker": "b",
        "es": "Sí, pero me parece que podría tomarme un descanso.",
        "en": "Yes, but I think I might be able to take a break."
      },
      {
        "speaker": "a",
        "es": "Dudo que te arrepientas si vas al concierto.",
        "en": "I doubt you'll regret it if you go to the concert."
      },
      {
        "speaker": "b",
        "es": "Voy a pensarlo, pero no es cierto que sea fácil decidir.",
        "en": "I'll think about it, but it's not true that it's easy to decide."
      },
      {
        "speaker": "a",
        "es": "Creo que te va a gustar mucho el concierto.",
        "en": "I think you're really going to like the concert."
      },
      {
        "speaker": "b",
        "es": "Tal vez tienes razón. Lo consideraré.",
        "en": "Maybe you're right. I'll consider it."
      }
    ],
    "gist": {
      "prompt": "What are José and Laura discussing?",
      "answer": "Their plans for the weekend, specifically a concert.",
      "choices": [
        "Their plans for the weekend, specifically a concert.",
        "Their favorite music bands.",
        "A work project they are collaborating on.",
        "A movie they recently watched."
      ],
      "conceptIds": [
        "creo-que",
        "no-creo-que"
      ],
      "rule": "Understand the main topic of the conversation."
    },
    "detail": {
      "prompt": "Why does Laura doubt she can go to the concert?",
      "answer": "She has a lot of work.",
      "choices": [
        "She has a lot of work.",
        "She doesn't like concerts.",
        "She has another event.",
        "Her friends aren't going."
      ],
      "conceptIds": [
        "no-creo-que"
      ],
      "rule": "Look for specific reasons given in the dialogue."
    },
    "inference": {
      "prompt": "What does José believe about the concert?",
      "answer": "He thinks Laura will enjoy it.",
      "choices": [
        "He thinks Laura will enjoy it.",
        "He believes it's going to be too crowded.",
        "He doubts it will be fun.",
        "He thinks it's too expensive."
      ],
      "conceptIds": [
        "dudar-que",
        "creo-que"
      ],
      "rule": "Infer José's opinion from his statements."
    },
    "ear": {
      "prompt": "Select the line you heard.",
      "answer": "Dudo que te arrepientas si vas al concierto.",
      "choices": [
        "Dudo que te arrepientas si vas al concierto.",
        "Es verdad que tienes un horario muy ocupado.",
        "No creo que pueda ir. Tengo mucho trabajo.",
        "Tal vez tienes razón. Lo consideraré."
      ],
      "conceptIds": [
        "dudar-que"
      ],
      "rule": "Match the spoken Spanish to the written Spanish.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does \"Dudo que te arrepientas si vas al concierto.\" mean?",
      "answer": "I doubt you'll regret it if you go to the concert.",
      "choices": [
        "I doubt you'll regret it if you go to the concert.",
        "It's true that you have a busy schedule.",
        "I think you're really going to like the concert.",
        "It's not true that it's easy to decide."
      ],
      "conceptIds": [
        "dudar-que"
      ],
      "rule": "Choose the correct English translation.",
      "line": 4
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "creo-que"
      ],
      "rule": "Write what you hear."
    }
  },
  "37": {
    "setup": "Two friends in a Mexico City cafe reminisce about their childhood memories.",
    "speakers": {
      "a": {
        "name": "Javier",
        "voice": "coral"
      },
      "b": {
        "name": "Mariana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "De niño vivía en un departamento muy grande.",
        "en": "As a kid, I lived in a very large apartment."
      },
      {
        "speaker": "b",
        "es": "¡Qué bien! Yo vivía en un departamento chico, pero tenía muchos amigos en el edificio.",
        "en": "That's great! I lived in a small apartment, but I had many friends in the building."
      },
      {
        "speaker": "a",
        "es": "Mi mamá siempre cocinaba mientras yo jugaba en la sala.",
        "en": "My mom always cooked while I played in the living room."
      },
      {
        "speaker": "b",
        "es": "A mí me gustaba jugar en la calle después de hacer la tarea.",
        "en": "I used to like playing in the street after doing my homework."
      },
      {
        "speaker": "a",
        "es": "Una vez se fue la luz y terminamos jugando con linternas.",
        "en": "One time the power went out and we ended up playing with flashlights."
      },
      {
        "speaker": "b",
        "es": "Eso suena divertido. Esa noche no dormí porque tenía miedo.",
        "en": "That sounds fun. That night I didn't sleep because I was scared."
      },
      {
        "speaker": "a",
        "es": "Sí, pero al día siguiente todo era una aventura.",
        "en": "Yes, but the next day everything was an adventure."
      },
      {
        "speaker": "b",
        "es": "Recuerdo que siempre inventábamos historias increíbles.",
        "en": "I remember that we always made up incredible stories."
      }
    ],
    "gist": {
      "prompt": "What are Javier and Mariana discussing?",
      "answer": "Their childhood memories.",
      "choices": [
        "Plans for a future trip.",
        "Their childhood memories.",
        "A recent book they read.",
        "Upcoming weekend activities."
      ],
      "conceptIds": [
        "imperfect"
      ],
      "rule": "Identify the general topic of the conversation."
    },
    "detail": {
      "prompt": "What did Javier's mom do while he played?",
      "answer": "She cooked.",
      "choices": [
        "She cooked.",
        "She read a book.",
        "She worked in the garden.",
        "She did laundry."
      ],
      "conceptIds": [
        "imperfect"
      ],
      "rule": "Look for specific activities mentioned in the past."
    },
    "inference": {
      "prompt": "Why didn't Mariana sleep that night?",
      "answer": "Because she was scared.",
      "choices": [
        "Because she was scared.",
        "Because she was excited.",
        "Because she had a headache.",
        "Because she had homework."
      ],
      "conceptIds": [
        "preterite"
      ],
      "rule": "Infer reasons from the context provided in the past."
    },
    "ear": {
      "prompt": "Which line talks about Javier's childhood home?",
      "answer": "De niño vivía en un departamento muy grande.",
      "choices": [
        "De niño vivía en un departamento muy grande.",
        "Mi mamá siempre cocinaba mientras yo jugaba en la sala.",
        "Una vez se fue la luz y terminamos jugando con linternas.",
        "Eso suena divertido. Esa noche no dormí porque tenía miedo."
      ],
      "conceptIds": [
        "departamento"
      ],
      "rule": "Listen for the description of the home.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does \"Una vez se fue la luz y terminamos jugando con linternas\" mean?",
      "answer": "One time the power went out and we ended up playing with flashlights.",
      "choices": [
        "One time the power went out and we ended up playing with flashlights.",
        "Once we played with flashlights and then the power went out.",
        "The power went out one time, so we stopped playing with flashlights.",
        "We played with flashlights until the power went out."
      ],
      "conceptIds": [
        "irse-la-luz",
        "terminar-gerund"
      ],
      "rule": "Match the Spanish sentence to its English meaning.",
      "line": 4
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "irse-la-luz",
        "terminar-gerund"
      ],
      "rule": "Write down the line about a power outage and playing."
    }
  },
  "38": {
    "setup": "In a Mexico City café, two friends discuss their past travel experiences.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Sofía",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "He viajado a muchos países, pero México siempre será mi favorito.",
        "en": "I have traveled to many countries, but Mexico will always be my favorite."
      },
      {
        "speaker": "b",
        "es": "¿En serio? Nunca había estado fuera de México hasta el año pasado.",
        "en": "Really? I had never been outside of Mexico until last year."
      },
      {
        "speaker": "a",
        "es": "¡Qué interesante! ¿A dónde fuiste?",
        "en": "How interesting! Where did you go?"
      },
      {
        "speaker": "b",
        "es": "Fui a España y Francia. Cuando llegué, ya había empezado la primavera.",
        "en": "I went to Spain and France. When I arrived, spring had already started."
      },
      {
        "speaker": "a",
        "es": "Me encantaría visitar Europa. ¿Has visto la Torre Eiffel?",
        "en": "I would love to visit Europe. Have you seen the Eiffel Tower?"
      },
      {
        "speaker": "b",
        "es": "Sí, la vi desde lejos, pero no tuve tiempo de subir.",
        "en": "Yes, I saw it from afar, but I didn't have time to go up."
      },
      {
        "speaker": "a",
        "es": "Todavía no he viajado a Europa. Espero hacerlo pronto.",
        "en": "I still haven't traveled to Europe. I hope to do it soon."
      },
      {
        "speaker": "b",
        "es": "Seguro que te encantará. Ya habían vendido la mitad de los boletos cuando compré el mío.",
        "en": "I'm sure you'll love it. They had already sold half the tickets when I bought mine."
      },
      {
        "speaker": "a",
        "es": "Entonces tendré que planearlo con tiempo.",
        "en": "Then I'll have to plan it in advance."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of the conversation?",
      "answer": "Past travel experiences and future travel plans.",
      "choices": [
        "Food and restaurants",
        "Past travel experiences and future travel plans.",
        "Work and career goals",
        "Family and relationships"
      ],
      "conceptIds": [
        "present-perfect",
        "past-perfect"
      ],
      "rule": "Identify the overall subject of the dialogue."
    },
    "detail": {
      "prompt": "What did Sofía say about her travel to Europe?",
      "answer": "She went to Spain and France when spring had already started.",
      "choices": [
        "She went to Spain and France when spring had already started.",
        "She visited only Spain and it was winter.",
        "She saw the Eiffel Tower and had time to go up.",
        "She went to France and it was summer."
      ],
      "conceptIds": [
        "past-perfect"
      ],
      "rule": "Look for specific details mentioned about her trip."
    },
    "inference": {
      "prompt": "Why does Carlos mention planning his trip in advance?",
      "answer": "Because Sofía mentioned the tickets selling fast.",
      "choices": [
        "Because Sofía mentioned the tickets selling fast.",
        "Because he has never planned a trip before.",
        "Because he wants to visit at a specific time.",
        "Because he is worried about travel restrictions."
      ],
      "conceptIds": [
        "present-perfect",
        "past-perfect"
      ],
      "rule": "Consider the reason for Carlos's decision based on the conversation."
    },
    "ear": {
      "prompt": "What did Carlos say about his travels?",
      "answer": "He viajado a muchos países, pero México siempre será mi favorito.",
      "choices": [
        "He viajado a muchos países, pero México siempre será mi favorito.",
        "He viajado a Europa y me encantó.",
        "Nunca he viajado fuera de México.",
        "He vivido en México toda mi vida."
      ],
      "conceptIds": [
        "present-perfect"
      ],
      "rule": "Listen for Carlos's experience with travel.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Sofía say about the Eiffel Tower?",
      "answer": "Yes, I saw it from afar, but I didn't have time to go up.",
      "choices": [
        "Yes, I saw it from afar, but I didn't have time to go up.",
        "Yes, I climbed to the top.",
        "No, I didn't have a chance to see it.",
        "Yes, I spent a whole day there."
      ],
      "conceptIds": [
        "present-perfect"
      ],
      "rule": "Understand Sofía's experience with the Eiffel Tower.",
      "line": 5
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "past-perfect"
      ],
      "rule": "Write down the sentence as you hear it."
    }
  },
  "39": {
    "setup": "In a Mexico City cafe, two friends discuss their future career plans.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "El próximo año voy a cambiar de trabajo.",
        "en": "Next year I'm going to change jobs."
      },
      {
        "speaker": "b",
        "es": "¿De verdad? ¿Qué te gustaría hacer?",
        "en": "Really? What would you like to do?"
      },
      {
        "speaker": "a",
        "es": "Me gustaría ser chef en un restaurante de lujo.",
        "en": "I'd like to be a chef at a luxury restaurant."
      },
      {
        "speaker": "b",
        "es": "Eso suena increíble. ¿Y por qué no ahora?",
        "en": "That sounds amazing. And why not now?"
      },
      {
        "speaker": "a",
        "es": "Necesito ahorrar un poco más de dinero primero.",
        "en": "I need to save a little more money first."
      },
      {
        "speaker": "b",
        "es": "Si tuviera el dinero, abriría mi propio café.",
        "en": "If I had the money, I would open my own cafe."
      },
      {
        "speaker": "a",
        "es": "Sería un buen año si lo logramos.",
        "en": "It would be a good year if we achieve it."
      },
      {
        "speaker": "b",
        "es": "Sí, definitivamente. ¡Ojalá se cumpla!",
        "en": "Yes, definitely. Hopefully it comes true!"
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana discussing?",
      "answer": "Their future career plans.",
      "choices": [
        "Their future career plans.",
        "A recent trip they took.",
        "A new restaurant in town.",
        "Their favorite TV shows."
      ],
      "conceptIds": [
        "future",
        "conditional"
      ],
      "rule": "Identify the main topic of their conversation."
    },
    "detail": {
      "prompt": "What does Carlos want to be next year?",
      "answer": "A chef at a luxury restaurant.",
      "choices": [
        "A chef at a luxury restaurant.",
        "A manager at a tech company.",
        "A barista at a cafe.",
        "An artist in a gallery."
      ],
      "conceptIds": [
        "future"
      ],
      "rule": "Find Carlos's specific career plan for next year."
    },
    "inference": {
      "prompt": "Why is Ana not opening her cafe now?",
      "answer": "She doesn't have enough money yet.",
      "choices": [
        "She doesn't have enough money yet.",
        "She is waiting for a partner.",
        "She is still studying.",
        "She doesn't have the time."
      ],
      "conceptIds": [
        "conditional",
        "si-imperfect-subjunctive"
      ],
      "rule": "Infer Ana's reason based on her conditional statement."
    },
    "ear": {
      "prompt": "What did Carlos say about next year?",
      "answer": "El próximo año voy a cambiar de trabajo.",
      "choices": [
        "El próximo año voy a cambiar de trabajo.",
        "Voy a abrir un café el próximo año.",
        "El próximo año me retiro del trabajo.",
        "El próximo año voy a viajar mucho."
      ],
      "conceptIds": [
        "future"
      ],
      "rule": "Listen for Carlos's specific future plan.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Ana express about her cafe?",
      "answer": "If I had the money, I would open my own cafe.",
      "choices": [
        "If I had the money, I would open my own cafe.",
        "I am planning to open a cafe next year.",
        "I have enough money to open my cafe now.",
        "I am not interested in opening a cafe."
      ],
      "conceptIds": [
        "conditional",
        "si-imperfect-subjunctive"
      ],
      "rule": "Translate Ana's conditional statement about her cafe.",
      "line": 5
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "conditional"
      ],
      "rule": "Write the sentence that discusses a hopeful outcome."
    }
  },
  "40": {
    "setup": "In a cozy café, two friends, Carolina and Luis, discuss what they look for in a partner.",
    "speakers": {
      "a": {
        "name": "Carolina",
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
        "es": "Luis, ¿qué buscas en una pareja ideal?",
        "en": "Luis, what do you look for in an ideal partner?"
      },
      {
        "speaker": "b",
        "es": "Quiero a alguien que me entienda y con quien pueda disfrutar de la vida.",
        "en": "I want someone who understands me and with whom I can enjoy life."
      },
      {
        "speaker": "a",
        "es": "Eso suena bien. Yo busco a alguien que me haga sentir querida.",
        "en": "That sounds nice. I'm looking for someone who makes me feel loved."
      },
      {
        "speaker": "b",
        "es": "¿Y qué más?",
        "en": "And what else?"
      },
      {
        "speaker": "a",
        "es": "También quiero a alguien con quien pueda compartir mis sueños.",
        "en": "I also want someone with whom I can share my dreams."
      },
      {
        "speaker": "b",
        "es": "No busco a alguien que lo tenga todo, pero sí que sea amable.",
        "en": "I'm not looking for someone who has it all, but who is kind."
      },
      {
        "speaker": "a",
        "es": "Es importante. Apenas conocí a alguien que podría serlo.",
        "en": "That's important. I barely met someone who might be."
      },
      {
        "speaker": "b",
        "es": "Espero que todo vaya bien con esa persona.",
        "en": "I hope everything goes well with that person."
      }
    ],
    "gist": {
      "prompt": "What are Carolina and Luis discussing?",
      "answer": "Their ideal partner qualities.",
      "choices": [
        "Their job aspirations.",
        "Their travel plans.",
        "Their ideal partner qualities.",
        "Their favorite movies."
      ],
      "conceptIds": [
        "alguien-que",
        "con-quien-pueda"
      ],
      "rule": "Focus on the main topic of the conversation."
    },
    "detail": {
      "prompt": "What does Carolina want in a partner?",
      "answer": "Someone who makes her feel loved and with whom she can share her dreams.",
      "choices": [
        "Someone who makes her feel loved and with whom she can share her dreams.",
        "Someone who is wealthy and famous.",
        "Someone who likes to travel.",
        "Someone who has it all."
      ],
      "conceptIds": [
        "alguien-que",
        "con-quien-pueda"
      ],
      "rule": "Pay attention to what Carolina explicitly says she wants."
    },
    "inference": {
      "prompt": "Why does Luis hope everything goes well with the person Carolina met?",
      "answer": "Because Carolina mentioned the person might be kind.",
      "choices": [
        "Because Luis wants Carolina to be happy.",
        "Because Carolina mentioned the person might be kind.",
        "Because Luis knows the person.",
        "Because Luis is also interested in the person."
      ],
      "conceptIds": [
        "apenas"
      ],
      "rule": "Consider Luis's response to Carolina's news about meeting someone."
    },
    "ear": {
      "prompt": "What did Luis say about what he's not looking for?",
      "answer": "No busco a alguien que lo tenga todo, pero sí que sea amable.",
      "choices": [
        "No busco a alguien que lo tenga todo, pero sí que sea amable.",
        "No busco a alguien que sea famoso, pero sí que sea amable.",
        "No busco a alguien que lo tenga todo, pero sí que sea rico.",
        "No busco a alguien que sea inteligente, pero sí que sea amable."
      ],
      "conceptIds": [
        "alguien-que"
      ],
      "rule": "Listen for the description Luis gives about what he doesn't want.",
      "line": 5
    },
    "meaning": {
      "prompt": "What does Carolina mean when she says \"Apenas conocí a alguien que podría serlo\"?",
      "answer": "That's important. I barely met someone who might be.",
      "choices": [
        "That's important. I barely met someone who might be.",
        "She barely knows anyone kind.",
        "She met a lot of kind people recently.",
        "She met someone who is definitely kind."
      ],
      "conceptIds": [
        "apenas"
      ],
      "rule": "Understand the context in which Carolina uses \"apenas.\"",
      "line": 6
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "alguien-que"
      ],
      "rule": "This line shows a desire for an emotional connection."
    }
  },
  "41": {
    "setup": "In a Mexico City office, Mariana and Luis discuss the terms of a rental agreement.",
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
        "es": "Luis, ¿podríamos discutir el precio del depósito?",
        "en": "Luis, could we discuss the deposit price?"
      },
      {
        "speaker": "b",
        "es": "Claro, Mariana. ¿Qué propones?",
        "en": "Sure, Mariana. What do you propose?"
      },
      {
        "speaker": "a",
        "es": "Si bajaran el depósito, firmaríamos hoy.",
        "en": "If they lowered the deposit, we'd sign today."
      },
      {
        "speaker": "b",
        "es": "Entiendo. ¿Y qué tal si movemos la fecha de inicio?",
        "en": "I understand. And what if we move the start date?"
      },
      {
        "speaker": "a",
        "es": "Nos ayudaría mucho empezar el próximo mes.",
        "en": "It would help us a lot to start next month."
      },
      {
        "speaker": "b",
        "es": "¿Les parecería bien el jueves para finalizar detalles?",
        "en": "Would Thursday work for you to finalize details?"
      },
      {
        "speaker": "a",
        "es": "Sí, quisiera confirmarlo por escrito.",
        "en": "Yes, I'd like to confirm it in writing."
      },
      {
        "speaker": "b",
        "es": "Perfecto. ¿Me haría el favor de revisarlo?",
        "en": "Perfect. Would you do me the favor of looking it over?"
      }
    ],
    "gist": {
      "prompt": "What are Mariana and Luis trying to negotiate?",
      "answer": "Terms of a rental agreement.",
      "choices": [
        "A vacation itinerary.",
        "Terms of a rental agreement.",
        "A business partnership.",
        "A job offer."
      ],
      "conceptIds": [
        "polite-conditional"
      ],
      "rule": "Focus on the overall topic of discussion."
    },
    "detail": {
      "prompt": "Why would Mariana like to lower the deposit?",
      "answer": "So they can sign the agreement today.",
      "choices": [
        "So they can sign the agreement today.",
        "Because they don't have enough money.",
        "To delay the decision.",
        "To avoid future issues."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive"
      ],
      "rule": "Look for the specific condition and result mentioned."
    },
    "inference": {
      "prompt": "What is Luis's attitude towards Mariana's suggestions?",
      "answer": "Receptive and willing to negotiate.",
      "choices": [
        "Receptive and willing to negotiate.",
        "Indifferent and uninterested.",
        "Opposed and argumentative.",
        "Confused and uncertain."
      ],
      "conceptIds": [
        "polite-conditional"
      ],
      "rule": "Consider how Luis responds to Mariana's proposals."
    },
    "ear": {
      "prompt": "What does Luis say about confirming in writing?",
      "answer": "Perfecto. ¿Me haría el favor de revisarlo?",
      "choices": [
        "Perfecto. ¿Me haría el favor de revisarlo?",
        "Claro, ¿puedes confirmarlo?",
        "Sí, me gustaría revisarlo.",
        "Entiendo, ¿te parece bien?"
      ],
      "conceptIds": [
        "quisiera"
      ],
      "rule": "Find the line where Luis talks about confirmation.",
      "line": 7
    },
    "meaning": {
      "prompt": "What does Mariana mean by \"Nos ayudaría mucho empezar el próximo mes\"?",
      "answer": "It would help us a lot to start next month.",
      "choices": [
        "It would help us a lot to start next month.",
        "We need to start next month.",
        "We should start the project soon.",
        "Let's delay the start until next year."
      ],
      "conceptIds": [
        "conditional"
      ],
      "rule": "Translate the line to understand Mariana's request.",
      "line": 4
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "mover-reunion"
      ],
      "rule": "Write down what Luis says in response to Mariana's question."
    }
  },
  "42": {
    "setup": "In a cafe, Mariana and Jorge discuss a problem with the internet connection.",
    "speakers": {
      "a": {
        "name": "Mariana",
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
        "es": "El internet falló otra vez.",
        "en": "The internet failed again."
      },
      {
        "speaker": "b",
        "es": "Sí, esto no puede seguir así.",
        "en": "Yes, this can't go on like this."
      },
      {
        "speaker": "a",
        "es": "Quiero que llamen al técnico ahorita.",
        "en": "I want them to call the technician right now."
      },
      {
        "speaker": "b",
        "es": "Claro, necesitamos una solución hoy mismo.",
        "en": "Of course, we need a solution today."
      },
      {
        "speaker": "a",
        "es": "Díganle que revise todo el sistema.",
        "en": "Tell him to check the whole system."
      },
      {
        "speaker": "b",
        "es": "No me digan que no hay otra opción.",
        "en": "Don't tell me there isn't another option."
      },
      {
        "speaker": "a",
        "es": "Espero que lo resuelvan rápido.",
        "en": "I hope they resolve it quickly."
      },
      {
        "speaker": "b",
        "es": "Yo también. No podemos trabajar sin internet.",
        "en": "Me too. We can't work without the internet."
      }
    ],
    "gist": {
      "prompt": "What is Mariana and Jorge's main issue in this conversation?",
      "answer": "They are having problems with the internet connection.",
      "choices": [
        "They are having problems with the internet connection.",
        "They are discussing a new project.",
        "They are planning a meeting.",
        "They are ordering food."
      ],
      "conceptIds": [
        "fallar"
      ],
      "rule": "Focus on the main issue being discussed."
    },
    "detail": {
      "prompt": "What does Mariana want them to do immediately?",
      "answer": "Call the technician right now.",
      "choices": [
        "Call the technician right now.",
        "Check the internet speed.",
        "Get a new provider.",
        "Restart the router."
      ],
      "conceptIds": [
        "querer-que"
      ],
      "rule": "Look for specific actions requested."
    },
    "inference": {
      "prompt": "Why is it important for them to resolve the internet issue quickly?",
      "answer": "They can't work without the internet.",
      "choices": [
        "They can't work without the internet.",
        "They have a deadline to meet.",
        "They are hosting a virtual meeting.",
        "They are streaming a video."
      ],
      "conceptIds": [
        "necesitar"
      ],
      "rule": "Consider the consequences of not resolving the issue."
    },
    "ear": {
      "prompt": "What did Mariana say about the technician?",
      "answer": "Díganle que revise todo el sistema.",
      "choices": [
        "Díganle que revise todo el sistema.",
        "Díganle que cambie el router.",
        "Díganle que venga mañana.",
        "Díganle que verifique la señal."
      ],
      "conceptIds": [
        "ustedes-commands"
      ],
      "rule": "Identify the command given regarding the technician.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Jorge mean when he says, 'No me digan que no hay otra opción'?",
      "answer": "Don't tell me there isn't another option.",
      "choices": [
        "Don't tell me there isn't another option.",
        "Tell me there are more options.",
        "I don't want more options.",
        "There are no options left."
      ],
      "conceptIds": [
        "negative-commands"
      ],
      "rule": "Translate the negative command to understand Jorge's concern.",
      "line": 5
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "necesitar"
      ],
      "rule": "Focus on phrases expressing immediate needs."
    }
  },
  "43": {
    "setup": "In a Mexico City cafe, two friends are discussing their plans for the weekend.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "Mariana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Ya tienes planes para el fin de semana?",
        "en": "Do you have plans for the weekend yet?"
      },
      {
        "speaker": "b",
        "es": "No manches, ya casi lo olvidaba. Tengo una fiesta el sábado.",
        "en": "No way, I almost forgot. I have a party on Saturday."
      },
      {
        "speaker": "a",
        "es": "¿En serio? Está cañón organizar todo.",
        "en": "Really? It's rough organizing everything."
      },
      {
        "speaker": "b",
        "es": "Sí, pero ya está todo listo. Ándale, deberías venir.",
        "en": "Yes, but everything is ready. Come on, you should come."
      },
      {
        "speaker": "a",
        "es": "Sale, me apunto. ¿Dónde será?",
        "en": "Ok, count me in. Where will it be?"
      },
      {
        "speaker": "b",
        "es": "Lo vamos a hacer en mi departamento. Nos vemos al rato para platicar los detalles.",
        "en": "We are going to have it at my apartment. See you in a bit to chat about the details."
      },
      {
        "speaker": "a",
        "es": "Perfecto, entonces échale ganas con la decoración.",
        "en": "Perfect, then give it your best with the decoration."
      },
      {
        "speaker": "b",
        "es": "Claro que sí, ya verás que va a quedar increíble.",
        "en": "Of course, you'll see it's going to be amazing."
      }
    ],
    "gist": {
      "prompt": "What are Luis and Mariana discussing?",
      "answer": "Their plans for the weekend, specifically a party.",
      "choices": [
        "Their work projects",
        "Their plans for the weekend, specifically a party.",
        "A new movie release",
        "A book club meeting"
      ],
      "conceptIds": [
        "no-manches",
        "canon"
      ],
      "rule": "Summarize the main topic of their conversation."
    },
    "detail": {
      "prompt": "Where is the party going to be?",
      "answer": "At Mariana's apartment.",
      "choices": [
        "At a restaurant",
        "At the park",
        "At Luis's house",
        "At Mariana's apartment."
      ],
      "conceptIds": [
        "verse"
      ],
      "rule": "Find location details mentioned in the conversation."
    },
    "inference": {
      "prompt": "Why does Luis say 'échale ganas' to Mariana?",
      "answer": "He is encouraging her to do her best with the decoration.",
      "choices": [
        "He is reminding her about the party time.",
        "He wants her to prepare the food.",
        "He is encouraging her to do her best with the decoration.",
        "He is asking her to invite more people."
      ],
      "conceptIds": [
        "echale-ganas"
      ],
      "rule": "Look at the context around 'échale ganas' to infer the reason."
    },
    "ear": {
      "prompt": "What does Luis say about organizing everything?",
      "answer": "¿En serio? Está cañón organizar todo.",
      "choices": [
        "Está cañón organizar todo.",
        "¿En serio? Está cañón organizar todo.",
        "Está cañón todo listo.",
        "¿En serio? Todo listo."
      ],
      "conceptIds": [
        "canon"
      ],
      "rule": "Match Luis's comment on organizing.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does Mariana mean by saying 'Ándale, deberías venir'?",
      "answer": "Yes, but everything is ready. Come on, you should come.",
      "choices": [
        "Yes, but everything is ready. Come on, you should come.",
        "Come on, you should come.",
        "You need to bring food.",
        "Hurry, it's getting late."
      ],
      "conceptIds": [
        "andale"
      ],
      "rule": "Translate Mariana's invitation to Luis.",
      "line": 3
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "verse"
      ],
      "rule": "Write out Mariana's invitation to discuss details."
    }
  },
  "44": {
    "setup": "In a Mexico City apartment, two friends discuss a surprise party.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Primero pensé que nadie iba a venir a la fiesta.",
        "en": "At first, I thought nobody was going to come to the party."
      },
      {
        "speaker": "b",
        "es": "Sí, parecía que todos estaban ocupados.",
        "en": "Yeah, it seemed like everyone was busy."
      },
      {
        "speaker": "a",
        "es": "Luego comenzaron a llegar uno por uno.",
        "en": "Then they started to arrive one by one."
      },
      {
        "speaker": "b",
        "es": "Me sorprendió cuando se llenó el departamento.",
        "en": "I was surprised when the apartment filled up."
      },
      {
        "speaker": "a",
        "es": "Al final, tuvimos que poner más sillas.",
        "en": "In the end, we had to put out more chairs."
      },
      {
        "speaker": "b",
        "es": "El pastel también se acabó rápido, ¿verdad?",
        "en": "The cake also ran out quickly, right?"
      },
      {
        "speaker": "a",
        "es": "Sí, o sea, salió mucho mejor de lo que esperaba.",
        "en": "Yes, I mean, it turned out much better than I expected."
      },
      {
        "speaker": "b",
        "es": "Por eso me quedé hasta el final, fue divertido.",
        "en": "That's why I stayed until the end, it was fun."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Luis and Ana's conversation?",
      "answer": "They are discussing a surprise party.",
      "choices": [
        "They are planning a vacation.",
        "They are discussing a surprise party.",
        "They are talking about a movie.",
        "They are organizing a meeting."
      ],
      "conceptIds": [
        "por-eso"
      ],
      "rule": "Identify the main topic based on the conversation."
    },
    "detail": {
      "prompt": "Why did Luis think nobody would come to the party at first?",
      "answer": "Because it seemed like everyone was busy.",
      "choices": [
        "Because he didn't invite anyone.",
        "Because it seemed like everyone was busy.",
        "Because the weather was bad.",
        "Because he forgot to send out invitations."
      ],
      "conceptIds": [
        "future-in-the-past"
      ],
      "rule": "Look for the reason Luis had an initial doubt."
    },
    "inference": {
      "prompt": "How did Luis feel about the party in the end?",
      "answer": "He felt it turned out much better than expected.",
      "choices": [
        "He felt it turned out much better than expected.",
        "He was disappointed with the party.",
        "He wished more people had come.",
        "He thought the party was too crowded."
      ],
      "conceptIds": [
        "salir"
      ],
      "rule": "Consider Luis's final comments about the party."
    },
    "ear": {
      "prompt": "What did Luis say about the chairs?",
      "answer": "Al final, tuvimos que poner más sillas.",
      "choices": [
        "Al final, tuvimos que poner más sillas.",
        "Luego comenzaron a llegar uno por uno.",
        "Primero pensé que nadie iba a venir a la fiesta.",
        "Sí, o sea, salió mucho mejor de lo que esperaba."
      ],
      "conceptIds": [
        "al-final"
      ],
      "rule": "Identify the line about adjusting for more people.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Ana mean when she says 'Por eso me quedé hasta el final, fue divertido.'?",
      "answer": "That's why I stayed until the end, it was fun.",
      "choices": [
        "That's why I stayed until the end, it was fun.",
        "That's why I left early, it was boring.",
        "That's why I didn't come, it was too late.",
        "That's why I stayed home, it was raining."
      ],
      "conceptIds": [
        "por-eso"
      ],
      "rule": "Translate Ana's reason for staying until the end.",
      "line": 7
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "luego"
      ],
      "rule": "Listen to the sequence of events to continue the story."
    }
  },
  "45": {
    "setup": "In a Mexico City cafe, Ana and Luis discuss Ana's recent experiences.",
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
        "es": "He vivido aquí en la ciudad por tres meses y ya me acostumbré al ritmo.",
        "en": "I've lived here in the city for three months and I've already gotten used to the pace."
      },
      {
        "speaker": "b",
        "es": "Eso es genial, ¿te gusta vivir aquí?",
        "en": "That's great, do you like living here?"
      },
      {
        "speaker": "a",
        "es": "Sí, mucho. Incluso mi pasatiempo se convirtió en un pequeño negocio.",
        "en": "Yes, a lot. Even my hobby turned into a small business."
      },
      {
        "speaker": "b",
        "es": "¡Qué bien! ¿Y cómo te va con eso?",
        "en": "That's great! And how is that going for you?"
      },
      {
        "speaker": "a",
        "es": "Ayer tuve un evento y salió muy bien, aunque se me cayó el celular.",
        "en": "Yesterday I had an event and it went very well, although I dropped my phone."
      },
      {
        "speaker": "b",
        "es": "¡Ay no! ¿Se rompió?",
        "en": "Oh no! Did it break?"
      },
      {
        "speaker": "a",
        "es": "No, por suerte no se rompió, solo se rayó un poco.",
        "en": "No, luckily it didn't break, it just got a little scratched."
      },
      {
        "speaker": "b",
        "es": "Menos mal. ¿Y planeas hacer más eventos?",
        "en": "That's a relief. Do you plan to do more events?"
      },
      {
        "speaker": "a",
        "es": "Sí, si tuviera más tiempo, haría eventos más grandes, aunque no quiero estresarme demasiado.",
        "en": "Yes, if I had more time, I would do bigger events, although I don't want to stress myself too much."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Ana and Luis's conversation?",
      "answer": "Ana's recent experiences in Mexico City.",
      "choices": [
        "Ana's recent experiences in Mexico City.",
        "Luis's new job in Mexico City.",
        "A new restaurant in Mexico City.",
        "Ana's family visit to Mexico City."
      ],
      "conceptIds": [
        "present-perfect"
      ],
      "rule": "Identify the overall focus of the conversation."
    },
    "detail": {
      "prompt": "What happened to Ana's phone during the event?",
      "answer": "It got scratched.",
      "choices": [
        "It got scratched.",
        "It broke completely.",
        "It was lost.",
        "It was stolen."
      ],
      "conceptIds": [
        "accidental-se"
      ],
      "rule": "Pay attention to specific events mentioned in the conversation."
    },
    "inference": {
      "prompt": "What can be inferred about Ana's attitude towards her business?",
      "answer": "She likes it but is cautious about stress.",
      "choices": [
        "She likes it but is cautious about stress.",
        "She wants to quit it completely.",
        "She is not very interested in it.",
        "She finds it too easy."
      ],
      "conceptIds": [
        "conditional",
        "aunque-indicative"
      ],
      "rule": "Consider Ana's reasons and concerns related to her business."
    },
    "ear": {
      "prompt": "Select the line you hear.",
      "answer": "Ayer tuve un evento y salió muy bien, aunque se me cayó el celular.",
      "choices": [
        "Ayer tuve un evento y salió muy bien, aunque se me cayó el celular.",
        "Ayer tuve un evento y el celular se rompió completamente.",
        "Ayer se me cayó el celular y no salió bien el evento.",
        "Ayer tuve un evento y el celular se perdió."
      ],
      "conceptIds": [
        "salir",
        "accidental-se"
      ],
      "rule": "Listen for specific words and phrases.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Ana say about her phone?",
      "answer": "Yesterday I had an event and it went very well, although I dropped my phone.",
      "choices": [
        "Yesterday I had an event and it went very well, although I dropped my phone.",
        "Because I lost my phone.",
        "If I found my phone.",
        "Where I left my phone."
      ],
      "conceptIds": [
        "accidental-se"
      ],
      "rule": "Identify the meaning of Ana's statement about her phone.",
      "line": 4
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "present-perfect"
      ],
      "rule": "Listen and write the complete sentence."
    }
  },
  "46": {
    "setup": "In a Mexico City park, Carlos and Ana discuss plans for an event.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si el clima fuera más predecible, podríamos planear el evento al aire libre.",
        "en": "If the weather were more predictable, we could plan the event outdoors."
      },
      {
        "speaker": "b",
        "es": "Sí, pero no es que quiera arriesgarme con la lluvia.",
        "en": "Yes, but it's not that I want to risk it with the rain."
      },
      {
        "speaker": "a",
        "es": "Ojalá tuviéramos más opciones de recintos.",
        "en": "I wish we had more venue options."
      },
      {
        "speaker": "b",
        "es": "Si encontráramos un lugar cubierto, estaría más tranquila.",
        "en": "If we found a covered place, I would be more at ease."
      },
      {
        "speaker": "a",
        "es": "También podríamos rentar carpas, como si fuera un festival.",
        "en": "We could also rent tents, as if it were a festival."
      },
      {
        "speaker": "b",
        "es": "Eso suena divertido. Si tuviera más presupuesto, lo consideraría.",
        "en": "That sounds fun. If I had more budget, I would consider it."
      },
      {
        "speaker": "a",
        "es": "Bueno, si necesitas ayuda con cualquier cosa, dímelo.",
        "en": "Well, if you need help with anything, let me know."
      },
      {
        "speaker": "b",
        "es": "Gracias, Carlos. Si todo sale bien, será un gran evento.",
        "en": "Thanks, Carlos. If everything goes well, it will be a great event."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana discussing?",
      "answer": "Planning an event with uncertainties about the weather.",
      "choices": [
        "A trip to the beach.",
        "Planning an event with uncertainties about the weather.",
        "Choosing a restaurant for dinner.",
        "Organizing a work meeting."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "no-es-que",
        "ojala",
        "conditional"
      ],
      "rule": "Identify the main topic of their discussion."
    },
    "detail": {
      "prompt": "What would make Ana feel more at ease?",
      "answer": "Finding a covered place for the event.",
      "choices": [
        "Finding a covered place for the event.",
        "Having more budget.",
        "Knowing the weather forecast.",
        "Having more venue options."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ],
      "rule": "Look for what Ana specifically mentions would ease her worries."
    },
    "inference": {
      "prompt": "Why might Ana be hesitant about an outdoor event?",
      "answer": "She is concerned about the risk of rain.",
      "choices": [
        "She is concerned about the risk of rain.",
        "She prefers indoor venues.",
        "She thinks outdoor events are too costly.",
        "She doesn't like festivals."
      ],
      "conceptIds": [
        "no-es-que",
        "conditional"
      ],
      "rule": "Use Ana's line to infer her concerns about the weather."
    },
    "ear": {
      "prompt": "Select the line you hear.",
      "answer": "Si encontráramos un lugar cubierto, estaría más tranquila.",
      "choices": [
        "Si encontráramos un lugar cubierto, estaría más tranquila.",
        "Si el clima fuera más predecible, podríamos planear el evento al aire libre.",
        "Ojalá tuviéramos más opciones de recintos.",
        "Bueno, si necesitas ayuda con cualquier cosa, dímelo."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ],
      "rule": "Focus on the specific line being played.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does \"Si el clima fuera más predecible, podríamos planear el evento al aire libre\" mean?",
      "answer": "If the weather were more predictable, we could plan the event outdoors.",
      "choices": [
        "If we had more budget, we could rent a bigger venue.",
        "If the weather were more predictable, we could plan the event outdoors.",
        "If we found a covered place, it would be safer.",
        "If we had more venue options, it would be easier."
      ],
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ],
      "rule": "Translate the Spanish line into English.",
      "line": 0
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "si-imperfect-subjunctive",
        "conditional"
      ],
      "rule": "Write down the Spanish you hear."
    }
  },
  "47": {
    "setup": "Sarah and Carlos are discussing a missed opportunity in a café.",
    "speakers": {
      "a": {
        "name": "Sarah",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si hubiera sabido que tenías boletos para el concierto, me habría organizado mejor.",
        "en": "If I had known you had tickets for the concert, I would have organized myself better."
      },
      {
        "speaker": "b",
        "es": "Lo siento, no te avisé a tiempo. Pensé que ya lo sabías.",
        "en": "Sorry, I didn't tell you in time. I thought you already knew."
      },
      {
        "speaker": "a",
        "es": "No te preocupes. No me di cuenta a tiempo de que era este fin de semana.",
        "en": "Don't worry. I didn't realize in time that it was this weekend."
      },
      {
        "speaker": "b",
        "es": "Habría sido genial ir juntos, ¿verdad?",
        "en": "It would have been great to go together, right?"
      },
      {
        "speaker": "a",
        "es": "Sí, definitivamente. Habría llamado antes para confirmar.",
        "en": "Yes, definitely. I would have called earlier to confirm."
      },
      {
        "speaker": "b",
        "es": "Bueno, para la próxima vez nos organizamos mejor.",
        "en": "Well, next time we'll organize better."
      },
      {
        "speaker": "a",
        "es": "Sí, la próxima vez no me lo pierdo.",
        "en": "Yes, next time I won't miss it."
      },
      {
        "speaker": "b",
        "es": "Perfecto, así será más divertido.",
        "en": "Perfect, that way it will be more fun."
      }
    ],
    "gist": {
      "prompt": "What are Sarah and Carlos discussing?",
      "answer": "They are discussing missing a concert because of a lack of communication.",
      "choices": [
        "They are discussing missing a concert because of a lack of communication.",
        "They are discussing a concert they missed.",
        "They are arguing about a misunderstanding.",
        "They are talking about a restaurant reservation."
      ],
      "conceptIds": [
        "conditional-perfect",
        "darse-cuenta"
      ],
      "rule": "Focus on the main topic of the conversation."
    },
    "detail": {
      "prompt": "Why didn't Sarah go to the concert?",
      "answer": "She didn't realize it was this weekend.",
      "choices": [
        "She didn't want to go.",
        "She couldn't get tickets.",
        "She didn't realize it was this weekend.",
        "She was sick."
      ],
      "conceptIds": [
        "darse-cuenta"
      ],
      "rule": "Look for specific reasons mentioned by Sarah."
    },
    "inference": {
      "prompt": "What could have prevented the misunderstanding?",
      "answer": "If Carlos had informed Sarah earlier.",
      "choices": [
        "If Sarah had checked her calendar.",
        "If Carlos had informed Sarah earlier.",
        "If they had both gone to the café.",
        "If the concert was next weekend."
      ],
      "conceptIds": [
        "conditional-perfect",
        "pronoun-habria"
      ],
      "rule": "Consider what action could have changed the outcome."
    },
    "ear": {
      "prompt": "What does Sarah say about the weekend event?",
      "answer": "No te preocupes. No me di cuenta a tiempo de que era este fin de semana.",
      "choices": [
        "No te preocupes. No me di cuenta a tiempo de que era este fin de semana.",
        "No me di cuenta de que era el próximo mes.",
        "Me di cuenta a tiempo de que era este fin de semana.",
        "Me di cuenta de que era el próximo mes."
      ],
      "conceptIds": [
        "darse-cuenta"
      ],
      "rule": "Listen for what Sarah didn't realize in time.",
      "line": 2
    },
    "meaning": {
      "prompt": "Translate: Si hubiera sabido que tenías boletos para el concierto, me habría organizado mejor.",
      "answer": "If I had known you had tickets for the concert, I would have organized myself better.",
      "choices": [
        "If I had tickets for the concert, I would have gone.",
        "If I had known you had tickets for the concert, I would have organized myself better.",
        "If I had known you were coming, I would have stayed.",
        "If I had bought tickets, I would have told you."
      ],
      "conceptIds": [
        "conditional-perfect",
        "pronoun-habria"
      ],
      "rule": "Look for the line about tickets and organization.",
      "line": 0
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "future-in-the-past"
      ],
      "rule": "This line uses 'pensé que' to express a past expectation."
    }
  },
  "48": {
    "setup": "In a Mexico City office, two colleagues discuss a potential business merger.",
    "speakers": {
      "a": {
        "name": "Javier",
        "voice": "coral"
      },
      "b": {
        "name": "Sofía",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Por un lado, unirnos a ellos nos daría una ventaja competitiva.",
        "en": "On one hand, joining them would give us a competitive advantage."
      },
      {
        "speaker": "b",
        "es": "Por otro, podríamos perder nuestra identidad de marca.",
        "en": "On the other, we could lose our brand identity."
      },
      {
        "speaker": "a",
        "es": "Dicho esto, ellos tienen una red de distribución impresionante.",
        "en": "That said, they have an impressive distribution network."
      },
      {
        "speaker": "b",
        "es": "Aun así, no me sentiría cómoda sin una cláusula de salida.",
        "en": "Even so, I wouldn't feel comfortable without an exit clause."
      },
      {
        "speaker": "a",
        "es": "Entiendo, vale la pena solo si aseguramos nuestra independencia.",
        "en": "I understand, it's worth it only if we ensure our independence."
      },
      {
        "speaker": "b",
        "es": "Entonces, ¿deberíamos proponer esa condición en las negociaciones?",
        "en": "So, should we propose that condition in the negotiations?"
      },
      {
        "speaker": "a",
        "es": "Sí, es crucial para proteger nuestros intereses a largo plazo.",
        "en": "Yes, it's crucial to protect our long-term interests."
      },
      {
        "speaker": "b",
        "es": "Perfecto, prepararé un borrador con esas condiciones.",
        "en": "Perfect, I'll prepare a draft with those conditions."
      }
    ],
    "gist": {
      "prompt": "What are Javier and Sofía discussing?",
      "answer": "A potential business merger and its conditions.",
      "choices": [
        "A new marketing strategy",
        "A potential business merger and its conditions.",
        "Office space relocation",
        "Hiring new employees"
      ],
      "conceptIds": [
        "clausula-de-salida"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "Why is Sofía uncomfortable with the merger?",
      "answer": "She wouldn't feel comfortable without an exit clause.",
      "choices": [
        "She wouldn't feel comfortable without an exit clause.",
        "She dislikes the other company's management.",
        "She prefers to delay the decision.",
        "She is worried about financial risks."
      ],
      "conceptIds": [
        "clausula-de-salida"
      ],
      "rule": "Look for Sofía's specific concern."
    },
    "inference": {
      "prompt": "What condition do both agree is necessary for the merger?",
      "answer": "Ensuring independence is crucial.",
      "choices": [
        "Reducing costs",
        "Ensuring independence is crucial.",
        "Expanding the workforce",
        "Improving technology"
      ],
      "conceptIds": [
        "vale-la-pena"
      ],
      "rule": "Understand the condition they both find important."
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Aun así, no me sentiría cómoda sin una cláusula de salida.",
      "choices": [
        "Aun así, no me sentiría cómoda sin una cláusula de salida.",
        "Por un lado, unirnos a ellos nos daría una ventaja competitiva.",
        "Dicho esto, ellos tienen una red de distribución impresionante.",
        "Entonces, ¿deberíamos proponer esa condición en las negociaciones?"
      ],
      "conceptIds": [
        "aun-asi",
        "clausula-de-salida"
      ],
      "rule": "Match the heard Spanish sentence.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does \"Vale la pena solo si aseguramos nuestra independencia.\" mean?",
      "answer": "I understand, it's worth it only if we ensure our independence.",
      "choices": [
        "I understand, it's worth it only if we ensure our independence.",
        "It's valuable if we collaborate closely.",
        "It's worthwhile if we reduce costs.",
        "It's beneficial if we expand quickly."
      ],
      "conceptIds": [
        "vale-la-pena"
      ],
      "rule": "Translate the Spanish sentence to English.",
      "line": 4
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "clausula-de-salida"
      ],
      "rule": "Write the Spanish sentence as you hear it."
    }
  },
  "49": {
    "setup": "In a Mexico City cafe, two friends discuss their mutual friend's behavior under stress.",
    "speakers": {
      "a": {
        "name": "Carlos",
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
        "es": "No es que sea malo, pero Pedro se cierra cuando hay presión.",
        "en": "It's not that he's bad, but Pedro shuts down when there's pressure."
      },
      {
        "speaker": "b",
        "es": "Sí, tiende a dudar mucho antes de tomar una decisión.",
        "en": "Yes, he tends to hesitate a lot before making a decision."
      },
      {
        "speaker": "a",
        "es": "Luego decide de golpe y a veces no es lo mejor.",
        "en": "Then he decides all at once and sometimes it's not the best."
      },
      {
        "speaker": "b",
        "es": "A mí me pasa al revés, me acelero y después me arrepiento.",
        "en": "I'm the opposite, I speed up and then I regret it."
      },
      {
        "speaker": "a",
        "es": "Eso puede ser complicado también, ¿no crees?",
        "en": "That can be complicated too, don't you think?"
      },
      {
        "speaker": "b",
        "es": "Sí, cada uno tiene su manera de reaccionar.",
        "en": "Yes, everyone has their own way of reacting."
      },
      {
        "speaker": "a",
        "es": "Quizás podríamos ayudar a Pedro a manejar mejor la presión.",
        "en": "Maybe we could help Pedro handle pressure better."
      },
      {
        "speaker": "b",
        "es": "Buena idea, podríamos platicar con él sobre eso.",
        "en": "Good idea, we could talk to him about it."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Luis discussing about Pedro?",
      "answer": "They are discussing how Pedro reacts under pressure.",
      "choices": [
        "They are discussing Pedro's hobbies.",
        "They are discussing how Pedro reacts under pressure.",
        "They are planning a surprise party for Pedro.",
        "They are talking about Pedro's new job."
      ],
      "conceptIds": [
        "cerrarse"
      ],
      "rule": "Look for lines about Pedro's behavior when stressed."
    },
    "detail": {
      "prompt": "What does Luis say happens when he speeds up?",
      "answer": "He regrets it.",
      "choices": [
        "He enjoys it.",
        "He feels accomplished.",
        "He regrets it.",
        "He becomes more productive."
      ],
      "conceptIds": [
        "arrepentirse"
      ],
      "rule": "Find where Luis talks about his own reaction compared to Pedro."
    },
    "inference": {
      "prompt": "Why might Carlos and Luis want to talk to Pedro?",
      "answer": "To help him handle pressure better.",
      "choices": [
        "To invite him to a party.",
        "To help him handle pressure better.",
        "To discuss a work project.",
        "To plan a vacation."
      ],
      "conceptIds": [
        "cerrarse"
      ],
      "rule": "Consider their concern for Pedro's reaction to pressure."
    },
    "ear": {
      "prompt": "Which line mentions Pedro's reaction to pressure?",
      "answer": "No es que sea malo, pero Pedro se cierra cuando hay presión.",
      "choices": [
        "No es que sea malo, pero Pedro se cierra cuando hay presión.",
        "Eso puede ser complicado también, ¿no crees?",
        "Buena idea, podríamos platicar con él sobre eso.",
        "Quizás podríamos ayudar a Pedro a manejar mejor la presión."
      ],
      "conceptIds": [
        "cerrarse"
      ],
      "rule": "Look for the line describing Pedro's behavior when stressed.",
      "line": 0
    },
    "meaning": {
      "prompt": "Translate to English: \"A mí me pasa al revés, me acelero y después me arrepiento.\"",
      "answer": "I'm the opposite, I speed up and then I regret it.",
      "choices": [
        "I'm the opposite, I speed up and then I regret it.",
        "I'm the same, I slow down and then I regret it.",
        "I'm the opposite, I hesitate and then I'm happy.",
        "I'm the same, I hesitate and then I regret it."
      ],
      "conceptIds": [
        "arrepentirse",
        "al-reves"
      ],
      "rule": "Choose the translation that matches Luis's description of his reaction.",
      "line": 3
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "cerrarse"
      ],
      "rule": "Select the line where they consider helping Pedro."
    }
  },
  "50": {
    "setup": "In a Mexico City office, two colleagues discuss a client's request.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ana, me dijo que el cliente pidió que llamara hoy.",
        "en": "Ana, he told me the client asked me to call today."
      },
      {
        "speaker": "b",
        "es": "¿Y le preguntaste si podía esperar hasta mañana?",
        "en": "And did you ask him if he could wait until tomorrow?"
      },
      {
        "speaker": "a",
        "es": "Sí, pero me contestó que lo necesitaba hoy mismo.",
        "en": "Yes, but he told me he needed it today."
      },
      {
        "speaker": "b",
        "es": "Bueno, entonces según él, es urgente.",
        "en": "Well, then according to him, it's urgent."
      },
      {
        "speaker": "a",
        "es": "¿Podrías ayudarme a confirmar por escrito?",
        "en": "Could you help me confirm in writing?"
      },
      {
        "speaker": "b",
        "es": "Claro, le diré que lo haremos esta tarde.",
        "en": "Sure, I'll tell him we'll do it this afternoon."
      },
      {
        "speaker": "a",
        "es": "Gracias, así nos evitamos problemas luego.",
        "en": "Thanks, that way we avoid problems later."
      },
      {
        "speaker": "b",
        "es": "De nada, es mejor dejar todo claro desde ahorita.",
        "en": "You're welcome, it's better to make everything clear right now."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Ana discussing?",
      "answer": "A client's urgent request and how to respond to it.",
      "choices": [
        "A client's urgent request and how to respond to it.",
        "A new project proposal and its challenges.",
        "An office party and its preparations.",
        "A technical issue with the office computers."
      ],
      "conceptIds": [
        "segun"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "What did the client request according to Carlos?",
      "answer": "The client asked Carlos to call today.",
      "choices": [
        "The client asked Carlos to call today.",
        "The client asked for a meeting tomorrow.",
        "The client wanted a written report.",
        "The client needed a document translated."
      ],
      "conceptIds": [
        "dijo-que",
        "pidio-que"
      ],
      "rule": "Focus on what Carlos reported about the client's request."
    },
    "inference": {
      "prompt": "Why is Ana agreeing to help Carlos?",
      "answer": "To avoid problems later by confirming the task in writing.",
      "choices": [
        "To avoid problems later by confirming the task in writing.",
        "Because she has nothing else to do.",
        "To prove she can handle urgent tasks.",
        "Because she knows the client personally."
      ],
      "conceptIds": [
        "contestar"
      ],
      "rule": "Consider Ana's motivation based on their conversation."
    },
    "ear": {
      "prompt": "Select the line you hear.",
      "answer": "Sí, pero me contestó que lo necesitaba hoy mismo.",
      "choices": [
        "Sí, pero me contestó que lo necesitaba hoy mismo.",
        "Sí, pero me dijo que lo necesitaba después.",
        "Sí, pero me contestó que lo necesitaba mañana.",
        "Sí, pero me dijo que lo necesitaba ahora."
      ],
      "conceptIds": [
        "contestar"
      ],
      "rule": "Focus on the specific details of the response.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does \"Bueno, entonces según él, es urgente.\" mean?",
      "answer": "Well, then according to him, it's urgent.",
      "choices": [
        "Well, then according to him, it's urgent.",
        "Good, so he thinks it's not urgent.",
        "Sure, then he said it's not important.",
        "Okay, then it's his turn to decide."
      ],
      "conceptIds": [
        "segun"
      ],
      "rule": "Translate the line into English.",
      "line": 3
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "contestar"
      ],
      "rule": "Write down the Spanish line you hear."
    }
  },
  "51": {
    "setup": "In a Mexico City coffee shop, two friends discuss a recent political debate.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Lucía",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Entiendo el argumento, pero aun así no me convence completamente.",
        "en": "I understand the argument, but even so, it doesn't completely convince me."
      },
      {
        "speaker": "b",
        "es": "¿Por qué no te convence? Me pareció bastante sólido.",
        "en": "Why doesn't it convince you? It seemed quite solid to me."
      },
      {
        "speaker": "a",
        "es": "Pues, tiene razón en algunos puntos, pero donde no coincido es en la solución que propone.",
        "en": "Well, he's right about some points, but where I don't agree is on the solution he proposes."
      },
      {
        "speaker": "b",
        "es": "Entiendo. A veces se puede reconocer el problema sin aceptar esa salida.",
        "en": "I understand. Sometimes you can recognize the problem without accepting that way out."
      },
      {
        "speaker": "a",
        "es": "Exacto, es importante considerar alternativas.",
        "en": "Exactly, it's important to consider alternatives."
      },
      {
        "speaker": "b",
        "es": "Sí, pero muchas veces las alternativas no son tan claras.",
        "en": "Yes, but many times the alternatives aren't so clear."
      },
      {
        "speaker": "a",
        "es": "Es verdad, pero creo que debemos seguir buscando otras opciones.",
        "en": "That's true, but I think we should keep looking for other options."
      },
      {
        "speaker": "b",
        "es": "Estoy de acuerdo, siempre hay espacio para mejorar.",
        "en": "I agree, there's always room for improvement."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of the conversation?",
      "answer": "Discussing a recent political debate and their differing opinions on it.",
      "choices": [
        "Discussing a recent political debate and their differing opinions on it.",
        "Planning a trip together.",
        "Talking about a new movie they watched.",
        "Discussing their favorite books."
      ],
      "conceptIds": [
        "entender-argumento",
        "donde-no-coincido"
      ],
      "rule": "Summarize the overall topic being discussed."
    },
    "detail": {
      "prompt": "What does Carlos not agree with?",
      "answer": "The solution proposed in the debate.",
      "choices": [
        "The solution proposed in the debate.",
        "The entire argument.",
        "The cost mentioned in the debate.",
        "The speaker's background."
      ],
      "conceptIds": [
        "donde-no-coincido"
      ],
      "rule": "Identify the specific point of disagreement mentioned."
    },
    "inference": {
      "prompt": "What might Carlos and Lucía do next based on their conversation?",
      "answer": "Continue discussing to find other solutions or alternatives.",
      "choices": [
        "Continue discussing to find other solutions or alternatives.",
        "End the conversation and leave the coffee shop.",
        "Decide to switch the topic to something else.",
        "Agree to disagree and not discuss further."
      ],
      "conceptIds": [
        "donde-no-coincido",
        "reconocer"
      ],
      "rule": "Consider their inclination to explore more options."
    },
    "ear": {
      "prompt": "What does Carlos say in Spanish about understanding the argument?",
      "answer": "Entiendo el argumento, pero aun así no me convence completamente.",
      "choices": [
        "Entiendo el argumento, pero aun así no me convence completamente.",
        "Entiendo el problema, pero aun así no me convence.",
        "Entiendo el argumento, pero no me convence completamente.",
        "Entiendo el argumento, aun así no me convence."
      ],
      "conceptIds": [
        "entender-argumento",
        "aun-asi"
      ],
      "rule": "Focus on Carlos' initial reaction to understanding the argument.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Carlos mean when he says: \"Entiendo el argumento, pero aun así no me convence completamente.\"?",
      "answer": "I understand the argument, but even so, it doesn't completely convince me.",
      "choices": [
        "I understand the argument, but even so, it doesn't completely convince me.",
        "I understand the argument, but I completely disagree.",
        "I don't understand the argument, but it convinces me.",
        "I fully agree with the argument."
      ],
      "conceptIds": [
        "entender-argumento",
        "aun-asi"
      ],
      "rule": "Translate Carlos' expression of understanding and lingering doubt.",
      "line": 0
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "reconocer"
      ],
      "rule": "Listen for acknowledgment of a problem without accepting the proposed solution."
    }
  },
  "52": {
    "setup": "Arturo and Laura are discussing their plans to avoid rush hour traffic in Mexico City.",
    "speakers": {
      "a": {
        "name": "Arturo",
        "voice": "coral"
      },
      "b": {
        "name": "Laura",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Vamos a salir ahorita o prefieres quedarte en el tráfico eterno?",
        "en": "Are we leaving now or do you prefer to stay in eternal traffic?"
      },
      {
        "speaker": "b",
        "es": "Sí, claro, qué relax quedarse aquí, ¿no?",
        "en": "Yes, of course, so relaxing to stay here, right?"
      },
      {
        "speaker": "a",
        "es": "Era broma, no te preocupes.",
        "en": "It was a joke, don't worry."
      },
      {
        "speaker": "b",
        "es": "Ya, ya entendí. Pero, en serio, ¿a qué hora salimos?",
        "en": "Okay, I got it. But, seriously, what time are we leaving?"
      },
      {
        "speaker": "a",
        "es": "Salimos a las ocho o llegamos a la una, tú decides.",
        "en": "We leave at eight or we arrive at one, you decide."
      },
      {
        "speaker": "b",
        "es": "No, en serio, mejor salimos temprano.",
        "en": "No, seriously, better to leave early."
      },
      {
        "speaker": "a",
        "es": "Perfecto, entonces nos vemos en el coche a las ocho.",
        "en": "Perfect, then I'll see you in the car at eight."
      },
      {
        "speaker": "b",
        "es": "Listo, hasta entonces.",
        "en": "Alright, see you then."
      }
    ],
    "gist": {
      "prompt": "What are Arturo and Laura discussing?",
      "answer": "Their plans to avoid rush hour traffic.",
      "choices": [
        "Their plans to avoid rush hour traffic.",
        "The best places to visit in the city.",
        "A new movie they want to watch.",
        "Their favorite restaurants."
      ],
      "conceptIds": [
        "salir-leave"
      ],
      "rule": "Focus on the main topic of the conversation."
    },
    "detail": {
      "prompt": "What is Laura's response to Arturo's joke about staying in traffic?",
      "answer": "Sí, claro, qué relax quedarse aquí, ¿no?",
      "choices": [
        "Sí, claro, qué relax quedarse aquí, ¿no?",
        "Era broma, no te preocupes.",
        "Perfecto, entonces nos vemos en el coche a las ocho.",
        "No, en serio, mejor salimos temprano."
      ],
      "conceptIds": [
        "que-relax"
      ],
      "rule": "Look for her sarcastic reply to the joke."
    },
    "inference": {
      "prompt": "Why does Arturo suggest leaving at eight or arriving at one?",
      "answer": "To avoid traffic delays.",
      "choices": [
        "To avoid traffic delays.",
        "Because he likes driving at night.",
        "To have more time to pack.",
        "Because Laura prefers arriving late."
      ],
      "conceptIds": [
        "salir-leave"
      ],
      "rule": "Consider the context of avoiding traffic."
    },
    "ear": {
      "prompt": "What does Laura say after Arturo's joke?",
      "answer": "Ya, ya entendí. Pero, en serio, ¿a qué hora salimos?",
      "choices": [
        "Ya, ya entendí. Pero, en serio, ¿a qué hora salimos?",
        "Era broma, no te preocupes.",
        "Salimos a las ocho o llegamos a la una, tú decides.",
        "Perfecto, entonces nos vemos en el coche a las ocho."
      ],
      "conceptIds": [
        "ya-entendi"
      ],
      "rule": "Listen for her acknowledgment and serious question.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does Arturo mean when he says \"Era broma, no te preocupes.\"?",
      "answer": "It was a joke, don't worry.",
      "choices": [
        "It was a joke, don't worry.",
        "Let's leave now, no worries.",
        "The traffic is not a problem.",
        "I'm serious, let's not worry."
      ],
      "conceptIds": [
        "era-broma"
      ],
      "rule": "Identify his intention to clarify his previous statement.",
      "line": 2
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "no-en-serio"
      ],
      "rule": "This line emphasizes the need to leave early."
    }
  },
  "53": {
    "setup": "In a Mexico City office, Marta explains to Juan how to handle different registers.",
    "speakers": {
      "a": {
        "name": "Marta",
        "voice": "coral"
      },
      "b": {
        "name": "Juan",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Cuando hablas con amigos, puedes decir: está cañón, pero sale.",
        "en": "When you talk to friends, you can say: it's rough, but ok."
      },
      {
        "speaker": "b",
        "es": "¿Y con un cliente?",
        "en": "And with a client?"
      },
      {
        "speaker": "a",
        "es": "El traslado está complicado, prefiero confirmar la hora.",
        "en": "The transfer is complicated, I'd rather confirm the time."
      },
      {
        "speaker": "b",
        "es": "Entonces, ¿es el mismo hecho, otro registro?",
        "en": "So, is it the same fact, different register?"
      },
      {
        "speaker": "a",
        "es": "Sí, exactamente, no se los mezcles.",
        "en": "Yes, exactly, don't mix them."
      },
      {
        "speaker": "b",
        "es": "¿Algo más que deba saber?",
        "en": "Anything else I should know?"
      },
      {
        "speaker": "a",
        "es": "Con gusto lo reviso si tienes dudas.",
        "en": "I'll gladly look it over if you have questions."
      },
      {
        "speaker": "b",
        "es": "Gracias, quedo al pendiente de tus comentarios.",
        "en": "Thanks, I'll keep an eye on your comments."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Marta and Juan's conversation?",
      "answer": "How to use different registers with friends and clients.",
      "choices": [
        "How to use different registers with friends and clients.",
        "Planning a meeting time with a client.",
        "Discussing a complicated transfer process.",
        "Reviewing a document for errors."
      ],
      "conceptIds": [
        "register"
      ],
      "rule": "Identify the main focus of the conversation."
    },
    "detail": {
      "prompt": "What example does Marta use for talking to friends?",
      "answer": "Está cañón, pero sale.",
      "choices": [
        "El traslado está complicado.",
        "Prefiero confirmar la hora.",
        "Está cañón, pero sale.",
        "Con gusto lo reviso."
      ],
      "conceptIds": [
        "canon",
        "sale"
      ],
      "rule": "Look for what Marta says specifically for friends."
    },
    "inference": {
      "prompt": "Why does Juan ask if it's the same fact, different register?",
      "answer": "He wants to confirm the concept of adjusting language for different audiences.",
      "choices": [
        "He wants to confirm the concept of adjusting language for different audiences.",
        "He is confused about the examples Marta gave.",
        "He has never heard of using different registers.",
        "He thinks the idea is unnecessary."
      ],
      "conceptIds": [
        "register"
      ],
      "rule": "Consider Juan's understanding of using different registers."
    },
    "ear": {
      "prompt": "Which Spanish line did you hear?",
      "answer": "Sí, exactamente, no se los mezcles.",
      "choices": [
        "Sí, exactamente, no se los mezcles.",
        "El traslado está complicado, prefiero confirmar la hora.",
        "Gracias, quedo al pendiente de tus comentarios.",
        "Con gusto lo reviso si tienes dudas."
      ],
      "conceptIds": [
        "register",
        "object-pronouns"
      ],
      "rule": "Match the heard line with the correct Spanish sentence.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Marta mean by 'Con gusto lo reviso si tienes dudas'?",
      "answer": "I'll gladly look it over if you have questions.",
      "choices": [
        "I'll gladly look it over if you have questions.",
        "Don't mix them up if you're unsure.",
        "The transfer is complicated, confirm the time.",
        "It's rough, but ok."
      ],
      "conceptIds": [
        "quedo-al-pendiente"
      ],
      "rule": "Find the English meaning of Marta's offer.",
      "line": 6
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "register"
      ],
      "rule": "Write down the line to understand register differences."
    }
  },
  "54": {
    "setup": "In a Mexico City cafe, Diego and Laura talk about Diego's morning commute.",
    "speakers": {
      "a": {
        "name": "Diego",
        "voice": "coral"
      },
      "b": {
        "name": "Laura",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Esta mañana fue un caos, Laura.",
        "en": "This morning was chaos, Laura."
      },
      {
        "speaker": "b",
        "es": "¿Qué pasó? Cuéntame.",
        "en": "What happened? Tell me."
      },
      {
        "speaker": "a",
        "es": "El camión se tardó mucho y cuando llegué, ya se habían ido.",
        "en": "The bus took forever and when I arrived, they had already left."
      },
      {
        "speaker": "b",
        "es": "¡Qué mala suerte! ¿Intentaste marcarles?",
        "en": "What bad luck! Did you try to call them?"
      },
      {
        "speaker": "a",
        "es": "Sí, les marqué y no contestaron.",
        "en": "Yes, I called them and they didn't answer."
      },
      {
        "speaker": "b",
        "es": "¿Entonces qué hiciste?",
        "en": "So what did you do?"
      },
      {
        "speaker": "a",
        "es": "Me fui caminando al centro y compré un café para calmarme.",
        "en": "I walked to the center and bought a coffee to calm down."
      },
      {
        "speaker": "b",
        "es": "Al menos no estabas enojado.",
        "en": "At least you weren't angry."
      },
      {
        "speaker": "a",
        "es": "No, solo estaba hambriento y un poco frustrado.",
        "en": "No, I was just hungry and a bit frustrated."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Diego and Laura's conversation?",
      "answer": "Diego's chaotic morning commute.",
      "choices": [
        "Diego's chaotic morning commute.",
        "Laura's plans for the day.",
        "A new cafe they discovered.",
        "An upcoming trip."
      ],
      "conceptIds": [
        "se-tardo",
        "past-perfect",
        "marcar"
      ],
      "rule": "Identify the central topic discussed."
    },
    "detail": {
      "prompt": "What did Diego do after the bus took forever and he couldn't reach anyone by phone?",
      "answer": "He walked to the center and bought a coffee.",
      "choices": [
        "He went back home.",
        "He took another bus.",
        "He walked to the center and bought a coffee.",
        "He waited at the bus stop."
      ],
      "conceptIds": [
        "irse-caminando"
      ],
      "rule": "Focus on actions Diego took after the bus delay."
    },
    "inference": {
      "prompt": "Why did Diego buy a coffee after his chaotic morning?",
      "answer": "To calm down after feeling hungry and frustrated.",
      "choices": [
        "To calm down after feeling hungry and frustrated.",
        "To meet someone for a chat.",
        "To try a new flavor.",
        "To get some energy for work."
      ],
      "conceptIds": [
        "tener-hambre"
      ],
      "rule": "Infer Diego's reason based on his emotions shared."
    },
    "ear": {
      "prompt": "Select the exact line you heard.",
      "answer": "Sí, les marqué y no contestaron.",
      "choices": [
        "Sí, les marqué y no contestaron.",
        "El camión se tardó mucho y cuando llegué, ya se habían ido.",
        "Me fui caminando al centro y compré un café para calmarme.",
        "No, solo estaba hambriento y un poco frustrado."
      ],
      "conceptIds": [
        "marcar",
        "contestar"
      ],
      "rule": "Match audio to written Spanish.",
      "line": 4
    },
    "meaning": {
      "prompt": "What is the English translation of 'Me fui caminando al centro y compré un café para calmarme.'?",
      "answer": "I walked to the center and bought a coffee to calm down.",
      "choices": [
        "I went back home and ate breakfast.",
        "I called them and waited at the stop.",
        "I walked to the center and bought a coffee to calm down.",
        "I took another bus to the center."
      ],
      "conceptIds": [
        "irse-caminando"
      ],
      "rule": "Match Spanish to English meaning.",
      "line": 6
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "enojarse"
      ],
      "rule": "Write the line you hear."
    }
  },
  "55": {
    "setup": "In a Mexico City cafe, two friends discuss a funny storytelling incident.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Había dicho que no iba a hablar en la reunión.",
        "en": "I had said I wasn't going to speak at the meeting."
      },
      {
        "speaker": "b",
        "es": "¿Y qué pasó? ¿Al final hablaste?",
        "en": "And what happened? Did you speak in the end?"
      },
      {
        "speaker": "a",
        "es": "Sí, a la mitad conté la historia de cuando se nos fue la luz.",
        "en": "Yes, halfway through I told the story of when the power went out on us."
      },
      {
        "speaker": "b",
        "es": "¡No me digas! ¿Cómo reaccionaron todos?",
        "en": "No way! How did everyone react?"
      },
      {
        "speaker": "a",
        "es": "Para entonces ya se reían de lo que pasaba.",
        "en": "By then they were already laughing at what was happening."
      },
      {
        "speaker": "b",
        "es": "¡Qué bien! A veces las cosas salen mejor sin plan.",
        "en": "How great! Sometimes things turn out better without a plan."
      },
      {
        "speaker": "a",
        "es": "Exacto, si lo hubiera planeado, no habría salido tan bien.",
        "en": "Exactly, if I had planned it, it wouldn't have turned out so well."
      },
      {
        "speaker": "b",
        "es": "Eso demuestra que improvisar puede ser la mejor opción.",
        "en": "That shows that improvising can be the best option."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Carlos and Ana's conversation?",
      "answer": "A funny storytelling incident at a meeting.",
      "choices": [
        "A funny storytelling incident at a meeting.",
        "A power outage in the city.",
        "Planning for a future event.",
        "A recent vacation experience."
      ],
      "conceptIds": [
        "preterite",
        "imperfect"
      ],
      "rule": "Identify the main subject of the conversation."
    },
    "detail": {
      "prompt": "What did Carlos initially say about speaking at the meeting?",
      "answer": "He said he wasn't going to speak.",
      "choices": [
        "He said he wasn't going to speak.",
        "He was eager to speak.",
        "He planned to tell a story.",
        "He was prepared to improvise."
      ],
      "conceptIds": [
        "past-perfect",
        "future-in-the-past"
      ],
      "rule": "Check Carlos's initial plan about speaking."
    },
    "inference": {
      "prompt": "How did Carlos feel about the outcome of his storytelling?",
      "answer": "He felt it turned out well without a plan.",
      "choices": [
        "He felt it turned out well without a plan.",
        "He regretted not planning it.",
        "He wished he hadn't spoken.",
        "He thought it was a disaster."
      ],
      "conceptIds": [
        "conditional-perfect",
        "salir"
      ],
      "rule": "Consider Carlos's reflection on the event."
    },
    "ear": {
      "prompt": "What does Carlos say about the power outage story?",
      "answer": "Sí, a la mitad conté la historia de cuando se nos fue la luz.",
      "choices": [
        "Sí, a la mitad conté la historia de cuando se nos fue la luz.",
        "Había dicho que no iba a hablar en la reunión.",
        "Para entonces ya se reían de lo que pasaba.",
        "Exacto, si lo hubiera planeado, no habría salido tan bien."
      ],
      "conceptIds": [
        "preterite",
        "irse-la-luz"
      ],
      "rule": "Listen for the story Carlos told.",
      "line": 2
    },
    "meaning": {
      "prompt": "Translate to English: \"Para entonces ya se reían de lo que pasaba.\"",
      "answer": "By then they were already laughing at what was happening.",
      "choices": [
        "By then they were already laughing at what was happening.",
        "By then they had started crying at what happened.",
        "By then they were already bored with what was happening.",
        "By then they were confused by what was happening."
      ],
      "conceptIds": [
        "imperfect"
      ],
      "rule": "Translate the scene description accurately.",
      "line": 4
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "conditional-perfect"
      ],
      "rule": "Write the conditional statement about planning."
    }
  },
  "56": {
    "setup": "Two coworkers in Mexico City discuss rescheduling a meeting.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Oye, Ana, ¿le movemos la junta al viernes?",
        "en": "Hey, Ana, can we move the meeting to Friday?"
      },
      {
        "speaker": "b",
        "es": "Sí, no hay problema. Pero, ¿ya le avisaste a todos?",
        "en": "Yes, no problem. But have you informed everyone yet?"
      },
      {
        "speaker": "a",
        "es": "Todavía no, te mando el correo hoy.",
        "en": "Not yet, I'll send you the email today."
      },
      {
        "speaker": "b",
        "es": "Perfecto, quedo al pendiente para cualquier cambio.",
        "en": "Perfect, I'll keep an eye on it for any changes."
      },
      {
        "speaker": "a",
        "es": "¿Podríamos recorrer la reunión al jueves también?",
        "en": "Could we push the meeting to Thursday as well?"
      },
      {
        "speaker": "b",
        "es": "Déjame verificar con el equipo y te digo.",
        "en": "Let me check with the team and I'll let you know."
      },
      {
        "speaker": "a",
        "es": "Cualquier cosa, me dices.",
        "en": "Anything comes up, let me know."
      },
      {
        "speaker": "b",
        "es": "Claro, te aviso en cuanto sepa algo.",
        "en": "Sure, I'll let you know as soon as I find out."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of the conversation?",
      "answer": "Rescheduling a meeting.",
      "choices": [
        "Discussing new project ideas.",
        "Rescheduling a meeting.",
        "Planning a team outing.",
        "Reviewing a project report."
      ],
      "conceptIds": [
        "podriamos-recorrer",
        "oye-le-movemos",
        "register"
      ],
      "rule": "Identify the main topic based on the conversation."
    },
    "detail": {
      "prompt": "What day does Carlos initially suggest moving the meeting to?",
      "answer": "Friday",
      "choices": [
        "Monday",
        "Wednesday",
        "Friday",
        "Thursday"
      ],
      "conceptIds": [
        "oye-le-movemos"
      ],
      "rule": "Look for the specific day mentioned first."
    },
    "inference": {
      "prompt": "What might Ana do after the conversation?",
      "answer": "Check with the team about moving the meeting to Thursday.",
      "choices": [
        "Forget about the meeting.",
        "Check with the team about moving the meeting to Thursday.",
        "Send a project report.",
        "Schedule a team outing."
      ],
      "conceptIds": [
        "mandar-correo",
        "quedo-al-pendiente"
      ],
      "rule": "Consider Ana's responsibilities mentioned in the conversation."
    },
    "ear": {
      "prompt": "What does Carlos ask Ana about at the start?",
      "answer": "Oye, Ana, ¿le movemos la junta al viernes?",
      "choices": [
        "Oye, Ana, ¿le movemos la junta al viernes?",
        "Oye, Ana, ¿le movemos la junta al jueves?",
        "Oye, Ana, ¿le movemos la junta al lunes?",
        "Oye, Ana, ¿le movemos la junta al sábado?"
      ],
      "conceptIds": [
        "oye-le-movemos"
      ],
      "rule": "Listen for Carlos's initial question.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Carlos mean by 'Oye, Ana, ¿le movemos la junta al viernes?'",
      "answer": "Hey, Ana, can we move the meeting to Friday?",
      "choices": [
        "Hey, Ana, can we move the meeting to Friday?",
        "Hey, Ana, can we move the meeting to Monday?",
        "Hey, Ana, is the meeting on Friday?",
        "Hey, Ana, can we cancel the meeting?"
      ],
      "conceptIds": [
        "oye-le-movemos"
      ],
      "rule": "Focus on the day mentioned in Carlos's question.",
      "line": 0
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "mandar-correo"
      ],
      "rule": "Write down the line that involves sending an email."
    }
  },
  "57": {
    "setup": "In a Mexico City café, two friends are debating whether to rent or buy an apartment.",
    "speakers": {
      "a": {
        "name": "Jorge",
        "voice": "coral"
      },
      "b": {
        "name": "María",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Concedo que rentar ofrece flexibilidad.",
        "en": "I grant that renting offers flexibility."
      },
      {
        "speaker": "b",
        "es": "Ahora bien, comprar es una inversión a largo plazo.",
        "en": "Now, buying is a long-term investment."
      },
      {
        "speaker": "a",
        "es": "En cambio, la renta puede subir cada año.",
        "en": "By contrast, rent can increase every year."
      },
      {
        "speaker": "b",
        "es": "Dicho de otro modo, al comprar, los pagos se mantienen estables.",
        "en": "In other words, when buying, payments remain stable."
      },
      {
        "speaker": "a",
        "es": "Aun así, prefiero la libertad de mudarme cuando quiera.",
        "en": "Even so, I prefer the freedom to move whenever I want."
      },
      {
        "speaker": "b",
        "es": "Por lo tanto, debes considerar si esa libertad es más importante para ti.",
        "en": "Therefore, you should consider if that freedom is more important to you."
      },
      {
        "speaker": "a",
        "es": "Sí, pero también necesito pensar en cuánto tiempo planeo quedarme en la ciudad.",
        "en": "Yes, but I also need to think about how long I plan to stay in the city."
      },
      {
        "speaker": "b",
        "es": "Exacto, decidir eso te ayudará a tomar una mejor decisión.",
        "en": "Exactly, deciding that will help you make a better decision."
      },
      {
        "speaker": "a",
        "es": "Tal vez deba esperar un poco más antes de decidir.",
        "en": "Maybe I should wait a little longer before deciding."
      }
    ],
    "gist": {
      "prompt": "What are Jorge and María debating?",
      "answer": "Whether to rent or buy an apartment.",
      "choices": [
        "Whether to rent or buy an apartment.",
        "Where to go for vacation.",
        "How to decorate their home.",
        "Which neighborhood is safer."
      ],
      "conceptIds": [
        "concedo-que",
        "ahora-bien",
        "en-cambio",
        "por-lo-tanto",
        "decidir",
        "aun-asi"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "Why does Jorge prefer renting?",
      "answer": "He prefers the freedom to move whenever he wants.",
      "choices": [
        "He prefers the freedom to move whenever he wants.",
        "He thinks renting is cheaper.",
        "He wants to live in a different city.",
        "He doesn't like long-term commitments."
      ],
      "conceptIds": [
        "aun-asi"
      ],
      "rule": "Look for Jorge's reason for preferring renting."
    },
    "inference": {
      "prompt": "What might Jorge's main concern be about buying?",
      "answer": "How long he plans to stay in the city.",
      "choices": [
        "How long he plans to stay in the city.",
        "Whether he can afford the down payment.",
        "If he can handle the maintenance work.",
        "Whether buying is too much responsibility."
      ],
      "conceptIds": [
        "decidir"
      ],
      "rule": "Consider Jorge's worry about his future plans."
    },
    "ear": {
      "prompt": "Select the sentence you heard.",
      "answer": "En cambio, la renta puede subir cada año.",
      "choices": [
        "En cambio, la renta puede subir cada año.",
        "En cambio, el alquiler puede subir cada año.",
        "Por lo tanto, la renta puede subir cada año.",
        "Por lo tanto, el alquiler puede subir cada año."
      ],
      "conceptIds": [
        "en-cambio"
      ],
      "rule": "Listen for the sentence about rent increasing.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does María mean when she says, 'Por lo tanto, debes considerar si esa libertad es más importante para ti'?",
      "answer": "Therefore, you should consider if that freedom is more important to you.",
      "choices": [
        "Therefore, you should consider if that freedom is more important to you.",
        "In contrast, you should think about that freedom's importance.",
        "So, you need to decide if freedom is important.",
        "Now, think if freedom matters to you."
      ],
      "conceptIds": [
        "por-lo-tanto"
      ],
      "rule": "Translate María's advice about freedom.",
      "line": 5
    },
    "dictation": {
      "line": 0,
      "conceptIds": [
        "concedo-que"
      ],
      "rule": "Write the sentence that grants a point about renting."
    }
  },
  "58": {
    "setup": "In a Mexico City cafe, two friends discuss their day.",
    "speakers": {
      "a": {
        "name": "Javier",
        "voice": "coral"
      },
      "b": {
        "name": "Mariana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Qué hiciste después del trabajo?",
        "en": "What did you do after work?"
      },
      {
        "speaker": "b",
        "es": "Me fui caminando al parque.",
        "en": "I walked to the park."
      },
      {
        "speaker": "a",
        "es": "¿Y no te cansaste?",
        "en": "Didn't you get tired?"
      },
      {
        "speaker": "b",
        "es": "No me cansé. Disfruté mucho el paseo.",
        "en": "I didn't get tired. I really enjoyed the walk."
      },
      {
        "speaker": "a",
        "es": "¿Y después del parque?",
        "en": "And after the park?"
      },
      {
        "speaker": "b",
        "es": "Luego me fui a cenar con una amiga.",
        "en": "Then I went to dinner with a friend."
      },
      {
        "speaker": "a",
        "es": "¿Dónde cenaron?",
        "en": "Where did you have dinner?"
      },
      {
        "speaker": "b",
        "es": "Fuimos a un restaurante italiano cerca de mi departamento.",
        "en": "We went to an Italian restaurant near my apartment."
      },
      {
        "speaker": "a",
        "es": "¿Te gustó el lugar?",
        "en": "Did you like the place?"
      },
      {
        "speaker": "b",
        "es": "Sí, la comida estaba deliciosa y el ambiente era agradable.",
        "en": "Yes, the food was delicious and the atmosphere was pleasant."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Javier and Mariana's conversation?",
      "answer": "Mariana's activities after work.",
      "choices": [
        "Javier's work day.",
        "Mariana's activities after work.",
        "Their plans for the weekend.",
        "A new restaurant opening."
      ],
      "conceptIds": [
        "follow-up-answers"
      ],
      "rule": "Identify the overall topic of the conversation."
    },
    "detail": {
      "prompt": "Where did Mariana go after work?",
      "answer": "She walked to the park.",
      "choices": [
        "She went to a cafe.",
        "She walked to the park.",
        "She went straight home.",
        "She met friends at a bar."
      ],
      "conceptIds": [
        "irse-caminando"
      ],
      "rule": "Listen for specific details about Mariana's actions."
    },
    "inference": {
      "prompt": "How did Mariana feel about the walk to the park?",
      "answer": "She enjoyed it.",
      "choices": [
        "She enjoyed it.",
        "She was indifferent.",
        "She was exhausted.",
        "She got lost."
      ],
      "conceptIds": [
        "irse-caminando",
        "tener-hambre"
      ],
      "rule": "Infer Mariana's feelings based on her description."
    },
    "ear": {
      "prompt": "Choose the exact Spanish text you heard.",
      "answer": "Me fui caminando al parque.",
      "choices": [
        "Me fui caminando al parque.",
        "Me fui manejando al parque.",
        "Me fui caminando a casa.",
        "Me fui caminando al cine."
      ],
      "conceptIds": [
        "irse-caminando"
      ],
      "rule": "Select the sentence that matches exactly.",
      "line": 1
    },
    "meaning": {
      "prompt": "Choose the exact English text you heard.",
      "answer": "Then I went to dinner with a friend.",
      "choices": [
        "Then I went to dinner with a friend.",
        "Then I went to lunch with a friend.",
        "Then I went to dinner with friends.",
        "Then I went to dinner alone."
      ],
      "conceptIds": [
        "luego"
      ],
      "rule": "Select the sentence that matches exactly.",
      "line": 5
    },
    "dictation": {
      "line": 9,
      "conceptIds": [
        "tener-hambre"
      ],
      "rule": "Write what you hear."
    }
  },
  "59": {
    "setup": "A tutor and student discuss work-life balance in a Mexico City cafe.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Miguel",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Miguel, ¿cómo te fue en el trabajo esta semana?",
        "en": "Miguel, how did work go for you this week?"
      },
      {
        "speaker": "b",
        "es": "Fue una semana intensa, pero al final salió bien.",
        "en": "It was an intense week, but in the end, it went well."
      },
      {
        "speaker": "a",
        "es": "¿Qué fue lo más cañón?",
        "en": "What was the roughest part?"
      },
      {
        "speaker": "b",
        "es": "Si hubiera sabido del proyecto antes, habría planeado mejor.",
        "en": "If I had known about the project earlier, I would have planned better."
      },
      {
        "speaker": "a",
        "es": "Entiendo. Aun así, lograste terminar a tiempo, ¿no?",
        "en": "I see. Even so, you managed to finish on time, right?"
      },
      {
        "speaker": "b",
        "es": "Sí, le dije a mi jefe que podíamos ajustar el horario.",
        "en": "Yes, I told my boss that we could adjust the schedule."
      },
      {
        "speaker": "a",
        "es": "Eso fue una buena decisión. ¿Y qué tal tu vida fuera del trabajo?",
        "en": "That was a good decision. And how's your life outside of work?"
      },
      {
        "speaker": "b",
        "es": "Bueno, les dije a mis amigos que estaba cañón, pero lo manejé bien.",
        "en": "Well, I told my friends it was rough, but I handled it well."
      },
      {
        "speaker": "a",
        "es": "Me alegra escuchar eso. Es importante tener un equilibrio.",
        "en": "I'm glad to hear that. It's important to have a balance."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Lucía and Miguel's conversation?",
      "answer": "Work-life balance and challenges at work.",
      "choices": [
        "Work-life balance and challenges at work.",
        "Vacation plans and travel.",
        "Family and personal relationships.",
        "Hobbies and leisure activities."
      ],
      "conceptIds": [
        "canon"
      ],
      "rule": "Identify the central theme of their discussion."
    },
    "detail": {
      "prompt": "Why does Miguel mention the project timing?",
      "answer": "He would have planned better if he had known about it earlier.",
      "choices": [
        "He would have planned better if he had known about it earlier.",
        "He was excited about the project.",
        "He wanted to avoid working on it.",
        "He thought it was too easy."
      ],
      "conceptIds": [
        "conditional-perfect"
      ],
      "rule": "Focus on Miguel's explanation about the project."
    },
    "inference": {
      "prompt": "What does Miguel's handling of the situation imply about his work ethic?",
      "answer": "He is adaptable and can manage challenges effectively.",
      "choices": [
        "He is adaptable and can manage challenges effectively.",
        "He avoids difficult tasks.",
        "He relies on others to solve problems.",
        "He struggles with time management."
      ],
      "conceptIds": [
        "canon"
      ],
      "rule": "Consider how Miguel's actions reflect his approach to work."
    },
    "ear": {
      "prompt": "Select the line you hear.",
      "answer": "Si hubiera sabido del proyecto antes, habría planeado mejor.",
      "choices": [
        "Si hubiera sabido del proyecto antes, habría planeado mejor.",
        "Si hubiera visto el proyecto antes, habría terminado.",
        "Si hubiera sabido del proyecto antes, habría trabajado más.",
        "Si hubiera tenido el proyecto antes, habría empezado."
      ],
      "conceptIds": [
        "conditional-perfect"
      ],
      "rule": "Listen for the conditional perfect structure.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does \"Aun así, lograste terminar a tiempo, ¿no?\" mean?",
      "answer": "I see. Even so, you managed to finish on time, right?",
      "choices": [
        "I see. Even so, you managed to finish on time, right?",
        "Even so, you struggled to complete it, right?",
        "Even so, you decided to delay it, right?",
        "Even so, you had to start over, right?"
      ],
      "conceptIds": [
        "aun-asi"
      ],
      "rule": "Translate the phrase with 'aun así' into English.",
      "line": 4
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "salir"
      ],
      "rule": "Include the result of Miguel's week in your notes."
    }
  },
  "60": {
    "setup": "In a Mexico City café, two friends discuss a recent event.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "Gabriela",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Qué tal la fiesta anoche?",
        "en": "How was the party last night?"
      },
      {
        "speaker": "b",
        "es": "Estuvo bien, pero tal vez me fui muy temprano.",
        "en": "It was good, but maybe I left too early."
      },
      {
        "speaker": "a",
        "es": "¿Por qué te fuiste tan pronto?",
        "en": "Why did you leave so soon?"
      },
      {
        "speaker": "b",
        "es": "No quería quedarme a menos que mis amigos llegaran.",
        "en": "I didn't want to stay unless my friends arrived."
      },
      {
        "speaker": "a",
        "es": "¿Y llegaron al final?",
        "en": "And did they arrive in the end?"
      },
      {
        "speaker": "b",
        "es": "Sí, pero ya me había ido. Al menos disfruté un rato.",
        "en": "Yes, but I had already left. At least I enjoyed a bit."
      },
      {
        "speaker": "a",
        "es": "Desde ya, la próxima vez quédate más tiempo.",
        "en": "Of course, next time stay longer."
      },
      {
        "speaker": "b",
        "es": "Claro, desde ya lo haré.",
        "en": "Sure, of course I will."
      }
    ],
    "gist": {
      "prompt": "What are Luis and Gabriela discussing?",
      "answer": "A party that Gabriela attended last night.",
      "choices": [
        "A party that Gabriela attended last night.",
        "A meeting Luis attended yesterday.",
        "A movie they watched together.",
        "A trip they are planning."
      ],
      "conceptIds": [
        "que-tal"
      ],
      "rule": "Identify the main topic being discussed."
    },
    "detail": {
      "prompt": "Why did Gabriela leave the party early?",
      "answer": "She didn't want to stay unless her friends arrived.",
      "choices": [
        "She wasn't feeling well.",
        "She didn't want to stay unless her friends arrived.",
        "She had to work early the next day.",
        "She was bored."
      ],
      "conceptIds": [
        "a-menos-que"
      ],
      "rule": "Look for Gabriela's reason for leaving the party."
    },
    "inference": {
      "prompt": "What can we infer about Gabriela's feelings towards the party?",
      "answer": "She might have wanted to stay longer if her friends were there.",
      "choices": [
        "She was completely uninterested in the party.",
        "She had a great time and stayed the whole night.",
        "She might have wanted to stay longer if her friends were there.",
        "She disliked the party and didn't want to be there at all."
      ],
      "conceptIds": [
        "tal-vez-subjunctive"
      ],
      "rule": "Consider Gabriela's statements about the party and her actions."
    },
    "ear": {
      "prompt": "Who asked '¿Y llegaron al final?'?",
      "answer": "¿Y llegaron al final?",
      "choices": [
        "¿Y llegaron al final?",
        "¿Por qué te fuiste tan pronto?",
        "Al menos disfruté un rato.",
        "Desde ya, la próxima vez quédate más tiempo."
      ],
      "conceptIds": [
        "que-tal"
      ],
      "rule": "Identify the line spoken by Luis.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does 'Al menos disfruté un rato.' mean?",
      "answer": "Yes, but I had already left. At least I enjoyed a bit.",
      "choices": [
        "Yes, but I had already left. At least I enjoyed a bit.",
        "I didn't enjoy at all.",
        "I left after a while.",
        "I was bored most of the time."
      ],
      "conceptIds": [
        "al-menos"
      ],
      "rule": "Match the Spanish sentence to its English meaning.",
      "line": 5
    },
    "dictation": {
      "line": 1,
      "conceptIds": [
        "tal-vez-subjunctive"
      ],
      "rule": "Write the line that uses 'tal vez' to express uncertainty."
    }
  },
  "61": {
    "setup": "Two friends are discussing their morning routine in their shared apartment.",
    "speakers": {
      "a": {
        "name": "Juan",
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
        "es": "Cada vez más me gusta despertarme temprano.",
        "en": "More and more, I like waking up early."
      },
      {
        "speaker": "b",
        "es": "¿En serio? Yo prefiero dormir hasta tarde.",
        "en": "Really? I prefer to sleep in."
      },
      {
        "speaker": "a",
        "es": "Sí, siento que hago más cosas al mismo tiempo por la mañana.",
        "en": "Yes, I feel like I accomplish more things at the same time in the morning."
      },
      {
        "speaker": "b",
        "es": "Entiendo, pero yo necesito café para empezar el día.",
        "en": "I understand, but I need coffee to start the day."
      },
      {
        "speaker": "a",
        "es": "Por alguna razón, el café está cada vez más caro.",
        "en": "For some reason, coffee is getting more and more expensive."
      },
      {
        "speaker": "b",
        "es": "Es cierto, pero no puedo dejarlo. Lo preparo yo mismo cada mañana.",
        "en": "That's true, but I can't give it up. I make it myself every morning."
      },
      {
        "speaker": "a",
        "es": "Bueno, si te hace feliz, sigue así.",
        "en": "Well, if it makes you happy, keep doing it."
      },
      {
        "speaker": "b",
        "es": "Gracias, Juan. A ver si mañana me despierto temprano contigo.",
        "en": "Thanks, Juan. Let's see if I wake up early with you tomorrow."
      }
    ],
    "gist": {
      "prompt": "What are Juan and Luis discussing?",
      "answer": "Their morning routine and preferences.",
      "choices": [
        "Their morning routine and preferences.",
        "A new coffee shop in town.",
        "Their plans for the weekend.",
        "The cost of living in Mexico City."
      ],
      "conceptIds": [
        "cada-vez-mas",
        "al-mismo-tiempo",
        "por-alguna-razon",
        "el-mismo"
      ],
      "rule": "Focus on the overall topic of the conversation."
    },
    "detail": {
      "prompt": "Why does Juan like waking up early?",
      "answer": "He feels like he accomplishes more things at the same time in the morning.",
      "choices": [
        "He feels like he accomplishes more things at the same time in the morning.",
        "He likes the quiet of the morning.",
        "He wants to have breakfast early.",
        "He enjoys watching the sunrise."
      ],
      "conceptIds": [
        "cada-vez-mas",
        "al-mismo-tiempo"
      ],
      "rule": "Look for Juan's explanation about his preference."
    },
    "inference": {
      "prompt": "What can we infer about Luis's routine?",
      "answer": "He relies on coffee to start his day.",
      "choices": [
        "He relies on coffee to start his day.",
        "He is a morning person.",
        "He doesn't like waking up early.",
        "He enjoys making breakfast."
      ],
      "conceptIds": [
        "por-alguna-razon",
        "el-mismo"
      ],
      "rule": "Think about Luis's comments on coffee and his morning habits."
    },
    "ear": {
      "prompt": "Select the text you hear.",
      "answer": "Por alguna razón, el café está cada vez más caro.",
      "choices": [
        "Por alguna razón, el café está cada vez más caro.",
        "Por tal razón, el café está cada vez más caro.",
        "Por alguna razón, el café está cada vez menos caro.",
        "Por alguna razón, el café está cada vez más barato."
      ],
      "conceptIds": [
        "cada-vez-mas",
        "por-alguna-razon"
      ],
      "rule": "Listen for the specific line about coffee getting expensive.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does 'Por alguna razón, el café está cada vez más caro.' mean?",
      "answer": "For some reason, coffee is getting more and more expensive.",
      "choices": [
        "For some reason, coffee is getting more and more expensive.",
        "For some reason, coffee is getting cheaper and cheaper.",
        "For that reason, coffee is getting more and more expensive.",
        "For some reason, coffee is getting less and less expensive."
      ],
      "conceptIds": [
        "cada-vez-mas",
        "por-alguna-razon"
      ],
      "rule": "Focus on the meaning of the sentence about coffee.",
      "line": 4
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "cada-vez-mas",
        "al-mismo-tiempo"
      ],
      "rule": "Write what you hear, paying attention to the phrasing."
    }
  },
  "62": {
    "setup": "In a Mexico City coffee shop, Gabriela and Carlos discuss their weekend plans.",
    "speakers": {
      "a": {
        "name": "Gabriela",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Carlos, creo que es momento de decidir qué vamos a hacer este fin de semana.",
        "en": "Carlos, I think it's time to decide what we're going to do this weekend."
      },
      {
        "speaker": "b",
        "es": "Tienes razón, Gabriela. ¿Qué tal si vamos a Coyoacán?",
        "en": "You're right, Gabriela. How about we go to Coyoacán?"
      },
      {
        "speaker": "a",
        "es": "Me parece bien. Todo el mundo dice que es un lugar hermoso.",
        "en": "Sounds good to me. Everyone says it's a beautiful place."
      },
      {
        "speaker": "b",
        "es": "Sí, además, podemos buscar un lugar para comer por todas partes.",
        "en": "Yes, also, we can look for a place to eat everywhere."
      },
      {
        "speaker": "a",
        "es": "De acuerdo. Y o sea, no olvidemos llevar nuestras cámaras.",
        "en": "Agreed. I mean, let's not forget to bring our cameras."
      },
      {
        "speaker": "b",
        "es": "Claro, tomaremos muchas fotos. Desde la mañana hasta la noche.",
        "en": "Of course, we'll take lots of photos. From morning to night."
      },
      {
        "speaker": "a",
        "es": "Perfecto, entonces nos vemos el sábado temprano.",
        "en": "Perfect, then I'll see you early on Saturday."
      },
      {
        "speaker": "b",
        "es": "De acuerdo. Nos vemos allá.",
        "en": "Agreed. See you there."
      }
    ],
    "gist": {
      "prompt": "What are Gabriela and Carlos planning to do this weekend?",
      "answer": "They are planning to visit Coyoacán.",
      "choices": [
        "They are planning to visit Coyoacán.",
        "They are planning to go to a concert.",
        "They are planning to stay home.",
        "They are planning to go shopping."
      ],
      "conceptIds": [
        "todo-el-mundo",
        "desde-hasta"
      ],
      "rule": "Summarize the main topic of the conversation."
    },
    "detail": {
      "prompt": "What does Gabriela suggest not to forget for their weekend plan?",
      "answer": "To bring their cameras.",
      "choices": [
        "To bring their cameras.",
        "To bring snacks.",
        "To bring a map.",
        "To bring their phones."
      ],
      "conceptIds": [
        "o-sea"
      ],
      "rule": "Look for specific items mentioned in the conversation."
    },
    "inference": {
      "prompt": "Why does Carlos mention \"desde la mañana hasta la noche\"?",
      "answer": "To imply they will spend the whole day taking photos.",
      "choices": [
        "To imply they will spend the whole day taking photos.",
        "To suggest they will have a long day of work.",
        "To indicate they have a schedule to follow.",
        "To suggest they will be busy all week."
      ],
      "conceptIds": [
        "desde-hasta"
      ],
      "rule": "Consider the context in which the phrase is used."
    },
    "ear": {
      "prompt": "What did Gabriela say about cameras?",
      "answer": "De acuerdo. Y o sea, no olvidemos llevar nuestras cámaras.",
      "choices": [
        "De acuerdo. Y o sea, no olvidemos llevar nuestras cámaras.",
        "Sí, además, podemos buscar un lugar para comer por todas partes.",
        "De acuerdo. Nos vemos allá.",
        "Claro, tomaremos muchas fotos."
      ],
      "conceptIds": [
        "o-sea"
      ],
      "rule": "Select the line about cameras.",
      "line": 4
    },
    "meaning": {
      "prompt": "Translate: \"Todo el mundo dice que es un lugar hermoso.\"",
      "answer": "Sounds good to me. Everyone says it's a beautiful place.",
      "choices": [
        "Sounds good to me. Everyone says it's a beautiful place.",
        "Everyone thinks it's a nice place.",
        "People say it's a large place.",
        "People say it's a historical place."
      ],
      "conceptIds": [
        "todo-el-mundo"
      ],
      "rule": "Match the Spanish sentence to its English meaning.",
      "line": 2
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "por-todas-partes"
      ],
      "rule": "Write the line about finding a place to eat."
    }
  },
  "63": {
    "setup": "Lucía and Carlos discuss a mysterious noise in their apartment.",
    "speakers": {
      "a": {
        "name": "Lucía",
        "voice": "coral"
      },
      "b": {
        "name": "Carlos",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Carlos, hace dos días que escucho un ruido extraño en el departamento.",
        "en": "Carlos, I've been hearing a strange noise in the apartment for two days."
      },
      {
        "speaker": "b",
        "es": "¿En serio? ¿Cómo se hace para identificar de dónde viene?",
        "en": "Really? How do you find out where it's coming from?"
      },
      {
        "speaker": "a",
        "es": "Puede que venga del refrigerador, pero no estoy segura.",
        "en": "It might be coming from the fridge, but I'm not sure."
      },
      {
        "speaker": "b",
        "es": "Eso puede ser un problema si es algo eléctrico.",
        "en": "That might be a problem if it's something electrical."
      },
      {
        "speaker": "a",
        "es": "Si se puede, lo revisamos ahorita.",
        "en": "If it's possible, we'll check it right now."
      },
      {
        "speaker": "b",
        "es": "Claro, pero si no se puede, mejor llamamos al técnico.",
        "en": "Sure, but if it's not possible, we better call the technician."
      },
      {
        "speaker": "a",
        "es": "Al hacerlo, avísame para que no entre en pánico.",
        "en": "When you do it, let me know so I don't panic."
      },
      {
        "speaker": "b",
        "es": "No te preocupes, lo haremos juntos sin querer causar más problemas.",
        "en": "Don't worry, we'll do it together without meaning to cause more problems."
      }
    ],
    "gist": {
      "prompt": "What are Lucía and Carlos concerned about in their apartment?",
      "answer": "A strange noise that might be a problem if it's electrical.",
      "choices": [
        "A strange noise that might be a problem if it's electrical.",
        "A broken window that needs fixing.",
        "A lost item they need to find.",
        "A new decoration they want to hang."
      ],
      "conceptIds": [
        "puede-ser",
        "puede-que"
      ],
      "rule": "Find the main issue they are discussing."
    },
    "detail": {
      "prompt": "How long has Lucía been hearing the noise?",
      "answer": "For two days.",
      "choices": [
        "For two days.",
        "For two hours.",
        "For three days.",
        "For one week."
      ],
      "conceptIds": [
        "hace-que"
      ],
      "rule": "Look for the specific time mentioned."
    },
    "inference": {
      "prompt": "What action might Carlos and Lucía take if checking the noise isn't possible?",
      "answer": "Call the technician.",
      "choices": [
        "Call the technician.",
        "Buy a new fridge.",
        "Ignore the noise.",
        "Move to another apartment."
      ],
      "conceptIds": [
        "se-puede"
      ],
      "rule": "Consider their backup plan if they can't solve it themselves."
    },
    "ear": {
      "prompt": "What does Lucía say about the noise?",
      "answer": "Puede que venga del refrigerador, pero no estoy segura.",
      "choices": [
        "Puede que venga del refrigerador, pero no estoy segura.",
        "Puede ser algo en la ventana, pero no estoy segura.",
        "Puede que sea el vecino, pero no estoy segura.",
        "Puede ser el aire acondicionado, pero no estoy segura."
      ],
      "conceptIds": [
        "puede-que"
      ],
      "rule": "Choose the line about the possible source of the noise.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does Carlos suggest doing right now if possible?",
      "answer": "If it's possible, we'll check it right now.",
      "choices": [
        "If it's possible, we'll check it right now.",
        "Ignore the noise.",
        "Call the technician.",
        "Wait until tomorrow."
      ],
      "conceptIds": [
        "se-puede"
      ],
      "rule": "Look for Carlos's immediate suggestion.",
      "line": 4
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "al-hacerlo",
        "fue-sin-querer"
      ],
      "rule": "Listen for the line about doing it together."
    }
  },
  "64": {
    "setup": "Claudia and Luis discuss a group project in their Mexico City apartment.",
    "speakers": {
      "a": {
        "name": "Claudia",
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
        "es": "Luis, ¿ya pensaste en cómo hacer que el proyecto funcione?",
        "en": "Luis, have you thought about how to make the project work?"
      },
      {
        "speaker": "b",
        "es": "Sí, pero no pude encontrar una solución hasta ahora.",
        "en": "Yes, but I couldn't find a solution until now."
      },
      {
        "speaker": "a",
        "es": "¿Podrías intentar hablar con Ana? Ella siempre tiene buenas ideas.",
        "en": "Could you try talking to Ana? She always has good ideas."
      },
      {
        "speaker": "b",
        "es": "Buena idea. Quiero a Ana, es muy creativa y siempre ayuda.",
        "en": "Good idea. I like Ana, she's very creative and always helps."
      },
      {
        "speaker": "a",
        "es": "Ella se hizo amiga de todos en el equipo rápidamente.",
        "en": "She became friends with everyone on the team quickly."
      },
      {
        "speaker": "b",
        "es": "Lo sé, es increíble cómo logra eso.",
        "en": "I know, it's amazing how she achieves that."
      },
      {
        "speaker": "a",
        "es": "Bueno, si necesitas más tiempo, avísame.",
        "en": "Well, if you need more time, let me know."
      },
      {
        "speaker": "b",
        "es": "Gracias, Claudia. Veré qué se puede hacer.",
        "en": "Thanks, Claudia. I'll see what can be done."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of the conversation?",
      "answer": "They are discussing how to make a group project work.",
      "choices": [
        "They are discussing where to meet Ana.",
        "They are planning a trip to Mexico City.",
        "They are discussing how to make a group project work.",
        "They are talking about their favorite foods."
      ],
      "conceptIds": [
        "hacer-que"
      ],
      "rule": "Identify the main subject of the conversation."
    },
    "detail": {
      "prompt": "Who does Claudia suggest Luis should talk to for ideas?",
      "answer": "Ana",
      "choices": [
        "Claudia",
        "Ana",
        "Luis",
        "Pedro"
      ],
      "conceptIds": [
        "podrias"
      ],
      "rule": "Focus on who Claudia suggests for help."
    },
    "inference": {
      "prompt": "Why does Luis agree with Claudia's suggestion to talk to Ana?",
      "answer": "Because Ana is creative and always helps.",
      "choices": [
        "Because Ana is creative and always helps.",
        "Because Ana owes him a favor.",
        "Because Ana has a lot of free time.",
        "Because Ana is his boss."
      ],
      "conceptIds": [
        "querer-a"
      ],
      "rule": "Consider the reasons Luis gives for agreeing with Claudia."
    },
    "ear": {
      "prompt": "What does Luis say about not finding a solution?",
      "answer": "Sí, pero no pude encontrar una solución hasta ahora.",
      "choices": [
        "Sí, pero no pude encontrar una solución hasta ahora.",
        "Sí, pero no puedo encontrar una solución hasta ahora.",
        "Sí, pero no encontraba una solución hasta ahora.",
        "Sí, pero no podría encontrar una solución hasta ahora."
      ],
      "conceptIds": [
        "no-pude"
      ],
      "rule": "Listen for Luis's reason for not having a solution yet.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Claudia suggest Luis should do?",
      "answer": "Could you try talking to Ana? She always has good ideas.",
      "choices": [
        "Could you try talking to Ana? She always has good ideas.",
        "Could you try working alone?",
        "Could you try taking a break?",
        "Could you try calling your boss?"
      ],
      "conceptIds": [
        "podrias"
      ],
      "rule": "Understand what Claudia suggests Luis should do.",
      "line": 2
    },
    "dictation": {
      "line": 4,
      "conceptIds": [
        "hacerse-amigo"
      ],
      "rule": "Write the line you hear."
    }
  },
  "65": {
    "setup": "Ana and Luis are discussing a new restaurant in Mexico City.",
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
        "es": "¿Ya fuiste al nuevo restaurante en la esquina?",
        "en": "Have you been to the new restaurant on the corner yet?"
      },
      {
        "speaker": "b",
        "es": "No, ni siquiera sabía que había uno nuevo.",
        "en": "No, I didn't even know there was a new one."
      },
      {
        "speaker": "a",
        "es": "Dicen que es medio bueno, pero igual quiero probarlo.",
        "en": "They say it's kind of good, but I still want to try it."
      },
      {
        "speaker": "b",
        "es": "Yo tampoco he escuchado nada sobre ese lugar.",
        "en": "I haven't heard anything about that place either."
      },
      {
        "speaker": "a",
        "es": "Bueno, podríamos ir mañana. ¿Te parece?",
        "en": "Well, we could go tomorrow. What do you think?"
      },
      {
        "speaker": "b",
        "es": "Sí, dale. Ahorita no tengo ningún plan.",
        "en": "Yeah, sure. I don't have any plans right now."
      },
      {
        "speaker": "a",
        "es": "Perfecto, entonces nos vemos mañana a las ocho.",
        "en": "Perfect, then we'll see each other tomorrow at eight."
      },
      {
        "speaker": "b",
        "es": "Genial, ojalá sea tan bueno como dicen.",
        "en": "Great, hopefully it's as good as they say."
      }
    ],
    "gist": {
      "prompt": "What are Ana and Luis planning to do?",
      "answer": "They are planning to visit a new restaurant.",
      "choices": [
        "They are planning a trip to a museum.",
        "They are planning to visit a new restaurant.",
        "They are planning to cook together.",
        "They are planning to watch a movie."
      ],
      "conceptIds": [
        "ni-siquiera",
        "igual-aun",
        "medio",
        "dale"
      ],
      "rule": "Listen for their plan about the new restaurant."
    },
    "detail": {
      "prompt": "When are Ana and Luis planning to visit the new restaurant?",
      "answer": "Tomorrow at eight.",
      "choices": [
        "Tonight at eight.",
        "Tomorrow at eight.",
        "Next weekend.",
        "This afternoon."
      ],
      "conceptIds": [
        "igual-aun",
        "dale"
      ],
      "rule": "Listen for the time they agree to meet."
    },
    "inference": {
      "prompt": "Why is Luis interested in going to the restaurant?",
      "answer": "He has no plans right now.",
      "choices": [
        "He has no plans right now.",
        "He heard good things about it.",
        "He loves trying new food.",
        "His friend recommended it."
      ],
      "conceptIds": [
        "dale"
      ],
      "rule": "Luis mentions his current availability."
    },
    "ear": {
      "prompt": "Select the line you heard.",
      "answer": "Dicen que es medio bueno, pero igual quiero probarlo.",
      "choices": [
        "Dicen que es medio bueno, pero igual quiero probarlo.",
        "Dicen que es bueno, pero quiero probarlo igual.",
        "Ni siquiera sabía que había uno nuevo.",
        "Yo tampoco he escuchado nada sobre ese lugar."
      ],
      "conceptIds": [
        "medio",
        "igual-aun"
      ],
      "rule": "Focus on the speaker's desire to try the restaurant.",
      "line": 2
    },
    "meaning": {
      "prompt": "Select the correct English translation for this line: \"No, ni siquiera sabía que había uno nuevo.\"",
      "answer": "No, I didn't even know there was a new one.",
      "choices": [
        "No, I didn't even know there was a new one.",
        "No, I haven't heard about the new one.",
        "Yes, I knew about the new one.",
        "No, I knew there was a new one."
      ],
      "conceptIds": [
        "ni-siquiera"
      ],
      "rule": "The speaker didn't know about the new restaurant.",
      "line": 1
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "tampoco",
        "acerca-de"
      ],
      "rule": "Note the agreement about not hearing anything."
    }
  },
  "66": {
    "setup": "In a Mexico City cafe, Mariana and Jorge discuss weekend plans and time constraints.",
    "speakers": {
      "a": {
        "name": "Mariana",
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
        "es": "En primer lugar, no tengo tiempo para salir el sábado.",
        "en": "In the first place, I don't have time to go out on Saturday."
      },
      {
        "speaker": "b",
        "es": "¿Por qué no tienes tiempo?",
        "en": "Why don't you have time?"
      },
      {
        "speaker": "a",
        "es": "Tengo que trabajar en un proyecto de la universidad.",
        "en": "I have to work on a university project."
      },
      {
        "speaker": "b",
        "es": "¿Y el domingo? Una vez que termines, podríamos ir al cine.",
        "en": "What about Sunday? Once you finish, we could go to the movies."
      },
      {
        "speaker": "a",
        "es": "En cuanto a esa idea, me parece bien.",
        "en": "As for that idea, it sounds good to me."
      },
      {
        "speaker": "b",
        "es": "Perfecto, entonces lo planeamos para el domingo.",
        "en": "Perfect, then we'll plan it for Sunday."
      },
      {
        "speaker": "a",
        "es": "Sí, y así tengo tiempo para descansar después.",
        "en": "Yes, and that way I have time to rest afterwards."
      },
      {
        "speaker": "b",
        "es": "Por cierto, hay como mil películas nuevas que quiero ver.",
        "en": "By the way, there are about a thousand new movies I want to see."
      }
    ],
    "gist": {
      "prompt": "What are Mariana and Jorge primarily discussing in this conversation?",
      "answer": "Their weekend plans and Mariana's time constraints.",
      "choices": [
        "Their weekend plans and Mariana's time constraints.",
        "The new movies in theaters.",
        "Mariana's university project details.",
        "The best places to eat in Mexico City."
      ],
      "conceptIds": [
        "en-primer-lugar",
        "una-vez-que",
        "en-cuanto-a",
        "como-mil"
      ],
      "rule": "Focus on the main topic they discuss."
    },
    "detail": {
      "prompt": "Why can't Mariana go out on Saturday?",
      "answer": "She has to work on a university project.",
      "choices": [
        "She has a family commitment.",
        "She has to work on a university project.",
        "She has to attend a friend's birthday.",
        "She is planning a trip."
      ],
      "conceptIds": [
        "en-primer-lugar"
      ],
      "rule": "Find the reason Mariana gives for not having time."
    },
    "inference": {
      "prompt": "What can be inferred about Jorge's interests?",
      "answer": "He is interested in watching new movies.",
      "choices": [
        "He is interested in watching new movies.",
        "He wants to explore new cafes.",
        "He is planning a trip abroad.",
        "He prefers staying at home."
      ],
      "conceptIds": [
        "por-cierto",
        "como-mil"
      ],
      "rule": "Consider what Jorge mentions as a personal interest."
    },
    "ear": {
      "prompt": "What does Mariana say about time?",
      "answer": "En primer lugar, no tengo tiempo para salir el sábado.",
      "choices": [
        "En primer lugar, no tengo tiempo para salir el sábado.",
        "Tengo que trabajar en un proyecto de la universidad.",
        "En cuanto a esa idea, me parece bien.",
        "Por cierto, hay como mil películas nuevas."
      ],
      "conceptIds": [
        "en-primer-lugar"
      ],
      "rule": "Listen for the phrase about time constraints.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Jorge suggest they do on Sunday?",
      "answer": "What about Sunday? Once you finish, we could go to the movies.",
      "choices": [
        "What about Sunday? Once you finish, we could go to the movies.",
        "We could visit a museum.",
        "Once you finish, we could go to the movies.",
        "We could have lunch together."
      ],
      "conceptIds": [
        "una-vez-que"
      ],
      "rule": "Look for Jorge's Sunday plan suggestion.",
      "line": 3
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "en-cuanto-a"
      ],
      "rule": "Transcribe the line where Mariana agrees to the Sunday plan."
    }
  },
  "67": {
    "setup": "In a Mexico City apartment, two friends discuss plans for the weekend.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "María",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿Qué quieres hacer este fin de semana?",
        "en": "What do you want to do this weekend?"
      },
      {
        "speaker": "b",
        "es": "No sé, me da igual. ¿Tú tienes alguna idea?",
        "en": "I don't know, it's all the same to me. Do you have any ideas?"
      },
      {
        "speaker": "a",
        "es": "Podríamos ir al centro. Dicen que hay un nuevo museo.",
        "en": "We could go downtown. They say there's a new museum."
      },
      {
        "speaker": "b",
        "es": "¿De verdad? Supongo que sí, suena bien.",
        "en": "Really? I suppose so, sounds good."
      },
      {
        "speaker": "a",
        "es": "Por supuesto, también podemos ir a comer después.",
        "en": "Of course, we can also go eat afterwards."
      },
      {
        "speaker": "b",
        "es": "¡Por supuesto! Dime a qué hora nos vemos.",
        "en": "Of course! Tell me what time we meet."
      },
      {
        "speaker": "a",
        "es": "¿Qué tal a las dos?",
        "en": "How about at two?"
      },
      {
        "speaker": "b",
        "es": "Perfecto, le dije a mi hermano que estaba libre ese día.",
        "en": "Perfect, I told my brother I was free that day."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and María planning to do?",
      "answer": "Visit a new museum and eat afterwards.",
      "choices": [
        "Watch a movie and eat",
        "Visit a new museum and eat afterwards.",
        "Stay at home",
        "Go to a concert"
      ],
      "conceptIds": [
        "por-supuesto"
      ],
      "rule": "Summarize the main activity planned by the speakers."
    },
    "detail": {
      "prompt": "What time do Carlos and María agree to meet?",
      "answer": "At two.",
      "choices": [
        "At two.",
        "At three.",
        "At noon.",
        "At five."
      ],
      "conceptIds": [
        "por-supuesto"
      ],
      "rule": "Find the specific time mentioned in the conversation."
    },
    "inference": {
      "prompt": "Why does María say 'me da igual'?",
      "answer": "She doesn't have a preference for weekend activities.",
      "choices": [
        "She doesn't like museums.",
        "She doesn't want to decide.",
        "She doesn't have a preference for weekend activities.",
        "She is unsure of her schedule."
      ],
      "conceptIds": [
        "me-da-igual"
      ],
      "rule": "Consider why someone might say 'me da igual' in this context."
    },
    "ear": {
      "prompt": "What does María say about telling her brother?",
      "answer": "Perfecto, le dije a mi hermano que estaba libre ese día.",
      "choices": [
        "Perfecto, le dije a mi hermano que estaba libre ese día.",
        "le dije a mi hermana que estaba libre ese día.",
        "le dije a mi papá que estaba libre ese día.",
        "le dije a mi amigo que estaba libre ese día."
      ],
      "conceptIds": [
        "le-redundante"
      ],
      "rule": "Listen for who María told about her availability.",
      "line": 7
    },
    "meaning": {
      "prompt": "Translate: 'No sé, me da igual. ¿Tú tienes alguna idea?'",
      "answer": "I don't know, it's all the same to me. Do you have any ideas?",
      "choices": [
        "I don't know, it's all the same to me. Do you have any ideas?",
        "I know, I don't care. Do you have any ideas?",
        "I don't know, I don't really care. Do you have an idea?",
        "I know, it's all the same to me. Do you have an idea?"
      ],
      "conceptIds": [
        "me-da-igual"
      ],
      "rule": "Translate the full sentence into English.",
      "line": 1
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "dime"
      ],
      "rule": "Focus on lines with direct requests or questions."
    }
  },
  "68": {
    "setup": "Ana and Luis are in Ana's living room discussing weekend plans.",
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
        "es": "Luis, deberías venir a mi fiesta el sábado.",
        "en": "Luis, you should come to my party on Saturday."
      },
      {
        "speaker": "b",
        "es": "¡Claro que sí! ¿A qué hora empieza?",
        "en": "Of course! What time does it start?"
      },
      {
        "speaker": "a",
        "es": "Empieza a las siete, y se va a poner buenísima.",
        "en": "It starts at seven, and it's going to be great."
      },
      {
        "speaker": "b",
        "es": "Perfecto, me pondré a buscar un regalo para ti.",
        "en": "Perfect, I'll start looking for a gift for you."
      },
      {
        "speaker": "a",
        "es": "No te preocupes por eso, solo ven y diviértete.",
        "en": "Don't worry about that, just come and have fun."
      },
      {
        "speaker": "b",
        "es": "Está bien, no le haré caso al regalo entonces.",
        "en": "Okay, I won't pay attention to the gift then."
      },
      {
        "speaker": "a",
        "es": "¡Exacto! Y si puedes, trae a Laura contigo.",
        "en": "Exactly! And if you can, bring Laura with you."
      },
      {
        "speaker": "b",
        "es": "Le diré, pero no sé si podrá venir.",
        "en": "I'll tell her, but I don't know if she can come."
      }
    ],
    "gist": {
      "prompt": "What are Ana and Luis discussing?",
      "answer": "Ana's party on Saturday.",
      "choices": [
        "Ana's party on Saturday.",
        "A work project.",
        "A new restaurant.",
        "A movie night."
      ],
      "conceptIds": [
        "deberia",
        "ven"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "Why does Luis mention looking for a gift?",
      "answer": "Because Ana is having a party.",
      "choices": [
        "Because Ana is having a party.",
        "Because it's Ana's birthday.",
        "Because Luis forgot something.",
        "Because Ana asked him to."
      ],
      "conceptIds": [
        "deberia",
        "ven"
      ],
      "rule": "Look for Luis's reason for his action."
    },
    "inference": {
      "prompt": "What can be inferred about Laura?",
      "answer": "She might not be able to attend the party.",
      "choices": [
        "She might not be able to attend the party.",
        "She is definitely coming to the party.",
        "She is not invited to the party.",
        "She is hosting the party with Ana."
      ],
      "conceptIds": [
        "ven"
      ],
      "rule": "Consider the likelihood of Laura attending based on Luis's information."
    },
    "ear": {
      "prompt": "What does Ana say about the gift?",
      "answer": "No te preocupes por eso, solo ven y diviértete.",
      "choices": [
        "No te preocupes por eso, solo ven y diviértete.",
        "No te preocupes por eso, solo trae un regalo.",
        "No te preocupes por eso, solo ven temprano.",
        "No te preocupes por eso, solo llama a Laura."
      ],
      "conceptIds": [
        "ven"
      ],
      "rule": "Listen for Ana's response about the gift.",
      "line": 4
    },
    "meaning": {
      "prompt": "What does Luis mean when he says, \"Le diré, pero no sé si podrá venir.\"?",
      "answer": "I'll tell her, but I don't know if she can come.",
      "choices": [
        "I'll tell her, but I don't know if she can come.",
        "I'll tell her, but she can't come.",
        "I'll tell her, but she doesn't want to come.",
        "I'll tell her, but she will definitely come."
      ],
      "conceptIds": [
        "ven"
      ],
      "rule": "Translate Luis's statement about Laura.",
      "line": 7
    },
    "dictation": {
      "line": 2,
      "conceptIds": [
        "ponerse"
      ],
      "rule": "Transcribe Ana's excitement about the party."
    }
  },
  "69": {
    "setup": "Carlos and Ana are discussing a recent trip in a Mexico City cafe.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Ana, me di cuenta de que olvidé mi celular en el departamento.",
        "en": "Ana, I realized I forgot my cell phone in the apartment."
      },
      {
        "speaker": "b",
        "es": "¿De veras? ¿No te diste cuenta antes?",
        "en": "Really? You didn't realize earlier?"
      },
      {
        "speaker": "a",
        "es": "No, estaba tan emocionado por el viaje que no me di cuenta.",
        "en": "No, I was so excited about the trip that I didn't realize."
      },
      {
        "speaker": "b",
        "es": "Bueno, me hace falta mi cargador también, ¿regresamos?",
        "en": "Well, I need my charger too, should we go back?"
      },
      {
        "speaker": "a",
        "es": "Sí, eso tiene sentido. No podemos estar sin nuestros celulares.",
        "en": "Yes, that makes sense. We can't be without our cell phones."
      },
      {
        "speaker": "b",
        "es": "De hecho, ya estamos cerca del departamento, no nos toma mucho tiempo.",
        "en": "In fact, we're already close to the apartment, it won't take us long."
      },
      {
        "speaker": "a",
        "es": "Perfecto, así no perdemos tanto tiempo.",
        "en": "Perfect, that way we don't lose much time."
      },
      {
        "speaker": "b",
        "es": "Hay que tener cuidado la próxima vez.",
        "en": "We have to be careful next time."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of the conversation?",
      "answer": "Carlos and Ana realize they need to go back to get their belongings.",
      "choices": [
        "Carlos and Ana decide where to eat.",
        "Carlos and Ana realize they need to go back to get their belongings.",
        "Carlos and Ana discuss a new movie.",
        "Carlos and Ana plan their next trip."
      ],
      "conceptIds": [
        "darse-cuenta",
        "hacer-falta",
        "tener-sentido",
        "de-hecho",
        "cuidado"
      ],
      "rule": "Consider what they forgot and what they plan to do about it."
    },
    "detail": {
      "prompt": "Why do Carlos and Ana decide to go back?",
      "answer": "To get Carlos's cell phone and Ana's charger.",
      "choices": [
        "To get Carlos's cell phone and Ana's charger.",
        "To pick up some food they forgot.",
        "To check if a package has arrived.",
        "To meet a friend who lives nearby."
      ],
      "conceptIds": [
        "darse-cuenta",
        "hacer-falta"
      ],
      "rule": "Look for specific items they mention needing."
    },
    "inference": {
      "prompt": "What can be inferred about Carlos's feelings towards the trip?",
      "answer": "He was very excited about it.",
      "choices": [
        "He was very excited about it.",
        "He was worried about the weather.",
        "He was uncertain about the destination.",
        "He was indifferent to the trip."
      ],
      "conceptIds": [
        "darse-cuenta"
      ],
      "rule": "Consider the reason he forgot his cell phone."
    },
    "ear": {
      "prompt": "Which line did Carlos say?",
      "answer": "Ana, me di cuenta de que olvidé mi celular en el departamento.",
      "choices": [
        "Ana, me di cuenta de que olvidé mi celular en el departamento.",
        "Bueno, me hace falta mi cargador también, ¿regresamos?",
        "De hecho, ya estamos cerca del departamento, no nos toma mucho tiempo.",
        "Hay que tener cuidado la próxima vez."
      ],
      "conceptIds": [
        "darse-cuenta"
      ],
      "rule": "Focus on what Carlos realized he forgot.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Ana mean when she says, \"¿De veras? ¿No te diste cuenta antes?\"",
      "answer": "Really? You didn't realize earlier?",
      "choices": [
        "Really? You didn't realize earlier?",
        "Are you sure you forgot it?",
        "Why didn't you check before?",
        "Did you lose it somewhere else?"
      ],
      "conceptIds": [
        "de-veras"
      ],
      "rule": "Translate Ana's question about realization.",
      "line": 1
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "hacer-falta"
      ],
      "rule": "Listen for words indicating a need and a suggestion."
    }
  },
  "70": {
    "setup": "In a Mexico City apartment, Carla and Juan discuss wrapping up a project and taking a break.",
    "speakers": {
      "a": {
        "name": "Carla",
        "voice": "coral"
      },
      "b": {
        "name": "Juan",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "De todas formas, el proyecto está casi terminado.",
        "en": "One way or another, the project is almost finished."
      },
      {
        "speaker": "b",
        "es": "Sí, al final todo salió bien, ¿verdad?",
        "en": "Yes, in the end everything turned out well, right?"
      },
      {
        "speaker": "a",
        "es": "Bueno, en fin, creo que merecemos un descanso ahora.",
        "en": "Well, anyway, I think we deserve a break now."
      },
      {
        "speaker": "b",
        "es": "Estoy de acuerdo. Pero antes, ¿me das una mano con estos papeles?",
        "en": "I agree. But first, can you give me a hand with these papers?"
      },
      {
        "speaker": "a",
        "es": "Claro, déjame acomodar esto y te ayudo.",
        "en": "Sure, let me arrange this and I'll help you."
      },
      {
        "speaker": "b",
        "es": "Gracias. Después podemos dar una vuelta por el parque.",
        "en": "Thanks. After that, we can take a walk in the park."
      },
      {
        "speaker": "a",
        "es": "Me parece perfecto, hace tiempo que no salgo a caminar.",
        "en": "Sounds perfect to me, it's been a while since I went for a walk."
      },
      {
        "speaker": "b",
        "es": "Aprovechemos el buen clima antes de que se nuble.",
        "en": "Let's take advantage of the good weather before it gets cloudy."
      }
    ],
    "gist": {
      "prompt": "What are Carla and Juan discussing?",
      "answer": "Wrapping up a project and taking a break.",
      "choices": [
        "Planning a new project.",
        "Wrapping up a project and taking a break.",
        "Discussing a disagreement.",
        "Organizing a meeting."
      ],
      "conceptIds": [
        "de-todas-formas",
        "al-final",
        "en-fin"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "What does Juan ask Carla to do first?",
      "answer": "Give him a hand with some papers.",
      "choices": [
        "Help him with the project.",
        "Give him a hand with some papers.",
        "Take a walk in the park.",
        "Finish her work first."
      ],
      "conceptIds": [
        "dar-una-mano"
      ],
      "rule": "Look for a specific request Juan makes to Carla."
    },
    "inference": {
      "prompt": "Why does Juan suggest taking a walk after finishing the task?",
      "answer": "To enjoy the good weather before it gets cloudy.",
      "choices": [
        "To enjoy the good weather before it gets cloudy.",
        "Because the park is nearby.",
        "To discuss more about the project.",
        "To celebrate the project's success."
      ],
      "conceptIds": [
        "dar-una-vuelta"
      ],
      "rule": "Consider why Juan thinks it's a good idea to take a walk."
    },
    "ear": {
      "prompt": "Which line means 'One way or another, the project is almost finished'?",
      "answer": "De todas formas, el proyecto está casi terminado.",
      "choices": [
        "De todas formas, el proyecto está casi terminado.",
        "Al final, el proyecto está casi terminado.",
        "Bueno, el proyecto está casi terminado.",
        "En fin, el proyecto está casi terminado."
      ],
      "conceptIds": [
        "de-todas-formas"
      ],
      "rule": "Identify the line that talks about the project being nearly done.",
      "line": 0
    },
    "meaning": {
      "prompt": "Translate 'Bueno, en fin, creo que merecemos un descanso ahora.'",
      "answer": "Well, anyway, I think we deserve a break now.",
      "choices": [
        "Well, anyway, I think we deserve a break now.",
        "In the end, I think we deserve a break now.",
        "Anyway, I think we need a rest now.",
        "Well, in short, I think we deserve a break now."
      ],
      "conceptIds": [
        "en-fin"
      ],
      "rule": "Find the English meaning of the specified Spanish line.",
      "line": 2
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "dar-una-vuelta"
      ],
      "rule": "Practice writing sentences about taking a walk."
    }
  },
  "71": {
    "setup": "In a park, two friends discuss their weekend plans.",
    "speakers": {
      "a": {
        "name": "Carlos",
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
        "es": "¿Qué planes tienes para el fin de semana?",
        "en": "What plans do you have for the weekend?"
      },
      {
        "speaker": "b",
        "es": "Puede que salga con amigos, pero no estoy seguro.",
        "en": "I might go out with friends, but I'm not sure."
      },
      {
        "speaker": "a",
        "es": "De todas formas, si cambias de opinión, avísame.",
        "en": "Regardless, if you change your mind, let me know."
      },
      {
        "speaker": "b",
        "es": "Claro, te aviso ya mismo si decido hacer algo diferente.",
        "en": "Sure, I'll let you know right now if I decide to do something different."
      },
      {
        "speaker": "a",
        "es": "Podemos dar una vuelta por el parque, ¿te parece?",
        "en": "We can take a walk in the park, what do you think?"
      },
      {
        "speaker": "b",
        "es": "Me parece bien. Desde ya, gracias por la invitación.",
        "en": "Sounds good to me. Thanks in advance for the invitation."
      },
      {
        "speaker": "a",
        "es": "Entonces, quedamos así. Es momento de disfrutar.",
        "en": "So, we agree on that. It's time to enjoy."
      },
      {
        "speaker": "b",
        "es": "Sí, al final lo importante es pasarla bien.",
        "en": "Yes, in the end, what's important is to have a good time."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Luis discussing?",
      "answer": "Their weekend plans.",
      "choices": [
        "Their weekend plans.",
        "A work project.",
        "A family event.",
        "A recent movie."
      ],
      "conceptIds": [
        "puede-que"
      ],
      "rule": "Identify the main topic of the conversation."
    },
    "detail": {
      "prompt": "What does Carlos suggest they do?",
      "answer": "Take a walk in the park.",
      "choices": [
        "Watch a movie.",
        "Take a walk in the park.",
        "Go to a restaurant.",
        "Visit a museum."
      ],
      "conceptIds": [
        "dar-una-vuelta"
      ],
      "rule": "Listen for specific suggestions made by Carlos."
    },
    "inference": {
      "prompt": "What is the main concern of Luis about his plans?",
      "answer": "He is unsure if he will go out with friends.",
      "choices": [
        "He is unsure if he will go out with friends.",
        "He doesn't want to spend money.",
        "He is tired and wants to rest.",
        "He needs to finish work first."
      ],
      "conceptIds": [
        "puede-que"
      ],
      "rule": "Consider Luis's uncertainty about his weekend plans."
    },
    "ear": {
      "prompt": "What does Luis say about changing his mind?",
      "answer": "Claro, te aviso ya mismo si decido hacer algo diferente.",
      "choices": [
        "Claro, te aviso ya mismo si decido hacer algo diferente.",
        "Claro, te aviso ya mismo si decido ir al cine.",
        "Claro, te aviso ya mismo si decido no salir.",
        "Claro, te aviso ya mismo si decido trabajar."
      ],
      "conceptIds": [
        "ya-mismo"
      ],
      "rule": "Focus on Luis's response about notifying Carlos.",
      "line": 3
    },
    "meaning": {
      "prompt": "What does Carlos mean by 'Es momento de disfrutar'?",
      "answer": "So, we agree on that. It's time to enjoy.",
      "choices": [
        "So, we agree on that. It's time to enjoy.",
        "It's time to decide.",
        "It's time to work.",
        "It's time to wait."
      ],
      "conceptIds": [
        "es-momento-de"
      ],
      "rule": "Translate Carlos's statement to understand its intent.",
      "line": 6
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "desde-ya"
      ],
      "rule": "Listen and write down what Luis says about the invitation."
    }
  },
  "72": {
    "setup": "In a Mexico City apartment, Carla helps Jorge with a self-form grammar lesson.",
    "speakers": {
      "a": {
        "name": "Carla",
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
        "es": "Jorge, ¿hiciste el proyecto tú mismo?",
        "en": "Jorge, did you do the project yourself?"
      },
      {
        "speaker": "b",
        "es": "Sí, lo hice yo mismo. Fue un poco difícil.",
        "en": "Yes, I did it myself. It was a bit difficult."
      },
      {
        "speaker": "a",
        "es": "¿Guardaste una copia para ti?",
        "en": "Did you keep a copy for yourself?"
      },
      {
        "speaker": "b",
        "es": "Claro, lo guardé para mí en la computadora.",
        "en": "Of course, I kept it for myself on the computer."
      },
      {
        "speaker": "a",
        "es": "¿Y cómo se ven tus compañeros? ¿Se ayudaron el uno al otro?",
        "en": "And how do your classmates look? Did they help each other?"
      },
      {
        "speaker": "b",
        "es": "Ellos se ven contentos. Sí, se ayudaron el uno al otro.",
        "en": "They look happy. Yes, they helped each other."
      },
      {
        "speaker": "a",
        "es": "Perfecto. Ahora, ¿quieres repasar conmigo?",
        "en": "Perfect. Now, do you want to review with me?"
      },
      {
        "speaker": "b",
        "es": "Sí, quiero repasar contigo. Me ayuda mucho.",
        "en": "Yes, I want to review with you. It helps me a lot."
      }
    ],
    "gist": {
      "prompt": "What is the main topic of Carla and Jorge's conversation?",
      "answer": "Reviewing self-form grammar and project work.",
      "choices": [
        "Carla's vacation plans.",
        "Reviewing self-form grammar and project work.",
        "Jorge's new computer.",
        "A cooking class they attended."
      ],
      "conceptIds": [
        "self-forms-map"
      ],
      "rule": "Identify the main theme discussed."
    },
    "detail": {
      "prompt": "What did Jorge do himself?",
      "answer": "He did the project himself.",
      "choices": [
        "He cooked dinner himself.",
        "He did the project himself.",
        "He cleaned the apartment himself.",
        "He fixed his bike himself."
      ],
      "conceptIds": [
        "el-mismo"
      ],
      "rule": "Look for what Jorge claimed to have done independently."
    },
    "inference": {
      "prompt": "How does Jorge feel about reviewing with Carla?",
      "answer": "He finds it helpful.",
      "choices": [
        "He finds it boring.",
        "He finds it helpful.",
        "He finds it unnecessary.",
        "He finds it confusing."
      ],
      "conceptIds": [
        "self-forms-tu"
      ],
      "rule": "Infer Jorge's feelings based on his response to Carla's offer."
    },
    "ear": {
      "prompt": "What did Jorge say about keeping a copy?",
      "answer": "Claro, lo guardé para mí en la computadora.",
      "choices": [
        "Claro, lo guardé para mí en el celular.",
        "Claro, lo guardé para mí en la computadora.",
        "Claro, lo guardó para mí en la computadora.",
        "Claro, lo guardé para ti en la computadora."
      ],
      "conceptIds": [
        "mi-preposicion"
      ],
      "rule": "Listen for Jorge's explanation about the copy.",
      "line": 3
    },
    "meaning": {
      "prompt": "Translate Carla's question about the classmates helping each other.",
      "answer": "And how do your classmates look? Did they help each other?",
      "choices": [
        "And how do your classmates look? Did they help each other?",
        "And how do your classmates look? Did they finish quickly?",
        "And how do your classmates feel? Did they help you?",
        "And how do your classmates feel? Did you help each other?"
      ],
      "conceptIds": [
        "uno-al-otro"
      ],
      "rule": "Focus on the question about classmates and mutual help.",
      "line": 4
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "conmigo"
      ],
      "rule": "Note the use of 'contigo' in the context of reviewing."
    }
  },
  "73": {
    "setup": "In a Mexico City cafe, Diego and Laura discuss their weekend plans.",
    "speakers": {
      "a": {
        "name": "Diego",
        "voice": "coral"
      },
      "b": {
        "name": "Laura",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Si hubiera sabido que tenías planes, no te habría molestado.",
        "en": "If I had known you had plans, I wouldn't have bothered you."
      },
      {
        "speaker": "b",
        "es": "No te preocupes, de hecho, habría tenido que cancelar de todas formas.",
        "en": "Don't worry, in fact, I would have had to cancel anyway."
      },
      {
        "speaker": "a",
        "es": "Bueno, tal vez haya otra oportunidad para reunirnos.",
        "en": "Well, maybe there's another opportunity for us to meet."
      },
      {
        "speaker": "b",
        "es": "Sí, una vez que haya terminado mi proyecto, tendré más tiempo.",
        "en": "Yes, once I have finished my project, I'll have more time."
      },
      {
        "speaker": "a",
        "es": "Perfecto, podemos platicar más entonces.",
        "en": "Perfect, we can chat more then."
      },
      {
        "speaker": "b",
        "es": "Si hubieras querido venir conmigo, te habría invitado.",
        "en": "If you had wanted to come with me, I would have invited you."
      },
      {
        "speaker": "a",
        "es": "Lo sé, pero habría tenido que terminar mis tareas antes.",
        "en": "I know, but I would have had to finish my tasks first."
      },
      {
        "speaker": "b",
        "es": "Está bien, siempre hay una próxima vez.",
        "en": "That's okay, there's always a next time."
      }
    ],
    "gist": {
      "prompt": "What are Diego and Laura discussing?",
      "answer": "Their weekend plans and potential future meeting.",
      "choices": [
        "Their weekend plans and potential future meeting.",
        "A recent misunderstanding between them.",
        "Their favorite cafe in Mexico City.",
        "The details of their past vacation."
      ],
      "conceptIds": [
        "hubiera",
        "conditional-perfect"
      ],
      "rule": "Focus on the main topic of the conversation."
    },
    "detail": {
      "prompt": "What does Diego say he would have done if he had known Laura's plans?",
      "answer": "He wouldn't have bothered her.",
      "choices": [
        "He wouldn't have bothered her.",
        "He would have invited her.",
        "He would have canceled his plans.",
        "He would have called her."
      ],
      "conceptIds": [
        "hubiera",
        "conditional-perfect"
      ],
      "rule": "Diego mentions what he would have done in response to knowing Laura's plans."
    },
    "inference": {
      "prompt": "What can be inferred about Laura's current situation?",
      "answer": "She is busy with a project.",
      "choices": [
        "She is busy with a project.",
        "She is upset with Diego.",
        "She is planning a surprise for Diego.",
        "She is traveling soon."
      ],
      "conceptIds": [
        "una-vez-que-haya"
      ],
      "rule": "Look for clues about Laura's commitments."
    },
    "ear": {
      "prompt": "What does Diego say to Laura about future meetings?",
      "answer": "Bueno, tal vez haya otra oportunidad para reunirnos.",
      "choices": [
        "Bueno, tal vez haya otra oportunidad para reunirnos.",
        "Bueno, tal vez haya espacio para nosotros.",
        "Bueno, tal vez hayas visto a alguien más.",
        "Bueno, tal vez haya terminado mi proyecto."
      ],
      "conceptIds": [
        "haya"
      ],
      "rule": "Listen for Diego's suggestion about meeting later.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does Laura say about her project?",
      "answer": "Yes, once I have finished my project, I'll have more time.",
      "choices": [
        "Yes, once I have finished my project, I'll have more time.",
        "Once I have started my project, I'll be busy.",
        "Once the project is assigned, I'll have more time.",
        "Once I forget the project, I'll have more time."
      ],
      "conceptIds": [
        "una-vez-que-haya"
      ],
      "rule": "Focus on what Laura says regarding her project timeline.",
      "line": 3
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "una-vez-que-haya"
      ],
      "rule": "Note how future time is indicated after completing something."
    }
  },
  "74": {
    "setup": "In a Mexico City coffee shop, two friends discuss a surprising event.",
    "speakers": {
      "a": {
        "name": "Luis",
        "voice": "coral"
      },
      "b": {
        "name": "María",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "¿De veras que viste a Juan en la fiesta anoche?",
        "en": "Really, you saw Juan at the party last night?"
      },
      {
        "speaker": "b",
        "es": "Sí, de hecho, él me dijo que se mudará a un nuevo departamento.",
        "en": "Yes, in fact, he told me he will move to a new apartment."
      },
      {
        "speaker": "a",
        "es": "¿En serio? No sabía que planeaba mudarse.",
        "en": "Seriously? I didn't know he was planning to move."
      },
      {
        "speaker": "b",
        "es": "En verdad, ya había encontrado un lugar cerca del centro.",
        "en": "Actually, he had already found a place near downtown."
      },
      {
        "speaker": "a",
        "es": "Realmente espero que le vaya bien allí.",
        "en": "I really hope it goes well for him there."
      },
      {
        "speaker": "b",
        "es": "Sí, él está muy emocionado. De verdad, gracias por preguntar.",
        "en": "Yes, he is very excited. Really, thank you for asking."
      },
      {
        "speaker": "a",
        "es": "De nada, siempre es bueno saber de los amigos.",
        "en": "You're welcome, it's always good to know about friends."
      },
      {
        "speaker": "b",
        "es": "Exactamente, y espero que podamos visitarlo pronto.",
        "en": "Exactly, and I hope we can visit him soon."
      }
    ],
    "gist": {
      "prompt": "What are Luis and María discussing?",
      "answer": "They are discussing Juan's plan to move to a new apartment.",
      "choices": [
        "They are discussing Juan's plan to move to a new apartment.",
        "They are planning a surprise party for Juan.",
        "They are talking about a vacation they took together.",
        "They are discussing a new coffee shop opening in town."
      ],
      "conceptIds": [
        "de-veras",
        "de-hecho",
        "en-serio"
      ],
      "rule": "Think about the main event they are talking about."
    },
    "detail": {
      "prompt": "Where is Juan planning to move?",
      "answer": "Near downtown.",
      "choices": [
        "Near downtown.",
        "To a different city.",
        "To the suburbs.",
        "To another country."
      ],
      "conceptIds": [
        "de-veras",
        "de-hecho",
        "en-serio"
      ],
      "rule": "Look for location details in the conversation."
    },
    "inference": {
      "prompt": "How does María feel about Juan's news?",
      "answer": "She is supportive and happy for him.",
      "choices": [
        "She is supportive and happy for him.",
        "She is indifferent to his news.",
        "She is upset about his decision.",
        "She is confused about his plans."
      ],
      "conceptIds": [
        "de-veras",
        "en-verdad",
        "de-nada"
      ],
      "rule": "Consider María's reactions and comments."
    },
    "ear": {
      "prompt": "What does María say after Luis asks about Juan?",
      "answer": "Sí, de hecho, él me dijo que se mudará a un nuevo departamento.",
      "choices": [
        "Sí, de hecho, él me dijo que se mudará a un nuevo departamento.",
        "Sí, de hecho, él me dijo que tiene un nuevo trabajo.",
        "Sí, de hecho, él me dijo que quiere viajar.",
        "Sí, de hecho, él me dijo que compró un carro."
      ],
      "conceptIds": [
        "de-hecho"
      ],
      "rule": "Pick the line that continues the conversation about Juan.",
      "line": 1
    },
    "meaning": {
      "prompt": "What does Luis say after María mentions Juan's excitement?",
      "answer": "You're welcome, it's always good to know about friends.",
      "choices": [
        "You're welcome, it's always good to know about friends.",
        "Really, I didn't know.",
        "Seriously, that's surprising.",
        "In fact, I should visit soon."
      ],
      "conceptIds": [
        "de-nada"
      ],
      "rule": "Identify the response to María's gratitude.",
      "line": 6
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "realmente",
        "de-nada"
      ],
      "rule": "Practice expressing hope for someone's well-being."
    }
  },
  "75": {
    "setup": "In a Mexico City coffee shop, two friends discuss their plans for the weekend.",
    "speakers": {
      "a": {
        "name": "Carlos",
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
        "es": "Ni bien termine mi trabajo, te llamo.",
        "en": "As soon as I finish my work, I'll call you."
      },
      {
        "speaker": "b",
        "es": "Perfecto, porque sí o sí tenemos que ir al cine.",
        "en": "Perfect, because we definitely have to go to the cinema."
      },
      {
        "speaker": "a",
        "es": "Sea lo que sea, quiero ver esa película nueva.",
        "en": "No matter what, I want to see that new movie."
      },
      {
        "speaker": "b",
        "es": "De una vez por todas, hay que decidir qué horas nos convienen.",
        "en": "Once and for all, we have to decide what times work for us."
      },
      {
        "speaker": "a",
        "es": "No importa la hora, puedo ajustar mi agenda.",
        "en": "The time doesn't matter, I can adjust my schedule."
      },
      {
        "speaker": "b",
        "es": "Entonces, quedamos para las 7, ¿te parece?",
        "en": "So, shall we meet at 7, does that work for you?"
      },
      {
        "speaker": "a",
        "es": "Sí, a esa hora está bien. Ni bien confirme, te aviso.",
        "en": "Yes, that time is fine. As soon as I confirm, I'll let you know."
      },
      {
        "speaker": "b",
        "es": "Perfecto, entonces nos vemos el sábado.",
        "en": "Perfect, then we'll see each other on Saturday."
      }
    ],
    "gist": {
      "prompt": "What are Carlos and Diego discussing?",
      "answer": "Their plans to go to the cinema.",
      "choices": [
        "Their plans to go to the cinema.",
        "Their work schedules.",
        "Their favorite movies.",
        "Their weekend trip."
      ],
      "conceptIds": [
        "ni-bien",
        "si-o-si"
      ],
      "rule": "Consider the context of their conversation."
    },
    "detail": {
      "prompt": "Why does Diego say they definitely have to go to the cinema?",
      "answer": "Because they want to see a new movie.",
      "choices": [
        "Because they want to see a new movie.",
        "Because they have free tickets.",
        "Because it's a special event.",
        "Because they are meeting someone there."
      ],
      "conceptIds": [
        "si-o-si"
      ],
      "rule": "Look at Diego's reason for their plans."
    },
    "inference": {
      "prompt": "What can be inferred about Carlos's schedule?",
      "answer": "Carlos's schedule is flexible.",
      "choices": [
        "Carlos's schedule is flexible.",
        "Carlos is very busy.",
        "Carlos prefers morning activities.",
        "Carlos doesn't like movies."
      ],
      "conceptIds": [
        "ni-bien",
        "no-importa"
      ],
      "rule": "Consider Carlos's response about adjusting time."
    },
    "ear": {
      "prompt": "¿Qué dice Carlos sobre cuando llamará?",
      "answer": "Ni bien termine mi trabajo, te llamo.",
      "choices": [
        "Ni bien termine mi trabajo, te llamo.",
        "Ni bien termine mi día, te llamo.",
        "Ni bien termine mi tarea, te llamo.",
        "Ni bien termine mi proyecto, te llamo."
      ],
      "conceptIds": [
        "ni-bien"
      ],
      "rule": "Recall Carlos's words about calling.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Carlos say about his work?",
      "answer": "As soon as I finish my work, I'll call you.",
      "choices": [
        "As soon as I finish my work, I'll call you.",
        "I have to work late, I'll call you.",
        "I'll call you after lunch.",
        "I finished work, I'll call you soon."
      ],
      "conceptIds": [
        "ni-bien"
      ],
      "rule": "Focus on Carlos's timing about calling Diego.",
      "line": 0
    },
    "dictation": {
      "line": 5,
      "conceptIds": [
        "no-importa"
      ],
      "rule": "Focus on the agreement about meeting time."
    }
  },
  "76": {
    "setup": "In a Mexico City cafe, two friends discuss weekend plans and a change in schedule.",
    "speakers": {
      "a": {
        "name": "Carlos",
        "voice": "coral"
      },
      "b": {
        "name": "Ana",
        "voice": "ash"
      }
    },
    "lines": [
      {
        "speaker": "a",
        "es": "Es que no puedo ir al cine mañana.",
        "en": "The thing is, I can't go to the movies tomorrow."
      },
      {
        "speaker": "b",
        "es": "¿Por qué no puedes ir?",
        "en": "Why can't you go?"
      },
      {
        "speaker": "a",
        "es": "Es más, tengo que trabajar hasta tarde.",
        "en": "What's more, I have to work late."
      },
      {
        "speaker": "b",
        "es": "¡Qué lástima! Ya habíamos quedado.",
        "en": "What a shame! We had already planned."
      },
      {
        "speaker": "a",
        "es": "Lo sé, pero para entonces ya estaré en la oficina.",
        "en": "I know, but by then I'll already be at the office."
      },
      {
        "speaker": "b",
        "es": "Bueno, podemos platicar cuando termines.",
        "en": "Well, we can chat when you finish."
      },
      {
        "speaker": "a",
        "es": "Sí, y para entonces, tal vez podamos tomar un café.",
        "en": "Yes, and by then, maybe we can have a coffee."
      },
      {
        "speaker": "b",
        "es": "¡Claro, me parece una buena idea!",
        "en": "Sure, that sounds like a good idea!"
      }
    ],
    "gist": {
      "prompt": "What is Carlos's main issue with the movie plan?",
      "answer": "Carlos has to work late and can't go to the movies.",
      "choices": [
        "Carlos has to work late and can't go to the movies.",
        "Carlos forgot about the movie plan.",
        "Carlos doesn't like the movie anymore.",
        "Carlos wants to do something else instead."
      ],
      "conceptIds": [
        "es-que",
        "es-mas",
        "para-entonces"
      ],
      "rule": "Summarize the main reason for Carlos's change in plans."
    },
    "detail": {
      "prompt": "What does Ana suggest after Carlos mentions his work?",
      "answer": "Ana suggests they chat when Carlos finishes work.",
      "choices": [
        "Ana suggests they chat when Carlos finishes work.",
        "Ana suggests they cancel the plan entirely.",
        "Ana suggests they go to the movies another day.",
        "Ana suggests Carlos skips work."
      ],
      "conceptIds": [
        "no-se-preocupe"
      ],
      "rule": "Look for Ana's proposed solution after Carlos's reason."
    },
    "inference": {
      "prompt": "Why might Ana not be upset about the change?",
      "answer": "Ana is flexible and suggests meeting for coffee instead.",
      "choices": [
        "Ana is flexible and suggests meeting for coffee instead.",
        "Ana doesn't really like movies.",
        "Ana has other plans anyway.",
        "Ana forgot about the original plan."
      ],
      "conceptIds": [
        "que-bueno-que"
      ],
      "rule": "Consider Ana's response and her attitude towards the change."
    },
    "ear": {
      "prompt": "What does Carlos say about his work schedule?",
      "answer": "Es más, tengo que trabajar hasta tarde.",
      "choices": [
        "Es más, tengo que trabajar hasta tarde.",
        "Es más, tengo que salir temprano.",
        "Es más, no tengo trabajo mañana.",
        "Es más, voy a ir al cine."
      ],
      "conceptIds": [
        "es-mas"
      ],
      "rule": "Listen for Carlos's explanation of why he can't go.",
      "line": 2
    },
    "meaning": {
      "prompt": "What does Carlos express about his schedule with 'Es más, tengo que trabajar hasta tarde'?",
      "answer": "What's more, I have to work late.",
      "choices": [
        "What's more, I have to work late.",
        "What's more, I will finish early.",
        "What's more, I don't have work tomorrow.",
        "What's more, I am going to the movies."
      ],
      "conceptIds": [
        "es-mas"
      ],
      "rule": "Translate Carlos's reason for not going to the movies.",
      "line": 2
    },
    "dictation": {
      "line": 6,
      "conceptIds": [
        "para-entonces"
      ],
      "rule": "Write down Carlos's suggestion about meeting for coffee."
    }
  },
  "77": {
    "setup": "In a Mexico City apartment, friends Carla and Diego discuss a past disagreement and making amends.",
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
        "es": "Si lo hubieras hecho con cariño, no me habría molestado.",
        "en": "If you had done it nicely, I would not have been upset."
      },
      {
        "speaker": "b",
        "es": "Lo siento, Carla. No era mi intención.",
        "en": "I'm sorry, Carla. That wasn't my intention."
      },
      {
        "speaker": "a",
        "es": "Está bien. A veces ni tú ni yo sabemos cómo reaccionar.",
        "en": "It's okay. Sometimes neither you nor I know how to react."
      },
      {
        "speaker": "b",
        "es": "¿Hacemos un trato para mejorar nuestra comunicación?",
        "en": "Shall we make a deal to improve our communication?"
      },
      {
        "speaker": "a",
        "es": "Sí, hagamos un trato. Y si algo pasa, hablemos con cariño.",
        "en": "Yes, let's make a deal. And if something happens, let's talk nicely."
      },
      {
        "speaker": "b",
        "es": "Exacto. Ayer me tuve que ir temprano y no pude explicarme.",
        "en": "Exactly. Yesterday I had to leave early and couldn't explain myself."
      },
      {
        "speaker": "a",
        "es": "Entiendo. La próxima vez, avísame por el celular.",
        "en": "I understand. Next time, let me know by cellphone."
      },
      {
        "speaker": "b",
        "es": "Claro, lo haré. Gracias por tu comprensión.",
        "en": "Of course, I will. Thanks for your understanding."
      }
    ],
    "gist": {
      "prompt": "What are Carla and Diego discussing in this conversation?",
      "answer": "They are discussing a past disagreement and making amends.",
      "choices": [
        "They are planning a trip.",
        "They are discussing a past disagreement and making amends.",
        "They are organizing a party.",
        "They are talking about their jobs."
      ],
      "conceptIds": [
        "con-carino",
        "hacer-un-trato",
        "me-tuve-que-ir"
      ],
      "rule": "Focus on the overall topic of the conversation."
    },
    "detail": {
      "prompt": "What did Diego apologize for?",
      "answer": "For not doing something nicely, which upset Carla.",
      "choices": [
        "For not calling Carla.",
        "For arriving late to a meeting.",
        "For not doing something nicely, which upset Carla.",
        "For not completing a task."
      ],
      "conceptIds": [
        "con-carino"
      ],
      "rule": "Look for what Diego admits was unintentional."
    },
    "inference": {
      "prompt": "Why did Diego mention he had to leave early?",
      "answer": "To explain why he couldn't express himself during the disagreement.",
      "choices": [
        "To justify missing a meeting.",
        "To explain why he couldn't express himself during the disagreement.",
        "To make an excuse for being late.",
        "To emphasize he was busy."
      ],
      "conceptIds": [
        "me-tuve-que-ir"
      ],
      "rule": "Consider the context of explaining past actions."
    },
    "ear": {
      "prompt": "Identify the line that includes 'con cariño'.",
      "answer": "Si lo hubieras hecho con cariño, no me habría molestado.",
      "choices": [
        "Si lo hubieras hecho con cariño, no me habría molestado.",
        "Claro, lo haré. Gracias por tu comprensión.",
        "A veces ni tú ni yo sabemos cómo reaccionar.",
        "Entiendo. La próxima vez, avísame por el celular."
      ],
      "conceptIds": [
        "con-carino"
      ],
      "rule": "Listen for the phrase 'con cariño'.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does 'Ayer me tuve que ir temprano' mean?",
      "answer": "Exactly. Yesterday I had to leave early and couldn't explain myself.",
      "choices": [
        "Exactly. Yesterday I had to leave early and couldn't explain myself.",
        "Yesterday I arrived early.",
        "Yesterday I had to work late.",
        "Yesterday I stayed late."
      ],
      "conceptIds": [
        "me-tuve-que-ir"
      ],
      "rule": "Translate the entire line.",
      "line": 5
    },
    "dictation": {
      "line": 3,
      "conceptIds": [
        "hacer-un-trato"
      ],
      "rule": "Focus on the complete sentence structure."
    }
  },
  "78": {
    "setup": "In a Mexico City park, Ana and Luis discuss missed opportunities.",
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
        "es": "Si hubiera sabido que estabas aquí, habría venido antes.",
        "en": "If I had known you were here, I would have come earlier."
      },
      {
        "speaker": "b",
        "es": "No te preocupes, Ana. Ni bien llegué, te mandé un mensaje.",
        "en": "Don't worry, Ana. As soon as I arrived, I sent you a message."
      },
      {
        "speaker": "a",
        "es": "¿De veras? No recibí nada en mi celular.",
        "en": "Really? I didn't receive anything on my cell phone."
      },
      {
        "speaker": "b",
        "es": "Es que quizá haya un problema con la señal aquí.",
        "en": "The thing is, maybe there's a problem with the signal here."
      },
      {
        "speaker": "a",
        "es": "Por suerte, ya estamos aquí juntos.",
        "en": "Fortunately, we're together here now."
      },
      {
        "speaker": "b",
        "es": "Sí, y sea lo que sea, me alegra verte.",
        "en": "Yes, and no matter what, I'm happy to see you."
      },
      {
        "speaker": "a",
        "es": "De todos modos, si hubiera sabido antes, habría traído algo para comer.",
        "en": "Anyway, if I had known earlier, I would have brought something to eat."
      },
      {
        "speaker": "b",
        "es": "No importa, hay un café cerca por si queremos ir más tarde.",
        "en": "It doesn't matter, there's a café nearby in case we want to go later."
      }
    ],
    "gist": {
      "prompt": "What are Ana and Luis discussing in the park?",
      "answer": "Missed opportunities and plans.",
      "choices": [
        "Missed opportunities and plans.",
        "A new café nearby.",
        "A problem with Ana's cell phone.",
        "The weather in Mexico City."
      ],
      "conceptIds": [
        "hubiera",
        "ni-bien",
        "de-veras",
        "es-que",
        "por-suerte",
        "sea-lo-que-sea",
        "no-importa"
      ],
      "rule": "Focus on the main topic of their conversation."
    },
    "detail": {
      "prompt": "What does Luis mention about the signal?",
      "answer": "Maybe there's a problem with the signal here.",
      "choices": [
        "Maybe there's a problem with the signal here.",
        "The signal is perfect.",
        "The signal is too strong.",
        "There's no signal at all."
      ],
      "conceptIds": [
        "es-que",
        "haya"
      ],
      "rule": "Look for specific details Luis provides about the situation."
    },
    "inference": {
      "prompt": "Why didn't Ana receive Luis's message?",
      "answer": "There might be a problem with the signal.",
      "choices": [
        "There might be a problem with the signal.",
        "Luis forgot to send it.",
        "Ana's phone is off.",
        "The message was sent to the wrong number."
      ],
      "conceptIds": [
        "es-que",
        "haya"
      ],
      "rule": "Consider what Luis suggests about the signal."
    },
    "ear": {
      "prompt": "Which line did you hear?",
      "answer": "Si hubiera sabido que estabas aquí, habría venido antes.",
      "choices": [
        "Si hubiera sabido que estabas aquí, habría venido antes.",
        "Si hubiera querido, habría llegado antes.",
        "Si hubiera un problema, habría avisado antes.",
        "Si hubiera tiempo, habría terminado antes."
      ],
      "conceptIds": [
        "hubiera",
        "conditional-perfect"
      ],
      "rule": "Listen for the specific words and structure used.",
      "line": 0
    },
    "meaning": {
      "prompt": "What does Luis mean when he says, 'Ni bien llegué, te mandé un mensaje'?",
      "answer": "Don't worry, Ana. As soon as I arrived, I sent you a message.",
      "choices": [
        "Don't worry, Ana. As soon as I arrived, I sent you a message.",
        "I will send you a message when I arrive.",
        "I sent you a message after you arrived.",
        "I forgot to send you a message."
      ],
      "conceptIds": [
        "ni-bien"
      ],
      "rule": "Focus on the timing and action described.",
      "line": 1
    },
    "dictation": {
      "line": 7,
      "conceptIds": [
        "no-importa",
        "haya"
      ],
      "rule": "Listen for the complete sentence and its meaning."
    }
  }
}
