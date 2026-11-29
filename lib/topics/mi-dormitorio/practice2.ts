import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "mi-dormitorio-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "mi-dormitorio-p3-q01",
        question: "Translate into English: *la mesita de noche*",
        answer: {
          type: "text",
          accept: [
            "bedside table",
            "the bedside table",
            "a bedside table",
            "nightstand",
            "the nightstand",
            "a nightstand",
            "night stand",
            "the night stand",
            "a night stand",
            "night table",
            "the night table",
            "a night table",
            "bedside cabinet",
            "the bedside cabinet",
            "a bedside cabinet",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["small table", "little table", "the small table", "the little table", "a small table", "a little table"] }, feedback: "Literally yes — *mesita* is a little table — but *de noche* tells you which one: the one next to your bed." },
        ],
        solution: ["*mesa* → *mesita* (little table) + *de noche* (of the night).", "= the little table by your bed: **the bedside table**."],
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["*-ita* means small, and *noche* means night. Where is a 'night table'?"],
        strategy: "Look for the pattern",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q02",
        question: "Write the Spanish for 'the mirror', with the article.",
        answer: { type: "text", accept: ["el espejo"] },
        traps: [{ spec: { type: "text", accept: ["la espejo"] }, feedback: "*Espejo* ends in *-o* and is masculine: **el** espejo." }],
        solution: ["Ends in *-o* → masculine → **el espejo**."],
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["It ends in *-o*. It starts *esp-*."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q03",
        question: "Write the Spanish for 'in front of' meaning *directly* in front, as in 'the chair is right in front of the wardrobe'. (Just the preposition.)",
        answer: { type: "text", accept: ["delante de"] },
        traps: [
          { spec: { type: "text", accept: ["enfrente de"] }, feedback: "In Spain *enfrente de* means 'opposite / facing' (across a space). Directly in front of = *delante de*." },
          { spec: { type: "text", accept: ["detrás de"] }, feedback: "*Detrás de* is the opposite — behind." },
        ],
        solution: ["*delante* (ahead, in front) + *de*: **delante de** — *delante del armario*."],
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["Its opposite is *detrás de* (behind)."],
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q04",
        question: "Make *azul* agree. Write the missing word:\n\n    Las lámparas son ___.",
        answer: { type: "text", accept: ["azules", "las lámparas son azules"] },
        traps: [
          { spec: { type: "text", accept: ["azuls"] }, feedback: "*Azul* ends in a consonant, so add *-es*, not *-s*." },
          { spec: { type: "text", accept: ["azulas"] }, feedback: "*Azul* has no feminine form — just add *-es* for the plural." },
        ],
        solution: ["*Lámparas* is plural → colour plural.", "*azul* ends in a consonant → add *-es* → **azules**."],
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["Consonant ending → which plural ending?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-p3-q05",
        question: "Which sentence means 'There are three chairs in my bedroom'?",
        options: [
          "Están tres sillas en mi dormitorio.",
          "Hay tres sillas en mi dormitorio.",
          "Hay las tres sillas en mi dormitorio.",
          "Son tres sillas en mi dormitorio.",
        ],
        answerIndex: 1,
        explanation:
          "'There are' + a number = **hay**: *Hay tres sillas.* *Hay* is the same for singular and plural. *Hay las…* adds a definite article *hay* never takes, and *están / son* don't mean 'there are'.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["Does 'there are' need a plural verb in Spanish?", "*Hay* never changes, and never takes *el/la/los/las*."],
        strategy: "Eliminate options",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q06",
        question: "Fill the gap with the correct form of *de* + article:\n\n    Mi mochila está debajo ___ mesa.",
        answer: { type: "text", accept: ["de la"] },
        traps: [
          { spec: { type: "text", accept: ["del"] }, feedback: "*Mesa* is feminine (*la mesa*). Only *de + el* contracts to *del*; *de + la* stays as two words." },
          { spec: { type: "text", accept: ["de el"] }, feedback: "*Mesa* is feminine, so the article is *la*, not *el*." },
        ],
        solution: ["*la mesa* is feminine.", "*de + la* doesn't contract → **de la**: *debajo de la mesa*."],
        commonError: "Writing *del* every time, even with feminine nouns.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: ["Gender of *mesa*?", "Which combination contracts — *de + el* or *de + la*?"],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q07",
        question: "Translate into English: *Hay un ordenador encima del escritorio.*",
        answer: {
          type: "text",
          accept: [
            "there is a computer on the desk",
            "there's a computer on the desk",
            "there is a computer on top of the desk",
            "there's a computer on top of the desk",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["the computer is on the desk", "the computer is on top of the desk"] }, feedback: "That would be *El ordenador está…*. *Hay un ordenador* = 'there is **a** computer'." },
        ],
        solution: ["*Hay un ordenador* = there is a computer.", "*encima del escritorio* = on (top of) the desk.", "**There is a computer on the desk.**"],
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["Start with *hay* — 'there is'.", "*Encima de* = on top of; *del* = of the."],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q08",
        question: "Translate into Spanish: 'his books'",
        answer: { type: "text", accept: ["sus libros"] },
        traps: [
          { spec: { type: "text", accept: ["su libros"] }, feedback: "One owner, but more than one book: the possessive agrees with *libros* → *sus*." },
          { spec: { type: "text", accept: ["sus libro"] }, feedback: "'Books' is plural: *libros*." },
        ],
        solution: ["'his' = *su* — but it agrees with the thing owned.", "*libros* is plural → **sus libros**."],
        commonError: "Choosing *su* because there's only one owner (him).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["'his' = *su* or *sus*.", "Does it agree with the owner or with the books?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q09",
        question: "Write the *nosotros* form of *estar* in the present tense.",
        answer: { type: "text", accept: ["estamos", "nosotros estamos", "nosotras estamos"] },
        traps: [{ spec: { type: "text", accept: ["somos", "nosotros somos", "nosotras somos"] }, feedback: "*Somos* is from *ser*. The *nosotros* form of *estar* is *estamos*." }],
        solution: ["*estar* is regular in the *nosotros* form: *est-* + *-amos* → **estamos** (no accent)."],
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["*Estar* is an *-ar* verb.", "*-ar* verbs: *nosotros* ending = *-amos*."],
        strategy: "Find the infinitive",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q10",
        question: "Translate into Spanish: 'My bedroom is small but comfortable.'",
        answer: {
          type: "text",
          accept: [
            "mi dormitorio es pequeño pero cómodo",
            "mi habitación es pequeña pero cómoda",
            "mi cuarto es pequeño pero cómodo",
            "mi dormitorio es pequeño pero es cómodo",
            "mi habitación es pequeña pero es cómoda",
            "mi cuarto es pequeño pero es cómodo",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["mi habitación es pequeño pero cómodo"] }, feedback: "*Habitación* is feminine, so the adjectives must be too: *pequeña, cómoda*." },
          { spec: { type: "text", accept: ["mi dormitorio está pequeño pero cómodo", "mi habitación está pequeña pero cómoda"] }, feedback: "Size and what it's like are descriptions → *ser*: *es pequeño*." },
        ],
        solution: [
          "'My bedroom' = *mi dormitorio* (or *mi habitación*).",
          "Description → *ser*: *es*.",
          "Adjectives agree: *pequeño, cómodo* (with *dormitorio*) or *pequeña, cómoda* (with *habitación*).",
          "**Mi dormitorio es pequeño pero cómodo.**",
        ],
        commonError: "Mixing *mi habitación* with masculine adjectives.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["Description (what it's like) → *ser* or *estar*?", "Choose your word for 'bedroom' first — the adjectives must match its gender."],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q11",
        question: "Translate into Spanish: 'the yellow curtains'",
        answer: { type: "text", accept: ["las cortinas amarillas"] },
        traps: [
          { spec: { type: "text", accept: ["las cortinas amarillos"] }, feedback: "*Cortinas* is feminine: *amarillas*." },
          { spec: { type: "text", accept: ["las amarillas cortinas"] }, feedback: "Colours go **after** the noun: *las cortinas amarillas*." },
        ],
        solution: ["*las cortinas* = feminine plural.", "*amarillo* → *amarillas*, placed after the noun: **las cortinas amarillas**."],
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["Gender and number of *cortinas*?", "Where does the colour go?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q12",
        question: "Translate into English: *Comparto mi habitación con mi hermana mayor.*",
        answer: {
          type: "text",
          accept: [
            "i share my bedroom with my older sister",
            "i share my room with my older sister",
            "i share my bedroom with my big sister",
            "i share my room with my big sister",
            "i share my bedroom with my elder sister",
            "i share my room with my elder sister",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["i share my bedroom with my younger sister", "i share my room with my younger sister", "i share my bedroom with my little sister", "i share my room with my little sister"] }, feedback: "*Mayor* = older. 'Younger' is *menor*." },
        ],
        solution: ["*Comparto* = I share (*compartir*, *yo*).", "*mi habitación* = my (bed)room; *mi hermana mayor* = my older sister.", "**I share my bedroom with my older sister.**"],
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["*Comparto* is the *yo* form of *compartir*.", "*Mayor* is linked to 'major' — bigger / older."],
        strategy: "Spot the cognate",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p3-q13",
        question:
          "Your exchange partner in Valencia asks you to describe your **dream bedroom** (*mi dormitorio ideal*). Write 5–6 sentences in Spanish. Include:\n\n- three things there are, using *hay* — one with a number\n- where two things are, using *está/están* — one with *del*\n- two colours after their nouns, agreeing\n- an opinion with a reason\n- a question for your partner",
        marks: 5,
        modelAnswer:
          "*En mi dormitorio ideal hay una cama enorme, dos sofás y una televisión grande. La televisión está enfrente de la cama y la estantería está al lado del escritorio. Las paredes son verdes y las cortinas son blancas. Me encanta porque es muy luminoso y tranquilo. ¿Cómo es tu dormitorio ideal?*\n\n(In my dream bedroom there is a huge bed, two sofas and a big TV. The TV is opposite the bed and the bookcase is next to the desk. The walls are green and the curtains are white. I love it because it is very bright and quiet. What is your dream bedroom like?)",
        markScheme: [
          { point: "*Hay* + three things, one with a number", keywords: ["hay", "dos", "tres", "cuatro"] },
          { point: "Two locations with *está/están*, one using *del*", keywords: ["está", "esta", "están", "estan", "del"] },
          { point: "Two colours after their nouns, agreeing", keywords: ["verdes", "blancas", "blancos", "azul", "azules", "rojo", "roja", "negro", "negra", "amarillo", "amarilla", "gris", "rosa", "naranja"] },
          { point: "An opinion with a reason", keywords: ["me encanta", "me gusta", "porque", "ya que"] },
          { point: "A question for your partner", keywords: ["cómo es", "como es", "tu dormitorio", "¿qué hay", "que hay en tu"] },
        ],
        commonError: "Using *del* with a feminine noun (*al lado del ventana*) — *del* only works with *el* nouns.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Start *En mi dormitorio ideal hay…*.",
          "For *del*, pick a masculine noun: *al lado del armario / escritorio / sofá*.",
          "Ask back: *¿Cómo es tu dormitorio ideal?* or *¿Qué hay en tu dormitorio?*",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "short",
        id: "mi-dormitorio-p3-q14",
        question: "This sentence has TWO mistakes. Write the corrected sentence.\n\n    Las cortinas rojos es al lado de la ventana.",
        answer: { type: "text", accept: ["las cortinas rojas están al lado de la ventana"] },
        traps: [
          { spec: { type: "text", accept: ["las cortinas rojas es al lado de la ventana", "las cortinas rojas son al lado de la ventana", "las cortinas rojas está al lado de la ventana"] }, feedback: "You fixed the colour. Now the verb: location → *estar*, and *cortinas* is plural → *están*." },
          { spec: { type: "text", accept: ["las cortinas rojos están al lado de la ventana"] }, feedback: "You fixed the verb. Now the colour: *cortinas* is feminine → *rojas*." },
        ],
        solution: [
          "Mistake 1: *rojos* — *cortinas* is feminine plural → *rojas*.",
          "Mistake 2: *es* — location needs *estar*, and the subject is plural → *están*.",
          "**Las cortinas rojas están al lado de la ventana.**",
        ],
        commonError: "Changing *es* to *son* — still the wrong verb for location.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "One mistake is agreement; one is the verb.",
          "What gender is *cortinas*?",
          "Is the sentence about what the curtains are like, or where they are? And how many curtains?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p3-q15",
        question:
          "Diego writes:\n\n    Mi hermana y mi hermano comparten un dormitorio. Su cama está al lado de la ventana.\n\n(a) Why is *su* unclear here? (b) Why do we say *su cama* but *sus camas* — even with one owner? (c) Rewrite the second sentence so it's clear the bed is the sister's.",
        marks: 3,
        modelAnswer:
          "(a) *Su* can mean his, her or their (or polite 'your'), so *su cama* could be the sister's bed, the brother's bed, or a bed they share.\n\n(b) *Su/sus* agrees with the **thing owned**, not the owner: one bed → *su cama*; two beds → *sus camas*, whoever owns them.\n\n(c) **La cama de mi hermana está al lado de la ventana.**",
        markScheme: [
          { point: "*Su* can mean his / her / their (/ polite 'your'), so the owner is unclear", keywords: ["his", "her", "their"] },
          { point: "*Su/sus* agrees with the number of things owned, not the owner", keywords: ["thing", "owned", "plural", "number", "agrees"] },
          { point: "Clarified with *de* + person: *La cama de mi hermana está…*", keywords: ["la cama de mi hermana", "de mi hermana"] },
        ],
        commonError: "Thinking *sus* means 'their' — *sus* just means more than one thing is owned.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "List all the English meanings *su* can have.",
          "Compare *su cama / sus camas*: what changed — the owner or the number of beds?",
          "Spanish avoids the problem with *el/la … de* + person.",
        ],
        strategy: "Translate back to check",
      },
    ],
  },

  // ============================ Practice Paper 4 ============================
  {
    id: "mi-dormitorio-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "mi-dormitorio-p4-q01",
        question:
          "Explain the three Spanish plural spelling rules for nouns ending in a **vowel**, a **consonant**, and **-z**, and write the plural (with its article) of *el espejo*, *el ventilador* and *la luz*.",
        marks: 3,
        modelAnswer:
          "1. Nouns ending in a **vowel** add **-s**: *el espejo* → **los espejos**.\n2. Nouns ending in a **consonant** add **-es**: *el ventilador* → **los ventiladores**.\n3. Nouns ending in **-z** change *-z* to **-ces**: *la luz* → **las luces**.",
        markScheme: [
          {
            point: "Vowel ending adds *-s* with correct plural *los espejos*",
            keywords: ["vowel", "-s", "los espejos", "espejos"],
          },
          {
            point: "Consonant ending adds *-es* with correct plural *los ventiladores*",
            keywords: ["consonant", "-es", "los ventiladores", "ventiladores"],
          },
          {
            point: "*-z* changes to *-ces* with correct plural *las luces*",
            keywords: ["-ces", "ces", "las luces", "luces"],
          },
        ],
        commonError:
          "Writing *los ventiladors* (forgetting *-es* after a consonant) or *las luzes* (forgetting to change *-z* to *-c-* before *-es*).",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: [
          "Look at the final letter of each noun (*-o*, *-r*, *-z*) — each one follows a different rule.",
          "Remember to change the definite article too: *el → los* and *la → las*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q02",
        question:
          "Explain the difference in meaning between *delante de* and *enfrente de*, then write one correct Spanish sentence using *enfrente de* with two bedroom items.",
        marks: 2,
        modelAnswer:
          "*Delante de* means directly in front of something (close to it), whereas *enfrente de* means opposite or facing something, usually with a space or gap in between.\n\nExample: **El sofá está enfrente de la televisión.** (or *La cama está enfrente del armario.*)",
        markScheme: [
          {
            point: "Distinguishes *delante de* (directly in front of) from *enfrente de* (opposite / facing across a gap)",
            keywords: ["in front", "directly", "opposite", "facing", "gap", "space"],
          },
          {
            point: "Accurate Spanish sentence using *estar* + *enfrente de / enfrente del* with bedroom nouns",
            keywords: ["enfrente de", "enfrente del", "está", "esta", "están", "estan"],
          },
        ],
        commonError:
          "Using *es* (*ser*) instead of *está* (*estar*) for location, or writing *enfrente de el* instead of contracting to *enfrente del*.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: [
          "Picture a desk chair pushed up to a desk (*delante de*) versus a TV across the room from a sofa (*enfrente de*).",
          "In your Spanish sentence, remember that location always uses *estar* and *de + el = del*.",
        ],
        strategy: "Translate back to check",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q03",
        question:
          "Translate these three sentences into Spanish, paying close attention to *hay*, *no hay* and *estar*:\n\n1. There are lots of books on the bookcase.\n2. There isn't a mirror in my bedroom.\n3. Where are my cushions?",
        marks: 3,
        modelAnswer:
          "1. **Hay muchos libros en la estantería.** (or *Hay muchos libros encima de la estantería.*)\n2. **No hay espejo en mi dormitorio.** (or *No hay espejo en mi habitación.*)\n3. **¿Dónde están mis cojines?**",
        markScheme: [
          {
            point: "Sentence 1: *Hay muchos libros en / encima de la estantería.*",
            keywords: ["hay muchos libros", "estantería", "estanteria"],
          },
          {
            point: "Sentence 2: *No hay espejo en mi dormitorio / habitación* (dropping *un* after *no hay*)",
            keywords: ["no hay espejo", "no hay un espejo"],
          },
          {
            point: "Sentence 3: *¿Dónde están mis cojines?* (plural *están* and *mis*, no accent on *cojines*)",
            keywords: ["dónde están mis cojines", "donde estan mis cojines", "están mis cojines", "estan mis cojines"],
          },
        ],
        commonError:
          "Writing *Están muchos libros* instead of *Hay muchos libros*, keeping the accent in *cojínes*, or using singular *está* with plural *mis cojines*.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Sentence 1 introduces 'lots of books' (*muchos libros*) — existence takes *hay*, which never changes for plural.",
          "In Sentence 2, remember what normally happens to *un/una* after *no hay*.",
          "In Sentence 3, check the verb for locating plural items and drop the written accent in *cojines*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q04",
        question:
          "Explain why *la televisión* and *el cojín* **lose** their written accents in the plural (*las televisiones*, *los cojines*), whereas *el póster* **keeps** its written accent (*los pósteres*). Refer to the Spanish stress rule in your answer.",
        marks: 3,
        modelAnswer:
          "In Spanish, words ending in a vowel, *-n* or *-s* are naturally stressed on the **second-to-last syllable**.\n\nIn *televisiones* (*te-le-vi-**sio**-nes*) and *cojines* (*co-**ji**-nes*), adding *-es* puts the stressed syllable in the second-to-last position, so the word now follows the natural rule and **no written accent is needed**.\n\nIn *pósteres* (***pós**-te-res*), the stress stays on the **third-to-last syllable**, which breaks the default rule — so the written accent must stay to show where the stress falls.",
        markScheme: [
          {
            point: "States the default Spanish stress rule (words ending in a vowel, *-n* or *-s* stress the second-to-last syllable)",
            keywords: ["second-to-last", "penultimate", "vowel", "naturally", "stress"],
          },
          {
            point: "Explains that *televisiones* and *cojines* put the stress on the second-to-last syllable after adding *-es*, so the accent drops",
            keywords: ["televisiones", "cojines", "no accent", "drops", "loses"],
          },
          {
            point: "Explains that *pósteres* stresses the third-to-last syllable (*pós-*), breaking the default rule, so the accent stays",
            keywords: ["pósteres", "posteres", "third-to-last", "keeps", "stays"],
          },
        ],
        commonError:
          "Saying *pósteres* keeps its accent simply 'because it is an exception' without explaining how adding *-es* shifts the syllable count relative to the second-to-last stress rule.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Recall the Spanish stress rule for words ending in a vowel, *-n* or *-s*.",
          "Count syllables from the end in *te-le-vi-sio-nes* and *co-ji-nes*: where does the stressed syllable sit now?",
          "Now count from the end in *pós-te-res*: which syllable is stressed?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q05",
        question:
          "Translate each phrase into Spanish, making every possessive, article, noun and colour agree accurately:\n\n1. our grey sofas\n2. your (speaking to one friend) brown curtains\n3. some orange pillows",
        marks: 3,
        modelAnswer:
          "1. **nuestros sofás grises**\n2. **tus cortinas marrones**\n3. **unas almohadas naranja** (or **unas almohadas de color naranja**)",
        markScheme: [
          {
            point: "Phrase 1: *nuestros sofás grises* (masculine plural *nuestros*, accent on *sofás*, *-es* on *grises*)",
            keywords: ["nuestros sofás grises", "nuestros sofas grises"],
          },
          {
            point: "Phrase 2: *tus cortinas marrones* (plural *tus* with no accent, *marrones* with no accent)",
            keywords: ["tus cortinas marrones"],
          },
          {
            point: "Phrase 3: *unas almohadas naranja* or *unas almohadas de color naranja*",
            keywords: ["unas almohadas naranja", "unas almohadas de color naranja", "unas almohadas naranjas"],
          },
        ],
        commonError:
          "Writing *nuestras sofás* (forgetting that *el sofá* is masculine), keeping the accent in *marrónes*, or placing colours before the noun.",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "Check the gender of *el sofá* (it's a famous *-a* exception!) and make *gris* plural by adding *-es*.",
          "In phrase 2, *cortinas* is plural → *tus* (no accent), and *marrón* loses its accent in the plural.",
          "In phrase 3, *la almohada* is feminine, and *naranja* stays unchanged (or use *de color naranja*).",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q06",
        question:
          "A student wrote two sentences describing their bedroom, containing **THREE** grammar mistakes:\n\n    Mi escritorio está a la derecha de el armario. La alfombra es entre de la cama y la cómoda.\n\nIdentify all three mistakes, briefly explain each rule, and write the fully corrected sentences.",
        marks: 3,
        modelAnswer:
          "1. **de el armario** → **del armario**: *de + el* always contracts to *del*.\n2. **La alfombra es** → **La alfombra está**: location always uses *estar*, never *ser*.\n3. **entre de la cama** → **entre la cama**: *entre … y …* never takes *de*.\n\nCorrected version: **Mi escritorio está a la derecha del armario. La alfombra está entre la cama y la cómoda.**",
        markScheme: [
          {
            point: "Corrects *de el armario* to *del armario* (*de + el* contracts to *del*)",
            keywords: ["del armario", "del", "contracts", "de + el"],
          },
          {
            point: "Corrects *La alfombra es* to *La alfombra está* (location uses *estar*, not *ser*)",
            keywords: ["la alfombra está", "la alfombra esta", "estar", "location"],
          },
          {
            point: "Corrects *entre de la cama* to *entre la cama* (*entre* never takes *de*)",
            keywords: ["entre la cama", "no de", "without de"],
          },
        ],
        commonError:
          "Spotting *de el* and *entre de* but overlooking *es*, because *La alfombra es…* translates literally to 'The rug is…' in English.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Sentence 1 has one contraction mistake right before *armario*.",
          "Sentence 2 has two mistakes: check the verb used for location, and check the little word after *entre*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q07",
        question:
          "Read this mini-dialogue and answer (a)–(c):\n\n> **Nuria:** ¿Qué hay en tu dormitorio?\n> **Carlos:** Hay una cama, un escritorio y dos estanterías. No hay televisión.\n> **Nuria:** ¿Dónde está tu portátil?\n> **Carlos:** Está encima del escritorio, al lado de la lámpara.\n\n(a) Explain why Nuria uses *hay* in her first question, but *está* in her second question.\n(b) Why does Carlos leave out *una* in *No hay televisión*?\n(c) Write a third question Nuria could ask about the location of Carlos's **books** (plural), using *¿Dónde…?*.",
        marks: 3,
        modelAnswer:
          "(a) In her first question (*¿Qué hay…?*), Nuria is asking what **exists** in general inside Carlos's room. In her second question (*¿Dónde está tu portátil?*), she is asking for the **location** of a specific, known item (*tu portátil*), which requires *estar*.\n\n(b) After **no hay**, Spanish normally **drops the indefinite article** (*un / una*) — saying *No hay televisión* instead of *No hay una televisión*.\n\n(c) **¿Dónde están tus libros?**",
        markScheme: [
          {
            point: "(a) *Hay* asks what exists in general; *está* asks for the location of a specific, known object",
            keywords: ["exists", "existence", "location", "where", "specific", "known"],
          },
          {
            point: "(b) After *no hay*, Spanish normally omits the article (*un / una*)",
            keywords: ["article", "omit", "drop", "una", "no hay"],
          },
          {
            point: "(c) Writes *¿Dónde están tus libros?* (plural verb *están* and plural possessive *tus*)",
            keywords: ["dónde están tus libros", "donde estan tus libros", "están tus libros", "estan tus libros"],
          },
        ],
        commonError:
          "Writing *¿Dónde está tus libros?* (singular verb with a plural subject) or *¿Dónde están tu libros?* (forgetting to make *tu* plural to match *libros*).",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "For (a), think of the two jobs: 'saying what exists' vs 'saying where a specific thing is'.",
          "For (b), recall the guide's rule for *no hay* + singular nouns.",
          "For (c), make sure BOTH the verb (*estar*) and the possessive (*tu/tus*) agree with plural *libros*.",
        ],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q08",
        question:
          "Rewrite this short paragraph from the **singular owner (*yo*)** into **first person plural (*nosotros*)** — imagine you and your sister share the bedroom and own everything together. Change the verb *tengo* and EVERY possessive so that *nuestro / nuestra / nuestros / nuestras* agrees accurately with each noun:\n\n    Tengo un sofá cómodo en mi dormitorio. Mi habitación es luminosa. Mi cómoda está al lado de la puerta, mis cortinas son azules y mis cojines son blancos.",
        marks: 4,
        modelAnswer:
          "**Tenemos** un sofá cómodo en **nuestro** dormitorio. **Nuestra** habitación es luminosa. **Nuestra** cómoda está al lado de la puerta, **nuestras** cortinas son azules y **nuestros** cojines son blancos.",
        markScheme: [
          {
            point: "Changes *Tengo* to *nosotros* form: *Tenemos*",
            keywords: ["tenemos"],
          },
          {
            point: "Singular possessives match gender: *nuestro dormitorio*, *nuestra habitación*, *nuestra cómoda*",
            keywords: ["nuestro dormitorio", "nuestra habitación", "nuestra habitacion", "nuestra cómoda", "nuestra comoda"],
          },
          {
            point: "Feminine plural possessive: *nuestras cortinas*",
            keywords: ["nuestras cortinas"],
          },
          {
            point: "Masculine plural possessive: *nuestros cojines*",
            keywords: ["nuestros cojines"],
          },
        ],
        commonError:
          "Using *nuestro* for every noun (*nuestro habitación, nuestro cortinas*), forgetting that *nuestro* changes for BOTH gender and number of the thing owned.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "First change *tengo* ('I have') to the *nosotros* form of *tener* ('we have').",
          "Check the gender and number of each of the five nouns: *dormitorio* (m.s.), *habitación* (f.s.), *cómoda* (f.s.), *cortinas* (f.pl.) and *cojines* (m.pl.).",
          "Keep *es*, *está* and *son* the same — their subjects are the room and furniture, not 'we'!",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q09",
        question:
          "Upgrade this basic bedroom description into a much stronger Year 8 paragraph in Spanish:\n\n    Mi dormitorio es pequeño. Hay una cama y un escritorio. Las paredes son blancas. Me gusta mi dormitorio.\n\nKeep the basic facts, and upgrade it by adding ALL FOUR of the following:\n- at least two intensifiers (e.g. *muy, bastante, un poco, demasiado*)\n- at least two connectives (e.g. *pero, además, sin embargo, también*)\n- a comparison with a sibling's or friend's room using *más … que* (choosing *es* or *está* accurately)\n- a justified opinion (*porque / ya que*) AND a future plan (*voy a* + infinitive)",
        marks: 4,
        modelAnswer:
          "*Mi dormitorio es un poco pequeño, pero es muy luminoso. Hay una cama cómoda y un escritorio moderno; además, las paredes son blancas. Mi dormitorio está más ordenado que el dormitorio de mi hermano. Me encanta mi dormitorio ya que es bastante tranquilo; sin embargo, en el futuro voy a pintar las paredes de azul.*\n\n(My bedroom is a bit small, but it is very bright. There is a comfortable bed and a modern desk; what's more, the walls are white. My bedroom is tidier than my brother's bedroom. I love my bedroom because it is quite quiet; however, in the future I am going to paint the walls blue.)",
        markScheme: [
          {
            point: "Uses at least two intensifiers accurately before adjectives",
            keywords: ["muy", "bastante", "un poco", "demasiado"],
          },
          {
            point: "Uses at least two connectives to link ideas smoothly",
            keywords: ["pero", "además", "ademas", "sin embargo", "también", "tambien"],
          },
          {
            point: "Includes an accurate comparison with *más + adjective + que* (*es* for traits or *está* for *ordenado/desordenado*)",
            keywords: ["más", "mas", "que"],
          },
          {
            point: "Gives a justified opinion (*porque / ya que*) and a future plan (*voy a* + infinitive)",
            keywords: ["porque", "ya que", "voy a"],
          },
        ],
        commonError:
          "Writing *es más ordenado que* instead of *está más ordenado que* (tidiness is a state, so it uses *estar*), or dropping the *a* in *voy a* + infinitive.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Drop intensifiers right before your adjectives: *un poco pequeño*, *muy luminoso*, *bastante tranquilo*.",
          "For your comparison, remember Spanish has no *'s*: use *el dormitorio de mi hermano/a* (or *de mi amigo/a*).",
          "Finish with *Me encanta / Me gusta… porque / ya que…* and *En el futuro voy a pintar / comprar…*.",
        ],
        strategy: "Build it up (extended sentence)",
      },
      {
        kind: "written",
        id: "mi-dormitorio-p4-q10",
        question:
          "Read this message from your Spanish penfriend, Alejandro, from Granada:\n\n> *¡Hola! Comparto mi dormitorio con mi hermano menor, así que a veces está un poco desordenado. ¿Cómo es tu dormitorio y lo compartes con alguien? ¿Qué muebles hay y dónde están? ¿De qué color son las paredes y las cortinas? ¿Te gusta tu habitación? ¿Vas a cambiar algo en el futuro?*\n\nWrite a reply in Spanish (6–8 sentences). You must include:\n- what your room is like and whether you share it (*comparto…* or *tengo mi propio dormitorio*)\n- at least three furniture items using *hay*, plus one thing there isn't (*no hay* without an article)\n- two exact locations using *está / están*, including BOTH *del* and *entre … y …*\n- colours for the walls and curtains, agreeing accurately\n- an opinion with a reason (*porque / ya que*) and one future plan (*voy a* + infinitive)",
        marks: 5,
        modelAnswer:
          "*¡Hola, Alejandro! No comparto mi dormitorio; tengo mi propio dormitorio y es bastante grande y luminoso. En mi dormitorio hay una cama, un armario, un escritorio y dos sillas, pero no hay televisión. La silla está delante del escritorio y la alfombra está entre la cama y el armario. Las paredes son blancas y las cortinas son verdes. Me encanta mi habitación porque es muy cómoda y siempre está ordenada. En el futuro voy a pintar las paredes de amarillo. ¡Un abrazo!*\n\n(Hi Alejandro! I don't share my bedroom; I have my own bedroom and it is quite big and bright. In my bedroom there is a bed, a wardrobe, a desk and two chairs, but there isn't a television. The chair is in front of the desk and the rug is between the bed and the wardrobe. The walls are white and the curtains are green. I love my room because it is very comfortable and it is always tidy. In the future I am going to paint the walls yellow. Best wishes!)",
        markScheme: [
          {
            point: "Describes the room with adjectives and says whether it is shared or own room",
            keywords: ["comparto", "propio", "propia", "grande", "pequeño", "pequeña", "luminoso", "tranquilo"],
          },
          {
            point: "Uses *hay* + at least three items AND *no hay* + noun without an article",
            keywords: ["hay", "no hay"],
          },
          {
            point: "Gives two locations with *está / están*, using both *del* and *entre … y …* accurately",
            keywords: ["está", "esta", "están", "estan", "del", "entre"],
          },
          {
            point: "States colours of *las paredes* and *las cortinas* with feminine plural agreement",
            keywords: ["paredes", "cortinas", "blancas", "azules", "verdes", "grises", "amarillas", "rojas", "negras", "moradas", "rosa", "naranja"],
          },
          {
            point: "Includes an opinion with a reason (*porque / ya que*) and a future plan (*voy a* + infinitive)",
            keywords: ["me encanta", "me gusta", "no me gusta", "porque", "ya que", "voy a"],
          },
        ],
        commonError:
          "Adding *de* after *entre* (*entre de la cama y el armario*) or forgetting feminine plural agreement on the colours of *las paredes* and *las cortinas*.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Follow the 5-step frame from the guide: what it's like & sharing → *hay / no hay* → where things are → colours → opinion + future plan.",
          "To trigger *del*, place something relative to a masculine singular noun like *el escritorio*, *el armario* or *el sofá*.",
          "Check feminine plural agreement on both *las paredes* and *las cortinas* (e.g. *blancas, verdes, azules*).",
        ],
        strategy: "Build it up (extended sentence)",
      },
    ],
  },
];
