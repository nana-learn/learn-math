// Nationwide #42. The 10 cm and 22 cm arrows both start at the pivot.
function g9PaperFan(angle,both) {
  const half=angle*Math.PI/360;
  const end=(side,r)=>[160+side*r*Math.sin(half),172-r*Math.cos(half)];
  const p={O:[160,172],A:end(-1,132),B:end(1,132),M:end(-1,60),N:end(1,60)};
  const labels={O:[160,195],A:[p.A[0]-13,p.A[1]-4],B:[p.B[0]+13,p.B[1]-4]};
  const drawing=`<path class="guide" d="M${p.M}L${p.O} ${p.N}"/>
    <path d="M${p.A}A132 132 0 0 1 ${p.B}L${p.N}A60 60 0 0 0 ${p.M}Z" fill="#c7ebe6" stroke="#096f70" stroke-width="2"/>
    <path d="M${p.O}L${p.M} M${p.O}L${p.B}" stroke="#a63f1c" stroke-width="2"/>
    <text x="160" y="26" text-anchor="middle">${angle}°</text>`;
  const html=g9PaperFigure(210,'Miền tô màu là giấy của một mặt quạt. Từ chốt O đến mép trong là 10 cm, đến mép ngoài là 22 cm.',p,labels,drawing);
  const area=(both?2:1)*angle/360*Math.PI*(22**2-10**2);
  const readout=`Góc ${angle}°, ${both?'hai mặt':'một mặt'}: khoảng ${area.toFixed(2).replace('.',',')} cm². Đến hàng đơn vị: ${Math.round(area)} cm².`;
  return {html,area,readout};
}

document.addEventListener('input',event=>{
  const lab=event.target.closest?.('[data-g9-fan]');
  if(!lab) return;
  const {html,readout}=g9PaperFan(lab.querySelector('input[type="range"]').valueAsNumber,lab.querySelector('input[type="checkbox"]').checked);
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_PHAM_NGOC_THACH = (()=>{
  const r=String.raw;
  const tan=a=>Math.tan(a*Math.PI/180);
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none"/>`;
  function triangle() {
    const y=182-200*tan(35);
    return g9PaperFigure(223,'AC là cạnh kề của góc 35°. Cần tìm cạnh huyền AE và cạnh đối CE.',
      {A:[53,182],C:[253,182],E:[253,y]},{A:[39,196],C:[267,196],E:[262,y-13]},
      path(`M53 182H253V${y}Z M241 182v-12h12`)+text(154,204,'13 cm')+text(101,169,'35°'));
  }
  function lighthouse() {
    const h=256*tan(16),x=282-h/tan(44);
    return g9PaperFigure(176,'M và N cùng phía chân tháp H. N nhìn đỉnh K dưới góc lớn hơn nên N nằm giữa M và H.',
      {M:[26,121],N:[x,121],H:[282,121],K:[282,121-h]},
      {M:[17,143],N:[x,143],H:[293,141],K:[288,33]},
      path(`M26 121H282V${121-h}Z M271 121v-11h11`)+path(`M${x} 121L282 ${121-h}`,'#096f70')
      +text(105,114,'16°')+text(238,111,'44°')+text(116,146,'320 m')+text(301,91,'h'));
  }
  function chord(step) {
    const A=[65,59],B=[265,209],C=[65,209],O=[165,209];
    // Orthogonal projections from C onto AO and AB. Reflect C in E for D.
    const foot=([x,y])=>{
      const ratio=(C[1]-A[1])**2/((x-A[0])**2+(y-A[1])**2);
      return [A[0]+ratio*(x-A[0]),A[1]+ratio*(y-A[1])];
    };
    const E=foot(O),F=foot(B),D=E.map((v,i)=>2*v-C[i]);
    const p={A,B,C,O,D,E,F};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    const labels={A:[50,52],O:[165,229],C:[50,220]};
    let drawing='<circle class="edge" cx="165" cy="209" r="100"/>'+path(line('ACB')+' '+line('AO')+' M65 196h13v13');
    if(step!=='tangent') {
      Object.assign(labels,{B:[280,220],F:[146,99]});
      drawing+=path(line('AB'))+path(line('CF'),'#096f70');
    }
    if(step!=='product') {
      Object.assign(labels,{D:[216,108]});
      drawing+=path(line('OD'))+path(line('CD'),'#096f70');
    }
    labels.E=[119,160];
    if(step==='tangent') drawing+=path(line('AD'),'#9b451c');
    if(step==='product') drawing+=path(line('CE'),'#096f70');
    const captions={a:'OE qua tâm, vuông góc dây CD tại E. F là giao điểm thứ hai của AB với đường tròn, khác B.',
      tangent:'So sánh hai tam giác AOC và AOD qua đường AO, trung trực của CD.',
      product:'Cạnh AC chung của hai tam giác vuông ACO và ACB. CE và CF là hai đường cao tương ứng.'};
    return g9PaperFigure(323,captions[step],p,labels,drawing);
  }
  const fan=g9PaperFan(145,true);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',1.25,[
      q('1a',4,'Nghiệm sau khử mẫu có thỏa điều kiện?',
        'Ghi hai giá trị phải loại trước khi nhân với (x − 3)(x + 7). Các hạng tử x² sẽ triệt tiêu.',
        r`<p>Điều kiện x ≠ 3 và x ≠ −7. Nhân cả hai vế với mẫu chung khác 0:</p>
          \[\begin{aligned}x(x+7)+4(x-3)&=x^2+21,\\11x-12&=21,\\11x&=33.\end{aligned}\]
          <p>Giá trị duy nhất tìm được là x = 3, nhưng khi đó mẫu x − 3 bằng 0. Vậy phương trình <strong>vô nghiệm</strong>.</p>`),
      q('1b',6,'Bất phương trình có ba mẫu số',
        'Chọn bội chung nhỏ nhất của 3, 4, 6. Nhớ nhân cả tử x − 2 và x + 1 với thừa số tương ứng.',
        r`<p>Nhân với 12 dương nên không đổi chiều:</p>
          \[\begin{aligned}4(x-2)+3x&\le2(x+1),\\7x-8&\le2x+2,\\5x&\le10.\end{aligned}\]
          <p>Chia cho 5 được <strong>x ≤ 2</strong>. Thử x = 2, vế trái là 0 + 2/4 và vế phải là 3/6, cùng bằng 1/2.</p>`),
    ]],
    ['2',1.75,[
      q('2a',2,'Cộng từng vế để khử x',
        'Hệ số của x đã đối nhau. Hãy chú ý tổng của −5y và 7y.',
        r`<p>Cộng hai dòng được 2y = 21 − 27 = −6 nên y = −3. Thế vào dòng đầu: 3x − 5 × (−3) = 21, tức 3x = 6 nên x = 2.</p>
          <p>Thử <strong>(2; −3)</strong> vào dòng sau: −3 × 2 + 7 × (−3) = −6 − 21 = −27. Đúng.</p>`),
      q('2b',3,'Từ tuổi trung bình đến tổng số tuổi',
        'Muốn cộng được dữ liệu hai nhóm, hãy nhân tuổi trung bình của từng nhóm với số người của nhóm đó.',
        r`<p>Gọi số bác sĩ là x, số y tá là y, đều nguyên dương. Cả đội có 45 người, tổng số tuổi là 45 × 40 = 1 800. Hai nhóm có tổng số tuổi lần lượt là 35x và 50y.</p>
          \[\begin{cases}x+y=45,\\35x+50y=1800.\end{cases}\]
          <p>Trừ 35 lần dòng đầu khỏi dòng sau: 15y = 1 800 − 1 575 = 225. Vậy y = 15 và x = 30.</p>
          <p>Đội có <strong>30 bác sĩ và 15 y tá</strong>. Kiểm tra: (30 × 35 + 15 × 50)/45 = 40. Lấy (35 + 50)/2 không đúng vì hai nhóm không đông bằng nhau.</p>`),
    ]],
    ['3',2,[
      q('3a',8,'Rút gọn ba hạng tử về cùng căn',
        'Tách 125 = 25 × 5 và 45 = 9 × 5. Trong phân thức cuối, viết 5 thành √5 nhân √5.',
        r`<p>Ba hạng tử lần lượt là</p>
          \[\begin{aligned}\tfrac35\sqrt{125}&=3\sqrt5,\\\tfrac23\sqrt{45}&=2\sqrt5,\\5/\sqrt5&=\sqrt5.\end{aligned}\]
          <p>Giữ dấu trừ ở giữa, hệ số bằng 3 − 2 + 1 = 2. Vậy kết quả <strong>\(2\sqrt5\)</strong>.</p>`),
      q('3b',9,'Nhân tử chung, giá trị tuyệt đối và liên hợp',
        'Đặt √7 ra ngoài ở tử đầu. So sánh 3 với √7 trong căn ở giữa. Với mẫu cuối, nhân liên hợp.',
        r`<ol><li>Vì \(\sqrt{14}=\sqrt7\sqrt2\), tử đầu bằng \(\sqrt7(3-\sqrt2)\). Chia cho mẫu được √7.</li>
          <li>Ở giữa có \(|3-\sqrt7|=3-\sqrt7\) vì 9 > 7.</li>
          <li>Phân thức cuối bằng \(2(3-\sqrt7)/(9-7)\), tức \(3-\sqrt7\).</li></ol>
          <p>Cộng lại: \(\sqrt7+(3-\sqrt7)+(3-\sqrt7)\) bằng <strong>\(6-\sqrt7\)</strong>.</p>`),
    ]],
    ['4',2,[
      q('4a',12,'Từ một cạnh kề đến hai cạnh còn lại',
        'Viết cos 35° và tan 35° theo AC, AE, CE. Không dùng cạnh huyền đã làm tròn để tính tiếp.',
        r`${triangle()}<p>Góc vuông ở C nên cos 35° = AC/AE và tan 35° = CE/AC. Dùng máy ở chế độ độ:</p>
          \[\begin{aligned}AE&=13/\cos35^\circ\\&\approx15{,}8701\ \text{cm},\\CE&=13\tan35^\circ\\&\approx9{,}1027\ \text{cm}.\end{aligned}\]
          <p>Đến hàng đơn vị: <strong>AE ≈ 16 cm, CE ≈ 9 cm</strong>. Cạnh huyền lớn hơn 13 cm và cạnh đối góc 35° ngắn hơn cạnh kề, đúng với hình.</p>`),
      q('4b',12,'Hai góc nâng tới cùng đỉnh hải đăng',
        'Xem Hình 1 ở đầu trang 2. Viết hai khoảng cách MH và NH theo chiều cao h. Vì M, N ở cùng phía của H, cần lấy tổng hay hiệu?',
        r`${lighthouse()}<p>Gọi KH = h mét. Hai tam giác vuông tại H cho MH = h/tan 16° và NH = h/tan 44°. Vì N nằm giữa M và H nên MH − NH = 320.</p>
          \[h=\frac{320}{\cot16^\circ-\cot44^\circ}.\]
          <p>Dùng cot α = 1/tan α và giữ nguyên các giá trị lượng giác đến cuối. Kết quả khoảng 130,512 m. Chiều cao đến phần mười là <strong>130,5 m</strong>.</p>
          <p>Kiểm tra: NH ≈ 135,15 m và MH ≈ 455,15 m. Hiệu là 320 m. So sánh với <a href="#/g/9/lesson/g9-hk1-2025-2026-do-dang-tuyen">Đỗ Đăng Tuyển · 14b</a>, nơi ống ngắm không nằm ở mặt đất.</p>`),
    ]],
    ['5',1,[
      q('5',15,'Hai mặt giấy của chiếc quạt',
        'Cả hai mũi tên đều tính từ O. Dùng quạt lớn trừ quạt nhỏ, cùng góc 145°. Đề yêu cầu bao nhiêu mặt giấy?',
        r`<p>Bán kính ngoài là 22 cm, bán kính trong là 10 cm. Bề rộng phần giấy là 12 cm nhưng không dùng 12 làm bán kính. Một mặt cần</p>
          \[\begin{aligned}S_1&=\frac{145}{360}\pi(22^2-10^2)\\&=\frac{464\pi}3\ \text{cm}^2.\end{aligned}\]
          <p>Hai mặt cần \(2S_1=928\pi/3\) cm², khoảng 971,799 cm². Làm tròn đến hàng đơn vị được <strong>972 cm²</strong>.</p>
          <div class="study-lab" data-g9-fan><label>Thử đổi góc mở (độ)<input type="range" min="30" max="180" step="5" value="145"></label>
            <label><input type="checkbox" checked> Tính cả hai mặt</label>${fan.html}<output aria-live="polite">${fan.readout}</output></div>
          <p>Bỏ chọn để xem diện tích một mặt. Khi so sánh các góc mở, ta đang so sánh những mẫu quạt khác nhau cùng hai bán kính; mẫu trong đề là 145°.</p>`),
    ]],
    ['6',2,[
      q('6a',14,'Trung điểm của dây và góc vuông ở F',
        'Nối O với D. Cạnh OC bằng OD nên OE vừa là đường cao vừa là đường gì? Với góc BFC, xem cung bị chắn.',
        r`${chord('a')}<ol><li>OC = OD nên tam giác OCD cân tại O. Theo giả thiết CD vuông góc AO tại E, đường cao OE đồng thời là trung tuyến. Vậy <strong>E là trung điểm CD</strong>.</li>
          <li>F thuộc đường tròn đường kính BC nên góc BFC chắn nửa đường tròn, bằng 90°. Do đó <strong>tam giác BCF vuông tại F</strong>.</li></ol>`),
      q('6b',16,'Tiếp tuyến AD và hai tích bằng nhau',
        'Dùng trung trực CD để so sánh tam giác AOC và AOD. Với hai tích, tìm một cạnh góc vuông chung của hai tam giác có cạnh huyền AO, AB.',
        r`<p><strong>Chứng minh tiếp xúc.</strong></p>${chord('tangent')}
          <p>Theo ý a, AO là đường trung trực CD nên AC = AD. Hai tam giác AOC và AOD có AO chung, OC = OD và AC = AD, vì thế bằng nhau theo cạnh – cạnh – cạnh.</p>
          <p>Góc ACO bằng 90° do AC vuông góc BC. Vậy góc ADO cũng vuông. Vì D thuộc đường tròn, <strong>AD là tiếp tuyến tại D</strong>.</p>
          <p><strong>So sánh hai tích.</strong></p>${chord('product')}
          <ol><li>Trong tam giác ACO vuông tại C, CE là đường cao xuống AO. Hai tam giác AEC và ACO đồng dạng vì có góc A chung và đều vuông. Từ AE/AC = AC/AO suy ra \(AE\cdot AO=AC^2\).</li>
          <li>Vì góc BFC vuông nên CF là đường cao trong tam giác ACB vuông tại C. Tương tự, hai tam giác AFC và ACB đồng dạng nên \(AF\cdot AB=AC^2\).</li></ol>
          <p>Hai vế cùng bằng AC², do đó <strong>\(AE\cdot AO=AF\cdot AB\)</strong>. Không cần giả sử AD là tiếp tuyến để suy ra đẳng thức này.</p>`),
    ]],
  ];
  const drills=[
    ['Giữ 45 người, tuổi trung bình mỗi nhóm như cũ. Nếu tuổi trung bình cả đội là 41 thì có bao nhiêu y tá?', 'Tổng số tuổi bằng 45 × 41 = 1845. So với mức 35 tuổi mỗi người, phần vượt là 270. Mỗi y tá làm tăng 15, nên có 18 y tá.'],
    ['Vẫn hai bán kính ấy, dùng giấy một mặt với góc 90°. Diện tích đến hàng đơn vị bằng bao nhiêu?', 'Một phần tư vành khuyên có diện tích 384π/4 = 96π cm², xấp xỉ 302 cm².'],
    ['Trong bài 6, nếu AC = 6 cm và AB = 10 cm, tính AF.', 'AF × AB = AC² nên AF = 36/10 = 3,6 cm.'],
  ];
  return {groups,drills};
})();
