/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["mi dormitorio", "my bedroom", "es-ES"], ["tú", "means 'you' (with an accent), not 'your'", "es-ES"], ["cojines", "cushions (plural drops the written accent)", "es-ES"], ["Colour word order", "colours come after the noun in Spanish, not before it"]],
      qs: [
        { q: "In Spanish, where do colour adjectives go compared to the noun they describe?", o: ["Before the noun, just like in English", "After the noun", "Before the article (el / la)", "At the very start of the sentence"], a: 1, e: "In Spanish, colour adjectives go after the noun (so 'una alfombra roja', not 'una roja alfombra')." },
        { q: "How should you write 'your desk' in Spanish (desk = escritorio), avoiding Sam's accent mistake in 'tú armario'?", o: ["tú escritorio", "el escritorio", "tu escritorio", "mi escritorio"], a: 2, e: "Possessive 'your' is 'tu' without an accent ('tú' with an accent means 'you'), giving 'tu escritorio'." }
      ]
    },
    furniture: {
      title: "Furniture vocabulary",
      words: [["el armario", "the wardrobe", "es-ES"], ["el sofá", "the sofa (masculine exception to the -a rule)", "es-ES"], ["la cómoda", "the chest of drawers", "es-ES"], ["la estantería", "the bookcase or shelves", "es-ES"], ["las televisiones", "the televisions (adds -es; written accent drops)", "es-ES"], ["unos / unas", "some (plural forms of un / una)", "es-ES"]],
      qs: [
        { q: "Which of these bedroom nouns breaks the usual '-a = feminine' rule and takes 'el'?", o: ["cama", "alfombra", "cómoda", "sofá"], a: 3, e: "Most nouns ending in -a are feminine, but 'el sofá' is a masculine exception." },
        { q: "Applying the gender, article, and plural rules, how do you say 'some computers' in Spanish (computer = el ordenador)?", o: ["unas ordenadores", "unos ordenadors", "unos ordenadores", "los ordenadores"], a: 2, e: "'El ordenador' is masculine, so 'some' is 'unos', and nouns ending in a consonant add '-es': 'unos ordenadores'." }
      ]
    },
    prepositions: {
      title: "Where is it? Prepositions of place",
      words: [["del", "contraction of de + el (de la, de los, de las never contract)", "es-ES"], ["encima de", "on top of / on", "es-ES"], ["debajo de", "under / underneath", "es-ES"], ["al lado de", "next to / beside", "es-ES"], ["enfrente de", "opposite / facing (unlike delante de, right in front of)", "es-ES"], ["entre … y …", "between … and … (takes no de)", "es-ES"]],
      qs: [
        { q: "What is the difference in meaning between 'delante de' and 'enfrente de'?", o: ["'delante de' means right in front of; 'enfrente de' means opposite or facing", "'delante de' means behind; 'enfrente de' means next to", "'delante de' is used with masculine nouns; 'enfrente de' is used with feminine nouns", "'delante de' means near; 'enfrente de' means far from"], a: 0, e: "'Delante de' means right in front of, whereas 'enfrente de' means opposite or facing." },
        { q: "Which Spanish sentence correctly translates 'The books are under the mirror' (mirror = el espejo)?", o: ["Los libros está debajo del espejo.", "Los libros están debajo de el espejo.", "Los libros están encima del espejo.", "Los libros están debajo del espejo."], a: 3, e: "'Los libros' is plural ('están'), 'under' is 'debajo de', and 'de + el' always contracts to 'del'." }
      ]
    },
    hayesta: {
      title: "Hay vs está / están",
      words: [["hay", "there is / there are (never changes; never takes el or la)", "es-ES"], ["no hay", "there isn't / there aren't (normally drops the article)", "es-ES"], ["está", "is located (singular estar, used with el/la/mi/tu)", "es-ES"], ["están", "are located (plural estar, used with los/las/mis/tus)", "es-ES"], ["¿Qué hay…?", "What is there…? (answered with Hay…)", "es-ES"], ["¿Dónde está…?", "Where is…? (answered with Está…)", "es-ES"]],
      qs: [
        { q: "Which statement about 'hay' is TRUE in Spanish?", o: ["'Hay' changes to 'hayan' when describing plural nouns", "'Hay' never changes form and is never followed by 'el' or 'la'", "'Hay' is used with 'el' and 'la' to say where a known object is", "'No hay' must always be followed by 'un' or 'una'"], a: 1, e: "'Hay' means 'there is / there are', never changes for plural, and takes un/una, numbers, muchos, or bare plurals — never el/la." },
        { q: "Which pair of verbs correctly completes the gaps? 'En mi dormitorio ___ dos sillas. Las sillas ___ cerca de la puerta.'", o: ["hay / están", "están / hay", "hay / está", "hay / son"], a: 0, e: "Introducing 'dos sillas' uses 'hay' (which never changes); locating the known plural 'las sillas' uses 'están' from estar (never ser)." }
      ]
    },
    colours: {
      title: "Colours, agreement & possessives",
      words: [["Adjective agreement", "colours follow the noun: -o has 4 forms; -e and consonants have 2"], ["marrones", "brown (plural of marrón: adds -es and drops the written accent)", "es-ES"], ["naranja", "orange (fixed colour that usually does not change form)", "es-ES"], ["mi / mis", "my (no accent; agrees in number with the thing owned)", "es-ES"], ["su / sus", "his, her, their, or formal your (context tells which)", "es-ES"], ["nuestro / nuestra", "our (changes for both gender and number of thing owned)", "es-ES"]],
      qs: [
        { q: "Which Spanish possessive adjectives change for BOTH gender (masculine/feminine) and number?", o: ["mi and tu", "su and mi", "nuestro and vuestro", "All Spanish possessive adjectives"], a: 2, e: "Only 'nuestro' (our) and 'vuestro' (your, plural) show gender; mi, tu, and su only change for singular or plural." },
        { q: "How do you say 'our brown chairs' in Spanish (chair = la silla; brown = marrón)?", o: ["nuestro sillas marrones", "nuestras sillas marrónes", "nuestras marrones sillas", "nuestras sillas marrones"], a: 3, e: "'Las sillas' is feminine plural, so 'our' is 'nuestras', the colour goes after the noun, and 'marrón' adds '-es' and drops its accent: 'marrones'." }
      ]
    },
    paragraph: {
      title: "Describing my room in a paragraph",
      words: [["compartir", "to share (regular -ir verb: comparto, compartes, comparte, compartimos, compartís, comparten)", "es-ES"], ["ya que", "because / since (linking word for a reason, like porque)", "es-ES"], ["me gustan", "I like (used before plural nouns, e.g. Me gustan mis pósteres)", "es-ES"], ["más … que", "more … than (used to compare two rooms)", "es-ES"], ["sin embargo", "however (connective used to introduce a contrast)", "es-ES"], ["bastante", "quite (intensifier to upgrade adjectives)", "es-ES"]],
      qs: [
        { q: "When giving an opinion in Spanish, when should you use 'me gustan' instead of 'me gusta'?", o: ["When talking about a plural noun, such as 'mis pósteres'", "When talking about a feminine singular noun", "When giving a negative opinion", "When you share your bedroom with someone"], a: 0, e: "Use 'me gusta' with one thing and 'me gustan' with plural nouns, such as 'Me gustan mis pósteres.'" },
        { q: "How do you say 'My brother and I share a bedroom' in Spanish (compartir = to share)?", o: ["Mi hermano y yo comparto un dormitorio.", "Mi hermano y yo compartimos un dormitorio.", "Mi hermano y yo comparten un dormitorio.", "Mi hermano y yo comparte un dormitorio."], a: 1, e: "'Mi hermano y yo' equals 'nosotros' (we), so the regular -ir verb 'compartir' takes '-imos': 'compartimos'." }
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
