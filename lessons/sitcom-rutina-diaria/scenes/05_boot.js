/* Scene 5: Boot verbs and irregular yo forms (boot).
   Showpiece: Custom animated Boot-Verb Outline Diagram for acostarse (o → ue)
   where the golden boot polygon draws itself around yo, tú, él/ella, ellos/ellas
   while nosotros & vosotros stay outside; stress map for dormir (DUER-mo vs dor-MI-mos);
   all 4 stem-change families (e→ie, o→ue, e→i, u→ue); GO gang esVerbTable;
   ir chant formula; and worked checks. */
scene('boot', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('verbo'); d.who('cruz'); d.who('sam'); d.who('tilde'); d.who('sol');

  /* 1. Discovery: Stress Map for dormir ('discovery') */
  const dormTbl = esVerbTable(d.fg, 'DORMIR (o → ue) — WHERE DOES THE STRESS FALL?', [
    { pronoun: 'yo', form: 'DUER-mo', gloss: 'stem → ue!', boot: true },
    { pronoun: 'tú', form: 'DUER-mes', gloss: 'stem → ue!', boot: true },
    { pronoun: 'él / ella', form: 'DUER-me', gloss: 'stem → ue!', boot: true },
    { pronoun: 'nosotros', form: 'dor-MI-mos', gloss: 'ending → plain o' },
    { pronoun: 'vosotros', form: 'dor-MÍS', gloss: 'ending → plain o' },
    { pronoun: 'ellos / ellas', form: 'DUER-men', gloss: 'stem → ue!', boot: true },
  ], { w: 720, stroke: ES.gold });

  /* 2. Showpiece: Animated Boot-Verb Outline Diagram ('bootart') */
  const bootG = G(d.fg);
  E('rect', { x: -358, y: -242, width: 716, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, bootG);
  T(bootG, 0, -198, 'DRAW THE BOOT: ACOSTARSE (o → ue)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Boot polygon wrapping singular (left) + ellos/ellas (bottom right), leaving nosotros/vosotros outside!
  const bootPts = '-322,-152 -6,-152 -6,26 322,26 322,112 -322,112';
  const bootFill = E('polygon', { points: bootPts, fill: 'rgba(245,183,49,0.22)', stroke: 'none' }, bootG);
  const bootLine = E('path', { d: 'M-322,-152 L-6,-152 L-6,26 L322,26 L322,112 L-322,112 Z', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, bootG);

  // Subtle grid lines inside the 2x3 verb chart
  E('line', { x1: 0, y1: -152, x2: 0, y2: 112, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, bootG);
  E('line', { x1: -322, y1: -64, x2: 322, y2: -64, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, bootG);
  E('line', { x1: -322, y1: 24, x2: 322, y2: 24, stroke: 'rgba(255,255,255,0.22)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, bootG);

  const bootCells = [
    [-162, -110, 'yo', 'me ac**ue**sto', true],
    [-162, -22,  'tú', 'te ac**ue**stas', true],
    [-162, 66,   'él / ella', 'se ac**ue**sta', true],
    [162,  -110, 'nosotros (OUTSIDE!)', 'nos acostamos', false],
    [162,  -22,  'vosotros (OUTSIDE!)', 'os acostáis', false],
    [162,  66,   'ellos / ellas', 'se ac**ue**stan', true],
  ];
  bootCells.forEach(([cx, cy, pr, fm, inside]) => {
    T(bootG, cx, cy - 12, pr, { size: 16, weight: 700, anchor: 'middle', fill: inside ? '#FDE68A' : '#94A3B8', font: FB });
    T(bootG, cx, cy + 20, fm, { size: 25, weight: 800, anchor: 'middle', fill: inside ? '#FFFFFF' : '#CBD5E1', boldFill: '#FFE45C' });
  });

  // Stress caption bar at bottom
  E('rect', { x: -322, y: 134, width: 644, height: 84, rx: 14, fill: '#1E224A', stroke: ES.lilac, 'stroke-width': 2.5 }, bootG);
  T(bootG, 0, 166, 'Inside boot: stress on stem → **ue** (**ac-UES-to**)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFFFFF', font: FB });
  T(bootG, 0, 198, 'Outside boot: stress on ending → plain **o** (**a-cos-TA-mos**)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* 3. Four Stem-Change Families ('families') */
  const famG = G(d.fg);
  E('rect', { x: -358, y: -240, width: 716, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, famG);
  T(famG, 0, -196, 'ALL FOUR STEM-CHANGE FAMILIES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fams = [
    ['e → ie', 'despertarse → me desp**ie**rto\nempezar → emp**ie**zo\nmerendar → mer**ie**ndo', ES.sky, -168, -72],
    ['o → ue', 'acostarse → me ac**ue**sto\nvolver → v**ue**lvo\ndormir → d**ue**rmo', ES.gold, 168, -72],
    ['e → i', 'vestirse → me v**i**sto\n(te v**i**stes · se v**i**ste\nnos vestimos · se v**i**sten)', ES.coral, -168, 92],
    ['u → ue (ONLY ONE!)', 'jugar → j**ue**go\n(j**ue**gas · j**ue**ga\njugamos · jugáis · j**ue**gan)', ES.good, 168, 92],
  ].map(([hd, bd, col, cx, cy]) => {
    const b = G(famG); tr(b, cx, cy);
    E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 16, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -44, hd, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -10, bd, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });
    return b;
  });
  T(famG, 0, 206, 'Reflexive boot verbs need BOTH changes: pronoun + stem (**se acuestan**)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFFFFF', font: FB });

  /* 4. The GO Gang + ver ('gogang') */
  const goTbl = esVerbTable(d.fg, 'THE GO GANG — IRREGULAR YO FORMS', [
    { pronoun: 'hacer (to do)', form: 'hago', gloss: 'haces, hace (not haco)', boot: true },
    { pronoun: 'salir (to leave)', form: 'salgo', gloss: 'sales, sale (not salo)', boot: true },
    { pronoun: 'ponerse (put on)', form: 'me pongo', gloss: 'te pones, se pone', boot: true },
    { pronoun: 'ver (to watch)', form: 'veo', gloss: 'ves, ve (extra e!)', boot: true },
  ], { w: 720, stroke: ES.coral });

  /* 5. Ir Chant ('ir') */
  const irForm = esFormula(d.fg, 'IR (TO GO) — CHANT ALL SIX FORMS!', [
    { role: 'yo', text: 'voy', col: ES.gold, size: 24 },
    { role: 'tú', text: 'vas', col: ES.sky, size: 24 },
    { role: 'él / ella', text: 'va', col: ES.teal, size: 24 },
    { role: 'nosotros', text: 'vamos', col: ES.lilac, size: 21 },
    { role: 'vosotros', text: 'vais', col: ES.coral, size: 23 },
    { role: 'ellos', text: 'van', col: ES.good, size: 24 },
  ], { w: 730, stroke: ES.gold });

  const irEx = esCard(d.fg,
    '**PUT THE GO GANG + IR TOGETHER:**\n**Me pongo el uniforme, salgo de casa y voy al colegio.**\n**Las clases empiezan a las ocho y vuelvo a casa a las cuatro.**',
    { w: 730, size: 22, stroke: ES.teal, boldFill: '#FFE45C' });

  /* 6. Worked Boot & GO Checks ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED CHECKS — INSIDE OR OUTSIDE THE BOOT?**\n• **volver** (o→ue): **volvemos** (outside!) · **vuelve** (inside!)\n• **ellos** of **dormir** → **duermen**\n• Clothes take the article: **Me pongo el uniforme y salgo de casa a las siete.**\n• **Mis hermanas se visten muy rápido.** (**se** + **vist-**!)\n• **Las clases empiezan a las ocho.** (**ellas** → inside boot!)',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('bootart') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('families') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gogang') - 0.05, { conf: 'verbo', cast: { verbo: { x: 255, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('ir') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(dormTbl, at('discovery') + 0.06, end('discovery') + 0.2, 775, 390);
  d.pop(bootG, at('bootart') + 0.06, end('bootart') + 0.2, 775, 390);
  d.pop(famG, at('families') + 0.06, end('families') + 0.2, 775, 390);
  d.pop(goTbl, at('gogang') + 0.06, end('gogang') + 0.2, 780, 385);
  d.pop(irForm, at('ir') + 0.06, end('ir') + 0.2, 775, 255);
  d.pop(irEx, at('ir') + 0.22, end('ir') + 0.2, 775, 505);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    const bp = P(t, mid('bootart', 0.14), 1.4, ease);
    bootLine.setAttribute('stroke-dashoffset', (1 - bp).toFixed(4));
    op(bootFill, P(t, mid('bootart', 0.35), 0.5, linear));
    fams.forEach((b, i) => op(b, P(t, mid('families', 0.06 + i * 0.18), 0.22, pop)));
  };
});
