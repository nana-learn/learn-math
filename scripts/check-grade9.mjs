import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {grade9Finals2024} from './check-grade9-2024.mjs';

const archive=new URL('../exam-docs/grade-9/semester-1/toanmath-nationwide/',import.meta.url);

function checkMarieCurie(html,site) {
  for(const s of ['-11\\sqrt5','x = 3','x ≤ −23','khi = 25','4/5','1, 2, 3, 4, 5, 6, 7, 8',
    '440 tấn','300 tấn','1,3 m','OA\\ne R\\sqrt2','Chỉ chọn một trong hai ý','a = b = c = 1/3','41 698 km']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const dot=([x,y],[u,v],[p,q])=>(x-u)*(p-u)+(y-v)*(q-v);
  const [ladder,,,,,sat]=figurePoints(html);
  near(dist(ladder.B,ladder.C)/dist(ladder.A,ladder.C),Math.cos(65*Math.PI/180));
  near(dot(sat.S,sat.T,sat.O),0);
  assert.equal(Math.round(6400*dist(sat.T,sat.S)/dist(sat.O,sat.T)),41698);
  for(let deg=30;deg<=60;deg+=5) {
    const {A,B,C,O,I,N,K}=site.g9MarieCuriePoints(deg);
    near(dot(K,O,B),0);near(dot(K,A,B),0);near(dot(A,C,O),0);
    near(dist(A,K),dist(O,B));
    const {readout}=site.g9MarieCurieView(deg);
    assert.equal(readout.includes('I = N = K = C'),deg===45);
    if(deg===45) {
      near(dist(O,A)/dist(O,B),Math.SQRT2);
      for(const p of [I,N,K]) near(dist(C,p),0);
    } else {
      assert(dist(I,N)>0);
      near(I[0],N[0]);
    }
  }
}

function checkTaQuangBuu(html,site) {
  for(const s of ['x = 26','15 giáo viên và 235 học sinh','19/2','B=\\sqrt x/(\\sqrt x-2)',
    'A/B > 2','5,8 m','HB là phân giác góc CHD','450 m²','E là trung điểm AB']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [tree,a,b,c]=figurePoints(html);
  near(5*dist(tree.A,tree.B)/dist(tree.M,tree.C),1.6+5*Math.tan(40*Math.PI/180));
  near(dist(a.A,a.M)**2+dist(a.A,a.O)**2,dist(a.O,a.M)**2);
  near(dist(b.M,b.H)*dist(b.M,b.O),dist(b.M,b.C)*dist(b.M,b.D));
  // In the diagram HB is vertical: the two unit vectors must be reflections.
  for(const i of [0,1]) near((c.C[i]-c.H[i])/dist(c.C,c.H),(i?1:-1)*(c.D[i]-c.H[i])/dist(c.D,c.H));
  for(let i=0;i<=60;i++) {
    const {html,readout,area}=site.g9FlowerGarden(i/2);
    const [{A,B,E,F,G,H}]=figurePoints(html);
    const scale=dist(A,B)/30;
    near(dist(A,E)/scale,i/2);
    for(const [p,q] of [[E,F],[F,G],[G,H],[H,E]]) near((dist(p,q)/scale)**2,area);
    near(area,450+2*(i/2-15)**2);
    assert.equal(readout.includes('Nhỏ nhất'),i===30);
  }
}

function checkDongDa(html,site) {
  for(const s of ['−1 hoặc x = 3/2','(1; 3)','x\\lt-14/5','A = 5','0\\le x\\lt9',
    '300 triệu ở mức 5%','500 triệu ở mức 6%','28°','I, J, K thẳng hàng','7.200.000 đồng','20 máy']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const cross=([x,y],[u,v],[p,q])=>(x-u)*(q-v)-(y-v)*(p-u);
  const dot=([x,y],[u,v],[p,q])=>(x-u)*(p-u)+(y-v)*(q-v);
  const [tower]=figurePoints(html);
  near(dist(tower.H,tower.A)/dist(tower.H,tower.B),325/600);
  for(let i=25;i<=35;i++) {
    const {O,A,P,M,N,K,I,J,B}=site.g9DongDaPoints(i/20);
    near(dist(P,A),dist(P,M));near(dist(O,M),dist(O,A));
    near(cross(B,M,N),0);near(dist(A,P),dist(O,N));
    near(dist(O,K),dist(K,P));near(dist(I,O),dist(I,P));
    near(dot(I,K,O),0);near(dot(P,M,O),0);near(cross(O,M,J),0);
    near(cross(I,J,K),0);
  }
  for(let n=1;n<=40;n++) {
    const {setup,supervision,best}=site.g9Production('tennis',n);
    assert.equal(best,20);
    near(setup+supervision,180000*n+320000*9000/(40*n));
    assert.equal(setup+supervision===7200000,n===20);
  }
}

function checkHanoiAmsterdam(html,site) {
  for(const s of ['120 phút','Mai Thành Luân','Trang 2–11','Xem lời giải tham khảo · trang 2',
    'x = 4 hoặc x = −1','1 và −13/5','250.000 đồng','140.000 đồng','A = 5/4','x = 1/9','14,72 m',
    '16\\pi','OAHB là hình thoi','K là trung điểm AI','16 máy','6.400.000 đồng']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const cross=([x,y],[u,v],[p,q])=>(x-u)*(q-v)-(y-v)*(p-u);
  const [tree,a,b,c]=figurePoints(html);
  assert.equal(((dist(tree.A,tree.B)+dist(tree.B,tree.C))*8.5/dist(tree.A,tree.C)).toFixed(2),'14.72');
  near(dist(a.A,a.M)**2+dist(a.A,a.O)**2,dist(a.O,a.M)**2);
  near(dist(b.A,b.B),Math.sqrt(3)*dist(b.A,b.O));
  near(dist(c.A,c.H),dist(c.O,c.A));near(dist(c.B,c.H),dist(c.O,c.B));
  near(cross(c.A,c.H,c.C),0);near(cross(c.B,c.H,c.D),0);
  for(let i=12;i<=24;i++) {
    const {p:{O,A,B,E,M,T,I,K}}=site.g9AmsterdamMidpoint(i/20);
    near(dist(O,A),dist(O,B));near(dist(A,M),dist(B,M));
    near(dist(B,M),dist(T,M));near(cross(T,A,E),0);
    near(cross(M,K,E),0);near(cross(A,K,I),0);near(dist(A,K),dist(K,I));
  }
  for(let n=1;n<=40;n++) {
    const {setup,supervision,best}=site.g9Production('bakery',n);
    assert.equal(best,16);
    near(setup,200000*n);near(supervision,2*96000*8000/(30*n));
    assert.equal(setup+supervision===6400000,n===16);
    assert(setup+supervision>=6400000);
  }
}

function checkPhamNgocThach(html,site) {
  for(const s of ['vô nghiệm','x ≤ 2','(2; −3)','30 bác sĩ và 15 y tá','2\\sqrt5','6-\\sqrt7',
    'AE ≈ 16 cm, CE ≈ 9 cm','130,5 m','972 cm²','AD là tiếp tuyến tại D','AE\\cdot AO=AF\\cdot AB']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [tri,light,,chord,tangent,product]=figurePoints(html);
  near(dist(tri.C,tri.E)/dist(tri.A,tri.C),Math.tan(35*Math.PI/180));
  const h=dist(light.K,light.H);
  near(h/dist(light.M,light.H),Math.tan(16*Math.PI/180));
  near(h/dist(light.N,light.H),Math.tan(44*Math.PI/180));
  assert.equal((320*h/dist(light.M,light.N)).toFixed(1),'130.5');
  for(let angle=30;angle<=180;angle+=5) for(const both of [false,true]) {
    const {html,area}=site.g9PaperFan(angle,both);
    const [{A,B,O}]=figurePoints(html);
    near(dist(A,O)/6,22);
    near(dist(A,B),2*dist(A,O)*Math.sin(angle*Math.PI/360));
    near(area,(both?2:1)*(22**2-10**2)*Math.PI*angle/360);
  }
  near(dist(chord.C,chord.E),dist(chord.D,chord.E));
  near(dist(chord.C,chord.F)**2+dist(chord.B,chord.F)**2,dist(chord.B,chord.C)**2);
  near(dist(tangent.A,tangent.D)**2+dist(tangent.O,tangent.D)**2,dist(tangent.A,tangent.O)**2);
  const {A,B,C,O,E,F}=product;
  near(dist(A,E)*dist(A,O),dist(A,C)**2);
  near(dist(A,F)*dist(A,B),dist(A,C)**2);
}

function checkDoDangTuyen(html,site) {
  const choices=[...html.matchAll(/<strong>([A-D]|Đúng|Sai)\.<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(choices,'C A B A B C Đúng Sai Đúng'.split(' '));
  for(const s of ['37°','x ≥ −7/2','C = 4','x = −1 hoặc x = 2/3','x ≥ −1','x = 16','8,0 điểm',
    '12.000 đồng/quyển','8.000 đồng/cây','4,59 cm','6,55 cm','5,9 m']) assert(html.includes(s),s);
  for(let i=0;i<=100;i++) {
    const out=site.g9WeightedMean(i);
    const mean=(7.5+7+8.5+9+2*8+3*i/10)/9;
    assert.equal(out.includes('Đạt ngưỡng'),mean>=8);
    assert(out.endsWith(`${mean.toFixed(1).replace('.',',')}.`));
  }
  assert(site.g9WeightedMean(79).includes('Chưa đạt ngưỡng'));
  assert(site.g9WeightedMean(79).endsWith('8,0.'));
  const [tri,side,pole]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  near(dist(tri.P,tri.M)/dist(tri.M,tri.N),.75);
  near(dist(side.B,side.C)/dist(side.A,side.B),Math.tan(55*Math.PI/180));
  const scale=dist(pole.B,pole.D)/3;
  near(dist(pole.E,pole.F)/scale,1.5);
  near(dist(pole.P,pole.E)/dist(pole.A,pole.E),Math.tan(28*Math.PI/180));
  near(dist(pole.P,pole.E)/dist(pole.C,pole.E),Math.tan(40*Math.PI/180));
  assert.equal((dist(pole.P,pole.F)/scale).toFixed(1),'5.9');
}

function checkChuVanAnDN(html,site) {
  const choices=[...html.matchAll(/<strong>([A-D]|Đúng|Sai)\.<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(choices,'A C C D D B B B Đúng Sai Đúng Sai'.split(' '));
  for(const s of ['Thanh Khê, Đà Nẵng','2\\sqrt3-2','-9-\\sqrt7','P > 2','22 680 sản phẩm','4 480 sản phẩm',
    '7,2 m','103,4 m','BC=6\\sqrt3','8\\pi']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  for(let i=4;i<=25;i++) {
    const {readout,point}=site.g9Reciprocal(i/10);
    if(i===10) {
      assert.equal(point,null);
      assert(readout.includes('P không xác định'));
    } else {
      const [u,v]=point;
      near((u-32)/120+.4,i/10);
      near((178-v)/150,(i-10)**2/(10*i));
      assert(v<178);
    }
  }
  const [tri,,flag,tower,chord,arc]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  near(dist(tri.A,tri.B)/dist(tri.B,tri.C),.6);
  near(dist(flag.A,flag.H)/dist(flag.A,flag.B),Math.tan(50*Math.PI/180));
  const h=dist(tower.A,tower.B);
  near(h/dist(tower.P,tower.B),Math.tan(14*Math.PI/180));
  near(h/dist(tower.Q,tower.B),Math.tan(42*Math.PI/180));
  assert.equal((300*h/dist(tower.P,tower.Q)).toFixed(1),'103.4');
  for(const p of [chord,arc]) {
    near(dist(p.O,p.M),dist(p.A,p.M));
    near(dist(p.B,p.M),dist(p.C,p.M));
    near(dist(p.B,p.C)/dist(p.O,p.A),Math.sqrt(3));
  }
}

function checkNguyenThiMinhKhai(html,site) {
  const key=[...html.matchAll(/<strong>([ABCD])\.<\/strong>/g)].map(m=>m[1]);
  assert.equal(key.join(''),'BCBBDABDBCCB');
  for(const s of ['x = −1/2 hoặc x = 3','vô nghiệm','x\\lt-27/2','400 kg loại A và 200 kg loại B',
    '26\\sqrt3-18','x = 0 hoặc x = 16','10,8 m','62,8 cm²','dang-tan-tai']) assert(html.includes(s),s);
  for(let t=0;t*t<50;t++) {
    const result=site.g9SquareTest(t);
    assert(result.includes(`x = ${t*t}.`));
    assert.equal(result.includes('nhận.'),t===0||t===4);
    assert.equal(result.includes('mẫu x − 1'),t===1);
    assert.equal(result.includes('số chia bằng 0'),t===2);
  }
  const [a,b,,pole,sector]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  near(dist(a.A,a.B)**2+dist(a.A,a.C)**2,dist(a.B,a.C)**2);
  near(dist(b.H,b.B)/dist(b.A,b.B),dist(b.A,b.B)/dist(b.B,b.C));
  near(dist(pole.A,pole.B)/dist(pole.B,pole.C),Math.tan(48*Math.PI/180));
  near(dist(sector.A,sector.B)/dist(sector.O,sector.A),2*Math.sin(36*Math.PI/180));
}

function checkTangNhonPhuB(html,site) {
  for(const s of ['33,571','x\\le3/7','x\\lt-2/9','3/8 hoặc x = −9/2','6\\sqrt5',
    'tổ 1 là 15 kg, tổ 2 là 18 kg','10,05 m','10,8 triệu đồng/máy','AB=2IK','O, M, J thẳng hàng']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const cross=([x,y],[u,v],[p,q])=>(x-u)*(q-v)-(y-v)*(p-u);
  const dot=([x,y],[u,v],[p,q])=>(x-u)*(p-u)+(y-v)*(q-v);
  const cosine=(p,o,q)=>dot(p,o,q)/(dist(p,o)*dist(q,o));
  const [,,tower]=figurePoints(html);
  near(dist(tower.A,tower.B)/dist(tower.B,tower.C),Math.sqrt(3));
  for(let i=14;i<=32;i++) {
    const {A,B,C,D,E,F,G,I,J,K,M,N,O}=site.g9TangentMeeting(i/20);
    const R=dist(A,O);
    near(dist(B,N)/R,i/20);
    for(const v of [B,C,D,F]) near(dist(v,O),R);
    near(dot(N,C,O),0); near(cross(M,C,N),0); near(dot(B,K,N),0);
    near(dist(N,D)*dist(N,A),dist(N,K)*dist(N,O));
    near(dist(A,B),2*dist(I,K));
    near(cosine(A,F,E),cosine(A,B,C));
    near(cross(F,E,C),0); near(dist(G,O)*4,dist(G,B));
    near(cross(E,F,J),0); near(cross(A,K,J),0); near(cross(M,O,J),0);
    near(dist(A,J),dist(J,K)); near(dist(O,J)*4,dist(B,C));
  }
}

function checkDangTanTai(html,site) {
  for(const result of ['36\\sqrt5','5+\\sqrt3','2/(\\sqrt a-2)','x\\le17/5','9A có 33','9B có 35',
    '192,72 m/s','4 938,78 m','10,47 cm','62,83 cm²','SA^2=SC\\cdot SD','\\sqrt3-\\frac{\\pi}3']) assert(html.includes(result),result);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  for(let d=100;d<=5000;d+=10) {
    const {svg,readout,speed}=site.g9WaveSpeed(d);
    near(speed**2,9.8*d);
    assert(readout.includes(`${speed.toFixed(2).replace('.',',')} m/s`));
    const widths=[...svg.matchAll(/<rect [^>]*width="([\d.]+)"/g)].map(m=>Number(m[1]));
    near((widths[3]/widths[1])**2,d/1000);
    assert(widths[3]<widths[2]);
  }
  const triangles=figurePoints(html).filter(p=>p.S);
  assert.equal(triangles.length,3);
  const [a,b,c]=triangles;
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  near(dist(a.A,a.H),dist(a.B,a.H));
  near(dist(b.S,b.D)+dist(b.C,b.D),dist(b.S,b.C));
  near(dist(b.S,b.A)**2,dist(b.S,b.C)*dist(b.S,b.D));
  const R=dist(c.O,c.A);
  near(dist(c.S,c.A),R*Math.sqrt(3));
  near(dist(c.B,c.A),R*Math.sqrt(3));
  assert.equal((20*Math.PI).toFixed(2),'62.83');
  assert.equal((6*Number((10*Math.PI/3).toFixed(2))).toFixed(2),'62.82');
}

function checkThucHanhSaiGon(html,site) {
  for(const s of ['x > −2','(4; 3)','-5\\sqrt5','−7','48 km/h','308.000 + 22.000x',
    '16 buổi zumba','84,8 cm²','184,8 cm²','góc BDH bằng góc ADC','trực tâm','OK vuông góc AE']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  for(let minutes=0;minutes<=150;minutes+=5) {
    const {svg,readout}=site.g9Motorbikes(minutes);
    const km=[...svg.matchAll(/<circle cx="([\d.]+)"/g)].map(m=>(m[1]-25)/2);
    assert.deepEqual(km,[Math.min(135,15+72*minutes/60),15+48*minutes/60]);
    assert(readout.includes(`km ${km[0]}, xe 2 ở km ${km[1]}`));
  }
  for(let x=0;x<=24;x++) {
    const readout=site.g9GymBill(x);
    assert(readout.includes(`= ${(80+25*8+20*x)*11/10} nghìn đồng`));
    assert.equal(readout.includes('Vượt'),x>16);
    assert.equal(readout.includes('Vừa đủ'),x===16);
  }
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const dot=([x,y],[u,v],[p,q])=>(x-u)*(p-u)+(y-v)*(q-v);
  const [,sector,cut,a,b,c,d]=figurePoints(html);
  near(dist(sector.O,sector.M),.3*dist(sector.A,sector.B));
  near(dot(cut.M,cut.O,cut.N),0);
  near(dist(a.B,a.A)**2+dist(a.B,a.O)**2,dist(a.O,a.A)**2);
  near(dist(b.O,b.C)**2,dist(b.O,b.H)*dist(b.O,b.A));
  near(dot(b.B,b.D,b.H)/(dist(b.B,b.D)*dist(b.D,b.H)),dot(b.A,b.D,b.C)/(dist(b.A,b.D)*dist(b.D,b.C)));
  near(dot(c.D,c.I,c.O),0);near(dot(c.O,c.D,c.E),0);
  near(dist(c.A,c.K)+dist(c.K,c.D),dist(c.A,c.D));
  near(dist(d.O,d.K)+dist(d.K,d.J),dist(d.O,d.J));
  near(dist(d.A,d.J)+dist(d.J,d.E),dist(d.A,d.E));
  near(dot(d.O,d.J,d.A),0);
}

function checkLamSon(html,site) {
  assert.equal([...html.matchAll(/<strong>([ABCD])\.<\/strong>/g)].map(m=>m[1]).join(''),'BCDBDCCD');
  for(const s of ['x = 1/2 hoặc x = −4','(−1; 3)','x\\le-11/4','A hòa C','4\\sqrt3','−3',
    '8,60 cm','12,29 cm','3,5 m','55,36°','PC là tiếp tuyến tại C','\\frac{4\\sqrt3}{15}R^2','vinh-yen-868']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [tri,teams,rect,first,,a,b,c]=figurePoints(html);
  near(dist(tri.M,tri.N)/dist(tri.M,tri.P),.75);
  assert.equal(Object.keys(teams).length,5);
  near(dist(rect.A,rect.B)/dist(rect.A,rect.C),Math.sin(35*Math.PI/180));
  const scale=dist(first.A,first.B)/6;
  for(let cm=0;cm<=180;cm+=10) {
    const {html,readout,angle}=site.g9Ladder(cm);
    const [{A,B,C,H=B,D=C}]=figurePoints(html);
    near(dist(H,D),dist(B,C));
    near(dist(A,H)/scale,6-cm/100);
    near(Math.atan(dist(A,H)/dist(A,D))*180/Math.PI,angle);
    assert(readout.includes(angle.toFixed(2).replace('.',',')+'°'));
  }
  const R=dist(a.O,a.A);
  near(dist(a.O,a.M),2*R);
  near(dist(b.O,b.P)**2,R**2+dist(b.C,b.P)**2);
  near(dist(b.O,b.I)*dist(b.O,b.P),R**2);
  near(dist(c.M,c.C),dist(c.M,c.E)+dist(c.E,c.C));
  near(dist(c.O,c.D),R);
  near(dist(c.E,c.P),dist(c.E,c.B)+dist(c.B,c.P));
  const area=Math.abs((c.E[0]-c.C[0])*(c.P[1]-c.C[1])-(c.E[1]-c.C[1])*(c.P[0]-c.C[0]))/2;
  near(area/R**2,4*Math.sqrt(3)/15);
}

function checkVinhYen(html,site) {
  assert.equal([...html.matchAll(/<strong>([ABCD])\.<\/strong>/g)].map(m=>m[1]).join(''),'BADCADDBBCBB');
  for(const s of ['Mã 868','x = 8/3','x = 1 hoặc x = 7','2 447,5 m','52,36 cm²',
    '7 giờ 30 phút','2/3 bể','FD là tiếp tuyến tại D','12 thắng, 5 hòa, 3 thua']) assert(html.includes(s),s);
  for(let w=0;w<=20;w++) {
    const result=site.g9Football(w);
    const draws=41-3*w,losses=20-w-draws;
    assert.equal(result.includes('thỏa cả ba'),w===12);
    if(draws>=0&&losses>=0) assert(result.includes(`${w} thắng, ${draws} hòa, ${losses} thua`));
    else assert(result.includes('vượt'));
  }
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [arc,mountain,,,a,b,c]=figurePoints(html);
  near(dist(arc.A,arc.B),2*dist(arc.A,arc.O)*Math.sin(Math.PI/12));
  const height=dist(mountain.C,mountain.D);
  near(height/dist(mountain.B,mountain.C),Math.tan(40*Math.PI/180));
  near(height/dist(mountain.A,mountain.C),Math.tan(32*Math.PI/180));
  assert.equal((1000*height/dist(mountain.A,mountain.B)).toFixed(1),'2447.5');
  near(dist(a.B,a.H),dist(a.C,a.H));
  near(dist(a.A,a.B)**2+dist(a.O,a.B)**2,dist(a.O,a.A)**2);
  near(dist(b.A,b.E)+dist(b.E,b.D),dist(b.A,b.D));
  near(dist(b.O,b.E),dist(b.O,b.B));
  near(dist(b.A,b.E)*dist(b.A,b.D),dist(b.A,b.H)*dist(b.A,b.O));
  near(dist(c.O,c.K)+dist(c.K,c.F),dist(c.O,c.F));
  near(dist(c.B,c.C)+dist(c.C,c.F),dist(c.B,c.F));
  near(dist(c.O,c.K)*dist(c.O,c.F),dist(c.O,c.D)**2);
  near(dist(c.O,c.F)**2,dist(c.O,c.D)**2+dist(c.F,c.D)**2);
}

function checkNguyenVanTroi(html,site) {
  const key=[...html.matchAll(/<strong>([ABCD])\.<\/strong>/g)].map(m=>m[1]);
  assert.equal(key.join(''),'BBDBCBCCDCBC'); // PDF page 10
  const marks=[...html.matchAll(/data-points="([\d.]+)"/g)].map(m=>Number(m[1]));
  assert.deepEqual(marks,[...Array(12).fill(.25),.5,.5,.5,.5]);
  assert.equal(marks.reduce((s,n)=>s+n,0)+5,10);
  for(const s of ['trang 10–12','x = 3 hoặc x = 4','(2; 1/2)','x > 2025','x ≥ 4',
    'P=2/(\\sqrt x+1)','21,42 m','250.000 đồng','140.000 đồng']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [cos,touch,tower]=figurePoints(html);
  near(dist(cos.A,cos.B)/dist(cos.B,cos.C),3/5);
  near(dist(cos.A,cos.C)/dist(cos.B,cos.C),4/5);
  near(dist(touch.O,touch.T)/dist(touch.O,touch['O′']),5/9);
  near(15*dist(tower.B,tower.C)/dist(tower.A,tower.B),15*Math.tan(55*Math.PI/180));
  for(let angle=15;angle<=225;angle+=15) {
    const {html,readout}=site.g9ArcView(angle);
    const [{A,B,C,O}]=figurePoints(html);
    for (const pt of [A,B,C]) near(dist(pt,O),104);
    const cosine=([x,y],[u,v],[p,q])=>((x-u)*(p-u)+(y-v)*(q-v))/(Math.hypot(x-u,y-v)*Math.hypot(p-u,q-v));
    near(cosine(A,O,B),-.5);near(cosine(A,C,B),.5);
    near(C[0],O[0]+104*Math.cos(angle*Math.PI/180));
    assert(readout.includes('Góc AOB = 120°, góc ACB = 60°'));
  }
}

function checkTaySon(html,site) {
  const choices=[...html.matchAll(/<strong>([A-D]|Đúng|Sai)\.<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(choices,'A D C B Đúng Sai Đúng Sai'.split(' '));
  for(const s of ['-\\sqrt[3]3','\\sqrt{50}','\\frac{3\\sqrt5}{10}','2-\\sqrt{15}',
    '(−1; 1)','x&\\le-1','A=3/(\\sqrt x+2)','x = 143','9A có 42 bạn, 9B có 40 bạn',
    '5/2','30°','7 m','10\\pi','dong-giang-000']) assert(html.includes(s),s);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [,,wall]=figurePoints(html);
  const scale=dist(wall.Q,wall.M)/6;
  near(dist(wall.Q,wall.P),5*scale);near(dist(wall.M,wall.N),1.5*scale);
  near(dist(wall.A,wall.P),dist(wall.A,wall.N)+dist(wall.N,wall.P));
  near(dist(wall.N,wall.P)/scale,Math.hypot(6,3.5));
  for(let angle=40;angle<=80;angle+=2) {
    const {html,readout}=site.g9TaySonSector(angle);
    const [{A,B,C,O,K,H}]=figurePoints(html);
    const radius=dist(B,C)/2;
    for(const point of [K,H]) near(dist(point,O),radius);
    near(dist(A,K)+dist(K,B),dist(A,B));
    near(dist(A,H)+dist(H,C),dist(A,C));
    near(dist(A,B),dist(A,C));
    const central=2*Math.asin(dist(K,H)/(2*radius))*180/Math.PI;
    near(central,180-2*angle);
    const area=Number(readout.match(/= ([\d,]+)π/)[1].replace(',','.'));
    near(area,36*central/360);
  }
}

function checkLyThuongKiet(html,site) {
  const choices=[...html.matchAll(/<strong>([A-D]|Đúng|Sai)\.<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(choices,'D A A C B B Sai Sai Đúng Sai Đúng Sai'.split(' '));
  for (const result of ['160°','20\\sqrt2-33','x = −3 hoặc x = 2','xe tải 50 km/h','xe khách 60 km/h',
    'P=2/\\sqrt x','x = 3','6 m','10 cm²','Nếu H trùng O','AB\\cdot OK=2R^2']) assert(html.includes(result),result);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  for (let t=0;t<=50;t++) {
    const {time,readout,svg}=site.g9Journey('lyThuongKiet',t);
    const [hour,minute]=time.split(':').map(Number);
    assert.equal(hour*60+minute,420+6*t);
    const bus=6*t,truck=Math.max(0,5*t-50);
    assert(readout.includes(`Xe khách đi ${bus} km, xe tải đi ${truck} km.`));
    assert.equal(readout.includes('Hai xe gặp nhau'),t===50);
    const x=Number(svg.match(/<circle cx="([\d.]+)"/)[1]);
    const y=Number(svg.match(/<rect x="([\d.]+)"/)[1])+5;
    near((y-x)*500/276,500-bus-truck);
  }
  const [central,tri,,stairs,,a,b,c]=figurePoints(html);
  near(dist(central.A,central.B)/dist(central.O,central.A),2*Math.sin(80*Math.PI/180));
  near(dist(tri.B,tri.C),2*dist(tri.A,tri.C));
  near(dist(stairs.B,stairs.H)/dist(stairs.B,stairs.A),Math.sin(Math.PI/5));
  const mid=a.A.map((v,i)=>(v+a.O[i])/2);
  for (const p of [a.H,a.M]) near(dist(p,mid),dist(a.A,a.O)/2);
  near(dist(b.K,b.A),dist(b.K,b.C));
  near(dist(b.K,b.O)**2,dist(b.K,b.A)**2+dist(b.O,b.A)**2);
  near(dist(c.O,c.M)+dist(c.M,c.K),dist(c.O,c.K));
  near(dist(c.A,c.B)*dist(c.O,c.K),2*dist(c.O,c.C)**2);
}

function checkDongGiang(html,site) {
  assert(html.includes('Mã 000') && html.includes('Đề không ghi điểm từng phần.'));
  assert.equal(html.match(/class="exam-group"/g)?.length,4);
  assert.doesNotMatch(html,/data-total=|Điểm ghi theo từng bài|(?:null|undefined) điểm/);
  const choices=[...html.matchAll(/<strong>([A-D](?: và [A-D])?|Đúng|Sai)\.<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(choices.slice(0,26),['B','C','D','B','A','D','B','B','B','C','C','B','A','A','C','D','B','C','A','A và B','A','D','A','D','A','C']);
  assert.deepEqual(choices.slice(26),'Sai Đúng Sai Đúng Đúng Đúng Đúng Đúng'.split(' '));
  assert(html.includes('Đề in có hai phương án đúng'));
  const short=[...html.matchAll(/data-part="III\.\d"[\s\S]*?<strong>([^<]+)<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(short,['x + y = 1','−1','5','1,6 m','100°','5625 m²']);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const [tri,single,pair,square,brace,apex]=figurePoints(html);
  near(30*dist(tri.A,tri.C)/dist(tri.A,tri.B),10*Math.sqrt(3));
  for (const p of [single,pair]) {
    const scale=dist(p.O,p.A)/5;
    near(dist(p.A,p.B),6*scale);
    near(dist(p.O,p.H),4*scale);
    near(dist(p.A,p.H),3*scale);
  }
  near(dist(pair.O,pair['O′']),2*dist(pair.O,pair.H));
  near(dist(square.M,square.O),Math.SQRT2*dist(square.O,square.A));
  near(dist(brace.H,brace.B)/dist(brace.A,brace.B),Math.sin(40*Math.PI/180));
  for (const [t,v] of [['B','I'],['C','K']]) {
    near(dist(apex.O,apex[v]),dist(apex.O,apex[t]));
    near(dist(apex.A,apex[v])+dist(apex[v],apex[t]),dist(apex.A,apex[t]));
  }
  near(dist(apex.I,apex.K),2*dist(apex.O,apex.B)*Math.sin(50*Math.PI/180));
  for (let x=1;x<150;x++) {
    const {svg,readout}=site.g9Rope(x);
    const [,w,h]=svg.match(/<rect data-land [^>]+width="([\d.]+)" height="([\d.]+)"/);
    near(2*(Number(w)+Number(h))/1.6,300);
    near(w*h/1.6**2,5625-(x-75)**2);
    assert(readout.includes(`: ${x*(150-x)} m².`));
    assert.equal(readout.includes('Lớn nhất'),x===75);
  }
}

function checkThongNhat(html,site) {
  const choices=[...html.matchAll(/<strong>([A-D](?: và [A-D])?)\.<\/strong>/g)].map(m=>m[1]);
  assert.deepEqual(choices,['A','B','B và D','C','A','D','B','C','A','C','D','B']);
  assert(html.includes('hai phương án đúng'));
  for (let hits=0;hits<=15;hits++) {
    const result=site.g9Basketball(hits);
    assert(result.includes(`= ${3*hits-15} điểm`));
    assert.equal(result.includes('Đạt mức tuyển'),hits>=10);
  }
  const [a,b]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8);
  near(dist(a.A,a.C)**2+dist(a.B,a.C)**2,dist(a.A,a.B)**2);
  near(dist(b.O,b.H),dist(b.B,b.H));
  near(dist(b.E,b.C),dist(b.E,b.D));
  near(dist(b.E,b.D)**2+dist(b.O,b.D)**2,dist(b.E,b.O)**2);
  assert(html.includes(`${((64-9)*Math.PI/6).toFixed(1).replace('.',',')} m²`));
}

function checkHoangQuocViet(html,site) {
  for (const result of ['x\\ge5/2','6 m theo phương ngang','7,1 m','32 bạn tặng 3 quyển',
    '10 bạn tặng 5 quyển','x\\le3','170 m/phút','70 m/phút','5,5 cm²']) assert(html.includes(result),result);
  for (let t=0;t<=36;t++) {
    const {svg,readout}=site.g9Track(t);
    const runners=[...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="8"/g)];
    const walkers=[...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="8"/g)];
    for (const i of [0,1]) {
      const [,x,y]=runners[i], [,u,v]=walkers[i];
      const met=Math.hypot(x-u-4,y-v-4)<1e-8;
      assert.equal(met,i===0?t%15===0:t%36===0,`Track ${i}, tenth ${t}`);
    }
    assert(readout.includes(`${17*t} m`) && readout.includes(`${7*t} m`));
  }
  const [,arcs,,a,b,c]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  for (const point of [arcs.A,arcs.C,arcs.D,arcs.E]) near(dist(point,arcs.O),99);
  near(dist(a.B,a.H),dist(a.C,a.H));
  near(dist(b.M,b.B)**2,dist(b.M,b.E)*dist(b.M,b.D));
  near(dist(c.B,c.C)/dist(c.O,c.B),Math.sqrt(3));
}

function checkTranDaiNghia(html) {
  for (const result of ['1-2\\sqrt3','-\\frac{\\sqrt x}3','x\\le20/13','42 học sinh','44 học sinh',
    '308 m²','2.584 m','152 cm²','Mai Thành Luân','Xem lời giải tham khảo · trang 2']) assert(html.includes(result),result);
  const [,mountain,a,b,c]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(u,v)=>assert(Math.abs(u-v)<1e-8,`${u} ≠ ${v}`);
  const height=dist(mountain.C,mountain.D);
  assert.equal(Math.round(height*550/dist(mountain.A,mountain.B)),2584);
  for (const [pt,deg] of [[mountain.A,33],[mountain.B,37]]) near(Math.atan(height/dist(pt,mountain.C))*180/Math.PI,deg);
  near(a.A[0],a.H[0]);
  near(dist(b.N,b.D),dist(b.N,b.E));
  const product=dist(b.M,b.D)*dist(b.M,b.E);
  near(product,dist(b.M,b.B)*dist(b.M,b.C));
  near(product,dist(b.O,b.M)**2-dist(b.O,b.B)**2);
  near(dist(c.A,c.B),2*dist(c.A,c.D));
  near(dist(c.A,c.C),2*dist(c.A,c.E));
  assert(dist(c.A,c.B)<dist(c.A,c.C));
}

function checkKimDong(html) {
  for (const result of ['\\boxed{0}','-\\sqrt5','x &gt; 2','76 m','50 ngày','0,2','1,14 cm²',
    '252.000 đồng','336.000 đồng','3\\sqrt{21}']) assert(html.includes(result),result);
  const [, ,a,b,c]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  const near=(u,v)=>assert(Math.abs(u-v)<1e-8,`${u} ≠ ${v}`);
  const radius=dist(a.O,a.B);
  for (const point of [a.A,a.B,a.O,a.C]) near(dist(point,a.I),radius);
  near(dist(b.A,b.C)**2,dist(b.A,b.D)*dist(b.A,b.E));
  near(dist(b.A,b.B)/dist(b.A,b.E),dist(b.B,b.D)/dist(b.B,b.E));
  near(dist(c.O,c.E),dist(c.B,c.E));
  near(3*dist(c.B,c.D)/radius,3*Math.sqrt(21)/7);
  // Both prices have the same discount factor. Compare the markups using
  // integer arithmetic instead of accumulating floating-point currency error.
  assert.equal(300000*140/125,336000);
}

function checkDoanThiDiem(html) {
  assert.equal([...html.matchAll(/<strong>([A-D])\.<\/strong>/g)].map(m=>m[1]).join(''),'ACACBDCD');
  for (const result of ['x\\ge-3','3\\sqrt{14}','\\sqrt5-2','5 chiếc bút','8 giây','1.730.000 đồng',
    'OI=2R/3','AI=2\\sqrt7R/3']) assert(html.includes(result),result);
  const [,a,b,c]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(u,v)=>assert(Math.abs(u-v)<1e-8,`${u} ≠ ${v}`);
  const R=dist(a.O,a.B);
  near(dist(a.O,a.A),2*R);
  near(dist(b.B,b.E),R);
  near(dist(b.O,b.D),R);
  near(dist(b.A,b.C)**2,dist(b.A,b.D)*dist(b.A,b.E));
  near(dist(c.O,c.I),2*R/3);
  near(dist(c.A,c.I),2*Math.sqrt(7)*R/3);
  near(dist(c.E,c.I)+dist(c.A,c.I),dist(c.A,c.E));
  near(dist(c.B,c.I)+dist(c.O,c.I),R);
}

function checkLeQuyDon(html) {
  assert.equal([...html.matchAll(/<strong>([A-D])\.<\/strong>/g)].map(m=>m[1]).join(''),'BACCDCAB');
  for (const result of ['10\\sqrt3','6\\sqrt2','11 em và 60 trái hồng','21 món','40 m',
    'MN=R\\sqrt3','Q, H, P thẳng hàng']) assert(html.includes(result),result);
  const [towers,,b,c]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const {A,B,C,D,E}=towers;
  near(dist(A,C),dist(B,D));
  near(Math.atan(dist(A,C)/dist(A,E))*180/Math.PI,25);
  near(Math.atan(dist(B,D)/dist(B,E))*180/Math.PI,55);
  assert.equal(10*Math.round(12*dist(A,C)/dist(A,B)),40);
  near(dist(b.M,b.N),Math.sqrt(3)*dist(b.O,b.M));
  const {M,O,P,Q,H,I}=c;
  assert(Math.abs(dist(O,c.A)-2*dist(O,M))>1,'Part c should illustrate the general case');
  near(dist(M,P),2*dist(M,O));
  near(dist(I,c.A),dist(I,H));
  near(dist(M,O),dist(Q,O));
  near(dist(P,Q),dist(P,H)+dist(H,Q));
  near(dist(M,I),dist(M,Q)+dist(Q,I));
}

function checkChuVanAnHCM(html,site) {
  const hanoi=site.courseById('9').lessons.find(l=>l.id==='g9-hk1-2025-2026-chu-van-an');
  assert.equal(hanoi.files[0].href,'de/hk1-toan9-2025-2026/chu-van-an.pdf#page=1');
  assert.deepEqual([...hanoi.pages],['de/hk1-toan9-2025-2026/chu-van-an-1.jpg']);
  assert(hanoi.summary.includes('Hà Nội') && html.includes('Cầu Ông Lãnh'));
  assert.equal([...html.matchAll(/<strong>([A-D])\.<\/strong>/g)].map(m=>m[1]).join(''),'CCBBADDB');
  for (const result of ['−405','(3; −4)','x\\le-4/5','x\\ge2/5','P = 0','280 sách Tiếng Anh','2.447,5 m','2\\pi-3\\sqrt3']) assert(html.includes(result),result);
  const [mountain,a,b,c]=figurePoints(html);
  const near=(u,v)=>assert(Math.abs(u-v)<1e-8,`${u} ≠ ${v}`);
  const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  const height=dist(mountain.A,mountain.B);
  for (const [p,angle] of [[mountain.C,40],[mountain.D,32]]) near(Math.atan(height/dist(p,mountain.A))*180/Math.PI,angle);
  assert.equal((1000*height/dist(mountain.C,mountain.D)).toFixed(1),'2447.5');
  for (const p of [a.A,a.B,a.C,a.O]) near(dist(p,a.I),dist(a.A,a.O)/2);
  near(dist(b.A,b.C)**2,dist(b.A,b.H)*dist(b.A,b.O));
  const R=dist(c.O,c.B);
  assert(dist(c.O,c.A)>2*R);
  near(dist(c.O,c.E),R);
  near(dist(c.B,c.E),R);
}

function checkNguyenHuuTho(html) {
  for (const result of ['x=5/2','x\\ge1','\\boxed{3}','209{,}67','9 thí sinh dùng 1 tờ','12 thí sinh dùng 2 tờ',
    '193,5 cm²','8,04 m','\\frac{2R^2}{5}']) assert(html.includes(result),result);
  const figures=figurePoints(html);
  assert.equal(figures.length,5);
  const {A,B,C,O,S,I,P}=figures[2];
  const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const r=dist(A,O);
  for (const point of [A,C,I,S]) near(dist(point,P),r);
  near(dist(S,A),2*r);
  near(dist(S,B)*dist(S,C),dist(S,A)**2);
  near(dist(S,I)/dist(S,O),4/5);
  const area=Math.abs((I[0]-S[0])*(C[1]-S[1])-(C[0]-S[0])*(I[1]-S[1]))/2;
  near(area,2*r*r/5);
}

function checkMinhKhai(html) {
  const key=[...html.matchAll(/<strong>([A-D])\.<\/strong>/g)].map(m=>m[1]).join('');
  assert.equal(key,'DDAABBAACDBB');
  assert(html.includes('Phần I · Trắc nghiệm · 3 điểm') && html.includes('Đề chẵn'));
  for (const result of ['75,66 m','(1; −2)','x=23/11','6 giờ','12 giờ','x = y = z = 1/3']) assert(html.includes(result),result);
  const [,first,p,last]=figurePoints(html);
  const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  for (const point of [first.A,first.B,first.M,first.O]) near(dist(point,first.P),dist(first.M,first.O)/2);
  for (const point of [p.B,p.C,p.D]) near(dist(p.O,point),dist(p.O,p.A));
  near(dist(p.H,p.A),dist(p.H,p.B));
  near(dist(p.N,p.C),dist(p.N,p.D));
  near(dist(p.M,p.C)*dist(p.M,p.D),dist(p.M,p.A)**2);
  near(dist(p.M,p.H)*dist(p.M,p.O),dist(p.M,p.A)**2);
  const {M,H,C,D,O}=last;
  near(dist(M,H)/dist(M,D),dist(M,C)/dist(M,O));
  near(dist(M,C)/dist(M,O),dist(H,C)/dist(D,O));
}

function checkTranQuangKhai(html,site) {
  for (const result of ['x = 3','x\\ge3','2\\sqrt3','B = −2 + 8 = 6','200.000 đồng/vé người lớn',
    '100.000 đồng/vé trẻ em','70 km','49 m','783,2 m','188 giây','AB\\cdot AC=AK\\cdot AI','\\frac{3\\sqrt3}{16}']) {
    assert(html.includes(result),result);
  }
  for (let h=45;h<=55;h++) {
    const output=site.g9Horizon(h);
    assert.equal(output.includes('Đạt ít nhất'),h>=50);
    assert(output.includes((3.57*Math.sqrt(h)).toFixed(2).replace('.',',')));
  }
  const [river,a,b,c]=figurePoints(html);
  assert(river);
  const dist=([x,y],[u,v])=>Math.hypot(x-u,y-v);
  const near=(u,v)=>assert(Math.abs(u-v)<1e-8,`${u} ≠ ${v}`);
  for (const p of [a.B,a.C,a.E,a.F]) near(dist(a.M,p),dist(a.M,a.B));
  near(dist(b.A,b.B)*dist(b.A,b.C),dist(b.A,b.K)*dist(b.A,b.I));
  near(dist(b.A,b.K)+dist(b.K,b.I),dist(b.A,b.I));
  near(dist(b.D,b.C)**2+dist(b.O,b.C)**2,dist(b.D,b.O)**2);
  const radius=dist(c.O,c.C),r=dist(c.M,c.C);
  near(r/radius,Math.sqrt(3)/2);
  near(dist(c.M,c.H),r);
  near(dist(c.C,c.H),r);
  near(dist(c.D,c.H)+r,dist(c.D,c.C));
  near((Math.PI/6-Math.sqrt(3)/4)*r**2,(Math.PI/8-3*Math.sqrt(3)/16)*radius**2);
}

function checkDangTranCon(html) {
  for (const result of ['x=9/7','(1; −3)','11\\sqrt5','-3\\sqrt5','15 cây bút và 5 móc khóa',
    '19 bộ dụng cụ','28{,}71x+36','x = 10 m','986 m','H trùng F','AI = R','\\frac{7\\sqrt3}{4}']) {
    assert(html.includes(result),result);
  }
  const figures=figurePoints(html);
  assert.equal(figures.length,6);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
  const dot=([x,y],[u,v],[p,q])=>(x-u)*(p-u)+(y-v)*(q-v);
  const cross=([x,y],[u,v],[p,q])=>(x-u)*(q-v)-(y-v)*(p-u);
  const {A,B,C,D,H,F,J}=figures[3];
  near(dot(B,C,D),0);
  near(dot(B,H,C),0);
  near(dot(B,F,C),0);
  near(dist(B,H)*dist(D,B),dist(A,B)*dist(B,C));
  near(dist(B,C)**2,dist(B,F)*dist(B,D));
  near(cross(J,H,F),0);
  near(dot(H,J,B),0);
  const p=figures[4];
  near(dot(p.C,p.K,p.A),0);
  near(cross(p.I,p.B,p.H),0);
  near(cross(p.I,p.C,p.K),0);
  near(dist(p.A,p.I),dist(p.O,p.B));
  const t=figures[5], radius=dist(t.O,t.B);
  near(dot(t.O,t.B,t.T),0);
  near(cross(t.D,t.C,t.T),0);
  near(dist(t.C,t.T),3*radius);
  const polygon=(Math.abs(cross(t.O,t.B,t.T))+Math.abs(cross(t.O,t.C,t.T)))/2;
  near(polygon/radius**2,7*Math.sqrt(3)/4);
}

function checkPhanBoiChau(html) {
  for (const result of ['x=-2','22 bạn nam, 25 bạn nữ','-\\frac{23}4','26\\sqrt3','-1-\\sqrt5',
    '6,96 giây','15,00 m','BA = AN','IH = IC','10,96 cm²']) assert(html.includes(result),result);
  const [bridge,,midpoints,area]=figurePoints(html);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
  const {A,B,C,D}=bridge;
  near(A[1],B[1]);
  near(C[0],D[0]);
  const height=D[1]-C[1];
  near(Math.atan2(height,D[0]-A[0])*180/Math.PI,48);
  near(Math.atan2(height,B[0]-D[0])*180/Math.PI,32);
  assert.equal((6*(B[0]-A[0])/height).toFixed(2),'15.00');
  const p=midpoints;
  for (const i of [0,1]) {
    near((p.B[i]+p.N[i])/2,p.A[i]);
    near((p.C[i]+p.H[i])/2,p.I[i]);
    near((p.E[i]+p.B[i])/2,p.O[i]);
  }
  const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  near(cross(p.E,p.C,p.N),0);
  near(cross(p.E,p.I,p.A),0);
  for (const {A,B,C,O} of [p,area]) {
    for (const T of [B,C]) near((T[0]-A[0])*(T[0]-O[0])+(T[1]-A[1])*(T[1]-O[1]),0);
  }
  assert.equal((16*Math.sqrt(3)-16*Math.PI/3).toFixed(2),'10.96');
}

function checkHoangHoaTham(html) {
  for (const result of ['3\\sqrt5-2','\\boxed{-6}','x = 4','x\\lt2','1.200.000','1.350.000','1.021,02',
    '48.026.000','47.175.000','851.000',"70^\\circ32'",'1,9 cm','\\frac{8\\sqrt2}3','10 m, đáy lớn 15 m']) {
    assert(html.includes(result),`Hoàng Hoa Thám: ${result}`);
  }
  // Reconstruct the physical lengths from the SVG instead of relying on its labels.
  const figures=figurePoints(html);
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

function figurePoints(html) {
  return [...html.matchAll(/<svg [^>]+>([\s\S]*?)<\/svg>/g)].map(([,svg])=>Object.fromEntries(
    [...svg.matchAll(/data-point="(\w′?)" cx="([\d.]+)" cy="([\d.]+)"/g)].map(([,id,x,y])=>[id,[+x,+y]])));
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
  for (const [ordinal,slug,marks,labels,verify,suffix='',scanPages,key] of [
    [17,'hoang-hoa-tham',[1.75,1.75,1,1,1,3,.5],'1a 1b 2a 2b 2c 3 4 5a 5b 6a 6b 6c 7',checkHoangHoaTham],
    [18,'phan-boi-chau',[2.5,1,2,.75,1,2.75],'1a 1b 2 3a 3b 4 5 6a 6b 6c',checkPhanBoiChau,'-1'],
    [19,'dang-tran-con',[2,1.75,1,.75,1,.5,3],'1a 1b 2a 2b 3 4 5a 5b 6 7a 7b 7c',checkDangTranCon],
    [20,'tran-quang-khai',[2,1,2,1,.5,1,2.5],'1a 1b 2 3a 3b 4 5a 5b 6a 6b 7a 7b 7c',checkTranQuangKhai,'-t9-01'],
    [21,'minh-khai',[3,1.5,1.5,1,2.5,.5],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 I.9 I.10 I.11 I.12 13.1 13.2a 13.2b 14.1 14.2 15 16.1 16.2 16.3 17',checkMinhKhai,'-chan'],
    [22,'nguyen-huu-tho',[2,2,1,1,1,3],'1a 1b 2a 2b 3 4 5 6a 6b 6c',checkNguyenHuuTho],
    [23,'chu-van-an-tp-hcm',[2,2,1.5,1,1,2.5],'A.1 A.2 A.3 A.4 A.5 A.6 A.7 A.8 B.1a B.1b B.1c B.2a B.2b B.3 B.4 B.5a B.5b B.5c',checkChuVanAnHCM],
    [24,'le-quy-don',[2,1.25,1.5,1,1,1,2.25],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 II.1a II.1b II.1c II.2a II.2b II.2c II.3 II.4a II.4b II.5a II.5b II.6a II.6b II.6c',checkLeQuyDon],
    [25,'doan-thi-diem',[2,1,2,1,.5,1,2.5],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 II.1a II.1b II.2a II.2b II.2c II.2d II.3a II.3b II.4 II.5 II.6a II.6b II.6c',checkDoanThiDiem],
    [26,'kim-dong',[2,3,1,1,.5,2.5],'1a 1b 2a 2b 2c 3 4a 4b 5 6a 6b 6c',checkKimDong],
    [27,'tran-dai-nghia',[2,1,2,2,3],'1a 1b 2 3 4a 4b 5a 5b 5c',checkTranDaiNghia,'',[1],2],
    [28,'hoang-quoc-viet',[2.5,1.5,.5,.5,1,1,3],'1a 1b 1c 2 3 4 5 6 7a 7b 7c',checkHoangQuocViet],
    [29,'thong-nhat',[3,1,2,1,2,1],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 I.9 I.10 I.11 I.12 II.1a II.1b II.2a II.2b II.2c II.2d II.3 II.4a II.4b II.5',checkThongNhat],
    [30,'dong-giang',[],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 I.9 I.10 I.11 I.12 I.13 I.14 I.15 I.16 I.17 I.18 I.19 I.20 I.21 I.22 I.23 I.24 I.25 I.26 II.1a II.1b II.1c II.1d II.2a II.2b II.2c II.2d III.1 III.2 III.3 III.4 III.5 III.6',checkDongGiang,'-000'],
    [31,'ly-thuong-kiet',[1.5,1.5,1,1.5,1,1.5,2],'I.1 I.2 I.3 I.4 I.5 I.6 I.7a I.7b I.7c I.8a I.8b I.8c II.1a II.1b II.2a II.2b II.3a II.3b II.4a II.4b II.5a II.5b II.5c',checkLyThuongKiet],
    [32,'tay-son',[3,1.5,1.5,1.5,1.5,1],'I.1 I.2 I.3 I.4 I.5a I.5b I.5c I.5d I.6 I.7 I.8 I.9 II.1a II.1b II.1c II.2.1 II.2.2a II.2.2b II.3a II.3b II.4a II.4b II.5a II.5b',checkTaySon],
    [33,'nguyen-van-troi',[3,1,1,1,1,1,1,1],'1.1 1.2 1.3 1.4 1.5 1.6 1.7 1.8 1.9 1.10 1.11 1.12 2.1a 2.1b 2.2 2.3a 2.3b 2.4 2.5 2.6 2.7',checkNguyenVanTroi,'',[8,9],10],
    [34,'vinh-yen',[3,1.5,1.5,.75,.75,2,.5],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 I.9 I.10 I.11 I.12 13a 13b 13c 14a 14b 15.1a 15.1b 15.2 16a 16b 16c 17',checkVinhYen,'-868'],
    [35,'lam-son',[2,2,1,1,1,1,2],'A.1 A.2 A.3 A.4 A.5 A.6 A.7 A.8 B.1a B.1b B.1c B.2a B.2b B.3a B.3b B.4 B.5a B.5b B.6a B.6b B.6c',checkLamSon],
    [36,'thuc-hanh-sai-gon',[2,2.5,1,1,1,2.5],'1a 1b 2a 2b 3 4a 4b 5a 5b 6a 6b 6c',checkThucHanhSaiGon],
    [37,'dang-tan-tai',[3,1,1,1,1,3],'1a 1b 1c 1d 2a 2b 3 4a 4b 5a 5b 6a 6b 6c',checkDangTanTai],
    [38,'tang-nhon-phu-b',[1,1,1,1,1.5,.75,.5,.5,2.75],'1a 1b 1c 1d 2a 2b 3a 3b 4a 4b 5a 5b 5c 6 7 8 9a 9b 9c',checkTangNhonPhuB],
    [39,'nguyen-thi-minh-khai',[3,1.5,1,1,1.5,1,1],'I.1 I.2 I.3 I.4 I.5 I.6 I.7 I.8 I.9 I.10 I.11 I.12 13a 13b 13c 14 15.1a 15.1b 15.2a 15.2b 16 17',checkNguyenThiMinhKhai],
    [40,'chu-van-an-da-nang',[2,1,1.25,1.25,1,2,1.5],'A.1 A.2 A.3 A.4 A.5 A.6 A.7 A.8 A.9a A.9b A.9c A.9d 10a 10b 11a 11b 12 13a 13b 14a 14b',checkChuVanAnDN],
    [41,'do-dang-tuyen',[3,2,1,2.5,1.5],'I.1 I.2 I.3 I.4 I.5 I.6 I.7a I.7b I.7c I.8 I.9 I.10 11a 11b 11c 12a 12b 13a 13b 13c 14a 14b',checkDoDangTuyen],
    [42,'pham-ngoc-thach',[1.25,1.75,2,2,1,2],'1a 1b 2a 2b 3a 3b 4a 4b 5 6a 6b',checkPhamNgocThach],
    [43,'ha-noi-amsterdam',[2,1.5,2,4,.5],'1a 1b 2 3a 3b 3c 4.1 4.2a 4.2b 4.2c 4.2d 5',checkHanoiAmsterdam,'',[1],2],
    [44,'dong-da',[1.5,2.5,2,3.5,.5],'I.1 I.2 I.3 II.1 II.2 II.3 III IV.1 IV.2a IV.2b IV.2c V',checkDongDa],
    [45,'ta-quang-buu',[1.5,2,2,4,.5],'I.1a I.1b I.2 II III.1 III.2 III.3 IV.1 IV.2a IV.2b IV.2c V',checkTaQuangBuu],
    [46,'marie-curie',[2,2,2.5,3,.5],'1a 1b 1c 2a 2b 2c 3.1 3.2 4a 4b 4c 5.1 5.2',checkMarieCurie],
    ...grade9Finals2024,
  ]) {
    const [file,year,,pages,bytes,digest]=[...sources.values()][ordinal-1];
    assert(file.includes(`-${slug}-`) || file.endsWith(`-${slug}.pdf`),`Wrong nationwide source #${ordinal}`);
    const paper=papers.find(p=>p.id===`g9-hk1-${year}-${slug}${suffix}`);
    const prefix=`de/hk1-toan9-${year}/${slug}`;
    const scans=scanPages??Array.from({length:+pages},(_,i)=>i+1);
    assert(scans.every(n=>n>0 && n<=+pages));
    if (key) assert(!scans.includes(key) && key<=+pages);
    assert.deepEqual([...paper.pages],scans.map(n=>`${prefix}-${n}.jpg`));
    assert.equal(paper.files[0].href,`${prefix}.pdf#page=${scans[0]}`);
    assert.equal(paper.solutionPDF,key?`${prefix}.pdf#page=${key}`:null,`${slug}: guide page`);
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
    if (marks.length) assert.equal(totals.reduce((a,b)=>a+b),10);
    else assert(html.includes('Đề không ghi điểm từng phần.') && !html.includes('data-total='),slug);
    const parts=[...html.matchAll(/<section class="exam-task" data-part="([^"]+)">([\s\S]*?)<\/section>/g)];
    assert.deepEqual(parts.map(m=>m[1]),labels.split(' '));
    for (const [,label,part] of parts) {
      assert(part.includes(`<summary>Gợi ý bước đầu · ${label}</summary>`));
      assert(part.includes(`<summary>Xem cách giải · ${label}</summary>`));
      const id=part.match(/href="#\/g\/9\/lesson\/([^"]+)">Ôn bài /)?.[1];
      const target=course.lessons.find(l=>l.id===id);
      assert(target?.body.includes(`href="#/g/9/lesson/${paper.id}"`) && target.body.includes(` · ${label} · `),label);
    }
    assert.equal(html.match(/class="check exam-drill"/g)?.length,3);
    verify(html,site,figurePoints);
    count+=parts.length;
  }
  return count;
}
