/* Scene 2: Telling the time: ¿A qué hora…? (time).
   Showpiece: Custom animated SVG Spanish Clock Dial split into ADD ON (y — teal right half)
   and TAKE OFF (menos — coral left half) with live moving hands sweeping through
   3:15 (y cuarto) → 3:30 (y media) → 3:45 (Son las cuatro menos cuarto) → 12:55 (Es la una menos cinco),
   plus Es la una vs Son las dos, ¿Qué hora es? vs ¿A qué hora…?, de vs por + Canarias,
   24-hour Spanish departure board, and worked examples. */
scene('time', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol');

  /* 1. Discovery + One is Lonely ('discovery' & 'lonely') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'ONE IS LONELY: ES LA UNA vs SON LAS…', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tRows = [
    ['1:00', 'Es la una.', 'SINGULAR (1 hour = la hora!)', ES.gold],
    ['2:00', 'Son las dos.', 'PLURAL (2–12 hours = las horas!)', ES.sky],
    ['3:15', 'Son las tres y cuarto.', '3 + a quarter', ES.teal],
    ['3:45', 'Son las cuatro menos cuarto.', '4 minus a quarter!', ES.coral],
  ].map(([dig, sp, note, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 78);
    E('rect', { x: -322, y: -30, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, 7, dig, { size: 22, weight: 800, fill: col });
    T(r, -210, 7, sp, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(r, 304, 7, note, { size: 16, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const lonelyFoot = G(discG); tr(lonelyFoot, 0, 186);
  E('rect', { x: -322, y: -28, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, lonelyFoot);
  T(lonelyFoot, 0, 7, 'Hidden noun: **la (hora) una** → **es**  ·  **las (horas) dos… doce** → **son**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Showpiece: Animated Spanish Clock Dial ('past' & 'to') */
  const clkG = G(d.fg);
  E('rect', { x: -358, y: -245, width: 716, height: 490, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, clkG);
  T(clkG, 0, -202, 'ADD ON (y)  ·  THEN TAKE OFF (menos)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const dial = G(clkG); tr(dial, 0, -14);
  const R = 120;
  // Right half (ADD ON: y) and Left half (TAKE OFF: menos)
  const rightArc = E('path', { d: `M0,${-R} A${R},${R} 0 0 1 0,${R} Z`, fill: 'rgba(46,196,182,0.28)' }, dial);
  const leftArc  = E('path', { d: `M0,${R} A${R},${R} 0 0 1 0,${-R} Z`, fill: 'rgba(255,107,107,0.28)' }, dial);
  E('circle', { cx: 0, cy: 0, r: R, fill: 'none', stroke: '#F8FAFC', 'stroke-width': 5 }, dial);
  E('line', { x1: 0, y1: -R, x2: 0, y2: R, stroke: 'rgba(255,255,255,0.28)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, dial);

  for (let k = 1; k <= 12; k++) {
    const a = (k / 12) * TAU - Math.PI / 2;
    const r0 = k % 3 === 0 ? R - 15 : R - 9;
    E('line', { x1: Math.cos(a) * r0, y1: Math.sin(a) * r0, x2: Math.cos(a) * (R - 2), y2: Math.sin(a) * (R - 2), stroke: '#FFFFFF', 'stroke-width': k % 3 === 0 ? 4 : 2 }, dial);
    const nr = R - 28;
    T(dial, Math.cos(a) * nr, Math.sin(a) * nr + 7, String(k), { size: k % 3 === 0 ? 21 : 16, weight: 800, anchor: 'middle', fill: k % 3 === 0 ? '#FFE45C' : '#CBD5E1' });
  }

  // Dial callout tags around the clock
  T(dial, 0, -R - 14, 'en punto', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dial, R + 16, -62, '+ y cinco / y diez', { size: 16, weight: 700, fill: '#5EEAD4', font: FB });
  T(dial, R + 16, 6, '+ y cuarto (15)', { size: 20, weight: 800, fill: '#2EC4B6' });
  T(dial, R + 16, 70, '+ y veinte', { size: 16, weight: 700, fill: '#5EEAD4', font: FB });
  T(dial, 0, R + 28, 'y media (30)', { size: 21, weight: 800, anchor: 'middle', fill: '#2EC4B6' });
  T(dial, -R - 16, -62, '− menos diez / cinco', { size: 16, weight: 700, anchor: 'end', fill: '#FCA5A5', font: FB });
  T(dial, -R - 16, 6, '− menos cuarto (45)', { size: 19, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(dial, -R - 16, 70, '− menos veinticinco', { size: 16, weight: 700, anchor: 'end', fill: '#FCA5A5', font: FB });

  // Animated clock hands
  const hrHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -60, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, dial);
  const minHand = E('line', { x1: 0, y1: 0, x2: 0, y2: -94, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, dial);
  E('circle', { cx: 0, cy: 0, r: 8, fill: ES.gold, stroke: '#121324', 'stroke-width': 2.5 }, dial);

  // Live digital + Spanish readout bar at bottom of clock card
  E('rect', { x: -330, y: 162, width: 660, height: 64, rx: 14, fill: '#1E224A', stroke: ES.gold, 'stroke-width': 3 }, clkG);
  const clkDig = T(clkG, -304, 203, '3:15', { size: 28, weight: 800, fill: '#FFE45C' });
  const clkSp = T(clkG, -196, 203, 'Son las tres y cuarto.', { size: 24, weight: 800, fill: '#FFFFFF' });

  /* 3. Two Questions Compare ('questions') */
  const qCmp = esCompare(d.fg,
    { title: '¿QUÉ HORA ES?', col: ES.sky, body: 'What time is it **now**?\n\n**Es la una.** (1:00)\n**Son las siete.** (7:00)\n**Son las siete y diez.**\n**¡Llego tarde!**' },
    { title: '¿A QUÉ HORA…?', col: ES.gold, body: '**At** what time…?\n\n**A la una.** (at 1:00)\n**A las siete.** (at 7:00)\n**¿A qué hora te levantas?**\n**Me levanto a las siete.**' },
    { w: 725 });

  /* 4. Time of Day: de vs por + Canarias ('dayparts') */
  const dayCard = esCard(d.fg,
    '**CLOCK TIME → DE**  vs  **NO CLOCK TIME → POR**\n• **a las siete de la mañana** (early morning → lunch)\n• **a las cinco de la tarde** (Spain: until ~8 or 9 p.m.!)\n• **a las once de la noche** (late evening & night)\n• No clock time: **Me ducho por la mañana.**\n• Canary Islands (−1 hr): **Son las ocho, las siete en Canarias.**',
    { w: 710, size: 22, tab: 'DE vs POR · TIME OF DAY', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 5. 24-Hour Spanish Departure Board ('clock24') */
  const brdG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: '#0D1326', stroke: ES.gold, 'stroke-width': 4 }, brdG);
  E('rect', { x: -335, y: -215, width: 670, height: 50, rx: 12, fill: '#1E3A8A' }, brdG);
  T(brdG, 0, -181, 'SALIDAS · 24-HOUR TIMETABLE (PLAIN NUMBERS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trains = [
    ['13:15', 'las trece quince', 'la una y cuarto de la tarde'],
    ['16:30', 'las dieciséis treinta', 'las cuatro y media de la tarde'],
    ['19:45', 'las diecinueve cuarenta y cinco', 'las ocho menos cuarto de la tarde'],
    ['22:10', 'las veintidós diez', 'las diez y diez de la noche'],
  ].map(([tm, rd, ev], i) => {
    const r = G(brdG); tr(r, 0, -112 + i * 74);
    E('rect', { x: -332, y: -29, width: 664, height: 60, rx: 10, fill: '#172042', stroke: '#3B82F6', 'stroke-width': 2 }, r);
    T(r, -314, 7, tm, { size: 22, weight: 800, fill: '#FACC15' });
    T(r, -230, -2, rd, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, -230, 21, 'everyday: ' + ev, { size: 15, weight: 700, fill: '#93C5FD', font: FB });
    return r;
  });
  const accBar = G(brdG); tr(accBar, 0, 186);
  E('rect', { x: -332, y: -26, width: 664, height: 52, rx: 10, fill: 'rgba(255,107,107,0.18)', stroke: ES.coral, 'stroke-width': 2.5 }, accBar);
  T(accBar, 0, 7, 'No **y cuarto** or **menos** on 24h boards! Mind accents: **dieciséis**, **veintidós**.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 6. Worked Times ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED CLOCK TIMES — CHECK EVERY RULE**\n• 9:40 (past half → 10 − 20) → **Son las diez menos veinte.**\n• 6:45 (past half → 7 − 15) → **Son las siete menos cuarto.**\n• **¿A qué hora te acuestas?** (10:30 p.m.):\n**Me acuesto a las diez y media de la noche.**\n• Train 16:50 → **las dieciséis cincuenta** = **las cinco menos diez de la tarde**.',
    { w: 715, size: 22, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('lonely') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('past') - 0.05, { set: 'stage', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('to') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('questions') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('dayparts') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('clock24') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('lonely') + 0.2, 775, 385);
  d.pop(clkG, at('past') + 0.06, end('to') + 0.2, 775, 390);
  d.pop(qCmp, at('questions') + 0.06, end('questions') + 0.2, 780, 380);
  d.pop(dayCard, at('dayparts') + 0.06, end('dayparts') + 0.2, 775, 375);
  d.pop(brdG, at('clock24') + 0.06, end('clock24') + 0.2, 775, 385);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    tRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    op(lonelyFoot, P(t, at('lonely') + 0.12, 0.25, pop));

    // Animate clock hands smoothly across 'past' and 'to'
    if (t >= at('past') - 0.1 && t <= end('to') + 0.3) {
      let hr = 3, mn = 15, dig = '3:15', sp = 'Son las tres y cuarto.';
      const inTo = t >= at('to') - 0.05;
      rightArc.setAttribute('opacity', inTo ? '0.18' : '1');
      leftArc.setAttribute('opacity', inTo ? '1' : '0.18');
      if (!inTo) {
        const p = P(t, mid('past', 0.45), 0.7, ease);
        mn = lerp(15, 30, p); hr = 3 + mn / 60;
        if (t >= mid('past', 0.50)) { dig = '3:30'; sp = 'Son las tres y media.'; }
        if (t >= mid('past', 0.80)) { dig = '12:00'; sp = 'Es mediodía / Es medianoche.'; mn = 0; hr = 12; }
      } else {
        const p1 = P(t, mid('to', 0.28), 0.65, ease);
        const p2 = P(t, mid('to', 0.72), 0.65, ease);
        if (t < mid('to', 0.68)) {
          mn = lerp(35, 45, p1); hr = 3 + mn / 60;
          dig = t < mid('to', 0.34) ? '3:35' : '3:45';
          sp = t < mid('to', 0.34) ? 'Son las cuatro menos veinticinco.' : 'Son las cuatro menos cuarto.';
        } else {
          mn = lerp(45, 55, p2); hr = lerp(3.75, 12.917, p2);
          dig = '12:55'; sp = 'Es la una menos cinco.';
        }
      }
      hrHand.setAttribute('transform', `rotate(${((hr % 12) * 30).toFixed(1)})`);
      minHand.setAttribute('transform', `rotate(${(mn * 6).toFixed(1)})`);
      setText(clkDig, dig);
      setText(clkSp, sp);
    }

    trains.forEach((r, i) => op(r, P(t, mid('clock24', 0.08 + i * 0.18), 0.22, pop)));
    op(accBar, P(t, mid('clock24', 0.78), 0.25, pop));
  };
});
