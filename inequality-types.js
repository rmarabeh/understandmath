/* Each interval uses null for an unbounded end. Endpoint flags mark inclusion. */
const INEQUALITY_TYPES = {
  linear: {
    name: T('Linear', 'خطية', 'Lineal', 'Linéaire'), equation: '2x + 1 ≤ 5', solution: 'x ≤ 2',
    intervals: [[null, 2, false, true]],
    idea: T('As $x$ increases, $2x+1$ increases at a constant rate. At $x=2$ it reaches 5, so all inputs to the left work. The filled dot includes 2 because equality is allowed.',
      'كلما زادت $x$ زادت قيمة $2x+1$ بمعدل ثابت. تصل القيمة إلى ٥ عند $x=2$، فتَصلح جميع القيم إلى اليسار. النقطة المملوءة تشمل ٢ لأن المساواة مسموحة.', 'Cuando $x$ aumenta, $2x+1$ aumenta a ritmo constante. En $x=2$ llega a 5, así que todas las entradas a la izquierda cumplen. El punto relleno incluye el 2 porque se permite la igualdad.', 'Quand $x$ augmente, $2x+1$ augmente à un rythme constant. En $x=2$, il atteint 5 : toutes les entrées à gauche conviennent donc. Le point plein comprend 2, car l’égalité est permise.')
  },
  and: {
    name: T('Compound (AND)', 'مركّبة (و)', 'Compuesta (Y)', 'Composée (ET)'), equation: '−1 < x ≤ 3', solution: '(−1, 3]',
    intervals: [[-1, 3, false, true]],
    idea: T('An input must satisfy **both** conditions. The solution is the overlap of $x>−1$ and $x≤3$. The open dot leaves out −1, and the filled dot includes 3.',
      'يجب أن يحقّق المدخل **الشرطين معاً**. الحل هو الجزء المشترك بين $x>−1$ و$x≤3$. النقطة المفتوحة تستثني −١، والمملوءة تشمل ٣.', 'Una entrada debe cumplir **ambas** condiciones. La solución es la parte común de $x>−1$ y $x≤3$. El punto abierto excluye el −1 y el punto relleno incluye el 3.', 'Une entrée doit vérifier **les deux** conditions. La solution est la partie commune à $x>−1$ et $x≤3$. Le point ouvert exclut −1 et le point plein comprend 3.')
  },
  or: {
    name: T('Compound (OR)', 'مركّبة (أو)', 'Compuesta (O)', 'Composée (OU)'), equation: 'x ≤ −1  OR  x > 3', solution: '(−∞, −1] ∪ (3, ∞)',
    intervals: [[null, -1, false, true], [3, null, false, false]],
    idea: T('An input can satisfy **either** condition. Combine the two sets of values. Every input between −1 and 3 fails both checks, and 3 itself also fails.',
      'يكفي أن يحقّق المدخل **أحد الشرطين**. نجمع مجموعتي القيم. كل قيمة بين −١ و٣ تفشل في تحقيق الشرطين، وكذلك ٣ نفسها.', 'Una entrada puede cumplir **cualquiera** de las condiciones. Une los dos conjuntos de valores. Todas las entradas entre −1 y 3 fallan en ambas, y el propio 3 también falla.', 'Une entrée peut vérifier **l’une ou l’autre** condition. Réunissez les deux ensembles de valeurs. Toute entrée entre −1 et 3 échoue aux deux tests, et 3 lui-même échoue aussi.')
  },
  absolute: {
    name: T('Absolute value', 'قيمة مطلقة', 'Valor absoluto', 'Valeur absolue'), equation: '|x − 1| ≤ 2', solution: '−1 ≤ x ≤ 3',
    intervals: [[-1, 3, true, true]],
    idea: T('$|x−1|$ is the **distance from 1**. Walk two units in each direction to find the boundaries. All points between them are at most two units away, including the ends. A condition such as $|x−1|>2$ would select the two outer rays.',
      '$|x−1|$ هي **المسافة من ١**. تحرّك وحدتين في كل اتجاه لتجد الحدّين. المسافة من ١ إلى أي نقطة بينهما لا تتجاوز وحدتين، بما في ذلك الحدّان. والشرط $|x−1|>2$ يختار الشعاعين الخارجيين.', '$|x−1|$ es la **distancia al 1**. Camina dos unidades en cada sentido para encontrar los límites. Todos los puntos entre ellos están como máximo a dos unidades, incluidos los extremos. Una condición como $|x−1|>2$ elegiría las dos semirrectas exteriores.', '$|x−1|$ est la **distance à 1**. Avancez de deux unités dans chaque sens pour trouver les frontières. Tous les points entre elles sont à deux unités au plus, extrémités comprises. Une condition comme $|x−1|>2$ choisirait les deux demi-droites extérieures.')
  },
  quadratic: {
    name: T('Quadratic', 'تربيعية', 'Cuadrática', 'Du second degré'), equation: 'x² < 4', solution: '−2 < x < 2',
    intervals: [[-2, 2, false, false]],
    idea: T('Draw $y=x²$ and the horizontal line $y=4$. They meet at $x=−2$ and $x=2$. Between those inputs the parabola lies below the line. At each endpoint the heights are equal, so both dots are open.',
      'ارسم $y=x²$ والمستقيم الأفقي $y=4$. يلتقيان عند $x=−2$ و$x=2$. وبين القيمتين يقع القطع المكافئ تحت المستقيم. وعند كل حد يتساوى الارتفاعان، لذا فالنقطتان مفتوحتان.', 'Dibuja $y=x²$ y la recta horizontal $y=4$. Se cortan en $x=−2$ y $x=2$. Entre esas entradas la parábola queda por debajo de la recta. En cada extremo las alturas son iguales, así que ambos puntos son abiertos.', 'Tracez $y=x²$ et la droite horizontale $y=4$. Elles se coupent en $x=−2$ et $x=2$. Entre ces entrées, la parabole est sous la droite. À chaque extrémité, les hauteurs sont égales : les deux points sont donc ouverts.')
  },
  rational: {
    name: T('Rational', 'كسرية', 'Racional', 'Rationnel'), equation: '[[(x − 1)|(x + 2)]] ≥ 0', solution: '(−∞, −2) ∪ [1, ∞)',
    intervals: [[null, -2, false, false], [1, null, true, false]],
    idea: T('The numerator and denominator change sign at 1 and −2. Test one input in each of the three intervals. A quotient is positive when both signs agree. At 1 it equals zero and is included. At −2 the denominator is zero, so the expression is undefined and the dot stays open.',
      'تتغيّر إشارة البسط عند ١ وإشارة المقام عند −٢. اختبر قيمة في كل فترة من الفترات الثلاث. يكون حاصل القسمة موجباً عندما تتفق الإشارتان. عند ١ يساوي الكسر صفراً فتُقبل القيمة. وعند −٢ يساوي المقام صفراً، فيكون الكسر غير معرّف وتظل النقطة مفتوحة.', 'El numerador y el denominador cambian de signo en 1 y −2. Prueba una entrada en cada uno de los tres intervalos. Un cociente es positivo cuando ambos signos coinciden. En 1 vale cero y se incluye. En −2 el denominador es cero, así que la expresión no está definida y el punto queda abierto.', 'Le numérateur et le dénominateur changent de signe en 1 et en −2. Testez une entrée dans chacun des trois intervalles. Un quotient est positif quand les deux signes sont les mêmes. En 1, il est nul et compris. En −2, le dénominateur est nul : l’expression n’est pas définie et le point reste ouvert.')
  }
};

const INEQUALITY_COPY = {
  title: T('Explore solution sets', 'استكشف مجموعات الحل', 'Explora conjuntos solución', 'Explorer les ensembles de solutions'),
  predict: T('Choose a type and predict where the solutions lie. Move the test value to see whether it belongs to the highlighted set.', 'اختر نوعاً وتوقّع أين تقع الحلول. حرّك قيمة الاختبار لترى هل تنتمي إلى المجموعة المظلّلة.', 'Elige un tipo y predice dónde están las soluciones. Mueve el valor de prueba para ver si pertenece al conjunto resaltado.', 'Choisissez un type et prévoyez où se trouvent les solutions. Déplacez la valeur test pour voir si elle appartient à l’ensemble mis en évidence.'),
  test: T('Test value', 'قيمة الاختبار', 'Valor de prueba', 'Valeur test'),
  solution: T('Solution set', 'مجموعة الحل', 'Conjunto solución', 'Ensemble des solutions'),
  passes: T('satisfies the inequality', 'تحقّق المتباينة', 'cumple la desigualdad', 'vérifie l’inéquation'),
  fails: T('does not satisfy the inequality', 'لا تحقّق المتباينة', 'no cumple la desigualdad', 'ne vérifie pas l’inéquation'),
  undefined: T('makes the denominator zero', 'تجعل المقام صفراً', 'hace cero el denominador', 'annule le dénominateur'),
  plot: T('Number line showing the solution set and the current test value', 'خط أعداد يبيّن مجموعة الحل وقيمة الاختبار الحالية', 'Recta numérica con el conjunto solución y el valor de prueba actual', 'Droite numérique montrant l’ensemble des solutions et la valeur test actuelle')
};
for (const [key, copy] of Object.entries(INEQUALITY_COPY)) {
  I18N.en['wi.' + key] = copy.en;
  I18N.ar['wi.' + key] = copy.ar;
  I18N.es['wi.' + key] = copy.es;
  I18N.fr['wi.' + key] = copy.fr;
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
    el.querySelector('[data-equation]').innerHTML = renderMath(mode.equation.replace('OR', L(T('or', 'أو', 'o', 'ou'))));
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
