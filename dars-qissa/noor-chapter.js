'use strict';
/* الدرس الخامس — القصة المصوّرة. الصور بتحكي، والكلام بيوصّلها. */
const CHAPTER = { number: 5, title: 'القصة المصوّرة', minutes: 4, language: 'ar' };

const POR = document.documentElement.getAttribute('data-stage') === 'portrait';
const W = POR ? 900 : 1600, H = POR ? 1600 : 900;
const UNIT = 'الصف الثالث الابتدائي · اللغة العربية · ص ١٨';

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

const RATIO = { q1: 1.0, q2: 1.0, q3: 1.0, haba: 1.0, dad: 1.0 };
function pic(p, src, x, y, w, t0) {
  let h = w * (RATIO[src] || 1);
  const cap = POR ? 700 : 500;
  if (h > cap) { w = cap / (RATIO[src] || 1); h = cap; }
  const g = G(p, { o: 0, s: .97, x, y });
  mk('image', { href: (window.IMGS && window.IMGS[src]) || src, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
  tw(g, { o: 1, s: 1 }, t0, .55, out);
  return g;
}

/* بطاقة قاعدة */
function ruleCard(p, t0, head, body, color, y) {
  const g = G(p, { o: 0, y: 18 });
  const x = POR ? 50 : 150, w = POR ? W - 100 : W - 300, h = POR ? 190 : 160;
  mk('rect', { x, y, width: w, height: h, rx: 30, fill: PAPER, stroke: color, 'stroke-width': 5 }, g);
  T(g, head, { x: x + w - 40, y: y + (POR ? 84 : 74), size: POR ? 52 : 46, fill: color, weight: 700, anchor: 'end' });
  T(g, body, { x: x + w - 40, y: y + (POR ? 148 : 130), size: POR ? 34 : 30, fill: '#6B7770', weight: 600, anchor: 'end' });
  tw(g, { o: 1, y: 0 }, t0, .6, out);
  return g;
}

/* بطاقة نص من الكتاب: العنوان + سطرين */
function quoteCard(p, t0, label, lines, color, y) {
  const g = G(p, { o: 0, y: 18 });
  const x = POR ? 44 : 130, w = POR ? W - 88 : W - 260;
  const lh = POR ? 74 : 60, h = (POR ? 150 : 130) + (lines.length - 1) * lh;
  mk('rect', { x, y, width: w, height: h, rx: 28, fill: PAPER, stroke: color, 'stroke-width': 5 }, g);
  mk('rect', { x: x + w - 300, y: y - 32, width: 300, height: 66, rx: 33, fill: color }, g);
  T(g, label, { x: x + w - 150, y: y + 14, size: POR ? 40 : 36, fill: '#fff', weight: 700, anchor: 'middle' });
  lines.forEach((ln, i) => T(g, ln, {
    x: x + w - 36, y: y + (POR ? 122 : 106) + i * lh, size: POR ? 38 : 32, fill: INK, weight: 600, anchor: 'end',
  }));
  tw(g, { o: 1, y: 0 }, t0, .6, out);
  return g;
}

/* صف من صفوف حكاية السلحفاة والأرنب */
function storyRow(p, src, label, y, t0, color, dx) {
  const d = dx || 0;
  const g = G(p, { o: 0, x: d + 18 });
  const w = POR ? 300 : 250, h = w * (RATIO[src] || 1);
  if (POR) {
    mk('image', { href: (window.IMGS && window.IMGS[src]) || src, x: 60, y: y - h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
    mk('rect', { x: 430, y: y - 52, width: 360, height: 104, rx: 52, fill: color }, g);
    T(g, label, { x: 610, y: y + 16, size: 46, fill: '#fff', weight: 700, anchor: 'middle' });
  } else {
    mk('image', { href: (window.IMGS && window.IMGS[src]) || src, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
    mk('rect', { x: -160, y: h / 2 + 30, width: 320, height: 92, rx: 46, fill: color }, g);
    T(g, label, { x: 0, y: h / 2 + 92, size: 40, fill: '#fff', weight: 700, anchor: 'middle' });
  }
  tw(g, { o: 1, x: d }, t0, .6, out);
  return g;
}

const BEATS = [
  ['intro', 'القصة المصوّرة', (m) => {
    const g = panel(0);
    T(g, UNIT, { x: W / 2, y: H * (POR ? .13 : .2), size: 30, fill: '#6B7770', anchor: 'middle' });
    T(g, 'القِصَّةُ المُصَوَّرَة', { x: W / 2, y: H * (POR ? .20 : .32), size: POR ? 64 : 76, weight: 700, anchor: 'middle' });
    tw(g, { o: 1, y: 0 }, .2, 1.0, out);
    if (POR) {
      pic(g, 'img/q1.webp', W / 2, 700, 560, .9);
      pill(g, 'حكاية بالصور والكلام', W / 2, 1120, m('sub'), { size: 36 });
    } else {
      pic(g, 'img/q1.webp', W / 2 - 330, 520, 420, .9);
      pill(g, 'حكاية بالصور والكلام', W / 2 + 290, 540, m('sub'), { size: 32 });
    }
  }],

  ['idea', 'عناصر القصة', (m) => {
    const p = panel(0);
    ruleCard(p, .2, 'القصة المصوّرة', 'صور وكلام مع بعض، بالترتيب', TEAL, POR ? 130 : 80);
    if (POR) {
      pill(p, 'العُنوان', W / 2, 500, m('b'), { size: 44, bg: '#E6F2F6', stroke: TEAL });
      pill(p, 'البِداية', W / 2, 640, m('c'), { size: 44, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'الأحداث', W / 2, 780, m('c') + .4, { size: 44, bg: '#FBEDE7', stroke: CLAY });
      pill(p, 'النِّهاية', W / 2, 920, m('c') + .8, { size: 44, bg: '#FFF3D6', stroke: GOLD });
    } else {
      pill(p, 'العُنوان', 380, 430, m('b'), { size: 40, bg: '#E6F2F6', stroke: TEAL });
      pill(p, 'البِداية', 680, 430, m('c'), { size: 40, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'الأحداث', 980, 430, m('c') + .4, { size: 40, bg: '#FBEDE7', stroke: CLAY });
      pill(p, 'النِّهاية', 1280, 430, m('c') + .8, { size: 40, bg: '#FFF3D6', stroke: GOLD });
    }
    txt(p, 'أربعة عناصر، وبالترتيب', W / 2, POR ? 1120 : 640, m('c') + 1.2, { size: POR ? 36 : 30, fill: '#6B7770' });
  }],

  ['haba', 'حكاية هبة', (m) => {
    const p = panel(0);
    txt(p, 'حكاية هبة', W / 2, POR ? 170 : 130, .1, { size: POR ? 56 : 46, weight: 700, fill: TEAL });
    if (POR) {
      pill(p, 'العُنوان: مُسابَقَةُ الرَّسْم', W / 2, 330, m('b'), { size: 40, bg: '#E6F2F6', stroke: TEAL });
      pic(p, 'img/haba.webp', W / 2, 830, 560, m('c'));
      txt(p, 'العنوان بيقول لنا الحكاية عن إيه', W / 2, 1290, m('c') + .6, { size: 34, fill: '#6B7770' });
    } else {
      pic(p, 'img/haba.webp', 430, 520, 420, m('c'));
      pill(p, 'العُنوان: مُسابَقَةُ الرَّسْم', 1120, 400, m('b'), { size: 38, bg: '#E6F2F6', stroke: TEAL });
      txt(p, 'العنوان بيقول لنا الحكاية عن إيه', 1120, 520, m('c') + .6, { size: 30, fill: '#6B7770' });
    }
  }],

  ['start', 'البداية', (m) => {
    const p = panel(0);
    txt(p, '١ — البِداية', W / 2, POR ? 160 : 120, .1, { size: POR ? 50 : 44, weight: 700, fill: GREEN });
    quoteCard(p, m('a'), 'البِداية', ['كانَتْ هِبَةُ مُتَحَمِّسَةً لِلِاشْتِراكِ', 'في مُسابَقَةِ الرَّسْمِ بِالْمَدْرَسَةِ.'], GREEN, POR ? 300 : 220);
    if (POR) {
      pic(p, 'img/haba.webp', W / 2, 1000, 480, m('a') + .6);
    } else {
      pic(p, 'img/haba.webp', W / 2, 620, 340, m('a') + .6);
    }
  }],

  ['events', 'الأحداث', (m) => {
    const p = panel(0);
    txt(p, '٢ — الأحداث', W / 2, POR ? 160 : 120, .1, { size: POR ? 50 : 44, weight: 700, fill: CLAY });
    quoteCard(p, m('a'), 'الأحداث', ['بَدَأَتْ هِبَةُ تَرْسُمُ، وَلَكِنْ لَمْ تُعْجِبْها رَسْمَتُها،', 'فَنَصَحَها والِدُها بِتَكْرارِ الْمُحاوَلَةِ.'], CLAY, POR ? 290 : 210);
    if (POR) {
      pic(p, 'img/dad.webp', W / 2, 1010, 480, m('b'));
    } else {
      pic(p, 'img/dad.webp', W / 2, 620, 340, m('b'));
    }
  }],

  ['end', 'النهاية', (m) => {
    const p = panel(0);
    txt(p, '٣ — النِّهاية', W / 2, POR ? 160 : 120, .1, { size: POR ? 50 : 44, weight: 700, fill: GOLD });
    quoteCard(p, m('a'), 'النِّهاية', ['اسْتَطاعَتْ هِبَةُ الرَّسْمَ بِشَكْلٍ جَميلٍ،', 'وَفازَتْ بِالْمُسابَقَةِ.'], GOLD, POR ? 300 : 220);
    if (POR) {
      pill(p, 'بداية ← أحداث ← نهاية', W / 2, 760, m('a') + .8, { size: 40, bg: '#FFF3D6', stroke: GOLD });
      pic(p, 'img/haba.webp', W / 2, 1150, 420, m('a') + 1.1);
    } else {
      pic(p, 'img/haba.webp', 480, 600, 340, m('a') + .6);
      pill(p, 'بداية ← أحداث ← نهاية', 1120, 600, m('a') + .8, { size: 38, bg: '#FFF3D6', stroke: GOLD });
    }
  }],

  ['q1', 'سؤال', () => { const p = panel(0); txt(p, 'تحقّق سريع', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'qs-1',
    prompt: ['إيه أول عنصر بنكتبه في القصة؟'],
    build: choice([['العُنوان'], ['النِّهاية'], ['الأحداث']], 0,
      'العنوان بييجي الأول — منه نعرف الحكاية عن إيه.',
      [null, 'النهاية بتيجي في الآخر خالص.', 'الأحداث بتيجي بعد البداية.']),
  }], done) }],

  ['tortoise', 'حكاية السلحفاة', (m) => {
    const p = panel(0);
    txt(p, 'دلوقتي دورك: احكي الحكاية', W / 2, POR ? 150 : 110, .1, { size: POR ? 42 : 36, weight: 700, fill: TEAL });
    if (POR) {
      storyRow(p, 'img/q1.webp', 'البِداية', 430, m('c'), GREEN);
      storyRow(p, 'img/q2.webp', 'الأحداث', 830, m('d'), CLAY);
      storyRow(p, 'img/q3.webp', 'النِّهاية', 1230, m('e'), GOLD);
    } else {
      const xs = [340, 800, 1260];
      const srcs = ['img/q1.webp', 'img/q2.webp', 'img/q3.webp'];
      const lb = ['البِداية', 'الأحداث', 'النِّهاية'];
      const cl = [GREEN, CLAY, GOLD];
      const mk2 = [m('c'), m('d'), m('e')];
      srcs.forEach((src, i) => storyRow(p, src, lb[i], 430, mk2[i], cl[i], xs[i]));
    }
  }],

  ['q2', 'سؤال', () => { const p = panel(0); txt(p, 'سؤال', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'qs-2',
    prompt: ['مين اللي كسب السباق؟'],
    build: choice([['السُّلَحْفاة'], ['الأَرْنَب'], ['محدش كسب']], 0,
      'السلحفاة كمّلت لحد الآخر، والأرنب نام في الطريق.',
      [null, 'الأرنب كان أسرع، بس نام وما كمّلتش.', 'فيه واحد وصل الأول: السلحفاة.']),
  }], done) }],

  ['q3', 'سؤال تاني', () => { const p = panel(0); txt(p, 'سؤال تاني', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'qs-3',
    prompt: ['إيه اللي علّمتنا الحكاية؟'],
    build: choice([['اللي يكمّل لحد الآخر بيوصل'], ['السريع دايمًا بيكسب'], ['النوم في السباق مفيد']], 0,
      'اللي يكمّل مهما كان بطيء بيوصل — واللي يوقف يخسر.',
      [null, 'الأرنب كان أسرع، ومع كده خسر.', 'الأرنب نام، وده اللي ضيّع عليه السباق.']),
  }], done) }],

  ['wrap', 'الخلاصة', (m) => {
    const p = panel(0);
    const rows = [['العُنوان', 'الحكاية عن إيه', 'a', TEAL], ['البِداية', 'بنبدأ الحكاية', 'b', GREEN], ['الأحداث', 'اللي بيحصل', 'b', CLAY], ['النِّهاية', 'الحكاية خلصت إزاي', 'c', GOLD]];
    rows.forEach(([w, d, mark, color], i) => {
      const y = POR ? 330 + i * 230 : 200 + i * 135;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 60 : 300, rw = POR ? 280 : 260;
      mk('rect', { x: rx, y: y - (POR ? 62 : 46), width: rw, height: POR ? 106 : 78, rx: 22, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 42 : 34, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 34 : 28), y: y + (POR ? 4 : 2), size: POR ? 34 : 28, fill: INK, weight: 600, anchor: 'start' });
      tw(g, { o: 1, x: 0 }, m(mark), .6);
    });
    txt(p, 'جرّب التمارين الآن', W / 2, POR ? 1330 : 780, m('c'), { size: POR ? 38 : 32, fill: '#6B7770' });
  }],

  ['final1', 'تمارين الدرس', () => { panel(0); }, { ask: done => quiz(SCREEN, [
    {
      id: 'qs-p1',
      prompt: ['القصة المصوّرة بتعتمد على إيه؟'],
      build: choice([['الصور والكلام مع بعض'], ['الصور بس'], ['الكلام بس']], 0, 'الصور بتحكي، والكلام بيوصّل.', [null, 'الصور لوحدها مش كفاية.', 'الكلام لوحده يبقى قصة مكتوبة.']),
    },
    {
      id: 'qs-p2',
      prompt: ['في حكاية هبة، مين نصحها تكرّر المحاولة؟'],
      build: choice([['والِدُها'], ['المُعَلِّمة'], ['صاحِبَتها']], 0, 'والدها هو اللي نصحها.', [null, 'المعلمة كانت في المدرسة بس.', 'صحابها ما نصحوهاش.']),
    },
    {
      id: 'qs-p3',
      prompt: ['إيه آخر عنصر في القصة؟'],
      build: choice([['النِّهاية'], ['البِداية'], ['العُنوان']], 0, 'النهاية هي آخر حاجة في القصة.', [null, 'البداية في الأول.', 'العنوان أول عنصر.']),
    },
  ], done, 'تمارين الدرس') }],

  ['finish', 'خلصت', () => { panel(0); }, { ask: finishCard }],
].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));

boot();
