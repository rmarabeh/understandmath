const gameCopy = {
  check: T('Check', 'تحقّق', 'Comprobar'),
  next: T('Next round', 'الجولة التالية', 'Siguiente ronda'),
  correct: T('Correct!', 'أحسنت!', '¡Correcto!'),
  retry: T('Try again.', 'جرّب مرة أخرى.', 'Inténtalo otra vez.'),
  choose: T('Choose your answer first.', 'اختر إجابتك أولًا.', 'Elige primero tu respuesta.'),
  lesson: T('Related lesson', 'الدرس المرتبط', 'Lección relacionada')
};

const gameNumber = number => new Intl.NumberFormat(language, { useGrouping: false }).format(number);

const mathGames = {
  count: {
    title: T('Count by tens', 'عدّ بالعشرات', 'Cuenta de diez en diez'),
    prompt: T('Each filled row is a group of ten. How many dots are there altogether?', 'كل صف كامل مجموعة من عشرة. كم نقطة في المجموع؟', 'Cada fila completa contiene diez puntos. ¿Cuántos puntos hay en total?'),
    hint: T('Count the complete rows first, then the dots in the last row.', 'عدّ الصفوف الكاملة أولًا، ثم نقاط الصف الأخير.', 'Cuenta las filas completas y después los puntos de la última fila.'),
    lesson: 'place-value',
    rounds: [[2, 4], [1, 7], [3, 2], [2, 8], [1, 3]],
    build([tens, units]) {
      const total = 10 * tens + units;
      const dots = Array.from({ length: (tens + 1) * 10 }, (_, i) =>
        `<span class="${i < total ? 'filled' : ''}"></span>`).join('');
      const description = L(T(`${gameNumber(tens)} rows of ten and ${gameNumber(units)} single dots`,
        `${gameNumber(tens)} صفوف من عشر نقاط و${gameNumber(units)} نقاط منفردة`,
        `${gameNumber(tens)} filas de diez y ${gameNumber(units)} puntos sueltos`));
      return { board: `<div class="game-dots" dir="ltr" role="img" aria-label="${esc(description)}">${dots}</div>`,
        choices: [total - 10, total, total + 1].map(v => [v, gameNumber(v)]),
        answer: total, explanation: `${gameNumber(tens)} × 10 + ${gameNumber(units)} = ${gameNumber(total)}` };
    }
  },
  fractions: {
    title: T('Shade the fraction', 'ظلّل الكسر', 'Sombrea la fracción'),
    prompt: T('Select the right number of equal parts to shade the fraction.', 'اختر العدد المناسب من الأجزاء المتساوية لتظليل الكسر.', 'Selecciona las partes iguales necesarias para sombrear la fracción.'),
    hint: T('The top number tells you how many parts to shade.', 'البسط هو عدد الأجزاء التي ينبغي تظليلها.', 'El numerador indica cuántas partes hay que sombrear.'),
    lesson: 'fractions',
    rounds: [[2, 3], [1, 4], [3, 5], [2, 6], [4, 8]],
    build([numerator, denominator]) {
      return { board: `<p class="game-fraction">${renderMath(`[[${numerator}|${denominator}]]`)}</p>`,
        parts: denominator, answer: numerator,
        explanation: L(T(`${gameNumber(numerator)} of the ${gameNumber(denominator)} equal parts are shaded.`,
          `ظلّلت ${gameNumber(numerator)} من أصل ${gameNumber(denominator)} أجزاء متساوية.`,
          `Has sombreado ${gameNumber(numerator)} de las ${gameNumber(denominator)} partes iguales.`)) };
    }
  },
  patterns: {
    title: T('Continue the pattern', 'أكمل النمط', 'Continúa el patrón'),
    prompt: T('Find the rule and choose the next number.', 'اكتشف القاعدة واختر العدد التالي.', 'Descubre la regla y elige el siguiente número.'),
    hint: T('Compare each number with the one before it.', 'قارن كل عدد بالعدد الذي يسبقه.', 'Compara cada número con el anterior.'),
    lesson: 'sequences-recursion',
    rounds: [[2, 5, 8, 3], [3, 6, 12, 2, true], [12, 10, 8, -2], [1, 3, 9, 3, true], [4, 9, 14, 5]],
    build([a, b, c, step, multiply]) {
      const answer = multiply ? c * step : c + step;
      const rule = multiply ? T('Multiply by', 'نضرب في', 'Multiplica por') :
        step < 0 ? T('Subtract', 'نطرح', 'Resta') : T('Add', 'نضيف', 'Suma');
      return { board: `<p class="game-pattern" dir="ltr">${[a, b, c].map(gameNumber).join(' · ')} · ?</p>`,
        choices: [answer - 1, answer, answer + 2].map(v => [v, gameNumber(v)]),
        answer, explanation: `${L(rule)} ${gameNumber(Math.abs(step))}.` };
    }
  }
};

const gameState = Object.fromEntries(Object.keys(mathGames).map(id =>
  [id, { round: 0, selected: new Set(), result: '' }]));

function renderMathGames() {
  $('math-games').innerHTML = Object.entries(mathGames).map(([id, game]) => {
    const state = gameState[id];
    const round = game.build(game.rounds[state.round]);
    const choices = round.parts
      ? Array.from({ length: round.parts }, (_, i) => [i, gameNumber(i + 1)])
      : round.choices.map((_, i, all) => all[(i + state.round) % all.length]);
    return `<article class="panel math-game" data-game="${id}">
      <h3>${esc(L(game.title))}</h3><p>${esc(L(game.prompt))}</p>${round.board}
      <div class="${round.parts ? 'game-parts' : 'game-choices'}" role="group" aria-label="${esc(L(game.prompt))}">
        ${choices.map(([value, label]) => `<button type="button" class="btn outline" data-game-choice="${value}"
          aria-pressed="${state.selected.has(value)}" ${state.result === 'correct' ? 'disabled' : ''}>${label}</button>`).join('')}
      </div>
      <p class="game-feedback" tabindex="-1" role="status" aria-live="polite">${state.result
        ? esc(L(gameCopy[state.result]) + (state.result === 'correct' ? ' ' + round.explanation : state.result === 'retry' ? ' ' + L(game.hint) : '')) : ''}</p>
      <div class="actions">
        <button class="btn" type="button" data-game-action="${state.result === 'correct' ? 'next' : 'check'}">${esc(L(gameCopy[state.result === 'correct' ? 'next' : 'check']))}</button>
        <a class="chip" href="${lessonHref(game.lesson)}">${esc(L(gameCopy.lesson))}</a>
      </div>
    </article>`;
  }).join('');
}

function handleMathGameClick(event) {
  const button = event.target.closest('button');
  const card = button?.closest('[data-game]');
  if (!card) return;
  const id = card.dataset.game, game = mathGames[id], state = gameState[id];
  const round = game.build(game.rounds[state.round]);
  if (button.hasAttribute('data-game-choice')) {
    const value = Number(button.dataset.gameChoice);
    if (!round.parts) state.selected.clear();
    if (state.selected.has(value)) state.selected.delete(value);
    else state.selected.add(value);
    state.result = '';
  } else if (button.dataset.gameAction === 'next') {
    state.round = (state.round + 1) % game.rounds.length;
    state.selected.clear();
    state.result = '';
  } else if (button.dataset.gameAction === 'check') {
    const correct = round.parts ? state.selected.size === round.answer : state.selected.has(round.answer);
    state.result = correct ? 'correct' : state.selected.size ? 'retry' : 'choose';
  } else return;
  renderMathGames();
  const updated = document.querySelector(`[data-game="${id}"]`);
  const selector = button.hasAttribute('data-game-choice')
    ? `[data-game-choice="${button.dataset.gameChoice}"]`
    : button.dataset.gameAction === 'check' ? '.game-feedback' : '[data-game-action]';
  updated.querySelector(selector).focus({ preventScroll: true });
}
