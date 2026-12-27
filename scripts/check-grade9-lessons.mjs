import assert from 'node:assert/strict';
import vm from 'node:vm';

function checkPractice(site,course) {
  const question=(n,i)=>course.lessons.find(o=>o.num===n).exercises[i-1];
  for(const [n,i,yes,no] of [
    [2,1,'(6; 4)','4;6'],[3,3,'8; 12','12;8'],[20,3,'(5; 7)','7;5'],
    [6,5,'10','11'],[7,4,'0','7'],[8,5,'6','36'],[9,4,'5','3'],
    [10,4,'−4','4'],[11,4,'1 / 2','2/4'],[12,4,'11,5','10'],
    [14,3,'8','6'],[15,4,'150','30'],[16,5,'12','24'],[24,5,'10','25'],
    [25,2,'4','3'],[25,4,'3','4'],[26,4,'3','6'],
  ]) {
    const q=question(n,i);
    assert.equal(site.checkQuizAnswer(q,yes),true,`Bài ${n}.${i}: expected ${yes}`);
    assert.equal(site.checkQuizAnswer(q,no),false,`Bài ${n}.${i}: rejected distractor ${no}`);
  }
  assert.equal(site.quizInputMode(question(9,4)),'decimal');
  assert.equal(site.quizInputMode(question(10,4)),'text');
  const positions=[0,0,0,0];
  for(const l of course.lessons.filter(o=>Number.isInteger(o.num)&&o.exercises.length)) {
    const mc=l.exercises.filter(q=>q.type==='mc');
    if(mc.length>=2) assert(new Set(mc.map(q=>q.correct)).size>1,`${l.id}: one key position throughout`);
    assert.equal(new Set(l.exercises.map(q=>q.prompt)).size,l.exercises.length,`${l.id}: repeated prompt`);
    for(const q of mc) {
      assert.equal(new Set(q.choices).size,q.choices.length,`${l.id}: duplicate choice`);
      positions[q.correct]++;
    }
  }
  const total=positions.reduce((a,b)=>a+b,0);
  assert(positions.every(n=>n>=.15*total&&n<=.35*total),`Unbalanced Grade 9 keys: ${positions}`);
}

function checkPolygons(site,course) {
  const {g9AngleLab,g9CircumLab,g9RotationLab}=vm.runInContext('({g9AngleLab,g9CircumLab,g9RotationLab})',site);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  for(let n=27;n<=30;n++) {
    const l=course.lessons.find(o=>o.num===n);
    assert(l.body.includes(`data-g9-poly="${n}"`));
    assert(l.body.includes('class="example worked-example"'));
    if(n===29) {
      assert(l.body.includes('Mở rộng · Góc tạo bởi hai dây'));
      assert(!l.exercises.some(q=>/cát tuyến|hai dây/i.test(q.prompt)));
      assert.equal(l.exercises[2].answer,Math.hypot(10,24)/2);
    }
  }
  for(let turn=0;turn<=360;turn+=15) {
    const {A,B,C,arc,readout}=g9AngleLab(turn);
    if(turn===120||turn===240) {
      assert.equal(arc,null);
      assert(readout.includes('Không xác định'));
    } else {
      const cosine=(dist(A,B)**2+dist(A,C)**2-dist(B,C)**2)/(2*dist(A,B)*dist(A,C));
      near(Math.acos(cosine)*180/Math.PI,arc/2);
      assert(readout.includes(`Góc BAC = ${arc/2}°`));
    }
  }
  for(let h=3;h<=12;h++) for(const rect of [true,false]) {
    const {A,B,C,D,I,R,r}=g9CircumLab(h,rect);
    const scale=dist(A,B)/h;
    for(const v of rect?[A,B,C,D]:[A,B,C]) near(dist(v,[170,143]),scale*R);
    near(2*R,Math.hypot(h,8));
    if(rect) near(dist(A,C),dist(B,D));
    else {
      near(dist(B,C),2*scale*R);
      near(I[0]-A[0],r*scale);near(A[1]-I[1],r*scale);
      near(r*(h+8+2*R),8*h);
    }
  }
  // Compare vertex coordinates without using the arithmetic test from the UI.
  for(const n of [3,4,5,6,8,10,12]) for(const reverse of [true,false]) {
    let matches=0;
    for(let d=0;d<=360;d++) {
      const {original,moved,aligned,target}=g9RotationLab(n,d,reverse);
      const i=original.findIndex(v=>dist(v,moved[0])<1e-8);
      assert.equal(aligned,i>=0);
      assert.equal(target,i<0?null:i);
      if(aligned) {
        moved.forEach((v,j)=>near(dist(v,original[(i+j)%n]),0));
        if(d<360) matches++;
      }
    }
    assert.equal(matches,n);
  }
  assert.equal(g9RotationLab(6,120,true).target,4);
}

function checkSolids(site,course) {
  const {g9Cone,g9Slice}=vm.runInContext('({g9Cone,g9Slice})',site);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const [cones,balls]=[31,32].map(n=>course.lessons.find(o=>o.num===n));
  for(const l of [cones,balls]) {
    assert(l.body.includes(`data-g9-solid="${l.num}"`));
    assert.equal(l.body.match(/class="example worked-example"/g)?.length,2);
    assert.doesNotMatch(l.body,/<details\b[^>]*\bopen\b/);
  }
  for(const [year,part] of [[2024,'II.2'],[2025,'IV.1'],[2026,'IV.1']]) {
    const id=`tv10-hn${year}`;
    assert(cones.body.includes(`href="#/g/thi10/lesson/${id}">${year} · ${part}`));
    const exam=site.lessonView(site.courseById('thi10'),id);
    for (const label of year===2024?[part]:[part+'a',part+'b']) {
      assert(exam.includes(`<h4>${label} · `),`${id} missing ${label}`);
    }
  }
  let last=360;
  for(let i=4;i<=24;i++) {
    const h=i/4,{svg,l,angle}=g9Cone(h);
    assert(angle<last && angle>0);
    last=angle;
    near(l**2,h*h+9);
    near(l*angle*Math.PI/180,6*Math.PI);
    const [,radius,large]=svg.match(/A([\d.]+) [\d.]+ 0 ([01]) 1 /);
    near(radius/12,l);
    assert.equal(large,angle>180?'1':'0');
  }
  near(g9Cone(4).angle,216);
  for(let i=0;i<=60;i++) for(const surface of [true,false]) {
    const {svg,r,type,readout}=g9Slice(i/10,surface);
    assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
    assert.equal(type,i>50?'Không giao':i===50?'Một điểm':surface?'Đường tròn':'Hình tròn');
    if(i>50) assert.equal(r,null);
    else near(r**2+(i/10)**2,25);
    assert.equal(readout.includes('Diện tích'),i<50&&!surface);
    assert.equal(svg.includes('fill="#c7ebe6"'),i<50&&!surface);
  }
  const litres=(2/3)*(4/3)*Math.PI*10**3/1000;
  assert(balls.body.includes(`${litres.toFixed(2).replace('.',',')} lít`));
  assert(!balls.body.includes('932'));
  assert.equal(balls.exercises[2].choices[balls.exercises[2].correct],'Một đường tròn lớn');
  assert.equal(balls.exercises[3].answer,Math.sqrt(13**2-5**2));
  assert.equal(cones.exercises[3].answer,2*3*7+3**2);
}

function checkInequalities(site,course) {
  const {g9EquationModel,g9OrderModel,g9BoundModel}=vm.runInContext('({g9EquationModel,g9OrderModel,g9BoundModel})',site);
  for(const n of [4,5,6]) {
    const {body}=course.lessons.find(o=>o.num===n);
    assert(body.includes(`data-g9-order="${n}"`) && body.includes('class="example worked-example"'));
    assert(!body.includes('không còn gì để kết luận'));
    assert.doesNotMatch(body,/<details\b[^>]*\bopen\b/);
  }
  for(let m=-3;m<=7;m++) {
    const {root,svg}=g9EquationModel(m);
    assert.equal(root===null,m===3);
    if(root!==null) assert.equal((root-2)*(root+1)/(root-2),m);
    assert.equal(svg.match(/<circle /g).length,m===3?1:2);
  }
  for(let i=-6;i<=6;i++) {
    const {a,b,readout}=g9OrderModel(i/2);
    assert.equal(b-a,7*i/2);
    assert(readout.includes(a===b?'bằng':a<b?'nhỏ hơn':'lớn hơn'));
  }
  for(let i=-4;i<=10;i++) for(const strict of [true,false]) {
    const {ok,svg}=g9BoundModel(i/2,strict);
    assert.equal(ok,strict?i<4:i<=4);
    assert.equal(svg.includes('fill="white"'),strict);
  }
  const b5=course.lessons.find(o=>o.num===5);
  assert(b5.body.includes('a+3\\lt b+3\\lt b+5'));
}

function checkSystems(site,course) {
  const lesson=n=>course.lessons.find(o=>o.id===`c1-b${n}`);
  for(const [i,lab] of ['data-systems="fruit"','data-systems="lines"','data-journey="lesson3"'].entries()) {
    const {body}=lesson(i+1);
    assert(body.includes(lab) && body.includes('<output aria-live="polite">'),lab);
    assert.doesNotMatch(body,/<details\b[^>]*\bopen\b/);
    const tasks=[...body.matchAll(/<div class="example worked-example">[\s\S]*?<details class="hint">[\s\S]*?<\/details>\s*<details class="check">/g)];
    assert.equal(tasks.length,i===2?3:1,lab);
  }
  const whole=[];
  for(let x=0;x<=6;x++) {
    const f=site.g9Fruit(x);
    assert.equal(15*x+20*f.y,90);
    if(f.whole) whole.push(x);
    assert.equal(f.fits,x===2);
    assert.equal(f.svg.includes('<path'),!f.whole);
  }
  assert.deepEqual(whole,[2,6]);
  for(let k=-1;k<=3;k++) for(let b=2;b<=6;b++) {
    const {solution,count,svg}=site.g9Lines(k,b);
    const expected=k===1?(b===4?Infinity:0):1;
    assert.equal(count,expected);
    const marker=svg.match(/<circle cx="([\d.]+)" cy="([\d.]+)"/);
    assert.equal(Boolean(marker),expected===1);
    if(marker) {
      const x=(marker[1]-160)/34,y=(266-marker[2])/34;
      assert(solution[0]===x && solution[1]===y);
      assert.equal(x+y,4);assert.equal(k*x+y,b);
    } else assert.equal(solution,null);
    const lines=[...svg.matchAll(/<path d="M([\d.]+),([\d.]+)L([\d.]+),([\d.]+)"/g)];
    assert.equal(lines.length,2);
    lines.forEach(([,u,v,s,t],i)=>{
      for(const [X,Y] of [[+u,+v],[+s,+t]]) {
        assert(X>=41&&X<=279&&Y>=11&&Y<=283);
        assert(Math.abs((i?k:1)*(X-160)/34+(266-Y)/34-(i?b:4))<1e-8);
      }
    });
  }
  for(let tick=0;tick<=30;tick++) {
    const {readout,time}=site.g9Journey('lesson3',tick);
    assert(readout.includes(`Xe khách đi ${5*tick} km, xe tải đi ${Math.max(0,4*tick-40)} km.`));
    assert.equal(readout.includes('Hai xe gặp nhau'),time==='9:00');
  }
  const trip=lesson(3);
  assert.equal(site.checkQuizAnswer(trip.exercises[5],'50'),true);
  assert.equal(site.checkQuizAnswer(trip.exercises[5],'60'),false);
  const entrance=site.courseById('thi10');
  for(const id of ['tv10-hn2025','tv10-hn2026']) {
    assert(trip.body.includes(`href="#/g/thi10/lesson/${id}"`));
    assert(site.lessonView(entrance,id).includes('III.2'));
  }
}

// A dangling <figure> used to wrap the rest of lesson 1 in sixteen extra
// canvases. Count within each route, not across the concatenated source file.
export function checkGrade9Lessons(site) {
  const course=site.courseById('9');
  checkPractice(site,course);
  checkSystems(site,course);
  checkInequalities(site,course);
  checkSolids(site,course);
  checkPolygons(site,course);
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
