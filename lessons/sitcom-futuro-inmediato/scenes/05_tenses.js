/* Scene 5: Present vs future: time frames (tenses).
   Showpiece: Custom SVG Present-vs-Future Time-Signpost Switcher & 4-Saturday
   Calendar Grid (mirroring guide.ts!): twin signpost pointing LEFT to green
   HABIT = PRESENT (Los sábados juego al tenis — all 4 Saturdays ticked!) and
   RIGHT to gold ONE PLAN = NEAR FUTURE (Este sábado voy a jugar al tenis —
   1 glowing Saturday ticked!).
   Covers 4 mystery sentences, 4-step Present->Future converter, reverse
   Future->Present converter, Voy al cine vs Voy a ir al cine trap, English -ing
   trap with NO ESTOY -ANDO! stamp, and worked conversions. */
scene('tenses', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol');

  /* 1. Discovery: 4 Mystery Sentences ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'SPOT THE TIME FRAME: FOUR SENTENCES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['Los sábados juego al tenis.', 'HABIT (present)', ES.good],
    ['Este sábado voy a jugar al tenis.', 'FUTURE PLAN (ir a + inf.)', ES.gold],
    ['Voy al club de tenis.', 'PRESENT (ir a + place!)', ES.sky],
    ['Mañana juego un partido.', 'FUTURE MEANING (present verb!)', ES.lilac],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -116 + i * 78);
    E('rect', { x: -324, y: -30, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, sp, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 306, 6, tag, { size: 15.5, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });
  T(discG, 0, 192, 'One uses **ir** in the present — one has future meaning with NO **ir**!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE: Custom SVG Present-vs-Future Time-Signpost Switcher & 4-Saturday Grid ('signpost') */
  const spG = G(d.fg);
  E('rect', { x: -360, y: -244, width: 720, height: 488, rx: 22, fill: 'rgba(14,16,38,0.97)', stroke: ES.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -202, 'TIME-FRAME SIGNPOST: VERB + TIME PHRASE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central signpost pole + twin arrows (LEFT = Present Habit, RIGHT = Near Future)
  const postG = G(spG); tr(postG, 0, -124);
  E('rect', { x: -7, y: -44, width: 14, height: 100, rx: 5, fill: '#94A3B8' }, postG);
  // Left arrow sign: PRESENT HABIT
  const signL = G(postG);
  E('path', { d: 'M-12,-40 L-298,-40 L-326,-16 L-298,8 L-12,8 Z', fill: '#065F46', stroke: ES.good, 'stroke-width': 3 }, signL);
  T(signL, -156, -19, '← PRESENT (HABIT)', { size: 17, weight: 800, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(signL, -156, 1, 'normalmente · todos los días · siempre', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right arrow sign: NEAR FUTURE
  const signR = G(postG);
  E('path', { d: 'M12,-14 L298,-14 L326,10 L298,34 L12,34 Z', fill: '#78350F', stroke: ES.gold, 'stroke-width': 3 }, signR);
  T(signR, 156, 7, 'NEAR FUTURE (PLAN) →', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(signR, 156, 26, 'mañana · este sábado · que viene', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Row 1: 4 Saturdays ALL ticked (Habit = Present)
  const cal1 = G(spG); tr(cal1, 0, -6);
  E('rect', { x: -330, y: -48, width: 660, height: 102, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: ES.good, 'stroke-width': 2.5 }, cal1);
  T(cal1, -308, -20, '**Los sábados** juego al tenis.', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(cal1, 310, -20, 'EVERY Saturday → Present', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  const habitTicks = [];
  for (let i = 0; i < 4; i++) {
    const cx = -230 + i * 152;
    E('rect', { x: cx - 58, y: -4, width: 116, height: 46, rx: 8, fill: '#14532D', stroke: ES.good, 'stroke-width': 2 }, cal1);
    T(cal1, cx - 22, 24, 'sáb', { size: 16, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
    const tk = tick(cal1, 11, '#56D69B'); tr(tk, cx + 26, 20);
    habitTicks.push(tk);
  }

  // Row 2: ONLY 1 Saturday highlighted & ticked (One plan = Near Future)
  const cal2 = G(spG); tr(cal2, 0, 120);
  E('rect', { x: -330, y: -48, width: 660, height: 102, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES.gold, 'stroke-width': 2.5 }, cal2);
  T(cal2, -308, -20, '**Este sábado** voy a jugar al tenis.', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cal2, 310, -20, 'ONE Saturday → ir a + inf.', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  let futTick = null;
  for (let i = 0; i < 4; i++) {
    const cx = -230 + i * 152;
    const on = i === 0;
    E('rect', { x: cx - 58, y: -4, width: 116, height: 46, rx: 8, fill: on ? '#B45309' : '#1E224A', stroke: on ? '#FFE45C' : '#475569', 'stroke-width': on ? 3 : 2 }, cal2);
    T(cal2, cx - (on ? 22 : 0), 24, 'sáb', { size: 16, weight: 700, anchor: 'middle', fill: on ? '#FEF3C7' : '#94A3B8', font: FB });
    if (on) { futTick = tick(cal2, 11, '#FFE45C'); tr(futTick, cx + 26, 20); }
  }

  T(spG, 0, 210, 'Plural **los sábados** = habit · Singular **el / este sábado** = one future plan!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 3. 4-Step Present -> Near Future Converter ('convert1') */
  const c1G = G(d.fg);
  const c1Form = esFormula(c1G, 'CONVERT PRESENT → NEAR FUTURE (4 STEPS)', [
    { role: '1. INFINITIVE', text: 'jugar', sub: 'no stem change!', col: ES.sky, size: 23 },
    { role: '2. SAME IR', text: 'voy', sub: 'matches subject', col: ES.gold, size: 25 },
    { role: '3. + A + INF', text: 'voy a jugar', sub: 'lock the train!', col: ES.good, size: 20 },
    { role: '4. TIME SWAP', text: 'Mañana…', sub: 'future phrase!', col: ES.lilac, size: 21 },
  ], { w: 720, stroke: ES.gold });
  tr(c1Form, 0, -106);
  const c1Ex = esCard(c1G,
    '**Normalmente juego al fútbol.**  →  **Mañana voy a jugar al fútbol.**\n**Los domingos comemos paella.**  →  **El domingo que viene vamos a comer…**\n**Me acuesto** → **acostarse** (NEVER **acuestar**! NO stem change in infinitive!)\n**Voy al colegio en metro.**  →  **Voy a ir al colegio en metro.**',
    { w: 720, size: 19, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(c1Ex, 0, 110);

  /* 4. Reverse Near Future -> Present ('convert2') */
  const c2Card = esCard(d.fg,
    '**REVERSE: NEAR FUTURE → PRESENT**\nDrop **ir a** and conjugate the infinitive for the **same person**:\n\n**vamos a ver**  →  **vemos**\n**va a salir**  →  **sale**\n**se van a acostar**  →  **se acuestan**\n**Mañana vamos a ir al parque.**  →  **Normalmente vamos al parque.**',
    { w: 705, size: 22, tab: 'REVERSE CONVERTER', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });

  /* 5. Traps 1 & 2 ('trapplace') */
  const tpCmp = esCompare(d.fg,
    { title: 'TRAP 1: IR A + PLACE', col: ES.sky, body: '**Voy al cine.**\n= PRESENT (going to a place!)\n\nNear future plan:\n✓ **Voy a ir al cine.**\n(ir a + infinitive **ir**!)' },
    { title: 'TRAP 2: PRESENT + MAÑANA', col: ES.gold, body: '**Mañana juego al tenis.**\n= Natural Spanish!\n(time phrase gives future)\n\nExam asks for near future?\n✓ Show **ir a + infinitive**!' },
    { w: 730 });

  /* 6. Trap 3: English -ing Trap ('traping') */
  const ingCmp = esCompare(d.fg,
    { title: 'ENGLISH “-ING” TRAP ✗', col: ES.bad, body: '“I’m playing tennis tomorrow”\n\n✗ **Estoy jugando al tenis mañana.**\n\nSpanish NEVER uses\n**estoy …-ando** for plans!' },
    { title: 'SPANISH FIX ✓', col: ES.good, body: 'Near future (safest!):\n✓ **Mañana voy a jugar al tenis.**\n\nOr present + time phrase:\n✓ **Mañana juego al tenis.**' },
    { w: 730 });
  const ingStamp = esStamp(d.fg, 'NO ESTOY -ANDO!', '#EF4444');

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED CONVERSIONS — CHECK BOTH CLUES!**\n1. **Los sábados mi hermano hace natación.** (use **este sábado**)\n   → **Este sábado mi hermano va a hacer natación.**\n2. **Normalmente me acuesto a las diez.** (use **esta noche**)\n   → **Esta noche me voy a acostar a las diez.** (= **voy a acostarme**)\n3. **Voy a la piscina con Hana** = **Present**!  ·  **Hana va a nadar** → **Hana nada.**',
    { w: 715, size: 20, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('signpost') - 0.05, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('convert1') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('convert2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('trapplace') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('traping') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(spG, at('signpost') + 0.06, end('signpost') + 0.2, 775, 388);
  d.pop(c1G, at('convert1') + 0.06, end('convert1') + 0.2, 775, 385);
  d.pop(c2Card, at('convert2') + 0.06, end('convert2') + 0.2, 775, 375);
  d.pop(tpCmp, at('trapplace') + 0.06, end('trapplace') + 0.2, 780, 375);
  d.pop(ingCmp, at('traping') + 0.06, end('traping') + 0.2, 775, 345);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    mRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    habitTicks.forEach((tk, i) => op(tk, P(t, mid('signpost', 0.16 + i * 0.08), 0.20, pop)));
    if (futTick) op(futTick, P(t, mid('signpost', 0.62), 0.24, pop));

    const stOn = t >= mid('traping', 0.36) && t <= end('traping') + 0.2;
    op(ingStamp, stOn ? 1 : 0);
    if (stOn) { tr(ingStamp, 775, 565, 0.80); ingStamp.set(P(t, mid('traping', 0.36), 0.36, linear)); }
  };
});
