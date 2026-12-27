// Nationwide #40, Thanh Khê. The simplified expression tends to 2 near
// t=1, but the original denominators exclude that point.
function g9Reciprocal(t) {
  const fmt=x=>String(Math.round(x*1000)/1000).replace('.',',');
  const at=u=>[32+(u-.4)*120,178-150*(u+1/u-2)];
  const point=t===1?null:at(t);
  const readout=`t = ${fmt(t)}, x = ${fmt(t*t)}. `+(point?
    `P ≈ ${fmt(t+1/t)}. P lớn hơn 2.`:'P không xác định: mẫu √x − 1 bằng 0.');
  // Draw the two branches separately. The hollow point is not a solution.
  const branch=(start,end)=>Array.from({length:end-start+1},(_,i)=>at((start+i)/100)).join(' ');
  const svg=`<svg viewBox="0 0 320 222" role="img" aria-label="${readout}" text-anchor="middle">
    <path d="M32 28V178H295" stroke="#536775" stroke-width="2" fill="none"/>
    <path d="M32 103H284M32 28H284" stroke="#acbec3" stroke-dasharray="5 4"/>
    <text x="16" y="34">3</text><text x="16" y="183">2</text><text x="32" y="208">0,4</text>
    <text x="104" y="208">1</text><text x="284" y="208">2,5</text><text x="306" y="183">t</text>
    <text x="143" y="62">P = t + 1/t</text>
    <polyline class="edge" points="${branch(40,99)}"/><polyline class="edge" points="${branch(101,250)}"/>
    <circle cx="104" cy="178" r="6" stroke="#a63f1c" stroke-width="3" fill="white"/>
    ${point?`<circle cx="${point[0]}" cy="${point[1]}" r="5" fill="#096f70"/>`:''}</svg>`;
  return {readout,svg,point};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-reciprocal]')) return;
  const lab=slider.closest('.study-lab');
  const {svg,readout}=g9Reciprocal(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});

const G9_CHU_VAN_AN_DN = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none"/>`;
  function triangle() {
    return g9PaperFigure(236,'Câu 9 vuông tại A, khác câu 7 vuông tại B. AC là cạnh kề góc C, còn AB là cạnh kề góc B.',
      {A:[60,184],B:[60,34],C:[260,184]}, {A:[46,199],B:[47,25],C:[274,199]},
      path('M60 34V184H260Z M60 171h13v13')+text(28,113,'6 cm')+text(160,207,'8 cm')+text(188,105,'10 cm'));
  }
  function flag() {
    const h=150*Math.tan(50*Math.PI/180);
    return g9PaperFigure(261,'A là chân cột, H là đỉnh, B là đầu bóng. Bóng AB là cạnh kề góc 50°.',
      {A:[221,218],B:[71,218],H:[221,218-h]},{A:[235,236],B:[59,232],H:[213,26]},
      path(`M71 218H221V${218-h}Z M209 218v-12h12`)+text(108,204,'50°')+text(148,241,'6 m')+text(242,140,'h'));
  }
  function lighthouse() {
    const tan=a=>Math.tan(a*Math.PI/180);
    const h=258*tan(14),x=282-h/tan(42);
    return g9PaperFigure(174,'Theo hình, P và Q cùng phía đối với chân tháp B. Q gần tháp hơn nên góc nâng tại Q lớn hơn.',
      {P:[24,119],Q:[x,119],B:[282,119],A:[282,119-h]},
      {P:[18,139],Q:[x,143],B:[292,139],A:[286,41]},
      path(`M24 119H282V${119-h}Z M273 119v-9h9`)+path(`M${x} 119L282 ${119-h}`,'#096f70')
      +text(100,112,'14°')+text(246,110,'42°')+text(114,146,'300 m')+text(302,96,'h'));
  }
  function chord(major) {
    const v=48*Math.sqrt(3),p={O:[145,130],A:[241,130],B:[193,130-v],C:[193,130+v],M:[193,130]};
    const labels={O:[131,145],A:[258,136],B:[200,34],C:[200,236],M:[205,148]};
    const mark=major?`<path d="M${p.C}A96 96 0 1 1 ${p.B}" fill="none" stroke="#a63f1c" stroke-width="5"/>`:'';
    return g9PaperFigure(255,major?'Cung lớn BC tô đậm ở phía không chứa A. Hai góc BOM và MOC bằng nhau.':'M ở giữa O và A. OM vuông góc với dây BC. Phân biệt hai đoạn OM và BM.',p,labels,
      '<circle class="edge" cx="145" cy="130" r="96"/>'+path(`M${p.B}L${p.O} ${p.C} ${p.B} M145 130H241 M193 119h11v11`)
      +mark+(major?'':text(166,119,'3')));
  }
  const lab=g9Reciprocal(1.2);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason,drawing='')=>q(`A.${n}`,lesson,topic,hint,`${drawing}<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['A',2,[
      mc(1,7,'Hai căn bậc hai của số dương','Tìm tất cả số có bình phương bằng 9, không chỉ tính √9.',
        'A','3² = 9 và (−3)² = 9. Hai căn bậc hai là 3 và −3. Chỉ khi hỏi căn bậc hai số học mới lấy riêng 3.'),
      mc(2,7,'Miền xác định của căn thức','Đặt biểu thức dưới căn không âm. Có thể chuyển 4x sang vế phải để không phải chia cho số âm.',
        'C','2 − 4x ≥ 0 tương đương 4x ≤ 2, tức x ≤ 1/2. Tại x = 1/2, căn bằng 0 vẫn có nghĩa.'),
      mc(3,2,'Chọn cặp nghiệm của hệ','Nhân dòng đầu với 4 rồi trừ dòng sau để khử x.',
        'C','4x + 8y = 12 trừ 4x + 5y = 9 cho 3y = 3, tức y = 1. Thế lại x = 3 − 2 = 1. Cặp (1; 1) cũng cho 4 + 5 = 9.'),
      mc(4,10,'Căn bậc ba của 8','Một số và số đối của nó có cùng lập phương không?',
        'D','2³ = 8 còn (−2)³ = −8. Căn bậc ba thực của 8 là 2, không nhận thêm −2.'),
      mc(5,4,'Phương trình tích','Cho từng thừa số bằng 0. Kiểm tra dấu trong cả hai ngoặc.',
        'D','4 + 2x = 0 cho x = −2; x + 1 = 0 cho x = −1. Tích bằng 0 với một trong hai giá trị đó.'),
      mc(6,9,'Căn của bình phương một hiệu','Xét dấu của a − 1 khi a nhỏ hơn 1 rồi mới bỏ dấu giá trị tuyệt đối.',
        'B',r`\(\sqrt{36(a-1)^2}=6|a-1|\). Vì \(a\lt1\), ta có |a − 1| = 1 − a. Vậy kết quả là 6(1 − a).`),
      mc(7,11,'Chọn tỉ số sai ở góc C','Góc vuông đặt ở B. Viết cạnh đối, cạnh kề và cạnh huyền theo góc C.',
        'B','AB là cạnh đối, BC là cạnh kề, AC là cạnh huyền. Vậy tan C = AB/BC, không phải AC/AB. Ba tỉ số cot C = BC/AB, cos C = BC/AC, sin C = AB/AC đều đúng.'),
      mc(8,11,'Kiểm tra các cặp góc phụ nhau','Cộng hai góc của mỗi phương án. Với cot 20°, góc phụ là bao nhiêu?',
        'B','Góc phụ của 20° là 70°, không phải 80°. Vì vậy cot 20° = tan 70°, còn phương án B sai. Các cặp còn lại cộng thành 90° và đổi đúng sin với cos, tan với cot.'),
    ],'A · Câu 1–8 · Chọn đáp án'],
    ['9',1,[
      mc('9a',12,'Kiểm tra cạnh huyền BC','Trong câu này góc vuông ở A. Dùng hai độ dài 6 và 8 để áp dụng Pythagore.',
        'Đúng','BC² = 6² + 8² = 36 + 64 = 100. Cạnh huyền dài 10 cm.',triangle()),
      mc('9b',11,'Cạnh kề của góc C','Xác định cạnh góc vuông đi qua C trước khi viết tỉ số cos.',
        'Sai','cos C = AC/BC = 8/10 = 0,8. Tỉ số AB/BC = 0,6 trong đề là sin C.'),
      mc('9c',11,'Côtang của góc B','Đổi góc quan sát sang B. Côtang là cạnh kề chia cạnh đối.',
        'Đúng','Với góc B, cạnh kề AB dài 6 cm và cạnh đối AC dài 8 cm. Vì vậy cot B = 6/8 = 0,75.'),
      mc('9d',11,'Phân biệt góc và giá trị lượng giác','Đọc lại tên góc vuông. Một tỉ số không có đơn vị có thể bằng số đo góc tính theo độ không?',
        'Sai','A là góc vuông nên cos A = 0, không phải 0,6. Tỉ số 0,6 là cos B = AB/BC. Từ đó dùng cos ngược ở chế độ độ được B ≈ 53,13°. Không viết 0,6 ≈ 53° vì một bên là tỉ số, một bên là góc.'),
    ],'A · Câu 9 · Đúng hay sai?'],
    ['10',1.25,[
      q('10a',9,'Trục căn ở mẫu','Nhân cả tử và mẫu với √3 − 1. Dùng hiệu hai bình phương để mẫu thành số nguyên dương.',
        r`<p>Vì \((1+\sqrt3)(\sqrt3-1)=3-1=2\), ta có</p>
          \[\frac4{1+\sqrt3}=\frac{4(\sqrt3-1)}2.\]
          <p>Kết quả <strong>\(2\sqrt3-2\)</strong>. Nhân lại với mẫu gốc sẽ được 4.</p>`),
      q('10b',9,'Rút gọn từng phân thức rồi trừ','Đặt √7 ra ngoài ở tử đầu tiên. Với phân thức cuối, nhân liên hợp và giữ dấu trừ trước toàn bộ kết quả.',
        r`<p>Vì \(\sqrt{21}=\sqrt7\sqrt3\), tử thứ nhất bằng \(\sqrt7(1-\sqrt3)\). Khử thừa số chung được √7. Phân thức thứ hai bằng \(\sqrt{35/5}=\sqrt7\).</p>
          <p>Với phân thức cuối:</p>
          \[\frac6{3-\sqrt7}=\frac{6(3+\sqrt7)}{9-7}=9+3\sqrt7.\]
          <p>Trừ cả cụm: \(2\sqrt7-(9+3\sqrt7)\) bằng <strong>\(-9-\sqrt7\)</strong>.</p>`),
    ]],
    ['11',1.25,[
      q('11a',9,'Quy đồng trong ngoặc rồi chia','Đặt t = √x. Viết x − √x = t(t − 1). Để cùng mẫu, tử phân thức thứ hai cần nhân thêm gì?',
        r`<p>Ta có t > 0 và t ≠ 1. Quy đồng hai phân thức trong ngoặc với mẫu t(t − 1). Tử chung sau khi trừ:</p>
          \[\begin{aligned}&5t^2-2t+2-t(3t-2)\\&=2t^2+2.\end{aligned}\]
          <p>Chia cho 2/(t − 1) là nhân với (t − 1)/2. Các thừa số bị khử đều khác 0:</p>
          \[\begin{aligned}P&=\frac{2(t^2+1)}{t(t-1)}\cdot\frac{t-1}2\\&=\frac{t^2+1}t=\frac{x+1}{\sqrt x}.\end{aligned}\]
          <p>Giữ điều kiện x > 0, x ≠ 1. Thử x = 4: kết quả là 5/2.</p>`),
      q('11b',5,'So sánh P với 2 và xét dấu bằng','Tính P − 2 rồi nhận ra bình phương của một hiệu. Kiểm tra giá trị làm bình phương bằng 0 có được phép không.',
        r`<p>Với t = √x > 0 và t ≠ 1, dùng kết quả ý a:</p>
          \[P-2=\frac{t^2+1-2t}t=\frac{(t-1)^2}t.\]
          <p>Mẫu dương. Tử dương vì t không thể bằng 1. Do đó <strong>P > 2</strong>, không có trường hợp bằng 2.</p>
          <div class="study-lab"><label>Thử t = √x từ 0,4 đến 2,5<input type="range" min="0.4" max="2.5" step="0.1" value="1.2" data-g9-reciprocal></label>
            <div class="exam-diagram">${lab.svg}</div><output aria-live="polite">${lab.readout}</output></div>
          <p>Vòng tròn rỗng tại (1; 2) nhắc rằng công thức rút gọn vẫn cho một số tại t = 1 nhưng P ban đầu thì không. Thử t = 0,5 rồi t = 2: hai giá trị nghịch đảo cho cùng một kết quả.</p>`),
    ]],
    ['12',1,[
      q('12',3,'Sản lượng hai xưởng năm nay','Gọi ẩn cho năm ngoái. Tăng 8% nghĩa là đạt 108% mức cũ. Sau khi giải hệ còn phải đổi về năm mà đề hỏi.',
        r`<p>Gọi x, y là sản lượng năm ngoái của hai xưởng A và B, nguyên dương. Ta có</p>
          \[\begin{cases}x+y=25000,\\1{,}08x+1{,}12y=27160.\end{cases}\]
          <p>Trừ 1,08 lần dòng đầu khỏi dòng sau: 0,04y = 27160 − 27000 = 160 nên y = 4000. Suy ra x = 21000. Đây mới là kết quả <em>năm ngoái</em>.</p>
          <p>Năm nay <strong>A sản xuất 22 680 sản phẩm</strong> (21 000 × 1,08) và <strong>B sản xuất 4 480 sản phẩm</strong> (4 000 × 1,12). Tổng 22 680 + 4 480 = 27 160, đúng đề.</p>`),
    ]],
    ['13',2,[
      q('13a',12,'Chiều cao cột cờ từ bóng','Bóng là cạnh kề, chiều cao là cạnh đối. Hãy chọn tỉ số không cần biết cạnh huyền.',
        r`${flag()}<p>Trong tam giác ABH vuông tại A, tan 50° = AH/AB. Do đó \(AH=6\tan50^\circ\) m, xấp xỉ 7,15052 m.</p>
          <p>Đến phần mười được <strong>7,2 m</strong> vì chữ số hàng phần trăm là 5. Chiều cao lớn hơn 6 m, phù hợp góc nâng lớn hơn 45°.</p>`),
      q('13b',12,'Hai thuyền cùng nhìn một hải đăng','Đặt chiều cao AB là h mét. Dựa vào hình, xác định thứ tự P, Q, B. Khoảng cách 300 m là hiệu hay tổng hai khoảng cách tới B?',
        r`${lighthouse()}<p>Đặt h = AB. Vì hai tam giác đều vuông tại B nên</p>
          \[PB=h\cot14^\circ,\quad QB=h\cot42^\circ.\]
          <p>Theo hình, Q nằm giữa P và B nên PB − QB = 300. Thay vào rồi chia cho hiệu hai côtang:</p>
          \[h=\frac{300}{\cot14^\circ-\cot42^\circ}.\]
          <p>Giữ đủ chữ số đến bước cuối, dùng cot α = 1/tan α, được h ≈ 103,442 m. Làm tròn đến phần mười: <strong>103,4 m</strong>.</p>
          <p>Thử lại: PB ≈ 414,88 m, QB ≈ 114,88 m. Cùng cách lập phương trình như <a href="#/g/9/lesson/g9-hk1-2025-2026-vinh-yen-868">Vĩnh Yên · 15.1a</a>.</p>`),
    ]],
    ['14',1.5,[
      q('14a',14,'Trung điểm và độ dài dây BC','Nối OB và OC. Tam giác OBC cân, đường cao OM còn là đường gì? Đề cho sẵn trung điểm của OA, không phải của BC.',
        r`${chord(false)}<p>OB = OC = 6 cm. Trong tam giác cân OBC, OM vuông góc BC nên OM cũng là trung tuyến. Do đó <strong>M là trung điểm BC</strong>.</p>
          <p>Mặt khác, theo đề M là trung điểm OA nên OM = 3 cm. Trong tam giác OMB vuông tại M:</p>
          \[BM=\sqrt{6^2-3^2}=3\sqrt3\ \text{cm}.\]
          <p>Vậy <strong>\(BC=6\sqrt3\) cm</strong>. Độ dài này nhỏ hơn đường kính 12 cm, phù hợp với dây không qua tâm.</p>`),
      q('14b',15,'Độ dài cung lớn BC','Tìm góc BOM bằng cos. Từ đó tìm số đo cung nhỏ, chuyển sang cung lớn rồi mới tính độ dài.',
        r`${chord(true)}<p>Vì OM = 3 cm, OB = 6 cm nên cos BOM = 1/2, tức góc BOM bằng 60°. Tam giác OBC cân và OM là đường cao nên OM chia đôi góc BOC. Vậy cung nhỏ BC có số đo 120°.</p>
          <p>Cung lớn có số đo 360° − 120° = 240°, bằng hai phần ba vòng tròn. Độ dài cung lớn:</p>
          \[l=\frac{240}{360}\cdot2\pi\cdot6=8\pi\ \text{cm}.\]
          <p>240° là số đo góc, không phải độ dài. Đáp số phải có đơn vị cm.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu t = √x = 3 thì P − 2 bằng bao nhiêu?', 'Thay vào (t − 1)²/t được 4/3, nên P = 10/3.'],
    ['Nếu cả hai xưởng đều tăng 8%, tổng sản lượng năm nay sẽ ít hơn số trong đề bao nhiêu?', '25 000 × 1,08 = 27 000. Ít hơn 160 sản phẩm, đúng bằng 4% của 4 000.'],
    ['Giữ đường tròn ở câu 14, tính độ dài cung nhỏ BC.', r`Cung nhỏ chiếm 1/3 vòng tròn, dài \(4\pi\) cm. Cộng hai cung được \(12\pi\) cm, đúng chu vi.`],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
