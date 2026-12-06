/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   All 5 Memory Hooks from guide.ts + 6 numbered Exam Trap cards covering all 9
   examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**5** memory hooks to lock in every rule\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 680, size: 28, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -196, '5 MEMORY HOOKS FROM LOS DEPORTES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. Jugar or hacer?', 'Ball or shuttle? Then you jugar. Anything else? Hacer it.', ES.good],
    ['2. The boot', 'Nosotros and vosotros don’t fit in the boot (jugamos, jugáis).', ES.lilac],
    ['3. -ción gender', 'Every -ción is a lady: LA natación, LA equitación (+ accent ó!).', ES.coral],
    ['4. Nunca sandwich', 'NO + verb + NUNCA (No juego nunca al golf.)', ES.sky],
    ['5. Immediate future', 'VOY A = I’m on my way to… (conjugate ir, keep infinitive!)', ES.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -134 + i * 78);
    E('rect', { x: -322, y: -31, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -302, -4, hd, { size: 20, weight: 800, fill: col });
    T(r, -302, 21, bd, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 9 examMistakes */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**Juego fútbol**, **a el**, **Juego natación**, **jugo**, **juegamos**.', '**Juego al fútbol** (a+el=al) · **Hago natación** · **jugamos** outside boot!', ES.good);
  const cT2 = mkTrap(2, 'Writing **hazo / haco** or dropping **vosotros** accents (**jugais**).', 'Irregular **yo hago** · Keep accents: **jugáis, hacéis, practicáis**!', ES.lilac);
  const cT3 = mkTrap(3, 'Missing sport accents (**futbol, natacion, badminton**) or **dos vezes**.', 'Keep **fútbol, bádminton, kárate, esquí, natación, equitación** · **dos veces** (z→c)!', ES.coral);
  const cT4 = mkTrap(4, '**En los lunes**, capital **el Sábado**, or **Juego nunca** without **no**.', 'No **en** (**Los lunes**), lowercase (**el sábado**), **Nunca juego / No juego nunca**!', ES.sky);
  const cT5 = mkTrap(5, '**Me gusta tenis**, **Me gusta los deportes**, **agotador**, **por que**.', '**Me gusta el tenis** · **Me gustan los deportes** · **agotadora** · one-word **porque**!', ES.teal);
  const cT6 = mkTrap(6, '**Voy a juego al tenis** or using present tense when asked for the future.', 'Keep infinitive: **Voy a jugar al tenis** · Use **ir + a + inf.** for plans!', ES.gold);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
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
    hRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.14), 0.22, pop)));
    const stOn = t >= mid('t6', 0.45);
    op(readyStamp, stOn ? 1 : 0);
    if (stOn) { tr(readyStamp, 775, 570); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
