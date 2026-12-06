/* Scene 6: Three time frames together (threetenses).
   Showpiece: Custom SVG Tres Tiempos — 3-Time-Frame Track (AYER / HOY / MAÑANA)
   with animated glowing runner, station banners, and verb clue pills (mirroring guide.ts!),
   plus Diego's discovery, 7-Verb 3-Tense Cheat Matrix, person switch & opinions,
   Spain vs Latin America + sports headlines, worked switch, and top-mark model paragraph. */
scene('threetenses', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('sam');

  /* 1. Discovery: Diego's 3 Sentences ('discovery') */
  const discCard = esCard(d.fg,
    '**DIEGO’S THREE TIME FRAMES — SPOT THE VERB!**\n**Normalmente juego** al baloncesto.  (Present)\n**Ayer jugué** al baloncesto.  (Preterite — past!)\n**Mañana voy a jugar** al baloncesto.  (Near future!)\n\nThe **verb** carries the time frame; the time phrase confirms it.\nThey MUST agree — **Ayer voy a jugar** ✗ makes no sense!',
    { w: 710, size: 22, tab: 'THREE FRAMES', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 2. Custom SVG Showpiece: TRES TIEMPOS — 3-Time-Frame Track ('track') */
  const trkG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, trkG);
  T(trkG, 0, -196, 'TRES TIEMPOS — PAST · PRESENT · NEAR FUTURE TRACK', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal glowing track rail
  E('line', { x1: -306, y1: -8, x2: 296, y2: -8, stroke: '#334155', 'stroke-width': 12, 'stroke-linecap': 'round' }, trkG);
  const trackArr = arrow(trkG, -306, -8, 326, -8, { color: ES.gold, width: 5, head: 15 });

  // 3 Stations
  const stations = [
    [-218, 'AYER',   'el pretérito',     'Ayer fui\nal cine.',       'jugué · comí · fui',  ES.lilac],
    [0,    'HOY',    'el presente',      'Hoy voy\nal colegio.',     'juego · como · voy',  ES.good],
    [218,  'MAÑANA', 'el futuro (ir a)', 'Mañana voy a ir\na la playa.', 'voy a + infinitive', ES.gold],
  ].map(([sx, topT, subT, exT, clueT, col]) => {
    const st = G(trkG); tr(st, sx, 0);
    // Top station banner
    E('rect', { x: -98, y: -162, width: 196, height: 84, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3.5 }, st);
    T(st, 0, -128, topT, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(st, 0, -98, subT, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    // Connector + station dot on track
    E('line', { x1: 0, y1: -78, x2: 0, y2: -18, stroke: col, 'stroke-width': 3 }, st);
    E('circle', { cx: 0, cy: -8, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, st);
    // Bottom example card
    E('rect', { x: -98, y: 24, width: 196, height: 138, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, st);
    T(st, 0, 62, exT, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 26 });
    E('rect', { x: -88, y: 118, width: 176, height: 32, rx: 8, fill: '#141738' }, st);
    T(st, 0, 140, clueT, { size: 14, weight: 800, anchor: 'middle', fill: col, font: FB });
    return st;
  });

  // Animated glowing runner orb moving along the track
  const runner = G(trkG);
  E('circle', { r: 22, fill: glow('#FFE45C') }, runner);
  E('circle', { r: 7, fill: '#FFFFFF' }, runner);

  const trkFoot = G(trkG); tr(trkFoot, 0, 198);
  E('rect', { x: -326, y: -24, width: 652, height: 48, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, trkFoot);
  T(trkFoot, 0, 6, 'Verb form + time phrase MUST agree: **fui → voy → voy a ir**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. 7-Verb 3-Tense Cheat Matrix ('matrix') */
  const matG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, matG);
  T(matG, 0, -198, '7 POWER VERBS ACROSS ALL 3 TIME FRAMES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Column headers
  T(matG, -270, -158, 'VERB', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(matG, -108, -158, 'PAST (PRETERITE)', { size: 17, weight: 800, anchor: 'middle', fill: ES.lilac, font: FB });
  T(matG, 62,   -158, 'PRESENT', { size: 17, weight: 800, anchor: 'middle', fill: ES.good, font: FB });
  T(matG, 240,  -158, 'NEAR FUTURE', { size: 17, weight: 800, anchor: 'middle', fill: ES.gold, font: FB });

  const matRows = [
    ['ir',    'fui',   'voy',   'voy a ir'],
    ['hacer', 'hice',  'hago',  'voy a hacer'],
    ['jugar', 'jugué', 'juego', 'voy a jugar'],
    ['comer', 'comí',  'como',  'voy a comer'],
    ['ver',   'vi',    'veo',   'voy a ver'],
    ['tener', 'tuve',  'tengo', 'voy a tener'],
    ['ser',   'fue',   'es',    'va a ser'],
  ].map(([inf, pa, pr, fu], i) => {
    const r = G(matG); tr(r, 0, -120 + i * 52);
    E('rect', { x: -332, y: -22, width: 664, height: 44, rx: 10, fill: i % 2 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)' }, r);
    T(r, -270, 7, inf, { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(r, -108, 7, pa,  { size: 22, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
    T(r, 62,   7, pr,  { size: 22, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
    T(r, 240,  7, fu,  { size: 21, weight: 800, anchor: 'middle', fill: '#FDE68A' });
    return r;
  });

  /* 4. Person Switch & Opinion Trio ('personswitch') */
  const psCard = esCard(d.fg,
    '**SWITCHING PERSON & OPINIONS**\nPast: **Ayer mi hermano jugó al tenis.**\nPresent: **Normalmente mi hermano juega al tenis.**\nNear future: **Mañana mi hermano va a jugar al tenis.**\n(Only **ir** changes: **voy → va**; infinitive stays fixed!)\n\nOpinions: **Fue genial · Es genial · Va a ser genial.**',
    { w: 710, size: 22, tab: 'PERSON SWITCH', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 5. Real-World Spain vs Latin America + Headlines ('realworld') */
  const rwCard = esCard(d.fg,
    '**REAL-WORLD SPANISH: SPAIN vs LATIN AMERICA**\nFor something completed earlier **today**:\n  Spain: **hoy he comido paella**\n  Latin America: **hoy comí paella**  (both right in their region!)\n\nFootball headlines love preterites:\n  **El Real Madrid ganó 2–1. Marcó en el último minuto.**',
    { w: 710, size: 22, tab: 'SOL’S GUIDEBOOK', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 6. Worked Switch ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED TIME-FRAME SWITCHES**\nStart: **Normalmente como en casa.**\n→ Past: **Ayer comí en casa.**\n→ Future: **Mañana voy a comer en casa.**\n\nLink past + future with **pero**:\n**El fin de semana pasado fui a la playa,**\n**pero el fin de semana que viene voy a ir a la montaña.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Top-Mark 3-Tense Model Paragraph ('paragraph') */
  const paraG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, paraG);
  T(paraG, 0, -176, 'TOP-MARK 3-TENSE PARAGRAPH (ALL THREE FRAMES!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const paraRows = [
    ['PAST (PRETERITE)', ES.lilac, 'Ayer fui al polideportivo con Marcus y jugamos al bádminton. ¡Fue genial!'],
    ['PRESENT',          ES.good,  'Hoy voy al colegio en MRT y tengo clase de español.'],
    ['NEAR FUTURE',      ES.gold,  'Mañana voy a ir a casa de mi abuela porque es su cumpleaños.'],
  ].map(([tag, col, sent], i) => {
    const r = G(paraG); tr(r, 0, -90 + i * 116);
    E('rect', { x: -330, y: -48, width: 660, height: 96, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -308, -18, tag, { size: 16, weight: 800, fill: col, font: FB });
    const lns = esWrap(sent, 20, 616, FD, 700);
    lns.forEach((ln, k) => T(r, -308, 12 + k * 26, ln, { size: 20, weight: 700, fill: '#FFFFFF' }));
    return r;
  });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('track') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('matrix') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('personswitch') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('realworld') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('paragraph') - 0.05, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(trkG, at('track') + 0.06, end('track') + 0.2, 778, 385);
  d.pop(matG, at('matrix') + 0.06, end('matrix') + 0.2, 778, 385);
  d.pop(psCard, at('personswitch') + 0.06, end('personswitch') + 0.2, 775, 375);
  d.pop(rwCard, at('realworld') + 0.06, end('realworld') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(paraG, at('paragraph') + 0.06, end('paragraph') + 0.25, 778, 385);

  return t => {
    d.upd(t);
    trackArr.set(P(t, mid('track', 0.04), 0.45, ease));
    stations.forEach((st, i) => op(st, P(t, mid('track', 0.08 + i * 0.26), 0.24, pop)));
    const runP = P(t, mid('track', 0.10), Math.max(1.5, end('track') - at('track') - 1.2), ease);
    tr(runner, lerp(-218, 218, runP), -8);
    op(runner, t >= mid('track', 0.08) ? 1 : 0);

    matRows.forEach((r, i) => op(r, P(t, mid('matrix', 0.04 + i * 0.10), 0.20, pop)));
    paraRows.forEach((r, i) => op(r, P(t, mid('paragraph', 0.06 + i * 0.26), 0.24, pop)));
  };
});
