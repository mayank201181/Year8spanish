/* Scene 3: How often? Frequency expressions (frequency).
   Showpieces: Custom SVG Frequency Scale (nunca → siempre), Negative Sandwich formula
   (NO + verb + NUNCA), Days-of-the-week rules (no en, lowercase, todo agreement),
   Counting times (vez → veces, al mes/año), Singapore CCA gold, and worked examples. */
scene('frequency', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('sol'); d.who('tilde'); d.who('cruz');

  /* 1. Discovery: Nunca + Days ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'NUNCA — TWO PATTERNS', col: ES.coral, body: '**Nunca juego al golf.**\n(nunca before verb → alone!)\n\n**No juego nunca al golf.**\n(after verb → add **no**!)' },
    { title: 'DAYS — NO “EN”!', col: ES.sky, body: '**Los lunes hago kárate.**\n(plural = **on Mondays**, habit)\n\n**El lunes voy a hacer kárate.**\n(singular = **on Monday**, once)' },
    { w: 730 });

  /* 2. SHOWPIECE: Custom SVG Frequency Scale ('scale') */
  const scaleG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -188, '¿CON QUÉ FRECUENCIA HACES DEPORTE?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal arrow axis
  E('line', { x1: -312, y1: 6, x2: 300, y2: 6, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, scaleG);
  E('polygon', { points: '298,-4 320,6 298,16', fill: '#94A3B8' }, scaleG);
  T(scaleG, -308, 178, '0%  less often', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  T(scaleG, 308, 178, 'more often  100%', { size: 17, weight: 700, anchor: 'end', fill: '#86EFAC', font: FB });

  // 7 stops alternating above / below the line for zero overlap!
  const stops = [
    [-290, true,  'nunca', 'never', '#EF4444'],
    [-195, false, 'casi nunca', 'hardly ever', '#F97316'],
    [-98,  true,  'de vez en cuando', 'now and then', '#F59E0B'],
    [0,    false, 'a veces', 'sometimes', '#EAB308'],
    [98,   true,  'a menudo', 'often', '#84CC16'],
    [195,  false, 'todos los días', 'cada día', '#22C55E'],
    [286,  true,  'siempre', 'always', '#10B981'],
  ].map(([x, top, sp, en, col]) => {
    const s = G(scaleG);
    E('circle', { cx: x, cy: 6, r: 10, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, s);
    E('line', { x1: x, y1: top ? -6 : 18, x2: x, y2: top ? -44 : 54, stroke: col, 'stroke-width': 2.5 }, s);
    const ty = top ? -78 : 88;
    T(s, x, ty, sp, { size: sp.length > 12 ? 16 : 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(s, x, ty + 22, en, { size: 14, weight: 700, anchor: 'middle', fill: col, font: FB });
    return s;
  });

  /* 3. Negative Sandwich Formula + Word Order ('sandwich') */
  const sandG = G(d.fg);
  const sandForm = esFormula(sandG, 'THE NEGATIVE SANDWICH: NO + VERB + NUNCA', [
    { role: 'TOP SLICE', text: 'No', sub: 'warning light!', col: ES.coral, size: 28 },
    { role: 'FILLING', text: 'hago', sub: 'verb', col: ES.gold, size: 26 },
    { role: 'BOTTOM SLICE', text: 'nunca', sub: 'never', col: ES.coral, size: 26 },
    { role: 'SPORT', text: 'equitación.', sub: 'activity', col: ES.sky, size: 22 },
  ], { w: 710, stroke: ES.coral });
  tr(sandForm, 0, -98);
  const sandNote = esCard(sandG,
    'OR start with **nunca** alone: **Nunca hago equitación.** (NEVER **Hago nunca**!)\nShort adverbs: before verb or end (**A menudo juego al bádminton.**)\nLonger phrases: start or end (**Los fines de semana hago vela.**)',
    { w: 710, size: 20, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(sandNote, 0, 114);

  /* 4. Days of the Week & todo Agreement ('days') */
  const daysCard = esCard(d.fg,
    '**DAYS OF THE WEEK — THREE GOLDEN RULES**\n1. **NO “en”** for “on”: **los lunes** (on Mondays, habit) vs **el lunes** (one Monday)\n2. Always **lowercase**: **el sábado, los domingos** (NEVER **el Sábado**!)\n3. Plurals: **los lunes / los martes** (unchanged) · **los sábados / los domingos** (+s)\n\n**TODO AGREES:** **todos los días / sábados** · **todas las semanas / tardes**',
    { w: 710, size: 21, tab: 'DAYS & HABITS', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 5. Counting Times: vez → veces + al ('times') */
  const timesG = G(d.fg);
  E('rect', { x: -352, y: -222, width: 704, height: 444, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, timesG);
  T(timesG, 0, -176, 'COUNTING TIMES: VEZ → VECES (z → c!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tRows = [
    ['una vez a la semana', 'once a week (la semana = fem.)', ES.coral],
    ['dos veces a la semana', 'twice a week (NEVER dos vezes!)', ES.gold],
    ['tres veces al mes', '3× a month (a + el mes = al!)', ES.sky],
    ['dos veces al año', '2× a year (a + el año = al!)', ES.teal],
  ].map(([sp, en, col], i) => {
    const r = G(timesG); tr(r, 0, -104 + i * 68);
    E('rect', { x: -320, y: -26, width: 640, height: 56, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -298, 7, sp, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 298, 7, en, { size: 16, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  T(timesG, 0, 182, 'Ask: **¿Cuántas veces a la semana juegas al tenis?**', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 6. Singapore CCA Gold ('cca') */
  const ccaCard = esCard(d.fg,
    '**SINGAPORE CCA — SPEAKING EXAM GOLD!**\n“On Tuesdays I play badminton at school\nand on Thursdays I do swimming.\nI love it because it’s healthy!”\n\n**Los martes juego al bádminton en el colegio\ny los jueves hago natación. ¡Me encanta porque es sano!**',
    { w: 705, size: 23, tab: 'SOL’S CCA TIP', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — HOW OFTEN?**\n“I never play golf” → **Nunca juego al golf.** / **No juego nunca al golf.**\n“I never ski” → **Nunca esquío.** / **No esquío nunca.**\n“Ravi swims twice a week” → **Ravi nada dos veces a la semana.**\n“I play tennis on Saturdays” → **Los sábados juego al tenis.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('sandwich') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('days') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('times') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('cca') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(scaleG, at('scale') + 0.06, end('scale') + 0.2, 778, 385);
  d.pop(sandG, at('sandwich') + 0.06, end('sandwich') + 0.2, 780, 380);
  d.pop(daysCard, at('days') + 0.06, end('days') + 0.2, 775, 375);
  d.pop(timesG, at('times') + 0.06, end('times') + 0.2, 780, 380);
  d.pop(ccaCard, at('cca') + 0.06, end('cca') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    stops.forEach((s, i) => op(s, P(t, mid('scale', 0.06 + i * 0.10), 0.22, pop)));
    tRows.forEach((r, i) => op(r, P(t, mid('times', 0.08 + i * 0.14), 0.22, pop)));
  };
});
