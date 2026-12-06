/* Scene 0: Cold open (no card). Room S3 (Spanish Club), Marina Cove School, Singapore.
   Sam previews Draft 1 of his Madrid daily-routine vlog packed with 4 classic mistakes
   (Levanto + mis dientes, Es las + en pie, Después de ceno, me acuesta + nos acuestamos);
   Tilde, Verbo, and Sol catch every disaster; Señora Cruz frames the model routine;
   ¡NO ME DIGAS! Ep 3 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,20,44,0.95)', stroke: o.stroke || ES.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', esClassroom(d.bg));
  d.add('title', esTitle(d.bg, 'Ep 3: Mi rutina diaria — Daily Routine'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('sam'); d.who('cruz'); d.who('tilde'); d.who('verbo'); d.who('sol');

  const loc = pill('Room S3 · Marina Cove School · Singapore · 7:45 a.m.', { stroke: ES.gold });

  /* Showpiece: Sam's 4-Disaster Daily-Routine Vlog Card (Draft 1) */
  const vlogG = G(d.fg);
  E('rect', { x: -348, y: -245, width: 696, height: 490, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, vlogG);
  E('rect', { x: -328, y: -225, width: 656, height: 52, rx: 12, fill: '#991B1B' }, vlogG);
  T(vlogG, 0, -190, 'SAM’S MADRID VLOG SCRIPT (DRAFT 1)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(vlogG); tr(r, 0, y);
    E('rect', { x: -318, y: -42, width: 636, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -300, -8, `${num}. ${sp}`, { size: 18, weight: 800, fill: '#1E293B' });
    T(r, -300, 22, hint, { size: 15, weight: 700, fill: tx, font: FB });
    const x = cross(r, 17, '#DC2626'); tr(x, 286, 0);
    return { r, x };
  };

  const r1 = mkRow(-116, 1, 'Levanto a las seis y media y me lavo mis dientes.', 'missing me (lifting furniture!) + extra mis!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-20,  2, 'Es las siete y cuarto. Voy al colegio en pie.', 'Es las (plural needs Son!) + en pie (in your shoe!)', '#E0F2FE', '#0284C7', '#075985');
  const r3 = mkRow(76,   3, 'Después de ceno, hago los deberes.', 'conjugated verb after después de (needs infinitive!)', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r4 = mkRow(172,  4, 'Mi hermano me acuesta… nosotros nos acuestamos.', 'me acuesta (tucks ME in!) + boot change in nosotros!', '#FFE4E6', '#E11D48', '#9F1239');

  const alertStamp = esStamp(d.fg, '¡GRAMMAR ALERT!', '#EF4444');

  /* Señora Cruz model routine preview card */
  const cruzCard = esCard(d.fg,
    '**YOUR REAL DAILY ROUTINE GOAL:**\n**Durante la semana me levanto a las seis y cuarto.**\n**Primero me ducho y luego desayuno.**\n**Salgo de casa a las siete y voy al colegio en metro.**\n**Mi hermano, en cambio, se levanta más tarde que yo.**',
    { w: 700, size: 23, tab: 'SEÑORA CRUZ · GOAL', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = esCard(d.fg,
    '**6 SCENES TO RESCUE SAM’S VLOG:**\n**1.** Reflexive verbs (**me / te / se / nos / os / se**)\n**2.** Telling the time (**Es la una · y cuarto · menos**)\n**3.** Morning routine & sequencers (**primero · a pie**)\n**4.** Evening (**la merienda · antes / después de + inf.**)\n**5.** Boot verbs & GO gang (**e→ie · o→ue · salgo · voy**)\n**6.** Other people’s routines (**se levanta · fines de semana**)',
    { w: 700, size: 22, tab: 'EPISODE 3 ROADMAP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('vlog') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tilde') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('verbo') - 0.05, { conf: 'verbo', cast: { verbo: { x: 255, y: 455, s: 1.0, mood: 'shock', sweat: 1 } } })
    .shot(at('sol') - 0.05, { set: 'room', cast: { sol: { x: 215, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('cruz') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'sam', cast: { sam: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      sam:   { x: 185, y: 635, s: 0.44, mood: 'happy' },
      cruz:  { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tilde: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      verbo: { x: 808, y: 635, s: 0.44, mood: 'smug' },
      sol:   { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('sam', at('vlog') + 0.1, 2.8);
  d.lower('tilde', at('tilde') + 0.1, 2.8);
  d.lower('verbo', at('verbo') + 0.1, 2.8);
  d.lower('sol', at('sol') + 0.1, 2.6);
  d.lower('cruz', at('cruz') + 0.1, 3.0);

  d.shake(at('tilde') + 0.08, 9);
  d.shake(at('verbo') + 0.08, 9);
  d.shake(at('sol') + 0.08, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(cruzCard, at('cruz') + 0.08, end('cruz') + 0.2, 775, 375);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('vlog') - 0.05, end('sol') + 0.22, 0.22);
    op(vlogG, spVis);
    if (spVis > 0) {
      tr(vlogG, 780, 395, 0.94);
      op(r1.x, P(t, mid('tilde', 0.16), 0.25, pop));
      op(r2.x, P(t, mid('tilde', 0.65), 0.25, pop));
      op(r3.x, P(t, mid('verbo', 0.20), 0.25, pop));
      op(r4.x, P(t, mid('verbo', 0.62), 0.25, pop));
    }

    const stOn = t >= mid('sol', 0.30) && t <= end('sol') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 780, 122, 0.84); alertStamp.set(P(t, mid('sol', 0.30), 0.38, linear)); }
  };
});
