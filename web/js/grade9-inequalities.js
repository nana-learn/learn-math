// Chapter II. Draw only from the parameters; no answer key or quiz state
// participates in a change of the graph or of the endpoint convention.
const {g9EquationModel,g9OrderModel,g9BoundModel,g9InequalityLab}=(()=>{
  const ink='#334d5b',teal='#096f70',rust='#aa431a',grey='#b9cbd1';
  const fmt=v=>String(v).replace('.',',').replace('-','−');
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c=ink,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const dot=(x,y,c,hollow=false)=>`<circle cx="${x}" cy="${y}" r="6" stroke="${c}" stroke-width="3" fill="${hollow?'white':c}"/>`;
  const svg=(h,content,label)=>`<svg viewBox="0 0 340 ${h}" role="img" aria-label="${label}">${content}</svg>`;
  const axis=y=>path(`M16 ${y}H321l-9 -5m9 5l-9 5`,ink);

  function equation(m) {
    const x=m-1,valid=x!==2;
    const X=144+25*x,Y=184-20*m;
    const readout=valid?`m = ${fmt(m)}. Ứng viên x = ${fmt(x)} có mẫu ${fmt(x-2)} khác 0. Nhận nghiệm x = ${fmt(x)}.`:
      'm = 3. Ứng viên x = 2 làm mẫu bằng 0. Đường ngang đi qua điểm bị loại, phương trình vô nghiệm.';
    const drawing=text(71,24,`y = ${fmt(m)}`)+axis(184)+path('M144 254V35l-5 9m5 -9l5 9')
      +text(328,205,'x')+text(161,29,'y')+text(160,206,'O')
      +path('M44 244L294 44',teal,3)+path(`M27 ${Y}H312`,rust,3)
      +'<path d="M144 124H194V184" stroke="#627787" fill="none" stroke-dasharray="4 3"/>'
      +text(195,207,'2')+text(128,116,'3')+dot(194,124,rust,true)+(valid?dot(X,Y,teal):'');
    return {svg:svg(271,drawing,readout),readout,root:valid?x:null};
  }

  function order(k) {
    const a=-2*k,b=5*k;
    const X=v=>170+9*v;
    const relation=k<0?'lớn hơn':k===0?'bằng':'nhỏ hơn';
    const readout=`k = ${fmt(k)}. Sau khi nhân, ${fmt(a)} ${relation} ${fmt(b)}. `+
      (k===0?'Cả hai về 0, mất dấu bất đẳng thức nghiêm ngặt.':k<0?'Hai điểm đổi thứ tự.':'Hai điểm giữ thứ tự.');
    const pair=(y,left,right)=>dot(X(left),y,teal)+`<rect x="${X(right)-5}" y="${y-5}" width="10" height="10" fill="${rust}" stroke="white"/>`;
    const drawing=axis(52)+axis(163)+path('M170 42V172',grey,1.5)
      +path(`M${X(-2)} 52L${X(a)} 163`,teal)+path(`M${X(5)} 52L${X(b)} 163`,rust)
      +pair(52,-2,5)+text(X(-2),30,'−2')+text(X(5),30,'5')+pair(163,a,b)
      +(k===0?text(170,195,'0'):text(X(a),195,fmt(a))+text(X(b),195,fmt(b)));
    return {svg:svg(213,drawing,readout),readout,a,b};
  }

  function bound(x,strict) {
    const value=5-2*x,ok=strict?value>1:value>=1;
    const X=v=>30+40*(v+2);
    const readout=`x = ${fmt(x)}. Vế trái bằng ${fmt(value)}. ${ok?'Thỏa':'Không thỏa'} bất phương trình. `+
      (strict?'Miền nghiệm: x nhỏ hơn 2.':'Miền nghiệm: x nhỏ hơn hoặc bằng 2.');
    const ticks=Array.from({length:8},(_,i)=>path(`M${X(i-2)} 99v12`)+text(X(i-2),139,fmt(i-2))).join('');
    const drawing=text(170,27,`5 − 2x ${strict?'>':'≥'} 1`)+axis(105)+ticks+path('M190 105H12l10 -6m-10 6l10 6',teal,5)
      +dot(X(2),105,teal,strict)+path(`M${X(x)} 70v20l-5 -7m5 7l5 -7`,rust,3)+text(X(x),61,fmt(x));
    return {svg:svg(157,drawing,readout),readout,value,ok};
  }

  const models={4:equation,5:order,6:bound};
  function lab(n) {
    const [name,min,max,step,initial]={4:['Vế phải m',-3,7,1,3],5:['Hệ số nhân k',-3,3,.5,-1],6:['Giá trị thử x',-2,5,.5,2]}[n];
    const {svg,readout}=models[n](initial,false);
    return `<div class="study-lab" data-g9-order="${n}">
      <label>${name}: <span>${fmt(initial)}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${initial}"></label>
      ${n===6?'<label><input type="checkbox"> Dùng dấu > thay cho ≥</label>':''}
      <div class="exam-diagram">${svg}</div><output aria-live="polite">${readout}</output></div>`;
  }
  document.addEventListener('input',event=>{
    const lab=event.target.closest?.('[data-g9-order]');
    if(!lab) return;
    const x=lab.querySelector('input[type="range"]').valueAsNumber;
    const model=models[lab.dataset.g9Order](x,lab.querySelector('input[type="checkbox"]')?.checked);
    lab.querySelector('label span').textContent=fmt(x);
    lab.querySelector('.exam-diagram').innerHTML=model.svg;
    lab.querySelector('output').textContent=model.readout;
  });
  return {g9EquationModel:equation,g9OrderModel:order,g9BoundModel:bound,g9InequalityLab:lab};
})();
