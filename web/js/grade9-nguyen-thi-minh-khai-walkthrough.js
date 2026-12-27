// Nationwide #39, Thanh Khê, Đà Nẵng. Keep x = 0 in 15.2 and exclude the
// original zero divisor at x = 4 even though the simplified expression exists.
function g9SquareTest(t) {
  const x=t*t, prefix=`t = ${t}, x = ${x}. `;
  if(x===1) return prefix+'Loại: mẫu x − 1 bằng 0.';
  if(x===4) return prefix+'Loại: số chia bằng 0.';
  const result=(t+2)/(t-1);
  return prefix+`P = ${t}. Tỉ số là ${t+2}/(${t-1})`+(Number.isInteger(result)?` = ${result}, nhận.`:', không nguyên nên loại.');
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-squares]')) return;
  slider.closest('.study-lab').querySelector('output').textContent=g9SquareTest(slider.valueAsNumber);
});

const G9_NGUYEN_THI_MINH_KHAI = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
  function rightTriangle(altitude) {
    const p={A:[124,54],B:[52,150],C:[252,150],H:[124,150]};
    const labels={A:[121,36],B:[38,164],C:[267,164]};
    let drawing=path('M52 150L124 54L252 150Z M116.8 63.6l9.6 7.2 7.2 -9.6');
    if(altitude) {
      labels.H=[124,173];
      drawing+=path('M124 54V150 M112 150v-12h12','#096f70')+text(210,139,'α');
    } else drawing+=text(76,94,'c')+text(203,96,'b')+text(152,172,'a');
    return g9PaperFigure(193,altitude?'Hai tam giác ABH và ABC có chung góc B, nhưng cạnh huyền lần lượt là AB và BC.':'Đứng ở góc B: cạnh kề AB = c, cạnh đối AC = b, cạnh huyền BC = a.',p,labels,drawing);
  }
  function doubleRadius() {
    return g9PaperFigure(175,'Ví dụ hai quạt 90° cùng góc ở tâm. Khi bán kính gấp đôi, diện tích gấp bốn.',{}, {},
      path('M36 132V82A50 50 0 0 1 86 132Z','#096f70','#c7ebe6')
      +path('M170 132V32A100 100 0 0 1 270 132Z','#096f70','#c7ebe6')
      +text(61,155,'R')+text(220,155,'2R')+text(50,117,'S₁')+text(205,95,'4S₁'));
  }
  function flag() {
    const x=72+200/Math.tan(48*Math.PI/180);
    return g9PaperFigure(277,'AB là cột cờ, BC là bóng trên mặt đất. Cạnh đã biết AB nằm đối diện góc 48° tại C.',
      {A:[72,34],B:[72,234],C:[x,234]},{A:[56,31],B:[57,248],C:[x+15,246]},
      path(`M72 34V234H${x}Z M72 222h12v12`)+path('M72 34l44 13 -44 13Z','#a63f1c','#f7cdc5')
      +text(39,147,'12 m')+text(164,258,'?')+text(x-44,218,'48°'));
  }
  function sector() {
    const a=72*Math.PI/180,x=147+103*Math.cos(a),y=129-103*Math.sin(a);
    return g9PaperFigure(255,'Dựng OA và OB dài 10 cm với góc AOB bằng 72°. Nối A, B bằng cung nhỏ tâm O, không thay cung bằng đoạn thẳng.',
      {A:[250,129],B:[x,y],O:[147,129]},{A:[267,134],B:[x+7,y-11],O:[134,142]},
      '<circle class="guide" cx="147" cy="129" r="103"/>'
      +path(`M147 129L${x} ${y}A103 103 0 0 1 250 129Z`,'#096f70','#c7ebe6')+text(196,105,'72°')+text(201,150,'10 cm'));
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason,drawing='')=>q(`I.${n}`,lesson,topic,hint,`${drawing}<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',3,[
      mc(1,1,'Thế cặp (−2; 1) vào hệ','Thế x = −2, y = 1. Chỉ cần một dòng sai là loại được hệ đó.',
        'B','Dòng đầu của B cho −3 × (−2) − 2 × 1 = 4. Dòng sau cho 2 × (−2) + 3 = −1. Cả hai cùng đúng. Ở A, C, D, ngay dòng đầu đã không thỏa.'),
      mc(2,3,'Tìm hệ số bằng cách đếm nguyên tử','Đếm số nguyên tử O trước, rồi kiểm tra số nguyên tử C ở hai vế.',
        'C','Vế trái có 2 nguyên tử O, vế phải có y nên y = 2. Đếm C được 1 + x = y, suy ra x = 1. Hai hệ số nguyên dương theo thứ tự là (1; 2).'),
      mc(3,10,'Cạnh thùng hình lập phương','Đổi lít thành dm³ rồi tìm số có lập phương bằng 1 331.',
        'B','Thể tích là 1 331 dm³. Vì 11 × 11 × 11 = 1 331 nên cạnh thùng là 11 dm.'),
      mc(4,9,'Đưa x dương vào dấu căn','Vì x dương, có thể viết x thành căn bậc hai của số nào?',
        'B',r`\(x=\sqrt{x^2}\) khi x > 0, do đó \(x\sqrt5=\sqrt{5x^2}\). Hệ số vào trong dấu căn phải được bình phương.`),
      mc(5,12,'Tìm hệ thức sai về các cạnh','Đề hỏi khẳng định sai. Gắn từng chữ a, b, c vào hình rồi viết cos B theo cạnh kề.',
        'D','Ta có a cos B = c, còn b = a sin B. D không phải hệ thức đúng cho mọi tam giác vuông. Ba hệ thức còn lại đúng: c = a sin C, cot B = c/b và a² = b² + c².',rightTriangle(false)),
      mc(6,11,'Tỉ số HB/AB và góc phụ','Chuyển sang tam giác ABH vuông tại H. Góc ABH cũng là góc B của tam giác lớn.',
        'A','Trong tam giác ABH, cạnh HB kề góc B và AB là cạnh huyền nên HB/AB = cos B. Mà B và C phụ nhau nên cos B = sin C = sin α.',rightTriangle(true)),
      mc(7,11,'Dùng máy tính ở chế độ độ','Chọn DEG trước khi tính cos 80°. Xem chữ số thứ tư sau dấu phẩy.',
        'B','cos 80° ≈ 0,173648. Chữ số thứ tư là 6 nên làm tròn đến phần nghìn được 0,174. Có thể đối chiếu bằng sin 10°.'),
      mc(8,12,'Tìm cạnh kề từ cạnh đối','Với góc α tại C, xét cot α. Cạnh nào nằm ở tử, cạnh nào ở mẫu?',
        'D','AC kề góc C, AB đối diện C nên cot α = AC/AB, tức AC = AB × cot α. Dùng BC là cạnh huyền thì phải nhân với cos α.'),
      mc(9,13,'Điểm nằm hẳn bên trong đường tròn','Tách trường hợp điểm ở trên đường biên khỏi trường hợp ở trong.',
        'B',r`Điểm P ở trong khi \(d=OP\lt R\). Nếu d = R, P ở ngay trên đường biên nên không nhận. Đề chỉ hỏi về vị trí của điểm P.`),
      mc(10,14,'Tìm số đo cung lớn AnB','Góc ở tâm cho số đo cung nhỏ. Hai cung AB ghép lại thành bao nhiêu độ?',
        'C','Cung nhỏ AB có số đo 120°, nên cung lớn AnB có số đo 360° − 120° = 240°. Kết quả lớn hơn 180°, phù hợp tên cung.'),
      mc(11,15,'Tính độ dài cung 60°','Đọc phương án ở đầu trang 2. Cung 60° chiếm bao nhiêu phần chu vi?',
        'C','Cả vòng dài 2π × 9 = 18π cm. Cung chiếm 60/360 = 1/6 vòng nên dài 3π cm.'),
      mc(12,15,'So sánh diện tích hai hình quạt','Giữ nguyên góc tức là giữ nguyên tỉ phần hình tròn. Đổi R thành 2R trong công thức diện tích.',
        'B','Hai diện tích có cùng thừa số nπ/360. Vì (2R)² = 4R² nên S₂ = 4S₁. Chỉ độ dài cung mới tăng gấp đôi.',doubleRadius()),
    ],'Phần I · Trắc nghiệm'],
    ['13',1.5,[
      q('13a',4,'Giải phương trình tích','Tích bằng 0 khi ít nhất một thừa số bằng 0. Tách thành hai phương trình bậc nhất.',
        r`<p>Từ 2x + 1 = 0 được 2x = −1, tức x = −1/2. Từ 3x − 9 = 0 được 3x = 9, tức x = 3. Vậy <strong>x = −1/2 hoặc x = 3</strong>. Thử mỗi nghiệm đều có một thừa số bằng 0.</p>`),
      q('13b',4,'Đối chiếu nghiệm sau khi khử mẫu','Đặt điều kiện cho cả hai thừa số của mẫu chung. Chỉ sau đó mới nhân hai vế để loại mẫu.',
        r`<p>Điều kiện x ≠ 1 và x ≠ −1/2. Nhân hai vế với (x − 1)(2x + 1). Vế trái trở thành</p>
          \[\begin{aligned}&2x(2x+1)\\&\quad+(3x+1)(x-1)\\&=4x^2+2x+3x^2-2x-1\\&=7x^2-1.\end{aligned}\]
          <p>Vế phải là \(7x^2+2x\), nên −1 = 2x. Giá trị duy nhất x = −1/2 làm mẫu 2x + 1 bằng 0, phải loại. Phương trình <strong>vô nghiệm</strong>.</p>`),
      q('13c',6,'Hiệu hai bình phương trong bất phương trình','Nhận ra tích (2x − 3)(2x + 3). Nhân kết quả với 3 trước khi trừ hai vế cho 12x².',
        r`<p>Vế trái bằng \(3(4x^2-9)=12x^2-27\). Trừ 12x² ở cả hai vế, được −27 > 2x. Chia cho 2 dương: <strong>\(x\lt-27/2\)</strong>. Khi x = −27/2, hai vế bằng nhau nên không lấy.</p>`),
    ]],
    ['14',1,[
      q('14',3,'Thu gom hai loại giấy qua hai đợt','Đặt ẩn theo khối lượng đợt 1. Ở đợt 2, phân biệt tăng 10% với giảm 10% rồi mới nhân với giá từng loại.',
        r`<p>Gọi x và y là số kg giấy loại A và B trong đợt 1, đều không âm. Đợt 1 có 600 kg. Đợt 2 có 1,1x kg loại A và 0,9y kg loại B.</p>
          <p>Tính theo nghìn đồng với giá mỗi kg không đổi. Loại A thu 3 × 1,1x = 3,3x; loại B thu 2 × 0,9y = 1,8y. Ta được</p>
          \[\begin{cases}x+y=600,\\3{,}3x+1{,}8y=1680.\end{cases}\]
          <p>Trừ 1,8 lần dòng đầu khỏi dòng sau: 1,5x = 1680 − 1080 = 600. Suy ra <strong>đợt 1 có 400 kg loại A và 200 kg loại B</strong>.</p>
          <p>Kiểm tra: đợt 2 bán 440 kg và 180 kg. Tiền thu 440 × 3 + 180 × 2 = 1680 nghìn đồng. Hai tỉ lệ 10% không triệt tiêu vì tính trên hai lượng khác nhau.</p>`),
    ]],
    ['15.1',1,[
      q('15.1a',7,'Chọn dấu khi bỏ căn','So sánh √3 với 1. Căn bậc hai của bình phương một hiệu có nhất thiết bằng hiệu đó không?',
        r`<p>Vì √3 > 1 nên 1 − √3 âm. Do đó \(A=|1-\sqrt3|=\) <strong>\(\sqrt3-1\)</strong>. Kết quả không âm, đúng như một căn số học.</p>`),
      q('15.1b',8,'Tách tích và thương của các căn','Hai căn ngoài cùng có thừa số chung √3. Với phân thức ở giữa, đưa thương 18/2 vào trong cùng dấu căn.',
        r`<p>Ta có \(2\sqrt{27}=6\sqrt3\), \(5\sqrt{48}=20\sqrt3\). Phần bị trừ là \(6\sqrt{18}/\sqrt2=6\sqrt9=18\).</p>
          <p>Cộng các hạng tử cùng loại được <strong>\(B=26\sqrt3-18\)</strong>. Không đưa số 18 vào hệ số của √3.</p>`),
    ]],
    ['15.2',1.5,[
      q('15.2a',9,'Rút gọn phép chia có căn','Ngoài điều kiện của căn và mẫu, phải kiểm tra phân thức dùng làm số chia có bằng 0 không.',
        r`<p>Điều kiện x ≥ 0, x ≠ 1 vì có mẫu x − 1. Ngoài ra √x − 2 phải khác 0 nên <strong>x ≠ 4</strong>. Đặt t = √x, khi đó t ≥ 0, t ≠ 1 và t ≠ 2.</p>
          <p>Gộp hai phân thức cùng mẫu trong ngoặc và nhân nghịch đảo của số chia:</p>
          \[\begin{aligned}P&=\frac{t^2-2t}{t^2-1}\cdot\frac{t^2-1}{t-2}\\&=\frac{t(t-2)}{t-2}=t.\end{aligned}\]
          <p>Vậy <strong>\(P=\sqrt x\)</strong> trên miền đã nêu. Không khôi phục hai giá trị 1 và 4 sau khi rút gọn.</p>`),
      q('15.2b',9,'Số chính phương cho thương nguyên','Đặt t = √x là số nguyên không âm. Tách tử thành (t − 1) + 3. Khi tìm ước của 3, nhớ cả ước âm.',
        r`<p>Do x là số chính phương nhỏ hơn 50, t = √x là một trong các số từ 0 đến 7. Biểu thức ban đầu loại t = 1 và t = 2. Với P = t:</p>
          \[\frac{P+2}{P-1}=1+\frac3{t-1}.\]
          <p>Muốn thương nguyên thì t − 1 là một trong −3, −1, 1, 3. Suy ra t có thể là −2, 0, 2, 4. Loại −2 vì t không âm, loại 2 vì số chia của P bằng 0.</p>
          <p>Còn t = 0 hoặc 4, nên <strong>x = 0 hoặc x = 16</strong>. Số 0 là số chính phương vì 0 = 0². Thử lại, hai thương tương ứng là −2 và 2.</p>
          <div class="study-lab"><label>Thử t từ 0 đến 7, với x = t²<input type="range" min="0" max="7" value="2" data-g9-squares></label>
            <output aria-live="polite">${g9SquareTest(2)}</output></div>`),
    ]],
    ['16',1,[
      q('16',12,'Tính bóng khi biết chiều cao','Chiều cao cột cờ đối diện góc 48°. Bóng cần tìm là cạnh kề nên phải nhân hay chia cho tang?',
        r`${flag()}<p>Tam giác ABC vuông tại B. Theo góc C, tan 48° = AB/BC. Suy ra</p>
          \[BC=\frac{12}{\tan48^\circ}\approx10{,}80485\ \text{m}.\]
          <p>Đến phần mười, bóng dài <strong>10,8 m</strong>. Kiểm tra: góc lớn hơn 45° nên cạnh đối 12 m dài hơn bóng.</p>`),
    ]],
    ['17',1,[
      q('17',15,'Vẽ hình quạt và tính diện tích kim loại','Dùng thước đo góc để dựng hai bán kính. So sánh 72° với một vòng rồi lấy đúng phần diện tích hình tròn.',
        r`${sector()}<p><strong>Vẽ:</strong> chọn tâm O, vẽ tia OA, đặt thước tại O để dựng tia OB tạo với OA góc 72°. Lấy OA = OB = 10 cm (hoặc vẽ thu nhỏ theo tỉ lệ). Dùng compa tâm O vẽ cung nhỏ AB.</p>
          <p><strong>Tính:</strong> góc quạt chiếm 72/360 = 1/5 vòng, nên diện tích là \(\pi\cdot10^2/5=20\pi\) cm². Dùng π ≈ 3,14 theo đề được <strong>62,8 cm²</strong>.</p>
          <p>Cùng diện tích 20π cm² nhưng <a href="#/g/9/lesson/g9-hk1-2025-2026-dang-tan-tai">Đặng Tấn Tài · Bài 5</a> yêu cầu dùng π trên máy tính và làm tròn đến hàng phần trăm. Đọc riêng yêu cầu của mỗi đề.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu đợt 1 có 300 kg mỗi loại, đợt 2 thu bao nhiêu tiền với cùng cách thay đổi?', 'Đợt 2 có 330 kg loại A và 270 kg loại B. Tổng tiền là 330 × 3 + 270 × 2 = 1530 nghìn đồng.'],
    ['Ở 15.2b, nếu yêu cầu x là số chính phương dương thì đáp án thay đổi ra sao?', 'Loại x = 0, còn x = 16. x = 4 vẫn không dùng được vì P ban đầu là phép chia cho 0.'],
    ['Vẫn quạt 72°, nếu giảm bán kính từ 10 cm xuống 5 cm, diện tích bằng bao nhiêu với π ≈ 3,14?', 'Bán kính giảm một nửa nên diện tích còn một phần tư: 62,8/4 = 15,7 cm².'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
