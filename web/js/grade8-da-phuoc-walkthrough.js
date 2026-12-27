// THCS Đa Phước (Hưng Long, TP. Hồ Chí Minh) · Giữa kỳ I Toán 8 · 2026–2027.
function g8DaPhuocWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đa Phước</h2>
    <p>Làm đề trước rồi đối chiếu. Ở phần hình, hãy đọc thứ tự các đỉnh trước khi gọi tên cạnh và đường chéo. Ở bài sân bóng, kiểm tra xem mỗi kích thước mất bao nhiêu mét ở cả hai đầu.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4: Nhân và chia theo từng biến</h3>
      <ol>
        <li><strong>A.</strong> \(3xy\) là tích của một số với các biến có số mũ nguyên không âm. Ba lựa chọn còn lại đều là tổng hoặc hiệu của hai hạng tử không đồng dạng.</li>
        <li><strong>D.</strong> Bậc của \(5x^3y^4\) là \(3+4=7\). Không cộng hệ số 5 vào bậc.</li>
        <li><strong>C.</strong> Phân phối \(x^2\) vào cả hai hạng tử: \(x^2(1+2x)=x^2+2x^3\). Tích với 1 vẫn là \(x^2\).</li>
        <li><strong>A.</strong> Chia từng hạng tử cho \(x^2y^2\). Hạng tử đầu cho \(4x^{3-2}y^{5-2}=4xy^3\); hạng tử sau cho \(-3x^{6-2}y^{3-2}=-3x^4y\). Thương là \(4xy^3-3x^4y\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8: Chọn tên hình cụ thể nhất</h3>
      <ol start="5">
        <li><strong>D.</strong> Một đường chéo chia tứ giác lồi thành hai tam giác. Tổng các góc là \(2\cdot180^\circ=360^\circ\).</li>
        <li><strong>A.</strong> Hình thang có hai đường chéo bằng nhau là hình thang cân. Nếu dùng dấu hiệu về góc thì cần hai góc kề <em>cùng một đáy</em>, không phải hai góc ở hai đầu một cạnh bên.</li>
        <li><strong>B.</strong> Trong hình bình hành, hai góc kề bù và hai góc đối bằng nhau. Một góc vuông kéo theo cả bốn góc vuông, nên kết luận cụ thể nhất là hình chữ nhật. Chưa đủ dữ kiện để kết luận hình vuông.</li>
        <li><strong>C.</strong> Hình chữ nhật có sẵn bốn góc vuông. Nếu hai cạnh kề bằng nhau thì bốn cạnh bằng nhau do các cạnh đối bằng nhau, nên đó là hình vuông.</li>
      </ol>
      <p>Ở Câu 8, hình vuông cũng là hình chữ nhật và hình thoi. Bản chấm chọn hình vuông vì tên này diễn đạt đủ cả hai điều kiện; không phải vì hình vuông không thuộc các loại hình rộng hơn.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 1: Thu gọn trước khi thay số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhân hai hệ số với nhau; với mỗi biến, cộng hai số mũ. Giữ dấu âm ở hệ số.</p></div>
      <p><strong>a)</strong> \((-\frac37)\cdot\frac79=-\frac13\). Phần biến là \(x^{2+2}y^{1+2}=x^4y^3\). Vậy \(D=-\frac13x^4y^3\), có <strong>hệ số \(-\frac13\) và phần biến \(x^4y^3\)</strong>.</p>
      <p><strong>b)</strong> Tại \(x=-1\) và \(y=2\), \((-1)^4=1\) và \(2^3=8\). Do đó:</p>
      \[D=-\frac13\cdot1\cdot8=\boxed{-\frac83}.\]
      <p>Kiểm tra dấu: hai lũy thừa dương, nên kết quả vẫn âm do hệ số âm.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 2: Gộp hạng tử và triệt tiêu bậc hai</h3>
      <p><strong>a)</strong> Hệ số của \(x^2\) là \(1+2=3\), hệ số của xy là \(-3-7=-10\). Hai hạng tử chứa \(y^2\) triệt tiêu, hằng số là \(1-5=-4\). Vậy <strong>\(A+B=3x^2-10xy-4\)</strong>. Thử \(x=y=1\): \(A=-2\), \(B=-9\), tổng \(-11\) cũng bằng \(3-10-4\).</p>
      <p><strong>b)</strong> Khai triển hai tích trước: \((x-3)(x-1)=x^2-4x+3\), \(x(x-2)=x^2-2x\). Đổi dấu toàn bộ tích thứ hai rồi gộp:</p>
      \[\begin{aligned}&(x^2-4x+3)-(x^2-2x)\\&=(-4+2)x+3=-2x+3.\end{aligned}\]
      <p>Giải \(-2x+3=5\) được <strong>\(x=-1\)</strong>. Thử vào đề gốc: \((-4)(-2)-(-1)(-3)=8-3=5\).</p>
    </section>

    <section>
      <h3>Tự luận · Câu 3: Đọc đúng thứ tự ABDC</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 249 200" role="img" aria-label="Tứ giác ABDC có hai đường chéo AD và BC cắt nhau tại M. Trên hình, D khác A và nằm sau M trên tia AM.">
          <path d="M83 31 54 104 189 177 218 104Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M83 31 189 177 M54 104H218" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <g fill="#183541" font-size="14"><text x="78" y="23">A</text><text x="39" y="111">B</text><text x="224" y="112">C</text><text x="190" y="192">D</text><text x="123" y="124">M</text></g>
          <g fill="#183541"><circle cx="83" cy="31" r="2.3"/><circle cx="54" cy="104" r="2.3"/><circle cx="189" cy="177" r="2.3"/><circle cx="218" cy="104" r="2.3"/><circle cx="136" cy="104" r="2.6"/></g>
        </svg>
        <figcaption>Nối theo thứ tự A, B, D, C. Hai đoạn cắt nhau tại M là đường chéo, không phải cạnh của ABDC.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề đã cho một trung điểm. Từ điều kiện \(AM=MD\), hãy tìm thêm một đoạn có cùng trung điểm M.</p></div>
      <p>Chọn D khác A như Hình 2 của đề. Vì D thuộc tia AM và \(AM=MD\), M nằm giữa A và D, nên M là trung điểm AD. Đồng thời M là trung điểm BC theo giả thiết. Hai đường chéo AD và BC của tứ giác ABDC cắt nhau tại trung điểm mỗi đường, suy ra <strong>ABDC là hình bình hành</strong>.</p>
      <p><strong>Lưu ý về đề:</strong> Nếu cho D trùng A thì \(AM=MD\) cũng đúng, nhưng không còn tứ giác. Hình 2 cho thấy cách hiểu dự kiến là lấy D sau M; hướng dẫn chấm có một dòng ghi ABCD thay cho thứ tự đúng ABDC.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 4: Dùng cạnh đối của hình chữ nhật</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 273 164" role="img" aria-label="Tam giác ABC vuông tại A, có đường cao AH và hình chữ nhật ANHM. Trên đường thẳng HM, E nằm phía sau M và ME bằng MH.">
          <path d="M106 69.88H157.84V139H106Z" fill="#d5eee5"/>
          <path d="M106 31V139H250Z M54.16 69.88H157.84V139 M106 139 157.84 69.88" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M106 139 54.16 69.88 M106 69.88 157.84 139" fill="none" stroke="#096f70" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M106 131H114V139 M106 77.88H114V69.88 M149.84 139V131H157.84" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="99" y="154">A</text><text x="97" y="24">B</text><text x="255" y="146">C</text><text x="94" y="62">M</text><text x="153" y="155">N</text><text x="160" y="64">H</text><text x="40" y="73">E</text></g>
          <g fill="#183541"><circle cx="106" cy="139" r="2.3"/><circle cx="106" cy="31" r="2.3"/><circle cx="250" cy="139" r="2.3"/><circle cx="157.84" cy="69.88" r="2.3"/><circle cx="106" cy="69.88" r="2.3"/><circle cx="157.84" cy="139" r="2.3"/><circle cx="54.16" cy="69.88" r="2.3"/></g>
        </svg>
        <figcaption>Hình tô màu là ANHM. Lấy E ở phía ngoài M để dùng cạnh EM cho tứ giác AEMN.</figcaption>
      </figure>
      <h4>a) Chỉ ra ba góc vuông</h4>
      <p>\(\angle NAM=90^\circ\) vì ABC vuông tại A. \(\angle AMH=90^\circ\) vì \(HM\perp AB\); \(\angle ANH=90^\circ\) vì \(HN\perp AC\). Tứ giác có ba góc vuông là hình chữ nhật, nên <strong>ANHM là hình chữ nhật</strong>.</p>
      <h4>b) Tìm một cặp cạnh đối vừa song song vừa bằng nhau</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong AEMN, cặp cạnh đối cần xét là EM và AN. So sánh từng đoạn với HM, một cạnh của hình chữ nhật ở ý a.</p></div>
      <p>Trong hình chữ nhật ANHM có \(AN\parallel HM\) và \(AN=HM\). Lấy E khác H trên tia HM như cách dựng dự kiến. Khi đó E, M, H thẳng hàng và \(EM=HM\), nên \(EM\parallel AN\) và \(EM=AN\). Vậy <strong>AEMN là hình bình hành</strong>.</p>
      <p><strong>Lưu ý về đề:</strong> Tia HM chứa gốc H, nên nếu cho phép \(E=H\) thì điều kiện độ dài vẫn đúng. Với thứ tự A, H, M, N, hai cạnh AH và MN lại cắt nhau. Để kết luận như đề, E phải khác H, tức nằm sau M trên tia HM.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 5: Bớt 3 m ở cả hai đầu mỗi kích thước</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 323 166" role="img" aria-label="Sân ngoài dài 10x cộng 5y mét, rộng 10x trừ 5y mét. Viền lối đi rộng 3 mét ở bốn phía, phần xanh bên trong là cỏ.">
          <path d="M32 34H241V134H32Z" fill="#fae9d8" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M61 58H212V110H61Z" fill="#d5eee5" stroke="#096f70" stroke-width="1.5"/>
          <path d="M32 84H61 M212 84H241 M136 34V58 M136 110V134" fill="none" stroke="#9b451c" stroke-width="1.3"/>
          <g fill="#183541" font-size="13" text-anchor="middle"><text x="136" y="24">(10x + 5y) m</text><text x="281" y="84">10x − 5y<tspan x="281" dy="16">(m)</tspan></text><text x="46" y="78">3 m</text><text x="226" y="78">3 m</text><text x="158" y="50">3 m</text><text x="158" y="126">3 m</text><text x="136" y="89">Mặt sân trồng cỏ</text></g>
        </svg>
        <figcaption>Phần cần tính là hình chữ nhật bên trong, không phải phần viền làm lối đi. Hình không theo tỉ lệ.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đọc theo chiều ngang rồi chiều dọc. Mỗi chiều đi qua hai dải lối đi, nên mỗi kích thước trong đều giảm \(3+3=6\) m.</p></div>
      <p>Chiều dài của mặt cỏ là \(10x+5y-6\) m, chiều rộng là \(10x-5y-6\) m; cả hai phải dương. Khi nhân, gom \(10x-6\) làm phần chung và dùng hiệu hai bình phương:</p>
      \[\begin{aligned}
      S&=(10x-6+5y)\\
       &\quad\cdot(10x-6-5y)\\
       &=(10x-6)^2-(5y)^2\\
       &=100x^2-120x\\
       &\quad+36-25y^2\;(\text{m}^2).
      \end{aligned}\]
      <p>Kiểm tra với \(x=2\), \(y=1\): sân ngoài dài 25 m và rộng 15 m nên mặt cỏ dài 19 m, rộng 9 m. Diện tích \(19\cdot9=171\) m², cũng là giá trị của đa thức.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((4x+3y)(4x-3y)\) mà không viết bốn tích.</li>
        <li>Giữ cách dựng ở Câu 3. Nếu \(AM=4\) cm và \(BM=6\) cm, hai đường chéo của ABDC dài bao nhiêu?</li>
        <li>Giữ lối đi rộng 3 m ở Câu 5. Nếu \(x=3\), \(y=2\), diện tích mặt cỏ bằng bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hiệu hai bình phương: \((4x)^2-(3y)^2=16x^2-9y^2\).</li>
          <li>M là trung điểm cả hai đường, nên \(AD=2AM=8\) cm và \(BC=2BM=12\) cm.</li>
          <li>Kích thước ngoài là 40 m và 20 m. Mặt cỏ dài 34 m, rộng 14 m, diện tích \(34\cdot14=476\) m².</li>
        </ol>
      </details>
    </section>
  `;
}
