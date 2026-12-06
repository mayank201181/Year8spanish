/* Scene 4: Building extended sentences (extended).
   Showpieces: 3-Word to 21-Word Core Spotlight, 7-Block Formula + "The Very
   Daring Owl Raced Cheetahs" Hook, Custom SVG Animated 7-Step Extended-Sentence
   Upgrade Ladder (bars growing 3 -> 5 -> 8 -> 11 -> 15 -> 17 -> 21 palabras
   across ladder1 & ladder2 + ¡21 PALABRAS! stamp), Sentence-Starter Palette,
   Cut-the-Repetition Makeover, and Worked Market Upgrade card. */
scene('extended', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde');

  /* 1. Discovery: 3 words -> 21 words ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -184, 'SAME CORE — 3 WORDS TO 21 WORDS!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -320, y: -140, width: 640, height: 92, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, discG);
  T(discG, -296, -104, 'BASIC (3 words)', { size: 17, weight: 800, fill: ES.sky, font: FB });
  T(discG, 0, -68, '**Voy al parque.**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  T(discG, 0, -10, '↓   ADD 1 BLOCK AT A TIME   ↓', { size: 19, weight: 800, anchor: 'middle', fill: ES.good, font: FB });

  E('rect', { x: -320, y: 18, width: 640, height: 186, rx: 16, fill: '#064E3B', stroke: ES.good, 'stroke-width': 3.5 }, discG);
  T(discG, -296, 52, 'EXTENDED (21 words)', { size: 17, weight: 800, fill: '#6EE7B7', font: FB });
  T(discG, 0, 94, 'Los sábados **voy al parque** con mis amigos', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(discG, 0, 128, 'y me encanta porque es muy tranquilo;', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, 0, 162, 'sin embargo, no voy cuando llueve.', { size: 22, weight: 800, anchor: 'middle', fill: '#A7F3D0' });
  T(discG, 0, 192, 'The core (**voy al parque**) never changed!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Extended-Sentence Formula + Mnemonic ('formula') */
  const formG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, formG);
  T(formG, 0, -190, 'THE EXTENDED-SENTENCE FORMULA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mnemonic banner
  E('rect', { x: -324, y: -158, width: 648, height: 54, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, formG);
  T(formG, 0, -123, '**T**he **V**ery **D**aring **O**wl **R**aced **C**heetahs', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // 7 Formula blocks in two tidy rows (4 on top, 3 on bottom)
  const fBlocks = [
    { x: -242, y: -38, n: '1. TIME',       q: 'When?',     ex: 'Los sábados',     col: ES.sky },
    { x: -81,  y: -38, n: '2. VERB',       q: 'What?',     ex: 'voy al parque',   col: ES.gold },
    { x: 81,   y: -38, n: '3. DETAIL',     q: 'Who/How?',  ex: 'con mis amigos',  col: ES.teal },
    { x: 242,  y: -38, n: '4. OPINION',    q: 'Think?',    ex: 'y me encanta',    col: ES.lilac },
    { x: -206, y: 108, n: '5. REASON',     q: 'Why?',      ex: 'porque es muy…',  col: ES.good },
    { x: 0,    y: 108, n: '6. CONNECTIVE', q: 'Link?',     ex: '; sin embargo,',  col: ES.coral },
    { x: 206,  y: 108, n: '7. CONTRAST',   q: 'Any “but”?', ex: 'no voy cuando…', col: '#FB923C' },
  ].map((b, i) => {
    const bw = i < 4 ? 150 : 192;
    const g = G(formG); tr(g, b.x, b.y);
    E('rect', { x: -bw / 2, y: -56, width: bw, height: 112, rx: 14, fill: '#1E224A', stroke: b.col, 'stroke-width': 3 }, g);
    T(g, 0, -28, b.n, { size: 15, weight: 800, anchor: 'middle', fill: b.col, font: FB });
    T(g, 0, 2, b.q, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(g, 0, 34, b.ex, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });

  /* 3 & 4. Showpiece: Custom SVG 7-Step Extended-Sentence Upgrade Ladder ('ladder1' + 'ladder2') */
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -200, 'LA ESCALERA DE LA FRASE — 7-STEP LADDER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom-to-top 7 rungs (rung 1 at bottom, rung 7 at top)
  const rungSpecs = [
    { step: 1, tag: '1 · verbo',       txt: 'Voy al parque.',            w: 3,  col: '#FDE047' },
    { step: 2, tag: '2 · + tiempo',    txt: 'Los sábados',               w: 5,  col: '#38BDF8' },
    { step: 3, tag: '3 · + detalle',   txt: 'con mis amigos',            w: 8,  col: '#60A5FA' },
    { step: 4, tag: '4 · + opinión',   txt: 'y me encanta',              w: 11, col: '#A882FF' },
    { step: 5, tag: '5 · + razón',     txt: 'porque es muy tranquilo',   w: 15, col: '#2EC4B6' },
    { step: 6, tag: '6 · + conector',  txt: '; sin embargo,',            w: 17, col: '#FB923C' },
    { step: 7, tag: '7 · + contraste', txt: 'no voy cuando llueve.',     w: 21, col: '#56D69B' },
  ];
  const rungs = rungSpecs.map((r, i) => {
    const ry = 186 - i * 58; // bottom (i=0) to top (i=6 -> -162)
    const g = G(ladG); tr(g, 0, ry);
    const maxBar = 315;
    const barW = Math.round((r.w / 21) * maxBar);
    // Left label box
    T(g, -330, -4, r.tag, { size: 17, weight: 800, fill: r.col });
    T(g, -330, 17, r.txt, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    // Animated bar starting at x = -112
    const bar = E('rect', { x: -112, y: -20, width: barW, height: 38, rx: 8, fill: r.col, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    const lbl = T(g, -112 + barW + 10, 6, `${r.w} palabras`, { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
    return { g, bar, lbl, barW, r };
  });
  const ladStamp = esStamp(d.fg, '¡21 PALABRAS!', '#56D69B');

  /* 5. Vary Your Sentence Starts ('variety') */
  const varG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, varG);
  T(varG, 0, -190, 'VARY YOUR SENTENCE STARTS!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -158, width: 644, height: 46, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: ES.bad, 'stroke-width': 2.5 }, varG);
  T(varG, 0, -128, '✗ Stop opening every line with “Mi ciudad…” or “Me gusta…”!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const starters = [
    ['Normalmente…', ES.sky], ['Los fines de semana…', ES.sky], ['Cuando hace buen tiempo…', ES.sky],
    ['En mi opinión…', ES.gold], ['Para mí…', ES.gold], ['Lo bueno es que…', ES.good],
    ['Lo peor es que…', ES.coral], ['Además…', ES.lilac], ['Sin embargo… / Por eso…', ES.teal],
  ].map(([txt, col], i) => {
    const c = i % 3, row = Math.floor(i / 3);
    const sx = -216 + c * 216, sy = -54 + row * 94;
    const g = G(varG); tr(g, sx, sy);
    E('rect', { x: -102, y: -34, width: 204, height: 68, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, 7, txt, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });

  /* 6. Cut the Repetition Makeover ('repetition') */
  const repCmp = esCompare(d.fg,
    { title: '✗ REPETITIVE DRAFT', col: ES.bad, body: 'Mi pueblo es pequeño.\nMi pueblo es tranquilo.\nMi pueblo es bonito.\nMe gusta mi pueblo.\nMe gusta la playa.\n(Never chain y… y… y…!)' },
    { title: '✓ VARIED & POLISHED', col: ES.good, body: '**Mi pueblo es pequeño, bastante tranquilo y muy bonito. Me encanta vivir aquí y lo mejor es que hay una playa preciosa.**\n(bonito → **precioso**!)' },
    { w: 735 });

  /* 7. Worked Market Upgrade ('worked') */
  const wkCard = esCard(d.fg,
    '**WORKED UPGRADE FROM “Hay un mercado.”**\n→ **Cerca de mi casa hay un mercado bastante grande**\n   **donde compro fruta los sábados. Me encanta porque**\n   **es muy animado, aunque a veces hay demasiada gente.**\n\nQuick build (“On Saturdays I go to the market because it is very lively”):\n→ **Los sábados voy al mercado porque es muy animado.**',
    { w: 715, size: 21, tab: 'WORKED UPGRADE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ladder1') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('ladder2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('variety') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('repetition') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(formG, at('formula') + 0.06, end('formula') + 0.2, 775, 385);
  d.pop(ladG, at('ladder1') + 0.06, end('ladder2') + 0.2, 775, 388);
  d.pop(varG, at('variety') + 0.06, end('variety') + 0.2, 775, 385);
  d.pop(repCmp, at('repetition') + 0.06, end('repetition') + 0.2, 780, 375);
  d.pop(wkCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    fBlocks.forEach((b, i) => op(b, P(t, mid('formula', 0.08 + i * 0.10), 0.22, pop)));

    // Animate 7-step ladder across ladder1 (steps 1..4) and ladder2 (steps 5..7)
    rungs.forEach(({ g, bar, lbl, barW }, i) => {
      const t0 = i < 4
        ? mid('ladder1', 0.08 + i * 0.21)
        : mid('ladder2', 0.08 + (i - 4) * 0.26);
      const p = P(t, t0, 0.38, easeOut);
      op(g, clamp(p * 2.5));
      const curW = Math.max(4, barW * p);
      attr(bar, 'width', curW);
      attr(lbl, 'x', -112 + curW + 10);
      op(lbl, clamp((p - 0.35) * 2.5));
    });

    const stOn = t >= mid('ladder2', 0.68) && t <= end('ladder2') + 0.2;
    op(ladStamp, stOn ? 1 : 0);
    if (stOn) { tr(ladStamp, 990, 560, 0.66); ladStamp.set(P(t, mid('ladder2', 0.68), 0.38, linear)); }

    starters.forEach((st, i) => op(st, P(t, mid('variety', 0.06 + i * 0.08), 0.22, pop)));
  };
});
