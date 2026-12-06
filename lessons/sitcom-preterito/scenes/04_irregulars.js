/* Scene 4: Irregulars: fui, hice, tuve, estuve (irregulars).
   Showpieces: ir/ser shared table ("Fui to the place, fue for the face"),
   hacer (hizo with z!) & dar dual board, u-family (tener/estar + bonus),
   Tilde's ZERO ACCENTS shield board + "NO ACCENTS!" stamp,
   Sol's Past Weather Forecast (hizo mucho calor, llovió, nevó), and worked practice. */
scene('irregulars', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sol'); d.who('verbo'); d.who('cruz'); d.who('tilde'); d.who('sam');

  /* 1. Discovery: Sofía's Seville Diary ('discovery') */
  const discCard = esCard(d.fg,
    '**SOFÍA’S SEVILLE HOLIDAY DIARY**\n“El verano pasado **fui a Sevilla** con mis padres.\nEl viaje **fue largo**, pero Sevilla **fue increíble**.”\n\n**ir** (to go) and **ser** (to be) share ALL six preterite forms!\n**fui a Sevilla** = I **went**  ·  **fue increíble** = it **was**',
    { w: 705, size: 23, tab: 'DISCOVERY', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });

  /* 2. ir / ser Shared Table ('irser') */
  const irserG = G(d.fg);
  const irserTbl = esVerbTable(irserG, 'IR (to go) & SER (to be) — IDENTICAL FORMS!', [
    { pronoun: 'yo', form: 'fui', gloss: 'I went / I was', boot: true },
    { pronoun: 'tú', form: 'fuiste', gloss: 'you went / were' },
    { pronoun: 'él / ella', form: 'fue', gloss: 'he/she went · it was', boot: true },
    { pronoun: 'nosotros', form: 'fuimos', gloss: 'we went / were' },
    { pronoun: 'vosotros', form: 'fuisteis', gloss: 'you all went / were' },
    { pronoun: 'ellos / -as', form: 'fueron', gloss: 'they went / were' },
  ], { w: 700, stroke: ES.lilac });
  tr(irserTbl, 0, -24);
  const faceBar = G(irserG); tr(faceBar, 0, 206);
  E('rect', { x: -350, y: -28, width: 700, height: 56, rx: 14, fill: 'rgba(245,183,49,0.20)', stroke: ES.gold, 'stroke-width': 2.5 }, faceBar);
  T(faceBar, 0, 7, 'HOOK: **Fui to the place** (**fui a** + place) · **fue for the face** (**fue** + adj.)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. hacer & dar Dual Board ('hacerdar') */
  const hdCmp = esCompare(d.fg,
    { title: 'HACER (to do / make)', col: ES.gold, body: 'yo: **hice**   ·   tú: **hiciste**\nél / ella: **hizo** (**z**, NOT c!)\nnosotros: **hicimos**\nvosotros: **hicisteis**\nellos: **hicieron**\n\n**Hice los deberes.**' },
    { title: 'DAR (to give)', col: ES.teal, body: 'yo: **di**   ·   tú: **diste**\nél / ella: **dio**\nnosotros: **dimos**\nvosotros: **disteis**\nellos: **dieron**\n\n**Dimos un paseo.** (like **ver**!)' },
    { w: 730 });

  /* 4. The 'u' Family: tener & estar + bonus ('ufamily') */
  const uG = G(d.fg);
  const uCmp = esCompare(uG,
    { title: 'TENER (to have)', col: ES.sky, body: '**tuve · tuviste · tuvo**\n**tuvimos · tuvisteis · tuvieron**\n\n**tuve que** + infinitive = I had to:\n**Tuve que fregar los platos.**' },
    { title: 'ESTAR (to be — place)', col: ES.lilac, body: '**estuve · estuviste · estuvo**\n**estuvimos · estuvisteis · estuvieron**\n\nLocation in the past:\n**Estuve en casa todo el día.**' },
    { w: 730 });
  tr(uCmp, 0, -34);
  const bonusBar = G(uG); tr(bonusBar, 0, 178);
  E('rect', { x: -365, y: -32, width: 730, height: 64, rx: 14, fill: 'rgba(18,20,44,0.96)', stroke: ES.gold, 'stroke-width': 3 }, bonusBar);
  T(bonusBar, 0, 7, 'BONUS RECOGNISE: **pude** (could) · **puse** (put) · **vine** (came) · **hubo** (there was/were)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Showpiece: Tilde's ZERO ACCENTS Shield Board ('noaccents') */
  const naG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, naG);
  T(naG, 0, -188, 'GOLDEN RULE: ZERO ACCENTS ON IRREGULARS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wrong strip with red crosses
  const wrongStrip = G(naG); tr(wrongStrip, 0, -96);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: '#3B111C', stroke: '#EF4444', 'stroke-width': 3 }, wrongStrip);
  T(wrongStrip, -296, -12, 'NEVER WRITE:', { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
  T(wrongStrip, 0, 22, 'fuí   ·   fué   ·   hicé   ·   tuvó   ·   dí   ·   dió', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badStrike = strike(wrongStrip, -250, 14, 250, '#EF4444');

  // Correct strip
  const rightStrip = G(naG); tr(rightStrip, 0, 20);
  E('rect', { x: -324, y: -48, width: 648, height: 96, rx: 14, fill: '#0F362C', stroke: ES.good, 'stroke-width': 3.5 }, rightStrip);
  T(rightStrip, -296, -16, 'ALWAYS BARE:', { size: 17, weight: 800, fill: ES.good, font: FB });
  T(rightStrip, 0, 22, 'fui · fue · hice · hizo · tuve · estuve · di · dio', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Mnemonic footer (2 crisp lines — stays well inside 648px width)
  const naFoot = G(naG); tr(naFoot, 0, 128);
  E('rect', { x: -324, y: -36, width: 648, height: 72, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: ES.gold, 'stroke-width': 2.5 }, naFoot);
  T(naFoot, 0, -6, 'HOOK: **Vi, vio, fui, fue, di, dio — one beat, no hat!**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(naFoot, 0, 21, '**HI-ce**, **TU-ve**, **es-TU-ve** follow default stress → zero accents!', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });

  const naStamp = esStamp(d.fg, 'NO ACCENTS!', '#EF4444');

  /* 6. Sol's Past Weather Forecast ('weather') */
  const weaCard = esCard(d.fg,
    '**PAST WEATHER FORECAST — USE HIZO!**\n**Hizo mucho calor.**  (It was very hot — **mucho**, NOT **muy**!)\n**Hizo sol.**  ·  **Hizo frío.**  ·  **Hizo buen tiempo.**\n(NEVER write **fue calor** or **muy calor**!)\n\nRain (-er): **Llovió.**   ·   Snow (-ar): **Nevó.**',
    { w: 705, size: 23, tab: 'PAST WEATHER', tabCol: '#0284C7', stroke: ES.sky, boldFill: '#FFE45C' });

  /* 7. Worked Practice ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED PRACTICE — BIG IRREGULARS**\n“Last weekend I went to the beach and it was great.”\n→ **El fin de semana pasado fui a la playa y fue genial.**\n“We went to the cinema” → **Fuimos al cine.**\n“Yesterday it was very hot” → **Ayer hizo mucho calor.**\n“I had to tidy my room, so I was at home all day.”\n→ **Tuve que ordenar mi dormitorio, así que estuve en casa todo el día.**',
    { w: 715, size: 20, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('irser') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('hacerdar') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('ufamily') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('noaccents') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('weather') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCard, at('discovery') + 0.06, end('discovery') + 0.2, 775, 375);
  d.pop(irserG, at('irser') + 0.06, end('irser') + 0.2, 775, 375);
  d.pop(hdCmp, at('hacerdar') + 0.06, end('hacerdar') + 0.2, 775, 375);
  d.pop(uG, at('ufamily') + 0.06, end('ufamily') + 0.2, 775, 375);
  d.pop(naG, at('noaccents') + 0.06, end('noaccents') + 0.2, 780, 365);
  d.pop(weaCard, at('weather') + 0.06, end('weather') + 0.2, 775, 375);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    badStrike.set(P(t, mid('noaccents', 0.25), 0.35, ease));
    const stOn = t >= mid('noaccents', 0.50) && t <= end('noaccents') + 0.2;
    op(naStamp, stOn ? 1 : 0);
    if (stOn) { tr(naStamp, 780, 565, 0.82); naStamp.set(P(t, mid('noaccents', 0.50), 0.38, linear)); }
  };
});
