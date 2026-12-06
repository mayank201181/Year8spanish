/* Scene 3: Rooms: ¿Qué hay en tu casa? (rooms).
   Showpiece: Custom SVG Two-Storey Spanish House Floorplan (primera planta arriba &
   planta baja abajo — labelled in exact Spanish from guide.ts!), hay/tiene/está +
   no hay drop-article rule, Tilde's disappearing-accent plurals (salón → salones),
   Numbers 1–20 grid, Spain vs Singapore lift comparison, and worked examples. */
scene('rooms', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: Wei Ling's flat + HAY = eye ('discovery') */
  const discCard = esCard(d.fg,
    '**WEI LING’S FLAT:**\n“En mi piso **hay** tres dormitorios, dos cuartos de baño,\nuna cocina y un salón. **No hay** jardín, pero **hay** un balcón.”\n\nHOOK: **Hay** sounds like **eye** — what can your eye see?\nOne unchanging word for **there is** AND **there are**!',
    { w: 705, size: 23, tab: '¿QUÉ HAY EN TU CASA?', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 2 & 3. Showpiece: Custom SVG Two-Storey Spanish House Floorplan ('floorplan1' + 'floorplan2') */
  const planG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, planG);
  T(planG, 0, -200, 'TWO-STOREY SPANISH HOUSE FLOOR PLAN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inner house canvas (660 x 380 at -330, -172)
  const hc = G(planG); tr(hc, -330, -172);
  E('rect', { x: 0, y: 0, width: 660, height: 376, rx: 14, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, hc);

  // Garden strip at bottom
  const rJardin = G(hc);
  E('rect', { x: 130, y: 322, width: 516, height: 44, rx: 8, fill: '#BBF7D0', stroke: '#15803D', 'stroke-width': 2.5 }, rJardin);
  T(rJardin, 388, 350, 'el jardín  (garden)', { size: 19, weight: 800, anchor: 'middle', fill: '#14532D' });

  // Roof
  E('polygon', { points: '142,96 336,16 530,96', fill: '#FCA5A5', stroke: '#334155', 'stroke-width': 3 }, hc);

  // Floor labels on left
  const lblUp = G(hc);
  T(lblUp, 72, 144, 'primera', { size: 19, weight: 800, anchor: 'middle', fill: '#4338CA' });
  T(lblUp, 72, 166, 'planta', { size: 19, weight: 800, anchor: 'middle', fill: '#4338CA' });
  T(lblUp, 72, 190, '(arriba)', { size: 17, weight: 700, anchor: 'middle', fill: '#6366F1', font: FB });

  const lblDn = G(hc);
  T(lblDn, 72, 254, 'planta baja', { size: 19, weight: 800, anchor: 'middle', fill: '#B45309' });
  T(lblDn, 72, 278, '(abajo)', { size: 17, weight: 700, anchor: 'middle', fill: '#D97706', font: FB });

  // Upstairs rooms (y = 96..208)
  const upBand = G(hc);
  E('rect', { x: 152, y: 96, width: 124, height: 112, fill: '#C7D2FE', stroke: '#334155', 'stroke-width': 3 }, upBand);
  T(upBand, 214, 148, 'el dormitorio', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(upBand, 214, 170, '(la habitación)', { size: 14, weight: 700, anchor: 'middle', fill: '#4338CA', font: FB });

  E('rect', { x: 276, y: 96, width: 124, height: 112, fill: '#DDD6FE', stroke: '#334155', 'stroke-width': 3 }, upBand);
  T(upBand, 338, 146, 'el cuarto', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(upBand, 338, 168, 'de baño', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });

  E('rect', { x: 400, y: 96, width: 120, height: 112, fill: '#C7D2FE', stroke: '#334155', 'stroke-width': 3 }, upBand);
  T(upBand, 460, 150, 'el despacho', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(upBand, 460, 172, '(study)', { size: 14, weight: 700, anchor: 'middle', fill: '#4338CA', font: FB });

  // Balcony protruding right of upstairs
  E('rect', { x: 520, y: 176, width: 96, height: 24, fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }, upBand);
  [544, 568, 592].forEach(bx => E('line', { x1: bx, y1: 176, x2: bx, y2: 200, stroke: '#334155', 'stroke-width': 2 }, upBand));
  E('rect', { x: 520, y: 200, width: 96, height: 8, fill: '#334155' }, upBand);
  T(upBand, 576, 152, 'el balcón', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(upBand, 576, 170, '(la terraza)', { size: 14, weight: 700, anchor: 'middle', fill: '#4338CA', font: FB });

  // Downstairs rooms (y = 208..320)
  const dnBand = G(hc);
  E('rect', { x: 152, y: 208, width: 120, height: 112, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 3 }, dnBand);
  T(dnBand, 212, 260, 'la cocina', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(dnBand, 212, 282, '(kitchen)', { size: 14, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  E('rect', { x: 272, y: 208, width: 148, height: 112, fill: '#FEF3C7', stroke: '#334155', 'stroke-width': 3 }, dnBand);
  T(dnBand, 346, 256, 'el salón', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(dnBand, 346, 280, '+ el comedor', { size: 14, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  E('rect', { x: 420, y: 208, width: 100, height: 112, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 3 }, dnBand);
  T(dnBand, 470, 260, 'el aseo', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(dnBand, 470, 282, '(toilet)', { size: 14, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  // Garage beside ground floor
  E('rect', { x: 520, y: 234, width: 126, height: 86, fill: '#BAE6FD', stroke: '#334155', 'stroke-width': 3 }, dnBand);
  T(dnBand, 583, 276, 'el garaje', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(dnBand, 583, 298, '(garage)', { size: 14, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Animated floor highlight borders
  const hlDn = E('rect', { x: 148, y: 204, width: 502, height: 164, rx: 10, fill: 'none', stroke: '#F59E0B', 'stroke-width': 6 }, hc);
  const hlUp = E('rect', { x: 148, y: 92, width: 476, height: 120, rx: 10, fill: 'none', stroke: '#6366F1', 'stroke-width': 6 }, hc);

  /* 4. hay vs tiene vs está + no hay trap ('haytiene') */
  const htCmp = esCompare(d.fg,
    { title: '✓ THREE CLEAN TOOLS', col: ES.teal, body: '**hay** (there is / are):\nEn mi casa **hay** tres dormitorios.\n\n**tiene** (it has):\nMi piso **tiene** un balcón.\n\n**está** (room location):\nLa cocina **está** abajo.' },
    { title: '✗ NEGATIVE TRAP', col: ES.bad, body: 'Drop **un / una** after **no**!\n\n✗ **No hay un jardín.**\n✓ **No hay jardín.**\n\n✗ **No tiene un garaje.**\n✓ **No tiene garaje.**' },
    { w: 730 });

  /* 5. Plurals & Disappearing Accent ('plurals') */
  const plurG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, plurG);
  T(plurG, 0, -184, 'PLURALS & DISAPPEARING ACCENTS!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['Vowel + -s:', 'dormitorio → **dormitorios** · cocina → **cocinas**', ES.sky],
    ['Consonant + -es:', 'comedor → **comedores**', ES.teal],
    ['Accent VANISHES!:', '**salón → salones** · **balcón → balcones**', ES.gold],
    ['Accent VANISHES!:', '**jardín → jardines** (stress is now normal!)', ES.gold],
    ['Compound noun:', 'cuarto de baño → **dos cuartos de baño**', ES.lilac],
  ].map(([k, v, col], i) => {
    const r = G(plurG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -322, y: -28, width: 644, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, k, { size: 19, weight: 800, fill: col, font: FB });
    T(r, -112, 7, v, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 6. Numbers 1–20 Grid ('numbers') */
  const numG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, numG);
  T(numG, 0, -190, 'COUNTING ROOMS & FLOORS (1–20)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    ['1 uno', '2 dos', '3 tres', '4 cuatro', '5 cinco'],
    ['6 seis', '7 siete', '8 ocho', '9 nueve', '10 diez'],
    ['11 once', '12 doce', '13 trece', '14 catorce', '15 quince'],
    ['16 dieciséis', '17 diecisiete', '18 dieciocho', '19 diecinueve', '20 veinte'],
  ];
  cols.forEach((col, ci) => {
    const cx = -255 + ci * 170;
    E('rect', { x: cx - 78, y: -158, width: 156, height: 274, rx: 12, fill: '#1E224A', stroke: ci === 3 ? ES.gold : '#3D417A', 'stroke-width': 2.5 }, numG);
    col.forEach((txt, ri) => {
      const hi = txt.includes('dieciséis') || txt.includes('doce');
      T(numG, cx, -118 + ri * 52, txt, { size: 19, weight: hi ? 800 : 700, anchor: 'middle', fill: hi ? '#FFE45C' : '#FFFFFF', font: FB });
    });
  });
  E('rect', { x: -332, y: 136, width: 664, height: 76, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, numG);
  T(numG, 0, 166, '**uno** → **un / una** before nouns (**hay un aseo**, **hay una cocina**)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(numG, 0, 196, '11th floor up → ordinary numbers: **en la planta doce**!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* 7. Spain vs Singapore Lift Comparison ('lifts') */
  const liftCmp = esCompare(d.fg,
    { title: 'SPAIN LIFT (0 / B)', col: ES.gold, body: 'Ground floor:\n**la planta baja** (0 / B)\n\nOne flight up:\n**la primera planta** (1)\n\nFour flights up:\n**la cuarta planta** (4)' },
    { title: 'SINGAPORE HDB LIFT', col: ES.sky, body: 'Ground / void deck:\n**Level 1**\n\nOne flight up:\n**Level 2**\n\nSo **Level 5** in SG =\n**la cuarta planta**!' },
    { w: 730 });

  /* 8. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED ROOMS & FLOOR PLAN**\n“Two bathrooms, no garage”:\n**En mi casa hay dos cuartos de baño, pero no hay garaje.**\n\nReading the floor plan:\n**La cocina está en la planta baja.**\n**Arriba hay un dormitorio, un cuarto de baño y un despacho.**',
    { w: 705, size: 23, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('floorplan1') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('floorplan2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('haytiene') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('plurals') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('numbers') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('lifts') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(htCmp, at('haytiene') + 0.06, end('haytiene') + 0.2, 775, 375);
  d.pop(plurG, at('plurals') + 0.06, end('plurals') + 0.2, 780, 385);
  d.pop(numG, at('numbers') + 0.06, end('numbers') + 0.2, 775, 385);
  d.pop(liftCmp, at('lifts') + 0.06, end('lifts') + 0.2, 775, 375);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const fpVis = win(t, at('floorplan1') - 0.05, end('floorplan2') + 0.2, 0.22);
    op(planG, fpVis);
    if (fpVis > 0) {
      tr(planG, 775, 390);
      const isUp = t >= at('floorplan2') - 0.05;
      op(hlDn, isUp ? 0 : 1);
      op(hlUp, isUp ? 1 : 0);
      op(dnBand, isUp ? 0.55 : 1);
      op(rJardin, isUp ? 0.55 : 1);
      op(upBand, isUp ? 1 : 0.55);
    }
    pRows.forEach((r, i) => op(r, P(t, mid('plurals', 0.06 + i * 0.14), 0.22, pop)));
  };
});
