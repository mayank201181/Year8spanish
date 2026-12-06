/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   3 Memory Hooks from guide.ts + 6 numbered Exam Trap cards covering all 8
   examMistakes + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in extended writing\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 690, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -176, '3 MEMORY HOOKS FROM MI CIUDAD', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hRows = [
    ['1. Extended-sentence formula', 'The Very Daring Owl Raced Cheetahs — Time, Verb, Detail, Opinion, Reason, Contrast', ES.teal],
    ['2. y → e before i- / hi-', 'When y meets an “ee”, it turns into e: moderna e histórica, bonita e interesante!', ES.coral],
    ['3. Neuter article lo', 'Lo = “the ___ thing”: lo bueno, lo mejor, lo malo, lo peor!', ES.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -86 + i * 116);
    E('rect', { x: -324, y: -44, width: 648, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -10, hd, { size: 22, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 14.5, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 8 examMistakes */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Dropping preterite accents (**visite, comi**) or mixing **porque** with **¿por qué?**', 'Always **visité, comí** · **porque** (because, 1 word) vs **¿por qué?** (why?)!', ES.coral);
  const cT2 = mkTrap(2, 'Mismatching time phrase & tense (**Ayer voy…**) or writing **fui a el parque**.', 'Match signpost + tense (**Ayer fui…**) · Lock **a + el = al** (**fui al parque**)!', ES.lilac);
  const cT3 = mkTrap(3, '**es en el norte**, **ciudad histórico**, or **seis millones habitantes**.', 'Location → **está situada** · Fem. **histórica** · **millones de habitantes**!', ES.sky);
  const cT4 = mkTrap(4, '**El bueno es que…** or editing **Me gustaría que hay…**', 'Neuter **Lo bueno es que…** · Keep fixed chunk **Me gustaría que hubiera…**!', ES.gold);
  const cT5 = mkTrap(5, '**Hay muy tráfico**, **demasiado gente**, or **moderna y histórica**.', '**mucho tráfico** · fem. sing. **demasiada gente** · **moderna e histórica**!', ES.teal);
  const cT6 = mkTrap(6, 'Chaining **y… y… y…** and repeating **es bonito**.', 'Vary connectives (**sin embargo, además, por eso**) & **precioso, impresionante**!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 385);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.2, 775, 365);
  d.pop(cT6, at('t6') + 0.06, end('t6') + 0.25, 775, 345);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.08 + i * 0.22), 0.25, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
