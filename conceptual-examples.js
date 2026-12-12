/* Controls and diagrams for the worked examples in the lesson data. */
const exampleCopy = (en, ar) => L(T(en, ar));
const exampleButton = (action, label, value = '') =>
  `<button class="btn outline" type="button" data-act="${action}" data-v="${value}">${esc(label)}</button>`;
const exampleControls = (...buttons) => `<div class="wctl concept-example-controls">${buttons.join('')}</div>`;
const exampleChoices = (name, choices, current) =>
  exampleControls(seg(name, choices.map(([value, label]) => [value, esc(label)]), current));
const exampleSlider = (state, key, label, min, max, step = 1) =>
  slider(key, esc(label), min, max, step, state[key]);
const exampleInk = 'var(--ink)', exampleBlue = 'var(--primary-text)', exampleGreen = '#0d9488';
const exampleLabel = (x, y, label, size = 19, color = exampleInk) => vText(x, y, label, color, size);
const examplePath = (d, stroke = exampleInk, extra = '') =>
  `<path d="${d}" stroke="${stroke}" stroke-width="3" fill="none" ${extra}/>`;
const exampleDot = (x, y, fill = exampleBlue, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const exampleBox = (x, y, w, h, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

function registerExample(name, title, prompt, config) {
  I18N.en[name + '.title'] = title.en;
  I18N.ar[name + '.title'] = title.ar;
  I18N.en[name + '.predict'] = prompt.en;
  I18N.ar[name + '.predict'] = prompt.ar;
  const diagram = `<svg viewBox="0 0 640 ${config.height || 250}" role="img" data-example-diagram></svg>`;
  const result = '<div class="steps" aria-live="polite" data-example-result></div>';
  WIDGETS[name] = {
    title: name + '.title', predict: name + '.predict', defaults: config.defaults,
    build: st => `${diagram}${config.controls(st)}${result}`,
    act: config.act,
    draw(el, st) {
      const { picture, explanation } = config.draw(el, st);
      const svg = el.querySelector('[data-example-diagram]');
      svg.innerHTML = picture;
      svg.setAttribute('aria-label', L(title));
      const panel = el.querySelector('[data-example-result]');
      const html = rich(explanation);
      if (panel.innerHTML !== html) panel.innerHTML = html;
    }
  };
}

registerExample('openingTrigTriangle', T('Change the size of a right triangle', 'غيّر حجم المثلث القائم'),
  T('Do the side ratios change when the triangle grows?', 'هل تتغيّر نسب الأضلاع عند تكبير المثلث؟'), {
  defaults: { factor: 1 }, height: 340,
  controls: st => exampleSlider(st, 'factor', exampleCopy('Scale factor', 'عامل التكبير'), 0.5, 2, 0.25),
  draw(el, { factor }) {
    const [diagram, result] = CEX['right-triangle-ratios'].draw([factor]);
    setOut(el, 'factor', fmt(factor));
    return { picture: `<g transform="scale(2)">${diagram}</g>`, explanation: `$${result}$` };
  }
});

registerExample('discoverPi', T('Resize a circle and discover π', 'كبّر الدائرة وصغّرها واكتشف π'),
  T('If you double the radius, does the ratio of circumference to diameter change?',
    'إذا ضاعفت نصف القطر، فهل تتغيّر نسبة المحيط إلى القطر؟'), {
  defaults: { radius: 4, lastRadius: 4, previousRadius: null, revealed: false }, height: 485,
  controls: st => exampleSlider(st, 'radius', exampleCopy('Radius (cm)', 'نصف القطر (سم)'), 1, 8) +
    exampleControls(exampleButton('reveal', exampleCopy('Show both ratios', 'أظهر النسبتين'))),
  act(action, value, st) {
    if (action === 'reveal') st.revealed = !st.revealed;
  },
  draw(el, st) {
    const { radius, revealed } = st;
    if (radius !== st.lastRadius) {
      st.previousRadius = st.lastRadius;
      st.lastRadius = radius;
    }
    const r = radius * 18;
    const diameter = 2 * radius;
    const circumference = Math.PI * diameter;
    const middle = 320, cy = 158;
    const start = 65, diameterPixels = diameter * 10;
    const end = start + circumference * 10;
    const threeDiameters = start + 3 * diameterPixels;
    setOut(el, 'radius', `${fmt(radius)} ${exampleCopy('cm', 'سم')}`);
    let picture = `<circle cx="${middle}" cy="${cy}" r="${r}" fill="none" stroke="${exampleInk}" stroke-width="3"/>` +
      examplePath(`M${middle - r} ${cy} H${middle + r}`, exampleBlue) +
      examplePath(`M${middle} ${cy} V${cy - r}`, exampleGreen) +
      exampleDot(middle, cy, exampleInk, 4) +
      exampleLabel(middle + 182, cy - r / 2, exampleCopy('Radius', 'نصف القطر'), 23, exampleGreen) +
      examplePath(`M${middle + 6} ${cy - r / 2 - 5} H${middle + 119}`, exampleGreen, 'stroke-dasharray="3 4"') +
      exampleLabel(middle, 333, exampleCopy('Circumference laid flat', 'المحيط بعد فرده'), 24) +
      exampleLabel(middle, 423, exampleCopy('One diameter', 'قطر واحد'), 24, exampleBlue) +
      examplePath(`M${start} 349 V466`, 'var(--muted)', 'stroke-dasharray="4 5"') +
      exampleBox(start, 444, diameterPixels, 12, exampleBlue);
    for (let i = 0; i < 3; i++) {
      picture += exampleBox(start + i * diameterPixels, 352, diameterPixels, 12, exampleInk);
      if (i > 0) {
        const x = start + i * diameterPixels;
        picture += examplePath(`M${x} 346 V371`, 'var(--card)');
      }
    }
    picture += exampleBox(threeDiameters, 352, end - threeDiameters, 12, exampleGreen);
    const length = circumference.toFixed(10);
    const remainder = (circumference - 3 * diameter).toFixed(8);
    const pi = Math.PI.toFixed(8);
    const tail = (Math.PI - 3).toFixed(8);
    const revealButton = el.querySelector('[data-act="reveal"]');
    revealButton.setAttribute('aria-pressed', String(revealed));
    revealButton.textContent = revealed ? exampleCopy('Hide the ratios', 'أخفِ النسبتين') :
      exampleCopy('Show both ratios', 'أظهر النسبتين');
    const measurements = exampleCopy(
      `**Diameter** $= ${diameter}$ cm · **Circumference** $≈ ${length}$ cm.`,
      `**القطر** $= ${diameter}$ سم · **المحيط** $≈ ${length}$ سم.`);
    let change = '';
    if (st.previousRadius !== null) {
      const delta = radius - st.previousRadius;
      const signed = value => value > 0 ? '+' + value : String(value);
      const diameterChange = signed(2 * delta);
      const circumferenceChange = signed(Number((2 * Math.PI * delta).toFixed(8)));
      change = exampleCopy(
        `**Change since the last step** ($r: ${st.previousRadius} → ${radius}$ cm). Diameter: $${diameterChange}$ cm. Circumference: $≈ ${circumferenceChange}$ cm.`,
        `**التغيّر عن الخطوة السابقة** ($r: ${st.previousRadius} → ${radius}$ سم). تغيّر القطر $${diameterChange}$ سم، وتغيّر المحيط $≈ ${circumferenceChange}$ سم.`);
    }
    const ratios = exampleCopy(
      `Three diameters add up to $${3 * diameter}$ cm. The green piece adds about $${remainder}$ cm.
**Circumference ÷ diameter** $≈ ${length} ÷ ${diameter} ≈ 3 + ${tail} = ${pi}$. Its exact value is π.
**Circumference ÷ radius** $= 2π ≈ ${(2 * Math.PI).toFixed(8)}$.`,
      `مجموع أطوال الأقطار الثلاثة $${3 * diameter}$ سم. ويضيف الجزء الأخضر نحو $${remainder}$ سم.
**المحيط ÷ القطر** $≈ ${length} ÷ ${diameter} ≈ 3 + ${tail} = ${pi}$. القيمة الدقيقة هي π.
**المحيط ÷ نصف القطر** $= 2π ≈ ${(2 * Math.PI).toFixed(8)}$.`);
    const prompt = exampleCopy('Compare the two lines from the dashed starting mark, then reveal the ratios.',
      'قارن الخطّين بدءًا من العلامة المتقطّعة، ثم أظهر النسبتين.');
    return { picture, explanation: [measurements, change, revealed ? ratios : prompt].filter(Boolean).join('\n') };
  }
});

registerExample('piPolygonBounds', T('Squeeze π between two polygons', 'احصر π بين مضلّعين'),
  T('What changes when you double the number of sides?', 'ماذا يتغيّر عندما تضاعف عدد الأضلاع؟'), {
  defaults: { sides: 6 }, height: 282,
  controls: st => exampleChoices('sides', [6, 12, 24, 48, 96].map(n => [n, fmt(n)]), st.sides),
  act(action, value, st) {
    if (action === 'sides') st.sides = +value;
  },
  draw(el, { sides }) {
    setSeg(el, 'sides', sides);
    const halfAngle = Math.PI / sides, radius = 84, cy = 126;
    const drawPolygon = (cx, vertexRadius, color, label) => {
      const points = Array.from({ length: sides }, (_, i) => {
        const angle = i * 2 * halfAngle - Math.PI / 2;
        return `${cx + vertexRadius * Math.cos(angle)},${cy + vertexRadius * Math.sin(angle)}`;
      }).join(' ');
      return `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${exampleInk}" stroke-width="2"/>` +
        `<polygon points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="6 4"/>` +
        exampleLabel(cx, 257, label, 25, color);
    };
    const picture = drawPolygon(165, radius, exampleBlue, exampleCopy('Inside', 'مضلّع داخلي')) +
      drawPolygon(475, radius / Math.cos(halfAngle), exampleGreen, exampleCopy('Outside', 'مضلّع خارجي'));
    const lower = (Math.floor(sides * Math.sin(halfAngle) * 1e6) / 1e6).toFixed(6);
    const upper = (Math.ceil(sides * Math.tan(halfAngle) * 1e6) / 1e6).toFixed(6);
    return { picture, explanation: exampleCopy(
      `With ${sides} sides and a circle of diameter 1, the perimeters give $${lower} < π < ${upper}$. The inside bound is rounded down and the outside bound is rounded up.`,
      `عند ${sides} ضلعًا ولدائرة قطرها ١، نحصل من المحيطين على $${lower} < π < ${upper}$. قرّبنا الحدّ الداخلي إلى الأسفل والخارجي إلى الأعلى.`) };
  }
});

registerExample('binaryConversion', T('Turn a decimal number into binary', 'حوّل عدداً عشرياً إلى الثنائي'),
  T('Increase the number by one. When does the next place turn on?', 'زد العدد واحداً. متى تصبح المنزلة التالية ١؟'), {
  defaults: { decimal: 13 }, height: 112,
  controls: st => exampleSlider(st, 'decimal', exampleCopy('Decimal number', 'العدد العشري'), 0, 63),
  draw(el, { decimal }) {
    const binary = decimal.toString(2);
    const digits = binary.padStart(6, '0');
    const weights = [32, 16, 8, 4, 2, 1];
    const picture = weights.map((weight, index) => {
      const x = 65 + index * 86;
      const active = digits[index] === '1';
      return exampleLabel(x + 36, 29, String(weight), 22) +
        exampleBox(x, 40, 72, 55, active ? '#0f766e' : 'none', 'rx="6" stroke="var(--muted)"') +
        exampleLabel(x + 36, 76, digits[index], 25, active ? '#fff' : exampleInk);
    }).join('');
    setOut(el, 'decimal', decimal);
    const divisions = [];
    let value = decimal;
    do {
      const quotient = Math.floor(value / 2);
      divisions.push(`$${value} = 2 × ${quotient} + ${value % 2}$`);
      value = quotient;
    } while (value > 0);
    const steps = divisions.join(exampleCopy(' → ', ' ← '));
    const sum = weights.filter((_, index) => digits[index] === '1').join(' + ') || '0';
    return { picture, explanation: exampleCopy(
      `**Read the remainders in reverse order.** In each step, the last number is the remainder. ${steps}. Reading from the last step to the first gives $(${binary})₂$. The highlighted places add to $${sum} = ${decimal}$. Extra zeros on the left keep all six places visible.`,
      `**اقرأ البواقي من الخطوة الأخيرة إلى الأولى.** آخر عدد في كل خطوة هو الباقي. ${steps}. بهذه القراءة نحصل على $(${binary})₂$. مجموع قيم المنازل الملوّنة هو $${sum} = ${decimal}$. الأصفار على يسار العدد تُبقي المنازل الست ظاهرة.`) };
  }
});

const numberSetCases = [
  ['0', 0, T('We include zero in the natural numbers here. It is also an integer, rational, real and complex.',
    'نضمّ الصفر هنا إلى الأعداد الطبيعية. وهو أيضاً عدد صحيح ونسبي وحقيقي ومركّب.')],
  ['−3', 1, T('Three steps below zero gives an integer. You can write it as −3/1, so it is also rational.',
    'ثلاث خطوات تحت الصفر تعطي عدداً صحيحاً. ويمكن كتابته −3/1، فهو أيضاً نسبي.')],
  ['½', 2, T('A half is a ratio of two integers. It falls between 0 and 1, so it is rational and outside the integers.',
    'النصف نسبة بين عددين صحيحين. يقع بين ٠ و١، فهو نسبي ويقع خارج مجموعة الأعداد الصحيحة.')],
  ['√2', 3, T('The diagonal of a unit square has length √2. It lies on the real number line and cannot be written as a fraction of integers.',
    'قطر المربّع الذي طول ضلعه ١ يساوي √2. يقع على خط الأعداد الحقيقية ولا يمكن كتابته في صورة كسر من عددين صحيحين.')],
  ['i', 4, T('Starting at 1, a quarter-turn counterclockwise on the complex plane reaches i. It lies off the real axis.',
    'إذا بدأنا من ١ وأدرنا النقطة ربع دورة عكس عقارب الساعة على المستوى المركّب وصلنا إلى i. وهي تقع خارج المحور الحقيقي.')]
];

registerExample('numberSetMap', T('Find a home for each number', 'أين يقع كل عدد؟'),
  T('Which boxes contain the number? Choose a number to check.', 'أي الأُطر تحتوي العدد؟ اختر عدداً للتحقّق.'), {
  defaults: { selected: 0 }, height: 322,
  controls: st => exampleChoices('pick', numberSetCases.map(([label], index) => [index, label]), st.selected),
  act(action, value, st) {
    if (action === 'pick') st.selected = +value;
  },
  draw(el, { selected }) {
    setSeg(el, 'pick', selected);
    const [label, region, description] = numberSetCases[selected];
    const sets = ['ℂ', 'ℝ', 'ℚ', 'ℤ', 'ℕ'];
    const positions = [[320, 260], [225, 207], [276, 154], [520, 207], [574, 76]];
    const picture = sets.map((name, index) => {
      const x = 26 + index * 35, y = 16 + index * 53;
      const includesNumber = index <= 4 - region;
      const color = includesNumber ? exampleBlue : 'var(--muted)';
      return exampleBox(x, y, 588 - index * 100, 292 - index * 61, 'none',
        `rx="9" stroke="${color}" stroke-width="${includesNumber ? 4 : 1}"`) +
        exampleLabel(x + 20, y + 28, name, 24, color);
    }).join('') + exampleLabel(...positions[region], label, 30);
    return { picture, explanation: L(description) };
  }
});


registerExample('scaleLadder', T('Zoom from a hair to Earth', 'كبّر المقياس من شعرة إلى الأرض'),
  T('How many tenfold steps separate the two scales?', 'كم خطوة عشرية تفصل بين المقياسين؟'), {
  defaults: { power: -4 },
  controls: st => exampleSlider(st, 'power', exampleCopy('Power of ten', 'قوة العدد عشرة'), -4, 7),
  draw(el, { power }) {
    setOut(el, 'power', power);
    const landmarks = {
      '-4': ['◜', T('Hair width', 'عرض شعرة')], '-3': ['🐜', T('Small ant', 'نملة صغيرة')],
      '-1': ['✋', T('Hand width', 'عرض اليد')], '1': ['🏠', T('House', 'منزل')],
      '4': ['🏙', T('City width', 'عرض مدينة')], '7': ['🌍', T('Earth diameter', 'قطر الأرض')]
    };
    const found = landmarks[power];
    const x = i => 32 + (i + 4) * 52;
    let picture = examplePath('M32 177 H604', 'var(--muted)') + examplePath(`M32 177 H${x(power)}`, exampleBlue);
    for (let i = -4; i <= 7; i++) {
      picture += exampleDot(x(i), 177, i <= power ? exampleBlue : 'var(--muted)', i === power ? 9 : 4) +
        exampleLabel(x(i), 211, String(i), 18);
    }
    picture += exampleLabel(320, 83, found?.[0] || '×10', 52, exampleBlue) +
      exampleLabel(320, 133, found ? L(found[1]) : exampleCopy('Between the pictured scales', 'بين المقاييس المرسومة'), 23);
    return { picture, explanation: exampleCopy(
      `${power + 4} tenfold steps from the starting scale. This scale is about $10^{${power}}$ m.`,
      `عدد الخطوات العشرية من البداية هو ${power + 4}. هذا المقياس نحو $10^{${power}}$ متر.`) };
  }
});

registerExample('factorTiles', T('Build the rectangle with algebra tiles', 'كوّن المستطيل ببطاقات الجبر'),
  T('Choose how many strips go on each side. Can all six unit squares fill the corner?', 'اختر عدد الأشرطة في كل جهة. هل تملأ المربّعات الستة الركن؟'), {
  defaults: { split: 1 }, height: 284,
  controls: st => exampleSlider(st, 'split', exampleCopy('Strips on the right', 'الأشرطة على اليمين'), 1, 4),
  draw(el, { split }) {
    const down = 5 - split, unit = 27, side = 100, x = 145, y = 49, slots = split * down;
    setOut(el, 'split', split);
    let picture = exampleBox(x, y, side, side, '#4338ca', 'rx="4"') +
      exampleLabel(x + side / 2, y + 60, 'x²', 27, '#fff');
    for (let i = 0; i < split; i++)
      picture += exampleBox(x + side + i * unit, y, unit - 2, side, '#0f766e') +
        exampleLabel(x + side + i * unit + 12, y + 59, 'x', 17, '#fff');
    for (let i = 0; i < down; i++)
      picture += exampleBox(x, y + side + i * unit, side, unit - 2, '#0f766e') +
        exampleLabel(x + side / 2, y + side + i * unit + 18, 'x', 17, '#fff');
    for (let i = 0; i < slots; i++) {
      picture += exampleBox(x + side + (i % split) * unit, y + side + Math.floor(i / split) * unit,
        unit - 2, unit - 2, i < 6 ? '#fbbf24' : 'none', 'stroke="var(--muted)" stroke-dasharray="3 2"');
    }
    for (let i = slots; i < 6; i++) picture += exampleBox(480 + (i - slots) * unit, 153, unit - 2, unit - 2, '#fbbf24');
    picture += exampleLabel(x + (side + split * unit) / 2, 30, 'x + ' + split, 22) +
      exampleLabel(84, 126, 'x + ' + down, 22);
    return { picture, explanation: slots === 6 ? exampleCopy(
      `The strips add to $5$ and the corner is $6$. The finished rectangle is $(x+${split})(x+${down})$.`,
      `مجموع الأشرطة $5$ ومساحة الركن $6$. المستطيل المكتمل هو $(x+${split})(x+${down})$.`) : exampleCopy(
      `This corner needs ${slots} squares. You have six. Try another split.`, `هذا الركن يحتاج ${slots} مربّعات ولدينا ٦. جرّب توزيعاً آخر.`) };
  }
});

registerExample('driveAsymptotes', T('Move along the travel-time graph', 'تحرّك على منحنى زمن الرحلة'),
  T('What happens near zero speed? Can higher speed make the time zero?', 'ماذا يحدث قرب سرعة الصفر؟ هل تجعل زيادة السرعة زمن الرحلة صفراً؟'), {
  defaults: { speed: 60 }, height: 292,
  controls: st => exampleSlider(st, 'speed', exampleCopy('Speed (km/h)', 'السرعة (كم/س)'), 1, 180),
  draw(el, { speed }) {
    setOut(el, 'speed', speed);
    const { X, Y, s } = plotFrame([0, 180], [0, 125], { xstep: 30, ystep: 25 });
    const d = Array.from({ length: 180 }, (_, i) => `${i ? 'L' : 'M'}${X(i + 1)} ${Y(120 / (i + 1))}`).join(' ');
    return { picture: s + examplePath(d, exampleBlue) +
      examplePath(`M${X(speed)} ${Y(0)} V${Y(120 / speed)} H${X(0)}`, exampleGreen, 'stroke-dasharray="6 5"') +
      exampleDot(X(speed), Y(120 / speed), exampleGreen) +
      exampleLabel(91, 18, exampleCopy('Hours', 'الساعات')) + exampleLabel(548, 264, exampleCopy('km/h', 'كم/س')),
      explanation: exampleCopy(`Travel time $=120/${speed}≈${fmt(120 / speed, 3)}$ hours.`,
        `زمن الرحلة $=120/${speed}≈${fmt(120 / speed, 3)}$ ساعة.`) };
  }
});

registerExample('quartileLineup', T('Sort 20 students and reveal the box', 'رتّب ٢٠ طالباً ثم أظهر الصندوق'),
  T('Which two groups lie inside the box?', 'أي مجموعتين تقعان داخل الصندوق؟'), {
  defaults: { stage: 0 }, height: 278,
  controls: st => exampleChoices('stage', [[0, exampleCopy('Unsorted', 'قبل الترتيب')], [1, exampleCopy('Sort', 'رتّب')],
    [2, exampleCopy('Show quartiles', 'أظهر الربيعات')]], st.stage),
  act(action, value, st) { if (action === 'stage') st.stage = +value; },
  draw(el, { stage }) {
    setSeg(el, 'stage', stage);
    const heights = [174,143,158,168,149,180,155,162,153,147,170,145,165,157,151,172,160,183,176,169];
    const sorted = heights.slice().sort((a, b) => a - b);
    const order = stage ? sorted : heights;
    const colors = ['#4338ca','#0f766e','#0f766e','#9a3412'];
    const x = i => 45 + 29 * i;
    let picture = order.map((height, i) => {
      const top = 137 - (height - 140) * 1.95;
      const color = stage === 2 ? colors[Math.floor(i / 5)] : exampleBlue;
      return exampleDot(x(i), top - 8, color, 6) +
        examplePath(`M${x(i)} ${top} V${top + 15} m-6 19 l6 -19 l6 19 M${x(i)-7} ${top+5} h14`, color);
    }).join('');
    if (stage === 2) {
      const Q = k => (sorted[k - 1] + sorted[k]) / 2;
      const [q1, median, q3] = [Q(5), Q(10), Q(15)];
      const X = value => 40 + (value - 140) * 13;
      for (const boundary of [5,10,15]) picture += examplePath(`M${x(boundary) - 14} 54 V169`, 'var(--muted)', 'stroke-dasharray="4 4"');
      picture += examplePath(`M${X(sorted[0])} 219 H${X(sorted[19])}`, exampleInk) +
        exampleBox(X(q1), 203, X(q3) - X(q1), 32, '#0f766e') +
        examplePath(`M${X(median)} 203 V235`, '#fff');
      [q1,median,q3].forEach((n,i) => { picture += exampleLabel(X(n), 265, ['Q₁ ','Q₂ ','Q₃ '][i] + n, 17); });
    }
    return { picture, explanation: stage === 2 ? exampleCopy(
      'The green box spans the middle ten heights. Each quartile is halfway between the adjacent heights at a group boundary.',
      'يغطي الصندوق الأخضر أطوال الطلاب العشرة في الوسط. كل ربيع هو متوسط طولين متجاورين عند حد مجموعتين.')
      : exampleCopy('Compare the heights, then reveal the group boundaries.', 'قارن الأطوال ثم أظهر حدود المجموعات.') };
  }
});

registerExample('coldCubes', T('Add or remove temperature cubes', 'أضف مكعبات الحرارة أو أزلها'),
  T('Will pulling out a cold cube make the reading higher or lower?', 'عند إزالة مكعب بارد، هل ترتفع درجة الحرارة أم تنخفض؟'), {
  defaults: { cold: 0, hot: 0, last: '' },
  controls: () => exampleControls(
    exampleButton('cold', exampleCopy('Add cold', 'أضف بارداً'), 1), exampleButton('cold', exampleCopy('Remove cold', 'أزل بارداً'), -1),
    exampleButton('hot', exampleCopy('Add hot', 'أضف ساخناً'), 1), exampleButton('hot', exampleCopy('Remove hot', 'أزل ساخناً'), -1),
    exampleButton('reset', exampleCopy('Reset', 'ابدأ من جديد'))),
  act(action, value, st) {
    if (action === 'reset') { Object.assign(st, { cold: 0, hot: 0, last: '' }); return; }
    const count = st[action] + +value;
    if (count < 0 || count > 8) return;
    const before = st.hot - st.cold;
    st[action] = count;
    const sign = action === 'hot' ? '+1' : '−1';
    st.last = `${fmt(before)} ${+value === 1 ? '+' : '−'} (${sign}) = ${fmt(st.hot - st.cold)}`;
  },
  draw(el, st) {
    for (const kind of ['hot','cold']) {
      el.querySelector(`[data-act="${kind}"][data-v="-1"]`).disabled = st[kind] === 0;
      el.querySelector(`[data-act="${kind}"][data-v="1"]`).disabled = st[kind] === 8;
    }
    const delta = st.hot - st.cold;
    let picture = examplePath('M78 59 L98 201 H377 L397 59', exampleInk) + examplePath('M88 99 H387', exampleGreen);
    for (const [i, kind] of ['cold','hot'].entries()) {
      for (let j = 0; j < st[kind]; j++) {
        picture += exampleBox(114 + (j % 4) * 63, 111 + i * 45 + Math.floor(j / 4) * 20, 43, 18,
          i ? '#b91c1c' : '#1d4ed8', 'rx="3"') + exampleLabel(135 + (j % 4) * 63, 125 + i * 45 + Math.floor(j / 4) * 20, i ? '+1' : '−1', 13, '#fff');
      }
    }
    const Y = n => 126 - 8 * n;
    picture += examplePath('M490 61 V190', 'var(--muted)') + exampleDot(490, Y(delta), delta >= 0 ? '#b91c1c' : '#1d4ed8', 12);
    for (const n of [-8,-4,0,4,8]) picture += examplePath(`M506 ${Y(n)} h10`, 'var(--muted)') +
      exampleLabel(541, Y(n) + 5, fmt(n) + '°', 16);
    return { picture, explanation: st.last ? '$' + st.last + '$' : exampleCopy('Temperature = 0°.', 'درجة الحرارة ٠°.') };
  }
});

function animateExample(st, el, redraw, update, duration = 1000) {
  if (st.playing) return;
  update(0);
  if (reduceMotion()) { update(1); redraw(); return; }
  const start = aNow();
  st.playing = true;
  let frame;
  const step = now => {
    if (!st.playing || !el.isConnected) return;
    const p = Math.min(1, (aNow(now) - start) / duration);
    update(p);
    if (p === 1) st.playing = false;
    redraw();
    if (p < 1) {
      frame = requestAnimationFrame(step);
      ANIMS.push(frame);
    }
  };
  frame = requestAnimationFrame(step);
  ANIMS.push(frame);
}

registerExample('backwardsFilm', T('Play the walk forwards or backwards', 'شغّل فيلم المشي إلى الأمام أو بالعكس'),
  T('Which direction will you see after reversing both the walk and the film?', 'ما الاتجاه الظاهر إذا عكست المشي والعرض معاً؟'), {
  defaults: { walk: 1, film: 1, progress: 1, playing: false },
  controls: st => exampleControls(
    seg('walk', [[1,exampleCopy('Walk forwards','امشِ للأمام')],[-1,exampleCopy('Walk backwards','امشِ للخلف')]], st.walk),
    seg('film', [[1,exampleCopy('Normal playback','عرض عادي')],[-1,exampleCopy('Reverse playback','عرض عكسي')]], st.film),
    exampleButton('play', exampleCopy('Play walk', 'شغّل المشي'))),
  act(action, value, st, el, redraw) {
    if (action === 'play') animateExample(st, el, redraw, p => { st.progress = p; }, 850);
    else st[action] = +value;
  },
  draw(el, st) {
    setSeg(el, 'walk', st.walk); setSeg(el, 'film', st.film);
    const sign = n => n === 1 ? '+' : '−';
    const movement = st.walk * st.film;
    const x = 320 + movement * st.progress * 152;
    const stride = Math.sin(st.progress * Math.PI * 8) * 12;
    let picture = examplePath('M72 136 H568', 'var(--muted)') +
      examplePath(`M320 136 H${x}`, exampleBlue, 'stroke-dasharray="5 4"') +
      exampleDot(x, 72, exampleBlue, 12) +
      examplePath(`M${x} 85 v27 m0 0 l${-15+stride} 23 m${15-stride} -23 l${15-stride} 23 M${x-14} 100 h28`, exampleBlue);
    let i = 0;
    for (const walk of [1,-1]) for (const film of [1,-1]) {
      const selected = walk === st.walk && film === st.film, cx = 120 + 132 * i++;
      picture += exampleBox(cx-55, 169, 110, 55, selected ? 'var(--predict-bg)' : 'var(--card)', 'stroke="var(--line)" rx="9"') +
        exampleLabel(cx, 205, `${sign(walk)} × ${sign(film)} = ${sign(walk*film)}`, 21, selected ? exampleBlue : exampleInk);
    }
    return { picture, explanation: movement === 1 ? exampleCopy('The person appears to move forwards.', 'يبدو الشخص وكأنه يتحرّك إلى الأمام.')
      : exampleCopy('The person appears to move backwards.', 'يبدو الشخص وكأنه يتحرّك إلى الخلف.') };
  }
});

registerExample('paperFolds', T('Refold the shaded paper', 'أعد طيّ الورقة المظلّلة'),
  T('Will another fold change how much paper is shaded?', 'هل يغيّر طيّ الورقة مرة أخرى مقدار المساحة المظلّلة؟'), {
  defaults: { folds: 1 },
  controls: st => exampleSlider(st, 'folds', exampleCopy('New horizontal bands', 'عدد الصفوف الأفقية'), 1, 4),
  draw(el, { folds }) {
    setOut(el, 'folds', folds);
    let picture = exampleBox(84, 32, 472, 168, 'var(--card)', 'stroke="var(--ink)" stroke-width="2"') +
      exampleBox(85, 33, 353, 166, '#99f6e4');
    for (let i = 1; i < 4; i++) picture += examplePath(`M${84 + i * 118} 32 V200`);
    for (let i = 1; i < folds; i++) picture += examplePath(`M84 ${32 + 168 * i / folds} H556`, exampleBlue, 'stroke-dasharray="8 5"');
    return { picture, explanation: exampleCopy(
      `The same shaded area is $[[3|4]] = [[${3 * folds}|${4 * folds}]]$.`,
      `المساحة المظلّلة نفسها تساوي $[[3|4]] = [[${3 * folds}|${4 * folds}]]$.`) };
  }
});

registerExample('guessHalves', T('Play: cut the range in half', 'العب: اقسم نطاق التخمين إلى نصفين'),
  T('How many yes-or-no answers do you need to identify the secret number?', 'كم إجابة بنعم أو لا تحتاج لتحديد العدد السرّي؟'), {
  defaults: { maximum: 1000, lo: 1, hi: 1000, count: 0, secret: 731 }, height: 270,
  controls: st => exampleChoices('range', [[64,'64'],[1000,'1,000'],[1000000,'1,000,000']], st.maximum) +
    exampleControls(exampleButton('ask', exampleCopy('Ask about the midpoint', 'اسأل عن المنتصف')), exampleButton('again', exampleCopy('New number', 'عدد جديد'))),
  act(action, value, st) {
    if (action !== 'ask') {
      const maximum = action === 'range' ? +value : st.maximum;
      Object.assign(st, { maximum, lo: 1, hi: maximum, count: 0, last: '', secret: 1 + Math.floor(Math.random() * maximum) });
      return;
    }
    if (st.lo === st.hi) return;
    const mid = Math.floor((st.lo + st.hi) / 2);
    const yes = st.secret <= mid;
    st.last = { mid, yes };
    if (yes) st.hi = mid;
    else st.lo = mid + 1;
    st.count++;
  },
  draw(el, st) {
    setSeg(el, 'range', st.maximum);
    el.querySelector('[data-act="ask"]').disabled = st.lo === st.hi;
    const x = i => 42 + 556 * (i - 1) / (st.maximum - 1);
    const left = x(st.lo), right = x(st.hi);
    let picture = examplePath('M42 64 H598','var(--muted)') + examplePath(`M${left} 64 H${right}`, exampleBlue) +
      exampleDot(left, 64) + exampleDot(right, 64) +
      exampleLabel(320, 35, `${st.lo} … ${st.hi}`, 23);
    const n = Math.ceil(Math.log2(st.maximum));
    const logX = value => 55 + 510 * value / st.maximum;
    const logY = value => 232 - 118 * Math.log2(value) / n;
    const steps = Array.from({length:121},(_,i) => {
      const value = st.maximum ** (i / 120);
      return `${i ? 'L' : 'M'}${logX(value)} ${logY(value)}`;
    }).join(' ');
    picture += examplePath('M55 232 H570 M55 232 V103','var(--muted)') + examplePath(steps, exampleGreen) +
      exampleDot(logX(st.maximum), logY(st.maximum), exampleBlue) + exampleLabel(110, 123, 'log₂ N', 21) +
      exampleLabel(550, 256, 'N', 16);
    const last = st.last ? exampleCopy(`“At most ${st.last.mid}?” ${st.last.yes ? 'Yes' : 'No'}. `,
      `«هل العدد ${st.last.mid} أو أقل؟» ${st.last.yes ? 'نعم' : 'لا'}. `) : '';
    return { picture, explanation: last + exampleCopy(
      `Questions asked: ${st.count}. Possibilities left: ${st.hi - st.lo + 1}. Worst case: ${n} questions because $2^{${n}}≥${st.maximum}$.`,
      `عدد الأسئلة: ${st.count}. الاحتمالات الباقية: ${st.hi - st.lo + 1}. نحتاج في أسوأ الحالات إلى ${n} سؤالاً لأن $2^{${n}}≥${st.maximum}$.`) };
  }
});

registerExample('reverseMachine', T('Run the machine in both directions', 'شغّل آلة الأعداد في الاتجاهين'),
  T('Which operation must you undo first?', 'أيّ عملية تتراجع عنها أولاً؟'), {
  defaults: { number: 7, reverse: 0, stage: 2 },
  controls: st => exampleControls(exampleButton('reverse', exampleCopy('Reverse direction', 'اعكس الاتجاه')),
    exampleButton('step', exampleCopy('Next step', 'الخطوة التالية'))) +
    exampleSlider(st, 'number', exampleCopy('Starting number', 'العدد في البداية'), Math.min(0, st.number), Math.max(40, st.number), .5),
  act(action, value, st, el) {
    if (action === 'reverse') {
      st.number = st.reverse ? st.number / 2 - 3 : 2 * (st.number + 3);
      st.reverse = 1 - st.reverse;
      st.stage = 0;
    } else st.stage = Math.min(st.stage + 1, 2);
    const input = el.querySelector('[data-k="number"]');
    input.min = Math.min(0, st.number);
    input.max = Math.max(40, st.number);
    input.step = '0.5';
    input.value = st.number;
  },
  draw(el, st) {
    const { number, reverse, stage } = st;
    setOut(el, 'number', fmt(number));
    const values = reverse ? [number, number / 2, number / 2 - 3] : [number, number + 3, 2 * (number + 3)];
    let picture = exampleLabel(320, 42, reverse ? exampleCopy('Undo the shoes, then the socks', 'اخلع الحذاء ثم الجوارب')
      : exampleCopy('Put on the socks, then the shoes', 'البس الجوارب ثم الحذاء'), 24);
    for (let i = 0; i < 3; i++) {
      const x = 112 + 208 * i;
      picture += exampleBox(x - 54, 105, 108, 58, 'var(--predict-bg)', 'rx="10"') +
        exampleLabel(x, 143, i <= stage ? fmt(values[i]) : '…', 27);
      if (i < 2) {
        const names = reverse ? ['÷2', '−3'] : ['+3', '×2'];
        picture += exampleLabel(x+104, 108, names[i], 24, exampleBlue) + examplePath(`M${x+59} 133 h89 l-9 -7 m9 7 l-9 7`, exampleBlue);
      }
    }
    return { picture, explanation: reverse ? exampleCopy('Undo doubling first, then undo addition.', 'تراجع عن المضاعفة أولاً ثم عن الجمع.')
      : exampleCopy('Add three, then double the result.', 'أضف ثلاثة ثم ضاعف الناتج.') };
  }
});

registerExample('circleSlices', T('Rearrange the circular sectors', 'أعد ترتيب قطاعات الدائرة'),
  T('What happens to the two wavy edges when you make more slices?', 'ماذا يحدث للحافتين المنحنيتين عند زيادة عدد القطاعات؟'), {
  defaults: { power: 4, mix: 0, playing: false }, height: 280,
  controls: st => exampleSlider(st, 'power', exampleCopy('Number of sectors', 'عدد القطاعات'), 2, 6) +
    exampleControls(exampleButton('rearrange', exampleCopy('Circle ↔ Row', 'دائرة ↔ صف'))),
  act(action, value, st, el, redraw) {
    const from = st.mix, to = from > .5 ? 0 : 1;
    animateExample(st, el, redraw, p => { st.mix = from + (to - from) * p; }, 800);
  },
  draw(el, st) {
    const n = 2 ** st.power, r = 77, half = Math.PI / n, step = r * Math.sin(half);
    const reach = r * Math.cos(half);
    setOut(el, 'power', n);
    let picture = '';
    for (let i = 0; i < n; i++) {
      const from = i * 2 * half, to = i % 2 ? Math.PI / 2 : -Math.PI / 2;
      const targetX = 325 + i * step, targetY = i % 2 ? 94 : 94 + reach;
      const turn = from + (to - from) * st.mix;
      const arc = (x, y, angle) => `${x + r * Math.cos(angle)} ${y + r * Math.sin(angle)}`;
      const fill = i % 2 ? '#5eead4' : '#a5b4fc';
      picture += `<path d="M144 135 L${arc(144, 135, from-half)} A${r} ${r} 0 0 1 ${arc(144, 135, from+half)} Z"
        fill="${fill}" stroke="var(--ink)" stroke-width="1"/>`;
      const px = 430 + (targetX - 430) * st.mix, py = 135 + (targetY - 135) * st.mix;
      const point = a => `${px + r * Math.cos(a)} ${py + r * Math.sin(a)}`;
      picture += `<path d="M${px} ${py} L${point(turn-half)} A${r} ${r} 0 0 1 ${point(turn+half)} Z"
        fill="${fill}" stroke="var(--ink)" stroke-width="1"/>`;
    }
    picture += exampleLabel(144, 254, exampleCopy('Original circle', 'الدائرة الأصلية'), 23);
    if (st.mix > .98) {
      picture += examplePath(`M325 198 H${325+n*step}`, exampleBlue) +
        exampleLabel(325+n*step/2, 233, '≈ πr', 24) +
        examplePath(`M${345+n*step} 94 V${94+reach}`, exampleBlue) +
        exampleLabel(370+n*step, 140, '≈ r', 22);
    }
    return { picture, explanation: exampleCopy(
      `${n} equal sectors. The more sectors, the closer the strip is to a rectangle of area $πr×r=πr²$.`,
      `عدد القطاعات المتساوية ${n}. كلما زاد عددها اقترب الصف من مستطيل مساحته $πr×r=πr²$.`) };
  }
});

const symmetryShapes = [
  { name: T('Square', 'مربّع'), points: [[-65, -65], [65, -65], [65, 65], [-65, 65]] },
  { name: T('Rectangle', 'مستطيل'), points: [[-93, -51], [93, -51], [93, 51], [-93, 51]] },
  { name: T('Equilateral triangle', 'مثلث متساوي الأضلاع'), points: [[0, -88], [44 * Math.sqrt(3), 44], [-44 * Math.sqrt(3), 44]] },
  { name: T('Scalene triangle', 'مثلث مختلف الأضلاع'), points: [[-20, -77], [94, 35], [-74, 42]] }
];

registerExample('symmetryLab', T('Try a reflection or a rotation', 'جرّب انعكاسًا أو دورانًا'),
  T('Does the transformed outline cover the original exactly?', 'هل ينطبق الحدّ الجديد تمامًا على الشكل الأصلي؟'), {
  defaults: { shape: 0, mode: 'reflect', axis: 90, turn: 90 }, height: 284,
  controls: st => exampleChoices('shape', symmetryShapes.map(({ name }, index) => [index, L(name)]), st.shape) +
    exampleChoices('mode', [['reflect', exampleCopy('Reflect', 'انعكاس')], ['rotate', exampleCopy('Rotate', 'دوران')]], st.mode) +
    `<div data-symmetry-axis>${exampleSlider(st, 'axis', exampleCopy('Axis angle', 'زاوية المحور'), 0, 180, 15)}</div>
     <div data-symmetry-turn>${exampleSlider(st, 'turn', exampleCopy('Clockwise turn', 'الدوران مع عقارب الساعة'), 0, 360, 15)}</div>`,
  act(action, value, st) {
    if (action === 'shape') st.shape = +value;
    if (action === 'mode') st.mode = value;
  },
  draw(el, st) {
    const reflecting = st.mode === 'reflect';
    setSeg(el, 'shape', st.shape);
    setSeg(el, 'mode', st.mode);
    el.querySelector('[data-symmetry-axis]').hidden = !reflecting;
    el.querySelector('[data-symmetry-turn]').hidden = reflecting;
    setOut(el, 'axis', `${fmt(st.axis)}°`);
    setOut(el, 'turn', `${fmt(st.turn)}°`);
    const points = symmetryShapes[st.shape].points;
    const angle = (reflecting ? st.axis : st.turn) * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const a = Math.cos(2 * angle), b = Math.sin(2 * angle);
    const transformed = points.map(([x, y]) => reflecting ? [a * x + b * y, b * x - a * y] :
      [cos * x - sin * y, sin * x + cos * y]);
    const matches = transformed.every(([x, y]) => points.some(([px, py]) => Math.hypot(x - px, y - py) < 1e-6));
    const cx = 320, cy = 135;
    const polygon = (vertices, attrs) =>
      `<polygon points="${vertices.map(([x, y]) => `${cx + x},${cy + y}`).join(' ')}" ${attrs}/>`;
    let picture = polygon(points, `fill="${exampleBlue}" fill-opacity=".14" stroke="${exampleBlue}" stroke-width="3"`);
    if (reflecting) {
      picture += examplePath(`M${cx - 121 * cos} ${cy - 121 * sin} L${cx + 121 * cos} ${cy + 121 * sin}`,
        exampleInk, 'stroke-dasharray="2 5"');
    } else {
      picture += exampleDot(cx, cy, exampleInk, 4);
    }
    picture += polygon(transformed, `fill="none" stroke="${exampleGreen}" stroke-width="5" stroke-dasharray="8 5"`);
    const result = matches ?
      exampleCopy('The outlines match. This move is a symmetry of the shape.', 'انطبق الحدّان. هذه الحركة تماثل للشكل.') :
      exampleCopy('The two outlines do not match. Try another angle.', 'لم ينطبق الحدّان. جرّب زاوية أخرى.');
    return { picture, explanation: exampleCopy('Blue is the original. The green dashed outline is the transformed shape. ',
      'الأزرق هو الشكل الأصلي. والحدّ الأخضر المتقطّع هو الشكل بعد التحويل. ') + result };
  }
});

registerExample('levelStacks', T('Move one cube at a time', 'انقل مكعباً في كل خطوة'),
  T('Will the dashed fair-share line move when you transfer a cube?', 'هل يتحرّك خط النصيب العادل المتقطّع عند نقل مكعب؟'), {
  defaults: { stacks: [3,7,8,10,12], moves: 0 },
  controls: () => exampleControls(exampleButton('move', exampleCopy('Move a cube', 'انقل مكعباً')),
    exampleButton('reset', exampleCopy('Reset', 'ابدأ من جديد'))),
  act(action, value, st) {
    if (action === 'reset') { st.stacks = [3,7,8,10,12]; st.moves = 0; return; }
    const tall = st.stacks.indexOf(Math.max(...st.stacks)), short = st.stacks.indexOf(Math.min(...st.stacks));
    if (tall === short) return;
    st.stacks = st.stacks.map((n,i) => n + (i === tall ? -1 : i === short ? 1 : 0));
    st.moves++;
  },
  draw(el, st) {
    const mean = st.stacks.reduce((sum, n) => sum + n, 0) / 5;
    const done = st.stacks.every(n => n === mean);
    el.querySelector('[data-act="move"]').disabled = done;
    let picture = '';
    st.stacks.forEach((n,i) => {
      const x = 86 + i * 109;
      for (let y = 0; y < n; y++) picture += exampleBox(x, 208 - 14 * y, 52, 12,
        y > 7 ? '#4338ca' : '#0f766e', 'rx="2"');
      picture += exampleLabel(x+26, 244, String(n), 22);
    });
    picture += examplePath('M38 108 H610', exampleInk, 'stroke-dasharray="7 6" stroke-width="2"') +
      exampleLabel(581, 96, String(mean), 21);
    return { picture, explanation: exampleCopy(
      `40 cubes ÷ 5 stacks = 8 cubes per stack. Moves: ${st.moves}.`,
      `٤٠ مكعباً ÷ ٥ أبراج = ٨ مكعبات لكل برج. عدد النقلات: ${st.moves}.`) };
  }
});

registerExample('soupSample', T('Stir the soup and taste a sample', 'حرّك الحساء وتذوّق عيّنة'),
  T('How does stirring change the result of a spoonful from the surface?', 'كيف يغيّر التحريك نتيجة أخذ ملعقة من السطح؟'), {
  defaults: { spoon: 8, bites: [], pot: [] }, height: 254,
  controls: st => exampleControls(exampleButton('stir', exampleCopy('Stir', 'حرّك')),
    exampleButton('taste', exampleCopy('Taste', 'تذوّق')), exampleButton('reset', exampleCopy('Reset', 'ابدأ من جديد'))) +
    exampleSlider(st, 'spoon', exampleCopy('Pieces per spoonful', 'عدد القطع في الملعقة'), 4, 20, 4),
  act(action, value, st) {
    if (action === 'reset') { Object.assign(st, { bites: [], pot: [] }); return; }
    if (action === 'stir') {
      const pot = Array.from({length: 80}, (_, i) => i < 32 ? 1 : 0);
      for (let i = pot.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pot[i], pot[j]] = [pot[j], pot[i]];
      }
      Object.assign(st, { pot, bites: [] });
      return;
    }
    const start = Math.floor(Math.random() * (21 - st.spoon));
    st.bites = (st.pot.length ? st.pot : Array.from({length: 80}, (_, i) => i >= 48 ? 1 : 0)).slice(start, start + st.spoon);
  },
  draw(el, st) {
    setOut(el, 'spoon', st.spoon);
    const colors = ['#0f766e','#c2410c'];
    const pot = st.pot.length ? st.pot : Array.from({length: 80}, (_, i) => i >= 48 ? 1 : 0);
    const picture = exampleBox(22, 22, 320, 208, 'var(--card)', 'rx="20" stroke="var(--line)"') +
      pot.map((c,i) => exampleDot(54 + (i % 10)*28, 44 + Math.floor(i/10)*23, colors[c], 7)).join('') +
      exampleLabel(475, 47, exampleCopy('Spoonful', 'ملعقة'), 24) +
      st.bites.map((c,i) => exampleDot(412 + (i % 5)*34, 77 + Math.floor(i/5)*30, colors[c], 8)).join('') +
      exampleLabel(475, 215, exampleCopy('Whole pot: 40% orange', 'القدر: ٤٠٪ برتقالي'), 19);
    const count = st.bites.reduce((n,b) => n+b, 0);
    return { picture, explanation: st.bites.length ? exampleCopy(
      `Orange in the sample: ${count}/${st.bites.length} = ${fmt(100*count/st.bites.length,1)}%. In the whole pot: 40%.`,
      `البرتقالي في العيّنة: ${count}/${st.bites.length} = ${fmt(100*count/st.bites.length,1)}٪. في القدر كله: ٤٠٪.`)
      : exampleCopy('Taste a spoonful to compare the sample and population.', 'تذوّق ملعقة لتقارن العيّنة بالمجتمع كله.') };
  }
});

registerExample('positiveTest', T('Find the positive tests among 1,000 people', 'ابحث عن نتائج الفحص الإيجابية بين ١٠٠٠ شخص'),
  T('When you know the test is positive, which group belongs in the denominator?', 'إذا عرفت أن نتيجة الفحص إيجابية، فأي مجموعة نستخدم في المقام؟'), {
  defaults: { prevalence: 10, positive: 0 }, height: 292,
  controls: st => exampleChoices('prevalence', [[10,exampleCopy('10 people with the condition', '١٠ أشخاص لديهم الحالة')],
    [500,exampleCopy('500 people with the condition', '٥٠٠ شخص لديهم الحالة')]], st.prevalence) +
    exampleChoices('positive', [[0,exampleCopy('Everyone', 'الجميع')],[1,exampleCopy('Positive tests only', 'النتائج الإيجابية فقط')]], st.positive),
  act(action, value, st) { st[action] = +value; },
  draw(el, st) {
    const sick = st.prevalence, healthy = 1000-sick, truePositive = Math.round(.9*sick), falsePositive = Math.round(.09*healthy);
    setSeg(el,'prevalence',sick); setSeg(el,'positive',st.positive);
    let picture = '';
    const groups = [[truePositive,'#0f766e',1],[sick-truePositive,'#0f766e',0],[falsePositive,'#b45309',1],[healthy-falsePositive,'#64748b',0]];
    let index = 0;
    for (const [count,color,positive] of groups) for (let i = 0; i < count; i++) {
      const opacity = st.positive && !positive ? '.12' : '1';
      picture += `<circle cx="${24+(index%40)*8}" cy="${30+Math.floor(index/40)*8}" r="2.9" fill="${color}" opacity="${opacity}"/>`;
      index++;
    }
    const labels = [exampleCopy('Positive','إيجابي'), exampleCopy('Negative','سلبي')];
    labels.forEach((label,i) => { picture += exampleLabel(493+i*91,64,label,16); });
    [exampleCopy('Condition','الحالة'),exampleCopy('No condition','دون الحالة')].forEach((label,i) => {
      const y = 113+i*60, row = i ? [falsePositive, healthy-falsePositive] : [truePositive,sick-truePositive];
      picture += exampleLabel(400,y,label,16) + row.map((count,j) =>
        exampleBox(452+j*92,y-24,82,38,j === 0 ? 'var(--predict-bg)' : 'var(--card)','stroke="var(--line)"') +
        exampleLabel(493+j*92,y+2,String(count),21)).join('');
    });
    return { picture, explanation: exampleCopy(
      `Among positive tests, $[[${truePositive}|${truePositive + falsePositive}]]≈${fmt(100*truePositive/(truePositive+falsePositive),1)}%$ have the condition. This is an illustrative model.`,
      `بين أصحاب النتيجة الإيجابية، نسبة من لديهم الحالة هي $[[${truePositive}|${truePositive + falsePositive}]]≈${fmt(100*truePositive/(truePositive+falsePositive),1)}%$. هذا نموذج توضيحي.`) };
  }
});

registerExample('secantZoom', T('Zoom around (1, 1)', 'كبّر الرسم حول النقطة (1, 1)'),
  T('What happens to the secant slope as the neighbouring point gets closer?', 'ماذا يحدث لميل القاطع عندما تقترب النقطة المجاورة؟'), {
  defaults: { zoom: 1 }, height: 280,
  controls: st => exampleSlider(st,'zoom',exampleCopy('Zoom level', 'مستوى التكبير'),0,4),
  draw(el, { zoom }) {
    const h = 10 ** (-zoom), x = t => 320 + 192*t, y = t => 142 - 23*t;
    setOut(el,'zoom','×'+10**zoom);
    const curve = Array.from({length:121},(_,i) => {
      const u = -1.5+i*.025;
      return `${i?'L':'M'}${x(u)} ${y(2*u + h*u*u)}`;
    }).join(' ');
    return { picture: examplePath('M35 142 H607 M320 14 V264','var(--muted)') +
      examplePath(curve,exampleBlue) + examplePath(`M${x(-1.5)} ${y(-3)} L${x(1.5)} ${y(3)}`,exampleGreen,'stroke-dasharray="7 6"') +
      examplePath(`M320 142 L${x(1)} ${y(2+h)}`,'#b45309') +
      exampleDot(320,142) + exampleDot(x(1),y(2+h),'#b45309') + exampleLabel(320,171,'(1, 1)') +
      exampleLabel(511,y(2+h)-16,'x = '+fmt(1+h,4)) + exampleLabel(111,244,exampleCopy('Tangent', 'المماس'),20,exampleGreen),
      explanation: exampleCopy(`Neighbour step $h=${fmt(h,4)}$. Secant slope $=2+h=${fmt(2+h,4)}$. Tangent slope $=2$.`,
        `خطوة الجار $h=${fmt(h,4)}$. ميل القاطع $=2+h=${fmt(2+h,4)}$. ميل المماس $=2$.`) };
  }
});

registerExample('decimalGap', T('Zoom into the gap to 1', 'كبّر الفجوة حتى العدد ١'),
  T('How does the gap change when you add another digit 9?', 'كيف تتغيّر الفجوة عند إضافة رقم ٩ آخر؟'), {
  defaults: { digits: 2 },
  controls: st => exampleSlider(st,'digits',exampleCopy('Number of 9s', 'عدد الأرقام ٩'),1,8),
  draw(el, { digits }) {
    const decimal = '0.'+'9'.repeat(digits), gap = '0.'+'0'.repeat(digits-1)+'1';
    setOut(el,'digits',digits);
    return { picture: exampleLabel(320,45,exampleCopy('A magnified view near 1','منظر مكبّر قرب العدد ١'),25) +
      examplePath('M88 118 H551',exampleBlue) + exampleDot(88,118) + exampleDot(551,118) +
      exampleLabel(94,164,decimal,24) + exampleLabel(551,164,'1',26) +
      examplePath('M88 185 v16 H551 v-16',exampleGreen) + exampleLabel(320,238,gap,24,exampleBlue),
      explanation: exampleCopy(`The finite decimal ${decimal} is smaller than 1 by $10^{−${digits}}$. The infinite decimal is the limit as that positive gap tends to 0.`,
        `العدد العشري المنتهي ${decimal} أصغر من ١ بمقدار $10^{−${digits}}$. العدد العشري غير المنتهي هو النهاية عندما تقترب هذه الفجوة الموجبة من الصفر.`) };
  }
});

registerExample('similarTriangles', T('Scale a triangle and match its sides', 'كبّر المثلث وطابق أضلاعه'),
  T('Which measurements change when you move the slider?', 'ما القياسات التي تتغيّر عند تحريك المؤشر؟'), {
  defaults: { scale: 2, criterion: 'all' }, height: 250,
  controls: st => exampleSlider(st, 'scale', exampleCopy('Scale factor', 'معامل التشابه'), .5, 2.5, .25) +
    exampleChoices('criterion', [['all', exampleCopy('All measurements', 'كل القياسات')], ['AA', 'AA'], ['SAS', 'SAS'], ['SSS', 'SSS']], st.criterion),
  act(action, value, st) { if (action === 'criterion') st.criterion = value; },
  draw(el, { scale, criterion }) {
    setOut(el, 'scale', fmt(scale, 2));
    setSeg(el, 'criterion', criterion);
    const colors = ['var(--primary-text)', 'var(--predict-ink)', 'var(--ink)'];
    let picture = '';
    for (const [i, x, k] of [[0, 105, 1], [1, 325, scale]]) {
      const y = 202, w = 88*k, h = 66*k;
      const sides = [`M${x} ${y}h${w}`, `M${x} ${y}v${-h}`, `M${x} ${y-h}l${w} ${h}`];
      const marked = j => criterion === 'all' || criterion === 'SSS' || (criterion === 'SAS' && j < 2);
      sides.forEach((d,j) => { picture += examplePath(d, marked(j) ? colors[j] : 'var(--muted)'); });
      if (marked(0)) picture += exampleLabel(x+w/2, y+23, fmt(4*k,2), 21, colors[0]);
      if (marked(1)) picture += exampleLabel(x-23, y-h/2, fmt(3*k,2), 21, colors[1]);
      if (marked(2)) picture += exampleLabel(x+w/2+16, y-h/2-12, fmt(5*k,2), 21, colors[2]);
      if (criterion !== 'SSS') picture += examplePath(`M${x} ${y-9}h9v9`, colors[0]);
      if (criterion === 'AA') picture += examplePath(`M${x+w-14} ${y}A14 14 0 0 1 ${x+w-11.2} ${y-8.4}`, colors[1]);
      picture += exampleLabel(x-10,y+19,i?'D':'A',15) + exampleLabel(x+w+11,y+19,i?'E':'B',15) +
        exampleLabel(x-10,y-h-8,i?'F':'C',15);
    }
    const notes = {
      all: T('A and D stay at 90°, B and E at about 36.87°, and C and F at about 53.13°.', 'تبقى A وD عند ٩٠°، وB وE عند نحو ٣٦٫٨٧°، وC وF عند نحو ٥٣٫١٣°.'),
      AA: T('The two marked angles agree. The third follows from the 180° angle sum.', 'تتساوى الزاويتان المعلّمتان، والثالثة تتحدد من مجموع الزوايا ١٨٠°.'),
      SAS: T('The two marked sides scale by the same factor and their included right angle stays equal.', 'يتغيّر الضلعان المعلّمان بالمعامل نفسه وتبقى الزاوية المحصورة بينهما قائمة.'),
      SSS: T('All three pairs of corresponding sides have the same ratio.', 'لأزواج الأضلاع المتناظرة الثلاثة النسبة نفسها.')
    };
    const ratios = ` $[[${fmt(4*scale,2)}|4]] = [[${fmt(5*scale,2)}|5]] = [[${fmt(3*scale,2)}|3]] = ${fmt(scale,2)}$.`;
    return { picture, explanation: L(notes[criterion]) + (criterion === 'all' || criterion === 'SSS' ? ratios : '') };
  }
});
