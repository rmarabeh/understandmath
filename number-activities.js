/* Activities for the first number lessons: packing in tens, common pieces, and stepping along the number line. */
registerExample('packOranges', T('Fill the bags and crates', 'املأ الأكياس والصناديق', 'Llena las bolsas y las cajas', 'Remplir les sacs et les caisses'),
  T('Fill bags of 10 until fewer than 10 oranges are loose. Then put 10 bags in a crate.', 'املأ أكياساً من ١٠ حتى يبقى أقل من ١٠ برتقالات. ثم ضع ١٠ أكياس في صندوق.', 'Llena bolsas de 10 hasta que queden menos de 10 naranjas sueltas. Luego pon 10 bolsas en una caja.', 'Remplissez des sacs de 10 jusqu’à ce qu’il reste moins de 10 oranges seules. Mettez ensuite 10 sacs dans une caisse.'), {
  defaults: { total: 123, crates: 0, bags: 0 }, height: 256,
  controls: st => exampleChoices('total', [[23, '23'], [123, '123']], st.total) + exampleControls(
    exampleButton('bag', exampleCopy('Fill a bag (10)', 'املأ كيساً (١٠)', 'Llenar una bolsa (10)', 'Remplir un sac (10)')),
    exampleButton('allBags', exampleCopy('Fill all the bags', 'املأ كل الأكياس', 'Llenar todas las bolsas', 'Remplir tous les sacs')),
    exampleButton('crate', exampleCopy('Fill a crate (10 bags)', 'املأ صندوقاً (١٠ أكياس)', 'Llenar una caja (10 bolsas)', 'Remplir une caisse (10 sacs)')),
    exampleButton('reset', exampleCopy('Start again', 'ابدأ من جديد', 'Volver a empezar', 'Recommencer'))),
  act(action, value, st) {
    const loose = st.total - 100 * st.crates - 10 * st.bags;
    if (action === 'total' || action === 'reset') Object.assign(st, { total: action === 'total' ? +value : st.total, crates: 0, bags: 0 });
    else if (action === 'bag' && loose >= 10) st.bags++;
    else if (action === 'allBags') st.bags += Math.floor(loose / 10);
    else if (action === 'crate' && st.bags >= 10) { st.bags -= 10; st.crates++; }
  },
  draw(el, { total, crates, bags }) {
    const loose = total - 100 * crates - 10 * bags;
    setSeg(el, 'total', total);
    for (const action of ['bag', 'allBags']) el.querySelector(`[data-act="${action}"]`).disabled = loose < 10;
    el.querySelector('[data-act="crate"]').disabled = bags < 10;
    const each = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
    let picture = examplePath('M150 12 V196 M340 12 V196', 'var(--line)');
    picture += each(crates, i => exampleBox(35, 40 + i * 90, 84, 78, '#c38c5c', 'rx="6" stroke="#744221" stroke-width="3"') + exampleLabel(77, 88, '100', 24, '#2b1a0c'));
    picture += each(bags, i => {
      const x = 180 + i % 4 * 43, y = 24 + Math.floor(i / 4) * 58;
      return `<path d="M${x - 6} ${y} h12 l12 24 q0 18 -18 18 q-18 0 -18 -18 Z" fill="#fde3b3" stroke="#9a5200" stroke-width="2"/>` + exampleLabel(x, y + 32, '10', 17, '#2b1a0c');
    });
    picture += each(loose, i => `<circle cx="${358 + i % 15 * 19}" cy="${24 + Math.floor(i / 15) * 20}" r="8" fill="#f59e0b" stroke="#9a5200"/>`);
    for (const [x, count, label] of [[77, crates, T('crates', 'صناديق', 'cajas', 'caisses')], [245, bags, T('bags', 'أكياس', 'bolsas', 'sacs')], [490, loose, T('loose', 'منفردة', 'sueltas', 'seules')]])
      picture += exampleLabel(x, 220, count, 24, exampleBlue) + exampleLabel(x, 246, label, 19);
    const packed = loose < 10 && bags < 10;
    return { picture, explanation: `$${crates} × 100 + ${bags} × 10 + ${loose} = ${total}$` + (packed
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
