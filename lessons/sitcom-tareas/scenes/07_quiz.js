/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Version 2.0 Chore Protest Contract Card (every Cold Open disaster fixed!)
   stamped ¡PERFECTO! with Señora Cruz's "¡En esta casa, hay que ayudar!" banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED Chore Contract Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'SAM’S CHORE CONTRACT (VERSION 2.0)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. Tengo que lavar los platos y paseo al perro.', 'Infinitive lavar after que + personal a (a + el = al)!', '#DCFCE7', '#15803D'],
    ['2. Recibo veinticinco dólares y nunca plancho.', 'One word 25 + accent on ó + nunca before the verb!', '#E0F2FE', '#0369A1'],
    ['3. Mi hermano no hace nada, ¡y planchar es aburrido!', 'Double negative no… nada + masculine singular aburrido!', '#FEF3C7', '#B45309'],
    ['4. ¡Mañana voy a hacer la cama!', 'Immediate future: ir + a + infinitive hacer!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -320, y: -30, width: 640, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -298, -4, sp, { size: 19, weight: 800, fill: '#0F172A' });
    T(r, -298, 21, note, { size: 15, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 292, 0);
    return r;
  });

  // "¡En esta casa, hay que ayudar!" banner at bottom
  const casaBar = G(panel); tr(casaBar, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, casaBar);
  T(casaBar, 0, 7, '¡En esta casa, hay que ayudar! — Ready for the fridge!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(casaBar, P(t, mid('sting2', 0.48), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 995, 178, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
