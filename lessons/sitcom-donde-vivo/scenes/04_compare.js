/* Scene 4: Comparing places: más… que (compare).
   Showpieces: (1) Animated Comparison See-Saw (El campo es más tranquilo ↔ La ciudad es menos tranquila),
   (2) Custom SVG Singapore vs Spanish Town Comparison Balance (Singapur vs el pueblo de Diego +
   la España vaciada), 4 comparison frames, mejor/peor + NO "MORE BETTER"! stamp,
   noun comparisons + City/Countryside/Coast profiles, and both worked examples. */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('cruz');

  /* 1. Discovery: Animated Comparison See-Saw ('discovery') */
  const seeG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, seeG);
  T(seeG, 0, -198, 'COMPARISON SEE-SAW — SAME FACT, FLIPPED!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // See-saw fulcrum & animated beam
  E('polygon', { points: '-26,28 26,28 0,-18', fill: ES.gold, stroke: '#1E293B', 'stroke-width': 3 }, seeG);
  const beam = G(seeG); tr(beam, 0, -18);
  E('rect', { x: -245, y: -8, width: 490, height: 16, rx: 8, fill: '#94A3B8', stroke: '#1E293B', 'stroke-width': 2.5 }, beam);
  E('rect', { x: -235, y: -64, width: 170, height: 52, rx: 12, fill: '#15803D', stroke: '#BBF7D0', 'stroke-width': 3 }, beam);
  T(beam, -150, -31, 'el campo (m.)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 65, y: -64, width: 170, height: 52, rx: 12, fill: '#B91C1C', stroke: '#FECACA', 'stroke-width': 3 }, beam);
  T(beam, 150, -31, 'la ciudad (f.)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const s1 = G(seeG); tr(s1, 0, 80);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: '#1E224A', stroke: ES.good, 'stroke-width': 2.5 }, s1);
  T(s1, 0, 7, '**El campo** es más **tranquilo** que la ciudad.', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  const s2 = G(seeG); tr(s2, 0, 148);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: '#1E224A', stroke: ES.coral, 'stroke-width': 2.5 }, s2);
  T(s2, 0, 7, '**La ciudad** es menos **tranquila** que el campo.', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });

  T(seeG, 0, 214, 'Adjective ALWAYS agrees with the **FIRST** place (subject of **es**)!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 2. Four Comparative Frames with Mini Bars ('frames') */
  const frG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, frG);
  T(frG, 0, -202, '4 COMPARATIVE FRAMES — PLUS AGREEMENT!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const frRows = [
    ['más + adj + que', 'La ciudad es **más ruidosa que** el pueblo.', ES.sky, 48, 22],
    ['menos + adj + que', 'El pueblo es **menos ruidoso que** la ciudad.', ES.teal, 22, 48],
    ['tan + adj + como', 'La costa es **tan bonita como** la montaña.', ES.gold, 36, 36],
    ['mejor / peor que', 'El campo es **mejor que** la ciudad.', ES.good, 50, 26],
  ].map(([hd, ex, col, h1, h2], i) => {
    const r = G(frG); tr(r, 0, -132 + i * 82);
    E('rect', { x: -324, y: -34, width: 648, height: 68, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    // Mini bar icon on left
    E('rect', { x: -306, y: 24 - h1, width: 16, height: h1, rx: 3, fill: col }, r);
    E('rect', { x: -284, y: 24 - h2, width: 16, height: h2, rx: 3, fill: '#64748B' }, r);
    T(r, -252, -4, hd, { size: 20, weight: 800, fill: col });
    T(r, -252, 22, ex, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });
  E('rect', { x: -324, y: 176, width: 648, height: 50, rx: 12, fill: 'rgba(168,130,255,0.18)', stroke: ES.lilac, 'stroke-width': 2.5 }, frG);
  T(frG, 0, 208, 'Plurals agree too: **Los pueblos son más tranquilos que las ciudades.**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Two Traps: que & mejor/peor ('mejor') */
  const mejCmp = esCompare(d.fg,
    { title: '✗ NEVER WRITE THIS', col: ES.bad, body: '✗ **más bueno que**\n✗ **más malo que**\n✗ **más grande de**\n✗ **más grande como**' },
    { title: '✓ ALWAYS WRITE THIS', col: ES.good, body: '✓ **mejor que** (better than)\n✓ **peor que** (worse than)\n✓ **más / menos … que**\nPlural: **mejores / peores**' },
    { w: 730 });
  const noMBStamp = esStamp(d.fg, 'NO “MORE BETTER”!', '#EF4444');

  /* 4. Comparing Nouns + 3 Place Profiles ('nouns') */
  const nnG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, nnG);
  T(nnG, 0, -198, 'COMPARING AMOUNTS + PLACE PROFILES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -172, width: 648, height: 108, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, nnG);
  T(nnG, 0, -140, 'más / menos + NOUN + que', { size: 20, weight: 800, anchor: 'middle', fill: ES.sky });
  T(nnG, 0, -108, '• En la ciudad hay **más tiendas que** en el pueblo.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(nnG, 0, -78, '• En el campo hay **menos coches que** en la ciudad.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const profs = [
    ['la ciudad', 'animada\nruidosa\nmoderna', ES.coral, -216],
    ['el campo', 'tranquilo\nbonito\nun poco aburrido', ES.good, 0],
    ['la costa', 'bonita\nturística\nanimada en verano', ES.sky, 216],
  ].map(([hd, bd, col, px]) => {
    const b = G(nnG); tr(b, px, 60);
    E('rect', { x: -98, y: -96, width: 196, height: 192, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -60, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(b, 0, -16 + k * 34, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return b;
  });
  E('rect', { x: -324, y: 176, width: 648, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2 }, nnG);
  T(nnG, 0, 207, 'Plus **las afueras** = the outskirts (always feminine plural!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Showpiece: Singapore vs Spanish Town Comparison Balance ('sgspain') */
  const sgG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -206, 'SINGAPORE vs SPAIN — COMPARISON BALANCE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Balance stand & tilted scale beam (generous clearance above sentence box)
  E('polygon', { points: '-22,-22 22,-22 0,-56', fill: ES.gold }, sgG);
  const sgBeam = G(sgG); tr(sgBeam, 0, -64);
  E('line', { x1: -215, y1: 0, x2: 215, y2: 0, stroke: '#E2E8F0', 'stroke-width': 7, 'stroke-linecap': 'round' }, sgBeam);
  // Left pan: Singapore skyline
  const panSG = G(sgBeam); tr(panSG, -196, -54);
  E('rect', { x: -120, y: -44, width: 240, height: 84, rx: 14, fill: '#0C4A6E', stroke: ES.sky, 'stroke-width': 3 }, panSG);
  // Mini towers
  E('rect', { x: -104, y: -24, width: 13, height: 42, fill: ES.sky }, panSG);
  E('rect', { x: -86, y: -32, width: 13, height: 50, fill: '#BAE6FD' }, panSG);
  E('rect', { x: -68, y: -16, width: 13, height: 34, fill: ES.sky }, panSG);
  T(panSG, 28, -14, 'SINGAPUR', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(panSG, 28, 10, 'más moderna · más caro', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(panSG, 28, 28, 'hace más calor (invierno)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Right pan: Spanish village (el pueblo de Diego)
  const panES = G(sgBeam); tr(panES, 196, -54);
  E('rect', { x: -120, y: -44, width: 240, height: 84, rx: 14, fill: '#14532D', stroke: ES.good, 'stroke-width': 3 }, panES);
  // Mini village house
  E('polygon', { points: '-104,-4 -85,-24 -66,-4', fill: '#EF4444' }, panES);
  E('rect', { x: -100, y: -4, width: 30, height: 22, fill: '#FFF7EB' }, panES);
  T(panES, 28, -14, 'EL PUEBLO (ESPAÑA)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(panES, 28, 10, 'más tranquilo', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(panES, 28, 28, 'menos coches · menos caro', { size: 12.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 3 Model Sentences from guide.ts
  E('rect', { x: -324, y: -8, width: 648, height: 150, rx: 14, fill: '#1E224A', stroke: ES.teal, 'stroke-width': 2.5 }, sgG);
  T(sgG, -304, 24, '• **Vivir en Singapur** es **más caro que** vivir en un pueblo.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgG, -304, 58, '• En invierno, en Singapur **hace más calor que** en Madrid.', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgG, -304, 92, '• **La ciudad de Singapur** es **más moderna que** el pueblo de Diego,', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgG, -290, 120, 'pero el pueblo es **más tranquilo**.', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Tip + la España vaciada footer
  E('rect', { x: -324, y: 156, width: 648, height: 74, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, sgG);
  T(sgG, 0, 184, 'TIP: Use **la ciudad de…** or **vivir en…** to keep agreement simple!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgG, 0, 214, 'Culture: **la España vaciada** — Spanish villages losing young people to cities.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — MÁS… QUE WITH AGREEMENT**\n“The coast is prettier than the city.”\n• Subject **la costa** (feminine) → **bonita**\n→ **La costa es más bonita que la ciudad.**\n\nYour turn (“The village is quieter than the city”):\n→ **El pueblo es más tranquilo que la ciudad.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — TAN… COMO AND MEJOR / PEOR**\n“My neighbourhood is as safe as the centre, but the countryside is better.”\n→ **Mi barrio es tan seguro como el centro, pero el campo es mejor.**\n\nYour turn (“The city is worse than the countryside”):\n→ **La ciudad es peor que el campo.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('frames') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('mejor') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('nouns') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('sgspain') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(seeG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(frG, at('frames') + 0.06, end('frames') + 0.2, 775, 385);
  d.pop(mejCmp, at('mejor') + 0.06, end('mejor') + 0.2, 780, 345);
  d.pop(nnG, at('nouns') + 0.06, end('nouns') + 0.2, 775, 385);
  d.pop(sgG, at('sgspain') + 0.06, end('sgspain') + 0.2, 775, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // See-saw tilts from left-down (-8 deg) to right-down (+8 deg) as Sam flips sentence
    const flipP = P(t, mid('discovery', 0.42), 0.55, ease);
    tr(beam, 0, -18, 1, lerp(-7, 7, flipP));
    op(s1, P(t, mid('discovery', 0.14), 0.25, pop));
    op(s2, P(t, mid('discovery', 0.44), 0.25, pop));

    frRows.forEach((r, i) => op(r, P(t, mid('frames', 0.08 + i * 0.17), 0.22, pop)));
    profs.forEach((b, i) => op(b, P(t, mid('nouns', 0.36 + i * 0.14), 0.22, pop)));

    // Gentle Singapore vs Spain balance motion
    const tilt = Math.sin((t - at('sgspain')) * 1.4) * (S.reduce ? 0 : 3.2);
    tr(sgBeam, 0, -64, 1, tilt);

    const stOn = t >= mid('mejor', 0.42) && t <= end('mejor') + 0.2;
    op(noMBStamp, stOn ? 1 : 0);
    if (stOn) { tr(noMBStamp, 780, 586, 0.80); noMBStamp.set(P(t, mid('mejor', 0.42), 0.38, linear)); }
  };
});
