/* Scene 0: Cold open (no card). Room S3 (Spanish Club), Marina Cove School, Singapore.
   Sam reads Draft 1 of his 4-text WhatsApp chat to Carmen about free time and weekend plans;
   Verbo, Tilde, and Sol catch every disaster (Juego la guitarra + salo, Me gusta los videojuegos +
   las noticias es aburrido, El sábado siempre + a el cine, ¿Quieres vas? + puedemos + tengo estudiar);
   Señora Cruz frames ¿Qué haces en tu tiempo libre?; ¡NO ME DIGAS! Ep 6 Title Card with all 5 cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,20,44,0.95)', stroke: o.stroke || ES.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', esClassroom(d.bg));
  d.add('title', esTitle(d.bg, 'Ep 6: El tiempo libre — Free Time'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('sam'); d.who('cruz'); d.who('tilde'); d.who('verbo'); d.who('sol');

  /* Location chip */
  const loc = pill('Room S3 · Marina Cove School · Singapore', { stroke: ES.gold });

  /* Showpiece: Sam's 4-Disaster WhatsApp Chat Draft 1 Phone Card */
  const chatG = G(d.fg);
  E('rect', { x: -348, y: -252, width: 696, height: 504, rx: 24, fill: '#F0FDF4', stroke: '#0F766E', 'stroke-width': 6 }, chatG);
  E('rect', { x: -328, y: -234, width: 656, height: 54, rx: 14, fill: '#075E54' }, chatG);
  T(chatG, -304, -199, 'WhatsApp · Carmen (Madrid) — DRAFT 1', { size: 22, weight: 800, fill: '#FFE45C' });
  E('circle', { cx: 300, cy: -207, r: 9, fill: '#4ADE80' }, chatG);

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(chatG); tr(r, 0, y);
    E('rect', { x: -318, y: -44, width: 636, height: 86, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -300, -10, `${num}. ${sp}`, { size: 17.5, weight: 800, fill: '#0F172A' });
    T(r, -300, 22, hint, { size: 15.5, weight: 700, fill: tx, font: FB });
    const x = cross(r, 16, '#DC2626'); tr(x, 292, 0);
    return { r, x };
  };

  const r1 = mkRow(-120, 1, 'Juego la guitarra y salo con mis amigos.', 'wrong verb (juego) for instrument + irregular yo salgo!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-22,  2, 'Me gusta los videojuegos, pero las noticias es aburrido.', 'missing -n on gustan + las noticias is feminine plural!', '#FFE4E6', '#E11D48', '#9F1239');
  const r3 = mkRow(76,   3, 'El sábado siempre voy a el cine con mi hermano.', 'habit needs los sábados + lock a + el into al!', '#E0F2FE', '#0284C7', '#075985');
  const r4 = mkRow(174,  4, '¿Quieres vas al cine? No puedemos porque tengo estudiar.', 'two conjugated verbs + outside boot + missing que!', '#EDE9FE', '#7C3AED', '#5B21B6');

  const alertStamp = esStamp(d.fg, '¡GRAMMAR ALERT!', '#EF4444');

  /* Señora Cruz welcome card */
  const cruzCard = esCard(d.fg,
    '**¿QUÉ HACES EN TU TIEMPO LIBRE?**\nWhat do you do in your free time?\n\nToday we build **hobbies**, **gustar & preferir**,\n**5-part extended sentences**, **agreeing TV & music opinions**,\nand **weekend cinema plans** with **voy a** + infinitive!',
    { w: 690, size: 24, tab: 'ROOM S3 · SPANISH CLUB', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = esCard(d.fg,
    '**5 STEPS TO SAVE SAM’S CHAT:**\n**1.** Activities (**tocar vs jugar a · voy / salgo / juego**)\n**2.** Likes & dislikes (**gustar · encantar · preferir**)\n**3.** 5-part sentences (**when · what · where · who · opinion**)\n**4.** TV, films & music (**agreeing adjectives · las noticias**)\n**5.** Making plans (**¿Quieres salir? · boot verbs · voy a**)',
    { w: 695, size: 23, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('draft') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('verbo') - 0.05, { conf: 'verbo', cast: { verbo: { x: 250, y: 455, s: 0.98, mood: 'shock', sweat: 1 } } })
    .shot(at('tilde') - 0.05, { conf: 'tilde', cast: { tilde: { x: 250, y: 445, s: 1.02, mood: 'shock', sweat: 1 } } })
    .shot(at('sol') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('cruz') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('roadmap') - 0.05, { conf: 'sam', cast: { sam: { x: 250, y: 465, s: 1.0, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      sam:   { x: 185, y: 635, s: 0.44, mood: 'happy' },
      cruz:  { x: 392, y: 635, s: 0.44, mood: 'happy' },
      tilde: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      verbo: { x: 808, y: 635, s: 0.44, mood: 'smug' },
      sol:   { x: 1015, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('sam', at('draft') + 0.1, 2.8);
  d.lower('verbo', at('verbo') + 0.1, 2.8);
  d.lower('tilde', at('tilde') + 0.1, 2.8);
  d.lower('sol', at('sol') + 0.1, 2.8);
  d.lower('cruz', at('cruz') + 0.1, 3.0);

  d.shake(at('verbo') + 0.08, 9);
  d.shake(at('tilde') + 0.08, 9);
  d.shake(at('sol') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(cruzCard, at('cruz') + 0.08, end('cruz') + 0.2, 775, 375);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 380);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('draft') - 0.05, end('sol') + 0.22, 0.22);
    op(chatG, spVis);
    if (spVis > 0) {
      tr(chatG, 782, 412, 0.90);
      op(r1.x, P(t, mid('verbo', 0.18), 0.25, pop));
      op(r4.x, P(t, mid('verbo', 0.62), 0.25, pop));
      op(r2.x, P(t, mid('tilde', 0.22), 0.25, pop));
      op(r3.x, P(t, mid('tilde', 0.68), 0.25, pop));
    }

    const stOn = t >= mid('sol', 0.35) && t <= end('sol') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 710, 118, 0.68); alertStamp.set(P(t, mid('sol', 0.35), 0.38, linear)); }
  };
});
