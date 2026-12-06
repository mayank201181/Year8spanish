/* Scene 1: Four weather families (families).
   Showpieces: Custom SVG 8-Symbol Weather Grid grouped into 4 verb families,
   weather verb stem-change table, "Feel it, see it, it's there, it falls" split,
   hace mucho calor ✓ vs hace muy calor ✗ Trap Stamp, Hace calor vs Tengo calor,
   and Worked Examples 1 & 2. */
scene('families', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  /* Helper: cute crisp weather symbol icons drawn around (0,0) */
  const drawIcon = (parent, kind) => {
    const g = G(parent);
    if (kind === 'sun') {
      E('circle', { r: 16, fill: '#FDE047', stroke: '#B45309', 'stroke-width': 2.5 }, g);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        E('line', { x1: (Math.cos(a) * 21).toFixed(1), y1: (Math.sin(a) * 21).toFixed(1), x2: (Math.cos(a) * 29).toFixed(1), y2: (Math.sin(a) * 29).toFixed(1), stroke: '#F59E0B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
      }
    } else if (kind === 'cloud') {
      E('path', { d: 'M-22,10 a11,11 0 0 1 3,-19 a14,14 0 0 1 25,-3 a11,11 0 0 1 16,11 a8,8 0 0 1 -3,11 Z', fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 2.5 }, g);
    } else if (kind === 'rain') {
      E('path', { d: 'M-22,4 a11,11 0 0 1 3,-19 a14,14 0 0 1 25,-3 a11,11 0 0 1 16,11 a8,8 0 0 1 -3,11 Z', fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2.5 }, g);
      [-11, 0, 11].forEach(rx => E('line', { x1: rx, y1: 11, x2: rx - 4, y2: 22, stroke: '#38BDF8', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g));
    } else if (kind === 'snow') {
      E('path', { d: 'M-22,4 a11,11 0 0 1 3,-19 a14,14 0 0 1 25,-3 a11,11 0 0 1 16,11 a8,8 0 0 1 -3,11 Z', fill: '#E0F2FE', stroke: '#334155', 'stroke-width': 2.5 }, g);
      [-10, 10].forEach(sx => {
        E('line', { x1: sx, y1: 11, x2: sx, y2: 23, stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
        E('line', { x1: sx - 5, y1: 14, x2: sx + 5, y2: 20, stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
        E('line', { x1: sx - 5, y1: 20, x2: sx + 5, y2: 14, stroke: '#7DD3FC', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
      });
    } else if (kind === 'wind') {
      E('path', { d: 'M-26,-8 H6 a7,7 0 1 0 -7,-7 M-26,3 H18 a7,7 0 1 1 -7,7 M-26,14 H-2', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, g);
    } else if (kind === 'storm') {
      E('path', { d: 'M-22,3 a11,11 0 0 1 3,-19 a14,14 0 0 1 25,-3 a11,11 0 0 1 16,11 a8,8 0 0 1 -3,11 Z', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, g);
      E('path', { d: 'M3,4 L-7,17 H1 L-4,29 L11,13 H3 L7,4 Z', fill: '#FDE047', stroke: '#B45309', 'stroke-width': 1.5 }, g);
    } else if (kind === 'fog') {
      [-10, 0, 10].forEach((fy, k) => E('line', { x1: -24 + k * 4, y1: fy, x2: 24 - (k % 2) * 5, y2: fy, stroke: '#CBD5E1', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, g));
    } else if (kind === 'hot') {
      E('rect', { x: -6, y: -25, width: 12, height: 34, rx: 6, fill: '#FFFFFF', stroke: '#334155', 'stroke-width': 2.5 }, g);
      E('rect', { x: -3, y: -17, width: 6, height: 26, fill: '#EF4444' }, g);
      E('circle', { cy: 14, r: 10, fill: '#EF4444', stroke: '#334155', 'stroke-width': 2.5 }, g);
    }
    return g;
  };

  /* 1. Showpiece: 8-Symbol Weather Grid sorted into 4 Families ('discovery') */
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -192, '¿QUÉ TIEMPO HACE? — 4 WEATHER FAMILIES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tiles = [
    ['sun',   'hace sol',     '(hacer)', ES.gold],
    ['cloud', 'está nublado', '(estar)', ES.sky],
    ['rain',  'llueve',       '(llover)', ES.lilac],
    ['snow',  'nieva',        '(nevar)', ES.lilac],
    ['wind',  'hace viento',  '(hacer)', ES.gold],
    ['storm', 'hay tormenta', '(haber)', ES.teal],
    ['fog',   'hay niebla',   '(haber)', ES.teal],
    ['hot',   'hace calor',   '(hacer)', ES.gold],
  ].map(([ico, sp, fam, col], i) => {
    const cx = -246 + (i % 4) * 164, cy = -72 + Math.floor(i / 4) * 182;
    const g = G(gridG); tr(g, cx, cy);
    E('rect', { x: -74, y: -76, width: 148, height: 156, rx: 16, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, g);
    const ic = drawIcon(g, ico); tr(ic, 0, -24);
    T(g, 0, 36, sp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 62, fam, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return g;
  });

  /* 2. Family 1: hace + noun ('hace') */
  const haceTable = esVerbTable(d.fg, 'FAMILY 1 · HACE + NOUN (FROM HACER = TO MAKE)', [
    { pronoun: 'hace calor',        form: 'it’s hot',       gloss: 'makes heat', boot: true },
    { pronoun: 'hace frío',         form: 'it’s cold',      gloss: 'makes cold' },
    { pronoun: 'hace sol',          form: 'it’s sunny',     gloss: 'makes sun' },
    { pronoun: 'hace viento',       form: 'it’s windy',     gloss: 'makes wind' },
    { pronoun: 'hace fresco',       form: 'cool / chilly',  gloss: 'fresh air' },
    { pronoun: 'buen / mal tiempo', form: 'nice / bad',     gloss: 'buen / mal = adj.' },
  ], { w: 710, stroke: ES.gold });

  /* 3. Family 2: Standalone weather verbs ('verbs') */
  const verbTable = esVerbTable(d.fg, 'FAMILY 2 · WEATHER VERBS (3RD PERSON SINGULAR)', [
    { pronoun: 'llover (o→ue)', form: 'llueve',         gloss: 'it rains', boot: true },
    { pronoun: 'nevar (e→ie)',  form: 'nieva',          gloss: 'it snows', boot: true },
    { pronoun: 'tronar (o→ue)', form: 'truena',         gloss: 'it thunders', boot: true },
    { pronoun: 'right now:',    form: 'está lloviendo', gloss: 'raining now' },
    { pronoun: 'right now:',    form: 'está nevando',   gloss: 'snowing now' },
  ], { w: 700, stroke: ES.lilac });

  /* 4. Families 3 & 4 + Mnemonic Banner ('estahay') */
  const ehG = G(d.fg);
  const ehCmp = esCompare(ehG,
    { title: '3 · ESTÁ + ADJECTIVE', col: ES.sky, body: 'How the sky looks:\n\n**está nublado** (cloudy)\n**está despejado** (clear)' },
    { title: '4 · HAY + NOUN', col: ES.teal, body: 'Something is there (“eye”):\n\n**hay tormenta** (storm)\n**hay niebla** (fog) · **hay nubes**' },
    { w: 720 });
  tr(ehCmp, 0, -45);
  const hookChip = chip(ehG, 'HOOK: Feel it (hace) · See it (está) · It’s there (hay) · It falls (llueve)', {
    size: 19, fill: '#1E293B', stroke: ES.gold, sw: 3, color: '#FFE45C',
  });
  tr(hookChip, 0, 155);

  /* 5. Showpiece: MUCHO vs MUY + Trap Stamp ('muchomuy') */
  const mmG = G(d.fg);
  const mmCmp = esCompare(mmG,
    { title: '✗ NEVER MUY + NOUN!', col: ES.bad, body: '**hace muy calor** ✗\n**hace muy frío** ✗\n**hace muy viento** ✗\n\n(**calor, frío, viento** = NOUNS!)' },
    { title: '✓ MUCHO vs MUY RULE', col: ES.good, body: '**hace mucho calor / frío / viento**\n**hay mucha niebla / muchas nubes**\n**llueve mucho** (verb + mucho)\n**está muy nublado · muy buen tiempo**' },
    { w: 730 });
  tr(mmCmp, 0, -40);
  const muchoStamp = esStamp(d.fg, '¡MUCHO CALOR!', '#22C55E');

  /* 6. Weather vs Feeling ('feeling') */
  const feelCmp = esCompare(d.fg,
    { title: 'WEATHER vs FEELING', col: ES.gold, body: '**Hace calor** = weather is hot ✓\n**Tengo calor** = I feel hot ✓\n\n**Hoy hace frío** ✓\n**Está nublado** ✓' },
    { title: 'NEVER SAY THESE!', col: ES.bad, body: '**Estoy calor / Soy calor** ✗\n**Es frío hoy** ✗\n**Hace nublado** ✗\n\nUse **tener** for YOUR feelings!' },
    { w: 720 });

  /* 7. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — PICK THE RIGHT FAMILY**\n“It’s very cold and foggy.”\n1. Cold (feel it) → **hace frío**\n2. “Very” + noun → **hace mucho frío** (NOT **muy**!)\n3. Foggy (there is) → **hay niebla**\n→ **Hace mucho frío y hay niebla.**   |   Very hot → **Hace mucho calor.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 8. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — DESCRIBE THE SKY**\n“It’s cloudy but it isn’t raining.”\n1. Cloudy (sky looks) → **está nublado**\n2. Negative **no** before verb → **no llueve**\n→ **Está nublado, pero no llueve.**   |   Snow & wind → **Nieva y hace viento.**\nSingapore: **Hoy en Singapur hace mucho calor y llueve por la tarde.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hace') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('estahay') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('muchomuy') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('feeling') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(gridG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(haceTable, at('hace') + 0.06, end('hace') + 0.2, 775, 380);
  d.pop(verbTable, at('verbs') + 0.06, end('verbs') + 0.2, 775, 380);
  d.pop(ehG, at('estahay') + 0.06, end('estahay') + 0.2, 775, 385);
  d.pop(mmG, at('muchomuy') + 0.06, end('muchomuy') + 0.2, 780, 350);
  d.pop(feelCmp, at('feeling') + 0.06, end('feeling') + 0.2, 775, 380);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    tiles.forEach((tile, i) => op(tile, P(t, mid('discovery', 0.06 + i * 0.09), 0.22, pop)));
    const stOn = t >= mid('muchomuy', 0.35) && t <= end('muchomuy') + 0.2;
    op(muchoStamp, stOn ? 1 : 0);
    if (stOn) { tr(muchoStamp, 780, 585, 0.85); muchoStamp.set(P(t, mid('muchomuy', 0.35), 0.38, linear)); }
  };
});
