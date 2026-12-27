import assert from 'node:assert/strict';

// Exercises on these pages are unscored. Revision must be available before
// answers, and even an answer-bearing heading belongs inside its disclosure.
export function checkGuidedPapers(site) {
  let total=0;
  for (const [grade,count,expected] of [['7',20,165],['8',27,204]]) {
    const course=site.courseById(grade);
    const papers=course.lessons.filter(l=>l.chapter===course.examChapterId);
    assert.equal(papers.length,count);
    let guided=0;
    for (const paper of papers) {
      const html=site.lessonView(course,paper.id);
      const scan=html.indexOf('class="paper-pages"');
      const review=html.indexOf('class="check exam-review"');
      const answers=html.indexOf('class="check exam-solution"');
      assert(scan>=0 && scan<review && review<answers,`${paper.id}: study before revealing answers`);
      assert.doesNotMatch(html,/<details\b[^>]*\bopen\b/,paper.id);
      assert.doesNotMatch(paper.body,/undefined|worked-answer/);
      const links=[...paper.body.matchAll(/<li>([^<]+): <a href="#\/g\/(\d+)\/lesson\/(g\d+-b\d+)"/g)];
      assert(links.length>=2,`${paper.id}: missing study topics`);
      const labels=new Set();
      for (const [,label,targetGrade,id] of links) {
        assert.equal(targetGrade,grade);
        const lesson=course.lessons.find(l=>l.id===id);
        assert(lesson?.body.includes(`href="#/g/${grade}/lesson/${paper.id}"`),`${paper.id}: missing link from ${id}`);
        if (grade==='8') assert(lesson.examExamples.some(e=>e.id===paper.id),`${id}: missing example`);
        else {
          assert(lesson.body.includes(` · ${label}</a>`),`${id}: missing ${label}`);
          assert(!labels.has(label),`${paper.id}: duplicate group ${label}`);
          labels.add(label);
        }
      }
      if (paper.id==='g8-gk1-2026-2027-tay-ho') continue; // individual marks tested in check-grade8
      const guide=paper.walkthrough();
      assert(guide.includes('class="check marking-note"') && guide.includes('Che lời giải rồi thử lại'),paper.id);
      const groups=guide.split('<section class="exam-task guided-group">').slice(1);
      assert(groups.length>=5,`${paper.id}: hints missing`);
      for (const part of groups) {
        const label=part.match(/^<h4>([^<]+)<\/h4>/)?.[1];
        assert(label && !/Đúng –|Sai –|=|<strong>/.test(label),paper.id);
        if (grade==='7') assert(labels.delete(label),`${paper.id}: missing link for ${label}`);
        assert(part.includes(`<summary>Gợi ý bước đầu · ${label}</summary>`),label);
        const [before,answer]=part.split(`<details class="worked-answer"><summary>Xem cách giải · ${label}</summary>`);
        assert.doesNotMatch(before,/<figure|<strong>|<ol|\\boxed|undefined/,label);
        assert(answer?.includes(`<h3>${label}`),`${paper.id}: mismatched solution ${label}`);
        guided++;
      }
      assert.equal(labels.size,0,paper.id);
    }
    assert.equal(guided,expected,`Grade ${grade} guided groups`);
    total+=guided;
  }
  return total;
}
