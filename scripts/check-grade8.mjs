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

function checkAlgebra(site,find) {
  const {g8Product,g8Square}=vm.runInContext('({g8Product,g8Square})',site);
  for (let k=-9;k<=4;k++) {
    const {parts,readout}=g8Product(k);
    // Recover the coefficients from the displayed result, including the
    // cases with a missing x-term, a missing constant or coefficient −1.
    const poly=parts[2].match(/>([^<]+)<\/text>/)[1];
    assert(readout.endsWith(`${poly}.`));
    const [,linear,constant]=poly.replaceAll(' ','').replaceAll('−','-').match(/^2x²([+-]\d*x)?([+-]\d+)?$/);
    const b=linear==='-x' ? -1 : linear==='+x' ? 1 : Number(linear?.slice(0,-1)??0);
    for (const x of [-3,0,1,7]) assert.equal(2*x*x+b*x+Number(constant??0),(2*x+k)*(x+4),poly);
  }
  for (let b=2;b<=6;b++) {
    const {parts,readout}=g8Square(b);
    const areas=[...parts.join('').matchAll(/h(\d+)v(\d+)h-/g)].map(([,w,h])=>w*h/256);
    assert.deepEqual(areas,[36,6*b,6*b,b*b]);
    assert(readout.includes(`${(6+b)**2} đơn vị vuông`));
  }
  const product=find('g8-b4').exercises[3];
  assert.equal(product.choices[product.correct],'2x² + 7x − 4');
  assert.equal(find('g8-b7').exercises.at(-1).answer,1001**3-1);
  for (let n=1;n<=8;n++) for (const q of find(`g8-b${n}`).exercises) {
    assert(q.hint && q.explain && q.hint!==q.explain,q.prompt);
    if (q.type==='mc') assert.equal(new Set(q.choices).size,4,q.prompt);
    else assert(site.hasScalarQuizAnswer(q),q.prompt);
  }
}

function checkData(site,find) {
  const prompts=new Set();
  for (const n of [14,18,19,20]) for (const q of find(`g8-b${n}`).exercises) {
    assert(!prompts.has(q.prompt),q.prompt);
    assert.doesNotMatch(q.prompt,/<em>|— Ứng với/);
    prompts.add(q.prompt);
  }
  const percent=find('g8-b20').exercises[4];
  assert.equal(percent.answer,Math.round(1000*(4+2)/(3+5+4+2))/10);
  assert(site.checkQuizAnswer(percent,'42,9') && !site.checkQuizAnswer(percent,'60'));
  const chart=find('g8-b19').body;
  const rows=[...chart.matchAll(/<td>(\d+)<\/td><td>(\d+)<\/td>/g)].map(([,a,b])=>[+a,+b]);
  const columns=[...chart.matchAll(/<rect [^>]+height="(\d+)"/g)].map(m=>Number(m[1])/6);
  assert.deepEqual(rows,[[12,8],[16,20],[20,12]]);
  assert.deepEqual(columns,[...rows.map(r=>r[0]),...rows.map(r=>r[1])]);
  const bars=vm.runInContext('g8Bars',site);
  for (let base=0;base<=46;base+=2) {
    const {parts,readout}=bars(base);
    const heights=[...parts[1].matchAll(/height="([\d.]+)"/g)].map(m=>Number(m[1]));
    assert.equal(heights.length,2);
    for (const [i,v] of [48,52].entries()) assert(Math.abs(base+heights[i]*(60-base)/144-v)<1e-8);
    assert(readout.includes('chênh nhau 4 lượt'));
    if (base===46) assert(Math.abs(heights[1]/heights[0]-3)<1e-8);
  }
}

function checkModels(site,find) {
  const {g8Hole,g8Lines}=vm.runInContext('({g8Hole,g8Lines})',site);
  for (let x=-4;x<=3;x++) {
    const {parts,readout}=g8Hole(x);
    assert.equal(readout.includes('không xác định'),x===2);
    assert(parts[1].includes('cx="200" cy="40" r="5" fill="#333"'));
    if (x===2) assert(!parts[2].includes('<circle'));
    else {
      const y=(x*x-4)/(x-2);
      assert(parts[2].includes(`cx="${160+20*x}" cy="${120-20*y}"`));
    }
  }
  for (let a=-3;a<=3;a++) for (let b=-2;b<=2;b++) {
    const {parts,readout}=g8Lines(a,b);
    const key=`a=${a}, b=${b}`;
    const near=(u,v)=>Math.abs(u-v)<1e-8;
    const [,u,v,w,z]=parts[2].match(/d="M([\d.]+),([\d.]+)L([\d.]+),([\d.]+)"/).map(Number);
    for (const [px,py] of [[u,v],[w,z]]) assert(near((120-py)/20,a*(px-160)/20+b),key);
    const point=parts[2].match(/cx="([\d.]+)" cy="([\d.]+)"/);
    if (a===1) {
      assert(!point && readout.includes(b===1?'trùng nhau':'song song'),key);
    } else {
      assert(point && readout.includes('cắt nhau'),key);
      const x=(+point[1]-160)/20,y=(120-point[2])/20;
      assert(near(y,x+1) && near(y,a*x+b),key);
    }
  }
  const q=find('g8-b26').exercises;
  const [child,mother]=q[1].choices[q[1].correct].match(/\d+/g).map(Number);
  assert.equal(mother-child,24);
  assert.equal((child+2)+(mother+2),56);
  const [length,width]=q[4].choices[q[4].correct].match(/\d+/g).map(Number);
  assert.equal(length-width,10);
  assert.equal((length+2)*(width+2)-length*width,44);
}

function checkSimilarity(site,find) {
  const {g8Scale,g8Pyramid}=vm.runInContext('({g8Scale,g8Pyramid})',site);
  for (let k=.5;k<=2.25;k+=.25) {
    const {parts,readout}=g8Scale(k);
    const [,x,y,w,h]=parts[2].match(/M([\d.]+) ([\d.]+)h([\d.]+)v([\d.]+)/).map(Number);
    assert.equal((x-24)/64,k);
    assert.equal((170-y)/67,k);
    assert.equal(w/60,k);
    assert.equal(h/36,k);
    assert(readout.includes(`Diện tích mới: ${String(w*h/144).replace('.',',')},`));
  }
  for (let h=3;h<=10;h++) {
    const {parts,readout}=g8Pyramid(h);
    const apex=Number(parts[2].match(/M160 (\d+)L116 200/)[1]);
    assert.equal((183-apex)/15,h);
    assert(readout.includes(`Thể tích = ${6*6*h/3} cm³`));
    const d=Math.hypot(3,h);
    const lateral=Number(readout.match(/quanh [=≈] ([\d,]+)/)[1].replace(',','.'));
    assert(Math.abs(lateral-4*6*d/2)<.0051);
  }
  const q=find('g8-b33').exercises.at(-1);
  const valid=q.choices.filter(s=>{
    const [a,b,c,x,y,z]=s.match(/\d+/g).map(Number);
    return a+b>c && x+y>z && a*y===b*x && a*z===c*x;
  });
  assert.deepEqual([...valid],[q.choices[q.correct]]);
  assert.equal(find('g8-b37').exercises[2].answer,32*(3/4)**2);
  assert.equal(find('g8-b38').exercises[2].answer,9*1.73*4/3);
}

function checkProbability(site,find) {
  const exact=find('g8-b31').exercises[0];
  const observed=find('g8-b32').exercises[2];
  for (const [q,correct,rounded] of [[exact,'1/3','0.333'],[observed,'2/15','0.133']]) {
    assert(site.checkQuizAnswer(q,correct));
    assert.equal(site.checkQuizAnswer(q,rounded),false);
  }
  const draws=vm.runInContext('g8Draws',site);
  const values=[0,1/3,.99]; // first red, first blue, last blue
  const first=draws([],3,()=>values.shift());
  const next=draws(first.series,1,()=>0);
  assert.deepEqual([...first.series],[1,1,1]);
  assert.deepEqual([...next.series],[1,1,1,2]);
  assert.match(first.readout,/1\/3.*33,3%/);
  assert.match(next.readout,/2\/4.*50,0%/);
  const coords=next.parts[2].match(/d="M([\d. L]+)"/)[1].split('L').map(p=>p.split(' ').map(Number));
  assert.deepEqual(coords.map(([,y])=>y),[35,107,131,107]);
  assert.equal(draws([],1001,()=>.9).series.length,1000);
  assert.equal(draws(next.series,0).series.length,0);
  assert.doesNotMatch(draws([],0).readout,/NaN|0\/0/);
}

function checkTayHo(site,find) {
  const paper=find('g8-gk1-2026-2027-tay-ho');
  assert.equal(paper.solutionPDF,'de/gk1-toan8-2026-2027/tay-ho.pdf#page=2');
  const html=paper.walkthrough();
  assert.doesNotMatch(html,/<details\b[^>]*\bopen\b/);
  const parts=html.split('<section class="exam-task"').slice(1);
  // PDF pp.2–3: include drawing credit in 4.2a and both proofs in 4.2b.
  const rubric=[['1a',.5,1],['1b',.5,4],['1c',.75,5],['1d',.75,3],
    ['2a',.75,2],['2b',.75,6],['2c',.5,8],['3a',.5,4],['3b',.5,3],
    ['4.1',1,10],['4.2a',1,40],['4.2b',1.5,11],['4.2c',.5,16],['5',.5,6]];
  assert.equal(parts.length,rubric.length);
  let total=0;
  for (const [i,[label,points,n]] of rubric.entries()) {
    const part=parts[i].split('</section>')[0];
    assert(part.includes(`data-part="${label}" data-points="${points}"`),label);
    assert.match(part,/<details class="hint">[\s\S]*?<\/details>[\s\S]*?<details class="check worked-answer">/);
    assert(part.includes(`href="#/g/8/lesson/g8-b${n}"`),label);
    assert(find(`g8-b${n}`).body.includes(`href="#/g/8/lesson/${paper.id}">TH&THCS Tây Hồ · ${label} ·`),label);
    total+=points;
  }
  assert.equal(total,10);
  assert(parts[2].includes('12') && parts[2].includes('10'));
  assert(parts.at(-1).includes('72 m²') && parts.at(-1).includes('4.500.000'));
  const areas=[];
  for (let x=.5;x<12;x+=.5) {
    const {svg,readout}=site.g8TayHoGarden(x);
    const [,left,bottom,right]=svg.match(/M(\d+) 38V(\d+)H(\d+)V38/).map(Number);
    const width=(bottom-38)/10,length=(right-left)/10;
    assert.equal(width,x);
    assert.equal(125000*(2*width+length),3000000);
    assert.equal(width*length,72-2*(x-6)**2);
    assert(readout.endsWith(`${String(width*length).replace('.',',')} m².`));
    areas.push(width*length);
  }
  assert.equal(Math.max(...areas),72);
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
  const papers=c.lessons.filter(l=>l.chapter===c.examChapterId);
  assert.equal(papers.length,27);
  let guided=0;
  for (const paper of papers) {
    const html=site.lessonView(c,paper.id);
    const scan=html.indexOf('class="paper-pages"');
    const review=html.indexOf('class="check exam-review"');
    const answers=html.indexOf('class="check exam-solution"');
    assert(scan>=0 && scan<review && review<answers,`${paper.id}: study before revealing answers`);
    assert.doesNotMatch(paper.body,/undefined|<details[^>]*\bopen\b|worked-answer/);
    const links=[...paper.body.matchAll(/href="#\/g\/8\/lesson\/(g8-b\d+)"/g)];
    assert(links.length>=2,`${paper.id}: missing study topics`);
    for (const [,id] of links) assert(find(id)?.examExamples.some(e=>e.id===paper.id),`${paper.id}: missing link from ${id}`);
    assert.doesNotMatch(html,/<details\b[^>]*\bopen\b/,paper.id);
    if (paper.id.endsWith('-tay-ho')) continue; // individual marks tested below
    const parts=paper.walkthrough().split('<section class="exam-task guided-group">').slice(1);
    assert(parts.length>=5,`${paper.id}: hints missing`);
    for (const part of parts) {
      const label=part.match(/^<h4>([^<]+)<\/h4>/)?.[1];
      assert(label && !/Đúng –|Sai –|=|<strong>/.test(label),paper.id);
      assert(part.includes(`<summary>Gợi ý bước đầu · ${label}</summary>`),label);
      const [before,answer]=part.split(`<details class="worked-answer"><summary>Xem cách giải · ${label}</summary>`);
      assert.doesNotMatch(before,/<figure|<strong>|<ol|\\boxed|undefined/,label);
      assert(answer?.includes(`<h3>${label}`),`${paper.id}: mismatched solution ${label}`);
      guided++;
    }
  }
  assert.equal(guided,204);
  const lessons=c.lessons.filter(l=>l.chapter!==c.examChapterId && !l.activityLabel);
  assert.equal(lessons.length,42);
  assert.equal(c.lessons.reduce((sum,l)=>sum+l.exercises.length,0),291);
  for (let ch=1;ch<=10;ch++) assert.equal(c.lessons.filter(l=>l.chapter===ch).at(-1).id,`g8-exam-ch${ch}`);
  const refs=new Set();
  for (const lesson of lessons) {
    const {id,body,examExamples}=lesson;
    assert(body.includes(`data-animation="${id}"`) && body.includes('class="example worked-example"'),id);
    for (let n=1;n<=3;n++) assert(body.includes(`class="g8s${n}"`),`${id}: diagram layer ${n}`);
    assert.doesNotMatch(body,/<details\b[^>]*\bopen\b|đề cuối kỳ/i,id);
    if (lesson.chapter<=3 || lesson.num===16) assert(examExamples.length && body.includes('đề giữa kỳ I'),`${id}: missing practice`);
    for (const e of examExamples) {
      const paper=find(e.id);
      assert.equal(paper.chapter,c.examChapterId,id);
      assert(body.includes(`href="#/g/8/lesson/${e.id}"`) && body.includes(`${e.label} · ${e.topic}</a>`),`${id}: missing link`);
      assert(paper.body.includes(`${e.label} · ${e.topic}: <a href="#/g/8/lesson/${id}"`),`${id}: missing backlink`);
      const key=`${e.id} ${e.label}`;
      assert(!refs.has(key),key);
      refs.add(key);
    }
  }
  for (const code of ['826','827']) assert(refs.has(`g8-gk1-2026-2027-lam-son-${code} II.3`));
  for (const [code,division,diagonal] of [['801',4,10],['802',16,15]]) {
    const id=`g8-gk1-2026-2027-le-quy-don-${code}`;
    assert(find('g8-b5').examExamples.some(e=>e.id===id && e.label===`I.${division}`));
    assert(find('g8-b11').examExamples.some(e=>e.id===id && e.label===`I.${diagonal}`));
  }
  assert.equal(refs.size,186);
  checkAlgebra(site,find);
  checkData(site,find);
  checkModels(site,find);
  checkSimilarity(site,find);
  checkProbability(site,find);
  checkDiagonals(vm.runInContext('g8Diagonals',site));
  checkThales(site,find);
  checkTayHo(site,find);
}
