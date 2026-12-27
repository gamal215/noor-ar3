'use strict';
/* الدرس الأول — أدوات الاستفهام. الصورة هي اللي بتشرح، والصوت بيقول. */
const CHAPTER = { number: 1, title: 'من فضلك.. كرر المحاولة', minutes: 4, language: 'ar' };

const POR = document.documentElement.getAttribute('data-stage') === 'portrait';
const W = POR ? 900 : 1600, H = POR ? 1600 : 900;
const UNIT = 'الصف الثالث الابتدائي · اللغة العربية · ص ٩';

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
const RATIO = {"girl": 1.0, "tear": 1.0, "wall": 1.0, "dad": 1.0};
function pic(p, src, x, y, w, t0) {
  let h = w * (RATIO[src] || 1);
  const cap = POR ? 740 : 540;
  if (h > cap) { w = cap / (RATIO[src] || 1); h = cap; }
  const g = G(p, { o: 0, scale: .97, x, y });
  mk('image', { href: (window.IMGS && window.IMGS[src]) || src, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
  tw(g, { o: 1, scale: 1 }, t0, .55, out);
  return g;
}

/* ولد مصري بيرفع إيده — للسؤال عن العاقل */
function kid(p, x, y, s, t0) { return pic(p, 'img/boy.webp', x, y, 520 * s, t0); }
/* كتاب مفتوح على ترابيزة — لغير العاقل */
function book(p, x, y, s, t0) { return pic(p, 'img/book.webp', x, y, 520 * s, t0); }
/* شنطة مدرسة — لِهل */
function bag(p, x, y, s, t0) { return pic(p, 'img/bag.webp', x, y, 520 * s, t0); }
/* وش بيفكر + لمبة — للسبب */
function bulb(p, x, y, s, t0) { return pic(p, 'img/think.webp', x, y, 520 * s, t0); }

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
  ['intro', 'من فضلك.. كرر المحاولة', (m) => {
    const g = panel(0);
    T(g, UNIT, { x: W / 2, y: H * (POR ? .13 : .2), size: 30, fill: '#6B7770', anchor: 'middle' });
    T(g, 'من فضلك.. كرر المحاولة', { x: W / 2, y: H * (POR ? .20 : .32), size: POR ? 62 : 74, weight: 700, anchor: 'middle' });
    tw(g, { o: 1, y: 0 }, .2, 1.0, out);
    if (POR) {
      pic(g, 'img/girl.webp', W / 2, 720, 600, .9);
      pill(g, 'هبة تحكي لزملائها رحلة نجاحها', W / 2, 1150, m('sub'), { size: 32 });
    } else {
      pic(g, 'img/girl.webp', W / 2 - 330, 520, 420, .9);
      pill(g, 'هبة تحكي لزملائها رحلة نجاحها', W / 2 + 300, 540, m('sub'), { size: 30 });
    }
  }],

  ['dream', 'مسابقة ارسم حلمك', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'مسابقة', 'ارسم حلمك', GREEN);
    if (POR) {
      pic(p, 'img/girl.webp', W / 2, 760, 620, m('a'));
      pill(p, 'هي تحب الرسم كثيرًا', W / 2, 1180, m('b'), { size: 36 });
      pill(p, 'لوحتها على جدار المدرسة', W / 2, 1290, m('c'), { size: 36, bg: '#E8F5EF', stroke: GREEN });
    } else {
      pic(p, 'img/girl.webp', 520, 600, 480, m('a'));
      pill(p, 'هي تحب الرسم كثيرًا', 1130, 520, m('b'), { size: 34 });
      pill(p, 'لوحتها على جدار المدرسة', 1130, 640, m('c'), { size: 34, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['tear', 'أول محاولة', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'المحاولة الأولى', 'مزّقت الورقة', CLAY);
    if (POR) {
      pic(p, 'img/tear.webp', W / 2, 760, 620, m('d'));
      pill(p, 'اللوحة الأولى لم تعجبها', W / 2, 1180, m('d'), { size: 34 });
      pill(p, '«لن أفوز»', W / 2, 1290, m('e'), { size: 38, bg: '#FBEDE7', stroke: CLAY });
    } else {
      pic(p, 'img/tear.webp', 520, 600, 480, m('d'));
      pill(p, 'اللوحة الأولى لم تعجبها', 1130, 520, m('d'), { size: 32 });
      pill(p, '«لن أفوز»', 1130, 640, m('e'), { size: 36, bg: '#FBEDE7', stroke: CLAY });
    }
  }],

  ['dad', 'والدها', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'والدها', 'كرري محاولاتك', GREEN);
    if (POR) {
      pic(p, 'img/dad.webp', W / 2, 760, 620, m('f'));
      pill(p, 'الذي ينجح يكرر المحاولات', W / 2, 1180, m('f'), { size: 32 });
      pill(p, '«من فضلك كرري محاولاتك»', W / 2, 1290, m('g'), { size: 32, bg: '#E8F5EF', stroke: GREEN });
    } else {
      pic(p, 'img/dad.webp', 520, 600, 480, m('f'));
      pill(p, 'الذي ينجح يكرر المحاولات', 1130, 520, m('f'), { size: 30 });
      pill(p, '«من فضلك كرري محاولاتك»', 1130, 640, m('g'), { size: 30, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['wall', 'النتيجة', (m) => {
    const p = panel(0);
    toolCard(p, .2, 'النتيجة', 'اللوحة على الجدار', GOLD);
    if (POR) {
      pic(p, 'img/wall.webp', W / 2, 760, 620, m('j'));
      pill(p, 'كل مساء كانت ترسم', W / 2, 1180, m('j'), { size: 34 });
      pill(p, 'صفّق الجميع لهبة', W / 2, 1290, m('k'), { size: 34, bg: '#FFF3D6', stroke: GOLD });
    } else {
      pic(p, 'img/wall.webp', 520, 600, 480, m('j'));
      pill(p, 'كل مساء كانت ترسم', 1130, 520, m('j'), { size: 32 });
      pill(p, 'صفّق الجميع لهبة', 1130, 640, m('k'), { size: 32, bg: '#FFF3D6', stroke: GOLD });
    }
  }],

  ['q1', 'سؤال', () => { const p = panel(0); txt(p, 'تحقّق سريع', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'm-1',
    prompt: ['ماذا فعلت هبة بأول لوحة رسمتها؟'],
    build: choice([['مزّقتها'], ['علّقتها'], ['أعطتها لصديقتها']], 0,
      'مزّقت الورقة لأن اللوحة لم تعجبها.',
      [null, 'لم تعلّقها، بل مزّقتها.', 'لم تعطها لأحد.']),
  }], done) }],

  ['q2', 'سؤال تاني', () => { const p = panel(0); txt(p, 'سؤال تاني', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'm-2',
    prompt: ['ماذا قال والدها لها؟'],
    build: choice([['«كرري محاولاتك»'], ['«توقفي عن الرسم»'], ['«ارسمي أسرع»']], 0,
      'قال لها: من فضلك كرري محاولاتك.',
      [null, 'لم يقل لها أن تتوقف.', 'لم يطلب منها السرعة.']),
  }], done) }],

  ['wrap', 'الخلاصة', (m) => {
    const p = panel(0);
    const rows = [['المحاولة', 'هي الطريق', 'm', GREEN], ['الخطأ', 'نتعلم منه', 'm', GREEN], ['الأمل', 'لا نفقده', 'n', GOLD]];
    rows.forEach(([w, d, mark, color], i) => {
      const y = POR ? 380 + i * 260 : 230 + i * 150;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 60 : 330, rw = POR ? 300 : 280;
      mk('rect', { x: rx, y: y - (POR ? 66 : 50), width: rw, height: POR ? 110 : 84, rx: 22, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 46 : 38, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 40 : 30), y: y + (POR ? 4 : 2), size: POR ? 42 : 34, fill: INK, weight: 600, anchor: 'start' });
      tw(g, { o: 1, x: 0 }, m(mark), .6);
    });
    txt(p, 'جرّب التمارين الآن', W / 2, POR ? 1300 : 760, m('n'), { size: POR ? 38 : 32, fill: '#6B7770' });
  }],

  ['final1', 'تمارين الدرس', () => { panel(0); }, { ask: done => quiz(SCREEN, [
    {
      id: 'm-p1',
      prompt: ['ما اسم المسابقة التي أعلنت عنها المعلمة؟'],
      build: choice([['ارسم حلمك'], ['أجمل لوحة'], ['اقرأ وارسم']], 0, 'اسمها: ارسم حلمك.', [null, 'ليس هذا اسمها.', 'ليس هذا اسمها.']),
    },
    {
      id: 'm-p2',
      prompt: ['لماذا حزنت هبة في البداية؟'],
      build: choice([['لأن لوحتها لم تعجبها'], ['لأنها لم تجد ورقة'], ['لأن والدها غضب']], 0, 'لأن اللوحة الأولى لم تعجبها.', [null, 'الورقة كانت موجودة.', 'والدها لم يغضب.']),
    },
    {
      id: 'm-p3',
      prompt: ['ماذا تعلمت هبة؟'],
      build: choice([['ألا تستسلم وتحاول حتى تنجح'], ['أن ترسم بسرعة'], ['أن تقارن نفسها بزملائها']], 0, 'تعلمت ألا تستسلم وألا تفقد الأمل.', [null, 'السرعة ليست الدرس.', 'المقارنة هي ما أحبطها.']),
    },
  ], done, 'تمارين الدرس') }],

  ['finish', 'خلصت', () => { panel(0); }, { ask: finishCard }],
].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));

boot();
