/* Scene 3: Spelling changes: jugué, toqué, empecé (spelling).
   Showpiece: Custom SVG -car / -gar / -zar Sound-Guard Anvil forging
   -car → -qué, -gar → -gué, -zar → -cé ONLY in the yo form!
   Plus sound-rule discovery (gente/cine), yo-only 3-verb table + NO BOOT stamp,
   context sentences, leer → leyó/leyeron family table, and worked examples. */
scene('spelling', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('sol'); d.who('cruz');

  /* 1. Discovery: Why does spelling change? ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'IF YOU KEPT G / C…', col: ES.bad, body: '**jugé** → sounds like “hu-HÉ”!\n(like **gente** — throaty h!)\n\n**tocé** → sounds like “to-THÉ”!\n(like **cine** — soft c!)' },
    { title: 'KEEP THE SOUND!', col: ES.good, body: '**jugué** → silent **u** keeps\nthe hard **g** sound!\n\n**toqué** → **qu** keeps\nthe crisp **k** sound!' },
    { w: 730 });

  /* 2. Custom SVG Showpiece: -CAR / -GAR / -ZAR Sound-Guard Anvil ('anvil') */
  const anvilG = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, anvilG);
  T(anvilG, 0, -198, 'SOUND-GUARD ANVIL — YO FORM ONLY (-É)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini anvil icon top-right inside card
  const anvilIcon = G(anvilG); tr(anvilIcon, 294, -206, 0.52);
  E('path', { d: 'M-42,-12 L42,-12 L34,8 L18,12 L24,28 L-28,28 L-20,12 L-46,2 Z', fill: '#64748B', stroke: '#F8FAFC', 'stroke-width': 3 }, anvilIcon);
  const anvilSpark = spark(anvilG, 14, { color: '#FFE45C', seed: 9 }); tr(anvilSpark, 294, -218);

  const lanes = [
    ['-car', 'tocar · sacar · buscar', '-qué', 'toqué · saqué · busqué', 'c → qu  (keeps k)', ES.sky, -108],
    ['-gar', 'jugar · llegar · pagar', '-gué', 'jugué · llegué · pagué', 'g → gu  (hard g)', ES.teal, -4],
    ['-zar', 'empezar · cruzar · almorzar', '-cé', 'empecé · crucé · almorcé', 'z → c  (writes ce)', ES.coral, 100],
  ].map(([fromTag, fromEx, toTag, toEx, why, col, cy]) => {
    const ln = G(anvilG); tr(ln, 0, cy);
    // Left input box
    E('rect', { x: -332, y: -42, width: 220, height: 84, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, ln);
    T(ln, -222, -10, fromTag, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(ln, -222, 22, fromEx, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Forging arrow
    const arr = arrow(ln, -102, 0, -48, 0, { color: ES.gold, width: 5, head: 14 });
    // Right forged shield box
    E('rect', { x: -40, y: -42, width: 234, height: 84, rx: 12, fill: '#14362E', stroke: '#FFE45C', 'stroke-width': 3 }, ln);
    T(ln, 77, -10, toTag, { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ln, 77, 22, toEx, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    // Rule pill right
    E('rect', { x: 204, y: -32, width: 128, height: 64, rx: 10, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2 }, ln);
    const parts = why.split('  ');
    T(ln, 268, -4, parts[0], { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ln, 268, 20, parts[1], { size: 13, weight: 700, anchor: 'middle', fill: col, font: FB });
    return { ln, arr };
  });

  const mnemBar = G(anvilG); tr(mnemBar, 0, 192);
  E('rect', { x: -332, y: -28, width: 664, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, mnemBar);
  T(mnemBar, 0, 7, 'HOOK: **Car, gar, zar — in the yo form they change who they are!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. YO-Only + No Boot 4-Column Table ('yoonly') */
  const yoTbl = G(d.fg);
  E('rect', { x: -355, y: -186, width: 710, height: 372, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.coral, 'stroke-width': 4 }, yoTbl);
  T(yoTbl, 0, -142, 'ONLY YO CHANGES — EVERY OTHER FORM IS REGULAR!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(yoTbl, -264, -102, 'SUBJECT', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(yoTbl, -92,  -102, 'JUGAR (-gar)', { size: 16, weight: 800, anchor: 'middle', fill: ES.teal, font: FB });
  T(yoTbl, 82,   -102, 'TOCAR (-car)', { size: 16, weight: 800, anchor: 'middle', fill: ES.sky, font: FB });
  T(yoTbl, 250,  -102, 'EMPEZAR (-zar)', { size: 16, weight: 800, anchor: 'middle', fill: ES.coral, font: FB });
  [
    ['yo (-é)',   'jugué',    'toqué',    'empecé',    true],
    ['tú',        'jugaste',  'tocaste',  'empezaste', false],
    ['él / ella', 'jugó',     'tocó',     'empezó',    false],
    ['nosotros',  'jugamos',  'tocamos',  'empezamos', false],
    ['ellos',     'jugaron',  'tocaron',  'empezaron', false],
  ].forEach(([subj, jug, toc, emp, hi], i) => {
    const ry = -60 + i * 50;
    E('rect', { x: -332, y: ry - 22, width: 664, height: 42, rx: 10, fill: hi ? 'rgba(245,183,49,0.20)' : (i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)') }, yoTbl);
    T(yoTbl, -264, ry + 7, subj, { size: 18, weight: 700, anchor: 'middle', fill: hi ? '#FFE45C' : '#CBD5E1', font: FB });
    T(yoTbl, -92,  ry + 7, jug,  { size: 22, weight: 800, anchor: 'middle', fill: hi ? '#FFE45C' : '#FFFFFF' });
    T(yoTbl, 82,   ry + 7, toc,  { size: 22, weight: 800, anchor: 'middle', fill: hi ? '#FFE45C' : '#FFFFFF' });
    T(yoTbl, 250,  ry + 7, emp,  { size: 22, weight: 800, anchor: 'middle', fill: hi ? '#FFE45C' : '#FFFFFF' });
  });
  const noBootStamp = esStamp(d.fg, 'NO BOOT!', '#EF4444');

  /* 4. Context Sentences ('context') */
  const ctxCard = esCard(d.fg,
    '**SPELLING-GUARD VERBS IN REAL SENTENCES:**\n**Jugué** al bádminton en el polideportivo.\n**Saqué** la basura y **fregué** los platos.\n**Saqué** muchas fotos en Barcelona.\n**Llegué** tarde al colegio porque llovió.\n**Pagué** diez dólares.  ·  **Empecé** los deberes a las cinco.',
    { w: 705, size: 22, tab: 'IN CONTEXT', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5. leer → leyó / leyeron Table ('leer') */
  const leerTbl = esVerbTable(d.fg, 'LEER (to read) — I BECOMES Y BETWEEN VOWELS!', [
    { pronoun: 'yo', form: 'leí', gloss: 'accent splits e-í' },
    { pronoun: 'tú', form: 'leíste', gloss: 'accent splits e-í' },
    { pronoun: 'él / ella', form: 'leyó', gloss: 'i → y! (no leió)', boot: true },
    { pronoun: 'nosotros', form: 'leímos', gloss: 'accent splits e-í' },
    { pronoun: 'vosotros', form: 'leísteis', gloss: 'accent splits e-í' },
    { pronoun: 'ellos / -as', form: 'leyeron', gloss: 'i → y! (creyó · oyó)', boot: true },
  ], { w: 700, stroke: ES.lilac });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — -GAR VERBS**\n“I played football with Diego”\n**jugar** (-gar → silent **u**, NO boot!, ball game → **al**):\n→ **Jugué al fútbol con Diego.**\n\n“I arrived late” (**llegar**, yo → **g → gu**):\n→ **Llegué tarde.**',
    { w: 700, size: 23, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — -CAR, -ZAR & LEER**\nSwitch **Mi hermano sacó la basura** to yo:\n**sacar** (-car → **c → qu**) → **Saqué la basura.**\n**empezar** (yo, **z → c**, no boot) → **empecé**\n\n“My friends read a book” → **Mis amigos leyeron un libro.**\n(él / ella → **leyó**)',
    { w: 705, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('anvil') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('yoonly') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('context') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('leer') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(anvilG, at('anvil') + 0.06, end('anvil') + 0.2, 778, 385);
  d.pop(yoTbl, at('yoonly') + 0.06, end('yoonly') + 0.2, 780, 355);
  d.pop(ctxCard, at('context') + 0.06, end('context') + 0.2, 775, 375);
  d.pop(leerTbl, at('leer') + 0.06, end('leer') + 0.2, 775, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    anvilSpark.upd(t);
    lanes.forEach(({ ln, arr }, i) => {
      op(ln, P(t, mid('anvil', 0.08 + i * 0.22), 0.24, pop));
      arr.set(P(t, mid('anvil', 0.14 + i * 0.22), 0.30, ease));
    });
    op(mnemBar, P(t, mid('anvil', 0.54), 0.25, pop));

    const stOn = t >= mid('yoonly', 0.52) && t <= end('yoonly') + 0.2;
    op(noBootStamp, stOn ? 1 : 0);
    if (stOn) { tr(noBootStamp, 780, 582, 0.80); noBootStamp.set(P(t, mid('yoonly', 0.52), 0.38, linear)); }
  };
});
