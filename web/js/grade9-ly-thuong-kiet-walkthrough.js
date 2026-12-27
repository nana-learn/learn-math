// Nationwide #31. The scan has no answer sheet. In I.6 the first digit
// of 160° touches the preceding word; 80° is the inscribed-angle distractor.
const G9_LY_THUONG_KIET = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
  function central() {
    const a=10*Math.PI/180,dx=95*Math.cos(a),y=125-95*Math.sin(a);
    const p={A:[160-dx,y],B:[160+dx,y],O:[160,125]};
    return g9PaperFigure(246,'Cung nhỏ AB và góc ở tâm AOB có cùng số đo. Hai cạnh của góc đều là bán kính.',p,
      {A:[51,y+1],B:[269,y+1],O:[160,145]},
      `<circle class="edge" cx="160" cy="125" r="95"/>`
      +path(`M160 125L${p.A}A95 95 0 0 1 ${p.B}Z`,'#096f70','#c7ebe6')+text(160,88,'160°'));
  }
  function triangle() {
    const x=75+100*Math.sqrt(3);
    return g9PaperFigure(193,'Đứng ở C, nhìn theo cạnh huyền CB. Cạnh kề góc C là CA và cạnh đối là AB.',
      {A:[75,143],B:[x,143],C:[75,43]},{A:[62,156],B:[x+14,153],C:[64,32]},
      path(`M75 143V43L${x} 143Z M75 131h12v12`)+text(42,98,'6 cm')+text(185,84,'12 cm'));
  }
  function stairs() {
    const y=191-195*Math.tan(Math.PI/5);
    return g9PaperFigure(237,'HB là chiều cao. Cần đo đoạn nghiêng AB, không cộng chiều dài các mặt bậc.',
      {A:[47,191],H:[242,191],B:[242,y]},{A:[33,205],H:[254,209],B:[249,y-12]},
      path(`M47 191H242V${y} M230 191v-12h12`)+path(`M47 191L242 ${y}`,'#096f70')
      +text(277,127,'3,6 m')+text(113,175,'36°')+text(140,106,'?'));
  }
  function cheese() {
    const end=i=>[160+96*Math.cos(i*Math.PI/4),119+96*Math.sin(i*Math.PI/4)];
    const rays=Array.from({length:8},(_,i)=>`M160 119L${end(i)}`).join(' ');
    return g9PaperFigure(238,'Mặt trên chia đều thành tám hình quạt. Phần tô màu là một miếng, ứng với góc 45°.',{}, {},
      `<circle class="edge" cx="160" cy="119" r="96"/>`+path(`M160 119L${end(7)}A96 96 0 0 1 ${end(0)}Z`,'#096f70','#c7ebe6')
      +path(rays)+text(216,108,'45°')+text(213,140,'5 cm'));
  }
  function proof(step) {
    // OA/R = (7/25, -24/25) in screen coordinates. K lies on the ray OM.
    const p={B:[44,145],O:[160,145],C:[276,145],A:[192.48,33.64],H:[192.48,145],M:[234.24,89.32],K:[276,58]};
    const labels={B:[28,151],O:[151,164],C:[293,151],A:[196,20],M:[213,89]};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    let drawing=`<circle class="edge" cx="160" cy="145" r="116"/>`+path(line('BCA')+' '+line('OA'));
    if (step==='a') {
      labels.H=[197,164];
      drawing+=`<circle class="guide" cx="176.24" cy="89.32" r="58"/>`
        +path(line('AH')+' '+line('OM')+' M182.48 145v-10h10','#096f70');
    } else {
      labels.K=[289,54];
      drawing+=path(line('AKC')+' '+line('OK'));
      if (step==='b') drawing+=path(line('OAK')+' '+line('OCK'),'#096f70');
      else drawing+=path(line('OMC')+' '+line('AB')+' M264 145v-12h12','#096f70');
    }
    drawing+=path('M226.24 95.32l6 8 8 -6');
    const captions={a:'Đường tròn nét đứt có đường kính AO. Hai góc AHO và AMO cùng nhìn đoạn AO.',
      b:'So sánh hai tam giác OAK và OCK qua trục OK. Chưa giả sử KC là tiếp tuyến.',
      c:'OM là đường trung bình của tam giác ABC. Trong tam giác OCK, CM là đường cao xuống cạnh huyền OK.'};
    return g9PaperFigure(289,captions[step],p,labels,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const tf=(id,lesson,topic,hint,truth,reason)=>q(`I.${id}`,lesson,topic,hint,`<p><strong>${truth?'Đúng':'Sai'}.</strong> ${reason}</p>`);
  const groups=[
    ['I.1',1.5,[
      mc(1,10,'Căn bậc ba của số âm',
        'Thử lập phương hai số 7 và −7. Lũy thừa bậc lẻ có làm mất dấu âm không?',
        'D','Vì (−7)³ = −343 nên căn bậc ba bằng −7. Chỉ có một căn bậc ba thực; 7³ = 343 không thỏa.'),
      mc(2,7,'Tất cả căn bậc hai của số dương',
        'Đề hỏi các số có bình phương bằng a, không chỉ hỏi căn bậc hai số học.',
        'A',r`Với a > 0, hai số đối nhau \(\sqrt a\) và \(-\sqrt a\) đều có bình phương bằng a. Chỉ chọn một trong hai là chưa đủ.`),
      mc(3,4,'Điều kiện của phương trình chứa mẫu',
        'Đánh dấu mọi thừa số ở mẫu. Tử bằng 0 có làm phân thức mất nghĩa không?',
        'A','Hai thừa số x − 4 và x + 3 phải khác 0, nên loại 4 và −3. Không loại −2: khi đó tử x + 2 bằng 0 nhưng hai mẫu đều khác 0.'),
      mc(4,1,'Nhận diện hệ bậc nhất hai ẩn',
        'Chuyển các hạng tử chứa ẩn sang trái. Loại hệ có thêm ẩn thứ ba, bình phương của ẩn hoặc ẩn ở mẫu.',
        'C','Viết dòng đầu là x − 2y = 0. Dòng sau là 2x − 3y = 0. Cả hai đều bậc nhất theo x, y. A có thêm z, B có x² và y², D có ẩn ở mẫu.'),
      mc(5,1,'Đọc ba hệ số của phương trình',
        'Đối chiếu với ax + by = c. Phân biệt hệ số b với cả hạng tử by.',
        'B','Trong 2x + 0y = −1,5, hệ số của x là 2, của y là 0 và vế phải là −1,5. Không bỏ dấu âm của c.'),
      q('I.6',14,'Góc ở tâm và số đo cung',
        'Phóng to trang 1: chữ số đầu của số đo cung in sát chữ “cung”. Xác định xem đỉnh góc nằm ở tâm hay trên đường tròn.',
        r`${central()}<p><strong>B.</strong> Đề in cung <strong>160°</strong>, chữ số 1 nằm sát chữ “cung”. Góc ở tâm chắn cung nhỏ này cũng bằng 160°. Nếu là góc nội tiếp chắn cùng cung mới lấy một nửa, tức 80°.</p>`),
    ],'I · Phần 1 · Chọn đáp án'],
    ['I.2',1.5,[
      tf('7a',5,'Nhân bất đẳng thức với −2025',
        'Thử a = 0 và b = 1. Khi nhân cả hai vế với số âm, thứ tự thay đổi ra sao?',
        false,'Nhân với −2025 phải đổi chiều thành −2025a > −2025b. Với a = 0 và b = 1 ta thấy 0 lớn hơn −2025.'),
      tf('7b',6,'Kiểm tra điểm biên x = 2',
        'Thay x = 2 vào 2 − x rồi so sánh với 0 bằng đúng dấu đề cho.',
        false,'2 − 2 = 0, không lớn hơn 0. Điều kiện 2 − x > 0 chỉ cho x nhỏ hơn 2, không lấy điểm biên.'),
      tf('7c',5,'So sánh nghiệm với 3 khi m thay đổi',
        'Biểu diễn x theo m. Xét hiệu x − 3, đưa về một tích có thừa số m + 1.',
        true,'Từ x − 2 = 3m + 4 suy ra x = 3m + 6. Do m > −1 nên x − 3 = 3(m + 1) > 0, tức x > 3.'),
      q('I.8a',11,'Phân biệt tang và côtang của C',
        'Đứng tại đỉnh C và gọi tên hai cạnh góc vuông. Côtang đặt cạnh nào ở tử?',
        r`${triangle()}<p><strong>Sai.</strong> Cạnh kề là AC, cạnh đối là AB nên cot C = AC/AB. Phân số AB/AC trong đề là tan C. Hai cạnh không bằng nhau vì \(AB=\sqrt{12^2-6^2}=6\sqrt3\) cm, còn AC = 6 cm.</p>`),
      tf('8b',11,'Suy góc B từ hai cạnh đã biết',
        'Với góc B, cạnh AC là cạnh đối còn BC là cạnh huyền.',
        true,'sin B = AC/BC = 6/12 = 1/2. Trong các góc nhọn chỉ góc 30° có sin bằng 1/2 nên B = 30°.'),
      tf('8c',11,'So sánh tan B và cos C',
        'Hai góc phụ nhau liên hệ sin với cos. Thử viết từng tỉ số qua độ dài cạnh để so sánh.',
        false,r`Ta có \(AB=6\sqrt3\) cm nên \(\tan B=AC/AB=1/\sqrt3\), còn cos C = AC/BC = 1/2. Hệ thức đúng là sin B = cos C.`),
    ],'I · Phần 2 · Đúng hay sai?'],
    ['1',1,[
      q('II.1a',10,'Thay x vào căn bậc ba',
        'Vạch căn chỉ phủ 5x − 1. Tính tử trước rồi mới chia cho 3.',
        r`<p>Với x = 0 thì 5x − 1 = −1. Vì (−1)³ = −1 nên \(\sqrt[3]{-1}=-1\). Kết quả là <strong>\(-\tfrac13\)</strong>.</p>`),
      q('II.1b',9,'Khai triển tích và bình phương một hiệu',
        'Tính riêng hai phần hai bên dấu trừ. Chú ý hạng tử giữa của bình phương và dấu trước cả ngoặc.',
        r`<p>Tích thứ nhất bằng \(-10\sqrt2+5\cdot2=10-10\sqrt2\). Bình phương ở sau bằng</p>
          \[\begin{aligned}(3\sqrt2-5)^2&=18-30\sqrt2+25\\&=43-30\sqrt2.\end{aligned}\]
          <p>Trừ hai phần: số hạng không chứa căn là 10 − 43 = −33, hệ số của √2 là −10 − (−30) = 20. Kết quả <strong>\(20\sqrt2-33\)</strong>.</p>`),
    ],'II · Bài 1 · Tính giá trị'],
    ['2',1.5,[
      q('II.2a',4,'Đưa về phương trình tích',
        'Chưa cần nhân x vào ngoặc. Tách 3x − 6 để xuất hiện lại thừa số x − 2.',
        r`<p>Vì 3x − 6 = 3(x − 2), vế trái là x(x − 2) + 3(x − 2) = (x + 3)(x − 2).</p>
          <p>Tích bằng 0 khi <strong>x = −3 hoặc x = 2</strong>. Nếu chia hai vế cho x − 2 ngay từ đầu sẽ làm mất nghiệm 2.</p>`),
      q('II.2b',3,'Hai xe khởi hành lệch giờ',
        'Kẻ hai trục thời gian cùng kết thúc lúc 12 giờ. Xe khách đi từ 7 giờ, xe tải từ 8 giờ. Khi gặp nhau, tổng hai quãng đường bằng bao nhiêu?',
        r`<p>Gọi x và y lần lượt là vận tốc xe khách và xe tải, tính bằng km/h, x > y > 0. Xem hai xe đi đều và lấy quãng đường theo đề là 500 km.</p>
          <p>Xe khách đi 12 − 7 = 5 giờ nên đi 5x km. Xe tải chỉ đi 12 − 8 = 4 giờ nên đi 4y km. Hai xe đi ngược chiều và gặp nhau:</p>
          \[\begin{cases}5x+4y=500,\\x-y=10.\end{cases}\]
          <p>Thế x = y + 10 vào dòng đầu: 5(y + 10) + 4y = 500, tức 9y = 450. Suy ra <strong>xe tải 50 km/h</strong> và <strong>xe khách 60 km/h</strong>.</p>
          <p>Kiểm tra: lúc 8 giờ xe khách đã đi 60 km. Trong 4 giờ còn lại, hai xe đi tổng cộng 4 × (60 + 50) = 440 km, vừa đủ phần còn lại.</p>
          ${g9JourneyLab('lyThuongKiet')}
          <p>Thử kéo về 7 giờ 30 rồi tới 12 giờ. Xe tải đứng yên đến 8 giờ; khi gặp nhau, hai xe đã đi lần lượt 300 km và 200 km.</p>`),
    ],'II · Bài 2 · Phương trình và hệ phương trình'],
    ['3',1,[
      q('II.3a',9,'Quy đồng trước khi chia hai biểu thức',
        'Đặt t = √x. Viết x − 2√x thành tích. Rút gọn trong ngoặc trước, sau đó nhân nghịch đảo của số chia.',
        r`<p>Với t = √x thì t > 0 và t ≠ 2. Vì x − 2√x = t(t − 2), phần trong ngoặc bằng</p>
          \[\begin{aligned}\frac t{t-2}-\frac4{t(t-2)}&=\frac{t^2-4}{t(t-2)}\\&=\frac{t+2}{t}.\end{aligned}\]
          <p>Chia cho (t + 2)/2 là nhân với 2/(t + 2). Vì t + 2 khác 0, ta được <strong>\(P=2/\sqrt x\)</strong>, vẫn cần x > 0 và x ≠ 4. Thử x = 1: ngoặc bằng −1 + 4 = 3, chia 3/2 được 2.</p>`),
      q('II.3b',6,'Số nguyên lớn nhất trong miền nghiệm',
        'Mẫu √x dương nên có thể nhân hai vế mà giữ chiều. Sau khi tìm cận trên phải đối chiếu với điều kiện ban đầu.',
        r`<p>Rút gọn được \(P=2/\sqrt x\) với x > 0, x ≠ 4. Vậy \(P\ge1\) khi \(\sqrt x\le2\), tương đương \(x\le4\) trên miền đã cho.</p>
          <p>Phải loại x = 4 vì mẫu ban đầu bằng 0. Các số nguyên còn lại là 1, 2 và 3. Lớn nhất là <strong>x = 3</strong>; kiểm tra \(2/\sqrt3&gt;1\).</p>`),
    ],'II · Bài 3 · Biểu thức P'],
    ['4',1.5,[
      q('II.4a',12,'Chiều dài của mặt cầu thang',
        'Với góc 36° so với sàn, 3,6 m là cạnh đối. Độ dài cần tìm là cạnh huyền hay cạnh kề?',
        r`${stairs()}<p>Trong tam giác AHB vuông tại H, ta có sin 36° = BH/AB. Suy ra</p>
          \[AB=\frac{3{,}6}{\sin36^\circ}\approx6{,}125\ \text{m}.\]
          <p>Làm tròn đến mét được <strong>6 m</strong>. AB dài hơn chiều cao 3,6 m, đúng vì là cạnh huyền.</p>`),
      q('II.4b',15,'Diện tích mặt trên một miếng phô mai',
        'Tính diện tích hình tròn từ bán kính. Các miếng trong hình bằng nhau nên một miếng chiếm phần nào của cả đĩa?',
        r`${cheese()}<p>Diện tích mặt trên cả tám miếng là π × 5² = 25π cm². Theo hình, tám miếng chia đều nên mỗi miếng có diện tích \(25\pi/8\approx9{,}8175\) cm².</p>
          <p>Làm tròn đến đơn vị: <strong>10 cm²</strong>. Có thể kiểm tra bằng công thức hình quạt với góc 360°/8 = 45°.</p>`),
    ],'II · Bài 4 · Đo đạc và diện tích'],
    ['5',2,[
      q('II.5a',29,'Tìm đường tròn qua A, H, O, M',
        'Tìm hai góc vuông có hai đầu mút chung. Đoạn nối hai đầu mút đó là đường kính của đường tròn nào?',
        r`${proof('a')}<p>Vì AH vuông góc BC và H, O cùng nằm trên BC nên góc AHO vuông khi H khác O. Vì OM vuông góc AC tại M nên góc AMO cũng vuông.</p>
          <p>Trong mỗi tam giác vuông, trung điểm cạnh huyền cách đều ba đỉnh. Gọi I là trung điểm AO. Khi đó IA = IO = IH = IM. Vậy A, H, O, M cùng nằm trên <strong>đường tròn đường kính AO</strong>.</p>
          <p>Nếu H trùng O, không gọi góc AHO là góc vuông. Khi đó H đã là một đầu đường kính và chỉ cần xét tam giác AMO.</p>`),
      q('II.5b',16,'Chứng minh KC vuông góc BC',
        'OM qua tâm và vuông góc dây AC. Suy ra K cách đều hai điểm nào? Hãy chuyển góc vuông ở A sang C.',
        r`${proof('b')}<ol>
          <li>OA = OC nên tam giác OAC cân. Đường cao OM cũng là trung tuyến, tức M là trung điểm AC.</li>
          <li>K thuộc đường trung trực OM của AC nên KA = KC. Hai tam giác OAK và OCK có OA = OC, AK = CK và OK chung, do đó bằng nhau theo cạnh – cạnh – cạnh.</li>
          <li>AK là tiếp tuyến tại A nên góc OAK bằng 90°. Góc OCK tương ứng cũng bằng 90°. Vì O, C, B thẳng hàng, <strong>KC vuông góc BC</strong>.</li></ol>
          <p>Không dùng tính chất hai tiếp tuyến để khẳng định KA = KC trước khi chứng minh KC là tiếp tuyến.</p>`),
      q('II.5c',14,'Tích AB và OK theo bán kính R',
        'Dùng hai trung điểm O và M để đổi AB thành hai lần một đoạn trên OK. Trong tam giác vuông OCK, xét đường cao CM.',
        r`${proof('c')}<p>Đặt R = OC. Trong tam giác ABC, O là trung điểm BC, M là trung điểm AC vì OM vuông góc dây AC. Do đó OM là đường trung bình và <strong>AB = 2OM</strong>.</p>
          <p>Theo ý b, tam giác OCK vuông tại C. Vì O, M, K thẳng hàng và CM vuông góc OK, M là chân đường cao xuống cạnh huyền. Tam giác OMC và OCK đồng dạng: có góc O chung và góc OMC bằng góc OCK.</p>
          \[\frac{OM}{OC}=\frac{OC}{OK}.\]
          <p>Nhân chéo được \(OM\cdot OK=OC^2=R^2\). Nhân hai vế với 2 rồi thay 2OM bằng AB, ta được <strong>\(AB\cdot OK=2R^2\)</strong>.</p>`),
    ],'II · Bài 5 · Đường tròn đường kính BC'],
  ];
  const drills=[
    ['Hai xe vẫn đi với vận tốc vừa tìm, cùng xuất phát lúc 8 giờ. Đến 12 giờ còn cách nhau bao nhiêu?', 'Mỗi xe đi 4 giờ nên tổng quãng đường là 4 × 110 = 440 km. Hai xe còn cách nhau 60 km.'],
    ['Với P ở Bài 3, có số nguyên dương nào thỏa P = 1 không?', 'Không. Phương trình 2/√x = 1 cho x = 4, bị loại bởi điều kiện xác định.'],
    ['Trong Bài 5, nếu R = 6 cm và AB = 8 cm thì OK dài bao nhiêu?', 'Từ AB × OK = 2R² suy ra OK = 2 × 36/8 = 9 cm. Kiểm tra: OM = 4 cm, nên OM × OK = 36 cm².'],
  ];
  return {groups,drills};
})();
