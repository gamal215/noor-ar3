'use strict';
/* الدرس السابع — هَؤُلَاءِ وَأُولَئِكَ: أسماء الإشارة للجمع. */
const CHAPTER = { number: 7, title: 'هَؤُلَاءِ وَأُولَئِكَ', minutes: 4, language: 'ar' };

const POR = document.documentElement.getAttribute('data-stage') === 'portrait';
const W = POR ? 900 : 1600, H = POR ? 1600 : 900;
const UNIT = 'الصف الثالث الابتدائي · اللغة العربية · ص ٢٧';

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

const RATIO = { teacher: 1.0, kids: 1.0, moms2: 1.0, travelers: 1.0, plane: 1.0, star: 1.0 };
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

const BEATS = [
  ['intro', 'هَؤُلَاءِ وَأُولَئِكَ', (m) => {
    const g = panel(0);
    T(g, UNIT, { x: W / 2, y: H * (POR ? .13 : .2), size: 30, fill: '#6B7770', anchor: 'middle' });
    T(g, 'هَؤُلَاءِ وَأُولَئِكَ', { x: W / 2, y: H * (POR ? .20 : .32), size: POR ? 64 : 76, weight: 700, anchor: 'middle' });
    tw(g, { o: 1, y: 0 }, .2, 1.0, out);
    if (POR) {
      pic(g, 'img/kids.webp', W / 2, 700, 560, .9);
      pill(g, 'قريب وبعيد.. بنشاور بكلمتين', W / 2, 1120, m('sub'), { size: 34 });
    } else {
      pic(g, 'img/kids.webp', W / 2 - 330, 520, 420, .9);
      pill(g, 'قريب وبعيد.. بنشاور بكلمتين', W / 2 + 290, 540, m('sub'), { size: 30 });
    }
  }],

  ['idea', 'أسماء الإشارة', (m) => {
    const p = panel(0);
    ruleCard(p, m('a'), 'أَسْمَاءُ الإِشَارَة', 'بنشاور بيها على حاجة أو حد', TEAL, POR ? 130 : 80);
    if (POR) {
      pill(p, 'هَذَا الْكِتَاب', W / 2, 480, m('b'), { size: 42, bg: '#E6F2F6', stroke: TEAL });
      pill(p, 'تِلْكَ الشَّجَرَةُ الْبَعِيدَة', W / 2, 610, m('b') + .3, { size: 40, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'الاسم بيوَرّينا المكان', W / 2, 760, m('c'), { size: 36, bg: '#FFF3D6', stroke: GOLD });
    } else {
      pill(p, 'هَذَا الْكِتَاب', 600, 430, m('b'), { size: 38, bg: '#E6F2F6', stroke: TEAL });
      pill(p, 'تِلْكَ الشَّجَرَةُ الْبَعِيدَة', 950, 430, m('b') + .3, { size: 36, bg: '#E8F5EF', stroke: GREEN });
      pill(p, 'الاسم بيوَرّينا المكان', 1290, 430, m('c'), { size: 34, bg: '#FFF3D6', stroke: GOLD });
    }
  }],

  ['scene', 'قريب', (m) => {
    const p = panel(0);
    txt(p, 'الولد وأصحابه', W / 2, POR ? 150 : 110, .1, { size: POR ? 50 : 42, weight: 700, fill: TEAL });
    quoteCard(p, m('a'), 'قَالَ الوَلَد', ['«هَؤُلَاءِ أَصْدِقَائِي».'], TEAL, POR ? 280 : 200);
    if (POR) {
      pic(p, 'img/kids.webp', W / 2, 1010, 470, m('b'));
      pill(p, 'قريب مني = هَؤُلَاءِ', W / 2, 1340, m('b') + .4, { size: 36, bg: '#E6F2F6', stroke: TEAL });
    } else {
      pic(p, 'img/kids.webp', W / 2, 640, 320, m('b'));
    }
  }],

  ['far', 'بعيد', (m) => {
    const p = panel(0);
    txt(p, 'وفي ناحية تانية', W / 2, POR ? 150 : 110, .1, { size: POR ? 46 : 40, weight: 700, fill: CLAY });
    quoteCard(p, m('a'), 'قَالَ الوَلَد', ['«أُولَئِكَ أَصْدِقَاءُ أَخِي».'], CLAY, POR ? 280 : 200);
    if (POR) {
      pic(p, 'img/kids.webp', W / 2, 1010, 470, m('b'));
      pill(p, 'بعيد عني = أُولَئِكَ', W / 2, 1340, m('c'), { size: 36, bg: '#FBEAE4', stroke: CLAY });
    } else {
      pic(p, 'img/kids.webp', W / 2, 640, 320, m('b'));
    }
  }],

  ['rule', 'القاعدة', (m) => {
    const p = panel(0);
    txt(p, 'القاعدة', W / 2, POR ? 150 : 110, .1, { size: POR ? 50 : 42, weight: 700, fill: GOLD });
    ruleCard(p, m('b'), 'هَؤُلَاءِ', 'للجمع العاقل القريب (الناس القريبين)', TEAL, POR ? 320 : 200);
    ruleCard(p, m('c'), 'أُولَئِكَ', 'للجمع العاقل البعيد (الناس البعيدين)', CLAY, POR ? 570 : 420);
    if (POR) pill(p, 'الاتنين للإنسان بس', W / 2, 900, m('c') + 1.2, { size: 38, bg: '#FFF3D6', stroke: GOLD });
    else pill(p, 'الاتنين للإنسان بس', W / 2, 650, m('c') + 1.2, { size: 36, bg: '#FFF3D6', stroke: GOLD });
  }],

  ['act1', 'نشاط ١', (m) => {
    const p = panel(0);
    txt(p, 'نشاط ١', W / 2, POR ? 150 : 110, .1, { size: POR ? 46 : 40, weight: 700, fill: GREEN });
    quoteCard(p, m('b'), 'مِنَ الكِتَاب', ['«............ أُمَّهَاتٌ».', 'قريبين مننا'], GREEN, POR ? 290 : 200);
    if (POR) {
      pic(p, 'img/moms2.webp', W / 2, 1020, 470, m('b') + .5);
      pill(p, 'هَؤُلَاءِ أُمَّهَاتٌ', W / 2, 1360, m('c'), { size: 40, bg: '#E8F5EF', stroke: GREEN });
    } else {
      pic(p, 'img/moms2.webp', W / 2 - 320, 620, 320, m('b') + .5);
      pill(p, 'هَؤُلَاءِ أُمَّهَاتٌ', W / 2 + 320, 620, m('c'), { size: 38, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['act2', 'نشاط ١ تاني', (m) => {
    const p = panel(0);
    txt(p, 'نشاط ١', W / 2, POR ? 150 : 110, .1, { size: POR ? 46 : 40, weight: 700, fill: CLAY });
    quoteCard(p, m('a'), 'مِنَ الكِتَاب', ['«............ مُسَافِرُونَ».', 'بعيدين عننا'], CLAY, POR ? 290 : 200);
    if (POR) {
      pic(p, 'img/travelers.webp', W / 2, 1010, 470, m('b'));
      pill(p, 'أُولَئِكَ مُسَافِرُونَ', W / 2, 1360, m('b') + .5, { size: 40, bg: '#FBEAE4', stroke: CLAY });
    } else {
      pic(p, 'img/travelers.webp', W / 2 - 320, 620, 320, m('b'));
      pill(p, 'أُولَئِكَ مُسَافِرُونَ', W / 2 + 320, 620, m('b') + .5, { size: 38, bg: '#FBEAE4', stroke: CLAY });
    }
  }],

  ['remember', 'تذكّر', (m) => {
    const p = panel(0);
    txt(p, 'تَذَكَّر', W / 2, POR ? 160 : 115, .1, { size: POR ? 52 : 44, weight: 700, fill: GOLD });
    const rows = [['هَذَا', 'قريب · مفرد مذكر', TEAL], ['هَذِهِ', 'قريب · مفرد مؤنث', TEAL], ['ذَلِكَ', 'بعيد · مفرد مذكر', CLAY], ['تِلْكَ', 'بعيد · مفرد مؤنث', CLAY]];
    rows.forEach(([w, d, color], i) => {
      const y = POR ? 420 + i * 210 : 300 + i * 120;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 60 : 430, rw = POR ? 250 : 220;
      mk('rect', { x: rx, y: y - (POR ? 56 : 42), width: rw, height: POR ? 96 : 70, rx: 20, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 40 : 32, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 30 : 24), y: y + (POR ? 4 : 2), size: POR ? 32 : 27, fill: INK, weight: 600, anchor: 'start' });
      const mark = i < 2 ? m('b') : m('c');
      tw(g, { o: 1, x: 0 }, mark + (i % 2) * .25, .6);
    });
  }],

  ['trap', 'الفخ', (m) => {
    const p = panel(0);
    txt(p, 'خد بالك', W / 2, POR ? 150 : 110, .1, { size: POR ? 50 : 42, weight: 700, fill: CLAY });
    quoteCard(p, m('b'), 'مِنَ الكِتَاب', ['«طَائِرَةٌ تَطِيرُ بَعِيدًا فِي السَّمَاءِ».'], CLAY, POR ? 280 : 200);
    if (POR) {
      pic(p, 'img/plane.webp', W / 2, 960, 430, m('b') + .5);
      pill(p, 'مش أولئك.. الطيارة مش إنسان', W / 2, 1290, m('c'), { size: 34, bg: '#FFF3D6', stroke: GOLD });
      pill(p, 'تِلْكَ طَائِرَةٌ', W / 2, 1400, m('d'), { size: 40, bg: '#E8F5EF', stroke: GREEN });
    } else {
      pic(p, 'img/plane.webp', W / 2 - 330, 630, 320, m('b') + .5);
      pill(p, 'مش أولئك.. الطيارة مش إنسان', W / 2 + 260, 560, m('c'), { size: 32, bg: '#FFF3D6', stroke: GOLD });
      pill(p, 'تِلْكَ طَائِرَةٌ', W / 2 + 260, 660, m('d'), { size: 38, bg: '#E8F5EF', stroke: GREEN });
    }
  }],

  ['trap2', 'النجم', (m) => {
    const p = panel(0);
    txt(p, 'نفس الحكاية', W / 2, POR ? 150 : 110, .1, { size: POR ? 46 : 40, weight: 700, fill: TEAL });
    quoteCard(p, m('b'), 'مِنَ الكِتَاب', ['«النَّجْمُ الْبَعِيدُ لَامِعٌ».'], TEAL, POR ? 280 : 200);
    if (POR) {
      pic(p, 'img/star.webp', W / 2, 980, 430, m('b') + .5);
      pill(p, 'ذَلِكَ النَّجْمُ', W / 2, 1340, m('c'), { size: 40, bg: '#E6F2F6', stroke: TEAL });
    } else {
      pic(p, 'img/star.webp', W / 2 - 320, 620, 300, m('b') + .5);
      pill(p, 'ذَلِكَ النَّجْمُ', W / 2 + 300, 620, m('c'), { size: 38, bg: '#E6F2F6', stroke: TEAL });
    }
  }],

  ['q1', 'سؤال', () => { const p = panel(0); txt(p, 'تحقّق سريع', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'is-1',
    prompt: ['إمتى بنقول «هَؤُلَاءِ»؟'],
    build: choice([['لِنَاسٍ قَرِيبِينَ مِنَّا'], ['لِنَاسٍ بَعِيدِينَ'], ['لِحَاجَةٍ وَاحِدَةٍ قَرِيبَةٍ']], 0,
      'هَؤُلَاءِ للجمع العاقل القريب.',
      [null, 'البعيد نقول عليه أُولَئِكَ.', 'الحاجة الواحدة القريبة نقول عليها هَذَا أَوْ هَذِهِ.']),
  }], done) }],

  ['q2', 'سؤال تاني', () => { const p = panel(0); txt(p, 'سؤال تاني', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'is-2',
    prompt: ['وإمتى بنقول «أُولَئِكَ»؟'],
    build: choice([['لِنَاسٍ بَعِيدِينَ'], ['لِنَاسٍ قَرِيبِينَ'], ['لِطَائِرَةٍ بَعِيدَةٍ']], 0,
      'أُولَئِكَ للجمع العاقل البعيد.',
      [null, 'القريب نقول عليه هَؤُلَاءِ.', 'الطائرة مش إنسان، فنقول عليها تِلْكَ.']),
  }], done) }],

  ['q3', 'سؤال تالت', () => { const p = panel(0); txt(p, 'سؤال تالت', W / 2, POR ? 420 : 300, .2, { size: POR ? 46 : 38, fill: '#6B7770' }); }, { ask: done => quiz(BAND, [{
    id: 'is-3',
    prompt: ['الطائرة البعيدة.. نقول عليها إيه؟'],
    build: choice([['تِلْكَ'], ['أُولَئِكَ'], ['هَؤُلَاءِ']], 0,
      'تِلْكَ للبعيد غير العاقل، والطائرة مش إنسان.',
      [null, 'أُولَئِكَ للإنسان البعيد بس.', 'هَؤُلَاءِ للإنسان القريب.']),
  }], done) }],

  ['wrap', 'الخلاصة', (m) => {
    const p = panel(0);
    const rows = [['هَؤُلَاءِ', 'ناس قريبين', 'b', TEAL], ['أُولَئِكَ', 'ناس بعيدين', 'c', CLAY], ['تِلْكَ / ذَلِكَ', 'بعيد مش إنسان', 'd', GREEN]];
    rows.forEach(([w, d, mark, color], i) => {
      const y = POR ? 360 + i * 250 : 230 + i * 145;
      const g = G(p, { o: 0, x: -16 });
      const rx = POR ? 50 : 300, rw = POR ? 320 : 280;
      mk('rect', { x: rx, y: y - (POR ? 62 : 46), width: rw, height: POR ? 106 : 78, rx: 22, fill: color }, g);
      T(g, w, { x: rx + rw / 2, y: y + (POR ? 4 : 2), size: POR ? 34 : 28, fill: '#fff', weight: 700, anchor: 'middle' });
      T(g, d, { x: rx + rw + (POR ? 34 : 28), y: y + (POR ? 4 : 2), size: POR ? 34 : 28, fill: INK, weight: 600, anchor: 'start' });
      tw(g, { o: 1, x: 0 }, m(mark), .6);
    });
    txt(p, 'جرّب التمارين الآن', W / 2, POR ? 1330 : 780, m('d') + 1.2, { size: POR ? 38 : 32, fill: '#6B7770' });
  }],

  ['final1', 'تمارين الدرس', () => { panel(0); }, { ask: done => quiz(SCREEN, [
    {
      id: 'is-p1',
      prompt: ['«............ التَّلَامِيذُ الَّذِينَ بِجَانِبِي».'],
      build: choice([['هَؤُلَاءِ'], ['أُولَئِكَ'], ['تِلْكَ']], 0, 'التلاميذ قريبين مني، فبنقول هَؤُلَاءِ.', [null, 'أُولَئِكَ للبعيد.', 'تِلْكَ للمفرد غير العاقل.']),
    },
    {
      id: 'is-p2',
      prompt: ['«............ مُتَسَلِّقُونَ فَوْقَ قِمَّةِ الْجَبَلِ».'],
      build: choice([['أُولَئِكَ'], ['هَؤُلَاءِ'], ['هَذَا']], 0, 'المتسلقون بعيدين فوق الجبل، فبنقول أُولَئِكَ.', [null, 'هَؤُلَاءِ للقريب.', 'هَذَا للمفرد.']),
    },
    {
      id: 'is-p3',
      prompt: ['«............ النَّجْمُ الْبَعِيدُ لَامِعٌ».'],
      build: choice([['ذَلِكَ'], ['هَؤُلَاءِ'], ['أُولَئِكَ']], 0, 'النجم مفرد غير عاقل وبعيد، فبنقول ذَلِكَ.', [null, 'هَؤُلَاءِ للجمع القريب.', 'أُولَئِكَ للجمع العاقل.']),
    },
  ], done, 'تمارين الدرس') }],

  ['finish', 'خلصت', () => { panel(0); }, { ask: finishCard }],
].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));

boot();
