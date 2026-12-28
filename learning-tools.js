const LEVEL_ORDER = ['foundation', 'beginner', 'intermediate', 'advanced', 'university'];
const studyText = (en, ar, es) => L(T(en, ar, es));

function readStudyData(key) {
  try { return JSON.parse(recall(key)) || {}; } catch { return {}; }
}

const studyProgress = readStudyData('um.progress.v1');
studyProgress.answers ??= {};
studyProgress.completed ??= {};

function saveStudyProgress() {
  store('um.progress.v1', JSON.stringify(studyProgress));
}

function quizStorageKey(block, key) {
  // Later translations stay out of the key, so saved answers survive when a language is added.
  const options = JSON.stringify([block.q.en, block.answer, block.options], (name, value) => name === 'es' ? undefined : value);
  return key.split(':')[0] + ':' + options;
}

function saveQuizAnswer(key) {
  const block = lessonForKey(key), state = QSTATE[key];
  const correct = block.t === 'mcq' ? state.chosen === block.answer :
    numericQuizCorrect(block, state.value);
  const id = quizStorageKey(block, key);
  const attempts = (studyProgress.answers[id]?.attempts || 0) + 1;
  studyProgress.answers[id] = { state: { ...state }, correct, attempts };
  saveStudyProgress();
  renderLessonProgress();
}

function lessonScore(lesson) {
  const questions = lesson.blocks.filter(block => ['mcq', 'num'].includes(block.t));
  const records = questions.map(block => studyProgress.answers[quizStorageKey(block, lesson.slug)]);
  return { total: questions.length, correct: records.filter(record => record?.correct).length,
    attempts: records.reduce((n, record) => n + (record?.attempts || 0), 0) };
}

function renderLessonProgress() {
  const status = $('lesson-progress');
  if (!status) return;
  const { total, correct, attempts } = lessonScore(lessonBySlug(status.dataset.slug));
  status.textContent = studyText(`${correct} of ${total} correct · ${attempts} attempts`,
    `${correct} من ${total} صحيحة · ${attempts} محاولة`, `${correct} de ${total} correctas · ${attempts} intentos`);
}

function levelRank(difficulty) {
  const rank = LEVEL_ORDER.indexOf(difficulty);
  return rank < 0 ? LEVEL_ORDER.length : rank;
}

function orderedTopicEntries(topic) {
  return topic.lessons.map((entry, index) => ({ entry, index, lesson: lessonBySlug(entry.slug) }))
    .sort((a, b) => levelRank(a.lesson?.difficulty) - levelRank(b.lesson?.difficulty));
}

function lessonIsShort(lesson) {
  const types = lesson.blocks.map(block => block.t);
  return types.filter(type => type === 'example').length < 2 ||
    ['model', 'why', 'mistake', 'apply', 'summary'].some(type => !types.includes(type));
}

function topicCheckHTML(topic) {
  const entries = orderedTopicEntries(topic).filter(({ lesson }) => lesson);
  const selections = [];
  const size = Math.min(5, entries.length);
  for (let i = 0; i < size; i++) {
    const { lesson } = entries[Math.round(i * (entries.length - 1) / Math.max(1, size - 1))];
    let k = lesson.blocks.findIndex(b => b.t === 'mcq' && !b.inlinePractice);
    if (k < 0) k = lesson.blocks.findIndex(b => b.t === 'num');
    if (k >= 0) selections.push(`<h3>${esc(L(lesson.title))}</h3>${blockHTML(lesson.blocks[k], lesson.slug + ':' + k)}`);
  }
  return selections.length ? `<details class="topic-check"><summary>${studyText('Topic check', 'اختبار الموضوع', 'Prueba del tema')}</summary>${selections.join('')}</details>` : '';
}

function renderResume() {
  const last = lessonBySlug(studyProgress.last?.slug);
  document.querySelectorAll('#resume-lesson, [data-resume-lesson]').forEach(link => {
    link.hidden = !last;
    if (last) {
      link.href = lessonHref(last.slug, studyProgress.last.topic);
      link.textContent = studyText('Resume last lesson · ', 'متابعة آخر درس · ', 'Retomar la última lección · ') + L(last.title);
    }
  });
}

function toggleLessonComplete(button) {
  const slug = button.dataset.completeLesson;
  if (studyProgress.completed[slug]) delete studyProgress.completed[slug];
  else studyProgress.completed[slug] = true;
  saveStudyProgress();
  button.setAttribute('aria-pressed', String(!!studyProgress.completed[slug]));
  button.textContent = completionLabel(slug);
  renderLessonGrid();
}

function completionLabel(slug) {
  return studyProgress.completed[slug] ? studyText('✓ Completed', '✓ مكتمل', '✓ Completada') : studyText('Mark complete', 'علّم الدرس كمكتمل', 'Marcar como completada');
}

function lessonPermalink(slug) {
  const meta = document.querySelector('meta[name="um-site-root"]');
  if (!meta) return '';
  const link = meta.content + language + '/lessons/' + slug + '.html';
  return `<p><a class="chip" href="${esc(link)}">${studyText('Direct link to this lesson', 'رابط مباشر للدرس', 'Enlace directo a esta lección')}</a></p>`;
}

const LEARNING_PATHS = [
  {
    title: T('Number foundations', 'أساسيات الأعداد', 'Fundamentos de los números'),
    level: T('Foundation to beginner', 'تأسيسي إلى مبتدئ', 'De fundamentos a principiante'),
    groups: [
      [T('Whole numbers', 'الأعداد الكلية', 'Números naturales'), ['place-value', 'estimation', 'multiplication-division', 'order-of-operations']],
      [T('Factors', 'العوامل', 'Factores'), ['odd-even', 'prime-numbers', 'divisibility']],
      [T('Fractions and ratios', 'الكسور والنسبة', 'Fracciones y razones'), ['fractions', 'ratio-proportion', 'percentages', 'unit-conversion']],
      [T('Extending numbers', 'توسيع الأعداد', 'Ampliar los números'), ['negative-numbers', 'number-sets', 'powers-roots', 'scientific-notation']]
    ]
  },
  {
    title: T('Algebra step by step', 'الجبر خطوة بخطوة', 'Álgebra paso a paso'),
    level: T('Beginner to intermediate', 'مبتدئ إلى متوسط', 'De principiante a intermedio'),
    groups: [
      [T('Expressions and equations', 'التعابير والمعادلات', 'Expresiones y ecuaciones'), ['expressions-identities', 'linear-equations', 'inequalities']],
      [T('Absolute value', 'القيمة المطلقة', 'Valor absoluto'), ['absolute-value', 'absolute-value-equations', 'absolute-value-inequalities']],
      [T('Lines and graphs', 'المستقيمات والرسم', 'Rectas y gráficas'), ['pythagorean-theorem', 'coordinate-geometry', 'domain-range', 'linear-functions', 'systems-of-equations', 'graphing-inequalities']],
      [T('Quadratics', 'التربيعية', 'Cuadráticas'), ['polynomials', 'factoring-quadratics', 'quadratic-functions']]
    ]
  },
  {
    title: T('Geometry and right triangles', 'الهندسة ومثلثات الزاوية القائمة', 'Geometría y triángulos rectángulos'),
    level: T('Foundation to intermediate', 'تأسيسي إلى متوسط', 'De fundamentos a intermedio'),
    groups: [
      [T('Lines and angles', 'المستقيمات والزوايا', 'Rectas y ángulos'), ['perpendicular-lines', 'parallel-lines', 'angles-triangles', 'complementary-supplementary']],
      [T('Shapes and measurement', 'الأشكال والقياس', 'Figuras y medidas'), ['symmetry', 'circles', 'area-volume']],
      [T('The coordinate plane', 'المستوى الإحداثي', 'El plano cartesiano'), ['pythagorean-theorem', 'coordinate-geometry', 'transformations-symmetry']],
      [T('Trigonometry', 'حساب المثلثات', 'Trigonometría'), ['right-triangle-ratios', 'sine-cosine-rules']]
    ]
  },
  {
    title: T('Functions: the bridge to calculus', 'الدوال: الجسر إلى التفاضل', 'Funciones: el puente al cálculo'),
    level: T('Intermediate', 'متوسط', 'Intermedio'),
    groups: [
      [T('Building functions', 'بناء الدوال', 'Construir funciones'), ['piecewise-functions', 'inverse-composite', 'rational-functions']],
      [T('Growth and sequences', 'النمو والمتتاليات', 'Crecimiento y sucesiones'), ['exponential-logarithmic', 'sequences-recursion', 'series']],
      [T('Angles and the unit circle', 'الزوايا ودائرة الوحدة', 'Los ángulos y la circunferencia unitaria'), ['trigonometric-functions', 'coterminal-angles', 'radians-degrees', 'reference-angles']],
      [T('Trigonometric graphs', 'المنحنيات', 'Gráficas trigonométricas'), ['trig-graphs', 'trig-identities']]
    ]
  },
  {
    title: T('Calculus', 'التفاضل والتكامل', 'Cálculo'),
    level: T('Advanced', 'متقدم', 'Avanzado'),
    groups: [
      [T('Limits and derivatives', 'النهايات والمشتقات', 'Límites y derivadas'), ['limits-continuity', 'derivatives', 'product-quotient-rules', 'chain-rule']],
      [T('Applications', 'التطبيقات', 'Aplicaciones'), ['related-rates', 'optimization']],
      [T('Integration', 'التكامل', 'Integración'), ['integration', 'integration-techniques', 'integration-applications']],
      [T('Infinite sums', 'المجاميع اللانهائية', 'Sumas infinitas'), ['sequence-series-convergence']]
    ]
  },
  {
    title: T('Data and probability', 'البيانات والاحتمالات', 'Datos y probabilidad'),
    level: T('Foundation to advanced', 'تأسيسي إلى متقدم', 'De fundamentos a avanzado'),
    groups: [
      [T('Describing data', 'وصف البيانات', 'Describir datos'), ['data-visualization', 'mean-spread', 'box-plots']],
      [T('Probability', 'الاحتمال', 'Probabilidad'), ['probability', 'two-way-tables', 'combinatorics', 'bayes-theorem']],
      [T('Inference', 'الاستدلال', 'Inferencia'), ['distributions', 'statistical-inference', 'hypothesis-testing', 'linear-regression']]
    ]
  },
  {
    title: T('University mathematics', 'الرياضيات الجامعية', 'Matemáticas universitarias'),
    level: T('Three independent branches', 'ثلاثة فروع مستقلة', 'Tres ramas independientes'),
    groups: [
      [T('Linear algebra', 'الجبر الخطي', 'Álgebra lineal'), ['vectors', 'matrices', 'linear-transformations', 'eigenvalues']],
      [T('Proof and abstract structures', 'البرهان والبنى المجردة', 'Demostración y estructuras abstractas'), ['sets-logic', 'proof-techniques', 'modular-arithmetic', 'abstract-algebra', 'graph-theory', 'topology', 'real-analysis']],
      [T('Numerical methods and differential equations', 'الطرق العددية والمعادلات التفاضلية', 'Métodos numéricos y ecuaciones diferenciales'), ['numerical-methods', 'bisection-method', 'newton-method', 'numerical-integration', 'differential-equations', 'euler-method', 'dynamical-systems', 'partial-differential-equations']]
    ]
  }
];

function renderLearningPaths() {
  const container = $('learning-paths');
  const expanded = [...container.querySelectorAll('.learning-path')].map(path => path.open);
  const format = new Intl.NumberFormat(language);
  container.innerHTML = LEARNING_PATHS.map(({ title, level, groups }, index) => {
    const count = groups.reduce((total, [, slugs]) => total + slugs.length, 0);
    const number = format.format(count);
    const countText = studyText(number + ' lessons', number + (count === 10 ? ' دروس' : ' درسًا'), number + ' lecciones');
    return `<details class="learning-path"${expanded[index] ? ' open' : ''}>
      <summary>${esc(L(title))} <span class="tag">· ${esc(countText)} · ${esc(L(level))}</span></summary>
      ${groups.map(([name, slugs]) => `<h4>${esc(L(name))}</h4><ol>
        ${slugs.map(slug => `<li><a href="${lessonHref(slug)}">${esc(L(lessonBySlug(slug).title))}</a></li>`).join('')}
      </ol>`).join('')}
    </details>`;
  }).join('');
}
