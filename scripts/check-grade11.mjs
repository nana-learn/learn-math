import assert from 'node:assert/strict';
import { checkSchoolFinals } from './check-school-final.mjs';

// Physical pages and key from the school's table on page 17. Keep 0123 as text.
const papers = [
  ['0123', 1, 17, 'ACBBACCBADDD', 'ĐSSĐSĐĐĐ', ['−1','16','9,4','6'], 18],
  ['2345', 5, 17, 'BBDCABCADCAD', 'SĐSĐĐĐSĐ', ['1','26','11,6','5'], 19],
  ['4567', 9, 17, 'CACBBACBDDDA', 'SĐĐĐĐSSĐ', ['16','−1','6','9,4'], 18],
  ['6789',13, 17, 'CDCCBBAABDDA', 'ĐĐSĐSĐSĐ', ['26','1','5','11,6'], 19],
];

export function checkGrade11(site, web) {
  const course = site.courseById('11');
  const find = id => course.lessons.find(l => l.id === id);
  assert.equal(course.lessons[0].id, 'g11-b1');
  for (const chapter of course.chapters) {
    assert(course.lessons.some(l => l.chapter === chapter.id && !l.activityLabel), `Empty Grade 11 chapter ${chapter.id}`);
  }
  for (let n = 1; n <= 40; n++) {
    const lesson = find(`g11-b${n}`);
    assert.equal(lesson?.num, n, `Unstable Grade 11 lesson number ${n}`);
    const {id, body, exercises} = lesson;
    assert.equal(exercises.length, n <= 23 ? 3 : 4, `${id}: quiz size`);
    assert.match(body, /class="example worked-example"/, id);
    assert.doesNotMatch(body, /<details\b[^>]*\bopen\b/, id);
    assert(body.includes(`data-animation="${id}"`), `${id}: wrong figure`);
    for (const step of [1,2,3]) assert(body.includes(`class="g11s${step}"`), `${id}: missing step ${step}`);
  }
  for (let n = 2; n <= 8; n++) assert.equal(find(`g11-ch${n}-quiz`)?.exercises.length, 8);
  for (let n = 1; n <= 2; n++) assert.equal(find(`g11-exam-ch${n}`)?.exercises.length, 4);
  for (const lesson of course.lessons.filter(l => l.exercises.length)) {
    assert(lesson.exercises.every(q => q.hint && q.explain && !/^Câu \d+:/.test(q.prompt)), `${lesson.id}: quiz feedback or duplicate numbering`);
    const mc = lesson.exercises.filter(q => q.type === 'mc');
    if (mc.length > 1) assert(new Set(mc.map(q => q.correct)).size > 1, `${lesson.id}: identical answer positions`);
  }
  // Two previously wrong keys. Verify the mathematics students actually see,
  // not just that the grader accepts whatever index was supplied.
  const trig = find('g11-b22').exercises.find(q => q.prompt.includes('√3 sin x + cos x'));
  assert.equal(trig.choices[trig.correct], '0 và 2π/3');
  const domain = find('g11-b23').exercises.find(q => q.prompt.includes('√(1 − cos x)'));
  assert.equal(domain.choices[domain.correct], 'Mọi số thực');
  return checkSchoolFinals(site, web, 11, 4, papers, ({id, html, base, expected:[page], answers}) => {
    assert(html.includes(`href="${base}.pdf#page=${page}"`), `${id}: missing part IV guide`);
    assert.deepEqual(answers, page === 18 ? [
      '106,2 triệu người', String.raw`\(a=\pm\dfrac{2\sqrt3}{3}\)`, String.raw`\(EF=\dfrac{4\sqrt{65}}{5}\)`,
    ] : [
      '278,9 triệu đồng', String.raw`\(m=\pm\dfrac{\sqrt{230}}{20}\)`, String.raw`\(MH=\dfrac{4\sqrt{89}}{5}\)`,
    ], `${id}: written answers`);
  });
}
