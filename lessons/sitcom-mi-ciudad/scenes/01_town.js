/* Scene 1: Describing a town (town).
   Showpieces: Gender & Agreement Matrix, 12-Tile Town Adjective Grid,
   ser vs estar Location Duel + ESTAR = STANDS! stamp, Custom SVG Schematic Map of
   Spain (compass points + coastal/inland cities), Population & millones de Scale,
   and worked city/village examples. */
scene('town', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('tilde'); d.who('sol'); d.who('verbo'); d.who('sam');

  /* 1. Discovery ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -184, 'SPOT THE GENDER PATTERN!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Mi pueblo es **tranquilo**.', 'el pueblo (masc.) → -o', ES.sky],
    ['Mi ciudad es **tranquila**.', 'la ciudad (fem.) → -a', ES.coral],
    ['**Mi pueblo / Mi ciudad es grande.**', '-e stays identical!', ES.teal],
    ['PREDICT: Mi ciudad es **histórica**!', 'histórico → histórica ✓', ES.good],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -112 + i * 92);
    E('rect', { x: -324, y: -34, width: 648, height: 70, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 6, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 6, tag, { size: 17, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 2. Noun Gender & Agreement Matrix ('agreement') */
  const agG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, agG);
  T(agG, 0, -190, 'NOUN GENDER & ADJECTIVE AGREEMENT', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const agBoxes = [
    [-165, -90, ES.sky, 'MASCULINE (-o)', 'el pueblo · el barrio\n**un pueblo tranquilo**'],
    [165,  -90, ES.coral, 'FEMININE (-a)', 'la ciudad\n**una ciudad tranquila**'],
    [-165, 65, ES.teal, '-E OR CONSONANT', 'No gender change!\n**grande · industrial**'],
    [165,  65, ES.lilac, 'PLURALS (-s / -es)', '**las playas limpias**\n**los barrios industriales**'],
  ];
  agBoxes.forEach(([bx, by, col, hd, bd]) => {
    E('rect', { x: bx - 152, y: by - 64, width: 304, height: 128, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, agG);
    T(agG, bx, by - 32, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(agG, bx, by + 6, bd, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 28 });
  });
  E('rect', { x: -322, y: 150, width: 644, height: 60, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, agG);
  T(agG, 0, 187, 'WORD ORDER: Adjective goes **AFTER** the noun → **una ciudad histórica**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Twelve Town Adjectives Grid ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -196, '12 KEY TOWN ADJECTIVES (masc. / fem.)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const adjList = [
    ['histórico/a', 'historic'], ['moderno/a', 'modern'], ['turístico/a', 'touristy'],
    ['tranquilo/a', 'quiet'],    ['ruidoso/a', 'noisy'],  ['sucio/a', 'dirty'],
    ['limpio/a', 'clean'],       ['animado/a', 'lively'], ['pequeño/a', 'small'],
    ['bonito/a', 'pretty'],      ['grande', 'big (same)'], ['industrial', 'industrial'],
  ];
  const adjTiles = adjList.map(([sp, en], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const tx = -218 + col * 218, ty = -132 + row * 78;
    const g = G(adjG); tr(g, tx, ty);
    const bd = i >= 10 ? ES.teal : ES.sky;
    E('rect', { x: -102, y: -32, width: 204, height: 64, rx: 12, fill: '#1E224A', stroke: bd, 'stroke-width': 2.5 }, g);
    T(g, 0, -4, sp, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 20, en, { size: 15, weight: 700, anchor: 'middle', fill: bd, font: FB });
    return g;
  });
  E('rect', { x: -324, y: 152, width: 648, height: 64, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 2.5 }, adjG);
  T(adjG, 0, 180, 'SAFE TRICK WITH CITY NAMES: add **una ciudad**!', { size: 17, weight: 800, anchor: 'middle', fill: ES.good, font: FB });
  T(adjG, 0, 205, '**Sevilla es una ciudad preciosa.**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 4. Location: ser vs estar ('location') */
  const locCmp = esCompare(d.fg,
    { title: '✗ NEVER SER FOR PLACE', col: ES.bad, body: '✗ **Mi ciudad es en el norte.**\n\n✗ **Málaga es en el sur.**\n\n(**ser** = what it is like,\nNOT where it stands!)' },
    { title: '✓ LOCATION = ESTAR', col: ES.good, body: '✓ **Mi ciudad está situada en el norte de Inglaterra.**\n✓ **Mi pueblo está situado en la costa.**\n(**situado/a** agrees too!)' },
    { w: 730 });
  const locStamp = esStamp(d.fg, 'ESTAR = STANDS!', '#56D69B');

  /* 5. Showpiece: Custom SVG Schematic Map of Spain ('map') */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -198, 'MAPA DE ESPAÑA — COMPASS & PLACES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Schematic map frame matching guide.ts coordinates scaled nicely inside (-300..+300, -155..+135)
  E('rect', { x: -275, y: -145, width: 550, height: 270, rx: 18, fill: '#0F1C3A', stroke: '#64748B', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, mapG);
  T(mapG, 0, -156, 'norte ↑', { size: 20, weight: 800, anchor: 'middle', fill: ES.gold });
  T(mapG, 0, 152, 'sur ↓', { size: 20, weight: 800, anchor: 'middle', fill: ES.gold });
  T(mapG, -296, -4, 'oeste', { size: 19, weight: 800, anchor: 'end', fill: ES.gold });
  T(mapG, 296, -4, 'este', { size: 19, weight: 800, anchor: 'start', fill: ES.gold });

  // Cities placed faithfully to guide.ts schematic map
  const cities = [
    { name: 'A Coruña',        x: -222, y: -112, coast: true,  anc: 'start', dx: 14 },
    { name: 'Santander',       x: -44,  y: -114, coast: true,  anc: 'start', dx: 14 },
    { name: 'Barcelona',       x: 185,  y: -48,  coast: true,  anc: 'end',   dx: -14 },
    { name: 'Madrid (centro)', x: -40,  y: -16,  coast: false, anc: 'start', dx: 14 },
    { name: 'Valencia',        x: 88,   y: 16,   coast: true,  anc: 'start', dx: 14 },
    { name: 'Sevilla',         x: -126, y: 82,   coast: false, anc: 'end',   dx: -14 },
    { name: 'Málaga',          x: -68,  y: 102,  coast: true,  anc: 'start', dx: 14 },
  ].map(c => {
    const g = G(mapG); tr(g, c.x, c.y);
    const col = c.coast ? '#38BDF8' : '#FACC15';
    const halo = E('circle', { r: 16, fill: col, opacity: 0.28 }, g);
    E('circle', { r: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, c.dx, 6, c.name, { size: 18, weight: 800, anchor: c.anc, fill: '#FFFFFF', font: FB });
    return { g, halo };
  });

  // Legend + useful places bar (generous spacing, zero overlap)
  E('circle', { cx: -305, cy: 180, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, mapG);
  T(mapG, -291, 186, 'en la costa', { size: 15.5, weight: 800, fill: '#38BDF8', font: FB });
  E('circle', { cx: -182, cy: 180, r: 7, fill: '#FACC15', stroke: '#FFFFFF', 'stroke-width': 2 }, mapG);
  T(mapG, -168, 186, 'en el interior', { size: 15.5, weight: 800, fill: '#FACC15', font: FB });
  T(mapG, 326, 186, 'en las montañas · en el campo · cerca de', { size: 14.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(mapG, 0, 218, '**Málaga está en el sur.** · **Santander está en el norte, en la costa.**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Population & millones de ('size') */
  const sizeG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, sizeG);
  T(sizeG, 0, -190, 'HOW BIG IS IT?  TENER + HABITANTES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const popRows = [
    ['Mi pueblo tiene **unos dos mil habitantes**.', 'mil: NO un, NO -s!', ES.sky],
    ['Tiene **unos diez mil / cien mil habitantes**.', 'unos = about', ES.teal],
    ['**tres millones de habitantes**', 'millón/es + DE!', ES.gold],
    ['Singapur tiene **seis millones de habitantes**.', '✗ millones habitantes', ES.coral],
  ].map(([sp, tag, col], i) => {
    const r = G(sizeG); tr(r, 0, -112 + i * 88);
    E('rect', { x: -324, y: -32, width: 648, height: 68, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 6, sp, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 6, tag, { size: 16, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 7. Worked Examples ('worked1', 'worked2') */
  const w1Card = esCard(d.fg,
    '**WORKED CITY: SEVILLE**\n“Seville is a historic and very lively city.\nIt is in the south of Spain.”\n→ **Sevilla es una ciudad histórica y muy animada.**\n→ **Está situada en el sur de España.**\n\nSmall & quiet: **Mi pueblo es pequeño y tranquilo.**\nor **Mi ciudad es pequeña y tranquila.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  const w2Card = esCard(d.fg,
    '**WORKED LOCATION & SIZE**\n“My village is in the mountains and has\nabout two thousand inhabitants.”\n→ **Mi pueblo está en las montañas y tiene**\n   **unos dos mil habitantes.** (never **dos miles**!)\n\nOn the coast → **Mi ciudad está situada en la costa.**\n(Location ALWAYS uses **estar**, never **es**!)',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('agreement') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('adjectives') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('location') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('map') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('size') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(agG, at('agreement') + 0.06, end('agreement') + 0.2, 780, 385);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 385);
  d.pop(locCmp, at('location') + 0.06, end('location') + 0.2, 775, 345);
  d.pop(mapG, at('map') + 0.06, end('map') + 0.2, 775, 385);
  d.pop(sizeG, at('size') + 0.06, end('size') + 0.2, 780, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.05 + i * 0.20), 0.24, pop)));
    adjTiles.forEach((tile, i) => op(tile, P(t, mid('adjectives', 0.04 + i * 0.055), 0.20, pop)));

    const stOn = t >= mid('location', 0.45) && t <= end('location') + 0.2;
    op(locStamp, stOn ? 1 : 0);
    if (stOn) { tr(locStamp, 775, 580, 0.86); locStamp.set(P(t, mid('location', 0.45), 0.38, linear)); }

    cities.forEach(({ g, halo }, i) => {
      const p = P(t, mid('map', 0.06 + i * 0.10), 0.24, pop);
      op(g, p);
      if (p > 0.5 && !S.reduce) {
        const pulse = 1 + 0.25 * wave(t, 1.8, i * 0.14);
        attr(halo, 'r', 15 * pulse);
      }
    });

    popRows.forEach((r, i) => op(r, P(t, mid('size', 0.08 + i * 0.19), 0.24, pop)));
  };
});
