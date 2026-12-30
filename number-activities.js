/* Activities for the first number lessons: packing in tens, common pieces, and stepping along the number line. */
/** Crates, bags and loose oranges side by side. `slide(crate, dx, dy)` gives the attributes that move a crate's bags in from the bag area. */
function packingPicture(total, crates, bags, slide) {
  const each = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const bag = `<path d="M-6 0 h12 l12 24 q0 18 -18 18 q-18 0 -18 -18 Z" fill="#fde3b3" stroke="#9a5200" stroke-width="2"/>` + exampleLabel(0, 32, '10', 17, '#2b1a0c');
  const place = i => [173 + i % 5 * 41, 34 + Math.floor(i / 5) * 72];
  const loose = total - 100 * crates - 10 * bags;
  const [columns, gap, radius] = total > 150 ? [26, 10.3, 4.2] : [15, 18, 8];   // a big pile needs smaller oranges
  let picture = examplePath('M146 12 V200 M362 12 V200', 'var(--line)');
  picture += each(10, i => `<circle cx="${place(i)[0]}" cy="${place(i)[1] + 22}" r="19" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 5"/>`);
  picture += each(bags, i => `<g transform="translate(${place(i)})">${bag}</g>`);
  picture += each(loose, i => `<circle cx="${374 + i % columns * gap}" cy="${22 + Math.floor(i / columns) * (gap + 2)}" r="${radius}" fill="#f59e0b" stroke="#9a5200"/>`);
  picture += each(crates, c => exampleBox(4, 10 + c * 64, 134, 58, '#c38c5c', 'rx="6" stroke="#744221" stroke-width="3"') + exampleLabel(28, 46 + c * 64, '100', 20, '#2b1a0c'));
  picture += each(crates, c => each(10, i => {
    const x = 58 + i % 5 * 17, y = 17 + c * 64 + Math.floor(i / 5) * 24;
    return `<g transform="translate(${x} ${y})"><g ${slide(c, place(i)[0] - x, place(i)[1] - y)}><g transform="scale(.42)">${bag}</g></g></g>`;
  }));
  for (const [x, count, label] of [[71, crates, T('crates', 'صناديق', 'cajas', 'caisses')], [254, bags, T('bags', 'أكياس', 'bolsas', 'sacs')], [500, loose, T('loose', 'منفردة', 'sueltas', 'seules')]])
    picture += exampleLabel(x, 226, count, 24, exampleBlue) + exampleLabel(x, 252, label, 19);
  return picture;
}

/** 347 oranges: fill bags one after another; each time 10 bags are full, they move into a crate. */
function vOrangeGroups(P) {
  const total = 347, move = 5;   // moving a crate takes as long as filling 5 bags
  let step = P * (34 + 3 * move), crates = 0, arrived = 1;
  while (crates < 3 && step >= 10) { step -= 10; crates++; arrived = Math.min(1, step / move); step = Math.max(0, step - move); }
  const bags = Math.min(9, Math.floor(step + 1e-9)), loose = total - 100 * crates - 10 * bags;
  const picture = packingPicture(total, crates, bags, (c, dx, dy) => {
    const left = c === crates - 1 ? 1 - arrived : 0;
    return `transform="translate(${dx * left} ${dy * left}) scale(${1 + 1.38 * left})"`;
  });
  return { h: 292, svg: picture + vText(320, 284, `${100 * crates} + ${10 * bags} + ${loose} = ${total}`, 'var(--primary-text)', 22) };
}

registerExample('packOranges', T('Fill the bags and crates', 'املأ الأكياس والصناديق', 'Llena las bolsas y las cajas', 'Remplir les sacs et les caisses'),
  T('Fill bags of 10 until fewer than 10 oranges are loose. As soon as there are 10 bags, they move into a crate.', 'املأ أكياساً من ١٠ حتى يبقى أقل من ١٠ برتقالات. كلما اكتملت ١٠ أكياس انتقلت فوراً إلى صندوق.', 'Llena bolsas de 10 hasta que queden menos de 10 naranjas sueltas. En cuanto hay 10 bolsas, pasan a una caja.', 'Remplissez des sacs de 10 jusqu’à ce qu’il reste moins de 10 oranges seules. Dès qu’il y a 10 sacs, ils passent dans une caisse.'), {
  defaults: { total: 123, filled: 0, packed: 0 }, height: 262,
  controls: st => exampleChoices('total', [[23, '23'], [123, '123']], st.total) + exampleControls(
    exampleButton('bag', exampleCopy('Fill a bag (10)', 'املأ كيساً (١٠)', 'Llenar una bolsa (10)', 'Remplir un sac (10)')),
    exampleButton('allBags', exampleCopy('Fill all the bags', 'املأ كل الأكياس', 'Llenar todas las bolsas', 'Remplir tous les sacs')),
    exampleButton('reset', exampleCopy('Start again', 'ابدأ من جديد', 'Volver a empezar', 'Recommencer'))),
  act(action, value, st) {
    const most = Math.floor(st.total / 10);
    if (action === 'total' || action === 'reset') Object.assign(st, { total: action === 'total' ? +value : st.total, filled: 0, packed: 0 });
    else if (action === 'bag') st.filled = Math.min(most, st.filled + 1);
    else if (action === 'allBags') st.filled = most;
  },
  draw(el, st) {
    const { total, filled, packed } = st, loose = total - 10 * filled, crates = Math.floor(filled / 10), bags = filled % 10;
    st.packed = crates;   // only a crate that has just been completed gets the movement
    setSeg(el, 'total', total);
    for (const action of ['bag', 'allBags']) el.querySelector(`[data-act="${action}"]`).disabled = loose < 10;
    const picture = packingPicture(total, crates, bags, (c, dx, dy) => c < packed ? '' : `class="bag-slide" style="--x:${dx}px;--y:${dy}px"`);
    return { picture, explanation: `$${crates} × 100 + ${bags} × 10 + ${loose} = ${total}$` + (loose < 10
      ? ' ' + exampleCopy('Everything is packed. The counts are the digits of the number.', 'اكتملت التعبئة. الأعداد التي حصلت عليها هي أرقام العدد نفسها.', 'Todo está empaquetado. Las cantidades son las cifras del número.', 'Tout est emballé. Les quantités sont les chiffres du nombre.') : '') };
  }
});

registerExample('commonPieces', T('Find one piece size for both bars', 'ابحث عن حجم قطعة يناسب اللوحين', 'Busca un tamaño de trozo para las dos tabletas', 'Trouver une taille de morceau pour les deux tablettes'),
  T('Change the number of pieces until a cut falls exactly at the end of the coloured part in both bars.', 'غيّر عدد القطع حتى يقع خط تقسيم عند نهاية الجزء الملوّن تماماً في اللوحين معاً.', 'Cambia el número de trozos hasta que un corte caiga justo al final de la parte coloreada en las dos tabletas.', 'Changez le nombre de morceaux jusqu’à ce qu’une coupe tombe exactement au bout de la partie colorée des deux tablettes.'), {
  defaults: { pieces: 2 }, height: 262,
  controls: st => exampleSlider(st, 'pieces', exampleCopy('Equal pieces in each bar', 'عدد القطع المتساوية في كل لوح', 'Trozos iguales en cada tableta', 'Morceaux égaux par tablette'), 2, 12) +
    exampleControls(exampleButton('six', exampleCopy('Show 6 pieces', 'اعرض ٦ قطع', 'Mostrar 6 trozos', 'Afficher 6 morceaux'))),
  act(action, value, st, el) { if (action === 'six') { st.pieces = 6; el.querySelector('[data-k="pieces"]').value = 6; } },
  draw(el, { pieces: n }) {
    setOut(el, 'pieces', n);
    const x = 80, width = 456, half = n % 2 === 0, third = n % 3 === 0, both = half && third;
    const bar = (y, parts) => {
      let from = x, out = exampleBox(x, y, width, 52, 'var(--line)');
      for (const [share, color] of parts) { out += exampleBox(from, y, width * share, 52, color); from += width * share; }
      for (let i = 1; i < n; i++) out += `<path d="M${x + width * i / n} ${y} v52" stroke="var(--card)" stroke-width="4"/>`;
      return out + exampleBox(x, y, width, 52, 'none', 'stroke="var(--ink)" stroke-width="2"');
    };
    const count = (y, k, fits) => fits ? svgFrac(588, y + 28, k, n, exampleInk, 21) : exampleLabel(588, y + 34, '✗', 24, '#e11d48');
    let picture = svgFrac(40, 36, 1, 2, '#6366f1', 21) + bar(8, [[1 / 2, '#6366f1']]) + count(8, n / 2, half) +
      svgFrac(40, 116, 1, 3, '#0d9488', 21) + bar(88, [[1 / 3, '#0d9488']]) + count(88, n / 3, third);
    picture += both ? exampleLabel(40, 208, '+', 26) + bar(174, [[1 / 2, '#6366f1'], [1 / 3, '#0d9488']]) + count(174, 5 * n / 6, true)
      : exampleLabel(308, 208, exampleCopy('The pieces do not fit both bars yet.', 'القطع لا تناسب اللوحين معاً بعد.', 'Los trozos aún no encajan en las dos tabletas.', 'Les morceaux ne conviennent pas aux deux tablettes.'), 20, 'var(--muted)');
    return { picture, explanation: both
      ? exampleCopy('The pieces now have one size, so we can count them: ', 'أصبح للقطع الحجم نفسه، فيمكننا عدّها: ', 'Los trozos ya tienen el mismo tamaño y se pueden contar: ', 'Les morceaux ont maintenant la même taille, on peut les compter : ') + `$[[${n / 2}|${n}]] + [[${n / 3}|${n}]] = [[${5 * n / 6}|${n}]]$`
      : half ? exampleCopy('These pieces measure the half exactly, but not the third.', 'هذه القطع تقيس النصف تماماً، لكنها لا تقيس الثلث.', 'Estos trozos miden la mitad exacta, pero no el tercio.', 'Ces morceaux mesurent exactement la moitié, mais pas le tiers.')
      : third ? exampleCopy('These pieces measure the third exactly, but not the half.', 'هذه القطع تقيس الثلث تماماً، لكنها لا تقيس النصف.', 'Estos trozos miden el tercio exacto, pero no la mitad.', 'Ces morceaux mesurent exactement le tiers, mais pas la moitié.')
      : exampleCopy('No cut falls at the end of either coloured part.', 'لا يقع أي خط عند نهاية الجزء الملوّن في أيّ من اللوحين.', 'Ningún corte cae al final de las partes coloreadas.', 'Aucune coupe ne tombe au bout des parties colorées.') };
  }
});

/** Step or drag a point, and read the same move as an addition and as a subtraction. */
WIDGETS.numberline = {
  title: 'wn.title', predict: 'wn.predict', ownSpeed: true, defaults: { s: 3, m: 0 },
  build: st => `<svg viewBox="0 0 640 160" role="img" data-svg style="touch-action:pan-y;cursor:pointer"></svg>
    <div class="wctl" dir="ltr" style="justify-content:center"><button type="button" class="btn" dir="ltr" data-act="step" data-v="-1">← <bdi>${esc(t('wn.left'))}</bdi></button><button type="button" class="btn" dir="ltr" data-act="step" data-v="1"><bdi>${esc(t('wn.right'))}</bdi> →</button></div>
    <div class="math" data-res aria-live="polite"></div>
    ${slider('s', t('wn.start'), -20, 20, 1, st.s)}
    <div class="wctl"><button type="button" class="btn outline" data-act="reset">${esc(t('wn.reset'))}</button></div>`,
  act(action, value, st) { st.m = action === 'reset' ? 0 : st.m + +value; },
  draw(el, st, uid) {
    st.m = Math.max(-20, Math.min(20, st.s + st.m)) - st.s;   // keep the point on the line, also when the start moves
    const { s: start, m } = st, end = start + m;
    setOut(el, 's', fmt(start));
    el.querySelector('[data-v="-1"]').disabled = end === -20;
    el.querySelector('[data-v="1"]').disabled = end === 20;
    const lines = m ? [`${fmt(start)} + ${signed(m)} = ${fmt(end)}`, `${fmt(start)} − ${signed(-m)} = ${fmt(end)}`] : [fmt(start)];
    el.querySelector('[data-res]').innerHTML = lines.map(line => `<div dir="ltr">${line}</div>`).join('');
    const X = v => 20 + (v + 20) * 15, y = 105, color = m < 0 ? '#e11d48' : '#0d9488';
    let s = `<defs><marker id="ar${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${color}"/></marker></defs>
      <rect width="640" height="160" fill="transparent"/><path d="M10 ${y} H630" class="g-axis"/>`;
    for (let v = -20; v <= 20; v++) {
      const tick = v % 5 ? 4 : 8;
      s += `<path d="M${X(v)} ${y - tick} v${2 * tick}" class="g-axis"/>`;
      if (v % 5 === 0) s += `<text x="${X(v)}" y="${y + 34}" text-anchor="middle" font-size="16" class="g-text">${fmt(v)}</text>`;
    }
    if (m) {
      const h = Math.min(60, 12 + Math.abs(m) * 3), mid = (X(start) + X(end)) / 2;
      s += `<path d="M${X(start)} ${y - 9} Q${mid} ${y - 9 - 2 * h + 20} ${X(end)} ${y - 12}" fill="none" stroke="${color}" stroke-width="3" marker-end="url(#ar${uid})"/>
        <text x="${mid}" y="${y - 12 - h}" text-anchor="middle" font-size="18" font-weight="bold" fill="${color}">${m > 0 ? '+' : ''}${fmt(m)}</text>`;
    }
    s += `<circle cx="${X(start)}" cy="${y}" r="7" fill="#4f46e5"/><circle cx="${X(end)}" cy="${y}" r="11" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`;
    const svg = el.querySelector('[data-svg]');
    svg.innerHTML = s;
    svg.setAttribute('aria-label', t('wn.aria', { s: start, r: end }));
    const follow = e => {
      const box = svg.getBoundingClientRect();
      st.m = Math.round(((e.clientX - box.left) * 640 / box.width - 20) / 15) - 20 - st.s;
      WIDGETS.numberline.draw(el, st, uid);
    };
    svg.onpointerdown = e => { svg.setPointerCapture(e.pointerId); follow(e); };
    svg.onpointermove = e => { if (svg.hasPointerCapture(e.pointerId)) follow(e); };
  }
};
// Nothing in these two moves by itself, so they need no speed buttons.
WIDGETS.packOranges.ownSpeed = WIDGETS.commonPieces.ownSpeed = true;
