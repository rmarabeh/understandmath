const LEVEL_ORDER = ['foundation', 'beginner', 'intermediate', 'advanced', 'university'];
const studyText = (en, ar) => language === 'ar' ? ar : en;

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
  return key.split(':')[0] + ':' + JSON.stringify([block.q.en, block.answer, block.options]);
}

function saveQuizAnswer(key) {
  const block = lessonForKey(key), state = QSTATE[key];
  const correct = block.t === 'mcq' ? state.chosen === block.answer :
    Math.abs(parseNumber(state.value) - block.answer) <= (block.tol || 0) + 1e-9;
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
    `${correct} من ${total} صحيحة · ${attempts} محاولة`);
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
  return selections.length ? `<details class="topic-check"><summary>${studyText('Topic check', 'اختبار الموضوع')}</summary>${selections.join('')}</details>` : '';
}

function renderResume() {
  const last = lessonBySlug(studyProgress.last?.slug);
  document.querySelectorAll('#resume-lesson, [data-resume-lesson]').forEach(link => {
    link.hidden = !last;
    if (last) {
      link.href = lessonHref(last.slug, studyProgress.last.topic);
      link.textContent = studyText('Continue where you left off · ', 'أكمل من حيث توقّفت · ') + L(last.title);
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
  return studyProgress.completed[slug] ? studyText('✓ Completed', '✓ مكتمل') : studyText('Mark complete', 'علّم الدرس كمكتمل');
}

function lessonPermalink(slug) {
  const meta = document.querySelector('meta[name="um-site-root"]');
  if (!meta) return '';
  const link = meta.content + language + '/lessons/' + slug + '.html';
  return `<p><a class="chip" href="${esc(link)}">${studyText('Direct link to this lesson', 'رابط مباشر للدرس')}</a></p>`;
}
