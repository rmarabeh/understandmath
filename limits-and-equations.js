const advancedMathText = (en, ar, es, fr) => L(T(en, ar, es, fr));
const advancedMathDot = (x, y, color, radius = 5) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`;
const advancedMathLine = (d, color, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" ${extra}/>`;
const advancedPlot = (svg, label, content) => {
  svg.setAttribute('aria-label', label);
  svg.innerHTML = content;
};

for (const [key, en, ar, es, fr] of [
  ['limits.terms.title', 'Watch the terms and running totals', 'راقب الحدود والمجاميع الجزئية', 'Observa los términos y las sumas parciales', 'Observez les termes et les sommes partielles'],
  ['limits.terms.predict', 'Can the dots in the top chart approach zero while the bottom chart keeps rising?', 'هل يمكن أن تقترب النقاط في الرسم العلوي من الصفر بينما يواصل الرسم السفلي الارتفاع؟', '¿Pueden acercarse a cero los puntos de la gráfica superior mientras la inferior sigue subiendo?', 'Les points du graphique du haut peuvent-ils tendre vers zéro alors que celui du bas continue de monter ?'],
  ['equations.ode.title', 'Choose an initial value on a slope field', 'اختر قيمة ابتدائية على حقل الميول', 'Elige un valor inicial en un campo de pendientes', 'Choisissez une valeur initiale sur un champ de pentes'],
  ['equations.ode.predict', 'Do different starting values give the same curve or a family of curves?', 'هل تعطي القيم الابتدائية المختلفة المنحنى نفسه أم عائلة منحنيات؟', '¿Valores iniciales distintos dan la misma curva o una familia de curvas?', 'Des valeurs initiales différentes donnent-elles la même courbe ou une famille de courbes ?'],
  ['equations.heat.title', 'Follow heat along a rod', 'تتبّع الحرارة على طول القضيب', 'Sigue el calor a lo largo de una varilla', 'Suivez la chaleur le long d’une tige'],
  ['equations.heat.predict', 'Which point starts hottest? What happens to the profile when the ends stay cold?', 'أي نقطة تبدأ بأعلى حرارة؟ وماذا يحدث لمنحنى الحرارة إذا ظل الطرفان باردين؟', '¿Qué punto empieza más caliente? ¿Qué le pasa al perfil si los extremos siguen fríos?', 'Quel point est le plus chaud au départ ? Que devient le profil si les extrémités restent froides ?']
]) {
  I18N.en[key] = en;
  I18N.ar[key] = ar;
  I18N.es[key] = es;
  I18N.fr[key] = fr;
}

const convergenceCases = {
  geometric: { label: '1/2ⁿ', term: n => .5 ** n, sum: n => 1 - .5 ** n, vertical: [0, 1.2], step: .25, termLimit: 0, sumLimit: 1 },
  harmonic: { label: '1/n', term: n => 1 / n, sum: n => Array.from({ length: n }, (_, i) => 1 / (i + 1)).reduce((a, b) => a + b, 0), vertical: [0, 5], step: 1, termLimit: 0 },
  alternating: { label: '1, −1, 1, −1, …', term: n => n % 2 ? 1 : -1, sum: n => n % 2 ? 1 : 0, vertical: [-1.2, 1.3], step: 1 },
  growing: { label: '1, 2, 3, …', term: n => n, sum: n => n * (n + 1) / 2, vertical: [0, 900], step: 200 }
};

WIDGETS.convergencePlot = {
  title: 'limits.terms.title', predict: 'limits.terms.predict', defaults: { mode: 'geometric', n: 10 },
  build: st => `<div class="wctl convergence-picks">${seg('mode', Object.entries(convergenceCases).map(([key, c]) => [key, esc(c.label)]), st.mode)}</div>
    ${slider('n', advancedMathText('Show terms through n', 'اعرض الحدود حتى n', 'Mostrar términos hasta n', 'Montrer les termes jusqu’à n'), 1, 40, 1, st.n)}
    <p><strong>${advancedMathText('Terms', 'الحدود', 'Términos', 'Termes')} ${renderMath('a_n')}</strong></p>
    <svg viewBox="0 0 640 300" role="img" data-terms></svg>
    <p><strong>${advancedMathText('Running totals (partial sums)', 'المجاميع الجزئية', 'Sumas acumuladas (sumas parciales)', 'Totaux successifs (sommes partielles)')} ${renderMath('S_n')}</strong></p>
    <svg viewBox="0 0 640 300" role="img" data-sums></svg>
    <div class="steps" data-res aria-live="polite"></div>`,
  act(action, value, st) {
    if (action === 'mode') st.mode = value;
  },
  draw(el, { mode, n }, uid) {
    const c = convergenceCases[mode];
    setOut(el, 'n', n);
    setSeg(el, 'mode', mode);
    const draw = (plot, fn, vertical, step, limit, color, label) => {
      const { X, Y, s } = plotFrame([0, 40], vertical, { id: uid + plot, xstep: 5, ystep: step });
      let picture = s + vText(630, 288, 'n', 'var(--ink)', 16);
      if (limit !== undefined) {
        picture += advancedMathLine(`M${X(0)} ${Y(limit)} H${X(40)}`, '#0d9488', 'stroke-dasharray="7 5"') +
          vText(564, Y(limit) - 10, 'L = ' + limit, 'var(--ink)', 18);
      }
      for (let i = 1; i <= n; i++) picture += advancedMathDot(X(i), Y(fn(i)), color, i === n ? 7 : 4);
      advancedPlot(el.querySelector('[data-' + plot + ']'), label, picture);
    };
    const termVertical = mode === 'growing' ? [0, 42] : mode === 'alternating' ? [-1.2, 1.3] : [0, 1.2];
    draw('terms', c.term, termVertical, mode === 'growing' ? 10 : mode === 'alternating' ? 1 : .25, c.termLimit, '#4338ca',
      advancedMathText('Individual terms against their index n', 'الحدود المفردة مقابل رقم الحد n', 'Términos individuales según su índice n', 'Chaque terme en fonction de son indice n'));
    draw('sums', c.sum, c.vertical, c.step, c.sumLimit, '#b45309',
      advancedMathText('Running totals against the number of terms', 'المجاميع الجزئية مقابل عدد الحدود', 'Sumas acumuladas según el número de términos', 'Totaux successifs en fonction du nombre de termes'));
    const endings = {
      geometric: T('The terms tend to 0 and their running totals tend to 1.', 'تقترب الحدود من الصفر وتقترب المجاميع الجزئية من ١.', 'Los términos tienden a 0 y sus sumas acumuladas tienden a 1.', 'Les termes tendent vers 0 et leurs totaux successifs tendent vers 1.'),
      harmonic: T('The terms tend to 0. The running totals grow without bound.', 'تقترب الحدود من الصفر. وتزداد المجاميع الجزئية بلا حدّ.', 'Los términos tienden a 0. Las sumas acumuladas crecen sin límite.', 'Les termes tendent vers 0. Les totaux successifs croissent sans borne.'),
      alternating: T('Both plots bounce between two values, so neither settles at a limit.', 'يتناوب كل رسم بين قيمتين، فلا يستقر أيّهما عند نهاية.', 'Ambas gráficas saltan entre dos valores, así que ninguna se estabiliza en un límite.', 'Les deux graphiques oscillent entre deux valeurs : aucun ne se stabilise à une limite.'),
      growing: T('The terms and their running totals both grow without bound.', 'تزداد الحدود ومجاميعها الجزئية بلا حدّ.', 'Tanto los términos como sus sumas acumuladas crecen sin límite.', 'Les termes et leurs totaux successifs croissent tous deux sans borne.')
    };
    el.querySelector('[data-res]').innerHTML =
      renderMath(`a_{${n}} ≈ ${fmt(c.term(n), 6)}    S_{${n}} ≈ ${fmt(c.sum(n), 6)}`) + `<p>${esc(L(endings[mode]))}</p>`;
  }
};

WIDGETS.initialValueField = {
  title: 'equations.ode.title', predict: 'equations.ode.predict', defaults: { initial: 2 },
  build: st => `${slider('initial', advancedMathText('Initial value y(0)', 'القيمة الابتدائية y(0)', 'Valor inicial y(0)', 'Valeur initiale y(0)'), -3, 3, .5, st.initial)}
    <svg viewBox="0 0 640 300" role="img" data-svg></svg>
    <div class="steps" data-res aria-live="polite"></div>`,
  draw(el, { initial }, uid) {
    setOut(el, 'initial', fmt(initial));
    const { X, Y, s, curve, clip } = plotFrame([0, 4], [-3.5, 3.5], { id: uid, xstep: 1, ystep: 1 });
    let field = '';
    for (let t = 0; t <= 4; t += .4) {
      for (let y = -3; y <= 3; y += .5) {
        const angle = Math.atan2(-y * (Y(0) - Y(1)), X(1) - X(0));
        const dx = 10 * Math.cos(angle), dy = 10 * Math.sin(angle);
        field += advancedMathLine(`M${X(t) - dx} ${Y(y) + dy} l${2*dx} ${-2*dy}`, 'var(--muted)', 'opacity=".55"');
      }
    }
    const picture = s + `<g clip-path="url(#${clip})">` + field +
      advancedMathLine(curve(t => initial * Math.exp(-t)), '#4338ca') + '</g>' +
      advancedMathDot(X(0), Y(initial), '#b45309', 7) +
      vText(625, 287, 't', 'var(--ink)', 17) + vText(33, 20, 'y', 'var(--ink)', 17);
    advancedPlot(el.querySelector('[data-svg]'), advancedMathText('Slope field for y prime equals minus y', 'حقل ميول المعادلة مشتقة y تساوي سالب y', 'Campo de pendientes de y prima igual a menos y', 'Champ de pentes pour y prime égale moins y'), picture);
    el.querySelector('[data-res]').innerHTML =
      renderMath(`y′ = −y    y(0) = ${fmt(initial)}    y(t) = (${fmt(initial)})e^{−t}`);
  }
};

WIDGETS.heatRod = {
  title: 'equations.heat.title', predict: 'equations.heat.predict', defaults: { tick: 0, pos: .5, playing: false },
  build: st => `
    <div class="wctl"><button class="btn outline" data-act="play" type="button">${esc(t('wu.play'))}</button></div>
    ${slider('tick', advancedMathText('Time t', 'الزمن t', 'Tiempo t', 'Le temps t'), 0, 35, 1, st.tick)}
    ${slider('pos', advancedMathText('Position x', 'الموضع x', 'Posición x', 'La position x'), 0, 1, .05, st.pos)}
    <svg viewBox="0 0 640 370" role="img" data-svg></svg>
    <div class="steps" data-res aria-live="polite"></div>`,
  act(action, value, st, el, redraw) {
    if (action !== 'play' || st.playing) return;
    if (reduceMotion()) {
      st.tick = 35;
      el.querySelector('[data-k="tick"]').value = st.tick;
    } else {
      angleAnim(st, el, redraw, 'tick', 0, 35, 1400);
    }
  },
  draw(el, { tick, pos }, uid) {
    const time = tick / 100, heat = x => Math.exp(-(Math.PI ** 2) * time) * Math.sin(Math.PI * x);
    setOut(el, 'tick', fmt(time, 3));
    setOut(el, 'pos', fmt(pos, 2));
    const { X, Y, s, curve } = plotFrame([0, 1], [0, 1.1], { id: uid, xstep: .25, ystep: .25 });
    const strip = Array.from({ length: 48 }, (_, i) => {
      const v = heat((i + .5) / 48);
      return `<rect x="${X(i / 48)}" y="318" width="${560 / 48 + .2}" height="26"
        fill="hsl(${224 - 203 * v} 75% ${50 + 6 * v}%)"/>`;
    }).join('');
    const picture = s + advancedMathLine(curve(x => Math.sin(Math.PI * x)), 'var(--muted)', 'stroke-dasharray="7 5"') +
      advancedMathLine(curve(heat), '#b45309') + advancedMathLine(`M${X(pos)} ${Y(heat(pos))} V318`, '#4338ca', 'stroke-dasharray="5 5"') +
      advancedMathDot(X(pos), Y(heat(pos)), '#4338ca') + strip + vText(630, 286, 'x', 'var(--ink)', 17) +
      vText(32, 19, 'u', 'var(--ink)', 17) +
      vText(321, 365, advancedMathText('Temperature along the rod', 'الحرارة على طول القضيب', 'Temperatura a lo largo de la barra', 'Température le long de la tige'), 'var(--ink)', 19);
    advancedPlot(el.querySelector('[data-svg]'), advancedMathText('Temperature profile and heat strip at the selected time', 'منحنى الحرارة وشريطها عند الزمن المختار', 'Perfil de temperatura y franja de calor en el momento elegido', 'Profil de température et bande de chaleur à l’instant choisi'), picture);
    const direction = (pos > 0 && pos < 1) ? advancedMathText('The temperature at this point falls as time increases.', 'تنخفض الحرارة عند هذا الموضع مع مرور الزمن.', 'La temperatura en este punto baja a medida que pasa el tiempo.', 'La température en ce point baisse quand le temps augmente.')
      : advancedMathText('The boundary stays at zero.', 'يبقى الطرف عند الصفر.', 'El extremo se mantiene en cero.', 'Le bord reste à zéro.');
    el.querySelector('[data-res]').innerHTML =
      renderMath(`u(${fmt(pos,2)}, ${fmt(time,3)}) ≈ ${fmt(heat(pos),4)}`) + `<p>${esc(direction)}</p>`;
  }
};
