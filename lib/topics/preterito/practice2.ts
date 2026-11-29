import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ---------------------------- PRACTICE PAPER 3 ----------------------------
  {
    id: "preterito-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "preterito-p3-q01",
        question: "Write the *vosotros* form of *bailar* (to dance) in the preterite.",
        answer: { type: "text", accept: ["bailasteis", "vosotros bailasteis", "vosotras bailasteis"] },
        solution: [
          "Regular *-ar* verb → stem *bail-*.",
          "*Vosotros* preterite ending for *-ar* verbs: *-asteis*.",
          "→ **bailasteis** (you lot danced).",
        ],
        traps: [
          { spec: { type: "text", accept: ["bailastes", "vosotros bailastes"] }, feedback: "*Bailastes* isn't a standard form. The *vosotros* ending is *-asteis* (think *-aste* + *-is*)." },
          { spec: { type: "text", accept: ["bailáis", "vosotros bailáis"] }, feedback: "*Bailáis* is present ('you lot dance'). You need the past." },
        ],
        difficulty: "warmup",
        guideRef: "regular-ar-preterite",
        hints: ["Start from the *tú* form *bailaste* — the *vosotros* form adds *-is*."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "preterito-p3-q02",
        question: "Write the *yo* form of *vivir* (to live) in the preterite.",
        answer: { type: "text", accept: ["viví", "yo viví"] },
        solution: [
          "Regular *-ir* verb → stem *viv-*.",
          "*Yo* ending for *-er/-ir* verbs: *-í* (with an accent).",
          "→ **viví** (I lived).",
        ],
        traps: [
          { spec: { type: "text", accept: ["vivo", "yo vivo"] }, feedback: "*Vivo* is present ('I live'). You need the past." },
          { spec: { type: "text", accept: ["vivé", "yo vivé"] }, feedback: "*-é* is the *-ar* ending. *Vivir* is *-ir*: *-í*." },
          { spec: { type: "text", accept: ["vivió"] }, feedback: "*Vivió* = he/she lived. For 'I', the ending is *-í*." },
        ],
        difficulty: "warmup",
        guideRef: "regular-er-ir-preterite",
        hints: ["*-ir* verb, *yo*, past: one vowel with an accent."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "preterito-p3-q03",
        question: "Write the *ella* form of *tener* (to have) in the preterite.",
        answer: { type: "text", accept: ["tuvo", "ella tuvo"] },
        solution: [
          "*Tener* → irregular preterite stem *tuv-*.",
          "*Él/ella* ending for irregular stems: *-o* (no accent).",
          "→ **tuvo** (she had).",
        ],
        traps: [
          { spec: { type: "text", accept: ["tenió", "ella tenió"] }, feedback: "*Tener* isn't regular in the preterite — the stem changes to *tuv-*." },
          { spec: { type: "text", accept: ["tiene", "ella tiene"] }, feedback: "*Tiene* is present ('she has'). You need the past." },
          { spec: { type: "text", accept: ["tuve"] }, feedback: "*Tuve* = I had. For *ella*, the ending is *-o*." },
        ],
        commonError: "Adding an accent: *tuvó*. Irregular preterite stems never take one.",
        difficulty: "warmup",
        guideRef: "irregular-preterites",
        hints: ["Irregular stem *tuv-*; the *ella* ending has no accent."],
        strategy: "Mind the accent",
      },
      {
        kind: "short",
        id: "preterito-p3-q04",
        question: "Translate into Spanish: 'last night'.",
        answer: { type: "text", accept: ["anoche", "ayer por la noche", "la noche pasada", "ayer noche"] },
        solution: [
          "Spanish has a single word for 'last night': *anoche*.",
          "(*Ayer por la noche* — 'yesterday at night' — also works.)",
          "→ **anoche**.",
        ],
        traps: [
          { spec: { type: "text", accept: ["esta noche"] }, feedback: "*Esta noche* = tonight (still to come). 'Last night' = *anoche*." },
          { spec: { type: "text", accept: ["anteayer"] }, feedback: "*Anteayer* = the day before yesterday. 'Last night' = *anoche*." },
        ],
        difficulty: "warmup",
        guideRef: "past-time-phrases",
        hints: ["It's one word that sounds a bit like *noche*."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "preterito-p3-q05",
        question: "Translate into English: *Mis primos pasaron las vacaciones en Málaga.*",
        answer: {
          type: "text",
          accept: [
            "My cousins spent the holidays in Málaga",
            "my cousins spent the holidays in Malaga",
            "my cousins spent their holidays in Málaga",
            "my cousins spent their holidays in Malaga",
            "my cousins spent the holiday in Málaga",
            "my cousins spent the holiday in Malaga",
            "my cousins spent their holiday in Málaga",
            "my cousins spent their holiday in Malaga",
            "my cousins spent the vacation in Málaga",
            "my cousins spent the vacation in Malaga",
            "my cousins spent their vacation in Málaga",
            "my cousins spent their vacation in Malaga",
          ],
        },
        solution: [
          "*Mis primos* = my cousins (*ellos*).",
          "*Pasaron*: *pasar* + *-aron* = they spent (time). With time, *pasar* means 'to spend'.",
          "*las vacaciones* = the holidays.",
          "→ **My cousins spent the holidays in Málaga.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["my cousins spend the holidays in Málaga", "my cousins spend the holidays in Malaga", "my cousins spend their holidays in Málaga", "my cousins spend their holidays in Malaga"] }, feedback: "*-aron* is a past ending: 'they spent', not 'they spend'." },
          { spec: { type: "text", accept: ["my cousins passed the holidays in Málaga", "my cousins passed the holidays in Malaga"] }, feedback: "Good thinking, but with a period of time *pasar* means 'to spend' in natural English." },
        ],
        difficulty: "core",
        guideRef: "regular-ar-preterite",
        hints: [
          "What do the endings of *pasaron* tell you: who, and when?",
          "*Pasar* + a period of time = to spend (time).",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "preterito-p3-q06",
        question: "Write the *él* form of *ver* (to see / watch) in the preterite.",
        answer: { type: "text", accept: ["vio", "él vio"] },
        solution: [
          "*Ver* follows the *-er* pattern, with the stem *v-*: *vi, viste, vio…*",
          "*v + io* is only one syllable, so it needs **no accent**.",
          "→ **vio** (he saw).",
        ],
        traps: [
          { spec: { type: "text", accept: ["ve", "él ve"] }, feedback: "*Ve* is present ('he sees'). You need the past." },
          { spec: { type: "text", accept: ["vi"] }, feedback: "*Vi* = I saw. For *él*, add *-o*: *vio*." },
          { spec: { type: "text", accept: ["veió", "él veió"] }, feedback: "The stem of *ver* in the preterite is just *v-*: *vio*." },
        ],
        commonError: "Writing *vió* — one-syllable forms (*vi, vio, fui, fue, di, dio*) never take an accent.",
        difficulty: "core",
        guideRef: "regular-er-ir-preterite",
        hints: [
          "The preterite stem is just *v-*. Add the *él* ending for *-er* verbs.",
          "Count the syllables. Does a one-syllable word need a written accent?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "preterito-p3-q07",
        question:
          "Explain in English why the *yo* preterite of *jugar* is spelt *jugué* and not *jugé*. Then give the *yo* preterite of **one other** *-gar* verb and **one** *-car* verb, and explain the *-car* change too.",
        marks: 3,
        modelAnswer:
          "In Spanish, *g* before *e* or *i* sounds soft, like a breathy 'h' (*gente*). *Jugé* would be pronounced 'ju-HE', which doesn't sound like *jugar* any more. Adding a silent *u* (*gue*) keeps the hard 'g' sound: *jugué*.\n\nAnother *-gar* verb: *llegar* → *llegué* (also *pagar* → *pagué*).\n\nA *-car* verb: *tocar* → *toqué*. Here *c* before *e* would sound like 'th' (or 's'), so the *c* becomes *qu* to keep the hard 'k' sound — like *queso*.",
        markScheme: [
          { point: "g before e sounds soft (like h/j); the u keeps the hard 'g' sound", keywords: ["sound", "hard", "soft", "pronounc", "keep"] },
          { point: "Correct yo form of another -gar verb", keywords: ["llegué", "llegue", "pagué", "pague", "navegué", "navegue"] },
          { point: "Correct yo form of a -car verb with qu, and why (c + e would sound like th/s)", keywords: ["toqué", "toque", "saqué", "saque", "busqué", "busque", "practiqué", "practique", "qu"] },
        ],
        commonError: "Saying the *u* is 'just a rule' — the whole point is to keep the sound of the infinitive.",
        difficulty: "core",
        guideRef: "spelling-changes",
        hints: [
          "Say *jugé* aloud with Spanish sounds. What does *ge* sound like?",
          "The verb wants to keep the sound of its infinitive. Which extra letter makes *g* hard again?",
          "*-car* verbs face the same problem with *c* + *e*: which two letters spell a 'k' sound before *e*?",
        ],
        strategy: "Say it aloud",
      },
      {
        kind: "short",
        id: "preterito-p3-q08",
        question: "Translate into Spanish: 'We were in Madrid for a week.'",
        answer: {
          type: "text",
          accept: [
            "Estuvimos en Madrid una semana",
            "estuvimos una semana en Madrid",
            "estuvimos en Madrid durante una semana",
            "estuvimos durante una semana en Madrid",
            "nosotros estuvimos en Madrid una semana",
            "nosotros estuvimos una semana en Madrid",
            "nosotros estuvimos en Madrid durante una semana",
            "nosotros estuvimos durante una semana en Madrid",
            "nosotras estuvimos en Madrid una semana",
            "nosotras estuvimos una semana en Madrid",
            "nosotras estuvimos en Madrid durante una semana",
            "nosotras estuvimos durante una semana en Madrid",
          ],
        },
        solution: [
          "'Were' + a place = location, so the verb is *estar* (not *ser*).",
          "*Estar* → irregular preterite stem *estuv-*; *nosotros* ending *-imos* → *estuvimos*.",
          "'For a week' = *una semana* (or *durante una semana*).",
          "→ **Estuvimos en Madrid una semana.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["fuimos en madrid una semana", "fuimos en madrid durante una semana", "nosotros fuimos en madrid una semana"] }, feedback: "*Fuimos* comes from *ser*/*ir*. For being **in** a place, Spanish uses *estar*: *estuvimos*." },
          { spec: { type: "text", accept: ["estamos en madrid una semana", "estamos una semana en madrid"] }, feedback: "*Estamos* is present. 'We were' needs the preterite: *estuvimos*." },
          { spec: { type: "text", accept: ["estuvieron en madrid una semana", "estuvieron una semana en madrid"] }, feedback: "*Estuvieron* = they were. 'We were' = *estuvimos*." },
        ],
        commonError: "Using *fuimos* for location — location takes *estar*, in the past as well as the present.",
        difficulty: "core",
        guideRef: "irregular-preterites",
        hints: [
          "'Were in Madrid' is about location. Which verb 'to be' is used for location?",
          "That verb has the irregular preterite stem *estuv-*.",
          "*Nosotros* ending: *-imos*.",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "preterito-p3-q09",
        question: "Translate into Spanish: 'Last year I went to Spain.'",
        answer: {
          type: "text",
          accept: [
            "El año pasado fui a España",
            "el año pasado yo fui a España",
            "fui a España el año pasado",
            "yo fui a España el año pasado",
            "el pasado año fui a España",
            "el pasado año yo fui a España",
          ],
        },
        solution: [
          "'Last year' = *el año pasado* (*pasado* after the noun).",
          "'I went' = *fui* (preterite of *ir*, no accent).",
          "'To Spain' = *a España*.",
          "→ **El año pasado fui a España.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["el año pasado fue a España", "fue a España el año pasado"] }, feedback: "*Fue* = he/she went. 'I went' = *fui*." },
          { spec: { type: "text", accept: ["el año pasado voy a España", "el año pasado yo voy a España"] }, feedback: "*Voy* is present. *El año pasado* needs the preterite: *fui*." },
          { spec: { type: "text", accept: ["el año que viene fui a España", "el próximo año fui a España"] }, feedback: "That time phrase means 'next year'. 'Last year' = *el año pasado*." },
        ],
        difficulty: "core",
        guideRef: "past-time-phrases",
        hints: [
          "'Last year': which word means 'last', and where does it go?",
          "'I went' — the *yo* preterite of *ir*.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "preterito-p3-q10",
        question: "Rewrite this sentence about the past, starting with *El sábado pasado*:\n\n    El sábado que viene voy a ir al cine.",
        answer: {
          type: "text",
          accept: ["El sábado pasado fui al cine", "el sábado pasado yo fui al cine", "el pasado sábado fui al cine", "el pasado sábado yo fui al cine"],
        },
        solution: [
          "*Voy a ir* = I'm going to go (near future, *yo*).",
          "The past of 'I go' is *fui* — the *voy a* part disappears completely.",
          "→ **El sábado pasado fui al cine.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["el sábado pasado voy a ir al cine"] }, feedback: "You changed the time phrase but not the verb. *Pasado* needs the preterite." },
          { spec: { type: "text", accept: ["el sábado pasado fue al cine"] }, feedback: "*Fue* = he/she went. Keep the person: *yo* → *fui*." },
          { spec: { type: "text", accept: ["el sábado pasado voy al cine"] }, feedback: "*Voy* is present. The past of 'I go' is *fui*." },
          { spec: { type: "text", accept: ["el sábado pasado fui a el cine"] }, feedback: "Right verb! But *a + el* always contracts to *al*: *fui al cine*." },
          { spec: { type: "text", accept: ["el sábado pasado fui a ir al cine"] }, feedback: "In the past you don't need *a ir* — just *fui al cine* ('I went to the cinema')." },
        ],
        difficulty: "core",
        guideRef: "three-tenses",
        hints: [
          "Which verb is the real action in *voy a ir*? It's *ir*.",
          "In the past you don't need the *voy a* frame — just the preterite of that verb.",
          "*Yo* preterite of *ir*: *fui*.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "preterito-p3-q11",
        question: "Write the *yo* form of *practicar* (to practise) in the preterite.",
        answer: { type: "text", accept: ["practiqué", "yo practiqué"] },
        solution: [
          "*Practicar* ends in *-car*. The *yo* ending is *-é*.",
          "*c* + *é* would lose the 'k' sound, so *c* → *qu*.",
          "→ **practiqué** (I practised).",
        ],
        traps: [
          { spec: { type: "text", accept: ["practicé", "yo practicé"] }, feedback: "Say *practicé* aloud: the *c* goes soft. *-car* verbs write *-qué*: *practiqué*." },
          { spec: { type: "text", accept: ["practicó"] }, feedback: "*Practicó* = he/she practised. For 'I', use *-é* with the spelling change." },
          { spec: { type: "text", accept: ["practico", "yo practico"] }, feedback: "*Practico* is present ('I practise'). You need the past." },
        ],
        difficulty: "core",
        guideRef: "spelling-changes",
        hints: [
          "Look at the last three letters of the infinitive.",
          "*-car* → *-qué* in the *yo* form (like *toqué*, *saqué*).",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "preterito-p3-q12",
        question: "Change this sentence into the preterite, keeping the same people:\n\n    Abrimos los regalos y comemos tarta.",
        answer: {
          type: "text",
          accept: [
            "Abrimos los regalos y comimos tarta",
            "nosotros abrimos los regalos y comimos tarta",
            "nosotras abrimos los regalos y comimos tarta",
          ],
        },
        solution: [
          "Both verbs are *nosotros*.",
          "*Abrir* is an *-ir* verb: *nosotros* present and preterite are identical → *abrimos* stays.",
          "*Comer* is an *-er* verb: present *comemos* → preterite *comimos*.",
          "→ **Abrimos los regalos y comimos tarta.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["abrimos los regalos y comemos tarta"] }, feedback: "*Abrimos* is fine as it is — but *comemos* is only present. *-er* verbs change: *comimos*." },
          { spec: { type: "text", accept: ["abrieron los regalos y comieron tarta"] }, feedback: "That's 'they'. Keep the same people (*nosotros*)." },
          { spec: { type: "text", accept: ["abrimos los regalos y comieron tarta", "abrimos los regalos y comí tarta"] }, feedback: "Keep the same person for both verbs: *nosotros* → *comimos*." },
        ],
        commonError: "Leaving *comemos* unchanged — only *-ar* and *-ir* verbs share their *nosotros* present and past forms.",
        difficulty: "core",
        guideRef: "regular-er-ir-preterite",
        hints: [
          "Find the infinitive of each verb. Which group is each in?",
          "For which groups is the *nosotros* form the same in present and past?",
          "*-er* verbs: present *-emos*, preterite *-imos*.",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "written",
        id: "preterito-p3-q13",
        question:
          "Rewrite this paragraph about your friend Carmen, changing every verb from *yo* to *ella* (and *mis* to *sus*).\n\n> El sábado fui al centro con mis amigos. Compré una camiseta y comí en un restaurante italiano. Luego hice los deberes y vi una película en casa. ¡Lo pasé genial!",
        marks: 5,
        modelAnswer:
          "*El sábado Carmen fue al centro con sus amigos. Compró una camiseta y comió en un restaurante italiano. Luego hizo los deberes y vio una película en casa. ¡Lo pasó genial!*\n\n(On Saturday Carmen went to the town centre with her friends. She bought a T-shirt and ate in an Italian restaurant. Then she did her homework and watched a film at home. She had a great time!)",
        markScheme: [
          { point: "fue al centro (ir: fui → fue, no accent) with sus amigos", keywords: ["fue al centro", "fue", "sus amigos"] },
          { point: "compró and comió, both with the accent on the ó", keywords: ["compró", "compro", "comió", "comio"] },
          { point: "hizo (c → z, no accent)", keywords: ["hizo"] },
          { point: "vio (no accent)", keywords: ["vio"] },
          { point: "lo pasó genial", keywords: ["lo pasó", "lo paso"] },
        ],
        commonError: "*Hizó* and *vió* — irregular and one-syllable preterites never carry an accent, but regular *compró / comió* always do.",
        difficulty: "challenge",
        guideRef: "irregular-preterites",
        hints: [
          "Go verb by verb. Underline each one first: *fui, compré, comí, hice, vi, pasé*.",
          "Regular verbs: *-é* → *-ó* (*-ar*), *-í* → *-ió* (*-er/-ir*).",
          "Irregulars: *fui → fue*, *hice → hizo*, *vi → vio*.",
          "Accent check: regular *-ó/-ió* keep their accent; *fue, hizo, vio* have none.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "preterito-p3-q14",
        question:
          "Write 5–6 sentences in Spanish about a trip or day out you went on (real or invented). Include:\n\n- when it was, using *hace…* (e.g. *hace dos meses*)\n- where you went and who with (*fui… / fuimos…*)\n- at least one spelling-change *yo* form (*jugué, toqué, llegué, saqué, empecé…*)\n- something another person did (*él / ella / ellos* form)\n- an opinion in the past (*fue… / lo pasé…*)",
        marks: 5,
        modelAnswer:
          "*Hace dos meses fui a Malaca con mi familia. Fuimos en autobús y llegué muy cansado. Primero visitamos el centro histórico y saqué muchas fotos. Luego mi hermana compró unos recuerdos y mis padres comieron en un restaurante típico. Por la noche paseamos por el río. ¡Fue un viaje genial y lo pasé bomba!*\n\n(Two months ago I went to Malacca with my family. We went by coach and I arrived very tired. First we visited the historic centre and I took lots of photos. Then my sister bought some souvenirs and my parents ate in a traditional restaurant. In the evening we walked along the river. It was a great trip and I had a fantastic time!)",
        markScheme: [
          { point: "When, with hace + time", keywords: ["hace"] },
          { point: "Where and who with, using fui / fuimos", keywords: ["fui", "fuimos"] },
          { point: "A correct spelling-change yo form", keywords: ["jugué", "jugue", "toqué", "toque", "llegué", "llegue", "saqué", "saque", "empecé", "empece", "busqué", "busque", "pagué", "pague", "crucé", "cruce"] },
          { point: "A correct él / ella / ellos form", keywords: ["compró", "compro", "comió", "comio", "comieron", "fue", "hizo", "visitaron", "jugó", "jugo", "salió", "salio"] },
          { point: "An opinion in the past", keywords: ["fue genial", "fue", "lo pasé", "lo pase", "me gustó", "me gusto"] },
        ],
        commonError: "Writing *hace dos meses* and then switching to the present (*voy a Malaca*) — keep every action in the preterite.",
        difficulty: "challenge",
        guideRef: "past-time-phrases",
        hints: [
          "Plan first: when, where, who with, three things that happened, your verdict.",
          "Start with *Hace + time + fui a…*",
          "Choose a spelling-change verb on purpose: *llegué*, *saqué fotos*, *jugué*, *empecé*.",
          "Add someone else: *mi hermano compró… / mis padres comieron…* — and finish with *¡Fue…!*",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "preterito-p3-q15",
        question: "Translate into Spanish: 'Normally I take the bus, but yesterday I walked.'",
        answer: {
          type: "text",
          accept: [
            "Normalmente tomo el autobús, pero ayer fui a pie",
            "normalmente tomo el autobús pero ayer fui andando",
            "normalmente tomo el autobús pero ayer fui caminando",
            "normalmente tomo el autobús pero ayer caminé",
            "normalmente tomo el autobús pero ayer anduve",
            "normalmente cojo el autobús pero ayer fui a pie",
            "normalmente cojo el autobús pero ayer fui andando",
            "normalmente cojo el autobús pero ayer fui caminando",
            "normalmente cojo el autobús pero ayer caminé",
            "normalmente cojo el autobús pero ayer anduve",
            "normalmente voy en autobús pero ayer fui a pie",
            "normalmente voy en autobús pero ayer fui andando",
            "normalmente voy en autobús pero ayer fui caminando",
            "normalmente voy en autobús pero ayer caminé",
            "normalmente voy en autobús pero ayer anduve",
            "normalmente yo tomo el autobús pero ayer fui a pie",
            "normalmente yo tomo el autobús pero ayer fui andando",
            "normalmente yo tomo el autobús pero ayer fui caminando",
            "normalmente yo tomo el autobús pero ayer caminé",
            "normalmente yo tomo el autobús pero ayer anduve",
            "normalmente yo cojo el autobús pero ayer fui a pie",
            "normalmente yo cojo el autobús pero ayer fui andando",
            "normalmente yo cojo el autobús pero ayer fui caminando",
            "normalmente yo cojo el autobús pero ayer caminé",
            "normalmente yo cojo el autobús pero ayer anduve",
            "normalmente yo voy en autobús pero ayer fui a pie",
            "normalmente yo voy en autobús pero ayer fui andando",
            "normalmente yo voy en autobús pero ayer fui caminando",
            "normalmente yo voy en autobús pero ayer caminé",
            "normalmente yo voy en autobús pero ayer anduve",
            "generalmente tomo el autobús pero ayer fui a pie",
            "generalmente tomo el autobús pero ayer fui andando",
            "generalmente tomo el autobús pero ayer fui caminando",
            "generalmente tomo el autobús pero ayer caminé",
            "generalmente tomo el autobús pero ayer anduve",
            "generalmente cojo el autobús pero ayer fui a pie",
            "generalmente cojo el autobús pero ayer fui andando",
            "generalmente cojo el autobús pero ayer fui caminando",
            "generalmente cojo el autobús pero ayer caminé",
            "generalmente cojo el autobús pero ayer anduve",
            "generalmente voy en autobús pero ayer fui a pie",
            "generalmente voy en autobús pero ayer fui andando",
            "generalmente voy en autobús pero ayer fui caminando",
            "generalmente voy en autobús pero ayer caminé",
            "generalmente voy en autobús pero ayer anduve",
            "por lo general tomo el autobús pero ayer fui a pie",
            "por lo general tomo el autobús pero ayer fui andando",
            "por lo general tomo el autobús pero ayer fui caminando",
            "por lo general tomo el autobús pero ayer caminé",
            "por lo general tomo el autobús pero ayer anduve",
            "por lo general cojo el autobús pero ayer fui a pie",
            "por lo general cojo el autobús pero ayer fui andando",
            "por lo general cojo el autobús pero ayer fui caminando",
            "por lo general cojo el autobús pero ayer caminé",
            "por lo general cojo el autobús pero ayer anduve",
            "por lo general voy en autobús pero ayer fui a pie",
            "por lo general voy en autobús pero ayer fui andando",
            "por lo general voy en autobús pero ayer fui caminando",
            "por lo general voy en autobús pero ayer caminé",
            "por lo general voy en autobús pero ayer anduve",
          ],
        },
        solution: [
          "Two time frames: *normalmente* → present; *ayer* → preterite.",
          "'I take the bus' = *tomo el autobús* (in Spain also *cojo el autobús*).",
          "'I walked' = *fui a pie* / *fui andando* (I went on foot) or *caminé*.",
          "→ **Normalmente tomo el autobús, pero ayer fui a pie.**",
        ],
        solutions: [
          { label: "With caminar", steps: ["*caminar* (to walk) is a regular *-ar* verb: *yo* preterite *caminé*.", "→ *Normalmente tomo el autobús, pero ayer caminé.*"] },
          { label: "With ir a pie", steps: ["*ir a pie* = to go on foot. *Yo* preterite of *ir*: *fui*.", "→ *Normalmente tomo el autobús, pero ayer fui a pie.*"] },
        ],
        traps: [
          { spec: { type: "text", accept: ["normalmente tomo el autobús pero ayer voy a pie", "normalmente tomo el autobús pero ayer camino", "normalmente cojo el autobús pero ayer camino", "normalmente cojo el autobús pero ayer voy a pie"] }, feedback: "The first half is right, but *ayer* needs the preterite: *fui a pie* / *caminé*." },
          { spec: { type: "text", accept: ["normalmente tomé el autobús pero ayer fui a pie", "normalmente tomé el autobús pero ayer caminé"] }, feedback: "*Normalmente* describes a routine — that's the present: *tomo*." },
          { spec: { type: "text", accept: ["normalmente tomo el autobús pero ayer caminó", "normalmente cojo el autobús pero ayer caminó"] }, feedback: "*Caminó* = he/she walked. 'I walked' = *caminé*." },
        ],
        difficulty: "challenge",
        guideRef: "three-tenses",
        hints: [
          "Two halves, two time frames. Which tense goes with *normalmente*, and which with *ayer*?",
          "'Take the bus' = *tomar el autobús* (in Spain, *coger el autobús*).",
          "'Walked': *caminar* → *caminé*, or *ir a pie* → *fui a pie*.",
        ],
        strategy: "Use the time phrase",
      },
    ],
  },

  // ---------------------------- PRACTICE PAPER 4 ----------------------------
  {
    id: "preterito-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "preterito-p4-q01",
        question:
          "Compare these two sentences:\n\n    Compro una camiseta.\n    Compró una camiseta.\n\nExplain in English what each sentence means, and say how the written accent changes both the **person** and the **tense**.",
        marks: 2,
        modelAnswer:
          "*Compro una camiseta* means 'I buy a T-shirt' (present tense, *yo*, stressed on the first syllable: *COM-pro*).\n\n*Compró una camiseta* means 'He/she bought a T-shirt' (preterite/past tense, *él / ella*, stressed on the final syllable: *com-PRÓ*). Adding the accent moves the stress to the end and changes both who did the action (*yo* → *él / ella*) and when it happened (present → past).",
        markScheme: [
          {
            point: "Compro = 'I buy' (present tense, yo)",
            keywords: ["i buy", "present", "compro"],
          },
          {
            point: "Compró = 'he/she bought' (preterite/past tense, él/ella) — the accent shifts stress and changes both person and tense",
            keywords: ["bought", "past", "preterite", "he", "she", "stress", "accent"],
          },
        ],
        commonError: "Thinking *compró* means 'I bought' — for *yo*, the *-ar* preterite ending is *-é* (*compré*), not *-ó*.",
        difficulty: "warmup",
        guideRef: "regular-ar-preterite",
        hints: [
          "Say *COM-pro* and *com-PRÓ* aloud — where does the stress fall in each?",
          "In the *-ar* preterite, *-é* means 'I' and *-ó* means 'he/she'.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "preterito-p4-q02",
        question:
          "Explain in English why *comí* and *comió* carry written accents in the preterite, whereas *vi* and *vio* (from *ver*) do **not**.",
        marks: 2,
        modelAnswer:
          "In Spanish, words ending in a vowel are normally stressed on the second-to-last syllable. *Co-MÍ* and *co-MIÓ* each have two syllables with the stress on the **last** syllable, breaking the default rule, so they need a written accent to mark the stress.\n\n*Vi* and *vio* are each only **one syllable** (in *vio*, *io* is pronounced as one quick glide), so there is no choice of syllable to mark and no written accent is needed.",
        markScheme: [
          {
            point: "Comí and comió have two syllables with stress on the last syllable (breaking the default rule), so they need an accent",
            keywords: ["two syllables", "syllables", "last syllable", "stress", "default"],
          },
          {
            point: "Vi and vio are each only one syllable (one glide), so there is no choice of syllable to mark and no accent",
            keywords: ["one syllable", "single syllable", "no accent", "glide"],
          },
        ],
        commonError: "Writing *ví* or *vió* by copying the accented endings of *comí* and *comió*.",
        difficulty: "warmup",
        guideRef: "regular-er-ir-preterite",
        hints: [
          "Count the syllables in *co-mió* and then in *vio*.",
          "A written accent shows which syllable is stressed — what happens when a word has only one syllable?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "preterito-p4-q03",
        question:
          "This short paragraph contains **three** preterite verb mistakes. Copy out the corrected paragraph in Spanish and briefly explain each fix.\n\n> Ayer me despierté a las siete y me duché. Luego yo ayudó a mi madre en la cocina. ¿Y tú? ¿Limpiastes tu dormitorio ayer?",
        marks: 3,
        modelAnswer:
          "*Ayer me desperté a las siete y me duché. Luego yo ayudé a mi madre en la cocina. ¿Y tú? ¿Limpiaste tu dormitorio ayer?*\n\n1. *me despierté* → **me desperté**: *-ar* boot verbs lose the stem change in the preterite.\n2. *ayudó* → **ayudé**: the subject is *yo*, so the *-ar* preterite ending is *-é* (not *-ó*, which means 'he/she').\n3. *limpiastes* → **limpiaste**: the *tú* preterite ending *-aste* never takes a final *-s*.",
        markScheme: [
          {
            point: "me despierté → me desperté (-ar boot verbs lose the boot in the preterite)",
            keywords: ["me desperté", "desperté", "desperte", "boot"],
          },
          {
            point: "ayudó → ayudé (yo preterite ending for -ar verbs is -é, not -ó)",
            keywords: ["ayudé", "ayude"],
          },
          {
            point: "limpiastes → limpiaste (the tú preterite ending -aste never has a final -s)",
            keywords: ["limpiaste"],
          },
        ],
        commonError: "Overlooking *limpiastes* because present-tense *tú* ends in *-s* (*limpias*), or keeping the *e → ie* boot in *despertarse*.",
        difficulty: "core",
        guideRef: "regular-ar-preterite",
        hints: [
          "Check every verb one by one: *me despierté*, *me duché*, *ayudó*, *limpiastes*.",
          "Does an *-ar* boot verb (*despertarse*) keep its *ie* stem change in the preterite?",
          "Check the ending on *yo ayudó* and the final letter of *limpiastes*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "preterito-p4-q04",
        question:
          "Translate these three sentences into Spanish, paying close attention to spelling changes and where they apply.\n\n1. Yesterday I started my homework at five.\n2. My sister played football in the park.\n3. Last night my cousins read a book.",
        marks: 3,
        modelAnswer:
          "1. *Ayer empecé los deberes a las cinco.* (also *mis deberes*)\n2. *Mi hermana jugó al fútbol en el parque.*\n3. *Anoche mis primos leyeron un libro.*",
        markScheme: [
          {
            point: "Ayer empecé los deberes a las cinco (empezar → empecé: z → c in yo, no boot)",
            keywords: ["empecé", "empece", "deberes"],
          },
          {
            point: "Mi hermana jugó al fútbol en el parque (regular jugó: no u and no boot in ella)",
            keywords: ["jugó", "jugo", "fútbol", "futbol"],
          },
          {
            point: "Anoche mis primos leyeron un libro (leer → leyeron: i → y in ellos)",
            keywords: ["leyeron", "libro"],
          },
        ],
        commonError: "Writing *juguó* or *juegó* for *ella* (the *-gar* change is *yo* only and there is no boot), or writing *leieron* instead of *leyeron*.",
        difficulty: "core",
        guideRef: "spelling-changes",
        hints: [
          "Sentence 1: *empezar* ends in *-zar* — how does the *yo* form change before *-é*?",
          "Sentence 2: *mi hermana* = *ella* — remember *-gar* changes happen ONLY in *yo*, and *jugar* loses its boot.",
          "Sentence 3: *leer* turns *i* into *y* in *él / ella* (*leyó*) and *ellos* (*leyeron*).",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "preterito-p4-q05",
        question:
          "Translate these three sentences into Spanish.\n\n1. Yesterday it was very hot and sunny.\n2. Last week it rained a lot, so I was at home all day.\n3. On Sunday I had to wash up.",
        marks: 3,
        modelAnswer:
          "1. *Ayer hizo mucho calor y (hizo) sol.*\n2. *La semana pasada llovió mucho, así que estuve en casa todo el día.*\n3. *El domingo tuve que fregar los platos.* (also *lavar los platos*)",
        markScheme: [
          {
            point: "Ayer hizo mucho calor y (hizo) sol (hizo, not fue; mucho calor, not muy calor)",
            keywords: ["hizo mucho calor", "hizo", "calor", "sol"],
          },
          {
            point: "La semana pasada llovió mucho, así que estuve en casa todo el día (feminine pasada, llovió, estuve without accent)",
            keywords: ["la semana pasada", "llovió", "llovio", "estuve"],
          },
          {
            point: "El domingo tuve que fregar / lavar los platos (tuve que + infinitive, no accent on tuve)",
            keywords: ["tuve que", "fregar", "lavar", "platos"],
          },
        ],
        commonError: "Writing *fue muy calor* instead of *hizo mucho calor*, *la semana pasado* instead of *pasada*, or conjugating the second verb after *tuve que* (*tuve que fregué*).",
        difficulty: "core",
        guideRef: "irregular-preterites",
        hints: [
          "Sentence 1: past weather uses *hizo* (not *fue*) and *mucho* before *calor*.",
          "Sentence 2: check agreement in *la semana pasada*, use *llovió* ('it rained') and *estuve* (location).",
          "Sentence 3: 'I had to' = *tuve que* + infinitive (no accent on *tuve*).",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "preterito-p4-q06",
        question:
          "In the present tense, *volver*, *dormir* and *pedir* are all boot (stem-changing) verbs. Explain in English how **-er** boot verbs and **-ir** boot verbs behave differently in the preterite, and give the *yo* and *él / ella* preterite forms of *volver* and *dormir* to prove your point.",
        marks: 3,
        modelAnswer:
          "**-er boot verbs** lose their stem change completely in the preterite and conjugate regularly: *volver* → *volví* (*yo*) and *volvió* (*él / ella*) — never *vuelví* or *vuelvió*.\n\n**-ir boot verbs** keep a small stem change (*o → u* or *e → i*), but **only** in the *él / ella* and *ellos / ellas* forms. For *dormir*, *yo* is regular (*dormí*), while *él / ella* changes *o → u* (*durmió*; and *ellos* is *durmieron*).",
        markScheme: [
          {
            point: "-er boot verbs lose the boot completely in the preterite, with volver → volví and volvió",
            keywords: ["volví", "volvi", "volvió", "volvio"],
          },
          {
            point: "-ir boot verbs keep a small vowel change (o → u or e → i) ONLY in él / ella and ellos",
            keywords: ["él", "ella", "ellos", "only", "change"],
          },
          {
            point: "Correct forms of dormir: dormí (yo — no change) and durmió (él / ella — o → u)",
            keywords: ["dormí", "dormi", "durmió", "durmio"],
          },
        ],
        commonError: "Applying the *o → u* change to the *yo* form (*durmí*) or keeping the present-tense *ue* boot in *volver* (*vuelvió*).",
        difficulty: "core",
        guideRef: "regular-er-ir-preterite",
        hints: [
          "First check *-er* boot verbs (*volver, perder*): do they keep any boot in the preterite?",
          "Then check *-ir* boot verbs (*dormir, pedir, preferir*): in which two persons do they make a small vowel change?",
          "Give both *yo* and *él / ella* for *volver* and *dormir* to contrast them clearly.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "preterito-p4-q07",
        question:
          "Turn these notes about a class trip to Barcelona into a 3–4 sentence paragraph in Spanish. Include at least **three sequencers** (*primero, luego, después, al final*) and **two past opinions** (one with *fue* or *lo pasamos*, and one using *me gustó / me gustaron* accurately).\n\n- When: two weeks ago\n- Activity 1: visited the Sagrada Familia\n- Activity 2: ate churros in a café (liked the churros)\n- Activity 3: went back home by train (had a brilliant time)",
        marks: 4,
        modelAnswer:
          "*Hace dos semanas fui a Barcelona con mi clase. Primero visitamos la Sagrada Familia. Luego comimos churros en una cafetería y me gustaron mucho los churros. Al final volvimos a casa en tren. ¡Lo pasamos bomba y fue genial!*\n\n(Two weeks ago I went to Barcelona with my class. First we visited the Sagrada Familia. Then we ate churros in a café and I liked the churros a lot. In the end we went back home by train. We had a brilliant time and it was great!)",
        markScheme: [
          {
            point: "Past time phrase with hace first: Hace dos semanas",
            keywords: ["hace dos semanas", "hace"],
          },
          {
            point: "At least three sequencers linking accurate preterite actions (visitamos, comimos, volvimos)",
            keywords: ["primero", "luego", "después", "despues", "al final"],
          },
          {
            point: "Plural past gustar / encantar opinion for los churros (me gustaron / me encantaron)",
            keywords: ["gustaron", "encantaron", "churros"],
          },
          {
            point: "Second past opinion using fue or lo pasamos / lo pasé",
            keywords: ["lo pasamos", "lo pasé", "lo pase", "fue"],
          },
        ],
        commonError: "Writing *dos semanas hace* instead of *hace dos semanas*, or using singular *me gustó los churros* instead of plural *me gustaron los churros*.",
        difficulty: "core",
        guideRef: "past-time-phrases",
        hints: [
          "'Two weeks ago' starts with *hace*: *Hace dos semanas…*",
          "Check the *nosotros* preterite of *-er* verbs (*comer* → *comimos*, *volver* → *volvimos*).",
          "Because *los churros* is plural, use *me gustaron* (or *me encantaron*), not singular *me gustó*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "preterito-p4-q08",
        question:
          "Look at this present-tense sentence:\n\n    Normalmente voy al parque con mi perro y como un helado.\n\nRewrite it for **nosotros** ('we') in **all three time frames**, starting each sentence with the time phrase given:\n\n1. **Past:** *El domingo pasado…*\n2. **Present:** *Normalmente…*\n3. **Near future:** *El domingo que viene…*\n\nThen add a fourth sentence giving an opinion about **next Sunday** (*El domingo que viene…*).",
        marks: 4,
        modelAnswer:
          "1. *El domingo pasado fuimos al parque con nuestro perro y comimos un helado.*\n2. *Normalmente vamos al parque con nuestro perro y comemos un helado.*\n3. *El domingo que viene vamos a ir al parque con nuestro perro y vamos a comer un helado.*\n4. *El domingo que viene va a ser genial.* (also *divertido / estupendo*)",
        markScheme: [
          {
            point: "Past (nosotros): El domingo pasado fuimos al parque … y comimos un helado (comimos, not comemos)",
            keywords: ["fuimos", "comimos"],
          },
          {
            point: "Present (nosotros): Normalmente vamos al parque … y comemos un helado",
            keywords: ["vamos", "comemos"],
          },
          {
            point: "Near future (nosotros): El domingo que viene vamos a ir … y (vamos a) comer un helado (infinitives after vamos a)",
            keywords: ["vamos a ir", "comer"],
          },
          {
            point: "Future opinion using va a ser + adjective (e.g. va a ser genial / divertido)",
            keywords: ["va a ser"],
          },
        ],
        commonError: "Writing *comemos* in the past sentence (forgetting that *-er* verbs change to *comimos*), or conjugating the second verb in the near future (*vamos a comemos*).",
        difficulty: "challenge",
        guideRef: "three-tenses",
        hints: [
          "Change the subject of both verbs (*ir* and *comer*) from *yo* to *nosotros* in every sentence.",
          "In the past, *ir* → *fuimos* and *-er* verb *comer* → *comimos* (different from present *comemos*!).",
          "In the near future, use *vamos a* + infinitive (*vamos a ir … y vamos a comer*).",
          "For a future opinion ('it's going to be…'), use *va a ser* + adjective.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "preterito-p4-q09",
        question:
          "Rewrite this short paragraph about **your cousins** (*mis primos*), changing the person from *yo* to *ellos* wherever needed.\n\n> El verano pasado estuve dos semanas en Valencia. Tuve suerte porque hizo sol todos los días. Leí dos libros en la playa, di un paseo por el centro y al final hice natación.",
        marks: 4,
        modelAnswer:
          "*El verano pasado mis primos estuvieron dos semanas en Valencia. Tuvieron suerte porque hizo sol todos los días. Leyeron dos libros en la playa, dieron un paseo por el centro y al final hicieron natación.*\n\n(Last summer my cousins were in Valencia for two weeks. They were lucky because it was sunny every day. They read two books on the beach, went for a walk in the town centre and in the end went swimming.)",
        markScheme: [
          {
            point: "estuvieron and tuvieron (irregular u-family stems + -ieron, no accents)",
            keywords: ["estuvieron", "tuvieron"],
          },
          {
            point: "hizo sol stays unchanged (weather is impersonal — do not change it to hicieron)",
            keywords: ["hizo sol", "hizo"],
          },
          {
            point: "leyeron (leer: i → y in ellos)",
            keywords: ["leyeron"],
          },
          {
            point: "dieron un paseo and hicieron natación (irregular ellos forms, no accents)",
            keywords: ["dieron", "hicieron"],
          },
        ],
        commonError: "Changing impersonal weather *hizo sol* to *hicieron sol*, writing *leieron* instead of *leyeron*, or writing *daron* instead of *dieron*.",
        difficulty: "challenge",
        guideRef: "irregular-preterites",
        hints: [
          "Underline all six verbs first: *estuve, tuve, hizo, leí, di, hice*.",
          "Careful with *hizo sol* — who is the subject of a weather expression? Should it change to *ellos*?",
          "*Estar*, *tener* and *hacer* keep their irregular stems (*estuv-, tuv-, hic-*) and add *-ieron* with no accents.",
          "Check *leer* (*i → y* → *leyeron*) and *dar* (takes *-er/-ir* endings → *dieron*).",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "preterito-p4-q10",
        question:
          "Your Spanish exchange partner Pablo asks about your week and your plans. Write a 5–6 sentence reply in Spanish covering **all five** bullet points:\n\n- something you **had to** do yesterday (*tuve que* + infinitive) and one activity with a spelling-change *yo* verb (*saqué, fregué, empecé, jugué, llegué, toqué…*)\n- what the **weather** was like yesterday (*hizo… / llovió / nevó*)\n- what you **normally** do after school (present tense + present time phrase)\n- what you and your family or friends **are going to do** next weekend (*vamos a* + infinitive + future time phrase)\n- an opinion about next weekend in the **near future** (*va a ser…*)",
        marks: 5,
        modelAnswer:
          "*¡Hola, Pablo! Ayer llovió mucho por la tarde, así que estuve en casa. Primero tuve que ordenar mi dormitorio y luego fregué los platos y empecé los deberes a las cinco. Normalmente después del colegio hago natación o escucho música en mi dormitorio. El fin de semana que viene vamos a ir a la playa con mis primos y vamos a comer en una terraza. ¡Va a ser genial!*\n\n(Hi Pablo! Yesterday it rained a lot in the afternoon, so I was at home. First I had to tidy my bedroom and then I washed up and started my homework at five. Normally after school I go swimming or listen to music in my bedroom. Next weekend we are going to go to the beach with my cousins and we are going to eat on a terrace. It's going to be great!)",
        markScheme: [
          {
            point: "Past obligation (tuve que + infinitive) and a correct spelling-change yo preterite (saqué, fregué, empecé, jugué, llegué, toqué, busqué, pagué)",
            keywords: ["tuve que", "saqué", "saque", "fregué", "fregue", "empecé", "empece", "jugué", "jugue", "llegué", "llegue", "toqué", "toque", "busqué", "busque", "pagué", "pague"],
          },
          {
            point: "Accurate past weather expression (hizo calor / sol / frío / buen tiempo, llovió or nevó)",
            keywords: ["hizo", "llovió", "llovio", "nevó", "nevo"],
          },
          {
            point: "Present-tense routine after school with a present time phrase (normalmente, cada día, a veces, los lunes…)",
            keywords: ["normalmente", "cada día", "cada dia", "a veces", "todos los días", "los "],
          },
          {
            point: "Near future plan for nosotros (vamos a + infinitive) with a future time phrase",
            keywords: ["vamos a", "que viene", "próxima", "proxima", "mañana", "manana"],
          },
          {
            point: "Future opinion using va a ser + adjective",
            keywords: ["va a ser"],
          },
        ],
        commonError: "Using *fue calor* for weather, conjugating the second verb after *tuve que* or *vamos a*, or giving the closing opinion in the past (*fue genial*) instead of the future (*va a ser genial*).",
        difficulty: "challenge",
        guideRef: "three-tenses",
        hints: [
          "Plan in three mini-blocks: yesterday (past) → normally (present) → next weekend (near future).",
          "Check *tuve que* + infinitive (no accent on *tuve*, keep the second verb as an infinitive) and include one *-car/-gar/-zar* *yo* form.",
          "For past weather use *hizo calor / sol / frío*, *llovió* or *nevó* — never *fue calor*.",
          "Finish with *vamos a* + infinitive and a future verdict: *¡Va a ser genial / emocionante!*",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },
];
