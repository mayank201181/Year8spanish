/* Scene 4: Cuando hace sol & forecasts (plans).
   Showpieces: 3-Pattern Discovery Board (cuando habit vs si plan vs va a forecast),
   Habit formula, Si plan formula + si vs sí accent check, Immediate Future va a + infinitive
   table, "VA + INFINITIVE!" Trap Stamp, and Worked Examples 1 & 2. */
scene('plans', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('sol'); d.who('tilde'); d.who('verbo'); d.who('cruz');

  /* 1. Discovery: 3 Weather Patterns ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -176, 'THREE WEATHER PATTERNS TO MASTER', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['1. HABIT (cuando)',      'Cuando llueve, veo la tele.',                        'present + present', ES.sky],
    ['2. PLAN (si)',           'Si hace buen tiempo mañana, voy a jugar al tenis.',  'si + present → voy a', ES.teal],
    ['3. FORECAST (va a)',     'Mañana va a llover.',                                'va a + infinitive!', ES.gold],
  ].map(([tag, sp, rule, col], i) => {
    const r = G(discG); tr(r, 0, -82 + i * 108);
    E('rect', { x: -325, y: -44, width: 650, height: 90, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -14, tag, { size: 17, weight: 800, fill: col, font: FB });
    T(r, -304, 18, sp, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 304, -14, rule, { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    return r;
  });

  /* 2. Habits: cuando + present, + present ('habits') */
  const habG = G(d.fg);
  const habForm = esFormula(habG, 'HABITS: CUANDO + PRESENT, + PRESENT', [
    { role: 'WHENEVER', text: 'Cuando', sub: 'when', col: ES.sky, size: 23 },
    { role: 'WEATHER', text: 'hace sol,', sub: 'present', col: ES.gold, size: 22 },
    { role: 'ACTIVITY', text: 'voy a la playa.', sub: 'present', col: ES.teal, size: 20 },
  ], { w: 720, stroke: ES.sky });
  tr(habForm, 0, -104);
  const habEx = esCard(habG,
    '**Cuando hace calor, nado en la piscina del condominio.**\n**Cuando llueve mucho en Singapur, voy al centro comercial.**\nFlip order (no comma): **Voy a la playa cuando hace sol.**',
    { w: 720, size: 21, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(habEx, 0, 104);

  /* 3. Plans: si + present, + voy a + infinitive ('siplans') */
  const siG = G(d.fg);
  const siForm = esFormula(siG, 'PLANS: SI (IF) + PRESENT, + VOY A + INFINITIVE', [
    { role: 'IF (NO ACCENT!)', text: 'Si', sub: 'sí = yes!', col: ES.coral, size: 24 },
    { role: 'WEATHER', text: 'llueve,', sub: 'present', col: ES.gold, size: 22 },
    { role: 'PLAN', text: 'voy a quedarme', sub: 'voy a + inf.', col: ES.teal, size: 19 },
  ], { w: 720, stroke: ES.coral });
  tr(siForm, 0, -104);
  const siEx = esCard(siG,
    '**Si hace buen tiempo, voy a montar en bici.**\n**Si llueve, voy a quedarme en casa.** (or **me voy a quedar**)\n**Si hace sol el sábado, vamos a ir al parque.**\nACCENT CHECK: **si** = if (no accent)  ·  **sí** = yes (accent!)',
    { w: 720, size: 20, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(siEx, 0, 114);

  /* 4. Immediate Future Forecasts: va a + infinitive ('forecast') */
  const futTable = esVerbTable(d.fg, 'FORECASTS: VA A + INFINITIVE (“GOING TO…”)', [
    { pronoun: 'hace sol',     form: 'va a hacer sol',      gloss: 'be sunny', boot: true },
    { pronoun: 'hace calor',   form: 'va a hacer calor',    gloss: 'be hot' },
    { pronoun: 'llueve',       form: 'va a llover',         gloss: 'rain', boot: true },
    { pronoun: 'nieva',        form: 'va a nevar',          gloss: 'snow', boot: true },
    { pronoun: 'está nublado', form: 'va a estar nublado',  gloss: 'be cloudy' },
    { pronoun: 'hay tormenta', form: 'va a haber tormenta', gloss: 'be a storm', boot: true },
  ], { w: 730, stroke: ES.lilac });

  /* 5. VA + INFINITIVE Trap Card & Stamp ('vatrap') */
  const vaCmp = esCompare(d.fg,
    { title: '✗ TWO CLASSIC TRAPS', col: ES.bad, body: '**Mañana van a llover.** ✗\n(Weather is NEVER plural!)\n\n**Mañana va a llueve.** ✗\n(Never conjugate after **va a**!)' },
    { title: '✓ VA + INFINITIVE', col: ES.good, body: '**Mañana va a llover.** ✓\n(**va** = 3rd person singular!)\n\nBase verb relaxes into **infinitive**:\n**hacer · llover · nevar · estar · haber**' },
    { w: 725 });
  const vaStamp = esStamp(d.fg, 'VA + INFINITIVE!', '#22C55E');

  /* 6. Worked Example 1 — Habits ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — WEATHER HABITS**\n“When it’s hot, I swim in the pool.”\n1. **cuando** + present → **Cuando hace calor,**\n2. **nadar** (yo) → **nado en la piscina.**\n→ **Cuando hace calor, nado en la piscina.**\nCold + video games (**jugar**, u→ue): **Cuando hace frío, juego a los videojuegos.**',
    { w: 710, size: 21, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 — Forecast + Plan + Extended ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — FORECAST + PLAN**\n“Tomorrow it’s going to rain. If it rains, I’m going to read a book.”\n→ **Mañana va a llover. Si llueve, voy a leer un libro.**\nGoing to be sunny? → **Mañana va a hacer sol.**\nTop-mark stretch: **Si llueve, voy a ver una película, pero si hace sol, voy a ir a la playa.**',
    { w: 710, size: 20, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('habits') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('siplans') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('forecast') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('vatrap') - 0.05, { conf: 'verbo', cast: { verbo: { x: 255, y: 455, s: 1.0, mood: 'shock', sweat: 1 } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 380);
  d.pop(habG, at('habits') + 0.06, end('habits') + 0.2, 775, 385);
  d.pop(siG, at('siplans') + 0.06, end('siplans') + 0.2, 780, 385);
  d.pop(futTable, at('forecast') + 0.06, end('forecast') + 0.2, 775, 385);
  d.pop(vaCmp, at('vatrap') + 0.06, end('vatrap') + 0.2, 780, 340);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.08 + i * 0.24), 0.24, pop)));
    const stOn = t >= mid('vatrap', 0.36) && t <= end('vatrap') + 0.2;
    op(vaStamp, stOn ? 1 : 0);
    if (stOn) { tr(vaStamp, 780, 596, 0.84); vaStamp.set(P(t, mid('vatrap', 0.36), 0.38, linear)); }
  };
});
