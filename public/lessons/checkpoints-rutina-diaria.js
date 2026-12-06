/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["me levanto", "I get up (without me, levanto means lifting something)", "es-ES"], ["a pie", "on foot (fixed phrase; never en pie)", "es-ES"], ["durante la semana", "during the week", "es-ES"], ["en metro", "by underground or MRT", "es-ES"]],
      qs: [
        { q: "What does 'levanto' mean on its own if you leave out the reflexive pronoun 'me'?", o: ["I wake up", "I lift something", "I go to bed", "I leave home"], a: 1, e: "Without 'me', 'levanto' means 'I lift (something)'; you need 'me levanto' to mean 'I get up'." },
        { q: "Sam wants to say 'I get up at quarter past six and go to school on foot.' Which Spanish sentence is correct?", o: ["Levanto a las seis y cuarto y voy al colegio a pie.", "Me levanto a las seis y cuarto y voy al colegio en pie.", "Me levanto a las seis y cuarto y voy al colegio a pie.", "Levanto a las seis y cuarto y voy al colegio en pie."], a: 2, e: "'I get up' needs the reflexive pronoun 'me' ('me levanto'), and 'on foot' is always 'a pie', never 'en pie'." }
      ]
    },
    reflexive: {
      title: "Reflexive verbs: me levanto, me ducho",
      words: [["Reflexive verb", "Action done to yourself; infinitive ends in -se (me, te, se, nos, os, se)"], ["me despierto", "I wake up", "es-ES"], ["me ducho", "I have a shower", "es-ES"], ["me lavo los dientes", "I brush my teeth (use los, never mis, for body parts)", "es-ES"], ["me visto", "I get dressed", "es-ES"], ["me acuesto", "I go to bed", "es-ES"]],
      qs: [
        { q: "Which Spanish sentence correctly means 'I brush my teeth'?", o: ["Me lavo mis dientes.", "Lavo los dientes.", "Te lavo los dientes.", "Me lavo los dientes."], a: 3, e: "Body parts take the article ('los dientes'), not 'mis', because the reflexive pronoun 'me' already shows whose teeth." },
        { q: "Using the reflexive pronoun rules, how do you say 'I don't get up at seven' in Spanish?", o: ["No me levanto a las siete.", "Me no levanto a las siete.", "No levanto me a las siete.", "No levanto a las siete."], a: 0, e: "In negative sentences, 'no' goes before the reflexive pronoun, which stays directly before the conjugated verb." }
      ]
    },
    time: {
      title: "Telling the time: ¿A qué hora…?",
      words: [["Es la una", "It is one o'clock (only singular hour; others use Son las)", "es-ES"], ["y cuarto", "quarter past (add minutes with y up to half past)", "es-ES"], ["y media", "half past", "es-ES"], ["menos cuarto", "quarter to (after half past, subtract from the next hour)", "es-ES"], ["¿A qué hora…?", "At what time…? (answer with a la una or a las…)", "es-ES"], ["de la tarde", "in the afternoon or evening (use de after a clock time)", "es-ES"]],
      qs: [
        { q: "How should you start your answer to '¿A qué hora te levantas?' (At what time do you get up?) for 7:00?", o: ["Son las siete", "Es la siete", "A las siete", "En las siete"], a: 2, e: "'¿A qué hora…?' asks 'At what time…?', so you answer with 'a las' (or 'a la una'), not 'son las'." },
        { q: "It is 7:45. How do you say this time in everyday Spanish to answer '¿Qué hora es?'?", o: ["Son las siete menos cuarto.", "Son las ocho menos cuarto.", "Son las ocho y cuarto.", "Es las ocho menos cuarto."], a: 1, e: "After half past, name the next hour ('ocho') and subtract with 'menos cuarto'; plural hours use 'son las'." }
      ]
    },
    morning: {
      title: "Morning routine & sequencers",
      words: [["desayuno", "I have breakfast (also noun: el desayuno, breakfast)", "es-ES"], ["me pongo el uniforme", "I put on my uniform", "es-ES"], ["salgo de casa", "I leave home", "es-ES"], ["voy al colegio", "I go to school (contraction: a + el = al)", "es-ES"], ["en autobús", "by bus (use en for vehicles, but a pie for on foot)", "es-ES"], ["primero, luego, después", "first, then, afterwards (sequencers; note accent on después)", "es-ES"]],
      qs: [
        { q: "In Spanish, what happens when 'a' is immediately followed by 'el', as in 'I go to school'?", o: ["They contract into 'al' (voy al colegio).", "They stay separate as 'a el' (voy a el colegio).", "They contract into 'del' (voy del colegio).", "'El' is dropped, leaving only 'a' (voy a colegio)."], a: 0, e: "'a + el' always locks into the contraction 'al', so write 'voy al colegio' and 'llego al colegio'." },
        { q: "Priya wants to say 'First I have breakfast, then I go to school on foot.' Which Spanish sentence is correct?", o: ["Primero desayuno, luego voy a el colegio a pie.", "Primero desayuno, luego voy al colegio en pie.", "Finalmente desayuno, primero voy al colegio a pie.", "Primero desayuno, luego voy al colegio a pie."], a: 3, e: "Use 'primero' (first) and 'luego' (then), contract 'a + el' to 'al colegio', and write 'a pie' for 'on foot'." }
      ]
    },
    evening: {
      title: "Afternoon and evening routine",
      words: [["meriendo", "I have an afternoon snack (la merienda, around 5–6 p.m. in Spain)", "es-ES"], ["hago los deberes", "I do my homework (los deberes is always plural)", "es-ES"], ["veo la tele", "I watch TV (yo form veo has an extra e)", "es-ES"], ["después del colegio", "after school (before a noun with el, de + el = del)", "es-ES"], ["después de cenar", "after having dinner (después de + infinitive, never ceno)", "es-ES"], ["antes de acostarme", "before going to bed (antes de + infinitive with pronoun attached)", "es-ES"]],
      qs: [
        { q: "What form of a verb must always follow 'antes de' or 'después de' in Spanish?", o: ["The yo form (e.g. después de ceno)", "The infinitive ending in -ar, -er, or -ir (e.g. después de cenar)", "The ellos form (e.g. después de cenan)", "The infinitive with 'del' in front (e.g. después del cenar)"], a: 1, e: "Because 'de' is a preposition, any verb straight after 'antes de' or 'después de' must stay in the infinitive." },
        { q: "How do you say 'Before going to bed, I watch TV' in Spanish?", o: ["Antes de me acuesto, veo la tele.", "Antes de acostarse, veo la tele.", "Antes de acostarme, veo la tele.", "Antes de acostarme, vo la tele."], a: 2, e: "Use 'antes de' + infinitive with the matching pronoun attached ('acostarme' for 'I'), and 'veo' with its extra 'e'." }
      ]
    },
    boot: {
      title: "Boot verbs and irregular yo forms",
      words: [["Boot verbs", "Stem changes in yo, tú, él/ella, ellos/ellas; nosotros and vosotros stay regular"], ["duermo, dormimos", "I sleep, we sleep (o→ue boot verb; nosotros stays outside the boot)", "es-ES"], ["empiezo, empezamos", "I start, we start (e→ie boot verb; also despertarse, merendar)", "es-ES"], ["juego, jugamos", "I play, we play (the only u→ue boot verb)", "es-ES"], ["hago, salgo, me pongo", "I do, I leave, I put on (irregular -go yo forms)", "es-ES"], ["voy, vas, va, vamos, vais, van", "present tense of ir (to go), irregular in all six forms", "es-ES"]],
      qs: [
        { q: "In a Spanish 'boot' (stem-changing) verb, which two forms sit OUTSIDE the boot and keep their regular stem vowel?", o: ["yo and tú", "él/ella and ellos/ellas", "yo and ellos/ellas", "nosotros and vosotros"], a: 3, e: "Only yo, tú, él/ella, and ellos/ellas change inside the boot; nosotros and vosotros stress the ending and stay regular." },
        { q: "'Despertarse' is an e→ie boot verb. How do you complete 'Nosotros ___ a las siete' (We wake up at seven)?", o: ["nos despertamos", "nos despiertamos", "se despertamos", "despertamos"], a: 0, e: "'Nosotros' sits outside the boot, so 'despertarse' keeps its plain 'e' stem and takes the pronoun 'nos': 'nos despertamos'." }
      ]
    },
    others: {
      title: "Describing someone else's routine",
      words: [["se levanta, se levantan", "he/she gets up, they get up (se + matching verb ending)", "es-ES"], ["nos levantamos", "we get up (used for 'X y yo', e.g. mi hermana y yo)", "es-ES"], ["mientras que", "whereas (comparison linker)", "es-ES"], ["en cambio", "on the other hand (comparison linker)", "es-ES"], ["más tarde que", "later than (opposite: más temprano que, earlier than)", "es-ES"], ["los fines de semana", "at weekends (and los sábados = on Saturdays; no word for 'on')", "es-ES"]],
      qs: [
        { q: "Which Spanish comparison linker means 'whereas'?", o: ["en cambio", "mientras que", "más tarde que", "también"], a: 1, e: "'Mientras que' means 'whereas'; 'en cambio' is 'on the other hand', 'más tarde que' is 'later than', and 'también' is 'also'." },
        { q: "How do you say 'On Saturdays, my brother and I get up late' in Spanish?", o: ["En los sábados, mi hermano y yo nos levantamos tarde.", "Los sábados, mi hermano y yo se levantan tarde.", "Los sábados, mi hermano y yo me levanto tarde.", "Los sábados, mi hermano y yo nos levantamos tarde."], a: 3, e: "'Los sábados' needs no word for 'on', and 'mi hermano y yo' equals 'nosotros', so use 'nos levantamos'." }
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
