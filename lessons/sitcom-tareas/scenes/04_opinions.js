/* Scene 4: Opinions about chores (opinions).
   Covers Sofía/Pablo/Mei discovery (infinitive = English "-ing"),
   Positive/neutral vs Negative opinion verbs + singular "gusta" rule,
   8-tile "es + adjective" board + Masculine-Singular chore rule (NEVER aburrida!),
   Pienso que / Creo que / En mi opinión + porque formula,
   Showpiece: Custom SVG Chore Fairness Balance Scale ("¿Es justo o injusto?") comparing
   who helps + double negatives (no… nada / nadie), and Worked Examples. */
scene('opinions', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('cruz'); d.who('sol');

  /* 1. Discovery: Sofía, Pablo, Mei ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -188, 'THREE HONEST OPINIONS ON CHORES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const oRows = [
    ['Sofía:', '**Odio planchar.** ¡Es un rollo!', 'hates ironing', ES.coral],
    ['Pablo:', '**No me importa** pasar la aspiradora.', 'most relaxed!', ES.teal],
    ['Mei:', 'Mi hermano **no hace nada**. ¡Es injusto!', 'double negative!', ES.gold],
  ].map(([who, sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -112 + i * 84);
    E('rect', { x: -322, y: -32, width: 644, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, 7, who, { size: 21, weight: 800, fill: col });
    T(r, -206, 7, sp, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 306, 7, tag, { size: 15.5, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const oFoot = G(discG); tr(oFoot, 0, 166);
  E('rect', { x: -322, y: -38, width: 644, height: 76, rx: 14, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, oFoot);
  T(oFoot, 0, -4, 'Opinion verb + **INFINITIVE** (Spanish’s “-ing” form!):', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(oFoot, 0, 24, '**odio planchar** = I hate iron**ing**  ·  **no hace nada** = doesn’t do anything', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* 2. Opinion Verbs + Singular gusta ('opverbs') */
  const ovG = G(d.fg);
  const ovCmp = esCompare(ovG,
    { title: 'POSITIVE / NEUTRAL', col: ES.good, body: '**me gusta** cocinar\n**me encanta** regar las plantas\n**no me importa** poner la mesa\n**me da igual** (don’t care)' },
    { title: 'NEGATIVE', col: ES.coral, body: '**odio** planchar\n**no me gusta nada** limpiar el baño\n**detesto** sacar la basura\n**prefiero** no hacer nada' },
    { w: 720 });
  tr(ovCmp, 0, -56);
  const ovRule = esCard(ovG,
    'SINGULAR **GUSTA**: Infinitives ALWAYS take **gusta** — even with two chores!\n✓ **Me gusta cocinar y lavar el coche.**   ✗ NEVER **me gustan**!',
    { w: 720, size: 19, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(ovRule, 0, 178);

  /* 3. 8-Tile Describing Chores Board ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -196, 'DESCRIBING CHORES: ES + ADJECTIVE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const aTiles = [
    ['es justo', 'it’s fair', ES.good, -162, -124],
    ['es injusto', 'it’s unfair', ES.coral, 162, -124],
    ['es un rollo', 'it’s a drag (Spain)', ES.gold, -162, -48],
    ['es aburrido', 'it’s boring', ES.sky, 162, -48],
    ['es útil', 'it’s useful', ES.teal, -162, 28],
    ['es fácil / difícil', 'easy / difficult', ES.lilac, 162, 28],
    ['es asqueroso', 'it’s disgusting', ES.coral, -162, 104],
    ['es importante', 'it’s important', ES.good, 162, 104],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(adjG); tr(b, cx, cy);
    E('rect', { x: -150, y: -31, width: 300, height: 62, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 21, en, { size: 15.5, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  E('rect', { x: -322, y: 152, width: 644, height: 70, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, adjG);
  T(adjG, 0, 182, 'An infinitive chore is **MASCULINE SINGULAR**:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(adjG, 0, 208, '✓ **Pasar la aspiradora es aburrido, pero es útil.**   ✗ NEVER **aburrida**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* 4. Giving a View with a Reason ('views') */
  const viewG = G(d.fg);
  const viewForm = esFormula(viewG, 'BUILD A TOP-MARK OPINION + REASON', [
    { role: 'VIEW (KEEP QUE!)', text: 'Pienso que', sub: 'Creo que / En mi opinión', col: ES.sky, size: 20 },
    { role: 'JUDGEMENT', text: 'es injusto', sub: 'todos deben ayudar', col: ES.gold, size: 20 },
    { role: 'REASON', text: 'porque…', sub: 'yo hago todo!', col: ES.good, size: 21 },
  ], { w: 715, stroke: ES.teal });
  tr(viewForm, 0, -104);
  const viewCard = esCard(viewG,
    '• **Pienso que es injusto porque yo hago todo.** (NEVER drop **que**!)\n• **Creo que todos deben ayudar en casa.**\n• **En mi opinión, hay que compartir las tareas.**',
    { w: 715, size: 22, stroke: ES.gold, boldFill: '#FFE45C' });
  tr(viewCard, 0, 114);

  /* 5. Showpiece: Custom SVG Chore Fairness Balance Scale ('compare') */
  const balG = G(d.fg);
  E('rect', { x: -358, y: -244, width: 716, height: 488, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, balG);
  T(balG, 0, -198, '¿ES JUSTO O INJUSTO? — WHO HELPS AT HOME?', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scale base & pillar
  E('rect', { x: -64, y: 12, width: 128, height: 14, rx: 6, fill: '#94A3B8', stroke: '#1E293B', 'stroke-width': 2.5 }, balG);
  E('rect', { x: -9, y: -154, width: 18, height: 168, rx: 6, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2.5 }, balG);
  E('circle', { cx: 0, cy: -154, r: 12, fill: ES.gold, stroke: '#1E293B', 'stroke-width': 3 }, balG);

  // Tilting beam assembly around (0, -154)
  const beam = G(balG);
  E('line', { x1: -206, y1: 0, x2: 206, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: -206, cy: 0, r: 6, fill: '#FFFFFF' }, beam);
  E('circle', { cx: 206, cy: 0, r: 6, fill: '#FFFFFF' }, beam);

  // Left heavy pan (stays upright via counter-rotation)
  const panL = G(balG);
  E('line', { x1: -56, y1: 58, x2: 0, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panL);
  E('line', { x1: 56, y1: 58, x2: 0, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panL);
  E('path', { d: 'M-64,58 Q0,84 64,58 Z', fill: ES.teal, stroke: '#1E293B', 'stroke-width': 2.5 }, panL);
  // Chore blocks piled on left pan
  E('rect', { x: -48, y: 34, width: 96, height: 24, rx: 5, fill: '#38BDF8', stroke: '#1E293B', 'stroke-width': 2 }, panL);
  T(panL, 0, 50, 'platos + cama', { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  E('rect', { x: -38, y: 11, width: 76, height: 22, rx: 5, fill: '#FDE047', stroke: '#1E293B', 'stroke-width': 2 }, panL);
  T(panL, 0, 26, 'aspiradora', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  T(panL, 0, 100, 'Mi hermana hace MÁS que yo!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right empty pan
  const panR = G(balG);
  E('line', { x1: -56, y1: 58, x2: 0, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panR);
  E('line', { x1: 56, y1: 58, x2: 0, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panR);
  E('path', { d: 'M-64,58 Q0,84 64,58 Z', fill: ES.coral, stroke: '#1E293B', 'stroke-width': 2.5 }, panR);
  T(panR, 0, 52, '0 chores!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(panR, 0, 100, 'Mi hermano NO hace NADA!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  // Bottom comparisons & double negative rules box
  E('rect', { x: -328, y: 68, width: 656, height: 154, rx: 14, fill: '#1E224A', stroke: ES.lilac, 'stroke-width': 2.5 }, balG);
  T(balG, -306, 98, '• **Mi hermana hace más que yo.**  ·  **Yo hago menos que mis padres.**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(balG, -306, 130, '• **Mi padre cocina y mi madre lava los platos.**', { size: 18, weight: 700, fill: '#BAE6FD', boldFill: '#BAE6FD', font: FB });
  T(balG, -306, 164, '• **Double negatives (nada / nadie):**  **Nadie limpia el cuarto de baño.**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(balG, -306, 198, '  After the verb → MUST add **no**: **No limpia nadie.** · **No hace nada.**', { size: 17.5, weight: 700, fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED OPINIONS & COMPARISONS**\n1. Rubbish + lazy brother:\n**Odio sacar la basura porque es asqueroso, y mi hermano no hace nada.**\n2. “I hate ironing” → **Odio planchar.**\n3. “I think it’s unfair because my sister does more than me”:\n**Pienso que es injusto porque mi hermana hace más que yo.**',
    { w: 715, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('opverbs') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('adjectives') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('views') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'annoyed' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(ovG, at('opverbs') + 0.06, end('opverbs') + 0.2, 775, 385);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 780, 388);
  d.pop(viewG, at('views') + 0.06, end('views') + 0.2, 775, 385);
  d.pop(balG, at('compare') + 0.06, end('compare') + 0.2, 775, 388);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    oRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    op(oFoot, P(t, mid('discovery', 0.56), 0.25, pop));
    aTiles.forEach((b, i) => op(b, P(t, mid('adjectives', 0.04 + i * 0.07), 0.20, pop)));

    // Tilt fairness scale smoothly downward on left (heavy chores) and upward on right (0 chores!)
    const tilt = -8 * P(t, mid('compare', 0.08), 0.9, easeOut) - (S.reduce ? 0 : Math.sin(t * 2.2) * 1.2);
    const rad = tilt * Math.PI / 180;
    tr(beam, 0, -154, 1, tilt);
    tr(panL, -206 * Math.cos(rad), -154 - 206 * Math.sin(rad));
    tr(panR, 206 * Math.cos(rad), -154 + 206 * Math.sin(rad));
  };
});
