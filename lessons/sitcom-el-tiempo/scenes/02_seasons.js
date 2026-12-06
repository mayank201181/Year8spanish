/* Scene 2: Seasons, months & climate (seasons).
   Showpieces: 3-City January Discovery Board (Madrid vs Buenos Aires vs Singapore),
   4-Season Showcase with articles, 12-Month Lowercase Calendar Grid + "ALL LOWERCASE!"
   pill, el clima vs el tiempo + Frequency Ladder, Spain vs Singapore & Southern Hemisphere
   Climate Board, and Worked Examples 1 & 2. */
scene('seasons', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('cruz'); d.who('tilde'); d.who('verbo');

  /* 1. Discovery: January in 3 cities ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -176, 'JANUARY (enero) IN THREE CITIES', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const discRows = [
    ['MADRID (North)',        'En Madrid, en enero hace frío.',                 'Winter north of the equator', '#38BDF8'],
    ['BUENOS AIRES (South)',  'En Buenos Aires, en enero hace calor.',          'Summer south of the equator!', '#F59E0B'],
    ['SINGAPORE (Equator)',   'En Singapur, en enero hace calor y llueve mucho.', 'Hot all year + monsoon rain', '#34D399'],
  ].map(([city, sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -86 + i * 102);
    E('rect', { x: -325, y: -42, width: 650, height: 86, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -12, city, { size: 17, weight: 800, fill: col, font: FB });
    T(r, -304, 15, sp, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 304, -12, note, { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });
  T(discG, 0, 198, 'Clue 1: **enero** has a small letter!   ·   Clue 2: Seasons flip south of the equator!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 2. Custom SVG 4-Season Tiles ('seasons4') */
  const seaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, seaG);
  T(seaG, 0, -186, 'LAS ESTACIONES — THE FOUR SEASONS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sTiles = [
    ['la primavera', 'spring',  'en primavera · flowers bloom', '#4ADE80', '#14532D'],
    ['el verano',    'summer',  'En verano hace calor.',        '#FACC15', '#713F12'],
    ['el otoño',     'autumn',  'en otoño · cool breeze',       '#FB923C', '#7C2D12'],
    ['el invierno',  'winter',  'En invierno hace frío.',       '#38BDF8', '#0C4A6E'],
  ].map(([sp, en, ex, col, bg], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = i < 2 ? -64 : 84;
    const g = G(seaG); tr(g, cx, cy);
    E('rect', { x: -156, y: -62, width: 312, height: 126, rx: 16, fill: bg, stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -22, sp, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 12, en, { size: 20, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(g, 0, 44, ex, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  T(seaG, 0, 198, 'Learn each season with its article (**la / el**), always **lowercase**!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 3. Custom SVG 12-Month Lowercase Calendar Grid ('months12') */
  const monG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, monG);
  T(monG, 0, -190, 'LOS MESES — 12 LOWERCASE MONTHS', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const months = [
    ['enero', 'Jan'], ['febrero', 'Feb'], ['marzo', 'Mar'],
    ['abril', 'Apr'], ['mayo', 'May'], ['junio', 'Jun'],
    ['julio', 'Jul'], ['agosto', 'Aug'], ['septiembre', 'Sep'],
    ['octubre', 'Oct'], ['noviembre', 'Nov'], ['diciembre', 'Dec'],
  ];
  const mCells = months.map(([es, en], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = -216 + col * 216, cy = -114 + row * 72;
    const g = G(monG); tr(g, cx, cy);
    const cog = ['marzo', 'abril', 'octubre', 'diciembre'].includes(es);
    E('rect', { x: -98, y: -28, width: 196, height: 56, rx: 12, fill: cog ? '#2E2A5E' : '#1E224A', stroke: cog ? ES.gold : '#475569', 'stroke-width': 2.5 }, g);
    T(g, -82, 7, es, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(g, 82, 7, en, { size: 17, weight: 700, anchor: 'end', fill: cog ? '#FFE45C' : '#94A3B8', font: FB });
    return g;
  });
  T(monG, 0, 168, 'Months, seasons & days (**el lunes**) = **NO CAPITAL LETTER!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(monG, 0, 200, 'Examples: **en marzo** · **en julio y agosto**  (also **setiembre** in some countries)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFFFFF', font: FB });

  /* 4. el clima vs el tiempo + Frequency Ladder ('climate') */
  const cliG = G(d.fg);
  const cliCard = esCard(cliG,
    '**EL CLIMA vs EL TIEMPO**\n**el clima** = usual weather of a place (climate)\n**el tiempo** = weather now — AND **time** (**No tengo tiempo** = I don’t have time!)',
    { w: 710, size: 22, tab: 'TWO KEY NOUNS', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });
  tr(cliCard, 0, -108);

  const freqBox = G(cliG); tr(freqBox, 0, 100);
  E('rect', { x: -355, y: -96, width: 710, height: 192, rx: 20, fill: 'rgba(20,22,48,0.96)', stroke: ES.gold, 'stroke-width': 3.5 }, freqBox);
  T(freqBox, 0, -60, 'FREQUENCY WORDS (GO BEFORE THE VERB)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const freqs = [
    ['siempre', 'always', 1.0, '#22C55E'],
    ['normalmente', 'normally', 0.78, '#38BDF8'],
    ['a veces', 'sometimes', 0.50, '#FACC15'],
    ['casi nunca', 'hardly ever', 0.22, '#FB923C'],
    ['nunca', 'never', 0.08, '#EF4444'],
  ].map(([sp, en, lvl, col], i) => {
    const cx = -270 + i * 135;
    const g = G(freqBox); tr(g, cx, 10);
    E('rect', { x: -58, y: -38, width: 116, height: 96, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -42, y: 26 - Math.round(lvl * 34), width: 84, height: Math.round(lvl * 34) + 6, rx: 4, fill: col, opacity: 0.32 }, g);
    T(g, 0, -10, sp, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 44, en, { size: 15, weight: 700, anchor: 'middle', fill: col, font: FB });
    return g;
  });

  /* 5. Spain vs Singapore + Southern Hemisphere ('compare') */
  const cmpBoard = esCompare(d.fg,
    { title: 'SPAIN & SOUTH', col: ES.gold, body: '**En el norte llueve mucho.**\n**Sevilla:** > 40 °C (**muchísimo calor**), **casi nunca nieva.**\n**Sierra Nevada:** snow in winter!\n**Argentina/Chile:** **la Navidad** = summer!' },
    { title: 'SINGAPORE (EQUATOR)', col: ES.teal, body: '**En Singapur siempre hace calor.**\n**Llueve mucho, sobre todo en diciembre.**\nNo 4 seasons — **dos monzones**!\n**A veces hay tormenta por la tarde.**' },
    { w: 730 });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — SEASON + WEATHER**\n“In winter it is cold and it snows.”\n1. “In winter” → **en invierno** (lowercase!)\n2. “It is cold” → **hace frío**   ·   3. **nevar** (e→ie) → **nieva**\n→ **En invierno hace frío y nieva.**\nYour turn (“In summer it is hot”) → **En verano hace calor.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — COMPARE TWO CLIMATES**\n“In Singapore it is always hot, but in Madrid it is cold in January.”\n1. **siempre** goes before the verb → **siempre hace calor**\n2. Join with **pero** · lowercase **en enero**!\n→ **En Singapur siempre hace calor, pero en Madrid hace frío en enero.**\nRains a lot → **En Singapur llueve mucho.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('seasons4') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('months12') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('climate') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(seaG, at('seasons4') + 0.06, end('seasons4') + 0.2, 775, 385);
  d.pop(monG, at('months12') + 0.06, end('months12') + 0.2, 780, 385);
  d.pop(cliG, at('climate') + 0.06, end('climate') + 0.2, 775, 385);
  d.pop(cmpBoard, at('compare') + 0.06, end('compare') + 0.2, 775, 380);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    discRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.20), 0.24, pop)));
    sTiles.forEach((s, i) => op(s, P(t, mid('seasons4', 0.08 + i * 0.16), 0.24, pop)));
    mCells.forEach((m, i) => op(m, P(t, mid('months12', 0.04 + i * 0.06), 0.18, pop)));
    freqs.forEach((f, i) => op(f, P(t, mid('climate', 0.30 + i * 0.10), 0.22, pop)));
  };
});
