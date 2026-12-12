// Number words and arithmetic formulas for each language.
// Each number becomes one token: { t: shown text, k: kana (Japanese only), r: romanization, s: text to speak }
(function () {
  function tok(t, r, s, k) { return { t: t, r: r || '', s: s || k || t, k: k || '' }; }

  // ---------- Mandarin ----------
  var zhC = '零一二三四五六七八九';
  var zhP = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
  function zh(n) {
    if (n < 10) return [zhC[n], zhP[n]];
    if (n < 100) {
      var t = Math.floor(n / 10), u = n % 10;
      return [(t > 1 ? zhC[t] : '') + '十' + (u ? zhC[u] : ''),
              (t > 1 ? zhP[t] : '') + 'shí' + (u ? zhP[u] : '')];
    }
    var h = Math.floor(n / 100), r = n % 100;
    var c = zhC[h] + '百', p = zhP[h] + 'bǎi';
    if (r === 0) return [c, p];
    if (r < 10) return [c + '零' + zhC[r], p + 'líng' + zhP[r]];
    if (r < 20) return [c + '一十' + (r % 10 ? zhC[r % 10] : ''), p + 'yīshí' + (r % 10 ? zhP[r % 10] : '')];
    var rr = zh(r);
    return [c + rr[0], p + rr[1]];
  }

  // ---------- Japanese ----------
  var jaK = '〇一二三四五六七八九';
  var jaH = ['ゼロ', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
  var jaR = ['zero', 'ichi', 'ni', 'san', 'yon', 'go', 'roku', 'nana', 'hachi', 'kyū'];
  var jaHunH = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
  var jaHunR = ['', 'hyaku', 'nihyaku', 'sanbyaku', 'yonhyaku', 'gohyaku', 'roppyaku', 'nanahyaku', 'happyaku', 'kyūhyaku'];
  function ja(n) {
    if (n === 0) return ['ゼロ', 'ゼロ', 'zero'];
    var hu = Math.floor(n / 100), t = Math.floor((n % 100) / 10), u = n % 10;
    var k = '', h = '', r = '';
    if (hu) { k += (hu > 1 ? jaK[hu] : '') + '百'; h += jaHunH[hu]; r += jaHunR[hu]; }
    if (t) { k += (t > 1 ? jaK[t] : '') + '十'; h += (t > 1 ? jaH[t] : '') + 'じゅう'; r += (t > 1 ? jaR[t] : '') + 'jū'; }
    if (u) { k += jaK[u]; h += jaH[u]; r += jaR[u]; }
    return [k, h, r];
  }

  // ---------- Turkish ----------
  var trU = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  var trT = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  function tr(n) {
    if (n === 0) return trU[0];
    var hu = Math.floor(n / 100), t = Math.floor((n % 100) / 10), u = n % 10, out = [];
    if (hu) out.push(hu === 1 ? 'yüz' : trU[hu] + ' yüz');
    if (t) out.push(trT[t]);
    if (u) out.push(trU[u]);
    return out.join(' ');
  }

  // ---------- Indonesian ----------
  var idU = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
  function idn(n) {
    if (n < 10) return idU[n];
    if (n === 10) return 'sepuluh';
    if (n === 11) return 'sebelas';
    if (n < 20) return idU[n % 10] + ' belas';
    if (n < 100) return idU[Math.floor(n / 10)] + ' puluh' + (n % 10 ? ' ' + idU[n % 10] : '');
    var hu = Math.floor(n / 100), r = n % 100;
    return (hu === 1 ? 'seratus' : idU[hu] + ' ratus') + (r ? ' ' + idn(r) : '');
  }

  // ---------- Korean (Sino-Korean) ----------
  var koH = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  var koR = ['yeong', 'il', 'i', 'sam', 'sa', 'o', 'yuk', 'chil', 'pal', 'gu'];
  function ko(n) {
    if (n === 0) return ['영', 'yeong'];
    var hu = Math.floor(n / 100), t = Math.floor((n % 100) / 10), u = n % 10, h = '', r = [];
    if (hu) { h += (hu > 1 ? koH[hu] : '') + '백'; r.push((hu > 1 ? koR[hu] : '') + 'baek'); }
    if (t) { h += (t > 1 ? koH[t] : '') + '십'; r.push((t > 1 ? koR[t] : '') + 'sip'); }
    if (u) { h += koH[u]; r.push(koR[u]); }
    return [h, r.join('-')];
  }
  function koTopic(word) { // 은 after a final consonant, 는 after a vowel
    var c = word.charCodeAt(word.length - 1) - 0xac00;
    return (c >= 0 && c % 28 !== 0) ? tok('은', 'eun') : tok('는', 'neun');
  }

  // ---------- Vietnamese ----------
  var viU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  function vi(n) {
    if (n < 10) return viU[n];
    var u = n % 10;
    if (n < 20) return 'mười' + (u ? ' ' + (u === 5 ? 'lăm' : viU[u]) : '');
    if (n < 100) return viU[Math.floor(n / 10)] + ' mươi' + (u ? ' ' + (u === 1 ? 'mốt' : u === 5 ? 'lăm' : viU[u]) : '');
    var hu = Math.floor(n / 100), r = n % 100;
    return viU[hu] + ' trăm' + (r === 0 ? '' : r < 10 ? ' linh ' + viU[r] : ' ' + vi(r));
  }

  var LANGS = {
    zh: { name: 'Mandarin', native: '中文', tts: 'zh-CN', join: '',
      num: function (n) { var z = zh(n); return tok(z[0], z[1]); },
      ops: { '+': tok('加', 'jiā'), '-': tok('减', 'jiǎn'), '×': tok('乘', 'chéng'), '=': tok('等于', 'děngyú') } },
    ja: { name: 'Japanese', native: '日本語', tts: 'ja-JP', join: '',
      num: function (n) { var j = ja(n); return tok(j[0], j[2], j[1], j[1]); },
      ops: { '+': tok('たす', 'tasu'), '-': tok('ひく', 'hiku'), '×': tok('かける', 'kakeru'), '=': tok('は', 'wa', 'わ') } },
    tr: { name: 'Turkish', native: 'Türkçe', tts: 'tr-TR', join: ' ',
      num: function (n) { return tok(tr(n)); },
      ops: { '+': tok('artı'), '-': tok('eksi'), '×': tok('çarpı'), '=': tok('eşittir') } },
    id: { name: 'Indonesian', native: 'Bahasa', tts: 'id-ID', join: ' ', numbersOnly: true,
      num: function (n) { return tok(idn(n)); },
      ops: { '+': tok('tambah'), '-': tok('kurang'), '×': tok('kali'), '=': tok('sama dengan') } },
    ko: { name: 'Korean', native: '한국어', tts: 'ko-KR', join: ' ', numbersOnly: true,
      num: function (n) { var k = ko(n); return tok(k[0], k[1]); },
      ops: { '+': tok('더하기', 'deohagi'), '-': tok('빼기', 'ppaegi'), '×': tok('곱하기', 'gopagi') },
      eq: function (prev) { var p = koTopic(prev.t); p.attach = true; return p; } },
    vi: { name: 'Vietnamese', native: 'Tiếng Việt', tts: 'vi-VN', join: ' ', numbersOnly: true,
      num: function (n) { return tok(vi(n)); },
      ops: { '+': tok('cộng'), '-': tok('trừ'), '×': tok('nhân'), '=': tok('bằng') } }
  };

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  // The ladder: singles, pairs, trios, then sums said as full formulas.
  var STAGES = [
    { id: 's20', name: 'Numbers 1 to 20', gen: function () { return { nums: [rnd(0, 20)] }; } },
    { id: 's100', name: 'Numbers to 100', gen: function () { return { nums: [rnd(11, 100)] }; } },
    { id: 'pairs', name: 'Pairs', gen: function () { return { nums: [rnd(1, 99), rnd(1, 99)] }; } },
    { id: 'trios', name: 'Trios', gen: function () { return { nums: [rnd(1, 99), rnd(1, 99), rnd(1, 99)] }; } },
    { id: 'add', name: 'Adding', gen: function () { var a = rnd(1, 30), b = rnd(1, 30); return { a: a, op: '+', b: b, c: a + b }; } },
    { id: 'sub', name: 'Taking away', gen: function () { var a = rnd(5, 60), b = rnd(1, a - 1); return { a: a, op: '-', b: b, c: a - b }; } },
    { id: 'mul', name: 'Times tables', gen: function () { var a = rnd(2, 12), b = rnd(1, 12); return { a: a, op: '×', b: b, c: a * b }; } },
    { id: 'mix', name: 'Mixed sums', gen: function () { return STAGES[4 + rnd(0, 2)].gen(); } }
  ];

  // Tokens for a problem. hideAnswer drops the last number (for "solve it" questions).
  function tokens(code, p, hideAnswer) {
    var L = LANGS[code];
    if (p.nums) return p.nums.map(L.num);
    var out = [L.num(p.a), L.ops[p.op], L.num(p.b)];
    out.push(L.eq ? L.eq(out[2]) : L.ops['=']);
    if (!hideAnswer) out.push(L.num(p.c));
    return out;
  }
  function textOf(code, toks, field) {
    var L = LANGS[code], s = '';
    toks.forEach(function (t, i) {
      var v = t[field || 't'];
      if (i > 0 && !t.attach) s += (field === 'r' && v) ? ' ' : L.join;
      s += v;
    });
    return s;
  }
  function speechOf(code, toks) {
    var s = '';
    toks.forEach(function (t, i) { s += (i > 0 && !t.attach ? ' ' : '') + t.s; });
    return s;
  }
  function digitsOf(p, hideAnswer) {
    if (p.nums) return p.nums.join('   ');
    return p.a + ' ' + p.op + ' ' + p.b + ' = ' + (hideAnswer ? '?' : p.c);
  }
  function answerNums(p) { return p.nums ? p.nums.slice() : [p.c]; }

  window.NUMBERS = { LANGS: LANGS, STAGES: STAGES, tokens: tokens, textOf: textOf, speechOf: speechOf,
    digitsOf: digitsOf, answerNums: answerNums, rnd: rnd };
})();
