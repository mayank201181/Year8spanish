/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["vivo", "I live", "es-ES"], ["está", "it is (for location)", "es-ES"], ["hay", "there is / there are", "es-ES"], ["tiene", "it has", "es-ES"], ["es", "it is (for description)", "es-ES"], ["Mi casa es tu casa", "my house is your house (welcoming a guest)", "es-ES"]],
      qs: [
        { q: "In the cold open, Señora Cruz names five small Spanish words that do most of the work when talking about your home. Which word means 'there is' or 'there are'?", o: ["tiene", "vivo", "hay", "es"], a: 2, e: "Hay means 'there is' or 'there are', while tiene = it has, vivo = I live, and es = it is (for description)." },
        { q: "Sam says 'Mi casa es en el campo' to give his house's location, and Verbo warns it uses the wrong verb. Which of Señora Cruz's five core words should replace 'es'?", o: ["está", "tiene", "vivo", "hay"], a: 0, e: "Use está (not es) to say where a home is located: Mi casa está en el campo." }
      ]
    },
    homes: {
      title: "Types of home: ¿Dónde vives?",
      words: [["¿Dónde vives?", "Where do you live? (accent on Dónde, no extra 'do')", "es-ES"], ["vivir", "to live (regular -ir verb: vivo, vives, vive, vivimos, vivís, viven)", "es-ES"], ["un piso", "a flat (masculine; HDB flat in Singapore)", "es-ES"], ["una casa adosada", "a terraced or semi-detached house (adjective after noun)", "es-ES"], ["un chalet", "a detached house, usually with a garden (masculine)", "es-ES"], ["una granja", "a farm (Vivo en una granja = I live on a farm)", "es-ES"]],
      qs: [
        { q: "What type of home is 'un chalet' in Spanish?", o: ["A terraced or semi-detached house", "A detached house", "A flat or apartment", "A farm"], a: 1, e: "Un chalet is a detached house (masculine); una casa adosada is terraced/semi-detached, un piso is a flat, and una granja is a farm." },
        { q: "Your Spanish exchange partner asks '¿Dónde vive tu abuela?' How do you correctly reply 'My grandmother lives on a farm'?", o: ["Mi abuela vives en una granja.", "Mi abuela vive en un granja.", "Mi abuela vivo en una granja.", "Mi abuela vive en una granja."], a: 3, e: "Use vive for he/she (él/ella) and feminine una with granja; Spanish en also means 'on': Mi abuela vive en una granja." }
      ]
    },
    location: {
      title: "Where it is: en el campo, en la costa",
      words: [["estar", "to be — used for location (está / están)", "es-ES"], ["en las afueras", "on the outskirts (always feminine plural)", "es-ES"], ["en el campo", "in the countryside", "es-ES"], ["en la costa", "on the coast", "es-ES"], ["cerca del", "near the (contraction of de + el; de la never locks)", "es-ES"], ["lejos de", "far from (drop de when nothing follows it)", "es-ES"]],
      qs: [
        { q: "When talking about your home in Spanish, when do you use 'está' instead of 'es'?", o: ["To say what your home is like (such as big or modern)", "To say how many rooms your home has", "To say where your home is located", "To say that a home is in the plural"], a: 2, e: "Estar (está) comes from Latin stare ('to stand') and is used for location, whereas ser (es) describes what something is like." },
        { q: "How do you correctly translate 'My flat is far from the centre' into Spanish? (centre = el centro)", o: ["Mi piso es lejos del centro.", "Mi piso está lejos del centro.", "Mi piso está lejos de el centro.", "Mi piso está cerca del centro."], a: 1, e: "Location takes está (not es), 'far from' is lejos de, and de + el always contracts to del: Mi piso está lejos del centro." }
      ]
    },
    rooms: {
      title: "Rooms: ¿Qué hay en tu casa?",
      words: [["no hay", "there isn't / there aren't (drop un/una: no hay jardín)", "es-ES"], ["el salón", "the living room (plural: los salones — accent vanishes)", "es-ES"], ["el cuarto de baño", "the bathroom (plural: los cuartos de baño)", "es-ES"], ["el despacho", "the study / home office", "es-ES"], ["la planta baja", "the ground floor (primera planta is one floor up)", "es-ES"], ["arriba", "upstairs (opposite: abajo = downstairs)", "es-ES"]],
      qs: [
        { q: "In Spanish, which room is 'el despacho'?", o: ["The dining room", "The toilet", "The living room", "The study / home office"], a: 3, e: "El despacho is the study or home office; el comedor = dining room, el aseo = toilet, and el salón = living room." },
        { q: "How do you correctly write 'In my house there are two living rooms, but there isn't a garden' in Spanish?", o: ["En mi casa hay dos salones, pero no hay jardín.", "En mi casa hay dos salónes, pero no hay jardín.", "En mi casa hay dos salones, pero no hay un jardín.", "En mi casa hay dos salóns, pero no hay jardín."], a: 0, e: "Words ending in a consonant add -es and drop the -ón accent (salón → salones), and you drop un/una after no hay (no hay jardín)." }
      ]
    },
    describe: {
      title: "Describing my home",
      words: [["Adjective agreement", "Adjectives match their noun's gender and number and go after the noun"], ["luminoso", "bright, full of light (4 forms: luminoso/a/os/as)", "es-ES"], ["antiguo", "old, historic (4 forms: antiguo/a/os/as)", "es-ES"], ["cómodo", "comfortable (accent on ó; 4 forms: cómodo/a/os/as)", "es-ES"], ["bastante", "quite, fairly (intensifier — never changes ending)", "es-ES"], ["demasiado", "too (intensifier — never changes, e.g. demasiado pequeña)", "es-ES"]],
      qs: [
        { q: "What do the Spanish words 'luminoso' and 'demasiado' mean?", o: ["Comfortable; very", "Bright; too", "Old; quite", "Modern; a bit"], a: 1, e: "Luminoso means bright / full of light, and demasiado is an intensifier meaning too (more than you want)." },
        { q: "How do you correctly translate 'The kitchen is too small' into Spanish? (kitchen = la cocina)", o: ["La cocina es demasiada pequeña.", "La cocina es demasiado pequeño.", "La cocina es demasiado pequeña.", "La cocina son demasiado pequeñas."], a: 2, e: "Use es for a singular noun, keep the intensifier demasiado unchanged, and make pequeño feminine to match la cocina: La cocina es demasiado pequeña." }
      ]
    },
    dream: {
      title: "My dream home",
      words: [["Me gustaría vivir en…", "I would like to live in… (use infinitive vivir, never vivo)", "es-ES"], ["Mi casa ideal tendría…", "My ideal house would have… (-ría ending adds 'would')", "es-ES"], ["una piscina", "a swimming pool", "es-ES"], ["una biblioteca", "a library (false friend: una librería means a bookshop)", "es-ES"], ["una sala de juegos", "a games room", "es-ES"], ["porque", "because (justifies a dream home; also ya que = since)", "es-ES"]],
      qs: [
        { q: "Tilde warns about a false friend when adding a library to your dream home. Which Spanish phrase correctly means 'a library'?", o: ["una biblioteca", "una librería", "una azotea", "una pista de tenis"], a: 0, e: "Una biblioteca is a library; una librería is a false friend that means a bookshop." },
        { q: "How do you correctly translate 'I would like to live in a modern flat in the centre of Barcelona' into Spanish?", o: ["Me gustaría vivo en un piso moderno en el centro de Barcelona.", "Me gusta vivir en un piso moderno en el centro de Barcelona.", "Me gustaría vivir en un moderno piso en el centro de Barcelona.", "Me gustaría vivir en un piso moderno en el centro de Barcelona."], a: 3, e: "Use the conditional chunk Me gustaría ('I would like') followed by the infinitive vivir (never vivo), and place the adjective after the noun: un piso moderno." }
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
