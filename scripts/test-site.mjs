import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createService } from './service-double.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const origin = 'https://understandmath.test';
const root = resolve('dist');
execFileSync(process.execPath, ['scripts/build-site.mjs', '--check', '--pages']);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox']
});
const errors = [];
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  // Most of a lesson sits in closed rows. Checks that measure or press something inside need them open.
  await page.addInitScript(() => {
    window.openRows = () => {
      document.querySelectorAll('#lessonview details.lesson-row').forEach(row => { row.open = true; });
      fitExperiments();
    };
  });
  const openRows = () => page.locator('article.lesson').waitFor().then(() => page.evaluate(() => openRows()));
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    const file = resolve(root, '.' + url.pathname);
    if (url.origin !== origin || !file.startsWith(root + sep)) return route.abort();
    try { await route.fulfill({path: file}); } catch { await route.fulfill({status: 404, body: 'Not found'}); }
  });
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(`${origin}/Understand_Math.html?lang=en#lessons`);
    await page.locator('#topicgrid .tile').first().waitFor();
    assert.equal(await page.locator('#resume-lesson').isVisible(), false);
    const paths = await page.locator('#learning-paths .learning-path').evaluateAll(cards =>
      cards.map(card => [...card.querySelectorAll('ol a')].map(link => link.hash.slice(8))));
    assert.deepEqual(paths.map(path => path.length), [15, 15, 12, 12, 10, 11, 19]);
    assert.equal(new Set(paths.flat()).size, 92);
    assert.deepEqual(paths[1].filter(slug => paths[2].includes(slug)),
      ['pythagorean-theorem', 'coordinate-geometry']);
    assert.deepEqual(paths[6].slice(-8), ['numerical-methods', 'bisection-method', 'newton-method',
      'numerical-integration', 'differential-equations', 'euler-method', 'dynamical-systems',
      'partial-differential-equations']);
    assert.ok(await page.locator('#topicgrid .tile').evaluateAll(cards =>
      cards.every(card => card.getBoundingClientRect().right <= innerWidth + 1)));
    const overflow = await page.evaluate(() => {
      if (document.documentElement.scrollWidth <= innerWidth + 1) return [];
      return [...document.querySelectorAll('header, #main > section, #homeview > section, footer')].flatMap(section => {
        const right = section.getBoundingClientRect().left + section.scrollWidth;
        return right > innerWidth + 1
          ? [{ section: section.id || section.tagName, right: Math.round(right) }]
          : [];
      }).concat({ page: document.documentElement.scrollWidth, viewport: innerWidth });
    });
    assert.deepEqual(overflow, [], 'The English catalogue should fit the viewport');
  }

  await page.goto(`${origin}/Understand_Math.html?lang=ar#home`);
  assert.equal(await page.locator('.hero .actions a').count(), 1);
  assert.equal(await page.locator('.hero .actions a').innerText(), 'ابدأ التعلّم');
  assert.equal(await page.locator('#homeview .callout .btn').count(), 3);
  for (const id of ['lessons', 'history', 'resources']) {
    await page.locator(`#homeview a[href="#${id}"].btn`).last().click();
    await page.locator(`#${id}`).waitFor();
    assert.equal(await page.locator('#homeview').isVisible(), false);
    await page.locator('header .brand').click();
    await page.locator('#homeview').waitFor();
  }
  // Roots, signs and equations inside Arabic text must still read left to right.
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/numerical-methods`);
  await page.locator('article.lesson').waitFor();
  const arabicMaths = await page.evaluate(() => {
    const reversed = [];
    let checked = 0;
    const token = /√[^\s\u2066-\u2069]|(?<![\w)²°\u0660-\u0669٪%] ?)[−+±×-]\d|[\w)²°|%!] ?[=<>≤≥≈≠+−×÷\/] ?[−√(|\w]/g;
    for (const lesson of LESSONS) {
      stopAnimations();
      restoreLabs();
      renderLesson(lesson.slug);
      openRows();
      if (document.querySelector('.katex-error')) reversed.push(`${lesson.slug}: LaTeX error`);
      const nodes = document.createTreeWalker(document.querySelector('article.lesson'), NodeFilter.SHOW_TEXT);
      for (let node; (node = nodes.nextNode());) {
        if (node.parentElement.closest('.katex')) continue;
        if (/[√∛]/.test(node.data) && !node.parentElement.closest('svg, button')) reversed.push(`${lesson.slug}: plain root ${node.data}`);
        for (const match of node.data.matchAll(token)) {
          const [first, last] = [match.index, match.index + match[0].length - 1].map(i => {
            const range = document.createRange();
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            return range.getBoundingClientRect();
          });
          if (!first.width || !last.width || Math.abs(first.top - last.top) > 6) continue;
          checked++;
          if (first.left >= last.left) reversed.push(`${lesson.slug}: ${match[0]}`);
        }
      }
    }
    return { checked, reversed };
  });
  assert.ok(arabicMaths.checked > 100);
  assert.deepEqual(arabicMaths.reversed, [], 'Maths in Arabic text should not be mirrored');
  await page.goto(`${origin}/Understand_Math.html?lang=ar#home`);

  assert.equal(await page.locator('#navlinks a[href="#contact"], #homeview .callout a[href="#contact"]').count(), 0);
  assert.equal(await page.locator('footer#contact .contact-email').isVisible(), true);

  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({width, height: 850});
    for (const lang of ['en','ar','es','fr']) {
      await page.goto(`${origin}/Understand_Math.html?lang=${lang}#lesson/fractions`);
      await page.locator('article.lesson').waitFor();
      const summary = await page.evaluate(() => {
        const errors = [], slugs = new Set(LESSONS.map(lesson => lesson.slug));
        let checked = 0;
        for (const lesson of LESSONS) {
          stopAnimations();
          restoreLabs();
          renderLesson(lesson.slug);
          const article = document.querySelector('article.lesson');
          if ([...article.querySelectorAll('.lesson-row')].some(row => row.open)) errors.push(`${lesson.slug}: rows should start closed`);
          if (article.querySelector('.quiz, .box.mistake, .extra-practice, #lesson-progress')) errors.push(`${lesson.slug}: a question or mistake is shown`);
          const shown = article.querySelectorAll('.lesson-row.example').length;
          const kept = lesson.blocks.flatMap(block => block.blocks || block).filter(block => block.t === 'example' && block.explains || block.id?.startsWith('map')).length;
          if (shown !== kept) errors.push(`${lesson.slug}: ${shown} examples shown, expected ${kept}`);
          if (!article.querySelector('.lesson-definition svg.definition-visual')?.childElementCount) errors.push(`${lesson.slug}: the definition has no drawing`);
          // The number lessons explain their drawings in the drawing itself.
          if (!article.querySelector('.lesson-definition .definition-note')?.textContent.trim()) errors.push(`${lesson.slug}: the definition drawing has no explanation`);
          // Everyday uses come after the explanation, and the history comes last.
          const rowIds = [...article.querySelectorAll('.lesson-rows > .lesson-row')].map(row => row.dataset.row);
          const isUse = id => /^\d+(\.\d+)*$/.test(id.split(':')[1]) && lesson.blocks.some((block, k) => block.t === 'apply' && id.startsWith(`${lesson.slug}:${k}.`));
          const order = rowIds.map(id => id.endsWith(':history') ? 2 : isUse(id) ? 1 : 0);
          if (order.some((value, i) => value < order[i - 1])) errors.push(`${lesson.slug}: sections out of order`);
          if (article.querySelectorAll('h3, h2').length !== [...article.querySelectorAll('h3, h2')].filter(title => title.textContent.trim()).length)
            errors.push(`${lesson.slug}: empty title`);
          // The words come first: a drawing often gives away the answer to the situation it illustrates.
          const { intro, ideas } = lessonLayout(lesson);
          for (const { body } of [intro, ...ideas].filter(item => item?.body)) {
            const pictureFirst = ['visual', 'widget', 'practical', 'lab'].includes(body[0].b.t);
            if (pictureFirst && (body[0].b.t === 'visual' || body.some(({ b }) => b.t === 'model'))) errors.push(`${lesson.slug}: a drawing comes before its text`);
          }
          if (document.documentElement.scrollWidth > innerWidth + 1) errors.push(`${lesson.slug}: overflow with closed rows`);
          openRows();
          const firstSection = article.querySelector('h2');
          if (!firstSection?.closest('.lesson-definition') || article.querySelector('.bigq, .concept-prediction, .concept-reflection, [data-prediction]'))
            errors.push(`${lesson.slug}: expected the definition first, without a prediction form`);
          if (document.documentElement.scrollWidth > innerWidth + 1)
            errors.push(`${lesson.slug}: overflow ${document.documentElement.scrollWidth}`);
          for (const { id } of lesson.blocks.filter(block => block.t === 'lab')) {
            if (!article.querySelector(`.labhost > #${id}`) || document.querySelectorAll(`#${id}`).length !== 1)
              errors.push(`${lesson.slug}: activity ${id} must be mounted once inside the lesson`);
          }
          for (const experiment of article.querySelectorAll('.widget[data-widget], .concept-experiment')) {
            if (!experiment.querySelector('.experiment-guide')?.textContent.trim())
              errors.push(`${lesson.slug}: missing experiment question for ${experiment.dataset.widget || experiment.dataset.concept}`);
          }
          const questions = lesson.blocks.filter(block => block.t === 'num' || block.t === 'mcq');
          if (questions.length < 3) errors.push(`${lesson.slug}: fewer than three graded checks`);
          for (const question of questions) {
            if (['en','ar','es','fr'].some(code => !question.q[code]?.trim()) ||
              (question.t === 'num' && (!Number.isFinite(question.answer) || !question.solution?.ar || !question.solution?.es || !question.solution?.fr)) ||
              (question.t === 'mcq' && (!Number.isInteger(question.answer) || !question.options[question.answer] || !question.explain?.ar || !question.explain?.es || !question.explain?.fr))) {
              errors.push(`${lesson.slug}: invalid answer or translation`);
            }
            checked++;
          }
          for (const target of [...lesson.prereq, ...lesson.related])
            if (!slugs.has(target)) errors.push(`${lesson.slug}: missing lesson link ${target}`);
        }
        return { lessons: LESSONS.length, checked, errors };
      });
      assert.deepEqual(summary.errors, []);
      console.log(`${summary.lessons} lessons and ${summary.checked} answer records checked at ${width}px in ${lang}.`);
    }
  }

  // On a laptop, an experiment's drawing and controls should be visible together, below the fixed bar.
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/derivatives`);
  await page.locator('article.lesson').waitFor();
  const laptop = await page.evaluate(() => {
    const bar = document.querySelector('header').offsetHeight, tall = [];
    for (const lesson of LESSONS) {
      stopAnimations();
      restoreLabs();
      renderLesson(lesson.slug);
      openRows();
      for (const el of document.querySelectorAll('#lessonview :is(.widget, .labhost > .panel)'))
        if (el.getBoundingClientRect().height > innerHeight - bar) tall.push(`${lesson.slug}: ${el.dataset.widget || el.id}`);
      if (document.documentElement.scrollWidth > innerWidth + 1) tall.push(`${lesson.slug}: overflow`);
    }
    return { bar, tall };
  });
  assert.ok(laptop.bar <= 80, `The fixed bar is ${laptop.bar}px tall`);
  // These have more controls or notes than one laptop screen can hold, even with the drawing beside them.
  const allowedTall = ['unitcircle', 'convergencePlot', 'refwidget', 'inequalityTypes'];
  assert.deepEqual(laptop.tall.filter(item => !allowedTall.includes(item.split(': ')[1])), []);

  // Lamps 8, 4 and 1 make 13, a byte stores a letter, and each fold doubles the layers.
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/number-systems`);
  await openRows();
  const lamps = page.locator('[data-widget=lampNumber]'), byte = page.locator('[data-widget=lampByte]');
  for (const worth of [8, 4, 1]) await lamps.locator(`[data-act=lamp][data-v="${worth}"]`).click();
  assert.equal(await lamps.locator('.lamps b').allTextContents().then(digits => digits.join('')), '1101');
  assert.match(await lamps.locator('[data-example-result]').textContent(), /1101/);
  await byte.locator('[data-act=show][data-v="65"]').click();
  await byte.locator('[data-act=lamp][data-v="2"]').click();
  assert.match(await byte.locator('[data-example-result]').textContent(), /01000011.*C/);
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/powers-roots`);
  await openRows();
  const folding = page.locator('[data-widget=foldPaper]');
  for (let fold = 0; fold < 5; fold++) await folding.locator('[data-act=fold]').click();
  assert.match(await folding.locator('[data-example-result] annotation').textContent(), /= 2\^\{5\} = 32$/);
  for (let fold = 0; fold < 5; fold++) await folding.locator('[data-act=fold]').click();
  assert.equal(await folding.locator('[data-act=fold]').isDisabled(), true);
  // The class drawing shows 24 and 30 students with 18 and 21 coloured, and the discount takes 50 of 250 squares.
  assert.deepEqual(await page.evaluate(() => {
    const count = (svg, text) => svg.split(text).length - 1;
    return [count(vClassGrids().svg, '<rect'), count(vClassGrids().svg, '#6366f1'), count(vClassGrids().svg, '#0d9488'), count(vDiscountHundreds().svg, '" fill="#e11d48"/>'), count(vDiscountHundreds().svg, '<rect')];
  }), [54, 18, 21, 50, 250]);

  // The tenth bag of oranges sends all ten into a crate, sixths fit both bars, and the number line shows both readings of a move.
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/place-value`);
  await openRows();
  const packing = page.locator('[data-widget=packOranges]');
  const packed = () => packing.locator('[data-example-result] annotation').textContent();
  for (let bag = 0; bag < 9; bag++) await packing.locator('[data-act=bag]').click();
  assert.match(await packed(), /^0 .*100 \+ 9 .*10 \+ 33 = 123$/);
  await packing.locator('[data-act=bag]').click();
  assert.match(await packed(), /^1 .*100 \+ 0 .*10 \+ 23 = 123$/);
  assert.equal(await packing.locator('.bag-slide').count(), 10);
  await packing.locator('[data-act=allBags]').click();
  assert.match(await packed(), /^1 .*100 \+ 2 .*10 \+ 3 = 123$/);
  assert.equal(await packing.locator('.bag-slide').count(), 0);
  assert.equal(await packing.locator('[data-act=bag]').isDisabled(), true);
  // The 347 oranges move the same way: 10 full bags never stay outside a crate.
  assert.deepEqual(await page.evaluate(() => [0, 9.5, 10, 24.5, 49].map(step => vOrangeGroups(step / 49).svg.match(/\d+ \+ \d+ \+ \d+ = 347/)?.[0])),
    ['0 + 0 + 347 = 347', '0 + 90 + 257 = 347', '100 + 0 + 247 = 347', '100 + 90 + 157 = 347', '300 + 40 + 7 = 347']);
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/fractions`);
  await openRows();
  const pieces = page.locator('[data-widget=commonPieces]');
  assert.equal(await pieces.locator('[data-example-result] .katex').count(), 0);
  await pieces.locator('[data-act=six]').click();
  assert.match(await pieces.locator('[data-example-result] annotation').textContent(), /5\}?\{6/);
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/negative-numbers`);
  await openRows();
  const walk = page.locator('[data-widget=numberline]');
  for (let i = 0; i < 4; i++) await walk.locator('[data-v="1"]').click();
  assert.deepEqual(await walk.locator('[data-res] > div').allTextContents(), ['3 + 4 = 7', '3 − (−4) = 7']);

  // A pool guess is checked after 3 hours, the stairs follow the slope, and a line's steps are counted one by one.
  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/linear-functions`);
  await openRows();
  const pool = page.locator('[data-widget=poolGuess]'), stairs = page.locator('[data-widget=slopeStairs]');
  assert.equal(await pool.locator('[data-act=hour]').isDisabled(), true);
  await pool.locator('[data-act=guess][data-v="1500"]').click();
  for (let hour = 0; hour < 3; hour++) await pool.locator('[data-act=hour]').click();
  assert.equal(await pool.locator('[data-example-result] annotation').first().textContent(), '2000 + 500 + 500 + 500 = 3500');
  assert.match(await pool.locator('[data-example-result]').textContent(), /١٥٠٠ هي الزيادة فقط/);
  await pool.locator('[data-act=guess][data-v="3500"]').click();
  assert.match(await pool.locator('[data-example-result]').textContent(), /توقّعك صحيح/);
  for (const [rise, word] of [[3, 'متزايد'], [0, 'مستوية'], [-2, 'متناقص']]) {
    await stairs.locator('input').fill(String(rise));
    assert.ok((await stairs.locator('[data-example-result]').textContent()).includes(word), `Slope ${rise}`);
  }
  assert.deepEqual(await page.evaluate(() => [[[0, 1], [3, 5], [6, 9]], [[0, 9], [3, 5], [6, 1]], [[0, 4], [3, 4], [6, 4]], [[2, 1], [2, 5], [2, 9]]].map(points =>
    vSlope({ points }, 1).svg.split('rotate(').length - 1)), [14, 14, 6, 8]);

  // Every translated string needs all four languages, and the interface keys must match.
  await page.goto(`${origin}/Understand_Math.html?lang=es#home`);
  assert.deepEqual(await page.evaluate(() => {
    const missing = Object.keys(I18N.en).filter(key => !I18N.es[key] || !I18N.fr[key]), seen = new Set();
    const visit = (value, path) => {
      if (!value || typeof value !== 'object' || seen.has(value)) return;
      seen.add(value);
      if (typeof value.en === 'string' && typeof value.ar === 'string') {
        if (!value.es?.trim() || !value.fr?.trim()) missing.push(`${path}: ${value.en}`);
        return;
      }
      for (const key in value) visit(value[key], `${path}.${key}`);
    };
    Object.entries({ LESSONS, TOPICS, PEOPLE, TIMELINE, RESOURCES, WIDGETS, CONCEPTS, CEX, LEARNING_PATHS, TRANSFER_SOLUTIONS, NEWSLETTER_TEXT })
      .forEach(([name, value]) => visit(value, name));
    return missing;
  }), []);

  // The language menu keeps the current lesson and fits the header at each width.
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(`${origin}/Understand_Math.html?lang=en#lesson/trigonometric-functions`);
    for (const [lang, dir, brand] of [['es', 'ltr', 'Entiende las Matemáticas'], ['fr', 'ltr', 'Comprendre les Mathématiques'], ['ar', 'rtl', 'افهم الرياضيات'], ['en', 'ltr', 'Understand Math']]) {
      await page.locator('#lang').selectOption(lang);
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      assert.equal(await page.locator('html').getAttribute('dir'), dir);
      assert.equal(await page.locator('header [data-i18n=brand]').textContent(), brand);
      assert.equal(new URL(page.url()).hash, '#lesson/trigonometric-functions');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${lang} header at ${width}px`);
      const formulas = (await page.locator('.eqblock annotation').allTextContents()).join(' ');
      assert.match(formulas, lang === 'es' ? /operatorname\{sen\} *θ/ : /\\sin *θ/);
    }
  }

  // Answers saved before Spanish and French were added must still match their questions.
  assert.ok(await page.evaluate(() => {
    const block = LESSONS.flatMap(lesson => lesson.blocks).find(item => item.t === 'mcq' && item.options.some(option => option.es));
    const strip = ({ en, ar }) => ({ en, ar });
    const options = block.options.map(option => typeof option === 'string' ? option : strip(option));
    return quizStorageKey(block, 'lesson:1') === 'lesson:' + JSON.stringify([block.q.en, block.answer, options]);
  }));

  for (const [lang, bio] of [
    ['ar', /جامعة شريف.*هارفارد/], ['en', /Sharif University.*Harvard/], ['es', /Universidad.*Sharif.*Harvard/],
    ['fr', /université.*Sharif.*Harvard/i]
  ]) {
    await page.goto(`${origin}/Understand_Math.html?lang=${lang}#history`);
    const stories = page.locator('#history-stories .history-story');
    assert.equal(await stories.count(), 15);
    assert.equal(await stories.locator('.evidence.documented').count(), 9);
    assert.equal(await stories.locator('.evidence.disputed').count(), 3);
    assert.equal(await stories.locator('.evidence.legend').count(), 3);
    assert.ok(await page.evaluate(() => TIMELINE.every(entry => ['ar', 'en', 'es', 'fr'].every(lang => entry.t[lang].length > 100))));
    assert.ok((await page.locator('#historygrid .story p').allTextContents()).every(text => text.length > 100));
    const timelineEntry = page.locator('.tl-item').first();
    await timelineEntry.click();
    assert.ok((await page.locator('.tl-card > p').first().innerText()).length > 100);
    assert.match(await page.locator('#person-4').innerText(), bio);
    assert.equal(await page.locator('#history a[href*="/Biographies/"]').count(), 0);
    await stories.last().locator('a').click();
    await page.waitForURL(url => url.hash === '#lesson/exponential-logarithmic');
  }

  await page.goto(`${origin}/Understand_Math.html?lang=ar#lesson/trigonometric-functions`);
  await openRows();
  const wave = page.locator('[data-widget=unitcircle]');
  await wave.waitFor();
  assert.deepEqual(await wave.locator('[data-graph=wave] text').evaluateAll(labels =>
    labels.map(label => [...label.children].map(part => part.textContent).join(' '))), [
    '0° 0', '30° 1/2', '45° √2/2', '60° √3/2', '90° 1', '120° √3/2', '135° √2/2', '150° 1/2', '180° 0',
    '210° −1/2', '225° −√2/2', '240° −√3/2', '270° −1', '300° −√3/2', '315° −√2/2', '330° −1/2', '360° 0']);
  assert.ok(await page.evaluate(() => KNOWN_ANGLES.every(({ angle }) => {
    const value = text => { const [top, bottom = '1'] = text.replace('−', '-').split('/');
      return (top.startsWith('-') ? -1 : 1) * (top.includes('√') ? Math.sqrt(top.split('√')[1]) : Math.abs(top)) / bottom; };
    const theta = angle * Math.PI / 180, tangent = exactTangent(angle);
    return Math.abs(value(exactSine(angle)) - Math.sin(theta)) < 1e-9 &&
      Math.abs(value(exactCosine(angle)) - Math.cos(theta)) < 1e-9 &&
      (tangent === undefined ? angle % 180 === 90 : Math.abs(value(tangent) - Math.tan(theta)) < 1e-9);
  })));
  const coordinates = page.locator('[data-widget=unitCoordinates]');
  await coordinates.locator('[data-act=angle][data-v="210"]').click();
  assert.match(await coordinates.locator('svg[data-svg]').innerHTML(), /\(−√3\/2, −1\/2\)/);
  const ratios = page.locator('[data-widget=radiusRatios]');
  for (const [r, y] of [[2, '1'], [4, '2']]) {
    await ratios.locator('[data-k=r]').fill(String(r));
    const sine = (await ratios.locator('[data-res] > div').first().innerText()).replace(/\s+/g, '');
    assert.ok(sine.includes(`=${y}${r}=12=0.5`), sine);
  }

  for (const [lang, queries, resultName, heading] of [
    ['ar', ['اكتشف العدد', 'الدائرة'], 'اكتشف العدد π', 'الدائرة'],
    ['en', ['Discover π', 'Circles'], 'Discover π', 'Circles'],
    ['es', ['Descubre π', 'Círculos', 'circulos'], 'Descubre π', 'Circunferencias y círculos'],
    ['fr', ['Découvrez π', 'Cercles', 'decouvrez'], 'Découvrez π', 'Cercles et disques']
  ]) {
    await page.goto(`${origin}/Understand_Math.html?lang=${lang}#home`);
    for (const query of queries) {
      await page.locator('#search').fill(query);
      await page.locator('#results [data-hit]').filter({ hasText: resultName }).click();
      await page.waitForURL(url => url.hash === '#lesson/circles');
      assert.equal(await page.locator('#lessontitle').innerText(), heading);
      assert.equal(await page.locator('article.lesson > [data-widget=discoverPi]').count(), 1);
      assert.equal(await page.locator('article.lesson-featured').count(), 0);
      await page.locator('[data-widget=discoverPi] [data-act=reveal]').click();
      assert.match(await page.locator('[data-widget=discoverPi]').innerText(), /3\.14159265/);
      await page.locator('[data-widget=discoverPi] [data-act=reveal]').click();
    }
  }

  await page.goto(`${origin}/Understand_Math.html?lang=en#lab`);
  assert.equal(await page.locator('#navlinks a[href="#lab"], section#lab').count(), 0);
  await page.locator('#topicgrid [data-topic="6"]').click();
  const probabilityEntry = page.locator('#detail [data-lesson]').filter({ hasText: /^Probability\s*·/ });
  assert.match(await probabilityEntry.innerText(), /Interactive demo/);
  await probabilityEntry.click();
  await page.waitForURL(url => url.hash === '#lesson/probability?topic=6');
  await openRows();
  const coinActivity = page.locator('#lessonview .labhost #probability');
  await coinActivity.locator('#coinreset').click();
  const initialCount = await coinActivity.locator('#coinout').innerText();
  await coinActivity.locator('[data-toss="100"]').click();
  assert.notEqual(await coinActivity.locator('#coinout').innerText(), initialCount);
  await page.goBack();
  await page.locator('#detail .lessonlist').waitFor();
  assert.equal(await page.locator('#lesson-activities #probability').count(), 1);

  await page.locator('#search').fill('Probability experiment');
  await page.locator('#results [data-hit]').filter({ hasText: 'Probability experiment' }).click();
  await page.waitForURL(url => url.hash === '#lesson/probability');
  await page.locator('.lesson .labhost #probability').waitFor();

  for (const lang of ['ar', 'en', 'es', 'fr']) {
    await page.goto(`${origin}/${lang}/lessons/dynamical-systems.html`);
    await openRows();
    const history = page.locator('.box.hist').filter({ has: page.locator('.history-milestones') });
    assert.equal(await history.locator('.history-diagram').count(), 2);
    assert.equal(await history.locator('.history-trajectory').count(), 2);
    assert.match(await history.innerText(), lang === 'ar' ? /١٨٩٠[\s\S]*١٩٦٣/ : /1890[\s\S]*1963/);
    assert.match(await history.locator('figcaption').last().innerText(), /1\.0001/);
  }

  for (const lang of ['ar', 'en', 'es', 'fr']) {
    await page.goto(`${origin}/${lang}/lessons/linear-equations.html`);
    assert.equal(await page.locator('.lesson-definition').count(), 1);
    assert.match(await page.locator('.lesson svg[aria-label]').allTextContents().then(parts => parts.join(' ')), /2x/);
  }

  await page.goto(`${origin}/ar/lessons/fractions.html`);
  await page.locator('#lessontitle').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ar');
  await page.locator('[data-complete-lesson]').click();
  await page.reload();
  assert.equal(await page.locator('[data-complete-lesson]').getAttribute('aria-pressed'), 'true');

  // A row opens when its title is pressed and stays open after a language change.
  const row = page.locator('.lesson-row').filter({ has: page.locator('[data-widget=paperFolds]') });
  assert.equal(await row.locator('[data-widget=paperFolds]').isVisible(), false);
  await row.locator(':scope > summary').click();
  await row.locator('[data-widget=paperFolds]').waitFor();
  await page.locator('#lang').selectOption('en');
  await row.locator('[data-widget=paperFolds]').waitFor();
  assert.equal(await page.locator('.lesson-row[open]').count(), 1);
  // Even when the language changes before the browser reports that the row opened or closed.
  const openAfterPress = lang => page.evaluate(lang => {
    document.querySelector('[data-widget=paperFolds]').closest('details').querySelector('summary').click();
    setLanguage(lang);
    return document.querySelectorAll('.lesson-row[open]').length;
  }, lang);
  assert.equal(await openAfterPress('ar'), 0);
  assert.equal(await openAfterPress('en'), 1);

  await page.goto(`${origin}/Understand_Math.html?lang=en#lessons`);
  await page.locator('#resume-lesson').waitFor();
  assert.match(await page.locator('#resume-lesson').innerText(), /fractions/i);
  await page.locator('#lesson-level').selectOption('university');
  const shownTopics = await page.locator('#topicgrid [data-topic]').evaluateAll(nodes => nodes.map(node => Number(node.dataset.topic)));
  assert.deepEqual(shownTopics, await page.evaluate(() => TOPICS.flatMap((topic, i) =>
    topic.lessons.some(entry => lessonBySlug(entry.slug)?.difficulty === 'university') ? [i] : [])));
  await page.locator('#topicgrid [data-topic]').first().click();
  await page.locator('#detail .lessonlist a').first().waitFor();
  assert.ok(await page.locator('#detail .lessonlist a').evaluateAll(items =>
    items.length > 0 && items.every(item => item.textContent.includes(t('lvl.university')))));
  const filteredCount = await page.locator('#detail .lessonlist a').count();
  await page.locator('#detail [data-all-levels]').click();
  assert.ok(await page.locator('#detail .lessonlist a').count() > filteredCount);
  await page.goBack();
  assert.equal(await page.locator('#lesson-level').inputValue(), '');
  await page.locator('#topicgrid [data-topic="0"]').click();
  const topicContent = page.locator('#main > #detail:not([hidden])');
  await topicContent.locator('.lessonlist a').first().waitFor();
  assert.equal(await topicContent.locator('.topic-check, .quiz').count(), 0);
  await page.goBack();
  await topicContent.waitFor({state:'hidden'});

  for (const [lang, width, title] of [
    ['ar', 390, 'العد والقيمة المنزلية'],
    ['en', 1280, 'Counting and place value'],
    ['es', 390, 'Conteo y valor posicional'],
    ['fr', 390, 'Numération et valeur de position']
  ]) {
    await page.setViewportSize({width, height: 850});
    await page.goto(`${origin}/Understand_Math.html?lang=${lang}#topics`);
    const topicCard = page.locator('#topicgrid [data-topic="0"]');
    await topicCard.scrollIntoViewIfNeeded();
    const catalogueScroll = await page.evaluate(() => scrollY);
    await topicCard.click();
    await page.waitForURL(url => url.hash === '#lessons?topic=0');
    await topicContent.waitFor();
    assert.equal(await page.locator('#lessons').isVisible(), false);
    assert.equal(await page.evaluate(() => scrollY), 0);
    assert.ok((await page.title()).startsWith(await page.locator('#detailtitle').innerText()));
    const ranks = await topicContent.locator('.lessonlist [data-lesson]').evaluateAll(links => links.map(link => {
      const [topic, entry] = link.dataset.lesson.split(',').map(Number);
      return levelRank(lessonBySlug(TOPICS[topic].lessons[entry].slug)?.difficulty);
    }));
    assert.deepEqual(ranks, [...ranks].sort((a, b) => a - b));
    const lesson = topicContent.locator('.lessonlist [data-lesson]').filter({hasText: title});
    await lesson.click();
    await page.waitForURL(url => url.hash === '#lesson/place-value?topic=0');
    const lessonView = page.locator('#main > #lessonview');
    await lessonView.locator('#lessontitle').getByText(title, {exact: true}).waitFor();
    assert.equal(await topicContent.count(), 0);
    assert.equal(await lessonView.locator('.lesson-definition').count(), 1);
    const next = lessonView.locator('.lessonnav a').last();
    const nextTitle = await next.locator('.lesson-neighbor-name').innerText();
    await next.click();
    await lessonView.locator('#lessontitle').getByText(nextTitle, {exact: true}).waitFor();
    await lessonView.locator('.crumbs a[href="#lessons?topic=0"]').click();
    await topicContent.waitFor();
    await page.reload();
    await topicContent.waitFor();
    await page.goBack();
    await page.goBack();
    await page.goBack();
    await topicContent.waitFor();
    await page.goBack();
    await topicCard.waitFor();
    assert.equal(new URL(page.url()).hash, '#topics');
    await page.waitForFunction(y => Math.abs(scrollY - y) <= 2, catalogueScroll);
  }

  for (const lang of ['ar', 'en', 'es', 'fr']) {
    await page.setViewportSize({width: 320, height: 850});
    for (const [slug, type, values] of [
      ['unit-conversion', 'cat', ['length', 'mass', 'volume', 'time', 'data', 'currency', 'temp']],
      ['inequalities', 'type', ['linear', 'and', 'or', 'absolute', 'quadratic', 'rational']]
    ]) {
      await page.goto(`${origin}/${lang}/lessons/${slug}.html`);
      await openRows();
      for (const value of values) {
        const tab = page.locator(`[data-act="${type}"][data-v="${value}"]`);
        const group = tab.locator('..');
        const tabRect = await tab.boundingBox(), groupRect = await group.boundingBox();
        assert.ok(tabRect.x >= groupRect.x && tabRect.x + tabRect.width <= groupRect.x + groupRect.width + 1);
        await tab.click();
        assert.equal(await tab.getAttribute('aria-pressed'), 'true');
      }
    }
  }
  // The questions are hidden, but their answers must still be checked correctly if they are shown again.
  assert.deepEqual(await page.evaluate(() => {
    const graded = (key, value) => numericQuizCorrect(lessonForKey(key), value);
    return [graded('sequences-recursion:35', '1,023'), graded('sequences-recursion:35', '١٬٠٢٣'),
      graded('percentages:36', '25%'), graded('percentages:36', '٢٥٪'), graded('percentages:35', '75%')];
  }), [true, true, true, true, false]);
  assert.equal(await page.evaluate(() => parseNumber('1,25')), 1.25);
  assert.equal(await page.evaluate(() => parseNumber('3/8')), 0.375);

  await page.goto(`${origin}/en/lessons/derivatives.html`);
  const formal = page.locator('.deeper-lesson');
  assert.equal(await formal.getAttribute('open'), null);
  await formal.locator(':scope > summary').click();
  await formal.locator('[data-widget="derivativeBands"]').waitFor();

  await page.goto(`${origin}/en/lessons/angles-triangles.html`);
  const similar = page.locator('.lesson-row.example').filter({ has: page.getByRole('heading', { name: /enlarge a triangle/ }) });
  assert.equal(await similar.locator('figure').isVisible(), false);
  await similar.locator(':scope > summary').click();
  assert.equal(await similar.locator('figure svg[role="img"]').count(), 1);
  assert.equal(await similar.locator('figure').isVisible(), true);

  for (const lang of ['ar', 'en', 'es', 'fr']) {
    await page.goto(`${origin}/${lang}/lessons/matrices.html`);
    const matrix = page.locator('.eqblock mtable').first();
    const rows = await matrix.locator('mtr').evaluateAll(rows =>
      rows.map(row => Array.from(row.querySelectorAll('mtd'), cell => cell.textContent)));
    assert.deepEqual(rows, [['a', 'b'], ['c', 'd']]);
  }
  await page.goto(`${origin}/ar/lessons/cryptography.html`);
  await openRows();
  const shift = page.locator('figcaption .m[dir="ltr"]').filter({ hasText: 'A→D' }).first();
  assert.equal(await shift.evaluate(el => getComputedStyle(el).direction), 'ltr');

  const feedbackPage = await browser.newPage();
  const endpoint = 'https://script.google.com/macros/s/test-deployment/exec';
  let submitted;
  await feedbackPage.route(`${endpoint}**`, async route => {
    const payload = route.request().postData() ? JSON.parse(route.request().postData()) : null;
    if (payload?.action === 'feedback') submitted = payload;
    await route.fulfill({
      json: payload?.action === 'feedback' ? { sent: true } : { count: 1 },
      headers: { 'access-control-allow-origin': '*' }
    });
  });
  await feedbackPage.route(`${origin}/**`, async route => {
    const path = new URL(route.request().url()).pathname;
    const file = resolve(root, '.' + path);
    if (path !== '/Understand_Math.html') return route.fulfill({ path: file });
    const markup = await readFile(file, 'utf8');
    await route.fulfill({ contentType: 'text/html', body: markup.replace(/data-endpoint="[^"]*"/, `data-endpoint="${endpoint}"`) });
  });
  await feedbackPage.goto(`${origin}/Understand_Math.html?lang=en`);
  await feedbackPage.locator('#site-visits').waitFor();
  assert.equal(await feedbackPage.locator('#site-visit-count').textContent(), '1');
  await feedbackPage.locator('#site-feedback-title').click();
  await feedbackPage.locator('#site-feedback-message').fill('Please add another example of symmetry.');
  await feedbackPage.locator('#site-feedback-send').click();
  await feedbackPage.getByText('Your feedback was sent.').waitFor();
  assert.equal(submitted?.message, 'Please add another example of symmetry.');
  assert.equal(await feedbackPage.locator('#site-feedback-message').inputValue(), '');
  await feedbackPage.close();

  // The sign-up box shows only when the service supports it. The real service code answers here.
  const service = createService();
  const newsletterPage = await browser.newPage({ viewport: { width: 390, height: 850 } });
  newsletterPage.on('pageerror', error => errors.push(error.message));
  let supported = false;
  await newsletterPage.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url());
    if (request.url().startsWith(endpoint)) {
      const result = request.method() === 'POST' ? service.post(request.postData()) : service.get('visits');
      if (!supported) delete result.newsletter;
      return route.fulfill({ json: result, headers: { 'access-control-allow-origin': '*' } });
    }
    if (url.origin !== origin) return route.abort();
    if (url.pathname !== '/Understand_Math.html') return route.fulfill({ path: resolve(root, '.' + url.pathname) });
    const markup = await readFile(resolve(root, '.' + url.pathname), 'utf8');
    await route.fulfill({ contentType: 'text/html', body: markup.replace(/data-endpoint="[^"]*"/, `data-endpoint="${endpoint}"`) });
  });
  const news = newsletterPage.locator('#newsletter');
  await newsletterPage.goto(`${origin}/Understand_Math.html?lang=ar#home`);
  await newsletterPage.locator('#site-visits').waitFor();
  assert.equal(await news.isVisible(), false);
  supported = true;
  await newsletterPage.reload();
  await news.waitFor();
  assert.equal(await newsletterPage.locator('#newsletter-act').isVisible(), false);
  await newsletterPage.locator('#newsletter-email').fill('not-an-address');
  await newsletterPage.locator('#newsletter-send').click();
  await news.getByText('تحقّق من عنوان البريد الإلكتروني.').waitFor();
  assert.equal(service.mail.length, 0);
  await newsletterPage.locator('#newsletter-email').fill('student@example.com');
  await newsletterPage.locator('#newsletter-send').click();
  await news.getByText('بقيت خطوة واحدة').waitFor();
  assert.ok(await newsletterPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  const open = async message => {
    const link = new URL(message.body.match(/https:\S+/)[0]);
    await newsletterPage.goto(`${origin}/Understand_Math.html${link.search}${link.hash}`);
    await news.waitFor();
    assert.equal(await newsletterPage.locator('#newsletter-form').isVisible(), false);
  };
  await open(service.mail[0]);
  assert.deepEqual(service.subscribers(), []);
  await news.getByRole('button', { name: 'تأكيد الاشتراك' }).click();
  await news.getByText('تم اشتراكك.').waitFor();
  assert.deepEqual(service.subscribers(), ['student@example.com']);
  assert.equal(new URL(newsletterPage.url()).searchParams.has('token'), false);
  service.setNews({ ar: { subject: 'جديد', text: 'درس جديد' } });
  service.run('sendNews');
  await open(service.mail[1]);
  await news.getByRole('button', { name: 'إلغاء الاشتراك' }).click();
  await news.getByText('أُلغي اشتراكك').waitFor();
  assert.deepEqual(service.subscribers(), []);
  await newsletterPage.close();

  const staticPage = await browser.newPage({javaScriptEnabled:false});
  await staticPage.route(`${origin}/**`, route => route.fulfill({path:resolve(root,'.'+new URL(route.request().url()).pathname)}));
  await staticPage.goto(`${origin}/en/lessons/chain-rule.html`);
  assert.match(await staticPage.title(), /The chain rule/);
  await staticPage.locator('[data-static-lesson] h1').waitFor();
  await staticPage.goto(`${origin}/es/lessons/chain-rule.html`);
  assert.match(await staticPage.title(), /La regla de la cadena \| Entiende las Matemáticas/);
  assert.deepEqual(await staticPage.locator('link[hreflang]').evaluateAll(links => links.map(link => link.hreflang)), ['en', 'ar', 'fr']);
  await staticPage.goto(`${origin}/fr/lessons/chain-rule.html`);
  assert.match(await staticPage.title(), /La règle de la chaîne \| Comprendre les Mathématiques/);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
