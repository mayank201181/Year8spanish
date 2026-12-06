/* Scene 1: The verb ir: voy, vas, va… (ir).
   Covers discovery sentences (al parque vs a la playa), full irregular present
   conjugation table of ir (voy, vas, va, vamos, vais, van) with Latin roots
   (ire + vadere) and VOY-age hook, accent-free one-syllable vais, a + el = al
   contraction lock + zero-article places, ¿Adónde? vs ¿Dónde?, transport
   (en metro / a pie), and worked examples. */
scene('ir', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('sam');

  /* 1. Discovery ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'SPOT THE PATTERN: FOUR SENTENCES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Voy **al** parque.', 'masculine: a + el = al', ES.sky],
    ['¿Vas **a la** playa?', 'feminine: a la stays!', ES.coral],
    ['Mi hermana va **al** centro comercial.', 'masculine: a + el = al', ES.sky],
    ['Vamos **a la** piscina.', 'feminine: a la stays!', ES.coral],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, sp, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, tag, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const dFoot = G(discG); tr(dFoot, 0, 186);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, 'All four come from **ir** (to go) — irregular engine of the near future!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Full ir Verb Table ('table') */
  const tblG = G(d.fg);
  const irTbl = esVerbTable(tblG, 'IR (to go) — PRESENT TENSE', [
    { pronoun: 'yo', form: 'voy', gloss: 'I go (VOY-age! · soy, doy)', boot: true },
    { pronoun: 'tú', form: 'vas', gloss: 'you go (v- + -as)', boot: true },
    { pronoun: 'él / ella / usted', form: 'va', gloss: 'he / she / polite goes', boot: true },
    { pronoun: 'nosotros / -as', form: 'vamos', gloss: 'we go · ¡Vamos! = let’s go!' },
    { pronoun: 'vosotros / -as', form: 'vais', gloss: 'you all go (NO accent!)' },
    { pronoun: 'ellos / -as / uds.', form: 'van', gloss: 'they go (v- + -an)' },
  ], { w: 725, stroke: ES.lilac });
  tr(irTbl, 0, -24);
  const latinChip = chip(tblG, 'Two Latin verbs stitched: ire + vadere (like English go / went!)', { size: 18, h: 40, fill: '#2E1065', stroke: ES.gold, sw: 2.5, color: '#FDE68A', font: FB });
  tr(latinChip, 0, 212);

  /* 3. Accent-Free vais ('vais') */
  const vaisCmp = esCompare(d.fg,
    { title: 'WRONG (NEVER!)', col: ES.bad, body: '**¿Vaís al cine?** ✗\n**¿Váis al cine?** ✗\n\nCompare 2 syllables:\n**habláis** (needs accent)' },
    { title: 'RIGHT: NO ACCENT!', col: ES.good, body: '**¿Vais al cine?** ✓\n\n**vais** = ONE syllable!\nOne-syllable verbs take\nNO written accent!' },
    { w: 720 });
  const vaisStamp = esStamp(d.fg, 'VAIS = NO ACCENT!', '#22C55E');

  /* 4. Contraction a + el = al ('contraction') */
  const alG = G(d.fg);
  const alForm = esFormula(alG, 'CONTRACTION: A + EL = AL (ALWAYS!)', [
    { role: 'TO', text: 'a', sub: 'after ir', col: ES.sky, size: 28 },
    { role: 'MASC. THE', text: 'el', sub: 'parque / cine', col: ES.coral, size: 28 },
    { role: 'SQUASHED!', text: 'al', sub: 'Voy al parque ✓', col: ES.gold, size: 30 },
  ], { w: 710, stroke: ES.gold });
  tr(alForm, 0, -108);
  const alNote = esCard(alG,
    '**NEVER contract:** **a la** playa · **a la** piscina · **a la** biblioteca\n**a los** grandes almacenes · **a las** tiendas\n**NO article** (towns, countries, home):\n**Voy a Madrid.** · **Vamos a España.** · **Voy a casa** (de mi abuela).',
    { w: 710, size: 22, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(alNote, 0, 108);
  const alStamp = esStamp(d.fg, 'NO “A EL” ALLOWED!', '#F5B731');

  /* 5. ¿Adónde? vs ¿Dónde? ('adonde') */
  const adCmp = esCompare(d.fg,
    { title: '¿ADÓNDE? (MOVEMENT)', col: ES.gold, body: 'Means **“to where?”**\n(also **¿A dónde?**)\n\n**¿Adónde vas?**\n— **Voy a la piscina.**\n**¿Adónde vais?**\n— **Vamos al parque.**' },
    { title: '¿DÓNDE? (LOCATION)', col: ES.sky, body: 'Means **“where?”**\n(being somewhere)\n\n**¿Dónde estás?**\n— **Estoy en casa.**\n\nNo movement → **¿Dónde?**' },
    { w: 730 });

  /* 6. Transport ('transport') */
  const trG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, trG);
  T(trG, 0, -174, 'HOW YOU GET THERE: EN + TRANSPORT', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trTiles = [
    ['en autobús', 'by bus', ES.sky, -210, -82],
    ['en metro', 'by MRT / tube', ES.teal, 0, -82],
    ['en coche', 'by car', ES.sky, 210, -82],
    ['en tren', 'by train', ES.lilac, -210, 16],
    ['en bici', 'by bike', ES.lilac, 0, 16],
    ['a pie', 'on foot! (andando)', ES.coral, 210, 16],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(trG); tr(b, cx, cy);
    E('rect', { x: -94, y: -38, width: 188, height: 76, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -4, sp, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 24, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  const sgBar = G(trG); tr(sgBar, 0, 134);
  E('rect', { x: -316, y: -42, width: 632, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, sgBar);
  T(sgBar, 0, -8, 'Singapore MRT = **el metro**: **Voy al colegio en metro.**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgBar, 0, 24, 'Watch the exception: on foot is **a pie** (or **andando**), NOT en pie!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — WHO, WHERE & MOVEMENT**\n1. “My parents go to the market on Saturdays”:\n   **Mis padres van al mercado los sábados.** (**ellos → van · a + el = al**)\n2. “We go to the beach”: **Vamos a la playa.** (fem. **a la**)\n3. Movement question: **¿Adónde va tu hermano los viernes?**\n   — **Va al club de ajedrez.**',
    { w: 710, size: 22, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('vais') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('contraction') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('adonde') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('transport') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.2, 775, 395);
  d.pop(vaisCmp, at('vais') + 0.06, end('vais') + 0.2, 780, 345);
  d.pop(alG, at('contraction') + 0.06, end('contraction') + 0.2, 780, 385);
  d.pop(adCmp, at('adonde') + 0.06, end('adonde') + 0.2, 780, 375);
  d.pop(trG, at('transport') + 0.06, end('transport') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.68), 0.24, pop));

    const vSt = t >= mid('vais', 0.45) && t <= end('vais') + 0.2;
    op(vaisStamp, vSt ? 1 : 0);
    if (vSt) { tr(vaisStamp, 780, 565, 0.78); vaisStamp.set(P(t, mid('vais', 0.45), 0.36, linear)); }

    const aSt = t >= mid('contraction', 0.32) && t <= end('contraction') + 0.2;
    op(alStamp, aSt ? 1 : 0);
    if (aSt) { tr(alStamp, 955, 138, 0.56); alStamp.set(P(t, mid('contraction', 0.32), 0.36, linear)); }

    trTiles.forEach((b, i) => op(b, P(t, mid('transport', 0.05 + i * 0.10), 0.22, pop)));
    op(sgBar, P(t, mid('transport', 0.55), 0.25, pop));
  };
});
