/* Scene 5: Reflexive verbs in the present (reflexives).
   Showpieces: Custom SVG Action OUT vs Bounce BACK Diagram, esVerbTable for levantarse,
   Reflexive + Boot double-duty board, Custom SVG Pronoun Placement Formula
   (before conjugated verb vs before/glued to infinitive), preposition & subject-match
   rule, body-parts alert (los dientes, NOT mis dientes!), and worked examples. */
scene('reflexives', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('cruz'); d.who('tilde'); d.who('sol');

  /* 1. Showpiece: Action OUT vs Bounce BACK ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'ACTION GOES OUT  vs  ACTION BOUNCES BACK!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rPairs = [
    ['Lavo el coche.  →', 'I wash the car', '**Me** lavo.  ↩', 'I wash myself'],
    ['Llamo a mi abuela.  →', 'I call grandma', '**Me** llamo Diego.  ↩', 'I call myself Diego'],
    ['Acuesto a mi hermana.  →', 'I put sister to bed', '**Me** acuesto.  ↩', 'I go to bed'],
  ].map(([lSp, lEn, rSp, rEn], i) => {
    const r = G(discG); tr(r, 0, -104 + i * 96);
    // Left box: OUT
    E('rect', { x: -330, y: -36, width: 316, height: 74, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: ES.sky, 'stroke-width': 2.5 }, r);
    T(r, -172, -6, lSp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, -172, 22, lEn, { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    // Right box: BACK
    E('rect', { x: 14, y: -36, width: 316, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, r);
    T(r, 172, -6, rSp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 172, 22, rEn, { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
    return r;
  });
  T(discG, 0, 196, '**me** = myself — without it, **lavo** just means “I wash (something)”!', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* 2. Reflexive Pronouns Table ('table') */
  const refTbl = esVerbTable(d.fg, 'LEVANTARSE (to get up) — CHOP -SE + ADD PRONOUN', [
    { pronoun: 'yo',        form: 'me levanto',     gloss: 'I get (myself) up', boot: true },
    { pronoun: 'tú',        form: 'te levantas',    gloss: 'you get up',        boot: true },
    { pronoun: 'él / ella', form: 'se levanta',     gloss: 'he / she gets up',  boot: true },
    { pronoun: 'nosotros',  form: 'nos levantamos', gloss: 'we get up' },
    { pronoun: 'vosotros',  form: 'os levantáis',   gloss: 'you all get up' },
    { pronoun: 'ellos/as',  form: 'se levantan',    gloss: 'they get up',       boot: true },
  ], { w: 700, stroke: ES.lilac });

  /* 3. Reflexive + Boot Double Duty ('double') */
  const dblCard = esCard(d.fg,
    '**REFLEXIVE + BOOT = DOUBLE DUTY!**\nChange the **pronoun** AND the **stem** inside the boot:\n\n• **acostarse** (o → ue): **me acuesto**, se acuestan · **nos acostamos**\n• **despertarse** (e → ie): **me despierto**, te despiertas\n• **vestirse** (e → i): **me visto**, se visten · **nos vestimos**',
    { w: 705, size: 22, tab: 'BOOT + REFLEXIVE', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 4. Showpiece: Pronoun Placement Board ('positions') */
  const posG = G(d.fg);
  const fPos1 = esFormula(posG, '1. BEFORE A CONJUGATED VERB (NO GOES FIRST!)', [
    { role: 'NEGATIVE', text: '(No)', sub: 'before pronoun', col: ES.coral, size: 22 },
    { role: 'PRONOUN', text: 'me', sub: 'matches subject', col: ES.gold, size: 26 },
    { role: 'VERB', text: 'ducho', sub: 'conjugated', col: ES.teal, size: 24 },
  ], { w: 710, stroke: ES.gold });
  tr(fPos1, 0, -118);
  const fPos2 = esCard(posG,
    '**2. WITH AN INFINITIVE (voy a, quiero, tengo que, puedo):**\nPut it **BEFORE** the first verb OR **GLUED** to the infinitive — BOTH right!\n**Me voy a levantar.**  =  **Voy a levantarme.**\n**Me quiero duchar.**  =  **Quiero ducharme.**',
    { w: 710, size: 22, tab: 'TWO EQUAL POSITIONS!', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });
  tr(fPos2, 0, 128);

  /* 5. Rule 3: Prepositions + Subject Match ('prepmatch') */
  const prepCard = esCard(d.fg,
    '**RULE 3: AFTER A PREPOSITION → GLUE TO THE END ONLY!**\n**antes de acostarme** · **después de ducharme** · **para relajarme**\n\n**ALWAYS MATCH THE PRONOUN TO THE SUBJECT:**\n✓ **Vamos a levantarnos.** (we → **nos**)\n✓ **¿Vas a ducharte?** (you → **te**)\n✗ NEVER **Vamos a levantarse**!',
    { w: 705, size: 22, tab: 'TILDE’S PLACEMENT RULE', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 6. Body-Parts Alert ('body') */
  const bodyCmp = esCompare(d.fg,
    { title: 'AVOID ENGLISH “MY” ✗', col: ES.bad, body: '✗ Me lavo **mis** dientes.\n✗ Me lavo **mi** cara.\n✗ Se seca **su** pelo.\n\n**me / se** already tells\nyou whose body part!' },
    { title: 'USE EL / LA / LOS ✓', col: ES.good, body: '✓ **Me lavo los dientes.**\n(I brush my teeth)\n✓ **Me lavo la cara.**\n(I wash my face)\n✓ **Se seca el pelo.**' },
    { w: 730 });

  /* 7. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED EXAMPLES — REFLEXIVES**\n1. “I wake up at 9, but I get up at 10”:\n→ **Me despierto a las nueve, pero me levanto a las diez.**\n2. “I’m going to have a shower”:\n→ **Voy a ducharme.**  =  **Me voy a duchar.**\n3. Parents: **Mis padres se acuestan a las once.** · We: **Nos vestimos.**',
    { w: 705, size: 22, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('double') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('positions') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('prepmatch') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('body') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(refTbl, at('table') + 0.06, end('table') + 0.2, 775, 385);
  d.pop(dblCard, at('double') + 0.06, end('double') + 0.2, 775, 375);
  d.pop(posG, at('positions') + 0.06, end('positions') + 0.2, 775, 385);
  d.pop(prepCard, at('prepmatch') + 0.06, end('prepmatch') + 0.2, 775, 380);
  d.pop(bodyCmp, at('body') + 0.06, end('body') + 0.2, 780, 375);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    rPairs.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.22), 0.24, pop)));
  };
});
