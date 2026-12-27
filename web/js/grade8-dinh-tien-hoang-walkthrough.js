// THCS Đinh Tiên Hoàng (Hoa Lư, Ninh Bình) · Giữa kỳ I Toán 8 · 2026–2027.
function g8DinhTienHoangWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đinh Tiên Hoàng</h2>
    <p>Làm đề trước rồi đối chiếu. Ở bài tính, kiểm tra hệ số và số mũ riêng; ở bài hình, gọi tên đúng cặp cạnh đối và hai đường chéo của từng tứ giác. Bài 2(d) và Bài 3(a) có lỗi trong hướng dẫn chấm; lời giải dưới đây theo đề gốc.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4: Nhìn đúng phần biến và hình vẽ</h3>
      <ol>
        <li><strong>A.</strong> \(\frac{x^3y^2}{7}=\frac17x^3y^2\) là đơn thức vì mẫu là hằng số. B khai triển thành \(3x^2y^2-x^3y^2\); C có biến trong căn, còn D có biến ở mẫu.</li>
        <li><strong>C.</strong> \(3x^2-5xy+y^2\) là tổng các đơn thức. A và B đều chứa phép chia cho lũy thừa của y mà không rút gọn hết; D có \(\sqrt{x}\), không phải đơn thức.</li>
        <li><strong>D.</strong> \((x-3)^2=x^2-2\cdot x\cdot3+3^2=x^2-6x+9\). Không bỏ hạng tử giữa và không nhầm với hiệu hai bình phương.</li>
        <li><strong>A.</strong> ABCD lõm tại D. Chẳng hạn đường thẳng chứa cạnh AD để B và C ở hai phía khác nhau, nên ABCD không lồi. Ba tứ giác còn lại đều lồi.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8: Dùng dấu hiệu đủ để kết luận</h3>
      <ol start="5">
        <li><strong>C.</strong> Vì \(4y^2=(2y)^2\), ta có \(x^2-4y^2=(x+2y)(x-2y)\). Nếu dùng \(4y\) trong hai ngoặc, bình phương của nó sẽ là \(16y^2\).</li>
        <li><strong>B.</strong> Theo định nghĩa bình phương, \((x+y)^2=(x+y)(x+y)\). Khai triển thì hạng tử giữa phải là \(2xy\) đối với tổng và \(-2xy\) đối với hiệu, nên C và D sai. Ở A, lập phương của hiệu có \(-3x^2y+3xy^2\), không phải \(+3x^2y-3xy^2\).</li>
        <li><strong>C.</strong> Cùng một cặp cạnh đối AB và CD vừa song song vừa bằng nhau thì ABCD là hình bình hành. Chỉ biết một cặp song song như A hoặc D chưa đủ. Phương án B cũng chưa đủ: hình thang cân có đáy AD và BC khác nhau có hai cạnh bên \(AB=CD\) và hai đường chéo \(AC=BD\), nhưng không là hình bình hành.</li>
        <li><strong>A.</strong> \(\angle D=360^\circ-(120^\circ+72^\circ+56^\circ)=112^\circ\). Kiểm tra: \(120+72+56+112=360\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Tách hệ số, phần biến và bậc</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Bậc là tổng số mũ của <em>các biến</em>, không tính tử hay mẫu của hệ số. Khi thay số âm, luôn đặt số âm trong ngoặc trước khi lũy thừa.</p></div>
      <p><strong>a)</strong> Đơn thức \(M=-\frac16x^3y^4\) có hệ số \(-\frac16\), phần biến \(x^3y^4\) và <strong>bậc \(3+4=7\)</strong>.</p>
      <p><strong>b)</strong> \((-3)^3=-27\) vì số mũ lẻ; \((-2)^4=16\) vì số mũ chẵn. Do đó:</p>
      \[\begin{aligned}M&=-\frac16(-3)^3(-2)^4\\&=-\frac16(-27)\cdot16\\&=\boxed{72}.\end{aligned}\]
      <p>Kiểm tra dấu: hệ số và lũy thừa của x đều âm, còn lũy thừa của y dương, nên kết quả phải dương.</p>
    </section>

    <section>
      <h3>Bài 2 · Tách từng phép nhân và phép chia trước khi cộng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Phân phối vào tất cả hạng tử khi nhân; chia từng hạng tử nếu chia cho đơn thức. Ở ý b và c, phép chia có nghĩa khi \(xy\ne0\).</p></div>
      <h4>a) Nhân đơn thức với ba hạng tử</h4>
      <p>Nhân \(3x^2y\) lần lượt với \(x^2\), \(-3y\) và \(2xy^2\). Cộng số mũ của cùng một biến cho mỗi tích, được <strong>\(3x^4y-9x^2y^2+6x^3y^3\)</strong>.</p>
      <h4>b) Tính riêng tích và thương</h4>
      <p>Tích \((x+y)(2x-y)=2x^2+xy-y^2\); thương \((xy^4-x^3y^2):xy^2=y^2-x^2\). Khi cộng, \(-y^2\) và \(+y^2\) triệt tiêu; kết quả là <strong>\(x^2+xy\)</strong>. Thử \(x=y=1\): tích bằng 2 và thương bằng 0, đúng với dạng thu gọn.</p>
      <h4>c) Hạng tử thiếu z thì không tự thêm z</h4>
      \[\begin{aligned}
      4x^3yz^2:2xy&=2x^2z^2,\\
      -6xy^3:2xy&=-3y^2,\\
      9x^2y^4z^3:2xy&=\frac92xy^3z^3.
      \end{aligned}\]
      <p>Thương là <strong>\(2x^2z^2-3y^2+\frac92xy^3z^3\)</strong>. Vì số chia không chứa z nên số mũ của z không thay đổi.</p>
      <h4>d) Gộp hai hạng tử cùng bậc</h4>
      <p>\((x-2)^2=x^2-4x+4\) và \(2x(x-6)=2x^2-12x\). Cộng lại được <strong>\(3x^2-16x+4\)</strong>.</p>
      <p><strong>Đối chiếu bản chấm:</strong> Dòng cuối in \(3x^3\), nhưng \(x^2+2x^2=3x^2\); cộng hạng tử đồng dạng không nâng bậc. Thử \(x=2\): đề gốc cho \(0+4(-4)=-16\), đúng với \(3\cdot4-32+4=-16\).</p>
    </section>

    <section>
      <h3>Bài 3 · Phân biệt đơn giá với số lượng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết riêng số tiền mua vở và mua bút. Giữ đơn vị nghìn đồng cho cả hai, rồi mới lấy số tiền có sẵn trừ số tiền đã trả.</p></div>
      <p><strong>a)</strong> Vở giá 15 nghìn đồng mỗi quyển, nên x quyển giá \(15x\) nghìn đồng. Bút giá 5 nghìn đồng mỗi chiếc, nên y chiếc giá \(5y\) nghìn đồng. Tổng tiền là <strong>\(15x+5y\) nghìn đồng</strong>.</p>
      <p><strong>b)</strong> An mua 10 quyển vở hết 150 nghìn và 12 chiếc bút hết 60 nghìn. Trả tổng cộng \(150+60=210\) nghìn đồng, còn <strong>\(300-210=90\) nghìn đồng</strong>. Kiểm tra: \(210+90=300\).</p>
      <p><strong>Đối chiếu bản chấm:</strong> Ý a in \(15x+12y\), nhưng 12 là <em>số bút mua</em> trong ý b, không phải giá một chiếc. Phép tính \(12\cdot5\) ở ý b dùng đúng đơn giá.</p>
    </section>

    <section>
      <h3>Bài 4(a–b) · Nhận ra hình bình hành và tam giác đều</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 270 150" role="img" aria-label="Hình thang cân ABCD, góc ADC là 60 độ. E nằm trên đáy DC; đoạn AE song song với BC, tạo tam giác ADE tô màu.">
          <path d="M26 122.6 76 36 126 122.6Z" fill="#d5eee5"/>
          <path d="M26 122.6 76 36H196L246 122.6Z" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M76 36 126 122.6" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M48 122.6A22 22 0 0 0 37 103.55" fill="none" stroke="#9b451c" stroke-width="1.4"/>
          <g fill="#183541" font-size="14"><text x="70" y="27">A</text><text x="191" y="27">B</text><text x="252" y="127">C</text><text x="13" y="138">D</text><text x="122" y="141">E</text><text x="47" y="114" fill="#9b451c">60°</text></g>
          <g fill="#183541"><circle cx="26" cy="122.6" r="2.3"/><circle cx="76" cy="36" r="2.3"/><circle cx="126" cy="122.6" r="2.3"/><circle cx="196" cy="36" r="2.3"/><circle cx="246" cy="122.6" r="2.3"/></g>
        </svg>
        <figcaption>Đoạn AE được kẻ song song BC. Tô riêng tam giác ADE để nhìn hai góc ở đáy DE.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tìm hai góc ở đáy CD trước. Sau đó dùng các đường song song để đưa góc ở C về E.</p></div>
      <p><strong>a)</strong> Hình thang cân có \(\angle BCD=\angle ADC=60^\circ\). Vì \(AB\parallel CD\), hai góc A và D kề cạnh AD bù nhau nên \(\angle A=120^\circ\). Góc B kề cùng đáy AB với góc A nên cũng là \(120^\circ\).</p>
      <p><strong>b)</strong> Do \(E\in CD\) nên \(AB\parallel CE\). Theo cách kẻ, \(AE\parallel BC\). Hai cặp cạnh đối song song cho <strong>ABCE là hình bình hành</strong>.</p>
      <p>Trong tam giác ADE, \(\angle ADE=60^\circ\). Hai tia EA và CB cùng hướng, hai tia ED và CD cũng cùng hướng, nên \(\angle AED=\angle BCD=60^\circ\). Góc còn lại cũng là \(60^\circ\); tam giác ADE đều, suy ra <strong>\(AE=DE\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 4(c) · Tìm hình bình hành thứ hai có cùng đường chéo AC</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 321 150" role="img" aria-label="F nằm sau B trên đường thẳng AB. Hai đường chéo AC, DF của tứ giác AFCD đi qua O, cũng là giao điểm của AC và BE.">
          <path d="M76 36H296L246 122.6H26Z M76 36 126 122.6 M196 36 246 122.6" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M76 36 246 122.6 M26 122.6 296 36" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M196 36 126 122.6" fill="none" stroke="#9b451c" stroke-width="1.6" stroke-dasharray="5 3"/>
          <g fill="#183541" font-size="14"><text x="70" y="27">A</text><text x="191" y="27">B</text><text x="252" y="127">C</text><text x="13" y="138">D</text><text x="122" y="141">E</text><text x="292" y="27">F</text><text x="163" y="98">O</text></g>
          <g fill="#183541"><circle cx="26" cy="122.6" r="2.3"/><circle cx="76" cy="36" r="2.3"/><circle cx="126" cy="122.6" r="2.3"/><circle cx="161" cy="79.3" r="2.8"/><circle cx="196" cy="36" r="2.3"/><circle cx="246" cy="122.6" r="2.3"/><circle cx="296" cy="36" r="2.3"/></g>
        </svg>
        <figcaption>AC và BE xác định O. Muốn biết DF có đi qua O không, hãy chứng minh DF cũng đi qua trung điểm AC.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> O đã là trung điểm AC do ABCE là hình bình hành. Hãy tìm dấu hiệu để AFCD cũng là hình bình hành.</p></div>
      <ol>
        <li>Trong ABCE, \(AB=EC\) và \(BC=AE\). Theo đề \(BF=BC\); từ ý b có \(AE=DE\). Vậy \(BF=DE\).</li>
        <li>Vì B nằm giữa A và F, \(AF=AB+BF=EC+DE=DC\). Mặt khác \(AF\parallel DC\). Một cặp cạnh đối vừa song song vừa bằng nhau cho <strong>AFCD là hình bình hành</strong>.</li>
        <li>Đường chéo DF của AFCD đi qua trung điểm AC. Trong ABCE, giao điểm O của AC và BE cũng là trung điểm AC. Trung điểm là duy nhất, nên <strong>O, D, F thẳng hàng</strong>.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 5 · Dùng tổng các bình phương để tìm a, b, c</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chưa cần tính lũy thừa 2026. Trung bình của a, b, c là \(6:3=2\); thử cộng ba bình phương khoảng cách đến 2.</p></div>
      \[\begin{aligned}
      &(a-2)^2+(b-2)^2+(c-2)^2\\
      &=a^2+b^2+c^2\\
      &\quad-4(a+b+c)+12\\
      &=12-4\cdot6+12=0.
      \end{aligned}\]
      <p>Mỗi bình phương không âm, nên cả ba phải bằng 0. Suy ra \(a=b=c=2\). Kiểm tra: tổng bằng 6 và tổng bình phương bằng \(4+4+4=12\).</p>
      \[\begin{aligned}C&=(-1)^{2026}+1^{2026}+(-1)^{2026}\\&=1+1+1=\boxed{3}.\end{aligned}\]
      <p>Vì 2026 chẵn, cả hai lũy thừa có cơ số \(-1\) đều bằng 1.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((x-3)^2+2x(x-1)\).</li>
        <li>Giữ đơn giá ở Bài 3. Nếu An có 250 nghìn đồng và mua 8 quyển vở, 14 chiếc bút, An còn bao nhiêu?</li>
        <li>Cho \(a+b+c=9\) và \(a^2+b^2+c^2=27\). Tìm a, b, c.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(x^2-6x+9+2x^2-2x=3x^2-8x+9\).</li>
          <li>Tiền đã trả là \(15\cdot8+5\cdot14=190\) nghìn đồng. Còn \(250-190=60\) nghìn đồng.</li>
          <li>\((a-3)^2+(b-3)^2+(c-3)^2=27-6\cdot9+27=0\), nên \(a=b=c=3\).</li>
        </ol>
      </details>
    </section>
  `;
}
