import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, readdir, copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFile(join(root, path), 'utf8');
const slugs = JSON.parse(await read('lessons/order.json'));
if (new Set(slugs).size !== slugs.length || slugs.some(slug => !/^[a-z0-9-]+$/.test(slug))) {
  throw new Error('Invalid lesson order.');
}
const languages = {
  en: { dir: 'ltr', brand: 'Understand Math', lessons: 'Lessons in English', index: 'Lesson index' },
  ar: { dir: 'rtl', brand: 'افهم الرياضيات', lessons: 'الدروس بالعربية', index: 'فهرس الدروس' },
  es: { dir: 'ltr', brand: 'Entiende las Matemáticas', lessons: 'Lecciones en español', index: 'Índice de lecciones' },
  fr: { dir: 'ltr', brand: 'Comprendre les Mathématiques', lessons: 'Leçons en français', index: 'Index des leçons' }
};
const codes = Object.keys(languages);
const levels = {
  foundation: ['Foundation', 'تأسيسي', 'Fundamentos', 'Bases'],
  beginner: ['Beginner', 'مبتدئ', 'Principiante', 'Débutant'],
  intermediate: ['Intermediate', 'متوسط', 'Intermedio', 'Intermédiaire'],
  advanced: ['Advanced', 'متقدم', 'Avanzado', 'Avancé'],
  university: ['University', 'جامعي', 'Universitario', 'Universitaire']
};
/** Every {en, …} object in a lesson needs a non-empty string in each language. */
const untranslated = value => {
  if (!value || typeof value !== 'object') return [];
  if (!Array.isArray(value) && 'en' in value) {
    return codes.some(code => typeof value[code] !== 'string' || !value[code].trim()) ? [value.en] : [];
  }
  return Object.values(value).flatMap(untranslated);
};
const blockTypes = blocks => blocks.flatMap(block => [block.t, ...blockTypes(block.blocks || [])]);
const requiredBlocks = ['model', 'mistake', 'apply', 'summary'];
function decimalComma(value) {
  if (!value || typeof value !== 'object') return undefined;
  for (const code of ['es', 'fr']) {
    if (typeof value[code] !== 'string') continue;
    // A comma between coordinates or interval endpoints is a separator.
    const prose = value[code].replace(/[(\[]\s*[−-]?\d+(?:\.\d+)?(?:\s*,\s*[−-]?\d+(?:\.\d+)?)+\s*[)\]]/g, '');
    const match = prose.match(/\d+,\d+/);
    if (match) return `${code}: ${match[0]}`;
  }
  for (const child of Object.values(value)) {
    const match = decimalComma(child);
    if (match) return match;
  }
}
const lessons = await Promise.all(slugs.map(async slug => {
  const lesson = JSON.parse(await read(`lessons/${slug}.json`));
  if (lesson.slug !== slug || !lesson.definition?.en || !Object.hasOwn(levels, lesson.difficulty)) {
    throw new Error(`Invalid lesson source: ${slug}`);
  }
  const missing = untranslated(lesson);
  if (missing.length) throw new Error(`Missing translation in ${slug}: ${missing[0]}`);
  const types = blockTypes(lesson.blocks);
  const missingBlocks = requiredBlocks.filter(type => !types.includes(type));
  if (missingBlocks.length) throw new Error(`Missing publication blocks in ${slug}: ${missingBlocks.join(', ')}`);
  if (types.filter(type => type === 'mcq' || type === 'num').length < 3) {
    throw new Error(`Expected at least three graded checks in ${slug}.`);
  }
  const comma = decimalComma(lesson);
  if (comma) throw new Error(`Use a decimal point in ${slug} (${comma}).`);
  return lesson;
}));
const files = (await readdir(join(root, 'lessons'))).filter(name => name.endsWith('.json') && name !== 'order.json');
if (files.some(name => !slugs.includes(name.slice(0, -5)))) throw new Error('A lesson is missing from lessons/order.json.');

const bundle = `/* Generated from lessons/*.json by npm run build. */\nconst T = (en, ar, es, fr) => ({ en, ar, es, fr });\nconst LESSONS = [\n${lessons.map(lesson => JSON.stringify(lesson)).join(',\n')}\n];\n`;
if (process.argv.includes('--check')) {
  if (await read('lesson-data.js') !== bundle) throw new Error('Lesson bundle is stale. Run npm run build.');
} else {
  await writeFile(join(root, 'lesson-data.js'), bundle);
}

if (process.argv.includes('--pages')) {
  const out = join(root, 'dist');
  await mkdir(out, { recursive: true });
  const base = process.env.SITE_URL;
  const siteBase = base ? new URL(base.endsWith('/') ? base : base + '/') : undefined;
  const escape = text => text.replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  const feedback = process.env.FEEDBACK_ENDPOINT?.trim();
  if (feedback && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(feedback)) {
    throw new Error('FEEDBACK_ENDPOINT must be a Google Apps Script deployment URL ending in /exec.');
  }
  const page = (await read('Understand_Math.html'))
    .replace('content="share-card.png"', `content="${escape(siteBase ? new URL('share-card.png', siteBase).href : 'share-card.png')}"`)
    .replace(/id="site-services" data-endpoint="([^"]*)"/, (_, saved) => `id="site-services" data-endpoint="${feedback ? escape(feedback) : saved}"`);
  const assets = [...new Set([...page.matchAll(/(?:src|href)="([a-z][a-z0-9-]*\.(?:js|css))"/g)].map(match => match[1]))];
  /* Open pages compare this version with version.txt, and a new version also gives every script a new address. */
  const hash = createHash('sha256').update(page);
  for (const file of assets) hash.update(await read(file));
  const version = hash.digest('hex').slice(0, 12);
  const source = page.replace('</head>', `<meta name="um-version" content="${version}">\n</head>`);
  const versioned = html => html.replace(/((?:src|href)="(?:\.\.\/\.\.\/)?[a-z][a-z0-9-]*\.(?:js|css))"/g, `$1?v=${version}"`);
  const meta = '<meta name="um-site-root" content="">';
  const home = versioned(source).replace('</head>', meta + '\n</head>').replace(
    '<div id="learning-paths"></div>',
    '<div id="learning-paths"></div><p><a class="chip" href="catalogue.html" data-i18n="lessons.direct">Direct lesson addresses</a></p>');
  await Promise.all([writeFile(join(out, 'index.html'), home), writeFile(join(out, 'Understand_Math.html'), home), writeFile(join(out, 'version.txt'), version)]);
  await Promise.all(['noto-sans-arabic.woff2', 'noto-sans-arabic-license.txt', 'favicon.png', 'share-card.png', 'optimisation-roads.webp', 'optimisation-food.webp', 'katex-license.txt'].map(file => copyFile(join(root, file), join(out, file))));
  await mkdir(join(out, 'katex-fonts'), { recursive: true });
  await Promise.all((await readdir(join(root, 'katex-fonts'))).map(file =>
    copyFile(join(root, 'katex-fonts', file), join(out, 'katex-fonts', file))));
  await Promise.all(assets.map(file => copyFile(join(root, file), join(out, file))));

  const plain = text => text.replace(/[$*]/g, '').replace(/\[\[(.*?)\|(.*?)\]\]/g, '$1/$2').replace(/\\([a-z]+)/g, '$1');
  const routes = [];
  for (const lang of codes) {
    for (const lesson of lessons) {
      const slug = lesson.slug;
      const { dir, brand, index } = languages[lang];
      const title = escape(lesson.title[lang]);
      const relativeAssets = source.replace(/((?:src|href)=")([a-z][a-z0-9-]*\.(?:js|css|png))"/g, '$1../../$2"');
      const path = `${lang}/lessons/${slug}.html`;
      routes.push(path);
      const markup = relativeAssets
        .replace(/<html[^>]*>/, `<html lang="${lang}" dir="${dir}">`)
        .replace(/<title>[^<]*<\/title>/, `<title>${title} | ${brand}</title>`)
        .replace(/(<meta property="og:title" content=")[^"]+"/, `$1${title} | ${brand}"`)
        .replace(/(<meta property="og:description" content=")[^"]+"/, `$1${escape(plain(lesson.definition[lang]))}"`)
        .replace('content="share-card.png"', 'content="../../share-card.png"')
        .replace(/<meta name="description"[^>]*>/, '')
        .replace('</head>', `<meta name="description" content="${escape(plain(lesson.definition[lang]))}">
<meta name="um-site-root" content="../../">
<meta name="um-default-language" content="${lang}">
<meta name="um-default-lesson" content="${slug}">
${codes.filter(code => code !== lang).map(code => `<link rel="alternate" hreflang="${code}" href="../../${code}/lessons/${slug}.html">`).join('\n')}
</head>`)
        .replace('<div id="homeview">', '<div id="homeview" hidden>')
        .replace('<div id="lessonview" hidden></div>', `<article class="lesson" data-static-lesson>
<h1>${title}</h1><p>${escape(plain(lesson.definition[lang]))}</p>
<ul>${lesson.objectives.map(obj => `<li>${escape(plain(obj[lang]))}</li>`).join('')}</ul>
<p><a href="../../catalogue.html">${index}</a></p></article>
<div id="lessonview" hidden></div>`);
      await mkdir(dirname(join(out, path)), { recursive: true });
      await writeFile(join(out, path), versioned(markup));
    }
  }
  const list = codes.map((lang, index) => `<section lang="${lang}" dir="${languages[lang].dir}">
<h2>${languages[lang].lessons}</h2>${Object.entries(levels).map(([level, names]) => `
<h3>${names[index]}</h3><ul>${lessons.filter(lesson => lesson.difficulty === level).map(lesson =>
    `<li><a href="${lang}/lessons/${lesson.slug}.html">${escape(lesson.title[lang])}</a></li>`).join('')}</ul>`).join('')}</section>`).join('');
  await writeFile(join(out,'catalogue.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lesson index | Understand Math</title><main><h1>${codes.map(lang => languages[lang].brand).join(' · ')}</h1>${list}</main></html>`);
  if (base) {
    const urls = ['catalogue.html', ...routes].map(path => `<url><loc>${escape(new URL(path, siteBase).href)}</loc></url>`).join('');
    await writeFile(join(out,'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  }
  console.log(`Generated ${routes.length} lesson pages in dist/.`);
}
