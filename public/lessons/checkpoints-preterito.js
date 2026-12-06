/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["el pretérito", "tense for finished actions at a definite time in the past", "es-ES"], ["Preterite accents", "essential on forms like habló, but illegal on vi, fui, and fue"], ["Time-frame agreement", "the verb tense must match the past, present, or future time phrase"]],
      qs: [
        { q: "What is the Spanish preterite tense (el pretérito) used to describe?", o: ["Ongoing habits you normally do every week", "Finished actions at a definite time in the past", "Plans you are going to do tomorrow", "Actions happening right now at this moment"], a: 1, e: "El pretérito describes finished actions at a definite time in the past, such as what you did yesterday or last weekend." },
        { q: "Why did Sol call Sam's sentence 'Mañana fui al parque' a 'time-travel crash'?", o: ["Because 'fui' needs a written accent on the 'i'", "Because 'al parque' cannot be used with past verbs", "Because it mixes a future time phrase ('mañana') with a past verb ('fui')", "Because 'mañana' must always go at the end of a Spanish sentence"], a: 2, e: "'Mañana' is a future time phrase ('tomorrow'), while 'fui' is a past preterite verb, so the time frame and verb clash." }
      ]
    },
    arverbs: {
      title: "Regular -ar verbs in the preterite",
      words: [["-ar preterite endings", "-é, -aste, -ó, -amos, -asteis, -aron; accents on yo and él/ella only"], ["habló", "he/she spoke; accent moves stress to the end, unlike present 'hablo'", "es-ES"], ["hablaste", "you (tú) spoke; ends in -aste with no final -s or accent", "es-ES"], ["cenamos", "we have dinner or we had dinner; context decides the tense", "es-ES"], ["pensé", "I thought; -ar boot verbs lose their stem change in the preterite", "es-ES"], ["me levanté", "I got up; reflexive pronouns stay in front of the verb", "es-ES"]],
      qs: [
        { q: "In regular -ar preterite verbs, which two forms carry a written accent?", o: ["yo (-é) and él / ella (-ó)", "tú (-aste) and nosotros (-amos)", "yo (-é) and ellos (-aron)", "él / ella (-ó) and vosotros (-asteis)"], a: 0, e: "Only yo (-é) and él / ella (-ó) wear written accents in regular -ar preterite verbs, such as hablé and habló." },
        { q: "How do you say 'Did you listen to music on the bus?' using 'escuchar' (tú)?", o: ["¿Escuchastes música en el autobús?", "¿Escuchasté música en el autobús?", "¿Escuchas música en el autobús?", "¿Escuchaste música en el autobús?"], a: 3, e: "The tú preterite ending for regular -ar verbs is -aste, with no final -s and no written accent: escuchaste." }
      ]
    },
    erirverbs: {
      title: "Regular -er and -ir verbs",
      words: [["-er / -ir preterite endings", "-í, -iste, -ió, -imos, -isteis, -ieron; accents on yo and él/ella only"], ["comí", "I ate; regular -er and -ir verbs share the same endings", "es-ES"], ["vi", "I saw or watched (ver); one syllable, so never takes an accent", "es-ES"], ["comimos", "we ate; -er nosotros changes from present comemos to past comimos", "es-ES"], ["durmió", "he/she slept (dormir); -ir boot verbs shift in él/ella and ellos only", "es-ES"], ["llovió", "it rained (preterite of the -er verb llover)", "es-ES"]],
      qs: [
        { q: "Why do 'vi' and 'vio' (from 'ver') have no written accent in the preterite?", o: ["Because 'ver' is an -ar verb in disguise", "Because they are one-syllable words, so no accent is needed", "Because only -ir verbs ever take accents in the preterite", "Because accents are only used on plural verb forms"], a: 1, e: "Vi and vio are each one syllable ('one beat, no hat'), so ver takes no accents at all in the preterite." },
        { q: "How do you say 'We lost the match' in Spanish using 'perder' (-er)?", o: ["Perdemos el partido.", "Pierdimos el partido.", "Perdimos el partido.", "Perdímos el partido."], a: 2, e: "Perder drops its boot in the preterite and takes the -er/-ir nosotros ending -imos with no accent: Perdimos el partido." }
      ]
    },
    spelling: {
      title: "Spelling changes: jugué, toqué, empecé",
      words: [["toqué", "I played an instrument; -car changes to -qué in yo only", "es-ES"], ["jugué", "I played; -gar changes to -gué in yo only (silent u)", "es-ES"], ["empecé", "I started; -zar changes to -cé in yo only, no boot", "es-ES"], ["jugó", "he/she played; non-yo forms stay regular with no boot", "es-ES"], ["saqué", "I took out or took photos; sacar changes -car to -qué", "es-ES"], ["leyó", "he/she read; leer turns i into y in leyó and leyeron", "es-ES"]],
      qs: [
        { q: "In which person do -car, -gar, and -zar verbs change their spelling in the preterite?", o: ["Both the yo and él / ella forms, because both carry accents", "All six forms, to keep the verb stem completely identical", "Only the ellos form, to avoid three vowels in a row", "Only the yo form, because only -é starts with the letter e"], a: 3, e: "Only the yo preterite ending (-é) starts with e, so only yo changes spelling: toqué, jugué, empecé." },
        { q: "Which sentence correctly translates 'I arrived late, and my friends read a book' (using 'llegar' and 'leer')?", o: ["Llegé tarde, y mis amigos leieron un libro.", "Llegué tarde, y mis amigos leyeron un libro.", "Llegué tarde, y mis amigos leieron un libro.", "Llegé tarde, y mis amigos leyeron un libro."], a: 1, e: "Llegar (-gar) becomes llegué in the yo form, and leer turns i into y in ellos to avoid three vowels: leyeron." }
      ]
    },
    irregulars: {
      title: "Irregulars: fui, hice, tuve, estuve",
      words: [["fui", "I went (ir) or I was (ser); context decides, no accent", "es-ES"], ["fue", "it was or he/she went; fue + adjective means was, no accent", "es-ES"], ["hice", "I did or made (hacer); irregular stem with no accents", "es-ES"], ["hizo mucho calor", "it was very hot; past weather uses hizo + mucho, never fue", "es-ES"], ["tuve que", "I had to (tener + que + infinitive); no accent", "es-ES"], ["estuve", "I was (estar, e.g. location); u-family irregular with no accent", "es-ES"]],
      qs: [
        { q: "Both 'ir' (to go) and 'ser' (to be) share 'fui' and 'fue'. How do you tell the meaning apart?", o: ["Add a written accent to 'fuí' and 'fué' whenever they mean 'went'", "'Fui' always means 'I went', while 'fue' always means 'it was'", "Context decides: 'fui / fue + a + place' means went, and 'fue + adjective' means was", "'Fui' only belongs to 'ir', while 'ser' uses 'estuve' in the preterite"], a: 2, e: "Ir and ser share identical accent-free forms: 'fui / fue + a + place' means went, while 'fue + adjective' means was." },
        { q: "How do you correctly say 'Yesterday it was very hot' in Spanish?", o: ["Ayer hizo mucho calor.", "Ayer fue muy calor.", "Ayer hico mucho calor.", "Ayer hizó mucho calor."], a: 0, e: "Past weather with calor uses hacer (hizo, spelt with z and no accent) plus mucho, never fue or muy." }
      ]
    },
    timephrases: {
      title: "Past time phrases & opinions",
      words: [["anoche", "last night (past time phrase signalling the preterite)", "es-ES"], ["la semana pasada", "last week; pasado agrees with feminine semana as pasada", "es-ES"], ["hace dos días", "two days ago; hace always goes before the time amount", "es-ES"], ["primero, luego, al final", "first, then, in the end; sequencers for telling a story", "es-ES"], ["lo pasé bomba", "I had a brilliant time; plural we form is lo pasamos bomba", "es-ES"], ["me gustaron", "I liked (plural); use me gustó for singular, me gustaron for plural", "es-ES"]],
      qs: [
        { q: "How do you say 'two days ago' and 'last week' in Spanish?", o: ["dos días hace / la semana pasado", "hace dos días / la semana pasada", "hace dos días / la semana pasado", "dos días hace / la semana pasada"], a: 1, e: "Hace always goes before the amount of time (hace dos días), and pasado agrees with feminine semana (la semana pasada)." },
        { q: "Which sentence correctly expresses 'I liked the churros' in the preterite?", o: ["Me gustó los churros.", "Me gustan los churros.", "Lo pasé los churros.", "Me gustaron los churros."], a: 3, e: "Los churros is plural, so you must use the plural preterite form me gustaron, never me gustó." }
      ]
    },
    threetenses: {
      title: "Three time frames together",
      words: [["Three time frames", "past (preterite), present, and near future; the verb carries the tense"], ["Near future tense", "present tense of ir + a + infinitive; only ir changes person"], ["voy a ir", "I am going to go (future of ir; past fui, present voy)", "es-ES"], ["va a jugar", "he/she is going to play; only ir changes, infinitive stays jugar", "es-ES"], ["va a ser genial", "it is going to be great (future; past fue, present es)", "es-ES"], ["el fin de semana que viene", "next weekend (future time phrase; contrasts with el fin de semana pasado)", "es-ES"]],
      qs: [
        { q: "In the near future tense (ir + a + infinitive), what changes when you switch from 'yo' to 'mi hermano'?", o: ["Only the infinitive changes its ending, while 'voy' stays the same", "Both 'ir' and the infinitive change to match 'mi hermano'", "Only 'ir' changes (voy → va), while the infinitive stays unchanged", "You drop 'a' and add a preterite ending to the infinitive"], a: 2, e: "In the near future, only the helper verb ir changes person (voy a jugar → va a jugar); the infinitive stays the same." },
        { q: "How do you rewrite 'Normalmente como en casa' in (a) the preterite with 'Ayer' and (b) the near future with 'Mañana'?", o: ["(a) Ayer comí en casa. / (b) Mañana voy a comer en casa.", "(a) Ayer comé en casa. / (b) Mañana voy comer en casa.", "(a) Ayer comi en casa. / (b) Mañana voy a como en casa.", "(a) Ayer comío en casa. / (b) Mañana va a comer en casa."], a: 0, e: "Comer is regular -er (yo preterite = comí with an accent), and the yo near future is voy + a + infinitive (voy a comer)." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
