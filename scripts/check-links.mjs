import { execFile } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { promisify } from 'node:util';

const run = promisify(execFile);
const urls = new Set();
const files = [
  ...(await readdir('lessons')).map(file => 'lessons/' + file),
  'Understand_Math.html', 'history.js', 'practice-questions.js'
];
for (const file of files) {
  const source = await readFile(file, 'utf8');
  for (const match of source.matchAll(/https?:\/\/[^\s<>"'`{}$]+/g)) {
    if (source.slice(match.index + match[0].length).startsWith('${')) continue;
    const url = match[0].replace(/[,.;]+$/, '');
    try {
      const parsed = new URL(url);
      if (parsed.host.includes('.')) urls.add(url);
    } catch { /* Only complete source URLs are checked. */ }
  }
  if (file === 'Understand_Math.html') {
    for (const [, kind, slug] of source.matchAll(/\b(MT|MTT)\('([A-Za-z0-9_-]+)'\)/g)) {
      urls.add(`https://mathshistory.st-andrews.ac.uk/${kind === 'MT' ? 'Biographies' : 'HistTopics'}/${slug}/`);
    }
  }
  if (file === 'practice-questions.js') {
    for (const [, subpath] of source.matchAll(/:\s*\['([^']+\.html)'/g)) urls.add('https://www.mathsisfun.com/' + subpath);
  }
}
const pending = [...urls].sort();
const results = [];
await Promise.all(Array.from({ length: 24 }, async () => {
  while (pending.length) {
    const url = pending.shift();
    try {
      const { stdout } = await run('curl', ['-L', '-sS', '--max-time', '10',
        '-A', 'Mozilla/5.0', '-o', '/dev/null', '-w', '%{http_code}', '--', url]);
      results.push([Number(stdout), url]);
    } catch (err) {
      results.push([Number(err.stdout) || 0, url]);
    }
  }
}));
const confirmed = results.filter(([status]) => status >= 200 && status < 400);
console.log(`${confirmed.length}/${results.length} URLs responded successfully.`);
for (const [status, url] of results.filter(([status]) => status < 200 || status >= 400).sort((a,b) => a[0]-b[0]))
  console.log(`${status || 'connection error'} ${url}`);
