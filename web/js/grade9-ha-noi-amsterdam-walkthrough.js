// Nationwide #43. The school paper occupies page 1; pp. 2–11 are a signed
// reference solution, not a school rubric. The proofs below use a new point T
// for 4.2d and a completed square for 5.
function g9Bakery(n) {
  const setup=200000*n,supervision=51200000/n;
  const money=v=>Math.round(v).toLocaleString('vi-VN');
  const readout=`${n} máy. Thiết lập ${money(setup)} đồng, giám sát ${money(supervision)} đồng. Tổng ${money(setup+supervision)} đồng. ${n===16?'Đạt mức nhỏ nhất.':`Cao hơn mức nhỏ nhất ${money(setup+supervision-6400000)} đồng.`}`;
  return {setup,supervision,readout};
}

function g9AmsterdamMidpoint(u) {
  // Normalize by R. M lies on the tangent at B; T is where EA meets MB.
  // Intersect the actual segments AI and ME to locate K in the drawing.
  const R=94,B=[66,262],O=[160,262],E=[254,262],M=[66,262-R*u],T=[66,262-2*R*u];
  const A=[66+2*R*u*u/(1+u*u),262-2*R*u/(1+u*u)];
  const I=[A[0],262], K=[I[0],E[1]+(M[1]-E[1])*(E[0]-I[0])/(E[0]-M[0])];
  const p={A,B,O,E,M,T,I,K};
  const labels={A:[A[0]+9,A[1]-13],B:[50,277],E:[270,276],M:[49,M[1]+6],T:[51,T[1]-2],K:[K[0]+15,K[1]-7]};
  if(u===1) labels.O=[160,287];
  else {labels.I=[I[0],285];labels.O=[160,311];}
  const line=names=>'M'+[...names].map(n=>p[n]).join('L');
  const drawing=`<path class="edge" d="${line('TBET')} M66 250h12v12"/>
    <path d="${line('OM')} ${line('AI')}" fill="none" stroke="#096f70" stroke-width="2.5"/>
    <path d="${line('EM')}" fill="none" stroke="#9b451c" stroke-width="2.5"/>
    ${u===1?'<text x="185" y="287" text-anchor="middle">= I</text>':''}`;
  const caption='Kéo dài EA đến T trên MB. Chỉ giữ tam giác EBT và các đường cần dùng. M là trung điểm BT, AI song song BT.';
  const fmt=x=>String(Math.round(x*1000)/1000).replace('.',',');
  const readout=`BM = ${fmt(u)}R. ${u===1?'I trùng O. ':''}AK ≈ ${fmt((K[1]-A[1])/R)}R; KI ≈ ${fmt((I[1]-K[1])/R)}R.`;
  return {p,readout,html:g9PaperFigure(323,caption,p,labels,drawing)};
}

document.addEventListener('input',event=>{
  const input=event.target;
  if(!input.matches?.('input[data-g9-ams]')) return;
  const lab=input.closest('.study-lab');
  if(input.dataset.g9Ams==='machines') {
    lab.querySelector('output').textContent=g9Bakery(input.valueAsNumber).readout;
  } else {
    const {html,readout}=g9AmsterdamMidpoint(input.valueAsNumber);
    lab.querySelector('.exam-diagram').outerHTML=html;
    lab.querySelector('output').textContent=readout;
  }
});

const G9_HANOI_AMSTERDAM = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
  function bamboo() {
    const y=188-210/Math.sqrt(3);
    return g9PaperFigure(235,'Gọi A là gốc tre, B là chỗ gãy, C là ngọn chạm đất. Chiều cao ban đầu là AB + BC, không phải AB + AC.',
      {A:[266,188],B:[266,y],C:[56,188]}, {A:[280,205],B:[269,y-14],C:[41,201]},
      path('M56 188H266 M254 188v-12h12')+path(`M56 188L266 ${y}V188`,'#096f70')+text(116,177,'30°')+text(162,213,'8,5 m'));
  }
  function proof(step) {
    const {O,M,A,B}=g9TwiceRadiusTangents();
    const p={O,M,A,B};
    const labels={O:[98,119],M:[297,119],A:[158,28],B:[158,208]};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    let drawing='<circle class="edge" cx="114" cy="113" r="84"/>';
    if(step==='a') {
      drawing+='<circle class="guide" cx="198" cy="113" r="84"/>'+path(line('OAMBO')+' '+line('OM'));
    } else if(step==='b') {
      delete labels.M;
      drawing+=path(`M${A}A84 84 0 0 1 ${B}L${O}Z`,'#096f70','#c7ebe6')+text(162,119,'120°');
    } else {
      const foot=(P,Q)=>{
        const dx=Q[0]-M[0],dy=Q[1]-M[1];
        const t=((P[0]-M[0])*dx+(P[1]-M[1])*dy)/(dx*dx+dy*dy);
        return [M[0]+t*dx,M[1]+t*dy];
      };
      Object.assign(p,{C:foot(A,B),D:foot(B,A),H:A.map((v,i)=>v+B[i]-O[i])});
      Object.assign(labels,{H:[215,118],C:[232,164],D:[229,66]});
      drawing+=path(line('AMB')+' '+line('AC')+' '+line('BD'))+path(line('OAHBO')+'Z','#096f70','#d3eeea');
    }
    const captions={a:'Đường tròn nét đứt có đường kính OM, đi qua hai tiếp điểm A và B.',
      b:'Góc AOB bằng 120° ở riêng ý b. Hình quạt nhỏ chiếm một phần ba hình tròn.',
      c:'Từ các cặp đường vuông góc, tìm hai cặp cạnh song song của OAHB. Không cần số đo 120° của ý b.'};
    return g9PaperFigure(231,captions[step],p,labels,drawing);
  }
  function diameter() {
    const {p}=g9AmsterdamMidpoint(.75);
    return g9PaperFigure(303,'Nối AB và AE. Đường kính BE cho góc BAE vuông; hai tiếp tuyến cho OM vuông góc AB.',p,
      {B:[50,274],M:[48,195],A:[124,151],O:[160,282],E:[272,274],I:[129,282],K:[149,213]},
      `<path class="edge" d="M66 262A94 94 0 0 1 254 262H66Z"/>`
      +path(`M${p.B}L${p.M} ${p.A} ${p.B} M${p.M}L${p.E}`)
      +path(`M${p.A}L${p.E} M${p.M}L${p.O}`,'#096f70')+path(`M${p.A}L${p.I}`,'#9b451c'));
  }
  const mid=g9AmsterdamMidpoint(.75);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',7,'Phương trình căn bằng một số dương',
        'Cả hai vế phải không âm trước khi bình phương. Sau đó tìm hai số có tích −4 và tổng −3 để phân tích thành nhân tử.',
        r`<p>Điều kiện \(x^2-3x\ge0\). Vì vế phải bằng 2 dương, bình phương hai vế trên miền xác định:</p>
          \[\begin{aligned}x^2-3x&=4,\\x^2-3x-4&=0,\\(x-4)(x+1)&=0.\end{aligned}\]
          <p>Vậy <strong>x = 4 hoặc x = −1</strong>. Thử từng giá trị, dưới dấu căn đều bằng 4, căn số học bằng 2. Không loại −1 chỉ vì x âm.</p>`),
      q('1b',4,'Hai bình phương bằng nhau',
        'Viết vế phải thành bình phương của 3(x + 2). Hai số có bình phương bằng nhau có thể đối nhau.',
        r`<p>Đặt u = 2x + 7, v = 3(x + 2). Từ u² − v² = (u − v)(u + v) = 0 có hai khả năng:</p>
          <ul><li>u = v: 2x + 7 = 3x + 6 nên x = 1.</li>
          <li>u = −v: 2x + 7 = −3x − 6 nên 5x = −13.</li></ul>
          <p>Nghiệm là <strong>1 và −13/5</strong>. Tại −13/5, hai số trước khi bình phương lần lượt là 9/5 và −9/5.</p>`),
    ]],
    ['2',1.5,[
      q('2',3,'Giá vé lên xuống núi Bà Đen',
        'Nếu cả 40 người mua vé khứ hồi thì phải trả thêm bao nhiêu cho 5 bạn đi bộ lên núi? Đổi về nghìn đồng cho gọn.',
        r`<p>Gọi x là giá khứ hồi, y là giá một lượt (nghìn đồng), x > y > 0. Có 35 người mua vé khứ hồi, 5 người mua vé một lượt. Do đó</p>
          \[\begin{cases}35x+5y=9450,\\x-y=110.\end{cases}\]
          <p>Đổi 5 vé một lượt thành khứ hồi thì cộng thêm 5 × 110 = 550 nghìn. Vậy 40x = 9450 + 550 = 10000. Chia 40 được x = 250, rồi y = 140.</p>
          <p><strong>Vé khứ hồi 250.000 đồng, vé một lượt 140.000 đồng.</strong> Kiểm tra: 35 × 250 + 5 × 140 = 9450 nghìn đồng.</p>
          <p>Xem cùng bài toán theo cách cộng hai phương trình ở <a href="#/g/9/lesson/g9-hk1-2025-2026-nguyen-van-troi">Nguyễn Văn Trỗi · 2.7</a>.</p>`),
    ]],
    ['3',2,[
      q('3a',9,'Đổi biến và rút gọn phép chia',
        'Đặt t = √x. Phân tích 2t² − 3t − 2 theo hai mẫu đã có trong ngoặc, rồi xử lí dấu trừ trước phân thức thứ ba.',
        r`<p>Với t = √x, ta có t > 0 và t ≠ 2. Hai mẫu cần phân tích là</p>
          \[\begin{aligned}2t^2-3t-2&=(t-2)(2t+1),\\5t^2-10t&=5t(t-2).\end{aligned}\]
          <p>Quy đồng trong ngoặc theo mẫu (t − 2)(2t + 1). Tử là</p>
          \[\begin{aligned}&2(2t+1)+3(t-2)\\&\quad-(5t-7)\\&=4t+2+3t-6-5t+7\\&=2t+3.\end{aligned}\]
          <p>Nhân với nghịch đảo của số chia. Vì 2t + 3 > 0 và t ≠ 2, ta khử được các thừa số chung:</p>
          \[\begin{aligned}A&=\frac{2t+3}{(t-2)(2t+1)}\cdot\frac{5t(t-2)}{2t+3}\\&=\frac{5t}{2t+1}.\end{aligned}\]
          <p>Vậy <strong>\(A=5\sqrt x/(2\sqrt x+1)\)</strong>, với x > 0, x ≠ 4. Không bỏ điều kiện sau khi rút gọn.</p>`),
      q('3b',9,'Thay x = 1/4',
        'Tính √x trước. Phân biệt giá trị cần thay cho t và cho x.',
        r`<p>1/4 dương và khác 4 nên được phép thay. Căn số học của 1/4 bằng 1/2. Tử bằng 5/2, mẫu bằng 2 × 1/2 + 1 = 2, do đó <strong>A = 5/4</strong>.</p>`),
      q('3c',5,'Tìm x thực để A nguyên',
        'Đề yêu cầu A nguyên chứ không yêu cầu x nguyên. Dùng t > 0 để chặn A giữa 0 và một số cố định.',
        r`<p>Đặt t = √x > 0, t ≠ 2. Từ \(A=5t/(2t+1)\) và 2t + 1 > 2t > 0 suy ra</p>
          \[0\lt A\lt\frac{5t}{2t}=\frac52.\]
          <p>Chỉ cần xét hai số nguyên:</p>
          <ul><li>A = 1 cho 5t = 2t + 1 nên t = 1/3, tức x = 1/9.</li>
          <li>A = 2 cho 5t = 4t + 2 nên t = 2, tức x = 4. Mẫu ban đầu bằng 0 nên loại.</li></ul>
          <p>Chỉ có <strong>x = 1/9</strong>. Thế t = 1/3 thì tử và mẫu cùng bằng 5/3, nên A = 1.</p>`),
    ]],
    ['4',4,[
      q('4.1',12,'Khôi phục chiều cao cây tre trước khi gãy',
        'Cây ban đầu gồm hai đoạn: phần còn đứng và phần đã gập. Đoạn 8,5 m là khoảng cách trên đất, không phải một đoạn thân cây.',
        r`${bamboo()}<p>Trong tam giác ABC vuông tại A, AC = 8,5 m kề góc C bằng 30°. Chiều cao đoạn còn đứng và chiều dài phần gập lần lượt là</p>
          \[\begin{aligned}AB&=8{,}5\tan30^\circ=\frac{8{,}5}{\sqrt3},\\BC&=\frac{8{,}5}{\cos30^\circ}=\frac{17}{\sqrt3}.\end{aligned}\]
          <p>Chiều cao ban đầu là \(25{,}5/\sqrt3=8{,}5\sqrt3\) m. Dùng giá trị chính xác rồi mới làm tròn: <strong>14,72 m</strong>.</p>`),
      q('4.2a',29,'Đường tròn đi qua hai tiếp điểm, O và M',
        'Nối OA và OB. Tại mỗi tiếp điểm, bán kính vuông góc với đường nào? Tìm cạnh huyền chung.',
        r`${proof('a')}<p>MA và MB là hai tiếp tuyến nên OA vuông góc MA, OB vuông góc MB. Hai tam giác OAM và OBM đều vuông, có chung cạnh huyền OM.</p>
          <p>Trung điểm OM cách đều O, A, M, B. Do đó bốn điểm cùng thuộc <strong>đường tròn đường kính OM</strong>. Đây không phải đường tròn tâm O ban đầu.</p>`),
      q('4.2b',15,'Diện tích quạt nhỏ AOB',
        'Chú ý đề quay lại đường tròn tâm O, bán kính 4 cm. Góc 120° chiếm phần nào của một vòng?',
        r`${proof('b')}<p>Góc ở tâm 120° chắn cung nhỏ AB. Tỉ phần của quạt là 120/360 = 1/3. Diện tích bằng</p>
          \[S=\frac13\pi\cdot4^2=\boxed{\frac{16\pi}3\ \text{cm}^2}.\]
          <p>Không cần làm tròn vì đề không yêu cầu. Hai ý tiếp theo không cần dùng R = 4 cm hay góc 120°.</p>`),
      q('4.2c',16,'Chứng minh OAHB là hình thoi',
        'Ghép các đường cùng vuông góc với MA, rồi ghép các đường cùng vuông góc với MB. Sau khi có hình bình hành, so sánh OA và OB.',
        r`${proof('c')}<ol>
          <li>OA và BD cùng vuông góc AM nên OA song song BH.</li>
          <li>OB và AC cùng vuông góc BM nên OB song song AH.</li>
          <li>Vậy OAHB là hình bình hành. Hai cạnh kề OA và OB cùng bằng R nên <strong>OAHB là hình thoi</strong>.</li></ol>
          <p>Hai cặp đường song song cũng cho AH = OB và BH = OA. Lập luận không phụ thuộc vào vị trí chân đường vuông góc trên đoạn hay phần kéo dài của tiếp tuyến.</p>`),
      q('4.2d',14,'Tạo đường trung bình để tìm trung điểm K',
        'BE là đường kính nên AE vuông góc AB. Tìm thêm một đường vuông góc AB đi qua O. Sau đó kéo dài EA đến đường thẳng MB.',
        r`<p><strong>Bước 1. Tìm hai đường song song.</strong></p>${diameter()}
          <p>Vì MA = MB và OA = OB nên OM là đường trung trực của AB. Góc BAE chắn đường kính BE nên AE vuông góc AB. Suy ra <strong>OM song song AE</strong>.</p>
          <p><strong>Bước 2. Kéo dài EA cắt MB tại T.</strong> Trong tam giác EBT, O là trung điểm BE. Đường thẳng qua O song song ET cắt BT tại M, do đó M là trung điểm BT.</p>
          <div class="study-lab"><label>Thử đổi tỉ số BM/R<input type="range" min="0.6" max="1.2" step="0.05" value="0.75" data-g9-ams="midpoint"></label>
            ${mid.html}<output aria-live="polite">${mid.readout}</output></div>
          <p><strong>Bước 3. Chuyển tỉ lệ sang AI.</strong> Vì AI và MB cùng vuông góc BE nên AI song song BT. A nằm trên ET, I trên EB, K là giao điểm AI và EM. Theo định lí Thalès:</p>
          \[\frac{IK}{BM}=\frac{EI}{EB}=\frac{IA}{BT}.\]
          <p>Vì BM = BT/2, suy ra IK = IA/2. Đường trung tuyến EM nằm trong góc BET nên K nằm giữa I và A. Vậy <strong>K là trung điểm AI</strong>.</p>`),
    ]],
    ['5',.5,[
      q('5',5,'Số máy để tổng chi phí nhỏ nhất',
        'Nếu dùng n máy đồng thời, mỗi giờ làm được 30n chiếc. Tiền thiết lập tăng theo n nhưng tiền của hai người giám sát giảm theo thời gian. Thử tách một bình phương không âm.',
        r`<p>Gọi n là số máy, nguyên dương. Theo mô hình đề, các máy chạy song song, cả xưởng cần hai người giám sát và tiền công tính theo thời gian thực tế. Sản xuất 8 000 bánh cần \(8000/(30n)\) giờ.</p>
          <p>Tính theo <strong>nghìn đồng</strong>: chi phí thiết lập là 200n; giám sát là \(192\cdot8000/(30n)=51200/n\). Vậy</p>
          \[\begin{aligned}C(n)&=200n+\frac{51200}{n}\\&=200\left(n+\frac{256}n\right).\end{aligned}\]
          <p>Vì 256 = 16², ta viết</p>
          \[C(n)=6400+\frac{200(n-16)^2}n.\]
          <p>Số hạng sau không âm và chỉ bằng 0 khi n = 16. Xưởng cần <strong>16 máy</strong>, chi phí tối thiểu <strong>6.400.000 đồng</strong>.</p>
          <div class="study-lab"><label>Thử số máy từ 1 đến 40<input type="range" min="1" max="40" value="16" data-g9-ams="machines"></label>
            <output aria-live="polite">${g9Bakery(16).readout}</output><small>Tiền trên thanh trượt làm tròn đến đồng. Công thức bình phương chứng minh kết quả cho mọi số máy nguyên dương.</small></div>
          <p>Kiểm tra: mỗi máy làm đúng 500 bánh trong 16 giờ 40 phút. Thiết lập 16 máy hết 3,2 triệu, giám sát cũng hết 3,2 triệu. Không nhân tiền giám sát thêm với số máy.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu đổi vế phải của câu 1a thành −2 thì phương trình có nghiệm không?', 'Không. Căn bậc hai số học không thể âm. Bình phương ngay sẽ sinh hai ứng viên không thỏa.'],
    ['Với quạt ở 4.2b, độ dài cung nhỏ AB bằng bao nhiêu?',r`Một phần ba chu vi bán kính 4 cm là \(8\pi/3\) cm.`],
    ['Đơn hàng chỉ còn 2 000 chiếc, giữ nguyên đơn giá và năng suất. Cần bao nhiêu máy?', 'Tính theo nghìn đồng, chi phí là 200n + 12800/n = 3200 + 200(n − 8)²/n. Dùng 8 máy đạt 3,2 triệu đồng.'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
