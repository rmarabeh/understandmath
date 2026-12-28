/* Lesson diagram renderers. Diagram data is stored with each lesson. */
function vOrangeGroups(P) {
  const fruit = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f59e0b" stroke="#9a5200"/>
    <path d="M${x} ${y - r} q2 -4 5 -3" fill="none" stroke="#0d766e" stroke-width="2"/>`;
  const phase = vPhase(P, 0, .9);
  const boxes = Array.from({ length: 3 }, (_, i) => {
    const x = 32 + i * 45;
    return `<rect x="${x}" y="48" width="37" height="36" rx="4" fill="#c38c5c" stroke="#744221" stroke-width="2"/>` +
      fruit(x + 11, 61, 5) + fruit(x + 25, 61, 5) + vText(x + 18, 78, '100', '#432712', 12);
  }).join('');
  const bags = Array.from({ length: 4 }, (_, i) => {
    const x = 237 + i * 42;
    return `<path d="M${x - 5} 49 h10 l9 18 q0 14 -14 14 q-14 0 -14 -14 Z" fill="#fde3b3" stroke="#9a5200" stroke-width="2"/>` +
      fruit(x, 63, 4) + vText(x, 77, '10', '#432712', 11);
  }).join('');
  const singles = Array.from({ length: 7 }, (_, i) => fruit(450 + i * 23, 67)).join('');
  return { h: 155, svg: `<g opacity="${phase}">${boxes}${bags}${singles}</g>` +
    vText(95, 110, T('3 crates of 100', '٣ صناديق من مئة', '3 cajas de 100', '3 caisses de 100'), 'var(--ink)', 18) +
    vText(300, 110, T('4 bags of 10', '٤ أكياس من عشرة', '4 bolsas de 10', '4 sacs de 10'), 'var(--ink)', 18) +
    vText(520, 110, T('7 loose oranges', '٧ برتقالات منفردة', '7 naranjas sueltas', '7 oranges à l’unité'), 'var(--ink)', 18) +
    vText(320, 140, '300 + 40 + 7 = 347', 'var(--primary-text)', 20) };
}

function vMatchstickBundles(P) {
  const gather = vPhase(P, .08, .48), hundred = vPhase(P, .62, .92);
  const stick = (x, y, size = 29) =>
    `<path d="M${x} ${y} v${size}" stroke="#c28a58" stroke-width="3" stroke-linecap="round"/>
     <circle cx="${x}" cy="${y}" r="3" fill="#c03547"/>`;
  const band = (x, y, width, opacity) =>
    `<rect x="${x}" y="${y}" width="${width}" height="6" rx="3" fill="var(--predict-ink)" opacity="${opacity}"/>`;
  const mix = (a, b, progress) => a + (b - a) * progress;
  let svg = vText(320, 25, T('27 matchsticks → 2 tens + 7 ones', '٢٧ عودَ كبريت ← عشرتان + ٧ آحاد', '27 cerillas → 2 decenas + 7 unidades', '27 allumettes → 2 dizaines + 7 unités'), 'var(--ink)', 23);
  for (let i = 0; i < 27; i++) {
    const startX = 220 + (i % 9) * 25 + (i % 3 - 1) * 7;
    const startY = 43 + Math.floor(i / 9) * 28 + (i % 4) * 4;
    const targetX = i < 10 ? 115 + i * 6 : i < 20 ? 263 + (i - 10) * 6 : 411 + (i - 20) * 15;
    svg += stick(mix(startX, targetX, gather), mix(startY, 70, gather));
  }
  svg += band(111, 85, 62, gather) + band(259, 85, 62, gather);
  svg += vText(142, 129, '10', 'var(--ink)', 21, 'middle', `opacity="${gather}"`) +
    vText(290, 129, '10', 'var(--ink)', 21, 'middle', `opacity="${gather}"`) +
    vText(456, 129, '7', 'var(--ink)', 21, 'middle', `opacity="${gather}"`);
  svg += vText(320, 175, T('10 tens → 1 hundred', '١٠ عشرات ← مئة واحدة', '10 decenas → 1 centena', '10 dizaines → 1 centaine'), 'var(--ink)', 23);
  for (let i = 0; i < 10; i++) {
    const x = mix(98 + i * 47, 233 + (i % 5) * 35, hundred);
    const y = mix(193, 188 + Math.floor(i / 5) * 29, hundred);
    for (let j = 0; j < 10; j++) svg += stick(x + j * 3, y, 20);
    svg += band(x - 2, y + 11, 31, 1);
  }
  svg += `<rect x="225" y="181" width="185" height="64" rx="10" fill="none" stroke="var(--predict-ink)" stroke-width="3" opacity="${hundred}"/>`;
  return { h: 258, svg };
}

function vChairArrangements(P) {
  const chair = (x, y, color, opacity) => `<g transform="translate(${x},${y})" opacity="${opacity}" fill="none" stroke="${color}" stroke-width="2.5">
    <path d="M1 2 h15 v8 H1 Z M2 11 h13 v5 H2 Z M3 16 v5 M14 16 v5"/></g>`;
  const array = (left, top, rows, cols, color, delay, gap = 27) => Array.from({ length: rows * cols }, (_, i) => {
    const x = left + (i % cols) * gap, y = top + Math.floor(i / cols) * 24;
    const visible = vPhase(P, delay + i * .014, delay + i * .014 + .16);
    return `<rect x="${x - 2}" y="${y}" width="${gap - 1}" height="24" fill="none" stroke="var(--line)"/>` +
      chair(x, y, color, visible);
  }).join('');
  const one = 'var(--primary-text)', two = 'var(--predict-ink)';
  let svg = vText(320, 24, T('12 chairs: two ways to make several equal rows', '١٢ كرسياً: طريقتان لتكوين عدة صفوف متساوية', '12 sillas: dos formas de hacer varias filas iguales', '12 chaises : deux façons de faire plusieurs rangées égales'), 'var(--ink)', 21);
  svg += array(117, 39, 3, 4, one, 0) + array(365, 48, 2, 6, one, .13) +
    vText(168, 132, '3 × 4 = 12', one, 20) + vText(441, 132, '2 × 6 = 12', one, 20);
  svg += vText(320, 165, T('13 chairs: try two rows, then use one', '١٣ كرسياً: جرّب صفّين ثم استخدم صفاً واحداً', '13 sillas: prueba con dos filas y luego con una', '13 chaises : essayez deux rangées, puis une seule'), 'var(--ink)', 21);
  svg += array(69, 183, 2, 6, two, .3) + chair(241, 194, '#e11d48', vPhase(P, .46, .65)) +
    vText(153, 253, '2 × 6 + 1 = 13', 'var(--ink)', 19) +
    array(318, 194, 1, 13, two, .62, 20) + vText(448, 253, '1 × 13 = 13', two, 19);
  return { h: 272, svg };
}

function vOpeningFlow(b, P) {
  const svg = b.stages.map((stage, i) => {
    const x = 120 + 200 * i;
    return `<g opacity="${vPhase(P, i * .22, i * .22 + .34)}">` +
      `<rect x="${x - 77}" y="36" width="154" height="52" rx="12" fill="var(--soft)" stroke="var(--primary-text)"/>` +
      vText(x, 69, stage, 'var(--ink)', 22) + (i < 2 ? vText(x + 100, 69, '→', 'var(--primary-text)', 22) : '') + '</g>';
  }).join('');
  return { h: 124, svg };
}

function vMetroStations(P) {
  const route = (points, delay) => {
    const curve = points.map(p => p.join(',')).join(' ');
    return `<g opacity="${vPhase(P, delay, delay + .5)}"><polyline points="${curve}" fill="none" stroke="var(--primary-text)" stroke-width="4"/>` +
      points.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="var(--card)" stroke="var(--primary-text)" stroke-width="3"/>` +
        vText(x, y - 14, 'ABCD'[i], 'var(--ink)', 18)).join('') + '</g>';
  };
  return { h: 172, svg: route([[92, 43], [225, 43], [373, 43], [548, 43]], 0) +
    route([[92, 139], [197, 93], [416, 138], [548, 104]], .36) };
}
