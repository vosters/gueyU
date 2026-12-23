import type { OverviewWord } from "./lesson-types"

export const LESSON_OVERVIEWS: Record<number, OverviewWord[]> = {
  1: [
    {
      word: "verse",
      meaning: "How you look.",
      note: "Use verse for appearance in the moment: tired, older in this light, good today. It is not who you resemble.",
      examples: [
        { es: "Te ves cansado.", en: "You look tired." },
        { es: "Me veo mayor con esta luz.", en: "I look older in this light." },
        { es: "Se ve bien hoy.", en: "He/She looks good today." },
      ],
      related: [
        {
          form: "¿Cómo me veo?",
          meaning: "How do I look?",
          examples: [{ es: "¿Cómo me veo?", en: "How do I look?" }],
        },
        {
          form: "se ve que…",
          meaning: "It’s obvious that… / you can tell that…",
          note: "This is not a literal “it sees that.” In casual Mexican Spanish, prefer it over es obvio que.",
          examples: [
            { es: "Se ve que tienes prisa.", en: "It’s obvious you’re in a hurry." },
            { es: "Se ve que estudiaste.", en: "You can tell you studied." },
          ],
        },
        {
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
          form: "parece que…",
          meaning: "It looks like… / it seems that…",
          note: "Use this for a prediction or a general impression, such as weather or what someone is about to do.",
          examples: [
            { es: "Parece que va a llover.", en: "It looks like it’s going to rain." },
          ],
        },
        {
          form: "parece mentira que…",
          meaning: "It seems unreal that… Often with the subjunctive.",
          note: "This is stronger than parece que. It marks disbelief that something is already true.",
          examples: [
            {
              es: "Parece mentira que ya sea marzo.",
              en: "It seems unreal that it’s already March.",
            },
          ],
        },
      ],
    },
    {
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
      word: "quise",
      meaning: "A specific attempt that is over.",
      note: "Quise rentar means you tried, and that try is finished. It is not the same as wanting something over a stretch of time.",
      examples: [
        { es: "Quise rentar este departamento.", en: "I tried to rent this apartment." },
        { es: "Quiso apartarlo ayer.", en: "He/She tried to put a hold on it yesterday." },
      ],
      related: [
        {
          form: "no quise",
          meaning: "I refused / I chose not to.",
          note: "No quise firmar is a decision, not a long reluctance.",
          examples: [
            { es: "No quise firmar el contrato.", en: "I refused to sign the contract." },
          ],
        },
      ],
    },
    {
      word: "quería",
      meaning: "A desire that lasted, or a wish you did not act on in one moment.",
      note: "Quería un lugar con luz describes what you wanted, even if you never got it.",
      examples: [
        { es: "Quería un lugar más grande.", en: "I wanted a bigger place." },
        { es: "Queríamos vivir cerca del metro.", en: "We wanted to live near the metro." },
        { es: "No quería pelear con el administrador.", en: "I didn’t want to argue with the building manager." },
      ],
    },
    {
      word: "mudarse",
      meaning: "To move residence.",
      examples: [
        { es: "Me mudé el mes pasado.", en: "I moved last month." },
        { es: "Se mudaron a Roma Norte.", en: "They moved to Roma Norte." },
      ],
    },
    {
      word: "apartar",
      meaning: "To reserve or put a hold on a place.",
      examples: [
        { es: "Ya lo habían apartado.", en: "Someone had already put a hold on it." },
      ],
    },
  ],
  3: [
    {
      word: "decidir",
      meaning: "To decide. Follow it with a bare infinitive.",
      examples: [
        { es: "Decidí quedarme en México.", en: "I decided to stay in Mexico." },
        { es: "¿Ya decidiste vender?", en: "Did you already decide to sell?" },
      ],
    },
    {
      word: "intentar",
      meaning: "To try. Follow it with a bare infinitive, no a.",
      examples: [
        { es: "Intento mejorar mi español.", en: "I’m trying to improve my Spanish." },
        { es: "Intenté llamar dos veces.", en: "I tried to call twice." },
      ],
    },
    {
      word: "dejar de",
      meaning: "To stop doing something.",
      examples: [
        { es: "Dejé de tomar alcohol.", en: "I stopped drinking alcohol." },
        { es: "Dejamos de gastar en anuncios.", en: "We stopped spending on ads." },
      ],
    },
    {
      word: "pensar en",
      meaning: "To think about doing something.",
      examples: [
        { es: "Estoy pensando en vender mi negocio.", en: "I’m thinking about selling my business." },
        { es: "¿En qué estás pensando?", en: "What are you thinking about?" },
      ],
    },
    {
      word: "acabar de",
      meaning: "To have just done something.",
      examples: [
        { es: "Acabo de terminar de trabajar.", en: "I just finished working." },
        { es: "Acaban de firmar el contrato.", en: "They just signed the contract." },
      ],
    },
    {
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
      word: "object pronouns",
      meaning: "They stand in for the person or thing. Put them before a conjugated verb, or attach them to an infinitive.",
      examples: [
        { es: "La llamo mañana.", en: "I’ll call her tomorrow." },
        { es: "Le escribí anoche.", en: "I wrote to her/him last night." },
        { es: "Quiero invitarla a salir.", en: "I want to ask her out." },
      ],
      related: [
        {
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
      word: "enterarse de",
      meaning: "To find out about something.",
      examples: [
        { es: "Acabo de enterarme de que está soltera.", en: "I just found out that she’s single." },
        { es: "¿Cómo te enteraste?", en: "How did you find out?" },
      ],
    },
    {
      word: "caer bien",
      meaning: "To like someone’s vibe.",
      examples: [{ es: "Me caes muy bien.", en: "I really like you (as a person)." }],
    },
    {
      word: "terminar con",
      meaning: "To break up with someone.",
      examples: [
        { es: "Terminó con su novio.", en: "She broke up with her boyfriend." },
      ],
    },
  ],
  5: [
    {
      word: "ponerse",
      meaning: "A feeling that comes over you.",
      examples: [
        { es: "Me puse nervioso.", en: "I got nervous." },
        { es: "Se puso contenta.", en: "She got happy." },
        { es: "Me pongo nervioso antes de hablar.", en: "I get nervous before speaking." },
      ],
    },
    {
      word: "enojarse",
      meaning: "To get angry. Use con or por to name the trigger.",
      examples: [
        { es: "Me enojé.", en: "I got angry." },
        { es: "Me enojé con el tráfico.", en: "I got angry at the traffic." },
      ],
    },
    {
      word: "esperar que",
      meaning: "To hope that. The next verb is subjunctive.",
      examples: [
        { es: "Espero que todo salga bien.", en: "I hope everything goes well." },
        { es: "Espero que te diviertas.", en: "I hope you have a good time." },
      ],
    },
    {
      word: "me da gusto que",
      meaning: "I’m glad that. The next verb is subjunctive.",
      examples: [
        { es: "Me da gusto que estés aquí.", en: "I’m glad you’re here." },
        { es: "Me alegra que hayas venido.", en: "I’m glad you came." },
      ],
    },
    {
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
      word: "preterite",
      meaning: "One completed event.",
      note: "Use the preterite when the action starts and ends in the story: last night, at eleven, yesterday.",
      examples: [
        { es: "Apenas dormí anoche.", en: "I barely slept last night." },
        { es: "Llegué a las once.", en: "I arrived at eleven." },
        { es: "Ayer terminé tarde.", en: "I finished late yesterday." },
      ],
    },
    {
      word: "imperfect",
      meaning: "Background, a scene, or a habit.",
      note: "The imperfect paints what was already true: a habit, a scene, or knowledge that was already there.",
      examples: [
        { es: "No sabía que venías.", en: "I didn’t know you were coming." },
        { es: "Antes dormía tarde.", en: "I used to go to bed late." },
        { es: "De niño jugaba en la calle.", en: "As a kid I used to play in the street." },
      ],
    },
    {
      word: "supe",
      meaning: "The moment you found out.",
      note: "Supe is the click of finding out. Sabía is knowledge you already had before that moment.",
      examples: [
        { es: "Supe la noticia ayer.", en: "I found out the news yesterday." },
        { es: "Cuando supe, ya era tarde.", en: "When I found out, it was already late." },
      ],
      related: [
        {
          form: "sabía",
          meaning: "Knowledge you already had.",
          examples: [
            { es: "Sabía la dirección, pero no la recordé.", en: "I knew the address, but I didn’t remember it." },
          ],
        },
      ],
    },
  ],
  7: [
    {
      word: "verse",
      meaning: "How you look. Review from lesson 1.",
      examples: [
        { es: "Te ves bien.", en: "You look good." },
        { es: "Se ve que dormiste mal.", en: "It’s obvious you slept badly." },
      ],
    },
    {
      word: "quise / quería",
      meaning: "A finished attempt vs. an ongoing wish.",
      note: "Quise mudarme is the try that already happened. Quería un lugar con luz is what you wanted.",
      examples: [
        { es: "Quise mudarme a la Juárez.", en: "I tried to move to Juárez." },
        { es: "Quería un lugar con luz.", en: "I wanted a place with light." },
      ],
    },
    {
      word: "decidir / vale la pena",
      meaning: "A decision, or something worth doing. Both take an infinitive.",
      examples: [
        { es: "Decidí quedarme.", en: "I decided to stay." },
        { es: "Vale la pena intentarlo.", en: "It’s worth trying." },
      ],
    },
    {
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
      word: "salir",
      meaning: "How something turned out.",
      examples: [
        { es: "El viaje salió mejor de lo que esperaba.", en: "The trip turned out better than I expected." },
        { es: "El hotel salió caro.", en: "The hotel turned out expensive." },
        { es: "Al final todo salió bien.", en: "In the end everything turned out well." },
      ],
    },
    {
      word: "pasarla",
      meaning: "To have a good or bad time.",
      examples: [
        { es: "La pasamos muy bien.", en: "We had a great time." },
        { es: "La pasé increíble en Oaxaca.", en: "I had an amazing time in Oaxaca." },
      ],
    },
    {
      word: "pensé que iba a…",
      meaning: "A past expectation. Use iba a, not vaya a.",
      examples: [
        { es: "Pensé que iba a ser más difícil.", en: "I thought it was going to be harder." },
        { es: "Pensábamos que iba a llover.", en: "We thought it was going to rain." },
      ],
    },
    {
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
      word: "affirmative commands",
      meaning: "Attach the pronoun to the command.",
      examples: [
        { es: "Tráeme otra agua.", en: "Bring me another water." },
        { es: "Dile con calma.", en: "Tell him calmly." },
        { es: "Pídele la cuenta.", en: "Ask him for the check." },
      ],
    },
    {
      word: "negative commands",
      meaning: "Put the pronoun before the verb.",
      examples: [
        { es: "No me traigas postre.", en: "Don’t bring me dessert." },
        { es: "No le hables así.", en: "Don’t talk to him like that." },
      ],
    },
    {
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
      word: "doler",
      meaning: "The body part is the subject. Singular duele, plural duelen.",
      examples: [
        { es: "Me duele la garganta.", en: "My throat hurts." },
        { es: "Me duelen los pies.", en: "My feet hurt." },
        { es: "Le duele la espalda.", en: "His/Her back hurts." },
      ],
    },
    {
      word: "tener fiebre / tos",
      meaning: "To have a fever or a cough.",
      examples: [
        { es: "Tengo un poco de fiebre.", en: "I have a slight fever." },
        { es: "Tengo tos desde ayer.", en: "I’ve had a cough since yesterday." },
      ],
    },
    {
      word: "querer que",
      meaning: "What you want someone else to do. The next verb is subjunctive.",
      examples: [
        { es: "Quiero que el doctor me revise.", en: "I want the doctor to check me." },
        { es: "Quiero que me revises.", en: "I want you to check me." },
      ],
    },
  ],
  11: [
    {
      word: "seguir",
      meaning: "Still doing something. Follow it with a gerund.",
      examples: [
        { es: "Sigo trabajando.", en: "I’m still working." },
        { es: "Siguen hablando del proyecto.", en: "They’re still talking about the project." },
      ],
    },
    {
      word: "tardar en",
      meaning: "To take a while to do something.",
      examples: [
        { es: "Tardo en contestar.", en: "I take a while to answer." },
        { es: "Tardé en mandar el correo.", en: "I took a while to send the email." },
      ],
    },
    {
      word: "acabar de",
      meaning: "To have just done something.",
      examples: [
        { es: "Acabo de mandar el archivo.", en: "I just sent the file." },
        { es: "Acabo de colgar.", en: "I just hung up." },
      ],
    },
  ],
  12: [
    {
      word: "tener que",
      meaning: "A personal must.",
      examples: [
        { es: "Tengo que renovar mi residencia.", en: "I have to renew my residency." },
        { es: "Tienes que llegar temprano.", en: "You have to arrive early." },
      ],
    },
    {
      word: "hay que",
      meaning: "An impersonal you-have-to.",
      examples: [
        { es: "Hay que llevar el pasaporte.", en: "You have to bring your passport." },
        { es: "Hay que pagar en el banco.", en: "You have to pay at the bank." },
      ],
    },
    {
      word: "deber",
      meaning: "Must or should.",
      examples: [
        { es: "Debo sacar la cita en línea.", en: "I must book the appointment online." },
        { es: "Debo llevar copias.", en: "I must bring copies." },
      ],
    },
    {
      word: "necesitar",
      meaning: "A concrete need.",
      examples: [
        { es: "Necesito un comprobante de domicilio.", en: "I need a proof of address." },
      ],
    },
  ],
  13: [
    {
      word: "aunque",
      meaning: "Even if, or even though.",
      note: "The mood tells the listener whether the situation is hypothetical or already true.",
      examples: [
        { es: "Aunque esté cansado, voy.", en: "Even if I’m tired, I’m going." },
        { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
      ],
      related: [
        {
          form: "aunque + subjunctive",
          meaning: "Even if. The situation is hypothetical or set aside.",
          note: "Aunque esté cansado treats tiredness as a possibility you are willing to ignore.",
          examples: [
            { es: "Aunque fracase, no voy a rendirme.", en: "Even if I fail, I’m not going to give up." },
          ],
        },
        {
          form: "aunque + indicative",
          meaning: "Even though. The situation is a fact.",
          note: "Aunque estoy cansado says you are tired right now, and you are still going.",
          examples: [
            { es: "Aunque estoy cansado, voy.", en: "Even though I’m tired, I’m going." },
          ],
        },
      ],
    },
    {
      word: "por si",
      meaning: "In case. The next verb is indicative.",
      note: "Por si lo piden is a backup plan for something that might happen.",
      examples: [
        { es: "Traigo el contrato por si lo piden.", en: "I’m bringing the contract in case they ask for it." },
        { es: "Voy por si acaso.", en: "I’m going just in case." },
      ],
    },
    {
      word: "para que",
      meaning: "So that. The next verb is subjunctive.",
      note: "Para que names the purpose of the first action, and the next verb stays in the subjunctive.",
      examples: [
        { es: "Lo explico para que todos lo entiendan.", en: "I’ll explain it so that everyone understands it." },
        { es: "Hablo claro para que me entiendas.", en: "I speak clearly so that you understand me." },
      ],
    },
  ],
  14: [
    {
      word: "aunque",
      meaning: "Even if. Review connector.",
      examples: [{ es: "Aunque esté cansado, voy.", en: "Even if I’m tired, I’m going." }],
    },
    {
      word: "tener que",
      meaning: "A personal obligation.",
      examples: [{ es: "Tengo que pasar al doctor.", en: "I have to stop by the doctor." }],
    },
    {
      word: "doler",
      meaning: "The body part is the subject.",
      examples: [{ es: "Me duele la garganta.", en: "My throat hurts." }],
    },
    {
      word: "pasarla",
      meaning: "To have a good time.",
      examples: [{ es: "La pasamos bien.", en: "We had a good time." }],
    },
  ],
  15: [
    {
      word: "por si",
      meaning: "In case. The next verb is indicative.",
      note: "You already pack the sweater because the weather might turn.",
      examples: [
        { es: "Traigo un suéter por si refresca.", en: "I’m bringing a sweater in case it cools off." },
        { es: "Traigo efectivo por si no aceptan tarjetas.", en: "I’m bringing cash in case they don’t accept cards." },
      ],
    },
    {
      word: "en caso de que",
      meaning: "In case / if. The next verb is subjunctive.",
      note: "This is the more formal cousin of por si. The next verb stays in the subjunctive.",
      examples: [
        { es: "En caso de que cierren, nos metemos al bar.", en: "If they close, we’ll go into the bar." },
        { es: "En caso de que llegues tarde, te guardo un lugar.", en: "In case you arrive late, I’ll save you a seat." },
      ],
    },
    {
      word: "quedar",
      meaning: "To arrange to meet.",
      examples: [{ es: "Quedamos a las ocho.", en: "We’re meeting at eight." }],
    },
  ],
  16: [
    {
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
          form: "se me olvidó / olvidaron",
          meaning: "Match the verb to the thing: singular olvidó, plural olvidaron.",
          examples: [
            { es: "Se me olvidó tu nombre.", en: "I forgot your name." },
            { es: "Se me olvidaron las llaves.", en: "I forgot my keys." },
          ],
        },
        {
          form: "se me hizo tarde",
          meaning: "I ended up running late.",
          examples: [{ es: "Se me hizo tarde.", en: "I ended up running late." }],
        },
        {
          form: "no se me ocurrió",
          meaning: "It didn’t occur to me.",
          examples: [{ es: "No se me ocurrió revisar.", en: "It didn’t occur to me to check." }],
        },
      ],
    },
  ],
  17: [
    {
      word: "ponerse",
      meaning: "A feeling or a short physical change.",
      note: "Ponerse is the change that comes over you in the moment, like getting nervous in a meeting.",
      examples: [{ es: "Me puse nervioso.", en: "I got nervous." }],
    },
    {
      word: "volverse",
      meaning: "A change in character. The participle is vuelto.",
      note: "Volverse is a slower change in how someone is, not a one-meeting mood.",
      examples: [
        { es: "Con el tiempo, me he vuelto más paciente.", en: "Over time, I’ve become more patient." },
        { es: "Mi empresa se está volviendo más rentable.", en: "My company is becoming more profitable." },
      ],
    },
    {
      word: "hacerse",
      meaning: "A change in status or identity.",
      note: "Hacerse is becoming something you were not: rich, famous, viral.",
      examples: [
        { es: "Se hizo rico.", en: "He became rich." },
        { es: "Su video se hizo viral.", en: "Her video went viral." },
      ],
    },
    {
      word: "convertirse en",
      meaning: "A transformation into something else.",
      note: "Convertirse en is the thing turning into a different thing, like a hobby becoming a business.",
      examples: [
        { es: "Mi hobby se convirtió en un negocio.", en: "My hobby became a business." },
      ],
    },
  ],
  18: [
    {
      word: "creo que",
      meaning: "I think that. Certainty takes the indicative.",
      note: "If you are presenting the idea as your belief, keep the next verb in the indicative.",
      examples: [
        { es: "Creo que va a funcionar.", en: "I think it’s going to work." },
        { es: "Es verdad que está cara.", en: "It’s true that it’s expensive." },
      ],
    },
    {
      word: "no creo que",
      meaning: "I don’t think that. Doubt takes the subjunctive.",
      note: "Negating the belief flips the next verb into the subjunctive.",
      examples: [
        { es: "No creo que alcance el tiempo.", en: "I don’t think there’ll be enough time." },
      ],
    },
    {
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
      word: "imperfect",
      meaning: "How things used to be.",
      examples: [
        { es: "De niño vivíamos en un departamento chico.", en: "As a kid we lived in a small apartment." },
        { es: "Mi mamá cocinaba mientras yo hacía la tarea.", en: "My mom would cook while I did homework." },
      ],
    },
    {
      word: "preterite",
      meaning: "The night or day something happened.",
      examples: [
        { es: "Un día se fue la luz.", en: "One day the power went out." },
        { es: "Esa noche no dormí.", en: "That night I didn’t sleep." },
      ],
    },
    {
      word: "terminar + gerund",
      meaning: "How that stretch of time ended up.",
      examples: [
        { es: "Terminamos platicando a oscuras.", en: "We ended up talking in the dark." },
      ],
    },
  ],
  20: [
    {
      word: "he + participle",
      meaning: "Experience or a state up to now.",
      examples: [
        { es: "He vivido aquí tres meses.", en: "I’ve lived here for three months." },
        { es: "¿Has visto la lista?", en: "Have you seen the list?" },
        { es: "Todavía no he comido.", en: "I still haven’t eaten." },
      ],
    },
    {
      word: "había + participle",
      meaning: "The earlier past, before another past moment.",
      examples: [
        { es: "Nunca había organizado un evento tan grande.", en: "I had never organized such a big event." },
        { es: "Cuando llegué, ya había empezado.", en: "When I arrived, it had already started." },
      ],
    },
  ],
  21: [
    {
      word: "voy a / future",
      meaning: "A plan.",
      examples: [
        { es: "El año que viene voy a abrir otra fecha.", en: "Next year I’m going to open another date." },
      ],
    },
    {
      word: "conditional",
      meaning: "What would happen. Hypothetical.",
      examples: [
        { es: "Me gustaría vivir aquí otros cinco años.", en: "I’d like to live here another five years." },
        { es: "¿Vendrías de socio?", en: "Would you come in as a partner?" },
        { es: "Sería un buen año.", en: "It would be a good year." },
      ],
      related: [
        {
          form: "si + imperfect subjunctive",
          meaning: "If something were true, then the conditional.",
          examples: [
            { es: "Si tuviera más dinero, me retiraría.", en: "If I had more money, I would retire." },
          ],
        },
      ],
    },
  ],
  22: [
    {
      word: "alguien que",
      meaning: "When the person is not someone you already know, the clause takes the subjunctive.",
      examples: [
        { es: "Quiero a alguien que me entienda.", en: "I want someone who understands me." },
        { es: "Busco a alguien que me haga feliz.", en: "I’m looking for someone who makes me happy." },
        { es: "No busco a alguien que lo tenga todo.", en: "I’m not looking for someone who has it all." },
      ],
      related: [
        {
          form: "con quien pueda",
          meaning: "With whom I can. Also subjunctive.",
          examples: [
            {
              es: "Quiero a alguien con quien pueda compartir mi vida.",
              en: "I want someone with whom I can share my life.",
            },
          ],
        },
      ],
    },
  ],
  23: [
    {
      word: "conditional",
      meaning: "Softens a real request.",
      examples: [
        { es: "¿Podríamos mover la fecha?", en: "Could we move the date?" },
        { es: "Nos ayudaría mucho.", en: "It would help us a lot." },
        { es: "¿Les parecería bien el jueves?", en: "Would Thursday work for you?" },
      ],
      related: [
        {
          form: "quisiera",
          meaning: "I’d like. Polite.",
          examples: [
            { es: "Quisiera confirmarlo por escrito.", en: "I’d like to confirm it in writing." },
          ],
        },
      ],
    },
  ],
  24: [
    {
      word: "ustedes commands",
      meaning: "Attach pronouns to affirmative commands. Put them first on negative commands.",
      examples: [
        { es: "Díganle al técnico que lo revise.", en: "Tell the technician to check it." },
        { es: "No me digan que no hay otro.", en: "Don’t tell me there isn’t another one." },
      ],
    },
    {
      word: "querer que",
      meaning: "What you want someone else to do. The next verb is subjunctive.",
      examples: [{ es: "Quiero que lo cambien.", en: "I want them to change it." }],
    },
  ],
  25: [
    {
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
      word: "cañón",
      meaning: "Rough or intense. Informal.",
      note: "Use this with friends. With a client, say complicado or pesado instead.",
      examples: [{ es: "Está cañón el tráfico.", en: "Traffic is rough." }],
    },
    {
      word: "no manches",
      meaning: "No way / you’re kidding. Informal.",
      note: "This is a casual reaction. Keep it with friends, not in a client email.",
      examples: [{ es: "No manches.", en: "No way. / You’re kidding." }],
    },
    {
      word: "ándale",
      meaning: "Come on / that’s right.",
      examples: [{ es: "Ándale.", en: "Come on. / That’s right." }],
    },
    {
      word: "sale",
      meaning: "Ok / deal.",
      note: "Sale closes a plan among friends. With a client, está bien or de acuerdo is safer.",
      examples: [{ es: "Sale.", en: "Ok. / Deal." }],
    },
    {
      word: "échale ganas",
      meaning: "Give it your best.",
      examples: [{ es: "Échale ganas.", en: "Give it your best." }],
    },
  ],
  27: [
    {
      word: "primero",
      meaning: "At first. Opens the story.",
      examples: [
        { es: "Primero pensé que nadie iba a llegar.", en: "At first I thought nobody was going to arrive." },
      ],
    },
    {
      word: "luego",
      meaning: "Then. The next event.",
      examples: [{ es: "Luego se llenó la sala.", en: "Then the room filled up." }],
    },
    {
      word: "al final",
      meaning: "In the end.",
      examples: [{ es: "Al final tocaron otra rola.", en: "In the end they played another song." }],
    },
    {
      word: "o sea",
      meaning: "I mean. Restates the point.",
      examples: [{ es: "O sea, salió mucho mejor.", en: "I mean, it turned out much better." }],
    },
  ],
  28: [
    {
      word: "he vivido",
      meaning: "Experience up to now.",
      examples: [{ es: "He vivido aquí tres meses.", en: "I’ve lived here for three months." }],
    },
    {
      word: "convertirse en",
      meaning: "To turn into something else.",
      examples: [{ es: "Se convirtió en un negocio.", en: "It became a business." }],
    },
    {
      word: "accidental se",
      meaning: "The thing is the subject.",
      examples: [{ es: "Se me cayó el celular.", en: "I dropped my phone." }],
    },
    {
      word: "conditional",
      meaning: "What would happen.",
      examples: [
        { es: "Si tuviera más calma, me retiraría.", en: "If I had more calm, I would retire." },
      ],
    },
  ],
  29: [
    {
      word: "si + imperfect subjunctive",
      meaning: "If something were true. Then use the conditional.",
      note: "Si tuviera otra semana is a situation that is not true right now. The result uses the conditional: movería.",
      examples: [
        { es: "Si tuviera otra semana, movería la fecha.", en: "If I had another week, I’d move the date." },
        { es: "Si el salón estuviera libre, lo apartaría.", en: "If the hall were free, I’d book it." },
      ],
    },
    {
      word: "ojalá",
      meaning: "I wish. With the imperfect subjunctive, the wish is not real now.",
      examples: [
        { es: "Ojalá pudiera decidirlo hoy.", en: "I wish I could decide it today." },
      ],
    },
    {
      word: "no es que",
      meaning: "It’s not that. The next verb is subjunctive.",
      examples: [{ es: "No es que quiera cancelar.", en: "It’s not that I want to cancel." }],
    },
  ],
  30: [
    {
      word: "si hubiera + participle",
      meaning: "If I had done something. Then habría + participle.",
      examples: [
        { es: "Si hubiera sabido que venías, me habría quedado.", en: "If I had known you were coming, I would have stayed." },
        { es: "Si hubiera sabido el precio, no lo habría comprado.", en: "If I had known the price, I wouldn’t have bought it." },
      ],
      related: [
        {
          form: "pronoun + habría",
          meaning: "The pronoun goes before habría.",
          examples: [
            { es: "No lo habría comprado.", en: "I wouldn’t have bought it." },
          ],
        },
      ],
    },
  ],
  31: [
    {
      word: "por un lado",
      meaning: "On one hand.",
      examples: [{ es: "Por un lado, nos daría aire.", en: "On one hand, it would give us room." }],
    },
    {
      word: "por otro",
      meaning: "On the other.",
      examples: [{ es: "Por otro, perderíamos el control.", en: "On the other, we’d lose control." }],
    },
    {
      word: "dicho esto",
      meaning: "That said.",
      examples: [{ es: "Dicho esto, el margen mejoró.", en: "That said, the margin improved." }],
    },
    {
      word: "aun así",
      meaning: "Even so.",
      examples: [{ es: "Aun así, no firmaría.", en: "Even so, I wouldn’t sign." }],
    },
  ],
  32: [
    {
      word: "no es que",
      meaning: "It’s not that. Denies an explanation without attacking the person.",
      examples: [{ es: "No es que sea frío.", en: "It’s not that he’s cold." }],
    },
    {
      word: "tender a",
      meaning: "To tend to.",
      examples: [{ es: "Tiende a dudar.", en: "He tends to hesitate." }],
    },
    {
      word: "cerrarse",
      meaning: "To shut down.",
      examples: [{ es: "Se cierra cuando hay presión.", en: "He shuts down when there’s pressure." }],
    },
    {
      word: "arrepentirse",
      meaning: "To regret.",
      examples: [
        { es: "Me acelero y después me arrepiento.", en: "I speed up and then I regret it." },
      ],
    },
  ],
  33: [
    {
      word: "dijo que",
      meaning: "Reported speech. The tense usually steps back.",
      examples: [
        { es: "Me dijo que ya lo había mandado.", en: "He told me he had already sent it." },
        { es: "Le dije que lo haría esa tarde.", en: "I told him I would do it that afternoon." },
      ],
    },
    {
      word: "pregunté si",
      meaning: "A reported yes/no question.",
      examples: [
        { es: "Le pregunté si podía esperar.", en: "I asked him if he could wait." },
      ],
    },
    {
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
      word: "tiene razón en",
      meaning: "He’s right about. Grant a point.",
      examples: [{ es: "Tiene razón en el costo.", en: "He’s right about the cost." }],
    },
    {
      word: "donde no coincido",
      meaning: "Where I don’t agree. Locate the disagreement.",
      examples: [
        { es: "Donde no coincido es en la solución.", en: "Where I don’t agree is on the solution." },
      ],
    },
    {
      word: "aun así",
      meaning: "Even so. Keep your position after the concession.",
      examples: [{ es: "Aun así, no me convence.", en: "Even so, it doesn’t convince me." }],
    },
  ],
  35: [
    {
      word: "qué relax",
      meaning: "Said against an obvious mess, this is sarcasm.",
      examples: [{ es: "Sí, claro, qué relax.", en: "Yes, of course, so relaxing." }],
    },
    {
      word: "no, en serio",
      meaning: "No, seriously. The repair after the joke.",
      examples: [{ es: "No, en serio.", en: "No, seriously." }],
    },
    {
      word: "era broma",
      meaning: "It was a joke.",
      examples: [{ es: "Era broma.", en: "It was a joke." }],
    },
  ],
  36: [
    {
      word: "cañón / sale",
      meaning: "Friend register.",
      note: "These words sound natural with a friend. They sound too casual in a client thread.",
      examples: [{ es: "Está cañón, pero sale.", en: "It’s rough, but ok." }],
    },
    {
      word: "complicado / prefiero",
      meaning: "Client register.",
      note: "Same idea as cañón and sale, said in a calmer professional voice.",
      examples: [
        { es: "El traslado está complicado.", en: "The transfer is complicated." },
        { es: "Prefiero confirmar la hora.", en: "I’d rather confirm the time." },
      ],
    },
    {
      word: "quedo al pendiente",
      meaning: "I’ll keep an eye on it. Professional.",
      examples: [{ es: "Quedo al pendiente.", en: "I’ll keep an eye on it." }],
    },
  ],
  37: [
    {
      word: "se tardó",
      meaning: "Took a long time.",
      examples: [{ es: "El camión se tardó.", en: "The bus took forever." }],
    },
    {
      word: "ya se habían ido",
      meaning: "They had already left.",
      examples: [{ es: "Ya se habían ido.", en: "They had already left." }],
    },
    {
      word: "marcar",
      meaning: "To call someone, in casual Mexican Spanish.",
      examples: [
        { es: "Les marqué y no contestaron.", en: "I called them and they didn’t answer." },
      ],
    },
  ],
  38: [
    {
      word: "había dicho",
      meaning: "What was already said before the night.",
      examples: [
        { es: "Había dicho que no iba a hablar.", en: "I had said I wasn’t going to speak." },
      ],
    },
    {
      word: "conté",
      meaning: "The event of that night.",
      examples: [{ es: "A la mitad conté la historia.", en: "Halfway through I told the story." }],
    },
    {
      word: "ya se reían",
      meaning: "The scene while he spoke.",
      examples: [
        { es: "Para entonces ya se reían.", en: "By then they were already laughing." },
      ],
    },
    {
      word: "si lo hubiera planeado",
      meaning: "Unreal past. Then habría.",
      examples: [
        {
          es: "Si lo hubiera planeado, no habría salido tan bien.",
          en: "If I had planned it, it wouldn’t have turned out so well.",
        },
      ],
    },
  ],
  39: [
    {
      word: "oye, ¿le movemos?",
      meaning: "Informal. Fits in a text.",
      examples: [
        { es: "Oye, ¿le movemos la junta?", en: "Hey, can we move the meeting?" },
      ],
    },
    {
      word: "¿podríamos recorrer…?",
      meaning: "Professional. Fits in an email.",
      examples: [
        {
          es: "¿Podríamos recorrer la reunión al jueves?",
          en: "Could we push the meeting to Thursday?",
        },
      ],
    },
    {
      word: "quedo al pendiente",
      meaning: "I’ll keep an eye on it.",
      examples: [{ es: "Quedo al pendiente.", en: "I’ll keep an eye on it." }],
    },
  ],
  40: [
    {
      word: "concedo que",
      meaning: "I grant that. Opens the other side.",
      examples: [{ es: "Concedo que el costo importa.", en: "I grant that cost matters." }],
    },
    {
      word: "ahora bien",
      meaning: "Now. Turns the argument.",
      examples: [
        { es: "Ahora bien, no es el único criterio.", en: "Now, it is not the only criterion." },
      ],
    },
    {
      word: "en cambio",
      meaning: "By contrast.",
      examples: [
        { es: "En cambio, el control sí cambia el negocio.", en: "By contrast, control does change the business." },
      ],
    },
    {
      word: "por lo tanto",
      meaning: "Therefore. Lands the conclusion.",
      examples: [
        { es: "Por lo tanto, no vendería la mayoría.", en: "Therefore I would not sell the majority." },
      ],
    },
  ],
  41: [
    {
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
      word: "si hubiera sabido",
      meaning: "If I had known. Then habría.",
      examples: [
        { es: "Si hubiera sabido, habría salido antes.", en: "If I had known, I would have left earlier." },
      ],
    },
    {
      word: "aun así",
      meaning: "Even so.",
      examples: [{ es: "Aun así, salió bien.", en: "Even so, it went well." }],
    },
    {
      word: "register",
      meaning: "Same day, two ways of saying it.",
      examples: [
        { es: "Le dije que podíamos recorrerla.", en: "I told him we could push it." },
        { es: "Les dije que estaba cañón.", en: "I told them it was rough." },
      ],
    },
  ],
}
