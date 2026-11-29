import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "rutina-diaria-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "rutina-diaria-p3-q01",
        question: "Translate into English: *Me peino.*",
        answer: {
          type: "text",
          accept: [
            "I brush my hair",
            "I comb my hair",
            "I do my hair",
            "I'm brushing my hair",
            "I am brushing my hair",
            "I'm combing my hair",
            "I am combing my hair",
            "I'm doing my hair",
            "I am doing my hair",
          ],
        },
        solution: ["*Peinarse* = to brush / comb your hair (*el peine* = comb).", "*me peino* → **I brush my hair.**"],
        traps: [{ spec: { type: "text", accept: ["I brush my teeth"] }, feedback: "Teeth are *los dientes*: *me lavo los dientes*. *Me peino* is about your hair." }],
        difficulty: "warmup",
        guideRef: "reflexive-verbs",
        hints: ["*Un peine* is a comb."],
        strategy: "Use context",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q02",
        question: "Write in Spanish: 'What time is it?'",
        answer: { type: "text", accept: ["qué hora es"] },
        solution: ["*¿Qué hora es?* — literally 'What hour is it?'", "Remember the accent on *qué* in a question."],
        traps: [
          { spec: { type: "text", accept: ["a qué hora es", "a qué hora"] }, feedback: "*¿A qué hora…?* means 'At what time…?'. To ask what time it is now, leave out the *a*." },
          { spec: { type: "text", accept: ["qué tiempo hace", "qué tiempo es"] }, feedback: "*Tiempo* here means weather. For clock time use *hora*." },
        ],
        difficulty: "warmup",
        guideRef: "telling-the-time",
        hints: ["'Time' on a clock = *la hora*. Don't forget the question word has an accent."],
        strategy: "Mind the accent",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q03",
        question: "Translate into English: *Llego al colegio a las ocho.*",
        answer: {
          type: "text",
          accept: [
            "I arrive at school at eight",
            "I arrive at school at eight o'clock",
            "I arrive at school at 8",
            "I arrive at school at 8:00",
            "I arrive at school at 8am",
            "I arrive at school at 8 am",
            "I get to school at eight",
            "I get to school at eight o'clock",
            "I get to school at 8",
            "I get to school at 8:00",
            "I get to school at 8am",
            "I get to school at 8 am",
            "I reach school at eight",
            "I reach school at 8",
          ],
        },
        solution: ["*Llego* = I arrive (*llegar*).", "*al colegio* = at / to school; *a las ocho* = at eight.", "→ **I arrive at school at eight.**"],
        traps: [{ spec: { type: "text", accept: ["I leave school at eight", "I leave school at 8"] }, feedback: "'Leave' is *salgo*. *Llego* means 'I arrive'." }],
        difficulty: "warmup",
        guideRef: "morning-routine",
        hints: ["*Llegar* = to arrive."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q04",
        question: "Write in Spanish: 'I watch TV.'",
        answer: {
          type: "text",
          accept: ["veo la tele", "yo veo la tele", "veo la televisión", "yo veo la televisión", "miro la tele", "yo miro la tele", "miro la televisión", "yo miro la televisión"],
        },
        solution: ["*Ver* (to watch / see) → *yo* form *veo*.", "*la tele* (short for *la televisión*).", "→ **Veo la tele.**"],
        traps: [
          { spec: { type: "text", accept: ["ver la tele"] }, feedback: "That's the infinitive ('to watch TV'). Use the *yo* form: *veo*." },
          { spec: { type: "text", accept: ["veo el tele", "veo el televisión"] }, feedback: "*Televisión* is feminine (most words in *-ión* are): *la tele*." },
        ],
        difficulty: "warmup",
        guideRef: "evening-routine",
        hints: ["*Ver* = to watch. Its *yo* form is short and only adds one letter to the stem."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q05",
        question: "Write the *yo* form of the present tense of *poner* (to put). Example: *___ la mesa* (I set the table).",
        answer: { type: "text", accept: ["pongo", "yo pongo"] },
        solution: ["*Poner* is a 'g-verb' in the *yo* form, like *salgo* and *hago*.", "*pon-* + *g* + *-o* → **pongo**."],
        traps: [{ spec: { type: "text", accept: ["pono", "yo pono"] }, feedback: "*Poner* has an irregular *yo* form with a *g*: *pongo*." }],
        commonError: "*Pono*.",
        difficulty: "core",
        guideRef: "stem-changes-and-irregular-yo",
        hints: [
          "It's in the same family as *salgo* and *hago*.",
          "Add a *g* before the *-o*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q06",
        question: "Write the *tú* form of the present tense of *vestirse* (to get dressed).",
        answer: { type: "text", accept: ["te vistes", "tú te vistes"] },
        solution: ["*tú* → pronoun *te*.", "*Vestirse* is e→i and *tú* is inside the boot → *vist-*.", "*vist-* + *-es* → **te vistes**."],
        traps: [
          { spec: { type: "text", accept: ["te vestes", "tú te vestes"] }, feedback: "*Tú* is inside the boot — e→i: *te vistes*." },
          { spec: { type: "text", accept: ["se vistes", "tú se vistes"] }, feedback: "The pronoun for *tú* is *te*, not *se*." },
        ],
        commonError: "*Te vestes*.",
        difficulty: "core",
        guideRef: "stem-changes-and-irregular-yo",
        hints: [
          "Pronoun first: which one goes with *tú*?",
          "*Vestirse* changes e→i. Is *tú* inside the boot?",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q07",
        question: "Write in Spanish, using words: 'It's twenty-five past eleven.'",
        answer: {
          type: "text",
          accept: ["son las once y veinticinco"],
        },
        solution: ["Eleven is plural → *son las once*.", "'twenty-five past' → *y veinticinco* (one word).", "→ **Son las once y veinticinco.**"],
        traps: [
          { spec: { type: "text", accept: ["es las once y veinticinco", "es la once y veinticinco"] }, feedback: "Only one o'clock is singular. Eleven → *son las*." },
          { spec: { type: "text", accept: ["son las veinticinco y once"] }, feedback: "Spanish puts the hour first, then the minutes: *las once y veinticinco*." },
          { spec: { type: "text", accept: ["son las once y veinte y cinco"] }, feedback: "Numbers 21–29 are written as one word: *veinticinco*." },
          { spec: { type: "text", accept: ["son las 11 y 25", "son las once y 25", "son las 11 y veinticinco"] }, feedback: "Right time — now write the numbers in words, as the question asks: *once*, *veinticinco*." },
        ],
        commonError: "Writing *veinte y cinco* as three words.",
        difficulty: "core",
        guideRef: "telling-the-time",
        hints: [
          "*Es* or *son*? Then: hour first or minutes first?",
          "25 in Spanish is a single word beginning *veinti-*.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q08",
        question: "Translate into Spanish: 'Then I leave the house at half past seven.'",
        answer: {
          type: "text",
          accept: [
            "luego salgo de casa a las siete y media",
            "después salgo de casa a las siete y media",
            "entonces salgo de casa a las siete y media",
            "luego salgo de casa a las 7 y media",
            "después salgo de casa a las 7 y media",
            "entonces salgo de casa a las 7 y media",
            "luego salgo de casa a las siete y treinta",
            "después salgo de casa a las siete y treinta",
            "entonces salgo de casa a las siete y treinta",
            "luego, a las siete y media, salgo de casa",
            "después a las siete y media salgo de casa",
            "entonces a las siete y media salgo de casa",
            "luego yo salgo de casa a las siete y media",
            "después yo salgo de casa a las siete y media",
          ],
        },
        solution: [
          "'Then' → *luego* (or *después / entonces*).",
          "'I leave the house' → *salgo de casa*.",
          "'at half past seven' → *a las siete y media*.",
          "→ **Luego salgo de casa a las siete y media.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["luego salo de casa a las siete y media"] }, feedback: "*Salir* → *yo salgo* (irregular)." },
          { spec: { type: "text", accept: ["luego salgo de casa a las seis y media"] }, feedback: "Half past **seven** = *las siete y media*. *Y media* adds to the hour you name." },
        ],
        commonError: "*Salo* instead of *salgo*.",
        difficulty: "core",
        guideRef: "morning-routine",
        hints: [
          "Three chunks: sequencer / verb / time.",
          "'Leave' = *salir de*, irregular in the *yo* form.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q09",
        question: "Translate into English: *Después de merendar, hago los deberes.*",
        answer: {
          type: "text",
          accept: [
            "after having a snack I do my homework",
            "after having an afternoon snack I do my homework",
            "after having my snack I do my homework",
            "after having my afternoon snack I do my homework",
            "after my snack I do my homework",
            "after my afternoon snack I do my homework",
            "after eating a snack I do my homework",
            "after eating my snack I do my homework",
            "after having a snack I do homework",
            "after snacking I do my homework",
            "after having a snack I do the homework",
            "after having my merienda I do my homework",
            "after I have a snack I do my homework",
            "after I have my snack I do my homework",
            "after I have an afternoon snack I do my homework",
            "after I have my afternoon snack I do my homework",
            "after I eat a snack I do my homework",
            "after I eat my snack I do my homework",
            "after having an afternoon snack I do homework",
            "after my snack I do homework",
          ],
        },
        solution: [
          "*Después de* + infinitive = 'after …ing'.",
          "*merendar* = to have an afternoon snack.",
          "*hago los deberes* = I do my homework.",
          "→ **After having a snack, I do my homework.**",
        ],
        traps: [{ spec: { type: "text", accept: ["before having a snack I do my homework", "before my snack I do my homework"] }, feedback: "*Después de* = after. 'Before' is *antes de*." }],
        commonError: "Mixing up *después de* (after) and *antes de* (before).",
        difficulty: "core",
        guideRef: "evening-routine",
        hints: [
          "*Después de* means…?",
          "*Merendar* is the verb behind *la merienda*.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q10",
        question: "Rewrite the sentence about *mis hermanos*: *Me lavo la cara.*",
        answer: { type: "text", accept: ["mis hermanos se lavan la cara"] },
        solution: [
          "*Mis hermanos* = they → pronoun *se*, ending *-an*.",
          "Body part keeps the article *la cara* (Spanish uses the singular: each has one face).",
          "→ **Mis hermanos se lavan la cara.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["mis hermanos se lava la cara"] }, feedback: "*Mis hermanos* is plural — the verb needs *-an*: *se lavan*." },
          { spec: { type: "text", accept: ["mis hermanos se lavan su cara", "mis hermanos se lavan sus caras"] }, feedback: "With reflexive verbs and body parts, Spanish uses the article: *se lavan la cara*." },
          { spec: { type: "text", accept: ["mis hermanos me lavo la cara"] }, feedback: "Change the pronoun and the ending to match *mis hermanos* (they)." },
        ],
        commonError: "*Se lava* with a plural subject.",
        difficulty: "core",
        guideRef: "someone-elses-routine",
        hints: [
          "Singular or plural subject?",
          "*ellos* → pronoun *se*, *-ar* ending *-an*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "rutina-diaria-p3-q11",
        question: "Which sentence means 'I wash the car' (not 'I wash myself')?",
        options: ["Me lavo la cara.", "Me lavo.", "Lavo el coche.", "Se lava el coche."],
        answerIndex: 2,
        explanation:
          "A verb is reflexive only when the action bounces back to the person doing it. Washing a car is done **to the car**, so there is no reflexive pronoun: **Lavo el coche.** *Me lavo* = I wash (myself) and *me lavo la cara* = I wash my face — in both the action comes back to you. *Se lava el coche* uses the *él / ella* form, so it isn't 'I' at all.",
        difficulty: "core",
        guideRef: "reflexive-verbs",
        hints: [
          "Who or what receives the washing?",
          "Use *me* only when the action is done to yourself.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "rutina-diaria-p3-q12",
        question:
          "Write 4–5 sentences in Spanish describing your morning on a school day in Singapore. Include:\n\n- at least **three** different sequencers\n- how you travel to school\n- at least **two** times\n- one irregular *yo* form (*salgo, voy, hago, pongo*)",
        marks: 4,
        modelAnswer:
          "*Primero me despierto a las seis y cuarto. Luego me ducho porque siempre hace calor. Después desayuno con mi familia. A las siete salgo de casa y voy al colegio en MRT. Finalmente llego al colegio a las ocho menos cuarto.*\n\n(First I wake up at quarter past six. Then I have a shower because it's always hot. Afterwards I have breakfast with my family. At seven I leave the house and go to school by MRT. Finally I arrive at school at quarter to eight.)",
        markScheme: [
          { point: "Three different sequencers (primero, luego, después, más tarde, finalmente…)", keywords: ["primero", "luego", "despues", "después", "finalmente", "entonces", "mas tarde", "más tarde"] },
          { point: "How you travel (voy al colegio en autobús / en MRT / a pie…)", keywords: ["en autobus", "en autobús", "en mrt", "en metro", "en coche", "a pie"] },
          { point: "Two correct times with a las…", keywords: ["a las"] },
          { point: "An irregular yo form used correctly", keywords: ["salgo", "voy", "hago", "pongo"] },
        ],
        commonError: "*Voy a el colegio* — forgetting *a + el = al*.",
        difficulty: "core",
        guideRef: "morning-routine",
        hints: [
          "Plan the order of your morning in English first.",
          "Sequencers: *primero → luego → después → finalmente*.",
          "*Voy al colegio en MRT / en autobús / en coche / a pie*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q13",
        question: "Translate into Spanish: 'I wake up at six but I don't get up until half past six.'",
        answer: {
          type: "text",
          accept: [
            "me despierto a las seis pero no me levanto hasta las seis y media",
            "yo me despierto a las seis pero no me levanto hasta las seis y media",
            "me despierto a las 6 pero no me levanto hasta las 6 y media",
            "me despierto a las seis pero no me levanto hasta las seis y treinta",
            "me despierto a las seis pero yo no me levanto hasta las seis y media",
            "yo me despierto a las seis pero yo no me levanto hasta las seis y media",
          ],
        },
        solution: [
          "'I wake up' → *me despierto* (e→ie).",
          "'I don't get up' → *no me levanto* — *no* goes before the pronoun.",
          "'until half past six' → *hasta las seis y media*.",
          "→ **Me despierto a las seis pero no me levanto hasta las seis y media.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["me despierto a las seis pero me no levanto hasta las seis y media"] }, feedback: "*No* goes before the whole verb, pronoun included: *no me levanto*." },
          { spec: { type: "text", accept: ["me levanto a las seis pero no me despierto hasta las seis y media"] }, feedback: "You've swapped the verbs: *despertarse* = wake up, *levantarse* = get up." },
          { spec: { type: "text", accept: ["me desperto a las seis pero no me levanto hasta las seis y media"] }, feedback: "*Despertarse* is e→ie: *me despierto*." },
        ],
        commonError: "*Me no levanto* — putting *no* between the pronoun and the verb.",
        difficulty: "challenge",
        guideRef: "reflexive-verbs",
        hints: [
          "Which verb is 'wake up' and which is 'get up'?",
          "Where does *no* go when there is a reflexive pronoun?",
          "'Until' = *hasta*: *hasta las…*",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "rutina-diaria-p3-q14",
        question:
          "Rewrite this paragraph about your friend Sofía, changing every verb from *yo* to *ella*.\n\n> Me despierto a las siete. Me levanto, me ducho y me visto. Salgo de casa a las ocho y vuelvo a casa a las cuatro. Me acuesto a las diez.",
        marks: 5,
        modelAnswer:
          "*Sofía se despierta a las siete. Se levanta, se ducha y se viste. Sale de casa a las ocho y vuelve a casa a las cuatro. Se acuesta a las diez.*",
        markScheme: [
          { point: "se despierta (pronoun se + e→ie kept)", keywords: ["se despierta"] },
          { point: "se levanta and se ducha", keywords: ["se levanta", "se ducha"] },
          { point: "se viste (e→i kept)", keywords: ["se viste"] },
          { point: "sale and vuelve (no g in the ella form; o→ue kept)", keywords: ["sale", "vuelve"] },
          { point: "se acuesta (o→ue kept)", keywords: ["se acuesta"] },
        ],
        commonError: "Writing *salge* — the *g* belongs only to the *yo* form (*salgo*), so *ella sale*.",
        difficulty: "challenge",
        guideRef: "someone-elses-routine",
        hints: [
          "Every *me* becomes *se*. Then fix the endings: *-ar* → *-a*, *-er/-ir* → *-e*.",
          "Boot verbs keep their stem change in the *ella* form: *despiert-, vist-, vuelv-, acuest-*.",
          "Irregular *yo* forms like *salgo* lose their *g* in the other persons.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "rutina-diaria-p3-q15",
        question:
          "One verb in this paragraph is wrong. Write only the corrected form of that verb (with its pronoun if it has one).\n\n> Por la mañana me despierto a las siete, pero mi hermana duerme hasta las ocho. Después del colegio volvemos a casa y mis padres vuelven a las seis. Mi hermana se acosta a las diez.",
        answer: { type: "text", accept: ["se acuesta", "acuesta"] },
        solution: [
          "Check each verb: *me despierto* ✓ (e→ie), *duerme* ✓ (o→ue), *volvemos* ✓ (outside the boot), *vuelven* ✓ (inside the boot).",
          "*se acosta*: *ella* is inside the boot, so o→ue.",
          "→ **se acuesta**.",
        ],
        traps: [
          { spec: { type: "text", accept: ["se acosta", "acosta"] }, feedback: "That's the verb with the mistake — now correct it: *ella* is inside the boot." },
          { spec: { type: "text", accept: ["vuelvemos", "nos vuelvemos"] }, feedback: "*Volvemos* is already correct: *nosotros* is outside the boot." },
          { spec: { type: "text", accept: ["dorme"] }, feedback: "*Duerme* is already correct (o→ue inside the boot)." },
        ],
        commonError: "'Correcting' *volvemos* to *vuelvemos*.",
        difficulty: "challenge",
        guideRef: "stem-changes-and-irregular-yo",
        hints: [
          "Underline every verb and decide: inside or outside the boot?",
          "*Volvemos* and *vuelven* look different — but are they both right?",
          "Look at the last sentence carefully.",
        ],
        strategy: "Look for the pattern",
      },
    ],
  },
  // ============================== PRACTICE PAPER 4 ==============================
  {
    id: "rutina-diaria-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "rutina-diaria-p4-q01",
        question:
          "Explain the difference in meaning between *Despierto a mi hermano a las siete* and *Me despierto a las siete*, and name what kind of word *me* is.",
        marks: 2,
        modelAnswer:
          "*Despierto a mi hermano a las siete* means 'I wake my brother up at seven' (the action goes out to someone else), whereas *Me despierto a las siete* means 'I wake (myself) up at seven' (the action bounces back to the speaker). The word *me* is a **reflexive pronoun** ('myself').",
        markScheme: [
          {
            point: "Distinguishes the two meanings accurately ('I wake my brother up' vs 'I wake myself up')",
            keywords: ["brother", "myself", "wake"],
          },
          {
            point: "Identifies *me* as a reflexive pronoun showing the action is done to oneself",
            keywords: ["reflexive", "pronoun", "yourself", "oneself", "myself"],
          },
        ],
        commonError:
          "Translating *despierto* as 'I wake up' without noticing that dropping *me* changes who receives the action.",
        difficulty: "warmup",
        guideRef: "reflexive-verbs",
        hints: [
          "In the first sentence, who is being woken up? In the second, who receives the action?",
          "What grammatical name do we give to *me, te, se, nos, os, se* when they match the subject?",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q02",
        question:
          "Explain why Spanish says *Me ducho por la mañana* (with *por*) but *Me ducho a las siete de la mañana* (with *de*), and write your own Spanish sentence using *de la tarde* after a clock time.",
        marks: 2,
        modelAnswer:
          "Spanish uses **por** (*por la mañana / por la tarde / por la noche*) when there is **no specific clock time**, and **de** (*de la mañana / de la tarde / de la noche*) **after a specific clock time**.\n\nExample: *Vuelvo a casa a las cuatro y media de la tarde.* (I get home at half past four in the afternoon.)",
        markScheme: [
          {
            point: "States the rule: *por* with no clock time vs *de* after a specific clock time",
            keywords: ["clock", "time", "por", "de"],
          },
          {
            point: "Writes a correct Spanish sentence combining *a las…* (or *a la una*) with *de la tarde*",
            keywords: ["a las", "a la una", "de la tarde"],
          },
        ],
        commonError: "Writing *a las cuatro por la tarde* — using *por* after a clock time instead of *de*.",
        difficulty: "warmup",
        guideRef: "telling-the-time",
        hints: [
          "Compare what appears in the second sentence (*a las siete*) that is missing in the first.",
          "In your own example, place *a las…* (or *a la una*) directly before *de la tarde*.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q03",
        question:
          "A Spanish railway board displays three departures:\n\n- **13:15** — Madrid → Toledo\n- **16:50** — Madrid → Sevilla\n- **22:10** — Madrid → Zaragoza\n\nWrite each time in **everyday 12-hour Spanish** (using words, not digits) with *de la tarde* or *de la noche*, starting each with *a la…* or *a las…*",
        marks: 3,
        modelAnswer:
          "- **13:15**: *a la una y cuarto de la tarde*\n- **16:50**: *a las cinco menos diez de la tarde*\n- **22:10**: *a las diez y diez de la noche*",
        markScheme: [
          {
            point: "13:15 written as *a la una y cuarto de la tarde* (singular *la una*)",
            keywords: ["a la una", "cuarto", "tarde"],
          },
          {
            point: "16:50 written as *a las cinco menos diez de la tarde* (counts back from 5:00)",
            keywords: ["cinco", "menos diez", "tarde"],
          },
          {
            point: "22:10 written as *a las diez y diez de la noche*",
            keywords: ["diez y diez", "noche"],
          },
        ],
        commonError:
          "Writing *a las una* (forgetting one o'clock is singular) or *a las cuatro menos diez* for 16:50 (forgetting to step up to the next hour with *menos*).",
        difficulty: "core",
        guideRef: "telling-the-time",
        hints: [
          "Subtract 12 from each 24-hour hour first: 13→1, 16→4, 22→10.",
          "Remember: one o'clock is singular (*a la una*), and after half past you count back from the **next** hour (*menos*).",
          "In Spain, *de la tarde* runs through the afternoon and early evening until about 8 or 9 p.m.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q04",
        question:
          "Translate this short morning sequence into Spanish:\n\n'First I put on my uniform. Then I have cereal with milk for breakfast. Later I go to school on foot.'",
        marks: 3,
        modelAnswer:
          "*Primero me pongo el uniforme. Luego desayuno cereales con leche. Más tarde voy al colegio a pie.*",
        markScheme: [
          {
            point: "*Primero me pongo el uniforme* (sequencer + irregular *yo* reflexive verb *me pongo*)",
            keywords: ["primero", "me pongo", "uniforme"],
          },
          {
            point: "*Luego / Después desayuno cereales con leche* (or *para desayunar tomo cereales con leche*)",
            keywords: ["desayuno", "cereales", "leche"],
          },
          {
            point: "*Más tarde voy al colegio a pie* (accent on *más*, contraction *al*, fixed phrase *a pie*)",
            keywords: ["más tarde", "mas tarde", "al colegio", "a pie", "andando"],
          },
        ],
        commonError:
          "Writing *me pono* instead of *me pongo*, *a el colegio* instead of *al colegio*, or *en pie* instead of *a pie*.",
        difficulty: "core",
        guideRef: "morning-routine",
        hints: [
          "*Ponerse* is an irregular *-go* verb in the *yo* form: *me pongo*.",
          "*Desayunar* already means 'to have breakfast' (*desayuno cereales con leche*).",
          "Remember *a + el = al* and 'on foot' is *a pie* (never *en pie*).",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q05",
        question:
          "Combine each pair of sentences into **one** natural Spanish sentence using *antes de* or *después de* + infinitive, keeping the exact order of events:\n\n1. *Vuelvo a casa. Luego meriendo un bocadillo de queso.*\n2. *Primero hago los deberes. Después ceno.*\n3. *Me lavo los dientes. Luego me acuesto.* (Keep the speaker as *yo*.)",
        marks: 3,
        modelAnswer:
          "1. *Después de volver a casa, meriendo un bocadillo de queso.* (or *Antes de merendar un bocadillo de queso, vuelvo a casa.*)\n2. *Antes de cenar, hago los deberes.* (or *Después de hacer los deberes, ceno.*)\n3. *Antes de acostarme, me lavo los dientes.* (or *Después de lavarme los dientes, me acuesto.*)",
        markScheme: [
          {
            point: "Sentence 1 uses *después de volver* (or *antes de merendar*) with an infinitive",
            keywords: ["volver", "merendar", "después de", "despues de", "antes de"],
          },
          {
            point: "Sentence 2 uses *antes de cenar* or *después de hacer los deberes* with an infinitive",
            keywords: ["cenar", "hacer", "antes de", "después de", "despues de"],
          },
          {
            point: "Sentence 3 attaches *-me* to the reflexive infinitive (*antes de acostarme* or *después de lavarme los dientes*)",
            keywords: ["acostarme", "lavarme"],
          },
        ],
        commonError:
          "Putting a conjugated verb after *de* (such as *después de vuelvo*) or leaving the reflexive pronoun as *-se* (*antes de acostarse*) when the speaker is *yo*.",
        difficulty: "core",
        guideRef: "evening-routine",
        hints: [
          "After *antes de* and *después de*, change the verb back to its *-ar / -er / -ir* infinitive.",
          "If action A happens first and B second, write *Después de [A], [B]* or *Antes de [B], [A]*.",
          "In sentence 3, glue the *yo* pronoun *-me* onto the end of the reflexive infinitive.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q06",
        question:
          "Conjugate **each** verb in the present tense for both *yo* (inside the boot / irregular) and *nosotros* (outside the boot), and write one short routine sentence using any of them:\n\n1. *despertarse* (e→ie)\n2. *volver* (o→ue)\n3. *salir* (irregular *yo*)",
        marks: 4,
        modelAnswer:
          "1. *despertarse*: *yo* **me despierto** · *nosotros* **nos despertamos**\n2. *volver*: *yo* **vuelvo** · *nosotros* **volvemos**\n3. *salir*: *yo* **salgo** · *nosotros* **salimos**\n\nExample sentence: *Los días de colegio nos despertamos a las seis y media y salimos de casa a las siete y cuarto.*",
        markScheme: [
          {
            point: "*despertarse*: *me despierto* (e→ie) and *nos despertamos* (no stem change, pronoun *nos*)",
            keywords: ["me despierto", "nos despertamos"],
          },
          {
            point: "*volver*: *vuelvo* (o→ue) and *volvemos* (no stem change)",
            keywords: ["vuelvo", "volvemos"],
          },
          {
            point: "*salir*: *salgo* (irregular *-go*) and *salimos* (regular *-ir* ending, no *g*)",
            keywords: ["salgo", "salimos"],
          },
          {
            point: "A grammatically accurate routine sentence using one or more of the conjugated forms",
            keywords: ["despierto", "despertamos", "vuelvo", "volvemos", "salgo", "salimos"],
          },
        ],
        commonError:
          "Carrying the stem change or the irregular *g* into *nosotros* — writing *nos despiertamos*, *vuelvemos* or *salgimos*.",
        difficulty: "core",
        guideRef: "stem-changes-and-irregular-yo",
        hints: [
          "Inside the boot (*yo*) the stem changes; outside the boot (*nosotros*) it stays identical to the infinitive.",
          "For *despertarse*, remember to change the reflexive pronoun from *me* to *nos*.",
          "In *salir*, the extra *g* appears **only** in the *yo* form.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q07",
        question:
          "Rewrite this routine paragraph about **your parents** (*mis padres* — *ellos*), changing every verb and pronoun that needs to change:\n\n> Durante la semana me levanto a las seis y media. Primero me ducho y luego desayuno café con tostadas. Salgo de casa a las siete y media y vuelvo a casa a las seis. Por la noche me acuesto a las diez y media.",
        marks: 4,
        modelAnswer:
          "*Durante la semana mis padres se levantan a las seis y media. Primero se duchan y luego desayunan café con tostadas. Salen de casa a las siete y media y vuelven a casa a las seis. Por la noche se acuestan a las diez y media.*",
        markScheme: [
          {
            point: "*se levantan* and *se duchan* (pronoun *se* + plural *-an*)",
            keywords: ["se levantan", "se duchan"],
          },
          {
            point: "*desayunan* (non-reflexive plural *-an*)",
            keywords: ["desayunan"],
          },
          {
            point: "*salen* (drops the *yo*-only *g*) and *vuelven* (keeps o→ue inside the boot)",
            keywords: ["salen", "vuelven"],
          },
          {
            point: "*se acuestan* (pronoun *se* + keeps o→ue + *-an*)",
            keywords: ["se acuestan"],
          },
        ],
        commonError:
          "Writing *se levanta* (singular instead of plural), *salgen* (keeping the *yo*-only *g*), or *se acostan* (forgetting that *ellos* is inside the boot).",
        difficulty: "core",
        guideRef: "someone-elses-routine",
        hints: [
          "*Mis padres* = *ellos* (plural), so reflexive verbs take *se* + *-an / -en*.",
          "Check the irregular *yo* verb *salgo*: in *ellos*, *salir* is regular (*salen*).",
          "Both *volver* and *acostarse* are o→ue boot verbs — *ellos* sits inside the boot.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q08",
        question:
          "Spot and correct **all four** errors in this Year 8 student's paragraph about their morning. For each error, write the corrected phrase and explain briefly why it was wrong.\n\n> Por la mañana me despierto a las seis y media y me lavo mis dientes. Me no baño por la mañana porque prefiero ducharme. Luego voy a vestir me rápido y salgo de casa a las siete y media. ¡Nunca voy al colegio en pie!",
        marks: 4,
        modelAnswer:
          "1. **me lavo los dientes** (not *mis dientes*) — with reflexive verbs and body parts, *me* already shows whose teeth they are, so Spanish uses the definite article *los*.\n2. **No me baño** (not *Me no baño*) — in a negative reflexive sentence, *no* always goes **before** the pronoun.\n3. **voy a vestirme** or **me voy a vestir** (not *voy a vestir me*) — when a reflexive pronoun follows an infinitive it must be glued onto the end as one word (or placed before *voy*).\n4. **a pie** (not *en pie*) — 'on foot' is the fixed Spanish phrase *a pie*; *en* is used for vehicles.",
        markScheme: [
          {
            point: "Corrects *me lavo mis dientes* → *me lavo los dientes* (definite article with body parts)",
            keywords: ["los dientes"],
          },
          {
            point: "Corrects *Me no baño* → *No me baño* (*no* goes before the reflexive pronoun)",
            keywords: ["no me baño", "no me bano"],
          },
          {
            point: "Corrects *voy a vestir me* → *voy a vestirme* or *me voy a vestir*",
            keywords: ["vestirme", "me voy a vestir"],
          },
          {
            point: "Corrects *en pie* → *a pie* (fixed transport phrase)",
            keywords: ["a pie"],
          },
        ],
        commonError:
          "Missing the space error in *voy a vestir me* or changing *prefiero ducharme* / *salgo de casa*, which are already completely correct.",
        difficulty: "challenge",
        guideRef: "reflexive-verbs",
        hints: [
          "Check each sentence in order: there is exactly one mistake in each of the four sentences.",
          "Look at four key rules: body parts after reflexive verbs, where *no* sits, attaching pronouns to infinitives, and 'on foot'.",
          "*Me despierto*, *prefiero ducharme* and *salgo de casa* are already correct — leave them alone.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q09",
        question:
          "Write a 5–6 sentence paragraph in Spanish comparing **your** routine on weekdays with **a friend's or family member's** routine, and mentioning what **both of you** do at weekends. Your paragraph must include:\n\n- *durante la semana* (or *de lunes a viernes*) and *los fines de semana* (or *los sábados / los domingos*)\n- at least **two** comparison expressions (*mientras que, en cambio, más temprano que, más tarde que*)\n- at least one reflexive verb in *yo* and one in *él/ella*\n- at least one verb in *nosotros* (*nos levantamos, desayunamos, vamos…*)\n- at least **two** specific times with *a las…*",
        marks: 5,
        modelAnswer:
          "*Durante la semana me levanto a las seis y media, mientras que mi hermano se levanta más tarde que yo, a las siete y cuarto. Yo salgo de casa a las siete y diez y voy al colegio en metro. Mi hermano, en cambio, va al colegio a pie porque su colegio está cerca. Por la noche me acuesto a las diez, pero él se acuesta a las once. Los fines de semana es diferente: mi hermano y yo nos levantamos a las nueve y desayunamos churros juntos.*\n\n(During the week I get up at 6:30, whereas my brother gets up later than me, at 7:15. I leave home at 7:10 and go to school by metro. My brother, on the other hand, goes to school on foot because his school is nearby. At night I go to bed at ten, but he goes to bed at eleven. At weekends it's different: my brother and I get up at nine and have churros for breakfast together.)",
        markScheme: [
          {
            point: "Uses both a weekday phrase (*durante la semana / de lunes a viernes*) and a weekend phrase (*los fines de semana / los sábados / los domingos*)",
            keywords: ["durante la semana", "de lunes a viernes", "fines de semana", "los sábados", "los sabados", "los domingos"],
          },
          {
            point: "Uses at least two comparison expressions (*mientras que, en cambio, más temprano que, más tarde que*)",
            keywords: ["mientras que", "en cambio", "más temprano que", "mas temprano que", "más tarde que", "mas tarde que"],
          },
          {
            point: "Correctly conjugates reflexive verbs in both *yo* (*me…*) and *él / ella* (*se…*)",
            keywords: ["me levanto", "me despierto", "me ducho", "me acuesto", "se levanta", "se despierta", "se ducha", "se acuesta"],
          },
          {
            point: "Correctly uses at least one *nosotros* form (*nos levantamos, desayunamos, vamos, dormimos…*)",
            keywords: ["nos levantamos", "nos despertamos", "nos acostamos", "desayunamos", "vamos", "cenamos", "dormimos"],
          },
          {
            point: "Includes at least two accurate clock times with *a las…* (or *a la una*)",
            keywords: ["a las", "a la una"],
          },
        ],
        commonError:
          "Writing *en los sábados* (adding *en* before days of the week) or forgetting to switch *me* to *nos* after *mi hermano y yo*.",
        difficulty: "challenge",
        guideRef: "someone-elses-routine",
        hints: [
          "Plan three parts: (1) weekdays — you vs them, (2) evening contrast, (3) weekends — *nosotros*.",
          "Remember 'X and I' always takes *nosotros*: *Mi amigo y yo nos levantamos…*",
          "Never add *en* for 'on' before days: write *los sábados* or *los fines de semana*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "rutina-diaria-p4-q10",
        question:
          "Read this Spanish exchange student's timetable from Madrid and write a **5-sentence** response in Spanish describing how your own afternoon and evening compare with hers.\n\n    14:45  vuelvo del instituto y como con mi familia\n    17:30  meriendo un yogur y fruta\n    18:00  hago los deberes\n    21:30  ceno con mis padres\n    23:00  antes de acostarme, leo un poco\n\nYour response must include:\n- two things she does (in the *ella* form) with their times converted into **everyday 12-hour Spanish words**\n- two things you do (in the *yo* form) contrasted using *en cambio* or *mientras que*\n- one *antes de* or *después de* + infinitive phrase (including a reflexive infinitive such as *antes de acostarme*)",
        marks: 5,
        modelAnswer:
          "*En Madrid, la estudiante vuelve del instituto a las tres menos cuarto de la tarde y come con su familia. Más tarde merienda a las cinco y media y hace los deberes a las seis. Yo, en cambio, vuelvo a casa a las cuatro y meriendo un bocadillo de queso. Ella cena a las nueve y media de la noche, mientras que en mi casa cenamos a las siete y media. Después de cenar veo la tele y, antes de acostarme, me lavo los dientes y leo un libro.*",
        markScheme: [
          {
            point: "Describes at least two of her activities accurately in the *ella* form (*vuelve, come, merienda, hace, cena, se acuesta, lee*)",
            keywords: ["vuelve", "merienda", "hace", "cena", "se acuesta", "lee"],
          },
          {
            point: "Converts at least two 24-hour times accurately into everyday 12-hour Spanish words (*tres menos cuarto, cinco y media, seis, nueve y media, once*)",
            keywords: ["tres menos cuarto", "cinco y media", "nueve y media", "once", "seis"],
          },
          {
            point: "Describes at least two of the writer's own afternoon/evening activities accurately in the *yo* form (*vuelvo, meriendo, hago, ceno, veo, leo, me acuesto*)",
            keywords: ["vuelvo", "meriendo", "hago", "ceno", "veo", "leo", "me acuesto"],
          },
          {
            point: "Uses *en cambio* or *mientras que* to contrast the two routines",
            keywords: ["en cambio", "mientras que"],
          },
          {
            point: "Uses *antes de* or *después de* + infinitive accurately, including a reflexive infinitive (*antes de acostarme / después de ducharme / lavarme*)",
            keywords: ["antes de", "después de", "despues de", "acostarme", "ducharme", "lavarme"],
          },
        ],
        commonError:
          "Converting 14:45 as *las dos menos cuarto* instead of *las tres menos cuarto*, or forgetting to switch *vuelvo / hago / ceno* to *vuelve / hace / cena* for *ella*.",
        difficulty: "challenge",
        guideRef: "evening-routine",
        hints: [
          "Convert the 24-hour times first: 14:45 = 2:45 (*las tres menos cuarto*), 17:30 = 5:30 (*las cinco y media*), 21:30 = 9:30 (*las nueve y media*), 23:00 = 11:00 (*las once*).",
          "Switch the timetable verbs from *yo* to *ella*: *vuelvo → vuelve, meriendo → merienda, hago → hace, ceno → cena*.",
          "Include *en cambio* or *mientras que*, plus an *antes de / después de* + infinitive phrase.",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },
];
