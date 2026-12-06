/* Scene 2: Tengo que / debo / hay que (obligation).
   Covers Javier/Carmen/Mum discovery ("one engine, one passenger"),
   Showpiece 1: Custom SVG 3-Rule Obligation Cards (tener que / deber / hay que) +
   "Hay que = house rule; tengo que = my job",
   Showpiece 2: Custom SVG tener Boot Diagram (tengo -go, tienes/tiene/tienen e→ie,
   tenemos/tenéis outside the boot), deber + hay que (Singapore hawker centre),
   Negatives trap (No tengo que ≠ No debo), ¿Qué tienes que hacer en casa?, Worked Examples. */
scene('obligation', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: Kitchen drama + One engine, one passenger ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'ONE ENGINE, ONE PASSENGER!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kRows = [
    ['Javier:', '**Tengo que** **lavar** los platos.', 'I have to', ES.sky],
    ['Carmen:', '¡Y yo **tengo que** **sacar** la basura!', 'I have to', ES.coral],
    ['Su madre:', 'En esta casa, **hay que** **ayudar**.', 'everyone!', ES.gold],
  ].map(([who, sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -112 + i * 84);
    E('rect', { x: -322, y: -32, width: 644, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, who, { size: 20, weight: 800, fill: col });
    T(r, -172, 7, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, tag, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const engBar = G(discG); tr(engBar, 0, 166);
  E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: 'rgba(46,196,182,0.16)', stroke: ES.teal, 'stroke-width': 2.5 }, engBar);
  T(engBar, 0, -8, '**ENGINE (1st verb):** conjugated for who (**tengo / hay**)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(engBar, 0, 24, '**PASSENGER (2nd verb):** infinitive (**lavar / sacar / ayudar**)!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  /* 2. Showpiece 1: Custom SVG tener que / deber / hay que 3-Rule Cards ('threerules') */
  const rulesG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, rulesG);
  T(rulesG, 0, -196, '3 WAYS TO SAY WHAT HAS TO BE DONE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rCards = [
    {
      x: -222, col: ES.sky, num: 'RULE 1 · PERSONAL', head: 'tener que',
      plus: '+ infinitive', meaning: '= have to (my job)',
      ex1: 'Tengo que', ex2: 'planchar.', foot: 'changes with person',
    },
    {
      x: 0, col: ES.lilac, num: 'RULE 2 · DUTY', head: 'deber',
      plus: '+ infinitive', meaning: '= must / should',
      ex1: 'Todos deben', ex2: 'ayudar.', foot: 'regular -er verb',
    },
    {
      x: 222, col: ES.gold, num: 'RULE 3 · GENERAL', head: 'hay que',
      plus: '+ infinitive', meaning: '= one has to',
      ex1: 'Hay que', ex2: 'hacer la cama.', foot: 'NEVER changes!',
    },
  ].map(c => {
    const g = G(rulesG); tr(g, c.x, -16);
    E('rect', { x: -104, y: -152, width: 208, height: 304, rx: 16, fill: '#1B1F46', stroke: c.col, 'stroke-width': 3.5 }, g);
    E('rect', { x: -94, y: -142, width: 188, height: 32, rx: 8, fill: c.col }, g);
    T(g, 0, -120, c.num, { size: 14, weight: 800, anchor: 'middle', fill: '#121324', font: FB });
    T(g, 0, -70, c.head, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, -40, c.plus, { size: 18, weight: 800, anchor: 'middle', fill: c.col, font: FB });
    T(g, 0, -6, c.meaning, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    E('rect', { x: -90, y: 18, width: 180, height: 74, rx: 10, fill: 'rgba(255,255,255,0.07)' }, g);
    T(g, 0, 50, c.ex1, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 76, c.ex2, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 128, c.foot, { size: 15, weight: 800, anchor: 'middle', fill: c.col, font: FB });
    return g;
  });
  const rHook = G(rulesG); tr(rHook, 0, 186);
  E('rect', { x: -330, y: -28, width: 660, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, rHook);
  T(rHook, 0, 7, 'HOOK: **Hay que = house rule**  ·  **tengo que = my job!**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 3. Showpiece 2: Custom SVG tener Boot Diagram ('tenerboot') */
  const bootG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, bootG);
  T(bootG, 0, -200, 'TENER BOOT DIAGRAM — TENER QUE + INFINITIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inner boot canvas matching guide.ts boot diagram
  const bc = G(bootG); tr(bc, 0, 8);
  const bCells = [
    [-162, -132, 'yo', 'tengo', 'tengo que planchar', '#FDE68A', '#92400E'],
    [-162, -32,  'tú', 'tienes', 'tienes que cocinar', '#BAE6FD', '#0369A1'],
    [-162, 68,   'él / ella', 'tiene', 'tiene que pasear al perro', '#BAE6FD', '#0369A1'],
    [162,  -132, 'nosotros/as', 'tenemos', 'tenemos que quitar la mesa', '#BBF7D0', '#166534'],
    [162,  -32,  'vosotros/as', 'tenéis', 'tenéis que ordenar el cuarto', '#BBF7D0', '#166534'],
    [162,  68,   'ellos / ellas', 'tienen', 'tienen que lavar los platos', '#BAE6FD', '#0369A1'],
  ];
  bCells.forEach(([cx, cy, pro, fm, ex, fill, ink]) => {
    E('rect', { x: cx - 146, y: cy - 42, width: 292, height: 84, rx: 12, fill, stroke: '#1E293B', 'stroke-width': 3 }, bc);
    T(bc, cx - 130, cy - 12, pro, { size: 15, weight: 800, fill: ink, font: FB });
    T(bc, cx + 130, cy - 8, fm, { size: 25, weight: 800, anchor: 'end', fill: '#0F172A' });
    T(bc, cx, cy + 28, ex, { size: 16, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
  });
  // Bold L-shaped boot outline around yo, tú, él/ella, ellos/ellas!
  E('polygon', {
    points: '-316,-182 4,-182 4,16 316,16 316,118 -316,118',
    fill: 'none', stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linejoin': 'round',
  }, bc);

  // Legend strip at bottom
  E('rect', { x: -316, y: 146, width: 632, height: 58, rx: 12, fill: 'rgba(255,255,255,0.08)', stroke: ES.gold, 'stroke-width': 2 }, bc);
  E('rect', { x: -298, y: 166, width: 18, height: 18, rx: 4, fill: '#FDE68A' }, bc);
  T(bc, -272, 181, 'tengo (-go)', { size: 16, weight: 800, fill: '#FDE68A', font: FB });
  E('rect', { x: -138, y: 166, width: 18, height: 18, rx: 4, fill: '#BAE6FD' }, bc);
  T(bc, -112, 181, 'e → ie inside boot', { size: 16, weight: 800, fill: '#BAE6FD', font: FB });
  E('rect', { x: 82, y: 166, width: 18, height: 18, rx: 4, fill: '#BBF7D0' }, bc);
  T(bc, 108, 181, 'outside: plain ten-!', { size: 16, weight: 800, fill: '#BBF7D0', font: FB });

  /* 4. deber + hay que + Singapore Hawker Centre ('deberhay') */
  const dhCmp = esCompare(d.fg,
    { title: 'DEBER (REGULAR -ER)', col: ES.lilac, body: 'debo · debes · debe\ndebemos · debéis · deben\n\n**Debo ayudar más** en casa.\n**Todos deben ayudar.**' },
    { title: 'HAY QUE (NEVER CHANGES)', col: ES.gold, body: 'Rule for everyone!\n\nEn mi casa **hay que hacer**\nla cama cada día.\n\nSG Hawker Centre:\n**¡Hay que devolver la bandeja!**' },
    { w: 730 });

  /* 5. Negatives Trap ('negatives') */
  const negCmp = esCompare(d.fg,
    { title: 'NO TENGO QUE = NO NEED', col: ES.teal, body: '**No tengo que cocinar.**\n= I **don’t have to** cook.\n(It’s fine — no need!)\n\nNEVER means “mustn’t”!' },
    { title: 'NO DEBO = MUSTN’T', col: ES.bad, body: '**No debes planchar**\n**sin ayuda.**\n= You **mustn’t** iron\nwithout help!\n(Also: **no puedo**)' },
    { w: 730 });
  const negStamp = esStamp(d.fg, 'NO NEED ≠ MUSTN’T!', '#EF4444');

  /* 6. Asking & Answering ('ask') */
  const askCard = esCard(d.fg,
    '**ASKING & ANSWERING:**\nQ: **¿Qué tienes que hacer en casa?**\n(What do you have to do at home?)\n\nA: **Tengo que hacer la cama y sacar la basura.**\n\nShortcut: ONE **tengo que** covers TWO infinitives joined by **y**!',
    { w: 700, size: 23, tab: 'ASK A FRIEND', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED OBLIGATIONS**\n1. “My brothers have to wash the car” (thing = no personal a!):\n**Mis hermanos tienen que lavar el coche.**\n2. “We have to clear the table” (outside the boot!):\n**Tenemos que quitar la mesa.**\n3. School rule: **En el instituto hay que ordenar la clase.**\n4. To a friend: **No tienes que planchar.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('threerules') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('tenerboot') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('deberhay') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('negatives') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('ask') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(rulesG, at('threerules') + 0.06, end('threerules') + 0.2, 775, 388);
  d.pop(bootG, at('tenerboot') + 0.06, end('tenerboot') + 0.2, 775, 388);
  d.pop(dhCmp, at('deberhay') + 0.06, end('deberhay') + 0.2, 775, 375);
  d.pop(negCmp, at('negatives') + 0.06, end('negatives') + 0.2, 780, 345);
  d.pop(askCard, at('ask') + 0.06, end('ask') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    kRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    op(engBar, P(t, mid('discovery', 0.56), 0.25, pop));

    rCards.forEach((g, i) => op(g, P(t, mid('threerules', 0.06 + i * 0.20), 0.24, pop)));
    op(rHook, P(t, mid('threerules', 0.68), 0.25, pop));

    const stOn = t >= mid('negatives', 0.42) && t <= end('negatives') + 0.2;
    op(negStamp, stOn ? 1 : 0);
    if (stOn) { tr(negStamp, 780, 582, 0.78); negStamp.set(P(t, mid('negatives', 0.42), 0.38, linear)); }
  };
});
