import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "donde-vivo-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "donde-vivo-p3-q01",
        question: "Translate into English: *Prefiero la costa.*",
        answer: { type: "text", accept: ["I prefer the coast", "I prefer the seaside"] },
        solution: ["*Prefiero* = I prefer (*preferir*, e→ie).", "*La costa* = the coast.", "→ **I prefer the coast.**"],
        difficulty: "warmup",
        guideRef: "opinion-phrases",
        hints: ["Both words are close to English: *prefiero* ≈ 'prefer', *costa* ≈ 'coast'."],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q02",
        question: "What does *sucio* mean in English?",
        answer: { type: "text", accept: ["dirty"] },
        traps: [{ spec: { type: "text", accept: ["clean"] }, feedback: "That's the opposite, *limpio*." }],
        solution: ["*Sucio* = **dirty**; its opposite is *limpio* (clean)."],
        difficulty: "warmup",
        guideRef: "justifying-opinions",
        hints: ["It's the opposite of *limpio*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q03",
        question: "Write the *ellos* form of *pensar* in the present tense.",
        answer: { type: "text", accept: ["piensan", "ellos piensan", "ellas piensan"] },
        traps: [{ spec: { type: "text", accept: ["pensan", "ellos pensan"] }, feedback: "*Ellos* is inside the 'boot', so the stem changes e→ie: *piensan*." }],
        solution: ["*Pensar* is e→ie in the boot forms (yo, tú, él, ellos).", "Stem *piens-* + *ellos* ending *-an* → **piensan**."],
        commonError: "*Pensan* — forgetting that *ellos* is inside the boot.",
        difficulty: "warmup",
        guideRef: "others-opinions",
        hints: ["Is *ellos* inside the boot? Then the *e* becomes *ie*."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q04",
        question: "Translate into English: *Vamos a vivir en el campo.*",
        answer: {
          type: "text",
          accept: [
            "We are going to live in the countryside",
            "We're going to live in the countryside",
            "We are going to live in the country",
            "We're going to live in the country",
            "We will live in the countryside",
            "We'll live in the countryside",
            "We will live in the country",
            "We'll live in the country",
          ],
        },
        traps: [{ spec: { type: "text", accept: ["we live in the countryside", "we live in the country"] }, feedback: "*Vamos a vivir* is the future: 'we are going to live'." }],
        solution: ["*Vamos a* + infinitive = we are going to…", "*Vivir en el campo* = live in the countryside.", "→ **We're going to live in the countryside.**"],
        difficulty: "warmup",
        guideRef: "future-home",
        hints: ["*Vamos a* + infinitive → 'we are going to…'"],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q05",
        question: "Translate into Spanish, using *pueblo*: 'I think that my town is boring.'",
        answer: {
          type: "text",
          accept: [
            "Creo que mi pueblo es aburrido",
            "Pienso que mi pueblo es aburrido",
            "Yo creo que mi pueblo es aburrido",
            "Yo pienso que mi pueblo es aburrido",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["creo mi pueblo es aburrido", "pienso mi pueblo es aburrido"] }, feedback: "In Spanish you can't leave out 'that': *creo* **que**…" },
          { spec: { type: "text", accept: ["pienso que mi pueblo está aburrido", "creo que mi pueblo está aburrido"] }, feedback: "*Estar aburrido* means 'to be bored'! A boring place → *es aburrido*." },
        ],
        solution: ["'I think that' = *Creo que* / *Pienso que* — *que* is compulsory.", "Describing what a place is like → *ser*: *es aburrido* (*el pueblo* is masculine).", "→ **Creo que mi pueblo es aburrido.**"],
        commonError: "*Está aburrido* = 'is bored' — a town can't be bored!",
        difficulty: "core",
        guideRef: "opinion-phrases",
        hints: ["Two ways to say 'I think': *creo* or *pienso*. What must follow?", "'Is boring' describes a characteristic → *ser* or *estar*?"],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q06",
        question: "Fill the gap with the correct form of *encantar*: *Me ___ las playas de Málaga.*",
        answer: { type: "text", accept: ["encantan"] },
        traps: [
          { spec: { type: "text", accept: ["encanta"] }, feedback: "*Las playas* is plural → *encantan*." },
          { spec: { type: "text", accept: ["encanto"] }, feedback: "*Encantar* works like *gustar*: *me encanta(n)*, never *encanto*." },
        ],
        solution: ["The things loved are *las playas* — plural.", "→ *Me* **encantan** *las playas de Málaga.*"],
        difficulty: "core",
        guideRef: "opinion-phrases",
        hints: ["What is being loved?", "Singular thing → *encanta*; plural thing → *encantan*."],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q07",
        question: "Translate into English: *No me gusta mi barrio porque no es seguro.*",
        answer: {
          type: "text",
          accept: [
            "I don't like my neighbourhood because it isn't safe",
            "I don't like my neighbourhood because it is not safe",
            "I don't like my neighbourhood because it's not safe",
            "I do not like my neighbourhood because it is not safe",
            "I do not like my neighbourhood because it isn't safe",
            "I do not like my neighbourhood because it's not safe",
            "I don't like my neighborhood because it isn't safe",
            "I don't like my neighborhood because it is not safe",
            "I don't like my neighborhood because it's not safe",
            "I do not like my neighborhood because it is not safe",
            "I do not like my neighborhood because it isn't safe",
            "I do not like my neighborhood because it's not safe",
            "I don't like my area because it isn't safe",
            "I don't like my area because it is not safe",
            "I don't like my area because it's not safe",
            "I do not like my area because it is not safe",
            "I do not like my area because it isn't safe",
            "I do not like my area because it's not safe",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["i don't like my neighbourhood because it isn't sure", "i don't like my neighbourhood because it is not sure", "i don't like my neighbourhood because it's not sure"] }, feedback: "Describing a place, *seguro* means 'safe', not 'sure'." },
        ],
        solution: ["*No me gusta* = I don't like.", "*Mi barrio* = my neighbourhood.", "*Porque no es seguro* = because it isn't safe.", "→ **I don't like my neighbourhood because it isn't safe.**"],
        commonError: "Translating *seguro* as 'sure'.",
        difficulty: "core",
        guideRef: "justifying-opinions",
        hints: ["Split it at *porque*: opinion | reason.", "*Seguro* has two meanings — which fits a neighbourhood?"],
        strategy: "Use context",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q08",
        question: "Write in Spanish: 'There is nothing to do.'",
        answer: { type: "text", accept: ["No hay nada que hacer"] },
        traps: [
          { spec: { type: "text", accept: ["hay nada que hacer"] }, feedback: "Spanish needs the double negative: **No** *hay nada…*" },
          { spec: { type: "text", accept: ["no hay nada hacer", "no hay nada para hacer"] }, feedback: "The chunk uses *que* before the infinitive: *nada* **que** *hacer*." },
        ],
        solution: ["'There is' = *hay*; 'nothing' = *nada*.", "Spanish double negative: *no hay nada*.", "'To do' after *nada* = *que hacer*.", "→ **No hay nada que hacer.**"],
        commonError: "*Hay nada* — the *no* in front is compulsory.",
        difficulty: "core",
        guideRef: "justifying-opinions",
        hints: ["It's the opposite of *Hay mucho que hacer*.", "Spanish uses a double negative: *no … nada*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q09",
        question: "Translate into Spanish: 'My friend Lucía says that the city is lively.'",
        answer: {
          type: "text",
          accept: [
            "Mi amiga Lucía dice que la ciudad es animada",
            "Lucía dice que la ciudad es animada",
            "Mi amiga dice que la ciudad es animada",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["mi amiga lucía dice que la ciudad es animado", "mi amigo lucía dice que la ciudad es animada"] }, feedback: "Check agreement: *Lucía* → *mi amiga*; *la ciudad* → *animada*." },
          { spec: { type: "text", accept: ["mi amiga lucía dice la ciudad es animada", "mi amiga lucía dicen que la ciudad es animada"] }, feedback: "*Ella* → *dice*, and *que* ('that') can't be left out." },
        ],
        solution: ["Lucía is female → *mi amiga Lucía*.", "'Says that' = *dice que* (*decir*, *ella*).", "*La ciudad* is feminine → *animada*.", "→ **Mi amiga Lucía dice que la ciudad es animada.**"],
        commonError: "*Mi amigo* for a girl, or *animado* for *la ciudad*.",
        difficulty: "core",
        guideRef: "others-opinions",
        hints: ["Lucía is a girl — *amigo* or *amiga*?", "'Says that' = *ella* form of *decir* + *que*.", "Agree 'lively' with *la ciudad*."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q10",
        question: "Translate into English: *El campo es tan bonito como la costa.*",
        answer: {
          type: "text",
          accept: [
            "The countryside is as pretty as the coast",
            "The countryside is as beautiful as the coast",
            "The countryside is as nice as the coast",
            "The country is as pretty as the coast",
            "The country is as beautiful as the coast",
            "The country is as nice as the coast",
          ],
        },
        traps: [{ spec: { type: "text", accept: ["the countryside is prettier than the coast", "the countryside is more beautiful than the coast"] }, feedback: "*Tan … como* means 'as … as' — the two places are equal." }],
        solution: ["*Tan + adjective + como* = as … as.", "*Bonito* = pretty / beautiful.", "→ **The countryside is as pretty as the coast.**"],
        difficulty: "core",
        guideRef: "comparing-places",
        hints: ["*Tan … como* — are the two places equal or not?", "*Bonito* = pretty / beautiful. Build 'as … as' around it."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q11",
        question: "Fill the gap with ONE word so that the sentence means 'The mountains are less noisy than the city': *La montaña es ___ ruidosa que la ciudad.*",
        answer: { type: "text", accept: ["menos"] },
        traps: [{ spec: { type: "text", accept: ["más", "tan"] }, feedback: "'Less' = *menos*." }],
        solution: ["'Less … than' = *menos* + adjective + *que*.", "→ *La montaña es* **menos** *ruidosa que la ciudad.*"],
        difficulty: "core",
        guideRef: "comparing-places",
        hints: ["'More' = *más*. 'Less' = ?", "It's the word you use in maths for 'minus'."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q12",
        question: "Write in Spanish, using *ir a*: 'It's going to be fantastic.'",
        answer: { type: "text", accept: ["Va a ser fantástico"] },
        traps: [
          { spec: { type: "text", accept: ["va a es fantástico", "va ser fantástico"] }, feedback: "*Va* + *a* + infinitive: *va a* **ser**." },
          { spec: { type: "text", accept: ["voy a ser fantástico", "van a ser fantástico"] }, feedback: "'It' is singular → *va*." },
        ],
        solution: ["'It' → *él/ella* form of *ir* = *va*.", "+ *a* + infinitive *ser*.", "*Fantástico* (masculine — it refers to a whole idea).", "→ **Va a ser fantástico.**"],
        commonError: "*Va a es* — after *a*, always the infinitive.",
        difficulty: "core",
        guideRef: "future-home",
        hints: ["'It' — which form of *ir*?", "'To be' = *ser*. Don't forget the accent on *fantástico*."],
        strategy: "Mind the accent",
      },
      {
        kind: "short",
        id: "donde-vivo-p3-q13",
        question:
          "Translate into Spanish. Start with *El año que viene* and use *porque*:\n\n'Next year I'm going to live in Valencia because there is a beach.'",
        answer: {
          type: "text",
          accept: [
            "El año que viene voy a vivir en Valencia porque hay playa",
            "El año que viene voy a vivir en Valencia porque hay una playa",
            "El año que viene yo voy a vivir en Valencia porque hay playa",
            "El año que viene yo voy a vivir en Valencia porque hay una playa",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["el año que viene voy a vivir en valencia porque es una playa", "el año que viene voy a vivir en valencia porque tiene playa"] }, feedback: "'There is' = *hay*." },
          { spec: { type: "text", accept: ["el año que viene vivo en valencia porque hay playa", "el año que viene voy vivir en valencia porque hay playa"] }, feedback: "'I'm going to live' = *voy a vivir*." },
        ],
        solution: [
          "Time phrase first: *El año que viene*.",
          "'I'm going to live' = *voy a vivir* + *en Valencia*.",
          "'Because there is a beach' = *porque hay playa* (or *una playa*).",
          "→ **El año que viene voy a vivir en Valencia porque hay playa.**",
        ],
        commonError: "Using *es* for 'there is'.",
        difficulty: "challenge",
        guideRef: "future-home",
        hints: [
          "Break it into three chunks: when | what you're going to do | why.",
          "Future = *voy a* + infinitive.",
          "'There is' = *hay* (never *es*).",
        ],
        strategy: "Build it up",
      },
      {
        kind: "written",
        id: "donde-vivo-p3-q14",
        question:
          "Write 4 Spanish sentences about what your family think of where you live. Include:\n\n- *A mi + one person + le gusta / encanta…*\n- *A mis + two or more people + les gusta / encanta…*\n- someone who *piensa / dice / cree que…*\n- a reason with *porque* or *ya que*",
        marks: 4,
        modelAnswer:
          "*A mi madre le encanta vivir en Singapur porque es muy seguro. A mis hermanos les gustan los parques, pero mi padre dice que hace demasiado calor. Mi abuela piensa que el barrio es tranquilo y limpio. Yo prefiero vivir en el centro ya que hay más que hacer.*\n\n(My mum loves living in Singapore because it's very safe. My brothers like the parks, but my dad says it's too hot. My grandmother thinks the area is quiet and clean. I prefer living in the centre since there's more to do.)",
        markScheme: [
          { point: "A mi … le gusta / le encanta (one person)", keywords: ["a mi", "le gusta", "le encanta", "le gustan", "le encantan"] },
          { point: "A mis … les gusta / les encanta (more than one person)", keywords: ["a mis", "les gusta", "les encanta", "les gustan", "les encantan"] },
          { point: "Someone piensa / dice / cree que…", keywords: ["piensa que", "dice que", "cree que", "piensan que", "dicen que", "creen que"] },
          { point: "A reason with porque / ya que", keywords: ["porque", "ya que"] },
        ],
        commonError: "Missing the *A* (*Mis padres les gusta…*) or using *le* for two people.",
        difficulty: "challenge",
        guideRef: "others-opinions",
        hints: [
          "Write one sentence per bullet point.",
          "*A mi …* → *le*; *A mis …* → *les*. Then *gusta* or *gustan* depending on the thing liked.",
          "*Pensar* (e→ie): *piensa*. *Decir*: *dice*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "donde-vivo-p3-q15",
        question:
          "Write a paragraph of 5–6 Spanish sentences that moves from the present to the future. Include:\n\n- where you live now (*vivo en…*)\n- your opinion of it with a reason\n- a comparison (*más / menos … que*, *tan … como*, *mejor / peor*)\n- where you are going to live in the future (*voy a vivir…*)\n- why, using *va a ser*",
        marks: 5,
        modelAnswer:
          "*Vivo en un condominio en Clementi, en el oeste de Singapur. Me gusta bastante mi barrio porque es tranquilo y hay una piscina, pero no hay mucho que hacer para los jóvenes. Para mí, el centro de Singapur es más animado que Clementi, pero es menos tranquilo. En el futuro voy a vivir en Barcelona con mi mejor amiga. Va a ser genial porque hay playa, montañas y muchos museos.*\n\n(I live in a condo in Clementi, in the west of Singapore. I quite like my area because it's quiet and there's a pool, but there isn't much for young people to do. For me, the centre of Singapore is livelier than Clementi, but it's less quiet. In the future I'm going to live in Barcelona with my best friend. It's going to be great because there's a beach, mountains and lots of museums.)",
        markScheme: [
          { point: "Where you live now, in the present tense", keywords: ["vivo en", "vivo"] },
          { point: "An opinion with a reason", keywords: ["me gusta", "me encanta", "odio", "prefiero", "porque", "ya que"] },
          { point: "A correct comparison", keywords: ["más", "mas", "menos", "tan", "mejor", "peor"] },
          { point: "A future plan with voy a + infinitive", keywords: ["voy a vivir", "voy a"] },
          { point: "A reason with va a ser", keywords: ["va a ser"] },
        ],
        commonError: "Slipping out of the future: *En el futuro vivo en…* — you need *voy a vivir*.",
        difficulty: "challenge",
        guideRef: "future-home",
        hints: [
          "Plan the order: now → opinion → comparison → future → reason.",
          "Use a time phrase to signal the switch: *En el futuro…*",
          "Check every verb after *voy a / va a* is an infinitive.",
        ],
        strategy: "Use the time phrase",
      },
    ],
  },
  // =========================================================================
  {
    id: "donde-vivo-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "donde-vivo-p4-q01",
        question:
          "Write **two** Spanish sentences giving your own opinions about places:\n\n- Sentence 1: use *me encantan* or *me chiflan* with a **plural noun**.\n- Sentence 2: use *odio* or *prefiero* with a **plural noun**.",
        marks: 2,
        modelAnswer:
          "*Me encantan los parques de mi barrio. Sin embargo, odio las ciudades ruidosas.* (or: *Prefiero los pueblos tranquilos.*)\n\n(I love the parks in my neighbourhood. However, I hate noisy cities. / I prefer quiet villages.)",
        markScheme: [
          {
            point: "Correct plural verb me encantan / me chiflan followed by a plural noun (with los / las)",
            keywords: ["me encantan", "me chiflan", "los", "las"],
          },
          {
            point: "Correct yo form odio / prefiero (no -n added) followed by a plural noun",
            keywords: ["odio", "prefiero", "los", "las"],
          },
        ],
        commonError:
          "Adding *-n* to *odio* or *prefiero* before a plural noun (*odion / prefieren* for 'I'), or forgetting *-n* on *me encantan / me chiflan*.",
        difficulty: "warmup",
        guideRef: "opinion-phrases",
        hints: [
          "With *encantar* and *chiflar*, the verb agrees with the plural thing you like (so it ends in *-n*).",
          "*Odio* and *prefiero* are ordinary *yo* verbs — they always end in *-o*, even before a plural noun.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q02",
        question:
          "Write **three** short Spanish reasons starting with *porque* or *ya que* to describe a town on the coast. Use a **different verb** in each reason:\n\n- one with *está* (saying where it is)\n- one with *tiene* (saying what it has)\n- one with *es* + an agreeing adjective (saying what it is like)",
        marks: 3,
        modelAnswer:
          "1. *…porque está cerca del mar.* (or *…porque está en la costa.*)\n2. *…ya que tiene una playa muy bonita.*\n3. *…porque es muy tranquilo y limpio.* (or *…porque es animada* if describing *la ciudad*)\n\n(1. …because it is near the sea. 2. …since it has a very pretty beach. 3. …because it is very quiet and clean.)",
        markScheme: [
          {
            point: "Reason using porque / ya que + está + location phrase (e.g. en la costa, cerca del mar)",
            keywords: ["está", "esta", "en la costa", "cerca del", "cerca de"],
          },
          {
            point: "Reason using porque / ya que + tiene + noun (e.g. una playa, un parque, tiendas)",
            keywords: ["tiene", "playa", "parque", "tiendas", "polideportivo"],
          },
          {
            point: "Reason using porque / ya que + es + agreeing place adjective",
            keywords: ["es", "tranquilo", "tranquila", "bonito", "bonita", "limpio", "limpia", "seguro", "segura", "animado", "animada"],
          },
        ],
        commonError:
          "Using *es* for location (*porque es en la costa* instead of *está en la costa*), or writing *cerca de el mar* instead of contracting *de + el* to *del*.",
        difficulty: "warmup",
        guideRef: "justifying-opinions",
        hints: [
          "Match each job to its verb: location → *está*; possession → *tiene*; characteristic → *es* + adjective.",
          "Check *de + el = del* if you write *cerca del mar*, and match your adjective to *el pueblo* (masculine) or *la ciudad* (feminine).",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q03",
        question:
          "Answer all three parts about Spanish opinion openers:\n\n1. Explain in English the *que* rule comparing *Pienso que mi barrio es limpio* with *En mi opinión, mi barrio es limpio*.\n2. Explain in English why *mí* has a written accent in *Para mí, la costa es ideal*.\n3. Write one correct Spanish sentence of your own starting with *Creo que* or *Para mí,*.",
        marks: 3,
        modelAnswer:
          "1. After verb openers (*pienso que*, *creo que*) you **must** keep *que* ('that') — you cannot drop it as in English. After phrase openers (*en mi opinión,*, *para mí,*) you use a **comma** and **never** add *que*.\n2. *Mí* carries an accent to mean 'me' (pronoun after a preposition), separating it from *mi* without an accent, which means 'my'.\n3. *Creo que mi ciudad es muy segura.* (or *Para mí, el campo es demasiado tranquilo.*)",
        markScheme: [
          {
            point: "Explains pienso que / creo que must keep que, while en mi opinión / para mí take a comma and no que",
            keywords: ["que", "comma", "drop", "en mi opinión", "pienso que"],
          },
          {
            point: "Explains mí (with accent) means 'me' vs mi (no accent) meaning 'my'",
            keywords: ["me", "my", "accent", "mí", "mi"],
          },
          {
            point: "Accurate Spanish sentence starting with Creo que… or Para mí,…",
            keywords: ["creo que", "para mí"],
          },
        ],
        commonError:
          "Writing *En mi opinión que…*, dropping *que* after *creo*, or forgetting the accent on *mí* in *Para mí,*.",
        difficulty: "core",
        guideRef: "opinion-phrases",
        hints: [
          "In English you can say 'I think it is clean' without 'that'. Can Spanish drop *que* after *pienso / creo*?",
          "Compare *para mí* ('for me') with *mi barrio* ('my neighbourhood') — why does Spanish mark one with an accent?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q04",
        question:
          "Each of these three Spanish sentences contains **one** grammar mistake. Rewrite all three sentences completely and correctly:\n\n1. *Mi ciudad es cerca de la montaña.*\n2. *En mi pueblo hay nada que hacer.*\n3. *Las calles del centro son muy ruidoso.*",
        marks: 3,
        modelAnswer:
          "1. *Mi ciudad* **está** *cerca de la montaña.*\n2. *En mi pueblo* **no** *hay nada que hacer.*\n3. *Las calles del centro son muy* **ruidosas**.\n\n(1. My city is near the mountains. 2. In my village there is nothing to do. 3. The streets in the centre are very noisy.)",
        markScheme: [
          {
            point: "Sentence 1 uses está for location: Mi ciudad está cerca de la montaña.",
            keywords: ["mi ciudad está cerca de la montaña", "está cerca"],
          },
          {
            point: "Sentence 2 includes the double negative no before hay: En mi pueblo no hay nada que hacer.",
            keywords: ["no hay nada que hacer", "no hay nada"],
          },
          {
            point: "Sentence 3 agrees the adjective with feminine plural las calles: ruidosas.",
            keywords: ["ruidosas", "son muy ruidosas"],
          },
        ],
        commonError:
          "Leaving *es* for location in sentence 1, forgetting *no* in sentence 2, or writing *ruidosos* instead of feminine plural *ruidosas* for *las calles*.",
        difficulty: "core",
        guideRef: "justifying-opinions",
        hints: [
          "Sentence 1 gives a **location** (*near the mountains*) — which verb should replace *es*?",
          "Sentence 2 needs Spanish's double negative (*no … nada*).",
          "Sentence 3 describes *las calles* — check both gender and number on *ruidoso*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q05",
        question:
          "Read what your friend Diego says about where he lives, then report all of his opinions in **3 Spanish sentences** in the third person (*Diego / Él*):\n\n> *«Vivo en las afueras de Madrid. Pienso que mi barrio es muy seguro, pero prefiero vivir cerca del mar. Además, me encantan las playas del sur.»*",
        marks: 3,
        modelAnswer:
          "*Diego vive en las afueras de Madrid. Piensa que su barrio es muy seguro, pero prefiere vivir cerca del mar. Además, a Diego le encantan las playas del sur.*\n\n(Diego lives on the outskirts of Madrid. He thinks his neighbourhood is very safe, but he prefers living near the sea. Also, Diego loves the beaches in the south.)",
        markScheme: [
          {
            point: "Changes vivo to third-person vive: Diego / Él vive en las afueras de Madrid.",
            keywords: ["vive", "las afueras", "madrid"],
          },
          {
            point: "Changes pienso, mi and prefiero accurately: piensa que su barrio es muy seguro, pero prefiere vivir cerca del mar.",
            keywords: ["piensa que", "su barrio", "prefiere"],
          },
          {
            point: "Reports me encantan in third person with A + le + plural encantan: a Diego / a él le encantan las playas del sur.",
            keywords: ["a diego", "a él", "le encantan", "las playas"],
          },
        ],
        commonError:
          "Forgetting to change *mi barrio* to *su barrio*, losing the e→ie stem change (*pensa / prefere*), or dropping *a* before *Diego*.",
        difficulty: "core",
        guideRef: "others-opinions",
        hints: [
          "Shift every *yo* verb to *él*: *vivo → vive*, *pienso → piensa*, *prefiero → prefiere*.",
          "Don't forget the possessive *mi barrio* → *su barrio* ('his neighbourhood').",
          "For the final sentence, replace *me encantan* with *a Diego / a él + le + encantan* (keep *-n* for *las playas*!).",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q06",
        question:
          "Rewrite each comparison in Spanish from the **opposite point of view**, keeping the exact same meaning (watch adjective agreement!):\n\n1. *La ciudad es más ruidosa que el campo.* → Start with *El campo…*\n2. *El pueblo es menos animado que la ciudad.* → Start with *La ciudad…*\n3. *En la ciudad hay más tiendas que en el pueblo.* → Start with *En el pueblo…*\n4. *El transporte de la ciudad es mejor que el transporte del pueblo.* → Start with *El transporte del pueblo…*",
        marks: 4,
        modelAnswer:
          "1. *El campo es menos ruidoso que la ciudad.*\n2. *La ciudad es más animada que el pueblo.*\n3. *En el pueblo hay menos tiendas que en la ciudad.*\n4. *El transporte del pueblo es peor que el transporte de la ciudad.*",
        markScheme: [
          {
            point: "Sentence 1 flips más → menos and ruidosa → ruidoso (masculine for el campo)",
            keywords: ["el campo es menos ruidoso que la ciudad", "menos ruidoso que"],
          },
          {
            point: "Sentence 2 flips menos → más and animado → animada (feminine for la ciudad)",
            keywords: ["la ciudad es más animada que el pueblo", "más animada que", "mas animada que"],
          },
          {
            point: "Sentence 3 flips más tiendas → menos tiendas with hay … que",
            keywords: ["en el pueblo hay menos tiendas que en la ciudad", "hay menos tiendas que"],
          },
          {
            point: "Sentence 4 flips mejor → peor (never más malo)",
            keywords: ["es peor que", "peor que"],
          },
        ],
        commonError:
          "Keeping the original adjective gender after swapping subjects (*El campo es menos ruidosa* or *La ciudad es más animado*), or writing *más malo* instead of *peor*.",
        difficulty: "core",
        guideRef: "comparing-places",
        hints: [
          "A comparison is a see-saw: *más* flips to *menos*, *menos* flips to *más*, and *mejor* flips to *peor*.",
          "Whenever the first noun changes gender (*la ciudad ↔ el campo / el pueblo*), update the adjective ending to match the **new** subject.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q07",
        question:
          "Translate these four future-plan sentences into Spanish using *ir + a + infinitive* (and *me gustaría* in sentence 3):\n\n1. 'In ten years' time, I am not going to live in a noisy city.'\n2. 'One day, there are going to be more parks in my area.'\n3. 'When I'm older, I would like to buy a house with a garden.'\n4. 'Next year, we are going to live on an island.'",
        marks: 4,
        modelAnswer:
          "1. *Dentro de diez años, no voy a vivir en una ciudad ruidosa.*\n2. *Algún día, va a haber más parques en mi barrio.*\n3. *Cuando sea mayor, me gustaría comprar una casa con jardín.*\n4. *El año que viene, vamos a vivir en una isla.*",
        markScheme: [
          {
            point: "Sentence 1: Dentro de diez años + no voy a vivir + en una ciudad ruidosa",
            keywords: ["dentro de diez años", "no voy a vivir", "ciudad ruidosa"],
          },
          {
            point: "Sentence 2: Algún día + singular va a haber + más parques en mi barrio",
            keywords: ["algún día", "algun dia", "va a haber", "más parques", "mas parques"],
          },
          {
            point: "Sentence 3: Cuando sea mayor + me gustaría comprar + una casa con jardín",
            keywords: ["cuando sea mayor", "me gustaría comprar", "me gustaria comprar", "jardín", "jardin"],
          },
          {
            point: "Sentence 4: El año que viene + vamos a vivir + en una isla",
            keywords: ["el año que viene", "vamos a vivir", "una isla"],
          },
        ],
        commonError:
          "Writing *van a haber* instead of singular *va a haber*, putting *no* after *voy*, or adding *a* after *me gustaría* (*me gustaría a comprar*).",
        difficulty: "core",
        guideRef: "future-home",
        hints: [
          "Put *no* in front of *voy* in sentence 1, and agree *ruidosa* with *una ciudad*.",
          "In sentence 2, remember the future of *hay* is always singular: *va a haber*.",
          "In sentence 3, *cuando sea mayor* and *me gustaría* are fixed chunks, followed directly by the infinitive *comprar* (no *a*!).",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q08",
        question:
          "Read this message from your Spanish pen-pal, Carmen, and explain in **English** why her family cannot agree on where to live. Give the exact opinion and reason for each of the **four** family members mentioned:\n\n> *En casa nunca estamos de acuerdo. A mi madre le chifla nuestro piso en el centro de Valencia porque está cerca de su oficina y hay muchas tiendas. Mi padre dice que las calles son demasiado ruidosas y prefiere vivir en un pueblo del norte. A mis hermanos pequeños les gusta el barrio porque hay un polideportivo enorme, pero mi abuelo cree que vivir en el centro es demasiado caro y hay mucha contaminación.*",
        marks: 4,
        modelAnswer:
          "- **Mother:** She is crazy about / loves their flat in the centre of Valencia because it is near her office and there are lots of shops.\n- **Father:** He says the streets are too noisy and prefers to live in a village in the north.\n- **Younger brothers / siblings:** They like the neighbourhood because there is a huge sports centre.\n- **Grandfather:** He believes living in the centre is too expensive and there is a lot of pollution.",
        markScheme: [
          {
            point: "Mother loves the central flat because it is near her office and/or there are many shops",
            keywords: ["mother", "mum", "office", "shops", "loves", "crazy"],
          },
          {
            point: "Father says the streets are too noisy and prefers living in a northern village",
            keywords: ["father", "dad", "noisy", "village", "north"],
          },
          {
            point: "Younger brothers / siblings like the area because of the huge sports centre",
            keywords: ["brothers", "siblings", "sports centre", "sports center", "huge"],
          },
          {
            point: "Grandfather thinks living in the centre is too expensive and there is lots of pollution",
            keywords: ["grandfather", "grandad", "expensive", "pollution"],
          },
        ],
        commonError:
          "Mixing up who holds which complaint (attributing pollution or cost to the father instead of the grandfather) or mistranslating *polideportivo* ('sports centre') and *contaminación* ('pollution').",
        difficulty: "challenge",
        guideRef: "others-opinions",
        hints: [
          "Split the paragraph into four people: *mi madre*, *mi padre*, *mis hermanos pequeños* and *mi abuelo*.",
          "Check each justification carefully: *oficina*, *ruidosas*, *polideportivo enorme*, *caro*, *contaminación*.",
          "Make sure you include both what each person feels AND their reason.",
        ],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q09",
        question:
          "A Spanish friend is choosing between living on **la costa** (the coast) and living in **la montaña** (the mountains). Write a short advice message in Spanish (**5–6 sentences**) comparing both places and giving your recommendation. Include:\n\n- an opinion opener (*en mi opinión, / para mí, / pienso que / creo que*)\n- one comparison with *más … que* or *menos … que* (with accurate feminine adjective agreement)\n- one equal comparison with *tan … como*\n- one comparison of amounts (*hay más / menos* + noun + *que*)\n- a final recommendation using *prefiero* or *mejor*",
        marks: 5,
        modelAnswer:
          "*En mi opinión, los dos lugares tienen cosas buenas. La costa es más animada y más turística que la montaña, pero también es más ruidosa en verano. Sin embargo, para mí, la montaña es tan bonita como la costa y el aire es muy limpio. En la costa hay más tiendas y más restaurantes que en la montaña, mientras que en la montaña hay menos coches. Yo prefiero vivir en la costa porque hay mucho que hacer y el tiempo es mejor.*\n\n(In my opinion, both places have good things. The coast is livelier and more touristy than the mountains, but it's also noisier in summer. However, for me, the mountains are as pretty as the coast and the air is very clean. On the coast there are more shops and restaurants than in the mountains, whereas in the mountains there are fewer cars. I prefer to live on the coast because there is a lot to do and the weather is better.)",
        markScheme: [
          {
            point: "Accurate opinion opener (pienso que / creo que with que, or en mi opinión, / para mí, without que)",
            keywords: ["en mi opinión", "en mi opinion", "para mí", "para mi", "pienso que", "creo que"],
          },
          {
            point: "Accurate más / menos + adjective + que agreeing with feminine la costa / la montaña",
            keywords: ["más", "mas", "menos", "que", "animada", "tranquila", "ruidosa", "turística", "bonita", "cara"],
          },
          {
            point: "Accurate equal comparison using tan + adjective + como",
            keywords: ["tan", "como"],
          },
          {
            point: "Accurate comparison of amounts using hay más / menos + noun + que",
            keywords: ["hay más", "hay mas", "hay menos", "que"],
          },
          {
            point: "Clear final recommendation using prefiero or mejor (with a reason)",
            keywords: ["prefiero", "mejor", "porque", "ya que"],
          },
        ],
        commonError:
          "Writing *tan … que* instead of *tan … como*, leaving adjectives masculine after feminine *la costa / la montaña*, or writing *más bueno* instead of *mejor*.",
        difficulty: "challenge",
        guideRef: "comparing-places",
        hints: [
          "Remember BOTH *la costa* and *la montaña* are **feminine** — so adjectives describing them end in *-a* (*bonita, tranquila, animada, turística*).",
          "Keep the two frames separate: *más / menos … que*, but *tan … como*.",
          "For comparing amounts, use *En la costa hay más [plural noun] que en la montaña* (or *hay menos…*).",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "donde-vivo-p4-q10",
        question:
          "Write a mini-article in Spanish (**6–7 sentences**) titled ***Mi barrio hoy y mi casa del futuro*** for a school exchange magazine. Include all **six** bullet points:\n\n- where you live now and what type of home it is\n- a balanced present opinion using *pero* or *sin embargo*, justified with *porque / ya que*\n- what another member of your family thinks (using *a … le / les gusta(n)* or *piensa / dice / cree que*)\n- a comparison between your area and another place (*más / menos … que*, *tan … como* or *mejor / peor*)\n- where you are going to live in the future using a future time phrase (*algún día / dentro de diez años / cuando sea mayor*) + *voy a vivir / me gustaría vivir*\n- a future justification using *va a ser* or *va a haber*",
        marks: 6,
        modelAnswer:
          "*Ahora vivo en un piso moderno en Singapur, cerca del parque. Me gusta mucho mi barrio porque es muy seguro y limpio, pero a veces es demasiado ruidoso por el tráfico. A mi madre le encanta vivir aquí ya que hay muchas tiendas, aunque mi padre piensa que el piso es un poco pequeño. En mi opinión, Singapur es más moderno que un pueblo de España, pero un pueblo es más tranquilo. Cuando sea mayor, voy a vivir en la costa del sur de España y voy a comprar una casa con jardín. Creo que va a ser ideal porque va a haber menos contaminación y voy a estar cerca del mar.*\n\n(Now I live in a modern flat in Singapore, near the park. I really like my neighbourhood because it is very safe and clean, but sometimes it is too noisy because of the traffic. My mum loves living here since there are lots of shops, although my dad thinks the flat is a bit small. In my opinion, Singapore is more modern than a village in Spain, but a village is quieter. When I'm older, I'm going to live on the south coast of Spain and I'm going to buy a house with a garden. I think it's going to be ideal because there's going to be less pollution and I'll be near the sea.)",
        markScheme: [
          {
            point: "States where they live now and the type of home (vivo en un piso / una casa…)",
            keywords: ["vivo en", "piso", "casa", "condominio"],
          },
          {
            point: "Gives a balanced present opinion (pero / sin embargo / aunque) justified with porque / ya que",
            keywords: ["me gusta", "me encanta", "me chifla", "odio", "pero", "sin embargo", "porque", "ya que"],
          },
          {
            point: "Reports another family member's opinion accurately (a … le/les gusta(n) or piensa/dice/cree que)",
            keywords: ["a mi", "a mis", "le gusta", "le encanta", "les gusta", "les encanta", "piensa que", "dice que", "cree que"],
          },
          {
            point: "Includes an accurate comparison (más/menos … que, tan … como, or mejor/peor)",
            keywords: ["más", "mas", "menos", "tan", "como", "mejor", "peor", "que"],
          },
          {
            point: "States future plan with a future time phrase + voy a vivir / me gustaría vivir",
            keywords: ["en el futuro", "algún día", "algun dia", "dentro de", "cuando sea mayor", "voy a vivir", "me gustaría vivir", "me gustaria vivir"],
          },
          {
            point: "Gives a future justification using va a ser or va a haber",
            keywords: ["va a ser", "va a haber"],
          },
        ],
        commonError:
          "Staying in the present tense for the future section (*en el futuro vivo en…*), dropping *a* before a family member (*mi madre le encanta*), or writing plural *van a haber*.",
        difficulty: "challenge",
        guideRef: "future-home",
        hints: [
          "Draft one sentence per bullet point so nothing gets missed, then link them with *pero*, *sin embargo* and *además*.",
          "In your third-person sentence, double-check *A* + person + *le / les* and keep *que* after *piensa / dice / cree*.",
          "Check every future verb uses *ir + a + infinitive* (*voy a vivir*, *va a ser*, *va a haber* — always singular!).",
        ],
        strategy: "Use the time phrase",
      },
    ],
  },
];
