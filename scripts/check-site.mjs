// Smoke-test the static site's views without a server, a browser or npm packages.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { checkQuizGrading } from './check-quiz.mjs';
import { checkProgress } from './check-progress.mjs';
import { checkCatalog } from './check-catalog.mjs';
import { checkGrade6 } from './check-grade6.mjs';
import { checkGrade8 } from './check-grade8.mjs';
import { checkGrade9 } from './check-grade9.mjs';
import { checkGrade9Lessons } from './check-grade9-lessons.mjs';
import { checkGuidedPapers } from './check-guided-papers.mjs';
import { checkGrade10 } from './check-grade10.mjs';
import { checkGrade11 } from './check-grade11.mjs';
import { checkGrade12 } from './check-grade12.mjs';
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
    // A placeholder like ["page1"] used to evade the de/ asset check and
    // render a broken scan above an ordinary four-question chapter quiz.
    for (const page of lesson.pages ?? []) {
      assert.match(page, /^de\//, `${path}: expected a local scan, got ${page}`);
    }
    add(path, () => site.lessonView(course, lesson.id));
  }
}

// The Grade 7 review suffixes predate the current curriculum. Keep old
// bookmarks and score totals, even for the unlisted transformations review.
const grade7 = site.courseById('7');
assert.equal(grade7.lessons[0].id, 'g7-b1');
for (const [i, chapter] of [1, 0, 2, 2, 6, 5].entries()) {
  const id = `g7-ch${i + 1}-quiz`;
  const review = grade7.lessons.find(l => l.id === id);
  assert.equal(review?.chapter, chapter, id);
  assert.equal(review.num, [99, 105, 101, 102, 103, 104][i], id);
  assert.equal(review.exercises.length, 8, id);
  assert(review.activityLabel && review.body.includes('Nhắc lại phương pháp'), id);
  if (!chapter) assert(!site.lessonsView(grade7).includes(id), id);
  for (const [, target] of review.body.matchAll(/href="#\/g\/7\/lesson\/([^"]+)"/g)) {
    assert.equal(grade7.lessons.find(l => l.id === target)?.chapter, chapter, `${id}: off-topic ${target}`);
  }
}

// School papers are separate from these authored, automatically scored quizzes.
for (const [grade, chapters] of [['7', 2], ['8', 10]]) {
  const course = site.courseById(grade);
  for (let chapter = 1; chapter <= chapters; chapter++) {
    const id = `g${grade}-exam-ch${chapter}`;
    const review = course.lessons.find(l => l.id === id);
    assert.equal(review?.chapter, chapter, id);
    assert.equal(review.num, 100 + chapter, id);
    assert.equal(review.exercises.length, 4, id);
    assert.equal(site.paperView(review), '', `${id}: not a scanned paper`);
    const refs = [...review.body.matchAll(/href="#\/g\/(\d+)\/lesson\/([^"]+)"/g)];
    assert(refs.length >= 2, `${id}: missing study links`);
    for (const [, g, lesson] of refs) {
      assert.equal(g, grade, id);
      assert.equal(course.lessons.find(l => l.id === lesson)?.chapter, chapter, `${id}: off-topic ${lesson}`);
    }
    const positions = new Set();
    for (const q of review.exercises) {
      assert(q.hint && q.explain && q.hint !== q.explain, id);
      if (q.type === 'mc') {
        positions.add(q.correct);
        assert.equal(new Set(q.choices).size, q.choices.length, `${id}: repeated choice`);
      }
    }
    assert(positions.size > 1, `${id}: all multiple choice keys in the same position`);
  }
}

// Check the local episode index without depending on YouTube during deployment.
const { catalogue, matches } = vm.runInContext('({ catalogue: VTV7_TOAN2, matches: VTV7_BY_LESSON })', site);
const youtubeIds = new Set();
for (const [number, { id, title }] of Object.entries(catalogue)) {
  assert.match(id, /^[\w-]{11}$/, `Invalid VTV7 ID for episode ${number}`);
  assert(title.trim() && !youtubeIds.has(id), `Missing title or duplicate VTV7 episode ${number}`);
  youtubeIds.add(id);
}
const usedEpisodes = new Set();
for (const [lesson, episodes] of Object.entries(matches)) {
  assert(routes.has(`#/g/2/lesson/${lesson}`), `Unknown Grade 2 lesson: ${lesson}`);
  assert(episodes.length && new Set(episodes).size === episodes.length, `${lesson}: empty or duplicate video choices`);
  for (const n of episodes) {
    assert(Number.isInteger(n) && catalogue[n], `${lesson}: missing VTV7 episode ${n}`);
    usedEpisodes.add(n);
  }
}
assert.equal(usedEpisodes.size, youtubeIds.size, 'Unassigned VTV7 episodes');

// The 2024 paper predates the new format. Check individual marks, not only the
// ten-point total: losing one part and duplicating another can leave it unchanged.
const recent = [[1, .5], [.25, .75, .5], [1, 1, .5], [.5, .5, 1, 1.5, .5], [.5]];
const hanoiRubrics = {
  2024: [[.5, 1, .5], [1.5, .5], [1, .75, .75], [1, 1.5, .5], [.5]],
  2025: recent,
  2026: recent,
};
let parts = 0;
for (const [year, rubric] of Object.entries(hanoiRubrics)) {
  const path = `#/g/thi10/lesson/tv10-hn${year}`;
  assert(routes.has(path), `Missing official paper: ${path}`);
  const html = routes.get(path)();
  assert.doesNotMatch(html, /<details\b[^>]*\bopen\b/, `${path}: answer open on arrival`);
  const groups = html.split('<section class="examq exam-group"').slice(1);
  assert.equal(groups.length, rubric.length, path);
  let total = 0;
  for (const [i, group] of groups.entries()) {
    const label = `${path}, group ${i + 1}`;
    const marks = [...group.matchAll(/data-points="([\d.]+)"/g)].map(m => Number(m[1]));
    assert.deepEqual(marks, rubric[i], label);
    const sum = marks.reduce((a, b) => a + b, 0);
    assert.equal(Number(group.match(/data-total="([\d.]+)"/)?.[1]), sum, label);
    assert.equal(group.match(/class="check worked-answer"/g)?.length, marks.length, `${label}: solutions`);
    assert.equal(group.match(/<summary>Gợi ý bước đầu<\/summary>/g)?.length, marks.length, `${label}: hints`);
    assert.equal(group.match(/class="check exam-drill"/g)?.length, 1, `${label}: practice`);
    parts += marks.length;
    total += sum;
  }
  assert.equal(total, 10, path);
}

const assets = new Set();
const media = new Set();
const checkPageMath = createPageMathCheck(site.katex);
checkMathExamples(checkPageMath);
let formulas = 0, jumpPapers = 0, jumpTargets = 0;
for (const [path, view] of routes) {
  try {
    const html = view();
    formulas += checkPageMath(html);
    const tasks = html.match(/<section class="exam-task\b/g) ?? [];
    if (tasks.length) {
      const headings = [...html.matchAll(/<section class="exam-task\b[^>]*>\s*<h4>(.*?)<\/h4>/gs)]
        .map(m => m[1].replace(/<[^>]*>/g, '').trim());
      assert.equal(headings.length, tasks.length, 'Every guided question needs a direct heading');
      assert(headings.every(Boolean) && new Set(headings).size === headings.length, 'Ambiguous question picker');
      const picker = html.indexOf('class="exam-jump"');
      const start = html.indexOf(path.startsWith('#/g/thi10/') ? '<h2>Tự chữa đề' : 'class="check exam-solution"');
      assert(start >= 0 && picker > start && picker < html.indexOf('class="exam-task'), 'Picker must stay inside the walkthrough');
      assert.equal(html.match(/id="paper-target"/g)?.length, 1);
      assert(html.includes('for="paper-target"') && html.includes('type="submit" class="btn">Đi tới'));
      jumpPapers++;
      jumpTargets += tasks.length;
    } else assert(!html.includes('class="exam-jump"'), 'No empty question picker');
    assert.doesNotMatch(html, /<svg\b[^>]*(?:NaN|Infinity)|\b(?:points|cx|cy|d)="[^"]*\b(?:NaN|Infinity|undefined)\b/, 'Invalid diagram coordinates');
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
const grade6Parts = checkGrade6(site, web);
checkGrade8(site);
const guidedGroups = checkGuidedPapers(site);
checkGrade9Lessons(site);
const grade9Parts = checkGrade9(site,web);
const schoolParts = checkGrade10(site, web) + checkGrade11(site, web) + checkGrade12(site, web);
const quizzes = checkQuizGrading(site, courses);
const papers = checkProgress(site, courses);
checkCatalog(site, courses);
console.log(`Checked ${routes.size} routes across ${courses.length} courses, ${assets.size} local exam assets, ${media.size} video assets, ${youtubeIds.size} VTV7 videos, ${quizzes} quiz questions, ${papers} self-marked papers, ${jumpTargets} question links in ${jumpPapers} walkthroughs, ${parts} Hà Nội entrance exam parts, ${grade6Parts} Grade 6 final exam parts, ${guidedGroups} Grade 7–8 guided groups, ${grade9Parts} structured Grade 9 final parts, ${schoolParts} Grade 10–12 final exam parts and ${formulas} marked formulas (${fonts} local font files).`);
