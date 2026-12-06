/* Scene 0: Cold open (no card). Room S3 (Spanish Club), Marina Cove School, Singapore.
   Sam auditions for Marina Cove's Spanish TV Weather Bulletin (Take 1) with 4 classic Year 8
   disasters; Tilde, Verbo, and Sol interrupt; Señora Cruz introduces the 4 weather families
   and 3-tense goal sentence; ¡NO ME DIGAS! Ep 8 Title Card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,20,44,0.95)', stroke: o.stroke || ES.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', esClassroom(d.bg));
  d.add('title', esTitle(d.bg, 'Ep 8: ¿Qué tiempo hace? — The Weather'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('sam'); d.who('cruz'); d.who('tilde'); d.who('verbo'); d.who('sol');

  /* Location chip */
  const loc = pill('Room S3 · Marina Cove School · Singapore', { stroke: ES.gold });

  /* Showpiece: Sam's 4-Disaster TV Weather Bulletin (Take 1) */
  const tvG = G(d.fg);
  E('rect', { x: -348, y: -248, width: 696, height: 496, rx: 22, fill: '#FFFDF5', stroke: '#0F172A', 'stroke-width': 6 }, tvG);
  E('rect', { x: -328, y: -228, width: 656, height: 52, rx: 12, fill: '#B91C1C' }, tvG);
  E('circle', { cx: -298, cy: -202, r: 9, fill: '#FFE45C' }, tvG);
  T(tvG, 10, -193, 'EL TIEMPO TV · SAM’S AUDITION (TAKE 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(tvG); tr(r, 0, y);
    E('rect', { x: -318, y: -42, width: 636, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -298, -8, `${num}. ${sp}`, { size: 20, weight: 800, fill: '#1E293B' });
    T(r, -298, 22, hint, { size: 16, weight: 700, fill: tx, font: FB });
    const x = cross(r, 19, '#DC2626'); tr(x, 282, 0);
    return { r, x };
  };

  const r1 = mkRow(-118, 1, 'En Enero hace muy calor y estoy calor.', 'Capital Enero + muy calor + estoy calor!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-22,  2, 'Madrid es en el centro y hace nublado.', 'es for location + hace instead of está!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r3 = mkRow(74,   3, 'Ayer hace sol y llovio en el W.', 'ayer + present + missing accent + W not O!', '#FFE4E6', '#E11D48', '#9F1239');
  const r4 = mkRow(170,  4, '¡Mañana van a llueve veintiuno grados!', 'van a llueve + unshortened veintiuno!', '#E0F2FE', '#0284C7', '#075985');

  const alertStamp = esStamp(d.fg, '¡ALERTA METEO!', '#EF4444');

  /* Señora Cruz welcome + 4 families & 3-tense goal card */
  const cruzCard = esCard(d.fg,
    '**SPANISH WEATHER “MAKES” HEAT: HACE CALOR!**\nFour families cover any sky: **hace… · llueve · está… · hay…**\n\nOUR 3-TENSE GOAL SENTENCE:\n**Ayer llovió, hoy hace sol y mañana va a hacer mucho calor.**',
    { w: 690, size: 24, tab: 'ROOM S3 · WEATHER LAB', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* Roadmap card */
  const roadCard = esCard(d.fg,
    '**5 STEPS TO SAVE SAM’S WEATHER AUDITION:**\n**1.** Four weather families (**hace · llueve · está · hay · mucho**)\n**2.** Seasons, lowercase months & Spain vs Singapore\n**3.** Spain weather map (**N · E · S · O · grados**)\n**4.** Habits (**cuando**), plans (**si**) & forecasts (**va a**)\n**5.** Yesterday’s past weather (**hizo · llovió · estuvo · hubo**)',
    { w: 690, size: 23, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('forecast') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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

  d.lower('sam', at('forecast') + 0.1, 2.8);
  d.lower('tilde', at('tilde') + 0.1, 2.8);
  d.lower('verbo', at('verbo') + 0.1, 2.8);
  d.lower('sol', at('sol') + 0.1, 2.8);
  d.lower('cruz', at('cruz') + 0.1, 3.0);

  d.shake(at('tilde') + 0.08, 9);
  d.shake(at('verbo') + 0.08, 9);
  d.shake(at('sol') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(cruzCard, at('cruz') + 0.08, end('cruz') + 0.2, 775, 365);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 385);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const tvVis = win(t, at('forecast') - 0.05, end('sol') + 0.22, 0.22);
    op(tvG, tvVis);
    if (tvVis > 0) {
      tr(tvG, 780, 412, 0.90);
      op(r1.x, P(t, mid('tilde', 0.12), 0.25, pop));
      op(r3.x, P(t, mid('tilde', 0.48), 0.25, pop));
      op(r4.x, P(t, mid('verbo', 0.55), 0.25, pop));
      op(r2.x, P(t, mid('sol', 0.18), 0.25, pop));
    }

    const stOn = t >= mid('sol', 0.40) && t <= end('sol') + 0.22;
    op(alertStamp, stOn ? 1 : 0);
    if (stOn) { tr(alertStamp, 705, 118, 0.68); alertStamp.set(P(t, mid('sol', 0.40), 0.38, linear)); }
  };
});
