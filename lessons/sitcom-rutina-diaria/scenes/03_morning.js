/* Scene 3: Morning routine & sequencers (morning).
   Showpiece: Custom animated Morning Routine Timeline (Primero 6:30 me levanto →
   Luego 6:40 me ducho → Después 7:00 desayuno → Más tarde 7:20 salgo de casa →
   Finalmente 7:45 llego al colegio), plus morning chunks grid, en + transport vs a pie,
   a + el = al contraction formula, and worked extended sentences. */
scene('morning', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: Unscramble Lucía's morning ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -192, 'LUCÍA’S MORNING — IN ORDER WITH SEQUENCERS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const orderRows = [
    ['1. Primero', 'me levanto.', 'First', '#818CF8'],
    ['2. Luego', 'me ducho.', 'Then / next', '#34D399'],
    ['3. Después', 'desayuno.', 'Afterwards', '#FBBF24'],
    ['4. Más tarde', 'salgo de casa.', 'Later', '#FB7185'],
    ['5. Finalmente', 'llego al colegio.', 'Finally', '#38BDF8'],
  ].map(([seq, act, gl, col], i) => {
    const r = G(discG); tr(r, 0, -124 + i * 74);
    E('rect', { x: -322, y: -28, width: 644, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, 7, seq, { size: 22, weight: 800, fill: col });
    T(r, -102, 7, act, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, 304, 7, gl, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 2. Morning Chunks Grid ('verbs') */
  const verbG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, verbG);
  T(verbG, 0, -196, 'MORNING ROUTINE CHUNKS (YO FORM)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mChunks = [
    ['desayuno', 'I have breakfast (+ el desayuno)', ES.gold],
    ['me pongo el uniforme', 'I put on my uniform (irreg. yo)', ES.lilac],
    ['salgo de casa', 'I leave home (irreg. yo)', ES.lilac],
    ['cojo / tomo el autobús', 'I catch the bus (Spain / LatAm)', ES.sky],
    ['voy al colegio', 'I go to school', ES.teal],
    ['llego al colegio', 'I arrive at school', ES.teal],
  ].map(([sp, en, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = -124 + Math.floor(i / 2) * 86;
    const b = G(verbG); tr(b, cx, cy);
    E('rect', { x: -156, y: -36, width: 312, height: 72, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -5, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  const bfBar = G(verbG); tr(bfBar, 0, 174);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, bfBar);
  T(bfBar, 0, -8, '**Para desayunar**, tomo **tostadas con kaya** y **un zumo de naranja**.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bfBar, 0, 22, 'Plus: **Las clases empiezan** = lessons start!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 3. Transport Compare ('transport') */
  const trCmp = esCompare(d.fg,
    { title: 'EN + VEHICLE (IN IT)', col: ES.sky, body: '**en autobús** (by bus)\n**en coche** (by car)\n**en metro** (by MRT)\n**en tren** (by train)\n**en bici** (by bike)\n**Voy al colegio en metro.**' },
    { title: 'A PIE (ON FOOT!)', col: ES.good, body: 'Your feet aren’t a vehicle!\n\n✓ **Voy al colegio a pie.**\n✓ **Voy andando.**\n✓ **Priya va al colegio a pie.**\n✗ NEVER **en pie**!' },
    { w: 725 });

  /* 4. Contraction a + el = al ('contraction') */
  const alForm = esFormula(d.fg, 'CONTRACTION LOCK: A + EL = AL', [
    { role: 'TO / AT', text: 'a', sub: 'preposition', col: ES.sky, size: 32 },
    { role: 'THE (MASC.)', text: 'el colegio', sub: 'masculine noun', col: ES.gold, size: 22 },
    { role: 'LOCKED!', text: 'al colegio', sub: 'voy al / llego al', col: ES.good, size: 24 },
  ], { w: 715, stroke: ES.coral });

  const alNote = esCard(d.fg,
    '✓ **Voy al colegio en metro.**   ✓ **Llego al colegio a las ocho.**\n✗ NEVER write **voy a el colegio** — always lock **a + el → al**!',
    { w: 715, size: 22, stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5. Showpiece: Animated Morning Routine Timeline ('sequencers') */
  const tlG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -196, 'MORNING ROUTINE TIMELINE (6:30 → 7:45)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal glowing track + animated progress bar
  E('line', { x1: -310, y1: -14, x2: 300, y2: -14, stroke: '#334155', 'stroke-width': 8, 'stroke-linecap': 'round' }, tlG);
  const trackProg = E('line', { x1: -310, y1: -14, x2: 300, y2: -14, stroke: ES.gold, 'stroke-width': 8, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tlG);
  E('polygon', { points: '322,-14 298,-26 298,-2', fill: ES.gold }, tlG);

  const stops = [
    { x: -260, seq: 'Primero', tm: '6:30', act1: 'me levanto', act2: '', col: '#818CF8' },
    { x: -130, seq: 'Luego', tm: '6:40', act1: 'me ducho', act2: '', col: '#34D399' },
    { x: 0,    seq: 'Después', tm: '7:00', act1: 'desayuno', act2: '', col: '#FBBF24' },
    { x: 130,  seq: 'Más tarde', tm: '7:20', act1: 'salgo', act2: 'de casa', col: '#FB7185' },
    { x: 260,  seq: 'Finalmente', tm: '7:45', act1: 'llego', act2: 'al colegio', col: '#38BDF8' },
  ].map(st => {
    const g = G(tlG); tr(g, st.x, 0);
    E('rect', { x: -58, y: -116, width: 116, height: 42, rx: 10, fill: '#1E224A', stroke: st.col, 'stroke-width': 3 }, g);
    T(g, 0, -88, st.seq, { size: 18, weight: 800, anchor: 'middle', fill: st.col });
    E('line', { x1: 0, y1: -74, x2: 0, y2: -24, stroke: st.col, 'stroke-width': 3 }, g);
    E('circle', { cx: 0, cy: -14, r: 10, fill: st.col, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
    T(g, 0, 26, st.tm, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 56, st.act1, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (st.act2) T(g, 0, 78, st.act2, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });

  const seqFoot = G(tlG); tr(seqFoot, 0, 166);
  E('rect', { x: -330, y: -44, width: 660, height: 88, rx: 14, fill: 'rgba(255,107,107,0.14)', stroke: ES.coral, 'stroke-width': 2.5 }, seqFoot);
  T(seqFoot, 0, -10, 'Also vary with: **entonces** (then, so)  ·  **por último** (lastly)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(seqFoot, 0, 22, 'Keep accents on **después** & **más tarde** — never repeat **y luego… y luego…**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Extended Sentences ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED MORNING SENTENCES**\n• **Primero me levanto a las seis y media, luego me ducho y después desayuno.**\n• **Salgo de casa a las siete y cuarto y llego al colegio a las ocho menos cuarto.**\n• Flexible time placement:\n**A las siete desayuno.**  =  **Desayuno a las siete.**',
    { w: 715, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('transport') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('contraction') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('sequencers') - 0.05, { set: 'stage', cast: { tilde: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 775, 390);
  d.pop(trCmp, at('transport') + 0.06, end('transport') + 0.2, 775, 380);
  d.pop(alForm, at('contraction') + 0.06, end('contraction') + 0.2, 780, 265);
  d.pop(alNote, at('contraction') + 0.22, end('contraction') + 0.2, 780, 495);
  d.pop(tlG, at('sequencers') + 0.06, end('sequencers') + 0.2, 775, 390);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    orderRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    mChunks.forEach((b, i) => op(b, P(t, mid('verbs', 0.06 + i * 0.11), 0.22, pop)));
    op(bfBar, P(t, mid('verbs', 0.72), 0.25, pop));

    const tp = P(t, at('sequencers') + 0.15, Math.max(2.0, (end('sequencers') - at('sequencers')) * 0.65), ease);
    trackProg.setAttribute('stroke-dashoffset', (1 - tp).toFixed(4));
    stops.forEach((st, i) => op(st, P(t, mid('sequencers', 0.08 + i * 0.14), 0.24, pop)));
    op(seqFoot, P(t, mid('sequencers', 0.76), 0.25, pop));
  };
});
