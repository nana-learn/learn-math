import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The first two columns are physical PDF pages. Parts I–III were transcribed
// independently of the question blocks, from the four answer sheets. For IV.1
// use the intersections of the printed inequalities, not the erroneous key.
const papers = [
  ['1234', 1, 13, 'BDADCCAABABB', 'ĐĐSĐĐĐSĐ', ['43,3 N', '0', '−6,5', '0,75'], 'B(−1; 0), C(5; 0), D(2; 3)', '26 triệu'],
  ['3456', 4, 16, 'BBDBBBDAAABB', 'ĐSSĐSĐSĐ', ['60 N', '3', '0,73', '1,5'], 'C(3; 0), D(1,5; 4,5)', '2 triệu'],
  ['5678', 7, 19, 'BBDBBBAABABB', 'ĐSSĐĐĐSĐ', ['60 N', '3', '−6,5', '0,75'], 'C(3; 0), D(1,5; 4,5)', '26 triệu'],
  ['6789', 10, 22, 'BDADCCDAAABB', 'ĐĐSĐSĐSĐ', ['43,3 N', '0', '0,73', '1,5'], 'B(−1; 0), C(5; 0), D(2; 3)', '2 triệu'],
];

export function checkGrade10(site, web) {
  const course = site.courseById('10');
  const find = id => course.lessons.find(l => l.id === id);
  for (const chapter of course.chapters) {
    assert(course.lessons.some(l => l.chapter === chapter.id), `Empty Grade 10 chapter ${chapter.id}`);
  }
  for (let n = 1; n <= 37; n++) {
    const lesson = find(`g10-b${n}`);
    assert.equal(lesson?.num, n, `Unstable Grade 10 lesson number ${n}`);
    const { body, exercises, id } = lesson;
    assert.match(body, /class="example worked-example"/, id);
    assert.match(body, new RegExp(`data-animation="g10-b${n}-`), id);
    assert.doesNotMatch(body, /<details\b[^>]*\bopen\b/, id);
    assert(exercises.length >= 4 && exercises.every(q => q.hint && q.explain), `${id}: missing practice or feedback`);
    assert.equal(new Set(exercises.map(q => q.prompt)).size, exercises.length, `${id}: duplicate question`);
  }
  // Check real student input, not just the stored answer as input to the grader.
  const variance = find('g10-b28').exercises.find(q => q.prompt.includes('2, 4, 6'));
  assert.equal(site.checkQuizAnswer(variance, '8 / 3'), true);
  assert.equal(site.checkQuizAnswer(variance, '4'), false, 'Use divisor n, not n − 1');
  const base = 'de/hk1-toan10-2025-2026/phung-khac-khoan';
  const archive = new URL('../exam-docs/grade-10/semester-1/2025-2026-phung-khac-khoan-thach-that.pdf', web);
  assert(readFileSync(new URL(`${base}.pdf`, web)).equals(readFileSync(archive)), 'Grade 10 paper differs from archive');
  let count = 0;
  for (const [code, first, key, mc, tf, short, vertices, optimum] of papers) {
    const paper = find(`g10-hk1-2025-2026-phung-khac-khoan-${code}`);
    assert.equal(paper.chapter, course.examChapterId, code);
    assert.equal(paper.exercises.length, 0, `${code}: completion is manual`);
    assert.deepEqual([...paper.pages], [0, 1, 2].map(n => `${base}-${first + n}.jpg`), code);
    assert.equal(paper.files[0].href, `${base}.pdf#page=${first}`, code);
    assert.equal(paper.solutionPDF, `${base}.pdf#page=${key}`, code);
    const html = site.lessonView(course, paper.id);
    assert.doesNotMatch(html, /<details\b[^>]*\bopen\b/, `${code}: answer open on arrival`);
    const parts = [...html.matchAll(/data-part="([IV]+\.\d+)"([\s\S]*?)<\/section>/g)];
    const labels = [['I',12], ['II',2], ['III',4], ['IV',3]].flatMap(([s,n]) => Array.from({ length:n }, (_,i) => `${s}.${i+1}`));
    assert.deepEqual(parts.map(m => m[1]), labels, code);
    const answers = parts.map(([, label, body]) => {
      assert.match(body, /<details class="hint">/, `${code} ${label} hint`);
      assert.match(body, /href="#\/g\/10\/lesson\/g10-b\d+"/, `${code} ${label} review`);
      return body.match(/class="check worked-answer"[\s\S]*?<strong>([^<]+)<\/strong>/)?.[1];
    });
    assert.equal(answers.slice(0,12).join(''), mc, `${code} multiple choice`);
    assert.equal(answers.slice(12,14).join('').replace(/[ ·]/g,''), tf, `${code} true/false`);
    assert.deepEqual(answers.slice(14,18), short, `${code} short answers`);
    assert(answers[18].includes(vertices), `${code} region vertices`);
    assert(answers[19].includes(optimum), `${code} optimum`);
    assert(answers[20].includes('1,428'), `${code} total time`);
    count += parts.length;
  }
  return count;
}
