/* Scene 1: Sports vocabulary: el / la (vocab).
   Covers the 8 discovery cognates + Famous Four feminine sports, Gender Detective rules
   (-ismo/-aje → el; -ción/-a → la), borrowed masculine sports (el fútbol..el yoga +
   el baloncesto + el esquí), 6 exam-critical accents, keeping vs dropping the article
   (+ deportista), and both worked examples from guide.ts. */
scene('vocab', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('cruz'); d.who('tilde'); d.who('sol'); d.who('verbo'); d.who('sam');

  /* 1. Discovery: 8 Cognates + Famous Four Feminine ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'GUESS THE COGNATES — SPOT EL vs LA', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cogData = [
    ['el baloncesto', 'basketball', ES.sky, -162, -114],
    ['el ciclismo', 'cycling', ES.sky, 162, -114],
    ['la natación', 'swimming (-ción)', ES.coral, -162, -34],
    ['el atletismo', 'athletics', ES.sky, 162, -34],
    ['la equitación', 'horse riding (-ción)', ES.coral, -162, 46],
    ['el patinaje', 'skating (-aje)', ES.sky, 162, 46],
    ['la gimnasia', 'gymnastics (-a)', ES.coral, -162, 126],
    ['el esquí', 'skiing (stressed -í)', ES.sky, 162, 126],
  ].map(([sp, en, col, cx, cy]) => {
    const b = G(discG); tr(b, cx, cy);
    E('rect', { x: -152, y: -33, width: 304, height: 66, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -3, sp, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 22, en, { size: 16, weight: 700, anchor: 'middle', fill: col, font: FB });
    return b;
  });
  const femBar = G(discG); tr(femBar, 0, 194);
  E('rect', { x: -322, y: -24, width: 644, height: 48, rx: 12, fill: 'rgba(255,107,107,0.2)', stroke: ES.coral, 'stroke-width': 2.5 }, femBar);
  T(femBar, 0, 7, 'ONLY 4 FEMININE (LA): **la natación · la equitación · la vela · la gimnasia**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. Gender Detective Compare ('gender') */
  const genCmp = esCompare(d.fg,
    { title: 'MASCULINE → EL', col: ES.sky, body: '**-ismo** (always el):\n**el atletismo · el ciclismo**\n\n**-aje** (masculine):\n**el patinaje**\n\nShape of word — not the sport!' },
    { title: 'FEMININE → LA', col: ES.coral, body: '**-ción** (always la + ó!):\n**la natación · la equitación**\n\n**-a** (usually la):\n**la vela · la gimnasia**\n\nHook: **Every -ción is a lady!**' },
    { w: 730 });

  /* 3. Borrowed Sports Tile Wall ('loans') */
  const loanG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, loanG);
  T(loanG, 0, -190, 'BORROWED SPORTS JOIN EL DEPORTE (MASCULINE!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const loanItems = [
    ['el fútbol', 'football'], ['el tenis', 'tennis'], ['el voleibol', 'volleyball'],
    ['el hockey', 'h = Spanish j!'], ['el bádminton', 'stress bád-'], ['el rugby', 'rugby'],
    ['el golf', 'golf'], ['el pádel', 'padel'], ['el kárate', 'from Japanese'],
    ['el yoga', 'el despite -a!'], ['el baloncesto', 'balón + cesto'], ['el esquí', 'stressed -í'],
  ].map(([sp, note], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const b = G(loanG); tr(b, -214 + col * 214, -118 + row * 82);
    const isYoga = sp === 'el yoga';
    E('rect', { x: -99, y: -33, width: 198, height: 66, rx: 12, fill: isYoga ? 'rgba(245,183,49,0.22)' : '#1E224A', stroke: isYoga ? ES.gold : ES.sky, 'stroke-width': 2.5 }, b);
    T(b, 0, -3, sp, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 21, note, { size: 15, weight: 700, anchor: 'middle', fill: isYoga ? '#FFE45C' : '#93C5FD', font: FB });
    return b;
  });
  T(loanG, 0, 200, '**el deporte** is masculine → new borrowed sports take **el** by default!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* 4. Tilde's 6-Accent Patrol ('accents') */
  const accG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: ES.coral, 'stroke-width': 4 }, accG);
  T(accG, 0, -178, 'TILDE’S ACCENT PATROL — 6 EXAM ESSENTIALS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const accWords = [
    ['f**ú**tbol', 'accent on ú'], ['b**á**dminton', 'stress on bád-'],
    ['k**á**rate', 'accent on á'], ['esqu**í**', 'stressed -í'],
    ['nataci**ó**n', 'every -ción → ó'], ['equitaci**ó**n', 'every -ción → ó'],
  ].map(([w, sub], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const b = G(accG); tr(b, col === 0 ? -160 : 160, -92 + row * 94);
    E('rect', { x: -148, y: -36, width: 296, height: 74, rx: 14, fill: '#261433', stroke: '#FF6B8B', 'stroke-width': 3 }, b);
    T(b, 0, -2, w, { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(b, 0, 26, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });
    return b;
  });
  T(accG, 0, 188, 'Accents are part of the spelling — dropping them costs marks!', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* 5. Keep vs Drop Article + deportista ('article') */
  const artCard = esCard(d.fg,
    '**WHEN DO YOU KEEP EL / LA?**\n**KEEP IT** for a sport in general (subject or after **gustar**):\n**El tenis es divertido.** · **Me encanta la natación.**\n**El yoga es relajante.**\n**DROP IT** usually after **hacer**: **Hago natación. Hago yoga.**\n\nHandy words: **el deporte** (sport) · **deportista** (sporty, boys & girls):\n**Soy muy deportista. Mi hermana no es nada deportista.**',
    { w: 705, size: 22, tab: 'ARTICLE RULE', tabCol: '#6D28D9', stroke: ES.lilac, boldFill: '#FFE45C' });

  /* 6. Worked Example 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED EXAMPLE 1 — GENDER DETECTIVE**\nGive article & meaning: **___ equitación**\n1. Ending **-ción** → ALWAYS feminine (**la**)\n2. **equ-** links to “equestrian” (horses)\n→ **la equitación** — horse riding\n\nYour turn (cycling, **-ismo** → masc.): **el ciclismo**',
    { w: 695, size: 23, tab: 'WORKED EXAMPLE 1', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked Example 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED EXAMPLE 2 — SPORT IN GENERAL**\nTranslate: “Gymnastics is difficult.”\n1. **gimnasia** ends in **-a** → feminine (**la**)\n2. Keep **la** for a sport in general; **difícil** doesn’t change\n→ **La gimnasia es difícil.**\n\nYour turn (“Sailing is relaxing”): **La vela es relajante.**',
    { w: 695, size: 23, tab: 'WORKED EXAMPLE 2', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('gender') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('loans') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('accents') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('article') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(genCmp, at('gender') + 0.06, end('gender') + 0.2, 780, 375);
  d.pop(loanG, at('loans') + 0.06, end('loans') + 0.2, 775, 385);
  d.pop(accG, at('accents') + 0.06, end('accents') + 0.2, 780, 380);
  d.pop(artCard, at('article') + 0.06, end('article') + 0.2, 775, 380);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    cogData.forEach((b, i) => op(b, P(t, mid('discovery', 0.04 + i * 0.08), 0.20, pop)));
    op(femBar, P(t, mid('discovery', 0.62), 0.25, pop));
    loanItems.forEach((b, i) => op(b, P(t, mid('loans', 0.04 + i * 0.06), 0.20, pop)));
    accWords.forEach((b, i) => op(b, P(t, mid('accents', 0.08 + i * 0.11), 0.22, pop)));
  };
});
