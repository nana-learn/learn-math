import assert from 'node:assert/strict';

// Physical pages of the student sheets. Keys are transcribed row-wise from
// the printed table on page 15, independently of the question-bank order.
const rows=[
  ['I',6,'BAABDBABACCA','ĐSSĐ','center rim BC touch',1,11,4],
  ['II',8,'CAAACCACCADC','ĐSĐS','rim center BC touch',4,9,6],
  ['III',10,'ACBCCBDDADBD','SĐĐS','BC touch center rim',4,2,7],
  ['VI',12,'ABCCCCDDBCBD','ĐSSĐ','BC center rim touch',8,10,11],
];
const words={center:'Góc ở tâm',rim:'Góc nội tiếp',BC:'BC',touch:'Tiếp xúc nhau'};
const labels='1 2 3 4 5 6 7 8 9 10 11 12 13a 13b 13c 13d 14a 14b 14c 14d 15a 15b 15c 16 17 18 19 20';

function thangLoi([code,page,letters,flags,blanks,linear,domain,tower]) {
  const check=(html,site,figurePoints)=>{
    const id=`g9-hk1-2024-2025-thang-loi-${code.toLowerCase()}`;
    const course=site.courseById('9'),paper=course.lessons.find(l=>l.id===id);
    assert(paper.title.endsWith(`Đề ${code}`));
    assert(paper.summary.includes('2024–2025') && paper.summary.includes('90 phút'));
    assert(paper.paperNote.includes('trang 14') && paper.paperNote.includes('45 phút'));
    assert.equal(paper.files.length,code==='I'?2:1);
    if(code==='I') assert(paper.files[1].href.endsWith('thang-loi.pdf#page=4'));
    if(code==='VI') assert(paper.paperNote.includes('“Đề VI”') && paper.solutionPDFNote.includes('“IV”'));
    const tasks=html.split('<section class="exam-task" data-part="').slice(1);
    const answers=tasks.slice(0,20).map(task=>task.match(/<strong>([^<]+)\.<\/strong>/)?.[1]);
    assert.deepEqual(answers.slice(0,12),[...letters],id);
    assert.deepEqual(answers.slice(12,16),[...flags].map(c=>c==='Đ'?'Đúng':'Sai'),id);
    assert.deepEqual(answers.slice(16),blanks.split(' ').map(w=>words[w]),id);
    assert(tasks[linear-1].includes('3x + 3 &lt; 0'));
    assert(tasks[domain-1].includes('A³ cũng tương đương'));
    assert(tasks[tower-1].includes('21,4 m'));
    assert.equal(tasks[15].includes('thiếu quan hệ'),code==='II');
    const scores=[...html.matchAll(/data-points="([\d.]+)"/g)].map(m=>Number(m[1]));
    assert.deepEqual(scores,[...Array(20).fill(.25),.5,.5,.5]);
    for(const result of ['−1/2','x ≥ 6','A = 1','x = −3','120°','AB = 4 cm','m = 0']) assert(html.includes(result),result);
    const figures=figurePoints(html);
    const chord=figures.find(p=>p.I && p.C);
    const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
    const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
    near(dist(chord.O,chord.A),dist(chord.O,chord.C));
    near(dist(chord.I,chord.A),dist(chord.I,chord.B));
    near(dist(chord.A,chord.C),2*dist(chord.A,chord.B));
    for(let i=-8;i<=8;i++) {
      const m=i/4,{x,y,ratio}=site.g9ThangLoiRatio(m);
      near(m*x+y,3);near(x-m*y,4);
      assert.equal(ratio===null,m===.75);
      assert.equal(ratio===4/3,m===0);
    }
  };
  return [47,'thang-loi',[5,1.5,.5,.5,.5,1,1],labels,check,`-${code.toLowerCase()}`,[page,page+1,14],15];
}

export const grade9Finals2024=rows.map(thangLoi);
