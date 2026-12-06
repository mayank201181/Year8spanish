/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["la librería", "the bookshop (not the library, which is la biblioteca)", "es-ES"], ["el centro comercial", "the shopping centre (never 'comercial centro')", "es-ES"], ["hay", "there is / there are; never becomes 'han'", "es-ES"], ["todo derecho", "straight on (not 'turn right')", "es-ES"], ["a cinco minutos a pie", "five minutes away on foot (not 'en pie')", "es-ES"]],
      qs: [
        { q: "In the cold open, what does Tilde say 'la librería' actually means?", o: ["The library", "The bookshop", "The town hall", "The shopping centre"], a: 1, e: "La librería is a bookshop; the Spanish word for library is la biblioteca." },
        { q: "Sam writes 'está cinco minutos en pie' to say 'it is five minutes away on foot'. Using Verbo and Sol's corrections, which version is right?", o: ["está a cinco minutos a pie", "es a cinco minutos a pie", "está cinco minutos a pie", "está a cinco minutos en pie"], a: 0, e: "Location uses está (never es), and walking distance needs both 'a' before the time and 'a pie': está a cinco minutos a pie." }
      ]
    },
    places: {
      title: "Places in town",
      words: [["el ayuntamiento", "the town hall", "es-ES"], ["el polideportivo", "the sports centre", "es-ES"], ["la biblioteca", "the library (borrow books; not la librería, which is bookshop)", "es-ES"], ["la estación de autobuses", "the bus station (first noun sets gender; -ción is always feminine)", "es-ES"], ["la plaza mayor", "the main square (describing word comes after the noun)", "es-ES"], ["el banco", "the bank, or a bench (double meaning)", "es-ES"]],
      qs: [
        { q: "What does 'el polideportivo' mean in English?", o: ["The town hall", "The shopping centre", "The sports centre", "The train station"], a: 2, e: "El polideportivo means 'the sports centre' (from poli- 'many' + deporte 'sport')." },
        { q: "Using the gender and word-order rules from this scene, how do you write 'the bus station and the main square' in Spanish?", o: ["el estación de autobuses y la mayor plaza", "la estación de autobuses y la mayor plaza", "el estación de autobuses y la plaza mayor", "la estación de autobuses y la plaza mayor"], a: 3, e: "The first noun sets gender (estación ends in -ción, so la estación de autobuses), and describing words go after the noun (la plaza mayor)." }
      ]
    },
    hay: {
      title: "Hay & Plurals",
      words: [["hay un banco", "there is a bank (introduces something new; contrast: el banco está)", "es-ES"], ["muchas tiendas", "lots of shops (muchos/muchas agree; never 'muy tiendas')", "es-ES"], ["no hay cine", "there isn't a cinema (no hay drops the article)", "es-ES"], ["Sí, hay uno", "Yes, there is one (alone, 'un' becomes 'uno', never 'hay un')", "es-ES"], ["las estaciones de tren", "the train stations (accent drops; only first noun goes plural)", "es-ES"], ["los centros comerciales", "the shopping centres (both noun and adjective become plural)", "es-ES"]],
      qs: [
        { q: "What is the difference between 'hay' and 'está' when talking about places in town?", o: ["'Hay' introduces something new, while 'está' locates a specific known place", "'Hay' is only singular, while 'está' is used for plurals", "'Hay' goes with 'el/la', while 'está' goes with 'un/una'", "'Hay' is only for negatives, while 'está' is for positives"], a: 0, e: "Hay introduces something new (Hay un banco en la plaza), whereas está locates a known thing (El banco está en la plaza); never say 'hay el banco'." },
        { q: "Which Spanish sentence correctly translates 'There are lots of shops, but there isn't a cinema'?", o: ["Hay muy tiendas, pero no hay cine.", "Han muchas tiendas, pero no hay cine.", "Hay muchas tiendas, pero no hay cine.", "Hay muchas tiendas, pero no hay un cine."], a: 2, e: "Hay never becomes han, 'lots of' before feminine plural tiendas is muchas (never muy), and no hay drops the article (no hay cine)." }
      ]
    },
    directions: {
      title: "Directions",
      words: [["¿Por dónde se va al museo?", "How do I get to the museum? (impersonal se)", "es-ES"], ["sigue todo recto", "go straight on (tú command; polite usted: siga)", "es-ES"], ["gira a la derecha", "turn right (tú; a la izquierda = left; tuerce also means turn)", "es-ES"], ["toma la primera calle", "take the first street (ordinals agree with feminine calle)", "es-ES"], ["el primer semáforo", "the first traffic lights (primero/tercero drop -o before masculine singular nouns)", "es-ES"], ["cruza la plaza", "cross the square (tú; polite usted takes opposite vowel: cruce)", "es-ES"]],
      qs: [
        { q: "What does '¿Por dónde se va a la playa?' mean?", o: ["How far is the beach?", "Is there a beach round here?", "Where is the bus to the beach?", "How do I get to the beach?"], a: 3, e: "¿Por dónde se va…? uses impersonal se (literally 'Which way does one go…?') to ask how to get to a place." },
        { q: "You are giving polite (usted) directions to an adult you don't know. Which version correctly changes 'Toma la primera calle y sigue todo recto'?", o: ["Toma la primera calle y siga todo recto.", "Tome la primera calle y siga todo recto.", "Tome la primera calle y sigue todo recto.", "Tome la primero calle y siga todo recto."], a: 1, e: "Polite usted commands swap to the opposite vowel (toma → tome for -ar; sigue → siga for -ir), and primera agrees with feminine calle." }
      ]
    },
    location: {
      title: "Location & al/del",
      words: [["al / del", "contractions of a + el and de + el (only el contracts)", "es-ES"], ["estar", "to be — always used for location (está / están, never es)", "es-ES"], ["enfrente de", "opposite (location phrase; cerca/lejos drop 'de' when used alone)", "es-ES"], ["entre", "between (used as 'entre … y …', with no 'de')", "es-ES"], ["Está a diez minutos en autobús", "It's ten minutes away by bus ('a' before distance; 'en' for vehicles)", "es-ES"], ["Voy al cine", "I'm going to the cinema (ir: voy, vas, va, vamos, vais, van)", "es-ES"]],
      qs: [
        { q: "Which Spanish location phrase means 'opposite'?", o: ["detrás de", "al lado de", "enfrente de", "en la esquina"], a: 2, e: "Enfrente de means 'opposite' (detrás de = behind, al lado de = next to, en la esquina = on the corner)." },
        { q: "Complete the sentence with the right contractions: 'Voy ___ parque y después ___ playa, que está cerca ___ centro comercial.'", o: ["al / a la / del", "a el / a la / de el", "al / al / del", "al / a la / de la"], a: 0, e: "Only masculine 'el' contracts (a + el parque = al parque; de + el centro comercial = del centro comercial), while feminine 'la' stays 'a la playa'." }
      ]
    },
    activities: {
      title: "Se puede…",
      words: [["se puede", "you can / one can (followed by an infinitive: two-verb rule)", "es-ES"], ["no se puede", "you can't ('no' goes first, followed by an infinitive)", "es-ES"], ["donde se puede", "where you can (links 'hay' and 'se puede' in one sentence)", "es-ES"], ["poder", "to be able to / can (o→ue boot verb; podemos/podéis keep 'o')", "es-ES"], ["Te recomiendo", "I recommend to you (followed by a noun or an infinitive)", "es-ES"], ["Hay que", "you have to (strong recommendation + infinitive, e.g. Hay que ver)", "es-ES"]],
      qs: [
        { q: "In the o→ue boot verb 'poder' (to be able to), which forms do NOT change 'o' to 'ue'?", o: ["yo and tú (podo, podes)", "él/ella and ellos/ellas (pode, poden)", "All six forms change 'o' to 'ue'", "nosotros and vosotros (podemos, podéis)"], a: 3, e: "Poder is an o→ue boot verb: puedo, puedes, puede, pueden shift to 'ue', while nosotros (podemos) and vosotros (podéis) keep 'o'." },
        { q: "Which Spanish sentence correctly translates 'In my town there is a park where you can ride a bike'?", o: ["En mi ciudad hay un parque donde se puede monta en bici.", "En mi ciudad hay un parque donde se puede montar en bici.", "En mi ciudad hay un parque donde se puedes montar en bici.", "En mi ciudad hay un parque donde no se puede montar en bici."], a: 1, e: "Link hay and se puede with donde, and follow the two-verb rule by keeping the second verb in the infinitive: donde se puede montar en bici." }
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
