import assert from 'node:assert/strict';
import { checkSchoolFinals } from './check-school-final.mjs';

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
  return checkSchoolFinals(site, web, 10, 3, papers, ({id, answers, expected}) => {
    const [vertices, optimum] = expected;
    assert(answers[0].includes(vertices), `${id} region vertices`);
    assert(answers[1].includes(optimum), `${id} optimum`);
    assert(answers[2].includes('1,428'), `${id} total time`);
  });
}
