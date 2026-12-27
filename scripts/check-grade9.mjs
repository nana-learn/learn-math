import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const archive=new URL('../exam-docs/grade-9/semester-1/toanmath-nationwide/',import.meta.url);

function checkHoangHoaTham(html) {
  for (const result of ['3\\sqrt5-2','\\boxed{-6}','x = 4','x\\lt2','1.200.000','1.350.000','1.021,02',
    '48.026.000','47.175.000','851.000',"70^\\circ32'",'1,9 cm','\\frac{8\\sqrt2}3','10 m, đáy lớn 15 m']) {
    assert(html.includes(result),`Hoàng Hoa Thám: ${result}`);
  }
  // Reconstruct the physical lengths from the SVG instead of relying on its labels.
  const figures=[...html.matchAll(/<svg [^>]+>([\s\S]*?)<\/svg>/g)].map(([,svg])=>Object.fromEntries(
    [...svg.matchAll(/data-point="(\w)" cx="([\d.]+)" cy="([\d.]+)"/g)].map(([,id,x,y])=>[id,[+x,+y]])));
  assert.equal(figures.length,5);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const dot=([x,y],[u,v],[p,q])=>(x-u)*(p-u)+(y-v)*(q-v);
  const area=poly=>Math.abs(poly.reduce((s,[x,y],i)=>{
    const [u,v]=poly[(i+1)%poly.length];
    return s+x*v-y*u;
  },0))/2;
  const {A,B,C,D,H,K}=figures[2];
  const scale=dist(A,B)/2;
  near(dist(A,C)/scale,6);
  near(dist(A,K),dist(A,D));
  near(dist(B,H),dist(H,D));
  near(dist(B,H)/scale,4*Math.SQRT2/3);
  near(dot(A,D,C),0);
  near(dot(A,B,C),0);
  const p=figures[3];
  const factor=dist(p.A,p.B)/2;
  near(dist(p.D,p.E),4*factor);
  near(area([p.D,p.K,p.M]),0);
  near(area([p.E,p.B,p.M]),0);
  near(dist(p.D,p.K),dist(p.K,p.M));
  near(area([p.B,p.H,p.K,p.M])/factor**2,8*Math.SQRT2/3);
}

export function checkGrade9(site,web) {
  const course=site.courseById('9');
  const papers=course.lessons.filter(l=>l.chapter===course.examChapterId);
  const sources=new Map();
  for (const row of readFileSync(new URL('sources.tsv',archive),'utf8').trim().split(/\r?\n/)) {
    const fields=row.split('\t');
    if (fields[2]==='pdf' && !sources.has(fields[8])) sources.set(fields[8],fields);
  }
  let count=0;
  for (const [ordinal,slug,marks,labels,verify] of [
    [17,'hoang-hoa-tham',[1.75,1.75,1,1,1,3,.5],'1a 1b 2a 2b 2c 3 4 5a 5b 6a 6b 6c 7',checkHoangHoaTham],
  ]) {
    const [file,year,,pages,bytes,digest]=[...sources.values()][ordinal-1];
    assert(file.includes(`-${slug}-`),`Wrong nationwide source #${ordinal}`);
    const paper=papers.find(p=>p.id===`g9-hk1-${year}-${slug}`);
    const prefix=`de/hk1-toan9-${year}/${slug}`;
    assert.deepEqual([...paper.pages],Array.from({length:+pages},(_,i)=>`${prefix}-${i+1}.jpg`));
    assert.equal(paper.files[0].href,`${prefix}.pdf#page=1`);
    assert.equal(paper.solutionPDF,null,'No published marking guide in this PDF');
    const pdf=readFileSync(new URL(`${prefix}.pdf`,web));
    assert.equal(pdf.length,+bytes);
    assert.equal(createHash('sha256').update(pdf).digest('hex'),digest);
    assert(pdf.equals(readFileSync(new URL(file,archive))));
    const html=site.lessonView(course,paper.id);
    assert.doesNotMatch(html,/<details\b[^>]*\bopen\b/);
    assert(html.indexOf('class="paper-pages"')<html.indexOf('class="check exam-review"'));
    assert(html.indexOf('class="check exam-review"')<html.indexOf('class="check exam-solution"'));
    const totals=[...html.matchAll(/data-total="([\d.]+)"/g)].map(m=>Number(m[1]));
    assert.deepEqual(totals,marks);
    assert.equal(totals.reduce((a,b)=>a+b),10);
    const parts=[...html.matchAll(/<section class="exam-task" data-part="([^"]+)">([\s\S]*?)<\/section>/g)];
    assert.deepEqual(parts.map(m=>m[1]),labels.split(' '));
    for (const [,label,part] of parts) {
      assert(part.includes(`<summary>Gợi ý bước đầu · ${label}</summary>`));
      assert(part.includes(`<summary>Xem cách giải · ${label}</summary>`));
      const id=part.match(/href="#\/g\/9\/lesson\/([^"]+)"/)?.[1];
      const target=course.lessons.find(l=>l.id===id);
      assert(target?.body.includes(`href="#/g/9/lesson/${paper.id}"`) && target.body.includes(` · ${label} · `),label);
    }
    assert.equal(html.match(/class="check exam-drill"/g)?.length,3);
    verify(html);
    count+=parts.length;
  }
  return count;
}
