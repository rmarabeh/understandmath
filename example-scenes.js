/* Drawings of the everyday situations that open the lessons and their examples.
   A lesson uses one with { "t": "visual", "kind": "scene", "scene": "<name>", "caption": {…} }.
   Each scene gets the animation progress P (0 to 1) and returns { h, svg } on a canvas 640 wide.
   At P = 1 the picture is complete, because readers who turn animations off see only that. */
const vScene = (() => {
  const INK = 'var(--ink)', MUTED = 'var(--muted)', CARD = 'var(--card)', LINE = 'var(--line)', SOFT = 'var(--soft)', MAIN = 'var(--primary-text)';
  const SEA = '#38a3d8', SAND = '#e3c58f', GRASS = '#7fb069', ROAD = '#64748b', WOOD = '#b07b4a', RED = '#e11d48', AMBER = '#f59e0b',
    TEAL = '#0d9488', BLUE = '#2563eb', PURPLE = '#9333ea', GREEN = '#059669', SKY = 'rgba(56,163,216,.16)', GOLD = '#eab308', BREAD = '#d9a05b', SKIN = '#e0ac7e';

  /* ---- words and numbers ---- */
  const say = (en, ar, es, fr) => ({ en, ar, es, fr })[language] ?? en;
  /** Numbers beside an Arabic word use Arabic digits, as in the lesson text. */
  const num = v => language === 'ar' ? String(v).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫').replace(/[ \u00a0]/g, '٬') : String(v);
  const UNITS = { m: 'م', km: 'كم', cm: 'سم', mm: 'مم', h: 'س', min: 'د', kg: 'كغ', g: 'غ', mg: 'ملغ', L: 'ل', GB: 'غيغابايت', MB: 'ميغابايت', 'm²': 'م²', 'm³': 'م³', 'cm³': 'سم³', 'km/h': 'كم/س', 'm/s': 'م/ث', mi: 'ميل' };
  const q = (v, unit) => `${num(v)}\u00a0${language === 'ar' ? UNITS[unit] : unit === 'GB' && language === 'fr' ? 'Go' : unit === 'MB' && language === 'fr' ? 'Mo' : unit}`;
  /** Coloured words lean towards the text colour, which keeps them readable in light and dark mode. */
  const tx = (x, y, s, size = 21, color = INK) => vText(x, y, s, /^#[0-9a-f]{6}$/.test(color) ? `color-mix(in srgb, ${color} 62%, ${INK})` : color, size);

  /* ---- shapes ---- */
  const path = (d, color = INK, width = 3, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const DASH = 'stroke-dasharray="7 7"';
  const fill = (d, color, extra = '') => `<path d="${d}" fill="${color}" ${extra}/>`;
  const box = (x, y, w, h, color, r = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${extra}/>`;
  const frame = (x, y, w, h, stroke = MUTED, r = 0, color = 'none', width = 3) => box(x, y, w, h, color, r, `stroke="${stroke}" stroke-width="${width}"`);
  const dot = (x, y, r, color, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${extra}/>`;
  const oval = (x, y, rx, ry, color, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${extra}/>`;
  const at = (x, y, inner, extra = '', opacity = 1) => `<g transform="translate(${x} ${y}) ${extra}" opacity="${opacity}">${inner}</g>`;
  const times = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const polar = (x, y, r, degrees) => [x + r * Math.cos(degrees * Math.PI / 180), y - r * Math.sin(degrees * Math.PI / 180)];
  /** An arc drawn anticlockwise from one angle to another. */
  const arc = (x, y, r, from, to) => 'M' + Array.from({ length: 41 }, (_, i) => polar(x, y, r, from + (to - from) * i / 40).map(v => v.toFixed(1)).join(' ')).join(' L');
  const arrow = (x1, y1, x2, y2, color = INK, width = 4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), s = 5 + 2 * width;
    const wing = d => `${x2 - s * Math.cos(a + d)} ${y2 - s * Math.sin(a + d)}`;
    return path(`M${x1} ${y1} L${x2} ${y2} M${wing(.5)} L${x2} ${y2} L${wing(-.5)}`, color, width);
  };
  const span = (x1, y1, x2, y2, color = INK, width = 3) => arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, color, width) + arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, color, width);
  const mix = (a, b, p) => a + (b - a) * p;

  /* ---- things (feet, wheels and bases stand on y) ---- */
  const person = (x, y, color = TEAL, s = 1, opacity = 1) => at(x, y, dot(0, -43, 8, SKIN) + fill('M-10 -14 V-24 q0 -9 10 -9 q10 0 10 9 V-14 Z', color) + path('M-4 -14 V0 M4 -14 V0', color, 6), `scale(${s})`, opacity);
  const runner = (x, y, color = RED, s = 1) => at(x, y, dot(9, -46, 8, SKIN) + path('M6 -34 L-2 -17', color, 11) + path('M-1 -15 L10 -11 L7 2 M-2 -15 L-9 -5 L-20 -7', color, 5) + path('M5 -33 L15 -25 L22 -31 M4 -32 L-8 -29 L-13 -20', SKIN, 4), `scale(${s})`);
  const house = (x, y, color = '#e8875b', s = 1) => at(x, y, box(-22, -30, 44, 30, color) + fill('M-29 -29 L0 -54 L29 -29 Z', '#9f3f2f') + box(-6, -18, 12, 18, '#5b3b27') + box(-18, -22, 8, 8, '#fde68a') + box(10, -22, 8, 8, '#fde68a'), `scale(${s})`);
  const tower = (x, y, w, h, color) => box(x, y - h, w, h, color, 2) + times(Math.floor(h / 16), r => times(Math.floor(w / 13), c => box(x + 5 + c * 12, y - h + 7 + r * 15, 6, 7, '#fde68a')));
  const tree = (x, y, s = 1) => at(x, y, box(-4, -18, 8, 18, '#87593a') + dot(0, -32, 18, '#4d9a58') + dot(-11, -24, 11, '#5fae68') + dot(11, -24, 11, '#3f8a4b'), `scale(${s})`);
  const wheel = x => dot(x, -7, 8, '#1f2937') + dot(x, -7, 3, '#cbd5e1');
  const car = (x, y, color = RED, s = 1) => at(x, y, fill('M-36 -9 V-20 q0 -5 7 -6 l10 -2 9 -13 q2 -3 6 -3 h15 q5 0 8 4 l8 12 8 3 q5 2 5 7 v9 Z', color) + fill('M-13 -28 l6 -9 h7 v9 Z M5 -37 h7 l7 9 H5 Z', '#dbeafe') + wheel(-20) + wheel(22), `scale(${s})`);
  const truck = (x, y, s = 1) => at(x, y, box(-34, -38, 40, 30, AMBER, 3) + fill('M8 -8 V-30 h12 l10 12 V-8 Z', BLUE) + fill('M13 -26 h6 l6 8 h-12 Z', '#dbeafe') + wheel(-20) + wheel(18), `scale(${s})`);
  const boat = (x, y, tilt = 0, s = 1) => at(x, y, fill('M-30 -8 H30 L20 8 H-20 Z', '#8a4b2a') + path('M0 -8 V-50', '#5b3b27', 3) + fill('M4 -48 L26 -13 H4 Z', '#f8fafc', 'stroke="#94a3b8"') + fill('M-4 -42 L-20 -13 H-4 Z', RED), `rotate(${tilt}) scale(${s})`);
  const shop = (x, y, color = BLUE, w = 96, name = '') => box(x - w / 2, y - 62, w, 62, '#f3e3cf', 3, `stroke="#a8825c" stroke-width="2"`) + times(6, i => fill(`M${x - w / 2 - 5 + i * (w + 10) / 6} ${y - 76} h${(w + 10) / 6} v16 q${-(w + 10) / 12} 12 ${-(w + 10) / 6} 0 Z`, i % 2 ? '#fff' : color, 'stroke="#64748b" stroke-width=".6"')) +
    box(x + w / 2 - 32, y - 42, 21, 42, '#8a5a3b') + box(x - w / 2 + 9, y - 42, w - 50, 27, '#bfe3f5', 2, 'stroke="#64748b"') + (name ? tx(x, y - 84, name, 21) : '');
  const phone = (x, y, w, h, inner = '') => box(x, y, w, h, '#1f2937', 12) + box(x + 6, y + 12, w - 12, h - 24, CARD, 4, `stroke="${LINE}"`) + inner;
  const coin = (x, y, r = 12, label = '') => dot(x, y, r, GOLD, 'stroke="#a16207" stroke-width="2"') + (label ? `<text x="${x}" y="${y + r * .38}" font-size="${r * 1.05}" text-anchor="middle" font-weight="bold" fill="#5b3a04">${label}</text>` : '');
  /** A pile of flat coins. The last one can be cut to show part of a coin. */
  const pile = (x, y, n, color = GOLD, step = 9, w = 44) => times(Math.ceil(n - 1e-9), i => { const part = Math.min(1, n - i); return box(x - w / 2, y - i * step - step * part, w, Math.max(1, step * part - 1), color, 3, 'stroke="#7c5a0a" stroke-width="1"'); });
  const note = (x, y, value) => box(x, y, 74, 38, '#86b98a', 4, 'stroke="#2f6b3a" stroke-width="2"') + `<text x="${x + 37}" y="${y + 26}" font-size="21" text-anchor="middle" font-weight="bold" fill="#173d20">${value}</text>`;
  const sun = (x, y, r = 14) => times(8, i => path(`M${polar(x, y, r + 5, i * 45)} L${polar(x, y, r + 11, i * 45)}`, AMBER, 3)) + dot(x, y, r, AMBER);
  const moon = (x, y, r = 14) => fill(`M${x} ${y - r} a${r} ${r} 0 1 0 ${r} ${r * 1.3} a${r * 1.1} ${r * 1.1} 0 0 1 ${-r} ${-r * 1.3} Z`, '#fde68a', 'stroke="#ca8a04"');
  const paper = (x, y, w, h, extra = '') => box(x, y, w, h, '#fffdf5', 5, `stroke="#94a3b8" stroke-width="2" ${extra}`);
  /** Dark writing on objects that stay light in dark mode. */
  const ink = (x, y, s, size = 21, color = '#17213d') => vText(x, y, s, color, size);
  const fish = (x, y, color = '#f97316', flip = 1) => at(x, y, oval(0, 0, 11, 6, color) + fill('M-9 0 l-9 -6 v12 Z', color) + dot(6, -1.5, 1.4, '#111'), `scale(${flip} 1)`);
  const cloud = (x, y, s = 1) => at(x, y, dot(-14, 0, 10, '#cbd5e1') + dot(0, -6, 13, '#cbd5e1') + dot(14, 0, 10, '#cbd5e1') + box(-14, -2, 28, 12, '#cbd5e1', 5), `scale(${s})`);
  const plane = (x, y, angle = 0, s = 1) => at(x, y, fill('M0 -30 q5 6 5 16 L30 6 v7 L5 6 L4 20 L12 27 v5 L0 28 L-12 32 v-5 L-4 20 L-5 6 L-30 13 V6 L-5 -14 q0 -10 5 -16 Z', '#6366f1', 'stroke="#312e81" stroke-width="1.5"'), `rotate(${angle}) scale(${s})`);
  /** A person seen from above, looking towards `angle` (0 is right, anticlockwise). */
  const fromAbove = (x, y, angle, color = TEAL, s = 1) => at(x, y, oval(0, 0, 9, 20, color) + dot(2, 0, 10, '#6b4226') + fill('M10 -5 L17 0 L10 5 Z', SKIN), `rotate(${-angle}) scale(${s})`);
  const thermometer = (x, top, bottom, y0, perDegree, t, color) => box(x - 9, top, 18, bottom - top, CARD, 9, `stroke="${MUTED}" stroke-width="2"`) + box(x - 4, y0 - t * perDegree, 8, bottom - (y0 - t * perDegree), color, 3) + dot(x, bottom + 4, 14, color, `stroke="${MUTED}" stroke-width="2"`);
  const basketball = (x, y, r = 12) => dot(x, y, r, '#ea7a2f', 'stroke="#7c2d12" stroke-width="2"') + path(`M${x - r} ${y} H${x + r} M${x} ${y - r} V${y + r}`, '#7c2d12', 1.5);
  const tile = (x, y, size, extra = '') => at(x, y, box(-size / 2, -size / 2, size, size, '#fde9c9', 4, 'stroke="#92400e" stroke-width="2"') + fill(`M${-size * .32} ${size * .34} V${-size * .34} H${size * .3} L${size * .1} ${-size * .12} H${-size * .08} V${size * .34} Z`, TEAL) + dot(size * .2, size * .18, size * .1, RED), extra);

  const scenes = {
    /* ---- numbers and measurement ---- */
    'night-thermometers': P => {
      const y0 = 146, per = 11, sky = ['rgba(245,158,11,.25)', 'rgba(147,51,234,.22)', 'rgba(37,99,235,.30)'];
      const cards = [[6, '6 °C', say('6 p.m.', '٦ مساءً', '6 p. m.', '18 h')], [0, '0 °C', say('10 p.m.', '١٠ مساءً', '10 p. m.', '22 h')], [-3, '−3 °C', say('Midnight', 'منتصف الليل', 'Medianoche', 'Minuit')]];
      return { h: 252, svg: cards.map(([t, label, time], i) => {
        const x = 16 + i * 206, now = mix(6, t, vPhase(P, .1, .9)), color = now > 0 ? RED : BLUE;
        return box(x, 8, 196, 204, sky[i], 12) + (i ? moon(x + 154, 44, 14) + (i > 1 ? [[118, 30], [172, 80], [112, 76]].map(([a, b]) => dot(x + a, b, 2, '#ca8a04')).join('') : '') : sun(x + 152, 48, 15)) +
          fill(`M${x} 200 V186 q40 -26 90 -6 q50 20 106 -10 V200 q0 12 -12 12 H${x + 12} q-12 0 -12 -12 Z`, SAND) +
          thermometer(x + 44, 62, 184, y0, per, now, color) + path(`M${x + 24} ${y0} H${x + 100}`, INK, 2, DASH) + tx(x + 112, y0 + 7, '0', 20) + tx(x + 136, 118, label, 25, t > 0 ? RED : MAIN) + tx(x + 98, 240, time, 21);
      }).join('') };
    },
    'block-digits': () => {
      const cube = (x, y, s, c) => box(x, y, s, s, c, 2, 'stroke="#fff" stroke-width="1.2"') + fill(`M${x} ${y} l8 -8 h${s} l-8 8 Z`, c, 'stroke="#fff" stroke-width="1.2" fill-opacity=".75"') + fill(`M${x + s} ${y} l8 -8 v${s} l-8 8 Z`, c, 'stroke="#fff" stroke-width="1.2" fill-opacity=".55"');
      const lines = (x, y, s) => path(times(4, i => `M${x + (i + 1) * s / 5} ${y} v${s} M${x} ${y + (i + 1) * s / 5} h${s} `), '#fff', .8);
      return { h: 186, svg: times(5, i => cube(16 + i % 3 * 62, 24 + Math.floor(i / 3) * 62, 46, '#6366f1') + lines(16 + i % 3 * 62, 24 + Math.floor(i / 3) * 62, 46)) +
        times(2, i => box(228 + i * 62, 46, 52, 52, TEAL, 2) + lines(228 + i * 62, 46, 52)) + frame(388, 34, 78, 84, MUTED, 8, 'none', 2).replace('/>', ` ${DASH}/>`) + tx(427, 86, '0', 28, MUTED) +
        times(8, i => box(506 + i % 4 * 30, 52 + Math.floor(i / 4) * 32, 18, 18, AMBER, 2)) + ['5 × 1000', '2 × 100', '0 × 10', '8 × 1'].map((s, i) => tx([108, 284, 427, 560][i], 172, s, 22)).join('') };
    },
    'race-units': P => {
      const x = k => 60 + k * 104, run = x(5 * vPhase(P, 0, .9));
      const row = (y, label, color) => path(`M60 ${y} H580 M60 ${y - 8} v16 M580 ${y - 8} v16`, color, 3) + box(236, y - 17, 168, 34, CARD) + tx(320, y + 8, label, 23, color);
      return { h: 254, svg: box(20, 98, 600, 34, '#c2643f', 4) + path('M30 115 H610', '#fff', 2, 'stroke-dasharray="16 12"') + times(6, k => path(`M${x(k)} 98 V62`, MUTED, 3) + fill(`M${x(k)} 62 l22 8 -22 8 Z`, k === 5 ? GREEN : AMBER) + tx(x(k), 52, k, 20)) +
        runner(run, 126, BLUE, 1) + row(164, q(5, 'km'), BLUE) + row(200, q(5000, 'm'), TEAL) + row(236, language === 'ar' ? '≈ ' + q(3.1, 'mi') : '≈ 3.1 mi', PURPLE) };
    },
    'kitchen-measures': P => {
      const p = vPhase(P, .1, .9);
      return { h: 230, svg: fill('M58 64 q-14 44 -6 74 h100 q8 -30 -6 -74 Z', '#f5ead6', 'stroke="#a8825c" stroke-width="2.5"') + path('M56 62 q46 14 92 0', '#a8825c', 5) + times(5, i => oval(78 + i * 13, 104 + i % 2 * 9, 6, 2.6, '#c9b48c')) +
        fill('M34 144 h136 l14 50 H20 Z', ROAD) + path('M26 140 H178', INK, 5) + dot(102, 170, 20, CARD) + path(`M102 170 L${polar(102, 170, 15, 210 - 150 * p)}`, RED, 3) + tx(102, 218, q(2.5, 'kg'), 23) +
        fill('M290 38 h28 v24 q20 12 20 34 v98 h-68 v-98 q0 -22 20 -34 Z', 'rgba(56,163,216,.2)', `stroke="${MUTED}" stroke-width="2.5"`) + fill(`M272 192 V${mix(192, 92, p)} H336 V192 Z`, '#f59e0b', 'fill-opacity=".85"') + box(287, 26, 34, 13, RED, 3) +
        [1, 2, 3].map(i => path(`M272 ${192 - i * 33} h14`, INK, 2)).join('') + tx(304, 218, q(1.5, 'L'), 23) +
        path(`M400 96 q20 -22 40 0 t40 0 t40 0 t40 0 t40 0`, '#db2777', 13, `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - p}"`) + box(396, 142, 208, 26, '#f6d98b', 3, 'stroke="#a16207" stroke-width="2"') + path(times(13, i => `M${400 + i * 16.6} 142 v${i % 4 ? 8 : 15} `), '#713f12', 2) + tx(500, 218, q(3, 'm'), 23) };
    },
    'hotel-notes': P => {
      const change = i => vPhase(P, .15 + i * .22, .4 + i * .22);
      return { h: 226, svg: tower(24, 192, 104, 150, '#8b7fd1') + box(24, 26, 104, 18, '#4c3fa0', 3) + '<text x="76" y="40" font-size="13" text-anchor="middle" font-weight="bold" fill="#fff" style="font-size:13px">HOTEL</text>' + box(64, 160, 24, 32, '#5b3b27') + moon(160, 40, 13) + path('M10 192 H180', MUTED, 3) + tx(92, 218, '150 USD', 22) +
        times(3, i => note(214, 22 + i * 60, '50') + arrow(302, 41 + i * 60, 350, 41 + i * 60, MAIN) + at(0, 0, box(368, 20 + i * 60, 104, 42, '#d6a35c', 5, 'stroke="#7c4a12" stroke-width="2"') + ink(420, 49 + i * 60, '182', 23, '#4a2a06'), '', change(i))) +
        path('M490 20 q14 0 14 16 V86 q0 16 14 16 q-14 0 -14 16 V166 q0 16 -14 16', MUTED, 3) + tx(574, 98, '546', 30, MAIN) + tx(574, 126, 'QAR', 21) + tx(326, 218, '1 USD = 3.64 QAR', 21) };
    },
    'phone-storage': P => {
      const film = vPhase(P, .1, .6), photo = vPhase(P, .6, 1);
      return { h: 232, svg: phone(20, 14, 372, 184) + times(32, i => { const x = 34 + i % 8 * 43.5, y = 34 + Math.floor(i / 8) * 36.5; return frame(x, y, 39, 32, LINE, 4, i ? 'none' : PURPLE, 2) + (i ? '' : `<g opacity="${film}">` + fill(`M${x + 14} ${y + 8} l13 8 -13 8 Z`, '#fff') + '</g>'); }) + tx(206, 224, q(128, 'GB'), 24) +
        at(0, 0, box(440, 26, 92, 58, PURPLE, 6) + times(5, i => box(446 + i * 17, 30, 10, 7, '#fff', 1) + box(446 + i * 17, 73, 10, 7, '#fff', 1)) + fill('M478 44 l20 11 -20 11 Z', '#fff') + tx(582, 62, q(4, 'GB'), 21), '', film) +
        at(0, 0, paper(446, 118, 80, 58) + box(451, 123, 70, 48, '#bfe3f5') + dot(504, 137, 7, AMBER) + fill('M451 171 L474 142 L490 160 L500 150 L521 171 Z', '#4d9a58') + tx(582, 154, q(3, 'MB'), 21), '', photo) +
        tx(486, 106, say('one film', 'فيلم واحد', 'una película', 'un film'), 20) + tx(486, 200, say('one photo', 'صورة واحدة', 'una foto', 'une photo'), 20) };
    },
    'drive-hours': P => {
      const x = k => 40 + k * 2.3, far = 200 * vPhase(P, 0, .95);
      return { h: 210, svg: box(0, 76, 640, 40, GRASS) + tree(84, 78) + tree(318, 78, .9) + tree(566, 78) + box(0, 104, 640, 48, ROAD) + path('M8 128 H632', '#fff', 3, 'stroke-dasharray="22 16"') +
        [[0, 80, q(1, 'h')], [80, 160, q(1, 'h')], [160, 200, q('½', 'h')]].map(([a, b, s]) => `<g opacity="${far >= a ? 1 : .2}">` + path(`M${x(a) + 3} 58 Q${(x(a) + x(b)) / 2} 14 ${x(b) - 3} 58`, AMBER, 4) + '</g>' + tx((x(a) + x(b)) / 2, 26, s, 22)).join('') +
        [0, 80, 160, 200].map(k => path(`M${x(k)} 152 v14`, INK, 4) + tx(x(k), 190, k, 22)).join('') + tx(x(200) + 66, 190, language === 'ar' ? 'كم' : 'km', 21) + car(x(far), 138, RED, 1.05) };
    },
    'gift-bags': P => ({ h: 236, svg: times(12, i => {
      const x = 14 + i % 6 * 103, y = 20 + Math.floor(i / 6) * 112, p = vPhase(P, i * .05, i * .05 + .4);
      return path(`M${x + 34} ${y + 24} q0 -20 14 -20 t14 20`, '#9d174d', 3) + `<g opacity="${p}">` + times(7, k => fill(`M${x + 12 + k * 11} ${y + 40} v${-20 + (k % 2) * 4} l3.5 -7 3.5 7 v24 Z`, ['#f59e0b', '#2563eb', '#059669'][k % 3])) + '</g>' +
        fill(`M${x + 4} ${y + 30} h88 l-5 66 h-78 Z`, '#f9a8d4', 'stroke="#9d174d" stroke-width="2" fill-opacity=".92"') + `<g opacity="${p}">` + times(3, k => box(x + 22 + k * 19, y + 72, 15, 11, '#fff', 2, 'stroke="#64748b" stroke-width="1.5"') + box(x + 22 + k * 19, y + 72, 6, 11, BLUE, 2)) + '</g>' + ink(x + 48, y + 60, '7 + 3', 21, '#500724');
    }) }),
    /* ---- algebra ---- */
    'lift-floors': P => {
      const p = vPhase(P, .05, .95), y = f => 156 - f * 38;
      const cab = (x, f, color) => box(x, y(f) - 34, 32, 32, color, 3) + path(`M${x + 16} ${y(f) - 34} v32`, '#fff', 2);
      return { h: 290, svg: box(0, 158, 640, 130, '#b58a5f', 0, 'fill-opacity=".45"') + tree(66, 158, 1.1) + sun(580, 42) + [3, 2, 1, 0, -1, -2, -3].map(f => box(186, y(f) - 37, 268, 37, f < 0 ? '#94a3b8' : '#f3e3cf', 0, 'stroke="#64748b" stroke-width="2"') + tx(160, y(f) - 11, f < 0 ? '−' + -f : f, 22)).join('') +
        '<g font-size="25" text-anchor="middle"><text x="232" y="33">☕</text></g>' + box(202, y(3) - 7, 60, 5, WOOD) + car(236, y(-3) - 2, BLUE, .72) + person(236, y(0) - 1, TEAL, .66) + box(326, y(3) - 37, 38, 266, '#475569') + (p < 1 ? cab(329, 0, '#e2e8f0') : '') + cab(329, 3 * p, TEAL) + cab(329, -3 * p, RED) +
        span(480, y(0) - 18, 480, y(3) - 18, TEAL) + span(480, y(0) - 18, 480, y(-3) - 18, RED) + tx(560, 88, say('3 floors', '٣ طوابق', '3 pisos', '3 étages'), 22, TEAL) + tx(560, 206, say('3 floors', '٣ طوابق', '3 pisos', '3 étages'), 22, RED) };
    },
    'bus-stop': P => {
      const x = k => 80 + (k + 3) * 48, p = vPhase(P, .1, .95);
      return { h: 198, svg: box(0, 96, 640, 42, ROAD) + path('M0 117 H640', '#fff', 3, 'stroke-dasharray="20 14"') + path(`M${x(2)} 96 V34`, INK, 4) + box(x(2) - 20, 18, 40, 32, BLUE, 6) + '<text x="320" y="42" font-size="22" text-anchor="middle">🚌</text>' +
        person(x(2 - 3 * p), 100, GREEN) + person(x(2 + 3 * p), 100, GREEN) + [[-1, 2], [2, 5]].map(([a, b]) => span(x(a) + 14, 78, x(b) - 14, 78, AMBER) + tx((x(a) + x(b)) / 2, 66, q(3, 'km'), 22)).join('') +
        times(9, i => path(`M${x(i - 3)} 138 v10`, INK, 3) + tx(x(i - 3), 176, i < 3 ? '−' + (3 - i) : i - 3, [2, 5, 8].includes(i) ? 25 : 20, [2, 8].includes(i) ? GREEN : i === 5 ? MAIN : MUTED)) };
    },
    'bolt-gauge': P => {
      const x = v => 330 + (v - 49.8) * 500, end = x(mix(49.6, 50.1, vPhase(P, 0, .9)));
      return { h: 208, svg: box(x(49.8), 18, 200, 136, GREEN, 0, 'fill-opacity=".2"') + fill('M30 52 l22 -14 h28 v88 h-28 l-22 -14 Z', '#64748b') + box(80, 64, end - 80, 36, '#94a3b8', 3) + path(times(Math.floor((end - 200) / 15), i => `M${200 + i * 15} 64 l8 36 `), '#475569', 2.5) +
        [[49.8, GREEN], [50, MAIN], [50.2, GREEN]].map(([v, c]) => path(`M${x(v)} 18 V154`, c, 3, v === 50 ? DASH : '') + tx(x(v), 180, v.toFixed(v === 50 ? 0 : 1), 22, c)).join('') + tx(430, 202, language === 'ar' ? 'مم' : 'mm', 20, MUTED) +
        tx(430, 44, '✓', 26, GREEN) + tx(280, 44, '✗', 26, RED) + tx(582, 44, '✗', 26, RED) };
    },
    'data-plan': P => {
      const w = 26, x = 60, used = 6, hours = 9 * vPhase(P, .05, .95);
      const video = i => { const a = x + (used + i * 1.5) * w; return box(a + 1, 72, 1.5 * w - 2, 74, TEAL, 5) + fill(`M${a + 14} 98 l13 11 -13 11 Z`, '#fff'); };
      return { h: 216, svg: box(30, 32, 580, 154, '#1f2937', 20) + box(46, 46, 548, 126, CARD, 8) + box(x, 72, used * w - 2, 74, '#94a3b8', 5) + ink(x + 3 * w, 116, q(6, 'GB'), 22) + times(Math.floor(hours + 1e-9), video) + frame(x, 72, 20 * w, 74, MUTED, 6) +
        tx(x + 3 * w, 66, say('used', 'مستخدَم', 'usado', 'utilisé'), 20, MUTED) + tx(x + 13 * w, 66, say('one hour each: ', 'كل ساعة: ', 'cada hora: ', 'chaque heure : ') + q(1.5, 'GB'), 20, TEAL) + tx(320, 210, q(20, 'GB'), 24) };
    },
    'garden-of-forty': () => {
      const S = 15;
      const plot = (x, w, l, ok) => box(x, 150 - w * S, l * S, w * S, GRASS, 0, `stroke="${ok ? GREEN : '#87593a'}" stroke-width="4"`) + times(w * l, i => dot(x + S * (i % l + .5), 150 - S * (Math.floor(i / l) + .5), 3.2, ok ? RED : '#4d7c3a')) +
        tx(x + l * S / 2, 178, `${w} × ${l} = ${w * l}`, 22, ok ? GREEN : INK) + (ok ? tx(x + l * S + 24, 118, '✓', 28, GREEN) : '');
      return { h: 190, svg: box(0, 150, 640, 4, GRASS) + plot(50, 3, 6) + plot(236, 4, 7) + plot(434, 5, 8, true) };
    },
    'phone-bills': P => {
      const S = 2, base = 206, group = (i, minutes, a, b) => {
        const cx = 114 + i * 206, bill = (x, v, color) => { const h = v * S * vPhase(P, i * .15, i * .15 + .5); return box(x - 34, base - h, 68, h, '#fffdf5', 0, `stroke="${color}" stroke-width="3"`) + path(times(Math.floor(h / 14), k => `M${x - 24} ${base - 8 - k * 14} h${k % 2 ? 48 : 34} `), '#cbd5e1', 2) + ink(x, base - h + 25, v, 22); };
        return bill(cx - 40, a, BLUE) + bill(cx + 40, b, AMBER) + tx(cx, base + 28, q(minutes, 'min'), 22) + (a === b ? tx(cx, 112, '=', 34, GREEN) : tx(a < b ? cx - 40 : cx + 40, base - Math.min(a, b) * S - 7, '✓', 24, GREEN));
      };
      return { h: 244, svg: box(30, 8, 22, 34, '#1f2937', 4) + box(33, 13, 16, 22, BLUE, 1) + tx(108, 33, say('Plan A', 'الباقة أ', 'Plan A', 'Forfait A'), 21, INK) + box(180, 8, 22, 34, '#1f2937', 4) + box(183, 13, 16, 22, AMBER, 1) + tx(258, 33, say('Plan B', 'الباقة ب', 'Plan B', 'Forfait B'), 21, INK) +
        path(`M16 ${base} H624`, MUTED, 3) + group(0, 50, 27.5, 20) + group(1, 100, 40, 40) + group(2, 150, 52.5, 60) };
    },
    'weekend-hours': P => {
      const S = 60, x0 = 70, row = (y, build, paint, ok) => {
        const shown = (build + paint) * vPhase(P, ok ? 0 : .4, ok ? .5 : 1);
        return times(6, i => frame(x0 + i * S, y, S, 52, MUTED, 0, SOFT, 1.5)) + times(build + paint, i => i < shown - 1e-9 ? box(x0 + i * S + 3, y + 3, S - 6, 46, i < build ? '#c98b4e' : '#a78bfa', 6) + `<text x="${x0 + i * S + S / 2}" y="${y + 35}" font-size="26" text-anchor="middle">${i < build ? '🔨' : '🖌️'}</text>` : '') + tx(596, y + 38, ok ? '✓' : '✗', 32, ok ? GREEN : RED);
      };
      return { h: 208, svg: path(`M${x0 + 6 * S} 14 V160`, RED, 4) + row(24, 2, 1, true) + row(92, 4, 4, false) + times(9, i => tx(x0 + i * S, 176, i, 20, i > 6 ? RED : MUTED)) + tx(x0 + 3 * S, 200, say('6 hours available', '٦ ساعات متاحة', '6 horas disponibles', '6 heures disponibles'), 21) };
    },
    /* ---- situations added for clearer openings ---- */
    'garden-parts': P => {
      const S = 40, x0 = 92, y0 = 44, X = 4 * S, W = 3 * S, H = 2 * S, show = i => vPhase(P, i * .22, i * .22 + .3);
      const soil = (x, y, w, h) => box(x, y, w, h, '#b58a5f');
      const label = (x, y, s) => box(x - 27, y - 24, 54, 34, '#fffdf5', 8, 'stroke="#64748b" stroke-width="1.5"') + ink(x, y + 1, s, 25);
      const flower = (x, y, c) => path(`M${x} ${y} v11`, '#2f6b3a', 2.5) + times(5, k => dot(...polar(x, y - 2, 4.5, 90 + k * 72), 3.4, c)) + dot(x, y - 2, 2.6, '#fde68a');
      const row = (i, s, color) => box(462, 58 + i * 46, 26, 26, color, 4, 'stroke="#475569" stroke-width="1.5"') + tx(544, 79 + i * 46, s, 26);
      return { h: 300, svg:
        box(x0, y0, X, X, GRASS) + tree(x0 + 34, y0 + 62, 1.05) + tree(x0 + 128, y0 + 150, 1.05) + person(x0 + 42, y0 + 146, BLUE, .9) + label(x0 + 102, y0 + 66, 'x²') +
        at(0, 0, soil(x0 + X, y0, W, X) + times(20, i => flower(x0 + X + 15 + i % 4 * 30, y0 + 16 + Math.floor(i / 4) * 32, i % 2 ? RED : PURPLE)) + label(x0 + X + W / 2, y0 + X / 2 + 8, '3x'), '', show(0)) +
        at(0, 0, soil(x0, y0 + X, X, H) + times(15, i => { const a = x0 + 18 + i % 5 * 31, b = y0 + X + 20 + Math.floor(i / 5) * 25; return dot(a, b, 9, '#4d9a58') + dot(a, b, 4, '#a7d99b'); }) + label(x0 + X / 2, y0 + X + H / 2 + 8, '2x'), '', show(1)) +
        at(0, 0, box(x0 + X, y0 + X, W, H, '#d6d3c4') + oval(x0 + X + W / 2, y0 + X + H / 2, 50, 30, SEA) + fish(x0 + X + 44, y0 + X + 62) + fish(x0 + X + 76, y0 + X + 17, '#f97316', -1) + label(x0 + X + W / 2, y0 + X + H / 2 + 8, '6'), '', show(2)) +
        path(`M${x0 + X} ${y0} V${y0 + X + H} M${x0} ${y0 + X} H${x0 + X + W}`, '#5b3b27', 4) + frame(x0, y0, X + W, X + H, '#5b3b27', 0, 'none', 4) +
        tx(x0 + X / 2, 32, 'x', 27, BLUE) + tx(x0 + X + W / 2, 32, q(3, 'm'), 24, RED) + tx(62, y0 + X / 2 + 8, 'x', 27, BLUE) + tx(56, y0 + X + H / 2 + 8, q(2, 'm'), 24, RED) +
        row(0, 'x²', GRASS) + tx(434, 126, '+', 26) + row(1, '3x', PURPLE) + tx(434, 172, '+', 26) + row(2, '2x', '#4d9a58') + tx(434, 218, '+', 26) + row(3, '6', SEA) + path('M424 238 H616', MUTED, 3) + tx(522, 272, 'x² + 5x + 6', 27, MAIN) };
    },
    'box-steps': P => {
      const rtl = language === 'ar', edge = 'stroke="#7c4a12" stroke-width="2.5" stroke-linejoin="round"', C = '#e0b07a', cm = v => q(v, 'cm');
      const px = i => (i % 2 === (rtl ? 0 : 1) ? 320 : 0), py = i => i > 1 ? 224 : 0;
      const panel = (i, name, inner) => at(px(i), py(i), frame(6, 6, 308, 212, LINE, 14, 'none', 2) + dot(rtl ? 288 : 32, 32, 17, MAIN) + `<text x="${rtl ? 288 : 32}" y="39" font-size="21" font-weight="bold" text-anchor="middle" fill="${CARD}">${num(i + 1)}</text>` + tx(160, 38, name, 22) + inner);
      const s = 7, a = 90, b = 54, L = 20 * s, c = 3 * s;
      const corners = draw => [[a, b], [a + L - c, b], [a, b + L - c], [a + L - c, b + L - c]].map(draw).join('');
      const cross = `M${a + c} ${b} h${14 * s} v${c} h${c} v${14 * s} h${-c} v${c} h${-14 * s} v${-c} h${-c} v${-14 * s} h${c} Z`;
      const tray = (cx, cy, k, deg) => {
        const o = 3 * Math.cos(deg * Math.PI / 180), z = 3 * Math.sin(deg * Math.PI / 180), at3 = (u, v, h) => `${(cx + (u - v) * .87 * k).toFixed(1)} ${(cy + (u + v) * .42 * k - h * k).toFixed(1)}`;
        const quad = (color, ...p) => fill('M' + p.map(v => at3(...v)).join(' L') + ' Z', color, edge);
        return quad('#c08a55', [-7, -7, 0], [-7, 7, 0], [-7 - o, 7, z], [-7 - o, -7, z]) + quad('#cf9b63', [-7, -7, 0], [7, -7, 0], [7, -7 - o, z], [-7, -7 - o, z]) + quad(C, [-7, -7, 0], [7, -7, 0], [7, 7, 0], [-7, 7, 0]) +
          quad('#d9a56c', [7, -7, 0], [7, 7, 0], [7 + o, 7, z], [7 + o, -7, z]) + quad('#eabf8d', [-7, 7, 0], [7, 7, 0], [7, 7 + o, z], [-7, 7 + o, z]);
      };
      const half = 38 * vPhase(P, .1, .6), full = mix(50, 90, vPhase(P, .5, .95));
      return { h: 446, svg:
        panel(0, say('The sheet', 'الورقة', 'La hoja', 'La feuille'), box(a, b, L, L, C, 0, edge) + corners(([x, y]) => box(x, y, c, c, '#fecdd3', 0, `stroke="${RED}" stroke-width="2.5" stroke-dasharray="5 4"`) + ink(x + c / 2, y + 17, num(3), 20, '#9f1239')) + ink(a + L / 2, b + L / 2 + 8, `${num(20)} × ${num(20)}`, 23, '#4a2a06') + '') +
        panel(1, say('Cut the corners', 'قصّ الزوايا', 'Corta las esquinas', 'Couper les coins'), fill(cross, C, edge) + path(`M${a + c} ${b + c} h${14 * s} v${14 * s} h${-14 * s} Z`, '#7c4a12', 2.5, DASH) + span(a + c + 6, b + L / 2 + 16, a + L - c - 6, b + L / 2 + 16, '#7c4a12') + ink(a + L / 2, b + L / 2 + 4, cm(14), 22, '#4a2a06') + [[34, 62], [262, 62], [34, 176], [262, 176]].map(([x, y]) => box(x, y, c, c, '#fecdd3', 0, `stroke="${RED}" stroke-width="2"`)).join('')) +
        panel(2, say('Fold up the sides', 'اطوِ الجوانب إلى أعلى', 'Dobla los lados', 'Relever les côtés'), tray(160, 138, 7.6, half) + path('M40 176 q-16 -26 -4 -52', RED, 4) + path('M27 134 L36 122 L46 133', RED, 4) + path('M280 176 q16 -26 4 -52', RED, 4) + path('M274 133 L284 122 L293 134', RED, 4)) +
        panel(3, say('The open box', 'الصندوق المفتوح', 'La caja abierta', 'La boîte ouverte'), tray(146, 126, 8.4, full) + tx(66, 194, cm(14), 22) + tx(224, 194, cm(14), 22) + span(260, 102, 260, 128, RED) + tx(284, 84, cm(3), 22, RED)) };
    },
    'shopping-estimate': P => {
      const items = [
        x => box(x - 30, 26, 60, 76, BLUE, 5) + box(x - 30, 26, 11, 76, '#1e3a8a', 4) + box(x - 10, 42, 30, 20, '#fff', 3),
        x => dot(x, 64, 38, '#f8fafc', 'stroke="#334155" stroke-width="2.5"') + fill('M' + times(5, k => polar(x, 64, 14, 90 + k * 72).join(' ') + ' ') + 'Z', '#334155') + times(5, k => path(`M${polar(x, 64, 14, 90 + k * 72)} L${polar(x, 64, 37, 90 + k * 72)}`, '#334155', 2.5)),
        x => path(`M${x - 16} 40 q0 -22 16 -22 t16 22`, '#7f1d1d', 5) + box(x - 36, 36, 72, 66, RED, 14) + box(x - 24, 66, 48, 28, '#fb7185', 6) + path(`M${x - 24} 74 h48`, '#7f1d1d', 2)];
      return { h: 232, svg: [[19, 20], [31, 30], [48, 50]].map(([v, r], i) => {
        const x = 72 + i * 138, p = vPhase(P, i * .2, i * .2 + .4);
        return items[i](x) + box(x - 28, 110, 56, 32, '#fffdf5', 6, 'stroke="#94a3b8" stroke-width="2"') + ink(x, 134, v, 23) + arrow(x, 150, x, 174, MAIN) + tx(x, 208, r, 29, MAIN) + (i ? tx(x - 69, 208, '+', 27) + tx(x - 69, 134, '+', 25) : '');
      }).join('') + tx(434, 134, '= 98', 25) + tx(434, 208, '= 100', 27, MAIN) + at(0, 0, box(506, 100, 118, 58, '#86b98a', 6, 'stroke="#2f6b3a" stroke-width="2.5"') + dot(565, 129, 21, '#b8dcb9') + ink(565, 138, '100', 25, '#173d20')) + tx(565, 90, say('You have', 'معك', 'Tienes', 'Vous avez'), 21) + tx(565, 190, '✓', 28, GREEN) };
    },
    'mark-bonus': P => {
      const rtl = language === 'ar';
      return { h: 238, svg: [4, 3, 2, 1].map((m, i) => {
        const x = 10 + (rtl ? 3 - i : i) * 158, add = 4 - m, p = vPhase(P, .1 + i * .15, .4 + i * .15);
        return paper(x, 8, 146, 178) + dot(x + 73, 52, 32, 'none', `stroke="${RED}" stroke-width="4"`) + ink(x + 73, 61, `${m}/5`, 26, RED) + path(`M${x + 20} 96 h106`, '#cbd5e1', 3) +
          times(5, k => { const cx = x + 21 + k * 26; return dot(cx, 118, 10, k < m ? BLUE : '#fff', `stroke="${k < m ? BLUE : '#94a3b8'}" stroke-width="2"`) + (k >= m && k < 4 ? dot(cx, 118, 10, AMBER, `opacity="${p}"`) : ''); }) +
          ink(x + 73, 164, `+${add}`, 28, add ? '#b45309' : '#475569') + tx(x + 73, 220, `${m} + ${add} = 4`, 23, MAIN);
      }).join('') };
    },
    'car-rental': P => {
      const row = (y, days, price, color, start) => car(52, y + 50, color, 1.1) + times(days, i => at(0, 0, box(106 + i * 58, y, 52, 56, '#fffdf5', 6, `stroke="${color}" stroke-width="2.5"`) + box(106 + i * 58, y, 52, 17, color, 5) + ink(132 + i * 58, y + 44, price, 23), '', vPhase(P, start + i * .06, start + i * .06 + .12))) + tx(580, y + 39, `= ${days * price}`, 26, color);
      const label = (y, s) => tx(309, y, s, 21);
      return { h: 220, svg: label(26, say('6 days', '٦ أيام', '6 días', '6 jours')) + row(36, 6, 60, PURPLE, 0) + label(134, say('7 days', '٧ أيام', '7 días', '7 jours')) + row(144, 7, 50, TEAL, .4) + tx(580, 144, '✓', 27, GREEN) };
    },
    'sliding-ladder': P => {
      const S = 52, x0 = 150, g = 258, foot = 3 + vPhase(P, .1, .9), top = Math.sqrt(25 - foot * foot);
      const ladder = (f, t, opacity) => { const [x1, y1, x2, y2] = [x0 + f * S, g, x0, g - t * S], len = 5 * S, nx = (y1 - y2) / len * 9, ny = (x1 - x2) / len * 9;
        return `<g opacity="${opacity}">` + path(`M${x1 - nx} ${y1 - ny} L${x2 - nx} ${y2 - ny} M${x1 + nx} ${y1 + ny} L${x2 + nx} ${y2 + ny} ` + times(9, i => { const k = (i + 1) / 10, a = mix(x1, x2, k), b = mix(y1, y2, k); return `M${a - nx} ${b - ny} L${a + nx} ${b + ny} `; }), WOOD, 5) + '</g>'; };
      return { h: 314, svg: box(104, 14, 46, g - 14, '#c9826a') + path(times(11, i => `M104 ${34 + i * 21} h46 M${i % 2 ? 119 : 135} ${34 + i * 21} v21 `), '#f3d9cd', 2) + box(20, g, 600, 8, GRASS) +
        ladder(foot, top, .38) + ladder(3, 4, 1) + tx(268, 128, q(5, 'm'), 24) + span(82, g - 4 * S, 82, g - 2, BLUE) + tx(46, g - 2 * S + 8, q(4, 'm'), 24, BLUE) + span(x0, g + 20, x0 + 3 * S - 4, g + 20, TEAL) + tx(x0 + 1.5 * S, g + 44, q(3, 'm'), 24, TEAL) +
        arrow(x0 + 3 * S + 4, g + 20, x0 + 4 * S + 30, g + 20, RED, 5) + tx(x0 + 4 * S + 76, g + 30, q(2, 'm/s'), 24, RED) + arrow(176, 26, 176, 90, RED, 5) + tx(198, 50, '?', 30, RED) + person(520, g, BLUE, 1.7) };
    },
    'tank-filling': P => ({ h: 254, svg: [[0, 0], [.5, .32], [1, 2.33]].map(([t, litres], i) => {
      const x = 28 + (language === 'ar' ? 2 - i : i) * 208, rate = 2 * t * (t * t + 1) ** 2, level = 44 * litres * vPhase(P, .1, .9), stream = Math.sqrt(rate) * 6;
      return path(`M${x} 26 h54 q14 0 14 14 v10`, '#64748b', 13) + box(x + 28, 8, 8, 16, '#64748b') + box(x + 14, 4, 36, 8, RED, 4) + (stream ? box(x + 68 - stream / 2, 54, stream, 142, SEA, 3, 'fill-opacity=".75"') : '') +
        box(x + 14, 198 - level, 140, level, SEA) + path(`M${x + 12} 78 V200 h144 V78`, MUTED, 5) + tx(x + 84, 242, `${q(t === .5 ? '½' : t, 'min')}`, 23) + tx(x + 116, 72, q(litres, 'L'), 24, BLUE);
    }).join('') }),
    'painted-panel': P => {
      const S = 116, x0 = 90, y0 = 38, top = x => y0 + 2 * S - x * S, p = vPhase(P, .05, .9), w = 2 * S * p;
      return { h: 300, svg: box(x0, y0, 2 * S, 2 * S, '#e9d8bf', 0, 'stroke="#8a6a45" stroke-width="4"') + path(times(7, i => { const k = (i + 1) * 29; return `M${x0} ${y0 + k} h${2 * S} `; }), '#d3bd9c', 2) +
        fill(`M${x0} ${y0} H${x0 + w} V${top(2 * p)} L${x0} ${y0 + 2 * S} Z`, '#5b9bd5') + path(`M${x0} ${y0 + 2 * S} L${x0 + 2 * S} ${y0}`, '#7c2d12', 4) + frame(x0, y0, 2 * S, 2 * S, '#8a6a45', 0, 'none', 4) +
        span(x0 + 13, y0 + 5, x0 + 13, y0 + 2 * S - 22, '#fff', 3) + ink(x0 + 50, y0 + 88, q(2, 'm'), 23, '#0b2545') + span(x0 + S, y0 + 5, x0 + S, y0 + S - 6, '#fff', 3) + ink(x0 + S + 34, y0 + 42, q(1, 'm'), 23, '#0b2545') + tx(x0 + 2 * S + 32, y0 + 10, q(0, 'm'), 23) +
        tx(x0 + S, 26, q(2, 'm'), 23) + tx(50, y0 + S + 8, q(2, 'm'), 23) + ink(x0 + 1.5 * S, y0 + 1.5 * S, 'y = x', 23, '#7c2d12') +
        person(500, 270, TEAL, 2.4) + path('M518 196 L470 118 H456', '#475569', 5) + box(424, 104, 34, 26, '#2563eb', 6) + fill('M560 238 h44 l-5 32 h-34 Z', '#94a3b8', 'stroke="#475569" stroke-width="2"') + oval(582, 238, 22, 6, '#5b9bd5') };
    },
    'plant-weeks': P => {
      const S = 18, g = 222, X = w => 76 + w * 122, y = v => g - v * S, p = vPhase(P, 0, .6);
      const plant = (x, h, ghost) => { const H = h * S; return `<g ${ghost ? 'opacity=".4"' : ''}>` + path(`M${x} ${g} V${g - H}`, '#2f7d4a', 6) + times(Math.max(1, Math.floor(h / 2)), i => { const b = g - 16 - i * 34; return fill(`M${x} ${b} q22 -22 34 -8 q-14 16 -34 8 M${x} ${b - 12} q-22 -22 -34 -8 q14 16 34 8 Z`, '#4d9a58'); }) + dot(x, g - H, 7, ghost ? MUTED : RED) + '</g>'; };
      const pot = x => fill(`M${x - 26} ${g} h52 l-7 32 h-38 Z`, '#c2643f') + box(x - 30, g - 3, 60, 10, '#a34f2f', 2);
      return { h: 290, svg: path(`M${X(0)} ${g + 32} H616`, MUTED, 3) + path(`M${X(0)} ${g} V22 ` + times(6, i => `M${X(0) - 7} ${y(i * 2)} h14 `), MUTED, 3) + times(6, i => tx(X(0) - 26, y(i * 2) + 7, i * 2, 20, MUTED)) + tx(X(0) + 30, 24, 'cm'.replace('cm', language === 'ar' ? 'سم' : 'cm'), 20, MUTED) +
        [3, 4, 8].map((h, i) => plant(X(i + 1), h * vPhase(P, i * .15, i * .15 + .4)) + pot(X(i + 1)) + tx(X(i + 1) + (i === 1 ? 50 : -26), y(h) + (i === 1 ? 4 : -4), h, 23, RED)).join('') + plant(X(4), 10, true) + pot(X(4)) + tx(X(4) - 8, y(10) - 13, '10?', 23, MAIN) +
        path(`M${X(0)} ${y(0)} L${mix(X(0), X(4), p)} ${y(10 * p)}`, MAIN, 4, DASH) + times(4, i => tx(X(i + 1), 282, say(`week ${i + 1}`, `الأسبوع ${num(i + 1)}`, `semana ${i + 1}`, `semaine ${i + 1}`), 20)) };
    },
    'faulty-toys': P => {
      const bad = [6, 23, 48, 71], badB = [1, 4, 7, 11, 14, 18], p = vPhase(P, .2, .8);
      const toys = (x, n, cols, list) => times(n, i => { const f = list.includes(i), a = x + i % cols * 33, b = 82 + Math.floor(i / cols) * 23; return car(a, b, f ? RED : '#94a3b8', .4) + (f ? `<g opacity="${p}">` + dot(a, b - 8, 14, 'none', `stroke="${RED}" stroke-width="2.5"`) + '</g>' : ''); });
      const name = (x, s) => tx(x, 34, s, 23);
      return { h: 330, svg: name(188, say('Workshop A: 80', 'الورشة A: ٨٠', 'Taller A: 80', 'Atelier A : 80')) + name(530, say('Workshop B: 20', 'الورشة B: ٢٠', 'Taller B: 20', 'Atelier B : 20')) +
        frame(12, 48, 352, 200, MUTED, 12, 'none', 2) + toys(39, 80, 10, bad) + frame(436, 48, 188, 200, MUTED, 12, 'none', 2) + toys(464, 20, 5, badB) +
        arrow(188, 254, 188, 280, RED) + arrow(530, 254, 530, 280, RED) + tx(188, 316, say('4 faulty', '٤ معيبة', '4 con defecto', '4 défectueux'), 24, RED) + tx(530, 316, say('6 faulty', '٦ معيبة', '6 con defecto', '6 défectueux'), 24, RED) };
    },
    'five-tosses': P => ({ h: 206, svg: times(32, i => {
      const x = 6 + i % 8 * 79, y = 10 + Math.floor(i / 8) * 38, all = i === 0, shown = vPhase(P, i * .02, i * .02 + .2);
      return `<g opacity="${shown}">` + (all ? box(x, y, 76, 30, 'rgba(5,150,105,.25)', 8, `stroke="${GREEN}" stroke-width="3"`) : '') + times(5, k => { const tails = i >> k & 1; return dot(x + 10 + k * 14, y + 15, 6, tails ? '#cbd5e1' : GOLD, `stroke="${tails ? '#64748b' : '#a16207'}" stroke-width="1.8"`); }) + '</g>';
    }) + dot(150, 184, 9, GOLD, 'stroke="#a16207" stroke-width="2"') + tx(214, 191, say('heads', 'صورة', 'cara', 'face'), 22) + dot(388, 184, 9, '#cbd5e1', 'stroke="#64748b" stroke-width="2"') + tx(452, 191, say('tails', 'كتابة', 'cruz', 'pile'), 22) }),
    'two-routes': P => {
      const x = m => 40 + m * 24, p = vPhase(P, .05, .9);
      const bus = (cx, y, color) => at(cx, y, box(-24, -32, 48, 26, color, 5) + times(4, i => box(-20 + i * 10.5, -27, 8, 9, '#dbeafe', 1)) + dot(-13, -5, 5.5, '#1f2937') + dot(13, -5, 5.5, '#1f2937'));
      const route = (y, name, color, times3) => tx(66, y - 44, name, 22, color) + box(20, y - 4, 600, 26, ROAD, 4) + path(`M30 ${y + 9} H612`, '#fff', 2, 'stroke-dasharray="16 12"') + times3.map(m => bus(x(m * p), y + 12, color) + tx(x(m), y - 27, q(m, 'min'), 20)).join('');
      return { h: 224, svg: route(70, say('Route A', 'المسار أ', 'Línea A', 'Ligne A'), TEAL, [12, 15, 18]) + route(178, say('Route B', 'المسار ب', 'Línea B', 'Ligne B'), RED, [10, 16, 22]) };
    },
    'wheel-stops': P => {
      const S = 10.4, cx = 320, g = 262, cy = g - 12 * S, r = 10 * S;
      const cabin = (x, y, c) => path(`M${x} ${y} v7`, INK, 3) + box(x - 14, y + 6, 28, 22, c, 5, 'stroke="#fff" stroke-width="2"');
      const height = (x, angle, h, color, side) => path(`M${x} ${g} V${g - h * S}`, color, 3, DASH) + tx(x + side * 44, g - h * S + (h === 2 ? 2 : 18), q(h, 'm'), 24, color) + (angle === '' ? '' : tx(x + side * 44, g - h * S + (h === 2 ? -24 : -10), angle, 20, MUTED));
      const spin = 360 * vPhase(P, 0, .95);
      return { h: 280, svg: box(20, g, 600, 8, GRASS) + path(`M${cx} ${cy} L${cx - 50} ${g} M${cx} ${cy} L${cx + 50} ${g}`, '#64748b', 7) + dot(cx, cy, r, 'none', `stroke="${PURPLE}" stroke-width="6"`) + path(times(8, i => `M${cx} ${cy} L${polar(cx, cy, r, i * 45 + spin)} `), MUTED, 2) + dot(cx, cy, 9, PURPLE) +
        [[0, RED], [90, AMBER], [180, TEAL], [270, BLUE]].map(([a, c]) => cabin(...polar(cx, cy, r, a), c)).join('') +
        height(cx + r + 24, '0°', 12, RED, 1) + height(cx - r - 24, '180°', 12, TEAL, -1) + tx(cx + 66, 30, '90°', 20, MUTED) + tx(cx + 130, 42, q(22, 'm'), 24, AMBER) + tx(cx + 86, 254, q(2, 'm'), 24, BLUE) + tx(cx - 86, 254, '270°', 20, MUTED) };
    },
    'counted-solids': P => {
      const phi = (1 + Math.sqrt(5)) / 2, signs = [-1, 1];
      const cube = signs.flatMap(a => signs.flatMap(b => signs.map(c => [a, b, c])));
      const twenty = signs.flatMap(a => signs.flatMap(b => [[0, a, b * phi], [a, b * phi, 0], [b * phi, 0, a]]));
      const turn = .5 + .5 * vPhase(P, 0, 1);
      const solid = (points, edge, size, cx, counts) => {
        const see = ([x, y, z]) => { const a = turn, b = .42, X = x * Math.cos(a) + z * Math.sin(a), Z = -x * Math.sin(a) + z * Math.cos(a); return [X, y * Math.cos(b) - Z * Math.sin(b), y * Math.sin(b) + Z * Math.cos(b)]; };
        const v = points.map(see), n = v.length, far = (i, j) => Math.hypot(...v[i].map((k, m) => k - v[j][m])), joined = (i, j) => Math.abs(far(i, j) - edge) < 1e-6;
        const spot = i => `${(cx + v[i][0] * size).toFixed(1)} ${(104 - v[i][1] * size).toFixed(1)}`;
        /* A side of the solid is a plane with every corner on one side of it. */
        const lit = new Set(), sides = [];
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
          const [a, b] = [v[j].map((t, m) => t - v[i][m]), v[k].map((t, m) => t - v[i][m])];
          let N = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
          const gaps = v.map(t => t.reduce((sum, c, m) => sum + (c - v[i][m]) * N[m], 0));
          if (gaps.some(t => t > 1e-6) && gaps.some(t => t < -1e-6)) continue;
          if (gaps.some(t => t > 1e-6)) N = N.map(t => -t);
          if (N[2] <= 1e-6) continue;
          const on = gaps.flatMap((t, m) => Math.abs(t) < 1e-6 ? [m] : []), mid = [0, 1].map(m => on.reduce((sum, t) => sum + v[t][m], 0) / on.length);
          const ring = on.sort((s, t) => Math.atan2(v[s][1] - mid[1], v[s][0] - mid[0]) - Math.atan2(v[t][1] - mid[1], v[t][0] - mid[0]));
          if (!sides.some(s => s.key === [...ring].sort().join())) sides.push({ key: [...ring].sort().join(), ring, light: N[2] / Math.hypot(...N) });
          ring.forEach((s, m) => { const t = ring[(m + 1) % ring.length]; lit.add([s, t].sort().join()); });
        }
        const pairs = v.flatMap((_, i) => v.flatMap((_, j) => i < j && joined(i, j) ? [[i, j]] : []));
        return pairs.filter(e => !lit.has([...e].sort().join())).map(([i, j]) => path(`M${spot(i)} L${spot(j)}`, MUTED, 2, 'stroke-dasharray="4 6"')).join('') +
          sides.map(s => fill('M' + s.ring.map(spot).join(' L') + ' Z', '#6366f1', `fill-opacity="${.15 + .3 * s.light}"`)).join('') + pairs.filter(e => lit.has([...e].sort().join())).map(([i, j]) => path(`M${spot(i)} L${spot(j)}`, '#6366f1', 4)).join('') + v.map((_, i) => { const [a, b] = spot(i).split(' '); return dot(a, b, 5.5, AMBER, 'stroke="#7c4a12" stroke-width="1.5"'); }).join('') +
          tx(cx, 222, counts + ' = 2', 23);
      };
      return { h: 236, svg: solid(cube, 2, 47, 106, '8 − 12 + 6') + solid([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], Math.sqrt(8), 52, 318, '4 − 6 + 4') + solid(twenty, 2, 44, 526, '12 − 30 + 20') };
    },
    'open-scissors': P => {
      const pair = (cx, wide) => {
        const cy = 122, blade = (a, flip) => at(cx, cy, fill('M-8 -4 L120 -9 L146 0 L120 5 L-8 6 Z', '#cbd5e1', 'stroke="#475569" stroke-width="2"') + box(-66, -6, 62, 12, RED, 4) + oval(-88, 13 * flip, 26, 19, 'none', `stroke="${RED}" stroke-width="10"`), `rotate(${a})`);
        const w = wide / 2;
        return fill(`M${cx} ${cy} L${polar(cx, cy, 50, w)} ${arc(cx, cy, 50, w, -w).slice(1).split(' L').map(v => 'L' + v).join(' ')} Z`, TEAL, 'fill-opacity=".35"') + fill(`M${cx} ${cy} L${polar(cx, cy, 50, 180 - w)} ${arc(cx, cy, 50, 180 - w, 180 + w).slice(1).split(' L').map(v => 'L' + v).join(' ')} Z`, TEAL, 'fill-opacity=".35"') +
          blade(-w, -1) + blade(w, 1) + dot(cx, cy, 6, '#334155') + tx(cx + 84, cy + 8, Math.round(wide) + '°', 24, TEAL);
      };
      return { h: 246, svg: pair(136, 50) + pair(452, mix(50, 90, vPhase(P, .1, .9))) };
    },
    'road-over-rails': P => {
      const p = vPhase(P, 0, .8), slope = 1 / Math.tan(Math.PI / 3), y1 = 82, y2 = 190, xAt = y => 330 + (136 - y) * slope;
      const rail = y => box(20, y - 5, 600, 10, '#475569', 2), mark = (y, o) => { const x = xAt(y); return `<g opacity="${o}">` + fill(`M${x} ${y} L${arc(x, y, 62, 0, 60).slice(1)} Z`, AMBER, 'fill-opacity=".55"') + '</g>' + tx(x + 92, y - 20, '60°', 25); };
      return { h: 272, svg: times(19, i => box(34 + i * 32, y1 - 22, 12, y2 - y1 + 44, '#b58a5f', 2, 'fill-opacity=".7"')) + rail(y1) + rail(y2) +
        path(`M${xAt(262)} 262 L${xAt(10)} 10`, ROAD, 40, 'style="stroke-linecap:butt"') + path(`M${xAt(258)} 258 L${xAt(14)} 14`, '#fff', 3, 'stroke-dasharray="14 11"') + [y1, y2].map(y => path(`M${xAt(y) - 34} ${y} H${xAt(y) + 74}`, '#1f2937', 5)).join('') + mark(y1, p) + mark(y2, p) + car(560, 262, RED, .9) };
    },
    /* ---- functions ---- */
    'car-park': P => ({ h: 232, svg: box(0, 90, 640, 90, ROAD) + [1, 2, 4, 8].map((h, i) => {
      const x = 80 + i * 160, p = vPhase(P, i * .15, i * .15 + .4);
      return path(`M${x - 78} 92 V176`, '#fff', 4) + dot(x, 46, 34, CARD, `stroke="${INK}" stroke-width="3"`) + fill(`M${x} 46 L${x} 18 A28 28 0 ${h > 6 ? 1 : 0} 1 ${polar(x, 46, 28, 90 - h * 30)} Z`, AMBER) + path(`M${x} 46 L${polar(x, 46, 24, 90 - h * 30)}`, INK, 3) +
        car(x + mix(-30, 0, p), 160, [BLUE, RED, TEAL, PURPLE][i], 1.15) + tx(x, 210, `${language === 'ar' ? q(h, 'h') : h + ' h'}`, 22) + box(x + 16, 60, 46, 32, '#fffdf5', 4, 'stroke="#94a3b8" stroke-width="2"') + `<g opacity="${p}">` + ink(x + 39, 84, 2 * h, 23) + '</g>';
    }).join('') + path('M638 92 V176', '#fff', 4) }),
    'marks-to-five': P => {
      const rtl = language === 'ar', order = i => rtl ? 2 - i : i;
      const sheet = (i, top, bottom, extra = '') => { const x = 40 + order(i) * 210; return at(0, 0, paper(x, 14, 140, 150) + path(`M${x + 18} 118 h70 M${x + 18} 134 h96 M${x + 18} 150 h54`, '#cbd5e1', 4) + dot(x + 70, 64, 39, 'none', `stroke="${RED}" stroke-width="4"`) + ink(x + 70, 73, bottom ? `${top}/${bottom}` : top, 29, RED) + extra, '', vPhase(P, i * .28, i * .28 + .3)); };
      const step = (i, label) => { const x = 215 + order(i) * 210 - (rtl ? 210 : 0), d = rtl ? -1 : 1; return arrow(x - 24 * d, 100, x + 24 * d, 100, MAIN) + tx(x, 82, label, 23, MAIN); };
      const starX = 40 + order(2) * 210;
      return { h: 176, svg: sheet(0, 6, 10) + step(0, '÷ 2') + sheet(1, 3, 5) + step(1, '+ 1') + sheet(2, 4, 5, `<text x="${starX + 118}" y="44" font-size="28" text-anchor="middle">⭐</text>`) };
    },
    'jacket-price': P => {
      const rtl = language === 'ar', X = i => 110 + (rtl ? 2 - i : i) * 210;
      const jacket = i => at(X(i), 0, fill('M-22 22 L-56 40 L-68 112 L-46 116 L-42 72 V146 H42 V72 L46 116 L68 112 L56 40 L22 22 Q0 40 -22 22 Z', TEAL, 'stroke="#134e4a" stroke-width="2.5" stroke-linejoin="round"') + path('M0 34 V146', '#134e4a', 2.5) + [66, 90, 114].map(y => dot(7, y, 3, '#fff')).join('') + path('M30 46 L38 122', '#64748b', 2) + box(-44, 118, 88, 36, '#fffdf5', 5, 'stroke="#94a3b8" stroke-width="2"') + ink(0, 144, ['50', '182', '191.10'][i], 23) + tx(0, 180, i ? riyalWord() : say('dollars', 'دولاراً', 'dólares', 'dollars'), 21), '', vPhase(P, i * .28, i * .28 + .3));
      const riyalWord = () => say('riyals', 'ريالاً', 'riales', 'riyals');
      const step = (i, label) => { const x = (X(i) + X(i + 1)) / 2, d = rtl ? -1 : 1; return arrow(x - 24 * d, 48, x + 24 * d, 48, MAIN) + tx(x, 32, label, 21, MAIN); };
      return { h: 192, svg: jacket(0) + jacket(1) + jacket(2) + step(0, '× 3.64') + step(1, '× 1.05') };
    },
    'coin-towers': P => {
      const base = 210, p = vPhase(P, .05, .95);
      const pair = (cx, years, sara, omar, a, b) => pile(cx - 34, base, 1 + (sara - 1) * p, TEAL, 10.4, 54) + pile(cx + 34, base, 1 + (omar - 1) * p, PURPLE, 10.4, 54) + tx(cx, base + 28, say(years ? `after ${years} years` : 'start', years ? `بعد ${num(years)} ${years > 10 ? 'سنة' : 'سنوات'}` : 'البداية', years ? `a los ${years} años` : 'inicio', years ? `après ${years} ans` : 'départ'), 21) +
        tx(cx - 38, base - sara * 10.4 - 9, a, 20) + tx(cx + 38, base - omar * 10.4 - 9, b, 20);
      return { h: 250, svg: path(`M20 ${base} H620`, MUTED, 3) + pair(106, 0, 1, 1, '1000', '1000') + pair(316, 10, 2, 2.594, '2000', '2594') + pair(528, 30, 4, 17.449, '4000', '17449') + person(40, 62, TEAL, .9) + tx(100, 46, say('Sara', 'سارة', 'Sara', 'Sara'), 22) + person(170, 62, PURPLE, .9) + tx(230, 46, say('Omar', 'عمر', 'Omar', 'Omar'), 22) };
    },
    'medicine-halves': P => ({ h: 206, svg: [400, 200, 100, 50, 25].map((mg, i) => {
      const x = 66 + i * 127, h = 118 * mg / 400, p = vPhase(P, i * .14, i * .14 + .35);
      return dot(x, 18, 9, SKIN) + fill(`M${x - 32} 158 V56 q0 -24 32 -24 q32 0 32 24 V158 Z`, SOFT, `stroke="${MUTED}" stroke-width="2.5"`) + `<clipPath id="dose${i}"><path d="M${x - 31} 157 V56 q0 -23 31 -23 q31 0 31 23 V157 Z"/></clipPath>` + box(x - 32, 158 - h * p, 64, h * p, '#f472b6', 0, `clip-path="url(#dose${i})"`) + tx(x, mg > 100 ? 128 : 94, mg, 23, mg > 100 ? '#500724' : INK) + tx(x, 190, q(i * 6, 'h'), 21) + (i ? tx(x - 63, 90, '÷ 2', 20, MAIN) : '');
    }).join('') }),
    'shared-trip': P => ({ h: 214, svg: [1, 2, 3, 6].map((n, i) => {
      const w = [90, 120, 126, 196][i], x = [22, 142, 290, 436][i], cx = x + w / 2, each = 60 / n, p = vPhase(P, i * .15, i * .15 + .4), gap = n === 6 ? 32 : 40;
      return `<g opacity="${p}">` + times(n, k => { const px = cx + (k - (n - 1) / 2) * gap; return pile(px, 104, each / 5, GOLD, 7, n === 6 ? 24 : 30) + person(px, 166, [BLUE, TEAL, PURPLE, RED, AMBER, GREEN][k], .95); }) + '</g>' + tx(cx, 202, `60 ÷ ${n} = ${each}`, 21);
    }).join('') }),
    /* ---- geometry and trigonometry ---- */
    'stick-frames': P => {
      const lean = 62 * vPhase(P, .15, .85), rise = Math.sqrt(130 * 130 - lean * lean);
      const stick = (x1, y1, x2, y2) => path(`M${x1} ${y1} L${x2} ${y2}`, WOOD, 11) + dot(x1, y1, 7, '#5b3b27') + dot(x2, y2, 7, '#5b3b27');
      const push = (x, y) => arrow(x - 52, y, x - 12, y, RED, 5);
      return { h: 226, svg: path('M20 188 H620', MUTED, 3) + path('M110 180 V50 H240 V180', MUTED, 2, DASH) + stick(110, 180, 240, 180) + stick(110, 180, 110 + lean, 180 - rise) + stick(240, 180, 240 + lean, 180 - rise) + stick(110 + lean, 180 - rise, 240 + lean, 180 - rise) + push(104 + lean, 180 - rise) +
        stick(410, 180, 550, 180) + stick(410, 180, 480, 59) + stick(550, 180, 480, 59) + push(472, 59) + tx(190, 216, say('It tilts', 'يميل', 'Se inclina', 'Il penche'), 23, RED) + tx(480, 216, say('It keeps its shape', 'يحافظ على شكله', 'Mantiene su forma', 'Il garde sa forme'), 23, GREEN) };
    },
    'tank-layers': P => {
      const p = vPhase(P, .05, .9), x = 90, w = 150, d = 56, H = 56, base = 206;
      const layer = i => { const y = base - i * H, o = Math.min(1, Math.max(0, p * 3 - i)); return `<g opacity="${o}">` + fill(`M${x} ${y} v${-H} h${w} v${H} Z`, SEA, 'fill-opacity=".62" stroke="#fff" stroke-width="2"') + fill(`M${x + w} ${y} l${d} ${-d * .6} v${-H} l${-d} ${d * .6} Z`, '#1f7fb0', 'fill-opacity=".7" stroke="#fff" stroke-width="2"') + (i === 2 ? fill(`M${x} ${y - H} l${d} ${-d * .6} h${w} l${-d} ${d * .6} Z`, '#8fd3f1', 'stroke="#fff" stroke-width="2"') : '') + tx(x + w / 2, y - 20, q(3, 'm³'), 22) + '</g>'; };
      const top = base - 3 * H, cx = 482;
      return { h: 246, svg: times(3, layer) + path(`M${x} ${top - 6} V${base} H${x + w} V${top - 6} M${x + w} ${base} l${d} ${-d * .6} V${top - d * .6}`, INK, 3) + times(3, i => tx(46, base - i * H - 20, q(1, 'm'), 20, MUTED)) + tx(x + w / 2, 236, q(2, 'm'), 21) + tx(272, 218, q(1.5, 'm'), 21) +
        fill(`M${cx - 85} 52 L${cx} ${base} L${cx + 85} 52 Z`, SEA, 'fill-opacity=".5"') + oval(cx, 52, 85, 20, '#8fd3f1', `stroke="${INK}" stroke-width="3"`) + path(`M${cx - 85} 52 L${cx} ${base} L${cx + 85} 52`, INK, 3) + tx(cx, 112, '?', 34) + tx(cx, 236, say('How much?', 'كم يتّسع؟', '¿Cuánto cabe?', 'Combien ?'), 21) };
    },
    'tile-moves': P => {
      const p = vPhase(P, .1, .85), cell = (i, moved, name) => { const x = 110 + i * 210; return frame(x - 96, 10, 192, 128, LINE, 12, 'none', 2) + '<g opacity=".45">' + tile(x - 45, 76, 64) + '</g>' + moved(x) + tx(x, 172, name, 22); };
      return { h: 186, svg: cell(0, x => tile(x - 45 + 90 * p, 76, 64) + arrow(x - 34, 26, x + 34, 26, MAIN), say('Slide', 'إزاحة', 'Deslizar', 'Glisser')) +
        cell(1, x => path(`M${x} 18 V130`, RED, 3, DASH) + tile(x + 45 * (2 * p - 1), 76, 64, `scale(${1 - 2 * p || .02} 1)`), say('Flip', 'انعكاس', 'Voltear', 'Retourner')) +
        cell(2, x => tile(x - 45 + 90 * p, 76, 64, `rotate(${90 * p})`) + path(arc(x, 54, 34, 150, 30), MAIN, 4) + arrow(...polar(x, 54, 34, 42), ...polar(x, 54, 34, 27), MAIN), say('Turn', 'دوران', 'Girar', 'Tourner')) };
    },
    'city-map': P => {
      const X = v => 150 + v * 42, Y = v => 300 - v * 26, p = vPhase(P, .1, .8);
      return { h: 326, svg: box(X(0), Y(11), 8 * 42, 11 * 26, '#94a3b8', 0, 'fill-opacity=".45"') + times(88, i => { const c = i % 8, r = Math.floor(i / 8), park = [20, 21, 28, 29, 50, 51].includes(i); return box(X(c) + 4, Y(r + 1) + 4, 34, 18, park ? GRASS : '#f3e3cf', 3); }) +
        path(`M${X(1)} ${Y(2)} L${X(mix(1, 7, p))} ${Y(mix(2, 10, p))}`, RED, 4, 'stroke-dasharray="10 7"') + times(9, i => tx(X(i), 322, i, 20, MUTED)) + [0, 2, 4, 6, 8, 10].map(i => tx(128, Y(i) + 7, i, 20, MUTED)).join('') +
        house(X(1), Y(2) + 8, '#60a5fa', .85) + house(X(7), Y(10) + 8, '#e8875b', .85) + dot(X(4), Y(6), 17, AMBER, 'stroke="#fff" stroke-width="3"') + ink(X(4), Y(6) + 8, '?', 23) + tx(58, Y(2) - 4, '(1, 2)', 22, BLUE) + tx(58, Y(2) - 32, say('You', 'أنت', 'Tú', 'Vous'), 21, BLUE) + tx(566, Y(10) + 28, '(7, 10)', 22, RED) + tx(566, Y(10), say('Friend', 'الصديق', 'Tu amigo', 'Votre ami'), 21, RED) };
    },
    'east-then-north': P => {
      const x = k => 200 + k * 54, y = k => 266 - k * 54, walked = 7 * vPhase(P, 0, .65), straight = vPhase(P, .65, 1), e = Math.min(3, walked), n = Math.max(0, walked - 3);
      return { h: 308, svg: times(5, r => times(5, c => box(x(c) + 5, y(r + 1) + 5, 44, 44, (r + c) % 4 === 1 ? GRASS : SOFT, 4))) + path(`M${x(0)} ${y(0)} H${x(e)} V${y(n)}`, BLUE, 7) + path(`M${x(0)} ${y(0)} L${x(3)} ${y(4)}`, RED, 6, `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - straight}"`) + dot(x(0), y(0), 8, INK) +
        person(x(e), y(n) + 3, TEAL, .9) + tx(x(1.5), 298, q(3, 'km'), 22, BLUE) + tx(x(3) + 48, y(2) + 7, q(4, 'km'), 22, BLUE) + `<g opacity="${straight}">` + box(x(1.5) - 76, y(2) - 22, 62, 32, CARD, 6) + tx(x(1.5) - 45, y(2) + 2, q(5, 'km'), 22, RED) + '</g>' + arrow(540, 90, 540, 34, MUTED) + tx(540, 116, say('N', 'شمال', 'N', 'N'), 20, MUTED) };
    },
    'plate-and-string': P => {
      const cx = 200, cy = 140, r = 112, deg = 180 / Math.PI, reach = 6.2832 * vPhase(P, .05, .95), C = [RED, BLUE, AMBER, TEAL, PURPLE, '#db2777', MUTED];
      return { h: 280, svg: dot(cx, cy, r, SOFT, `stroke="${LINE}" stroke-width="6"`) + dot(cx, cy, 76, CARD, `stroke="${LINE}" stroke-width="2"`) + times(7, i => reach > i ? path(arc(cx, cy, r + 5, i * deg, Math.min(i + 1, reach) * deg), C[i], 9) : '') + fill(`M${cx} ${cy} H${cx + r} A${r} ${r} 0 0 0 ${polar(cx, cy, r, deg)} Z`, RED, 'fill-opacity=".2"') + path(`M${polar(cx, cy, r, deg)} L${cx} ${cy} H${cx + r}`, RED, 5) + times(6, i => { const [a, b] = polar(cx, cy, 90, (i + .5) * deg); return tx(a, b + 7, i + 1, 22, i === 1 ? MAIN : INK); }) +
        path('M400 82 h112', RED, 9) + tx(456, 64, say('string = radius', 'خيط = نصف القطر', 'cuerda = radio', 'ficelle = rayon'), 21) + tx(476, 140, say('1 string: 1 radian', 'خيط واحد: ١ راديان', '1 cuerda: 1 radián', '1 ficelle : 1 radian'), 21, RED) + tx(476, 186, say('half: 3 and a bit', 'النصف: ٣ وقليل', 'media vuelta: 3 y un poco', 'demi-tour : 3 et un peu'), 21) + tx(476, 222, say('all: 6 and a bit', 'الكل: ٦ وقليل', 'todo: 6 y un poco', 'tour : 6 et un peu'), 21) };
    },
    'lighthouse': P => {
      const ground = 226, turn = mix(30, 150, vPhase(P, .1, .9));
      const ends = [30, 150].map(a => polar(320, 132, 214, a));
      return { h: 252, svg: box(0, ground, 640, 26, SEA) + fill('M0 0 H112 L126 60 L108 130 L130 226 H0 Z M640 0 H528 L514 60 L532 130 L510 226 H640 Z', '#b39b80') +
        [30, 150].map(a => `<g opacity="${Math.abs(turn - a) < 1 || a === 30 ? .95 : .15}">` + fill(`M320 132 L${polar(320, 132, 220, a - 2.6)} L${polar(320, 132, 220, a + 2.6)} Z`, '#facc15') + '</g>').join('') + (turn > 31 && turn < 149 ? fill(`M320 132 L${polar(320, 132, 150, turn - 2.6)} L${polar(320, 132, 150, turn + 2.6)} Z`, '#facc15', 'fill-opacity=".5"') : '') +
        path('M112 132 H528', MUTED, 3, DASH) + path(arc(320, 132, 70, 0, 30), RED, 5) + path(arc(320, 132, 70, 150, 180), RED, 5) + path(arc(320, 132, 44, 0, 150), PURPLE, 4) + tx(414, 124, '30°', 22, RED) + tx(226, 124, '30°', 22, RED) + tx(320, 78, '150°', 22, PURPLE) +
        ends.map(([a, b]) => path(`M${a} 132 V${b}`, BLUE, 4) + dot(a, b, 7, BLUE)).join('') + fill('M300 226 L308 148 H332 L340 226 Z', '#fff', 'stroke="#64748b" stroke-width="2"') + fill('M304.5 184 l1.7 -16 h27.6 l1.7 16 Z M301 216 l1.6 -16 h34.8 l1.6 16 Z', RED) + box(306, 124, 28, 24, '#fde047', 2, 'stroke="#64748b" stroke-width="2"') + fill('M302 124 L320 108 L338 124 Z', RED) };
    },
    'lake-survey': P => {
      const o = [320, 236], S = .5, a = polar(...o, 300 * S, 122), c = polar(...o, 400 * S, 72), p = vPhase(P, .05, .7);
      return { h: 262, svg: box(0, 0, 640, 262, GRASS, 14, 'fill-opacity=".3"') + fill(`M${a[0] + 16} ${a[1] + 4} Q${a[0] + 50} ${a[1] - 74} ${c[0] - 50} ${c[1] - 6} T${c[0] - 12} ${c[1] + 16} Q${c[0] - 14} 150 330 154 Q${a[0] + 26} 164 ${a[0] + 16} ${a[1] + 4} Z`, SEA, 'fill-opacity=".8"') + [[40, 80], [84, 214], [560, 90], [500, 234], [604, 210], [150, 60]].map(t => tree(...t)).join('') +
        path(`M${o} L${[mix(o[0], a[0], p), mix(o[1], a[1], p)]} M${o} L${[mix(o[0], c[0], p), mix(o[1], c[1], p)]}`, INK, 4) + path(`M${a} L${c}`, RED, 4, DASH) + path(arc(...o, 48, 72, 122), AMBER, 5) + tx(312, 176, '50°', 22) + tree(a[0], a[1] + 4, .9) + tree(c[0], c[1] + 4, .9) + tx(224, 186, q(300, 'm'), 22) + tx(410, 150, q(400, 'm'), 22) + tx((a[0] + c[0]) / 2 - 4, 66, '?', 30, RED) + person(o[0], o[1] + 14, AMBER, 1) };
    },
    'two-skaters': P => {
      const skater = (cx, total, color, label) => {
        const now = total * vPhase(P, .05, .95), end = polar(cx, 118, 80, now), points = Array.from({ length: 121 }, (_, i) => polar(cx, 118, 34 + 26 * i / 120 * (total > 360 ? 1 : 0) + (total > 360 ? 0 : 20), now * i / 120).map(v => v.toFixed(1)).join(' '));
        return dot(cx, 118, 100, '#dbeafe', 'fill-opacity=".5" stroke="#93c5fd" stroke-width="2"') + path(`M${cx} 118 H${cx + 88}`, MUTED, 3, DASH) + path('M' + points.join(' L'), color, 5) + arrow(cx, 118, ...end, color, 5) + fromAbove(cx, 118, now, color, 1.15) + tx(cx, 250, label, 24, color);
      };
      const judges = x => [84, 118, 152].map(y => box(x - 9, y - 13, 9, 26, WOOD, 2) + dot(x + 9, y, 9, MUTED)).join('');
      return { h: 264, svg: skater(170, 540, RED, '540°') + skater(480, 180, BLUE, '180°') + judges(290) + judges(600) };
    },
    'tide': P => {
      const X = t => 62 + t * 43, bed = 224, S = 42, depth = t => 2 + 1.5 * Math.sin(t * Math.PI / 6), Y = t => bed - S * depth(t), now = 12 * vPhase(P, 0, .96);
      const edge = Array.from({ length: 97 }, (_, i) => `${X(i / 8)} ${Y(i / 8).toFixed(1)}`).join(' L');
      const slope = t => -Math.atan(S * 1.5 * Math.PI / 6 * Math.cos(t * Math.PI / 6) / 43) * 180 / Math.PI;
      const measure = (t, color) => now >= t - .01 ? path(`M${X(t)} ${Y(t) + 3} V${bed - 1} M${X(t) - 9} ${bed - 1} h18 M${X(t) - 9} ${Y(t) + 3} h18`, color, 4) : '';
      const middle = (t, s) => box(X(t) + 10, (Y(t) + bed) / 2 - 17, 72, 30, '#fff', 7, 'fill-opacity=".9"') + ink(X(t) + 46, (Y(t) + bed) / 2 + 6, s, 22);
      return { h: 306, svg: box(X(0) - 22, 4, X(12) - X(0) + 44, 264, SKY, 12) + sun(566, 36, 13) + cloud(330, 34) + fill(`M${X(0) - 22} ${Y(0)} L${edge} L${X(12) + 22} ${Y(12)} V${bed + 8} H${X(0) - 22} Z`, SEA, 'fill-opacity=".85"') + path(`M${X(0)} ${edge.slice(edge.indexOf(' ') + 1)}`, '#0b6fa4', 5) +
        fill(`M${X(0) - 22} ${bed} q60 -5 130 0 t130 0 t130 0 t${X(12) + 44 - X(0) - 390} 0 V268 H${X(0) - 22} Z`, SAND) + [120, 300, 505].map((x, i) => path(`M${x} ${bed + 2} q-7 -9 0 -17 q7 -8 0 -${i === 1 ? 24 : 12}`, '#2f855a', 4)).join('') + fish(246, 184) + fish(128, 178, '#facc15', -1) + path(`M${X(0) - 22} ${Y(0)} H${X(12) + 22}`, '#fff', 3, DASH) +
        measure(3, INK) + measure(9, RED) + (now >= 3 ? middle(3, q(3.5, 'm')) : '') + (now >= 9 ? ink(X(9), bed + 31, q(.5, 'm'), 22, '#b91c1c') : '') + [3, 9].filter(t => now > t).map(t => boat(X(t), Y(t), 0, .9)).join('') + (now < 12 ? boat(X(now), Y(now), slope(now), .9) : '') +
        tx(X(3) + 74, 62, say('High tide', 'المد', 'Marea alta', 'Marée haute'), 22) + tx(X(9), 142, say('Low tide', 'الجزر', 'Marea baja', 'Marée basse'), 22) + [0, 3, 6, 9, 12].map(t => tx(X(t), 296, q(t, 'h'), 22)).join('') };
    },
    'daylight': P => ({ h: 226, svg: [[8, 'December', 'ديسمبر', 'dic.', 'déc.'], [12, 'March', 'مارس', 'mar.', 'mars'], [16.5, 'June', 'يونيو', 'jun.', 'juin'], [12, 'September', 'سبتمبر', 'sep.', 'sept.']].map(([hours, ...month], i) => {
      const cx = 82 + i * 159, half = hours * 3.75, high = hours * 5.6, p = vPhase(P, i * .12, i * .12 + .5), t = p * .5, sx = cx - half + 2 * half * t, sy = 140 - 4 * high * t * (1 - t);
      return box(cx - 74, 8, 148, 132, hours > 12 ? 'rgba(245,158,11,.22)' : SKY, 10) + path(`M${cx - half} 140 Q${cx} ${140 - 2 * high} ${cx + half} 140`, AMBER, 3, DASH) + sun(sx, sy, 11) + box(cx - 74, 140, 148, 22, i === 0 ? '#e2e8f0' : GRASS) + house(cx - 40, 146, '#60a5fa', .6) + (i ? tree(cx + 48, 148, .7) : path(`M${cx + 48} 148 V118 M${cx + 48} 132 l-10 -10 M${cx + 48} 128 l9 -9`, '#87593a', 4)) + tx(cx, 188, say(...month), 21) + tx(cx, 218, q(hours, 'h'), 23, hours === 8 ? MAIN : INK);
    }).join('') }),
    'building-angles': P => {
      const o = [70, 288], w = 130, S = w / 50, rows = [[10, 8.8, TEAL], [30, 28.9, BLUE], [45, 50, PURPLE], [60, 86.6, RED]];
      return { h: 326, svg: path('M20 288 H620', MUTED, 3) + tower(o[0] + w, 288, 74, 250, '#8b93a7') + rows.map(([a, h, c], i) => { const y = 288 - h * S; return `<g opacity="${vPhase(P, i * .2, i * .2 + .3)}">` + path(`M${o} L${o[0] + w} ${y}`, c, 4) + path(`M${o[0] + w} ${y} H330`, c, 2, DASH) + tx(466, y + 8, `${a}°  →  ${h} m`, 23, c) + '</g>'; }).join('') + tx(466, 30, '80°  →  283.6 m', 23, MUTED) + arrow(588, 36, 588, 8, MUTED) + person(o[0] - 8, 289, AMBER, .8) + tx(o[0] + w / 2, 314, q(50, 'm'), 21) };
    },
    'car-turn': P => {
      const o = [210, 244], p = vPhase(P, .1, .9), now = 30 + 45 * p;
      const topCar = a => { const [x, y] = polar(...o, 150, a); return at(x, y, box(-34, -17, 68, 34, RED, 11, 'stroke="#7f1d1d" stroke-width="2"') + box(4, -13, 13, 26, '#dbeafe', 3) + box(-23, -12, 9, 24, '#dbeafe', 3) + dot(33, -10, 3, '#fde047') + dot(33, 10, 3, '#fde047'), `rotate(${-a})`); };
      return { h: 270, svg: box(0, 0, 640, 270, GRASS, 14, 'fill-opacity=".25"') + path(`M${o} L${polar(...o, 470, 30)} M${o} L${polar(...o, 290, 75)}`, ROAD, 48) + path(`M${o} L${polar(...o, 470, 30)} M${o} L${polar(...o, 290, 75)}`, '#fff', 2.5, 'stroke-dasharray="14 12"') + path(`M${o} H430`, INK, 3, DASH) + `<g opacity=".4">${topCar(30)}</g>` + topCar(now) +
        path(arc(...o, 70, 0, 30), BLUE, 6) + path(arc(...o, 70, 30, now), AMBER, 6) + path(arc(...o, 106, 0, now), RED, 4) + dot(...o, 7, INK) + tx(336, 232, '30°', 23, BLUE) + tx(380, 80, '+45°', 23) + tx(500, 206, '30° + 45° = 75°', 25, RED) + tree(66, 120, 1.2) + tree(604, 160, 1.1) + tree(110, 226) };
    },
    'plane-and-wind': P => {
      const p = vPhase(P, .05, .95), S = .72, o = [250, 246], end = [250 + 40 * S, 246 - 300 * S];
      return { h: 276, svg: box(0, 0, 640, 276, SKY, 14) + cloud(80, 60, 1.3) + cloud(560, 210, 1.4) + cloud(520, 50) + arrow(...o, 250, end[1], BLUE, 5) + arrow(250, end[1], ...end, TEAL, 4) + path(`M${o} L${end}`, RED, 5) + plane(mix(o[0], end[0], p * .55), mix(o[1], end[1], p * .55), 7.6, 1.1) +
        [92, 126, 160].map(y => arrow(24, y, 116, y, TEAL, 4)).join('') + tx(72, 192, say('wind', 'الريح', 'viento', 'vent'), 21, TEAL) + tx(180, 100, '300', 24, BLUE) + tx(306, 25, '40', 24, TEAL) + tx(430, 126, '√(300² + 40²) ≈ 303', 23, RED) + tx(430, 156, language === 'ar' ? 'كم/س' : 'km/h', 21, RED) };
    },
    'guitar-harmonics': P => {
      const wave = n => { const y = 34 + (n - 1) * 52, amp = 21 / n, k = P < 1 ? Math.cos(P * 40) * (1 - P * .4) : 1, curve = s => 'M' + Array.from({ length: 81 }, (_, i) => `${190 + i * 3.6} ${(y - s * amp * k * Math.sin(n * Math.PI * i / 80)).toFixed(1)}`).join(' L'); const c = [RED, BLUE, TEAL, PURPLE][n - 1];
        return path(curve(1), c, 4) + path(curve(-1), c, 2, 'opacity=".45"') + dot(190, y, 5, INK) + dot(478, y, 5, INK) + tx(562, y + 8, `${110 * n} Hz`, 23, c); };
      return { h: 226, svg: fill('M36 96 q-4 -34 32 -34 q26 0 34 18 q10 14 4 32 q-6 14 2 28 q14 38 -14 56 q-34 20 -64 0 q-28 -22 -10 -60 q10 -18 16 -40 Z', '#c98b4e', 'stroke="#5b3b27" stroke-width="3"') + dot(66, 142, 17, '#3f2718') + box(62, 0, 13, 130, '#5b3b27', 2) + box(48, 176, 40, 8, '#3f2718', 2) + path('M65 0 V180 M69 0 V180 M73 0 V180', '#f8fafc', 1.2) + [1, 2, 3, 4].map(wave).join('') };
    },
    'quarter-turns': P => ({ h: 206, svg: [0, 90, 180, 270].map((a, i) => {
      const x = 84 + i * 157, now = a - 90 * (1 - vPhase(P, i * .22, i * .22 + .3)), face = i ? now : 0;
      return `<g opacity="${i && P <= i * .22 ? .15 : 1}">` + dot(x, 92, 66, SOFT, `stroke="${LINE}" stroke-width="2"`) + (i ? path(arc(x, 92, 38, 0, face), AMBER, 5) : '') + arrow(x, 92, ...polar(x, 92, 60, face), RED, 5) + fromAbove(x, 92, face, [TEAL, BLUE, PURPLE, GREEN][i]) + '</g>' + tx(x, 190, ['1', 'i', 'i² = −1', 'i³ = −i'][i], 24);
    }).join('') }),
    'photo-stretch': P => {
      const s = 1 + vPhase(P, .1, .85), photo = (x, k, w) => at(x, 24, box(0, 0, 150, 130, '#bfe3f5') + dot(114, 34, 16, AMBER) + fill('M0 130 L52 54 L88 104 L108 82 L150 130 Z', '#4d9a58') + fill('M52 54 l-12 18 12 -4 10 8 Z', '#fff') + house(30, 126, '#e8875b', .7) + path('M0 0 H150 V130 H0 Z', w, 4, 'vector-effect="non-scaling-stroke"'), `scale(${k} 1)`);
      return { h: 226, svg: photo(24, 1, MUTED) + arrow(192, 89, 246, 89, MAIN, 5) + tx(219, 70, '×2', 24, MAIN) + photo(270, s, BLUE) + tx(99, 184, '1 × 1', 22) + tx(420, 184, '2 × 1', 22, BLUE) + tx(99, 214, say('area 1', 'المساحة ١', 'área 1', 'aire 1'), 21) + tx(420, 214, say('area 2', 'المساحة ٢', 'área 2', 'aire 2'), 21, BLUE) };
    },
    'tile-borders': P => {
      const C = ['#6366f1', AMBER, TEAL, '#db2777'], s = 32;
      return { h: 206, svg: [1, 2, 3, 4].map((n, i) => { const left = [40, 134, 262, 428][i], p = vPhase(P, i * .2, i * .2 + .35);
        return times(n * n, k => { const c = k % n, r = Math.floor(k / n), ring = Math.max(c, r); return box(left + c * s + (ring === i ? 26 * (1 - p) : 0), 148 - (r + 1) * s - (ring === i ? 14 * (1 - p) : 0), s - 3, s - 3, C[ring], 4, ring === i ? `opacity="${i ? p : 1}"` : ''); }) + tx(left + n * s / 2, 194, ['1', '1 + 3 = 4', '4 + 5 = 9', '9 + 7 = 16'][i], 21); }).join('') };
    },
    'walk-to-wall': P => {
      const X = v => 50 + v * 500, stops = [0, .5, .75, .875, .9375], p = vPhase(P, 0, .95) * 4, i = Math.min(3, Math.floor(p)), now = p >= 4 ? .9375 : mix(stops[i], stops[i + 1], p - i);
      return { h: 212, svg: box(X(1), 22, 44, 130, '#c2643f') + path(times(6, r => `M${X(1)} ${40 + r * 20} h44 M${X(1) + (r % 2 ? 12 : 30)} ${20 + r * 20 + (r ? 0 : 2)} v${r ? 20 : 18} `), '#f1d5c4', 2) + path('M20 152 H600', MUTED, 4) + stops.slice(1).map((v, k) => { const a = X(stops[k]), b = X(v), lift = [50, 34, 22, 14][k]; return now >= stops[k] ? path(`M${a} 90 Q${(a + b) / 2} ${90 - 2 * lift} ${b} 90`, [BLUE, TEAL, AMBER, PURPLE][k], 4) : ''; }).join('') + [0, 1, 2, 3].filter(k => stops[k] < now).map(k => person(X(stops[k]), 150, MUTED, .95, .35)).join('') + person(X(now), 150, RED, .95) +
        tx(X(.25), 32, '½', 24, BLUE) + tx(X(.625), 48, '¼', 24, TEAL) + tx(X(.8125), 60, '⅛', 22, AMBER) + [[0, '0'], [.5, '1/2'], [.75, '3/4'], [1, '1']].map(([v, s]) => path(`M${X(v)} 152 v10`, INK, 3) + tx(X(v), 188, s, 22)).join('') };
    },
    /* ---- data, chance and counting ---- */
    'coin-toss': P => {
      const p = vPhase(P, .05, .95), y = 150 - 118 * Math.sin(Math.PI * mix(0, .62, p)), flip = Math.abs(Math.cos(p * 5 * Math.PI)) || .05;
      return { h: 228, svg: box(0, 172, 640, 56, GRASS) + path('M0 184 H640 M320 184 V228', '#fff', 3) + person(320, 196, '#475569', 1.9) + path('M334 142 L352 132', SKIN, 8) + path('M356 128 Q362 18 400 14', AMBER, 3, DASH) + at(362, y, `<g transform="scale(1 ${flip})">` + coin(0, 0, 21, say('H', 'ص', 'C', 'P')) + '</g>') +
        person(130, 206, BLUE, 1.7) + person(510, 206, RED, 1.7) + dot(214, 208, 14, '#fff', 'stroke="#1f2937" stroke-width="2.5"') + fill('M214 201 l7 5 -3 8 h-8 l-3 -8 Z', '#1f2937') + tx(130, 112, '?', 32, BLUE) + tx(510, 112, '?', 32, RED) + tx(512, 44, say('Heads or tails?', 'صورة أم كتابة؟', '¿Cara o cruz?', 'Pile ou face ?'), 22) };
    },
    'basketball-scores': P => {
      const Y = v => 196 - v * 8, side = (x0, scores, color, name) => box(x0, 14, 296, 184, SOFT, 10) + path(`M${x0 + 6} ${Y(10)} H${x0 + 290}`, MAIN, 3, DASH) + scores.map((v, i) => { const x = x0 + 34 + i * 57, y = Y(v * vPhase(P, i * .12, i * .12 + .45)); return path(`M${x} 196 V${y}`, color, 3, 'opacity=".5"') + basketball(x, y, 13) + tx(x, y + (v > 15 ? 34 : -19), v, 21, color); }).join('') + tx(x0 + 148, 226, name, 23, color);
      return { h: 236, svg: side(14, [10, 11, 9, 10, 10], TEAL, say('Ali', 'علي', 'Ali', 'Ali')) + side(330, [2, 20, 4, 18, 6], RED, say('Hassan', 'حسن', 'Hassan', 'Hassan')) };
    },
    'museum-visitors': P => {
      const p = vPhase(P, .2, .8), group = (x0, sketch) => times(20, i => { const x = x0 + 26 + i % 7 * 38, y = 116 + Math.floor(i / 7) * 52, artist = i < sketch; return person(x, y, artist ? AMBER : '#94a3b8', .9) + (artist ? `<g opacity="${p}">` + box(x + 5, y - 28, 14, 17, '#fff', 1, 'stroke="#64748b" stroke-width="1.5"') + path(`M${x + 8} ${y - 16} l4 -7 4 5`, RED, 2) + '</g>' : ''); });
      return { h: 286, svg: box(14, 50, 296, 186, 'rgba(245,158,11,.16)', 10) + box(330, 50, 296, 186, SOFT, 10) + sun(56, 26, 9) + tx(178, 34, say('Morning: 20', 'الصباح: ٢٠', 'Mañana: 20', 'Matin : 20'), 22) + tx(478, 34, say('Afternoon: 20', 'بعد الظهر: ٢٠', 'Tarde: 20', 'Après-midi : 20'), 22) + group(20, 12) + group(336, 0) + tx(320, 270, say('sketching in the morning: 12', 'رسموا في الصباح: ١٢', 'dibujaron por la mañana: 12', 'dessin le matin : 12'), 22, 'var(--ink)') };
    },
    'weather-month': P => {
      const p = 30 * vPhase(P, .05, .95), warm = ['#fde68a', '#fcd34d', '#fbbf24', '#f59e0b', '#f97316'];
      return { h: 244, svg: path('M76 210 V128 M124 210 V128', MUTED, 5) + box(48, 52, 104, 78, '#fff', 4, 'stroke="#64748b" stroke-width="3"') + path('M58 68 H142 M58 82 H142 M58 96 H142 M58 110 H142', '#94a3b8', 3) + fill('M38 54 L100 24 L162 54 Z', '#e2e8f0', 'stroke="#64748b" stroke-width="3"') + thermometer(100, 62, 112, 104, 1, 24, RED) + sun(200, 38, 14) + path('M20 210 H190', GRASS, 6) + tx(104, 234, say('noon', 'الظهر', 'mediodía', 'midi'), 21) +
        box(246, 14, 372, 200, '#fff', 8, 'stroke="#64748b" stroke-width="3"') + times(30, i => { const x = 262 + i % 6 * 58, y = 26 + Math.floor(i / 6) * 37, odd = i === 21; return box(x, y, 51, 31, odd ? '#3b82f6' : warm[Math.min(4, Math.floor(i / 7) + (i % 3 === 0 ? 1 : 0))], 4, `opacity="${i < p ? 1 : .12}"`) + (odd ? `<g opacity="${i < p ? 1 : 0}">` + frame(x - 4, y - 4, 59, 39, RED, 7) + '</g>' : ''); }) + tx(432, 234, say('30 days', '٣٠ يوماً', '30 días', '30 jours'), 21) };
    },
    'loaf-stacks': P => {
      const counts = [21, 136, 341, 341, 136, 21], loaf = (x, y) => box(x - 32, y - 10, 64, 10, BREAD, 5, 'stroke="#8a5a2b" stroke-width="1"');
      return { h: 300, svg: path('M20 240 H620', WOOD, 7) + counts.map((c, i) => { const x = 70 + i * 100, n = Math.round(c / 20), shown = n * vPhase(P, .05, .95); return times(n, k => k < shown ? loaf(x, 236 - k * 11) : '') + tx(x, 226 - n * 11, c, 22) + tx(x, 266, 485 + i * 5, 20, MUTED); }).join('') + times(5, i => path(`M${120 + i * 100} 240 v8`, MUTED, 2)) + tx(320, 290, say('from this weight (g), 5 g per stack', 'كل كومة تبدأ من هذا الوزن (غ) وعرضها ٥ غ', 'desde este peso (g), 5 g por pila', 'à partir de ce poids (g), 5 g par pile'), 20, MUTED) };
    },
    'week-temperatures': P => {
      const days = [31, 33, 34, 30, 28, 29, 32], names = [['Mon', 'الاثنين', 'lun', 'lun'], ['Tue', 'الثلاثاء', 'mar', 'mar'], ['Wed', 'الأربعاء', 'mié', 'mer'], ['Thu', 'الخميس', 'jue', 'jeu'], ['Fri', 'الجمعة', 'vie', 'ven'], ['Sat', 'السبت', 'sáb', 'sam'], ['Sun', 'الأحد', 'dom', 'dim']];
      return { h: 238, svg: days.map((t, i) => { const x = 48 + i * 91, color = t === 34 ? RED : t === 28 ? BLUE : AMBER, now = mix(24, t, vPhase(P, i * .08, i * .08 + .5)); return thermometer(x, 40, 176, 176, 12.4, now - 24, color) + tx(x, 28, t, 23, t === 34 ? RED : t === 28 ? MAIN : INK) + tx(x, 226, say(...names[i]), 20); }).join('') };
    },
    'score-spinner': P => {
      const cx = 170, cy = 114, r = 96, a = 1035 * vPhase(P, 0, .9) + 90;   // stops at 45°, on the sector worth 6
      return { h: 226, svg: [0, 90, 180, 270].map(d => fill(`M${cx} ${cy} L${polar(cx, cy, r, d)} A${r} ${r} 0 0 0 ${polar(cx, cy, r, d + 90)} Z`, d ? '#c7d2fe' : '#5eead4', 'stroke="#475569" stroke-width="2.5"') + (([x, y]) => ink(x, y + 10, d ? 0 : 6, 30))(polar(cx, cy, 64, d + 45))).join('') + arrow(...polar(cx, cy, 24, a + 180), ...polar(cx, cy, 44, a), RED, 6) + dot(cx, cy, 9, '#1f2937') +
        [[0, 0], [1, 0], [2, 0], [3, 6]].map(([i, v]) => dot(366 + i * 74, 84, 29, v ? '#5eead4' : '#c7d2fe', 'stroke="#475569" stroke-width="2"') + ink(366 + i * 74, 94, v, 27)).join('') + tx(477, 154, say('4 equal sectors', '٤ قطاعات متساوية', '4 sectores iguales', '4 secteurs égaux'), 22) + tx(477, 188, say('3 give 0, 1 gives 6', '٣ تعطي ٠، وواحد يعطي ٦', '3 dan 0 y 1 da 6', '3 donnent 0, 1 donne 6'), 21, MUTED) };
    },
    'circle-cuts': P => {
      const at6 = [8, 62, 131, 186, 236, 305], pick = { 2: [20, 200], 3: [90, 210, 330], 4: [45, 135, 225, 315], 5: [90, 162, 234, 306, 18], 6: at6 };
      return { h: 184, svg: [2, 3, 4, 5, 6].map((n, i) => { const x = 66 + i * 127, y = 66, p = vPhase(P, i * .15, i * .15 + .35), pts = pick[n].map(a => polar(x, y, 54, a)); let lines = ''; pts.forEach((a, j) => pts.slice(j + 1).forEach(b => { lines += path(`M${a} L${[mix(a[0], b[0], p), mix(a[1], b[1], p)]}`, '#b45309', 2); }));
        return dot(x, y, 54, '#fde9c9', 'stroke="#92400e" stroke-width="3"') + lines + pts.map(a => dot(...a, 5.5, n === 6 ? RED : MAIN)).join('') + tx(x, 150, [2, 4, 8, 16, 31][i], 27, n === 6 ? RED : INK) + (n === 6 ? tx(x, 178, say('not 32!', 'ليس ٣٢!', '¡no 32!', 'pas 32 !'), 20, RED) : ''); }).join('') };
    },
    'lock-dials': P => {
      const p = vPhase(P, 0, .9), code = [3, 8, 0, 5];
      return { h: 254, svg: path('M112 96 V60 q0 -46 56 -46 t56 46 V96', '#64748b', 15) + box(54, 92, 228, 124, GOLD, 16, 'stroke="#a16207" stroke-width="3"') + code.map((d, i) => { const now = d * p, x = 70 + i * 51, base = Math.floor(now), f = now - base; return `<clipPath id="dial${i}"><rect x="${x}" y="106" width="44" height="96" rx="5"/></clipPath>` + box(x, 106, 44, 96, '#fffdf5', 5, 'stroke="#713f12" stroke-width="2"') + `<g clip-path="url(#dial${i})">` + [-1, 0, 1, 2].map(k => ink(x + 22, 164 + (k - f) * 34, (base + k + 10) % 10, k ? 21 : 29, k ? '#94a3b8' : '#17213d')).join('') + '</g>'; }).join('') + path('M58 154 h8 M270 154 h8', RED, 5) +
        tx(168, 244, '10 × 10 × 10 × 10', 23) + dot(456, 104, 66, CARD, `stroke="${INK}" stroke-width="6"`) + box(446, 22, 20, 14, INK, 3) + times(12, i => path(`M${polar(456, 104, 52, i * 30)} L${polar(456, 104, 58, i * 30)}`, MUTED, 3)) + path(`M456 104 L${polar(456, 104, 48, 90 - 330 * p)}`, RED, 4) + dot(456, 104, 6, RED) + tx(456, 208, say('one try every second', 'محاولة كل ثانية', 'un intento por segundo', 'un essai par seconde'), 22) };
    },
    'outfits': P => {
      const shirt = (x, y, c) => at(x, y, fill('M-9 0 L-22 8 L-17 20 L-11 17 V36 H11 V17 L17 20 L22 8 L9 0 Q0 8 -9 0 Z', c, 'stroke="#1f2937" stroke-width="1.5" stroke-linejoin="round"')), trousers = (x, y, c) => at(x, y, fill('M-11 0 H11 L14 36 H3 L0 12 L-3 36 H-14 Z', c, 'stroke="#1f2937" stroke-width="1.5" stroke-linejoin="round"'));
      const tops = [RED, TEAL, AMBER], legs = ['#1e3a8a', '#8b5a2b', '#94a3b8', '#4b5563'];
      return { h: 322, svg: box(116, 58, 420, 252, SOFT, 10) + legs.map((c, j) => trousers(180 + j * 98, 10, c)).join('') + tops.map((t, i) => shirt(76, 82 + i * 84, t) + legs.map((c, j) => { const p = vPhase(P, (i * 4 + j) * .06, (i * 4 + j) * .06 + .25); return `<g opacity="${p}">` + trousers(180 + j * 98, 98 + i * 84, c) + shirt(180 + j * 98, 64 + i * 84, t) + '</g>'; }).join('')).join('') + tx(588, 178, '3 × 4', 24) + tx(588, 210, '= 12', 26, RED) };
    },
    'delivery-map': P => {
      const S = { A: [120, 70], B: [320, 60], C: [530, 92], D: [430, 214], E: [170, 214] }, route = ['B', 'C', 'D', 'E', 'A', 'B', 'D'], p = vPhase(P, 0, .97) * 6, i = Math.min(5, Math.floor(p)), a = S[route[i]], b = S[route[i + 1]], f = p >= 6 ? 1 : p - i;
      const deg = { A: 2, B: 3, C: 2, D: 3, E: 2 };
      return { h: 290, svg: box(0, 0, 640, 290, GRASS, 14, 'fill-opacity=".28"') + route.slice(1).map((n, k) => path(`M${S[route[k]]} L${S[n]}`, ROAD, 18) + path(`M${S[route[k]]} L${S[n]}`, k < p ? AMBER : '#fff', 3, k + 1 <= p ? '' : 'stroke-dasharray="10 9"')).join('') + tree(300, 150) + tree(590, 210) + tree(50, 160) + tree(240, 120, .8) +
        Object.entries(S).map(([n, [x, y]]) => { const odd = deg[n] % 2; return box(x - 30, y - 18, 60, 40, '#f3e3cf', 4, `stroke="${odd ? RED : '#64748b'}" stroke-width="3"`) + times(4, k => box(x - 33 + k * 16.5, y - 28, 16.5, 13, k % 2 ? '#fff' : odd ? RED : BLUE, 2)) + ink(x, y + 13, n, 23) + dot(x + 42, y - 24, 15, odd ? RED : BLUE) + tx(x + 42, y - 17, deg[n], 20, '#fff'); }).join('') + truck(mix(a[0], b[0], f), mix(a[1], b[1], f) + (p >= 6 ? 58 : 14), .95) };
    },
    'savings-weeks': P => ({ h: 254, svg: path('M14 196 H626', MUTED, 3) + times(12, i => { const x = 40 + i * 51, shown = (i + 1) * vPhase(P, i * .05, i * .05 + .4); return times(i + 1, k => k < shown ? box(x - 19, 184 - k * 12, 38, 11, GOLD, 4, 'stroke="#7c5a0a" stroke-width="1"') : '') + tx(x, 176 - i * 12, 10 * (i + 1), 20) + tx(x, 218, i + 1, 20, MUTED); }) + tx(92, 30, say('Total', 'المجموع', 'Total', 'Total'), 22) + tx(92, 72, '780', 32, MAIN) + tx(320, 246, say('week', 'الأسبوع', 'semana', 'semaine'), 21, MUTED) }),
    /* ---- models, matrices and numerical methods ---- */
    'juice-shops': P => {
      const cup = (x, y, s) => at(x, y, fill('M-13 -38 H13 L9 0 H-9 Z', '#fff', 'stroke="#64748b" stroke-width="2"') + fill('M-11.6 -28 H11.6 L8.6 -2 H-8.6 Z', '#fb923c') + path('M3 -38 L9 -56', RED, 3), `scale(${s})`);
      const store = (cx, name, small, large, total, color, from) => shop(cx, 118, color, 150) + tx(cx, 26, name, 23) + cup(cx - 118, 178, .8) + tx(cx - 60, 172, `${small} × 8`, 22) + cup(cx + 36, 178, 1.15) + tx(cx + 98, 172, `${large} × 12`, 22) + `<g opacity="${vPhase(P, from, from + .5)}">` + tx(cx, 216, `${small * 8} + ${large * 12} = ${total}`, 24, color === BLUE ? MAIN : GREEN) + '</g>';
      return { h: 228, svg: store(160, say('Branch 1', 'الفرع ١', 'Sucursal 1', 'Magasin 1'), 30, 20, 480, BLUE, 0) + store(480, say('Branch 2', 'الفرع ٢', 'Sucursal 2', 'Magasin 2'), 25, 40, 680, GREEN, .4) };
    },
    'cafe-queue': P => {
      const minutes = 12 * vPhase(P, 0, .95), C = [BLUE, PURPLE, AMBER, GREEN, '#db2777'];
      const line = (y, baristas) => { const waiting = Math.max(1, Math.floor(minutes) - Math.floor(minutes * baristas / 1.5)); return box(24, y - 34, 120, 40, WOOD, 4) + times(baristas, i => person(56 + i * 48, y - 32, '#475569', .9)) + `<text x="122" y="${y - 40}" font-size="24" text-anchor="middle">☕</text>` + path(`M20 ${y + 6} H470`, MUTED, 3) + times(waiting, i => person(178 + i * 42, y + 4, C[i % 5], 1)) + tx(552, y - 24, say(baristas + (baristas > 1 ? ' baristas' : ' barista'), baristas > 1 ? 'عاملان' : 'عامل واحد', baristas + (baristas > 1 ? ' baristas' : ' barista'), baristas + (baristas > 1 ? ' baristas' : ' barista')), 22) + tx(552, y + 6, (baristas > 1 ? '1.33 > 1' : '0.67 < 1'), 22, baristas > 1 ? GREEN : RED); };
      return { h: 224, svg: line(92, 1) + line(206, 2) };
    },
    'rival-shops': P => {
      const p = vPhase(P, .1, .8), tag = (x, y, label, color, turn) => at(x, y, fill('M-66 -17 H54 L70 0 L54 17 H-66 Z', '#fffdf5', `stroke="${color}" stroke-width="3" stroke-linejoin="round"`) + dot(56, 0, 3.5, color) + ink(-6, 7, label, 20), `rotate(${turn})`, p);
      const handset = x => box(x - 11, 116, 22, 40, '#1f2937', 4) + box(x - 8, 121, 16, 27, SEA, 1), keep = say('keep', 'يُبقي', 'mantener', 'garder'), cut = say('cut', 'يخفّض', 'rebajar', 'baisser');
      const side = (cx, color, name) => shop(cx, 172, color, 190) + tx(cx, 80, name, 23) + handset(cx - 40) + tag(cx - 70, 204, keep, GREEN, 0) + tag(cx + 76, 204, cut, RED, 0);
      return { h: 236, svg: path('M0 174 H640', MUTED, 4) + side(160, BLUE, say('Shop A', 'المتجر أ', 'Tienda A', 'Magasin A')) + side(480, TEAL, say('Shop B', 'المتجر ب', 'Tienda B', 'Magasin B')) + tx(320, 46, '?', 40, MAIN) + path('M300 40 Q240 14 196 50 M340 40 Q400 14 444 50', MUTED, 3, DASH) + person(306, 172, AMBER, 1) + person(336, 172, PURPLE, 1) };
    },
    'exam-calendar': P => {
      const shown = 100 * vPhase(P, 0, .95), names = [['Tue', 'الثلاثاء', 'mar', 'mar'], ['Wed', 'الأربعاء', 'mié', 'mer'], ['Thu', 'الخميس', 'jue', 'jeu'], ['Fri', 'الجمعة', 'vie', 'ven'], ['Sat', 'السبت', 'sáb', 'sam'], ['Sun', 'الأحد', 'dom', 'dim'], ['Mon', 'الاثنين', 'lun', 'lun']], S = 31;
      return { h: 278, svg: names.map((n, r) => tx(54, 38 + r * S, say(...n), 20, r === 1 ? RED : INK)).join('') + times(100, i => { const x = 108 + Math.floor(i / 7) * 33, y = 16 + i % 7 * S; return box(x, y, 29, 27, i === 99 ? RED : i % 7 === 6 ? AMBER : SOFT, 4, `stroke="${LINE}" opacity="${i < shown ? 1 : .15}"`); }) + (shown > 99.5 ? '<text x="585" y="67" font-size="19" text-anchor="middle" style="font-size:19px">📝</text>' : '') + path(`M108 242 v8 H${108 + 14 * 33 - 4} v-8 M574 242 v8 h23 v-8`, MUTED, 3) + tx(337, 274, say('14 full weeks = 98 days', '١٤ أسبوعاً كاملاً = ٩٨ يوماً', '14 semanas = 98 días', '14 semaines = 98 jours'), 21) + tx(586, 274, '+ 2', 22, RED) };
    },
    'locked-parcel': P => {
      const x = mix(170, 392, vPhase(P, .1, .9));
      return { h: 216, svg: box(26, 60, 118, 76, '#1f2937', 6) + box(33, 67, 104, 62, '#dbeafe', 2) + fill('M10 138 H160 L150 152 H20 Z', '#94a3b8') + box(50, 80, 70, 40, BLUE, 5) + box(50, 88, 70, 8, '#1e3a8a') + box(57, 104, 24, 6, '#fff', 2) + path('M168 108 H446', MUTED, 4, DASH) + shop(540, 152, TEAL, 140) +
        box(x, 84, 64, 46, '#fde9c9', 4, 'stroke="#92400e" stroke-width="2.5"') + path(`M${x} 86 L${x + 32} 110 L${x + 64} 86`, '#92400e', 2.5) + path(`M${x + 22} 104 v-10 q0 -12 10 -12 t10 12 v10`, '#475569', 5) + box(x + 16, 102, 32, 24, GOLD, 4, 'stroke="#a16207" stroke-width="2"') + dot(x + 32, 113, 3.5, '#5b3a04') +
        person(300, 204, '#475569', 1.25) + box(289, 144, 22, 8, '#1f2937', 3) + tx(356, 176, '?', 32, RED) + tx(85, 182, say('Your card', 'بطاقتك', 'Tu tarjeta', 'Votre carte'), 21) + tx(540, 182, say('The shop', 'المتجر', 'La tienda', 'La boutique'), 21) + tx(310, 58, say('locked message', 'رسالة مقفلة', 'mensaje cifrado', 'message chiffré'), 21) };
    },
    'guess-the-number': P => {
      const X = v => 34 + v * .572, rows = [[1, 1000, 500], [501, 1000, 750], [501, 749, 625]], bubble = (x, y, w, s, color) => box(x - w / 2, y - 24, w, 36, CARD, 14, `stroke="${color}" stroke-width="3"`) + tx(x, y + 2, s, 21, color);
      return { h: 276, svg: person(56, 96, TEAL, 1.6) + person(584, 96, PURPLE, 1.6) + bubble(156, 46, 110, '500?', TEAL) + bubble(462, 46, 146, say('Higher!', 'أعلى!', '¡Más alto!', 'Plus grand !'), PURPLE) + rows.map(([a, b, g], i) => { const y = 122 + i * 53, p = vPhase(P, i * .3, i * .3 + .35); return box(X(0), y, 572, 20, SOFT, 5, `stroke="${LINE}"`) + `<g opacity="${p}">` + box(X(a), y, X(b) - X(a), 20, [TEAL, BLUE, AMBER][i], 5) + path(`M${X(g)} ${y - 5} v30`, RED, 5) + tx(X(g), y + 41, g, 20, RED) + '</g>'; }).join('') + tx(42, 164, '1', 20, MUTED) + tx(592, 164, '1000', 20, MUTED) };
    },
    'sprint-camera': P => {
      const p = vPhase(P, .05, .6), z = vPhase(P, .5, .95), x0 = 170;
      return { h: 268, svg: box(0, 66, 640, 44, '#c2643f') + path('M0 66 H640 M0 88 H640 M0 110 H640', '#fff', 2) + box(20, 14, 52, 32, '#475569', 5) + fill('M72 24 l18 -9 v30 l-18 -9 Z', '#475569') + dot(34, 22, 4, RED) + `<g opacity=".4">${runner(x0, 100, RED, 1.15)}</g>` + runner(mix(x0, 500, p), 100, RED, 1.15) + tx(x0, 34, '2.0 s', 22) + tx(500, 34, '2.1 s', 22) +
        [[330, '0.1 s', '1.02 m', '10.2'], [150, '0.01 s', '0.1001 m', '10.01'], [60, '0.001 s', '0.010001 m', '10.001']].map(([w, t, d, v], i) => { const y = 142 + i * 38; return `<g opacity="${i ? z : 1}">` + path(`M${x0} ${y - 9} v18 M${x0} ${y} H${x0 + w} M${x0 + w} ${y - 9} v18`, [BLUE, TEAL, PURPLE][i], 4) + tx(84, y + 7, t, 21) + (i ? '' : box(x0 + w / 2 - 46, y - 14, 92, 28, CARD)) + tx(i ? x0 + w + 82 : x0 + w / 2, y + 7, d, 21, [BLUE, TEAL, PURPLE][i]) + tx(590, y + 7, v, 23, RED) + '</g>'; }).join('') + tx(536, 256, say('speed (m/s)', 'السرعة (م/ث)', 'velocidad (m/s)', 'vitesse (m/s)'), 20, RED) };
    },
    'fence-gardens': P => {
      const S = 4.2, garden = (x, l, w, i) => { const p = vPhase(P, i * .22, i * .22 + .4), W = l * S, H = w * S, y = 136 - H, best = l === w; return `<g opacity="${p}">` + box(x, y, W, H, GRASS) + times(Math.floor(W / 12 - .2), k => path(`M${x + 6 + k * 12} ${y - 4} v8 M${x + 6 + k * 12} ${y + H - 4} v8`, WOOD, 3)) + frame(x, y, W, H, WOOD, 0, 'none', 3) + (best ? tree(x + 30, y + 54, .9) + tree(x + 72, y + 88, .9) : l === 35 ? tree(x + 40, y + 48, .8) + tree(x + 106, y + 48, .8) : '') + '</g>' + tx(x + W / 2, 170, `${l} × ${w}`, 22) + tx(x + W / 2, 200, q(l * w, 'm²'), 24, best ? GREEN : INK); };
      return { h: 212, svg: garden(20, 45, 5, 0) + garden(260, 35, 15, 1) + garden(472, 25, 25, 2) };
    },
    'recovery-groups': P => {
      const face = (x, y, well) => dot(x, y, 10, well ? '#6ee7b7' : '#cbd5e1', `stroke="${well ? GREEN : '#64748b'}" stroke-width="1.5"`) + dot(x - 3.5, y - 2, 1.4, '#1f2937') + dot(x + 3.5, y - 2, 1.4, '#1f2937') + path(well ? `M${x - 4} ${y + 3} q4 4 8 0` : `M${x - 4} ${y + 5} h8`, '#1f2937', 1.5);
      const group = (x0, well, name) => times(100, i => face(x0 + i % 10 * 25, 54 + Math.floor(i / 10) * 23, i < well * vPhase(P, .05, .95))) + tx(x0 + 112, 30, name, 23) + tx(x0 + 112, 304, `${well} / 100`, 26, GREEN);
      return { h: 312, svg: group(48, 62, '💊 ' + say('Medicine', 'الدواء', 'Medicamento', 'Médicament')) + group(368, 50, say('Placebo', 'دواء وهمي', 'Placebo', 'Placebo')) };
    },
    'calculator-guesses': P => {
      const g = ['2.5', '1.65', '1.43106', '1.41431', '1.41421'], X = v => 240 + (v - 1.35) * 300, root = X(1.41421);
      return { h: 262, svg: box(24, 14, 150, 230, '#334155', 14) + box(38, 28, 122, 50, '#d9f0dc', 5) + ink(99, 61, P > .85 ? '1.41421' : '√2', 24) + times(16, i => box(38 + i % 4 * 32, 94 + Math.floor(i / 4) * 36, 26, 26, i === 15 ? AMBER : i % 4 === 3 ? '#818cf8' : '#e2e8f0', 5)) + path(`M${root} 14 V238`, GREEN, 3, DASH) + tx(root + 6, 258, '√2', 22, GREEN) +
        g.map((v, i) => { const y = 30 + i * 47, x = X(+v), p = vPhase(P, i * .18, i * .18 + .25); return `<g opacity="${p}">` + (i ? path(`M${X(+g[i - 1])} ${y - 38} L${x + (i < 3 ? 8 : 4)} ${y - 9}`, MUTED, 2.5) : '') + dot(x, y, 9, RED) + tx(x + (i ? 66 : -44), y + 8, v, 22) + '</g>'; }).join('') };
    },
    'square-room': P => {
      const S = 128, x = 90, y = 214, p = vPhase(P, .1, .9), side = v => v * S;
      return { h: 254, svg: box(x, y - side(1.4142), side(1.4142), side(1.4142), '#f3e3cf', 0, `stroke="${INK}" stroke-width="7"`) + times(5, i => path(`M${x + 4} ${y - 30 - i * 34} H${x + side(1.4142) - 4}`, '#dcc4a3', 2)) + box(x + 20, y - 82, 62, 58, BLUE, 6, 'fill-opacity=".75"') + box(x + 24, y - 78, 54, 16, '#fff', 4) + dot(x + 140, y - 120, 22, WOOD) + ink(x + 118, y - 40, language === 'ar' ? '٢ م²' : '2 m²', 27) + box(x, y + 10, side(1.4142) * p, 12, GOLD, 2, 'stroke="#a16207" stroke-width="1.5"') + tx(x + 91, y + 38, say('? m', '؟ م', '? m', '? m'), 22, RED) +
        [['1.4', '1.96', '<', BLUE], ['1.5', '2.25', '>', RED], ['1.41', '1.9881', '<', BLUE], ['1.414', '1.9994', '<', BLUE]].map(([a, b, sign, c], i) => `<g opacity="${vPhase(P, i * .2, i * .2 + .3)}">` + tx(462, 56 + i * 48, `${a} × ${a} ${i > 2 ? '≈' : '='} ${b}`, 22, c) + '</g>').join('') };
    },
    'pool-depths': P => {
      const X = v => 60 + v * 52, D = [1, 1.4, 2, 2.6, 2.8], top = 54, S = 52, pts = D.map((d, i) => [X(i * 2.5), top + d * S]);
      const floor = `C${X(1)} ${pts[0][1] + 6} ${X(1.6)} ${pts[1][1] - 8} ${pts[1]} S${X(4.2)} ${pts[2][1] - 16} ${pts[2]} S${X(6.7)} ${pts[3][1] - 6} ${pts[3]} S${X(9.2)} ${pts[4][1]} ${pts[4]}`;
      return { h: 274, svg: fill(`M20 ${top - 12} H${X(0)} V${pts[0][1]} ${floor} V${top - 12} H620 V236 H20 Z`, '#cbb99d') + fill(`M${X(0)} ${top} V${pts[0][1]} ${floor} V${top} Z`, SEA, 'fill-opacity=".75"') + path(`M${X(0)} ${top - 12} V${pts[0][1]} ${floor} V${top - 12}`, '#475569', 4) + dot(330, top - 5, 9, SKIN) + path(`M318 ${top + 5} L286 ${top + 10} M324 ${top + 3} L348 ${top - 12}`, RED, 8) +
        D.map((d, i) => { const [x, y] = pts[i], p = vPhase(P, i * .15, i * .15 + .3), lx = x + (i === 4 ? -30 : 30); return path(`M${x} ${top} V${mix(top, y, p)}`, RED, 4) + `<g opacity="${p}">` + box(lx - 23, top + 22, 46, 28, '#fff', 6, 'fill-opacity=".88"') + ink(lx, top + 43, d.toFixed(1), 21) + '</g>' + tx(x, 262, i * 2.5, 21); }).join('') + tx(320, 24, say('depth in metres, every 2.5 m', 'العمق بالمتر كل ٢٫٥ م', 'profundidad en metros, cada 2.5 m', 'profondeur en mètres, tous les 2.5 m'), 21) };
    },
    'ship-log': P => {
      const pts = [[50, 218], [170, 184], [290, 134], [410, 66]], p = vPhase(P, .02, .95) * 3, i = Math.min(2, Math.floor(p)), f = p >= 3 ? 1 : p - i, x = mix(pts[i][0], pts[i + 1][0], f), y = mix(pts[i][1], pts[i + 1][1], f);
      return { h: 262, svg: box(0, 0, 640, 262, SEA, 14, 'fill-opacity=".28"') + times(9, k => path(`M${30 + k % 3 * 220 + Math.floor(k / 3) * 30} ${30 + Math.floor(k / 3) * 100} q9 -8 18 0 t18 0`, SEA, 3)) + path('M50 218 C170 190 300 126 424 20', GREEN, 4, DASH) + pts.slice(1).map((b, k) => k < p ? path(`M${pts[k]} L${k + 1 <= p ? b : [x, y]}`, RED, 5) : '').join('') + pts.map((a, k) => k <= p + .01 ? dot(...a, 8, INK) + tx(a[0] + (k > 2 ? 40 : 26), a[1] + 30, say(`${k} h`, `${num(k)} س`, `${k} h`, `${k} h`), 21) : '').join('') + boat(x, y - 6, -20, .8) +
        dot(556, 90, 50, CARD, `stroke="${INK}" stroke-width="4"`) + times(8, k => path(`M${polar(556, 90, 40, k * 45)} L${polar(556, 90, 46, k * 45)}`, MUTED, 3)) + arrow(...polar(556, 90, 26, 210), ...polar(556, 90, 34, 30), RED, 5) + tx(530, 172, say('speed + heading', 'السرعة والاتجاه', 'velocidad y rumbo', 'vitesse et cap'), 21) };
    },
    'cooling-tea': P => ({ h: 232, svg: path('M16 172 H624', WOOD, 8) + [[0, 90], [10, 54], [20, 37], [40, 24]].map(([m, t], i) => {
      const x = 76 + i * 158, heat = (t - 20) / 70, puffs = [3, 2, 1, 0][i], p = vPhase(P, i * .18, i * .18 + .35);
      return `<g opacity="${p}">` + times(puffs, k => path(`M${x - 24 + k * 20 + (3 - puffs) * 6} 88 q-9 -12 0 -23 t0 -${10 + 14 * heat}`, '#94a3b8', 4, `opacity="${.45 + .5 * heat}"`)) + path(`M${x + 36} 112 q26 -2 24 18 t-32 20`, MUTED, 6) + fill(`M${x - 42} 100 H${x + 42} Q${x + 40} 166 ${x + 16} 166 H${x - 16} Q${x - 40} 166 ${x - 42} 100 Z`, '#fff', 'stroke="#64748b" stroke-width="3"') + oval(x, 101, 41, 9, '#b45309', 'stroke="#64748b" stroke-width="2.5"') + ink(x, 144, `${t} °C`, 22, ['#b91c1c', '#c2410c', '#a16207', '#1d4ed8'][i]) + '</g>' + tx(x, 206, q(m, 'min'), 22);
    }).join('') }),
    'city-suburbs': P => {
      const steps = [[say('start', 'البداية', 'inicio', 'départ'), 600, 400], [say('year 5', 'السنة ٥', 'año 5', 'an 5'), 452, 548], [say('long run', 'أخيراً', 'al final', 'à la fin'), 333, 667]];
      return { h: 288, svg: tower(60, 116, 44, 92, '#7c8db5') + tower(108, 116, 36, 66, '#94a3b8') + tower(148, 116, 46, 104, '#64748b') + house(470, 116, '#e8875b', 1.05) + house(528, 116, '#60a5fa', 1.05) + house(586, 116, '#86b98a', 1.05) + tree(432, 116, .8) + path('M20 117 H620', MUTED, 3) + arrow(214, 46, 402, 46, RED, 5) + arrow(402, 94, 214, 94, BLUE, 5) + tx(308, 32, '10%', 23, RED) + tx(308, 82, '5%', 23, MAIN) +
        steps.map(([name, city, out], i) => { const y = 134 + i * 50, w = .478, p = vPhase(P, i * .28, i * .28 + .35), prev = i ? steps[i - 1][1] : 600, c = mix(prev, city, p) * w; return `<g opacity="${i ? p : 1}">` + tx(72, y + 28, name, 21) + box(142, y, c, 42, '#64748b', 4) + box(142 + c + 2, y, 1000 * w - c - 2, 42, '#c2643f', 4) + tx(142 + city * w / 2, y + 29, city, 22, '#fff') + tx(142 + (city + out / 2) * w, y + 29, out, 22, '#fff') + '</g>'; }).join('') };
    },
    'fish-years': P => ({ h: 202, svg: [[50, 5], [80, 8], [51.2, 5], [80, 8], [51.3, 5]].map(([v, n], i) => {
      const x = 66 + i * 127, p = vPhase(P, i * .16, i * .16 + .3);
      return fill(`M${x - 58} 52 q14 -9 29 0 t29 0 t29 0 t29 0 V122 q0 18 -18 18 h-80 q-18 0 -18 -18 Z`, SEA, 'fill-opacity=".45"') + path(`M${x - 44} 138 q-6 -10 0 -20 t0 -18`, '#2f855a', 4) + `<g opacity="${p}">` + times(n, k => fish(x - 24 + k % 3 * 30 - (Math.floor(k / 3) % 2) * 6, 72 + Math.floor(k / 3) * 24, k % 2 ? '#f97316' : '#fb923c', k % 2 ? -1 : 1)) + '</g>' + tx(x, 32, v + '%', 22, n > 6 ? MAIN : RED) + tx(x, 184, say(`year ${i + 1}`, `السنة ${num(i + 1)}`, `año ${i + 1}`, `an ${i + 1}`), 21);
    }).join('') })
  };
  return Object.assign((b, P) => scenes[b.scene](P), { scenes });
})();
