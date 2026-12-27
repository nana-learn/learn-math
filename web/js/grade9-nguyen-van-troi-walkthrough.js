// Nationwide #33: only PDF pages 8–9 are the paper. The key starts on page 10.
function g9ArcView(degrees) {
  const at=(angle,r=104)=>[160+r*Math.cos(angle*Math.PI/180),141+r*Math.sin(angle*Math.PI/180)];
  const p={A:at(-120),B:at(0),C:at(degrees),O:at(0,0)};
  const labels={A:at(-120,124),B:[282,146],C:at(degrees,124),O:[146,158]};
  labels.C[1]+=5;
  // Mark the angle at C with an arc between the two unit chord directions.
  const arm=([x,y])=>{
    const [u,v]=p.C, scale=18/Math.hypot(x-u,y-v);
    return [u+(x-u)*scale,v+(y-v)*scale];
  };
  const readout=`C đã đi ${degrees}° từ B trên cung lớn. Góc AOB = 120°, góc ACB = 60°.`;
  const html=g9PaperFigure(288,'Hai góc cùng chắn cung AmB tô đậm. Điểm C chạy trên cung lớn, không đi qua A hoặc B.',p,labels,
    `<circle class="edge" cx="160" cy="141" r="104"/>
    <path d="M${p.A}A104 104 0 0 1 ${p.B}" stroke="#096f70" fill="none" stroke-width="5"/>
    <text x="222" y="33" text-anchor="middle">m</text>
    <path d="M${p.A}L${p.O} ${p.B} M${at(-120,22)}A22 22 0 0 1 ${at(0,22)}" stroke="#096f70" fill="none" stroke-width="2"/>
    <path d="M${p.A}L${p.C} ${p.B} M${arm(p.A)}A18 18 0 0 1 ${arm(p.B)}" stroke="#9b451c" fill="none" stroke-width="2"/>`);
  return {html,readout};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-arc]')) return;
  const lab=slider.closest('.study-lab');
  const {html,readout}=g9ArcView(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_NGUYEN_VAN_TROI = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=d=>`<path class="edge" d="${d}"/>`;
  function cosine() {
    // The scan's Figure 1 has no point names. Use B at α to match question 7.
    return g9PaperFigure(222,'Đặt tên như câu 7. Vuông ở A, góc α ở B. Cạnh AB dài 3, cạnh AC dài 4, cạnh BC dài 5.',
      {A:[128.5,50],B:[47.5,158],C:[272.5,158]}, {A:[126,33],B:[34,171],C:[286,171]},
      path('M47.5 158L128.5 50L272.5 158Z M121.3 59.6l9.6 7.2 7.2 -9.6')
      +text(71,99,'3')+text(214,94,'4')+text(160,183,'5')+text(82,146,'α'));
  }
  function touch() {
    return g9PaperFigure(194,'T là điểm chung duy nhất. Trên đường nối tâm, OT = 5 cm và TO′ = 4 cm.',
      {O:[97,97],T:[167,97],'O′':[223,97]}, {O:[88,118],T:[167,61],'O′':[231,118]},
      '<circle class="edge" cx="97" cy="97" r="70"/><circle class="edge" cx="223" cy="97" r="56"/>'
      +path('M97 97H223')+text(131,89,'5')+text(196,89,'4'));
  }
  function tower() {
    const top=238-138*Math.tan(55*Math.PI/180);
    return g9PaperFigure(278,'A là đầu bóng, B là chân tháp, C là đỉnh tháp. Tia nắng AC hợp với mặt đất AB một góc 55°.',
      {A:[83,238],B:[221,238],C:[221,top]}, {A:[69,251],B:[236,251],C:[223,26]},
      path(`M83 238H221V${top}Z M208 238v-13h13`)+text(152,261,'15 m')+text(126,219,'55°')+text(241,147,'h'));
  }
  const q=(label,lesson,topic,hint,answer,points)=>({label,lesson,topic,hint,answer,points});
  const mc=(n,lesson,topic,hint,key,reason,drawing='')=>q(`1.${n}`,lesson,topic,hint,`${drawing}<p><strong>${key}.</strong> ${reason}</p>`,.25);
  const arc=g9ArcView(120);
  const groups=[
    ['1',3,[
      mc(1,5,'Cộng cùng một số vào hai vế',
        'Đánh dấu phép cộng và phép nhân trong từng đáp án. Phép nào phải đổi chiều?',
        'B',r`Từ \(a\lt b\), cộng 2 vào cả hai vế được \(a+2\lt b+2\). Nhân với 2 vẫn giữ chiều, còn nhân với −2 phải đổi chiều.`),
      mc(2,6,'Nhận diện bất phương trình bậc nhất',
        'Kiểm tra hệ số của x có khác 0 không. Xem ẩn có bị bình phương hoặc nằm ở mẫu không.',
        'B','2x + 5 > 0 có hệ số x là 2, khác 0. Ở A, 0x không còn phụ thuộc vào x. C chứa x², D có x ở mẫu.'),
      mc(3,7,'Tất cả căn bậc hai của 9',
        'Đề hỏi các số có bình phương bằng 9. Nếu đổi dấu một số thì bình phương của nó có thay đổi không?',
        'D','Cả 3 và −3 đều bình phương thành 9. Kí hiệu √9 chỉ số không âm 3, nhưng câu hỏi không giới hạn ở căn bậc hai số học.'),
      mc(4,10,'Căn bậc ba của 27',
        'Tìm số có lập phương bằng 27. Có cần lấy thêm số đối của nó không?',
        'B','3 × 3 × 3 = 27. Căn bậc ba của 27 là 3. Không lấy −3 vì lập phương của nó bằng −27.'),
      mc(5,7,'Điều kiện của căn bậc hai',
        'Thử A = 0 để kiểm tra xem dấu so sánh có cần dấu bằng không.',
        'C','Cần A có nghĩa và A ≥ 0. Khi A = 0, √A = 0 vẫn xác định; không loại trường hợp này.'),
      mc(6,10,'Căn bậc ba có đòi hỏi biểu thức không âm?',
        'So sánh việc lấy căn bậc ba của −8, 0 và 8. Phân biệt điều kiện của A với điều kiện do dấu căn đặt thêm.',
        'B',r`Mọi giá trị thực của A đều có một căn bậc ba thực. “Luôn xác định” ở đây nghĩa là không thêm điều kiện về dấu. Nếu \(A=1/x\) thì vẫn phải có x ≠ 0 để A có nghĩa.`),
      mc(7,11,'Đọc sin theo góc ở B',
        'Nhìn tên đỉnh góc vuông để nhận ra cạnh huyền. Cạnh nào không đi qua B?',
        'C','Đối diện góc vuông A là BC, cạnh huyền. Cạnh đối với góc B là AC. Vì vậy sin α = AC/BC.'),
      mc(8,11,'Đọc cos từ tam giác 3–4–5',
        'Từ đỉnh α, tìm cạnh kề không phải cạnh huyền. Đừng dùng chiều ngang của trang giấy để xác định cạnh kề.',
        'C','Cạnh kề dài 3, cạnh huyền dài 5. Vậy cos α = 3/5. Kiểm tra: 3² + 4² = 5². Tỉ số 4/5 lại là sin α.',cosine()),
      mc(9,13,'Số trục đối xứng của đường tròn',
        'Gấp theo một đường kính bất kì. Thử xoay đường kính ấy quanh tâm rồi gấp tiếp.',
        'D','Phép đối xứng qua mọi đường thẳng đi qua tâm đều giữ nguyên khoảng cách từ điểm đến tâm, nên đưa đường tròn về chính nó. Có vô số trục như vậy.'),
      mc(10,17,'Quan hệ giữa hai đường tròn',
        'Tính tổng và hiệu hai bán kính rồi so sánh với khoảng cách hai tâm.',
        'C','Khoảng cách OO′ = 9 cm bằng tổng hai bán kính 5 + 4. Hai đường tròn tiếp xúc ngoài. Nếu tiếp xúc trong thì khoảng cách phải là 5 − 4 = 1 cm.',touch()),
      mc(11,14,'Góc có đỉnh tại tâm',
        'Trong tên góc gồm ba chữ cái, chữ giữa chỉ vị trí nào?',
        'B','Góc AOB có đỉnh O là tâm, hai cạnh đi qua A và B trên đường tròn. Chữ m ở hình đánh dấu cung AmB, không phải tâm.'),
      mc(12,27,'Góc có đỉnh trên đường tròn',
        'Tìm một đỉnh trên đường tròn và hai dây cùng xuất phát từ đỉnh đó.',
        'C','C nằm trên đường tròn. CA và CB là hai dây nên ACB là góc nội tiếp. Góc AOB chắn cùng cung nhưng có đỉnh ở tâm.'),
    ],'Phần 1 · Trắc nghiệm'],
    ['1',1,[
      q('2.1a',4,'Hai nhân tử của tích',
        'Cho từng nhân tử bằng 0. Với nhân tử thứ hai, chuyển 2x sang phải để tránh nhầm dấu.',
        r`<p>Vì tích bằng 0 nên x − 4 = 0 hoặc 6 − 2x = 0. Trường hợp đầu cho x = 4. Trường hợp sau cho 2x = 6, tức x = 3.</p>
          <p>Vậy <strong>x = 3 hoặc x = 4</strong>. Mỗi số làm một nhân tử bằng 0.</p>`,.5),
      q('2.1b',2,'Cộng hai phương trình của hệ',
        'Hai hệ số của y đối nhau. Cộng từng vế rồi quay lại một phương trình ban đầu.',
        r`<p>Cộng x + 2y = 3 và 2x − 2y = 3 được 3x = 6, suy ra x = 2. Thế vào dòng đầu: 2 + 2y = 3 nên y = 1/2.</p>
          <p>Thử <strong>(2; 1/2)</strong> vào hai dòng: 2 + 1 = 3 và 4 − 1 = 3. Cặp số thỏa cả hai phương trình.</p>`,.5),
    ],'Phần 2 · Câu 1 · Phương trình và hệ'],
    ['2',1,[
      q('2.2',6,'Giải bất phương trình',
        'Trừ x rồi trừ 5 ở cả hai vế. Có bước nào nhân hoặc chia cho số âm không?',
        r`<p>Từ 2x + 5 > x + 2030, trừ x được x + 5 > 2030. Trừ 5 tiếp, ta có <strong>x > 2025</strong>.</p>
          <p>Thử x = 2025: hai vế cùng bằng 4055, không thỏa dấu lớn hơn. Với x = 2026 ta có 4057 > 4056, đúng.</p>`),
    ],'Phần 2 · Câu 2 · Bất phương trình'],
    ['3',1,[
      q('2.3a',7,'Tính H từ ba căn số học',
        'Tính từng căn của số chính phương. Hệ số 3 và 2 nằm ngoài dấu căn.',
        r`<p>√4 = 2, √25 = 5, √16 = 4. Thay vào, ta có H = 3 × 2 + 2 × 5 − 4 = 6 + 10 − 4 = <strong>12</strong>.</p>`,.5),
      q('2.3b',7,'Miền xác định của căn thức',
        'Đặt điều kiện cho toàn bộ 7x − 28. Tại điểm biên, căn bằng 0 có dùng được không?',
        r`<p>Cần 7x − 28 ≥ 0, tức 7x ≥ 28. Chia cho 7 dương nên <strong>x ≥ 4</strong>. Với x = 4, căn bằng 0 nên lấy cả điểm đó.</p>`,.5),
    ],'Phần 2 · Câu 3 · Căn bậc hai'],
    ['4',1,[
      q('2.4',9,'Rút gọn P trước khi chia',
        'Đặt t = √x. Phân tích hai mẫu x − 1 và x − √x thành tích. Rút gọn từng phân thức trước khi trừ.',
        r`<p>Với t = √x thì t > 0 và t ≠ 1. Do đó có thể khử t và t + 1 trong từng phân thức thích hợp:</p>
          \[\begin{aligned}\frac{t^2+t}{t^2-1}&=\frac{t}{t-1},\\\frac{t^2-2t}{t^2-t}&=\frac{t-2}{t-1}.\end{aligned}\]
          <p>Hiệu trong ngoặc là \([t-(t-2)]/(t-1)\), tức \(2/(t-1)\). Chia cho phân thức cuối bằng nhân với nghịch đảo:</p>
          \[P=\frac2{t-1}\cdot\frac{t-1}{t+1}=\frac2{t+1}.\]
          <p>Vậy <strong>\(P=2/(\sqrt x+1)\)</strong>, vẫn giữ x > 0, x ≠ 1. Kiểm tra x = 4: trong ngoặc được 2 − 0, số chia là 3, kết quả bằng 2/3.</p>`),
    ],'Phần 2 · Câu 4 · Phân thức chứa căn'],
    ['5',1,[
      q('2.5',12,'Chiều cao tháp từ độ dài bóng',
        'Góc 55° ở đầu bóng chứ không ở đỉnh tháp. Tỉ số nào dùng đúng chiều cao và chiều dài bóng?',
        r`${tower()}<p>Với tháp thẳng đứng và mặt đất nằm ngang, tam giác ABC vuông tại B. Theo góc A, BC là cạnh đối và AB là cạnh kề. Do đó</p>
          \[\tan55^\circ=\frac{BC}{15}.\]
          <p>Bật chế độ độ (DEG). Tính \(15\tan55^\circ\approx21{,}42222\). Làm tròn đến hai chữ số thập phân được <strong>21,42 m</strong>. Góc lớn hơn 45° nên tháp cao hơn độ dài bóng, phù hợp kết quả.</p>`),
    ],'Phần 2 · Câu 5 · Đo gián tiếp'],
    ['6',1,[
      q('2.6',27,'So sánh góc ở tâm và góc nội tiếp',
        'Tô cung AB đi qua m, không đi qua C. Hai góc đều chắn cung ấy nhưng đỉnh của mỗi góc nằm ở đâu?',
        r`<p>Góc ở tâm AOB chắn cung AmB nên <strong>góc AOB bằng 120°</strong>. Góc ACB có đỉnh C trên đường tròn, chắn cùng cung nên <strong>góc ACB bằng 60°</strong>, bằng một nửa 120°.</p>
          <p>Bán kính 4 cm không tham gia tính số đo góc. Thử di chuyển C mà không đổi hai đầu mút A, B:</p>
          <div class="study-lab"><label>Di chuyển C trên cung lớn (tính từ B, theo độ)
            <input data-g9-arc type="range" min="15" max="225" step="15" value="120"></label>
            ${arc.html}<output aria-live="polite">${arc.readout}</output></div>
          <p>Khi C vẫn trên cung lớn, hai cạnh CA và CB đổi hướng nhưng cung bị chắn vẫn là cung nhỏ AmB. Vì thế góc ACB không đổi.</p>`),
    ],'Phần 2 · Câu 6 · Hai góc cùng chắn một cung'],
    ['7',1,[
      q('2.7',3,'Giá vé cáp treo núi Bà Đen',
        'Đếm số vé mỗi loại trong 40 người. Gọi hai ẩn là hai mức giá, cùng đơn vị nghìn đồng. “Rẻ hơn” cho biết hiệu nào?',
        r`<p>Gọi x là giá vé khứ hồi, y là giá vé một lượt, đơn vị nghìn đồng, x > y > 0. Có 5 người chỉ mua vé xuống nên 40 − 5 = 35 người mua vé khứ hồi.</p>
          \[\begin{cases}x-y=110,\\35x+5y=9450.\end{cases}\]
          <p>Nhân dòng đầu với 5 rồi cộng dòng sau. Hai hạng tử chứa y triệt tiêu. Ta được 40x = 550 + 9450 = 10000 nên x = 250, y = 140.</p>
          <p>Vậy <strong>vé khứ hồi 250.000 đồng, vé một lượt 140.000 đồng</strong>. Kiểm tra: 35 × 250 + 5 × 140 = 8750 + 700 = 9450 nghìn đồng.</p>
          <p>Có thể hiểu ngay phép cộng 550: nếu cả 40 người đi khứ hồi, 5 bạn cần trả thêm 5 × 110 nghìn đồng. Không nhân đôi giá một lượt vì đề đã cho riêng mức chênh.</p>`),
    ],'Phần 2 · Câu 7 · Giá vé'],
  ];
  const drills=[
    ['Với P ở câu 4, có được thay x = 0 vào kết quả rút gọn không?', 'Không. Mẫu x − √x trong đề gốc bằng 0 tại x = 0 nên biểu thức ban đầu không xác định.'],
    ['Nếu C chuyển sang cung nhỏ AmB, vẫn khác A và B, góc ACB mới bằng bao nhiêu?', 'Góc mới chắn cung lớn 360° − 120° = 240°, nên bằng một nửa, tức 120°.'],
    ['Cùng giá vé như câu 7, nếu 8 trong 40 người chỉ đi lượt xuống thì tổng chi là bao nhiêu?', 'So với 40 vé khứ hồi, giảm 8 × 110 = 880 nghìn đồng. Còn 10000 − 880 = 9120 nghìn, tức 9.120.000 đồng.'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
