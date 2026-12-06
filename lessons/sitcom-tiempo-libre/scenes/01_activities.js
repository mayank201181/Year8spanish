/* Scene 1: Free-time activities (activities).
   Covers discovery (6 guessable cognates + TOCar = TOuCh vs jugar a),
   all 16 activity chunks across two 2×4 boards (with yo forms & feminine la tele / la bici),
   regular present tense (escuchar, leer, salir with irregular yo salgo),
   three key irregulars (ir, ver, jugar u→ue), little words that matter (al vs a los,
   ir de compras, tocar no a, escuchar built-in 'to'), and worked examples. */
scene('activities', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: 6 Cognates + TOCar = TOuCh ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -198, 'SPOT THE COGNATES & THE “PLAY” RULE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cogItems = [
    ['chatear', 'chat online', -216, -130],
    ['cocinar', 'cook (cuisine)', 0, -130],
    ['bailar', 'dance (ballet)', 216, -130],
    ['navegar por internet', 'surf the net', -216, -48],
    ['sacar fotos', 'take photos', 0, -48],
    ['montar en bici', 'ride a bike', 216, -48],
  ].map(([sp, en, cx, cy]) => {
    const b = G(discG); tr(b, cx, cy);
    E('rect', { x: -102, y: -32, width: 204, height: 66, rx: 12, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 20, en, { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    return b;
  });

  const playBox = G(discG); tr(playBox, 0, 106);
  E('rect', { x: -324, y: -96, width: 312, height: 196, rx: 16, fill: 'rgba(46,196,182,0.16)', stroke: ES.teal, 'stroke-width': 3 }, playBox);
  T(playBox, -168, -60, 'TOCAR = TOUCH', { size: 22, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(playBox, -168, -22, 'Instruments (keys/strings)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(playBox, -168, 22, '**Toco la guitarra.**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(playBox, -168, 60, 'NO “a” · keep el / la!', { size: 17, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  E('rect', { x: 12, y: -96, width: 312, height: 196, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 3 }, playBox);
  T(playBox, 168, -60, 'JUGAR A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(playBox, 168, -22, 'Games & sports', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(playBox, 168, 22, '**Juego a los videojuegos.**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(playBox, 168, 60, 'Never “juego la guitarra”!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* Helper: 8-chunk Activity Board */
  const mkBoard = (title, items, footText, accent) => {
    const g = G(d.fg);
    E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: accent, 'stroke-width': 4 }, g);
    T(g, 0, -198, title, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const cards = items.map(([inf, yo, en], i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const cx = col === 0 ? -166 : 166, cy = -124 + row * 84;
      const b = G(g); tr(b, cx, cy);
      E('rect', { x: -156, y: -34, width: 312, height: 70, rx: 12, fill: '#1E224A', stroke: col === 0 ? ES.sky : ES.teal, 'stroke-width': 2.5 }, b);
      T(b, -142, -5, inf, { size: 17, weight: 800, fill: '#FFFFFF' });
      T(b, -142, 21, `yo: **${yo}** · ${en}`, { size: 15, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });
      return b;
    });
    const ft = G(g); tr(ft, 0, 200);
    E('rect', { x: -322, y: -24, width: 644, height: 48, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, ft);
    T(ft, 0, 7, footText, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return { g, cards, ft };
  };

  /* 2. Board 1 ('chunks1') */
  const b1 = mkBoard('16 ACTIVITY CHUNKS — BOARD 1 (1–8)', [
    ['ver la tele', 'veo', 'watch TV'],
    ['escuchar música', 'escucho', 'listen to music'],
    ['leer', 'leo', 'read'],
    ['salir con mis amigos', 'salgo', 'go out w/ friends'],
    ['ir al cine', 'voy', 'go to the cinema'],
    ['ir de compras', 'voy', 'go shopping'],
    ['jugar a los videojuegos', 'juego', 'play video games'],
    ['tocar la guitarra / el piano', 'toco', 'play guitar / piano'],
  ], 'Learn verb + partner words together as one chunk!', ES.gold);

  /* 3. Board 2 ('chunks2') */
  const b2 = mkBoard('16 ACTIVITY CHUNKS — BOARD 2 (9–16)', [
    ['bailar', 'bailo', 'dance'],
    ['cantar', 'canto', 'sing'],
    ['dibujar', 'dibujo', 'draw'],
    ['navegar por internet', 'navego', 'surf the internet'],
    ['chatear', 'chateo', 'chat online'],
    ['sacar fotos', 'saco', 'take photos'],
    ['cocinar', 'cocino', 'cook'],
    ['montar en bici', 'monto', 'ride my bike'],
  ], '**la tele** (la televisión) & **la bici** (la bicicleta) — both feminine!', ES.teal);

  /* 4. Regular Present Tense ('regulars') */
  const regG = G(d.fg);
  E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, regG);
  T(regG, 0, -198, 'REGULAR PRESENT TENSE (DROP -AR / -ER / -IR)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const regCols = [
    { head: 'escuchar (-ar)', col: ES.sky, forms: ['escucho', 'escuchas', 'escucha', 'escuchamos', 'escucháis', 'escuchan'] },
    { head: 'leer (-er)', col: ES.teal, forms: ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'] },
    { head: 'salir (-ir)', col: ES.coral, forms: ['salgo ★', 'sales', 'sale', 'salimos', 'salís', 'salen'] },
  ];
  const prons = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / -as'];
  regCols.forEach((c, ci) => {
    const bx = -152 + ci * 184;
    E('rect', { x: bx - 84, y: -168, width: 168, height: 326, rx: 12, fill: '#1E224A', stroke: c.col, 'stroke-width': 2.5 }, regG);
    T(regG, bx, -136, c.head, { size: 19, weight: 800, anchor: 'middle', fill: c.col });
    c.forms.forEach((f, ri) => {
      const hi = f.includes('★');
      if (hi) E('rect', { x: bx - 74, y: -112 + ri * 44, width: 148, height: 36, rx: 8, fill: 'rgba(245,183,49,0.22)' }, regG);
      T(regG, bx, -86 + ri * 44, f, { size: 20, weight: hi ? 800 : 700, anchor: 'middle', fill: hi ? '#FFE45C' : '#FFFFFF' });
    });
  });
  prons.forEach((p, ri) => T(regG, -340, -86 + ri * 44, p, { size: 17, weight: 700, fill: '#94A3B8', font: FB }));
  E('rect', { x: -332, y: 176, width: 664, height: 48, rx: 10, fill: 'rgba(255,107,107,0.18)', stroke: ES.coral, 'stroke-width': 2.5 }, regG);
  T(regG, 0, 207, '**salir** → irregular **yo salgo** (just like **hacer → hago deporte**)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Three Key Irregulars ('irregulars') */
  const irrG = G(d.fg);
  E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, irrG);
  T(irrG, 0, -198, 'THREE KEY IRREGULARS YOU USE ALL THE TIME', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const irrCols = [
    { head: 'ir (to go)', col: ES.gold, forms: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'] },
    { head: 'ver (to watch)', col: ES.teal, forms: ['veo ★', 'ves', 've', 'vemos', 'veis', 'ven'] },
    { head: 'jugar (u→ue)', col: ES.lilac, forms: ['juego ★', 'juegas ★', 'juega ★', 'jugamos', 'jugáis', 'juegan ★'] },
  ];
  irrCols.forEach((c, ci) => {
    const bx = -152 + ci * 184;
    E('rect', { x: bx - 84, y: -168, width: 168, height: 326, rx: 12, fill: '#1E224A', stroke: c.col, 'stroke-width': 2.5 }, irrG);
    T(irrG, bx, -136, c.head, { size: 19, weight: 800, anchor: 'middle', fill: c.col });
    c.forms.forEach((f, ri) => {
      const hi = f.includes('★');
      if (hi) E('rect', { x: bx - 74, y: -112 + ri * 44, width: 148, height: 36, rx: 8, fill: 'rgba(245,183,49,0.20)' }, irrG);
      T(irrG, bx, -86 + ri * 44, f.replace(' ★', ''), { size: 20, weight: hi ? 800 : 700, anchor: 'middle', fill: hi ? '#FFE45C' : '#FFFFFF' });
    });
  });
  prons.forEach((p, ri) => T(irrG, -340, -86 + ri * 44, p, { size: 17, weight: 700, fill: '#94A3B8', font: FB }));
  E('rect', { x: -332, y: 176, width: 664, height: 48, rx: 10, fill: 'rgba(168,130,255,0.18)', stroke: ES.lilac, 'stroke-width': 2.5 }, irrG);
  T(irrG, 0, 207, 'Everyday verbs keep old shapes — just like English **go / went**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Little Words That Matter ('littlewords') */
  const litCmp = esCompare(d.fg,
    { title: 'CONTRACTIONS (a + el = al)', col: ES.gold, body: 'Two vowels bump → lock!\n**voy al cine** (a + el)\n**juego al fútbol** (a + el)\n\nNEVER locks with **la / los**:\n**voy a la playa**\n**juego a los videojuegos**' },
    { title: 'NO EXTRA LITTLE WORDS!', col: ES.teal, body: 'Shopping (no article):\n**voy de compras**\n\nInstruments (NO **a**):\n**toco el piano** ✓\n\n**escuchar** = listen **to**:\n**escucho música** ✓' },
    { w: 730 });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED PRACTICE — CHECK VERB & LITTLE WORDS!**\nGuitar + music: **Toco la guitarra y escucho música.**\nOut with friends (yo): **Salgo con mis amigos.**\n\nMy brother (él → **va** + **al**): **Mi hermano va al cine.**\nWe watch TV (**nosotros**): **Vemos la tele.**',
    { w: 700, size: 23, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chunks1') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('chunks2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('regulars') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('irregulars') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('littlewords') - 0.05, { conf: 'tilde', cast: { tilde: { x: 250, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 390);
  d.pop(b1.g, at('chunks1') + 0.06, end('chunks1') + 0.2, 775, 390);
  d.pop(b2.g, at('chunks2') + 0.06, end('chunks2') + 0.2, 775, 390);
  d.pop(regG, at('regulars') + 0.06, end('regulars') + 0.2, 775, 390);
  d.pop(irrG, at('irregulars') + 0.06, end('irregulars') + 0.2, 775, 390);
  d.pop(litCmp, at('littlewords') + 0.06, end('littlewords') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    cogItems.forEach((b, i) => op(b, P(t, mid('discovery', 0.05 + i * 0.07), 0.22, pop)));
    op(playBox, P(t, mid('discovery', 0.48), 0.28, pop));
    b1.cards.forEach((c, i) => op(c, P(t, mid('chunks1', 0.04 + i * 0.09), 0.22, pop)));
    op(b1.ft, P(t, mid('chunks1', 0.78), 0.24, pop));
    b2.cards.forEach((c, i) => op(c, P(t, mid('chunks2', 0.04 + i * 0.09), 0.22, pop)));
    op(b2.ft, P(t, mid('chunks2', 0.74), 0.24, pop));
  };
});
