const DRAW_COPY = {
  title: T('Draw with or without replacement', 'السحب مع الإرجاع وبدونه', 'Extrae con o sin reemplazo', 'Tirer avec ou sans remise'),
  predict: T('Which counters can you draw next after seeing a red counter first?', 'ما القطع التي يمكنك سحبها بعد ظهور قطعة حمراء أولاً؟', 'Si primero sale una ficha roja, ¿qué fichas puedes extraer después?', 'Quels jetons pouvez-vous tirer ensuite après avoir vu un jeton rouge en premier ?')
};
for (const [key, copy] of Object.entries(DRAW_COPY)) {
  I18N.en['wdraw.' + key] = copy.en;
  I18N.ar['wdraw.' + key] = copy.ar;
  I18N.es['wdraw.' + key] = copy.es;
  I18N.fr['wdraw.' + key] = copy.fr;
}

WIDGETS.drawDependence = {
  title: 'wdraw.title', predict: 'wdraw.predict', defaults: { replacement: 'yes' },
  build: st => `
    <div class="wctl">${seg('replacement', [
      ['yes', L(T('Put it back', 'أعِد القطعة', 'Devolverla', 'Le remettre'))],
      ['no', L(T('Keep it out', 'أبقِ القطعة خارجاً', 'Dejarla fuera', 'Le garder dehors'))]
    ], st.replacement)}</div>
    <svg viewBox="0 0 400 142" role="img" data-svg></svg>
    <svg viewBox="0 0 640 275" role="img" data-probability-tree></svg>
    <div class="steps" data-result aria-live="polite"></div>`,
  act(action, value, st) {
    if (action === 'replacement') st.replacement = value;
  },
  draw(el, st) {
    const returned = st.replacement === 'yes';
    const available = returned ? [true, true, false, false] : [true, false, false];
    const red = available.filter(Boolean).length;
    const svg = el.querySelector('[data-svg]');
    const label = L(T('Counters available for the second draw', 'القطع المتاحة للسحب الثاني', 'Fichas disponibles para la segunda extracción', 'Jetons disponibles pour le deuxième tirage'));
    setSeg(el, 'replacement', st.replacement);
    svg.setAttribute('aria-label', label);
    svg.innerHTML = vText(200, 27, label, 'var(--ink)', 17) +
      available.map((isRed, index) => {
        const x = 200 + (index - (available.length - 1) / 2) * 67;
        const color = isRed ? '#be123c' : '#1d4ed8';
        const word = isRed ? T('Red', 'حمراء', 'Roja', 'Rouge') : T('Blue', 'زرقاء', 'Azul', 'Bleu');
        return `<circle cx="${x}" cy="77" r="24" fill="${color}" stroke="var(--ink)" stroke-width="1"/>` +
          vText(x, 122, word, 'var(--ink)', 15);
      }).join('');
    const tree = el.querySelector('[data-probability-tree]');
    tree.innerHTML = probabilityTreeSVG(counterProbabilityTree(returned)).svg;
    tree.setAttribute('aria-label', L(T('Tree of both draws with the two-red path highlighted', 'شجرة السحبتين مع تمييز مسار سحب قطعتين حمراوين', 'Árbol de las dos extracciones con el camino de dos rojas resaltado', 'Arbre des deux tirages avec le chemin rouge-rouge mis en évidence')));
    el.querySelector('[data-result]').innerHTML =
      esc(L(T('Chance of red on the second draw', 'احتمال الأحمر في السحب الثاني', 'Probabilidad de roja en la segunda extracción', 'Probabilité de rouge au deuxième tirage'))) +
      ' ' + renderMath(`[[${red}|${available.length}]]`);
  }
};

/* A two-stage tree. Each branch stores its numerator and denominator as counts. */
function probabilityTreeSVG(tree, P = 1) {
  const xs = [45, 270, 487], rootY = 153;
  const heads = [tree.start, ...tree.stages, T('Full path', 'المسار الكامل', 'Camino', 'Chemin complet')];
  let svg = heads.map((heading, i) =>
    vText([xs[0], xs[1], xs[2], 585][i], 28, heading, 'var(--ink)', 21)).join('');
  const ratio = ([n, d]) => `${n}/${d}`;
  const branch = (x, y, toX, toY, chance, highlighted, progress) => {
    const color = highlighted ? 'var(--primary-text)' : 'var(--muted)';
    return `<g opacity="${progress}"><path d="M${x} ${y} L${toX} ${toY}" stroke="${color}" stroke-width="${highlighted ? 4 : 2}"/>` +
      vText((x + toX) / 2, (y + toY) / 2 - 10, ratio(chance), color, 23, 'middle',
        'stroke="var(--card)" stroke-width="7" paint-order="stroke"') + '</g>';
  };
  svg += `<circle cx="${xs[0]}" cy="${rootY}" r="6" fill="var(--ink)"/>`;
  tree.children.forEach(({ label, chance, next }, i) => {
    const y = 91 + 124 * i;
    const active = next.some(outcome => outcome.highlight);
    const stage = vPhase(P, 0, .45);
    svg += branch(xs[0], rootY, xs[1], y, chance, active, stage);
    svg += `<g opacity="${stage}"><circle cx="${xs[1]}" cy="${y}" r="5" fill="var(--ink)"/>` +
      vText(xs[1], y - 17, label, 'var(--ink)', 24) + '</g>';
    next.forEach(({ label: outcome, chance: conditional, highlight }, j) => {
      const endY = y - 33 + 66 * j;
      const stage = vPhase(P, .4, 1);
      const n = chance[0] * conditional[0], d = chance[1] * conditional[1], div = gcd(n, d);
      const color = highlight ? 'var(--primary-text)' : 'var(--ink)';
      svg += branch(xs[1], y, xs[2], endY, conditional, highlight, stage);
      svg += `<g opacity="${stage}"><circle cx="${xs[2]}" cy="${endY}" r="5" fill="${color}"/>` +
        vText(xs[2], endY - 11, outcome, color, vlabel(outcome).length > 10 ? 16 : 23) +
        vText(585, endY + 7, ratio([n / div, d / div]), color, 24) + '</g>';
    });
  });
  return { h: 275, svg };
}

function counterProbabilityTree(returned) {
  const red = T('Red', 'حمراء', 'Roja', 'Rouge'), blue = T('Blue', 'زرقاء', 'Azul', 'Bleu');
  const total = returned ? 4 : 3;
  const same = returned ? 2 : 1;
  return {
    start: T('Start', 'البداية', 'Inicio', 'Départ'), stages: [T('First draw', 'السحب الأول', 'Primera extracción', 'Premier tirage'), T('Second draw', 'السحب الثاني', '2.ª extracción', 'Deuxième tirage')],
    children: [
      { label: red, chance: [2, 4], next: [{ label: red, chance: [same, total], highlight: true }, { label: blue, chance: [2, total] }] },
      { label: blue, chance: [2, 4], next: [{ label: red, chance: [2, total] }, { label: blue, chance: [same, total] }] }
    ]
  };
}
