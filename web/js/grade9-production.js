// Both production papers charge a one-off fee per machine and one hourly
// rate for the entire workshop. All values are in đồng; round only to display.
const G9_ORDERS={
  bakery:{units:8000,rate:30,perMachine:200000,perHour:2*96000},
  tennis:{units:9000,rate:40,perMachine:180000,perHour:320000},
};

function g9Production(order,n) {
  const {units,rate,perMachine,perHour}=G9_ORDERS[order];
  const setup=perMachine*n,supervision=units*perHour/(rate*n);
  // Each paper is designed so that the two costs balance at an integer n.
  const best=Math.sqrt(units*perHour/(rate*perMachine));
  const minimum=2*best*perMachine;
  const money=v=>Math.round(v).toLocaleString('vi-VN');
  const readout=`${n} máy. Thiết lập ${money(setup)} đồng, giám sát ${money(supervision)} đồng. Tổng ${money(setup+supervision)} đồng. ${n===best?'Đạt mức nhỏ nhất.':`Cao hơn mức nhỏ nhất ${money(setup+supervision-minimum)} đồng.`}`;
  return {setup,supervision,best,readout};
}

function g9ProductionLab(order) {
  const {best}=g9Production(order,1);
  return `<div class="study-lab"><label>Thử số máy từ 1 đến 40<input type="range" min="1" max="40" value="${best}" data-production="${order}"></label>
    <output aria-live="polite">${g9Production(order,best).readout}</output>
    <small>Tiền trên thanh trượt làm tròn đến đồng. Công thức bình phương chứng minh kết quả cho mọi số máy nguyên dương.</small></div>`;
}

document.addEventListener('input',event=>{
  const input=event.target;
  if(!input.matches?.('input[data-production]')) return;
  input.closest('.study-lab').querySelector('output').textContent=g9Production(input.dataset.production,input.valueAsNumber).readout;
});
