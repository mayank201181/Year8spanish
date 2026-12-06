/* Scene 5: Describing my room in a paragraph (paragraph).
   Showpiece: Pablo vs Lucía Upgrade Comparison (esCompare), 5-Question Paragraph Frame,
   Opinion + Reason Builder, Regular -ir verb compartir esVerbTable, Sibling Room Comparison
   (no 's + más + adj + que + está más ordenado que), Upgrade Kit + Future Plan, Worked examples. */
scene('paragraph', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sol'); d.who('cruz'); d.who('sam'); d.who('verbo'); d.who('tilde');

  /* 1. Discovery: Pablo vs Lucía ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'PABLO (BASIC)', col: ES.coral, body: 'Mi dormitorio es pequeño.\nHay una cama.\nHay un armario.\nMe gusta.\n\nShort, repetitive —\nno reasons or detail!' },
    { title: 'LUCÍA (UPGRADED ★)', col: ES.good, body: '**Comparto** mi dormitorio con mi hermana. Es **bastante** grande y **muy** luminoso. Mi cama **está al lado de** la ventana y las cortinas son **amarillas**. **Me encanta… porque** es cómodo, **pero a veces** es **un poco** ruidoso!' },
    { w: 735 });

  /* 2. 5-Question Bedroom Paragraph Frame ('frame') */
  const frmG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, frmG);
  T(frmG, 0, -194, 'THE 5-QUESTION BEDROOM FRAME', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fRows = [
    ['1. What is it like? Share?', 'Mi dormitorio es bastante grande. Comparto…', ES.sky],
    ['2. What is there? (hay)', 'En mi dormitorio hay una cama, un armario y…', ES.good],
    ['3. Where are things?', 'La cama está al lado de la ventana.', ES.gold],
    ['4. What colour? (es/son)', 'Las paredes son azules y la alfombra es blanca.', ES.coral],
    ['5. Opinion + why?', 'Me encanta mi dormitorio porque es cómodo.', ES.lilac],
  ].map(([q, ex, col], i) => {
    const r = G(frmG); tr(r, 0, -124 + i * 76);
    E('rect', { x: -324, y: -30, width: 648, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -2, q, { size: 18, weight: 800, fill: col });
    T(r, -306, 22, ex, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 3. Opinion + Reason Builder ('opinions') */
  const opForm = esFormula(d.fg, 'OPINION + LINKER + REASON', [
    { role: 'OPINION', text: 'Me encanta', sub: 'Me gusta / Odio', col: ES.gold, size: 21 },
    { role: 'LINKER', text: 'porque', sub: 'or ya que', col: ES.sky, size: 22 },
    { role: 'VERB', text: 'es / está', sub: 'state = está!', col: ES.coral, size: 21 },
    { role: 'REASON', text: 'cómodo', sub: 'tranquilo / ruidoso', col: ES.good, size: 20 },
  ], { w: 730, stroke: ES.gold });
  const opNote = esCard(d.fg,
    '• Positive: **cómodo, grande, tranquilo, luminoso, moderno**\n• Negative: **pequeño, oscuro, ruidoso, siempre está desordenado**\n• Plural opinion: **Me gustan mis pósteres.** (**me gustan** for 2+!)',
    { w: 730, size: 21, stroke: ES.teal, boldFill: '#FFE45C' });

  /* 4. Compartir Verb Table ('compartir') */
  const compTbl = esVerbTable(d.fg, 'COMPARTIR (TO SHARE) — REGULAR -IR VERB', [
    { pronoun: 'yo',               form: 'comparto',    gloss: 'I share ★', boot: true },
    { pronoun: 'tú',               form: 'compartes',   gloss: 'you share' },
    { pronoun: 'él / ella',        form: 'comparte',    gloss: 'he / she shares' },
    { pronoun: 'nosotros / -as',   form: 'compartimos', gloss: 'we share' },
    { pronoun: 'vosotros / -as',   form: 'compartís',   gloss: 'you all share' },
    { pronoun: 'ellos / ellas',    form: 'comparten',   gloss: 'they share ★', boot: true },
  ], { w: 710, stroke: ES.lilac });
  const compChip = chip(d.fg, 'No comparto mi dormitorio; tengo mi propio dormitorio.', { size: 19, fill: '#1E224A', stroke: ES.gold, sw: 3, color: '#FFE45C' });

  /* 5. Comparing with a Sibling ('compare') */
  const cmpCard = esCard(d.fg,
    '**COMPARING WITH A SIBLING’S ROOM**\nSpanish has **NO apostrophe-s**! Say “the bedroom of…”:\n→ **el dormitorio de mi hermano** (my brother’s bedroom)\n\nUse **más + adjective + que** (more … than):\n• **El dormitorio de mi hermana es más grande que mi dormitorio.**\n• **Mi dormitorio está más ordenado que el dormitorio de mi hermano.**\n  (**ordenado** = tidy — a state, so use **estar**!)',
    { w: 715, size: 21, tab: 'NO ’S · COMPARATIVES', tabCol: '#B91C1C', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 6. Upgrade Kit + Future Plan ('upgrade') */
  const upG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, upG);
  T(upG, 0, -190, 'TOP-BAND UPGRADE KIT', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const uRows = [
    ['Intensifiers:', '**muy** (very) · **bastante** (quite) · **un poco** (a bit) · **demasiado** (too)', ES.sky],
    ['Connectives:', '**y** · **pero** · **también** · **además** (what’s more) · **sin embargo** (however)', ES.good],
    ['Frequency:', '**siempre** (always) · **a veces** (sometimes) · **nunca** (never)', ES.coral],
    ['Future plan ★:', '**En el futuro voy a pintar las paredes de verde.**', ES.gold],
  ].map(([k, v, col], i) => {
    const r = G(upG); tr(r, 0, -112 + i * 86);
    E('rect', { x: -324, y: -32, width: 648, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -2, k, { size: 19, weight: 800, fill: col });
    T(r, -304, 24, v, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 7. Worked Upgrade & Sharing ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED UPGRADE & SHARING**\nBasic: “Mi dormitorio es grande. Me gusta.”\nUpgraded: **Mi dormitorio es bastante grande y muy luminoso. Me encanta mi dormitorio porque es cómodo y tranquilo.**\n\nSharing: **Comparto mi dormitorio con mi hermana. Su cama está al lado de la puerta.**  (Plural: **Mis hermanos comparten un dormitorio.**)',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('frame') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('opinions') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('compartir') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('compare') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(frmG, at('frame') + 0.06, end('frame') + 0.2, 775, 385);
  d.pop(opForm, at('opinions') + 0.06, end('opinions') + 0.2, 775, 255);
  d.pop(opNote, mid('opinions', 0.35), end('opinions') + 0.2, 775, 495);
  d.pop(compTbl, at('compartir') + 0.06, end('compartir') + 0.2, 775, 350);
  d.pop(compChip, mid('compartir', 0.50), end('compartir') + 0.2, 775, 610);
  d.pop(cmpCard, at('compare') + 0.06, end('compare') + 0.2, 780, 380);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 775, 385);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    fRows.forEach((r, i) => op(r, P(t, mid('frame', 0.05 + i * 0.15), 0.22, pop)));
    uRows.forEach((r, i) => op(r, P(t, mid('upgrade', 0.06 + i * 0.18), 0.22, pop)));
  };
});
