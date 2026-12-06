/* Scene 1: Types of home: ¿Dónde vives? (homes).
   Covers discovery (Lucía, Arjun, Carmen, Diego), Latin noun gender (un vs una),
   all 6 types of home (un piso, un apartamento, una casa, una casa adosada, un chalet, una granja),
   Singapore match (HDB = un piso, condo = una urbanización + el día/el mapa/la mano),
   regular -ir verb vivir table, ¿Dónde vives? punctuation, and worked examples. */
scene('homes', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('tilde'); d.who('sol'); d.who('verbo'); d.who('sam');

  /* 1. Discovery: 4 teenagers ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'SPOT THE PATTERN: FOUR TEENAGERS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const teenRows = [
    ['Lucía:', 'Vivo en **un** piso en Madrid.', 'masculine (-o)', ES.sky],
    ['Arjun:', 'Vivo en **una** casa adosada.', 'feminine (-a)', ES.coral],
    ['Carmen:', 'Vivo en **una** granja.', 'feminine (-a)', ES.coral],
    ['Diego:', 'Vivo en **un** chalet.', 'learn by heart!', ES.gold],
  ].map(([who, sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, who, { size: 21, weight: 800, fill: col });
    T(r, -200, 7, sp, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, tag, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const dFoot = G(discG); tr(dFoot, 0, 186);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, '**Vivo en…** = I live in…   ·   **un / una** = a (matches noun gender!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Noun Gender ('gender') */
  const genCmp = esCompare(d.fg,
    { title: 'MASCULINE → UN', col: ES.sky, body: 'Usually ends in **-o**:\n**un piso** (a flat)\n**un apartamento**\n\nAlso borrowed:\n**un chalet** (French)' },
    { title: 'FEMININE → UNA', col: ES.coral, body: 'Usually ends in **-a**:\n**una casa** (a house)\n**una granja** (a farm)\n\nGrammar label from Latin\n— not literally female!' },
    { w: 730 });

  /* 3. Six Types of Home Grid ('sixhomes') */
  const sixG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, sixG);
  T(sixG, 0, -190, 'SIX TYPES OF HOME — LEARN WITH UN / UNA', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const homesData = [
    ['un piso', 'a flat', ES.sky, -162, -104],
    ['un apartamento', 'small / holiday flat', ES.sky, 162, -104],
    ['una casa', 'a house', ES.coral, -162, -6],
    ['una casa adosada', 'terraced (adj AFTER!)', ES.coral, 162, -6],
    ['un chalet', 'detached house', ES.sky, -162, 92],
    ['una granja', 'a farm (en = ON!)', ES.coral, 162, 92],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(sixG); tr(b, cx, cy);
    E('rect', { x: -150, y: -40, width: 300, height: 80, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -4, sp, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 25, en, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  const enBar = G(sixG); tr(enBar, 0, 184);
  E('rect', { x: -312, y: -28, width: 624, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, enBar);
  T(enBar, 0, 7, '**en** covers in, on & at: **Vivo en una granja** = I live **on** a farm!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Singapore Match + Rule-Breakers ('singapore') */
  const sgCard = esCard(d.fg,
    '**SINGAPORE ↔ SPAIN MATCH**\nHDB flat → **un piso**\nCondo (shared pool & gardens) →\n**un piso en una urbanización**\n\nWatch rule-breakers: **el día**, **el mapa**, **la mano**.\nAlways learn nouns as a pair (**un / una** or **el / la**)!',
    { w: 690, size: 24, tab: 'SOL’S GUIDEBOOK', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5. Showpiece: Regular -IR Verb Table vivir ('vivir') */
  const vivirTbl = esVerbTable(d.fg, 'VIVIR (to live) — REGULAR -IR VERB', [
    { pronoun: 'yo', form: 'vivo', gloss: 'I live (yo optional!)', boot: true },
    { pronoun: 'tú', form: 'vives', gloss: 'you live', boot: true },
    { pronoun: 'él / ella / usted', form: 'vive', gloss: 'he / she / polite lives', boot: true },
    { pronoun: 'nosotros / -as', form: 'vivimos', gloss: 'we live' },
    { pronoun: 'vosotros / -as', form: 'vivís', gloss: 'you all live' },
    { pronoun: 'ellos / -as / uds.', form: 'viven', gloss: 'they live' },
  ], { w: 690, stroke: ES.lilac });

  /* 6. Asking Questions ('questions') */
  const qCard = esCard(d.fg,
    '**ASKING QUESTIONS — NO EXTRA “DO”!**\n**¿Dónde vives?** — Where do you live?\n**¿Vives en una casa o en un piso?**\n**¿Dónde vive tu abuela?** — Where does grandma live?\n\nStatement → Question: **Vives en un piso.** → **¿Vives en un piso?**\nAlways keep upside-down **¿** and the accent on **¿Dónde?**!',
    { w: 700, size: 23, tab: 'TILDE’S PUNCTUATION', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED PRACTICE — CHECK THE SUBJECT!**\nQ: **¿Vives en una casa o en un piso?**\nSwitch **vives** → **vivo**: **Vivo en un piso en Singapur.**\n\nGrandma (she → **vive**): **Mi abuela vive en una granja.**\nDetached house (masc.): **Vivo en un chalet.**',
    { w: 695, size: 24, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gender') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('sixhomes') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('singapore') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vivir') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('questions') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(genCmp, at('gender') + 0.06, end('gender') + 0.2, 780, 375);
  d.pop(sixG, at('sixhomes') + 0.06, end('sixhomes') + 0.2, 775, 385);
  d.pop(sgCard, at('singapore') + 0.06, end('singapore') + 0.2, 775, 375);
  d.pop(vivirTbl, at('vivir') + 0.06, end('vivir') + 0.2, 775, 385);
  d.pop(qCard, at('questions') + 0.06, end('questions') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    teenRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.16), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.65), 0.25, pop));
    homesData.forEach((b, i) => op(b, P(t, mid('sixhomes', 0.05 + i * 0.11), 0.22, pop)));
    op(enBar, P(t, mid('sixhomes', 0.72), 0.25, pop));
  };
});
