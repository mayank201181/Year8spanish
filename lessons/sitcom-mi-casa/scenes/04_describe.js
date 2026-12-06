/* Scene 4: Describing my home (describe).
   Showpieces: 4-Form vs 2-Form Agreement Matrix, Noun-First Word Order Flipper +
   ADJECTIVE AFTER! stamp, Custom SVG 4-Bar Intensifier Volume Scale (un poco →
   bastante → muy → red demasiado), Custom SVG Adjective-Agreement Colour Tiles
   (8 genuine colour swatches!), and worked agreement/order examples. */
scene('describe', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol');

  /* 1. Discovery: Endings spotlight ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -184, 'SPOT THE ADJECTIVE ENDINGS!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Mi piso es **pequeño**.', 'masc. sing. (-o)', ES.sky],
    ['Mi casa es **pequeña**.', 'fem. sing. (-a)', ES.coral],
    ['Los dormitorios son **pequeños**.', 'masc. pl. (-os)', ES.sky],
    ['Las habitaciones son **pequeñas**.', 'fem. pl. (-as)', ES.coral],
    ['El salón es **grande**.  La cocina es **grande**.', '-e stays the same!', ES.teal],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 74);
    E('rect', { x: -322, y: -28, width: 644, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, sp, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, tag, { size: 17, weight: 800, anchor: 'end', fill: col, font: FB });
    return r;
  });

  /* 2. 4-Form vs 2-Form Agreement Matrix ('agree') */
  const agG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, agG);
  T(agG, 0, -190, 'ADJECTIVE AGREEMENT — MATCHING COLOUR TAGS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: 4-form (-o)
  E('rect', { x: -324, y: -156, width: 648, height: 158, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, agG);
  T(agG, 0, -124, '-O ADJECTIVES → 4 FORMS (-o / -a / -os / -as)', { size: 20, weight: 800, anchor: 'middle', fill: ES.sky });
  T(agG, 0, -86, '**pequeño · moderno · antiguo · cómodo**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(agG, 0, -52, '**bonito · feo · luminoso · oscuro**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(agG, 0, -18, 'un piso pequeño · una casa pequeña · dos pisos pequeños · dos casas pequeñas', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom box: 2-form (-e / consonant)
  E('rect', { x: -324, y: 20, width: 648, height: 120, rx: 14, fill: '#1E224A', stroke: ES.teal, 'stroke-width': 3 }, agG);
  T(agG, 0, 52, '-E & CONSONANT ADJECTIVES → ONLY 2 FORMS!', { size: 20, weight: 800, anchor: 'middle', fill: ES.teal });
  T(agG, 0, 90, '**grande → grandes**  ·  **azul → azules**  ·  **gris → grises**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(agG, 0, 122, 'Same for masculine AND feminine — just add -s or -es for plural!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Verb footer: es vs son
  E('rect', { x: -324, y: 158, width: 648, height: 54, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, agG);
  T(agG, 0, 192, 'One thing → **es** (**Mi casa es moderna.**)  ·  Plural → **son** (**Los dormitorios son grandes.**)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Word Order: Noun First, Adjective After ('order') */
  const ordCmp = esCompare(d.fg,
    { title: '✗ ENGLISH ORDER', col: ES.bad, body: '✗ **un moderno piso**\n\n✗ **una antigua casa**\n\n✗ **una grande casa**\n(Spanish flips this!)' },
    { title: '✓ NOUN FIRST, THEN ADJ', col: ES.good, body: '✓ **un piso moderno**\n\n✓ **una casa antigua**\n\n✓ **un jardín bonito**\nName it first, narrow down!' },
    { w: 730 });
  const ordStamp = esStamp(d.fg, 'ADJECTIVE AFTER!', '#56D69B');

  /* 4. Showpiece: Custom SVG 4-Bar Intensifier Volume Scale ('intensifiers') */
  const intG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, intG);
  T(intG, 0, -190, 'INTENSIFIERS: TURN THE VOLUME UP!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(intG, 0, -154, 'La cocina es  …  pequeña.', { size: 23, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Axis + 4 growing volume bars
  E('line', { x1: -290, y1: 68, x2: 290, y2: 68, stroke: '#94A3B8', 'stroke-width': 3 }, intG);
  const bars = [
    { x: -210, h: 48,  sp: 'un poco',   en: 'a bit',   col: '#56D69B' },
    { x: -70,  h: 82,  sp: 'bastante',  en: 'quite',   col: '#38BDF8' },
    { x: 70,   h: 118, sp: 'muy',       en: 'very',    col: '#F5B731' },
    { x: 210,  h: 156, sp: 'demasiado', en: 'too (!)', col: '#EF4444' },
  ].map(b => {
    const g = G(intG);
    const rect = E('rect', { x: b.x - 42, y: 68 - b.h, width: 84, height: b.h, rx: 10, fill: b.col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, b.x, 98, b.sp, { size: 21, weight: 800, anchor: 'middle', fill: b.col });
    T(g, b.x, 124, b.en, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { g, rect, b };
  });

  // Never change banner
  E('rect', { x: -322, y: 146, width: 644, height: 68, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, intG);
  T(intG, 0, 174, 'GOLDEN RULE: INTENSIFIERS NEVER AGREE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(intG, 0, 202, '✓ **La cocina es demasiado pequeña.**   ✗ **demasiada pequeña**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Showpiece: Custom SVG Adjective-Agreement Colour Tiles ('colours') */
  const colG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, colG);
  T(colG, 0, -196, 'ROOM COLOUR TILES — COLOURS AGREE TOO!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tileData = [
    { sp: 'blanco / -a',   sub: 'blancos / -as', fill: '#F8FAFC', ink: '#0F172A', bd: '#94A3B8', x: -240, y: -112 },
    { sp: 'amarillo / -a', sub: 'amarillos / -as', fill: '#FDE047', ink: '#422006', bd: '#CA8A04', x: -80, y: -112 },
    { sp: 'rojo / -a',     sub: 'rojos / -as',   fill: '#EF4444', ink: '#FFFFFF', bd: '#FCA5A5', x: 80, y: -112 },
    { sp: 'verde',         sub: 'pl: verdes',    fill: '#22C55E', ink: '#FFFFFF', bd: '#86EFAC', x: 240, y: -112 },
    { sp: 'azul',          sub: 'pl: azules',    fill: '#3B82F6', ink: '#FFFFFF', bd: '#93C5FD', x: -240, y: 12 },
    { sp: 'gris',          sub: 'pl: grises',    fill: '#64748B', ink: '#FFFFFF', bd: '#CBD5E1', x: -80, y: 12 },
    { sp: 'rosa',          sub: 'stays same!',   fill: '#F472B6', ink: '#FFFFFF', bd: '#FBCFE8', x: 80, y: 12 },
    { sp: 'naranja',       sub: 'stays same!',   fill: '#FB923C', ink: '#FFFFFF', bd: '#FED7AA', x: 240, y: 12 },
  ].map(c => {
    const t = G(colG); tr(t, c.x, c.y);
    E('rect', { x: -72, y: -48, width: 144, height: 96, rx: 14, fill: c.fill, stroke: c.bd, 'stroke-width': 3.5 }, t);
    T(t, 0, -4, c.sp, { size: 19, weight: 800, anchor: 'middle', fill: c.ink });
    T(t, 0, 24, c.sub, { size: 15, weight: 700, anchor: 'middle', fill: c.ink, font: FB });
    return t;
  });

  E('rect', { x: -322, y: 86, width: 644, height: 126, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES.teal, 'stroke-width': 2.5 }, colG);
  T(colG, 0, 120, '**La cocina es blanca** y **el salón es amarillo**.', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(colG, 0, 156, '**Las paredes de mi dormitorio son verdes.**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(colG, 0, 192, 'Noun-colours **rosa** & **naranja** usually stay fixed: **unas cortinas naranja**', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FDBA74', font: FB });

  /* 6. Worked Agreement ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED AGREEMENT**\n“The kitchen is quite small but very bright.”\n1. Describing → **es**  ·  2. Feminine **cocina** → **pequeña, luminosa**\n3. Intensifiers stay fixed → **bastante, muy**\n→ **La cocina es bastante pequeña pero muy luminosa.**\n\n“My bedroom is too small” → **Mi dormitorio es demasiado pequeño.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Word Order & Blue Walls ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED WORD ORDER & COLOURS**\n“We live in an old house with a pretty garden.”\nNoun FIRST, then agreeing adjective:\n→ **Vivimos en una casa antigua con un jardín bonito.**\n\n“The walls are blue” (**la pared** = wall; plural **son** + **-es**):\n→ **Las paredes son azules.**',
    { w: 710, size: 23, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('agree') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('order') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('intensifiers') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('colours') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(agG, at('agree') + 0.06, end('agree') + 0.2, 775, 385);
  d.pop(ordCmp, at('order') + 0.06, end('order') + 0.2, 775, 345);
  d.pop(intG, at('intensifiers') + 0.06, end('intensifiers') + 0.2, 780, 385);
  d.pop(colG, at('colours') + 0.06, end('colours') + 0.2, 775, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.14), 0.22, pop)));
    const stOn = t >= mid('order', 0.45) && t <= end('order') + 0.2;
    op(ordStamp, stOn ? 1 : 0);
    if (stOn) { tr(ordStamp, 775, 580, 0.86); ordStamp.set(P(t, mid('order', 0.45), 0.38, linear)); }
    bars.forEach(({ rect, b }, i) => {
      const p = P(t, mid('intensifiers', 0.08 + i * 0.14), 0.35, easeOut);
      const hh = b.h * p;
      attr(rect, 'y', 68 - hh);
      attr(rect, 'height', hh);
    });
    tileData.forEach((tile, i) => op(tile, P(t, mid('colours', 0.05 + i * 0.08), 0.22, pop)));
  };
});
