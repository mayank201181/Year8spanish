import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ---------------------------- PRACTICE PAPER 3 -----------------------------
  {
    id: "presente-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "presente-p3-q01",
        question: "Write the *nosotros* form of the present tense of *leer* (to read).",
        answer: { type: "text", accept: ["leemos", "nosotros leemos", "nosotras leemos"] },
        solution: ["*Leer* is a regular *-er* verb → stem *le-*.", "*nosotros* ending for *-er* verbs: *-emos* → **leemos** (yes, two *e*s)."],
        traps: [
          { spec: { type: "text", accept: ["leamos", "nosotros leamos"] }, feedback: "*-amos* is the *-ar* ending. *Leer* is *-er*: *leemos*." },
          { spec: { type: "text", accept: ["lemos", "nosotros lemos"] }, feedback: "Keep the stem *le-* and add the whole ending *-emos*: *le + emos = leemos*." },
        ],
        difficulty: "warmup",
        guideRef: "regular-verbs",
        hints: ["Take off *-er* to get the stem, then add the *nosotros* ending for *-er* verbs."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "presente-p3-q02",
        question: "Write the *yo* form of the present tense of *ver* (to see / watch).",
        answer: { type: "text", accept: ["veo", "yo veo"] },
        solution: ["*Ver* is irregular in the *yo* form only: it keeps the *e*.", "→ **veo** (*veo, ves, ve, vemos, veis, ven*)."],
        traps: [
          { spec: { type: "text", accept: ["vo", "yo vo"] }, feedback: "*Ver* keeps its *e* in the *yo* form: *veo*." },
          { spec: { type: "text", accept: ["ve", "yo ve"] }, feedback: "*Ve* is 'he/she sees'. For *yo*: *veo*." },
        ],
        difficulty: "warmup",
        guideRef: "key-irregulars",
        hints: ["Think of *___ la tele* — 'I watch TV'."],
      },
      {
        kind: "short",
        id: "presente-p3-q03",
        question: "Fill the gap with *es* or *está*:\n\n    Hoy ___ lunes.",
        answer: { type: "text", accept: ["es"] },
        solution: ["Days, dates and times are expressed with *ser*.", "→ **Hoy es lunes.**"],
        traps: [{ spec: { type: "text", accept: ["está"] }, feedback: "Days, dates and times use *ser*: *hoy es lunes*, *es la una*." }],
        difficulty: "warmup",
        guideRef: "ser-vs-estar",
        hints: ["Which verb do you use to tell the time (*___ la una*)? Days work the same way."],
      },
      {
        kind: "short",
        id: "presente-p3-q04",
        question: "Write the missing question word for 'How many brothers and sisters do you have?':\n\n    ¿___ hermanos tienes?",
        answer: { type: "text", accept: ["cuántos"] },
        solution: ["'How many' = *¿cuántos/cuántas?* — it agrees with the noun.", "*Hermanos* is masculine plural → **cuántos** (with an accent)."],
        traps: [
          { spec: { type: "text", accept: ["cuántas"] }, feedback: "*Hermanos* is masculine plural, so use *cuántos*." },
          { spec: { type: "text", accept: ["cuánto"] }, feedback: "*Cuánto* must agree with *hermanos* (plural): *cuántos*." },
        ],
        difficulty: "warmup",
        guideRef: "negatives-and-questions",
        hints: ["'How many' agrees with the noun — is *hermanos* masculine or feminine, singular or plural?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "presente-p3-q05",
        question: "Translate into English: *Mi padre se afeita y luego se viste.*",
        answer: {
          type: "text",
          accept: [
            "my father shaves and then gets dressed",
            "my dad shaves and then gets dressed",
            "my father shaves and then he gets dressed",
            "my dad shaves and then he gets dressed",
            "my father shaves and then dresses",
            "my dad shaves and then dresses",
            "my father shaves and later gets dressed",
            "my dad shaves and later gets dressed",
            "my father shaves and afterwards gets dressed",
            "my dad shaves and afterwards gets dressed",
            "my father shaves himself and then gets dressed",
            "my father shaves and then dresses himself",
            "my father has a shave and then gets dressed",
            "my dad has a shave and then gets dressed",
            "my dad shaves himself and then gets dressed",
            "my dad shaves and then dresses himself",
            "my father shaves and then he dresses",
            "my dad shaves and then he dresses",
          ],
        },
        solution: [
          "*se afeita* = *afeitarse* (to shave), *él* form → 'he shaves'.",
          "*luego* = then / later.",
          "*se viste* = *vestirse* (to get dressed), e→i, *él* form → 'he gets dressed'.",
          "→ **My father shaves and then gets dressed.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["my father shaved and then got dressed", "my dad shaved and then got dressed"] }, feedback: "Both verbs are in the present tense: 'shaves', 'gets dressed'." },
          { spec: { type: "text", accept: ["my father shaves and then sees", "my father shaves and then wears"] }, feedback: "*Se viste* comes from *vestirse* (to get dressed), not *ver* or *llevar*." },
        ],
        difficulty: "core",
        guideRef: "reflexive-verbs",
        hints: ["Find the infinitives: *se afeita* ← ?, *se viste* ← ?", "*Vestirse* changes e→i, so *viste* = he gets dressed."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "presente-p3-q06",
        question: "Complete with the correct form of *pedir* (to order / ask for):\n\n    En el restaurante, mi hermana siempre ___ una tortilla de patatas.",
        answer: { type: "text", accept: ["pide"] },
        solution: ["*Mi hermana* = she → *ella* form.", "*Pedir* is e→i, and *ella* is inside the boot: *ped-* → *pid-* + *-e* → **pide**."],
        traps: [
          { spec: { type: "text", accept: ["pede"] }, feedback: "*Ella* is inside the boot: *pedir* changes e→i → *pide*." },
          { spec: { type: "text", accept: ["piede"] }, feedback: "*Pedir* is an e→**i** verb, not e→ie: *pide*." },
        ],
        commonError: "Using e→ie instead of e→i (*piede*).",
        difficulty: "core",
        guideRef: "stem-changing-verbs",
        hints: ["Is *ella* inside the boot?", "*Pedir* belongs to the small e→i group (like *vestirse*)."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "presente-p3-q07",
        question: "Rewrite this sentence in the *yo* form:\n\n    Pone la mesa y sale al jardín.",
        answer: { type: "text", accept: ["pongo la mesa y salgo al jardín", "yo pongo la mesa y salgo al jardín"] },
        solution: ["*Poner* and *salir* are both 'yo-go' verbs.", "*pone* → **pongo**; *sale* → **salgo**.", "→ **Pongo la mesa y salgo al jardín.**"],
        traps: [
          { spec: { type: "text", accept: ["pono la mesa y salo al jardín", "yo pono la mesa y salo al jardín"] }, feedback: "Both verbs are 'yo-go' verbs: *pongo*, *salgo*." },
          { spec: { type: "text", accept: ["pongo la mesa y salo al jardín", "pono la mesa y salgo al jardín"] }, feedback: "One verb is right — but *both* *poner* and *salir* add a *g* in the *yo* form." },
        ],
        difficulty: "core",
        guideRef: "key-irregulars",
        hints: ["Find the infinitives: *pone* ← ?, *sale* ← ?", "Both belong to the 'yo-go' family, like *hago* and *tengo*."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "presente-p3-q08",
        question: "Translate into Spanish: 'We are very tired.'",
        answer: {
          type: "text",
          accept: ["estamos muy cansados", "nosotros estamos muy cansados", "estamos muy cansadas", "nosotras estamos muy cansadas"],
        },
        solution: ["Tiredness is a temporary state → *estar*: *nosotros* → *estamos*.", "The adjective agrees with 'we' (plural): *cansados* (or *cansadas* for a group of girls).", "→ **Estamos muy cansados.**"],
        traps: [
          { spec: { type: "text", accept: ["somos muy cansados", "somos muy cansadas", "nosotros somos muy cansados"] }, feedback: "Being tired is how you are right now — use *estar*: *estamos*." },
          { spec: { type: "text", accept: ["estamos muy cansado", "estamos muy cansada"] }, feedback: "The adjective must agree with 'we' (plural): *cansados / cansadas*." },
        ],
        difficulty: "core",
        guideRef: "ser-vs-estar",
        hints: ["Is being tired a characteristic or a state?", "Then make *cansado* agree with 'we'."],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "presente-p3-q09",
        question: "Translate into Spanish: 'Nobody lives here.'",
        answer: {
          type: "text",
          accept: ["nadie vive aquí", "no vive nadie aquí", "aquí no vive nadie", "aquí nadie vive"],
        },
        solution: [
          "'nobody' = *nadie*. It's singular, so the verb is *vive* (*él* form).",
          "*Nadie* before the verb needs no *no*: **Nadie vive aquí.**",
          "Or put *nadie* after the verb and *no* in front: *Aquí no vive nadie.*",
        ],
        traps: [
          { spec: { type: "text", accept: ["no nadie vive aquí", "nadie no vive aquí"] }, feedback: "With *nadie* in front of the verb, you don't need *no* as well." },
          { spec: { type: "text", accept: ["nadie viven aquí"] }, feedback: "*Nadie* is singular ('no one'), so the verb is *vive*." },
          { spec: { type: "text", accept: ["vive nadie aquí", "aquí vive nadie"] }, feedback: "When *nadie* comes after the verb, put *no* before the verb: *no vive nadie aquí*." },
        ],
        difficulty: "core",
        guideRef: "negatives-and-questions",
        hints: ["'Nobody' = *nadie*. Is it singular or plural?", "Either *nadie* + verb, or *no* + verb + *nadie*."],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "presente-p3-q10",
        question: "Complete with the correct form of *aprender* (to learn):\n\n    ¿Vosotros ___ español en el colegio?",
        answer: { type: "text", accept: ["aprendéis"] },
        solution: ["*Aprender* is a regular *-er* verb → stem *aprend-*.", "*vosotros* ending for *-er* verbs: *-éis* → **aprendéis**."],
        traps: [
          { spec: { type: "text", accept: ["aprendís"] }, feedback: "*-ís* is the *-ir* ending. *Aprender* is *-er*: *aprendéis*." },
          { spec: { type: "text", accept: ["aprendáis"] }, feedback: "*-áis* is the *-ar* ending. *Aprender* is *-er*: *aprendéis*." },
          { spec: { type: "text", accept: ["aprenden"] }, feedback: "*Aprenden* is *ellos* (or *ustedes*). The question uses *vosotros*: *-éis*." },
        ],
        difficulty: "core",
        guideRef: "regular-verbs",
        hints: ["Which group is *aprender* in?", "*Vosotros* endings: *-áis / -éis / -ís* — pick the one for your group."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "presente-p3-q11",
        question: "Write the *vosotros* form of the present tense of *volver* (to return / go back).",
        answer: { type: "text", accept: ["volvéis", "vosotros volvéis", "vosotras volvéis"] },
        solution: ["*Volver* is o→ue, but *vosotros* is outside the boot → stem stays *volv-*.", "*-er* *vosotros* ending *-éis* → **volvéis**."],
        traps: [{ spec: { type: "text", accept: ["vuelvéis", "vosotros vuelvéis"] }, feedback: "*Vosotros* is outside the boot — no stem change: *volvéis*." }],
        commonError: "Changing the stem in *vosotros*.",
        difficulty: "core",
        guideRef: "stem-changing-verbs",
        hints: ["Is *vosotros* inside the boot?", "Then use the infinitive stem *volv-* and the *-er* *vosotros* ending."],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "presente-p3-q12",
        question: "Complete with the correct form of *pasear* (to go for a walk):\n\n    Mis amigos y yo ___ por la ciudad los domingos.",
        options: ["pasean", "paseamos", "paseo", "pasea"],
        answerIndex: 1,
        explanation:
          "*Mis amigos y yo* = 'my friends and I' = we → **paseamos**. *Pasean* is the classic slip: you see *amigos* and pick 'they', but the *yo* inside the subject makes it 'we'.",
        difficulty: "core",
        guideRef: "regular-verbs",
        hints: ["Replace *mis amigos y yo* with a single pronoun.", "Does the group include you?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "presente-p3-q13",
        question: "Translate into Spanish: 'I get up at seven, but my brothers get up at eight.'",
        answer: {
          type: "text",
          accept: [
            "me levanto a las siete pero mis hermanos se levantan a las ocho",
            "yo me levanto a las siete pero mis hermanos se levantan a las ocho",
            "me levanto a las 7 pero mis hermanos se levantan a las 8",
            "yo me levanto a las 7 pero mis hermanos se levantan a las 8",
          ],
        },
        solution: [
          "'I get up' → *levantarse*, *yo* → **me levanto**.",
          "'at seven' → *a las siete*.",
          "'my brothers get up' → *ellos* → pronoun *se* + *-an* → **se levantan**.",
          "→ **Me levanto a las siete, pero mis hermanos se levantan a las ocho.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["me levanto a las siete pero mis hermanos me levantan a las ocho"] }, feedback: "The pronoun changes with the person: *mis hermanos* → *se levantan*." },
          { spec: { type: "text", accept: ["me levanto a las siete pero mis hermanos levantan a las ocho", "levanto a las siete pero mis hermanos levantan a las ocho"] }, feedback: "*Levantarse* is reflexive — every form needs its pronoun (*me*, *se*)." },
          { spec: { type: "text", accept: ["me levanto a las siete pero mis hermanos se levanta a las ocho"] }, feedback: "*Mis hermanos* is plural: *se levantan*." },
        ],
        commonError: "Copying *me* into the second half instead of changing it to *se*.",
        difficulty: "challenge",
        guideRef: "reflexive-verbs",
        hints: [
          "There are two subjects: *yo* and *mis hermanos*. Each needs its own pronoun AND ending.",
          "Reflexive pronouns: *me, te, se, nos, os, se*.",
          "Time: *a las* + number.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "presente-p3-q14",
        question:
          "Rewrite this paragraph about **your brother** (change *yo* to *él*). Write the whole paragraph.\n\n    Me despierto a las siete. Quiero dormir más, pero tengo que ir al colegio. Juego al tenis por la tarde y vuelvo a casa a las seis.",
        marks: 4,
        modelAnswer:
          "*Mi hermano se despierta a las siete. Quiere dormir más, pero tiene que ir al colegio. Juega al tenis por la tarde y vuelve a casa a las seis.*\n\nNote: *dormir* and *ir* stay as infinitives — only the conjugated verbs change.",
        markScheme: [
          { point: "Reflexive pronoun changes too: me despierto → se despierta", keywords: ["se despierta"] },
          { point: "Stem changes kept in the él form: quiere, juega, vuelve", keywords: ["quiere", "juega", "vuelve"] },
          { point: "Irregular tener: tengo → tiene (que)", keywords: ["tiene que", "tiene"] },
          { point: "Infinitives after quiere / tiene que stay unchanged (dormir, ir)", keywords: ["quiere dormir", "que ir"] },
        ],
        commonError: "Changing the infinitives as well (*quiere duerme*, *tiene que va*).",
        difficulty: "challenge",
        guideRef: "stem-changing-verbs",
        hints: [
          "Underline every conjugated verb first. Which ones are infinitives and must stay as they are?",
          "*Él* is inside the boot, so the stem changes stay: *quiero → quiere*.",
          "Don't forget the reflexive pronoun changes too: *me → se*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "presente-p3-q15",
        question:
          "Write 4–5 sentences in Spanish to your exchange partner in Valencia about your home and your town. Include:\n\n- *ser* to describe something\n- *estar* to say where something is\n- a negative (*no… nada*, *nunca*, *tampoco* or *ni… ni*)\n- a stem-changing verb\n- a question to your partner",
        marks: 5,
        modelAnswer:
          "*Vivo en un piso en Singapur. El piso es moderno y bastante grande, y está cerca de una estación de MRT. En mi barrio no hay cine ni piscina, pero hay un centro comercial. Prefiero mi barrio porque es muy tranquilo. ¿Y tú? ¿Cómo es tu casa en Valencia?*\n\n(I live in a flat in Singapore. The flat is modern and quite big, and it's near an MRT station. In my area there's no cinema or swimming pool, but there's a shopping centre. I prefer my area because it's very quiet. And you? What's your house in Valencia like?)",
        markScheme: [
          { point: "Ser used correctly to describe (es / son + adjective)", keywords: ["es ", "son ", "es moderno", "es grande", "es tranquilo"] },
          { point: "Estar used correctly for location (está / están + place)", keywords: ["está", "esta", "están", "estan", "cerca de", "al lado de"] },
          { point: "A correct negative (no… nada / nunca / tampoco / ni… ni)", keywords: ["no hay", "nunca", "nada", "tampoco", "ni "] },
          { point: "A stem-changing verb in the correct form", keywords: ["prefiero", "quiero", "juego", "pienso", "puedo", "cuesta", "empieza", "vuelvo"] },
          { point: "A correctly formed question with ¿…? and an accented question word", keywords: ["¿", "cómo", "dónde", "qué", "como", "donde"] },
        ],
        commonError: "*Mi piso es cerca de…* — location needs *estar*.",
        difficulty: "challenge",
        guideRef: "ser-vs-estar",
        hints: [
          "Plan: home (what it's like + where it is) → town (what there is / isn't) → opinion → question.",
          "*Ser* for 'what it's like', *estar* for 'where it is'. *No hay… ni…* is an easy negative.",
          "End with a question using the *tú* form: *¿Cómo es tu…?*",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },

  // ---------------------------- PRACTICE PAPER 4 -----------------------------
  {
    id: "presente-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "presente-p4-q01",
        question:
          "Explain why regular *-er* and *-ir* verbs are easy to learn together in the present tense, and name the **only two persons** where their endings differ (giving one verb example for each).",
        marks: 2,
        modelAnswer:
          "Regular *-er* and *-ir* verbs share **four** of their six present-tense endings (*-o, -es, -e, -en*). They only differ in the **nosotros** form (*-emos* vs *-imos*, e.g. *comemos* vs *vivimos*) and the **vosotros** form (*-éis* vs *-ís*, e.g. *coméis* vs *vivís*).",
        markScheme: [
          {
            point: "States that regular -er and -ir verbs share four of their six endings (-o, -es, -e, -en)",
            keywords: ["four", "share", "same", "-o", "-es", "-e", "-en"],
          },
          {
            point: "Identifies nosotros (-emos/-imos) and vosotros (-éis/-ís) as the only two different persons, with examples",
            keywords: ["nosotros", "vosotros", "emos", "imos", "éis", "ís"],
          },
        ],
        commonError: "Forgetting the written accent on the *vosotros* endings (*-éis, -ís*) or thinking every form of an *-ir* verb contains an *i*.",
        difficulty: "warmup",
        guideRef: "regular-verbs",
        hints: [
          "Compare the tables of *comer* and *vivir* row by row: how many rows look identical?",
          "Look closely at the two plural rows *nosotros* and *vosotros* — and check the accents.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "presente-p4-q02",
        question:
          "A student writes:\n\n    ¿Cuántos años eres? — Soy trece años.\n\nCorrect **both** sentences in Spanish and explain the grammar rule.",
        marks: 2,
        modelAnswer:
          "*¿Cuántos años tienes? — Tengo trece años.*\n\n**Rule:** In Spanish, age is always expressed with **tener** ('to have' — literally 'How many years do you have? I have thirteen years'), never *ser* or *estar*.",
        markScheme: [
          {
            point: "Corrects both sentences accurately: ¿Cuántos años tienes? and Tengo trece años.",
            keywords: ["tienes", "tengo"],
          },
          {
            point: "Explains that Spanish uses tener (not ser) to talk about age",
            keywords: ["tener", "have", "age"],
          },
        ],
        commonError: "Fixing *soy* to *tengo* in the reply but forgetting to change *eres* to *tienes* in the question (or writing *tenes* without the e→ie change).",
        difficulty: "warmup",
        guideRef: "key-irregulars",
        hints: [
          "Which verb does Spanish use for ages instead of *ser*?",
          "Check both forms of that verb: *yo* is a '-go' form, and *tú* changes e→ie.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "presente-p4-q03",
        question:
          "Translate this short description into Spanish, then briefly justify your choice of *hay*, *ser* and *estar*:\n\n    In my area there is a sports centre. The sports centre is modern and it is next to the park.",
        marks: 3,
        modelAnswer:
          "*En mi barrio hay un polideportivo. El polideportivo es moderno y está al lado del parque.*\n\n- **hay** introduces something new ('there is').\n- **es** (*ser*) describes what the sports centre is like (*moderno*).\n- **está** (*estar*) says where the specific sports centre is located (*al lado del parque*).",
        markScheme: [
          {
            point: "Uses hay correctly to introduce the sports centre (En mi barrio hay un polideportivo)",
            keywords: ["hay", "polideportivo"],
          },
          {
            point: "Uses ser for description (es moderno) and estar for location (está al lado del parque)",
            keywords: ["es moderno", "está", "al lado"],
          },
          {
            point: "Justifies all three verb choices (hay = there is/new, ser = description, estar = location)",
            keywords: ["there is", "new", "description", "location", "where"],
          },
        ],
        commonError: "Writing *El polideportivo es al lado del parque* (using *ser* for location) or *está un polideportivo* instead of *hay*.",
        difficulty: "core",
        guideRef: "ser-vs-estar",
        hints: [
          "Notice *a sports centre* (introducing something new) vs *the sports centre* (describing it and locating it).",
          "Use *hay* for 'there is', *ser* for characteristics, and *estar* for location.",
        ],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "presente-p4-q04",
        question:
          "Complete this dialogue using the correct present-tense forms of *poder* (o→ue) and *preferir* (e→ie), then explain why **one** of the three forms shows no stem change:\n\n    — ¿Tú ___ (poder) jugar al tenis hoy?\n    — Lo siento, hoy no ___ (poder). Nosotros ___ (preferir) estudiar para el examen.",
        marks: 3,
        modelAnswer:
          "— ¿Tú **puedes** jugar al tenis hoy?\n— Lo siento, hoy no **puedo**. Nosotros **preferimos** estudiar para el examen.\n\n**Explanation:** *Preferimos* has no stem change because *nosotros* lies **outside the boot** (the stress falls on the ending *-imos* rather than on the stem), so it keeps the infinitive stem *prefer-*. *Tú* and *yo* are inside the boot, so *poder* changes o→ue.",
        markScheme: [
          {
            point: "Correctly conjugates poder inside the boot: puedes (tú) and puedo (yo)",
            keywords: ["puedes", "puedo"],
          },
          {
            point: "Correctly conjugates preferir outside the boot: preferimos (no ie)",
            keywords: ["preferimos"],
          },
          {
            point: "Explains that nosotros is outside the boot (keeps the infinitive stem / stress is on the ending)",
            keywords: ["outside", "boot", "nosotros", "stress", "stem"],
          },
        ],
        commonError: "Writing *prefierimos* by applying the e→ie change to *nosotros*, or forgetting the o→ue change in *puedes / puedo*.",
        difficulty: "core",
        guideRef: "stem-changing-verbs",
        hints: [
          "Check each subject against the boot shape: *tú*, *yo*, *nosotros*.",
          "Remember that *preferir* is an *-ir* verb, so *nosotros* ends in *-imos*.",
          "Think about why the boot exists: where does the spoken stress fall in *prefe-RI-mos*?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "presente-p4-q05",
        question:
          "Translate 'We have to go to bed early tonight' into Spanish in **two different correct ways** using *tener que* + *acostarse*, and state the rule that explains why both positions work.",
        marks: 3,
        modelAnswer:
          "1. *Tenemos que acostarnos temprano esta noche.*\n2. *Nos tenemos que acostar temprano esta noche.*\n\n**Rule:** When a reflexive verb stays in the infinitive after a conjugated verb (*tenemos que*), the matching reflexive pronoun (*nos* for *nosotros*) can either be **glued to the end of the infinitive** or placed **before the conjugated verb**.",
        markScheme: [
          {
            point: "Attaches nos to the end of the infinitive: Tenemos que acostarnos temprano esta noche",
            keywords: ["tenemos que acostarnos", "acostarnos"],
          },
          {
            point: "Places nos before the conjugated verb: Nos tenemos que acostar temprano esta noche",
            keywords: ["nos tenemos que acostar", "nos tenemos"],
          },
          {
            point: "Explains the two-position pronoun rule with a conjugated verb + infinitive (and pronoun matching nosotros)",
            keywords: ["before", "end", "infinitive", "nos", "match"],
          },
        ],
        commonError: "Leaving *-se* on the infinitive (*tenemos que acostarse*), writing *tienemos* for *nosotros*, or repeating *nos* in both places (*nos tenemos que acostarnos*).",
        difficulty: "core",
        guideRef: "reflexive-verbs",
        hints: [
          "First check *nosotros* of *tener que*: *nosotros* is outside the boot.",
          "Which reflexive pronoun matches *nosotros*? Swap *-se* for that pronoun.",
          "With two verbs together (*tenemos que* + infinitive), the pronoun can sit at the very front or attach to the very end.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "presente-p4-q06",
        question:
          "Write **two** different Spanish translations for 'I never help in the kitchen' — one using the **negative sandwich** and one starting with **nunca**. Then explain why *no* disappears in the second version.",
        marks: 3,
        modelAnswer:
          "1. Negative sandwich: *No ayudo nunca en la cocina.*\n2. Starting with *nunca*: *Nunca ayudo en la cocina.*\n\n**Explanation:** Spanish treats negatives like agreement. When *nunca* comes **after** the verb, *no* must stand before the verb to switch the sentence to negative. Once *nunca* stands **before** the verb, the sentence is already switched to negative, so *no* is dropped.",
        markScheme: [
          {
            point: "Correct negative sandwich: No ayudo nunca en la cocina",
            keywords: ["no ayudo nunca"],
          },
          {
            point: "Correct negative-first sentence without no: Nunca ayudo en la cocina",
            keywords: ["nunca ayudo"],
          },
          {
            point: "Explains that putting nunca before the verb already switches the sentence to negative, so no is dropped",
            keywords: ["before", "already", "drop", "negative", "no"],
          },
        ],
        commonError: "Writing *No nunca ayudo* or *Nunca no ayudo* — never put both *no* and *nunca* in front of the verb.",
        difficulty: "core",
        guideRef: "negatives-and-questions",
        hints: [
          "The verb 'to help' is regular *-ar*: *ayudar* → *ayudo*.",
          "For the negative sandwich, put *no* before the verb and *nunca* after it.",
          "When *nunca* moves to the front of the verb, check what happens to *no*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "presente-p4-q07",
        question:
          "Rewrite these questions in the **vosotros** form (talking to two Spanish friends), then explain why **one** verb in your rewritten version does **not** carry a written accent:\n\n    ¿Hablas español en casa? ¿Lees muchos libros y compartes un dormitorio? ¿Vas al polideportivo los sábados?",
        marks: 4,
        modelAnswer:
          "*¿Habláis español en casa? ¿Leéis muchos libros y compartís un dormitorio? ¿Vais al polideportivo los sábados?*\n\n**Explanation:** Regular *vosotros* forms always carry a written accent (*-áis, -éis, -ís* → *habláis, leéis, compartís*), but **vais** (from *ir*) has **no accent** because it is only **one syllable** (just like *dais, sois, veis*).",
        markScheme: [
          {
            point: "Correct regular -ar and -er vosotros forms with accents: habláis, leéis",
            keywords: ["habláis", "leéis"],
          },
          {
            point: "Correct regular -ir vosotros form with accent: compartís",
            keywords: ["compartís"],
          },
          {
            point: "Correct vosotros form of ir with no accent: vais",
            keywords: ["vais"],
          },
          {
            point: "Explains that vais takes no accent because it is a one-syllable word",
            keywords: ["one syllable", "one-syllable", "syllable", "no accent", "vais"],
          },
        ],
        commonError: "Writing *vaís* or *váis* by copying regular *vosotros* accents, or using *-éis* instead of *-ís* on *compartir* (*compartéis*).",
        difficulty: "challenge",
        guideRef: "regular-verbs",
        hints: [
          "Find the four infinitives first: *hablar* (-ar), *leer* (-er), *compartir* (-ir), *ir* (irregular).",
          "Apply the three regular *vosotros* endings with accents: *-áis, -éis, -ís*.",
          "Check the *vosotros* form of *ir* — how many syllables does it have?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "presente-p4-q08",
        question:
          "Rewrite this paragraph about **yourself** (change the subject from *mis amigos* to *yo*). Write out the whole paragraph.\n\n    Los sábados mis amigos tienen mucho tiempo libre. Por la mañana hacen la cama, ponen la mesa y salen al parque. Por la tarde dan un paseo, van al cine y ven una película.",
        marks: 4,
        modelAnswer:
          "*Los sábados tengo mucho tiempo libre. Por la mañana hago la cama, pongo la mesa y salgo al parque. Por la tarde doy un paseo, voy al cine y veo una película.*",
        markScheme: [
          {
            point: "Correct -go + boot verb in the yo form: tengo (not tiengo)",
            keywords: ["tengo"],
          },
          {
            point: "All three Family 2 -go verbs correct: hago, pongo, salgo",
            keywords: ["hago", "pongo", "salgo"],
          },
          {
            point: "Both -oy verbs correct: doy, voy",
            keywords: ["doy", "voy"],
          },
          {
            point: "Irregular ver correct in the yo form: veo",
            keywords: ["veo"],
          },
        ],
        commonError: "Mixing *ie* into *tener* (*tiengo*), treating *poner/salir* as regular (*pono/salo*), or dropping the *y*/*e* in *doy/veo*.",
        difficulty: "challenge",
        guideRef: "key-irregulars",
        hints: [
          "Underline all seven verbs and sort them into families: '-go' verbs, '-oy' verbs, and *ver*.",
          "Four verbs take *-go* in the *yo* form (*tener, hacer, poner, salir*) — remember *tengo* has NO *ie*.",
          "*Dar* and *ir* end in *-oy*, and *ver* keeps its *e* (*veo*).",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "written",
        id: "presente-p4-q09",
        question:
          "Write the **four** Spanish questions (using the *tú* form) that would receive these exact answers:\n\n1. *Soy de Singapur.*\n2. *Voy al centro comercial.*\n3. *Salgo con mis amigos.*\n4. *Estudio español porque me gusta mucho.*",
        marks: 4,
        modelAnswer:
          "1. *¿De dónde eres?*\n2. *¿Adónde vas?*\n3. *¿Con quién sales?*\n4. *¿Por qué estudias español?*",
        markScheme: [
          {
            point: "Correct origin question with preposition first and ser: ¿De dónde eres?",
            keywords: ["de dónde eres", "de dónde"],
          },
          {
            point: "Correct destination question with ir: ¿Adónde vas?",
            keywords: ["adónde vas", "a dónde vas", "adónde"],
          },
          {
            point: "Correct preposition-first question with salir: ¿Con quién sales?",
            keywords: ["con quién sales", "con quién"],
          },
          {
            point: "Correct why question (two words + accent) matching porque: ¿Por qué estudias español?",
            keywords: ["por qué estudias", "por qué"],
          },
        ],
        commonError: "Leaving the preposition at the end (*¿Quién sales con?*), writing *¿Porque…?* as one word without an accent, or forgetting the opening *¿*.",
        difficulty: "challenge",
        guideRef: "negatives-and-questions",
        hints: [
          "Switch each verb from *yo* to *tú*: *soy → eres, voy → vas, salgo → sales, estudio → estudias*.",
          "In Spanish, prepositions (*de, a, con, por*) always stand **before** the question word.",
          "Check every question for both *¿ … ?* marks and an accent on every question word (*dónde, adónde, quién, qué*).",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "presente-p4-q10",
        question:
          "Find and correct the **five** mistakes in Diego's paragraph. For each mistake, write the correction and a short grammar reason.\n\n    Los domingos mi hermana y yo vamos a levantarse a las nueve. Primero me lavo mis dientes y bebo un zumo con mi familia. Mi padre está médico, pero los domingos no trabaja, así que puedemos ir a la playa juntos. ¿Porque no vienes con nosotros?",
        marks: 5,
        modelAnswer:
          "1. *levantarse* → **levantarnos**: with *vamos a* (*nosotros*), the reflexive pronoun attached to the infinitive must match the subject (*-nos*, not *-se*).\n2. *mis dientes* → **los dientes**: with reflexive verbs, body parts take the definite article (*el/la/los*), not a possessive (*mi/mis*).\n3. *está médico* → **es médico**: jobs and professions always take *ser*, not *estar*.\n4. *puedemos* → **podemos**: *poder* is an o→ue boot verb, and *nosotros* lies outside the boot, so there is no stem change.\n5. *¿Porque…?* → **¿Por qué…?**: 'why?' is two words with an accent (*porque* means 'because').\n\n(Note: *vienes* is already correct — *tú* is inside the boot of *venir*.)",
        markScheme: [
          {
            point: "levantarse → levantarnos: reflexive pronoun on the infinitive must match nosotros",
            keywords: ["levantarnos", "nosotros", "pronoun"],
          },
          {
            point: "mis dientes → los dientes: body parts with reflexives use el/la/los, not mi/mis",
            keywords: ["los dientes", "article", "los"],
          },
          {
            point: "está médico → es médico: jobs/professions take ser, not estar",
            keywords: ["es médico", "ser", "job", "profession"],
          },
          {
            point: "puedemos → podemos: nosotros is outside the boot, so no o→ue stem change",
            keywords: ["podemos", "outside", "boot"],
          },
          {
            point: "Porque → Por qué: 'why?' is two words with an accent (porque = because)",
            keywords: ["por qué", "two words", "accent", "why"],
          },
        ],
        commonError: "'Correcting' *vienes* to *venes* (*vienes* is already right because *tú* is inside the boot of *venir*), or fixing *levantarse* by changing *vamos* instead.",
        difficulty: "challenge",
        guideRef: "reflexive-verbs",
        hints: [
          "Scan for five distinct grammar traps: a reflexive infinitive, a body part, a profession, a boot verb in *nosotros*, and a question word.",
          "Check every verb in *nosotros* — does *nosotros* keep *-se* or take a stem change?",
          "Leave *vienes* alone: *venir* is e→ie inside the boot, so *tú vienes* is completely accurate.",
        ],
        strategy: "Eliminate options",
      },
    ],
  },
];
