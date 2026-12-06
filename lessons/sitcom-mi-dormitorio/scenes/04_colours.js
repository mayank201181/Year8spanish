/* Scene 4: Colours, agreement & possessives (colours).
   Showpiece: Custom SVG 10-Colour Bedroom Swatch Board (4-form -o, 2-form -e/consonant
   including marrón -> marrones losing its accent, and fixed naranja/rosa + de color),
   Possessives Matrix (mi/mis, tu/tus, su/sus, nuestro/a/os/as, vuestro/a/os/as),
   NO ACCENT! trap (mi/tu vs mí/tú), 8 useful bedroom adjectives, and Worked examples. */
scene('colours', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: 4 forms vs 2 forms vs fixed ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'COLOURS GO AFTER THE NOUN — SPOT THE FORMS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['4 FORMS (-o):', 'armario **blanco** · alfombra **blanca** · cojines **blancos** · cortinas **blancas**', ES.sky],
    ['2 FORMS (-e):', 'armario **verde** · alfombra **verde** · cortinas **verdes**', ES.good],
    ['FIXED (noun):', 'lámpara **naranja** · cojines **naranja**  (doesn’t change!)', ES.gold],
  ].map(([k, v, col], i) => {
    const r = G(discG); tr(r, 0, -104 + i * 110);
    E('rect', { x: -326, y: -42, width: 652, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -8, k, { size: 20, weight: 800, fill: col });
    T(r, -306, 24, v, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 2. Showpiece: Custom SVG 10-Colour Swatch Board ('swatches') */
  const colG = G(d.fg);
  E('rect', { x: -362, y: -248, width: 724, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, colG);
  T(colG, 0, -206, 'COLOUR-AGREEMENT SWATCHES — 4, 2, OR FIXED!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const swData = [
    // Row 1: 5 four-form (-o) colours
    { sp: 'rojo / -a',     sub: 'rojos / -as',   fill: '#EF4444', ink: '#FFFFFF', bd: '#FCA5A5', x: -264, y: -120 },
    { sp: 'blanco / -a',   sub: 'blancos / -as', fill: '#F8FAFC', ink: '#0F172A', bd: '#94A3B8', x: -132, y: -120 },
    { sp: 'amarillo / -a', sub: 'amarillos/-as', fill: '#FDE047', ink: '#422006', bd: '#CA8A04', x: 0,    y: -120 },
    { sp: 'negro / -a',    sub: 'negros / -as',  fill: '#1E293B', ink: '#FFFFFF', bd: '#64748B', x: 132,  y: -120 },
    { sp: 'morado / -a',   sub: 'morados / -as', fill: '#9333EA', ink: '#FFFFFF', bd: '#D8B4FE', x: 264,  y: -120 },
    // Row 2: 2-form (-e / consonant) + fixed noun-colours
    { sp: 'verde',         sub: 'pl: verdes',    fill: '#22C55E', ink: '#FFFFFF', bd: '#86EFAC', x: -264, y: 2 },
    { sp: 'azul',          sub: 'pl: azules',    fill: '#3B82F6', ink: '#FFFFFF', bd: '#93C5FD', x: -132, y: 2 },
    { sp: 'gris',          sub: 'pl: grises',    fill: '#64748B', ink: '#FFFFFF', bd: '#CBD5E1', x: 0,    y: 2 },
    { sp: 'marrón',        sub: 'pl: marrones!', fill: '#92400E', ink: '#FFFFFF', bd: '#FDBA74', x: 132,  y: 2 },
    { sp: 'naranja/rosa',  sub: 'stay fixed!',   fill: '#FB923C', ink: '#FFFFFF', bd: '#F472B6', x: 264,  y: 2 },
  ].map(c => {
    const g = G(colG); tr(g, c.x, c.y);
    E('rect', { x: -60, y: -46, width: 120, height: 92, rx: 13, fill: c.fill, stroke: c.bd, 'stroke-width': 3 }, g);
    T(g, 0, -4, c.sp, { size: 16, weight: 800, anchor: 'middle', fill: c.ink });
    T(g, 0, 22, c.sub, { size: 13, weight: 700, anchor: 'middle', fill: c.ink, font: FB });
    return g;
  });

  E('rect', { x: -334, y: 74, width: 668, height: 152, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES.teal, 'stroke-width': 2.5 }, colG);
  T(colG, 0, 108, 'HOOK: Ends in **-o** → 4 forms; if not, add **-s / -es** and go!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colG, 0, 142, '**marrón → marrones** (accent drops!)  ·  Safe: **unos cojines de color naranja**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDBA74', font: FB });
  T(colG, 0, 176, 'Also after **es / son**: **La alfombra es roja.**  ·  **Las paredes son grises.**', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });
  T(colG, 0, 208, '**una silla negra** · **los pósteres amarillos** · **unas cortinas rosa**', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 3. Possessive Adjectives Matrix ('possessives') — custom wide-spaced columns, zero overlap! */
  const posTbl = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, posTbl);
  T(posTbl, 0, -182, 'POSSESSIVES — AGREE WITH THE THING OWNED!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['my',            'mi / mis',                  'mi cama · mis cortinas',     true],
    ['your (tú)',     'tu / tus',                  'tu armario · tus libros',    false],
    ['his/her/their', 'su / sus',                  'su dormitorio (context!)',   false],
    ['our (gender!)', 'nuestro/a · nuestros/as',   'nuestra habitación',         true],
    ['your (pl.)',    'vuestro/a · vuestros/as',   'vuestros pósteres',          false],
  ].forEach(([en, es, ex, hi], i) => {
    const ry = -120 + i * 74;
    E('rect', { x: -334, y: ry - 28, width: 668, height: 58, rx: 12, fill: hi ? 'rgba(245,183,49,0.16)' : 'rgba(255,255,255,0.05)', stroke: hi ? ES.gold : '#3D417A', 'stroke-width': 2 }, posTbl);
    T(posTbl, -316, ry + 7, en, { size: 18, weight: 700, fill: '#94A3B8', font: FB });
    T(posTbl, -155, ry + 7, es, { size: 20, weight: 800, fill: hi ? '#FFE45C' : '#FFFFFF' });
    T(posTbl, 316, ry + 7, ex, { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  /* 4. Accent Alert: mi/tu vs mí/tú ('accents') */
  const accCmp = esCompare(d.fg,
    { title: '✓ POSSESSIVE (NO ACCENT!)', col: ES.good, body: '**mi** = my:\n✓ **mi dormitorio**\n✓ **mi cama**\n\n**tu** = your:\n✓ **tu armario**' },
    { title: '✗ WITH ACCENT (DIFFERENT!)', col: ES.bad, body: '**mí** = me (NOT my!):\n✗ **mí dormitorio**\n\n**tú** = you (NOT your!):\n✗ **tú armario**' },
    { w: 730 });
  const accStamp = esStamp(d.fg, 'NO ACCENT!', '#EF4444');

  /* 5. Useful Bedroom Adjectives ('adjectives') */
  const adjCard = esCard(d.fg,
    '**8 HANDY BEDROOM ADJECTIVES**\n**grande** (big) · **pequeño** (small) · **nuevo** (new) · **viejo** (old)\n**moderno** (modern) · **cómodo** (comfortable) · **bonito** (pretty) · **feo** (ugly)\n\n• **Mi cama es grande y cómoda.**  ·  **Mis cortinas son azules.**\n• **Tengo una lámpara blanca y moderna.**\n• **Nuestro sofá es viejo pero muy cómodo.**',
    { w: 715, size: 21, tab: 'DESCRIBING OBJECTS', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED POSSESSIVE + COLOUR**\n“my red cushions”:\n1. **el cojín** → **los cojines** (accent drops!)  2. plural → **mis**\n3. colour AFTER noun, masc. pl. → **rojos**  →  **mis cojines rojos**\n\n“our white curtains” (fem. pl. **cortinas**):\n→ **nuestras cortinas blancas**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED AGREEMENT AFTER SON**\n“Las paredes de mi dormitorio son ___ (azul).”\nConsonant adjective → add **-es** → **azules**.\n\n“Los armarios son ___ (marrón).”\nAdd **-es** and DROP the accent → **marrones**!',
    { w: 710, size: 23, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('swatches') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('possessives') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('accents') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('adjectives') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(colG, at('swatches') + 0.06, end('swatches') + 0.2, 778, 390);
  d.pop(posTbl, at('possessives') + 0.06, end('possessives') + 0.2, 775, 375);
  d.pop(accCmp, at('accents') + 0.06, end('accents') + 0.2, 780, 345);
  d.pop(adjCard, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.22), 0.24, pop)));
    swData.forEach((sw, i) => op(sw, P(t, mid('swatches', 0.04 + i * 0.06), 0.22, pop)));
    const stOn = t >= mid('accents', 0.45) && t <= end('accents') + 0.2;
    op(accStamp, stOn ? 1 : 0);
    if (stOn) { tr(accStamp, 780, 582, 0.84); accStamp.set(P(t, mid('accents', 0.45), 0.38, linear)); }
  };
});
