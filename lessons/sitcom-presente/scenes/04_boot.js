/* Scene 4: Stem-changing 'boot' verbs (boot).
   Showpiece: Custom SVG Animated Boot-Verb Outline Highlight wrapping
   yo/tú/él/ellos of querer while nosotros (queremos) & vosotros (queréis)
   glow green OUTSIDE the boot + stress badge (QUIE-ro vs que-RE-mos).
   Also covers all 4 patterns (e->ie, o->ue, u->ue jugar, e->i pedir/vestirse),
   Madrid café order, and worked examples (jugamos vs juegamos!). */
scene('boot', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('verbo'); d.who('cruz'); d.who('sol'); d.who('tilde');

  /* 1 & 2. Showpiece: Custom SVG Animated Boot-Verb Outline Grid ('discovery' + 'outside') */
  const bootG = G(d.fg);
  E('rect', { x: -358, y: -252, width: 716, height: 504, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, bootG);
  T(bootG, 0, -210, 'QUERER (e → ie) — THE BOOT SHAPE', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Glowing golden Boot polygon path matching guide.ts grid (centred around 0, -10)
  // Left column x ∈ [-310, -12], Right column x ∈ [12, 310]; 3 rows y = -168, -76, +16 (height 78 each)
  const bootPath = E('path', {
    d: 'M-322,-180 L0,-180 L0,4 L322,4 L322,108 L-322,108 Z',
    fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 6, 'stroke-linejoin': 'round',
  }, bootG);

  const mkCell = (cx, cy, pro, txt, inside) => {
    const cg = G(bootG); tr(cg, cx, cy);
    E('rect', {
      x: -144, y: -38, width: 288, height: 76, rx: 12,
      fill: inside ? '#1E224A' : 'rgba(86,214,155,0.22)',
      stroke: inside ? ES.gold : ES.good, 'stroke-width': 3,
    }, cg);
    T(cg, 0, -12, pro, { size: 17, weight: 700, anchor: 'middle', fill: inside ? '#FDE68A' : '#86EFAC', font: FB });
    T(cg, 0, 22, txt, { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    return cg;
  };

  const cYo  = mkCell(-160, -130, 'yo (INSIDE)',         '**quie**ro',  true);
  const cTu  = mkCell(-160, -38,  'tú (INSIDE)',         '**quie**res', true);
  const cEl  = mkCell(-160, 54,   'él / ella (INSIDE)',  '**quie**re',  true);
  const cEll = mkCell(160,  54,   'ellos/as (INSIDE)',   '**quie**ren', true);

  const cNos = mkCell(160, -130, 'nosotros (OUTSIDE!)',  'queremos',    false);
  const cVos = mkCell(160, -38,  'vosotros (OUTSIDE!)',  'queréis',     false);

  // Bottom bar changes from boot explanation (discovery) to stress explanation (outside)
  const bFoot1 = G(bootG); tr(bFoot1, 0, 178);
  E('rect', { x: -322, y: -34, width: 644, height: 68, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, bFoot1);
  T(bFoot1, 0, -4, 'INSIDE THE BOOT (**yo, tú, él/ella, ellos**): stem changes **que- → quie-**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bFoot1, 0, 22, 'Same boot for **poder**: puedo, puedes, puede, pueden — **podemos, podéis**!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  const bFoot2 = G(bootG); tr(bFoot2, 0, 178);
  E('rect', { x: -322, y: -34, width: 644, height: 68, rx: 14, fill: 'rgba(86,214,155,0.20)', stroke: ES.good, 'stroke-width': 2.5 }, bFoot2);
  T(bFoot2, 0, -4, 'OUTSIDE THE BOOT (**nosotros / vosotros**): keep infinitive stem!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(bFoot2, 0, 22, 'Stress rule: **QUIE**-ro (stem stressed) vs que-**RE**-mos (ending stressed)!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  /* 3. Pattern 1: e -> ie ('eie') */
  const eieG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, eieG);
  T(eieG, 0, -188, 'PATTERN 1: e → ie (4 CORE YEAR 8 VERBS)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eieBoxes = [
    ['querer (want)',    'qu**ie**ro',   'queremos · queréis',  ES.gold,  -162, -92],
    ['preferir (prefer)','pref**ie**ro', '2nd e stressed!',     ES.lilac,  162, -92],
    ['empezar (start)',  'emp**ie**zo',  'empezamos · -áis',    ES.sky,   -162,  26],
    ['pensar (think)',   'p**ie**nso',   'pensamos · pensáis',  ES.teal,   162,  26],
  ].map(([inf, yo, note, col, cx, cy]) => {
    const b = G(eieG); tr(b, cx, cy);
    E('rect', { x: -152, y: -48, width: 304, height: 96, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -18, inf, { size: 18, weight: 700, anchor: 'middle', fill: col, font: FB });
    T(b, 0, 14, yo, { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(b, 0, 38, note, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });
  T(eieG, 0, 152, 'Frames: **querer / poder / preferir + infinitive**  ·  **empezar a + infinitive**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(eieG, 0, 186, '**Quiero salir, pero no puedo porque tengo que estudiar.**', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* 4. Pattern 2 (o->ue) & Pattern 3 (u->ue) ('oue') */
  const oueCmp = esCompare(d.fg,
    { title: 'PATTERN 2: o → ue', col: ES.gold, body: 'poder → **puedo** (podemos)\nvolver → **vuelvo** (volvemos)\ndormir → **duermo** (dormimos)\n\ncostar (to cost):\n**cuesta** (it costs)\n**cuestan** (they cost)' },
    { title: 'PATTERN 3: u → ue (1 VERB)', col: ES.teal, body: '**jugar** (to play):\n**juego, juegas, juega**\n**juegan** (inside boot!)\n\nOUTSIDE the boot:\n**jugamos** · **jugáis**\n(NEVER juegamos!)' },
    { w: 730 });

  /* 5. Pattern 4: e -> i ('ei') */
  const eiCard = esCard(d.fg,
    '**PATTERN 4: e → i**\n**pedir** (ask for / order): **pido, pides, pide, piden**\nOUTSIDE: **pedimos, pedís**\n**vestirse** (get dressed): **me visto, te vistes, se viste, se visten**\nOUTSIDE: **nos vestimos, os vestís**\n\nTIP: Infinitives give NO warning — learn with **yo**:\n**jugar (juego) · dormir (duermo) · pedir (pido)**',
    { w: 705, size: 22, tab: 'PATTERN 4 · e → i', tabCol: '#BE185D', stroke: ES.coral, boldFill: '#FFE45C' });

  /* 6. Madrid Café Real-World Card ('cafe') */
  const cafeCard = esCard(d.fg,
    '**REAL-WORLD MADRID CAFÉ (BOOT VERBS IN ACTION!)**\n“**Quiero** un chocolate con churros, por favor.”\n“— ¿Algo más? — No, nada más. ¿Cuánto **cuesta**?”\n\nOther boot verbs you’ll meet:\n**entender (entiendo)** · **cerrar (cierro)** · **llover (llueve)**',
    { w: 700, size: 23, tab: 'SOL’S POSTCARD · MADRID', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 7. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED EXAMPLES — INSIDE OR OUTSIDE THE BOOT?**\n1. “We want to play tennis, my brother prefers to swim”:\n→ **Queremos jugar al tenis, pero mi hermano prefiere nadar.**\n2. “We play” = **jugamos** ✓  (NOT **juegamos** ✗!)\n3. Plural **costar**: **¿Cuánto cuestan las zapatillas?**\n4. **Duermo ocho horas.** · **volvemos** · **ella pide**',
    { w: 705, size: 22, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('outside') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('eie') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('oue') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ei') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('cafe') - 0.05, { set: 'room', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(bootG, at('discovery') + 0.06, end('outside') + 0.2, 775, 392);
  d.pop(eieG, at('eie') + 0.06, end('eie') + 0.2, 775, 385);
  d.pop(oueCmp, at('oue') + 0.06, end('oue') + 0.2, 780, 375);
  d.pop(eiCard, at('ei') + 0.06, end('ei') + 0.2, 775, 380);
  d.pop(cafeCard, at('cafe') + 0.06, end('cafe') + 0.2, 775, 375);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(bootPath, P(t, mid('discovery', 0.25), 0.35, pop));
    [cYo, cTu, cEl, cEll].forEach((c, i) => op(c, P(t, mid('discovery', 0.05 + i * 0.14), 0.22, pop)));
    [cNos, cVos].forEach((c, i) => op(c, P(t, mid('discovery', 0.55 + i * 0.12), 0.22, pop)));
    const inOut = t >= at('outside') - 0.05;
    op(bFoot1, inOut ? 0 : P(t, mid('discovery', 0.65), 0.25, pop));
    op(bFoot2, inOut ? P(t, at('outside') + 0.1, 0.28, pop) : 0);
    eieBoxes.forEach((b, i) => op(b, P(t, mid('eie', 0.06 + i * 0.14), 0.22, pop)));
  };
});
