/* Scene 3: Connectives & intensifiers (connectives).
   Showpieces: Version A vs B Upgrade, Connectives Signpost Boards (Adds/Contrast +
   Reason/Result), y -> e Sound Collision panel, Custom SVG 6-Bar Intensifier
   Volume Meter (un poco -> bastante -> muy -> realmente -> tan -> red demasiado),
   Adverb vs Quantity Adjective Split Panel, and Worked Joining & Agreement cards. */
scene('connectives', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('cruz'); d.who('verbo'); d.who('tilde'); d.who('sol');

  /* 1. Discovery: Version A vs Version B ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'VERSION A (BASIC)', col: ES.sky, body: 'Mi barrio es bonito.\nMi barrio es ruidoso.\n\n(Two short, choppy\nseparate sentences!)' },
    { title: 'VERSION B (UPGRADED!)', col: ES.good, body: 'Mi barrio es **bastante**\nbonito; **sin embargo**,\nes **demasiado** ruidoso.\n(Connective + intensifiers!)' },
    { w: 730 });

  /* 2. Connectives Board 1: Adds & Contrast ('connectives1') */
  const c1G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, c1G);
  T(c1G, 0, -184, 'CONNECTIVES: JOINING SIGNPOSTS (1/2)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -148, width: 320, height: 270, rx: 16, fill: '#1E224A', stroke: ES.good, 'stroke-width': 3 }, c1G);
  T(c1G, -172, -110, 'ADDS (+)', { size: 22, weight: 800, anchor: 'middle', fill: ES.good });
  T(c1G, -310, -56, '**y**  —  and', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c1G, -310, -6, '**también**  —  also, too', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c1G, -310, 44, '**además**  —  what’s more', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c1G, -310, 88, '(often starts a sentence!)', { size: 17, weight: 700, fill: '#94A3B8', font: FB });

  E('rect', { x: 12, y: -148, width: 320, height: 270, rx: 16, fill: '#1E224A', stroke: ES.coral, 'stroke-width': 3 }, c1G);
  T(c1G, 172, -110, 'CONTRAST (↔)', { size: 22, weight: 800, anchor: 'middle', fill: ES.coral });
  T(c1G, 32, -56, '**pero**  —  but', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c1G, 32, -6, '**sin embargo**  —  however', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c1G, 32, 26, '(semicolon/stop before, comma after!)', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });
  T(c1G, 32, 74, '**aunque**  —  although', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c1G, 32, 102, '(inside one sentence)', { size: 15, weight: 700, fill: '#94A3B8', font: FB });

  E('rect', { x: -332, y: 142, width: 664, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, c1G);
  T(c1G, 0, 181, '**Es grande; sin embargo, es tranquila.** · **Además, hay una playa preciosa.**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Connectives Board 2: Reason & Result ('connectives2') */
  const c2G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, c2G);
  T(c2G, 0, -184, 'CONNECTIVES: REASON & RESULT (2/2)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -148, width: 320, height: 248, rx: 16, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, c2G);
  T(c2G, -172, -110, 'REASON (← CAUSE)', { size: 21, weight: 800, anchor: 'middle', fill: ES.sky });
  T(c2G, -310, -52, '**porque**  —  because', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c2G, -310, -18, '(1 word, NO accent!)', { size: 16, weight: 700, fill: '#93C5FD', font: FB });
  T(c2G, -310, 22, 'vs **¿Por qué?**  —  why?', { size: 20, weight: 700, fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(c2G, -310, 70, '**ya que**  —  since, as', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: 12, y: -148, width: 320, height: 248, rx: 16, fill: '#1E224A', stroke: ES.gold, 'stroke-width': 3 }, c2G);
  T(c2G, 172, -110, 'RESULT (→ SO)', { size: 21, weight: 800, anchor: 'middle', fill: ES.gold });
  T(c2G, 32, -46, '**por eso**  —  so, that’s why', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(c2G, 32, -12, '(literally “for that”)', { size: 16, weight: 700, fill: '#FDE68A', font: FB });
  T(c2G, 32, 44, '**así que**  —  so', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -332, y: 122, width: 664, height: 84, rx: 14, fill: 'rgba(168,130,255,0.18)', stroke: ES.lilac, 'stroke-width': 2.5 }, c2G);
  T(c2G, 0, 156, 'CAUSE FIRST  →  **por eso**  →  RESULT:', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE', boldFill: '#FFE45C', font: FB });
  T(c2G, 0, 190, '**Hay mucho tráfico; por eso voy al colegio en metro.**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* 4. y -> e Sound Collision Panel ('ytoe') */
  const yG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, yG);
  T(yG, 0, -180, 'WHEN Y MEETS AN “EE”, IT TURNS INTO E!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Big visual swap boxes
  E('rect', { x: -306, y: -136, width: 250, height: 112, rx: 16, fill: '#7F1D1D', stroke: ES.bad, 'stroke-width': 3 }, yG);
  T(yG, -181, -92, '✗ CLASHING “EE”', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(yG, -181, -50, 'moderna **y** histórica', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });

  T(yG, 0, -68, '→', { size: 54, weight: 800, anchor: 'middle', fill: ES.gold });

  E('rect', { x: 56, y: -136, width: 250, height: 112, rx: 16, fill: '#064E3B', stroke: ES.good, 'stroke-width': 3 }, yG);
  T(yG, 181, -92, '✓ SMOOTH SWAP!', { size: 18, weight: 800, anchor: 'middle', fill: '#6EE7B7', font: FB });
  T(yG, 181, -50, 'moderna **e** histórica', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  E('rect', { x: -306, y: 6, width: 612, height: 102, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 2.5 }, yG);
  T(yG, 0, 44, 'Before any word starting with **i-** or **hi-**:', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });
  T(yG, 0, 84, '**moderna e histórica**  ·  **bonita e interesante**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  T(yG, 0, 152, 'Bonus exception: before **hie-** (“yeh” sound), keep **y**: **agua y hielo**!', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', boldFill: '#FFE45C', font: FB });

  /* 5. Showpiece: Custom SVG 6-Bar Intensifier Volume Meter ('intensifiers') */
  const intG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, intG);
  T(intG, 0, -196, 'INTENSIFIERS: TURN UP THE VOLUME!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(intG, 0, -162, 'Mi ciudad es  …  ruidosa / bonita.', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('line', { x1: -315, y1: 68, x2: 315, y2: 68, stroke: '#94A3B8', 'stroke-width': 3 }, intG);
  const bars = [
    { x: -260, h: 36,  sp: 'un poco',   en: 'a bit',     col: '#56D69B' },
    { x: -156, h: 62,  sp: 'bastante',  en: 'quite',     col: '#38BDF8' },
    { x: -52,  h: 88,  sp: 'muy',       en: 'very',      col: '#A882FF' },
    { x: 52,   h: 114, sp: 'realmente', en: 'really',    col: '#F5B731' },
    { x: 156,  h: 136, sp: 'tan',       en: 'so (!)',    col: '#FB923C' },
    { x: 260,  h: 164, sp: 'demasiado', en: 'too (!)',   col: '#EF4444' },
  ].map(b => {
    const g = G(intG);
    const rect = E('rect', { x: b.x - 36, y: 68 - b.h, width: 72, height: b.h, rx: 10, fill: b.col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, b.x, 98, b.sp, { size: 17, weight: 800, anchor: 'middle', fill: b.col });
    T(g, b.x, 122, b.en, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { g, rect, b };
  });

  E('rect', { x: -324, y: 142, width: 648, height: 78, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES.sky, 'stroke-width': 2.5 }, intG);
  T(intG, 0, 172, '**un poco** (usually negative: **un poco sucio**) · **demasiado** = complaint!', { size: 16, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FCA5A5', font: FB });
  T(intG, 0, 202, 'Compare with **tan… como**: **Mi pueblo no es tan grande como Madrid.**', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  /* 6. Adverb vs Quantity Adjective Split ('split') */
  const splitCmp = esCompare(d.fg,
    { title: 'BEFORE AN ADJECTIVE', col: ES.teal, body: 'Adverb → **NEVER CHANGES!**\n\n✓ **una ciudad muy bonita**\n✓ **calles demasiado ruidosas**\n✓ **¡Es tan bonita!**\n(Fixed endings always!)' },
    { title: 'BEFORE A NOUN', col: ES.gold, body: 'Quantity → **AGREES!**\n\n✓ **mucho tráfico** (✗ muy)\n✓ **demasiada basura**\n✓ **tanta contaminación**\n✓ **tantos turistas**' },
    { w: 735 });

  /* 7. Worked Examples ('worked1', 'worked2') */
  const w1Card = esCard(d.fg,
    '**WORKED JOINING**\nJoin with **aunque** (although):\n→ **Me gusta mi barrio aunque es un poco aburrido.**\n(No need to repeat **mi barrio** — **es** says “it is”!)\n\nJoin with **por eso** (cause FIRST, then result):\n→ **Hay mucho tráfico; por eso prefiero ir en metro.**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  const w2Card = esCard(d.fg,
    '**INTENSIFIER OR AGREEMENT?**\n“There are too many tourists and the old town is too noisy.”\n1. **turistas** (masc. pl. noun) → **demasiados turistas**\n2. **ruidoso** (adjective) → **demasiado** stays fixed!\n→ **Hay demasiados turistas y el casco antiguo**\n   **es demasiado ruidoso.**\nToo much rubbish (**la basura**) → **Hay demasiada basura.**',
    { w: 715, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('connectives1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('connectives2') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('ytoe') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('intensifiers') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('split') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 775, 370);
  d.pop(c1G, at('connectives1') + 0.06, end('connectives1') + 0.2, 775, 385);
  d.pop(c2G, at('connectives2') + 0.06, end('connectives2') + 0.2, 775, 385);
  d.pop(yG, at('ytoe') + 0.06, end('ytoe') + 0.2, 780, 385);
  d.pop(intG, at('intensifiers') + 0.06, end('intensifiers') + 0.2, 775, 385);
  d.pop(splitCmp, at('split') + 0.06, end('split') + 0.2, 780, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    bars.forEach(({ rect, b }, i) => {
      const p = P(t, mid('intensifiers', 0.06 + i * 0.11), 0.35, easeOut);
      const hh = b.h * p;
      attr(rect, 'y', 68 - hh);
      attr(rect, 'height', hh);
    });
  };
});
