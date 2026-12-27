import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Independently transcribed from the school key (physical pages 3 and 7).
// In 602 I.5 the school lists D but the scan prints identical choices C and D.
const papers = [
  ['601',1,'ADADBCCB',['−100','8 500','33','40','x = 74','x = 21','x = 4','x ∈ {2; 3; 6; 9}','300 học sinh','44 m và 120 m²','32 thùng']],
  ['602',5,'CBACDDCA',['100','1 100','7','100','x = 150','x = 29','x = 9','x = 6','1620 học sinh','42 m và 90 m²','Khoảng 9 200 000 đồng']],
];

function checkLabs(labs) {
  for (let d=0; d<=16; d++) assert(labs[15](d).readout.includes(`tới ${d-7}.`));
  for (let n=0; n<=8; n++) {
    const state=labs[31](n);
    assert(state.svg.includes(`5/6 ${n/8 > 5/6 ? '&lt;' : '&gt;'} ${n}/8`));
    assert(state.readout.includes(`${3*n}/24`));
  }
  for (let x=0; x<=10; x++) {
    const {readout}=labs[55](x);
    assert(readout.includes(`MB = ${10-x} cm`));
    assert.equal(readout.includes('M là trung điểm'),x===5);
  }
  for (let deg=1; deg<=180; deg++) {
    const {svg,readout}=labs[57](deg);
    const kind=deg<90?'nhọn':deg===90?'vuông':deg<180?'tù':'bẹt';
    assert(readout.includes(`góc ${kind}`) && readout.includes(`${180-deg}°`));
    // Recover the measured angle from the drawn ray, not just its label.
    const [,x,y]=svg.match(/M160 162L([\d.]+),([\d.]+)/);
    const angle=Math.atan2(162-Number(y),Number(x)-160)*180/Math.PI;
    assert(Math.abs(angle-deg)<1e-8, `Protractor ray at ${deg}°`);
  }
  assert.doesNotMatch(labs[58](0,0).readout,/0\/0|NaN/);
  for (const [h,t] of [[0,1],[1,0],[6,4],[8,7]]) {
    const {svg,readout}=labs[58](h,t);
    assert(readout.includes(`${h}/${h+t}`));
    const widths=[...svg.matchAll(/width="([\d.]+)"/g)].map(m=>Number(m[1]));
    assert(Math.abs(widths[0]/(widths[0]+widths[1])-h/(h+t))<1e-9);
  }
}

export function checkGrade6(site, web) {
  const course=site.courseById('6');
  const find=id=>course.lessons.find(l=>l.id===id);
  assert.equal(course.lessons[0].id,'g6-b1');
  for (const ch of course.chapters) {
    assert(course.lessons.some(l=>l.chapter===ch.id && !l.activityLabel),`Grade 6 chapter ${ch.id}: only quizzes`);
  }
  for (let n=1; n<=58; n++) {
    const id=`g6-b${n}`, lesson=find(id);
    assert.equal(lesson?.num,n,id);
    const {body,exercises}=lesson;
    const size=n>43 ? 4 : [1,8,9,13,16].includes(n) ? 9 : 7;
    assert.equal(exercises.length,size,`${id}: stable score total`);
    assert(body.includes(`data-animation="${id}"`) && body.includes('class="example worked-example"'),id);
    assert.doesNotMatch(body,/<details\b[^>]*\bopen\b|opacity="0"/,id);
    for (let i=1;i<=3;i++) assert(body.includes(`class="g6s${i}"`),`${id}: diagram layer ${i}`);
    if (n<=43) assert(lesson.extra.length>=2,`${id}: missing paper practice`);
    for (const example of lesson.examExamples) {
      const target=find(example.id).walkthrough().split(`data-part="${example.label}"`)[1]?.split('</section>')[0];
      assert(target?.includes(example.topic) && target.includes(`href="#/g/6/lesson/${id}"`),`${id}: bad exam reference`);
    }
  }
  const legacyChapters=[1,2,2,8,6,8,8,4];
  legacyChapters.forEach((chapter,i)=>{
    const quiz=find(`g6-ch${i+1}-quiz`);
    assert.equal(quiz?.chapter,chapter);
    assert.equal(quiz.exercises.length,8);
  });
  for (const lesson of course.lessons.filter(l=>l.exercises.length)) {
    const mc=lesson.exercises.filter(q=>q.type==='mc');
    if (mc.length>1) assert(new Set(mc.map(q=>q.correct)).size>1,`${lesson.id}: repeated answer position`);
    for (const q of mc) assert.equal(new Set(q.choices).size,q.choices.length,lesson.id);
  }
  const digits=find('g6-b9').exercises.find(q=>q.prompt.includes('4*5'));
  assert.equal(site.checkQuizAnswer(digits,'0, 3, 6, 9'),true);
  assert.equal(site.checkQuizAnswer(digits,'2,5,8'),false);
  const symmetry=find('g6-b18').exercises.find(q=>q.prompt.includes('trục đối xứng'));
  assert.equal(symmetry.choices[symmetry.correct],'3');
  assert.doesNotMatch(find('g6-b16').body,/Góc bẹt|Góc nhọn/);
  assert.doesNotMatch(find('g6-b8').body,/Mọi số khác 0 đều chia hết cho 0/);
  checkLabs(vm.runInContext('G6_LABS',site));

  const base='de/hk1-toan6-2025-2026/ai-mo';
  const archive=new URL('../exam-docs/grade-6/semester-1/2025-2026-ai-mo.pdf',web);
  assert(readFileSync(new URL(`${base}.pdf`,web)).equals(readFileSync(archive)), 'Ái Mộ PDF mismatch');
  const labels=[...Array.from({length:8},(_,i)=>`I.${i+1}`), ...['1a','1b','1c','1d','2a','2b','2c','2d','3','4a','4b','5'].map(x=>`II.${x}`)];
  let count=0;
  for (const [code,first,mc,written] of papers) {
    const id=`g6-hk1-2025-2026-ai-mo-${code}`, paper=find(id);
    assert.equal(paper.chapter,course.examChapterId);
    assert.deepEqual([...paper.pages],[`${base}-${first}.jpg`,`${base}-${first+1}.jpg`]);
    assert.equal(paper.files[0].href,`${base}.pdf#page=${first}`);
    assert.equal(paper.solutionPDF,`${base}.pdf#page=${first+2}`);
    const html=site.lessonView(course,id);
    assert(html.indexOf('class="paper-pages"')>=0 && html.indexOf('class="paper-pages"')<html.indexOf('class="check exam-solution"'));
    assert.doesNotMatch(html,/<details\b[^>]*\bopen\b/);
    const parts=[...html.matchAll(/data-part="([I.\da-d]+)" data-points="([\d.]+)"([\s\S]*?)<\/section>/g)];
    assert.deepEqual(parts.map(m=>m[1]),labels,id);
    assert.equal(parts.reduce((s,m)=>s+Number(m[2]),0),10,id);
    const answers=parts.map(([,label,,body])=>{
      assert.match(body,/<details class="hint">/,`${id} ${label}`);
      assert.match(body,/href="#\/g\/6\/lesson\/g6-b\d+"/,`${id} ${label}`);
      return body.match(/class="check worked-answer"[\s\S]*?<strong>([^<]+)<\/strong>/)?.[1];
    });
    const expected=[...mc];
    if (code==='602') {
      expected[4]='C và D';
      assert(html.includes('Bảng đáp án của trường ghi D'));
    }
    assert.deepEqual(answers,[...expected,...written,'ƯCLN của tử và mẫu bằng 1'],id);
    count+=parts.length;
  }
  return count;
}
