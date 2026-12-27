// THCS Ái Mộ, 25/12/2025. The PDF interleaves each paper with its marking guide.
// Keep the two editions separate, including the duplicate options on 602, I.5.
(() => {
  const r = String.raw;
  const choice = (lesson, topic, hint, answer, explanation) => ({lesson,topic,hint,answer,explanation,points:.25});
  const task = (label, points, lesson, topic, hint, answer, explanation) => ({
    label:`II.${label}`, points, lesson, topic, hint, answer, explanation,
  });
  const multipleChoice = {
    '601': [
      choice(13,'Độ cao của tàu ngầm','Lấy mặt nước biển làm mốc 0. Tàu nằm phía nào của mốc?', 'A',
        '<p>Độ sâu là 1 200 m nên độ cao so với mặt biển là −1 200 m. Đổi sang kilômét là −1,2 km, không phải −12 km.</p>'),
      choice(1,'Liệt kê các số nguyên trong tập A','Số −2 có được nhận không? Số 3 thì sao?', 'D',
        r`<p>Điều kiện \(-2 < x\le3\) loại −2 nhưng nhận 3. Số nguyên đầu tiên sau −2 là −1. Liệt kê đủ cả 0, được \(A=\{-1;0;1;2;3\}\).</p>`),
      choice(13,'Số đối của 24','Tìm số cộng với 24 được 0.', 'A',
        '<p>Số đối nằm cách 0 đúng 24 đơn vị về phía âm. Đó là −24 vì 24 + (−24) = 0. Đổi dấu, không đảo thứ tự các chữ số.</p>'),
      choice(15,'Cộng hai số khác dấu','Bắt đầu từ −12, dịch sang phải 7 bước.', 'D',
        '<p>12 lớn hơn 7 nên chưa tới 0. Còn cách 0 là 12 − 7 = 5 đơn vị về phía âm, tức (−12) + 7 = −5.</p>'),
      choice(10,'Nhận biết số nguyên tố','Tìm số có đúng hai ước tự nhiên.', 'B',
        '<p>4 = 2 × 2, 15 = 3 × 5 và 10 = 2 × 5 là hợp số. Chỉ 2 có đúng hai ước 1 và 2. Đây cũng là số nguyên tố chẵn duy nhất.</p>'),
      choice(9,'Điền chữ số vào 30□','Xét tổng chữ số để chia hết cho 9, rồi kiểm tra tính chẵn.', 'C',
        '<p>Gọi chữ số cần điền là a. Tổng chữ số là 3 + a, nằm từ 3 đến 12. Bội duy nhất của 9 ở đó là 9 nên a = 6.</p><p>306 chia hết cho 2 vì tận cùng bằng 6. Tổng chữ số bằng 9 nên 306 cũng chia hết cho 9 và 3.</p>'),
      choice(22,'Trục đối xứng của các hình','Thử gấp qua hai đỉnh đối diện và qua trung điểm hai cạnh đối diện của lục giác đều.', 'C',
        '<p>Lục giác đều có 3 trục qua các cặp đỉnh đối diện và 3 trục qua trung điểm các cặp cạnh đối diện, tổng cộng 6 trục.</p><p>Đoạn thẳng có 2 trục, tam giác đều có 3. Một hình bình hành bất kì không nhất thiết có trục đối xứng.</p>'),
      choice(23,'Chữ nào có tâm đối xứng?','Xoay từng chữ trong mẫu in nửa vòng, không lật qua gương.', 'B',
        '<p>Trong mẫu chữ của đề, H, N và X trùng lại sau khi quay 180°. M khi quay giống W, còn nét dọc của K đổi sang phía kia. Vậy chọn bộ H, N, X.</p>'),
    ],
    '602': [
      choice(13,'Đọc nhiệt độ âm','Dùng các số ghi trong bảng, không dựa vào hình minh họa. Nơi lạnh nhất có nhiệt độ nhỏ nhất.', 'C',
        r`<p>So sánh các số âm: \(-220 < -214 < -180 < -150\). Theo bảng, −220° ứng với Sao Hải Vương. Số âm càng xa 0 về bên trái thì càng nhỏ.</p>`),
      choice(1,'Liệt kê phần tử theo hai đầu mút','Xét cả 0. Dấu nhỏ hơn nghiêm ngặt loại đầu mút nào?', 'B',
        r`<p>Vì \(-1 < x\le2\) và x là số nguyên nên nhận 0, 1, 2. Không nhận −1. Vậy \(A=\{0;1;2\}\).</p>`),
      choice(13,'Số đối của −31','Hai số đối nhau có tổng bằng 0.', 'A',
        '<p>Số đối của −31 là 31 vì (−31) + 31 = 0. Giữ nguyên chữ số hàng chục và hàng đơn vị.</p>'),
      choice(16,'Tổng của hai số đối nhau','Nếu đi 12 bước sang phải rồi 12 bước sang trái thì trở về đâu?', 'C',
        '<p>12 và −12 là hai số đối nhau. Do đó 12 + (−12) = 0, không phải 24.</p>'),
      choice(10,'Tập hợp chỉ gồm số nguyên tố','Loại các tập có 0 hoặc 1. Đọc kĩ cả hai phương án cuối.', 'C và D',
        '<p>1 không phải số nguyên tố nên loại A. 0 cũng không phải số nguyên tố nên loại B. Mỗi số 5, 7 và 11 chỉ có hai ước dương là 1 và chính nó.</p><div class="warn"><p><strong>Hai lựa chọn trùng nhau.</strong> C và D trên ảnh gốc đều in {5; 7; 11}. Bảng đáp án của trường ghi D, nhưng theo nội dung đã in, C cũng đúng.</p></div>'),
      choice(9,'Chia hết cho 2, 3 và 5','Dùng chữ số tận cùng để lọc trước, sau đó xét tổng chữ số.', 'D',
        '<p>Muốn chia hết cho cả 2 và 5 phải tận cùng bằng 0. Trong bốn số chỉ có 360. Tổng chữ số 3 + 6 + 0 = 9 chia hết cho 3 nên số này thỏa cả ba điều kiện.</p>'),
      choice(22,'Trục đối xứng của biển báo','Khi gấp phải khớp cả khung tam giác lẫn hình bên trong.', 'C',
        '<p>Các biển a, b và d có thể gấp theo đường thẳng đứng qua đỉnh. Ở biển c, nhánh ngang chỉ nhô về một bên; hai trục nghiêng của khung cũng không giữ nguyên hình bên trong. Vậy biển c không có trục đối xứng.</p>'),
      choice(23,'Có tâm nhưng không có trục đối xứng','Thử một hình bình hành nghiêng có hai cạnh kề khác độ dài, không có góc vuông.', 'A',
        '<p>Hình bình hành đó có tâm tại giao điểm hai đường chéo nhưng không có trục đối xứng. Hình thoi, hình lục giác đều và hình tròn đều có trục.</p><p>Phương án A hiểu là hình bình hành thông thường. Không nên kết luận mọi hình bình hành đều không có trục: hình chữ nhật và hình thoi là những trường hợp đặc biệt.</p>'),
    ],
  };

  function calculate(first) {
    return [
      task('1a',.5,16,'Ghép các số đối nhau','Giữ dấu khi đổi chỗ các số hạng. Tìm cặp có tổng bằng 0.',first?'−100':'100',first?
        '<p>Ghép 2 025 với −2 025 được 0. Hai số còn lại đều âm: (−26) + (−74) = −(26 + 74) = −100. Cộng thêm 0 không thay đổi kết quả.</p>':
        '<p>Ghép (−2 025) + 2 025 = 0. Còn (−25) + 125 = 125 − 25 = 100. Dấu dương vì 125 lớn hơn 25.</p>'),
      task('1b',.5,5,'Đặt thừa số chung','Dấu chấm giữa các số là phép nhân. Thừa số nào xuất hiện trong cả ba tích?',first?'8 500':'1 100',first?
        r`<p>Cả ba tích cùng chứa 85. Dùng tính chất phân phối theo chiều ngược:</p>\[\begin{aligned}&85\cdot12+85\cdot36+85\cdot52\\&=85(12+36+52)\\&=85\cdot100=8\,500.\end{aligned}\]`:
        r`<p>Giữ nguyên dấu trừ ở tích cuối:</p>\[\begin{aligned}&11\cdot75+11\cdot50-11\cdot25\\&=11(75+50-25)\\&=11\cdot100=1\,100.\end{aligned}\]`),
      task('1c',.5,6,'Thương hai lũy thừa','Chia hai lũy thừa cùng cơ số bằng cách trừ số mũ. Làm nhân chia trước cộng trừ.',first?'33':'7',first?
        r`<p>Ta có \(2^3=8\), \(4^5:4^3=4^2=16\) và \(81:3^2=81:9=9\). Vì vậy:</p>\[\begin{aligned}5\cdot8-16+9&=40-16+9\\&=24+9=33.\end{aligned}\]`:
        r`<p>Ta có \(14\cdot5=70\), \(11^0=1\) và \(8^9:8^7=8^2=64\). Vậy kết quả là \(70+1-64=7\). Không chia hai số mũ cho nhau.</p>`),
      task('1d',.5,7,'Tính từ trong ngoặc ra ngoài','Rút gọn ngoặc tròn trước, sau đó mới xử lí ngoặc vuông.',first?'40':'100',first?
        r`<p>Trong ngoặc tròn: \(5^2\cdot2-7^2=50-49=1\). Lũy thừa có số mũ rất lớn trở thành \(1^{2025}=1\). Mặt khác \(2026^0=1\).</p><p>Cả ngoặc vuông bằng 1 + 1 = 2. Nhân với 20 được 40.</p>`:
        r`<p>Trong ngoặc tròn: \(26-4^2=10\). Trong ngoặc vuông: \(10\cdot5-5^2=50-25=25\).</p><p>Đặt thừa số 25 ra ngoài: \(17\cdot25-13\cdot25=(17-13)\cdot25=100\).</p>`),
    ];
  }
  function unknowns(first) {
    return [
      task('2a',.5,4,'Tìm số bị trừ','Số bị trừ bằng hiệu cộng với số trừ.',first?'x = 74':'x = 150',first?
        '<p>Từ x − 46 = 28, cộng 46 vào hai vế được x = 28 + 46 = 74. Thử lại: 74 − 46 = 28.</p>':
        '<p>Từ x − 25 = 125, cộng 25 vào hai vế được x = 125 + 25 = 150. Thử lại: 150 − 25 = 125.</p>'),
      task('2b',.5,7,'Tìm thừa số chưa biết','Tính hết vế phải, bớt số hạng đã biết ở vế trái rồi mới chia.',first?'x = 21':'x = 29',first?
        r`<p>Vế phải là \(15\cdot2^2=60\). Suy ra \(2x=60-18=42\), rồi \(x=42:2=21\). Thử lại: \(2\cdot21+18=60\).</p>`:
        r`<p>Vế phải là \(5^2\cdot2^2=25\cdot4=100\). Suy ra \(3x=100-13=87\), nên \(x=87:3=29\). Kiểm tra: \(3\cdot29+13=100\).</p>`),
      task('2c',.5,6,first?'Tìm cơ số':'Tìm số mũ',first?'Viết 27 thành lập phương của một số tự nhiên.':'Viết 125 thành lũy thừa cơ số 5.',first?'x = 4':'x = 9',first?
        r`<p>Vì \(27=3^3\), từ \((x-1)^3=3^3\) suy ra \(x-1=3\). Cộng 1 được x = 4. Thử lại: \((4-1)^3=27\).</p>`:
        r`<p>Ta có \(125=5^3\). Hai lũy thừa cùng cơ số 5 bằng nhau nên số mũ bằng nhau: \(x-6=3\). Vậy x = 9. Thử lại: \(5^{9-6}=125\).</p>`),
      task('2d',.5,11,'Lọc các ước chung','Ở đây x là số chia. Liệt kê ước chung rồi mới xét hai đầu mút.',first?'x ∈ {2; 3; 6; 9}':'x = 6',first?
        r`<p>36 và 54 đều chia hết cho x nên x là ước chung dương. Có \(36=2^2\cdot3^2\), \(54=2\cdot3^3\), nên ƯCLN bằng \(2\cdot3^2=18\).</p><p>Các ước của 18 là 1, 2, 3, 6, 9, 18. Điều kiện \(1 < x\le9\) loại 1 và 18 nhưng nhận 9. Đừng chỉ lấy riêng ƯCLN.</p>`:
        r`<p>Ta có \(42=2\cdot3\cdot7\), \(54=2\cdot3^3\), nên ƯCLN bằng 6. Ước chung là 1, 2, 3 và 6.</p><p>Vì \(3 < x < 8\), chỉ nhận x = 6. Kiểm tra: 42 : 6 = 7 và 54 : 6 = 9.</p>`),
    ];
  }
  function lineUp(first) {
    const [a,b,c,lo,hi,m,answer] = first?[10,12,15,280,350,60,300]:[12,15,27,1600,1700,540,1620];
    return task('3',1.5,12,first?'Xếp hàng đi Đình Lệ Mật':'Xếp hàng toàn trường',
      'Sĩ số là số bị chia, không phải số chia. Tìm bội chung rồi đối chiếu khoảng đề cho.',`${answer} học sinh`,r`
      <p><strong>1. Lập điều kiện.</strong> Gọi x là số học sinh ${first?'khối 6':'của trường'}. Ta có \(${lo}\le x\le${hi}\). Xếp ${a}, ${b} hay ${c} hàng đều vừa đủ, nên x là bội chung của cả ba số.</p>
      <p><strong>2. Tìm bước nhảy.</strong> ${first?r`\(10=2\cdot5\), \(12=2^2\cdot3\), \(15=3\cdot5\). Giữ số mũ lớn nhất của mỗi thừa số, được BCNN là \(2^2\cdot3\cdot5=60\).`:r`\(12=2^2\cdot3\), \(15=3\cdot5\), \(27=3^3\). BCNN là \(2^2\cdot3^3\cdot5=540\). Cần giữ đủ ba thừa số 3 để chia hết cho 27.`}</p>
      <figure class="exam-diagram"><svg viewBox="0 0 320 98" role="img" aria-label="Ba bội liên tiếp của ${m}, chỉ ${answer} nằm trong khoảng yêu cầu">
        <rect x="${160+(lo-answer)*110/m}" y="20" width="${(hi-lo)*110/m}" height="38" fill="#bce5dc"/>
        <path class="edge" d="M15 39H305M50 32V46M160 32V46M270 32V46"/>
        <circle class="dot" cx="160" cy="39" r="4"/>
        <g text-anchor="middle"><text x="50" y="78">${answer-m}</text><text x="160" y="78">${answer}</text><text x="270" y="78">${answer+m}</text>
          <text x="105" y="17">+${m}</text><text x="215" y="17">+${m}</text></g></svg>
        <figcaption>Dải màu là khoảng từ ${lo} tới ${hi}. Hai bội liền trước và liền sau đều nằm ngoài khoảng.</figcaption></figure>
      <p><strong>3. Kiểm tra.</strong> Chỉ ${answer} phù hợp. Mỗi hàng có lần lượt ${answer/a}, ${answer/b} và ${answer/c} bạn, đều là số tự nhiên.</p>`);
  }
  function measurement(first) {
    return [
      task('4a',1.5,19,first?'Chu vi và diện tích sân':'Chu vi và diện tích ruộng',
        'Đường bao cần đủ hai lần chiều dài và hai lần chiều rộng. Phần mặt bên trong dùng phép nhân.',first?'44 m và 120 m²':'42 m và 90 m²',first?
        '<p>Chu vi sân là (12 + 10) × 2 = 44 m. Diện tích sân là 12 × 10 = 120 m². Lát nền cần biết diện tích chứ không dùng độ dài đường bao.</p>':
        '<p>Chu vi ruộng là (15 + 6) × 2 = 42 m. Diện tích ruộng là 15 × 6 = 90 m². Chi phí ở câu sau tính theo mét vuông nên dùng 90, không dùng 42.</p>'),
      first ? task('4b',.5,19,'Số thùng gạch cần mua','Đổi cạnh sân về cm. Đếm số viên theo từng chiều, sau đó mới chia theo thùng.','32 thùng',r`
        <p>12 m = 1 200 cm và 10 m = 1 000 cm. Một viên có cạnh 50 cm, nên dọc chiều dài đặt vừa 24 viên, dọc chiều rộng đặt vừa 20 viên.</p>
        <figure class="exam-diagram"><svg viewBox="0 0 320 240" role="img" aria-label="Sân có 20 hàng, mỗi hàng 24 viên gạch vuông">
          <rect x="48" y="29" width="240" height="200" fill="#e2f5f2"/>
          <rect x="48" y="29" width="240" height="10" fill="#ffd69b"/>
          <path fill="none" stroke="#38616b" stroke-width=".8" d="${Array.from({length:25},(_,i)=>`M${48+i*10} 29v200`).join('')}${Array.from({length:21},(_,i)=>`M48 ${29+i*10}h240`).join('')}"/>
          <text x="168" y="20" text-anchor="middle">24 viên</text><text x="27" y="129" text-anchor="middle">20</text></svg>
          <figcaption>Hàng màu vàng có 24 viên. Cả sân là 20 hàng như thế, không phải 24 + 20 viên.</figcaption></figure>
        <p>Cần 24 × 20 = 480 viên. Mỗi thùng 15 viên, nên 480 : 15 = 32 thùng, vừa đủ. Kiểm tra: 4 viên phủ 1 m² nên 120 m² cần 480 viên.</p>`) :
        task('4b',.5,5,'Chi phí mua cây giống','Tính diện tích trồng cây ăn quả trước. Hai loại cây có hai đơn giá khác nhau.','Khoảng 9 200 000 đồng',r`
        <p>Toàn bộ 90 m² gồm 50 m² trồng hoa hồng và 90 − 50 = 40 m² trồng cây ăn quả.</p>
        <figure class="exam-diagram"><svg viewBox="0 0 320 112" role="img" aria-label="Chín phần bằng nhau, mỗi phần mười mét vuông; năm phần hoa hồng và bốn phần cây ăn quả">
          <rect x="16" y="30" width="160" height="38" fill="#ffd5c1"/><rect x="176" y="30" width="128" height="38" fill="#bde8cf"/>
          <path class="edge" d="M16 30H304V68H16Z${Array.from({length:8},(_,i)=>`M${48+i*32} 30v38`).join('')}"/>
          <g text-anchor="middle"><text x="96" y="21">Hoa hồng</text><text x="240" y="21">Cây ăn quả</text><text x="96" y="92">50 m²</text><text x="240" y="92">40 m²</text></g></svg>
          <figcaption>Sơ đồ diện tích: mỗi ô biểu thị 10 m², không phải bản vẽ cách bố trí cây.</figcaption></figure>
        <p>Hoa hồng: 50 × 80 000 = 4 000 000 đồng. Cây ăn quả: 40 × 130 000 = 5 200 000 đồng.</p>
        <p>Cộng hai khoản được khoảng 9 200 000 đồng. Nếu tính cả 90 m² theo cùng một đơn giá thì sẽ bỏ qua sự khác nhau giữa hai loại cây.</p>`),
    ];
  }
  function irreducible(first) {
    const a=first?4:2, b=a+1;
    return task('5',.5,29,'Chứng minh phân số luôn tối giản',
      'Gọi d là một ước chung dương của tử và mẫu. Lấy mẫu trừ tử được gì? Sau đó tìm cách tạo ra 1.', 'ƯCLN của tử và mẫu bằng 1',r`
      <p>Không chỉ thử vài giá trị n. Với mọi \(n\in\mathbb N\), cả \(${a}n+1\) và \(${b}n+1\) đều dương. Gọi d là một ước chung dương của chúng.</p>
      <ol><li>Hai số đều chia hết cho d nên hiệu cũng chia hết cho d. Hiệu là \((${b}n+1)-(${a}n+1)=n\).</li>
        <li>Vì n chia hết cho d nên \(${a}n\) cũng chia hết cho d. Lấy tử trừ đi số đó: \((${a}n+1)-${a}n=1\). Vậy 1 chia hết cho d.</li>
        <li>Ước dương duy nhất của 1 là 1. Do đó \(\dfrac{${a}n+1}{${b}n+1}\) tối giản với mọi n tự nhiên.</li></ol>
      <p><strong>Cách trong hướng dẫn chấm:</strong> nhân tử với ${b}, nhân mẫu với ${a} để cùng có hạng tử ${a*b}n, rồi lấy hiệu. Kết quả vẫn là 1. Khi n = 0, phân số là 1/1, cũng thỏa.</p>`);
  }
  const editions = [
    {code:'601',page:1,key:3,keyNote:'Hướng dẫn chấm mã 601 ở trang 3–4 của PDF. Đề thi ngày 25/12/2025.'},
    {code:'602',page:5,key:7,keyNote:'Hướng dẫn chấm mã 602 ở trang 7–8 của PDF. Chú ý hai lựa chọn trùng nhau ở I.5.'},
  ];
  function questionsFor({code}) {
    const first=code==='601';
    return [
      ['I','Trắc nghiệm · 2 điểm, mỗi câu 0,25 điểm',multipleChoice[code]],
      ['II','Tự luận · 8 điểm',[...calculate(first),...unknowns(first),lineUp(first),...measurement(first),irreducible(first)]],
    ];
  }
  const practice = r`<section><h3>Tự luyện thêm · không tính điểm</h3>
    <ol><li>Thay □ bằng chữ số nào để 4□2 chia hết cho cả 2 và 9?</li>
      <li>Có từ 100 đến 140 học sinh, xếp 8 hàng hay 12 hàng đều vừa đủ. Có mấy học sinh?</li>
      <li>Chứng minh \((6n+1)/(7n+1)\) tối giản với mọi số tự nhiên n.</li></ol>
    <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary><ol>
      <li>Tận cùng bằng 2, tổng chữ số là 6 + □. Chọn 3 để tổng bằng 9, được 432.</li>
      <li>BCNN(8, 12) = 24. Chỉ 120 nằm trong khoảng đã cho vì hai bội kề là 96 và 144.</li>
      <li>Ước chung dương của hai số cũng là ước của hiệu n, nên là ước của 6n. Lấy 6n + 1 trừ 6n được 1. Ước chung đó chỉ có thể là 1.</li>
    </ol></details></section>`;
  addSchoolFinals({grade:6, school:'THCS Ái Mộ', place:'Bồ Đề, Hà Nội', slug:'ai-mo', sections:'hai',
    editions, pageCount:2, questionsFor, practice});
})();
