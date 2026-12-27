// Grade 9, Chapter IX. The controls change a construction, never a quiz.
const {g9AngleLab,g9CircumLab,g9RotationLab,g9PolygonLab}=(()=>{
  const ink='#294552',teal='#096f70',rust='#a63f1c';
  const center=[170,143];
  const at=(degrees,radius=104)=>[center[0]+radius*Math.sin(degrees*Math.PI/180),center[1]-radius*Math.cos(degrees*Math.PI/180)];
  const label=([x,y],s)=>`<text x="${x}" y="${y+6}" text-anchor="middle">${s}</text>`;
  const circle=([x,y],r,c=ink,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
  const dot=(p,c=ink)=>circle(p,3,c,c);
  const path=(d,c=ink,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const view=(content,readout)=>`<svg viewBox="0 0 340 286" role="img" aria-label="${readout}">${content}</svg>`;
  const length=x=>`${Number.isInteger(x)?'=':'≈'} ${String(Math.round(x*100)/100).replace('.',',')} cm`;

  function angle(turn) {
    const A=at(turn),B=at(240),C=at(120);
    const hit=turn===120?'C':turn===240?'B':'';
    const major=turn>120&&turn<240;
    const arc=hit?null:major?240:120;
    const readout=hit?`A trùng ${hit}. Không xác định được góc BAC vì thiếu một tia.`:
      `A nằm trên cung ${major?'nhỏ':'lớn'}. Cung BC không chứa A có số đo ${arc}°. Góc BAC = ${arc/2}°.`;
    let drawing=circle(center,104)+dot(B)+dot(C)+label(at(240,128),'B')+label(at(120,128),'C');
    if(hit) drawing+=circle(A,8,rust);
    else {
      const curve=major?`M${B}A104 104 0 1 1 ${C}`:`M${C}A104 104 0 0 1 ${B}`;
      drawing+=path(curve,teal,6)+path(`M${B}L${A} ${C}`,rust,3)+dot(A,rust)+label(at(turn,128),'A');
    }
    return {svg:view(drawing,readout),readout,A,B,C,arc};
  }

  // Triangle ABC (right at A) and rectangle ABCD are fitted to the same
  // circumcircle. In the first picture BC is the hypotenuse; in the second
  // AC and BD are the two diagonals. The scale changes, not the printed data.
  function circum(h,rectangle) {
    const w=8,R=Math.hypot(w,h)/2,scale=104/R;
    const x=w*scale/2,y=h*scale/2;
    const A=[170-x,143+y],B=[170-x,143-y],C=[170+x,143+(rectangle?-y:y)],D=[170+x,143+y];
    const r=(w+h-2*R)/2,I=[A[0]+r*scale,A[1]-r*scale];
    let drawing=circle(center,104,teal)+label([A[0]-13,A[1]+13],'A')+label([B[0]-13,B[1]-11],'B')
      +label([C[0]+13,C[1]+(rectangle?-11:13)],'C')+path(`M${A}v-11h11v11`);
    let readout=`AB = ${h} cm. `;
    if(rectangle) {
      drawing+=path(`M${A}L${B} ${C} ${D}Z`)+path(`M${A}L${C} M${B}L${D}`,teal)+label([D[0]+13,D[1]+13],'D');
      readout+=`${w===h?'Hình vuông. ':''}AC = BD ${length(2*R)}. OA = OB = OC = OD ${length(R)}.`;
    } else {
      drawing+=path(`M${A}L${B} ${C}Z`)+circle(I,r*scale,rust)+dot(I,rust)
        +path(`M${I}V${A[1]} M${I}H${A[0]}`,rust)+label([I[0]-12,I[1]+15],'I');
      readout+=`BC ${length(2*R)}. Bán kính ngoại tiếp R ${length(R)}. Bán kính nội tiếp r ${length(r)}.`;
    }
    drawing+=dot(center,teal)+label(rectangle?[170,118]:[181,124],'O');
    return {svg:view(drawing,readout),readout,R,r:rectangle?null:r,A,B,C,D,I};
  }

  function rotation(n,degrees,reverse) {
    const name=i=>'ABCDEFGHIJKL'[i];
    const turn=reverse?-degrees:degrees;
    const original=Array.from({length:n},(_,i)=>at(i*360/n));
    const moved=Array.from({length:n},(_,i)=>at(i*360/n+turn));
    const aligned=(n*degrees)%360===0;
    const target=aligned?(n+turn*n/360)%n:null;
    const readout=`Quay ${reverse?'ngược':'thuận'} chiều kim đồng hồ ${degrees}°. `+
      (aligned?`Hình trùng khít. A đến vị trí ${name(target)}.`:'Hình chưa trùng khít: ảnh của A không ở vị trí đỉnh cũ.')+
      ` Một bước giữa hai đỉnh là ${360/n}°.`;
    const [x,y]=moved[0];
    const drawing=`<polygon points="${original.join(' ')}" stroke="${teal}" fill="#e2f4ef" stroke-width="4"/>
      <polygon points="${moved.join(' ')}" stroke="${rust}" fill="none" stroke-width="3" stroke-dasharray="9 5"/>`
      +original.map((p,i)=>dot(p,teal)+label(at(i*360/n,128),name(i))).join('')
      +path(`M${center}L${original[0]}`,teal)+path(`M${center}L${moved[0]}`,rust)+dot(center)+label([x<170?187:153,160],'O')
      +`<rect x="${x-6}" y="${y-6}" width="12" height="12" fill="#ffdf62" stroke="${rust}" stroke-width="2"/>`;
    return {svg:view(drawing,readout),readout,aligned,target,original,moved};
  }

  function lab(n) {
    const slider=(label,min,max,step,x)=>`<label>${label}: <span>${x}</span>
      <input type="range" min="${min}" max="${max}" step="${step}" value="${x}"></label>`;
    let sample,controls;
    if(n===27) {
      sample=angle(0);
      controls=slider('Vị trí A tính từ đỉnh trên cùng (độ)',0,360,15,0);
    } else if(n===30) {
      sample=rotation(6,30,false);
      const options=[3,4,5,6,8,10,12].map(i=>`<option${i===6?' selected':''}>${i}</option>`).join('');
      controls=`<label>Số cạnh <select>${options}</select></label>`+slider('Góc quay (độ)',0,360,1,30)
        +'<label><input type="checkbox"> Ngược chiều kim đồng hồ</label><button class="btn" type="button" data-turn>Đến góc trùng khít tiếp theo</button>';
    } else {
      sample=circum(6,n===29);
      controls=slider('Cạnh AB (cm)',3,12,1,6);
    }
    return `<div class="study-lab" data-g9-poly="${n}">${controls}<div class="exam-diagram">${sample.svg}</div>
      <output aria-live="polite">${sample.readout}</output></div>`;
  }
  function update(lab,next=false) {
    const n=Number(lab.dataset.g9Poly),slider=lab.querySelector('input[type="range"]');
    let x=slider.valueAsNumber,model;
    if(n===27) model=angle(x);
    else if(n===30) {
      const count=Number(lab.querySelector('select').value),step=360/count;
      if(next) {
        x=x===360?step:(Math.floor(x/step)+1)*step;
        slider.value=x;
      }
      model=rotation(count,x,lab.querySelector('input[type="checkbox"]').checked);
    } else model=circum(x,n===29);
    lab.querySelector('label span').textContent=x;
    lab.querySelector('.exam-diagram').innerHTML=model.svg;
    lab.querySelector('output').textContent=model.readout;
  }
  document.addEventListener('input',event=>{
    const lab=event.target.closest?.('[data-g9-poly]');
    if(lab) update(lab);
  });
  document.addEventListener('click',event=>{
    if(event.target.matches?.('[data-g9-poly] [data-turn]')) update(event.target.closest('[data-g9-poly]'),true);
  });
  return {g9AngleLab:angle,g9CircumLab:circum,g9RotationLab:rotation,g9PolygonLab:lab};
})();
