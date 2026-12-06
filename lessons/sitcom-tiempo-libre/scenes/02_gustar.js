/* Scene 2: Gustar, encantar, interesar & preferir (gustar).
   Covers discovery (gustar = 'to please', N for 'numerous'), 6 indirect pronouns
   (me, te, le, nos, os, les + a before named person), 4-verb gustar family (encantar,
   chiflar, interesar, aburrir), 3 golden rules, Custom SVG 7-Rung Opinion Ladder,
   preferir (e→ie) boot verb table, and worked examples. */
scene('gustar', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('cruz'); d.who('sol'); d.who('tilde'); d.who('verbo');

  /* 1. Discovery: gustar = 'to please' + N for 'numerous' ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -198, 'GUSTAR = “TO PLEASE” · N FOR “NUMEROUS”', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gRows = [
    ['Me **gusta** la música.', '1 singular noun → gusta', ES.teal],
    ['Me **gusta** bailar y cantar.', '1 or more verbs (infinitives) → gusta', ES.teal],
    ['Me **gustan** los videojuegos.', 'plural noun (numerous!) → gustaN', ES.gold],
    ['✗ Yo gusto el cine.', 'NEVER! Cinema pleases me → Me gusta el cine.', ES.bad],
  ].map(([sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -124 + i * 82);
    E('rect', { x: -322, y: -32, width: 644, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, -3, sp, { size: 22, weight: 800, fill: '#FFFFFF', boldFill: col });
    T(r, -302, 23, note, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  const gFoot = G(discG); tr(gFoot, 0, 198);
  E('rect', { x: -322, y: -24, width: 644, height: 48, rx: 10, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, gFoot);
  T(gFoot, 0, 7, 'The thing you like is the **subject** — the verb agrees with IT!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. 6 Indirect Pronouns ('pronouns') */
  const pronTbl = esVerbTable(d.fg, 'WHO IS PLEASED? — INDIRECT PRONOUNS', [
    { pronoun: '(a mí)', form: 'me', gloss: 'Me gusta el rap.' },
    { pronoun: '(a ti)', form: 'te', gloss: '¿Te gustan las comedias?' },
    { pronoun: '(a él / ella / ud.)', form: 'le', gloss: 'A mi hermano le gusta dibujar.', boot: true },
    { pronoun: '(a nosotros/-as)', form: 'nos', gloss: 'Nos gusta ir al cine.' },
    { pronoun: '(a vosotros/-as)', form: 'os', gloss: '¿Os gustan los concursos?' },
    { pronoun: '(a ellos/-as / uds.)', form: 'les', gloss: 'A mis padres les gusta cocinar.', boot: true },
  ], { w: 740, stroke: ES.teal });

  /* 3. The Gustar Family ('family') */
  const famG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, famG);
  T(famG, 0, -190, 'THE SAME FAMILY — ALL WORK LIKE GUSTAR', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const famRows = [
    ['encantar', 'to love (delight)', 'Me **encantan** los dibujos animados.', ES.gold],
    ['chiflar', 'crazy about (Spain)', 'Me **chifla** el baloncesto.', ES.coral],
    ['interesar', 'to interest', 'Me **interesa** la música clásica.', ES.sky],
    ['aburrir', 'to bore', 'Me **aburren** las noticias.', ES.lilac],
  ].map(([vb, en, ex, col], i) => {
    const r = G(famG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -6, `${vb}`, { size: 24, weight: 800, fill: col });
    T(r, -135, -6, `(${en})`, { size: 18, weight: 700, fill: '#94A3B8', font: FB });
    T(r, -302, 24, ex, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 4. Three Golden Rules ('rules') */
  const rulesCard = esCard(d.fg,
    '**THREE GOLDEN RULES FOR GUSTAR:**\n**1.** Keep the article with general nouns:\n   **Me gusta la música** ✓   (NEVER **me gusta música** ✗)\n**2.** **Me encanta** is already strong —\n   NEVER write **me encanta mucho** or **muy encanta** ✗\n**3.** **No** goes BEFORE the pronoun:\n   **No me gustan nada los concursos.** ✓',
    { w: 705, size: 23, tab: 'TILDE’S 3 RULES', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 5. Showpiece: Custom SVG 7-Rung Opinion Ladder ('ladder') */
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -244, width: 710, height: 488, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -200, 'OPINION LADDER — STRONGEST TO WEAKEST', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Vertical rails
  E('rect', { x: -292, y: -172, width: 12, height: 394, rx: 6, fill: '#F5B731' }, ladG);
  E('rect', { x: 280, y: -172, width: 12, height: 394, rx: 6, fill: '#F5B731' }, ladG);
  const rungs = [
    ['me chifla', 'I’m crazy about it (Spain)', '#22C55E', '★★★★★'],
    ['me encanta', 'I love it (no mucho!)', '#4ADE80', '★★★★'],
    ['me gusta mucho', 'I really like it', '#2EC4B6', '★★★'],
    ['me gusta', 'I like it', '#5AB4E0', '★★'],
    ['no me gusta', 'I don’t like it', '#F59E0B', '★'],
    ['no me gusta nada', 'I don’t like it at all', '#FB7185', '✗'],
    ['odio (normal verb!)', 'I hate it — odio bailar', '#EF4444', '✗✗'],
  ].map(([sp, en, col, badge], i) => {
    const r = G(ladG); tr(r, 0, -144 + i * 56);
    E('rect', { x: -272, y: -23, width: 544, height: 46, rx: 10, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -252, 7, sp, { size: 19, weight: 800, fill: col });
    T(r, -46, 7, en, { size: 16, weight: 700, fill: '#F1F5F9', font: FB });
    T(r, 256, 7, badge, { size: 18, weight: 800, anchor: 'end', fill: col });
    return r;
  });

  /* 6. Preferir (e→ie) Boot Verb Table ('preferir') */
  const prefTbl = esVerbTable(d.fg, 'PREFERIR (e→ie) — NORMAL BOOT VERB', [
    { pronoun: 'yo', form: 'prefiero', gloss: 'Prefiero leer.', boot: true },
    { pronoun: 'tú', form: 'prefieres', gloss: '¿Qué prefieres?', boot: true },
    { pronoun: 'él / ella', form: 'prefiere', gloss: 'he / she prefers', boot: true },
    { pronoun: 'nosotros', form: 'preferimos', gloss: 'NO change (outside!)' },
    { pronoun: 'vosotros', form: 'preferís', gloss: 'NO change (outside!)' },
    { pronoun: 'ellos / ellas', form: 'prefieren', gloss: 'inside boot: e→ie!', boot: true },
  ], { w: 740, stroke: ES.lilac });

  /* 7. Worked 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED PRACTICE — GUSTAR & PREFERIR**\n“I love video games” (plural):\n**Me encantan los videojuegos.**\n“I like films” (plural + article): **Me gustan las películas.**\n\n“My brother likes reading, but prefers going out”:\n**A mi hermano le gusta leer, pero prefiere salir.**',
    { w: 700, size: 23, tab: 'WORKED EXAMPLES (1/2)', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 8. Worked 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED PRACTICE — ABURRIR & INTERESAR**\n“The news bores me” (**las noticias** = plural):\n**Me aburren las noticias.**\n\n“Documentaries interest us” (**los documentales** = plural):\n**Nos interesan los documentales.**\n(**nos** = who; **interesan** agrees with documentaries!)',
    { w: 700, size: 23, tab: 'WORKED EXAMPLES (2/2)', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pronouns') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('family') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('rules') - 0.05, { conf: 'tilde', cast: { tilde: { x: 250, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('ladder') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('preferir') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 390);
  d.pop(pronTbl, at('pronouns') + 0.06, end('pronouns') + 0.2, 775, 385);
  d.pop(famG, at('family') + 0.06, end('family') + 0.2, 775, 390);
  d.pop(rulesCard, at('rules') + 0.06, end('rules') + 0.2, 780, 380);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.2, 775, 390);
  d.pop(prefTbl, at('preferir') + 0.06, end('preferir') + 0.2, 775, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    gRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.05 + i * 0.16), 0.22, pop)));
    op(gFoot, P(t, mid('discovery', 0.68), 0.24, pop));
    famRows.forEach((r, i) => op(r, P(t, mid('family', 0.06 + i * 0.18), 0.22, pop)));
    rungs.forEach((r, i) => op(r, P(t, mid('ladder', 0.04 + i * 0.09), 0.20, pop)));
  };
});
