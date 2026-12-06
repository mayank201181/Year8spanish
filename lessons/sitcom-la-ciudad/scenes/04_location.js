/* Scene 4: Where is it? Location & distance (location).
   Showpieces: AL / DEL Contraction Squashing Formula + "ONLY EL GETS SQUASHED!" stamp,
   estar Verb Table, 9-tile Location Prepositions grid, Custom SVG Two-Row Street Location
   Diagram (faithful to guide.ts), Distance Formula (a + time + a pie / en), ir Verb Table,
   and Worked Check. */
scene('location', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('tilde'); d.who('verbo'); d.who('sol'); d.who('cruz');

  /* 1. Showpiece: AL / DEL Contraction Machine ('discovery') */
  const conG = G(d.fg);
  const conForm = esFormula(conG, 'ONLY TWO CONTRACTIONS IN SPANISH (COMPULSORY!)', [
    { role: 'A + EL', text: 'al', sub: 'Voy al parque', col: ES.sky, size: 30 },
    { role: 'DE + EL', text: 'del', sub: 'al lado del museo', col: ES.gold, size: 30 },
    { role: 'NO CHANGE', text: 'a la / de la', sub: 'la · los · las stay!', col: ES.teal, size: 21 },
  ], { w: 720, stroke: ES.gold });
  tr(conForm, 0, -96);
  const conNote = esCard(conG,
    'NEVER **a el parque** ✗ or **de el museo** ✗!\n**la, los, las** never squash: **a la playa · de las tiendas**.',
    { w: 720, size: 22, stroke: ES.coral, boldFill: '#FFE45C' });
  tr(conNote, 0, 74);
  const sqStamp = esStamp(d.fg, 'ONLY EL GETS SQUASHED!', '#F5B731');

  /* 2. Estar Verb Table ('estar') */
  const estG = G(d.fg);
  const estTbl = esVerbTable(estG, 'ESTAR (LATIN STARE = TO STAND) — LOCATION!', [
    { pronoun: 'yo', form: 'estoy', gloss: 'I am' },
    { pronoun: 'tú', form: 'estás', gloss: 'you are' },
    { pronoun: 'él / ella / usted', form: 'está', gloss: 'El museo está en el centro.', boot: true },
    { pronoun: 'nosotros/as', form: 'estamos', gloss: 'we are' },
    { pronoun: 'vosotros/as', form: 'estáis', gloss: 'you (pl.) are' },
    { pronoun: 'ellos / ellas', form: 'están', gloss: 'Están en la plaza mayor.', boot: true },
  ], { w: 710, stroke: ES.lilac });
  tr(estTbl, 0, -24);
  const estChip = chip(estG, 'Location ALWAYS uses estar — NEVER es!', { size: 20, h: 42, fill: '#4C1D95', stroke: ES.gold, color: '#FEF08A' });
  tr(estChip, 0, 206);

  /* 3. 9-Tile Location Phrases Grid ('phrases') */
  const phG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, phG);
  T(phG, 0, -200, 'LOCATION PHRASES — KEEP DE BEFORE A PLACE!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const phList = [
    ['cerca de', 'near', ES.sky],
    ['lejos de', 'far from', ES.sky],
    ['al lado de', 'next to', ES.gold],
    ['enfrente de', 'opposite', ES.gold],
    ['delante de', 'in front of', ES.teal],
    ['detrás de', 'behind', ES.teal],
    ['a la derecha / izq. de', 'to the right / left of', ES.lilac],
    ['en la esquina', 'on the corner', ES.coral],
    ['entre … y … (NO de!)', 'between … and …', ES.good],
  ];
  const phTiles = phList.map(([es, en, col], i) => {
    const c = i % 3, r = Math.floor(i / 3);
    const tx = (c - 1) * 222, ty = -114 + r * 98;
    const g = G(phG); tr(g, tx, ty);
    E('rect', { x: -104, y: -38, width: 208, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -6, es, { size: es.length > 16 ? 16 : 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 22, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return g;
  });
  E('rect', { x: -325, y: 156, width: 650, height: 58, rx: 12, fill: 'rgba(46,196,182,0.16)', stroke: ES.teal, 'stroke-width': 2.5 }, phG);
  T(phG, 0, 192, 'Nothing after? Drop **de**: **Está cerca.** · **Está muy lejos.**', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  /* 4. Showpiece: Custom SVG Street Location Diagram ('street') */
  const stG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, stG);
  T(stG, 0, -196, 'STREET LOCATION DIAGRAM — ¿DÓNDE ESTÁ?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scv = G(stG); tr(scv, -320, -168);
  const sx = 640 / 480, sy = 330 / 260;
  const X = v => +(v * sx).toFixed(1), Y = v => +(v * sy).toFixed(1);
  E('rect', { x: 0, y: 0, width: 640, height: 330, rx: 14, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, scv);
  // Roads
  E('rect', { x: 0, y: Y(120), width: X(400), height: Y(32), fill: '#CBD5E1' }, scv);
  E('rect', { x: X(400), y: 0, width: X(32), height: 330, fill: '#CBD5E1' }, scv);
  // Entre bracket
  const entreG = G(scv);
  T(entreG, X(208), Y(22), 'el museo está entre el banco y la biblioteca', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  E('line', { x1: X(80), y1: Y(34), x2: X(335), y2: Y(34), stroke: '#0F766E', 'stroke-width': 3 }, entreG);
  E('line', { x1: X(80), y1: Y(28), x2: X(80), y2: Y(40), stroke: '#0F766E', 'stroke-width': 3 }, entreG);
  E('line', { x1: X(335), y1: Y(28), x2: X(335), y2: Y(40), stroke: '#0F766E', 'stroke-width': 3 }, entreG);

  const mkBox = (x, y, w, h, fill, title, sub) => {
    const g = G(scv);
    E('rect', { x: X(x), y: Y(y), width: X(w), height: Y(h), rx: 6, fill, stroke: '#334155', 'stroke-width': 2.5 }, g);
    T(g, X(x + w / 2), Y(y + (sub ? 27 : 34)), title, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
    if (sub) T(g, X(x + w / 2), Y(y + 46), sub, { size: 13, weight: 700, anchor: 'middle', fill: '#334155', font: FB });
    return g;
  };
  mkBox(20, 54, 120, 60, '#C7D2FE', 'el banco', 'al lado del museo');
  mkBox(148, 54, 120, 60, '#FDE68A', 'el museo', '');
  mkBox(276, 54, 118, 60, '#BAE6FD', 'la biblioteca', 'en la esquina');
  mkBox(20, 158, 120, 60, '#FECACA', 'el cine', 'enfrente del banco');
  mkBox(148, 158, 120, 60, '#BBF7D0', 'el parque', 'enfrente del museo');
  mkBox(276, 158, 118, 60, '#C7D2FE', 'la iglesia', '');

  // Enfrente arrow
  const enfG = G(scv);
  E('line', { x1: X(208), y1: Y(120), x2: X(208), y2: Y(152), stroke: '#DC2626', 'stroke-width': 3.5 }, enfG);
  E('polygon', { points: `${X(208)},${Y(114)} ${X(202)},${Y(124)} ${X(214)},${Y(124)}`, fill: '#DC2626' }, enfG);
  E('polygon', { points: `${X(208)},${Y(158)} ${X(202)},${Y(148)} ${X(214)},${Y(148)}`, fill: '#DC2626' }, enfG);
  T(enfG, X(218), Y(140), 'enfrente', { size: 14, weight: 800, fill: '#B91C1C', font: FB });
  T(stG, 0, 200, 'Remember: **entre** NEVER takes **de** · **enfrente de + el → enfrente del**!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 5. Distance Formula ('distance') */
  const distG = G(d.fg);
  const distForm = esFormula(distG, 'HOW FAR? ALWAYS PUT A BEFORE DISTANCE!', [
    { role: 'LOCATION', text: 'Está', sub: '¿Está lejos?', col: ES.sky, size: 24 },
    { role: 'MUST HAVE A', text: 'a', sub: 'NEVER drop a!', col: ES.coral, size: 30 },
    { role: 'TIME / DIST.', text: 'cinco minutos', sub: '10 min · 2 km', col: ES.gold, size: 17 },
    { role: 'HOW?', text: 'a pie / en…', sub: 'en coche / metro', col: ES.teal, size: 18 },
  ], { w: 730, stroke: ES.gold });
  tr(distForm, 0, -90);
  const distNote = esCard(distG,
    '• Walking: **Está a cinco minutos a pie** (or **andando**).\n• Vehicles take **en**: **en coche · en autobús · en metro · en tren · en bici**.\n• Distance: **Está a dos kilómetros.**',
    { w: 730, size: 22, stroke: ES.sky, boldFill: '#FFE45C' });
  tr(distNote, 0, 112);

  /* 6. Irregular ir Verb Table ('ir') */
  const irG = G(d.fg);
  const irTbl = esVerbTable(irG, 'GOING TO PLACES: IR (TO GO) + A', [
    { pronoun: 'yo', form: 'voy', gloss: 'Voy al cine.' },
    { pronoun: 'tú', form: 'vas', gloss: '¿Adónde vas? · a la piscina' },
    { pronoun: 'él / ella', form: 'va', gloss: 'Va al polideportivo.' },
    { pronoun: 'nosotros/as', form: 'vamos', gloss: 'al centro comercial' },
    { pronoun: 'vosotros/as', form: 'vais', gloss: '¿Vais a la playa?' },
    { pronoun: 'ellos / ellas', form: 'van', gloss: 'Van al mercado.' },
  ], { w: 710, stroke: ES.teal });
  tr(irTbl, 0, -24);
  const pastChip = chip(irG, 'Past look-back: Ayer fui al museo. (Yesterday I went to the museum.)', { size: 18, h: 42, fill: '#0F766E', stroke: ES.gold, color: '#FFFFFF' });
  tr(pastChip, 0, 206);

  /* 7. Worked Check ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — DISTANCE & AL / DEL**\n• “The beach is ten minutes away by bus.”\n  → **La playa está a diez minutos en autobús.**\n• “It’s five minutes away on foot.” → **Está a cinco minutos a pie.**\n• Gap-fill: **Voy al polideportivo y después a la piscina,\n  que está cerca del estadio.**\n• Near shopping centre → **Mi casa está cerca del centro comercial.**',
    { w: 710, size: 22, tab: 'WORKED CHECK', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('estar') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('phrases') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('street') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('distance') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('ir') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(conG, at('discovery') + 0.06, end('discovery') + 0.2, 780, 345);
  d.pop(estG, at('estar') + 0.06, end('estar') + 0.2, 778, 382);
  d.pop(phG, at('phrases') + 0.06, end('phrases') + 0.2, 778, 385);
  d.pop(stG, at('street') + 0.06, end('street') + 0.2, 778, 385);
  d.pop(distG, at('distance') + 0.06, end('distance') + 0.2, 780, 380);
  d.pop(irG, at('ir') + 0.06, end('ir') + 0.2, 778, 382);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const sqOn = t >= mid('discovery', 0.45) && t <= end('discovery') + 0.2;
    op(sqStamp, sqOn ? 1 : 0);
    if (sqOn) { tr(sqStamp, 780, 588, 0.72); sqStamp.set(P(t, mid('discovery', 0.45), 0.36, linear)); }
    phTiles.forEach((p, i) => op(p, P(t, mid('phrases', 0.04 + i * 0.08), 0.22, pop)));
    op(entreG, P(t, mid('street', 0.12), 0.3, pop));
    op(enfG, P(t, mid('street', 0.56), 0.3, pop));
  };
});
