// Đề giữa kỳ I Toán 8, THCS Trịnh Thế Xương · năm học 2026–2027.
function g8TrinhTheXuongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Trịnh Thế Xương</h2>
    <p>Hãy làm đề trước rồi đối chiếu. Ở phần trắc nghiệm, thử giải thích vì sao đáp án sai không thỏa điều kiện. Ở bài hình, hãy đánh dấu các cặp cạnh song song và các trung điểm em đã chứng minh, thay vì suy ra chúng từ hình vẽ.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–3: Nhìn phần biến, không nhìn hệ số</h3>
      <ol>
        <li><strong>C.</strong> \(x^2+y^2\) là tổng của hai đơn thức không đồng dạng, nên là đa thức nhưng không phải đơn thức. Số \(2025\) và \(3xy^3\) đều là đơn thức. Phương án A, \(\sqrt{x}-1\), không phải đa thức vì \(\sqrt{x}\) có số mũ \(\frac12\) đối với x.</li>
        <li><strong>B.</strong> \(8x^4y\) và \(8xy^4\) có cùng hệ số nhưng số mũ của x và y khác nhau, nên không đồng dạng. Hai hằng số khác 0 trong phương án D vẫn là hai đơn thức đồng dạng.</li>
        <li><strong>C.</strong> Trong \(3^3x^2yz^2\), \(3^3\) thuộc hệ số. Cộng các số mũ của biến: \(2+1+2=5\). Đừng tính số mũ của 3 vào bậc.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 4–6: Viết điều kiện trước khi chọn</h3>
      <ol start="4">
        <li><strong>C.</strong> Đợt một là khoản cố định \(12\,000\,000\) đồng; đợt hai có x phần quà nên trị giá \(150\,000x\) đồng. Tổng là \(12\,000\,000+150\,000x\). Chỉ giá một phần quà mới được nhân với x.</li>
        <li><strong>D.</strong> \((2x+3y)^2=(2x)^2+2(2x)(3y)+(3y)^2=4x^2+12xy+9y^2\). Hệ số cần tìm theo thứ tự là 4 và 9.</li>
        <li><strong>B.</strong> Tổng bốn góc của tứ giác bằng \(360^\circ\). Vậy \(\angle B=360^\circ-(90^\circ+70^\circ+90^\circ)=110^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 7: Đúng hay sai về hình bình hành?</h3>
      <ol type="A">
        <li><strong>Đúng.</strong> Tứ giác có hai cặp cạnh đối song song là hình bình hành theo định nghĩa.</li>
        <li><strong>Sai.</strong> Chỉ một cặp cạnh đối bằng nhau chưa đủ. Chẳng hạn, hình thang cân ở Bài 4 có hai cạnh bên bằng nhau nhưng không song song. Với chỉ một cặp cạnh đối, dấu hiệu cần cặp cạnh ấy <em>vừa song song vừa bằng nhau</em>.</li>
        <li><strong>Đúng.</strong> Tứ giác có hai cặp góc đối bằng nhau là hình bình hành. Thật vậy, \(\angle A=\angle C\) và \(\angle B=\angle D\) cho \(2(\angle A+\angle B)=360^\circ\), nên \(\angle A+\angle B=180^\circ\). Tương tự, \(\angle B+\angle C=180^\circ\). Hai cặp góc trong cùng phía bù nhau cho \(AD\parallel BC\) và \(AB\parallel CD\).</li>
        <li><strong>Sai.</strong> Hai đường chéo cắt nhau chưa đủ. Dấu hiệu đúng là chúng cắt nhau <em>tại trung điểm của mỗi đường</em>.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 8: Tìm đúng đại lượng còn thiếu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ở ý A, hai cạnh của tam giác ACD cũng là hai cạnh kề của hình bình hành. Ở ý B, a là hệ số của x chứ không phải của \(x^2\).</p></div>
      <p><strong>A.</strong> Chu vi hình bình hành bằng \(2(AD+DC)=30\) cm, nên \(AD+DC=15\) cm. Trong tam giác ACD, \(AD+DC+AC=22\) cm, do đó <strong>\(AC=22-15=7\) cm</strong>.</p>
      <p><strong>B.</strong> Dùng hằng đẳng thức lập phương của một tổng:</p>
      \[\begin{aligned}(x+3)^3&=x^3+3x^2\cdot3\\&\quad+3x\cdot3^2+3^3.\end{aligned}\]
      <p>Hạng tử bậc nhất là \(27x\), nên <strong>\(a=27\)</strong>. Thử \(x=1\): vế trái bằng 64, vế phải bằng \(1+9+27+27=64\).</p>
    </section>

    <section>
      <h3>Bài 1 · Rút gọn trước khi thay số lớn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai hạng tử đầu có dạng hiệu hai bình phương. Lấy hiệu và tổng của \(x+y\) với \(x-y\) thay vì bình phương từng biểu thức.</p></div>
      <p><strong>a)</strong> \((x+y)-(x-y)=2y\) và \((x+y)+(x-y)=2x\). Vì vậy hiệu hai bình phương bằng \((2y)(2x)=4xy\). Mặt khác, \(2x(5-2y)=10x-4xy\). Cộng lại, hai hạng tử chứa xy triệt tiêu:</p>
      \[A=4xy+10x-4xy=10x.\]
      <p><strong>b)</strong> Biểu thức đã rút gọn không còn y. Với \(x=2025\), ta được <strong>\(A=20\,250\)</strong> mà không cần tính \((2025+2026)^2\).</p>
    </section>

    <section>
      <h3>Bài 2 · Đưa phương trình về dạng một ẩn bậc nhất</h3>
      <h4>a) Bỏ ngoặc hoặc cô lập cả cụm trong ngoặc</h4>
      <p>Trừ 1 ở cả hai vế: \(3(2x+1)=4\). Chia cho 3 rồi trừ 1: \(2x+1=\frac43\), suy ra \(2x=\frac13\). Vậy <strong>\(x=\frac16\)</strong>.</p>
      <p>Thử lại: \(3(2\cdot\frac16+1)+1=3\cdot\frac43+1=5\).</p>
      <h4>b) Nhận ra \(x^2\) sẽ triệt tiêu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai nhân tử \(x-2\) và \(x+2\) là hiệu và tổng của cùng hai số, nên tích bằng \(x^2-4\). Đừng vội giải như một phương trình bậc hai.</p></div>
      <p>Vế trái bằng \(x^2-4+3x-15=x^2+3x-19\). Trừ \(x^2\) ở cả hai vế, được \(3x-19=0\). Vậy <strong>\(x=\frac{19}{3}\)</strong>. Khi thay lại, phần chênh lệch giữa hai vế là \(3\cdot\frac{19}{3}-19=0\).</p>
    </section>

    <section>
      <h3>Bài 3 · Phân biệt giảm số tiền cố định và giảm phần trăm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai giá niêm yết đều tính theo nghìn đồng. Giảm 20 nghìn là trừ 20; giảm 10% là chỉ trả 90% giá của món đó.</p></div>
      <p><strong>a)</strong> Giá quyển từ điển sau giảm là \(x-20\) nghìn đồng.</p>
      <p><strong>b)</strong> Giá đồ chơi sau giảm là \(y-0{,}1y=0{,}9y\) nghìn đồng. Bình trả tổng cộng <strong>\(x-20+0{,}9y\) nghìn đồng</strong>.</p>
      <p><strong>Kiểm tra:</strong> Nếu \(x=100\), \(y=50\), Bình trả \(80+45=125\) nghìn đồng, ít hơn giá niêm yết 150 nghìn đồng đúng \(20+5=25\) nghìn đồng.</p>
    </section>

    <section>
      <h3>Bài 4(a–b) · Đi từ góc ở đáy đến hai cặp cạnh song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 280 153" role="img" aria-label="Hình thang cân ABCD có hai đáy AB và DC; góc D là 60 độ. E nằm trên DC và AE song song BC">
          <path d="M23 126 73 39.4H203L253 126Z" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M73 39.4 123 126" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <path d="M45 126A22 22 0 0 0 34 107" fill="none" stroke="#9b451c" stroke-width="1.4"/>
          <g fill="#183541" font-size="14"><text x="67" y="30">A</text><text x="197" y="30">B</text><text x="259" y="133">C</text><text x="11" y="141">D</text><text x="118" y="145">E</text><text x="47" y="117" fill="#9b451c">60°</text></g>
          <g fill="#183541"><circle cx="23" cy="126" r="2.5"/><circle cx="73" cy="39.4" r="2.5"/><circle cx="123" cy="126" r="2.5"/><circle cx="203" cy="39.4" r="2.5"/><circle cx="253" cy="126" r="2.5"/></g>
        </svg>
        <figcaption>Vẽ hai đáy AB và DC song song trước, rồi kẻ qua A đường thẳng song song với BC để xác định E.</figcaption>
      </figure>
      <h4>a) Hai góc kề cùng một đáy bằng nhau</h4>
      <p>Hình thang cân nên \(\angle BCD=\angle ADC=60^\circ\). Do \(AB\parallel CD\), hai góc trong cùng phía theo cạnh AD bù nhau. Suy ra \(\angle DAB=180^\circ-60^\circ=120^\circ\). Góc ABC cũng bằng \(120^\circ\) vì kề cùng đáy AB. Kiểm tra: \(120^\circ+120^\circ+60^\circ+60^\circ=360^\circ\).</p>
      <h4>b) Dùng định nghĩa hình bình hành</h4>
      <p>Vì E nằm trên DC và \(AB\parallel DC\), suy ra \(AB\parallel CE\). Cặp cạnh đối còn lại \(AE\parallel BC\) theo cách dựng. Vậy <strong>ABCE là hình bình hành</strong>, nên \(AB=EC\) và \(AE=BC\).</p>
    </section>

    <section>
      <h3>Bài 4(c) · Chứng minh hai đường chéo có cùng trung điểm</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 324 153" role="img" aria-label="F nằm về bên phải B trên đường thẳng AB. Hai đường chéo AC và DF của hình bình hành AFCD cắt nhau tại O, đồng thời O là giao điểm của AC và BE">
          <path d="M73 39.4H303L253 126H23Z M73 39.4 123 126 M203 39.4 253 126" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M23 126 303 39.4 M73 39.4 253 126" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M203 39.4 123 126" fill="none" stroke="#9b451c" stroke-width="1.6" stroke-dasharray="4 3"/>
          <g fill="#183541" font-size="14"><text x="67" y="30">A</text><text x="197" y="30">B</text><text x="259" y="133">C</text><text x="11" y="141">D</text><text x="118" y="145">E</text><text x="299" y="30">F</text><text x="166" y="102">O</text></g>
          <g fill="#183541"><circle cx="23" cy="126" r="2.5"/><circle cx="73" cy="39.4" r="2.5"/><circle cx="123" cy="126" r="2.5"/><circle cx="163" cy="82.7" r="3"/><circle cx="203" cy="39.4" r="2.5"/><circle cx="253" cy="126" r="2.5"/><circle cx="303" cy="39.4" r="2.5"/></g>
        </svg>
        <figcaption>AC là đường chéo chung của hai hình bình hành. Việc DF đi qua O là kết luận phải chứng minh, không phải giả thiết.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Từ ý b, O là trung điểm AC. Muốn chứng minh O thuộc DF, thử chứng minh tứ giác có hai đường chéo AC và DF là hình bình hành.</p></div>
      <ol>
        <li><strong>Tìm độ dài còn thiếu trên đáy.</strong> Trong tam giác ADE, \(\angle ADE=60^\circ\). Do \(EA\parallel CB\) và hai tia ED, CD cùng hướng, \(\angle AED=\angle BCD=60^\circ\). Góc DAE cũng bằng \(60^\circ\), nên tam giác ADE đều và \(DE=AE\).</li>
        <li><strong>So sánh hai cạnh đối.</strong> Từ \(BF=BC=AE=DE\) và \(AB=EC\), suy ra \(AF=AB+BF=EC+DE=DC\). Vì \(AF\parallel DC\), tứ giác AFCD là hình bình hành: có một cặp cạnh đối vừa song song vừa bằng nhau.</li>
        <li><strong>Dùng tính duy nhất của trung điểm.</strong> Trong ABCE, hai đường chéo AC và BE cắt nhau tại O, nên O là trung điểm AC. Trong AFCD, đường chéo DF cũng đi qua trung điểm AC. Vậy <strong>O, D, F thẳng hàng</strong>.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 5 · Biến điều kiện thành tổng các bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chưa cần đụng đến các số mũ 2025 và 2026. Hãy tìm x, y trước. Hạng tử chứa xy gợi ý dùng \((x-y)^2\); các hạng tử bậc nhất còn lại gợi ý \((x-1)^2\) và \((y-1)^2\).</p></div>
      <p>Chuyển vế: \(x^2+y^2-xy-x-y+1=0\). Nhân hai vế với 2 để có hạng tử \(-2xy\). Có thể nhóm như sau:</p>
      \[\begin{aligned}
      &2x^2+2y^2-2xy-2x-2y+2\\
      &=(x^2-2x+1)+(y^2-2y+1)\\
      &\quad +(x^2-2xy+y^2)\\
      &=(x-1)^2+(y-1)^2\\
      &\quad +(x-y)^2=0.
      \end{aligned}\]
      <p>Mỗi bình phương đều không âm. Tổng bằng 0 chỉ khi cả ba đều bằng 0, nên \(x=y=1\). Thay lại vào giả thiết, hai vế đều bằng 2. Khi đó:</p>
      \[\begin{aligned}A&=(-1)^{2025}+1^{2026}\\&=-1+1=\boxed{0}.\end{aligned}\]
      <p>Chú ý 2025 là số lẻ nên lũy thừa của \(-1\) vẫn âm.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm hệ số của \(x^2\) trong khai triển \((2x+4)^3\).</li>
        <li>Nếu chu vi hình bình hành ABCD là 48 cm và chu vi tam giác ACD là 33 cm, AC dài bao nhiêu?</li>
        <li>Tìm x và y biết \(x^2+y^2=2x+2y+xy-4\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hạng tử chứa \(x^2\) là \(3(2x)^2\cdot4=48x^2\). Hệ số cần tìm là 48.</li>
          <li>\(AD+DC=48:2=24\) cm. Vậy \(AC=33-24=9\) cm.</li>
          <li>Chuyển vế rồi nhân 2, được \((x-2)^2+(y-2)^2+(x-y)^2=0\). Mỗi bình phương phải bằng 0, nên \(x=y=2\).</li>
        </ol>
      </details>
    </section>
  `;
}
