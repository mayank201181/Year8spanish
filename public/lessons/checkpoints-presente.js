/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["El presente", "the present tense, the core tense behind Year 8 Spanish", "es-ES"], ["Stem and ending", "the two verb parts that unlock hundreds of verbs from one table"], ["¿Dónde?", "where? (needs an opening ¿ and an accent on ó)", "es-ES"], ["¿Por qué?", "why? (needs an opening ¿ and an accent on é)", "es-ES"]],
      qs: [
        { q: "According to Señora Cruz, spotting which two parts of a verb unlocks hundreds of present-tense verbs from one table?", o: ["The pronoun and the accent", "The preposition and the article", "The stem and the ending", "The gender and the plural"], a: 2, e: "Señora Cruz explains that once you spot the stem and the ending, one table unlocks hundreds of Spanish verbs." },
        { q: "Sam wrote '¿Donde vives?' in his Madrid email. Which version correctly follows Tilde's punctuation and accent rules for asking where someone lives?", o: ["¿Dónde vives?", "¿Donde vives?", "Dónde vives?", "¿Dondé vives?"], a: 0, e: "Spanish questions need an opening ¿ and closing ?, and ¿Dónde? takes an accent on the ó." }
      ]
    },
    regular: {
      title: "Regular -ar, -er, -ir verbs",
      words: [["Infinitive", "dictionary form of a verb ending in -ar, -er, or -ir"], ["hablo", "I speak, I am speaking, or I do speak (no accent)", "es-ES"], ["compartimos", "we share (-ir splits from -er in nosotros -imos and vosotros -ís)", "es-ES"], ["escribís", "you (plural) write (every regular vosotros ending takes an accent)", "es-ES"], ["Subject pronouns", "words like yo and tú; usually dropped unless contrasting"], ["usted", "polite singular you; uses the él/ella verb ending", "es-ES"]],
      qs: [
        { q: "In which two persons do regular -ir present-tense endings differ from regular -er endings?", o: ["yo and tú", "nosotros and vosotros", "él/ella and ellos/ellas", "yo and nosotros"], a: 1, e: "Regular -er and -ir verbs share four endings and only split in nosotros (-emos vs -imos) and vosotros (-éis vs -ís)." },
        { q: "Using the regular -ir endings, how do you conjugate abrir (to open) for vosotros (you plural)?", o: ["abris", "abréis", "abrimos", "abrís"], a: 3, e: "Remove -ir from abrir to get the stem abr-, then add the accented -ir vosotros ending -ís to form abrís." }
      ]
    },
    irregulars: {
      title: "Key irregular verbs",
      words: [["voy", "I go (-oy verb ir: voy, vas, va, vamos, vais, van)", "es-ES"], ["hago", "I do or make (-go verb hacer; only the yo form is irregular)", "es-ES"], ["tengo", "I have (-go in yo, plus e → ie in tienes, tiene, tienen)", "es-ES"], ["vais", "you (plural) go; one syllable, so zero accent (like dais, sois, veis)", "es-ES"], ["veo", "I see or watch (yo form of ver; other forms are regular)", "es-ES"], ["Tengo trece años", "I am thirteen years old (ages always use tener, never ser)", "es-ES"]],
      qs: [
        { q: "Why do the vosotros forms vais, dais, sois, and veis take NO written accent?", o: ["Because irregular verbs never carry accents", "Because they are only one syllable long", "Because they come from -ar verbs", "Because vosotros forms only take accents in the past tense"], a: 1, e: "Vais, dais, sois, and veis are single-syllable words, so they never carry an accent mark." },
        { q: "How do you say 'My brother is thirteen years old' in Spanish?", o: ["Mi hermano es trece años.", "Mi hermano tengo trece años.", "Mi hermano tene trece años.", "Mi hermano tiene trece años."], a: 3, e: "Ages always use tener (never ser), and the él/ella form of tener shifts e → ie to give tiene." }
      ]
    },
    serestar: {
      title: "Ser vs estar",
      words: [["ser", "to be (what it is: Description, Occupation, Characteristic, Time, Origin, Relationship)", "es-ES"], ["estar", "to be (where and how: Position, Location, Action, Condition, Emotion)", "es-ES"], ["hay", "there is or there are (introduces something new)", "es-ES"], ["Mi hermano es aburrido", "my brother is boring (a characteristic, using ser)", "es-ES"], ["Mi hermano está aburrido", "my brother is bored right now (a temporary mood, using estar)", "es-ES"], ["La fiesta es en mi casa", "the party is at my house (events take ser for location)", "es-ES"]],
      qs: [
        { q: "What is the difference between hay and está?", o: ["Hay introduces something new ('there is/are'), while está locates a known thing", "Hay is only for plural nouns, while está is only for singular nouns", "Hay is used for cities and countries, while está is used for people", "Hay gives the time, while está describes permanent characteristics"], a: 0, e: "Hay means 'there is/are' to introduce something new (hay un parque), whereas está says where a specific known thing is (El parque está...)." },
        { q: "Which pair of verbs correctly completes: 'Madrid ___ una ciudad grande y ___ en el centro de España'?", o: ["está ... está", "es ... es", "es ... está", "está ... es"], a: 2, e: "Use ser (es) to describe what Madrid is like, and estar (está) for its location—even permanent cities always take estar." }
      ]
    },
    boot: {
      title: "Stem-changing 'boot' verbs",
      words: [["Boot verb", "verb whose last stem vowel changes in yo, tú, él/ella, and ellos/ellas"], ["quiero", "I want (querer, e → ie; nosotros is queremos, outside the boot)", "es-ES"], ["puedo", "I can or am able to (poder, o → ue; nosotros is podemos)", "es-ES"], ["juego", "I play (jugar, u → ue; nosotros stays outside the boot: jugamos)", "es-ES"], ["pido", "I ask for or order (pedir, e → i; nosotros is pedimos)", "es-ES"], ["cuesta", "it costs (costar, o → ue; plural is cuestan)", "es-ES"]],
      qs: [
        { q: "In a stem-changing 'boot' verb, which two persons stay OUTSIDE the boot and keep the infinitive stem?", o: ["yo and tú", "él/ella and ellos/ellas", "tú and vosotros", "nosotros and vosotros"], a: 3, e: "Only yo, tú, él/ella, and ellos/ellas sit inside the boot; nosotros and vosotros stay outside with no stem change." },
        { q: "Using the o → ue boot verb volver (to return), how do you say 'We return home by bus'?", o: ["Vuelvemos a casa en autobús.", "Volvemos a casa en autobús.", "Volvamos a casa en autobús.", "Vuelven a casa en autobús."], a: 1, e: "Nosotros stays outside the boot, so volver keeps its stem volv- and adds the regular -er ending -emos to form volvemos." }
      ]
    },
    reflexives: {
      title: "Reflexive verbs in the present",
      words: [["levantarse", "to get up (reflexive infinitive in -se; pronouns: me, te, se, nos, os, se)", "es-ES"], ["me despierto", "I wake up (despertarse: reflexive pronoun plus e → ie boot)", "es-ES"], ["me acuesto", "I go to bed (acostarse: reflexive pronoun plus o → ue boot)", "es-ES"], ["me visto", "I get dressed (vestirse: reflexive pronoun plus e → i boot)", "es-ES"], ["antes de acostarme", "before going to bed (after a preposition, glue pronoun to end)", "es-ES"], ["Me lavo los dientes", "I brush my teeth (use el/la/los/las for body parts, never mis)", "es-ES"]],
      qs: [
        { q: "After a preposition such as antes de, después de, or para, where MUST the reflexive pronoun go?", o: ["Before the preposition", "Between the preposition and the infinitive", "Glued to the end of the infinitive, matching the subject", "Dropped completely, because the preposition replaces it"], a: 2, e: "After prepositions like antes de, después de, or para, glue the reflexive pronoun to the end of the infinitive (e.g. antes de acostarme) and match the subject." },
        { q: "How do you say 'We are going to have a shower' using ir a + ducharse?", o: ["Vamos a ducharnos.", "Vamos a ducharse.", "Vamos a nos duchar.", "Nos vamos a ducharnos."], a: 0, e: "With an infinitive, glue the reflexive pronoun to the end (or place it before vamos) and match it to nosotros: Vamos a ducharnos." }
      ]
    },
    negq: {
      title: "Negatives and questions",
      words: [["No hago nada", "I do not do anything (compulsory double negative sandwich)", "es-ES"], ["nunca", "never (drop no when nunca comes before the verb)", "es-ES"], ["nadie", "nobody or not anybody (No hay nadie en casa)", "es-ES"], ["Yo tampoco", "me neither (use A mí tampoco with gustar)", "es-ES"], ["porque", "because (one word, no accent; contrast with ¿Por qué?, why?)", "es-ES"], ["¿Con quién?", "who with? (preposition goes first, plus accent on quién)", "es-ES"]],
      qs: [
        { q: "When does no disappear in a Spanish negative sentence using nunca (never) or nadie (nobody)?", o: ["Whenever you use nunca or nadie, because double negatives are wrong in Spanish", "When nunca or nadie is placed BEFORE the verb", "When the verb is a reflexive verb", "When nunca or nadie is placed AFTER the verb"], a: 1, e: "Double negatives are compulsory when nunca or nadie follows the verb (No ordeno nunca), but no disappears when the negative word comes first (Nunca ordeno)." },
        { q: "Your friend says: 'Salgo con mi prima los sábados.' Which question correctly asks 'Who do you go out with on Saturdays?'", o: ["¿Quién sales con los sábados?", "¿Con quien sales los sábados?", "Con quién sales los sábados?", "¿Con quién sales los sábados?"], a: 3, e: "Written questions need an opening ¿, an accent on the question word (quién), and the preposition placed first (¿Con quién sales los sábados?)." }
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
