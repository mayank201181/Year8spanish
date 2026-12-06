/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Draft 2 Town Walking Tour Card (every Cold Open disaster fixed!)
   stamped ¡PERFECTO! with Señora Cruz's celebration banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED Town Walking Tour Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -352, y: -206, width: 704, height: 412, rx: 24, fill: '#FFFDF5', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -332, y: -188, width: 664, height: 48, rx: 12, fill: '#14532D' }, panel);
  T(panel, 0, -155, 'SAM’S TOWN WALKING TOUR (DRAFT 2 — FIXED!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. En mi ciudad hay muchas tiendas y no hay cine.', 'Unchanging hay + drop un after no hay!', '#DCFCE7', '#15803D'],
    ['2. La biblioteca está cerca de la playa, al lado del centro comercial.', 'Library! + cerca de + del + noun-first order!', '#E0F2FE', '#0369A1'],
    ['3. El museo está enfrente del parque — sigue todo recto y toma\n    la primera calle a la derecha.', 'está + todo recto + primera calle + derecha!', '#FEF3C7', '#B45309'],
    ['4. En la piscina se puede nadar — está a cinco minutos a pie!', 'Infinitive nadar + a before distance + a pie!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const twoL = sp.includes('\n');
    const ys = [-102, -32, 44, 118];
    const h = twoL ? 72 : 60;
    const r = G(panel); tr(r, 0, ys[i]);
    E('rect', { x: -324, y: -h / 2, width: 648, height: h, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -306, twoL ? -14 : -4, sp, { size: sp.length > 62 ? 15 : 17, weight: 800, fill: '#0F172A', font: FB, lh: 19 });
    T(r, -306, twoL ? 26 : 20, note, { size: 14, weight: 700, fill: bd, font: FB });
    tr(tick(r, 13, '#15803D'), 298, 0);
    return r;
  });

  const townBar = G(panel); tr(townBar, 0, 174);
  E('rect', { x: -324, y: -20, width: 648, height: 40, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, townBar);
  T(townBar, 0, 7, '¡En mi ciudad! — Zero lost guests, zero bookshop mix-ups!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(townBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 995, 178, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
