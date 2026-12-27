// The common midpoint O is fixed. Endpoints B and D are always opposite,
// so moving a slider cannot break the parallelogram hypothesis.
const {g8Figure, g8Diagonals} = (() => {
  const blue='#62d5ef', green='#a4dc8e', gold='#ffca75', ink='#eee';
  const path=(d,c=ink,fill='none',dashed=false)=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}" fill-opacity=".19"${dashed?' stroke-dasharray="6 4"':''}/>`;
  const text=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
  const labels=(...rows)=>rows.map(row=>text(...row)).join('');
  const centre=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${ink}"/>`;
  function figure(n,height,caption,parts) {
    return `<figure class="figure" data-animation="g8-b${n}">
      <svg viewBox="0 0 320 ${height}" role="img" font-size="15" aria-label="${caption}">
        ${parts.map((part,i)=>`<g class="g8s${i+1}">${part}</g>`).join('')}
      </svg><figcaption>${caption}</figcaption></figure>`;
  }
  const figures={
    9:figure(9,201,'Kẻ AC. Mỗi góc tại A và C được tách thành hai phần, không mất góc nào.',[
      path('M53 62L217 28 273 132 82 158Z')+labels([40,59,'A'],[223,21,'B'],[286,140,'C'],[76,177,'D']),
      path('M53 62L217 28 273 132Z',blue,blue)+text(177,70,'180°',blue),
      path('M53 62L273 132 82 158Z',gold,gold)+text(139,130,'180°',gold)+text(176,189,'180° + 180° = 360°',green),
    ]),
    10:figure(10,203,'Gấp theo đường nét đứt: A trùng B, D trùng C. Hai đường chéo cũng chồng khít.',[
      path('M104 39H216L278 144H42Z')+labels([94,31,'A'],[226,31,'B'],[293,151,'C'],[27,151,'D']),
      path('M160 12V162',ink,'none',true)+path('M68 144A26 26 0 0 0 55.22 121.61 M252 144A26 26 0 0 1 264.78 121.61',green),
      path('M104 39L278 144',blue)+path('M216 39L42 144',gold)+text(160,188,'AD = BC    ·    AC = BD',green),
    ]),
    11:figure(11,201,'Hai đường chéo cắt nhau ở O. Dấu một vạch và hai vạch chỉ hai cặp đoạn bằng nhau khác nhau.',[
      path('M101 35H281L219 147H39Z')+labels([93,26,'A'],[288,27,'B'],[228,161,'C'],[27,161,'D']),
      path('M101 35L219 147 M126 67l8 -8 M186 123l8 -8',blue)+text(88,186,'OA = OC',blue),
      path('M281 35L39 147 M216 59l5 11 M221 57l5 11 M94 115l5 11 M99 113l5 11',gold)+centre(160,91)+labels([159,74,'O'],[232,186,'OB = OD',gold]),
    ]),
  };
  function diagonals(length,angle) {
    const radians=angle*Math.PI/180;
    // 12 SVG units per cm. Leave room for vertex labels at both extremes.
    const dx=6*length*Math.cos(radians), dy=6*length*Math.sin(radians);
    const B=[160+dx,124-dy], D=[160-dx,124+dy];
    const equal=length===12, right=angle===90;
    const shape=equal && right?'hình vuông':equal?'hình chữ nhật':right?'hình thoi':'hình bình hành';
    const parts=[
      path('M88 124H232',blue)+labels([73,129,'A',blue],[247,129,'C',blue])+path('M124 118v12 M196 118v12',blue),
      path(`M${B}L${D}`,gold)+labels([B[0],B[1]-10,'B',gold],[D[0],D[1]+19,'D',gold])+centre(160,124)
        +text(160+(angle<90?13:-13),140,'O')+(right?path('M160 113H171V124',green):''),
      path(`M88 124L${B} 232 124 ${D}Z`,green,green)+text(160,262,`AC = 12 cm   ·   BD = ${length} cm`),
    ];
    const readout=`BD = ${length} cm, góc BOC = ${angle}°. Hai đường chéo ${equal?'bằng nhau':'khác độ dài'} và ${right?'vuông góc':'không vuông góc'}. Tên cụ thể nhất: ${shape}.`;
    return {parts,readout};
  }
  const controls={
    40:[12,65,'O chia đôi cả hai đường chéo bằng nhau. Thử thay đổi góc giữa các tia OB và OC.'],
    41:[8,90,'O chia đôi cả hai đường chéo vuông góc. Thử thay đổi độ dài BD.'],
    42:[9,70,'Tìm cách biến hình bình hành thành hình vuông. O luôn là trung điểm của cả AC và BD.'],
  };
  for (const [id,[length,angle,caption]] of Object.entries(controls)) {
    const state=diagonals(length,angle);
    figures[id]=figure(id,276,caption,state.parts)+`<div class="study-lab" data-g8-diagonals>
      ${id==='40'?'':`<label>Độ dài BD (cm)<input type="range" name="length" min="6" max="16" step="1" value="${length}"></label>`}
      ${id==='41'?'':`<label>Góc BOC (độ)<input type="range" name="angle" min="45" max="135" step="5" value="${angle}"></label>`}
      <output aria-live="polite">${state.readout}</output></div>`;
  }
  document.addEventListener('input',event=>{
    const lab=event.target.closest?.('[data-g8-diagonals]');
    if (!lab) return;
    const length=lab.querySelector('[name=length]')?.valueAsNumber ?? 12;
    const angle=lab.querySelector('[name=angle]')?.valueAsNumber ?? 90;
    const state=diagonals(length,angle);
    const diagram=lab.previousElementSibling;
    const animation=AnimationManager.animations[diagram.dataset.animation];
    if (animation && animation.currentStep<animation.steps.length) animation.goToStep(animation.steps.length);
    diagram.querySelector('.g8s2').innerHTML=state.parts[1];
    diagram.querySelector('.g8s3').innerHTML=state.parts[2];
    lab.querySelector('output').textContent=state.readout;
  });
  return {g8Figure:n=>figures[n],g8Diagonals:diagonals};
})();
