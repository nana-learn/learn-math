// Chapter X. Keep a fixed drawing scale when a height or a cutting plane
// moves. Compute lengths and areas from the model, not the rounded labels.
const {g9Cone,g9Slice,g9SolidLab}=(()=>{
  const teal='#096f70',rust='#a63f1c',ink='#334d5b',shade='#c7ebe6';
  const number=x=>String(Math.round(x*100)/100).replace('.',',');
  const value=x=>`${Math.abs(Math.round(x*100)/100-x)<1e-10?'=':'≈'} ${number(x)}`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c=ink,w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round"/>`;
  const circle=(x,y,r,c,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="2.5" fill="${fill}"/>`;
  const svg=(drawing,label)=>`<svg viewBox="0 0 360 244" role="img" aria-label="${label}">${drawing}</svg>`;

  function cone(h) {
    const r=3,l=Math.hypot(h,r),angle=360*r/l;
    const scale=12,top=148-scale*h,L=scale*l;
    const half=angle*Math.PI/360;
    const dx=L*Math.sin(half),y=125-L*Math.cos(half);
    const side=text(86,28,'Hình nón')+path(`M50 148L86 ${top}L122 148`,teal,2.5,shade)
      +`<ellipse cx="86" cy="148" rx="36" ry="6" fill="#fff" stroke="${teal}" stroke-width="2"/>`
      +path(`M86 ${top}V148H122`)+path(`M86 ${top}L122 148`,rust,3)
      +text(60,186,'r = 3')+text(119,186,`h = ${number(h)}`)+text(86,222,`l ${value(l)} cm`);
    // The full base circumference becomes the curved edge, even for reflex sectors.
    const net=text(260,28,'Trải phẳng')
      +path(`M260 125L${260-dx} ${y}A${L} ${L} 0 ${angle>180?1:0} 1 ${260+dx} ${y}Z`,teal,2.5,shade)
      +path(`M260 125L${260+dx} ${y}`,rust,3)+circle(260,125,2.5,ink,ink)
      +text(260,222,`Góc ${value(angle)}°`);
    const readout=`h = ${number(h)} cm. Đường sinh l ${value(l)} cm. Góc quạt ${value(angle)}°. Diện tích xung quanh ${value(Math.PI*r*l)} cm². Thể tích = ${number(3*h)}π cm³.`;
    return {svg:svg(side+net,readout),readout,l,angle};
  }

  function slice(d,surface) {
    const scale=13, R=5, cy=125, y=cy-scale*d;
    const r2=(2500-Math.round(d*10)**2)/100;
    const r=r2<0?null:Math.sqrt(r2);
    const label=surface?'Mặt cầu':'Hình cầu';
    const view=text(90,27,'Nhìn ngang')+circle(90,cy,scale*R,ink,surface?'none':'#eef7fa')
      +`<path d="M8 ${y}H172" stroke="${rust}" stroke-width="2" stroke-dasharray="5 3"/>`
      +path(`M90 ${cy}V${y}`,ink)+circle(90,cy,2.5,ink,ink)+text(78,146,'O')+text(90,224,`d = ${number(d)} cm`);
    let drawing='',detail='',type='';
    if(r===null) {
      type='Không giao';
      detail='Mặt phẳng ở ngoài, không có điểm chung.';
    } else if(r===0) {
      type='Một điểm';
      detail='Mặt phẳng chỉ tiếp xúc tại một điểm, không tạo thành đường tròn.';
      drawing=circle(90,y,4,rust,rust)+circle(270,cy,4,rust,rust);
    } else {
      type=surface?'Đường tròn':'Hình tròn';
      const dx=scale*r;
      drawing=(surface?'':path(`M${90-dx} ${y}H${90+dx}`,teal,4))
        +circle(90-dx,y,3,rust,rust)+circle(90+dx,y,3,rust,rust)
        +circle(270,cy,dx,surface?rust:teal,surface?'none':shade);
      detail=`${type} có bán kính r ${value(r)} cm. ${surface?'Chỉ có đường biên.':`Diện tích = ${number(r2)}π cm².`}`;
    }
    const readout=`${label}, d = ${number(d)} cm. ${detail}`;
    return {svg:svg(view+text(270,27,'Phần chung')+drawing+text(270,224,type),readout),readout,r,type};
  }

  function lab(n) {
    const cut=n===32;
    const {svg,readout}=cut?slice(3,false):cone(4);
    const label=cut?'Khoảng cách d từ tâm đến mặt phẳng (cm)':'Chiều cao h của nón (cm)';
    return `<div class="study-lab" data-g9-solid="${n}"><label>${label}
      <input type="range" min="${cut?0:1}" max="6" step="${cut?0.1:0.25}" value="${cut?3:4}"></label>
      ${cut?'<label><input type="checkbox"> Chỉ xét mặt cầu (lớp vỏ)</label>':''}
      <div class="exam-diagram">${svg}</div><output aria-live="polite">${readout}</output></div>`;
  }
  document.addEventListener('input',event=>{
    const control=event.target;
    if(!control.matches?.('[data-g9-solid] input')) return;
    const lab=control.closest('[data-g9-solid]');
    const x=lab.querySelector('input[type="range"]').valueAsNumber;
    const result=lab.dataset.g9Solid==='32'?slice(x,lab.querySelector('input[type="checkbox"]').checked):cone(x);
    lab.querySelector('.exam-diagram').innerHTML=result.svg;
    lab.querySelector('output').textContent=result.readout;
  });
  return {g9Cone:cone,g9Slice:slice,g9SolidLab:lab};
})();
