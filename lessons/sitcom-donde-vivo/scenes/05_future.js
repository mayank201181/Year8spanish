/* Scene 5: Where I'm going to live (future).
   Showpieces: (1) Immediate Future Verb Table (ir + a + infinitive: voy / vas / va /
   vamos / vais / van), (2) Custom SVG Present → Future Timeline (ahora vivo en Singapur
   → pero en el futuro voy a vivir en el campo en España), future time phrases + fixed
   chunks (cuando sea mayor, me gustaría), future home builder, and both worked examples. */
scene('future', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam'); d.who('cruz');

  /* 1. Discovery: Present vs Future ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'NOW (PRESENT TENSE)', col: ES.sky, body: '**Ahora vivo** en Singapur.\n**Me encanta** porque **hay**\nmucho que hacer.\n\n(1-word present verbs)' },
    { title: 'FUTURE (3 PIECES!)', col: ES.good, body: '**En el futuro voy a vivir**\nen Madrid porque **va a ser**\nemocionante.\n\n(**ir** + **a** + infinitive!)' },
    { w: 730 });

  /* 2. Showpiece #1: Immediate Future Table ir + a + infinitive ('formula') */
  const futG = G(d.fg);
  const irTbl = G(futG); tr(irTbl, 0, -28);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, irTbl);
  T(irTbl, 0, -152, 'IMMEDIATE FUTURE = IR + A + INFINITIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['yo', 'voy a vivir', 'I am going to live', true],
    ['tú', 'vas a comprar', 'you are going to buy', false],
    ['él / ella', 'va a ser', 'he / she / it is going to be', true],
    ['nosotros', 'vamos a vivir', 'we are going to live', false],
    ['vosotros', 'vais a comprar', 'you all are going to buy', false],
    ['ellos / ellas', 'van a vivir', 'they are going to live', true],
  ].forEach(([pro, form, gloss, boot], i) => {
    const ry = -104 + i * 50;
    if (boot) E('rect', { x: -334, y: ry - 22, width: 668, height: 44, rx: 10, fill: 'rgba(245,183,49,0.18)' }, irTbl);
    T(irTbl, -320, ry + 7, pro, { size: 20, weight: 700, fill: '#94A3B8', font: FB });
    T(irTbl, -145, ry + 7, form, { size: 23, weight: 800, fill: boot ? '#FFE45C' : '#FFFFFF' });
    T(irTbl, 320, ry + 7, gloss, { size: 19, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  E('rect', { x: -355, y: 176, width: 710, height: 52, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: ES.bad, 'stroke-width': 3 }, futG);
  T(futG, 0, 209, 'Only **ir** changes!  ✗ NEVER **voy vivir** (missing **a**)  ·  ✗ NEVER **voy a vivo**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  /* 3. Future Time Phrases + Fixed Chunks ('timeframes') */
  const tfG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, tfG);
  T(tfG, 0, -198, 'FUTURE TIME PHRASES & FIXED CHUNKS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tfRows = [
    ['en el futuro', 'in the future', ES.sky, -162, -124],
    ['algún día', 'one day', ES.teal, 162, -124],
    ['dentro de diez años', 'in ten years’ time', ES.lilac, -162, -46],
    ['el año que viene', 'next year', ES.gold, 162, -46],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(tfG); tr(b, cx, cy);
    E('rect', { x: -152, y: -32, width: 304, height: 64, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -3, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, en, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });

  // 2 Fixed Chunk Boxes
  const ch1 = G(tfG); tr(ch1, 0, 54);
  E('rect', { x: -314, y: -38, width: 628, height: 76, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 3 }, ch1);
  T(ch1, -294, -4, 'FIXED CHUNK 1:', { size: 16, weight: 800, fill: ES.gold, font: FB });
  T(ch1, -140, -4, '**cuando sea mayor**', { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(ch1, -294, 24, '= “when I’m older” — learn as one block and NEVER change it!', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });

  const ch2 = G(tfG); tr(ch2, 0, 152);
  E('rect', { x: -314, y: -38, width: 628, height: 76, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 3 }, ch2);
  T(ch2, -294, -4, 'FIXED CHUNK 2:', { size: 16, weight: 800, fill: ES.good, font: FB });
  T(ch2, -140, -4, '**Me gustaría vivir en…**', { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(ch2, -294, 24, '= “I would like to live in…” — followed by a place!', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });

  /* 4. Future Home Builder ('frames') */
  const bldG = G(d.fg);
  const bldForm = esFormula(bldG, 'BUILD YOUR FUTURE HOME PLAN', [
    { role: 'FUTURE VERB', text: 'Voy a vivir', sub: 'or comprar · No voy a', col: ES.sky, size: 19 },
    { role: 'HOME / PLACE', text: 'la costa / campo', sub: 'casa grande · piso', col: ES.gold, size: 18 },
    { role: 'FUTURE REASON', text: 'porque va a ser', sub: 'tranquilo · ideal', col: ES.good, size: 18 },
  ], { w: 730, stroke: ES.gold });
  tr(bldForm, 0, -96);
  const bldCard = esCard(bldG,
    '• **En el futuro voy a vivir en** la costa / el campo / Barcelona.\n• **Voy a comprar** una casa grande / un piso moderno / una casa con jardín.\n• **Va a haber más parques.** (**hay** → **va a haber**, ALWAYS singular!)\n• Negative (**no** before **voy**): **No voy a vivir en una ciudad ruidosa.**',
    { w: 730, size: 20, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(bldCard, 0, 114);

  /* 5. Showpiece #2: Present → Future Timeline ('timeline') */
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -246, width: 710, height: 492, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -204, 'PRESENTE Y FUTURO — MIX TWO TIME FRAMES!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Timeline axis & animated arrow
  T(tlG, -195, -162, 'presente: vivo, me gusta, es', { size: 15, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(tlG, 195, -162, 'ir + a + infinitivo', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  const tlArrow = arrow(tlG, -310, -104, 315, -104, { color: ES.gold, width: 5, head: 16 });
  E('circle', { cx: -195, cy: -104, r: 12, fill: ES.sky, stroke: '#FFFFFF', 'stroke-width': 3 }, tlG);
  E('circle', { cx: 195, cy: -104, r: 12, fill: ES.good, stroke: '#FFFFFF', 'stroke-width': 3 }, tlG);
  T(tlG, -195, -126, 'ahora', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(tlG, 195, -126, 'en el futuro', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const midLink = chip(tlG, 'pero · sin embargo', { size: 15, h: 30, fill: '#B45309', color: '#FFFFFF', stroke: ES.gold, sw: 2 });
  tr(midLink, 0, -104);

  // Left Now Box
  const nowBox = G(tlG); tr(nowBox, -168, 22);
  E('rect', { x: -156, y: -90, width: 312, height: 184, rx: 16, fill: '#0C4A6E', stroke: ES.sky, 'stroke-width': 3 }, nowBox);
  T(nowBox, 0, -56, 'NOW (PRESENT)', { size: 18, weight: 800, anchor: 'middle', fill: ES.sky });
  T(nowBox, 0, -20, 'Ahora **vivo** en un piso\nen Singapur. **Me gusta**\nporque **es** moderno y **hay**\nmucho que hacer.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 28 });

  // Right Future Box
  const futBox = G(tlG); tr(futBox, 168, 22);
  E('rect', { x: -156, y: -90, width: 312, height: 184, rx: 16, fill: '#14532D', stroke: ES.good, 'stroke-width': 3 }, futBox);
  T(futBox, 0, -56, 'FUTURE PLAN', { size: 18, weight: 800, anchor: 'middle', fill: ES.good });
  T(futBox, 0, -20, 'Pero en el futuro **voy a**\n**vivir** en el campo en España\nporque **va a ser**\nmás tranquilo.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 28 });

  // Bottom others' plans bar
  E('rect', { x: -324, y: 142, width: 648, height: 82, rx: 14, fill: 'rgba(168,130,255,0.16)', stroke: ES.lilac, 'stroke-width': 2.5 }, tlG);
  T(tlG, 0, 172, 'Other people’s plans:', { size: 17, weight: 800, anchor: 'middle', fill: ES.lilac, font: FB });
  T(tlG, 0, 204, '**Mi hermana va a vivir** en Valencia.  ·  **Mis padres van a comprar** una casa en la costa.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — BUILD A FUTURE PLAN**\n“I’m going to buy a big house in the countryside.”\n• **voy a** + infinitive **comprar** + **una casa grande** (adj AFTER noun)\n→ **Voy a comprar una casa grande en el campo.**\n\nYour turn (“In the future I am going to live on the coast”):\n→ **En el futuro voy a vivir en la costa.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — PRESENT OPINION → FUTURE PLAN**\n“Now I live in a flat, but in the future I’m going to live in a house because it’s going to be bigger.”\n→ **Ahora vivo en un piso, pero en el futuro voy a vivir en una casa porque va a ser más grande.**\n\nYour turn (parents) → **Mis padres van a vivir en un pueblo.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('timeframes') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('frames') - 0.05, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(futG, at('formula') + 0.06, end('formula') + 0.2, 775, 385);
  d.pop(tfG, at('timeframes') + 0.06, end('timeframes') + 0.2, 780, 385);
  d.pop(bldG, at('frames') + 0.06, end('frames') + 0.2, 775, 380);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 775, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    tfRows.forEach((b, i) => op(b, P(t, mid('timeframes', 0.06 + i * 0.12), 0.22, pop)));
    op(ch1, P(t, mid('timeframes', 0.54), 0.25, pop));
    op(ch2, P(t, mid('timeframes', 0.72), 0.25, pop));

    tlArrow.set(P(t, mid('timeline', 0.08), 0.75, ease));
    op(nowBox, P(t, mid('timeline', 0.16), 0.28, pop));
    op(futBox, P(t, mid('timeline', 0.48), 0.28, pop));
  };
});
