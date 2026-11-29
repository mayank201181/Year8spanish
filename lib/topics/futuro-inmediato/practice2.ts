import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ---------------------------- PRACTICE PAPER 3 -----------------------------
  {
    id: "futuro-inmediato-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "futuro-inmediato-p3-q01",
        question: "Write the *tú* form of *ir* (to go) in the present tense.",
        answer: { type: "text", accept: ["vas", "tú vas"] },
        solution: ["*Ir*: *voy, **vas**, va, vamos, vais, van*.", "Like almost every *tú* form, it ends in *-s*."],
        traps: [
          { spec: { type: "text", accept: ["va", "tú va"] }, feedback: "*Va* is *él/ella*. *Tú* forms end in *-s*." },
          { spec: { type: "text", accept: ["vais", "tú vais"] }, feedback: "*Vais* is *vosotros* (you plural). For one friend, *tú* → *vas*." },
        ],
        difficulty: "warmup",
        guideRef: "ir-present",
        hints: ["Most *tú* forms end in the same letter. Which one?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q02",
        question: "Fill the gap with *a*, *al* or *a la*: *¿Vas ___ cine esta noche?*",
        answer: { type: "text", accept: ["al"] },
        solution: ["*Cine* is masculine: *el cine*.", "*a + el* → **al**: *¿Vas al cine esta noche?*"],
        traps: [
          { spec: { type: "text", accept: ["a el"] }, feedback: "Right idea, but *a + el* must always join up: *al*." },
          { spec: { type: "text", accept: ["a la"] }, feedback: "*Cine* is masculine (*el cine*), even though it ends in *-e*." },
        ],
        difficulty: "warmup",
        guideRef: "ir-present",
        hints: ["Is it *el cine* or *la cine*? Then: what does *a + el* become?"],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q03",
        question: "Translate into English: *mañana por la mañana*",
        answer: { type: "text", accept: ["tomorrow morning", "tomorrow in the morning", "in the morning tomorrow"] },
        solution: [
          "*Mañana* on its own = tomorrow.",
          "*La mañana* (with the article) = the morning; *por la mañana* = in the morning.",
          "→ **tomorrow morning**.",
        ],
        traps: [
          { spec: { type: "text", accept: ["this morning"] }, feedback: "'This morning' is *esta mañana*. The first *mañana* here means 'tomorrow'." },
          { spec: { type: "text", accept: ["every morning", "in the mornings"] }, feedback: "'Every morning' would be *todas las mañanas*. Here the first *mañana* = tomorrow." },
        ],
        difficulty: "warmup",
        guideRef: "future-time-phrases",
        hints: ["*Mañana* has two meanings. Which one has an article (*la*)?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "futuro-inmediato-p3-q04",
        question: "Which sentence means 'They are going to sing'?",
        options: ["Van cantar.", "Va a cantar.", "Van a cantan.", "Van a cantar."],
        answerIndex: 3,
        explanation:
          "'They are going' → *van*, + *a* + the infinitive *cantar*: **Van a cantar.** *Van cantar* is missing *a*; *va* is singular; *cantan* is conjugated, but after *a* you need the infinitive.",
        difficulty: "warmup",
        guideRef: "forming-the-near-future",
        hints: ["Check all three parts: the *ellos* form of *ir*, *a*, and an infinitive."],
        strategy: "Eliminate options",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q05",
        question: "Write in Spanish: 'What are you going to do this weekend?' (*tú*)",
        answer: {
          type: "text",
          accept: [
            "qué vas a hacer este fin de semana",
            "qué vas a hacer tú este fin de semana",
            "tú qué vas a hacer este fin de semana",
            "este fin de semana qué vas a hacer",
            "este fin de semana qué vas a hacer tú",
          ],
        },
        solution: [
          "'What' = *¿Qué…?* (accent: it's a question word).",
          "'are you going to do' = *vas a hacer*.",
          "'this weekend' = *este fin de semana* (*fin* is masculine → *este*).",
          "→ **¿Qué vas a hacer este fin de semana?**",
        ],
        traps: [
          { spec: { type: "text", accept: ["qué vas hacer este fin de semana"] }, feedback: "*Vas a hacer* — the *a* is easy to miss because it blends into *hacer* when spoken." },
          { spec: { type: "text", accept: ["qué vas a haces este fin de semana", "qué vas a hago este fin de semana"] }, feedback: "After *vas a*, keep the infinitive: *hacer*." },
          { spec: { type: "text", accept: ["qué vas a hacer esta fin de semana"] }, feedback: "*Fin* is masculine: *este fin de semana*." },
        ],
        difficulty: "core",
        guideRef: "forming-the-near-future",
        hints: [
          "Start with the question word for 'what' — with its accent.",
          "Then *tú* form of *ir* + *a* + 'to do'.",
          "'Weekend' = *fin de semana*. Is *fin* masculine or feminine?",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q06",
        question: "Write in Spanish: 'I'm not going to brush my teeth.' (Use *lavarse los dientes*.)",
        answer: {
          type: "text",
          accept: [
            "yo no voy a lavarme los dientes",
            "yo no me voy a lavar los dientes",
            "yo no voy a cepillarme los dientes",
            "yo no me voy a cepillar los dientes",
            "no voy a lavarme los dientes",
            "no me voy a lavar los dientes",
            "no voy a cepillarme los dientes",
            "no me voy a cepillar los dientes",
          ],
        },
        solution: [
          "*Lavarse* is reflexive: for *yo* the pronoun is *me*.",
          "Negative: *no* goes first.",
          "With reflexive verbs Spanish uses *los* for body parts (not *mis*).",
          "→ **No voy a lavarme los dientes.** / **No me voy a lavar los dientes.**",
        ],
        traps: [
          { spec: { type: "text", accept: [
            "yo no voy a lavar los dientes",
            "no voy a lavar los dientes",
          ] }, feedback: "Add the reflexive pronoun: it's your own teeth → *lavar**me***." },
          { spec: { type: "text", accept: [
            "yo no voy a lavarme mis dientes",
            "yo no me voy a lavar mis dientes",
            "no voy a lavarme mis dientes",
            "no me voy a lavar mis dientes",
          ] }, feedback: "The pronoun *me* already shows they're your teeth, so Spanish says *los dientes*, not *mis dientes*." },
          { spec: { type: "text", accept: [
            "yo me no voy a lavar los dientes",
            "me no voy a lavar los dientes",
          ] }, feedback: "*No* comes first, before the pronoun: *no me voy a lavar*." },
        ],
        commonError: "Writing *mis dientes* — with a reflexive verb, Spanish uses *los* for body parts.",
        difficulty: "core",
        guideRef: "forming-the-near-future",
        hints: [
          "Build the positive first: 'I'm going to brush my teeth' with *lavarse*.",
          "Where does *no* go? Before everything else in the verb group.",
          "Body parts with reflexive verbs: *me lavo **los** dientes*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q07",
        question: "Translate into Spanish: 'The day after tomorrow I'm going to visit my grandparents.'",
        answer: {
          type: "text",
          accept: [
            "pasado mañana yo voy a visitar a mis abuelos",
            "pasado mañana yo voy a ver a mis abuelos",
            "pasado mañana voy a visitar a mis abuelos",
            "pasado mañana voy a ver a mis abuelos",
            "yo voy a visitar a mis abuelos pasado mañana",
            "yo voy a ver a mis abuelos pasado mañana",
            "voy a visitar a mis abuelos pasado mañana",
            "voy a ver a mis abuelos pasado mañana",
          ],
        },
        solution: [
          "'The day after tomorrow' = *pasado mañana*.",
          "'I'm going to visit' = *voy a visitar*.",
          "When the thing you visit is a **person**, Spanish adds *a* (the 'personal *a*'): *visitar a mis abuelos*.",
          "→ **Pasado mañana voy a visitar a mis abuelos.**",
        ],
        traps: [
          {
            spec: { type: "text", accept: [
            "pasado mañana yo voy a visitar mis abuelos",
            "pasado mañana voy a visitar mis abuelos",
            "yo voy a visitar mis abuelos pasado mañana",
            "voy a visitar mis abuelos pasado mañana",
          ] },
            feedback: "Nearly! When you visit people, Spanish adds a 'personal *a*': *visitar **a** mis abuelos*.",
          },
          {
            spec: { type: "text", accept: [
            "mañana yo voy a visitar a mis abuelos",
            "mañana voy a visitar a mis abuelos",
            "yo voy a visitar a mis abuelos mañana",
            "voy a visitar a mis abuelos mañana",
          ] },
            feedback: "*Mañana* = tomorrow. 'The day after tomorrow' is *pasado mañana*.",
          },
        ],
        difficulty: "core",
        guideRef: "future-time-phrases",
        hints: [
          "Start with the time phrase — it's *mañana* plus one more word.",
          "Then *voy a* + 'to visit'.",
          "You're visiting people — do you need an extra little word before *mis abuelos*?",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q08",
        question: "Change into the near future, keeping the same person: *Hacemos los deberes en la biblioteca.*",
        answer: { type: "text", accept: [
            "nosotros vamos a hacer los deberes en la biblioteca",
            "nosotras vamos a hacer los deberes en la biblioteca",
            "vamos a hacer los deberes en la biblioteca",
          ] },
        solution: [
          "*Hacemos* = we do → *nosotros* → *vamos*.",
          "Infinitive of *hacemos* = *hacer*.",
          "→ **Vamos a hacer los deberes en la biblioteca.**",
        ],
        traps: [
          { spec: { type: "text", accept: [
            "nosotros vamos a hacemos los deberes en la biblioteca",
            "vamos a hacemos los deberes en la biblioteca",
          ] }, feedback: "Only *ir* changes for the person. *Hacemos* goes back to *hacer*." },
          { spec: { type: "text", accept: [
            "nosotros vamos hacer los deberes en la biblioteca",
            "vamos hacer los deberes en la biblioteca",
          ] }, feedback: "*Vamos **a** hacer* — the *a* blends into *hacer* when you speak, but it must be written." },
        ],
        difficulty: "core",
        guideRef: "present-vs-future",
        hints: ["The *-emos* ending tells you the person.", "Which form of *ir* matches, and what's the infinitive of *hacemos*?"],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q09",
        question: "Change into the **present tense** (keep the same person): *Voy a tocar la guitarra.*",
        answer: { type: "text", accept: ["toco la guitarra", "yo toco la guitarra"] },
        solution: [
          "Going the other way: drop *voy a* and conjugate the infinitive.",
          "*Voy* tells you the person is *yo*.",
          "*tocar* → stem *toc-* + *-o* → **toco la guitarra**.",
        ],
        traps: [
          { spec: { type: "text", accept: ["tocar la guitarra", "yo tocar la guitarra"] }, feedback: "*Tocar* is the infinitive. Conjugate it for *yo*." },
          { spec: { type: "text", accept: ["toca la guitarra", "él toca la guitarra"] }, feedback: "*Toca* is *él/ella*. *Voy* showed you the person is *yo* → *toco*." },
          { spec: { type: "text", accept: ["voy la guitarra", "voy a la guitarra"] }, feedback: "*Voy* means 'I go'. Remove *voy a* and conjugate *tocar* instead." },
        ],
        difficulty: "core",
        guideRef: "present-vs-future",
        hints: [
          "Which word tells you who the subject is?",
          "Remove *voy a* and put the infinitive into the *yo* form.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q10",
        question: "Translate into English: *Creo que va a ser genial.*",
        answer: {
          type: "text",
          accept: [
            "I think that it's going to be great",
            "I think that it's going to be brilliant",
            "I think that it's going to be fantastic",
            "I think that it's going to be amazing",
            "I think that it's going to be awesome",
            "I think that it's going to be cool",
            "I think that it is going to be great",
            "I think that it is going to be brilliant",
            "I think that it is going to be fantastic",
            "I think that it is going to be amazing",
            "I think that it is going to be awesome",
            "I think that it is going to be cool",
            "I think it's going to be great",
            "I think it's going to be brilliant",
            "I think it's going to be fantastic",
            "I think it's going to be amazing",
            "I think it's going to be awesome",
            "I think it's going to be cool",
            "I think it is going to be great",
            "I think it is going to be brilliant",
            "I think it is going to be fantastic",
            "I think it is going to be amazing",
            "I think it is going to be awesome",
            "I think it is going to be cool",
            "I think that it'll be great",
            "I think that it'll be brilliant",
            "I think that it'll be fantastic",
            "I think that it'll be amazing",
            "I think that it'll be awesome",
            "I think that it'll be cool",
            "I think that it will be great",
            "I think that it will be brilliant",
            "I think that it will be fantastic",
            "I think that it will be amazing",
            "I think that it will be awesome",
            "I think that it will be cool",
            "I think it'll be great",
            "I think it'll be brilliant",
            "I think it'll be fantastic",
            "I think it'll be amazing",
            "I think it'll be awesome",
            "I think it'll be cool",
            "I think it will be great",
            "I think it will be brilliant",
            "I think it will be fantastic",
            "I think it will be amazing",
            "I think it will be awesome",
            "I think it will be cool",
            "I believe it's going to be great",
            "I believe it is going to be great",
            "I believe that it's going to be great",
            "I believe that it is going to be great",
            "I believe it will be great",
          ],
        },
        solution: [
          "*Creo que* = I think (that).",
          "*va a ser* = it's going to be.",
          "*genial* = great / brilliant (a false friend — it doesn't mean 'genial' in English).",
          "→ **I think it's going to be great.**",
        ],
        traps: [
          { spec: { type: "text", accept: [
            "I think it's going to be genial",
            "I think it is going to be genial",
          ] }, feedback: "False friend! Spanish *genial* = great / brilliant. English 'genial' means friendly." },
          { spec: { type: "text", accept: [
            "I think it was great",
            "I think it was brilliant",
            "I believe it was great",
          ] }, feedback: "*Va a ser* is the future — 'it's going to be'. 'It was' would be *fue*." },
        ],
        difficulty: "core",
        guideRef: "plans-and-predictions",
        hints: ["*Creo* comes from *creer* (to think / believe).", "Watch out: *genial* is a false friend."],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q11",
        question: "Turn down an invitation in Spanish: 'Sorry, I can't. I'm going to study.'",
        answer: {
          type: "text",
          accept: [
            "lo siento pero no puedo yo voy a estudiar",
            "lo siento pero no puedo voy a estudiar",
            "lo siento no puedo yo voy a estudiar",
            "lo siento no puedo voy a estudiar",
            "perdona pero no puedo yo voy a estudiar",
            "perdona pero no puedo voy a estudiar",
            "perdona no puedo yo voy a estudiar",
            "perdona no puedo voy a estudiar",
            "perdón pero no puedo yo voy a estudiar",
            "perdón pero no puedo voy a estudiar",
            "perdón no puedo yo voy a estudiar",
            "perdón no puedo voy a estudiar",
            "lo siento no puedo porque voy a estudiar",
            "lo siento pero no puedo porque voy a estudiar",
          ],
        },
        solution: [
          "'Sorry' = *lo siento* (or *perdona*).",
          "'I can't' = *no puedo* (from *poder*).",
          "'I'm going to study' = *voy a estudiar*.",
          "→ **Lo siento, no puedo. Voy a estudiar.**",
        ],
        traps: [
          { spec: { type: "text", accept: [
            "lo siento no puedo yo voy estudiar",
            "lo siento no puedo voy estudiar",
          ] }, feedback: "*Voy **a** estudiar* — keep the *a*." },
          { spec: { type: "text", accept: [
            "lo siento no puedo estudiar",
          ] }, feedback: "That means 'Sorry, I can't study'. You need a new sentence: *Voy a estudiar*." },
          { spec: { type: "text", accept: [
            "lo siento no puedo voy a estudio",
            "lo siento yo no puedo voy a estudio",
          ] }, feedback: "After *voy a*, the infinitive: *estudiar*." },
        ],
        difficulty: "core",
        guideRef: "plans-and-predictions",
        hints: [
          "Three chunks: apology / 'I can't' / your plan.",
          "'I can't' comes from *poder*: *no puedo*.",
          "Your plan uses *voy a* + infinitive.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p3-q12",
        question:
          "Write 4–5 sentences in Spanish about your plans for the next school holidays. Include:\n\n- where you are going to go and who with\n- two activities (*ir a* + infinitive)\n- a weather prediction\n- an opinion with a reason\n- a future time phrase",
        marks: 5,
        modelAnswer:
          "*En las vacaciones de junio voy a ir a Malasia con mi familia. Vamos a viajar en coche y vamos a quedarnos en un hotel cerca de la playa. Voy a nadar en el mar todos los días y mi hermana va a leer muchos libros. Creo que va a hacer mucho calor, pero no va a llover. ¡Va a ser genial porque me encanta la playa!*\n\n(In the June holidays I'm going to go to Malaysia with my family. We're going to travel by car and stay in a hotel near the beach. I'm going to swim in the sea every day and my sister is going to read lots of books. I think it's going to be very hot, but it isn't going to rain. It's going to be great because I love the beach!)",
        markScheme: [
          { point: "Where you're going and who with (voy a ir a… con…)", keywords: ["voy a ir", "vamos a ir", "con mi", "con mis"] },
          { point: "Two different activities with ir + a + infinitive", keywords: ["voy a", "vamos a", "va a"] },
          { point: "A weather prediction (va a hacer calor / va a llover…)", keywords: ["va a hacer", "va a llover", "va a nevar", "calor", "sol", "frio"] },
          { point: "An opinion with a reason (va a ser… porque…)", keywords: ["va a ser", "porque", "ya que"] },
          { point: "A future time phrase", keywords: ["en las vacaciones", "el verano que viene", "la semana que viene", "el ano que viene", "el año que viene", "el proximo", "que viene"] },
        ],
        commonError: "Writing the weather as a person: *voy a hacer calor*. Weather is 'it' → *va a hacer calor*.",
        difficulty: "core",
        guideRef: "plans-and-predictions",
        hints: [
          "Start with when and where: *En las vacaciones de… voy a ir a…*",
          "Weather predictions always use *va a* (it): *va a hacer sol / va a llover*.",
          "End with *Va a ser… porque…*",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q13",
        question:
          "Rewrite in the near future, changing the person from *yo* to *ella*:\n\n    Me levanto, me ducho y salgo de casa.",
        answer: {
          type: "text",
          accept: [
            "ella va a levantarse va a ducharse y va a salir de casa",
            "ella va a levantarse se va a duchar y va a salir de casa",
            "ella se va a levantar va a ducharse y va a salir de casa",
            "ella se va a levantar se va a duchar y va a salir de casa",
            "va a levantarse va a ducharse y va a salir de casa",
            "va a levantarse se va a duchar y va a salir de casa",
            "se va a levantar va a ducharse y va a salir de casa",
            "se va a levantar se va a duchar y va a salir de casa",
            "ella va a levantarse ducharse y salir de casa",
            "va a levantarse ducharse y salir de casa",
            "ella va a levantarse a ducharse y a salir de casa",
            "va a levantarse a ducharse y a salir de casa",
            "ella se va a levantar duchar y salir de casa",
            "se va a levantar duchar y salir de casa",
          ],
        },
        solution: [
          "*Ella* → *va a* + infinitive for each verb.",
          "The reflexive pronoun changes too: *me* → *se* (*levantarse*, *ducharse*).",
          "*Salgo* → infinitive *salir* (not reflexive).",
          "→ **Va a levantarse, va a ducharse y va a salir de casa.**",
          "(Also fine: *se va a levantar, se va a duchar…* or the short version *va a levantarse, ducharse y salir de casa*.)",
        ],
        traps: [
          {
            spec: { type: "text", accept: [
            "ella va a levantarme va a ducharme y va a salir de casa",
            "ella va a levantarme me va a duchar y va a salir de casa",
            "ella me va a levantar va a ducharme y va a salir de casa",
            "ella me va a levantar me va a duchar y va a salir de casa",
            "va a levantarme va a ducharme y va a salir de casa",
            "va a levantarme me va a duchar y va a salir de casa",
            "me va a levantar va a ducharme y va a salir de casa",
            "me va a levantar me va a duchar y va a salir de casa",
          ] },
            feedback: "You changed *voy* to *va* — now change the pronoun too: *me* → *se*.",
          },
          {
            spec: { type: "text", accept: [
            "voy a levantarme voy a ducharme y voy a salir de casa",
            "voy a levantarme me voy a duchar y voy a salir de casa",
            "me voy a levantar voy a ducharme y voy a salir de casa",
            "me voy a levantar me voy a duchar y voy a salir de casa",
          ] },
            feedback: "Good near future — but the task asks for *ella*, not *yo*.",
          },
          {
            spec: { type: "text", accept: [
            "ella va a levantar va a duchar y va a salir de casa",
            "va a levantar va a duchar y va a salir de casa",
          ] },
            feedback: "Keep the reflexive pronouns: getting up and showering are things she does to herself → *se*.",
          },
        ],
        commonError: "Changing *voy* to *va* but leaving the pronoun as *me*.",
        difficulty: "challenge",
        guideRef: "forming-the-near-future",
        hints: [
          "Three verbs: two are reflexive, one isn't. Find their infinitives.",
          "Which form of *ir* goes with *ella*?",
          "Which reflexive pronoun goes with *ella*?",
          "*Salgo* is irregular in the present, but its infinitive is *salir*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "futuro-inmediato-p3-q14",
        question:
          "Translate into Spanish, using the present for the routine and *ir a* + infinitive for the plan: 'Normally I go to school by MRT, but tomorrow I'm going to go by bus.'",
        answer: {
          type: "text",
          accept: [
            "normalmente yo voy al instituto en el MRT pero mañana voy a ir en autobús",
            "normalmente yo voy al instituto en el metro pero mañana voy a ir en autobús",
            "normalmente yo voy al instituto en MRT pero mañana voy a ir en autobús",
            "normalmente yo voy al instituto en metro pero mañana voy a ir en autobús",
            "normalmente yo voy al colegio en el MRT pero mañana voy a ir en autobús",
            "normalmente yo voy al colegio en el metro pero mañana voy a ir en autobús",
            "normalmente yo voy al colegio en MRT pero mañana voy a ir en autobús",
            "normalmente yo voy al colegio en metro pero mañana voy a ir en autobús",
            "normalmente voy al instituto en el MRT pero mañana voy a ir en autobús",
            "normalmente voy al instituto en el metro pero mañana voy a ir en autobús",
            "normalmente voy al instituto en MRT pero mañana voy a ir en autobús",
            "normalmente voy al instituto en metro pero mañana voy a ir en autobús",
            "normalmente voy al colegio en el MRT pero mañana voy a ir en autobús",
            "normalmente voy al colegio en el metro pero mañana voy a ir en autobús",
            "normalmente voy al colegio en MRT pero mañana voy a ir en autobús",
            "normalmente voy al colegio en metro pero mañana voy a ir en autobús",
            "normalmente yo voy al instituto en el MRT pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al instituto en el MRT pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al instituto en el metro pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al instituto en el metro pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al instituto en MRT pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al instituto en MRT pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al instituto en metro pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al instituto en metro pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al colegio en el MRT pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al colegio en el MRT pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al colegio en el metro pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al colegio en el metro pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al colegio en MRT pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al colegio en MRT pero mañana voy a ir al colegio en autobús",
            "normalmente yo voy al colegio en metro pero mañana voy a ir al instituto en autobús",
            "normalmente yo voy al colegio en metro pero mañana voy a ir al colegio en autobús",
            "normalmente voy al instituto en el MRT pero mañana voy a ir al instituto en autobús",
            "normalmente voy al instituto en el MRT pero mañana voy a ir al colegio en autobús",
            "normalmente voy al instituto en el metro pero mañana voy a ir al instituto en autobús",
            "normalmente voy al instituto en el metro pero mañana voy a ir al colegio en autobús",
            "normalmente voy al instituto en MRT pero mañana voy a ir al instituto en autobús",
            "normalmente voy al instituto en MRT pero mañana voy a ir al colegio en autobús",
            "normalmente voy al instituto en metro pero mañana voy a ir al instituto en autobús",
            "normalmente voy al instituto en metro pero mañana voy a ir al colegio en autobús",
            "normalmente voy al colegio en el MRT pero mañana voy a ir al instituto en autobús",
            "normalmente voy al colegio en el MRT pero mañana voy a ir al colegio en autobús",
            "normalmente voy al colegio en el metro pero mañana voy a ir al instituto en autobús",
            "normalmente voy al colegio en el metro pero mañana voy a ir al colegio en autobús",
            "normalmente voy al colegio en MRT pero mañana voy a ir al instituto en autobús",
            "normalmente voy al colegio en MRT pero mañana voy a ir al colegio en autobús",
            "normalmente voy al colegio en metro pero mañana voy a ir al instituto en autobús",
            "normalmente voy al colegio en metro pero mañana voy a ir al colegio en autobús",
            "normalmente voy en metro al instituto pero mañana voy a ir en autobús",
            "normalmente voy en el metro al instituto pero mañana voy a ir en autobús",
            "normalmente voy en MRT al instituto pero mañana voy a ir en autobús",
            "normalmente voy en el MRT al instituto pero mañana voy a ir en autobús",
            "normalmente voy en metro al colegio pero mañana voy a ir en autobús",
            "normalmente voy en el metro al colegio pero mañana voy a ir en autobús",
            "normalmente voy en MRT al colegio pero mañana voy a ir en autobús",
            "normalmente voy en el MRT al colegio pero mañana voy a ir en autobús",
          ],
        },
        solution: [
          "Routine + *normalmente* → present: *voy al instituto en MRT*.",
          "*pero* (but) → contrast.",
          "Plan + *mañana* → near future: *voy a ir en autobús*.",
          "→ **Normalmente voy al instituto en MRT, pero mañana voy a ir en autobús.**",
        ],
        traps: [
          {
            spec: { type: "text", accept: [
            "normalmente voy a ir al instituto en el MRT pero mañana voy a ir en autobús",
            "normalmente voy a ir al instituto en el metro pero mañana voy a ir en autobús",
            "normalmente voy a ir al instituto en MRT pero mañana voy a ir en autobús",
            "normalmente voy a ir al instituto en metro pero mañana voy a ir en autobús",
            "normalmente voy a ir al colegio en el MRT pero mañana voy a ir en autobús",
            "normalmente voy a ir al colegio en el metro pero mañana voy a ir en autobús",
            "normalmente voy a ir al colegio en MRT pero mañana voy a ir en autobús",
            "normalmente voy a ir al colegio en metro pero mañana voy a ir en autobús",
          ] },
            feedback: "*Normalmente* signals a routine → present tense: *voy al instituto*.",
          },
          {
            spec: { type: "text", accept: [
            "normalmente voy al instituto en el MRT pero mañana voy en autobús",
            "normalmente voy al instituto en el metro pero mañana voy en autobús",
            "normalmente voy al instituto en MRT pero mañana voy en autobús",
            "normalmente voy al instituto en metro pero mañana voy en autobús",
            "normalmente voy al colegio en el MRT pero mañana voy en autobús",
            "normalmente voy al colegio en el metro pero mañana voy en autobús",
            "normalmente voy al colegio en MRT pero mañana voy en autobús",
            "normalmente voy al colegio en metro pero mañana voy en autobús",
          ] },
            feedback: "That's correct Spanish — but the task asks for *ir a* + infinitive for the plan: *voy a ir*.",
          },
          {
            spec: { type: "text", accept: [
            "normalmente voy a el instituto en el MRT pero mañana voy a ir en autobús",
            "normalmente voy a el instituto en el metro pero mañana voy a ir en autobús",
            "normalmente voy a el instituto en MRT pero mañana voy a ir en autobús",
            "normalmente voy a el instituto en metro pero mañana voy a ir en autobús",
            "normalmente voy a el colegio en el MRT pero mañana voy a ir en autobús",
            "normalmente voy a el colegio en el metro pero mañana voy a ir en autobús",
            "normalmente voy a el colegio en MRT pero mañana voy a ir en autobús",
            "normalmente voy a el colegio en metro pero mañana voy a ir en autobús",
          ] },
            feedback: "*a + el* → *al*: *voy al instituto*.",
          },
        ],
        difficulty: "challenge",
        guideRef: "present-vs-future",
        hints: [
          "Two time frames in one sentence. Which word signals each?",
          "First half: present tense of *ir* + *al* + school + *en* + transport.",
          "Second half: *voy a* + the infinitive *ir* + *en autobús*.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p3-q15",
        question:
          "Write a short paragraph (4–5 sentences) in Spanish comparing your **usual** Saturday with your plans for **next** Saturday. Include:\n\n- at least two present-tense verbs with a routine time phrase (*normalmente, los sábados, siempre…*)\n- at least two near-future verbs with a future time phrase\n- one reflexive verb in the near future\n- a linking word to contrast the two (*pero, sin embargo*)",
        marks: 4,
        modelAnswer:
          "*Normalmente los sábados me levanto tarde y juego al fútbol en el parque con mis amigos. Por la tarde siempre hago los deberes. Pero el sábado que viene va a ser diferente: voy a levantarme a las seis porque voy a ir a Malaca con mi familia. Vamos a visitar el centro histórico y vamos a comer en un restaurante vegetariano.*\n\n(Normally on Saturdays I get up late and play football in the park with my friends. In the afternoon I always do my homework. But next Saturday is going to be different: I'm going to get up at six because I'm going to go to Malacca with my family. We're going to visit the historic centre and eat in a vegetarian restaurant.)",
        markScheme: [
          { point: "At least two present-tense verbs with a routine time phrase", keywords: ["normalmente", "los sabados", "siempre", "todos los"] },
          { point: "At least two near-future verbs with a future time phrase", keywords: ["voy a", "vamos a", "el sabado que viene", "el proximo sabado", "este sabado"] },
          { point: "A reflexive verb correctly in the near future", keywords: ["voy a levantarme", "me voy a levantar", "voy a ducharme", "me voy a duchar", "voy a acostarme", "me voy a acostar", "quedarme"] },
          { point: "A contrast linking word between the routine and the plan", keywords: ["pero", "sin embargo"] },
        ],
        commonError: "Mixing time frames: *los sábados voy a jugar* (routine phrase + future verb).",
        difficulty: "challenge",
        guideRef: "present-vs-future",
        hints: [
          "Two halves: routine first (present), then the plan (near future).",
          "Make each half's time phrase match its tense.",
          "Hinge between them: *Pero el sábado que viene va a ser diferente…*",
          "Reflexive in the near future: *voy a levantarme* / *me voy a levantar*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },

  // ---------------------------- PRACTICE PAPER 4 -----------------------------
  {
    id: "futuro-inmediato-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "futuro-inmediato-p4-q01",
        question:
          "Translate these two sentences into Spanish, paying close attention to *a + article* and transport:\n\n1. My father goes to the market by car.\n2. My sister goes to the library on foot.",
        marks: 2,
        modelAnswer:
          "1. *Mi padre va al mercado en coche.*\n2. *Mi hermana va a la biblioteca a pie.* (Also acceptable: *andando* instead of *a pie*.)",
        markScheme: [
          {
            point: "Correct first sentence with *va al mercado en coche* (*a + el = al* and *en* + transport)",
            keywords: ["va al mercado", "al mercado", "en coche"],
          },
          {
            point: "Correct second sentence with *va a la biblioteca a pie* (*a la* stays separate; *a pie* / *andando*)",
            keywords: ["a la biblioteca", "a pie", "andando"],
          },
        ],
        commonError:
          "Writing *a el mercado* instead of contracting *a + el* to *al*, or over-applying *en* to write *en pie* instead of *a pie*.",
        difficulty: "warmup",
        guideRef: "ir-present",
        hints: [
          "Check the gender of *el mercado* (masculine) and *la biblioteca* (feminine): only *a + el* contracts to *al*.",
          "Most transport uses *en* (*en coche*), but 'on foot' is the exception: *a pie*.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q02",
        question:
          "Explain the difference in meaning and use between **¿Dónde?** and **¿Adónde?**, and write one short Spanish question using each word.",
        marks: 3,
        modelAnswer:
          "*¿Dónde?* means 'where?' and asks about **location** (where someone or something is, typically with *estar*), for example: *¿Dónde estás?* (Where are you?). *¿Adónde?* means 'where to?' and asks about **movement** towards a destination (used with *ir*), for example: *¿Adónde vas?* (Where are you going?).",
        markScheme: [
          {
            point: "Explains *¿Dónde?* asks about location / where someone is, and *¿Adónde?* asks about movement / destination ('to where')",
            keywords: ["location", "movement", "destination", "to where"],
          },
          {
            point: "Gives a correct Spanish question with *¿Dónde?* (e.g. *¿Dónde estás?* or *¿Dónde vives?*)",
            keywords: ["dónde estás", "donde estas", "dónde está", "donde esta", "dónde vives", "donde vives", "dónde quedamos", "donde quedamos"],
          },
          {
            point: "Gives a correct Spanish question with *¿Adónde?* + a form of *ir* (e.g. *¿Adónde vas?*)",
            keywords: ["adónde vas", "adonde vas", "adónde va", "adonde va", "adónde vais", "adonde vais", "adónde van", "adonde van", "a dónde vas", "a donde vas"],
          },
        ],
        commonError:
          "Using *¿Dónde?* with *ir* in an exam, or pairing *¿Adónde?* with a location verb like *estar* (*¿Adónde estás?* ✗).",
        difficulty: "warmup",
        guideRef: "ir-present",
        hints: [
          "Split *adónde* into *a* ('to') + *dónde* ('where'): what does that tell you about movement?",
          "Pair *¿Dónde?* with *estar* (*¿Dónde estás?*) and *¿Adónde?* with *ir* (*¿Adónde vas?*).",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q03",
        question:
          "Translate into Spanish using *ir a + infinitive*, and show **both** valid ways to place the reflexive pronoun:\n\n'Tomorrow night we are not going to go to bed early.' (Use *acostarse*; *temprano* = early.)",
        marks: 3,
        modelAnswer:
          "1. *Mañana por la noche no nos vamos a acostar temprano.*\n2. *Mañana por la noche no vamos a acostarnos temprano.*",
        markScheme: [
          {
            point: "Correct future time phrase (*mañana por la noche*)",
            keywords: ["mañana por la noche", "manana por la noche"],
          },
          {
            point: "Correct negative near future with pronoun before *ir*: *no nos vamos a acostar temprano*",
            keywords: ["no nos vamos a acostar"],
          },
          {
            point: "Correct alternative with pronoun glued to the infinitive: *no vamos a acostarnos temprano*",
            keywords: ["no vamos a acostarnos"],
          },
        ],
        commonError:
          "Putting *no* after the reflexive pronoun (*nos no vamos…*), leaving *se* instead of changing it to *nos* (*acostarse*), or using *nos* twice (*no nos vamos a acostarnos*).",
        difficulty: "core",
        guideRef: "forming-the-near-future",
        hints: [
          "Check the subject ('we' = *nosotros*): which form of *ir* and which reflexive pronoun match?",
          "In a negative sentence, *no* always goes at the very start of the verb group.",
          "Place *nos* before *vamos* in one version, and glued to the end of *acostar* in the other — with no stem change in the infinitive.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q04",
        question:
          "Write each English time phrase in Spanish in **two different ways** (once with *que viene* and once with *próximo/a*):\n\n1. next Saturday\n2. next month\n3. next week",
        marks: 3,
        modelAnswer:
          "1. *el sábado que viene* / *el próximo sábado*\n2. *el mes que viene* / *el próximo mes*\n3. *la semana que viene* / *la próxima semana*",
        markScheme: [
          {
            point: "Both correct phrases for 'next Saturday' (*el sábado que viene* and *el próximo sábado*)",
            keywords: ["el sábado que viene", "el sabado que viene", "el próximo sábado", "el proximo sabado"],
          },
          {
            point: "Both correct phrases for 'next month' (*el mes que viene* and *el próximo mes*)",
            keywords: ["el mes que viene", "el próximo mes", "el proximo mes"],
          },
          {
            point: "Both correct phrases for 'next week' with feminine agreement (*la semana que viene* and *la próxima semana*)",
            keywords: ["la semana que viene", "la próxima semana", "la proxima semana"],
          },
        ],
        commonError:
          "Forgetting to make *próximo* feminine for *la semana* (*la próximo semana* ✗), changing *que viene* to *que viena*, or mixing both patterns (*la próxima semana que viene* ✗).",
        difficulty: "core",
        guideRef: "future-time-phrases",
        hints: [
          "Check the gender of all three nouns: *el sábado* (m), *el mes* (m), *la semana* (f).",
          "*Que viene* goes after the noun and never changes; *próximo/próxima* goes before the noun and agrees in gender.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q05",
        question:
          "Write three different questions in Spanish (*tú* form, near future) to ask a friend about their holiday plans:\n\n1. Where are you going to go?\n2. Who are you going to go with?\n3. What time are you going to leave?",
        marks: 3,
        modelAnswer:
          "1. *¿Adónde vas a ir?*\n2. *¿Con quién vas a ir?*\n3. *¿A qué hora vas a salir?*",
        markScheme: [
          {
            point: "Correct question for 'Where are you going to go?': *¿Adónde vas a ir?*",
            keywords: ["adónde vas a ir", "adonde vas a ir", "a dónde vas a ir", "a donde vas a ir"],
          },
          {
            point: "Correct question for 'Who are you going to go with?': *¿Con quién vas a ir?*",
            keywords: ["con quién vas a ir", "con quien vas a ir"],
          },
          {
            point: "Correct question for 'What time are you going to leave?': *¿A qué hora vas a salir?*",
            keywords: ["a qué hora vas a salir", "a que hora vas a salir"],
          },
        ],
        commonError:
          "Placing *con* at the end of the sentence like English (*¿Quién vas a ir con?* ✗), leaving out *a* before the infinitive, or forgetting written accents on *adónde, quién, qué*.",
        difficulty: "core",
        guideRef: "forming-the-near-future",
        hints: [
          "Every question uses *tú*: *vas + a + infinitive* (*ir* or *salir*).",
          "In Spanish, prepositions like *con* ('with') and *a* ('at') go at the start, right before the question word.",
          "Remember inverted question marks (*¿…?*) and written accents on question words.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q06",
        question:
          "Write a short 4-line dialogue in Spanish between **Sofía** and **Arjun**:\n\n- Sofía invites Arjun to go to the beach on Sunday using *¿Te apetece…?*\n- Arjun refuses politely and gives a reason using *tengo que* or *voy a*\n- Sofía reacts with disappointment and suggests Saturday instead\n- Arjun accepts and asks what time they will meet",
        marks: 4,
        modelAnswer:
          "**Sofía:** *¿Te apetece ir a la playa el domingo?*\n**Arjun:** *Lo siento, no puedo porque voy a visitar a mis abuelos.*\n**Sofía:** *¡Qué pena! ¿Qué tal el sábado?*\n**Arjun:** *¡Vale, qué buena idea! ¿A qué hora quedamos?*",
        markScheme: [
          {
            point: "Invitation using *¿Te apetece* + infinitive to go to the beach on Sunday",
            keywords: ["te apetece ir", "a la playa"],
          },
          {
            point: "Polite refusal (*Lo siento, no puedo*) with a reason introduced by *porque*",
            keywords: ["lo siento", "no puedo", "porque"],
          },
          {
            point: "Disappointed reaction (*¡Qué pena!*) and counter-suggestion for Saturday (*¿Qué tal el sábado?*)",
            keywords: ["qué pena", "que pena", "qué tal el sábado", "que tal el sabado", "otro día", "otro dia"],
          },
          {
            point: "Acceptance (*¡Vale! / ¡Sí, claro! / ¡Qué buena idea!*) and arrangement question (*¿A qué hora quedamos?*)",
            keywords: ["vale", "de acuerdo", "sí, claro", "buena idea", "a qué hora quedamos", "a que hora quedamos"],
          },
        ],
        commonError:
          "Conjugating the verb after *¿Te apetece…?* (*¿Te apetece vas…?*) or forgetting the personal *a* before people (*visitar a mis abuelos*).",
        difficulty: "core",
        guideRef: "plans-and-predictions",
        hints: [
          "After *¿Te apetece…?*, always use the infinitive (*ir*).",
          "Build the polite refusal with *Lo siento, no puedo porque…* + *tengo que* or *voy a* + infinitive.",
          "Use *¡Qué pena!* ('What a shame!'), *¿Qué tal el sábado?* ('How about Saturday?'), and *quedar* (*¿A qué hora quedamos?*) to fix a time.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q07",
        question:
          "Write four weather and event predictions in Spanish using *ir a + infinitive*:\n\n1. Tomorrow morning it's going to be sunny.\n2. Tonight there is going to be a storm.\n3. The match is going to be exciting.\n4. The school trip is going to be fun.",
        marks: 4,
        modelAnswer:
          "1. *Mañana por la mañana va a hacer sol.*\n2. *Esta noche va a haber una tormenta.*\n3. *El partido va a ser emocionante.*\n4. *La excursión va a ser divertida.*",
        markScheme: [
          {
            point: "Sunny weather prediction keeping *hacer*: *Mañana por la mañana va a hacer sol.*",
            keywords: ["va a hacer sol", "mañana por la mañana", "manana por la manana"],
          },
          {
            point: "Storm prediction using *hay → va a haber*: *Esta noche va a haber una tormenta.*",
            keywords: ["va a haber una tormenta", "va a haber"],
          },
          {
            point: "Event prediction with *ser*: *El partido va a ser emocionante.*",
            keywords: ["el partido va a ser emocionante", "va a ser emocionante"],
          },
          {
            point: "Feminine adjective agreement: *La excursión va a ser divertida.*",
            keywords: ["la excursión va a ser divertida", "la excursion va a ser divertida", "ser divertida"],
          },
        ],
        commonError:
          "Writing *va a ser sol* instead of *va a hacer sol*, *va a hay* instead of *va a haber*, or forgetting feminine agreement in *la excursión va a ser divertida*.",
        difficulty: "core",
        guideRef: "plans-and-predictions",
        hints: [
          "Weather phrases with *hace* (*hace sol*) keep *hacer* in the near future: *va a hacer sol*.",
          "Remember that *hay* ('there is') becomes *va a haber* ('there is going to be').",
          "Check adjective agreement in sentence 4: *la excursión* is feminine, so *divertido* becomes *divertida*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q08",
        question:
          "Read Javier's message and answer the four questions in **English**:\n\n> Hoy es martes. Esta noche voy a preparar mi mochila porque mañana por la mañana mi clase va a ir a la sierra en autobús. Pasado mañana tenemos un examen de ciencias, así que voy a repasar el miércoles por la tarde. Dentro de dos semanas empiezan las vacaciones de verano y mi familia va a viajar a Sevilla en tren.\n\n1. On which day of the week is the class trip to the mountains?\n2. On which day of the week is the science exam?\n3. When is Javier going to revise for it?\n4. How is his family going to travel to Seville, and when do the holidays start?",
        marks: 4,
        modelAnswer:
          "1. Wednesday (*mañana* from Tuesday).\n2. Thursday (*pasado mañana* from Tuesday).\n3. On Wednesday afternoon (*el miércoles por la tarde*).\n4. By train (*en tren*), and the summer holidays start in two weeks' time (*dentro de dos semanas*).",
        markScheme: [
          {
            point: "Identifies the mountain trip is on Wednesday (*mañana* from *martes*)",
            keywords: ["wednesday"],
          },
          {
            point: "Identifies the science exam is on Thursday (*pasado mañana* from *martes*)",
            keywords: ["thursday"],
          },
          {
            point: "States Javier is going to revise on Wednesday afternoon",
            keywords: ["wednesday afternoon"],
          },
          {
            point: "States they will travel by train and the holidays start in two weeks' time",
            keywords: ["by train", "in two weeks"],
          },
        ],
        commonError:
          "Forgetting that today is Tuesday (*martes*) and counting from Monday instead, or translating *dentro de dos semanas* as 'two weeks ago'.",
        difficulty: "challenge",
        guideRef: "future-time-phrases",
        hints: [
          "Anchor your calendar first: *hoy es martes* means today is Tuesday.",
          "Step forward one day from Tuesday for *mañana*, and two days for *pasado mañana*.",
          "Find *repasar* ('to revise') to check the exact day and part of day.",
          "*Dentro de* + time period means 'in …'s time', looking forward into the future.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q09",
        question:
          "A Year 8 student wrote four sentences about their plans, but **each sentence contains one grammar mistake**. Rewrite all four sentences correctly in Spanish:\n\n1. *Este fin de semana voy jugar al tenis con mi primo.*\n2. *Mañana va a ser mucho calor en la playa.*\n3. *Estoy jugando al baloncesto con mis amigos el domingo.*\n4. *La próximo semana mis padres van a visitar el museo.*",
        marks: 4,
        modelAnswer:
          "1. *Este fin de semana voy a jugar al tenis con mi primo.*\n2. *Mañana va a hacer mucho calor en la playa.*\n3. *El domingo voy a jugar al baloncesto con mis amigos.* (Also acceptable: *El domingo juego al baloncesto con mis amigos.*)\n4. *La próxima semana mis padres van a visitar el museo.* (Also acceptable: *La semana que viene mis padres van a visitar el museo.*)",
        markScheme: [
          {
            point: "Restores the missing *a* in sentence 1: *voy a jugar al tenis*",
            keywords: ["voy a jugar al tenis", "voy a jugar"],
          },
          {
            point: "Replaces *ser* with *hacer* for weather in sentence 2: *va a hacer mucho calor*",
            keywords: ["va a hacer mucho calor", "va a hacer calor"],
          },
          {
            point: "Fixes the English '-ing' trap in sentence 3 using *voy a jugar* (or present *juego*) al baloncesto",
            keywords: ["voy a jugar al baloncesto", "juego al baloncesto"],
          },
          {
            point: "Fixes feminine agreement in sentence 4: *la próxima semana* (or *la semana que viene*)",
            keywords: ["la próxima semana", "la proxima semana", "la semana que viene"],
          },
        ],
        commonError:
          "Missing the English '-ing' trap (*estoy jugando* cannot express a future plan in Spanish) or overlooking feminine agreement in *la próxima semana*.",
        difficulty: "challenge",
        guideRef: "present-vs-future",
        hints: [
          "Sentence 1: check all three building blocks of the near future (*ir + a + infinitive*).",
          "Sentence 2: which verb does Spanish use with *calor* in the present tense (*hace calor*)?",
          "Sentence 3: Spanish never uses *estoy …-ando* for future plans — switch to *ir a + infinitive* (or present tense).",
          "Sentence 4: *semana* is feminine (*la semana*) — check the ending of *próximo*.",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "written",
        id: "futuro-inmediato-p4-q10",
        question:
          "Write a message (5–6 sentences) in Spanish to your exchange partner about your **upcoming Sunday**, contrasting it with your usual Sunday routine. Include all five elements:\n\n- one habit you normally do on Sundays (present tense + routine time phrase)\n- two sequenced activities for this coming Sunday (*ir a* + infinitive with time linkers)\n- one thing you are **not** going to do\n- a weather forecast prediction for the day\n- an opinion about how the day will turn out with a reason, plus a question for your partner",
        marks: 5,
        modelAnswer:
          "*¡Hola, Lucía! Normalmente los domingos me levanto tarde y como con mis abuelos. Pero este domingo va a ser diferente. Primero voy a jugar al bádminton con mi hermano en el polideportivo y luego vamos a ir al centro comercial. Por la tarde no voy a hacer los deberes porque quiero descansar. Creo que va a hacer sol y calor, así que va a ser genial porque vamos a comer helados. ¿Qué vas a hacer tú este domingo?*\n\n(Hi Lucía! Normally on Sundays I get up late and eat with my grandparents. But this Sunday is going to be different. First I'm going to play badminton with my brother at the sports centre and then we're going to go to the shopping centre. In the afternoon I'm not going to do my homework because I want to rest. I think it's going to be sunny and hot, so it's going to be great because we're going to eat ice cream. What are you going to do this Sunday?)",
        markScheme: [
          {
            point: "One Sunday routine habit in the present tense with a routine time phrase (*normalmente / los domingos / siempre*)",
            keywords: ["normalmente", "los domingos", "siempre", "generalmente", "todos los domingos"],
          },
          {
            point: "Two sequenced near-future activities (*ir a* + infinitive with linkers such as *primero, luego, después*)",
            keywords: ["primero", "luego", "después", "despues", "más tarde", "mas tarde", "finalmente"],
          },
          {
            point: "One negative near-future plan (*no + ir + a + infinitive*)",
            keywords: ["no voy a", "no vamos a", "no va a", "no van a"],
          },
          {
            point: "A near-future weather prediction (*va a hacer… / va a llover… / va a haber…*)",
            keywords: ["va a hacer", "va a llover", "va a nevar", "va a haber"],
          },
          {
            point: "A future opinion with *porque* plus a friendly question for the partner",
            keywords: ["va a ser", "porque", "qué vas a hacer", "que vas a hacer", "quieres", "te apetece"],
          },
        ],
        commonError:
          "Using *voy a* instead of impersonal *va a* for the weather (*voy a hacer calor* ✗), or forgetting to switch from plural *los domingos* (habit) to singular *este domingo* (plan).",
        difficulty: "challenge",
        guideRef: "present-vs-future",
        hints: [
          "Open with your routine using *Normalmente los domingos…* and a present-tense verb.",
          "Pivot with *Pero este domingo…* and connect two *voy a / vamos a* plans using *primero* and *luego*.",
          "Put *no* directly in front of *voy* for your negative plan, and use *va a* (*va a hacer sol / va a llover*) for the weather.",
          "Finish with *Va a ser… porque…* and ask *¿Qué vas a hacer tú?* or invite your partner with *¿Quieres venir?*",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },
];
