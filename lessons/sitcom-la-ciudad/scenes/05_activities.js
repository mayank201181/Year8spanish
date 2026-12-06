/* Scene 5: Se puede… What you can do in town (activities).
   Showpieces: Two-Verb Rule formula, 2 illustrated 6-Tile Activity Cards Grids
   (se puede + infinitive across all town places), Examiner Gold hay…donde se puede…
   formula + Singapore MRT model, poder (o→ue) Boot-Verb Table, Recommending card,
   and Spanish Prohibition Signs (Prohibido fumar / Prohibido bañarse). */
scene('activities', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('sol'); d.who('cruz'); d.who('verbo');

  /* 1. Discovery + Two-Verb Rule ('discovery') */
  const discG = G(d.fg);
  const twoForm = esFormula(discG, 'TWO-VERB RULE: (NO) SE PUEDE + INFINITIVE', [
    { role: 'PLACE', text: 'En la playa', sub: 'En el museo', col: ES.sky, size: 20 },
    { role: 'GENERAL “CAN”', text: '(no) se puede', sub: 'anyone can / can’t', col: ES.gold, size: 20 },
    { role: 'INFINITIVE', text: 'nadar / comer', sub: '-ar · -er · -ir', col: ES.good, size: 20 },
  ], { w: 720, stroke: ES.gold });
  tr(twoForm, 0, -96);
  const twoCmp = esCompare(discG,
    { title: '✗ NEVER CONJUGATE 2ND VERB', col: ES.bad, body: '**Se puede nado** ✗\n**Se puede nada** ✗' },
    { title: '✓ ALWAYS INFINITIVE!', col: ES.good, body: '**En la playa se puede nadar.** ✓\n**En el centro comercial se puede ir de compras.** ✓' },
    { w: 720 });
  tr(twoCmp, 0, 118);

  /* Helper for 6-Tile Activity Cards Grid */
  const mkActGrid = (title, items, strokeCol) => {
    const g = G(d.fg);
    E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: strokeCol, 'stroke-width': 4 }, g);
    T(g, 0, -196, title, { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const tiles = items.map(([place, act, en, col], i) => {
      const c = i % 2, r = Math.floor(i / 2);
      const tx = c === 0 ? -166 : 166, ty = -114 + r * 124;
      const t = G(g); tr(t, tx, ty);
      E('rect', { x: -158, y: -50, width: 316, height: 102, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, t);
      const b = chip(t, place, { size: 15, h: 28, fill: col, color: '#0F172A' }); tr(b, -144 + b.w / 2, -26);
      T(t, -142, 12, act, { size: act.length > 26 ? 16 : 18, weight: 800, fill: '#FFFFFF' });
      T(t, -142, 36, en, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
      return t;
    });
    return { g, tiles };
  };

  /* 2. Activity Cards Part 1 ('cards1') */
  const act1 = mkActGrid('SE PUEDE + INFINITIVE — ACTIVITY CARDS (1/2)', [
    ['en la piscina', 'se puede nadar', 'swim', ES.sky],
    ['en el centro comercial', 'se puede ir de compras', 'go shopping', ES.gold],
    ['en el polideportivo', 'jugar al baloncesto', 'play basketball · hacer deporte', ES.teal],
    ['en el cine', 'se puede ver una película', 'watch a film', ES.coral],
    ['en el parque', 'pasear / montar en bici', 'walk / ride a bike', ES.good],
    ['en la playa', 'se puede tomar el sol', 'sunbathe', ES.lilac],
  ], ES.gold);

  /* 3. Activity Cards Part 2 ('cards2') */
  const act2 = mkActGrid('SE PUEDE + INFINITIVE — ACTIVITY CARDS (2/2)', [
    ['en la biblioteca', 'leer · estudiar · sacar un libro', 'read / study / borrow a book', ES.sky],
    ['en el museo', 'ver arte · aprender historia', 'see art / learn history', ES.gold],
    ['en el estadio', 'ver un partido de fútbol', 'watch a football match', ES.good],
    ['en el teatro', 'ver una obra de teatro', 'see a play', ES.lilac],
    ['en el mercado', 'comprar fruta', 'buy fruit', ES.coral],
    ['castillo · restaurante · banco', 'historia · paella · sacar dinero', 'history · veg paella · cash', ES.teal],
  ], ES.teal);

  /* 4. Examiner Gold Extended Sentence ('exam') */
  const exG = G(d.fg);
  const exForm = esFormula(exG, 'EXAMINER GOLD: HAY + PLACE + DONDE SE PUEDE + INF.', [
    { role: 'EXISTS', text: 'En mi ciudad hay', sub: 'there is', col: ES.sky, size: 15 },
    { role: 'PLACE', text: 'un polideportivo', sub: 'a sports centre', col: ES.gold, size: 15 },
    { role: 'LINK', text: 'donde se puede', sub: 'where you can', col: ES.coral, size: 15 },
    { role: 'INFINITIVE', text: 'jugar al baloncesto', sub: 'play basketball', col: ES.good, size: 14 },
  ], { w: 730, stroke: ES.gold });
  tr(exForm, 0, -116);
  const sgModel = esCard(exG,
    '**SINGAPORE EXCHANGE-PARTNER MODEL:**\n**Vivo cerca de la estación de metro. Hay un centro comercial enorme donde se puede comer y ver una película. Está a cinco minutos a pie.**',
    { w: 730, size: 22, tab: 'TOP-MARK MODEL', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });
  tr(sgModel, 0, 128);

  /* 5. Poder o→ue Boot Verb Table ('poder') */
  const podG = G(d.fg);
  const podTbl = esVerbTable(podG, 'PERSONAL PODER (O→UE BOOT VERB) + INFINITIVE', [
    { pronoun: 'yo', form: 'puedo', gloss: 'Puedo ir en metro.', boot: true },
    { pronoun: 'tú', form: 'puedes', gloss: 'you can', boot: true },
    { pronoun: 'él / ella', form: 'puede', gloss: 'he / she can', boot: true },
    { pronoun: 'nosotros/as', form: 'podemos', gloss: '¿Podemos ir? (NO boot!)' },
    { pronoun: 'vosotros/as', form: 'podéis', gloss: 'you pl. (NO boot!)' },
    { pronoun: 'ellos / ellas', form: 'pueden', gloss: 'they can', boot: true },
  ], { w: 715, stroke: ES.lilac });
  tr(podTbl, 0, -24);
  const bootChip = chip(podG, 'Highlighted rows = inside the boot (o → ue)!', { size: 19, h: 42, fill: '#4C1D95', stroke: ES.gold, color: '#FEF08A' });
  tr(bootChip, 0, 206);

  /* 6. Recommending a Place ('recommend') */
  const recCard = esCard(d.fg,
    '**RECOMMENDING A PLACE WITH A REASON**\n• **Te recomiendo el museo.** (I recommend the museum to you.)\n• **Te recomiendo visitar el castillo porque es muy histórico y desde allí se puede ver toda la ciudad.**\n• **Si te gusta el arte, puedes visitar el museo.**\n• Strong tip: **Hay que ver la catedral.** (You have to see…)',
    { w: 710, size: 22, tab: 'RECOMMENDATIONS', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 7. Worked Negatives & Prohibition Signs ('worked') */
  const wrkG = G(d.fg);
  const wrkCard = esCard(wrkG,
    '**NEGATIVES & WORKED CHECK**\n• Put **no** first: **En la biblioteca no se puede comer.**\n• “You can’t swim” → **No se puede nadar.**\n• “In the park you can ride a bike”:\n  **En el parque se puede montar en bici.**',
    { w: 710, size: 22, tab: 'WORKED CHECK', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });
  tr(wrkCard, 0, -76);
  const mkSign = (x, label) => {
    const s = G(wrkG); tr(s, x, 134);
    E('rect', { x: -165, y: -42, width: 330, height: 84, rx: 14, fill: '#FFFDF5', stroke: '#DC2626', 'stroke-width': 6 }, s);
    E('circle', { cx: -124, cy: 0, r: 22, fill: 'none', stroke: '#DC2626', 'stroke-width': 6 }, s);
    E('line', { x1: -138, y1: -14, x2: -110, y2: 14, stroke: '#DC2626', 'stroke-width': 6 }, s);
    T(s, 22, 8, label, { size: 20, weight: 800, anchor: 'middle', fill: '#991B1B' });
    return s;
  };
  const s1 = mkSign(-178, 'PROHIBIDO FUMAR');
  const s2 = mkSign(178, 'PROHIBIDO BAÑARSE');

  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cards1') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cards2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('exam') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('poder') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('recommend') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 778, 378);
  d.pop(act1.g, at('cards1') + 0.06, end('cards1') + 0.2, 778, 385);
  d.pop(act2.g, at('cards2') + 0.06, end('cards2') + 0.2, 778, 385);
  d.pop(exG, at('exam') + 0.06, end('exam') + 0.2, 778, 380);
  d.pop(podG, at('poder') + 0.06, end('poder') + 0.2, 778, 382);
  d.pop(recCard, at('recommend') + 0.06, end('recommend') + 0.2, 775, 375);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.25, 778, 382);

  return t => {
    d.upd(t);
    act1.tiles.forEach((p, i) => op(p, P(t, mid('cards1', 0.05 + i * 0.13), 0.22, pop)));
    act2.tiles.forEach((p, i) => op(p, P(t, mid('cards2', 0.05 + i * 0.13), 0.22, pop)));
    op(s1, P(t, mid('worked', 0.42), 0.26, pop));
    op(s2, P(t, mid('worked', 0.58), 0.26, pop));
  };
});
