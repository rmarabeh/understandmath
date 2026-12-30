/* Lesson diagram renderers. Diagram data is stored with each lesson. */
function vRealWorldScene(b, P) {
  const width = 600 / b.panels.length;
  // Panels marked "flow" are steps in order: arrows join them, and they run from the right in Arabic.
  const rtl = b.flow && document.documentElement.dir === 'rtl', gap = b.flow ? 18 : 5;
  const svg = b.panels.map(({icon, label, value}, i) => {
    const left = 20 + (rtl ? b.panels.length - 1 - i : i) * width, centre = left + width / 2;
    const start = rtl ? left + width : left, ahead = rtl ? -1 : 1;
    const arrow = b.flow && i ? `<path d="M${start - 11 * ahead} 76 H${start + 10 * ahead} m${-8 * ahead} -7 l${8 * ahead} 7 l${-8 * ahead} 7"
      fill="none" stroke="var(--primary-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : '';
    const appear = vPhase(P, i * .2, i * .2 + .35);
    const lines = [];
    for (const word of L(label).split(' ')) {
      const last = lines.length - 1;
      if (last >= 0 && lines[last].length + word.length < 22) lines[last] += ' ' + word;
      else lines.push(word);
    }
    return `${arrow}<rect x="${left + gap}" y="14" width="${width - 2 * gap}" height="125" rx="14" fill="var(--card)" stroke="var(--line)"/>
      <g opacity="${appear}" transform="translate(0,${(1 - appear) * 8})">
        <text x="${centre}" y="59" text-anchor="middle" font-size="32">${esc(icon)}</text>
        ${lines.map((line, n) => vText(centre, 81 + n * 19, line, 'var(--ink)', 17)).join('')}
        ${vText(centre, 125, value, 'var(--primary-text)', 19, 'middle', 'direction="ltr"')}
      </g>`;
  }).join('');
  return { h: 145, svg };
}

function vMessageTree(P) {
  const stages = [[217], [72, 217, 362], [20, 72, 124, 165, 217, 269, 310, 362, 414]];
  const heights = [35, 104, 184];
  const colours = ['var(--primary-text)', 'var(--predict-ink)', 'var(--primary-text)'];
  const labels = [
    T('Sender', 'المرسل', 'Remitente', 'Expéditeur'),
    T('Day 1: 3 recipients', 'اليوم الأول: ٣ مستلمين', 'Día 1: 3 destinatarios', 'Jour 1 : 3 destinataires'),
    T('Day 2: 9 recipients', 'اليوم الثاني: ٩ مستلمين', 'Día 2: 9 personas', 'Jour 2 : 9 destinataires')
  ];
  let svg = '';
  stages.forEach((row, day) => {
    const phase = vPhase(P, day * .28, day * .28 + .28);
    const y = heights[day];
    row.forEach((x, i) => {
      if (day > 0) {
        const parent = stages[day - 1][Math.floor(i / 3)];
        svg += `<path d="M${parent} ${heights[day - 1] + 11} L${x} ${y - 11}"
          stroke="${colours[day]}" stroke-width="2" opacity="${phase * .65}"
          pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1 - phase}"/>`;
      }
      svg += `<g class="message-recipient" data-day="${day}" opacity="${phase}">
        <rect x="${x - 14}" y="${y - 10}" width="28" height="20" rx="4" fill="var(--card)" stroke="${colours[day]}" stroke-width="2"/>
        <path d="M${x - 12} ${y - 7} l12 8 12 -8" fill="none" stroke="${colours[day]}" stroke-width="2"/>
      </g>`;
    });
    svg += vText(537, y + 5, labels[day], 'var(--ink)', 16, 'middle', `opacity="${phase}"`);
  });
  return { h: 214, svg };
}

function vEvenShares(P) {
  const apple = (x, y, opacity) => `<g class="share-apple" opacity="${opacity}" transform="translate(${x * .25} ${y * .25}) scale(.75)">
    <path d="M${x} ${y - 8} q2 -6 6 -7" fill="none" stroke="#0f766e" stroke-width="3"/>
    <path d="M${x} ${y - 8} C${x - 20} ${y - 18} ${x - 16} ${y + 13} ${x} ${y + 9}
      C${x + 16} ${y + 13} ${x + 20} ${y - 18} ${x} ${y - 8}Z" fill="#e11d48"/>
    </g>`;
  const titles = {
    14: T('14 apples: even', '١٤ تفاحة: زوجي', '14 manzanas: par', '14 pommes : pair'),
    15: T('15 apples: odd', '١٥ تفاحة: فردي', '15 manzanas: impar', '15 pommes : impair'),
    16: T('16 apples: even', '١٦ تفاحة: زوجي', '16 manzanas: par', '16 pommes : pair')
  };
  const draw = (total, top, start) => {
    let svg = vText(320, top + 23, titles[total], 'var(--ink)', 23);
    const each = Math.floor(total / 2), gap = 184 / (each - 1);
    for (const [index, x] of [20, 252].entries()) {
      svg += `<rect x="${x}" y="${top + 35}" width="220" height="48" rx="14" fill="var(--soft)" stroke="var(--line)"/>`;
      svg += `<g data-basket="${index}">` + Array.from({ length: each }, (_, pair) =>
        apple(x + 18 + pair * gap, top + 60, vPhase(P, start + pair * .03, start + pair * .03 + .08))
      ).join('') + '</g>' + vText(x + 110, top + 106, each, 'var(--primary-text)', 19);
    }
    const leftover = total % 2;
    const visible = vPhase(P, start + .26, start + .34);
    svg += `<g data-leftover="${leftover}" opacity="${visible}">` +
      (leftover ? apple(552, top + 60, 1) : '') +
      vText(552, top + 106, leftover ? T('1 left', 'تبقّت ١', 'Sobra 1', 'Il en reste 1') : T('None left', 'لم يتبقّ شيء', 'No sobra ninguna', 'Il n’en reste pas'), 'var(--ink)', 18) + '</g>';
    return svg;
  };
  return { h: 361, svg: draw(14, 4, 0) + draw(16, 123, .33) + draw(15, 242, .66) };
}

function vLemonadePour(P) {
  const lemon = '#e6a826', water = '#48a6d3', glass = 'var(--ink)';
  const cup = (color, level = 1) =>
    `<path d="M-11 -13 H11 L8 11 H-8 Z" fill="var(--card)" stroke="${glass}" stroke-width="1.6"/>
    <path d="M${-8 - 2 * level} ${10 - 19 * level} H${8 + 2 * level} L7 10 H-7 Z" fill="${color}" opacity=".85"/>`;

  const pour = (x, y, start, end, color) => {
    const progress = vPhase(P, start, end);
    if (progress === 0 || progress === 1) return '';
    const tip = Math.min(progress * 3, 1);
    return `<g transform="translate(${x - 26} ${y - 19}) rotate(${58 * tip})">${cup(color, 1 - progress)}</g>
      <path d="M${x - 13} ${y - 18} Q${x + 2} ${y - 13} ${x + 2} ${y + 16}"
        fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" opacity="${tip}"/>`;
  };

  const recipe = (left, servings) => {
    const centre = left + 145, height = servings === 1 ? 78 : 102;
    const half = servings === 1 ? 30 : 43;
    const bottom = 244, top = bottom - height;
    const juiceProgress = vPhase(P, .16, .48), waterProgress = vPhase(P, .48, .83);
    const level = .4 * juiceProgress + .6 * waterProgress;
    const fillBottom = bottom - 5, fillTop = fillBottom - (height - 17) * level;
    let svg = `<g data-recipe="${servings}"><rect x="${left}" y="9" width="290" height="278" rx="17" fill="var(--card)" stroke="var(--line)"/>` +
      vText(centre, 35, servings === 1 ? T('One pitcher', 'إبريق واحد', 'Una jarra', 'Une carafe') : T('Double the recipe', 'ضاعف الوصفة', 'El doble de la receta', 'Doubler la recette'), glass, 22);
    for (const [row, count, color] of [[0, 2 * servings, lemon], [1, 3 * servings, water]]) {
      const y = 65 + 37 * row;
      const label = row === 0 ? T('Lemon', 'الليمون', 'Limón', 'Citron') : T('Water', 'الماء', 'Agua', 'Eau');
      svg += vText(left + 52, y + 5, label, glass, 15);
      for (let i = 0; i < count; i++) {
        svg += `<g data-ingredient="${row === 0 ? 'juice' : 'water'}" transform="translate(${left + 116 + i * 28} ${y})">${cup(color)}</g>`;
      }
    }
    svg += `<path d="M${centre + half - 4} ${top + 13} c40 -12 42 46 -2 43" fill="none" stroke="${glass}" stroke-width="4"/>
      <path d="M${centre - half - 9} ${top} H${centre + half} L${centre + half - 4} ${bottom - 8}
        Q${centre + half - 4} ${bottom} ${centre + half - 13} ${bottom} H${centre - half + 13}
        Q${centre - half + 4} ${bottom} ${centre - half + 4} ${bottom - 8} L${centre - half} ${top + 10} Z"
        fill="var(--bg)" stroke="${glass}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect class="lemonade-level" x="${centre - half + 7}" y="${fillTop}" width="${2 * half - 14}"
        height="${fillBottom - fillTop}" rx="3" fill="${lemon}" opacity=".8"/>`;
    svg += pour(centre, top, .16, .48, lemon) + pour(centre, top, .48, .83, water) +
      vText(centre, 272, servings === 1 ? '2 : 3' : '4 : 6 = 2 : 3', 'var(--primary-text)', 23) + '</g>';
    return svg;
  };
  return { h: 297, svg: recipe(20, 1) + recipe(330, 2) };
}

function vPizzaSharing(P) {
  const colours = ['#de7344', '#e8b242', '#86a84d', '#529dba'];
  const cut = vPhase(P, .05, .42), share = vPhase(P, .46, .95);
  const slice = (index, radius) =>
    `<path d="M0 0 H${radius} A${radius} ${radius} 0 0 1 0 ${radius} Z"
      transform="rotate(${90 * index})" fill="${colours[index]}" stroke="#754723" stroke-width="2"/>
      <circle cx="${radius * .42}" cy="${radius * .42}" r="${radius * .11}" fill="#a53732" transform="rotate(${90 * index})"/>`;
  let svg = vText(320, 22, T('Cut three pizzas into quarters', 'قسّم ثلاث بيتزا إلى أرباع', 'Corta tres pizzas en cuartos', 'Couper trois pizzas en quarts'), 'var(--ink)', 22);
  for (const x of [172, 320, 468]) {
    svg += `<g transform="translate(${x} 68)"><circle r="32" fill="#e8b242" stroke="#754723" stroke-width="3"/>
      <g opacity="${cut}">${colours.map((_, i) => slice(i, 32)).join('')}</g></g>`;
  }
  for (const [i, x] of [95, 245, 395, 545].entries()) {
    svg += `<circle cx="${x}" cy="166" r="49" fill="var(--card)" stroke="var(--line)" stroke-width="3"/>
      <g opacity="${share}" class="pizza-portion">${[x - 22, x, x + 22].map(tx =>
        `<g transform="translate(${tx} 160) rotate(${-90 * i})">${slice(i, 19)}</g>`).join('')}</g>` +
      vText(x, 231, '3 × ¼ = ¾', 'var(--ink)', 18);
  }
  return { h: 248, svg };
}

function vParkShortcut(P) {
  const legs = vPhase(P, 0, .56), shortcut = vPhase(P, .55, .96);
  const route = (d, color, progress) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="7"
    stroke-linecap="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="${100 * (1 - progress)}"/>`;
  const trees = [[343, 165], [301, 193], [363, 134], [382, 101]].map(([x, y]) =>
    `<path d="M${x} ${y} l-10 17 h20 Z" fill="#238654"/><path d="M${x} ${y + 17} v6" stroke="#875c3f" stroke-width="3"/>`).join('');
  const svg = '<path d="M250 219 H389 V34 Z" fill="#8bc67a" opacity=".25"/>' + trees +
    route('M250 219 H389 V34', 'var(--primary-text)', legs) +
    route('M250 219 L389 34', 'var(--predict-ink)', shortcut) +
    '<path d="M373 219 v-16 h16" fill="none" stroke="var(--ink)" stroke-width="2"/>' +
    '<circle cx="250" cy="219" r="6" fill="var(--ink)"/><circle cx="389" cy="34" r="6" fill="var(--ink)"/>' +
    vText(242, 250, T('Start', 'البداية', 'Inicio', 'Départ'), 'var(--ink)', 19) +
    vText(418, 37, T('School', 'المدرسة', 'Escuela', 'École'), 'var(--ink)', 19, 'start') +
    vText(324, 245, '300 m', 'var(--primary-text)', 20) +
    vText(411, 135, '400 m', 'var(--primary-text)', 20, 'start') +
    vText(302, 124, '? m', 'var(--predict-ink)', 23);
  return { h: 262, svg };
}

function vFerrisWheelScene(P) {
  const cx = 320, cy = 106, r = 78, ground = cy + 1.2 * r;
  const angle = vPhase(P, .15, .85) * Math.PI / 6;
  const cabinX = cx + r * Math.cos(angle), cabinY = cy - r * Math.sin(angle);
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const theta = i * Math.PI / 6 + angle;
    return `<path d="M${cx} ${cy} L${cx + r * Math.cos(theta)} ${cy - r * Math.sin(theta)}" stroke="var(--muted)" opacity=".6"/>`;
  }).join('');
  const svg = `<path d="M140 ${ground} H508 M285 ${ground} L320 106 L355 ${ground}" fill="none" stroke="var(--muted)" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--primary-text)" stroke-width="4"/>` + spokes +
    `<path d="M${cx} ${cy} L${cabinX} ${cabinY}" stroke="var(--primary-text)" stroke-width="4"/>
    <path d="M${cabinX} ${cabinY} H463 M463 ${cabinY} V${ground}" fill="none" stroke="var(--predict-ink)" stroke-dasharray="5 4"/>
    <rect class="ferris-cabin" x="${cabinX - 11}" y="${cabinY - 7}" width="22" height="15" rx="5" fill="#e6a826" stroke="var(--ink)"/>
    <circle cx="${cx}" cy="${cy}" r="5" fill="var(--primary-text)"/>` +
    vText(210, 151, '12 m', 'var(--ink)', 20) +
    vText(349, 82, '10 m', 'var(--primary-text)', 17) +
    vText(485, 143, T('Cabin height', 'ارتفاع العربة', 'Altura de la cabina', 'Hauteur de la cabine'), 'var(--predict-ink)', 17, 'start') +
    vText(cx, 229, T('Ground', 'الأرض', 'Suelo', 'Sol'), 'var(--ink)', 19);
  return { h: 246, svg };
}

function vCafeTables(P) {
  const chair = (x, y) => `<rect class="cafe-chair" x="${x - 7}" y="${y - 7}" width="14" height="14" rx="4"
    fill="var(--primary-text)" stroke="var(--card)" stroke-width="1.5"/>`;
  let svg = '';
  for (const [i, cx] of [110, 320, 530].entries()) {
    const count = i + 1, width = count * 32, left = cx - width / 2;
    svg += `<g opacity="${vPhase(P, i * .2, i * .2 + .4)}">` + chair(left - 15, 77) + chair(left + width + 15, 77);
    for (let j = 0; j < count; j++) {
      const x = left + j * 32;
      svg += `<rect x="${x}" y="61" width="32" height="32" rx="3" fill="#c89261" stroke="#72401e"/>` +
        chair(x + 16, 47) + chair(x + 16, 107);
    }
    svg += vText(cx, 145, `2 × ${count} + 2 = ${2 * count + 2}`, 'var(--ink)', 20) + '</g>';
  }
  return { h: 164, svg };
}

function vMatchstickSquares(P) {
  const match = (x1, y1, x2, y2, color) =>
    `<path class="square-matchstick" d="M${x1} ${y1} L${x2} ${y2}" stroke="#ba8256" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${x1}" cy="${y1}" r="3.4" fill="${color}"/>`;
  let svg = '';
  for (const [i, cx] of [110, 320, 530].entries()) {
    const count = i + 1, left = cx - 19 * count, top = 41, bottom = 79;
    svg += `<g opacity="${vPhase(P, i * .2, i * .2 + .36)}">` +
      match(left, top, left, bottom, '#c93c44');
    for (let j = 0; j < count; j++) {
      const a = left + j * 38, b = a + 38;
      const color = j === count - 1 && i > 0 ? '#0d897a' : '#c93c44';
      svg += match(a + 3, top, b - 3, top, color) + match(a + 3, bottom, b - 3, bottom, color) +
        match(b, top, b, bottom, color);
    }
    svg += vText(cx, 116, 1 + 3 * count, 'var(--ink)', 22) + '</g>';
  }
  return { h: 135, svg };
}

function vShadowTriangles(P) {
  const ground = 187, ray = 'var(--predict-ink)', shadow = 'var(--primary-text)';
  const diagrams = [
    { x: 85, height: 84, title: T('Pole', 'العمود', 'Poste', 'Poteau'), rise: T('1 m', '١ م', '1 m', '1 m'), run: T('Shadow · 1.5 m', 'الظل · ١٫٥ م', 'Sombra · 1.5 m', 'Ombre · 1.5 m') },
    { x: 329, height: 130, title: T('Tree', 'الشجرة', 'Árbol', 'Arbre'), rise: T('? m', '؟ م', '? m', '? m'), run: T('Shadow · 12 m', 'الظل · ١٢ م', 'Sombra · 12 m', 'Ombre · 12 m'), tree: true }
  ];
  const svg = diagrams.map(({ x, height, title, rise, run, tree }) => {
    const tip = x + 1.5 * height, top = ground - height;
    const p = vPhase(P, .2, .8);
    return `<path d="M${x} ${top} V${ground} H${tip} Z" fill="var(--predict-bg)"/>
      <path d="M${x - 25} ${ground} H${tip + 25}" stroke="var(--muted)" stroke-width="2"/>
      ${tree ? `<path d="M${x} ${top} Q${x - 50} ${top + 14} ${x - 36} ${top + 55}
          Q${x} ${top + 76} ${x + 34} ${top + 54} Q${x + 48} ${top + 17} ${x} ${top}Z" fill="#059669" opacity=".35"/>` : ''}
      <path d="M${x} ${top} V${ground}" stroke="var(--ink)" stroke-width="${tree ? 7 : 4}"/>
      <path d="M${x} ${ground} H${tip}" stroke="${shadow}" stroke-width="5"/>
      <path d="M${x} ${top} L${tip} ${ground}" stroke="${ray}" stroke-width="3" pathLength="1"
        stroke-dasharray="1" stroke-dashoffset="${1 - p}"/>
      <path d="M${x} ${ground - 13} h13 v13" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <path d="M${tip - 31} ${ground} A31 31 0 0 1 ${tip - 25.8} ${ground - 17.2}"
        fill="none" stroke="${ray}" stroke-width="3" opacity="${p}"/>
      ${vText(tip - 46, ground - 8, 'θ', ray, 21)}
      ${vText(x, top - 16, title, 'var(--ink)', 23)}
      ${vText(x - 16, (top + ground) / 2 + 4, rise, 'var(--ink)', 23, 'end')}
      ${vText((x + tip) / 2, ground + 32, run, shadow, 23)}`;
  }).join('');
  return { h: 237, svg };
}

/** Pens for the order of operations: loose pens and boxes, or the same set for every student. */
function vPenGroups({ grouped }) {
  const pen = (x, y, color) => `<path d="M${x} ${y} h12 v44 l-6 12 l-6 -12 Z" fill="${color}"/><path d="M${x} ${y + 8} h12" stroke="#fff" stroke-width="2"/>`;
  const pens = (x, y, n, color) => Array.from({ length: n }, (_, i) => pen(x + i * 20, y, color)).join('');
  const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="var(--soft)" stroke="var(--muted)" stroke-width="2"/>`;
  if (!grouped) return { h: 136, svg: pens(60, 28, 5, '#6366f1') + vText(108, 122, '5', 'var(--ink)', 22) + vText(212, 66, '+', 'var(--ink)', 28) +
    [260, 400].map(x => frame(x, 14, 110, 84) + pens(x + 29, 28, 3, '#0d9488')).join('') + vText(385, 122, '2 × 3 = 6', 'var(--ink)', 22) +
    vText(560, 66, '= 11', 'var(--primary-text)', 26) };
  return { h: 136, svg: [20, 200, 380].map(x => frame(x, 14, 166, 84) + pens(x + 16, 28, 5, '#6366f1') + pens(x + 116, 28, 2, '#e11d48') +
    vText(x + 83, 122, '5 + 2 = 7', 'var(--ink)', 20)).join('') + vText(592, 66, '= 21', 'var(--primary-text)', 26) };
}

function vBottleBoxes() {
  const bottle = (x, y) => `<path d="M${x + 4} ${y} h6 v7 q5 3 5 8 v15 h-16 v-15 q0 -5 5 -8 Z" fill="#0d9488"/>`;
  return { h: 210, svg: Array.from({ length: 6 }, (_, i) => {
    const x = 28 + i % 3 * 200, y = 10 + Math.floor(i / 3) * 98;
    return `<rect x="${x}" y="${y}" width="184" height="88" rx="8" fill="#d9a06b" fill-opacity=".35" stroke="#a5673f" stroke-width="3"/>` +
      Array.from({ length: 8 }, (_, k) => bottle(x + 32 + k % 4 * 35, y + 9 + Math.floor(k / 4) * 38)).join('');
  }).join('') };
}

function vTicketTotal() {
  const card = (x, w, color, icon, value) => `<rect x="${x}" y="16" width="${w}" height="80" rx="12" fill="var(--card)" stroke="${color}" stroke-width="3"/>
    <text x="${x + w / 2}" y="54" text-anchor="middle" font-size="28">${icon}</text>` + vText(x + w / 2, 84, value, 'var(--ink)', 21);
  return { h: 144, svg: [20, 122, 224].map(x => card(x, 92, '#6366f1', '🎟️', '4')).join('') + vText(168, 130, '3 × 4 = 12', 'var(--ink)', 21) +
    vText(344, 66, '+', 'var(--ink)', 28) + card(372, 104, '#f59e0b', '🧾', '5') + vText(424, 130, '5', 'var(--ink)', 21) + vText(552, 66, '= 17', 'var(--primary-text)', 28) };
}

function vParityCheck() {
  const row = (digits, y, label, count, ok) => vText(100, y + 34, label, 'var(--ink)', 19) + [...digits].map((digit, i) => {
    const changed = !ok && i === 2;
    return `<rect x="${190 + i * 50}" y="${y}" width="44" height="50" rx="8" fill="${changed ? '#e11d48' : digit === '1' ? '#6366f1' : 'var(--soft)'}" stroke="var(--line)"/>` +
      vText(212 + i * 50, y + 34, digit, changed || digit === '1' ? '#fff' : 'var(--ink)', 24);
  }).join('') + vText(540, y + 34, count, 'var(--ink)', 19);
  return { h: 148, svg: row('10111', 12, T('Sent', 'المُرسَل', 'Enviado', 'Envoyé'), T('four 1s: even ✓', '٤ آحاد: زوجي ✓', '4 unos: par ✓', 'quatre 1 : pair ✓'), true) +
    row('10011', 84, T('Received', 'المُستلَم', 'Recibido', 'Reçu'), T('three 1s: odd ✗', '٣ آحاد: فردي ✗', '3 unos: impar ✗', 'trois 1 : impair ✗'), false) };
}
