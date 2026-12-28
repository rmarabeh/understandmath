/* Trigonometry experiments for the shared conceptual lesson panel. */
const trigRadians = degrees => degrees * Math.PI / 180;
const trigNumber = value => Number(value.toFixed(3));
const trigPrimary = 'var(--primary-text)';
const trigAccent = 'var(--predict-ink)';
const trigOpposite = 'var(--trig-opposite)';
const trigAdjacent = 'var(--trig-adjacent)';

function trigPoint(cx, cy, radius, angle) {
  return [cx + radius * Math.cos(angle), cy - radius * Math.sin(angle)];
}

function trigDot([x, y], color = trigPrimary) {
  return `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`;
}

function trigLine([x1, y1], [x2, y2], color = 'currentColor', width = 2) {
  return `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
}

function trigArc(cx, cy, radius, start, end) {
  const a = trigPoint(cx, cy, radius, start);
  const b = trigPoint(cx, cy, radius, end);
  return `<path d="M${a.join(' ')} A${radius} ${radius} 0 ${Math.abs(end - start) > Math.PI ? 1 : 0} ${end < start ? 1 : 0} ${b.join(' ')}"
    fill="none" stroke="${trigPrimary}" stroke-width="3"/>`;
}

function trigText([x, y], label, color = 'currentColor') {
  return `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="12" direction="ltr">${esc(label)}</text>`;
}

function trigCircle(cx, cy, radius, angle, projections = false) {
  const center = [cx, cy];
  const point = trigPoint(cx, cy, radius, angle);
  const foot = [point[0], cy];
  const axes = `<path d="M${cx - radius - 8} ${cy} H${cx + radius + 8} M${cx} ${cy - radius - 8} V${cy + radius + 8}"
    stroke="currentColor" opacity=".5"/>
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="currentColor" opacity=".65"/>`;
  const components = projections ? trigLine(center, foot, trigAdjacent, 4) + trigLine(foot, point, trigOpposite, 4) : '';
  return axes + components + trigLine(center, point, 'currentColor', 2) + trigDot(point);
}

Object.assign(CEX, {
  'right-triangle-ratios': {
    guide: T('Read the three side labels from θ. Then change the scale and compare what happens to the lengths and to their ratios.',
      'اقرأ أسماء الأضلاع الثلاثة بالنسبة إلى θ. ثم غيّر حجم المثلث وقارن ما يحدث للأطوال والنسب بينها.', 'Identifica los tres lados a partir de θ. Luego cambia la escala y compara qué ocurre con las longitudes y con sus razones.', 'Lisez les noms des trois côtés à partir de θ. Changez ensuite l’échelle et comparez ce que deviennent les longueurs et leurs rapports.'),
    controls: [[T('Scale factor', 'عامل التكبير', 'Factor de escala', 'Facteur d’échelle'), 0.5, 2, 0.25, 1]],
    draw: ([scale]) => {
      const a = [70, 134], b = [70 + 72 * scale, 134], c = [b[0], 134 - 54 * scale];
      const rightAngle = `<path d="M${b[0] - 8} 134 v-8 h8" fill="none" stroke="currentColor"/>`;
      const adjacent = `${L(T('Adjacent', 'المجاور', 'Adyacente', 'Adjacent'))} · ${4 * scale}`;
      const opposite = `${L(T('Opposite', 'المقابل', 'Opuesto', 'Opposé'))} · ${3 * scale}`;
      const hypotenuse = `${L(T('Hypotenuse', 'الوتر', 'Hipotenusa', 'Hypoténuse'))} · ${5 * scale}`;
      return [
        trigLine(a, b, trigAdjacent, 3) + trigLine(b, c, trigOpposite, 3) + trigLine(a, c) + rightAngle +
        trigText([a[0] + 17, 131], 'θ') + trigText([(a[0] + b[0]) / 2, 151], adjacent, trigAdjacent) +
        trigText([b[0] + 49, (b[1] + c[1]) / 2 + 4], opposite, trigOpposite) +
        trigText([(a[0] + c[0]) / 2 - 8, (a[1] + c[1]) / 2 - 12], hypotenuse),
        `sin θ = ${3 * scale}/${5 * scale} = 0.6 · cos θ = 0.8 · tan θ = 0.75`
      ];
    }
  },
  'trigonometric-functions': {
    guide: T('Rotate the radius. The horizontal leg gives cosine and the vertical leg gives sine. Read their signs from the axes.',
      'أدر نصف القطر. يمثّل الضلع الأفقي جيب التمام ويمثّل الضلع الرأسي الجيب. حدّد إشارتيهما من المحورين.', 'Gira el radio. El cateto horizontal da el coseno y el vertical, el seno. Lee sus signos en los ejes.', 'Faites tourner le rayon. Le côté horizontal donne le cosinus et le côté vertical le sinus. Lisez leurs signes sur les axes.'),
    controls: [[T('Angle (°)', 'الزاوية (°)', 'Ángulo (°)', 'Angle (°)'), 0, 360, 1, 210]],
    draw: ([degrees]) => {
      const angle = trigRadians(degrees);
      const sine = Math.sin(angle), cosine = Math.cos(angle);
      const tangent = degrees % 180 === 90 ? CT('undefined', 'غير معرّف', 'no definida', 'non défini') : trigNumber(sine / cosine);
      return [
        trigCircle(160, 80, 62, angle, true) + trigText([234, 95], 'x') + trigText([172, 16], 'y'),
        `cos θ = ${trigNumber(cosine)} · sin θ = ${trigNumber(sine)} · tan θ = ${tangent}`
      ];
    }
  },
  'coterminal-angles': {
    guide: T('Choose a starting angle, then add or subtract whole turns. Compare the terminal ray with the original one.',
      'اختر زاوية ابتدائية، ثم أضف دورات كاملة أو اطرحها. قارن الضلع النهائي بالضلع الأصلي.', 'Elige un ángulo inicial y suma o resta vueltas completas. Compara el lado terminal con el original.', 'Choisissez un angle de départ, puis ajoutez ou retirez des tours entiers. Comparez la demi-droite terminale à celle de départ.'),
    controls: [[T('Starting angle (°)', 'الزاوية الابتدائية (°)', 'Ángulo inicial (°)', 'Angle de départ (°)'), 0, 359, 1, 30],
      [T('Signed number of full turns', 'عدد الدورات الكاملة بإشارته', 'Número de vueltas completas, con signo', 'Nombre de tours complets, avec signe'), -2, 2, 1, 1]],
    draw: ([degrees, turns]) => {
      const angle = trigRadians(degrees);
      const turnRing = turns === 0 ? '' : `<circle cx="160" cy="80" r="72" fill="none" stroke="${trigAccent}" stroke-dasharray="4 5"/>`;
      return [
        turnRing + trigCircle(160, 80, 59, angle) + trigArc(160, 80, 25, 0, angle),
        `${degrees}° + (${turns} × 360°) = ${degrees + 360 * turns}°`
      ];
    }
  },
  'reference-angles': {
    guide: T('The short arc shows the angle from the terminal ray to the nearest horizontal ray. Watch how the signs change across quadrants.',
      'يوضّح القوس القصير الزاوية بين الضلع النهائي وأقرب شعاع أفقي. لاحظ تغيّر الإشارات بين الأرباع.', 'El arco corto muestra el ángulo entre el lado terminal y la semirrecta horizontal más cercana. Observa cómo cambian los signos de un cuadrante a otro.', 'Le petit arc montre l’angle entre la demi-droite terminale et la demi-droite horizontale la plus proche. Observez comment les signes changent d’un quadrant à l’autre.'),
    controls: [[T('Angle (°)', 'الزاوية (°)', 'Ángulo (°)', 'Angle (°)'), 0, 360, 1, 150]],
    draw: ([degrees]) => {
      const angle = trigRadians(degrees);
      const horizontal = Math.round(degrees / 180) * 180;
      const reference = Math.abs(degrees - horizontal);
      const label = CT('Angle to the horizontal', 'الزاوية مع المحور الأفقي', 'Ángulo con la horizontal', 'Angle avec l’horizontale');
      return [
        trigCircle(160, 80, 62, angle, true) + trigArc(160, 80, 28, trigRadians(horizontal), angle),
        `${label}: ${reference}° · sin θ = ${trigNumber(Math.sin(angle))} · cos θ = ${trigNumber(Math.cos(angle))}`
      ];
    }
  },
  'radians-degrees': {
    guide: T('Change the radius while keeping the angle fixed. Compare the highlighted arc length with the radius.',
      'غيّر نصف القطر مع تثبيت الزاوية. قارن طول القوس الملوّن بنصف القطر.', 'Cambia el radio con el ángulo fijo. Compara la longitud del arco resaltado con el radio.', 'Changez le rayon en gardant l’angle fixe. Comparez la longueur de l’arc mis en évidence avec le rayon.'),
    controls: [[T('Radius', 'نصف القطر', 'Radio', 'Rayon'), 1, 4, 0.5, 2],
      [T('Angle (radians)', 'الزاوية (راديان)', 'Ángulo (radianes)', 'Angle (radians)'), 0, 6.25, 0.25, 1]],
    draw: ([radius, angle]) => {
      const center = [160, 82], size = 16 * radius;
      return [
        trigCircle(...center, size, angle) + trigLine(center, [center[0] + size, center[1]], trigAccent, 3) +
        trigArc(...center, size, 0, angle),
        `r = ${radius} · s = ${trigNumber(radius * angle)} · s/r = ${angle} rad ≈ ${trigNumber(angle * 180 / Math.PI)}°`
      ];
    }
  },
  'trig-identities': {
    guide: T('Rotate the unit radius. Its two perpendicular components can change sign, but their squares always add to 1. The bar shows how the two squares share that total.',
      'أدر نصف قطر دائرة الوحدة. قد تتغير إشارة كل مركبة متعامدة، لكن مجموع مربعيهما يساوي دائماً ١. يبيّن الشريط نصيب كل مربع من هذا المجموع.', 'Gira el radio unitario. Sus dos componentes perpendiculares pueden cambiar de signo, pero sus cuadrados siempre suman 1. La barra muestra cómo se reparten ese total los dos cuadrados.', 'Faites tourner le rayon unité. Ses deux composantes perpendiculaires peuvent changer de signe, mais la somme de leurs carrés vaut toujours 1. La barre montre comment les deux carrés se partagent ce total.'),
    controls: [[T('Angle (°)', 'الزاوية (°)', 'Ángulo (°)', 'Angle (°)'), 0, 360, 1, 45]],
    draw: ([degrees]) => {
      const angle = trigRadians(degrees);
      const sineSquared = trigNumber(Math.sin(angle) ** 2);
      const cosineSquared = trigNumber(Math.cos(angle) ** 2);
      return [
        trigCircle(160, 74, 58, angle, true) +
        `<rect x="62" y="146" width="196" height="10" rx="2" fill="${trigAccent}"/>
        <path d="M62 151 H${62 + 196 * cosineSquared}" stroke="${trigPrimary}" stroke-width="10"/>`,
        `cos² θ + sin² θ ≈ ${cosineSquared} + ${sineSquared} = 1`
      ];
    }
  },
  'sine-cosine-rules': {
    guide: T('Hold sides 5 and 7 fixed. Open or close the angle between them and watch the opposite side c. At 90°, the cosine term is zero. Compare c divided by the sine of its opposite angle with 5 divided by the sine of its opposite angle β.',
      'ثبّت الضلعين ٥ و٧. وسّع الزاوية بينهما أو ضيّقها وراقب الضلع المقابل c. عند ٩٠° يساوي حد جيب التمام صفراً. قارن قسمة c على جيب زاويته المقابلة بقسمة ٥ على جيب زاويته المقابلة β.', 'Deja fijos los lados 5 y 7. Abre o cierra el ángulo entre ellos y observa el lado opuesto c. A 90°, el término del coseno es cero. Compara c dividido entre el seno de su ángulo opuesto con 5 dividido entre el seno de su ángulo opuesto β.', 'Gardez fixes les côtés 5 et 7. Ouvrez ou fermez l’angle entre eux et observez le côté opposé c. À 90°, le terme en cosinus est nul. Comparez c divisé par le sinus de son angle opposé avec 5 divisé par le sinus de son angle opposé β.'),
    controls: [[T('Included angle (°)', 'الزاوية المحصورة (°)', 'Ángulo comprendido (°)', 'Angle compris (°)'), 15, 165, 1, 60]],
    draw: ([degrees]) => {
      const angle = trigRadians(degrees);
      const origin = [132, 132], end = [237, 132];
      const point = trigPoint(...origin, 75, angle);
      const correction = trigNumber(-70 * Math.cos(angle));
      const side = Math.sqrt(74 - 70 * Math.cos(angle));
      const beta = Math.atan2(end[1] - point[1], end[0] - point[0]);
      const ratio = trigNumber(side / Math.sin(angle));
      return [
        trigLine(origin, end) + trigLine(origin, point) + trigLine(end, point, trigPrimary, 3) +
        trigArc(...origin, 23, 0, angle) + trigArc(...end, 22, Math.PI - beta, Math.PI) +
        trigText([205, 128], 'β') + trigText([184, 151], '7') +
        trigText(trigPoint(...origin, 50, angle + 0.32), '5') +
        trigText([(end[0] + point[0]) / 2 + 8, (end[1] + point[1]) / 2 - 8], 'c', trigPrimary),
        `c² = 5² + 7² − 70 cos(${degrees}°) ≈ 74 ${correction < 0 ? '−' : '+'} ${Math.abs(correction)} · c ≈ ${trigNumber(side)} · c/sin(${degrees}°) = 5/sin β ≈ ${ratio}`
      ];
    }
  },
  'trig-graphs': {
    guide: T('Move along the graph. The linked dot tracks the height of the rotating point. Increase speed and count how many waves fit in the same interval.',
      'تحرّك على طول المنحنى. تتبع النقطة على المنحنى ارتفاع النقطة الدائرة. زد سرعة الدوران وعدّ الموجات في الفترة نفسها.', 'Avanza por la gráfica. El punto enlazado sigue la altura del punto que gira. Aumenta la velocidad y cuenta cuántas ondas caben en el mismo intervalo.', 'Déplacez-vous le long de la courbe. Le point lié suit la hauteur du point qui tourne. Augmentez la vitesse et comptez combien d’ondes tiennent dans le même intervalle.'),
    controls: [[T('Graph input x (°)', 'مدخل المنحنى x (°)', 'Entrada x de la gráfica (°)', 'Entrée x de la courbe (°)'), 0, 360, 1, 60],
      [T('Speed multiplier', 'مضاعف سرعة الدوران', 'Multiplicador de velocidad', 'Multiplicateur de vitesse'), 1, 3, 1, 1]],
    draw: ([degrees, speed]) => {
      const angle = trigRadians(degrees * speed);
      const graphX = x => 115 + x * 188 / 360;
      const graphY = y => 77 - y * 39;
      const circlePoint = trigPoint(51, 77, 39, angle);
      const graphPoint = [graphX(degrees), graphY(Math.sin(angle))];
      const graph = Array.from({ length: 181 }, (_, i) =>
        `${i === 0 ? 'M' : 'L'}${graphX(i * 2)} ${graphY(Math.sin(trigRadians(i * 2 * speed)))}`).join(' ');
      return [
        `<path d="M115 28 V126 M115 77 H307" stroke="currentColor" opacity=".5"/>
        <path d="M${circlePoint.join(' ')} H${graphPoint[0]}" stroke="${trigAccent}" stroke-dasharray="4 4" opacity=".65"/>
        <path d="${graph}" fill="none" stroke="${trigPrimary}" stroke-width="2.5"/>` +
        trigCircle(51, 77, 39, angle, true) + trigDot(graphPoint, trigAccent) +
        trigText([115, 143], '0°') + trigText([297, 143], '360°'),
        `y = sin(${speed}x) · y(${degrees}°) ≈ ${trigNumber(Math.sin(angle))} · ${CT('Period', 'الدور', 'Período', 'Période')} = ${360 / speed}°`
      ];
    }
  }
});

Object.assign(TRANSFER_SOLUTIONS, {
  'right-triangle-ratios': T('In a 30° right triangle, the opposite side is half the hypotenuse. Their units cancel, so sine is the number 1/2 regardless of size.',
    'في مثلث قائم فيه زاوية ٣٠°، يساوي الضلع المقابل نصف الوتر. تختصر وحدتا الطول، فيبقى الجيب ١/٢ مهما كان حجم المثلث.', 'En un triángulo rectángulo de 30°, el lado opuesto es la mitad de la hipotenusa. Las unidades se cancelan, así que el seno es el número 1/2 sea cual sea el tamaño.', 'Dans un triangle rectangle de 30°, le côté opposé est la moitié de l’hypoténuse. Leurs unités se simplifient : le sinus est donc le nombre 1/2, quelle que soit la taille.'),
  'trigonometric-functions': T('At 0° and 180° the radius lies on the horizontal axis, so its vertical coordinate is zero.',
    'عند ٠° و١٨٠° يقع نصف القطر على المحور الأفقي، فيكون إحداثيه الرأسي صفراً.', 'A 0° y 180° el radio queda sobre el eje horizontal, así que su coordenada vertical es cero.', 'À 0° et 180°, le rayon est sur l’axe horizontal, donc son ordonnée est nulle.'),
  'coterminal-angles': T('Subtract one full turn: 30° − 360° = −330°. Both angles end on the same ray.',
    'اطرح دورة كاملة: 30° − 360° = −330°. تنتهي الزاويتان عند الضلع نفسه.', 'Resta una vuelta completa: 30° − 360° = −330°. Ambos ángulos terminan en la misma semirrecta.', 'Soustrayez un tour complet : 30° − 360° = −330°. Les deux angles aboutissent à la même demi-droite.'),
  'reference-angles': T('A half-turn sends the point at 30° to the opposite side of the circle at 210°. The heights are +1/2 and −1/2.',
    'تنقل نصف دورة النقطة عند ٣٠° إلى الجهة المقابلة من الدائرة عند ٢١٠°. الإحداثيان الرأسيان هما +١/٢ و−١/٢.', 'Media vuelta lleva el punto de 30° al lado opuesto de la circunferencia, a 210°. Las alturas son +1/2 y −1/2.', 'Un demi-tour envoie le point de 30° du côté opposé du cercle, à 210°. Les hauteurs sont +1/2 et −1/2.'),
  'radians-degrees': T('A full turn traces the circumference 2πr. Divide by r to get 2π radians.',
    'تقطع الدورة الكاملة محيطاً طوله 2πr. بالقسمة على r نحصل على 2π راديان.', 'Una vuelta completa recorre la circunferencia, 2πr. Divide entre r para obtener 2π radianes.', 'Un tour complet parcourt la circonférence 2πr. Divisez par r pour obtenir 2π radians.'),
  'trig-identities': T('With radius 3 the raw coordinates satisfy x² + y² = 9. Dividing x and y by 3 gives cosine and sine, whose squares add to 1.',
    'عندما يكون نصف القطر ٣ تحقق الإحداثيات x² + y² = 9. بقسمة x وy على ٣ نحصل على جيب التمام والجيب، ومجموع مربعيهما ١.', 'Con radio 3, las coordenadas sin dividir cumplen x² + y² = 9. Al dividir x e y entre 3 se obtienen el coseno y el seno, cuyos cuadrados suman 1.', 'Avec un rayon 3, les coordonnées brutes vérifient x² + y² = 9. Diviser x et y par 3 donne le cosinus et le sinus, dont la somme des carrés vaut 1.'),
  'sine-cosine-rules': T('With adjacent sides 5 and 7, c² = 39 at 60° and c² = 109 at 120°. The obtuse angle puts the endpoints farther apart.',
    'مع ضلعين مجاورين طولهما ٥ و٧، يكون c² = 39 عند ٦٠° وc² = 109 عند ١٢٠°. تزيد الزاوية المنفرجة المسافة بين طرفي الضلعين.', 'Con lados adyacentes 5 y 7, c² = 39 a 60° y c² = 109 a 120°. El ángulo obtuso separa más los extremos.', 'Avec des côtés adjacents 5 et 7, c² = 39 à 60° et c² = 109 à 120°. L’angle obtus éloigne davantage les extrémités.'),
  'trig-graphs': T('At twice the speed a full turn takes half the input interval. The period shrinks from 360° to 180°.',
    'عند مضاعفة السرعة، تحتاج الدورة الكاملة إلى نصف فترة المدخل. يتقلص الدور من ٣٦٠° إلى ١٨٠°.', 'Al doble de velocidad, una vuelta completa ocupa la mitad del intervalo de entrada. El período se reduce de 360° a 180°.', 'À vitesse double, un tour complet prend la moitié de l’intervalle d’entrée. La période passe de 360° à 180°.'),
});

I18N.en['wangles.title'] = 'Compare rotations on the unit circle';
I18N.ar['wangles.title'] = 'قارن الدوران على دائرة الوحدة';
I18N.es['wangles.title'] = 'Compara rotaciones en la circunferencia unitaria';
I18N.fr['wangles.title'] = 'Comparez des rotations sur le cercle trigonométrique';
I18N.en['wangles.predict'] = 'Move θ. Predict which side of each axis the new point will land on. The horizontal projection gives cosine and the vertical projection gives sine.';
I18N.ar['wangles.predict'] = 'حرّك θ وتوقّع على أي جهة من كل محور ستقع النقطة الجديدة. الإسقاط الأفقي يعطي جيب التمام، والإسقاط الرأسي يعطي الجيب.';
I18N.es['wangles.predict'] = 'Mueve θ. Predice en qué lado de cada eje caerá el nuevo punto. La proyección horizontal da el coseno y la vertical da el seno.';
I18N.fr['wangles.predict'] = 'Faites varier θ. Prédisez de quel côté de chaque axe tombera le nouveau point. La projection horizontale donne le cosinus et la projection verticale donne le sinus.';

WIDGETS.angleIdentities = {
  title: 'wangles.title', predict: 'wangles.predict', defaults: { mode: 'double', deg: 60 },
  build: st => `
    <div class="wctl">${seg('mode', [
      ['double', L(T('Double θ', 'ضعف الزاوية θ', 'Duplicar θ', 'Doubler θ'))],
      ['half', L(T('Halve θ', 'نصف الزاوية θ', 'Reducir θ a la mitad', 'Diviser θ par deux'))]
    ], st.mode)}</div>
    ${slider('deg', L(T('Starting angle θ (°)', 'زاوية البداية θ (°)', 'Ángulo inicial θ (°)', 'Angle de départ θ (°)')), 0, 360, 1, st.deg)}
    <div class="angle-circles">
      <div><svg viewBox="0 0 196 180" role="img" data-original></svg><div class="steps" data-original-values></div></div>
      <div><svg viewBox="0 0 196 180" role="img" data-result-circle></svg><div class="steps" data-result-values></div></div>
    </div>
    <div class="steps" aria-live="polite" data-identity-values></div>`,
  act(action, value, st) {
    if (action === 'mode') st.mode = value;
  },
  draw(el, { mode, deg }) {
    const doubling = mode === 'double';
    const result = doubling ? 2 * deg : deg / 2;
    const resultLabel = doubling ? '2θ' : 'θ/2';
    const showCircle = (svg, value, label) => {
      const angle = trigRadians(value);
      const circleLabel = L(T('Unit circle at an angle of ', 'دائرة الوحدة عند زاوية قياسها ', 'Circunferencia unitaria en un ángulo de ', 'Cercle trigonométrique à un angle de ')) + value + '°';
      svg.setAttribute('aria-label', circleLabel);
      svg.innerHTML = trigCircle(98, 95, 63, angle, true) +
        trigText([98, 17], label + ' = ' + value + '°') +
        trigText([177, 109], 'x') + trigText([111, 32], 'y');
      return [Math.cos(angle), Math.sin(angle)];
    };
    const original = showCircle(el.querySelector('[data-original]'), deg, 'θ');
    const transformed = showCircle(el.querySelector('[data-result-circle]'), result, resultLabel);
    el.querySelector('[data-original-values]').innerHTML = renderMath('(cos θ, sin θ) ≈ ') + renderMath(`(${original.map(x => fmt(x, 3)).join(', ')})`);
    el.querySelector('[data-result-values]').innerHTML = renderMath(`(cos(${resultLabel}), sin(${resultLabel})) ≈ `) + renderMath(`(${transformed.map(x => fmt(x, 3)).join(', ')})`);
    setOut(el, 'deg', deg + '°');
    setSeg(el, 'mode', mode);

    const [cos, sin] = original;
    const [newCos, newSin] = transformed;
    const signedRoot = (sign, square) => (sign < -1e-10 ? '−' : '') + `√(${fmt(square, 6)})`;
    const rows = doubling ? [
      `sin(2θ) ≈ 2 × (${fmt(sin, 3)}) × (${fmt(cos, 3)}) ≈ ${fmt(newSin, 3)}`,
      `cos(2θ) ≈ (${fmt(cos, 3)})² − (${fmt(sin, 3)})² ≈ ${fmt(newCos, 3)}`
    ] : [
      `sin(θ/2) ≈ ${signedRoot(newSin, (1 - cos) / 2)} ≈ ${fmt(newSin, 3)}`,
      `cos(θ/2) ≈ ${signedRoot(newCos, (1 + cos) / 2)} ≈ ${fmt(newCos, 3)}`
    ];
    el.querySelector('[data-identity-values]').innerHTML = rows.map(row => `<div>${renderMath(row)}</div>`).join('');
  }
};

Object.assign(I18N.en, {
  'wcoord.title': 'Read cosine and sine as coordinates on the unit circle',
  'wcoord.predict': 'The radius is 1. Choose an angle, then read the point: its $x$ coordinate is $\\cos θ$ and its $y$ coordinate is $\\sin θ$.',
  'wratio.title': 'A circle of any radius r',
  'wratio.predict': 'Keep the angle fixed and change $r$. The coordinates $x$ and $y$ grow, so divide them by $r$. What happens to the ratios?'
});
Object.assign(I18N.ar, {
  'wcoord.title': 'اقرأ جيب التمام والجيب إحداثيين على دائرة الوحدة',
  'wcoord.predict': 'نصف القطر يساوي ١. اختر زاوية ثم اقرأ النقطة: إحداثيها $x$ هو $\\cos θ$ وإحداثيها $y$ هو $\\sin θ$.',
  'wratio.title': 'دائرة نصف قطرها أي عدد r',
  'wratio.predict': 'ثبّت الزاوية وغيّر $r$. يكبر الإحداثيان $x$ و$y$، لذلك نقسمهما على $r$. ماذا يحدث للنسبتين؟'
});
Object.assign(I18N.es, {
  'wcoord.title': 'Lee el coseno y el seno como coordenadas en la circunferencia unitaria',
  'wcoord.predict': 'El radio es 1. Elige un ángulo y lee el punto: su coordenada $x$ es $\\cos θ$ y su coordenada $y$ es $\\sin θ$.',
  'wratio.title': 'Una circunferencia de cualquier radio r',
  'wratio.predict': 'Deja fijo el ángulo y cambia $r$. Las coordenadas $x$ e $y$ crecen, así que divídelas entre $r$. ¿Qué ocurre con las razones?'
});
Object.assign(I18N.fr, {
  'wcoord.title': 'Lire le cosinus et le sinus comme coordonnées sur le cercle trigonométrique',
  'wcoord.predict': 'Le rayon est 1. Choisissez un angle, puis lisez le point : sa coordonnée $x$ est $\\cos θ$ et sa coordonnée $y$ est $\\sin θ$.',
  'wratio.title': 'Un cercle de rayon r quelconque',
  'wratio.predict': 'Gardez l’angle fixe et changez $r$. Les coordonnées $x$ et $y$ grandissent ; divisez-les donc par $r$. Que deviennent les rapports ?'
});

/** Circle with the point (x, y) at an angle, its two coordinate legs and the known angles. */
function trigCoordinateCircle(degrees, size, radiusLabel, pointLabel, xLabel, yLabel) {
  const cx = 235, cy = 200, angle = trigRadians(degrees);
  const point = trigPoint(cx, cy, size, angle), foot = [point[0], cy];
  const below = Math.sin(angle) < -1e-9, left = Math.cos(angle) < -1e-9;
  const text = (x, y, label, color, anchor = 'middle', fontSize = 17) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${fontSize}" font-weight="bold" direction="ltr" stroke="var(--card)" stroke-width="5" paint-order="stroke">${esc(label)}</text>`;
  const marks = KNOWN_ANGLES.filter(known => known.angle !== 360).map(({ angle: value, color }) =>
    `<circle cx="${cx + size * Math.cos(trigRadians(value))}" cy="${cy - size * Math.sin(trigRadians(value))}" r="3.5" fill="${color}"/>`).join('');
  const hasX = Math.abs(Math.cos(angle)) > 1e-9, hasY = Math.abs(Math.sin(angle)) > 1e-9;
  return `<path d="M35 ${cy} H435 M${cx} 25 V375" class="g-axis"/>
    <circle cx="${cx}" cy="${cy}" r="${size}" fill="none" class="g-axis" stroke-width="1.5"/>${marks}` +
    text(446, cy + 5, 'x', 'var(--ink)') + text(cx, 17, 'y', 'var(--ink)') +
    (hasX ? trigLine([cx, cy], foot, trigAdjacent, 5) : '') + (hasY ? trigLine(foot, point, trigOpposite, 5) : '') +
    trigLine([cx, cy], point, 'var(--ink)', 2.5) + trigDot(point).replace('r="4"', 'r="7"') +
    (hasX ? text((cx + foot[0]) / 2, cy + (below ? -10 : 22), xLabel, trigAdjacent) : '') +
    (hasY ? text(point[0] + (left ? -9 : 9), (cy + point[1]) / 2 + 6, yLabel, trigOpposite, left ? 'end' : 'start') : '') +
    (hasX && hasY ? text((cx + point[0]) / 2 + (left ? 12 : -12), (cy + point[1]) / 2 + (below ? 16 : -6), radiusLabel, 'var(--ink)', left ? 'start' : 'end') : '') +
    text(Math.min(355, Math.max(115, point[0] + 30 * Math.cos(angle))), point[1] + (below ? 32 : -18), pointLabel, trigPrimary, 'middle', 19);
}

const knownAnglePicks = degrees => `<div class="wctl">${seg('angle',
  KNOWN_ANGLES.map(({ angle }) => [String(angle), angle + '°']), degrees)}</div>
  ${slider('deg', L(T('Angle θ', 'الزاوية θ', 'Ángulo θ', 'Angle θ')), 0, 360, 1, degrees)}`;

function chooseKnownAngle(action, value, st, el) {
  if (action !== 'angle') return;
  st.deg = +value;
  el.querySelector('[data-k="deg"]').value = st.deg;
}

function showCircleExample(el, degrees, label, svgContent, rows) {
  setOut(el, 'deg', degrees + '°');
  setSeg(el, 'angle', degrees);
  const svg = el.querySelector('[data-svg]');
  svg.innerHTML = svgContent;
  svg.setAttribute('aria-label', label);
  el.querySelector('[data-res]').innerHTML = rows.map(row => `<div>${renderMath(row)}</div>`).join('');
}

WIDGETS.unitCoordinates = {
  title: 'wcoord.title', predict: 'wcoord.predict', defaults: { deg: 150 }, ownSpeed: true,
  build: st => `<svg viewBox="0 0 470 400" class="circle-coordinates" role="img" data-svg></svg>
    <div class="steps" data-res aria-live="polite"></div>${knownAnglePicks(st.deg)}`,
  act: chooseKnownAngle,
  draw(el, { deg }) {
    const known = isKnownAngle(deg);
    const cosine = Math.cos(trigRadians(deg)), sine = Math.sin(trigRadians(deg));
    const x = known ? exactCosine(deg) : fmt(cosine, 3), y = known ? exactSine(deg) : fmt(sine, 3);
    showCircleExample(el, deg, `${L(T('Unit circle, angle', 'دائرة الوحدة، الزاوية', 'Circunferencia unitaria, ángulo', 'Cercle trigonométrique, angle'))} ${deg}°: (${x}, ${y})`,
      trigCoordinateCircle(deg, 135, 'r = 1', `(${x}, ${y})`, 'x = cos θ', 'y = sin θ'), [
        `x = \\cos ${deg}° ${trigValue(cosine, known ? x : undefined)}`,
        `y = \\sin ${deg}° ${trigValue(sine, known ? y : undefined)}`,
        `(x, y) = (\\cos θ, \\sin θ) ${known ? '=' : '≈'} (${stackFraction(x)}, ${stackFraction(y)})`
      ]);
  }
};

WIDGETS.radiusRatios = {
  title: 'wratio.title', predict: 'wratio.predict', defaults: { deg: 30, r: 4 }, ownSpeed: true,
  build: st => `<svg viewBox="0 0 470 400" class="circle-coordinates" role="img" data-svg></svg>
    <div class="steps" data-res aria-live="polite"></div>
    ${slider('r', L(T('Radius r', 'نصف القطر r', 'Radio r', 'Rayon r')), 1, 5, 1, st.r)}${knownAnglePicks(st.deg)}`,
  act: chooseKnownAngle,
  draw(el, { deg, r }) {
    const known = isKnownAngle(deg);
    const cosine = Math.cos(trigRadians(deg)), sine = Math.sin(trigRadians(deg));
    const x = fmt(r * cosine, 3), y = fmt(r * sine, 3);
    setOut(el, 'r', r);
    const unitCircle = r === 1 ? '' : '<circle cx="235" cy="200" r="29" fill="none" stroke="var(--predict-ink)" stroke-width="1.5" stroke-dasharray="4 4"/>';
    showCircleExample(el, deg, `${L(T('Circle of radius', 'دائرة نصف قطرها', 'Circunferencia de radio', 'Cercle de rayon'))} ${r}, θ = ${deg}°: (${x}, ${y})`,
      unitCircle + trigCoordinateCircle(deg, 29 * r, `r = ${r}`, `(${x}, ${y})`, 'x', 'y'), [
        `\\sin θ = [[y|r]] = [[${y}|${r}]] ${trigValue(sine, known ? exactSine(deg) : undefined)}`,
        `\\cos θ = [[x|r]] = [[${x}|${r}]] ${trigValue(cosine, known ? exactCosine(deg) : undefined)}`
      ]);
  }
};

function trigRatioTriangle() {
  const opposite = trigOpposite, adjacent = trigAdjacent;
  const label = (name, symbol) => L(name) + ' · ' + symbol;
  return {
    h: 325,
    svg: `<path d="M88 251 H407 V52 Z" fill="var(--predict-bg)"/>` +
      trigLine([88, 251], [407, 251], adjacent, 6) +
      trigLine([407, 251], [407, 52], opposite, 6) +
      trigLine([88, 251], [407, 52], 'var(--ink)', 4) +
      '<path d="M383 251 V227 H407" fill="none" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M137 251 A49 49 0 0 0 129.6 225" fill="none" stroke="var(--ink)" stroke-width="2"/>' +
      vText(157, 244, 'θ', 'var(--ink)', 25) +
      vText(238, 131, label(T('Hypotenuse', 'الوتر', 'Hipotenusa', 'Hypoténuse'), 'c'), 'var(--ink)', 25) +
      vText(500, 158, label(T('Opposite', 'المقابل', 'Opuesto', 'Opposé'), 'a'), opposite, 25) +
      vText(247, 295, label(T('Adjacent', 'المجاور', 'Adyacente', 'Adjacent'), 'b'), adjacent, 25)
  };
}
