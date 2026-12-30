/* Activities and drawings for the linear functions lesson: filling and draining a pool, slope as stairs, and counted steps on a line. */
const POOL = { start: 2000, rate: 500, down: '#e11d48', up: '#d97706', across: '#0d9488' };

/** An arrow along a straight horizontal or vertical path. */
function stepArrow(x1, y1, x2, y2, color, width = 4) {
  const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${color}" stroke-width="${width}"/><path d="M0 0 l-11 -6 v12 Z" fill="${color}" transform="translate(${x2} ${y2}) rotate(${angle})"/>`;
}

registerExample('poolGuess', T('Guess first, then fill the pool', 'توقّع أولاً، ثم املأ المسبح', 'Adivina primero y luego llena la piscina', 'Devinez d’abord, puis remplissez la piscine'),
  T('How many litres will there be after 3 hours? Choose your guess, then let the hours pass.', 'كم لتراً سيصبح في المسبح بعد ٣ ساعات؟ اختر توقّعك، ثم دع الساعات تمر.', '¿Cuántos litros habrá después de 3 horas? Elige tu respuesta y deja pasar las horas.', 'Combien de litres y aura-t-il après 3 heures ? Choisissez votre réponse, puis laissez passer les heures.'), {
  defaults: { guess: 0, hours: 0 }, height: 268,
  controls: st => exampleChoices('guess', [1500, 3500, 7500].map(value => [value, String(value)]), st.guess) + exampleControls(
    exampleButton('hour', exampleCopy('One hour passes', 'تمر ساعة', 'Pasa una hora', 'Une heure passe')),
    exampleButton('reset', exampleCopy('Start again', 'ابدأ من جديد', 'Volver a empezar', 'Recommencer'))),
  act(action, value, st) {
    if (action === 'guess') st.guess = +value;
    if (action === 'hour') st.hours = Math.min(4, st.hours + 1);
    if (action === 'reset') Object.assign(st, { guess: 0, hours: 0 });
  },
  draw(el, st) {
    const { guess, hours } = st, litres = POOL.start + POOL.rate * hours;
    setSeg(el, 'guess', guess);
    el.querySelector('[data-act=hour]').disabled = !guess || hours === 4;
    const left = 40, width = 330, bottom = 240, height = value => value * .052;
    let picture = exampleBox(left, bottom - height(POOL.start), width, height(POOL.start), '#2563eb') + exampleLabel(left + width / 2, bottom - 44, '2000', 27, '#fff');
    for (let i = 0; i < hours; i++) picture += exampleBox(left, bottom - height(POOL.start + POOL.rate * (i + 1)), width, height(POOL.rate), '#7dd3fc', 'stroke="#2563eb" stroke-width="1.5"') +
      vText(left + width / 2, bottom - height(POOL.start + POOL.rate * i) - 5, '+500', '#0c2a4d', 20, 'middle', 'direction="ltr"');
    picture += examplePath(`M${left} 20 V${bottom} H${left + width} V20`, 'var(--muted)', 'stroke-linejoin="round"') +
      exampleLabel(505, 78, T(`Hours: ${hours}`, `الساعات: ${hours}`, `Horas: ${hours}`, `Heures : ${hours}`), 25) +
      exampleLabel(505, 146, String(litres), 42, exampleBlue) + exampleLabel(505, 180, T('litres', 'لتر', 'litros', 'litres'), 23);
    const sum = `$2000${' + 500'.repeat(hours)}${hours ? ` = ${litres}` : ''}$`;
    const says = {
      0: guess ? exampleCopy('Now press “One hour passes”.', 'اضغط الآن على «تمر ساعة».', 'Ahora pulsa «Pasa una hora».', 'Appuyez maintenant sur « Une heure passe ».') : exampleCopy('The pool starts with 2000 litres.', 'يبدأ المسبح بـ٢٠٠٠ لتر.', 'La piscina empieza con 2000 litros.', 'La piscine contient 2000 litres au départ.'),
      3: guess === 3500 ? exampleCopy('Your guess was right!', 'توقّعك صحيح!', '¡Acertaste!', 'Vous aviez raison !')
        : guess === 1500 ? exampleCopy('1500 is only the water added. The first 2000 litres are still there.', '١٥٠٠ هي الزيادة فقط. ما زالت الـ٢٠٠٠ لتر الأولى في المسبح.', '1500 es solo el agua añadida. Los primeros 2000 litros siguen ahí.', '1500, c’est seulement l’eau ajoutée. Les 2000 premiers litres sont toujours là.')
        : exampleCopy('The 2000 litres are there once, at the start. Only the 500 repeats every hour.', 'الـ٢٠٠٠ لتر موجودة مرة واحدة في البداية. الذي يتكرر كل ساعة هو ٥٠٠ فقط.', 'Los 2000 litros están una sola vez, al principio. Solo los 500 se repiten cada hora.', 'Les 2000 litres ne comptent qu’une fois, au départ. Seuls les 500 se répètent chaque heure.')
    };
    return { picture, explanation: hours ? sum + (says[hours] ? `. ${says[hours]}` : '') : says[0] };
  }
});

registerExample('slopeStairs', T('Change the height of the stairs', 'غيّر ارتفاع الدرجة', 'Cambia la altura del escalón', 'Changer la hauteur des marches'),
  T('Move the slider. When do the stairs go up, and when do they go down?', 'حرّك المؤشر. متى يصعد الدرج؟ ومتى ينزل؟', 'Mueve el control. ¿Cuándo sube la escalera y cuándo baja?', 'Déplacez le curseur. Quand l’escalier monte-t-il ? Quand descend-il ?'), {
  defaults: { rise: 2 }, height: 290,
  controls: st => exampleSlider(st, 'rise', exampleCopy('Height of each step (the slope)', 'ارتفاع كل درجة (الميل)', 'Altura de cada escalón (la pendiente)', 'Hauteur de chaque marche (la pente)'), -3, 3),
  draw(el, { rise }) {
    setOut(el, 'rise', fmt(rise));
    const steps = 4, tread = 125, unit = 17, floor = 272, left = 50;
    const X = i => left + i * tread, Y = i => (rise < 0 ? 252 + steps * rise * unit : rise ? 246 : 150) - i * rise * unit;
    const color = rise < 0 ? POOL.down : POOL.up;
    let stairs = `M${X(0)} ${Y(0)}`, marks = '';
    for (let i = 0; i < steps; i++) {
      stairs += ` H${X(i + 1)} V${Y(i + 1)}`;
      marks += stepArrow(X(i), Y(i), X(i + 1), Y(i), POOL.across) + exampleLabel(X(i) + tread / 2, Y(i) + (rise < 0 ? -10 : 23), '1', 21, 'var(--predict-ink)');
      if (rise) marks += stepArrow(X(i + 1), Y(i), X(i + 1), Y(i + 1), color) + vText(X(i + 1) + 9, (Y(i) + Y(i + 1)) / 2 + 7, (rise > 0 ? '+' : '') + fmt(rise), color, 21, 'start', 'direction="ltr"');
    }
    const picture = `<path d="${stairs} V${floor} H${X(0)} Z" fill="var(--soft)"/>` + examplePath(`M${X(0)} ${Y(0)} L${X(steps)} ${Y(steps)}`, exampleBlue, 'stroke-dasharray="9 7"') + marks +
      Array.from({ length: steps + 1 }, (_, i) => exampleDot(X(i), Y(i), exampleBlue, 7)).join('');
    const size = Math.abs(rise);
    return { picture, explanation: rise > 0
      ? exampleCopy(`**Slope ${size}:** each step to the right goes **up** ${size}. The stairs are increasing.`, `**الميل ${size}:** كل خطوة إلى اليمين **ترفعك** ${size}. الدرج متزايد.`, `**Pendiente ${size}:** cada paso a la derecha **sube** ${size}. La escalera es creciente.`, `**Pente ${size} :** chaque pas vers la droite fait **monter** de ${size}. L’escalier est croissant.`)
      : rise < 0
      ? exampleCopy(`**Slope −${size}:** each step to the right goes **down** ${size}. The stairs are decreasing.`, `**الميل $−${size}$:** كل خطوة إلى اليمين **تُنزلك** ${size}. الدرج متناقص.`, `**Pendiente −${size}:** cada paso a la derecha **baja** ${size}. La escalera es decreciente.`, `**Pente −${size} :** chaque pas vers la droite fait **descendre** de ${size}. L’escalier est décroissant.`)
      : exampleCopy('**Slope 0:** no going up and no going down. The floor is flat.', '**الميل 0:** لا صعود ولا نزول. الأرض مستوية.', '**Pendiente 0:** ni sube ni baja. El suelo es plano.', '**Pente 0 :** on ne monte pas et on ne descend pas. Le sol est plat.') };
  }
});
WIDGETS.poolGuess.ownSpeed = WIDGETS.slopeStairs.ownSpeed = true;   // nothing moves by itself

/** Axes for litres against hours, with room for large labels. */
function poolGraph(top) {
  const X = hour => 92 + hour * 112, Y = litres => 300 - litres * 250 / top;
  let svg = '';
  for (let hour = 0; hour <= 4; hour++) svg += `<path d="M${X(hour)} 50 V300" class="g-grid"/>` + exampleLabel(X(hour), 326, String(hour), 20, 'var(--muted)');
  for (let litres = 500; litres <= top; litres += 500) svg += `<path d="M92 ${Y(litres)} H560" class="g-grid"/>` + (litres % 1000 && top > 2000 ? '' : vText(82, Y(litres) + 7, String(litres), 'var(--muted)', 18, 'end'));
  svg += `<path d="M92 36 V300 H590" class="g-axis" fill="none"/>` + exampleLabel(92, 24, T('litres', 'لتر', 'litros', 'litres'), 20) + exampleLabel(326, 354, T('hours', 'الساعات', 'horas', 'heures'), 20);
  return { X, Y, svg };
}

/** The filling pool: each hour to the right goes up 500 litres. */
function vPoolSteps(P) {
  const { X, Y, svg } = poolGraph(4000), at = hour => Y(POOL.start + POOL.rate * hour);
  let steps = '', dots = '';
  for (let i = 0; i <= 4; i++) {
    dots += exampleDot(X(i), at(i), exampleBlue, 7);
    if (i < 4) steps += `<g opacity="${vPhase(P, .1 + i * .2, .25 + i * .2)}">` + stepArrow(X(i), at(i), X(i + 1), at(i), POOL.across) + stepArrow(X(i + 1), at(i), X(i + 1), at(i + 1), POOL.up) +
      vText(X(i + 1) + 9, (at(i) + at(i + 1)) / 2 + 8, '+500', POOL.up, 20, 'start', 'direction="ltr"') + '</g>';
  }
  return { h: 364, svg: svg + examplePath(`M${X(0)} ${at(0)} L${X(4)} ${at(4)}`, exampleBlue) + steps + dots +
    vText(X(0) + 14, at(0) + 38, T('start: 2000', 'البداية: 2000', 'inicio: 2000', 'départ : 2000'), exampleBlue, 22, 'start') };
}

/** The draining pool: it meets the y-axis at the start and the x-axis when it is empty. */
function vPoolIntercepts() {
  const { X, Y, svg } = poolGraph(2000), start = 'start';
  const note = (x, y, lines, color) => lines.map((line, i) => vText(x, y + i * 28, line, color, i ? 20 : 22, start)).join('');
  return { h: 364, svg: svg + examplePath(`M${X(0)} ${Y(2000)} L${X(4)} ${Y(0)}`, exampleBlue) +
    exampleDot(X(0), Y(2000), POOL.up, 11) + exampleDot(X(4), Y(0), POOL.down, 11) +
    note(X(0) + 88, Y(2000) + 2, [T('y-intercept: 2000', 'المقطع الصادي: 2000', 'corte con el eje y: 2000', 'coupe l’axe des y : 2000'), T('water at the start', 'الماء عند البداية', 'agua al principio', 'l’eau au départ')], POOL.up) +
    note(X(2) + 76, Y(0) - 138, [T('x-intercept: 4', 'المقطع السيني: 4', 'corte con el eje x: 4', 'coupe l’axe des x : 4'), T('the pool is empty', 'فرغ المسبح', 'la piscina está vacía', 'la piscine est vide')], POOL.down) };
}

/** A line through three points, with every unit step between them drawn and counted. */
function vSlope(b, P) {
  const X = x => 60 + x * 78, Y = y => 344 - y * 31;
  const [first, second] = b.points, last = b.points[b.points.length - 1];
  const dx = second[0] - first[0], dy = second[1] - first[1], sign = Math.sign(dy), color = dy < 0 ? POOL.down : POOL.up;
  let svg = '';
  for (let x = 0; x <= 7; x++) svg += `<path d="M${X(x)} ${Y(10)} V${Y(0)}" class="g-grid"/>` + exampleLabel(X(x), 370, String(x), 18, 'var(--muted)');
  for (let y = 1; y <= 10; y++) svg += `<path d="M${X(0)} ${Y(y)} H${X(7)}" class="g-grid"/>` + vText(X(0) - 12, Y(y) + 6, String(y), 'var(--muted)', 18, 'end');
  svg += `<path d="M${X(0)} ${Y(10)} V${Y(0)} H${X(7)}" class="g-axis" fill="none"/>` + exampleLabel(X(7) + 20, Y(0) + 6, 'x', 21) + exampleLabel(X(0), 20, 'y', 21);
  svg += examplePath(`M${X(first[0])} ${Y(first[1])} L${X(last[0] + dx * .1)} ${Y(last[1] + dy * .1)}`, exampleBlue);
  b.points.slice(1).forEach((_, i) => {
    const [x, y] = b.points[i];
    let steps = '';
    for (let k = 0; k < dx; k++) steps += stepArrow(X(x + k), Y(y), X(x + k + 1), Y(y), POOL.across) + exampleLabel(X(x + k + .5), Y(y) + (dy > 0 ? 23 : -9), String(k + 1), 21, 'var(--predict-ink)');
    for (let k = 0; k < Math.abs(dy); k++) steps += stepArrow(X(x + dx), Y(y + k * sign), X(x + dx), Y(y + (k + 1) * sign), color) + exampleLabel(X(x + dx) + (dx ? -15 : 17), Y(y + (k + .5) * sign) + 8 + (dx && k === Math.abs(dy) - 1 ? 5 * sign : 0), String(k + 1), 21, color);
    svg += `<g opacity="${vPhase(P, .1 + i * .45, .45 + i * .45)}">${steps}</g>`;
  });
  b.points.forEach(([x, y], i) => {
    // Keep each label off the line and off the counted steps.
    const [ox, oy, anchor] = !dx ? [-14, 7, 'end'] : dy < 0 && i ? [-12, 26, 'end'] : dy > 0 && i ? [-12, -10, 'end'] : [i ? 0 : 16, !dy ? 30 : dy > 0 ? -44 : -36, i ? 'middle' : 'start'];
    svg += exampleDot(X(x), Y(y), exampleBlue, 7) + vText(X(x) + ox, Y(y) + oy, `(${x}, ${y})`, exampleBlue, 20, anchor, 'direction="ltr"');
  });
  return { h: 384, svg };
}
