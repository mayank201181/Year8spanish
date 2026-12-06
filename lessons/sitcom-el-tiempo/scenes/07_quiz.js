/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Version 2.0 TV Weather Bulletin Card (every Cold Open disaster fixed!)
   stamped ¡EN DIRECTO! with Señora Cruz's 3-tense anchor banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED TV Weather Bulletin Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'EL TIEMPO TV · SAM’S BROADCAST (TAKE 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. En enero hace mucho calor y tengo calor.', 'Lowercase enero + mucho calor + tengo calor!', '#DCFCE7', '#15803D'],
    ['2. Madrid está en el centro y está nublado.', 'Location = está + sky adjective = está nublado!', '#E0F2FE', '#0369A1'],
    ['3. Ayer hizo sol y llovió en el oeste.', 'Preterite hizo (no hat), llovió (hat!) + oeste (O)!', '#FEF3C7', '#B45309'],
    ['4. ¡Mañana va a llover y hace veintiún grados!', 'Singular va a + infinitive + veintiún grados!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -320, y: -30, width: 640, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -298, -4, sp, { size: 19, weight: 800, fill: '#0F172A' });
    T(r, -298, 21, note, { size: 15, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 290, 0);
    return r;
  });

  // 3-tense anchor banner at bottom
  const goalBar = G(panel); tr(goalBar, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, goalBar);
  T(goalBar, 0, 7, 'Ayer llovió, hoy hace sol y mañana va a hacer mucho calor!', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant ¡PERFECTO! stamp!
  const perfStamp = esStamp(stg, '¡PERFECTO!', '#22C55E');

  const base = esQuizScene(S, {
    accent: ES.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      esPop(panel, t, at('sting1'), 760, 445);
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.08 + i * 0.20), 0.22, pop)));
      op(goalBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 995, 178, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
