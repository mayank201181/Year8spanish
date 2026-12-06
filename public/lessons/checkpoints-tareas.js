/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["¿Qué tienes que hacer en casa?", "What do you have to do at home?", "es-ES"], ["En esta casa, hay que ayudar", "In this house, everyone has to help", "es-ES"], ["veinticinco dólares", "twenty-five dollars (one word for 25; accent on ó)", "es-ES"], ["voy a hacer la cama", "I'm going to make the bed (infinitive after voy a)", "es-ES"], ["planchar es aburrido", "ironing is boring (masculine adjective with an infinitive)", "es-ES"]],
      qs: [
        { q: "What does Señora Cruz's question '¿Qué tienes que hacer en casa?' mean?", o: ["How much pocket money do you get?", "What do you have to do at home?", "Why do you hate doing the ironing?", "What are you going to do tomorrow?"], a: 1, e: "'¿Qué tienes que hacer en casa?' asks 'What do you have to do at home?'" },
        { q: "Sam wrote 'Mañana voy a hago la cama.' Following Verbo's rule, how should Sam correct it?", o: ["Mañana voy a hacer la cama.", "Mañana voy hacer la cama.", "Mañana ir a hago la cama.", "Mañana voy a hace la cama."], a: 0, e: "Do not clash two conjugated verbs: keep 'hacer' in the infinitive after 'voy a'." }
      ]
    },
    vocab: {
      title: "Chores vocabulary",
      words: [["hago la cama", "I make the bed (hacer adds -go in yo only)", "es-ES"], ["pongo la mesa", "I set the table (poner adds -go in yo only)", "es-ES"], ["paso la aspiradora", "I vacuum / do the hoovering", "es-ES"], ["riego las plantas", "I water the plants (regar: e → ie stem-changer)", "es-ES"], ["paseo al perro", "I walk the dog (uses personal a: a + el = al)", "es-ES"], ["hacer la compra", "to do the food shopping (unlike ir de compras for fun)", "es-ES"]],
      qs: [
        { q: "What is the difference between 'ir de compras' and 'hacer la compra'?", o: ["'Ir de compras' is food shopping; 'hacer la compra' is fun shopping.", "'Ir de compras' is only used in Spain; 'hacer la compra' is Latin American.", "'Ir de compras' is fun shopping; 'hacer la compra' is food shopping.", "They mean the exact same thing and are always interchangeable."], a: 2, e: "'Ir de compras' means going shopping for fun (clothes, presents), whereas 'hacer la compra' means doing the food shopping." },
        { q: "Which sentence correctly uses or omits the personal 'a'?", o: ["Mi padre pasea el perro y lava al coche.", "Mi padre pasea al perro y lava al coche.", "Mi padre pasea el perro y lava el coche.", "Mi padre pasea al perro y lava el coche."], a: 3, e: "Pets take the personal 'a' ('a + el = al' → 'pasea al perro'), while objects like cars do not ('lava el coche')." }
      ]
    },
    obligation: {
      title: "Tengo que / debo / hay que",
      words: [["tener que", "to have to (+ infinitive; personal obligation)", "es-ES"], ["deber", "must / should (+ infinitive; duty or advice)", "es-ES"], ["hay que", "one has to (+ infinitive; impersonal rule, never changes)", "es-ES"], ["tenemos que quitar la mesa", "we have to clear the table (tenemos stays outside the boot)", "es-ES"], ["no tengo que cocinar", "I don't have to cook (no need, not 'mustn't')", "es-ES"], ["no debes planchar sin ayuda", "you mustn't iron without help (use no deber for 'mustn't')", "es-ES"]],
      qs: [
        { q: "What does 'No tengo que cocinar' mean in English?", o: ["I don't have to cook (there is no need).", "I mustn't cook (it is forbidden).", "Nobody has to cook in this house.", "I never cook at home."], a: 0, e: "'No tengo que' means 'I don't have to' (no need); use 'no debo' or 'no puedo' for 'mustn't'." },
        { q: "How do you say 'We have to clear the table' in Spanish using 'tener que'?", o: ["Tienemos que quitar la mesa.", "Tenemos que quitamos la mesa.", "Tenemos que quitar la mesa.", "Hay que quitar la mesa."], a: 2, e: "'Nosotros' stays outside the boot ('tenemos', never 'tienemos'), followed by 'que' and the infinitive 'quitar'." }
      ]
    },
    money: {
      title: "How often & pocket money",
      words: [["la paga", "pocket money", "es-ES"], ["a la semana", "per week (al mes = per month)", "es-ES"], ["mis padres me dan", "my parents give me (me goes before the verb)", "es-ES"], ["no cocino nunca", "I never cook (double negative, or Nunca cocino)", "es-ES"], ["veintiún dólares", "21 dollars (21–29 one word; uno → un before masculine nouns)", "es-ES"], ["treinta y cinco", "35 (31–99 use three words with y)", "es-ES"]],
      qs: [
        { q: "What does 'Mis padres me dan cincuenta dólares al mes' mean?", o: ["My parents give me 50 dollars a week.", "I earn 50 dollars a month from chores.", "My parents give me 60 dollars a month.", "My parents give me 50 dollars a month."], a: 3, e: "'Me dan' means 'they give me', 'cincuenta' is 50, and 'al mes' means 'per month'." },
        { q: "How should you write '21 dollars' and '35 dollars' in Spanish?", o: ["veinte y un dólares / treinta y cinco dólares", "veintiún dólares / treinta y cinco dólares", "veintiuno dólares / treintaycinco dólares", "veintiún dolares / treinta y cinco dolares"], a: 1, e: "21–29 are one word with 'uno → un' before masculine nouns ('veintiún'), 31–99 use three words with 'y', and 'dólares' keeps its accent." }
      ]
    },
    opinions: {
      title: "Opinions about chores",
      words: [["odio planchar", "I hate ironing (opinion verb + infinitive)", "es-ES"], ["no me importa", "I don't mind (+ infinitive)", "es-ES"], ["es un rollo", "it's a pain / a drag", "es-ES"], ["es asqueroso", "it's disgusting (masculine singular adjective for chores)", "es-ES"], ["pienso que es injusto", "I think it's unfair (que is compulsory)", "es-ES"], ["mi hermano no hace nada", "my brother doesn't do anything (double negative: no + nada)", "es-ES"]],
      qs: [
        { q: "What do 'No me importa pasar la aspiradora' and '¡Es un rollo!' mean?", o: ["I hate vacuuming / It's unfair!", "I love vacuuming / It's useful!", "I never vacuum / It's disgusting!", "I don't mind vacuuming / It's a drag!"], a: 3, e: "'No me importa' means 'I don't mind', and '¡Es un rollo!' means 'It's a pain / a drag!'" },
        { q: "Which sentence correctly says 'I like cooking and washing the car, and my brother doesn't do anything'?", o: ["Me gusta cocinar y lavar el coche, y mi hermano no hace nada.", "Me gustan cocinar y lavar el coche, y mi hermano no hace nada.", "Me gusta cocinar y lavar el coche, y mi hermano hace nada.", "Me gusta cocino y lavo el coche, y mi hermano no hace nada."], a: 0, e: "Use singular 'gusta' with infinitives ('cocinar y lavar'), and put 'no' before the verb when 'nada' follows it ('no hace nada')." }
      ]
    },
    weekend: {
      title: "This weekend: voy a… (chores)",
      words: [["voy a cocinar", "I'm going to cook (immediate future: ir + a + infinitive)", "es-ES"], ["este fin de semana", "this weekend (signals immediate future plans)", "es-ES"], ["mañana", "tomorrow (watch: la mañana = the morning)", "es-ES"], ["la semana que viene", "next week (also la próxima semana)", "es-ES"], ["no voy a planchar", "I'm not going to iron (put no before ir)", "es-ES"], ["no vamos a ir de compras", "we're not going to go shopping (uses ir twice)", "es-ES"]],
      qs: [
        { q: "What is the difference between 'mañana' and 'la mañana'?", o: ["'Mañana' means 'the morning' and 'la mañana' means 'tomorrow'.", "'Mañana' means 'next week' and 'la mañana' means 'this evening'.", "'Mañana' means 'tomorrow' and 'la mañana' means 'the morning'.", "They both mean 'tomorrow', depending on whether the chore is masculine or feminine."], a: 2, e: "'Mañana' means 'tomorrow', whereas 'la mañana' (with the article 'la') means 'the morning'." },
        { q: "How do you say 'This weekend my parents are not going to clean the bathroom' in Spanish?", o: ["Este fin de semana mis padres van no a limpiar el cuarto de baño.", "Este fin de semana mis padres no van a limpiar el cuarto de baño.", "Este fin de semana mis padres no van limpiar el cuarto de baño.", "Este fin de semana mis padres no van a limpian el cuarto de baño."], a: 1, e: "Put 'no' before 'van' (the 'ellos' form of 'ir'), keep 'a', and leave 'limpiar' in the infinitive." }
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
