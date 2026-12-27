// Nationwide #41. The exam asks for a threshold, not a rule for reporting
// grades. Compare the exact weighted mean with a one-decimal display.
function g9WeightedMean(tenths) {
  const total=480+3*tenths;
  const comma=s=>s.replace('.',',');
  const raw=total/90,display=comma(raw.toFixed(1));
  const value=total%9===0?`= ${display}`:`≈ ${comma(raw.toFixed(3))}`;
  return `Cuối kì ${comma((tenths/10).toFixed(1))}. Trung bình ${value}. ${total>=720?'Đạt':'Chưa đạt'} ngưỡng trước khi làm tròn. Hiển thị một chữ số thập phân: ${display}.`;
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-mean]')) return;
  slider.closest('.study-lab').querySelector('output').textContent=g9WeightedMean(Math.round(slider.valueAsNumber*10));
});

const G9_DO_DANG_TUYEN = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none"/>`;
  const tan=a=>Math.tan(a*Math.PI/180);
  function triangle() {
    return g9PaperFigure(224,'Đối với góc N, cạnh MP là cạnh đối và MN là cạnh kề.',
      {P:[64,34],M:[64,178],N:[256,178]},{P:[51,25],M:[51,193],N:[270,193]},
      path('M64 34V178H256Z M64 165h13v13')+text(45,111,'3')+text(160,201,'4')+text(217,165,'?'));
  }
  function sides() {
    const h=230*Math.cos(55*Math.PI/180),w=230*Math.sin(55*Math.PI/180);
    return g9PaperFigure(232,'AC là cạnh huyền. Từ góc A, cạnh kề AB được tính bằng cos, cạnh đối BC được tính bằng sin.',
      {A:[255,181-h],B:[255,181],C:[255-w,181]},{A:[266,181-h-11],B:[269,196],C:[255-w-14,193]},
      path(`M255 181V${181-h}L${255-w} 181Z M243 181v-12h12`)+text(230,98,'55°')+text(133,107,'8 cm')
      +text(279,131,'AB')+text(162,208,'BC'));
  }
  function instrument() {
    const x=40,x2=40+234*(1-tan(28)/tan(40)),y=171,ground=y+(x2-x)/2,top=y-234*tan(28);
    const p={A:[x,y],B:[x,ground],C:[x2,y],D:[x2,ground],P:[274,top],E:[274,y],F:[274,ground]};
    return g9PaperFigure(259,'A, C là hai vị trí ống ngắm ngang với E, cao hơn mặt đất 1,5 m. Tính PE rồi mới cộng EF.',p,
      {A:[23,168],B:[28,ground+17],C:[x2-13,161],D:[x2,ground+21],P:[284,top-11],E:[288,175],F:[288,ground+10]},
      path(`M${p.A}L${p.B} ${p.F} ${p.P} ${p.A} M${p.C}L${p.D} M${p.A}H274 M262 171v-12h12`)
      +path(`M${p.C}L${p.P}`,'#096f70')+text(77,163,'28°')+text(x2+36,160,'40°')+text((x+x2)/2,ground+20,'3 m')
      +text(73,200,'1,5 m')+text(291,109,'h'));
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',3,[
      mc(1,1,'Nhận diện phương trình bậc nhất hai ẩn','Tìm phương trình chỉ có hai ẩn ở bậc nhất và không có tích hai ẩn.',
        'C','2x + y = 0 có dạng ax + by = c với a = 2, b = 1, c = 0. A chứa x², B có xy, D có thêm z.'),
      mc(2,1,'Kiểm tra cặp nghiệm','Từ 2x + y = 0, hãy rút y theo x rồi kiểm tra từng cặp.',
        'A','Ta cần y = −2x. Khi x = −1 thì y = 2. Thử lại 2 × (−1) + 2 = 0. Các cặp còn lại cho vế trái lần lượt là 3, 4 và 5.'),
      mc(3,10,'Căn bậc ba của 27','Tìm số mà lập phương của nó bằng 27. Số âm có thể cho lập phương dương không?',
        'B','3³ = 27 nên căn bậc ba của 27 là 3. Không nhận −3 vì (−3)³ = −27.'),
      mc(4,11,'Côsin của góc A','Góc vuông ở B nên cạnh đối diện B là cạnh huyền. Trong hai cạnh còn lại, cạnh nào kề góc A?',
        'A','AC là cạnh huyền, AB là cạnh kề của góc A. Vì thế cos A = AB/AC. Tỉ số BC/AC là sin A.'),
      mc(5,11,'Ba tỉ số lượng giác đặc biệt','Hai góc 30° và 60° phụ nhau. Nhớ thêm giá trị của tang trong tam giác vuông cân.',
        'B','sin 30° = cos 60° = 1/2. Trong tam giác vuông cân, hai cạnh góc vuông bằng nhau nên tan 45° = 1. Tổng M = 1/2 + 1/2 + 1 = 2.'),
      mc(6,13,'Trục đối xứng của đường tròn','Thử một đường thẳng bất kì đi qua tâm. Phép đối xứng có làm đổi khoảng cách đến tâm không?',
        'C','Đối xứng qua mỗi đường thẳng đi qua tâm đều đưa đường tròn về chính nó. Có vô số đường như vậy.'),
      mc('7a',6,'Kiểm tra dạng bất phương trình','Đối chiếu với dạng ax + b > 0. Kiểm tra xem hệ số a có bằng 0 không.',
        'Đúng','Bất phương trình 2x − 1 > 0 có một ẩn x ở bậc nhất với hệ số 2 khác 0.'),
      mc('7b',5,'Cộng cùng một số vào hai vế','Khi nào phải đổi chiều bất đẳng thức? Cộng 1 có thuộc trường hợp ấy không?',
        'Sai','Cộng 1 vào hai vế giữ nguyên chiều. Phải được 2x > 1, không phải 2x nhỏ hơn 1.'),
      mc('7c',6,'Thử giá trị x = 2','Thế 2 vào vế trái của bất phương trình ban đầu rồi so sánh với 0.',
        'Đúng','Ta có 2 × 2 − 1 = 3 > 0 nên x = 2 là một nghiệm. Tập nghiệm đầy đủ là x > 1/2.'),
      q('I.8',7,'Căn của bình phương với x dương','Viết 4x² thành bình phương của 2x rồi xét dấu của 2x.',
        r`<p>\(\sqrt{4x^2}=|2x|=2x\) vì x > 0. Chia tiếp cho 2 được <strong>x</strong>. Nếu không biết dấu x, kết quả phải viết |x|.</p>`),
      q('I.9',11,'Hai góc nhọn phụ nhau','Tam giác HQK vuông tại H. Liên hệ góc Q và góc K.',
        r`<p>Q + K = 90° nên cos Q = sin K = <strong>3/7</strong>. Có thể nhìn trực tiếp: cả hai tỉ số đều bằng HQ/QK.</p>`),
      q('I.10',11,'Tìm góc từ hai cạnh góc vuông','Với góc N, hãy viết tỉ số MP/MN. Dùng hàm ngược của tang ở chế độ DEG.',
        r`${triangle()}<p>tan N = 3/4 nên N ≈ 36,8699°. Làm tròn đến độ được <strong>37°</strong>. Vì cạnh đối ngắn hơn cạnh kề nên góc phải nhỏ hơn 45°.</p>`),
    ],'I · Chọn đáp án, đúng sai và trả lời ngắn'],
    ['11',2,[
      q('11a',9,'Rút gọn ba căn cùng loại','Tách 80 và 125 thành 5 nhân một số chính phương. Cẩn thận dấu trước căn cuối.',
        r`<p>\(\sqrt{80}=4\sqrt5\) và \(\sqrt{125}=5\sqrt5\). Hệ số còn lại là 2 + 4 − 5 = 1. Vậy <strong>\(A=\sqrt5\)</strong>.</p>`),
      q('11b',7,'Điều kiện xác định và giá trị tại x = 1','Để căn có nghĩa, yêu cầu 2x + 7 không âm. Kiểm tra x = 1 có nằm trong miền đó không.',
        r`<p>2x + 7 ≥ 0 khi 2x ≥ −7, tức <strong>x ≥ −7/2</strong>. Vì x = 1 thỏa điều kiện, thay vào được \(B=\sqrt{2+7}=\sqrt9=\) <strong>3</strong>.</p>`),
      q('11c',9,'Nhân liên hợp để khử căn ở mẫu','Hai biểu thức √2 − 1 và √2 + 1 có tích bằng bao nhiêu?',
        r`<p>Nhân cả tử và mẫu với √2 + 1:</p>
          \[\frac1{\sqrt2-1}=\frac{\sqrt2+1}{2-1}=\sqrt2+1.\]
          <p>Cộng với 3 − √2, hai căn triệt tiêu. Kết quả <strong>C = 4</strong>.</p>`),
    ]],
    ['12',1,[
      q('12a',4,'Phương trình tích có hệ số ngoài ngoặc','Có thể chia cho 2 vì đó là số khác 0. Không chia cho x + 1 khi chưa xét nghiệm.',
        r`<p>Sau khi chia 2, ta có (x + 1)(3x − 2) = 0. Vì thế x + 1 = 0 hoặc 3x − 2 = 0. Vậy <strong>x = −1 hoặc x = 2/3</strong>.</p>`),
      q('12b',6,'Mở ngoặc trong bất phương trình','Rút gọn vế phải thành dạng ax + b rồi chuyển các hạng tử có x về bên phải.',
        r`<p>2(2x + 1) − 3 = 4x − 1. Từ 3x − 2 ≤ 4x − 1, trừ 3x hai vế được −2 ≤ x − 1. Cộng 1: <strong>x ≥ −1</strong>. Tại x = −1, hai vế của đề cùng bằng −5.</p>`),
    ]],
    ['13',2.5,[
      q('13a',9,'Triệt tiêu phân thức trước khi giải','Đặt t = √x. Tử x + 2√x và mẫu x − 4 của phân thức cuối có chung thừa số nào?',
        r`<p>Điều kiện t ≥ 0, t ≠ 2. Phân thức bị trừ là</p>
          \[\frac{t^2+2t}{t^2-4}=\frac{t(t+2)}{(t-2)(t+2)}=\frac t{t-2}.\]
          <p>Đó chính là phân thức đầu. Vậy <strong>\(A=3/(\sqrt x+2)\)</strong> với x ≥ 0, x ≠ 4.</p>
          <p>Muốn A = 1/2, nhân chéo được 6 = t + 2, tức t = 4. Vì t là √x nên <strong>x = 16</strong>, không phải x = 4. Thử 3/(4 + 2) = 1/2.</p>`),
      q('13b',6,'Ngưỡng điểm trung bình có hệ số','Đặt x là điểm cuối kì. Đếm tổng các hệ số thay vì đếm đầu điểm. So sánh với 8 trước khi làm tròn.',
        r`<p>Bốn điểm thường xuyên có tổng 7,5 + 7 + 8,5 + 9 = 32. Điểm giữa kì góp 2 × 8 = 16. Gọi x là điểm cuối kì, từ 0 đến 10. Tổng hệ số là 4 + 2 + 3 = 9.</p>
          <p><strong>Xét trung bình chưa làm tròn</strong> như một bất phương trình:</p>
          \[\begin{aligned}\frac{48+3x}9&\ge8,\\48+3x&\ge72,\\x&\ge8.\end{aligned}\]
          <p>Vậy cần ít nhất <strong>8,0 điểm</strong> để trung bình thực đạt ngưỡng. Khi x = 8, trung bình đúng bằng 72/9 = 8.</p>
          <div class="study-lab"><label>Thử điểm cuối kì (bước 0,1)<input type="range" min="0" max="10" step="0.1" value="7.9" data-g9-mean></label>
            <output aria-live="polite">${g9WeightedMean(79)}</output></div>
          <p><strong>Nếu so sánh sau khi làm tròn:</strong> 7,9 cho trung bình 71,7/9 ≈ 7,967, hiển thị 8,0. Còn 7,8 cho khoảng 7,933, hiển thị 7,9. Nếu chỉ xét điểm cuối kì theo bước 0,1 và xét số hiển thị thì mức thấp nhất là 7,9. Đề không yêu cầu làm tròn ở câu này; không dùng số hiển thị thay cho trung bình thực khi giải bất phương trình.</p>`),
      q('13c',3,'Tìm giá niêm yết trước khi giảm','Chọn đơn vị nghìn đồng. Mỗi quyển vở trả 90% giá niêm yết, mỗi bút trả 80%. Viết hai dòng cho cùng số lượng mua.',
        r`<p>Gọi x, y là giá niêm yết một quyển vở và một bút bi, tính bằng nghìn đồng, x và y dương. Không giảm giá cần 20x + 10y = 320. Sau giảm, tiền vở bằng 18x, tiền bút bằng 8y.</p>
          \[\begin{cases}20x+10y=320,\\18x+8y=280.\end{cases}\]
          <p>Chia dòng đầu cho 10 được 2x + y = 32. Lấy dòng sau trừ 8 lần phương trình vừa rút gọn: 2x = 280 − 256 = 24. Suy ra x = 12, y = 8.</p>
          <p><strong>Vở 12.000 đồng/quyển; bút 8.000 đồng/cây.</strong> Kiểm tra: giảm tiền vở 24 nghìn, tiền bút 16 nghìn, tổng giảm 40 nghìn nên còn 280 nghìn.</p>`),
    ]],
    ['14',1.5,[
      q('14a',12,'Tính hai cạnh góc vuông','BC đối diện góc 55°. AB là cạnh kề. Cả hai công thức dùng cùng cạnh huyền AC.',
        r`${sides()}<p>Với AC = 8 cm, ta có AB = 8 cos 55° và BC = 8 sin 55°. Dùng chế độ độ, các giá trị lần lượt xấp xỉ 4,58861 và 6,55322.</p>
          <p>Làm tròn đến hai chữ số thập phân: <strong>AB ≈ 4,59 cm, BC ≈ 6,55 cm</strong>. Vì 55° lớn hơn 45° nên cạnh đối BC dài hơn cạnh kề AB.</p>`),
      q('14b',12,'Đo chiều cao bằng giác kế','Hai ống ngắm ở cùng độ cao. Tìm PE là phần cao hơn ống ngắm. Hai khoảng cách ngang AE và CE hơn kém nhau 3 m.',
        r`${instrument()}<p>Đặt h = PE, tính bằng mét. Hai tam giác AEP và CEP vuông ở E, nên AE = h/tan 28° và CE = h/tan 40°.</p>
          <p>Do A, C, E thẳng hàng và C ở giữa, AE − CE = AC = BD = 3. Thay vào:</p>
          \[h=\frac3{\cot28^\circ-\cot40^\circ}.\]
          <p>Dùng cot α = 1/tan α, được h ≈ 4,3543 m. Đây mới là phần trên đường ngắm ngang. Chiều cao cả cột là PF = h + 1,5 ≈ 5,8543 m. Làm tròn đến hàng phần mười: <strong>5,9 m</strong>.</p>
          <p>So sánh với <a href="#/g/9/lesson/g9-hk1-2025-2026-chu-van-an-da-nang">Chu Văn An – Đà Nẵng · 13b</a>. Bài hải đăng cũng dùng hiệu hai khoảng cách nhưng không cộng thêm chiều cao giác kế.</p>`),
    ]],
  ];
  const drills=[
    ['Ở câu 13a, nếu A = 1 thì x bằng bao nhiêu?', '3/(√x + 2) = 1 cho √x = 1 nên x = 1, thỏa điều kiện.'],
    ['Vẫn bộ điểm trên, để trung bình chưa làm tròn đạt ít nhất 8,5 thì điểm cuối kì tối thiểu là bao nhiêu?', '48 + 3x ≥ 9 × 8,5 = 76,5 nên 3x ≥ 28,5. Cần ít nhất 9,5 điểm.'],
    ['Nếu giác kế cao 1,6 m, hai góc và khoảng cách giữa hai vị trí vẫn như trên, chiều cao cột trong tình huống mới là bao nhiêu?', 'Phần PE không đổi. Cộng 1,6 được khoảng 5,9543 m, làm tròn đến phần mười là 6,0 m.'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
