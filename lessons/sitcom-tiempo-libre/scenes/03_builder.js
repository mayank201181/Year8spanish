/* Scene 3: Describing what you do: who, where, when (builder).
   Showpiece: Custom SVG 5-Carriage Sentence-Builder Train on rails!
   Covers 5-chunk discovery, animated 5-carriage train (Los sábados + juego al tenis +
   en el parque + con mi hermano + porque es divertido), ¿Con quién? (solo/sola, conmigo/contigo),
   ¿Dónde? (7 places, en casa no article), ¿Cuándo? (LOS = LOtS of Saturdays vs el sábado,
   time phrases & frequency), connectives (y, pero, también, además, porque), and worked examples. */
scene('builder', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('sol'); d.who('tilde'); d.who('verbo'); d.who('sam');

  /* 1. Discovery: 5 chunks snapping into one sentence ('discovery') */
  const discCard = esCard(d.fg,
    '**SNAP FIVE CHUNKS INTO ONE SENTENCE:**\n**Los domingos** · **voy de compras** · **en el centro comercial**\n**con mi prima** · **porque es divertido.**\n\nSpanish word order is flexible — yet this frame ALWAYS works:\n**WHEN → WHAT → WHERE → WHO WITH → OPINION**',
    { w: 710, size: 23, tab: 'THE 5-PART FRAME', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 2. Showpiece: Custom SVG 5-Carriage Sentence-Builder Train ('train') */
  const trainG = G(d.fg);
  E('rect', { x: -362, y: -236, width: 724, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, trainG);
  T(trainG, 0, -190, 'THE 5-CARRIAGE SENTENCE-BUILDER TRAIN', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Rails
  E('rect', { x: -336, y: 58, width: 672, height: 8, rx: 4, fill: '#94A3B8' }, trainG);
  for (let x = -320; x <= 320; x += 40) {
    E('rect', { x: x - 4, y: 66, width: 8, height: 12, rx: 2, fill: '#64748B' }, trainG);
  }

  // Coupling bars between 5 carriages
  for (let i = 0; i < 4; i++) {
    const cx = -205 + i * 134;
    E('rect', { x: cx, y: 4, width: 14, height: 8, rx: 3, fill: '#CBD5E1' }, trainG);
  }

  const cars = [
    ['¿Cuándo?', 'Los', 'sábados', '#C7D2FE', '#4F46E5'],
    ['¿Qué?', 'juego', 'al tenis', '#FDE68A', '#D97706'],
    ['¿Dónde?', 'en el', 'parque', '#BBF7D0', '#16A34A'],
    ['¿Con quién?', 'con mi', 'hermano', '#FECACA', '#DC2626'],
    ['Opinión', 'porque es', 'divertido', '#BAE6FD', '#0284C7'],
  ].map(([q, l1, l2, fill, bd], i) => {
    const cx = -268 + i * 134;
    const c = G(trainG); tr(c, cx, 0);
    // Question pill above carriage
    E('rect', { x: -58, y: -136, width: 116, height: 34, rx: 10, fill: bd }, c);
    T(c, 0, -113, q, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    // Little steam funnel on engine (carriage 0)
    if (i === 0) {
      E('rect', { x: -42, y: -96, width: 18, height: 22, rx: 4, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, c);
      E('circle', { cx: -33, cy: -108, r: 8, fill: 'rgba(255,255,255,0.45)' }, c);
    }
    // Carriage body
    E('rect', { x: -60, y: -76, width: 120, height: 116, rx: 14, fill, stroke: bd, 'stroke-width': 3.5 }, c);
    T(c, 0, -24, l1, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(c, 0, 8, l2, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    // Two wheels
    const w1 = G(c); tr(w1, -32, 48);
    E('circle', { r: 12, fill: '#1E293B', stroke: '#E2E8F0', 'stroke-width': 3 }, w1);
    E('line', { x1: -8, y1: 0, x2: 8, y2: 0, stroke: '#FFE45C', 'stroke-width': 2.5 }, w1);
    const w2 = G(c); tr(w2, 32, 48);
    E('circle', { r: 12, fill: '#1E293B', stroke: '#E2E8F0', 'stroke-width': 3 }, w2);
    E('line', { x1: -8, y1: 0, x2: 8, y2: 0, stroke: '#FFE45C', 'stroke-width': 2.5 }, w2);
    return { c, w1, w2 };
  });

  const trFoot = G(trainG); tr(trFoot, 0, 146);
  E('rect', { x: -332, y: -42, width: 664, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, trFoot);
  T(trFoot, 0, -8, '“On Saturdays I play tennis in the park with my brother because it’s fun.”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trFoot, 0, 24, 'Start with the time phrase — finish with your **porque…** opinion!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });

  /* 3. ¿Con quién? ('who') */
  const whoCmp = esCompare(d.fg,
    { title: 'WHO WITH + SOLO / SOLA', col: ES.sky, body: '**con mi hermano / hermana**\n**con mis amigos / padres**\n\nAlone agrees with YOU:\nPablo: **Escucho música solo.**\nLucía: **Leo sola en mi dormitorio.**\n(Put **solo/sola** AFTER the verb!)' },
    { title: 'SPECIAL LATIN FOSSILS', col: ES.coral, body: 'Never say “con mí” or “con ti”!\n\ncon + mí = **conmigo**\n(with me)\n\ncon + ti = **contigo**\n(with you)\n**¿Vienes conmigo?**' },
    { w: 730 });

  /* 4. ¿Dónde? 7-Place Grid ('where') */
  const whereG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, whereG);
  T(whereG, 0, -190, '¿DÓNDE? — SEVEN HANDY PLACES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const places = [
    ['en casa ★', 'at home (NO article!)', ES.gold, -165, -110],
    ['en mi dormitorio', 'in my bedroom', ES.sky, 165, -110],
    ['en el parque', 'in the park', ES.teal, -165, -18],
    ['en el centro comercial', 'at the shopping mall', ES.lilac, 165, -18],
    ['en el polideportivo', 'at the sports centre', ES.coral, -165, 74],
    ['en la playa', 'at the beach', ES.sky, 165, 74],
    ['en el centro', 'in the town centre', ES.teal, 0, 166],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(whereG); tr(b, cx, cy);
    const bw = cx === 0 ? 420 : 308;
    E('rect', { x: -bw / 2, y: -36, width: bw, height: 74, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -4, sp, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 23, en, { size: 17, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });

  /* 5. ¿Cuándo? Time & Frequency ('when') */
  const whenG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, whenG);
  T(whenG, 0, -198, '¿CUÁNDO? — TIME & FREQUENCY PHRASES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tRows = [
    ['después del colegio', 'after school (de + el = del)', ES.sky],
    ['por la mañana / por la tarde / por la noche', 'in the morning / afternoon / at night', ES.teal],
    ['los fines de semana · todos los días', 'at weekends · every day', ES.lilac],
    ['una vez / dos veces a la semana', 'once / twice a week', ES.sky],
    ['siempre · a menudo · a veces · nunca', 'always · often · sometimes · never', ES.coral],
  ].map(([sp, en, col], i) => {
    const r = G(whenG); tr(r, 0, -138 + i * 64);
    E('rect', { x: -324, y: -28, width: 648, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -4, sp, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(r, -304, 19, en, { size: 15, weight: 700, fill: col, font: FB });
    return r;
  });
  const satHook = G(whenG); tr(satHook, 0, 192);
  E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 3 }, satHook);
  T(satHook, 0, -2, 'HOOK: **LOS = LOtS of Saturdays** (**los sábados** = every Saturday!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(satHook, 0, 22, '**el sábado** (singular) = just THIS Saturday (one time)!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* 6. Connectives Formula + Model ('connectives') */
  const connG = G(d.fg);
  const connForm = esFormula(connG, 'GLUE WORDS (CONNECTIVES)', [
    { role: 'AND', text: 'y', sub: 'adds idea', col: ES.sky },
    { role: 'BUT', text: 'pero', sub: 'contrasts', col: ES.coral },
    { role: 'ALSO', text: 'también', sub: 'adds too', col: ES.teal },
    { role: 'MORE', text: 'además', sub: 'what’s more', col: ES.gold },
    { role: 'BECAUSE', text: 'porque', sub: 'opinion!', col: ES.lilac },
  ], { w: 720, stroke: ES.gold });
  tr(connForm, 0, -110);
  const modelBox = esCard(connG,
    '**YEAR 8 MODEL PARAGRAPH:**\n**Después del colegio** veo la tele en casa, **pero** los fines de semana salgo con mis amigos. **Además**, a veces voy de compras con mi madre.',
    { w: 720, size: 22, stroke: ES.teal, boldFill: '#FFE45C' });
  tr(modelBox, 0, 118);

  /* 7. Worked Examples ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED SENTENCE BUILDS:**\n5-part: **Después del colegio juego a los videojuegos en casa con mi hermano porque es divertido.**\n\nHabit (every Saturday): **Los sábados voy de compras con mi madre.**\nLucía alone: **Leo sola en mi dormitorio.**',
    { w: 705, size: 23, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('train') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('who') - 0.05, { conf: 'tilde', cast: { tilde: { x: 250, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('where') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('when') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('connectives') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(trainG, at('train') + 0.06, end('train') + 0.2, 778, 390);
  d.pop(whoCmp, at('who') + 0.06, end('who') + 0.2, 780, 380);
  d.pop(whereG, at('where') + 0.06, end('where') + 0.2, 775, 390);
  d.pop(whenG, at('when') + 0.06, end('when') + 0.2, 775, 390);
  d.pop(connG, at('connectives') + 0.06, end('connectives') + 0.2, 775, 395);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const spin = S.reduce ? 0 : (t * 95) % 360;
    cars.forEach(({ c, w1, w2 }, i) => {
      const p = P(t, mid('train', 0.08 + i * 0.14), 0.28, pop);
      op(c, clamp(p * 2.5));
      tr(c, -268 + i * 134, lerp(18, 0, p));
      tr(w1, -32, 48, 1, spin);
      tr(w2, 32, 48, 1, spin);
    });
    op(trFoot, P(t, mid('train', 0.72), 0.25, pop));
    places.forEach((b, i) => op(b, P(t, mid('where', 0.05 + i * 0.10), 0.22, pop)));
    tRows.forEach((r, i) => op(r, P(t, mid('when', 0.04 + i * 0.10), 0.22, pop)));
    op(satHook, P(t, mid('when', 0.62), 0.25, pop));
  };
});
