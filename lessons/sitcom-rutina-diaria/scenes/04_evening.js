/* Scene 4: Afternoon and evening routine (evening).
   Showpiece: Afternoon-to-Night Routine Timeline (después del colegio → vuelvo a casa →
   meriendo → hago los deberes → ceno → veo la tele / leo → me acuesto),
   Spain's la merienda cultural meal-rhythm card, antes de / después de + INFINITIVE
   formula with glued reflexive pronoun (acostarme), noun (del) vs verb (de + inf.)
   comparison, and worked evening sentence joins. */
scene('evening', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: Spot the Infinitive ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT THE RULE: AFTER ANTES DE / DESPUÉS DE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eRows = [
    ['Después de **cenar**, veo la tele.', 'cenar (infinitive!), NOT ceno', ES.teal],
    ['Antes de **acostarme**, leo.', 'acostar + me (matches I!)', ES.gold],
    ['Después de **hacer** los deberes, juego con el móvil.', 'hacer (infinitive!), NOT hago', ES.sky],
  ].map(([sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -104 + i * 96);
    E('rect', { x: -324, y: -36, width: 648, height: 76, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, -4, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -302, 24, note, { size: 17, weight: 700, fill: col, font: FB });
    return r;
  });
  const discFoot = G(discG); tr(discFoot, 0, 184);
  E('rect', { x: -324, y: -28, width: 648, height: 56, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 2.5 }, discFoot);
  T(discFoot, 0, 7, 'Rule: **antes de / después de** + **INFINITIVE** (never a conjugated verb!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece: Afternoon-to-Night Timeline ('vocab') */
  const eveG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, eveG);
  T(eveG, 0, -198, 'AFTERNOON TO NIGHT TIMELINE (DESPUÉS DEL COLEGIO)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal sunset-to-night gradient line
  E('line', { x1: -310, y1: -104, x2: 310, y2: -104, stroke: linGrad('#F59E0B', '#6366F1', false), 'stroke-width': 7, 'stroke-linecap': 'round' }, eveG);
  const tNodes = [
    [-260, 'Afternoon', 'vuelvo', 'a casa', '#F59E0B'],
    [-130, 'Snack', 'meriendo', '', '#FB923C'],
    [0,    'Study', 'hago los', 'deberes', '#38BDF8'],
    [130,  'Dinner', 'ceno', '', '#A882FF'],
    [260,  'Bedtime', 'me', 'acuesto', '#818CF8'],
  ].map(([nx, tag, sp1, sp2, col]) => {
    const n = G(eveG); tr(n, nx, -104);
    E('circle', { cx: 0, cy: 0, r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, n);
    T(n, 0, -24, tag, { size: 15, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(n, 0, 28, sp1, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (sp2) T(n, 0, 48, sp2, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return n;
  });

  // Relaxing evening activities grid below the timeline
  const relax = [
    ['veo la tele', 'I watch TV (extra e: veo!)', ES.teal],
    ['leo', 'I read', ES.teal],
    ['juego con el móvil', 'I play on my phone', ES.gold],
    ['chateo con mis amigos', 'I chat with my friends', ES.gold],
  ].map(([sp, en, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = 44 + Math.floor(i / 2) * 86;
    const b = G(eveG); tr(b, cx, cy);
    E('rect', { x: -156, y: -34, width: 312, height: 68, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 21, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  T(eveG, 0, 206, '**los deberes** = always plural! · **vuelvo** (o→ue) & **meriendo** (e→ie) = boot verbs.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 3. Cultural Meal Rhythm: La Merienda ('merienda') */
  const merCard = esCard(d.fg,
    '**SPAIN’S DAILY MEAL RHYTHM**\n• **La comida** (main meal): around **2:00 p.m.**\n• **La merienda** (afternoon snack): around **5:00–6:00 p.m.**\n  — **un bocadillo de queso**, fruit, or **un yogur**!\n• **La cena** (dinner): **9:00 p.m.** or later!\n**¿A qué hora cenamos? — A las nueve y media.**',
    { w: 710, size: 23, tab: 'SOL’S SPAIN POSTCARD', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 4. Infinitive + Reflexive Glue Formula ('infinitive') */
  const infForm = esFormula(d.fg, 'PREPOSITION DE + INFINITIVE (+ REFLEXIVE GLUE)', [
    { role: 'BEFORE / AFTER', text: 'antes de', sub: 'or después de', col: ES.sky, size: 21 },
    { role: 'INFINITIVE', text: 'acostar', sub: '-ar / -er / -ir', col: ES.gold, size: 22 },
    { role: 'MATCH PERSON', text: '-me / -te / -se', sub: 'glued to end!', col: ES.good, size: 20 },
  ], { w: 720, stroke: ES.lilac });

  const infNote = esCard(d.fg,
    '• **después de cenar** (after having dinner) · **antes de hacer los deberes**\n• **después de volver a casa** (after getting home)\n• Reflexives match the person: **antes de acostarme** (me), **acostarte** (you), **acostarse** (he/she)!',
    { w: 720, size: 21, stroke: ES.teal, boldFill: '#FFE45C' });

  /* 5. Noun vs Verb Compare ('nounvsverb') */
  const nvCmp = esCompare(d.fg,
    { title: 'DESPUÉS DEL + NOUN', col: ES.sky, body: 'Followed by a **noun**:\n**de + el** locks to **del**!\n\n✓ **después del colegio**\n(after school)\n✓ **antes del desayuno**' },
    { title: 'DESPUÉS DE + VERB', col: ES.good, body: 'Followed by a **verb**:\nPlain **de** + **infinitive**!\n\n✓ **después de comer**\n✓ **después de cenar**\n✗ NEVER **después de ceno**!' },
    { w: 725 });

  /* 6. Worked Evening Joins ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EVENING SENTENCE JOINS**\nJoin: **Hago los deberes. Luego ceno.**\n→ **Después de hacer los deberes, ceno.**\n→ Or flip it: **Antes de cenar, hago los deberes.**\n\nReflexive infinitives:\n• **Antes de acostarme, leo.**\n• **Antes de acostarme, me lavo los dientes.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('vocab') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('merienda') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('infinitive') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('nounvsverb') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(eveG, at('vocab') + 0.06, end('vocab') + 0.2, 775, 390);
  d.pop(merCard, at('merienda') + 0.06, end('merienda') + 0.2, 775, 375);
  d.pop(infForm, at('infinitive') + 0.06, end('infinitive') + 0.2, 775, 255);
  d.pop(infNote, at('infinitive') + 0.22, end('infinitive') + 0.2, 775, 505);
  d.pop(nvCmp, at('nounvsverb') + 0.06, end('nounvsverb') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    eRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.22), 0.22, pop)));
    op(discFoot, P(t, mid('discovery', 0.72), 0.25, pop));
    tNodes.forEach((n, i) => op(n, P(t, mid('vocab', 0.05 + i * 0.11), 0.22, pop)));
    relax.forEach((b, i) => op(b, P(t, mid('vocab', 0.50 + i * 0.10), 0.22, pop)));
  };
});
