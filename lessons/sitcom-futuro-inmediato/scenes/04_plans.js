/* Scene 4: Plans, invitations and predictions (plans).
   Showpiece: Custom SVG Weather & Predictions Dashboard (animated rain cloud
   for va a llover, radiating sun for va a hacer calor, snow mountain for
   va a nevar, lightning cloud for va a haber una tormenta, plus red
   va a hacer calor vs va a ser calor warning!).
   Covers Lucía & Diego chat, chaining plans with sequencers, 5 invitations,
   accepting/refusing + quedar, va a ser + agreeing adjective + porque, and worked examples. */
scene('plans', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sol'); d.who('cruz'); d.who('sam'); d.who('verbo');

  /* 1. Discovery: Lucía & Diego Chat ('discovery') */
  const chatG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, chatG);
  T(chatG, 0, -198, 'CHAT: LUCÍA & DIEGO — PLANS & PREDICTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const msgs = [
    [-1, 'Lucía:', '¿Quieres ir al cine el sábado?', 'invite', ES.sky, -142],
    [1,  'Diego:', 'Lo siento, no puedo. Voy a visitar a mis abuelos.', 'refuse', ES.coral, -78],
    [-1, 'Lucía:', '¡Qué pena! ¿Te apetece ir el domingo?', 'invite', ES.sky, -14],
    [1,  'Diego:', '¡Vale! ¿A qué hora quedamos?', 'accept', ES.good, 50],
    [-1, 'Lucía:', 'A las cinco, delante del cine. Va a ser genial.', 'predict!', ES.gold, 114],
    [1,  'Diego:', 'Mira el cielo… ¡va a llover! Voy a llevar un paraguas.', 'predict!', ES.lilac, 178],
  ].map(([side, who, msg, tag, col, cy]) => {
    const r = G(chatG); tr(r, 0, cy);
    const bx = side < 0 ? -330 : -290;
    E('rect', { x: bx, y: -26, width: 620, height: 52, rx: 14, fill: side < 0 ? 'rgba(90,180,224,0.16)' : 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, bx + 15, 6, `**${who}** ${msg}`, { size: 15.8, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    T(r, bx + 604, 6, tag, { size: 13.5, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 2. Chaining Plans ('chain') */
  const chainCard = esCard(d.fg,
    '**CHAIN YOUR PLANS WITH SEQUENCERS:**\n**primero** (first) · **luego** (then) · **después** (afterwards)\n**más tarde** (later) · **por la mañana / tarde / noche** · **finalmente**\n\n**Este sábado va a ser un día genial.**\nPor la mañana **voy a jugar al bádminton** con mi hermano.\nPor la noche **no voy a hacer los deberes**: **¡voy a descansar!**',
    { w: 710, size: 22, tab: 'EXTENDED PLANS', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 3. Five Invitations ('invite') */
  const invG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, invG);
  T(invG, 0, -190, 'FIVE WAYS TO INVITE A FRIEND', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const invRows = [
    ['¿Quieres ir al cine?', 'Do you want to go…? (+ infinitive!)', ES.gold],
    ['¿Te apetece ir a la playa?', 'Do you fancy going…? (+ infinitive!)', ES.gold],
    ['¿Vamos a la piscina?', 'Shall we go to the pool?', ES.sky],
    ['¿Por qué no vamos al parque?', 'Why don’t we go to the park?', ES.teal],
    ['¿Vas a venir a mi fiesta?', 'Are you going to come to my party?', ES.lilac],
  ].map(([sp, en, col], i) => {
    const r = G(invG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -324, y: -28, width: 648, height: 60, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, sp, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 306, 6, en, { size: 16, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 4. Replying & Arranging ('reply') */
  const repG = G(d.fg);
  const repCmp = esCompare(repG,
    { title: 'ACCEPTING ✓', col: ES.good, body: '**¡Sí, claro!** · **Vale. / De acuerdo.**\n**¡Qué buena idea!** · **¡Genial!**\n**Me encantaría.** (fixed chunk!)' },
    { title: 'REFUSING POLITELY', col: ES.coral, body: '**Lo siento, no puedo porque…**\n**tengo que estudiar** / **voy a visitar a mis abuelos** (**a** before people!)\n**¡Qué pena! ¿Qué tal el domingo?**' },
    { w: 720 });
  tr(repCmp, 0, -78);
  const quedBar = esCard(repG,
    '**ARRANGING WITH QUEDAR (to arrange to meet):**\n**¿A qué hora quedamos?** — Quedamos a las seis.\n**¿Dónde quedamos?** — Delante del cine / en la estación de metro.',
    { w: 720, size: 20, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(quedBar, 0, 168);

  /* 5. SHOWPIECE: Custom SVG Weather & Predictions Dashboard ('weather') */
  const wG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(14,16,38,0.97)', stroke: ES.gold, 'stroke-width': 4 }, wG);
  T(wG, 0, -198, 'PREDICTIONS: WEATHER FORECAST (VA A + INF.)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 weather tiles in 2x2 grid
  const mkWTile = (cx, cy, sp, en, col, sz) => {
    const b = G(wG); tr(b, cx, cy);
    E('rect', { x: -158, y: -62, width: 316, height: 124, rx: 16, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 32, -12, sp, { size: sz || 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 32, 20, en, { size: 14.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  };
  const wt1 = mkWTile(-168, -96, 'Va a llover.', 'It’s going to rain (monsoon!)', ES.sky);
  const wt2 = mkWTile(168,  -96, 'Va a hacer calor.', 'frío / sol / viento / buen tiempo', ES.gold);
  const wt3 = mkWTile(-168, 52,  'Va a nevar.', 'It’s going to snow (la sierra)', ES.teal);
  const wt4 = mkWTile(168,  52,  'Va a haber una tormenta.', 'hay → va a haber (there will be)', ES.lilac, 16.5);

  // Tile 1 icon: Rain cloud + animated raindrops
  const cloud1 = G(wt1); tr(cloud1, -112, -6);
  E('circle', { cx: -14, cy: -8, r: 16, fill: '#CBD5E1' }, cloud1);
  E('circle', { cx: 6, cy: -14, r: 20, fill: '#E2E8F0' }, cloud1);
  E('circle', { cx: 22, cy: -6, r: 14, fill: '#CBD5E1' }, cloud1);
  E('rect', { x: -16, y: -6, width: 40, height: 16, rx: 6, fill: '#CBD5E1' }, cloud1);
  const drops = [-12, 4, 18].map(dx => E('line', { x1: dx, y1: 16, x2: dx - 4, y2: 30, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, cloud1));

  // Tile 2 icon: Radiating sun
  const sunIcon = G(wt2); tr(sunIcon, -112, -2);
  const sunRays = G(sunIcon);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU;
    E('line', { x1: (Math.cos(a) * 20).toFixed(1), y1: (Math.sin(a) * 20).toFixed(1), x2: (Math.cos(a) * 30).toFixed(1), y2: (Math.sin(a) * 30).toFixed(1), stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round' }, sunRays);
  }
  E('circle', { r: 16, fill: '#FDE047', stroke: '#F59E0B', 'stroke-width': 2.5 }, sunIcon);

  // Tile 3 icon: Snow peak + flakes
  const snowIcon = G(wt3); tr(snowIcon, -112, 4);
  E('polygon', { points: '-28,24 0,-26 28,24', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, snowIcon);
  E('polygon', { points: '-10,-8 0,-26 10,-8 4,-12 0,-6 -4,-12', fill: '#FFFFFF' }, snowIcon);
  E('circle', { cx: -18, cy: -18, r: 3, fill: '#E0F2FE' }, snowIcon);
  E('circle', { cx: 20, cy: -14, r: 3, fill: '#E0F2FE' }, snowIcon);

  // Tile 4 icon: Storm cloud + bolt
  const stormIcon = G(wt4); tr(stormIcon, -112, -6);
  E('circle', { cx: -12, cy: -8, r: 15, fill: '#475569' }, stormIcon);
  E('circle', { cx: 8, cy: -12, r: 18, fill: '#64748B' }, stormIcon);
  E('rect', { x: -16, y: -4, width: 38, height: 14, rx: 6, fill: '#475569' }, stormIcon);
  const sBolt = E('polygon', { points: '4,10 -6,26 2,26 -4,40 12,20 4,20', fill: '#FFE45C' }, stormIcon);

  // Critical hacer vs ser warning banner at bottom
  const wWarn = G(wG); tr(wWarn, 0, 174);
  E('rect', { x: -326, y: -38, width: 652, height: 76, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, wWarn);
  T(wWarn, 0, -6, 'WEATHER WITH HACER KEEPS HACER!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(wWarn, 0, 24, '✓ **Va a hacer calor.**    ·    ✗ NEVER **Va a ser calor.**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Opinions Formula ('opinions') */
  const opG = G(d.fg);
  const opForm = esFormula(opG, 'OPINIONS: VA A SER + AGREEING ADJ. + PORQUE', [
    { role: 'FUTURE', text: 'va a ser', sub: 'van a ser (pl.)', col: ES.sky, size: 22 },
    { role: 'ADJECTIVE', text: 'genial / divertida', sub: 'agrees with noun!', col: ES.gold, size: 16.5 },
    { role: 'REASON', text: 'porque + voy a…', sub: 'extend your answer!', col: ES.good, size: 17 },
  ], { w: 730, stroke: ES.lilac });
  tr(opForm, 0, -110);
  const opEx = esCard(opG,
    '**El partido** va a ser **emocionante**.  ·  **La excursión** va a ser **divertida**.\n**Los exámenes** van a ser **difíciles**.  ·  **El concierto** va a estar **lleno**.\n**Va a ser genial porque voy a ver a mis primos de Valencia.**\n**Creo que va a ser aburrido** porque vamos a estar en el coche seis horas.  ·  **¡Va a ser guay!**',
    { w: 720, size: 20, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(opEx, 0, 108);

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED PRACTICE — INVITE, REFUSE & PREDICT**\n1. Invite & refuse: **¿Quieres ir a la playa el domingo?**\n   — **Lo siento, no puedo porque tengo que estudiar.**\n2. Weather prediction: **Mañana va a llover.** (no word for “it”!)\n3. Agreeing predictions:\n   **La excursión va a ser divertida.** (**la excursión** → fem. **-a**)\n   **La fiesta va a ser genial / estupenda.**',
    { w: 710, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('invite') - 0.05, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('reply') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('weather') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('opinions') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(chatG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 388);
  d.pop(chainCard, at('chain') + 0.06, end('chain') + 0.2, 775, 375);
  d.pop(invG, at('invite') + 0.06, end('invite') + 0.2, 775, 385);
  d.pop(repG, at('reply') + 0.06, end('reply') + 0.2, 775, 385);
  d.pop(wG, at('weather') + 0.06, end('weather') + 0.2, 775, 388);
  d.pop(opG, at('opinions') + 0.06, end('opinions') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    msgs.forEach((r, i) => op(r, P(t, mid('discovery', 0.04 + i * 0.14), 0.20, pop)));
    invRows.forEach((r, i) => op(r, P(t, mid('invite', 0.06 + i * 0.14), 0.22, pop)));
    [wt1, wt2, wt3, wt4].forEach((b, i) => op(b, P(t, mid('weather', 0.06 + i * 0.14), 0.22, pop)));
    op(wWarn, P(t, mid('weather', 0.68), 0.24, pop));

    // Subtle weather animations
    if (!S.reduce) {
      drops.forEach((dr, i) => {
        const ph = (t * 1.4 + i * 0.33) % 1;
        tr(dr, -ph * 5, ph * 12);
        op(dr, Math.sin(ph * Math.PI));
      });
      tr(sunRays, 0, 0, 1, (t * 24) % 360);
      op(sBolt, 0.55 + 0.45 * wave(t, 0.7));
    }
  };
});
