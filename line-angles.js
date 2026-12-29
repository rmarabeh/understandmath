/* Diagrams for crossing lines and a transversal through two lines. */
function lineAnglePoint([x, y], radius, degrees) {
  const angle = degrees * Math.PI / 180;
  return [x + radius * Math.cos(angle), y - radius * Math.sin(angle)];
}

function lineAngleCrossing(center, baseAngle, crossingAngle, labels) {
  const [x, y] = center;
  const rays = [baseAngle, crossingAngle, baseAngle + 180, crossingAngle + 180, baseAngle + 360];
  return labels.map((label, i) => {
    const start = lineAnglePoint(center, 22, rays[i]);
    const end = lineAnglePoint(center, 22, rays[i + 1]);
    const [tx, ty] = lineAnglePoint(center, 34, (rays[i] + rays[i + 1]) / 2);
    const color = i % 2 ? 'var(--predict-ink)' : 'var(--primary-text)';
    return `<path d="M${x} ${y} L${start.join(' ')} A22 22 0 0 0 ${end.join(' ')} Z" fill="${color}" fill-opacity=".18" stroke="${color}"/>
      <text x="${tx}" y="${ty}" fill="currentColor" text-anchor="middle" dominant-baseline="central" font-size="13">${label}</text>`;
  }).join('');
}

concept('perpendicular-lines',
  'When you widen angle A, which opening widens with it? When do all four match?',
  'عندما توسّع الزاوية A، فأيّ زاوية تتّسع معها؟ ومتى تتساوى الزوايا الأربع؟',
  'A half-turn swaps A with C and B with D. A and B always make a straight angle. They are equal only when each measures 90°.',
  'يبدّل نصف دورة بين A وC وبين B وD. وتكوّن A وB دائماً زاوية مستقيمة. وتتساويان فقط عندما يكون قياس كل منهما ٩٠°.',
  'A crossing has one angle of 42°. Find the other three without measuring.',
  'في تقاطع مستقيمين زاوية قياسها ٤٢°. أوجد قياسات الزوايا الثلاث الأخرى دون قياسها.', 'Cuando abres el ángulo A, ¿qué abertura se abre con él? ¿Cuándo coinciden los cuatro?', 'Media vuelta intercambia A con C y B con D. A y B siempre forman un ángulo llano. Solo son iguales cuando cada uno mide 90°.', 'En un cruce hay un ángulo de 42°. Halla los otros tres sin medir.', 'Quand vous ouvrez l’angle A, quelle ouverture s’élargit avec lui ? Quand les quatre sont-elles égales ?', 'Un demi-tour échange A avec C et B avec D. A et B forment toujours un angle plat. Ils ne sont égaux que si chacun mesure 90°.', 'Un croisement a un angle de 42°. Trouvez les trois autres sans mesurer.');

concept('parallel-lines',
  'With the bottom line level, compare A with E, C with E, and D with E. Predict which relationships change when you tilt the bottom line.',
  'عندما يكون المستقيم السفلي أفقياً، قارن A مع E، وC مع E، وD مع E. توقّع أيّ العلاقات تتغيّر عند إمالة المستقيم السفلي.',
  'With zero tilt, A and E are corresponding, C and E are alternate interior, and D and E are same-side interior. Tilting the bottom line changes its angles at that crossing. Each crossing still has equal vertical angles and linear pairs that add to 180°.',
  'عندما يكون الميل صفراً، تكون A وE متناظرتين، وC وE متبادلتين داخلياً، وD وE داخليتين على الجهة نفسها. تغيّر إمالة المستقيم السفلي قياسات زواياه عند تقاطعه. وتبقى الزوايا المتقابلة بالرأس متساوية، ويبقى مجموع كل زوج خطي ١٨٠° عند كل تقاطع.',
  'If A and E are both 90°, what can you conclude about the two lines? Why?',
  'إذا كان قياس كل من A وE يساوي ٩٠°، فماذا تستنتج عن المستقيمين؟ ولماذا؟', 'Con la recta inferior horizontal, compara A con E, C con E y D con E. Predice qué relaciones cambian al inclinar la recta inferior.', 'Sin inclinación, A y E son correspondientes, C y E son alternos internos, y D y E son internos del mismo lado. Al inclinar la recta inferior cambian los ángulos de ese cruce. En cada cruce siguen siendo iguales los opuestos por el vértice, y los pares lineales suman 180°.', 'Si A y E miden 90°, ¿qué puedes concluir sobre las dos rectas? ¿Por qué?', 'La droite du bas étant horizontale, comparez A avec E, C avec E et D avec E. Prévoyez quelles relations changent quand vous inclinez la droite du bas.', 'Sans inclinaison, A et E sont correspondants, C et E alternes-internes, et D et E co-internes. Incliner la droite du bas change ses angles à ce croisement. À chaque croisement, les angles opposés par le sommet restent égaux et les paires adjacentes ont toujours pour somme 180°.', 'Si A et E mesurent tous deux 90°, que pouvez-vous conclure sur les deux droites ? Pourquoi ?');

CEX['perpendicular-lines'] = {
  guide: T('Move angle A to 90°. What happens to the other three angles?', 'حرّك الزاوية A إلى ٩٠°. ماذا يحدث للزوايا الثلاث الأخرى؟', 'Lleva el ángulo A a 90°. ¿Qué les pasa a los otros tres ángulos?', 'Amenez l’angle A à 90°. Que deviennent les trois autres angles ?'),
  controls: [[T('Angle A (°)', 'الزاوية A (°)', 'Ángulo A (°)', 'Angle A (°)'), 25, 155, 1, 64]],
  draw: ([angle]) => {
    const center = [160, 85];
    const ends = [lineAnglePoint(center, 76, angle), lineAnglePoint(center, -76, angle)];
    const rightAngle = angle === 90 ? '<path d="M160 73 h12 v12" fill="none" stroke="currentColor" stroke-width="2"/>' : '';
    return [
      `<path d="M36 85 H284 M${ends[0].join(' ')} L${ends[1].join(' ')}" stroke="currentColor" stroke-width="2"/>` +
      lineAngleCrossing(center, 0, angle, ['A', 'B', 'C', 'D']) + rightAngle,
      `A = C = ${angle}° · B = D = ${180 - angle}°${angle === 90 ? CT(' · Perpendicular', ' · متعامدان', ' · Perpendiculares', ' · Perpendiculaires') : ''}`
    ];
  }
};

CEX['parallel-lines'] = {
  guide: T('Tilt the lower line. When do the corresponding angles match?', 'أمِل المستقيم السفلي. متى تتساوى الزوايا المتناظرة؟', 'Inclina la recta inferior. ¿Cuándo coinciden los ángulos correspondientes?', 'Inclinez la droite du bas. Quand les angles correspondants sont-ils égaux ?'),
  controls: [[T('Transversal angle A (°)', 'زاوية القاطع A (°)', 'Ángulo A de la transversal (°)', 'Angle A de la sécante (°)'), 35, 145, 1, 60],
    [T('Tilt of the bottom line (°)', 'ميل المستقيم السفلي (°)', 'Inclinación de la recta inferior (°)', 'Inclinaison de la droite du bas (°)'), -15, 15, 1, 0]],
  draw: ([angle, tilt]) => {
    const [left, right] = [20, 300];
    const topY = 50, bottomY = 120;
    const dxPerY = -1 / Math.tan(angle * Math.PI / 180);
    const xAt = y => 160 + (y - 85) * dxPerY;
    const bottomX = xAt(bottomY);
    const slope = Math.tan(tilt * Math.PI / 180);
    const bottomAt = x => bottomY - (x - bottomX) * slope;
    const other = angle - tilt;
    return [
      `<path d="M${left} ${topY} H${right} M${left} ${bottomAt(left)} L${right} ${bottomAt(right)}" stroke="currentColor" stroke-width="2"/>
      <path d="M${xAt(7)} 7 L${xAt(163)} 163" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3"/>` +
      lineAngleCrossing([xAt(topY), topY], 0, angle, ['A', 'B', 'C', 'D']) +
      lineAngleCrossing([bottomX, bottomY], tilt, angle, ['E', 'F', 'G', 'H']),
      `A = C = ${angle}° · B = D = ${180 - angle}° · E = G = ${other}° · F = H = ${180 - other}° · D + E = ${180 - tilt}°`
    ];
  }
};

TRANSFER_SOLUTIONS['perpendicular-lines'] = T(
  'The opposite angle is 42°. Each adjacent angle is 180° − 42° = 138°.',
  'الزاوية المقابلة بالرأس تساوي ٤٢°. وكل زاوية مجاورة تساوي 180° − 42° = 138°.', 'El ángulo opuesto mide 42°. Cada ángulo adyacente mide 180° − 42° = 138°.', 'L’angle opposé mesure 42°. Chaque angle adjacent mesure 180° − 42° = 138°.');
TRANSFER_SOLUTIONS['parallel-lines'] = T(
  'A and E are corresponding angles. Because both are 90°, each line is perpendicular to the transversal, and the two lines are parallel.',
  'الزاويتان A وE متناظرتان. بما أن قياس كل منهما ٩٠°، فإن كل مستقيم عمودي على القاطع، والمستقيمان متوازيان.', 'A y E son ángulos correspondientes. Como ambos miden 90°, cada recta es perpendicular a la transversal y las dos rectas son paralelas.', 'A et E sont des angles correspondants. Comme tous deux mesurent 90°, chaque droite est perpendiculaire à la sécante, et les deux droites sont parallèles.');
