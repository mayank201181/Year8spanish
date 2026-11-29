import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "mi-casa-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "mi-casa-p3-q01",
        question: "What does *la terraza* mean in English?",
        answer: { type: "text", accept: ["terrace", "the terrace", "a terrace", "roof terrace", "the roof terrace", "a roof terrace", "large balcony", "a large balcony", "big balcony", "a big balcony"] },
        solution: ["It's a cognate — say it aloud: *terraza* → **terrace** (an outdoor space, often on the roof or a large balcony)."],
        traps: [{ spec: { type: "text", accept: ["balcony", "a balcony", "the balcony"] }, feedback: "Close, but a small balcony is *el balcón*. *La terraza* is a terrace — a bigger outdoor space." }],
        difficulty: "warmup",
        guideRef: "rooms",
        hints: ["It's a cognate — say it aloud."],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q02",
        question: "Write in Spanish, with *un* or *una*: 'a detached house' (the word used in Spain).",
        answer: { type: "text", accept: ["un chalet", "un chalé"] },
        solution: ["In Spain a detached house is *un chalet* (also spelt *chalé*).", "It's masculine even though it doesn't end in *-o* → **un chalet**."],
        traps: [
          { spec: { type: "text", accept: ["una chalet", "una chalé"] }, feedback: "*Chalet* is masculine: *un chalet*." },
          { spec: { type: "text", accept: ["una casa adosada"] }, feedback: "*Una casa adosada* is joined to the house next door (terraced or semi-detached). Detached = *un chalet*." },
        ],
        difficulty: "warmup",
        guideRef: "types-of-home",
        hints: ["English borrowed this word from French too — but in Spain it means any detached house."],
        strategy: "Spot the cognate",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q03",
        question: "Write the feminine singular form of *bonito*.",
        answer: { type: "text", accept: ["bonita"] },
        solution: ["Adjectives ending in *-o* change *-o* → *-a* for a feminine noun: **bonita** (*una casa bonita*)."],
        difficulty: "warmup",
        guideRef: "describing-home",
        hints: ["Change the final *-o* to…?"],
        strategy: "Agreement check",
      },
      {
        kind: "mcq",
        id: "mi-casa-p3-q04",
        question: "Which question asks 'Where is your house?'",
        options: ["¿Dónde es tu casa?", "¿Dónde vives tu casa?", "¿Qué hay tu casa?", "¿Dónde está tu casa?"],
        answerIndex: 3,
        explanation:
          "Asking where something is uses *estar*: **¿Dónde está tu casa?** *¿Dónde es…?* uses *ser* for location; *¿Dónde vives tu casa?* mixes two questions ('Where do you live?' is just *¿Dónde vives?*); *¿Qué hay tu casa?* doesn't make sense.",
        difficulty: "warmup",
        guideRef: "location",
        hints: ["Location → *ser* or *estar*?"],
        strategy: "Eliminate options",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q05",
        question: "Translate into Spanish: 'My grandparents live on a farm.'",
        answer: { type: "text", accept: ["Mis abuelos viven en una granja."] },
        solution: ["*Mis abuelos* = they → *viven*.", "You live *en* a farm (Spanish uses *en* where English says 'on').", "*Granja* is feminine → **Mis abuelos viven en una granja.**"],
        traps: [
          { spec: { type: "text", accept: ["mis abuelos vive en una granja"] }, feedback: "*Mis abuelos* = they → *viven*." },
          { spec: { type: "text", accept: ["mis abuelos viven en un granja"] }, feedback: "*Granja* is feminine: *una granja*." },
          { spec: { type: "text", accept: ["mis abuelos viven sobre una granja", "mis abuelos viven a una granja"] }, feedback: "Spanish uses *en* for where you live — even when English says 'on a farm'." },
        ],
        commonError: "Translating 'on' word for word instead of using *en*.",
        difficulty: "core",
        guideRef: "types-of-home",
        hints: ["Subject = *mis abuelos* → which ending of *vivir*?", "Which preposition does Spanish always use for the place you live?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q06",
        question: "Translate into English: *Vivimos en un pueblo cerca de Sevilla.*",
        answer: {
          type: "text",
          accept: [
            "We live in a village near Seville.",
            "we live in a village near sevilla",
            "we live in a village close to seville",
            "we live in a village close to sevilla",
            "we live in a small town near seville",
            "we live in a small town near sevilla",
            "we live in a small town close to seville",
            "we live in a small town close to sevilla",
            "we live in a town near seville",
            "we live in a town near sevilla",
          ],
        },
        solution: ["*Vivimos* = we live.", "*Un pueblo* = a village (or small town).", "*Cerca de Sevilla* = near Seville → **We live in a village near Seville.**"],
        traps: [{ spec: { type: "text", accept: ["we live in a village far from seville", "we live in a village far from sevilla"] }, feedback: "*Cerca de* = near; 'far from' would be *lejos de*." }],
        difficulty: "core",
        guideRef: "location",
        hints: ["*Vivimos* — who is living there?", "*Cerca de* = near or far?"],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q07",
        question: "Write in Spanish: 'on the first floor'.",
        answer: { type: "text", accept: ["en la primera planta", "en el primer piso"] },
        solution: ["'Floor' = *la planta* (feminine).", "'First' agrees: *primera*.", "→ **en la primera planta** (or *en el primer piso*)."],
        traps: [
          { spec: { type: "text", accept: ["en la primero planta"] }, feedback: "*Planta* is feminine → *primera*." },
          { spec: { type: "text", accept: ["en la planta baja"] }, feedback: "*La planta baja* is the ground floor. The first floor (one up) is *la primera planta*." },
          { spec: { type: "text", accept: ["en el primero piso"] }, feedback: "In front of a masculine noun *primero* shortens to *primer*: *el primer piso*." },
        ],
        difficulty: "core",
        guideRef: "rooms",
        hints: ["'Floor' = *la planta* — feminine.", "'First' = *primero* — which form goes with a feminine noun?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q08",
        question: "Translate into Spanish: 'a very bright living room'.",
        answer: { type: "text", accept: ["un salón muy luminoso"] },
        solution: ["*Salón* is masculine → *un salón*.", "Adjective after the noun, intensifier in front of the adjective → *muy luminoso*.", "→ **un salón muy luminoso**."],
        traps: [
          { spec: { type: "text", accept: ["un salón muy luminosa"] }, feedback: "*Salón* is masculine → *luminoso*." },
          { spec: { type: "text", accept: ["una salón muy luminosa", "una salón muy luminoso"] }, feedback: "*Salón* is masculine (most nouns ending in *-ón* are): *un salón*." },
        ],
        difficulty: "core",
        guideRef: "describing-home",
        hints: ["What gender is *salón*?", "Order: noun → intensifier → adjective."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q09",
        question: "Find the mistake and write the corrected sentence: *Las paredes del salón son amarillos.*",
        answer: { type: "text", accept: ["Las paredes del salón son amarillas."] },
        solution: [
          "The colour describes *las paredes* (the walls), not *el salón*.",
          "*Paredes* is feminine plural → *amarillas*.",
          "→ **Las paredes del salón son amarillas.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["las paredes del salón son amarillos"] }, feedback: "That's the original — check which noun the colour agrees with." },
          { spec: { type: "text", accept: ["las paredes del salón son amarilla", "las paredes del salón son amarillo"] }, feedback: "*Paredes* is plural, so the colour must be plural too: *amarillas*." },
        ],
        commonError: "Making the colour agree with the nearest noun (*salón*) instead of the subject (*paredes*).",
        difficulty: "core",
        guideRef: "describing-home",
        hints: ["Which noun does the colour describe — *paredes* or *salón*?", "*Las paredes*: what gender and number?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q10",
        question: "Complete with the correct present-tense form of *tener*: *Mi piso ___ tres dormitorios.*",
        answer: { type: "text", accept: ["tiene"] },
        solution: ["The subject *mi piso* = 'it' → *él/ella* form.", "*Tener* is a stem-changer (e → ie) → **tiene**."],
        traps: [
          { spec: { type: "text", accept: ["tene"] }, feedback: "*Tener* changes its stem (e → ie) in the 'it' form: *tiene*." },
          { spec: { type: "text", accept: ["tienes"] }, feedback: "*Tienes* = you have. The subject is *mi piso* (it)." },
          { spec: { type: "text", accept: ["tienen"] }, feedback: "*Mi piso* is singular → *tiene*. (The three bedrooms are what it has, not the subject.)" },
        ],
        difficulty: "core",
        guideRef: "rooms",
        hints: ["Subject *mi piso* = 'it' → which person of the verb?", "*Tener* changes *e* → *ie* in that form."],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q11",
        question: "Complete with *del* or *de la*: *Mi casa está cerca ___ estación de MRT.*",
        answer: { type: "text", accept: ["de la"] },
        solution: ["Nouns ending in *-ción* are feminine → *la estación*.", "*De + la* never contracts → **de la**: *cerca de la estación*."],
        traps: [{ spec: { type: "text", accept: ["del"] }, feedback: "*Estación* is feminine (*la estación*), so there's no contraction: *de la*." }],
        difficulty: "core",
        guideRef: "location",
        hints: ["Is *estación* masculine or feminine? (Look at the ending *-ción*.)", "Only *de + el* contracts."],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q12",
        question: "Complete the dream-home chunk: 'My ideal house would have a big garden.' → *Mi casa ideal ___ un jardín grande.*",
        answer: { type: "text", accept: ["tendría"] },
        solution: ["You need 'would have', not 'has'.", "The dream-home chunk is **tendría** — same *-ía* 'would' ending as *gustaría*."],
        traps: [
          { spec: { type: "text", accept: ["tiene"] }, feedback: "*Tiene* = has (a fact). For an imaginary home use *tendría* ('would have')." },
          { spec: { type: "text", accept: ["va a tener"] }, feedback: "*Va a tener* = is going to have. A dream home uses *tendría* ('would have')." },
        ],
        difficulty: "core",
        guideRef: "my-dream-home",
        hints: ["You want 'would have', not 'has'.", "Think of *gustaría* — the same *-ía* ending, with an accent."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "mi-casa-p3-q13",
        question: "Rewrite this sentence, replacing *La casa* with *Los chalets* and making every change needed: *La casa es antigua, pero es muy bonita y luminosa.*",
        answer: { type: "text", accept: ["Los chalets son antiguos, pero son muy bonitos y luminosos.", "los chalés son antiguos pero son muy bonitos y luminosos"] },
        solution: [
          "*Chalet* is masculine, and now plural → *los chalets*.",
          "Both verbs: *es* → *son*.",
          "Every adjective becomes masculine plural: *antiguos*, *bonitos*, *luminosos*. *Muy* never changes.",
          "→ **Los chalets son antiguos, pero son muy bonitos y luminosos.**",
        ],
        traps: [
          { spec: { type: "text", accept: ["los chalets son antiguas pero son muy bonitas y luminosas"] }, feedback: "You made it plural but kept it feminine — *chalet* is masculine, so the adjectives end in *-os*." },
          { spec: { type: "text", accept: ["los chalets es antiguos pero es muy bonitos y luminosos"] }, feedback: "A plural subject needs *son* — both times." },
          { spec: { type: "text", accept: ["los chalets son antiguos pero son muy bonitos y luminosa", "los chalets son antiguos pero son muy bonito y luminoso"] }, feedback: "Check every adjective — all three must be masculine plural: *antiguos*, *bonitos*, *luminosos*." },
        ],
        difficulty: "challenge",
        guideRef: "describing-home",
        hints: ["Apart from *Los chalets* itself, five words must change. Find them.", "*Chalet* is masculine: what happens to every *-a* ending?", "*Es* → ? (twice). Does *muy* change?"],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-casa-p3-q14",
        question:
          "Read the advert.\n\n> **Se vende:** casa adosada en las afueras de Málaga, a diez minutos de la playa. **Planta baja:** salón comedor muy luminoso, cocina moderna, despacho y aseo. **Primera planta:** cuatro dormitorios y dos cuartos de baño. Terraza con vistas al mar. Garaje para dos coches. Precio: 350.000 euros.\n\nThe Tan family are moving from Singapore to Spain. Both parents work from home, they have three children and a car, and they love the sea. Give **four** reasons, in English, why this house suits them. Quote the Spanish that proves each reason.",
        marks: 4,
        modelAnswer:
          "1. The parents work from home and there is a study: *despacho*.\n2. There are four bedrooms — one for the parents and one for each of the three children: *cuatro dormitorios*.\n3. They have a car and there's a garage (for two cars): *garaje para dos coches*.\n4. They love the sea: the house is ten minutes from the beach and the terrace has sea views: *a diez minutos de la playa*, *terraza con vistas al mar*.\n\n(Also creditworthy: two bathrooms for five people — *dos cuartos de baño*; a very bright living/dining room — *salón comedor muy luminoso*.)",
        markScheme: [
          { point: "A study for working from home (*despacho*)", keywords: ["study", "office", "despacho"] },
          { point: "Four bedrooms — enough for parents and three children (*cuatro dormitorios*)", keywords: ["four bedrooms", "4 bedrooms", "cuatro dormitorios"] },
          { point: "A garage for the car (*garaje para dos coches*)", keywords: ["garage", "garaje"] },
          { point: "Near the beach / sea views (*a diez minutos de la playa*, *vistas al mar*)", keywords: ["beach", "sea", "playa", "mar"] },
        ],
        commonError: "Listing facts from the advert without linking each one to the family's needs.",
        difficulty: "challenge",
        guideRef: "rooms",
        hints: ["Make a list of the family's four needs: work, children, car, sea.", "Scan the advert for a room or feature that matches each need.", "Count the people: do four bedrooms work for two parents and three children?"],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "mi-casa-p3-q15",
        question:
          "Explain in English why we write *una casa moderna* but *una casa grande*, and *los pisos modernos* but *los pisos grandes*. What is the rule for each type of adjective?",
        marks: 3,
        modelAnswer:
          "Adjectives ending in *-o* (like *moderno*) have four forms: they change *-o* to *-a* for a feminine noun (*una casa moderna*) and add *-s* for plural (*modernos, modernas*). Adjectives ending in *-e* (like *grande*) have no separate feminine form — *grande* is the same for *el piso* and *la casa*. In the plural, both types add *-s*: *los pisos modernos*, *los pisos grandes*. So adjectives always agree in number, but only *-o* adjectives show gender.",
        markScheme: [
          { point: "Adjectives ending in *-o* change to *-a* for feminine nouns (*moderno → moderna*)", keywords: ["-o", "-a", "feminine", "moderna"] },
          { point: "Adjectives ending in *-e* (like *grande*) are the same for masculine and feminine", keywords: ["-e", "same", "doesn't change", "does not change", "grande"] },
          { point: "Both types agree in number — add *-s* in the plural (*modernos, grandes*)", keywords: ["plural", "-s", "add s", "number"] },
        ],
        commonError: "Inventing a feminine form like *granda* — *-e* adjectives don't have one.",
        difficulty: "challenge",
        guideRef: "describing-home",
        hints: ["Compare the endings of *moderno* and *grande* in the dictionary.", "Which one changes when the noun is feminine?", "What do BOTH do when the noun is plural?"],
        strategy: "Look for the pattern",
      },
    ],
  },

  // =========================== Practice Paper 4 ============================
  {
    id: "mi-casa-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "mi-casa-p4-q01",
        question:
          "Explain in English why you can say *Vivo en un piso* without the word *yo*, and when you might still choose to include *yo*. Then write one Spanish example sentence using *yo* for contrast.",
        marks: 2,
        modelAnswer:
          "You do not need *yo* because the verb ending *-o* in *vivo* already shows that the subject is 'I'. You include *yo* when you want emphasis or contrast with someone else — for example: *Yo vivo en un piso, pero mi primo vive en una granja.*",
        markScheme: [
          {
            point: "The *-o* ending of *vivo* already shows the person ('I'), so *yo* is optional",
            keywords: ["ending", "-o", "vivo", "optional", "person", "shows"],
          },
          {
            point: "Include *yo* for contrast or emphasis, with a correct Spanish contrast sentence (e.g. *Yo vivo en un piso, pero mi primo vive en una granja.*)",
            keywords: ["contrast", "emphasis", "yo vivo", "pero"],
          },
        ],
        commonError: "Putting *yo* before every verb out of English habit, or forgetting to conjugate the second verb (*mi primo vivo* instead of *vive*).",
        difficulty: "warmup",
        guideRef: "types-of-home",
        hints: [
          "Look at the final letter of *vivo* — what does it tell you about who is doing the verb?",
          "Use *pero* ('but') to compare where you live with where a friend or family member lives.",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q02",
        question:
          "Translate both sentences into Spanish, paying close attention to *estar* and contractions with *de*:\n\n1. My flat is near the school.\n2. My house is far from the shops.",
        marks: 2,
        modelAnswer: "1. *Mi piso está cerca del colegio.*\n2. *Mi casa está lejos de las tiendas.*",
        markScheme: [
          {
            point: "Correct first sentence with *está* and *de + el = del*: *Mi piso está cerca del colegio.*",
            keywords: ["mi piso", "está", "cerca del", "colegio"],
          },
          {
            point: "Correct second sentence with *está* and uncontracted *de las*: *Mi casa está lejos de las tiendas.*",
            keywords: ["mi casa", "está", "lejos de las", "tiendas"],
          },
        ],
        commonError: "Writing *cerca de el colegio* (forgetting the contraction *del*) or using *es* instead of *está* for location.",
        difficulty: "warmup",
        guideRef: "location",
        hints: [
          "Location always takes *estar* (*está*).",
          "Contract *de + el* to *del*, but remember that *de + las* never contracts.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q03",
        question:
          "A student wrote three plural phrases about rooms in a big house, but each phrase has **one** mistake. Write the corrected Spanish for each and briefly explain the rule in English:\n\n1. *dos salónes*\n2. *tres cuartos de baños*\n3. *cuatro pareds*",
        marks: 3,
        modelAnswer:
          "1. **dos salones** — nouns ending in *-ón* lose their written accent in the plural because the stress now falls on the normal second-to-last syllable.\n2. **tres cuartos de baño** — in *cuarto de baño* only the first noun (*cuarto*) becomes plural; *baño* stays singular.\n3. **cuatro paredes** — nouns ending in a consonant (*pared*) add *-es*, not just *-s*.",
        markScheme: [
          {
            point: "*dos salones* (no accent) + rule that *-ón* nouns drop their accent in the plural",
            keywords: ["dos salones", "accent", "loses", "drops", "disappears"],
          },
          {
            point: "*tres cuartos de baño* + rule that only the first noun (*cuarto*) becomes plural",
            keywords: ["tres cuartos de baño", "first", "cuarto", "singular"],
          },
          {
            point: "*cuatro paredes* + rule that nouns ending in a consonant add *-es*",
            keywords: ["cuatro paredes", "consonant", "-es"],
          },
        ],
        commonError: "Keeping the written accent in *salónes* or making both words plural in *cuartos de baños*.",
        difficulty: "core",
        guideRef: "rooms",
        hints: [
          "Check the plural rules in the guide: vowel + *-s*, consonant + *-es*, and *-ón* / *-ín* accent drop.",
          "In *cuarto de baño* ('room of bath'), ask yourself which noun is actually being counted.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q04",
        question:
          "Translate these three sentences into Spanish, checking accents, intensifiers and colour agreement:\n\n1. The living room is a bit dark.\n2. The walls of my bedroom are blue.\n3. The terrace is too small.",
        marks: 3,
        modelAnswer:
          "1. *El salón es un poco oscuro.*\n2. *Las paredes de mi dormitorio son azules.*\n3. *La terraza es demasiado pequeña.*",
        markScheme: [
          {
            point: "*El salón es un poco oscuro.* — accent on *salón*, invariable *un poco*, masculine *oscuro*",
            keywords: ["el salón", "es", "un poco", "oscuro"],
          },
          {
            point: "*Las paredes de mi dormitorio son azules.* — plural *son* and consonant colour *azules* agreeing with *las paredes*",
            keywords: ["las paredes", "dormitorio", "son", "azules"],
          },
          {
            point: "*La terraza es demasiado pequeña.* — invariable intensifier *demasiado* (not *demasiada*) with feminine *pequeña*",
            keywords: ["la terraza", "es", "demasiado", "pequeña"],
          },
        ],
        commonError: "Making *demasiado* feminine (*demasiada pequeña*), leaving *azul* singular with plural *paredes*, or forgetting the accent on *salón*.",
        difficulty: "core",
        guideRef: "describing-home",
        hints: [
          "Intensifiers (*un poco*, *demasiado*) never change their ending.",
          "In sentence 2, the colour agrees with *las paredes* (plural), not *mi dormitorio* — consonant adjectives add *-es*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q05",
        question:
          "Write **three questions** in Spanish to ask a new exchange partner (use informal *tú*):\n\n1. Where do you live?\n2. Do you live in a detached house or a flat?\n3. Where does your grandmother live?",
        marks: 3,
        modelAnswer: "1. *¿Dónde vives?*\n2. *¿Vives en un chalet o en un piso?*\n3. *¿Dónde vive tu abuela?*",
        markScheme: [
          {
            point: "*¿Dónde vives?* — opening *¿*, accent on *Dónde* and *tú* form *vives*",
            keywords: ["¿dónde vives?", "dónde vives", "vives"],
          },
          {
            point: "*¿Vives en un chalet o en un piso?* — no extra 'do', masculine *un chalet* and *un piso*",
            keywords: ["¿vives", "un chalet", "un piso"],
          },
          {
            point: "*¿Dónde vive tu abuela?* — third-person singular *vive* matching *tu abuela*",
            keywords: ["dónde vive", "tu abuela", "vive"],
          },
        ],
        commonError: "Leaving off the upside-down *¿* or the accent on *¿Dónde?*, or writing *¿Dónde vives tu abuela?* instead of matching the verb to *tu abuela* (*vive*).",
        difficulty: "core",
        guideRef: "types-of-home",
        hints: [
          "Spanish yes/no questions need no extra word for 'do' — just use the verb and question marks *¿ … ?*.",
          "In question 3, who is doing the living: 'you' or 'your grandmother'?",
        ],
        strategy: "Check the subject",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q06",
        question:
          "Rewrite each sentence in the **negative** in Spanish, and translate your new negative sentence into English:\n\n1. *En mi casa hay un jardín.*\n2. *Mi piso tiene un garaje.*\n3. *Hay una terraza en la primera planta.*",
        marks: 3,
        modelAnswer:
          "1. *En mi casa no hay jardín.* — In my house there isn't a garden.\n2. *Mi piso no tiene garaje.* — My flat doesn't have a garage.\n3. *No hay terraza en la primera planta.* — There isn't a terrace on the first floor.",
        markScheme: [
          {
            point: "*En mi casa no hay jardín.* (dropping *un*) + accurate English meaning",
            keywords: ["no hay jardín", "isn't a garden", "no garden"],
          },
          {
            point: "*Mi piso no tiene garaje.* (dropping *un*) + accurate English meaning",
            keywords: ["no tiene garaje", "doesn't have a garage", "no garage"],
          },
          {
            point: "*No hay terraza en la primera planta.* (dropping *una*) + accurate English meaning",
            keywords: ["no hay terraza", "first floor", "terrace"],
          },
        ],
        commonError: "Keeping *un* or *una* after *no hay* / *no tiene* (*no hay un jardín* instead of *no hay jardín*).",
        difficulty: "core",
        guideRef: "rooms",
        hints: [
          "Put *no* directly before *hay* or *tiene*.",
          "Remember the key rule from the guide: after *no hay* or *no tiene*, drop *un* / *una*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q07",
        question:
          "Each of these three dream-home sentences has **one** mistake. Write the corrected Spanish sentence and briefly explain why it was wrong:\n\n1. *Me gustaría vivo en un chalet en la costa.*\n2. *Mi casa ideal tendría una librería enorme porque me encanta leer.*\n3. *Me gusta vivir en una casa con piscina en el futuro.* (intended meaning: 'I would like to live in a house with a pool in the future.')",
        marks: 3,
        modelAnswer:
          "1. **Me gustaría vivir en un chalet en la costa.** — After *me gustaría*, always use an infinitive (*vivir*), never a conjugated verb (*vivo*).\n2. **Mi casa ideal tendría una biblioteca enorme porque me encanta leer.** — *Una librería* is a false friend meaning 'a bookshop'; 'a library' is *una biblioteca*.\n3. **Me gustaría vivir en una casa con piscina en el futuro.** — *Me gusta* means 'I like' (present fact); 'I would like' needs the chunk *me gustaría*.",
        markScheme: [
          {
            point: "Corrects *vivo* to *vivir* and explains that *me gustaría* must be followed by an infinitive",
            keywords: ["me gustaría vivir", "infinitive", "vivir"],
          },
          {
            point: "Corrects *librería* to *biblioteca* and explains that *librería* means 'bookshop'",
            keywords: ["biblioteca", "bookshop", "false friend"],
          },
          {
            point: "Corrects *me gusta* to *me gustaría* and explains 'I like' vs 'I would like'",
            keywords: ["me gustaría", "would like", "gustaría"],
          },
        ],
        commonError: "Leaving *librería* unchanged because it looks like 'library', or conjugating the verb after *me gustaría*.",
        difficulty: "core",
        guideRef: "my-dream-home",
        hints: [
          "Check what verb form always follows *me gustaría*.",
          "Watch out for the famous false friend for 'library' and the difference between *gusta* and *gustaría*.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q08",
        question:
          "Read the two messages from cousins Andrés and Sofía.\n\n> **Andrés:** «Vivo con mis padres en un piso en la planta doce, en el centro de Valencia. Está muy cerca del colegio y de las tiendas, y es bastante moderno. Pero está lejos del campo, es un poco pequeño y no tenemos jardín ni balcón.»\n\n> **Sofía:** «Mi familia vive en una granja antigua en un pueblo de Galicia, en el campo. La casa es enorme y tiene un jardín muy bonito, pero está muy lejos de la ciudad y del colegio, y los dormitorios son demasiado oscuros.»\n\nIn English, give **one advantage and one disadvantage** of Andrés's flat, and **one advantage and one disadvantage** of Sofía's farmhouse. Quote a key Spanish phrase from the text for each of your four points.",
        marks: 4,
        modelAnswer:
          "1. **Andrés — advantage:** His flat is in a very convenient central location near school and shops, and it is quite modern (*muy cerca del colegio y de las tiendas* / *bastante moderno*).\n2. **Andrés — disadvantage:** It is a bit small, far from the countryside, and has no garden or balcony (*no tenemos jardín ni balcón* / *un poco pequeño* / *lejos del campo*).\n3. **Sofía — advantage:** Her farmhouse is huge and has a very pretty garden in the countryside (*es enorme y tiene un jardín muy bonito*).\n4. **Sofía — disadvantage:** It is very far from the city and school, and the bedrooms are too dark (*muy lejos de la ciudad y del colegio* / *los dormitorios son demasiado oscuros*).",
        markScheme: [
          {
            point: "One advantage of Andrés's flat (central, near school/shops, or quite modern) with Spanish quote",
            keywords: ["cerca del colegio", "tiendas", "moderno", "centro"],
          },
          {
            point: "One disadvantage of Andrés's flat (no garden/balcony, a bit small, or far from countryside) with Spanish quote",
            keywords: ["no tenemos jardín", "balcón", "un poco pequeño", "lejos del campo"],
          },
          {
            point: "One advantage of Sofía's farm (huge, very pretty garden, or in the countryside) with Spanish quote",
            keywords: ["enorme", "jardín muy bonito", "campo"],
          },
          {
            point: "One disadvantage of Sofía's farm (very far from city/school, or bedrooms too dark) with Spanish quote",
            keywords: ["lejos de la ciudad", "colegio", "demasiado oscuros"],
          },
        ],
        commonError: "Giving general ideas about city flats vs farms without quoting the specific Spanish details from Andrés's and Sofía's messages.",
        difficulty: "challenge",
        guideRef: "location",
        hints: [
          "Split each message at the word *pero* ('but') — positives come before it and negatives come after it.",
          "Notice *no tenemos jardín ni balcón* and *demasiado oscuros* for clear disadvantages.",
          "Make sure every single one of your four English points includes a short Spanish quote as proof.",
        ],
        strategy: "Use context",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q09",
        question:
          "Rewrite this paragraph in the **plural**, changing *Mi piso* to *Los pisos de mi urbanización* and making every room plural too (*el salón → los salones*, *la cocina → las cocinas*, *el dormitorio → los dormitorios*). Make **every** verb, article, noun and adjective change needed:\n\n> Mi piso está en el este de Singapur. Es bastante moderno y muy luminoso. El salón es grande y gris, la cocina es blanca, y el dormitorio es cómodo pero un poco pequeño.",
        marks: 4,
        modelAnswer:
          "Los pisos de mi urbanización están en el este de Singapur. Son bastante modernos y muy luminosos. Los salones son grandes y grises, las cocinas son blancas, y los dormitorios son cómodos pero un poco pequeños.",
        markScheme: [
          {
            point: "Changes location verb *está* to plural *están*: *Los pisos de mi urbanización están en el este de Singapur.*",
            keywords: ["los pisos", "están", "singapur"],
          },
          {
            point: "Changes *es* to *son* and makes both adjectives masculine plural while keeping intensifiers unchanged: *Son bastante modernos y muy luminosos.*",
            keywords: ["son", "bastante modernos", "muy luminosos"],
          },
          {
            point: "Drops accent in *los salones*, forms *-e*/consonant plurals *grandes y grises*, and agrees *las cocinas son blancas*",
            keywords: ["los salones", "grandes", "grises", "las cocinas", "blancas"],
          },
          {
            point: "Keeps accent on *cómodos*, keeps *un poco* unchanged and agrees *pequeños*: *los dormitorios son cómodos pero un poco pequeños*",
            keywords: ["los dormitorios", "cómodos", "un poco pequeños"],
          },
        ],
        commonError: "Keeping an accent on *salónes*, making intensifiers plural (*bastantes modernos*, *unos pocos pequeños*), or forgetting to change *está* → *están* and *es* → *son*.",
        difficulty: "challenge",
        guideRef: "describing-home",
        hints: [
          "Check every verb first: *está* → *están*, and every *es* → *son*.",
          "Check plural rules: *salón → salones* (no accent), *gris → grises* (*-es* after a consonant), *grande → grandes*.",
          "Remember that intensifiers (*bastante*, *muy*, *un poco*) NEVER become plural.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "mi-casa-p4-q10",
        question:
          "Write a short blog post (5–6 sentences in Spanish) comparing a high-rise flat in Singapore with your ideal future home in Spain. You must include:\n\n- your current flat and a floor above the 10th floor (e.g. *en la planta doce* / *quince*)\n- one positive description and one negative description, both using intensifiers (*muy, bastante, un poco, demasiado*)\n- one room or feature your flat does **not** have, using *no hay* or *no tiene* (without *un/una*)\n- a contrast with *pero* saying where you would like to live (*Me gustaría vivir en…*)\n- at least **two** dream features using *Mi casa ideal tendría…* and a justification with *porque…* or *ya que…*",
        marks: 5,
        modelAnswer:
          "Ahora vivo en un piso en la planta doce, en el este de Singapur. Mi piso es muy luminoso y bastante cómodo, pero la cocina es demasiado pequeña. No hay jardín ni garaje, aunque tenemos un balcón bonito. Pero en el futuro me gustaría vivir en un chalet moderno en la costa de España. Mi casa ideal tendría una piscina en la azotea, vistas al mar y una biblioteca enorme, ya que me encanta leer y me gusta nadar.",
        markScheme: [
          {
            point: "Current flat in Singapore with a floor 11+ using cardinal number (*planta doce / trece / quince…*)",
            keywords: ["vivo en", "piso", "planta"],
          },
          {
            point: "Positive and negative descriptions with intensifiers (*muy, bastante, un poco, demasiado*) and accurate agreement",
            keywords: ["muy", "bastante", "un poco", "demasiado"],
          },
          {
            point: "Missing room/feature stated with *no hay* or *no tiene* and no *un/una*",
            keywords: ["no hay", "no tiene"],
          },
          {
            point: "Contrast using *pero* + *Me gustaría vivir en…* (infinitive after *gustaría*)",
            keywords: ["pero", "me gustaría vivir"],
          },
          {
            point: "At least two dream features with *Mi casa ideal tendría…* plus justification using *porque* or *ya que*",
            keywords: ["mi casa ideal tendría", "porque", "ya que"],
          },
        ],
        commonError: "Writing *me gustaría vivo* instead of the infinitive *vivir*, keeping *un/una* after *no hay*, or forgetting to justify the dream home with *porque* / *ya que*.",
        difficulty: "challenge",
        guideRef: "my-dream-home",
        hints: [
          "From the 11th floor up, Spanish uses ordinary numbers: *en la planta doce*, *en la planta quince*, *en la planta dieciocho*.",
          "After *no hay* or *no tiene*, drop *un/una* (*No hay jardín*), and after *me gustaría* always use the infinitive (*vivir*).",
          "Use *ya que* ('since') or *porque* ('because') at the end to explain why you chose those dream features.",
        ],
        strategy: "Recycle a chunk",
      },
    ],
  },
];
