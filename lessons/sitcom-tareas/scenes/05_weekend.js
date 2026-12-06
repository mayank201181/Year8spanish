/* Scene 5: This weekend: voy a… (chores) (weekend).
   Covers Normalmente paso vs Mañana voy a pasar discovery, Verbo's ir + a + infinitive
   Verb Table (voy… van + no voy a hago / never drop a), Future Time Phrases + mañana vs la mañana
   + negative rule, Showpiece: Custom SVG Present Habit vs Future Plan Timeline (repeating present
   dots vs glowing future nodes after hoy), Top-mark Obligation+Future Mix + Spanish sobremesa
   host-family tip, and Worked Examples. */
scene('weekend', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('cruz');

  /* 1. Discovery: Normalmente vs Mañana ('discovery') */
  const discG = G(d.fg);
  const discCmp = esCompare(discG,
    { title: 'HABIT (PRESENT TENSE)', col: ES.sky, body: '**Normalmente** **paso**\nla aspiradora.\n\nRoutine that repeats\nagain and again!' },
    { title: 'PLAN (IMMEDIATE FUTURE)', col: ES.gold, body: '**Mañana** **voy a pasar**\nla aspiradora.\n\nPrediction:\n**Mañana voy a cocinar.**' },
    { w: 720 });
  tr(discCmp, 0, -52);
  const discRule = esCard(discG,
    'IMMEDIATE FUTURE (what you’re going to do soon) = **ir + a + infinitive**!',
    { w: 720, size: 22, stroke: ES.good, boldFill: '#FFE45C' });
  tr(discRule, 0, 168);

  /* 2. Showpiece 1: ir + a + infinitive Verb Table ('irtable') */
  const irG = G(d.fg);
  const irTbl = esVerbTable(irG, 'IR + A + INFINITIVE (IMMEDIATE FUTURE)', [
    { pronoun: 'yo', form: 'voy a', gloss: 'voy a lavar el coche', boot: true },
    { pronoun: 'tú', form: 'vas a', gloss: 'vas a poner la mesa', boot: true },
    { pronoun: 'él / ella', form: 'va a', gloss: 'va a cortar el césped', boot: true },
    { pronoun: 'nosotros/as', form: 'vamos a', gloss: 'vamos a limpiar la cocina' },
    { pronoun: 'vosotros/as', form: 'vais a', gloss: 'vais a regar las plantas' },
    { pronoun: 'ellos / ellas', form: 'van a', gloss: 'van a ir de compras' },
  ], { w: 710, stroke: ES.lilac });
  tr(irTbl, 0, -50);
  const irWarn = esCard(irG,
    '✓ **voy a hacer la cama** · ✗ NEVER **voy a hago** or **voy lavar**!',
    { w: 710, size: 20, stroke: ES.bad, boldFill: '#FFE45C' });
  tr(irWarn, 0, 198);

  /* 3. Future Time Phrases + mañana vs la mañana + Negatives ('timephrases') */
  const tpG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, tpG);
  T(tpG, 0, -196, 'FUTURE TIME PHRASES & NEGATIVES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tTiles = [
    ['mañana', 'tomorrow', ES.gold, -162, -124],
    ['pasado mañana', 'day after tomorrow', ES.sky, 162, -124],
    ['esta tarde / esta noche', 'this evening / tonight', ES.teal, -162, -52],
    ['este fin de semana', 'this weekend', ES.gold, 162, -52],
    ['el sábado', 'on Saturday', ES.lilac, -162, 20],
    ['la semana que viene', 'la próxima semana (next wk)', ES.sky, 162, 20],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(tpG); tr(b, cx, cy);
    E('rect', { x: -152, y: -28, width: 304, height: 58, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -3, sp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 20, en, { size: 14.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  E('rect', { x: -322, y: 68, width: 644, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, tpG);
  T(tpG, 0, 96, '**mañana** = tomorrow  ·  **la mañana** = the morning', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(tpG, 0, 122, '→ **mañana por la mañana** = tomorrow morning!', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -322, y: 148, width: 644, height: 68, rx: 12, fill: 'rgba(255,107,107,0.14)', stroke: ES.coral, 'stroke-width': 2.5 }, tpG);
  T(tpG, 0, 178, 'NEGATIVES: put **no** before **ir**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(tpG, 0, 204, '**Este fin de semana no voy a planchar.**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 4. Showpiece 2: Custom SVG Habit vs Plan Timeline ('timeline') */
  const tlG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -196, 'NORMALMENTE (PRESENT) vs MAÑANA (FUTURE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Habit dots repeating along the top
  T(tlG, 0, -148, 'HABIT (present tense): repeats all along the timeline', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const hDots = [];
  for (let i = 0; i < 11; i++) {
    const cx = -280 + i * 56;
    hDots.push(E('circle', { cx, cy: -116, r: 8, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2.5 }, tlG));
  }

  // Main timeline axis
  E('line', { x1: -316, y1: -56, x2: 300, y2: -56, stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  E('polygon', { points: '296,-66 320,-56 296,-46', fill: '#FFE45C' }, tlG);

  // HOY marker
  E('line', { x1: -76, y1: -76, x2: -76, y2: -36, stroke: '#FF6B6B', 'stroke-width': 5 }, tlG);
  T(tlG, -76, -12, 'HOY', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Glowing future nodes
  const f1 = G(tlG); tr(f1, 76, -56);
  E('circle', { r: 22, fill: glow('#FFE45C') }, f1);
  E('circle', { r: 12, fill: '#FFE45C', stroke: '#1E293B', 'stroke-width': 3 }, f1);
  T(f1, 0, 38, 'mañana', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(f1, 0, 58, 'voy a lavar el coche', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const f2 = G(tlG); tr(f2, 232, -56);
  E('circle', { r: 22, fill: glow('#56D69B') }, f2);
  E('circle', { r: 12, fill: '#56D69B', stroke: '#1E293B', 'stroke-width': 3 }, f2);
  T(f2, 0, 38, 'el domingo', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(f2, 0, 58, 'va a cocinar', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Present vs Future sentence table below timeline
  const cmpRows = [
    ['Normalmente hago la cama.', 'Este fin de semana voy a hacer la cama.'],
    ['Los sábados lavo los platos.', 'Mañana voy a lavar el coche.'],
    ['Mi hermano nunca cocina.', 'El domingo mi hermano va a cocinar.'],
  ];
  cmpRows.forEach(([pr, fu], i) => {
    const ry = 54 + i * 56;
    E('rect', { x: -330, y: ry - 20, width: 318, height: 46, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: ES.sky, 'stroke-width': 2 }, tlG);
    T(tlG, -171, ry + 9, pr, { size: 15.5, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });
    E('rect', { x: 12, y: ry - 20, width: 318, height: 46, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2 }, tlG);
    T(tlG, 171, ry + 9, fu, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
  });

  /* 5. Top-mark Mix + Host-Family Sobremesa ('mix') */
  const mixG = G(d.fg);
  const mixForm = esFormula(mixG, 'MIX OBLIGATION + IMMEDIATE FUTURE!', [
    { role: 'HABIT + OBLIGATION', text: 'Normalmente', sub: 'no tengo que cocinar', col: ES.sky, size: 19 },
    { role: 'CONTRAST', text: 'pero', sub: 'but', col: ES.gold, size: 24 },
    { role: 'FUTURE PLAN', text: 'mañana voy a', sub: 'preparar una tortilla', col: ES.good, size: 18 },
  ], { w: 720, stroke: ES.gold });
  tr(mixForm, 0, -104);
  const hostCard = esCard(mixG,
    '**SPANISH HOST-FAMILY TIP (LA SOBREMESA):**\nAfter lunch and the **sobremesa** (relaxed table chat), offer to help:\n• **¿Pongo la mesa?** (Shall I set the table?)\n• **¿Te ayudo a quitar la mesa?** (Shall I help clear the table?)',
    { w: 720, size: 21, tab: 'SOL’S GUIDEBOOK', tabCol: '#B45309', stroke: ES.teal, boldFill: '#FFE45C' });
  tr(hostCard, 0, 120);

  /* 6. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED WEEKEND PLANS**\n1. Habit → Plan (**El sábado**):\n**Normalmente lavo el coche.** → **El sábado voy a lavar el coche.**\n2. Negative parents:\n**Este fin de semana mis padres no van a limpiar el cuarto de baño.**\n3. “We’re not going to go shopping” (**ir** twice!):\n**No vamos a ir de compras.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('irtable') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('timephrases') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('mix') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(irG, at('irtable') + 0.06, end('irtable') + 0.2, 775, 385);
  d.pop(tpG, at('timephrases') + 0.06, end('timephrases') + 0.2, 780, 388);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 775, 388);
  d.pop(mixG, at('mix') + 0.06, end('mix') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    tTiles.forEach((b, i) => op(b, P(t, mid('timephrases', 0.04 + i * 0.08), 0.20, pop)));
    hDots.forEach((dot, i) => op(dot, P(t, mid('timeline', 0.04 + i * 0.03), 0.18, pop)));
    op(f1, P(t, mid('timeline', 0.44), 0.25, pop));
    op(f2, P(t, mid('timeline', 0.62), 0.25, pop));
  };
});
