/* Scene 1: Furniture vocabulary (furniture).
   Showpiece: Custom SVG Labelled Spanish Bedroom Diagram showing all 15 bedroom items
   with Zone 1 (cosy) & Zone 2 (study/wall) animated spotlights, Gender Detective clues,
   Plurals & Disappearing Accent panel (las televisiones, los cojines vs los pósteres),
   Articles flip table (el/la -> los/las, un/una -> unos/unas), Regional postcard, Worked examples. */
scene('furniture', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('tilde'); d.who('sol'); d.who('verbo');

  /* 1. Discovery: 10 bedroom items split el vs la ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'MASCULINE (el)', col: ES.sky, body: '**el armario** (-o)\n**el escritorio** (-o)\n**el espejo** (-o)\n**el ordenador** (-or)\n**el sofá** (rebel -a!)' },
    { title: 'FEMININE (la)', col: ES.coral, body: '**la cama** (-a)\n**la silla** (-a)\n**la lámpara** (-a)\n**la alfombra** (-a)\n**la televisión** (-ión)' },
    { w: 730 });
  const rebelStamp = esStamp(d.fg, '¡EL SOFÁ REBEL!', '#F5B731');

  /* 2. Gender Detective Clues ('gender') */
  const genG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, genG);
  T(genG, 0, -190, 'GENDER DETECTIVE — LEARN WITH EL / LA!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const gRows = [
    ['-o / -or → masc.', 'el armario · el ordenador · el ventilador (fan)', ES.sky],
    ['-a / -ión → fem.', 'la cama · la televisión · la habitación', ES.coral],
    ['Rebels (-a masc.)', 'el sofá · el mapa · el día  (memorise with el!)', ES.gold],
    ['No ending clue', 'el póster · la pared (wall) — learn the pair!', ES.lilac],
  ].map(([k, v, col], i) => {
    const r = G(genG); tr(r, 0, -112 + i * 86);
    E('rect', { x: -324, y: -32, width: 648, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 6, k, { size: 19, weight: 800, fill: col });
    T(r, -108, 6, v, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 3 & 4. Showpiece: Custom SVG Bedroom Diagram (15 items, Zone 1 & Zone 2) */
  const bedG = G(d.fg);
  E('rect', { x: -362, y: -248, width: 724, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, bedG);
  T(bedG, 0, -206, 'MI DORMITORIO — 15 ESSENTIAL ITEMS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rc = G(bedG); tr(rc, -334, -180);
  // Bedroom wall + floor
  E('rect', { x: 0, y: 0, width: 668, height: 394, rx: 14, fill: '#FFFBEB', stroke: '#334155', 'stroke-width': 3 }, rc);
  E('rect', { x: 0, y: 292, width: 668, height: 102, rx: 10, fill: '#FDE68A', opacity: 0.45 }, rc);
  E('line', { x1: 8, y1: 292, x2: 660, y2: 292, stroke: '#475569', 'stroke-width': 2.5 }, rc);

  // Zone 1 (Left / Cosy half): cortinas, cama, mesita de noche, lámpara, alfombra, cómoda, sofá, espejo
  const z1 = G(rc);
  // Window & curtains
  E('rect', { x: 38, y: 34, width: 92, height: 74, fill: '#BAE6FD', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('line', { x1: 84, y1: 34, x2: 84, y2: 108, stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('rect', { x: 24, y: 30, width: 18, height: 88, rx: 3, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('rect', { x: 126, y: 30, width: 18, height: 88, rx: 3, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  T(z1, 84, 22, 'la cortina', { size: 15, weight: 800, anchor: 'middle', fill: '#991B1B' });
  // Mirror
  E('ellipse', { cx: 196, cy: 76, rx: 24, ry: 34, fill: '#E0F2FE', stroke: '#0369A1', 'stroke-width': 3 }, z1);
  T(z1, 196, 128, 'el espejo', { size: 15, weight: 800, anchor: 'middle', fill: '#0369A1' });
  // Bed (la cama)
  E('rect', { x: 18, y: 204, width: 12, height: 88, rx: 3, fill: '#6366F1', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('rect', { x: 30, y: 238, width: 126, height: 22, rx: 4, fill: '#A5B4FC', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('rect', { x: 30, y: 260, width: 126, height: 20, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('ellipse', { cx: 52, cy: 232, rx: 17, ry: 7, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  T(z1, 90, 314, 'la cama', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B' });
  // Bedside table + lamp
  E('rect', { x: 166, y: 250, width: 46, height: 42, fill: '#FDBA74', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('line', { x1: 166, y1: 271, x2: 212, y2: 271, stroke: '#1E293B', 'stroke-width': 1.5 }, z1);
  E('line', { x1: 189, y1: 228, x2: 189, y2: 249, stroke: '#1E293B', 'stroke-width': 2.5 }, z1);
  E('polygon', { points: '175,230 203,230 197,212 181,212', fill: '#FDE047', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  T(z1, 184, 198, 'la lámpara', { size: 15, weight: 800, anchor: 'middle', fill: '#92400E' });
  T(z1, 184, 336, 'la mesita de noche', { size: 14, weight: 800, anchor: 'middle', fill: '#92400E' });
  // Chest of drawers (la cómoda) + sofa (el sofá) + rug (la alfombra)
  E('rect', { x: 234, y: 222, width: 58, height: 70, rx: 3, fill: '#FCD34D', stroke: '#1E293B', 'stroke-width': 2 }, z1);
  E('line', { x1: 234, y1: 245, x2: 292, y2: 245, stroke: '#1E293B', 'stroke-width': 1.5 }, z1);
  E('line', { x1: 234, y1: 268, x2: 292, y2: 268, stroke: '#1E293B', 'stroke-width': 1.5 }, z1);
  T(z1, 266, 212, 'la cómoda', { size: 15, weight: 800, anchor: 'middle', fill: '#92400E' });
  // Mini sofa chip + rug (kept cleanly inside Zone 1)
  E('rect', { x: 226, y: 132, width: 84, height: 40, rx: 8, fill: '#C4B5FD', stroke: '#4C1D95', 'stroke-width': 2 }, z1);
  T(z1, 268, 158, 'el sofá', { size: 15, weight: 800, anchor: 'middle', fill: '#3B0764' });
  E('ellipse', { cx: 228, cy: 365, rx: 78, ry: 16, fill: '#FECACA', stroke: '#B91C1C', 'stroke-width': 2 }, z1);
  T(z1, 228, 370, 'la alfombra', { size: 15, weight: 800, anchor: 'middle', fill: '#7F1D1D' });

  // Zone 2 (Right / Study & Wall half): póster, televisión, ordenador, escritorio, silla, estantería, armario
  const z2 = G(rc);
  // Poster + TV on wall
  E('rect', { x: 344, y: 34, width: 64, height: 76, rx: 4, fill: '#BBF7D0', stroke: '#15803D', 'stroke-width': 2 }, z2);
  T(z2, 376, 77, 'el póster', { size: 14, weight: 800, anchor: 'middle', fill: '#14532D' });
  E('rect', { x: 422, y: 40, width: 78, height: 52, rx: 5, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2.5 }, z2);
  E('rect', { x: 428, y: 46, width: 66, height: 40, rx: 2, fill: '#38BDF8' }, z2);
  T(z2, 461, 110, 'la televisión', { size: 14, weight: 800, anchor: 'middle', fill: '#0369A1' });
  // Desk + Computer + Chair
  E('rect', { x: 356, y: 204, width: 52, height: 34, rx: 3, fill: '#BAE6FD', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  E('rect', { x: 378, y: 238, width: 8, height: 8, fill: '#334155' }, z2);
  T(z2, 382, 195, 'el ordenador', { size: 14, weight: 800, anchor: 'middle', fill: '#0369A1' });
  E('rect', { x: 334, y: 246, width: 112, height: 9, fill: '#FDBA74', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  E('rect', { x: 340, y: 255, width: 7, height: 37, fill: '#FDBA74', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  E('rect', { x: 433, y: 255, width: 7, height: 37, fill: '#FDBA74', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  T(z2, 386, 314, 'el escritorio', { size: 15, weight: 800, anchor: 'middle', fill: '#92400E' });
  // Chair (la silla)
  E('rect', { x: 454, y: 234, width: 7, height: 58, fill: '#A5B4FC', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  E('rect', { x: 428, y: 262, width: 32, height: 7, fill: '#A5B4FC', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  E('line', { x1: 431, y1: 269, x2: 431, y2: 292, stroke: '#1E293B', 'stroke-width': 2 }, z2);
  T(z2, 464, 336, 'la silla', { size: 15, weight: 800, anchor: 'middle', fill: '#3730A3' });
  // Bookcase (la estantería)
  E('rect', { x: 492, y: 156, width: 58, height: 136, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, z2);
  [190, 224, 258].forEach(sy => E('line', { x1: 492, y1: sy, x2: 550, y2: sy, stroke: '#1E293B', 'stroke-width': 2 }, z2));
  E('rect', { x: 498, y: 168, width: 9, height: 22, fill: '#F87171', stroke: '#1E293B', 'stroke-width': 1.5 }, z2);
  E('rect', { x: 509, y: 171, width: 9, height: 19, fill: '#60A5FA', stroke: '#1E293B', 'stroke-width': 1.5 }, z2);
  E('rect', { x: 520, y: 166, width: 9, height: 24, fill: '#4ADE80', stroke: '#1E293B', 'stroke-width': 1.5 }, z2);
  T(z2, 521, 146, 'la estantería', { size: 14, weight: 800, anchor: 'middle', fill: '#92400E' });
  // Wardrobe (el armario)
  E('rect', { x: 566, y: 92, width: 84, height: 200, fill: '#FED7AA', stroke: '#1E293B', 'stroke-width': 2.5 }, z2);
  E('line', { x1: 608, y1: 92, x2: 608, y2: 292, stroke: '#1E293B', 'stroke-width': 2 }, z2);
  E('circle', { cx: 600, cy: 192, r: 3, fill: '#334155' }, z2);
  E('circle', { cx: 616, cy: 192, r: 3, fill: '#334155' }, z2);
  T(z2, 608, 316, 'el armario', { size: 16, weight: 800, anchor: 'middle', fill: '#7C2D12' });

  const hl1 = E('rect', { x: 8, y: 6, width: 320, height: 382, rx: 12, fill: 'none', stroke: '#F59E0B', 'stroke-width': 5 }, rc);
  const hl2 = E('rect', { x: 332, y: 6, width: 328, height: 382, rx: 12, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, rc);

  /* 5. Plurals & Disappearing Accent ('plurals') */
  const plurG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, plurG);
  T(plurG, 0, -190, 'PLURALS & DISAPPEARING ACCENTS!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pRows = [
    ['Vowel + -s:', 'la silla → **las sillas** · el sofá → **los sofás**', ES.sky],
    ['Consonant + -es:', 'el ordenador → **los ordenadores** · **las paredes**', ES.teal],
    ['-z → -ces:', 'la luz (light) → **las luces**', ES.lilac],
    ['Accent DROPS!:', 'televisión → **televisiones** · cojín → **cojines**', ES.gold],
    ['Accent STAYS!:', 'el póster → **los pósteres** (stress stays on pó-!)', ES.coral],
  ].map(([k, v, col], i) => {
    const r = G(plurG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -324, y: -28, width: 648, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, 7, k, { size: 18, weight: 800, fill: col, font: FB });
    T(r, -124, 7, v, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 6. Articles Matrix ('articles') — wide-spaced columns, zero overlap! */
  const artTable = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, artTable);
  T(artTable, 0, -152, 'ARTICLES — MATCH GENDER & NUMBER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['the (one)',     'el / la',     'el armario · la cama',     true],
    ['the (plural)',  'los / las',   'los espejos · las sillas', false],
    ['a (one)',       'un / una',    'un escritorio · una cama', true],
    ['some (plural)', 'unos / unas', 'unos espejos · unas sillas', false],
  ].forEach(([en, es, ex, hi], i) => {
    const ry = -88 + i * 74;
    E('rect', { x: -328, y: ry - 28, width: 656, height: 58, rx: 12, fill: hi ? 'rgba(245,183,49,0.16)' : 'rgba(255,255,255,0.05)', stroke: hi ? ES.gold : '#3D417A', 'stroke-width': 2 }, artTable);
    T(artTable, -310, ry + 7, en, { size: 19, weight: 700, fill: '#94A3B8', font: FB });
    T(artTable, -110, ry + 7, es, { size: 23, weight: 800, fill: hi ? '#FFE45C' : '#FFFFFF' });
    T(artTable, 310, ry + 7, ex, { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  /* 7. Regional & Real-World Postcard ('regional') */
  const regCmp = esCompare(d.fg,
    { title: 'SPAIN & SINGAPORE', col: ES.gold, body: 'Spain: **el dormitorio** /\n**la habitación**, **el ordenador**,\n**persianas** (¡Baja la persiana!).\n\nSingapore: **hay aire acondicionado\ny un ventilador** (always hot!).' },
    { title: 'LATIN AMERICA', col: ES.sky, body: 'Mexico:\n**la recámara** (bedroom)\n**el clóset** (built-in wardrobe)\n**la computadora** (computer)\n\nWider LatAm: **el cuarto**.\nSame grammar: **hay, está, del**!' },
    { w: 730 });

  /* 8. Worked Plurals & Articles ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED FURNITURE PLURALS**\n“the lamps” → **las lámparas**  ·  “the computers” → **los ordenadores**\n“the televisions” → **las televisiones** (accent drops!)\n\n“a desk and some shelves” → **un escritorio y unas estanterías**\n“some mirrors” → **unos espejos**',
    { w: 710, size: 23, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gender') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('bedroom1') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('bedroom2') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('plurals') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('articles') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('regional') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 345);
  d.pop(genG, at('gender') + 0.06, end('gender') + 0.2, 780, 385);
  d.pop(plurG, at('plurals') + 0.06, end('plurals') + 0.2, 780, 385);
  d.pop(artTable, at('articles') + 0.06, end('articles') + 0.2, 775, 375);
  d.pop(regCmp, at('regional') + 0.06, end('regional') + 0.2, 775, 375);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const rbOn = t >= mid('discovery', 0.65) && t <= end('discovery') + 0.2;
    op(rebelStamp, rbOn ? 1 : 0);
    if (rbOn) { tr(rebelStamp, 775, 585, 0.82); rebelStamp.set(P(t, mid('discovery', 0.65), 0.38, linear)); }

    gRows.forEach((r, i) => op(r, P(t, mid('gender', 0.06 + i * 0.16), 0.22, pop)));

    const bdVis = win(t, at('bedroom1') - 0.05, end('bedroom2') + 0.2, 0.22);
    op(bedG, bdVis);
    if (bdVis > 0) {
      tr(bedG, 778, 390);
      const isZ2 = t >= at('bedroom2') - 0.05;
      op(hl1, isZ2 ? 0 : 1);
      op(hl2, isZ2 ? 1 : 0);
      op(z1, isZ2 ? 0.45 : 1);
      op(z2, isZ2 ? 1 : 0.45);
    }

    pRows.forEach((r, i) => op(r, P(t, mid('plurals', 0.06 + i * 0.15), 0.22, pop)));
  };
});
