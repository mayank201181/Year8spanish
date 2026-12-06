/* Scene 3: The weather map of Spain (map).
   Showpieces: Compass cognates + "W IS FOR… O!" stamp, Custom SVG Spain TV Weather Map
   (Bilbao 16°C rain, Barcelona 20°C cloud, Madrid 24°C sun, Valencia 22°C wind,
   Sevilla 33°C sun + Spanish N·E·S·O compass rose + estar location tags), Temperatures
   & grados, Tilde's Number Accents & veintiún grados board, TV Forecast Frame, and
   Worked Examples 1 & 2. */
scene('map', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('cruz'); d.who('tilde'); d.who('verbo');

  /* 1. Compass Discovery + "W IS FOR… O!" ('discovery') */
  const compG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, compG);
  T(compG, 0, -186, 'COMPASS POINTS — EN EL + DIRECTION', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini animated compass rose on left inside card
  const rose = G(compG); tr(rose, -175, 4);
  E('circle', { r: 108, fill: '#0F172A', stroke: '#475569', 'stroke-width': 3 }, rose);
  E('line', { x1: 0, y1: -66, x2: 0, y2: 66, stroke: '#94A3B8', 'stroke-width': 3 }, rose);
  E('line', { x1: -66, y1: 0, x2: 66, y2: 0, stroke: '#94A3B8', 'stroke-width': 3 }, rose);
  E('polygon', { points: '0,-78 -10,-52 10,-52', fill: '#FACC15' }, rose);
  T(rose, 0, -84, 'N', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rose, 0, 96,  'S', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rose, 84, 8,  'E', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -84, cy: 0, r: 22, fill: '#DC2626', stroke: '#FFE45C', 'stroke-width': 3 }, rose);
  T(rose, -84, 8, 'O', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rose, 0, 140, 'O = oeste (west!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Direction list on right inside card
  const dList = G(compG); tr(dList, 145, -108);
  [
    ['en el norte',    'in the north',  '#38BDF8'],
    ['en el sur',      'in the south',  '#F59E0B'],
    ['en el este',     'in the east',   '#34D399'],
    ['en el oeste',    'in the west (O!)', '#F87171'],
    ['en el centro',   'in the centre', '#C084FC'],
    ['noreste / noroeste', 'NE / NW',   '#CBD5E1'],
    ['sureste / suroeste', 'SE / SW',   '#CBD5E1'],
  ].forEach(([sp, en, col], i) => {
    T(dList, -185, i * 40, sp, { size: 21, weight: 800, fill: col });
    T(dList, 180, i * 40, en, { size: 17, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
  });
  T(compG, 0, 200, 'All directions are masculine: **en el norte de España**!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  const oStamp = esStamp(d.fg, 'W IS FOR… O!', '#F5B731');

  /* 2. SHOWPIECE: Custom SVG Spain TV Weather Map ('spainmap') */
  const mapG = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, mapG);
  T(mapG, -10, -200, 'EL PRONÓSTICO DEL TIEMPO — ESPAÑA', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inner TV map screen (664 x 362)
  const scr = G(mapG); tr(scr, -332, -174);
  E('rect', { x: 0, y: 0, width: 664, height: 362, rx: 14, fill: '#E0F2FE', stroke: '#334155', 'stroke-width': 3 }, scr);

  // Iberian Peninsula silhouette (scaled cleanly from guide.ts map!)
  const landG = G(scr); tr(landG, 55, 16, 1.08);
  E('polygon', {
    points: '78,18 110,22 143,27 175,26 202,29 230,37 261,34 268,38 290,46 324,57 350,62 372,64 400,64 426,66 430,70 420,82 405,95 393,104 364,114 351,129 340,140 322,155 312,173 322,190 331,200 318,206 309,213 304,226 302,239 285,255 265,268 254,272 230,270 210,272 183,272 165,282 145,298 130,288 123,279 110,268 95,262 87,255 84,226 100,197 90,168 103,147 106,118 126,96 110,85 62,82 40,87 39,71 30,60 26,50 40,40 55,33 65,24',
    fill: '#BBF7D0', stroke: '#334155', 'stroke-width': 1.8, 'stroke-linejoin': 'round',
  }, landG);
  // Balearic Islands
  E('ellipse', { cx: 425, cy: 168, rx: 15, ry: 9, fill: '#BBF7D0', stroke: '#334155', 'stroke-width': 1.4 }, landG);
  E('ellipse', { cx: 456, cy: 156, rx: 8, ry: 4, fill: '#BBF7D0', stroke: '#334155', 'stroke-width': 1.4 }, landG);
  E('ellipse', { cx: 373, cy: 192, rx: 7, ry: 5, fill: '#BBF7D0', stroke: '#334155', 'stroke-width': 1.4 }, landG);

  // Seas & neighbour labels
  T(scr, 210, 24,  'Mar Cantábrico',   { size: 13, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  T(scr, 535, 314, 'Mar Mediterráneo', { size: 13, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  T(scr, 88,  346, 'Océano Atlántico', { size: 13, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });
  T(scr, 446, 52,  'FRANCIA',          { size: 13, weight: 800, anchor: 'middle', fill: '#64748B', font: FB });
  T(scr, 76,  218, 'PORTUGAL',         { size: 13, weight: 800, anchor: 'middle', fill: '#64748B', font: FB });

  // Spanish Compass Rose (N, E, S, O) top-right
  const mapRose = G(scr); tr(mapRose, 610, 52);
  E('circle', { r: 34, fill: 'rgba(15,23,42,0.88)', stroke: '#FACC15', 'stroke-width': 2.5 }, mapRose);
  E('line', { x1: 0, y1: -16, x2: 0, y2: 16, stroke: '#CBD5E1', 'stroke-width': 2 }, mapRose);
  E('line', { x1: -16, y1: 0, x2: 16, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2 }, mapRose);
  E('polygon', { points: '0,-20 -4,-11 4,-11', fill: '#FACC15' }, mapRose);
  T(mapRose, 0, -21, 'N', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mapRose, 0, 30,  'S', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mapRose, 24, 4,  'E', { size: 12, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mapRose, -24, 4, 'O', { size: 13, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini weather icon builder for map cities
  const mapIcon = (parent, kind) => {
    const g = G(parent);
    if (kind === 'sun') {
      E('circle', { r: 10, fill: '#FDE047', stroke: '#B45309', 'stroke-width': 1.8 }, g);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * TAU;
        E('line', { x1: (Math.cos(a) * 13).toFixed(1), y1: (Math.sin(a) * 13).toFixed(1), x2: (Math.cos(a) * 18).toFixed(1), y2: (Math.sin(a) * 18).toFixed(1), stroke: '#D97706', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
      }
    } else if (kind === 'cloud') {
      E('path', { d: 'M-14,6 a7,7 0 0 1 2,-12 a9,9 0 0 1 16,-2 a7,7 0 0 1 10,7 a5,5 0 0 1 -2,7 Z', fill: '#FFFFFF', stroke: '#334155', 'stroke-width': 1.8 }, g);
    } else if (kind === 'rain') {
      E('path', { d: 'M-14,2 a7,7 0 0 1 2,-12 a9,9 0 0 1 16,-2 a7,7 0 0 1 10,7 a5,5 0 0 1 -2,7 Z', fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 1.8 }, g);
      [-7, 0, 7].forEach(rx => E('line', { x1: rx, y1: 6, x2: rx - 2.5, y2: 14, stroke: '#0284C7', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g));
    } else if (kind === 'wind') {
      E('path', { d: 'M-16,-5 H4 a4,4 0 1 0 -4,-4 M-16,2 H12 a4,4 0 1 1 -4,4 M-16,9 H0', fill: 'none', stroke: '#1E293B', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
    }
    return g;
  };

  // 5 Spain cities matching guide.ts exact data!
  // Positions in scr coordinates (landG is translated 55, 16, scale 1.08)
  const mkCity = (dotX, dotY, boxX, boxY, name, temp, ico, col) => {
    const g = G(scr);
    E('circle', { cx: dotX, cy: dotY, r: 5.5, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, g);
    const pillG = G(g); tr(pillG, boxX, boxY);
    E('rect', { x: -64, y: -22, width: 128, height: 44, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, pillG);
    const ic = mapIcon(pillG, ico); tr(ic, -42, 0, 0.85);
    T(pillG, -18, -3, name, { size: 14, weight: 800, fill: '#FFFFFF' });
    T(pillG, -18, 14, temp, { size: 13, weight: 800, fill: '#FFE45C', font: FB });
    return g;
  };

  const cityPins = [
    mkCity(303, 64,  280, 96,  'Bilbao',    '16 °C', 'rain',  '#38BDF8'),  // north
    mkCity(476, 128, 558, 128, 'Barcelona', '20 °C', 'cloud', '#94A3B8'),  // north-east
    mkCity(277, 166, 260, 200, 'Madrid',    '24 °C', 'sun',   '#FACC15'),  // centre
    mkCity(387, 203, 470, 224, 'Valencia',  '22 °C', 'wind',  '#2EC4B6'),  // east
    mkCity(199, 284, 290, 294, 'Sevilla',   '33 °C', 'sun',   '#F97316'),  // south
  ];
  T(mapG, 0, 214, 'Location = **estar**: **Madrid está en el centro** (NEVER **es**!) · **Sevilla está en el sur**', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 3. Temperatures & Grados ('temps') */
  const tempCard = esCard(d.fg,
    '**TEMPERATURES — LA TEMPERATURA & LOS GRADOS**\n**la temperatura máxima** (highest) · **la temperatura mínima** (lowest)\n\nTWO WAYS TO SAY IT:\n1. **La temperatura máxima es de treinta grados.** (30 °C)\n2. **Hace treinta grados.**\nBelow zero: **dos grados bajo cero** / **menos dos grados** (−2 °C)',
    { w: 710, size: 22, tab: 'TEMPERATURES', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 4. Tilde's Number Accents & veintiún grados ('numbers') */
  const numG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, numG);
  T(numG, 0, -178, 'TEMPERATURE NUMBERS & ACCENT TRAPS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const numRows = [
    ['16', 'dieciséis',       true],  ['20', 'veinte',          false],
    ['21', 'veintiún grados', true],  ['22', 'veintidós',       true],
    ['23', 'veintitrés',      true],  ['24', 'veinticuatro',    false],
    ['26', 'veintiséis',      true],  ['30', 'treinta',         false],
    ['33', 'treinta y tres',  false], ['40', 'cuarenta',        false],
  ];
  numRows.forEach(([n, sp, acc], i) => {
    const cx = i % 2 === 0 ? -172 : 172, cy = -114 + Math.floor(i / 2) * 56;
    const r = G(numG); tr(r, cx, cy);
    E('rect', { x: -158, y: -22, width: 316, height: 46, rx: 10, fill: acc ? 'rgba(245,183,49,0.18)' : '#1E224A', stroke: acc ? ES.gold : '#475569', 'stroke-width': 2.5 }, r);
    T(r, -142, 7, n, { size: 21, weight: 800, fill: acc ? '#FFE45C' : '#94A3B8' });
    T(r, -86,  7, sp, { size: 21, weight: 800, fill: acc ? '#FFFFFF' : '#E2E8F0' });
  });
  T(numG, 0, 174, '**veintiuno** drops **-o** before **grados** → **veintiún grados**!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(numG, 0, 202, 'Never write **veintiuno grados**! Keep accents on 16, 21, 22, 23, 26.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFFFFF', font: FB });

  /* 5. TV Forecast Frame ('frame') */
  const frameG = G(d.fg);
  const fForm = esFormula(frameG, 'TV FORECAST FRAME — EL PRONÓSTICO DEL TIEMPO', [
    { role: 'REGION', text: 'En el sur', sub: 'in the south', col: ES.sky, size: 22 },
    { role: 'WEATHER', text: 'hace sol', sub: 'it is sunny', col: ES.gold, size: 22 },
    { role: 'TEMPERATURE', text: '33 grados', sub: 'treinta y tres', col: ES.coral, size: 21 },
  ], { w: 720, stroke: ES.gold });
  tr(fForm, 0, -76);
  const fEx = esCard(frameG,
    '**HOTTEST CITY ON OUR MAP (SEVILLA):**\n**En el sur hace sol y la temperatura máxima es de treinta y tres grados.**',
    { w: 720, size: 23, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(fEx, 0, 118);

  /* 6. Worked Example 1 — Bilbao ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — READ THE MAP (BILBAO)**\n1. Top coast → **en el norte**\n2. Rain cloud → **llueve**\n3. 16 °C → **dieciséis grados** (accent on **é**!)\n→ **En el norte, en Bilbao, llueve y hace dieciséis grados.**\nYour turn (south + sun) → **En el sur hace sol.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 — Valencia ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — EAST COAST (VALENCIA)**\n1. East coast → **en el este**   ·   2. Wind → **hace viento**\n3. 22 °C → **veintidós** (accent on **ó**!)\n→ **En el este hace viento y la temperatura máxima es de veintidós grados.**\nYour turn (21 degrees) → **veintiún grados**!',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('spainmap') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('temps') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('numbers') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('frame') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(compG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 355);
  d.pop(mapG, at('spainmap') + 0.06, end('spainmap') + 0.2, 775, 385);
  d.pop(tempCard, at('temps') + 0.06, end('temps') + 0.2, 775, 375);
  d.pop(numG, at('numbers') + 0.06, end('numbers') + 0.2, 780, 385);
  d.pop(frameG, at('frame') + 0.06, end('frame') + 0.2, 775, 380);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const stOn = t >= mid('discovery', 0.42) && t <= end('discovery') + 0.2;
    op(oStamp, stOn ? 1 : 0);
    if (stOn) { tr(oStamp, 775, 636, 0.78); oStamp.set(P(t, mid('discovery', 0.42), 0.38, linear)); }
    cityPins.forEach((p, i) => op(p, P(t, mid('spainmap', 0.08 + i * 0.14), 0.24, pop)));
  };
});
