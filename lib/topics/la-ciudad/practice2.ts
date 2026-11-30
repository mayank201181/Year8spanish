import type { Paper } from "../../types.ts";

// Same town map as the MCQ papers: you start at the bottom facing up the main street.
const MAP_TOWN = `<svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Town map. You start at the bottom of the main street, facing up it. On the first street: la biblioteca at the left end, el cine at the right end. On the second street: el museo at the left end, la piscina at the right end. At the end of the main street: la plaza mayor."><rect x="0" y="0" width="420" height="300" fill="#ffffff"/><rect x="105" y="190" width="210" height="30" fill="#e2e8f0"/><rect x="105" y="100" width="210" height="30" fill="#e2e8f0"/><rect x="190" y="45" width="40" height="255" fill="#e2e8f0"/><rect x="130" y="5" width="160" height="40" rx="6" fill="#fde68a" stroke="#334155"/><text x="210" y="30" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#1f2937">la plaza mayor</text><rect x="5" y="180" width="100" height="50" rx="6" fill="#c7d2fe" stroke="#334155"/><text x="55" y="209" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">la biblioteca</text><rect x="315" y="180" width="100" height="50" rx="6" fill="#fecaca" stroke="#334155"/><text x="365" y="209" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">el cine</text><rect x="5" y="90" width="100" height="50" rx="6" fill="#bbf7d0" stroke="#334155"/><text x="55" y="119" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">el museo</text><rect x="315" y="90" width="100" height="50" rx="6" fill="#bae6fd" stroke="#334155"/><text x="365" y="119" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">la piscina</text><text x="148" y="209" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#334155">1.ª calle</text><text x="148" y="119" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#334155">2.ª calle</text><circle cx="210" cy="280" r="7" fill="#1f2937"/><line x1="210" y1="270" x2="210" y2="248" stroke="#1f2937" stroke-width="2"/><polygon points="210,238 204,250 216,250" fill="#1f2937"/><text x="226" y="284" font-family="sans-serif" font-size="12" fill="#1f2937">Estás aquí</text></svg>`;

export const morePapers: Paper[] = [
  {
    id: "la-ciudad-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "la-ciudad-p3-q01",
        question: "Write in Spanish, with the article: 'the market'.",
        answer: { type: "text", accept: ["el mercado"] },
        solution: ["'Market' = *mercado* (think 'merchant'), masculine → **el mercado**."],
        traps: [
          { spec: { type: "text", accept: ["el supermercado"] }, feedback: "That's the supermarket. The ordinary market is *el mercado*." },
          { spec: { type: "text", accept: ["la mercado"] }, feedback: "*Mercado* ends in *-o* and is masculine: *el mercado*." },
        ],
        difficulty: "warmup",
        guideRef: "places-in-town",
        hints: ["Think of the English word 'merchant'. It ends in *-o*."],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q02",
        question: "Write in English: *las tiendas*",
        answer: { type: "text", accept: ["the shops", "shops", "the stores", "stores"] },
        solution: ["*La tienda* = the shop; *las tiendas* is the plural → **the shops**."],
        traps: [{ spec: { type: "text", accept: ["the shop", "shop", "the store", "store"] }, feedback: "*Las* and the *-s* ending tell you it's plural: *the shops*." }],
        difficulty: "warmup",
        guideRef: "places-in-town",
        hints: ["*Las* is plural. Where do you go to buy things?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q03",
        question: "Translate into English: *Hay un hospital.*",
        answer: { type: "text", accept: ["there is a hospital", "there's a hospital"] },
        solution: ["*Hay* = there is; *un* = a.", "**There is a hospital.**"],
        traps: [{ spec: { type: "text", accept: ["there is the hospital", "there's the hospital"] }, feedback: "*Un* means 'a', not 'the'." }],
        difficulty: "warmup",
        guideRef: "hay-un-una",
        hints: ["*Hay* is a one-word chunk: 'there is'. *Un* = ?"],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q04",
        question: "Translate into English: *Toma la primera calle a la derecha.*",
        answer: {
          type: "text",
          accept: [
            "take the first street on the right",
            "take the first road on the right",
            "take the first street to the right",
            "take the first road to the right",
            "take the first street on your right",
            "take the first road on your right",
            "take the first right",
            "take the first turning on the right",
            "take the first turn on the right",
            "take the first turning on your right",
            "take the first right turn",
          ],
        },
        solution: ["*Toma* = take; *la primera calle* = the first street; *a la derecha* = on the right.", "**Take the first street on the right.**"],
        traps: [{ spec: { type: "text", accept: ["take the first street on the left", "take the first road on the left", "take the first left"] }, feedback: "*Derecha* is right; *izquierda* is left." }],
        difficulty: "warmup",
        guideRef: "directions",
        hints: ["*Primera* = first. *Derecha* or *izquierda* — which one is right?"],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q05",
        question: "Translate into Spanish: 'The bank is on the corner.'",
        answer: { type: "text", accept: ["el banco está en la esquina"] },
        solution: ["'The bank' = *el banco*.", "Location → *estar*: *está*.", "'On the corner' = *en la esquina* (*esquina* is feminine).", "**El banco está en la esquina.**"],
        traps: [
          { spec: { type: "text", accept: ["el banco es en la esquina"] }, feedback: "Location uses *estar*: *está en la esquina*." },
          { spec: { type: "text", accept: ["el banco está en el esquina", "el banco está al esquina"] }, feedback: "*Esquina* is feminine: *en la esquina*." },
          { spec: { type: "text", accept: ["el banco está en la rincón", "el banco está en el rincón"] }, feedback: "*El rincón* is an inside corner (of a room). A street corner is *la esquina*." },
        ],
        commonError: "Using *es* for location.",
        difficulty: "core",
        guideRef: "location-and-distance",
        hints: ["Which verb tells you where something is?", "A street corner is *la esquina*.", "Which preposition: 'on the corner' = *… la esquina*?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q06",
        question: "Write in Spanish, using the *tú* form: 'Go straight on and cross the bridge.'",
        answer: {
          type: "text",
          accept: ["sigue todo recto y cruza el puente", "sigue recto y cruza el puente", "ve todo recto y cruza el puente", "ve recto y cruza el puente", "sigue todo derecho y cruza el puente", "sigue derecho y cruza el puente"],
        },
        solution: ["'Go straight on' = *sigue todo recto*.", "'Cross' (*tú* command of *cruzar*) = *cruza*; 'the bridge' = *el puente*.", "**Sigue todo recto y cruza el puente.**"],
        traps: [
          { spec: { type: "text", accept: ["siga todo recto y cruce el puente", "siga recto y cruce el puente"] }, feedback: "That's the polite *usted* form. To a friend: *sigue… cruza…*" },
          { spec: { type: "text", accept: ["sigue todo recto y cruza la puente"] }, feedback: "*Puente* is masculine: *el puente*." },
        ],
        commonError: "Mixing *tú* and *usted* in one instruction.",
        difficulty: "core",
        guideRef: "directions",
        hints: ["'Go straight on' is a fixed chunk: *sigue todo …*", "*Cruzar* → *tú* command = the *él/ella* form.", "Is *puente* masculine or feminine?"],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q07",
        question: "Translate into Spanish: 'Is there a bank near here?'",
        answer: {
          type: "text",
          accept: [
            "hay un banco por aquí",
            "hay un banco cerca de aquí",
            "hay un banco cerca",
            "hay algún banco por aquí",
            "hay algún banco cerca de aquí",
            "hay algún banco cerca",
            "hay un banco aquí cerca",
          ],
        },
        solution: [
          "A yes/no question keeps the statement word order — only the ¿…? and your voice change.",
          "'Is there' = *hay*; 'a bank' = *un banco*; 'near here' = *por aquí*.",
          "**¿Hay un banco por aquí?**",
        ],
        traps: [
          { spec: { type: "text", accept: ["está un banco por aquí", "está un banco cerca de aquí", "esta un banco por aqui"] }, feedback: "'Is there…?' is *¿Hay…?* — *estar* is for where a known thing is." },
          { spec: { type: "text", accept: ["hay el banco por aquí", "hay el banco cerca de aquí"] }, feedback: "*Hay* goes with *un*, not *el*." },
        ],
        difficulty: "core",
        guideRef: "hay-un-una",
        hints: ["How do you say 'there is'? A question uses the same word.", "'Near here' = *por aquí* or *cerca de aquí*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q08",
        question: "Translate into English: *Se puede ver una película.*",
        answer: {
          type: "text",
          accept: [
            "you can watch a film",
            "you can see a film",
            "you can watch a movie",
            "you can see a movie",
            "one can watch a film",
            "one can see a film",
            "one can watch a movie",
            "one can see a movie",
          ],
        },
        solution: ["*Se puede* = you can (people in general).", "*Ver una película* = to watch / see a film.", "**You can watch a film.**"],
        traps: [
          { spec: { type: "text", accept: ["i can watch a film", "i can see a film", "i can watch a movie"] }, feedback: "*Se puede* isn't 'I can' (*puedo*) — it's 'you / one can', for people in general." },
        ],
        difficulty: "core",
        guideRef: "what-you-can-do",
        hints: ["*Se puede* talks about people in general.", "*Una película* is a film. *Ver* = to see / watch."],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q09",
        question: "Translate into Spanish: 'between the park and the church'",
        answer: { type: "text", accept: ["entre el parque y la iglesia", "entre la iglesia y el parque"] },
        solution: ["'Between' = *entre* — just one word, no *de*.", "*el parque* (masc.), *la iglesia* (fem.).", "**entre el parque y la iglesia**"],
        traps: [
          { spec: { type: "text", accept: ["entre del parque y la iglesia", "entre de el parque y la iglesia"] }, feedback: "*Entre* stands alone — no *de* after it: *entre el parque y la iglesia*." },
          { spec: { type: "text", accept: ["entre el parque y el iglesia", "entre la parque y la iglesia"] }, feedback: "Check genders: *el parque*, *la iglesia*." },
        ],
        commonError: "Adding *de* after *entre* because *cerca de / al lado de* have one.",
        difficulty: "core",
        guideRef: "location-and-distance",
        hints: ["Unlike *cerca de* and *al lado de*, 'between' is a single word.", "Check the article of each place."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q10",
        question: "Rewrite this sentence in the plural (use *unos / unas*): *Hay un polideportivo, una catedral y un centro comercial.*",
        answer: {
          type: "text",
          accept: [
            "hay unos polideportivos unas catedrales y unos centros comerciales",
            "hay algunos polideportivos algunas catedrales y algunos centros comerciales",
          ],
        },
        solution: [
          "*Hay* doesn't change for plurals.",
          "*un polideportivo → unos polideportivos* (vowel ending: add *-s*).",
          "*una catedral → unas catedrales* (consonant ending: add *-es*).",
          "*un centro comercial → unos centros comerciales* — BOTH the noun and the adjective go plural.",
          "**Hay unos polideportivos, unas catedrales y unos centros comerciales.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["hay unos polideportivos unas catedrales y unos centros comercial", "hay unos polideportivos unas catedrales y unos centro comerciales"] }, feedback: "In *centro comercial*, both words must go plural: *centros comerciales*." },
          { spec: { type: "text", accept: ["hay unos polideportivos unas catedrals y unos centros comerciales"] }, feedback: "*Catedral* ends in a consonant, so add *-es*: *catedrales*." },
          { spec: { type: "text", accept: ["hay unos polideportivos unos catedrales y unos centros comerciales"] }, feedback: "*Catedral* is feminine (*la catedral*): *unas catedrales*." },
          { spec: { type: "text", accept: ["hay unos polideportivo unas catedral y unos centro comercial"] }, feedback: "You've changed the articles — now make every noun and adjective plural too." },
        ],
        commonError: "Making only the noun plural in *centros comerciales*.",
        difficulty: "challenge",
        guideRef: "hay-un-una",
        hints: [
          "Three places to change. Does *hay* change?",
          "Vowel ending → add *-s*; consonant ending → add *-es*.",
          "In a noun + adjective pair, which words must agree in number?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "la-ciudad-p3-q11",
        question: "You need to find the town hall. Which question would you politely ask a stranger?",
        options: [
          "Perdone, ¿dónde está el ayuntamiento?",
          "Perdone, ¿dónde es el ayuntamiento?",
          "Perdone, ¿dónde hay el ayuntamiento?",
          "Perdone, ¿dónde está la ayuntamiento?",
        ],
        answerIndex: 0,
        explanation:
          "Asking where a known place is → *¿Dónde está…?*, and *ayuntamiento* is masculine: **Perdone, ¿dónde está el ayuntamiento?** (*Perdone* is the polite 'excuse me'.) *¿Dónde es…?* uses *ser* for location, *¿dónde hay el…?* mixes *hay* with *el*, and *la ayuntamiento* has the wrong gender.",
        difficulty: "core",
        guideRef: "directions",
        hints: ["Which verb asks for the location of a particular place?", "What is the article of *ayuntamiento*?"],
        strategy: "Eliminate options",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q12",
        question:
          "Look at the map. You are at *Estás aquí*, facing up the main street. Complete the directions to **la biblioteca** with one word: *Sigue todo recto y toma la primera calle a la ___.*",
        diagram: MAP_TOWN,
        answer: { type: "text", accept: ["izquierda"] },
        solution: ["The library is at the end of the first street.", "Walking up the main street, it is on your **left** → *a la izquierda*."],
        traps: [{ spec: { type: "text", accept: ["derecha"] }, feedback: "The first street on the right leads to the cinema. The library is on the other side." }],
        difficulty: "core",
        guideRef: "directions",
        hints: ["Imagine walking up the street. Which side is the library on?", "Left = *izquierda*, right = *derecha*."],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "la-ciudad-p3-q13",
        question:
          "Write a short tourist leaflet (**4–5 sentences**) for Singapore or a Spanish town you know. Include:\n\n- what there is (*hay…*)\n- two things you can do (*se puede* + infinitive)\n- one thing you can't do (*no se puede…*)\n- a recommendation (*te recomiendo* + infinitive)",
        marks: 4,
        modelAnswer:
          "*¡Bienvenidos a Singapur! En el centro hay museos interesantes, muchos centros comerciales y un jardín botánico precioso. En Marina Bay se puede pasear por la noche y en Chinatown se puede probar la comida local. Pero ojo: no se puede comer ni beber en el MRT. Te recomiendo visitar Gardens by the Bay por la noche porque es increíble.*\n\n*(Welcome to Singapore! In the centre there are interesting museums, lots of shopping centres and a beautiful botanic garden. In Marina Bay you can go for a walk at night and in Chinatown you can try the local food. But watch out: you can't eat or drink on the MRT. I recommend visiting Gardens by the Bay at night because it's amazing.)*",
        markScheme: [
          { point: "What there is, with *hay* + correct *un / una / muchos / muchas…*", keywords: ["hay "] },
          { point: "Two things you can do with *se puede* + infinitive", keywords: ["se puede"] },
          { point: "One thing you can't do with *no se puede* + infinitive", keywords: ["no se puede"] },
          { point: "A recommendation with *te recomiendo* / *recomiendo* + infinitive", keywords: ["recomiendo", "te recomiendo"] },
        ],
        commonError: "Conjugating after *se puede* (*se puede visita*) — keep the infinitive.",
        difficulty: "core",
        guideRef: "what-you-can-do",
        hints: ["Start with *¡Bienvenidos a…!* and a *hay* sentence.", "Two *se puede* sentences, one *no se puede*.", "Finish: *Te recomiendo visitar… porque…*"],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "la-ciudad-p3-q14",
        question:
          "In Spain, a police officer tells a tourist *Siga todo recto y gire a la derecha*, but your friend tells you *Sigue todo recto y gira a la derecha*. Explain the difference and why each person uses their version. Then write how the police officer would say *Toma la primera calle a la izquierda*.",
        marks: 3,
        modelAnswer:
          "*Sigue* and *gira* are **tú** commands: informal, for friends, family and people your own age. *Siga* and *gire* are **usted** commands: polite and formal, for adults you don't know, like a tourist the officer is helping. The *usted* form swaps the vowel — *-ar* verbs take *-e* (*girar → gire*), *-er/-ir* verbs take *-a* (*seguir → siga*).\n\nThe officer would say: ***Tome** la primera calle a la izquierda.*",
        markScheme: [
          { point: "*Sigue / gira* are *tú* commands — informal, for friends and people you know", keywords: ["tú", "tu ", "informal", "friend"] },
          { point: "*Siga / gire* are *usted* commands — polite / formal, for strangers or older people", keywords: ["usted", "polite", "formal", "stranger"] },
          { point: "Polite version: *Tome la primera calle a la izquierda*", keywords: ["tome la primera", "tome"] },
        ],
        commonError: "Thinking *siga* and *gire* are spelling mistakes — they're the polite forms.",
        difficulty: "challenge",
        guideRef: "directions",
        hints: [
          "Who is each speaker talking to — a friend or a stranger?",
          "Compare the endings: *gira / gire*. What happens to the vowel?",
          "*Tomar* is an *-ar* verb, so its *usted* command ends in…?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "la-ciudad-p3-q15",
        question: "Translate into Spanish: 'The bus station is opposite the town hall, five minutes away on foot.'",
        answer: {
          type: "text",
          accept: [
            "la estación de autobuses está enfrente del ayuntamiento a cinco minutos a pie",
            "la estación de autobuses está enfrente del ayuntamiento a cinco minutos andando",
            "la estación de autobuses está enfrente del ayuntamiento y está a cinco minutos a pie",
            "la estación de autobuses está enfrente del ayuntamiento y está a cinco minutos andando",
            "la estación de autobús está enfrente del ayuntamiento a cinco minutos a pie",
            "la estación de autobús está enfrente del ayuntamiento a cinco minutos andando",
            "la estación de autobús está enfrente del ayuntamiento y está a cinco minutos a pie",
            "la estación de autobús está enfrente del ayuntamiento y está a cinco minutos andando",
            "la estación de autobuses está enfrente del ayuntamiento a cinco minutos caminando",
            "la estación de autobuses está enfrente del ayuntamiento y está a cinco minutos caminando",
          ],
        },
        solution: [
          "'The bus station' = *la estación de autobuses*.",
          "Location → *está*; 'opposite' = *enfrente de*; *de + el ayuntamiento* → *del ayuntamiento*.",
          "Distance: *a cinco minutos a pie*.",
          "**La estación de autobuses está enfrente del ayuntamiento, a cinco minutos a pie.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["la estación de autobuses es enfrente del ayuntamiento a cinco minutos a pie"] }, feedback: "Location takes *estar*: *está enfrente*." },
          { spec: { type: "text", accept: ["la estación de autobuses está enfrente de el ayuntamiento a cinco minutos a pie"] }, feedback: "*de + el* must contract: *del ayuntamiento*." },
          { spec: { type: "text", accept: ["la estación de autobuses está enfrente del ayuntamiento cinco minutos a pie"] }, feedback: "Distance needs *a* in front: *a cinco minutos*." },
        ],
        commonError: "Missing one of the two *a*'s in *a cinco minutos a pie*.",
        difficulty: "challenge",
        guideRef: "location-and-distance",
        hints: [
          "Build it in two chunks: where it is, then how far.",
          "'Opposite' = *enfrente de*. *Ayuntamiento* is masculine — so *de + el* becomes…?",
          "Distance pattern: *está a* + time + *a pie*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },

  // ============================ Practice Paper 4 ============================
  {
    id: "la-ciudad-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "la-ciudad-p4-q01",
        question:
          "Write each of these three Spanish nouns with its correct article (*el* or *la*), and briefly explain the gender rule (or exception) for each one:\n\n- *estación de tren*\n- *castillo*\n- *mapa*",
        marks: 3,
        modelAnswer:
          "- **la estación de tren**: feminine because every noun ending in *-ción* is feminine, and in a two-word place the first noun (*estación*) sets the gender.\n- **el castillo**: masculine because nouns ending in *-o* are normally masculine.\n- **el mapa**: masculine even though it ends in *-a* — it is a famous rebel/exception that must be learned with *el*.",
        markScheme: [
          {
            point: "*la estación de tren* — feminine (*-ción* is always feminine; first noun sets gender)",
            keywords: ["la estación", "ción", "feminine"],
          },
          {
            point: "*el castillo* — masculine (ends in *-o*)",
            keywords: ["el castillo", "masculine", "-o"],
          },
          {
            point: "*el mapa* — masculine rebel / exception despite ending in *-a*",
            keywords: ["el mapa", "exception", "rebel"],
          },
        ],
        commonError:
          "Writing *la mapa* because it ends in *-a*, or changing *la estación de tren* to *el* because *tren* is masculine.",
        difficulty: "warmup",
        guideRef: "places-in-town",
        hints: [
          "Check the ending of the main noun in each item: *-ción*, *-o*, *-a*.",
          "Remember the one masculine rebel ending in *-a* from the *Gender detective* list.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q02",
        question:
          "Write the plural (with *los* or *las*) of each place below, and state the spelling or accent rule you used for each one:\n\n- *el hospital*\n- *la estación de metro*\n- *el autobús*",
        marks: 3,
        modelAnswer:
          "- **los hospitales**: *hospital* ends in a consonant, so add *-es*.\n- **las estaciones de metro**: in a *place + de + label* phrase, only the first noun becomes plural, and *-ión → -iones* drops its written accent.\n- **los autobuses**: *autobús* ends in a consonant, so add *-es*, and *-ús → -uses* drops its written accent.",
        markScheme: [
          {
            point: "*los hospitales* — consonant ending adds *-es*",
            keywords: ["los hospitales", "hospitales", "consonant"],
          },
          {
            point: "*las estaciones de metro* — only the first noun becomes plural and the accent disappears",
            keywords: ["las estaciones de metro", "estaciones de metro"],
          },
          {
            point: "*los autobuses* — adds *-es* and drops the written accent",
            keywords: ["los autobuses", "autobuses"],
          },
        ],
        commonError:
          "Keeping the written accents in the plural (*estaciónes*, *autobúses*) or making *metro* plural (*estaciones de metros*).",
        difficulty: "warmup",
        guideRef: "hay-un-una",
        hints: [
          "Consonant endings add *-es*; check what happens to written accents on *-ión* and *-ús*.",
          "In *la estación de metro*, *de metro* is just a label describing the station.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q03",
        question:
          "Explain two Spanish vocabulary traps from this topic:\n\n1. Why English speakers often misunderstand *la librería*, and what the Spanish word for 'the library' actually is.\n2. How context changes the meaning of *el banco* in *Hay un banco en el parque* versus *En el banco se puede sacar dinero*.",
        marks: 3,
        modelAnswer:
          "1. *La librería* is a **false friend**: it looks like 'library', but it actually means **the bookshop** (where you buy a *libro*). The Spanish for 'the library' (where you borrow books) is **la biblioteca**.\n2. *El banco* means both **bench** and **bank**. In *Hay un banco en el parque* ('There is a bench in the park'), the park context shows it is a **bench**; in *En el banco se puede sacar dinero* ('In the bank you can take out money'), *sacar dinero* shows it is a **bank**.",
        markScheme: [
          {
            point: "Identifies *la librería* as a false friend meaning 'the bookshop' (not library)",
            keywords: ["bookshop", "false friend", "librería"],
          },
          {
            point: "Gives *la biblioteca* as the Spanish for 'the library'",
            keywords: ["biblioteca"],
          },
          {
            point: "Distinguishes the two meanings of *el banco* using context: 'bench' in the park and 'bank' for taking out money",
            keywords: ["bench", "bank"],
          },
        ],
        commonError:
          "Translating *la librería* as 'library' or forgetting that *el banco* can mean 'bench' as well as 'bank'.",
        difficulty: "core",
        guideRef: "places-in-town",
        hints: [
          "Think about *biblio-* (like 'bibliography') vs *libro* ('book') — one lends books, the other sells them.",
          "Read the clues around *el banco*: *en el parque* vs *sacar dinero* ('take out money').",
        ],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q04",
        question:
          "A visitor asks you two questions:\n\n1. *¿Hay un banco por aquí?*\n2. *¿Hay una piscina en tu barrio?*\n\nWrite a short Spanish reply to each question **without repeating** *banco* or *piscina*: say **yes** to the first (it is in the square) and **no, not a single one** (using *ninguna*) to the second. Then explain why the word for 'one' changes in your first reply.",
        marks: 3,
        modelAnswer:
          "1. ***Sí, hay uno en la plaza.***\n2. ***No, no hay ninguna.***\n\n**Explanation:** When a masculine noun is not repeated after *hay*, *un* changes to **uno** (*hay uno*, never *hay un*). Feminine *una / ninguna* stays the same.",
        markScheme: [
          {
            point: "Accurate affirmative reply using *uno*: *Sí, hay uno en la plaza.*",
            keywords: ["hay uno", "en la plaza"],
          },
          {
            point: "Accurate negative reply with double negative and feminine *ninguna*: *No, no hay ninguna.*",
            keywords: ["no hay ninguna", "ninguna"],
          },
          {
            point: "Explains that *un* becomes *uno* when the masculine noun is omitted / not repeated",
            keywords: ["uno", "noun", "repeated"],
          },
        ],
        commonError:
          "Writing *Sí, hay un en la plaza* (leaving *un* without a noun after it) or dropping *no* before *hay ninguna*.",
        difficulty: "core",
        guideRef: "hay-un-una",
        hints: [
          "Check the *Asking* replies in the *Hay un, una…* section: what does *un* become when *banco* is left out?",
          "Spanish needs a double negative with *ningún / ninguna*: *No, ___ hay ___.*",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q05",
        question:
          "Explain how ordinal numbers change in *la primera calle* vs *el primer semáforo* (and *la tercera calle* vs *el tercer piso*). Then translate into Spanish using the **tú** form:\n\n'Go up the street as far as the first traffic lights and turn left.'",
        marks: 3,
        modelAnswer:
          "**Explanation:** Ordinal numbers work like adjectives, so they take feminine *-a* with feminine *la calle* (*la primera calle, la tercera calle*). Right before a **masculine singular** noun, *primero* and *tercero* drop their final *-o* to become **primer** and **tercer** (*el primer semáforo, el tercer piso*).\n\n**Translation:** ***Sube la calle hasta el primer semáforo y gira a la izquierda.*** (Also accepted: *…y tuerce a la izquierda.*)",
        markScheme: [
          {
            point: "Explains feminine agreement (*primera / tercera calle*) AND dropping *-o* before masculine singular nouns (*primer semáforo / tercer piso*)",
            keywords: ["primer", "tercer", "masculine", "feminine"],
          },
          {
            point: "Translates the first clause accurately: *Sube la calle hasta el primer semáforo*",
            keywords: ["sube la calle", "hasta", "primer semáforo"],
          },
          {
            point: "Translates the turn in *tú* form: *y gira a la izquierda* (or *tuerce a la izquierda*)",
            keywords: ["gira a la izquierda", "tuerce a la izquierda"],
          },
        ],
        commonError:
          "Writing *el primero semáforo* without dropping the *-o*, or confusing *izquierda* (left) and *derecha* (right).",
        difficulty: "core",
        guideRef: "directions",
        hints: [
          "Compare *primera* (before *calle*) with *primer* (before *semáforo*): what changed and why?",
          "'Go up the street' = *sube la calle*; 'as far as' = *hasta*.",
          "Remember both *gira* and *tuerce* mean 'turn' in the *tú* form.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q06",
        question:
          "Translate these two items into Spanish, then explain **why** *cerca* needs *de* in one sentence but drops *de* in the other:\n\n1. 'The theatre is near the park, five minutes away by bus.'\n2. 'Is the beach far? No, it is very close.'",
        marks: 4,
        modelAnswer:
          "1. ***El teatro está cerca del parque, a cinco minutos en autobús.***\n2. ***¿Está lejos la playa? No, está muy cerca.***\n\n**Explanation:** *Cerca* and *lejos* take **de** when a place follows (*cerca del parque*), because *de* links them to that noun. When they stand **alone** with nothing after them (*Está lejos. Está muy cerca.*), they drop the *de*.",
        markScheme: [
          {
            point: "Sentence 1 location with *estar* and contraction: *El teatro está cerca del parque*",
            keywords: ["el teatro está", "cerca del parque"],
          },
          {
            point: "Sentence 1 distance with *a* and vehicle preposition *en*: *a cinco minutos en autobús*",
            keywords: ["a cinco minutos", "en autobús"],
          },
          {
            point: "Sentence 2 question and standalone reply without *de*: *¿Está lejos la playa? No, está muy cerca.*",
            keywords: ["está lejos", "muy cerca"],
          },
          {
            point: "Explains that *cerca / lejos* take *de* before a noun/place and drop *de* when standing alone",
            keywords: ["alone", "drop", "nothing after", "place"],
          },
        ],
        commonError:
          "Leaving a trailing *de* at the end (*Está muy cerca de*), omitting *a* before *cinco minutos*, or using *es* instead of *está*.",
        difficulty: "core",
        guideRef: "location-and-distance",
        hints: [
          "Use *estar* for location and distance, and contract *de + el parque*.",
          "Distance frame: *a* + time + *en* + vehicle (*en autobús* — don't forget the accent on *autobús*!).",
          "Look closely at Sentence 2: is there any place named after *lejos* or *cerca*?",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q07",
        question:
          "Compare these two sentences and answer the three tasks below:\n\n- Sentence A: *En el parque se puede montar en bici.*\n- Sentence B: *Nosotros podemos ir a la playa el sábado.*\n\n1. Explain the difference in meaning between *se puede* and *podemos*.\n2. Explain why *podemos* keeps its *-o-* even though *poder* is an *o→ue* boot verb, and why *montar* and *ir* both stay in the infinitive.\n3. Write one rule for a Spanish museum sign using *No se puede…* + infinitive.",
        marks: 4,
        modelAnswer:
          "1. *Se puede* is **impersonal**: it means 'you can / anyone can' in general, not one specific person. *Podemos* is **personal**: it means '**we** can'.\n2. *Poder* is an *o→ue* **boot verb**, which means *nosotros* (*podemos*) and *vosotros* (*podéis*) sit outside the boot and **keep the *o***. Both *montar* and *ir* stay as infinitives because of the **two-verb rule**: when two verbs sit together, only the first verb is conjugated and the second stays in the infinitive.\n3. Example rule: ***En el museo no se puede comer.*** (or *No se puede fumar en el museo.* / *En el museo no se puede correr.*)",
        markScheme: [
          {
            point: "Contrasts impersonal *se puede* ('anyone / people in general can') with personal *podemos* ('we can')",
            keywords: ["impersonal", "general", "we can"],
          },
          {
            point: "Explains that *poder* is a boot verb so *nosotros* (*podemos*) stays outside the boot and keeps *-o-*",
            keywords: ["boot", "nosotros", "o"],
          },
          {
            point: "States the two-verb rule: only the first verb is conjugated and the second verb stays as the infinitive",
            keywords: ["two-verb", "second verb", "infinitive"],
          },
          {
            point: "Writes a valid negative museum rule using *no se puede* + infinitive",
            keywords: ["no se puede"],
          },
        ],
        commonError:
          "Writing *puedemos* for 'we can', or conjugating the verb after *no se puede* (e.g. *no se puede come*).",
        difficulty: "core",
        guideRef: "what-you-can-do",
        hints: [
          "Ask who is doing the action in Sentence A vs Sentence B.",
          "Sketch the boot shape on the *poder* table (*puedo, puedes, puede, podemos, podéis, pueden*) — which two pronouns sit outside the boot?",
          "Put *no* right in front of *se puede*, followed by an *-ar/-er/-ir* infinitive.",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q08",
        question:
          "Look at the town map. A tourist stops you at *Estás aquí* (facing up the main street) and asks politely: *Perdone, ¿por dónde se va al museo?*\n\nWrite a polite reply in Spanish (**usted** form, 2–3 sentences) including:\n\n- going straight on and taking the correct turning\n- where the museum is (*al final de la calle* or *enfrente*)\n- how far away it is on foot\n\nThen explain one vowel or spelling change you made to form an *usted* command.",
        diagram: MAP_TOWN,
        marks: 4,
        modelAnswer:
          "***Siga todo recto y tome la segunda calle a la izquierda. El museo está al final de la calle. Está a cinco minutos a pie.***\n\n*(Go straight on and take the second street on the left. The museum is at the end of the street. It is five minutes away on foot.)*\n\n**Grammar note:** *Usted* commands swap to the opposite vowel: *-ar* verbs like *tomar* change *-a* to *-e* (*toma → tome*), and *-er/-ir* verbs like *seguir* change to *-a* (*sigue → siga*, dropping the *u* because it is not needed before *a*).",
        markScheme: [
          {
            point: "Uses *usted* command for straight on: *Siga todo recto*",
            keywords: ["siga todo recto", "siga"],
          },
          {
            point: "Uses *usted* command for the second street on the left: *tome la segunda calle a la izquierda* (or *gire / tuerza*)",
            keywords: ["tome la segunda calle", "izquierda", "gire", "tuerza"],
          },
          {
            point: "Gives accurate location and walking distance: *El museo está al final de la calle / enfrente. Está a … minutos a pie / andando.*",
            keywords: ["está", "a pie", "andando"],
          },
          {
            point: "Explains the *usted* opposite-vowel swap (e.g. *toma → tome* or *sigue → siga*)",
            keywords: ["opposite", "vowel", "tome", "siga"],
          },
        ],
        commonError:
          "Mixing *tú* and *usted* in the same directions (*Siga todo recto y toma…*), or sending the tourist down the first street (*la biblioteca*) instead of the second (*el museo*).",
        difficulty: "challenge",
        guideRef: "directions",
        hints: [
          "Count the cross-streets on the map: is *el museo* on the first or second street, and on your left or right?",
          "Switch EVERY command verb to *usted*: *sigue → siga*, *toma → tome*.",
          "Finish with *El museo está…* and *Está a [number] minutos a pie.*",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q09",
        question:
          "Error hunt! Read this short paragraph carefully. Rewrite the whole paragraph correctly — there are **four** faulty phrases to fix (two of them contain two mistakes each) — and briefly explain each correction:\n\n> *Ayer voy a el castillo con mis amigos. El castillo es detrás de el parque, muy lejos. Hay mucho restaurantes cerca de la plaza mayor, pero no hay un estación de tren.*",
        marks: 4,
        modelAnswer:
          "**Corrected paragraph:**\n*Ayer **fui al** castillo con mis amigos. El castillo **está** detrás **del** parque, muy lejos. Hay **muchos** restaurantes cerca de la plaza mayor, pero **no hay estación** de tren.*\n\n**Four fixes:**\n1. *Ayer voy a el castillo* → *Ayer **fui al** castillo*: *ayer* ('yesterday') needs past *fui*, and *a + el* must contract to *al*.\n2. *es detrás de el parque* → ***está** detrás **del** parque*: location always takes *estar* (*está*), and *de + el* must contract to *del*.\n3. *mucho restaurantes* → ***muchos** restaurantes*: *mucho* agrees with masculine plural *restaurantes*.\n4. *no hay un estación* → ***no hay estación*** (or *no hay ninguna estación*): drop the article after *no hay* (and *estación* is feminine, not *un*).",
        markScheme: [
          {
            point: "Fixes *voy a el* → *fui al* (past tense for *ayer* and mandatory *a + el* contraction)",
            keywords: ["fui al", "fui", "al castillo"],
          },
          {
            point: "Fixes *es detrás de el* → *está detrás del* (*estar* for location and *de + el* contraction)",
            keywords: ["está detrás del", "está", "del parque"],
          },
          {
            point: "Fixes *mucho restaurantes* → *muchos restaurantes* (plural agreement)",
            keywords: ["muchos restaurantes", "muchos"],
          },
          {
            point: "Fixes *no hay un estación* → *no hay estación* (or *no hay ninguna estación*) — drops article after *no hay*",
            keywords: ["no hay estación", "no hay ninguna estación"],
          },
        ],
        commonError:
          "Fixing only half of a double trap — for example changing *es* to *está* while leaving *de el* uncontracted, or contracting *al* while leaving present-tense *voy* with *ayer*.",
        difficulty: "challenge",
        guideRef: "location-and-distance",
        hints: [
          "Check Sentence 1 for both tense (*ayer*) and a missing contraction (*a + el*).",
          "Check Sentence 2 for both the location verb (*ser* vs *estar*) and a contraction (*de + el*).",
          "Check Sentence 3 for adjective agreement with *restaurantes* and the article rule after *no hay*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "la-ciudad-p4-q10",
        question:
          "Write a **5–6 sentence** email in Spanish to a Spanish penfriend recommending a day out in your town or a Spanish city you know. Include all five elements:\n\n- one sentence joining *hay* + a place + *donde se puede* + infinitive\n- one sentence saying what there isn't (*no hay* without an article, or *no hay ningún/ninguna*)\n- one sentence with *ir a* (*voy al… / vamos a la…*) AND a distance (*a … minutos a pie / en metro / en autobús*)\n- one strong recommendation using *Te recomiendo* (+ infinitive) or *Hay que* (+ infinitive), with a reason (*porque…*)\n- one thing you can't do (*no se puede* + infinitive)",
        marks: 5,
        modelAnswer:
          "*¡Hola Mateo! En mi ciudad hay un parque enorme donde se puede montar en bici y pasear con amigos. En mi barrio no hay playa, pero hay una piscina pública muy moderna. Los sábados vamos al centro comercial, que está a diez minutos en metro. Te recomiendo visitar el museo de historia porque es muy interesante, y también hay que ver la plaza mayor. Pero ojo: en el museo no se puede comer ni beber. ¡Un abrazo!*\n\n*(Hi Mateo! In my city there is a huge park where you can ride a bike and go for a walk with friends. In my neighbourhood there isn't a beach, but there is a very modern public swimming pool. On Saturdays we go to the shopping centre, which is ten minutes away by metro. I recommend visiting the history museum because it is very interesting, and you also have to see the main square. But watch out: in the museum you can't eat or drink. Best wishes!)*",
        markScheme: [
          {
            point: "Joins *hay* + place + *donde se puede* + infinitive accurately (no accent on *donde*)",
            keywords: ["hay ", "donde se puede"],
          },
          {
            point: "States what there isn't with *no hay* (no article, or *ningún / ninguna*)",
            keywords: ["no hay"],
          },
          {
            point: "Uses *ir a* (with correct *al / a la*) AND a distance (*a … minutos a pie / en…*)",
            keywords: ["voy ", "vamos ", "minutos"],
          },
          {
            point: "Gives a recommendation with *te recomiendo* or *hay que* + infinitive and a reason (*porque*)",
            keywords: ["te recomiendo", "hay que", "porque"],
          },
          {
            point: "Includes one restriction using *no se puede* + infinitive",
            keywords: ["no se puede"],
          },
        ],
        commonError:
          "Putting an accent on *donde* in a statement (*dónde se puede*), conjugating the verb after *se puede / te recomiendo / hay que*, or leaving out *a* before the distance.",
        difficulty: "challenge",
        guideRef: "what-you-can-do",
        hints: [
          "Tick off the five bullet points one sentence at a time so nothing gets missed.",
          "Check every verb pair (*se puede + inf.*, *te recomiendo + inf.*, *hay que + inf.*): never conjugate the second verb.",
          "Double-check contractions (*al / del*), *estar* for distance (*está a … minutos*), and no article after *no hay*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },
];
