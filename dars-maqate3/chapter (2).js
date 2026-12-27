'use strict';
/* الدرس الرابع — المقاطع الصوتية. الصورة هي اللي بتشرح، والصوت بيقول. */
const CHAPTER = { number: 4, title: 'المقاطع الصوتية', minutes: 4, language: 'ar' };

const POR = document.documentElement.getAttribute('data-stage') === 'portrait';
const W = POR ? 900 : 1600, H = POR ? 1600 : 900;
const UNIT = 'الصف الثالث الابتدائي · اللغة العربية · ص ١٧';

const INK = '#22302A', GREEN = '#17795B', GOLD = '#C9A227', CLAY = '#C4643C', PAPER = '#FFFFFF';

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

const RATIO = { cat: 1.0, book: 1.0, salt: 1.0, fish: 1.0 };
function pic(p, src, x, y, w, t0) {
  let h = w * (RATIO[src] || 1);
  const cap = POR ? 700 : 500;
  if (h > cap) { w = cap / (RATIO[src] || 1); h = cap; }
  const g = G(p, { o: 0, s: .97, x, y });
  mk('image', { href: (window.IMGS && window.IMGS[src]) || src, x: -w / 2, y: -h / 2, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }, g);
  tw(g, { o: 1, s: 1 }, t0, .55, out);
  return g;
}

/* شريط تقطيع: المقطع + فاصل + المقطع */
function split(p, parts, y, t0, { size = 76, color = GREEN, gap = 210 } = {}) {
  const n = parts.length;
  const total = (n - 1) * gap;
  parts.forEach((s, i) => {
    const x = W / 2 - total / 2 + i * gap;
    pill(p, s, x, y, t0 + i * .45, { size, bg: '#FFFFFF', stroke: color });
    if (i < n - 1) txt(p, '|', x + gap / 2, y, t0 + i * .45 + .2, { size: size * .9, fill: '#B9C3BC' });
  });
}

/* بطاقة قاعدة */
function ruleCard(p, t0, head, body, color, y) {
  const g = G(p, { o: 0, y: 18 });
  const x = POR ? 50 : 150, w = POR ? W - 100 : W - 300, h = POR ? 210 : 180;
  mk('rect', { x, y, width: w, height: h, rx: 30, fill: PAPER, stroke: color, 'stroke-width': 5 }, g);
  T(g, head, { x: x + w - 40, y: y + (POR ? 92 : 82), size: POR ? 54 : 48, fill: color, weight: 700, anchor: 'end' });
  T(g, body, { x: x + w - 40, y: y + (POR ? 160 : 144), size: POR ? 36 : 32, fill: '#6B7770', weight: 600, anchor: 'end' });
  tw(g, { o: 1, y: 0 }, t0, .6, out);
  return g;
}

const BEATS = [
  ['intro', 'المقاطع الصوتية', (m) => {
    const g = panel(0);
    T(g, UNIT, { x: W / 2, y: H * (POR ? .13 : .2), size: 30, fill: '#6B7770', anchor: 'middle' });
    T(g, 'المقاطع الصوتية', { x: W / 2, y: H * (POR ? .20 : .32), size: POR ? 66 : 78, weight: 700, anchor: 'middle' });
    tw(g, { o: 1, y: 0 }, .2, 1.0, out);
    if (POR) {
      pic(g, 'img/cat.webp', W / 2, 700, 560, .9);
      pill(g, 'الكلمة الكبيرة تتقطّع لمقاطع صغيرة', W / 2, 1120, m('sub'), { size: 34 });
    } else {
      pic(g, 'img/cat.webp', W / 2 - 330, 520, 420, .9);
      pill(g, 'الكلمة الكبيرة تتقطّع لمقاطع صغيرة', W / 2 + 290, 540, m('sub'), { size: 30 });
    }
  }],

  ['idea', 'إزاي؟', (m) => {
    const p = panel(0);
    txt(p, 'كلمة ← مقاطع ← نقرأها', W / 2, POR ? 260 : 170, .2, { size: POR ? 48 : 40, fill: '#6B7770' });
    if (POR) {
      pill(p, 'الكلمة الطويلة', W / 2, 430, m('a'), { size: 42 });
      pill(p, 'نقسمها مقاطع', W / 2, 570, m('b'), { size: 42, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'ونقرأ كل مقطع لوحده', W / 2, 710, m('c'), { size: 42, bg: '#FBEDE7', stroke: CLAY });
      pic(p, 'img/book.webp', W / 2, 1120, 520, m('c'));
    } else {
      pill(p, 'الكلمة الطويلة', 400, 420, m('a'), { size: 40 });
      pill(p, 'نقسمها مقاطع', 800, 420, m('b'), { size: 40, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'ونقرأ كل مقطع لوحده', 1250, 420, m('c'), { size: 40, bg: '#FBEDE7', stroke: CLAY });
      pic(p, 'img/book.webp', W / 2, 700, 420, m('c'));
    }
  }],

  ['harf', 'المتحرك والساكن', (m) => {
    const p = panel(0);
    ruleCard(p, .2, 'الحرف المتحرك', 'عليه فتحة أو ضمة أو كسرة', GREEN, POR ? 150 : 90);
    ruleCard(p, m('c'), 'الحرف الساكن', 'عليه سكون', CLAY, POR ? 400 : 300);
    if (POR) {
      pill(p, 'سَ / مَ / كَ', W / 2, 760, m('b'), { size: 44, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'مِلْ / ح', W / 2, 900, m('c') + .3, { size: 44, bg: '#FBEDE7', stroke: CLAY });
    } else {
      pill(p, 'سَ / مَ / كَ', 800, 560, m('b'), { size: 42, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'مِلْ / ح', 800, 690, m('c') + .3, { size: 42, bg: '#FBEDE7', stroke: CLAY });
    }
  }],

  ['mad', 'حرف المد', (m) => {
    const p = panel(0);
    ruleCard(p, .2, 'حرف المد', 'الألف والواو والياء', GOLD, POR ? 150 : 90);
    if (POR) {
      pill(p, 'حرف متحرك + حرف مد = مقطع طويل', W / 2, 520, m('b'), { size: 34, bg: '#FFF3D6', stroke: GOLD });
      split(p, ['كِ', 'تَا', 'ب'], 780, m('c'), { size: 66, gap: 200 });
      pic(p, 'img/book.webp', W / 2, 1180, 440, m('c') + .6);
    } else {
      pill(p, 'حرف متحرك + حرف مد = مقطع طويل', 800, 330, m('b'), { size: 34, bg: '#FFF3D6', stroke: GOLD });
      split(p, ['كِ', 'تَا', 'ب'], 560, m('c'), { size: 70, gap: 220 });
      pic(p, 'img/book.webp', W / 2, 720, 380, m('c') + .6);
    }
  }],

  ['shadda', 'الشدّة', (m) => {
    const p = panel(0);
    ruleCard(p, .2, 'الحرف المشدّد', 'حرفان: ساكن ثم متحرك', CLAY, POR ? 150 : 90);
    if (POR) {
      split(p, ['قِطْ', 'طَة'], 640, m('b'), { size: 84, color: CLAY, gap: 330 });
      pill(p, 'قِطْ + طَة = قِطَّة', W / 2, 880, m('b') + .9, { size: 44, bg: '#FBEDE7', stroke: CLAY });
      pic(p, 'img/cat.webp', W / 2, 1220, 440, m('b') + 1.3);
    } else {
      split(p, ['قِطْ', 'طَة'], 460, m('b'), { size: 84, color: CLAY, gap: 330 });
      pill(p, 'قِطْ + طَة = قِطَّة', 800, 640, m('b') + .9, { size: 42, bg: '#FBEDE7', stroke: CLAY });
      pic(p, 'img/cat.webp', 1250, 560, 380, m('b') + 1.3);
    }
  }],

  ['cat', 'قِطَّة', (m) => {
    const p = panel(0);
    txt(p, 'قِطَّة', W / 2, POR ? 200 : 140, .1, { size: POR ? 76 : 64, weight: 700, fill: CLAY });
    if (POR) {
      pic(p, 'img/cat.webp', W / 2, 600, 520, m('d'));
      split(p, ['قِطْ', 'طَة'], 940, m('e'), { size: 82, color: CLAY, gap: 330 });
      pill(p, 'قِطْ طَة', W / 2, 1130, m('g'), { size: 52, bg: '#FBEDE7', stroke: CLAY });
      pill(p, 'قِطَّة', W / 2, 1280, m('h'), { size: 52, bg: '#FFFFFF', stroke: GOLD });
    } else {
      pic(p, 'img/cat.webp', 470, 560, 460, m('d'));
      split(p, ['قِطْ', 'طَة'], 420, m('e'), { size: 80, color: CLAY, gap: 330 });
      pill(p, 'قِطْ طَة', 1150, 580, m('g'), { size: 46, bg: '#FBEDE7', stroke: CLAY });
      pill(p, 'قِطَّة', 1150, 720, m('h'), { size: 46, bg: '#FFFFFF', stroke: GOLD });
    }
  }],

  ['book', 'كِتَاب', (m) => {
    const p = panel(0);
    txt(p, 'كِتَاب', W / 2, POR ? 200 : 140, .1, { size: POR ? 76 : 64, weight: 700, fill: GREEN });
    if (POR) {
      pic(p, 'img/book.webp', W / 2, 600, 520, m('i'));
      split(p, ['كِ', 'تَا', 'ب'], 940, m('j'), { size: 76, gap: 210 });
      pill(p, 'كِ تَا ب', W / 2, 1130, m('l'), { size: 50, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'كِتَاب', W / 2, 1280, m('m'), { size: 50, bg: '#FFFFFF', stroke: GOLD });
    } else {
      pic(p, 'img/book.webp', 470, 560, 460, m('i'));
      split(p, ['كِ', 'تَا', 'ب'], 420, m('j'), { size: 74, gap: 200 });
      pill(p, 'كِ تَا ب', 1150, 580, m('l'), { size: 44, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'كِتَاب', 1150, 720, m('m'), { size: 44, bg: '#FFFFFF', stroke: GOLD });
    }
  }],

  ['salt', 'مِلْح', (m) => {
    const p = panel(0);
    txt(p, 'مِلْح', W / 2, POR ? 200 : 140, .1, { size: POR ? 76 : 64, weight: 700, fill: GOLD });
    if (POR) {
      pic(p, 'img/salt.webp', W / 2, 600, 520, m('n'));
      split(p, ['مِلْ', 'ح'], 940, m('o'), { size: 84, color: GOLD, gap: 330 });
      pill(p, 'مِلْ ح', W / 2, 1130, m('p'), { size: 52, bg: '#FFF3D6', stroke: GOLD });
      pill(p, 'مِلْح', W / 2, 1280, m('q'), { size: 52, bg: '#FFFFFF', stroke: GREEN });
    } else {
      pic(p, 'img/salt.webp', 470, 560, 460, m('n'));
      split(p, ['مِلْ', 'ح'], 420, m('o'), { size: 82, color: GOLD, gap: 330 });
      pill(p, 'مِلْ ح', 1150, 580, m('p'), { size: 46, bg: '#FFF3D6', stroke: GOLD });
      pill(p, 'مِلْح', 1150, 720, m('q'), { size: 46, bg: '#FFFFFF', stroke: GREEN });
    }
  }],

  ['fish', 'سَمَك', (m) => {
    const p = panel(0);
    txt(p, 'سَمَك', W / 2, POR ? 200 : 140, .1, { size: POR ? 76 : 64, weight: 700, fill: '#1D6E86' });
    if (POR) {
      pic(p, 'img/fish.webp', W / 2, 600, 520, m('r'));
      split(p, ['سَ', 'مَك'], 940, m('s'), { size: 84, color: '#1D6E86', gap: 330 });
      pill(p, 'سَ مَك', W / 2, 1130, m('t'), { size: 52, bg: '#E6F2F6', stroke: '#1D6E86' });
      pill(p, 'سَمَك', W / 2, 1280, m('u'), { size: 52, bg: '#FFFFFF', stroke: GOLD });
    } else {
      pic(p, 'img/fish.webp', 470, 560, 460, m('r'));
      split(p, ['سَ', 'مَك'], 420, m('s'), { size: 82, color: '#1D6E86', gap: 330 });
      pill(p, 'سَ مَك', 1150, 580, m('t'), { size: 46, bg: '#E6F2F6', stroke: '#1D6E86' });
      pill(p, 'سَمَك', 1150, 720, m('u'), { size: 46, bg: '#FFFFFF', stroke: GOLD });
    }
  }],

  ['q1', 'سؤال', () => { const p = panel(0); txt(p, 'تحقّق سريع', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'mq-1',
    prompt: ['كيف نقطّع كلمة «شَمْس»؟'],
    build: choice([['شَمْ / س'], ['شَ / مْس'], ['شْمْ / س']], 0,
      'شَمْ / س — الميم ساكنة، فهي مع الشين في مقطع واحد.',
      [null, 'الميم ساكنة، ما ينفعش تبدأ مقطع.', 'الشين عليها فتحة، لازم تبدأ المقطع.']),
  }], done) }],

  ['q2', 'سؤال تاني', () => { const p = panel(0); txt(p, 'سؤال تاني', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'mq-2',
    prompt: ['كم مقطعًا في كلمة «مُعَلِّم»؟'],
    build: choice([['ثلاثة: مُ / عَلْ / لِم'], ['اثنان: مُعَ / لِّم'], ['أربعة: مُ / عَ / لِّ / م']], 0,
      'ثلاثة مقاطع: مُ / عَلْ / لِم.',
      [null, 'اللام المشدّدة حرفان، فهي مقطع لوحدها.', 'الميم الأخيرة ساكنة، بتقفل المقطع اللي قبلها.']),
  }], done) }],

  ['q3', 'سؤال تالت', () => { const p = panel(0); txt(p, 'سؤال تالت', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'mq-3',
    prompt: ['كيف نقطّع كلمة «عُصْفُور»؟'],
    build: choice([['عُصْ / فُور'], ['عُ / صْفُور'], ['عُصْفُ / ور']], 0,
      'عُصْ / فُور — الصاد ساكنة، فتقفل المقطع الأول.',
      [null, 'الصاد ساكنة، ما ينفعش تبدأ مقطع.', 'الفاء متحركة، لازم تبدأ مقطع.']),
  }], done) }],

  ['wrap', 'الخلاصة', (m) => {
    const p = panel(0);
    const rows = [['متحرك', 'فتحة أو ضمة أو كسرة', 'e', GREEN], ['ساكن', 'عليه سكون', 'e', CLAY], ['مد', 'ا و ي', 'e', GOLD], ['مشدّد', 'حرفان', 'f', '#1D6E86']];
    rows.forEach(([w, d, mark, color], i) => {
      const y = POR ? 330 + i * 230 : 200 + i * 135;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 60 : 300, rw = POR ? 280 : 260;
      mk('rect', { x: rx, y: y - (POR ? 62 : 46), width: rw, height: POR ? 106 : 78, rx: 22, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 44 : 36, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 34 : 28), y: y + (POR ? 4 : 2), size: POR ? 36 : 30, fill: INK, weight: 600, anchor: 'start' });
      tw(g, { o: 1, x: 0 }, m(mark), .6);
    });
    txt(p, 'جرّب التمارين الآن', W / 2, POR ? 1330 : 780, m('f'), { size: POR ? 38 : 32, fill: '#6B7770' });
  }],

  ['final1', 'تمارين الدرس', () => { panel(0); }, { ask: done => quiz(SCREEN, [
    {
      id: 'mq-p1',
      prompt: ['أي الكلمات الآتية مقطعان؟'],
      build: choice([['مِلْح'], ['كِتَاب'], ['مُعَلِّم']], 0, 'مِلْح = مِلْ / ح.', [null, 'كِتَاب ثلاثة مقاطع.', 'مُعَلِّم ثلاثة مقاطع.']),
    },
    {
      id: 'mq-p2',
      prompt: ['ما الحرف الساكن في كلمة «سَمَك»؟'],
      build: choice([['لا يوجد حرف ساكن'], ['الميم'], ['السين']], 0, 'سَمَك كل حروفها متحركة: سَ / مَ / ك.', [null, 'الميم عليها فتحة، فهي متحركة.', 'السين عليها فتحة، فهي متحركة.']),
    },
    {
      id: 'mq-p3',
      prompt: ['الحرف المشدّد يساوي…'],
      build: choice([['حرفين: ساكن ثم متحرك'], ['حرفًا واحدًا فقط'], ['حرفين متحركين']], 0, 'المشدّد حرفان: ساكن ثم متحرك.', [null, 'المشدّد يُقرأ مرتين.', 'الأول ساكن والثاني متحرك.']),
    },
  ], done, 'تمارين الدرس') }],

  ['finish', 'خلصت', () => { panel(0); }, { ask: finishCard }],
].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));

boot();
