/* Scene 3: What other people think (others).
   Showpieces: (1) Custom SVG Gustar Two-Decision Switchboard (¿Quién? le/les +
   ¿Qué? gusta/gustan → A mis padres les gustan los parques), (2) Third-Person
   Verb Table (vivir, pensar e→ie, preferir e→ie, decir irreg., creer reg.),
   a + person formula, 5 family examples, and both worked examples. */
scene('others', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol');

  /* 1. Discovery: 4 contrasting sentences ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'COMPARE: WHO LIKES IT vs WHAT THEY LIKE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['**Me** gusta vivir aquí.', 'I + 1 activity', ES.sky],
    ['A mi madre **le** gusta vivir aquí.', '1 person + 1 activity', ES.teal],
    ['A mis padres **les** gusta vivir aquí.', '2 people + 1 activity!', ES.gold],
    ['A mis padres **les** **gustan** los parques.', '2 people + plural!', ES.coral],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 8, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 8, tag, { size: 16, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });
  E('rect', { x: -322, y: 158, width: 644, height: 54, rx: 12, fill: 'rgba(168,130,255,0.18)', stroke: ES.lilac, 'stroke-width': 2.5 }, discG);
  T(discG, 0, 192, 'Even with 2 parents, **vivir aquí** is 1 activity → stays **gusta**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece #1: Gustar Two-Decision Switchboard ('twodecisions') */
  const decG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, decG);
  T(decG, 0, -200, 'GUSTAR: DOS DECISIONES (TWO SEPARATE DECISIONS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Decision Box: ¿QUIÉN?
  const boxQ = G(decG); tr(boxQ, -165, -44);
  E('rect', { x: -158, y: -120, width: 316, height: 242, rx: 16, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3.5 }, boxQ);
  T(boxQ, 0, -86, '1. ¿QUIÉN? (WHO?)', { size: 20, weight: 800, anchor: 'middle', fill: ES.sky });
  [
    ['(a mí)', 'me', -48],
    ['(a ti)', 'te', -16],
    ['a mi madre / él / ella', 'le', 16],
    ['(a nosotros) / (a vosotros)', 'nos / os', 48],
    ['a mis padres / ellos', 'les', 80],
  ].forEach(([who, pro, y]) => {
    T(boxQ, -142, y, who, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    T(boxQ, 142, y, pro, { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
  });

  // Right Decision Box: ¿QUÉ?
  const boxW = G(decG); tr(boxW, 165, -44);
  E('rect', { x: -158, y: -120, width: 316, height: 242, rx: 16, fill: '#1E224A', stroke: ES.gold, 'stroke-width': 3.5 }, boxW);
  T(boxW, 0, -86, '2. ¿QUÉ? (WHAT?)', { size: 20, weight: 800, anchor: 'middle', fill: ES.gold });
  E('rect', { x: -140, y: -62, width: 280, height: 74, rx: 12, fill: 'rgba(90,180,224,0.16)', stroke: ES.sky, 'stroke-width': 2 }, boxW);
  T(boxW, 0, -32, '1 thing / infinitive', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(boxW, 0, -2, '→ gusta / encanta', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -140, y: 26, width: 280, height: 74, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2 }, boxW);
  T(boxW, 0, 56, 'plural noun (los parques)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(boxW, 0, 86, '→ gustan / encantan', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated arrows converging to final sentence
  const arL = arrow(decG, -150, 82, -52, 148, { color: ES.sky, width: 4.5, head: 14 });
  const arR = arrow(decG, 150, 82, 52, 148, { color: ES.gold, width: 4.5, head: 14 });

  const outBar = G(decG); tr(outBar, 0, 184);
  E('rect', { x: -322, y: -34, width: 644, height: 68, rx: 14, fill: '#0F172A', stroke: ES.good, 'stroke-width': 3 }, outBar);
  T(outBar, -296, 8, 'A mis padres', { size: 23, weight: 700, fill: '#FFFFFF' });
  E('rect', { x: -110, y: -22, width: 62, height: 44, rx: 8, fill: ES.sky }, outBar);
  T(outBar, -79, 8, 'les', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('rect', { x: -32, y: -22, width: 112, height: 44, rx: 8, fill: ES.gold }, outBar);
  T(outBar, 24, 8, 'gustan', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(outBar, 96, 8, 'los parques.', { size: 23, weight: 700, fill: '#FFFFFF' });

  /* 3. A + Person + Negative Formula ('aperson') */
  const apG = G(d.fg);
  const apForm = esFormula(apG, 'ALWAYS NAME THE PERSON WITH “A”!', [
    { role: 'MARKER', text: 'A + person', sub: 'A mi madre', col: ES.coral, size: 20 },
    { role: 'NEGATIVE', text: '(no)', sub: 'before le/les!', col: ES.sky, size: 22 },
    { role: 'WHO?', text: 'le / les', sub: '1 / several', col: ES.gold, size: 22 },
    { role: 'WHAT?', text: 'gusta(n)', sub: '1 / plural', col: ES.good, size: 21 },
  ], { w: 720, stroke: ES.coral });
  tr(apForm, 0, -104);
  const apCard = esCard(apG,
    '• **A mi madre le gusta el campo.** (✗ never drop **a**!)\n• **A mi hermano le gustan los parques.**\n• **A mis abuelos les gusta vivir en el campo.**\n• **A mi hermano no le gusta nada.** (**no** before **le / les**!)\n• Contrast: **A mí me encanta, pero a mi hermana no le gusta.**',
    { w: 720, size: 20, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(apCard, 0, 118);

  /* 4. Showpiece #2: Third-Person Verb Spotlight ('thirdperson') */
  const tpTbl = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, tpTbl);
  T(tpTbl, 0, -162, 'TOOL 2: 3RD-PERSON VERBS (ÉL / ELLA · ELLOS / ELLAS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tpTbl, -326, -124, 'INFINITIVE', { size: 15, weight: 800, fill: '#94A3B8', font: FB });
  T(tpTbl, -102, -124, 'ÉL / ELLA · ELLOS / ELLAS', { size: 15, weight: 800, fill: ES.sky, font: FB });
  T(tpTbl, 326, -124, 'MEANING / NOTE', { size: 15, weight: 800, anchor: 'end', fill: ES.gold, font: FB });
  [
    ['vivir (reg. -ir)', 'vive · viven', 'lives · live', false],
    ['pensar (e→ie)', 'piensa · piensan', 'thinks (pensamos)', true],
    ['preferir (e→ie)', 'prefiere · prefieren', 'prefers (preferimos)', true],
    ['decir (irreg.)', 'dice · dicen', 'says · say', true],
    ['creer (reg. -er)', 'cree · creen', 'believes · believe', false],
  ].forEach(([inf, form, gloss, boot], i) => {
    const ry = -84 + i * 62;
    if (boot) E('rect', { x: -334, y: ry - 26, width: 668, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: 'rgba(245,183,49,0.35)', 'stroke-width': 1.5 }, tpTbl);
    else E('rect', { x: -334, y: ry - 26, width: 668, height: 52, rx: 12, fill: 'rgba(255,255,255,0.04)' }, tpTbl);
    T(tpTbl, -320, ry + 7, inf, { size: 19, weight: 700, fill: '#CBD5E1', font: FB });
    T(tpTbl, -102, ry + 7, form, { size: 22, weight: 800, fill: boot ? '#FFE45C' : '#FFFFFF' });
    T(tpTbl, 320, ry + 7, gloss, { size: 18, weight: 700, anchor: 'end', fill: boot ? '#FDE68A' : '#CBD5E1', font: FB });
  });

  /* 5. Live Family Examples ('examples') */
  const exCard = esCard(d.fg,
    '**REPORTING WHAT OTHERS THINK — KEEP QUE!**\n• Mis abuelos **viven** en un pueblo en la montaña.\n• Mi hermano **piensa que** mi barrio es aburrido.\n• Mi amiga Wei Ling **dice que** su barrio es muy seguro.\n• Mi madre **prefiere** vivir en la costa.\n• Mis padres **creen que** el centro es peligroso.',
    { w: 715, size: 21, tab: 'IN ACTION', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — LE OR LES? GUSTA OR GUSTAN?**\n“My parents love the coast.”\n• Who? **Mis padres** (several) → **A mis padres les…**\n• What? **la costa** (singular) → **encanta**\n→ **A mis padres les encanta la costa.**\nYour turn (“My sister likes living here”) → **A mi hermana le gusta vivir aquí.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — REPORTING OPINIONS**\n“My brother thinks that the village is boring, but he prefers to live there.”\n• **pensar** (e→ie) + **que**: **Mi hermano piensa que el pueblo es aburrido,**\n• **preferir** (e→ie) + infinitive: **pero prefiere vivir allí.**\n\nYour turn (**ellos** of **preferir**) → **prefieren**!',
    { w: 715, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('twodecisions') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('aperson') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('thirdperson') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('examples') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(decG, at('twodecisions') + 0.06, end('twodecisions') + 0.2, 775, 385);
  d.pop(apG, at('aperson') + 0.06, end('aperson') + 0.2, 780, 382);
  d.pop(tpTbl, at('thirdperson') + 0.06, end('thirdperson') + 0.2, 775, 380);
  d.pop(exCard, at('examples') + 0.06, end('examples') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.17), 0.22, pop)));
    op(boxQ, P(t, mid('twodecisions', 0.14), 0.28, pop));
    op(boxW, P(t, mid('twodecisions', 0.48), 0.28, pop));
    arL.set(P(t, mid('twodecisions', 0.62), 0.30, linear));
    arR.set(P(t, mid('twodecisions', 0.66), 0.30, linear));
    op(outBar, P(t, mid('twodecisions', 0.72), 0.28, pop));
  };
});
