/* Scene 2: Where it is: en el campo, en la costa (location).
   Showpieces: SER vs ESTAR Location Trap Stamp (es vs está), custom SVG Spanish
   Location Landscape Map (la montaña, un pueblo, el campo, una ciudad / el centro /
   las afueras, la costa + el mar), casas cueva postcard, DEL contraction lock
   (de + el = del), and worked examples (lejos del centro + Javier). */
scene('location', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: es vs está comparison ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'ES (SER) — WHAT IT’S LIKE', col: ES.sky, body: '**Mi casa es grande.**\n(My house is big.)\n\n**Mi piso es moderno.**\n(My flat is modern.)' },
    { title: 'ESTÁ (ESTAR) — WHERE IT IS', col: ES.gold, body: '**Mi casa está en el campo.**\n(My house is in the countryside.)\n\n**Mi piso está en el centro.**\n(My flat is in the centre.)' },
    { w: 730 });

  /* 2. Showpiece: SER vs ESTAR + Location Trap Stamp ('serestar') */
  const serCard = esCard(d.fg,
    '**SER vs ESTAR — TWO VERBS FOR “TO BE”**\n**Ser** (**es**) → description (what it is like)\n**Estar** (Latin **stare** = to stand) → **location**!\nOne home: **Mi casa está en la costa.**\nPlural: **Las casas de mis abuelos están en el campo.**\n\nHOOK: **How you feel and where you are — use estar!**',
    { w: 700, size: 23, tab: 'LOCATION RULE', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });
  const locStamp = esStamp(d.fg, 'LOCATION = ESTÁ!', '#F5B731');

  /* 3. Showpiece: Custom SVG Spanish Location Landscape Map ('map') */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -196, 'SPANISH LOCATION MAP — ¿DÓNDE ESTÁ?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inner map canvas (650 x 340 centred at 0, 4)
  const canvas = G(mapG); tr(canvas, -325, -166);
  E('rect', { x: 0, y: 0, width: 650, height: 334, rx: 14, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, canvas);
  // Coast & Sea on right
  E('rect', { x: 520, y: 0, width: 32, height: 334, fill: '#FDE68A' }, canvas);
  E('rect', { x: 552, y: 0, width: 98, height: 334, rx: 10, fill: '#BAE6FD' }, canvas);
  T(canvas, 601, 174, 'el mar', { size: 19, weight: 800, anchor: 'middle', fill: '#0369A1' });
  // Coast little house
  E('polygon', { points: '524,145 536,132 548,145', fill: '#EF4444', stroke: '#1E293B', 'stroke-width': 2 }, canvas);
  E('rect', { x: 527, y: 145, width: 18, height: 14, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2 }, canvas);

  // Mountains top-left
  E('polygon', { points: '18,175 88,52 158,175', fill: '#C7D2FE', stroke: '#334155', 'stroke-width': 2.5 }, canvas);
  E('polygon', { points: '96,175 162,78 228,175', fill: '#A5B4FC', stroke: '#334155', 'stroke-width': 2.5 }, canvas);
  // Village below mountains
  [44, 92, 140].forEach(hx => {
    E('polygon', { points: `${hx},218 ${hx + 14},204 ${hx + 28},218`, fill: '#FCA5A5', stroke: '#334155', 'stroke-width': 2 }, canvas);
    E('rect', { x: hx + 4, y: 218, width: 20, height: 16, fill: '#FFFFFF', stroke: '#334155', 'stroke-width': 2 }, canvas);
  });
  // Countryside bottom middle
  E('rect', { x: 204, y: 244, width: 280, height: 76, rx: 10, fill: '#BBF7D0', stroke: '#334155', 'stroke-width': 2.5 }, canvas);
  E('line', { x1: 214, y1: 270, x2: 474, y2: 270, stroke: '#15803D', 'stroke-width': 2, 'stroke-dasharray': '5 6' }, canvas);
  E('line', { x1: 214, y1: 296, x2: 474, y2: 296, stroke: '#15803D', 'stroke-width': 2, 'stroke-dasharray': '5 6' }, canvas);
  // City rings (afueras + centro) middle-top
  E('circle', { cx: 368, cy: 126, r: 92, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2.5 }, canvas);
  E('circle', { cx: 368, cy: 126, r: 42, fill: '#FECACA', stroke: '#334155', 'stroke-width': 2.5 }, canvas);

  // Map Spanish labels (animated lighting up!)
  const mkPin = (x, y, txt, col) => {
    const p = chip(canvas, txt, { size: 17, h: 30, fill: col || '#1E293B', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2 });
    tr(p, x, y);
    return p;
  };
  const mPins = [
    mkPin(368, 126, 'en el centro', '#B91C1C'),
    mkPin(368, 180, 'en las afueras', '#B45309'),
    mkPin(344, 282, 'en el campo', '#15803D'),
    mkPin(534, 304, 'en la costa', '#0284C7'),
    mkPin(116, 36,  'en la montaña', '#4338CA'),
    mkPin(106, 260, 'en un pueblo', '#9A3412'),
    mkPin(368, 28,  'en una ciudad', '#0F766E'),
  ];
  T(mapG, 0, 204, 'Add detail with **de**: **en el centro de Madrid** · **en el este de Singapur**', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 4. Casas Cueva real-world card ('cueva') */
  const cuevaCard = esCard(d.fg,
    '**POSTCARD: CASAS CUEVA (GUADIX, GRANADA)**\nHomes dug right into the soft hillside,\nwith whitewashed fronts and chimneys poking out!\nThey stay **cool in summer** and **warm in winter**.',
    { w: 690, size: 25, tab: 'REAL-WORLD SPAIN', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 5. DEL Contraction Lock Formula ('del') */
  const delG = G(d.fg);
  const delForm = esFormula(delG, 'CONTRACTION: DE + EL = DEL (LOCKED TOGETHER!)', [
    { role: 'DISTANCE', text: 'cerca / lejos', sub: 'near / far', col: ES.sky, size: 20 },
    { role: 'DE + EL', text: 'del', sub: 'DE + EL Locked!', col: ES.gold, size: 28 },
    { role: 'MASC. PLACE', text: 'colegio / centro', sub: 'school / centre', col: ES.teal, size: 19 },
  ], { w: 710, stroke: ES.gold });
  tr(delForm, 0, -90);
  const delNote = esCard(delG,
    '**de la / de los / de las** NEVER lock:\n**cerca de la playa** · **lejos de las tiendas**\nWith nothing after, drop **de**: **Mi colegio está cerca.**',
    { w: 710, size: 23, stroke: ES.coral, boldFill: '#FFE45C' });
  tr(delNote, 0, 120);

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED TRANSLATION — LOCATION + DEL**\n“My flat is far from the centre.”\n1. Location → **está** (**Mi piso está…**)\n2. “far from” → **lejos de**   ·   3. **de + el** → **del**\n→ **Mi piso está lejos del centro.**\nNear school → **Mi casa está cerca del colegio.**',
    { w: 700, size: 23, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — SWITCH THE PERSON**\nJavier (yo): **Vivo en un pueblo en la montaña, cerca de Granada.**\n(No **el** before city names → NO **del**!)\nAbout him (él): **Javier vive en un pueblo en la montaña, cerca de Granada.**\nWe (nosotros): **Vivimos en las afueras de Madrid.**',
    { w: 710, size: 22, tab: 'PERSON SWITCH', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('serestar') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('map') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cueva') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('del') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(serCard, at('serestar') + 0.06, end('serestar') + 0.2, 775, 340);
  d.pop(mapG, at('map') + 0.06, end('map') + 0.2, 775, 385);
  d.pop(cuevaCard, at('cueva') + 0.06, end('cueva') + 0.2, 775, 370);
  d.pop(delG, at('del') + 0.06, end('del') + 0.2, 780, 380);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const stOn = t >= mid('serestar', 0.45) && t <= end('serestar') + 0.2;
    op(locStamp, stOn ? 1 : 0);
    if (stOn) { tr(locStamp, 775, 588, 0.86); locStamp.set(P(t, mid('serestar', 0.45), 0.38, linear)); }
    mPins.forEach((p, i) => op(p, P(t, mid('map', 0.06 + i * 0.10), 0.22, pop)));
  };
});
