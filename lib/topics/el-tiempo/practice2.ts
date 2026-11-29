import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "el-tiempo-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "el-tiempo-p3-q01",
        question: "Translate into English: *Hace fresco.*",
        answer: {
          type: "text",
          accept: ["it's cool", "it is cool", "it's chilly", "it is chilly", "it's fresh", "it is fresh", "the weather is cool", "it's cool weather", "it is cool weather"],
        },
        traps: [{ spec: { type: "text", accept: ["it's cold", "it is cold"] }, feedback: "Cold is *frío*. *Fresco* is milder: cool or chilly." }],
        solution: ["*Fresco* = cool / fresh — a pleasant chill, not proper cold.", "*Hace* + noun describes the weather → **it's cool**."],
        difficulty: "warmup",
        guideRef: "weather-expressions",
        hints: ["*Fresco* looks like 'fresh'. Is a fresh morning hot, cool or freezing?"],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q02",
        question: "Write in Spanish: 'It's sunny.'",
        answer: { type: "text", accept: ["hace sol", "hay sol", "está soleado"] },
        traps: [{ spec: { type: "text", accept: ["está sol", "es sol"] }, feedback: "*Sol* is a noun (the sun), so it goes with *hace*: *hace sol*." }],
        solution: ["*El sol* = the sun — a weather noun.", "Weather nouns go with *hace* → **hace sol** ('it makes sun')."],
        difficulty: "warmup",
        guideRef: "weather-expressions",
        hints: ["*Sol* is a noun. Which verb do weather nouns use?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q03",
        question: "Translate into Spanish: 'in summer'",
        answer: { type: "text", accept: ["en verano", "en el verano"] },
        traps: [{ spec: { type: "text", accept: ["en invierno", "en el invierno"] }, feedback: "*Invierno* is winter. Summer is *verano*." }],
        solution: ["Summer = *el verano*.", "'In' + season = *en* (+ optional *el*) → **en verano**."],
        difficulty: "warmup",
        guideRef: "seasons-and-months",
        hints: ["*Verano* and *invierno* are easy to mix up — which one is the hot season?"],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q04",
        question: "Translate into English: *Llovió.*",
        answer: { type: "text", accept: ["it rained"] },
        traps: [{ spec: { type: "text", accept: ["it's raining", "it is raining", "it rains"] }, feedback: "The accented *-ó* ending marks the preterite: *llovió* = it rained (past)." }],
        solution: ["*Llover* = to rain.", "The *-ió* ending with an accent = the 'it' form of the preterite → **it rained**."],
        difficulty: "warmup",
        guideRef: "past-weather",
        hints: ["Look at the accented ending *-ó*: present, past or future?"],
        strategy: "Mind the accent",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q05",
        question: "Write the infinitive of *llueve*.",
        answer: { type: "text", accept: ["llover"] },
        traps: [{ spec: { type: "text", accept: ["lluever"] }, feedback: "The *ue* only appears in the stressed 'boot' forms. The infinitive keeps the original *o*: *llover*." }],
        solution: ["*Llueve* is a boot verb form: o→ue when the stress falls on the stem.", "The infinitive isn't stressed on the stem, so it keeps the *o* → **llover**."],
        commonError: "*Lluever* — the stem change never appears in the infinitive.",
        difficulty: "core",
        guideRef: "weather-expressions",
        hints: ["*Llueve* has a stem change. Which vowel did it start as?", "Boot verbs change o→ue only when the stem is stressed. Infinitives end in *-ar, -er* or *-ir*."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q06",
        question: "Translate into Spanish: 'The weather isn't very nice today.'",
        answer: { type: "text", accept: ["hoy no hace muy buen tiempo", "no hace muy buen tiempo hoy"] },
        traps: [
          {
            spec: { type: "text", accept: ["hoy no hace mucho buen tiempo", "no hace mucho buen tiempo hoy"] },
            feedback: "Here 'very' goes with the adjective *buen*, so it's *muy*: *muy buen tiempo*. (*Mucho* is for nouns: *mucho calor*.)",
          },
          { spec: { type: "text", accept: ["hoy no hace muy bueno tiempo", "no hace muy bueno tiempo hoy"] }, feedback: "*Bueno* shortens to *buen* before a masculine singular noun: *buen tiempo*." },
        ],
        solution: [
          "'Nice weather' = *buen tiempo* (*bueno* → *buen* before a masculine noun).",
          "'Very' + the adjective *buen* = *muy buen tiempo*.",
          "Negative: *no* goes straight before the verb → **Hoy no hace muy buen tiempo.**",
        ],
        commonError: "Over-applying the *mucho calor* rule: *mucho buen tiempo*. *Muy* is right here because 'very' describes the adjective *buen*.",
        difficulty: "challenge",
        guideRef: "weather-expressions",
        hints: [
          "Start from 'the weather is nice': *hace buen tiempo*.",
          "Where does *no* go in a Spanish sentence?",
          "Is 'very' describing a noun or an adjective here? That decides *muy* vs *mucho*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q07",
        question: "Write in Spanish: 'In autumn it's windy.'",
        answer: {
          type: "text",
          accept: [
            "en otoño hace viento",
            "hace viento en otoño",
            "en el otoño hace viento",
            "hace viento en el otoño",
            "en otoño hay viento",
            "hay viento en otoño",
            "en el otoño hay viento",
            "hay viento en el otoño",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["en otoño está viento", "en otoño es viento"] }, feedback: "*Viento* is a noun: *hace viento*." },
          { spec: { type: "text", accept: ["en primavera hace viento", "hace viento en primavera"] }, feedback: "*Primavera* is spring. Autumn is *otoño*." },
        ],
        solution: ["'In autumn' = *en otoño* (the *ñ* matters!).", "'It's windy' = *hace viento*.", "**En otoño hace viento.**"],
        difficulty: "core",
        guideRef: "seasons-and-months",
        hints: ["'Autumn' = *el otoño*.", "'It's windy' = *hace* + the noun for wind."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q08",
        question: "Translate into Spanish: 'In the east it's 30 degrees.'",
        answer: {
          type: "text",
          accept: [
            "en el este hace treinta grados",
            "hace treinta grados en el este",
            "en el este hace 30 grados",
            "hace 30 grados en el este",
            "en el este la temperatura es de treinta grados",
            "en el este la temperatura es de 30 grados",
            "en el este hay treinta grados",
            "en el este hay 30 grados",
            "en el este estamos a treinta grados",
            "en el este estamos a 30 grados",
            "hay treinta grados en el este",
            "hay 30 grados en el este",
            "la temperatura en el este es de treinta grados",
            "la temperatura en el este es de 30 grados",
          ],
        },
        traps: [
          {
            spec: { type: "text", accept: ["en el oeste hace treinta grados", "en el oeste hace 30 grados", "hace treinta grados en el oeste", "hace 30 grados en el oeste"] },
            feedback: "*Oeste* = west. East is *este*.",
          },
          { spec: { type: "text", accept: ["en el este es treinta grados", "en el este es 30 grados"] }, feedback: "Temperatures use *hace* (or *la temperatura es de…*), not *es*." },
        ],
        solution: ["'In the east' = *en el este*.", "'It's 30 degrees' = *hace treinta grados*.", "**En el este hace treinta grados.**"],
        difficulty: "core",
        guideRef: "weather-map",
        hints: ["East = *este*; west = *oeste*.", "Temperature frame: *hace* + number + *grados*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "el-tiempo-p3-q09",
        question: "Look at the weather map of Spain. Which sentence is true?",
        diagram: `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Weather map of Spain: a rain cloud over Bilbao in the north, a cloud over Barcelona in the north-east, wind over Madrid in the centre, and a sun with 38 degrees over Sevilla in the south"><rect x="0" y="0" width="360" height="260" fill="#ffffff"/><polygon points="30,70 70,48 140,50 200,54 250,62 300,78 325,92 312,118 285,140 270,160 262,190 238,212 190,228 150,236 115,226 90,210 78,180 70,150 62,120 48,100" fill="#bbf7d0" stroke="#334155" stroke-width="2"/><line x1="25" y1="52" x2="25" y2="30" stroke="#1f2937" stroke-width="2"/><polygon points="20,32 25,22 30,32" fill="#1f2937"/><text x="25" y="16" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">N</text><ellipse cx="152" cy="34" rx="11" ry="7" fill="#c7d2fe" stroke="#334155"/><ellipse cx="166" cy="29" rx="12" ry="9" fill="#c7d2fe" stroke="#334155"/><ellipse cx="179" cy="35" rx="10" ry="6" fill="#c7d2fe" stroke="#334155"/><line x1="152" y1="44" x2="149" y2="52" stroke="#334155" stroke-width="2"/><line x1="164" y1="44" x2="161" y2="52" stroke="#334155" stroke-width="2"/><line x1="176" y1="44" x2="173" y2="52" stroke="#334155" stroke-width="2"/><circle cx="165" cy="70" r="3" fill="#1f2937"/><text x="165" y="86" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">Bilbao</text><ellipse cx="312" cy="60" rx="11" ry="7" fill="#c7d2fe" stroke="#334155"/><ellipse cx="326" cy="55" rx="12" ry="9" fill="#c7d2fe" stroke="#334155"/><ellipse cx="339" cy="61" rx="10" ry="6" fill="#c7d2fe" stroke="#334155"/><circle cx="300" cy="100" r="3" fill="#1f2937"/><text x="296" y="116" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">Barcelona</text><path d="M188,118 q8,-6 16,0 t16,0" fill="none" stroke="#334155" stroke-width="2"/><path d="M192,128 q8,-6 16,0 t16,0" fill="none" stroke="#334155" stroke-width="2"/><path d="M188,138 q8,-6 16,0 t16,0" fill="none" stroke="#334155" stroke-width="2"/><circle cx="165" cy="135" r="3" fill="#1f2937"/><text x="165" y="151" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">Madrid</text><line x1="134" y1="192" x2="166" y2="192" stroke="#334155" stroke-width="2"/><line x1="150" y1="176" x2="150" y2="208" stroke="#334155" stroke-width="2"/><line x1="139" y1="181" x2="161" y2="203" stroke="#334155" stroke-width="2"/><line x1="161" y1="181" x2="139" y2="203" stroke="#334155" stroke-width="2"/><circle cx="150" cy="192" r="10" fill="#fde68a" stroke="#334155" stroke-width="2"/><text x="182" y="197" font-family="sans-serif" font-size="13" fill="#1f2937">38°</text><circle cx="110" cy="200" r="3" fill="#1f2937"/><text x="105" y="218" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1f2937">Sevilla</text></svg>`,
        options: [
          "En el norte, en Bilbao, hace sol.",
          "En el centro, en Madrid, llueve.",
          "En el noreste, en Barcelona, hace viento.",
          "En el sur, en Sevilla, hace sol y hace calor.",
        ],
        answerIndex: 3,
        explanation:
          "The map shows a sun and 38° beside Sevilla in the south: *hace sol y hace calor*. Each wrong option borrows a symbol from the wrong city: Bilbao has a rain cloud (*llueve*), Madrid has wind lines (*hace viento*), and Barcelona has a cloud (*está nublado*).",
        difficulty: "core",
        guideRef: "weather-map",
        hints: ["Match each symbol to a weather phrase: sun, rain cloud, plain cloud, wind lines.", "Check both the place and the weather in each sentence."],
        strategy: "Eliminate options",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q10",
        question: "Complete with *ir a* + infinitive: 'Tomorrow it's going to be sunny.' → *Mañana ___ sol.*",
        answer: { type: "text", accept: ["va a hacer", "va a hacer sol", "mañana va a hacer sol"] },
        traps: [
          { spec: { type: "text", accept: ["va a hace", "va a hace sol", "mañana va a hace sol"] }, feedback: "After *va a* use the infinitive: *hacer*, not *hace*." },
          { spec: { type: "text", accept: ["va hacer", "va hacer sol", "mañana va hacer sol"] }, feedback: "Don't drop the little *a*: *va **a** hacer*." },
        ],
        solution: ["'It's sunny' = *hace sol*, so the verb to put in the future is *hacer*.", "Immediate future: *va* (it) + *a* + infinitive *hacer*.", "**Mañana va a hacer sol.**"],
        commonError: "*Va hacer* — in speech the two *a* sounds blend, but in writing the *a* must be there.",
        difficulty: "core",
        guideRef: "weather-and-activities",
        hints: ["What's the infinitive of *hace*?", "Frame: *va* + *a* + infinitive."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q11",
        question: "Translate into Spanish: 'When it's nice weather, we play football.'",
        answer: {
          type: "text",
          accept: [
            "cuando hace buen tiempo jugamos al fútbol",
            "cuando hace buen tiempo nosotros jugamos al fútbol",
            "jugamos al fútbol cuando hace buen tiempo",
            "nosotros jugamos al fútbol cuando hace buen tiempo",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["cuando hace buen tiempo jugamos fútbol", "jugamos fútbol cuando hace buen tiempo"] }, feedback: "In Spain, *jugar* needs *a* + article: *jugamos **al** fútbol*." },
          { spec: { type: "text", accept: ["cuando hace buen tiempo juegamos al fútbol"] }, feedback: "*Nosotros* is outside the boot — no stem change: *jugamos*." },
        ],
        solution: [
          "'When it's nice weather' = *cuando hace buen tiempo*.",
          "'We play' = *jugamos* (no u→ue in the *nosotros* form).",
          "Ball games: *jugar a* + *el fútbol* → *al fútbol*.",
          "**Cuando hace buen tiempo, jugamos al fútbol.**",
        ],
        difficulty: "core",
        guideRef: "weather-and-activities",
        hints: ["Frame: *Cuando* + weather, + activity.", "*Jugar* is a boot verb — is *nosotros* inside the boot? And what little word follows *jugar*?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q12",
        question: "Fill the gap with the preterite of *hay*: *Anoche ___ una tormenta enorme.*",
        answer: { type: "text", accept: ["hubo", "anoche hubo una tormenta enorme"] },
        traps: [
          { spec: { type: "text", accept: ["hay"] }, feedback: "*Anoche* = last night, so you need the past: *hubo*." },
          { spec: { type: "text", accept: ["había"] }, feedback: "*Había* is a different past tense (the imperfect). For one finished event, use the preterite: *hubo*." },
        ],
        solution: ["*Hay* comes from the verb *haber*.", "Its preterite is irregular: **hubo** (there was / there were)."],
        difficulty: "core",
        guideRef: "past-weather",
        hints: ["*Anoche* = last night — past tense.", "*Hay* = there is. 'There was' is a short irregular word beginning with *h*."],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "el-tiempo-p3-q13",
        question: "Translate into Spanish: 'Last summer it rained a lot, but this summer it's very hot.'",
        answer: {
          type: "text",
          accept: [
            "el verano pasado llovió mucho pero este verano hace mucho calor",
            "llovió mucho el verano pasado pero este verano hace mucho calor",
            "el verano pasado llovió mucho pero hace mucho calor este verano",
            "llovió mucho el verano pasado pero hace mucho calor este verano",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["el verano pasado llueve mucho pero este verano hace mucho calor"] }, feedback: "*El verano pasado* = last summer, so the first verb must be preterite: *llovió*." },
          { spec: { type: "text", accept: ["el verano pasado llovió mucho pero este verano hace muy calor"] }, feedback: "*Calor* is a noun, so 'very hot' = *mucho calor*." },
          { spec: { type: "text", accept: ["el verano pasado llovió mucho pero este verano hizo mucho calor"] }, feedback: "'This summer it **is** hot' — present: *hace*." },
        ],
        solution: [
          "'Last summer' = *el verano pasado* → preterite: *llovió mucho*.",
          "'This summer' = *este verano* → present: *hace mucho calor*.",
          "Join with *pero*: **El verano pasado llovió mucho, pero este verano hace mucho calor.**",
        ],
        commonError: "Using *muy calor*, or one tense for both halves.",
        difficulty: "challenge",
        guideRef: "past-weather",
        hints: [
          "Two time phrases, two tenses: which is past and which is present?",
          "*Llover* in the preterite loses its stem change.",
          "'Very hot' — is *calor* a noun or an adjective?",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "el-tiempo-p3-q14",
        question: "*Hace sol. Está nublado. Hay niebla.*\n\nExplain in English why these three weather phrases use three different verbs. Give one more example for each verb.",
        marks: 3,
        modelAnswer:
          "*Hace* is used with weather **nouns** — Spanish says the weather 'makes' sun, heat or wind: *hace sol*, *hace calor*, *hace viento*. *Está* is used with **adjectives** that describe the state of the sky: *está nublado* (cloudy), *está despejado* (clear). *Hay* means 'there is / there are' and goes with nouns for things that are physically there: *hay niebla* (there's fog), *hay tormenta*, *hay nubes*. So *nublado* (an adjective) takes *está*, but *nubes* (a noun) takes *hay*.",
        markScheme: [
          { point: "*Hace* + a weather noun ('it makes sun/heat'), with another example (*hace calor / frío / viento*)", keywords: ["hace", "noun", "makes"] },
          { point: "*Está* + an adjective describing the sky, with another example (*está despejado*)", keywords: ["esta", "está", "adjective", "despejado"] },
          { point: "*Hay* = 'there is' + a noun that is present, with another example (*hay tormenta / nubes*)", keywords: ["hay", "there is", "tormenta", "nubes"] },
        ],
        commonError: "Treating the three verbs as interchangeable — *hace nublado* and *está sol* are both wrong.",
        difficulty: "core",
        guideRef: "weather-expressions",
        hints: ["For each phrase, decide: is the weather word a noun or an adjective?", "Translate each literally: 'it makes sun', 'it is cloudy', 'there is fog'."],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "el-tiempo-p3-q15",
        question:
          "Write an email in Spanish (4–5 sentences) to your exchange partner Lucía about your plans for this weekend in Singapore. Include:\n\n- the forecast for Saturday and Sunday, using *va a*\n- what you're going to do if it's sunny (*si…*)\n- what you're going to do if it rains\n- a question to Lucía about the weather in Madrid",
        marks: 4,
        modelAnswer:
          "*¡Hola, Lucía! ¿Qué tal? El sábado va a hacer sol y mucho calor, pero el domingo va a llover por la tarde. Si hace sol, voy a ir al Jardín Botánico con mi familia. Si llueve, vamos a ir al cine en un centro comercial. ¿Qué tiempo va a hacer en Madrid este fin de semana? Un abrazo, Hana*\n\n(Hi Lucía! How are things? On Saturday it's going to be sunny and very hot, but on Sunday it's going to rain in the afternoon. If it's sunny, I'm going to go to the Botanic Gardens with my family. If it rains, we're going to go to the cinema in a shopping centre. What's the weather going to be like in Madrid this weekend? Love, Hana)",
        markScheme: [
          { point: "Forecast with *va a* + infinitive (*va a hacer sol*, *va a llover*)", keywords: ["va a hacer", "va a llover", "va a haber", "va a estar"] },
          { point: "*Si hace sol / buen tiempo,* + *voy a / vamos a* + infinitive", keywords: ["si hace sol", "si hace buen tiempo", "si hace calor"] },
          { point: "*Si llueve,* + a different plan", keywords: ["si llueve"] },
          { point: "A correct question: *¿Qué tiempo hace / va a hacer…?*", keywords: ["que tiempo", "qué tiempo"] },
        ],
        commonError: "Putting the future after *si* (*si va a hacer sol, voy a…*) — keep the condition in the present: *si hace sol*.",
        difficulty: "challenge",
        guideRef: "weather-and-activities",
        hints: [
          "Forecast frame: *El sábado va a* + weather infinitive.",
          "Condition frame: *Si* + present, + *voy a* + infinitive.",
          "Question frame: *¿Qué tiempo va a hacer en…?* — remember the opening *¿*.",
        ],
        strategy: "Build it up",
      },
    ],
  },
  {
    id: "el-tiempo-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "el-tiempo-p4-q01",
        question: "Explain in English the difference between *Hace calor* and *Tengo calor*, and explain why *Estoy calor* is wrong.",
        marks: 2,
        modelAnswer:
          "*Hace calor* describes the **weather** ('it is hot' — literally 'it makes heat'), whereas *tengo calor* describes **how a person feels** ('I feel hot' — literally 'I have heat'). *Estoy calor* is wrong because *calor* is a **noun** ('heat'), not an adjective, so Spanish uses *tener* ('to have') for personal feelings of heat or cold — never *estar* or *ser*.",
        markScheme: [
          {
            point: "Distinguishes weather (*hace calor* = the weather is hot) from personal feeling (*tengo calor* = I feel hot)",
            keywords: ["weather", "feel", "hace calor", "tengo calor"],
          },
          {
            point: "Explains that *calor* is a noun ('heat'), so personal feelings use *tener* ('to have'), never *estar* (*estoy calor*)",
            keywords: ["noun", "tener", "estar", "estoy"],
          },
        ],
        commonError: "Translating English 'I am hot' word-for-word as *estoy calor* or *soy calor* instead of *tengo calor*.",
        difficulty: "warmup",
        guideRef: "weather-expressions",
        hints: [
          "One phrase describes the air outside; the other describes how *you* feel.",
          "Think about what part of speech *calor* ('heat') is — noun or adjective?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q02",
        question:
          "List all **four seasons** in Spanish with their definite articles (*el / la*), and explain in English why Spanish writes *enero* and *el verano* with a lowercase letter while *Madrid* starts with a capital letter.",
        marks: 2,
        modelAnswer:
          "The four seasons are **la primavera** (spring), **el verano** (summer), **el otoño** (autumn) and **el invierno** (winter). Spanish treats months and seasons as ordinary nouns (just like *la lluvia* or *el colegio*), so they stay **lowercase** (*enero, el verano*). Only proper names — people, places and organisations such as *Madrid* — take a capital letter.",
        markScheme: [
          {
            point: "All four seasons accurately spelled with their correct articles: *la primavera, el verano, el otoño, el invierno*",
            keywords: ["la primavera", "el verano", "el otoño", "el otono", "el invierno"],
          },
          {
            point: "Explains that months and seasons are treated as ordinary nouns (lowercase), whereas *Madrid* is a proper name / place so it takes a capital letter",
            keywords: ["proper", "noun", "lowercase", "place", "capital"],
          },
        ],
        commonError: "Writing *el primavera* instead of feminine *la primavera*, dropping the *ñ* in *otoño*, or capitalising Spanish months and seasons as in English.",
        difficulty: "warmup",
        guideRef: "seasons-and-months",
        hints: [
          "Three seasons are masculine (*el*) and one is feminine (*la*).",
          "In Spanish, which kinds of words get a capital letter — ordinary nouns or proper names like cities?",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q03",
        question:
          "Correct **all three** errors in this Spanish weather description and briefly explain each fix in English:\n\n> *Hoy llove mucho, hay mucho niebla y está mucho nublado.*",
        marks: 3,
        modelAnswer:
          "Corrected sentence: **Hoy llueve mucho, hay mucha niebla y está muy nublado.**\n\n1. *llove* → **llueve**: *llover* is a stem-changing verb (o→ue) in the present tense.\n2. *mucho niebla* → **mucha niebla**: after *hay*, *mucho* agrees with the noun, and *la niebla* is feminine singular.\n3. *mucho nublado* → **muy nublado**: *nublado* is an adjective describing the sky, so it takes *muy*, not *mucho*.",
        markScheme: [
          {
            point: "*llove* → *llueve* (stem change o→ue in *llover*)",
            keywords: ["llueve", "stem", "llover"],
          },
          {
            point: "*mucho niebla* → *mucha niebla* (*la niebla* is feminine singular so *mucho* agrees)",
            keywords: ["mucha niebla", "feminine", "la niebla"],
          },
          {
            point: "*mucho nublado* → *muy nublado* (*nublado* is an adjective so it takes *muy*)",
            keywords: ["muy nublado", "adjective", "muy"],
          },
        ],
        commonError: "Correcting *mucho nublado* to *muy nublado* but forgetting that *mucho* must also agree as feminine *mucha* before *niebla*.",
        difficulty: "core",
        guideRef: "weather-expressions",
        hints: [
          "There is one error in each of the three clauses: a verb spelling, a gender agreement and a *muy / mucho* choice.",
          "Check *llover* (o→ue), the gender of *la niebla*, and whether *nublado* is a noun or an adjective.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q04",
        question:
          "Translate these three weather-map statements into **Spanish**, writing every number **in words**:\n\n1. Valencia is in the east of Spain.\n2. Today it is 26 degrees in Barcelona.\n3. In the Pyrenees it is 2 degrees below zero.",
        marks: 3,
        modelAnswer:
          "1. **Valencia está en el este de España.**\n2. **Hoy hace veintiséis grados en Barcelona.** (Also acceptable: *Hoy en Barcelona la temperatura es de veintiséis grados.*)\n3. **En los Pirineos hace dos grados bajo cero.** (Also acceptable: *En los Pirineos hace menos dos grados.*)",
        markScheme: [
          {
            point: "*Valencia está en el este de España* (uses *está* for location, masculine *el este*)",
            keywords: ["valencia", "está", "esta", "en el este"],
          },
          {
            point: "*Hoy hace veintiséis grados en Barcelona* (*hace* + *veintiséis* with accent + plural *grados*)",
            keywords: ["veintiséis", "veintiseis", "grados", "barcelona"],
          },
          {
            point: "*En los Pirineos hace dos grados bajo cero* (or *menos dos grados*)",
            keywords: ["pirineos", "bajo cero", "menos dos"],
          },
        ],
        commonError: "Writing *Valencia es en el este* (location always uses *estar*), confusing *este* (east) with *oeste* (west), or dropping the accent on *veintiséis*.",
        difficulty: "core",
        guideRef: "weather-map",
        hints: [
          "For sentence 1, which verb gives location (*ser* or *estar*), and is east *este* or *oeste*?",
          "For sentence 2, remember the accent on *veintiséis* and use *hace* + *grados*.",
          "For sentence 3, 'below zero' is *bajo cero* (or *menos* + number).",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q05",
        question:
          "Explain in English **three grammar rules** you must apply when changing *Hoy llueve, hace frío y nieva* into the past tense (*Ayer llovió e hizo frío y nevó*).",
        marks: 3,
        modelAnswer:
          "1. **Stem changes disappear in the preterite:** *llueve* (o→ue) becomes **llovió** (not *lluevió*) and *nieva* (e→ie) becomes **nevó** (not *nievó*) because the stress moves off the stem onto the ending.\n2. **Accents depend on regular vs irregular preterite:** regular *llovió* and *nevó* need a written accent on the stressed final *-ó*, whereas irregular **hizo** is stressed on its stem and takes **no** accent.\n3. ***y* changes to *e* before *hizo*:** because the *h* is silent, *hizo* begins with an 'ee' sound, so 'and' becomes **e** (*llovió e hizo frío*) to stop two 'ee' sounds clashing.",
        markScheme: [
          {
            point: "Stem changes disappear in the preterite (*llueve → llovió*, *nieva → nevó*, not *lluevió / nievó*)",
            keywords: ["stem", "llovió", "llovio", "nevó", "nevo"],
          },
          {
            point: "Accents: regular *llovió* and *nevó* take an accent on *-ó*, while irregular *hizo* takes no accent",
            keywords: ["accent", "hizo", "stress", "irregular"],
          },
          {
            point: "*y* changes to *e* before *hizo* because *h* is silent and *hizo* starts with an 'ee' sound (*e hizo*)",
            keywords: ["e hizo", "silent", "ee", "sound"],
          },
        ],
        commonError: "Putting an accent on *hizo* (*hizó*), keeping the present stem changes (*lluevió, nievó*), or writing *y hizo* instead of *e hizo*.",
        difficulty: "core",
        guideRef: "past-weather",
        hints: [
          "Look first at what happened to the vowels inside *llueve → llovió* and *nieva → nevó*.",
          "Next compare the written accents on *llovió* and *nevó* versus *hizo*.",
          "Finally look at the little word connecting *llovió* and *hizo* — why isn't it *y*?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q06",
        question:
          "Translate this short message into **Spanish**:\n\n> 'Normally, when it's cool and clear, I go for a walk in the park. Tomorrow it's going to be stormy. If there is a storm, I'm going to stay at home and do my homework.'",
        marks: 3,
        modelAnswer:
          "*Normalmente, cuando hace fresco y está despejado, doy un paseo por el parque. Mañana va a haber tormenta. Si hay tormenta, voy a quedarme en casa y hacer los deberes.* (Also acceptable: *me voy a quedar en casa y voy a hacer los deberes*.)",
        markScheme: [
          {
            point: "Habit with *cuando* + present: *Normalmente, cuando hace fresco y está despejado, doy un paseo por el parque*",
            keywords: ["cuando", "hace fresco", "despejado", "doy un paseo"],
          },
          {
            point: "Forecast using *va a haber*: *Mañana va a haber tormenta*",
            keywords: ["mañana", "manana", "va a haber", "tormenta"],
          },
          {
            point: "Conditional plan using *si* (no accent) + present *hay*, then *voy a quedarme* (or *me voy a quedar*) and *hacer los deberes*",
            keywords: ["si hay tormenta", "quedarme", "me voy a quedar", "deberes"],
          },
        ],
        commonError: "Writing *va a hay tormenta* instead of the infinitive *va a haber tormenta*, using *dar* instead of *doy un paseo*, or putting the future after *si* (*si va a haber tormenta*).",
        difficulty: "core",
        guideRef: "weather-and-activities",
        hints: [
          "Sentence 1 is a habit: *cuando* + present weather (*hace fresco y está despejado*), + present *yo* form of *dar un paseo* (*doy*).",
          "Sentence 2 is a forecast: what is the infinitive of *hay* after *va a*?",
          "Sentence 3 is a plan: *si* (no accent) + present *hay tormenta*, then *voy a* + infinitives.",
        ],
        strategy: "Build it up",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q07",
        question:
          "Read the forecast for Spain and answer all four questions in **English**.\n\n> **Pronóstico del viernes.** En el noroeste, en Galicia, hay mucha niebla por la mañana y llueve por la tarde; la temperatura máxima es de dieciséis grados. En el centro, en Madrid, hace fresco por la mañana (seis grados), pero hace sol por la tarde (veintiún grados). En el este, en Valencia, hace mucho viento y está nublado; máxima de veintidós grados. En el suroeste, en Huelva, está despejado y hace treinta y tres grados.\n\n1. What is the weather like in Galicia in the morning and in the afternoon?\n2. What are the lowest and highest temperatures in Madrid?\n3. Which region/city is windy and cloudy, and what is its maximum temperature?\n4. Where is it clear and 33 degrees?",
        marks: 4,
        modelAnswer:
          "1. In Galicia it is **very foggy in the morning** and **raining in the afternoon**.\n2. In Madrid the lowest temperature is **6 degrees** (in the morning) and the highest is **21 degrees** (in the afternoon).\n3. **The east / Valencia** is very windy and cloudy, with a maximum temperature of **22 degrees**.\n4. It is clear and 33 degrees in **the south-west / Huelva**.",
        markScheme: [
          {
            point: "Galicia: very foggy in the morning and raining in the afternoon",
            keywords: ["fog", "foggy", "rain", "raining"],
          },
          {
            point: "Madrid: 6 degrees (morning/lowest) and 21 degrees (afternoon/highest)",
            keywords: ["6", "six", "21", "twenty-one"],
          },
          {
            point: "The east / Valencia, with a maximum temperature of 22 degrees",
            keywords: ["east", "valencia", "22", "twenty-two"],
          },
          {
            point: "The south-west / Huelva",
            keywords: ["south-west", "southwest", "huelva"],
          },
        ],
        commonError: "Confusing *noroeste* (north-west) with *noreste* (north-east), mixing up *suroeste* (south-west) with *sureste* (south-east), or misreading *veintiún* (21) and *veintidós* (22).",
        difficulty: "core",
        guideRef: "weather-map",
        hints: [
          "Match each question to its sentence in the forecast: Galicia, Madrid, Valencia, Huelva.",
          "Convert the written Spanish numbers carefully: *seis, dieciséis, veintiún, veintidós, treinta y tres*.",
          "Remember that *oeste* (with the extra *o*) is **west**, so *suroeste* = south-west.",
        ],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q08",
        question:
          "Use this weather log from **yesterday** in Santander to write a 4-sentence past-tense weather report in **Spanish** (*Ayer en Santander…*). Include every time of day and every weather condition accurately in the **preterite** (and watch the word for 'and' before *hizo*!).\n\n| Time of day | Weather |\n|---|---|\n| morning (*por la mañana*) | cool and clear sky |\n| midday (*a mediodía*) | cloudy and windy |\n| afternoon (*por la tarde*) | heavy rain and thunder |\n| evening (*por la noche*) | fog and cold |",
        marks: 4,
        modelAnswer:
          "*Ayer en Santander por la mañana hizo fresco y estuvo despejado. A mediodía estuvo nublado e hizo viento. Por la tarde llovió mucho y tronó. Por la noche hubo niebla e hizo frío.*\n\n(Yesterday in Santander in the morning it was cool and clear. At midday it was cloudy and windy. In the afternoon it rained a lot and thundered. In the evening there was fog and it was cold.)",
        markScheme: [
          {
            point: "Morning: *por la mañana hizo fresco y estuvo despejado* (both irregular preterites without accents)",
            keywords: ["hizo fresco", "estuvo despejado", "mañana", "manana"],
          },
          {
            point: "Midday: *a mediodía estuvo nublado e hizo viento* (*estuvo* + *e hizo*)",
            keywords: ["mediodía", "mediodia", "estuvo nublado", "e hizo viento", "hizo viento"],
          },
          {
            point: "Afternoon: *por la tarde llovió mucho y tronó* (accent on *-ó*, no stem changes)",
            keywords: ["llovió", "llovio", "mucho", "tronó", "trono"],
          },
          {
            point: "Evening: *por la noche hubo niebla e hizo frío* (*hubo* + *e hizo frío*)",
            keywords: ["hubo niebla", "e hizo frío", "e hizo frio", "hizo frío", "hizo frio"],
          },
        ],
        commonError: "Writing *y hizo* instead of *e hizo*, putting accents on irregular *hizo / estuvo / hubo*, or keeping stem changes in *llovió* and *tronó* (*lluevió, truenó*).",
        difficulty: "challenge",
        guideRef: "past-weather",
        hints: [
          "Match each weather item to its preterite family: *hizo* (+ fresco, viento, frío), *estuvo* (+ despejado, nublado), *llovió / tronó*, *hubo* (+ niebla).",
          "Check accents: *llovió* and *tronó* need an accent; *hizo, estuvo, hubo* take NONE.",
          "Whenever 'and' comes right before *hizo*, change *y* to *e* (*e hizo*).",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q09",
        question:
          "Your Spanish pen-pal in **Madrid** and your cousin in **Buenos Aires (Argentina)** are comparing their year. Write 4 sentences in **Spanish** comparing the seasons and weather in the two cities in **January** and in **July**. Include:\n\n- the season and weather in Madrid in January and in July\n- the season and weather in Buenos Aires in January and in July\n- at least two frequency words (*siempre, normalmente, a veces, casi nunca, nunca*)\n- lowercase spelling for all months and seasons",
        marks: 4,
        modelAnswer:
          "*En Madrid, en enero es invierno y normalmente hace mucho frío, pero en julio es verano y siempre hace mucho calor. En cambio, en Buenos Aires las estaciones son al revés porque está al sur del ecuador. En enero es verano en Buenos Aires y normalmente hace calor y sol. En julio es invierno allí, hace fresco o frío, pero casi nunca nieva.*\n\n(In Madrid, in January it's winter and it's normally very cold, but in July it's summer and it's always very hot. By contrast, in Buenos Aires the seasons are the other way round because it's south of the equator. In January it's summer in Buenos Aires and it's normally hot and sunny. In July it's winter there, it's cool or cold, but it hardly ever snows.)",
        markScheme: [
          {
            point: "Accurately describes Madrid in January (winter, cold) and July (summer, hot)",
            keywords: ["madrid", "invierno", "verano", "frío", "frio", "calor"],
          },
          {
            point: "Accurately flips the seasons for Buenos Aires / Argentina: summer & hot in January, winter & cool/cold in July",
            keywords: ["buenos aires", "argentina", "enero", "julio"],
          },
          {
            point: "Uses at least two frequency words accurately (*siempre, normalmente, a veces, casi nunca, nunca*)",
            keywords: ["siempre", "normalmente", "a veces", "casi nunca", "nunca"],
          },
          {
            point: "Keeps months and seasons lowercase (*enero, julio, invierno, verano*) and uses correct weather expressions (*hace frío / calor*, not *muy calor*)",
            keywords: ["hace", "en enero", "en julio"],
          },
        ],
        commonError: "Forgetting to reverse the seasons for Argentina (putting winter in January for Buenos Aires), capitalising *Enero / Julio*, or writing *hace muy calor* instead of *mucho calor*.",
        difficulty: "challenge",
        guideRef: "seasons-and-months",
        hints: [
          "Remember: Spain is north of the equator (January = *invierno*, July = *verano*); Argentina is south of the equator, so flip them!",
          "Drop in frequency words like *normalmente, siempre, a veces* or *casi nunca* before the weather verb.",
          "Check every month and season — all lowercase (*enero, julio, invierno, verano*) — and use *mucho* with *calor / frío*.",
        ],
        strategy: "Build it up",
      },
      {
        kind: "written",
        id: "el-tiempo-p4-q10",
        question:
          "Your class is planning a **three-day trip to Barcelona** (Friday, Saturday and Sunday). Look at the forecast and write a 5-sentence plan in **Spanish** for the group using *nosotros* (*vamos a…*):\n\n| Day | Forecast | Group plan |\n|---|---|---|\n| Friday (*el viernes*) | sunny, 24 °C | go to the beach |\n| Saturday (*el sábado*) | windy and cloudy | go for a walk or go to the shopping centre |\n| Sunday (*el domingo*) | possible rain / possible clear sky | if it rains: watch a film; if it's clear: play football in the park |\n\nUse *va a* + infinitive for each day's forecast, write 24 in words, and use *si* + present with *vamos a* + infinitive for Sunday's two plans.",
        marks: 5,
        modelAnswer:
          "*El viernes va a hacer sol y va a hacer veinticuatro grados en Barcelona, así que vamos a ir a la playa. El sábado va a hacer viento y va a estar nublado. Por eso el sábado vamos a dar un paseo o vamos a ir al centro comercial. El domingo no sabemos si va a llover o si va a estar despejado. Si llueve, vamos a ver una película, pero si está despejado, vamos a jugar al fútbol en el parque.*\n\n(On Friday it's going to be sunny and 24 degrees in Barcelona, so we're going to go to the beach. On Saturday it's going to be windy and cloudy. Therefore on Saturday we're going to go for a walk or go to the shopping centre. On Sunday we don't know if it's going to rain or be clear. If it rains, we're going to watch a film, but if it's clear, we're going to play football in the park.)",
        markScheme: [
          {
            point: "Friday forecast with *va a hacer sol* and *veinticuatro grados* + plan *vamos a ir a la playa*",
            keywords: ["viernes", "va a hacer sol", "veinticuatro", "playa"],
          },
          {
            point: "Saturday forecast with *va a hacer viento* and *va a estar nublado* (using infinitives *hacer* and *estar*)",
            keywords: ["sábado", "sabado", "va a hacer viento", "estar nublado"],
          },
          {
            point: "Saturday group plan using *vamos a*: *dar un paseo* and/or *ir al centro comercial*",
            keywords: ["vamos a", "dar un paseo", "centro comercial"],
          },
          {
            point: "Sunday rain plan with *si llueve* (present, no accent on *si*) + *vamos a ver una película*",
            keywords: ["si llueve", "película", "pelicula", "vamos a ver"],
          },
          {
            point: "Sunday clear-sky plan with *si está despejado* + *vamos a jugar al fútbol en el parque*",
            keywords: ["despejado", "jugar al fútbol", "jugar al futbol", "parque"],
          },
        ],
        commonError: "Conjugating verbs after *va a* (*va a está nublado*), putting the future after *si* (*si va a llover*), or dropping *al* in *jugar al fútbol*.",
        difficulty: "challenge",
        guideRef: "weather-and-activities",
        hints: [
          "For every forecast use singular *va a* + infinitive: *va a hacer sol, va a hacer viento, va a estar nublado, va a llover, va a estar despejado*.",
          "For every group plan use *vamos a* + infinitive (*vamos a ir, vamos a dar un paseo, vamos a ver, vamos a jugar al fútbol*).",
          "After *si* ('if', no accent), switch back to the **present tense**: *Si llueve,…* and *Si está despejado,…*.",
        ],
        strategy: "Build it up",
      },
    ],
  },
];
