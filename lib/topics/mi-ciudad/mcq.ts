import type { Paper } from "../../types.ts";

// MCQ papers for "Describing My Town & Extended Writing" (mi-ciudad).
// Sections: town-adjectives · pros-and-cons · connectives-and-intensifiers ·
//           extended-sentences · three-time-frames

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1
  // =========================================================================
  {
    id: "mi-ciudad-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q01",
        question: "What does this sentence mean?\n\n    Mi ciudad es muy ruidosa.",
        options: ["My town is very noisy.", "My town is very quiet.", "My town is very dirty.", "My town is very lively."],
        answerIndex: 0,
        explanation:
          "*Ruidosa* comes from *el ruido* (noise), so it means **noisy**. 'Quiet' is the opposite, *tranquila*; 'dirty' is *sucia*; 'lively' is *animada*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["Do you know a noun that looks like *ruid-*? *El ruido* is what you hear on a busy road."],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q02",
        question: "Choose the correct word to complete the sentence.\n\n    Mi pueblo es muy ___.",
        options: ["pequeña", "pequeños", "pequeño", "pequeñas"],
        answerIndex: 2,
        explanation:
          "*El pueblo* is masculine singular, so the adjective must be masculine singular: **pequeño**. *Pequeña* would describe *la ciudad*, not *el pueblo*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["Is it *el pueblo* or *la pueblo*? Singular or plural?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q03",
        question: "Which connective means 'however'?",
        options: ["por eso", "sin embargo", "además", "ya que"],
        answerIndex: 1,
        explanation:
          "**Sin embargo** = however (it introduces a contrast). *Por eso* = that's why, *además* = what's more, *ya que* = since / because.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["'However' introduces a contrast — the opposite idea. Which of these is a two-word contrast connective?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q04",
        question: "Which is the correct Spanish for: 'The worst thing about my town is that there is a lot of pollution'?",
        options: [
          "Lo peor de mi ciudad es que hay mucho contaminación.",
          "El peor de mi ciudad es que hay mucha contaminación.",
          "Lo mejor de mi ciudad es que hay mucha contaminación.",
          "Lo peor de mi ciudad es que hay mucha contaminación.",
        ],
        answerIndex: 3,
        explanation:
          "'The worst thing' = **lo peor** (neuter *lo* + adjective, no noun needed). *La contaminación* is feminine, so 'a lot of' = **mucha**. *Mucho contaminación* ignores the gender; *El peor* needs a noun after it (*el peor parque*); *lo mejor* means 'the best thing'.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["'The worst thing' with no noun: is it *el* or *lo*?", "*Contaminación* ends in *-ción* — what gender are those nouns, and so which form of *mucho*?"],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q05",
        question:
          "Read the text.\n\n> Me llamo Javier y vivo en Bilbao, una ciudad industrial situada en el norte de España. Tiene unos trescientos cincuenta mil habitantes. Lo bueno de Bilbao es que hay muchos museos, como el famoso Guggenheim, y la comida es deliciosa. Sin embargo, lo malo es que llueve mucho, sobre todo en invierno. Además, hay bastante tráfico en el centro.\n\nAccording to Javier, what is a disadvantage of Bilbao?",
        options: ["There are no museums.", "The food is not very good.", "It rains a lot, especially in winter.", "It is in the south of Spain."],
        answerIndex: 2,
        explanation:
          "After *lo malo es que* Javier says *llueve mucho, sobre todo en invierno* — it rains a lot, especially in winter. The museums and the food are under *lo bueno*, and Bilbao is in the **north** (*el norte*), not the south.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["Find the signpost *lo malo es que…* in the text.", "*Llueve* is from *llover* — what does it describe?"],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q06",
        question: "Which connective completes the sentence logically?\n\n    Hay mucho tráfico, ___ voy al colegio en metro.",
        options: ["por eso", "aunque", "porque", "además"],
        answerIndex: 0,
        explanation:
          "The traffic is the cause and going by metro is the result, so you need 'that's why / so': **por eso**. *Porque* would turn the logic upside down ('there is traffic **because** I go by metro'), and *aunque* (although) doesn't make sense here.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Which part is the cause and which part is the result?", "You need a connective meaning 'that's why' — it points FORWARD to the result."],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q07",
        question: "Which sentence uses *muy* and *mucho* correctly?",
        options: [
          "Hace muy calor y la ciudad es mucho bonita.",
          "Hace mucho calor y la ciudad es mucha bonita.",
          "Hace muy calor y la ciudad es muy bonita.",
          "Hace mucho calor y la ciudad es muy bonita.",
        ],
        answerIndex: 3,
        explanation:
          "*Calor* is a **noun** (heat), so it takes **mucho**: *hace mucho calor*. *Bonita* is an **adjective**, so it takes **muy**: *muy bonita*. *Hace muy calor* is the classic slip — *muy* never goes in front of a noun.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Is *calor* a noun or an adjective? Is *bonita*?", "*muy* + adjective; *mucho/a* + noun."],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q08",
        question:
          "Read the text.\n\n> Me llamo Wei Ling y vivo en Singapur. Normalmente voy al colegio en metro. El sábado pasado fui al centro comercial con mi prima y compramos ropa. El domingo que viene vamos a comer en un *hawker centre* de Chinatown.\n\nWhat did Wei Ling do **last Saturday**?",
        options: [
          "She went to school by metro.",
          "She went to the shopping centre with her cousin and they bought clothes.",
          "She ate at a hawker centre in Chinatown.",
          "She went to Chinatown with her cousin.",
        ],
        answerIndex: 1,
        explanation:
          "*El sábado pasado* (last Saturday) is followed by the preterite *fui… compramos*: she went to the shopping centre and they bought clothes. The metro is what she does *normalmente*, and the hawker centre is *el domingo que viene* (next Sunday) — future.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: ["Find the time phrase that means 'last Saturday'.", "Read only the sentence that follows it — the verbs *fui* and *compramos* are in the past."],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q09",
        question: "Which sentence follows the full extended-sentence formula: time phrase + verb + detail + opinion + reason?",
        options: [
          "Los domingos voy al parque con mi hermano.",
          "Los domingos voy al parque con mi hermano y me encanta porque es muy tranquilo.",
          "Voy al parque porque es tranquilo.",
          "El parque es muy tranquilo y bonito.",
        ],
        answerIndex: 1,
        explanation:
          "Only one sentence ticks every box: *Los domingos* (time phrase) + *voy* (verb) + *al parque con mi hermano* (detail) + *y me encanta* (opinion) + *porque es muy tranquilo* (reason). *Los domingos voy al parque con mi hermano* stops before the opinion and reason; *Voy al parque porque es tranquilo* has no time phrase, detail or opinion.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: ["Tick off each part of the formula for each sentence.", "Which sentences have a time phrase? Of those, which also gives an opinion AND a reason?"],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q10",
        question:
          "Read the text.\n\n> Soy Lucía. El verano pasado fui a Sevilla con mi familia. Visité la catedral y comí gazpacho en un restaurante pequeño. ¡Fue genial! Normalmente paso las vacaciones en la playa, pero este año fue diferente. El año que viene voy a ir a Granada porque quiero ver la Alhambra.\n\nWhat is Lucía going to do next year?",
        options: ["Spend the holidays at the beach.", "Visit Seville cathedral again.", "Eat gazpacho in Seville.", "Go to Granada to see the Alhambra."],
        answerIndex: 3,
        explanation:
          "*El año que viene* (next year) + *voy a ir* (I'm going to go) → she is going to Granada *porque quiero ver la Alhambra*. The cathedral and the gazpacho were last summer (*fui, visité, comí*); the beach is what she *normally* does.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: ["Which time phrase means 'next year'?", "Look for *voy a* + infinitive — that's the future."],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q11",
        question: "*Mi ciudad está situada en la costa.* Where is the town?",
        options: ["On the coast.", "In the mountains.", "In the north.", "In the centre of the country."],
        answerIndex: 0,
        explanation:
          "*La costa* is a cognate: **the coast**. 'In the mountains' would be *en las montañas*; 'in the north' *en el norte*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["*Costa* looks like an English word — say it aloud."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q12",
        question: "Which sentence correctly says 'There is nothing for young people'?",
        options: ["Hay nada para los jóvenes.", "No hay algo para los jóvenes.", "No hay nada para los jóvenes.", "No hay nada por los jóvenes."],
        answerIndex: 2,
        explanation:
          "Spanish uses a **double negative**: *no* before the verb + *nada* after it → *No hay nada*. *Hay nada* is missing the *no*; *algo* means 'something'; and 'for (the benefit of)' people is *para*, not *por*.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["In Spanish, does *nada* work on its own after the verb, or does it need a partner before the verb?", "Double negative: *no* + verb + *nada*. Then: 'for' people → *para* or *por*?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q13",
        question:
          "Read the text.\n\n> Me llamo Diego y vivo en un pueblo pequeño en las montañas, cerca de Granada. Es muy tranquilo y el aire es limpio. Hay una plaza bonita, una iglesia antigua y dos cafeterías, pero no hay cine ni centro comercial. Para ir al cine, tengo que coger el autobús a Granada, y solo hay dos autobuses al día. ¡Qué rollo! Aunque me encanta la naturaleza, a veces me aburro un poco los fines de semana.\n\nWhat can you infer about how Diego feels about his village?",
        options: [
          "He hates his village and can't wait to move to Granada.",
          "He thinks his village is noisy and polluted.",
          "He goes to the cinema in his village most weekends.",
          "He loves the peace and nature, but finds there isn't much for him to do.",
        ],
        answerIndex: 3,
        explanation:
          "Diego is **mixed**: *me encanta la naturaleza* and *es muy tranquilo* are positives, but *¡Qué rollo!* (what a pain) and *me aburro un poco* show he gets bored. 'He hates his village' goes too far — he never says that — and there is **no** cinema in the village (*no hay cine*).",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "List what he says that is positive and what is negative.",
          "*Aunque* (although) often sits right on the line between a positive and a negative. What is on each side of it here?",
          "An inference must be supported by the text — reject any option that says more than he does (hate, move) or contradicts it (cinema).",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q14",
        question: "Which sentence uses *aunque* correctly?",
        options: [
          "Aunque mi ciudad es pequeña, hay muchas cosas que hacer.",
          "Aunque mi ciudad es pequeña, pero hay muchas cosas que hacer.",
          "Aunque mi ciudad es pequeña, por eso hay muchas cosas que hacer.",
          "Mi ciudad es pequeña aunque, hay muchas cosas que hacer.",
        ],
        answerIndex: 0,
        explanation:
          "*Aunque* (although) already does the contrasting, so the second half needs **no extra connective**. *Aunque…, pero…* copies English 'although…, but…' — in Spanish that doubles the contrast and is wrong. *Por eso* makes no sense (being small isn't the reason there's lots to do), and *aunque* must start its clause, not end it.",
        difficulty: "challenge",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "How many contrast words does a sentence need?",
          "In English we sometimes say 'although… but…'. Does Spanish copy that?",
          "*Aunque* sits at the start of the clause it introduces, and the main clause follows with no connective.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q15",
        question: "Which is the correct Spanish for: 'Yesterday I went to the museum, today I'm at home and tomorrow I'm going to go to the park'?",
        options: [
          "Ayer voy al museo, hoy estoy en casa y mañana fui al parque.",
          "Ayer fue al museo, hoy estoy en casa y mañana voy a ir al parque.",
          "Ayer fui al museo, hoy estoy en casa y mañana voy a ir al parque.",
          "Ayer fui al museo, hoy estoy en casa y mañana voy ir al parque.",
        ],
        answerIndex: 2,
        explanation:
          "Past *fui* (I went) + present *estoy* + future *voy a ir* — each verb matches its time phrase. *Fue* means 'he/she went' (wrong person); *voy ir* is missing the *a* of *ir a* + infinitive; and *Ayer voy… mañana fui* puts the present and the past with the wrong time phrases.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Match each time phrase (*ayer, hoy, mañana*) to a tense.",
          "Check the person: 'I went' is *fui* — what is *fue*?",
          "The near future is always *ir* + **a** + infinitive.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q16",
        question: "Which sentence correctly says 'Madrid has about three million inhabitants'?",
        options: [
          "Madrid tiene unos tres millones habitantes.",
          "Madrid tiene unos tres millones de habitantes.",
          "Madrid es unos tres millones de habitantes.",
          "Madrid tiene unos tres millón de habitantes.",
        ],
        answerIndex: 1,
        explanation:
          "Population uses **tener** (*tiene*), 'about' is *unos*, and *millón / millones* always need **de** before a noun: *tres millones **de** habitantes*. Forgetting *de* (*tres millones habitantes*) is a very common exam mistake, *es* cannot mean 'has', and *tres* requires the plural *millones*.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Which verb expresses how many inhabitants a city has: *ser* or *tener*?",
          "After *un millón* or *dos/tres millones*, Spanish always needs a tiny linking preposition before *habitantes*.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q17",
        question:
          "A student wrote:\n\n    Mi barrio es bonito. Mi barrio tiene una plaza bonita.\n\nWhich revision best avoids repetition while keeping the same meaning and accurate Spanish?",
        options: [
          "Mi barrio es bonito y mi barrio tiene una plaza bonito.",
          "Mi barrio es bonito. Tiene una plaza bonito.",
          "Mi barrio es precioso y es una plaza preciosa.",
          "Mi barrio es muy bonito y tiene una plaza preciosa.",
        ],
        answerIndex: 3,
        explanation:
          "Dropping the repeated *mi barrio* and upgrading the second *bonita* to **preciosa** (feminine to match *una plaza*) removes both repetitions accurately. Writing *una plaza bonito* breaks gender agreement, *es una plaza* changes 'has' to 'is', and repeating *mi barrio* leaves the sentence clunky.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "How can you avoid repeating *mi barrio* and *bonito/bonita*?",
          "Check both the verb (*tiene* = has) and the gender of *la plaza*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q18",
        question: "Which sentence correctly says 'Yesterday there was a music festival in the square'?",
        options: [
          "Ayer hubo un festival de música en la plaza.",
          "Ayer hay un festival de música en la plaza.",
          "Ayer va a haber un festival de música en la plaza.",
          "Ayer tuve un festival de música en la plaza.",
        ],
        answerIndex: 0,
        explanation:
          "**Hubo** is the preterite of *hay* ('there was') and is used for a finished one-off event like a festival or concert. A common trap is leaving *hay* in the present tense after *ayer*; *va a haber* is future ('there is going to be'), and *tuve* means 'I had'.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "*Ayer* signals the past (preterite).",
          "What is the past-tense partner of *hay* ('there is') for a one-off event?",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q19",
        question:
          "Look at this repetitive paragraph:\n\n    Mi ciudad está en el sur. Mi ciudad es histórica. Mi ciudad tiene muchas plazas. Mi ciudad es muy animada.\n\nWhich rewrite best fixes the repetitive sentence starts without losing or changing any facts?",
        options: [
          "Mi ciudad está en el sur y es histórica y tiene muchas plazas y es muy animada.",
          "Me gusta mi ciudad. Me gusta el sur. Me gustan las plazas. Me gusta porque es animada.",
          "Vivo en una ciudad histórica situada en el sur. Además, es muy animada y tiene muchas plazas.",
          "Mi pueblo está en el sur y es histórico. Además, tiene muchas plazas y es muy animado.",
        ],
        answerIndex: 2,
        explanation:
          "Starting with *Vivo en…* and linking the next sentence with *Además* varies the openers, drops the repeated subject, and keeps every fact accurate. Chaining *y… y… y…* is an exam mistake, starting every sentence with *Me gusta…* simply trades one repetition for another, and switching *ciudad* to *pueblo* changes 'city' to 'village'.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Check for two traps: chaining three *y*s in a row, or repeating a different starter like *Me gusta…*.",
          "Also check that the rewrite still describes a **city** (*ciudad*), not a village (*pueblo*).",
          "Look for varied sentence starts plus an adding connective like *Además*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m1-q20",
        question: "Both structures below describe the best feature of a coastal town. Which pair is completely correct in Spanish?",
        options: [
          "Lo mejor es que la playa. / Lo mejor es hay una playa.",
          "Lo mejor es que hay una playa. / Lo mejor es la playa.",
          "El mejor es que hay una playa. / El mejor es la playa.",
          "Lo mejor es que hay una playa. / Lo mejor es que la playa.",
        ],
        answerIndex: 1,
        explanation:
          "**Lo mejor es que** introduces a full clause with a verb (*hay una playa*), while **Lo mejor es** goes directly before a noun (*la playa*). A classic error is keeping *que* before a lone noun (*es que la playa*) or omitting *que* before a verb (*es hay una playa*); *El mejor* wrongly replaces neuter *lo*.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "'The best thing' (abstract idea) needs the neuter article *lo*, not *el*.",
          "When do you need *que* after *es*: before a full sentence with a verb, or before a noun on its own?",
          "Test both halves of each pair — one faulty sentence rules out the whole pair.",
        ],
        strategy: "Look for the pattern",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2
  // =========================================================================
  {
    id: "mi-ciudad-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q01",
        question: "What does *histórica* mean in this sentence?\n\n    Sevilla es una ciudad histórica.",
        options: ["hysterical", "historic", "touristy", "enormous"],
        answerIndex: 1,
        explanation:
          "*Histórica* = **historic** (full of history). It is a cognate — but beware the false friend 'hysterical', which is *histérica*. 'Touristy' is *turística*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["Say it aloud: *his-TÓ-ri-ca*. Which English word is hiding in it?"],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q02",
        question: "What does *además* mean?",
        options: ["although", "so / therefore", "because", "what's more / furthermore"],
        answerIndex: 3,
        explanation:
          "**Además** adds another point in the same direction: 'what's more', 'furthermore', 'besides'. 'Although' is *aunque*, 'so' is *así que / por eso*, 'because' is *porque*.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["*Además* contains *más* (more). What does a 'more' connective do?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q03",
        question: "Choose the correct word to complete the sentence.\n\n    Barcelona es una ciudad muy ___.",
        options: ["turística", "turístico", "turísticas", "turísticos"],
        answerIndex: 0,
        explanation:
          "The adjective describes *una ciudad* — feminine singular — so it takes *-a*: **turística**. *Turístico* would describe *un pueblo*.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["Look at *una ciudad*: masculine or feminine? One or more than one?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q04",
        question: "Which is the correct Spanish for: 'The good thing is that there are lots of parks'?",
        options: [
          "Lo bueno es que hay muchas parques.",
          "El bueno es que hay muchos parques.",
          "Lo bueno es que hay muchos parques.",
          "Lo bueno es que son muchos parques.",
        ],
        answerIndex: 2,
        explanation:
          "'The good thing' = **lo bueno**; 'there are' = **hay**; *el parque* is masculine, so **muchos parques**. *Muchas parques* has the wrong gender; *el bueno* would mean 'the good one'; *son* means 'they are', not 'there are'.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["'The good thing' (no noun) uses which little word: *el* or *lo*?", "'There are' = *hay*. Then: is it *el parque* or *la parque*?"],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q05",
        question:
          "Read the text.\n\n> Hola, soy Carmen. Vivo en Málaga, una ciudad grande y turística situada en el sur de España, en la costa. Tiene más de medio millón de habitantes. En verano hay muchos turistas en las playas y el centro está muy animado. Mi barrio es bastante moderno y limpio, pero el casco antiguo es mi parte favorita porque es precioso.\n\nWhich statement is TRUE according to Carmen?",
        options: [
          "Málaga is a small, quiet town in the north.",
          "Her neighbourhood is fairly modern and clean.",
          "Her neighbourhood is her favourite part of the city.",
          "There are not many tourists in summer.",
        ],
        answerIndex: 1,
        explanation:
          "*Mi barrio es bastante moderno y limpio* = my neighbourhood is **fairly** modern and clean (*bastante* = quite/fairly). Her favourite part is *el casco antiguo* (the old town), not her neighbourhood — a tempting misreading. Málaga is big, in the **south**, and full of tourists in summer.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: ["Find *mi barrio* in the text. What two adjectives describe it?", "Careful: what is *mi parte favorita*? Is it the same as *mi barrio*?"],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q06",
        question: "Complete the sentence to mean 'too many cars'.\n\n    No me gusta mi ciudad porque hay ___ coches.",
        options: ["demasiado", "muy", "bastante", "demasiados"],
        answerIndex: 3,
        explanation:
          "Before a **noun**, *demasiado* agrees like *mucho*: *los coches* is masculine plural → **demasiados coches**. *Demasiado coches* forgets the agreement, and *muy* can't go in front of a noun at all.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Is *coches* a noun or an adjective? Singular or plural?", "Before a noun, *demasiado* behaves like *mucho* — it agrees: *-o, -a, -os, -as*."],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q07",
        question: "A learner wrote *Mi ciudad es bonita.* Which is the best upgrade?",
        options: [
          "Mi ciudad es bonita y bonita.",
          "Mi ciudad es muy bonita.",
          "En mi opinión, mi ciudad es bastante bonita porque hay muchos edificios históricos; sin embargo, hay demasiado tráfico.",
          "Mi ciudad es bonita. Mi ciudad es grande. Mi ciudad es limpia.",
        ],
        answerIndex: 2,
        explanation:
          "The best upgrade adds an opinion phrase (*en mi opinión*), an intensifier (*bastante*), a reason (*porque hay muchos edificios históricos*) and a contrast (*sin embargo, hay demasiado tráfico*). *Muy bonita* is a small step; repeating *mi ciudad es* three times is exactly what upgrading tries to avoid.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: ["Which version adds the most of: intensifier, reason, contrast?", "Repetition is not development — look for connectives."],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q08",
        question: "Which time phrase tells you a sentence is about the **future**?",
        options: ["el sábado que viene", "el sábado pasado", "los sábados", "ayer por la tarde"],
        answerIndex: 0,
        explanation:
          "*El sábado que viene* = next Saturday (literally 'the Saturday that is coming') → future. *El sábado pasado* is past, *los sábados* (on Saturdays) is a habit → present, and *ayer por la tarde* is yesterday afternoon → past.",
        difficulty: "warmup",
        guideRef: "three-time-frames",
        hints: ["*Que viene* comes from *venir* (to come). Is something that is coming in the past or the future?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q09",
        question:
          "Read the text.\n\n> Me llamo Arjun y vivo en un piso en Tampines, en Singapur. Lo mejor de mi barrio es que hay un centro comercial enorme y un *hawker centre* donde la comida es barata y deliciosa. También hay un parque muy verde. Lo peor es que hace demasiado calor y, en la época de los monzones, llueve muchísimo. Además, el metro siempre está lleno por la mañana.\n\nWhich of these does Arjun **NOT** mention as a negative?",
        options: ["The heat.", "The heavy rain in the monsoon season.", "The crowded metro in the morning.", "Expensive food."],
        answerIndex: 3,
        explanation:
          "The food is a **positive**: *la comida es barata y deliciosa* (cheap and delicious). The negatives come after *lo peor es que…* and *además*: the heat, the monsoon rain and the full metro.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["Find *lo peor es que…* — list everything after it, including what follows *además*.", "What does *barata* mean? Is it the opposite of 'expensive' or the same?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q10",
        question: "Which connective completes the sentence?\n\n    Me encanta mi pueblo ___ es muy bonito.",
        options: ["así que", "ya que", "sin embargo", "aunque"],
        answerIndex: 1,
        explanation:
          "The second half gives the **reason** for loving the village, so you need 'because / since': **ya que**. *Así que* (so) introduces a result, *sin embargo* (however) and *aunque* (although) introduce a contrast — but 'pretty' isn't a contrast to 'I love it'.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Is the second half a reason, a result or a contrast?", "Which option is a fancier way of saying *porque*?"],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q11",
        question: "Which sentence has correct agreement?",
        options: ["Las playas son muy limpio.", "Mi pueblo es muy tranquila.", "Mi ciudad es pequeña pero muy animada.", "Los parques son bonitas."],
        answerIndex: 2,
        explanation:
          "*La ciudad* is feminine singular, and both adjectives match: **pequeña**, **animada**. The others clash: *las playas* needs *limpias*, *el pueblo* needs *tranquilo*, *los parques* needs *bonitos*.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: ["For each sentence, find the noun and decide its gender and number.", "Does every adjective in the sentence match its noun's ending?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q12",
        question: "A learner writes:\n\n    Voy al centro. Voy al cine. Voy al parque. Me gusta.\n\nWhich change would improve it the MOST?",
        options: [
          "Join the ideas with connectives, add time phrases and give a reason for the opinion.",
          "Put *muy* in front of every noun.",
          "Change every verb to the future tense.",
          "Change *voy* to *va* so it isn't repeated.",
        ],
        answerIndex: 0,
        explanation:
          "The writing is short, repetitive and gives no reason. Connectives, time phrases and a justified opinion fix all three: *Los sábados voy al centro y luego al cine; además, a veces voy al parque porque es tranquilo.* *Muy* can't go before a noun, and *va* means 'he/she goes' — that changes the meaning, not the quality.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "What are the three biggest weaknesses: length, repetition, no reason… ?",
          "Would *muy* in front of *centro* even be correct Spanish?",
          "Which option attacks the most weaknesses at once without breaking the grammar?",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q13",
        question:
          "Read the text.\n\n> El fin de semana pasado mi amiga Zara visitó Toledo con su clase. Primero vieron la catedral y luego comieron en una plaza. Zara dice que fue un día increíble, aunque hizo muchísimo calor. Normalmente pasa los fines de semana en casa, pero el mes que viene va a volver a Toledo con sus padres.\n\nWhat can you work out from the text?",
        options: [
          "Zara usually travels somewhere every weekend.",
          "Zara enjoyed Toledo so much that she is going back.",
          "Zara went to Toledo with her parents last weekend.",
          "Zara didn't like the trip because of the heat.",
        ],
        answerIndex: 1,
        explanation:
          "She says *fue un día increíble* (past) and *el mes que viene va a volver* (future: she's going to go back) — so she enjoyed it enough to return. She went with her **class** last time; she *normally* stays at home at weekends; and *aunque hizo muchísimo calor* means the heat did **not** spoil it.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Sort the verbs into past, present and future.",
          "Who did she go with last weekend — and who will she go with next month?",
          "What does *aunque* tell you about how much the heat mattered?",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q14",
        question: "*Mañana voy a visitar el museo.* Which sentence says the same thing in the **past**, starting with *Ayer*?",
        options: ["Ayer voy a visitar el museo.", "Ayer visito el museo.", "Ayer visitó el museo.", "Ayer visité el museo."],
        answerIndex: 3,
        explanation:
          "*Ayer* needs the preterite. 'I visited' = *visit-* + **-é** → **visité**. *Visitó* (no written accent on the *e*, accent on the *o*) means 'he/she visited'; the other two keep a present or future verb with a past time phrase.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: ["Which tense goes with *ayer*?", "The *yo* preterite ending for *-ar* verbs is *-é*. Where is the accent?"],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q15",
        question: "Which is the correct Spanish for: 'The best thing about my town is that it is very lively, but the worst thing is that it is too noisy'?",
        options: [
          "Lo mejor de mi ciudad es que es muy animada, pero lo peor es que es demasiado ruidosa.",
          "Lo mejor de mi ciudad es que es muy animado, pero lo peor es que es demasiada ruidosa.",
          "El mejor de mi ciudad es que es muy animada, pero el peor es que es demasiado ruidosa.",
          "Lo mejor de mi ciudad es que es muy animada, pero lo peor es que es demasiado ruido.",
        ],
        answerIndex: 0,
        explanation:
          "*Animada* and *ruidosa* agree with *la ciudad*. Before an **adjective**, *demasiado* means 'too' and **never changes** — *demasiado ruidosa*, not *demasiada ruidosa*. 'The best/worst thing' is *lo mejor / lo peor*, and *es demasiado ruido* swaps the adjective 'noisy' for the noun 'noise'.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Check each adjective agrees with *ciudad*.",
          "Is *demasiado* in front of a noun or an adjective here? Does it change in that position?",
          "'The best thing' with no noun → *lo* + adjective.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q16",
        question: "Which sentence uses *la gente* with the correct verb and adjective?",
        options: [
          "La gente son muy simpáticas en mi pueblo.",
          "La gente son muy simpático en mi pueblo.",
          "La gente es muy simpática en mi pueblo.",
          "Las gentes es muy simpática en mi pueblo.",
        ],
        answerIndex: 2,
        explanation:
          "In Spanish, **la gente** ('people') is **feminine singular**, so it takes a singular verb and a feminine singular adjective: *La gente **es** muy **simpática***. Because English says 'people are', learners often slip into plural *la gente son…* — a classic English-transfer trap.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Look at the article *la* — is *la gente* singular or plural in Spanish?",
          "Make both the verb (*es / son*) and the adjective (*simpática / simpáticas*) match a feminine singular noun.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q17",
        question: "Which mini-dialogue spells 'why?' and 'because' accurately?",
        options: [
          "—¿Porque vives en este barrio? —Vivo aquí por qué es tranquilo.",
          "—¿Por qué vives en este barrio? —Vivo aquí porque es tranquilo.",
          "—¿Por qué vives en este barrio? —Vivo aquí por qué es tranquilo.",
          "—¿Porque vives en este barrio? —Vivo aquí porque es tranquilo.",
        ],
        answerIndex: 1,
        explanation:
          "The question 'why?' is **two words with an accent** (**¿Por qué?**), whereas 'because' is **one word with no accent** (**porque**). Confusing the two — especially writing *por qué* in an answer or *¿porque?* in a question — is one of the most frequent exam mistakes.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Which one is two words with an accent: 'why?' or 'because'?",
          "Check BOTH halves of the dialogue before deciding.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q18",
        question:
          "Read this extended sentence:\n\n    Normalmente voy al polideportivo con mis primos y me encanta porque es muy moderno; sin embargo, los domingos está cerrado.\n\nWhich chunk provides the **connective and contrast** block?",
        options: [
          "Normalmente",
          "con mis primos",
          "porque es muy moderno",
          "; sin embargo, los domingos está cerrado",
        ],
        answerIndex: 3,
        explanation:
          "In the 6-block formula, the final block adds a **connective + contrast**: *; sin embargo, los domingos está cerrado* ('however, on Sundays it is closed'). *Normalmente* is the time phrase, *con mis primos* is a detail, and *porque es muy moderno* is the reason — learners sometimes mix up reason (*porque*) and contrast (*sin embargo*).",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "A contrast introduces a 'but / however' idea that pushes against the positive opinion.",
          "Look for the contrast connective (*sin embargo*) and the clause it introduces.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q19",
        question: "Which set of *yo* preterite verbs has EVERY written accent placed accurately?",
        options: [
          "compré, comí, fui, hice",
          "compre, comí, fuí, hice",
          "compré, comi, fui, hicé",
          "compré, comí, ví, hice",
        ],
        answerIndex: 0,
        explanation:
          "Regular *yo* preterites always carry an accent (**compré** for *-ar*, **comí** for *-er/-ir*), whereas the irregular preterites **fui**, **vi** and **hice** NEVER carry a written accent. Writing *fuí* or *ví* by copying *comí*, or dropping the accent on *compre / comi*, are classic exam slips.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Regular *-ar* (*comprar*) and *-er* (*comer*) *yo* preterites need an accent on the last vowel.",
          "Irregulars *fui, vi* and *hice* have NO written accent at all.",
          "Inspect every single verb in each list — one misplaced or missing accent rules the set out.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m2-q20",
        question:
          "A student wrote:\n\n    Mi ciudad es grande y limpia y animada y moderna.\n\nWhich rewrite removes the chained *y*s most naturally and accurately?",
        options: [
          "Mi ciudad es grande, limpia y animada y moderna.",
          "Mi ciudad es grande, limpia y moderna; pero es muy animada.",
          "Mi ciudad es grande, limpia y moderna; además, es muy animada.",
          "Mi ciudad es grande, limpio y moderno; además, es muy animado.",
        ],
        answerIndex: 2,
        explanation:
          "Using commas in a list, keeping a single *y* before the last item, and moving one adjective after **además** (*what's more*) breaks up the chained *y… y… y…* cleanly while preserving feminine agreement for *la ciudad*. Putting *pero* between two positive qualities makes no logical sense, and *limpio / moderno / animado* break gender agreement.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Never chain *y… y… y…* — use commas in a list or start a fresh clause with an adding connective.",
          "Is *animada* a contrast to *grande, limpia y moderna*, or another positive point?",
          "Check every adjective agrees with *la ciudad* (feminine).",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3
  // =========================================================================
  {
    id: "mi-ciudad-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q01",
        question: "Which adjective means 'dirty'?",
        options: ["limpia", "tranquila", "sucia", "ruidosa"],
        answerIndex: 2,
        explanation: "**Sucia** = dirty. Its opposite is *limpia* (clean). *Tranquila* = quiet, *ruidosa* = noisy.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["Learn the adjectives in opposite pairs: *limpia / ___*."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q02",
        question: "What does *por eso* mean?",
        options: ["that's why / so", "because", "however", "although"],
        answerIndex: 0,
        explanation:
          "**Por eso** = 'for that (reason)' → that's why / so. It points forward to a **result**. It is easy to confuse with *porque* (because), which points back to a **cause**.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["Translate it word by word: *por* = for, *eso* = that."],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q03",
        question: "What does *Fuimos a la playa* mean?",
        options: ["We go to the beach.", "We are going to go to the beach.", "They went to the beach.", "We went to the beach."],
        answerIndex: 3,
        explanation:
          "*Fuimos* is the *nosotros* preterite of *ir*: **we went**. 'They went' would be *fueron*; 'we go' is *vamos*; 'we are going to go' is *vamos a ir*.",
        difficulty: "warmup",
        guideRef: "three-time-frames",
        hints: ["*-imos / -amos* endings usually mean 'we'. Is *fu-* from the present or the past of *ir*?"],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q04",
        question: "Choose the correct word to complete the sentence.\n\n    Mi pueblo está ___ en las montañas.",
        options: ["situada", "situado", "situadas", "situando"],
        answerIndex: 1,
        explanation:
          "*Situado* works like an adjective, so it agrees with *el pueblo* (masculine singular): **situado**. *Situada* is for *la ciudad*; *situando* is a different verb form ('situating').",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: ["Who or what is 'situated'? What gender is it?", "*Está situado / situada* agrees with the place, just like any adjective."],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q05",
        question:
          "Read the text.\n\n> Soy Pablo y vivo en Valencia, la tercera ciudad más grande de España. Está situada en el este, en la costa del Mediterráneo. Valencia es una ciudad histórica, pero también muy moderna: tiene un casco antiguo precioso y la Ciudad de las Artes y las Ciencias, que es muy futurista. En marzo hay una fiesta famosa, las Fallas, y la ciudad está muy animada y es bastante ruidosa.\n\nWhy does Pablo say Valencia is both historic AND modern?",
        options: [
          "It has a beautiful old town and a futuristic arts and science complex.",
          "It is the third biggest city in Spain and it is on the coast.",
          "It has a famous festival in March.",
          "It is lively and quite noisy in March.",
        ],
        answerIndex: 0,
        explanation:
          "Straight after *histórica, pero también muy moderna* the colon (:) gives the evidence: *un casco antiguo precioso* (historic) and *la Ciudad de las Artes y las Ciencias, que es muy futurista* (modern). The other options are true but don't explain *why* it is both.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: ["Find the words *histórica* and *moderna* in the text.", "What comes immediately after them, after the colon?"],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q06",
        question:
          "Read the text.\n\n> Soy Aisha y vivo en Sevilla. Me encanta mi ciudad porque es muy bonita y animada. Lo malo es que en verano hace demasiado calor y no hay muchos parques con sombra (*sombra* = shade). Me gustaría que hubiera más zonas verdes y más fuentes en las plazas.\n\nWhat does Aisha wish for?",
        options: [
          "There are more green spaces and fountains in the squares.",
          "She liked the parks more in the past.",
          "She would like there to be more green spaces and fountains.",
          "She wants to move somewhere cooler.",
        ],
        answerIndex: 2,
        explanation:
          "*Me gustaría que hubiera…* is a fixed chunk meaning **'I would like there to be…'** — it states a wish, not a fact. So she would like more green spaces and fountains. 'There are more green spaces' treats the wish as a fact, and she never mentions moving.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: ["*Me gustaría* = I would like. Is she describing what exists or what she wants?", "*Que hubiera* = that there were / for there to be."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q07",
        question: "Which sentence uses *tan* correctly?",
        options: ["Mi ciudad es tan mucho bonita.", "¡Mi ciudad es tan bonita!", "Hay tan tráfico en mi ciudad.", "Mi ciudad es tanto bonita."],
        answerIndex: 1,
        explanation:
          "**Tan** (so) goes directly before an **adjective**: *tan bonita*. Before a noun you need *tanto/a*: *hay tanto tráfico*, so *tan tráfico* is wrong; *tan mucho* and *tanto bonita* mix the two up.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["*Tan* works like *muy*. What kind of word does *muy* go in front of?", "Before a noun, Spanish uses *tanto/tanta* instead."],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q08",
        question: "Put the chunks in the best order to make one extended sentence.\n\n    [porque es divertido]  [los sábados]  [voy al polideportivo]  [con mis amigos]",
        options: [
          "Voy porque es divertido al polideportivo con mis amigos los sábados.",
          "Los sábados con mis amigos porque es divertido voy al polideportivo.",
          "Al polideportivo los sábados voy porque con mis amigos es divertido.",
          "Los sábados voy al polideportivo con mis amigos porque es divertido.",
        ],
        answerIndex: 3,
        explanation:
          "The formula order is time phrase → verb → detail → reason: **Los sábados** + **voy al polideportivo** + **con mis amigos** + **porque es divertido**. The other orders split the verb from its place or put the reason in the middle, so the sentence doesn't flow.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: ["What usually comes first: the time phrase or the reason?", "Keep *voy* next to *al polideportivo*, and put the *porque* clause at the end."],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q09",
        question:
          "Read Priya's message.\n\n> ¡Hola! Ayer fue mi cumpleaños. Por la mañana fui al centro con mi madre y compré unas zapatillas nuevas. Por la tarde comí una pizza de verduras con mis amigos en un restaurante italiano. Hoy estoy un poco cansada. Mañana voy a ir a la piscina y el sábado vamos a ver una película en el cine.\n\nWhat did Priya do on the **afternoon** of her birthday?",
        options: [
          "She bought new trainers.",
          "She went to the swimming pool.",
          "She ate a vegetable pizza with friends at an Italian restaurant.",
          "She watched a film at the cinema.",
        ],
        answerIndex: 2,
        explanation:
          "Her birthday was *ayer*. *Por la tarde* (in the afternoon) she says *comí una pizza de verduras con mis amigos* — she ate a vegetable pizza with her friends. The trainers were *por la mañana*; the pool is *mañana* (tomorrow) and the film is *el sábado* — both future (*voy a ir, vamos a ver*).",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: ["Careful: *mañana* = tomorrow, but *por la mañana* = in the morning. Which phrase means 'in the afternoon'?", "Read the sentence that starts with *Por la tarde*."],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q10",
        question: "Which connective completes the sentence?\n\n    En Madrid hay mucho que hacer; ___, es muy caro.",
        options: ["además", "sin embargo", "también", "así que"],
        answerIndex: 1,
        explanation:
          "'Lots to do' is positive and 'very expensive' is negative, so you need a **contrast**: **sin embargo** (however). *Además* and *también* add a point in the **same** direction, and *así que* (so) would wrongly say that having lots to do makes it expensive.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Is the second idea positive or negative compared with the first?", "Which option is a contrast connective?"],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q11",
        question: "Which sentence has a verb in the **wrong** tense for its time phrase?",
        options: [
          "El año pasado fui a Madrid.",
          "Normalmente voy al colegio en autobús.",
          "La semana que viene voy a visitar a mis abuelos.",
          "Ayer voy al cine con mis amigos.",
        ],
        answerIndex: 3,
        explanation:
          "*Ayer* (yesterday) needs the preterite: *Ayer **fui** al cine*. *Voy* is present. The other three match: past + *fui*, habit + *voy*, future + *voy a visitar*.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: ["Label each time phrase: past, present or future.", "Now check each verb matches its label."],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q12",
        question: "Which is the correct Spanish for: 'The bad thing is that there is too much rubbish in the streets'?",
        options: [
          "Lo malo es que hay demasiada basura en las calles.",
          "Lo malo es que hay demasiado basura en las calles.",
          "Lo malo es que es demasiada basura en las calles.",
          "La mala es que hay demasiada basura en las calles.",
        ],
        answerIndex: 0,
        explanation:
          "*La basura* is feminine, and before a noun *demasiado* agrees → **demasiada basura**. 'There is' = *hay* (not *es*), and 'the bad thing' = *lo malo* (neuter *lo*, masculine-looking adjective) — never *la mala*.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Is *demasiado* in front of a noun or an adjective here?",
          "What gender is *basura*? So which ending does *demasiado* need?",
          "'The bad thing' is always *lo* + the masculine singular adjective.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q13",
        question:
          "Read the two opinions.\n\n> **Hana:** Me encanta vivir en Madrid. Hay muchísimas cosas que hacer: museos, parques, conciertos… Aunque hay bastante contaminación, el transporte público es excelente.\n\n> **Marcus:** Yo prefiero mi pueblo. En Madrid hay demasiada gente y demasiado ruido. En mi pueblo conozco a todos los vecinos y voy en bici a todas partes.\n\nWhich statement best sums up the difference between them?",
        options: [
          "Both of them prefer living in the countryside.",
          "Hana thinks Madrid has no problems at all.",
          "Hana values the city's activities and transport; Marcus values the calm and community of his village.",
          "Marcus dislikes his village because he has to cycle everywhere.",
        ],
        answerIndex: 2,
        explanation:
          "Hana loves Madrid for *muchísimas cosas que hacer* and *el transporte público es excelente*; Marcus dislikes the crowds and noise and likes knowing *todos los vecinos* (all the neighbours). Hana **does** admit a problem — *aunque hay bastante contaminación* — and Marcus presents cycling as a positive.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "For each person, note one thing they like and one thing they dislike.",
          "Does Hana mention any problem at all? Look after *aunque*.",
          "Is cycling everywhere a complaint or an advantage for Marcus?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q14",
        question: "Choose the correct word to complete the sentence.\n\n    Mi barrio es moderno ___ interesante.",
        options: ["y", "e", "u", "ni"],
        answerIndex: 1,
        explanation:
          "*Y* changes to **e** before a word starting with an *i-* sound (*i-* or *hi-*): *moderno **e** interesante*. Otherwise you would say *y i…* — two identical sounds in a row. *U* is the same trick for *o* before an *o-* word (*siete u ocho*).",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: ["Say *moderno y interesante* aloud. What happens to the two *i* sounds?", "Spanish swaps *y* for another vowel before *i-* / *hi-*."],
        strategy: "Say it aloud",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q15",
        question:
          "Which is the most accurate English translation?\n\n    Normalmente voy al parque, pero el sábado pasado fui al museo y el sábado que viene voy a ir a la playa.",
        options: [
          "Normally I go to the park, but last Saturday I go to the museum and next Saturday I went to the beach.",
          "I usually went to the park, but last Saturday I went to the museum and next Saturday I'm going to the beach.",
          "Normally I'm going to the park, but this Saturday I went to the museum and next Saturday I'm going to go to the beach.",
          "I usually go to the park, but last Saturday I went to the museum and next Saturday I'm going to go to the beach.",
        ],
        answerIndex: 3,
        explanation:
          "Three time frames, three tenses: *normalmente voy* (present habit: I usually go), *el sábado pasado fui* (past: last Saturday I went), *el sábado que viene voy a ir* (future: next Saturday I'm going to go). The other versions each put at least one verb or time phrase in the wrong frame — e.g. 'this Saturday' for *el sábado pasado*.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Split the Spanish into its three parts using the time phrases.",
          "Translate each verb in its own time frame: *voy*, *fui*, *voy a ir*.",
          "Now check every part of each English option — one slip rules it out.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q16",
        question: "Which phrase has accurate plural adjective agreement for *los barrios*?",
        options: [
          "los barrios industriales y grandes",
          "los barrios industrial y grandes",
          "los barrios industriales y grandos",
          "los barrios industrialas y grandes",
        ],
        answerIndex: 0,
        explanation:
          "Adjectives ending in a consonant (*industrial*) add **-es** in the plural (**industriales**), and adjectives ending in *-e* (*grande*) add **-s** (**grandes**); neither changes for gender. Leaving *industrial* singular forgets plural agreement, while *grandos* and *industrialas* invent endings that don't exist.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "How do Spanish adjectives form their plural after a consonant vs after a vowel?",
          "Do adjectives ending in *-e* (*grande*) or a consonant (*industrial*) ever take *-o / -a* endings?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q17",
        question:
          "According to the extended-sentence building method, what should you secure FIRST before adding opinions, reasons and contrasts?",
        options: [
          "Three *y* connectives linked in one long clause.",
          "A future-tense opinion phrase at the very start.",
          "An accurate core verb and subject that you then build blocks around.",
          "Repetition of *Mi ciudad es…* so the reader never forgets the topic.",
        ],
        answerIndex: 2,
        explanation:
          "Building around a **secure, accurate core verb** (like *voy al parque*) protects accuracy: each added block simply answers when, who with, what you think, why, and 'but?'. Chaining *y… y… y…* and repeating *Mi ciudad es…* are traps to avoid, and you don't have to open every sentence with a future opinion.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Think of how *Voy al parque.* grew step by step into a 21-word sentence.",
          "Which part stayed unchanged at the heart of the sentence from Step 1 to Step 6?",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q18",
        question: "Which sentence accurately translates 'The worst thing about living in a big city is that there is too much noise'?",
        options: [
          "Lo peor de vivo en una ciudad grande es que hay demasiado ruido.",
          "Lo peor de vivir en una ciudad grande es que hay demasiado ruido.",
          "El peor de vivir en una ciudad grande es que hay demasiado ruido.",
          "Lo peor de vivir en una ciudad grande es que hay demasiada ruido.",
        ],
        answerIndex: 1,
        explanation:
          "After *Lo peor de* ('the worst thing about…'), an action takes the **infinitive** (**vivir** = living), and *el ruido* is masculine singular (**demasiado ruido**). Using conjugated *vivo* after *de* is a common mistake; *El peor* wrongly swaps neuter *lo*, and *demasiada ruido* mismatches the gender of *el ruido*.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "After *lo peor de…*, what form of the verb means 'living' (*vivo* or *vivir*)?",
          "Check the little article for 'the worst thing' (*lo* vs *el*) and the gender of *el ruido*.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q19",
        question:
          "Read this sentence:\n\n    Los viernes voy al parque con mi perro y me gusta mucho porque es bastante verde.\n\nWhich block from the 6-block extended-sentence formula is still MISSING?",
        options: [
          "A time phrase (e.g. *Los viernes…*).",
          "A detail saying who with (e.g. *con mi perro*).",
          "A reason with an intensifier (e.g. *porque es bastante verde*).",
          "A connective and contrast (e.g. *; sin embargo, no voy cuando llueve*).",
        ],
        answerIndex: 3,
        explanation:
          "The sentence already has Block 1 (*Los viernes*), Block 2 (*voy al parque*), Block 3 (*con mi perro*), Block 4 (*y me gusta mucho*) and Block 5 (*porque es bastante verde*). Only Block 6 — a **connective and contrast** — is missing. Learners often stop at *porque* and forget that adding a *sin embargo / aunque* twist lifts the sentence to top level.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Tick off each of the six blocks: time phrase, verb, detail, opinion, reason (+ intensifier), connective + contrast.",
          "Does the sentence include a 'but / however / although' idea anywhere?",
          "Match each phrase in the sentence to blocks 1–5 to spot which block has no match.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m3-q20",
        question:
          "Read this basic draft with two verb mistakes:\n\n    Mi pueblo es en la costa. Mi pueblo es pequeño. Mi pueblo es una playa. Mi pueblo es bonito.\n\nWhich upgraded version fixes EVERY verb error AND varies the writing effectively?",
        options: [
          "Mi pueblo está situado en la costa y es bastante pequeño; además, tiene una playa preciosa.",
          "Mi pueblo es situado en la costa y está bastante pequeño; además, hay una playa precioso.",
          "Mi pueblo está situado en la costa y es bastante pequeña; además, tiene una playa preciosa.",
          "Mi pueblo está en la costa y es pequeño y tiene una playa y es bonito.",
        ],
        answerIndex: 0,
        explanation:
          "Location uses **está situado** (masculine to match *el pueblo*), description uses **es bastante pequeño**, having a beach uses **tiene una playa preciosa** (upgrading *bonito → preciosa* for feminine *playa*), and **además** avoids chaining *y… y… y…*. Writing *es situado / está pequeño* swaps *ser* and *estar*, *pequeña* clashes with *el pueblo*, and chaining three *y*s leaves the style basic.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Location needs *estar* (*está situado*), permanent description needs *ser* (*es*), and possessing a beach needs *tener* (*tiene*).",
          "Check gender agreement: *el pueblo* is masculine, while *una playa* is feminine.",
          "Avoid the version that chains three *y*s without upgrading the structure or vocabulary.",
        ],
        strategy: "Agreement check",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4
  // =========================================================================
  {
    id: "mi-ciudad-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q01",
        question: "What does *el casco antiguo* mean?",
        options: ["the modern neighbourhood", "the industrial area", "the old town", "the green space"],
        answerIndex: 2,
        explanation:
          "**El casco antiguo** means **the old town / historic centre** of a Spanish city. Do not confuse it with *el barrio moderno* (modern neighbourhood) or *la zona verde* (green space); *antiguo* ('old/ancient') is your clue.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["*Antiguo* looks like the English word 'antique' — which part of a city is that?"],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q02",
        question: "What does *Lo más interesante es que…* mean?",
        options: [
          "The most interesting thing is that…",
          "The best thing is that…",
          "The worst thing is that…",
          "The most boring thing is that…",
        ],
        answerIndex: 0,
        explanation:
          "*Lo* + *más* + adjective turns it into 'the most ___ thing', so **Lo más interesante es que…** = **The most interesting thing is that…**. 'The best thing' is *lo mejor*, 'the worst thing' is *lo peor*, and *aburrido* (not *interesante*) means 'boring'.",
        difficulty: "warmup",
        guideRef: "pros-and-cons",
        hints: ["Break it into pieces: *lo* = the … thing, *más* = most, *interesante* = ?"],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q03",
        question: "Which intensifier means 'a bit' and usually pairs with negative adjectives such as *sucio* or *aburrido*?",
        options: ["bastante", "demasiado", "realmente", "un poco"],
        answerIndex: 3,
        explanation:
          "**Un poco** means **a bit** and softens negative adjectives (*un poco sucio*, *un poco aburrido*). *Bastante* means 'quite', *demasiado* means 'too', and *realmente* means 'really' — all stronger than 'a bit'.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["Which two-word phrase literally means 'a little'?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q04",
        question: "Which time phrase signposts a **present-tense** routine?",
        options: ["el verano pasado", "todos los días", "el año que viene", "ayer"],
        answerIndex: 1,
        explanation:
          "**Todos los días** ('every day') signals a regular habit in the **present tense**. *El verano pasado* (last summer) and *ayer* (yesterday) signpost the past, while *el año que viene* (next year) signposts the future.",
        difficulty: "warmup",
        guideRef: "three-time-frames",
        hints: ["Which phrase describes something that happens repeatedly rather than once in the past or future?"],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q05",
        question: "Which sentence correctly states where a town or city is located?",
        options: [
          "Córdoba está en el sur de España.",
          "Córdoba es en el sur de España.",
          "Mi ciudad es situada en el sur de España.",
          "Mi pueblo es en la costa.",
        ],
        answerIndex: 0,
        explanation:
          "The location of a place or thing uses **estar** (**está**), not *ser* (*es*) — even though a city never moves! Writing *Córdoba es en el sur* or *Mi pueblo es en la costa* is the classic *ser/estar* trap caused by translating English 'is' too quickly.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Remember where *estar* comes from: Latin *stare*, 'to stand'.",
          "Which verb — *es* or *está* — is used for the location of a place?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q06",
        question:
          "Read the text.\n\n> Me llamo Mateo y vivo en Granada, una ciudad histórica situada cerca de las montañas de Sierra Nevada. Lo mejor de mi ciudad es que hay plazas preciosas y el casco antiguo es impresionante. Sin embargo, lo malo es que hay demasiados turistas en verano y pocas zonas verdes en el centro. Me gustaría que hubiera más parques.\n\nAccording to Mateo, what are the TWO problems in Granada?",
        options: [
          "It is far from the mountains and the squares are ugly.",
          "There is too much rubbish and nothing for young people.",
          "There are too many tourists in summer and few green spaces in the centre.",
          "It is an industrial city and it rains all winter.",
        ],
        answerIndex: 2,
        explanation:
          "After *Sin embargo, lo malo es que…*, Mateo names **demasiados turistas en verano** (too many tourists in summer) and **pocas zonas verdes en el centro** (few green spaces in the centre), backed up by his wish for more parks. Granada is *cerca de* (near) the mountains, not far, and rubbish or rain are never mentioned.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Find the signpost *lo malo es que…* in Mateo's text.",
          "Check what *pocas zonas verdes* means — it also connects to his final sentence about parks.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q07",
        question: "Which sentence punctuates *sin embargo* correctly?",
        options: [
          "Mi barrio es pequeño sin embargo es animado.",
          "Mi barrio es pequeño; sin embargo, es animado.",
          "Sin embargo mi barrio es pequeño, y es animado.",
          "Mi barrio es pequeño, porque sin embargo es animado.",
        ],
        answerIndex: 1,
        explanation:
          "**Sin embargo** ('however') is wrapped in punctuation: a semicolon (or full stop) before it and a comma after it — *Mi barrio es pequeño**; sin embargo,** es animado.* Running it straight between two clauses with no punctuation or pairing it with *porque* breaks the sentence structure.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "How is *sin embargo* usually separated from the two ideas it contrasts?",
          "Look for a semicolon (or full stop) before *sin embargo* and a comma immediately after it.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q08",
        question:
          "Look at these three stages of upgrading a sentence:\n\n    Step 1: Voy a la playa.\n    Step 2: Los domingos voy a la playa.\n    Step 3: Los domingos voy a la playa con mi familia.\n\nWhich block was added in **Step 3**?",
        options: ["A time phrase", "An opinion", "A contrast", "A detail saying who with"],
        answerIndex: 3,
        explanation:
          "Step 3 adds **con mi familia** ('with my family'), which is the **detail** block answering 'with whom?'. *Los domingos* was the time phrase added in Step 2 — don't confuse Step 2 and Step 3 — and there is no opinion or contrast yet.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Compare Step 2 and Step 3 word by word: which new chunk appeared in Step 3?",
          "Which question does *con mi familia* answer: when, who with, what do you think, or why?",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q09",
        question: "Which is the correct Spanish for: 'Last Saturday I went to the centre and I saw an impressive museum'?",
        options: [
          "El sábado pasado voy al centro y veo un museo impresionante.",
          "El sábado pasado fui a el centro y ví un museo impresionante.",
          "El sábado pasado fui al centro y vi un museo impresionante.",
          "El sábado pasado fue al centro y vi un museo impresionante.",
        ],
        answerIndex: 2,
        explanation:
          "*El sábado pasado* requires the preterite: **fui** ('I went') and **vi** ('I saw', no written accent), plus the contraction **al** (*a + el*). Common exam traps in the other versions: writing *a el* instead of *al*, adding a wrong accent to *ví*, using *fue* ('he/she went') instead of *fui*, or leaving the verbs in the present (*voy, veo*).",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "Check three details: *a + el* contracts to *al*, 'I went' is *fui* (not *fue*), and *vi* has NO accent.",
          "Which tense must follow *El sábado pasado*?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q10",
        question: "Which sentence correctly translates 'My village has about five thousand inhabitants'?",
        options: [
          "Mi pueblo tiene unos cinco mil habitantes.",
          "Mi pueblo tiene unos cinco miles habitantes.",
          "Mi pueblo tiene unos cinco mil de habitantes.",
          "Mi pueblo hay unos cinco mil habitantes.",
        ],
        answerIndex: 0,
        explanation:
          "Use **tiene** ('has'), **unos** ('about'), and **cinco mil habitantes**: *mil* NEVER adds *-s* after a number and NEVER takes *de* before the noun (unlike *millones de*). Confusing *mil* with *millones de* (*cinco mil de habitantes*) or pluralising *miles* are classic traps.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Which word needs *de* before *habitantes*: *mil* or *millones*?",
          "Does *mil* ever become *miles* after a number like *cinco*?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q11",
        question: "Which sentence correctly says 'I would like there to be a swimming pool in my neighbourhood'?",
        options: [
          "Me gustaría que hay una piscina en mi barrio.",
          "Me gustaría que hubiera una piscina en mi barrio.",
          "Me gusta que hubiera una piscina en mi barrio.",
          "Me gustaría hubiera una piscina en mi barrio.",
        ],
        answerIndex: 1,
        explanation:
          "**Me gustaría que hubiera…** is a fixed chunk meaning 'I would like there to be…' — copy it word for word without altering it. Changing *hubiera* to *hay* (*me gustaría que hay*) is a frequent exam mistake, dropping *que* breaks the link, and *me gusta* means 'I like' rather than 'I would like'.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Recall the exact four-word fixed chunk from the guide for saying what you'd change.",
          "Does it use *hay* or *hubiera*? And do you need *que*?",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q12",
        question: "Choose the correct connective to complete the sentence.\n\n    Salamanca es una ciudad bonita ___ histórica.",
        options: ["y", "o", "u", "e"],
        answerIndex: 3,
        explanation:
          "Because Spanish *h* is silent, *histórica* starts with an 'ee' sound (*hi-*), so *y* changes to **e**: *bonita **e** histórica*. Many students forget the silent *h* and mistakenly leave *y* (*bonita y histórica*); *o* and *u* mean 'or', not 'and'.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Say *histórica* aloud in Spanish — is the *h* pronounced?",
          "What happens to *y* before a word that starts with an 'ee' sound (*i-* or *hi-*)?",
        ],
        strategy: "Say it aloud",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q13",
        question:
          "Read the text.\n\n> Soy Nadia y vivo en Bedok, un barrio bastante verde en el este de Singapur. A menudo voy en bici al parque de East Coast con mi hermano. El fin de semana pasado fuimos a Sentosa y comimos helado cerca de la playa. ¡Fue estupendo! La semana próxima vamos a visitar el jardín botánico con nuestros abuelos.\n\nWhat is Nadia going to do **next week**?",
        options: [
          "Visit the botanic gardens with her grandparents.",
          "Cycle to East Coast Park with her brother.",
          "Go to Sentosa and eat ice cream near the beach.",
          "Move to a greener neighbourhood in the west.",
        ],
        answerIndex: 0,
        explanation:
          "*La semana próxima* ('next week') + **vamos a visitar** (future) tells us she is going to visit the botanic gardens (*el jardín botánico*) with her grandparents (*con nuestros abuelos*). Cycling to East Coast Park is her present habit (*a menudo voy*), and Sentosa was last weekend (*el fin de semana pasado fuimos… comimos*).",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "Find the future time signpost *La semana próxima*.",
          "Look for *vamos a* + infinitive to confirm which activity is still in the future.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q14",
        question:
          "A student's paragraph already opens two sentences with *Me gusta…*. Which starter best introduces a balanced viewpoint in the next sentence?",
        options: [
          "Me gusta también que…",
          "Mi ciudad es…",
          "En mi opinión, lo malo es que…",
          "Y también me gusta…",
        ],
        answerIndex: 2,
        explanation:
          "**En mi opinión, lo malo es que…** varies the sentence start AND introduces the other side of the argument for a balanced view. Starting with *Me gusta también…* or *Y también me gusta…* keeps repeating *me gusta*, and *Mi ciudad es…* is the other overused starter the guide warns against.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Avoid repeating *Me gusta…* or falling back on *Mi ciudad es…*.",
          "Which starter introduces a fresh angle AND brings balance (good vs bad)?",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q15",
        question: "Which is the correct Spanish for: 'Zaragoza is a big and lively city near the river (*el río*)'?",
        options: [
          "Zaragoza es una grande y animada ciudad cerca de el río.",
          "Zaragoza es una ciudad grande y animado cerca del río.",
          "Zaragoza es una ciudad granda y animada cerca del río.",
          "Zaragoza es una ciudad grande y animada cerca del río.",
        ],
        answerIndex: 3,
        explanation:
          "Adjectives go **after** the noun (*una ciudad grande y animada*), *grande* stays *-e* for feminine nouns (never *granda*), *animada* agrees with *ciudad*, and *de + el* contracts to **del** (*cerca del río*). Each other sentence trips on one of those traps: English word order + *de el*, masculine *animado*, or invented *granda*.",
        difficulty: "challenge",
        guideRef: "town-adjectives",
        hints: [
          "Put the noun (*una ciudad*) BEFORE the describing adjectives.",
          "Check both adjective endings: does *grande* change to *-a*, and what about *animado*?",
          "Remember *de + el* always contracts to *del*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q16",
        question:
          "Read the text.\n\n> Me llamo Tomás y vivo en Oviedo, en el norte de España. Aunque mucha gente dice que llueve demasiado aquí, para mí lo mejor es que las montañas y los parques son increíblemente verdes. La ciudad es muy limpia y tranquila, pero a veces echo de menos (*echo de menos* = I miss) el sol del sur. Aun así, no quiero vivir en Madrid porque allí hay demasiados coches y mucha contaminación.\n\nWhat can you infer about Tomás's attitude to the rain in Oviedo?",
        options: [
          "He hates the rain so much that he wants to move to Madrid.",
          "He appreciates the green landscape it creates, even though he sometimes misses the sun.",
          "He thinks it rarely rains in Oviedo compared with southern Spain.",
          "He would rather live with heavy traffic and pollution than rainy weather.",
        ],
        answerIndex: 1,
        explanation:
          "Tomás acknowledges that others say it rains too much (*Aunque mucha gente dice que llueve demasiado*), yet calls the green mountains and parks *lo mejor* and says he does **not** want to move to Madrid — even though he sometimes misses the southern sun. Claiming he hates the rain or wants to move to Madrid directly contradicts *no quiero vivir en Madrid*.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Look at what comes on both sides of *Aunque* in the second sentence.",
          "Does Tomás say he wants to leave Oviedo for Madrid, or the opposite?",
          "Balance his positive point (*increíblemente verdes*) with *a veces echo de menos el sol*.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q17",
        question: "Which sentence compares two places accurately using *tan… como*?",
        options: [
          "Mi pueblo no es tan ruidoso como Barcelona.",
          "Mi pueblo no es tanto ruidoso como Barcelona.",
          "Mi pueblo no es tan ruidosa como Barcelona.",
          "Mi pueblo no es muy ruidoso como Barcelona.",
        ],
        answerIndex: 0,
        explanation:
          "'As ___ as' is **tan** + adjective + **como**, and the adjective agrees with the subject *el pueblo* (masculine → **ruidoso**). Using *tanto* before an adjective mixes up the noun form (*tanto tráfico*) with the adjective form (*tan ruidoso*); *muy… como* doesn't exist for comparisons, and *ruidosa* mismatches *el pueblo*.",
        difficulty: "challenge",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Which word goes before an **adjective** in a comparison: *tan*, *tanto* or *muy*?",
          "Check what noun the adjective describes (*mi pueblo* vs *Barcelona*) — make the ending agree with *mi pueblo*.",
          "Read the guide pattern: *Mi pueblo no es tan grande como Madrid.*",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q18",
        question: "Only ONE of these extended sentences contains ZERO grammar mistakes. Which one is completely accurate?",
        options: [
          "Cuando hace buen tiempo voy a el parque con mis amigos porque es muy tranquilo.",
          "Los domingos voy al centro con mi hermano, aunque es demasiado ruidosa.",
          "Normalmente voy a la playa porque hay muy viento y me encanta.",
          "Los sábados voy al mercado con mi madre y me encanta porque es bastante animado; sin embargo, hay demasiada gente.",
        ],
        answerIndex: 3,
        explanation:
          "Every piece fits in *Los sábados voy al mercado…*: *a + el = al*, *animado* matches masculine *el mercado*, *; sin embargo,* is punctuated cleanly, and *demasiada gente* agrees with feminine singular *la gente*. The traps in the other three: *a el parque* must be *al parque*, *el centro* needs masculine *ruidoso*, and *viento* is a noun so *muy viento* is wrong.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Check each sentence for four favourite exam traps: *a + el*, gender agreement, *muy* + noun, and *demasiada gente*.",
          "Check *el centro* (masculine) and *el viento* (noun) carefully.",
          "Confirm that the remaining sentence gets every contraction, adjective ending and quantity word right.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q19",
        question:
          "Read these three opinion sentences across three time frames:\n\n    1. El verano pasado fui a Córdoba. ¡___ increíble!\n    2. Normalmente voy al centro los sábados. ___ muy animado.\n    3. El año que viene voy a ir a Santander. ¡___ genial!\n\nWhich set of verbs completes gaps 1, 2 and 3 in order?",
        options: ["Fui / Es / Va a ser", "Fue / Es / Va a ser", "Fue / Es / Va ser", "Fui / Está / Voy a ser"],
        answerIndex: 1,
        explanation:
          "Opinions about a place or trip use the 'it' form of *ser* across all three time frames: **Fue** ('it was'), **Es** ('it is') and **Va a ser** ('it is going to be'). A very common trap is writing *Fui* ('I was/went') instead of *Fue* ('it was'), or dropping the *a* in *va a ser* (*va ser*).",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "In sentence 1, are you saying 'I was incredible' or 'It was incredible'?",
          "Check the near-future formula in sentence 3: *ir* + **a** + infinitive.",
          "Match past ('it was'), present ('it is') and future ('it is going to be').",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m4-q20",
        question:
          "Which is the correct Spanish for: 'Last weekend I bought a book, normally I visit the library (*la biblioteca*), and tomorrow I am going to do my homework (*los deberes*)'?",
        options: [
          "El fin de semana pasado compro un libro, normalmente visité la biblioteca y mañana voy a hacer los deberes.",
          "El fin de semana pasado compré un libro, normalmente visito la biblioteca y mañana voy hacer los deberes.",
          "El fin de semana pasado compré un libro, normalmente visito la biblioteca y mañana voy a hacer los deberes.",
          "El fin de semana pasado compró un libro, normalmente visito la biblioteca y mañana hago los deberes.",
        ],
        answerIndex: 2,
        explanation:
          "Past **compré** (*-é* accent for *yo*), present **visito**, and near future **voy a hacer** (*ir + a + infinitive*) match all three time signposts accurately. Watch the traps: *compró* means 'he/she bought' (wrong person), *voy hacer* drops the essential *a*, and putting *compro / visité* reverses past and present.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Match each signpost to its verb: *el fin de semana pasado* → past; *normalmente* → present; *mañana* → future.",
          "Check the *yo* preterite ending of *comprar*: is it *-é* or *-ó*?",
          "Verify that the near future includes *a* between *voy* and *hacer*.",
        ],
        strategy: "Use the time phrase",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5
  // =========================================================================
  {
    id: "mi-ciudad-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q01",
        question: "In Spanish, *el oeste* refers to which compass point?",
        options: ["east", "west", "north", "south"],
        answerIndex: 1,
        explanation:
          "**El oeste** means **west**. Learners often mix it up with *el este* (east) because the words look almost identical — remember the extra *o-* at the start of *oeste* matches the rounded 'w' sound of 'west'. *El norte* = north and *el sur* = south.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["Compare *el este* and *el oeste* — one is east and the other is west."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q02",
        question: "What does *Hay pocas zonas verdes* mean?",
        options: [
          "There are lots of green spaces.",
          "There are no green spaces.",
          "There are too many green spaces.",
          "There are few green spaces.",
        ],
        answerIndex: 3,
        explanation:
          "**Pocas** means **few / not many** (feminine plural agreeing with *zonas verdes*), so *Hay pocas zonas verdes* = **There are few green spaces**. Don't confuse *pocas* ('few') with *muchas* ('lots of') or *demasiadas* ('too many'); 'no green spaces' would be *no hay zonas verdes*.",
        difficulty: "warmup",
        guideRef: "pros-and-cons",
        hints: ["*Un poco* means 'a little' — what does plural *pocas* mean before a noun?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q03",
        question: "What does the connective *así que* mean?",
        options: ["so / therefore", "although", "in addition", "because"],
        answerIndex: 0,
        explanation:
          "**Así que** introduces a **result**: **so / therefore** (similar to *por eso*). A common confusion is treating *así que* like *ya que* ('since / because'), which introduces a **reason** instead of a result.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["Think of the model sentence: *Hizo muchísimo calor, así que no salimos por la tarde.*"],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q04",
        question: "What does *Comí churros en la plaza* mean?",
        options: [
          "I eat churros in the square.",
          "I am going to eat churros in the square.",
          "I ate churros in the square.",
          "We ate churros in the square.",
        ],
        answerIndex: 2,
        explanation:
          "**Comí** is the regular *-er* preterite *yo* form of *comer* (*com-* + *-í*): **I ate**. Present 'I eat' is *como*, future 'I am going to eat' is *voy a comer*, and 'we ate' is *comimos* — watch the accented *-í* ending.",
        difficulty: "warmup",
        guideRef: "three-time-frames",
        hints: ["Look at the accented *-í* ending on *comí*: which tense and which person does it signal?"],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q05",
        question: "Choose the correct form of *verde* to complete the sentence.\n\n    Singapur es una ciudad muy ___.",
        options: ["verda", "verdas", "verdos", "verde"],
        answerIndex: 3,
        explanation:
          "Adjectives ending in **-e** (*verde, grande, impresionante*) do **not** change for masculine or feminine, so *una ciudad* takes **verde**. Trying to force an *-a* ending (*verda*) onto an *-e* adjective is a classic over-correction trap.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "What letter does *verde* end in?",
          "Do Spanish adjectives ending in *-e* (like *grande*) change to *-a* for feminine nouns?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q06",
        question:
          "A student wants to say 'I would like to have a cinema in my village' using a simpler structure they can build themselves (without *hubiera*). Which sentence is accurate?",
        options: [
          "Me gustaría que tengo un cine en mi pueblo.",
          "Me gustaría tener un cine en mi pueblo.",
          "Me gusta tener un cine en mi pueblo.",
          "Me gustaría que hay un cine en mi pueblo.",
        ],
        answerIndex: 1,
        explanation:
          "**Me gustaría** + infinitive (**tener**) accurately means 'I would like to have…'. Putting *que hay* or *que tengo* after *me gustaría* is ungrammatical (if you use *que*, it must be the fixed chunk *me gustaría que hubiera*), and *Me gusta tener…* means 'I like having…', which claims the cinema already exists.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "When *me gustaría* is followed directly by a verb ('I would like to have'), which form of *tener* do you use?",
          "Check the difference between *me gusta* ('I like') and *me gustaría* ('I would like').",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q07",
        question: "Choose the correct pair of forms of *demasiado* to complete the sentence.\n\n    Las calles son ___ ruidosas porque hay ___ tráfico.",
        options: [
          "demasiadas / demasiado",
          "demasiada / demasiada",
          "demasiado / demasiado",
          "demasiado / demasiados",
        ],
        answerIndex: 2,
        explanation:
          "Before the **adjective** *ruidosas*, *demasiado* ('too') is an adverb and **never changes** (**demasiado** ruidosas). Before the **noun** *tráfico* (masculine singular), it agrees as **demasiado** tráfico. Making the first word plural feminine (*demasiadas ruidosas*) is the classic trap of agreeing an intensifier with an adjective.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Look at what follows each gap: is *ruidosas* an adjective or a noun? What about *tráfico*?",
          "Before an adjective, *demasiado* stays fixed; before a noun, it matches the noun's gender and number.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q08",
        question:
          "Read this extended sentence:\n\n    A menudo voy al centro comercial con mi prima y me gusta muchísimo porque hay muchas tiendas modernas.\n\nWhich chunk is the **opinion** block?",
        options: [
          "y me gusta muchísimo",
          "A menudo",
          "con mi prima",
          "porque hay muchas tiendas modernas",
        ],
        answerIndex: 0,
        explanation:
          "**y me gusta muchísimo** ('and I like it loads') answers 'what do you think?' — the opinion block. *A menudo* ('often') is the time phrase, *con mi prima* is a detail, and *porque hay muchas tiendas modernas* is the **reason** that explains the opinion rather than the opinion itself.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Which block answers the question 'What do you think?'",
          "Be careful not to pick the *porque* clause — that gives the reason, not the opinion.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q09",
        question:
          "Read the text.\n\n> Hola, soy Elena y vivo en San Sebastián, una ciudad preciosa situada en el norte de España, en la costa. Todos los días paseo cerca de la playa de La Concha con mi perro. Ayer hizo mal tiempo y llovió mucho, así que fui al acuario con mi hermano. Mañana va a hacer sol y vamos a comer pintxos (*pintxos* = small snacks) en el casco antiguo.\n\nWhy did Elena go to the aquarium yesterday?",
        options: [
          "Because she walks there every day with her dog.",
          "Because it was sunny near La Concha beach.",
          "Because she wanted to eat pintxos in the old town.",
          "Because the weather was bad and it rained a lot.",
        ],
        answerIndex: 3,
        explanation:
          "Look before **así que** ('so') in the *Ayer* sentence: *hizo mal tiempo y llovió mucho* ('the weather was bad and it rained a lot') caused her to go to the aquarium. Walking near the beach is her daily routine (*Todos los días*), and sunny weather + pintxos belong to *Mañana* (tomorrow).",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "Find the past sentence starting with *Ayer* and locate *así que fui al acuario*.",
          "What happened just before *así que* to cause that result?",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q10",
        question:
          "Read this description:\n\n    Vivo en un pueblo muy pequeño. No hay playa ni edificios altos, pero hay muchos árboles, vacas y granjas (*granjas* = farms).\n\nWhere is this village located?",
        options: ["en la costa", "en el campo", "en el centro de una gran ciudad", "en un barrio industrial"],
        answerIndex: 1,
        explanation:
          "Trees, cows and farms with no beach or tall buildings describe **en el campo** ('in the countryside'). *No hay playa* rules out *en la costa*, and *no hay edificios altos* rules out a big city centre or an industrial district.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Check what is NOT there (*no hay playa ni edificios altos*) to rule out two locations immediately.",
          "Which Spanish location phrase means 'in the countryside'?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q11",
        question:
          "Read the text.\n\n> Me llamo Kenji y vivo en Jurong, en el oeste de Singapur. Lo bueno de mi barrio es que hay un lago enorme, muchos parques y un centro de ciencias muy interesante. Además, el transporte público es moderno y limpio. Sin embargo, lo peor es que está bastante lejos del centro, por eso tardo casi una hora en llegar en metro (*tardo* = I take).\n\nWhat is the main drawback of Jurong for Kenji?",
        options: [
          "It is quite far from the city centre, so the metro journey takes nearly an hour.",
          "The public transport is dirty and old-fashioned.",
          "There are not enough parks or green spaces.",
          "The science centre is boring and closed at weekends.",
        ],
        answerIndex: 0,
        explanation:
          "After *Sin embargo, lo peor es que…*, Kenji explains that Jurong is *bastante lejos del centro* ('quite far from the centre'), *por eso tardo casi una hora en llegar en metro*. The parks, science centre and clean modern transport are all listed under *Lo bueno* and *Además*.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Skip straight to *Sin embargo, lo peor es que…* to find the negative point.",
          "Use *por eso* ('that's why') to see the consequence of *lejos del centro*.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q12",
        question: "Choose the correct word to mean 'so many' (tourists in general, a mixed crowd) in this sentence.\n\n    En agosto no voy al casco antiguo porque hay ___ turistas.",
        options: ["tan", "tanto", "tantos", "tantas"],
        answerIndex: 2,
        explanation:
          "Before a **noun**, 'so much / so many' is *tanto/a/os/as*, which agrees in gender and number. Although *turista* ends in *-a*, a mixed group of tourists is masculine plural (*los turistas*), so you need **tantos turistas**. Using *tan* before a noun or choosing *tantas* because of the *-a* ending on *turista* are two very tempting traps.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Is *turistas* an adjective or a noun? That chooses between *tan* and *tanto/a/os/as*.",
          "Careful with the gender of *turistas*: remember *hay demasiados turistas* in the guide.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q13",
        question:
          "Why can you drop *mi pueblo* at the start of the second sentence below?\n\n    Mi pueblo es pequeño y tranquilo. Tiene una plaza preciosa.",
        options: [
          "Because *tener* never takes a subject in Spanish.",
          "Because the verb ending in *tiene* already shows who or what the subject is, so repeating *mi pueblo* is unnecessary.",
          "Because *el pueblo* is masculine and can only appear once in a paragraph.",
          "Because *tiene* means 'there is', just like *hay*.",
        ],
        answerIndex: 1,
        explanation:
          "In Spanish, verb endings carry the subject, so once you name *mi pueblo*, **tiene** ('it has') tells the reader you are still talking about it — dropping the repeated noun makes your writing flow naturally. *Tiene* means 'it has' (not 'there is', which is *hay*), and of course *tener* can take a subject whenever needed.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "What does the *-e* ending on *tiene* already tell the reader?",
          "Think about the guide's advice on avoiding repetitive *Mi pueblo… Mi pueblo…* openings.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q14",
        question: "Which sentence uses the near future (*ir a* + infinitive) to say 'Next Saturday there is going to be a market in the square'?",
        options: [
          "El sábado que viene hubo un mercado en la plaza.",
          "El sábado que viene hay un mercado en la plaza.",
          "El sábado que viene va haber un mercado en la plaza.",
          "El sábado que viene va a haber un mercado en la plaza.",
        ],
        answerIndex: 3,
        explanation:
          "The near future of *hay* is **va a haber** ('there is going to be'), matching the future signpost *El sábado que viene*. *Hubo* is past ('there was'), *hay* is present ('there is'), and *va haber* drops the mandatory **a** of *ir + a + infinitive*.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "*El sábado que viene* signposts the future.",
          "Look at the *hay* row of the three-time-frames table: *hubo → hay → ?* (don't forget the *a*!).",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q15",
        question: "Which pair of population sentences is completely accurate?",
        options: [
          "Mi pueblo tiene mil habitantes. Mi ciudad tiene dos millones de habitantes.",
          "Mi pueblo tiene un mil habitantes. Mi ciudad tiene dos millones habitantes.",
          "Mi pueblo tiene mil de habitantes. Mi ciudad tiene dos millón de habitantes.",
          "Mi pueblo tiene miles habitantes. Mi ciudad tiene dos millones de habitantes.",
        ],
        answerIndex: 0,
        explanation:
          "Remember the two big number rules together: **mil** NEVER has *un* in front, never adds *-s* for an exact count, and never takes *de* (*mil habitantes*); **millón / millones** ALWAYS need **de** before a noun (*dos millones de habitantes*). Putting *un* before *mil* or forgetting *de* after *millones* are the two classic traps.",
        difficulty: "challenge",
        guideRef: "town-adjectives",
        hints: [
          "Check *mil* first: does it take *un* in front, or *de* after it?",
          "Now check *dos millones*: is *millón* singular or plural after *dos*, and what little word goes before *habitantes*?",
          "Only one pair follows BOTH rules with zero slips.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q16",
        question:
          "Read the two opinions.\n\n> **Clara:** Vivo en un pueblo pequeño cerca de Salamanca. Lo mejor es que todo está cerca y nunca hay tráfico. Lo malo es que solo hay una tienda pequeña y no hay nada para los jóvenes.\n\n> **Hugo:** Vivo en el centro de Barcelona. Hay cines, conciertos y tiendas por todas partes, así que nunca me aburro. Sin embargo, el ruido por la noche es insoportable y las calles a veces están sucias.\n\nWhich statement accurately compares Clara and Hugo?",
        options: [
          "Both complain that their home area is too noisy at night.",
          "Clara wants more traffic, while Hugo wants fewer cinemas.",
          "Clara enjoys the calm but lacks activities, whereas Hugo enjoys the entertainment but dislikes the noise and dirt.",
          "Hugo lives in a small village and gets bored because there is nothing for young people.",
        ],
        answerIndex: 2,
        explanation:
          "Clara values having no traffic (*nunca hay tráfico*) but misses facilities (*no hay nada para los jóvenes*); Hugo never gets bored (*nunca me aburro*) thanks to cinemas, concerts and shops, yet dislikes the noise (*el ruido*) and dirty streets (*sucias*). Watch the swap trap that puts Clara's village complaints onto Hugo.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Note one positive and one negative for Clara, then one positive and one negative for Hugo.",
          "Who mentions noise and dirty streets? Who mentions having nothing for young people?",
          "Eliminate any option that swaps their situations or exaggerates what they say.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q17",
        question:
          "Look at this sentence:\n\n    No voy al centro en coche ya que hay demasiado tráfico.\n\nWhich sentence expresses the EXACT same meaning using *así que*?",
        options: [
          "No voy al centro en coche, así que hay demasiado tráfico.",
          "Así que hay demasiado tráfico, no voy al centro en coche.",
          "Hay demasiado tráfico, ya que no voy al centro en coche.",
          "Hay demasiado tráfico, así que no voy al centro en coche.",
        ],
        answerIndex: 3,
        explanation:
          "*Ya que* ('since/because') points back to the **cause** (*hay demasiado tráfico*), while **así que** ('so') points forward to the **result** (*no voy al centro en coche*) — so the two halves MUST swap places: *Hay demasiado tráfico, así que no voy al centro en coche.* Leaving the clauses in the original order absurdly claims that not driving causes the traffic!",
        difficulty: "challenge",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "First decide which half is the CAUSE and which half is the RESULT.",
          "Remember: *ya que* comes BEFORE the cause, whereas *así que* comes BEFORE the result.",
          "Translate each option back into English to check whether the logic makes sense.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q18",
        question:
          "Read this basic paragraph:\n\n    Mi barrio es moderno. Tiene un parque. Me gusta el parque. Hay mucho ruido.\n\nWhich upgraded paragraph keeps ALL the original facts while using connectives, intensifiers, varied starts and accurate agreement?",
        options: [
          "Vivo en un barrio bastante moderno que tiene un parque muy bonito. Me encanta pasear allí; sin embargo, lo malo es que hay demasiado ruido.",
          "Mi barrio es muy antiguo y tiene un parque pequeño. Además, nunca hay ruido por la noche.",
          "Mi barrio es moderno y tiene un parque y me gusta el parque y hay mucho ruido.",
          "Vivo en un barrio bastante moderna que tiene un parque muy bonita; por eso hay mucho ruido.",
        ],
        answerIndex: 0,
        explanation:
          "Opening with *Vivo en un barrio bastante moderno…*, using *me encanta* and introducing the noise with *; sin embargo, lo malo es que…* keeps every fact faithfully with accurate masculine agreement (*moderno, bonito*). Changing modern to antique contradicts the original, chaining three *y*s fails to upgrade, and *barrio… moderna / parque… bonita / por eso* breaks both gender agreement and logic.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Check two things: does the upgrade keep the same facts (modern, park, likes it, noisy), AND is the grammar right?",
          "Check the gender of *el barrio* and *el parque* (both masculine).",
          "Eliminate the version that chains *y… y… y…* and the one that changes the meaning.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q19",
        question:
          "Read the text.\n\n> El verano pasado fuimos a Cádiz con mis primos. Visitamos el casco antiguo y comimos pescado en la costa. El año que viene voy a volver allí con mi colegio.\n\nWho is the subject of the **future** plan?",
        options: [
          "The speaker and their cousins (*nosotros*).",
          "Only the speaker's cousins (*ellos*).",
          "The speaker (*yo*), travelling with their school.",
          "The speaker's parents (*ellos*).",
        ],
        answerIndex: 2,
        explanation:
          "In the past sentences the verbs are *nosotros* (**fuimos, visitamos, comimos** = we), but in the future sentence (*El año que viene*) the verb switches to *yo* (**voy a volver** = I am going to go back) *con mi colegio*. Assuming the whole paragraph stays *nosotros* without checking the verb ending is a classic reading-comprehension trap.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Find the future sentence starting with *El año que viene*.",
          "Look closely at the verb before *a volver*: is it *vamos* ('we') or *voy* ('I')?",
          "Check who the speaker is going with (*con mi colegio*).",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m5-q20",
        question:
          "Start from this present-tense habit:\n\n    Normalmente compro fruta en el mercado.\n\nWhich option puts the same action accurately into the **past** (*Ayer*) AND the **future** (*Mañana*)?",
        options: [
          "Ayer compro fruta en el mercado. Mañana voy a comprar fruta en el mercado.",
          "Ayer compré fruta en el mercado. Mañana voy a comprar fruta en el mercado.",
          "Ayer compró fruta en el mercado. Mañana voy comprar fruta en el mercado.",
          "Ayer compre fruta en el mercado. Mañana voy a compró fruta en el mercado.",
        ],
        answerIndex: 1,
        explanation:
          "Past *yo* of *-ar* verb *comprar* is **compré** (accent on *-é*), and near future is **voy a comprar** (*voy + a + infinitive*). Watch all three classic exam traps in the distractors: leaving *compro* in the present, writing *compró* ('he/she bought') or accentless *compre*, and dropping *a* or conjugating the infinitive (*voy a compró*).",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "For *Ayer*, what is the *yo* preterite ending of an *-ar* verb like *comprar*? Check the accent!",
          "For *Mañana*, remember the near-future formula: *voy* + **a** + infinitive (*comprar*).",
          "Check both sentences carefully — a missing accent or missing *a* rules out an option.",
        ],
        strategy: "Mind the accent",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6
  // =========================================================================
  {
    id: "mi-ciudad-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q01",
        question: "Which upgraded adjective means 'beautiful / lovely'?",
        options: ["ruidoso", "sucio", "aburrido", "precioso"],
        answerIndex: 3,
        explanation:
          "**Precioso** means **beautiful / lovely** and is a top-level swap for overused *bonito*. *Ruidoso* = noisy, *sucio* = dirty, and *aburrido* = boring — all negative town adjectives.",
        difficulty: "warmup",
        guideRef: "town-adjectives",
        hints: ["It looks like the English word 'precious' — a stronger upgrade for *bonito*."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q02",
        question: "What does *la basura* mean?",
        options: ["traffic", "rubbish", "pollution", "noise"],
        answerIndex: 1,
        explanation:
          "**La basura** means **rubbish** (feminine singular, so *hay mucha basura / demasiada basura*). 'Traffic' is *el tráfico*, 'pollution' is *la contaminación*, and 'noise' is *el ruido*.",
        difficulty: "warmup",
        guideRef: "pros-and-cons",
        hints: ["You might see *hay mucha ___ en las calles* — it is something people drop on the pavement."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q03",
        question: "What does *realmente* mean in *Es realmente impresionante*?",
        options: ["a bit", "too", "really", "quite"],
        answerIndex: 2,
        explanation:
          "**Realmente** is an intensifier meaning **really** (*real-* + *-mente*, like English '-ly'). 'A bit' is *un poco*, 'too' is *demasiado*, and 'quite' is *bastante*.",
        difficulty: "warmup",
        guideRef: "connectives-and-intensifiers",
        hints: ["Spanish *-mente* often matches English '-ly'. What English word hides in *real-mente*?"],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q04",
        question: "What does *la semana próxima* mean?",
        options: ["next week", "last week", "every week", "yesterday afternoon"],
        answerIndex: 0,
        explanation:
          "**La semana próxima** means **next week** (a future time signpost paired with *ir a* + infinitive). Don't confuse *próxima* ('next') with *pasada* ('last') — *la semana pasada* is 'last week'.",
        difficulty: "warmup",
        guideRef: "three-time-frames",
        hints: ["*Semana* = week, and *próxima* means the one coming up next."],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q05",
        question:
          "A student wants to describe **Alicante** using the adjective *turístico*. Following the guide's safety tip for place names, which sentence is the clearest and most accurate?",
        options: [
          "Alicante es turístico ciudad.",
          "Alicante es una ciudad turística.",
          "Alicante está una ciudad turística.",
          "Alicante es una ciudad turístico.",
        ],
        answerIndex: 1,
        explanation:
          "Adding *una ciudad* after a place name makes the gender crystal clear, and the adjective goes **after** the noun and agrees: **Alicante es una ciudad turística.** Using *está* instead of *ser* (*es*) is wrong for describing what a city is like, putting the adjective before *ciudad* copies English word order, and *turístico* fails to agree with feminine *ciudad*.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Remember the safety pattern: *Sevilla es **una ciudad** preciosa.*",
          "Check three things: *ser* vs *estar*, noun before adjective, and feminine agreement with *ciudad*.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q06",
        question: "Which phrase has the **WRONG** gender or number agreement?",
        options: ["hay mucho tráfico", "hay demasiada gente", "hay demasiados turistas", "hay mucha ruido"],
        answerIndex: 3,
        explanation:
          "**El ruido** ('noise') is masculine singular, so it MUST be **mucho ruido**, never *mucha ruido*. All three other phrases agree accurately: *el tráfico* (m sg → *mucho*), *la gente* (f sg → *demasiada*), and *los turistas* (m pl → *demasiados*).",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Check the gender and number of each noun: *el tráfico, la gente, los turistas, el ruido*.",
          "Look for the one phrase where the *-o / -a* ending on *mucho / demasiado* clashes with its noun.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q07",
        question: "Which sentence uses the intensifier *un poco* accurately?",
        options: [
          "Mi barrio es un poco aburrido los domingos.",
          "Mi barrio tiene un poco habitantes.",
          "En el centro hay un poco coches.",
          "Mi ciudad es una poca sucia.",
        ],
        answerIndex: 0,
        explanation:
          "**Un poco** ('a bit') is an invariant intensifier before an adjective — especially negative ones like *aburrido* or *sucio* — so it **never** changes to *una poca* before a feminine adjective. Before plural nouns (*habitantes, coches*), you need *pocos* ('few') or *unos* ('about'), not *un poco*.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Before an adjective, do intensifiers like *un poco* change for feminine nouns?",
          "Which sentence puts *un poco* directly before an adjective?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q08",
        question:
          "Read this extended sentence:\n\n    Cuando hace buen tiempo voy al parque con mis amigos y me encanta porque es muy limpio; sin embargo, a veces hay demasiada gente.\n\nHow does the writer vary the opening of the sentence?",
        options: [
          "By starting with *Mi ciudad…* to state the topic directly.",
          "By starting with a future time signpost.",
          "By starting with a weather time phrase (*Cuando hace buen tiempo…*).",
          "By starting with *Lo malo es que…* to introduce a negative.",
        ],
        answerIndex: 2,
        explanation:
          "**Cuando hace buen tiempo…** ('When the weather is nice…') is a varied time/weather opener recommended by the guide to avoid starting every sentence with *Mi ciudad…* or *Me gusta…*. The verbs *hace* and *voy* are present (not future), and the negative only arrives at the end after *; sin embargo,*.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Read the first four words of the sentence carefully.",
          "What does *hace buen tiempo* talk about?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q09",
        question: "Which sentence accurately translates 'Next year we are going to visit Valencia'?",
        options: [
          "El año que viene vamos a visitar Valencia.",
          "El año que viene fuimos a visitar Valencia.",
          "El año que viene vamos visitar Valencia.",
          "El año que viene voy a visitar Valencia.",
        ],
        answerIndex: 0,
        explanation:
          "'We are going to visit' uses the *nosotros* present of *ir* + **a** + infinitive: **vamos a visitar**. Common traps: *fuimos* is past ('we went'), *vamos visitar* drops the required **a**, and *voy a visitar* means 'I am going to visit' instead of 'we'.",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "Check the subject first: 'we' → *voy* or *vamos*?",
          "Don't forget the little preposition that ALWAYS links *ir* to the infinitive.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q10",
        question:
          "Read the text.\n\n> Hola, me llamo Inés y vivo en Palma de Mallorca, una ciudad bonita y turística situada en una isla en el este de España. Tiene unos cuatrocientos mil habitantes. Cerca de mi casa hay una catedral impresionante y playas limpias. En invierno es bastante tranquila, pero en julio y agosto está llena de turistas.\n\nHow does Palma de Mallorca change between winter and July–August?",
        options: [
          "In winter it has four hundred thousand tourists on the beaches.",
          "In winter the cathedral closes and the beaches become dirty.",
          "It is crowded and noisy all year round.",
          "It is quite quiet in winter, whereas in July and August it is full of tourists.",
        ],
        answerIndex: 3,
        explanation:
          "Inés contrasts the two seasons with *pero*: *En invierno es bastante tranquila* ('in winter it is quite quiet'), *pero en julio y agosto está llena de turistas* ('but in July and August it is full of tourists'). Four hundred thousand is the number of **inhabitants** (*habitantes*), not winter tourists — a classic number-misread trap.",
        difficulty: "core",
        guideRef: "town-adjectives",
        hints: [
          "Read the final sentence carefully, paying attention to *En invierno… pero en julio y agosto…*.",
          "Check what *cuatrocientos mil habitantes* actually refers to so you don't fall for the number distractor.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q11",
        question: "Choose the correct words to complete the sentence.\n\n    Lo bueno de mi barrio ___ el parque enorme cerca de mi casa.",
        options: ["es que", "hay", "es", "está"],
        answerIndex: 2,
        explanation:
          "Because what follows is a **noun phrase** (*el parque enorme*) with no verb of its own, you use **es** on its own: *Lo bueno de mi barrio **es** el parque enorme*. Only add *que* (*es que*) when a full sentence with its own verb follows (e.g. *Lo bueno es que **hay** un parque*). Putting *es que* before a bare noun is a very common slip.",
        difficulty: "core",
        guideRef: "pros-and-cons",
        hints: [
          "Look at what comes after the gap: is *el parque enorme cerca de mi casa* a full sentence with a verb, or just a noun phrase?",
          "Compare *Lo mejor es que hay una playa* with *Lo mejor es la playa*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q12",
        question: "Which connective completes the paragraph most logically?\n\n    Mi ciudad es muy limpia y tiene muchos parques. ___, el transporte público es rápido y barato.",
        options: ["Sin embargo", "Además", "Aunque", "Pero"],
        answerIndex: 1,
        explanation:
          "Both sentences give **positive** points (clean with parks + fast, cheap public transport), so you need an **adding** connective that can open a new sentence: **Además** ('What's more / In addition'). *Sin embargo*, *Aunque* and *Pero* all signal a **contrast**, which makes no sense between two advantages.",
        difficulty: "core",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Are the two sentences pulling in the same direction (positive + positive) or opposing directions?",
          "Which connective adds an extra point and often starts a new sentence?",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q13",
        question:
          "Put these chunks in the most natural order to build one extended sentence:\n\n    [aunque es un poco caro]  [voy al cine]  [los viernes por la tarde]  [porque me encanta]  [con mi mejor amigo]",
        options: [
          "Voy al cine los viernes por la tarde aunque es un poco caro porque me encanta con mi mejor amigo.",
          "Porque me encanta los viernes por la tarde voy al cine con mi mejor amigo aunque es un poco caro.",
          "Los viernes por la tarde con mi mejor amigo porque me encanta voy al cine aunque es un poco caro.",
          "Los viernes por la tarde voy al cine con mi mejor amigo porque me encanta, aunque es un poco caro.",
        ],
        answerIndex: 3,
        explanation:
          "The extended-sentence order is time phrase (*Los viernes por la tarde*) + core verb (*voy al cine*) + detail (*con mi mejor amigo*) + reason/opinion (*porque me encanta*) + contrast (*, aunque es un poco caro*). Separating *voy al cine* from *con mi mejor amigo* or opening with *Porque me encanta* breaks the natural Spanish flow.",
        difficulty: "core",
        guideRef: "extended-sentences",
        hints: [
          "Start with the time phrase (*Los viernes por la tarde*), followed straight away by the core verb (*voy al cine*).",
          "Then add who with (*con mi mejor amigo*), the reason (*porque…*), and finish with the contrast (*aunque…*).",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q14",
        question:
          "Read the text.\n\n> Soy Daniel y vivo en Bukit Timah, cerca de una reserva natural en Singapur. Todos los domingos camino por el parque con mis padres porque es muy tranquilo y verde. El domingo pasado vimos monos (*monos* = monkeys) en los árboles y luego comimos fideos (*fideos* = noodles) en un centro comercial cercano. El próximo domingo no voy a ir al parque porque voy a jugar un partido de fútbol.\n\nWhy is Daniel **NOT** going to the park next Sunday?",
        options: [
          "Because he is going to play a football match.",
          "Because there were too many monkeys last Sunday.",
          "Because he is going to eat noodles with his parents.",
          "Because the nature reserve is noisy and dirty.",
        ],
        answerIndex: 0,
        explanation:
          "In the final sentence (*El próximo domingo* = next Sunday), Daniel says *no voy a ir al parque porque **voy a jugar un partido de fútbol*** ('because I'm going to play a football match'). Seeing monkeys and eating noodles happened **last** Sunday (*El domingo pasado vimos… comimos*) — don't confuse past and future sentences!",
        difficulty: "core",
        guideRef: "three-time-frames",
        hints: [
          "Find the future signpost *El próximo domingo*.",
          "Read what comes directly after *porque* in that final sentence.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q15",
        question:
          "How do you rewrite this sentence in the **plural** so it describes *los pueblos*?\n\n    El pueblo es histórico, bonito e industrial.",
        options: [
          "Los pueblos son histórico, bonitos e industrial.",
          "Los pueblos son históricos, bonitos e industriales.",
          "Los pueblos son históricos, bonitos y industriales.",
          "Los pueblos están históricos, bonitos e industriales.",
        ],
        answerIndex: 1,
        explanation:
          "Every part shifts to plural: *es → **son*** (describing what a place is like uses *ser*, not *están*), vowel-ending adjectives add *-s* (**históricos, bonitos**), consonant-ending *industrial* adds *-es* (**industriales**), and **e** stays **e** before *i-*. Switching *e* back to *y* (*y industriales*) or switching *ser* to *estar* (*están*) are sneaky traps.",
        difficulty: "challenge",
        guideRef: "town-adjectives",
        hints: [
          "Make *ser* plural (*es → son*) — describing what a place is like still uses *ser*, not *estar*.",
          "Pluralise ALL three adjectives: *-s* after vowels, *-es* after a consonant (*industrial → ?*).",
          "Keep *e* before *industriales* because it still begins with an *i-* sound!",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q16",
        question:
          "Read the text.\n\n> Me llamo Amina y vivo en Cádiz, una de las ciudades más antiguas de Europa, situada en el sur de España. Lo mejor de vivir aquí es el ambiente animado y las playas limpias. Sin embargo, para los jóvenes es difícil encontrar trabajo, por eso muchos amigos mayores se van a Madrid o a Barcelona. Me gustaría que hubiera más oportunidades aquí porque no quiero dejar mi ciudad.\n\nWhat can you infer about Amina's feelings towards Cádiz?",
        options: [
          "She wants to leave Cádiz as soon as possible to move to Barcelona.",
          "She thinks Cádiz is dirty and boring for young people.",
          "She loves her city and wants to stay, but worries about the lack of job opportunities for young people.",
          "She believes Cádiz is a brand-new modern town in northern Spain.",
        ],
        answerIndex: 2,
        explanation:
          "Amina praises *el ambiente animado y las playas limpias*, wishes for more opportunities (*Me gustaría que hubiera más oportunidades*), and explicitly says *no quiero dejar mi ciudad* ('I don't want to leave my city'). Notice the trap: it is her **older friends** (*muchos amigos mayores*) who leave for Madrid or Barcelona, NOT Amina.",
        difficulty: "challenge",
        guideRef: "pros-and-cons",
        hints: [
          "Who is moving away to Madrid or Barcelona — Amina, or *muchos amigos mayores*?",
          "Look at the very last clause: *porque no quiero dejar mi ciudad*.",
          "Combine her positive view (*lo mejor…*) with the problem after *Sin embargo*.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q17",
        question: "Which sentence uses EVERY intensifier and quantity word accurately?",
        options: [
          "Mi ciudad es demasiada turística y hay muy ruido en el centro.",
          "Mi ciudad es demasiado turística y hay demasiado ruido en el centro.",
          "Mi ciudad es mucho turística y hay demasiada ruido en el centro.",
          "Mi ciudad es muy turístico y hay mucho ruido en el centro.",
        ],
        answerIndex: 1,
        explanation:
          "Before the **adjective** *turística*, **demasiado** ('too') is invariant (**demasiado turística**, never *demasiada turística* or *mucho turística*). Before the masculine **noun** *el ruido*, **demasiado ruido** agrees accurately (never *muy ruido* or *demasiada ruido*). Watch the sneaky trap in *muy turístico*, which fixes *muy/mucho* but breaks agreement with feminine *ciudad*!",
        difficulty: "challenge",
        guideRef: "connectives-and-intensifiers",
        hints: [
          "Check BOTH halves of each sentence: adjective agreement with *la ciudad*, AND *demasiado/muy/mucho* before adjective vs noun.",
          "Before an adjective, *demasiado* never changes; *muy* never goes before a noun (*ruido*).",
          "Don't miss the gender of *turística* (for *la ciudad*) and *el ruido* (masculine).",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q18",
        question:
          "Read this top-level paragraph:\n\n    Vivo en Zaragoza, una ciudad grande y bastante animada en el norte de España. Lo bueno es que tiene un casco antiguo precioso; sin embargo, en verano hace demasiado calor. El sábado pasado fui a un concierto en la plaza y fue genial. El mes que viene voy a visitar el palacio con mi clase.\n\nWhich toolkit feature is **NOT** demonstrated in this paragraph?",
        options: [
          "A wish for change using *Me gustaría que hubiera…*.",
          "Three time frames (present, past and future).",
          "A balanced view using *lo bueno es que…* and *sin embargo*.",
          "Accurate intensifiers and quantity words (*bastante animada, demasiado calor*).",
        ],
        answerIndex: 0,
        explanation:
          "The paragraph demonstrates three time frames (*Vivo / El sábado pasado fui / El mes que viene voy a visitar*), a balanced view (*Lo bueno es que…; sin embargo…*) and accurate intensifiers/quantity words (*bastante animada* before an adjective, *demasiado calor* before a masculine noun). What it NEVER includes is a wish for change using **Me gustaría que hubiera…** — learners sometimes confuse *voy a visitar* (a future plan) with a wish.",
        difficulty: "challenge",
        guideRef: "extended-sentences",
        hints: [
          "Check each feature one by one against the text like an examiner marking a checklist.",
          "Can you spot present, past and future verbs? Can you spot *Lo bueno es que…* and *sin embargo*?",
          "Look for any sentence saying what the writer wishes were different about Zaragoza.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q19",
        question:
          "Read these four numbered sentences from a student's essay:\n\n    (1) Normalmente voy al polideportivo los sábados.\n    (2) El fin de semana pasado visité el museo con mi prima.\n    (3) Luego comimos en una plaza preciosa y fui genial.\n    (4) El año que viene voy a ir a Sevilla porque quiero ver la catedral.\n\nWhich numbered sentence contains a grammar mistake?",
        options: [
          "Sentence (1) — *normalmente* cannot go with *voy*.",
          "Sentence (2) — *visité* should not carry a written accent.",
          "Sentence (4) — *voy a ir* should be written *voy ir*.",
          "Sentence (3) — *fui genial* ('I was great') should be *fue genial* ('it was great').",
        ],
        answerIndex: 3,
        explanation:
          "In sentence (3), **fui genial** means 'I was great' instead of 'it was great' — an opinion about a past outing MUST use **fue genial**. Sentences (1), (2) and (4) are all completely accurate: *normalmente + voy* (present habit), *visité* (accented regular *-ar* preterite), and *voy a ir* (*ir + a + infinitive*).",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Check each sentence's time phrase, verb ending, accent and subject.",
          "Look closely at the opinion at the end of sentence (3): who or what was great?",
          "Compare *fui* ('I went / I was') with *fue* ('it was').",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-ciudad-m6-q20",
        question:
          "Which is the correct Spanish for: 'Last summer I went to Málaga and visited the castle. Next summer I'm going to go to Valencia — it's going to be great!'?",
        options: [
          "El verano pasado fue a Málaga y visité el castillo. El verano que viene voy a ir a Valencia: ¡va a ser genial!",
          "El verano pasado fui a Málaga y visite el castillo. El verano que viene voy ir a Valencia: ¡va a ser genial!",
          "El verano pasado fui a Málaga y visité el castillo. El verano que viene voy a ir a Valencia: ¡va a ser genial!",
          "El verano pasado fui a Málaga y visitó el castillo. El verano que viene voy a ir a Valencia: ¡fue genial!",
        ],
        answerIndex: 2,
        explanation:
          "Past *yo* uses **fui** ('I went', no accent) and **visité** ('I visited', accent on *-é*); future uses **voy a ir** and **va a ser genial** (both with **a**). Watch all the traps in the distractors: *fue* ('he/she went'), missing accent on *visite*, *visitó* ('he/she visited'), missing *a* in *voy ir*, and past *¡fue genial!* after a future plan.",
        difficulty: "challenge",
        guideRef: "three-time-frames",
        hints: [
          "Check the two past *yo* verbs first: 'I went' (*fui*, not *fue*) and 'I visited' (*visité*, with an accent on *-é*).",
          "Check BOTH near-future verbs: *voy **a** ir* and *va **a** ser*.",
          "Make sure the final opinion is in the **future** ('it's going to be great'), not the past!",
        ],
        strategy: "Mind the accent",
      },
    ],
  },
];
