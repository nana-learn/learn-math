// Nationwide #32. For the construction in II.5 use BC as the diameter,
// keeping the feet H on AC and K on AB as in the original scan.
function g9TaySonSector(angle,proof=false) {
  const a=angle*Math.PI/180, r=70, dx=r*Math.cos(a), y=222-r*Math.sin(a);
  const p={A:[160,222-r/Math.tan(a/2)],B:[90,222],C:[230,222],O:[160,222],K:[160-dx,y],H:[160+dx,y]};
  const labels={A:[160,p.A[1]-10],B:[74,230],C:[246,230],O:[160,243],K:[p.K[0]-15,y-4],H:[p.H[0]+15,y-4]};
  const line=names=>'M'+[...names].map(n=>p[n]).join('L');
  const arc=180-2*angle, area=String(arc/10).replace('.',',');
  const readout=`Góc A = ${angle}°. Góc KOH = ${arc}°. Diện tích quạt KOH = ${area}π cm².`;
  const caption=proof?'O là trung điểm BC. Hai đường cao cho hai góc vuông cùng nhìn đoạn BC.':'Giữ BC = 12 cm. Phần tô màu là hình quạt giới hạn bởi OK, OH và cung nhỏ KH.';
  const construction=proof?`<path class="guide" d="${line('BH')} ${line('CK')}"/>`:
    `<path d="${line('OK')}A70 70 0 0 1 ${p.H}Z" stroke="#096f70" fill="#c7ebe6" stroke-width="2"/>`;
  const html=g9PaperFigure(312,caption,p,labels,
    `<circle class="edge" cx="160" cy="222" r="70"/><path class="edge" d="${line('BACB')}"/>${construction}`);
  return {html,readout};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-sector]')) return;
  const lab=slider.closest('.study-lab');
  const {html,readout}=g9TaySonSector(slider.valueAsNumber);
  slider.setAttribute('aria-valuetext',`${slider.value}°`);
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_TAY_SON = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  function numberLine() {
    return g9PaperFigure(114,'Vòng tròn rỗng loại −1/2. Mọi số bên phải đều thỏa, chẳng hạn 0.',{}, {},
      path('M17 53H300 M65 48v10 M195 48v10')+path('M130 53H300l-13 -8m13 8l-13 8','#096f70',4)
      +'<circle cx="130" cy="53" r="7" stroke="#096f70" stroke-width="3" fill="white"/>'
      +text(65,84,'−1')+text(130,84,'−1/2')+text(195,84,'0')+text(215,31,'x > −1/2'));
  }
  function altitude() {
    return g9PaperFigure(208,'Trong tam giác vuông ABH, góc ABH cũng là góc ABC. AH đối diện góc B.',
      {A:[160,33],B:[46,166],C:[274,166],H:[160,166]},
      {A:[160,22],B:[31,180],C:[289,180],H:[160,187]},
      path('M46 166L160 33L274 166Z M148 166v-12h12')+path('M160 33V166','#096f70',3));
  }
  function wall() {
    return g9PaperFigure(249,'Kẻ NE song song MQ. Tam giác vuông NEP có cạnh ngang dài 6 m, cạnh đứng là phần cao thêm PE.',
      {A:[26,201],M:[98,201],N:[98,159],P:[266,61],Q:[266,201],E:[266,159]},
      {A:[16,218],M:[98,222],N:[85,148],P:[272,49],Q:[276,221],E:[282,165]},
      path('M26 201H266V61L98 159V201 M254 159v-12h12 M110 201v-12H98')
      +'<path class="guide" d="M26 201L98 159 M98 159H266"/>'
      +path('M98 159L266 61V159','#096f70',3)+text(131,187,'1,5 m')+text(183,225,'6 m')+text(291,118,'3,5 m')+text(158,149,'α'));
  }
  const {html:sector,readout}=g9TaySonSector(40);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const short=(n,lesson,topic,hint,result,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${result}.</strong> ${reason}</p>`);
  const groups=[
    ['I',3,[
      q('I.1',6,'Chia hai vế cho số âm',
        'Cộng 1 vào hai vế, rồi nhìn dấu hệ số của x trước khi chia.',
        r`<p><strong>A.</strong> Từ \(-2x-1\lt0\) suy ra \(-2x\lt1\). Chia cho −2 phải đổi chiều thành \(x&gt;-\tfrac12\). Thử x = 0 được −1 nhỏ hơn 0.</p>${numberLine()}`),
      short(2,2,'Tìm hệ vô nghiệm',
        'Tìm hai dòng mà sau khi nhân với các số thích hợp, vế trái trùng nhau nhưng vế phải khác nhau.',
        'D','Chia dòng đầu của D cho 2 được x − 2y = 3. Nhân cả hai vế với 3 thì 3x − 6y phải bằng 9, trong khi dòng sau cho 10. Cùng một biểu thức không thể nhận đồng thời hai giá trị ấy.'),
      short(3,1,'Đếm cặp nghiệm của một phương trình',
        'Tính 4x + 5y theo đúng thứ tự từng cặp. Đề hỏi số lượng cặp thỏa, không yêu cầu chọn riêng một cặp.',
        'C','Thế lần lượt: −4 + 0 = −4; 36 − 40 = −4; 16 − 20 = −4; 12 − 25 = −13. Chỉ ba cặp đầu thỏa mãn.'),
      short(4,5,'Điều kiện để nghiệm lớn hơn 1',
        'Rút x theo m trước. Điểm biên cho nghiệm đúng bằng 1 có được nhận không?',
        'B','Phương trình x − 3 = m + 2 cho x = m + 5. Điều kiện m + 5 > 1 tương đương m > −4. Khi m = −4 thì x = 1 nên loại.'),
      q('I.5a',11,'Tỉ số sin trong tam giác cân',
        'Dùng đường cao để tạo một tam giác vuông có góc B. Xác định cạnh huyền của tam giác nhỏ này.',
        r`${altitude()}<p><strong>Đúng.</strong> H nằm trên BC, AH vuông góc BC. Trong tam giác ABH vuông ở H, cạnh đối của góc B là AH và cạnh huyền là AB. Vậy \(\sin B=AH/AB\).</p>`),
      short('5b',11,'Tang của góc phụ',
        'Khi đổi góc B sang góc C, hai cạnh góc vuông đổi vai trò. Viết cả hai tỉ số qua AB, AC.',
        'Sai','Tam giác vuông tại A có cot B = AB/AC và tan C = AB/AC. Vậy tan C = 2. Giá trị 1/2 là tan B, không phải tan C.'),
      short('5c',15,'Độ dài cung 30°',
        'Tính chu vi khi bán kính là 4 cm. Cung 30° chiếm phần nào của cả vòng?',
        'Đúng',r`Chu vi là \(2\pi\cdot4=8\pi\) cm. Cung chiếm 30/360 = 1/12 vòng, nên dài \(8\pi/12=2\pi/3\) cm.`),
      short('5d',13,'Nằm trong, trên hay ngoài đường tròn?',
        'So sánh từng khoảng cách với 3 cm. Vì các độ dài không âm, có thể so sánh bình phương.',
        'Sai','OA² = 10 > 9 nên OA > 3, tức A ở ngoài. OB = 3 đúng bằng bán kính nên B nằm trên đường tròn, không ở trong.'),
      short(6,10,'Giải phương trình lập phương',
        'Lấy căn bậc ba hai vế. Không dùng dấu ± của bài bình phương.',
        r`\(x=-\sqrt[3]3\)`,r`Vì \((-\sqrt[3]3)^3=-3\) nên nghiệm này thỏa. Không viết x = −3 vì (−3)³ = −27.`),
      short(7,9,'Đưa hệ số vào căn',
        'Hệ số 5 dương. Khi đi vào căn bậc hai, nó phải được nâng lên lũy thừa nào?',
        r`\(\sqrt{50}\)`,r`Viết \(5\sqrt2=\sqrt{5^2\cdot2}\). Số dưới căn mới là 25 × 2 = 50, không phải 10.`),
      short(8,9,'Trục căn thức ở mẫu',
        'Nhân cả tử và mẫu với cùng một số để biến √5 ở mẫu thành số nguyên.',
        r`\(\frac{3\sqrt5}{10}\)`,r`Nhân tử và mẫu với \(\sqrt5\). Tử thành \(3\sqrt5\), mẫu là \(2\cdot5=10\).`),
      short(9,10,'Căn bậc ba của một lập phương',
        'So sánh quy tắc căn bậc ba với căn bậc hai của bình phương. Quy tắc nào cần giá trị tuyệt đối?',
        r`\(2-\sqrt{15}\)`,r`Với mọi số thực u, \(\sqrt[3]{u^3}=u\). Ở đây u âm vì 15 > 4, vẫn phải giữ nguyên dấu.`),
    ],'I · Chọn đáp án, đúng sai và trả lời ngắn'],
    ['1',1.5,[
      q('II.1a',4,'Phương trình tích',
        'Xét riêng trường hợp từng thừa số bằng 0. Không chia cho x − 3.',
        r`<p>Từ x − 3 = 0 được x = 3. Từ 2x + 1 = 0 được x = −1/2. Mỗi số đều làm một thừa số bằng 0, nên <strong>nghiệm là 3 và −1/2</strong>.</p>`),
      q('II.1b',2,'Giải hệ bằng cộng đại số',
        'Nhân cả hai vế của dòng thứ hai với 2. Tìm hai hệ số đối nhau rồi cộng từng vế.',
        r`<p>Dòng thứ hai thành −2x + 4y = 6. Cộng với 2x − 3y = −5 được y = 1. Thế vào −x + 2y = 3 được −x + 2 = 3, tức x = −1.</p>
          <p>Thử <strong>(−1; 1)</strong>: dòng đầu cho −2 − 3 = −5, dòng sau cho 1 + 2 = 3.</p>`),
      q('II.1c',6,'Hai hạng tử bậc hai triệt tiêu',
        'Khai triển bình phương trước. Đừng bỏ hạng tử giữa và phải nhân cả ba hạng tử với −3.',
        r`<p>Tích đầu là \(12x^2-4x\). Bình phương \((2x+5)^2=4x^2+20x+25\). Sau khi nhân với −3, các hạng tử bậc hai triệt tiêu:</p>
          \[\begin{aligned}-4x-60x-75&\ge-11,\\-64x&\ge64,\\x&\le-1.\end{aligned}\]
          <p>Chia cho −64 nên đổi chiều. Thử ở biên x = −1: vế trái là 16 − 27 = −11, đúng dấu bằng.</p>`),
    ],'II · Bài 1 · Giải phương trình, hệ và bất phương trình'],
    ['2',1.5,[
      q('II.2.1',8,'Tích hai căn có biểu thức liên hợp',
        'Kiểm tra hai biểu thức dưới căn không âm. Ghép hai căn rồi dùng hiệu hai bình phương.',
        r`<p>Vì 14² > 27 nên cả \(14-\sqrt{27}\) và \(14+\sqrt{27}\) đều dương. Tích hai biểu thức này bằng \(14^2-27=169\).</p>
          <p>Vậy tích hai căn là \(\sqrt{169}=\) <strong>13</strong>, không lấy −13.</p>`),
      q('II.2.2a',9,'Quy đồng rồi rút gọn A',
        'Đặt t = √x. Mẫu x − 4 là tích (t − 2)(t + 2). Cần nhân tử của phân thức đầu với thừa số nào?',
        r`<p>Ta có t ≥ 0, t ≠ 2. Giữ nguyên hai điều kiện này khi rút gọn:</p>
          \[\begin{aligned}A&=\frac{2(t+2)+t-10}{(t-2)(t+2)}\\&=\frac{3(t-2)}{(t-2)(t+2)}\\&=\frac3{t+2}.\end{aligned}\]
          <p>Vậy <strong>\(A=3/(\sqrt x+2)\)</strong>, với x ≥ 0, x ≠ 4. Thử x = 0: biểu thức gốc cho −1 + 10/4 = 3/2, đúng với dạng mới.</p>`),
      q('II.2.2b',6,'Số nguyên lớn nhất thỏa bất đẳng thức nghiêm',
        'Nhân A đã rút gọn với B. Xét dấu của mẫu trước khi nhân chéo và chú ý đề không có dấu bằng.',
        r`<p>Đặt t = √x, t ≥ 0, t ≠ 2. Tích \(AB=(t-5)/(t+2)\). Mẫu dương nên</p>
          \[\begin{aligned}2(t-5)&\lt t+2,\\t&\lt12.\end{aligned}\]
          <p>Hai vế không âm nên bình phương được \(0\le x\lt144\), tiếp tục loại 4. Số nguyên lớn nhất là <strong>x = 143</strong>. Nếu x = 144 thì tích bằng 7/14 = 1/2, không thỏa.</p>`),
    ],'II · Bài 2 · Căn thức'],
    ['3',1.5,[
      q('II.3a',3,'Vở và bút của hai lớp',
        'Lập hai cột: mỗi bạn góp tổng cộng bao nhiêu vật phẩm, và số vở nhiều hơn số bút bao nhiêu? Hai cột đó tạo hai phương trình.',
        r`<p>Gọi x, y lần lượt là số học sinh 9A, 9B, đều nguyên dương. Đếm theo từng học sinh:</p>
          <table class="dispersion"><tr><th>Lớp</th><th>Tổng</th><th>Vở trừ bút</th></tr>
          <tr><th>9A</th><td>6 + 3 = 9</td><td>6 − 3 = 3</td></tr>
          <tr><th>9B</th><td>5 + 4 = 9</td><td>5 − 4 = 1</td></tr></table>
          <p>Cả hai lớp góp 738 vật phẩm. Số vở vượt số bút 166 nên</p>
          \[\begin{cases}9x+9y=738,\\3x+y=166.\end{cases}\]
          <p>Chia dòng đầu cho 9 được x + y = 82. Trừ dòng này khỏi dòng sau: 2x = 84 nên x = 42, y = 40. Vậy <strong>9A có 42 bạn, 9B có 40 bạn</strong>.</p>
          <p>Kiểm tra: có 6 × 42 + 5 × 40 = 452 quyển vở và 3 × 42 + 4 × 40 = 286 bút. Tổng là 738, hiệu là 166.</p>`),
      q('II.3b',5,'Xét dấu hiệu hai biểu thức',
        'Lấy biểu thức đầu trừ biểu thức sau, đặt nhân tử chung để xuất hiện a − b.',
        r`<p>Gọi hai biểu thức theo thứ tự là U, V. Khi bỏ ngoặc của V, cả hai hạng tử đổi dấu:</p>
          \[\begin{aligned}U-V&=-18a-6b+18b+6a\\&=-12(a-b).\end{aligned}\]
          <p>Vì a > b, hiệu a − b dương. Nhân với −12 cho số âm, nên <strong>\(-18a-6b\lt-18b-6a\)</strong>.</p>`),
    ],'II · Bài 3 · Lập hệ và so sánh'],
    ['4',1.5,[
      q('II.4a',11,'Ghép các góc phụ nhau',
        'Tìm hai cặp góc có tổng 90°. Đổi sin của một góc trong mỗi cặp thành cos của góc còn lại.',
        r`<p>Ghép 15° với 75°, 32° với 58°. Chẳng hạn sin 75° = cos 15° nên</p>
          \[\begin{aligned}&\sin^2 15^\circ+\sin^2 75^\circ\\&=\sin^2 15^\circ+\cos^2 15^\circ=1.\end{aligned}\]
          <p>Cặp 32° và 58° cũng cho 1. Còn lại \(\sin^2 45^\circ=1/2\), nên tổng là <strong>5/2</strong>.</p>`),
      q('II.4b',12,'Góc và chiều dài mép tường',
        'Kẻ đường ngang từ N cắt PQ tại E. Độ cao cần đưa vào tam giác vuông là cả cạnh PQ hay phần chênh giữa hai đầu tường?',
        r`${wall()}<p>Tứ giác MNEQ là hình chữ nhật. NE = MQ = 6 m và QE = MN = 1,5 m. Vậy PE = 5 − 1,5 = 3,5 m.</p>
          <p>Do NE song song MQ nên góc PNE bằng α. Trong tam giác vuông NEP, \(\tan\alpha=3{,}5/6=7/12\). Dùng chế độ độ, ta được α ≈ 30,256°, làm tròn thành <strong>30°</strong>.</p>
          <p>Dùng hai cạnh đã biết, không dùng góc đã làm tròn: \(PN=\sqrt{6^2+3{,}5^2}\) m, xấp xỉ 6,946 m. Đến mét là <strong>7 m</strong>.</p>`),
    ],'II · Bài 4 · Tỉ số lượng giác'],
    ['5',1,[
      q('II.5a',29,'Đường tròn qua B, K, H, C',
        'Mỗi đường cao tạo ra một tam giác vuông có cùng cạnh huyền. Trung điểm cạnh huyền cách đều những điểm nào?',
        r`${g9TaySonSector(52,true).html}<p>Gọi O là trung điểm BC. Vì K thuộc AB và CK vuông góc AB nên tam giác BKC vuông tại K. Tương tự, tam giác BHC vuông tại H.</p>
          <p>Trong cả hai tam giác, O là trung điểm cạnh huyền. Do đó OK = OH = OB = OC = BC/2. Vậy bốn điểm cùng thuộc <strong>đường tròn đường kính BC</strong>. Phần này chưa cần số đo góc A hoặc điều kiện cân.</p>`),
      q('II.5b',15,'Từ góc ở đỉnh đến diện tích hình quạt',
        'Góc A không phải góc ở tâm. Nối OK, OH. Tìm hai góc ngoài phần quạt trên nửa đường tròn rồi trừ khỏi 180°.',
        r`<p>O là trung điểm BC nên bán kính bằng 6 cm. Tam giác ABC cân tại A có hai góc đáy bằng (180° − 40°)/2 = 70°.</p>
          <ol><li>OB = OK nên tam giác OBK cân tại O. Hai góc đáy bằng 70°, vậy góc BOK bằng 40°. Tương tự, góc HOC bằng 40°.</li>
          <li>Trên nửa đường tròn, góc KOH bằng 180° − 40° − 40° = 100°. Quạt cần tìm chiếm 100/360 hình tròn.</li></ol>
          \[S=\frac{100}{360}\pi\cdot6^2=10\pi\ \text{cm}^2.\]
          <div class="study-lab"><label>Thử thay góc A từ 40° đến 80°
            <input data-g9-sector type="range" min="40" max="80" step="2" value="40" aria-valuetext="40°"></label>
            ${sector}<output aria-live="polite">${readout}</output></div>
          <p>Mỗi khi góc A tăng 2°, cả BOK và HOC đều tăng 2° nên KOH giảm 4°. Mô hình chỉ đổi góc A để so sánh; đề gốc dùng 40°.</p>
          <p>Thử lại với <a href="#/g/9/lesson/g9-hk1-2025-2026-dong-giang-000">Đông Giang · III.5</a>. Điểm I, K bên đó lần lượt đóng vai trò K, H ở đây.</p>`),
    ],'II · Bài 5 · Hai đường cao và hình quạt'],
  ];
  const drills=[
    ['Nếu II.2.2b thay dấu nhỏ hơn bằng nhỏ hơn hoặc bằng thì số nguyên lớn nhất là bao nhiêu?', 'Lấy thêm t = 12 nên nhận x = 144. Vẫn loại x = 4.'],
    ['Giữ 738 vật phẩm và cách góp, nhưng số vở nhiều hơn bút 170. Lớp 9A có mấy bạn?', 'Vẫn có x + y = 82. Từ 3x + y = 170 suy ra 2x = 88 nên 9A có 44 bạn, 9B có 38 bạn.'],
    ['Nếu góc A bằng 60° và BC vẫn dài 12 cm, diện tích quạt nhỏ KOH bằng bao nhiêu?', r`Góc KOH bằng 180° − 2 × 60° = 60°. Một phần sáu hình tròn bán kính 6 cm có diện tích \(6\pi\) cm².`],
  ];
  return {groups,drills};
})();
