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
    '**SAVE YOURSELF SOME MARKS!**\n**3** memory hooks to lock in the rules\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 3 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -174, '3 MEMORY HOOKS FROM AYUDAR EN CASA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. Go, go, yo!', 'hago, pongo, tengo, salgo — -go in the yo form ONLY!', ES.lilac],
    ['2. Hay que vs tengo que', 'Hay que = house rule (never changes); tengo que = my job!', ES.teal],
    ['3. Small number + -nta', 'treinta, cuarenta, cincuenta… noventa (only veinte breaks it!)', ES.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -82 + i * 114);
    E('rect', { x: -322, y: -44, width: 644, height: 92, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -300, -8, hd, { size: 23, weight: 800, fill: col });
    T(r, -300, 24, bd, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 8 examMistakes */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, 'Writing **teno / tieno**, or changing outside the boot (**tienemos, riegamos**).', 'Always **tengo** (-go), and plain **tenemos, regamos** outside the boot!', ES.lilac);
  const cT2 = mkTrap(2, '**tengo lavar**, **tengo que lavo**, or thinking **no tengo que** = mustn’t.', '**tengo que lavar** (infinitive!) · **no tengo que** = don’t have to; mustn’t = **no debo**!', ES.gold);
  const cT3 = mkTrap(3, '**paseo el perro**, **hacer** for washing up, or mixing shopping verbs.', '**paseo al perro** · **lavo los platos** · **ir de compras** (fun) vs **hacer la compra** (food)!', ES.coral);
  const cT4 = mkTrap(4, '**veinte y cinco**, missing accents, or dropping **me** in **mis padres dan**.', 'One word **veinticinco** · accents: **veintidós, veintitrés, veintiséis, dólares** · **me dan**!', ES.sky);
  const cT5 = mkTrap(5, '**me gustan cocinar y planchar**, **planchar es aburrida**, or **hace nada**.', 'Singular **me gusta** · masculine **aburrido** · double negative **no hace nada / no plancho nunca**!', ES.teal);
  const cT6 = mkTrap(6, 'Dropping **a** (**voy lavar**) or conjugating after **voy a** (**voy a hago**).', 'Always **ir + a + infinitive**: **voy a lavar**, **voy a hacer la cama**!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.22), 0.24, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
