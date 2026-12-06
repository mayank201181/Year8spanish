/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["¿Qué tiempo hace?", "What's the weather like?", "es-ES"], ["hace calor", "it's hot (Spanish weather literally 'makes' heat)", "es-ES"], ["oeste", "west (shown as O on Spanish compasses, not W)", "es-ES"], ["veintiún grados", "twenty-one degrees (not veintiuno grados)", "es-ES"], ["llovió", "it rained (past tense, requires an accent on ó)", "es-ES"]],
      qs: [
        { q: "In the cold open, how does Spanish express that the weather is hot?", o: ["estoy calor (using estar)", "hace calor (literally 'it makes heat')", "es calor (using ser)", "hace muy calor (using muy)"], a: 1, e: "Spanish weather 'makes' heat (hace calor); estoy calor, es calor and hace muy calor are all incorrect." },
        { q: "During his audition, Sam writes 'llovio', uses 'W' for west, and says 'veintiuno grados'. Which option fixes all three mistakes?", o: ["llovio, en el O, veintiún grados", "llovió, en el W, veintiún grados", "llovió, en el O, veintiuno grados", "llovió, en el O, veintiún grados"], a: 3, e: "Llovió needs an accent on ó, west is O (oeste) on Spanish compasses, and 21 degrees is veintiún grados." }
      ]
    },
    families: {
      title: "Four weather families",
      words: [["hace frío", "it's cold (hace + noun for weather you feel)", "es-ES"], ["llueve, nieva", "it rains, it snows (standalone stem-changing weather verbs)", "es-ES"], ["está nublado", "it's cloudy (está + adjective for how the sky looks)", "es-ES"], ["hay niebla", "it's foggy (hay + noun; also hay tormenta, hay nubes)", "es-ES"], ["hace mucho calor", "it's very hot (use mucho with nouns, never muy calor)", "es-ES"], ["tengo calor", "I feel hot (use tener for feelings, never estoy calor)", "es-ES"]],
      qs: [
        { q: "Which Spanish expression means 'I feel hot' (talking about how you feel rather than the weather)?", o: ["Tengo calor", "Hace calor", "Estoy calor", "Soy calor"], a: 0, e: "Use tener (tengo calor) for how you feel; hace calor describes the weather, and estoy/soy calor are wrong." },
        { q: "How do you say 'It's very foggy and very cloudy' accurately in Spanish?", o: ["Hay muy niebla y está mucho nublado.", "Hay mucho niebla y está muy nublado.", "Hay mucha niebla y está muy nublado.", "Hace mucha niebla y hace muy nublado."], a: 2, e: "Niebla is a feminine noun after hay (hay mucha niebla), while nublado is an adjective after está (está muy nublado)." }
      ]
    },
    seasons: {
      title: "Seasons, months & climate",
      words: [["las estaciones", "the seasons: la primavera, el verano, el otoño, el invierno", "es-ES"], ["los meses", "the months (enero to diciembre, always lowercase)", "es-ES"], ["el clima", "the climate (usual weather of a place)", "es-ES"], ["el tiempo", "the weather right now, and also 'time'", "es-ES"], ["siempre, normalmente", "always, normally (frequency words for climate)", "es-ES"], ["a veces, casi nunca", "sometimes, hardly ever (frequency words for climate)", "es-ES"]],
      qs: [
        { q: "What is the difference between 'el clima' and 'el tiempo' in Spanish?", o: ["'el clima' means the weather right now, while 'el tiempo' means the four seasons.", "'el clima' means temperature in degrees, while 'el tiempo' means rain and snow.", "'el clima' means the usual climate of a place, while 'el tiempo' means the weather now (and also 'time').", "'el clima' is only used for hot places, while 'el tiempo' is only used for cold places."], a: 2, e: "El clima is a place's usual climate, whereas el tiempo means the weather at the moment (and also 'time', as in No tengo tiempo)." },
        { q: "How do you write 'In Singapore it is always hot, but in Madrid it is cold in January' accurately in Spanish?", o: ["En Singapur siempre hace calor, pero en Madrid hace frío en enero.", "En Singapur siempre hace calor, pero en Madrid hace frío en febrero.", "En Singapur a veces hace calor, pero en Madrid hace frío en enero.", "En Singapur siempre hace calor, pero en Madrid nieva en enero."], a: 0, e: "In Spanish, 'always' is siempre, 'it is cold' is hace frío, and 'in January' is en enero (lowercase)." }
      ]
    },
    map: {
      title: "The weather map of Spain",
      words: [["el pronóstico del tiempo", "the weather forecast", "es-ES"], ["el norte, sur, este, oeste", "north, south, east, west (masculine; combine as noreste, suroeste)", "es-ES"], ["está en el centro", "is in the centre (location always uses estar, never ser)", "es-ES"], ["la temperatura máxima", "the highest temperature (la temperatura mínima = lowest)", "es-ES"], ["grados bajo cero", "degrees below zero (also menos dos grados)", "es-ES"], ["dieciséis, veintidós, veintiún grados", "16, 22, 21 degrees (watch the accents and shortened veintiún)", "es-ES"]],
      qs: [
        { q: "Which verb must you use in Spanish to say where a city is located on a map (e.g. 'Madrid is in the centre')?", o: ["ser (Madrid es en el centro)", "hacer (Madrid hace en el centro)", "haber (Madrid hay en el centro)", "estar (Madrid está en el centro)"], a: 3, e: "Location always uses estar, never ser: Madrid está en el centro." },
        { q: "How do you write the weather forecast for Valencia — east, windy, maximum temperature 22 °C — with exact Spanish spelling and accents?", o: ["En el oeste hace viento y la temperatura máxima es de veintidós grados.", "En el este hace viento y la temperatura máxima es de veintidós grados.", "En la este hace viento y la temperatura máxima es de veintidós grados.", "En el este hace viento y la temperatura máxima es de veintidos grados."], a: 1, e: "East is masculine (en el este), windy is hace viento, and 22 requires an accent (veintidós grados)." }
      ]
    },
    plans: {
      title: "Cuando hace sol & forecasts",
      words: [["cuando", "when / whenever (+ present, + present for weather habits)", "es-ES"], ["si", "if, with no accent (sí with an accent means yes)", "es-ES"], ["voy a", "I'm going to (+ infinitive for weather-based plans)", "es-ES"], ["va a llover", "it's going to rain (always singular va + infinitive)", "es-ES"], ["va a haber tormenta", "there's going to be a storm (hay becomes infinitive haber)", "es-ES"], ["Immediate future tense", "va a + infinitive for forecasts (never van a or conjugated verb)"]],
      qs: [
        { q: "Why does a Spanish weather forecast use 'va a' + infinitive (e.g. 'va a llover') instead of 'van a' or 'va a llueve'?", o: ["Weather has no subject so it always uses singular 'va', and 'va' carries the tense so the weather verb stays in the infinitive.", "'van a' is only used for rain and snow, while 'va a' is used for sunshine.", "'va a' is the past tense of ir, so the second verb cannot change.", "'llueve' is a noun rather than a verb, so it cannot follow 'va a'."], a: 0, e: "Weather has no real subject so ir is always singular va, and va carries the tense so the weather verb stays in its infinitive." },
        { q: "How do you write 'Tomorrow it is going to be sunny. If it is sunny, I am going to go to the beach.' accurately in Spanish?", o: ["Mañana va a hace sol. Si hace sol, voy a ir a la playa.", "Mañana van a hacer sol. Si hace sol, voy a ir a la playa.", "Mañana va a hacer sol. Sí hace sol, voy a ir a la playa.", "Mañana va a hacer sol. Si hace sol, voy a ir a la playa."], a: 3, e: "Use singular va a + infinitive (va a hacer sol), unaccented si for 'if' (sí = yes), and voy a + infinitive (voy a ir) for the plan." }
      ]
    },
    past: {
      title: "Yesterday's weather: hizo, llovió",
      words: [["hizo", "it was (preterite of hacer; irregular, no accent)", "es-ES"], ["llovió, nevó, tronó", "it rained, snowed, thundered (accent on -ó; no stem change)", "es-ES"], ["estuvo nublado", "it was cloudy (preterite of estar; irregular, no accent)", "es-ES"], ["hubo tormenta", "there was a storm (preterite of haber; irregular, no accent)", "es-ES"], ["llovió e hizo frío", "it rained and was cold (y becomes e before silent-h 'ee' sound)", "es-ES"], ["ayer, anoche, anteayer", "yesterday, last night, day before yesterday (past-tense signposts)", "es-ES"]],
      qs: [
        { q: "In the preterite (past tense), which three irregular weather verbs are 'the trio with no hats' (carrying zero accent marks)?", o: ["llovió, nevó, tronó", "hizo, llovió, estuvo", "hizo, estuvo, hubo", "hace, está, hay"], a: 2, e: "The irregular preterite trio hizo, estuvo and hubo take zero accents, while regular llovió, nevó and tronó carry an accent on -ó." },
        { q: "How do you say 'Yesterday it rained and was cold. Tomorrow it is going to snow.' accurately in Spanish?", o: ["Ayer lluevió e hizó frío. Mañana va a nevar.", "Ayer llovió e hizo frío. Mañana va a nevar.", "Ayer llovio y hizo frío. Mañana va a nevar.", "Ayer llovió e hizo frío. Mañana van a nevar."], a: 1, e: "Llovió keeps its accent with no stem change, y becomes e before unaccented hizo, and forecasts always use singular va a + infinitive." }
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
