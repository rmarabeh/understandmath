/* Explore the limit of x + 2 at x = 2 with three choices for the point value. */
CEX['limits-continuity'] = {
  controls: [
    [T('ε · output tolerance', 'ε · المسافة المسموح بها للمخرجات'), 0.1, 1.5, 0.1, 0.5],
    [T('δ · input tolerance', 'δ · المسافة المسموح بها للمدخلات'), 0.1, 1.5, 0.1, 0.9],
    [T('Value at x = 2 (0: missing, 1: 5.5, 2: 4)', 'القيمة عند x = 2 (٠: غير معرّفة، ١: ٥٫٥، ٢: ٤)'), 0, 2, 1, 0]
  ],
  draw: ([epsilon, delta, pointMode]) => {
    const x = value => 45 + 59 * value;
    const y = value => 138 - 30 * (value - 2);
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
      line(45, 138, 284, 138, 'currentColor') + line(45, 138, 45, 16, 'currentColor') +
      line(45, y(4), 281, y(4), 'currentColor', 'stroke-dasharray="2 5" opacity=".5"') +
      line(x(2), 138, x(2), 18, 'currentColor', 'stroke-dasharray="2 5" opacity=".5"') +
      line(x(0), y(2), x(4), y(6), 'var(--ink)', 'stroke-width="2"') +
      line(left, y(4 - delta), right, y(4 + delta), input, 'stroke-width="3"') +
      dot(x(2), y(4), 'var(--ink)', pointMode === 2 ? 'var(--ink)' : 'var(--bg)') +
      (pointMode === 1 ? dot(x(2), y(5.5), 'var(--ink)') : '') +
      label(290, 142, 'x') + label(40, 13, 'y') +
      label(36, y(4) + 4, '4', 'text-anchor="end"') +
      label(x(2), 153, '2', 'text-anchor="middle"') +
      label(287, top + 4, '+ε') + label(287, bottom + 4, '−ε') +
      label(left - 4, 15, '−δ', 'text-anchor="end"') + label(right + 4, 15, '+δ');

    const offset = (epsilon + delta) / 2;
    const witness = passes ? '' : dot(x(2 + offset), y(4 + offset), '#e11d48');
    const bandResult = passes
      ? CT('Every nearby output fits the ε band.', 'كل مخرج قريب يقع داخل نطاق ε.')
      : CT('δ is too wide. The red point is inside the δ band but outside the ε band.',
        'النطاق δ أوسع من اللازم. تقع النقطة الحمراء داخل نطاق δ ولكن خارج نطاق ε.');
    const pointResult = [
      T('f(2) is missing, so the function is discontinuous at 2.', 'القيمة f(2) غير معرّفة، فالدالة غير متصلة عند ٢.'),
      T('f(2) = 5.5, so it differs from the limit 4.', 'القيمة f(2) = 5.5، فهي تختلف عن النهاية ٤.'),
      T('f(2) equals the limit 4, so the function is continuous at 2.', 'القيمة f(2) تساوي النهاية ٤، فالدالة متصلة عند ٢.')
    ];
    return [diagram + witness, bandResult + ' ' + L(pointResult[pointMode])];
  }
};

TRANSFER_SOLUTIONS['limits-continuity'] = T(
  'Draw y = x + 2 with an open circle at (2, 4). The limit at 2 is still 4. Filling the hole with the limit makes the function continuous there. Leaving it empty or filling it with a different value leaves a discontinuity.',
  'ارسم y = x + 2 مع دائرة فارغة عند (2, 4). تبقى النهاية عند ٢ مساوية لـ٤. وملء الثقب بقيمة النهاية يجعل الدالة متصلة عند النقطة. أما ترك الثقب فارغاً أو ملؤه بقيمة مختلفة فيُبقي الدالة غير متصلة.');
