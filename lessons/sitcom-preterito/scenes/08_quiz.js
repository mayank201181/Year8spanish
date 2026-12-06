/* Scene 8: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Version 2.0 Valencia Weekend Diary (all 4 Cold Open errors fixed!)
   stamped ¡PERFECTO! with Señora Cruz's "¡Lo pasé bomba!" banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED Weekend Diary Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -348, y: -206, width: 696, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -328, y: -188, width: 656, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'SAM’S VALENCIA WEEKEND DIARY (VERSION 2.0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. El sábado pasado mi hermana habló con Diego y comimos churros.', 'Accent on habló + past -er ending comimos!', '#DCFCE7', '#15803D'],
    ['2. Luego jugué al fútbol, toqué la guitarra y vi una película.', 'g→gu & c→qu sound guards + zero accent on vi!', '#E0F2FE', '#0369A1'],
    ['3. Hace dos días fui a la playa. ¡Hizo mucho calor y fue genial!', 'Hace first + zero accents + hizo mucho calor!', '#FEF3C7', '#B45309'],
    ['4. La semana pasada fui al cine, ¡y mañana voy a ir al parque!', 'Feminine pasada + matching past & near future!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -96 + i * 74);
    E('rect', { x: -320, y: -30, width: 640, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -300, -4, sp, { size: 17, weight: 800, fill: '#0F172A' });
    T(r, -300, 21, note, { size: 14, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 294, 0);
    return r;
  });

  // Celebration banner at bottom
  const bombaBar = G(panel); tr(bombaBar, 0, 174);
  E('rect', { x: -320, y: -20, width: 640, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, bombaBar);
  T(bombaBar, 0, 7, '¡Lo pasé bomba! — Sent to Valencia with zero errors!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(bombaBar, P(t, mid('sting2', 0.48), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 995, 178, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
