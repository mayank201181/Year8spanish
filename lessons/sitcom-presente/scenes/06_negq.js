/* Scene 6: Negatives and questions (negq).
   Showpieces: Custom SVG Negative Sandwich Diagram (no + verb + nunca/nada/nadie/tampoco/ni…ni)
   and Custom SVG 12-Tile Accented Question-Words Wall.
   Also covers basic no placement, negative-word-first flip (Yo tampoco / A mí tampoco),
   ¿ … ? warning mark, 3 question rules (¿Por qué? vs porque, ¿Cuántos/as?, prepositions first),
   and worked examples. */
scene('negq', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde');

  /* 1. Basic 'no' placement ('neg_basic') */
  const negG = G(d.fg);
  const fNeg = esFormula(negG, 'MAKING A SENTENCE NEGATIVE: NO RIGHT BEFORE VERB', [
    { role: 'NEGATIVE', text: 'No', sub: 'first!', col: ES.coral, size: 28 },
    { role: '(REFLEXIVE)', text: '(me / te / se)', sub: 'if reflexive', col: ES.gold, size: 19 },
    { role: 'VERB', text: 'juego / levanto', sub: 'conjugated', col: ES.teal, size: 20 },
  ], { w: 710, stroke: ES.coral });
  tr(fNeg, 0, -92);
  const nEx = esCard(negG,
    'Juego al críquet.  →  **No juego** al críquet.\nMe levanto temprano.  →  **No me levanto** temprano.',
    { w: 710, size: 24, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(nEx, 0, 114);

  /* 2. Showpiece: Custom SVG Spanish Negative Sandwich Diagram ('sandwich') */
  const sandG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, sandG);
  T(sandG, 0, -202, 'THE SPANISH NEGATIVE SANDWICH (COMPULSORY!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 big sandwich blocks across top
  const mkSlice = (cx, lbl, big, col, sz) => {
    const s = G(sandG); tr(s, cx, -124);
    E('rect', { x: -104, y: -46, width: 208, height: 92, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3.5 }, s);
    T(s, 0, -16, lbl, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(s, 0, 22, big, { size: sz || 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return s;
  };
  const s1 = mkSlice(-220, 'BEFORE VERB', 'NO', ES.coral, 26);
  const s2 = mkSlice(0,    'MIDDLE',      'VERB', ES.sky, 26);
  const s3 = mkSlice(220,  'AFTER VERB',  'NADA / NUNCA…', ES.gold, 19);

  const sRows = [
    ['no… nunca (never)',    '**No** ordeno **nunca** mi dormitorio.'],
    ['no… nada (nothing)',   '**No** hago **nada** los domingos.'],
    ['no… nadie (nobody)',   '**No** hay **nadie** en casa.'],
    ['no… ni… ni (neither)', '**No** juego **ni** al fútbol **ni** al tenis.'],
  ].map(([lbl, ex], i) => {
    const r = G(sandG); tr(r, 0, -24 + i * 62);
    E('rect', { x: -326, y: -24, width: 652, height: 50, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -308, 7, lbl, { size: 16, weight: 800, fill: ES.gold, font: FB });
    T(r, -68, 7, ex, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 3. Negative Word First Flip ('first') */
  const firCard = esCard(d.fg,
    '**NEGATIVE WORD FIRST → DROP “NO”!**\n**Nunca** ordeno mi dormitorio.  =  **No** ordeno **nunca** mi dormitorio.\n**Nadie** lava los platos en mi casa.\n**Tampoco** veo la tele.\n\n“Me neither” → **Yo tampoco.**\nWith **gustar** → **A mí tampoco.** (**No me gusta… — A mí tampoco.**)',
    { w: 705, size: 22, tab: 'TWO EQUAL WAYS', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 4. Opening ¿ … ? Warning Mark ('qmark') */
  const qmCard = esCard(d.fg,
    '**WRITTEN QUESTIONS ALWAYS OPEN WITH ¿ AND CLOSE WITH ?**\nWhy? Yes/no questions can use the exact same words as a statement:\n\nStatement: **Tienes un perro.**\nQuestion: **¿Tienes un perro?** (rising voice!)\nOr swap subject after verb: **¿Juega tu hermana al tenis?**',
    { w: 705, size: 23, tab: 'TILDE’S WARNING MARK', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 5. Showpiece: 12-Tile Accented Question-Words Wall ('qwords') */
  const qwG = G(d.fg);
  E('rect', { x: -358, y: -248, width: 716, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, qwG);
  T(qwG, 0, -206, 'EVERY QUESTION WORD CARRIES AN ACCENT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const qwData = [
    ['¿Qué?', 'What?'], ['¿Dónde?', 'Where?'], ['¿Adónde?', 'Where (to)?'], ['¿De dónde?', 'Where from?'],
    ['¿Cuándo?', 'When?'], ['¿Cómo?', 'How / What like?'], ['¿Por qué?', 'Why? (2 words!)'], ['¿Quién?', 'Who?'],
    ['¿Cuánto/s?', 'How much/many?'], ['¿Con quién?', 'Who with?'], ['¿A qué hora?', 'At what time?'], ['¿Cuál?', 'Which (one)?'],
  ];
  const qwTiles = qwData.map(([sp, en], i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const cx = -246 + col * 164, cy = -132 + row * 116;
    const tG = G(qwG); tr(tG, cx, cy);
    E('rect', { x: -75, y: -46, width: 150, height: 92, rx: 14, fill: '#1E224A', stroke: ES.gold, 'stroke-width': 2.5 }, tG);
    T(tG, 0, -6, sp, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(tG, 0, 24, en, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return tG;
  });
  T(qwG, 0, 206, 'Linking words take NO accent: **la casa donde vivo** · **Pienso que…**', { size: 18, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* 6. 3 Question Rules ('traps') */
  const trCard = esCard(d.fg,
    '**THREE SHARP QUESTION RULES:**\n**1.** **¿Por qué?** (why? — 2 words, accent) ≠ **porque** (because — 1 word, NO accent)\n**2.** **¿Cuánto?** agrees with the noun:\n**¿Cuántos hermanos tienes?** · **¿Cuántas horas duermes?**\n**3.** Prepositions go **IN FRONT**:\n✓ **¿Con quién juegas?**  ·  ✗ NEVER **¿Quién juegas con?**',
    { w: 710, size: 22, tab: '3 QUESTION RULES', tabCol: '#DC2626', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 7. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED EXAMPLES — NEGATIVES & QUESTIONS**\n1. From **Juego al tenis con mi hermano** (who with?):\n→ **¿Con quién juegas al tenis?**\n2. “How many brothers do you have?” → **¿Cuántos hermanos tienes?**\n3. “I never tidy my bedroom” (2 ways):\n**Nunca ordeno mi dormitorio.** = **No ordeno nunca mi dormitorio.**\n4. “I don’t do anything” → **No hago nada.**',
    { w: 710, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sandwich') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('first') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('qmark') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('qwords') - 0.05, { set: 'stage', cast: { tilde: { x: 210, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('traps') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(negG, at('neg_basic') + 0.06, end('neg_basic') + 0.2, 775, 385);
  d.pop(sandG, at('sandwich') + 0.06, end('sandwich') + 0.2, 775, 390);
  d.pop(firCard, at('first') + 0.06, end('first') + 0.2, 775, 375);
  d.pop(qmCard, at('qmark') + 0.06, end('qmark') + 0.2, 780, 375);
  d.pop(qwG, at('qwords') + 0.06, end('qwords') + 0.2, 775, 390);
  d.pop(trCard, at('traps') + 0.06, end('traps') + 0.2, 775, 375);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    [s1, s2, s3].forEach((s, i) => op(s, P(t, mid('sandwich', 0.05 + i * 0.10), 0.22, pop)));
    sRows.forEach((r, i) => op(r, P(t, mid('sandwich', 0.34 + i * 0.13), 0.22, pop)));
    qwTiles.forEach((tl, i) => op(tl, P(t, mid('qwords', 0.04 + i * 0.06), 0.18, pop)));
  };
});
