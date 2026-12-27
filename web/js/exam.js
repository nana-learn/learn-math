// Ôn Toán vào lớp 10 công lập không chuyên, Hà Nội.
// Câu trong bài lấy từ đề chính thức của Sở GDĐT Hà Nội, các năm 2022–2026,
// và các đề thi thử của trường, phòng GD&ĐT Hà Nội năm học 2025–2026 và 2026–2027.
// Lời giải ngắn là lời giải riêng, đã đối chiếu đáp án chính thức 2024, 2025, 2026.
// Use the same grouped data in the revision lesson and in the two original papers.
function hanoiFrequencyTable(year) {
  const { label, start, step, counts } = {
    2026: { label: 'Chiều cao (cm)', start: 140, step: 5, counts: [10, 18, 14, 6, 2] },
    2025: { label: 'Thời gian (giờ)', start: 0, step: 4, counts: [17, 72, 94, 75, 42] },
  }[year];
  return `<table>
    <thead><tr><th scope="col">${label}</th><th scope="col">Số học sinh</th></tr></thead>
    <tbody>${counts.map((count, i) => {
      const a = start + i * step;
      return `<tr><th scope="row">[${a}; ${a + step})</th><td>${count}</td></tr>`;
    }).join('')}</tbody>
  </table>`;
}

const THI10_CHAPTERS = [
  { id: 1, label: "Câu I", title: "Thống kê và xác suất" },
  { id: 2, label: "Câu II", title: "Biểu thức chứa căn" },
  { id: 3, label: "Câu III", title: "Phương trình, hệ và Viète" },
  { id: 4, label: "Câu IV", title: "Hình trụ, hình nón và chứng minh" },
  { id: 5, label: "Câu V", title: "Bài toán tối ưu" },
  { id: 6, label: "Luyện", title: "Số từ đề đã ra" },
  { id: 7, label: "Đề thử", title: "Đề thử các trường Hà Nội" },
];

const THI10_LESSONS = [
  {
    id: "tv10-1",
    num: 1,
    chapter: 1,
    title: "Tần số ghép nhóm",
    summary: "Đọc đúng nhóm [a; b), cộng tần số ra đúng cỡ mẫu, rồi đổi thành phần trăm.",
    body: String.raw`
      <p>Từ 2025, câu I mở bằng bảng tần số ghép nhóm. Năm 2024 không hỏi thống kê ở câu I. Kỹ năng thì giống nhau: đọc đầu mút, cộng, chia.</p>
      <div class="idea">
        <p><strong>Ba việc.</strong> Cộng các tần số, tổng phải bằng cỡ mẫu. Tìm đúng nhóm được hỏi. Chia cho cỡ mẫu rồi nhân 100%. Nhóm \([a;\ b)\) lấy \(a\), không lấy \(b\).</p>
      </div>
      <div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Tần số là số học sinh, không phải phần trăm. Ví dụ: 14 trong 50 bạn là \(28\%\), không phải \(14\%\). Nếu bạn cao đúng 155 cm, hãy tìm nhóm <em>bắt đầu</em> ở 155.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2026, câu I.1.</strong> Chiều cao của 50 học sinh lớp 6, đơn vị cm.</p>
        ${hanoiFrequencyTable(2026)}
        <p>Tần số nhóm \([150;\ 155)\) là 14. Kiểm tra \(10 + 18 + 14 + 6 + 2 = 50\). Tần số tương đối \(\dfrac{14}{50} \cdot 100\% = 28\%\). Bạn cao đúng 155 cm không thuộc nhóm này. 155 thuộc \([155;\ 160)\).</p>
      </div>
      <figure class="figure">
        <svg viewBox="0 0 360 210" role="img" aria-label="Biểu đồ cột tần số chiều cao 50 học sinh lớp 6">
          <line x1="60" y1="30" x2="60" y2="170" stroke="#DDDDDD" stroke-width="2"/>
          <line x1="60" y1="170" x2="345" y2="170" stroke="#DDDDDD" stroke-width="2"/>
          <text x="28" y="46" font-size="12" fill="#9A72AC">HS</text>
          <text x="54" y="30" font-size="12" text-anchor="end">20</text>
          <text x="54" y="66" font-size="12" text-anchor="end">15</text>
          <text x="54" y="102" font-size="12" text-anchor="end">10</text>
          <text x="54" y="138" font-size="12" text-anchor="end">5</text>
          <line x1="60" y1="26" x2="345" y2="26" stroke="#DDDDDD" stroke-width="0.5" stroke-dasharray="3 3"/>
          <line x1="60" y1="62" x2="345" y2="62" stroke="#DDDDDD" stroke-width="0.5" stroke-dasharray="3 3"/>
          <line x1="60" y1="98" x2="345" y2="98" stroke="#DDDDDD" stroke-width="0.5" stroke-dasharray="3 3"/>
          <line x1="60" y1="134" x2="345" y2="134" stroke="#DDDDDD" stroke-width="0.5" stroke-dasharray="3 3"/>
          <rect x="70" y="98" width="50" height="72" fill="#58C4DD" fill-opacity="0.35" stroke="#58C4DD" stroke-width="1.5"/>
          <rect x="125" y="40" width="50" height="130" fill="#FC6255" fill-opacity="0.35" stroke="#FC6255" stroke-width="1.5"/>
          <rect x="180" y="69" width="50" height="101" fill="#83C167" fill-opacity="0.35" stroke="#83C167" stroke-width="1.5"/>
          <rect x="235" y="127" width="50" height="43" fill="#9A72AC" fill-opacity="0.35" stroke="#9A72AC" stroke-width="1.5"/>
          <rect x="290" y="156" width="50" height="14" fill="#58C4DD" fill-opacity="0.35" stroke="#58C4DD" stroke-width="1.5"/>
          <text x="95" y="90" font-size="12" text-anchor="middle">10</text>
          <text x="150" y="32" font-size="12" text-anchor="middle">18</text>
          <text x="205" y="61" font-size="12" text-anchor="middle">14</text>
          <text x="260" y="119" font-size="12" text-anchor="middle">6</text>
          <text x="315" y="148" font-size="12" text-anchor="middle">2</text>
          <text x="95" y="186" font-size="12" text-anchor="middle">[140;145)</text>
          <text x="150" y="186" font-size="12" text-anchor="middle">[145;150)</text>
          <text x="205" y="186" font-size="12" text-anchor="middle">[150;155)</text>
          <text x="260" y="186" font-size="12" text-anchor="middle">[155;160)</text>
          <text x="315" y="186" font-size="12" text-anchor="middle">[160;165)</text>
          <text x="180" y="202" font-size="12" fill="#9A72AC" text-anchor="middle">Chiều cao (cm)</text>
        </svg>
        <figcaption>Cộng các cột: 10 + 18 + 14 + 6 + 2 = 50. Nhóm [150;155) có 14 học sinh, tần số tương đối 28%.</figcaption>
      </figure>

      <div class="examq">
        <p><strong>Hà Nội 2025, câu I.1.</strong> Thời gian tự học của 300 học sinh lớp 9, đơn vị giờ.</p>
        ${hanoiFrequencyTable(2025)}
        <p>\(17 + 72 + 94 + 75 + 42 = 300\). Nhóm \([12;\ 16)\) có tần số 75, tần số tương đối \(\dfrac{75}{300} \cdot 100\% = 25\%\). Bạn học đúng 16 giờ thuộc \([16;\ 20)\), không thuộc \([12;\ 16)\).</p>
      </div>
      
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Nhóm [150; 155) có 14 học sinh trong 50. Tần số tương đối là gì? <em>— 14/50 × 100% = 28%, không phải 14%.</em></p>
        <p>Bạn cao đúng 155 cm thuộc nhóm nào? <em>— [155; 160), không thuộc [150; 155). Nhóm [a; b) lấy a, không lấy b.</em></p>
      </details>
      <div class="memory"><p><strong>Nhớ nhanh.</strong> Cộng các tần số phải ra cỡ mẫu. Tần số tương đối = tần số : cỡ mẫu × 100%. Nhóm [a; b) lấy a, không lấy b.</p></div>

    `,
    exercises: [
      { type: "num", prompt: "Đề 2026: tần số của nhóm chiều cao [150; 155) là bao nhiêu?", answer: 14, hint: "Tìm dòng có cận trái 150, rồi kiểm tra tổng số học sinh.", explain: "Dòng [150; 155) ghi 14. Tổng 10 + 18 + 14 + 6 + 2 = 50." },
      { type: "num", prompt: "Đề 2026: tần số tương đối của nhóm đó bằng bao nhiêu phần trăm?", answer: 28, hint: "(14/50)·100.", explain: "14/50 = 0,28, tức 28%." },
      { type: "num", prompt: "Đề 2025: tần số của nhóm [12; 16) là bao nhiêu?", answer: 75, hint: "Tìm nhóm có cận trái 12 trong bảng 300 học sinh.", explain: "Nhóm [12; 16) có 75 học sinh. Tổng tần số của năm nhóm là 300." },
      { type: "num", prompt: "Đề 2025: tần số tương đối của nhóm [12; 16) bằng bao nhiêu phần trăm?", answer: 25, hint: "75/300 rồi nhân 100.", explain: "75/300 = 1/4 = 25%." },
      { type: "mc", prompt: "Ở bảng 2026, học sinh cao đúng 155 cm thuộc nhóm nào?", choices: ["[145; 150)", "[150; 155)", "[155; 160)", "[160; 165)"], correct: 2, hint: "[150; 155) không lấy 155.", explain: "Ngoặc tròn bỏ đầu mút phải. 155 thuộc [155; 160)." },
    ],
  },
  {
    id: "tv10-2",
    num: 2,
    chapter: 1,
    title: "Xác suất một lần rút",
    summary: "Viết Ω, đếm kết quả thuận lợi, chỉ chia khi các kết quả ngang nhau.",
    body: String.raw`
      <p>Ý 2 của câu I, các năm 2025 và 2026, đều là rút một lần. Không có lần thứ hai, không có hoàn lại.</p>
      <div class="idea">
        <p>Viết \(\Omega\). Nói các kết quả đồng khả năng vì các thẻ hoặc các bóng cùng loại và được lấy ngẫu nhiên. Rồi</p>
        \[ P(A) = \dfrac{n(A)}{n(\Omega)}. \]
      </div>
      <div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Nhầm đề 2026 thành 10 thẻ. Đếm số 9 trong hộp chỉ có 8 thẻ. Quên rút gọn \(\dfrac{2}{8}\).</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2026, câu I.2.</strong> Hộp có 6 quả bóng cùng loại, ghi 1, 2, 3, 4, 5, 6, mỗi số một quả. Lấy ngẫu nhiên một quả. Biến cố \(A\): số ghi trên quả bóng là số chẵn.</p>
        <p>\(\Omega = \{1, 2, 3, 4, 5, 6\}\), sáu kết quả đồng khả năng. Thuận lợi: 2, 4, 6, nên \(n(A) = 3\). \(P(A) = \dfrac{3}{6} = \dfrac{1}{2}\). Đáp án chính thức là \(\dfrac{1}{2}\).</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2025, câu I.2.</strong> Hộp có 8 thẻ cùng loại, ghi 1 đến 8, mỗi số một thẻ. Rút ngẫu nhiên một thẻ. Biến cố \(A\): số ghi trên thẻ chia hết cho 3.</p>
        <p>\(\Omega\) có 8 phần tử. Thuận lợi: thẻ 3 và thẻ 6. Số 9 chia hết cho 3 nhưng không có trong hộp. \(P(A) = \dfrac{2}{8} = \dfrac{1}{4}\). Đáp án chính thức là \(\dfrac{1}{4}\).</p>
      </div>
      
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Hộp 8 thẻ ghi 1 đến 8, rút một thẻ. Xác suất chia hết cho 3? <em>— 2/8 = 1/4. Không đếm số 9 vì không có trong hộp.</em></p>
        <p>Trước khi chia phải làm gì? <em>— Viết Ω và nói các kết quả đồng khả năng vì các thẻ cùng loại, lấy ngẫu nhiên.</em></p>
      </details>
      <div class="memory"><p><strong>Nhớ nhanh.</strong> Viết Ω, nói các kết quả đồng khả năng, rồi P = n(A) : n(Ω). Rút gọn phân số trước khi nộp.</p></div>

    `,
    exercises: [
      { type: "num", prompt: "Đề 2026, 6 quả bóng ghi 1 đến 6. Biến cố “số chẵn” có bao nhiêu kết quả thuận lợi?", answer: 3, hint: "2, 4 và 6.", explain: "Ba số chẵn. n(Ω) = 6, nên P(A) = 3/6 = 1/2." },
      { type: "num", prompt: "Cùng đề 2026, P(A) = 1/k. Giá trị k bằng bao nhiêu?", answer: 2, hint: "3/6 rút gọn.", explain: "P(A) = 1/2, nên k = 2." },
      { type: "num", prompt: "Đề 2025, 8 thẻ ghi 1 đến 8. Biến cố “chia hết cho 3” có bao nhiêu kết quả thuận lợi?", answer: 2, hint: "Chỉ các số có thật trong hộp.", explain: "Thẻ 3 và thẻ 6. Số 9 không có trong hộp." },
      { type: "num", prompt: "Cùng đề 2025, P(A) = 1/k. Giá trị k bằng bao nhiêu?", answer: 4, hint: "2/8 = 1/4.", explain: "Đáp án chính thức là 1/4, nên k = 4." },
      { type: "mc", prompt: "Vì sao được lấy số thuận lợi chia cho số phần tử của Ω?", choices: ["Vì các quả bóng hoặc các thẻ cùng loại và được lấy ngẫu nhiên", "Vì biến cố là số chẵn", "Vì Ω luôn có 6 phần tử", "Vì xác suất luôn bằng 1/2"], correct: 0, hint: "Công thức ấy cần các kết quả đồng khả năng.", explain: "Cùng loại và lấy ngẫu nhiên thì mỗi kết quả một cơ hội. Không phải vì biến cố là số chẵn." },
    ],
  },
  {
    id: "tv10-3",
    num: 3,
    chapter: 2,
    title: "Rút gọn căn rồi mới tìm x",
    summary: "Đặt điều kiện, thay số, đặt t = √x, rồi dùng kết quả đã rút.",
    body: String.raw`
      <p>Năm 2025 và 2026, biểu thức chứa căn là câu II. Năm 2024, cùng dạng ấy là câu I. Năm 2023 cũng mở đầu bằng hai biểu thức. Làm ý 1 bằng cách thế. Làm ý 3 trên biểu thức đã rút, không trên biểu thức gốc.</p>
      
      <div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Bỏ \(x = \dfrac{1}{4}\) vì nó là phân số. Ở đề 2025, lấy \(x = 1\) trong khi đề hỏi số lớn nhất. Ở đề 2024, nhận \(x = 1\): lúc đó \(A - B = 0\), không nhỏ hơn 0.</p>
      </div><div class="examq">
        <p><strong>Hà Nội 2026, câu II.</strong> \(A = \dfrac{\sqrt{x} - 4}{\sqrt{x}}\), \(B = \dfrac{4}{\sqrt{x} - 3} + \dfrac{x - 7\sqrt{x} - 12}{x - 9}\), với \(x > 0\), \(x \neq 9\).</p>
        <p>Khi \(x = 25\), \(\sqrt{x} = 5\), \(A = \dfrac{5 - 4}{5} = \dfrac{1}{5}\).</p>
        <p>Đặt \(t = \sqrt{x}\), \(t > 0\), \(t \neq 3\). Mẫu thứ hai là \((t - 3)(t + 3)\). Quy đồng rồi rút được \(B = \dfrac{t}{t + 3}\). Nhân lại: \(P = A \cdot B = \dfrac{t - 4}{t + 3} = 1 - \dfrac{7}{t + 3}\).</p>
        <p>\(P\) nguyên khi \(\dfrac{7}{t + 3}\) nguyên. Vì \(t>0\), ta có \(0 < \dfrac{7}{t+3} < \dfrac{7}{3}\). Chỉ có thể nhận 1 hoặc 2. Giải \(t+3=7\) hoặc \(t+3=7/2\), được \(t=4\) hoặc \(t=1/2\); cả hai đều khác 3. Vậy \(x = 16\) hoặc \(x = \dfrac{1}{4}\). Đáp án chính thức đúng hai giá trị này.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2025, câu II.</strong> \(A = \dfrac{\sqrt{x} + 2}{\sqrt{x} - 2}\), \(x > 0\), \(x \neq 4\). Khi \(x = 9\), \(A = \dfrac{3 + 2}{3 - 2} = 5\).</p>
        <p>Sau khi rút, \(\dfrac{A}{B} = \dfrac{\sqrt{x}}{\sqrt{x} - 2}\). Điều kiện \(\dfrac{A}{B} < \dfrac{1}{2}\) tương đương \(\dfrac{\sqrt{x} + 2}{2(\sqrt{x} - 2)} < 0\). Tử dương, nên \(\sqrt{x} - 2 < 0\), tức \(x < 4\). Số nguyên dương lớn nhất là \(x = 3\).</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2024, câu I.</strong> \(A = \dfrac{x}{\sqrt{x} - 3}\), \(x > 0\), \(x \neq 9\). Khi \(x = 16\), \(A = \dfrac{16}{4 - 3} = 16\). Đề còn hỏi \(A - B < 0\). Đáp án chính thức: \(0 < x < 9\) và \(x \neq 1\).</p>
        <p><strong>Hà Nội 2023, câu 1.</strong> \(A = \dfrac{x + 2}{\sqrt{x}}\), \(x > 0\), \(x \neq 1\). Khi \(x = 9\), \(A = \dfrac{11}{3}\).</p>
      </div>
      
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Khi tìm x để P nguyên, nghiệm x = 1/4 có bị loại vì là phân số không? <em>— Không. Phân số không phải lý do loại; chỉ loại theo điều kiện x > 0, x ≠ 9.</em></p>
        <p>Ở đề 2025, vì sao không chọn \(x=1\)? <em>— Thay vào được \(-1 < 1/2\), nên 1 có thỏa. Nhưng trong các số nguyên dương 1, 2, 3 thỏa mãn, đề hỏi số <strong>lớn nhất</strong> là 3.</em></p>
      </details>
      <div class="memory"><p><strong>Nhớ nhanh.</strong> Đặt t = √x, phân tích mẫu (x - 9 = (t-3)(t+3)), rút gọn rồi mới thế. Chọn nghiệm theo điều kiện của đề.</p></div>

    `,
    exercises: [
      { type: "num", prompt: "Đề 2026, A = (√x − 4)/√x. Khi x = 25, 5A bằng bao nhiêu?", answer: 1, hint: "A = 1/5.", explain: "√25 = 5, A = 1/5, nên 5A = 1." },
      { type: "text", prompt: "Đề 2026, P = A·B nguyên tại x = 16 và một giá trị nữa. Viết giá trị đó dưới dạng phân số tối giản.", answer: "1/4", hint: "Xét trường hợp 7/(√x + 3) bằng 2. Nhớ bình phương để tìm x.", explain: "√x + 3 = 7/2 nên √x = 1/2. Bình phương được x = 1/4, cho P = −1." },
      { type: "num", prompt: "Đề 2025, A = (√x + 2)/(√x − 2). Khi x = 9, A bằng bao nhiêu?", answer: 5, hint: "√9 = 3.", explain: "A = (3 + 2)/(3 − 2) = 5. Đáp án chính thức." },
      { type: "num", prompt: "Đề 2025 hỏi số nguyên dương x lớn nhất để A/B < 1/2. Số đó là bao nhiêu?", answer: 3, hint: "Bất phương trình dẫn tới x < 4.", explain: "x nguyên dương và x < 4, lớn nhất là 3." },
      { type: "num", prompt: "Đề 2024, A = x/(√x − 3). Khi x = 16, A bằng bao nhiêu?", answer: 16, hint: "√16 = 4, mẫu bằng 1.", explain: "16/(4 − 3) = 16. Đáp án chính thức." },
      { type: "num", prompt: "Đề 2023, A = (x + 2)/√x. Khi x = 9, 3A bằng bao nhiêu?", answer: 11, hint: "A = 11/3.", explain: "(9 + 2)/3 = 11/3, nên 3A = 11." },
    ],
  },
  {
    id: "tv10-bai-13",
    num: 13,
    chapter: 2,
    title: "Bài 13 · Rút gọn biểu thức chứa căn",
    summary: "Học từng bước từ ảnh đề: đặt t = √x, phân tích nhân tử, rút gọn P rồi tìm x để P = 7.",
    body: String.raw`
      <p>Mục tiêu: hiểu <strong>vì sao rút gọn được</strong>, không chỉ chép đáp số. Em hãy thử mỗi bước trên giấy trước khi đọc tiếp. Toàn bộ hướng dẫn và phần tự luyện nằm trên trang này.</p>
      <div class="examq">
        <p><strong>Đề bài 13</strong> (chép từ ảnh <code>bai_13.jpg</code>). Cho biểu thức</p>
        \[
          \begin{aligned}
            P&=\dfrac{x^2-\sqrt{x}}{x+\sqrt{x}+1}\\
             &\quad-\dfrac{2x+\sqrt{x}}{\sqrt{x}}+\dfrac{2(x-1)}{\sqrt{x}-1},
          \end{aligned}
        \]
        <p>với \(x>0,\ x\ne1\).</p>
        <p><strong>a)</strong> Rút gọn biểu thức \(P\).<br><strong>b)</strong> Tìm các giá trị của \(x\) để \(P=7\).</p>
      </div>

      <h2>1. Đổi căn thành một ẩn dễ nhìn</h2>
      <p>Đặt \(t=\sqrt{x}\). Khi đó \(t>0,\ t\ne1\), và</p>
      \[ x=t^2,\qquad x^2=(t^2)^2=t^4. \]
      <p>Chú ý: \(x^2\) trở thành <strong>\(t^4\), không phải \(t^2\)</strong>. Thay vào đề:</p>
      \[
        \begin{aligned}
          P&=\dfrac{t^4-t}{t^2+t+1}\\
           &\quad-\dfrac{2t^2+t}{t}+\dfrac{2(t^2-1)}{t-1}.
        \end{aligned}
      \]
      <div class="idea">
        <p><strong>Nhìn mẫu để tìm cách phân tích tử.</strong> Mẫu \(t^2+t+1\) gợi nhớ \(t^3-1\); mẫu \(t-1\) gợi nhớ \(t^2-1\). Vì vậy, hãy rút gọn <em>từng phân thức</em> trước, không cần quy đồng cả ba.</p>
        \[ t^3-1=(t-1)(t^2+t+1), \]
        \[ t^2-1=(t-1)(t+1). \]
      </div>

      <h2>2. Rút gọn ba phân thức</h2>
      <h3>Phân thức thứ nhất: tách t, rồi dùng hiệu hai lập phương</h3>
      \[
        \begin{aligned}
          t^4-t&=t(t^3-1)\\
               &=t(t-1)(t^2+t+1).
        \end{aligned}
      \]
      <p>Tử có đúng nhân tử giống mẫu. Vì \(t^2+t+1>0\), ta chia cả tử và mẫu cho nhân tử ấy:</p>
      \[
        \begin{aligned}
          \dfrac{t(t-1)(t^2+t+1)}{t^2+t+1}&=t(t-1)\\
                                               &=t^2-t.
        \end{aligned}
      \]
      <h3>Phân thức thứ hai: đặt t làm nhân tử chung</h3>
      \[
        \begin{aligned}
          \dfrac{2t^2+t}{t}&=\dfrac{t(2t+1)}{t}\\
                          &=2t+1\quad(t>0).
        \end{aligned}
      \]
      <p>Trong \(P\), phía trước phân thức này là <strong>dấu trừ</strong>, nên phải viết \(-(2t+1)=-2t-1\).</p>
      <h3>Phân thức thứ ba: dùng hiệu hai bình phương</h3>
      \[
        \begin{aligned}
          \dfrac{2(t^2-1)}{t-1}&=\dfrac{2(t-1)(t+1)}{t-1}\\
                              &=2(t+1).
        \end{aligned}
      \]
      <p>Được phép chia cho \(t-1\) vì \(t\ne1\).</p>
      <div class="warn">
        <p><strong>Chỉ khử nhân tử chung, không khử các số hạng trong tổng.</strong> Phải viết tử thành tích trước khi rút gọn. Dù mẫu đã được khử, điều kiện ban đầu \(x>0,\ x\ne1\) vẫn phải giữ.</p>
      </div>

      <h2>3. Ghép lại — hoàn thành câu a</h2>
      \[
        \begin{aligned}
          P&=(t^2-t)-(2t+1)+2(t+1)\\
           &=t^2-t-2t-1+2t+2\\
           &=t^2-t+1.
        \end{aligned}
      \]
      <p>Hai số hạng \(-2t\) và \(+2t\) triệt tiêu; \(-1+2=1\). Thay \(t=\sqrt{x}\), \(t^2=x\):</p>
      <div class="memory">
        <p><strong>Kết quả câu a:</strong> \(\boxed{P=x-\sqrt{x}+1}\), với \(x>0,\ x\ne1\).</p>
      </div>

      <h2>4. Dùng kết quả rút gọn để giải câu b</h2>
      <p>Giữ ẩn \(t\) để không phải giải trực tiếp một phương trình chứa căn:</p>
      \[
        \begin{aligned}
          P=7&\iff t^2-t+1=7\\
             &\iff t^2-t-6=0\\
             &\iff (t-3)(t+2)=0.
        \end{aligned}
      \]
      <p>Vì sao tách được như vậy? Hai số \(-3\) và \(2\) có tổng \(-1\), tích \(-6\).</p>
      <ul>
        <li>\(t=3\): nhận vì \(t>0,\ t\ne1\). Suy ra \(x=t^2=9\).</li>
        <li>\(t=-2\): loại vì \(t=\sqrt{x}>0\). <strong>Không bình phương nghiệm bị loại để nhận \(x=4\).</strong></li>
      </ul>
      <p>Đối chiếu: \(9>0\), \(9\ne1\). Thử vào <strong>biểu thức ban đầu</strong> để kiểm tra cả phép rút gọn:</p>
      \[
        \begin{aligned}
          P(9)&=\dfrac{81-3}{9+3+1}\\
              &\quad-\dfrac{18+3}{3}+\dfrac{2(9-1)}{3-1}\\
              &=6-7+8=7.
        \end{aligned}
      \]
      <div class="memory">
        <p><strong>Kết quả câu b:</strong> giá trị duy nhất là \(\boxed{x=9}\).</p>
        <p><strong>Cách làm để nhớ:</strong> Điều kiện → đặt \(t=\sqrt{x}\) → phân tích tử thành tích → rút gọn từng phân thức → giải theo \(t\) → loại nghiệm sai điều kiện → trả về \(x=t^2\).</p>
      </div>
      <p><strong>Đến lượt em:</strong> che lời giải và làm ba câu bên dưới. Đừng chỉ nhớ \(x=9\); hãy giải thích được mỗi phép rút gọn.</p>
    `,
    exercises: [
      {
        type: "mc",
        prompt: String.raw`Đặt \(t=\sqrt{x}\). Phân tích nào đúng với tử \(x^2-\sqrt{x}\)?`,
        choices: [
          String.raw`\(t(t-1)\)`,
          String.raw`\(t(t-1)(t^2+t+1)\)`,
          String.raw`\(t(t+1)(t^2-t+1)\)`,
        ],
        correct: 1,
        hint: String.raw`\(x=t^2\) nên \(x^2=t^4\). Tách \(t\), rồi dùng công thức \(t^3-1\).`,
        explain: String.raw`\(t^4-t=t(t^3-1)=t(t-1)(t^2+t+1)\). Nhân tử cuối chính là mẫu thứ nhất.`,
      },
      {
        type: "mc",
        prompt: String.raw`Bỏ ngoặc trong \(-(2t+1)\), em được gì?`,
        choices: [String.raw`\(-2t+1\)`, String.raw`\(2t-1\)`, String.raw`\(-2t-1\)`],
        correct: 2,
        hint: "Dấu trừ trước ngoặc đổi dấu mọi số hạng trong ngoặc.",
        explain: String.raw`\(-(2t+1)=-2t-1\). Sau đó \(-2t+2t=0\) và \(-1+2=1\).`,
      },
      {
        type: "mc",
        prompt: String.raw`Từ \((t-3)(t+2)=0\), kết luận nào đúng cho câu b?`,
        choices: [
          String.raw`\(x=9\) hoặc \(x=4\)`,
          String.raw`Chỉ \(x=3\)`,
          String.raw`Chỉ \(x=9\)`,
        ],
        correct: 2,
        hint: String.raw`Kiểm tra \(t>0,\ t\ne1\) trước, rồi mới tính \(x=t^2\).`,
        explain: String.raw`Loại \(t=-2\) vì căn bậc hai không âm. Nhận \(t=3\), suy ra \(x=9\), thỏa điều kiện. Nếu thử \(x=4\) thì \(P=4-2+1=3\ne7\).`,
      },
    ],
  },
  {
    id: "tv10-4",
    num: 4,
    chapter: 3,
    title: "Một phương trình, rồi một hệ",
    summary: "Gọi ẩn, ghi điều kiện, lập quan hệ, giải, loại nghiệm không đúng đề.",
    body: String.raw`
      <p>Câu thực tế gần như năm nào cũng có. Một bài là một phương trình. Một bài là một hệ. Thời gian bằng quãng đường chia vận tốc. Tiền bằng đơn giá nhân số lượng.</p>
<div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Đọc kĩ đề hỏi một phương trình hay một hệ. “Kế hoạch may mỗi ngày \(x\)” là một ẩn; “hoa hồng và hoa cúc” là hai ẩn phải viết hai phương trình. Đổi đơn vị trước khi nhân: thời gian bằng quãng đường chia vận tốc, tiền bằng đơn giá nhân số lượng, và nhớ điều kiện \(x\) nguyên dương hay không âm.</p>
      </div>
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>"Kế hoạch may mỗi ngày x" là một ẩn hay hai? <em>— Một ẩn, nên một phương trình. "Hoa hồng và hoa cúc" là hai ẩn, phải viết hai phương trình.</em></p>
        <p>Thời gian bằng gì? <em>— Quãng đường chia vận tốc, không phải nhân. Tiền bằng đơn giá nhân số lượng.</em></p>
      </details>
      <div class="memory"><p><strong>Nhớ nhanh.</strong> Đọc đề hỏi một phương trình hay một hệ. Thời gian = quãng đường : vận tốc. Tiền = đơn giá × số lượng. Ghi điều kiện nguyên dương.</p></div>

      <div class="examq">
        <p><strong>Hà Nội 2026, câu III.1.</strong> Kế hoạch may mỗi ngày \(x\) chiếc, \(x\) nguyên dương. Ba ngày đầu may đúng kế hoạch. Bảy ngày sau, mỗi ngày may hơn kế hoạch 5 chiếc. Sau 10 ngày được 335 chiếc.</p>
        \[ 3x + 7(x + 5) = 335. \]
        <p>\(10x + 35 = 335\), \(x = 30\). Đáp án: mỗi ngày theo kế hoạch may 30 chiếc.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2026, câu III.2.</strong> 25 bông hoa hồng và hoa cúc, hết 180 nghìn đồng. Hồng 8 nghìn, cúc 6 nghìn. Gọi \(x\) là số hoa hồng, \(y\) là số hoa cúc, nguyên không âm.</p>
        \[ \begin{cases} x + y = 25 \\ 8x + 6y = 180. \end{cases} \]
        <p>Thế \(y = 25 - x\): \(8x + 6(25 - x) = 180\), \(2x = 30\), \(x = 15\), \(y = 10\). Đáp án: 15 hồng và 10 cúc.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2025, câu III.1.</strong> Hà Nội đi Hải Phòng 60 km/h, về 40 km/h, cùng quãng đường. Chiều đi ít hơn chiều về 1 giờ. Gọi quãng đường \(x\) km, \(x > 0\).</p>
        \[ \dfrac{x}{40} - \dfrac{x}{60} = 1. \]
        <p>\(\dfrac{3x - 2x}{120} = 1\), \(x = 120\). Đáp án: 120 km.</p>
        <p><strong>Hà Nội 2025, câu III.2.</strong> Ba lô và máy tính có giá niêm yết tổng 885 nghìn đồng. Giảm 20% ba lô và 25% máy tính thì trả 682 nghìn. Gọi giá niêm yết ba lô là \(x\), máy tính là \(y\), cả hai dương.</p>
        \[ \begin{cases} x + y = 885 \\ 0{,}8x + 0{,}75y = 682. \end{cases} \]
        <p>Nếu cả hai món đều giảm 25% thì trả \(0{,}75\cdot885=663{,}75\) nghìn. Phần chênh \(682-663{,}75=18{,}25\) chính là 5% giá ba lô. Chia cho \(0{,}05\) được 365 nghìn; máy tính giá \(885-365=520\) nghìn. Kiểm tra: \(0{,}8 \cdot 365 + 0{,}75 \cdot 520 = 292 + 390 = 682\).</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2024, câu II.1.</strong> Gọi \(x\) là số xe lớn thực dùng, \(x\) nguyên dương. Dự định ban đầu là \(x+2\) xe nhỏ. Mỗi cách đều chở 15 tấn, chia đều cho các xe. Mỗi xe lớn chở nhiều hơn 2 tấn nên \(15/x-15/(x+2)=2\). Khử mẫu được \(x(x+2)=15\), tức \((x-3)(x+5)=0\). Chỉ nhận 3 xe lớn. Kiểm tra: mỗi xe lớn chở 5 tấn, mỗi xe nhỏ chở 3 tấn.</p>
        <p><strong>Hà Nội 2023.</strong> Phân xưởng làm 900 sản phẩm. Thực tế mỗi ngày hơn kế hoạch 15 sản phẩm và xong trước 3 ngày. Đáp án: theo kế hoạch mỗi ngày làm 60 sản phẩm.</p>
        <p><strong>Hà Nội 2022.</strong> Ô tô và xe máy đi 60 km. Ô tô nhanh hơn 20 km/h và đến sớm hơn 30 phút. Đáp án: xe máy 40 km/h, ô tô 60 km/h. Kiểm tra: \(60/40 - 60/60 = 0{,}5\) giờ.</p>
      </div>
    `,
    exercises: [
      { type: "num", prompt: "Đề 2026: theo kế hoạch, mỗi ngày may bao nhiêu chiếc áo?", answer: 30, hint: "3x + 7(x + 5) = 335.", explain: "10x = 300, x = 30. Đáp án chính thức." },
      { type: "num", prompt: "Đề 2026: người đó mua bao nhiêu bông hoa hồng?", answer: 15, hint: "x + y = 25 và 8x + 6y = 180.", explain: "x = 15, y = 10. Đáp án chính thức." },
      { type: "num", prompt: "Đề 2025: quãng đường Hà Nội – Hải Phòng dài bao nhiêu km?", answer: 120, hint: "x/40 − x/60 = 1.", explain: "x/120 = 1, x = 120. Đáp án chính thức." },
      { type: "num", prompt: "Đề 2025: giá niêm yết của ba lô là bao nhiêu nghìn đồng?", answer: 365, hint: "x + y = 885 và 0,8x + 0,75y = 682.", explain: "x = 365, y = 520. Kiểm tra tiền sau giảm đúng 682." },
      { type: "num", prompt: "Đề 2024: đội vận chuyển dùng bao nhiêu xe tải lớn?", answer: 3, hint: "Hai cách chở đều đủ 15 tấn, số xe lớn ít hơn số xe nhỏ 2 xe.", explain: "Đáp án chính thức là 3 xe tải lớn." },
      { type: "num", prompt: "Đề 2022: vận tốc xe máy là bao nhiêu km/h?", answer: 40, hint: "Ô tô nhanh hơn 20 km/h và đến sớm 0,5 giờ trên quãng 60 km.", explain: "Xe máy 40 km/h, ô tô 60 km/h. Hiệu thời gian đúng 30 phút." },
    ],
  },
  {
    id: "tv10-5",
    num: 5,
    chapter: 3,
    title: "Viète, không cần giải nghiệm",
    summary: "Đọc tổng và tích từ hệ số, rồi biến biểu thức về tổng và tích.",
    body: String.raw`
      <p>Ý cuối câu phương trình thường không bảo tìm từng nghiệm. Dùng tổng và tích. Chỉ dùng khi phương trình có nghiệm.</p>
<div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Chỉ dùng Viète khi phương trình có nghiệm thực. Tổng \(-\dfrac{b}{a}\), tích \(\dfrac{c}{a}\) — đừng nhầm dấu của \(-\dfrac{b}{a}\). Khi nghiệm thỏa \(x^2 = px + q\), thay \(x^2\) bằng \(px + q\) để hạ bậc; kiểm tra tích \(x_1x_2\) trước khi chia. Tích bằng 1 trong đề 2026 nhưng bằng \(-6\) trong đề 2025.</p>
      </div>
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Tổng và tích của ax² + bx + c = 0 là gì? <em>— -b/a và c/a. Đừng nhầm dấu của -b/a.</em></p>
        <p>Khi nào được dùng Viète? <em>— Khi phương trình có nghiệm thực. Rồi mới thay x² = px + q để hạ bậc nếu nghiệm thỏa.</em></p>
      </details>
      <div class="memory"><p><strong>Nhớ nhanh.</strong> Tổng -b/a, tích c/a. Chỉ dùng khi phương trình có nghiệm thực. Nếu nghiệm thỏa x² = px + q thì thay x² bằng px + q để hạ bậc.</p></div>

      <div class="idea">
        <p>Với \(ax^2 + bx + c = 0\), tổng \(-\dfrac{b}{a}\), tích \(\dfrac{c}{a}\). Nếu mỗi nghiệm thỏa \(x^2 = px + q\), có thể thay \(x^2\) bằng \(px + q\) để hạ bậc.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2026, câu III.3.</strong> \(x^2 - 3x + 1 = 0\) có hai nghiệm phân biệt \(x_1, x_2\). Tính</p>
        \[ Q = \dfrac{3x_2 - 1}{x_1} + \dfrac{3x_1}{x_2} - x_1. \]
        <p>Tổng 3, tích 1. <strong>Đổi phép chia thành phép nhân:</strong> \(1/x_1=x_2\) và \(1/x_2=x_1\). Nhờ vậy hai phân thức tưởng như lệch nhau lại ghép được thành một tổng đối xứng:</p>
        \[Q=3(x_1^2+x_2^2)-(x_1+x_2).\]
        <p>Vì \(x_1^2+x_2^2=3^2-2\cdot1=7\), kết quả là \(Q=3\cdot7-3=18\).</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2025, câu III.3.</strong> \(x^2 + 8x - 6 = 0\) có hai nghiệm \(x_1, x_2\). Tìm \(m\) để</p>
        \[ \dfrac{70 - mx_1^2}{x_2} = x_1 + mx_2. \]
        <p>Tổng \(-8\), tích \(-6\). \(x_1^2 + x_2^2 = 64 + 12 = 76\). Đưa phương trình về \(76 = m \cdot 76\), nên \(m = 1\). Không nghiệm nào bằng 0, mẫu có nghĩa. Đáp án: \(m = 1\).</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2024, câu III.2.</strong> Parabol \(y = x^2\) và đường thẳng \(y = (m - 2)x + 5\). Phương trình hoành độ giao điểm là \(x^2 - (m - 2)x - 5 = 0\). \(\Delta = (m - 2)^2 + 20 > 0\) với mọi \(m\), nên luôn cắt tại hai điểm phân biệt.</p>
        <p>Từ \(x_1+5x_2=0\), thay \(x_1=-5x_2\) vào \(x_1x_2=-5\). Được \(x_2^2=1\), nên có hai cặp \((-5;1)\) và \((5;-1)\). Tổng hai nghiệm lần lượt là −4 và 4. Vì tổng bằng \(m-2\), suy ra \(m=-2\) hoặc \(m=6\).</p>
      </div>
    `,
    exercises: [
      { type: "num", prompt: "Đề 2026: Q bằng bao nhiêu?", answer: 18, hint: "Tích hai nghiệm bằng 1. Hãy thay nghịch đảo của mỗi nghiệm bằng nghiệm kia.", explain: "Tổng bình phương là 9 − 2 = 7, nên Q = 3 × 7 − 3 = 18." },
      { type: "num", prompt: "Đề 2025: giá trị m cần tìm bằng bao nhiêu?", answer: 1, hint: "Kiểm tra mẫu khác 0, nhân hai vế với x₂ rồi nhóm các hạng tử chứa m.", explain: "Ta có m(x₁² + x₂²) = 70 − x₁x₂. Với tổng −8, tích −6, suy ra 76m = 76, tức m = 1." },
      { type: "num", prompt: "Đề 2024: tổng các giá trị của m để x₁ + 5x₂ = 0 bằng bao nhiêu?", answer: 4, hint: "Dùng tích x₁x₂ = −5 để tìm cả hai giá trị của x₂. Sau đó dùng x₁ + x₂ = m − 2.", explain: "Thay x₁ = −5x₂ vào tích, được x₂² = 1. Hai tổng nghiệm là −4 và 4, tương ứng m = −2 và 6. Tổng cần tìm là 4." },
      { type: "mc", prompt: "Vì sao đề 2024 kết luận đường thẳng luôn cắt parabol tại hai điểm phân biệt?", choices: ["Vì Δ = (m − 2)² + 20 luôn dương", "Vì m = 0", "Vì parabol đi qua gốc tọa độ", "Vì tích hai hoành độ bằng 5"], correct: 0, hint: "Nhìn biệt thức, không cần tìm m trước.", explain: "Biệt thức là một bình phương cộng 20, nên luôn lớn hơn 0." },
    ],
  },
  {
    id: "tv10-6",
    num: 6,
    chapter: 4,
    title: "Hình trụ và hình cầu",
    summary: "Diện tích xung quanh trụ dùng chiều cao. Nước đã dùng chỉ lấy phần chiều cao hao đi.",
    body: String.raw`
      <p>Năm 2025 và 2026, hình trụ là nửa đầu câu IV. Năm 2024, hình trụ nằm ở câu II. Năm 2023 hỏi thể tích khối gỗ hình trụ. Năm 2022 hỏi diện tích mặt quả bóng, tức hình cầu. Đọc kỹ đề hỏi xung quanh, thể tích, hay mặt cầu.</p>
<div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Đọc kĩ đề hỏi xung quanh, thể tích, hay mặt cầu. Trụ: xung quanh \(2\pi Rh\), thể tích \(\pi R^2 h\). Cầu: mặt \(4\pi R^2\). Đề lấy \(\pi \approx 3{,}14\), và 1 lít = 1000 cm³ — đừng để nguyên cm³ khi so với lít.</p>
      </div>
      <figure class="figure">
        <svg viewBox="0 0 360 210" role="img" aria-label="Hình trụ bán kính R cao h và hình cầu bán kính R với công thức">
          <ellipse cx="115" cy="130" rx="42" ry="13" fill="#58C4DD" fill-opacity="0.35" stroke="#58C4DD" stroke-width="2"/>
          <line x1="73" y1="130" x2="73" y2="65" stroke="#58C4DD" stroke-width="2"/>
          <line x1="157" y1="130" x2="157" y2="65" stroke="#58C4DD" stroke-width="2"/>
          <ellipse cx="115" cy="65" rx="42" ry="13" fill="#58C4DD" fill-opacity="0.35" stroke="#58C4DD" stroke-width="2"/>
          <line x1="115" y1="65" x2="115" y2="130" stroke="#FC6255" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="119" y="102" font-size="12" fill="#FC6255">h</text>
          <line x1="73" y1="130" x2="115" y2="130" stroke="#83C167" stroke-width="1.5"/>
          <text x="92" y="148" font-size="12" fill="#83C167">R</text>
          <text x="115" y="178" font-size="12" fill="#FC6255" text-anchor="middle">S_xq = 2πRh, V = πR²h</text>
          <circle cx="260" cy="100" r="45" fill="#9A72AC" fill-opacity="0.25" stroke="#9A72AC" stroke-width="2"/>
          <line x1="260" y1="100" x2="305" y2="100" stroke="#83C167" stroke-width="1.5"/>
          <text x="309" y="104" font-size="12" fill="#83C167">R</text>
          <text x="260" y="176" font-size="12" fill="#9A72AC" text-anchor="middle">S = 4πR²</text>
        </svg>
        <figcaption>Đọc đề hỏi xung quanh, thể tích hay mặt cầu: trụ dùng 2πRh và πR²h, cầu dùng 4πR². Đề lấy π ≈ 3,14; 1 lít = 1000 cm³.</figcaption>
      </figure>

      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Hình trụ: diện tích xung quanh và thể tích là gì? <em>— 2πRh và πR²h. Đề lấy π ≈ 3,14.</em></p>
        <p>Hình cầu thì dùng công thức nào? <em>— 4πR², không phải 2πRh. 1 lít = 1000 cm³.</em></p>
      </details>

      <div class="memory">
        <p><strong>Nhớ nhanh.</strong> Trụ: \(S_{xq} = 2\pi Rh\), \(V = \pi R^2 h\). Cầu: \(S = 4\pi R^2\). Đề lấy \(\pi \approx 3{,}14\). 1 lít \(= 1000\) cm³.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2026, câu IV.1.</strong> Xô hình trụ, cao 25 cm, bán kính đáy 12 cm. Coi đáy không đáng kể.</p>
        <p>a) \(S_{xq} = 2 \cdot 3{,}14 \cdot 12 \cdot 25 = 1884\) cm². Đáp án chính thức: khoảng 1884 cm².</p>
        <p>b) Múc vào bể 150 lít. Mỗi lần chỉ múc 80% thể tích xô. Lúc đầu bể không có nước.</p>
        \[\begin{aligned}V&\approx3{,}14\cdot12^2\cdot25\\&=11\,304\ \text{cm}^3.\end{aligned}\]
        <p>Mỗi lần múc được khoảng \(0{,}8\cdot11\,304=9\,043{,}2\) cm³.</p>
        <p>\(150000 : 9043{,}2 \approx 16{,}6\). Mười sáu lần chưa đủ. Đáp án chính thức: ít nhất 17 xô.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2025, câu IV.1.</strong> Thùng bán kính 50 cm, cao 150 cm.</p>
        <p>a) \(S_{xq} = 2 \cdot 3{,}14 \cdot 50 \cdot 150 = 47100\) cm².</p>
        <p>b) Mực nước thấp hơn ban đầu 40 cm. Nước đã dùng \(3{,}14 \cdot 50^2 \cdot 40 = 314000\) cm³. Không lấy cả chiều cao 150 cm.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2024, câu II.2.</strong> Bình bán kính 4 cm, cao 25 cm. \(S_{xq} = 2 \cdot 3{,}14 \cdot 4 \cdot 25 = 628\) cm².</p>
        <p><strong>Hà Nội 2023.</strong> Khối gỗ hình trụ, bán kính 30 cm, cao 120 cm. \(V = 3{,}14 \cdot 30^2 \cdot 120 = 339120\) cm³.</p>
        <p><strong>Hà Nội 2022.</strong> Quả bóng bán kính 9,5 cm. Diện tích bề mặt \(4 \cdot 3{,}14 \cdot 9{,}5^2 = 1133{,}54\) cm². Đây là hình cầu, không phải hình trụ. Dùng \(4\pi R^2\), không dùng \(2\pi Rh\).</p>
      </div>
    `,
    exercises: [
      { type: "num", prompt: "Đề 2026: diện tích xung quanh xô, lấy π ≈ 3,14, bằng bao nhiêu cm²?", answer: 1884, hint: "2·3,14·12·25.", explain: "Đáp án chính thức là khoảng 1884 cm²." },
      { type: "num", prompt: "Đề 2026: cần múc ít nhất bao nhiêu xô để đổ đầy bể 150 lít?", answer: 17, hint: "Mỗi lần chỉ được 80% thể tích xô. 16 lần chưa đủ.", explain: "150000 : 9043,2 ≈ 16,6, nên ít nhất 17 xô." },
      { type: "num", prompt: "Đề 2025: diện tích xung quanh thùng, lấy π ≈ 3,14, bằng bao nhiêu cm²?", answer: 47100, hint: "2·3,14·50·150.", explain: "2·3,14·7500 = 47100." },
      { type: "num", prompt: "Đề 2025: thể tích nước đã dùng, khi mực thấp đi 40 cm, bằng bao nhiêu cm³?", answer: 314000, hint: "Chỉ phần trụ cao 40 cm, không lấy 150 cm.", explain: "3,14·2500·40 = 314000 cm³." },
      { type: "num", prompt: "Đề 2024: diện tích xung quanh bình bán kính 4 cm, cao 25 cm, bằng bao nhiêu cm²?", answer: 628, hint: "2·3,14·4·25.", explain: "Đáp án chính thức là khoảng 628 cm²." },
      { type: "mc", prompt: "Đề 2022 hỏi diện tích bề mặt quả bóng bán kính 9,5 cm. Công thức đúng là:", choices: ["2πRh", "πR²h", "4πR²", "(1/3)πR²h"], correct: 2, hint: "Quả bóng là hình cầu.", explain: "Diện tích mặt cầu là 4πR². Đề không cho chiều cao." },
    ],
  },
  {
    id: "tv10-7",
    num: 7,
    chapter: 4,
    title: "Chứng minh: ý a thường là tứ giác nội tiếp",
    summary: "Tìm hai góc vuông cùng nhìn một đoạn và xác định đường kính trước khi kết luận.",
    get body() { return String.raw`
      <p>Nửa sau câu IV là chứng minh, khoảng 2,5 đến 3 điểm. Ý a gần như luôn là chứng minh bốn điểm cùng thuộc một đường tròn, và ý đó khoảng 1 điểm. Làm xong ý a rồi mới sang ý b.</p>
<div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Hai góc bằng nhau bất kì chưa đủ để kết luận bốn điểm đồng viên. Với hai góc vuông, hãy chỉ ra <strong>cùng một cạnh huyền</strong>. Chẳng hạn, nếu cả hai tam giác vuông có cạnh huyền HC thì trung điểm HC cách đều cả bốn đỉnh.</p>
      </div>
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Vì sao chỉ nêu hai góc đối bằng nhau là chưa đủ? <em>— Hình thoi có hai góc đối cùng bằng 60° nhưng tổng là 120°, không phải 180°.</em></p>
        <p>Hai đỉnh cùng nhìn đoạn MN dưới góc vuông. Tâm đường tròn qua bốn điểm ở đâu? <em>— Trung điểm MN, vì MN là đường kính.</em></p>
      </details>

      <div class="examq">
        <p><strong>Hà Nội 2026, câu IV.2a.</strong> Tam giác \(ABC\) vuông tại \(A\), nội tiếp đường tròn đường kính \(BC\). \(H\) nằm trên \(AB\), \(HB > HA\), \(H\) khác \(A\). Qua \(H\) kẻ đường vuông góc với \(BC\), cắt \(BC\) tại \(D\) và cắt \(AC\) tại \(E\). Chứng minh \(A, H, D, C\) cùng thuộc một đường tròn.</p>
        <p>Tam giác \(HAC\) vuông tại \(A\), vì \(H\) nằm trên \(AB\) và góc \(A\) của tam giác \(ABC\) là góc vuông. Tam giác \(HDC\) vuông tại \(D\), vì \(HD\) vuông góc với \(BC\). Hai góc đối của tứ giác \(AHDC\) đều bằng \(90^\circ\), cộng thành \(180^\circ\). Vậy tứ giác nội tiếp. Đáp án chính thức đi theo hướng này.</p>
      </div>
      <figure class="figure">
        <svg viewBox="0 0 360 210" role="img" aria-label="Tứ giác AHDC nội tiếp đường tròn đường kính HC, góc tại A và D vuông">
          <circle cx="180" cy="105" r="85" fill="none" stroke="#DDDDDD" stroke-width="2"/>
          <line x1="95" y1="105" x2="265" y2="105" stroke="#FC6255" stroke-dasharray="4 3" stroke-width="1.5"/>
          <circle cx="180" cy="20" r="3" fill="#58C4DD"/>
          <text x="180" y="12" font-size="12" fill="#58C4DD" text-anchor="middle">A</text>
          <circle cx="95" cy="105" r="3" fill="#83C167"/>
          <text x="88" y="118" font-size="12" fill="#83C167">H</text>
          <circle cx="180" cy="190" r="3" fill="#58C4DD"/>
          <text x="180" y="204" font-size="12" fill="#58C4DD" text-anchor="middle">D</text>
          <circle cx="265" cy="105" r="3" fill="#83C167"/>
          <text x="272" y="118" font-size="12" fill="#83C167">C</text>
          <line x1="180" y1="20" x2="95" y2="105" stroke="#58C4DD" stroke-width="2"/>
          <line x1="180" y1="20" x2="265" y2="105" stroke="#58C4DD" stroke-width="2"/>
          <line x1="180" y1="190" x2="95" y2="105" stroke="#58C4DD" stroke-width="2"/>
          <line x1="180" y1="190" x2="265" y2="105" stroke="#58C4DD" stroke-width="2"/>
          <path d="M170 30 L180 40 L190 30 M170 180 L180 170 L190 180" fill="none" stroke="#FC6255" stroke-width="2"/>
          <text x="150" y="70" font-size="12" fill="#FC6255">∠HAC = 90°</text>
          <text x="206" y="150" font-size="12" fill="#FC6255">∠HDC = 90°</text>
        </svg>
        <figcaption>Sơ đồ riêng cho dấu hiệu đường kính: từ hai góc vuông suy ra bốn điểm thuộc đường tròn đường kính HC. Xem hình đầy đủ bên dưới.</figcaption>
      </figure>

      <div class="examq">
        ${g9SolutionFigure('hn26a', 'Hà Nội 2026: đường kính của đường tròn phụ là HC, không phải BC.')}
        <p><strong>Hà Nội 2025, câu IV.2a.</strong> Tam giác \(ABC\) có ba góc nhọn, nội tiếp đường tròn \((O)\). Đường cao \(AD\) cắt đường tròn tại điểm thứ hai \(E\). \(K\) là chân đường vuông góc kẻ từ \(E\) xuống \(AB\). Chứng minh \(E, D, B, K\) cùng thuộc một đường tròn.</p>
        <p>Vì \(EK\perp AB\) nên \(\widehat{EKB}=90^\circ\). Vì \(AD\perp BC\) nên \(\widehat{EDB}=90^\circ\). Vậy K và D cùng nằm trên đường tròn đường kính EB.</p>
        ${g9SolutionFigure('hn25a', 'Hà Nội 2025: nối EB để thấy cạnh huyền chung của hai tam giác EKB và EDB.')}
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2024, câu IV.1.</strong> Từ \(A\) ngoài đường tròn \((O)\) kẻ hai tiếp tuyến \(AB\), \(AC\), với \(B\) và \(C\) là tiếp điểm. Chứng minh tứ giác \(ABOC\) nội tiếp.</p>
        <p>Tiếp tuyến vuông góc bán kính, nên góc \(ABO\) và góc \(ACO\) đều bằng \(90^\circ\). Hai góc này đối nhau trong tứ giác \(ABOC\) và cộng thành \(180^\circ\). Đáp án chính thức kết luận tứ giác nội tiếp từ đó.</p>
      </div>
      <div class="memory">
        <p><strong>Ba câu hay dùng.</strong> Số đo góc nội tiếp bằng nửa số đo cung bị chắn. Góc nội tiếp chắn đường kính thì vuông. Hai đoạn tiếp tuyến từ một điểm ngoài bằng nhau, và bán kính tới tiếp điểm vuông góc với tiếp tuyến.</p>
      </div>
      <p>Thử tiếp ý b, c trong <a href="#/g/thi10/lesson/tv10-hn2026">đề 2026</a> hoặc <a href="#/g/thi10/lesson/tv10-hn2025">đề 2025</a>. Hãy ghi rõ ở mỗi bước em đang dùng đường tròn nào.</p>
    `; },
    exercises: [
      { type: "num", prompt: "Trong ý a đề 2026, góc tại A của tứ giác AHDC bằng bao nhiêu độ?", answer: 90, hint: "H nằm trên AB, và tam giác ABC vuông tại A.", explain: "Góc HAC chính là góc A của tam giác vuông, bằng 90°." },
      { type: "num", prompt: "Hai góc đối của một tứ giác nội tiếp cộng lại bằng bao nhiêu độ?", answer: 180, hint: "Đây là dấu hiệu dùng ở cả đề 2024 và 2026.", explain: "Hai góc đối cộng 180° thì tứ giác nội tiếp được." },
      { type: "mc", prompt: "Đề 2024 kết luận ABOC nội tiếp vì:", choices: ["Hai góc tại B và C đều vuông và đối nhau", "AB = BC", "O là trọng tâm", "Góc tại A bằng 60°"], correct: 0, hint: "Tiếp tuyến vuông góc với bán kính.", explain: "Góc ABO và góc ACO bằng 90°, đối nhau, tổng 180°." },
      { type: "mc", prompt: "Khi vào bài chứng minh, nên làm ý nào trước?", choices: ["Ý c, vì điểm nhiều hơn", "Ý a, thường là bốn điểm đồng viên và khoảng 1 điểm", "Ý nào ngắn nhất trên nháp", "Bỏ chứng minh, chỉ làm hình trụ"], correct: 1, hint: "Ý a là điểm chắc nếu viết đủ lý do.", explain: "Làm ý a trước. Ý sau thường dùng kết quả của ý a." },
    ],
  },
  {
    id: "tv10-8",
    num: 8,
    chapter: 5,
    title: "Tối ưu rồi kiểm tra số nguyên",
    summary: "Lập hàm, tìm đỉnh, rồi thử các số nguyên được phép.",
    body: String.raw`
      <p>Câu V chỉ 0,5 điểm. Đáp số phải đúng điều kiện của đề: số xe, số người, số ngày. Đỉnh parabol không nguyên thì không được nộp chính hoành độ đỉnh.</p>
<div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Đáp số phải thỏa điều kiện số nguyên: số người, số xe, số ngày. Đỉnh parabol không nguyên thì không nộp chính hoành độ đỉnh — thử hai giá trị nguyên kề đỉnh rồi chọn. Nếu thuê theo ngày trọn thì không làm tròn xuống số ngày khi công việc còn dang dở.</p>
      </div>
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Đỉnh parabol không nguyên thì nộp đáp số nào? <em>— Thử hai giá trị nguyên kề đỉnh rồi chọn, không nộp hoành độ đỉnh.</em></p>
        <p>24 người làm 200 công-ngày cần thuê bao nhiêu ngày? <em>— 8 ngày mới có 192 công-ngày, nên phải thuê 9 ngày.</em></p>
      </details>
      <div class="memory"><p><strong>Nhớ nhanh.</strong> Đáp số phải thỏa điều kiện nguyên: số người, số xe, số ngày. Đỉnh parabol không nguyên thì thử hai giá trị nguyên kề đỉnh rồi chọn.</p></div>

      <div class="examq">
        <p><strong>Hà Nội 2026, câu V.</strong> Hoàn thành 1000 sản phẩm. Mỗi công nhân làm 5 sản phẩm một ngày. Thuê kho 3 triệu đồng một ngày. Thưởng mỗi công nhân 1 triệu đồng khi xong việc. Gọi \(x,d\) là số công nhân và số ngày thuê (nguyên dương). Ta cần \(xd\ge200\) công-ngày. Chi phí \(C=x+3d\) triệu đồng là số nguyên.</p>
        \[\begin{aligned}C^2&=(x-3d)^2+12xd\\&\ge2\,400>48^2.\end{aligned}\]
        <p>Vậy \(C\ge49\). Với 25 người làm 8 ngày, \(25\cdot8=200\) và \(25+3\cdot8=49\). Đã đạt cận dưới nên không phương án nào rẻ hơn.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2025, câu V.</strong> Đội có 35 xe, mỗi xe lãi 1 triệu đồng một ngày. Thêm một xe thì lãi mỗi xe giảm 20 nghìn đồng một ngày. Gọi \(x\) là số xe thêm, \(x\) nguyên, \(0 \leq x < 50\).</p>
        \[ P(x) = (35 + x)(1000 - 20x). \]
        <p>Đỉnh tại \(x = 7{,}5\). Phải tính cả hai số nguyên kề: \(P(7) = 42 \cdot 860 = 36120\), \(P(8) = 43 \cdot 840 = 36120\), đơn vị nghìn đồng. Hai cách cho cùng lợi nhuận. Nên thêm 7 xe hoặc 8 xe.</p>
      </div>
      <div class="examq">
        <p><strong>Hà Nội 2024, câu V.</strong> \(x > 0\), \(y > 0\), \(x + y + xy = 3\). Tìm giá trị nhỏ nhất của</p>
        \[ P = \dfrac{3}{x + y} - xy. \]
        <p>Đặt \(s=x+y\), suy ra \(xy=3-s\). Vì \(s^2\ge4xy\), ta có \((s-2)(s+6)\ge0\), tức \(s\ge2\). Thử \(x=y=1\) được \(P=1/2\). Để chứng minh, xét hiệu:</p>
        \[P-\frac12=\frac{(s-2)(2s-3)}{2s}\ge0.\]
        <p>Do đó giá trị nhỏ nhất là \(1/2\), đạt được khi \(s=2\) và \(xy=1\), tức \(x=y=1\).</p>
      </div>
    `,
    exercises: [
      { type: "num", prompt: "Đề 2026: nên điều động bao nhiêu công nhân?", answer: 25, hint: "Tổng chi phí ít nhất là 49 triệu. Tìm số người x và số ngày d sao cho x + 3d = 49 và xd ≥ 200.", explain: "Đáp án chính thức: 25 người, thuê kho 8 ngày." },
      { type: "num", prompt: "Đề 2026: thuê kho trong bao nhiêu ngày?", answer: 8, hint: "200 công-ngày chia cho 25 người.", explain: "200/25 = 8 ngày." },
      { type: "num", prompt: "Đề 2025: lợi nhuận lớn nhất mỗi ngày là bao nhiêu nghìn đồng?", answer: 36120, hint: "Tính cả 7 xe thêm và 8 xe thêm.", explain: "P(7) = P(8) = 36120 nghìn đồng." },
      { type: "mc", prompt: "Đề 2025, đỉnh rơi vào x = 7,5. Kết luận đúng là:", choices: ["Thêm 7,5 xe", "Chỉ thêm 7 xe", "Chỉ thêm 8 xe", "Thêm 7 xe hoặc 8 xe, vì hai cách cho cùng lợi nhuận"], correct: 3, hint: "Tính cả hai số nguyên kề đỉnh.", explain: "P(7) = P(8). Cả hai đều đạt lớn nhất." },
      { type: "text", prompt: "Đề 2024: giá trị nhỏ nhất của P là bao nhiêu? Viết phân số tối giản.", answer: "1/2", hint: "Đạt khi x = y = 1.", explain: "Đáp án chính thức là 1/2, khi x = y = 1." },
    ],
  },
  {
    id: "tv10-9",
    num: 9,
    chapter: 6,
    title: "Luyện số từ đề 2022–2026",
    summary: "Một lượt các đáp số đã ra. Làm trước, rồi mới đối chiếu.",
    body: String.raw`
      <p>Đề không giữ một thứ tự cố định. Năm 2024 để căn ở câu I và hình trụ ở câu II. Năm 2025 và 2026 để thống kê ở câu I, căn ở câu II, hình trụ ở đầu câu IV. Luyện theo kỹ năng, rồi kiểm tra bằng số dưới đây.</p>
<div class="warn">
        <p><strong>Sai lầm thường gặp.</strong> Đọc kĩ nhóm trước khi đếm tần số: với nhóm [a; b), giá trị a được tính, giá trị b không được tính. Cộng các cột phải ra cỡ mẫu rồi mới chia ra tần số tương đối. Mỗi số dưới đây thuộc một năm riêng — đừng dùng nhầm đáp số năm nọ cho năm kia.</p>
      </div>
      <details class="check">
        <summary>Tự kiểm tra</summary>
        <p>Giá trị bằng b thuộc nhóm [a; b) hay [b; c)? <em>— Thuộc [b; c) vì nhóm này lấy đầu mút trái b.</em></p>
        <p>Trước khi chia ra tần số tương đối phải làm gì? <em>— Cộng các cột ra đúng cỡ mẫu rồi mới chia.</em></p>
      </details>

      <p>Làm lại trước khi xem đáp số: <a href="#/g/thi10/lesson/tv10-hn2026">Hà Nội 2026</a> · <a href="#/g/thi10/lesson/tv10-hn2025">2025</a> · <a href="#/g/thi10/lesson/tv10-hn2024">2024</a>.</p>
      <details class="check">
        <summary>Đối chiếu đáp số các năm 2022–2026</summary>
        <ul>
          <li>2026: nhóm \([150;\ 155)\) có tần số 14, tức 28%. Xác suất số chẵn là \(\dfrac{1}{2}\). \(A = \dfrac{1}{5}\) khi \(x = 25\). \(P\) nguyên khi \(x = 16\) hoặc \(x = \dfrac{1}{4}\). May 30 chiếc một ngày. Mua 15 hồng và 10 cúc. \(Q = 18\). Diện tích xô khoảng 1884 cm², múc ít nhất 17 lần. Điều 25 người, thuê 8 ngày.</li>
          <li>2025: nhóm \([12;\ 16)\) có tần số 75, tức 25%. Xác suất chia hết cho 3 là \(\dfrac{1}{4}\). \(A = 5\) khi \(x = 9\). Số nguyên dương lớn nhất là 3. Quãng đường 120 km. Ba lô 365 nghìn, máy tính 520 nghìn. \(m = 1\). Diện tích thùng 47100 cm², nước đã dùng 314000 cm³. Thêm 7 hoặc 8 xe.</li>
          <li>2024: \(A = 16\) khi \(x = 16\). \(A - B < 0\) khi \(0 < x < 9\), \(x \neq 1\). Dùng 3 xe tải lớn. Diện tích bình 628 cm². Hệ có nghiệm \((1;\ 1)\). \(m = -2\) hoặc \(m = 6\). Giá trị nhỏ nhất của \(P\) là \(\dfrac{1}{2}\).</li>
          <li>2023: \(A = \dfrac{11}{3}\) khi \(x = 9\). Mỗi ngày theo kế hoạch làm 60 sản phẩm. Thể tích khối gỗ 339120 cm³.</li>
          <li>2022: xe máy 40 km/h, ô tô 60 km/h. Diện tích mặt quả bóng \(4\pi R^2\) với \(R = 9{,}5\) cm.</li>
        </ul>
      </details>
      <div class="memory">
        <p>Nếu một số trong danh sách này không tự làm ra được, quay lại bài cùng kỹ năng. Đừng học thuộc danh sách.</p>
      </div>
    `,
    exercises: [
      { type: "num", prompt: "Đề 2024, hệ có √(3x + 1). Nghiệm x bằng bao nhiêu?", answer: 1, hint: "Đặt t = √(3x + 1), tìm được t = 2, y = 1.", explain: "Đáp án chính thức là (x; y) = (1; 1)." },
      { type: "num", prompt: "Đề 2023: theo kế hoạch, mỗi ngày phân xưởng làm bao nhiêu sản phẩm?", answer: 60, hint: "900 sản phẩm, thực tế hơn 15 sản phẩm mỗi ngày và xong trước 3 ngày.", explain: "Phương trình cho x = 60. Nghiệm âm bị loại." },
      { type: "num", prompt: "Đề 2023: thể tích khối gỗ hình trụ, lấy π ≈ 3,14, bằng bao nhiêu cm³?", answer: 339120, hint: "R = 30, h = 120, V = πR²h.", explain: "3,14·900·120 = 339120 cm³." },
      { type: "num", prompt: "Đề 2022: vận tốc ô tô là bao nhiêu km/h?", answer: 60, hint: "Xe máy 40 km/h, ô tô nhanh hơn 20 km/h.", explain: "60/40 − 60/60 = 0,5 giờ, đúng 30 phút sớm hơn." },
      { type: "mc", prompt: "Năm nào để bảng thống kê ở câu I?", choices: ["2024", "2025 và 2026", "2022", "Không năm nào"], correct: 1, hint: "Năm 2024 mở đầu bằng biểu thức chứa căn.", explain: "2025 và 2026 mở bằng bảng tần số. 2024 để căn ở câu I." },
      { type: "mc", prompt: "Đề 2024, tập nghiệm của A − B < 0 là:", choices: ["Mọi x > 0", "0 < x < 9 và x ≠ 1", "Chỉ x = 1", "x > 9"], correct: 1, hint: "Khi x = 1 thì A − B = 0, không nhỏ hơn 0.", explain: "Đáp án chính thức: 0 < x < 9, x ≠ 1." },
    ],
  },
  {
    id: "tv10-10",
    num: 10,
    chapter: 7,
    title: "Đề thử THCS Mỹ Đình 2",
    summary: "Đề thi thử năm học 2026–2027 · Hai trang đề gốc, lời giải tham khảo đủ năm bài và bài tập tự chấm.",
    paperNote: "THCS Mỹ Đình 2 · 120 phút. Làm trên giấy trước. Phần tự chấm bên dưới chỉ dùng để ôn tập, không phải điểm thi.",
    pages: ["de/my-dinh-2-1.jpg", "de/my-dinh-2-2.jpg"],
    files: [{ href: "de/my-dinh-2-2026-de.pdf", label: "Mở PDF đề Mỹ Đình 2" }],
    get body() { return String.raw`
      <p>Đề thi thử THCS Mỹ Đình 2, năm học 2026–2027. Không có đáp án kèm theo. Các lời giải dưới đây là <strong>lời giải tham khảo</strong> do Học Toán biên soạn.</p>
      <div class="examq">
        <p><strong>Bài I.1.</strong> Thống kê tuổi thọ của 30 bóng đèn điện được lắp thử, đơn vị giờ:</p>
        <table class="lamp-sample" aria-label="Tuổi thọ của 30 bóng đèn, tính theo giờ">
          <tr><td>1180</td><td>1150</td><td>1190</td><td>1170</td><td>1180</td></tr>
          <tr><td>1170</td><td>1160</td><td>1170</td><td>1160</td><td>1150</td></tr>
          <tr><td>1190</td><td>1180</td><td>1170</td><td>1170</td><td>1170</td></tr>
          <tr><td>1190</td><td>1170</td><td>1170</td><td>1170</td><td>1180</td></tr>
          <tr><td>1170</td><td>1160</td><td>1160</td><td>1160</td><td>1170</td></tr>
          <tr><td>1160</td><td>1180</td><td>1180</td><td>1150</td><td>1170</td></tr>
        </table>
        <p>a) Lập bảng tần số và tần số tương đối của mẫu số liệu trên.</p>
        <p>b) Có người nói: “Có trên 75% bóng đèn có tuổi thọ từ 1160 đến 1180 giờ”. Nhận định đó đúng hay sai?</p>
        <details class="check"><summary>Đáp án</summary>
          <p>Gạch một vạch cho mỗi bóng, rồi chia số vạch của từng loại cho 30. Ví dụ: 12 bóng trong 30 bóng chiếm 40%.</p>
          <table><thead><tr><th>Giờ</th><th>Tần số</th><th>Tần số tương đối</th></tr></thead>
            <tbody><tr><th>1150</th><td>3</td><td>10%</td></tr><tr><th>1160</th><td>6</td><td>20%</td></tr>
            <tr><th>1170</th><td>12</td><td>40%</td></tr><tr><th>1180</th><td>6</td><td>20%</td></tr>
            <tr><th>1190</th><td>3</td><td>10%</td></tr><tr><th>Tổng</th><td>30</td><td>100%</td></tr></tbody>
          </table>
          <p>Từ 1160 đến 1180, kể cả hai đầu, có 6 + 12 + 6 = 24 bóng, tức 80%. 80% lớn hơn 75%, nên nhận định đúng.</p>
        </details>
        <p><strong>Bài I.2.</strong> Bình tung một đồng xu có hai mặt sấp (S) và ngửa (N) liên tiếp ba lần. Tính xác suất biến cố “mặt sấp xuất hiện đúng một lần”.</p>
        <details class="check"><summary>Đáp án</summary>
          <p>Giả sử đồng xu cân đối và các lần tung độc lập. Mỗi lần có hai khả năng, nên có \(2^3=8\) kết quả có thứ tự, đồng khả năng. Mặt sấp duy nhất có thể ở lần 1, 2 hoặc 3: SNN, NSN, NNS. Vậy \(P=3/8\).</p>
        </details>
      </div>
      <div class="examq">
        <p><strong>Bài II.</strong> Cho \(A = \dfrac{20 - 2\sqrt{x}}{x - 25} + \dfrac{3}{\sqrt{x} + 5}\) và \(B = \dfrac{\sqrt{x} + 2}{\sqrt{x} - 5}\), với \(x \geq 0\), \(x \neq 25\).</p>
        <p>1) Tính \(B\) khi \(x = 49\).</p>
        <p>2) Rút gọn \(A\).</p>
        <p>3) Tìm \(x\) để \(\dfrac{B}{A} = |x - 4|\).</p>
        <details class="check"><summary>Đáp án</summary>
          <p>1) \(B = \dfrac{7 + 2}{7 - 5} = \dfrac{9}{2}\).</p>
          <p>2) Đặt \(t=\sqrt{x}\ge0\), loại \(t=5\). Vì \(x-25=(t-5)(t+5)\), ta có</p>
          \[\begin{aligned}A&=\frac{20-2t+3(t-5)}{(t-5)(t+5)}\\&=\frac{t+5}{(t-5)(t+5)}=\frac1{t-5}.\end{aligned}\]
          <p>3) Vì \(A\ne0\), chia được \(B/A=t+2\). Nhưng \(|x-4|=|t-2|(t+2)\) do \(t+2>0\). Chia hai vế cho \(t+2\) được \(|t-2|=1\).</p>
          <p>Vậy \(t=1\) hoặc \(t=3\), suy ra \(x=1\) hoặc \(x=9\). Hai vế lần lượt cùng bằng 3 và cùng bằng 5.</p>
        </details>
      </div>
      <div class="examq">
        <p><strong>Bài III.1.</strong> Một người mua hai loại hàng, trả 2,17 triệu đồng khi VAT loại thứ nhất là 10% và loại thứ hai là 8%. Nếu cả hai loại đều chịu VAT 9% thì phải trả 2,18 triệu đồng. Hỏi nếu không kể thuế, mỗi loại hàng giá bao nhiêu?</p>
        <details class="check"><summary>Đáp án</summary>
          <p>Gọi giá chưa thuế là \(x\) và \(y\) triệu đồng. \(1{,}09(x + y) = 2{,}18\) cho \(x + y = 2\). Mặt khác, \(1{,}10x+1{,}08y=2{,}17\). Trừ đi \(1{,}08(x+y)=2{,}16\), được \(0{,}02x=0{,}01\). Vậy giá chưa thuế là 0,5 triệu và 1,5 triệu đồng. Kiểm tra: \(0{,}55+1{,}62=2{,}17\).</p>
        </details>
        <p><strong>Bài III.2.</strong> Theo kế hoạch, một tổ phải may 8400 khẩu trang. Thực tế mỗi ngày may hơn kế hoạch 102 chiếc, nên trước hạn 4 ngày đã may được 6416 chiếc. Hỏi theo kế hoạch mỗi ngày phải may bao nhiêu chiếc?</p>
        <details class="check"><summary>Đáp án</summary>
          <p>Gọi số chiếc mỗi ngày theo kế hoạch là \(x\), nguyên dương. \(\dfrac{8400}{x} - \dfrac{6416}{x + 102} = 4\). Nhân hai vế với \(x(x+102)\) rồi chia cho 4 được \(x^2-394x-214\,200=0\), tức \((x-700)(x+306)=0\). Loại nghiệm âm, nhận 700 chiếc/ngày. Kiểm tra: kế hoạch 12 ngày, sau 8 ngày đã may \(8 \cdot 802 = 6416\) chiếc.</p>
        </details>
        <p><strong>Bài III.3.</strong> Phương trình \(x^2 - 3x - 1 = 0\) có hai nghiệm phân biệt \(x_1\), \(x_2\). Không giải phương trình, tính \(A = x_1^3 + 10x_2 - 30\).</p>
        <details class="check"><summary>Đáp án</summary>
          <p>Tổng bằng 3, tích bằng \(-1\). Từ phương trình, \(x_1^2=3x_1+1\). Nhân với \(x_1\), được \(x_1^3=3x_1^2+x_1=10x_1+3\), nên \(A = 10(x_1 + x_2) - 27 = 3\).</p>
        </details>
      </div>
      <div class="examq">
        <p><strong>Bài IV.1.</strong> Ly rượu cao 6 cm, đường kính miệng 6 cm. Thành ly là hình trụ cao 3 cm. Đáy là nửa khối cầu có đường kính bằng miệng ly.</p>
        <p>a) Tính thể tích rượu chứa tối đa khi đổ đầy ly.</p>
        <p>b) 12 người, mỗi người uống 4 ly, mỗi lần rót bằng 60% thể tích ly. Mỗi chai có 0,85 lít. Cần ít nhất bao nhiêu chai?</p>
        <details class="check"><summary>Đáp án</summary>
          <p>a) \(V = \pi \cdot 3^2 \cdot 3 + \dfrac{2}{3}\pi \cdot 3^3 = 45\pi\) cm³.</p>
          <p>b) Có \(12\cdot4=48\) lần rót, mỗi lần \(0{,}6\cdot45\pi=27\pi\) cm³. Tổng cộng \(1296\pi\) cm³, khoảng <strong>4,072 lít</strong>.</p>
          <p>Chia cho 0,85 lít mỗi chai được khoảng <strong>4,79 chai</strong>, không phải 4,79 lít. Bốn chai có 3,4 lít, năm chai có 4,25 lít. Vậy cần ít nhất 5 chai.</p>
        </details>
        <p><strong>Bài IV.2.</strong> Cho dây cố định \(DE\) không là đường kính của \((O)\). Điểm \(F\) trên cung lớn \(DE\) sao cho tam giác \(FDE\) nhọn, \(FD < FE\). Hạ \(EM\perp DF\), \(FN\perp DE\). Vẽ đường kính \(FP\), hạ \(EQ\perp FP\).</p>
        <p><strong>a)</strong> Chứng minh bốn điểm \(F,N,Q,E\) cùng thuộc một đường tròn.</p>
        <details class="hint"><summary>Gợi ý bước đầu</summary><p>Tìm hai tam giác vuông chung cạnh huyền. Điểm M có nằm trên cùng đường tròn không?</p></details>
        <details class="check"><summary>Lời giải từng bước · IV.2a</summary>
          <p>Vì \(FN\perp NE\) và \(EQ\perp QF\), hai góc \(FNE,FQE\) đều vuông. Vậy \(N,Q\) thuộc đường tròn đường kính \(FE\). Tương tự, \(EM\perp MF\) nên \(M\) cũng thuộc đường tròn này.</p>
        </details>
        <p><strong>b)</strong> Phân giác góc \(DFE\) cắt \(DE\) tại \(G\) và cắt lại \((O)\) tại \(H\). Chứng minh \(\triangle FDN\sim\triangle FPE\) và \(FN\cdot FP=FG\cdot FH\).</p>
        <details class="hint"><summary>Gợi ý bước đầu</summary><p>Đổi tích thứ nhất thành tích hai cạnh của tam giác FDE. Tìm thêm hai tam giác có góc bằng nhau nhờ tia phân giác.</p></details>
        <details class="check"><summary>Lời giải từng bước · IV.2b</summary>
          ${g9SolutionFigure('md26b', 'Nối PE và HE. Các góc FDE, FPE và FHE cùng chắn cung FE không chứa D.')}
          <p>Hai góc \(FND,FEP\) vuông vì \(FN\perp DE\) và \(FP\) là đường kính. Lại có \(\widehat{FDN}=\widehat{FDE}=\widehat{FPE}\) do cùng chắn cung \(FE\). Vậy \(\triangle FDN\sim\triangle FPE\), suy ra</p>
          \[\frac{FN}{FE}=\frac{FD}{FP}.\]
          <p>Nhân chéo: \(FN\cdot FP=FD\cdot FE\).</p>
          <p>Tiếp theo, \(\widehat{DFG}=\widehat{HFE}\) do phân giác và \(\widehat{FDG}=\widehat{FHE}\) do cùng chắn cung \(FE\). Vậy \(\triangle FDG\sim\triangle FHE\), nên</p>
          \[\frac{FD}{FH}=\frac{FG}{FE}.\]
          <p>Nhân chéo: \(FD\cdot FE=FG\cdot FH\).</p>
          <p>Hai tích cần so sánh cùng bằng \(FD\cdot FE\).</p>
        </details>
        <p><strong>c)</strong> Gọi \(K\) là trung điểm \(DE\). Chứng minh \(M,K,Q\) luôn thẳng hàng khi \(F\) di động thỏa các điều kiện trên.</p>
        <details class="hint"><summary>Gợi ý bước đầu</summary><p>Trong tam giác vuông DME, K có cách đều M và E không? So sánh góc KME với góc QME.</p></details>
        <details class="check"><summary>Lời giải từng bước · IV.2c</summary>
          ${g9SolutionFigure('md26c', 'Đường tròn nét đứt có đường kính FE. K là trung điểm cạnh huyền DE của tam giác vuông DME.')}
          <p><strong>1.</strong> Vì \(KM=KE=DE/2\), tam giác \(KME\) cân tại \(K\). Do đó \(\widehat{KME}=\widehat{KEM}=90^\circ-\widehat{FDE}\).</p>
          <p><strong>2.</strong> Tam giác \(FDE\) nhọn nên tâm ngoại tiếp \(O\) nằm trong tam giác. Tia \(FQ\) nằm giữa \(FM\) và \(FE\). Trên đường tròn đường kính \(FE\) ở ý a, \(Q\) vì thế thuộc cung \(ME\) không chứa \(F\). Suy ra</p>
          \[\begin{aligned}\widehat{QME}&=\widehat{QFE}=\widehat{PFE}\\&=90^\circ-\widehat{FPE}\\&=90^\circ-\widehat{FDE}.\end{aligned}\]
          <p><strong>3.</strong> Đối với đường thẳng \(ME\), điểm \(Q\) ở phía đối diện \(F\). Điểm \(D\) cũng ở phía ấy vì \(M\) nằm giữa \(D,F\), và \(K\) nằm trong đoạn \(DE\). Vậy hai tia \(MK,MQ\) cùng phía và tạo với \(ME\) hai góc bằng nhau nên trùng nhau. Lập luận không phụ thuộc vị trí cụ thể của \(F\).</p>
        </details>
      </div>
      <div class="examq">
        <p><strong>Bài V.</strong> Hầm biogas hình hộp chữ nhật có thể tích 12 m³. Chiều sâu gấp rưỡi chiều rộng. Tìm chiều dài và chiều rộng của đáy để tiết kiệm nguyên vật liệu nhất. Không tính bề dày thành bể.</p>
        <details class="check"><summary>Đáp án</summary>
          <p>Giả sử hầm kín để giữ khí và mỗi mét vuông của cả sáu mặt tốn cùng lượng vật liệu. Gọi chiều rộng là \(x>0\) mét. Chiều sâu là \(3x/2\), nên chiều dài là \(12:(3x^2/2)=8/x^2\).</p>
          <p>Diện tích hai đáy là \(16/x\); hai mặt bên dài có tổng diện tích \(24/x\); hai mặt bên còn lại có tổng diện tích \(3x^2\). Cần tìm giá trị nhỏ nhất của \(S(x)=3x^2+40/x\).</p>
          <p>Tách \(40/x\) thành hai phần bằng nhau. Ba số hạng bằng nhau khi \(3x^2=20/x\), tức \(x=a=\sqrt[3]{20/3}\). Vì \(40=6a^3\), ta có \(S(a)=9a^2\).</p>
          <p>Để chứng minh không thể dùng ít vật liệu hơn, xét hiệu \(S(x)-S(a)\). Nhân với \(x/3>0\) để khử mẫu, đặt \(T=\frac{x}{3}(S(x)-9a^2)\). Khi đó</p>
          \[\begin{aligned}T&=x^3-3a^2x+2a^3\\&=(x-a)^2(x+2a)\ge0.\end{aligned}\]
          <p>Suy ra \(S(x)\ge9a^2\).</p>
          <p>Dấu bằng chỉ khi \(x=a\). Đáy rộng khoảng <strong>1,88 m</strong>, dài khoảng <strong>2,26 m</strong>. Kiểm tra trước khi làm tròn: \(a\cdot(8/a^2)\cdot(3a/2)=12\) m³.</p>
        </details>
      </div>
    `; },
    exercises: [
      { type: "num", prompt: "Đề Mỹ Đình 2: có bao nhiêu bóng đèn tuổi thọ 1170 giờ?", answer: 12, hint: "Đếm trong 30 số, rồi kiểm tra tổng tần số bằng 30.", explain: "1170 xuất hiện 12 lần. 3 + 6 + 12 + 6 + 3 = 30." },
      { type: "num", prompt: "Từ 1160 đến 1180 giờ, kể cả hai đầu, chiếm bao nhiêu phần trăm số bóng?", answer: 80, hint: "24 bóng trên 30.", explain: "6 + 12 + 6 = 24, 24/30 = 80%. Câu “trên 75%” là đúng." },
      { type: "num", prompt: "Tung đồng xu ba lần. Biến cố “sấp đúng một lần” có bao nhiêu kết quả thuận lợi?", answer: 3, hint: "SNN, NSN, NNS.", explain: "Ba kết quả trên tám, P(A) = 3/8." },
      { type: "num", prompt: "Khi x = 49, 2B bằng bao nhiêu?", answer: 9, hint: "B = 9/2.", explain: "(7 + 2)/(7 − 5) = 9/2, nên 2B = 9." },
      { type: "num", prompt: "Phương trình B/A = |x − 4| có hai nghiệm. Tổng hai nghiệm bằng bao nhiêu?", answer: 10, hint: "Viết |x − 4| thành |√x − 2|(√x + 2). Thừa số nào luôn dương?", explain: "Chia cho √x + 2, còn |√x − 2| = 1. Vậy √x bằng 1 hoặc 3, nên x bằng 1 hoặc 9. Tổng bằng 10." },
      { type: "num", prompt: "Không kể thuế, loại hàng thứ nhất giá bao nhiêu nghìn đồng?", answer: 500, hint: "Tính tổng giá chưa thuế. Nếu cả hai loại chịu thuế 8%, tổng tiền sẽ thấp hơn thực tế bao nhiêu?", explain: "Phần chênh 2,17 − 2,16 = 0,01 triệu là 2% giá loại thứ nhất. Giá đó là 0,5 triệu, tức 500 nghìn đồng." },
      { type: "num", prompt: "Theo kế hoạch, mỗi ngày may bao nhiêu chiếc khẩu trang?", answer: 700, hint: "8400/x − 6416/(x + 102) = 4.", explain: "x = 700. Kiểm tra: 12 ngày kế hoạch, 8 ngày thực tế, 8·802 = 6416." },
      { type: "num", prompt: "Biểu thức A = x1³ + 10x2 − 30 bằng bao nhiêu?", answer: 3, hint: "Đưa x1³ về 10x1 + 3, rồi dùng tổng hai nghiệm.", explain: "A = 10(x1 + x2) − 27 = 30 − 27 = 3." },
      { type: "num", prompt: "Thể tích rượu tối đa trong một ly là kπ cm³. Giá trị k bằng bao nhiêu?", answer: 45, hint: "Trụ 27π cộng nửa cầu 18π.", explain: "27π + 18π = 45π cm³." },
      { type: "num", prompt: "Ông A cần chuẩn bị ít nhất bao nhiêu chai rượu vang?", answer: 5, hint: "Một chai có 850 cm³. Chia lượng cần rót cho dung tích mỗi chai.", explain: "1296π cm³ là khoảng 4,072 lít, tương ứng 4,79 chai. Cần mua tròn 5 chai." },
    ],
  },
  {
    id: "tv10-11",
    num: 11,
    chapter: 7,
    title: "Tám đề thử khác ở Hà Nội",
    summary: "Cầu Giấy, Thái Thịnh, Đống Đa, Hà Đông, Ba Đình, Ngọc Hồi, Nguyễn Trường Tộ, Thạch Thất.",
    body: String.raw`
      <p>Các câu dưới đây lấy từ đề thi thử hoặc đề khảo sát của trường và phòng GD&ĐT ở Hà Nội, năm học 2025–2026 và 2026–2027. Không phải đề chính thức của Sở. Biểu đồ nào trang nguồn không in số thì không đưa vào, để khỏi đoán.</p>
      <div class="examq">
        <p><strong>THCS Cầu Giấy, lần 1, năm học 2025–2026.</strong> Điểm học kỳ: không quá 7 có 33 em, nhóm 
(7;
 8] có 60, nhóm (8;
 9] có 189, nhóm (9;
 10] có 168.</p>
        <p>Cả khối có \(33 + 60 + 189 + 168 = 450\) học sinh. Nhóm đông nhất là (8;
 9], chiếm \(\dfrac{189}{450} = 42\%\).</p>
        <p>Hộp có 13 bóng đỏ, 10 bóng vàng, 80 bóng trắng. Không trắng là 23 quả trên 103 quả. \(\dfrac{23}{103} \approx 0{,}223\), làm tròn đến hàng phần trăm được 22%.</p>
        <p>Ném 15 quả. Vào rổ được 2 điểm, ra ngoài bị trừ 1 điểm. Muốn ít nhất 15 điểm thì số quả vào rổ \(k\) thỏa \(3k - 15 \geq 15\), nên \(k \geq 10\). Mười quả vào rổ đúng 15 điểm. Chín quả chỉ được 12 điểm.</p>
        <p>Hai tổ dự định làm tổng 600 sản phẩm. Tổ 1 vượt 10%, tổ 2 vượt 20%, cả hai làm được 685. Gọi số kế hoạch của tổ 1 là \(x\). \(1{,}1x + 1{,}2(600 - x) = 685\), được \(x = 350\), tổ 2 là 250. Kiểm tra: \(385 + 300 = 685\).</p>
        <p>\(2x^2 - 4x + 1 = 0\). Tổng hai nghiệm là 2, tích là \(\dfrac{1}{2}\). Không nghiệm nào bằng 0. Tổng nghịch đảo bằng \(\dfrac{2}{1/2} = 4\).</p>
      </div>
      <div class="examq">
        <p><strong>THCS Thái Thịnh, năm học 2026–2027.</strong> 40 học sinh. Thời gian đến trường: nhóm 
[0;
 10) chiếm 30%, [10;
 20) chiếm 45%, [20;
 30) chiếm 25%.</p>
        <p>Tần số nhóm [20;
 30) là \(0{,}25 \cdot 40 = 10\). Dưới 20 phút là 75% của 40, tức 30 em.</p>
        <p>Rút hai viên trong năm viên ghi 1 đến 5. Tích không nhỏ hơn 10: các cặp (2;
 5), (3;
 4), (3;
 5), (4;
 5). Bốn cặp trên mười cặp. \(P = \dfrac{2}{5}\). Có kể thứ tự thì vẫn ra \(\dfrac{2}{5}\).</p>
        <p>Kế hoạch mỗi ngày 30 áo, thực tế 40 áo. Vượt 20 áo và xong sớm 2 ngày. Gọi số ngày kế hoạch là \(n\). \(40(n - 2) = 30n + 20\), \(n = 10\). Theo kế hoạch phải may 300 áo. Kiểm tra: 8 ngày thực tế may 320 áo.</p>
        <p>20 tờ tiền loại 10 nghìn và 20 nghìn. Đơn hàng 300 nghìn, trả xong còn một tờ 20 nghìn. Tổng tiền ban đầu là 320 nghìn. Gọi \(y\) là số tờ 20 nghìn: \(10(20 - y) + 20y = 320\), \(y = 12\), tờ 10 nghìn là 8. Trả 8 tờ 10 nghìn và 11 tờ 20 nghìn đúng 300 nghìn.</p>
        <p>Nước trong bình trụ bán kính 4 cm, cao 10 cm: \(V = 3{,}14 \cdot 16 \cdot 10 = 502{,}4\) cm³. Bát nửa cầu bán kính 6 cm chứa \(\dfrac{2}{3} \cdot 3{,}14 \cdot 216 = 452{,}16\) cm³. Nước tràn, vì 502,4 lớn hơn 452,16.</p>
        <p>330 chỗ, xe 30 chỗ giá 3 triệu, xe 45 chỗ giá 4 triệu, xe nào cũng kín chỗ. \(2a + 3b = 22\). Chi phí nhỏ nhất khi 2 xe 30 chỗ và 6 xe 45 chỗ, hết 30 triệu. Kiểm tra: \(60 + 270 = 330\).</p>
      </div>
      <div class="examq">
        <p><strong>THCS Đống Đa, khảo sát tháng 1, năm học 2025–2026.</strong> Bạn Bình có 600 nghìn đồng. Áo giảm 30 nghìn một chiếc nên mua được gấp 1,25 lần số áo dự định. Giá niêm yết \(x\) nghìn, \(x > 30\).</p>
        \[
          \dfrac{600}{x - 30} = 1{,}25 \cdot \dfrac{600}{x}.
        \]
        <p>\(x = 150\). Giá đã mua là \(150 - 30 = 120\) nghìn đồng một chiếc. Kiểm tra: dự định 4 chiếc, thực mua 5 chiếc.</p>
        <p><strong>THCS Hà Đông, lần 2.</strong> Mười thẻ ghi 1 đến 10. Số chính phương là 1, 4, 9. \(P = \dfrac{3}{10}\).</p>
        <p><strong>Phường Ba Đình, lần 3, ngày 25/3/2026.</strong> Đĩa chia 12 phần, ghi 1 đến 12. Chia hết cho 4: 4, 8, 12. \(P = \dfrac{3}{12} = \dfrac{1}{4}\).</p>
      </div>
      <div class="examq">
        <p><strong>THCS Ngọc Hồi, khảo sát tháng 3.</strong> Parabol \(y = ax^2\) đi qua (1;
 3), nên \(a = 3\). Điểm có hoành độ 2 là (2;
 12).</p>
        <p>Đĩa 20 phần, ghi 1 đến 20. Chia cho 5 dư 1: 1, 6, 11, 16. \(P = \dfrac{4}{20} = \dfrac{1}{5}\).</p>
        <p><strong>THCS Nguyễn Trường Tộ, khảo sát tháng 4.</strong> Rút một thẻ trong 48 thẻ ghi 1 đến 48. Ước của 90 không vượt quá 48: 1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45. Mười một số. \(P = \dfrac{11}{48}\). Số 90 không có trong hộp.</p>
        <p>Thang máy chịu tối đa 1200 kg. Nhân viên 75 kg, mỗi thùng 45 kg. \(75 + 45k \leq 1200\), \(k \leq 25\). Đúng 25 thùng thì tổng đúng 1200 kg, vẫn được.</p>
        <p><strong>Phòng GD&ĐT Thạch Thất.</strong> Ba bi vàng ghi 1, 2, 3 và hai bi nâu ghi 4, 5. Rút đồng thời hai bi. Khác màu có \(3 \cdot 2 = 6\) cách, trên \(C_5^2 = 10\) cách. \(P = \dfrac{3}{5}\).</p>
        <p>Giá niêm yết mặt hàng A là \(a\) đồng, B là \(b\) đồng. Giảm 20% và 15%: \(1{,}6a + 0{,}85b = 362000\). Giờ vàng giảm 30% và 25%: \(2{,}1a + 1{,}5b = 552000\). Giải được \(a = 120000\), \(b = 200000\). Kiểm tra cả hai hóa đơn đều khớp.</p>
      </div>
      <div class="memory">
        <p>Đề thử đổi số, không đổi việc phải làm: cộng ra cỡ mẫu, viết điều kiện, kiểm tra nghiệm, và với bài xe hoặc thùng thì thử số nguyên được phép.</p>
      </div>
    `,
    exercises: [
      { type: "num", prompt: "Đề Cầu Giấy: khối 9 có bao nhiêu học sinh?", answer: 450, hint: "Cộng bốn nhóm điểm.", explain: "33 + 60 + 189 + 168 = 450." },
      { type: "num", prompt: "Đề Cầu Giấy: nhóm điểm đông nhất chiếm bao nhiêu phần trăm?", answer: 42, hint: "189 trên 450.", explain: "Nhóm (8; 9] có 189 em, 189/450 = 42%." },
      { type: "num", prompt: "Đề Cầu Giấy: muốn được chọn, phải ném vào rổ ít nhất bao nhiêu quả?", answer: 10, hint: "Điểm = 3k − 15. Cần ít nhất 15 điểm.", explain: "3k − 15 ≥ 15 cho k ≥ 10. Chín quả chỉ được 12 điểm." },
      { type: "num", prompt: "Đề Cầu Giấy: tổ 1 phải làm bao nhiêu sản phẩm theo kế hoạch?", answer: 350, hint: "x + y = 600 và 1,1x + 1,2y = 685.", explain: "x = 350, y = 250. Thực tế 385 + 300 = 685." },
      { type: "num", prompt: "Đề Thái Thịnh: bao nhiêu học sinh đến trường dưới 20 phút?", answer: 30, hint: "30% cộng 45%, rồi nhân với 40.", explain: "75% của 40 là 30 học sinh." },
      { type: "num", prompt: "Đề Thái Thịnh: theo kế hoạch xưởng phải may bao nhiêu áo?", answer: 300, hint: "Mười ngày, mỗi ngày 30 áo.", explain: "40(n − 2) = 30n + 20 cho n = 10. Tổng kế hoạch là 300." },
      { type: "num", prompt: "Đề Thái Thịnh: để rẻ nhất, cần thuê bao nhiêu xe 45 chỗ?", answer: 6, hint: "2a + 3b = 22. So chi phí của các cặp nguyên.", explain: "2 xe 30 chỗ và 6 xe 45 chỗ hết 30 triệu, ít hơn các cách khác." },
      { type: "num", prompt: "Đề Đống Đa: Bình đã mua mỗi chiếc áo với giá bao nhiêu nghìn đồng?", answer: 120, hint: "Giá niêm yết 150, đã giảm 30.", explain: "600/(x − 30) = 1,25·600/x cho x = 150. Giá mua là 120 nghìn." },
      { type: "num", prompt: "Đề Nguyễn Trường Tộ: nhân viên mang theo tối đa bao nhiêu thùng?", answer: 25, hint: "75 + 45k ≤ 1200.", explain: "k ≤ 25. Đúng 25 thùng thì tổng đúng 1200 kg, vẫn không vượt tải." },
      { type: "num", prompt: "Đề Thạch Thất: giá niêm yết mặt hàng A là bao nhiêu đồng?", answer: 120000, hint: "1,6a + 0,85b = 362000 và 2,1a + 1,5b = 552000.", explain: "a = 120000, b = 200000. Cả hai hóa đơn đều khớp." },
      { type: "mc", prompt: "Đề Thái Thịnh, đổ nước từ bình trụ sang bát nửa cầu. Kết luận đúng là:", choices: ["Nước không tràn", "Nước tràn, vì 502,4 cm³ lớn hơn 452,16 cm³", "Hai thể tích bằng nhau", "Thiếu dữ liệu để so"], correct: 1, hint: "Tính cả hai thể tích với π ≈ 3,14.", explain: "Bình chứa 502,4 cm³, bát chứa 452,16 cm³. Nước tràn." },
      { type: "mc", prompt: "Đề Hà Đông, mười thẻ ghi 1 đến 10. Biến cố “số chính phương” có bao nhiêu kết quả thuận lợi?", choices: ["2", "3", "4", "5"], correct: 1, hint: "1, 4, 9. Số 16 không có trong hộp.", explain: "Ba số chính phương. P = 3/10." },
    ],
  },
  {
    id: "tv10-12",
    num: 12,
    chapter: 7,
    title: "Đề thử Mỹ Đình 2, năm 2021",
    summary: "Đề ngày 30/5/2021, 90 phút. Có lời giải tham khảo cho cả năm bài.",
    paperNote: "THCS Mỹ Đình 2 · 90 phút. Làm trên giấy trước khi mở lời giải tham khảo từng bài ở cuối trang.",
    pages: ["de/my-dinh-2-2021-de.png"],
    files: [{ href: "de/my-dinh-2-2021-de.png", label: "Mở ảnh đề" }],
    get body() { return String.raw`
      <p>Đề thi thử của THCS Mỹ Đình 2, ngày 30 tháng 5 năm 2021, 90 phút. Lời giải tham khảo ở cuối trang. Ảnh gốc nhỏ, mẫu số ở Bài 3 đọc là \(x - 2y\).</p>
      <div class="examq">
        <p><strong>Bài 1 (2,0 điểm).</strong> Cho \(A = \dfrac{4}{2\sqrt{x} - x}\) và \(B = \dfrac{\sqrt{x} - 4}{x - 2\sqrt{x}} + \dfrac{3}{\sqrt{x} - 2}\), với \(x > 0\), \(x \neq 4\).</p>
        <p>1) Tính \(A\) khi \(x = 2\).</p>
        <p>2) Rút gọn \(P = B : A\).</p>
        <p>3) Tìm \(x\) để \(M \geq 0\), với \(M = P \cdot \dfrac{1 - \sqrt{x}}{\sqrt{x} - 3}\).</p>
      </div>
      <div class="examq">
        <p><strong>Bài 2 (2,5 điểm).</strong></p>
        <p>1) Hai địa điểm \(A\) và \(B\) cách nhau 30 km. Cùng lúc, một người đi xe máy từ \(A\), một người đi xe đạp từ \(B\). Nếu đi ngược chiều thì sau 40 phút họ gặp nhau. Nếu đi cùng chiều theo hướng từ \(A\) đến \(B\) thì sau 2 giờ họ gặp nhau tại \(C\), với \(B\) nằm giữa \(A\) và \(C\). Tính vận tốc mỗi xe.</p>
        <p>2) Một hình trụ có chiều cao bằng đường kính đáy, diện tích toàn phần \(48\pi\) cm². Tính thể tích hình trụ đó.</p>
      </div>
      <div class="examq">
        <p><strong>Bài 3 (2,0 điểm).</strong></p>
        <p>1) Giải hệ</p>
        \[
          \begin{cases}
            \dfrac{2}{x - 2y} + \sqrt{y - 1} = 3 \\
            \dfrac{3}{x - 2y} - 2\sqrt{y - 1} = 1.
          \end{cases}
        \]
        <p>2) Cho parabol \((P): y = \dfrac{1}{2}x^2\) và đường thẳng \((d): y = (m + 1)x - m\).</p>
        <p>a) Chứng minh \((d)\) luôn cắt \((P)\) tại hai điểm phân biệt với mọi \(m\).</p>
        <p>b) Gọi \(x_1, x_2\) là hoành độ các giao điểm. Tìm \(m\) để \(\sqrt{x_1} + \sqrt{x_2} = \sqrt{2}\).</p>
      </div>
      <div class="examq">
        <p><strong>Bài 4 (3,0 điểm).</strong> Cho nửa đường tròn \((O; R)\) đường kính \(BC\). Lấy \(D\) và \(E\) di động trên nửa đường tròn sao cho \(\widehat{EOD} = 90^\circ\), với \(D\) thuộc cung \(\overset{\frown}{CE}\) và \(E\) thuộc cung \(\overset{\frown}{BD}\). \(BD\) cắt \(CE\) tại \(H\). Các tia \(BE\) và \(CD\) cắt nhau tại \(A\).</p>
        <p>a) Chứng minh tứ giác \(ADHE\) nội tiếp.</p>
        <p>b) Chứng minh \(OD\) là tiếp tuyến của đường tròn ngoại tiếp tứ giác \(ADHE\).</p>
        <p>c) Kẻ đường thẳng vuông góc với \(AB\) tại \(B\) và đường thẳng vuông góc với \(AC\) tại \(C\). Gọi \(K\) là giao điểm hai đường thẳng đó, \(I\) là trung điểm \(AK\). Tính số đo góc \(BIC\).</p>
        <p>d) Tìm vị trí của \(D\) và \(E\) để \(AB + AC\) lớn nhất.</p>
      </div>
      <div class="examq">
        <p><strong>Bài 5 (0,5 điểm).</strong> Cho \(x, y\) thỏa mãn \(x^2 + 2xy + 3y^2 = 6\). Tìm giá trị lớn nhất và giá trị nhỏ nhất của \(M = x + 2y\).</p>
      </div>
    ` + myDinh2021Solution(); },
    exercises: [],
  },
];

COURSES.push({
  id: "thi10",
  grade: "10",
  title: "Thi vào 10",
  level: "Hà Nội",
  subtitle: "Toán không chuyên · đề Sở 2022–2026 · đề thử các trường Hà Nội (Mỹ Đình 2, Cầu Giấy, Đống Đa, ...)",
  blurb: "Ôn bằng đề chính thức của Sở và đề thi thử của các trường Hà Nội. Không gồm Văn hay Ngoại ngữ.",
  chapters: THI10_CHAPTERS,
  lessons: THI10_LESSONS,
  featuredLessonId: "tv10-bai-13",
  papers: [
    {
      title: "Hà Nội 2026",
      lessonId: "tv10-hn2026",
      note: "Đề chính thức Sở GDĐT, 31/5/2026.",
      pages: ["de/ha-noi-2026-1.jpg", "de/ha-noi-2026-2.jpg"],
      files: [
        { href: "de/ha-noi-2026-de.pdf", label: "Đề PDF" },
        { href: "de/ha-noi-2026-dap-an.pdf", label: "Đáp án PDF" },
      ],
    },
    {
      title: "Hà Nội 2025",
      lessonId: "tv10-hn2025",
      note: "Đề chính thức Sở GDĐT, 8/6/2025.",
      pages: ["de/ha-noi-2025-1.jpg", "de/ha-noi-2025-2.jpg"],
      files: [
        { href: "de/ha-noi-2025-de.pdf", label: "Đề PDF" },
        { href: "de/ha-noi-2025-dap-an.pdf", label: "Đáp án PDF" },
      ],
    },
    {
      title: "Hà Nội 2024",
      lessonId: "tv10-hn2024",
      note: "Đề chính thức Sở GDĐT, 9/6/2024. Đề một trang.",
      pages: ["de/ha-noi-2024-1.jpg"],
      files: [
        { href: "de/ha-noi-2024-de.pdf", label: "Đề PDF" },
        { href: "de/ha-noi-2024-dap-an.pdf", label: "Đáp án PDF" },
      ],
    },
    {
      title: "THCS Mỹ Đình 2, 2026",
      lessonId: "tv10-10",
      note: "Đề thi thử năm học 2026–2027.",
      pages: ["de/my-dinh-2-1.jpg", "de/my-dinh-2-2.jpg"],
      files: [{ href: "de/my-dinh-2-2026-de.pdf", label: "Đề PDF" }],
    },
    {
      title: "THCS Mỹ Đình 2, 2021",
      lessonId: "tv10-12",
      note: "Đề thi thử ngày 30/5/2021, 90 phút.",
      pages: ["de/my-dinh-2-2021-de.png"],
      files: [{ href: "de/my-dinh-2-2021-de.png", label: "Ảnh đề" }],
    },
  ],
});
