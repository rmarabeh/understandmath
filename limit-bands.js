/* Explore the limit of x + 2 at x = 2 with three choices for the point value. */
CEX['limits-continuity'] = {
  guide: T('Fix the output tolerance ε and shrink δ. When does the graph stay inside the output band?', 'ثبّت سماحية المخرجات ε وصغّر δ. متى يبقى المنحنى داخل نطاق المخرجات؟', 'Fija la tolerancia de salida ε y reduce δ. ¿Cuándo queda la gráfica dentro de la banda de salida?', 'Fixez la tolérance de sortie ε et réduisez δ. Quand la courbe reste-t-elle dans la bande de sortie ?'),
  controls: [
    [T('ε · output tolerance', 'ε · المسافة المسموح بها للمخرجات', 'ε · tolerancia de salida', 'ε · tolérance de sortie'), 0.1, 1.5, 0.1, 0.5],
    [T('δ · input tolerance', 'δ · المسافة المسموح بها للمدخلات', 'δ · tolerancia de entrada', 'δ · tolérance d’entrée'), 0.1, 1.5, 0.1, 0.9],
    [T('Value at x = 2 (0: missing, 1: 5.5, 2: 4)', 'القيمة عند x = 2 (٠: غير معرّفة، ١: ٥٫٥، ٢: ٤)', 'Valor en x = 2 (0: falta, 1: 5.5, 2: 4)', 'Valeur en x = 2 (0 : manquante, 1 : 5.5, 2 : 4)'), 0, 2, 1, 0]
  ],
  draw: ([epsilon, delta, pointMode]) => drawToleranceBands(epsilon, delta, pointMode)
};

// Translating the two axes gives the same diagram for the secant slope h + 2.
function drawToleranceBands(epsilon, delta, pointMode, derivative = false) {
  const x = value => 45 + 59 * value;
  const y = value => 138 - 30 * (value - 2);
  const axis = derivative ? x(2) : 45;
  const left = x(2 - delta), right = x(2 + delta);
  const top = y(4 + epsilon), bottom = y(4 - epsilon);
  const passes = delta <= epsilon;
  const line = (x1, y1, x2, y2, color, extra = '') =>
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" ${extra}/>`;
  const label = (tx, ty, body, extra = '') =>
    `<text x="${tx}" y="${ty}" font-size="11" fill="currentColor" ${extra}>${body}</text>`;
  const dot = (cx, cy, color, fill = color) =>
    `<circle cx="${cx}" cy="${cy}" r="4" stroke="${color}" stroke-width="2" fill="${fill}"/>`;
  const input = 'var(--primary-text)', output = 'var(--predict-ink)';
  const diagram = `<rect x="45" y="${top}" width="236" height="${bottom - top}" fill="${output}" fill-opacity=".16"/>
    <rect x="${left}" y="18" width="${right - left}" height="120" fill="${input}" fill-opacity=".16"/>` +
    line(45, top, 281, top, output, 'stroke-dasharray="4 4"') +
    line(45, bottom, 281, bottom, output, 'stroke-dasharray="4 4"') +
    line(left, 18, left, 138, input, 'stroke-dasharray="4 4"') +
    line(right, 18, right, 138, input, 'stroke-dasharray="4 4"') +
    line(45, 138, 284, 138, 'currentColor') + line(axis, 138, axis, 16, 'currentColor') +
    line(45, y(4), 281, y(4), 'currentColor', 'stroke-dasharray="2 5" opacity=".5"') +
    line(x(2), 138, x(2), 18, 'currentColor', 'stroke-dasharray="2 5" opacity=".5"') +
    line(x(0), y(2), x(4), y(6), 'var(--ink)', 'stroke-width="2"') +
    line(left, y(4 - delta), right, y(4 + delta), input, 'stroke-width="3"') +
    dot(x(2), y(4), 'var(--ink)', pointMode === 2 ? 'var(--ink)' : 'var(--bg)') +
    (pointMode === 1 ? dot(x(2), y(5.5), 'var(--ink)') : '') +
    label(290, 142, derivative ? 'h' : 'x') + label(40, 13, derivative ? 'm(h)' : 'y') +
    label(axis - 9, y(4) + 4, derivative ? '2' : '4', 'text-anchor="end"') +
    label(x(2), 153, derivative ? '0' : '2', 'text-anchor="middle"') +
    label(287, top + 4, '+ε') + label(287, bottom + 4, '−ε') +
    label(left - 4, 15, '−δ', 'text-anchor="end"') + label(right + 4, 15, '+δ');

  const offset = (epsilon + delta) / 2;
  const witness = passes ? '' : dot(x(2 + offset), y(4 + offset), '#e11d48');
  const bandResult = passes
    ? CT('Every nearby output fits the ε band.', 'كل مخرج قريب يقع داخل نطاق ε.', 'Todas las salidas cercanas caben en la banda ε.', 'Toutes les sorties voisines tiennent dans la bande ε.')
    : CT('δ is too wide. The red point is inside the δ band but outside the ε band.',
      'النطاق δ أوسع من اللازم. تقع النقطة الحمراء داخل نطاق δ ولكن خارج نطاق ε.', 'δ es demasiado grande. El punto rojo está dentro de la banda δ, pero fuera de la banda ε.', 'δ est trop grand. Le point rouge est dans la bande δ mais hors de la bande ε.');
  if (derivative) return [diagram + witness, bandResult];
  const pointResult = [
    T('f(2) is missing, so the function is discontinuous at 2.', 'القيمة f(2) غير معرّفة، فالدالة غير متصلة عند ٢.', 'f(2) no está definida, así que la función es discontinua en 2.', 'f(2) manque, donc la fonction est discontinue en 2.'),
    T('f(2) = 5.5, so it differs from the limit 4.', 'القيمة f(2) = 5.5، فهي تختلف عن النهاية ٤.', 'f(2) = 5.5, distinto del límite 4.', 'f(2) = 5.5 : cette valeur diffère de la limite 4.'),
    T('f(2) equals the limit 4, so the function is continuous at 2.', 'القيمة f(2) تساوي النهاية ٤، فالدالة متصلة عند ٢.', 'f(2) es igual al límite 4, así que la función es continua en 2.', 'f(2) est égal à la limite 4, donc la fonction est continue en 2.')
  ];
  return [diagram + witness, bandResult + ' ' + L(pointResult[pointMode])];
}

TRANSFER_SOLUTIONS['limits-continuity'] = T(
  'Draw y = x + 2 with an open circle at (2, 4). The limit at 2 is still 4. Filling the hole with the limit makes the function continuous there. Leaving it empty or filling it with a different value leaves a discontinuity.',
  'ارسم y = x + 2 مع دائرة فارغة عند (2, 4). تبقى النهاية عند ٢ مساوية لـ٤. وملء الثقب بقيمة النهاية يجعل الدالة متصلة عند النقطة. أما ترك الثقب فارغاً أو ملؤه بقيمة مختلفة فيُبقي الدالة غير متصلة.', 'Dibuja y = x + 2 con un círculo abierto en (2, 4). El límite en 2 sigue siendo 4. Rellenar el hueco con el límite hace que la función sea continua allí. Dejarlo vacío o rellenarlo con otro valor mantiene la discontinuidad.', 'Tracez y = x + 2 avec un cercle vide en (2, 4). La limite en 2 vaut toujours 4. Remplir le trou avec la limite rend la fonction continue en ce point. Le laisser vide ou le remplir avec une autre valeur laisse une discontinuité.');

I18N.en['wdb.title'] = 'How close is the secant slope to 2?';
I18N.ar['wdb.title'] = 'ما مدى اقتراب ميل القاطع من ٢؟';
I18N.es['wdb.title'] = '¿Qué tan cerca de 2 está la pendiente de la secante?';
I18N.fr['wdb.title'] = 'La pente de la sécante est-elle proche de 2 ?';
I18N.en['wdb.predict'] = 'Choose a slope tolerance ε. How small must |h| be to stay inside it?';
I18N.ar['wdb.predict'] = 'اختر مقدار الخطأ المسموح به في الميل ε. ما أكبر مسافة يمكن أن يبتعد بها h عن الصفر مع بقاء الميل داخل النطاق؟';
I18N.es['wdb.predict'] = 'Elige una tolerancia ε para la pendiente. ¿Qué tan pequeño debe ser |h| para quedarse dentro?';
I18N.fr['wdb.predict'] = 'Choisissez une tolérance ε pour la pente. Jusqu’où |h| doit-il diminuer pour y rester ?';

WIDGETS.derivativeBands = {
  title: 'wdb.title', predict: 'wdb.predict', defaults: { epsilon: 0.5, delta: 0.9 },
  build: st => `<svg viewBox="0 0 320 160" role="img" aria-label="${esc(L(T(
    'The secant slope h + 2 around h = 0, with input and output bands',
    'ميل القاطع h + 2 حول h = 0 مع نطاقَي المدخلات والمخرجات', 'La pendiente de la secante h + 2 cerca de h = 0, con bandas de entrada y salida', 'La pente de la sécante h + 2 autour de h = 0, avec des bandes d’entrée et de sortie')))}" data-svg></svg>
    ${slider('epsilon', L(T('ε · slope tolerance', 'ε · المسافة المسموح بها للميل', 'ε · tolerancia de la pendiente', 'ε · tolérance de pente')), 0.1, 1.5, 0.1, st.epsilon)}
    ${slider('delta', L(T('δ · step-size tolerance', 'δ · المسافة المسموح بها للخطوة', 'δ · tolerancia del tamaño del paso', 'δ · tolérance du pas')), 0.1, 1.5, 0.1, st.delta)}
    <div class="steps" data-result aria-live="polite"></div>`,
  draw(el, { epsilon, delta }) {
    setOut(el, 'epsilon', fmt(epsilon));
    setOut(el, 'delta', fmt(delta));
    const [svg, message] = drawToleranceBands(epsilon, delta, 0, true);
    el.querySelector('[data-svg]').innerHTML = svg;
    el.querySelector('[data-result]').textContent = message;
  }
};
