'use strict';
/* الدرس الأول — أدوات الاستفهام. الصورة هي اللي بتشرح، والصوت بيقول. */
const CHAPTER = { number: 1, title: 'أدوات الاستفهام', minutes: 4, language: 'ar' };

const POR = document.documentElement.getAttribute('data-stage') === 'portrait';
const W = POR ? 900 : 1600, H = POR ? 1600 : 900;
const UNIT = 'الصف الثالث الابتدائي · اللغة العربية · ص ١٥';

/* ألوان نور الدافية */
const INK = '#22302A', GREEN = '#17795B', GOLD = '#C9A227', CLAY = '#C4643C', PAPER = '#FFFFFF';

/* ---------- أدوات الرسم ---------- */
const txt = (p, str, x, y, t0, { size = 44, fill = INK, weight = 600, anchor = 'middle' } = {}) => {
  const e = T(p, str, { x, y, size, fill, anchor, weight, o: 0 });
  if (t0 !== null) show(e, t0);
  return e;
};

/* سطر مظلّل: المثال من الكتاب */
const pill = (p, str, x, y, t0, { size = 40, fill = INK, bg = '#FFF3D6', stroke = GOLD } = {}) => {
  const g = G(p, { o: 0, y: 14 });
  const w = Math.max(260, str.length * size * 0.52 + 90);
  mk('rect', { x: x - w / 2, y: y - size * 0.95, width: w, height: size * 1.75, rx: size * 0.7, fill: bg, stroke, 'stroke-width': 3 }, g);
  T(g, str, { x, y, size, fill, weight: 700, anchor: 'middle' });
  tw(g, { o: 1, y: 0 }, t0, .55, out);
  return g;
};

/* صورة مطليّة — الرسمة هي نجم الخطوة */
const RATIO = {"boy": 1.1198, "book": 1.0, "bag": 1.0, "think": 1.0};
function pic(p, src, x, y, w, t0) {
  let h = w * (RATIO[src] || 1);
  const cap = POR ? 740 : 540;
  if (h > cap) { w = cap / (RATIO[src] || 1); h = cap; }
  const g = G(p, { o: 0, scale: .97, x, y });
  mk('image', { href: src, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
  tw(g, { o: 1, scale: 1 }, t0, .55, out);
  return g;
}

/* ولد مصري بيرفع إيده — للسؤال عن العاقل */
function kid(p, x, y, s, t0) { return pic(p, 'boy.webp', x, y, 520 * s, t0); }
/* كتاب مفتوح على ترابيزة — لغير العاقل */
function book(p, x, y, s, t0) { return pic(p, 'book.webp', x, y, 520 * s, t0); }
/* شنطة مدرسة — لِهل */
function bag(p, x, y, s, t0) { return pic(p, 'bag.webp', x, y, 520 * s, t0); }
/* وش بيفكر + لمبة — للسبب */
function bulb(p, x, y, s, t0) { return pic(p, 'think.webp', x, y, 520 * s, t0); }

/* بطاقة الأداة: كلمة الأداة + السؤال */
function toolCard(p, t0, word, ask, color) {
  const g = G(p, { o: 0, y: 20 });
  const x = POR ? 60 : 150, w = POR ? W - 120 : W - 300, y = POR ? 150 : 80, h = POR ? 210 : 175;
  mk('rect', { x, y, width: w, height: h, rx: 34, fill: PAPER, stroke: color, 'stroke-width': 5 }, g);
  T(g, word, { x: x + w - 44, y: y + (POR ? 118 : 108), size: POR ? 92 : 82, fill: color, weight: 700, anchor: 'end' });
  T(g, ask, { x: x + w - 44, y: y + (POR ? 178 : 152), size: POR ? 40 : 34, fill: '#6B7770', weight: 600, anchor: 'end' });
  tw(g, { o: 1, y: 0 }, t0, .6, out);
  return g;
}

/* ---------- الخطوات ---------- */
const BEATS = [
  ['intro', 'الدرس الأول', (m, D) => {
    const g = G(scene, { o: 0, y: 20 });
    T(g, UNIT, { x: W / 2, y: H * (POR ? .13 : .2), size: POR ? 30 : 30, fill: '#6B7770', anchor: 'middle' });
    T(g, 'أدوات الاستفهام', { x: W / 2, y: H * (POR ? .20 : .32), size: POR ? 84 : 100, weight: 700, anchor: 'middle' });
    tw(g, { o: 1, y: 0 }, .2, 1.0, out);
    if (POR) {
      kid(g, W / 2, 730, .85, .9);
      book(g, W / 2 - 215, 1160, .5, 1.3);
      bag(g, W / 2 + 215, 1160, .5, 1.5);
    } else {
      kid(g, W / 2 - 280, 520, .78, .9);
      book(g, W / 2 + 120, 520, .62, 1.2);
      bag(g, W / 2 + 420, 520, .62, 1.4);
    }
    const r = txt(scene, 'لكل سؤال أداة تناسبه', W / 2, H * (POR ? .86 : .84), m('sub'), { size: POR ? 44 : 38, fill: '#6B7770', weight: 600 });
    tw(g, { o: 0, y: -20 }, D - .9, .7); hide(r, D - .9, .7);
  }],

  ['why', 'ليه أداة لكل سؤال', (m) => {
    const p = panel(0);
    const y = POR ? 420 : 380;
    if (POR) {
      kid(p, 190, 500, .52, .2); txt(p, 'بنسأل عن إنسان', 460, 510, m('q'), { size: 46, fill: INK, anchor: 'start' });
      book(p, 190, 840, .52, m('q') + .6); txt(p, 'أو عن حاجة', 460, 850, m('q') + .6, { size: 46, fill: INK, anchor: 'start' });
      bulb(p, 190, 1180, .52, m('q') + 1.2); txt(p, 'أو عن سبب', 460, 1190, m('q') + 1.2, { size: 46, fill: INK, anchor: 'start' });
    } else {
      kid(p, 300, 470, .45, .2); txt(p, 'بنسأل عن إنسان', 300, 660, m('q'), { size: 36, fill: INK });
      book(p, 800, 470, .45, m('q') + .6); txt(p, 'أو عن حاجة', 800, 660, m('q') + .6, { size: 36, fill: INK });
      bulb(p, 1300, 470, .45, m('q') + 1.2); txt(p, 'أو عن سبب', 1300, 660, m('q') + 1.2, { size: 36, fill: INK });
    }
    txt(p, 'والأداة بتتغيّر على حسب اللي بنسأل عنه', W / 2, POR ? 1430 : 800, m('pick'), { size: POR ? 38 : 34, fill: '#6B7770' });
  }],

  ['man', 'مَن', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'مَن', 'للعاقل', GREEN);
    if (POR) {
      kid(p, W / 2, 800, 1.45, m('man'));
      pill(p, 'مَن أنت؟', W / 2, 1215, m('ex1'), { size: 46 });
      pill(p, 'أنا أحمد', W / 2, 1330, m('a1'), { size: 42, bg: '#E8F5EF', stroke: GREEN });
    } else {
      kid(p, 560, 600, 1.18, m('man'));
      pill(p, 'مَن أنت؟', 1080, 480, m('ex1'), { size: 46 });
      pill(p, 'أنا أحمد', 1080, 620, m('a1'), { size: 42, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['ma', 'ما', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'ما', 'لغير العاقل', GREEN);
    if (POR) {
      book(p, W / 2, 800, 1.45, m('ma'));
      pill(p, 'ما هذا؟', W / 2, 1215, m('ex2'), { size: 46 });
      pill(p, 'هذا كتاب', W / 2, 1330, m('a2'), { size: 42, bg: '#E8F5EF', stroke: GREEN });
    } else {
      book(p, 560, 600, 1.18, m('ma'));
      pill(p, 'ما هذا؟', 1080, 480, m('ex2'), { size: 46 });
      pill(p, 'هذا كتاب', 1080, 620, m('a2'), { size: 42, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['hal', 'هل', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'هل', 'جوابها نعم أو لا', GREEN);
    if (POR) {
      bag(p, W / 2, 800, 1.45, m('hal'));
      pill(p, 'هل هذا حقيبة؟', W / 2, 1210, m('ex3'), { size: 44 });
      pill(p, 'نعم، هذا حقيبة', W / 2 - 200, 1325, m('a3'), { size: 32, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'لا، هذا كتاب', W / 2 + 210, 1325, m('a3') + .4, { size: 32, bg: '#FBEDE7', stroke: CLAY });
    } else {
      bag(p, 560, 600, 1.18, m('hal'));
      pill(p, 'هل هذا حقيبة؟', 1080, 470, m('ex3'), { size: 44 });
      pill(p, 'نعم', 950, 610, m('a3'), { size: 40, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'لا', 1220, 610, m('a3') + .4, { size: 40, bg: '#FBEDE7', stroke: CLAY });
    }
  }],

  ['lamaza', 'لماذا', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'لماذا', 'للسبب', GREEN);
    if (POR) {
      bulb(p, W / 2, 800, 1.45, m('lam'));
      pill(p, 'لماذا جلس أمجد صامتًا؟', W / 2, 1215, m('ex4'), { size: 40 });
      pill(p, 'الجواب: السبب', W / 2, 1330, m('a4'), { size: 42, bg: '#FFF3D6', stroke: GOLD });
    } else {
      bulb(p, 560, 600, 1.18, m('lam'));
      pill(p, 'لماذا جلس أمجد صامتًا؟', 1080, 480, m('ex4'), { size: 40 });
      pill(p, 'الجواب: السبب', 1080, 620, m('a4'), { size: 42, bg: '#FFF3D6', stroke: GOLD });
    }
  }],

  ['q1', 'سؤال سريع', () => { panel(0); }, { ask: done => quiz(BAND, [{
    id: 'c-man',
    prompt: ['عايزين نسأل عن العاقل. نختار أنهي أداة؟'],
    build: choice([['مَن'], ['ما'], ['لماذا']], 0,
      '«مَن» للسؤال عن العاقل: مَن أنت؟',
      [null, '«ما» للسؤال عن غير العاقل.', '«لماذا» للسؤال عن السبب.']),
  }], done) }],

  ['q2', 'سؤال تاني', () => { panel(0); }, { ask: done => quiz(BAND, [{
    id: 'c-hal',
    prompt: ['«هل هذا حقيبة؟» — الجواب بيكون إيه؟'],
    build: choice([['نعم أو لا'], ['اسم إنسان'], ['سبب']], 0,
      '«هل» جوابها نعم أو لا.',
      [null, 'ده جواب «مَن».', 'ده جواب «لماذا».']),
  }], done) }],

  ['wrap', 'الخلاصة', (m) => {
    const p = panel(0);
    const rows = [['مَن', 'للعاقل', 'w1', GREEN], ['ما', 'لغير العاقل', 'w2', GREEN], ['هل', 'لجواب نعم أو لا', 'w3', GREEN], ['لماذا', 'للسبب', 'w4', GOLD]];
    rows.forEach(([w, d, mark, color], i) => {
      const y = POR ? 300 + i * 240 : 200 + i * 130;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 70 : 380, rw = POR ? 230 : 210;
      mk('rect', { x: rx, y: y - (POR ? 62 : 46), width: rw, height: POR ? 100 : 78, rx: 20, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 2 : 0), size: POR ? 50 : 40, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 40 : 34), y: y + (POR ? 2 : 0), size: POR ? 44 : 36, fill: INK, weight: 600, anchor: 'start' });
      tw(g, { o: 1, x: 0 }, m(mark), .6);
    });
    txt(p, 'دلوقتي جرّب التمارين', W / 2, POR ? 1400 : 790, m('end'), { size: POR ? 38 : 32, fill: '#6B7770' });
  }],

  ['final1', 'تمارين الدرس', () => { panel(0); }, { ask: done => quiz(SCREEN, [
    {
      id: 'p-1',
      prompt: ['……… أنت؟ — نكمّل بأداة الاستفهام الصح.'],
      build: choice([['مَن'], ['ما'], ['هل']], 0, 'السؤال عن إنسان، فالأداة «مَن».', [null, '«ما» لغير العاقل.', '«هل» جوابها نعم أو لا.']),
    },
    {
      id: 'p-2',
      prompt: ['……… هذا؟ — نسأل عن حاجة.'],
      build: choice([['ما'], ['مَن'], ['لماذا']], 0, '«ما» للسؤال عن غير العاقل.', [null, '«مَن» للعاقل.', '«لماذا» للسبب.']),
    },
    {
      id: 'p-3',
      prompt: ['……… جلس أمجد صامتًا؟'],
      build: choice([['لماذا'], ['هل'], ['مَن']], 0, 'بنسأل عن السبب، فالأداة «لماذا».', [null, '«هل» جوابها نعم أو لا.', '«مَن» للعاقل.']),
    },
  ], done, 'تمارين الدرس') }],

  ['finish', 'خلصت', () => { panel(0); }, { ask: finishCard }],
].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));

boot();
