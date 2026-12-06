/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks from guide.ts + 6 numbered Exam Trap cards covering all 8
   examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** memory hooks from ¿Dónde vives?\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 685, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -186, '4 MEMORY HOOKS FROM ¿DÓNDE VIVES?', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. The park pleases me', 'gusta for 1 thing / infinitive · gustan for plural nouns!', ES.sky],
    ['2. E-H-T-E: Every Home Tells Everything', 'Es (like) · Hay (exists) · Tiene (has) · Está (where)!', ES.teal],
    ['3. How you feel and where you are…', '…that is when you use estar! (está cerca del mar)', ES.lilac],
    ['4. No “more better”', 'Use mejor / peor on their own — never más bueno / más malo!', ES.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -110 + i * 92);
    E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -4, hd, { size: 21, weight: 800, fill: col });
    T(r, -302, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 8 examMistakes & misconceptions */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**Me gusta los parques**, **me gustan vivir**, or **me encanta mucho**.', '**Me gustan los parques**, **me gusta vivir aquí**, and **me encanta** (or **me gusta mucho**)!', ES.sky);
  const cT2 = mkTrap(2, 'Dropping **que** (**Pienso es bonito**) or adding **que** after **en mi opinión**.', 'Keep **que** after **pienso / creo / piensa / dice**; comma after **en mi opinión,** / **para mí,**!', ES.coral);
  const cT3 = mkTrap(3, '**Es cerca de la playa**, **Hay nada que hacer**, or **Mi ciudad es tranquilo**.', '**Está cerca de la playa**, **No hay nada que hacer**, and **Mi ciudad es tranquila**!', ES.teal);
  const cT4 = mkTrap(4, '**Mi madre le gusta**, **A mis padres le gusta**, or **pensa / prefere**.', '**A mi madre le gusta**, **A mis padres les gusta**, and **piensa / prefiere**!', ES.lilac);
  const cT5 = mkTrap(5, '**más bueno / más malo**, or **más grande de / como**.', '**mejor que / peor que**, and ALWAYS **más / menos … que** (**tan … como**)!', ES.gold);
  const cT6 = mkTrap(6, '**voy vivir**, **voy a vivo**, or dropping **¿** and accent in **¿Dónde vives?**', '**voy a vivir** (**ir + a + infinitive**) and **¿Dónde vives?**!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 340);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.16), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
