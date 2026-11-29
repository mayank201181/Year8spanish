import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ---------------------------- PRACTICE PAPER 3 ----------------------------
  {
    id: "tiempo-libre-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "tiempo-libre-p3-q01",
        question: "Mei says: *Los fines de semana chateo con mis amigos y saco fotos.* What does she do at weekends?",
        options: [
          "She goes out with her friends and takes photos.",
          "She chats with her friends and draws.",
          "She chats with her friends and takes photos.",
          "She cooks with her friends and looks at photos.",
        ],
        answerIndex: 2,
        explanation:
          "*Chateo* (from *chatear*) = I chat online, and *saco fotos* = I take photos. 'Goes out' would be *salgo*, and 'draws' would be *dibujo*.",
        difficulty: "warmup",
        guideRef: "activities",
        hints: ["*Chatear* is a cognate — and *sacar fotos* is a set phrase."],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q02",
        question: "Write in Spanish (infinitive): *to go to the cinema*",
        answer: { type: "text", accept: ["ir al cine"] },
        solution: ["'To go' = *ir*; 'to the' = *a + el* → *al*.", "→ **ir al cine**"],
        traps: [
          { spec: { type: "text", accept: ["ir a el cine"] }, feedback: "*a + el* always contracts: *al cine*." },
          { spec: { type: "text", accept: ["ir a cine", "ir en el cine"] }, feedback: "You go *to the* cinema: *a + el cine* → *al cine*." },
        ],
        difficulty: "warmup",
        guideRef: "activities",
        hints: ["What happens when *a* meets *el*?"],
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q03",
        question: "Translate into English: *Me chifla bailar.*",
        answer: {
          type: "text",
          accept: [
            "I'm crazy about dancing",
            "I am crazy about dancing",
            "I'm mad about dancing",
            "I am mad about dancing",
            "I love dancing",
            "I love to dance",
            "I really love dancing",
            "I adore dancing",
            "I'm really into dancing",
            "I am really into dancing",
          ],
        },
        solution: [
          "*Me chifla* = I'm crazy about / I love (informal; it works like *gustar*).",
          "*bailar* = dancing / to dance.",
          "→ **I'm crazy about dancing.**",
        ],
        difficulty: "warmup",
        guideRef: "gustar-and-preferences",
        hints: ["*Chiflar* works like *gustar*, but it's much stronger and more informal."],
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q04",
        question: "Write in Spanish, with the article: *game shows*",
        answer: { type: "text", accept: ["los concursos"] },
        solution: ["A game show = *un concurso* (literally 'a contest').", "Plural → **los concursos**."],
        traps: [
          { spec: { type: "text", accept: ["concursos"] }, feedback: "Right word — now add the article: *los concursos*." },
          { spec: { type: "text", accept: ["las concursos"] }, feedback: "*Concurso* ends in *-o* and is masculine → *los concursos*." },
        ],
        difficulty: "warmup",
        guideRef: "tv-and-music",
        hints: ["It's the word for a contest or competition."],
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q05",
        question: "Write the *ellos* form of *salir* (to go out) in the present tense.",
        answer: { type: "text", accept: ["salen", "ellos salen", "ellas salen"] },
        solution: ["Only the *yo* form of *salir* is irregular (*salgo*).", "*Ellos*: stem *sal-* + *-en* → **salen**."],
        traps: [{ spec: { type: "text", accept: ["salgen", "ellos salgen", "ellas salgen"] }, feedback: "Only *yo* has the *g* (*salgo*). Everywhere else *salir* is regular: *salen*." }],
        commonError: "Spreading the *g* of *salgo* to other persons.",
        difficulty: "core",
        guideRef: "activities",
        hints: ["Which form of *salir* is the irregular one?", "For *ellos*, use the regular *-ir* ending on the stem *sal-*."],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q06",
        question: "Translate into Spanish: *On Sundays I cook with my dad.*",
        answer: {
          type: "text",
          accept: [
            "Los domingos cocino con mi padre",
            "Los domingos yo cocino con mi padre",
            "Cocino con mi padre los domingos",
            "Yo cocino con mi padre los domingos",
            "Los domingos cocino con mi papá",
            "Los domingos yo cocino con mi papá",
            "Cocino con mi papá los domingos",
            "Yo cocino con mi papá los domingos",
            "Cocino los domingos con mi padre",
            "Cocino los domingos con mi papá",
          ],
        },
        solution: [
          "'On Sundays' (a habit) = *los domingos*.",
          "'I cook' = *cocino* (regular *-ar* verb).",
          "'with my dad' = *con mi padre* (or *papá*).",
          "→ **Los domingos cocino con mi padre.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["El domingo cocino con mi padre", "El domingo cocino con mi papá"] }, feedback: "'On Sundays' (every Sunday) = *los domingos*. *El domingo* means one particular Sunday." },
          { spec: { type: "text", accept: ["Los domingos cocina con mi padre", "Los domingos cocina con mi papá"] }, feedback: "*Cocina* means 'he/she cooks' (or 'kitchen'!). For 'I', use *cocino*." },
        ],
        difficulty: "core",
        guideRef: "activities",
        hints: ["A weekly habit → plural day with *los*.", "*Cocinar* is a regular *-ar* verb: what's the *yo* ending?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q07",
        question: "Complete with the correct present-tense form of *aburrir* (to bore):\n\n    A mis hermanos les ___ la música clásica.",
        answer: { type: "text", accept: ["aburre"] },
        solution: [
          "*Aburrir* works like *gustar*: the verb agrees with what bores, not with who is bored.",
          "*La música clásica* is singular → **aburre**.",
          "(*Les* is plural because *mis hermanos* are several people — the pronoun follows the people, the verb follows the thing.)",
        ],
        traps: [
          { spec: { type: "text", accept: ["aburren"] }, feedback: "The thing that bores is *la música clásica* — singular → *aburre*. *Les* is plural because of the people, but the verb follows the thing." },
        ],
        commonError: "Making the verb plural because *mis hermanos* is plural.",
        difficulty: "core",
        guideRef: "gustar-and-preferences",
        hints: ["What is doing the boring — the brothers, or the music?", "Is *la música clásica* singular or plural?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q08",
        question: "Translate into Spanish: *My parents don't like rap.*",
        answer: {
          type: "text",
          accept: ["A mis padres no les gusta el rap", "A mis padres no les gusta la música rap", "No les gusta el rap a mis padres"],
        },
        solution: [
          "Frame: *A* + person + pronoun + *gusta(n)* + thing.",
          "*Mis padres* = they → *les*; *el rap* is singular → *gusta*.",
          "Negative: *no* goes before *les*.",
          "→ **A mis padres no les gusta el rap.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["Mis padres no les gusta el rap", "Mis padres no les gusta la música rap"] }, feedback: "Start with *A*: *A mis padres no les gusta…* — *mis padres* isn't the subject of *gustar*." },
          { spec: { type: "text", accept: ["A mis padres no le gusta el rap"] }, feedback: "*Mis padres* = they → *les*." },
          { spec: { type: "text", accept: ["A mis padres les no gusta el rap"] }, feedback: "*No* goes before the pronoun: *no les gusta*." },
        ],
        commonError: "Dropping the *A*: *Mis padres no les gusta…*",
        difficulty: "core",
        guideRef: "gustar-and-preferences",
        hints: ["*Gustar* needs *A* + the people at the start.", "Which pronoun means 'to them'? And where does *no* go?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q09",
        question: "Translate into English: *Los domingos por la tarde voy al cine con mi familia.*",
        answer: {
          type: "text",
          accept: [
            "On Sunday afternoons I go to the cinema with my family",
            "On Sunday afternoons I go to the movies with my family",
            "On Sunday evenings I go to the cinema with my family",
            "On Sunday evenings I go to the movies with my family",
            "I go to the cinema with my family on Sunday afternoons",
            "I go to the movies with my family on Sunday afternoons",
            "I go to the cinema with my family on Sunday evenings",
            "I go to the movies with my family on Sunday evenings",
            "On Sundays in the afternoon I go to the cinema with my family",
            "On Sundays in the afternoon I go to the movies with my family",
            "On Sunday afternoons I go with my family to the cinema",
            "On Sunday afternoons I go with my family to the movies",
            "On Sunday afternoons I go to the movie theatre with my family",
            "On Sunday afternoons I go to the movie theater with my family",
            "On Sunday evenings I go to the movie theatre with my family",
            "On Sunday evenings I go to the movie theater with my family",
            "I go to the movie theatre with my family on Sunday afternoons",
            "I go to the movie theater with my family on Sunday afternoons",
            "I go to the movie theatre with my family on Sunday evenings",
            "I go to the movie theater with my family on Sunday evenings",
            "On Sundays in the afternoon I go to the movie theatre with my family",
            "On Sundays in the afternoon I go to the movie theater with my family",
          ],
        },
        solution: [
          "*Los domingos por la tarde* = on Sunday afternoons (every week).",
          "*voy al cine* = I go to the cinema.",
          "*con mi familia* = with my family.",
          "→ **On Sunday afternoons I go to the cinema with my family.**",
        ],
        traps: [
          {
            spec: { type: "text", accept: ["On Sunday afternoons I'm going to go to the cinema with my family", "On Sunday afternoons I am going to go to the cinema with my family"] },
            feedback: "*Voy al cine* is the present tense: 'I go'. 'I'm going to go' would be *voy a ir*.",
          },
        ],
        difficulty: "core",
        guideRef: "describing-activities",
        hints: ["Chunk it: time → verb + place → company.", "*Voy al cine* — present or near future? Is there an *a* + infinitive?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q10",
        question: "Translate into Spanish: *I listen to music in my bedroom.*",
        answer: {
          type: "text",
          accept: [
            "Escucho música en mi dormitorio",
            "Yo escucho música en mi dormitorio",
            "En mi dormitorio escucho música",
            "Escucho música en mi habitación",
            "Yo escucho música en mi habitación",
            "En mi habitación escucho música",
            "Escucho música en mi cuarto",
            "Yo escucho música en mi cuarto",
            "En mi cuarto escucho música",
          ],
        },
        solution: [
          "'I listen to' = *escucho* — no extra word for 'to'.",
          "'music' = *música*; 'in my bedroom' = *en mi dormitorio* (or *habitación* / *cuarto*).",
          "→ **Escucho música en mi dormitorio.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["Escucho a música en mi dormitorio", "Escucho a la música en mi dormitorio"] }, feedback: "*Escuchar* already includes 'to' — don't add *a*: *escucho música*." },
          { spec: { type: "text", accept: ["Escucha música en mi dormitorio"] }, feedback: "*Escucha* is 'he/she listens'. For 'I', use *escucho*." },
        ],
        difficulty: "core",
        guideRef: "describing-activities",
        hints: ["*Escuchar* means 'to listen to' — do you need *a*?", "Give the verb the *yo* ending, then add the place with *en*."],
        strategy: "Build it up",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q11",
        question: "Translate into Spanish: *Science-fiction films are exciting.*",
        answer: {
          type: "text",
          accept: ["Las películas de ciencia ficción son emocionantes", "Las pelis de ciencia ficción son emocionantes"],
        },
        solution: [
          "'Science-fiction films' = *las películas de ciencia ficción* (the type goes after the noun with *de*).",
          "Plural subject → *son*.",
          "*Emocionante* ends in *-e* → plural **emocionantes**.",
        ],
        traps: [
          { spec: { type: "text", accept: ["Las películas de ciencia ficción son emocionante"] }, feedback: "*Las películas* is plural, so the adjective must be plural too: *emocionantes*." },
          { spec: { type: "text", accept: ["Las películas de ciencia ficción son emocionantas"] }, feedback: "Adjectives ending in *-e* don't have a feminine form — just add *-s*: *emocionantes*." },
          { spec: { type: "text", accept: ["Las ciencia ficción películas son emocionantes"] }, feedback: "Spanish puts the type after the noun: *películas de ciencia ficción*." },
        ],
        difficulty: "core",
        guideRef: "tv-and-music",
        hints: ["How do you say a type of film — *película de…*?", "The subject is plural: check *son* and the adjective ending."],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q12",
        question: "Complete with the correct present-tense form of *poder*:\n\n    Mis hermanos no ___ venir a la fiesta.",
        answer: { type: "text", accept: ["pueden"] },
        solution: ["*Mis hermanos* = they.", "*Poder* is o→ue inside the boot → *pued-* + *-en* → **pueden**."],
        traps: [
          { spec: { type: "text", accept: ["poden"] }, feedback: "*Ellos* is inside the boot: o→ue → *pueden*." },
          { spec: { type: "text", accept: ["puede"] }, feedback: "*Mis hermanos* is plural (they) → *pueden*." },
        ],
        difficulty: "core",
        guideRef: "making-plans",
        hints: ["Who is the subject — one person or more?", "Is *ellos* inside the boot?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "tiempo-libre-p3-q13",
        question: "Translate into Spanish: *My brother wants to go to the concert, but he can't.*",
        answer: {
          type: "text",
          accept: [
            "Mi hermano quiere ir al concierto, pero no puede",
            "Mi hermano quiere ir al concierto, pero él no puede",
            "Mi hermano quiere ir al concierto, pero no puede ir",
            "Mi hermano quiere ir al concierto, pero él no puede ir",
          ],
        },
        solution: [
          "'My brother wants' = *mi hermano quiere* (*querer*, e→ie).",
          "'to go to the concert' = *ir al concierto* (infinitive after *quiere*; *a + el = al*).",
          "'but he can't' = *pero no puede* (*poder*, o→ue; *él* is usually left out).",
          "→ **Mi hermano quiere ir al concierto, pero no puede.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["Mi hermano quiere ir al concierto, pero no pode"] }, feedback: "*Poder* is o→ue for *él*: *puede*." },
          { spec: { type: "text", accept: ["Mi hermano quere ir al concierto, pero no puede"] }, feedback: "*Querer* is e→ie for *él*: *quiere*." },
          { spec: { type: "text", accept: ["Mi hermano quiere ir a el concierto, pero no puede"] }, feedback: "*a + el* contracts to *al*: *ir al concierto*." },
        ],
        commonError: "Forgetting the stem change in one of the two verbs.",
        difficulty: "challenge",
        guideRef: "making-plans",
        hints: [
          "There are two boot verbs here. Find both infinitives.",
          "Both are in the *él* form — inside the boot.",
          "After *quiere*, the next verb stays as an infinitive.",
        ],
        strategy: "Find the infinitive",
      },
      {
        kind: "written",
        id: "tiempo-libre-p3-q14",
        question:
          "Rewrite this text about Sofía in the third person (*ella*), starting *Se llama Sofía…* Change every verb, pronoun and possessive that needs to change.\n\n> Me llamo Sofía. Me encanta leer. Los sábados salgo con mis amigas y vamos al cine. Prefiero las comedias porque son divertidas.",
        marks: 5,
        modelAnswer:
          "*Se llama Sofía. Le encanta leer. Los sábados sale con sus amigas y van al cine. Prefiere las comedias porque son divertidas.*\n\n(Her name is Sofía. She loves reading. On Saturdays she goes out with her friends and they go to the cinema. She prefers comedies because they are fun.)\n\nNotice what does **not** change: *encanta* (it still agrees with *leer*) and *son divertidas* (still about the comedies).",
        markScheme: [
          { point: "*Le encanta leer* (*me* → *le*; *encanta* unchanged)", keywords: ["le encanta"] },
          { point: "*sale* (*salgo* → *sale* — no *g* outside the *yo* form)", keywords: ["sale"] },
          { point: "*con sus amigas* (*mis* → *sus*)", keywords: ["sus amigas"] },
          { point: "*van al cine* (Sofía + her friends = they)", keywords: ["van al cine", "van"] },
          { point: "*Prefiere las comedias* (*ella* form, e→ie kept)", keywords: ["prefiere"] },
        ],
        commonError: "Writing *vamos* → *va*: Sofía and her friends together are 'they' → *van*.",
        difficulty: "challenge",
        guideRef: "gustar-and-preferences",
        hints: [
          "Go verb by verb: who is the subject now?",
          "*Me encanta* → which pronoun means 'to her'? Does *encanta* itself change?",
          "*Vamos* = we. Sofía + her friends = they → ?",
          "Possessives change too: *mis* → ?",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "tiempo-libre-p3-q15",
        question:
          "Write 5 sentences in Spanish comparing a normal weekend in Singapore with your plans for next weekend. Include:\n- what you **normally** do (present tense, at least two activities)\n- what you **are going to** do next weekend (*voy a* + infinitive)\n- who with and where\n- an opinion with *me gusta / me encanta / prefiero* + a reason\n- a connective (*pero*, *también*, *luego*, *además*)",
        marks: 5,
        modelAnswer:
          "*Normalmente, los sábados juego al bádminton en el polideportivo con mi hermana y luego voy a la piscina porque siempre hace calor en Singapur. Los domingos veo series en casa. Pero el fin de semana que viene voy a ir a la playa de Sentosa con mis primos. También vamos a sacar muchas fotos. ¡Me encanta salir con mis primos porque son muy graciosos!*\n\n(Normally on Saturdays I play badminton at the sports centre with my sister and then I go to the pool because it's always hot in Singapore. On Sundays I watch series at home. But next weekend I'm going to go to Sentosa beach with my cousins. We're also going to take lots of photos. I love going out with my cousins because they're really funny!)",
        markScheme: [
          { point: "At least two activities in the present tense", keywords: ["normalmente", "juego", "toco", "veo", "salgo", "voy al", "voy a la", "escucho", "leo"] },
          { point: "The near future for next weekend (*voy a / vamos a* + infinitive)", keywords: ["voy a", "vamos a", "que viene", "próximo", "proximo"] },
          { point: "Who with and where", keywords: ["con mi", "con mis", "en casa", "en el", "en la"] },
          { point: "An opinion with a reason", keywords: ["me gusta", "me encanta", "prefiero", "porque"] },
          { point: "A connective", keywords: ["pero", "también", "tambien", "luego", "además", "ademas", "después", "despues"] },
        ],
        commonError: "Using the present for next weekend (*el fin de semana que viene juego…*) instead of *voy a jugar*.",
        difficulty: "challenge",
        guideRef: "making-plans",
        hints: [
          "Plan two halves: *Normalmente…* (present) and *El fin de semana que viene…* (near future).",
          "Near future = *voy a* + infinitive: *voy a ir*, *voy a jugar*, *voy a ver*.",
          "Link your ideas with *pero*, *también* or *luego*, and finish with *porque…*",
        ],
        strategy: "Build it up",
      },
    ],
  },

  // ---------------------------- PRACTICE PAPER 4 ----------------------------
  {
    id: "tiempo-libre-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "tiempo-libre-p4-q01",
        question:
          "Write two short sentences in Spanish saying:\n1. You ride your bike on Sundays (every Sunday).\n2. Your friend Mateo takes photos in the park.",
        marks: 2,
        modelAnswer:
          "1. *Los domingos monto en bici.* (or *Monto en bici los domingos.*)\n2. *Mi amigo Mateo saca fotos en el parque.*",
        markScheme: [
          {
            point: "Correct habitual time phrase and *yo* verb chunk (*Los domingos monto en bici*)",
            keywords: ["los domingos", "monto en bici", "monto"],
          },
          {
            point: "Correct third-person singular verb (*saca*) and place chunk (*fotos en el parque*)",
            keywords: ["saca fotos", "en el parque", "saca"],
          },
        ],
        commonError: "Using singular *el domingo* (one Sunday) instead of *los domingos* (every Sunday), or leaving *sacar* in the *yo* form (*saco*) for Mateo.",
        difficulty: "warmup",
        guideRef: "activities",
        hints: [
          "A weekly habit uses the plural day (*los domingos*), and *montar en bici* is a regular *-ar* verb.",
          "For Mateo (*él*), take *-ar* off *sacar* and add *-a*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q02",
        question:
          "Write two sentences in Spanish to show these contrasting opinions:\n1. Say that you are crazy about pop music (using *chiflar*).\n2. Say that you don't like game shows at all (using *gustar* and *nada*).",
        marks: 2,
        modelAnswer: "1. *Me chifla la música pop.* (or *Me chifla el pop.*)\n2. *No me gustan nada los concursos.*",
        markScheme: [
          {
            point: "Singular *me chifla* + definite article + pop music (*la música pop* or *el pop*)",
            keywords: ["me chifla", "la música pop", "la musica pop", "el pop"],
          },
          {
            point: "*No me gustan nada* (*no* before *me*, plural *gustan*) + *los concursos*",
            keywords: ["no me gustan", "nada", "los concursos"],
          },
        ],
        commonError: "Dropping the article (*Me chifla música pop*), using singular *gusta* with plural *los concursos*, or putting *no* after *me*.",
        difficulty: "warmup",
        guideRef: "gustar-and-preferences",
        hints: [
          "Both *chiflar* and *gustar* agree with the thing liked, and general nouns must keep their article (*la / el / los*).",
          "In a negative *gustar* sentence, *no* goes right before *me*, and *los concursos* is plural.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q03",
        question:
          "Build one detailed Spanish sentence using the five-part sentence builder (*when + what + where + who with + opinion*) for **Elena** (a girl), using these notes:\n- **When:** twice a week, in the afternoon\n- **What:** draw or listen to music\n- **Where:** in my bedroom\n- **Who with:** alone\n- **Opinion:** because it is relaxing\n\nWrite the sentence in the first person (*yo*), as if you are Elena.",
        marks: 3,
        modelAnswer:
          "*Dos veces a la semana por la tarde dibujo o escucho música en mi dormitorio sola porque es relajante.*\n\n(Twice a week in the afternoon I draw or listen to music in my bedroom alone because it is relaxing.)",
        markScheme: [
          {
            point: "Accurate time phrase (*dos veces a la semana* and *por la tarde*)",
            keywords: ["dos veces a la semana", "por la tarde"],
          },
          {
            point: "Accurate *yo* verbs (*dibujo*, *escucho música* with no *a*) and place (*en mi dormitorio*)",
            keywords: ["dibujo", "escucho música", "escucho musica", "en mi dormitorio"],
          },
          {
            point: "Feminine *sola* (agreeing with Elena, after the verb/place) + opinion (*porque es relajante*)",
            keywords: ["sola", "porque es relajante", "relajante"],
          },
        ],
        commonError: "Writing masculine *solo* instead of *sola* for Elena, adding *a* after *escucho* (*escucho a música*), or putting *solo* before the verb (where it means 'only').",
        difficulty: "core",
        guideRef: "describing-activities",
        hints: [
          "Follow the sentence-builder order: time → activity → place → alone → *porque…*",
          "Elena is a girl, so check the ending of 'alone', and remember *escuchar* already contains 'to'.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q04",
        question:
          "Explain in English why each of these Spanish phrases is written the way it is (give one clear grammar reason for each):\n1. *Mi **programa favorito*** (not *mi programa favorita*)\n2. *Las **noticias son aburridas*** (not *las noticias es aburrida*)\n3. *Las películas **de terror*** vs *las películas **románticas*** (why does *románticas* change its ending, while *de terror* never changes?)",
        marks: 3,
        modelAnswer:
          "1. *El programa* is **masculine** even though it ends in *-a* (like other Greek *-ma* nouns such as *el problema* and *el tema*), so *favorito* takes the masculine *-o* ending.\n2. *Las noticias* (the news) is always **feminine plural** in Spanish, so both the verb (*son*) and the adjective (*aburridas*) must agree in plural (and feminine).\n3. *De terror* is a **de + noun** label ('of horror'), and noun labels never change to agree; *romántica* is a true **adjective**, so it agrees with feminine plural *las películas* → *románticas*.",
        markScheme: [
          {
            point: "Explains that *el programa* is masculine despite ending in *-a* (Greek *-ma* word), so *favorito* is masculine",
            keywords: ["masculine", "greek", "el programa", "ends in -a", "ends in a"],
          },
          {
            point: "Explains that *las noticias* is always feminine plural in Spanish, requiring *son* and *aburridas*",
            keywords: ["plural", "feminine", "son", "aburridas"],
          },
          {
            point: "Contrasts *de terror* (an invariant *de* + noun label) with *románticas* (a true adjective that agrees with *las películas*)",
            keywords: ["noun", "label", "adjective", "agree", "agrees"],
          },
        ],
        commonError: "Guessing that *programa* is feminine because of *-a*, treating 'the news' as singular like English, or failing to explain that *terror* is a noun rather than an adjective.",
        difficulty: "core",
        guideRef: "tv-and-music",
        hints: [
          "Think about the definite articles: *el programa* and *las noticias* tell you both gender and number.",
          "Compare the part of speech of *terror* ('horror', a noun) with *romántica* ('romantic', an adjective).",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q05",
        question:
          "Your Spanish friend sends you a message:\n\n> *¡Hola! ¿Te apetece ir de compras al centro comercial el sábado por la mañana?*\n\nWrite a polite reply in Spanish (2–3 sentences) that:\n- **refuses** the Saturday morning invitation and gives a reason using *tener que* + infinitive\n- **suggests** a different activity on Sunday using *¿Quieres…?* + infinitive\n- arranges where or when to meet using *quedar* (*Podemos quedar…* or *¿Dónde / A qué hora quedamos?*)",
        marks: 3,
        modelAnswer:
          "*Lo siento, no puedo el sábado por la mañana porque tengo que ayudar en casa. ¿Quieres ir a la bolera el domingo por la tarde? Podemos quedar en la plaza a las cuatro.*\n\n(Sorry, I can't on Saturday morning because I have to help at home. Do you want to go to the bowling alley on Sunday afternoon? We can meet in the square at four o'clock.)",
        markScheme: [
          {
            point: "Polite refusal (*Lo siento, no puedo*) + valid reason using *tengo que* + infinitive",
            keywords: ["no puedo", "tengo que", "lo siento"],
          },
          {
            point: "Alternative invitation for Sunday using *¿Quieres* + infinitive?",
            keywords: ["quieres", "el domingo"],
          },
          {
            point: "Meeting arrangement or question using *quedar* (*quedar / quedamos* + place or time)",
            keywords: ["quedar", "quedamos", "a las", "a la una", "delante", "en la", "en el"],
          },
        ],
        commonError: "Leaving out *que* after *tengo* (*tengo ayudar*), conjugating both verbs (*quieres vas*), or writing *podo* instead of *puedo*.",
        difficulty: "core",
        guideRef: "making-plans",
        hints: [
          "Open with *Lo siento, no puedo porque tengo que…* followed by an infinitive (*estudiar, hacer los deberes, ayudar en casa, visitar a mis abuelos*).",
          "Keep an infinitive after *¿Quieres…?*, and use singular *el domingo* for one particular Sunday.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q06",
        question:
          "Explain in English how the present tense of **boot verbs** (*jugar, querer, poder, preferir*) works. Use the *yo* and *nosotros* forms of **two** of those verbs as examples, and explain **why** the stem changes in some forms but stays unchanged in others.",
        marks: 3,
        modelAnswer:
          "In a boot verb, the stem vowel changes in the four forms **inside the boot** (*yo, tú, él/ella, ellos/ellas*), whereas *nosotros* and *vosotros* sit **outside the boot** and keep the original stem vowel. For example, *jugar* (u→ue) gives *yo **juego*** vs *nosotros **jugamos***, and *poder* (o→ue) gives *yo **puedo*** vs *nosotros **podemos*** (or *querer*: *quiero / queremos*; *preferir*: *prefiero / preferimos*). This happens because spoken **stress** lands on the stem inside the boot (*JUE-go, PUE-do*), making the vowel split, whereas in *ju-GA-mos* and *po-DE-mos* the stress shifts onto the ending, so the stem vowel does not change.",
        markScheme: [
          {
            point: "Identifies which persons change (inside the boot: *yo, tú, él/ella, ellos/ellas*) and which stay unchanged (*nosotros, vosotros*)",
            keywords: ["boot", "nosotros", "vosotros", "outside", "inside"],
          },
          {
            point: "Gives accurate *yo* and *nosotros* example pairs for two of *jugar, querer, poder, preferir*",
            keywords: ["juego", "jugamos", "quiero", "queremos", "puedo", "podemos", "prefiero", "preferimos"],
          },
          {
            point: "Explains the cause: spoken stress falls on the stem inside the boot, but shifts to the ending in *nosotros/vosotros*",
            keywords: ["stress", "stressed", "ending", "stem"],
          },
        ],
        commonError: "Claiming that only singular forms change (forgetting that plural *ellos/ellas* is inside the boot), or writing *puedemos / quieremos / juegamos*.",
        difficulty: "core",
        guideRef: "activities",
        hints: [
          "Picture the boot diagram: which four pronouns sit inside the boot, and which two sit outside?",
          "Say *QUIE-ro* and *que-RE-mos* aloud — which syllable carries the stress in each one?",
        ],
        strategy: "Say it aloud",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q07",
        question:
          "Translate these four sentences into Spanish, paying careful attention to *a* + person, pronouns, and verb agreement:\n1. My friends love action films.\n2. Documentaries don't interest my sister.\n3. We prefer to play the guitar and sing.\n4. Do you (plural, *vosotros*) like watching TV?",
        marks: 4,
        modelAnswer:
          "1. *A mis amigos les encantan las películas de acción.*\n2. *A mi hermana no le interesan los documentales.*\n3. *Preferimos tocar la guitarra y cantar.*\n4. *¿Os gusta ver la tele?*",
        markScheme: [
          {
            point: "*A mis amigos les encantan las películas de acción* (*A*, *les*, plural *encantan*, *de acción*)",
            keywords: ["a mis amigos", "les encantan", "películas de acción", "peliculas de accion"],
          },
          {
            point: "*A mi hermana no le interesan los documentales* (*A*, *no* before *le*, plural *interesan*)",
            keywords: ["a mi hermana", "no le interesan", "los documentales"],
          },
          {
            point: "*Preferimos tocar la guitarra y cantar* (*preferimos* outside the boot, *tocar* for instrument)",
            keywords: ["preferimos", "tocar la guitarra", "cantar"],
          },
          {
            point: "*¿Os gusta ver la tele?* (*os* for *vosotros*, singular *gusta* before the infinitive *ver*)",
            keywords: ["os gusta", "ver la tele"],
          },
        ],
        commonError: "Leaving out *A* before *mis amigos / mi hermana*, writing *nos preferimos* (treating *preferir* like *gustar*), or using *os gustan* before the infinitive *ver*.",
        difficulty: "core",
        guideRef: "gustar-and-preferences",
        hints: [
          "For named people with *encantar* and *interesar*, start with *A* + person + *le/les*, and match the verb to the thing liked or interesting.",
          "*Preferir* is a normal verb (*nosotros* sits outside the boot); for *vosotros* with *gustar*, use *os* + singular *gusta* before an infinitive.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q08",
        question:
          "Error hunt. Tomás wrote this short review, but it contains **four** grammar mistakes. Find all four, write the corrected Spanish for each one, and give a brief reason.\n\n> *En mi casa vemos mucha tele. Mi programa favorita es un concurso porque es muy guay. A mi hermana le gustan las películas de terrores porque dice que son emocionantas. A mis padres les encantan las noticias, pero yo creo que son aburrido.*",
        marks: 4,
        modelAnswer:
          "1. *Mi programa **favorita*** → *Mi programa **favorito*** (*el programa* is masculine even though it ends in *-a*).\n2. *las películas **de terrores*** → *las películas **de terror*** (*de terror* is a fixed *de* + noun label and never becomes plural).\n3. *son **emocionantas*** → *son **emocionantes*** (adjectives ending in *-e* have no feminine *-a* form; just add *-s* for the plural).\n4. *son **aburrido*** → *son **aburridas*** (*las noticias* is feminine plural, so the adjective must match it).",
        markScheme: [
          {
            point: "Corrects *programa favorita* → *programa favorito* (*el programa* is masculine)",
            keywords: ["favorito", "masculine"],
          },
          {
            point: "Corrects *de terrores* → *de terror* (fixed *de* + noun label does not pluralise)",
            keywords: ["de terror", "label", "noun"],
          },
          {
            point: "Corrects *emocionantas* → *emocionantes* (adjectives ending in *-e* only add *-s* in plural)",
            keywords: ["emocionantes", "-e", "ends in e"],
          },
          {
            point: "Corrects *son aburrido* → *son aburridas* (agrees with feminine plural *las noticias*)",
            keywords: ["aburridas", "feminine", "plural"],
          },
        ],
        commonError: "Missing *de terrores*, or fixing *emocionantas* to singular *emocionante* instead of plural *emocionantes*.",
        difficulty: "challenge",
        guideRef: "tv-and-music",
        hints: [
          "Read sentence by sentence and check the gender and number of *el programa*, *las películas*, and *las noticias*.",
          "Remember two key rules: *de* + noun film labels never change, and adjectives ending in *-e* never take *-a/-as*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q09",
        question:
          "Rewrite this paragraph from Mateo's point of view (*yo*) into the **plural (*nosotros*)** — as if Mateo and his sister Lucía do everything together. Start with *Los fines de semana…* and change every verb, pronoun, and possessive that needs to change.\n\n> *Los fines de semana salgo con mis amigos y voy al centro comercial. A mí me gusta ir al cine, pero prefiero jugar al tenis en el parque. Por la noche veo series en casa.*",
        marks: 4,
        modelAnswer:
          "*Los fines de semana salimos con nuestros amigos y vamos al centro comercial. A nosotros nos gusta ir al cine, pero preferimos jugar al tenis en el parque. Por la noche vemos series en casa.*\n\n(At weekends we go out with our friends and go to the shopping centre. We like going to the cinema, but we prefer playing tennis in the park. At night we watch series at home.)\n\nNotice what stays unchanged: *gusta* stays singular because it still agrees with the infinitive *ir al cine*, and *preferimos* drops the *ie* stem change because *nosotros* sits outside the boot.",
        markScheme: [
          {
            point: "*salimos con nuestros amigos y vamos al centro comercial* (*salgo* → *salimos*, *mis* → *nuestros*, *voy* → *vamos*)",
            keywords: ["salimos", "vamos", "nuestros amigos"],
          },
          {
            point: "*A nosotros nos gusta ir al cine* (*A mí me* → *A nosotros nos*, singular *gusta* kept)",
            keywords: ["nos gusta", "a nosotros"],
          },
          {
            point: "*preferimos jugar al tenis* (*nosotros* outside the boot — no *ie* stem change)",
            keywords: ["preferimos"],
          },
          {
            point: "*vemos series en casa* (*veo* → *vemos* — no extra *e*)",
            keywords: ["vemos"],
          },
        ],
        commonError: "Writing *salgimos* (spreading the *g* of *salgo*), *prefierimos* (putting the boot change in *nosotros*), or *nos gustan* because 'we' is plural.",
        difficulty: "challenge",
        guideRef: "describing-activities",
        hints: [
          "Convert each verb to *nosotros*: *salir, ir, preferir, ver* — watch out for irregular *yo* forms and boot verbs!",
          "With *gustar*, change *A mí me* to *A nosotros nos* — does *gusta* change when the thing liked is *ir al cine*?",
          "Change the possessive too: *mis amigos* → *nuestros amigos*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "tiempo-libre-p4-q10",
        question:
          "Write a 5–6 sentence WhatsApp dialogue in Spanish between two friends (**Álex** and **Sara**) making plans for the weekend. Your conversation must include:\n- an invitation from Álex using *¿Quieres…?* or *¿Te apetece…?* + infinitive\n- a polite refusal from Sara with a reason using *no puedo porque tengo que* + infinitive\n- a new suggestion for another day or time that gets accepted (*¡Qué buena idea! / ¡Claro! / Sí, vale. / Sí, me gustaría.*)\n- arranging where and what time to meet using *quedar* (*¿Dónde quedamos? / ¿A qué hora quedamos? / Quedamos…*)\n- at least one plan for afterwards using the immediate future (*vamos a* + infinitive)",
        marks: 5,
        modelAnswer:
          "— **Álex:** *¡Hola, Sara! ¿Quieres ir al cine el sábado por la tarde?*\n— **Sara:** *Lo siento, no puedo porque tengo que estudiar. ¿Te apetece ir a la playa el domingo?*\n— **Álex:** *¡Qué buena idea! ¿Dónde quedamos y a qué hora?*\n— **Sara:** *Quedamos delante de la estación de MRT a las diez y media.*\n— **Álex:** *¡Claro! Después vamos a sacar fotos y vamos a comer churros en el centro.*",
        markScheme: [
          {
            point: "Invitation using *¿Quieres* + infinitive or *¿Te apetece* + infinitive",
            keywords: ["quieres", "te apetece"],
          },
          {
            point: "Polite refusal with a reason using *no puedo porque tengo que* + infinitive",
            keywords: ["no puedo", "tengo que"],
          },
          {
            point: "Alternative suggestion that is accepted with a natural chunk (*¡Qué buena idea!*, *¡Claro!*, *Sí, vale.*, *me gustaría*)",
            keywords: ["buena idea", "claro", "vale", "me gustaría", "me gustaria"],
          },
          {
            point: "Meeting place and time arranged with *quedar* (*quedamos* + place + *a la/las…*)",
            keywords: ["quedamos", "a las", "a la una", "delante", "en la", "en el"],
          },
          {
            point: "Immediate future plan for afterwards using *vamos a* + infinitive",
            keywords: ["vamos a"],
          },
        ],
        commonError: "Conjugating the verb after *quieres / tengo que / vamos a* (e.g. *vamos a comemos*), dropping *a* in *vamos a* + infinitive, or confusing *quedar* (to meet) with *quedarse* (to stay).",
        difficulty: "challenge",
        guideRef: "making-plans",
        hints: [
          "Follow a natural chat arc: invite → refuse with *tengo que* → suggest another day → accept → fix place and time → add a *vamos a* plan.",
          "Check every two-verb chunk: *quieres + infinitive*, *tengo que + infinitive*, *vamos a + infinitive* — never conjugate the second verb.",
          "Use singular *el sábado / el domingo* for one specific day, and *a las…* (or *a la una*) for the time.",
        ],
        strategy: "Build it up",
      },
    ],
  },
];
