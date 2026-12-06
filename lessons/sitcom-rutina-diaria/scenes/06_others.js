/* Scene 6: Describing someone else's routine (others).
   Showpiece: "Two Halves of One Ticket" visual showing pronoun + ending locking together
   (me…-o → se…-a → se…-an → nos…-amos), third-person él/ella vs ellos/ellas esVerbTable,
   "X and I = nosotros" formula, 6 comparison linkers grid, Weekday vs Weekend esCompare,
   and worked yo → ella rewrite. */
scene('others', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('verbo'); d.who('tilde'); d.who('cruz'); d.who('sol');

  /* 1. Discovery: Two Halves of One Ticket ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'PABLO’S ROUTINE — TWO HALVES OF ONE TICKET', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tickets = [
    ['yo (I)', 'me', 'levant**o**', 'a las seis', ES.sky],
    ['mi hermana (she)', 'se', 'levant**a**', 'a las ocho', ES.gold],
    ['mis padres (they)', 'se', 'levant**an**', 'a las siete', ES.coral],
    ['mi hermana y yo (we)', 'nos', 'levant**amos**', 'tarde (weekends)', ES.good],
  ].map(([who, pr, vb, rest, col], i) => {
    const r = G(discG); tr(r, 0, -118 + i * 78);
    E('rect', { x: -324, y: -30, width: 648, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, 7, who, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    // Ticket left half (pronoun) + right half (verb ending)
    E('rect', { x: -96, y: -20, width: 58, height: 40, rx: 8, fill: col }, r);
    T(r, -67, 8, pr, { size: 21, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -24, 8, vb, { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 306, 7, rest, { size: 16, weight: 700, anchor: 'end', fill: col, font: FB });
    return r;
  });
  const tFoot = G(discG); tr(tFoot, 0, 186);
  E('rect', { x: -324, y: -28, width: 648, height: 56, rx: 12, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, tFoot);
  T(tFoot, 0, 7, 'Pronoun + ending match! **se** = he / she / they, so the ending tells which.', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Third-Person Table: él/ella vs ellos/ellas ('thirdperson') */
  const tpTbl = esVerbTable(d.fg, 'ONE PERSON (él / ella) vs SEVERAL (ellos / ellas)', [
    { pronoun: 'levantarse', form: 'se levanta', gloss: 'se levantan', boot: true },
    { pronoun: 'vestirse (e→i)', form: 'se viste', gloss: 'se visten', boot: true },
    { pronoun: 'acostarse (o→ue)', form: 'se acuesta', gloss: 'se acuestan', boot: true },
    { pronoun: 'desayunar', form: 'desayuna', gloss: 'desayunan' },
    { pronoun: 'salir / ir', form: 'sale · va', gloss: 'salen · van' },
    { pronoun: 'volver / hacer', form: 'vuelve · hace', gloss: 'vuelven · hacen' },
  ], { w: 720, stroke: ES.lilac });

  /* 3. "X and I" = nosotros ('xandi') */
  const xForm = esFormula(d.fg, 'THE “X AND I” RULE = NOSOTROS (WE)', [
    { role: 'SUBJECT', text: 'Mi hermana y yo', sub: '= nosotros', col: ES.sky, size: 19 },
    { role: 'PRONOUN', text: 'nos', sub: 'matches we!', col: ES.gold, size: 28 },
    { role: 'ENDING', text: 'levantamos', sub: '-amos / -emos / -imos', col: ES.good, size: 21 },
  ], { w: 720, stroke: ES.coral });

  const xCard = esCard(d.fg,
    '✓ **Mi hermana y yo nos levantamos temprano.**\n✓ **Mi hermano y yo desayunamos a las siete.**\n(Non-reflexive **desayunar** just takes **-amos** — no **nos** needed!)',
    { w: 720, size: 21, stroke: ES.teal, boldFill: '#FFE45C' });

  /* 4. Six Comparison Linkers ('compare') */
  const cmpG = G(d.fg);
  E('rect', { x: -358, y: -238, width: 716, height: 476, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.teal, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -194, 'SIX LINKERS TO COMPARE ROUTINES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const linkers = [
    ['pero', 'but', ES.sky],
    ['mientras que', 'whereas', ES.gold],
    ['también', 'also, too', ES.teal],
    ['en cambio', 'on the other hand', ES.lilac],
    ['más temprano que', 'earlier than', ES.good],
    ['más tarde que', 'later than', ES.coral],
  ].map(([sp, en, col], i) => {
    const cx = i % 2 === 0 ? -168 : 168, cy = -122 + Math.floor(i / 2) * 86;
    const b = G(cmpG); tr(b, cx, cy);
    E('rect', { x: -156, y: -34, width: 312, height: 68, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -4, sp, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, en, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  const cmpEx = G(cmpG); tr(cmpEx, 0, 174);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, cmpEx);
  T(cmpEx, 0, -9, '**Mi padre sale a las siete, mientras que mi madre trabaja en casa.**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cmpEx, 0, 21, '**Mi hermano se acuesta más tarde que yo.**', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* 5. Weekdays vs Weekends ('weekends') */
  const wkCmp = esCompare(d.fg,
    { title: 'WEEKDAYS (TEMPRANO)', col: ES.sky, body: '**durante la semana**\n**de lunes a viernes**\n(**temprano** = early)\n\nSingapore: **Hace calor todo el año, así que me ducho dos veces al día!**' },
    { title: 'WEEKENDS (TARDE)', col: ES.gold, body: '**los fines de semana**\n**los sábados / domingos**\n(NO word for “on” · **tarde** = late)\n\n**Los domingos mi familia desayuna churros a las diez.**' },
    { w: 725 });

  /* 6. Worked Rewrite ('worked') */
  const workCard = esCard(d.fg,
    '**WORKED REWRITE (YO → ELLA / ELLOS)**\n• **Mi hermana se despierta a las seis. Se ducha, se viste y desayuna. Sale de casa a las siete.** (**salgo → sale**!)\n• Parents: **Mis padres se acuestan a las once.**\n• Weekdays vs weekends:\n**Durante la semana me levanto a las seis, pero los fines de semana me levanto a las diez.**',
    { w: 715, size: 21, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('thirdperson') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('xandi') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('compare') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('weekends') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(tpTbl, at('thirdperson') + 0.06, end('thirdperson') + 0.2, 775, 390);
  d.pop(xForm, at('xandi') + 0.06, end('xandi') + 0.2, 780, 260);
  d.pop(xCard, at('xandi') + 0.22, end('xandi') + 0.2, 780, 500);
  d.pop(cmpG, at('compare') + 0.06, end('compare') + 0.2, 775, 390);
  d.pop(wkCmp, at('weekends') + 0.06, end('weekends') + 0.2, 775, 380);
  d.pop(workCard, at('worked') + 0.06, end('worked') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    tickets.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.16), 0.22, pop)));
    op(tFoot, P(t, mid('discovery', 0.72), 0.25, pop));
    linkers.forEach((b, i) => op(b, P(t, mid('compare', 0.06 + i * 0.11), 0.22, pop)));
    op(cmpEx, P(t, mid('compare', 0.72), 0.25, pop));
  };
});
