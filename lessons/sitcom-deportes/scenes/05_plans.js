/* Scene 5: Sport plans: este fin de semana voy a… (plans).
   Showpieces: Custom SVG Present Habit vs Immediate Future Plan Timeline (straight from
   guide.ts), ir + a + infinitive verb table, Future Time Phrases + Sierra Nevada strip,
   side-by-side querer (e→ie) & poder (o→ue) boot verbs, Phone-Chat Invitation & Replies,
   quedar meeting details, and worked examples. */
scene('plans', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('verbo'); d.who('sol'); d.who('tilde'); d.who('cruz');

  /* 1. SHOWPIECE: Custom SVG Present Habit vs Immediate Future Timeline ('discovery') */
  const timeG = G(d.fg);
  E('rect', { x: -358, y: -235, width: 716, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -190, 'ROUTINE (PRESENTE) vs PLAN (IR + A + INFINITIVO)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pair cards at top
  E('rect', { x: -326, y: -158, width: 304, height: 100, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, timeG);
  T(timeG, -174, -126, 'PRESENTE: A HABIT', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(timeG, -174, -98, 'Juego al tenis.', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(timeG, -174, -72, 'Hacemos natación.', { size: 20, weight: 800, anchor: 'middle', fill: '#E0F2FE' });

  E('rect', { x: 22, y: -158, width: 304, height: 100, rx: 14, fill: '#14532D', stroke: '#4ADE80', 'stroke-width': 2.5 }, timeG);
  T(timeG, 174, -126, 'FUTURO: IR + A + INFINITIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(timeG, 174, -98, '**Voy a** jugar al tenis.', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(timeG, 174, -72, '**Vamos a** hacer natación.', { size: 20, weight: 800, anchor: 'middle', fill: '#DCFCE7', boldFill: '#FFE45C' });

  // Timeline axis
  E('line', { x1: -316, y1: 28, x2: 302, y2: 28, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, timeG);
  E('polygon', { points: '298,18 320,28 298,38', fill: '#94A3B8' }, timeG);

  // Repeated habit dots before hoy
  const habitDots = [-260, -206, -152, -98].map(dx =>
    E('circle', { cx: dx, cy: 28, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, timeG));
  T(timeG, -179, 68, 'Many dots = routine', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(timeG, -179, 92, 'Los sábados juego al fútbol.', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Vertical "hoy" bar
  E('line', { x1: 0, y1: -4, x2: 0, y2: 60, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, timeG);
  T(timeG, 0, 88, 'HOY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Single glowing plan dot after hoy
  const planDot = G(timeG); tr(planDot, 178, 28);
  E('circle', { r: 28, fill: glow('#4ADE80') }, planDot);
  E('circle', { r: 12, fill: '#4ADE80', stroke: '#FFFFFF', 'stroke-width': 3 }, planDot);
  T(timeG, 178, 68, 'One dot = a future plan', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(timeG, 178, 92, 'El sábado que viene voy a jugar.', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Hook ribbon
  E('rect', { x: -326, y: 146, width: 652, height: 54, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: ES.gold, 'stroke-width': 2.5 }, timeG);
  T(timeG, 0, 180, 'HOOK: **VOY A = I’m on my way to…** (conjugate **ir**, keep infinitive!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. IR + A + INFINITIVE Table ('ir') */
  const irG = G(d.fg);
  const irTbl = esVerbTable(irG, 'IMMEDIATE FUTURE: IR + A + INFINITIVE', [
    { pronoun: 'yo (I’m going to…)', form: 'voy a jugar al tenis', boot: true },
    { pronoun: 'tú (you’re going to…)', form: 'vas a hacer natación' },
    { pronoun: 'él / ella (is going to…)', form: 'va a montar en bici' },
    { pronoun: 'nosotros (we’re going to…)', form: 'vamos a hacer vela', boot: true },
    { pronoun: 'vosotros (you all…)', form: 'vais a jugar al pádel' },
    { pronoun: 'ellos / ellas (they’re…)', form: 'van a esquiar' },
  ], { w: 706, stroke: ES.lilac });
  tr(irTbl, 0, -34);
  const irNote = G(irG); tr(irNote, 0, 198);
  E('rect', { x: -353, y: -32, width: 706, height: 64, rx: 14, fill: 'rgba(20,22,48,0.96)', stroke: ES.coral, 'stroke-width': 3 }, irNote);
  T(irNote, 0, -4, 'Negative (**no** BEFORE **ir**): **No voy a jugar al rugby.**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(irNote, 0, 20, 'Place + action: **Voy a la piscina.** → **Voy a ir a la piscina.**', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#7DD3FC', font: FB });

  /* 3. Future Time Phrases + Contrast + Sierra Nevada ('time') */
  const futG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, futG);
  T(futG, 0, -190, 'FUTURE TIME PHRASES + TWO-TENSE CONTRAST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fChips = [
    ['esta tarde', 'this afternoon', -216, -124],
    ['mañana', 'tomorrow', 0, -124],
    ['este fin de semana', 'this weekend', 216, -124],
    ['el sábado que viene', 'next Saturday', -216, -48],
    ['la semana que viene', 'next week', 0, -48],
    ['en las vacaciones', 'in the holidays', 216, -48],
  ].map(([sp, en, cx, cy]) => {
    const b = G(futG); tr(b, cx, cy);
    E('rect', { x: -102, y: -30, width: 204, height: 60, rx: 12, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 2.5 }, b);
    T(b, 0, -3, sp, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 20, en, { size: 14, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
    return b;
  });
  const conBox = G(futG); tr(conBox, 0, 62);
  E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: ES.good, 'stroke-width': 3 }, conBox);
  T(conBox, 0, -12, 'TOP-MARK PRESENT + FUTURE CONTRAST:', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(conBox, 0, 18, '**Normalmente juego al fútbol, pero el sábado que viene voy a hacer vela en Valencia.**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const snBox = G(futG); tr(snBox, 0, 168);
  E('rect', { x: -322, y: -36, width: 644, height: 72, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: ES.gold, 'stroke-width': 2.5 }, snBox);
  T(snBox, 0, -6, 'SIERRA NEVADA (NEAR GRANADA, ANDALUCÍA):', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(snBox, 0, 20, 'Ski in the morning (**esquían por la mañana**) & drive to the Mediterranean coast later!', { size: 16, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });

  /* 4. Side-by-side Boot Verbs: QUERER (e→ie) & PODER (o→ue) ('boot2') */
  const b2Cmp = esCompare(d.fg,
    { title: 'QUERER (e → ie) — WANT', col: ES.gold, body: 'yo **quiero**\ntú **quieres**\nél / ella **quiere**\nnosotros queremos (outside!)\nvosotros queréis (outside!)\nellos **quieren**' },
    { title: 'PODER (o → ue) — CAN', col: ES.teal, body: 'yo **puedo**\ntú **puedes**\nél / ella **puede**\nnosotros podemos (outside!)\nvosotros podéis (outside!)\nellos **pueden**' },
    { w: 730 });

  /* 5. Phone-Chat Invitations & Replies ('invite') */
  const invG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, invG);
  T(invG, 0, -190, 'INVITING A FRIEND: ¿QUIERES + INFINITIVE?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top invite bubbles
  E('rect', { x: -322, y: -158, width: 644, height: 112, rx: 16, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 2.5 }, invG);
  T(invG, -300, -124, '**¿Quieres jugar al bádminton el sábado?**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(invG, -300, -94, '**¿Quieres hacer yoga conmigo?** (with me)', { size: 19, weight: 700, fill: '#E0F2FE', boldFill: '#7DD3FC' });
  T(invG, -300, -64, '**¿Vamos a la piscina?** (Shall we go to the pool?)', { size: 19, weight: 700, fill: '#E0F2FE', boldFill: '#7DD3FC' });

  // Yes column (left) & No column (right)
  E('rect', { x: -322, y: -26, width: 306, height: 226, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: ES.good, 'stroke-width': 3 }, invG);
  T(invG, -169, 8, 'SAYING YES ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(invG, -302, 52, '**¡Sí, vale!** — Yes, OK!', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(invG, -302, 98, '**¡Claro!** — Of course!', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(invG, -302, 144, '**¡Qué buena idea!**', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
  T(invG, -302, 170, '(What a good idea!)', { size: 16, weight: 700, fill: '#BBF7D0', font: FB });

  E('rect', { x: 16, y: -26, width: 306, height: 226, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: ES.coral, 'stroke-width': 3 }, invG);
  T(invG, 169, 8, 'REFUSING POLITELY ✗', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(invG, 34, 52, '**Lo siento, no puedo.**', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
  T(invG, 34, 86, '**…porque tengo que estudiar.**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(invG, 34, 112, '(tengo que + inf. = I have to)', { size: 15, weight: 700, fill: '#FECACA', font: FB });
  T(invG, 34, 152, '**No, gracias, no me apetece.**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(invG, 34, 176, '(I don’t feel like it.)', { size: 15, weight: 700, fill: '#FECACA', font: FB });

  /* 6. Quedar Meeting Details ('quedar') */
  const quedCard = esCard(d.fg,
    '**FIXING THE DETAILS — QUEDAR (TO ARRANGE TO MEET)**\n**¿A qué hora quedamos?** — What time shall we meet?\n→ **Quedamos a las diez.**\n\n**¿Dónde quedamos?** — Where shall we meet?\n→ **Quedamos en el polideportivo.** (at the sports centre)\nGuard the accents on **¿qué?** and **¿Dónde?**!',
    { w: 705, size: 22, tab: 'TILDE’S MEETUP CHECK', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 7. Worked Examples 1 & 2 ('worked1', 'worked2') */
  const w1Card = esCard(d.fg,
    '**WORKED PLANS & NEGATIVES**\n“On Saturday we’re going to go swimming”:\n→ **El sábado vamos a hacer natación.** (or **vamos a nadar**)\n“I’m going to play tennis” → **Voy a jugar al tenis.**\nNegatives (**no** before **ir**):\n→ **Mis padres no van a hacer ciclismo.**\n→ **Mi hermana no va a hacer yoga.**',
    { w: 705, size: 22, tab: 'WORKED PLANS', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  const w2Card = esCard(d.fg,
    '**WORKED INVITATION & POLITE REFUSAL**\nFriend: **—¿Quieres jugar al bádminton el domingo?**\nReply: **—Lo siento, no puedo porque tengo que estudiar.**\n(Watch **quieres** e→ie, **puedo** o→ue, and **tengo que** + inf.!)\n\nTo one friend: **¿Quieres jugar al baloncesto?**',
    { w: 705, size: 22, tab: 'INVITE & REPLY', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ir') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('time') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('boot2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('invite') - 0.05, { set: 'room', cast: { sol: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('quedar') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(timeG, at('discovery') + 0.06, end('discovery') + 0.2, 778, 385);
  d.pop(irG, at('ir') + 0.06, end('ir') + 0.2, 778, 382);
  d.pop(futG, at('time') + 0.06, end('time') + 0.2, 778, 385);
  d.pop(b2Cmp, at('boot2') + 0.06, end('boot2') + 0.2, 778, 375);
  d.pop(invG, at('invite') + 0.06, end('invite') + 0.2, 778, 385);
  d.pop(quedCard, at('quedar') + 0.06, end('quedar') + 0.2, 780, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    habitDots.forEach((dot, i) => op(dot, P(t, mid('discovery', 0.14 + i * 0.08), 0.20, pop)));
    op(planDot, P(t, mid('discovery', 0.56), 0.28, pop));
    fChips.forEach((b, i) => op(b, P(t, mid('time', 0.05 + i * 0.07), 0.20, pop)));
    op(conBox, P(t, mid('time', 0.45), 0.24, pop));
    op(snBox, P(t, mid('time', 0.72), 0.24, pop));
  };
});
