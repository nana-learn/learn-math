// THCS Đồi Ngô (Lục Nam, Bắc Ninh) · Giữa kỳ I Toán 8 · 2026–2027.
function g8DoiNgoWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đồi Ngô</h2>
    <p>Làm đề trước rồi đối chiếu. Ở phần hình, hãy phân biệt điều kiện cần với điều kiện đủ. Ở Bài 4, tìm được một cận dưới chưa đủ: còn phải chỉ ra bộ giá trị làm biểu thức đạt đúng cận đó.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–5: Đọc hệ số, số mũ và dấu</h3>
      <ol>
        <li><strong>D.</strong> \(4a^2\cdot5b=20a^2b\) là tích của một số với các biến có số mũ nguyên không âm. Ba lựa chọn còn lại có nhiều hạng tử không đồng dạng.</li>
        <li><strong>B.</strong> Hệ số của \(-3x^2y^3\) là \(-3\), gồm cả dấu trừ. Bậc là \(2+3=5\), không phải số mũ riêng của x hoặc y.</li>
        <li><strong>A.</strong> Lấy \(6x^2+10xy-y^2\) trừ \(5x^2+2xy\), được \(M=x^2+8xy-y^2\). Cộng lại với \(5x^2+2xy\) thu được đúng vế phải đề cho.</li>
        <li><strong>D.</strong> Các hạng tử có bậc lần lượt là \(4+1=5\), \(2+2=4\), 3 và 0. Không có hạng tử đồng dạng triệt tiêu; bậc cao nhất là 5.</li>
        <li><strong>D.</strong> Thay \(x=2\), \(y=-1\) vào \(x^2y-3xy^2+4\): \(4(-1)-3\cdot2\cdot1+4=-6\). Chỉ y trong hạng tử thứ hai được bình phương.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 6–10: Phân phối và chia từng hạng tử</h3>
      <ol start="6">
        <li><strong>B.</strong> \(3xy(2x^2-y)=3xy\cdot2x^2-3xy\cdot y=6x^3y-3xy^2\).</li>
        <li><strong>C.</strong> \((x+2)(x-3)=x^2-3x+2x-6=x^2-x-6\). Kiểm tra tại \(x=0\), tích bằng \(-6\).</li>
        <li><strong>D.</strong> Số bị chia phải có x và có ít nhất \(y^2\). Chỉ \(2x^3y^2\) thỏa; thương là \(\frac23x^2\). Hệ số của thương không bắt buộc là số nguyên.</li>
        <li><strong>B.</strong> Chia từng hạng tử cho \(4x^2y^2\) lần lượt được \(3x\), \(-2y\) và 1. Hạng tử cuối bằng đúng số chia nên thương của nó bằng 1, không bị bỏ đi.</li>
        <li><strong>A.</strong> Chỉ tìm tích tạo ra \(x^2\): \(2x^2(-2)=-4x^2\) và \((-3x)x=-3x^2\). Cộng hệ số: \(-4-3=-7\). Không cần khai triển hết.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 11–15: Nhìn dấu đã in và góc kề đáy</h3>
      <ol start="11">
        <li><strong>A.</strong> Hạng tử giữa của \((3x-7y)^2\) là \(-2(3x)(7y)=-42xy\). Đề đã có dấu trừ trước ô trống, nên điền \(42xy\).</li>
        <li><strong>D.</strong> \((x+2)^3=x^3+6x^2+12x+8\), còn \(x(x^2+6x)=x^3+6x^2\). Trừ hai biểu thức chỉ còn \(12x+8\). Giải \(12x+8=20\) được \(x=1\); thử vào đề gốc: \(27-7=20\).</li>
        <li><strong>B.</strong> Tổng bốn góc của tứ giác là \(360^\circ\), nên góc D bằng \(360^\circ-70^\circ-110^\circ-95^\circ=85^\circ\).</li>
        <li><strong>B.</strong> Hai góc kề <em>cùng một đáy</em> bằng nhau là dấu hiệu hình thang cân. Với cách hiểu hình thang có ít nhất một cặp cạnh đối song song, C không đủ: một hình bình hành xiên có hai cạnh bên bằng nhau nhưng hai góc kề đáy khác nhau.</li>
        <li><strong>C.</strong> Hình thang cân cho \(\angle B=\angle A=125^\circ\). Vì \(AB\parallel CD\), hai góc B, C là góc trong cùng phía theo cạnh BC, nên \(\angle C=180^\circ-125^\circ=55^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 16–20: Phân biệt các tính chất của đường chéo</h3>
      <ol start="16">
        <li><strong>A.</strong> Đề hỏi câu <em>sai</em>. Hình thang có hai đường chéo bằng nhau là hình thang cân; nếu hai đáy khác nhau thì nó không phải hình bình hành. B cho hai cặp cạnh đối song song; C và D là hai dấu hiệu đúng của hình bình hành.</li>
        <li><strong>C.</strong> Hình bình hành có một góc vuông thì hai góc kề bù với nó, góc đối bằng nó. Cả bốn góc đều vuông nên đó là hình chữ nhật. A và B là các dấu hiệu nhận biết hình thoi, không đủ để kết luận hình chữ nhật.</li>
        <li><strong>C.</strong> Hai đường chéo hình chữ nhật bằng nhau nên \(BD=AC=10\) cm. O là trung điểm BD, do đó \(OB=BD/2=5\) cm. OB là nửa đường chéo, không phải cạnh của hình chữ nhật.</li>
        <li><strong>A.</strong> Hình vuông vừa là hình chữ nhật nên \(AC=BD\), vừa là hình thoi nên \(AC\perp BD\).</li>
        <li><strong>C.</strong> Hai góc kề của hình thoi bù nhau nên \(\angle ABC=180^\circ-80^\circ=100^\circ\). Đường chéo BD là phân giác góc ABC, nên \(\angle ABD=100^\circ/2=50^\circ\). Không chia đôi góc A vì đỉnh của góc cần tìm là B.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Thu gọn từng nhóm trước khi tìm bậc</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Xếp các hạng tử đồng dạng cạnh nhau. Với biểu thức có tích trừ thương, tính hai phần riêng rồi mới bỏ ngoặc của thương.</p></div>
      <p><strong>a)</strong> \(5xy^3+2xy^3=7xy^3\), còn \(-3x^2y+4x^2y=x^2y\). Vậy \(B=7xy^3+x^2y-8\). Các hạng tử có bậc 4, 3 và 0, nên <strong>B có bậc 4</strong>.</p>
      <p><strong>b)</strong> Đổi dấu cả ba hạng tử trong ngoặc thứ hai. Đặc biệt, trừ \(-4\) thành cộng 4:</p>
      <p>Hệ số của \(x^2y\) là \(6-2=4\), của \(xy\) là \(-2-1=-3\), số tự do là \(3+4=7\). Vậy hiệu là \(4x^2y-3xy+7\).</p>
      <p><strong>c)</strong> Với \(xy\ne0\), tách A thành một tích trừ một thương. Tính tích trước:</p>
      \[\begin{aligned}
      &(3x-y)(x+2y)\\
      &=3x^2+6xy-xy-2y^2\\
      &=3x^2+5xy-2y^2.
      \end{aligned}\]
      <p>Chia riêng từng hạng tử của đa thức trong ngoặc sau:</p>
      \[\begin{aligned}
      10x^3y:(5xy)&=2x^2,\\
      -15x^2y^2:(5xy)&=-3xy.
      \end{aligned}\]
      <p>Trừ thương: \(A=3x^2+5xy-2y^2-(2x^2-3xy)=\boxed{x^2+8xy-2y^2}\). Thử \(x=y=1\): đề gốc cho \(6-(-1)=7\), kết quả cũng bằng \(1+8-2=7\).</p>
    </section>

    <section>
      <h3>Bài 2 · Diện tích còn lại là hiệu hai diện tích</h3>
      <p><strong>a)</strong> Bình phương của một hiệu có hạng tử giữa bằng \(-2\) lần tích hai biểu thức. Do đó \((2x-3)^2=(2x)^2-2(2x)\cdot3+3^2=\boxed{4x^2-12x+9}\).</p>
      <figure class="exam-diagram">
        <svg viewBox="0 0 319 157" role="img" aria-label="Vườn hình chữ nhật dài 3x cộng 2 mét và rộng 2x cộng 1 mét; ao hình vuông cạnh x mét nằm trong vườn.">
          <path d="M34 34H238V132H34Z" fill="#d5eee5" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M76 58H128V110H76Z" fill="#dceff5" stroke="#31637a" stroke-width="1.5"/>
          <g fill="#183541" font-size="13" text-anchor="middle"><text x="136" y="23">(3x + 2) m</text><text x="276" y="88">(2x + 1) m</text><text x="102" y="81">Ao</text><text x="102" y="98">x m</text><text x="177" y="90">Đất còn lại</text></g>
        </svg>
        <figcaption>Đề cho kích thước hai hình, không cần biết vị trí chính xác của ao. Hình không theo tỉ lệ.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở ý b?</strong> Tính diện tích cả vườn bằng tích hai kích thước, rồi trừ diện tích ao vuông \(x^2\). Chỉ thay \(x=5\) sau khi đã viết đa thức theo x.</p></div>
      \[\begin{aligned}
      S&=(3x+2)(2x+1)-x^2\\
       &=6x^2+3x+4x+2-x^2\\
       &=5x^2+7x+2\quad(\text{m}^2).
      \end{aligned}\]
      <p>Tại \(x=5\), \(S=125+35+2=\boxed{162\text{ m}^2}\). Kiểm tra bằng kích thước thật: vườn \(17\times11\) m, ao \(5\times5\) m, nên còn \(187-25=162\) m².</p>
    </section>

    <section>
      <h3>Bài 3 · Hình chữ nhật trở thành hình vuông khi nào?</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 228 158" role="img" aria-label="Tam giác ABC vuông tại A, H là chân đường cao trên BC, D thuộc AB và E thuộc AC. Hình chữ nhật ADHE được tô màu.">
          <path d="M52 61.88H103.84V131H52Z" fill="#d5eee5"/>
          <path d="M52 23V131H196Z" fill="none" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M52 61.88H103.84V131" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M52 131 103.84 61.88" fill="none" stroke="#9b451c" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M52 122H61V131 M52 69.88H60V61.88 M95.84 131V123H103.84 M99.04 68.28 105.44 73.08 110.24 66.68" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="38" y="146">A</text><text x="40" y="21">B</text><text x="201" y="136">C</text><text x="36" y="67">D</text><text x="101" y="148">E</text><text x="107" y="55">H</text></g>
          <g fill="#183541"><circle cx="52" cy="131" r="2.3"/><circle cx="52" cy="23" r="2.3"/><circle cx="196" cy="131" r="2.3"/><circle cx="52" cy="61.88" r="2.3"/><circle cx="103.84" cy="131" r="2.3"/><circle cx="103.84" cy="61.88" r="2.3"/></g>
        </svg>
        <figcaption>Vẽ tam giác vuông, hạ AH xuống BC, rồi từ H hạ HD xuống AB và HE xuống AC.</figcaption>
      </figure>
      <h4>a) Ghi giả thiết và kết luận</h4>
      <p><strong>Giả thiết:</strong> ABC vuông tại A; \(H\in BC\), \(AH\perp BC\); \(D\in AB\), \(HD\perp AB\); \(E\in AC\), \(HE\perp AC\).</p>
      <p><strong>Kết luận:</strong> (b) ADHE là hình chữ nhật; (c) tìm điều kiện để ADHE là hình vuông.</p>
      <h4>b) Chỉ ra ba góc vuông</h4>
      <p>\(\angle DAE=90^\circ\) vì ABC vuông tại A. \(\angle ADH=90^\circ\) và \(\angle HEA=90^\circ\) theo cách kẻ. Tứ giác có ba góc vuông là hình chữ nhật, nên <strong>ADHE là hình chữ nhật</strong>.</p>
      <h4>c) Chứng minh cả hai chiều</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> AH là đường chéo của hình chữ nhật. Nếu nó là đường chéo của hình vuông thì nó chia đôi góc vuông tại A. Dùng góc \(45^\circ\) để chuyển qua lại giữa hai hình.</p></div>
      <ol>
        <li><strong>Điều kiện cần.</strong> Nếu ADHE là hình vuông thì AH phân giác góc DAE, nên \(\angle BAH=45^\circ\). Trong tam giác ABH vuông tại H, \(\angle ABH=45^\circ\). Tia BH trùng tia BC nên \(\angle ABC=45^\circ\). Tam giác ABC vuông tại A, vậy cũng có góc C bằng \(45^\circ\), tức \(AB=AC\).</li>
        <li><strong>Điều kiện đủ.</strong> Nếu \(AB=AC\) thì ABC vuông cân tại A và \(\angle ABC=45^\circ\). Tam giác ABH vuông tại H suy ra \(\angle BAH=45^\circ\). Do đó tam giác ADH vuông tại D có \(\angle DAH=45^\circ\), nên \(AD=DH\). Hình chữ nhật ADHE có hai cạnh kề bằng nhau, vậy là hình vuông.</li>
      </ol>
      <p>Kết luận: <strong>ADHE là hình vuông khi và chỉ khi ABC vuông cân tại A</strong>. Bản chấm nêu chiều cần; chiều đủ ở trên xác nhận điều kiện này cũng thực sự tạo ra hình vuông.</p>
    </section>

    <section>
      <h3>Bài 4 · Tìm cận dưới rồi kiểm tra khi nào đạt được</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hạng tử \(-4xy\) gợi ý \((x-2y)^2\). Lấy bình phương đó ra trước, rồi làm tương tự với \(-4yz\) và \(-4z\).</p></div>
      <ol>
        <li>Tách \(x^2-4xy+4y^2=(x-2y)^2\). Phần còn lại là \(y^2+5z^2-4yz-4z+12\).</li>
        <li>Tách \(y^2-4yz+4z^2=(y-2z)^2\). Còn \(z^2-4z+12=(z-2)^2+8\), vì \(12=4+8\).</li>
      </ol>
      \[\begin{aligned}B&=(x-2y)^2+(y-2z)^2\\&\quad +(z-2)^2+8\\&\ge8.\end{aligned}\]
      <p>Muốn đạt 8, cả ba bình phương phải bằng 0. Tìm theo thứ tự từ cuối: \(z=2\), \(y=2z=4\), \(x=2y=8\). Bộ \((8,4,2)\) làm cả ba bình phương bằng 0. Vậy <strong>giá trị nhỏ nhất của B là 8</strong>, không chỉ là một cận dưới.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm hệ số của \(x^2\) trong tích \((3x^2+2x-1)(x-4)\).</li>
        <li>Giữ mảnh vườn và ao ở Bài 2. Nếu \(x=3\) m, phần đất còn lại có diện tích bao nhiêu?</li>
        <li>Ở Bài 4, nếu thay hằng số \(+12\) bằng \(+15\) và giữ nguyên các hạng tử khác, giá trị nhỏ nhất mới là bao nhiêu và đạt ở đâu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hai tích tạo \(x^2\) có hệ số \(3(-4)\) và 2. Cộng được \(-12+2=-10\).</li>
          <li>Vườn dài 11 m, rộng 7 m, ao có diện tích 9 m². Phần đất còn lại là \(77-9=68\) m².</li>
          <li>Biểu thức tăng đúng 3 với mọi x, y, z. Giá trị nhỏ nhất tăng từ 8 lên 11, vẫn đạt tại \((8,4,2)\).</li>
        </ol>
      </details>
    </section>
  `;
}
