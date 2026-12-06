/* Scene 1: Regular -ar verbs in the preterite (arverbs).
   Showpieces: Verbo's hablar preterite table ("Only I and he wear hats") +
   Custom SVG Tilde Stress Spotlight (hablo HA-blo vs habló ha-BLÓ mirroring guide.ts),
   plus Lucía's Saturday discovery, three -ar traps (tú -aste no s, nosotros context,
   boot verbs lose boot), reflexives + nevó, and worked examples (bailó, visité a mi abuela,
   escuchaste, nadaron, cociné). */
scene('arverbs', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('sam');

  /* 1. Discovery: Lucía's Saturday ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'LUCÍA’S SATURDAY — SPOT THE -AR ENDINGS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const luciaRows = [
    ['yo (-é):', 'El sábado pasado **visité** Madrid.', ES.gold],
    ['él (-ó):', 'Mi padre **compró** entradas para el museo.', ES.coral],
    ['ellos (-aron):', 'Mis hermanos **escucharon** música.', ES.sky],
    ['tú (-aste):', '¿Y tú? ¿Qué **visitaste** el fin de semana?', ES.teal],
  ].map(([tag, sp, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -322, y: -28, width: 644, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, tag, { size: 19, weight: 800, fill: col, font: FB });
    T(r, -148, 7, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });
  const comproBar = G(discG); tr(comproBar, 0, 186);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, comproBar);
  T(comproBar, 0, 7, '**COM**-pro = I buy (present)   vs   com-**PRÓ** = he / she bought (past)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Regular -AR Verb Table ('endings') */
  const hablarTbl = esVerbTable(d.fg, 'HABLAR (to speak) — REGULAR -AR PRETERITE', [
    { pronoun: 'yo', form: 'hablé', gloss: 'I spoke  (HAT!)', boot: true },
    { pronoun: 'tú', form: 'hablaste', gloss: 'you spoke (no -s!)' },
    { pronoun: 'él / ella', form: 'habló', gloss: 'he / she spoke  (HAT!)', boot: true },
    { pronoun: 'nosotros / -as', form: 'hablamos', gloss: 'we spoke (= present)' },
    { pronoun: 'vosotros / -as', form: 'hablasteis', gloss: 'you all spoke' },
    { pronoun: 'ellos / -as', form: 'hablaron', gloss: 'they spoke' },
  ], { w: 695, stroke: ES.lilac });

  /* 3. Custom SVG Showpiece: Tilde Stress Spotlight — hablo vs habló ('spotlight') */
  const spotG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, spotG);
  T(spotG, 0, -196, 'TILDE STRESS SPOTLIGHT: HABLO vs HABLÓ', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: PRESENT (HA-blo)
  const leftP = G(spotG); tr(leftP, -172, -16);
  E('rect', { x: -158, y: -154, width: 316, height: 296, rx: 16, fill: '#0F2942', stroke: ES.sky, 'stroke-width': 3.5 }, leftP);
  T(leftP, 0, -118, 'PRESENT TENSE', { size: 21, weight: 800, anchor: 'middle', fill: ES.sky });
  const dotL = E('circle', { cx: -52, cy: -80, r: 10, fill: ES.sky }, leftP);
  E('rect', { x: -112, y: -62, width: 120, height: 64, rx: 12, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3.5 }, leftP);
  E('rect', { x: 18, y: -62, width: 96, height: 64, rx: 12, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2.5 }, leftP);
  T(leftP, -52, -19, 'HA', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftP, 66, -19, 'blo', { size: 30, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(leftP, 0, 44, 'hablo', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(leftP, 0, 78, '= I speak', { size: 22, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(leftP, 0, 114, 'Default stress on stem', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right panel: PRETERITE (ha-BLÓ)
  const rightP = G(spotG); tr(rightP, 172, -16);
  E('rect', { x: -158, y: -154, width: 316, height: 296, rx: 16, fill: '#3B1228', stroke: ES.gold, 'stroke-width': 3.5 }, rightP);
  T(rightP, 0, -118, 'PRETERITE (PAST)', { size: 21, weight: 800, anchor: 'middle', fill: ES.gold });
  const beamR = E('ellipse', { cx: 54, cy: -30, rx: 78, ry: 58, fill: glow('#FFE45C') }, rightP);
  const dotR = E('circle', { cx: 54, cy: -80, r: 11, fill: '#FFE45C' }, rightP);
  E('rect', { x: -114, y: -62, width: 96, height: 64, rx: 12, fill: '#1E293B', stroke: '#64748B', 'stroke-width': 2.5 }, rightP);
  E('rect', { x: -6, y: -62, width: 120, height: 64, rx: 12, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 4 }, rightP);
  T(rightP, -66, -19, 'ha', { size: 30, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(rightP, 54, -19, 'BLÓ', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightP, 0, 44, 'habló', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightP, 0, 78, '= he / she spoke', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(rightP, 0, 114, 'Accent pulls stress to end!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bottom stress rule bar
  const ruleBar = G(spotG); tr(ruleBar, 0, 186);
  E('rect', { x: -330, y: -32, width: 660, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, ruleBar);
  T(ruleBar, 0, -4, 'Default rule: words ending in a vowel, **n**, or **s** stress the 2nd-to-last syllable.', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(ruleBar, 0, 21, '**hablé** & **habló** break that rule → accent is spelling, NOT decoration!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  /* 4. Three -AR Watches ('traps') */
  const trapCard = esCard(d.fg,
    '**THREE -AR WATCHES TO REMEMBER:**\n**1. tú = -aste (NO final s!):** **hablaste**, NEVER **hablastes**.\n**2. nosotros = same as present:** **hablamos / cenamos**.\n   **Normalmente cenamos** (present) vs **Anoche cenamos** (past)!\n**3. Boot verbs LOSE the boot:**\n   **pensar → pensé** · **despertarse → me desperté** · **me acosté**',
    { w: 710, size: 22, tab: '3 CLASSIC CHECKS', tabCol: '#B91C1C', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 5. Reflexives + Useful -AR + Snow ('reflexives') */
  const refCard = esCard(d.fg,
    '**REFLEXIVES, CHORES & PAST SNOW**\nPronoun stays in front (actions done to yourself):\n**Me levanté a las siete, me duché y desayuné.**\n**Mi hermano se levantó tarde.**\n\nWeekend verbs: **bailé · nadé · compré · cociné · tomé el MRT**\nWeather (-ar): **El año pasado nevó en Madrid.**',
    { w: 705, size: 22, tab: 'IN ACTION', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — SUBJECT + PERSONAL A**\n“My sister danced at the party”\n**bailar** → stem **bail-** + **-ó** (ella) → **Mi hermana bailó en la fiesta.**\n\n“I visited my grandmother”\n**visitar** → **visité** + **personal a** before a person:\n→ **Visité a mi abuela.**',
    { w: 700, size: 23, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — CHECK ENDINGS & ACCENTS**\nQuestion (tú — no **s**, no accent):\n**¿Escuchaste música en el autobús?**\n\nThey swam (**nadar**, ellos): **nadaron** (no accent)\nI cooked (**cocinar**, yo): **cociné** (accent essential!)',
    { w: 700, size: 23, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('endings') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('spotlight') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('traps') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('reflexives') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(hablarTbl, at('endings') + 0.06, end('endings') + 0.2, 775, 385);
  d.pop(spotG, at('spotlight') + 0.06, end('spotlight') + 0.2, 780, 385);
  d.pop(trapCard, at('traps') + 0.06, end('traps') + 0.2, 775, 375);
  d.pop(refCard, at('reflexives') + 0.06, end('reflexives') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    luciaRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    op(comproBar, P(t, mid('discovery', 0.62), 0.24, pop));

    const pulse = 0.72 + 0.28 * wave(t, 1.1);
    op(beamR, P(t, mid('spotlight', 0.25), 0.3, linear) * pulse);
    tr(dotL, 0, -4 * wave(t, 1.4));
    tr(dotR, 0, -5 * wave(t, 1.0, 0.4));
  };
});
