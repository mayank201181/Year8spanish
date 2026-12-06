/* Scene 1: Reflexive verbs: me levanto, me ducho (reflexive).
   Showpiece: Action Out vs Bounces Back animated split SVG diagram (Lavo el coche vs Me lavo),
   3-step reflexive formula, full 6-person levantarse & ducharse esVerbTable,
   10 routine verbs grid, body-part article compare, pronoun placement card, and worked checks. */
scene('reflexive', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('sam');

  /* 1. Showpiece: Action Out vs Bounces Back ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -196, 'NORMAL VERB vs REFLEXIVE VERB', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Action goes OUT (Lavo el coche)
  const leftP = G(discG); tr(leftP, -168, -68);
  E('rect', { x: -162, y: -96, width: 324, height: 192, rx: 16, fill: '#0F2A44', stroke: ES.sky, 'stroke-width': 3 }, leftP);
  T(leftP, 0, -64, 'Lavo el coche.', { size: 23, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // stick person on left
  E('circle', { cx: -92, cy: -16, r: 15, fill: '#FFFFFF', stroke: ES.sky, 'stroke-width': 3 }, leftP);
  E('line', { x1: -92, y1: -1, x2: -92, y2: 38, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, leftP);
  E('line', { x1: -112, y1: 16, x2: -66, y2: 10, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, leftP);
  E('line', { x1: -92, y1: 38, x2: -108, y2: 64, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, leftP);
  E('line', { x1: -92, y1: 38, x2: -76, y2: 64, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, leftP);
  // car on right
  E('rect', { x: 40, y: 2, width: 64, height: 22, rx: 6, fill: '#C7D2FE', stroke: '#FFFFFF', 'stroke-width': 2 }, leftP);
  E('rect', { x: 24, y: 20, width: 100, height: 30, rx: 7, fill: '#93C5FD', stroke: '#FFFFFF', 'stroke-width': 2 }, leftP);
  E('circle', { cx: 46, cy: 52, r: 10, fill: '#1E293B', stroke: '#FFFFFF', 'stroke-width': 2 }, leftP);
  E('circle', { cx: 102, cy: 52, r: 10, fill: '#1E293B', stroke: '#FFFFFF', 'stroke-width': 2 }, leftP);
  const outArr = arrow(leftP, -56, 12, 18, 22, { color: ES.sky, width: 5, head: 14 });
  T(leftP, 0, 84, 'Action goes OUT to the car', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right panel: Action BOUNCES BACK (Me lavo)
  const rightP = G(discG); tr(rightP, 168, -68);
  E('rect', { x: -162, y: -96, width: 324, height: 192, rx: 16, fill: '#3A260D', stroke: ES.gold, 'stroke-width': 3 }, rightP);
  T(rightP, 0, -64, 'Me lavo.', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -32, cy: -16, r: 15, fill: '#FFFFFF', stroke: ES.gold, 'stroke-width': 3 }, rightP);
  E('line', { x1: -32, y1: -1, x2: -32, y2: 38, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, rightP);
  E('line', { x1: -52, y1: 16, x2: -12, y2: 16, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, rightP);
  E('line', { x1: -32, y1: 38, x2: -48, y2: 64, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, rightP);
  E('line', { x1: -32, y1: 38, x2: -16, y2: 64, stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, rightP);
  const loopPath = E('path', { d: 'M-14,-20 C68,-54 80,48 -6,28', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, rightP);
  const loopHead = E('polygon', { points: '-14,26 0,20 -3,34', fill: '#FFE45C' }, rightP);
  T(rightP, 86, 4, 'me', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightP, 0, 84, 'Action BOUNCES BACK to me!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Two more comparison strips at bottom
  const pair1 = G(discG); tr(pair1, 0, 86);
  E('rect', { x: -330, y: -28, width: 660, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: ES.teal, 'stroke-width': 2.5 }, pair1);
  T(pair1, 0, 7, '**Despierto a mi hermano** (wake him)  ↔  **Me despierto** (wake myself up)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const pair2 = G(discG); tr(pair2, 0, 158);
  E('rect', { x: -330, y: -28, width: 660, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: ES.coral, 'stroke-width': 2.5 }, pair2);
  T(pair2, 0, 7, '**Levanto la mano** (raise hand)  ↔  **Me levanto** (raise myself = get up)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Formula: How to Build a Reflexive Verb ('rule') */
  const formG = esFormula(d.fg, 'BUILDING A REFLEXIVE VERB (levantarse · ducharse)', [
    { role: 'STEP 1 · DROP -SE', text: 'levantar-', sub: 'take off -se', col: ES.sky },
    { role: 'STEP 2 · CONJUGATE', text: 'levanto', sub: 'normal ending', col: ES.teal },
    { role: 'STEP 3 · PRONOUN', text: 'me levanto', sub: 'matches person!', col: ES.gold },
  ], { w: 720, stroke: ES.lilac });

  const ruleSub = esCard(d.fg,
    '**Reflexive verb** = an action you do to **yourself** (ends in **-se**).\n**Reflexive pronoun** = myself, yourself, himself/herself, ourselves…\nWithout **me**, **levanto** just means “I lift (something)”!',
    { w: 720, size: 22, stroke: ES.gold, boldFill: '#FFE45C' });

  /* 3. Full 6-Person Table ('table') */
  const levTbl = esVerbTable(d.fg, 'LEVANTARSE (to get up) · DUCHARSE (shower)', [
    { pronoun: 'yo', form: 'me levanto', gloss: 'me ducho', boot: true },
    { pronoun: 'tú', form: 'te levantas', gloss: 'te duchas', boot: true },
    { pronoun: 'él / ella', form: 'se levanta', gloss: 'se ducha', boot: true },
    { pronoun: 'nosotros / -as', form: 'nos levantamos', gloss: 'nos duchamos' },
    { pronoun: 'vosotros / -as', form: 'os levantáis', gloss: 'os ducháis ★' },
    { pronoun: 'ellos / -as', form: 'se levantan', gloss: 'se duchan', boot: true },
  ], { w: 720, stroke: ES.lilac });

  /* 4. Ten Routine Verbs Grid ('vocab') */
  const vocG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, vocG);
  T(vocG, 0, -198, '10 ROUTINE VERBS IN THE YO FORM', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vocList = [
    ['me despierto', 'I wake up (e→ie ★)', ES.gold],
    ['me levanto', 'I get up', ES.sky],
    ['me ducho', 'I have a shower', ES.sky],
    ['me baño', 'I have a bath', ES.sky],
    ['me lavo la cara', 'I wash my face', ES.teal],
    ['me lavo los dientes', 'I brush my teeth', ES.teal],
    ['me visto', 'I get dressed (e→i ★)', ES.gold],
    ['me peino', 'I comb my hair', ES.sky],
    ['me maquillo', 'I put on make-up', ES.sky],
    ['me acuesto', 'I go to bed (o→ue ★)', ES.gold],
  ];
  const vocCells = vocList.map(([sp, en, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = -132 + Math.floor(i / 2) * 76;
    const b = G(vocG); tr(b, cx, cy);
    E('rect', { x: -156, y: -32, width: 312, height: 64, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 21, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });

  /* 5. Body Parts Compare ('bodyparts') */
  const bodyCmp = esCompare(d.fg,
    { title: '✗ DON’T SAY “MIS”', col: ES.bad, body: '**Me lavo mis dientes.**\n**Me lavo mi cara.**\n\nDouble “my” — redundant\nbecause **me** already\nshows whose body part!' },
    { title: '✓ USE THE ARTICLE', col: ES.good, body: '**Me lavo los dientes.**\n**Me lavo la cara.**\n**Me peino el pelo.**\n\nLiterally: “I wash myself\n**the** teeth / **the** face”!' },
    { w: 720 });

  /* 6. Pronoun Position Card ('position') */
  const posCard = esCard(d.fg,
    '**WHERE DOES THE REFLEXIVE PRONOUN GO?**\n**1. Before a conjugated verb:**\n**Me ducho** por la mañana.\n**2. Put “no” BEFORE the pronoun:**\n**No me ducho** por la noche.\n**3. With an infinitive (base “to…” verb) — BOTH work:**\n**Me voy a levantar.**  =  **Voy a levantarme.**',
    { w: 710, size: 23, tab: 'PRONOUN PLACEMENT', tabCol: '#6D28D9', stroke: ES.lilac, boldFill: '#FFE45C' });

  /* 7. Worked Checks ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED CHECKS — MATCH SUBJECT + PRONOUN**\n• We get up at seven → **Nos levantamos a las siete.**\n• I brush my teeth → **Me lavo los dientes.**\n• Tricky **vosotros** (**os** + accent **-áis**):\n**¿Vosotros os ducháis por la mañana o por la noche?**\n• **Ellos** of **ducharse** → **se duchan**.',
    { w: 710, size: 23, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rule') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('bodyparts') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('position') - 0.05, { conf: 'verbo', cast: { verbo: { x: 255, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 390);
  d.pop(formG, at('rule') + 0.06, end('rule') + 0.2, 775, 255);
  d.pop(ruleSub, at('rule') + 0.25, end('rule') + 0.2, 775, 505);
  d.pop(levTbl, at('table') + 0.06, end('table') + 0.2, 775, 390);
  d.pop(vocG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 390);
  d.pop(bodyCmp, at('bodyparts') + 0.06, end('bodyparts') + 0.2, 780, 380);
  d.pop(posCard, at('position') + 0.06, end('position') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    outArr.set(P(t, mid('discovery', 0.14), 0.45, ease));
    const lp = P(t, mid('discovery', 0.34), 0.55, ease);
    loopPath.setAttribute('stroke-dashoffset', (1 - lp).toFixed(4));
    op(loopHead, clamp((lp - 0.78) / 0.22));
    op(pair1, P(t, mid('discovery', 0.48), 0.25, pop));
    op(pair2, P(t, mid('discovery', 0.68), 0.25, pop));
    vocCells.forEach((b, i) => op(b, P(t, mid('vocab', 0.04 + i * 0.075), 0.22, pop)));
  };
});
