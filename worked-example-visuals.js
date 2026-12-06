/* Lesson diagram renderers. Diagram data is stored with each lesson. */
function vWorkedRightTriangle(b, P) {
  const scale = 168 / Math.max(b.run, b.rise);
  const x = 178, base = 200, right = x + b.run * scale, top = base - b.rise * scale;
  const phase = vPhase(P, .18, .9);
  const line = (d, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="4"
    pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1 - phase}"/>`;
  let svg = `<path d="M${x} ${base} H${right} V${top} Z" fill="var(--soft)"/>
    <path d="M${right - 13} ${base} v-13 h13" stroke="var(--ink)" fill="none"/>` +
    line(`M${x} ${base} H${right} V${top}`, 'var(--primary-text)') +
    line(`M${x} ${base} L${right} ${top}`, 'var(--predict-ink)') +
    vText((x + right) / 2, base + 26, b.run + (b.unit || ''), 'var(--ink)', 21) +
    vText(right + 15, (top + base) / 2, b.rise + (b.unit || ''), 'var(--ink)', 21, 'start') +
    vText((x + right) / 2 - 12, (top + base) / 2 - 15, b.diagonal, 'var(--predict-ink)', 21, 'end');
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
    vText(471, 83, T('Fence ≈ 31.4 m', 'السياج ≈ ٣١٫٤ م'), 'var(--predict-ink)', 19) +
    vText(471, 126, T('Grass ≈ 78.5 m²', 'العشب ≈ ٧٨٫٥ م²'), 'var(--ink)', 19);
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
    ${vText(147, 162, T('300 m', '٣٠٠ م'), known, 24)}
    ${vText(260, 282, T('400 m', '٤٠٠ م'), known, 24)}
    ${vText(195, 225, '50°', 'var(--predict-ink)', 22)}
    ${vText(378, 132, 'AB = ?', unknown, 25)}
    ${vText(429, 91, T('Lake', 'البحيرة'), unknown, 24)}
  ` };
}
