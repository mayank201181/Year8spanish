/* Scene 2: Regular -er and -ir verbs (erirverbs).
   Showpieces: Shared -er/-ir preterite verb table + Tilde's "ver" Trap Spotlight
   ("ONE BEAT, NO HAT!" stamp: vi/vio have zero accents vs 2-beat comí/comió),
   plus Arjun's Valencia message, nosotros comparison (salimos vs comemos/comimos),
   boot verbs (-er lose boot, -ir shift in él/ellos) + llovió, and worked examples. */
scene('erirverbs', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('verbo'); d.who('tilde'); d.who('cruz'); d.who('sam');

  /* 1. Discovery: Arjun's message ('discovery') */
  const discCard = esCard(d.fg,
    '**ARJUN’S MESSAGE TO VALENCIA — SPOT THE PATTERN**\n“Ayer **comí** en un hawker centre… **Bebí** un zumo de mango.\n**Salí** con Wei Ling y **escribí** un mensaje…\nMi primo **comió** demasiado. ¿Qué **comiste**?”\n\n**-er** (comer, beber) and **-ir** (salir, escribir)\nmerge into **ONE** set of endings with **i** in charge!',
    { w: 710, size: 22, tab: 'DISCOVERY', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 2. Shared -ER / -IR Verb Table ('endings') — custom 4-column table so zero overlap */
  const erirTbl = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, erirTbl);
  T(erirTbl, 0, -166, 'COMER (-er) & SALIR (-ir) — SHARED ENDINGS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(erirTbl, -262, -126, 'SUBJECT', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(erirTbl, -104, -126, 'ENDING',  { size: 16, weight: 800, anchor: 'middle', fill: ES.gold, font: FB });
  T(erirTbl, 66,   -126, 'COMER (-er)', { size: 16, weight: 800, anchor: 'middle', fill: ES.sky, font: FB });
  T(erirTbl, 244,  -126, 'SALIR (-ir)', { size: 16, weight: 800, anchor: 'middle', fill: ES.teal, font: FB });
  [
    ['yo',             '-í',      'comí',      'salí',      true],
    ['tú',             '-iste',   'comiste',   'saliste',   false],
    ['él / ella',      '-ió',     'comió',     'salió',     true],
    ['nosotros / -as', '-imos',   'comimos',   'salimos',   false],
    ['vosotros / -as', '-isteis', 'comisteis', 'salisteis', false],
    ['ellos / -as',    '-ieron',  'comieron',  'salieron',  false],
  ].forEach(([subj, endg, com, sal, hat], i) => {
    const ry = -84 + i * 48;
    E('rect', { x: -332, y: ry - 22, width: 664, height: 42, rx: 10, fill: hat ? 'rgba(245,183,49,0.18)' : (i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)') }, erirTbl);
    T(erirTbl, -262, ry + 7, subj, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(erirTbl, -104, ry + 7, endg, { size: 22, weight: 800, anchor: 'middle', fill: hat ? '#FFE45C' : '#E2E8F0' });
    T(erirTbl, 66,   ry + 7, com,  { size: 22, weight: 800, anchor: 'middle', fill: hat ? '#FFE45C' : '#FFFFFF' });
    T(erirTbl, 244,  ry + 7, sal,  { size: 22, weight: 800, anchor: 'middle', fill: hat ? '#FFE45C' : '#FFFFFF' });
  });

  /* 3. Showpiece: The VER Trap Spotlight + Stamp ('vertrap') */
  const verG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, verG);
  T(verG, 0, -190, 'THE VER TRAP — ZERO ACCENTS ON VER!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Comparison boxes
  const bL = G(verG); tr(bL, -168, -76);
  E('rect', { x: -150, y: -68, width: 300, height: 136, rx: 14, fill: '#1E224A', stroke: ES.sky, 'stroke-width': 3 }, bL);
  T(bL, 0, -34, '2 SYLLABLES → HAT', { size: 18, weight: 800, anchor: 'middle', fill: ES.sky, font: FB });
  T(bL, 0, 12, 'co-MÍ · co-MIÓ', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bL, 0, 48, 'stress breaks default rule', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const bR = G(verG); tr(bR, 168, -76);
  E('rect', { x: -150, y: -68, width: 300, height: 136, rx: 14, fill: '#3B1228', stroke: ES.gold, 'stroke-width': 3.5 }, bR);
  T(bR, 0, -34, '1 SYLLABLE → NO HAT!', { size: 18, weight: 800, anchor: 'middle', fill: ES.gold, font: FB });
  T(bR, 0, 12, 'vi · vio  (NOT ví / vió!)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bR, 0, 48, 'one quick beat — nothing to mark', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Full 6-form ver strip
  const verStrip = G(verG); tr(verStrip, 0, 74);
  E('rect', { x: -326, y: -42, width: 652, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: ES.teal, 'stroke-width': 2.5 }, verStrip);
  T(verStrip, 0, -10, 'VER (to see / watch) — ALL SIX FORMS:', { size: 18, weight: 800, anchor: 'middle', fill: ES.teal, font: FB });
  T(verStrip, 0, 26, 'vi  ·  viste  ·  vio  ·  vimos  ·  visteis  ·  vieron', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const verStamp = esStamp(d.fg, 'ONE BEAT, NO HAT!', '#F5B731');

  /* 4. Nosotros Compare ('nosotros') */
  const nosCmp = esCompare(d.fg,
    { title: '-ER CHANGES!', col: ES.coral, body: 'Present: **comemos** (we eat)\nPreterite: **comimos** (we ate)\n\nPresent: **perdemos** (we lose)\nPreterite: **perdimos** (we lost)' },
    { title: '-IR STAYS THE SAME!', col: ES.good, body: '**salimos** = we go out\nOR we went out!\n\n**escribimos** = we write\nOR we wrote (context decides!)' },
    { w: 730 });

  /* 5. Boot Verbs & Rain ('boots') */
  const bootCard = esCard(d.fg,
    '**BOOT VERBS & PAST RAIN (-ER / -IR)**\n**-er** boot verbs LOSE the boot completely:\n  **volver → volví, volvió**   ·   **perder → perdí, perdió**\n\n**-ir** boot verbs shift ONLY in **él / ella** & **ellos**:\n  **dormir → dormí**, but **durmió, durmieron**\n  **pedir → pidió, pidieron**   ·   **preferir → prefirió**\n\nWeather (-er): **Ayer llovió mucho en Singapur.**',
    { w: 710, size: 21, tab: 'BOOTS & RAIN', tabCol: '#7C3AED', stroke: ES.lilac, boldFill: '#FFE45C' });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — -ER WE & I**\n“We lost the match”\n**perder** (no boot, **-imos** ≠ present **perdemos**):\n→ **Perdimos el partido.**\n\n“I drank a mango juice” (**beber**, yo → **-í**):\n→ **Bebí un zumo de mango.**',
    { w: 700, size: 23, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — VER & ELLOS**\n“Yesterday my brother watched a basketball match”\n**ver** (él → **vio**, one beat, no accent):\n→ **Ayer mi hermano vio un partido de baloncesto.**\n\n“My parents went out to dinner” → **Mis padres salieron a cenar.**\n**escribir** (ellos) → **escribieron**',
    { w: 710, size: 22, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('endings') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('vertrap') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('nosotros') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('boots') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(erirTbl, at('endings') + 0.06, end('endings') + 0.2, 775, 385);
  d.pop(verG, at('vertrap') + 0.06, end('vertrap') + 0.2, 780, 365);
  d.pop(nosCmp, at('nosotros') + 0.06, end('nosotros') + 0.2, 775, 375);
  d.pop(bootCard, at('boots') + 0.06, end('boots') + 0.2, 775, 375);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    const stOn = t >= mid('vertrap', 0.48) && t <= end('vertrap') + 0.2;
    op(verStamp, stOn ? 1 : 0);
    if (stOn) { tr(verStamp, 780, 560, 0.80); verStamp.set(P(t, mid('vertrap', 0.48), 0.38, linear)); }
  };
});
