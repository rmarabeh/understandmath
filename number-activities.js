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

/** Lamps that are worth 128, 64, … 1. A lit lamp is written 1 and counted, a dark one is written 0. */
function registerLamps(name, count, title, prompt, buttons, note) {
  const worth = Array.from({ length: count }, (_, i) => 2 ** (count - 1 - i));
  registerExample(name, title, prompt, {
    defaults: { value: 0 },
    act(action, value, st) {
      if (action === 'lamp') st.value ^= +value;
      if (action === 'show') st.value = +value;
    }
  });
  const bulb = '<svg viewBox="0 0 40 50" aria-hidden="true"><path d="M20 3 a16 16 0 0 1 9 29 v6 h-18 v-6 a16 16 0 0 1 9 -29 Z"/><path d="M13 43 h14" fill="none"/></svg>';
  Object.assign(WIDGETS[name], {
    ownSpeed: true,
    build: () => `<div class="lamps" dir="ltr" style="--lamps:${count}">${worth.map(v => `<button type="button" data-act="lamp" data-v="${v}">${v}${bulb}<b></b></button>`).join('')}</div>
      <div class="steps" aria-live="polite" data-example-result></div>
      ${exampleControls(...buttons.map(([label, value]) => exampleButton('show', L(label), value)))}`,
    draw(el, { value }) {
      const on = worth.filter(v => value & v), digits = value.toString(2).padStart(count, '0');
      el.querySelectorAll('[data-act=lamp]').forEach((lamp, i) => {
        lamp.setAttribute('aria-pressed', String(digits[i] === '1'));
        lamp.querySelector('b').textContent = digits[i];
      });
      const sum = on.length > 1 ? `${on.join(' + ')} = ${value}` : String(value);
      el.querySelector('[data-example-result]').innerHTML = rich(`$${sum}$`) + `<div>${rich(note(value, digits))}</div>`;
    }
  });
}
registerLamps('lampNumber', 4, T('Light the lamps to make 13', 'أضئ المصابيح لتحصل على ١٣', 'Enciende lámparas para formar 13', 'Allumez des lampes pour faire 13'),
  T('Press a lamp to turn it on or off. The number above a lamp is its value.', 'اضغط على المصباح لتضيئه أو تطفئه. العدد فوق المصباح هو قيمته.', 'Pulsa una lámpara para encenderla o apagarla. El número de arriba es su valor.', 'Appuyez sur une lampe pour l’allumer ou l’éteindre. Le nombre au-dessus est sa valeur.'),
  [[T('Show 13', 'اعرض ١٣', 'Mostrar 13', 'Afficher 13'), 13], [T('All off', 'أطفئ الكل', 'Apagar todas', 'Tout éteindre'), 0]],
  (value, digits) => value === 13 ? exampleCopy(`This is 13. In binary we write ${digits}.`, `هذا هو العدد ١٣. نكتبه في النظام الثنائي ${digits}.`, `Esto es 13. En binario se escribe ${digits}.`, `C’est 13. En binaire, on écrit ${digits}.`)
    : value > 13 ? exampleCopy('That is more than 13. Turn a lamp off.', 'هذا أكبر من ١٣. أطفئ مصباحاً.', 'Es más de 13. Apaga una lámpara.', 'C’est plus que 13. Éteignez une lampe.')
    : exampleCopy(`We still need ${13 - value}.`, `ما زلنا نحتاج إلى ${13 - value}.`, `Todavía faltan ${13 - value}.`, `Il manque encore ${13 - value}.`));
registerLamps('lampByte', 8, T('One byte: eight lamps', 'بايت واحد: ثمانية مصابيح', 'Un byte: ocho lámparas', 'Un octet : huit lampes'),
  T('Press “Letter A”, then turn on the lamp worth 2. Which letter do you get?', 'اضغط على «الحرف A»، ثم أضئ المصباح الذي قيمته ٢. أيّ حرف يظهر؟', 'Pulsa «Letra A» y enciende la lámpara que vale 2. ¿Qué letra sale?', 'Appuyez sur « Lettre A », puis allumez la lampe qui vaut 2. Quelle lettre obtenez-vous ?'),
  [[T('Letter A', 'الحرف A', 'Letra A', 'Lettre A'), 65], [T('All on', 'أضئ الكل', 'Encender todas', 'Tout allumer'), 255], [T('All off', 'أطفئ الكل', 'Apagar todas', 'Tout éteindre'), 0]],
  (value, digits) => value > 64 && value < 91
    ? exampleCopy(`The byte ${digits} stores the letter ${String.fromCharCode(value)}.`, `البايت ${digits} يحفظ الحرف ${String.fromCharCode(value)}.`, `El byte ${digits} guarda la letra ${String.fromCharCode(value)}.`, `L’octet ${digits} enregistre la lettre ${String.fromCharCode(value)}.`)
    : exampleCopy(`The byte is ${digits}.`, `البايت هو ${digits}.`, `El byte es ${digits}.`, `L’octet est ${digits}.`));

/** Fold a sheet in half again and again; the pile beside it shows the layers from the side. */
registerExample('foldPaper', T('Fold the paper', 'اطوِ الورقة', 'Dobla el papel', 'Pliez le papier'),
  T('How many layers will there be after 5 folds? Guess first, then fold.', 'كم طبقة ستصبح بعد ٥ طيّات؟ خمّن أولاً، ثم اطوِ الورقة.', '¿Cuántas capas habrá después de 5 dobleces? Adivina primero y luego dobla.', 'Combien de couches après 5 pliages ? Devinez d’abord, puis pliez.'), {
  defaults: { folds: 0, shown: 0 }, height: 250,
  controls: () => exampleControls(
    exampleButton('fold', exampleCopy('Fold in half', 'اطوِ إلى النصف', 'Doblar por la mitad', 'Plier en deux')),
    exampleButton('unfold', exampleCopy('Unfold once', 'افتح طيّة واحدة', 'Desdoblar una vez', 'Déplier une fois')),
    exampleButton('reset', exampleCopy('Start again', 'ابدأ من جديد', 'Volver a empezar', 'Recommencer'))),
  act(action, value, st) {
    if (action === 'fold') st.folds = Math.min(10, st.folds + 1);
    if (action === 'unfold') st.folds = Math.max(0, st.folds - 1);
    if (action === 'reset') st.folds = 0;
  },
  draw(el, st) {
    const { folds, shown } = st, layers = 2 ** folds;
    st.shown = folds;
    el.querySelector('[data-act=fold]').disabled = folds === 10;
    el.querySelector('[data-act=unfold]').disabled = folds === 0;
    const sideways = folds % 2 === 1;   // the first fold goes from right to left, the next one from bottom to top
    const width = 256 / 2 ** Math.ceil(folds / 2), height = 160 / 2 ** Math.floor(folds / 2), left = 30, top = 24;
    const paper = 'fill="#c7d2fe" stroke="#4338ca" stroke-width="2"';
    let picture = `<rect x="${left}" y="${top}" width="256" height="160" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 6"/>` + exampleBox(left, top, width, height, '#c7d2fe', 'stroke="#4338ca" stroke-width="2"');
    if (folds > shown) picture += `<g transform="translate(${left + (sideways ? width : 0)} ${top + (sideways ? 0 : height)})"><rect class="paper-flap" style="--fold:${sideways ? 'scale(-1,1)' : 'scale(1,-1)'}" width="${width}" height="${height}" ${paper}/></g>`;
    // 64 layers fill the drawing; a taller pile is shown cut off.
    const each = 160 / 64, pile = Math.min(layers, 64) * each, bottom = top + 160;
    picture += exampleBox(400, bottom - pile, 180, pile, '#c7d2fe', 'stroke="#4338ca" stroke-width="1"');
    if (layers <= 32) for (let i = 1; i < layers; i++) picture += `<path d="M400 ${bottom - i * each} h180" stroke="#4338ca" stroke-width=".8"/>`;
    if (layers > 64) picture += `<path d="M394 ${top + 26} l24 -12 24 12 24 -12 24 12 24 -12 24 12 24 -12 24 12" fill="none" stroke="var(--card)" stroke-width="9"/>`;
    picture += exampleLabel(158, 226, T('the paper', 'الورقة', 'el papel', 'le papier'), 21) + exampleLabel(490, 226, T('the layers from the side', 'الطبقات من الجانب', 'las capas de lado', 'les couches de profil'), 21);
    const product = folds > 1 ? `${Array(folds).fill(2).join(' × ')} = 2^{${folds}} = ${layers}` : folds ? '2^1 = 2' : '1';
    return { picture, explanation: exampleCopy(`Folds: ${folds}. Layers: `, `عدد الطيّات: ${folds}. عدد الطبقات: `, `Dobleces: ${folds}. Capas: `, `Pliages : ${folds}. Couches : `) + `$${product}$` + (folds === 10
      ? exampleCopy('. If one sheet is 0.1 mm thick, the pile is about 10 cm. Real paper gets too thick to fold long before this.', '. إذا كان سمك الورقة 0.1 مم، يصبح سمك الطبقات نحو 10 سم. والورقة الحقيقية يصعب طيّها قبل ذلك بكثير.', '. Si una hoja mide 0.1 mm de grosor, el montón mide unos 10 cm. Un papel real no se deja doblar tantas veces.', '. Si une feuille mesure 0,1 mm d’épaisseur, la pile mesure environ 10 cm. Un vrai papier ne se plie pas autant de fois.') : '') };
  }
});
WIDGETS.foldPaper.ownSpeed = true;

/* Still drawings for the number lessons */

/** One square for each student: 18 of 24 passed in class A, 21 of 30 in class B. */
function vClassGrids() {
  const one = (centre, letter, passed, total, color) => {
    let svg = vText(centre, 28, letter, 'var(--ink)', 24);
    for (let i = 0; i < total; i++) svg += `<rect x="${centre - 117 + i % 6 * 39}" y="${46 + Math.floor(i / 6) * 39}" width="35" height="35" rx="6" fill="${i < passed ? color : 'var(--line)'}"/>`;
    return svg + vText(centre, 272, T(`${passed} of ${total} passed`, `نجح ${passed} من ${total}`, `Aprueban ${passed} de ${total}`, `${passed} sur ${total} réussissent`), 'var(--ink)', 22);
  };
  return { h: 288, svg: one(165, T('Class A', 'الصف (أ)', 'Clase A', 'Classe A'), 18, 24, '#6366f1') + one(475, T('Class B', 'الصف (ب)', 'Clase B', 'Classe B'), 21, 30, '#0d9488') };
}

/** 20% off 250: take 20 from each hundred, and 10 from the half hundred. One small square is one riyal. */
function vDiscountHundreds() {
  const block = (left, rows, off) => {
    let svg = '';
    for (let i = 0; i < rows * 10; i++) svg += `<rect x="${left + i % 10 * 17}" y="${40 + Math.floor(i / 10) * 17}" width="15" height="15" rx="2.5" fill="${i < off ? '#e11d48' : '#0d9488'}"/>`;
    const middle = left + 84;
    return svg + vText(middle, 28, String(rows * 10), 'var(--ink)', 23) + vText(middle, 238, `− ${off}`, '#e11d48', 24, 'middle', 'direction="ltr"') + vText(middle, 270, T(`pay ${rows * 10 - off}`, `تدفع ${rows * 10 - off}`, `pagas ${rows * 10 - off}`, `payer ${rows * 10 - off}`), 'var(--predict-ink)', 22);
  };
  return { h: 284, svg: block(24, 10, 20) + block(236, 10, 20) + block(448, 5, 10) + vText(214, 128, '+', 'var(--ink)', 24) + vText(426, 128, '+', 'var(--ink)', 24) };
}

/** Five steps of adding 3 beside five steps of multiplying by 3, then both as bars on one scale. */
function vAddOrMultiply() {
  const add = [3, 6, 9, 12, 15], times = [3, 9, 27, 81, 243], x = i => 78 + i * 121;
  const row = (values, top, step, title, color, below) => vText(320, top, title, 'var(--ink)', 22) + values.map((value, i) =>
    `<rect x="${x(i) - 34}" y="${top + 42}" width="68" height="42" rx="10" fill="var(--card)" stroke="${color}" stroke-width="3"/>` + vText(x(i), top + 71, String(value), 'var(--ink)', 23) +
    vText(x(i), top + 109, below(i), color, 20) +
    (i ? `<path d="M${x(i - 1) + 10} ${top + 38} Q${x(i) - 60} ${top + 12} ${x(i) - 14} ${top + 36} m-12 -2 l12 2 -4 -11" fill="none" stroke="${color}" stroke-width="2.5"/>` + vText(x(i) - 60, top + 70, step, color, 20, 'middle', 'direction="ltr"') : '')).join('');
  const base = 494, bar = (left, value, color) => `<rect x="${left}" y="${base - value * .75}" width="30" height="${value * .75}" fill="${color}"/>`;
  return { h: 530, svg: row(add, 24, '+3', T('Add 3 each time', 'نضيف ٣ كل مرة', 'Sumar 3 cada vez', 'Ajouter 3 à chaque fois'), '#0d9488', i => `3 × ${i + 1}`) +
    row(times, 164, '×3', T('Multiply by 3 each time', 'نضرب في ٣ كل مرة', 'Multiplicar por 3 cada vez', 'Multiplier par 3 à chaque fois'), '#e11d48', i => '3' + '¹²³⁴⁵'[i]) +
    `<path d="M30 ${base} H610" stroke="var(--muted)" stroke-width="2"/>` +
    add.map((value, i) => bar(x(i) - 32, value, '#0d9488') + bar(x(i) + 2, times[i], '#e11d48') + vText(x(i) - 17, base - value * .75 - 7, String(value), '#0d9488', 18) + vText(x(i) + 18, base - times[i] * .75 - 7, String(times[i]), '#e11d48', 18) + vText(x(i), base + 26, String(i + 1), 'var(--ink)', 19)).join('') };
}

/** 40 seats in a row, 50 rows in a section, 40 sections in the stadium. */
function vStadiumSeats() {
  const panel = (i, title, value) => `<rect x="${12 + i * 208}" y="8" width="200" height="212" rx="14" fill="var(--card)" stroke="var(--line)"/>` + vText(112 + i * 208, 38, title, 'var(--ink)', 21) + vText(112 + i * 208, 206, value, 'var(--primary-text)', 19, 'middle', 'direction="ltr"');
  const lines = Array.from({ length: 50 }, (_, i) => `<path d="M240 ${54 + i * 2.5} h160" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="3 1"/>`).join('');
  const seats = Array.from({ length: 40 }, (_, i) => `<circle cx="${29 + i % 10 * 18.5}" cy="${84 + Math.floor(i / 10) * 20}" r="7" fill="#6366f1"/>`).join('');
  const sections = Array.from({ length: 40 }, (_, i) => {
    const a = i * Math.PI / 20, b = a + Math.PI / 20 - .03, at = (r, angle) => `${(528 + r * Math.cos(angle)).toFixed(1)} ${(116 + r * .74 * Math.sin(angle)).toFixed(1)}`;
    return `<path d="M${at(48, a)} L${at(84, a)} L${at(84, b)} L${at(48, b)} Z" fill="#6366f1"/>`;
  }).join('');
  return { h: 228, svg: panel(0, T('one row', 'صف واحد', 'una fila', 'une rangée'), '≈ 40') + panel(1, T('one section', 'قسم واحد', 'una sección', 'une tribune'), '40 × 50 = 2000') +
    panel(2, T('the stadium', 'الملعب', 'el estadio', 'le stade'), '2000 × 40 = 80000') + seats + lines + sections };
}

/** 150 000 000 = 1.5 × 10⁸: the point jumps eight places to the left. */
function vPointJumps() {
  const x = i => 92 + i * 57, digits = [...'150000000'];
  return { h: 176, svg: digits.map((digit, i) => vText(x(i), 104, digit, 'var(--ink)', 38)).join('') +
    digits.slice(1).map((_, i) => `<path d="M${x(i) + 85} 66 q-28 -34 -56 0" fill="none" stroke="#0d9488" stroke-width="3"/>` + vText(x(i) + 57, 36, String(8 - i), '#0d9488', 18)).join('') +
    `<circle cx="${x(0) + 28}" cy="102" r="6" fill="#e11d48"/>` + vText(320, 156, '150000000 = 1.5 × 10⁸', 'var(--primary-text)', 25, 'middle', 'direction="ltr"') };
}
