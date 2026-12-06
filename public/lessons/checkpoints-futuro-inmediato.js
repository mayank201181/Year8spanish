/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["el futuro inmediato", "the near future tense ('going to')", "es-ES"], ["ir", "to go; the verb powering the near future", "es-ES"], ["voy a jugar", "I'm going to play (ir + a + infinitive)", "es-ES"], ["al cine", "to the cinema (instead of 'a el cine')", "es-ES"]],
      qs: [
        { q: "Which single Spanish verb powers the near future tense ('going to')?", o: ["ser", "ir", "hacer", "estar"], a: 1, e: "Señora Cruz explains that Spanish builds its near future with one verb: ir (to go), as in voy a jugar." },
        { q: "In Sam's draft text, he wrote 'voy jugar al tenis' and 'voy a el cine'. Which option fixes both mistakes?", o: ["voy a jugar al tenis / voy al cine", "voy jugar a el tenis / voy al cine", "voy a juego al tenis / voy a el cine", "voy a jugar al tenis / voy a el cine"], a: 0, e: "Near future needs 'a' before the unchanged verb (voy a jugar), and 'a el' must contract to 'al' (al cine)." }
      ]
    },
    ir: {
      title: "The verb ir: voy, vas, va…",
      words: [["voy, vas, va, vamos, vais, van", "present tense of ir (to go); vais takes no accent", "es-ES"], ["al", "contraction of a + el (a la, a los, a las stay separate)", "es-ES"], ["¿Adónde?", "to where? — asks about movement (e.g. ¿Adónde vas?)", "es-ES"], ["¿Dónde?", "where? — asks about location (e.g. ¿Dónde estás?)", "es-ES"], ["en metro", "by metro / MRT (transport takes en)", "es-ES"], ["a pie", "on foot (exception to en + transport)", "es-ES"]],
      qs: [
        { q: "Which is the correct vosotros (you plural) form of ir in the present tense?", o: ["vaís", "váis", "vais", "vemos"], a: 2, e: "Vais has no written accent because it is a single syllable (unlike two-syllable habláis)." },
        { q: "How do you say 'My parents go to the market on foot' in Spanish (el mercado = the market)?", o: ["Mis padres van a el mercado a pie.", "Mis padres va al mercado a pie.", "Mis padres van al mercado en pie.", "Mis padres van al mercado a pie."], a: 3, e: "Mis padres (they) takes van, a + el contracts to al (al mercado), and 'on foot' is a pie (not en)." }
      ]
    },
    formula: {
      title: "Forming ir + a + infinitive",
      words: [["Near future formula", "present tense of ir + a + unchanged infinitive"], ["voy a ir", "I'm going to go (normal near-future form)", "es-ES"], ["No voy a salir", "I'm not going to go out (no goes before ir)", "es-ES"], ["¿Qué vas a hacer?", "What are you going to do? (replace hacer to answer)", "es-ES"], ["me voy a levantar", "I'm going to get up (reflexive pronoun before ir)", "es-ES"], ["voy a levantarme", "I'm going to get up (reflexive pronoun on infinitive)", "es-ES"]],
      qs: [
        { q: "In the near future formula (ir + a + infinitive), which part changes to show who is doing the action?", o: ["Only the verb ir", "Only the infinitive", "Both ir and the infinitive", "The word a and the infinitive"], a: 0, e: "Only ir changes (voy, vas, va…); 'a' never vanishes and the infinitive stays in its base dictionary form." },
        { q: "How do you correctly say 'I'm going to get up early' using the reflexive verb levantarse?", o: ["Voy a me levantar temprano.", "Me voy a levantarme temprano.", "Voy a levantarse temprano.", "Voy a levantarme temprano."], a: 3, e: "Match the pronoun to yo (me) and place it either before ir (me voy a levantar) or glued to the infinitive (voy a levantarme) — never in the middle or twice." }
      ]
    },
    time: {
      title: "Future time phrases",
      words: [["pasado mañana", "the day after tomorrow ('past tomorrow')", "es-ES"], ["mañana por la mañana", "tomorrow morning (mañana = tomorrow; la mañana = morning)", "es-ES"], ["este fin de semana", "this weekend (este/esta agrees with the noun)", "es-ES"], ["la semana que viene", "next week (que viene goes after and never changes)", "es-ES"], ["la próxima semana", "next week (próximo/próxima goes before and agrees)", "es-ES"], ["el sábado", "on Saturday — one coming Saturday (no word for 'on')", "es-ES"]],
      qs: [
        { q: "What does 'pasado mañana' mean in English?", o: ["yesterday", "the day after tomorrow", "next week", "tomorrow morning"], a: 1, e: "Pasado mañana literally means 'past tomorrow' — the day after tomorrow." },
        { q: "How do you write 'next week' in Spanish (la semana = feminine)?", o: ["la próxima semana que viene", "la próximo semana", "la semana que viene", "el semana que viene"], a: 2, e: "Choose one pattern — la semana que viene (unchanging) or la próxima semana (agreeing) — and never mix them." }
      ]
    },
    plans: {
      title: "Plans, invitations and predictions",
      words: [["¿Te apetece…?", "Do you fancy…? (followed by an infinitive)", "es-ES"], ["Lo siento, no puedo.", "Sorry, I can't. (polite refusal)", "es-ES"], ["¿A qué hora quedamos?", "What time shall we meet?", "es-ES"], ["va a llover", "it's going to rain (weather prediction)", "es-ES"], ["va a hacer calor", "it's going to be hot (weather keeps hacer, never ser)", "es-ES"], ["va a ser genial", "it's going to be great (event prediction or opinion)", "es-ES"]],
      qs: [
        { q: "What does '¿A qué hora quedamos?' mean when arranging plans with a friend?", o: ["Where shall we meet?", "What time shall we meet?", "Do you fancy going out?", "Are you going to stay?"], a: 1, e: "Quedar means to arrange to meet, so ¿A qué hora quedamos? asks 'What time shall we meet?'." },
        { q: "How do you predict 'It's going to be hot, and the school trip is going to be fun' (la excursión = feminine)?", o: ["Va a hacer calor, y la excursión va a ser divertida.", "Va a ser calor, y la excursión va a ser divertida.", "Va a hacer calor, y la excursión va a ser divertido.", "Va a haber calor, y la excursión va a hacer divertida."], a: 0, e: "Weather keeps hacer (va a hacer calor), and the adjective after va a ser agrees with feminine la excursión (divertida)." }
      ]
    },
    tenses: {
      title: "Present vs future: time frames",
      words: [["Time frame", "whether a sentence is present or future — check verb and time phrase"], ["los sábados", "every Saturday — signals a present-tense habit", "es-ES"], ["este sábado", "this Saturday — one occasion for a future plan", "es-ES"], ["normalmente", "normally — time phrase signalling a present habit", "es-ES"], ["Voy al cine", "I go / I'm going to the cinema (present: ir + place)", "es-ES"], ["Voy a ir al cine", "I'm going to go to the cinema (near future)", "es-ES"]],
      qs: [
        { q: "Why is 'Voy al cine' in the present tense rather than the near future?", o: ["Because ir can never be used in the near future", "Because voy only describes weekly habits", "Because a is followed by a place (el cine), not an infinitive", "Because it needs a future time phrase like los sábados"], a: 2, e: "Ir a + place (Voy al cine) is present movement; the near future needs ir + a + infinitive (Voy a ir al cine)." },
        { q: "How do you rewrite 'Los sábados juego al tenis' as a near-future plan for tomorrow ('Mañana')?", o: ["Mañana estoy jugando al tenis.", "Mañana voy a juego al tenis.", "Mañana voy jugar al tenis.", "Mañana voy a jugar al tenis."], a: 3, e: "Find the infinitive jugar (no stem change), conjugate ir for yo (voy), keep 'a', and avoid the English '-ing' trap (estoy jugando)." }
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
