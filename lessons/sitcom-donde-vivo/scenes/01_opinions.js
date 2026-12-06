/* Scene 1: Giving opinions: me gusta, me encanta… (opinions).
   Showpieces: (1) Custom SVG me gusta vs me gustan Singular/Plural Switchboard
   ("The park pleases me"), (2) Custom SVG Opinion-Scale Thermometer (odio → me chifla),
   ordinary yo verbs (odio/prefiero e→ie), 4 opinion openers + KEEP QUE! stamp,
   asking & answering ¿Dónde vives?, and both worked examples. */
scene('opinions', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: 4 sentences ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'SPOT THE PATTERN: WHY THE -N?', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Me **gusta** vivir aquí.', 'infinitive (1 activity)', ES.sky],
    ['Me **gusta** mi barrio.', 'singular noun', ES.sky],
    ['Me **gustan** los parques.', 'plural noun → -n!', ES.gold],
    ['Me **encantan** las montañas.', 'plural noun → -n!', ES.coral],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 76);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, 8, sp, { size: 24, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 300, 8, tag, { size: 18, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const dFoot = G(discG); tr(dFoot, 0, 186);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, 'The verb agrees with the **THING** you like — NOT with you!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece #1: me gusta vs me gustan Singular/Plural Switch ('pleases') */
  const swG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, swG);
  T(swG, 0, -198, 'GUSTAR = “TO PLEASE” · SINGULAR vs PLURAL SWITCH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated Toggle Switch Track
  E('rect', { x: -110, y: -172, width: 220, height: 52, rx: 26, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, swG);
  T(swG, -55, -138, 'GUSTA', { size: 19, weight: 800, anchor: 'middle', fill: ES.sky });
  T(swG, 55, -138, 'GUSTAN', { size: 19, weight: 800, anchor: 'middle', fill: ES.gold });
  const swThumb = G(swG);
  E('rect', { x: -50, y: -21, width: 100, height: 42, rx: 21, fill: ES.sky, stroke: '#FFFFFF', 'stroke-width': 2.5 }, swThumb);
  const swTxt = T(swThumb, 0, 7, '1 THING', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  tr(swThumb, -55, -146);

  // Left panel: Singular / Infinitive
  const pSing = G(swG); tr(pSing, -165, 22);
  E('rect', { x: -158, y: -116, width: 316, height: 236, rx: 16, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3.5 }, pSing);
  T(pSing, 0, -80, 'SINGULAR / INFINITIVE', { size: 20, weight: 800, anchor: 'middle', fill: ES.sky });
  T(pSing, 0, -42, 'gusta · encanta · chifla', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pSing, 0, 2, '• Me gusta **vivir aquí**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#93C5FD', font: FB });
  T(pSing, 0, 38, '• Me gusta **mi barrio**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#93C5FD', font: FB });
  T(pSing, 0, 74, '• Me encanta **la playa**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#93C5FD', font: FB });
  T(pSing, 0, 104, '(Infinitive = -ar / -er / -ir)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right panel: Plural Noun
  const pPlur = G(swG); tr(pPlur, 165, 22);
  E('rect', { x: -158, y: -116, width: 316, height: 236, rx: 16, fill: '#1E224A', stroke: ES.gold, 'stroke-width': 3.5 }, pPlur);
  T(pPlur, 0, -80, 'PLURAL NOUNS → ADD -N', { size: 20, weight: 800, anchor: 'middle', fill: ES.gold });
  T(pPlur, 0, -42, 'gustan · encantan · chiflan', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pPlur, 0, 2, '• Me gustan **los parques**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDE68A', font: FB });
  T(pPlur, 0, 38, '• Me encantan **las montañas**.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDE68A', font: FB });
  T(pPlur, 0, 74, '• Me encantan **las playas**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDE68A', font: FB });
  T(pPlur, 0, 104, '✗ NEVER me gustan vivir!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -322, y: 164, width: 644, height: 54, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 2.5 }, swG);
  T(swG, 0, 198, 'HOOK: **“The park pleases me!”** — 1 park → gusta · 2 parks → gustan', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 3. Showpiece #2: Custom SVG Opinion-Scale Thermometer (odio → me chifla) ('scale') */
  const thermG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, thermG);
  T(thermG, 0, -206, 'LA ESCALA DE OPINIONES (ODIO → ME CHIFLA)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Custom thermometer tube on left (x = -255, y = -165 to +145)
  const thTube = G(thermG); tr(thTube, -262, 138);
  E('rect', { x: -18, y: -308, width: 36, height: 308, rx: 18, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 4 }, thTube);
  const thClipId = 'dvThermClip';
  const thCp = E('clipPath', { id: thClipId }, defs());
  E('rect', { x: -12, y: -302, width: 24, height: 302, rx: 12 }, thCp);
  const thFill = E('rect', { x: -12, y: -30, width: 24, height: 36, fill: linGrad('#22C55E', '#EF4444', true), 'clip-path': `url(#${thClipId})` }, thTube);
  E('circle', { cx: 0, cy: 14, r: 30, fill: '#EF4444', stroke: '#94A3B8', 'stroke-width': 4 }, thTube);
  T(thTube, 0, 21, '−', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(thTube, 0, -320, '+ POSITIVO', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7 Opinion Rungs from bottom (odio) to top (me chifla)
  const rungsData = [
    ['odio', 'I hate (strong!)', '#EF4444', 132],
    ['no me gusta(n) nada', 'I don’t like … at all (softer)', '#F87171', 82],
    ['no me gusta(n)', 'I don’t like', '#FB923C', 32],
    ['me gusta(n)', 'I like', '#FACC15', -18],
    ['me gusta(n) mucho', 'I really like', '#A3E635', -68],
    ['me encanta(n)', 'I love (✗ never mucho!)', '#34D399', -118],
    ['me chifla(n)', 'I’m crazy about (Spain)', '#2EC4B6', -168],
  ];
  const rungEls = rungsData.map(([sp, en, col, ry]) => {
    const r = G(thermG); tr(r, 42, ry);
    E('line', { x1: -280, y1: 0, x2: -252, y2: 0, stroke: col, 'stroke-width': 3 }, r);
    E('rect', { x: -250, y: -21, width: 530, height: 42, rx: 10, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -234, 7, sp, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, 266, 7, en, { size: 16, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  E('rect', { x: -322, y: 178, width: 644, height: 48, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: ES.coral, 'stroke-width': 2.5 }, thermG);
  T(thermG, 0, 209, '**no** goes BEFORE **me**: **No me gusta nada vivir aquí.**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. Ordinary yo verbs: odio & prefiero ('ordinary') */
  const ordCmp = esCompare(d.fg,
    { title: 'GUSTAR-TYPE VERBS', col: ES.sky, body: 'Thing liked = subject:\n**Me gusta** el barrio.\n**Me gustan** los parques.\n\n(adds **-n** for plurals!)' },
    { title: 'ORDINARY YO VERBS', col: ES.good, body: 'YOU = subject → NEVER **-n**:\n**Odio** el ruido.\n**Odio** las ciudades grandes.\n\n**preferir (e→ie)**:\n**Prefiero** vivir en la costa.' },
    { w: 730 });

  /* 5. Four Opinion Openers + KEEP QUE! stamp ('openers') */
  const openCard = esCard(d.fg,
    '**4 OPINION OPENERS (BEFORE A FULL SENTENCE)**\n• **Pienso que** mi barrio es bonito. (I think that…)\n• **Creo que** la ciudad es ruidosa. (I think / believe that…)\n• **En mi opinión,** el campo es aburrido. (comma — NO que!)\n• **Para mí,** la costa es ideal. (comma — NO que!)',
    { w: 710, size: 22, tab: 'TILDE’S QUE RULE', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });
  const queStamp = esStamp(d.fg, 'NEVER DROP QUE!', '#F5B731');

  /* 6. Asking & Answering ('asking') */
  const askCard = esCard(d.fg,
    '**ASKING & ANSWERING — KEEP ¿…? & ACCENTS!**\n**¿Dónde vives?** — Vivo en Singapur, en un piso.\n\n**¿Te gusta vivir en Singapur?** — Sí, me encanta.\n\n**¿Qué piensas de tu barrio?** — Pienso que es bastante tranquilo.',
    { w: 705, size: 23, tab: 'CONVERSATION', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 7. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — GUSTA OR GUSTAN?**\n“I love the beaches, but I don’t like the noise.”\n• **las playas** (plural) → **Me encantan las playas**\n• **el ruido** (singular) → **no me gusta el ruido**\n→ **Me encantan las playas, pero no me gusta el ruido.**\nYour turn (“I like the parks”) → **Me gustan los parques.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 8. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — OPENER + PREFIERO**\n“I think that my neighbourhood is boring. I prefer to live in the centre.”\n• Keep **que**: **Pienso que mi barrio es aburrido.**\n• **prefiero** (e→ie) + infinitive **vivir** → **Prefiero vivir en el centro.**\nYour turn (“in the city”) → **Prefiero vivir en la ciudad.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pleases') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('ordinary') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('openers') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('asking') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(swG, at('pleases') + 0.06, end('pleases') + 0.2, 775, 385);
  d.pop(thermG, at('scale') + 0.06, end('scale') + 0.2, 775, 385);
  d.pop(ordCmp, at('ordinary') + 0.06, end('ordinary') + 0.2, 775, 375);
  d.pop(openCard, at('openers') + 0.06, end('openers') + 0.2, 780, 338);
  d.pop(askCard, at('asking') + 0.06, end('asking') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.16), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.72), 0.25, pop));

    // Switch animation on 'pleases': flips from singular (left) to plural (right) at mid 0.56
    const swP = P(t, mid('pleases', 0.56), 0.45, ease);
    tr(swThumb, lerp(-55, 55, swP), -146);
    attr(swThumb.firstChild, 'fill', swP > 0.5 ? ES.gold : ES.sky);
    setText(swTxt, swP > 0.5 ? 'PLURAL!' : '1 THING');
    op(pSing, P(t, mid('pleases', 0.18), 0.28, pop));
    op(pPlur, P(t, mid('pleases', 0.54), 0.28, pop));

    // Thermometer rising animation on 'scale'
    const lvl = P(t, mid('scale', 0.04), (end('scale') - at('scale')) * 0.72, ease);
    const fillH = 26 + 276 * lvl;
    attr(thFill, 'y', -fillH);
    attr(thFill, 'height', fillH + 10);
    rungEls.forEach((r, i) => op(r, P(t, mid('scale', 0.05 + i * 0.10), 0.22, pop)));

    const stOn = t >= mid('openers', 0.52) && t <= end('openers') + 0.2;
    op(queStamp, stOn ? 1 : 0);
    if (stOn) { tr(queStamp, 780, 586, 0.84); queStamp.set(P(t, mid('openers', 0.52), 0.38, linear)); }
  };
});
