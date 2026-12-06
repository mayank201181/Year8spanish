/* Scene 5: Yesterday's weather: hizo, llovió (past).
   Showpieces: Complete Present → Preterite Weather Table, "The Trio with No Hats"
   accent split (hizo, estuvo, hubo vs llovió, nevó, tronó), y → e bonus (Llovió e hizo frío),
   Past Time Signposts chip board, Custom SVG 3-Tense Weather Forecast Strip
   (ayer llovió · hoy hace sol · mañana va a nevar), Worked Examples, and Error Hunt. */
scene('past', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('cruz'); d.who('sam');

  /* 1. Present → Preterite Table ('discovery') */
  const pastTable = esVerbTable(d.fg, 'ONE PAST FORM PER FAMILY (PRETERITE)', [
    { pronoun: 'hace calor / sol', form: 'hizo calor / sol', gloss: 'no hat (irreg.)', boot: true },
    { pronoun: 'llueve',           form: 'llovió',           gloss: 'accent on ó!' },
    { pronoun: 'nieva',            form: 'nevó',             gloss: 'accent on ó!' },
    { pronoun: 'truena',           form: 'tronó',            gloss: 'accent on ó!' },
    { pronoun: 'está nublado',     form: 'estuvo nublado',   gloss: 'no hat (irreg.)', boot: true },
    { pronoun: 'hay tormenta',     form: 'hubo tormenta',    gloss: 'no hat (irreg.)', boot: true },
  ], { w: 725, stroke: ES.lilac });

  /* 2. SHOWPIECE: "The Trio with No Hats" ('nohats') */
  const hatCmp = esCompare(d.fg,
    { title: 'NO HATS (IRREGULAR)', col: ES.gold, body: '**hizo** (NOT **hizó** ✗)\n**estuvo**\n**hubo**\n\nStress stays on the stem → **ZERO ACCENTS!**' },
    { title: 'WEAR A HAT (REGULAR)', col: ES.coral, body: '**llovió** (NOT **llovio / lluevió** ✗)\n**nevó** (NOT **nevo / nievó** ✗)\n**tronó**\n\nStressed **-ó** = accent! Boot stem change vanishes!' },
    { w: 730 });
  const hatStamp = esStamp(d.fg, 'TRIO WITH NO HATS!', '#F5B731');

  /* 3. Sound-smoothing bonus: y → e ('ye') */
  const yeCard = esCard(d.fg,
    '**PRONUNCIATION GEM: Y → E BEFORE “EE” SOUND**\nBecause the **h** in **hizo** is silent, **hizo** starts with an “ee” sound!\nSo **y** (“and”) changes to **e**:\n\n**Llovió e hizo frío.**  (Just like **padres e hijos**!)\n\n**Mucho** works the same: **Ayer hizo mucho calor. El domingo llovió mucho.**',
    { w: 710, size: 22, tab: 'TILDE BONUS', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 4. Past Time Signposts ('signposts') */
  const signG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, signG);
  T(signG, 0, -168, 'PAST TIME SIGNPOSTS → USE PRETERITE!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const signs = [
    ['ayer',                    'yesterday',              '#38BDF8'],
    ['anoche',                  'last night',             '#818CF8'],
    ['anteayer',                'day before yesterday',   '#C084FC'],
    ['el fin de semana pasado', 'last weekend',           '#2EC4B6'],
    ['la semana pasada',        'last week',              '#F59E0B'],
    ['el verano pasado',        'last summer',            '#FB7185'],
  ].map(([sp, en, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = -74 + Math.floor(i / 2) * 102;
    const g = G(signG); tr(g, cx, cy);
    E('rect', { x: -156, y: -40, width: 312, height: 82, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -5, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 25, en, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    return g;
  });

  /* 5. SHOWPIECE: Custom SVG 3-Tense Weather Forecast Strip ('strip') */
  const stripG = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, stripG);
  T(stripG, 0, -192, 'THREE TIME FRAMES — PAST · PRESENT · FUTURE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkPanel = (cx, topLbl, verbSp, tenseLbl, subs, bg, bd, icoKind) => {
    const g = G(stripG); tr(g, cx, -16);
    E('rect', { x: -102, y: -140, width: 204, height: 220, rx: 16, fill: bg, stroke: bd, 'stroke-width': 3.5 }, g);
    T(g, 0, -106, topLbl, { size: 23, weight: 800, anchor: 'middle', fill: '#0F172A' });
    // Weather art inside panel
    const art = G(g); tr(art, 0, -34, 1.15);
    if (icoKind === 'rain') {
      E('path', { d: 'M-22,4 a11,11 0 0 1 3,-19 a14,14 0 0 1 25,-3 a11,11 0 0 1 16,11 a8,8 0 0 1 -3,11 Z', fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 2.2 }, art);
      [-10, 0, 10].forEach(rx => E('line', { x1: rx, y1: 10, x2: rx - 3, y2: 22, stroke: '#0284C7', 'stroke-width': 3, 'stroke-linecap': 'round' }, art));
    } else if (icoKind === 'sun') {
      E('circle', { r: 16, fill: '#FDE047', stroke: '#B45309', 'stroke-width': 2.2 }, art);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * TAU;
        E('line', { x1: (Math.cos(a) * 21).toFixed(1), y1: (Math.sin(a) * 21).toFixed(1), x2: (Math.cos(a) * 28).toFixed(1), y2: (Math.sin(a) * 28).toFixed(1), stroke: '#D97706', 'stroke-width': 3, 'stroke-linecap': 'round' }, art);
      }
    } else {
      E('path', { d: 'M-22,4 a11,11 0 0 1 3,-19 a14,14 0 0 1 25,-3 a11,11 0 0 1 16,11 a8,8 0 0 1 -3,11 Z', fill: '#FFFFFF', stroke: '#334155', 'stroke-width': 2.2 }, art);
      [-10, 10].forEach(sx => {
        E('line', { x1: sx, y1: 10, x2: sx, y2: 22, stroke: '#0369A1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, art);
        E('line', { x1: sx - 5, y1: 13, x2: sx + 5, y2: 19, stroke: '#0369A1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, art);
        E('line', { x1: sx - 5, y1: 19, x2: sx + 5, y2: 13, stroke: '#0369A1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, art);
      });
    }
    T(g, 0, 56, verbSp, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    // Labels below timeline arrow
    T(g, 0, 146, tenseLbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 174, subs, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  };

  const pPast = mkPanel(-228, 'ayer',   'llovió',     'pretérito',       'hizo · llovió · nevó', '#BAE6FD', '#0284C7', 'rain');
  const pPres = mkPanel(0,    'hoy',    'hace sol',   'presente',        'hace · llueve · nieva', '#FEF3C7', '#D97706', 'sun');
  const pFut  = mkPanel(228,  'mañana', 'va a nevar', 'futuro inmediato','va a hacer · va a llover', '#C7D2FE', '#4F46E5', 'snow');

  // Timeline arrow running cleanly between panels and labels
  const tArr = arrow(stripG, -320, 92, 330, 92, { color: ES.gold, width: 5, head: 16 });
  [-228, 0, 228].forEach(tx => E('circle', { cx: tx, cy: 92, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, stripG));
  T(stripG, 0, 206, 'Goal sentence: **Ayer llovió, hoy hace sol y mañana va a hacer mucho calor.**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED EXAMPLES — PRESENT TO PAST**\n1. **Hoy hace viento y está nublado** → **Ayer hizo viento y estuvo nublado.**\n2. “Yesterday it was cold” → **Ayer hizo frío.**\n3. “Last weekend it rained a lot, but today it’s sunny”:\n→ **El fin de semana pasado llovió mucho, pero hoy hace sol.**\n4. “It snowed” (one word) → **nevó** (accent on **ó**!)',
    { w: 715, size: 20, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Error Hunt & Top-Mark 3-Tense Model ('errhunt') */
  const errCard = esCard(d.fg,
    '**ERROR HUNT — FIND 3 MISTAKES!**\n✗ **Ayer hace mucho calor y llovio por la tarde. Mañana van a nevar.**\n✓ **Ayer hizo mucho calor y llovió por la tarde. Mañana va a nevar.**\n\n**TOP-MARK 3-TENSE MODEL (BARCELONA → SINGAPORE):**\n**El sábado hizo sol en Barcelona, el domingo llovió mucho, hoy en Singapur hace calor y mañana va a haber tormenta.**',
    { w: 715, size: 20, tab: 'ERROR HUNT + MODEL', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('nohats') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('ye') - 0.05, { set: 'room', cast: { tilde: { x: 210, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('signposts') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('strip') - 0.05, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('errhunt') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(pastTable, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(hatCmp, at('nohats') + 0.06, end('nohats') + 0.2, 780, 340);
  d.pop(yeCard, at('ye') + 0.06, end('ye') + 0.2, 775, 375);
  d.pop(signG, at('signposts') + 0.06, end('signposts') + 0.2, 775, 380);
  d.pop(stripG, at('strip') + 0.06, end('strip') + 0.2, 775, 385);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.2, 775, 375);
  d.pop(errCard, at('errhunt') + 0.06, end('errhunt') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const stOn = t >= mid('nohats', 0.25) && t <= end('nohats') + 0.2;
    op(hatStamp, stOn ? 1 : 0);
    if (stOn) { tr(hatStamp, 780, 598, 0.80); hatStamp.set(P(t, mid('nohats', 0.25), 0.38, linear)); }
    signs.forEach((s, i) => op(s, P(t, mid('signposts', 0.06 + i * 0.12), 0.22, pop)));
    op(pPast, P(t, mid('strip', 0.08), 0.26, pop));
    op(pPres, P(t, mid('strip', 0.32), 0.26, pop));
    op(pFut,  P(t, mid('strip', 0.56), 0.26, pop));
    tArr.set(P(t, mid('strip', 0.12), 0.65, ease));
  };
});
