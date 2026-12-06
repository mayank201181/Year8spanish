/* Scene 3: Hay vs está / están (hayesta).
   Showpiece: Custom SVG Decision Flowchart ("What are you telling me?" -> EXISTS: hay
   vs WHERE a known thing is: está / están, straight from guide.ts!), NO HAY drop-article
   stamp, Full present-tense estar esVerbTable + "How you feel and where you are" hook,
   Question pairs, and Worked examples. */
scene('hayesta', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('sol'); d.who('tilde'); d.who('verbo'); d.who('sam');

  /* 1. Discovery Pairs ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'INTRODUCING NEW (hay)', col: ES.good, body: '**Hay** una lámpara en mi dormitorio.\n\n**Hay** dos sillas.\n\nUses **un / una / dos**!\nNever changes for plural!' },
    { title: 'LOCATING KNOWN (estar)', col: ES.sky, body: 'La lámpara **está** en el escritorio.\n\nLas sillas **están** al lado de la ventana.\n\nUses **el / la / las**!\nChanges: **está** vs **están**!' },
    { w: 730 });

  /* 2. Showpiece: Custom SVG hay vs está Decision Flowchart ('decision') */
  const flowG = G(d.fg);
  E('rect', { x: -360, y: -245, width: 720, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -204, 'HAY vs ESTÁ / ESTÁN — DECISION CHART', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top decision node
  E('rect', { x: -175, y: -176, width: 350, height: 54, rx: 14, fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 3 }, flowG);
  T(flowG, 0, -141, 'What are you telling me?', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });

  const arrL = arrow(flowG, -70, -122, -165, -62, { color: ES.good, width: 5 });
  const arrR = arrow(flowG, 70, -122, 165, -62, { color: ES.sky, width: 5 });

  // Left branch: HAY
  const brL = G(flowG);
  E('rect', { x: -334, y: -56, width: 318, height: 274, rx: 16, fill: '#14532D', stroke: ES.good, 'stroke-width': 3.5 }, brL);
  T(brL, -175, -22, 'That something EXISTS', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(brL, -175, 22, 'hay', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brL, -175, 54, 'Sounds like “eye” — first lay eyes on it!', { size: 15, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(brL, -175, 88, '+ un / una / unos / unas / number', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brL, -175, 114, '+ muchos or bare plural', { size: 16, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(brL, -175, 152, 'Hay una lámpara.', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brL, -175, 180, 'Hay pósteres en las paredes.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brL, -175, 206, 'ONE form only · NEVER el / la!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right branch: ESTÁ / ESTÁN
  const brR = G(flowG);
  E('rect', { x: 16, y: -56, width: 318, height: 274, rx: 16, fill: '#0C4A6E', stroke: ES.sky, 'stroke-width': 3.5 }, brR);
  T(brR, 175, -22, 'WHERE a known thing is', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(brR, 175, 22, 'está / están', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brR, 175, 54, 'Already spotted — now pinpoint it!', { size: 15, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(brR, 175, 88, 'el / la / los / las / mi / tu… +', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brR, 175, 114, 'Changes with singular / plural!', { size: 16, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(brR, 175, 152, 'La lámpara está en la mesa.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brR, 175, 180, 'Mis libros están aquí.', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brR, 175, 206, 'Location ALWAYS uses estar!', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* 3. Negative Trap: No hay ('nohay') */
  const nhCmp = esCompare(d.fg,
    { title: '✗ CLASSIC TRAPS', col: ES.bad, body: '✗ **Hay la cama.**\n(never el / la after hay!)\n\n✗ **No hay una televisión.**\n(sounds like “not a single TV”)' },
    { title: '✓ CLEAN NO HAY', col: ES.good, body: 'Drop the article after **no hay**!\n\n✓ **No hay televisión.**\n✓ **No hay sillas.**\n✓ **No hay sofá.**' },
    { w: 730 });
  const nhStamp = esStamp(d.fg, 'DROP THE ARTICLE!', '#F5B731');

  /* 4. Present Tense of estar ('estartable') */
  const estarTbl = esVerbTable(d.fg, 'ESTAR — TO BE (LOCATED) · PRESENT TENSE', [
    { pronoun: 'yo',                 form: 'estoy',    gloss: 'I am' },
    { pronoun: 'tú',                 form: 'estás',    gloss: 'you are (sing.)' },
    { pronoun: 'él / ella / usted',  form: 'está',     gloss: '1 thing is ★', boot: true },
    { pronoun: 'nosotros / -as',     form: 'estamos',  gloss: 'we are' },
    { pronoun: 'vosotros / -as',     form: 'estáis',   gloss: 'you all are' },
    { pronoun: 'ellos / ellas',      form: 'están',    gloss: '2+ things are ★', boot: true },
  ], { w: 710, stroke: ES.lilac });
  const estarHook = chip(d.fg, 'Location uses ESTAR, NEVER ser!  La cama está al lado de la puerta.', { size: 19, fill: '#3B0764', stroke: ES.gold, sw: 3, color: '#FFE45C' });

  /* 5. Asking Questions ('questions') */
  const qCard = esCard(d.fg,
    '**ASKING ABOUT A BEDROOM**\n• **¿Qué hay en tu dormitorio?** (What is there?) → **Hay…**\n• **¿Dónde está el móvil?** (Where is the mobile?) → **Está…**\n• **¿Dónde están mis libros?** (Where are my books?) → **Están…**\n• Exchange bonus: **¿Dónde está el cuarto de baño?**',
    { w: 710, size: 23, tab: 'QUESTIONS & ANSWERS', tabCol: '#0369A1', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 6. Worked Choice ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED CHOICE: HAY vs ESTÁ / ESTÁN**\n1st mention (new, with **un**) → **hay**\n2nd mention (known, with **el**) → **está**\n→ **En mi dormitorio hay un escritorio. El escritorio está debajo de la ventana.**\n\nKnown plural (**mis libros**) → **Mis libros están en la estantería.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Translations ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED TRANSLATIONS**\n“There is a lamp on the desk.”\n→ **Hay una lámpara encima del escritorio.** (or **en el escritorio**)\n\n“There isn’t a television in my bedroom.” (drop the article!)\n→ **No hay televisión en mi dormitorio.**',
    { w: 710, size: 23, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('decision') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('nohay') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('estartable') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('questions') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(flowG, at('decision') + 0.06, end('decision') + 0.2, 778, 390);
  d.pop(nhCmp, at('nohay') + 0.06, end('nohay') + 0.2, 780, 345);
  d.pop(estarTbl, at('estartable') + 0.06, end('estartable') + 0.2, 775, 350);
  d.pop(estarHook, mid('estartable', 0.55), end('estartable') + 0.2, 775, 610);
  d.pop(qCard, at('questions') + 0.06, end('questions') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    arrL.set(P(t, mid('decision', 0.12), 0.35, ease));
    op(brL, P(t, mid('decision', 0.18), 0.28, pop));
    arrR.set(P(t, mid('decision', 0.48), 0.35, ease));
    op(brR, P(t, mid('decision', 0.54), 0.28, pop));

    const stOn = t >= mid('nohay', 0.42) && t <= end('nohay') + 0.2;
    op(nhStamp, stOn ? 1 : 0);
    if (stOn) { tr(nhStamp, 780, 582, 0.80); nhStamp.set(P(t, mid('nohay', 0.42), 0.38, linear)); }
  };
});
