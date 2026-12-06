/* Scene 3: Directions: ¿Por dónde se va…? (directions).
   Showpiece: Custom SVG Town-Centre Street Map (faithful to guide.ts calle Mayor map)
   with 3 animated route arrows (cine a la izquierda, biblioteca a la derecha / parque,
   and polite usted route to el ayuntamiento), plus Asking Formula, tú vs usted Verb Table,
   Ordinal Numbers ladder, Opposite-Vowel comparison, and Madrid/Singapore/LatAm postcard. */
scene('directions', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('cruz'); d.who('verbo'); d.who('tilde');

  /* SHOWPIECE: Custom SVG Town-Centre Street Map (reused across discovery, route1, route2!) */
  const mapG = G(d.fg);
  E('rect', { x: -356, y: -248, width: 712, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, mapG);
  const mapTitle = T(mapG, 0, -210, 'TOWN-CENTRE STREET MAP — WALKER’S VIEW', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inner SVG canvas matching guide.ts (480x320 scaled 1.36x -> 652x435? Let's fit 640x366!)
  const cv = G(mapG); tr(cv, -320, -186);
  const sx = 640 / 480, sy = 360 / 320;
  const X = v => +(v * sx).toFixed(1), Y = v => +(v * sy).toFixed(1);
  E('rect', { x: 0, y: 0, width: 640, height: 360, rx: 14, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, cv);
  // Roads (calle Mayor + 3 cross streets)
  E('rect', { x: X(220), y: Y(70), width: X(40), height: Y(250), fill: '#CBD5E1' }, cv);
  E('rect', { x: 0, y: Y(100), width: 640, height: Y(18), fill: '#CBD5E1' }, cv);
  E('rect', { x: 0, y: Y(172), width: 640, height: Y(18), fill: '#CBD5E1' }, cv);
  E('rect', { x: 0, y: Y(244), width: 640, height: Y(18), fill: '#CBD5E1' }, cv);

  // Buildings helper
  const mkBld = (x, y, w, h, fill, label) => {
    const g = G(cv);
    const r = E('rect', { x: X(x), y: Y(y), width: X(w), height: Y(h), rx: 5, fill, stroke: '#334155', 'stroke-width': 2 }, g);
    T(g, X(x + w / 2), Y(y + h / 2) + 5, label, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
    return { g, r };
  };
  const bAyun = mkBld(170, 4, 140, 28, '#FECACA', 'el ayuntamiento');
  mkBld(170, 32, 140, 38, '#FDE68A', 'la plaza mayor');
  mkBld(90, 74, 124, 22, '#C7D2FE', 'la iglesia');
  const bMerc = mkBld(266, 74, 124, 22, '#C7D2FE', 'el mercado');
  const bBibl = mkBld(30, 124, 130, 42, '#BAE6FD', 'la biblioteca');
  const bParq = mkBld(300, 124, 165, 42, '#BBF7D0', 'el parque');
  mkBld(30, 196, 150, 42, '#C7D2FE', 'el polideportivo');
  mkBld(270, 196, 80, 42, '#FDE68A', 'el teatro');
  const bCine = mkBld(362, 196, 100, 42, '#FECACA', 'el cine');
  mkBld(120, 268, 94, 26, '#C7D2FE', 'el banco');
  mkBld(266, 268, 150, 40, '#BAE6FD', 'el centro comercial');

  // Street labels
  T(cv, 8, Y(113), '3.ª calle', { size: 13, weight: 800, fill: '#334155', font: FB });
  T(cv, 8, Y(185), '2.ª calle', { size: 13, weight: 800, fill: '#334155', font: FB });
  T(cv, 8, Y(257), '1.ª calle', { size: 13, weight: 800, fill: '#334155', font: FB });
  T(cv, 632, Y(113), '3.ª calle', { size: 13, weight: 800, anchor: 'end', fill: '#334155', font: FB });
  T(cv, 632, Y(185), '2.ª calle', { size: 13, weight: 800, anchor: 'end', fill: '#334155', font: FB });
  T(cv, 632, Y(257), '1.ª calle', { size: 13, weight: 800, anchor: 'end', fill: '#334155', font: FB });
  const cm = T(cv, X(240), Y(146), 'calle Mayor', { size: 13, weight: 800, anchor: 'middle', fill: '#334155', font: FB });
  cm.setAttribute('transform', `rotate(-90 ${X(240)} ${Y(146)})`);

  // Estás aquí marker
  E('circle', { cx: X(240), cy: Y(305), r: 8, fill: '#EF4444', stroke: '#1E293B', 'stroke-width': 2.5 }, cv);
  T(cv, X(214), Y(312), 'Estás aquí', { size: 15, weight: 800, anchor: 'end', fill: '#B91C1C', font: FB });

  // Animated Route 1: Up calle Mayor -> right onto 1.ª calle -> cine (left!)
  const r1Path = E('path', {
    d: `M${X(240)},${Y(305)} L${X(240)},${Y(253)} L${X(412)},${Y(253)} L${X(412)},${Y(240)}`,
    fill: 'none', stroke: '#E11D48', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, cv);
  const r1Dot = E('circle', { cx: X(412), cy: Y(240), r: 8, fill: '#E11D48', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cv);

  // Animated Route 2a: Up calle Mayor -> left onto 2.ª calle -> biblioteca (right!)
  const r2Path = E('path', {
    d: `M${X(240)},${Y(305)} L${X(240)},${Y(181)} L${X(95)},${Y(181)} L${X(95)},${Y(168)}`,
    fill: 'none', stroke: '#0284C7', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, cv);
  const r2Dot = E('circle', { cx: X(95), cy: Y(168), r: 8, fill: '#0284C7', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cv);

  // Animated Route 2b: 3.ª calle a la derecha -> parque (on right)
  const r2bPath = E('path', {
    d: `M${X(240)},${Y(305)} L${X(240)},${Y(109)} L${X(382)},${Y(109)} L${X(382)},${Y(122)}`,
    fill: 'none', stroke: '#15803D', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, cv);

  // Animated Route 3 (usted): Straight up calle Mayor -> cross plaza mayor -> ayuntamiento (enfrente!)
  const r3Path = E('path', {
    d: `M${X(240)},${Y(305)} L${X(240)},${Y(36)}`,
    fill: 'none', stroke: '#7C3AED', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, cv);
  const r3Dot = E('circle', { cx: X(240), cy: Y(36), r: 8, fill: '#7C3AED', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cv);

  const mapFoot = T(mapG, 0, 214, '', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* 2. Asking the way ('ask') */
  const askG = G(d.fg);
  const askForm = esFormula(askG, 'ASKING THE WAY — IMPERSONAL SE', [
    { role: 'POLITE', text: 'Perdona / Perdone', sub: 'friend / adult', col: ES.sky, size: 19 },
    { role: 'FRAME', text: '¿Por dónde se va', sub: 'which way does one go', col: ES.gold, size: 18 },
    { role: 'TO + PLACE', text: 'al / a la …?', sub: 'al museo / a la playa', col: ES.teal, size: 19 },
  ], { w: 720, stroke: ES.gold });
  tr(askForm, 0, -90);
  const askAlt = esCard(askG,
    'Other quick questions:\n• **¿Dónde está el museo?** (Where is the museum?)\n• **¿Hay un banco por aquí?** (Is there a bank round here?)',
    { w: 720, size: 23, stroke: ES.sky, boldFill: '#FFE45C' });
  tr(askAlt, 0, 115);

  /* 3. Commands Table ('commands') — crisp 3-column layout, zero overlap */
  const cmdG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, cmdG);
  T(cmdG, 0, -196, 'GIVING DIRECTIONS (TÚ → FRIEND · USTED → POLITE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cmdG, -315, -156, 'ENGLISH', { size: 16, weight: 800, fill: '#94A3B8', font: FB });
  T(cmdG, -150, -156, 'TÚ (FRIEND)', { size: 16, weight: 800, fill: ES.sky, font: FB });
  T(cmdG, 145, -156, 'USTED (POLITE)', { size: 16, weight: 800, fill: ES.gold, font: FB });
  [
    ['straight on', 'sigue todo recto', 'siga todo recto'],
    ['turn right', 'gira a la derecha', 'gire a la derecha'],
    ['turn left', 'tuerce a la izquierda', 'tuerza a la izquierda'],
    ['take 1st st.', 'toma la primera calle', 'tome la primera calle'],
    ['cross…', 'cruza la plaza / puente', 'cruce la plaza / puente'],
    ['up / down', 'sube / baja · hasta', 'al final de la calle'],
  ].forEach(([en, tu, us], i) => {
    const r = G(cmdG); tr(r, 0, -118 + i * 48);
    E('rect', { x: -328, y: -19, width: 656, height: 40, rx: 9, fill: 'rgba(255,255,255,0.06)' }, r);
    T(r, -315, 6, en, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    T(r, -150, 6, tu, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(r, 145, 6, us, { size: 17, weight: 800, fill: '#FFE45C', font: FB });
  });
  const warnChip = chip(cmdG, 'HOOK: Derecha = right · CAREFUL: todo derecho = straight on!', { size: 17, h: 40, fill: '#7F1D1D', stroke: ES.bad, color: '#FEF08A' });
  tr(warnChip, 0, 194);

  /* 4. Ordinals Ladder ('ordinals') */
  const ordG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, ordG);
  T(ordG, 0, -180, 'ORDINAL NUMBERS AGREE WITH CALLE (FEM.)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oRows = [
    ['1.ª', 'la primera calle', 'masc: primero → el primer semáforo'],
    ['2.ª', 'la segunda calle', 'masc: segundo'],
    ['3.ª', 'la tercera calle', 'masc: tercero → el tercer piso'],
    ['4.ª', 'la cuarta calle', 'masc: cuarto'],
    ['5.ª', 'la quinta calle', 'masc: quinto'],
  ].map(([num, fem, msc], i) => {
    const r = G(ordG); tr(r, 0, -118 + i * 62);
    E('rect', { x: -325, y: -24, width: 650, height: 50, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: i === 0 || i === 2 ? ES.gold : ES.sky, 'stroke-width': 2 }, r);
    T(r, -295, 7, num, { size: 22, weight: 800, fill: '#FFE45C' });
    T(r, -230, 7, fem, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(r, 20, 7, msc, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });
  T(ordG, 0, 198, 'Drop **-o** right before a masculine singular noun: **primer semáforo · tercer piso**', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 5. tú vs usted Vowel Swap ('usted') */
  const ustCmp = esCompare(d.fg,
    { title: 'TÚ (FRIEND) = ÉL/ELLA', col: ES.sky, body: 'Matches present **él/ella**:\n**toma** · **gira** · **cruza**\n**sigue** · **tuerce** · **sube**\n\nUse with friends & peers.' },
    { title: 'USTED = OPPOSITE VOWEL!', col: ES.gold, body: '**-ar → -e**: **tome, gire, cruce** (z→c)\n**-er/-ir → -a**: **siga, tuerza, suba**\n\nUse for adults you don’t know\n& read it on signs!' },
    { w: 730 });

  /* 6. Real-World Postcard ('realworld') */
  const rwCard = esCard(d.fg,
    '**REAL-WORLD DIRECTIONS — SPAIN, SG & LATAM**\n• Madrid (Puerta del Sol): **Perdone, ¿por dónde se va a la Plaza Mayor?**\n• Try switching your phone maps to Spanish in Singapore!\n• Safe everywhere: **toma la segunda calle** (avoid Spain’s **coge** in LatAm).\n• Latin America: **dobla a la derecha** · **una cuadra** (Spain: **una manzana**).',
    { w: 710, size: 22, tab: 'REAL WORLD', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ask') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('commands') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('ordinals') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('usted') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('route1') - 0.05, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('route2') - 0.05, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('realworld') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(askG, at('ask') + 0.06, end('ask') + 0.2, 778, 378);
  d.pop(cmdG, at('commands') + 0.06, end('commands') + 0.2, 778, 378);
  d.pop(ordG, at('ordinals') + 0.06, end('ordinals') + 0.2, 780, 380);
  d.pop(ustCmp, at('usted') + 0.06, end('usted') + 0.2, 775, 375);
  d.pop(rwCard, at('realworld') + 0.06, end('realworld') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const inDisc = t >= at('discovery') - 0.05 && t < at('ask') - 0.05;
    const inR1 = t >= at('route1') - 0.05 && t < at('route2') - 0.05;
    const inR2 = t >= at('route2') - 0.05 && t < at('realworld') - 0.05;
    const mapOn = inDisc || inR1 || inR2;
    op(mapG, mapOn ? 1 : 0);
    if (mapOn) {
      tr(mapG, 780, 385);
      // Reset highlights
      attr(bCine.r, 'stroke', '#334155'); attr(bCine.r, 'stroke-width', 2);
      attr(bBibl.r, 'stroke', '#334155'); attr(bBibl.r, 'stroke-width', 2);
      attr(bParq.r, 'stroke', '#334155'); attr(bParq.r, 'stroke-width', 2);
      attr(bMerc.r, 'stroke', '#334155'); attr(bMerc.r, 'stroke-width', 2);
      attr(bAyun.r, 'stroke', '#334155'); attr(bAyun.r, 'stroke-width', 2);
      op(r1Path, 0); op(r1Dot, 0);
      op(r2Path, 0); op(r2Dot, 0); op(r2bPath, 0);
      op(r3Path, 0); op(r3Dot, 0);

      if (inDisc) {
        setText(mapTitle, 'ROUTE 1: SIGUE TODO RECTO → 1.ª CALLE A LA DERECHA');
        setText(mapFoot, 'After turning right, your LEFT hand points UP → El cine está a la izquierda!');
        const p1 = P(t, mid('discovery', 0.14), 2.4, easeOut);
        op(r1Path, 1); attr(r1Path, 'stroke-dashoffset', (1 - p1).toFixed(4));
        op(r1Dot, p1 > 0.85 ? 1 : 0);
        if (p1 > 0.85) { attr(bCine.r, 'stroke', '#E11D48'); attr(bCine.r, 'stroke-width', 4.5); }
      } else if (inR1) {
        setText(mapTitle, 'ROUTE 2: LA BIBLIOTECA (2.ª IZQ.) · EL PARQUE (3.ª DER.)');
        setText(mapFoot, '2.ª izquierda → la biblioteca (derecha) · 3.ª derecha → el parque (derecha)');
        const p2 = P(t, mid('route1', 0.10), 2.0, easeOut);
        op(r2Path, 1); attr(r2Path, 'stroke-dashoffset', (1 - p2).toFixed(4));
        op(r2Dot, p2 > 0.85 ? 1 : 0);
        if (p2 > 0.85) { attr(bBibl.r, 'stroke', '#0284C7'); attr(bBibl.r, 'stroke-width', 4.5); }
        const p2b = P(t, mid('route1', 0.62), 1.6, easeOut);
        if (p2b > 0.01) {
          op(r2bPath, 1); attr(r2bPath, 'stroke-dashoffset', (1 - p2b).toFixed(4));
          if (p2b > 0.82) { attr(bParq.r, 'stroke', '#15803D'); attr(bParq.r, 'stroke-width', 4.5); }
        }
      } else if (inR2) {
        setText(mapTitle, 'POLITE USTED ROUTE: SIGA TODO RECTO → CRUCE LA PLAZA');
        setText(mapFoot, 'Siga todo recto hasta el final y cruce la plaza → El ayuntamiento está enfrente!');
        const p3 = P(t, mid('route2', 0.15), 2.0, easeOut);
        op(r3Path, 1); attr(r3Path, 'stroke-dashoffset', (1 - p3).toFixed(4));
        op(r3Dot, p3 > 0.85 ? 1 : 0);
        if (p3 > 0.85) { attr(bAyun.r, 'stroke', '#7C3AED'); attr(bAyun.r, 'stroke-width', 4.5); }
      }
    }
    oRows.forEach((r, i) => op(r, P(t, mid('ordinals', 0.06 + i * 0.12), 0.22, pop)));
  };
});
