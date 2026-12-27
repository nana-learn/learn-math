// Ten ticks per hour: the distances stay integral for these example speeds.
const G9_JOURNEYS={
  lesson3:{from:'Bến A',to:'Bến B',km:230,coach:50,truck:40,start:6,delay:1,hours:3},
  lyThuongKiet:{from:'Hà Nội',to:'Quảng Bình',km:500,coach:60,truck:50,start:7,delay:1,hours:5},
};

function g9Journey(id,tick) {
  const {from,to,km,coach,truck,start,delay,hours}=G9_JOURNEYS[id];
  const time=`${start+Math.floor(tick/10)}:${String((tick%10)*6).padStart(2,'0')}`;
  const second=Math.max(0,tick-delay*10);
  const a=coach*tick/10,b=truck*second/10,remaining=km-a-b;
  const status=tick<delay*10?'Xe tải chưa xuất phát. ':tick===delay*10?'Xe tải vừa xuất phát. ':'';
  const readout=`${time} · Xe khách đi ${a} km, xe tải đi ${b} km. ${status}${remaining?`Còn cách nhau ${remaining} km.`:'Hai xe gặp nhau.'}`;
  const x=22+276*a/km,y=22+276*(km-b)/km;
  const at=t=>82+214*t/(10*hours);
  const teal='#096f70',rust='#9b451c';
  const row=(name,offset,cy,color)=>`<text x="8" y="${cy+6}" text-anchor="start">${name}</text>
    <path d="M${at(offset)} ${cy}H296" stroke="#d7dee2" stroke-width="9"/>
    <path d="M${at(offset)} ${cy}H${at(Math.max(offset,tick))}" stroke="${color}" stroke-width="9"/>`;
  const clocks=Array.from({length:hours+1},(_,i)=>`<text x="${at(10*i)}" y="128">${start+i}h</text>`).join('');
  const svg=`<svg viewBox="0 0 320 226" role="img" aria-label="${readout}" text-anchor="middle">
    <text x="9" y="27" text-anchor="start">${from}</text><text x="311" y="27" text-anchor="end">${to}</text>
    <path d="M22 56H298" stroke="#adbfc6" stroke-width="3"/>
    <path d="M22 56H${x}" stroke="${teal}" stroke-width="5"/><path d="M298 56H${y}" stroke="${rust}" stroke-width="5"/>
    <circle cx="${x}" cy="56" r="10" stroke="${teal}" stroke-width="3" fill="white"/>
    <rect x="${y-5}" y="51" width="10" height="10" fill="${rust}"/>
    <text x="160" y="94">${km} km</text>${clocks}
    ${row('Khách',0,157,teal)}${row('Tải',delay*10,196,rust)}
    <path d="M${at(tick)} 136V211" stroke="#334d5b" stroke-width="2" stroke-dasharray="5 3"/>
  </svg>`;
  return {time,readout,svg};
}

function g9JourneyLab(id) {
  const {delay,hours}=G9_JOURNEYS[id];
  const {time,svg,readout}=g9Journey(id,10*delay);
  return `<div class="study-lab"><label>Đổi giờ quan sát (mỗi bước 6 phút)
    <input type="range" min="0" max="${hours*10}" value="${delay*10}" aria-valuetext="${time}" data-journey="${id}"></label>
    <div class="exam-diagram">${svg}</div><output aria-live="polite">${readout}</output>
    <small>Trên: vị trí xe khách (tròn) và xe tải (vuông). Dưới: thời gian đã đi của từng xe.</small></div>`;
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if (!slider.matches?.('input[data-journey]')) return;
  const lab=slider.closest('.study-lab');
  const {time,svg,readout}=g9Journey(slider.dataset.journey,slider.valueAsNumber);
  slider.setAttribute('aria-valuetext',time);
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});
