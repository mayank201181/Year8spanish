/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["está", "is (always used for location, never es)", "es-ES"], ["moderna e histórica", "modern and historic (y changes to e before hi-)", "es-ES"], ["Lo bueno", "the good thing (uses lo, not el)", "es-ES"], ["mucho tráfico", "a lot of traffic (never use muy before a noun)", "es-ES"], ["demasiada gente", "too many people (gente is feminine, so demasiada agrees)", "es-ES"], ["millones de habitantes", "millions of inhabitants (millones always needs de)", "es-ES"]],
      qs: [
        { q: "Which verb must you always use in Spanish to say where a town or city is located?", o: ["ser (es)", "estar (está)", "tener (tiene)", "ir (voy)"], a: 1, e: "Location in Spanish always uses estar (está), never ser (es)." },
        { q: "Sam wrote 'Hay muy tráfico y demasiado gente.' Which correction fixes BOTH mistakes?", o: ["Hay mucho tráfico y demasiada gente.", "Hay mucha tráfico y demasiado gente.", "Hay muy tráfico y demasiada gente.", "Hay mucho tráfico y demasiado gente."], a: 0, e: "Use mucho (never muy) before the noun tráfico, and feminine demasiada before feminine gente." }
      ]
    },
    town: {
      title: "Describing a town",
      words: [["una ciudad histórica", "a historic city (adjective follows feminine noun and ends in -a)", "es-ES"], ["ruidoso / ruidosa", "noisy (-o for el pueblo/barrio, -a for la ciudad)", "es-ES"], ["animado / animada", "lively (agrees with gender, like tranquilo/a for quiet)", "es-ES"], ["grande", "big (adjectives in -e or a consonant stay fixed for gender)", "es-ES"], ["Está situada en la costa.", "It (fem.) is located on the coast (uses estar; situada agrees).", "es-ES"], ["tiene unos dos mil habitantes", "has about 2,000 inhabitants (tener for size; mil never adds -s)", "es-ES"]],
      qs: [
        { q: "How do Spanish adjectives ending in -e or a consonant (like grande or industrial) change for feminine nouns?", o: ["They change their ending to -a.", "They add -a at the end.", "They do not change for gender.", "They move before the noun."], a: 2, e: "Adjectives ending in -e or a consonant (like grande and industrial) stay the same for masculine and feminine nouns." },
        { q: "Which Spanish sentence correctly says 'My city is located in the south and has about two thousand inhabitants'?", o: ["Mi ciudad es situada en el sur y tiene unos dos mil habitantes.", "Mi ciudad está situado en el sur y tiene unos dos mil habitantes.", "Mi ciudad está situada en el sur y tiene unos dos miles habitantes.", "Mi ciudad está situada en el sur y tiene unos dos mil habitantes."], a: 3, e: "Location uses estar, situada agrees with feminine ciudad, and mil never takes -s (dos mil)." }
      ]
    },
    proscons: {
      title: "Lo bueno y lo malo",
      words: [["Lo bueno es que…", "The good thing is that… (lo = neuter article for ideas)", "es-ES"], ["Lo mejor / Lo peor", "the best thing / the worst thing", "es-ES"], ["mucha contaminación", "a lot of pollution (feminine noun, so mucha agrees)", "es-ES"], ["la gente", "people (feminine singular: hay mucha gente, la gente es simpática)", "es-ES"], ["No hay nada para los jóvenes.", "There is nothing for young people (double negative is correct).", "es-ES"], ["Me gustaría que hubiera…", "I'd like there to be… (learn as a fixed chunk)", "es-ES"]],
      qs: [
        { q: "What does the neuter article lo mean in phrases like lo bueno, lo malo, and lo mejor?", o: ["'the ___ thing' (an abstract idea)", "'the ___ one' (a masculine person or object)", "'a lot of ___' (before a noun)", "'there is ___' (to describe a place)"], a: 0, e: "Lo is the neuter article for abstract ideas ('the ___ thing'), whereas el bueno means 'the good one'." },
        { q: "Which sentence accurately weighs up a town using correct agreement and Spanish grammar?", o: ["El mejor de mi ciudad es que hay parques, pero hay demasiado basura.", "Lo mejor de mi ciudad es que hay muchos parques, pero no hay nada para los jóvenes.", "Lo mejor de mi ciudad es que hay muchos parques, pero hay nada para los jóvenes.", "Lo mejor de mi ciudad es hay muchos parques, pero la gente son simpáticas."], a: 1, e: "Lo mejor uses neuter lo, es que introduces a clause with a verb, and Spanish requires the double negative no hay nada." }
      ]
    },
    connectives: {
      title: "Connectives & intensifiers",
      words: [["sin embargo", "however (shows contrast; semicolon before, comma after)", "es-ES"], ["aunque", "although (shows contrast inside one sentence)", "es-ES"], ["porque / ya que", "because / since (give a reason; porque has no accent)", "es-ES"], ["por eso / así que", "so, that's why / so (introduce a result)", "es-ES"], ["bonita e interesante", "pretty and interesting (y changes to e before i- or hi-)", "es-ES"], ["demasiado", "too (fixed before adjectives; agrees before nouns like demasiados turistas)", "es-ES"]],
      qs: [
        { q: "Which pair of connectives introduces a RESULT (meaning 'so' or 'that's why')?", o: ["porque and ya que", "pero and aunque", "por eso and así que", "también and además"], a: 2, e: "Por eso (so, that's why) and así que (so) introduce a result, while porque and ya que give a reason." },
        { q: "Which sentence uses demasiado and the y → e rule correctly?", o: ["Las calles son demasiadas ruidosas, pero la ciudad es bonita y interesante.", "Las calles son demasiado ruidosas, pero la ciudad es bonita e interesante.", "Las calles son demasiado ruidosas, pero la ciudad es bonita y interesante.", "Las calles son demasiadas ruidosas, pero la ciudad es bonita e interesante."], a: 1, e: "Before an adjective (ruidosas), demasiado never changes; before i- (interesante), y changes to e." }
      ]
    },
    extended: {
      title: "Building extended sentences",
      words: [["Extended-sentence formula", "Time phrase, verb, detail, opinion, reason, connective, and contrast"], ["Los fines de semana", "at weekends (varied time-phrase sentence starter)", "es-ES"], ["Cuando hace buen tiempo", "when the weather is good (varied sentence starter)", "es-ES"], ["En mi opinión", "in my opinion (varied starter, like Para mí)", "es-ES"], ["precioso / preciosa", "beautiful, gorgeous (upgraded swap for bonito/a to avoid repetition)", "es-ES"], ["impresionante", "impressive (upgraded swap for interesante to avoid repetition)", "es-ES"]],
      qs: [
        { q: "In the extended-sentence formula ('The Very Daring Owl Raced Cheetahs'), which order of blocks builds around your core verb?", o: ["Opinion + detail + verb + time phrase + reason + contrast", "Connective + contrast + time phrase + verb + opinion + reason", "Time phrase + reason + opinion + detail + verb + connective", "Time phrase + verb + detail + opinion + reason + connective + contrast"], a: 3, e: "T-V-D-O-R-C-C stands for Time phrase + Verb + Detail + Opinion + Reason + Connective + Contrast." },
        { q: "Which rewrite best cuts repetition from 'Mi pueblo es bonito. Mi pueblo es tranquilo. Mi pueblo es bonito y tiene una playa bonita.'?", o: ["Mi pueblo es bonito y mi pueblo es tranquilo y mi pueblo tiene una playa bonita.", "Mi pueblo es bonito, tranquilo y bonito, y mi pueblo es muy bonito.", "Mi pueblo es bastante tranquilo y muy bonito. Lo mejor es que hay una playa preciosa.", "Mi pueblo es bonito. Además mi pueblo es bonito. Por eso mi pueblo es bonito."], a: 2, e: "Merge adjectives with intensifiers, drop repeated subjects, vary sentence starts (Lo mejor es que), and swap bonito for precioso/a." }
      ]
    },
    threeframes: {
      title: "Past, present & future",
      words: [["fui / voy / voy a ir", "I went, I go, I'm going to go (ir in three tenses)", "es-ES"], ["visité, comí", "I visited, I ate (regular yo preterites need -é or -í accents)", "es-ES"], ["hubo", "there was (preterite of hay for a one-off event)", "es-ES"], ["El sábado pasado", "last Saturday (past signpost calling for the preterite tense)", "es-ES"], ["El sábado que viene", "next Saturday (future signpost calling for ir + a + infinitive)", "es-ES"], ["fue genial, va a ser genial", "it was great, it's going to be great (past and future opinions)", "es-ES"]],
      qs: [
        { q: "Which preterite form of hay means 'there was' for a one-off past event?", o: ["hubo", "fue", "hice", "va a haber"], a: 0, e: "Hubo is the preterite of hay ('there was' for a one-off event); va a haber is the immediate future ('there is going to be')." },
        { q: "Which three-sentence sequence matches every time signpost with the right tense and accent?", o: ["El sábado pasado voy al museo. Normalmente fui a la playa. El sábado que viene voy a visitar el castillo.", "El sábado pasado visite el museo. Normalmente voy a la playa. El sábado que viene voy visitar el castillo.", "El sábado pasado fui al museo. Normalmente voy a la playa. El sábado que viene visité el castillo.", "El sábado pasado visité el museo. Normalmente voy a la playa. El sábado que viene voy a visitar el castillo."], a: 3, e: "Past El sábado pasado takes preterite visité (with accent), present Normalmente takes voy, and future El sábado que viene takes voy a + infinitive." }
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
