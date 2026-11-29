import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "deportes-p3",
    title: "Practice Paper 3",
    questions: [
      {
        kind: "short",
        id: "deportes-p3-q01",
        question: "Translate the sport into English: *la vela*",
        answer: { type: "text", accept: ["sailing"] },
        traps: [
          { spec: { type: "text", accept: ["candle", "a candle"] }, feedback: "True — *la vela* can mean 'candle'! But as a sport it means 'sailing'." },
          { spec: { type: "text", accept: ["sail", "a sail"] }, feedback: "*La vela* is the sail of a boat, yes — and as a sport it's 'sailing'." },
        ],
        solution: ["*La vela* = the sail of a boat → the sport is **sailing**."],
        difficulty: "warmup",
        guideRef: "sports-vocab",
        hints: ["Think of what pushes a boat along in the wind."],
        strategy: "Use context",
      },
      {
        kind: "mcq",
        id: "deportes-p3-q02",
        question: "Which is the Spanish for 'skiing'?",
        options: ["el esquiador", "la nieve", "el patinaje", "el esquí"],
        answerIndex: 3,
        explanation:
          "**El esquí** = skiing. *El esquiador* is a skier (a person), *la nieve* is snow and *el patinaje* is skating.",
        difficulty: "warmup",
        guideRef: "sports-vocab",
        hints: ["You want the sport — not the person, and not the snow."],
        strategy: "Eliminate options",
      },
      {
        kind: "short",
        id: "deportes-p3-q03",
        question: "Write the *ellos* form of *hacer* in the present tense.",
        answer: { type: "text", accept: ["hacen", "ellos hacen", "ellas hacen"] },
        traps: [
          { spec: { type: "text", accept: ["hagan", "ellos hagan"] }, feedback: "Only *yo* has a *g* (*hago*). *Ellos* is regular: *hacen*." },
          { spec: { type: "text", accept: ["hace", "ellos hace"] }, feedback: "*Hace* is singular (he / she). 'They' → *hacen*." },
        ],
        solution: ["The regular *-er* ending for *ellos* is *-en*.", "*hac-* + *-en* → **hacen**."],
        difficulty: "warmup",
        guideRef: "jugar-hacer-practicar",
        hints: ["Is the *ellos* form of *hacer* regular? Only one form has a *g*."],
      },
      {
        kind: "short",
        id: "deportes-p3-q04",
        question: "Translate into English: *una vez a la semana*",
        answer: { type: "text", accept: ["once a week", "one time a week", "once per week", "one time per week", "once weekly"] },
        traps: [{ spec: { type: "text", accept: ["twice a week", "two times a week"] }, feedback: "*Una vez* = one time = once. Twice would be *dos veces*." }],
        solution: ["*Una vez* = one time = once.", "*A la semana* = a week (per week).", "**once a week**"],
        difficulty: "warmup",
        guideRef: "frequency",
        hints: ["*Vez* = time (occasion). *Una* = one."],
      },
      {
        kind: "short",
        id: "deportes-p3-q05",
        question: "Write the *vosotros* form of *practicar* in the present tense.",
        answer: { type: "text", accept: ["practicáis", "vosotros practicáis", "vosotras practicáis"] },
        traps: [{ spec: { type: "text", accept: ["practican"] }, feedback: "That's the 'they' form (and the Latin American 'you all'). In Spain *vosotros* → *practicáis*." }],
        solution: ["*Practicar* is a regular *-ar* verb.", "The *vosotros* ending is *-áis* (with an accent).", "**practicáis**"],
        commonError: "Forgetting the accent: *practicais*.",
        difficulty: "core",
        guideRef: "jugar-hacer-practicar",
        hints: ["Regular *-ar* verb — what's the *vosotros* ending?", "Don't forget the accent on the *a*."],
        strategy: "Mind the accent",
      },
      {
        kind: "short",
        id: "deportes-p3-q06",
        question: "Translate into Spanish, speaking to a friend: 'Do you play rugby?'",
        answer: {
          type: "text",
          accept: [
            "juegas al rugby",
            "tú juegas al rugby",
            "juegas tú al rugby",
            "practicas el rugby",
            "practicas rugby",
            "tú practicas el rugby",
            "tú practicas rugby",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["juegas rugby", "tú juegas rugby"] }, feedback: "In Spain *jugar* needs *a*: *¿Juegas al rugby?*" },
          { spec: { type: "text", accept: ["jugas al rugby", "tú jugas al rugby"] }, feedback: "*Tú* is inside the boot, so u→ue: *juegas*." },
          { spec: { type: "text", accept: ["juega al rugby"] }, feedback: "*Juega* is the *él/ella* (or polite *usted*) form. To a friend, use *tú*: *juegas*." },
        ],
        solution: ["Speaking to a friend → *tú*.", "*Jugar* (u→ue) → *juegas*; rugby is a game → *al rugby*.", "**¿Juegas al rugby?**"],
        difficulty: "core",
        guideRef: "jugar-hacer-practicar",
        hints: ["A friend → which pronoun?", "Is *tú* inside the boot?", "Games need *a + el* → ?"],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "deportes-p3-q07",
        question: "Put the words in order to make a correct sentence: *veces / ciclismo / la / hago / tres / semana / a*",
        answer: { type: "text", accept: ["hago ciclismo tres veces a la semana", "tres veces a la semana hago ciclismo"] },
        traps: [{ spec: { type: "text", accept: ["tres veces hago ciclismo a la semana", "hago tres veces ciclismo a la semana"] }, feedback: "Keep the frequency chunk together: *tres veces a la semana*." }],
        solution: [
          "Verb + sport first: *Hago ciclismo*.",
          "Then the whole frequency chunk: *tres veces a la semana*.",
          "**Hago ciclismo tres veces a la semana.** (The chunk can also go at the start.)",
        ],
        difficulty: "core",
        guideRef: "frequency",
        hints: ["Find the verb and the sport — they go together.", "*Tres veces a la semana* is one chunk — keep it together."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "short",
        id: "deportes-p3-q08",
        question: "Translate into Spanish: 'My friends sometimes play basketball.'",
        answer: { type: "text", accept: [
            "mis amigos a veces juegan al baloncesto",
            "a veces mis amigos juegan al baloncesto",
            "mis amigos juegan al baloncesto a veces",
            "mis amigos juegan a veces al baloncesto",
            "mis amigos a veces practican el baloncesto",
            "a veces mis amigos practican el baloncesto",
            "mis amigos practican el baloncesto a veces",
            "mis amigas a veces juegan al baloncesto",
            "a veces mis amigas juegan al baloncesto",
            "mis amigas juegan al baloncesto a veces",
            "mis amigas juegan a veces al baloncesto",
            "mis amigas a veces practican el baloncesto",
            "a veces mis amigas practican el baloncesto",
            "mis amigas practican el baloncesto a veces",
          ] },
        traps: [
          { spec: { type: "text", accept: ["mis amigos a veces juegan baloncesto", "a veces mis amigos juegan baloncesto", "mis amigos juegan baloncesto a veces"] }, feedback: "Don't forget *al*: *juegan al baloncesto*." },
          { spec: { type: "text", accept: ["mis amigos a veces juega al baloncesto", "a veces mis amigos juega al baloncesto", "mis amigos a veces jugan al baloncesto", "a veces mis amigos jugan al baloncesto"] }, feedback: "*Mis amigos* = they → *juegan* (plural, with the u→ue change)." },
        ],
        solution: [
          "'Sometimes' = *a veces* — it can go at the start, before the verb or at the end.",
          "*Mis amigos* = they → *juegan* (u→ue).",
          "Basketball is a game → *al baloncesto*.",
          "**Mis amigos a veces juegan al baloncesto.** / **A veces mis amigos juegan al baloncesto.**",
        ],
        difficulty: "core",
        guideRef: "frequency",
        hints: ["What's the 'they' form of *jugar* — is it inside the boot?", "Games take *al*.", "Where can *a veces* go? Try the start of the sentence."],
        strategy: "Check the subject",
      },
      {
        kind: "short",
        id: "deportes-p3-q09",
        question: "Translate into English: *Creo que el atletismo es agotador pero sano.*",
        answer: { type: "text", accept: [
            "I think athletics is tiring but healthy",
            "I think athletics is exhausting but healthy",
            "I think athletics is tiring but it's healthy",
            "I think athletics is exhausting but it's healthy",
            "I think athletics is tiring but it is healthy",
            "I think athletics is exhausting but it is healthy",
            "I believe athletics is tiring but healthy",
            "I believe athletics is exhausting but healthy",
            "I believe athletics is tiring but it's healthy",
            "I believe athletics is exhausting but it's healthy",
            "I believe athletics is tiring but it is healthy",
            "I believe athletics is exhausting but it is healthy",
            "I think that athletics is tiring but healthy",
            "I think that athletics is exhausting but healthy",
            "I think that athletics is tiring but it's healthy",
            "I think that athletics is exhausting but it's healthy",
            "I think that athletics is tiring but it is healthy",
            "I think that athletics is exhausting but it is healthy",
            "I believe that athletics is tiring but healthy",
            "I believe that athletics is exhausting but healthy",
            "I believe that athletics is tiring but it's healthy",
            "I believe that athletics is exhausting but it's healthy",
            "I believe that athletics is tiring but it is healthy",
            "I believe that athletics is exhausting but it is healthy",
          ] },
        traps: [{ spec: { type: "text", accept: ["I think athletics is boring but healthy", "I think that athletics is boring but healthy"] }, feedback: "'Boring' is *aburrido*. *Agotador* = tiring / exhausting." }],
        solution: ["*Creo que* = I think (that).", "*Agotador* = tiring / exhausting; *sano* = healthy.", "**I think athletics is tiring but healthy.**"],
        difficulty: "core",
        guideRef: "sports-opinions",
        hints: ["*Creo que…* introduces an opinion.", "*Agotador* — think 'exhausting'.", "*Sano* is linked to 'sanitary': clean and healthy."],
        strategy: "Translate back to check",
      },
      {
        kind: "short",
        id: "deportes-p3-q10",
        question: "Translate into Spanish: 'My favourite sport is hockey.'",
        answer: { type: "text", accept: ["mi deporte preferido es el hockey", "mi deporte favorito es el hockey"] },
        traps: [
          { spec: { type: "text", accept: ["mi deporte preferida es el hockey", "mi deporte favorita es el hockey"] }, feedback: "*Deporte* is masculine, so *preferido* / *favorito*." },
          { spec: { type: "text", accept: ["mi preferido deporte es el hockey", "mi favorito deporte es el hockey"] }, feedback: "In Spanish the adjective goes after the noun: *mi deporte preferido*." },
        ],
        solution: [
          "'My favourite sport' → noun first, then the adjective: *mi deporte preferido* (or *favorito*).",
          "*Deporte* is masculine → *-o*.",
          "Keep the article with the sport: *el hockey*.",
          "**Mi deporte preferido es el hockey.**",
        ],
        difficulty: "core",
        guideRef: "sports-opinions",
        hints: ["Where does the adjective go in Spanish — before or after the noun?", "What gender is *deporte*?"],
        strategy: "Agreement check",
      },
      {
        kind: "short",
        id: "deportes-p3-q11",
        question: "Translate into Spanish: 'Tomorrow they are going to do gymnastics.'",
        answer: { type: "text", accept: [
            "mañana van a hacer gimnasia",
            "mañana van a practicar la gimnasia",
            "mañana van a practicar gimnasia",
            "mañana ellos van a hacer gimnasia",
            "mañana ellos van a practicar la gimnasia",
            "mañana ellos van a practicar gimnasia",
            "mañana ellas van a hacer gimnasia",
            "mañana ellas van a practicar la gimnasia",
            "mañana ellas van a practicar gimnasia",
            "van a hacer gimnasia mañana",
            "van a practicar la gimnasia mañana",
            "van a practicar gimnasia mañana",
            "ellos van a hacer gimnasia mañana",
            "ellos van a practicar la gimnasia mañana",
            "ellos van a practicar gimnasia mañana",
            "ellas van a hacer gimnasia mañana",
            "ellas van a practicar la gimnasia mañana",
            "ellas van a practicar gimnasia mañana",
          ] },
        traps: [
          { spec: { type: "text", accept: ["mañana van hacer gimnasia", "van hacer gimnasia mañana"] }, feedback: "Don't drop the *a*: *van a hacer*." },
          { spec: { type: "text", accept: ["mañana van a hacen gimnasia", "van a hacen gimnasia mañana"] }, feedback: "After *a*, keep the infinitive: *hacer*." },
        ],
        solution: [
          "'They are going to' = *van a*.",
          "'Do gymnastics' = *hacer gimnasia* (infinitive after *a*).",
          "'Tomorrow' = *mañana*, at the start or the end.",
          "**Mañana van a hacer gimnasia.**",
        ],
        difficulty: "core",
        guideRef: "sport-plans",
        hints: ["Which form of *ir* goes with 'they'?", "*Ir* + *a* + infinitive.", "Gymnastics → *hacer*, not *jugar*."],
        strategy: "Build it up",
      },
      {
        kind: "short",
        id: "deportes-p3-q12",
        question: "Your friend asks: *¿Quieres jugar al voleibol esta tarde?* Reply in Spanish: 'Sorry, I can't because I have to study.'",
        answer: { type: "text", accept: [
            "lo siento no puedo porque tengo que estudiar",
            "lo siento no puedo ya que tengo que estudiar",
            "lo siento pero no puedo porque tengo que estudiar",
            "lo siento pero no puedo ya que tengo que estudiar",
          ] },
        traps: [
          { spec: { type: "text", accept: ["lo siento no puedo porque tengo estudiar"] }, feedback: "*Tener* needs *que* before the infinitive: *tengo que estudiar*." },
          { spec: { type: "text", accept: ["lo siento no puedo porque tengo que estudio", "lo siento no puedo porque tengo que estudiando"] }, feedback: "After *tengo que*, use the infinitive: *estudiar*." },
        ],
        solution: [
          "'Sorry' = *Lo siento*.",
          "'I can't' = *no puedo* (*poder*, o→ue).",
          "'Because I have to study' = *porque tengo que estudiar*.",
          "**Lo siento, no puedo porque tengo que estudiar.**",
        ],
        difficulty: "core",
        guideRef: "sport-plans",
        hints: ["'Sorry' is a fixed phrase: *Lo…*", "*Poder* is a boot verb: o→ue in the *yo* form.", "'Have to' = *tener que* + infinitive."],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "deportes-p3-q13",
        question:
          "Write 4 sentences in Spanish about how often you and your family do sport. Include:\n\n- three DIFFERENT frequency expressions\n- one sentence with *nunca*\n- one sentence about another person (*mi padre, mi hermana…*)\n- correct use of *jugar a* and *hacer*",
        marks: 4,
        modelAnswer:
          "*Hago natación dos veces a la semana en la piscina de mi edificio. Mi hermana juega al baloncesto todos los días porque está en el equipo del colegio. De vez en cuando mi padre y yo hacemos ciclismo en East Coast Park. Mi madre no hace deporte nunca, ¡pero le encanta ver el tenis en la tele!*\n\n(I go swimming twice a week in the pool in my building. My sister plays basketball every day because she's in the school team. From time to time my dad and I go cycling in East Coast Park. My mum never does sport — but she loves watching tennis on TV!)",
        markScheme: [
          { point: "Three different frequency expressions", keywords: ["a menudo", "a veces", "de vez en cuando", "todos los dias", "una vez", "dos veces", "los fines de semana", "siempre", "los lunes"] },
          { point: "A correct negative with nunca (Nunca + verb / No + verb + nunca)", keywords: ["nunca"] },
          { point: "A sentence about another person with the él/ella form (juega / hace)", keywords: ["mi padre", "mi madre", "mi hermano", "mi hermana", "juega", "hace"] },
          { point: "jugar a(l) for games and hacer for activities, used correctly", keywords: ["juego al", "juega al", "jugamos al", "hago", "hacemos"] },
        ],
        commonError: "Writing *juego nunca* without *no*, or using *juego* with *mi hermana*.",
        difficulty: "challenge",
        guideRef: "frequency",
        hints: [
          "Choose your three frequency expressions before you start writing.",
          "*Nunca*: either before the verb, or *no* + verb + *nunca*.",
          "For another person, use the *él/ella* form: *juega, hace*.",
        ],
        strategy: "Build it up",
      },
      {
        kind: "written",
        id: "deportes-p3-q14",
        question:
          "Write a paragraph (5–6 sentences) in Spanish comparing the sport you normally do with what you're going to do next weekend. Include:\n\n- the present tense with a frequency expression\n- the immediate future (*voy a* + infinitive)\n- a future time phrase\n- both *jugar a* and *hacer*\n- an opinion with a reason, and a connective such as *pero* or *sin embargo*",
        marks: 5,
        modelAnswer:
          "*Normalmente juego al fútbol tres veces a la semana con mi equipo. Me encanta porque es emocionante y juego con mis mejores amigos. Sin embargo, el fin de semana que viene no voy a jugar al fútbol. Voy a visitar a mis abuelos en un pueblo cerca de Málaga y vamos a hacer ciclismo en las montañas. Creo que va a ser agotador, pero mi abuelo dice que es muy sano.*\n\n(Normally I play football three times a week with my team. I love it because it's exciting and I play with my best friends. However, next weekend I'm not going to play football. I'm going to visit my grandparents in a village near Málaga and we're going to go cycling in the mountains. I think it's going to be exhausting, but my grandad says it's very healthy.)",
        markScheme: [
          { point: "Present tense habit with a frequency expression", keywords: ["normalmente", "a menudo", "todos los", "veces a la semana", "los sabados", "los lunes", "siempre", "a veces"] },
          { point: "Immediate future with ir a + infinitive", keywords: ["voy a", "vamos a", "va a"] },
          { point: "A future time phrase", keywords: ["el fin de semana que viene", "este fin de semana", "el sabado que viene", "manana", "la semana que viene"] },
          { point: "Both jugar a(l) and hacer used correctly", keywords: ["juego al", "jugar al", "hago", "hacer"] },
          { point: "An opinion with a reason, plus a connective", keywords: ["porque", "ya que", "pero", "sin embargo"] },
        ],
        commonError: "Using the present for the plan (*el sábado que viene juego…*) or conjugating after *voy a* (*voy a juego*).",
        difficulty: "challenge",
        guideRef: "sport-plans",
        hints: [
          "Plan two halves: what you normally do (present) and what you're going to do (future).",
          "Signal the switch with a connective: *Sin embargo, el fin de semana que viene…*",
          "Tick off each checklist point as you write.",
        ],
        strategy: "Build it up",
      },
      {
        kind: "short",
        id: "deportes-p3-q15",
        question:
          "Rewrite this sentence about Carmen, starting with *Carmen…*: change everything from 'I' to 'she'.\n\n    Juego al tenis y hago natación porque me gusta el deporte.",
        answer: {
          type: "text",
          accept: [
            "carmen juega al tenis y hace natación porque le gusta el deporte",
            "carmen juega al tenis y hace natación porque a ella le gusta el deporte",
          ],
        },
        traps: [
          { spec: { type: "text", accept: ["carmen juega al tenis y hace natación porque me gusta el deporte"] }, feedback: "Nearly! *Me gusta* still means 'I like'. For 'she likes', change the pronoun: *le gusta*." },
          { spec: { type: "text", accept: ["carmen juega al tenis y hago natación porque le gusta el deporte", "carmen juega al tenis y hago natación porque me gusta el deporte"] }, feedback: "Every verb must change: *hago* → *hace*." },
          { spec: { type: "text", accept: ["carmen juga al tenis y hace natación porque le gusta el deporte"] }, feedback: "*Jugar* keeps its stem change in the *ella* form: *juega*." },
        ],
        solution: [
          "*Juego* → *ella* form: *juega* (still inside the boot).",
          "*Hago* → *hace*.",
          "*Me gusta* ('it pleases me') → *le gusta* ('it pleases her'). *Gusta* stays the same — only the pronoun changes.",
          "**Carmen juega al tenis y hace natación porque le gusta el deporte.**",
        ],
        commonError: "Changing both verbs but leaving *me gusta*.",
        difficulty: "challenge",
        guideRef: "jugar-hacer-practicar",
        hints: [
          "There are three things to change — find all three.",
          "Two verbs change their ending to the *ella* form.",
          "With *gustar*, the verb stays the same; only the little pronoun changes: *me → te → le*.",
        ],
        strategy: "Check the subject",
      },
    ],
  },

  // =========================================================================
  // PRACTICE PAPER 4 (WRITTEN)
  // =========================================================================
  {
    id: "deportes-p4",
    title: "Practice Paper 4",
    questions: [
      {
        kind: "written",
        id: "deportes-p4-q01",
        question:
          "Explain in English how word endings help you predict the gender (*el* or *la*) of Spanish sports. Include the rule for *-ismo*, *-ción*, and *-aje*, and give ONE Spanish sport example (with its article) for each ending.",
        marks: 3,
        modelAnswer:
          "In Spanish, noun endings give strong clues to gender:\n\n- Words ending in **-ismo** are masculine, e.g. *el atletismo* or *el ciclismo*.\n- Words ending in **-ción** are feminine (and always take an accent on the *ó*), e.g. *la natación* or *la equitación*.\n- Words ending in **-aje** are masculine, e.g. *el patinaje*.",
        markScheme: [
          {
            point: "States that -ismo is masculine with a correct example + article (el atletismo / el ciclismo)",
            keywords: ["el atletismo", "el ciclismo", "-ismo", "ismo", "masculine"],
          },
          {
            point: "States that -ción is feminine with a correct example + article (la natación / la equitación)",
            keywords: ["la natación", "la natacion", "la equitación", "la equitacion", "-ción", "cion", "feminine"],
          },
          {
            point: "States that -aje is masculine with the example el patinaje",
            keywords: ["el patinaje", "-aje", "aje", "masculine"],
          },
        ],
        commonError:
          "Writing the sport without its article (*atletismo* instead of *el atletismo*) or forgetting the accent on *-ción* (*natacion*, *equitacion*).",
        difficulty: "warmup",
        guideRef: "sports-vocab",
        hints: [
          "Match each ending (*-ismo*, *-ción*, *-aje*) to *el* (masculine) or *la* (feminine).",
          "Write the article (*el* or *la*) in front of every Spanish example — and remember the accent on *-ción*.",
        ],
        strategy: "Gender detective (el/la)",
      },
      {
        kind: "written",
        id: "deportes-p4-q02",
        question:
          "Write three short sentences in Spanish saying that YOU do each of these sports, using **each sport's own verb** instead of *hacer*: (1) swimming, (2) cycling, and (3) skiing.",
        marks: 3,
        modelAnswer:
          "1. *Nado.* (e.g. *Nado los lunes en la piscina.*)\n2. *Monto en bici.* (e.g. *Monto en bici los sábados.*)\n3. *Esquío.* (e.g. *Esquío en invierno.*)",
        markScheme: [
          {
            point: "Correct yo form of nadar for swimming (nado)",
            keywords: ["nado"],
          },
          {
            point: "Correct yo form of montar en bici for cycling (monto en bici)",
            keywords: ["monto en bici", "monto en bicicleta"],
          },
          {
            point: "Correct yo form of esquiar for skiing with the accent (esquío)",
            keywords: ["esquío", "esquio"],
          },
        ],
        commonError:
          "Using *hago natación / hago ciclismo / hago esquí* when the task asks for each sport's own verb, or missing the written accent on *esquío*.",
        difficulty: "warmup",
        guideRef: "jugar-hacer-practicar",
        hints: [
          "Think of the single verbs / verb phrases: *nadar*, *montar en bici*, and *esquiar*.",
          "Put each one into the *yo* form (*-o*) — and watch the written accent on *esquío*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "deportes-p4-q03",
        question:
          "Explain in English the difference between *Los miércoles juego al bádminton* and *El miércoles voy a jugar al bádminton*. In your answer, explain:\n\n1. what the article (*los* vs *el*) tells you about frequency\n2. why neither sentence contains the word *en*\n3. why *miércoles* does not add *-s* in the plural",
        marks: 3,
        modelAnswer:
          "1. **Los miércoles** (plural article) means 'on Wednesdays' (every Wednesday — a regular habit, paired with present tense *juego*), whereas **el miércoles** (singular article) means 'on Wednesday' (one specific Wednesday, paired with immediate future *voy a jugar*).\n2. Spanish uses the definite article (*el / los*) directly before days of the week to mean 'on' — it never uses *en*.\n3. Days of the week that already end in *-s* (*lunes, martes, miércoles, jueves, viernes*) stay unchanged in the plural; only *sábado* and *domingo* add *-s*.",
        markScheme: [
          {
            point: "Contrasts plural los miércoles (habit / every Wednesday) with singular el miércoles (one specific Wednesday)",
            keywords: ["every wednesday", "on wednesdays", "habit", "routine", "one", "specific"],
          },
          {
            point: "Explains that Spanish uses el/los for 'on' with days and never uses en",
            keywords: ["never", "no en", "article", "without en", "don't use en", "do not use en"],
          },
          {
            point: "Explains that days ending in -s stay unchanged in the plural (unlike sábado/domingo)",
            keywords: ["ends in -s", "ends in s", "already ends in s", "unchanged", "does not change", "doesn't change"],
          },
        ],
        commonError:
          "Translating 'on' literally with *en* (*en los miércoles*) or trying to make *miércoles* plural by adding *-es* (*miércoleses*).",
        difficulty: "core",
        guideRef: "frequency",
        hints: [
          "Compare singular *el* with plural *los* — which means a repeated routine and which means a single day?",
          "Look at the final letter of *miércoles* to explain why its spelling stays identical in the plural.",
        ],
        strategy: "Use the time phrase",
      },
      {
        kind: "written",
        id: "deportes-p4-q04",
        question:
          "Translate these three sentences into Spanish, making sure every article is kept and every adjective agrees:\n\n1. Horse riding is tiring.\n2. Sailing is relaxing.\n3. Swimming and gymnastics are healthy.",
        marks: 3,
        modelAnswer:
          "1. *La equitación es agotadora.*\n2. *La vela es relajante.*\n3. *La natación y la gimnasia son sanas.*",
        markScheme: [
          {
            point: "La equitación es agotadora (feminine article + -ora ending)",
            keywords: ["la equitación es agotadora", "la equitacion es agotadora", "agotadora"],
          },
          {
            point: "La vela es relajante (feminine article + unchanged -e adjective)",
            keywords: ["la vela es relajante", "relajante"],
          },
          {
            point: "La natación y la gimnasia son sanas (both articles + son + feminine plural sanas)",
            keywords: ["la natación y la gimnasia son sanas", "la natacion y la gimnasia son sanas", "son sanas"],
          },
        ],
        commonError:
          "Leaving *agotador* masculine (*la equitación es agotador*), inventing *relajanta*, or writing *es sano / son sanos* for two feminine sports.",
        difficulty: "core",
        guideRef: "sports-opinions",
        hints: [
          "All four sports here are feminine — keep *la* in front of each sport talked about in general.",
          "Check each adjective rule: *-or* adds *-a* (*agotadora*), *-e* stays unchanged (*relajante*), and two feminine nouns need *son* + *-as*.",
        ],
        strategy: "Agreement check",
      },
      {
        kind: "written",
        id: "deportes-p4-q05",
        question:
          "Write a short 3-line dialogue in Spanish between two friends arranging to play padel (*el pádel*). Include:\n\n- an invitation question using *¿Quieres…?* and a day of the week\n- an acceptance phrase (*¡Sí, vale!*, *¡Claro!*, or *¡Qué buena idea!*) plus a question asking where or what time to meet\n- a reply fixing the meeting details using *Quedamos…*",
        marks: 3,
        modelAnswer:
          "*—¿Quieres jugar al pádel el domingo?*\n*—¡Qué buena idea! ¿Dónde y a qué hora quedamos?*\n*—Quedamos a las diez en el polideportivo.*\n\n(—Do you want to play padel on Sunday? —What a good idea! Where and what time shall we meet? —Let's meet at ten o'clock at the sports centre.)",
        markScheme: [
          {
            point: "Correct invitation using ¿Quieres jugar al pádel… + a day of the week",
            keywords: ["quieres jugar al pádel", "quieres jugar al padel", "quieres jugar"],
          },
          {
            point: "Acceptance phrase plus ¿A qué hora quedamos? or ¿Dónde quedamos?",
            keywords: ["vale", "claro", "buena idea", "a qué hora quedamos", "a que hora quedamos", "dónde quedamos", "donde quedamos"],
          },
          {
            point: "Reply using quedamos with a time (a las…) and/or a place (en el polideportivo…)",
            keywords: ["quedamos a las", "quedamos en", "quedamos"],
          },
        ],
        commonError:
          "Conjugating the second verb after *quieres* (*¿Quieres juegas…?*), forgetting *al* before *pádel*, or writing the day with a capital letter.",
        difficulty: "core",
        guideRef: "sport-plans",
        hints: [
          "After *¿Quieres…?* keep *jugar* in the infinitive and contract *a + el pádel* → *al pádel*.",
          "Use *quedar* in the *nosotros* form (*quedamos*) both to ask and to confirm the time and place.",
        ],
        strategy: "Recycle a chunk",
      },
      {
        kind: "written",
        id: "deportes-p4-q06",
        question:
          "Explain in English why Spanish uses the article in the first two sentences but drops it in the third:\n\n1. *El yoga es muy relajante.* (why *el*, not *la*, and why keep it?)\n2. *Me encanta el kárate.* (why keep *el*?)\n3. *Hago yoga y hago kárate.* (why no *el*?)",
        marks: 3,
        modelAnswer:
          "1. *Yoga* is a borrowed word (loanword), so it takes the masculine gender of *el deporte* (*el yoga*) even though it ends in *-a*; the article is kept because *el yoga* is the subject and refers to yoga in general.\n2. After *gustar* and *encantar*, Spanish keeps the definite article when talking about a sport in general (*Me encanta el kárate*, never *me encanta kárate*).\n3. After *hacer*, the article is usually dropped (*Hago yoga, hago kárate*).",
        markScheme: [
          {
            point: "Explains that yoga is masculine (el yoga) because it is a loanword taking the gender of el deporte despite ending in -a",
            keywords: ["loanword", "borrowed", "el deporte", "masculine", "ends in -a", "ends in a"],
          },
          {
            point: "Explains that Spanish keeps the article when talking about a sport in general (as subject or after gustar/encantar)",
            keywords: ["in general", "general", "subject", "gustar", "encantar", "keep"],
          },
          {
            point: "Explains that after hacer the article is usually dropped",
            keywords: ["hacer", "dropped", "drop", "omitted", "no article", "without"],
          },
        ],
        commonError:
          "Assuming *yoga* is feminine because of its *-a* ending, or forgetting that *gustar/encantar* require the article while *hacer* drops it.",
        difficulty: "core",
        guideRef: "sports-vocab",
        hints: [
          "Think about where the word *yoga* comes from and what gender *el deporte* has.",
          "Contrast the rule for talking about a sport in general (subject / after *encantar*) with the rule after *hacer*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "deportes-p4-q07",
        question:
          "Explain the 'boot' pattern of *jugar* in the present tense, write out ALL SIX forms (from *yo* to *ellos/ellas*), and explain **why** *nosotros* and *vosotros* stay outside the boot.",
        marks: 4,
        modelAnswer:
          "*Jugar* is a *u → ue* stem-changing ('boot') verb. Inside the boot (*yo, tú, él/ella, ellos/ellas*), spoken stress falls on the stem, so *u* stretches to *ue*. Outside the boot (*nosotros, vosotros*), the stress moves onto the ending (*ju-GA-mos, ju-GÁIS*), so the stem stays *jug-*:\n\n- *yo juego*\n- *tú juegas*\n- *él / ella juega*\n- *nosotros / nosotras jugamos*\n- *vosotros / vosotras jugáis*\n- *ellos / ellas juegan*",
        markScheme: [
          {
            point: "Identifies the u → ue stem change for the four forms inside the boot (juego, juegas, juega, juegan)",
            keywords: ["juego", "juegas", "juega", "juegan"],
          },
          {
            point: "Gives the two unchanged forms outside the boot, including the accent on jugáis (jugamos, jugáis)",
            keywords: ["jugamos", "jugáis", "jugais"],
          },
          {
            point: "Explains that stress falls on the stem inside the boot and shifts to the ending in nosotros and vosotros",
            keywords: ["stress", "ending", "stem", "outside the boot"],
          },
          {
            point: "Uses all six present-tense -ar endings accurately (-o, -as, -a, -amos, -áis, -an)",
            keywords: ["yo juego", "tú juegas", "tu juegas", "juegan", "jugamos", "jugáis"],
          },
        ],
        commonError:
          "Writing *juegamos* or *juegáis* by changing the stem outside the boot, or forgetting the written accent on *jugáis*.",
        difficulty: "core",
        guideRef: "jugar-hacer-practicar",
        hints: [
          "List the six persons in order: *yo, tú, él/ella, nosotros, vosotros, ellos/ellas*.",
          "Say *JUE-go* and *ju-GA-mos* aloud — listen for where the spoken stress lands.",
        ],
        strategy: "Say it aloud",
      },
      {
        kind: "written",
        id: "deportes-p4-q08",
        question:
          "This short paragraph contains FOUR mistakes with frequency expressions, days, and negatives. Rewrite it completely correctly in Spanish, then briefly state each mistake you fixed.\n\n> En los lunes juego al tenis y hago esquí dos vez al año. Hago nunca vela, pero nado todas los domingos.",
        marks: 4,
        modelAnswer:
          "**Corrected Spanish:** *Los lunes juego al tenis y hago esquí dos veces al año. Nunca hago vela* (or *No hago nunca vela*), *pero nado todos los domingos.*\n\n**The four fixes:**\n1. *En los lunes* → **Los lunes** (never use *en* for 'on' with days of the week).\n2. *dos vez* → **dos veces** (plural of *vez* changes *z → c* and adds *-es*).\n3. *Hago nunca vela* → **Nunca hago vela** / **No hago nunca vela** (if *nunca* follows the verb, *no* must go before the verb).\n4. *todas los domingos* → **todos los domingos** (*todo* agrees with masculine plural *los domingos*).",
        markScheme: [
          {
            point: "Removes en from En los lunes → Los lunes (no en with days)",
            keywords: ["los lunes", "no en", "without en"],
          },
          {
            point: "Fixes dos vez → dos veces (plural of vez, z → c)",
            keywords: ["dos veces", "veces"],
          },
          {
            point: "Fixes Hago nunca vela → Nunca hago vela or No hago nunca vela",
            keywords: ["nunca hago vela", "no hago nunca vela", "no hago vela nunca"],
          },
          {
            point: "Fixes todas los domingos → todos los domingos (masculine plural agreement)",
            keywords: ["todos los domingos", "todos"],
          },
        ],
        commonError:
          "Writing *No nunca hago vela* (putting two negatives before the verb), or spelling *veces* with a *z* (*dos vezes*).",
        difficulty: "challenge",
        guideRef: "frequency",
        hints: [
          "Scan the four phrases one by one: *En los lunes*, *dos vez*, *Hago nunca*, and *todas los domingos*.",
          "Check *nunca*'s two legal positions: either before the verb alone, or after the verb with *no* in front.",
          "Check agreement on *todo* with *los domingos* and the spelling change in the plural of *vez*.",
        ],
        strategy: "Look for the pattern",
      },
      {
        kind: "written",
        id: "deportes-p4-q09",
        question:
          "Write a paragraph (4–5 sentences) in Spanish giving contrasting opinions about sport for BOTH yourself and a friend or family member. Include:\n\n- *me encanta* or *me gusta* with a singular sport (keeping the article) and a reason with *porque*\n- *me gustan* with a plural noun (e.g. *los deportes de equipo / acuáticos / de invierno*)\n- an infinitive used as the subject with a masculine singular adjective (e.g. *Nadar es…* or *Hacer gimnasia es…*)\n- another person's opinion using *le gusta(n)* or *le encanta(n)*, contrasted with *pero* or *sin embargo*",
        marks: 4,
        modelAnswer:
          "*Me encanta la vela porque es muy relajante. También me gustan los deportes de equipo, sobre todo el baloncesto porque es emocionante. Creo que hacer gimnasia es divertido, aunque es bastante difícil. Sin embargo, a mi hermano no le gusta nada la vela porque dice que es aburrida; a él le encanta el rugby.*\n\n(I love sailing because it's very relaxing. I also like team sports, especially basketball because it's exciting. I think doing gymnastics is fun, although it's quite difficult. However, my brother doesn't like sailing at all because he says it's boring; he loves rugby.)",
        markScheme: [
          {
            point: "Singular opinion with me encanta / me gusta + article + sport + reason with porque",
            keywords: ["me encanta el", "me encanta la", "me gusta el", "me gusta la", "porque"],
          },
          {
            point: "Plural opinion using me gustan + a plural noun (e.g. los deportes…)",
            keywords: ["me gustan los", "me gustan las", "me gustan"],
          },
          {
            point: "Infinitive used as subject + es + masculine singular adjective (e.g. nadar es sano, hacer gimnasia es divertido)",
            keywords: ["nadar es", "correr es", "esquiar es", "patinar es", "hacer gimnasia es", "hacer natación es", "hacer natacion es", "jugar al"],
          },
          {
            point: "Another person's opinion using le gusta(n) / le encanta(n) with a contrast connective (pero / sin embargo)",
            keywords: ["le gusta", "le gustan", "le encanta", "le encantan", "pero", "sin embargo"],
          },
        ],
        commonError:
          "Dropping the article after *me encanta* (*me encanta vela*), using singular *me gusta* before *los deportes*, or making the adjective feminine after an infinitive (*hacer gimnasia es divertida*).",
        difficulty: "challenge",
        guideRef: "sports-opinions",
        hints: [
          "Draft one sentence per bullet point so nothing is missed.",
          "Remember that an infinitive as subject (*Hacer gimnasia / Nadar*) always takes a masculine singular adjective (*divertido / sano*).",
          "For another person, switch *me* to *le* (*a mi hermano le gusta…*) and link the contrast with *pero* or *sin embargo*.",
        ],
        strategy: "Build it up",
      },
      {
        kind: "written",
        id: "deportes-p4-q10",
        question:
          "Write a Spanish text-message exchange (5–6 lines) between you and a friend making sport plans for the holidays (*en las vacaciones*). Include:\n\n- an invitation from your friend using *¿Quieres…?* and a future time phrase\n- a polite refusal using *Lo siento, no puedo porque tengo que…*\n- an alternative suggestion using *¿Vamos a…?* or *podemos* + infinitive\n- a negative future plan using *no* + *ir a* + infinitive (*no voy a…* or *no vamos a…*)\n- final agreement fixing the details with *¿Dónde quedamos?* or *¿A qué hora quedamos?* and an answer using *Quedamos…*",
        marks: 5,
        modelAnswer:
          "*—¡Hola! ¿Quieres jugar al tenis mañana por la mañana en las vacaciones?*\n*—Lo siento, no puedo porque tengo que hacer los deberes. Además, mañana no voy a jugar al tenis porque voy a visitar a mis abuelos.*\n*—¡Vale! ¿Y el sábado que viene? Podemos ir a la piscina o hacer vela.*\n*—¡Claro! ¡Qué buena idea! Vamos a hacer vela. ¿A qué hora y dónde quedamos?*\n*—Quedamos a las diez en el polideportivo.*\n\n(—Hi! Do you want to play tennis tomorrow morning in the holidays? —Sorry, I can't because I have to do my homework. Also, tomorrow I'm not going to play tennis because I'm going to visit my grandparents. —OK! What about next Saturday? We can go to the swimming pool or go sailing. —Of course! What a good idea! Let's go sailing. What time and where shall we meet? —Let's meet at ten at the sports centre.)",
        markScheme: [
          {
            point: "Invitation using ¿Quieres + infinitive? with a future time phrase",
            keywords: ["quieres", "mañana", "manana", "esta tarde", "este fin de semana", "que viene", "en las vacaciones"],
          },
          {
            point: "Polite refusal using lo siento, no puedo porque tengo que + infinitive",
            keywords: ["lo siento", "no puedo", "tengo que"],
          },
          {
            point: "Alternative suggestion using ¿vamos a…? or podemos + infinitive",
            keywords: ["vamos a", "podemos"],
          },
          {
            point: "Negative immediate future with no directly before ir + a + infinitive (no voy a / no vamos a)",
            keywords: ["no voy a", "no vamos a", "no va a", "no van a"],
          },
          {
            point: "Meeting details asked and answered using quedamos + a time and/or place",
            keywords: ["quedamos", "a las", "en el polideportivo", "en la piscina", "en el parque"],
          },
        ],
        commonError:
          "Dropping *que* in *tengo que*, placing *no* after *voy* (*voy no a jugar*), or conjugating the verb after *voy a / quieres / podemos*.",
        difficulty: "challenge",
        guideRef: "sport-plans",
        hints: [
          "Plan the exchange line by line: invite → refuse + negative plan → new day/activity → accept + ask details → confirm with *quedamos*.",
          "Check every two-verb phrase (*quieres jugar, tengo que estudiar, podemos ir, no voy a jugar*): the second verb stays an infinitive.",
          "Make sure *no* goes straight before *voy/vamos* in your negative future plan.",
        ],
        strategy: "Build it up",
      },
    ],
  },
];
