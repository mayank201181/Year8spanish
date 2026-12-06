/* Scene 2: Jugar a, hacer and practicar (verbs).
   Three signature custom SVG showpieces:
   1. JUGAR A vs HACER Sports-Sorting Court (pitch vs pool/track)
   2. A + EL = AL Contraction Collision Badge (animated block crash into AL!)
   3. JUGAR (u→ue) Boot Diagram (golden boot enclosing yo/tú/él/ellos; nosotros/vosotros outside)
   Plus hacer & practicar tables, 6 own-verb shortcuts + el pádel/La Liga, and worked examples. */
scene('verbs', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('sol'); d.who('tilde'); d.who('verbo'); d.who('cruz');

  /* 1. Discovery: 5 Sentences ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT THREE GRAMMAR CLUES!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Lucía **juega al** baloncesto.', 'ball game + a + el = al', ES.good],
    ['Pablo **hace** atletismo.', 'activity (no article)', ES.sky],
    ['Mei **juega al** bádminton.', 'shuttlecock game + al', ES.good],
    ['Arjun **hace** natación.', 'activity (no article)', ES.sky],
    ['Hana **juega a los** bolos.', 'a + los stays separate!', ES.gold],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -124 + i * 68);
    E('rect', { x: -322, y: -26, width: 644, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, sp, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 304, 7, tag, { size: 17, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  T(discG, 0, 206, 'Why **juega** vs **hace**, **al** vs **a los**, and **juega** not **juga**?', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 2. SHOWPIECE 1: Custom SVG JUGAR A vs HACER Sports-Sorting Court ('court') */
  const courtG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, courtG);
  T(courtG, 0, -200, 'SPORTS-SORTING COURT: JUGAR A vs HACER', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Green pitch / court for JUGAR A
  E('rect', { x: -332, y: -168, width: 322, height: 332, rx: 14, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 3 }, courtG);
  // Subtle pitch markings (halfway line + centre circle)
  E('line', { x1: -332, y1: -2, x2: -10, y2: -2, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 3 }, courtG);
  E('circle', { cx: -171, cy: -2, r: 44, fill: 'none', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 3 }, courtG);
  T(courtG, -171, -134, 'JUGAR A… (GAMES)', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(courtG, -171, -108, 'ball · puck · shuttle · opponent', { size: 15, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  const jugarChips = [
    'al fútbol', 'al baloncesto',
    'al tenis', 'al voleibol',
    'al hockey', 'al bádminton',
    'al rugby', 'al golf',
    'al pádel', 'a los bolos',
  ].map((txt, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const c = chip(courtG, txt, { size: 16, h: 32, w: 144, fill: '#052E16', stroke: '#4ADE80', sw: 2, color: '#FFFFFF' });
    tr(c, -248 + col * 154, -72 + row * 46);
    return c;
  });

  // Right half: Blue track / pool for HACER
  E('rect', { x: 10, y: -168, width: 322, height: 332, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, courtG);
  // Subtle pool lanes
  for (let lane = 0; lane < 3; lane++) {
    E('line', { x1: 22, y1: -56 + lane * 78, x2: 320, y2: -56 + lane * 78, stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, courtG);
  }
  T(courtG, 171, -134, 'HACER… (ACTIVITIES)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(courtG, 171, -108, 'usually NO article!', { size: 15, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  const hacerChips = [
    'natación', 'atletismo',
    'ciclismo', 'equitación',
    'vela', 'gimnasia',
    'kárate', 'yoga',
    'patinaje', 'esquí',
  ].map((txt, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const c = chip(courtG, txt, { size: 16, h: 32, w: 144, fill: '#082F49', stroke: '#38BDF8', sw: 2, color: '#FFFFFF' });
    tr(c, 94 + col * 154, -72 + row * 46);
    return c;
  });

  // Mnemonic ribbon at bottom
  E('rect', { x: -332, y: 178, width: 664, height: 46, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: ES.gold, 'stroke-width': 2.5 }, courtG);
  T(courtG, 0, 208, 'HOOK: **Ball or shuttle? Then you jugar. Anything else? Hacer it.**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. SHOWPIECE 2: Custom SVG A + EL = AL Contraction Collision Badge ('al') */
  const alG = G(d.fg);
  E('rect', { x: -352, y: -232, width: 704, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, alG);
  T(alG, 0, -186, 'CONTRACTION COLLISION: A + EL = AL!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Collision arena
  const colArena = G(alG); tr(colArena, 0, -64);
  E('rect', { x: -318, y: -88, width: 636, height: 176, rx: 16, fill: '#121536', stroke: '#3D417A', 'stroke-width': 2.5 }, colArena);
  // Left colliding block: "a"
  const blkA = G(colArena);
  E('rect', { x: -58, y: -42, width: 116, height: 84, rx: 14, fill: '#BE185D', stroke: '#FBCFE8', 'stroke-width': 3.5 }, blkA);
  T(blkA, 0, 14, 'a', { size: 44, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Right colliding block: "el"
  const blkEl = G(colArena);
  E('rect', { x: -58, y: -42, width: 116, height: 84, rx: 14, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 3.5 }, blkEl);
  T(blkEl, 0, 14, 'el', { size: 44, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Plus sign between them
  const plusTxt = T(colArena, 0, 14, '+', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Collision starburst + fused AL badge!
  const alBadge = G(colArena);
  let burst = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU, r = i % 2 ? 56 : 82;
    burst += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r * 0.72).toFixed(1);
  }
  E('path', { d: burst + 'Z', fill: '#F5B731', stroke: '#FEF08A', 'stroke-width': 3 }, alBadge);
  E('rect', { x: -64, y: -38, width: 128, height: 76, rx: 16, fill: '#7C2D12', stroke: '#FFE45C', 'stroke-width': 4 }, alBadge);
  T(alBadge, 0, 16, 'AL', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Examples & non-clashing rules below
  const alBot = esCard(alG,
    '**a + el = al** → **Juego al fútbol. Juegas al tenis.**\n**a la** & **a los** NEVER squash: **a la pelota · a los bolos**\nIn Spain & exams: ALWAYS keep **jugar a** (never **Juego fútbol**!)',
    { w: 636, size: 21, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(alBot, 0, 126);

  /* 4. SHOWPIECE 3: Custom SVG JUGAR (u→ue) Boot Diagram ('boot') */
  const bootG = G(d.fg);
  E('rect', { x: -352, y: -238, width: 704, height: 476, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, bootG);
  T(bootG, 0, -194, 'JUGAR (u → ue) — STEM-CHANGING BOOT VERB', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Boot shape path (left column 3 rows + bottom-right toe for ellos)
  const bootBox = G(bootG); tr(bootBox, 0, 12);
  // Outside box (nosotros & vosotros)
  E('rect', { x: 16, y: -168, width: 304, height: 186, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, bootBox);
  T(bootBox, 168, -142, 'OUTSIDE THE BOOT (keep u!)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Golden L-shaped Boot enclosing yo, tú, él/ella, ellos/ellas
  const bootPath = E('path', {
    d: 'M-320,-168 H0 V24 H320 V132 Q320,148 304,148 H-304 Q-320,148 -320,132 Z',
    fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-linejoin': 'round'
  }, bootBox);
  T(bootBox, -160, -142, 'INSIDE THE BOOT (u → ue)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const mkCell = (cx, cy, pron, form, inside) => {
    const c = G(bootBox); tr(c, cx, cy);
    E('rect', { x: -140, y: -32, width: 280, height: 64, rx: 12, fill: inside ? '#2A1D08' : '#0F2540', stroke: inside ? '#F5B731' : '#38BDF8', 'stroke-width': 2.5 }, c);
    T(c, -124, 7, pron, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
    T(c, 124, 8, form, { size: 25, weight: 800, anchor: 'end', fill: '#FFFFFF', boldFill: '#FFE45C' });
    return c;
  };
  const bCells = [
    mkCell(-160, -96, 'yo', 'j**ue**go', true),
    mkCell(-160, -14, 'tú', 'j**ue**gas', true),
    mkCell(-160, 86,  'él / ella / ud.', 'j**ue**ga', true),
    mkCell(160,  86,  'ellos / ellas', 'j**ue**gan', true),
    mkCell(168,  -96, 'nosotros/as', 'jugamos', false),
    mkCell(168,  -14, 'vosotros/as', 'jug**á**is', false),
  ];
  T(bootG, 0, 200, 'HOOK: **Nosotros and vosotros don’t fit in the boot!**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. HACER Verb Table ('hacer') */
  const hacerTbl = esVerbTable(d.fg, 'HACER (to do) — IRREGULAR YO FORM ONLY!', [
    { pronoun: 'yo', form: 'hago', gloss: 'NEVER hazo / haco!', boot: true },
    { pronoun: 'tú', form: 'haces', gloss: 'you do' },
    { pronoun: 'él / ella / usted', form: 'hace', gloss: 'he / she does' },
    { pronoun: 'nosotros / -as', form: 'hacemos', gloss: 'we do' },
    { pronoun: 'vosotros / -as', form: 'hacéis', gloss: 'accent on é!', boot: true },
    { pronoun: 'ellos / -as / uds.', form: 'hacen', gloss: 'they do' },
  ], { w: 690, stroke: ES.sky });

  /* 6. PRACTICAR Verb Table + Questions ('practicar') */
  const pracG = G(d.fg);
  const pracBox = G(pracG); tr(pracBox, 0, -96);
  E('rect', { x: -350, y: -124, width: 700, height: 248, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.teal, 'stroke-width': 4 }, pracBox);
  T(pracBox, 0, -84, 'PRACTICAR — REGULAR -AR (ANY SPORT!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['yo', 'practico', 'nosotros/as', 'practicamos'],
    ['tú', 'practicas', 'vosotros/as', 'practicáis'],
    ['él / ella', 'practica', 'ellos / ellas', 'practican'],
  ].forEach(([p1, f1, p2, f2], i) => {
    const ry = -34 + i * 54;
    E('rect', { x: -322, y: ry - 22, width: 312, height: 44, rx: 10, fill: 'rgba(255,255,255,0.06)' }, pracBox);
    T(pracBox, -304, ry + 7, p1, { size: 19, weight: 700, fill: '#94A3B8', font: FB });
    T(pracBox, -28, ry + 7, f1, { size: 23, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    E('rect', { x: 10, y: ry - 22, width: 312, height: 44, rx: 10, fill: i === 1 ? 'rgba(245,183,49,0.18)' : 'rgba(255,255,255,0.06)' }, pracBox);
    T(pracBox, 28, ry + 7, p2, { size: 19, weight: 700, fill: '#94A3B8', font: FB });
    T(pracBox, 304, ry + 7, f2, { size: 23, weight: 800, anchor: 'end', fill: i === 1 ? '#FFE45C' : '#FFFFFF' });
  });
  const pracQ = esCard(pracG,
    '**KEY QUESTIONS:**\n**¿Qué deportes practicas?** — What sports do you do?\n**¿Practicas algún deporte?** — Do you do any sport?\n**No practico ningún deporte.** — I don’t do any sport.',
    { w: 700, size: 22, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(pracQ, 0, 128);

  /* 7. Six Own-Verb Shortcuts + el pádel ('ownverbs') */
  const ownG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, ownG);
  T(ownG, 0, -190, 'SIX SPORTS WITH THEIR OWN NATURAL VERB', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ownRows = [
    ['la natación', 'nadar → **nado**', -162, -110],
    ['el esquí', 'esquiar → **esquío**', 162, -110],
    ['el patinaje', 'patinar → **patino**', -162, -24],
    ['el ciclismo', 'montar en bici → **monto…**', 162, -24],
    ['la equitación', 'montar a caballo → **monto…**', -162, 62],
    ['el atletismo', 'correr → **corro**', 162, 62],
  ].map(([sp, vb, cx, cy]) => {
    const b = G(ownG); tr(b, cx, cy);
    E('rect', { x: -152, y: -34, width: 304, height: 68, rx: 12, fill: '#1E224A', stroke: ES.teal, 'stroke-width': 2.5 }, b);
    T(b, 0, -5, sp, { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(b, 0, 22, vb, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    return b;
  });
  const padelBar = G(ownG); tr(padelBar, 0, 166);
  E('rect', { x: -322, y: -38, width: 644, height: 76, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, padelBar);
  T(padelBar, 0, -6, '**REAL-WORLD SPAIN ↔ SINGAPORE:**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(padelBar, 0, 20, '**el pádel** (glass-walled court!) · **La Liga** & **el Clásico** (**¿De qué equipo eres?**)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  /* 8. Worked Examples 1 & 2 ('worked1', 'worked2') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLES — PLAY OR DO?**\n“My friends play hockey” (game + **ellos** in boot + **al**):\n→ **Mis amigos juegan al hockey.**\n“We play volleyball” (**nosotros** OUTSIDE boot!):\n→ **Jugamos al voleibol.**\nAnswer **¿Qué deportes practicas?**:\n→ **Juego al baloncesto y hago atletismo.**',
    { w: 705, size: 22, tab: 'WORKED EXAMPLES 1 & 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 3 — VOSOTROS IN SPAIN**\nTwo friends in Spain → **vosotros** (OUTSIDE boot + accent!)\n“Do you play tennis?” → **¿Jugáis al tenis?** (accent on **á**!)\n“Do you do gymnastics?” → **¿Hacéis gimnasia?** (accent on **é**!)\nAlways frame questions with **¿ … ?**!',
    { w: 700, size: 23, tab: 'VOSOTROS CHECK', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('court') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('al') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('boot') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('hacer') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('practicar') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ownverbs') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.shake(mid('al', 0.34), 8);

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(courtG, at('court') + 0.06, end('court') + 0.2, 778, 385);
  d.pop(alG, at('al') + 0.06, end('al') + 0.2, 780, 382);
  d.pop(bootG, at('boot') + 0.06, end('boot') + 0.2, 778, 385);
  d.pop(hacerTbl, at('hacer') + 0.06, end('hacer') + 0.2, 775, 385);
  d.pop(pracG, at('practicar') + 0.06, end('practicar') + 0.2, 775, 385);
  d.pop(ownG, at('ownverbs') + 0.06, end('ownverbs') + 0.2, 775, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.05 + i * 0.13), 0.20, pop)));
    jugarChips.forEach((c, i) => op(c, P(t, mid('court', 0.16 + i * 0.03), 0.20, pop)));
    hacerChips.forEach((c, i) => op(c, P(t, mid('court', 0.48 + i * 0.03), 0.20, pop)));

    // Animated A + EL collision into AL!
    if (t >= at('al') - 0.1 && t <= end('al') + 0.3) {
      const collide = P(t, mid('al', 0.18), 0.55, ease);
      const fused = P(t, mid('al', 0.34), 0.40, pop);
      const ax = lerp(-150, -34, collide), ex = lerp(150, 34, collide);
      const preOp = 1 - P(t, mid('al', 0.33), 0.14, linear);
      op(blkA, preOp); tr(blkA, ax, 0);
      op(blkEl, preOp); tr(blkEl, ex, 0);
      op(plusTxt, 1 - P(t, mid('al', 0.22), 0.16, linear));
      op(alBadge, clamp(fused * 2.5));
      tr(alBadge, 0, 0, Math.max(0.01, 0.55 + 0.45 * fused));
    }

    // Boot verb stagger
    bCells.forEach((c, i) => op(c, P(t, mid('boot', 0.12 + i * 0.11), 0.22, pop)));
    op(bootPath, P(t, mid('boot', 0.08), 0.35, ease));
    ownRows.forEach((b, i) => op(b, P(t, mid('ownverbs', 0.06 + i * 0.09), 0.20, pop)));
  };
});
