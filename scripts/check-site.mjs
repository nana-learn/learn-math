// Smoke-test the static site's views without a server, a browser or npm packages.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { checkQuizGrading } from './check-quiz.mjs';
import { checkProgress } from './check-progress.mjs';
import { checkMathAssets, checkMathExamples, createPageMathCheck } from './check-math.mjs';

const web = new URL('../web/', import.meta.url);
const index = readFileSync(new URL('index.html', web), 'utf8');
// Load the same local scripts, in the same order, as a fresh visit to the site.
// The views generate HTML; no DOM events, storage writes or CDN requests are needed.
const site = vm.createContext({
  document: { compatMode: 'CSS1Compat', addEventListener() {} },
  addEventListener() {},
  localStorage: { getItem: () => null },
});
site.window = site;
for (const [, src] of index.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) {
  const url = new URL(src, web);
  if (url.protocol === 'file:') {
    vm.runInContext(readFileSync(url, 'utf8'), site, { filename: fileURLToPath(url) });
  }
}

const fonts = checkMathAssets(site, index, web);
const courses = vm.runInContext('COURSES', site);
const routes = new Map();
function add(path, view) {
  assert(!routes.has(path), `Duplicate route: ${path}`);
  routes.set(path, view);
}
add('#/', () => site.homeView());
assert(courses.length, 'No courses loaded');
for (const course of courses) {
  const base = `#/g/${course.id}`;
  add(base, () => site.courseView(course));
  add(`${base}/lessons`, () => site.lessonsView(course));
  for (const ch of course.chapters) {
    add(`${base}/ch/${ch.id}`, () => site.chapterView(course, ch.id));
  }
  // entries() visits sparse slots, unlike forEach/map. A hole breaks lesson lookup.
  for (const [i, lesson] of course.lessons.entries()) {
    assert(lesson?.id, `${base}: missing lesson at index ${i}`);
    const path = `${base}/lesson/${lesson.id}`;
    // Chapter 0 is used for unlisted practice quizzes that still have a direct URL.
    if (lesson.chapter !== 0) {
      assert(routes.has(`${base}/ch/${lesson.chapter}`), `${path}: unknown chapter ${lesson.chapter}`);
    }
    add(path, () => site.lessonView(course, lesson.id));
  }
}

const assets = new Set();
const media = new Set();
const checkPageMath = createPageMathCheck(site.katex);
checkMathExamples(checkPageMath);
let formulas = 0;
for (const [path, view] of routes) {
  try {
    const html = view();
    formulas += checkPageMath(html);
    for (const [, src] of html.matchAll(/\b(?:src|poster|href)="(media\/[^"]+)"/g)) {
      if (media.has(src)) continue;
      const file = statSync(new URL(src, web), { throwIfNoEntry: false });
      assert(file?.isFile() && file.size, `Missing video asset: ${src}`);
      media.add(src);
    }
    for (const [, href] of html.matchAll(/\bhref="(#\/[^"]*)"/g)) {
      assert(routes.has(href), `Broken route link: ${href}`);
    }
    for (const [, src] of html.matchAll(/\b(?:src|href)="(de\/[^"]+)"/g)) {
      const file = fileURLToPath(new URL(src, web)); // One check per file, even with #page=N.
      if (assets.has(file)) continue;
      assert(statSync(file, { throwIfNoEntry: false })?.isFile(), `Missing exam asset: ${src}`);
      assets.add(file);
    }
  } catch (cause) {
    throw new Error(`Checking ${path}`, { cause });
  }
}
const quizzes = checkQuizGrading(site, courses);
const papers = checkProgress(site, courses);
console.log(`Checked ${routes.size} routes across ${courses.length} courses, ${assets.size} local exam assets, ${media.size} video assets, ${quizzes} quiz questions, ${papers} self-marked papers and ${formulas} marked formulas (${fonts} local font files).`);
