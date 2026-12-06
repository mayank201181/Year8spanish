/* Scene 3: Ser vs estar (serestar).
   Showpiece: Custom SVG SER (DOCTOR) vs ESTAR (PLACE) Split Board with all
   6 DOCTOR letters & 5 PLACE letters and authentic examples from guide.ts.
   Also covers 6-sentence sort discovery, Latin roots (esse vs stare) + rhyme,
   permanent location rule + event exception, hay vs está, meaning-flip adjectives, and worked examples. */
scene('serestar', S => {
  const { at, end, mid } = S;
  const d = esDirector(S);

  d.add('stage', esStageBg(d.bg));
  d.add('room', esClassroom(d.bg));
  d.who('sam'); d.who('cruz'); d.who('verbo'); d.who('sol'); d.who('tilde');

  /* 1. Discovery: 6-Sentence Sort ('discovery') */
  const discCmp = esCompare(d.fg,
    { title: 'ES (SER) GROUP', col: ES.sky, body: '**Mi piso es moderno.**\n(what it is like)\n**Mi hermano es simpático.**\n(characteristic)\n**Es la una.** (time)' },
    { title: 'ESTÁ (ESTAR) GROUP', col: ES.gold, body: '**Mi piso está en Bukit Timah.**\n(where it is)\n**Hoy está cansado.**\n(how he feels now)\n**Sevilla está en el sur.**' },
    { w: 730 });

  /* 2. Latin Roots + Rhyme ('rule') */
  const ruleCard = esCard(d.fg,
    '**TWO LATIN ROOTS — TWO JOBS**\n**Ser** (Latin **esse**, “to be”) → **WHAT** something is\n(identity, characteristics, origin, time)\n**Estar** (Latin **stare**, “to stand”) → **WHERE** it stands\nand **HOW** it is right now!\n\nHOOK: **How you feel and where you are — use estar!**',
    { w: 705, size: 23, tab: 'THE GOLDEN RULE', tabCol: '#0F766E', stroke: ES.teal, boldFill: '#FFE45C' });

  /* 3. Showpiece: Custom SVG SER (DOCTOR) vs ESTAR (PLACE) Split Board ('doctorplace') */
  const dpG = G(d.fg);
  E('rect', { x: -358, y: -252, width: 716, height: 504, rx: 22, fill: 'rgba(18,20,44,0.97)', stroke: ES.gold, 'stroke-width': 4 }, dpG);
  T(dpG, 0, -212, 'SER (DOCTOR)  vs  ESTAR (PLACE)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: SER (DOCTOR)
  E('rect', { x: -340, y: -190, width: 330, height: 422, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: ES.sky, 'stroke-width': 3 }, dpG);
  E('rect', { x: -326, y: -178, width: 302, height: 42, rx: 10, fill: '#0369A1' }, dpG);
  T(dpG, -175, -150, 'SER = DOCTOR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const docRows = [
    ['D', 'Description', 'Mi casa es grande.'],
    ['O', 'Occupation', 'Mi padre es médico.'],
    ['C', 'Characteristic', 'Mi hermano es simpático.'],
    ['T', 'Time / Date', 'Son las ocho. Es lunes.'],
    ['O', 'Origin', 'Soy de Singapur.'],
    ['R', 'Relationship', 'Carmen es mi prima.'],
  ].map(([ch, lbl, ex], i) => {
    const r = G(dpG); tr(r, -175, -108 + i * 56);
    E('rect', { x: -148, y: -20, width: 34, height: 34, rx: 8, fill: ES.sky }, r);
    T(r, -131, 4, ch, { size: 21, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -104, -4, lbl, { size: 17, weight: 800, fill: '#BAE6FD' });
    T(r, -104, 17, ex, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  // Right box: ESTAR (PLACE)
  E('rect', { x: 10, y: -190, width: 330, height: 422, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: ES.gold, 'stroke-width': 3 }, dpG);
  E('rect', { x: 24, y: -178, width: 302, height: 42, rx: 10, fill: '#B45309' }, dpG);
  T(dpG, 175, -150, 'ESTAR = PLACE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const plcRows = [
    ['P', 'Position', 'El parque está al lado.'],
    ['L', 'Location', 'Mi colegio está cerca.'],
    ['A', 'Action (now)', 'What is happening now'],
    ['C', 'Condition', 'La cocina está sucia.'],
    ['E', 'Emotion', 'Estoy cansado hoy.'],
  ].map(([ch, lbl, ex], i) => {
    const r = G(dpG); tr(r, 175, -102 + i * 66);
    E('rect', { x: -148, y: -22, width: 34, height: 36, rx: 8, fill: ES.gold }, r);
    T(r, -131, 3, ch, { size: 21, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, -104, -5, lbl, { size: 18, weight: 800, fill: '#FDE68A' });
    T(r, -104, 18, ex, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* 4. Permanent Location Rule + Event Exception ('locationtrap') */
  const locCard = esCard(d.fg,
    '**LOCATION ALWAYS TAKES ESTAR — EVEN CITIES!**\n**Madrid está en el centro de España.**\n(Rule is about WHERE, not how long!)\n\nOne exception — **events** taking place use **ser**:\n**La fiesta es en mi casa.**\nPair both: **Mi piso es pequeño pero está en el centro.**',
    { w: 700, size: 22, tab: 'LOCATION ALERT', tabCol: '#B45309', stroke: ES.gold, boldFill: '#FFE45C' });
  const locStamp = esStamp(d.fg, 'LOCATION = ESTAR!', '#F5B731');

  /* 5. Hay vs está ('hayvsesta') */
  const hayCmp = esCompare(d.fg,
    { title: 'HAY — SOMETHING NEW', col: ES.teal, body: '“There is / there are”\n\n**En mi barrio hay un parque.**\n(introduces a park)\n\nAge uses NEITHER:\n**Tengo doce años.** (tener!)' },
    { title: 'ESTÁ — KNOWN LOCATION', col: ES.gold, body: 'Where a specific thing is:\n\n**El parque está al lado del colegio.**\n(locates THE park!)\n\nAnswer to **¿Dónde está?**' },
    { w: 730 });

  /* 6. Meaning-Flip Adjectives ('flip') */
  const flipCmp = esCompare(d.fg,
    { title: 'WITH SER (CHARACTERISTIC)', col: ES.sky, body: '**Mi hermano es aburrido.**\n= He is **boring** (always!)\n\n**La tortilla es rica.**\n= Delicious as a dish.' },
    { title: 'WITH ESTAR (RIGHT NOW)', col: ES.coral, body: '**Mi hermano está aburrido.**\n= He is **bored** (right now!)\n\n**Esta tortilla está muy rica.**\n= Tastes delicious now!' },
    { w: 730 });

  /* 7. Worked Examples ('worked') */
  const wCard = esCard(d.fg,
    '**WORKED EXAMPLES — SER vs ESTAR**\n1. “My town is small & quiet, and near the coast”:\n→ **Mi pueblo es pequeño y tranquilo, y está cerca de la costa.**\n2. “My bedroom is untidy today” (state now → **estar**):\n→ **Mi dormitorio está desordenado hoy.**\n3. Plural locations: **Mis abuelos están…** · **Las tiendas están…**',
    { w: 705, size: 22, tab: 'WORKED PRACTICE', tabCol: '#0F766E', stroke: ES.good, boldFill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { sam: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('rule') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('doctorplace') - 0.05, { set: 'stage', cast: { verbo: { x: 205, y: 470, s: 0.94, mood: 'smug' } } })
    .shot(at('locationtrap') - 0.05, { set: 'stage', cast: { sol: { x: 210, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hayvsesta') - 0.05, { conf: 'tilde', cast: { tilde: { x: 255, y: 445, s: 1.04, mood: 'smug' } } })
    .shot(at('flip') - 0.05, { conf: 'sam', cast: { sam: { x: 255, y: 465, s: 1.02, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { cruz: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(discCmp, at('discovery') + 0.06, end('discovery') + 0.2, 780, 375);
  d.pop(ruleCard, at('rule') + 0.06, end('rule') + 0.2, 775, 375);
  d.pop(dpG, at('doctorplace') + 0.06, end('doctorplace') + 0.2, 775, 392);
  d.pop(locCard, at('locationtrap') + 0.06, end('locationtrap') + 0.2, 775, 345);
  d.pop(hayCmp, at('hayvsesta') + 0.06, end('hayvsesta') + 0.2, 780, 375);
  d.pop(flipCmp, at('flip') + 0.06, end('flip') + 0.2, 780, 375);
  d.pop(wCard, at('worked') + 0.06, end('worked') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    docRows.forEach((r, i) => op(r, P(t, mid('doctorplace', 0.05 + i * 0.07), 0.20, pop)));
    plcRows.forEach((r, i) => op(r, P(t, mid('doctorplace', 0.45 + i * 0.08), 0.20, pop)));
    const stOn = t >= mid('locationtrap', 0.45) && t <= end('locationtrap') + 0.2;
    op(locStamp, stOn ? 1 : 0);
    if (stOn) { tr(locStamp, 775, 580, 0.84); locStamp.set(P(t, mid('locationtrap', 0.45), 0.36, linear)); }
  };
});
