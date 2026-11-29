import type { Paper } from "../../types.ts";

// Practice Paper 3 for "Describing My Town & Extended Writing" (mi-ciudad).
// Sections: town-adjectives · pros-and-cons · connectives-and-intensifiers ·
//           extended-sentences · three-time-frames

/** Every combination of the given alternatives, joined by single spaces ("" = optional part). */
const combos = (...parts: string[][]): string[] =>
  parts.reduce<string[]>((acc, alts) => acc.flatMap((a) => alts.map((b) => (a && b ? a + " " + b : a || b))), [""]);

const PAELLA = [
  "vegetable paella",
  "a vegetable paella",
  "veggie paella",
  "a veggie paella",
  "vegetarian paella",
  "a vegetarian paella",
  "paella with vegetables",
  "a paella with vegetables",
  "some vegetable paella",
  "some veggie paella",
];

export const morePapers: Paper[] = [
  {
    id: "mi-ciudad-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "mi-ciudad-p3-q01",
        question: "Write the correct form of *limpio* (clean) to complete the sentence.\n\n    Las playas de Málaga son muy ___.",
        answer: { type: "text", accept: ["limpias"] },
        solution: ["*Las playas* → feminine **plural**.", "*limpio* → feminine *limpia* → plural **limpias**."],
        traps: [{ spec: { type: "text", accept: ["limpio", "limpia", "limpios"] }, feedback: "Check both gender AND number: *las playas* is feminine plural → *limpias*." }],
        commonError: "Making the adjective feminine but forgetting the plural *-s*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["*Las playas*: masculine or feminine? One or more than one?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q02",
        question: "Complete with the Spanish for 'too' (as in 'too noisy').\n\n    Mi ciudad es ___ ruidosa.",
        answer: { type: "text", accept: ["demasiado"] },
        solution: ["'Too' + adjective = *demasiado*.", "In front of an **adjective** it is an adverb, so it never changes → **demasiado** ruidosa."],
        traps: [
          { spec: { type: "text", accept: ["demasiada"] }, feedback: "Before an adjective, *demasiado* means 'too' and never changes: *demasiado ruidosa*. (It only agrees before a noun: *demasiada gente*.)" },
          { spec: { type: "text", accept: ["muy"] }, feedback: "*Muy* is 'very'. 'Too' (more than is good) is *demasiado*." },
        ],
        commonError: "Agreeing *demasiado* with the adjective (*demasiada ruidosa*).",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["Is the gap before a noun or an adjective? *Demasiado* only changes before a noun."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q03",
        question: "You're describing a day out you had. Write 'It was great' in Spanish.",
        answer: { type: "text", accept: ["fue genial", "fue estupendo", "fue fantástico", "fue increíble", "fue guay", "fue fenomenal"] },
        solution: ["'It was' about a finished event = preterite of *ser*: *fue*.", "'great' = *genial* → **Fue genial.**"],
        traps: [
          { spec: { type: "text", accept: ["es genial", "va a ser genial"] }, feedback: "That's present / future. The day out is over, so use the preterite: *fue genial*." },
          { spec: { type: "text", accept: ["fui genial"] }, feedback: "*Fui* is 'I was / I went'. 'It was' is *fue*." },
        ],
        commonError: "Writing *fui* (I went / I was) instead of *fue* (it was).",
        difficulty: "warmup",
        guideRef: "three-time-frames",
        hints: ["'It was' = the *él / ella* preterite of *ser* — the same form as 'he went'."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q04",
        question: "Translate into Spanish: 'because it is very lively' — you are talking about *el centro*.",
        answer: { type: "text", accept: ["porque es muy animado", "ya que es muy animado", "porque está muy animado", "ya que está muy animado"] },
        solution: ["'because' = *porque* (or *ya que*).", "*El centro* is masculine → *animado*.", "→ **porque es muy animado**."],
        traps: [
          { spec: { type: "text", accept: ["porque es muy animada", "ya que es muy animada"] }, feedback: "The adjective describes *el centro* (masculine), so → *animado*." },
          { spec: { type: "text", accept: ["por qué es muy animado"] }, feedback: "*¿Por qué?* (two words, accent) is the question 'why?'. 'Because' is one word: *porque*." },
        ],
        commonError: "Writing *por qué* (why?) for *porque* (because).",
        difficulty: "warmup",
        guideRef: "extended-sentences",
        hints: ["'Because' is one word with no accent. Then: *el centro* is masculine."],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q05",
        question: "Translate into Spanish: 'Singapore is a very clean and modern city.'",
        answer: {
          type: "text",
          accept: combos(["singapur es una ciudad"], ["muy limpia y moderna", "muy moderna y limpia", "muy limpia y muy moderna", "muy moderna y muy limpia"]),
        },
        solution: [
          "'Singapore' in Spanish = *Singapur*.",
          "Noun first, then adjectives: *una ciudad muy limpia y moderna*.",
          "Both adjectives agree with *ciudad* (feminine).",
          "→ **Singapur es una ciudad muy limpia y moderna.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["singapur es una muy limpia y moderna ciudad"] }, feedback: "English word order! The adjectives go after the noun: *una ciudad muy limpia y moderna*." },
          { spec: { type: "text", accept: combos(["singapur es una ciudad"], ["muy limpio y moderno", "muy limpia y moderno"]) }, feedback: "Both adjectives describe *ciudad* (feminine): *limpia*, *moderna*." },
          { spec: { type: "text", accept: combos(["singapore es una ciudad"], ["muy limpia y moderna", "muy moderna y limpia"]) }, feedback: "All correct except the name — in Spanish it's *Singapur*." },
        ],
        commonError: "Putting the adjectives before the noun as in English.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: ["Where do describing adjectives go in Spanish — before or after the noun?", "*Ciudad* is feminine. Do both adjectives match?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q06",
        question: "Translate into Spanish: 'It has about two hundred thousand inhabitants.' (You may write the number in words or figures.)",
        answer: {
          type: "text",
          accept: combos(["tiene"], ["unos", "aproximadamente", "alrededor de", "más o menos"], ["doscientos mil", "200.000", "200 000", "200000"], ["habitantes"]),
        },
        solution: [
          "A town 'has' inhabitants: *tener* → *tiene*.",
          "'about' = *unos* (or *aproximadamente*).",
          "200,000 = *doscientos mil* (one word *doscientos*; *mil* never takes an *-s*).",
          "→ **Tiene unos doscientos mil habitantes.**",
        ],
        traps: [
          { spec: { type: "text", accept: combos(["hay", "es"], ["unos"], ["doscientos mil"], ["habitantes"]) }, feedback: "The English says 'It has', so use *tener*: *tiene unos doscientos mil habitantes*. (*Hay* would be 'there are'; *es* doesn't work at all.)" },
          { spec: { type: "text", accept: combos(["tiene"], ["unos"], ["dos cientos mil", "doscientas mil", "doscientos miles"], ["habitantes"]) }, feedback: "Check the number: *doscientos* is one word, agrees with *habitantes* (masculine), and *mil* has no plural here." },
        ],
        commonError: "Writing *doscientos miles* — *mil* doesn't take an *-s* after a number.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: ["Which verb: is it 'it has' or 'there are'?", "'about' = *unos*. 200 = *doscientos*, 1,000 = *mil*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q07",
        question: "Translate into Spanish: 'The good thing about my town is that there are lots of shops.' (Use *ciudad* or *pueblo*.)",
        answer: {
          type: "text",
          accept: combos(["lo bueno de mi ciudad", "lo bueno de mi pueblo"], ["es que"], ["hay muchas tiendas", "tiene muchas tiendas"]),
        },
        solution: [
          "'The good thing about my town' = *Lo bueno de mi ciudad*.",
          "'is that there are' = *es que hay*.",
          "*La tienda* is feminine → *muchas tiendas*.",
          "→ **Lo bueno de mi ciudad es que hay muchas tiendas.**",
        ],
        traps: [
          { spec: { type: "text", accept: combos(["lo bueno de mi ciudad", "lo bueno de mi pueblo"], ["es que hay muchos tiendas"]) }, feedback: "*La tienda* is feminine, so 'lots of' = *muchas*." },
          { spec: { type: "text", accept: ["el bueno de mi ciudad es que hay muchas tiendas", "el bueno de mi pueblo es que hay muchas tiendas"] }, feedback: "'The good thing' is *lo bueno*, not *el bueno*." },
        ],
        commonError: "Forgetting *es que* — the structure is *Lo bueno… **es que** hay…*",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["Start with the chunk *Lo bueno de mi…*", "Then *es que hay* + 'lots of' + noun. What gender is *tienda*?"],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q08",
        question: "Translate into Spanish: 'My town is pretty, although it is small.' (Use *ciudad* or *pueblo*.)",
        answer: {
          type: "text",
          accept: [
            ...combos(["mi ciudad es"], ["bonita", "mona", "linda"], ["aunque es pequeña", "aunque pequeña"]),
            ...combos(["aunque es pequeña"], ["mi ciudad es"], ["bonita", "mona", "linda"]),
            ...combos(["aunque mi ciudad es pequeña es"], ["bonita", "mona", "linda"]),
            ...combos(["mi pueblo es"], ["bonito", "mono", "lindo"], ["aunque es pequeño", "aunque pequeño"]),
            ...combos(["aunque es pequeño"], ["mi pueblo es"], ["bonito", "mono", "lindo"]),
            ...combos(["aunque mi pueblo es pequeño es"], ["bonito", "mono", "lindo"]),
          ],
        },
        solution: [
          "'although' = *aunque* — no *pero* needed after it.",
          "Both adjectives agree with the noun: *ciudad → bonita, pequeña* / *pueblo → bonito, pequeño*.",
          "→ **Mi ciudad es bonita, aunque es pequeña.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["mi ciudad es bonita aunque es pequeño", "mi pueblo es bonito aunque es pequeña"] }, feedback: "The second adjective still describes the same town — make it agree: *ciudad → pequeña*, *pueblo → pequeño*." },
          { spec: { type: "text", accept: ["mi ciudad es bonita pero es pequeña", "mi pueblo es bonito pero es pequeño"] }, feedback: "*Pero* = but. The English says 'although' → *aunque*." },
        ],
        commonError: "Forgetting that the adjective after *aunque es…* still has to agree with the town.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Which connective means 'although'?", "The hidden subject of *es pequeña* is still your town — check the agreement."],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q09",
        question: "Translate into English: *El fin de semana pasado comí paella de verduras.*",
        answer: {
          type: "text",
          accept: [...combos(["last weekend"], ["i"], ["ate", "had"], PAELLA), ...combos(["i"], ["ate", "had"], PAELLA, ["last weekend"])],
        },
        solution: ["*El fin de semana pasado* = last weekend.", "*Comí* = *com-* + *-í* → I ate (preterite).", "*paella de verduras* = vegetable paella.", "→ **Last weekend I ate vegetable paella.**"],
        traps: [
          { spec: { type: "text", accept: combos(["last weekend i"], ["eat", "am going to eat", "will eat"], ["vegetable paella", "a vegetable paella"]) }, feedback: "*Comí* has the past ending *-í*: 'I ate'." },
          { spec: { type: "text", accept: combos(["this weekend i", "next weekend i"], ["ate", "had"], ["vegetable paella", "a vegetable paella"]) }, feedback: "*Pasado* = last (past). *El fin de semana pasado* = last weekend." },
        ],
        commonError: "Translating *comí* as 'I eat' — the accented *-í* ending marks the past.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: ["Find the time phrase first: what does *pasado* tell you?", "*Comí* comes from *comer*. Which tense is the *-í* ending?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "mi-ciudad-p3-q10",
        question: "Explain in English the difference between *porque* and *por eso*. Then write one correct Spanish sentence about your town using each.",
        marks: 3,
        modelAnswer:
          "*Porque* means 'because': it comes **before the reason (the cause)**. *Por eso* means 'that's why / so': it comes **before the result**.\n\n    Voy al colegio en metro porque hay mucho tráfico.\n    Hay mucho tráfico; por eso voy al colegio en metro.\n\nBoth sentences give the same information, but the cause and the result swap places.",
        markScheme: [
          { point: "porque = because: it introduces the reason / cause", keywords: ["because", "reason", "cause"] },
          { point: "por eso = that's why / so: it introduces the result / consequence", keywords: ["that's why", "that is why", " so ", "therefore", "result", "consequence"] },
          { point: "A correct Spanish example sentence with each", keywords: ["porque", "por eso"] },
        ],
        commonError: "Writing *por eso* + the reason (*Voy en metro por eso hay tráfico*) — *por eso* must be followed by the result.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Translate each one literally: *porque* = because; *por eso* = for that.",
          "In 'I go by metro because there's traffic', which half is the cause? Now say it the other way round with 'that's why'.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "mi-ciudad-p3-q11",
        question:
          "Compare Singapore with a small village in Spain in 4 sentences. Include: one sentence describing each place (watch the agreement — *la ciudad* vs *el pueblo*), a *lo bueno / lo malo* point, and a sentence with *aunque*.",
        marks: 4,
        modelAnswer:
          "*Singapur es una ciudad enorme, moderna y muy limpia. En cambio, el pueblo de mis abuelos, en Andalucía, es pequeño, histórico y muy tranquilo. Lo bueno de Singapur es que hay muchísimas cosas que hacer, pero lo malo es que hay demasiada gente. Aunque el pueblo es un poco aburrido para los jóvenes, me encanta porque el aire es limpio.*\n\n(Singapore is a huge, modern and very clean city. On the other hand, my grandparents' village, in Andalusia, is small, historic and very quiet. The good thing about Singapore is that there are loads of things to do, but the bad thing is that there are too many people. Although the village is a bit boring for young people, I love it because the air is clean.)",
        markScheme: [
          { point: "The city described with feminine agreement (una ciudad moderna / limpia…)", keywords: ["moderna", "limpia", "animada", "ruidosa", "histórica", "historica", "enorme", "grande"] },
          { point: "The village described with masculine agreement (el pueblo es pequeño / tranquilo…)", keywords: ["pequeño", "pequeno", "tranquilo", "histórico", "historico", "antiguo", "bonito"] },
          { point: "A pro or con with lo bueno / lo malo / lo mejor / lo peor", keywords: ["lo bueno", "lo malo", "lo mejor", "lo peor"] },
          { point: "A correct sentence with aunque (and no extra pero)", keywords: ["aunque"] },
        ],
        commonError: "Describing the village with feminine adjectives copied from the city sentence (*el pueblo es pequeña*).",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Sentence 1: *Singapur es una ciudad…* + feminine adjectives.",
          "Sentence 2: *El pueblo es…* + masculine adjectives. *En cambio* (on the other hand) is a nice link.",
          "Sentences 3–4: *Lo bueno / lo malo de… es que…* and *Aunque…, …*",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-ciudad-p3-q12",
        question:
          "Every sentence in this paragraph starts the same way:\n\n    Mi ciudad es grande. Mi ciudad es moderna. Mi ciudad tiene un parque. Mi ciudad es aburrida los domingos.\n\nRewrite it in 2–3 sentences so that no two sentences start the same way, *mi ciudad* appears at most once, and you use at least two connectives.",
        marks: 3,
        modelAnswer:
          "*Vivo en una ciudad grande y moderna. Además, tiene un parque enorme donde juego al fútbol con mis amigos. Sin embargo, los domingos es bastante aburrida porque no hay mucho que hacer.*\n\n(I live in a big, modern city. What's more, it has a huge park where I play football with my friends. However, on Sundays it's quite boring because there isn't much to do.)",
        markScheme: [
          { point: "Two adjectives combined in one phrase with agreement (una ciudad grande y moderna)", keywords: ["grande y moderna", "moderna y grande", "una ciudad grande", "una ciudad moderna"] },
          { point: "Varied sentence starts (e.g. Vivo en…, Además…, Los domingos…)", keywords: ["vivo en", "además", "ademas", "los domingos", "sin embargo", "también", "tambien"] },
          { point: "At least two connectives used logically", keywords: ["además", "ademas", "sin embargo", "pero", "aunque", "porque", "por eso"] },
        ],
        commonError: "Dropping *mi ciudad* but forgetting the adjectives still need to agree with it (*es aburrido*).",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Merge the first two sentences: *Vivo en una ciudad…* + both adjectives.",
          "Start the next sentence with a connective (*Además, …*) and drop *mi ciudad* — the verb *tiene* already tells you the subject.",
          "Start the last one with the time phrase or *Sin embargo*, and add a reason with *porque*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q13",
        question: "Translate into Spanish: 'The worst thing is that there is so much pollution.'",
        answer: { type: "text", accept: ["lo peor es que hay tanta contaminación"] },
        solution: [
          "'The worst thing' = *lo peor*; 'is that there is' = *es que hay*.",
          "'so much' before a **noun** = *tanto/a*, agreeing with it.",
          "*La contaminación* is feminine → **tanta**.",
          "→ **Lo peor es que hay tanta contaminación.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["lo peor es que hay tan contaminación"] }, feedback: "*Tan* only goes before adjectives (*tan bonita*). Before a noun, use *tanto/a*: *tanta contaminación*." },
          { spec: { type: "text", accept: ["lo peor es que hay tanto contaminación"] }, feedback: "Right word — now make it agree: *contaminación* is feminine → *tanta*." },
          { spec: { type: "text", accept: ["lo peor es que hay demasiada contaminación", "lo peor es que hay mucha contaminación"] }, feedback: "Good Spanish, but it says 'too much' / 'a lot of'. 'So much' is *tanta*." },
          { spec: { type: "text", accept: ["lo malo es que hay tanta contaminación"] }, feedback: "*Lo malo* is 'the bad thing'. 'The worst thing' = *lo peor*." },
        ],
        commonError: "Using *tan* before a noun — *tan* is for adjectives, *tanto/a/os/as* for nouns.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Start with the chunk for 'the worst thing is that there is…'.",
          "'So' + adjective = *tan*. But 'so much' + noun is different — it behaves like *mucho*.",
          "*Tanto* agrees with the noun. What gender is *contaminación*?",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "mi-ciudad-p3-q14",
        question: "Translate into English:\n\n    Aunque hace mucho calor, me encanta vivir en Singapur porque hay muchísimas cosas que hacer.",
        answer: {
          type: "text",
          accept: combos(
            ["although", "even though", "though"],
            ["it is", "it's"],
            ["very hot", "really hot"],
            ["i love", "i really love"],
            ["living", "to live"],
            ["in singapore"],
            ["because", "as", "since"],
            ["there are"],
            ["loads of", "lots of", "so many", "a lot of", "plenty of", "tons of", "lots and lots of"],
            ["things to do"],
          ),
        },
        solution: [
          "*Aunque* = although; *hace mucho calor* = it's very hot (weather: literally 'it makes a lot of heat').",
          "*me encanta vivir en Singapur* = I love living in Singapore.",
          "*porque hay muchísimas cosas que hacer* = because there are loads of things to do (*-ísimas* = 'really a lot').",
          "→ **Although it's very hot, I love living in Singapore because there are loads of things to do.**",
        ],
        traps: [
          {
            spec: { type: "text", accept: combos(["although", "even though"], ["it is", "it's"], ["very cold", "really cold"], ["i love living in singapore because there are"], ["lots of", "loads of"], ["things to do"]) },
            feedback: "*Calor* = heat, so *hace calor* = it's hot. 'Cold' is *frío*.",
          },
          {
            spec: { type: "text", accept: combos(["although it makes"], ["a lot of heat", "lots of heat", "much heat"], ["i love living in singapore because there are"], ["lots of", "loads of"], ["things to do"]) },
            feedback: "*Hace calor* is a weather expression — in English just say 'it's (very) hot'.",
          },
        ],
        commonError: "Translating *hace mucho calor* word for word ('it makes a lot of heat').",
        difficulty: "challenge",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Split the sentence at the connectives: *Aunque… / me encanta… / porque…*",
          "*Hace calor* is a weather phrase. How do we say it in English?",
          "*Muchísimas* is *muchas* turned up to the max — 'loads of / so many'.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "mi-ciudad-p3-q15",
        question:
          "Rewrite this paragraph in the past (preterite), starting with *El sábado pasado…*\n\n    Los sábados voy al mercado con mi madre. Compramos fruta y verduras. Luego como churros en una cafetería. Es muy divertido.",
        marks: 4,
        modelAnswer:
          "*El sábado pasado fui al mercado con mi madre. Compramos fruta y verduras. Luego comí churros en una cafetería. Fue muy divertido.*\n\n(Last Saturday I went to the market with my mother. We bought fruit and vegetables. Then I ate churros in a café. It was great fun.)",
        markScheme: [
          { point: "voy → fui (irregular preterite of ir)", keywords: ["fui al mercado", "fui"] },
          { point: "compramos stays the same — the nosotros form of -ar verbs is identical in present and preterite", keywords: ["compramos"] },
          { point: "como → comí (regular -er preterite, accent on -í)", keywords: ["comí", "comi"] },
          { point: "Es muy divertido → Fue muy divertido", keywords: ["fue muy divertido", "fue"] },
        ],
        commonError: "Changing *compramos* to something like *compraron* or *compramé* — for *nosotros*, *-ar* verbs look the same in the present and the preterite.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Underline the four verbs. Who is the subject of each one?",
          "*Voy → ?* (irregular); *como → ?* (regular *-er*: *-í*); *es → ?* (irregular, 'it was').",
          "Look closely at *compramos*: what is the *nosotros* preterite of *comprar*? Compare it with the present.",
        ],
        strategy: "Find the infinitive",
      },
    ],
  },
  {
    id: "mi-ciudad-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "mi-ciudad-p4-q01",
        question:
          "Explain in English why **está situada** is used in this sentence (cover BOTH the choice of verb and the ending of *situada*):\n\n    Mi ciudad está situada en el este de España.",
        marks: 2,
        modelAnswer:
          "Spanish always uses **estar** (never *ser*) to say where a place is located, so 'it is' must be *está*. *Situado* acts like an adjective and agrees with the noun it describes: *la ciudad* is feminine singular, so it becomes **situada**.",
        markScheme: [
          {
            point: "Location always uses estar (never ser), so 'it is' is está",
            keywords: ["estar", "location", "where", "ser"],
          },
          {
            point: "Situado behaves like an adjective and agrees with la ciudad (feminine singular → situada)",
            keywords: ["situada", "feminine", "agrees", "agree", "ciudad"],
          },
        ],
        commonError: "Saying *es situada* because a city's location is permanent — in Spanish, location is ALWAYS *estar*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: [
          "Think about the two verbs for 'to be' (*ser* vs *estar*) — which one is always used for location?",
          "What gender is *la ciudad*, and how does that affect *situado*?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q02",
        question:
          "Explain in English when **y** ('and') changes to **e** in Spanish. Then write ONE correct Spanish sentence describing a town that uses **e** accurately.",
        marks: 2,
        modelAnswer:
          "*Y* changes to **e** before a word starting with an 'ee' sound (*i-* or *hi-*, since *h* is silent) to avoid two 'ee' sounds running together.\n\n    Mi ciudad es moderna e histórica.\n\n(My city is modern and historic.)",
        markScheme: [
          {
            point: "y changes to e before a word starting with an 'ee' sound (i- or hi-)",
            keywords: ["i-", "hi-", "ee", "sound", "before"],
          },
          {
            point: "A correct Spanish sentence describing a town using e + histórica/o, interesante, industrial or impresionante",
            keywords: [
              "e histórica",
              "e historica",
              "e histórico",
              "e historico",
              "e interesante",
              "e industrial",
              "e impresionante",
            ],
          },
        ],
        commonError: "Forgetting that *h* is silent in Spanish and writing *moderna y histórica* instead of *moderna e histórica*.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Say *moderna y histórica* aloud — what sound do *y* and *hi-* both make?",
          "Pick an adjective starting with *i-* or *hi-* (*histórica, interesante, industrial, impresionante*) and check its agreement.",
        ],
        strategy: "Say it aloud",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q03",
        question:
          "Translate this short profile of **Madrid** into Spanish:\n\n    Madrid is a big and lively city. It is located in the centre of Spain. It has about three million inhabitants.",
        marks: 3,
        modelAnswer:
          "*Madrid es una ciudad grande y animada. Está situada en el centro de España. Tiene unos tres millones de habitantes.*\n\n(Check: *grande* stays *-e*, *animada* and *situada* agree with *la ciudad*, location uses *está*, and *millones* is followed by *de*.)",
        markScheme: [
          {
            point: "Madrid es una ciudad grande y animada (noun before adjectives, feminine agreement)",
            keywords: ["ciudad grande", "animada"],
          },
          {
            point: "Está (situada) en el centro de España (estar for location + feminine situada if included)",
            keywords: ["está", "esta", "centro"],
          },
          {
            point: "Tiene unos tres millones de habitantes (tener + unos + millones de)",
            keywords: ["millones de habitantes", "tiene"],
          },
        ],
        commonError: "Leaving out *de* after *millones* (*tres millones habitantes*) or using *es* instead of *está* for location.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Sentence 1: put *una ciudad* first, then both adjectives after it. Does *grande* change for feminine?",
          "Sentence 2: location uses *estar*, and *situado/a* agrees with *ciudad*.",
          "Sentence 3: population uses *tener* (*tiene*), 'about' = *unos*, and *millones* needs *de* before *habitantes*.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q04",
        question:
          "Each of these three sentences about a neighbourhood contains ONE grammar mistake:\n\n    1. El mejor de mi barrio es que hay una playa limpia.\n    2. Lo malo es que hay demasiado gente los domingos.\n    3. Me gustaría que hay un polideportivo cerca de mi casa.\n\nRewrite all three sentences accurately in Spanish.",
        marks: 3,
        modelAnswer:
          "1. *Lo mejor de mi barrio es que hay una playa limpia.*\n2. *Lo malo es que hay demasiada gente los domingos.*\n3. *Me gustaría que hubiera un polideportivo cerca de mi casa.*",
        markScheme: [
          {
            point: "Sentence 1 fixed: El mejor → Lo mejor (neuter lo for 'the best thing')",
            keywords: ["lo mejor"],
          },
          {
            point: "Sentence 2 fixed: demasiado gente → demasiada gente (la gente is feminine singular)",
            keywords: ["demasiada gente"],
          },
          {
            point: "Sentence 3 fixed: Me gustaría que hay → Me gustaría que hubiera (fixed chunk)",
            keywords: ["me gustaría que hubiera", "me gustaria que hubiera", "hubiera"],
          },
        ],
        commonError: "Changing *me gustaría que hubiera* to *me gustaría que hay* or treating *la gente* as masculine/plural.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Sentence 1: 'the best thing' (no noun after it) does not use *el*.",
          "Sentence 2: *demasiado* before a noun agrees with it — what gender and number is *la gente*?",
          "Sentence 3: check the exact fixed chunk for 'I'd like there to be…'.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q05",
        question:
          "Explain in English the difference between using **demasiado** before an adjective and using **demasiado** before a noun. Then write ONE Spanish sentence about a town that uses both accurately.",
        marks: 3,
        modelAnswer:
          "Before an **adjective**, *demasiado* means 'too' and acts as an adverb, so it **never changes** (*demasiado ruidosa*, *demasiado sucias*). Before a **noun**, *demasiado/a/os/as* means 'too much / too many' and **agrees** in gender and number with the noun (*demasiado tráfico*, *demasiada basura*, *demasiados coches*).\n\n    Mi ciudad es demasiado ruidosa porque hay demasiados coches en el centro.\n\n(My city is too noisy because there are too many cars in the centre.)",
        markScheme: [
          {
            point: "Before an adjective, demasiado means 'too' and never changes form",
            keywords: ["adjective", "never changes", "does not change", "doesn't change", "fixed", "adverb"],
          },
          {
            point: "Before a noun, demasiado/a/os/as means 'too much/many' and agrees in gender and number",
            keywords: ["noun", "agrees", "agree", "gender", "number"],
          },
          {
            point: "A correct Spanish sentence using invariant demasiado + adjective AND agreeing demasiado/a/os/as + noun",
            keywords: ["demasiado", "demasiada", "demasiados", "demasiadas"],
          },
        ],
        commonError: "Making *demasiado* agree with a feminine adjective (*demasiada ruidosa*) or leaving it masculine before a feminine/plural noun (*demasiado basura*).",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Compare *una ciudad demasiado ruidosa* with *hay demasiada basura* — which one changes ending?",
          "Link your example with *porque* or *ya que*: describe the town (adjective) and name the problem (noun).",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q06",
        question:
          "Upgrade this 3-word sentence into ONE extended sentence using the full 6-block formula:\n\n    Voy al centro.\n\nInclude: a time phrase, a detail (who with / how), an opinion, a reason with an intensifier, and a connective + contrast.",
        marks: 4,
        modelAnswer:
          "*Los fines de semana voy al centro en metro con mis amigos y me encanta porque es muy animado; sin embargo, a veces hay demasiada gente.*\n\n(At weekends I go into the centre by metro with my friends and I love it because it is very lively; however, sometimes there are too many people.)",
        markScheme: [
          {
            point: "Time phrase + accurate core verb voy al centro + detail (who with / transport)",
            keywords: [
              "los sábados",
              "los sabados",
              "los domingos",
              "los fines de semana",
              "normalmente",
              "a menudo",
              "voy al centro",
            ],
          },
          {
            point: "Clear opinion included (me encanta / me gusta / en mi opinión)",
            keywords: ["me encanta", "me gusta", "en mi opinión", "en mi opinion", "prefiero"],
          },
          {
            point: "Reason with an intensifier (porque / ya que + muy / bastante / realmente / demasiado)",
            keywords: ["porque", "ya que"],
          },
          {
            point: "Connective + contrast clause (sin embargo / aunque / pero)",
            keywords: ["sin embargo", "aunque", "pero"],
          },
        ],
        commonError: "Writing *voy a el centro* instead of *voy al centro*, or forgetting that *el centro* is masculine when choosing an adjective (*muy animado*, not *animada*).",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Keep the core *voy al centro* intact, then add one block at a time: when? who with or how?",
          "Add an opinion (*y me encanta*) and a reason with an intensifier (*porque es bastante…* — remember *el centro* is masculine).",
          "Finish with a contrast: *; sin embargo, …* or *, aunque …* (never *aunque… pero…*).",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q07",
        question:
          "Translate this three-time-frame mini-diary into Spanish. Check every verb ending and written accent:\n\n    1. Yesterday there was a concert in the square and I ate churros.\n    2. Normally I go to the park with my friends because it is very quiet.\n    3. Next Saturday we are going to visit the museum — it's going to be great!",
        marks: 4,
        modelAnswer:
          "1. *Ayer hubo un concierto en la plaza y comí churros.*\n2. *Normalmente voy al parque con mis amigos porque es muy tranquilo.*\n3. *El sábado que viene vamos a visitar el museo: ¡va a ser genial!*",
        markScheme: [
          {
            point: "Past sentence uses hubo (there was) and comí (I ate, with accent)",
            keywords: ["hubo", "comí", "comi"],
          },
          {
            point: "Present sentence uses Normalmente voy al parque + porque es muy tranquilo (masculine)",
            keywords: ["normalmente", "voy al parque", "tranquilo"],
          },
          {
            point: "Future nosotros form: El sábado que viene vamos a visitar el museo",
            keywords: ["vamos a visitar"],
          },
          {
            point: "Future opinion: va a ser genial (or estupendo / increíble)",
            keywords: ["va a ser"],
          },
        ],
        commonError: "Dropping the accent on *comí*, writing *voy a visitar* ('I') instead of *vamos a visitar* ('we'), or missing the *a* in *vamos a visitar / va a ser*.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "Sentence 1: 'there was' (one-off event) = *hubo*; 'I ate' = regular *-er* preterite *comí*.",
          "Sentence 2: *a + el = al* (*al parque*), and *el parque* is masculine (*tranquilo*).",
          "Sentence 3: 'we are going to visit' = *vamos a visitar*; 'it's going to be' = *va a ser*.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q08",
        question:
          "Write a short speech (4–5 sentences) in Spanish to your local council (*el ayuntamiento*) about improving your town. Include:\n\n- one positive using *Lo mejor de mi ciudad/pueblo es…*\n- two problems using *hay* + agreeing quantity words (*mucho/a, demasiado/a/os/as, pocas*)\n- the double negative *no hay nada para los jóvenes*\n- a wish for change using the fixed chunk *Me gustaría que hubiera…*",
        marks: 4,
        modelAnswer:
          "*Buenos días. Lo mejor de mi ciudad es que es bastante limpia y tiene un parque precioso cerca del centro. Sin embargo, lo malo es que hay demasiado tráfico y mucha contaminación en las calles principales. Además, no hay nada para los jóvenes en mi barrio y hay pocas zonas verdes en el norte. Por eso, me gustaría que hubiera un polideportivo moderno y más parques.*\n\n(Good morning. The best thing about my city is that it is quite clean and has a beautiful park near the centre. However, the bad thing is that there is too much traffic and a lot of pollution on the main streets. In addition, there is nothing for young people in my neighbourhood and there are few green spaces in the north. That's why I would like there to be a modern sports centre and more parks.)",
        markScheme: [
          {
            point: "Positive feature introduced accurately with Lo mejor de mi ciudad/pueblo es (que)…",
            keywords: ["lo mejor"],
          },
          {
            point: "Two town problems named with accurate agreement on mucho/a, demasiado/a/os/as or pocas",
            keywords: [
              "tráfico",
              "trafico",
              "contaminación",
              "contaminacion",
              "basura",
              "ruido",
              "coches",
              "turistas",
              "zonas verdes",
              "gente",
            ],
          },
          {
            point: "Double negative used accurately: no hay nada para los jóvenes",
            keywords: ["no hay nada"],
          },
          {
            point: "Wish stated using the exact fixed chunk me gustaría que hubiera…",
            keywords: ["me gustaría que hubiera", "me gustaria que hubiera", "hubiera"],
          },
        ],
        commonError: "Writing *Hay nada para los jóvenes* (forgetting *no*) or altering the fixed chunk to *me gustaría que hay*.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Open with *Lo mejor de mi ciudad es que…* (followed by a verb) or *Lo mejor de mi ciudad es…* (followed by a noun).",
          "Check gender for every problem noun: *el tráfico / el ruido / los coches* (m) vs *la contaminación / la basura / la gente / las zonas verdes* (f).",
          "Remember Spanish needs BOTH *no* and *nada*: *no hay nada para los jóvenes*. Copy *me gustaría que hubiera…* without changing a letter.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q09",
        question:
          "Read this flawed draft by a student:\n\n    Mi ciudad es muy limpio y es muy moderna y es en la costa. Hay muy tráfico en el centro, porque voy al colegio en metro. Me encanta mi ciudad porque es bonita, aunque pero es un poco ruidoso.\n\nRewrite the whole paragraph in clean, accurate Spanish, fixing ALL **four** types of mistake (gender/location verb, *muy* vs *mucho*, cause/result connective, and *aunque* + agreement).",
        marks: 4,
        modelAnswer:
          "*Mi ciudad es muy limpia y moderna; además, está situada en la costa. Hay mucho tráfico en el centro; por eso voy al colegio en metro. Me encanta mi ciudad porque es bonita, aunque es un poco ruidosa.*\n\n(My city is very clean and modern; what's more, it is located on the coast. There is a lot of traffic in the centre; that's why I go to school by metro. I love my city because it is pretty, although it is a bit noisy.)",
        markScheme: [
          {
            point: "Fixes gender (limpia) and uses estar for location (está / está situada en la costa)",
            keywords: ["limpia", "está", "esta"],
          },
          {
            point: "Replaces muy tráfico with mucho tráfico (or demasiado tráfico)",
            keywords: ["mucho tráfico", "mucho trafico", "demasiado tráfico", "demasiado trafico"],
          },
          {
            point: "Replaces porque with a result connective (por eso or así que)",
            keywords: ["por eso", "así que", "asi que"],
          },
          {
            point: "Removes the extra pero after aunque and makes ruidosa feminine",
            keywords: ["aunque", "ruidosa"],
          },
        ],
        commonError: "Fixing *aunque pero* by deleting *pero* but forgetting to change *ruidoso* to *ruidosa* to match *la ciudad*.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Sentence 1: check agreement with *la ciudad* (*limpio → ?*) and which verb expresses location (*es → ?*). Can you also cut the chained *y… y…*?",
          "Sentence 2: *tráfico* is a noun (so not *muy*), and going by metro is the **result** of the traffic (so not *porque*).",
          "Sentence 3: *aunque* already contrasts — remove *pero*, then check the gender of *ruidoso*.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "mi-ciudad-p4-q10",
        question:
          "Write a 60–80 word blog post in Spanish titled **Un lugar especial** (A special place) about a real or imagined town, moving across **all three time frames**. Include:\n\n- where it is located and two agreeing adjectives (present)\n- a balanced view (*lo bueno / lo malo*) plus at least two varied connectives\n- two activities from a past visit (preterite) + a past opinion (*fue…*)\n- a future plan (*voy a / vamos a* + infinitive) + a future opinion (*va a ser…*)",
        marks: 5,
        modelAnswer:
          "*Un lugar especial: Granada. Granada es una ciudad histórica y preciosa que está situada en el sur de España, cerca de las montañas. Lo bueno es que el casco antiguo es impresionante; sin embargo, en verano hace demasiado calor y hay tantos turistas. El año pasado fui allí con mi familia. Visité la Alhambra y comí tapas en una plaza animada. ¡Fue increíble! El verano que viene voy a volver con mis amigos porque quiero ver más museos. ¡Va a ser genial!*\n\n(A special place: Granada. Granada is a historic and beautiful city located in the south of Spain, near the mountains. The good thing is that the old town is impressive; however, in summer it is too hot and there are so many tourists. Last year I went there with my family. I visited the Alhambra and ate tapas in a lively square. It was incredible! Next summer I am going to go back with my friends because I want to see more museums. It is going to be great!)",
        markScheme: [
          {
            point: "Present description with estar for location and two accurately agreeing adjectives",
            keywords: ["está", "esta", "situada", "situado", "ciudad", "pueblo"],
          },
          {
            point: "Balanced view with lo bueno/malo/mejor/peor and at least two varied connectives",
            keywords: ["lo bueno", "lo malo", "lo mejor", "lo peor"],
          },
          {
            point: "Past time signpost + at least two accurate preterite verbs (with accents on regular yo forms)",
            keywords: ["fui", "fuimos", "visité", "comí", "compré", "vi", "hice", "hubo"],
          },
          {
            point: "Future time signpost + accurate ir a + infinitive",
            keywords: ["voy a", "vamos a"],
          },
          {
            point: "Opinions given in at least two tenses (past fue… and future va a ser…)",
            keywords: ["fue", "va a ser"],
          },
        ],
        commonError: "Putting a past verb after a future signpost (or vice versa), or omitting the accents on regular preterites like *visité, comí, compré*.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Plan three mini-sections with clear signposts: present (*Es / Está / Lo bueno…*), past (*El verano pasado fui…*), future (*El año que viene voy a…*).",
          "Check regular *yo* preterite accents (*visité, comí, compré*) vs irregulars with no accent (*fui, vi, hice*).",
          "Show off opinions across time: *¡Fue genial!* in the past and *¡Va a ser increíble!* in the future.",
        ],
        strategy: "Use the time phrase",
      },
    ],
  },
];
