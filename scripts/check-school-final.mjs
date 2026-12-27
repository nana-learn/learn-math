import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The two Phùng Khắc Khoan papers use the same structure but the schools'
// printed codes, physical pages, answer letters and question order are data.
export function checkSchoolFinals(site, web, grade, pageCount, keys, checkWritten) {
  const course = site.courseById(String(grade));
  const base = `de/hk1-toan${grade}-2025-2026/phung-khac-khoan`;
  const archive = new URL(`../exam-docs/grade-${grade}/semester-1/2025-2026-phung-khac-khoan-thach-that.pdf`, web);
  assert(readFileSync(new URL(`${base}.pdf`, web)).equals(readFileSync(archive)), `Grade ${grade} paper differs from archive`);
  const labels = [['I',12], ['II',2], ['III',4], ['IV',3]].flatMap(([s,n]) => Array.from({length:n}, (_,i) => `${s}.${i+1}`));
  const review = new RegExp(`href="#/g/${grade}/lesson/g${grade}-b(\\d+)"`);
  let count = 0;
  for (const [code, first, key, mc, tf, short, ...written] of keys) {
    const id = `g${grade}-hk1-2025-2026-phung-khac-khoan-${code}`;
    const paper = course.lessons.find(l => l.id === id);
    assert.equal(paper?.chapter, course.examChapterId, id);
    assert.equal(paper.exercises.length, 0, `${id}: completion is manual`);
    assert.deepEqual([...paper.pages], Array.from({length:pageCount}, (_,n) => `${base}-${first+n}.jpg`), id);
    assert.equal(paper.files[0].href, `${base}.pdf#page=${first}`, id);
    assert.equal(paper.solutionPDF, `${base}.pdf#page=${key}`, id);
    const html = site.lessonView(course, id);
    assert.doesNotMatch(html, /<details\b[^>]*\bopen\b/, `${id}: answer open on arrival`);
    assert(html.indexOf('class="paper-pages"') >= 0 && html.indexOf('class="paper-pages"') < html.indexOf('class="check exam-solution"'), `${id}: scans before walkthrough`);
    const parts = [...html.matchAll(/data-part="([IV]+\.\d+)"([\s\S]*?)<\/section>/g)];
    assert.deepEqual(parts.map(m => m[1]), labels, id);
    const answers = parts.map(([, label, body]) => {
      assert.match(body, /<details class="hint">/, `${id} ${label} hint`);
      assert.match(body, review, `${id} ${label} review`);
      const answer = body.match(/class="check worked-answer"[\s\S]*?<strong>([^<]+)<\/strong>/)?.[1];
      assert(answer, `${id} ${label}: missing worked answer`);
      return answer;
    });
    assert.equal(answers.slice(0,12).join(''), mc, `${id} multiple choice`);
    assert.equal(answers.slice(12,14).join('').replace(/[ ·]/g,''), tf, `${id} true/false`);
    assert.deepEqual(answers.slice(14,18), short, `${id} short answers`);
    checkWritten({id, html, base, expected:written, answers:answers.slice(18)});
    count += parts.length;
  }
  for (const lesson of course.lessons) {
    for (const example of lesson.examExamples ?? []) {
      const paper = course.lessons.find(l => l.id === example.id);
      const section = paper.walkthrough().split(`data-part="${example.label}"`)[1]?.split('</section>')[0];
      assert(section?.includes(`${example.label} · ${example.topic}</h4>`) && section.includes(`href="#/g/${grade}/lesson/${lesson.id}"`), `${lesson.id}: broken practice reference ${example.code} ${example.label}`);
    }
  }
  return count;
}
