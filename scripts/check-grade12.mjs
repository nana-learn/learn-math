import assert from 'node:assert/strict';
import vm from 'node:vm';
import { checkSchoolFinals } from './check-school-final.mjs';

// Physical page numbers and objective answers from pp. 5, 12, 19 and 26.
// IV.3 of 567 deliberately rounds after adding the two unrounded values.
const papers = [
  ['123', 1, 5, 'BBABBCBADAAA', 'ĐĐSSĐSĐĐ', ['4','0','1595','33'], '12,71 m', '31,473', '0,277275'],
  ['345', 8, 12, 'DAAABBBAABCB', 'SĐSSSĐĐĐ', ['−3','0','1,73','38'], '1100\\sqrt5', '36,109375', '5\\sqrt{13}'],
  ['567', 15, 19, 'DAABBCBBAABA', 'ĐSĐĐSĐĐS', ['6','0','2050','35'], '17,71 m', '25,058', '0,80'],
  ['789', 22, 26, 'ABABCBBBAAAD', 'SSĐĐSĐĐS', ['2','0','2,45','355'], '1100\\sqrt5', '41,484375', '3\\sqrt{41}'],
];

function checkLabs(site) {
  const labs = vm.runInContext('G12_LABS', site);
  for (let m = -2; m <= 4; m += .25) {
    const { roots, svg, readout } = labs[6](m);
    // A tangent touches one extremum and crosses the opposite branch.
    const count = m === -1 || m === 3 ? 2 : m > -1 && m < 3 ? 3 : 1;
    assert.equal(roots.length, count, `y = ${m}`);
    assert.equal((svg.match(/<circle /g) || []).length, count);
    assert(readout.includes(`${count} nghiệm`));
    for (const [i, x] of roots.entries()) {
      assert(Math.abs(x**3 - 3*x + 1 - m) < 1e-8, `Not on the cubic at m = ${m}`);
      if (i) assert(x > roots[i-1] + 1e-6, 'Double-counted root');
    }
  }
  for (let p = 0; p <= 100; p += 10) {
    const { a, b, share, svg } = labs[40](p);
    assert.equal(a, 1000*p/100*.02);
    assert.equal(b, 1000*(100-p)/100*.05);
    assert(Math.abs(share/100 - a/(a+b)) < 1e-12);
    assert.doesNotMatch(svg, /NaN|Infinity/);
  }
  assert.equal(labs[40](60).share, 37.5);
}

export function checkGrade12(site, web) {
  const course = site.courseById('12');
  const find = id => course.lessons.find(l => l.id === id);
  assert.equal(course.lessons[0].id, 'g12-b1');
  for (const ch of course.chapters) {
    assert(course.lessons.some(l => l.chapter === ch.id && !l.activityLabel), `Grade 12 chapter ${ch.id} has no lessons`);
  }
  for (let n = 1; n <= 40; n++) {
    const id = `g12-b${n}`;
    const lesson = find(id);
    assert.equal(lesson?.num, n, id);
    assert.equal(lesson.exercises.length, 4, id);
    const body = lesson.body;
    assert(body.includes(`data-animation="${id}"`) && body.includes('class="example worked-example"'), id);
    for (const step of [1,2,3]) assert(body.includes(`class="g12s${step}"`), id);
    assert.doesNotMatch(body, /<details\b[^>]*\bopen\b/, id);
    if (n === 6 || n === 40) assert(body.includes(`data-g12-lab="${n}"`), id);
  }
  for (let n = 1; n <= 8; n++) assert.equal(find(`g12-ch${n}-quiz`)?.exercises.length, n === 1 ? 10 : 8);
  for (let n = 1; n <= 3; n++) assert.equal(find(`g12-exam-ch${n}`)?.exercises.length, 4);
  for (const l of course.lessons.filter(l => l.exercises.length)) {
    assert(l.exercises.every(q => q.hint && q.explain && !/^Câu \d+:/.test(q.prompt)), `${l.id}: missing feedback or duplicate numbering`);
    const choices = l.exercises.filter(q => q.type === 'mc');
    if (choices.length > 1) assert(new Set(choices.map(q => q.correct)).size > 1, `${l.id}: identical answer positions`);
  }
  for (const [n, prompt, answer] of [
    [2, 'x² + 4/x', '3∛4'], [5, 'y = x⁴', 'Đối xứng qua Oy và có một cực tiểu'],
    [6, 'x³ − 3x + 1 = m', '−1 < m < 3'], [16, '(2 + i)(3 − i)', '7 + i'],
  ]) {
    const q = find(`g12-b${n}`).exercises.find(q => q.prompt.includes(prompt));
    assert.equal(q?.choices[q.correct], answer, `Grade 12: ${prompt}`);
  }
  checkLabs(site);
  return checkSchoolFinals(site, web, 12, 4, papers, ({id, answers, expected, html}) => {
    expected.forEach((value,i) => assert(answers[i].includes(value), `${id} IV.${i+1}: ${value}`));
    if (id.endsWith('-567')) assert(html.includes('0,81') && html.includes('0,803844'), 'Explain rounding difference in 567');
  });
}
