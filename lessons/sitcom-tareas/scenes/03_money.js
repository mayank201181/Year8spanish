/* Scene 3: How often & pocket money (money).
   Covers Wei Ling vs Diego discovery, Showpiece 1: Custom SVG Frequency Scale (nunca → siempre),
   nunca double-negative rule, Showpiece 2: Custom SVG Pocket-Money Jar (la paga) with animated
   falling coins + pocket-money phrases, Arjun ($20/wk × 52 = $1,040) vs Priya ($80/mo × 12 = $960)
   yearly comparison, Numbers 20–100 Grid ("Small number + -nta"), Tilde's 21–29 & accent traps,
   and Worked Examples. */
scene('money', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('sol'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: Wei Ling vs Diego ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'WEI LING (ONCE A WEEK)', col: ES.teal, body: 'Paso la aspiradora **una vez**\n**a la semana** y recibo\n**veinte dólares** de paga.\n\n**a la semana** = per week' },
    { title: 'DIEGO (NEVER!)', col: ES.gold, body: 'Yo **nunca** paso la aspiradora,\npero mis padres **me dan**\n**treinta euros al mes**.\n\n**al mes** = per month' },
    { w: 730 });

  /* 2. Showpiece 1: Custom SVG Frequency Scale ('freqscale') */
  const freqG = G(d.fg);
  E('rect', { x: -358, y: -236, width: 716, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, freqG);
  T(freqG, 0, -190, '¿CON QUÉ FRECUENCIA? — FREQUENCY SCALE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scale line + arrow
  T(freqG, -318, -138, 'less often', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });
  T(freqG, 318, -138, 'more often', { size: 16, weight: 700, anchor: 'end', fill: '#86EFAC', font: FB });
  E('line', { x1: -315, y1: -28, x2: 300, y2: -28, stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round' }, freqG);
  E('polygon', { points: '296,-38 320,-28 296,-18', fill: '#FFE45C' }, freqG);

  const fPts = [
    [-295, 'nunca', 'never', -1, '#FF6B6B'],
    [-205, 'de vez en cuando', 'from time to time', 1, '#A882FF'],
    [-112, 'a veces', 'sometimes', -1, '#5AB4E0'],
    [-18,  'a menudo', 'often', 1, '#5AB4E0'],
    [82,   '1× / 2× a la semana', 'los sábados', -1, '#2EC4B6'],
    [186,  'cada día', 'todos los días', 1, '#56D69B'],
    [275,  'siempre', 'always', -1, '#FFE45C'],
  ];
  const fNodes = fPts.map(([px, sp, en, dir, col]) => {
    const n = G(freqG);
    E('line', { x1: px, y1: -28, x2: px, y2: -28 + dir * 32, stroke: col, 'stroke-width': 2.5, opacity: 0.8 }, n);
    E('circle', { cx: px, cy: -28, r: 9, fill: col, stroke: '#121324', 'stroke-width': 3 }, n);
    const ty = dir < 0 ? -92 : 30;
    T(n, px, ty, sp, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(n, px, ty + 20, en, { size: 13.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    return n;
  });

  E('rect', { x: -326, y: 92, width: 652, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES.gold, 'stroke-width': 2.5 }, freqG);
  T(freqG, 0, 128, 'Place frequency at the **START** or the **END** of the sentence:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(freqG, 0, 162, '**Los fines de semana** lavo el coche.  =  Lavo el coche **los fines de semana.**', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(freqG, 0, 190, 'Also: **una vez a la semana** (once)  ·  **dos veces a la semana** (twice)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  /* 3. Nunca Double Negative ('nunca') */
  const nunCmp = esCompare(d.fg,
    { title: '✓ TWO LEGAL SPOTS', col: ES.good, body: 'Before the verb:\n**Nunca cocino.**\n\nAfter with **no** first:\n**No cocino nunca.**\n(Double negative = normal!)' },
    { title: '✗ NEVER ALONE AFTER!', col: ES.bad, body: '✗ **Cocino nunca.**\n\nIf **nunca** comes after\nthe verb, Spanish MUST\nput **no** in front to warn\nthe listener early!' },
    { w: 730 });

  /* 4. Showpiece 2: Custom SVG Pocket-Money Jar ('jar') */
  const jarG = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, jarG);
  T(jarG, 0, -198, 'LA PAGA — POCKET-MONEY JAR', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Custom SVG Glass Jar with animated coins!
  const jarArt = G(jarG); tr(jarArt, -220, 18);
  // Lid
  E('rect', { x: -64, y: -158, width: 128, height: 26, rx: 8, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 3 }, jarArt);
  E('rect', { x: -54, y: -132, width: 108, height: 14, fill: '#92400E' }, jarArt);
  // Glass body
  E('rect', { x: -94, y: -118, width: 188, height: 248, rx: 32, fill: 'rgba(90,180,224,0.18)', stroke: '#BAE6FD', 'stroke-width': 4 }, jarArt);
  // Specular highlight
  E('rect', { x: -78, y: -96, width: 14, height: 196, rx: 7, fill: '#FFFFFF', opacity: 0.2 }, jarArt);
  // Coin pile at bottom of jar
  const coinPos = [
    [-46, 98, '$'], [0, 102, '€'], [46, 98, '$'],
    [-26, 70, '€'], [24, 72, '$'], [-54, 68, '$'], [54, 68, '€'],
    [-36, 40, '$'], [6, 42, '$'], [42, 42, '€'], [-16, 14, '€'], [24, 16, '$'],
  ];
  coinPos.forEach(([cx, cy, sym]) => {
    E('circle', { cx, cy, r: 20, fill: ball('#FFE45C', '#B45309'), stroke: '#78350F', 'stroke-width': 2.5 }, jarArt);
    T(jarArt, cx, cy + 7, sym, { size: 19, weight: 800, anchor: 'middle', fill: '#78350F' });
  });
  // Label taped across middle of jar
  E('rect', { x: -72, y: -42, width: 144, height: 48, rx: 10, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 2.5 }, jarArt);
  T(jarArt, 0, -10, 'LA PAGA', { size: 22, weight: 800, anchor: 'middle', fill: '#92400E' });
  // Animated falling coin!
  const dropCoin = G(jarArt);
  E('circle', { cx: 0, cy: 0, r: 18, fill: ball('#FFE45C', '#B45309'), stroke: '#78350F', 'stroke-width': 2.5 }, dropCoin);
  T(dropCoin, 0, 6, '$', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(jarArt, 0, 162, '¿Cuánto te dan de paga?', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: 5 pocket-money sentence cards
  const jPhrases = [
    ['Recibo veinte dólares a la semana.', 'I get $20 a week', ES.gold],
    ['Gano diez euros cuando lavo el coche.', 'I earn €10…', ES.teal],
    ['Mis padres me dan 50 dólares al mes.', 'me BEFORE verb!', ES.coral],
    ['Mi madre me da…  (one parent!)', 'never drop me!', ES.sky],
    ['Compro ropa y videojuegos · Ahorro.', 'buy / save money', ES.good],
  ];
  jPhrases.forEach(([sp, en, col], i) => {
    const ry = -132 + i * 76;
    E('rect', { x: -96, y: ry - 26, width: 432, height: 64, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, jarG);
    T(jarG, -80, ry + 1, sp, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    T(jarG, -80, ry + 24, en, { size: 14.5, weight: 700, fill: col, font: FB });
  });

  /* 5. Yearly Pocket-Money Maths Check ('mathcheck') */
  const mathG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, mathG);
  T(mathG, 0, -186, 'YEARLY POCKET-MONEY SHOWDOWN!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Arjun bar
  E('rect', { x: -320, y: -136, width: 640, height: 112, rx: 14, fill: '#1E224A', stroke: ES.good, 'stroke-width': 3 }, mathG);
  T(mathG, -298, -96, 'ARJUN: veinte dólares a la semana', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(mathG, -298, -62, '$20 × 52 weeks  =  $1,040 a year!', { size: 22, weight: 800, fill: '#56D69B', font: FB });
  const barA = E('rect', { x: -298, y: -44, width: 580, height: 12, rx: 6, fill: ES.good }, mathG);

  // Priya bar
  E('rect', { x: -320, y: -4, width: 640, height: 112, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, mathG);
  T(mathG, -298, 36, 'PRIYA: ochenta dólares al mes', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(mathG, -298, 70, '$80 × 12 months  =  $960 a year!', { size: 22, weight: 800, fill: '#BAE6FD', font: FB });
  const barP = E('rect', { x: -298, y: 88, width: 535, height: 12, rx: 6, fill: ES.sky }, mathG);

  E('rect', { x: -320, y: 128, width: 640, height: 74, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 3 }, mathG);
  T(mathG, 0, 160, '$1,040 − $960  =  +$80 MORE for Arjun!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mathG, 0, 188, '**Arjun recibe más dinero que Priya.**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  /* 6. Numbers 20–100 Grid ('numbers') */
  const numG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, numG);
  T(numG, 0, -190, 'NUMBERS 20–100 — SMALL NUMBER + -NTA!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tens = [
    ['20', 'veinte', 'breaks pattern!', ES.coral, -222, -110],
    ['30', 'treinta', 'tres → treinta', ES.sky, 0, -110],
    ['40', 'cuarenta', 'cuatro + -nta', ES.sky, 222, -110],
    ['50', 'cincuenta', 'cinco + -nta', ES.teal, -222, -4],
    ['60', 'sesenta', 'seis + -nta', ES.teal, 0, -4],
    ['70', 'setenta', 'siete + -nta', ES.teal, 222, -4],
    ['80', 'ochenta', 'ocho + -nta', ES.lilac, -222, 102],
    ['90', 'noventa', 'nueve + -nta', ES.lilac, 0, 102],
    ['100', 'cien', 'cien dólares!', ES.gold, 222, 102],
  ].map(([n, sp, sub, col, cx, cy]) => {
    const b = G(numG); tr(b, cx, cy);
    E('rect', { x: -102, y: -44, width: 204, height: 88, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, -86, -12, n, { size: 24, weight: 800, fill: col });
    T(b, 86, -10, sp, { size: 23, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    T(b, 0, 26, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });
  E('rect', { x: -324, y: 162, width: 648, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, numG);
  T(numG, 0, 194, 'HOOK: **Small number + -nta** (only **20 veinte** breaks the rule!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. Tilde's 21–29 & Accent Traps ('numtraps') */
  const trapCard = esCard(d.fg,
    '**3 NUMBER SPELLING & ACCENT TRAPS:**\n• **21–29 = ONE WORD:** **veinticinco, veintiocho**\n  Accents on: **veintidós, veintitrés, veintiséis**!\n• **31–99 = THREE WORDS (+ y):** **cuarenta y ocho, noventa y nueve**\n• **uno → un** before masculine nouns:\n  **veintiún dólares** · **treinta y un euros** (keep **ó** in **dólares**!)',
    { w: 710, size: 22, tab: 'TILDE’S ACCENT CHECK', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 8. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED FREQUENCY & POCKET MONEY**\n1. “My parents give me 35 dollars a week”:\n**Mis padres me dan treinta y cinco dólares a la semana.**\n2. 75 in Spanish words → **setenta y cinco**\n3. “I never iron” → **Nunca plancho.** / **No plancho nunca.**\n4. “Twice a week” → **Lavo los platos dos veces a la semana.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('freqscale') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('nunca') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('jar') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('mathcheck') - 0.05, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('numbers') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('numtraps') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(freqG, at('freqscale') + 0.06, end('freqscale') + 0.2, 775, 388);
  d.pop(nunCmp, at('nunca') + 0.06, end('nunca') + 0.2, 780, 375);
  d.pop(jarG, at('jar') + 0.06, end('jar') + 0.2, 775, 388);
  d.pop(mathG, at('mathcheck') + 0.06, end('mathcheck') + 0.2, 775, 385);
  d.pop(numG, at('numbers') + 0.06, end('numbers') + 0.2, 775, 388);
  d.pop(trapCard, at('numtraps') + 0.06, end('numtraps') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    fNodes.forEach((n, i) => op(n, P(t, mid('freqscale', 0.04 + i * 0.09), 0.22, pop)));
    // Animated coin dropping into jar
    const ph = ((t - at('jar')) * 0.65) % 1;
    const cY = lerp(-192, -62, easeIn(clamp(ph < 0 ? 0 : ph)));
    tr(dropCoin, 0, cY);
    op(dropCoin, ph >= 0 && ph < 0.85 ? 1 : 0);

    // Animated yearly money bars
    const pA = P(t, mid('mathcheck', 0.14), 0.7, easeOut);
    const pP = P(t, mid('mathcheck', 0.44), 0.7, easeOut);
    attr(barA, 'width', Math.max(8, 580 * pA));
    attr(barP, 'width', Math.max(8, 535 * pP));

    tens.forEach((b, i) => op(b, P(t, mid('numbers', 0.05 + i * 0.07), 0.20, pop)));
  };
});
