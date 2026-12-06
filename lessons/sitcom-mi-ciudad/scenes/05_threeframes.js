/* Scene 5: Past, present & future in one paragraph (threeframes).
   Showpieces: Carmen's Signpost Spotlight, 3-Column Timeline (ayer -> hoy -> mañana),
   Core 3-Tense Verb Table (esVerbTable), Preterite Accents & Time-Travelling Opinions,
   Custom SVG 3-Time-Frame Traffic-Light Paragraph (Green Present Singapore,
   Red Past Sevilla, Blue Future Madrid animating across model1 & model2 + ¡3 TIEMPOS!),
   Worked Time-Travel card, and Toledo & Singapore Cultural Postcard. */
scene('threeframes', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('cruz'); d.who('sam');

  /* 1. Discovery: Carmen's 3-tense message ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -184, 'CARMEN’S MESSAGE — READ THE SIGNPOST FIRST!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cRows = [
    ['PRESENTE', '**Normalmente** **voy** al centro los sábados.', 'I go', ES.good],
    ['PASADO', '**El sábado pasado** **fui** al museo con mi hermano.', 'I went', ES.coral],
    ['FUTURO', '**El sábado que viene** **voy a ir** a la playa.', 'I’m going to go', ES.sky],
  ].map(([lbl, sp, en, col], i) => {
    const r = G(discG); tr(r, 0, -96 + i * 112);
    E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -14, `${lbl}  ·  ${en}`, { size: 17, weight: 800, fill: col, font: FB });
    T(r, -304, 22, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  /* 2. Three-Column Timeline ('tenses') */
  const timeG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -198, 'THREE TIME FRAMES — SIGNPOST + MATCHING VERB', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [
    { x: -220, hd: 'PASADO',   sub: 'Preterite (completed)', s1: 'ayer', s2: 'el fin de semana pasado', s3: 'el verano pasado', ex: 'fui · visité\ncomí · vi · hice', op: 'fue genial', col: '#EF4444' },
    { x: 0,    hd: 'PRESENTE', sub: 'Present (routines)',    s1: 'normalmente', s2: 'los sábados', s3: 'a menudo', ex: 'voy · visito\ncomo · veo · hay', op: 'es genial', col: '#22C55E' },
    { x: 220,  hd: 'FUTURO',   sub: 'ir a + infinitive',     s1: 'mañana', s2: 'el sábado que viene', s3: 'el año que viene', ex: 'voy / vas / va\nvamos / vais / van + a', op: 'va a ser genial', col: '#38BDF8' },
  ];
  const tBoxes = cols.map(c => {
    const g = G(timeG); tr(g, c.x, -16);
    E('rect', { x: -102, y: -148, width: 204, height: 296, rx: 16, fill: '#1E224A', stroke: c.col, 'stroke-width': 3 }, g);
    T(g, 0, -114, c.hd, { size: 21, weight: 800, anchor: 'middle', fill: c.col });
    T(g, 0, -88, c.sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -86, y1: -72, x2: 86, y2: -72, stroke: c.col, 'stroke-width': 2, opacity: 0.6 }, g);
    T(g, 0, -44, c.s1, { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    T(g, 0, -20, c.s2, { size: 14, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    T(g, 0, 4,   c.s3, { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    E('line', { x1: -86, y1: 22, x2: 86, y2: 22, stroke: '#64748B', 'stroke-width': 1.5 }, g);
    T(g, 0, 52, c.ex, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 24 });
    E('rect', { x: -86, y: 102, width: 172, height: 34, rx: 8, fill: 'rgba(255,255,255,0.08)' }, g);
    T(g, 0, 125, c.op, { size: 16, weight: 800, anchor: 'middle', fill: c.col });
    return g;
  });

  // Bottom timeline arrow (ayer -> hoy -> mañana)
  E('line', { x1: -300, y1: 176, x2: 286, y2: 176, stroke: ES.gold, 'stroke-width': 4 }, timeG);
  E('polygon', { points: '286,166 308,176 286,186', fill: ES.gold }, timeG);
  T(timeG, -220, 210, 'ayer', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(timeG, 0,    210, 'hoy', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(timeG, 220,  210, 'mañana', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  /* 3. Core 3-Tense Verb Table ('verbs') */
  const verbTbl = esVerbTable(d.fg, 'CORE 3-TENSE GRID (PAST · PRESENT → FUTURE)', [
    { pronoun: 'ir: fui · voy (fuimos)',     form: 'voy a ir',      gloss: 'go (vamos a ir)', boot: true },
    { pronoun: 'visitar: visité · visito',   form: 'voy a visitar', gloss: 'to visit' },
    { pronoun: 'comer: comí · como',         form: 'voy a comer',   gloss: 'to eat' },
    { pronoun: 'ver: vi · veo',              form: 'voy a ver',     gloss: 'to see' },
    { pronoun: 'comprar: compré · compro',   form: 'voy a comprar', gloss: 'to buy' },
    { pronoun: 'hacer: hice · hago',         form: 'voy a hacer',   gloss: 'to do / make' },
    { pronoun: 'hay: hubo · hay',            form: 'va a haber',    gloss: 'one-off event!', boot: true },
  ], { w: 720, stroke: ES.lilac });

  /* 4. Accents & Opinions Across Time ('accents') */
  const accG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, accG);
  T(accG, 0, -184, 'PRETERITE ACCENTS & TIME-TRAVELLING OPINIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -146, width: 312, height: 184, rx: 16, fill: '#1E224A', stroke: ES.coral, 'stroke-width': 3 }, accG);
  T(accG, -168, -110, 'REGULAR YO = ACCENT!', { size: 19, weight: 800, anchor: 'middle', fill: ES.coral });
  T(accG, -168, -62, '-ar → **-é**: **visité, compré**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(accG, -168, -20, '-er/-ir → **-í**: **comí, salí**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(accG, -168, 20, '(Never drop the accent!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 12, y: -146, width: 312, height: 184, rx: 16, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, accG);
  T(accG, 168, -110, 'IRREGULAR = NO ACCENT!', { size: 19, weight: 800, anchor: 'middle', fill: ES.sky });
  T(accG, 168, -56, '**fui**  ·  **vi**  ·  **hice**', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(accG, 168, -12, 'Short irregulars take ZERO accent!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(accG, 168, 20, '(**Hubo un concierto en la plaza.**)', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom Opinions Timeline Bar
  E('rect', { x: -324, y: 66, width: 648, height: 132, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 3 }, accG);
  T(accG, 0, 102, 'OPINIONS TRAVEL THROUGH TIME TOO!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(accG, 0, 150, '**¡Fue genial!**  →  **Es genial**  →  **¡Va a ser genial!**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(accG, 0, 182, '(It was great)          (It is great)          (It is going to be great)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* 5 & 6. Showpiece: Custom SVG 3-Time-Frame Traffic-Light Paragraph ('model1' + 'model2' + 'model3') */
  const tlG = G(d.fg);
  E('rect', { x: -365, y: -245, width: 730, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, tlG);
  T(tlG, -340, -206, '3-TIME-FRAME TRAFFIC-LIGHT PARAGRAPH', { size: 22, weight: 800, anchor: 'start', fill: '#FFE45C' });

  // Vertical Traffic-Light housing on the left of the panel (x = -318)
  E('rect', { x: -348, y: -168, width: 64, height: 374, rx: 28, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 3.5 }, tlG);
  const gGlow = E('circle', { cx: -316, cy: -102, r: 34, fill: glow('#22C55E') }, tlG);
  const gLens = E('circle', { cx: -316, cy: -102, r: 22, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tlG);
  const rGlow = E('circle', { cx: -316, cy: 22,   r: 34, fill: glow('#EF4444') }, tlG);
  const rLens = E('circle', { cx: -316, cy: 22,   r: 22, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tlG);
  const bGlow = E('circle', { cx: -316, cy: 146,  r: 34, fill: glow('#38BDF8') }, tlG);
  const bLens = E('circle', { cx: -316, cy: 146,  r: 22, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tlG);

  // Present Block (Green) — exact guide.ts Singapore paragraph
  const blkPres = G(tlG);
  E('rect', { x: -268, y: -178, width: 616, height: 132, rx: 14, fill: '#052E16', stroke: '#22C55E', 'stroke-width': 3 }, blkPres);
  T(blkPres, -252, -153, 'PRESENTE · SINGAPUR (Normalmente · voy · hay · Lo malo es que)', { size: 13.5, weight: 800, fill: '#86EFAC', font: FB });
  T(blkPres, -252, -128, 'Vivo en Singapur, una ciudad moderna y muy verde que está situada', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(blkPres, -252, -106, 'en el sudeste asiático. **Normalmente**, los fines de semana **voy** al centro', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(blkPres, -252, -84,  'en metro con mis amigos **porque** hay muchas tiendas y es bastante', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#86EFAC', font: FB });
  T(blkPres, -252, -62,  'animado. **Lo malo es que** siempre hace **demasiado** calor.', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Past Block (Red) — exact guide.ts Sevilla paragraph
  const blkPast = G(tlG);
  E('rect', { x: -268, y: -34, width: 616, height: 132, rx: 14, fill: '#450A0A', stroke: '#EF4444', 'stroke-width': 3 }, blkPast);
  T(blkPast, -252, -9,  'PASADO · SEVILLA (El verano pasado · fui · visité · comí · ¡Fue genial!)', { size: 13.5, weight: 800, fill: '#FCA5A5', font: FB });
  T(blkPast, -252, 18,  '**El verano pasado fui** a Sevilla con mi familia. **Visité** la catedral', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(blkPast, -252, 42,  'y **comí** churros con chocolate en una plaza preciosa. **¡Fue genial!**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(blkPast, -252, 66,  '**Sin embargo**, **hizo** muchísimo calor, **así que** no **salimos** por la tarde.', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Future Block (Blue) — exact guide.ts Madrid paragraph
  const blkFut = G(tlG);
  E('rect', { x: -268, y: 110, width: 616, height: 114, rx: 14, fill: '#0C2D48', stroke: '#38BDF8', 'stroke-width': 3 }, blkFut);
  T(blkFut, -252, 136, 'FUTURO · MADRID (El año que viene · voy a ir · ya que · ¡Va a ser!)', { size: 13.5, weight: 800, fill: '#7DD3FC', font: FB });
  T(blkFut, -252, 165, '**El año que viene voy a ir** a Madrid con mi clase de español,', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(blkFut, -252, 190, '**ya que** quiero ver el Museo del Prado. **¡Va a ser increíble!**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  const t3Stamp = esStamp(d.fg, '¡3 TIEMPOS!', '#56D69B');

  /* 7. Worked Time-Travel ('worked') */
  const wkCard = esCard(d.fg,
    '**WORKED TIME-TRAVEL**\nOne sentence across 3 time frames (**a + el = al**):\n→ **Ayer fui al mercado.** (past)\n→ **Normalmente voy al mercado.** (present)\n→ **Mañana voy a ir al mercado.** (future)\n\nThree signposts, three tenses:\n→ **El fin de semana pasado visité Málaga.**\n→ **Normalmente voy a la playa.**\n→ **El sábado que viene voy a visitar el castillo.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 8. Cultural Postcard ('culture') */
  const culCard = esCard(d.fg,
    '**CULTURAL POSTCARD: TOLEDO & SINGAPORE**\nSpain has **15 Ciudades Patrimonio de la Humanidad**\n(UNESCO World Heritage Cities), including **Toledo** —\n**la ciudad de las tres culturas**, where King Alfonso X\n**el Sabio** promoted written Castilian in the 13th century!\n\nMeanwhile Singapore shines as **una ciudad muy verde y limpia**!',
    { w: 710, size: 22, tab: 'MUNDO HISPANO', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('tenses') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('accents') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('model1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('model2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('model3') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(timeG, at('tenses') + 0.06, end('tenses') + 0.2, 775, 385);
  d.pop(verbTbl, at('verbs') + 0.06, end('verbs') + 0.2, 775, 385);
  d.pop(accG, at('accents') + 0.06, end('accents') + 0.2, 780, 385);
  d.pop(tlG, at('model1') + 0.06, end('model3') + 0.2, 778, 388);
  d.pop(wkCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(culCard, at('culture') + 0.06, end('culture') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    cRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.26), 0.25, pop)));
    tBoxes.forEach((b, i) => op(b, P(t, mid('tenses', 0.06 + i * 0.25), 0.25, pop)));

    // Traffic-light phase control: model1 (Green) -> model2 (Red) -> model3 (Blue, then all lit!)
    const inM2 = t >= at('model2') - 0.05;
    const inM3 = t >= at('model3') - 0.05;
    const allLit = t >= mid('model3', 0.65);

    const gOn = !inM2 || allLit;
    const rOn = (inM2 && !inM3) || allLit;
    const bOn = inM3 || allLit;

    op(gGlow, gOn ? 0.95 : 0.08); op(gLens, gOn ? 1 : 0.28); op(blkPres, gOn ? 1 : 0.35);
    op(rGlow, rOn ? 0.95 : 0.08); op(rLens, rOn ? 1 : 0.28); op(blkPast, rOn ? 1 : 0.35);
    op(bGlow, bOn ? 0.95 : 0.08); op(bLens, bOn ? 1 : 0.28); op(blkFut,  bOn ? 1 : 0.35);

    const stOn = t >= mid('model3', 0.62) && t <= end('model3') + 0.2;
    op(t3Stamp, stOn ? 1 : 0);
    if (stOn) { tr(t3Stamp, 1045, 134, 0.50); t3Stamp.set(P(t, mid('model3', 0.62), 0.38, linear)); }
  };
});
