/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Version 2.0 Exchange Email (every Cold Open disaster fixed across
   all 3 time frames!) stamped ¡PERFECTO! with Señora Cruz's closing banner. */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED Exchange Email Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -350, y: -206, width: 700, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -330, y: -188, width: 660, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'RE: ¿CÓMO ES TU CIUDAD? — VERSION 2.0', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. Vivo en Singapur, una ciudad moderna y muy verde.', 'Feminine agreement + varied adjectives!', '#DCFCE7', '#15803D'],
    ['2. Está situada en el sudeste asiático (6 millones de hab.).', 'Location → está situada + millones DE!', '#E0F2FE', '#0369A1'],
    ['3. Lo bueno: muchos parques; aunque demasiada gente.', 'Lo bueno + demasiado/demasiada agreeing!', '#FEF3C7', '#B45309'],
    ['4. ¡Ayer fui al parque; voy a ir a Sevilla, bonita e histórica!', '3 time frames + al + y → e!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -322, y: -30, width: 644, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -304, -5, sp, { size: 16.5, weight: 800, fill: '#0F172A' });
    T(r, -304, 20, note, { size: 14, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 294, 0);
    return r;
  });

  // Closing banner at bottom
  const endBar = G(panel); tr(endBar, 0, 174);
  E('rect', { x: -322, y: -20, width: 644, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, endBar);
  T(endBar, 0, 7, 'Three time frames · Zero disasters — Your Spanish just grew up!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      fixRows.forEach((r, i) => op(r, P(t, mid('sting1', 0.06 + i * 0.21), 0.22, pop)));
      op(endBar, P(t, mid('sting2', 0.48), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 995, 178, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
