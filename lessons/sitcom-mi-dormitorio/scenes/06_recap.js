/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   All 4 Memory Hooks from guide.ts + 6 numbered Exam Trap cards covering all 9
   examMistakes + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('tilde'); d.who('verbo'); d.who('sam');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** memory hooks straight from Mi dormitorio\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 685, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -190, '4 MEMORY HOOKS FROM MI DORMITORIO', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. hay = “eye”', 'First lay eyes on it → hay; say where it is → está / están!', ES.teal],
    ['2. Location = estar', 'How you feel and where you are — that is when you use estar!', ES.lilac],
    ['3. del is a deal', 'Two words for the price of one: de + el = del (de la stays!)', ES.gold],
    ['4. Colour agreement', 'Ends in -o, 4 forms to show; if not, add -s or -es and go!', ES.coral],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -112 + i * 92);
    E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -306, -4, hd, { size: 22, weight: 800, fill: col });
    T(r, -306, 24, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 9 examMistakes */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**el televisión**, **ordenadors / pareds**, or **televisiónes / marrónes**.', '**la televisión** · consonant + **-es** · DROP plural accents (**televisiones, marrones**; keep **pósteres**)!', ES.coral);
  const cT2 = mkTrap(2, '**Mi móvil es debajo de la cama** or **Las sillas está…**', 'Location ALWAYS uses **estar**: **está** (one) / **están** (plural)!', ES.lilac);
  const cT3 = mkTrap(3, '**Hay el armario**, plural **hay**, or **No hay una televisión**.', '**Hay un armario** (NEVER **el/la**) · Drop article after **no hay**: **No hay televisión**!', ES.teal);
  const cT4 = mkTrap(4, '**encima de el escritorio** or **entre de la cama y la mesa**.', 'Merge **de + el = del** (**encima del escritorio**) · NO **de** after **entre**!', ES.gold);
  const cT5 = mkTrap(5, '**una roja alfombra** or **las cortinas rojos**.', 'Noun FIRST (**una alfombra roja**) · Match gender & plural (**las cortinas rojas**)!', ES.sky);
  const cT6 = mkTrap(6, '**mi libros**, **mi cortinas azul**, or **mí dormitorio / tú armario**.', 'Plural possessives (**mis libros, mis cortinas azules**) · NO accent on **mi / tu**!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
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
