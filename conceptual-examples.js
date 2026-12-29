/* Controls and diagrams for the worked examples in the lesson data. */
const exampleCopy = (en, ar, es, fr) => L(T(en, ar, es, fr));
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
  I18N.es[name + '.title'] = title.es;
  I18N.fr[name + '.title'] = title.fr;
  I18N.en[name + '.predict'] = prompt.en;
  I18N.ar[name + '.predict'] = prompt.ar;
  I18N.es[name + '.predict'] = prompt.es;
  I18N.fr[name + '.predict'] = prompt.fr;
  const diagram = `<svg viewBox="0 0 640 ${config.height || 250}" role="img" data-example-diagram></svg>`;
  const result = '<div class="steps" aria-live="polite" data-example-result></div>';
  WIDGETS[name] = {
    title: name + '.title', predict: name + '.predict', defaults: config.defaults,
    build: st => `${config.intro?.() ?? ""}${diagram}${config.controls(st)}${result}`,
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

registerExample('openingTrigTriangle', T('Change the size of a right triangle', 'غيّر حجم المثلث القائم', 'Cambia el tamaño de un triángulo rectángulo', 'Changer la taille d’un triangle rectangle'),
  T('Do the side ratios change when the triangle grows?', 'هل تتغيّر نسب الأضلاع عند تكبير المثلث؟', '¿Cambian las razones entre los lados cuando el triángulo crece?', 'Les rapports entre les côtés changent-ils quand le triangle s’agrandit ?'), {
  defaults: { factor: 1 }, height: 340,
  controls: st => exampleSlider(st, 'factor', exampleCopy('Scale factor', 'عامل التكبير', 'Factor de escala', 'Facteur d’échelle'), 0.5, 2, 0.25),
  draw(el, { factor }) {
    const [diagram, result] = CEX['right-triangle-ratios'].draw([factor]);
    setOut(el, 'factor', fmt(factor));
    return { picture: `<g transform="scale(2)">${diagram}</g>`, explanation: `$${result}$` };
  }
});

registerExample('discoverPi', T('Resize a circle and discover π', 'كبّر الدائرة وصغّرها واكتشف π', 'Cambia el tamaño de una circunferencia y descubre π', 'Redimensionner un cercle et découvrir π'),
  T('If you double the radius, does the ratio of circumference to diameter change?',
    'إذا ضاعفت نصف القطر، فهل تتغيّر نسبة المحيط إلى القطر؟', 'Si duplicas el radio, ¿cambia la razón entre la longitud de la circunferencia y el diámetro?', 'Si vous doublez le rayon, le rapport entre la circonférence et le diamètre change-t-il ?'), {
  defaults: { radius: 4, lastRadius: 4, previousRadius: null, revealed: false }, height: 485,
  controls: st => exampleSlider(st, 'radius', exampleCopy('Radius (cm)', 'نصف القطر (سم)', 'Radio (cm)', 'Rayon (cm)'), 1, 8) +
    exampleControls(exampleButton('reveal', exampleCopy('Show both ratios', 'أظهر النسبتين', 'Mostrar ambas razones', 'Montrer les deux rapports'))),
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
    setOut(el, 'radius', `${fmt(radius)} ${exampleCopy('cm', 'سم', 'cm', 'cm')}`);
    let picture = `<circle cx="${middle}" cy="${cy}" r="${r}" fill="none" stroke="${exampleInk}" stroke-width="3"/>` +
      examplePath(`M${middle - r} ${cy} H${middle + r}`, exampleBlue) +
      examplePath(`M${middle} ${cy} V${cy - r}`, exampleGreen) +
      exampleDot(middle, cy, exampleInk, 4) +
      exampleLabel(middle + 182, cy - r / 2, exampleCopy('Radius', 'نصف القطر', 'Radio', 'Rayon'), 23, exampleGreen) +
      examplePath(`M${middle + 6} ${cy - r / 2 - 5} H${middle + 119}`, exampleGreen, 'stroke-dasharray="3 4"') +
      exampleLabel(middle, 333, exampleCopy('Circumference laid flat', 'المحيط بعد فرده', 'Circunferencia extendida', 'Circonférence déroulée à plat'), 24) +
      exampleLabel(middle, 423, exampleCopy('One diameter', 'قطر واحد', 'Un diámetro', 'Un diamètre'), 24, exampleBlue) +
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
    const length = circumference.toFixed(6);
    const remainder = (circumference - 3 * diameter).toFixed(6);
    const pi = Math.PI.toFixed(8);
    const tail = (Math.PI - 3).toFixed(8);
    const revealButton = el.querySelector('[data-act="reveal"]');
    revealButton.setAttribute('aria-pressed', String(revealed));
    revealButton.textContent = revealed ? exampleCopy('Hide the ratios', 'أخفِ النسبتين', 'Ocultar las razones', 'Masquer les rapports') :
      exampleCopy('Show both ratios', 'أظهر النسبتين', 'Mostrar ambas razones', 'Montrer les deux rapports');
    const measurements = exampleCopy(
      `**Diameter**: $${diameter}$ cm\n**Circumference**: about $${length}$ cm.`,
      `**القطر**: $${diameter}$ سم\n**المحيط**: نحو $${length}$ سم.`, `**Diámetro**: $${diameter}$ cm\n**Circunferencia**: unos $${length}$ cm.`, `**Diamètre** : $${diameter}$ cm\n**Circonférence** : environ $${length}$ cm.`);
    let change = '';
    if (st.previousRadius !== null) {
      const delta = radius - st.previousRadius;
      const signed = value => value > 0 ? '+' + value : String(value);
      const diameterChange = signed(2 * delta);
      const circumferenceChange = signed(Number((2 * Math.PI * delta).toFixed(6)));
      change = exampleCopy(
        `**Change since the last step** ($r: ${st.previousRadius} → ${radius}$ cm). Diameter: $${diameterChange}$ cm. Circumference: $≈ ${circumferenceChange}$ cm.`,
        `**التغيّر عن الخطوة السابقة** ($r: ${st.previousRadius} → ${radius}$ سم). تغيّر القطر $${diameterChange}$ سم، وتغيّر المحيط نحو $${circumferenceChange}$ سم.`, `**Cambio desde el último paso** ($r: ${st.previousRadius} → ${radius}$ cm). Diámetro: $${diameterChange}$ cm. Circunferencia: $≈ ${circumferenceChange}$ cm.`, `**Changement depuis la dernière étape** ($r: ${st.previousRadius} → ${radius}$ cm). Diamètre : $${diameterChange}$ cm. Circonférence : $≈ ${circumferenceChange}$ cm.`);
    }
    const ratios = exampleCopy(
      `Three diameters add up to $${3 * diameter}$ cm. The green piece adds about $${remainder}$ cm.
**Circumference ÷ diameter** $= π ≈ 3 + ${tail} = ${pi}$.
**Circumference ÷ radius** $= 2π ≈ ${(2 * Math.PI).toFixed(8)}$.`,
      `مجموع أطوال الأقطار الثلاثة $${3 * diameter}$ سم. ويضيف الجزء الأخضر نحو $${remainder}$ سم.
**نسبة المحيط إلى القطر** $= π ≈ 3 + ${tail} = ${pi}$.
**نسبة المحيط إلى نصف القطر** $= 2π ≈ ${(2 * Math.PI).toFixed(8)}$.`, `Tres diámetros suman $${3 * diameter}$ cm. El trozo verde añade unos $${remainder}$ cm.
**Circunferencia ÷ diámetro** $= π ≈ 3 + ${tail} = ${pi}$.
**Circunferencia ÷ radio** $= 2π ≈ ${(2 * Math.PI).toFixed(8)}$.`, `Trois diamètres font ensemble $${3 * diameter}$ cm. Le morceau vert ajoute environ $${remainder}$ cm.
**Circonférence ÷ diamètre** $= π ≈ 3 + ${tail} = ${pi}$.
**Circonférence ÷ rayon** $= 2π ≈ ${(2 * Math.PI).toFixed(8)}$.`);
    const prompt = exampleCopy('Compare the two lines from the dashed starting mark, then reveal the ratios.',
      'قارن الخطّين بدءًا من العلامة المتقطّعة، ثم أظهر النسبتين.', 'Compara las dos líneas desde la marca inicial discontinua y luego muestra las razones.', 'Comparez les deux lignes à partir du repère en pointillés, puis affichez les rapports.');
    return { picture, explanation: [measurements, change, revealed ? ratios : prompt].filter(Boolean).join('\n') };
  }
});

registerExample('piPolygonBounds', T('Squeeze π between two polygons', 'احصر π بين مضلّعين', 'Encierra π entre dos polígonos', 'Encadrer π entre deux polygones'),
  T('What changes when you double the number of sides?', 'ماذا يتغيّر عندما تضاعف عدد الأضلاع؟', '¿Qué cambia cuando duplicas el número de lados?', 'Qu’est-ce qui change quand vous doublez le nombre de côtés ?'), {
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
    const picture = drawPolygon(165, radius, exampleBlue, exampleCopy('Inside', 'مضلّع داخلي', 'Dentro', 'Intérieur')) +
      drawPolygon(475, radius / Math.cos(halfAngle), exampleGreen, exampleCopy('Outside', 'مضلّع خارجي', 'Fuera', 'Extérieur'));
    const lower = (Math.floor(sides * Math.sin(halfAngle) * 1e6) / 1e6).toFixed(6);
    const upper = (Math.ceil(sides * Math.tan(halfAngle) * 1e6) / 1e6).toFixed(6);
    return { picture, explanation: exampleCopy(
      `With ${sides} sides and a circle of diameter 1, the perimeters give $${lower} < π < ${upper}$. The inside bound is rounded down and the outside bound is rounded up.`,
      `عند ${sides} ضلعًا ولدائرة قطرها ١، نحصل من المحيطين على $${lower} < π < ${upper}$. قرّبنا الحدّ الداخلي إلى الأسفل والخارجي إلى الأعلى.`, `Con ${sides} lados y una circunferencia de diámetro 1, los perímetros dan $${lower} < π < ${upper}$. La cota interior se redondea hacia abajo y la exterior, hacia arriba.`, `Avec ${sides} côtés et un cercle de diamètre 1, les périmètres donnent $${lower} < π < ${upper}$. La borne intérieure est arrondie par défaut et la borne extérieure par excès.`) };
  }
});

registerExample('binaryConversion', T('Turn a decimal number into binary', 'حوّل عدداً عشرياً إلى الثنائي', 'Convierte un número decimal en binario', 'Convertir un nombre décimal en binaire'),
  T('Increase the number by one. When does the next place turn on?', 'زد العدد واحداً. متى تصبح المنزلة التالية ١؟', 'Aumenta el número en uno. ¿Cuándo se enciende la siguiente posición?', 'Augmentez le nombre de un. Quand la place suivante s’allume-t-elle ?'), {
  defaults: { decimal: 13 }, height: 112,
  controls: st => exampleSlider(st, 'decimal', exampleCopy('Decimal number', 'العدد العشري', 'Número decimal', 'Nombre décimal'), 0, 63),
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
    const steps = divisions.join(exampleCopy(' → ', ' ← ', ' → ', ' → '));
    const sum = weights.filter((_, index) => digits[index] === '1').join(' + ') || '0';
    return { picture, explanation: exampleCopy(
      `**Read the remainders in reverse order.** In each step, the last number is the remainder. ${steps}. Reading from the last step to the first gives $(${binary})₂$. The highlighted places add to $${sum} = ${decimal}$. Extra zeros on the left keep all six places visible.`,
      `**اقرأ البواقي من الخطوة الأخيرة إلى الأولى.** آخر عدد في كل خطوة هو الباقي. ${steps}. بهذه القراءة نحصل على $(${binary})₂$. مجموع قيم المنازل الملوّنة هو $${sum} = ${decimal}$. الأصفار على يسار العدد تُبقي المنازل الست ظاهرة.`, `**Lee los restos en orden inverso.** En cada paso, el último número es el resto. ${steps}. Al leer del último paso al primero se obtiene $(${binary})₂$. Las posiciones resaltadas suman $${sum} = ${decimal}$. Los ceros añadidos a la izquierda mantienen visibles las seis posiciones.`, `**Lisez les restes dans l’ordre inverse.** À chaque étape, le dernier nombre est le reste. ${steps}. En lisant de la dernière étape à la première, on obtient $(${binary})₂$. Les places mises en évidence ont pour somme $${sum} = ${decimal}$. Les zéros ajoutés à gauche gardent les six places visibles.`) };
  }
});

const numberSetCases = [
  ['0', 0, T('We include zero in the natural numbers here. It is also an integer, rational, real.',
    'نضمّ الصفر هنا إلى الأعداد الطبيعية. وهو أيضاً عدد صحيح ونسبي وحقيقي.', 'Aquí incluimos el cero entre los números naturales. También es entero, racional y real.', 'Ici, nous comptons zéro parmi les nombres naturels. C’est aussi un nombre entier, rationnel, réel.')],
  ['−3', 1, T('Three steps below zero gives an integer. You can write it as −3/1, so it is also rational.',
    'ثلاث خطوات تحت الصفر تعطي عدداً صحيحاً. ويمكن كتابته −3/1، فهو أيضاً نسبي.', 'Tres pasos por debajo del cero dan un entero. Puedes escribirlo como −3/1, así que también es racional.', 'Trois pas au-dessous de zéro donnent un nombre entier. On peut l’écrire −3/1 : il est donc aussi rationnel.')],
  ['½', 2, T('A half is a ratio of two integers. It falls between 0 and 1, so it is rational and outside the integers.',
    'النصف نسبة بين عددين صحيحين. يقع بين ٠ و١، فهو نسبي ويقع خارج مجموعة الأعداد الصحيحة.', 'Un medio es un cociente de dos enteros. Está entre 0 y 1, así que es racional pero no entero.', 'Un demi est un rapport de deux entiers. Il est entre 0 et 1 : il est donc rationnel, mais pas entier.')],
  ['√2', 3, T('The diagonal of a unit square has length √2. It lies on the real number line and cannot be written as a fraction of integers.',
    'قطر المربّع الذي طول ضلعه ١ يساوي √2. يقع على خط الأعداد الحقيقية ولا يمكن كتابته في صورة كسر من عددين صحيحين.', 'La diagonal de un cuadrado unitario mide √2. Está en la recta de los números reales y no se puede escribir como fracción de enteros.', 'La diagonale d’un carré unité mesure √2. Ce nombre est sur la droite des réels et ne peut pas s’écrire comme une fraction d’entiers.')],

];

registerExample('numberSetMap', T('Find a home for each number', 'أين يقع كل عدد؟', 'Encuentra el lugar de cada número', 'Trouver une place pour chaque nombre'),
  T('Which boxes contain the number? Choose a number to check.', 'أي الأُطر تحتوي العدد؟ اختر عدداً للتحقّق.', '¿Qué cajas contienen el número? Elige un número para comprobarlo.', 'Quelles boîtes contiennent le nombre ? Choisissez un nombre pour vérifier.'), {
  defaults: { selected: 0 }, height: 322,
  controls: st => exampleChoices('pick', numberSetCases.map(([label], index) => [index, label]), st.selected),
  act(action, value, st) {
    if (action === 'pick') st.selected = +value;
  },
  draw(el, { selected }) {
    setSeg(el, 'pick', selected);
    const [label, region, description] = numberSetCases[selected];
    const sets = ['ℝ', 'ℚ', 'ℤ', 'ℕ'];
    const positions = [[320, 222], [225, 152], [276, 102], [575, 155]];
    const picture = sets.map((name, index) => {
      const x = 26 + index * 35, y = 16 + index * 53;
      const includesNumber = index <= 3 - region;
      const color = includesNumber ? exampleBlue : 'var(--muted)';
      return exampleBox(x, y, 588 - index * 100, 292 - index * 61, 'none',
        `rx="9" stroke="${color}" stroke-width="${includesNumber ? 4 : 1}"`) +
        exampleLabel(x + 20, y + 28, name, 24, color);
    }).join('') + exampleLabel(...positions[region], label, 30);
    return { picture, explanation: L(description) };
  }
});


registerExample('scaleLadder', T('Zoom from a hair to Earth', 'كبّر المقياس من شعرة إلى الأرض', 'Del grosor de un cabello a la Tierra', 'Zoomer d’un cheveu à la Terre'),
  T('How many tenfold steps separate the two scales?', 'كم خطوة عشرية تفصل بين المقياسين؟', '¿Cuántos pasos de diez en diez veces separan las dos escalas?', 'Combien d’étapes d’un facteur dix séparent les deux échelles ?'), {
  defaults: { power: -4 },
  controls: st => exampleSlider(st, 'power', exampleCopy('Power of ten', 'قوة العدد عشرة', 'Potencia de diez', 'Puissance de dix'), -4, 7),
  draw(el, { power }) {
    setOut(el, 'power', power);
    const landmarks = {
      '-4': ['◜', T('Hair width', 'عرض شعرة', 'Grosor de un cabello', 'Largeur d’un cheveu')], '-3': ['🐜', T('Small ant', 'نملة صغيرة', 'Hormiga pequeña', 'Petite fourmi')],
      '-1': ['✋', T('Hand width', 'عرض اليد', 'Ancho de una mano', 'Largeur d’une main')], '1': ['🏠', T('House', 'منزل', 'Casa', 'Maison')],
      '4': ['🏙', T('City width', 'عرض مدينة', 'Ancho de una ciudad', 'Largeur d’une ville')], '7': ['🌍', T('Earth diameter', 'قطر الأرض', 'Diámetro de la Tierra', 'Diamètre de la Terre')]
    };
    const found = landmarks[power];
    const x = i => 32 + (i + 4) * 52;
    let picture = examplePath('M32 177 H604', 'var(--muted)') + examplePath(`M32 177 H${x(power)}`, exampleBlue);
    for (let i = -4; i <= 7; i++) {
      picture += exampleDot(x(i), 177, i <= power ? exampleBlue : 'var(--muted)', i === power ? 9 : 4) +
        exampleLabel(x(i), 211, String(i), 18);
    }
    picture += exampleLabel(320, 83, found?.[0] || '×10', 52, exampleBlue) +
      exampleLabel(320, 133, found ? L(found[1]) : exampleCopy('Between the pictured scales', 'بين المقاييس المرسومة', 'Entre las escalas ilustradas', 'Entre les échelles illustrées'), 23);
    return { picture, explanation: exampleCopy(
      `${power + 4} tenfold steps from the starting scale. This scale is about $10^{${power}}$ m.`,
      `عدد الخطوات العشرية من البداية هو ${power + 4}. هذا المقياس نحو $10^{${power}}$ متر.`, `${power + 4} pasos de diez veces desde la escala inicial. Esta escala es de aproximadamente $10^{${power}}$ m.`, `${power + 4} étapes d’un facteur dix depuis l’échelle de départ. Cette échelle est d’environ $10^{${power}}$ m.`) };
  }
});

registerExample('factorTiles', T('Build the rectangle with algebra tiles', 'كوّن المستطيل ببطاقات الجبر', 'Construye el rectángulo con fichas algebraicas', 'Construire le rectangle avec des tuiles algébriques'),
  T('Choose how many strips go on each side. Can all six unit squares fill the corner?', 'اختر عدد الأشرطة في كل جهة. هل تملأ المربّعات الستة الركن؟', 'Elige cuántas tiras van en cada lado. ¿Pueden los seis cuadrados unitarios llenar la esquina?', 'Choisissez combien de bandes vont de chaque côté. Les six carrés unités peuvent-ils tous remplir le coin ?'), {
  defaults: { split: 1 }, height: 284,
  controls: st => exampleSlider(st, 'split', exampleCopy('Strips on the right', 'الأشرطة على اليمين', 'Tiras a la derecha', 'Bandes à droite'), 1, 4),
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
      `مجموع الأشرطة $5$ ومساحة الركن $6$. المستطيل المكتمل هو $(x+${split})(x+${down})$.`, `Las tiras suman $5$ y la esquina es $6$. El rectángulo terminado es $(x+${split})(x+${down})$.`, `Les bandes ont pour somme $5$ et le coin vaut $6$. Le rectangle terminé est $(x+${split})(x+${down})$.`) : exampleCopy(
      `This corner needs ${slots} squares. You have six. Try another split.`, `هذا الركن يحتاج ${slots} مربّعات ولدينا ٦. جرّب توزيعاً آخر.`, `Esta esquina necesita ${slots} cuadrados. Tienes seis. Prueba otro reparto.`, `Ce coin demande ${slots} carrés. Vous en avez six. Essayez une autre répartition.`) };
  }
});

registerExample('driveAsymptotes', T('Move along the travel-time graph', 'تحرّك على منحنى زمن الرحلة', 'Recorre la gráfica del tiempo de viaje', 'Se déplacer sur la courbe du temps de trajet'),
  T('What happens near zero speed? Can higher speed make the time zero?', 'ماذا يحدث قرب سرعة الصفر؟ هل تجعل زيادة السرعة زمن الرحلة صفراً؟', '¿Qué ocurre cerca de la velocidad cero? ¿Puede una velocidad mayor hacer que el tiempo sea cero?', 'Que se passe-t-il près de la vitesse nulle ? Une vitesse plus grande peut-elle rendre le temps nul ?'), {
  defaults: { speed: 60 }, height: 292,
  controls: st => exampleSlider(st, 'speed', exampleCopy('Speed (km/h)', 'السرعة (كم/س)', 'Velocidad (km/h)', 'Vitesse (km/h)'), 1, 180),
  draw(el, { speed }) {
    setOut(el, 'speed', speed);
    const { X, Y, s } = plotFrame([0, 180], [0, 125], { xstep: 30, ystep: 25 });
    const d = Array.from({ length: 180 }, (_, i) => `${i ? 'L' : 'M'}${X(i + 1)} ${Y(120 / (i + 1))}`).join(' ');
    return { picture: s + examplePath(d, exampleBlue) +
      examplePath(`M${X(speed)} ${Y(0)} V${Y(120 / speed)} H${X(0)}`, exampleGreen, 'stroke-dasharray="6 5"') +
      exampleDot(X(speed), Y(120 / speed), exampleGreen) +
      exampleLabel(91, 18, exampleCopy('Hours', 'الساعات', 'Horas', 'Heures')) + exampleLabel(548, 264, exampleCopy('km/h', 'كم/س', 'km/h', 'km/h')),
      explanation: exampleCopy(`Travel time $=120/${speed}≈${fmt(120 / speed, 3)}$ hours.`,
        `زمن الرحلة $=120/${speed}≈${fmt(120 / speed, 3)}$ ساعة.`, `Tiempo de viaje $=120/${speed}≈${fmt(120 / speed, 3)}$ horas.`, `Temps de trajet $=120/${speed}≈${fmt(120 / speed, 3)}$ heures.`) };
  }
});

registerExample('quartileLineup', T('Sort 20 students and reveal the box', 'رتّب ٢٠ طالباً ثم أظهر الصندوق', 'Ordena a 20 estudiantes y muestra la caja', 'Classer 20 élèves et révéler la boîte'),
  T('Which two groups lie inside the box?', 'أي مجموعتين تقعان داخل الصندوق؟', '¿Qué dos grupos quedan dentro de la caja?', 'Quels sont les deux groupes à l’intérieur de la boîte ?'), {
  defaults: { stage: 0 }, height: 278,
  controls: st => exampleChoices('stage', [[0, exampleCopy('Unsorted', 'قبل الترتيب', 'Sin ordenar', 'Non classés')], [1, exampleCopy('Sort', 'رتّب', 'Ordenar', 'Classer')],
    [2, exampleCopy('Show quartiles', 'أظهر الربيعات', 'Mostrar los cuartiles', 'Montrer les quartiles')]], st.stage),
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
      'يغطي الصندوق الأخضر أطوال الطلاب العشرة في الوسط. كل ربيع هو متوسط طولين متجاورين عند حد مجموعتين.', 'La caja verde abarca las diez alturas centrales. Cada cuartil está a medio camino entre las alturas vecinas en el límite de un grupo.', 'La boîte verte couvre les dix tailles du milieu. Chaque quartile est à mi-chemin entre les tailles voisines à la limite d’un groupe.')
      : exampleCopy('Compare the heights, then reveal the group boundaries.', 'قارن الأطوال ثم أظهر حدود المجموعات.', 'Compara las alturas y luego muestra los límites de los grupos.', 'Comparez les tailles, puis révélez les limites des groupes.') };
  }
});

registerExample('coldCubes', T('Add or remove temperature cubes', 'أضف مكعبات الحرارة أو أزلها', 'Añade o quita cubos de temperatura', 'Ajouter ou retirer des cubes de température'),
  T('Will pulling out a cold cube make the reading higher or lower?', 'عند إزالة مكعب بارد، هل ترتفع درجة الحرارة أم تنخفض؟', 'Si sacas un cubo frío, ¿la lectura sube o baja?', 'Retirer un cube froid fera-t-il monter ou descendre la température affichée ?'), {
  defaults: { cold: 0, hot: 0, last: '' },
  controls: () => exampleControls(
    exampleButton('cold', exampleCopy('Add cold', 'أضف بارداً', 'Añadir frío', 'Ajouter froid'), 1), exampleButton('cold', exampleCopy('Remove cold', 'أزل بارداً', 'Quitar frío', 'Retirer froid'), -1),
    exampleButton('hot', exampleCopy('Add hot', 'أضف ساخناً', 'Añadir calor', 'Ajouter chaud'), 1), exampleButton('hot', exampleCopy('Remove hot', 'أزل ساخناً', 'Quitar calor', 'Retirer chaud'), -1),
    exampleButton('reset', exampleCopy('Reset', 'ابدأ من جديد', 'Reiniciar', 'Réinitialiser'))),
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
    return { picture, explanation: st.last ? '$' + st.last + '$' : exampleCopy('Temperature = 0°.', 'درجة الحرارة ٠°.', 'Temperatura = 0°.', 'Température = 0°.') };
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

registerExample('backwardsFilm', T('Play the walk forwards or backwards', 'شغّل فيلم المشي إلى الأمام أو بالعكس', 'Reproduce la caminata hacia delante o hacia atrás', 'Passer la marche en avant ou en arrière'),
  T('Which direction will you see after reversing both the walk and the film?', 'ما الاتجاه الظاهر إذا عكست المشي والعرض معاً؟', '¿Qué sentido verás después de invertir tanto la caminata como la película?', 'Quel sens verrez-vous après avoir inversé à la fois la marche et le film ?'), {
  defaults: { walk: 1, film: 1, progress: 1, playing: false },
  controls: st => exampleControls(
    seg('walk', [[1,exampleCopy('Walk forwards','امشِ للأمام', 'Caminar hacia delante', 'Marcher en avant')],[-1,exampleCopy('Walk backwards','امشِ للخلف', 'Caminar hacia atrás', 'Marcher en arrière')]], st.walk),
    seg('film', [[1,exampleCopy('Normal playback','عرض عادي', 'Reproducción normal', 'Lecture normale')],[-1,exampleCopy('Reverse playback','عرض عكسي', 'Reproducción inversa', 'Lecture inversée')]], st.film),
    exampleButton('play', exampleCopy('Play walk', 'شغّل المشي', 'Reproducir la caminata', 'Lancer la marche'))),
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
    return { picture, explanation: movement === 1 ? exampleCopy('The person appears to move forwards.', 'يبدو الشخص وكأنه يتحرّك إلى الأمام.', 'La persona parece avanzar.', 'La personne semble avancer.')
      : exampleCopy('The person appears to move backwards.', 'يبدو الشخص وكأنه يتحرّك إلى الخلف.', 'La persona parece retroceder.', 'La personne semble reculer.') };
  }
});

registerExample('paperFolds', T('Refold the shaded paper', 'أعد طيّ الورقة المظلّلة', 'Vuelve a doblar el papel sombreado', 'Replier la feuille colorée'),
  T('Will another fold change how much paper is shaded?', 'هل يغيّر طيّ الورقة مرة أخرى مقدار المساحة المظلّلة؟', '¿Otro doblez cambiará la cantidad de papel sombreado?', 'Un pli de plus changera-t-il la quantité de papier colorée ?'), {
  defaults: { folds: 1 },
  controls: st => exampleSlider(st, 'folds', exampleCopy('New horizontal bands', 'عدد الصفوف الأفقية', 'Nuevas franjas horizontales', 'Nouvelles bandes horizontales'), 1, 4),
  draw(el, { folds }) {
    setOut(el, 'folds', folds);
    let picture = exampleBox(84, 32, 472, 168, 'var(--card)', 'stroke="var(--ink)" stroke-width="2"') +
      exampleBox(85, 33, 353, 166, '#99f6e4');
    for (let i = 1; i < 4; i++) picture += examplePath(`M${84 + i * 118} 32 V200`);
    for (let i = 1; i < folds; i++) picture += examplePath(`M84 ${32 + 168 * i / folds} H556`, exampleBlue, 'stroke-dasharray="8 5"');
    return { picture, explanation: exampleCopy(
      `The same shaded area is $[[3|4]] = [[${3 * folds}|${4 * folds}]]$.`,
      `المساحة المظلّلة نفسها تساوي $[[3|4]] = [[${3 * folds}|${4 * folds}]]$.`, `La misma área sombreada es $[[3|4]] = [[${3 * folds}|${4 * folds}]]$.`, `La même aire colorée est $[[3|4]] = [[${3 * folds}|${4 * folds}]]$.`) };
  }
});

registerExample('guessHalves', T('Play: cut the range in half', 'العب: اقسم نطاق التخمين إلى نصفين', 'Juego: reduce el rango a la mitad', 'Jeu : couper l’intervalle en deux'),
  T('How many yes-or-no answers do you need to identify the secret number?', 'كم إجابة بنعم أو لا تحتاج لتحديد العدد السرّي؟', '¿Cuántas respuestas de sí o no necesitas para identificar el número secreto?', 'De combien de réponses oui ou non avez-vous besoin pour identifier le nombre secret ?'), {
  defaults: { maximum: 1000, lo: 1, hi: 1000, count: 0, secret: 731 }, height: 270,
  controls: st => exampleChoices('range', [[64,'64'],[1000,'1,000'],[1000000,'1,000,000']], st.maximum) +
    exampleControls(exampleButton('ask', exampleCopy('Ask about the midpoint', 'اسأل عن المنتصف', 'Preguntar por el punto medio', 'Demander pour le milieu')), exampleButton('again', exampleCopy('New number', 'عدد جديد', 'Nuevo número', 'Nouveau nombre'))),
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
      `«هل العدد ${st.last.mid} أو أقل؟» ${st.last.yes ? 'نعم' : 'لا'}. `, `«¿Como máximo ${st.last.mid}?» ${st.last.yes ? 'Sí' : 'No'}. `, `« Au plus ${st.last.mid} ? » ${st.last.yes ? 'Oui' : 'Non'}. `) : '';
    return { picture, explanation: last + exampleCopy(
      `Questions asked: ${st.count}. Possibilities left: ${st.hi - st.lo + 1}. Worst case: ${n} questions because $2^{${n}}≥${st.maximum}$.`,
      `عدد الأسئلة: ${st.count}. الاحتمالات الباقية: ${st.hi - st.lo + 1}. نحتاج في أسوأ الحالات إلى ${n} سؤالاً لأن $2^{${n}}≥${st.maximum}$.`, `Preguntas hechas: ${st.count}. Posibilidades restantes: ${st.hi - st.lo + 1}. Peor caso: ${n} preguntas, porque $2^{${n}}≥${st.maximum}$.`, `Questions posées : ${st.count}. Possibilités restantes : ${st.hi - st.lo + 1}. Pire cas : ${n} questions, car $2^{${n}}≥${st.maximum}$.`) };
  }
});

registerExample('reverseMachine', T('Run the machine in both directions', 'شغّل آلة الأعداد في الاتجاهين', 'Usa la máquina en ambos sentidos', 'Faire marcher la machine dans les deux sens'),
  T('Which operation must you undo first?', 'أيّ عملية تتراجع عنها أولاً؟', '¿Qué operación debes deshacer primero?', 'Quelle opération faut-il annuler en premier ?'), {
  defaults: { number: 7, reverse: 0, stage: 2 },
  controls: st => exampleControls(exampleButton('reverse', exampleCopy('Reverse direction', 'اعكس الاتجاه', 'Invertir el sentido', 'Inverser le sens')),
    exampleButton('step', exampleCopy('Next step', 'الخطوة التالية', 'Paso siguiente', 'Étape suivante'))) +
    exampleSlider(st, 'number', exampleCopy('Starting number', 'العدد في البداية', 'Número inicial', 'Nombre de départ'), Math.min(0, st.number), Math.max(40, st.number), .5),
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
    let picture = exampleLabel(320, 42, reverse ? exampleCopy('Undo the shoes, then the socks', 'اخلع الحذاء ثم الجوارب', 'Quítate los zapatos y luego los calcetines', 'Enlevez les chaussures, puis les chaussettes')
      : exampleCopy('Put on the socks, then the shoes', 'البس الجوارب ثم الحذاء', 'Ponte los calcetines y luego los zapatos', 'Mettez les chaussettes, puis les chaussures'), 24);
    for (let i = 0; i < 3; i++) {
      const x = 112 + 208 * i;
      picture += exampleBox(x - 54, 105, 108, 58, 'var(--predict-bg)', 'rx="10"') +
        exampleLabel(x, 143, i <= stage ? fmt(values[i]) : '…', 27);
      if (i < 2) {
        const names = reverse ? ['÷2', '−3'] : ['+3', '×2'];
        picture += exampleLabel(x+104, 108, names[i], 24, exampleBlue) + examplePath(`M${x+59} 133 h89 l-9 -7 m9 7 l-9 7`, exampleBlue);
      }
    }
    return { picture, explanation: reverse ? exampleCopy('Undo doubling first, then undo addition.', 'تراجع عن المضاعفة أولاً ثم عن الجمع.', 'Deshaz primero la duplicación y luego la suma.', 'Annulez d’abord le doublement, puis l’addition.')
      : exampleCopy('Add three, then double the result.', 'أضف ثلاثة ثم ضاعف الناتج.', 'Suma tres y luego duplica el resultado.', 'Ajoutez trois, puis doublez le résultat.') };
  }
});

registerExample('circleSlices', T('Rearrange the circular sectors', 'أعد ترتيب قطاعات الدائرة', 'Reordena los sectores del círculo', 'Réarranger les secteurs du disque'),
  T('What happens to the two wavy edges when you make more slices?', 'ماذا يحدث للحافتين المنحنيتين عند زيادة عدد القطاعات؟', '¿Qué les pasa a los dos bordes ondulados cuando haces más porciones?', 'Que deviennent les deux bords ondulés quand vous faites plus de parts ?'), {
  defaults: { power: 4, mix: 0, playing: false }, height: 280,
  controls: st => exampleSlider(st, 'power', exampleCopy('Number of sectors', 'عدد القطاعات', 'Número de sectores', 'Nombre de secteurs'), 2, 6) +
    exampleControls(exampleButton('rearrange', exampleCopy('Circle ↔ Row', 'دائرة ↔ صف', 'Círculo ↔ Fila', 'Disque ↔ rangée'))),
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
    picture += exampleLabel(144, 254, exampleCopy('Original circle', 'الدائرة الأصلية', 'Círculo original', 'Disque de départ'), 23);
    if (st.mix > .98) {
      picture += examplePath(`M325 198 H${325+n*step}`, exampleBlue) +
        exampleLabel(325+n*step/2, 233, '≈ πr', 24) +
        examplePath(`M${345+n*step} 94 V${94+reach}`, exampleBlue) +
        exampleLabel(370+n*step, 140, '≈ r', 22);
    }
    return { picture, explanation: exampleCopy(
      `${n} equal sectors. The more sectors, the closer the strip is to a rectangle of area $πr×r=πr²$.`,
      `عدد القطاعات المتساوية ${n}. كلما زاد عددها اقترب الصف من مستطيل مساحته $πr×r=πr²$.`, `${n} sectores iguales. Cuantos más sectores, más se parece la tira a un rectángulo de área $πr×r=πr²$.`, `${n} secteurs égaux. Plus il y a de secteurs, plus la bande est proche d’un rectangle d’aire $πr×r=πr²$.`) };
  }
});

const symmetryShapes = [
  { name: T('Square', 'مربّع', 'Cuadrado', 'Carré'), points: [[-65, -65], [65, -65], [65, 65], [-65, 65]] },
  { name: T('Rectangle', 'مستطيل', 'Rectángulo', 'Rectangle'), points: [[-93, -51], [93, -51], [93, 51], [-93, 51]] },
  { name: T('Equilateral triangle', 'مثلث متساوي الأضلاع', 'Triángulo equilátero', 'Triangle équilatéral'), points: [[0, -88], [44 * Math.sqrt(3), 44], [-44 * Math.sqrt(3), 44]] },
  { name: T('Scalene triangle', 'مثلث مختلف الأضلاع', 'Triángulo escaleno', 'Triangle scalène'), points: [[-20, -77], [94, 35], [-74, 42]] }
];

registerExample('symmetryLab', T('Try a reflection or a rotation', 'جرّب انعكاسًا أو دورانًا', 'Prueba una reflexión o un giro', 'Essayer une réflexion ou une rotation'),
  T('Does the transformed outline cover the original exactly?', 'هل ينطبق الحدّ الجديد تمامًا على الشكل الأصلي؟', '¿El contorno transformado cubre exactamente el original?', 'Le contour transformé recouvre-t-il exactement la figure de départ ?'), {
  defaults: { shape: 0, mode: 'reflect', axis: 90, turn: 90 }, height: 284,
  controls: st => exampleChoices('shape', symmetryShapes.map(({ name }, index) => [index, L(name)]), st.shape) +
    exampleChoices('mode', [['reflect', exampleCopy('Reflect', 'انعكاس', 'Reflejar', 'Réfléchir')], ['rotate', exampleCopy('Rotate', 'دوران', 'Girar', 'Tourner')]], st.mode) +
    `<div data-symmetry-axis>${exampleSlider(st, 'axis', exampleCopy('Axis angle', 'زاوية المحور', 'Ángulo del eje', 'Angle de l’axe'), 0, 180, 15)}</div>
     <div data-symmetry-turn>${exampleSlider(st, 'turn', exampleCopy('Clockwise turn', 'الدوران مع عقارب الساعة', 'Giro en sentido horario', 'Rotation horaire'), 0, 360, 15)}</div>`,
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
      exampleCopy('The outlines match. This move is a symmetry of the shape.', 'انطبق الحدّان. هذه الحركة تماثل للشكل.', 'Los contornos coinciden. Este movimiento es una simetría de la figura.', 'Les contours coïncident. Ce mouvement est une symétrie de la figure.') :
      exampleCopy('The two outlines do not match. Try another angle.', 'لم ينطبق الحدّان. جرّب زاوية أخرى.', 'Los dos contornos no coinciden. Prueba otro ángulo.', 'Les deux contours ne coïncident pas. Essayez un autre angle.');
    return { picture, explanation: exampleCopy('Blue is the original. The green dashed outline is the transformed shape. ',
      'الأزرق هو الشكل الأصلي. والحدّ الأخضر المتقطّع هو الشكل بعد التحويل. ', 'El azul es el original. El contorno verde discontinuo es la figura transformada. ', 'En bleu, la figure de départ. Le contour vert en pointillés est la figure transformée. ') + result };
  }
});

registerExample('levelStacks', T('Move one cube at a time', 'انقل مكعباً في كل خطوة', 'Mueve un cubo a la vez', 'Déplacer un cube à la fois'),
  T('Will the dashed fair-share line move when you transfer a cube?', 'هل يتحرّك خط النصيب العادل المتقطّع عند نقل مكعب؟', '¿Se moverá la línea discontinua del reparto equitativo cuando pases un cubo?', 'La ligne pointillée du partage équitable bougera-t-elle quand vous déplacez un cube ?'), {
  defaults: { stacks: [3,7,8,10,12], moves: 0 },
  controls: () => exampleControls(exampleButton('move', exampleCopy('Move a cube', 'انقل مكعباً', 'Mover un cubo', 'Déplacer un cube')),
    exampleButton('reset', exampleCopy('Reset', 'ابدأ من جديد', 'Reiniciar', 'Réinitialiser'))),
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
      `٤٠ مكعباً ÷ ٥ أبراج = ٨ مكعبات لكل برج. عدد النقلات: ${st.moves}.`, `40 cubos ÷ 5 torres = 8 cubos por torre. Movimientos: ${st.moves}.`, `40 cubes ÷ 5 piles = 8 cubes par pile. Déplacements : ${st.moves}.`) };
  }
});

registerExample('soupSample', T('Stir the soup and taste a sample', 'حرّك الحساء وتذوّق عيّنة', 'Remueve la sopa y prueba una muestra', 'Remuer la soupe et goûter un échantillon'),
  T('How does stirring change the result of a spoonful from the surface?', 'كيف يغيّر التحريك نتيجة أخذ ملعقة من السطح؟', '¿Cómo cambia remover el resultado de una cucharada tomada de la superficie?', 'Comment le fait de remuer change-t-il le contenu d’une cuillerée prise à la surface ?'), {
  defaults: { spoon: 8, bites: [], pot: [] }, height: 254,
  controls: st => exampleControls(exampleButton('stir', exampleCopy('Stir', 'حرّك', 'Remover', 'Remuer')),
    exampleButton('taste', exampleCopy('Taste', 'تذوّق', 'Probar', 'Goûter')), exampleButton('reset', exampleCopy('Reset', 'ابدأ من جديد', 'Reiniciar', 'Réinitialiser'))) +
    exampleSlider(st, 'spoon', exampleCopy('Pieces per spoonful', 'عدد القطع في الملعقة', 'Trozos por cucharada', 'Morceaux par cuillerée'), 4, 20, 4),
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
      exampleLabel(475, 47, exampleCopy('Spoonful', 'ملعقة', 'Cucharada', 'Cuillerée'), 24) +
      st.bites.map((c,i) => exampleDot(412 + (i % 5)*34, 77 + Math.floor(i/5)*30, colors[c], 8)).join('') +
      exampleLabel(475, 215, exampleCopy('Whole pot: 40% orange', 'القدر: ٤٠٪ برتقالي', 'Olla entera: 40% naranja', 'Casserole entière : 40 % d’orange'), 19);
    const count = st.bites.reduce((n,b) => n+b, 0);
    return { picture, explanation: st.bites.length ? exampleCopy(
      `Orange in the sample: ${count}/${st.bites.length} = ${fmt(100*count/st.bites.length,1)}%. In the whole pot: 40%.`,
      `البرتقالي في العيّنة: ${count}/${st.bites.length} = ${fmt(100*count/st.bites.length,1)}٪. في القدر كله: ٤٠٪.`, `Naranja en la muestra: ${count}/${st.bites.length} = ${fmt(100*count/st.bites.length,1)}%. En la olla entera: 40%.`, `Orange dans l’échantillon : ${count}/${st.bites.length} = ${fmt(100*count/st.bites.length,1)} %. Dans la casserole entière : 40 %.`)
      : exampleCopy('Taste a spoonful to compare the sample and population.', 'تذوّق ملعقة لتقارن العيّنة بالمجتمع كله.', 'Prueba una cucharada para comparar la muestra con la población.', 'Goûtez une cuillerée pour comparer l’échantillon et la population.') };
  }
});

registerExample('positiveTest', T('Find the positive tests among 1,000 people', 'ابحث عن نتائج الفحص الإيجابية بين ١٠٠٠ شخص', 'Encuentra las pruebas positivas entre 1000 personas', 'Trouver les tests positifs parmi 1000 personnes'),
  T('When you know the test is positive, which group belongs in the denominator?', 'إذا عرفت أن نتيجة الفحص إيجابية، فأي مجموعة نستخدم في المقام؟', 'Cuando sabes que la prueba es positiva, ¿qué grupo va en el denominador?', 'Quand on sait que le test est positif, quel groupe va au dénominateur ?'), {
  defaults: { prevalence: 10, positive: 0 }, height: 292,
  controls: st => exampleChoices('prevalence', [[10,exampleCopy('10 people with the condition', '١٠ أشخاص لديهم الحالة', '10 personas con la enfermedad', '10 personnes malades')],
    [500,exampleCopy('500 people with the condition', '٥٠٠ شخص لديهم الحالة', '500 personas con la enfermedad', '500 personnes malades')]], st.prevalence) +
    exampleChoices('positive', [[0,exampleCopy('Everyone', 'الجميع', 'Todos', 'Tout le monde')],[1,exampleCopy('Positive tests only', 'النتائج الإيجابية فقط', 'Solo pruebas positivas', 'Tests positifs seulement')]], st.positive),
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
    const labels = [exampleCopy('Positive','إيجابي', 'Positiva', 'Positif'), exampleCopy('Negative','سلبي', 'Negativa', 'Négatif')];
    labels.forEach((label,i) => { picture += exampleLabel(493+i*91,64,label,16); });
    [exampleCopy('Condition','الحالة', 'Con la enfermedad', 'Malade'),exampleCopy('No condition','دون الحالة', 'Sin la enfermedad', 'Non malade')].forEach((label,i) => {
      const y = 113+i*60, row = i ? [falsePositive, healthy-falsePositive] : [truePositive,sick-truePositive];
      picture += exampleLabel(400,y,label,16) + row.map((count,j) =>
        exampleBox(452+j*92,y-24,82,38,j === 0 ? 'var(--predict-bg)' : 'var(--card)','stroke="var(--line)"') +
        exampleLabel(493+j*92,y+2,String(count),21)).join('');
    });
    return { picture, explanation: exampleCopy(
      `Among positive tests, $[[${truePositive}|${truePositive + falsePositive}]]≈${fmt(100*truePositive/(truePositive+falsePositive),1)}%$ have the condition. This is an illustrative model.`,
      `بين أصحاب النتيجة الإيجابية، نسبة من لديهم الحالة هي $[[${truePositive}|${truePositive + falsePositive}]]≈${fmt(100*truePositive/(truePositive+falsePositive),1)}%$. هذا نموذج توضيحي.`, `Entre las pruebas positivas, $[[${truePositive}|${truePositive + falsePositive}]]≈${fmt(100*truePositive/(truePositive+falsePositive),1)}%$ tienen la enfermedad. Es un modelo ilustrativo.`, `Parmi les tests positifs, $[[${truePositive}|${truePositive + falsePositive}]]≈${fmt(100*truePositive/(truePositive+falsePositive),1)}%$ des personnes ont la maladie. C’est un modèle donné à titre d’illustration.`) };
  }
});

registerExample('secantZoom', T('Zoom around (1, 1)', 'كبّر الرسم حول النقطة (1, 1)', 'Amplía alrededor de (1, 1)', 'Zoomer autour de (1, 1)'),
  T('What happens to the secant slope as the neighbouring point gets closer?', 'ماذا يحدث لميل القاطع عندما تقترب النقطة المجاورة؟', '¿Qué le pasa a la pendiente de la secante cuando el punto vecino se acerca?', 'Que devient la pente de la sécante quand le point voisin se rapproche ?'), {
  defaults: { zoom: 1 }, height: 280,
  controls: st => exampleSlider(st,'zoom',exampleCopy('Zoom level', 'مستوى التكبير', 'Nivel de ampliación', 'Niveau de zoom'),0,4),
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
      exampleLabel(511,y(2+h)-16,'x = '+fmt(1+h,4)) + exampleLabel(111,244,exampleCopy('Tangent', 'المماس', 'Tangente', 'Tangente'),20,exampleGreen),
      explanation: exampleCopy(`Neighbour step $h=${fmt(h,4)}$. Secant slope $=2+h=${fmt(2+h,4)}$. Tangent slope $=2$.`,
        `خطوة الجار $h=${fmt(h,4)}$. ميل القاطع $=2+h=${fmt(2+h,4)}$. ميل المماس $=2$.`, `Paso al vecino $h=${fmt(h,4)}$. Pendiente de la secante $=2+h=${fmt(2+h,4)}$. Pendiente de la tangente $=2$.`, `Écart au point voisin $h=${fmt(h,4)}$. Pente de la sécante $=2+h=${fmt(2+h,4)}$. Pente de la tangente $=2$.`) };
  }
});

registerExample('decimalGap', T('Zoom into the gap to 1', 'كبّر الفجوة حتى العدد ١', 'Amplía el hueco que falta hasta 1', 'Zoomer sur l’écart jusqu’à 1'),
  T('How does the gap change when you add another digit 9?', 'كيف تتغيّر الفجوة عند إضافة رقم ٩ آخر؟', '¿Cómo cambia el hueco cuando añades otra cifra 9?', 'Comment l’écart change-t-il quand vous ajoutez un chiffre 9 ?'), {
  defaults: { digits: 2 },
  controls: st => exampleSlider(st,'digits',exampleCopy('Number of 9s', 'عدد الأرقام ٩', 'Cantidad de nueves', 'Nombre de 9'),1,8),
  draw(el, { digits }) {
    const decimal = '0.'+'9'.repeat(digits), gap = '0.'+'0'.repeat(digits-1)+'1';
    setOut(el,'digits',digits);
    return { picture: exampleLabel(320,45,exampleCopy('A magnified view near 1','منظر مكبّر قرب العدد ١', 'Vista ampliada cerca de 1', 'Une vue agrandie près de 1'),25) +
      examplePath('M88 118 H551',exampleBlue) + exampleDot(88,118) + exampleDot(551,118) +
      exampleLabel(94,164,decimal,24) + exampleLabel(551,164,'1',26) +
      examplePath('M88 185 v16 H551 v-16',exampleGreen) + exampleLabel(320,238,gap,24,exampleBlue),
      explanation: exampleCopy(`The finite decimal ${decimal} is smaller than 1 by $10^{−${digits}}$. The infinite decimal is the limit as that positive gap tends to 0.`,
        `العدد العشري المنتهي ${decimal} أصغر من ١ بمقدار $10^{−${digits}}$. العدد العشري غير المنتهي هو النهاية عندما تقترب هذه الفجوة الموجبة من الصفر.`, `El decimal finito ${decimal} es menor que 1 en $10^{−${digits}}$. El decimal infinito es el límite cuando esa diferencia positiva tiende a 0.`, `Le décimal fini ${decimal} est plus petit que 1 de $10^{−${digits}}$. Le développement décimal illimité est la limite quand cet écart positif tend vers 0.`) };
  }
});

registerExample('similarTriangles', T('Scale a triangle and match its sides', 'كبّر المثلث وطابق أضلاعه', 'Escala un triángulo y empareja sus lados', 'Agrandir un triangle et associer ses côtés'),
  T('Which measurements change when you move the slider?', 'ما القياسات التي تتغيّر عند تحريك المؤشر؟', '¿Qué medidas cambian al mover el control?', 'Quelles mesures changent quand vous déplacez le curseur ?'), {
  defaults: { scale: 2, criterion: 'all' }, height: 250,
  controls: st => exampleSlider(st, 'scale', exampleCopy('Scale factor', 'معامل التشابه', 'Factor de escala', 'Facteur d’échelle'), .5, 2.5, .25) +
    exampleChoices('criterion', [['all', exampleCopy('All measurements', 'كل القياسات', 'Todas las medidas', 'Toutes les mesures')], ['AA', 'AA'], ['SAS', 'SAS'], ['SSS', 'SSS']], st.criterion),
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
      all: T('A and D stay at 90°, B and E at about 36.87°, and C and F at about 53.13°.', 'تبقى A وD عند ٩٠°، وB وE عند نحو ٣٦٫٨٧°، وC وF عند نحو ٥٣٫١٣°.', 'A y D se mantienen en 90°, B y E en unos 36.87°, y C y F en unos 53.13°.', 'A et D restent à 90°, B et E à environ 36.87°, C et F à environ 53.13°.'),
      AA: T('The two marked angles agree. The third follows from the 180° angle sum.', 'تتساوى الزاويتان المعلّمتان، والثالثة تتحدد من مجموع الزوايا ١٨٠°.', 'Los dos ángulos marcados coinciden. El tercero se deduce de que los ángulos suman 180°.', 'Les deux angles marqués sont égaux. Le troisième se déduit de la somme des angles, 180°.'),
      SAS: T('The two marked sides scale by the same factor and their included right angle stays equal.', 'يتغيّر الضلعان المعلّمان بالمعامل نفسه وتبقى الزاوية المحصورة بينهما قائمة.', 'Los dos lados marcados se escalan por el mismo factor y el ángulo recto comprendido no cambia.', 'Les deux côtés marqués sont multipliés par le même facteur et l’angle droit qu’ils forment reste égal.'),
      SSS: T('All three pairs of corresponding sides have the same ratio.', 'لأزواج الأضلاع المتناظرة الثلاثة النسبة نفسها.', 'Los tres pares de lados correspondientes tienen la misma razón.', 'Les trois paires de côtés correspondants ont le même rapport.')
    };
    const ratios = ` $[[${fmt(4*scale,2)}|4]] = [[${fmt(5*scale,2)}|5]] = [[${fmt(3*scale,2)}|3]] = ${fmt(scale,2)}$.`;
    return { picture, explanation: L(notes[criterion]) + (criterion === 'all' || criterion === 'SSS' ? ratios : '') };
  }
});

registerExample('rectangleProportion',
  T('Change the dimensions of a rectangle', 'غيّر أبعاد المستطيل', 'Cambia las dimensiones de un rectángulo', 'Modifier les dimensions d’un rectangle'),
  T('Move the length slider, then switch what stays fixed and compare.', 'حرّك مؤشّر الطول، ثم بدّل ما يبقى ثابتًا وقارن النتيجتين.', 'Desliza el control de longitud y cambia lo que permanece fijo para comparar.', 'Déplacez le curseur de longueur, puis changez la grandeur maintenue fixe et comparez.'), {
  defaults: { length: 2, mode: 'width' }, height: 370,
  controls: st => exampleChoices('mode', [
    ['width', exampleCopy('Fixed width', 'عرض ثابت', 'Ancho fijo', 'Largeur fixe')],
    ['area', exampleCopy('Fixed area', 'مساحة ثابتة', 'Área fija', 'Aire fixe')]
  ], st.mode) + exampleSlider(st, 'length', exampleCopy('Length (cm)', 'الطول (سم)', 'Largo (cm)', 'Longueur (cm)'), 2, 8),
  act(action, value, state) {
    if (action === 'mode') state.mode = value;
  },
  draw(el, { length, mode }) {
    const fixedArea = mode === 'area';
    const width = fixedArea ? 24 / length : 3;
    const area = length * width, perimeter = 2 * (length + width);
    const scale = 24, x = 212, y = 38;
    const w = length * scale, h = width * scale;
    const grid = Array.from({ length }, (_, i) => `M${x + i * scale} ${y}v${h}`)
      .concat(Array.from({ length: Math.ceil(width) }, (_, i) => `M${x} ${y + i * scale}h${w}`)).join(' ');
    setOut(el, 'length', fmt(length));
    setSeg(el, 'mode', mode);
    const picture = exampleBox(x, y, w, h, 'var(--soft)', 'stroke="var(--primary-text)" stroke-width="3"') +
      `<path d="${grid}" stroke="var(--primary-text)" opacity=".35"/>` +
      exampleLabel(x + w / 2, y - 12, fmt(length), 24) +
      exampleLabel(x - 28, y + h / 2, fmt(width), 24);
    const dimensions = exampleCopy('Width', 'العرض', 'Ancho', 'Largeur') + ` = ${fmt(width)} cm`;
    const measures = exampleCopy('Area', 'المساحة', 'Área', 'Aire') + ` = ${fmt(area)} cm² · ` +
      exampleCopy('Perimeter', 'المحيط', 'Perímetro', 'Périmètre') + ` = ${fmt(perimeter)} cm`;
    const rule = fixedArea ? '$w = [[24|L]]$' : '$A = 3L$';
    return { picture, explanation: `${dimensions} · ${measures} · ${rule}` };
  }
});

const fractionalOrderCurves = {
  zero: { value: t => t, formula: 'y=t' },
  half: { value: t => 2 * Math.sqrt(t / Math.PI), formula: String.raw`y=\frac{2\sqrt{t}}{\sqrt{\pi}}` },
  one: { value: () => 1, formula: 'y=1' }
};
registerExample('fractionalDerivativeOrders',
  T('Compare three orders of differentiation', 'قارن ثلاث رتب للاشتقاق', 'Compara tres órdenes de derivación', 'Comparer trois ordres de dérivation'),
  T('Select an order, then move the time slider to follow its curve.',
    'اختر رتبةً، ثم حرّك شريط الزمن لتتتبّع منحناها.',
    'Elige un orden y mueve el control de tiempo para recorrer su curva.',
    'Choisissez un ordre, puis déplacez le curseur de temps pour suivre sa courbe.'), {
  defaults: { order: 'half', time: 1 }, height: 312,
  controls: st => exampleChoices('order', [
    ['zero', exampleCopy('Order 0', 'الرتبة ٠', 'Orden 0', 'Ordre 0')],
    ['half', exampleCopy('Order ½', 'الرتبة ½', 'Orden ½', 'Ordre ½')],
    ['one', exampleCopy('Order 1', 'الرتبة ١', 'Orden 1', 'Ordre 1')]
  ], st.order) + exampleSlider(st, 'time', exampleCopy('Time', 'الزمن', 'Tiempo', 'Temps'), 0.25, 4, 0.25),
  act(action, value, st) {
    if (action === "order") st.order = value;
  },
  draw(el, { order, time }) {
    setSeg(el, 'order', order);
    setOut(el, 'time', fmt(time));
    const { X, Y, s, curve } = plotFrame([0, 4], [0, 4]);
    const active = fractionalOrderCurves[order];
    const result = active.value(time);
    const background = Object.values(fractionalOrderCurves).filter(item => item !== active)
      .map(item => examplePath(curve(item.value, 80), exampleInk, 'stroke-dasharray="6 6" opacity=".35"')).join('');
    return {
      picture: s + background + examplePath(curve(active.value, 80), exampleBlue) +
        examplePath(`M${X(time)} ${Y(0)} V${Y(result)} H${X(0)}`, exampleGreen, 'stroke-dasharray="4 4"') +
        exampleDot(X(time), Y(result), exampleBlue) + exampleLabel(328, 306, 't') + exampleLabel(26, 22, 'y'),
      explanation: `$${active.formula}$ · $t=${time}$ · $y${result === Number(result.toFixed(3)) ? "=" : "≈"}${Number(result.toFixed(3))}$`
    };
  }
});

function registerOptimisationChoice(name, title, prompt, photo, choices, drawPicture) {
  registerExample(name, title, prompt, {
    defaults: { goal: 0 }, height: 246,
    intro() {
      const root = document.querySelector('meta[name="um-site-root"]')?.content ?? '';
      return '<img class="optimisation-photo" src="' + esc(root + photo.file) + '" alt="' + esc(L(photo.alt)) +
        '" width="960" height="300" loading="lazy">';
    },
    controls: st => exampleChoices('goal', choices.map(({ label }, i) => [i, L(label)]), st.goal),
    act(action, value, st) {
      if (action === 'goal') st.goal = Number(value);
    },
    draw(el, st) {
      setSeg(el, 'goal', st.goal);
      const { winner, reason } = choices[st.goal];
      return { picture: drawPicture(winner), explanation: L(reason) };
    }
  });
}

const optimisationLetters = [T('A', 'أ', 'A', 'A'), T('B', 'ب', 'B', 'B'), T('C', 'ج', 'C', 'C')];
const optimisationChoice = (label, winner, reason) => ({ label, winner, reason });
registerOptimisationChoice('optimisationRoutes',
  T('Compare three routes', 'قارن ثلاثة طرق', 'Compara tres rutas', 'Comparer trois itinéraires'),
  T('Choose a goal and watch the map highlight a route.', 'اختر هدفًا وشاهد المسار المناسب على الخريطة.',
    'Elige un objetivo y observa qué ruta se destaca.', 'Choisis un objectif et observe l’itinéraire mis en évidence.'),
  { file: 'optimisation-roads.webp', alt: T('Aerial view of roads through a town', 'صورة جوية لطرق تمرّ عبر بلدة', 'Vista aérea de las calles de un pueblo', 'Vue aérienne des routes d’une ville') }, [
    optimisationChoice(T('Shortest', 'أقصر مسافة', 'Menor distancia', 'Le plus court'), 0,
      T('A is shortest at 5 km. Traffic makes it take 22 minutes.', 'أ أقصر طريق، ٥ كم. بسبب الازدحام يستغرق ٢٢ دقيقة.',
        'A es la más corta, con 5 km. Por el tráfico tarda 22 minutos.', 'A est le plus court, avec 5 km. Les bouchons portent le trajet à 22 minutes.')),
    optimisationChoice(T('Fastest', 'أسرع وصول', 'Menor tiempo', 'Le plus rapide'), 1,
      T('B is fastest at 14 minutes, even though it is 7 km long.', 'ب أسرع طريق، ١٤ دقيقة، رغم أن طوله ٧ كم.',
        'B es la más rápida, con 14 minutos, aunque mide 7 km.', 'B est le plus rapide, avec 14 minutes, même s’il fait 7 km.')),
    optimisationChoice(T('Fewer obstacles', 'مطبات ودوّارات أقل', 'Menos obstáculos', 'Moins d’obstacles'), 2,
      T('C has no speed bumps and only one roundabout.', 'ج بلا مطبات وفيه دوّار واحد فقط.',
        'C no tiene resaltos y solo tiene una rotonda.', 'C n’a aucun dos-d’âne et un seul rond-point.')),
    optimisationChoice(T('Within 15 min', 'خلال ١٥ دقيقة', 'En 15 min', 'En 15 min'), 1,
      T('Only B takes 15 minutes or less.', 'المسار ب وحده يستغرق ١٥ دقيقة أو أقل.',
        'Solo B tarda 15 minutos o menos.', 'Seul B prend 15 minutes ou moins.'))
  ], winner => {
    const routes = [
      ['M78 125 H562', 320, 125],
      ['M78 125 L151 56 H487 L562 125', 320, 56],
      ['M78 125 L141 198 H498 L562 125', 320, 198]
    ];
    const streetMap = `<rect x="16" y="16" width="608" height="218" rx="16" fill="var(--soft)" stroke="var(--line)"/>
      <path d="M194 17 C128 74 240 104 194 155 S145 206 164 233" fill="none" stroke="#38bdf8" stroke-width="18" opacity=".32"/>
      <path d="M225 27 H303 V48 H225 Z M428 146 H485 V188 H428 Z M65 155 H116 V187 H65 Z" fill="#10b981" opacity=".22"/>
      <path d="M26 89 H612 M26 161 H611 M124 24 V223 M256 59 V224 M340 24 V224 M442 23 V220 M536 24 V222
        M290 22 L360 91 L416 130 L507 219 M28 206 L86 168 L151 112 L220 65" fill="none" stroke="var(--muted)" stroke-width="3" opacity=".23"/>
      <path d="M263 94 H332 V119 H263 Z M350 94 H435 V119 H350 Z M351 132 H408 V156 H351 Z M450 27 H517 V50 H450 Z M547 166 H608 V214 H547 Z" fill="var(--muted)" opacity=".12"/>`;
    return streetMap + routes.map(([path], i) => examplePath(path, i === winner ? exampleBlue : 'var(--muted)',
      i === winner ? 'style="stroke-width:9"' : 'stroke-dasharray="8 7"')).join('') +
      routes.map(([, x, y], i) => exampleDot(x, y, i === winner ? exampleBlue : 'var(--muted)', 19) +
        exampleLabel(x, y + 7, L(optimisationLetters[i]), 21, 'var(--card)')).join('') +
      exampleDot(78, 125, exampleInk) + exampleDot(562, 125, exampleInk) +
      exampleLabel(78, 104, exampleCopy('Start', 'البداية', 'Salida', 'Départ'), 19) +
      exampleLabel(562, 104, exampleCopy('Arrival', 'الوصول', 'Llegada', 'Arrivée'), 19);
  });

registerOptimisationChoice('optimisationDelivery',
  T('Compare three restaurants', 'قارن ثلاثة مطاعم', 'Compara tres restaurantes', 'Comparer trois restaurants'),
  T('Choose what matters and see which restaurant fits.', 'اختر ما يهمّك وشاهد أي مطعم يناسبك.',
    'Elige qué importa y observa qué restaurante encaja.', 'Choisis ta priorité et vois quel restaurant convient.'),
  { file: 'optimisation-food.webp', alt: T('Takeaway pizza and a sandwich', 'بيتزا وشطيرة في عبوات التوصيل', 'Pizza y sándwich para llevar', 'Pizza et sandwich à emporter') }, [
    optimisationChoice(T('Fastest', 'أسرع توصيل', 'Más rápido', 'Le plus rapide'), 1,
      T('B delivers in 20 minutes.', 'ب يوصل خلال ٢٠ دقيقة.', 'B entrega en 20 minutos.', 'B livre en 20 minutes.')),
    optimisationChoice(T('Highest rating', 'أعلى تقييم', 'Mejor nota', 'Meilleure note'), 0,
      T('A has the highest rating, 4.8 out of 5.', 'أ تقييمه الأعلى، ٤٫٨ من ٥.', 'A tiene la mejor nota, 4,8 sobre 5.', 'A a la meilleure note, 4,8 sur 5.')),
    optimisationChoice(T('Pizza within 30 min', 'بيتزا خلال ٣٠ دقيقة', 'Pizza en 30 min', 'Pizza en 30 min'), 2,
      T('C delivers pizza in 28 minutes. A takes too long and B serves sandwiches.',
        'ج يوصل البيتزا خلال ٢٨ دقيقة. أ يحتاج وقتًا أطول، وب يقدّم شطائر.',
        'C entrega pizza en 28 minutos. A tarda demasiado y B sirve bocadillos.',
        'C livre une pizza en 28 minutes. A prend trop de temps et B propose des sandwichs.'))
  ], winner => [
    ['🍕', 40, 4.8], ['🥪', 20, 4.5], ['🍕', 28, 4.6]
  ].map(([food, minutes, rating], i) => {
    const x = 112 + i * 208;
    return exampleBox(x - 91, 22, 182, 194, i === winner ? 'var(--soft)' : 'var(--card)',
      i === winner ? 'rx="14" stroke="var(--primary-text)" stroke-width="4"' : 'rx="14" stroke="var(--line)"') +
      exampleLabel(x, 55, L(optimisationLetters[i]), 24) +
      exampleLabel(x, 115, food, 49) +
      exampleLabel(x, 156, exampleCopy(minutes + ' min', minutes + ' دقيقة', minutes + ' min', minutes + ' min'), 23) +
      exampleLabel(x, 190, '★ ' + rating.toLocaleString(language), 23);
  }).join(''));

registerExample('squareSymmetryMoves',
  T('Turn or flip a square', 'أدِر المربع أو اقلبه', 'Gira o refleja un cuadrado', 'Tourner ou retourner un carré'),
  T('Try a few moves. Watch the corner labels while the square still fits its frame.',
    'جرّب بضع حركات. راقب كيف تتبدّل علامات الزوايا ويبقى المربع منطبقًا على إطاره.',
    'Prueba varios movimientos. Mira las etiquetas de los vértices mientras el cuadrado sigue encajando.',
    'Essayez plusieurs mouvements. Observez les repères aux sommets : le carré tient toujours dans son cadre.'), {
  defaults: { corners: ['A', 'B', 'C', 'D'] }, height: 239,
  controls: () => exampleControls(
    exampleButton('turn', exampleCopy('Turn 90°', 'أدِر ٩٠°', 'Gira 90°', 'Tourner de 90°')),
    exampleButton('flip', exampleCopy('Flip left–right', 'اقلب يمينًا ويسارًا', 'Refleja de izquierda a derecha', 'Retourner de gauche à droite')),
    exampleButton('reset', exampleCopy('Start over', 'ابدأ من جديد', 'Vuelve al inicio', 'Recommencer'))),
  act(action, value, st) {
    const [a, b, c, d] = st.corners;
    if (action === 'turn') st.corners = [d, a, b, c];
    if (action === 'flip') st.corners = [b, a, d, c];
    if (action === 'reset') st.corners = ['A', 'B', 'C', 'D'];
  },
  draw(el, st) {
    const positions = [[260, 58], [380, 58], [380, 178], [260, 178]];
    const inks = { A: '#4338ca', B: '#047857', C: '#be123c', D: '#a35308' };
    const picture = exampleBox(219, 17, 202, 202, 'var(--card)', 'rx="10" stroke="var(--muted)" stroke-width="2"') +
      exampleBox(232, 30, 176, 176, 'var(--soft)', 'stroke="var(--primary-text)" stroke-width="3"') +
      positions.map(([x, y], i) => exampleDot(x, y, inks[st.corners[i]], 16) +
        exampleLabel(x, y + 6, st.corners[i], 19, '#fff')).join('');
    return { picture, explanation: exampleCopy(
      'Read the corners clockwise from the top left: ' + st.corners.join(' → ') + '.',
      'اقرأ الزوايا مع عقارب الساعة بدءًا من أعلى اليسار: $' + st.corners.join(' \\to ') + '$.',
      'Lee los vértices en sentido horario desde arriba a la izquierda: ' + st.corners.join(' → ') + '.',
      'Lisez les sommets dans le sens horaire depuis le coin supérieur gauche : ' + st.corners.join(' → ') + '.') };
  }
});

registerExample('downhillSteps',
  T('Take a downhill step', 'خذ خطوة نزولًا', 'Da un paso cuesta abajo', 'Faire un pas en descente'),
  T('Take one step at a time. Compare the height and the slope after each step.',
    'تحرّك خطوةً واحدة كل مرة. قارن الارتفاع والميل بعد كل خطوة.',
    'Da un paso cada vez. Compara la altura y la pendiente después de cada paso.',
    'Avancez d’un pas à la fois. Comparez la hauteur et la pente après chaque pas.'), {
  defaults: { step: 0 }, height: 310,
  controls: () => exampleControls(
    exampleButton('step', exampleCopy('One step downhill', 'خطوة نزولًا', 'Un paso cuesta abajo', 'Un pas en descente')),
    exampleButton('reset', exampleCopy('Start over', 'ابدأ من جديد', 'Vuelve al inicio', 'Recommencer'))),
  act(action, value, st) {
    if (action === 'step') st.step = Math.min(st.step + 1, 6);
    if (action === 'reset') st.step = 0;
  },
  draw(el, st) {
    const { X, Y, s, curve } = plotFrame([-4, 4], [0, 17], { xstep: 1, ystep: 4 });
    const x = -3.5 * .65 ** st.step;
    const trail = Array.from({ length: st.step }, (_, i) => -3.5 * .65 ** i);
    const tangentY = q => x * x + 2 * x * (q - x);
    const a = x - .42, b = x + .42;
    const picture = s + examplePath(curve(q => q * q, 80), exampleBlue) +
      trail.map(q => exampleDot(X(q), Y(q * q), 'var(--muted)', 4)).join('') +
      examplePath(`M${X(a)} ${Y(tangentY(a))} L${X(b)} ${Y(tangentY(b))}`, exampleGreen, 'stroke-dasharray="5 4"') +
      exampleDot(X(x), Y(x * x), exampleGreen, 7);
    const readout = `$f(x)≈${Number((x * x).toFixed(2))}$ · $f′(x)≈${Number((2 * x).toFixed(2))}$`;
    return { picture, explanation: st.step < 6 ? readout : readout + ' · ' + exampleCopy(
      'The slope is closer to zero near the valley.', 'يقترب الميل من الصفر قرب قاع الوادي.',
      'La pendiente se acerca a cero cerca del fondo del valle.', 'La pente se rapproche de zéro près du fond de la vallée.') };
  }
});

registerExample('trapezoidAreaPair',
  T('Build a parallelogram from two trapezoids', 'كوّن متوازي أضلاع من شبه منحرفين',
    'Construye un paralelogramo con dos trapecios', 'Former un parallélogramme avec deux trapèzes'),
  T('Change the bases and height. Join the turned copy to the original.',
    'غيّر طول القاعدتين والارتفاع، ثم صِل النسخة المدارة بالشكل الأصلي.',
    'Cambia las bases y la altura. Une la copia girada con el trapecio original.',
    'Changez les bases et la hauteur. Assemblez la copie retournée et le trapèze de départ.'), {
  defaults: { a: 4, b: 8, h: 3, joined: false }, height: 240,
  controls: st => exampleControls(exampleButton('join',
    exampleCopy('Join / separate', 'صِل الشكلين أو افصلهما', 'Unir o separar', 'Assembler ou séparer'))) +
    exampleSlider(st, 'a', exampleCopy('Short base a', 'القاعدة القصيرة a', 'Base menor a', 'Petite base a'), 2, 6) +
    exampleSlider(st, 'b', exampleCopy('Long base b', 'القاعدة الطويلة b', 'Base mayor b', 'Grande base b'), 7, 12) +
    exampleSlider(st, 'h', exampleCopy('Height h', 'الارتفاع h', 'Altura h', 'Hauteur h'), 2, 6),
  act(action, value, st) {
    if (action === 'join') st.joined = !st.joined;
  },
  draw(el, { a, b, h, joined }) {
    setOut(el, 'a', a);
    setOut(el, 'b', b);
    setOut(el, 'h', h);
    el.querySelector('[data-act="join"]').setAttribute('aria-pressed', String(joined));
    const scale = 22, x = 92, y = 190, offset = 25;
    const top = y - h * scale, right = x + b * scale, topRight = x + offset + a * scale;
    const sum = (a + b) * scale, gap = joined ? 0 : 48;
    const original = `${x},${y} ${right},${y} ${topRight},${top} ${x + offset},${top}`;
    // The copy is rotated 180° around the midpoint of the original's right side.
    const copy = `${right + gap},${y} ${x + sum + gap},${y} ${x + offset + sum + gap},${top} ${topRight + gap},${top}`;
    const heightX = x - 28;
    const picture = `<polygon points="${original}" fill="var(--primary)" fill-opacity=".26" stroke="var(--primary-text)" stroke-width="3"/>
      <polygon points="${copy}" fill="#0d9488" fill-opacity=".23" stroke="#0d9488" stroke-width="3"/>
      <path d="M${heightX} ${top} H${x + offset} M${heightX} ${y} H${x} M${heightX} ${top} V${y}"
        stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
      <path d="M${heightX} ${y - 9} h9 v9" stroke="var(--ink)" fill="none"/>` +
      exampleLabel(heightX - 24, (top + y) / 2 + 6, `h=${h}`, 20) +
      (joined
        ? exampleLabel(x + sum / 2, y + 29, `a + b = ${a + b}`, 24)
        : exampleLabel(x + offset + a * scale / 2, top - 12, `a=${a}`, 21) +
          exampleLabel(x + b * scale / 2, y + 29, `b=${b}`, 21));
    const total = (a + b) * h;
    const explanation = joined
      ? exampleCopy('The two pieces make a parallelogram. One piece has half its area.',
        'يشكّل الجزآن متوازي أضلاع. مساحة الجزء الواحد نصف مساحته.',
        'Las dos piezas forman un paralelogramo. Cada pieza ocupa la mitad de su área.',
        'Les deux pièces forment un parallélogramme. Une pièce occupe la moitié de son aire.') +
        String.raw` $A=\frac{(${a}+${b})\times ${h}}{2}=${total / 2}$`
      : exampleCopy('Both pieces have the same area. The second is turned half a turn.',
        'القطعتان متساويتان في المساحة. النسخة الثانية مُدارة نصف دورة.',
        'Las dos piezas tienen la misma área. La segunda está girada media vuelta.',
        'Les deux pièces ont la même aire. La seconde a été tournée d’un demi-tour.');
    return { picture, explanation };
  }
});
