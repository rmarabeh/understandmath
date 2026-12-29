const gameText = (en, ar, es, fr) => ({ en, ar, es, fr });
const GAME_LABELS = {
  heading: gameText('Math games', 'الألعاب الرياضية', 'Juegos matemáticos', 'Jeux mathématiques'),
  language: gameText('Game language', 'لغة الألعاب', 'Idioma de los juegos', 'Langue des jeux'),
  next: gameText('Next round', 'الجولة التالية', 'Siguiente ronda', 'Manche suivante'),
  start: gameText('Start race', 'ابدأ السباق', 'Iniciar carrera', 'Démarrer la course'),
  restart: gameText('Race again', 'أعد السباق', 'Volver a correr', 'Rejouer'),
  level: gameText('Level', 'المستوى', 'Nivel', 'Niveau'),
  levels: [
    gameText('Addition and subtraction', 'الجمع والطرح', 'Suma y resta', 'Addition et soustraction'),
    gameText('Multiplication', 'الضرب', 'Multiplicación', 'Multiplication'),
    gameText('Mixed operations', 'عمليات متنوعة', 'Operaciones mixtas', 'Opérations mixtes')
  ],
  score: gameText('Score', 'النقاط', 'Puntuación', 'Score'),
  time: gameText('Time left', 'الوقت المتبقي', 'Tiempo restante', 'Temps restant'),
  timeUp: gameText('Time’s up!', 'انتهى الوقت!', '¡Se acabó el tiempo!', 'Temps écoulé !'),
  correct: gameText('Correct!', 'أحسنت!', '¡Correcto!', 'Bonne réponse !'),
  retry: gameText('Try again.', 'جرّب مرة أخرى.', 'Inténtalo otra vez.', 'Réessayez.'),
  lesson: gameText('Related lesson', 'الدرس المرتبط', 'Lección relacionada', 'Leçon associée'),
  shaded: gameText('Shaded parts', 'الأجزاء المظللة', 'Partes sombreadas', 'Parties coloriées'),
  tilt: gameText('Changing only one side breaks the balance.', 'تغيير طرف واحد يخلّ بالتوازن.', 'Cambiar un solo miembro rompe el equilibrio.', 'Modifier un seul membre rompt l’équilibre.'),
  subtract: gameText('Subtract from both sides', 'اطرح من الطرفين', 'Resta en ambos miembros', 'Soustrayez aux deux membres'),
  divide: gameText('Divide both sides by', 'اقسم الطرفين على', 'Divide ambos miembros por', 'Divisez les deux membres par'),
  one: gameText('Change only the left side', 'غيّر الطرف الأيسر فقط', 'Cambia solo el miembro izquierdo', 'Modifiez seulement le membre de gauche'),
  cosine: gameText('Now choose the exact cosine of this angle.', 'الآن اختر قيمة جيب التمام الدقيقة لهذه الزاوية.', 'Elige ahora el coseno exacto de este ángulo.', 'Choisissez maintenant le cosinus exact de cet angle.'),
  titles: {
    race: gameText('Arithmetic race', 'سباق الحساب', 'Carrera de cálculo', 'Course de calcul'),
    fractions: gameText('Match the fractions', 'طابق الكسور', 'Empareja las fracciones', 'Associez les fractions'),
    balance: gameText('Equation balance', 'ميزان المعادلات', 'Balanza de ecuaciones', 'Balance des équations'),
    angles: gameText('Angle hunter', 'صائد الزوايا', 'Cazador de ángulos', 'Chasseur d’angles')
  },
  prompts: {
    race: gameText('Solve as many as you can in 30 seconds. Choose a level to begin.', 'حلّ أكبر عدد ممكن في ٣٠ ثانية. اختر المستوى لتبدأ.', 'Resuelve tantas operaciones como puedas en 30 segundos. Elige un nivel.', 'Résolvez le plus de calculs possible en 30 secondes. Choisissez un niveau.'),
    fractions: gameText('Choose the fraction shown by the shaded strip, or match the fraction to a percentage.', 'اختر الكسر الذي يمثّله الشريط المظلّل، أو طابق الكسر مع نسبته المئوية.', 'Elige la fracción de la barra sombreada o su porcentaje.', 'Identifiez la fraction de la bande coloriée ou associez-la à son pourcentage.'),
    balance: gameText('Isolate x by applying the same operation to both sides.', 'اعزل x بإجراء العملية نفسها على الطرفين.', 'Despeja x aplicando la misma operación a ambos miembros.', 'Isolez x en appliquant la même opération aux deux membres.'),
    angles: gameText('Which angle is measured from the horizontal axis to the ray?', 'ما قياس الزاوية من المحور الأفقي إلى الشعاع؟', '¿Qué ángulo se mide desde el eje horizontal hasta el rayo?', 'Quel angle mesure-t-on de l’axe horizontal jusqu’à la demi-droite ?')
  }
};

const GAME_LANGUAGES = { ar: 'العربية', en: 'English', es: 'Español', fr: 'Français' };
const GAME_LESSONS = {
  race: 'multiplication-division', fractions: 'fractions', balance: 'linear-equations', angles: 'trigonometric-functions'
};
const FRACTION_ROUNDS = [[1, 2], [3, 4], [2, 5], [1, 4], [3, 5], [1, 5]];
const BALANCE_ROUNDS = [[2, 3, 4], [3, 2, 5], [4, 5, 3], [2, 7, 6]];
const ANGLE_ROUNDS = [[30, '√3/2'], [60, '1/2'], [45, '√2/2'], [90, '0'], [0, '1'], [120, '−1/2']];
let gameLanguage = '';
const gameTextFor = value => value[gameLanguage || language] || value.en;
const gamesState = Object.fromEntries(Object.keys(GAME_LESSONS).map(id =>
  [id, { round: 0, stage: 0, feedback: '', explanation: '', solved: false }]));
const race = gamesState.race;
Object.assign(race, { level: 0, score: 0, deadline: 0, timer: null, question: null });

function gameNumber(n) {
  return new Intl.NumberFormat(gameLanguage || language, { useGrouping: false }).format(n);
}

function raceQuestion(level, round) {
  const a = 3 + (round * 5 + 2) % 15, b = 2 + (round * 7 + 1) % 8;
  if (level === 1) return { expression: `${a} × ${b}`, answer: a * b };
  if (level === 2) {
    if (round % 2) return { expression: `${a * b} ÷ ${b}`, answer: a };
    return { expression: `${a} + 2 × ${b}`, answer: a + 2 * b };
  }
  return round % 2 ? { expression: `${a + b} − ${b}`, answer: a } :
    { expression: `${a} + ${b}`, answer: a + b };
}

function numericChoices(value, round) {
  const options = [value, value - 1, value + 2];
  return options.map((_, i) => {
    const n = options[(i + round + 1) % options.length];
    return [String(n), gameNumber(n)];
  });
}

function gameRound(id, state) {
  if (id === 'race') {
    const question = state.question;
    return question ? { board: `<p class="game-expression" dir="ltr">${esc(question.expression)} = ?</p>`,
      choices: numericChoices(question.answer, state.round), answer: String(question.answer),
      explanation: question.expression + ' = ' + question.answer } : {};
  }
  if (id === 'fractions') {
    const [top, bottom] = FRACTION_ROUNDS[state.round % FRACTION_ROUNDS.length];
    const percent = 100 * top / bottom;
    if (state.round % 2) return { board: `<p class="game-expression">${renderMath(`[[${top}|${bottom}]]`)}</p>`,
      choices: numericChoices(percent, state.round).map(([v, label]) => [v, label + '%']),
      answer: String(percent), explanation: `${top}/${bottom} = ${percent}%` };
    const strip = Array.from({ length: bottom }, (_, i) => `<span class="${i < top ? 'shaded' : ''}"></span>`).join('');
    const description = `${gameTextFor(GAME_LABELS.shaded)}: ${top}/${bottom}`;
    const candidates = [`${top}/${bottom}`, `${top}/${bottom + 1}`, `${bottom - top}/${bottom}`];
    if (bottom === 2 * top) candidates[2] = `${top + 1}/${bottom}`;
    return { board: `<div class="game-strip" role="img" aria-label="${esc(description)}">${strip}</div>`,
      choices: candidates.map((_, i) => {
        const v = candidates[(i + state.round + 1) % candidates.length];
        return [v, v];
      }), answer: `${top}/${bottom}`, explanation: description };
  }
  if (id === 'balance') {
    const [a, b, x] = BALANCE_ROUNDS[state.round % BALANCE_ROUNDS.length];
    const left = state.stage === 2 ? 'x' : state.stage === 1 ? `${a}x` : `${a}x + ${b}`;
    const right = state.stage === 2 ? x : state.stage === 1 ? a * x : a * x + b;
    const operation = gameTextFor(state.stage ? GAME_LABELS.divide : GAME_LABELS.subtract);
    const amount = state.stage ? a : b;
    return { board: `<div class="game-scale${state.feedback === 'tilt' ? ' tilted' : ''}" dir="ltr">
          <span>${left}</span><b aria-hidden="true">=</b><span>${right}</span>
        </div>`, choices: [['both', state.stage ? `${operation} ${amount}` : `${amount} · ${operation}`],
        ['left', gameTextFor(GAME_LABELS.one)]], answer: 'both', explanation: `x = ${x}` };
  }
  const [angle, cosine] = ANGLE_ROUNDS[state.round % ANGLE_ROUNDS.length];
  const rad = angle * Math.PI / 180, x = 82 + 60 * Math.cos(rad), y = 75 - 60 * Math.sin(rad);
  const arcX = 82 + 23 * Math.cos(rad), arcY = 75 - 23 * Math.sin(rad);
  const diagram = `<svg class="game-angle" viewBox="0 0 160 97" aria-hidden="true">
    <path d="M12 75H152M82 8V89" stroke="var(--muted)" fill="none"/>
    <path d="M82 75L${x} ${y}" stroke="var(--primary-text)" stroke-width="4"/>
    <path d="M105 75A23 23 0 0 0 ${arcX} ${arcY}" fill="none" stroke="var(--teal)" stroke-width="2"/>
    <circle cx="82" cy="75" r="3" fill="var(--primary-text)"/>
  </svg>`;
  const angleChoices = [angle, angle + 15, angle + 30].map((_, i, a) => a[(i + 1 + state.round) % a.length]);
  const cosineChoices = [cosine, ...['0', '1/2', '√2/2', '√3/2', '1', '−1/2'].filter(v => v !== cosine).slice(0, 2)];
  return { board: diagram + (state.stage ? `<p class="game-expression" dir="ltr">cos ${angle}° = ?</p>` : ''),
    choices: state.stage ? cosineChoices.map((_, i, a) => a[(i + state.round + 1) % a.length]).map(v => [v, v])
      : angleChoices.map(v => [String(v), gameNumber(v) + '°']),
    answer: state.stage ? cosine : String(angle), explanation: `cos ${angle}° = ${cosine}` };
}

function gameCard(id) {
  const state = gamesState[id], round = gameRound(id, state);
  const activeRace = id === 'race' && race.deadline > Date.now();
  const status = state.feedback ? gameTextFor(GAME_LABELS[state.feedback]) : '';
  const title = gameTextFor(GAME_LABELS.titles[id]);
  const prompt = gameTextFor(id === 'angles' && state.stage ? GAME_LABELS.cosine : GAME_LABELS.prompts[id]);
  return `<article class="panel math-game" data-game="${id}">
    <h3>${esc(title)}</h3><p>${esc(prompt)}</p>
    ${id === 'race' ? `<label><span>${esc(gameTextFor(GAME_LABELS.level))}</span>
      <select data-race-level ${activeRace ? 'disabled' : ''}>${GAME_LABELS.levels.map((item, i) =>
        `<option value="${i}" ${race.level === i ? 'selected' : ''}>${esc(gameTextFor(item))}</option>`).join('')}</select></label>
      <p><span>${esc(gameTextFor(GAME_LABELS.score))}</span> <b>${gameNumber(race.score)}</b> ·
      <span>${esc(gameTextFor(GAME_LABELS.time))}</span> <b data-race-clock>${gameNumber(activeRace ? Math.ceil((race.deadline - Date.now()) / 1000) : 0)}</b></p>` : ''}
    ${round.board || ''}
    ${round.choices && !state.solved ? `<div class="game-choices" role="group" aria-label="${esc(prompt)}">
      ${round.choices.map(([value, label]) => `<button type="button" class="btn outline" data-game-choice="${esc(value)}">${esc(label)}</button>`).join('')}
    </div>` : ''}
    <p class="game-feedback" tabindex="-1" role="status">${esc(status)} ${state.explanation ? `<bdi dir="ltr">${esc(state.explanation)}</bdi>` : ''}</p>
    <div class="actions">
      ${id === 'race' && !activeRace ? `<button class="btn" type="button" data-game-action="start">${esc(gameTextFor(race.feedback === 'timeUp' ? GAME_LABELS.restart : GAME_LABELS.start))}</button>` : ''}
      ${id !== 'race' && state.solved ? `<button class="btn" type="button" data-game-action="next">${esc(gameTextFor(GAME_LABELS.next))}</button>` : ''}
      <a class="chip" href="${lessonHref(GAME_LESSONS[id])}">${esc(gameTextFor(GAME_LABELS.lesson))}</a>
    </div>
  </article>`;
}

function renderMathGames() {
  const locale = gameLanguage || language;
  $('games').lang = locale;
  $('games').dir = locale === 'ar' ? 'rtl' : 'ltr';
  $('games').querySelector('h2').textContent = gameTextFor(GAME_LABELS.heading);
  $('game-language').value = locale;
  $('game-language-label').textContent = gameTextFor(GAME_LABELS.language);
  $('math-games').innerHTML = Object.keys(GAME_LESSONS).map(gameCard).join('');
}

function refreshGame(id, focusSelector) {
  const card = document.querySelector(`[data-game="${id}"]`);
  card.outerHTML = gameCard(id);
  document.querySelector(`[data-game="${id}"] ${focusSelector}`)?.focus({ preventScroll: true });
}

function updateRaceClock() {
  const remaining = Math.max(0, Math.ceil((race.deadline - Date.now()) / 1000));
  document.querySelector('[data-race-clock]').textContent = gameNumber(remaining);
  if (remaining) return;
  clearInterval(race.timer);
  race.timer = null;
  race.question = null;
  race.feedback = 'timeUp';
  race.explanation = '';
  refreshGame('race', '.game-feedback');
}

function handleMathGameClick(event) {
  const button = event.target.closest('button');
  const card = button?.closest('[data-game]');
  if (!card) return;
  const id = card.dataset.game, state = gamesState[id];
  const action = button.dataset.gameAction;
  let focus = '.game-feedback';
  if (action === 'start') {
    race.level = Number(card.querySelector('[data-race-level]').value);
    Object.assign(race, { round: 0, score: 0, feedback: '', explanation: '', deadline: Date.now() + 30000 });
    race.question = raceQuestion(race.level, race.round);
    clearInterval(race.timer);
    race.timer = setInterval(updateRaceClock, 200);
    focus = '[data-game-choice]';
  } else if (action === 'next') {
    Object.assign(state, { round: state.round + 1, stage: 0, feedback: '', explanation: '', solved: false });
    focus = '[data-game-choice]';
  } else if (button.hasAttribute('data-game-choice')) {
    if (id === 'race' && race.deadline <= Date.now()) { updateRaceClock(); return; }
    const round = gameRound(id, state);
    const correct = button.dataset.gameChoice === round.answer;
    state.feedback = correct ? 'correct' : id === 'balance' ? 'tilt' : 'retry';
    state.explanation = '';
    if (correct && id === 'race') {
      race.score++;
      race.explanation = round.explanation;
      race.question = raceQuestion(race.level, ++race.round);
      focus = '[data-game-choice]';
    } else if (correct && ((id === 'balance' && state.stage < 2) || (id === 'angles' && state.stage === 0))) {
      state.stage++;
      if (id === 'balance' && state.stage === 2) {
        state.solved = true;
        state.explanation = round.explanation;
      }
    } else if (correct) {
      state.solved = true;
      state.explanation = round.explanation;
    }
  } else return;
  refreshGame(id, focus);
}
