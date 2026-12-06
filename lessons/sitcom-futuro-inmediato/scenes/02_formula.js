/* Scene 2: Forming ir + a + infinitive (formula).
   Showpiece 1: Custom SVG 3-Part IR + A + INFINITIVE Rocket-Launch Formula
   (Stage 1 Booster ir changes, Stage 2 Coupling a never disappears, Stage 3
   Payload infinitive never changes, animated glowing thrusters!).
   Showpiece 2: Custom SVG Reflexive Pronoun Two-Parking-Spots Diagram
   (glowing pronoun badge sliding smoothly between BEFORE ir and GLUED to
   infinitive, with red NO-PARKING bar in the middle!).
   Also covers all 6 persons + voy a ir, negatives & questions, ¿Qué vas a hacer?
   trap, reflexive rules, and worked examples. */
scene('formula', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('cruz'); d.who('tilde');

  /* 1. Discovery ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'A + PLACE (PRESENT)', col: ES.sky, body: '**Voy al cine.**\n(a + el cine = a place)\n\nMeans: I go / I’m going\nto the cinema **now**.' },
    { title: 'A + INFINITIVE (FUTURE)', col: ES.gold, body: '**Voy a ver una película.**\n(a + ver = dictionary verb!)\n\n**Vas a comer churros.**\n= You’re **going to** eat!' },
    { w: 730 });

  /* 2. SHOWPIECE 1: Custom SVG 3-Part IR + A + INFINITIVE Rocket-Launch Formula ('rocket') */
  const rockG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(14,16,38,0.97)', stroke: ES.gold, 'stroke-width': 4 }, rockG);
  T(rockG, 0, -198, 'THE 3-PART NEAR-FUTURE ROCKET (OR TRAIN!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rockG, 0, -166, 'Voy a jugar. = I’m going to play.', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Starfield dots inside rocket box
  const rSeed = rng(42);
  for (let i = 0; i < 18; i++) {
    E('circle', { cx: (-330 + rSeed() * 660).toFixed(1), cy: (-145 + rSeed() * 255).toFixed(1), r: (1.5 + rSeed() * 2).toFixed(1), fill: '#FFFFFF', opacity: 0.45 }, rockG);
  }

  // Animated rocket assembly (horizontal rocket pointing RIGHT!)
  const rocketBody = G(rockG); tr(rocketBody, 0, -24);

  // Exhaust flame behind Stage 1 (left side)
  const flameG = G(rocketBody); tr(flameG, -274, 0);
  E('ellipse', { cx: -22, cy: 0, rx: 46, ry: 30, fill: glow('#FF8A3D') }, flameG);
  E('polygon', { points: '0,-24 -56,0 0,24', fill: '#FF6B35', stroke: '#FFE45C', 'stroke-width': 2 }, flameG);
  E('polygon', { points: '0,-13 -32,0 0,13', fill: '#FFE45C' }, flameG);

  // Rocket fins on Stage 1
  E('polygon', { points: '-272,-54 -224,-54 -258,-90 -286,-90', fill: '#EF4444', stroke: '#1E293B', 'stroke-width': 3 }, rocketBody);
  E('polygon', { points: '-272,54 -224,54 -258,90 -286,90', fill: '#EF4444', stroke: '#1E293B', 'stroke-width': 3 }, rocketBody);

  // Stage 1: ENGINE / BOOSTER = IR (changes!)
  const stg1 = G(rocketBody);
  E('rect', { x: -272, y: -56, width: 196, height: 112, rx: 14, fill: '#312E81', stroke: ES.sky, 'stroke-width': 4 }, stg1);
  T(stg1, -174, -22, '1. IR (ENGINE)', { size: 18, weight: 800, anchor: 'middle', fill: ES.sky, font: FB });
  T(stg1, -174, 12, 'voy · vas · va', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stg1, -174, 40, 'vamos · vais · van', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD' });

  // Coupling struts
  E('rect', { x: -76, y: -22, width: 28, height: 44, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, rocketBody);

  // Stage 2: COUPLING = A (never disappears!)
  const stg2 = G(rocketBody);
  E('rect', { x: -48, y: -48, width: 92, height: 96, rx: 14, fill: '#78350F', stroke: ES.gold, 'stroke-width': 4 }, stg2);
  T(stg2, -2, -14, '2. LINK', { size: 16, weight: 800, anchor: 'middle', fill: ES.gold, font: FB });
  T(stg2, -2, 28, 'a', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coupling struts
  E('rect', { x: 44, y: -22, width: 28, height: 44, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, rocketBody);

  // Stage 3: PAYLOAD + NOSE CONE = INFINITIVE (never changes!)
  const stg3 = G(rocketBody);
  E('path', { d: 'M72,-56 L228,-56 Q298,-56 326,0 Q298,56 228,56 L72,56 Z', fill: '#065F46', stroke: ES.good, 'stroke-width': 4 }, stg3);
  T(stg3, 162, -22, '3. INFINITIVE', { size: 18, weight: 800, anchor: 'middle', fill: ES.good, font: FB });
  T(stg3, 162, 12, 'jugar · comer', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stg3, 162, 40, 'salir · ir (-ar/-er/-ir)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Rule callouts beneath the 3 stages
  const bRow = G(rockG); tr(bRow, 0, 128);
  const mkRuleBox = (cx, w, title, sub, col) => {
    const b = G(bRow); tr(b, cx, 0);
    E('rect', { x: -w / 2, y: -32, width: w, height: 64, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, title, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(b, 0, 21, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return b;
  };
  mkRuleBox(-215, 220, 'ONLY ir CHANGES', 'Matches the subject', ES.sky);
  mkRuleBox(0,    180, 'NEVER DROP a!', 'voy jugar ✗ falls apart', ES.gold);
  mkRuleBox(215,  220, 'NEVER CHANGES!', 'voy a juego ✗', ES.good);

  T(rockG, 0, 206, 'Mnemonic — **The future train**: No coupling (**a**), no train!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 3. All 6 Persons Custom Table ('sixpersons') */
  const sixTbl = G(d.fg);
  E('rect', { x: -360, y: -236, width: 720, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, sixTbl);
  T(sixTbl, 0, -194, 'IR + A + INFINITIVE — ALL SIX PERSONS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [
    ['yo', 'voy a jugar al tenis', 'I’m going to play tennis', true],
    ['tú', 'vas a comer churros', 'you’re going to eat churros', true],
    ['él / ella', 'va a salir con amigos', 'he/she is going to go out', true],
    ['nosotros', 'vamos a ver una película', 'we’re going to watch a film', false],
    ['vosotros', 'vais a hacer los deberes', 'you all are going to do hw', false],
    ['ellos / -as', 'van a ir a la playa', 'they’re going to go! (ir a ir)', false],
  ].forEach(([pr, sp, en, hi], i) => {
    const ry = -132 + i * 58;
    E('rect', { x: -332, y: ry - 24, width: 664, height: 48, rx: 10, fill: hi ? 'rgba(245,183,49,0.14)' : 'rgba(255,255,255,0.05)' }, sixTbl);
    T(sixTbl, -318, ry + 6, pr, { size: 17, weight: 700, fill: '#94A3B8', font: FB });
    T(sixTbl, -206, ry + 7, sp, { size: 20, weight: 800, fill: hi ? '#FFE45C' : '#FFFFFF' });
    T(sixTbl, 318, ry + 6, en, { size: 15.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  T(sixTbl, 0, 212, '**Voy a ir…** (“I’m going to go…”) is completely normal: **Mañana voy a ir al cine.**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });

  /* 4. Negatives & Questions ('negq') */
  const nqCard = esCard(d.fg,
    '**NEGATIVES — PUT NO RIGHT BEFORE IR**\n**No voy a salir esta noche.**\n**Mis primos no van a venir a la fiesta.**\n\n**QUESTIONS — ADD ¿…? (+ QUESTION WORD)**\n**¿Vas a venir?** — Sí, voy a venir. / No, no voy a venir.\n**¿Adónde vais a ir?** · **¿Con quién vas a ir?**\n**¿A qué hora vamos a salir?** — Vamos a salir a las seis.',
    { w: 710, size: 22, tab: 'NEGATIVES & QUESTIONS', tabCol: '#0F766E', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 5. ¿Qué vas a hacer? Trap ('hacertrap') */
  const hacCmp = esCompare(d.fg,
    { title: 'TRAP: KEEPING HACER ✗', col: ES.bad, body: 'Q: **¿Qué vas a hacer?**\n\n✗ **Voy a hacer nadar.**\n\n**hacer** only means “do”\nin the question!' },
    { title: 'FIX: REAL ACTIVITY ✓', col: ES.good, body: 'Q: **¿Qué vas a hacer?**\n\n✓ **Voy a nadar.**\n\nSwap **hacer** for the\nreal infinitive!' },
    { w: 720 });

  /* 6. SHOWPIECE 2: Custom SVG Reflexive Pronoun Two-Parking-Spots Diagram ('reflexives') */
  const refG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, refG);
  T(refG, 0, -198, 'REFLEXIVE PRONOUNS: TWO LEGAL PARKING SPOTS!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(refG, 0, -168, 'Reflexive verb = action done to yourself (levantarse = get yourself up)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Parking lane visual
  const lane = G(refG); tr(lane, 0, -68);
  // Spot 1 (BEFORE ir)
  E('rect', { x: -326, y: -58, width: 120, height: 90, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, lane);
  T(lane, -266, -38, 'SPOT 1 ✓', { size: 15, weight: 800, anchor: 'middle', fill: ES.good, font: FB });
  T(lane, -266, 52, 'before ir', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Fixed core: voy  a  levantar
  E('rect', { x: -194, y: -44, width: 92, height: 64, rx: 12, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, lane);
  T(lane, -148, -4, 'voy', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -88, y: -44, width: 64, height: 64, rx: 12, fill: '#78350F', stroke: ES.gold, 'stroke-width': 3 }, lane);
  T(lane, -56, -4, 'a', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // RED NO-PARKING ZONE in the middle!
  E('rect', { x: -12, y: -52, width: 52, height: 78, rx: 8, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2.5 }, lane);
  T(lane, 14, -18, 'NO', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(lane, 14, 4, '✗', { size: 22, weight: 800, anchor: 'middle', fill: '#EF4444' });

  E('rect', { x: 52, y: -44, width: 150, height: 64, rx: 12, fill: '#065F46', stroke: ES.teal, 'stroke-width': 3 }, lane);
  T(lane, 127, -4, 'levantar', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Spot 2 (GLUED to infinitive)
  E('rect', { x: 206, y: -58, width: 120, height: 90, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 3, 'stroke-dasharray': '7 5' }, lane);
  T(lane, 266, -38, 'SPOT 2 ✓', { size: 15, weight: 800, anchor: 'middle', fill: ES.good, font: FB });
  T(lane, 266, 52, 'glued on!', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Sliding glowing pronoun chip ("me")
  const sliderMe = G(lane);
  E('rect', { x: -42, y: -22, width: 84, height: 48, rx: 12, fill: '#F5B731', stroke: '#FFF7EB', 'stroke-width': 3 }, sliderMe);
  T(sliderMe, 0, 10, 'me', { size: 28, weight: 800, anchor: 'middle', fill: '#121324' });

  // All 6 reflexive pairs compact 2x3 grid below
  const refPairs = [
    ['yo', '**me** voy a levantar = voy a levantar**me**', -164, 46],
    ['tú', '**te** vas a duchar = vas a duchar**te**', 164, 46],
    ['él/ella', '**se** va a vestir = va a vestir**se**', -164, 104],
    ['nos.', '**nos** vamos a acostar = vamos a acostar**nos**', 164, 104],
    ['vos.', '**os** vais a despertar = vais a despertar**os**', -164, 162],
    ['ellos', '**se** van a bañar = van a bañar**se**', 164, 162],
  ];
  refPairs.forEach(([pr, txt, cx, cy]) => {
    const b = G(refG); tr(b, cx, cy);
    E('rect', { x: -158, y: -24, width: 316, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: ES.lilac, 'stroke-width': 2 }, b);
    T(b, 0, 6, txt, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  });
  T(refG, 0, 214, 'Both positions mean the **exact same thing**!', { size: 18, weight: 800, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });

  /* 7. Three Reflexive Rules ('reftraps') */
  const rtCard = esCard(d.fg,
    '**THREE REFLEXIVE RULES TO LOCK IN:**\n**1. Match the subject:** **voy a levantarme** ✓ (NEVER **voy a levantarse** ✗)\n**2. NEVER in the middle:** **voy a me levantar** ✗\n**3. NEVER use it twice:** **me voy a levantarme** ✗\n\n**Negative:** put **no** right at the front!\n**No me voy a acostar tarde.** = **No voy a acostarme tarde.**',
    { w: 710, size: 22, tab: 'REFLEXIVE GUARDRAILS', tabCol: '#7C3AED', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 8. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED EXAMPLES — BUILD THE TRAIN**\n1. **Mis amigos van a jugar al baloncesto.** (ball game → **al**)\n2. **Vamos a ver una película.** (we → **vamos + a + ver**)\n3. **Mañana me voy a levantar temprano.** = **Mañana voy a levantarme temprano.**\n4. **Se va a duchar.** = **Va a ducharse.**\n5. **No voy a salir. Voy a leer.** · **No voy a hacer los deberes.**',
    { w: 715, size: 21, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rocket') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('sixpersons') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('negq') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hacertrap') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'annoyed' } } })
    .shot(at('reflexives') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('reftraps') - 0.05, { conf: 'verbo', cast: { verbo: { x: 255, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(rockG, at('rocket') + 0.06, end('rocket') + 0.2, 775, 388);
  d.pop(sixTbl, at('sixpersons') + 0.06, end('sixpersons') + 0.2, 775, 385);
  d.pop(nqCard, at('negq') + 0.06, end('negq') + 0.2, 775, 375);
  d.pop(hacCmp, at('hacertrap') + 0.06, end('hacertrap') + 0.2, 780, 375);
  d.pop(refG, at('reflexives') + 0.06, end('reflexives') + 0.2, 775, 388);
  d.pop(rtCard, at('reftraps') + 0.06, end('reftraps') + 0.2, 780, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    // Rocket thruster flicker + gentle float
    const fl = S.reduce ? 1 : 0.88 + 0.24 * wave(t, 0.28);
    tr(flameG, -274, 0, fl);
    const rBob = S.reduce ? 0 : Math.sin(t * 3.2) * 3;
    tr(rocketBody, 0, -24 + rBob);
    op(stg1, P(t, mid('rocket', 0.06), 0.26, pop));
    op(stg2, P(t, mid('rocket', 0.28), 0.26, pop));
    op(stg3, P(t, mid('rocket', 0.52), 0.26, pop));

    // Reflexive pronoun gliding smoothly from Spot 1 (-266) to Spot 2 (+266)
    const slideP = P(t, mid('reflexives', 0.56), 1.1, ease);
    const sx = lerp(-266, 266, slideP);
    const sy = -2 - Math.sin(slideP * Math.PI) * 52;
    tr(sliderMe, sx, sy);
  };
});
