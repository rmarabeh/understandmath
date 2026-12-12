registerExample('speedometerLimit', T('Read the speedometer at one instant', 'اقرأ عدّاد السرعة عند لحظة واحدة'),
  T('Does the average speed approach the same value from either side of three seconds?', 'هل تقترب السرعة المتوسطة من القيمة نفسها من جانبي الثانية الثالثة؟'), {
  defaults: { step: 0, side: 1 }, height: 310,
  controls: st => exampleSlider(st, 'step', exampleCopy('Shrink the time interval', 'ضيّق الفترة الزمنية'), 0, 3) +
    exampleChoices('side', [[-1, exampleCopy('Before 3 s', 'قبل ٣ ثوانٍ')], [1, exampleCopy('After 3 s', 'بعد ٣ ثوانٍ')]], st.side),
  act(action, value, st) { if (action === 'side') st.side = +value; },
  draw(el, st) {
    const h = st.side * 10 ** -st.step;
    const position = t => 2 * t * t, slope = 12 + 2 * h;
    const { s, X, Y, curve } = plotFrame([2, 4], [7, 33], { id: 'speedometer-limit', xstep: .5, ystep: 5 });
    const point = 3 + h;
    setOut(el, 'step', fmt(Math.abs(h), 3) + ' s');
    setSeg(el, 'side', st.side);
    const picture = s + '<g clip-path="url(#speedometer-limit)">' + examplePath(curve(position)) +
      examplePath(curve(t => 18 + 12 * (t - 3)), exampleGreen, 'stroke-dasharray="8 5"') +
      examplePath(`M${X(3)} ${Y(18)} L${X(point)} ${Y(position(point))}`, exampleBlue) +
      exampleDot(X(point), Y(position(point)), exampleBlue) + exampleDot(X(3), Y(18), exampleGreen) + '</g>' +
      exampleLabel(95, 18, exampleCopy('Distance (m)', 'المسافة (م)')) +
      exampleLabel(542, 306, exampleCopy('Time (s)', 'الزمن (ث)'));
    return { picture, explanation: exampleCopy(
      `Average speed over the selected interval is **${fmt(slope, 3)} m/s**. The dashed tangent gives **12 m/s** at 3 seconds.`,
      `السرعة المتوسطة على الفترة المختارة **${fmt(slope, 3)} م/ث**. ويعطي المماس المتقطّع سرعة لحظية مقدارها **12 م/ث** عند الثانية الثالثة.`) };
  }
});

registerExample('squareCorner', T('Fill the missing corner', 'املأ الركن الناقص'),
  T('What must you add to turn the pieces into one square?', 'ماذا تضيف إلى القطع حتى تصبح مربّعاً كاملاً؟'), {
  defaults: { filled: 0 },
  controls: st => exampleChoices('filled', [[0, exampleCopy('Show the gap', 'أظهر الفراغ')], [1, exampleCopy('Fill the corner', 'املأ الركن')]], st.filled),
  act(action, value, st) { if (action === 'filled') st.filled = +value; },
  draw(el, { filled }) {
    setSeg(el, 'filled', filled);
    const picture = exampleBox(205, 40, 62, 62, '#4338ca') +
      exampleBox(267, 40, 103, 62, '#0f766e') + exampleBox(205, 102, 62, 103, '#0f766e') +
      exampleBox(267, 102, 103, 103, filled ? '#fbbf24' : 'var(--card)', 'stroke="var(--ink)" stroke-dasharray="5 4"') +
      exampleLabel(236, 77, 'x²', 24, '#fff') + exampleLabel(318, 77, '5x', 24, '#fff') +
      exampleLabel(236, 162, '5x', 24, '#fff') + exampleLabel(318, 162, filled ? '25' : '?', 27, filled ? '#171717' : exampleInk) +
      exampleLabel(236, 28, 'x') + exampleLabel(318, 28, '5') + exampleLabel(184, 77, 'x') +
      exampleLabel(184, 160, '5') + (filled ? exampleLabel(287, 238, 'x + 5', 23) : '');
    return { picture, explanation: filled ? exampleCopy(
      '$x²+10x+25=(x+5)²$. Add the same 25 to the right-hand side of the equation.',
      '$x²+10x+25=(x+5)²$. أضف ٢٥ نفسها إلى الطرف الأيمن من المعادلة.')
      : exampleCopy('Split $10x$ into two strips of area $5x$. Each missing edge is 5 units long.', 'اقسم $10x$ إلى شريطين مساحة كلٍّ منهما $5x$. طول كل ضلع من الركن الناقص ٥ وحدات.') };
  }
});

registerExample('bridgeBrace', T('Test a bridge frame with and without a brace', 'اختبر إطار الجسر مع الدعامة وبدونها'),
  T('Can pins rotate while all four bars keep the same length?', 'هل تدور المفاصل مع بقاء أطوال القضبان الأربعة ثابتة؟'), {
  defaults: { angle: 90, brace: 0 },
  controls: st => exampleSlider(st, 'angle', exampleCopy('Tilt the side bars', 'أمِل القضيبين الجانبيين'), 55, 125) +
    exampleChoices('brace', [[0, exampleCopy('Unbraced', 'دون دعامة')], [1, exampleCopy('Add a diagonal', 'أضف دعامة قطرية')]], st.brace),
  act(action, value, st) { if (action === 'brace') st.brace = +value; },
  draw(el, st) {
    const radians = st.angle * Math.PI / 180;
    const a = [195, 184], b = [405, 184], dx = 125 * Math.cos(radians), dy = 125 * Math.sin(radians);
    const c = [b[0] + dx, b[1] - dy], d = [a[0] + dx, a[1] - dy];
    setOut(el, 'angle', st.angle + '°');
    setSeg(el, 'brace', st.brace);
    el.querySelector('[data-k="angle"]').disabled = Boolean(st.brace);
    const picture = (st.brace ? `<path d="M${a} L${b} L${c} Z" fill="var(--predict-bg)"/>` : '') +
      examplePath(`M${a} L${b} L${c} L${d} Z`) +
      (st.brace ? examplePath(`M${a} L${c}`, exampleGreen) : '') +
      [a,b,c,d].map(([x,y]) => exampleDot(x,y,exampleBlue,8)).join('') +
      exampleLabel(300, 226, exampleCopy('Fixed-length bars, hinged joints', 'قضبان ثابتة الطول ومفاصل دوّارة'), 23);
    return { picture, explanation: st.brace ? exampleCopy(
      'The brace fixes the diagonal length at the selected angle. It creates two triangles, each with three fixed side lengths.',
      'تثبّت الدعامة طول القطر عند الزاوية المختارة. وتنشئ مثلثين لكلٍّ منهما ثلاثة أضلاع ثابتة الأطوال.')
      : exampleCopy('The side lengths stay fixed while the angles change. Add a diagonal to lock the shape.', 'تبقى أطوال الأضلاع ثابتة فيما تتغيّر الزوايا. أضف دعامة قطرية لتثبّت الشكل.') };
  }
});
