// THCS Thiên Lộc (Hà Nội) · Giữa kỳ I Toán 8 · 2026–2027.
function g8ThienLocWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Thiên Lộc</h2>
    <p>Làm đề trước rồi đối chiếu. Ở Bài 4, hãy đánh dấu các trung điểm ngay trên hình: chúng giúp nhận ra đường trung tuyến, hình bình hành và cuối cùng là đường thẳng đi qua T, O, C.</p>

    <section>
      <h3>Bài 1 · Thu gọn trước khi tìm đa thức còn thiếu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong một tích, nhân các hệ số và cộng số mũ của từng biến. Trong một tổng, chỉ gộp các hạng tử có cùng phần biến.</p></div>
      <h4>1) Thu gọn đơn thức, tìm hệ số và bậc</h4>
      <p>Hai hệ số cho \(\tfrac35\cdot(-\tfrac13)=-\tfrac15\); phần biến là \(x^{1+2}y^{2+2}z=x^3y^4z\).</p>
      \[\tfrac35xy^2z\cdot(-\tfrac13x^2y^2)=-\tfrac15x^3y^4z.\]
      <p>Hệ số là <strong>\(-\frac15\)</strong>. Bậc là <strong>\(3+4+1=8\)</strong>; đừng quên z có số mũ 1.</p>
      <h4>2a) Thu gọn A</h4>
      <p>Hai hạng tử \(x^2y^4\) và \(-x^2y^4\) triệt tiêu; \(5xy-3xy=2xy\). Vậy <strong>\(A=-x^2y^2+2xy+6\)</strong>.</p>
      <h4>2b) Lấy tổng trừ A</h4>
      \[\begin{aligned}
      B&=(x^2y^2-xy+5x)-A\\
       &=x^2y^2-xy+5x\\
       &\quad+x^2y^2-2xy-6\\
       &=\boxed{2x^2y^2-3xy+5x-6}.
      \end{aligned}\]
      <p>Kiểm tra bằng cách cộng lại: hệ số của \(x^2y^2\) là \(-1+2=1\), hệ số của xy là \(2-3=-1\) và hai hằng số triệt tiêu. Còn lại đúng \(x^2y^2-xy+5x\).</p>
    </section>

    <section>
      <h3>Bài 2 · Chia từng hạng tử và nhận ra hằng đẳng thức</h3>
      <h4>1a) Chia đa thức cho đơn thức</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chia riêng từng hạng tử cho \(2xy^2\). Với mỗi biến, lấy số mũ ở hạng tử bị chia trừ số mũ ở đơn thức chia.</p></div>
      \[\begin{aligned}
      4x^5y^4:(2xy^2)&=2x^4y^2,\\
      -6x^3y^3:(2xy^2)&=-3x^2y,\\
      10x^2y^2:(2xy^2)&=5x.
      \end{aligned}\]
      <p>Thương là <strong>\(2x^4y^2-3x^2y+5x\)</strong>. Nhân thương với \(2xy^2\) sẽ thu lại đúng đa thức ban đầu. Nếu thay số vào phép chia, cần \(x\ne0\) và \(y\ne0\) để số chia khác 0.</p>
      <h4>1b) Chứng minh P không đổi</h4>
      <p>Ngoặc thứ nhất là \(x+3y\); ngoặc thứ hai có dạng \(a^2-ab+b^2\) với \(a=x\), \(b=3y\). Theo hằng đẳng thức tổng hai lập phương:</p>
      \[\begin{aligned}&(x+3y)(x^2-3xy+9y^2)\\&=x^3+(3y)^3\\&=x^3+27y^3.\end{aligned}\]
      <p>Khi trừ \(x^3+27y^3-12\), hai lập phương triệt tiêu và \(-(-12)=12\). Vậy <strong>\(P=12\)</strong> với mọi x, y. Thử \(x=y=0\) cho cùng kết quả; chính hằng đẳng thức giải thích vì sao kết quả đúng với mọi cặp x, y.</p>
      <h4>2a) Khai triển tích, rồi khử hai hạng tử \(x^2\)</h4>
      \[(x-1)(x+3)-x^2=2x-3.\]
      <p>Từ \(2x-3=5\) suy ra \(2x=8\), nên <strong>\(x=4\)</strong>. Thử vào đề: \(3\cdot7-16=5\).</p>
      <h4>2b) Đổi dấu cả tích thứ hai</h4>
      <p>Khai triển được \((x-4)^2=x^2-8x+16\) và \(x(x+6)=x^2+6x\). Khi trừ, cả \(x^2\) và \(6x\) ở tích thứ hai đều đổi dấu:</p>
      \[\begin{aligned}&x^2-8x+16-x^2-6x\\&=(-8-6)x+16\\&=-14x+16.\end{aligned}\]
      <p>Từ \(-14x+16=2\) suy ra \(-14x=-14\), nên <strong>\(x=1\)</strong>. Thử vào đề: \((-3)^2-1\cdot7=2\).</p>
    </section>

    <section>
      <h3>Bài 3 · Tính kích thước mới trước khi tính diện tích</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề cho chiều dài giảm tổng cộng 5 m và chiều rộng giảm tổng cộng 3 m. Bớt đúng một lần ở mỗi kích thước, không lấy diện tích cũ trừ \(5\cdot3\).</p></div>
      <p><strong>a)</strong> Chiều dài mới là \(x-5\) m, chiều rộng mới là \(y-3\) m. Cả hai đều dương vì \(x>5\), \(y>3\). Vậy <strong>\(S=(x-5)(y-3)\)</strong> (m²).</p>
      <p><strong>b)</strong> Với \(x=25\), \(y=16\), mảnh đất mới dài \(25-5=20\) m và rộng \(16-3=13\) m. Diện tích là <strong>\(20\cdot13=260\) m²</strong>, nhỏ hơn diện tích cũ \(25\cdot16=400\) m².</p>
    </section>

    <section>
      <h3>Bài 4.1 · Từ trung tuyến suy ra cạnh huyền</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 245 161" role="img" aria-label="Tam giác MNQ vuông tại M. A là trung điểm cạnh huyền NQ. Trung tuyến MA dài 7 cm.">
          <path d="M56 44V134L200 44Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M56 44 128 89" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M56 53H65V44 M89 107 95 116 M161 62 167 71" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="45" y="36">M</text><text x="43" y="149">N</text><text x="204" y="42">Q</text><text x="132" y="106">A</text><text x="96" y="62">7 cm</text></g>
          <g fill="#183541"><circle cx="56" cy="44" r="2.3"/><circle cx="56" cy="134" r="2.3"/><circle cx="200" cy="44" r="2.3"/><circle cx="128" cy="89" r="2.3"/></g>
        </svg>
        <figcaption>Hai vạch trên NQ chỉ \(NA=AQ\). Đoạn dài 7 cm là MA, không phải một cạnh góc vuông.</figcaption>
      </figure>
      <p>Góc vuông ở M nên NQ là cạnh huyền. MA là trung tuyến ứng với cạnh huyền, vì vậy \(MA=\frac12NQ\). Suy ra <strong>\(NQ=2\cdot7=14\) cm</strong>. Kiểm tra: \(NA=AQ=7\) cm, đúng bằng MA.</p>
    </section>

    <section>
      <h3>Bài 4.2 · Dùng hai đường chéo để chứng minh thẳng hàng</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 272 174" role="img" aria-label="Tam giác ABC vuông tại A, I là trung điểm BC. AEIF là hình chữ nhật. T nằm phía đối diện I qua F. Hai đường chéo AI và TC của hình bình hành ATIC gặp nhau tại O.">
          <path d="M100 145H172V89H100Z" fill="#d5eee5"/>
          <path d="M100 33V145H244Z M172 89V145 M28 89H172" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M100 145 28 89" fill="none" stroke="#334d5b" stroke-width="1.4" stroke-dasharray="4 3"/>
          <path d="M100 89 172 145" fill="none" stroke="#526a75" stroke-width="1.3" stroke-dasharray="4 3"/>
          <path d="M100 145 172 89 M28 89 244 145" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M100 137H108V145 M100 97H108V89 M164 145V137H172 M64 85V93 M139 85V93" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="92" y="163">A</text><text x="95" y="25">B</text><text x="249" y="151">C</text><text x="167" y="162">E</text><text x="89" y="82">F</text><text x="178" y="87">I</text><text x="129" y="135">O</text><text x="15" y="86">T</text></g>
          <g fill="#183541"><circle cx="100" cy="145" r="2.3"/><circle cx="100" cy="33" r="2.3"/><circle cx="244" cy="145" r="2.3"/><circle cx="172" cy="145" r="2.3"/><circle cx="100" cy="89" r="2.3"/><circle cx="172" cy="89" r="2.3"/><circle cx="136" cy="117" r="2.6"/><circle cx="28" cy="89" r="2.3"/></g>
        </svg>
        <figcaption>Hình tô màu là AEIF. Hai đoạn màu xanh là AI và TC; ở ý c ta chứng minh chúng có chung trung điểm O.</figcaption>
      </figure>
      <h4>a) Chứng minh AEIF là hình chữ nhật</h4>
      <p>\(AB\perp AC\) nên \(\angle EAF=90^\circ\). Vì \(IE\perp AC\) và \(IF\perp AB\), hai góc \(\angle AEI\) và \(\angle AFI\) cũng vuông. <strong>AEIF là hình chữ nhật</strong> vì có ba góc vuông.</p>
      <h4>b) Chứng minh F là trung điểm rồi xét cặp cạnh đối</h4>
      <p>Dùng lại tính chất ở Bài 4.1: AI là trung tuyến ứng với cạnh huyền BC nên \(AI=BC/2=IB\). Tam giác IAB cân tại I; đường cao IF xuống đáy AB cũng là trung tuyến. Vậy <strong>F là trung điểm AB</strong>.</p>
      <details class="check"><summary>Cách khác: dùng đường song song qua trung điểm</summary>
        <p>IF và AC cùng vuông góc AB, nên \(IF\parallel AC\). Trong tam giác BAC, I là trung điểm BC. Đường qua I song song AC cắt BA tại trung điểm F. Cũng có thể viết \(BF/BA=BI/BC=1/2\).</p>
      </details>
      <p>Trong hình chữ nhật AEIF, \(IE\parallel AF\) và \(IE=AF\). Mà AF, BF cùng nằm trên AB và \(AF=BF\) do F là trung điểm. Suy ra \(IE\parallel BF\) và \(IE=BF\). Đó là một cặp cạnh đối vừa song song vừa bằng nhau, nên <strong>BIEF là hình bình hành</strong>.</p>
      <h4>c) Tìm một hình bình hành có TC làm đường chéo</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> O đã là trung điểm AI vì AI và EF là hai đường chéo của hình chữ nhật AEIF. Nếu chứng minh ATIC là hình bình hành thì TC cũng phải đi qua trung điểm ấy.</p></div>
      <ol>
        <li>AB và IT cắt nhau ở F. F là trung điểm AB theo ý b và là trung điểm IT theo giả thiết. Đó là hai đường chéo của AIBT, nên AIBT là hình bình hành.</li>
        <li>Từ AIBT suy ra \(AT\parallel IB\) và \(AT=IB\). Vì B, I, C thẳng hàng và \(IB=IC\), ta có \(AT\parallel IC\) và \(AT=IC\). Do đó ATIC là hình bình hành.</li>
        <li>Trong ATIC, hai đường chéo AI và TC cắt nhau tại trung điểm mỗi đường. Trung điểm AI là O, nên O cũng là trung điểm TC. Vậy <strong>T, O, C thẳng hàng</strong>.</li>
      </ol>
      <p>Kiểm tra cách gọi đường chéo: trong AIBT là AB và IT; trong ATIC là AI và TC. Đọc các đỉnh theo thứ tự quanh mỗi hình để không nhầm với cạnh.</p>
    </section>

    <section>
      <h3>Bài 5 · Tìm diện tích lớn nhất bằng một bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 60 m là chu vi của cả bốn cạnh, nên tổng hai cạnh kề chỉ bằng 30 m. Đưa diện tích về một hằng số trừ đi một bình phương để thấy rõ giá trị lớn nhất và khi nào đạt được.</p></div>
      <p><strong>a)</strong> Gọi cạnh kia là y (m). Từ \(2(x+y)=60\) suy ra \(y=30-x\). Với \(0&lt;x&lt;30\), hai cạnh đều dương và <strong>\(S=x(30-x)\)</strong> (m²).</p>
      <p><strong>b)</strong> Viết hai cạnh lần lượt là \(15+(x-15)\) và \(15-(x-15)\). Dùng hiệu hai bình phương:</p>
      \[\begin{aligned}S&=15^2-(x-15)^2\\&=225-(x-15)^2.\end{aligned}\]
      <p>Vì \((x-15)^2\ge0\), ta có \(S\le225\). Dấu bằng xảy ra đúng khi \(x=15\), thỏa điều kiện và cho \(y=15\). Vậy sân có kích thước <strong>15 m × 15 m</strong>, diện tích lớn nhất là <strong>225 m²</strong>.</p>
      <p>Kiểm tra: sân vuông dùng đủ \(4\cdot15=60\) m hàng rào. Nếu đổi sang 14 m × 16 m thì vẫn dùng đủ hàng rào, nhưng diện tích giảm còn 224 m².</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((x+2y)(x^2-2xy+4y^2)-(x^3+8y^3-5)\).</li>
        <li>Giữ hình Bài 4.2. Nếu \(AI=10\) cm, tính BC và AO.</li>
        <li>Đổi sang 48 m hàng rào. Sân hình chữ nhật có diện tích lớn nhất khi hai cạnh dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Tích bằng \(x^3+(2y)^3=x^3+8y^3\), nên hiệu bằng 5.</li>
          <li>AI là trung tuyến ứng với cạnh huyền, nên \(BC=2AI=20\) cm. O là trung điểm AI, nên \(AO=5\) cm.</li>
          <li>Nửa chu vi là 24 m. Khi đó \(S=x(24-x)=144-(x-12)^2\). Diện tích lớn nhất là 144 m², đạt được với hai cạnh cùng dài 12 m.</li>
        </ol>
      </details>
    </section>
  `;
}
