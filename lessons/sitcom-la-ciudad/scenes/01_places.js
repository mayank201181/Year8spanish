/* Scene 1: Places in town (places).
   Showpieces: Cognates vs Harder Words discovery, False-Friend Siren (la biblioteca ✓ vs
   la librería ✗), 12-tile Town Places Grid colour-coded el/la, Gender Detective badge board,
   Two-Word Places rule, Double Meanings + Singapore MRT hook, and Worked Check. */
scene('places', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('tilde'); d.who('sol'); d.who('verbo');

  /* 1. Discovery: 6 Cognates vs 4 Harder words ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: '6 EASY COGNATES', col: ES.teal, body: '**el museo** (museum)\n**el hospital** (hospital)\n**el teatro** (theatre)\n**el estadio** (stadium)\n**el restaurante** · **la catedral**' },
    { title: '4 HARDER — 1 TRAP!', col: ES.gold, body: '**el ayuntamiento** (town hall)\n**la biblioteca** (library)\n**el polideportivo** (sports centre)\n**la librería** = ??? (TRAP!)' },
    { w: 730 });

  /* 2. Showpiece: False Friend Siren ('falsefriend') */
  const ffCmp = esCompare(d.fg,
    { title: '✗ LA LIBRERÍA = BOOKSHOP', col: ES.bad, body: 'Looks like “library” — **FALSE FRIEND!**\nYou buy a **libro** there.\n\n**Buy a libro at the librería!**' },
    { title: '✓ LA BIBLIOTECA = LIBRARY', col: ES.good, body: '**biblio-** = book (Bible, bibliography).\nBorrow books & study here.\n\n**Borrow at the Bibl-ioteca!**' },
    { w: 730 });
  const ffStamp = esStamp(d.fg, 'FALSE FRIEND!', '#EF4444');

  /* 3. Showpiece: 12-Tile Spanish Town Places Grid ('townlist') */
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -200, 'CORE PLACES IN TOWN (LEARN WITH EL / LA)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const placesList = [
    ['el ayuntamiento', 'town hall', true],
    ['el polideportivo', 'sports centre', true],
    ['la piscina', 'swimming pool', false],
    ['el mercado', 'market', true],
    ['la iglesia', 'church', false],
    ['el parque', 'park', true],
    ['el cine', 'cinema', true],
    ['el castillo', 'castle', true],
    ['la playa', 'beach', false],
    ['la plaza mayor', 'main square', false],
    ['el banco · las tiendas', 'bank · shops', true],
    ['la estación de tren / autobuses', 'train / bus station', false],
  ];
  const pTiles = placesList.map(([es, en, masc], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const tx = col === 0 ? -166 : 166, ty = -142 + row * 66;
    const g = G(gridG); tr(g, tx, ty);
    const bd = masc ? ES.sky : ES.coral;
    E('rect', { x: -158, y: -26, width: 316, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: bd, 'stroke-width': 2.5 }, g);
    T(g, -144, -2, es, { size: es.length > 24 ? 15 : 19, weight: 800, fill: '#FFFFFF' });
    T(g, -144, 19, en, { size: 15, weight: 700, fill: bd, font: FB });
    return g;
  });

  /* 4. Gender Detective Badge Board ('gender') */
  const genG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, genG);
  T(genG, 0, -180, 'GENDER DETECTIVE — EL OR LA?', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gRows = [
    ['-o  →  el', 'el museo · el mercado · el castillo · el banco', ES.sky],
    ['-a  →  la', 'la piscina · la playa · la plaza · la biblioteca', ES.coral],
    ['-ción → la', 'la estación — EVERY -ción word is feminine!', ES.gold],
    ['-e / cons.', 'el cine · el parque · el hospital  vs  la catedral', ES.teal],
    ['REBEL!', 'el mapa is MASCULINE even though it ends in -a!', ES.bad],
  ].map(([badge, ex, col], i) => {
    const r = G(genG); tr(r, 0, -112 + i * 74);
    E('rect', { x: -325, y: -28, width: 650, height: 58, rx: 13, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    const b = chip(r, badge, { size: 19, h: 36, w: 132, fill: col, color: '#0F172A' }); tr(b, -248, 1);
    T(r, -170, 7, ex, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  /* 5. Two-Word Places ('twoword') */
  const twoCmp = esCompare(d.fg,
    { title: 'FIRST NOUN SETS GENDER', col: ES.sky, body: '**la estación** de autobuses\n(feminine — it’s a station!)\n\nEven though **autobuses**\nis masculine!' },
    { title: 'ADJECTIVE AFTER NOUN', col: ES.gold, body: '**el centro comercial**\n**la plaza mayor**\n\nNEVER **comercial centro** ✗\nNoun first, describer second!' },
    { w: 730 });

  /* 6. Tricky double meanings + Singapore ('tricky') */
  const trickyCard = esCard(d.fg,
    '**WORDS THAT TRICK YOU + SINGAPORE MATCH**\n• **el banco** = bank AND bench\n  (**Hay un banco en el parque** → probably a bench!)\n• **el campo** = countryside AND sports pitch (**el campo de fútbol**)\n• Singapore MRT → **la estación de metro**\n• Almost every MRT stop → **el centro comercial**!',
    { w: 700, size: 23, tab: 'TRICKY WORDS · SG', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 7. Worked check ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — GENDER & TWO-WORD PLACES**\n• **la estación** (-ción) · **el castillo** (-o) · **la playa** (-a)\n• **el hospital** · **la biblioteca** · **el cine** · **el polideportivo**\n• “the main square and the shopping centre”:\n  **la plaza mayor y el centro comercial**\n• “the bus station” → **la estación de autobuses**',
    { w: 705, size: 23, tab: 'WORKED CHECK', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('falsefriend') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('townlist') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gender') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('twoword') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('tricky') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(ffCmp, at('falsefriend') + 0.06, end('falsefriend') + 0.2, 780, 345);
  d.pop(gridG, at('townlist') + 0.06, end('townlist') + 0.2, 778, 385);
  d.pop(genG, at('gender') + 0.06, end('gender') + 0.2, 778, 385);
  d.pop(twoCmp, at('twoword') + 0.06, end('twoword') + 0.2, 775, 375);
  d.pop(trickyCard, at('tricky') + 0.06, end('tricky') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const ffOn = t >= mid('falsefriend', 0.22) && t <= end('falsefriend') + 0.2;
    op(ffStamp, ffOn ? 1 : 0);
    if (ffOn) { tr(ffStamp, 780, 585, 0.85); ffStamp.set(P(t, mid('falsefriend', 0.22), 0.36, linear)); }
    pTiles.forEach((p, i) => op(p, P(t, mid('townlist', 0.04 + i * 0.06), 0.22, pop)));
    gRows.forEach((r, i) => op(r, P(t, mid('gender', 0.06 + i * 0.14), 0.24, pop)));
  };
});
