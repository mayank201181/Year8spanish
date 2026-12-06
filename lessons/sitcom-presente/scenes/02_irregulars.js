/* Scene 2: Key irregular verbs (irregulars).
   Covers the -oy family (ser, estar, ir, dar), 1-syllable zero-accent rule
   (vais, dais, sois, veis + ver), the -go gang (hago, salgo, pongo — only yo is odd!),
   -go + boot (tener, venir), Year 8 chunks (age = tener!), and worked examples. */
scene('irregulars', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('cruz'); d.who('sol');

  /* 1. Discovery: Group by yo endings ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'THE “-GO” GANG (yo)', col: ES.gold, body: 'hacer → **hago**\ntener → **tengo**\nsalir → **salgo**\nvenir → **vengo**\nponer → **pongo**' },
    { title: 'THE “-OY” FAMILY (yo)', col: ES.sky, body: 'ser → **soy**\nestar → **estoy**\nir → **voy**\ndar → **doy**\n\nLearn in families!' },
    { w: 730 });

  /* 2. Showpiece: Custom SVG Family 1 '-oy' Verbs 4-Column Board ('oyfamily') */
  const oyG = G(d.fg);
  E('rect', { x: -358, y: -252, width: 716, height: 504, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, oyG);
  T(oyG, 0, -210, 'FAMILY 1: THE “-OY” VERBS — SOY, ESTOY, VOY, DOY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oyCols = [-166, -34, 98, 230];
  const oyHdrs = [
    ['ser (be)', ES.sky], ['estar (be)', ES.gold], ['ir (go)', ES.teal], ['dar (give)', ES.coral],
  ];
  oyHdrs.forEach(([txt, col], c) => {
    E('rect', { x: oyCols[c] - 60, y: -190, width: 120, height: 38, rx: 8, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, oyG);
    T(oyG, oyCols[c], -165, txt, { size: 17, weight: 800, anchor: 'middle', fill: col });
  });
  const oyRows = [
    ['yo',        '**soy**',   '**estoy**',  '**voy**',  '**doy**',  true],
    ['tú',        'eres',      '**estás**',  'vas',      'das',      false],
    ['él/ella',   'es',        '**está**',   'va',       'da',       false],
    ['nosotros',  'somos',     'estamos',    'vamos',    'damos',    false],
    ['vosotros',  'sois',      '**estáis**', 'vais',     'dais',     false],
    ['ellos/as',  'son',       '**están**',  'van',      'dan',      false],
  ];
  const oyEls = oyRows.map(([pro, s1, s2, s3, s4, isYo], i) => {
    const ry = -118 + i * 54;
    const rg = G(oyG);
    T(rg, -338, ry + 7, pro, { size: 18, weight: 700, fill: isYo ? '#FFE45C' : '#94A3B8', font: FB });
    [s1, s2, s3, s4].forEach((val, c) => {
      E('rect', {
        x: oyCols[c] - 60, y: ry - 20, width: 120, height: 42, rx: 8,
        fill: isYo ? 'rgba(245,183,49,0.22)' : 'rgba(255,255,255,0.05)',
        stroke: isYo ? ES.gold : '#334155', 'stroke-width': isYo ? 2.5 : 1.5,
      }, rg);
      T(rg, oyCols[c], ry + 8, val, { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    });
    return rg;
  });
  T(oyG, 0, 224, '**estar** carries an accent on every form EXCEPT **estoy** and **estamos**!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 3. One-syllable No-Accent Trap + ver ('one_syl') */
  const sylCard = esCard(d.fg,
    '**ONE SYLLABLE = ZERO ACCENTS!**\n**vais** (you all go)  ·  **dais** (you all give)\n**sois** (you all are)  ·  **veis** (you all see)\nNEVER write **vaís, daís, veís**!\n\nAnd **ver** (to see / watch) only keeps **e** in **yo**:\n**veo**, ves, ve, vemos, veis, ven (no accents anywhere!)',
    { w: 700, size: 22, tab: 'TILDE’S ACCENT TRAP', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });
  const zeroStamp = esStamp(d.fg, 'ZERO ACCENTS!', '#F5B731');

  /* 4. Family 2: The '-go' Gang ('gofamily') */
  const goG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, goG);
  T(goG, 0, -190, 'FAMILY 2: THE “-GO” GANG — ONLY YO IS ODD!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const goData = [
    ['hacer (do/make)', 'hago',  'haces · hace · hacemos · hacéis · hacen', ES.gold],
    ['salir (go out)',  'salgo', 'sales · sale · salimos · salís · salen',  ES.teal],
    ['poner (put/set)', 'pongo', 'pones · pone · ponemos · ponéis · ponen', ES.sky],
  ].map(([inf, yo, rest, col], i) => {
    const r = G(goG); tr(r, 0, -104 + i * 96);
    E('rect', { x: -322, y: -36, width: 644, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -6, inf, { size: 19, weight: 800, fill: col });
    E('rect', { x: -84, y: -28, width: 108, height: 34, rx: 8, fill: 'rgba(245,183,49,0.28)', stroke: ES.gold, 'stroke-width': 2 }, r);
    T(r, -30, -5, yo, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, 42, -6, 'ONLY yo is irregular!', { size: 17, weight: 700, fill: ES.good, font: FB });
    T(r, -304, 26, `Regular: ${rest}`, { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });
  T(goG, 0, 196, 'All five other forms follow the normal regular endings!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 5. Family 3: '-go' + Boot: tener & venir ('goboot') */
  const tvG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, tvG);
  T(tvG, 0, -190, 'FAMILY 3: “-GO” + BOOT (e → ie) — TENER & VENIR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tvRows = [
    ['yo (-go!)',     '**tengo**',    '**vengo**',    true],
    ['tú (e→ie)',     't**ie**nes',   'v**ie**nes',   true],
    ['él/ella (e→ie)','t**ie**ne',    'v**ie**ne',    true],
    ['nosotros',      'tenemos',      'venimos',      false],
    ['vosotros',      'tenéis',       'venís',        false],
    ['ellos (e→ie)',  't**ie**nen',   'v**ie**nen',   true],
  ];
  tvRows.forEach(([pro, ten, ven, hi], i) => {
    const ry = -132 + i * 54;
    T(tvG, -325, ry + 7, pro, { size: 18, weight: 700, fill: hi ? '#FFE45C' : '#94A3B8', font: FB });
    [[-60, ten], [185, ven]].forEach(([cx, val]) => {
      E('rect', {
        x: cx - 108, y: ry - 20, width: 216, height: 42, rx: 8,
        fill: hi ? 'rgba(245,183,49,0.18)' : 'rgba(86,214,155,0.14)',
        stroke: hi ? ES.gold : ES.good, 'stroke-width': 2,
      }, tvG);
      T(tvG, cx, ry + 8, val, { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    });
  });
  T(tvG, 0, 206, '**nosotros / vosotros** keep the original stem: **tenemos, tenéis, venimos, venís**!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 6. Recycled Year 8 Chunks ('chunks') */
  const chG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -188, 'HIGH-VALUE YEAR 8 CHUNKS TO RECYCLE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chBoxes = [
    ['Tengo trece años ✓', 'AGE = tener (NEVER soy trece!)', ES.good, -162, -102],
    ['tener que + inf.', 'to have to (tengo que estudiar)', ES.gold, 162, -102],
    ['hace calor / sol', 'weather with hacer', ES.sky, -162, -4],
    ['voy al cine', 'ir a + place (a + el = al!)', ES.teal, 162, -4],
    ['dar un paseo', 'to go for a walk', ES.lilac, -162, 94],
    ['poner la mesa / veo la tele', 'hacer la cama · salir con amigos', ES.coral, 162, 94],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(chG); tr(b, cx, cy);
    E('rect', { x: -152, y: -40, width: 304, height: 80, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -4, sp, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 24, en, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  T(chG, 0, 186, 'Never translate English age literally — always **tengo … años**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 7. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED EXAMPLES — IRREGULARS**\n1. “I go out with friends & we go to the cinema”:\n→ **Salgo con mis amigos y vamos al cine.** (**a + el = al**!)\n\n2. “How old is your brother?” (**tener**, él → **tiene**):\n→ **¿Cuántos años tiene tu hermano?**\n3. **Hago los deberes.** · **Pongo la mesa.**',
    { w: 700, size: 23, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('oyfamily') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('one_syl') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('gofamily') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('goboot') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chunks') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(oyG, at('oyfamily') + 0.06, end('oyfamily') + 0.2, 775, 392);
  d.pop(sylCard, at('one_syl') + 0.06, end('one_syl') + 0.2, 775, 345);
  d.pop(goG, at('gofamily') + 0.06, end('gofamily') + 0.2, 775, 385);
  d.pop(tvG, at('goboot') + 0.06, end('goboot') + 0.2, 775, 385);
  d.pop(chG, at('chunks') + 0.06, end('chunks') + 0.2, 775, 385);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    oyEls.forEach((r, i) => op(r, P(t, mid('oyfamily', 0.04 + i * 0.10), 0.20, pop)));
    const stOn = t >= mid('one_syl', 0.45) && t <= end('one_syl') + 0.2;
    op(zeroStamp, stOn ? 1 : 0);
    if (stOn) { tr(zeroStamp, 775, 580, 0.84); zeroStamp.set(P(t, mid('one_syl', 0.45), 0.36, linear)); }
    goData.forEach((r, i) => op(r, P(t, mid('gofamily', 0.08 + i * 0.20), 0.24, pop)));
    chBoxes.forEach((b, i) => op(b, P(t, mid('chunks', 0.05 + i * 0.11), 0.22, pop)));
  };
});
