/* Scene 7: Quick-fire quiz + callback stinger (quiz).
   Uses esQuizScene (which automatically hides outroC before sting1), then unveils
   Sam's SPOTLESS Version 2.0 WhatsApp Chat Card (every Cold Open disaster fixed!)
   stamped ¡PERFECTO! with Carmen's reply "¡Vale! ¿Dónde quedamos?" banner! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);

  // Sam's FIXED WhatsApp Chat Card (sits cleanly below small QUICK-FIRE QUIZ header at y=140)
  E('rect', { x: -350, y: -208, width: 700, height: 416, rx: 24, fill: '#F0FDF4', stroke: ES.gold, 'stroke-width': 5 }, panel);
  E('rect', { x: -330, y: -190, width: 660, height: 48, rx: 12, fill: '#075E54' }, panel);
  T(panel, 0, -158, 'WhatsApp · Carmen (Madrid) — VERSION 2.0 ✓✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['1. Toco la guitarra y salgo con mis amigos.', 'TOCar = TOuCh + irregular yo salgo!', '#DCFCE7', '#15803D'],
    ['2. Me gustan los videojuegos, pero las noticias son aburridas.', 'N for numerous + las noticias feminine plural!', '#E0F2FE', '#0369A1'],
    ['3. Los sábados voy al cine con mi hermano.', 'LOS = LOtS of Saturdays + locked a + el = al!', '#FEF3C7', '#B45309'],
    ['4. ¿Quieres ir al cine? No podemos porque tengo que estudiar.', 'Infinitive ir + outside boot podemos + tengo que!', '#EDE9FE', '#6D28D9'],
  ].map(([sp, note, bg, bd], i) => {
    const r = G(panel); tr(r, 0, -98 + i * 74);
    E('rect', { x: -322, y: -30, width: 644, height: 62, rx: 12, fill: bg, stroke: bd, 'stroke-width': 2.5 }, r);
    T(r, -304, -4, sp, { size: 16.5, weight: 800, fill: '#0F172A' });
    T(r, -304, 21, note, { size: 14.5, weight: 700, fill: bd, font: FB });
    tr(tick(r, 12, '#15803D'), 296, 0);
    return r;
  });

  // Carmen's reply banner at bottom
  const replyBar = G(panel); tr(replyBar, 0, 174);
  E('rect', { x: -322, y: -20, width: 644, height: 42, rx: 10, fill: '#FEF08A', stroke: '#B45309', 'stroke-width': 2.5 }, replyBar);
  T(replyBar, 0, 8, 'Carmen replied: “¡Vale! ¿Dónde quedamos?” — ¡A las seis!', { size: 19, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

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
      op(replyBar, P(t, mid('sting2', 0.45), 0.28, pop));
      const st2 = t >= mid('sting2', 0.10);
      op(perfStamp, st2 ? 1 : 0);
      if (st2) { tr(perfStamp, 995, 178, 0.58); perfStamp.set(P(t, mid('sting2', 0.10), 0.38, linear)); }
    },
  });
  return base;
});
