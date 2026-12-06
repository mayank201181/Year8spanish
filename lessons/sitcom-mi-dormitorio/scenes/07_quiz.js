/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Version 2.0 Bedroom Tour Card (every Cold Open disaster fixed!)
   stamped ¡PERFECTO! with Señora Cruz's celebration banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED Bedroom Tour Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -350, y: -206, width: 700, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -330, y: -188, width: 660, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'SAM’S BEDROOM TOUR FOR DIEGO (VERSION 2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. En mi dormitorio hay un sofá y dos cojines.', 'hay + un (never el) · accent drops in cojines!', '#DCFCE7', '#15803D'],
    ['2. Mi cama está al lado del escritorio.', 'Location → está · de + el locks into del!', '#E0F2FE', '#0369A1'],
    ['3. Hay una alfombra roja y mis cortinas son azules.', 'Colour AFTER noun · plural mis & azules!', '#FEF3C7', '#B45309'],
    ['4. No hay televisión, y tu armario es más grande.', 'Drop article after no hay · no accent on tu!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -322, y: -30, width: 644, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -302, -4, sp, { size: 18, weight: 800, fill: '#0F172A' });
    T(r, -302, 21, note, { size: 15, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 294, 0);
    return r;
  });

  // Celebration banner at bottom
  const doneBar = G(panel); tr(doneBar, 0, 174);
  E('rect', { x: -322, y: -20, width: 644, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, doneBar);
  T(doneBar, 0, 7, '¡Mi dormitorio está listo! — Ready to send to Diego!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Giant PERFECTO stamp!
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
      op(doneBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 985, 224, 0.64); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
