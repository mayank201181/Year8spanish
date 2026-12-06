/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["¿Dónde vives?", "Where do you live? (needs opening ¿ and accent on ó)", "es-ES"], ["la ciudad", "the city (feminine noun, so adjectives take feminine endings)", "es-ES"], ["está cerca del mar", "it is near the sea (location uses está, not es)", "es-ES"], ["mejor", "better (replaces the mistake más bueno)", "es-ES"], ["no hay nada que hacer", "there's nothing to do (needs double negative no and nada)", "es-ES"]],
      qs: [
        { q: "Which Spanish word does Sol say should replace 'más bueno' to mean 'better'?", o: ["más mejor", "mejor", "bien", "mayor"], a: 1, e: "In Spanish, 'better' is the irregular word mejor, never más bueno." },
        { q: "Sam drafted 'Mi ciudad es animado y es cerca del mar.' Which sentence fixes BOTH mistakes flagged in the cold open?", o: ["Mi ciudad es animada y está cerca del mar.", "Mi ciudad es animado y está cerca del mar.", "Mi ciudad es animada y es cerca del mar.", "Mi ciudad está animada y es cerca del mar."], a: 0, e: "La ciudad is feminine so animado becomes animada, and location ('near the sea') takes está, not es." }
      ]
    },
    opinions: {
      title: "Giving opinions: me gusta, me encanta…",
      words: [["me gusta / me gustan", "I like (gusta for singular or infinitive; gustan for plural nouns)", "es-ES"], ["me encanta", "I love (never add mucho; plural nouns take me encantan)", "es-ES"], ["me chifla", "I'm crazy about (informal, Spain; plural nouns take me chiflan)", "es-ES"], ["no me gusta nada", "I don't like at all (always put no before me)", "es-ES"], ["prefiero", "I prefer (preferir e→ie; normal yo verb like odio, never adds -n)", "es-ES"], ["pienso que / creo que", "I think that (keep que; en mi opinión and para mí take commas)", "es-ES"]],
      qs: [
        { q: "In Spanish, when do you use 'me gustan' or 'me encantan' instead of 'me gusta' or 'me encanta'?", o: ["When the verb is followed by an infinitive like vivir", "When you want to make the opinion stronger than mucho", "When the thing you like or love is a plural noun", "When the opinion starts with odio or prefiero"], a: 2, e: "Gustar and encantar agree with the thing liked: singular nouns and infinitives take gusta or encanta, while plural nouns take gustan or encantan." },
        { q: "Which Spanish sentence accurately translates 'I hate big cities; I think that my neighbourhood is boring'?", o: ["Odion las ciudades grandes; pienso que mi barrio es aburrido.", "Odio las ciudades grandes; pienso mi barrio es aburrido.", "Odio las ciudades grandes; en mi opinión que mi barrio es aburrido.", "Odio las ciudades grandes; pienso que mi barrio es aburrido."], a: 3, e: "Odio is a normal yo verb so it never adds -n for plural nouns, and pienso must always be followed by que." }
      ]
    },
    justify: {
      title: "Justifying: porque es / hay / tiene",
      words: [["porque / ya que", "because or since (followed by es, hay, tiene, or está)", "es-ES"], ["hay", "there is or there are (never changes; drop articles after no hay)", "es-ES"], ["está cerca de", "it is near (location uses estar; de + el becomes del)", "es-ES"], ["tranquilo / ruidoso", "quiet or noisy (place adjectives match gender and plural)", "es-ES"], ["seguro / peligroso", "safe or dangerous (place adjectives match gender and plural)", "es-ES"], ["hay mucho que hacer", "there is a lot to do (opposite: no hay nada que hacer)", "es-ES"]],
      qs: [
        { q: "In Verbo's E-H-T-E rule for giving reasons after 'porque', which verb tells you WHERE a place is located?", o: ["es", "está", "hay", "tiene"], a: 1, e: "Estar (está) tells you where a place is located ('How you feel and where you are — use estar'), while es describes what it is like." },
        { q: "Which sentence accurately translates 'I don't like my city because it is dirty and far from the sea'?", o: ["No me gusta mi ciudad porque es sucio y está lejos del mar.", "No me gusta mi ciudad porque es sucia y es lejos del mar.", "No me gusta mi ciudad porque es sucia y está lejos del mar.", "No me gusta mi ciudad porque es sucia y está lejos de el mar."], a: 2, e: "La ciudad is feminine so sucio becomes sucia, location uses está, and de + el contracts to del." }
      ]
    },
    others: {
      title: "What other people think",
      words: [["a mi madre le gusta", "my mother likes (use a + person + le for one person)", "es-ES"], ["a mis padres les gusta", "my parents like (les for several people; gusta for singular or infinitive)", "es-ES"], ["no le gusta nada", "he or she doesn't like at all (put no before le or les)", "es-ES"], ["piensa que / piensan que", "he or she thinks / they think that (e→ie; always keep que)", "es-ES"], ["prefiere / prefieren", "he or she prefers / they prefer (preferir e→ie; preferimos stays e)", "es-ES"], ["dice que / dicen que", "he or she says / they say that (irregular decir; keep que)", "es-ES"]],
      qs: [
        { q: "In 'A mis padres les gusta vivir aquí', why does the sentence use 'les' AND singular 'gusta'?", o: ["Les agrees with the activity, and gusta agrees with the people", "Les is always used with parents, and gustar never takes -n after les", "Gusta stays singular whenever a sentence begins with 'a'", "Les matches several people (mis padres), while gusta matches one activity (vivir aquí)"], a: 3, e: "Decision 1 (who?): several people take les. Decision 2 (what?): one activity (an infinitive) takes singular gusta." },
        { q: "How do you say 'My parents love the parks, and they prefer living in the countryside' in Spanish?", o: ["A mis padres les encantan los parques, y prefieren vivir en el campo.", "Mis padres les encantan los parques, y prefieren vivir en el campo.", "A mis padres le encantan los parques, y prefieren vivir en el campo.", "A mis padres les encanta los parques, y preferen vivir en el campo."], a: 0, e: "Introduce the people with A + les (several people), use encantan for plural los parques, and stem-change preferir to prefieren." }
      ]
    },
    compare: {
      title: "Comparing places: más… que",
      words: [["más tranquilo que", "quieter than (más + adjective + que; agrees with first place)", "es-ES"], ["menos ruidoso que", "less noisy than (menos + adjective + que; never de or como)", "es-ES"], ["tan bonita como", "as pretty as (tan + adjective + como for equal comparisons)", "es-ES"], ["mejor que / peor que", "better than / worse than (never más bueno/malo; plural mejores/peores)", "es-ES"], ["hay más tiendas que", "there are more shops than (más or menos + noun + que)", "es-ES"], ["las afueras", "the outskirts (plural feminine noun)", "es-ES"]],
      qs: [
        { q: "Which comparative frame translates 'as … as' in Spanish (for example, 'as pretty as')?", o: ["más + adjective + como", "tan + adjective + como", "tan + adjective + que", "menos + adjective + como"], a: 1, e: "Equal comparisons ('as … as') use tan + adjective + como (e.g. tan bonita como), whereas más and menos take que." },
        { q: "Apply the comparative rules to translate: 'The coast is prettier than the village, and the city is worse.'", o: ["La costa es más bonito que el pueblo, y la ciudad es peor.", "La costa es más bonita como el pueblo, y la ciudad es peor.", "La costa es más bonita que el pueblo, y la ciudad es peor.", "La costa es más bonita que el pueblo, y la ciudad es más mala."], a: 2, e: "Bonita agrees with the first noun (la costa, feminine), más takes que, and 'worse' is peor (never más mala)." }
      ]
    },
    future: {
      title: "Where I'm going to live",
      words: [["voy a vivir", "I am going to live (immediate future: ir + a + infinitive)", "es-ES"], ["va a ser", "it is going to be (used for future reasons after porque)", "es-ES"], ["va a haber", "there is going to be (future of hay; always stays singular)", "es-ES"], ["en el futuro / algún día", "in the future / one day (future time signal phrases)", "es-ES"], ["cuando sea mayor", "when I'm older (fixed chunk; learn it whole without changing it)", "es-ES"], ["me gustaría vivir en", "I would like to live in (fixed chunk for future plans)", "es-ES"]],
      qs: [
        { q: "How is the immediate future tense ('going to') formed in Spanish?", o: ["Present tense of ir + a + infinitive (e.g. voy a vivir)", "Present tense of ir + conjugated verb (e.g. voy a vivo)", "Present tense of ir + infinitive with no 'a' (e.g. voy vivir)", "Present tense of ser + a + infinitive (e.g. soy a vivir)"], a: 0, e: "The immediate future uses the present tense of ir (voy, vas, va, vamos, vais, van) + a + the unchanged infinitive." },
        { q: "Which sentence accurately says 'My parents are going to buy a house on the coast because there are going to be more parks'?", o: ["Mis padres van comprar una casa en la costa porque va a haber más parques.", "Mis padres van a compran una casa en la costa porque va a haber más parques.", "Mis padres van a comprar una casa en la costa porque van a haber más parques.", "Mis padres van a comprar una casa en la costa porque va a haber más parques."], a: 3, e: "Mis padres (ellos) takes van + a + infinitive comprar, while 'there are going to be' is always singular va a haber." }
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
