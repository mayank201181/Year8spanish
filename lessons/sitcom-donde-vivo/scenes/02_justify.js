/* Scene 2: Justifying: porque es / hay / tiene (justify).
   Showpieces: (1) E-H-T-E 4-Verb Engine (Es / Hay / Tiene / Está — Every Home Tells Everything),
   (2) 10 Place Adjectives in 5 Opposite Pairs Board with masc/fem/plural agreement,
   estar + del location formula + stamp, Volume slider + double negative chunks,
   Spanish Flat Advert postcard, and both worked examples. */
scene('justify', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('cruz');

  /* 1. Discovery: 4 reasons for liking a town ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'FOUR REASONS — FOUR DIFFERENT VERBS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['porque **es** muy tranquilo', 'what it’s like', ES.sky],
    ['porque **hay** un parque grande', 'what there is', ES.teal],
    ['porque **tiene** una playa', 'what it has', ES.gold],
    ['porque **está** cerca del mar', 'where it is', ES.lilac],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, 8, sp, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 300, 8, tag, { size: 19, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });
  E('rect', { x: -322, y: 158, width: 644, height: 54, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, discG);
  T(discG, 0, 192, 'Learn all 4 as a set to justify almost any opinion!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* 2. Showpiece #1: E-H-T-E 4-Verb Engine ('ehte') */
  const engG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, engG);
  T(engG, 0, -198, 'E-H-T-E: EVERY HOME TELLS EVERYTHING', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hub = chip(engG, 'porque (because)   ·   ya que (since / as)', { size: 20, h: 42, fill: '#1E293B', stroke: ES.gold, sw: 3, color: '#FFFFFF' });
  tr(hub, 0, -142);

  const pods = [
    ['E', 'es + adj', 'what it’s like', 'es tranquilo', ES.sky, -246],
    ['H', 'hay + noun', 'never changes!', 'hay parques', ES.teal, -82],
    ['T', 'tiene + noun', 'what it has', 'tiene playa', ES.gold, 82],
    ['E', 'está + place', 'where it is', 'está cerca', ES.lilac, 246],
  ].map(([ltr, verb, role, ex, col, px]) => {
    const ar = arrow(engG, px * 0.45, -118, px, -56, { color: col, width: 3.5, head: 12 });
    const p = G(engG); tr(p, px, 64);
    E('rect', { x: -74, y: -116, width: 148, height: 232, rx: 16, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, p);
    E('circle', { cx: 0, cy: -74, r: 26, fill: col }, p);
    T(p, 0, -64, ltr, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(p, 0, -20, verb, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(p, 0, 14, role, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    E('rect', { x: -64, y: 38, width: 128, height: 58, rx: 10, fill: 'rgba(255,255,255,0.07)' }, p);
    T(p, 0, 72, ex, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return { p, ar };
  });
  E('rect', { x: -322, y: 186, width: 644, height: 42, rx: 10, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2 }, engG);
  T(engG, 0, 213, '**hay** never changes: **hay un parque** · **hay dos parques**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Estar for location + del ('estar') */
  const estG = G(d.fg);
  const estForm = esFormula(estG, 'LOCATION = ESTÁ · REMEMBER DE + EL = DEL!', [
    { role: 'LOCATION', text: 'está', sub: 'NEVER es!', col: ES.lilac, size: 26 },
    { role: 'DISTANCE', text: 'cerca / lejos', sub: 'near / far', col: ES.sky, size: 20 },
    { role: 'DE + EL', text: 'del mar', sub: 'en la costa', col: ES.gold, size: 22 },
  ], { w: 710, stroke: ES.lilac });
  tr(estForm, 0, -90);
  const estCard = esCard(estG,
    'HOOK: **How you feel and where you are — that is when you use estar.**\n✓ **está cerca del mar** · **está lejos del centro** · **está en la costa**\n✗ NEVER **es cerca del mar**!',
    { w: 710, size: 22, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(estCard, 0, 102);
  const locStamp = esStamp(d.fg, 'LOCATION = ESTÁ!', '#F5B731');

  /* 4. Showpiece #2: 10 Place Adjectives (5 Opposite Pairs) ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -202, '10 PLACE ADJECTIVES — 5 OPPOSITE PAIRS (-O / -A)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pairs = [
    ['tranquilo / -a', 'quiet', 'ruidoso / -a', 'noisy', ES.sky, ES.coral],
    ['aburrido / -a', 'boring', 'animado / -a', 'lively', ES.coral, ES.good],
    ['bonito / -a', 'pretty', 'feo / -a', 'ugly', ES.good, ES.coral],
    ['sucio / -a', 'dirty', 'limpio / -a', 'clean', ES.coral, ES.teal],
    ['peligroso / -a', 'dangerous', 'seguro / -a', 'safe', ES.coral, ES.good],
  ].map(([lSp, lEn, rSp, rEn, lCol, rCol], i) => {
    const r = G(adjG); tr(r, 0, -142 + i * 68);
    E('rect', { x: -324, y: -26, width: 286, height: 52, rx: 12, fill: '#1E224A', stroke: lCol, 'stroke-width': 2.5 }, r);
    T(r, -308, 7, lSp, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(r, -52, 7, lEn, { size: 15, weight: 700, anchor: 'end', fill: lCol, font: FB });
    T(r, 0, 8, '↔', { size: 26, weight: 800, anchor: 'middle', fill: ES.gold });
    E('rect', { x: 38, y: -26, width: 286, height: 52, rx: 12, fill: '#1E224A', stroke: rCol, 'stroke-width': 2.5 }, r);
    T(r, 54, 7, rSp, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(r, 310, 7, rEn, { size: 15, weight: 700, anchor: 'end', fill: rCol, font: FB });
    return r;
  });
  E('rect', { x: -324, y: 176, width: 648, height: 52, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, adjG);
  T(adjG, 0, 209, 'Mi barrio es **tranquilo** · Mi ciudad es **tranquila** · Las calles son **ruidosas**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Volume words + Double negative chunks ('volume') */
  const volG = G(d.fg);
  const volForm = esFormula(volG, 'TURN THE VOLUME UP OR DOWN', [
    { role: 'A BIT (neg.)', text: 'un poco', sub: 'un poco sucio', col: ES.sky, size: 19 },
    { role: 'QUITE', text: 'bastante', sub: 'quite', col: ES.teal, size: 19 },
    { role: 'VERY', text: 'muy', sub: 'muy seguro', col: ES.gold, size: 22 },
    { role: 'TOO!', text: 'demasiado', sub: 'too noisy!', col: ES.coral, size: 18 },
  ], { w: 720, stroke: ES.gold });
  tr(volForm, 0, -96);
  const volCard = esCard(volG,
    '**TWO MUST-KNOW CHUNKS + DOUBLE NEGATIVE**\n✓ **Hay mucho que hacer.** — There’s a lot to do.\n✓ **No hay nada que hacer.** — Needs BOTH **no** and **nada**!\nDrop articles after **no hay**: **No hay cine. No hay tiendas.**',
    { w: 720, size: 22, stroke: ES.coral, boldFill: '#FFE45C' });
  tr(volCard, 0, 114);

  /* 6. Real-World Spanish Flat Advert + Balance ('realworld') */
  const rwCard = esCard(d.fg,
    '**REAL SPAIN: FLAT ADVERTS & HOLIDAY REVIEWS**\n• **zona tranquila** (quiet area) · **cerca del metro**\n• **barrio animado** (lively area) · **a cinco minutos de la playa**\n\nBalance with **pero**:\n**Me gusta mi barrio porque es seguro, pero no hay nada que hacer.**',
    { w: 710, size: 22, tab: 'REAL-WORLD SPAIN', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 7. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — OPINION + TWO REASONS**\n“I like my neighbourhood because it is safe and there are lots of parks.”\n→ **Me gusta mi barrio porque es seguro y hay muchos parques.**\n\nFeminine **la ciudad** (“dirty” → **sucia**):\n→ **No me gusta mi ciudad porque es sucia.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 8. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — ES, HAY OR ESTÁ?**\n“Málaga is great because it is on the coast and there is a lot to do.”\n• **genial** has one form for masculine & feminine\n• Location (“on the coast”) → **está en la costa**\n→ **Málaga es genial porque está en la costa y hay mucho que hacer.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('ehte') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('estar') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('adjectives') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('volume') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('realworld') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(engG, at('ehte') + 0.06, end('ehte') + 0.2, 775, 385);
  d.pop(estG, at('estar') + 0.06, end('estar') + 0.2, 780, 355);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 385);
  d.pop(volG, at('volume') + 0.06, end('volume') + 0.2, 780, 380);
  d.pop(rwCard, at('realworld') + 0.06, end('realworld') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.17), 0.22, pop)));
    pods.forEach(({ p, ar }, i) => {
      const k = P(t, mid('ehte', 0.20 + i * 0.16), 0.28, pop);
      op(p, k);
      ar.set(P(t, mid('ehte', 0.16 + i * 0.16), 0.26, linear));
    });
    pairs.forEach((r, i) => op(r, P(t, mid('adjectives', 0.06 + i * 0.12), 0.22, pop)));
    const stOn = t >= mid('estar', 0.56) && t <= end('estar') + 0.2;
    op(locStamp, stOn ? 1 : 0);
    if (stOn) { tr(locStamp, 780, 610, 0.80); locStamp.set(P(t, mid('estar', 0.56), 0.38, linear)); }
  };
});
