// THCS Tân Bình (Hải Phòng) · Giữa kỳ I Toán 8 · Mã 01 và 02.
function g8TanBinhAlgebra(first) {
  return first ? String.raw`
    <section>
      <h3>Câu 1 · Hệ số, phần biến và bậc</h3>
      <p><strong>a)</strong> \(A=-x^2y\) có hệ số \(-1\), phần biến \(x^2y\). \(B=4xy^3z\) có hệ số 4, phần biến \(xy^3z\).</p>
      <p><strong>b)</strong> Nhân các hệ số rồi cộng số mũ của từng biến: \(AB=(-1)\cdot4\,x^{2+1}y^{1+3}z=-4x^3y^4z\). Bậc là <strong>\(3+4+1=8\)</strong>, bằng tổng bậc \(3+5\) của hai đơn thức ban đầu.</p>
    </section>
    <section>
      <h3>Câu 2 · Thu gọn trước khi thay số</h3>
      <p><strong>1a)</strong> Gộp \(5x^2y+2x^2y=7x^2y\), còn \(xy^2\) có phần biến khác. Vậy \(A=7x^2y-3xy^2-4\).</p>
      <p><strong>1b)</strong> Nhận ra \(3x-6=-3(2-x)\). Đặt nhân tử chung thay vì khai triển cả hai tích:</p>
      \[\begin{aligned}B&=3(2-x)[x^2-(x^2-1)]\\&=3(2-x)\cdot 1\\&=6-3x.\end{aligned}\]
      <p><strong>1c)</strong> \(9=3^2\) và \(6x=2\cdot3\cdot x\), nên \(C=(x+3)^2\). Tại \(x=997\), \(C=1000^2=\boxed{1\,000\,000}\).</p>
      <p><strong>1d)</strong> Chia từng hạng tử cho \(6x^2y\), được \(\frac52xy\), \(-1\) và \(-\frac12y\). Thương là <strong>\(\frac52xy-1-\frac12y\)</strong>. Nhân lại với \(6x^2y\) để kiểm tra cả ba hạng tử. Phép chia khi thay số cần \(xy\ne0\).</p>
      <p><strong>2)</strong> Với \(x\ne0\), phần chia là \((5x-4x^2):x=5-4x\). Hai phần trước lần lượt là \(4x^2-12x+9\) và \(-4x^2+16x\). Bậc hai triệt tiêu; hệ số của x là \(-12+16-4=0\); tổng hằng số là \(9+5=14\). Do đó <strong>\(P=14\) với mọi \(x\ne0\)</strong>. Dạng rút gọn là hằng số nhưng đề gốc vẫn không xác định ở \(x=0\).</p>
    </section>
    <section>
      <h3>Câu 3 · Rút gọn vế trái rồi kiểm tra nghiệm</h3>
      <p><strong>a)</strong> \(3(2x+1)-3x=6x+3-3x=3x+3\). Giải \(3x+3=9\) được <strong>\(x=2\)</strong>; thay lại cho \(3\cdot5-6=9\).</p>
      <p><strong>b)</strong> Dùng hiệu hai bình phương: \((2x+3)(2x-3)=4x^2-9\). Trừ \(x(4x+7)=4x^2+7x\) còn \(-7x-9\). Từ \(-7x-9=12\) suy ra <strong>\(x=-3\)</strong>. Thử lại: \((-3)(-9)-(-3)(-5)=27-15=12\).</p>
    </section>
    <section>
      <h3>Câu 4 · Tách diện tích bồn hoa khỏi phần lát gạch</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Bồn hoa nằm trong sân. Tính diện tích hình chữ nhật rồi trừ diện tích hình vuông, trước khi nhân đơn giá.</p></div>
      <p><strong>a)</strong> Sân rộng \(x-4\) m nên diện tích toàn sân là \(x(x-4)\) m². Bồn hoa có diện tích \(y^2\) m². Vậy phần lát gạch là <strong>\(S=x^2-4x-y^2\)</strong> (m²). Để bồn hoa nằm hẳn bên trong và còn khoảng trống xung quanh, cần \(y&lt;x-4\); điều kiện \(x>y\) in trong đề chưa bảo đảm điều này.</p>
      <p><strong>b)</strong> Sân rộng \(12-4=8\) m. Phần lát gạch là \(12\cdot8-3^2=87\) m². Tính theo nghìn đồng, chi phí là \(87\cdot150=13\,050\), quỹ ban đầu là \(15\,000\). Quỹ còn \(15\,000-13\,050=1\,950\) nghìn đồng, tức <strong>1 950 000 đồng</strong>. Cộng số dư và chi phí để kiểm tra lại quỹ ban đầu.</p>
    </section>
  ` : String.raw`
    <section>
      <h3>Câu 1 · Nhận ra đơn thức hằng</h3>
      <p><strong>a)</strong> \(A=-3x^2y\) là tích của một số với các lũy thừa của biến. \(C=-4\) là một hằng số nên cũng là đơn thức. \(B=2x^2-5x+1\) là tổng của ba hạng tử không đồng dạng, không phải đơn thức.</p>
      <p><strong>b)</strong> Chỉ nhân A với C: \((-3x^2y)(-4)=12x^2y\). Hai hệ số âm cho tích dương. Bậc của tích là <strong>\(2+1=3\)</strong>.</p>
    </section>
    <section>
      <h3>Câu 2 · Thu gọn trước khi thay số</h3>
      <p><strong>1a)</strong> Hệ số của \(x^2y\) là \(3-1=2\); hệ số của \(xy^2\) là \(-4+2=-2\). Vậy \(A=2x^2y-2xy^2+5\).</p>
      <p><strong>1b)</strong> \(4x(x-3)=4x^2-12x\) và \((2x+1)(2x-1)=4x^2-1\). Đổi dấu <em>cả hai</em> hạng tử của tích bị trừ:</p>
      \[\begin{aligned}B&=(4x^2-12x)-(4x^2-1)\\&=4x^2-12x-4x^2+1\\&=-12x+1.\end{aligned}\]
      <p><strong>Đối chiếu bản chấm:</strong> Một dòng trung gian in \(-1\) sau khi bỏ ngoặc. Đúng phải là \(+1\), như kết quả cuối của bản chấm. Thử \(x=0\) trong đề gốc cho \(0-(1)(-1)=1\).</p>
      <p><strong>1c)</strong> Nhận ra \(C=x^2-2\cdot5x+5^2=(x-5)^2\). Tại \(x=105\), \(C=100^2=\boxed{10\,000}\).</p>
      <p><strong>1d)</strong> Chia từng hạng tử cho \(3x^2y\), được \(2x^2y^2\), \(-3xy\) và 5. Thương là <strong>\(2x^2y^2-3xy+5\)</strong>. Nhân lại với \(3x^2y\) sẽ trả về đa thức ban đầu. Phép chia khi thay số cần \(xy\ne0\).</p>
      <p><strong>2)</strong> Khai triển ba phần, lần lượt được \(2x^2-4x+2\), \(-3x^2-18x-27\) và \(x^2+22x\). Hệ số của \(x^2\) là \(2-3+1=0\), hệ số của x là \(-4-18+22=0\). Chỉ còn \(2-27=-25\). Vậy biểu thức bằng <strong>\(-25\) với mọi x</strong>.</p>
    </section>
    <section>
      <h3>Câu 3 · Rút gọn vế trái rồi kiểm tra nghiệm</h3>
      <p>Đề in cả hai ý là “b)”. Dưới đây gọi theo thứ tự xuất hiện.</p>
      <p><strong>Ý thứ nhất.</strong> \(2(x+5)-3x=2x+10-3x=10-x\). Từ \(10-x=7\) suy ra <strong>\(x=3\)</strong>. Thử lại: \(2\cdot8-9=7\).</p>
      <p><strong>Ý thứ hai.</strong> Bình phương của tổng cho \(9x^2+24x+16\); tích hai nhị thức liên hợp cho \(9x^2-1\). Hiệu còn \(24x+17\). Từ \(24x+17=49\), suy ra \(24x=32\) và <strong>\(x=\frac43\)</strong>. Thử lại với \(3x=4\): \(8^2-3\cdot5=49\).</p>
    </section>
    <section>
      <h3>Câu 4 · Trừ phần bên trong để tính diện tích lối đi</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Lối đi nằm ở phía trong và rộng 1 m ở cả bốn cạnh. Mỗi kích thước của phần còn lại phải giảm \(1+1=2\) m, không phải 1 m.</p></div>
      <p><strong>a)</strong> Vườn có kích thước \(x\) và \(x-3\) (m). Phần không lát có kích thước \(x-2\) và \(x-5\) (m); để phần này còn là hình chữ nhật có diện tích dương thì \(x>5\).</p>
      \[\begin{aligned}
      S&=x(x-3)-(x-2)(x-5)\\
       &=x^2-3x-(x^2-7x+10)\\
       &=\boxed{4x-10}\quad(\text{m}^2).
      \end{aligned}\]
      <p><strong>b)</strong> Khi \(x=15\), lối đi có diện tích \(4\cdot15-10=50\) m². Kiểm tra bằng hai hình chữ nhật: \(15\cdot12-13\cdot10=50\) m². Chi phí là \(50\cdot200=10\,000\) nghìn đồng, tức <strong>10 000 000 đồng</strong>.</p>
    </section>
  `;
}

function g8TanBinhGeometry(first) {
  // Trùng cấu hình hình học, khác kí hiệu điểm ở hai mã.
  const [a,b,c,i,e,f,d,g,k] = first ? ["A","B","C","I","E","F","D","G","K"] : ["M","N","P","D","G","E","I","F","H"];
  const rect = first ? "AEIF" : "MEDG";
  return String.raw`
    <section>
      <h3>Câu 5.1 · Tính góc của tứ giác trước</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 266 170" role="img" aria-label="Tứ giác ABCD có góc A bằng 100 độ, góc D bằng 124 độ, góc C bằng 2x. Tia BI chia góc B thành hai góc x. Góc AIB là y.">
          <path d="M78 29 30 143H241L207 53Z" fill="#eef5f2" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M30 143 164 45" stroke="#096f70" stroke-width="1.8"/>
          <g fill="#183541" font-size="13"><text x="71" y="20">A</text><text x="18" y="156">B</text><text x="244" y="156">C</text><text x="211" y="48">D</text><text x="162" y="37">I</text><text x="79" y="58">100°</text><text x="167" y="74">124°</text><text x="206" y="132">2x</text><text x="46" y="118">x</text><text x="61" y="136">x</text><text x="136" y="53">y</text></g>
          <g fill="#183541"><circle cx="78" cy="29" r="2.3"/><circle cx="30" cy="143" r="2.3"/><circle cx="241" cy="143" r="2.3"/><circle cx="207" cy="53" r="2.3"/><circle cx="164" cy="45" r="2.3"/></g>
        </svg>
        <figcaption>Hình minh họa không theo tỉ lệ. Góc y nằm ở I trong tam giác ABI.</figcaption>
      </figure>
      <p>Góc B của tứ giác là \(x+x=2x\); góc C cũng là \(2x\). Tổng bốn góc cho \(100^\circ+124^\circ+4x=360^\circ\), nên \(x=34^\circ\).</p>
      <p>Vì I thuộc AD, góc BAI bằng \(100^\circ\). Trong tam giác <strong>ABI</strong>, \(100^\circ+34^\circ+y=180^\circ\), nên \(y=46^\circ\). ${first ? String.raw`Vậy \(2x-y=68^\circ-46^\circ=\boxed{22^\circ}\).` : String.raw`Vậy \(2y-x=92^\circ-34^\circ=\boxed{58^\circ}\).`}</p>
      <p>Bản chấm ghi ABC ở bước tính y; phải xét ABI vì y là góc AIB.</p>
    </section>
    <section>
      <h3>Câu 5.2 · Trung điểm, hình thoi và tỉ số 3</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 259 177" role="img" aria-label="Tam giác ${a}${b}${c} vuông tại ${a}. Hình thoi ${a}${i}${c}${d} có hai đường chéo cắt nhau ở ${e}. Trọng tâm ${g} và giao điểm ${k} nằm trên đường trung tuyến kéo dài qua ${e}.">
          <path d="M38 109 134 70 230 109 134 148Z" fill="#d5eee5"/>
          <path d="M38 31V109H230Z M38 70H134V148 M38 109 134 70 M134 148 230 109" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M38 31 166 135" fill="none" stroke="#096f70" stroke-width="1.7" stroke-dasharray="4 3"/>
          <path d="M38 101H46V109 M126 109V101H134" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="22" y="121">${a}</text><text x="28" y="24">${b}</text><text x="236" y="114">${c}</text><text x="137" y="64">${i}</text><text x="115" y="123">${e}</text><text x="22" y="75">${f}</text><text x="127" y="167">${d}</text><text x="84" y="103">${g}</text><text x="168" y="151">${k}</text></g>
          <g fill="#183541"><circle cx="38" cy="109" r="2.3"/><circle cx="38" cy="31" r="2.3"/><circle cx="230" cy="109" r="2.3"/><circle cx="134" cy="70" r="2.3"/><circle cx="134" cy="109" r="2.3"/><circle cx="38" cy="70" r="2.3"/><circle cx="134" cy="148" r="2.3"/><circle cx="102" cy="83" r="2.5"/><circle cx="166" cy="135" r="2.5"/></g>
        </svg>
        <figcaption>Đoạn nét đứt nằm trên trung tuyến ${b}${e}. Hai điểm ${g}, ${k} đối xứng qua ${e}; ý c dưới đây chứng minh điều đó.</figcaption>
      </figure>
      <p><strong>a)</strong> Ba góc \(\angle ${e}${a}${f}\), \(\angle ${a}${e}${i}\), \(\angle ${a}${f}${i}\) đều vuông: góc thứ nhất do tam giác vuông tại ${a}, hai góc sau do cách hạ đường vuông góc. Tứ giác có ba góc vuông là hình chữ nhật, nên <strong>${rect} là hình chữ nhật</strong>.</p>
      <p><strong>b)</strong> Trung tuyến \(${a}${i}\) ứng với cạnh huyền \(${b}${c}\) nên \(${a}${i}=${i}${c}=${b}${c}/2\). Tam giác \(${a}${i}${c}\) cân tại ${i}; đường cao \(${i}${e}\) xuống đáy \(${a}${c}\) cũng là trung tuyến, nên ${e} là trung điểm \(${a}${c}\). ${first ? "" : String.raw`Bản chấm ghi \(DN=DP\) ở bước này; đẳng thức để suy ra tam giác MDP cân phải là \(MD=DP\).`}</p>
      <p>Mặt khác ${e} là trung điểm \(${i}${d}\) theo cách lấy điểm trên tia đối. Hai đường chéo \(${a}${c}\) và \(${i}${d}\) của \(${a}${i}${c}${d}\) cắt nhau tại trung điểm mỗi đường nên tạo thành hình bình hành. Chúng còn vuông góc, vậy <strong>${a}${i}${c}${d} là hình thoi</strong>.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở ý c?</strong> Tỉ số 3 gợi tính chất trọng tâm. Tìm một đoạn bằng một phần ba cạnh \(${a}${i}\), rồi chuyển độ dài đó sang cạnh đối của hình thoi.</p></div>
      <ol>
        <li>Gọi ${g} là giao điểm \(${a}${i}\) và \(${b}${e}\). Vì cả hai là trung tuyến của tam giác \(${a}${b}${c}\), ${g} là trọng tâm và \(${i}${g}=${a}${i}/3\).</li>
        <li>Lấy \(${k}'\) đối xứng với ${g} qua ${e}. Tứ giác \(${i}${g}${d}${k}'\) có hai đường chéo \(${i}${d}\) và \(${g}${k}'\) cùng trung điểm ${e}, nên là hình bình hành. Do đó \(${d}${k}'=${i}${g}\) và đường thẳng \(${d}${k}'\) song song với \(${a}${i}\).</li>
        <li>Hai cạnh đối của hình thoi cho \(${d}${c}\parallel ${a}${i}\). Vậy \(${k}'\) nằm trên đường thẳng \(${d}${c}\) và trên \(${b}${e}\), nên trùng giao điểm ${k} của đề. Vì \(${d}${c}=${a}${i}\), suy ra <strong>\(${d}${c}=3\,${d}${k}\)</strong>.</li>
      </ol>
      ${first ? String.raw`<p><strong>Đối chiếu bản chấm:</strong> Khi dùng hai tam giác bằng nhau, đoạn cần lấy là \(EI=ED\) vì E là trung điểm ID, không phải \(EI=DI\) như dòng in trong bản chấm.</p>` : ""}
    </section>
  `;
}

function g8TanBinhWalkthrough(code) {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Tân Bình · Mã ${code}</h2>
    <p>Làm đề trước rồi đối chiếu. Với câu hình học có tỉ số 3, hãy tìm hai đường trung tuyến. Với câu tìm giá trị nhỏ nhất, cần chứng minh cận dưới và chỉ ra khi nào đạt được.</p>
    ${g8TanBinhAlgebra(code === "01")}
    ${g8TanBinhGeometry(code === "01")}
    <section>
      <h3>Câu 6 · Tìm giá trị nhỏ nhất và kiểm tra dấu bằng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai hạng tử \(x^2-2xy\) gợi bình phương \((x-y)^2\). Tách \(2x-6y\) thành \(2(x-y)-4y\) để hoàn thành hai bình phương.</p></div>
      \[\begin{aligned}
      A&=(x-y)^2+2(x-y)\\
       &\quad+y^2-4y+2031\\
       &=(x-y+1)^2+(y-2)^2\\
       &\quad+2026.
      \end{aligned}\]
      <p>Hai bình phương đều không âm nên \(A\ge2026\). Muốn đạt dấu bằng, cần \(y-2=0\) và \(x-y+1=0\), tức \(y=2\), \(x=1\). Cặp số này thật sự làm cả hai bình phương bằng 0, nên <strong>giá trị nhỏ nhất là 2026</strong>, đạt tại \((1,2)\).</p>
    </section>
    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(x^2-8x+16\) tại \(x=104\) mà không bình phương 104.</li>
        <li>Trong một tam giác, trung tuyến AM dài 15 cm và G là trọng tâm. Tính AG và GM.</li>
        <li>Tìm giá trị nhỏ nhất của \(x^2+2y^2-2xy+4x-6y+11\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Biểu thức bằng \((x-4)^2\), nên tại \(x=104\) có giá trị \(100^2=10\,000\).</li>
          <li>\(GM=AM/3=5\) cm và \(AG=AM-GM=10\) cm.</li>
          <li>Viết thành \((x-y+2)^2+(y-1)^2+6\). Giá trị nhỏ nhất là 6, đạt khi \(y=1\), \(x=-1\).</li>
        </ol>
      </details>
    </section>
  `;
}

function g8TanBinh01Walkthrough() { return g8TanBinhWalkthrough("01"); }
function g8TanBinh02Walkthrough() { return g8TanBinhWalkthrough("02"); }
