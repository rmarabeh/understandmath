/* Each interval uses null for an unbounded end. Endpoint flags mark inclusion. */
const INEQUALITY_TYPES = {
  linear: {
    name: T('Linear', 'خطية'), equation: '2x + 1 ≤ 5', solution: 'x ≤ 2',
    intervals: [[null, 2, false, true]],
    idea: T('As $x$ increases, $2x+1$ increases at a constant rate. At $x=2$ it reaches 5, so all inputs to the left work. The filled dot includes 2 because equality is allowed.',
      'كلما زادت $x$ زادت قيمة $2x+1$ بمعدل ثابت. تصل القيمة إلى ٥ عند $x=2$، فتَصلح جميع القيم إلى اليسار. النقطة المملوءة تشمل ٢ لأن المساواة مسموحة.')
  },
  and: {
    name: T('Compound (AND)', 'مركّبة (و)'), equation: '−1 < x ≤ 3', solution: '(−1, 3]',
    intervals: [[-1, 3, false, true]],
    idea: T('An input must satisfy **both** conditions. The solution is the overlap of $x>−1$ and $x≤3$. The open dot leaves out −1, and the filled dot includes 3.',
      'يجب أن يحقّق المدخل **الشرطين معاً**. الحل هو الجزء المشترك بين $x>−1$ و$x≤3$. النقطة المفتوحة تستثني −١، والمملوءة تشمل ٣.')
  },
  or: {
    name: T('Compound (OR)', 'مركّبة (أو)'), equation: 'x ≤ −1  OR  x > 3', solution: '(−∞, −1] ∪ (3, ∞)',
    intervals: [[null, -1, false, true], [3, null, false, false]],
    idea: T('An input can satisfy **either** condition. Combine the two sets of values. Every input between −1 and 3 fails both checks, and 3 itself also fails.',
      'يكفي أن يحقّق المدخل **أحد الشرطين**. نجمع مجموعتي القيم. كل قيمة بين −١ و٣ تفشل في تحقيق الشرطين، وكذلك ٣ نفسها.')
  },
  absolute: {
    name: T('Absolute value', 'قيمة مطلقة'), equation: '|x − 1| ≤ 2', solution: '−1 ≤ x ≤ 3',
    intervals: [[-1, 3, true, true]],
    idea: T('$|x−1|$ is the **distance from 1**. Walk two units in each direction to find the boundaries. All points between them are at most two units away, including the ends. A condition such as $|x−1|>2$ would select the two outer rays.',
      '$|x−1|$ هي **المسافة من ١**. تحرّك وحدتين في كل اتجاه لتجد الحدّين. المسافة من ١ إلى أي نقطة بينهما لا تتجاوز وحدتين، بما في ذلك الحدّان. والشرط $|x−1|>2$ يختار الشعاعين الخارجيين.')
  },
  quadratic: {
    name: T('Quadratic', 'تربيعية'), equation: 'x² < 4', solution: '−2 < x < 2',
    intervals: [[-2, 2, false, false]],
    idea: T('Draw $y=x²$ and the horizontal line $y=4$. They meet at $x=−2$ and $x=2$. Between those inputs the parabola lies below the line. At each endpoint the heights are equal, so both dots are open.',
      'ارسم $y=x²$ والمستقيم الأفقي $y=4$. يلتقيان عند $x=−2$ و$x=2$. وبين القيمتين يقع القطع المكافئ تحت المستقيم. وعند كل حد يتساوى الارتفاعان، لذا فالنقطتان مفتوحتان.')
  },
  rational: {
    name: T('Rational', 'كسرية'), equation: '[[(x − 1)|(x + 2)]] ≥ 0', solution: '(−∞, −2) ∪ [1, ∞)',
    intervals: [[null, -2, false, false], [1, null, true, false]],
    idea: T('The numerator and denominator change sign at 1 and −2. Test one input in each of the three intervals. A quotient is positive when both signs agree. At 1 it equals zero and is included. At −2 the denominator is zero, so the expression is undefined and the dot stays open.',
      'تتغيّر إشارة البسط عند ١ وإشارة المقام عند −٢. اختبر قيمة في كل فترة من الفترات الثلاث. يكون حاصل القسمة موجباً عندما تتفق الإشارتان. عند ١ يساوي الكسر صفراً فتُقبل القيمة. وعند −٢ يساوي المقام صفراً، فيكون الكسر غير معرّف وتظل النقطة مفتوحة.')
  }
};

const INEQUALITY_COPY = {
  title: T('Explore solution sets', 'استكشف مجموعات الحل'),
  predict: T('Choose a type and predict where the solutions lie. Move the test value to see whether it belongs to the highlighted set.', 'اختر نوعاً وتوقّع أين تقع الحلول. حرّك قيمة الاختبار لترى هل تنتمي إلى المجموعة المظلّلة.'),
  test: T('Test value', 'قيمة الاختبار'),
  solution: T('Solution set', 'مجموعة الحل'),
  passes: T('satisfies the inequality', 'تحقّق المتباينة'),
  fails: T('does not satisfy the inequality', 'لا تحقّق المتباينة'),
  undefined: T('makes the denominator zero', 'تجعل المقام صفراً'),
  plot: T('Number line showing the solution set and the current test value', 'خط أعداد يبيّن مجموعة الحل وقيمة الاختبار الحالية')
};
for (const [key, copy] of Object.entries(INEQUALITY_COPY)) {
  I18N.en['wi.' + key] = copy.en;
  I18N.ar['wi.' + key] = copy.ar;
}

WIDGETS.inequalityTypes = {
  title: 'wi.title', predict: 'wi.predict', defaults: { type: 'linear', x: 0 },
  build: st => `
    <div class="wctl">
      ${seg('type', Object.entries(INEQUALITY_TYPES).map(([key, mode]) => [key, esc(L(mode.name))]), st.type)}
    </div>
    <div class="math" data-equation></div>
    <p data-idea></p>
    <svg viewBox="0 0 400 92" role="img" aria-label="${esc(t('wi.plot'))}" data-numberline></svg>
    ${slider('x', esc(t('wi.test')), -5, 5, 0.5, st.x)}
    <div class="steps" data-result aria-live="polite"></div>`,
  act(action, value, st) {
    if (action === 'type') st.type = value;
  },
  draw(el, st) {
    const mode = INEQUALITY_TYPES[st.type];
    const { x } = st;
    const X = n => 30 + (n + 5) * 34;
    const color = 'var(--primary-text)';
    const valid = mode.intervals.some(([lo, hi, includeLo, includeHi]) =>
      (lo === null || x > lo || (includeLo && x === lo)) &&
      (hi === null || x < hi || (includeHi && x === hi)));
    const status = st.type === 'rational' && x === -2 ? 'undefined' : valid ? 'passes' : 'fails';

    setSeg(el, 'type', st.type);
    setOut(el, 'x', fmt(x));
    el.querySelector('[data-equation]').innerHTML = renderMath(mode.equation.replace('OR', L(T('or', 'أو'))));
    el.querySelector('[data-idea]').innerHTML = rich(L(mode.idea));
    el.querySelector('[data-result]').innerHTML =
      `<div>${esc(t('wi.solution'))} ${renderMath(mode.solution)}</div>
       <div>${renderMath('x = ' + fmt(x))} ${valid ? '✓' : '✗'} ${esc(t('wi.' + status))}</div>`;

    let svg = '<path d="M14 50 H386" class="g-axis" stroke-width="2"/>';
    for (let n = -5; n <= 5; n++) {
      svg += `<path d="M${X(n)} 45 V55" class="g-axis"/>` + vText(X(n), 75, fmt(n), 'var(--muted)', 15);
    }
    for (const [lo, hi, includeLo, includeHi] of mode.intervals) {
      svg += `<path d="M${lo === null ? 15 : X(lo)} 50 H${hi === null ? 385 : X(hi)}" stroke="${color}" stroke-width="5"/>`;
      if (lo === null) svg += `<path d="M22 43 L15 50 L22 57" fill="none" stroke="${color}" stroke-width="3"/>`;
      if (hi === null) svg += `<path d="M378 43 L385 50 L378 57" fill="none" stroke="${color}" stroke-width="3"/>`;
      for (const [endpoint, included] of [[lo, includeLo], [hi, includeHi]]) {
        if (endpoint !== null) {
          svg += `<circle cx="${X(endpoint)}" cy="50" r="6" fill="${included ? color : 'var(--card)'}" stroke="${color}" stroke-width="2"/>`;
        }
      }
    }
    svg += `<path d="M${X(x) - 5} 25 h10 l-5 8 z M${X(x)} 33 V41" fill="var(--ink)" stroke="var(--ink)" stroke-width="1.5"/>`;
    svg += vText(X(x), 19, fmt(x), 'var(--ink)', 17);
    el.querySelector('[data-numberline]').innerHTML = svg;
  }
};

addBlocks('inequalities', [{ at: 'mcq', before: true, blocks: [
  { t: 'h', text: T('Types of inequalities and how to read their solutions', 'أنواع المتباينات وكيف نقرأ حلولها') },
  { t: 'p', text: T('The **solution set** contains every allowed input that makes the comparison true. Start by marking where the two sides are equal or where an expression is undefined. A filled point belongs to the solution, and an open point is excluded. For continuous expressions, their order stays the same between these boundaries, so one test value tells you which intervals to keep.',
    '**مجموعة الحل** تضمّ كل مدخل مسموح يجعل المقارنة صحيحة. حدّد أولاً أين يتساوى الطرفان وأين يصبح أحد التعبيرين غير معرّف. النقطة المملوءة ضمن الحل، والمفتوحة خارجه. عندما يكون التعبيران متصلين بين حدّين يبقى ترتيبهما ثابتاً، فتستطيع اختبار قيمة واحدة لمعرفة هل الفترة كلها ضمن الحل.') },
  { t: 'widget', w: 'inequalityTypes' },
  { t: 'p', text: T('With **two variables**, a solution is a pair $(x,y)$. For $x+y≤4$, the pair $(1,2)$ works because its sum is 3. The boundary $x+y=4$ is included. If several inequalities must hold at once, keep the overlap of their shaded regions.',
    'مع **متغيّرين** يكون الحل زوجاً $(x,y)$. مثلاً، يحقّق الزوج $(1,2)$ المتباينة $x+y≤4$ لأن مجموعه ٣. والحدّ $x+y=4$ ضمن الحل. وإذا كان المطلوب تحقيق عدة متباينات في الوقت نفسه، نحتفظ بالجزء المشترك من مناطقها المظلّلة.') },
  { t: 'visual', kind: 'fn', xr: [0, 5], yr: [0, 5], xstep: 1, ystep: 1,
    curves: [{ f: '4-x', label: 'x + y = 4', lx: 2.7 }],
    fill: { f: '4-x', from: 0, to: 4, color: '#0d9488' },
    points: [{ x: 1, y: 2, label: '(1, 2)', color: '#0f766e' }, { x: 3, y: 3, label: '(3, 3)', color: '#be123c' }],
    caption: T('Shown in the first quadrant. The shaded points and the boundary satisfy $x+y≤4$. The point $(3,3)$ is outside because its sum is 6.',
      'يعرض الرسم الربع الأول. تحقّق النقاط المظلّلة ونقاط الحد المتباينة $x+y≤4$. تقع النقطة $(3,3)$ خارج المنطقة لأن مجموع إحداثيّيها ٦.') },
  { t: 'mcq', q: T('Why is −2 excluded from the solutions of $[[(x − 1)|(x + 2)]] ≥ 0$?', 'لماذا تُستثنى −٢ من حلول المتباينة $[[(x − 1)|(x + 2)]] ≥ 0$؟'),
    options: [T('The denominator equals zero.', 'المقام يساوي صفراً.'), T('The numerator equals zero.', 'البسط يساوي صفراً.'), T('All negative inputs are excluded.', 'تُستثنى كل المدخلات السالبة.')], answer: 0,
    explain: T('The quotient is undefined at −2. At 1 it is defined and equals zero, so 1 is included.', 'الكسر غير معرّف عند −٢. وعند ١ يكون معرّفاً ويساوي صفراً، لذا فإن ١ ضمن الحل.') }
] }]);
