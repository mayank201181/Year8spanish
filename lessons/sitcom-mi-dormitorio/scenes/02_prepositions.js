/* Scene 2: Where is it? Prepositions of place (prepositions).
   Showpiece: Custom SVG 8-Tile Prepositions of Place Diagram (la pelota around table/boxes
   mirroring guide.ts! encima de, debajo de, al lado de, entre…y…, delante de, detrás de,
   cerca de, lejos de + derecha/izquierda) + de + el = del Deal Lock formula + Full Sentence Formula! */
scene('prepositions', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('tilde'); d.who('sol'); d.who('verbo'); d.who('cruz');

  /* 1. Discovery: al lado de la cama vs al lado del armario ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'FEMININE (de + la)', col: ES.coral, body: 'La lámpara está\n**al lado de la cama.**\n\nde + la stays separate!\nNo vowel clash!' },
    { title: 'MASCULINE (de + el)', col: ES.gold, body: 'La lámpara está\n**al lado del armario.**\n\nde + el squeezes into **del**!\nSame for **al lado del escritorio**!' },
    { w: 730 });

  /* 2. Contraction Lock: de + el = del ('delrule') */
  const delForm = esFormula(d.fg, 'THE DEL RULE — “DEL IS A DEAL!”', [
    { role: 'PREPOSITION', text: 'debajo de', sub: 'under', col: ES.sky },
    { role: 'PLUS', text: '+ el', sub: 'el escritorio', col: ES.coral, size: 28 },
    { role: 'LOCKS INTO', text: '= del', sub: '2 for 1!', col: ES.gold, size: 28 },
    { role: 'RESULT', text: 'debajo del…', sub: 'escritorio', col: ES.good, size: 20 },
  ], { w: 730, stroke: ES.gold });
  const delNote = esCard(d.fg,
    '**ONLY de + el contracts!** (**al lado** is also **a + el lado**!)\n**de la / de los / de las** NEVER change:\n**debajo de la cama** · **cerca de los libros** · **detrás de las cortinas**',
    { w: 730, size: 22, stroke: ES.teal, boldFill: '#FFE45C' });

  /* 3. Showpiece: Custom SVG 8-Tile Prepositions of Place Visual Diagram ('prepgrid') */
  const prepG = G(d.fg);
  E('rect', { x: -362, y: -248, width: 724, height: 496, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, prepG);
  T(prepG, 0, -206, 'WHERE IS THE BALL? — PREPOSITIONS OF PLACE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tiles = [];
  const mkTile = (col, row, label, en, drawArt) => {
    const tx = -255 + col * 170, ty = -100 + row * 176;
    const g = G(prepG); tr(g, tx, ty);
    E('rect', { x: -78, y: -76, width: 156, height: 160, rx: 14, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 2.5 }, g);
    E('line', { x1: -64, y1: 18, x2: 64, y2: 18, stroke: '#64748B', 'stroke-width': 2 }, g);
    drawArt(g);
    T(g, 0, 48, label, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, 0, 70, en, { size: 14, weight: 700, anchor: 'middle', fill: '#475569', font: FB });
    tiles.push(g);
  };
  const table = (g) => {
    E('rect', { x: -36, y: -24, width: 72, height: 8, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, g);
    E('rect', { x: -30, y: -16, width: 6, height: 34, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, g);
    E('rect', { x: 24, y: -16, width: 6, height: 34, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, g);
  };
  const box = (g, x, y, w, h) => E('rect', { x, y, width: w, height: h, rx: 4, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, g);
  const redBall = (g, x, y, r) => E('circle', { cx: x, cy: y, r: r || 10, fill: '#FB7185', stroke: '#881337', 'stroke-width': 2 }, g);

  mkTile(0, 0, 'encima de', 'on top of', g => { table(g); redBall(g, 0, -35); });
  mkTile(1, 0, 'debajo de', 'under', g => { table(g); redBall(g, 0, 7); });
  mkTile(2, 0, 'al lado de', 'next to', g => { box(g, -42, -26, 46, 44); redBall(g, 20, 7); });
  mkTile(3, 0, 'entre … y …', 'between', g => { box(g, -54, -18, 34, 36); box(g, 20, -18, 34, 36); redBall(g, 0, 7); });
  mkTile(0, 1, 'delante de', 'in front of', g => { box(g, -28, -32, 56, 48); redBall(g, 0, 14, 12); });
  mkTile(1, 1, 'detrás de', 'behind', g => { redBall(g, 0, -24, 12); box(g, -28, -22, 56, 40); });
  mkTile(2, 1, 'cerca de', 'near', g => { box(g, -48, -24, 42, 42); redBall(g, 22, 7); });
  mkTile(3, 1, 'lejos de', 'far from', g => { box(g, -56, -18, 34, 36); E('line', { x1: -16, y1: 0, x2: 34, y2: 0, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g); redBall(g, 48, 7); });

  // Bonus footer for derecha / izquierda (2 clean lines with generous padding)
  E('rect', { x: -334, y: 174, width: 668, height: 58, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: ES.sky, 'stroke-width': 2.5 }, prepG);
  T(prepG, 0, 198, 'BONUS: **a la derecha de** (right of)  ·  **a la izquierda de** (left of)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(prepG, 0, 222, 'Same **del** rule: **a la derecha del armario**', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* 4. Three Special Cases ('specials') */
  const spCmp = esCompare(d.fg,
    { title: 'ENTRE & EN (NO DE!)', col: ES.teal, body: '**entre … y …** = NO **de**!\nLa silla está **entre** la cama **y** el armario.\n\n**en** = short “in” or “on”:\nLa ropa está **en** el armario.\nEl móvil está **en** la mesa.' },
    { title: 'DELANTE vs ENFRENTE', col: ES.gold, body: '**delante de** = right in front:\nLa mesa está **delante del** sofá.\n\n**enfrente de** = opposite across a gap:\nEl sofá está **enfrente de** la televisión.' },
    { w: 730 });

  /* 5. Full Sentence Pattern ('pattern') */
  const patForm = esFormula(d.fg, 'FULL LOCATION SENTENCE PATTERN', [
    { role: 'THING', text: 'El póster', sub: 'or plural', col: ES.sky, size: 21 },
    { role: 'ESTAR', text: 'está / están', sub: '1 vs plural', col: ES.coral, size: 21 },
    { role: 'PREPOSITION', text: 'encima de', sub: 'or del', col: ES.gold, size: 21 },
    { role: 'PLACE', text: 'la cama.', sub: 'noun', col: ES.good, size: 21 },
  ], { w: 730, stroke: ES.teal });
  const patEx = esCard(d.fg,
    '• **El póster está encima de la cama.**\n• **Mis zapatillas están debajo del escritorio.**\n• **La alfombra está entre la cama y la cómoda.**',
    { w: 730, size: 24, stroke: ES.gold, boldFill: '#FFE45C' });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED DEL CHECK**\n“The chair is next to the wardrobe.”\n1. **la silla** (one) → **está**  ·  2. next to = **al lado de**\n3. **de + el armario** → **del armario**\n→ **La silla está al lado del armario.**\n\n“The rug is under the desk” → **La alfombra está debajo del escritorio.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED ENTRE & PLURALS**\n“The bedside table is between the bed and the window.”\n(**entre … y …** takes NO **de**!)\n→ **La mesita de noche está entre la cama y la ventana.**\n\n“The books are behind the curtains.” (plural **están**, **de las** fixed!)\n→ **Los libros están detrás de las cortinas.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('delrule') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('prepgrid') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('specials') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('pattern') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(delForm, at('delrule') + 0.06, end('delrule') + 0.2, 780, 260);
  d.pop(delNote, mid('delrule', 0.42), end('delrule') + 0.2, 780, 510);
  d.pop(prepG, at('prepgrid') + 0.06, end('prepgrid') + 0.2, 778, 390);
  d.pop(spCmp, at('specials') + 0.06, end('specials') + 0.2, 775, 375);
  d.pop(patForm, at('pattern') + 0.06, end('pattern') + 0.2, 775, 255);
  d.pop(patEx, mid('pattern', 0.30), end('pattern') + 0.2, 775, 495);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    tiles.forEach((tile, i) => op(tile, P(t, mid('prepgrid', 0.04 + i * 0.09), 0.22, pop)));
  };
});
