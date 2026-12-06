/* Scene 5: Past time phrases & opinions (timephrases).
   Showpieces: Custom SVG ¿Cuándo? Past Time Phrase Timeline (mirroring guide.ts),
   pasado agreement vs hace-first compare, esFormula Story Sequencers,
   past opinions (fue / lo pasé bomba), me gustó vs me gustaron, and worked answers. */
scene('timephrases', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('sol'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: 3-Group Sort ('discovery') */
  const sortG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, sortG);
  T(sortG, 0, -186, 'SORT THE TIME PHRASES — PAST · PRESENT · FUTURE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sortCols = [
    ['PAST (PRETERITE)', ES.lilac, ['ayer', 'anteayer', 'anoche', 'la semana pasada', 'hace dos días', 'el verano pasado'], -226],
    ['PRESENT', ES.teal, ['hoy', 'normalmente', 'los lunes'], 0],
    ['FUTURE', ES.gold, ['mañana', 'el año que viene', 'el sábado que viene'], 226],
  ].map(([hd, col, items, cx]) => {
    const g = G(sortG); tr(g, cx, 14);
    E('rect', { x: -104, y: -162, width: 208, height: 344, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -126, hd, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    items.forEach((txt, k) => T(g, 0, -82 + k * 42, txt, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  /* 2. Custom SVG Showpiece: ¿Cuándo? Past Time Phrase Timeline ('timeline') */
  const tlG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -192, '¿CUÁNDO? PAST TIME PHRASES TOWARDS HOY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Main timeline arrow
  const tlArr = arrow(tlG, -320, -12, 326, -12, { color: ES.gold, width: 5, head: 15 });

  // 7 chronological markers (alternating above/below so zero overlap!)
  const nodes = [
    [-280, true,  'el año pasado',    'last year',            ES.lilac],
    [-190, false, 'el mes pasado',    'last month',           ES.lilac],
    [-95,  true,  'la semana pasada', 'last week (fem.!)',    ES.sky],
    [0,    false, 'anteayer',         'day before yesterday', ES.sky],
    [95,   true,  'ayer',             'yesterday',            ES.teal],
    [186,  false, 'anoche',           'last night',           ES.teal],
    [282,  true,  'HOY',              'today (present!)',     ES.gold],
  ].map(([nx, up, sp, en, col], idx) => {
    const n = G(tlG); tr(n, nx, -12);
    const stemY = up ? -66 : 66;
    E('line', { x1: 0, y1: up ? -10 : 10, x2: 0, y2: stemY, stroke: col, 'stroke-width': 3 }, n);
    E('circle', { cx: 0, cy: 0, r: idx === 6 ? 12 : 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, n);
    const pillY = up ? -96 : 96;
    const pw = idx === 2 ? 174 : (idx === 6 ? 88 : 148);
    E('rect', { x: -pw / 2, y: pillY - 26, width: pw, height: 52, rx: 10, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, n);
    T(n, 0, pillY - 3, sp, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(n, 0, pillY + 17, en, { size: 12, weight: 700, anchor: 'middle', fill: col, font: FB });
    return n;
  });

  // Bottom mañana warning
  const manBar = G(tlG); tr(manBar, 0, 186);
  E('rect', { x: -332, y: -30, width: 664, height: 60, rx: 12, fill: 'rgba(255,107,107,0.16)', stroke: ES.coral, 'stroke-width': 2.5 }, manBar);
  T(manBar, 0, 6, 'MIND **mañana** (tomorrow)  vs  **ayer por la mañana / tarde** (yesterday morning / afternoon)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Pasado Agreement & Hace-First Compare ('pasadohace') */
  const phCmp = esCompare(d.fg,
    { title: 'PASADO AGREES!', col: ES.coral, body: 'Masculine → **pasado**:\n**el año pasado**\n**el fin de semana pasado**\n\nFeminine → **pasada**:\n**la semana pasada**\n(NEVER **la semana pasado**!)' },
    { title: 'HACE + TIME = AGO', col: ES.good, body: 'Put **hace** FIRST!\n(“it makes two days”)\n\n**hace dos días** (2 days ago)\n**hace una semana**\n**hace un mes**\n(NEVER **dos días hace**!)' },
    { w: 730 });

  /* 4. Story Sequencers Formula ('sequence') */
  const seqG = G(d.fg);
  const seqForm = esFormula(seqG, 'SEQUENCING A STORY IN THE PAST', [
    { role: 'START', text: 'primero', sub: 'first', col: ES.sky, size: 22 },
    { role: 'NEXT', text: 'luego / después', sub: 'then / after', col: ES.teal, size: 18 },
    { role: 'LATER', text: 'más tarde', sub: 'later', col: ES.lilac, size: 20 },
    { role: 'END', text: 'al final', sub: 'finally', col: ES.gold, size: 22 },
  ], { w: 716, stroke: ES.gold });
  tr(seqForm, 0, -90);
  const priyaCard = esCard(seqG,
    '**PRIYA ON ORCHARD ROAD:**\n**Primero** tomamos el MRT a Orchard Road.\n**Luego** compré una camiseta y **después** comimos.\n**Al final** volvimos a casa a las seis. **¡Lo pasé bomba!**',
    { w: 716, size: 22, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(priyaCard, 0, 118);

  /* 5. Past Opinions Showcase ('opinions') */
  const opCard = esCard(d.fg,
    '**GIVING OPINIONS ABOUT THE PAST**\nUse **fue** (it was) + adjective / noun:\n  **Fue genial / estupendo / increíble / divertido.**\n  **Fue aburrido / un rollo / un desastre.**\n\nOr **lo pasé** (I spent it / had a … time):\n  **¡Lo pasé bomba!**  ·  **Lo pasé bien / mal / fatal.**\n  (For “we”: **Lo pasamos bomba!**)',
    { w: 705, size: 22, tab: 'PAST OPINIONS', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 6. me gustó vs me gustaron Compare ('gusto') */
  const gusCmp = esCompare(d.fg,
    { title: 'SINGULAR (ONE THING)', col: ES.sky, body: '**Me gustó mucho.**\n(I liked it a lot.)\n\n**Me encantó.**\n(I loved it.)\n\n**No me gustó nada.**' },
    { title: 'PLURAL (2+ THINGS)', col: ES.good, body: '**Me gustaron los churros.**\n(I liked the churros!)\n\nNEVER write:\n**me gustó los churros** ✗\n(Matches **gusta / gustan**!)' },
    { w: 730 });

  /* 7. Worked Answers ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED ANSWERS — TIME + SEQUENCING + OPINION**\n“Two days ago I went to the park”:\n→ **Hace dos días fui al parque.**\n“Last week” (fem.) → **la semana pasada**\n\nSequence & opinion:\n→ **Primero fui al centro, luego comí con mis amigos**\n   **y al final volví a casa. ¡Lo pasé bomba!**',
    { w: 710, size: 21, tab: 'WORKED ANSWERS', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pasadohace') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('sequence') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('opinions') - 0.05, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gusto') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(sortG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 380);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 778, 385);
  d.pop(phCmp, at('pasadohace') + 0.06, end('pasadohace') + 0.2, 780, 375);
  d.pop(seqG, at('sequence') + 0.06, end('sequence') + 0.2, 778, 380);
  d.pop(opCard, at('opinions') + 0.06, end('opinions') + 0.2, 775, 375);
  d.pop(gusCmp, at('gusto') + 0.06, end('gusto') + 0.2, 780, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    sortCols.forEach((c, i) => op(c, P(t, mid('discovery', 0.06 + i * 0.24), 0.24, pop)));
    tlArr.set(P(t, mid('timeline', 0.05), 0.45, ease));
    nodes.forEach((n, i) => op(n, P(t, mid('timeline', 0.08 + i * 0.09), 0.22, pop)));
    op(manBar, P(t, mid('timeline', 0.54), 0.24, pop));
  };
});
