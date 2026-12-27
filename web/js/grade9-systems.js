// Chapter I: separate a real solution from a feasible purchase, then see
// what changes when the second equation is no longer independent.
function g9Fruit(x) {
  const y=(90-15*x)/20, whole=Number.isInteger(y), fits=x+y===5;
  const number=v=>String(v).replace('.',',');
  const verdict=!whole?'Cần một phần quả cam nên không thể mua theo quả nguyên.':fits?'Đủ 5 quả nguyên.':'Đúng 90 nghìn nhưng không đúng 5 quả.';
  const readout=`${x} quýt, ${number(y)} cam. Tổng ${number(x+y)} quả. ${verdict}`;
  function row(amount,cy,color) {
    return Array.from({length:6},(_,i)=>{
      const cx=35+50*i,part=amount-i;
      const slice=part>0&&part<1?`<path d="M${cx} ${cy}v-18A18 18 0 ${part>.5?1:0} 1 ${cx+18*Math.sin(2*Math.PI*part)} ${cy-18*Math.cos(2*Math.PI*part)}Z" fill="${color}"/>`:'';
      return `<circle cx="${cx}" cy="${cy}" r="18" stroke="${part>0?color:'#c6d6dc'}" stroke-width="2" fill="${part>=1?color:'white'}"/>${slice}`;
    }).join('');
  }
  const svg=`<svg viewBox="0 0 320 198" role="img" aria-label="${readout}" text-anchor="middle">
    <text x="160" y="26">Quýt: ${x} × 15 = ${15*x}</text>${row(x,56,'#147170')}
    <text x="160" y="105">Cam: ${number(y)} × 20 = ${20*y}</text>${row(y,135,'#ba5817')}
    <text x="160" y="185">${15*x} + ${20*y} = 90 nghìn đồng</text></svg>`;
  return {x,y,whole,fits,readout,svg};
}

function g9Lines(k,b) {
  // Clip y=b−kx to the same window for every setting. At k=0 the
  // horizontal line already fits; no slope division is needed.
  const X=x=>160+34*x,Y=y=>266-34*y;
  const number=v=>String(v).replace('.',',').replace('-','−');
  const point=(x,y)=>`${X(x)},${Y(y)}`;
  const grid=Array.from({length:7},(_,i)=>`<path d="M${X(i-3)} 11V283M41 ${Y(i+1)}H279" stroke="#d7dee2"/>
    <text x="${X(i-3)}" y="306">${number(i-3)}</text><text x="23" y="${Y(i+1)+6}">${i+1}</text>`).join('');
  const edges=k===0?[-3.5,3.5]:[(b-7.5)/k,(b+.5)/k];
  const left=Math.max(-3.5,Math.min(...edges)),right=Math.min(3.5,Math.max(...edges));
  const equation=k===0?`y = ${b}`:`${k===1?'':k===-1?'−':k}x + y = ${b}`;
  const count=k!==1?1:b===4?Infinity:0;
  let marker='',solution=null,reason;
  if(count===1) {
    const x=(b-4)/(k-1),y=4-x;
    solution=[x,y];
    marker=`<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#ffdf62" stroke="#183541" stroke-width="2"/>`;
    reason=`${number(k-1)} × x = ${number(b-4)}. Hai đường cắt nhau: một nghiệm (${number(x)}; ${number(y)}).`;
  } else {
    reason=count===0?`0 = ${number(b-4)}, vô lí. Hai đường song song: hệ vô nghiệm.`:
      '0 = 0. Hai đường trùng nhau: vô số nghiệm (t; 4 − t) với t tùy ý.';
  }
  const readout=`Nét đứt: ${equation}. Lấy dòng thứ hai trừ dòng thứ nhất: ${reason}`;
  const svg=`<svg viewBox="0 0 320 319" role="img" aria-label="Nét liền: x + y = 4. ${readout}" text-anchor="middle">
    ${grid}<path d="M41 266H287l-7 -4m7 4l-7 4M160 283V8l-4 7m4 -7l4 7" stroke="#405965" stroke-width="2" fill="none"/>
    <text x="303" y="272">x</text><text x="178" y="20">y</text>
    <path d="M${point(-3.5,7.5)}L${point(3.5,.5)}" stroke="#096f70" stroke-width="4"/>
    <path d="M${point(left,b-k*left)}L${point(right,b-k*right)}" stroke="#a63f1c" stroke-width="4" stroke-dasharray="11 7"/>
    ${marker}</svg>`;
  return {solution,count,equation,readout,svg};
}

function g9SystemsLab(kind) {
  const fruit=kind==='fruit';
  const {svg,readout}=fruit?g9Fruit(1):g9Lines(2,5);
  const range=(name,label,min,max,value)=>`<label>${label}: <span>${value}</span>
    <input type="range" name="${name}" min="${min}" max="${max}" value="${value}"></label>`;
  const controls=fruit?range('x','Số quýt x',0,6,1):range('k','Hệ số k',-1,3,2)+range('b','Vế phải b',2,6,5);
  return `<div class="study-lab" data-systems="${kind}">${controls}<div class="exam-diagram">${svg}</div>
    <output aria-live="polite">${readout}</output></div>`;
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('[data-systems] input[type="range"]')) return;
  const lab=slider.closest('[data-systems]');
  const get=name=>lab.querySelector(`input[name="${name}"]`).valueAsNumber;
  const {svg,readout}=lab.dataset.systems==='fruit'?g9Fruit(get('x')):g9Lines(get('k'),get('b'));
  slider.closest('label').querySelector('span').textContent=slider.value;
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});
