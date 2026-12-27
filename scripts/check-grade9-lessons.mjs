import assert from 'node:assert/strict';
import vm from 'node:vm';

// A dangling <figure> used to wrap the rest of lesson 1 in sixteen extra
// canvases. Count within each route, not across the concatenated source file.
export function checkGrade9Lessons(site) {
  const course=site.courseById('9');
  const manager=vm.runInContext('AnimationManager',site);
  const pictures=new Map();
  for (let n=1;n<=32;n++) {
    const chapter=[3,6,10,12,17,21,24,26,30,32].findIndex(end=>n<=end)+1;
    const id=`c${chapter}-b${n}`;
    const l=course.lessons.find(o=>o.id===id);
    assert.equal(l?.num,n,id);
    assert.equal(l.chapter,chapter,id);
    assert.equal(l.exercises.length,({1:8,2:7,3:7,29:7})[n]??5,id);
    for (const q of l.exercises) {
      if(q.type==='text') for(const key of site.quizAnswerKeys(q)) {
        if (/^\d+;\d+$/.test(key)) assert(!q.prompt.replaceAll(' ','').includes(key),`${id}: ordered pair given in prompt`);
      }
    }
    let inside=false;
    for(const [tag] of l.body.matchAll(/<\/?figure\b[^>]*>/g)) {
      const closing=tag.startsWith('</');
      assert.equal(closing,inside,`${id}: unexpected ${tag}`);
      inside=!closing;
    }
    assert(!inside,`${id}: missing </figure>`);
    const animation=`g9-b${n}`;
    assert.deepEqual([...l.body.matchAll(/data-animation="([^"]+)"/g)].map(m=>m[1]),[animation],id);
    const figure=l.body.match(/<figure class="figure" data-animation="[^"]+">([\s\S]*?)<\/figure>/)?.[1];
    assert(figure?.includes('role="img" aria-label="') && figure.includes('<figcaption>'),id);
    assert.equal(figure.match(/<svg\b/g)?.length,1,id);
    assert.doesNotMatch(figure,/NaN|undefined|\sopacity="0"|stroke-dashoffset|display:\s*none/,id);
    const selectors=Array.from(manager.getAnimationConfig(animation).steps,s=>s.selector);
    const layers=[...figure.matchAll(/<g class="(g9s\d)">(.+?)<\/g>/g)];
    assert.equal(layers.length,3,id);
    assert.deepEqual(layers.map(m=>'.'+m[1]),selectors,id);
    pictures.set(n,figure);
  }
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  function points(n,radius) {
    return [...pictures.get(n).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)]
      .filter(m=>+m[3]===radius).map(([,x,y])=>[+x,+y]);
  }
  // Reconstruct the plotted values rather than trusting their text labels.
  const line=points(1,4).map(([x,y])=>[(x-90)/40,(145-y)/40]);
  assert.deepEqual(line,[[-1,2],[1,1],[3,0],[5,-1]]);
  for (const [x,y] of line) near(x+2*y,3);
  const [[u,v]]=points(2,4);
  const x=(u-70)/43,y=(165-v)/43;
  near(2*x-y,3); near(x+2*y,4);
  const large=points(17,33),small=points(17,19);
  assert.deepEqual(large.map(([x],i)=>small[i][0]-x),[8,14,40,52,69]);
  for(const [n,scale,values] of [[22,18,[5,4,8,2,3]],[23,3.35,[8,13,5,4].map(v=>100*v/30)],[24,3.6,[12.5,30,37.5,20]]]) {
    const bars=[...pictures.get(n).matchAll(/<rect x="[^"]+" y="([^"]+)" width="[^"]+" height="([^"]+)"/g)];
    assert.equal(bars.length,values.length);
    bars.forEach(([,y,h],i)=>{near(+y + +h,180);near(h/scale,values[i]);});
  }
  assert.equal(new Set([...pictures.get(25).matchAll(/>([1-6][SN])<\/text>/g)].map(m=>m[1])).size,12);
  const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b);
  for(const [n,count] of [[27,3],[29,4],[30,6]]) {
    const [center,...vertices]=points(n,4);
    assert.equal(vertices.length,count);
    for(const p of vertices) near(distance(p,center),101);
    if(n===30) vertices.forEach((p,i)=>near(distance(p,vertices[(i+1)%6]),101));
    if(n===27) near(distance(vertices[1],vertices[2]),101*Math.sqrt(3));
    if(n===29) {
      const [a,b,c,d]=vertices;
      const angle=(p,q,r)=>Math.acos(((p[0]-q[0])*(r[0]-q[0])+(p[1]-q[1])*(r[1]-q[1]))/(distance(p,q)*distance(q,r)))*180/Math.PI;
      near(angle(b,a,d),100);near(angle(b,c,d),80);
    }
  }
  const [o,p]=points(32,4);
  near(distance(o,p),105);near(Math.abs(o[1]-p[1])/105,3/5);
}
