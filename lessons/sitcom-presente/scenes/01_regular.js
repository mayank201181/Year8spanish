/* Scene 1: Regular -ar, -er, -ir verbs (regular).
   Showpiece: Custom SVG 3-Column -ar / -er / -ir Ending Table highlighting the
   ONLY two shaded rows (nosotros & vosotros) where -er and -ir differ.
   Also covers Lucía's discovery email, 3-step stem+ending formula, vosotros accents
   vs hablo/habló, dropping subject pronouns (usted/ustedes), Year 8 regulars, and worked practice. */
scene('regular', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('sam');

  /* 1. Discovery: Lucía's Madrid Email ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'LUCÍA’S EMAIL FROM MADRID — SPOT THE PATTERN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pairs = [
    ['viv- (live)', '**vivo** en un piso  ·  mi abuela **vive** en Sevilla', ES.good],
    ['habl- (speak)', '**hablo** español  ·  mis padres **hablan** catalán', ES.sky],
    ['com- (eat)', '**como** en casa  ·  los domingos **comemos** paella', ES.gold],
  ].map(([stem, ex, col], i) => {
    const r = G(discG); tr(r, 0, -104 + i * 96);
    E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, -4, `STEM: ${stem}`, { size: 20, weight: 800, fill: col });
    T(r, -302, 26, ex, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });
  const dFoot = G(discG); tr(dFoot, 0, 184);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, '**STEM** = unchanged meaning   ·   **ENDING** = who does the action (**-o** = I)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. 3-Step Formula ('steps') */
  const stepG = G(d.fg);
  const f3 = esFormula(stepG, '3 STEPS TO BUILD ANY REGULAR PRESENT VERB', [
    { role: '1. INFINITIVE', text: 'hablar', sub: '-ar · -er · -ir', col: ES.sky, size: 24 },
    { role: '2. CHOP TO STEM', text: 'habl-', sub: 'carries meaning', col: ES.gold, size: 24 },
    { role: '3. ADD ENDING', text: 'hablo', sub: 'shows WHO!', col: ES.good, size: 24 },
  ], { w: 710, stroke: ES.gold });
  tr(f3, 0, -86);
  const meanCard = esCard(stepG,
    'One Spanish present form covers **three** English ones:\n**hablo** = I speak  ·  I am speaking  ·  I do speak',
    { w: 710, size: 24, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(meanCard, 0, 118);

  /* 3. Showpiece: Custom SVG 3-Column -ar / -er / -ir Ending Table ('table') */
  const tblG = G(d.fg);
  E('rect', { x: -358, y: -255, width: 716, height: 510, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -214, 'REGULAR PRESENT ENDINGS: -AR · -ER · -IR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Column headers
  const colsX = [-122, 60, 242];
  const hdrs = [
    ['hablar → habl-', '#4F46E5', '#C7D2FE'],
    ['comer → com-', '#B45309', '#FDE68A'],
    ['vivir → viv-', '#15803D', '#BBF7D0'],
  ];
  hdrs.forEach(([txt, bd, bg], c) => {
    E('rect', { x: colsX[c] - 84, y: -194, width: 168, height: 42, rx: 10, fill: bg, stroke: bd, 'stroke-width': 2.5 }, tblG);
    T(tblG, colsX[c], -166, txt, { size: 19, weight: 800, anchor: 'middle', fill: '#1E293B' });
  });

  const rowsData = [
    ['yo',        'habl**o**',    'com**o**',    'viv**o**',    false],
    ['tú',        'habl**as**',   'com**es**',   'viv**es**',   false],
    ['él / ella', 'habl**a**',    'com**e**',    'viv**e**',    false],
    ['nosotros',  'habl**amos**', 'com**emos**', 'viv**imos**', true],
    ['vosotros',  'habl**áis**',  'com**éis**',  'viv**ís**',   true],
    ['ellos/as',  'habl**an**',   'com**en**',   'viv**en**',   false],
  ];
  const rowEls = rowsData.map(([pro, ar, er, ir, split], i) => {
    const ry = -118 + i * 54;
    const rg = G(tblG);
    T(rg, -338, ry + 7, pro, { size: 19, weight: 700, fill: split ? '#FFE45C' : '#CBD5E1', font: FB });
    [ar, er, ir].forEach((val, c) => {
      const hi = split && c > 0;
      E('rect', {
        x: colsX[c] - 84, y: ry - 20, width: 168, height: 44, rx: 8,
        fill: hi ? 'rgba(255,107,107,0.28)' : 'rgba(255,255,255,0.06)',
        stroke: hi ? ES.coral : '#334155', 'stroke-width': hi ? 3 : 1.5,
      }, rg);
      T(rg, colsX[c], ry + 8, val, { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    });
    return rg;
  });
  const splitNote = G(tblG); tr(splitNote, 0, 224);
  E('rect', { x: -332, y: -22, width: 664, height: 44, rx: 10, fill: 'rgba(255,107,107,0.22)', stroke: ES.coral, 'stroke-width': 2 }, splitNote);
  T(splitNote, 0, 6, '**-er** & **-ir** share **4 of 6** endings — shaded rows are the ONLY split!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Accents Compare ('accents') */
  const accCmp = esCompare(d.fg,
    { title: 'VOSOTROS → ALWAYS ACCENT!', col: ES.gold, body: '**habláis** (-ar)\n**coméis** (-er)\n**vivís** (-ir)\n\nEvery regular **vosotros**\nform carries an accent!' },
    { title: 'YO → NEVER AN ACCENT!', col: ES.coral, body: '**hablo** = I speak ✓\n(present tense — NO accent)\n\n**habló** = he spoke ✗\n(preterite — different tense!)' },
    { w: 730 });

  /* 5. Dropping Subject Pronouns + usted/ustedes ('pronouns') */
  const proCard = esCard(d.fg,
    '**DROP SUBJECT PRONOUNS (yo, tú, él…)**\nThe ending already says who:\n**Vivo en Singapur.** (more natural than **Yo vivo…**)\nKeep pronouns for contrast:\n**Yo limpio la cocina y tú limpias el baño.**\n\nPolite **usted** → **él/ella** form (**¿Usted vive aquí?**)\nPlural **ustedes** → **ellos** form (**¿Ustedes hablan inglés?**)',
    { w: 705, size: 22, tab: 'SOL’S TIP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 6. Year 8 Regular Verbs Grid ('vocab') */
  const vocG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, vocG);
  T(vocG, 0, -188, 'EVERYDAY YEAR 8 REGULAR VERBS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vCols = [
    ['-AR VERBS', ES.sky, ['hablar (speak)', 'escuchar (listen)', 'ayudar (help)', 'limpiar (clean)', 'cocinar (cook)', 'estudiar (study)', 'trabajar (work)']],
    ['-ER VERBS', ES.gold, ['comer (eat)', 'beber (drink)', 'leer (read)', 'aprender (learn)', 'correr (run)', 'comprender', 'vender (sell)']],
    ['-IR VERBS', ES.good, ['vivir (live)', 'escribir (write)', 'compartir (share)', 'abrir (open)', 'subir (go up)', 'recibir (receive)', 'asistir a (attend)']],
  ];
  vCols.forEach(([title, col, list], c) => {
    const bx = -224 + c * 224;
    E('rect', { x: bx - 102, y: -158, width: 204, height: 366, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, vocG);
    T(vocG, bx, -124, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    list.forEach((item, k) => T(vocG, bx, -84 + k * 44, item, { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — REGULAR VERBS**\n1. “My sister and I share a bedroom” (**compartir**, nosotros):\n→ **Mi hermana y yo compartimos un dormitorio.**\n\n2. “They live in a flat” (**vivir**, ellos) → **Viven en un piso.**\n3. **¿Leéis mucho en casa?** → Do you (plural) read a lot?\n4. **vosotros** of **escribir** → **escribís** (accent on **í**!)',
    { w: 705, size: 22, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('steps') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('accents') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('pronouns') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(stepG, at('steps') + 0.06, end('steps') + 0.2, 775, 380);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.2, 775, 395);
  d.pop(accCmp, at('accents') + 0.06, end('accents') + 0.2, 780, 375);
  d.pop(proCard, at('pronouns') + 0.06, end('pronouns') + 0.2, 775, 380);
  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    pairs.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.18), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.65), 0.25, pop));
    rowEls.forEach((r, i) => op(r, P(t, mid('table', 0.04 + i * 0.09), 0.20, pop)));
    op(splitNote, P(t, mid('table', 0.62), 0.25, pop));
  };
});
