/* Scene 3: Future time phrases (time).
   Showpiece: Custom SVG Monday-to-Next-Year Future Timeline (Hoy es lunes:
   esta tarde / esta noche -> mañana -> pasado mañana -> este fin de semana ->
   la semana que viene -> // -> el año que viene), matching guide.ts!
   Covers full vocab grid, 3 agreement patterns (este/esta, que viene, próximo/a),
   no-mixing trap stamp, singular vs plural days, Singapore examples, and worked practice. */
scene('time', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('cruz'); d.who('tilde'); d.who('verbo');

  /* 1. SHOWPIECE: Custom SVG Monday-to-Next-Year Future Timeline ('discovery') */
  const tlG = G(d.fg);
  E('rect', { x: -360, y: -240, width: 720, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -196, 'HOY ES LUNES — FUTURE TIMELINE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Timeline bar with jump // between next week and next year
  E('line', { x1: -322, y1: -10, x2: 196, y2: -10, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  E('line', { x1: 224, y1: -10, x2: 314, y2: -10, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  E('polygon', { points: '332,-10 310,-20 310,0', fill: ES.gold }, tlG);
  // Jump // slash
  E('line', { x1: 196, y1: 6, x2: 208, y2: -26, stroke: ES.gold, 'stroke-width': 4 }, tlG);
  E('line', { x1: 212, y1: 6, x2: 224, y2: -26, stroke: ES.gold, 'stroke-width': 4 }, tlG);

  const nodes = [
    [-292, 'hoy (lunes)', 'esta tarde\nesta noche', ES.gold],
    [-186, 'martes', 'mañana', ES.sky],
    [-74,  'miércoles', 'pasado\nmañana', ES.teal],
    [46,   'sáb y dom', 'este fin\nde semana', ES.good],
    [156,  'next week', 'la semana\nque viene', ES.lilac],
    [274,  'next year', 'el año\nque viene', ES.coral],
  ].map(([nx, day, sp, col]) => {
    const n = G(tlG); tr(n, nx, -10);
    E('circle', { r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, n);
    T(n, 0, -36, day, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(n, 0, 34, sp, { size: 17, weight: 800, anchor: 'middle', fill: col, lh: 21 });
    return n;
  });

  // Literal meaning callouts at bottom
  const litBox = G(tlG); tr(litBox, 0, 152);
  E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES.teal, 'stroke-width': 2.5 }, litBox);
  T(litBox, 0, -14, '**pasado mañana** = literally “past tomorrow” (day after tomorrow)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(litBox, 0, 22, '**la semana que viene** = “the week that is coming” (from **venir**)!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  /* 2. Full Vocab Grid ('vocab') */
  const vocG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, vocG);
  T(vocG, 0, -190, 'ESSENTIAL FUTURE TIME STARTERS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vTiles = [
    ['mañana por la mañana', 'tomorrow morning (2 meanings!)', ES.gold, -165, -108],
    ['mañana por la tarde', 'tomorrow afternoon / evening', ES.gold, 165, -108],
    ['dentro de dos días', 'in two days’ time', ES.sky, -165, -12],
    ['luego / más tarde', 'later', ES.sky, 165, -12],
    ['en el futuro', 'in the future', ES.teal, -165, 84],
    ['en las vacaciones', 'in the holidays', ES.teal, 165, 84],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(vocG); tr(b, cx, cy);
    E('rect', { x: -154, y: -38, width: 308, height: 76, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -4, sp, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 24, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  const mNote = G(vocG); tr(mNote, 0, 182);
  E('rect', { x: -318, y: -28, width: 636, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, mNote);
  T(mNote, 0, 7, '**mañana** = tomorrow  ·  **la mañana** = the morning → **mañana por la mañana**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Three Patterns ('patterns') */
  const patCard = esCard(d.fg,
    '**THREE AGREEMENT PATTERNS TO SPOT:**\n**1. este / esta (“this”)** AGREES with the noun:\n   **este fin de semana** · **esta tarde** · **esta noche**\n**2. … que viene** goes **AFTER** & **NEVER changes** (verb clause):\n   **el lunes que viene** · **la semana que viene** · **el año que viene**\n**3. próximo / próxima** goes **BEFORE** & **AGREES** (adjective):\n   **el próximo sábado** · **la próxima semana** · **las próximas vacaciones**',
    { w: 715, size: 21, tab: 'THREE PATTERNS', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 4. Mix Trap ('mixtrap') */
  const mixCmp = esCompare(d.fg,
    { title: 'TRAP: MIXING BOTH ✗', col: ES.bad, body: '✗ **la próxima semana que viene**\n(doubled “next”!)\n\n✗ **la próximo semana**\n(forgot **-a** agreement!)' },
    { title: 'FIX: PICK ONE ✓', col: ES.good, body: '✓ **la semana que viene**\n\nOR\n\n✓ **la próxima semana**\n(clear, crisp, agrees!)' },
    { w: 720 });
  const mixStamp = esStamp(d.fg, 'PICK ONE!', '#F5B731');

  /* 5. Days & Placement ('days') */
  const dayCard = esCard(d.fg,
    '**DAYS OF THE WEEK — NO WORD FOR “ON”!**\n**El sábado** (singular) = on Saturday (one coming plan)\n**Los sábados** (plural) = on Saturdays (every week = habit!)\n\n**Start with your time phrase** to signal the future fast:\n**Pasado mañana vamos a visitar el museo.**\n(= Vamos a visitar el museo pasado mañana.)',
    { w: 705, size: 22, tab: 'DAYS & WORD ORDER', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });

  /* 6. Singapore & Spain Examples ('singapore') */
  const sgCard = esCard(d.fg,
    '**SINGAPORE & SPAIN FUTURE PLANS:**\n**Esta noche va a llover mucho.**\n(Tonight it’s going to rain a lot.)\n**En las vacaciones de junio voy a ir a Malasia con mi familia.**\n**El año que viene mi hermano va a empezar la secundaria.**\n**En diciembre vamos a ir a Sevilla.**',
    { w: 710, size: 22, tab: 'SOL’S NOTEBOOK', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED PRACTICE — TIME PHRASES**\n1. “Next Saturday we’re going to go to the pool”:\n   **El sábado que viene vamos a ir a la piscina.**\n   (= **El próximo sábado vamos a ir a la piscina.**)\n2. “Tomorrow I’m going to play football”:\n   **Mañana voy a jugar al fútbol.** (ball game → **al**)\n3. “Next summer” (**el verano**): **el verano que viene** / **el próximo verano**',
    { w: 715, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('patterns') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mixtrap') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('days') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('singapore') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(tlG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 385);
  d.pop(patCard, at('patterns') + 0.06, end('patterns') + 0.2, 775, 380);
  d.pop(mixCmp, at('mixtrap') + 0.06, end('mixtrap') + 0.2, 780, 345);
  d.pop(dayCard, at('days') + 0.06, end('days') + 0.2, 775, 375);
  d.pop(sgCard, at('singapore') + 0.06, end('singapore') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    nodes.forEach((n, i) => op(n, P(t, mid('discovery', 0.08 + i * 0.12), 0.22, pop)));
    op(litBox, P(t, mid('discovery', 0.60), 0.26, pop));
    vTiles.forEach((b, i) => op(b, P(t, mid('vocab', 0.05 + i * 0.11), 0.22, pop)));
    op(mNote, P(t, mid('vocab', 0.55), 0.24, pop));

    const mSt = t >= mid('mixtrap', 0.40) && t <= end('mixtrap') + 0.2;
    op(mixStamp, mSt ? 1 : 0);
    if (mSt) { tr(mixStamp, 780, 565, 0.80); mixStamp.set(P(t, mid('mixtrap', 0.40), 0.36, linear)); }
  };
});
