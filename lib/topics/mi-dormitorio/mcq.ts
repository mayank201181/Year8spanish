import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ============================== MCQ Paper 1 ==============================
  {
    id: "mi-dormitorio-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q01",
        question: "What does *la cama* mean?",
        options: ["bed", "camera", "sofa", "bedroom"],
        answerIndex: 0,
        explanation:
          "*La cama* is the bed. 'Camera' is a false friend — a camera is *una cámara*. The bedroom is *el dormitorio*.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["It's the piece of furniture you sleep in — don't be fooled by an English look-alike."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q02",
        question: "Which Spanish word means 'wardrobe'?",
        options: ["el escritorio", "la estantería", "el armario", "la cómoda"],
        answerIndex: 2,
        explanation:
          "*El armario* is the wardrobe (where clothes hang). *El escritorio* is the desk, *la estantería* the bookcase/shelves and *la cómoda* the chest of drawers.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["Think of an 'armoire' — a big old-fashioned cupboard for clothes."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q03",
        question: "What does *debajo de* mean?",
        options: ["on top of", "under", "behind", "next to"],
        answerIndex: 1,
        explanation:
          "*Debajo de* = under / underneath: *Mis zapatillas están debajo de la cama.* 'On top of' is the opposite, *encima de*.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["Its opposite is *encima de* (on top of)."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q04",
        question: "Complete the sentence:\n\n    En mi dormitorio ___ una lámpara.",
        options: ["está", "es", "tiene", "hay"],
        answerIndex: 3,
        explanation:
          "*Hay* means 'there is / there are' — it introduces something new with *un/una*. *Está* tells you where an already-known thing is (*la lámpara está…*), and *tiene* needs a person or thing as subject: 'my bedroom has' would be *mi dormitorio tiene*.",
        difficulty: "warmup",
        guideRef: "hay-vs-esta",
        hints: ["The sentence means 'In my bedroom ___ a lamp.' Which word means 'there is'?"],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q05",
        question: "Which is the correct Spanish for 'a red chair'?",
        options: ["una roja silla", "una silla rojo", "una silla roja", "un silla roja"],
        answerIndex: 2,
        explanation:
          "Colours go **after** the noun and agree with it: *silla* is feminine, so *roja*. *Una roja silla* uses English word order; *una silla rojo* forgets the agreement; *un silla* has the wrong article.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["Is *silla* masculine or feminine? And where does the colour go?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q06",
        question: "What is the plural of *el ordenador*?",
        options: ["los ordenadores", "los ordenadors", "las ordenadores", "los ordenadoras"],
        answerIndex: 0,
        explanation:
          "Nouns ending in a consonant add **-es**: *ordenador → ordenadores*, and *el → los*. *Ordenadors* adds only -s (that's for vowel endings), and *las* would make it feminine.",
        difficulty: "core",
        guideRef: "furniture",
        hints: ["Does *ordenador* end in a vowel or a consonant?", "Consonant → add *-es*; the article *el* becomes *los*."],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q07",
        question: "Complete the sentence:\n\n    La lámpara está al lado ___ armario.",
        options: ["de el", "de la", "al", "del"],
        answerIndex: 3,
        explanation:
          "*Al lado de* + *el armario* → *de + el* contracts to **del**: *al lado del armario*. *De el* is never written, and *de la* is for feminine nouns (*al lado de la cama*).",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: ["*Armario* is masculine: *el armario*.", "What happens when *de* meets *el*?"],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q08",
        question:
          "Read the text.\n\n> Me llamo Wei Ling y vivo en un piso en Singapur. Mi dormitorio es pequeño pero muy cómodo. Hay una cama, un escritorio y una estantería con muchos libros. El escritorio está debajo de la ventana porque me gusta la luz natural. No hay televisión en mi dormitorio, pero tengo un ordenador portátil. Las cortinas son azules y la alfombra es blanca.\n\nWhy is Wei Ling's desk under the window?",
        options: ["There is no space anywhere else.", "She likes natural light.", "Her bedroom is small.", "Her laptop needs to be near the window."],
        answerIndex: 1,
        explanation:
          "The text says *porque me gusta la luz natural* — 'because I like natural light'. Her room *is* small (*pequeño*), but that is not the reason she gives for the desk's position.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["Find the sentence with *el escritorio*.", "Reasons come after *porque*."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q09",
        question:
          "Read the text.\n\n> Soy Javier. Comparto mi dormitorio con mi hermano menor, Pablo. Hay dos camas: mi cama está cerca de la puerta y la cama de Pablo está cerca de la ventana. Entre las camas hay una mesita de noche con una lámpara verde. Pablo tiene muchos pósteres de fútbol en la pared. A mí no me gustan porque son feos. ¡Prefiero los pósteres de música!\n\nWhat is between the two beds?",
        options: ["a green rug", "a bedside table with a green lamp", "Pablo's football posters", "a chest of drawers with a mirror"],
        answerIndex: 1,
        explanation:
          "*Entre las camas hay una mesita de noche con una lámpara verde* — a bedside table with a green lamp. The football posters are *en la pared* (on the wall), not between the beds.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: ["Which preposition means 'between'?", "Find *entre* in the text and read what comes after *hay*."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q10",
        question: "Which sentence is correct?",
        options: [
          "Hay el ordenador en mi escritorio.",
          "El ordenador hay en mi escritorio.",
          "El ordenador está en mi escritorio.",
          "El ordenador es en mi escritorio.",
        ],
        answerIndex: 2,
        explanation:
          "To say where a specific thing (*el ordenador*) is, use *está*. *Hay* never goes with *el/la* — 'Hay el ordenador' is a classic slip — and *es* (ser) is not used for location.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["Is this saying something exists, or saying where a known thing is?", "*El/la* + noun → *está*; *un/una* + noun → *hay*."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q11",
        question: "Choose the correct word for 'grey':\n\n    Tengo dos lámparas ___.",
        options: ["grises", "gris", "grisas", "grieses"],
        answerIndex: 0,
        explanation:
          "*Gris* ends in a consonant, so the plural adds **-es**: *grises*. It has no separate feminine form, so *grisas* is wrong, and plain *gris* doesn't agree with the plural *lámparas*.",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["*Lámparas* is plural — the colour must be plural too.", "*Gris* ends in a consonant: how do consonant words make their plural?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q12",
        question:
          "Read the text.\n\n> Me llamo Priya. Mi hermano Marcus y yo tenemos dormitorios diferentes. Mi dormitorio es pequeño y tranquilo. Su dormitorio es más grande, pero siempre está desordenado: sus libros están en el suelo y su ropa está encima de la silla. ¡Nuestro gato duerme en mi cama!\n\nWhose clothes are on the chair?",
        options: ["Priya's", "their mother's", "nobody's — they are in the wardrobe", "Marcus's"],
        answerIndex: 3,
        explanation:
          "After Priya talks about her own room, *su dormitorio* means **his** room — Marcus's. So *su ropa está encima de la silla* = his clothes are on the chair. The cat sleeps on Priya's bed (*mi cama*).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["*Su* can mean his, her or their — use the context.", "Whose room is *su dormitorio*: the one that is bigger and messy?"],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q13",
        question: "Which sentence contains a mistake?",
        options: [
          "Comparto mi dormitorio con mi hermana.",
          "Me encanta mi dormitorio porque es grande.",
          "Me gusta mis pósteres porque son bonitos.",
          "Mi dormitorio es pequeño pero cómodo.",
        ],
        answerIndex: 2,
        explanation:
          "*Mis pósteres* is plural, so it must be *me gustan*: **Me gustan mis pósteres** porque son bonitos. The verb agrees with the thing that is liked. The other three sentences are all correct.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["Check each verb against its subject.", "With *gustar*, the 'subject' is the thing you like.", "Singular thing → *gusta*; plural things → *gustan*."],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q14",
        question: "Choose the best translation:\n\n    There are two chairs next to the wardrobe and the lamp is on the bedside table.",
        options: [
          "Están dos sillas al lado del armario y la lámpara hay encima de la mesita de noche.",
          "Hay dos sillas al lado del armario y la lámpara está encima de la mesita de noche.",
          "Hay dos sillas al lado de el armario y hay la lámpara encima de la mesita de noche.",
          "Hay dos sillas al lado del armario y la lámpara es encima de la mesita de noche.",
        ],
        answerIndex: 1,
        explanation:
          "'There are two chairs' introduces new things → *hay dos sillas*. 'The lamp is on…' places a known thing → *la lámpara está*. Other versions swap *hay* and *está*, write *de el* instead of *del*, or use *es* for location.",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "Split the sentence into two halves and decide *hay* or *está* for each.",
          "A number (*dos*) → *hay*; *the* lamp → *está*.",
          "Finally check *de + el* and that no *es* is used for location.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q15",
        question:
          "Read the text.\n\n> Hola, soy Carmen. Vivo en Sevilla con mis padres y mi hermana Lucía. Lucía y yo compartimos un dormitorio y, la verdad, es un desastre. Su ropa está en el suelo, debajo de la cama y encima de mi escritorio. Yo siempre pongo mis cosas en el armario. Este verano vamos a cambiar de casa y voy a tener mi propio dormitorio. ¡Qué bien!\n\nWhat can you infer about Carmen?",
        options: [
          "She is tidier than her sister and is looking forward to having her own room.",
          "She is messy and doesn't want to move house.",
          "She already has her own bedroom in Sevilla.",
          "Her sister's clothes are always in the wardrobe.",
        ],
        answerIndex: 0,
        explanation:
          "Lucía's clothes (*su ropa*) are all over the floor, but Carmen says *Yo siempre pongo mis cosas en el armario* — she is the tidy one. *Voy a tener mi propio dormitorio. ¡Qué bien!* shows she's looking forward to it. She doesn't have her own room yet: they *compartimos un dormitorio*.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Whose clothes are on the floor — and where does Carmen put her things?",
          "Look for the future: *vamos a… / voy a…*.",
          "How does *¡Qué bien!* tell you she feels?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q16",
        question: "What is the plural of *el póster*?",
        options: ["los posteres", "las pósteres", "los pósters", "los pósteres"],
        answerIndex: 3,
        explanation:
          "*El póster* ends in a consonant, so it adds **-es** and **keeps** its written accent: **los pósteres**. Many learners drop the accent (*los posteres*) by over-applying the *televisión → televisiones* rule, or copy the English plural (*los pósters*). Because *el póster* is masculine, the plural article is *los*, not *las*.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "*Póster* ends in a consonant — what ending do Spanish nouns add after a consonant?",
          "Unlike *televisión*, *póster* keeps its written accent in the plural.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q17",
        question: "Your bookcase is to the left of the desk. Which sentence says this correctly?",
        options: [
          "La estantería está a la izquierda de el escritorio.",
          "La estantería está a la izquierda de la escritorio.",
          "La estantería está a la izquierda del escritorio.",
          "La estantería es a la izquierda del escritorio.",
        ],
        answerIndex: 2,
        explanation:
          "Location uses *está*, 'to the left of' is *a la izquierda de*, and *de + el escritorio* contracts to **del escritorio**. Common traps are leaving *de el* uncontracted, using *de la* with a masculine noun, or using *es* (*ser*) instead of *está* (*estar*) for location.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Check the verb first: location always uses *estar*.",
          "*Escritorio* is masculine (*el escritorio*), so what happens to *de + el*?",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q18",
        question: "Complete the sentence:\n\n    Mi ropa ___ en el armario.",
        options: ["está", "están", "hay", "es"],
        answerIndex: 0,
        explanation:
          "In Spanish, *la ropa* ('clothes') is **singular**, so it takes the singular location verb **está**: *Mi ropa está en el armario.* A very common trap is choosing *están* because 'clothes' is plural in English; *es* is wrong for location, and *hay* cannot follow a possessive like *mi ropa*.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Look at the possessive *mi* (not *mis*): is *ropa* singular or plural in Spanish?",
          "We are saying **where** specific clothes are — choose the matching form of *estar*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q19",
        question: "Which sentence uses Spanish accents accurately?",
        options: [
          "Tú dormitorio es moderno, pero mi cama es más cómoda.",
          "Tu dormitorio es moderno, pero mí cama es más cómoda.",
          "Tu dormitorio es moderno, pero mi cama es más comoda.",
          "Tu dormitorio es moderno, pero mi cama es más cómoda.",
        ],
        answerIndex: 3,
        explanation:
          "The possessives *tu* ('your') and *mi* ('my') have **no** written accent, while *más* ('more') and *cómoda* ('comfortable') both require one: **Tu dormitorio es moderno, pero mi cama es más cómoda.** Students often slip into *tú* ('you') or *mí* ('me') before a noun, or forget the accent on *cómoda*.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "Compare *tu* (your) vs *tú* (you), and *mi* (my) vs *mí* (me).",
          "Check whether the adjective *cómoda* also needs a written accent.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m1-q20",
        question: "Choose the best Spanish translation:\n\n    My bedroom is tidier than my brother's bedroom.",
        options: [
          "Mi dormitorio está más ordenado como el dormitorio de mi hermano.",
          "Mi dormitorio está más ordenado que el dormitorio de mi hermano.",
          "Mi dormitorio está más ordenado que mi hermano's dormitorio.",
          "Mi dormitorio está más ordenada que el dormitorio de mi hermano.",
        ],
        answerIndex: 1,
        explanation:
          "A room's tidiness (*ordenado*) is a changeable state, so Spanish uses **estar**: *está más ordenado que*, and 'my brother's bedroom' is *el dormitorio de mi hermano* (no *'s* in Spanish). A frequent trap is writing *como* instead of *que* after *más*, copying English *'s*, or making *ordenada* feminine when *dormitorio* is masculine.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Tidiness is a temporary state of a room — does that use *ser* or *estar*?",
          "Spanish has no apostrophe *s*: how do you express 'my brother's bedroom'?",
          "Check that *ordenado* agrees with masculine *el dormitorio*.",
        ],
        strategy: "Eliminate options",
      },
    ],
  },

  // ============================== MCQ Paper 2 ==============================
  {
    id: "mi-dormitorio-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q01",
        question: "What does *la estantería* mean?",
        options: ["the stairs", "the mirror", "the desk", "the bookcase / shelves"],
        answerIndex: 3,
        explanation:
          "*La estantería* is a bookcase or set of shelves (*un estante* is one shelf). The stairs are *la escalera*, the mirror *el espejo* and the desk *el escritorio*.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["It's where you keep your books."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q02",
        question: "Which article goes with *sofá*?",
        options: ["la", "el", "las", "una"],
        answerIndex: 1,
        explanation:
          "It's **el sofá** — masculine, even though it ends in *-a*. Many learners write *la sofá* because of the final *-á*. *Las* is plural, and *una* is feminine too.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["Careful: not every word ending in *-a* is feminine."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q03",
        question: "How do you say 'behind' in Spanish?",
        options: ["detrás de", "delante de", "debajo de", "dentro de"],
        answerIndex: 0,
        explanation:
          "*Detrás de* = behind: *La silla está detrás de la puerta.* *Delante de* is its opposite (in front of); *debajo de* is under; *dentro de* is inside.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["Its opposite is *delante de* (in front of)."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q04",
        question: "Choose the correct word for 'green':\n\n    Las cortinas son ___.",
        options: ["verde", "verdas", "verdes", "verdos"],
        answerIndex: 2,
        explanation:
          "*Verde* is the same for masculine and feminine; for the plural add *-s*: *las cortinas son verdes*. There is no *verdas* or *verdos*, and *verde* alone doesn't agree with plural *cortinas*.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["*Cortinas* is plural. *Verde* ends in a vowel — what do you add?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q05",
        question: "You are talking to a friend. Which phrase means 'your lamp'?",
        options: ["su lámpara", "tus lámpara", "tú lámpara", "tu lámpara"],
        answerIndex: 3,
        explanation:
          "*Tu* (no accent) = your (one friend): **tu lámpara**. *Tú* with an accent means 'you', not 'your'. *Tus* is for plural things (*tus lámparas*), and *su* is for his/her/their or polite 'your'.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["One lamp, one friend — and watch the accent: *tu* or *tú*?"],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q06",
        question:
          "Read the text.\n\n> ¡Hola! Me llamo Arjun y vivo en un condominio en Singapur. Mi dormitorio es bastante grande y muy luminoso. Hay una cama grande, un armario blanco y un escritorio moderno. Encima del escritorio hay un ordenador y una lámpara amarilla. Delante de la cama hay una alfombra gris. Me encanta mi dormitorio porque tiene aire acondicionado: ¡en Singapur siempre hace calor!\n\nWhat is in front of Arjun's bed?",
        options: ["a yellow lamp", "a grey rug", "a white wardrobe", "a modern desk"],
        answerIndex: 1,
        explanation:
          "*Delante de la cama hay una alfombra gris* — a grey rug is in front of the bed. The yellow lamp is *encima del escritorio* (on the desk).",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: ["Which preposition means 'in front of'?", "Find *delante de* in the text."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q07",
        question:
          "Read the text.\n\n> Me llamo Sofía. Mi dormitorio no es muy grande, pero me gusta mucho. Las paredes son rosa y hay muchos pósteres de mis grupos favoritos. Al lado de la ventana hay una cómoda con un espejo. Lo malo es que no hay estantería, así que mis libros están en el suelo, debajo de la cama.\n\nWhere are Sofía's books?",
        options: ["on the bookcase", "on the chest of drawers", "on the floor, under the bed", "next to the mirror"],
        answerIndex: 2,
        explanation:
          "*No hay estantería* (there's no bookcase), *así que mis libros están en el suelo, debajo de la cama* — on the floor under the bed. 'On the bookcase' is the trap: the text says she hasn't got one.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["Find *mis libros*.", "*En el suelo* = on the floor; *debajo de* = under."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q08",
        question: "Choose the correct translation of 'There isn't a television in my bedroom.'",
        options: [
          "No hay televisión en mi dormitorio.",
          "No está televisión en mi dormitorio.",
          "Hay no televisión en mi dormitorio.",
          "No es televisión en mi dormitorio.",
        ],
        answerIndex: 0,
        explanation:
          "The negative of *hay* is **no hay**, and Spanish normally drops *un/una* after it: *No hay televisión.* *No* always goes **before** the verb, so *hay no* is wrong; *está* and *es* don't mean 'there is'.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["'There is' = *hay*. Where does *no* go in Spanish?", "After *no hay* you usually leave out *un/una*."],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q09",
        question: "What is the plural of *la televisión*?",
        options: ["las televisiones", "las televisións", "las televisiónes", "los televisiones"],
        answerIndex: 0,
        explanation:
          "Add *-es* to the final consonant: *televisiones*. The accent **disappears** because the stress now falls naturally on *-sio-*. *Televisiónes* keeps an accent it no longer needs, and *los* makes it masculine.",
        difficulty: "core",
        guideRef: "furniture",
        hints: ["Consonant ending → add *-es*.", "Say *televisiones* aloud: does it still need a written accent?"],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q10",
        question: "Complete the sentence:\n\n    Mis zapatillas ___ debajo de la cama.",
        options: ["hay", "son", "está", "están"],
        answerIndex: 3,
        explanation:
          "We're saying **where** a known thing is (*mis zapatillas*), so use *estar* — and it's plural, so **están**. *Está* is singular, *son* (ser) isn't used for location, and *hay* can't follow a definite subject like *mis zapatillas*.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["Is this about existence or location?", "*Zapatillas* is plural — singular or plural verb?"],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q11",
        question: "Which is correct for 'two brown chairs'?",
        options: ["dos sillas marrónes", "dos sillas marrón", "dos sillas marrones", "dos marrones sillas"],
        answerIndex: 2,
        explanation:
          "*Marrón* + *-es* = **marrones** — and the accent drops because the stress stays on *-ro-* naturally. *Marrónes* keeps an unnecessary accent; *sillas marrón* doesn't agree; *marrones sillas* uses English word order.",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["The colour goes after the noun and must be plural.", "Adding a syllable can make a written accent unnecessary — say it aloud."],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q12",
        question:
          "Read the text.\n\n> Hana vive en un piso HDB en Singapur con su familia. Comparte su dormitorio con su hermana mayor, Mei. Hana duerme en la cama de arriba de la litera y Mei duerme en la cama de abajo. Solo hay un escritorio y Mei siempre lo usa, así que Hana hace los deberes en la mesa de la cocina. Hana dice: «Me gusta compartir, pero necesito más espacio.»\n\n(*la litera* = bunk bed)\n\nWhere does Hana do her homework?",
        options: ["at the desk in her bedroom", "at the kitchen table", "on the top bunk", "in the living room"],
        answerIndex: 1,
        explanation:
          "*Mei siempre lo usa* (Mei always uses the desk), *así que Hana hace los deberes en la mesa de la cocina* — at the kitchen table. The top bunk is where she **sleeps**, not where she studies.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["*Hacer los deberes* = to do homework. Find it in the text.", "*Así que* (so) introduces the result."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q13",
        question:
          "Your bed is on the other side of the room, facing the door across the floor. Which phrase describes the bed's position most precisely?",
        options: ["delante de la puerta", "enfrente del puerta", "detrás de la puerta", "enfrente de la puerta"],
        answerIndex: 3,
        explanation:
          "*Enfrente de* = opposite / facing, with space in between: **enfrente de la puerta**. *Delante de la puerta* means right in front of the door (blocking it). *Enfrente del puerta* gets the gender wrong — *puerta* is feminine, so *de la*.",
        difficulty: "challenge",
        guideRef: "prepositions-of-place",
        hints: [
          "Two prepositions look similar: one means 'directly in front of', the other 'opposite / facing'.",
          "There's a whole room between the bed and the door.",
          "Then check the gender of *puerta*.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q14",
        question:
          "Read the text.\n\n> Mi hermano Diego tiene quince años. Su dormitorio está al lado del mío. En su habitación hay una guitarra eléctrica, un amplificador y una batería. Sus pósteres son de grupos de rock. Encima de su escritorio no hay libros: hay auriculares y partituras. ¡Por la noche no puedo dormir!\n\n(*el mío* = mine; *la batería* = drum kit; *las partituras* = sheet music)\n\nWhy can't the writer sleep at night?",
        options: [
          "Diego makes a lot of noise with his instruments next door.",
          "The writer's bed is uncomfortable.",
          "Diego studies late with the light on.",
          "There are too many posters in the writer's room.",
        ],
        answerIndex: 0,
        explanation:
          "The text never says 'because' — you infer it. Diego's room is *al lado del mío* (next to mine) and full of instruments: guitar, amplifier, drum kit. There are *no* books on his desk, so he isn't studying late.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Where is Diego's room compared with the writer's?",
          "What kind of things are in Diego's room?",
          "Put the two facts together — what would keep you awake?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q15",
        question:
          "Read:\n\n    Lucía y Javier son hermanos y comparten un dormitorio. Su dormitorio es grande.\n\nWhat does *su* mean here?",
        options: ["his", "their", "her", "your (informal)"],
        answerIndex: 1,
        explanation:
          "*Su* can mean his, her, their or polite 'your' — context decides. Here two people share the room, so *su dormitorio* = **their** bedroom. 'Your (informal)' would be *tu*.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: ["*Su* has several meanings.", "How many people own this bedroom?"],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q16",
        question: "What is the plural of *la luz* (the light)?",
        options: ["las luzes", "las luzs", "las luces", "los luces"],
        answerIndex: 2,
        explanation:
          "Nouns ending in **-z** change *-z* to **-ces** in the plural, and *la* becomes *las*: **las luces**. Learners commonly write *las luzes* by simply adding *-es*, forget the consonant plural rule (*las luzs*), or switch to masculine *los*.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Look at the final letter of *luz* — *-z* follows a special plural spelling rule.",
          "Keep the article feminine (*la* → *las*).",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q17",
        question: "Complete the sentence:\n\n    La cómoda está ___ el armario y la puerta.",
        options: ["entre", "entre de", "entre del", "al lado"],
        answerIndex: 0,
        explanation:
          "'Between … and …' is **entre … y …**, with **no** *de*: *La cómoda está entre el armario y la puerta.* Because most other prepositions of place end in *de* (*al lado de, delante de*), learners frequently fall into the trap of writing *entre de* or *entre del*. *Al lado* needs *de* and only links to one item, not two joined by *y*.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "There are two landmarks joined by *y* ('and') — which preposition pairs with *y*?",
          "Unlike *delante de* or *debajo de*, this preposition never takes *de*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q18",
        question:
          "Choose the pair of verbs that correctly completes this short description:\n\n    En mi habitación (1) ___ una alfombra roja. La alfombra (2) ___ delante del sofá.",
        options: [
          "(1) está … (2) hay",
          "(1) hay … (2) es",
          "(1) es … (2) está",
          "(1) hay … (2) está",
        ],
        answerIndex: 3,
        explanation:
          "The sentence first introduces a brand-new item with *una* → **hay**, then locates that now-known item (*la alfombra*) → **está**. Common traps are swapping *hay* and *está*, or using *es* (*ser*) instead of *está* (*estar*) to give the rug's location.",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "Look at the article in each sentence: *una alfombra* (new information) vs *la alfombra* (already known).",
          "Which verb introduces existence, and which verb gives location?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q19",
        question: "Which phrase correctly translates 'some orange cushions'?",
        options: [
          "unos cojínes de color naranja",
          "unos cojines de color naranja",
          "unas cojines de color naranja",
          "unos de color naranja cojines",
        ],
        answerIndex: 1,
        explanation:
          "*El cojín* is masculine and **loses** its accent in the plural (*unos cojines*), and *de color naranja* goes **after** the noun without changing: **unos cojines de color naranja**. Watch out for the traps of keeping the accent (*cojínes*), using feminine *unas*, or putting the colour phrase before the noun.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "*El cojín* is masculine — what happens to its written accent when you add *-es*?",
          "Remember where colour expressions go relative to the noun.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m2-q20",
        question:
          "Mateo wants to tell his penfriend what he is going to change in his bedroom next month. Which sentence correctly translates 'In the future I am going to paint the walls green'?",
        options: [
          "En el futuro voy pintar las paredes de verde.",
          "En el futuro voy a pinto las paredes de verde.",
          "En el futuro voy a pintar las paredes de verde.",
          "En el futuro vas a pintar las paredes de verde.",
        ],
        answerIndex: 2,
        explanation:
          "The near future uses *ir* conjugated (*voy* for 'I') + **a** + infinitive (*pintar*): **En el futuro voy a pintar las paredes de verde.** Learners often drop the required *a* (*voy pintar*), conjugate the second verb (*voy a pinto*), or choose the *tú* form (*vas*) instead of *yo* (*voy*).",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "What is the formula for the immediate future ('I am going to…')?",
          "Check the *yo* form of *ir*, the linking preposition *a*, and that the second verb stays in the infinitive.",
        ],
        strategy: "Find the infinitive",
      },
    ],
  },

  // ============================== MCQ Paper 3 ==============================
  {
    id: "mi-dormitorio-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q01",
        question: "What does *el espejo* mean?",
        options: ["the window", "the shelf", "the mirror", "the wall"],
        answerIndex: 2,
        explanation:
          "*El espejo* is the mirror. The window is *la ventana*, a shelf *un estante* and the wall *la pared*.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["You look in it before you leave for school."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q02",
        question: "How do you say 'bedside table' in Spanish?",
        options: ["la mesa del comedor", "la cómoda", "la alfombra", "la mesita de noche"],
        answerIndex: 3,
        explanation:
          "*La mesita de noche* — literally 'little table of the night'. *La mesa del comedor* is the dining table, *la cómoda* the chest of drawers and *la alfombra* the rug.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["*-ita* makes things small, and *noche* is night."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q03",
        question: "What does *cerca de* mean?",
        options: ["far from", "around", "between", "near"],
        answerIndex: 3,
        explanation:
          "*Cerca de* = near / close to: *Mi casa está cerca del colegio.* Its opposite is *lejos de* (far from). 'Between' is *entre*.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["Its opposite is *lejos de*."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q04",
        question: "Complete the question 'What is there in your bedroom?':\n\n    ¿Qué ___ en tu dormitorio?",
        options: ["está", "hay", "es", "están"],
        answerIndex: 1,
        explanation:
          "'What is there in your bedroom?' asks what exists → **¿Qué hay…?** The answer will be *Hay una cama, un armario…*. *Está/están* are for where a known thing is (*¿Dónde está…?*).",
        difficulty: "warmup",
        guideRef: "hay-vs-esta",
        hints: ["The question means 'What is there in your bedroom?'"],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q05",
        question: "Which colour word has exactly the same form in *el sofá ___* and *la silla ___*?",
        options: ["negro", "blanco", "rosa", "amarillo"],
        answerIndex: 2,
        explanation:
          "*Rosa* (pink) comes from the name of a flower and doesn't change: *el sofá rosa, la silla rosa*. *Negro, blanco* and *amarillo* change *-o → -a*: *la silla negra / blanca / amarilla*.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["Three of these end in *-o* and switch to *-a* for a feminine noun."],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q06",
        question: "Complete the sentence:\n\n    La lámpara está cerca ___ libros.",
        options: ["del", "de las", "de el", "de los"],
        answerIndex: 3,
        explanation:
          "*Libros* is masculine plural → *los libros* → **de los libros**. Only *de + el* contracts (to *del*); *de + los* never does. *De las* would need a feminine noun.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: ["What article goes with *libros*?", "Does *de + los* contract, or only *de + el*?"],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q07",
        question:
          "Read the text.\n\n> Me llamo Ravi. En mi dormitorio hay una cama, un escritorio y dos sillas. Mi ordenador está encima del escritorio y mi mochila está debajo de la silla. Entre la cama y el armario hay una ventana muy grande. Me gusta mucho mi dormitorio, pero mi hermana dice que es un poco oscuro porque las cortinas son negras.\n\nWhy does Ravi's sister think the room is dark?",
        options: [
          "because the window is small",
          "because there is no lamp",
          "because the desk is under the window",
          "because the curtains are black",
        ],
        answerIndex: 3,
        explanation:
          "*Mi hermana dice que es un poco oscuro porque las cortinas son negras* — because the curtains are black. The window is actually *muy grande*, so 'the window is small' contradicts the text.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["Find *mi hermana dice que…*.", "The reason follows *porque*."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q08",
        question:
          "Read the advert.\n\n> SE ALQUILA: habitación para estudiante en el centro de Madrid. La habitación es grande y luminosa. Hay una cama individual, un escritorio, una silla y un armario empotrado. No hay televisión, pero hay wifi. La ventana está enfrente de la cama y da a un parque. El baño está al lado de la habitación. Precio: 400 euros al mes.\n\n(*se alquila* = for rent; *empotrado* = built-in)\n\nWhich statement is TRUE?",
        options: [
          "The room has a TV but no wifi.",
          "The window is opposite the bed.",
          "The bathroom is inside the bedroom.",
          "It costs 400 euros a week.",
        ],
        answerIndex: 1,
        explanation:
          "*La ventana está enfrente de la cama* = the window is opposite the bed. The advert says the reverse about TV and wifi (*no hay televisión, pero hay wifi*), the bathroom is *al lado de* (next to) the room, and *al mes* means per month.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["Check each statement against the advert one at a time.", "*Enfrente de* = opposite; *al mes* = per month."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q09",
        question: "How do you ask 'Is there a desk in your bedroom?'",
        options: [
          "¿Está un escritorio en tu dormitorio?",
          "¿Es un escritorio en tu dormitorio?",
          "¿Hay un escritorio en tu dormitorio?",
          "¿Hay el escritorio en tu dormitorio?",
        ],
        answerIndex: 2,
        explanation:
          "'Is there…?' is simply *¿Hay…?* — the same word as 'there is', with question marks. It takes *un/una*, so *¿Hay el escritorio…?* is wrong, and *está/es* don't mean 'is there'.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: ["'There is' = *hay*. How do you turn it into a question?", "Which article goes with *hay*: *un* or *el*?"],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q10",
        question: "Which phrase means 'the white curtains'?",
        options: ["las cortinas blancas", "las cortinas blanco", "las cortinas blancos", "las cortina blancas"],
        answerIndex: 0,
        explanation:
          "*Cortinas* is feminine plural, so the colour is feminine plural: **blancas**. *Blanco* doesn't agree at all, *blancos* is masculine, and *las cortina* mixes a plural article with a singular noun.",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["Gender and number of *cortinas*?", "Feminine plural ending: *-as*."],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q11",
        question: "Complete with the correct words for 'our':\n\n    ___ habitación es pequeña, pero ___ salón es grande.",
        options: ["Nuestra … nuestro", "Nuestro … nuestro", "Nuestra … nuestra", "Nuestros … nuestro"],
        answerIndex: 0,
        explanation:
          "*Nuestro* agrees with the thing owned: *la habitación* → **nuestra**, *el salón* → **nuestro**. The owners ('we') don't change it — only the gender and number of the noun after it.",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: ["*Habitación* is feminine; *salón* is masculine.", "*Nuestro* behaves like an adjective ending in *-o*."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q12",
        question: "Which sentence correctly gives an opinion with a reason?",
        options: [
          "Me encantan mi dormitorio porque es cómodo.",
          "Me encanta mi dormitorio porque es cómodo.",
          "Me encanta mi dormitorio porque soy cómodo.",
          "Me encanta mi dormitorio porque es cómoda.",
        ],
        answerIndex: 1,
        explanation:
          "One bedroom → *me encanta* (singular). The bedroom is comfortable → *es cómodo* (masculine, like *dormitorio*). *Me encantan* is for plural things, *soy cómodo* says 'I am comfortable', and *cómoda* doesn't agree with *dormitorio*.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: ["Singular or plural thing loved?", "Who or what is comfortable — and is it masculine or feminine?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q13",
        question: "Which sentence is correct for 'I have a black desk and a black chair' (said in one go)?",
        options: [
          "Tengo un escritorio y una silla negras.",
          "Tengo un escritorio negros y una silla.",
          "Tengo un escritorio y una silla negros.",
          "Tengo un escritorio y una silla negres.",
        ],
        answerIndex: 2,
        explanation:
          "When one adjective describes a masculine **and** a feminine noun together, Spanish uses the **masculine plural**: *un escritorio y una silla negros*. *Negras* only matches the chair, *negres* isn't a word, and putting *negros* after the singular *escritorio* doesn't agree.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "The colour describes two things — so it must be plural.",
          "One noun is masculine and one feminine. Which gender 'wins' in Spanish?",
          "Mixed group → masculine plural, just like *ellos* for a boy and a girl.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q14",
        question:
          "Choose the best translation:\n\n    In our bedroom there are two beds: my bed is near the door and my brother's is near the window.",
        options: [
          "En nuestro dormitorio están dos camas: mi cama hay cerca de la puerta y la de mi hermano hay cerca de la ventana.",
          "En nuestro dormitorio hay dos camas: mi cama está cerca de la puerta y mi hermano's está cerca de la ventana.",
          "En nuestra dormitorio hay dos camas: mi cama está cerca de la puerta y la de mi hermano está cerca del ventana.",
          "En nuestro dormitorio hay dos camas: mi cama está cerca de la puerta y la de mi hermano está cerca de la ventana.",
        ],
        answerIndex: 3,
        explanation:
          "*Hay dos camas* (new things, with a number), then *está* for where each bed is. Spanish has no 's: 'my brother's (bed)' = **la de mi hermano** (*la* stands for *la cama*). The other versions swap *hay/está*, copy the English 's, or get genders wrong (*nuestra dormitorio*, *del ventana*).",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "Check *hay* vs *está* in each clause first.",
          "Spanish has no apostrophe s — how do you say 'my brother's'?",
          "*La de mi hermano* = 'the one of my brother'. Finally check every gender.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q15",
        question:
          "Read the postcard.\n\n> Querida Sofía: Te escribo desde Málaga. ¡Por fin tengo mi propio dormitorio! Es pequeño, pero tiene un balcón y desde la cama veo el mar. Mi hermano dice que es el peor dormitorio de la casa porque no hay espacio para un escritorio. A mí no me importa: hago los deberes en el balcón. ¡Te va a encantar! Un abrazo, Zara\n\nWhich statement best sums up Zara's attitude?",
        options: [
          "She values the sea view more than having lots of space.",
          "She agrees with her brother that it's the worst room in the house.",
          "She is annoyed that there's no room for a desk.",
          "She still shares a bedroom and wants her own.",
        ],
        answerIndex: 0,
        explanation:
          "*¡Por fin…!* and *desde la cama veo el mar* show she's delighted, and *A mí no me importa* ('I don't mind') shows the lack of a desk doesn't bother her — she studies on the balcony. It's her brother, not Zara, who calls it *el peor dormitorio*.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Who says it's the worst room — Zara or someone else?",
          "What does *A mí no me importa* mean?",
          "What does she see from her bed, and how does *¡Por fin!* sound?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q16",
        question:
          "A friend from Mexico mentions *la recámara* and *la computadora*. Which Spanish words used in Spain match these two items?",
        options: [
          "la cámara y el móvil",
          "el dormitorio y el ordenador",
          "la estantería y la televisión",
          "el armario y el escritorio",
        ],
        answerIndex: 1,
        explanation:
          "In Mexico, a bedroom is often called *la recámara* (= *el dormitorio* or *la habitación* in Spain) and a computer is *la computadora* (= *el ordenador* in Spain). A classic false-friend trap is confusing *la recámara* with *la cámara* ('camera').",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Look closely at *la computadora* — that cognate gives away the second item immediately.",
          "Don't be misled by the false friend *cámara*: *la recámara* is a room in the house.",
        ],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q17",
        question: "Complete the sentence:\n\n    El espejo está a la derecha ___ cortinas.",
        options: ["de las", "del", "de la", "de los"],
        answerIndex: 0,
        explanation:
          "*Cortinas* is feminine plural (*las cortinas*), and *de + las* never contracts: **a la derecha de las cortinas**. Learners often over-use *del* after every place preposition, or forget to match plural *cortinas* with plural *las* instead of singular *la*.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "What is the gender and number of *cortinas*?",
          "Remember that only *de + el* contracts; *de la, de los, de las* never change.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q18",
        question:
          "Your mum calls up the stairs to you and your sister in Spain:\n\n    ¡Chicas! ¿Dónde ___?\n\nWhich form of *estar* completes her question?",
        options: ["estás", "estamos", "estáis", "están"],
        answerIndex: 2,
        explanation:
          "Speaking directly to two daughters in Spain uses *vosotros / vosotras*, whose present-tense form of *estar* is **estáis** (with an accent on *á*). *Estás* is singular *tú*, *estamos* means 'we are', and *están* is 'they are' (or polite plural *ustedes*).",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "She is talking directly to **more than one** person in Spain — which subject pronoun is that?",
          "Check the *vosotros/vosotras* ending of *estar* and watch the written accent.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q19",
        question:
          "A teacher in Spain speaks to two brothers who share a room. How does she ask 'Where are your desks?' using *vosotros*?",
        options: [
          "¿Dónde están vuestras escritorios?",
          "¿Dónde están vuestros escritorios?",
          "¿Dónde está vuestros escritorios?",
          "¿Dónde están vuestro escritorios?",
        ],
        answerIndex: 1,
        explanation:
          "*Vuestro* agrees in gender and number with the **thing owned**: *escritorios* is masculine plural, so **vuestros escritorios**, and a plural subject takes **están**. Common traps are using singular *está* or *vuestro*, or picking feminine *vuestras*.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "Like *nuestro*, *vuestro* changes for both gender and number of the noun after it.",
          "Check that the verb *estar* also agrees with plural *escritorios*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m3-q20",
        question:
          "Read the text.\n\n> Soy Álvaro y vivo en Córdoba. En agosto hace mucho calor, así que por la tarde mi madre siempre baja las persianas de mi habitación. Así el dormitorio está oscuro pero fresco, y puedo estudiar tranquilo en mi escritorio.\n\n(*fresco* = cool)\n\nWhy does Álvaro's mother lower the *persianas* in the afternoon?",
        options: [
          "To keep the bedroom shaded and cool during the summer heat.",
          "Because the curtains are broken and need replacing.",
          "So Álvaro can go to sleep early in the afternoon.",
          "Because there is too much noise outside his desk.",
        ],
        answerIndex: 0,
        explanation:
          "The text explains *En agosto hace mucho calor, así que… baja las persianas… Así el dormitorio está oscuro pero fresco* — Spanish roller shutters (*persianas*) keep the summer heat out so the room stays cool. Álvaro uses the cool room to study (*puedo estudiar*), not to sleep.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Look at the cause (*hace mucho calor*) linked by *así que* ('so').",
          "What does *oscuro pero fresco* tell you about the result, and what does Álvaro do afterwards?",
        ],
        strategy: "Use context",
      },
    ],
  },

  // ============================== MCQ Paper 4 ==============================
  {
    id: "mi-dormitorio-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q01",
        question: "What does *el ventilador* mean?",
        options: ["the window", "the fan", "the curtain", "the air conditioning"],
        answerIndex: 1,
        explanation:
          "*El ventilador* is the fan (linked to English 'ventilator'). Don't confuse it with *la ventana* ('window'), which looks similar at the start; 'air conditioning' is *el aire acondicionado* and 'curtain' is *la cortina*.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["Think of the English word 'ventilate' — it circulates air in a hot room."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q02",
        question: "What is the opposite of *cerca de*?",
        options: ["detrás de", "debajo de", "enfrente de", "lejos de"],
        answerIndex: 3,
        explanation:
          "*Cerca de* means 'near / close to', so its opposite is **lejos de** ('far from'). *Detrás de* means 'behind', *debajo de* means 'under', and *enfrente de* means 'opposite / facing'.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["*Cerca de* = near — which phrase means 'far from'?"],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q03",
        question: "Complete the sentence:\n\n    ___ muchos libros en la estantería.",
        options: ["Hay", "Están", "Son", "Tienen"],
        answerIndex: 0,
        explanation:
          "**Hay** means both 'there is' and 'there are' and pairs with *muchos/muchas* to say something exists: *Hay muchos libros en la estantería.* A common trap is picking *están* because *muchos libros* is plural, but *hay* never changes for plural.",
        difficulty: "warmup",
        guideRef: "hay-vs-esta",
        hints: ["'There are lots of books' — does 'there are' change to a plural form in Spanish?"],
        strategy: "Translate back to check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q04",
        question: "What does the colour *morado* mean in English?",
        options: ["brown", "orange", "purple", "grey"],
        answerIndex: 2,
        explanation:
          "*Morado* means **purple** (and agrees like an *-o* colour: *morado, morada, morados, moradas*). Learners sometimes confuse it with *marrón* ('brown') because both start with *m-*; 'orange' is *naranja* and 'grey' is *gris*.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["Don't confuse it with *marrón* (brown) — it's the colour of blackberries (*moras*)."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q05",
        question: "Which connective means 'however' when contrasting two ideas about your bedroom?",
        options: ["además", "sin embargo", "ya que", "también"],
        answerIndex: 1,
        explanation:
          "**Sin embargo** means 'however' (e.g. *Me encanta mi dormitorio; sin embargo, es un poco pequeño*). A common trap is mixing up upgrade connectives: *además* means 'what's more / furthermore', *ya que* means 'because / since', and *también* means 'also'.",
        difficulty: "warmup",
        guideRef: "describing-my-room",
        hints: ["It introduces a contrast, a bit stronger than *pero* ('but')."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q06",
        question: "Which of these bedroom nouns takes the feminine article *la*?",
        options: ["ordenador", "sofá", "ventilador", "habitación"],
        answerIndex: 3,
        explanation:
          "Nouns ending in **-ión** are nearly always feminine: **la habitación**. Nouns ending in *-or* (*el ordenador, el ventilador*) are usually masculine, and *el sofá* is the famous masculine exception ending in *-a*.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Use the gender-detective rules for word endings (*-or* vs *-ión*).",
          "Watch out for the masculine exception that ends in *-á*.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q07",
        question: "What is the plural of *la pared* (the wall)?",
        options: ["las paredes", "las pareds", "los paredes", "las paredas"],
        answerIndex: 0,
        explanation:
          "*Pared* ends in a consonant (*-d*), so it adds **-es**, and feminine *la* becomes *las*: **las paredes**. A frequent exam mistake is writing *las pareds* by adding only *-s*, or changing the article to masculine *los*.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Does *pared* end in a vowel or a consonant?",
          "Keep the noun's original gender when making the article plural.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q08",
        question: "Your clothes are inside the wardrobe. Which sentence describes this naturally?",
        options: [
          "La ropa está encima del armario.",
          "La ropa está debajo del armario.",
          "La ropa está en el armario.",
          "La ropa está delante del armario.",
        ],
        answerIndex: 2,
        explanation:
          "**En** is the all-rounder meaning 'in' or 'on': **La ropa está en el armario.** Writing *encima del armario* is a common trap — *encima de* specifically stresses 'on top of' (resting on the roof of the wardrobe), not inside it.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Think about the exact difference between *en* ('in / on') and *encima de* ('on top of').",
          "Where do clothes normally hang — on top of, under, in front of, or inside?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q09",
        question:
          "Read the text.\n\n> Me llamo Nadia y vivo en Valencia. Mi habitación es pequeña pero muy luminosa porque tiene dos ventanas grandes. Hay una cama, una cómoda blanca y una estantería llena de novelas. No hay escritorio, así que estudio en el salón. Lo mejor es mi alfombra morada delante de la cama.\n\nWhich piece of furniture is missing from Nadia's bedroom?",
        options: ["a chest of drawers", "a desk", "a bookcase", "a rug"],
        answerIndex: 1,
        explanation:
          "The text states *No hay escritorio, así que estudio en el salón* — there is no desk, so she studies in the living room. She *does* have a white chest of drawers (*una cómoda blanca*), a bookcase (*una estantería*) and a purple rug (*mi alfombra morada*).",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Look for the negative expression *no hay* in the passage.",
          "Check what *escritorio* means and why she studies in *el salón*.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q10",
        question: "How do you say 'two yellow bedside tables' in Spanish?",
        options: [
          "dos mesitas de noche amarillas",
          "dos mesitas de noche amarillos",
          "dos mesita de noche amarillas",
          "dos amarillas mesitas de noche",
        ],
        answerIndex: 0,
        explanation:
          "*La mesita de noche* is feminine and pluralises to *mesitas de noche*, with the colour placed **after** the whole noun phrase in feminine plural: **dos mesitas de noche amarillas**. Common traps are using masculine *amarillos*, forgetting the plural *-s* on *mesitas*, or using English word order (*amarillas mesitas de noche*).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "Make *la mesita de noche* plural: which word takes the *-s*?",
          "Put the colour after the full noun phrase and make it feminine plural.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q11",
        question:
          "You ask a close friend where their trainers are:\n\n    ¿Dónde están ___ zapatillas?\n\nWhich word completes the question?",
        options: ["tu", "tú", "tus", "tús"],
        answerIndex: 2,
        explanation:
          "Possessive adjectives agree with the **thing owned**: *zapatillas* is plural, so informal 'your' must be **tus** (with no accent). Learners often write singular *tu* because there is only one friend, or mistakenly add an accent (*tú* = 'you'; *tús* does not exist).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "Is *zapatillas* singular or plural?",
          "Remember that possessive *tu/tus* never carries a written accent.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q12",
        question: "Complete the sentence:\n\n    Mi escritorio está enfrente ___ puerta.",
        options: ["del", "de el", "de las", "de la"],
        answerIndex: 3,
        explanation:
          "*La puerta* is feminine singular, and *de + la* never contracts: **enfrente de la puerta**. A frequent exam slip is writing *del* automatically after every preposition, forgetting that *del* is strictly *de + el*.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Is *puerta* masculine or feminine, singular or plural?",
          "Does *de + la* contract?",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q13",
        question: "Complete the sentence:\n\n    Mis primos ___ un dormitorio muy grande.",
        options: ["comparte", "comparten", "compartimos", "comparto"],
        answerIndex: 1,
        explanation:
          "*Mis primos* ('my cousins') = *ellos*, and *compartir* is a regular *-ir* verb → stem *compart-* + *-en* = **comparten**. *Comparte* is singular ('he/she shares'), *compartimos* is 'we share', and *comparto* is 'I share'.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: [
          "Who is doing the sharing — *yo*, *él*, *nosotros* or *ellos*?",
          "Match the regular *-ir* ending to *ellos*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q14",
        question: "You want to ask your friend 'Where are my posters?' Which question is correct?",
        options: [
          "¿Dónde están mis pósteres?",
          "¿Dónde está mis pósteres?",
          "¿Qué hay mis pósteres?",
          "¿Dónde son mis pósteres?",
        ],
        answerIndex: 0,
        explanation:
          "Asking for the location of known plural items (*mis pósteres*) requires *¿Dónde…?* + plural *estar*: **¿Dónde están mis pósteres?** Common traps are using singular *está*, using *son* (*ser*) for location, or using *¿Qué hay…?* (which asks 'what is there?').",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Choose the question word for 'Where?' and the verb for location.",
          "Check whether *mis pósteres* is singular or plural.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q15",
        question:
          "Read the text.\n\n> Hola, soy Tomás y vivo en Argentina. Mi cuarto es bastante ordenado y tranquilo. Tengo mi propio dormitorio: no comparto con nadie. Encima del escritorio está mi computadora nueva y al lado hay una planta verde. Me gusta mucho mi cuarto ya que puedo leer sin ruido.\n\n(*nadie* = anyone; *sin ruido* = without noise)\n\nWhy does Tomás like his bedroom?",
        options: [
          "Because he shares it with his brother.",
          "Because it is the largest room in the flat.",
          "Because there is a television next to his bed.",
          "Because it is peaceful and he can read without noise.",
        ],
        answerIndex: 3,
        explanation:
          "Tomás writes *Me gusta mucho mi cuarto ya que puedo leer sin ruido* — *ya que* introduces his reason ('because / since I can read without noise'), matching *tranquilo*. Note the Latin American words *cuarto* ('bedroom') and *computadora* ('computer'); he explicitly says *no comparto con nadie*.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: [
          "Find his opinion (*Me gusta mucho…*) and read the linking phrase *ya que* ('because').",
          "Check what *tranquilo* and *sin ruido* mean together.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q16",
        question: "Which pair of plurals follows Spanish written-accent rules **correctly**?",
        options: [
          "el cojín → los cojínes; el póster → los pósteres",
          "el cojín → los cojines; el póster → los posteres",
          "el cojín → los cojines; el póster → los pósteres",
          "el cojín → los cojins; el póster → los pósters",
        ],
        answerIndex: 2,
        explanation:
          "Both nouns end in a consonant and add *-es*. In *los cojines*, the stressed *-ji-* is now second-to-last, so the accent **drops**; in *los pósteres*, the stress stays on the third-to-last syllable (*pós-*), so the accent **stays**. Learners frequently drop *both* accents or keep *both*.",
        difficulty: "challenge",
        guideRef: "furniture",
        hints: [
          "First eliminate any option that doesn't add *-es* after a consonant.",
          "Say *cojines* and *pósteres* aloud: one loses its written accent, while the other keeps it.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q17",
        question:
          "Read the clues about Elena's bedroom layout:\n\n> En el dormitorio de Elena, la cama está contra la pared del norte. La mesita de noche está a la derecha de la cama. El armario está a la izquierda de la cama, y la ventana está enfrente de la cama.\n\n(*contra* = against)\n\nWhich statement MUST be true?",
        options: [
          "The window is right next to the bed.",
          "The bed is between the wardrobe and the bedside table.",
          "The wardrobe is opposite the bed.",
          "The bedside table is behind the bed.",
        ],
        answerIndex: 1,
        explanation:
          "With the wardrobe (*el armario*) to the left of the bed and the bedside table (*la mesita de noche*) to its right, the bed sits **between** them (*entre el armario y la mesita de noche*). The window is *enfrente de* (opposite across the room), not right next to the bed.",
        difficulty: "challenge",
        guideRef: "prepositions-of-place",
        hints: [
          "Sketch the room quickly: put *la cama* along the top wall.",
          "Place *la mesita de noche* on the right and *el armario* on the left — what is in the middle?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q18",
        question: "A student wrote four sentences about her room. Which ONE is completely correct?",
        options: [
          "No hay televisión, pero mi portátil está encima de la cómoda.",
          "No hay la televisión, pero mi portátil está encima de la cómoda.",
          "No hay televisión, pero mi portátil es encima de la cómoda.",
          "No está televisión, pero hay mi portátil encima de la cómoda.",
        ],
        answerIndex: 0,
        explanation:
          "*No hay televisión* drops the article after *no hay*, and *mi portátil está encima de la cómoda* uses *estar* to locate a specific possessed item. The distractors show three classic mistakes: adding *la* after *no hay*, using *es* (*ser*) for location, and swapping *está* and *hay*.",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "Check the first half: how do you say 'there isn't a TV' without an extra article?",
          "Check the second half: specific object (*mi portátil*) + location → which verb?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q19",
        question:
          "Complete the sentence with the correct forms of *nuestro*:\n\n    ___ estanterías son nuevas, pero ___ espejos son viejos.",
        options: [
          "Nuestros … nuestros",
          "Nuestras … nuestras",
          "Nuestra … nuestro",
          "Nuestras … nuestros",
        ],
        answerIndex: 3,
        explanation:
          "*Nuestro* agrees in both gender and number with the **thing owned**: *estanterías* is feminine plural → **Nuestras**, and *espejos* is masculine plural → **nuestros**. Learners often forget the plural *-s* (*nuestra/nuestro*) or use the same gender for both gaps.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "Find the gender and number of *estanterías*, then of *espejos*.",
          "Remember that *nuestro* has four forms: *nuestro, nuestra, nuestros, nuestras*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m4-q20",
        question:
          "Read the text.\n\n> Mi hermana Clara tiene un dormitorio enorme con sofá y balcón. Mi dormitorio es demasiado pequeño para un sofá, pero está mucho más ordenado que el suyo. Además, en mi cuarto hay una silla muy cómoda y una lámpara moderna; sin embargo, voy a pintar las paredes de azul porque ahora son demasiado oscuras.\n\n(*el suyo* = hers)\n\nWhat is the writer planning to change about their own bedroom?",
        options: [
          "Buying a large sofa to match Clara's bedroom.",
          "Tidying the floor because it is messier than Clara's room.",
          "Painting the walls blue because they are currently too dark.",
          "Swapping bedrooms with Clara so they get the balcony.",
        ],
        answerIndex: 2,
        explanation:
          "*Voy a pintar las paredes de azul porque ahora son demasiado oscuras* tells us the future plan: painting the walls blue because they are too dark. The room is too small for a sofa (*demasiado pequeño para un sofá*), and it is already *más ordenado* (tidier) than Clara's.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Look for the future plan introduced by *voy a* + infinitive.",
          "Read the reason after *porque* — what does *demasiado oscuras* mean?",
        ],
        strategy: "Use context",
      },
    ],
  },

  // ============================== MCQ Paper 5 ==============================
  {
    id: "mi-dormitorio-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q01",
        question: "What does *la almohada* mean?",
        options: ["the rug", "the wardrobe", "the pillow", "the curtain"],
        answerIndex: 2,
        explanation:
          "*La almohada* is the pillow (on your bed). Learners often confuse it with *la alfombra* ('the rug') because both start with *al-* and have three or four syllables; 'wardrobe' is *el armario* and 'curtain' is *la cortina*.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["Don't mix it up with *la alfombra* (rug) — you rest your head on *la almohada* in bed."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q02",
        question: "Which preposition means 'to the right of'?",
        options: ["a la derecha de", "a la izquierda de", "al lado de", "enfrente de"],
        answerIndex: 0,
        explanation:
          "**A la derecha de** means 'to the right of' (e.g. *a la derecha del armario*). Its opposite is *a la izquierda de* ('to the left of'), while *al lado de* means 'next to' and *enfrente de* means 'opposite'.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["It's the opposite of *a la izquierda de* ('to the left of')."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q03",
        question: "Which present-tense form of *estar* goes with *tú*?",
        options: ["estoy", "está", "están", "estás"],
        answerIndex: 3,
        explanation:
          "The *tú* form of *estar* is **estás** (with a written accent on the *á*). A common trap is leaving off the *-s* (*está* is *él/ella/usted*) or confusing it with *estoy* (*yo*) and *están* (*ellos/ellas*).",
        difficulty: "warmup",
        guideRef: "hay-vs-esta",
        hints: ["*Tú* verb forms in the present tense always end in *-s* — and *estar* needs an accent here."],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q04",
        question: "What does the adjective *luminoso* mean when describing a bedroom?",
        options: ["messy", "bright / full of light", "noisy", "old-fashioned"],
        answerIndex: 1,
        explanation:
          "*Luminoso* means **bright / full of light** (cognate with English 'luminous'). Its opposite is *oscuro* ('dark'); 'messy' is *desordenado* and 'noisy' is *ruidoso*.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["Spot the cognate — think of the English word 'luminous'."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q05",
        question: "What does the frequency expression *a veces* mean?",
        options: ["always", "never", "sometimes", "every day"],
        answerIndex: 2,
        explanation:
          "**A veces** means 'sometimes' (e.g. *A veces mi habitación está desordenada*). Don't confuse it with *siempre* ('always') or *nunca* ('never').",
        difficulty: "warmup",
        guideRef: "describing-my-room",
        hints: ["It sits right in the middle between *siempre* ('always') and *nunca* ('never')."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q06",
        question:
          "Look at this sentence:\n\n    Mi cama es muy cómoda y está al lado de la cómoda.\n\nWhat do the two uses of *cómoda* mean, in order?",
        options: [
          "comfortable … chest of drawers",
          "chest of drawers … comfortable",
          "modern … bedside table",
          "comfortable … wardrobe",
        ],
        answerIndex: 0,
        explanation:
          "After *es muy*, *cómoda* is an adjective agreeing with *cama* ('comfortable'). After the article *la*, **la cómoda** is a noun meaning 'chest of drawers'. Mixing up the noun and the adjective is one of the easiest traps in this topic.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Look at the word just before each *cómoda*: *muy* goes before an adjective, while *la* introduces a noun.",
          "Think of the two meanings of *cómodo/a* vs *la cómoda* in the vocabulary list.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q07",
        question: "What is the plural of *el cajón* (the drawer)?",
        options: ["los cajónes", "los cajóns", "las cajones", "los cajones"],
        answerIndex: 3,
        explanation:
          "*Cajón* ends in a consonant, so it adds **-es**, and the written accent **disappears** because the stress now falls naturally on *-jo-*: **los cajones**. Common traps are keeping the accent (*cajónes*), adding only *-s* (*cajóns*), or switching to feminine *las*.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "*Cajón* ends in a consonant — add *-es*.",
          "Like *televisión → televisiones* and *cojín → cojines*, what happens to the written accent?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q08",
        question: "Complete the sentence:\n\n    El póster está detrás ___ sofá.",
        options: ["de la", "del", "de el", "de los"],
        answerIndex: 1,
        explanation:
          "Even though *sofá* ends in *-á*, it is **masculine** (*el sofá*), so *detrás de + el sofá* contracts to **detrás del sofá**. A classic double trap is assuming *sofá* is feminine (*de la sofá*) or writing *de el* without contracting.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Watch out for the gender exception: is it *el sofá* or *la sofá*?",
          "Once you know the article, apply the *de + el* rule.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q09",
        question: "How do you say 'There aren't any chairs in the room' in Spanish?",
        options: [
          "No están sillas en la habitación.",
          "No hay las sillas en la habitación.",
          "No hay sillas en la habitación.",
          "Hay no sillas en la habitación.",
        ],
        answerIndex: 2,
        explanation:
          "'There aren't' = **no hay** (*no* before the verb), followed directly by the plural noun with **no article**: **No hay sillas en la habitación.** Watch out for traps: putting *no* after *hay* (*hay no*), adding *las* after *hay*, or using *no están* for existence.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Existence ('there aren't') uses *no hay*, and *no* always goes before the verb.",
          "Remember that *hay / no hay* never takes *el / la / los / las*.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q10",
        question: "Which phrase correctly translates 'a black roller blind'?",
        options: [
          "un persiana negro",
          "una negra persiana",
          "una persiana negro",
          "una persiana negra",
        ],
        answerIndex: 3,
        explanation:
          "*La persiana* is feminine, so 'a' = *una*, and *negro* goes **after** the noun and agrees in gender: **una persiana negra**. Common mistakes are placing the colour before the noun (*negra persiana*) or forgetting to change *-o* to *-a* (*persiana negro*).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "Check the gender of *persiana* (ending in *-a*).",
          "Where does the colour go in Spanish, and what ending does *negro* need?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q11",
        question: "Complete the sentence with the correct form of *azul*:\n\n    Los cojines del sofá son ___.",
        options: ["azul", "azules", "azulos", "azuls"],
        answerIndex: 1,
        explanation:
          "*Los cojines* is plural, and *azul* ends in a consonant (*-l*), so it adds **-es**: **azules**. Learners sometimes leave it singular (*azul*), add only *-s* (*azuls*), or invent a masculine plural *-os* ending (*azulos*).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "The adjective agrees with *los cojines* even when separated by *son*.",
          "*Azul* ends in a consonant — how do consonant-ending adjectives form their plural?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q12",
        question:
          "Read the text.\n\n> Me llamo Aisha y vivo en un piso en Singapur. Mi dormitorio es un poco pequeño, pero está siempre muy ordenado. En el techo hay un ventilador blanco y en la pared hay aire acondicionado. Mi escritorio está debajo de la ventana y encima hay una lámpara gris y mi portátil. No hay televisión porque prefiero leer en la cama.\n\nWhere is the white fan in Aisha's bedroom?",
        options: ["on the ceiling", "on the floor", "on the desk", "next to the bed"],
        answerIndex: 0,
        explanation:
          "The text says *En el techo hay un ventilador blanco* — *el techo* means **the ceiling**. Don't confuse *el techo* ('ceiling') with *el suelo* ('floor') or *la pared* ('wall', where the air conditioning is).",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: [
          "Find *un ventilador blanco* in the passage.",
          "Check what *el techo* means compared with *el suelo* ('floor') and *la pared* ('wall').",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q13",
        question: "How do you ask a classmate 'Do you share your bedroom with your sister?'",
        options: [
          "¿Comparto tu dormitorio con tu hermana?",
          "¿Comparte tu dormitorio con tu hermana?",
          "¿Compartís tu dormitorio con tu hermana?",
          "¿Compartes tu dormitorio con tu hermana?",
        ],
        answerIndex: 3,
        explanation:
          "Talking to one classmate uses *tú*: regular *-ir* verb *compartir* → stem *compart-* + *-es* = **compartes**. *Comparto* means 'I share', *comparte* is 'he/she shares', and *compartís* is plural *vosotros* (which wouldn't match singular *tu*).",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: [
          "You are asking one friend directly — which subject pronoun is that?",
          "What is the *tú* ending for a regular *-ir* verb like *compartir*?",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q14",
        question:
          "Read the property listing.\n\n> PISO EN ALQUILER EN BILBAO (3 hab.). El dormitorio principal es luminoso y tiene un armario empotrado muy grande. Hay una cama doble entre dos mesitas de noche. La puerta del balcón está enfrente de la cama. El dormitorio pequeño está lejos del salón, así que es muy tranquilo.\n\n(*alquiler* = rent; *principal* = main)\n\nWhy is the small bedroom described as very quiet?",
        options: [
          "Because it has no windows.",
          "Because it is opposite the balcony.",
          "Because it is far from the living room.",
          "Because it has a built-in wardrobe.",
        ],
        answerIndex: 2,
        explanation:
          "The advert says *El dormitorio pequeño está lejos del salón, así que es muy tranquilo* — it is **far from the living room** (*lejos del salón*). The built-in wardrobe and balcony door belong to the main bedroom (*el dormitorio principal*), not the small one.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Find *el dormitorio pequeño* in the last sentence.",
          "What does *lejos de* mean, and what is *el salón*?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q15",
        question:
          "Choose the correct pair of verbs:\n\n    La alfombra (1) ___ nueva y (2) ___ debajo de la mesa.",
        options: [
          "(1) es … (2) está",
          "(1) está … (2) es",
          "(1) es … (2) es",
          "(1) hay … (2) está",
        ],
        answerIndex: 0,
        explanation:
          "Describing what an object is like (*nueva*) takes *ser* → **es**, whereas saying **where** it is (*debajo de la mesa*) always takes *estar* → **está**. Learners often use *es* for both halves because both translate to 'is' in English.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Gap (1) describes what the rug is like (*nueva*) — *ser* or *estar*?",
          "Gap (2) gives the rug's exact location (*debajo de la mesa*) — which verb is required?",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q16",
        question: "Which phrase correctly translates 'two old clocks'?",
        options: [
          "dos relojs viejos",
          "dos relojes viejos",
          "dos relojes viejas",
          "dos reloj viejos",
        ],
        answerIndex: 1,
        explanation:
          "*El reloj* is masculine and ends in a consonant (*-j*), so its plural adds **-es** (*relojes*), and *viejo* follows the noun in masculine plural: **dos relojes viejos**. Watch out for forgetting *-es* (*relojs*), leaving the noun singular (*dos reloj*), or using feminine *viejas*.",
        difficulty: "challenge",
        guideRef: "furniture",
        hints: [
          "*El reloj* is masculine and ends in a consonant — how do you make it plural?",
          "Place the adjective after the noun and match its gender and number.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q17",
        question: "Three of these location sentences are correct Spanish. Which ONE contains a mistake?",
        options: [
          "La alfombra está entre la cama y la cómoda.",
          "El escritorio está al lado del armario.",
          "Las zapatillas están debajo de las sillas.",
          "La alfombra está entre de la cama y la cómoda.",
        ],
        answerIndex: 3,
        explanation:
          "*Entre … y …* takes **no** *de*, so *La alfombra está entre de la cama y la cómoda* is incorrect (it should be *entre la cama y la cómoda*). Learners add *de* out of habit because *al lado de* and *debajo de* require it. The other three sentences all use *estar*, *del*, *de las* and *entre* accurately.",
        difficulty: "challenge",
        guideRef: "prepositions-of-place",
        hints: [
          "Check each preposition carefully: which one is the exception that never takes *de*?",
          "Verify *del* (with *el armario*) and *de las* (with *las sillas*) to rule out the correct options.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q18",
        question:
          "A student writes:\n\n    Hay los pósteres en la pared.\n\nWhat is the grammatical mistake in this sentence?",
        options: [
          "*Hay* must change to a plural form before plural nouns like *pósteres*.",
          "*Pósteres* is feminine, so the sentence needs *las pósteres*.",
          "*Hay* cannot be followed by a definite article like *los*; it needs *unos*, a number, *muchos*, or no article.",
          "*En la pared* is incorrect and must be replaced with *encima de la pared*.",
        ],
        answerIndex: 2,
        explanation:
          "*Hay* introduces new or non-specific items, so it **never** pairs with *el / la / los / las* — write *Hay pósteres en la pared* or *Hay unos pósteres en la pared* (or use *Los pósteres están en la pared* for specific posters). *Hay* itself never changes for plural, and *el póster* is masculine.",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "Check what kind of article (*el/la/los/las* vs *un/una/unos/unas*) can follow *hay*.",
          "Remember that *hay* has only one form — it never becomes plural.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q19",
        question:
          "Read this sentence carefully:\n\n    En mi dormitorio hay un escritorio y unas cortinas rojas.\n\nWhich item(s) must be red, and why?",
        options: [
          "Only the curtains, because *rojas* is feminine plural and agrees only with *unas cortinas*.",
          "Both the desk and the curtains, because *rojas* describes everything listed after *hay*.",
          "Only the desk, because *un escritorio* comes first in the sentence.",
          "Neither item — *rojas* is ungrammatical and should be *roja*.",
        ],
        answerIndex: 0,
        explanation:
          "In Spanish, adjective endings show exactly which noun they belong to: *rojas* is **feminine plural**, matching *unas cortinas* only. If both the masculine desk and the feminine curtains were red, Spanish would use the masculine plural *rojos* (*un escritorio y unas cortinas rojos*).",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "Check the gender and number of *rojas* (*-as*).",
          "What form of *rojo* would Spanish use if it described a masculine noun AND a feminine noun together?",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m5-q20",
        question:
          "Read the text.\n\n> Soy Hugo. Mi hermano gemelo, Leo, y yo ya no compartimos dormitorio. Ahora cada uno tiene su propio cuarto. El dormitorio de Leo es más grande que el mío, pero nunca hace la cama y siempre deja sus zapatillas encima del escritorio. Mi cuarto es un poco pequeño, pero está ordenado y tengo unas cortinas verdes muy bonitas. ¡No cambio mi cuarto por el suyo!\n\n(*gemelo* = twin; *el mío* = mine; *no cambio… por* = I wouldn't swap… for)\n\nHow does Hugo feel about having the smaller bedroom?",
        options: [
          "He wishes he still shared a bedroom with his twin brother.",
          "He is happy with his own tidy room and would not swap it for Leo's bigger one.",
          "He is annoyed that Leo got the larger bedroom and wants to trade rooms.",
          "He dislikes his green curtains and plans to replace them.",
        ],
        answerIndex: 1,
        explanation:
          "Even though Leo's room is bigger (*más grande que el mío*), Hugo highlights that his own room is tidy (*está ordenado*) with pretty green curtains (*muy bonitas*) and concludes *¡No cambio mi cuarto por el suyo!* — he wouldn't swap it. Readers who only spot *más grande* and *pequeño* fall into the trap of assuming Hugo is unhappy.",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Notice how Hugo contrasts Leo's bigger room (*nunca hace la cama…*) with his own (*está ordenado… muy bonitas*).",
          "Read the final exclamation carefully: what does *¡No cambio mi cuarto por el suyo!* show?",
        ],
        strategy: "Use context",
      },
    ],
  },

  // ============================== MCQ Paper 6 ==============================
  {
    id: "mi-dormitorio-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q01",
        question: "What does *el peluche* mean?",
        options: ["the poster", "the drawer", "the cushion", "the soft toy"],
        answerIndex: 3,
        explanation:
          "*El peluche* is a soft toy / plush toy (often kept on a bed or shelf). 'Poster' is *el póster*, 'drawer' is *el cajón*, and 'cushion' is *el cojín*.",
        difficulty: "warmup",
        guideRef: "furniture",
        hints: ["Think of the English word 'plush' — something cuddly you might keep on your bed."],
        strategy: "Spot the cognate",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q02",
        question: "What does *a la izquierda de* mean?",
        options: ["to the right of", "to the left of", "opposite", "far from"],
        answerIndex: 1,
        explanation:
          "**A la izquierda de** means 'to the left of' (e.g. *La silla está a la izquierda del escritorio*). Its opposite is *a la derecha de* ('to the right of'); *enfrente de* means 'opposite' and *lejos de* means 'far from'.",
        difficulty: "warmup",
        guideRef: "prepositions-of-place",
        hints: ["It's the opposite of *a la derecha de* ('to the right of')."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q03",
        question: "Which Spanish verb is ALWAYS used to say where furniture is located?",
        options: ["*ser*", "*tener*", "*estar*", "*compartir*"],
        answerIndex: 2,
        explanation:
          "The location of objects uses **estar** (*La cama está al lado de la puerta*), not *ser* (*es* is the most common learner mistake in Spanish room descriptions). *Tener* means 'to have' and *compartir* means 'to share'.",
        difficulty: "warmup",
        guideRef: "hay-vs-esta",
        hints: ["Remember the rhyme: 'How you feel and where you are — that is when you use…'"],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q04",
        question: "Which Spanish adjective means 'noisy'?",
        options: ["ruidoso", "tranquilo", "ordenado", "oscuro"],
        answerIndex: 0,
        explanation:
          "**Ruidoso** means 'noisy' (from *el ruido*, 'noise'), and its opposite is *tranquilo* ('quiet / peaceful'). *Ordenado* means 'tidy' and *oscuro* means 'dark'.",
        difficulty: "warmup",
        guideRef: "colours-and-possessives",
        hints: ["It is the opposite of *tranquilo* ('quiet')."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q05",
        question: "What does the intensifier *bastante* mean in *Mi dormitorio es bastante grande*?",
        options: ["too", "a bit", "never", "quite"],
        answerIndex: 3,
        explanation:
          "**Bastante** means 'quite' (e.g. *bastante grande* = 'quite big'). Don't confuse it with *demasiado* ('too'), *un poco* ('a bit'), or *nunca* ('never').",
        difficulty: "warmup",
        guideRef: "describing-my-room",
        hints: ["It softens *grande* slightly — stronger than *un poco* ('a bit'), milder than *muy* ('very')."],
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q06",
        question: "Which phrase correctly translates 'a sofa and some plants'?",
        options: [
          "una sofá y unas plantas",
          "un sofá y unos plantas",
          "un sofá y unas plantas",
          "uno sofá y unas plantas",
        ],
        answerIndex: 2,
        explanation:
          "*El sofá* is masculine despite ending in *-á* → **un sofá**, and *la planta* is feminine plural → **unas plantas**. Common traps are making *sofá* feminine (*una sofá*), writing *uno* before a noun instead of *un*, or using masculine *unos* with *plantas*.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Watch the gender exception *sofá* — masculine or feminine?",
          "Check the gender of *plantas* and choose the matching word for 'some' (*unos* or *unas*).",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q07",
        question: "What is the plural of *la habitación*?",
        options: [
          "las habitaciónes",
          "las habitaciones",
          "los habitaciones",
          "las habitacións",
        ],
        answerIndex: 1,
        explanation:
          "*Habitación* ends in a consonant (*-n*), so it adds **-es**, and the written accent **drops** because the stress now falls naturally on *-cio-*: **las habitaciones**. Keeping the accent (*habitaciónes*) or adding only *-s* (*habitacións*) are frequent exam slips.",
        difficulty: "core",
        guideRef: "furniture",
        hints: [
          "Consonant ending → add *-es* and keep the feminine article *las*.",
          "Just like *la televisión → las televisiones*, what happens to the written accent?",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q08",
        question:
          "You sit on the sofa watching a film on the television across the room. Which sentence describes the television's position most accurately?",
        options: [
          "La televisión está enfrente del sofá.",
          "La televisión es enfrente del sofá.",
          "La televisión está detrás del sofá.",
          "La televisión está enfrente de la sofá.",
        ],
        answerIndex: 0,
        explanation:
          "*Enfrente de* means 'opposite / facing' across a gap, and *el sofá* is masculine so *de + el = del*: **La televisión está enfrente del sofá.** *Es enfrente del sofá* wrongly uses *ser* for location, and *de la sofá* gets the gender of *el sofá* wrong.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Which phrase means 'opposite / facing' — *enfrente de* or *detrás de*? And which verb gives location?",
          "Check the gender of *sofá* so you get *del* vs *de la* right.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q09",
        question:
          "Someone asks you:\n\n    ¿Qué hay encima de tu escritorio?\n\nWhich reply answers this question accurately?",
        options: [
          "Hay el ordenador y la lámpara.",
          "Está un ordenador y una lámpara.",
          "Son un ordenador y una lámpara.",
          "Hay un ordenador y una lámpara.",
        ],
        answerIndex: 3,
        explanation:
          "*¿Qué hay…?* is answered with **Hay** + *un/una*: **Hay un ordenador y una lámpara.** Watch out for the traps: *hay* never takes definite articles (*el/la*), *está* cannot introduce new *un/una* items (and is singular), and *son* (*ser*) does not mean 'there are'.",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Match the question verb: *¿Qué hay…?* → *Hay…*.",
          "Check which articles (*un/una* vs *el/la*) are allowed after *hay*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q10",
        question: "Which phrase correctly translates 'my purple curtains'?",
        options: [
          "mi cortinas moradas",
          "mis cortinas moradas",
          "mis cortinas morados",
          "mis moradas cortinas",
        ],
        answerIndex: 1,
        explanation:
          "*Cortinas* is feminine plural, so the possessive, noun and colour all agree: **mis cortinas moradas** (colour after the noun). Learners often leave *mi* singular (*mi cortinas*), use masculine *morados*, or put the colour in front of the noun (*moradas cortinas*).",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "Check three things: plural possessive (*mi* or *mis*), colour position, and feminine plural ending.",
          "*Cortinas* is feminine plural — every agreeing word needs plural (and feminine for *-o* colours).",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q11",
        question:
          "Complete the sentence with the correct forms of *marrón*:\n\n    Tengo una cómoda ___ y dos sillas ___.",
        options: [
          "marrón … marrones",
          "marrona … marronas",
          "marrón … marrónes",
          "marrones … marrón",
        ],
        answerIndex: 0,
        explanation:
          "*Marrón* ends in a consonant, so it has no separate feminine form (*una cómoda marrón*); in the plural it adds *-es* and **loses** its written accent (*dos sillas marrones*). Learners commonly invent feminine *marrona/marronas* or keep the accent in *marrónes*.",
        difficulty: "core",
        guideRef: "colours-and-possessives",
        hints: [
          "Does a colour ending in a consonant change for feminine singular?",
          "In the plural, add *-es* and check whether the written accent stays or drops.",
        ],
        strategy: "Mind the accent",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q12",
        question:
          "Read the text.\n\n> Hola, soy Daniela y vivo en Ciudad de México. En mi casa mi recámara está al lado del baño. Tengo una cama moderna con cuatro almohadas blancas y un clóset muy grande. Mi computadora está encima del escritorio y al lado hay una consola de videojuegos. Nunca dejo la ropa en el suelo porque odio el desorden.\n\n(*el desorden* = mess)\n\nWhat does Daniela say she NEVER does?",
        options: [
          "Play on her games console.",
          "Put her computer on the desk.",
          "Leave her clothes on the floor.",
          "Keep pillows on her bed.",
        ],
        answerIndex: 2,
        explanation:
          "*Nunca dejo la ropa en el suelo porque odio el desorden* means 'I never leave my clothes on the floor because I hate mess.' Notice the Mexican vocabulary: *la recámara* (bedroom), *el clóset* (wardrobe) and *la computadora* (computer).",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: [
          "Find the frequency word *nunca* ('never') in the final sentence.",
          "Check what *la ropa* and *el suelo* mean.",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q13",
        question: "How do you say 'I don't like my curtains because they are ugly'?",
        options: [
          "No me gusta mis cortinas porque son feas.",
          "No me gustan mis cortinas porque son feos.",
          "No me gustan mi cortinas porque están feas.",
          "No me gustan mis cortinas porque son feas.",
        ],
        answerIndex: 3,
        explanation:
          "More than one thing liked/disliked requires **me gustan**, the possessive must be plural (**mis** *cortinas*), and describing what they are like takes *ser* + feminine plural (**son feas**). Common traps are keeping singular *me gusta*, writing masculine *feos*, or forgetting *mis*.",
        difficulty: "core",
        guideRef: "describing-my-room",
        hints: [
          "With *gustar*, check whether the thing you dislike (*mis cortinas*) is singular or plural.",
          "Then verify the possessive (*mis*), the verb for description (*son*), and feminine plural *feas*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q14",
        question: "Complete the sentence:\n\n    Mi cama está lejos ___ armario, pero cerca ___ espejo.",
        options: ["de la … del", "del … del", "de el … de el", "del … de la"],
        answerIndex: 1,
        explanation:
          "Both *el armario* and *el espejo* are masculine singular (ending in *-o*), so *de + el* contracts to **del** in both gaps: *lejos del armario, pero cerca del espejo*. Writing *de el* leaves it uncontracted, and *de la* only works with feminine nouns.",
        difficulty: "core",
        guideRef: "prepositions-of-place",
        hints: [
          "Check the gender of *armario* and *espejo* — what letter do both end in?",
          "Whenever *de* meets *el*, what single word do they form?",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q15",
        question:
          "Read the welcome note from a Spanish host family.\n\n> ¡Bienvenida a Zaragoza, Maya! Este es tu dormitorio durante el intercambio. El armario está a la izquierda de la puerta y hay toallas limpias encima de la cama. También hay un escritorio pequeño debajo de la ventana con una lámpara azul. Si necesitas algo, el cuarto de baño está enfrente de tu habitación.\n\n(*durante el intercambio* = during the exchange; *toallas limpias* = clean towels)\n\nWhere will Maya find the clean towels?",
        options: [
          "Inside the wardrobe.",
          "Under the window.",
          "On top of the bed.",
          "Opposite her bedroom.",
        ],
        answerIndex: 2,
        explanation:
          "*Hay toallas limpias encima de la cama* means 'there are clean towels on top of the bed'. Under the window is the small desk (*un escritorio pequeño debajo de la ventana*), and opposite her bedroom is the bathroom (*el cuarto de baño*).",
        difficulty: "core",
        guideRef: "hay-vs-esta",
        hints: [
          "Find *toallas limpias* in the note.",
          "Read the preposition immediately after it: what does *encima de* mean?",
        ],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q16",
        question:
          "Most Spanish nouns ending in *-a* are feminine, but a few are masculine exceptions. Which group contains ONLY **masculine** nouns?",
        options: [
          "sofá, mapa, día",
          "sofá, alfombra, cómoda",
          "mapa, lámpara, cama",
          "día, cortina, persiana",
        ],
        answerIndex: 0,
        explanation:
          "**El sofá**, **el mapa** and **el día** are all masculine exceptions ending in *-a*. Every other group mixes in standard feminine *-a* nouns (*la alfombra, la cómoda, la lámpara, la cama, la cortina, la persiana*).",
        difficulty: "challenge",
        guideRef: "furniture",
        hints: [
          "Spot any standard feminine bedroom nouns (like *la cama*, *la lámpara*, *la alfombra*) and eliminate those groups.",
          "Recall the three classic *-a* masculine exceptions highlighted in the guide.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q17",
        question:
          "Choose the best Spanish translation:\n\n    The cushions are on top of the sofa and the books are between the lamp and the mirror.",
        options: [
          "Los cojines están encima de la sofá y los libros están entre de la lámpara y el espejo.",
          "Los cojínes está encima del sofá y los libros están entre la lámpara y el espejo.",
          "Los cojines están encima del sofá y los libros están entre la lámpara y el espejo.",
          "Los cojines son encima del sofá y los libros hay entre la lámpara y el espejo.",
        ],
        answerIndex: 2,
        explanation:
          "*Los cojines* (accent dropped) + plural *están* + *encima del sofá* (masculine *el sofá* → *del*) + *los libros están entre la lámpara y el espejo* (no *de* after *entre*). The distractors fall into the traps of *de la sofá*, *entre de*, keeping the accent in *cojínes*, using singular *está*, or using *son / hay* for location.",
        difficulty: "challenge",
        guideRef: "prepositions-of-place",
        hints: [
          "Check four details: *cojines* (accent dropped), *del sofá* (*sofá* is masculine), plural *están*, and no *de* after *entre*.",
          "Eliminate any option that uses *son* or *hay* for the location of known items.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q18",
        question:
          "Choose the correct sequence of verbs:\n\n    Mi habitación (1) ___ muy luminosa y siempre (2) ___ ordenada. (3) ___ una estantería grande y mis libros (4) ___ encima de la mesa.",
        options: [
          "(1) está, (2) es, (3) Hay, (4) están",
          "(1) es, (2) está, (3) Hay, (4) están",
          "(1) es, (2) está, (3) Está, (4) son",
          "(1) es, (2) está, (3) Hay, (4) está",
        ],
        answerIndex: 1,
        explanation:
          "(1) *luminosa* is a general description of the room → *ser* (**es**); (2) *ordenada* ('tidy') is a state → *estar* (**está**); (3) introducing *una estantería* → **Hay**; (4) locating plural *mis libros* → **están**. Common traps are swapping *es* and *está* in (1)–(2) or forgetting plural *están* for *mis libros*.",
        difficulty: "challenge",
        guideRef: "hay-vs-esta",
        hints: [
          "Check (1) vs (2): permanent characteristic (*luminosa*) uses *ser*, while tidiness (*ordenada*) is a state using *estar*.",
          "Check (3) vs (4): *una estantería* (new item) takes *hay*, while *mis libros* (known plural items) takes plural *estar*.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q19",
        question:
          "Rewrite this sentence making *armario* plural (keeping *ventana* singular) and changing EVERY word that needs to agree:\n\n    Nuestro armario blanco está cerca de la ventana.",
        options: [
          "Nuestro armarios blancos están cerca de la ventana.",
          "Nuestras armarios blancas están cerca de la ventana.",
          "Nuestros armarios blancos está cerca de la ventana.",
          "Nuestros armarios blancos están cerca de la ventana.",
        ],
        answerIndex: 3,
        explanation:
          "Making *armario* plural affects four words: possessive *nuestro* → **nuestros**, noun *armario* → **armarios**, colour *blanco* → **blancos**, and verb *está* → **están** (*cerca de la ventana* stays unchanged). Learners often forget to pluralise the possessive (*nuestro*) or the verb (*está*), or switch to feminine *-as*.",
        difficulty: "challenge",
        guideRef: "colours-and-possessives",
        hints: [
          "Count every word tied to the subject *armario*: possessive, noun, colour and verb.",
          "Check that masculine gender stays masculine (*-os*, not *-as*) and *la ventana* stays singular.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-dormitorio-m6-q20",
        question:
          "Read the text.\n\n> En casa hay tres dormitorios: el de Inés, el de Mateo y el mío. El dormitorio de Inés es el más grande y tiene un sofá gris, pero siempre está desordenado. El de Mateo es pequeño y oscuro porque solo tiene una ventana pequeña, aunque es muy tranquilo. Mi dormitorio es más luminoso que el de Mateo y más ordenado que el de Inés; además, tiene un escritorio moderno.\n\n(*el mío* = mine; *aunque* = although)\n\nWhich bedroom is described as bright and tidy, with a modern desk?",
        options: [
          "The writer's own bedroom.",
          "Inés's bedroom.",
          "Mateo's bedroom.",
          "A fourth room that the three siblings share.",
        ],
        answerIndex: 0,
        explanation:
          "The final sentence states *Mi dormitorio es más luminoso que el de Mateo y más ordenado que el de Inés; además, tiene un escritorio moderno* — it is the writer's own bedroom. Inés's room is messy (*siempre está desordenado*) and Mateo's is dark (*oscuro*).",
        difficulty: "challenge",
        guideRef: "describing-my-room",
        hints: [
          "Track the features of each room: Inés's (*grande, desordenado*), Mateo's (*pequeño, oscuro, tranquilo*), and *mi dormitorio*.",
          "Look at what *además, tiene un escritorio moderno* refers back to.",
        ],
        strategy: "Use context",
      },
    ],
  },
];
