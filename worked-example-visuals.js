/* Lesson diagram renderers. Diagram data is stored with each lesson. */
function vWorkedRightTriangle(b, P) {
  const scale = 168 / Math.max(b.run, b.rise);
  const x = 178, base = 200, right = x + b.run * scale, top = base - b.rise * scale;
  const phase = vPhase(P, .18, .9);
  const line = (d, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="4"
    pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1 - phase}"/>`;
  const mirror = b.mirror ? `<path d="M${right} ${base} H${2 * right - x} L${right} ${top} Z"
    fill="var(--predict-bg)" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"/>` : '';
  let svg = mirror + `<path d="M${x} ${base} H${right} V${top} Z" fill="var(--soft)"/>
    <path d="M${right - 13} ${base} v-13 h13" stroke="var(--ink)" fill="none"/>` +
    (b.angle ? line(`M${x} ${base} H${right}`, 'var(--trig-adjacent)') +
      line(`M${right} ${base} V${top}`, 'var(--trig-opposite)') :
      line(`M${x} ${base} H${right} V${top}`, 'var(--primary-text)')) +
    line(`M${x} ${base} L${right} ${top}`, b.angle ? 'var(--ink)' : 'var(--predict-ink)') +
    vText((x + right) / 2, base + 26, (b.baseLabel || b.run) + (b.unit || ''), 'var(--ink)', 21) +
    vText(right + 15, (top + base) / 2, b.rise + (b.unit || ''), 'var(--ink)', 21, 'start') +
    vText((x + right) / 2 - 12, (top + base) / 2 - 15, b.diagonal, 'var(--predict-ink)', 21, 'end');
  if (b.angle) {
    const endX = x + 39, endY = base - 39 * b.rise / b.run;
    svg += `<path d="M${x + 45} ${base} A45 45 0 0 0 ${endX} ${endY}" fill="none" stroke="var(--ink)" stroke-width="2"/>` +
      vText(x + 72, base - 6, b.angle, 'var(--ink)', 23);
  }
  if (b.object === 'ladder') {
    for (let rung = 1; rung < 8; rung++) {
      const cx = x + (right - x) * rung / 8, cy = base - (base - top) * rung / 8;
      svg += `<path d="M${cx - 5} ${cy - 5} l10 10" stroke="#b48052" stroke-width="4" opacity="${phase}"/>`;
    }
  }
  if (b.object === 'tree') {
    svg += `<path d="M${right + 88} ${base} V${top + 8}" stroke="#845733" stroke-width="8"/>
      <ellipse cx="${right + 88}" cy="${top + 6}" rx="28" ry="23" fill="#51935b"/>`;
  }
  return { h: 240, svg };
}

function vDiceSum(P) {
  const size = 36, left = 202, top = 42;
  let svg = '';
  for (let i = 0; i < 6; i++) {
    svg += vText(left + i * size + 18, 32, i + 1, 'var(--muted)', 15) +
      vText(left - 13, top + i * size + 23, i + 1, 'var(--muted)', 15);
    for (let j = 0; j < 6; j++) {
      const x = left + j * size, y = top + i * size, hit = i + j === 5;
      svg += `<rect x="${x}" y="${y}" width="33" height="33" rx="5" fill="${hit ? 'var(--predict-bg)' : 'var(--card)'}"
        stroke="${hit ? 'var(--predict-ink)' : 'var(--line)'}" opacity="${hit ? vPhase(P, i * .11, i * .11 + .35) : 1}"/>` +
        vText(x + 16, y + 22, i + j + 2, hit ? 'var(--predict-ink)' : 'var(--ink)', 15);
    }
  }
  return { h: 267, svg };
}

function vFactorTree(P) {
  const nodes = [[300, 25, 84], [220, 76, 2], [385, 76, 42], [301, 128, 2], [467, 128, 21], [406, 180, 3], [523, 180, 7]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6]];
  let svg = edges.map(([from, to]) => {
    const [x1, y1] = nodes[from], [x2, y2] = nodes[to];
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--muted)" stroke-width="3" opacity="${vPhase(P, to * .08, to * .08 + .3)}"/>`;
  }).join('');
  const factors = new Set([1, 3, 5, 6]);
  svg += nodes.map(([x, y, n], i) =>
    `<g opacity="${vPhase(P, i * .08, i * .08 + .34)}"><circle cx="${x}" cy="${y}" r="17"
      fill="${factors.has(i) ? 'var(--predict-bg)' : 'var(--card)'}" stroke="var(--primary-text)" stroke-width="2"/>` +
    vText(x, y + 6, n, 'var(--ink)', 17) + '</g>').join('');
  return { h: 211, svg };
}

function vGardenCircle(P) {
  const phase = vPhase(P, .32, .96);
  const svg = `<circle cx="250" cy="102" r="72" fill="#6fac63" fill-opacity="${.38 * P}"/>
    <circle cx="250" cy="102" r="72" fill="none" pathLength="100" stroke-dasharray="100 100"
      stroke-dashoffset="${100 * (1 - phase)}" stroke="var(--predict-ink)" stroke-width="5"/>
    <path d="M250 102 H322" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="250" cy="102" r="4" fill="var(--ink)"/>` +
    vText(284, 94, '5 m', 'var(--ink)', 18) +
    vText(471, 83, T('Fence ≈ 31.4 m', 'السياج ≈ ٣١٫٤ م', 'Cerca ≈ 31.4 m', 'Clôture ≈ 31.4 m'), 'var(--predict-ink)', 19) +
    vText(471, 126, T('Grass ≈ 78.5 m²', 'العشب ≈ ٧٨٫٥ م²', 'Césped ≈ 78.5 m²', 'Pelouse ≈ 78.5 m²'), 'var(--ink)', 19);
  return { h: 202, svg };
}

function vAnglePartition(P) {
  const angles = [47, 68, 65], colors = ['#5451b1', '#137a73', '#ad4975'];
  let x = 50;
  let svg = vText(320, 28, '180°', 'var(--ink)', 25) +
    '<path d="M50 46 v-8 H590 v8" fill="none" stroke="var(--ink)" stroke-width="2"/>';
  angles.forEach((angle, i) => {
    const width = angle * 3, visible = vPhase(P, .04 + i * .2, .32 + i * .2);
    svg += `<g opacity="${visible}"><rect x="${x}" y="55" width="${width}" height="48"
      fill="${colors[i]}" stroke="var(--card)" stroke-width="2"/>` + vText(x + width / 2, 86, angle + '°', '#fff', 22) + '</g>';
    x += width;
  });
  return { h: 120, svg };
}

function vLakeDistance() {
  const [cx, cy] = [103, 252], scale = 0.78;
  const [ax, ay] = ANG.P(cx, cy, 300 * scale, 50);
  const bx = cx + 400 * scale;
  const known = 'var(--ink)', unknown = 'var(--primary-text)';
  return { h: 310, svg: `
    <path d="M${ax} ${ay} C325 12 449 31 471 98 C491 157 460 219 ${bx} ${cy}
      C357 257 344 207 315 171 C288 137 264 116 ${ax} ${ay}Z"
      fill="#0ea5e9" fill-opacity=".16" stroke="#0284c7" stroke-width="2"/>
    <path d="M${ax} ${ay} L${cx} ${cy} H${bx}" fill="none" stroke="${known}" stroke-width="3"/>
    <path d="M${ax} ${ay} L${bx} ${cy}" fill="none" stroke="${unknown}" stroke-width="4" stroke-dasharray="9 5"/>
    <path d="${ANG.arc(cx, cy, 68, 0, 50)}" fill="none" stroke="var(--predict-ink)" stroke-width="3"/>
    <circle cx="${ax}" cy="${ay}" r="6" fill="${known}"/><circle cx="${bx}" cy="${cy}" r="6" fill="${known}"/>
    <circle cx="${cx}" cy="${cy}" r="6" fill="${known}"/>
    ${vText(ax - 19, ay - 9, 'A', known, 23)}
    ${vText(bx + 15, cy + 22, 'B', known, 23)}
    ${vText(cx - 15, cy + 22, 'C', known, 23)}
    ${vText(147, 162, T('300 m', '٣٠٠ م', '300 m', '300 m'), known, 24)}
    ${vText(260, 282, T('400 m', '٤٠٠ م', '400 m', '400 m'), known, 24)}
    ${vText(195, 225, '50°', 'var(--predict-ink)', 22)}
    ${vText(378, 132, 'AB = ?', unknown, 25)}
    ${vText(429, 91, T('Lake', 'البحيرة', 'Lago', 'Lac'), unknown, 24)}
  ` };
}

function vPerpendicularParallels() {
  const blue = 'var(--primary-text)', green = 'var(--predict-ink)';
  let svg = `<path d="M95 72 H545 M95 173 H545" stroke="${blue}" stroke-width="4"/>
    <path d="M325 27 V215" stroke="${green}" stroke-width="4"/>`;
  for (const [i, y] of [72, 173].entries()) {
    svg += `<path d="M325 ${y - 23} h23 v23 M469 ${y - 8} l10 8 -10 8" fill="none" stroke="var(--ink)" stroke-width="3"/>` +
      vText(380, y - 18, '90°', green, 24) + vText(554, y - 7, i === 0 ? 'ℓ₁' : 'ℓ₂', blue, 26);
  }
  return { h: 228, svg };
}

function vBinaryDivisionLadder(b) {
  const rows = [];
  let dividend = b.value;
  do {
    const quotient = Math.floor(dividend / 2);
    rows.push({ equation: `${dividend} ÷ 2 → ${quotient}`, remainder: dividend % 2 });
    dividend = quotient;
  } while (dividend);
  const blue = 'var(--primary-text)', green = 'var(--predict-ink)';
  let svg = vText(225, 35, L(T('Divide by 2 → quotient', 'القسمة على ٢ ← الناتج', 'Divide entre 2 → cociente', 'Diviser par 2 → quotient')), blue, 25) +
    vText(455, 35, L(T('Remainder', 'الباقي', 'Resto', 'Reste')), green, 25);
  rows.forEach(({ equation, remainder }, i) => {
    const y = 77 + i * 48;
    svg += `<path d="M115 ${y + 13} H518" stroke="var(--line)" stroke-width="2"/>` +
      vText(225, y, equation, blue, 27, 'middle', 'direction="ltr"') +
      vText(455, y, remainder, green, 29);
  });
  svg += `<path d="M100 57 v169 l-8-10 m8 10 8-10 M530 226 V57 l-8 10 m8-10 8 10" fill="none" stroke="${green}" stroke-width="3"/>`;
  return { h: 245, svg };
}

function vMeanDotPlot(b) {
  const counts = new Map();
  const mean = b.values.reduce((sum, value) => sum + value, 0) / b.values.length;
  const x = value => 68 + value * 47;
  let svg = `<path d="M68 151 H585" stroke="var(--ink)" stroke-width="2"/>
    <path d="M${x(mean)} 43 V155" stroke="var(--predict-ink)" stroke-width="3" stroke-dasharray="7 6"/>` +
    vText(x(mean), 29, `${L(T('Mean', 'المتوسط', 'Media', 'Moyenne'))} = ${fmt(mean)}`, 'var(--predict-ink)', 25);
  for (let value = 0; value <= 10; value++) {
    svg += `<path d="M${x(value)} 147 v8" stroke="var(--ink)"/>` + vText(x(value), 180, value, 'var(--ink)', 21);
  }
  for (const value of b.values) {
    const level = counts.get(value) || 0;
    counts.set(value, level + 1);
    svg += `<circle cx="${x(value)}" cy="${125 - 29 * level}" r="9" fill="var(--primary-text)"/>`;
  }
  return { h: 199, svg };
}

function vCoterminalSpiral(b, P) {
  const turns = Math.floor(b.angle / 360), last = ANG.norm(b.angle);
  const cx = 236, cy = 143, radius = 37, grow = 29;
  const drawn = b.angle * P;
  const right = Math.min(drawn, turns * 360);
  const path = (d, color) => `<path d="${d}" stroke="${color}" stroke-width="4" fill="none"/>`;
  const blue = 'var(--primary-text)', green = 'var(--predict-ink)';
  let svg = ANG.axes(cx, cy, 104) + path(ANG.arc(cx, cy, radius, 0, right, grow), blue);
  if (drawn > right) {
    svg += path(ANG.arc(cx, cy, radius + turns * grow, right, drawn, grow), green);
  }
  svg += ANG.ray(cx, cy, 118, last, green, 2) +
    vText(473, 105, Array(turns).fill('360°').join(' + '), blue, 25, 'middle', 'direction="ltr"') +
    vText(473, 151, `+ ${last}°`, green, 25, 'middle', 'direction="ltr"') +
    vText(473, 202, `= ${b.angle}°`, 'var(--ink)', 28, 'middle', 'direction="ltr"');
  return { h: 285, svg };
}

function vHarmonicGroups(P) {
  let svg = '';
  for (const [i, start] of [3, 5, 9].entries()) {
    const count = 2 ** (i + 1), last = start + count - 1;
    const y = 24 + 66 * i;
    svg += `<g opacity="${vPhase(P, i * .18, i * .18 + .52)}">`;
    for (let j = 0; j < count; j++) {
      const x = 47 + j * 58;
      svg += `<rect x="${x}" y="${y}" width="52" height="48" rx="5" fill="var(--soft)" stroke="var(--primary-text)"/>` +
        vText(x + 26, y + 31, `1/${start + j}`, 'var(--ink)', 19);
    }
    svg += vText(614, y + 31, `≥ ${count}/${last} = ½`, 'var(--predict-ink)', 22, 'end', 'direction="ltr"') + '</g>';
  }
  return { h: 218, svg };
}

function vMobiusStrip() {
  const point = (angle, across) => {
    const radial = 106 + across * Math.cos(angle / 2);
    const x = radial * Math.cos(angle), y = radial * Math.sin(angle), z = across * Math.sin(angle / 2);
    return { x: 320 + x, y: 140 + .54 * y - .86 * z, depth: .86 * y + .54 * z };
  };
  const sections = 96;
  const faces = Array.from({ length: sections }, (_, i) => {
    const a = 2 * Math.PI * i / sections, b = 2 * Math.PI * (i + 1) / sections;
    const corners = [point(a, -39), point(b, -39), point(b, 39), point(a, 39)];
    return { corners, center: [point(a, 0), point(b, 0)], depth: corners.reduce((total, p) => total + p.depth, 0), i };
  }).sort((a, b) => a.depth - b.depth);
  const coords = ({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`;
  const svg = faces.map(({ corners, center, i }) =>
    `<polygon points="${corners.map(coords).join(' ')}" fill="${i < sections / 2 ? 'var(--soft)' : 'var(--predict-bg)'}" stroke="var(--muted)" stroke-width=".35"/>
    ${i % 3 !== 2 ? `<path d="M${coords(center[0])} L${coords(center[1])}" stroke="var(--primary-text)" stroke-width="3"/>` : ''}`).join('');
  return { h: 257, svg };
}

// Schematic area model: the corner is the only new piece.
function vSquareCornerExample(b, P) {
  const corner = vPhase(P, .2, .85);
  const extra = b.extra ?? 3;
  const x = 165, y = 20, side = 220, strip = 90;
  const rect = (left, top, width, height, color) =>
    `<rect x="${left}" y="${top}" width="${width}" height="${height}" fill="${color}" stroke="var(--ink)"/>`;
  return { h: 350, svg:
    rect(x, y, side, side, 'var(--soft)') +
    rect(x + side, y, strip, side, 'var(--predict-bg)') +
    rect(x, y + side, side, strip, 'var(--predict-bg)') +
    `<rect x="${x + side}" y="${y + side}" width="${strip}" height="${strip}" fill="none" stroke="var(--ink)" stroke-dasharray="5 4"/>
     <g opacity="${corner}">${rect(x + side, y + side, strip, strip, 'var(--notice-bg)')}
       ${vText(x + side + strip / 2, y + side + 55, extra ** 2, 'var(--ink)', 33)}</g>` +
    vText(x + side / 2, y + 125, 'x²', 'var(--ink)', 38) +
    vText(x + side + strip / 2, y + 125, extra + 'x', 'var(--ink)', 33) +
    vText(x + side / 2, y + side + 55, extra + 'x', 'var(--ink)', 33)
  };
}

/* How much a thrown ball rises or falls each second. Every bar ends 10 m below the one before. */
function vThrowChanges(P) {
  const zero = 125, scale = 5.4, width = 52, up = '#0d9488', down = '#e11d48';
  const left = i => 72 + i * 148, end = v => zero - v * scale;
  let svg = `<path d="M50 ${zero} H610" stroke="var(--muted)" stroke-width="2"/>`;
  [15, 5, -5, -15].forEach((change, i, all) => {
    const x = left(i), y = end(change), color = change > 0 ? up : down;
    svg += `<g opacity="${vPhase(P, i * .22, i * .22 + .2)}">`;
    if (i) {
      const from = end(all[i - 1]), arrow = x - 24;
      svg += `<path d="M${left(i - 1) + width} ${from} H${arrow + 8}" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4"/>
        <path d="M${arrow} ${from} V${y - 3} m-6 -8 l6 8 l6 -8" fill="none" stroke="var(--predict-ink)" stroke-width="3"/>` +
        vText(arrow - 9, (from + y) / 2 + (i === 2 ? -5 : 5), '−10', 'var(--predict-ink)', 17, 'end');
    }
    svg += `<rect x="${x}" y="${Math.min(zero, y)}" width="${width}" height="${Math.abs(y - zero)}" fill="${color}"/>` +
      vText(x + width / 2, change > 0 ? y - 8 : y + 21, (change > 0 ? '+' : '−') + Math.abs(change) + ' m', color, 19) +
      vText(x + width / 2, 258, `${i}–${i + 1} s`, 'var(--ink)', 16) + '</g>';
  });
  return { h: 270, svg };
}

function vDoubledCircleArea() {
  const centers = [{ x: 200, r: 45, label: 'r' }, { x: 420, r: 90, label: '2r' }];
  const quadrants = ['#2563eb', '#0d9488', '#7c3aed', '#b45309'];
  const area = centers.map(({ x, r, label }) => {
    const y = 105;
    const sectors = quadrants.map((color, i) => {
      const angle = i * Math.PI / 2;
      const point = a => `${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`;
      return `<path d="M${x} ${y} L${point(angle)} A${r} ${r} 0 0 1 ${point(angle + Math.PI / 2)} Z" fill="${color}" fill-opacity=".16" stroke="var(--ink)"/>`;
    }).join('');
    return `${sectors}<line x1="${x}" y1="${y}" x2="${x + r}" y2="${y}" stroke="var(--ink)" stroke-width="3"/>${vText(x + r / 2, y - 8, label, 'var(--ink)', 20)}`;
  }).join('');
  return { h: 226, svg: area +
    vText(200, 212, 'πr²', 'var(--ink)', 22) +
    vText(420, 222, '4πr²', 'var(--ink)', 22) };
}

function vTriangleMirrorLines() {
  return { h: 240, svg: `<polygon points="320,22 430,212 210,212" fill="var(--soft)" stroke="var(--ink)" stroke-width="2"/>
    <g fill="none" stroke="var(--primary-text)" stroke-width="3" stroke-dasharray="8 5">
      <path d="M320 16 V222 M430 212 L265 117 M210 212 L375 117"/>
    </g>
    <circle cx="320" cy="212" r="4" fill="var(--primary-text)"/>
    <circle cx="265" cy="117" r="4" fill="var(--primary-text)"/>
    <circle cx="375" cy="117" r="4" fill="var(--primary-text)"/>` };
}

function vClosedHouse() {
  return { h: 250, svg: `
    <path d="M244 218 H396 V90 H244 Z M244 218 L396 90 M396 218 L244 90 M244 90 L320 24 L396 90"
      fill="none" stroke="var(--ink)" stroke-width="3"/>
    <g fill="var(--primary-text)">
      <circle cx="244" cy="218" r="6"/><circle cx="396" cy="218" r="6"/>
      <circle cx="244" cy="90" r="6"/><circle cx="396" cy="90" r="6"/>
      <circle cx="320" cy="24" r="6"/>
    </g>
    ${vText(225, 230, 'A', 'var(--ink)', 22)}${vText(415, 230, 'B', 'var(--ink)', 22)}
    ${vText(225, 94, 'C', 'var(--ink)', 22)}${vText(415, 94, 'D', 'var(--ink)', 22)}
    ${vText(347, 27, 'E', 'var(--ink)', 22)}` };
}
