import assert from 'node:assert/strict';

// Work against a private in-memory copy of the same storage keys used by the browser.
export function checkProgress(site, courses) {
  const original = site.localStorage;
  const store = new Map();
  site.localStorage = {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
  };
  try {
    let papers = 0;
    for (const course of courses) {
      const listed = course.lessons.filter(l => course.chapters.some(ch => ch.id === l.chapter));
      // Removed lessons and direct-only quizzes must not inflate the course total.
      const directOnly = course.lessons.filter(l => l.chapter === 0);
      const graded = { retired: { score: 1, total: 1 } };
      for (const lesson of course.lessons) {
        if (lesson.exercises.length) graded[lesson.id] = { score: 0, total: lesson.exercises.length };
      }
      store.set('htoan', JSON.stringify({ progress: { [course.id]: graded } }));
      const scored = listed.filter(l => l.exercises.length).length;
      const landing = site.courseView(course);
      assert(landing.includes(`Đã hoàn thành ${scored}/${listed.length} bài.`), `${course.id}: listed quizzes only`);
      const first = listed.find(l => l.num === 1);
      if (first) assert(landing.includes(`href="#/g/${course.id}/lesson/${first.id}">Bắt đầu từ Bài 1`), `${course.id}: start at lesson 1`);
      for (const lesson of listed) {
        const before = store.get('htoan');
        const html = site.lessonView(course, lesson.id);
        assert.equal(store.get('htoan'), before, `${lesson.id}: opening a lesson must not mark it done`);
        for (const hidden of directOnly) {
          assert(!html.includes(`href="#/g/${course.id}/lesson/${hidden.id}"`),`${lesson.id}: linked unlisted ${hidden.id}`);
        }
        if (lesson.exercises.length) {
          assert(!html.includes('id="paper-done"'), `${lesson.id}: cannot bypass quiz`);
          continue;
        }
        assert.match(html, /<input [^>]*id="paper-done"[^>]*>/, lesson.id);
        assert.doesNotMatch(html, /id="paper-done"[^>]*\bchecked\b/, lesson.id);
        assert.equal(site.saveLessonProgress(course.id, lesson.id, { done: true }), true);
        assert.match(site.lessonView(course, lesson.id), /id="paper-done"[^>]*\bchecked\b/, lesson.id);
        papers++;
      }
      const full = `${listed.length}/${listed.length} bài`;
      assert(site.courseView(course).includes(`Đã hoàn thành ${full}.`), `${course.id}: reachable total`);
      assert(site.homeView().includes(full), `${course.id}: home total`);
      const rows = site.lessonsView(course);
      // A legitimate lesson on limits may mention 0/0. Check the actual marks,
      // not the surrounding titles or summaries, including each denominator.
      const marks = [...rows.matchAll(/<span class="done">([^<]+)<\/span>/g)].map(m => m[1]);
      const prefix = course.id === '2' ? 'Xong' : 'Đã làm';
      const expected = Array.from(listed, l => l.exercises.length ? `${prefix} 0/${l.exercises.length}` : 'Đã làm');
      assert.deepEqual(marks.sort(), expected.sort(), `${course.id}: completion labels`);
    }

    // Legacy Grade 9 scores, another grade and other state must survive marking and undoing a paper.
    const course = site.courseById('9');
    const quiz = course.lessons.find(l => l.exercises.length);
    const paper = course.lessons.find(l => l.chapter === course.examChapterId);
    const oldScore = { score: 2, total: 5, at: 42 };
    store.set('htoan9', JSON.stringify({ progress: { [quiz.id]: oldScore } }));
    store.set('htoan', JSON.stringify({ progress: { '2': { 'g2-b1': oldScore } }, other: 'keep' }));
    assert(site.saveLessonProgress('9', paper.id, { done: true }));
    const chapter = site.chapterView(course, course.examChapterId);
    const count = course.lessons.filter(l => l.chapter === course.examChapterId).length;
    assert(chapter.includes(`1/${count} đề đã làm`));
    assert.match(chapter, /class="done">Đã làm<\/span>/);
    assert(site.saveLessonProgress('9', paper.id, null));
    assert.deepEqual(JSON.parse(store.get('htoan')), {
      progress: { '2': { 'g2-b1': oldScore }, '9': { [quiz.id]: oldScore } }, other: 'keep',
    });
    site.localStorage.setItem = () => { throw new Error('Storage unavailable'); };
    assert.equal(site.saveLessonProgress('9', paper.id, { done: true }), false);
    assert(!site.progressFor('9')[paper.id]);
    return papers;
  } finally {
    site.localStorage = original;
  }
}
