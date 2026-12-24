import type { OverviewWord } from "./lesson-types"

export const LESSON_OVERVIEWS: Record<number, OverviewWord[]> = {
  1: [
    {
      conceptId: "verse",
      word: "verse",
      meaning: "How you look.",
      note: "Use verse for appearance in the moment: tired, older in this light, good today. It is not who you resemble.",
      examples: [
        { es: "Te ves cansado.", en: "You look tired." },
        { es: "Me veo mayor con esta luz.", en: "I look older in this light." },
        { es: "Se ve bien hoy.", en: "He/She looks good today." },
        { es: "Te ves bien.", en: "You look good." },
        { es: "Se ve que dormiste mal.", en: "It’s obvious you slept badly." },
      ],
      related: [
        {
          conceptId: "como-me-veo",
          form: "¿Cómo me veo?",
          meaning: "How do I look?",
          examples: [{ es: "¿Cómo me veo?", en: "How do I look?" },
      { es: "¿Cómo me veo con esto?", en: "How do I look in this?" },
    ],
        },
        {
          conceptId: "se-ve-que",
          form: "se ve que…",
          meaning: "It’s obvious that… / you can tell that…",
          note: "This is not a literal “it sees that.” In casual Mexican Spanish, prefer it over es obvio que.",
          examples: [
            { es: "Se ve que tienes prisa.", en: "It’s obvious you’re in a hurry." },
            { es: "Se ve que estudiaste.", en: "You can tell you studied." },
          ],
        },
        {
          conceptId: "con-feature",
          form: "con + feature",
          meaning: "After con, skip the article.",
          note: "Say con barba or con gafas for a general look. Keep the article only when you mean one specific item.",
          examples: [
            { es: "Me veo distinto con barba.", en: "I look different with a beard." },
            { es: "Nos vemos distintos con gafas.", en: "We look different with glasses." },
          ],
        },
      ],
    },
    {
      conceptId: "parecer",
      word: "parecer",
      meaning: "How you seem.",
      note: "Parecer is an impression, and the impression can be wrong. Pareces cansado is a vibe, not a family resemblance.",
      examples: [
        { es: "Pareces más joven.", en: "You seem younger." },
        { es: "Parezco enojado, pero no lo estoy.", en: "I seem angry, but I’m not." },
        { es: "Parece fácil, pero no lo es.", en: "It seems easy, but it isn’t." },
      ],
      related: [
        {
          conceptId: "parece-que",
          form: "parece que…",
          meaning: "It looks like… / it seems that…",
          note: "Use this for a prediction or a general impression, such as weather or what someone is about to do.",
          examples: [
            { es: "Parece que va a llover.", en: "It looks like it’s going to rain." },
            { es: "Parece que ya llegaron.", en: "It looks like they already arrived." },
          ],
        },
        {
          conceptId: "parece-mentira-que",
          form: "parece mentira que…",
          meaning: "It seems unreal that… Often with the subjunctive.",
          note: "This is stronger than parece que. It marks disbelief that something is already true.",
          examples: [
            {
              es: "Parece mentira que ya sea marzo.",
              en: "It seems unreal that it’s already March.",
            },
            { es: "Parece mentira que ya se hayan ido.", en: "It seems unreal that they already left." },
          ],
        },
      ],
    },
    {
      conceptId: "parecerse-a",
      word: "parecerse a",
      meaning: "Who you resemble.",
      note: "Use parecerse a with a person. Me parezco a mi papá is family resemblance, not a mood.",
      examples: [
        { es: "Me parezco a mi papá.", en: "I look like my dad." },
        { es: "Te pareces a tu mamá.", en: "You look like your mom." },
        { es: "Ella se parece a su hermana.", en: "She looks like her sister." },
      ],
    },
  ],
  2: [
    {
      conceptId: "quise",
      word: "quise",
      meaning: "I wanted to, referring to a specific past occasion or period.",
      note: "Quise is the preterite of querer. It looks at that wanting as a whole, whether it lasted a moment or longer. It can imply an attempt, but it does not guarantee one. If you need to say you tried, intenté is more precise.",
      examples: [
        { es: "Quise rentar este departamento.", en: "I wanted to rent this apartment." },
        { es: "Quiso apartarlo ayer.", en: "He wanted to reserve it yesterday." },
        { es: "Quise llamarte, pero no tenía tu número.", en: "I wanted to call you, but I didn’t have your number." },
        { es: "Quise salir, pero no pude.", en: "I wanted to go out, but I couldn’t." },
        { es: "Quise abrir la puerta, pero no pude.", en: "I tried to open the door, but I couldn’t." },
      ],
      related: [
        {
          conceptId: "no-quise",
          form: "no quise",
          meaning: "I didn’t want to, often implying a decision not to do something.",
          note: "The preterite presents that unwillingness as a whole, whether it lasted a moment or years. It does not always mean a hard refusal. No quise molestarte is I didn’t mean to bother you.",
          examples: [
            { es: "No quise firmar el contrato.", en: "I chose not to sign the contract." },
            { es: "No quise molestarte.", en: "I didn’t mean to bother you." },
            { es: "No quise salir anoche.", en: "I didn’t want to go out last night." },
            { es: "Durante años, no quise hablar con él.", en: "For years, I didn’t want to talk to him." },
            { es: "No quise ir a la fiesta, así que me quedé en casa.", en: "I chose not to go to the party, so I stayed home." },
          ],
        },
      ],
    },
    {
      conceptId: "queria",
      word: "quería",
      meaning: "I wanted to, describing a past desire without emphasizing when it began or ended.",
      note: "Quería is the imperfect of querer. You can still act on that desire: Quería vivir en México, así que me mudé. The contrast with quise is preterite versus imperfect, not tried versus wanted.",
      examples: [
        { es: "Quería un lugar más grande.", en: "I wanted a bigger place." },
        { es: "Queríamos vivir cerca del metro.", en: "We wanted to live near the metro." },
        { es: "Quería vivir en México, así que me mudé.", en: "I wanted to live in Mexico, so I moved." },
        { es: "Quería salir, así que salí.", en: "I wanted to go out, so I did." },
      ],
      related: [
        {
          conceptId: "no-queria",
          form: "no quería",
          meaning: "I didn’t want to, describing how I felt at the time.",
          note: "No quería describes how you felt then. No quise presents that unwillingness as a completed whole.",
          examples: [
            { es: "No quería firmar el contrato.", en: "I didn’t want to sign the contract." },
            { es: "No quería pelear con el administrador.", en: "I didn’t want to argue with the building manager." },
            { es: "No quería ir a la fiesta, pero fui.", en: "I didn’t want to go to the party, but I went." },
          ],
        },
      ],
    },
    {
      conceptId: "mudarse",
      word: "mudarse",
      meaning: "To move residence.",
      note: "Mudarse a names the destination. Mudarse de names the place you are leaving.",
      examples: [
        { es: "Me mudé el mes pasado.", en: "I moved last month." },
        { es: "Se mudaron a Roma Norte.", en: "They moved to Roma Norte." },
        { es: "Me voy a mudar a otro departamento.", en: "I’m going to move to another apartment." },
      ],
    },
    {
      conceptId: "apartar",
      word: "apartar",
      meaning: "To reserve or put a hold on something.",
      examples: [
        { es: "Ya lo habían apartado.", en: "Someone had already reserved it." },
        { es: "¿Me apartas una mesa para las ocho?", en: "Can you reserve a table for eight o’clock?" },
        { es: "Quiero apartar el departamento.", en: "I want to put a hold on the apartment." },
      ],
    },
  ],
  3: [
    {
      conceptId: "decidir",
      word: "decidir",
      meaning: "To decide. Follow it with a bare infinitive.",
      examples: [
        { es: "Decidí quedarme en México.", en: "I decided to stay in Mexico." },
        { es: "¿Ya decidiste vender?", en: "Did you already decide to sell?" },
      ],
    },
    {
      conceptId: "intentar",
      word: "intentar",
      meaning: "To try. Follow it with a bare infinitive, no a.",
      examples: [
        { es: "Intento mejorar mi español.", en: "I’m trying to improve my Spanish." },
        { es: "Intenté llamar dos veces.", en: "I tried to call twice." },
      ],
    },
    {
      conceptId: "dejar-de",
      word: "dejar de",
      meaning: "To stop doing something.",
      examples: [
        { es: "Dejé de tomar alcohol.", en: "I stopped drinking alcohol." },
        { es: "Dejamos de gastar en anuncios.", en: "We stopped spending on ads." },
      ],
    },
    {
      conceptId: "pensar-en",
      word: "pensar en",
      meaning: "To think about doing something.",
      examples: [
        { es: "Estoy pensando en vender mi negocio.", en: "I’m thinking about selling my business." },
        { es: "¿En qué estás pensando?", en: "What are you thinking about?" },
      ],
    },
    {
      conceptId: "acabar-de",
      word: "acabar de",
      meaning: "To have just done something.",
      examples: [
        { es: "Acabo de terminar de trabajar.", en: "I just finished working." },
        { es: "Acaban de firmar el contrato.", en: "They just signed the contract." },
        { es: "Acabo de mandar el archivo.", en: "I just sent the file." },
        { es: "Acabo de colgar.", en: "I just hung up." },
      ],
    },
    {
      conceptId: "vale-la-pena",
      word: "vale la pena",
      meaning: "It’s worth doing. Follow it with an infinitive.",
      examples: [
        { es: "Vale la pena intentarlo.", en: "It’s worth trying." },
        { es: "No vale la pena pelear.", en: "It’s not worth fighting." },
      ],
    },
  ],
  4: [
    {
      conceptId: "object-pronouns",
      word: "object pronouns",
      meaning: "They stand in for the person or thing. Put them before a conjugated verb, or attach them to an infinitive.",
      examples: [
        { es: "La llamo mañana.", en: "I’ll call her tomorrow." },
        { es: "Le escribí anoche.", en: "I wrote to her/him last night." },
        { es: "Quiero invitarla a salir.", en: "I want to ask her out." },
      ],
      related: [
        {
          conceptId: "double-object-pronouns",
          form: "me lo / te lo / se lo",
          meaning: "Indirect pronoun first, then direct.",
          examples: [
            { es: "Me lo dijo Ana.", en: "Ana told me." },
            { es: "Se lo voy a contar mañana.", en: "I’m going to tell him/her tomorrow." },
          ],
        },
      ],
    },
    {
      conceptId: "enterarse-de",
      word: "enterarse de",
      meaning: "To find out about something.",
      examples: [
        { es: "Acabo de enterarme de que está soltera.", en: "I just found out that she’s single." },
        { es: "¿Cómo te enteraste?", en: "How did you find out?" },
      ],
    },
    {
      conceptId: "caer-bien",
      word: "caer bien",
      meaning: "To like someone’s vibe.",
      examples: [{ es: "Me caes muy bien.", en: "I really like you (as a person)." },
      { es: "Tu hermana me cae muy bien.", en: "I really like your sister." },
    ],
    },
    {
      conceptId: "terminar-con",
      word: "terminar con",
      meaning: "To break up with someone.",
      examples: [
        { es: "Terminó con su novio.", en: "She broke up with her boyfriend." },
        { es: "Terminé con ella el mes pasado.", en: "I broke up with her last month." },
      ],
    },
  ],
  5: [
    {
      conceptId: "ponerse",
      word: "ponerse",
      meaning: "A feeling that comes over you.",
      examples: [
        { es: "Me puse nervioso.", en: "I got nervous." },
        { es: "Se puso contenta.", en: "She got happy." },
        { es: "Me pongo nervioso antes de hablar.", en: "I get nervous before speaking." },
      ],
    },
    {
      conceptId: "enojarse",
      word: "enojarse",
      meaning: "To get angry. Use con or por to name the trigger.",
      examples: [
        { es: "Me enojé.", en: "I got angry." },
        { es: "Me enojé con el tráfico.", en: "I got angry at the traffic." },
      ],
    },
    {
      conceptId: "esperar-que",
      word: "esperar que",
      meaning: "To hope that. The next verb is subjunctive.",
      examples: [
        { es: "Espero que todo salga bien.", en: "I hope everything goes well." },
        { es: "Espero que te diviertas.", en: "I hope you have a good time." },
      ],
    },
    {
      conceptId: "me-da-gusto-que",
      word: "me da gusto que",
      meaning: "I’m glad that. The next verb is subjunctive.",
      examples: [
        { es: "Me da gusto que estés aquí.", en: "I’m glad you’re here." },
        { es: "Me alegra que hayas venido.", en: "I’m glad you came." },
      ],
    },
    {
      conceptId: "sentir-temer-que",
      word: "sentir / temer que",
      meaning: "Sorry that / afraid that. The next verb is subjunctive.",
      examples: [
        { es: "Siento que no puedas venir.", en: "I’m sorry you can’t come." },
        { es: "Temo que llegue tarde.", en: "I’m afraid he’ll arrive late." },
      ],
    },
  ],
  6: [
    {
      conceptId: "preterite",
      word: "preterite",
      meaning: "One completed event.",
      note: "Use the preterite when the action starts and ends in the story: last night, at eleven, yesterday.",
      examples: [
        { es: "Apenas dormí anoche.", en: "I barely slept last night." },
        { es: "Llegué a las once.", en: "I arrived at eleven." },
        { es: "Ayer terminé tarde.", en: "I finished late yesterday." },
        { es: "Un día se fue la luz.", en: "One day the power went out." },
        { es: "Esa noche no dormí.", en: "That night I didn’t sleep." },
        { es: "En medio de la reunión, conté la historia.", en: "In the middle of the meeting, I told the story." },
      ],
    },
    {
      conceptId: "imperfect",
      word: "imperfect",
      meaning: "Background, a scene, or a habit.",
      note: "The imperfect paints what was already true: a habit, a scene, or knowledge that was already there.",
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
      conceptId: "supe",
      word: "supe",
      meaning: "The moment you found out.",
      note: "Supe is the click of finding out. Sabía is knowledge you already had before that moment.",
      examples: [
        { es: "Supe la noticia ayer.", en: "I found out the news yesterday." },
        { es: "Cuando supe, ya era tarde.", en: "When I found out, it was already late." },
      ],
      related: [
        {
          conceptId: "sabia",
          form: "sabía",
          meaning: "Knowledge you already had.",
          examples: [
            { es: "Sabía la dirección, pero no la recordé.", en: "I knew the address, but I didn’t remember it." },
            { es: "Ya sabía que ibas a llegar tarde.", en: "I already knew you were going to arrive late." },
          ],
        },
      ],
    },
  ],
  7: [
    {
      conceptId: "verse",
      word: "verse",
      meaning: "How you look. Review from lesson 1.",
      examples: [
        { es: "Te ves bien.", en: "You look good." },
        { es: "Se ve que dormiste mal.", en: "It’s obvious you slept badly." },
        { es: "Te ves cansado.", en: "You look tired." },
        { es: "Me veo mayor con esta luz.", en: "I look older in this light." },
        { es: "Se ve bien hoy.", en: "He/She looks good today." },
      ],
    },
    {
      conceptId: "quise-vs-queria",
      word: "quise / quería",
      meaning: "A specific past occasion or period vs. a past desire without emphasizing when it began or ended.",
      note: "Quise is preterite. Quería is imperfect. Quise mudarme can mean I wanted to move, and sometimes that I tried. Quería un lugar con luz is what you wanted, even if you later acted on it.",
      examples: [
        { es: "Quise mudarme a la Juárez.", en: "I wanted to move to Juárez." },
        { es: "Quería un lugar con luz.", en: "I wanted a place with light." },
        { es: "Quería salir, así que salí.", en: "I wanted to go out, so I did." },
        { es: "Quise salir, pero no pude.", en: "I wanted to go out, but I couldn’t." },
      ],
    },
    {
      conceptId: "decidir-vale-la-pena",
      word: "decidir / vale la pena",
      meaning: "A decision, or something worth doing. Both take an infinitive.",
      examples: [
        { es: "Decidí quedarme.", en: "I decided to stay." },
        { es: "Vale la pena intentarlo.", en: "It’s worth trying." },
      ],
    },
    {
      conceptId: "supe-vs-sabia",
      word: "sabía / supe",
      meaning: "Already knew vs. found out.",
      note: "Sabía is knowledge you already had. Supe is the moment the news arrived.",
      examples: [
        { es: "No sabía que ibas a pasar.", en: "I didn’t know you were going to come by." },
        { es: "Supe que ibas a pasar ayer.", en: "I found out yesterday that you were going to come by." },
      ],
    },
  ],
  8: [
    {
      conceptId: "salir",
      word: "salir",
      meaning: "How something turned out.",
      examples: [
        { es: "El viaje salió mejor de lo que esperaba.", en: "The trip turned out better than I expected." },
        { es: "El hotel salió caro.", en: "The hotel turned out expensive." },
        { es: "Al final todo salió bien.", en: "In the end everything turned out well." },
      ],
    },
    {
      conceptId: "pasarla",
      word: "pasarla",
      meaning: "To have a good or bad time.",
      examples: [
        { es: "La pasamos muy bien.", en: "We had a great time." },
        { es: "La pasé increíble en Oaxaca.", en: "I had an amazing time in Oaxaca." },
        { es: "La pasamos bien.", en: "We had a good time." },
      ],
    },
    {
      conceptId: "future-in-the-past",
      word: "pensé que iba a…",
      meaning: "A past expectation. Use iba a, not vaya a.",
      examples: [
        { es: "Pensé que iba a ser más difícil.", en: "I thought it was going to be harder." },
        { es: "Pensábamos que iba a llover.", en: "We thought it was going to rain." },
      ],
    },
    {
      conceptId: "perder",
      word: "perder",
      meaning: "To miss a bus or flight.",
      examples: [
        { es: "Perdimos el camión.", en: "We missed the bus." },
        { es: "Perdí el vuelo.", en: "I missed the flight." },
      ],
    },
  ],
  9: [
    {
      conceptId: "affirmative-commands",
      word: "affirmative commands",
      meaning: "Attach the pronoun to the command.",
      examples: [
        { es: "Tráeme otra agua.", en: "Bring me another water." },
        { es: "Dile con calma.", en: "Tell him calmly." },
        { es: "Pídele la cuenta.", en: "Ask him for the check." },
      ],
    },
    {
      conceptId: "negative-commands",
      word: "negative commands",
      meaning: "Put the pronoun before the verb.",
      examples: [
        { es: "No me traigas postre.", en: "Don’t bring me dessert." },
        { es: "No le hables así.", en: "Don’t talk to him like that." },
      ],
    },
    {
      conceptId: "pidele-que",
      word: "pídele que",
      meaning: "Ask someone to do something. The next verb is subjunctive.",
      examples: [
        { es: "Pídele al mesero que lo quite.", en: "Ask the waiter to take it off." },
        { es: "Diles que esperen.", en: "Tell them to wait." },
      ],
    },
  ],
  10: [
    {
      conceptId: "doler",
      word: "doler",
      meaning: "The body part is the subject. Singular duele, plural duelen.",
      examples: [
        { es: "Me duele la garganta.", en: "My throat hurts." },
        { es: "Me duelen los pies.", en: "My feet hurt." },
        { es: "Le duele la espalda.", en: "His/Her back hurts." },
      ],
    },
    {
      conceptId: "tener-fiebre-tos",
      word: "tener fiebre / tos",
      meaning: "To have a fever or a cough.",
      examples: [
        { es: "Tengo un poco de fiebre.", en: "I have a slight fever." },
        { es: "Tengo tos desde ayer.", en: "I’ve had a cough since yesterday." },
      ],
    },
    {
      conceptId: "querer-que",
      word: "querer que",
      meaning: "What you want someone else to do. The next verb is subjunctive.",
      examples: [
        { es: "Quiero que el doctor me revise.", en: "I want the doctor to check me." },
        { es: "Quiero que me revises.", en: "I want you to check me." },
        { es: "Quiero que lo cambien.", en: "I want them to change it." },
      ],
    },
  ],
  11: [
    {
      conceptId: "seguir",
      word: "seguir",
      meaning: "Still doing something. Follow it with a gerund.",
      examples: [
        { es: "Sigo trabajando.", en: "I’m still working." },
        { es: "Siguen hablando del proyecto.", en: "They’re still talking about the project." },
      ],
    },
    {
      conceptId: "tardar-en",
      word: "tardar en",
      meaning: "To take a while to do something.",
      examples: [
        { es: "Tardo en contestar.", en: "I take a while to answer." },
        { es: "Tardé en mandar el correo.", en: "I took a while to send the email." },
      ],
    },
    {
      conceptId: "acabar-de",
      word: "acabar de",
      meaning: "To have just done something.",
      examples: [
        { es: "Acabo de mandar el archivo.", en: "I just sent the file." },
        { es: "Acabo de colgar.", en: "I just hung up." },
        { es: "Acabo de terminar de trabajar.", en: "I just finished working." },
        { es: "Acaban de firmar el contrato.", en: "They just signed the contract." },
      ],
    },
  ],
  12: [
    {
      conceptId: "tener-que",
      word: "tener que",
      meaning: "A personal must.",
      examples: [
        { es: "Tengo que renovar mi residencia.", en: "I have to renew my residency." },
        { es: "Tienes que llegar temprano.", en: "You have to arrive early." },
        { es: "Tengo que pasar al doctor.", en: "I have to stop by the doctor." },
      ],
    },
    {
      conceptId: "hay-que",
      word: "hay que",
      meaning: "An impersonal you-have-to.",
      examples: [
        { es: "Hay que llevar el pasaporte.", en: "You have to bring your passport." },
        { es: "Hay que pagar en el banco.", en: "You have to pay at the bank." },
      ],
    },
    {
      conceptId: "deber",
      word: "deber",
      meaning: "Must or should.",
      examples: [
        { es: "Debo sacar la cita en línea.", en: "I must book the appointment online." },
        { es: "Debo llevar copias.", en: "I must bring copies." },
      ],
    },
    {
      conceptId: "necesitar",
      word: "necesitar",
      meaning: "A concrete need.",
      examples: [
        { es: "Necesito un comprobante de domicilio.", en: "I need a proof of address." },
        { es: "Necesito hablar contigo.", en: "I need to talk to you." },
      ],
    },
  ],
  13: [
    {
      conceptId: "aunque",
      word: "aunque",
      meaning: "Even if, or even though.",
      note: "The mood tells the listener whether the situation is hypothetical or already true.",
      examples: [
        { es: "Aunque esté cansado, voy.", en: "Even if I’m tired, I’m going." },
        { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
      ],
      related: [
        {
          conceptId: "aunque-subjunctive",
          form: "aunque + subjunctive",
          meaning: "Even if. The situation is hypothetical or set aside.",
          note: "Aunque esté cansado treats tiredness as a possibility you are willing to ignore.",
          examples: [
            { es: "Aunque fracase, no voy a rendirme.", en: "Even if I fail, I’m not going to give up." },
            { es: "Aunque esté cansado, voy.", en: "Even if I’m tired, I’m going." },
          ],
        },
        {
          conceptId: "aunque-indicative",
          form: "aunque + indicative",
          meaning: "Even though. The situation is a fact.",
          note: "Aunque estoy cansado says you are tired right now, and you are still going.",
          examples: [
            { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
            { es: "Aunque está lloviendo, salimos.", en: "Even though it’s raining, we’re going out." },
          ],
        },
      ],
    },
    {
      conceptId: "por-si",
      word: "por si",
      meaning: "In case. The next verb is indicative.",
      note: "Por si lo piden is a backup plan for something that might happen.",
      examples: [
        { es: "Traigo el contrato por si lo piden.", en: "I’m bringing the contract in case they ask for it." },
        { es: "Voy por si acaso.", en: "I’m going just in case." },
        { es: "Traigo un suéter por si refresca.", en: "I’m bringing a sweater in case it cools off." },
        { es: "Traigo efectivo por si no aceptan tarjetas.", en: "I’m bringing cash in case they don’t accept cards." },
      ],
    },
    {
      conceptId: "para-que",
      word: "para que",
      meaning: "So that. The next verb is subjunctive.",
      note: "Para que names the purpose of the first action, and the next verb stays in the subjunctive.",
      examples: [
        { es: "Lo explico para que todos lo entiendan.", en: "I explain it so that everyone understands it." },
        { es: "Hablo claro para que me entiendas.", en: "I speak clearly so that you understand me." },
      ],
    },
  ],
  14: [
    {
      conceptId: "aunque",
      word: "aunque",
      meaning: "Even if. Review connector.",
      examples: [{ es: "Aunque esté cansado, voy.", en: "Even if I’m tired, I’m going." },
      { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
    ],
    },
    {
      conceptId: "tener-que",
      word: "tener que",
      meaning: "A personal obligation.",
      examples: [{ es: "Tengo que pasar al doctor.", en: "I have to stop by the doctor." },
      { es: "Tengo que renovar mi residencia.", en: "I have to renew my residency." },
      { es: "Tienes que llegar temprano.", en: "You have to arrive early." },
    ],
    },
    {
      conceptId: "doler",
      word: "doler",
      meaning: "The body part is the subject.",
      examples: [{ es: "Me duele la garganta.", en: "My throat hurts." },
      { es: "Me duelen los pies.", en: "My feet hurt." },
      { es: "Le duele la espalda.", en: "His/Her back hurts." },
    ],
    },
    {
      conceptId: "pasarla",
      word: "pasarla",
      meaning: "To have a good time.",
      examples: [{ es: "La pasamos bien.", en: "We had a good time." },
      { es: "La pasamos muy bien.", en: "We had a great time." },
      { es: "La pasé increíble en Oaxaca.", en: "I had an amazing time in Oaxaca." },
    ],
    },
  ],
  15: [
    {
      conceptId: "por-si",
      word: "por si",
      meaning: "In case. The next verb is indicative.",
      note: "You already pack the sweater because the weather might turn.",
      examples: [
        { es: "Traigo un suéter por si refresca.", en: "I’m bringing a sweater in case it cools off." },
        { es: "Traigo efectivo por si no aceptan tarjetas.", en: "I’m bringing cash in case they don’t accept cards." },
        { es: "Traigo el contrato por si lo piden.", en: "I’m bringing the contract in case they ask for it." },
        { es: "Voy por si acaso.", en: "I’m going just in case." },
      ],
    },
    {
      conceptId: "en-caso-de-que",
      word: "en caso de que",
      meaning: "In case / if. The next verb is subjunctive.",
      note: "This is the more formal cousin of por si. The next verb stays in the subjunctive.",
      examples: [
        { es: "En caso de que cierren, nos metemos al bar.", en: "If they close, we’ll go into the bar." },
        { es: "En caso de que llegues tarde, te guardo un lugar.", en: "In case you arrive late, I’ll save you a seat." },
      ],
    },
    {
      conceptId: "quedar",
      word: "quedar",
      meaning: "To arrange to meet.",
      examples: [{ es: "Quedamos a las ocho.", en: "We’re meeting at eight." },
      { es: "¿Quedamos mañana en el café?", en: "Shall we meet tomorrow at the café?" },
    ],
    },
  ],
  16: [
    {
      conceptId: "accidental-se",
      word: "accidental se",
      meaning: "The thing is the subject. You are not the grammatical subject.",
      note: "This construction says the mishap happened to you. Se me olvidaron las llaves puts the keys in charge of the verb.",
      examples: [
        { es: "Se me olvidaron las llaves.", en: "I forgot my keys." },
        { es: "Se me cayó el celular.", en: "I dropped my phone." },
        { es: "Se me perdió la cartera.", en: "I lost my wallet." },
      ],
      related: [
        {
          conceptId: "se-me-olvido",
          form: "se me olvidó / olvidaron",
          meaning: "Match the verb to the thing: singular olvidó, plural olvidaron.",
          examples: [
            { es: "Se me olvidó tu nombre.", en: "I forgot your name." },
            { es: "Se me olvidaron las llaves.", en: "I forgot my keys." },
          ],
        },
        {
          conceptId: "se-me-hizo-tarde",
          form: "se me hizo tarde",
          meaning: "I ended up running late.",
          examples: [{ es: "Se me hizo tarde.", en: "I ended up running late." },
      { es: "Perdón, se me hizo tarde.", en: "Sorry, I ended up running late." },
    ],
        },
        {
          conceptId: "no-se-me-ocurrio",
          form: "no se me ocurrió",
          meaning: "It didn’t occur to me.",
          examples: [{ es: "No se me ocurrió revisar.", en: "It didn’t occur to me to check." },
      { es: "No se me ocurrió preguntar.", en: "It didn’t occur to me to ask." },
    ],
        },
      ],
    },
  ],
  17: [
    {
      conceptId: "ponerse",
      word: "ponerse",
      meaning: "A feeling or a short physical change.",
      note: "Ponerse is the change that comes over you in the moment, like getting nervous in a meeting.",
      examples: [{ es: "Me puse nervioso.", en: "I got nervous." },
      { es: "Se puso contenta.", en: "She got happy." },
      { es: "Me pongo nervioso antes de hablar.", en: "I get nervous before speaking." },
    ],
    },
    {
      conceptId: "volverse",
      word: "volverse",
      meaning: "A change in character. The participle is vuelto.",
      note: "Volverse is a slower change in how someone is, not a one-meeting mood.",
      examples: [
        { es: "Con el tiempo, me he vuelto más paciente.", en: "Over time, I’ve become more patient." },
        { es: "Mi empresa se está volviendo más rentable.", en: "My company is becoming more profitable." },
      ],
    },
    {
      conceptId: "hacerse",
      word: "hacerse",
      meaning: "A change in status or identity.",
      note: "Hacerse is becoming something you were not: rich, famous, viral.",
      examples: [
        { es: "Se hizo rico.", en: "He became rich." },
        { es: "Su video se hizo viral.", en: "Her video went viral." },
      ],
    },
    {
      conceptId: "convertirse-en",
      word: "convertirse en",
      meaning: "A transformation into something else.",
      note: "Convertirse en is the thing turning into a different thing, like a hobby becoming a business.",
      examples: [
        { es: "Mi hobby se convirtió en un negocio.", en: "My hobby became a business." },
        { es: "Se convirtió en un negocio.", en: "It became a business." },
      ],
    },
  ],
  18: [
    {
      conceptId: "creo-que",
      word: "creo que",
      meaning: "I think that. Certainty takes the indicative.",
      note: "If you are presenting the idea as your belief, keep the next verb in the indicative.",
      examples: [
        { es: "Creo que va a funcionar.", en: "I think it’s going to work." },
        { es: "Es verdad que está cara.", en: "It’s true that it’s expensive." },
      ],
    },
    {
      conceptId: "no-creo-que",
      word: "no creo que",
      meaning: "I don’t think that. Doubt takes the subjunctive.",
      note: "Negating the belief flips the next verb into the subjunctive.",
      examples: [
        { es: "No creo que alcance el tiempo.", en: "I don’t think there’ll be enough time." },
        { es: "No creo que lleguen a tiempo.", en: "I don’t think they’ll arrive on time." },
      ],
    },
    {
      conceptId: "dudar-que",
      word: "dudar que",
      meaning: "To doubt that. The next verb is subjunctive.",
      examples: [
        { es: "Dudo que encontremos otro lugar.", en: "I doubt we’ll find another place." },
        { es: "No es cierto que sea fácil.", en: "It’s not true that it’s easy." },
      ],
    },
  ],
  19: [
    {
      conceptId: "imperfect",
      word: "imperfect",
      meaning: "How things used to be.",
      examples: [
        { es: "De niño vivíamos en un departamento chico.", en: "As a kid we lived in a small apartment." },
        { es: "Mi mamá cocinaba mientras yo hacía la tarea.", en: "My mom would cook while I did homework." },
        { es: "No sabía que venías.", en: "I didn’t know you were coming." },
        { es: "Antes dormía tarde.", en: "I used to go to bed late." },
        { es: "De niño jugaba en la calle.", en: "As a kid I used to play in the street." },
        { es: "Para entonces ya se reían.", en: "By then they were already laughing." },
      ],
    },
    {
      conceptId: "preterite",
      word: "preterite",
      meaning: "The night or day something happened.",
      examples: [
        { es: "Un día se fue la luz.", en: "One day the power went out." },
        { es: "Esa noche no dormí.", en: "That night I didn’t sleep." },
        { es: "Apenas dormí anoche.", en: "I barely slept last night." },
        { es: "Llegué a las once.", en: "I arrived at eleven." },
        { es: "Ayer terminé tarde.", en: "I finished late yesterday." },
        { es: "En medio de la reunión, conté la historia.", en: "In the middle of the meeting, I told the story." },
      ],
    },
    {
      conceptId: "terminar-gerund",
      word: "terminar + gerund",
      meaning: "How that stretch of time ended up.",
      examples: [
        { es: "Terminamos platicando a oscuras.", en: "We ended up talking in the dark." },
        { es: "Terminé trabajando hasta tarde.", en: "I ended up working late." },
      ],
    },
  ],
  20: [
    {
      conceptId: "present-perfect",
      word: "he + participle",
      meaning: "Experience or a state up to now.",
      examples: [
        { es: "He vivido aquí tres meses.", en: "I’ve lived here for three months." },
        { es: "¿Has visto la lista?", en: "Have you seen the list?" },
        { es: "Todavía no he comido.", en: "I still haven’t eaten." },
      ],
    },
    {
      conceptId: "past-perfect",
      word: "había + participle",
      meaning: "The earlier past, before another past moment.",
      examples: [
        { es: "Nunca había organizado un evento tan grande.", en: "I had never organized such a big event." },
        { es: "Cuando llegué, ya había empezado.", en: "When I arrived, it had already started." },
        { es: "Ya se habían ido.", en: "They had already left." },
        { es: "Había dicho que no iba a hablar.", en: "I had said I wasn’t going to speak." },
      ],
    },
  ],
  21: [
    {
      conceptId: "future",
      word: "voy a / future",
      meaning: "A plan.",
      examples: [
        { es: "El año que viene voy a abrir otra fecha.", en: "Next year I’m going to set another date." },
        { es: "Mañana voy a llamar al médico.", en: "Tomorrow I’m going to call the doctor." },
      ],
    },
    {
      conceptId: "conditional",
      word: "conditional",
      meaning: "What would happen. Hypothetical.",
      examples: [
        { es: "Me gustaría vivir aquí otros cinco años.", en: "I’d like to live here another five years." },
        { es: "¿Vendrías de socio?", en: "Would you come in as a partner?" },
        { es: "Sería un buen año.", en: "It would be a good year." },
        { es: "Si tuviera más calma, me retiraría.", en: "If I had more calm, I would retire." },
      ],
      related: [
        {
          conceptId: "si-imperfect-subjunctive",
          form: "si + imperfect subjunctive",
          meaning: "If something were true, then the conditional.",
          examples: [
            { es: "Si tuviera más dinero, me retiraría.", en: "If I had more money, I would retire." },
            { es: "Si tuviera otra semana, movería la fecha.", en: "If I had another week, I’d move the date." },
            { es: "Si el salón estuviera libre, lo apartaría.", en: "If the hall were free, I’d book it." },
          ],
        },
      ],
    },
  ],
  22: [
    {
      conceptId: "alguien-que",
      word: "alguien que",
      meaning: "When the person is not someone you already know, the clause takes the subjunctive.",
      examples: [
        { es: "Quiero a alguien que me entienda.", en: "I want someone who understands me." },
        { es: "Busco a alguien que me haga feliz.", en: "I’m looking for someone who makes me happy." },
        { es: "No busco a alguien que lo tenga todo.", en: "I’m not looking for someone who has it all." },
      ],
      related: [
        {
          conceptId: "con-quien-pueda",
          form: "con quien pueda",
          meaning: "With whom I can. Also subjunctive.",
          examples: [
            {
              es: "Quiero a alguien con quien pueda compartir mi vida.",
              en: "I want someone with whom I can share my life.",
            },
            { es: "Busco a alguien con quien pueda platicar.", en: "I’m looking for someone I can talk with." },
          ],
        },
      ],
    },
  ],
  23: [
    {
      conceptId: "polite-conditional",
      word: "conditional",
      meaning: "Softens a real request.",
      examples: [
        { es: "¿Podríamos mover la fecha?", en: "Could we move the date?" },
        { es: "Nos ayudaría mucho.", en: "It would help us a lot." },
        { es: "¿Les parecería bien el jueves?", en: "Would Thursday work for you?" },
      ],
      related: [
        {
          conceptId: "quisiera",
          form: "quisiera",
          meaning: "I’d like. Polite.",
          examples: [
            { es: "Quisiera confirmarlo por escrito.", en: "I’d like to confirm it in writing." },
            { es: "Quisiera un café, por favor.", en: "I’d like a coffee, please." },
          ],
        },
      ],
    },
  ],
  24: [
    {
      conceptId: "ustedes-commands",
      word: "ustedes commands",
      meaning: "Attach pronouns to affirmative commands. Put them first on negative commands.",
      examples: [
        { es: "Díganle al técnico que lo revise.", en: "Tell the technician to check it." },
        { es: "No me digan que no hay otro.", en: "Don’t tell me there isn’t another one." },
      ],
    },
    {
      conceptId: "querer-que",
      word: "querer que",
      meaning: "What you want someone else to do. The next verb is subjunctive.",
      examples: [{ es: "Quiero que lo cambien.", en: "I want them to change it." },
      { es: "Quiero que el doctor me revise.", en: "I want the doctor to check me." },
      { es: "Quiero que me revises.", en: "I want you to check me." },
    ],
    },
  ],
  25: [
    {
      conceptId: "por",
      word: "por",
      meaning: "Exchange, cause, or the place you pass through.",
      note: "Pagué el depósito por el salón means the money was in exchange for using the hall.",
      examples: [
        { es: "Pagué el depósito por el salón.", en: "I paid the deposit for the hall." },
        { es: "Pasé por el banco.", en: "I stopped by the bank." },
        { es: "Gracias por la espera.", en: "Thanks for waiting." },
      ],
    },
    {
      conceptId: "para",
      word: "para",
      meaning: "Destination, deadline, or recipient.",
      note: "Para el viernes is the due date. Para mi contador is who the receipt is for.",
      examples: [
        { es: "El resto es para el viernes.", en: "The rest is due Friday." },
        { es: "El recibo es para mi contador.", en: "The receipt is for my accountant." },
        { es: "Esto es para los artistas.", en: "This is for the artists." },
      ],
    },
  ],
  26: [
    {
      conceptId: "canon",
      word: "cañón",
      meaning: "Rough or intense. Informal.",
      note: "Use this with friends. With a client, say complicado or pesado instead.",
      examples: [{ es: "Está cañón el tráfico.", en: "Traffic is rough." },
      { es: "La tarea está cañón.", en: "The homework is rough." },
    ],
    },
    {
      conceptId: "no-manches",
      word: "no manches",
      meaning: "No way / you’re kidding. Informal.",
      note: "This is a casual reaction. Keep it with friends, not in a client email.",
      examples: [{ es: "No manches.", en: "No way. / You’re kidding." },
      { es: "No manches, ¿en serio?", en: "No way, seriously?" },
    ],
    },
    {
      conceptId: "andale",
      word: "ándale",
      meaning: "Come on / that’s right.",
      examples: [{ es: "Ándale.", en: "Come on. / That’s right." },
      { es: "Ándale, ya vámonos.", en: "Come on, let’s go already." },
    ],
    },
    {
      conceptId: "sale",
      word: "sale",
      meaning: "Ok / deal.",
      note: "Sale closes a plan among friends. With a client, está bien or de acuerdo is safer.",
      examples: [{ es: "Sale.", en: "Ok. / Deal." },
      { es: "Sale, te veo a las ocho.", en: "Ok, I’ll see you at eight." },
    ],
    },
    {
      conceptId: "echale-ganas",
      word: "échale ganas",
      meaning: "Give it your best.",
      examples: [{ es: "Échale ganas.", en: "Give it your best." },
      { es: "Échale ganas a la chamba.", en: "Give the job your best." },
    ],
    },
  ],
  27: [
    {
      conceptId: "primero",
      word: "primero",
      meaning: "At first. Opens the story.",
      examples: [
        { es: "Primero pensé que nadie iba a llegar.", en: "At first I thought nobody was going to arrive." },
        { es: "Primero desayuno y luego salgo.", en: "First I eat breakfast and then I leave." },
      ],
    },
    {
      conceptId: "luego",
      word: "luego",
      meaning: "Then. The next event.",
      examples: [{ es: "Luego se llenó la sala.", en: "Then the room filled up." },
      { es: "Luego te marco.", en: "Then I’ll call you." },
    ],
    },
    {
      conceptId: "al-final",
      word: "al final",
      meaning: "In the end.",
      examples: [{ es: "Al final tocaron otra rola.", en: "In the end they played another song." },
      { es: "Al final sí llegamos a tiempo.", en: "In the end we did arrive on time." },
    ],
    },
    {
      conceptId: "o-sea",
      word: "o sea",
      meaning: "I mean. Restates the point.",
      examples: [{ es: "O sea, salió mucho mejor.", en: "I mean, it turned out much better." },
      { es: "O sea, no pudiste venir.", en: "I mean, you couldn’t come." },
    ],
    },
  ],
  28: [
    {
      conceptId: "present-perfect",
      word: "he vivido",
      meaning: "Experience up to now.",
      examples: [{ es: "He vivido aquí tres meses.", en: "I’ve lived here for three months." },
      { es: "¿Has visto la lista?", en: "Have you seen the list?" },
      { es: "Todavía no he comido.", en: "I still haven’t eaten." },
    ],
    },
    {
      conceptId: "convertirse-en",
      word: "convertirse en",
      meaning: "To turn into something else.",
      examples: [{ es: "Se convirtió en un negocio.", en: "It became a business." },
      { es: "Mi hobby se convirtió en un negocio.", en: "My hobby became a business." },
    ],
    },
    {
      conceptId: "accidental-se",
      word: "accidental se",
      meaning: "The thing is the subject.",
      examples: [{ es: "Se me cayó el celular.", en: "I dropped my phone." },
      { es: "Se me olvidaron las llaves.", en: "I forgot my keys." },
      { es: "Se me perdió la cartera.", en: "I lost my wallet." },
    ],
    },
    {
      conceptId: "conditional",
      word: "conditional",
      meaning: "What would happen.",
      examples: [
        { es: "Si tuviera más calma, me retiraría.", en: "If I had more calm, I would retire." },
        { es: "Me gustaría vivir aquí otros cinco años.", en: "I’d like to live here another five years." },
        { es: "¿Vendrías de socio?", en: "Would you come in as a partner?" },
        { es: "Sería un buen año.", en: "It would be a good year." },
      ],
    },
  ],
  29: [
    {
      conceptId: "si-imperfect-subjunctive",
      word: "si + imperfect subjunctive",
      meaning: "If something were true. Then use the conditional.",
      note: "Si tuviera otra semana is a situation that is not true right now. The result uses the conditional: movería.",
      examples: [
        { es: "Si tuviera otra semana, movería la fecha.", en: "If I had another week, I’d move the date." },
        { es: "Si el salón estuviera libre, lo apartaría.", en: "If the hall were free, I’d book it." },
        { es: "Si tuviera más dinero, me retiraría.", en: "If I had more money, I would retire." },
      ],
    },
    {
      conceptId: "ojala",
      word: "ojalá",
      meaning: "I wish. With the imperfect subjunctive, the wish is not real now.",
      examples: [
        { es: "Ojalá pudiera decidirlo hoy.", en: "I wish I could decide it today." },
        { es: "Ojalá lleguen a tiempo.", en: "I hope they arrive on time." },
      ],
    },
    {
      conceptId: "no-es-que",
      word: "no es que",
      meaning: "It’s not that. The next verb is subjunctive.",
      examples: [{ es: "No es que quiera cancelar.", en: "It’s not that I want to cancel." },
      { es: "No es que sea frío.", en: "It’s not that he’s cold." },
    ],
    },
  ],
  30: [
    {
      conceptId: "conditional-perfect",
      word: "si hubiera + participle",
      meaning: "If I had done something. Then habría + participle.",
      note: "Si hubiera plus a participle is the past perfect subjunctive in the if-clause. Habría plus a participle is the conditional perfect result.",
      examples: [
        { es: "Si hubiera sabido que venías, me habría quedado.", en: "If I had known you were coming, I would have stayed." },
        { es: "Si hubiera sabido el precio, no lo habría comprado.", en: "If I had known the price, I wouldn’t have bought it." },
        { es: "Si lo hubiera planeado, no habría salido tan bien.", en: "If I had planned it, it wouldn’t have turned out so well." },
        { es: "Si hubiera sabido, habría salido antes.", en: "If I had known, I would have left earlier." },
      ],
      related: [
        {
          conceptId: "pronoun-habria",
          form: "pronoun + habría",
          meaning: "The pronoun goes before habría.",
          examples: [
            { es: "No lo habría comprado.", en: "I wouldn’t have bought it." },
            { es: "Te lo habría dicho antes.", en: "I would have told you earlier." },
          ],
        },
      ],
    },
  ],
  31: [
    {
      conceptId: "por-un-lado",
      word: "por un lado",
      meaning: "On one hand.",
      examples: [{ es: "Por un lado, nos daría aire.", en: "On one hand, it would give us room." },
      { es: "Por un lado, sí me conviene.", en: "On one hand, it does work for me." },
    ],
    },
    {
      conceptId: "por-otro",
      word: "por otro lado",
      meaning: "On the other hand.",
      note: "Por otro lado is the usual Mexican form. Por otro also appears after por un lado.",
      examples: [{ es: "Por otro lado, perderíamos el control.", en: "On the other hand, we’d lose control." },
      { es: "Por otro lado, no tengo tiempo.", en: "On the other hand, I don’t have time." },
    ],
    },
    {
      conceptId: "dicho-esto",
      word: "dicho esto",
      meaning: "That said.",
      examples: [{ es: "Dicho esto, el margen mejoró.", en: "That said, the margin improved." },
      { es: "Dicho esto, podemos intentarlo.", en: "That said, we can try it." },
    ],
    },
    {
      conceptId: "aun-asi",
      word: "aun así",
      meaning: "Even so.",
      examples: [{ es: "Aun así, no firmaría.", en: "Even so, I wouldn’t sign." },
      { es: "Aun así, no me convence.", en: "Even so, it doesn’t convince me." },
      { es: "Aun así, salió bien.", en: "Even so, it went well." },
    ],
    },
  ],
  32: [
    {
      conceptId: "no-es-que",
      word: "no es que",
      meaning: "It’s not that. Denies an explanation without attacking the person.",
      examples: [{ es: "No es que sea frío.", en: "It’s not that he’s cold." },
      { es: "No es que quiera cancelar.", en: "It’s not that I want to cancel." },
    ],
    },
    {
      conceptId: "tender-a",
      word: "tender a",
      meaning: "To tend to.",
      examples: [{ es: "Tiende a dudar.", en: "He tends to hesitate." },
      { es: "Tiendo a llegar tarde.", en: "I tend to arrive late." },
    ],
    },
    {
      conceptId: "cerrarse",
      word: "cerrarse",
      meaning: "To shut down.",
      examples: [{ es: "Se cierra cuando hay presión.", en: "He shuts down when there’s pressure." },
      { es: "No te cierres, platícalo.", en: "Don’t shut down, talk it through." },
    ],
    },
    {
      conceptId: "arrepentirse",
      word: "arrepentirse",
      meaning: "To regret.",
      examples: [
        { es: "Me acelero y después me arrepiento.", en: "I speed up and then I regret it." },
        { es: "No me arrepiento de haber venido.", en: "I don’t regret coming." },
      ],
    },
  ],
  33: [
    {
      conceptId: "dijo-que",
      word: "dijo que",
      meaning: "Reported speech. The tense usually steps back.",
      examples: [
        { es: "Me dijo que ya lo había mandado.", en: "He told me he had already sent it." },
        { es: "Le dije que lo haría esa tarde.", en: "I told him I would do it that afternoon." },
      ],
    },
    {
      conceptId: "pregunte-si",
      word: "pregunté si",
      meaning: "A reported yes/no question.",
      examples: [
        { es: "Le pregunté si podía esperar.", en: "I asked him if he could wait." },
        { es: "Me preguntó si ya había comido.", en: "He asked me if I had already eaten." },
      ],
    },
    {
      conceptId: "pidio-que",
      word: "pidió que",
      meaning: "Asked someone to do something. The next verb is subjunctive.",
      examples: [
        { es: "Me contestó que lo confirmara por escrito.", en: "He told me to confirm it in writing." },
        { es: "Me pidió que llamara.", en: "He asked me to call." },
      ],
    },
  ],
  34: [
    {
      conceptId: "tiene-razon-en",
      word: "tiene razón en",
      meaning: "He’s right about. Grant a point.",
      examples: [{ es: "Tiene razón en el costo.", en: "He’s right about the cost." },
      { es: "Tienes razón en eso.", en: "You’re right about that." },
    ],
    },
    {
      conceptId: "donde-no-coincido",
      word: "donde no coincido",
      meaning: "Where I don’t agree. Locate the disagreement.",
      examples: [
        { es: "Donde no coincido es en la solución.", en: "Where I don’t agree is on the solution." },
        { es: "Donde no coincido es en el precio.", en: "Where I don’t agree is on the price." },
      ],
    },
    {
      conceptId: "aun-asi",
      word: "aun así",
      meaning: "Even so. Keep your position after the concession.",
      examples: [{ es: "Aun así, no me convence.", en: "Even so, it doesn’t convince me." },
      { es: "Aun así, no firmaría.", en: "Even so, I wouldn’t sign." },
      { es: "Aun así, salió bien.", en: "Even so, it went well." },
    ],
    },
  ],
  35: [
    {
      conceptId: "que-relax",
      word: "qué relax",
      meaning: "Said against an obvious mess, this is sarcasm.",
      examples: [{ es: "Sí, claro, qué relax.", en: "Yes, of course, so relaxing." },
      { es: "Qué relax, se nos fue el camión.", en: "So relaxing, we missed the bus." },
    ],
    },
    {
      conceptId: "no-en-serio",
      word: "no, en serio",
      meaning: "No, seriously. The repair after the joke.",
      examples: [{ es: "No, en serio.", en: "No, seriously." },
      { es: "No, en serio, sí pasó.", en: "No, seriously, it did happen." },
    ],
    },
    {
      conceptId: "era-broma",
      word: "era broma",
      meaning: "It was a joke.",
      examples: [{ es: "Era broma.", en: "It was a joke." },
      { es: "Era broma, no te enojes.", en: "It was a joke, don’t get mad." },
    ],
    },
  ],
  36: [
    {
      conceptId: "friend-register",
      word: "cañón / sale",
      meaning: "Friend register.",
      note: "These words sound natural with a friend. They sound too casual in a client thread.",
      examples: [{ es: "Está cañón, pero sale.", en: "It’s rough, but ok." },
      { es: "No manches, está cañón.", en: "No way, it’s rough." },
    ],
    },
    {
      conceptId: "client-register",
      word: "complicado / prefiero",
      meaning: "Client register.",
      note: "Same idea as cañón and sale, said in a calmer professional voice.",
      examples: [
        { es: "El traslado está complicado.", en: "The transfer is complicated." },
        { es: "Prefiero confirmar la hora.", en: "I’d rather confirm the time." },
      ],
    },
    {
      conceptId: "quedo-al-pendiente",
      word: "quedo al pendiente",
      meaning: "I’ll keep an eye on it. Professional.",
      examples: [{ es: "Quedo al pendiente.", en: "I’ll keep an eye on it." },
      { es: "Quedo al pendiente de su respuesta.", en: "I’ll keep an eye out for your reply." },
    ],
    },
  ],
  37: [
    {
      conceptId: "se-tardo",
      word: "se tardó",
      meaning: "Took a long time.",
      examples: [{ es: "El camión se tardó.", en: "The bus took forever." },
      { es: "Me tardé en el tráfico.", en: "I took a long time in traffic." },
    ],
    },
    {
      conceptId: "past-perfect",
      word: "ya se habían ido",
      meaning: "They had already left.",
      examples: [{ es: "Ya se habían ido.", en: "They had already left." },
      { es: "Nunca había organizado un evento tan grande.", en: "I had never organized such a big event." },
      { es: "Cuando llegué, ya había empezado.", en: "When I arrived, it had already started." },
      { es: "Había dicho que no iba a hablar.", en: "I had said I wasn’t going to speak." },
    ],
    },
    {
      conceptId: "marcar",
      word: "marcar",
      meaning: "To call someone, in casual Mexican Spanish.",
      examples: [
        { es: "Les marqué y no contestaron.", en: "I called them and they didn’t answer." },
        { es: "¿Me marcas cuando llegues?", en: "Will you call me when you arrive?" },
      ],
    },
  ],
  38: [
    {
      conceptId: "past-perfect",
      word: "había dicho",
      meaning: "What was already said before the night.",
      examples: [
        { es: "Había dicho que no iba a hablar.", en: "I had said I wasn’t going to speak." },
        { es: "Nunca había organizado un evento tan grande.", en: "I had never organized such a big event." },
        { es: "Cuando llegué, ya había empezado.", en: "When I arrived, it had already started." },
        { es: "Ya se habían ido.", en: "They had already left." },
      ],
    },
    {
      conceptId: "preterite",
      word: "conté",
      meaning: "The event of that night.",
      examples: [{ es: "En medio de la reunión, conté la historia.", en: "In the middle of the meeting, I told the story." },
      { es: "Apenas dormí anoche.", en: "I barely slept last night." },
      { es: "Llegué a las once.", en: "I arrived at eleven." },
      { es: "Ayer terminé tarde.", en: "I finished late yesterday." },
      { es: "Un día se fue la luz.", en: "One day the power went out." },
      { es: "Esa noche no dormí.", en: "That night I didn’t sleep." },
    ],
    },
    {
      conceptId: "imperfect",
      word: "ya se reían",
      meaning: "The scene while he spoke.",
      examples: [
        { es: "Para entonces ya se reían.", en: "By then they were already laughing." },
        { es: "No sabía que venías.", en: "I didn’t know you were coming." },
        { es: "Antes dormía tarde.", en: "I used to go to bed late." },
        { es: "De niño jugaba en la calle.", en: "As a kid I used to play in the street." },
        { es: "De niño vivíamos en un departamento chico.", en: "As a kid we lived in a small apartment." },
        { es: "Mi mamá cocinaba mientras yo hacía la tarea.", en: "My mom would cook while I did homework." },
      ],
    },
    {
      conceptId: "conditional-perfect",
      word: "si lo hubiera planeado",
      meaning: "Unreal past. Then habría.",
      examples: [
        {
          es: "Si lo hubiera planeado, no habría salido tan bien.",
          en: "If I had planned it, it wouldn’t have turned out so well.",
        },
        { es: "Si hubiera sabido que venías, me habría quedado.", en: "If I had known you were coming, I would have stayed." },
        { es: "Si hubiera sabido el precio, no lo habría comprado.", en: "If I had known the price, I wouldn’t have bought it." },
        { es: "Si hubiera sabido, habría salido antes.", en: "If I had known, I would have left earlier." },
      ],
    },
  ],
  39: [
    {
      conceptId: "oye-le-movemos",
      word: "oye, ¿le movemos?",
      meaning: "Informal. Fits in a text.",
      examples: [
        { es: "Oye, ¿le movemos la junta?", en: "Hey, can we move the meeting?" },
        { es: "Oye, ¿le movemos para mañana?", en: "Hey, can we move it to tomorrow?" },
      ],
    },
    {
      conceptId: "podriamos-recorrer",
      word: "¿podríamos recorrer…?",
      meaning: "Professional. Fits in an email.",
      examples: [
        {
          es: "¿Podríamos recorrer la reunión al jueves?",
          en: "Could we push the meeting to Thursday?",
        },
        { es: "¿Podríamos recorrer la cita una hora?", en: "Could we push the appointment an hour?" },
      ],
    },
    {
      conceptId: "quedo-al-pendiente",
      word: "quedo al pendiente",
      meaning: "I’ll keep an eye on it.",
      examples: [{ es: "Quedo al pendiente.", en: "I’ll keep an eye on it." },
      { es: "Quedo al pendiente de su respuesta.", en: "I’ll keep an eye out for your reply." },
    ],
    },
  ],
  40: [
    {
      conceptId: "concedo-que",
      word: "concedo que",
      meaning: "I grant that. Opens the other side.",
      note: "Concedo que is a formal concession. In everyday Mexican talk, reconozco que is more common.",
      examples: [{ es: "Concedo que el costo importa.", en: "I grant that cost matters." },
      { es: "Concedo que tienes un punto.", en: "I grant that you have a point." },
    ],
    },
    {
      conceptId: "ahora-bien",
      word: "ahora bien",
      meaning: "That said. Turns the argument.",
      examples: [
        { es: "Ahora bien, no es el único criterio.", en: "That said, it is not the only criterion." },
        { es: "Ahora bien, falta ver el costo.", en: "That said, we still need to see the cost." },
      ],
    },
    {
      conceptId: "en-cambio",
      word: "en cambio",
      meaning: "By contrast.",
      examples: [
        { es: "En cambio, el control sí cambia el negocio.", en: "By contrast, control does change the business." },
        { es: "En cambio, esta opción es más barata.", en: "By contrast, this option is cheaper." },
      ],
    },
    {
      conceptId: "por-lo-tanto",
      word: "por lo tanto",
      meaning: "Therefore. Lands the conclusion.",
      examples: [
        { es: "Por lo tanto, no vendería la mayoría.", en: "Therefore I would not sell the majority." },
        { es: "Por lo tanto, seguimos como estamos.", en: "Therefore, we stay as we are." },
      ],
    },
  ],
  41: [
    {
      conceptId: "follow-up-answers",
      word: "follow-up answers",
      meaning: "Answer the question you were asked, in one or two sentences, then stop.",
      examples: [
        { es: "Me fui caminando.", en: "I walked." },
        { es: "No me enojé. Tenía hambre.", en: "I didn’t get angry. I was hungry." },
        { es: "La moví al jueves.", en: "I moved it to Thursday." },
      ],
    },
  ],
  42: [
    {
      conceptId: "conditional-perfect",
      word: "si hubiera sabido",
      meaning: "If I had known. Then habría.",
      examples: [
        { es: "Si hubiera sabido, habría salido antes.", en: "If I had known, I would have left earlier." },
        { es: "Si hubiera sabido que venías, me habría quedado.", en: "If I had known you were coming, I would have stayed." },
        { es: "Si hubiera sabido el precio, no lo habría comprado.", en: "If I had known the price, I wouldn’t have bought it." },
        { es: "Si lo hubiera planeado, no habría salido tan bien.", en: "If I had planned it, it wouldn’t have turned out so well." },
      ],
    },
    {
      conceptId: "aun-asi",
      word: "aun así",
      meaning: "Even so.",
      examples: [{ es: "Aun así, salió bien.", en: "Even so, it went well." },
      { es: "Aun así, no firmaría.", en: "Even so, I wouldn’t sign." },
      { es: "Aun así, no me convence.", en: "Even so, it doesn’t convince me." },
    ],
    },
    {
      conceptId: "register",
      word: "register",
      meaning: "Same day, two ways of saying it.",
      examples: [
        { es: "Le dije que podíamos recorrerla.", en: "I told him we could push it." },
        { es: "Les dije que estaba cañón.", en: "I told them it was rough." },
      ],
    },
  ],

  43: [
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
        { es: "Ella está triste hoy.", en: "She is sad today." },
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
        { es: "Ella está loca de contenta.", en: "She’s crazy happy." },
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
        { es: "La casa es vieja.", en: "The house is old." },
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
            { es: "Mi abuela ya es mayor.", en: "My grandmother is already elderly." },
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
            { es: "Es mi primer día aquí.", en: "It’s my first day here." },
          ],
          "note": "Primero becomes primer in that same slot."
        }
      ]
    }
  ],
  44: [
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
        { es: "La chamarra es nueva.", en: "The jacket is new." },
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
        { es: "Es posible que llueva.", en: "It’s possible that it will rain." },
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
            { es: "Es imposible llegar a tiempo.", en: "It’s impossible to arrive on time." },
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
        { es: "Esa pregunta es rara.", en: "That question is strange." },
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
        { es: "Es normal tener sueño.", en: "It’s normal to be sleepy." },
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
        { es: "No es necesario esperar.", en: "It isn’t necessary to wait." },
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
        { es: "La moto es rápida.", en: "The motorcycle is fast." },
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
        { es: "Estoy segura de que sí.", en: "I’m sure of it." },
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
        { es: "Esta camisa es diferente.", en: "This shirt is different." },
      ],
      "note": "En México, diferente a is the everyday form."
    }
  ],
  45: [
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
        { es: "Voy a ver a mi familia.", en: "I’m going to see my family." },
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
        { es: "Mi mamá llega el domingo.", en: "My mom arrives on Sunday." },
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
        { es: "Tienen dos hijos.", en: "They have two children." },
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
        { es: "Su hija estudia aquí.", en: "His daughter studies here." },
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
        { es: "Voy con mi esposa.", en: "I’m going with my wife." },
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
            { es: "Mi esposo trabaja hoy.", en: "My husband is working today." },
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
        { es: "La gente ya se fue.", en: "The people already left." },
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
        { es: "Ese hombre es mi tío.", en: "That man is my uncle." },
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
        { es: "Esa mujer es mi jefa.", en: "That woman is my boss." },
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
        { es: "Mi hijo se queda con mi abuela.", en: "My son stays with my grandmother." },
      ],
      "note": "Abuela is grandmother."
    }
  ],
  46: [
    {
      "conceptId": "hola",
      "word": "hola",
      "meaning": "Hi.",
      "examples": [
        {
          "es": "Hola, ¿cómo estás?",
          "en": "Hi, how are you?"
        },
        {
          "es": "Hola, buenos días.",
          "en": "Hi, good morning."
        },
        { es: "Hola, buen día.", en: "Hi, good morning." },
      ]
    },
    {
      "conceptId": "buenos-dias",
      "word": "buenos días",
      "meaning": "Good morning.",
      "examples": [
        {
          "es": "Buenos días, señora.",
          "en": "Good morning, ma’am."
        },
        { es: "Hola, buenos días.", en: "Hi, good morning." },
        { es: "Buenos días, ¿cómo está?", en: "Good morning, how are you?" },
      ],
      "note": "Buenos días until about noon.",
      "related": [
        {
          "conceptId": "buenas-tardes",
          "form": "buenas tardes",
          "meaning": "Good afternoon.",
          "examples": [
            {
              "es": "Buenas tardes.",
              "en": "Good afternoon."
            },
            { es: "Buenas tardes, ¿tiene mesa?", en: "Good afternoon, do you have a table?" },
          ]
        }
      ]
    },
    {
      "conceptId": "perdon",
      "word": "perdón",
      "meaning": "Sorry.",
      "examples": [
        {
          "es": "Perdón por llegar tarde.",
          "en": "Sorry for arriving late."
        },
        {
          "es": "Perdón, ¿dónde está la salida?",
          "en": "Sorry, where is the exit?"
        },
        { es: "Perdón, no te vi.", en: "Sorry, I didn’t see you." },
      ],
      "note": "Disculpe is more careful with a stranger."
    },
    {
      "conceptId": "por-favor",
      "word": "por favor",
      "meaning": "Please.",
      "examples": [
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
      "conceptId": "claro",
      "word": "claro",
      "meaning": "Sure. Of course.",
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
      "note": "Claro is not only the adjective clear."
    },
    {
      "conceptId": "genial",
      "word": "genial",
      "meaning": "Great. Awesome.",
      "examples": [
        {
          "es": "Qué genial que viniste.",
          "en": "How great that you came."
        },
        { es: "Me parece genial.", en: "That sounds great to me." },
      ]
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
        { es: "El barrio es seguro.", en: "The neighborhood is safe." },
        { es: "Estoy segura de que sí.", en: "I’m sure of it." },
      ],
      "note": "Estar seguro is sure. Ser seguro is safe."
    },
    {
      "conceptId": "suerte",
      "word": "suerte",
      "meaning": "Luck.",
      "examples": [
        {
          "es": "Suerte en la junta.",
          "en": "Good luck in the meeting."
        },
        {
          "es": "Suerte.",
          "en": "Good luck."
        },
        { es: "Tuve mucha suerte.", en: "I was very lucky." },
      ],
      "note": "Suerte on its own is the wish."
    },
    {
      "conceptId": "adios",
      "word": "adiós",
      "meaning": "Goodbye.",
      "examples": [
        {
          "es": "Adiós, nos vemos.",
          "en": "Bye, see you."
        },
        {
          "es": "Adiós.",
          "en": "Goodbye."
        },
        { es: "Adiós, que te vaya bien.", en: "Goodbye, take care." },
      ],
      "note": "Nos vemos is the lighter goodbye."
    },
    {
      "conceptId": "gracias",
      "word": "gracias",
      "meaning": "Thank you.",
      "examples": [
        {
          "es": "Gracias. No hay de qué.",
          "en": "Thanks. Don’t mention it."
        },
        { es: "Muchas gracias por venir.", en: "Thank you very much for coming." },
      ]
    }
  ],
  47: [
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
        }
      ],
      "note": "Digo, dices, dice. Dime is tell me."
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
        { es: "Estoy mirando el mapa.", en: "I’m looking at the map." },
      ],
      "note": "Mirar is to look. Ver is to see."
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
        { es: "¿Encontraste las llaves?", en: "Did you find the keys?" },
      ],
      "note": "Encuentro, encuentras, encuentra."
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
        { es: "No te escucho bien.", en: "I can’t hear you well." },
      ],
      "note": "Escuchar is to listen. Oír is to hear."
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
        { es: "Entré a la casa sin llaves.", en: "I went into the house without keys." },
      ],
      "note": "Entrar a, in everyday Mexican Spanish."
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
        { es: "Estoy buscando mi celular.", en: "I’m looking for my cell phone." },
      ],
      "note": "Do not add para after buscar."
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
        }
      ],
      "note": "Pongo, pones, pone. The tú command is pon."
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
        { es: "¿Me ayudas con esto?", en: "Can you help me with this?" },
      ],
      "note": "Ayudar a + infinitive."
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
        { es: "Compré pan en la tienda.", en: "I bought bread at the store." },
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
      ]
    }
  ],
  48: [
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
        { es: "Tengo que lavar la ropa.", en: "I have to wash the clothes." },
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
        { es: "Ya me voy a la cama.", en: "I’m going to bed now." },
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
        { es: "Estoy leyendo un libro.", en: "I’m reading a book." },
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
        { es: "El baño está ocupado.", en: "The bathroom is occupied." },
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
        { es: "¿Ya está la comida?", en: "Is the food ready yet?" },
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
        { es: "El teléfono está sonando.", en: "The phone is ringing." },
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
            { es: "Dejé el celular en el carro.", en: "I left the cell phone in the car." },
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
        { es: "La tienda cierra a las nueve.", en: "The store closes at nine." },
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
        { es: "Mis hijos van a la escuela.", en: "My kids go to school." },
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
        { es: "Voy en carro.", en: "I’m going by car." },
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
            { es: "Dejé el coche en el estacionamiento.", en: "I left the car in the parking lot." },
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
        { es: "Alguien tocó la puerta.", en: "Someone knocked on the door." },
      ]
    }
  ],
  49: [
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
        { es: "Hay demasiada gente.", en: "There are too many people." },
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
        { es: "Llego en cinco minutos.", en: "I’ll be there in five minutes." },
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
        { es: "Siempre llego temprano.", en: "I always arrive early." },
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
        { es: "Todavía estoy aquí.", en: "I’m still here." },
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
        { es: "Hay bastante comida.", en: "There’s plenty of food." },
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
        { es: "Además, no tengo efectivo.", en: "Besides, I don’t have cash." },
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
            { es: "Nos vemos pronto.", en: "See you soon." },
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
        { es: "Mira hacia arriba.", en: "Look up." },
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
        { es: "Sigue derecho y luego a la derecha.", en: "Go straight and then to the right." },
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
            { es: "La tienda está a la izquierda.", en: "The store is on the left." },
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
        { es: "Pasa adentro, por favor.", en: "Come inside, please." },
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
            { es: "Te espero afuera.", en: "I’ll wait for you outside." },
          ]
        }
      ]
    }
  ],
  50: [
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
        { es: "El último tren sale a las once.", en: "The last train leaves at eleven." },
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
        { es: "Espera un segundo.", en: "Wait a second." },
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
        { es: "Sí, es correcto.", en: "Yes, that’s correct." },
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
        { es: "La casa es bonita.", en: "The house is pretty." },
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
        { es: "El próximo mes nos mudamos.", en: "Next month we’re moving." },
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
        { es: "Perfecto, nos vemos ahí.", en: "Perfect, see you there." },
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
        { es: "Ella está tranquila.", en: "She is calm." },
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
        { es: "El parque es hermoso.", en: "The park is beautiful." },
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
        { es: "Vamos juntos.", en: "Let’s go together." },
      ]
    }
  ],
  51: [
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
        { es: "El carro es negro.", en: "The car is black." },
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
        { es: "Quiero el pan blanco.", en: "I want the white bread." },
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
        { es: "El semáforo está en rojo.", en: "The light is red." },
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
        { es: "El día fue muy largo.", en: "The day was very long." },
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
        { es: "Hoy es un día especial.", en: "Today is a special day." },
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
        { es: "Pobre, se le olvidó.", en: "Poor thing, he forgot." },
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
        { es: "Esto es peor de lo que pensé.", en: "This is worse than I thought." },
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
        { es: "El banco está abierto.", en: "The bank is open." },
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
        { es: "El banco ya está cerrado.", en: "The bank is already closed." },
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
        { es: "Fue un día duro.", en: "It was a hard day." },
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
        { es: "Qué casa tan linda.", en: "What a pretty house." },
      ]
    }
  ],
  52: [
    {
      "conceptId": "divertido",
      "word": "divertido",
      "meaning": "Fun.",
      "examples": [
        {
          "es": "La película es divertida.",
          "en": "The movie is fun."
        },
        { es: "El juego está divertido.", en: "The game is fun." },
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
        { es: "Mi hermana es graciosa.", en: "My sister is funny." },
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
        { es: "El mesero fue muy amable.", en: "The waiter was very kind." },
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
        { es: "Tu hijo es muy inteligente.", en: "Your son is very smart." },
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
        { es: "La película estuvo horrible.", en: "The movie was horrible." },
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
        { es: "Hace un frío terrible.", en: "It’s terribly cold." },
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
        { es: "La comida estuvo excelente.", en: "The food was excellent." },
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
        { es: "El concierto fue fantástico.", en: "The concert was fantastic." },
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
        { es: "Qué noticia tan maravillosa.", en: "What wonderful news." },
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
        { es: "El siguiente es el mío.", en: "The next one is mine." },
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
        { es: "Es una persona agradable.", en: "He’s a pleasant person." },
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
        { es: "Es un cambio simple.", en: "It’s a simple change." },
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
        { es: "Qué vestido tan precioso.", en: "What a lovely dress." },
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
        { es: "No seas tonta.", en: "Don’t be silly." },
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
        { es: "Ella ya está preparada.", en: "She’s already ready." },
      ],
      "note": "Estar preparado means ready."
    }
  ],
  53: [
    {
      "conceptId": "muerto",
      "word": "muerto",
      "meaning": "Dead. Exhausted.",
      "examples": [
        {
          "es": "Estoy muerto de cansancio.",
          "en": "I’m dead tired."
        },
        { es: "Estoy muerta de cansancio.", en: "I’m dead tired." },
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
        { es: "Querido Luis, gracias por venir.", en: "Dear Luis, thanks for coming." },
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
        { es: "Ese es su verdadero nombre.", en: "That is his real name." },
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
        { es: "Soy capaz de hacerlo solo.", en: "I’m able to do it myself." },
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
        { es: "Ese perro es peligroso.", en: "That dog is dangerous." },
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
        { es: "Estoy perdida.", en: "I’m lost." },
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
        { es: "Estás equivocada.", en: "You’re wrong." },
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
        { es: "Esa noticia es falsa.", en: "That news is false." },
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
        { es: "Estoy orgullosa de ti.", en: "I’m proud of you." },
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
        { es: "Tiene su propia casa.", en: "She has her own house." },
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
        { es: "Es una reacción humana.", en: "It’s a human reaction." },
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
        { es: "Ya salió la lista oficial.", en: "The official list is already out." },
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
        { es: "Es un parque público.", en: "It’s a public park." },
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
        { es: "No seas estúpida.", en: "Don’t be stupid." },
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
        { es: "No seas idiota.", en: "Don’t be an idiot." },
      ],
      "note": "Idiota is blunt."
    }
  ],
  54: [
    {
      "conceptId": "con-permiso",
      "word": "con permiso",
      "meaning": "Excuse me. Coming through.",
      "note": "Say this before you pass someone in a hallway, an elevator, or a crowded sidewalk. It is not an apology.",
      "examples": [
        {
          "es": "Con permiso, ¿me deja pasar?",
          "en": "Excuse me, can I get by?"
        },
        {
          "es": "Con permiso, voy a bajar.",
          "en": "Excuse me, I’m getting off."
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
            { es: "Con permiso, ¿me deja pasar?", en: "Excuse me, can I get by?" },
          ]
        }
      ]
    },
    {
      "conceptId": "perdon",
      "word": "perdón",
      "meaning": "Sorry, for a small bump or interruption.",
      "note": "Perdón is lighter than lo siento. Use it when you step on a foot, bump a shoulder, or need to get a stranger’s attention.",
      "examples": [
        {
          "es": "Perdón, te pisé.",
          "en": "Sorry, I stepped on your foot."
        },
        {
          "es": "Perdón, fue sin querer.",
          "en": "Sorry, it was an accident."
        },
        { es: "Perdón por llegar tarde.", en: "Sorry for arriving late." },
        { es: "Perdón, no te vi.", en: "Sorry, I didn’t see you." },
      ]
    },
    {
      "conceptId": "lo-siento",
      "word": "lo siento",
      "meaning": "I’m sorry.",
      "note": "Use lo siento when you regret what happened: you were late, you hurt someone, or you said the wrong thing. It is heavier than perdón.",
      "examples": [
        {
          "es": "Lo siento, llegué tarde.",
          "en": "I’m sorry, I arrived late."
        },
        {
          "es": "Lo siento mucho.",
          "en": "I’m very sorry."
        }
      ]
    },
    {
      "conceptId": "disculpe",
      "word": "disculpe",
      "meaning": "Excuse me.",
      "note": "Disculpe is the careful form with a stranger or a client. It can start a request or follow a small mistake.",
      "examples": [
        {
          "es": "Disculpe, no lo vi.",
          "en": "Excuse me, I didn’t see you."
        },
        {
          "es": "Disculpe, ¿me deja pasar?",
          "en": "Excuse me, can I get by?"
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
            { es: "Disculpa, ¿qué hora es?", en: "Sorry, what time is it?" },
          ]
        }
      ]
    },
    {
      "conceptId": "detener-puerta",
      "word": "¿le detengo la puerta?",
      "meaning": "Do you want me to hold the door for you?",
      "note": "Le is usted. With a friend, ¿te detengo la puerta? ¿Le abro la puerta? also works.",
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
      "conceptId": "adelante",
      "word": "adelante",
      "meaning": "Go ahead.",
      "note": "Adelante lets the other person go first.",
      "examples": [
        {
          "es": "Adelante.",
          "en": "Go ahead."
        },
        { es: "Adelante, pasa.", en: "Go ahead, come in." },
      ],
      "related": [
        {
          "conceptId": "pase-usted",
          "form": "pase usted",
          "meaning": "After you.",
          "examples": [
            {
              "es": "Pase usted.",
              "en": "After you."
            },
            { es: "Pase usted primero.", en: "You go first." },
          ]
        },
        {
          "conceptId": "despues-de-usted",
          "form": "después de usted",
          "meaning": "After you.",
          "examples": [
            {
              "es": "Después de usted.",
              "en": "After you."
            },
            { es: "No, después de usted.", en: "No, after you." },
          ]
        }
      ]
    },
    {
      "conceptId": "no-pasa-nada",
      "word": "no pasa nada",
      "meaning": "It’s fine. No harm done.",
      "note": "This is the usual answer when someone says perdón for a small thing.",
      "examples": [
        {
          "es": "No pasa nada.",
          "en": "It’s fine. No harm done."
        },
        { es: "No pasa nada, de verdad.", en: "It’s fine, really." },
      ]
    },
    {
      "conceptId": "fue-sin-querer",
      "word": "fue sin querer",
      "meaning": "It was an accident.",
      "note": "Sin querer means you did not mean to do it.",
      "examples": [
        {
          "es": "Perdón, fue sin querer.",
          "en": "Sorry, it was an accident."
        },
        { es: "Fue sin querer, lo juro.", en: "It was an accident, I swear." },
      ]
    },
    {
      "conceptId": "cuidado",
      "word": "cuidado",
      "meaning": "Careful.",
      "examples": [
        {
          "es": "Cuidado.",
          "en": "Careful."
        },
        { es: "Cuidado con el escalón.", en: "Watch the step." },
      ]
    },
    {
      "conceptId": "no-se-preocupe",
      "word": "no se preocupe",
      "meaning": "Don’t worry.",
      "note": "No se preocupe is usted. No te preocupes is tú.",
      "examples": [
        {
          "es": "No se preocupe.",
          "en": "Don’t worry."
        },
        { es: "No te preocupes.", en: "Don’t worry." },
      ]
    }
  ],
  55: [
    {
      "conceptId": "hola",
      "word": "hola",
      "meaning": "Hi.",
      "examples": [
        {
          "es": "Hola, buenos días.",
          "en": "Hi, good morning."
        },
        { es: "Hola, ¿cómo estás?", en: "Hi, how are you?" },
        { es: "Hola, buen día.", en: "Hi, good morning." },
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
        { es: "Hoy está ocupado.", en: "He’s busy today." },
        { es: "Estoy ocupada hoy.", en: "I’m busy today." },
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
        { es: "El carro está afuera.", en: "The car is outside." },
        { es: "Voy en carro.", en: "I’m going by car." },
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
        { es: "Estoy seguro de que sí.", en: "I’m sure of it." },
        { es: "Estoy segura de que sí.", en: "I’m sure of it." },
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
        { es: "Mi familia llega el domingo.", en: "My family arrives on Sunday." },
        { es: "Voy a ver a mi familia.", en: "I’m going to see my family." },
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
        { es: "¿Me pasas la sal, por favor?", en: "Can you pass me the salt, please?" },
        { es: "Un café, por favor.", en: "A coffee, please." },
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
        { es: "La comida está en la mesa.", en: "The food is on the table." },
        { es: "¿Ya está la comida?", en: "Is the food ready yet?" },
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
        { es: "Adiós, nos vemos.", en: "Bye, see you." },
        { es: "Adiós, que te vaya bien.", en: "Goodbye, take care." },
      ]
    }
  ],
  56: [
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
        { es: "Tal vez empiezan tarde.", en: "Maybe they’ll start late. I think they probably will." },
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
  57: [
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
        { es: "Por alguna razón no llegó.", en: "For some reason it didn’t arrive." },
      ]
    }
  ],
  58: [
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
        { es: "Hay puestos por todas partes.", en: "There are stalls everywhere." },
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
        { es: "Lo más difícil ya pasó.", en: "The hardest part is already over." },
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
        { es: "O sea, salió mucho mejor.", en: "I mean, it turned out much better." },
        { es: "O sea, no pudiste venir.", en: "I mean, you couldn’t come." },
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
        { es: "Trabajo desde las nueve hasta las seis.", en: "I work from nine to six." },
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
        { es: "Está claro que hay que esperar.", en: "It’s clear that we have to wait." },
      ]
    }
  ],
  59: [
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
      "meaning": "It’s possible.",
      "note": "Se puede, by itself, means it’s possible. Se puede hacer means it can be done.",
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
        { es: "Al salir, cierra la puerta.", en: "When you leave, close the door." },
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
        { es: "Perdón, fue sin querer.", en: "Sorry, it was an accident." },
        { es: "Fue sin querer, lo juro.", en: "It was an accident, I swear." },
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
        { es: "¿Qué haces aquí tan tarde?", en: "What are you doing here so late?" },
      ]
    }
  ],
  60: [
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
        { es: "Quise llamarte, pero no pude.", en: "I meant to call you, but I couldn’t." },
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
        { es: "Me hice amigo de mi vecino.", en: "I became friends with my neighbor." },
      ]
    },
    {
      "conceptId": "se-puede",
      "word": "Se puede",
      "meaning": "It’s possible.",
      "note": "Se puede, by itself, means it’s possible. Se puede hacer means it can be done.",
      "examples": [
        {
          "es": "Cuando pueda ir, lo haré.",
          "en": "When I’m able to go, I’ll do it."
        },
        { es: "Si se puede, lo hacemos.", en: "If it’s possible, we’ll do it." },
        { es: "Solo se puede ir de noche.", en: "You can only go at night." },
      ]
    }
  ],
  61: [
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
          "en": "You don’t even know where she is."
        }
      ]
    },
    {
      "conceptId": "siquiera",
      "word": "Siquiera",
      "meaning": "Even.",
      "note": "Siquiera in a question means even: ¿Siquiera preguntaste?",
      "examples": [
        {
          "es": "¿Siquiera preguntaste?",
          "en": "Did you even ask?"
        },
        { es: "Ni siquiera me avisó.", en: "He didn’t even let me know." },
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
        { es: "Basta, ya entendí.", en: "That’s enough, I already got it." },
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
        { es: "Dale, te espero.", en: "Sure, I’ll wait for you." },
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
        { es: "Tampoco quiero ese.", en: "I don’t want that one either." },
        { es: "Yo tampoco.", en: "Me neither." },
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
        { es: "Casi llego tarde.", en: "I almost arrived late." },
      ]
    }
  ],
  62: [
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
        { es: "En primer lugar, gracias por venir.", en: "In the first place, thanks for coming." },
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
        { es: "Costó como mil pesos.", en: "It cost about a thousand pesos." },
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
        { es: "Invitó a todos, hasta a mí.", en: "He invited everyone, even me." },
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
        { es: "Nací en los años noventa.", en: "I was born in the nineties." },
      ]
    }
  ],
  63: [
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
        { es: "Me lo dijo Ana.", en: "Ana told me." },
        { es: "Se lo voy a contar mañana.", en: "I’m going to tell him/her tomorrow." },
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
  64: [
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
        { es: "Me puse nervioso.", en: "I got nervous." },
        { es: "Se puso contenta.", en: "She got happy." },
        { es: "Me pongo nervioso antes de hablar.", en: "I get nervous before speaking." },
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
        { es: "Ven acá un momento.", en: "Come here a moment." },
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
        { es: "Supe la noticia ayer.", en: "I found out the news yesterday." },
        { es: "Cuando supe, ya era tarde.", en: "When I found out, it was already late." },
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
        { es: "Ayer hubo un temblor.", en: "Yesterday there was an earthquake." },
      ]
    }
  ],
  65: [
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
        { es: "Me di cuenta de que estaba perdiendo el tiempo.", en: "I realized I was wasting my time." },
        { es: "¿Te diste cuenta de que ya es tarde?", en: "Did you realize it’s already late?" },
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
        { es: "No le hagas caso.", en: "Don’t pay attention to him." },
        { es: "Les hago caso a mis papás.", en: "I listen to my parents." },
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
        { es: "Yo tengo la culpa.", en: "It’s my fault." },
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
        { es: "De hecho, ya lo sabía.", en: "In fact, I already knew." },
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
        { es: "Ya estoy de vuelta.", en: "I’m back now." },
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
        { es: "Cuidado.", en: "Careful." },
        { es: "Cuidado con el escalón.", en: "Watch the step." },
      ]
    }
  ],
  66: [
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
        { es: "Al final tocaron otra rola.", en: "In the end they played another song." },
        { es: "Al final sí llegamos a tiempo.", en: "In the end we did arrive on time." },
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
        { es: "¿Te doy una mano con las bolsas?", en: "Can I give you a hand with the bags?" },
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
        { es: "La puerta de atrás está abierta.", en: "The back door is open." },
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
        { es: "No lo encuentro en ningún lado.", en: "I can’t find it anywhere." },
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
        { es: "En ese entonces vivía en Puebla.", en: "Back then I lived in Puebla." },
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
        { es: "Desde mi punto de vista, sí conviene.", en: "From my point of view, it is worth it." },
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
        { es: "Sigo a la espera del paquete.", en: "I’m still waiting for the package." },
      ]
    }
  ],
  67: [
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
        { es: "Desde ya, muchas gracias.", en: "Thanks so much in advance." },
        { es: "Gracias de antemano por tu ayuda.", en: "Thanks in advance for your help." },
      ],
      "related": [
        {
          "conceptId": "gracias-de-antemano",
          "form": "gracias de antemano",
          "meaning": "Thanks in advance. The usual Mexican form.",
          "examples": [
            { es: "Gracias de antemano por tu ayuda.", en: "Thanks in advance for your help." },
            { es: "De antemano, gracias por venir.", en: "Thanks in advance for coming." },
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
        { es: "Tienes razón, este libro es buenísimo.", en: "You’re right, this book is great." },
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
        { es: "No sé, me da igual.", en: "I don’t know, it’s all the same to me." },
        { es: "Me da igual qué libro leamos.", en: "I don’t care which book we read." },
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
        { es: "Puede que no sea seguro.", en: "It might not be safe." },
        { es: "Puede que estén ahí.", en: "They might be there." },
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
        { es: "Ni siquiera sé dónde está.", en: "I don’t even know where it is." },
        { es: "Ni siquiera sabes dónde está.", en: "You don’t even know where she is." },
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
        { es: "De hecho, me tengo que ir.", en: "In fact, I have to leave." },
        { es: "De hecho, ya lo sabía.", en: "In fact, I already knew." },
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
        { es: "Me hace falta tiempo.", en: "I need time." },
        { es: "Nos hacen falta un par de años.", en: "We need a couple more years." },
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
        { es: "De todas formas, vine a buscarlo.", en: "Anyway, I came to look for him." },
        { es: "De todas formas, la tengo.", en: "Anyway, I have it." },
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
        { es: "Llámame ya mismo.", en: "Call me right now." },
        { es: "Hazlo ya mismo.", en: "Do it right now." },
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
        { es: "A menos que llueva, nos vemos en el parque.", en: "Unless it rains, we’ll meet in the park." },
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
        { es: "Todo el mundo estaba seguro.", en: "Everyone was sure." },
        { es: "Todo el mundo en la casa va a ese lugar.", en: "Everyone in the house goes to that place." },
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
        { es: "No estamos de acuerdo.", en: "We don’t agree." },
        { es: "De acuerdo. Nos vemos.", en: "Agreed. See you." },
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
        { es: "Me di cuenta de que estaba perdiendo el tiempo.", en: "I realized I was wasting my time." },
        { es: "¿Te diste cuenta de que ya es tarde?", en: "Did you realize it’s already late?" },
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
        { es: "Eso no tiene sentido.", en: "That doesn’t make sense." },
        { es: "Pueden no tener sentido.", en: "They might not make sense." },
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
        { es: "Al final tocaron otra rola.", en: "In the end they played another song." },
        { es: "Al final sí llegamos a tiempo.", en: "In the end we did arrive on time." },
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
        { es: "Vamos a dar una vuelta.", en: "Let’s take a walk." },
        { es: "Demos una vuelta por la ciudad.", en: "Let’s take a walk around the city." },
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
        { es: "Al menos llegamos a tiempo.", en: "At least we arrived on time." },
        { es: "Al menos sé dónde está.", en: "At least I know where it is." },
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
        { es: "¡Por supuesto!", en: "Of course!" },
        { es: "Por supuesto que puedes venir.", en: "Of course you can come." },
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
        { es: "Es momento de tener algo más.", en: "It’s time to have something else." },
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
        { es: "Les hago caso a mis papás.", en: "I listen to my parents." },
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
        { es: "Bueno, en fin, esa es la historia.", en: "Well, anyway, that’s the story." },
        { es: "En fin, esa es mi pregunta.", en: "Anyway, that’s my question." },
      ]
    }
  ],
  68: [
    {
      "conceptId": "self-forms-map",
      "word": "Start here: choose the job",
      "meaning": "Spanish uses a different self-form for each job in the sentence.",
      "note": "First choose the subject. Then ask which job you need: the verb acts back on that person, you are emphasizing who did it, the form follows a preposition, or the word is with.",
      "examples": [
        { "es": "Me veo.", "en": "I see myself. The verb acts back on me." },
        { "es": "Lo hice yo mismo.", "en": "I did it myself. Emphasis on who did it." },
        { "es": "Lo guardé para mí.", "en": "I kept it for myself. After a preposition." },
        { "es": "Ven conmigo.", "en": "Come with me. The special form after con." },
        { es: "Me veo. Lo hice yo mismo. Es para mí. Ven conmigo.", en: "I see myself. I did it myself. It’s for me. Come with me." },
        { es: "Te ves. Lo hiciste tú misma. Es para ti. Ven conmigo.", en: "You see yourself. You did it yourself. It’s for you. Come with me." },
      ]
    },
    {
      "conceptId": "self-forms-yo",
      "word": "yo → me / yo mismo(a) / mí / conmigo",
      "meaning": "The four forms for I and myself.",
      "note": "Read every subject card in the same order: with the verb, emphasis, after a preposition, then with. Mismo is used by a man; misma by a woman.",
      "examples": [
        { "es": "Me veo en el espejo.", "en": "I see myself in the mirror." },
        { "es": "Lo hice yo mismo / yo misma.", "en": "I did it myself." },
        { "es": "Lo guardé para mí.", "en": "I kept it for myself." },
        { "es": "Ven conmigo.", "en": "Come with me." },
        { es: "Lo hice yo mismo.", en: "I did it myself." },
      ],
      "related": [
        {
          "conceptId": "a-si-mismo",
          "form": "a mí mismo / a mí misma",
          "meaning": "To myself.",
          "examples": [{ "es": "Me hablo a mí mismo.", "en": "I talk to myself." },
      { es: "Se miente a sí mismo.", en: "He lies to himself." },
      { es: "Se habla a sí misma en el espejo.", en: "She talks to herself in the mirror." },
    ]
        },
        {
          "conceptId": "por-si-mismo",
          "form": "por mí mismo / por mí misma",
          "meaning": "By myself, without help.",
          "examples": [{ "es": "Lo hice por mí misma.", "en": "I did it by myself." },
      { es: "Lo hizo por sí mismo.", en: "He did it by himself." },
      { es: "Ella lo resolvió por sí misma.", en: "She solved it by herself." },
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
        { "es": "Te ves en la foto.", "en": "You see yourself in the photo." },
        { "es": "Lo hiciste tú mismo / tú misma.", "en": "You did it yourself." },
        { "es": "Esto es para ti.", "en": "This is for you." },
        { "es": "Quiero ir contigo.", "en": "I want to go with you." },
        { es: "Lo hiciste tú misma.", en: "You did it yourself." },
      ],
      "related": [
        {
          "conceptId": "a-si-mismo",
          "form": "a ti mismo / a ti misma",
          "meaning": "To yourself.",
          "examples": [{ "es": "Te estás mintiendo a ti mismo.", "en": "You’re lying to yourself." },
      { es: "Se miente a sí mismo.", en: "He lies to himself." },
      { es: "Se habla a sí misma en el espejo.", en: "She talks to herself in the mirror." },
    ]
        },
        {
          "conceptId": "por-si-mismo",
          "form": "por ti mismo / por ti misma",
          "meaning": "By yourself, without help.",
          "examples": [{ "es": "Lo hiciste por ti misma.", "en": "You did it by yourself." },
      { es: "Lo hizo por sí mismo.", en: "He did it by himself." },
      { es: "Ella lo resolvió por sí misma.", en: "She solved it by herself." },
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
        { "es": "Ella se ve en el espejo.", "en": "She sees herself in the mirror." },
        { "es": "Ella lo hizo ella misma.", "en": "She did it herself." },
        { "es": "Lo guardó para sí misma.", "en": "She kept it for herself." },
        { "es": "Habla consigo misma.", "en": "She talks to herself." }
      ],
      "related": [
        {
          "conceptId": "seguro-de-si-mismo",
          "form": "seguro de sí mismo / segura de sí misma",
          "meaning": "Sure of himself or herself. Confident.",
          "examples": [{ "es": "Él está seguro de sí mismo.", "en": "He’s sure of himself." },
      { es: "Está muy seguro de sí mismo.", en: "He’s very sure of himself." },
      { es: "Es muy segura de sí misma.", en: "She’s very sure of herself." },
    ]
        },
        {
          "conceptId": "por-si-mismo",
          "form": "por sí mismo / por sí misma",
          "meaning": "By himself or herself, without help.",
          "examples": [{ "es": "Ella lo armó por sí misma.", "en": "She assembled it by herself." },
      { es: "Lo hizo por sí mismo.", en: "He did it by himself." },
      { es: "Ella lo resolvió por sí misma.", en: "She solved it by herself." },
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
        { "es": "Nos vemos en el espejo.", "en": "We see ourselves in the mirror." },
        { "es": "Lo hicimos nosotros mismos / nosotras mismas.", "en": "We did it ourselves." },
        { "es": "Lo guardamos para nosotros mismos.", "en": "We kept it for ourselves." },
        { "es": "Viene con nosotros.", "en": "She is coming with us." },
        { es: "Lo hicimos nosotros mismos.", en: "We did it ourselves." },
      ],
      "related": [
        {
          "conceptId": "por-si-mismo",
          "form": "por nosotros mismos / por nosotras mismas",
          "meaning": "By ourselves, without help.",
          "examples": [{ "es": "Lo hicimos por nosotros mismos.", "en": "We did it by ourselves." },
      { es: "Lo hizo por sí mismo.", en: "He did it by himself." },
      { es: "Ella lo resolvió por sí misma.", en: "She solved it by herself." },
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
        { "es": "Ellos se prepararon.", "en": "They got themselves ready." },
        { "es": "Ellas lo hicieron ellas mismas.", "en": "They did it themselves." },
        { "es": "Lo guardaron para sí mismos.", "en": "They kept it for themselves." },
        { "es": "Hablan consigo mismos.", "en": "They talk to themselves." }
      ],
      "related": [
        {
          "conceptId": "consigo",
          "form": "con ellos mismos / con ellas mismas",
          "meaning": "With themselves.",
          "note": "In everyday Mexican Spanish, con él mismo, con ella misma, or con ellos mismos often sounds more natural than consigo.",
          "examples": [{ "es": "Hablan con ellos mismos.", "en": "They talk to themselves." },
      { es: "Habla consigo mismo.", en: "He talks to himself." },
      { es: "Siempre lleva las llaves consigo.", en: "She always carries the keys with her." },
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
        { "es": "Nos ayudamos.", "en": "We help each other." },
        { "es": "Se miraron el uno al otro.", "en": "They looked at each other." },
        { "es": "Hablaron entre sí.", "en": "They talked among themselves." }
      ]
    }
  ],
  69: [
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
        { es: "Si hubiera sabido que venías, me habría quedado.", en: "If I had known you were coming, I would have stayed." },
        { es: "Si hubiera sabido el precio, no lo habría comprado.", en: "If I had known the price, I wouldn’t have bought it." },
        { es: "Si lo hubiera planeado, no habría salido tan bien.", en: "If I had planned it, it wouldn’t have turned out so well." },
        { es: "Si hubiera sabido, habría salido antes.", en: "If I had known, I would have left earlier." },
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
        { es: "Una vez que el hombre haya salido, empezamos.", en: "Once the man has left, we’ll start." },
        { es: "Una vez que hayas comido, salimos.", en: "Once you have eaten, we’ll go out." },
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
        { es: "De hecho, me tengo que ir.", en: "In fact, I have to leave." },
        { es: "De hecho, ya lo sabía.", en: "In fact, I already knew." },
      ],
      "note": "De hecho can introduce a longer reported fact, including habría tenido que."
    }
  ],
  70: [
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
      ],
      "note": "¿De veras? is a surprised really? Lesson 65 introduced it. This lesson puts it next to the other really phrases."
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
        { es: "De hecho, me tengo que ir.", en: "In fact, I have to leave." },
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
        { es: "De verdad, gracias.", en: "Really, thank you." },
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
            { es: "En verdad, no estoy seguro.", en: "Actually, I’m not sure." },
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
        { es: "Realmente me gustó.", en: "I really liked it." },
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
  71: [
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
        { es: "Ni bien termine, te llamo.", en: "As soon as I finish, I’ll call you." },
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
        { es: "Sea lo que sea, avísame.", en: "Whatever it is, let me know." },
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
            { es: "Dame la que sea.", en: "Give me whichever one." },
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
        { es: "Sí o sí hay que pagar hoy.", en: "We have to pay today, one way or another." },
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
        { es: "Dímelo de una vez por todas.", en: "Tell me once and for all." },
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
        { es: "Hay que llevar el pasaporte.", en: "You have to bring your passport." },
        { es: "Hay que pagar en el banco.", en: "You have to pay at the bank." },
      ],
      "note": "Hay que is an impersonal you-have-to. It does not name who."
    }
  ],
  72: [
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
        { es: "Es que no tuve tiempo.", en: "The thing is, I didn’t have time." },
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
        { es: "Es más, ya lo terminé.", en: "What’s more, I already finished it." },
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
        { es: "Para entonces ya habremos llegado.", en: "By then we will already have arrived." },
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
        { es: "Ya era tiempo de irnos.", en: "It was already time for us to leave." },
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
        { es: "Hoy me siento mejor que nunca.", en: "Today I feel better than ever." },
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
        { es: "No sea así, por favor.", en: "Don’t be like that, please." },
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
        { es: "Por suerte ya llegamos.", en: "Fortunately we already arrived." },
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
        { es: "Me gusta, sobre todo el pan.", en: "I like it, especially the bread." },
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
        { es: "Qué bueno que hayas venido.", en: "How nice that you came." },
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
        { es: "No se preocupe.", en: "Don’t worry." },
        { es: "No te preocupes.", en: "Don’t worry." },
      ],
      "note": "No te preocupes is tú. No se preocupe is usted."
    }
  ],
  73: [
    {
      "conceptId": "con-carino",
      "word": "Con cariño",
      "meaning": "Nicely. With affection.",
      "examples": [
        {
          "es": "Si lo hubieras hecho con cariño, lo habría hecho.",
          "en": "If you had done it nicely, I would have done it."
        },
        { es: "Lo preparé con cariño.", en: "I prepared it with care." },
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
        { es: "Qué suerte que te encontré.", en: "What luck that I found you." },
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
        { es: "Gracias a Dios no pasó nada.", en: "Thank God nothing happened." },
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
        { es: "Como si no importara.", en: "As if it didn't matter." },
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
        { es: "No quiero ni café ni té.", en: "I want neither coffee nor tea." },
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
        { es: "Da un paso adelante.", en: "Take a step forward." },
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
        { es: "Siéntate a mi lado.", en: "Sit next to me." },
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
        { es: "Ese mercado tiene de todo.", en: "That market has everything." },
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
        { es: "Me tuve que ir temprano.", en: "I had to leave early." },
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
        { es: "En ese caso, mejor esperamos.", en: "In that case, we’d better wait." },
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
        { es: "Hicimos un trato.", en: "We made a deal." },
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
        { es: "El arma nueva está en la caja.", en: "The new weapon is in the box." },
      ],
      "note": "Arma is feminine, but it takes el: el arma nueva."
    }
  ],
  74: [
    {
      "conceptId": "hubiera",
      "word": "Si hubiera",
      "meaning": "If I had.",
      "examples": [
        {
          "es": "Si hubiera sabido, te habría avisado.",
          "en": "If I had known, I would have told you."
        },
        { es: "Si hubiera tenido tiempo, habría ido.", en: "If I had had time, I would have gone." },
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
        { es: "Habría tenido que llamar antes.", en: "I would have had to call earlier." },
        { es: "Me dijo que habría tenido que esperar.", en: "He told me I would have had to wait." },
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
        { es: "En serio, no es broma.", en: "Seriously, it’s not a joke." },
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
        { es: "Ni bien termine, te llamo.", en: "As soon as I finish, I’ll call you." },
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
        { es: "Sea lo que sea, avísame.", en: "Whatever it is, let me know." },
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
        { es: "Es que no tuve tiempo.", en: "The thing is, I didn’t have time." },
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
        { es: "Por suerte no tengo que preocuparme.", en: "Fortunately I don’t have to worry." },
        { es: "Por suerte ya llegamos.", en: "Fortunately we already arrived." },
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
        { es: "Me tuve que ir de la ciudad.", en: "I had to leave the city." },
        { es: "Me tuve que ir temprano.", en: "I had to leave early." },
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
        { es: "De nada, fue un gusto.", en: "You’re welcome, it was a pleasure." },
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
        { es: "Quiero que haya espacio.", en: "I want there to be space." },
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
        { es: "No importa, igual vamos.", en: "It doesn’t matter, we’re going anyway." },
      ]
    }
  ]
}
