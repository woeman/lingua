(function () {
  'use strict';
  var N = window.NUMBERS, CORE = window.CORE, LANGS = N.LANGS;
  var KEY = 'lingua-v1';
  var SPEAK_KEY = 'lingua-speak';
  var app = document.getElementById('app');
  function speakOn() {
    try { return localStorage.getItem(SPEAK_KEY) === 'on'; } catch (e) { return false; }
  }
  function applySpeakHash() {
    var href = String(location.href || ''), hash = location.hash || '';
    try {
      if (hash === '#speak=on' || /#speak=on$/.test(href)) localStorage.setItem(SPEAK_KEY, 'on');
      else if (hash === '#speak=off' || /#speak=off$/.test(href)) localStorage.removeItem(SPEAK_KEY);
    } catch (e) {}
  }
  applySpeakHash();
  window.addEventListener('hashchange', function () { applySpeakHash(); if (!run) renderHome(); });

  // ---------------- State ----------------
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.lang = LANGS[S.lang] ? S.lang : 'zh';
  S.settings = S.settings || { roman: true, slow: false };
  S.streak = S.streak || { count: 0, last: '' };
  S.langs = S.langs || {};
  function LS(code) {
    if (!S.langs[code]) S.langs[code] = { stage: 0, hist: {}, cards: {}, newDay: '', newCount: 0, done: '' };
    return S.langs[code];
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------------- Dates ----------------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return ymd(new Date()); }
  function addDays(s, n) { var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return ymd(d); }
  function streakNow() { // a streak only counts if the last session was today or yesterday
    var t = today();
    return (S.streak.last === t || S.streak.last === addDays(t, -1)) ? S.streak.count : 0;
  }

  // ---------------- Helpers ----------------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function weighted(pairs) { var t = 0, i; for (i = 0; i < pairs.length; i++) t += pairs[i][1]; var r = Math.random() * t; for (i = 0; i < pairs.length; i++) { r -= pairs[i][1]; if (r <= 0) return pairs[i][0]; } return pairs[0][0]; }
  function uniqBy(arr, f) { var seen = {}; return arr.filter(function (x) { var k = f(x); if (seen[k]) return false; seen[k] = 1; return true; }); }

  // ---------------- Content ----------------
  var DECKS = {};
  function vocabFrom(line) {
    var p = line.split('|');
    return { id: p[0].trim(), t: p[0].trim(), k: (p[1] || '').trim(), r: (p[2] || '').trim(), e: (p[3] || '').trim() };
  }
  function sentenceFrom(line) {
    var p = line.split('|');
    var ts = p[0].split('/').map(function (x) { return x.trim(); }).filter(Boolean);
    var rs = (p[1] || '').split('/').map(function (x) { return x.trim(); });
    return { toks: ts.map(function (t, i) { return { t: t, r: rs[i] || '', k: '' }; }), e: (p[2] || '').trim() };
  }
  function deck(code) {
    if (DECKS[code]) return DECKS[code];
    var c = CORE[code] || { vocab: [], sentences: [], script: [] };
    DECKS[code] = {
      vocab: c.vocab.map(vocabFrom),
      sentences: c.sentences.map(sentenceFrom),
      script: c.script.map(function (l) { var p = l.split('|'); return { sym: p[0], ans: p[1], say: p[2] || p[0] }; }),
      scriptName: c.scriptName || 'Script',
      packs: 0
    };
    return DECKS[code];
  }

  // Pictures (Gemini art): img/words/<key>.jpg, matched on the English meaning.
  var PIC_WORDS = 'water tea coffee rice bread eat drink go come see big small hot morning night today tomorrow yesterday now person friend mother father house school book money cat dog teacher hello thank-you sorry yes no how-much'.split(' ');
  var PIC_ALIAS = { 'mum': 'mother', 'mom': 'mother', 'mama': 'mother', 'dad': 'father', 'papa': 'father', 'home': 'house', 'look': 'see', 'thanks': 'thank-you', 'hi': 'hello', 'excuse me': 'sorry', 'not': 'no', 'evening': 'night', 'cash': 'money', 'large': 'big', 'little': 'small' };
  function picFor(w) {
    var parts = String(w.e || '').toLowerCase().split('/');
    for (var i = 0; i < parts.length; i++) {
      var k = parts[i].replace(/[!?.,()]/g, '').replace(/^to /, '').replace(/^(a|an|the) /, '').trim();
      k = PIC_ALIAS[k] || k.replace(/ /g, '-');
      if (PIC_WORDS.indexOf(k) >= 0) return 'img/words/' + k + '.jpg';
    }
    return '';
  }
  var SCENES = {
    'i drink tea': 'i-drink-tea', 'im drinking tea': 'i-drink-tea', 'how are you': 'how-are-you',
    'i am a teacher': 'i-am-a-teacher', 'im a teacher': 'i-am-a-teacher', 'i want to eat rice': 'i-want-to-eat-rice',
    'he doesnt drink coffee': 'he-doesnt-drink-coffee', 'i dont drink coffee': 'he-doesnt-drink-coffee',
    'how much is this': 'how-much-is-this', 'i go to school tomorrow': 'school-tomorrow', 'ill go to school tomorrow': 'school-tomorrow',
    'im going to school tomorrow': 'school-tomorrow', 'where is the toilet': 'where-is-the-toilet', 'i have a cat': 'i-have-a-cat',
    'its hot today': 'hot-today', 'its very hot today': 'hot-today', 'whats your name': 'whats-your-name',
    'my friend is very nice': 'my-friend-is-nice', 'my friend is nice': 'my-friend-is-nice', 'i like cats': 'i-like-cats', 'i love cats': 'i-like-cats',
    'i watch a film with a friend': 'film-with-a-friend', 'there is a dog': 'there-is-a-dog', 'i have a dog': 'there-is-a-dog',
    'i want to eat bread': 'i-want-to-eat-bread'
  };
  function sceneFor(e) {
    var k = String(e || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
    return SCENES[k] ? 'img/scenes/' + SCENES[k] + '.jpg' : '';
  }
  function picHtml(src, cls) { return src ? '<img class="' + cls + '" src="' + src + '" alt="" loading="lazy">' : ''; }

  // Extra packs written later (for example by Grok) live in content/<lang>/vocab-01.md, sentences-01.md ...
  function tableRows(md) {
    var rows = [], first = true;
    md.split(/\r?\n/).forEach(function (line) {
      line = line.trim();
      if (line.charAt(0) !== '|') { first = true; return; }
      var cells = line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); });
      if (cells.every(function (c) { return /^:?-{2,}:?$/.test(c) || c === ''; })) return;
      if (first) { first = false; return; } // header row
      rows.push(cells);
    });
    return rows;
  }
  function loadPacks(code) {
    if (!/^https?:/.test(location.protocol)) return Promise.resolve();
    var d = deck(code);
    if (d.loading) return d.loading;
    function probe(kind, i) {
      var url = 'content/' + code + '/' + kind + '-' + pad(i) + '.md';
      return fetch(url, { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) return;
        return r.text().then(function (txt) {
          tableRows(txt).forEach(function (c) {
            if (kind === 'vocab' && c.length >= 4 && c[0] && c[3]) d.vocab.push(vocabFrom(c.slice(0, 4).join('|')));
            if (kind === 'sentences' && c.length >= 3 && c[0] && c[2]) d.sentences.push(sentenceFrom(c.slice(0, 3).join('|')));
          });
          d.packs++;
          if (i < 40) return probe(kind, i + 1);
        });
      }).catch(function () {});
    }
    d.loading = Promise.all([probe('vocab', 1), probe('sentences', 1)]).then(function () {
      d.vocab = uniqBy(d.vocab, function (v) { return v.id; });
      d.sentences = uniqBy(d.sentences, function (s) { return s.toks.map(function (t) { return t.t; }).join(' '); });
    });
    return d.loading;
  }

  // ---------------- Speech ----------------
  var synth = window.speechSynthesis;
  var voices = [];
  function refreshVoices() { if (synth) voices = synth.getVoices() || []; }
  refreshVoices();
  if (synth && 'onvoiceschanged' in synth) synth.onvoiceschanged = function () { refreshVoices(); if (!run) renderHome(); };
  function voiceFor(lang) {
    var norm = function (s) { return (s || '').replace('_', '-').toLowerCase(); };
    var want = norm(lang), base = want.split('-')[0];
    return voices.filter(function (v) { return norm(v.lang) === want; })[0] ||
      voices.filter(function (v) { return norm(v.lang).split('-')[0] === base; })[0] || null;
  }
  function hasVoice(code) { return !!(synth && voiceFor(LANGS[code].tts)); }
  function speak(text, code) {
    if (!synth || !text) return;
    try {
      synth.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = LANGS[code].tts;
      var v = voiceFor(u.lang); if (v) u.voice = v;
      u.rate = S.settings.slow ? 0.6 : 0.85;
      synth.speak(u);
    } catch (e) {}
  }
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listenMic(code, done) {
    var r = new Rec();
    r.lang = LANGS[code].tts; r.interimResults = false; r.maxAlternatives = 5;
    var got = false;
    r.onresult = function (ev) {
      got = true;
      var alts = []; for (var i = 0; i < ev.results[0].length; i++) alts.push(ev.results[0][i].transcript);
      done(alts);
    };
    r.onerror = function () { if (!got) { got = true; done(null); } };
    r.onend = function () { if (!got) done([]); };
    r.start();
  }
  function squash(s) { return String(s).toLowerCase().replace(/[\s.,!?。、？！'’\-=+×xX]/g, ''); }

  // ---------------- Readings ----------------
  // Small lines under the big text: kana (Japanese) and romanization (when switched on).
  function readingLines(code, toks) {
    var lines = [];
    if (code === 'ja') lines.push(toks.map(function (t) { return t.k || t.t; }).join(' '));
    if (S.settings.roman) {
      var r = toks.map(function (t) { return t.r; }).filter(Boolean);
      if (r.length) lines.push(code === 'ko' ? N.textOf(code, toks, 'r') : r.join(' '));
    }
    return lines.filter(Boolean);
  }
  function wordReading(code, w) {
    var lines = [];
    if (w.k && w.k !== w.t) lines.push(w.k);
    if (S.settings.roman && w.r) lines.push(w.r);
    return lines;
  }
  function joinToks(code, toks) {
    var j = LANGS[code].join;
    return toks.map(function (t) { return t.t; }).join(j === '' && code !== 'zh' && code !== 'ja' ? ' ' : j);
  }

  // ---------------- Item builders ----------------
  // Every item: { type, label, prompt:{big,sub[],audio,autoplay,hideText}, ...type data, solution:{big,sub[],audio}, onResult(ok) }

  function recordStage(code, si, ok) {
    var ls = LS(code), h = ls.hist[si] = ls.hist[si] || [];
    h.push(ok ? 1 : 0); if (h.length > 15) h.shift();
    var score = h.reduce(function (a, b) { return a + b; }, 0);
    if (si === ls.stage && h.length >= 12 && score >= 12 && ls.stage < N.STAGES.length - 1) {
      ls.stage++; ls.justUnlocked = N.STAGES[ls.stage].name;
    }
    save();
  }

  function numberItem(code, si) {
    var L = LANGS[code], p = N.STAGES[si].gen(), formula = !p.nums;
    var full = N.tokens(code, p), q = N.tokens(code, p, true);
    var solution = { big: N.textOf(code, full, 't'), sub: readingLines(code, full), audio: N.speechOf(code, full) };
    var type = formula ? weighted([['answer', 25], ['build', 30], ['solve', 30], ['say', 15]])
                       : weighted([['build', 40], ['listen', 40], ['say', 20]]);
    if ((type === 'listen' || type === 'solve') && !hasVoice(code) && !synth) type = 'build';
    var item = { label: N.STAGES[si].name, solution: solution, onResult: function (ok) { recordStage(code, si, ok); } };

    if (type === 'answer') {
      var c = p.c, opts = [c];
      [c + 1, c - 1, c + 10, c - 10, c + 2, (p.op === '×' ? p.a + p.b : p.a * p.b)].forEach(function (x) {
        if (x >= 0 && opts.indexOf(x) < 0 && opts.length < 4) opts.push(x);
      });
      item.type = 'mc';
      item.prompt = { big: N.digitsOf(p, true), sub: ['Answer in ' + L.name] };
      item.choices = shuffle(opts).map(function (n) { var t = L.num(n); return { label: t.t, sub: wordReading(code, t), correct: n === c, audio: t.s }; });
      item.choiceAudio = true;
      return item;
    }
    if (type === 'build') {
      var extra = [];
      var nums = p.nums ? p.nums : [p.a, p.b, p.c];
      while (extra.length < (p.nums ? 2 : 2)) {
        var base = pick(nums), d = pick([1, 2, 10, 11, -1, -10]), n = base + d;
        if (n >= 0 && nums.indexOf(n) < 0 && extra.indexOf(n) < 0) extra.push(n);
      }
      var tiles = full.concat(extra.map(L.num));
      if (formula) { var wrongOp = pick(['+', '-', '×'].filter(function (o) { return o !== p.op; })); tiles.push(L.ops[wrongOp]); }
      item.type = 'tiles';
      item.prompt = { big: N.digitsOf(p), sub: ['Build it in ' + L.name] };
      item.target = full.map(function (t) { return t.t; });
      item.tiles = shuffle(tiles);
      return item;
    }
    if (type === 'listen' || type === 'solve') {
      var toks = type === 'solve' ? q : full;
      item.type = 'keypad';
      item.prompt = { big: N.textOf(code, toks, 't') + (type === 'solve' ? ' ?' : ''), sub: readingLines(code, toks),
        audio: N.speechOf(code, toks), autoplay: true, hideText: hasVoice(code) };
      item.hint = type === 'solve' ? 'Type the answer' : (p.nums.length > 1 ? 'Type the numbers you hear' : 'Type the number you hear');
      item.expect = N.answerNums(p);
      item.multi = !!(p.nums && p.nums.length > 1);
      return item;
    }
    item.type = 'reveal';
    item.prompt = { big: N.digitsOf(p), sub: ['Say it in ' + L.name + ', then check'] };
    item.micExpect = { digits: formula ? [p.a, p.b, p.c] : p.nums, text: solution.big };
    return item;
  }

  function grade(code, w, ok) {
    var ls = LS(code), c = ls.cards[w.id], t = today();
    var steps = [0, 1, 2, 4, 8, 16, 32, 64];
    if (!c) { c = ls.cards[w.id] = { b: 0, d: t }; if (ls.newDay !== t) { ls.newDay = t; ls.newCount = 0; } ls.newCount++; }
    c.b = ok ? Math.min(c.b + 1, 7) : 0;
    c.d = addDays(t, ok ? steps[c.b] : 0);
    save();
  }
  function dueWords(code) {
    var ls = LS(code), t = today();
    return deck(code).vocab.filter(function (w) { var c = ls.cards[w.id]; return c && c.d <= t; })
      .sort(function (a, b) { return ls.cards[a.id].d < ls.cards[b.id].d ? -1 : 1; });
  }
  var LIVE = 'https://lingua-live-1.ai.studio/';
  function liveSafe(words) {
    var out = [], seen = {};
    (words || []).forEach(function (w) {
      var t = String(w || '');
      if (!t || t.indexOf(',') >= 0 || seen[t] || out.length >= 8) return;
      seen[t] = 1; out.push(t);
    });
    return out;
  }
  function livePracticeWords(code) {
    var ls = LS(code), due = dueWords(code).map(function (w) { return w.t; });
    var met = deck(code).vocab.filter(function (w) { return ls.cards[w.id]; }).map(function (w) { return w.t; });
    return liveSafe(due.concat(met));
  }
  function liveUrl(code, words) {
    var lang = LANGS[code] ? code : 'zh';
    var url = LIVE + '#lang=' + encodeURIComponent(lang);
    var list = liveSafe(words);
    if (list.length) url += '&words=' + list.map(encodeURIComponent).join(',');
    return url;
  }
  function newWords(code) {
    var ls = LS(code);
    return deck(code).vocab.filter(function (w) { return !ls.cards[w.id]; });
  }
  function newLeftToday(code) { var ls = LS(code); return Math.max(0, 6 - (ls.newDay === today() ? ls.newCount : 0)); }

  function vocabItem(code, w) {
    var d = deck(code), c = LS(code).cards[w.id];
    var audio = w.k || w.t;
    var pic = picFor(w);
    var solution = { big: w.t, sub: wordReading(code, w).concat([w.e]), audio: audio, pic: pic };
    var base = { label: !c ? 'New word' : 'Words', word: w.t, solution: solution, onResult: function (ok) { grade(code, w, ok); } };
    if (!c || c.b < 2) {
      var others = shuffle(d.vocab.filter(function (x) { return x.e !== w.e; })).slice(0, 3);
      base.type = 'mc';
      base.prompt = { big: w.t, sub: wordReading(code, w), audio: audio, autoplay: true }; // no picture here: it would give away the English answer (it shows after answering)
      base.choices = shuffle([w].concat(others)).map(function (x) { return { label: x.e, correct: x === w }; });
      return base;
    }
    base.type = 'reveal';
    base.prompt = { big: w.e, sub: ['Say it in ' + LANGS[code].name], pic: pic };
    base.micExpect = { text: w.k || w.t, alt: w.t };
    return base;
  }
  function vocabItems(code, n) {
    var due = dueWords(code), fresh = newWords(code).slice(0, newLeftToday(code));
    var chosen = due.slice(0, n);
    while (chosen.length < n && fresh.length) chosen.push(fresh.shift());
    if (chosen.length < Math.min(4, n)) { // all caught up: light review of words already met
      var met = deck(code).vocab.filter(function (w) { return LS(code).cards[w.id] && chosen.indexOf(w) < 0; });
      chosen = chosen.concat(shuffle(met).slice(0, Math.min(4, n) - chosen.length));
    }
    return chosen.map(function (w) { return vocabItem(code, w); });
  }

  function listenItems(code, n) {
    var d = deck(code), ls = LS(code);
    var pool = d.vocab.filter(function (w) { return ls.cards[w.id]; });
    if (pool.length < 6) pool = d.vocab.slice(0, 15);
    return shuffle(pool).slice(0, n).map(function (w) {
      var others = shuffle(d.vocab.filter(function (x) { return x.e !== w.e; })).slice(0, 3);
      return { type: 'mc', label: 'Listening', word: w.t,
        prompt: { big: w.t, sub: wordReading(code, w), audio: w.k || w.t, autoplay: true, hideText: hasVoice(code) },
        choices: shuffle([w].concat(others)).map(function (x) { return { label: x.e, correct: x === w }; }),
        solution: { big: w.t, sub: wordReading(code, w).concat([w.e]), audio: w.k || w.t, pic: picFor(w) } };
    });
  }

  function sentenceItems(code, n) {
    var d = deck(code);
    return shuffle(d.sentences).slice(0, n).map(function (s) {
      var own = s.toks.map(function (t) { return t.t; });
      var spare = shuffle([].concat.apply([], d.sentences.filter(function (x) { return x !== s; }).map(function (x) { return x.toks; })))
        .filter(function (t) { return own.indexOf(t.t) < 0; });
      spare = uniqBy(spare, function (t) { return t.t; }).slice(0, 2);
      var text = joinToks(code, s.toks);
      return { type: 'tiles', label: 'Sentence',
        prompt: { big: s.e, sub: ['Build it in ' + LANGS[code].name], scene: sceneFor(s.e) },
        target: own, tiles: shuffle(s.toks.concat(spare)),
        solution: { pic: sceneFor(s.e), big: text, sub: S.settings.roman ? [s.toks.map(function (t) { return t.r; }).join(' ')].filter(function (x) { return x.trim(); }) : [], audio: code === 'ja' || code === 'zh' ? own.join('') : text } };
    });
  }

  var TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  function toneVariants(p) {
    for (var v in TONES) {
      var marks = TONES[v];
      for (var k = 0; k < 4; k++) {
        var idx = p.indexOf(marks[k]);
        if (idx >= 0) return [0, 1, 2, 3].filter(function (j) { return j !== k; }).map(function (j) { return p.slice(0, idx) + marks[j] + p.slice(idx + 1); });
      }
    }
    return [];
  }
  function scriptItems(code, n) {
    var d = deck(code);
    return shuffle(d.script).slice(0, n).map(function (s) {
      var wrong = code === 'zh' ? toneVariants(s.ans) : [];
      if (wrong.length < 3) wrong = wrong.concat(shuffle(d.script.filter(function (x) { return x.ans !== s.ans && wrong.indexOf(x.ans) < 0; })).map(function (x) { return x.ans; })).slice(0, 3);
      var sub = code === 'zh' ? ['Which tone?'] : code === 'ja' ? ['Which sound?'] : ['How is it said?'];
      return { type: 'mc', label: d.scriptName, prompt: { big: s.sym, sub: sub, big2: true },
        choices: shuffle([s.ans].concat(wrong.slice(0, 3))).map(function (a) { return { label: a, correct: a === s.ans }; }),
        solution: { big: s.sym + (code === 'tr' ? '  ·  ' + s.say : ''), sub: [s.ans], audio: s.say } };
    });
  }

  // A numbers-only language becomes a full one once word packs exist for it.
  function isFull(code) { return !LANGS[code].numbersOnly || deck(code).vocab.length >= 8; }

  function buildSession(code) {
    var L = LANGS[code], ls = LS(code), items = [];
    function num() { var si = ls.stage > 0 && Math.random() < 0.3 ? ls.stage - 1 : ls.stage; return numberItem(code, si); }
    if (!isFull(code)) { for (var i = 0; i < 12; i++) items.push(num()); return items; }
    var v = vocabItems(code, 8), sc = scriptItems(code, 3), li = listenItems(code, 3), se = sentenceItems(code, 2);
    var plan = 'nnnvvvvslnnvvvvelsnels';
    for (var j = 0; j < plan.length; j++) {
      var ch = plan[j], it = null;
      if (ch === 'n') it = num();
      if (ch === 'v') it = v.shift();
      if (ch === 's') it = sc.shift();
      if (ch === 'l') it = li.shift();
      if (ch === 'e') it = se.shift();
      if (it) items.push(it);
    }
    return items;
  }

  // ---------------- Runner ----------------
  var run = null, actions = {};
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || !actions[el.getAttribute('data-act')]) return;
    actions[el.getAttribute('data-act')](el.getAttribute('data-arg'), el);
  });

  function startRun(code, items, kind, title) {
    if (!items.length) { renderHome('Nothing to practise here yet.'); return; }
    run = { code: code, items: items, i: 0, right: 0, total: items.length, kind: kind, title: title, retried: 0 };
    renderItem();
  }
  function subHtml(lines) { return (lines || []).map(function (l) { return '<div class="sub">' + esc(l) + '</div>'; }).join(''); }
  function audioBtn() { return synth ? '<button class="audio" data-act="play" aria-label="Play">🔊</button>' : ''; }

  function renderItem() {
    var it = run.items[run.i], code = run.code;
    run.state = { answered: false, built: [], typed: '', shown: !it.prompt.hideText };
    var pct = Math.round(100 * run.i / run.items.length);
    app.className = '';
    var html = '<div class="run"><div class="top"><button class="x" data-act="quit" aria-label="Stop">✕</button>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div></div><div class="label">' + esc(it.label || '') + '</div><div class="card">';
    var p = it.prompt;
    html += '<div class="prompt">' + (p.audio ? audioBtn() : '') + picHtml(p.pic, 'pic') + picHtml(p.scene, 'scene') +
      '<div class="big' + (p.big2 ? ' huge' : '') + (run.state.shown ? '' : ' blur') + '" id="pbig">' + esc(p.big) + '</div>' +
      '<div id="psub" class="' + (run.state.shown ? '' : 'hide') + '">' + subHtml(p.sub) + '</div>' +
      (run.state.shown ? '' : '<button class="link" data-act="showtext">Show text</button>') + '</div>';

    if (it.type === 'mc') {
      html += '<div class="choices">' + it.choices.map(function (c, i) {
        return '<button class="choice" data-act="choose" data-arg="' + i + '"><span>' + esc(c.label) + '</span>' + subHtml(c.sub) + '</button>';
      }).join('') + '</div>';
    } else if (it.type === 'tiles') {
      html += '<div class="built" id="built"></div><div class="tiles" id="tiles"></div>' +
        '<button class="primary" data-act="checktiles" id="checkbtn" disabled>Check</button>';
    } else if (it.type === 'keypad') {
      html += '<div class="hint">' + esc(it.hint) + '</div><div class="typed" id="typed">&nbsp;</div><div class="keys">' +
        ['1', '2', '3', '4', '5', '6', '7', '8', '9', it.multi ? 'space' : '', '0', 'del'].map(function (k) {
          if (!k) return '<span></span>';
          return '<button class="key" data-act="key" data-arg="' + k + '">' + (k === 'del' ? '⌫' : k === 'space' ? '␣' : k) + '</button>';
        }).join('') + '</div><button class="primary" data-act="checkkeys">Check</button>';
    } else if (it.type === 'reveal') {
      html += '<div id="revealbox"><button class="primary" data-act="reveal">Show answer</button>' +
        (Rec ? '<button class="ghost" data-act="mic">🎤 Say it</button>' : '') + '<div id="heard" class="heard"></div></div>';
    }
    html += '</div><div class="fb" id="fb"></div></div>';
    app.innerHTML = html;

    actions = {
      quit: function () { run = null; if (synth) synth.cancel(); renderHome(); },
      play: function () { speak(p.audio, code); },
      showtext: function () { run.state.shown = true; document.getElementById('pbig').classList.remove('blur'); document.getElementById('psub').classList.remove('hide'); var b = app.querySelector('[data-act=showtext]'); if (b) b.remove(); },
      choose: function (i, el) {
        if (run.state.answered) return;
        var c = it.choices[+i];
        if (it.choiceAudio && c.audio) speak(c.audio, code);
        app.querySelectorAll('.choice').forEach(function (b, j) { if (it.choices[j].correct) b.classList.add('good'); });
        if (!c.correct) el.classList.add('bad');
        finish(c.correct);
      },
      tile: function (i) { if (run.state.answered) return; run.state.built.push(+i); drawTiles(); var t = it.tiles[+i]; speak(t.s || t.k || t.t, code); },
      untile: function (i) { if (run.state.answered) return; run.state.built.splice(+i, 1); drawTiles(); },
      checktiles: function () {
        var got = run.state.built.map(function (i) { return it.tiles[i].t; });
        finish(got.join('\u0001') === it.target.join('\u0001'));
      },
      key: function (k) {
        if (run.state.answered) return;
        var s = run.state.typed;
        if (k === 'del') s = s.slice(0, -1); else if (k === 'space') { if (s && s.slice(-1) !== ' ') s += ' '; } else if (s.replace(/.* /, '').length < 4) s += k;
        run.state.typed = s; document.getElementById('typed').innerHTML = esc(s) || '&nbsp;';
      },
      checkkeys: function () {
        if (run.state.answered || !run.state.typed.trim()) return;
        var got = run.state.typed.trim().split(/\s+/).map(Number);
        finish(got.join(',') === it.expect.join(','));
      },
      reveal: function () { showReveal(); },
      mic: function (a, el) {
        el.disabled = true; el.textContent = '🎤 Listening…';
        listenMic(code, function (alts) {
          el.disabled = false; el.textContent = '🎤 Say it';
          var heard = document.getElementById('heard');
          if (alts === null) { heard.textContent = 'The microphone isn\'t available. Say it, then tap Show answer.'; return; }
          if (!alts.length) { heard.textContent = 'I didn\'t catch that. Try again or tap Show answer.'; return; }
          var m = it.micExpect, ok = alts.some(function (a) {
            var digits = (a.match(/\d+/g) || []).map(Number);
            if (m.digits && digits.join(',') === m.digits.join(',')) return true;
            var sa = squash(a);
            return (m.text && sa.indexOf(squash(m.text)) >= 0) || (m.alt && sa.indexOf(squash(m.alt)) >= 0);
          });
          heard.textContent = 'Heard: ' + alts[0];
          if (ok) { showReveal(true); finish(true); }
        });
      },
      again: function () { finish(false); },
      gotit: function () { finish(true); },
      next: next
    };
    if (it.type === 'tiles') drawTiles();
    if (p.autoplay) setTimeout(function () { speak(p.audio, code); }, 150);

    function drawTiles() {
      var used = run.state.built;
      document.getElementById('built').innerHTML = used.map(function (ti, j) {
        var t = it.tiles[ti]; return '<button class="tile in" data-act="untile" data-arg="' + j + '">' + esc(t.t) + tileSub(t) + '</button>';
      }).join('') || '<span class="ph">Tap the tiles in order</span>';
      document.getElementById('tiles').innerHTML = it.tiles.map(function (t, i) {
        return '<button class="tile' + (used.indexOf(i) >= 0 ? ' gone' : '') + '" data-act="tile" data-arg="' + i + '"' + (used.indexOf(i) >= 0 ? ' disabled' : '') + '>' + esc(t.t) + tileSub(t) + '</button>';
      }).join('');
      document.getElementById('checkbtn').disabled = !used.length;
    }
    function tileSub(t) {
      var s = [];
      if (code === 'ja' && t.k && t.k !== t.t) s.push(t.k);
      if (S.settings.roman && t.r) s.push(t.r);
      return s.length ? '<small>' + esc(s.join(' · ')) + '</small>' : '';
    }
    function showReveal(silent) {
      var box = document.getElementById('revealbox');
      box.innerHTML = '<div class="answer"><div class="big">' + esc(it.solution.big) + '</div>' + subHtml(it.solution.sub) + '</div>' +
        '<div class="row"><button class="ghost" data-act="again">Again</button><button class="primary" data-act="gotit">Got it</button></div>';
      if (!silent) speak(it.solution.audio, code);
    }
  }

  function finish(ok) {
    if (run.state.answered) return;
    run.state.answered = true;
    var it = run.items[run.i];
    if (ok) run.right++;
    if (it.word) {
      run.said = run.said || [];
      run.missed = run.missed || [];
      if (run.said.indexOf(it.word) < 0) run.said.push(it.word);
      if (!ok && run.missed.indexOf(it.word) < 0) run.missed.push(it.word);
    }
    if (it.onResult) it.onResult(ok);
    if (!ok && !it.retry) { var copy = Object.assign({}, it, { retry: true, onResult: null, label: (it.label || '') + ' · again' }); run.items.push(copy); }
    var fb = document.getElementById('fb');
    var showSol = it.type !== 'reveal';
    fb.className = 'fb show ' + (ok ? 'ok' : 'no');
    fb.innerHTML = '<div class="verdict">' + (ok ? pick(['Right', 'Yes', 'Nice', 'Good']) : 'Not quite') + '</div>' +
      (showSol ? picHtml(it.solution.pic, 'solpic') + '<div class="sol">' + esc(it.solution.big) + '</div>' + subHtml(it.solution.sub) : '') +
      '<button class="primary" data-act="next">Continue</button>';
    var code = run.code;
    if (showSol) setTimeout(function () { if (run && run.items[run.i] === it) speak(it.solution.audio, code); }, it.type === 'mc' && it.choiceAudio ? 700 : 50);
    var b = app.querySelector('[data-act=showtext]'); if (b) actions.showtext();
  }
  function next() {
    run.i++;
    if (run.i >= run.items.length) return endRun();
    renderItem();
  }
  function endRun() {
    var code = run.code, ls = LS(code), t = today();
    if (run.kind === 'daily') {
      ls.done = t;
      if (S.streak.last !== t) { S.streak.count = (S.streak.last === addDays(t, -1) ? S.streak.count : 0) + 1; S.streak.last = t; }
      save();
    }
    var first = run.total, right = Math.min(run.right, first);
    var unlocked = ls.justUnlocked; ls.justUnlocked = null; save();
    var missed = run.missed || [], said = run.said || [];
    var sessionWords = liveSafe(missed.concat(said.filter(function (w) { return missed.indexOf(w) < 0; })));
    app.className = '';
    app.innerHTML = '<div class="done">' + (run.kind === 'daily' ? picHtml('img/screens/done-today.jpg', 'donepic') : run.title === 'Listening' ? picHtml('img/screens/listening.jpg', 'donepic') : '') + '<div class="flame">' + (run.kind === 'daily' ? '🔥' : '✓') + '</div>' +
      '<h2>' + (run.kind === 'daily' ? 'Done for today' : 'Round done') + '</h2>' +
      '<p class="big">' + right + ' / ' + first + '</p>' +
      (run.kind === 'daily' ? '<p>' + streakNow() + '-day streak</p>' : '') +
      (unlocked ? '<p class="unlock">Unlocked: ' + esc(unlocked) + '</p>' : '') +
      '<button class="primary" data-act="home">Home</button>' +
      '<button class="ghost" data-act="more">One more round</button>' +
      (speakOn() ? '<a class="speak" data-act="say" href="' + esc(liveUrl(code, sessionWords)) + '" target="_blank" rel="noopener">Now say them out loud</a>' : '') + '</div>';
    var kind = run.kind, title = run.title;
    run = null;
    actions = {
      home: function () { renderHome(); },
      more: function () { kind === 'daily' ? startRun(code, buildSession(code), 'extra', 'Today') : renderHome(); },
      say: function (a, el) { el.href = liveUrl(code, sessionWords); }
    };
  }

  // ---------------- Home ----------------
  // Simple line icons, one per skill, drawn in the accent colour inside a round badge.
  var ICONS = {
    numbers: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',
    words: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    script: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    listening: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    sentences: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>'
  };
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>'; }
  var voiceOpen = false; // keeps the Voice & text panel open across re-renders
  function renderHome(note) {
    var code = S.lang, L = LANGS[code], ls = LS(code), d = deck(code), t = today();
    var doneToday = ls.done === t;
    var langChips = Object.keys(LANGS).map(function (c) {
      return '<button class="chip' + (c === code ? ' on' : '') + (isFull(c) ? '' : ' lite') + '" data-act="lang" data-arg="' + c + '"' + (c === code ? ' aria-current="true"' : '') + '>' +
        esc(LANGS[c].native) + '<small>' + esc(LANGS[c].name) + (isFull(c) ? '' : ' · numbers') + '</small></button>';
    }).join('');
    var due = dueWords(code).length, fresh = Math.min(newLeftToday(code), newWords(code).length);
    var tiles = [['numbers', 'Numbers', N.STAGES[ls.stage].name]];
    if (isFull(code)) tiles = tiles.concat([
      ['words', 'Words', due ? due + ' to review' : (fresh ? fresh + ' new today' : 'All caught up')],
      d.script.length ? ['script', d.scriptName, d.script.length + ' to know'] : null,
      ['listening', 'Listening', 'Hear it, pick it'],
      d.sentences.length ? ['sentences', 'Sentences', d.sentences.length + ' to build'] : null
    ].filter(Boolean));
    var estimate = !isFull(code) ? 'numbers' : fresh ? fresh + ' new word' + (fresh === 1 ? '' : 's') : due ? due + ' to review' : esc(L.name);
    var streak = streakNow();
    var voiceNote = synth && voices.length && !hasVoice(code) ? '<p class="warn">This device has no ' + esc(L.name) + ' voice, so text is shown instead of sound. You can add one in your phone\'s speech settings.</p>' : '';
    app.className = 'wide';
    app.innerHTML = '<div class="home">' +
      '<header class="homehead"><h1>Lingua</h1><div class="headtools">' +
        (streak > 0 ? '<div class="streak" title="Streak" aria-label="' + streak + '-day streak">🔥 ' + streak + '</div>' : '') +
        '<details class="vt"' + (voiceOpen ? ' open' : '') + '><summary>Voice &amp; text</summary><div class="vtpanel">' +
          '<label><input type="checkbox" data-act="roman"' + (S.settings.roman ? ' checked' : '') + '> Show romanization</label>' +
          '<label><input type="checkbox" data-act="slow"' + (S.settings.slow ? ' checked' : '') + '> Slower voice</label>' +
          '<button class="link" data-act="test">Test the voice</button></div></details>' +
      '</div></header>' +
      '<nav class="chips" aria-label="Language">' + langChips + '</nav>' +
      '<div class="homegrid"><section class="maincol">' +
        '<div class="banner"><img src="img/banners/' + code + '.jpg" alt=""></div>' + voiceNote + (note ? '<p class="warn">' + esc(note) + '</p>' : '') +
        '<button class="today' + (doneToday ? ' done' : '') + '" data-act="today"><span>' + (doneToday ? 'Done today ✓' : 'Today\'s ' + esc(L.name)) + '</span>' +
        '<small>' + (doneToday ? 'Tap for another round' : 'About 5 minutes · ' + estimate) + '</small></button>' +
        (speakOn() ? '<a class="speak" data-act="speak" href="' + esc(liveUrl(code, livePracticeWords(code))) + '" target="_blank" rel="noopener"><span>Speak</span><small>Talk with a live tutor</small></a>' : '') +
      '</section><section class="skillcol" aria-labelledby="skillhead"><h2 id="skillhead">Practise a skill</h2><div class="skills">' +
        tiles.map(function (x) {
          return '<button class="skill" data-act="go" data-arg="' + x[0] + '"><span class="badge">' + icon(x[0]) + '</span>' +
            '<span class="sk"><b>' + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></span><span class="chev">' + icon('chevron') + '</span></button>';
        }).join('') +
      '</div></section></div></div>';
    var vt = app.querySelector('details.vt');
    vt.addEventListener('toggle', function () { voiceOpen = vt.open; });
    actions = {
      lang: function (c) { S.lang = c; save(); renderHome(); loadPacks(c).then(function () { if (!run && S.lang === c) renderHome(); }); },
      today: function () { startRun(code, buildSession(code), doneToday ? 'extra' : 'daily', 'Today'); },
      speak: function (a, el) { el.href = liveUrl(code, livePracticeWords(code)); },
      go: function (k) {
        if (k === 'numbers') return renderStages();
        if (k === 'words') return startRun(code, vocabItems(code, 10), 'practice', 'Words');
        if (k === 'script') return startRun(code, scriptItems(code, 10), 'practice', d.scriptName);
        if (k === 'listening') return startRun(code, listenItems(code, 10), 'practice', 'Listening');
        if (k === 'sentences') return startRun(code, sentenceItems(code, 6), 'practice', 'Sentences');
      },
      roman: function (a, el) { S.settings.roman = el.checked; save(); },
      slow: function (a, el) { S.settings.slow = el.checked; save(); },
      test: function () { speak(!d.vocab.length ? N.speechOf(code, [L.num(1), L.ops['+'], L.num(2)]) : (d.vocab[0].k || d.vocab[0].t), code); }
    };
  }
  // Close the Voice & text panel on Escape or a tap outside it.
  document.addEventListener('keydown', function (e) {
    var vt = app.querySelector('details.vt[open]');
    if (e.key === 'Escape' && vt) { vt.open = false; vt.querySelector('summary').focus(); }
  });
  document.addEventListener('click', function (e) {
    var vt = app.querySelector('details.vt[open]');
    if (vt && !vt.contains(e.target)) vt.open = false;
  });

  function renderStages() {
    var code = S.lang, ls = LS(code);
    app.className = '';
    app.innerHTML = '<div class="home"><header><button class="x" data-act="back">←</button><h1>Numbers</h1><span></span></header>' +
      picHtml('img/screens/numbers.jpg', 'stagepic') + '<p class="muted">Singles, then pairs and trios, then whole sums said aloud. Get 12 of the last 15 right to unlock the next step.</p>' +
      '<div class="stages">' + N.STAGES.map(function (st, i) {
        var h = ls.hist[i] || [], score = h.reduce(function (a, b) { return a + b; }, 0), locked = i > ls.stage;
        return '<button class="stage' + (locked ? ' locked' : '') + (i === ls.stage ? ' cur' : '') + '" data-act="stage" data-arg="' + i + '"' + (locked ? ' disabled' : '') + '>' +
          '<b>' + (locked ? '🔒 ' : '') + esc(st.name) + '</b><small>' + (h.length ? score + ' of last ' + h.length : (locked ? '' : 'Start')) + '</small></button>';
      }).join('') + '</div></div>';
    actions = {
      back: function () { renderHome(); },
      stage: function (i) { var items = []; for (var k = 0; k < 12; k++) items.push(numberItem(code, +i)); startRun(code, items, 'practice', 'Numbers'); }
    };
  }

  window.LinguaDebug = { get actions() { return actions; }, get run() { return run; }, LS: LS, liveUrl: liveUrl, livePracticeWords: livePracticeWords, liveSafe: liveSafe };
  renderHome();
  loadPacks(S.lang).then(function () { if (!run) renderHome(); });
})();
