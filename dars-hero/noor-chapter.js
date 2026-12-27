'use strict';
/* الدرس السادس — البطل الخفي. حكاية في الفصل، وبطل إحنا بنشوفه كل يوم. */
const CHAPTER = { number: 6, title: 'البطل الخفي', minutes: 5, language: 'ar' };

const POR = document.documentElement.getAttribute('data-stage') === 'portrait';
const W = POR ? 900 : 1600, H = POR ? 1600 : 900;
const UNIT = 'الصف الثالث الابتدائي · اللغة العربية · ص ٢١';

const INK = '#22302A', GREEN = '#17795B', GOLD = '#C9A227', CLAY = '#C4643C', PAPER = '#FFFFFF', TEAL = '#1D6E86';

const txt = (p, str, x, y, t0, { size = 44, fill = INK, weight = 600, anchor = 'middle' } = {}) => {
  const e = T(p, str, { x, y, size, fill, anchor, weight, o: 0 });
  if (t0 !== null) show(e, t0);
  return e;
};

const pill = (p, str, x, y, t0, { size = 40, fill = INK, bg = '#FFF3D6', stroke = GOLD } = {}) => {
  const g = G(p, { o: 0, y: 14 });
  const w = Math.max(260, str.length * size * 0.52 + 90);
  mk('rect', { x: x - w / 2, y: y - size * 0.95, width: w, height: size * 1.75, rx: size * 0.7, fill: bg, stroke, 'stroke-width': 3 }, g);
  T(g, str, { x, y, size, fill, weight: 700, anchor: 'middle' });
  tw(g, { o: 1, y: 0 }, t0, .55, out);
  return g;
};

const RATIO = { teacher: 1.0, kids: 1.0, guard: 1.0, mom: 1.0, grandpa: 1.0, dad: 1.0 };
function pic(p, src, x, y, w, t0) {
  let h = w * (RATIO[src] || 1);
  const cap = POR ? 660 : 470;
  if (h > cap) { w = cap / (RATIO[src] || 1); h = cap; }
  const g = G(p, { o: 0, s: .97, x, y });
  mk('image', { href: (window.IMGS && window.IMGS[src]) || src, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
  tw(g, { o: 1, s: 1 }, t0, .55, out);
  return g;
}

function ruleCard(p, t0, head, body, color, y) {
  const g = G(p, { o: 0, y: 18 });
  const x = POR ? 50 : 150, w = POR ? W - 100 : W - 300, h = POR ? 190 : 160;
  mk('rect', { x, y, width: w, height: h, rx: 30, fill: PAPER, stroke: color, 'stroke-width': 5 }, g);
  T(g, head, { x: x + w - 40, y: y + (POR ? 84 : 74), size: POR ? 52 : 46, fill: color, weight: 700, anchor: 'end' });
  T(g, body, { x: x + w - 40, y: y + (POR ? 148 : 130), size: POR ? 34 : 30, fill: '#6B7770', weight: 600, anchor: 'end' });
  tw(g, { o: 1, y: 0 }, t0, .6, out);
  return g;
}

/* بطاقة نص من الكتاب */
function quoteCard(p, t0, label, lines, color, y) {
  const g = G(p, { o: 0, y: 18 });
  const x = POR ? 40 : 120, w = POR ? W - 80 : W - 240;
  const lh = POR ? 72 : 58, h = (POR ? 150 : 128) + (lines.length - 1) * lh;
  mk('rect', { x, y, width: w, height: h, rx: 28, fill: PAPER, stroke: color, 'stroke-width': 5 }, g);
  mk('rect', { x: x + w - 300, y: y - 32, width: 300, height: 66, rx: 33, fill: color }, g);
  T(g, label, { x: x + w - 150, y: y + 14, size: POR ? 38 : 34, fill: '#fff', weight: 700, anchor: 'middle' });
  lines.forEach((ln, i) => T(g, ln, {
    x: x + w - 34, y: y + (POR ? 122 : 104) + i * lh, size: POR ? 36 : 30, fill: INK, weight: 600, anchor: 'end',
  }));
  tw(g, { o: 1, y: 0 }, t0, .6, out);
  return g;
}

/* اختيار البطل: أربع صور، كل اختيار صح */
const heroPick = (opts) => (body, api) => {
  const row = h('div', 'opts');
  row.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:stretch';
  const bs = opts.map((o) => {
    const img = h('img');
    img.src = (window.IMGS && window.IMGS[o.src]) || o.src;
    img.alt = '';
    img.style.cssText = 'width:100%;height:auto;border-radius:12px;display:block';
    const b = h('button', 'opt', [img, rich([o.label], 24)]);
    b.style.cssText = 'display:flex;flex-direction:column;gap:6px;align-items:center;width:44%;padding:8px;height:auto';
    b.onclick = () => {
      b.classList.add('good');
      api.grade(true, 'اختيار جميل. أي حد بيساعد الناس وله دور في حياتنا، ده بطل.');
    };
    row.append(b);
    return b;
  });
  body.append(row);
  return {
    reveal() { bs[0].classList.add('good'); return 'أي حد بيساعد الناس ينفع يكون بطل.'; },
    lock() { bs.forEach(b => { b.disabled = true; }); },
    key(e) { const b = bs[+e.key - 1]; if (!b || b.disabled) return false; b.click(); return true; },
  };
};

const BEATS = [
  ['intro', 'البطل الخفي', (m) => {
    const g = panel(0);
    T(g, UNIT, { x: W / 2, y: H * (POR ? .13 : .2), size: 30, fill: '#6B7770', anchor: 'middle' });
    T(g, 'البَطَلُ الخَفِيّ', { x: W / 2, y: H * (POR ? .20 : .32), size: POR ? 64 : 76, weight: 700, anchor: 'middle' });
    tw(g, { o: 1, y: 0 }, .2, 1.0, out);
    if (POR) {
      pic(g, 'img/teacher.webp', W / 2, 700, 560, .9);
      pill(g, 'فيه بطل بينا ومش واخدين بالنا', W / 2, 1120, m('sub'), { size: 34 });
    } else {
      pic(g, 'img/teacher.webp', W / 2 - 330, 520, 420, .9);
      pill(g, 'فيه بطل بينا ومش واخدين بالنا', W / 2 + 290, 540, m('sub'), { size: 30 });
    }
  }],

  ['idea', 'مين البطل؟', (m) => {
    const p = panel(0);
    ruleCard(p, m('a'), 'البَطَل', 'اللي بيساعد الناس وله دور في حياتهم', TEAL, POR ? 130 : 80);
    if (POR) {
      pill(p, 'بيساعد', W / 2, 500, m('b'), { size: 44, bg: '#E6F2F6', stroke: TEAL });
      pill(p, 'بيحمي', W / 2, 640, m('b') + .3, { size: 44, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'مش لازم يكون مشهور', W / 2, 800, m('c'), { size: 40, bg: '#FFF3D6', stroke: GOLD });
    } else {
      pill(p, 'بيساعد', 600, 430, m('b'), { size: 40, bg: '#E6F2F6', stroke: TEAL });
      pill(p, 'بيحمي', 900, 430, m('b') + .3, { size: 40, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'مش لازم يكون مشهور', 1200, 430, m('c'), { size: 38, bg: '#FFF3D6', stroke: GOLD });
    }
  }],

  ['t1', 'في الفصل', (m) => {
    const p = panel(0);
    txt(p, 'حكايتنا', W / 2, POR ? 150 : 110, .1, { size: POR ? 50 : 42, weight: 700, fill: TEAL });
    quoteCard(p, m('a'), 'من الحكاية', ['نَحْنُ نُحِبُّ مُعَلِّمَ اللُّغَةِ الْعَرَبِيَّةِ', '(الْأُسْتَاذَ أَحْمَدَ)، وَهُوَ يُحِبُّنَا كَثِيرًا،', 'وَيُعَلِّمُنَا مَعْلُومَاتٍ مُفِيدَةً مِنْ خِلَالِ أَلْغَازٍ مُسَلِّيَةٍ.'], TEAL, POR ? 280 : 200);
    if (POR) pic(p, 'img/teacher.webp', W / 2, 1030, 470, m('b'));
    else pic(p, 'img/teacher.webp', W / 2, 640, 320, m('b'));
  }],

  ['t2', 'اللغز', (m) => {
    const p = panel(0);
    txt(p, 'لغز الأستاذ أحمد', W / 2, POR ? 150 : 110, .1, { size: POR ? 46 : 40, weight: 700, fill: CLAY });
    quoteCard(p, m('a'), 'اللُّغْز', ['«لَيْسَ مُعَلِّمًا، وَلَا مُدِيرًا، لَكِنَّهُ بَطَلٌ؛', 'إِذَا غَابَ نَشْعُرُ بِأَنَّ هُنَاكَ شَيْئًا مُهِمًّا نَاقِصًا...', 'فَمَنْ هُوَ؟»'], CLAY, POR ? 270 : 190);
    if (POR) pic(p, 'img/kids.webp', W / 2, 1040, 470, m('b'));
    else pic(p, 'img/kids.webp', W / 2, 640, 320, m('b'));
  }],

  ['t3', 'مساعدة', (m) => {
    const p = panel(0);
    txt(p, 'الأستاذ ساعدهم', W / 2, POR ? 170 : 120, .1, { size: POR ? 46 : 40, weight: 700, fill: GREEN });
    quoteCard(p, m('a'), 'مُسَاعَدَة', ['هَمَسَ التَّلَامِيذُ.. قَالَ الْمُعَلِّمُ:', '«إِنَّهُ أَوَّلُ مَنْ يَصِلُ إِلَى الْمَدْرَسَةِ،', 'وَآخِرُ مَنْ يُغَادِرُهَا».'], GREEN, POR ? 320 : 230);
    if (POR) {
      pill(p, 'هَمَسَ = اتكلم بصوت واطي', W / 2, 800, m('b'), { size: 38, bg: '#E8F5EF', stroke: GREEN });
      pic(p, 'img/kids.webp', W / 2, 1180, 400, m('b') + .4);
    } else {
      pic(p, 'img/kids.webp', 420, 620, 320, m('b'));
      pill(p, 'هَمَسَ = اتكلم بصوت واطي', 1120, 620, m('b') + .4, { size: 34, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['t4', 'الإجابة', (m) => {
    const p = panel(0);
    txt(p, 'مين البطل؟', W / 2, POR ? 150 : 110, .1, { size: POR ? 50 : 42, weight: 700, fill: GOLD });
    quoteCard(p, m('a'), 'الإِجَابَة', ['«صَحِيحٌ يَا أَنَسُ، الْعَمُّ أَمِينٌ طَيِّبٌ جِدًّا،', 'وَيَخَافُ عَلَيْنَا... وَهُوَ الَّذِي يُنَظِّفُ فَنَاءَ الْمَدْرَسَةِ».'], GOLD, POR ? 280 : 200);
    if (POR) pic(p, 'img/guard.webp', W / 2, 1010, 470, m('b'));
    else pic(p, 'img/guard.webp', W / 2, 630, 330, m('b'));
  }],

  ['t5', 'الحكمة', (m) => {
    const p = panel(0);
    txt(p, 'الحكمة', W / 2, POR ? 170 : 120, .1, { size: POR ? 50 : 42, weight: 700, fill: TEAL });
    quoteCard(p, m('a'), 'قَالَ الْأُسْتَاذُ', ['«الْبَطَلُ هُوَ الشَّخْصُ الَّذِي يُسَاعِدُ الْآخَرِينَ،', 'وَيَكُونُ لَهُ دَوْرٌ فِي حَيَاتِهِمْ».'], TEAL, POR ? 330 : 240);
    if (POR) pill(p, 'البطل بالأفعال، مش بالشهرة', W / 2, 800, m('b'), { size: 40, bg: '#FFF3D6', stroke: GOLD });
    else pill(p, 'البطل بالأفعال، مش بالشهرة', W / 2, 560, m('b'), { size: 36, bg: '#FFF3D6', stroke: GOLD });
  }],

  ['words', 'كلمات جديدة', (m) => {
    const p = panel(0);
    txt(p, 'كلمات من الدرس', W / 2, POR ? 150 : 110, .1, { size: POR ? 46 : 40, weight: 700, fill: INK });
    const rows = [['لُغْز', 'جمعها: أَلْغَاز', TEAL], ['فَنَاء', 'جمعها: أَفْنِيَة', GREEN], ['يَحْرُس', 'يعني: يَحْمِينَا', CLAY], ['هَمَسَ', 'عكسها: صَاحَ', GOLD], ['يُغَادِر', 'عكسها: يَأْتِي', '#7A5C9E']];
    rows.forEach(([w, d, color], i) => {
      const y = POR ? 400 + i * 210 : 300 + i * 115;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 60 : 420, rw = POR ? 260 : 240;
      mk('rect', { x: rx, y: y - (POR ? 56 : 42), width: rw, height: POR ? 96 : 70, rx: 20, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 40 : 32, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 30 : 24), y: y + (POR ? 4 : 2), size: POR ? 32 : 27, fill: INK, weight: 600, anchor: 'start' });
      const mark = i < 2 ? m('b') : i < 4 ? m('c') : m('d');
      tw(g, { o: 1, x: 0 }, mark + (i % 2) * .2, .6);
    });
  }],

  ['q1', 'سؤال', () => { const p = panel(0); txt(p, 'تحقّق سريع', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'hs-1',
    prompt: ['مين البطل الخفي في الحكاية؟'],
    build: choice([['العَمُّ أَمِين'], ['المُدِير'], ['الْأُسْتَاذُ أَحْمَد']], 0,
      'العم أمين حارس المدرسة، وهو اللي بينضّف الفناء ويحرصنا.',
      [null, 'المدير مش هو اللي في اللغز.', 'الأستاذ أحمد هو اللي حكى اللغز.']),
  }], done) }],

  ['q2', 'سؤال تاني', () => { const p = panel(0); txt(p, 'سؤال تاني', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'hs-2',
    prompt: ['ليه العم أمين بطل؟'],
    build: choice([['لأنه بيساعد الناس ويحرص المدرسة'], ['لأنه مشهور'], ['لأنه بياخد فلوس']], 0,
      'البطل هو اللي بيساعد الناس وله دور في حياتهم.',
      [null, 'البطل مش لازم يكون مشهور.', 'المساعدة مش مرتبطة بالفلوس.']),
  }], done) }],

  ['q3', 'سؤال تالت', () => { const p = panel(0); txt(p, 'سؤال تالت', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'hs-3',
    prompt: ['إيه معنى «هَمَسَ»؟'],
    build: choice([['تَحَدَّثَ بِصَوْتٍ مُنْخَفِضٍ'], ['صَاحَ بِصَوْتٍ عَالٍ'], ['جَرَى بِسُرْعَةٍ']], 0,
      'هَمَسَ يعني تحدّث بصوت منخفض، وعكسها صَاحَ.',
      [null, 'الصياح هو العكس.', 'الجري مالوش علاقة بالكلام.']),
  }], done) }],

  ['q4', 'سؤال رابع', () => { const p = panel(0); txt(p, 'سؤال رابع', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'hs-4',
    prompt: ['إيه مفرد «أَفْنِيَة»؟'],
    build: choice([['فَنَاء'], ['فَنَّ'], ['فَنَان']], 0, 'أَفْنِيَة جمع، ومفردها فَنَاء.', [null, 'فَنَّ فعل، مش اسم.', 'فَنَان مش مفرد أفنية.']),
  }], done) }],

  ['hero', 'بطلك', (m) => {
    const p = panel(0);
    txt(p, 'مين البطل الخفي في حياتك؟', W / 2, POR ? 190 : 130, .1, { size: POR ? 46 : 40, weight: 700, fill: TEAL });
    if (POR) {
      txt(p, 'اختار صورة، أو قول اسمه', W / 2, 300, m('b'), { size: 34, fill: '#6B7770' });
    } else {
      txt(p, 'اختار صورة، أو قول اسمه', W / 2, 220, m('b'), { size: 30, fill: '#6B7770' });
    }
  }, { ask: done => quiz(SCREEN, [{
    id: 'hs-hero',
    prompt: ['اختار اللي تشوفه بطل في حياتك'],
    build: heroPick([
      { src: 'img/guard.webp', label: 'حارس المدرسة' },
      { src: 'img/mom.webp', label: 'أمي' },
      { src: 'img/dad.webp', label: 'أبي' },
      { src: 'img/grandpa.webp', label: 'جدي' },
    ]),
  }], done, 'اختيارك') }],

  ['wrap', 'الخلاصة', (m) => {
    const p = panel(0);
    const rows = [['البَطَل', 'اللي بيساعد الناس', 'a', TEAL], ['الخَفِيّ', 'مش لازم يكون مشهور', 'b', GREEN], ['الدَّوْر', 'له دور في حياتهم', 'b', CLAY], ['الْأَثَر', 'بيخلّي حياتنا أحسن', 'c', GOLD]];
    rows.forEach(([w, d, mark, color], i) => {
      const y = POR ? 330 + i * 230 : 200 + i * 135;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 60 : 300, rw = POR ? 260 : 240;
      mk('rect', { x: rx, y: y - (POR ? 62 : 46), width: rw, height: POR ? 106 : 78, rx: 22, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 40 : 32, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 34 : 28), y: y + (POR ? 4 : 2), size: POR ? 34 : 28, fill: INK, weight: 600, anchor: 'start' });
      tw(g, { o: 1, x: 0 }, m(mark), .6);
    });
    txt(p, 'جرّب التمارين الآن', W / 2, POR ? 1330 : 780, m('c'), { size: POR ? 38 : 32, fill: '#6B7770' });
  }],

  ['final1', 'تمارين الدرس', () => { panel(0); }, { ask: done => quiz(SCREEN, [
    {
      id: 'hs-p1',
      prompt: ['إيه اللي بيعرّفنا إن الشخص بطل؟'],
      build: choice([['إنه بيساعد الناس'], ['إنه مشهور'], ['إنه غني']], 0, 'البطل بيساعد الناس وله دور في حياتهم.', [null, 'الشهرة مش مقياس.', 'الفلوس مش مقياس.']),
    },
    {
      id: 'hs-p2',
      prompt: ['مين اللي حكى اللغز للتلاميذ؟'],
      build: choice([['الْأُسْتَاذُ أَحْمَد'], ['الْعَمُّ أَمِين'], ['أَنَس']], 0, 'الأستاذ أحمد هو اللي دخل الفصل وحكى اللغز.', [null, 'العم أمين هو الإجابة، مش اللي حكى اللغز.', 'أنس هو اللي جاوب.']),
    },
    {
      id: 'hs-p3',
      prompt: ['إيه عكس «يُغَادِر»؟'],
      build: choice([['يَأْتِي'], ['يَجْلِس'], ['يَلْعَب']], 0, 'يُغَادِر يعني يترك، وعكسها يَأْتِي.', [null, 'الجلوس مش عكس المغادرة.', 'اللعب مالوش علاقة.']),
    },
  ], done, 'تمارين الدرس') }],

  ['finish', 'خلصت', () => { panel(0); }, { ask: finishCard }],
].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));

boot();
