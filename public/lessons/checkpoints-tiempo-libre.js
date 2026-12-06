/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["el tiempo libre", "free time", "es-ES"], ["¿Qué haces en tu tiempo libre?", "What do you do in your free time?", "es-ES"], ["al", "contraction of a + el; never write a el", "es-ES"], ["tengo que", "I have to; never drop que before the next verb", "es-ES"]],
      qs: [
        { q: "What does Señora Cruz's starter question '¿Qué haces en tu tiempo libre?' mean?", o: ["Where do you go at the weekend?", "What do you do in your free time?", "What music do you like listening to?", "Do you want to go to the cinema?"], a: 1, e: "'El tiempo libre' means 'free time', so '¿Qué haces en tu tiempo libre?' asks 'What do you do in your free time?'." },
        { q: "Sam wrote 'Voy a el cine' and 'tengo estudiar' in his chat. Which version fixes both mistakes spotted in the cold open?", o: ["Voy a el cine / tengo que estudiar", "Voy al cine / tengo estudiar", "Voy al cine / tengo que estudiar", "Voy al cine / que tengo estudiar"], a: 2, e: "'a + el' always locks into 'al' ('voy al cine'), and 'tengo' needs 'que' before the next verb ('tengo que estudiar')." }
      ]
    },
    activities: {
      title: "Free-time activities",
      words: [["toco la guitarra", "I play the guitar (tocar for instruments, with no 'a')", "es-ES"], ["juego a los videojuegos", "I play video games (jugar a for games; 'a los' never contracts)", "es-ES"], ["salgo con mis amigos", "I go out with my friends (irregular yo form of salir)", "es-ES"], ["voy de compras", "I go shopping (no article; irregular yo form of ir)", "es-ES"], ["veo la tele", "I watch TV (irregular yo form of ver; la tele is feminine)", "es-ES"], ["escucho música", "I listen to music (no extra 'a' needed before música)", "es-ES"]],
      qs: [
        { q: "Why does Spanish use 'toco la guitarra' instead of 'juego la guitarra'?", o: ["'Tocar' (literally 'to touch') is used for instruments, while 'jugar a' is for games and sports.", "'Jugar' can only be used in the plural 'nosotros' and 'ellos' forms.", "'Tocar' is used for feminine nouns, while 'jugar' is used for masculine nouns.", "'Jugar' means 'to listen to', while 'tocar' means 'to watch'."], a: 0, e: "Remember 'TOCar = TOuCh': use 'tocar' (with no 'a') for musical instruments, and 'jugar a' for games and sports." },
        { q: "Which sentence correctly says 'I go out with my friends and I play the piano'?", o: ["Salo con mis amigos y toco el piano.", "Salgo con mis amigos y juego al piano.", "Salgo con mis amigos y toco al piano.", "Salgo con mis amigos y toco el piano."], a: 3, e: "'Salir' has the irregular yo form 'salgo' (not 'salo'), and musical instruments take 'tocar' with no 'a' ('toco el piano')." }
      ]
    },
    gustar: {
      title: "Gustar, encantar, interesar & preferir",
      words: [["me gusta / me gustan", "I like (gusta for singular or infinitive; gustan for plural)", "es-ES"], ["me encantan los videojuegos", "I love video games (encantar takes -n for plural; never add mucho)", "es-ES"], ["me chifla", "I'm crazy about it (strongest opinion; informal, Spain)", "es-ES"], ["A mi hermana le gusta leer", "My sister likes reading (always add 'a' before a named person)", "es-ES"], ["me aburren las noticias", "the news bores me (aburrir agrees with plural las noticias)", "es-ES"], ["prefiero / preferimos", "I prefer / we prefer (e→ie boot verb; no change in nosotros)", "es-ES"]],
      qs: [
        { q: "With 'gustar', why do you say 'Me gusta bailar y cantar' (singular) but 'Me gustan los videojuegos' (plural)?", o: ["'Gustar' agrees with the person who likes something, not the thing liked.", "'Gustar' means 'to please', so it uses 'gusta' for singular nouns or infinitives and 'gustan' for plural nouns.", "Masculine nouns always take 'gustan', while feminine nouns take 'gusta'.", "You only add '-n' to 'gustar' when the sentence is negative."], a: 1, e: "'Gustar' means 'to please' and agrees with the subject liked: use 'gusta' for one thing or infinitive(s), and 'gustan' for a plural noun." },
        { q: "Which sentence correctly translates 'My brother likes reading, but we prefer to go out'?", o: ["A mi hermano le gusta leer, pero preferimos salir.", "Mi hermano le gusta leer, pero preferimos salir.", "A mi hermano le gusta leer, pero prefierimos salir.", "A mi hermano le gustan leer, pero preferimos salir."], a: 0, e: "Add 'a' before a named person ('A mi hermano le gusta leer'), keep 'gusta' singular before an infinitive, and use 'preferimos' (no stem change outside the boot)." }
      ]
    },
    builder: {
      title: "Describing what you do: who, where, when",
      words: [["Five-part sentence frame", "When → What → Where → Who with → Opinion"], ["los sábados", "on Saturdays / every Saturday (plural for a regular habit)", "es-ES"], ["solo / sola", "alone (agrees with the speaker: solo boy, sola girl)", "es-ES"], ["conmigo / contigo", "with me / with you (special fossil forms)", "es-ES"], ["en casa", "at home (uses no article)", "es-ES"], ["después del colegio", "after school (de + el contracts to del)", "es-ES"]],
      qs: [
        { q: "What is the difference between 'los sábados' and 'el sábado'?", o: ["'Los sábados' means 'at the weekend', while 'el sábado' means 'on Sunday'.", "'Los sábados' is used by boys, while 'el sábado' is used by girls.", "'Los sábados' means every Saturday (a habit), while 'el sábado' means this Saturday (one time).", "'Los sábados' is used only with 'nunca', while 'el sábado' is used with 'siempre'."], a: 2, e: "Remember 'LOS = LOtS of Saturdays': plural 'los sábados' describes a regular habit, whereas singular 'el sábado' means one specific Saturday." },
        { q: "Lucía (a girl) wants to say 'After school I read alone at home.' Which Spanish sentence is correct?", o: ["Después del colegio leo solo en casa.", "Después de el colegio leo sola en casa.", "Después del colegio leo sola en el casa.", "Después del colegio leo sola en casa."], a: 3, e: "'Después del colegio' contracts 'de + el' to 'del', 'sola' agrees with Lucía (female), and 'at home' is 'en casa' with no article." }
      ]
    },
    media: {
      title: "TV, films and music",
      words: [["los dibujos animados", "cartoons (called las caricaturas in Mexico)", "es-ES"], ["los concursos", "game shows / quiz shows", "es-ES"], ["el programa", "the programme (masculine despite ending in -a: mi programa favorito)", "es-ES"], ["las noticias", "the news (always feminine plural: las noticias son aburridas)", "es-ES"], ["las películas de terror", "horror films ('de' + noun labels never change for agreement)", "es-ES"], ["emocionante / emocionantes", "exciting (2-form -e adjective: only adds -s for plural)", "es-ES"]],
      qs: [
        { q: "Which statement about Spanish TV and film nouns is true?", o: ["'El programa' is masculine even though it ends in '-a', so you say 'mi programa favorito'.", "'Las noticias' is singular, so you say 'las noticias es aburrida'.", "The singular word for one TV series ends in '-s': 'una series'.", "Labels with 'de', such as 'de terror', change to 'de terrores' for plural films."], a: 0, e: "'El programa' is masculine ('mi programa favorito'), whereas 'las noticias' is always plural, singular 'una serie' has no '-s', and 'de terror' never changes." },
        { q: "Which sentence correctly says 'I love horror films because they are exciting'?", o: ["Me encanta las películas de terror porque son emocionantes.", "Me encantan las películas de terror porque son emocionantas.", "Me encantan las películas de terror porque son emocionantes.", "Me encantan las películas de terror porque es emocionantes."], a: 2, e: "'Las películas' is plural so use 'encantan' and 'son'; 'de terror' never changes; and '-e' adjective 'emocionante' just adds '-s' ('emocionantes')." }
      ]
    },
    plans: {
      title: "Making plans: ¿Quieres salir?",
      words: [["¿Quieres ir al cine?", "Do you want to go to the cinema? (querer + infinitive)", "es-ES"], ["No puedo porque tengo que estudiar", "I can't because I have to study (never drop 'que')", "es-ES"], ["¿Dónde quedamos?", "Where shall we meet? (quedar = to arrange to meet)", "es-ES"], ["quiero / queremos", "I want / we want (querer e→ie; no stem change outside boot)", "es-ES"], ["puedo / podemos", "I can / we can (poder o→ue; no stem change outside boot)", "es-ES"], ["voy a ver una película", "I am going to watch a film (ir + a + infinitive)", "es-ES"]],
      qs: [
        { q: "In the 'draw the boot' rule for 'querer' (e→ie) and 'poder' (o→ue), which two subjects sit OUTSIDE the boot with no stem change?", o: ["yo and tú", "él/ella and ellos/ellas", "yo and ellos/ellas", "nosotros and vosotros"], a: 3, e: "'Nosotros' and 'vosotros' sit outside the boot, so they keep the original stem: 'queremos, queréis, podemos, podéis'." },
        { q: "How do you correctly say 'On Saturday we are going to go to the cinema'?", o: ["El sábado vamos a ir a el cine.", "El sábado vamos a ir al cine.", "El sábado vamos ir al cine.", "El sábado vamos a vamos al cine."], a: 1, e: "Use singular 'el sábado' for one Saturday, plus the immediate future 'vamos + a + infinitive' and 'a + el = al' ('vamos a ir al cine')." }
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
