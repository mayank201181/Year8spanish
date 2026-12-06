/* Scene 5: Making plans: ¿Quieres salir? (plans).
   Showpieces:
   1) Custom SVG Cinema Invite Text-Message Card (Carmen & Diego's WhatsApp chat from guide.ts!)
   2) Custom SVG Boot Diagram for querer (e→ie) & poder (o→ue) + irregular tener!
   Also covers Inviting & Accepting, Refusing with tener que + infinitive,
   Fixing details (quedar — Spain plaza / cine de verano vs Latin America ¿Dónde nos vemos?),
   Immediate Future (ir + a + infinitive), and worked examples. */
scene('plans', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sol'); d.who('cruz'); d.who('sam'); d.who('verbo'); d.who('tilde');

  /* 1. Showpiece: Custom SVG Cinema Invite Text-Message Phone Card ('discovery') */
  const phoneG = G(d.fg);
  E('rect', { x: -342, y: -246, width: 684, height: 492, rx: 28, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 5 }, phoneG);
  // Phone header bar
  E('rect', { x: -324, y: -228, width: 648, height: 52, rx: 14, fill: '#075E54' }, phoneG);
  T(phoneG, -300, -195, 'WhatsApp · Carmen & Diego — CINEMA INVITE', { size: 21, weight: 800, fill: '#FFE45C' });
  // Chat wallpaper area
  E('rect', { x: -324, y: -168, width: 648, height: 396, rx: 14, fill: '#ECE5DD' }, phoneG);

  const msgs = [
    { side: 'L', who: 'Carmen', text: '¿Quieres ir al cine el sábado?', y: -136 },
    { side: 'R', who: 'Diego',  text: 'No puedo, tengo que estudiar. ¿El domingo?', y: -74 },
    { side: 'L', who: 'Carmen', text: '¡Vale! ¿Dónde quedamos?', y: -12 },
    { side: 'R', who: 'Diego',  text: 'Delante del cine.', y: 50 },
    { side: 'L', who: 'Carmen', text: '¿A qué hora?', y: 112 },
    { side: 'R', who: 'Diego',  text: 'A las seis.', y: 174 },
  ].map(m => {
    const b = G(phoneG); tr(b, 0, m.y);
    const isL = m.side === 'L';
    const bw = Math.min(520, Math.max(210, m.text.length * 11.4 + 44));
    const bx = isL ? -304 : 304 - bw;
    E('rect', { x: bx, y: -24, width: bw, height: 50, rx: 14, fill: isL ? '#FFFFFF' : '#DCF8C6', stroke: isL ? '#CBD5E1' : '#86EFAC', 'stroke-width': 2.5 }, b);
    T(b, bx + 16, -6, m.who, { size: 13, weight: 800, fill: isL ? '#0F766E' : '#15803D', font: FB });
    T(b, bx + 16, 16, m.text, { size: 19, weight: 800, fill: '#0F172A' });
    return b;
  });

  /* 2. Inviting & Accepting ('invite') */
  const invCmp = esCompare(d.fg,
    { title: 'INVITING (+ INFINITIVE)', col: ES.sky, body: '**¿Quieres ir al cine?**\n(Do you want to go…?)\n\n**¿Quieres jugar al tenis\nel domingo?**\n\n**¿Te apetece salir?**\n(Do you fancy going out?\nWorks like **gustar**!)' },
    { title: 'SAYING YES!', col: ES.good, body: '**Sí, vale.** (Yes, OK.)\n\n**¡Qué buena idea!**\n(What a great idea!)\n\n**¡Claro!** (Of course!)\n\n**Sí, me gustaría.**\n(Yes, I’d like to.)' },
    { w: 730 });

  /* 3. Politely Refusing ('refuse') */
  const refCard = esCard(d.fg,
    '**SAYING NO POLITELY — NO PUEDO + TENGO QUE:**\n**Lo siento, no puedo porque tengo que…**\n• **hacer los deberes**  ·  **estudiar**\n• **ayudar en casa**  ·  **visitar a mis abuelos**\nOr: **No puedo porque no tengo dinero.**\n\n✗ NEVER drop **que** (**tengo estudiar** ✗)\n✗ NEVER conjugate two verbs (**quiero voy** ✗)',
    { w: 705, size: 22, tab: 'POLITE REFUSAL', tabCol: '#DC2626', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 4. Fixing Details: quedar ('quedar') */
  const quedG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, quedG);
  T(quedG, 0, -190, 'QUEDAR = TO ARRANGE TO MEET', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -158, width: 648, height: 118, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, quedG);
  T(quedG, -304, -124, '**¿Dónde quedamos?**  (Where shall we meet?)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#5AB4E0' });
  T(quedG, -304, -92, 'Quedamos **delante del cine** · **en la plaza**', { size: 20, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
  T(quedG, -304, -60, '**en la estación de MRT** · **en mi casa**', { size: 20, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: -22, width: 648, height: 96, rx: 14, fill: '#1E224A', stroke: ES.teal, 'stroke-width': 3 }, quedG);
  T(quedG, -304, 12, '**¿A qué hora quedamos?**  (What time?)', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#5EEAD4' });
  T(quedG, -304, 48, '**A las cinco.**  ·  **A las siete y media.**  ·  **A la una.**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 92, width: 648, height: 118, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, quedG);
  T(quedG, -304, 126, 'SOL’S REAL-WORLD GUIDEBOOK:', { size: 19, weight: 800, fill: '#FFE45C' });
  T(quedG, -304, 156, 'In Spain teens **quedan en la plaza** or at **el cine de verano**!', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(quedG, -304, 186, 'In Latin America you’ll often hear **¿Dónde nos vemos?**', { size: 18, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 5. Showpiece: Custom SVG Boot Diagram (querer e→ie & poder o→ue + tener) ('boot') */
  const bootG = G(d.fg);
  E('rect', { x: -360, y: -246, width: 720, height: 492, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, bootG);
  T(bootG, 0, -202, 'DRAW THE BOOT: QUERER (e→ie) & PODER (o→ue)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inner boot canvas (-330..-170)
  const bc = G(bootG); tr(bc, -334, -176);
  E('rect', { x: 0, y: 0, width: 472, height: 326, rx: 16, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, bc);
  // Amber boot polygon (encloses yo, tú, él/ella on left + ellos/ellas bottom right!)
  const bootPoly = E('polygon', {
    points: '16,14 232,14 232,216 456,216 456,310 16,310',
    fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 5, 'stroke-linejoin': 'round',
  }, bc);

  // Inside boot forms (left column + bottom right)
  const mkBootCell = (cx, cy, pr, forms, inside) => {
    T(bc, cx, cy, pr, { size: 17, weight: 800, anchor: 'middle', fill: inside ? '#92400E' : '#475569', font: FB });
    T(bc, cx, cy + 28, forms, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  };
  mkBootCell(124, 48,  'yo',            'quiero · puedo', true);
  mkBootCell(124, 140, 'tú',            'quieres · puedes', true);
  mkBootCell(124, 250, 'él / ella',     'quiere · puede', true);
  mkBootCell(344, 250, 'ellos / ellas', 'quieren · pueden', true);

  // Outside boot (top right — NO stem change!)
  mkBootCell(344, 48,  'nosotros',      'queremos · podemos', false);
  mkBootCell(344, 140, 'vosotros',      'queréis · podéis', false);
  E('rect', { x: 248, y: 182, width: 196, height: 26, rx: 8, fill: '#E2E8F0' }, bc);
  T(bc, 346, 200, 'OUTSIDE: NO CHANGE!', { size: 13, weight: 800, anchor: 'middle', fill: '#0F766E', font: FB });

  // Right side strip: TENER (irregular + que)
  const tenBox = G(bootG); tr(tenBox, 152, -176);
  E('rect', { x: 0, y: 0, width: 182, height: 326, rx: 16, fill: '#1E224A', stroke: ES.lilac, 'stroke-width': 3 }, tenBox);
  T(tenBox, 91, 34, 'TENER (+ que)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ['tengo ★', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'].forEach((f, ri) => {
    T(tenBox, 91, 78 + ri * 42, f, { size: 20, weight: ri === 0 ? 800 : 700, anchor: 'middle', fill: ri === 0 ? '#FFE45C' : '#FFFFFF' });
  });

  // Bottom explanation bar
  E('rect', { x: -334, y: 168, width: 668, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, bootG);
  T(bootG, 0, 192, 'Stress hits the stem INSIDE (**QUIE-ro, PUE-do**); moves to ending OUTSIDE!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bootG, 0, 215, 'All three take an **infinitive**: **quiero salir · puedo ir · tengo que estudiar**', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* 6. Immediate Future Table ('future') */
  const futG = G(d.fg);
  const futTbl = esVerbTable(futG, 'IMMEDIATE FUTURE: IR + A + INFINITIVE', [
    { pronoun: 'yo', form: 'voy a ver', gloss: 'una película', boot: true },
    { pronoun: 'tú', form: 'vas a jugar', gloss: 'al tenis' },
    { pronoun: 'él / ella', form: 'va a salir', gloss: 'con amigos' },
    { pronoun: 'nosotros', form: 'vamos a ir', gloss: 'al cine ✓', boot: true },
    { pronoun: 'vosotros', form: 'vais a bailar', gloss: 'en la fiesta' },
    { pronoun: 'ellos / ellas', form: 'van a cocinar', gloss: 'en casa' },
  ], { w: 720, stroke: ES.teal });
  tr(futTbl, 0, -28);
  const churros = G(futG); tr(churros, 0, 206);
  E('rect', { x: -355, y: -28, width: 710, height: 56, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 3 }, churros);
  T(churros, 0, 7, '**El sábado vamos a ir al centro comercial y después vamos a comer churros.**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 7. Worked 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED INVITE & REFUSAL:**\nInvite Javier to play tennis on Sunday:\n— **¿Quieres jugar al tenis el domingo?**\nRefuse with homework:\n— **No puedo porque tengo que hacer los deberes.**\nOr studying: **No puedo porque tengo que estudiar.**',
    { w: 705, size: 23, tab: 'WORKED EXAMPLES (1/2)', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 8. Worked 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED PLANS & BOOT CHECK:**\n“On Saturday we are going to go to the cinema”:\n**El sábado vamos a ir al cine.**\n“I am going to watch a film”: **Voy a ver una película.**\n\nOutside the boot (**nosotros** of **poder**): **podemos** (NOT **puedemos**)\nInside the boot (**ellos** of **querer**): **quieren** ✓',
    { w: 705, size: 22, tab: 'WORKED EXAMPLES (2/2)', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('invite') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('refuse') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('quedar') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('boot') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('future') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(phoneG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 390);
  d.pop(invCmp, at('invite') + 0.06, end('invite') + 0.2, 778, 380);
  d.pop(refCard, at('refuse') + 0.06, end('refuse') + 0.2, 775, 375);
  d.pop(quedG, at('quedar') + 0.06, end('quedar') + 0.2, 775, 388);
  d.pop(bootG, at('boot') + 0.06, end('boot') + 0.2, 776, 392);
  d.pop(futG, at('future') + 0.06, end('future') + 0.2, 775, 392);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    msgs.forEach((b, i) => op(b, P(t, mid('discovery', 0.04 + i * 0.11), 0.20, pop)));
    op(bootPoly, P(t, mid('boot', 0.06), 0.35, ease));
    op(tenBox, P(t, mid('boot', 0.62), 0.28, pop));
    op(churros, P(t, mid('future', 0.56), 0.25, pop));
  };
});
