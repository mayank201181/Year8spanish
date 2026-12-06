/* Scene 4: TV, films and music (media).
   Covers discovery (divertido / divertidas / divertidos + es vs son),
   8 TV programme genres (los programas + La casa de papel),
   Films (fixed de-labels vs agreeing románticas) & Music (la música + Rosalía),
   7-adjective 4-form vs 2-form agreement matrix + Es guay + opinion openers,
   4 watch-out traps (el programa, las noticias, una serie, favorito/a/os/as),
   and worked examples. */
scene('media', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('room', esClassroom(d.bg));
  d.add('stage', esStageBg(d.bg));
  d.who('sam'); d.who('sol'); d.who('cruz'); d.who('tilde'); d.who('verbo');

  /* 1. Discovery: Agreement in 3 sentences ('discovery') */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -190, 'SPOT THE AGREEMENT: VERB + ADJECTIVE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dRows = [
    ['Me gusta **el rap** porque **es divertido**.', 'masc. sing. → es + -o', ES.sky],
    ['Me gustan **las comedias** porque **son divertidas**.', 'fem. pl. → son + -as', ES.coral],
    ['Me encantan **los dibujos animados** porque **son divertidos**.', 'masc. pl. → son + -os', ES.gold],
  ].map(([sp, tag, col], i) => {
    const r = G(discG); tr(r, 0, -110 + i * 102);
    E('rect', { x: -324, y: -40, width: 648, height: 84, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -6, sp, { size: 20, weight: 800, fill: '#FFFFFF', boldFill: col });
    T(r, -304, 24, tag, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });
  const dFoot = G(discG); tr(dFoot, 0, 192);
  E('rect', { x: -324, y: -24, width: 648, height: 48, rx: 10, fill: 'rgba(46,196,182,0.18)', stroke: ES.teal, 'stroke-width': 2.5 }, dFoot);
  T(dFoot, 0, 7, 'One thing → **es** · Several things → **son** · Adjective copies the noun!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 2. 8 TV Genres ('tv') */
  const tvG = G(d.fg);
  E('rect', { x: -356, y: -242, width: 712, height: 484, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.sky, 'stroke-width': 4 }, tvG);
  T(tvG, 0, -198, 'EIGHT TV GENRES (LOS PROGRAMAS)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tvItems = [
    ['los dibujos animados', 'cartoons (MX: caricaturas)', ES.gold],
    ['las comedias', 'comedies', ES.coral],
    ['los documentales', 'documentaries', ES.sky],
    ['las series', 'series (sing: una serie)', ES.teal],
    ['los concursos', 'game / quiz shows', ES.lilac],
    ['las noticias', 'the news (ALWAYS plural!)', ES.bad],
    ['los programas de deportes', 'sports programmes', ES.sky],
    ['las telenovelas', 'soap operas', ES.coral],
  ].map(([sp, en, col], i) => {
    const colI = i % 2, rowI = Math.floor(i / 2);
    const b = G(tvG); tr(b, colI === 0 ? -166 : 166, -124 + rowI * 82);
    E('rect', { x: -156, y: -33, width: 312, height: 68, rx: 12, fill: '#1E224A', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, -142, -5, sp, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(b, -142, 20, en, { size: 15, weight: 700, fill: col, font: FB });
    return b;
  });
  const tvFoot = G(tvG); tr(tvFoot, 0, 198);
  E('rect', { x: -324, y: -24, width: 648, height: 48, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, tvFoot);
  T(tvFoot, 0, 7, 'Streaming hit: **Mi serie favorita es La casa de papel.**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 3. Films & Music ('filmsmusic') */
  const fmCmp = esCompare(d.fg,
    { title: 'FILMS (LAS PELÍCULAS)', col: ES.gold, body: '**de** + noun labels NEVER change:\n**de acción · de terror**\n**de ciencia ficción**\n**de aventuras · de animación**\n\nReal adjective AGREES:\n**las películas románticas** ✓' },
    { title: 'MUSIC (LA MÚSICA)', col: ES.teal, body: '**la música pop / rap / rock**\n**la música clásica / electrónica**\nOn their own: **el pop, el rap, el rock**\n\nSpanish music spotlight:\n**Me chifla Rosalía porque\nsu música es original.**' },
    { w: 730 });

  /* 4. 7-Adjective Agreement Matrix ('adjectives') */
  const adjG = G(d.fg);
  E('rect', { x: -356, y: -244, width: 712, height: 488, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.lilac, 'stroke-width': 4 }, adjG);
  T(adjG, 0, -200, 'OPINION ADJECTIVES (ALWAYS AFTER THE NOUN!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const headers = ['English', 'masc. sg.', 'fem. sg.', 'masc. pl.', 'fem. pl.'];
  const hx = [-278, -140, -18, 114, 250];
  headers.forEach((h, i) => T(adjG, hx[i], -162, h, { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB }));

  const adjRows = [
    ['fun', 'divertido', 'divertida', 'divertidos', 'divertidas', false],
    ['boring', 'aburrido', 'aburrida', 'aburridos', 'aburridas', false],
    ['funny', 'gracioso', 'graciosa', 'graciosos', 'graciosas', false],
    ['silly', 'tonto', 'tonta', 'tontos', 'tontas', false],
    ['exciting', 'emocionante', 'emocionante', 'emocionantes', 'emocionantes', true],
    ['interesting', 'interesante', 'interesante', 'interesantes', 'interesantes', true],
    ['relaxing', 'relajante', 'relajante', 'relajantes', 'relajantes', true],
  ];
  adjRows.forEach((row, ri) => {
    const ry = -126 + ri * 44;
    const isTwo = row[5];
    E('rect', { x: -336, y: ry - 20, width: 672, height: 38, rx: 8, fill: isTwo ? 'rgba(46,196,182,0.14)' : 'rgba(255,255,255,0.05)' }, adjG);
    T(adjG, hx[0], ry + 5, row[0], { size: 16, weight: 800, anchor: 'middle', fill: isTwo ? '#5EEAD4' : '#FFE45C', font: FB });
    for (let ci = 1; ci <= 4; ci++) {
      T(adjG, hx[ci], ry + 5, row[ci], { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    }
  });
  E('rect', { x: -336, y: 184, width: 672, height: 44, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: ES.gold, 'stroke-width': 2.5 }, adjG);
  T(adjG, 0, 212, 'Informal: **Es guay.** · Openers: **Creo que… / Pienso que… / En mi opinión…**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* 5. Watch-Out Traps ('watchout') */
  const watchG = G(d.fg);
  E('rect', { x: -355, y: -236, width: 710, height: 472, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.coral, 'stroke-width': 4 }, watchG);
  T(watchG, 0, -190, 'TILDE’S FOUR MEDIA WATCH-OUT TRAPS', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wRows = [
    ['1. el programa (MASCULINE!)', 'Greek -ma word (like el problema): **mi programa favorito**', ES.sky],
    ['2. las noticias (ALWAYS PLURAL!)', 'News “are” boring: **las noticias son aburridas** ✓', ES.bad],
    ['3. una serie vs dos series', 'Singular has NO -s (unlike English “series”): **una serie**', ES.teal],
    ['4. favorito agrees too!', '**mi cantante favorito / favorita** · **mis películas favoritas**', ES.gold],
  ].map(([hd, bd, col], i) => {
    const r = G(watchG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -322, y: -38, width: 644, height: 78, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, r);
    T(r, -302, -6, hd, { size: 21, weight: 800, fill: col });
    T(r, -302, 24, bd, { size: 18, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* 6. Worked 1 ('worked1') */
  const w1Card = esCard(d.fg,
    '**WORKED TV OPINIONS:**\n“I don’t like the news because it is boring”:\n**No me gustan las noticias porque son aburridas.**\n(**las noticias** = fem. pl. → **gustan**, **son**, **aburridas**!)\n\n“Game shows are boring” (**los concursos** = masc. pl.):\n**Los concursos son aburridos.**',
    { w: 705, size: 23, tab: 'WORKED EXAMPLES (1/2)', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* 7. Worked 2 ('worked2') */
  const w2Card = esCard(d.fg,
    '**WORKED FILMS & MUSIC:**\n“I love horror films because they are exciting”:\n**Me encantan las películas de terror porque son emocionantes.**\n(**de terror** stays fixed; **emocionante** + **-s** → **emocionantes**!)\n\n“I like classical music because it is relaxing”:\n**Me gusta la música clásica porque es relajante.**',
    { w: 705, size: 23, tab: 'WORKED EXAMPLES (2/2)', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tv') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('filmsmusic') - 0.05, { set: 'stage', cast: { sol: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('adjectives') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('watchout') - 0.05, { conf: 'tilde', cast: { tilde: { x: 250, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discG, at('discovery') + 0.06, end('discovery') + 0.2, 775, 385);
  d.pop(tvG, at('tv') + 0.06, end('tv') + 0.2, 775, 390);
  d.pop(fmCmp, at('filmsmusic') + 0.06, end('filmsmusic') + 0.2, 778, 380);
  d.pop(adjG, at('adjectives') + 0.06, end('adjectives') + 0.2, 775, 390);
  d.pop(watchG, at('watchout') + 0.06, end('watchout') + 0.2, 780, 385);
  d.pop(w1Card, at('worked1') + 0.06, end('worked1') + 0.2, 775, 375);
  d.pop(w2Card, at('worked2') + 0.06, end('worked2') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    dRows.forEach((r, i) => op(r, P(t, mid('discovery', 0.06 + i * 0.22), 0.22, pop)));
    op(dFoot, P(t, mid('discovery', 0.72), 0.24, pop));
    tvItems.forEach((b, i) => op(b, P(t, mid('tv', 0.04 + i * 0.09), 0.20, pop)));
    op(tvFoot, P(t, mid('tv', 0.76), 0.24, pop));
    wRows.forEach((r, i) => op(r, P(t, mid('watchout', 0.05 + i * 0.19), 0.22, pop)));
  };
});
