/* Scene 4: Opinions about sport (opinions).
   Showpieces: Custom SVG 6-Step Opinion Ladder + intensifiers, Me gusta vs Me gustan
   subject-flip comparison, 9-Adjective Agreement Matrix (including agotador/agotadora
   and infinitives as masculine singular), porque vs ¿Por qué? twin alert + stamp,
   and worked examples from guide.ts. */
scene('opinions', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('sol'); d.who('cruz'); d.who('tilde');

  /* 1. Discovery: Two Grammar Riddles ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'RIDDLE 1: GUSTA vs GUSTAN', col: ES.sky, body: 'Me **gusta** el tenis.\nMe **gusta** jugar al tenis.\n\nMe **gustan** los deportes de equipo.\nMe **gustan** el tenis y el pádel.' },
    { title: 'RIDDLE 2: ADJECTIVE FORM', col: ES.coral, body: 'El fútbol es **divertido**.\nLa natación es **divertida**.\n\nHacer gimnasia es **divertido**.\n(Why masc. when gimnasia is la?)' },
    { w: 730 });

  /* 2. Gustar Subject-Flip ('gustar') */
  const gustG = G(d.fg);
  const gustCmp = esCompare(gustG,
    { title: 'ME GUSTA (SINGULAR)', col: ES.teal, body: '1 thing (KEEP **el / la**!):\nMe gusta **el** tenis.\n(NEVER me gusta tenis!)\n\n1 or 2+ **infinitives**:\nMe gusta **nadar y correr**.' },
    { title: 'ME GUSTAN (PLURAL)', col: ES.gold, body: 'Plural noun or 2+ nouns:\nMe gustan **los** deportes acuáticos.\nMe gustan **el tenis y el pádel**.\n\nThe sport is the **subject** —\nit “pleases” you!' },
    { w: 716 });
  tr(gustCmp, 0, -48);
  const pronBar = G(gustG); tr(pronBar, 0, 174);
  E('rect', { x: -358, y: -34, width: 716, height: 68, rx: 14, fill: 'rgba(20,22,48,0.96)', stroke: ES.lilac, 'stroke-width': 3 }, pronBar);
  T(pronBar, 0, -4, 'Same for **me encanta(n)** & **me interesa(n)** · Swap pronoun for others:', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(pronBar, 0, 22, '**¿Te gusta el rugby?** · **Le gusta el hockey.** · **Nos gustan los deportes de invierno.**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#7DD3FC', font: FB });

  /* 3. SHOWPIECE: Custom SVG 6-Step Opinion Ladder + Intensifiers ('ladder') */
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -192, 'THE 6-STEP OPINION LADDER + INTENSIFIERS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rungs = [
    ['Me encanta…', 'I love…', '#16A34A', '#DCFCE7', 316],
    ['Me gusta mucho…', 'I really like…', '#22C55E', '#DCFCE7', 290],
    ['Me gusta…', 'I like…', '#0EA5E9', '#E0F2FE', 264],
    ['No me gusta…', 'I don’t like…', '#F59E0B', '#FEF3C7', 238],
    ['No me gusta nada…', 'not at all…', '#F97316', '#FFEDD5', 220],
    ['Odio…', 'I hate…', '#EF4444', '#FEE2E2', 176],
  ].map(([sp, en, col, lt, bw], i) => {
    const r = G(ladG); tr(r, -132, -134 + i * 54);
    E('rect', { x: -200, y: -22, width: bw, height: 44, rx: 10, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, r);
    T(r, -186, 7, sp, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(r, -192 + bw + 10, 6, en, { size: 15, weight: 700, fill: lt, font: FB });
    return r;
  });

  // Intensifiers box on right
  const intBox = G(ladG); tr(intBox, 236, 2);
  E('rect', { x: -94, y: -156, width: 188, height: 312, rx: 16, fill: '#1E224A', stroke: ES.gold, 'stroke-width': 3 }, intBox);
  T(intBox, 0, -122, 'INTENSIFIERS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['muy', 'very', ES.good],
    ['bastante', 'quite', ES.sky],
    ['un poco', 'a bit', ES.gold],
    ['demasiado', 'too', ES.coral],
  ].forEach(([sp, en, col], k) => {
    const cy = -72 + k * 66;
    E('rect', { x: -76, y: cy - 22, width: 152, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, intBox);
    T(intBox, 0, cy, sp, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(intBox, 0, cy + 19, en, { size: 14, weight: 700, anchor: 'middle', fill: col, font: FB });
  });
  T(ladG, 0, 204, 'Combine rung + intensifier + adjective: **¡Me encanta porque es muy emocionante!**', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 4. 9-Adjective Agreement Matrix ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -190, '9 SPORT ADJECTIVES — AGREEMENT RULES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const adjGroups = [
    ['-o → -a (4 forms)', ES.sky, -112,
      '**divertido/a** (fun) · **aburrido/a** (boring) · **peligroso/a** (dangerous) · **sano/a** (healthy)'],
    ['-or → -ora (WATCH EXCEPTION!)', ES.coral, -18,
      '**agotador / agotadora** (exhausting) · pl. **agotadores/-as** → **La natación es agotadora.**'],
    ['-e & -l (same for el / la!)', ES.good, 76,
      '**emocionante(s)** (exciting) · **relajante(s)** (relaxing) · **difícil / difíciles** · **fácil / fáciles**'],
  ].map(([hd, col, y, body]) => {
    const r = G(adjG); tr(r, 0, y);
    E('rect', { x: -324, y: -38, width: 648, height: 78, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -10, hd, { size: 19, weight: 800, fill: col });
    T(r, -306, 20, body, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });
  const infBar = G(adjG); tr(infBar, 0, 178);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, infBar);
  T(infBar, 0, -4, 'INFINITIVE AS SUBJECT = MASCULINE SINGULAR!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(infBar, 0, 20, '**Hacer gimnasia es divertido.** · **Nadar es sano.**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Porque vs ¿Por qué? Twin Alert ('porque') */
  const pqCmp = esCompare(d.fg,
    { title: 'PORQUE (BECAUSE)', col: ES.good, body: '**One word, NO accent!**\n\n**Porque es divertido.**\n(Because it is fun.)\n\nNEVER por que or porqué!' },
    { title: '¿POR QUÉ? (WHY?)', col: ES.gold, body: '**Two words + accent on é!**\n\n**¿Por qué te gusta el tenis?**\n(Why do you like tennis?)\n\nFrame with **¿ … ?**!' },
    { w: 720 });
  const pqStamp = esStamp(d.fg, 'ONE WORD, NO ACCENT!', '#22C55E');

  /* 6. Worked Examples 1 & 2 ('worked1', 'worked2') */
  const w1Card = esCard(d.fg,
    '**WORKED CHECKS — GUSTAR & AGREEMENT**\nPlural subject → **Me gustan los deportes de equipo.**\nTwo infinitives (still singular!) → **Me gusta jugar al voleibol y nadar.**\nFeminine **-or** → **La natación es agotadora.**\nFeminine **-o** → **La gimnasia es peligrosa.**',
    { w: 710, size: 22, tab: 'WORKED CHECKS 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  const w2Card = esCard(d.fg,
    '**WORKED CHECKS — OPINION + REASON + CONTRAST**\n**Mi deporte preferido es el fútbol porque es divertido,\npero no me gusta el golf porque es aburrido.**\n\nWith **-e** adjective (unchanged for gender):\n**Mi deporte preferido es el baloncesto porque es emocionante.**',
    { w: 710, size: 22, tab: 'EXTENDED OPINIONS', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('gustar') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('adjectives') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('porque') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(gustG, at('gustar') + 0.06, end('gustar') + 0.2, 775, 385);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.2, 778, 385);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 778, 385);
  d.pop(pqCmp, at('porque') + 0.06, end('porque') + 0.2, 780, 338);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    rungs.forEach((r, i) => op(r, P(t, mid('ladder', 0.05 + i * 0.09), 0.22, pop)));
    op(intBox, P(t, mid('ladder', 0.56), 0.25, pop));
    adjGroups.forEach((r, i) => op(r, P(t, mid('adjectives', 0.08 + i * 0.20), 0.24, pop)));
    op(infBar, P(t, mid('adjectives', 0.68), 0.24, pop));
    const stOn = t >= mid('porque', 0.38) && t <= end('porque') + 0.2;
    op(pqStamp, stOn ? 1 : 0);
    if (stOn) { tr(pqStamp, 780, 568, 0.72); pqStamp.set(P(t, mid('porque', 0.38), 0.38, linear)); }
  };
});
