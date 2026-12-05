/* Worked figures use the exact measurements and outcomes from their examples. */
const figureForWorkedExample = {
  fractions: {
    'Simplify $[[18|24]]$': { kind: 'bars', rows: [{ n: 24, k: 18, label: '18/24' }, { n: 4, k: 3, label: '3/4' }],
      caption: T('Bundle the 24 equal pieces into four groups of six. The 18 shaded pieces fill exactly three groups.',
        'جمّع القطع الأربع والعشرين في أربع مجموعات من ست قطع. تملأ القطع المظلّلة الثماني عشرة ثلاث مجموعات بالضبط.') },
    'Which is larger, $[[2|3]]$ or $[[3|5]]$?': { kind: 'bars', rows: [{ n: 15, k: 10, label: '10/15' }, { n: 15, k: 9, label: '9/15' }],
      caption: T('Both bars are cut into fifteenths. The first covers 10 equal pieces, and the second covers 9.',
        'يُقسّم الشريطان إلى خمسة عشر جزءاً متساوياً. يغطّي الأول ١٠ أجزاء، ويغطّي الثاني ٩.') },
    'Half a recipe that needs 2⅓ cups of flour': { kind: 'pies', items: [{ n: 6, k: 6, label: '1' }, { n: 6, k: 1, label: '1/6' }],
      caption: T('Halving seven thirds gives seven sixths. Six sixths fill one cup, with one sixth left.',
        'نصف سبعة أثلاث يساوي سبعة أسداس. تملأ ستة أسداس كوباً كاملاً، ويتبقّى سدس كوب.') }
  },
  percentages: {
    '30% off a 60 book': { kind: 'barmodel', total: 60, parts: 10, shade: 7, partLabel: '6',
      totalLabel: T('Original price: 60', 'السعر الأصلي: ٦٠'),
      shadeLabel: T('You pay 42', 'تدفع ٤٢'),
      caption: T('The ten segments are worth 6 each. Remove three segments for the discount and pay for the remaining seven.',
        'قيمة كل جزء من الأجزاء العشرة ٦. احذف ثلاثة أجزاء للخصم، وادفع ثمن الأجزاء السبعة الباقية.') },
    'Percentage change from 40 to 50': { kind: 'chart', max: 50, items: [
      { label: T('Original', 'الأصلي'), value: 40 }, { label: T('New', 'الجديد'), value: 50 }],
      caption: T('The extra 10 is one quarter of the original 40. The increase is 25%.',
        'الزيادة ١٠ تساوي ربع القيمة الأصلية ٤٠. أي أن الزيادة ٢٥٪.') }
  },
  'pythagorean-theorem': {
    'A ladder against a wall': { kind: 'worked-right-triangle', run: 3, rise: 4, diagonal: '5 m', unit: ' m', object: 'ladder',
      caption: T('The foot is 3 m from the wall. The 5 m ladder forms the sloping side, so the vertical reach is 4 m.',
        'تبعد قاعدة السلّم ٣ أمتار عن الجدار. يشكّل السلّم الذي طوله ٥ أمتار الضلع المائل، فيصل إلى ارتفاع ٤ أمتار.') },
    'Distance between two points': { kind: 'worked-right-triangle', run: 6, rise: 8, diagonal: '10',
      caption: T('Move six units right and eight units up. The direct segment is the hypotenuse of length ten.',
        'تحرّك ست وحدات يميناً وثماني وحدات إلى الأعلى. القطعة المستقيمة بين النقطتين هي الوتر وطولها عشرة.') }
  },
  'quadratic-functions': {
    'A ball thrown upward': { kind: 'fn', xr: [0, 4], yr: [0, 24], xstep: 1, ystep: 5,
      curves: [{ f: '20*x - 5*x*x' }], points: [{ x: 2, y: 20, label: '(2, 20)' }, { x: 4, y: 0, label: '(4, 0)', dx: -42 }],
      caption: T('The ball reaches 20 m at 2 s, then lands at 4 s. The two parts of the parabola mirror each other about t = 2.',
        'تصل الكرة إلى ارتفاع ٢٠ متراً في ثانيتين، ثم تهبط عند ٤ ثوانٍ. يتناظر جزآ القطع المكافئ حول الزمن ٢.') }
  },
  probability: {
    'Two dice: the sum is 7': { kind: 'dice-sum',
      caption: T('Rows show the first die and columns the second. Six of the 36 cells sum to seven.',
        'تمثّل الصفوف حجر النرد الأول، وتمثّل الأعمدة الثاني. مجموع ستٍّ من الخلايا الـ٣٦ يساوي سبعة.') },
    'At least one head in two tosses': { kind: 'array', rows: 2, cols: 2, mark: 3,
      label: T('HH · HT · TH · TT', 'وجه–وجه، وجه–ظهر، ظهر–وجه، ظهر–ظهر'),
      caption: T('The four equally likely pairs are HH, HT, TH and TT. Only TT has no heads, leaving three successful outcomes.',
        'النواتج الأربعة متساوية الاحتمال: وجه–وجه، وجه–ظهر، ظهر–وجه، ظهر–ظهر. وحده الناتج الأخير لا يتضمّن وجهاً، فتبقى ثلاثة نواتج مطلوبة.') }
  },
  'place-value': {
    'Write 5,208 in expanded form': { kind: 'real-world-scene', panels: [
      scenePanel('▦', 'Thousands', 'الآلاف', '5 × 1000'), scenePanel('▣', 'Hundreds', 'المئات', '2 × 100'),
      scenePanel('▯', 'Tens', 'العشرات', '0 × 10'), scenePanel('●', 'Ones', 'الآحاد', '8 × 1')],
      caption: T('Each digit counts groups of its own size. The zero holds the tens place in 5,208.',
        'يعدّ كل رقم مجموعات بحجم منزلته. يحفظ الصفر منزلة العشرات في ٥٢٠٨.') }
  },
  'prime-numbers': {
    'Factor 84 into primes': { kind: 'factor-tree',
      caption: T('Each fork splits one number into two factors. Stop at the leaves 2, 2, 3 and 7 because they are prime.',
        'يقسم كل تفرّع عدداً إلى عاملين. نتوقّف عند الأطراف ٢، ٢، ٣، ٧ لأنها أعداد أولية.') }
  },
  'angles-triangles': {
    'Find the missing angle': { kind: 'angle-partition',
      caption: T('The full bar stands for a straight angle. One triangle angle takes 47° of it, leaving 133°. Take away the given 68° from that remainder to find 65°.',
        'يمثّل الشريط الكامل زاوية مستقيمة. تشغل إحدى زوايا المثلث ٤٧°، فيتبقّى ١٣٣°. اطرح الزاوية المعطاة ٦٨° من الباقي لتحصل على ٦٥°.') }
  },
  circles: {
    'A circular garden of radius 5 m': { kind: 'garden-circle',
      caption: T('The radius crosses the grass from the centre to the edge. Use the filled region for grass area and the circular outline for fencing.',
        'يمتد نصف القطر عبر العشب من المركز إلى الحافة. تمثّل المنطقة الملوّنة مساحة العشب، وتمثّل الحافة الدائرية طول السياج.') }
  },
  'coordinate-geometry': {
    'From (1, 2) to (7, 10)': { kind: 'worked-right-triangle', run: 6, rise: 8, diagonal: '10',
      caption: T('The horizontal and vertical displacements are 6 and 8. The direct route is 10 units.',
        'الإزاحتان الأفقية والرأسية هما ٦ و٨. المسار المباشر طوله ١٠ وحدات.') }
  },
  'exponential-logarithmic': {
    'Grow 100 riyals in smaller steps': { kind: 'chart', max: 280, items: [
      { label: T('One step', 'دفعة واحدة'), value: 200 }, { label: T('Two steps', 'دفعتان'), value: 225 },
      { label: T('Continuous', 'نمو مستمر'), value: 271.83 }],
      caption: T('The final amounts use the same starting balance and yearly rate. Smaller, more frequent growth steps approach 100e.',
        'تنطلق المبالغ النهائية من الرصيد والمعدل السنوي نفسيهما. يقترب الناتج من 100e عندما تصبح دفعات النمو أصغر وأكثر تكراراً.') },
    'When is less than 30 mg left?': { kind: 'fn', xr: [0, 30], yr: [0, 420], xstep: 6, ystep: 100,
      curves: [{ f: '400 * 0.5**(x/6)' }, { f: '30', dash: true, color: '#e11d48', lx: 10, label: '30 mg' }],
      points: [{ x: 18, y: 50, label: '(18, 50)', dy: -20 }, { x: 24, y: 25, label: '(24, 25)', dy: 17 }],
      caption: T('The decay curve crosses the 30 mg line between 18 and 24 hours, close to 22.4 hours.',
        'يقطع منحنى التناقص خطّ ٣٠ ملغ بين ١٨ و٢٤ ساعة، عند نحو ٢٢٫٤ ساعة.') }
  },
  'right-triangle-ratios': {
    'Height of a tree': { kind: 'worked-right-triangle', run: 20, rise: 14, diagonal: T('Line of sight', 'خط النظر'), unit: ' m', object: 'tree',
      caption: T('The 20 m base is horizontal. The 14 m side runs from eye level to the top of the tree.',
        'القاعدة البالغة ٢٠ متراً أفقية. ويمتد الضلع البالغ ١٤ متراً من مستوى العين إلى قمة الشجرة.') }
  },
  'sequences-recursion': {
    'Find the 6th geometric term': { kind: 'chart', max: 64, items: [2, 4, 8, 16, 32, 64].map((value, i) => ({ label: String(i + 1), value })),
      caption: T('Each bar is double the preceding one. There are five doublings between term 1 and term 6.',
        'كل عمود ضعف العمود السابق. بين الحد الأول والحد السادس خمس مضاعفات.') }
  },
  vectors: {
    'A boat crossing a river': { kind: 'worked-right-triangle', run: 3, rise: 4, diagonal: '5 m/s', unit: ' m/s',
      caption: T('A downstream velocity of 3 m/s and an across-river velocity of 4 m/s give a diagonal velocity of 5 m/s.',
        'تتجمع سرعة ٣ م/ث مع التيار وسرعة ٤ م/ث عبر النهر في سرعة قطرية مقدارها ٥ م/ث.') }
  },
  'ratio-proportion': {
    'Lemonade for a party: 21 cups of water': { kind: 'bars', rows: [{ n: 5, k: 2, label: '2 : 3' }, { n: 35, k: 14, label: '14 : 21' }],
      caption: T('Multiply both amounts by seven. The shaded share stays two fifths of the whole pitcher.',
        'اضرب الكميتين في سبعة. يبقى الجزء المظلّل خُمسَي الإبريق كله.') },
    'Direct proportion: buying oranges': { kind: 'fn', xr: [0, 6], yr: [0, 36], xstep: 1, ystep: 6,
      curves: [{ f: '6*x' }], points: [{ x: 3, y: 18, label: '(3, 18)' }, { x: 5, y: 30, label: '(5, 30)' }],
      caption: T('The horizontal axis measures kilograms and the vertical axis measures riyals. Adding one kilogram adds six riyals.',
        'يقيس المحور الأفقي الكيلوغرامات، والرأسي الريالات. كل كيلوغرام إضافي يزيد السعر ستة ريالات.') },
    'Inverse proportion: speed and travel time': { kind: 'chart', max: 4, items: [{ label: '60 km/h', value: 4, text: '4 h' }, { label: '80 km/h', value: 3, text: '3 h' }],
      caption: T('Both trips are 240 km. The faster trip has the shorter time bar.',
        'طول الرحلتين ٢٤٠ كم. شريط الزمن أقصر للرحلة ذات السرعة الأكبر.') }
  },
  'absolute-value': {
    'Temperature change': { kind: 'numberline', min: -5, max: 10, step: 1,
      jumps: [{ from: -4, to: 9, label: '+13 °C' }], points: [{ v: -4, label: '−4' }, { v: 9, label: '9' }],
      caption: T('From −4 to 0 is four degrees, and from 0 to 9 is nine more. The total change is thirteen degrees.',
        'من −٤ إلى الصفر أربع درجات، ومن الصفر إلى ٩ تسع درجات أخرى. التغيّر الكلي ثلاث عشرة درجة.') }
  },
  'multiplication-division': {
    'What does a remainder mean?': { kind: 'array', rows: 5, cols: 5, count: 23, mark: 20,
      caption: T('Four full rows use 20 items. The fifth row holds the three items left over, with two spaces empty.',
        'تستهلك أربعة صفوف ممتلئة ٢٠ قطعة. ويحتوي الصف الخامس على القطع الثلاث المتبقية، ويظل موضعان فارغين.') }
  },
  'two-way-tables': {
    'Same numerator, different groups': { kind: 'bars', rows: [{ n: 40, k: 12, label: '12/40' }, { n: 20, k: 12, label: '12/20' }],
      caption: T('The 12 sketchers are the same people in both bars. Their share is larger when the denominator is only the 20 morning visitors.',
        'أصحاب الرسم الاثنا عشر هم الأشخاص أنفسهم في الشريطين. وتكبر نسبتهم عندما يقتصر المقام على عشرين زائراً صباحياً.') }
  },
  'piecewise-functions': {
    'Check the boundary first': { kind: 'fn', xr: [0, 4], yr: [0, 12], xstep: 1, ystep: 2,
      curves: [{ f: 'x>0 && x<=2 ? 6 : NaN' }, { f: 'x>2 ? 10 : NaN', color: '#0d9488' }],
      points: [{ x: 0, y: 6, open: true }, { x: 2, y: 6, label: '(2, 6)' },
        { x: 2, y: 10, open: true, color: '#0d9488' }, { x: 2.1, y: 10, label: '(2.1, 10)', dx: 14 }],
      caption: T('Exactly 2 hours uses the lower price. Just beyond 2 hours, the booking jumps to the higher price.',
        'الحجز لساعتين بالضبط له السعر الأدنى. وبعد تجاوز الساعتين مباشرة ينتقل الحجز إلى السعر الأعلى.') }
  }
};

/* These already have a figure that demonstrates the same example. */
const workedExamplesWithFigures = new Set([
  'A loan, a profit, and two negative numbers', 'Find 25% of 80 with a bar', 'Up 50%, then down 50%',
  'Similarity: enlarge a triangle', 'Congruence: flip a triangle',
  'Rectangle: 4 cm by 3 cm', 'Square: 3 cm on every side', 'Right triangle: half the rectangle',
  'Positive slope: right 3, up 4', 'Negative slope: right 3, down 4',
  'Zero slope: right 3, stay at the same height', 'Undefined slope: up 4, no horizontal change',
  'Four ways to summarise the same data', 'Can two baskets hold equal shares?',
  'The round-trip trap', 'Tangent: how tall is the building?', 'Downloading the 4 GB film at 100 Mbps',
  'Compare two sensor measurements', 'Read roots from the factors',
  'Same excluded input, different graphs', 'Eight reading times'
]);

function addWorkedExampleFigures() {
  for (const { slug, blocks } of LESSONS) {
    const figures = figureForWorkedExample[slug] || {};
    for (let i = blocks.length - 1; i >= 0; i--) {
      const block = blocks[i];
      if (block.t !== 'example' || block.figure) continue;
      const title = block.title.en;
      if (Object.hasOwn(figures, title)) {
        blocks.splice(i + 1, 0, { t: 'visual', ...figures[title] });
      } else if (!(workedExamplesWithFigures.has(title) && blocks[i + 1]?.t === 'visual')) {
        block.stepDiagram = true;
      }
    }
  }
}

function vWorkedRightTriangle(b, P) {
  const scale = 168 / Math.max(b.run, b.rise);
  const x = 178, base = 200, right = x + b.run * scale, top = base - b.rise * scale;
  const phase = vPhase(P, .18, .9);
  const line = (d, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="4"
    pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1 - phase}"/>`;
  let svg = `<path d="M${x} ${base} H${right} V${top} Z" fill="var(--soft)"/>
    <path d="M${right - 13} ${base} v-13 h13" stroke="var(--ink)" fill="none"/>` +
    line(`M${x} ${base} H${right} V${top}`, 'var(--primary-text)') +
    line(`M${x} ${base} L${right} ${top}`, 'var(--predict-ink)') +
    vText((x + right) / 2, base + 26, b.run + (b.unit || ''), 'var(--ink)', 21) +
    vText(right + 15, (top + base) / 2, b.rise + (b.unit || ''), 'var(--ink)', 21, 'start') +
    vText((x + right) / 2 - 12, (top + base) / 2 - 15, b.diagonal, 'var(--predict-ink)', 21, 'end');
  if (b.object === 'ladder') {
    for (let rung = 1; rung < 8; rung++) {
      const cx = x + (right - x) * rung / 8, cy = base - (base - top) * rung / 8;
      svg += `<path d="M${cx - 5} ${cy - 5} l10 10" stroke="#b48052" stroke-width="4" opacity="${phase}"/>`;
    }
  }
  if (b.object === 'tree') {
    svg += `<path d="M${right + 88} ${base} V${top + 8}" stroke="#845733" stroke-width="8"/>
      <ellipse cx="${right + 88}" cy="${top + 6}" rx="28" ry="23" fill="#51935b"/>`;
  }
  return { h: 240, svg };
}

function vDiceSum(P) {
  const size = 36, left = 202, top = 42;
  let svg = '';
  for (let i = 0; i < 6; i++) {
    svg += vText(left + i * size + 18, 32, i + 1, 'var(--muted)', 15) +
      vText(left - 13, top + i * size + 23, i + 1, 'var(--muted)', 15);
    for (let j = 0; j < 6; j++) {
      const x = left + j * size, y = top + i * size, hit = i + j === 5;
      svg += `<rect x="${x}" y="${y}" width="33" height="33" rx="5" fill="${hit ? 'var(--predict-bg)' : 'var(--card)'}"
        stroke="${hit ? 'var(--predict-ink)' : 'var(--line)'}" opacity="${hit ? vPhase(P, i * .11, i * .11 + .35) : 1}"/>` +
        vText(x + 16, y + 22, i + j + 2, hit ? 'var(--predict-ink)' : 'var(--ink)', 15);
    }
  }
  return { h: 267, svg };
}

function vFactorTree(P) {
  const nodes = [[300, 25, 84], [220, 76, 2], [385, 76, 42], [301, 128, 2], [467, 128, 21], [406, 180, 3], [523, 180, 7]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6]];
  let svg = edges.map(([from, to]) => {
    const [x1, y1] = nodes[from], [x2, y2] = nodes[to];
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--muted)" stroke-width="3" opacity="${vPhase(P, to * .08, to * .08 + .3)}"/>`;
  }).join('');
  const factors = new Set([1, 3, 5, 6]);
  svg += nodes.map(([x, y, n], i) =>
    `<g opacity="${vPhase(P, i * .08, i * .08 + .34)}"><circle cx="${x}" cy="${y}" r="17"
      fill="${factors.has(i) ? 'var(--predict-bg)' : 'var(--card)'}" stroke="var(--primary-text)" stroke-width="2"/>` +
    vText(x, y + 6, n, 'var(--ink)', 17) + '</g>').join('');
  return { h: 211, svg };
}

function vGardenCircle(P) {
  const phase = vPhase(P, .32, .96);
  const svg = `<circle cx="250" cy="102" r="72" fill="#6fac63" fill-opacity="${.38 * P}"/>
    <circle cx="250" cy="102" r="72" fill="none" pathLength="100" stroke-dasharray="100 100"
      stroke-dashoffset="${100 * (1 - phase)}" stroke="var(--predict-ink)" stroke-width="5"/>
    <path d="M250 102 H322" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="250" cy="102" r="4" fill="var(--ink)"/>` +
    vText(284, 94, '5 m', 'var(--ink)', 18) +
    vText(471, 83, T('Fence ≈ 31.4 m', 'السياج ≈ ٣١٫٤ م'), 'var(--predict-ink)', 19) +
    vText(471, 126, T('Grass ≈ 78.5 m²', 'العشب ≈ ٧٨٫٥ م²'), 'var(--ink)', 19);
  return { h: 202, svg };
}

function vAnglePartition(P) {
  const angles = [47, 68, 65], colors = ['#5451b1', '#137a73', '#ad4975'];
  let x = 50;
  let svg = vText(320, 28, '180°', 'var(--ink)', 25) +
    '<path d="M50 46 v-8 H590 v8" fill="none" stroke="var(--ink)" stroke-width="2"/>';
  angles.forEach((angle, i) => {
    const width = angle * 3, visible = vPhase(P, .04 + i * .2, .32 + i * .2);
    svg += `<g opacity="${visible}"><rect x="${x}" y="55" width="${width}" height="48"
      fill="${colors[i]}" stroke="var(--card)" stroke-width="2"/>` + vText(x + width / 2, 86, angle + '°', '#fff', 22) + '</g>';
    x += width;
  });
  return { h: 120, svg };
}

function vLakeDistance() {
  const [cx, cy] = [103, 252], scale = 0.78;
  const [ax, ay] = ANG.P(cx, cy, 300 * scale, 50);
  const bx = cx + 400 * scale;
  const known = 'var(--ink)', unknown = 'var(--primary-text)';
  return { h: 310, svg: `
    <path d="M${ax} ${ay} C325 12 449 31 471 98 C491 157 460 219 ${bx} ${cy}
      C357 257 344 207 315 171 C288 137 264 116 ${ax} ${ay}Z"
      fill="#0ea5e9" fill-opacity=".16" stroke="#0284c7" stroke-width="2"/>
    <path d="M${ax} ${ay} L${cx} ${cy} H${bx}" fill="none" stroke="${known}" stroke-width="3"/>
    <path d="M${ax} ${ay} L${bx} ${cy}" fill="none" stroke="${unknown}" stroke-width="4" stroke-dasharray="9 5"/>
    <path d="${ANG.arc(cx, cy, 68, 0, 50)}" fill="none" stroke="var(--predict-ink)" stroke-width="3"/>
    <circle cx="${ax}" cy="${ay}" r="6" fill="${known}"/><circle cx="${bx}" cy="${cy}" r="6" fill="${known}"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="${known}"/>
    ${vText(ax - 19, ay - 9, 'A', known, 23)}
    ${vText(bx + 15, cy + 22, 'B', known, 23)}
    ${vText(cx - 15, cy + 22, 'C', known, 23)}
    ${vText(147, 162, T('300 m', '٣٠٠ م'), known, 24)}
    ${vText(260, 282, T('400 m', '٤٠٠ م'), known, 24)}
    ${vText(195, 225, '50°', 'var(--predict-ink)', 22)}
    ${vText(378, 132, 'AB = ?', unknown, 25)}
    ${vText(429, 91, T('Lake', 'البحيرة'), unknown, 24)}
  ` };
}
