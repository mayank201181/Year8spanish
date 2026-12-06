/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["¿Qué deportes practicas?", "What sports do you do?", "es-ES"], ["jugar a", "to play a game; a + el contracts to al", "es-ES"], ["hago natación", "I do swimming (use hacer, not jugar, for swimming)", "es-ES"], ["practicar", "to do or practise a sport", "es-ES"], ["agotadora", "exhausting (feminine form agreeing with la natación)", "es-ES"]],
      qs: [
        { q: "What does the key question '¿Qué deportes practicas?' mean in English?", o: ["Which sports do you like?", "What sports do you do?", "How often do you play sport?", "What sport are you going to play?"], a: 1, e: "'¿Qué deportes practicas?' uses the verb 'practicar' to ask 'What sports do you do?'." },
        { q: "Sam says 'Juego fútbol y juego natación.' Which correction fixes BOTH mistakes?", o: ["Juego al fútbol y juego a la natación.", "Hago fútbol y juego a la natación.", "Juego a el fútbol y hago natación.", "Juego al fútbol y hago natación."], a: 3, e: "Contract 'a + el' to 'al' with 'jugar' for football, and use 'hago natación' because you do (not play) swimming." }
      ]
    },
    vocab: {
      title: "Sports vocabulary: el / la",
      words: [["la equitación", "horse riding (-ción is always feminine, with ó accent)", "es-ES"], ["la vela", "sailing (one of the four feminine sports)", "es-ES"], ["el ciclismo", "cycling (-ismo ending is always masculine)", "es-ES"], ["el patinaje", "skating (-aje ending is masculine)", "es-ES"], ["el yoga", "yoga (borrowed sport: takes el despite ending in -a)", "es-ES"], ["deportista", "sporty (same form for boys and girls)", "es-ES"]],
      qs: [
        { q: "According to the gender rules in this scene, which sport takes the feminine article 'la'?", o: ["ciclismo", "patinaje", "equitación", "yoga"], a: 2, e: "Every '-ción' noun is feminine ('la equitación'); '-ismo' ('el ciclismo'), '-aje' ('el patinaje') and loanwords like 'el yoga' take 'el'." },
        { q: "How do you translate 'Horse riding is difficult' into Spanish, applying the article and accent rules?", o: ["La equitación es difícil.", "Equitación es difícil.", "El equitación es difícil.", "La equitacion es difícil."], a: 0, e: "Keep 'la' for a sport in general, use feminine 'la' with '-ción', keep the accent on 'ó', and leave 'difícil' unchanged." }
      ]
    },
    verbs: {
      title: "Jugar a, hacer and practicar",
      words: [["Stem-changing boot verb", "stem vowel changes in yo, tú, él, ellos, not nosotros/vosotros"], ["jugamos", "we play (outside the boot: no u → ue change)", "es-ES"], ["hago", "I do (only irregular present form of hacer, never hazo/haco)", "es-ES"], ["hacer", "to do (used for non-game activities, usually without an article)", "es-ES"], ["No practico ningún deporte.", "I don't do any sport (practicar works with any sport)", "es-ES"], ["esquiar", "to ski (own verb for el esquí; yo form: esquío)", "es-ES"]],
      qs: [
        { q: "What is the correct 'yo' (I) form of the verb 'hacer' in the present tense?", o: ["hazo", "haco", "hago", "hace"], a: 2, e: "'Hacer' is regular in every present-tense form except 'yo', which is 'hago' — never 'hazo' or 'haco'." },
        { q: "How do you say 'We play basketball' in Spanish?", o: ["Juegamos al baloncesto.", "Jugamos al baloncesto.", "Jugamos a el baloncesto.", "Hacemos baloncesto."], a: 1, e: "Basketball is a ball game ('jugar a'), 'nosotros' stays outside the boot ('jugamos'), and 'a + el' contracts to 'al'." }
      ]
    },
    frequency: {
      title: "How often? Frequency",
      words: [["a menudo", "often", "es-ES"], ["de vez en cuando", "from time to time, now and then", "es-ES"], ["casi nunca", "hardly ever", "es-ES"], ["nunca", "never (before verb alone, or no + verb + nunca)", "es-ES"], ["los lunes", "on Mondays (plural habit, lowercase, never use en)", "es-ES"], ["dos veces a la semana", "twice a week (plural of vez changes z → c)", "es-ES"]],
      qs: [
        { q: "What is the difference between 'los lunes' and 'el lunes' in Spanish?", o: ["'Los lunes' means 'on Mondays' (a habit); 'el lunes' means 'on Monday' (one specific day).", "'Los lunes' means 'on Monday' (one specific day); 'el lunes' means 'on Mondays' (a habit).", "'Los lunes' needs 'en' before it; 'el lunes' never takes 'en'.", "'Los lunes' means 'last Monday'; 'el lunes' means 'next Monday'."], a: 0, e: "Plural 'los lunes' expresses a weekly habit ('on Mondays'), while singular 'el lunes' refers to one Monday — neither uses 'en'." },
        { q: "Applying the 'nunca' rule, which sentence correctly means 'I never do karate'?", o: ["Hago nunca kárate.", "Nunca no hago kárate.", "No nunca hago kárate.", "No hago nunca kárate."], a: 3, e: "When 'nunca' comes after the verb, put 'no' in front ('no + verb + nunca'); before the verb it works alone ('Nunca hago kárate')." }
      ]
    },
    opinions: {
      title: "Opinions about sport",
      words: [["me gusta", "I like (with one singular noun + el/la, or infinitives)", "es-ES"], ["me gustan", "I like (with plural nouns, because the sport is subject)", "es-ES"], ["me encanta", "I love (top of opinion ladder; plural: me encantan)", "es-ES"], ["emocionante", "exciting (-e adjectives do not change for gender)", "es-ES"], ["porque", "because (one word, no accent)", "es-ES"], ["¿Por qué?", "Why? (two words, accent on é)", "es-ES"]],
      qs: [
        { q: "What is the correct Spanish pair for asking 'Why?' and answering 'because'?", o: ["'¿Porque?' = Why? and 'por qué' = because", "'¿Por qué?' = Why? and 'porque' = because", "'¿Por qué?' = Why? and 'porqué' = because", "'¿Por que?' = Why? and 'porque' = because"], a: 1, e: "'¿Por qué?' (two words, accent on 'é') asks 'Why?', while 'porque' (one word, no accent) means 'because'." },
        { q: "Complete the sentence: 'Me ___ jugar al tenis y correr, pero no me ___ los deportes peligrosos.'", o: ["gusta … gusta", "gustan … gustan", "gusta … gustan", "gustan … gusta"], a: 2, e: "Use singular 'gusta' with infinitives (even two: 'jugar' and 'correr'), and plural 'gustan' with the plural noun 'los deportes peligrosos'." }
      ]
    },
    plans: {
      title: "Sport plans: voy a…",
      words: [["Immediate future", "ir (voy, vas, va, vamos, vais, van) + a + infinitive"], ["el sábado que viene", "next Saturday (future time phrase)", "es-ES"], ["querer", "to want (boot verb e → ie: quiero, quieres; queremos outside)", "es-ES"], ["Lo siento, no puedo", "Sorry, I can't (poder is an o → ue boot verb)", "es-ES"], ["tengo que", "I have to (followed by an infinitive)", "es-ES"], ["¿Dónde quedamos?", "Where shall we meet? (quedar = to arrange to meet)", "es-ES"]],
      qs: [
        { q: "How do you form the immediate future tense in Spanish?", o: ["Conjugated 'ir' + 'a' + infinitive", "Conjugated 'ir' + 'a' + conjugated verb", "Conjugated 'hacer' + 'a' + infinitive", "'Ir' in the infinitive + 'a' + conjugated verb"], a: 0, e: "The immediate future uses conjugated 'ir' ('voy, vas, va, vamos, vais, van') + glue 'a' + an unchanged infinitive." },
        { q: "How do you say 'This weekend my sister is not going to play padel' in Spanish?", o: ["Este fin de semana mi hermana va no a jugar al pádel.", "Este fin de semana mi hermana no va a juega al pádel.", "Este fin de semana mi hermana no va jugar al pádel.", "Este fin de semana mi hermana no va a jugar al pádel."], a: 3, e: "Put 'no' before conjugated 'ir' ('no va'), include the glue 'a', and keep the second verb in the infinitive ('jugar al pádel')." }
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
