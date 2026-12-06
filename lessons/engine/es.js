/* Spanish kit: recurring cast, sets and visual props of ¡NO ME DIGAS!, the Claude-inspired
   Sitcom for Year 8 Spanish. Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "es"].
   Every top-level name here starts with `es` or `ES`. */

const ES = {
  ink: '#1E293B', navy: '#121324',
  gold: '#F5B731', coral: '#FF6B6B', teal: '#2EC4B6', sky: '#5AB4E0',
  lilac: '#A882FF', cream: '#FFF7EB', good: '#56D69B', bad: '#FF6B6B',
};

const ES_CAST = {
  sam:   { name: 'SAM CHEN, 13', role: 'Year 8 · Marina Cove School · Invents wild literal Spanglish.' },
  cruz:  { name: 'SEÑORA CRUZ', role: 'Spanish Teacher · Fixes ser vs estar & tenses in one beat.' },
  tilde: { name: 'TILDE', role: 'Accent-mark sprite · Insists hablo and habló are NOT the same.' },
  verbo: { name: 'VERBO', role: 'Theatrical verb-chart book · Cape flares for every boot verb.' },
  sol:   { name: 'SOL', role: 'Sunny pocket guidebook · Compares Singapore & Spain daily.' },
};

const ES_TINT = {
  sam:   ['#2E1B12', '#573320'], cruz:  ['#0F2F2E', '#1E5B57'],
  tilde: ['#361124', '#662144'], verbo: ['#1E1638', '#3B2B6B'],
  sol:   ['#33260F', '#61481B'], narr:  ['#14152E', '#252754'],
};

function esConf(parent, who) { const c = ES_TINT[who] || ES_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function esLower(parent, kind) { const c = ES_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

function esPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function esOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function esView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function esOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function esShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

function esWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function esCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === 'sam') {
    c = scMake(parent, Object.assign(S, { seed: 16, bob: 2.2,
      draw: g => {
        const skin = '#EBC09C', hair = '#241B18';
        E('path', { d: 'M-100,140 Q-96,60 -40,50 L40,50 Q96,60 100,140 Z', fill: '#0284C7', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-26,50 L0,114 L26,50 Z', fill: '#FEF3C7', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -30, rx: 72, ry: 78, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-78,-112 0,-118 Q78,-112 74,-34 Q44,-82 0,-76 Q-46,-84 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -22, eye: 14, gap: 50, mouthW: 34, mouthY: 32, lidCol: '#D4A884' },
      sweat: [[-70, -70], [72, -62]],
    }));
  } else if (kind === 'cruz') {
    c = scMake(parent, Object.assign(S, { seed: 24, bob: 1.5, mood: o.mood || 'neutral',
      draw: g => {
        const skin = '#DFB089', hair = '#261816';
        E('path', { d: 'M-84,-24 Q-92,46 -70,70 L70,70 Q92,46 84,-24 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('path', { d: 'M-104,140 Q-100,58 -42,48 L42,48 Q100,58 104,140 Z', fill: '#B91C1C', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-30,48 L0,118 L30,48 Z', fill: '#FFF7EB', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 80, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-76,-110 0,-114 Q76,-110 74,-34 Q52,-76 0,-74 Q-52,-76 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#C89872' },
      sweat: [[-68, -76], [70, -70]],
    }));
  } else if (kind === 'tilde') {
    c = scMake(parent, Object.assign(S, { seed: 35, bob: 8, mood: o.mood || 'happy',
      draw: g => {
        // floating wavy accent-mark sprite
        E('path', { d: 'M-96,-14 C-68,-92 -12,-96 0,-56 C12,-16 68,-20 96,-88 C108,24 68,88 0,88 C-68,88 -108,42 -96,-14 Z', fill: ball('#FF6B8B', '#BE185D'), stroke: SC_INK, 'stroke-width': 5 }, g);
        T(g, 0, -52, 'á  é  ñ  ¿?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      },
      face: { x: 0, y: 4, eye: 15, gap: 52, mouthW: 34, mouthY: 36, lidCol: '#DB2777' },
      sweat: [[-78, -48], [78, -48]],
    }));
  } else if (kind === 'verbo') {
    c = scMake(parent, Object.assign(S, { seed: 46, bob: 5, mood: o.mood || 'smug',
      draw: g => {
        // theatrical cape behind verb book
        E('path', { d: 'M-96,-64 L-126,120 L126,120 L96,-64 Z', fill: '#DC2626', stroke: SC_INK, 'stroke-width': 4 }, g);
        // hardcover verb chart book
        E('rect', { x: -84, y: -102, width: 168, height: 204, rx: 16, fill: linGrad('#8B5CF6', '#4C1D95', true), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('rect', { x: -84, y: -102, width: 22, height: 204, rx: 8, fill: '#F5B731', stroke: SC_INK, 'stroke-width': 3.5 }, g);
        T(g, 10, -68, '-AR · -ER · -IR', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
      },
      face: { x: 8, y: -6, eye: 15, gap: 52, mouthW: 34, mouthY: 42, lidCol: '#6D28D9' },
      sweat: [[-76, -66], [76, -66]],
    }));
  } else if (kind === 'sol') {
    let raysG = null;
    c = scMake(parent, Object.assign(S, { seed: 57, bob: 6, mood: o.mood || 'happy',
      draw: g => {
        raysG = G(g);
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * TAU;
          E('line', { x1: (Math.cos(a) * 86).toFixed(1), y1: (Math.sin(a) * 86).toFixed(1), x2: (Math.cos(a) * 112).toFixed(1), y2: (Math.sin(a) * 112).toFixed(1), stroke: '#F59E0B', 'stroke-width': 9, 'stroke-linecap': 'round' }, raysG);
        }
        E('circle', { cx: 0, cy: 0, r: 84, fill: ball('#FDE047', '#D97706'), stroke: SC_INK, 'stroke-width': 5 }, g);
      },
      face: { x: 0, y: -4, eye: 15, gap: 52, mouthW: 36, mouthY: 36, lidCol: '#EAB308' },
      sweat: [[-74, -54], [74, -54]],
      upd: (t) => { raysG.setAttribute('transform', `rotate(${((t * 14) % 360).toFixed(1)} 0 0)`); },
    }));
  } else throw new Error('esCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function esTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1F1533', '#0D0E1F', true) }, g);
  const logo = G(g); tr(logo, 600, 290);
  const kTag = chip(logo, 'CLAUDE-INSPIRED SITCOM · YEAR 8 SPANISH', { size: 24, fill: '#45121B', stroke: '#F5B731', sw: 3, color: '#F5B731' });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, '¡NO ME DIGAS!', { size: 96, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  esOutline(t1, '#1F1533', 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 38, weight: 700, anchor: 'middle', fill: '#FFF7EB' });
  g.logo = logo; g.ep = ep;
  g.set = p => { const q = pop(clamp(p)); op(logo, clamp(p * 2.5)); tr(logo, 600, 280, Math.max(0.01, 0.72 + 0.28 * q)); };
  g.set(1);
  return g;
}

/* ---------- sets ---------- */
function esClassroom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#FDF1DF', '#EDD8BC', true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#9A6340' }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#6E442A' }, g);
  // Spanish flag bunting along top
  ['#DC2626', '#FACC15', '#DC2626', '#FACC15', '#DC2626', '#FACC15'].forEach((col, i) => {
    const bx = 90 + i * 170;
    E('polygon', { points: `${bx},0 ${bx + 70},0 ${bx + 35},56`, fill: col, stroke: SC_INK, 'stroke-width': 2.5 }, g);
  });
  // whiteboard
  E('rect', { x: 320, y: 96, width: 660, height: 356, rx: 10, fill: '#7C2D12', stroke: '#431407', 'stroke-width': 4 }, g);
  E('rect', { x: 334, y: 110, width: 632, height: 328, rx: 4, fill: '#FAF9F6' }, g);
  T(g, 945, 144, 'S3 · ESPAÑOL', { size: 22, weight: 800, anchor: 'end', fill: '#B91C1C' });
  const post = (x, y, w, h, col, lines) => {
    const p = G(g); tr(p, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 8, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p);
    lines.forEach((l, k) => T(p, w / 2, 38 + k * 30, l, { size: 21, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(56, 160, 210, 112, '#FDE68A', ['SER vs ESTAR', 'hay vs está']);
  post(68, 305, 194, 118, '#BAE6FD', ['3 TENSES', 'fui · voy · voy a']);
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#8B4513', stroke: '#431407', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#6E370F', stroke: '#431407', 'stroke-width': 4 }, desk);
  g.upd = () => {};
  return g;
}

function esStageBg(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#181936', '#0C0D1F', true) }, g);
  E('rect', { x: 0, y: 615, width: 1200, height: 135, fill: '#111229' }, g);
  E('line', { x1: 0, y1: 615, x2: 1200, y2: 615, stroke: '#3D417A', 'stroke-width': 3 }, g);
  g.upd = () => {};
  return g;
}

/* ---------- Spanish-on-screen props ---------- */
function esCard(parent, text, o) {
  o = o || {};
  const w = o.w || 660, size = o.size || 30, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = esWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(20,22,48,0.96)', stroke: o.stroke || ES.gold, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || '#FFE45C' }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 24, fill: o.tabCol || '#B91C1C', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function esVerbTable(parent, title, rows, o) {
  o = o || {};
  const w = o.w || 680, rowH = 48, h = 76 + rows.length * rowH + 18, accent = o.stroke || ES.lilac, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(20,22,48,0.97)', stroke: accent, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 42, title, { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  rows.forEach((r, i) => {
    const ry = -h / 2 + 78 + i * rowH;
    if (r.boot) E('rect', { x: -w / 2 + 20, y: ry - 26, width: w - 40, height: rowH - 6, rx: 10, fill: 'rgba(245,183,49,0.18)' }, g);
    T(g, -w / 2 + 34, ry + 6, r.pronoun || '', { size: 21, weight: 700, fill: '#94A3B8', font: FB });
    T(g, -20, ry + 6, r.form || '', { size: 24, weight: 800, fill: r.boot ? '#FFE45C' : '#FFFFFF' });
    if (r.gloss) T(g, w / 2 - 30, ry + 6, r.gloss, { size: 19, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  g.w = w; g.h = h;
  return g;
}

function esFormula(parent, title, blocks, o) {
  o = o || {};
  const w = o.w || 760, h = 195, gap = 12, n = blocks.length, bw = (w - 40 - gap * (n - 1)) / n, g = G(parent);
  const cols = [ES.sky, ES.gold, ES.teal, ES.coral, ES.lilac];
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(18,20,44,0.96)', stroke: o.stroke || ES.gold, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 38, title, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  blocks.forEach((b, i) => {
    const bx = -w / 2 + 20 + i * (bw + gap), col = b.col || cols[i % cols.length];
    E('rect', { x: bx, y: -h / 2 + 54, width: bw, height: 118, rx: 14, fill: '#1E224A', stroke: col, 'stroke-width': 3 }, g);
    T(g, bx + bw / 2, -h / 2 + 82, b.role || '', { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(g, bx + bw / 2, -h / 2 + 122, b.text || '', { size: b.size || 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (b.sub) T(g, bx + bw / 2, -h / 2 + 152, b.sub, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  g.w = w; g.h = h;
  return g;
}

function esCompare(parent, left, right, o) {
  o = o || {};
  const w = o.w || 740, half = w / 2 - 10, g = G(parent);
  const drawCol = (cx, colData, stroke, defaultCol) => {
    const lines = esWrap(colData.body, 24, half - 40, FB, 700);
    const h = Math.max(225, 76 + lines.length * 34 + 22);
    E('rect', { x: cx - half / 2, y: -h / 2, width: half, height: h, rx: 18, fill: 'rgba(20,22,48,0.96)', stroke, 'stroke-width': 3.5 }, g);
    T(g, cx, -h / 2 + 40, colData.title, { size: 24, weight: 800, anchor: 'middle', fill: stroke });
    lines.forEach((l, i) => T(g, cx - half / 2 + 20, -h / 2 + 80 + i * 34, l, { size: 23, weight: 700, fill: '#F8FAFC', boldFill: defaultCol, font: FB }));
  };
  drawCol(-w / 4 - 4, left, left.col || ES.bad, '#FCA5A5');
  drawCol(w / 4 + 4, right, right.col || ES.good, '#56D69B');
  return g;
}

function esStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 48, FD, 800) + 60;
  E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: 'rgba(18,19,36,0.78)', stroke: col, 'stroke-width': 7 }, inner);
  T(inner, 0, 16, text, { size: 48, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.0, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function esQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1C1938', '#0C0D1E', true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || ES.gold, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: '#22214A', stroke: ES.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: ES.gold });
  esOutline(head, '#161530', 12);
  const sub = T(Lfg, 720, 410, 'Say each Spanish answer out loud before it appears.', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: ES.gold });
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = esCast(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = esCard(Lfg, strip(ql.cap), { w: 690, size: 31, tab: 'QUESTION ' + k, tabCol: '#B91C1C', stroke: ES.gold });
    const ac = al ? esCard(Lfg, strip(al.cap), { w: 690, size: 29, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, ES.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? esCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 32, stroke: ES.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      esPop(qc, t, at(qid), 760, 315);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) esPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) esPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function esDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => { const g = esCast(castL, kind, o || {}); people[kind] = g; op(g, 0); return g; };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : esLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = esConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = esShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    esView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else esOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
