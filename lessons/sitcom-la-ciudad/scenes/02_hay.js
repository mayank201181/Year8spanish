/* Scene 2: Hay un, una, unos, unas… (hay).
   Showpieces: Unchanging impersonal hay discovery, Agreement Matrix + NO muy tiendas,
   no hay cine ✓ vs no hay un cine ✗ Trap Stamp ("DROP THE ARTICLE!"), Asking with hay uno,
   Disappearing-Accent Plurals (estación → estaciones, autobús → autobuses), hay vs está,
   and Worked Check. */
scene('hay', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('cruz');

  /* 1. Discovery ('discovery') */
  const discCard = esCard(d.fg,
    '**SPOT THE PATTERN — DOES HAY EVER CHANGE?**\n• En mi ciudad **hay** un parque. (1 park)\n• En mi ciudad **hay** dos parques. (2 parks)\n• En mi ciudad **hay** una piscina y unas tiendas.\n• En mi ciudad **no hay** cine. (article gone!)\n→ **HAY NEVER CHANGES!** (Never **han** or **hayan**!)',
    { w: 700, size: 24, tab: 'DISCOVERY', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 2. Agreement Matrix ('agree') */
  const agrG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, agrG);
  T(agrG, 0, -188, 'AGREE THE WORD AFTER HAY (THERE IS / ARE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aRows = [
    ['a / one', 'hay un museo', 'hay una piscina'],
    ['some', 'hay unos museos', 'hay unas tiendas'],
    ['lots of', 'hay muchos museos', 'hay muchas tiendas'],
    ['several', 'hay varios parques', 'hay varias iglesias'],
    ['numbers', 'hay dos cines', 'hay tres playas'],
  ];
  T(agrG, -305, -144, 'MEANING', { size: 17, weight: 800, fill: '#94A3B8', font: FB });
  T(agrG, -140, -144, 'MASCULINE', { size: 17, weight: 800, fill: ES.sky, font: FB });
  T(agrG, 95, -144, 'FEMININE', { size: 17, weight: 800, fill: ES.coral, font: FB });
  const aEls = aRows.map(([m, ms, fm], i) => {
    const r = G(agrG); tr(r, 0, -104 + i * 54);
    E('rect', { x: -325, y: -22, width: 650, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)' }, r);
    T(r, -305, 7, m, { size: 19, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -140, 7, ms, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, 95, 7, fm, { size: 20, weight: 800, fill: '#FFE45C' });
    return r;
  });
  E('rect', { x: -325, y: 158, width: 650, height: 52, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: ES.bad, 'stroke-width': 2.5 }, agrG);
  T(agrG, 0, 191, 'Uncountable: **mucho tráfico** · NEVER **muy tiendas** ✗ → **muchas tiendas** ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 3. Showpiece: no hay cine ✓ vs no hay un cine ✗ Trap Stamp ('nohay') */
  const noCmp = esCompare(d.fg,
    { title: '✗ NO HAY UN CINE', col: ES.bad, body: 'English says “a cinema”,\nso students keep **un / una**.\n\n**WRONG in Spanish!**' },
    { title: '✓ NO HAY CINE', col: ES.good, body: 'Drop the article after **no hay**:\n**No hay cine.**\n**No hay playa, pero hay una piscina.**\nStretch: **No hay ningún museo / ninguna piscina.**' },
    { w: 735 });
  const dropStamp = esStamp(d.fg, 'DROP THE ARTICLE!', '#EF4444');

  /* 4. Asking & Answering ('asking') */
  const askCard = esCard(d.fg,
    '**ASKING & ANSWERING WITH HAY**\n• **¿Hay un banco por aquí?** (Is there a bank round here?)\n• **¿Hay una farmacia cerca?** (Is there a pharmacy nearby?)\n\n• **Sí, hay uno en la plaza.** (un → **uno** without noun!)\n• **Sí, hay una al lado del cine.** · **No, no hay.**\nNEVER say **Sí, hay un** ✗!',
    { w: 700, size: 23, tab: 'ASKING · UNO', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5. Plurals & Disappearing Accents ('plurals') */
  const plG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, plG);
  T(plG, 0, -188, 'PLURALS OF PLACES — WATCH THE ACCENTS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const plRows = [
    ['vowel + -s', 'el parque → los parques · la tienda → las tiendas', ES.sky],
    ['consonant + -es', 'el hospital → los hospitales · el tren → los trenes', ES.teal],
    ['-z → -ces', 'la luz → las luces', ES.lilac],
    ['ACCENT DROPS!', 'estación → estaciones · autobús → autobuses', ES.gold],
    ['2-word places', 'centros comerciales (both) · estaciones de tren (1st)', ES.good],
  ].map(([rule, ex, col], i) => {
    const r = G(plG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -325, y: -28, width: 650, height: 60, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    const b = chip(r, rule, { size: 17, h: 36, w: 158, fill: col, color: '#0F172A' }); tr(b, -234, 2);
    T(r, -142, 7, ex, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  /* 6. Hay vs Está ('hayesta') */
  const heCmp = esCompare(d.fg,
    { title: 'HAY — SOMETHING NEW', col: ES.gold, body: '**Hay un banco en la plaza.**\n(There’s a bank in the square.)\n\nUse with **un / una / unos / dos**.\nNEVER **hay el banco** ✗!' },
    { title: 'ESTÁ — KNOWN THING', col: ES.teal, body: '**El banco está en la plaza.**\n(The bank is in the square.)\n\nUse with **el / la / mi** to say\nwhere one known place is!' },
    { w: 730 });

  /* 7. Worked Check ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — HAY & PLURALS**\n• “In my town there are lots of shops, but there isn’t a cinema.”\n  → **En mi ciudad hay muchas tiendas, pero no hay cine.**\n• “There are some parks.” → **Hay unos parques.**\n• Plurals: **las estaciones de tren** · **los centros comerciales**\n• “There are two hospitals.” → **Hay dos hospitales.**',
    { w: 705, size: 23, tab: 'WORKED CHECK', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('agree') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('nohay') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('asking') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('plurals') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('hayesta') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(agrG, at('agree') + 0.06, end('agree') + 0.2, 778, 385);
  d.pop(noCmp, at('nohay') + 0.06, end('nohay') + 0.2, 780, 340);
  d.pop(askCard, at('asking') + 0.06, end('asking') + 0.2, 775, 375);
  d.pop(plG, at('plurals') + 0.06, end('plurals') + 0.2, 778, 385);
  d.pop(heCmp, at('hayesta') + 0.06, end('hayesta') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    aEls.forEach((r, i) => op(r, P(t, mid('agree', 0.06 + i * 0.12), 0.22, pop)));
    const stOn = t >= mid('nohay', 0.22) && t <= end('nohay') + 0.2;
    op(dropStamp, stOn ? 1 : 0);
    if (stOn) { tr(dropStamp, 780, 588, 0.80); dropStamp.set(P(t, mid('nohay', 0.22), 0.36, linear)); }
    plRows.forEach((r, i) => op(r, P(t, mid('plurals', 0.05 + i * 0.14), 0.22, pop)));
  };
});
