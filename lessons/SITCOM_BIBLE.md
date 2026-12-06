# ¡No Me Digas! — Year 8 Spanish Sitcom Bible

## Show Premise
**¡No Me Digas!** is a mockumentary school comedy set in **Room S3 (Spanish Club)** at Marina Cove School in Singapore. Five quirky characters — two humans and three animated Spanish-study props — survive Year 8 Spanish without mixing up `ser` and `estar`, forgetting an accent mark, or accidentally saying "I am very heat".

## Cast & Voices (Kokoro TTS)
| Key | Name | Voice | Role & Voice Colour |
|---|---|---|---|
| `sam` | Sam | `af_bella` | Enthusiastic Year 8 learner who invents hilarious English-to-Spanish literal translations before Señora Cruz steps in. (`#F4A261`) |
| `cruz` | Señora Cruz | `bf_emma` | Warm, sharp Spanish teacher who anchors every tense, gender agreement, and exam-ready extended sentence. (`#2EC4B6`) |
| `tilde` | Tilde | `am_puck` | Mischievous floating accent-mark sprite who polices `hablo` vs `habló`, `¿…?`, `ñ`, and `a + el = al`. (`#FF6B8B`) |
| `verbo` | Verbo | `bm_george` | Theatrical verb-chart book in a flamenco cape who turns stem-changing boot verbs, reflexives, and preterite endings into drama. (`#A882FF`) |
| `sol` | Sol | `af_sky` | Sunny pocket guidebook obsessed with Spanish towns, weather maps, free time, and comparing Singapore with Spain. (`#FFD166`) |

## Language & Kokoro TTS Rules (CRITICAL)
1. **On screen (`cap` and SVG cards):** ALWAYS display exact **Spanish with accents and inverted punctuation** (`á, é, í, ó, ú, ñ, ¿, ¡`) straight from the topic's `guide.ts`. NEVER use single `*` italics or backticks in `cap` or SVG strings (`**bold**` only).
2. **Spoken narration (`say`):** Kokoro is an English TTS engine. Speak clear, lively English with readable Spanish words/phrases; if Kokoro trips on `ñ` or an accent during `check_audio.py`, write the phonetic cue cleanly in `say` (e.g. `"sen-yor-ah"`, `"ah-yer"`) while keeping the exact accented Spanish in `cap`.
3. **Every word, verb table, preposition, and grammar rule** comes STRICTLY from `lib/topics/<topic>/guide.ts`.
4. **Explain every grammar term the first time** (e.g. "reflexive verb — an action you do to yourself, like getting yourself up"), keeping tone warm and Year 8 friendly.

## Visual Kit (`es.js` — set `META["kit"] = ["sitcom", "es"]`)
- `esDirector(S)` — Full mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `esTitle(parent, epLine)` — Cold-open/title card for **¡NO ME DIGAS!**.
- `esClassroom(parent)` & `esStageBg(parent)` — Room S3 Spanish whiteboard classroom & spotlight stage.
- `esCast(parent, kind, o)` — Animated cast puppets (`sam`, `cruz`, `tilde`, `verbo`, `sol`) with talking mouths & expressions.
- `esCard(parent, text, o)`, `esVerbTable(parent, title, rows, o)`, `esFormula(parent, title, blocks, o)`, `esCompare(parent, left, right, o)`, `esStamp(parent, text, col)`.
- `esQuizScene(S, o)` — Built-in quick-fire quiz finale (`q1`/`a1`..`q5`/`a5`, `outro`, `sting1`).
