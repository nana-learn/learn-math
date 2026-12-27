import assert from 'node:assert/strict';

// Use the same grader and exercise objects as the site, not a second implementation.
export function checkQuizGrading(site, courses) {
  const grade = site.checkQuizAnswer;
  let count = 0;
  for (const course of courses) for (const lesson of course.lessons) {
    const choices = lesson.exercises.filter(q => q.type === 'mc');
    if (choices.length >= 4) {
      assert(new Set(choices.map(q => q.correct)).size > 1, `${lesson.id}: predictable single-position answer key`);
    }
    for (const [i, ex] of lesson.exercises.entries()) {
      const label = `${course.id}/${lesson.id}, question ${i + 1}`;
      assert.equal(grade(ex, '  '), null, `${label}: blank counted as an attempt`);
      if (ex.type === 'mc') {
        assert(ex.choices.length >= 2 && Number.isInteger(ex.correct) && ex.correct >= 0 && ex.correct < ex.choices.length, label);
        ex.choices.forEach((_, j) => assert.equal(grade(ex, String(j)), j === ex.correct, label));
      } else {
        assert(['text', 'num'].includes(ex.type) && !ex.choices && ex.correct == null, `${label}: wrong question type`);
        assert(ex.accept == null || Array.isArray(ex.accept), `${label}: accept must be a list of complete answers`);
        const keys = [ex.answer, ...(ex.accept ?? [])].filter(key => key != null);
        assert(keys.length > 0, `${label}: missing answer key`);
        for (const key of keys) {
          assert(typeof key === 'string' || Number.isFinite(key), label);
          assert.equal(grade(ex, String(key)), true, `${label}: rejected key ${key}`);
        }
      }
      count++;
    }
  }

  // Decimal notation is flexible, but the *form* of a fraction or pair may be the task.
  for (const [ex, input, expected] of [
    [{type: 'num', answer: 0}, '', null],
    [{type: 'num', answer: 0}, '0', true],
    [{type: 'num', answer: '-0.5'}, '−0,50', true],
    [{type: 'num', answer: 12000}, '12 000', true],
    [{type: 'num', answer: 12000}, '1,2e4', true],
    [{type: 'num', answer: 0}, '1e-500', false],
    [{type: 'num', answer: 12}, '1 2', false],
    [{type: 'num', answer: 1}, '1.00000000000000001', false],
    [{type: 'num', answer: '4 dư 3'}, '4 DU 3', true],
    [{type: 'num', answer: '12,8'}, '12.8', false],
    [{type: 'num', answer: 0.6, accept: ['3/5']}, '3 / 5', true],
    [{type: 'text', answer: 'x ≠ 2'}, 'x = 2', false],
    [{type: 'text', answer: '2/3'}, '4/6', false],
    [{type: 'text', answer: '5/10, 2/10'}, '5/10', false],
    [{type: 'mc', correct: 0}, '', null],
  ]) assert.equal(grade(ex, input), expected, `Grading ${JSON.stringify(input)} against ${ex.answer ?? ex.correct}`);
  assert.equal(site.quizInputMode({type: 'num', answer: '8,5'}), 'text');
  assert.equal(site.quizInputMode({type: 'num', answer: 0.6, accept: ['3/5']}), 'text');
  assert.equal(site.quizInputMode({type: 'num', answer: 0.6}), 'decimal');
  assert.equal(site.quizInputMode({type: 'num', answer: -3}), 'text');
  assert.equal(site.quizInputMode({type: 'num', answer: 3, accept: ['−3']}), 'text');
  return count;
}
