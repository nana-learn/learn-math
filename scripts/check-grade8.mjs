import assert from 'node:assert/strict';
import vm from 'node:vm';

// Derive the classification independently from the sides and a corner of
// the drawn polygon, not the conditions on BD and angle BOC used in the lab.
function checkDiagonals(diagram) {
  const close=(a,b)=>Math.abs(a-b)<1e-8;
  for (let length=6; length<=16; length++) for (let angle=45; angle<=135; angle+=5) {
    const {parts,readout}=diagram(length,angle);
    const [ax,ay,bx,by,cx,cy,dx,dy]=parts[2].match(/d="M([\d., L]+)Z"/)[1].split(/[ ,L]+/).map(Number);
    const key=`BD=${length}, angle=${angle}`;
    assert(close(ax+cx,bx+dx) && close(ay+cy,by+dy),`${key}: not bisected`);
    const scale=Math.hypot(ax-cx,ay-cy)/12;
    assert(scale>0 && close(Math.hypot(dx-bx,dy-by)/scale,length),`${key}: lengths`);
    assert(close(Math.atan2(dy-by,bx-dx)*180/Math.PI,angle),`${key}: angle`);
    const equal=close(Math.hypot(bx-ax,by-ay),Math.hypot(dx-ax,dy-ay));
    const right=close((bx-ax)*(dx-ax)+(by-ay)*(dy-ay),0);
    const expected=right ? equal?'hình vuông':'hình chữ nhật' : equal?'hình thoi':'hình bình hành';
    assert(readout.endsWith(`${expected}.`),`${key}: ${readout}`);
  }
}

function checkThales(site,find) {
  const section=vm.runInContext('g8Section',site);
  for (let k=2; k<=8; k++) for (const left of [k,6]) {
    const {parts,readout}=section(left,k);
    const [,dx,dy,ex,ey]=parts[2].match(/M(\d+),(\d+)L(\d+),(\d+)/).map(Number);
    assert.equal((150-dx)/110,left/10);
    assert.equal((dy-31)/150,left/10);
    assert.equal((ex-150)/120,k/10);
    assert.equal((ey-31)/150,k/10);
    assert.equal(readout.includes('DE song song BC'),dy===ey);
    if (dy===ey) assert.equal((ex-dx)/230,k/10);
  }
  const prompts=new Set();
  for (const n of [12,13,15,16,17]) for (const q of find(`g8-b${n}`).exercises) {
    assert(!prompts.has(q.prompt),`g8-b${n}: duplicate question`);
    prompts.add(q.prompt);
  }
  // Read the three lengths from the printed problem. Reject degenerate
  // triangles as well as impossible ones before checking the answer key.
  const bisectors=find('g8-b17').exercises;
  const answers=[12*6/15,15*8/20,'BD = 8',4*7/5,'4/5',10*9/15];
  bisectors.forEach((q,i)=>{
    const sides={};
    for (const [,first,second,value] of q.prompt.matchAll(/([A-Z]{2}) = (?:([A-Z]{2}) = )?(\d+)/g)) {
      sides[first]=Number(value);
      if (second) sides[second]=Number(value); // AB = AC = 10
    }
    const a=sides.AB??sides.MN, b=sides.AC??sides.MP;
    const base=sides.BC??sides.NP??(sides.BD+sides.BD*b/a);
    assert(Math.abs(a-b)<base && base<a+b,q.prompt);
    assert.equal(q.choices?.[q.correct]??q.answer,answers[i],q.prompt);
  });
}

export function checkGrade8(site) {
  const c=site.courseById('8');
  const find=id=>c.lessons.find(l=>l.id===id);
  const chapters=[1,1,1,1,1,2,2,2,3,3,3,4,4,5,4,4,4,5,5,5,6,6,6,6,7,7,7,7,7,8,8,8,9,9,9,9,9,10,10,3,3,3];
  for (const [i,ch] of chapters.entries()) {
    const n=i+1, id=`g8-b${n}`, lesson=find(id);
    assert.equal(lesson?.num,n,id);
    assert.equal(lesson.chapter,ch,id);
    const size=[1,2,6,7].includes(n)?7:[23,24].includes(n)||n>=40?5:6;
    assert.equal(lesson.exercises.length,size,`${id}: stable score total`);
  }
  assert.equal(c.lessons.filter(l=>l.chapter===c.examChapterId).length,27);
  assert.equal(c.lessons.filter(l=>l.chapter===3).at(-1).id,'g8-exam-ch3');
  const refs=new Set();
  for (const lesson of c.lessons.filter(l=>[3,4].includes(l.chapter) && !l.activityLabel)) {
    const {id,body,examExamples}=lesson;
    assert(body.includes(`data-animation="${id}"`) && body.includes('class="example worked-example"'),id);
    for (let n=1;n<=3;n++) assert(body.includes(`class="g8s${n}"`),`${id}: diagram layer ${n}`);
    assert.doesNotMatch(body,/<details\b[^>]*\bopen\b|đề cuối kỳ/i,id);
    if (lesson.chapter===3 || lesson.num===16) assert(examExamples.length && body.includes('đề giữa kỳ I'),`${id}: missing practice`);
    for (const e of examExamples) {
      const paper=find(e.id);
      assert.equal(paper.chapter,c.examChapterId,id);
      assert(body.includes(`href="#/g/8/lesson/${e.id}"`),`${id}: missing link`);
      assert(paper.walkthrough().includes(`${e.label} · ${e.topic}: <a href="#/g/8/lesson/${id}"`),`${id}: missing backlink`);
      const key=`${e.id} ${e.label}`;
      assert(!refs.has(key),key);
      refs.add(key);
    }
  }
  for (const code of ['826','827']) assert(refs.has(`g8-gk1-2026-2027-lam-son-${code} II.3`));
  assert.equal(refs.size,32);
  checkDiagonals(vm.runInContext('g8Diagonals',site));
  checkThales(site,find);
}
