// Practice Paper 3 for topic "tareas" (Ayudar en casa — Chores).
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "tareas-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "tareas-p3-q01",
        question: "Translate into Spanish: 'I cook.'",
        answer: { type: "text", accept: ["cocino", "yo cocino"] },
        solution: ["'To cook' = *cocinar*, a regular *-ar* verb.", "*cocin-* + *-o* → **cocino**."],
        traps: [{ spec: { type: "text", accept: ["cocina", "yo cocina"] }, feedback: "*Cocina* means 'he/she cooks' — or 'the kitchen'! 'I cook' ends in *-o*: *cocino*." }],
        difficulty: "warmup",
        guideRef: "chores-vocab",
        hints: ["Infinitive *cocinar* → drop *-ar* → add the *yo* ending."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "tareas-p3-q02",
        question: "What does *voy de compras* mean in English?",
        answer: {
          type: "text",
          accept: ["I go shopping", "I'm going shopping", "I am going shopping", "I go to the shops", "I'm going to the shops", "I am going to the shops"],
        },
        solution: ["*Voy* = I go (*ir*).", "*De compras* = shopping (*comprar* = to buy).", "→ **I go shopping.**"],
        traps: [{ spec: { type: "text", accept: ["I'm going to buy", "I am going to buy", "I go to buy"] }, feedback: "There's no *a* + infinitive here: *de compras* is a fixed phrase meaning 'shopping'." }],
        difficulty: "warmup",
        guideRef: "chores-vocab",
        hints: ["*Comprar* = to buy. So *ir de compras* is…?"],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "tareas-p3-q03",
        question: "Translate into English: *dos veces al mes*",
        answer: { type: "text", accept: ["twice a month", "two times a month", "twice per month", "two times per month", "twice monthly", "twice every month"] },
        solution: ["*Dos veces* = two times / twice (*vez* → plural *veces*).", "*Al mes* = a month (*a* + *el mes*).", "→ **twice a month**."],
        traps: [{ spec: { type: "text", accept: ["twice a week", "two times a week"] }, feedback: "*La semana* is the week. *El mes* is the **month**." }],
        difficulty: "warmup",
        guideRef: "frequency-and-pocket-money",
        hints: ["*Una vez* = once. So *dos veces* = ?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "tareas-p3-q04",
        question: "Complete with the correct form of *tener*: *¿Vosotros ___ que ayudar en casa?* (Type the missing word.)",
        answer: { type: "text", accept: ["tenéis", "vosotros tenéis"] },
        solution: ["*Vosotros* is outside the boot, so no e→ie change.", "*ten-* + *-éis* → **tenéis** (with an accent)."],
        traps: [
          { spec: { type: "text", accept: ["tienéis"] }, feedback: "*Vosotros* is outside the 'boot', so the stem stays *ten-*: *tenéis*." },
          { spec: { type: "text", accept: ["tienen"] }, feedback: "*Tienen* is *ellos/ellas*. *Vosotros* has its own ending: *-éis*." },
        ],
        difficulty: "warmup",
        guideRef: "obligation",
        hints: ["Is *vosotros* inside or outside the boot? Then add the *-er* ending for *vosotros*."],
        strategy: "Mind the accent",
      },
      {
        kind: "short",
        id: "tareas-p3-q05",
        question: "Translate into English, starting with 'You have to…': *Hay que sacar la basura los lunes.*",
        answer: {
          type: "text",
          accept: [
            "you have to take out the rubbish on mondays",
            "you have to take out the rubbish every monday",
            "you have to take the rubbish out on mondays",
            "you have to take the rubbish out every monday",
            "you have to take out the bins on mondays",
            "you have to take out the bins every monday",
            "you have to take the bins out on mondays",
            "you have to take the bins out every monday",
            "you have to take out the trash on mondays",
            "you have to take out the trash every monday",
            "you have to take the trash out on mondays",
            "you have to take the trash out every monday",
            "you have to take out the garbage on mondays",
            "you have to take the garbage out on mondays",
          ],
        },
        solution: [
          "*Hay que* + infinitive = you have to / one has to (a general rule).",
          "*Sacar la basura* = take out the rubbish.",
          "*Los lunes* = on Mondays (every Monday) — *los* + day = a habit.",
          "→ **You have to take out the rubbish on Mondays.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["you have to take out the rubbish on monday", "you have to take the rubbish out on monday"] }, feedback: "*Los lunes* (plural) means every Monday: 'on Mondays'." },
          { spec: { type: "text", accept: ["you have to take out the rubbish on tuesdays", "you have to take the rubbish out on tuesdays"] }, feedback: "*Martes* is Tuesday. *Lunes* is Monday." },
        ],
        difficulty: "core",
        guideRef: "obligation",
        hints: ["*Hay que* is impersonal — that's why the answer starts 'You have to…'.", "*Los lunes* with *los*: one Monday or every Monday?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "tareas-p3-q06",
        question: "Translate into Spanish: 'I earn 60 euros a month.' (Write the number as a word or in digits.)",
        answer: {
          type: "text",
          accept: [
            "gano sesenta euros al mes",
            "gano sesenta euros cada mes",
            "gano sesenta euros por mes",
            "gano 60 euros al mes",
            "gano 60 euros cada mes",
            "gano 60 euros por mes",
            "yo gano sesenta euros al mes",
            "yo gano sesenta euros cada mes",
            "yo gano sesenta euros por mes",
            "yo gano 60 euros al mes",
            "yo gano 60 euros cada mes",
            "yo gano 60 euros por mes",
          ],
        },
        solution: ["'I earn' = *gano* (*ganar*).", "60 = *sesenta* (*seis* → *sesenta*).", "'A month' = *al mes*.", "→ **Gano sesenta euros al mes.**"],
        traps: [
          { spec: { type: "text", accept: ["gano setenta euros al mes", "yo gano setenta euros al mes"] }, feedback: "*Setenta* is 70. 60 is *sesenta* — think *seis* (6)." },
          { spec: { type: "text", accept: ["gano sesenta euros a la semana", "yo gano sesenta euros a la semana"] }, feedback: "*A la semana* is 'a week'. 'A month' = *al mes*." },
        ],
        difficulty: "core",
        guideRef: "frequency-and-pocket-money",
        hints: ["*Ganar* = to earn (and to win!). What's the *yo* form?", "60 — from *seis* or from *siete*?", "'A month' = *a* + *el mes* → ?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "tareas-p3-q07",
        question: "Translate into English: *No me importa cocinar, pero odio planchar.*",
        answer: {
          type: "text",
          accept: [
            "I don't mind cooking but I hate ironing",
            "I do not mind cooking but I hate ironing",
            "I don't mind cooking but I hate doing the ironing",
            "I do not mind cooking but I hate doing the ironing",
            "I don't mind cooking but I hate to iron",
            "I do not mind cooking but I hate to iron",
          ],
        },
        solution: [
          "*No me importa* + infinitive = I don't mind (doing something).",
          "*Odio* + infinitive = I hate (doing something).",
          "Spanish infinitives become '-ing' in English: *cocinar* → cooking, *planchar* → ironing.",
          "→ **I don't mind cooking, but I hate ironing.**",
        ],
        traps: [{ spec: { type: "text", accept: ["cooking isn't important but i hate ironing", "cooking is not important but i hate ironing"] }, feedback: "*No me importa* looks like 'important', but it's a fixed phrase: **I don't mind**." }],
        difficulty: "core",
        guideRef: "opinions-on-chores",
        hints: ["Two opinions joined by *pero*. Translate each half.", "*No me importa* is a fixed phrase — it's about how you feel."],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "tareas-p3-q08",
        question: "Translate into Spanish: 'He isn't going to cut the grass.'",
        answer: { type: "text", accept: ["no va a cortar el césped", "él no va a cortar el césped"] },
        solution: ["'He is going to' = *va a*.", "Make it negative: *no* goes before the conjugated verb → *no va a*.", "'Cut the grass' = *cortar el césped*.", "→ **(Él) no va a cortar el césped.**"],
        traps: [
          { spec: { type: "text", accept: ["va a no cortar el césped", "él va a no cortar el césped"] }, feedback: "*No* goes before the conjugated verb (*va*), not before the infinitive: *no va a cortar*." },
          { spec: { type: "text", accept: ["no voy a cortar el césped", "yo no voy a cortar el césped"] }, feedback: "*Voy* is 'I'. 'He' = *va*." },
        ],
        difficulty: "core",
        guideRef: "chores-this-weekend",
        hints: ["'He is going to' = which form of *ir* + *a*?", "Where does *no* go — before *va* or before the infinitive?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "tareas-p3-q09",
        question: "Translate into Spanish: 'I make my bed and I tidy my bedroom.'",
        answer: {
          type: "text",
          accept: [
            "hago la cama y ordeno mi dormitorio",
            "hago la cama y ordeno mi cuarto",
            "hago la cama y ordeno mi habitación",
            "hago mi cama y ordeno mi dormitorio",
            "hago mi cama y ordeno mi cuarto",
            "hago mi cama y ordeno mi habitación",
            "yo hago la cama y ordeno mi dormitorio",
            "yo hago la cama y ordeno mi cuarto",
            "yo hago la cama y ordeno mi habitación",
            "yo hago mi cama y ordeno mi dormitorio",
            "yo hago mi cama y ordeno mi cuarto",
            "yo hago mi cama y ordeno mi habitación",
          ],
        },
        solution: [
          "'I make the bed' = *hago la cama* (*hacer* → *hago*). Spanish usually says *la cama*, but *mi cama* is fine too.",
          "'I tidy my bedroom' = *ordeno mi dormitorio* (or *mi cuarto* / *mi habitación*).",
          "→ **Hago la cama y ordeno mi dormitorio.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["hago la cama y ordena mi dormitorio", "hago mi cama y ordena mi dormitorio"] }, feedback: "*Ordena* is 'he/she tidies'. For 'I', end in *-o*: *ordeno*." },
          { spec: { type: "text", accept: ["pongo la cama y ordeno mi dormitorio", "pongo mi cama y ordeno mi dormitorio"] }, feedback: "We *put* (*poner*) the table, but we *make* (*hacer*) the bed: *hago la cama*." },
        ],
        difficulty: "core",
        guideRef: "chores-vocab",
        hints: ["Which verb goes with *la cama*: *hacer* or *poner*?", "'To tidy' = *ordenar*. Two *yo* forms, joined by *y*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "tareas-p3-q10",
        question:
          "Read the house rules.\n\n**Normas de la casa**\n\n- Hay que hacer la cama cada mañana.\n- Los niños deben quitar la mesa después de cenar.\n- Papá tiene que sacar la basura los martes y los viernes.\n- Mamá tiene que regar las plantas.\n- ¡No hay que planchar los domingos!\n\nAccording to the rules, what must **the children** do?",
        options: [
          "Take out the rubbish on Tuesdays and Fridays.",
          "Water the plants.",
          "Iron on Sundays.",
          "Clear the table after dinner.",
        ],
        answerIndex: 3,
        explanation:
          "*Los niños deben quitar la mesa después de cenar* = the children must clear the table after dinner. The rubbish is Dad's job (*Papá tiene que…*), the plants are Mum's, and *¡No hay que planchar los domingos!* makes Sunday an ironing-free day for everyone — the opposite of 'Iron on Sundays'.",
        difficulty: "core",
        guideRef: "obligation",
        hints: ["Find the rule that mentions *los niños*.", "*Quitar la mesa* — lay it or clear it?"],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "tareas-p3-q11",
        question:
          "Explain the difference between these two sentences. Name the tense in each, say how each is formed, and say what the time phrase tells you.\n\n    Normalmente lavo los platos.\n    Mañana voy a lavar los platos.",
        marks: 3,
        modelAnswer:
          "*Normalmente lavo los platos* is in the **present tense** — it describes a routine ('I normally wash the dishes'). It's formed from the stem *lav-* + the *yo* ending *-o*.\n\n*Mañana voy a lavar los platos* is the **immediate future** ('I'm going to wash the dishes tomorrow'). It's formed with *ir* (*voy*) + *a* + the infinitive *lavar*.\n\nThe time phrases are clues: *normalmente* signals a habit (present), and *mañana* signals a plan (future).",
        markScheme: [
          { point: "First sentence: present tense for a routine/habit (stem + ending)", keywords: ["present", "routine", "habit", "usually", "normally"] },
          { point: "Second sentence: immediate future = ir + a + infinitive", keywords: ["future", "going to", "ir a", "voy a", "infinitive"] },
          { point: "The time phrases normalmente / mañana signal the time frame", keywords: ["normalmente", "mañana", "manana", "time phrase", "tomorrow"] },
        ],
        commonError: "Saying the second sentence is in the present because *voy* is a present-tense form — together, *voy a* + infinitive points to the future.",
        difficulty: "core",
        guideRef: "chores-this-weekend",
        hints: ["Which sentence is a habit and which is a plan?", "How many verbs are in each sentence? What form is *lavar*?", "Look at the first word of each sentence — what clue does it give?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "tareas-p3-q12",
        question: "Translate into Spanish: 'My parents give me money if I help at home.'",
        answer: {
          type: "text",
          accept: [
            "mis padres me dan dinero si ayudo en casa",
            "mis padres me dan dinero si yo ayudo en casa",
            "si ayudo en casa mis padres me dan dinero",
            "si yo ayudo en casa mis padres me dan dinero",
          ],
        },
        solution: [
          "'My parents give me money' = *mis padres me dan dinero* (*me* before the verb).",
          "'If' = *si* (no accent — *sí* with an accent means 'yes').",
          "'I help at home' = *ayudo en casa*.",
          "→ **Mis padres me dan dinero si ayudo en casa.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["mis padres me dan dinero si ayuda en casa"] }, feedback: "*Ayuda* is 'he/she helps'. 'I help' = *ayudo*." },
          { spec: { type: "text", accept: ["mis padres dan me dinero si ayudo en casa"] }, feedback: "*Me* goes **before** the verb: *me dan*." },
        ],
        difficulty: "core",
        guideRef: "frequency-and-pocket-money",
        hints: ["Recycle the chunk *mis padres me dan…*", "'If' = *si*. Then the *yo* form of *ayudar*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "tareas-p3-q13",
        question:
          "This sentence has **two** mistakes. Rewrite it correctly.\n\n> Este fin de semana mi hermana va limpiar la cocina y yo voy a saco la basura.",
        answer: {
          type: "text",
          accept: [
            "este fin de semana mi hermana va a limpiar la cocina y yo voy a sacar la basura",
            "este fin de semana mi hermana va a limpiar la cocina y voy a sacar la basura",
          ],
        },
        solution: [
          "Mistake 1: *va limpiar* is missing the *a* → *va a limpiar*.",
          "Mistake 2: *voy a saco* has a conjugated verb after *a* → *voy a sacar*.",
          "→ **Este fin de semana mi hermana va a limpiar la cocina y yo voy a sacar la basura.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["este fin de semana mi hermana va a limpiar la cocina y yo voy a saco la basura"] }, feedback: "One fixed! Now check the verb after *voy a* — it must be an infinitive." },
          { spec: { type: "text", accept: ["este fin de semana mi hermana va limpiar la cocina y yo voy a sacar la basura"] }, feedback: "One fixed! Now look at *va limpiar* — what's missing?" },
        ],
        difficulty: "challenge",
        guideRef: "chores-this-weekend",
        hints: [
          "There are two immediate-future phrases. Check each one has all three parts.",
          "Part 1: a form of *ir*. Part 2: *a*. Part 3: an infinitive.",
          "One phrase is missing a part; the other has the wrong kind of verb in part 3.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "tareas-p3-q14",
        question: "Translate into Spanish: 'Once a week I have to vacuum.'",
        answer: {
          type: "text",
          accept: [
            "una vez a la semana tengo que pasar la aspiradora",
            "tengo que pasar la aspiradora una vez a la semana",
            "una vez a la semana yo tengo que pasar la aspiradora",
            "yo tengo que pasar la aspiradora una vez a la semana",
            "una vez por semana tengo que pasar la aspiradora",
            "tengo que pasar la aspiradora una vez por semana",
            "una vez por semana yo tengo que pasar la aspiradora",
            "yo tengo que pasar la aspiradora una vez por semana",
          ],
        },
        solution: [
          "'Once a week' = *una vez a la semana*.",
          "'I have to' = *tengo que* + infinitive.",
          "'Vacuum' = *pasar la aspiradora* — after *que* the verb *pasar* stays in the infinitive.",
          "→ **Una vez a la semana tengo que pasar la aspiradora.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["una vez a la semana tengo que paso la aspiradora", "tengo que paso la aspiradora una vez a la semana"] }, feedback: "After *tengo que*, use the infinitive: *pasar*, not *paso*." },
          { spec: { type: "text", accept: ["una vez a la semana tengo pasar la aspiradora", "tengo pasar la aspiradora una vez a la semana"] }, feedback: "*Tener* needs *que*: *tengo **que** pasar*." },
        ],
        difficulty: "core",
        guideRef: "frequency-and-pocket-money",
        hints: [
          "Three chunks: frequency + obligation + chore.",
          "'Vacuum' in Spanish is a phrase: *pasar la aspiradora*. Which part is the verb?",
          "After *tengo que*, that verb must be an infinitive.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "tareas-p3-q15",
        question:
          "Write a short email (5–6 sentences) in Spanish to your exchange partner in Sevilla about chores and pocket money. Include:\n\n- how much pocket money you get and how often\n- what you have to do to earn it\n- whether you think that is fair (*es justo / es injusto*) and why\n- something you are **not** going to do this weekend\n- a question for your partner",
        marks: 5,
        modelAnswer:
          "*¡Hola, Lucía! Mis padres me dan veinte dólares a la semana. Para recibir el dinero tengo que pasear al perro cada día y lavar los platos los fines de semana. Pienso que es justo porque mis padres trabajan mucho. Este fin de semana no voy a planchar porque voy a la playa con mis amigos. ¿Y tú? ¿Qué tienes que hacer en casa?*\n\n(Hi Lucía! My parents give me twenty dollars a week. To get the money, I have to walk the dog every day and wash the dishes at weekends. I think it's fair because my parents work a lot. This weekend I'm not going to iron because I'm going to the beach with my friends. And you? What do you have to do at home?)",
        markScheme: [
          { point: "Pocket money: amount + frequency", keywords: ["a la semana", "al mes", "euros", "dólares", "dolares", "me dan", "recibo", "gano"] },
          { point: "What you have to do to earn it (tengo que / debo + infinitive)", keywords: ["tengo que", "debo", "hay que"] },
          { point: "Es justo / es injusto with a reason", keywords: ["es justo", "es injusto", "no es justo", "porque"] },
          { point: "A negative immediate future (no voy a + infinitive)", keywords: ["no voy a", "no vamos a"] },
          { point: "A question to the partner with ¿…?", keywords: ["¿", "qué", "que tienes", "recibes", "y tú", "y tu"] },
        ],
        commonError: "Putting *no* in the wrong place: *voy a no planchar* — it should be *no voy a planchar*.",
        difficulty: "challenge",
        guideRef: "opinions-on-chores",
        hints: [
          "Plan one sentence per bullet point, then add a greeting.",
          "Negative future: *no* goes before *voy*.",
          "For the question, recycle *¿Qué tienes que hacer en casa?* or *¿Recibes dinero?*",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },

  // ======================================================================
  // PRACTICE PAPER 4 (WRITTEN)
  // ======================================================================
  {
    id: "tareas-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "tareas-p4-q01",
        question:
          "Explain in English the difference in meaning between *ir de compras* and *hacer la compra*, and write **one** Spanish example sentence for each phrase.",
        marks: 2,
        modelAnswer:
          "*Ir de compras* means going shopping for clothes, presents or fun (leisure shopping). Example: *Los fines de semana voy de compras con mi madre.*\n\n*Hacer la compra* means doing the food/grocery shopping. Example: *Los sábados hago la compra en el supermercado.*",
        markScheme: [
          {
            point: "Accurately distinguishes ir de compras (clothes/presents/fun) from hacer la compra (food/supermarket shopping)",
            keywords: ["food", "supermarket", "grocery", "clothes", "presents", "fun"],
          },
          {
            point: "Gives one accurate Spanish example sentence for each phrase (correct verb conjugation and chunk)",
            keywords: ["voy de compras", "va de compras", "van de compras", "vamos de compras", "hago la compra", "hace la compra", "hacen la compra", "hacemos la compra"],
          },
        ],
        commonError:
          "Treating *ir de compras* and *hacer la compra* as interchangeable, or blending them into the incorrect phrase *hacer de compras*.",
        difficulty: "warmup",
        guideRef: "chores-vocab",
        hints: [
          "One phrase is about everyday supermarket groceries, and the other is about browsing for clothes or presents.",
          "Remember the irregular *yo* forms: *ir* → *voy*, *hacer* → *hago*.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "tareas-p4-q02",
        question:
          "Explain why Spanish uses *al* in *Paseo al perro* and *a* in *Cuido a mi hermano*, but does **not** use *a* in *Lavo el coche*. Then write one Spanish sentence mentioning two chores you do: one involving a person or pet, and one involving an object.",
        marks: 3,
        modelAnswer:
          "Spanish uses the **personal *a*** before a direct object that is a person or a pet ('someone'), so you write *cuido a mi hermano* and *paseo al perro*. Objects ('something'), such as *el coche*, do not take the personal *a*.\n\nIn *paseo al perro*, *a* combines with the masculine singular article *el* to form **al** (*a + el = al*).\n\nExample sentence: *Los sábados paseo al perro y lavo el coche.*",
        markScheme: [
          {
            point: "Explains the personal a rule: used before people and pets, not before objects/things",
            keywords: ["personal a", "person", "people", "pet", "pets", "object", "objects", "someone"],
          },
          {
            point: "Explains that al is the contraction of a + el",
            keywords: ["a + el", "al", "contraction", "combines", "merges"],
          },
          {
            point: "Writes a correct Spanish sentence combining one personal-a chore and one object chore",
            keywords: ["paseo al perro", "cuido a", "lavo el coche", "hago la cama", "pongo la mesa", "saco la basura", "corto el césped", "corto el cesped"],
          },
        ],
        commonError:
          "Writing *paseo el perro* (forgetting the personal *a* because English doesn't have one) or over-applying it to objects (*lavo al coche*).",
        difficulty: "core",
        guideRef: "chores-vocab",
        hints: [
          "Think of the personal *a* as a flag telling the listener: 'this is someone, not something'.",
          "Why does *a* + *el perro* look different from *a* + *mi hermano*?",
          "For your Spanish sentence, combine a chunk like *paseo al perro* or *cuido a mi hermano* with a chore like *lavo el coche* or *saco la basura*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "tareas-p4-q03",
        question:
          "Explain the difference in meaning between *No tienes que planchar* and *No debes planchar*, and describe a short situation where you would say each one.",
        marks: 2,
        modelAnswer:
          "*No tienes que planchar* means **'You don't have to iron'** — there is no need, so it's optional (for example, your dad has already done the ironing, so you can relax).\n\n*No debes planchar* means **'You mustn't / shouldn't iron'** — it is not allowed or is unsafe (for example, warning a young child not to use a hot iron without help).",
        markScheme: [
          {
            point: "Explains no tienes que planchar = you don't have to (no need / optional) with a suitable situation",
            keywords: ["don't have to", "do not have to", "no need", "optional", "choice", "already"],
          },
          {
            point: "Explains no debes planchar = you mustn't / shouldn't (not allowed / warning) with a suitable situation",
            keywords: ["mustn't", "must not", "shouldn't", "not allowed", "warning", "without help", "danger", "young"],
          },
        ],
        commonError:
          "Translating *no tienes que* as 'you mustn't' — removing an obligation (*no tener que*) is completely different from forbidding an action (*no deber*).",
        difficulty: "warmup",
        guideRef: "obligation",
        hints: [
          "Compare English 'you don't have to' with 'you mustn't' — which Spanish phrase removes a requirement, and which sets a ban or warning?",
          "Think of a real home moment: when is ironing unnecessary, and when is ironing unsafe?",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "tareas-p4-q04",
        question:
          "Write **three** household rules in Spanish for a family poster titled *En nuestra casa…*, using a different obligation structure in each rule:\n\n- Rule 1: a general rule using *hay que*\n- Rule 2: a duty for everyone using *todos* + *deber*\n- Rule 3: a negative rule using *no hay que* or *no tener que*",
        marks: 3,
        modelAnswer:
          "*En nuestra casa…*\n\n1. *Hay que hacer la cama cada día.*\n2. *Todos deben ayudar en casa y quitar la mesa.*\n3. *No hay que planchar los domingos.* (or *Los niños no tienen que cocinar.*)\n\n(In our house… 1. You have to make your bed every day. 2. Everyone must/should help at home and clear the table. 3. You don't have to iron on Sundays.)",
        markScheme: [
          {
            point: "Rule 1 uses hay que + infinitive accurately for a general rule",
            keywords: ["hay que"],
          },
          {
            point: "Rule 2 uses todos deben + infinitive accurately (plural deben, no que)",
            keywords: ["todos deben", "deben"],
          },
          {
            point: "Rule 3 uses a correct negative obligation with no before the conjugated verb + infinitive",
            keywords: ["no hay que", "no tienen que", "no tenemos que", "no tienes que", "no tengo que"],
          },
        ],
        commonError:
          "Adding *que* after *deben* (*todos deben que ayudar*) or conjugating the chore verb after *hay que* / *tener que* (*hay que hacemos*).",
        difficulty: "core",
        guideRef: "obligation",
        hints: [
          "Check which structures need *que* (*hay que*, *tener que*) and which goes straight to the infinitive (*deber*).",
          "Is *todos* singular or plural in Spanish? Match *deber* to *ellos*.",
          "In Rule 3, place *no* directly in front of *hay* or the conjugated form of *tener*, and keep every chore in the infinitive.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "tareas-p4-q05",
        question:
          "Translate these three sentences into Spanish, writing every number as a **word**:\n\n1. I receive 22 dollars a week.\n2. My mum gives me 31 euros a month.\n3. I never wash the car. (Write **both** correct Spanish word orders for sentence 3.)",
        marks: 3,
        modelAnswer:
          "1. *Recibo veintidós dólares a la semana.*\n2. *Mi madre me da treinta y un euros al mes.*\n3. *Nunca lavo el coche.* / *No lavo el coche nunca.* (or *No lavo nunca el coche.*)",
        markScheme: [
          {
            point: "Sentence 1: Recibo veintidós dólares a la semana (22 as one word with accent, dólares with accent, a la semana)",
            keywords: ["recibo", "veintidós", "veintidos", "dólares", "dolares", "a la semana"],
          },
          {
            point: "Sentence 2: Mi madre me da treinta y un euros al mes (singular me da, treinta y un shortened before masculine noun, al mes)",
            keywords: ["me da", "treinta y un", "euros", "al mes"],
          },
          {
            point: "Sentence 3: Both valid placements of nunca (Nunca lavo el coche AND No lavo el coche nunca / No lavo nunca el coche)",
            keywords: ["nunca lavo", "no lavo"],
          },
        ],
        commonError:
          "Writing *veinte y dos* (three words instead of one), leaving *treinta y uno euros* unshortened before a masculine noun, or writing *Lavo nunca el coche* without *no*.",
        difficulty: "core",
        guideRef: "frequency-and-pocket-money",
        hints: [
          "Remember the spelling split: 21–29 are ONE word (watch the accent on 22!), while 31–99 are THREE words with *y*.",
          "What happens to *uno* directly before a masculine noun like *euros*? And check *da* (singular) vs *dan* (plural).",
          "For *nunca*, one version puts *nunca* before the verb alone, and the other uses *no* before the verb + *nunca* after it.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "tareas-p4-q06",
        question:
          "Read what two cousins say about their pocket money and answer the four questions in English, showing your working.\n\n> **Nora:** «Mis padres me dan cincuenta y cinco dólares al mes. Además, recibo diez dólares cada vez que corto el césped. Este mes corto el césped dos veces. Ahorro treinta dólares y con el resto compro ropa.»\n> **Hugo:** «Recibo veinte dólares a la semana y no recibo dinero extra. Este mes de cuatro semanas ahorro la mitad.»\n\n1. How much total money does Nora receive this month?\n2. How much does Nora spend on clothes?\n3. How much total money does Hugo receive in this four-week month?\n4. Who saves more money this month, and by how much?",
        marks: 4,
        modelAnswer:
          "1. Nora gets *cincuenta y cinco* ($55) fixed pay plus *diez dólares* ($10) × *dos veces* (2) = $20 for mowing the lawn, so **$75** in total.\n2. Nora saves *treinta dólares* ($30) and spends the rest on clothes: $75 − $30 = **$45**.\n3. Hugo receives *veinte dólares a la semana* ($20/week) × 4 weeks = **$80** in total.\n4. Hugo saves half (*la mitad*) of $80 = **$40**, whereas Nora saves **$30**. So **Hugo** saves **$10 more** than Nora.",
        markScheme: [
          {
            point: "Nora's monthly total: $55 + ($10 × 2) = $75",
            keywords: ["75", "seventy-five", "55", "20"],
          },
          {
            point: "Nora's spending on clothes: $75 − $30 = $45",
            keywords: ["45", "forty-five", "clothes"],
          },
          {
            point: "Hugo's 4-week total: $20 × 4 = $80",
            keywords: ["80", "eighty", "four", "4"],
          },
          {
            point: "Comparison: Hugo saves $40 vs Nora's $30, so Hugo saves $10 more",
            keywords: ["hugo", "40", "30", "10"],
          },
        ],
        commonError:
          "Forgetting to multiply Nora's lawn pay by two (*dos veces*) or forgetting to multiply Hugo's weekly allowance (*a la semana*) by four weeks before comparing.",
        difficulty: "core",
        guideRef: "frequency-and-pocket-money",
        hints: [
          "Decode every Spanish number first: *cincuenta y cinco*, *diez*, *treinta*, *veinte*.",
          "Check the time periods: Nora's fixed pay is *al mes* and she mows *dos veces*, while Hugo is paid *a la semana* for four weeks.",
          "Remember *ahorro* = I save and *la mitad* = half.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "tareas-p4-q07",
        question:
          "A student wrote these three Spanish sentences about chores, and **every sentence contains a grammar mistake**. Rewrite all three sentences correctly and explain briefly what was wrong in each one.\n\n1. *Me gustan cocinar y pasear al perro.*\n2. *Limpiar el cuarto de baño es asquerosa.*\n3. *En mi casa mi hermano menor hace nada.*",
        marks: 3,
        modelAnswer:
          "1. **Me gusta cocinar y pasear al perro.** — With infinitives, *gusta* always stays singular, even when two activities are listed.\n2. **Limpiar el cuarto de baño es asqueroso.** — An infinitive chore counts as masculine singular, so the adjective must end in *-o* (*asqueroso*), not *-a*.\n3. **En mi casa mi hermano menor no hace nada.** — When *nada* comes after the verb, Spanish requires a double negative with *no* before the verb.",
        markScheme: [
          {
            point: "Fixes sentence 1 to Me gusta cocinar y pasear al perro and explains that gusta stays singular with infinitives",
            keywords: ["me gusta cocinar", "gusta", "singular", "infinitive"],
          },
          {
            point: "Fixes sentence 2 to Limpiar el cuarto de baño es asqueroso and explains that an infinitive counts as masculine singular",
            keywords: ["asqueroso", "masculine"],
          },
          {
            point: "Fixes sentence 3 to En mi casa mi hermano menor no hace nada and explains the Spanish double negative (no… nada)",
            keywords: ["no hace nada", "double negative", "no"],
          },
        ],
        commonError:
          "Leaving *me gustan* plural because two chores are named, or leaving *asquerosa* feminine by guessing *la tarea*.",
        difficulty: "core",
        guideRef: "opinions-on-chores",
        hints: [
          "Sentence 1: check *gustan* — does *gustar* become plural before two infinitives?",
          "Sentence 2: check the adjective ending after an infinitive (*limpiar*).",
          "Sentence 3: look at *nada* after the verb *hace* — what negative word is missing in front of *hace*?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "tareas-p4-q08",
        question:
          "Rewrite this routine paragraph in the **immediate future** (*ir a* + infinitive) so that it describes **this weekend** (*Este fin de semana*). Keep every subject accurate and turn sentence 3 into a negative future plan.\n\n> Normalmente los sábados hago la cama y riego las plantas. Mis padres hacen la compra en el supermercado. Mi hermana nunca plancha, y por la tarde nosotros lavamos el coche.",
        marks: 4,
        modelAnswer:
          "*Este fin de semana voy a hacer la cama y (voy a) regar las plantas. Mis padres van a hacer la compra en el supermercado. Mi hermana no va a planchar, y por la tarde nosotros vamos a lavar el coche.*",
        markScheme: [
          {
            point: "Rewrites sentence 1 with Este fin de semana + voy a hacer la cama y (voy a) regar las plantas (both verbs back in infinitive)",
            keywords: ["este fin de semana", "voy a hacer", "regar"],
          },
          {
            point: "Rewrites sentence 2 with Mis padres van a hacer la compra en el supermercado",
            keywords: ["van a hacer", "la compra"],
          },
          {
            point: "Rewrites sentence 3 as a negative immediate future: Mi hermana no va a planchar (no before va)",
            keywords: ["no va a planchar", "no va a"],
          },
          {
            point: "Rewrites sentence 4 with nosotros vamos a lavar el coche",
            keywords: ["vamos a lavar", "el coche"],
          },
        ],
        commonError:
          "Keeping the irregular or stem-changing present forms after *a* (*voy a hago*, *voy a riego*), forgetting *a*, or putting *no* after *va a* (*va a no planchar*).",
        difficulty: "challenge",
        guideRef: "chores-this-weekend",
        hints: [
          "Every verb needs the three-part formula: conjugated *ir* + *a* + **infinitive**.",
          "Careful with *hago* and *riego*! When they return to the infinitive, both the *-g-* and the *ie* disappear (*hacer*, *regar*).",
          "Match each subject to *ir*: *yo* → *voy*, *mis padres* → *van*, *mi hermana* → *no va*, *nosotros* → *vamos*.",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "written",
        id: "tareas-p4-q09",
        question:
          "Write **4–5 sentences in Spanish** comparing how chores are shared in your home (real or imagined). Include:\n\n- one chore you like or don't mind doing, with a reason (*porque*)\n- one chore you dislike, using *es* + an adjective (with accurate masculine singular agreement)\n- a comparison using *más que* or *menos que*\n- a negative sentence using *nadie* or *no… nada*",
        marks: 4,
        modelAnswer:
          "*En mi casa me gusta cocinar porque es fácil y útil. Sin embargo, odio limpiar el cuarto de baño porque es asqueroso y es un rollo. En mi familia, mi hermana hace más que yo porque yo tengo muchos deberes. Mi hermano pequeño no hace nada, y nadie quiere planchar.*\n\n(At home I like cooking because it's easy and useful. However, I hate cleaning the bathroom because it's disgusting and a pain. In my family, my sister does more than me because I have a lot of homework. My little brother doesn't do anything, and nobody wants to iron.)",
        markScheme: [
          {
            point: "Positive or neutral opinion verb + infinitive + reason with porque",
            keywords: ["me gusta", "me encanta", "no me importa", "me da igual", "porque"],
          },
          {
            point: "Negative opinion + infinitive + es + masculine singular adjective (or es un rollo)",
            keywords: ["odio", "detesto", "no me gusta", "aburrido", "asqueroso", "difícil", "dificil", "injusto", "un rollo"],
          },
          {
            point: "Accurate comparison using más que or menos que",
            keywords: ["más que", "mas que", "menos que"],
          },
          {
            point: "Accurate negative sentence using nadie or no… nada",
            keywords: ["nadie", "no hace nada", "no hacen nada", "no hago nada", "nada"],
          },
        ],
        commonError:
          "Conjugating the chore after an opinion verb (*odio limpio*), making the adjective feminine (*es asquerosa*), or omitting *no* before the verb in *no hace nada*.",
        difficulty: "challenge",
        guideRef: "opinions-on-chores",
        hints: [
          "After every opinion phrase (*me gusta*, *no me importa*, *odio*, *detesto*), keep the chore verb in the infinitive.",
          "Remember that an infinitive chore counts as masculine singular: *es aburrido*, *es asqueroso*, *es útil*.",
          "For your negative sentence, recycle *Mi hermano no hace nada* or *Nadie limpia el cuarto de baño*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "tareas-p4-q10",
        question:
          "Write a short message (**5–6 sentences**) in Spanish to your cousin explaining how your weekend routine is changing **this weekend** because relatives are visiting. Include:\n\n- what you normally do at weekends (present tense + frequency phrase)\n- something you have to do this Saturday morning (*tener que* + infinitive + time phrase)\n- what another family member is going to do (*va a / van a* + infinitive)\n- something you are **not** going to do (*no voy a* + infinitive)\n- your opinion on whether the plan is fair (*creo que / pienso que / en mi opinión* + *es justo / es injusto* + reason)",
        marks: 5,
        modelAnswer:
          "*¡Hola, primo! Normalmente los fines de semana solo ordeno mi cuarto y paseo al perro. Pero este fin de semana vienen nuestros abuelos, así que este sábado por la mañana tengo que limpiar el cuarto de baño y pasar la aspiradora. Mi padre va a hacer la compra en el supermercado y mi madre va a cocinar. El domingo no voy a planchar porque vamos a comer juntos. En mi opinión, es justo ayudar más este fin de semana porque todos debemos compartir las tareas.*\n\n(Hi cousin! Normally at weekends I only tidy my room and walk the dog. But this weekend our grandparents are coming, so this Saturday morning I have to clean the bathroom and vacuum. My dad is going to do the food shopping at the supermarket and my mum is going to cook. On Sunday I'm not going to iron because we're going to eat together. In my opinion, it's fair to help more this weekend because everyone should share the chores.)",
        markScheme: [
          {
            point: "Normal weekend routine in the present tense with a frequency phrase",
            keywords: ["normalmente", "los fines de semana", "los sábados", "los sabados", "siempre", "a veces"],
          },
          {
            point: "Obligation using tengo que + infinitive with a Saturday morning time phrase",
            keywords: ["tengo que", "por la mañana", "por la manana", "sábado", "sabado"],
          },
          {
            point: "Another family member's plan using va a or van a + infinitive",
            keywords: ["va a", "van a"],
          },
          {
            point: "Negative immediate future using no voy a + infinitive",
            keywords: ["no voy a", "no vamos a"],
          },
          {
            point: "Justified opinion (creo que / pienso que / en mi opinión) with es justo / es injusto and porque",
            keywords: ["pienso que", "creo que", "en mi opinión", "en mi opinion", "justo", "injusto", "porque"],
          },
        ],
        commonError:
          "Using the present tense for this weekend's plans instead of *ir a* + infinitive, forgetting *a* after *voy/va/van*, or putting *no* after *voy a* instead of before *voy*.",
        difficulty: "challenge",
        guideRef: "chores-this-weekend",
        hints: [
          "Match each time phrase to the right tense: *normalmente / los fines de semana* → present; *este sábado / el domingo* → *ir a* + infinitive.",
          "Check every verb after *tengo que* and *voy a / va a / van a* — all of them must stay in the infinitive.",
          "Finish with a clear view using *pienso que / creo que / en mi opinión* + *es justo* or *es injusto* + *porque*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },
];
