/* Scene 7: Recap & Exam Traps ("Save yourself some marks", short: "★").
   5 Memory Hooks from guide.ts + 5 numbered Exam Trap cards covering all 9
   examMistakes + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('tilde'); d.who('verbo');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**5** memory hooks to lock in **El presente**\n**5** classic Year 8 exam traps to dodge every time!',
    { w: 685, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -202, '5 MEMORY HOOKS FOR EL PRESENTE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. “-oy” family',   'Soy, estoy, voy, doy — “oy, oy, oy!”', ES.sky],
    ['2. “-go” gang',     'Hago, salgo, pongo, tengo, vengo — “Go, go, go!”', ES.gold],
    ['3. ser vs estar',   'How you feel & where you are → estar (DOCTOR vs PLACE)', ES.teal],
    ['4. Boot verbs',     'Kick with the boot — nosotros & vosotros stay outside!', ES.lilac],
    ['5. Double negs',    'Negative sandwich: no + verb + nada / nadie / nunca!', ES.coral],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -134 + i * 82);
    E('rect', { x: -326, y: -32, width: 652, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -306, -4, hd, { size: 20, weight: 800, fill: col });
    T(r, -306, 22, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 5 Exam Trap Cards covering all 9 examMistakes */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Missing **vosotros** accents (**hablais**) or accenting **vaís, daís, veís**.', 'Accent regular **habláis, coméis, vivís**; ZERO on 1-syllable **vais, dais, sois, veis**!', ES.coral);
  const cT2 = mkTrap(2, 'Leaving infinitive (**Mi hermano jugar**) or **puedemos / quieréis / juegamos**.', 'Conjugate (**juega**) and keep **nosotros/vosotros** outside (**podemos, jugamos**)!', ES.lilac);
  const cT3 = mkTrap(3, '**Mi casa es en el centro**, **Soy cansado**, or **Soy trece años**.', 'Location & states → **está / Estoy cansado** · Age → **Tengo trece años**!', ES.teal);
  const cT4 = mkTrap(4, '**Levanto a las 7**, **Vamos a levantarse**, or **Me lavo mis dientes**.', 'Keep **me** (**Me levanto**), match pronoun (**levantarnos**), use **los dientes**!', ES.sky);
  const cT5 = mkTrap(5, 'No **¿**, **¿Donde vives?**, **¿Quién juegas con?**, or **porque** for “why?”.', 'Open **¿**, accent **¿Dónde?**, preposition first (**¿Con quién?**), **¿Por qué?** ≠ **porque**!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(introCard, at('intro') + 0.06, end('intro') + 0.2, 775, 365);
  d.pop(hookG, at('hooks') + 0.06, end('hooks') + 0.2, 775, 392);
  d.pop(cT1, at('t1') + 0.06, end('t1') + 0.2, 775, 365);
  d.pop(cT2, at('t2') + 0.06, end('t2') + 0.2, 775, 365);
  d.pop(cT3, at('t3') + 0.06, end('t3') + 0.2, 775, 365);
  d.pop(cT4, at('t4') + 0.06, end('t4') + 0.2, 775, 365);
  d.pop(cT5, at('t5') + 0.06, end('t5') + 0.25, 775, 345);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.14), 0.22, pop)));
    const stOn = t >= mid('t5', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t5', 0.45), 0.38, linear)); }
  };
});
