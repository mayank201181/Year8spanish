/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks from guide.ts + 6 numbered Exam Trap cards covering all 9
   examMistakes + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('tilde'); d.who('verbo'); d.who('sam');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** memory hooks to lock in **En mi ciudad**\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 685, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -184, '4 MEMORY HOOKS FROM EN MI CIUDAD', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. derecha vs izquierda', 'Derecha = direct = right (but todo derecho = straight on!)', ES.sky],
    ['2. a + el = al · de + el = del', 'Only EL gets squashed! (la, los, las never squash!)', ES.gold],
    ['3. librería vs biblioteca', 'Buy a libro at the librería; borrow at the Bibl-ioteca!', ES.coral],
    ['4. usted commands', 'Polite = opposite vowel! (-ar → -e: tome; -er/-ir → -a: siga)', ES.lilac],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -110 + i * 92);
    E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -4, hd, { size: 22, weight: 800, fill: col });
    T(r, -302, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 9 examMistakes */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**comercial centro** or calling a library **la librería**.', 'Adjective AFTER (**centro comercial**); library = **la biblioteca**!', ES.coral);
  const cT2 = mkTrap(2, 'Missing accents (**estacion, autobus**) or adding them in plurals.', 'Keep singular accents (**estación, autobús**); DROP in **estaciones, autobuses**!', ES.gold);
  const cT3 = mkTrap(3, '**han muchas tiendas**, **muy tiendas**, or **no hay un cine**.', '**Hay** never changes · **muchas tiendas** · Drop article: **No hay cine**!', ES.lilac);
  const cT4 = mkTrap(4, '**a el / de el** or forgetting **de** (**cerca la playa**).', 'Squash **al / del** · Keep **de** before a place: **cerca de la playa**!', ES.sky);
  const cT5 = mkTrap(5, '**la playa es cerca** or **está cinco minutos**.', 'Location → **está cerca** · Distance needs **a**: **está a cinco minutos a pie**!', ES.teal);
  const cT6 = mkTrap(6, '**todo derecho** for right, **la primero calle**, or **se puede nada**.', '**a la derecha** (right) · **la primera calle** · Infinitive: **se puede nadar**!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.16), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
