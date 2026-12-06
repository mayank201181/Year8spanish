/* Scene 6: Recap & Exam Traps ("Save yourself some marks", short: "★").
   4 Memory Hooks straight from guide.ts + 6 numbered Exam Trap cards covering all 8
   examMistakes & misconceptions + ¡EXAM READY! stamp. */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('cruz'); d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('sam');

  const introCard = esCard(d.fg,
    '**SAVE YOURSELF SOME MARKS!**\n**4** memory hooks to lock in every weather rule\n**6** classic Year 8 exam traps to dodge every time!',
    { w: 685, size: 27, tab: 'RECAP · ★', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 4 Memory Hooks Stack ('hooks') */
  const hookG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, hookG);
  T(hookG, 0, -184, '4 MEMORY HOOKS FROM EL TIEMPO', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hRows = [
    ['1. Which weather verb?', 'Feel it (hace) · See it (está) · It’s there (hay) · It falls (llueve / nieva)', ES.sky],
    ['2. mucho or muy?',       'Mucho = things (calor, frío, viento) · Muy = adjectives (nublado, buen)', ES.teal],
    ['3. Compass points',      'W is for… O! (oeste = west · N, E, S, O around the compass)', ES.gold],
    ['4. Past accents',        'No hats: hizo, estuvo, hubo (0 accents) · Hats: llovió, nevó (on ó!)', ES.coral],
  ].map(([hd, bd, col], i) => {
    const r = G(hookG); tr(r, 0, -110 + i * 92);
    E('rect', { x: -324, y: -36, width: 648, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -5, hd, { size: 21, weight: 800, fill: col });
    T(r, -304, 24, bd, { size: 16, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* 6 Exam Trap Cards covering all 8 examMistakes + misconceptions */
  const mkTrap = (num, wrong, fix, col) => esCard(d.fg,
    `**AVOID:** ${wrong}\n**FIX:** ${fix}`,
    { w: 700, size: 24, tab: 'EXAM TRAP ' + num, tabCol: '#DC2626', stroke: col || ES.gold, boldFill: '#FFE45C' });

  const cT1 = mkTrap(1, '**Hace muy calor**, **Es frío hoy**, **Estoy calor**, or **Hace nublado**.', '**Hace mucho calor**, **Hoy hace frío**, **Tengo calor**, and **Está nublado**!', ES.gold);
  const cT2 = mkTrap(2, 'Capital months (**En Enero** ✗) or **Madrid es en el centro** ✗.', 'Lowercase **En enero hace frío** · Location = **estar** (**Madrid está en el centro**)!', ES.coral);
  const cT3 = mkTrap(3, '**W** for west, **veintiuno grados**, or dropping number accents.', '**O** (**el oeste**), **veintiún grados**, & **dieciséis, veintidós, veintitrés, veintiséis**!', ES.sky);
  const cT4 = mkTrap(4, 'Forgetting stem changes (**llove / neva** ✗) or mixing **si** and **sí**.', '**llueve** (o→ue), **nieva** (e→ie) · **si** = if (no accent) vs **sí** = yes!', ES.lilac);
  const cT5 = mkTrap(5, '**Mañana van a llover** ✗ or **va a llueve** ✗.', 'ALWAYS singular **va** + infinitive: **va a llover, va a hacer sol, va a haber tormenta**!', ES.teal);
  const cT6 = mkTrap(6, '**Ayer hace sol** ✗, **llovio / nevo** ✗, or **hizó** ✗.', 'Follow signposts (**Ayer hizo sol**): **llovió / nevó** WEAR hats; **hizo, estuvo, hubo** wear NONE!', ES.good);

  const readyStamp = esStamp(d.fg, '¡EXAM READY!', '#22C55E');

  /* Shots */
  d.shot(0, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { set: 'stage', cast: { tilde: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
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
    if (stOn) { tr(readyStamp, 775, 575); readyStamp.set(P(t, mid('t6', 0.45), 0.38, linear)); }
  };
});
