/* Scene 0: Cold open (no card). Room S3 (Spanish Club), Marina Cove School, Singapore.
   Sam reads Draft 1 of his 4-disaster weekend diary for Valencia;
   Tilde, Verbo, and Sol expose every error (hablo/comemos, jugé/tocé/ví,
   dos días hace/fuí/fue muy calor/fué, la semana pasado voy/mañana fui);
   Señora Cruz defines el pretérito; ¡NO ME DIGAS! Ep 13 Title Card with 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 25, fill: o.fill || 'rgba(18,20,44,0.95)', stroke: o.stroke || ES.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', esClassroom(d.bg));
  d.add('title', esTitle(d.bg, 'Ep 13: El pretérito — Talking About the Past'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('sam'); d.who('cruz'); d.who('tilde'); d.who('verbo'); d.who('sol');

  /* Location chip */
  const loc = pill('Room S3 · Marina Cove School · Singapore', { stroke: ES.gold });

  /* Showpiece: Sam's 4-Disaster Weekend Diary (Draft 1) */
  const diaryG = G(d.fg);
  E('rect', { x: -350, y: -246, width: 700, height: 492, rx: 22, fill: '#FFFDF5', stroke: '#92400E', 'stroke-width': 6 }, diaryG);
  E('rect', { x: -330, y: -226, width: 660, height: 50, rx: 12, fill: '#991B1B' }, diaryG);
  T(diaryG, 0, -193, 'SAM’S VALENCIA WEEKEND DIARY (DRAFT 1)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkRow = (y, num, sp, hint, bg, bd, tx) => {
    const r = G(diaryG); tr(r, 0, y);
    E('rect', { x: -320, y: -42, width: 640, height: 84, rx: 14, fill: bg, stroke: bd, 'stroke-width': 3 }, r);
    T(r, -302, -8, `${num}. ${sp}`, { size: 19, weight: 800, fill: '#1E293B' });
    T(r, -302, 22, hint, { size: 16, weight: 700, fill: tx, font: FB });
    const x = cross(r, 18, '#DC2626'); tr(x, 286, 0);
    return { r, x };
  };

  const r1 = mkRow(-118, 1, 'El sábado pasado mi hermana hablo y comemos churros.', 'missing accent on habló + present comemos!', '#FEF3C7', '#D97706', '#92400E');
  const r2 = mkRow(-22,  2, 'Luego jugé al fútbol, tocé la guitarra y ví una peli.', 'broken sounds jugé/tocé + illegal accent on ví!', '#EDE9FE', '#7C3AED', '#5B21B6');
  const r3 = mkRow(74,   3, 'Dos días hace fuí a la playa. Fue muy calor y fué genial.', 'backwards hace + illegal accents + fue muy calor!', '#FFE4E6', '#E11D48', '#9F1239');
  const r4 = mkRow(170,  4, 'La semana pasado voy al cine, ¡y mañana fui al parque!', 'semana pasado + past/present/future clash!', '#E0F2FE', '#0284C7', '#075985');

  const crashStamp = esStamp(d.fg, '¡TIME-TRAVEL CRASH!', '#EF4444');

  /* Señora Cruz definition card */
  const cruzCard = esCard(d.fg,
    '**EL PRETÉRITO — THE PRETERITE TENSE**\nSpanish’s storytelling tense for **finished actions**\nat a **definite time in the past**:\n“I went” (**fui**) · “we played” (**jugamos**) · “it was great” (**fue genial**)\n\nAccents matter more here than anywhere else!',
    { w: 690, size: 24, tab: 'ROOM S3 · SPANISH CLUB', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 6-Step Roadmap card */
  const roadCard = esCard(d.fg,
    '**6 STEPS TO RESCUE SAM’S DIARY:**\n**1.** Regular **-ar** verbs (**-é, -ó · hablo vs habló**)\n**2.** Regular **-er / -ir** (**-í, -ió · the ver trap**)\n**3.** Spelling guards (**-car → -qué, -gar → -gué, -zar → -cé · leer**)\n**4.** Big irregulars (**fui, hice, tuve, estuve, di · weather**)\n**5.** Past time phrases & opinions (**hace, pasado, lo pasé bomba**)\n**6.** All **three time frames** together (**ayer · hoy · mañana**)',
    { w: 700, size: 22, tab: 'EPISODE ROADMAP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 355] })
    .shot(at('diary') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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

  d.lower('sam', at('diary') + 0.1, 2.8);
  d.lower('tilde', at('tilde') + 0.1, 2.8);
  d.lower('verbo', at('verbo') + 0.1, 2.8);
  d.lower('sol', at('sol') + 0.1, 2.8);
  d.lower('cruz', at('cruz') + 0.1, 3.0);

  d.shake(at('tilde') + 0.08, 9);
  d.shake(at('verbo') + 0.08, 9);
  d.shake(at('sol') + 0.10, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(cruzCard, at('cruz') + 0.08, end('cruz') + 0.2, 775, 370);
  d.pop(roadCard, at('roadmap') + 0.08, end('roadmap') + 0.2, 780, 380);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const spVis = win(t, at('diary') - 0.05, end('sol') + 0.22, 0.22);
    op(diaryG, spVis);
    if (spVis > 0) {
      tr(diaryG, 780, 412, 0.90);
      op(r1.x, P(t, mid('tilde', 0.16), 0.25, pop));
      op(r3.x, P(t, mid('tilde', 0.56), 0.25, pop));
      op(r2.x, P(t, mid('verbo', 0.35), 0.25, pop));
      op(r4.x, P(t, mid('sol', 0.35), 0.25, pop));
    }

    const stOn = t >= mid('sol', 0.42) && t <= end('sol') + 0.22;
    op(crashStamp, stOn ? 1 : 0);
    if (stOn) { tr(crashStamp, 715, 118, 0.66); crashStamp.set(P(t, mid('sol', 0.42), 0.38, linear)); }
  };
});
