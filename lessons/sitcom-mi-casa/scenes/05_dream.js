/* Scene 5: My dream home (look-ahead) (dream).
   Covers Hana's dream home discovery, Year 9 look-ahead -ría conditional chunks
   (Me gustaría + infinitive, Mi casa ideal tendría…), 8 Dream Features board +
   Singapore rooftop pool (en la azotea), False Friend alarm (biblioteca vs librería),
   porque / ya que reasons, worked examples, and Real vs Dream contrast blueprint. */
scene('dream', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sol'); d.who('verbo'); d.who('sam'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: Hana's Dream Home ('discovery') */
  const hanaCard = esCard(d.fg,
    '**HANA’S DREAM HOME:**\n“**Me gustaría vivir** en una casa enorme en la costa,\n**porque** me encanta el mar.\nMi casa ideal **tendría** una piscina, un cine\ny un jardín muy grande.”\n\n**me gustaría** = I would like  ·  **tendría** = would have',
    { w: 705, size: 23, tab: 'YEAR 9 LOOK-AHEAD', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 2. Two Golden -ría Chunks ('chunks') */
  const chG = G(d.fg);
  const chForm = esFormula(chG, 'ADD -RÍA, DREAM AWAY! (CONDITIONAL CHUNKS)', [
    { role: 'WOULD LIKE', text: 'Me gustaría', sub: 'I would like', col: ES.gold, size: 21 },
    { role: 'INFINITIVE', text: 'vivir / tener', sub: 'NEVER vivo!', col: ES.good, size: 21 },
    { role: 'WOULD HAVE', text: 'tendría…', sub: 'or tiene…', col: ES.lilac, size: 22 },
  ], { w: 710, stroke: ES.lilac });
  tr(chForm, 0, -94);
  const chNote = esCard(chG,
    'An **infinitive** is the base “to…” verb (**vivir**, **tener**).\n✓ **Me gustaría vivir en la costa.**\n✗ **Me gustaría vivo en la costa.** (NEVER conjugate twice!)',
    { w: 710, size: 23, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(chNote, 0, 114);

  /* 3. Dream Features 8-Tile Board ('features') */
  const featG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, featG);
  T(featG, 0, -196, 'MI CASA IDEAL TENDRÍA… (DREAM FEATURES)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fTiles = [
    ['una piscina', 'swimming pool', ES.sky, -162, -124],
    ['un gimnasio', 'a gym', ES.teal, 162, -124],
    ['un cine', 'a cinema', ES.lilac, -162, -46],
    ['una sala de juegos', 'games room', ES.gold, 162, -46],
    ['una biblioteca', 'a library ✓', ES.good, -162, 32],
    ['un ascensor', 'a lift', ES.sky, 162, 32],
    ['una pista de tenis', 'tennis court', ES.teal, -162, 110],
    ['vistas al mar', 'sea views', ES.coral, 162, 110],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(featG); tr(b, cx, cy);
    E('rect', { x: -152, y: -32, width: 304, height: 64, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 21, en, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  E('rect', { x: -314, y: 158, width: 628, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, featG);
  T(featG, 0, 193, 'SG Dream: **un piso muy alto con una piscina en la azotea** (rooftop pool)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 4. False Friend Alarm ('falsefriend') */
  const ffCmp = esCompare(d.fg,
    { title: '✓ UNA BIBLIOTECA', col: ES.good, body: '= **a library**\n\nMi casa ideal tendría\n**una biblioteca enorme**,\nya que me encanta leer.' },
    { title: '✗ UNA LIBRERÍA', col: ES.bad, body: '= **a bookshop!**\n\nLooks like “library”,\nbut it’s a **false friend**!\nDon’t mix them up!' },
    { w: 730 });
  const ffStamp = esStamp(d.fg, 'FALSE FRIEND!', '#EF4444');

  /* 5. Justify with porque / ya que ('justify') */
  const justCard = esCard(d.fg,
    '**ALWAYS JUSTIFY WITH PORQUE / YA QUE!**\n• **porque me encanta el mar** — because I love the sea\n• **porque me gusta nadar** — because I like swimming\n• **porque el campo es tranquilo** — because it’s peaceful\n• **ya que hay mucho espacio** — since there’s lots of space',
    { w: 705, size: 23, tab: 'JUSTIFY YOUR DREAM', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 6. Worked Dream Answers ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED DREAM ANSWERS**\n1. “Modern flat in the centre of Barcelona”:\n**Me gustaría vivir en un piso moderno en el centro de Barcelona.**\n\n2. Feature + reason (plural **videojuegos** → **encantan**!):\n**Mi casa ideal tendría una sala de juegos porque me encantan los videojuegos.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Real vs Dream Contrast Blueprint ('contrast') */
  const conG = G(d.fg);
  const conForm = esFormula(conG, 'TOP-MARK MOVE: CONTRAST REAL VS DREAM!', [
    { role: 'REAL HOME', text: 'Ahora vivo en…', sub: 'un piso pequeño', col: ES.sky, size: 19 },
    { role: 'LINK', text: 'pero', sub: 'but', col: ES.gold, size: 26 },
    { role: 'DREAM CHUNK', text: 'me gustaría vivir', sub: 'una casa grande', col: ES.good, size: 18 },
  ], { w: 720, stroke: ES.gold });
  tr(conForm, 0, -90);
  const conCard = esCard(conG,
    '**Ahora vivo en un piso pequeño en Singapur,\npero me gustaría vivir en una casa grande en la costa.**',
    { w: 720, size: 24, icon: 'tick', stroke: ES.good, boldFill: '#FFE45C' });
  tr(conCard, 0, 114);

  /* Shots */
  d.shot(0, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('chunks') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('features') - 0.05, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('falsefriend') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('justify') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('contrast') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } });

  d.pop(hanaCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(chG, at('chunks') + 0.06, end('chunks') + 0.2, 775, 385);
  d.pop(featG, at('features') + 0.06, end('features') + 0.2, 775, 385);
  d.pop(ffCmp, at('falsefriend') + 0.06, end('falsefriend') + 0.2, 780, 345);
  d.pop(justCard, at('justify') + 0.06, end('justify') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(conG, at('contrast') + 0.06, end('contrast') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    fTiles.forEach((b, i) => op(b, P(t, mid('features', 0.04 + i * 0.08), 0.20, pop)));
    const stOn = t >= mid('falsefriend', 0.42) && t <= end('falsefriend') + 0.2;
    op(ffStamp, stOn ? 1 : 0);
    if (stOn) { tr(ffStamp, 780, 582, 0.88); ffStamp.set(P(t, mid('falsefriend', 0.42), 0.38, linear)); }
  };
});
