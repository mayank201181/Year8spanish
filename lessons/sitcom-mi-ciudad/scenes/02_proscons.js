/* Scene 2: Lo bueno y lo malo (proscons).
   Showpieces: Custom SVG Animated "Lo bueno vs Lo malo" Town Balance Scale
   (tips left for Madrid pros, tips right for tráfico con, then balances!),
   Neuter Article Lo Spotlight, Real-World Spanish Review Card, Two-Column
   Town Problems Agreement Board, la gente & Double Negative Dual-Trap Card,
   Me gustaría que hubiera Fixed-Chunk Vault + DO NOT EDIT! stamp, and Worked card. */
scene('proscons', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('cruz'); d.who('tilde'); d.who('verbo'); d.who('sam');

  /* 1. Showpiece: Custom SVG Animated "Lo bueno vs Lo malo" Town Balance Scale ('discovery') */
  const scaleG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -198, 'PABLO’S MADRID: LO BUENO vs LO MALO', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scale base + pillar
  E('rect', { x: -95, y: 158, width: 190, height: 22, rx: 8, fill: '#B45309', stroke: '#FFE45C', 'stroke-width': 3 }, scaleG);
  E('rect', { x: -12, y: -42, width: 24, height: 204, rx: 6, fill: '#D97706', stroke: '#FFE45C', 'stroke-width': 2.5 }, scaleG);
  E('polygon', { points: '0,-64 -20,-34 20,-34', fill: '#FFE45C', stroke: '#78350F', 'stroke-width': 2.5 }, scaleG);

  // Rotating beam at (0, -48)
  const beamG = G(scaleG); tr(beamG, 0, -48);
  E('rect', { x: -230, y: -8, width: 460, height: 16, rx: 8, fill: '#F5B731', stroke: '#78350F', 'stroke-width': 3 }, beamG);
  E('circle', { cx: 0, cy: 0, r: 12, fill: '#FFF7EB', stroke: '#78350F', 'stroke-width': 3 }, beamG);

  // Left pan (Lo bueno / Lo mejor — Emerald)
  const leftPan = G(beamG); tr(leftPan, -200, 0);
  E('line', { x1: 0, y1: 6, x2: -62, y2: 88, stroke: '#FDE68A', 'stroke-width': 3 }, leftPan);
  E('line', { x1: 0, y1: 6, x2: 62, y2: 88, stroke: '#FDE68A', 'stroke-width': 3 }, leftPan);
  E('path', { d: 'M-82,88 Q0,118 82,88 Z', fill: '#10B981', stroke: '#A7F3D0', 'stroke-width': 3 }, leftPan);
  E('rect', { x: -102, y: 18, width: 204, height: 70, rx: 12, fill: '#064E3B', stroke: '#34D399', 'stroke-width': 2.5 }, leftPan);
  T(leftPan, 0, 44, 'LO BUENO / MEJOR', { size: 15, weight: 800, anchor: 'middle', fill: '#6EE7B7', font: FB });
  T(leftPan, 0, 68, 'museos · el Retiro', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right pan (Lo malo — Coral)
  const rightPan = G(beamG); tr(rightPan, 200, 0);
  E('line', { x1: 0, y1: 6, x2: -62, y2: 88, stroke: '#FDE68A', 'stroke-width': 3 }, rightPan);
  E('line', { x1: 0, y1: 6, x2: 62, y2: 88, stroke: '#FDE68A', 'stroke-width': 3 }, rightPan);
  E('path', { d: 'M-82,88 Q0,118 82,88 Z', fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 3 }, rightPan);
  E('rect', { x: -102, y: 18, width: 204, height: 70, rx: 12, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 2.5 }, rightPan);
  T(rightPan, 0, 44, 'LO MALO', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(rightPan, 0, 68, 'demasiado tráfico', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom captions on scale panel
  T(scaleG, 0, -148, '**Lo bueno de Madrid es que hay muchos museos.**', { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#6EE7B7', font: FB });
  T(scaleG, 0, -118, '**Lo malo es que hay demasiado tráfico.** · **Lo mejor: el Retiro.**', { size: 18, weight: 700, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });
  T(scaleG, 0, 214, 'Why does Spanish say **lo bueno** instead of **el bueno**?', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Neuter Article lo Spotlight ('neuter') */
  const neuG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, neuG);
  T(neuG, 0, -196, 'NEUTER ARTICLE LO = “THE ___ THING”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const loRows = [
    ['**Lo bueno es que…**', 'The good thing is that…', ES.good],
    ['**Lo mejor es que…**', 'The best thing is that…', ES.good],
    ['**Lo malo es que…**', 'The bad thing is that…', ES.coral],
    ['**Lo peor es que…**', 'The worst thing is that…', ES.coral],
    ['**Lo más interesante es que…**', 'The most interesting thing is that…', ES.sky],
  ].map(([sp, en, col], i) => {
    const r = G(neuG); tr(r, 0, -138 + i * 54);
    E('rect', { x: -324, y: -22, width: 648, height: 46, rx: 10, fill: '#1E224A', stroke: col, 'stroke-width': 2 }, r);
    T(r, -304, 7, sp, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, en, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  E('rect', { x: -324, y: 122, width: 648, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES.gold, 'stroke-width': 2.5 }, neuG);
  T(neuG, 0, 152, 'Add **de** + place/infinitive: **Lo bueno de mi barrio es que…**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(neuG, 0, 182, '**es que** + verb (**…es que hay una playa**) · **es** + noun (**…es la playa**)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(neuG, 0, 207, '✗ **el bueno** = “the good one” (a person or object — NOT an idea!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* 3. Real-World Spanish Review Card ('reviews') */
  const revG = G(d.fg);
  E('rect', { x: -340, y: -195, width: 680, height: 390, rx: 22, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, revG);
  E('rect', { x: -320, y: -175, width: 640, height: 54, rx: 12, fill: '#1E293B' }, revG);
  T(revG, 0, -140, '★★★★★  RESEÑA REAL EN ESPAÑOL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -306, y: -96, width: 612, height: 84, rx: 14, fill: '#DCFCE7', stroke: '#16A34A', 'stroke-width': 3 }, revG);
  T(revG, -284, -60, '✓  Lo mejor: la ubicación.', { size: 25, weight: 800, fill: '#14532D' });
  T(revG, -284, -28, 'The best thing: the location.', { size: 19, weight: 700, fill: '#166534', font: FB });
  E('rect', { x: -306, y: 8, width: 612, height: 84, rx: 14, fill: '#FEE2E2', stroke: '#DC2626', 'stroke-width': 3 }, revG);
  T(revG, -284, 44, '✗  Lo peor: el ruido.', { size: 25, weight: 800, fill: '#7F1D1D' });
  T(revG, -284, 76, 'The worst thing: the noise.', { size: 19, weight: 700, fill: '#991B1B', font: FB });
  T(revG, 0, 148, 'Real Spanish hotel & restaurant reviews use **lo mejor / lo peor**!', { size: 17, weight: 800, anchor: 'middle', fill: '#1E293B', boldFill: '#B45309', font: FB });

  /* 4. Town Problems Two-Column Agreement Board ('problems') */
  const probG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, probG);
  T(probG, 0, -190, 'TOWN PROBLEMS — MUCHO / DEMASIADO AGREE!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left col: Masculine
  E('rect', { x: -332, y: -156, width: 320, height: 360, rx: 16, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, probG);
  T(probG, -172, -120, 'MASCULINE', { size: 21, weight: 800, anchor: 'middle', fill: ES.sky });
  const mProbs = [
    'hay **mucho tráfico** (traffic)',
    'hay **demasiado ruido** (noise)',
    'hay **demasiados coches** (cars)',
    'hay **demasiados turistas**',
  ];
  mProbs.forEach((p, i) => T(probG, -314, -64 + i * 68, p, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));

  // Right col: Feminine
  E('rect', { x: 12, y: -156, width: 320, height: 360, rx: 16, fill: '#1E224A', stroke: ES.coral, 'stroke-width': 3 }, probG);
  T(probG, 172, -120, 'FEMININE', { size: 21, weight: 800, anchor: 'middle', fill: ES.coral });
  const fProbs = [
    'hay **mucha contaminación**',
    'hay **mucha basura** (rubbish)',
    'hay **demasiada gente** (people)',
    'hay **pocas zonas verdes**',
  ];
  fProbs.forEach((p, i) => T(probG, 30, -64 + i * 68, p, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB }));

  /* 5. la gente & Double Negative Dual-Trap ('gente') */
  const genCmp = esCompare(d.fg,
    { title: 'LA GENTE = SINGULAR!', col: ES.gold, body: '**La gente** is feminine **singular**:\n\n✓ **hay mucha gente**\n✓ **hay demasiada gente**\n✓ **la gente es simpática**\n(NEVER demasiados gente!)' },
    { title: 'DOUBLE NEGATIVE ✓', col: ES.good, body: 'Spanish NEEDS both **no** + **nada**:\n\n✓ **No hay nada para**\n   **los jóvenes.**\n(“There’s nothing for\nyoung people.” — accent!)' },
    { w: 730 });

  /* 6. Fixed Chunk Vault ('change') */
  const chgCard = esCard(d.fg,
    '**SAYING WHAT YOU WOULD CHANGE**\nFixed chunk (later-year tense — copy verbatim!):\n→ **Me gustaría que hubiera más zonas verdes.**\n→ **Me gustaría que hubiera un cine en mi pueblo.**\n\nSimpler DIY options you can build yourself:\n→ **Me gustaría tener un cine en mi pueblo.**\n→ **Necesitamos más parques.**',
    { w: 710, size: 22, tab: 'FIXED CHUNK VAULT', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });
  const lockStamp = esStamp(d.fg, 'DO NOT EDIT!', '#F5B731');

  /* 7. Balanced Worked Example ('worked') */
  const wkCard = esCard(d.fg,
    '**BALANCED WORKED SENTENCE**\n“The best thing about my town is that there are lots\nof parks, but the worst thing is that there is nothing\nfor young people.”\n→ **Lo mejor de mi ciudad es que hay muchos parques,**\n   **pero lo peor es que no hay nada para los jóvenes.**\n\nToo much traffic → **Lo malo es que hay demasiado tráfico.**',
    { w: 715, size: 22, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('neuter') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('reviews') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('problems') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('gente') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('change') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { conf: 'sam', cast: { sam: { x: 255, y: 465, s: 1.02, mood: 'happy' } } });

  d.pop(scaleG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(neuG, at('neuter') + 0.06, end('neuter') + 0.2, 775, 385);
  d.pop(revG, at('reviews') + 0.06, end('reviews') + 0.2, 775, 380);
  d.pop(probG, at('problems') + 0.06, end('problems') + 0.2, 780, 385);
  d.pop(genCmp, at('gente') + 0.06, end('gente') + 0.2, 775, 375);
  d.pop(chgCard, at('change') + 0.06, end('change') + 0.2, 775, 355);
  d.pop(wkCard, at('worked') + 0.06, end('worked') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    // Animate Town Balance Scale beam tilting left (pros), right (tráfico), then balanced!
    const p1 = P(t, mid('discovery', 0.10), 0.7, ease);
    const p2 = P(t, mid('discovery', 0.42), 0.7, ease);
    const p3 = P(t, mid('discovery', 0.72), 0.7, ease);
    const deg = -11 * p1 + 21 * p2 - 10 * p3;
    tr(beamG, 0, -48, 1, deg);
    // Keep hanging pans vertical as beam rotates
    tr(leftPan, -200, 0, 1, -deg);
    tr(rightPan, 200, 0, 1, -deg);

    loRows.forEach((r, i) => op(r, P(t, mid('neuter', 0.08 + i * 0.12), 0.22, pop)));

    const stOn = t >= mid('change', 0.40) && t <= end('change') + 0.2;
    op(lockStamp, stOn ? 1 : 0);
    if (stOn) { tr(lockStamp, 775, 595, 0.78); lockStamp.set(P(t, mid('change', 0.40), 0.38, linear)); }
  };
});
