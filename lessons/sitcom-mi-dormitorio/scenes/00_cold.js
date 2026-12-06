/* Scene 0: Cold open (no card). Room S3 (Spanish Club), Marina Cove School, Singapore.
   Sam plays Draft 1 of his chaotic bedroom tour for his Spanish exchange partner Diego;
   Tilde, Verbo, and Sol catch every trap across all 4 lines (hay el sofá + dos cojínes,
   es al lado de el, una roja alfombra + mi cortinas son azul, No hay una televisión +
   tú armario); Señora Cruz sets up the 5 tools; ¡NO ME DIGAS! Ep 2 Title Card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,20,44,0.95)', stroke: o.stroke || ES.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', esClassroom(d.bg));
  d.add('title', esTitle(d.bg, 'Ep 2: Mi dormitorio — Furniture & Where Things Are'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('sam'); d.who('cruz'); d.who('tilde'); d.who('verbo'); d.who('sol');

  /* Location chip */
  const loc = pill('Room S3 · Marina Cove School · Singapore', { stroke: ES.gold });

  /* Showpiece: Sam's 4-Line Bedroom Tour Draft 1 Card */
  const tourG = G(d.fg);
  E('rect', { x: -348, y: -245, width: 696, height: 490, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, tourG);
  E('rect', { x: -328, y: -225, width: 656, height: 52, rx: 12, fill: '#991B1B' }, tourG);
  T(tourG, 0, -190, 'SAM’S BEDROOM TOUR FOR DIEGO (DRAFT 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(tourG); tr(r, 0, y);
    E('rect', { x: -318, y: -42, width: 636, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -8, `${num}. ${sp}`, { size: 20, weight: 800, fill: '#1E293B' });
    T(r, -298, 22, hint, { size: 16, weight: 700, fill: tx, font: FB });
    const x = cross(r, 18, '#DC2626'); tr(x, 284, 0);
    return { r, x };
  };

  const r1 = mkRow(-116, 1, 'En mi dormitorio hay el sofá y dos cojínes.', 'hay + el ✗ + stray plural accent on cojínes!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-20,  2, 'Mi cama es al lado de el escritorio.', 'es instead of está + unlocked de el!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r3 = mkRow(76,   3, 'Hay una roja alfombra y mi cortinas son azul.', 'colour before noun + missing plurals!', '#FFE4E6', '#E11D48', '#9F1239');
  const r4 = mkRow(172,  4, 'No hay una televisión, y tú armario es más grande.', 'extra una after no hay + tú means you!', '#E0F2FE', '#0284C7', '#075985');

  const alertStamp = esStamp(d.fg, '¡GRAMMAR ALERT!', '#EF4444');

  /* Señora Cruz welcome card */
  const cruzCard = esCard(d.fg,
    '**YOUR BEDROOM — ALL YOURS!**\nRescue all **4 lines** of Sam’s tour with 5 tools:\n**el / la** (furniture + plurals) · **del** (place)\n**hay** vs **está / están** · **colours & mi / mis**\n+ an exam-ready **5-question room paragraph**!',
    { w: 690, size: 24, tab: 'ROOM S3 · SPANISH CLUB', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = esCard(d.fg,
    '**5 STEPS TO RESCUE SAM’S BEDROOM TOUR:**\n**1.** Furniture vocabulary (**el / la · plurals & accents**)\n**2.** Prepositions of place (**encima de · debajo de · del**)\n**3.** **hay** vs **está / están** (**no hay** drop-article rule)\n**4.** Colours & possessives (**agreement · mi / mis / nuestro**)\n**5.** Describing my room (**compartir · upgrade kit**)',
    { w: 695, size: 23, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('tour') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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

  d.lower('sam', at('tour') + 0.1, 2.8);
  d.lower('tilde', at('tilde') + 0.1, 2.8);
  d.lower('verbo', at('verbo') + 0.1, 2.8);
  d.lower('sol', at('sol') + 0.1, 2.8);
  d.lower('cruz', at('cruz') + 0.1, 3.0);

  d.shake(at('tilde') + 0.08, 9);
  d.shake(at('verbo') + 0.08, 9);
  d.shake(at('sol') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(cruzCard, at('cruz') + 0.08, end('cruz') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 380);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('tour') - 0.05, end('sol') + 0.22, 0.22);
    op(tourG, spVis);
    if (spVis > 0) {
      tr(tourG, 780, 395, 0.94);
      op(r1.x, P(t, mid('tilde', 0.12), 0.25, pop));
      op(r4.x, P(t, mid('tilde', 0.65), 0.25, pop));
      op(r2.x, P(t, mid('verbo', 0.35), 0.25, pop));
      op(r3.x, P(t, mid('sol', 0.18), 0.25, pop));
    }

    const stOn = t >= mid('sol', 0.42) && t <= end('sol') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 975, 162, 0.62); alertStamp.set(P(t, mid('sol', 0.42), 0.38, linear)); }
  };
});
