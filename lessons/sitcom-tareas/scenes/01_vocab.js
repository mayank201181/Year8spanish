/* Scene 1: Chores vocabulary (vocab).
   Covers Lucía's 4-chore discovery + infinitive explanation, Verbo's "-go" yo-verb gang
   ("Go, go, yo! — hago, pongo, tengo, salgo"), Showpiece Custom SVG Weekly Chore Rota Board
   (weekdays + weekend/garden covering all 15 chunks + Spain/Latin America variants),
   lavar / hacer / regar (e→ie) / ir verb patterns, Tilde's Personal a ("a + el = al"),
   Two Shopping Traps (ir de compras vs hacer la compra), and Worked Examples. */
scene('vocab', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: Lucía's 4 chores ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'LUCÍA’S CHORES — FIND THE INFINITIVE!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Lavo los platos.', '→ lavar (-ar)', 'regular!', ES.good],
    ['Saco la basura.', '→ sacar (-ar)', 'regular!', ES.good],
    ['Hago la cama.', '→ hacer (-go!)', 'irregular yo!', ES.gold],
    ['Pongo la mesa.', '→ poner (-go!)', 'irregular yo!', ES.gold],
  ].map(([sp, inf, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -322, y: -28, width: 644, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, sp, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, -20, 7, inf, { size: 21, weight: 800, fill: col });
    T(r, 304, 7, tag, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const dFoot = G(discG); tr(dFoot, 0, 184);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, '**Infinitive** = base dictionary “to…” form (**lavar, sacar, hacer, poner**)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Go, go, yo! Gang ('gogang') */
  const goG = G(d.fg);
  const goForm = esFormula(goG, 'HOOK: GO, GO, YO! — ONLY IN THE YO FORM', [
    { role: 'HACER', text: 'hago', sub: 'I do / make', col: ES.gold, size: 25 },
    { role: 'PONER', text: 'pongo', sub: 'I put / set', col: ES.coral, size: 25 },
    { role: 'TENER', text: 'tengo', sub: 'I have', col: ES.teal, size: 25 },
    { role: 'SALIR', text: 'salgo', sub: 'I go out', col: ES.sky, size: 25 },
  ], { w: 715, stroke: ES.lilac });
  tr(goForm, 0, -96);
  const goNote = esCard(goG,
    'Only **yo** adds **-g-** (from Latin **facio / dico**).\nEvery other person is regular!\n• **Mi hermano hace la cama.**\n• **Mis padres ponen la mesa.**',
    { w: 715, size: 23, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(goNote, 0, 118);

  /* 3 & 4. Showpiece: Custom SVG Weekly Chore Rota Board ('rota1' + 'rota2') */
  const rotaG = G(d.fg);
  E('rect', { x: -358, y: -248, width: 716, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, rotaG);
  // Cork/wood clipboard header bar with magnetic pins
  E('rect', { x: -336, y: -228, width: 672, height: 50, rx: 12, fill: '#0F766E' }, rotaG);
  E('circle', { cx: -308, cy: -203, r: 8, fill: '#FFE45C', stroke: '#1E293B', 'stroke-width': 2 }, rotaG);
  E('circle', { cx: 308, cy: -203, r: 8, fill: '#FFE45C', stroke: '#1E293B', 'stroke-width': 2 }, rotaG);
  T(rotaG, 0, -195, 'LAS TAREAS DE CASA — WEEKLY CHORE ROTA', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Weekday panel (left half: x = -336..0)
  const wkBand = G(rotaG);
  E('rect', { x: -336, y: -166, width: 328, height: 394, rx: 14, fill: '#171B3D', stroke: ES.sky, 'stroke-width': 3 }, wkBand);
  E('rect', { x: -324, y: -156, width: 304, height: 34, rx: 8, fill: '#0369A1' }, wkBand);
  T(wkBand, -172, -133, 'LUNES – JUEVES (WEEKDAYS)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const wkItems = [
    ['hago la cama', 'make the bed'],
    ['pongo la mesa', 'set the table'],
    ['quito la mesa', 'clear the table'],
    ['lavo los platos', 'wash dishes'],
    ['paso la aspiradora', 'vacuum'],
    ['saco la basura', 'take out rubbish'],
    ['cocino', 'cook'],
    ['ordeno mi cuarto', 'tidy my room'],
  ];
  wkItems.forEach(([sp, en], i) => {
    const ry = -102 + i * 41;
    E('rect', { x: -324, y: ry - 15, width: 304, height: 34, rx: 8, fill: 'rgba(90,180,224,0.12)' }, wkBand);
    E('circle', { cx: -310, cy: ry + 2, r: 5, fill: ES.sky }, wkBand);
    T(wkBand, -298, ry + 7, sp, { size: 15.5, weight: 800, fill: '#FFFFFF' });
    T(wkBand, -26, ry + 7, en, { size: 13.5, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });
  });

  // Weekend & Garden panel (right half: x = 8..336)
  const weBand = G(rotaG);
  E('rect', { x: 8, y: -166, width: 328, height: 394, rx: 14, fill: '#171B3D', stroke: ES.good, 'stroke-width': 3 }, weBand);
  E('rect', { x: 20, y: -156, width: 304, height: 34, rx: 8, fill: '#15803D' }, weBand);
  T(weBand, 172, -133, 'FIN DE SEMANA + GARDEN', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const weItems = [
    ['limpio mi dormitorio', 'bedroom'],
    ['limpio el cuarto de baño', 'bathroom'],
    ['plancho', 'iron'],
    ['paseo al perro', 'walk the dog'],
    ['corto el césped', 'mow the lawn'],
    ['riego las plantas', 'water plants'],
    ['voy de compras', 'go shopping'],
  ];
  weItems.forEach(([sp, en], i) => {
    const ry = -102 + i * 41;
    E('rect', { x: 20, y: ry - 15, width: 304, height: 34, rx: 8, fill: 'rgba(86,214,155,0.12)' }, weBand);
    E('circle', { cx: 34, cy: ry + 2, r: 5, fill: ES.good }, weBand);
    T(weBand, 46, ry + 7, sp, { size: 14.5, weight: 800, fill: '#FFFFFF' });
    T(weBand, 318, ry + 7, en, { size: 13, weight: 700, anchor: 'end', fill: '#BBF7D0', font: FB });
  });
  // Regional note inside bottom of right column
  E('rect', { x: 20, y: 170, width: 304, height: 48, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2 }, weBand);
  T(weBand, 172, 190, 'Spain: fregar platos · contenedores', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(weBand, 172, 210, 'LatAm: cortar el pasto · los trastes', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const hlWk = E('rect', { x: -340, y: -170, width: 336, height: 402, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, rotaG);
  const hlWe = E('rect', { x: 4, y: -170, width: 336, height: 402, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, rotaG);

  /* 5. Verb Patterns Table: lavar vs hacer + regar & ir ('verbs') */
  const verbG = G(d.fg);
  const vTbl = esVerbTable(verbG, 'LAVAR (regular) vs HACER (-go in yo)', [
    { pronoun: 'yo', form: 'lavo   ·   hago', gloss: 'irregular -go!', boot: true },
    { pronoun: 'tú', form: 'lavas  ·  haces', gloss: 'regular' },
    { pronoun: 'él / ella', form: 'lava   ·   hace', gloss: 'regular' },
    { pronoun: 'nosotros/as', form: 'lavamos · hacemos', gloss: 'regular' },
    { pronoun: 'vosotros/as', form: 'laváis · hacéis', gloss: 'regular' },
    { pronoun: 'ellos / ellas', form: 'lavan  ·  hacen', gloss: 'regular' },
  ], { w: 710, stroke: ES.lilac });
  tr(vTbl, 0, -54);
  const vSub = esCard(verbG,
    '**regar** (e→ie): **riego, riegas, riega**, regamos, regáis, **riegan**\n**ir** (irregular): **voy, vas, va, vamos, vais, van** (**voy de compras**)',
    { w: 710, size: 20, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(vSub, 0, 198);

  /* 6. Personal a ('personala') */
  const paCmp = esCompare(d.fg,
    { title: '✓ PERSON / PET → A', col: ES.good, body: 'Flag for **someone**!\n\n**paseo al perro**\n(**a + el = al**!)\n\n**cuido a mi hermano**\npequeño' },
    { title: '✗ THING → NO A', col: ES.sky, body: 'Objects never get it!\n\n**lavo el coche**\n(NOT al coche)\n\n**riego las plantas**\n(NOT a las plantas)' },
    { w: 730 });
  const paStamp = esStamp(d.fg, 'A + EL = AL!', '#F5B731');

  /* 7. Two Shopping Traps ('shopping') */
  const shopCmp = esCompare(d.fg,
    { title: 'IR DE COMPRAS (FUN)', col: ES.coral, body: 'Clothes, presents, fun!\n\n**Voy de compras**\ncon mi madre.\n\nNo washing-up trap:\n✓ **lavo los platos**' },
    { title: 'HACER LA COMPRA (FOOD)', col: ES.teal, body: 'Food shopping!\n\nLos sábados **hago**\n**la compra** en el\nsupermercado.\n\n✗ NEVER hacer platos!' },
    { w: 730 });

  /* 8. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED CHORES PRACTICE**\n1. “My sister takes out the rubbish and my parents cook”:\n**Mi hermana saca la basura y mis padres cocinan.**\n2. “I set the table” → **Pongo la mesa.**\n3. “I walk the dog and water the plants”:\n**Paseo al perro y riego las plantas.**  ·  **Mi padre pasea al perro.**',
    { w: 715, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gogang') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('rota1') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('rota2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('personala') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('shopping') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(goG, at('gogang') + 0.06, end('gogang') + 0.2, 775, 385);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 775, 385);
  d.pop(paCmp, at('personala') + 0.06, end('personala') + 0.2, 780, 345);
  d.pop(shopCmp, at('shopping') + 0.06, end('shopping') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.62), 0.25, pop));

    const rVis = win(t, at('rota1') - 0.05, end('rota2') + 0.2, 0.22);
    op(rotaG, rVis);
    if (rVis > 0) {
      tr(rotaG, 775, 388);
      const isWe = t >= at('rota2') - 0.05;
      op(hlWk, isWe ? 0 : 1);
      op(hlWe, isWe ? 1 : 0);
      op(wkBand, isWe ? 0.55 : 1);
      op(weBand, isWe ? 1 : 0.55);
    }

    const stOn = t >= mid('personala', 0.38) && t <= end('personala') + 0.2;
    op(paStamp, stOn ? 1 : 0);
    if (stOn) { tr(paStamp, 780, 582, 0.86); paStamp.set(P(t, mid('personala', 0.38), 0.38, linear)); }
  };
});
