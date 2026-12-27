// THCS Trường Chinh · Đề giữa kỳ I Toán 8, mã B · 2026–2027.
function g8TruongChinhWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Trường Chinh · Mã B</h2>
    <p>Hãy làm đề trước rồi đối chiếu. Khi tính, phân biệt hai việc: nhân hoặc chia lũy thừa theo từng biến, và cộng các hạng tử có cùng phần biến. Khi chứng minh trung điểm, cần chỉ ra điểm đó nằm trên đoạn thẳng và chia đoạn thẳng thành hai phần bằng nhau.</p>

    <section>
      <h3>Câu 1 · Chọn quy tắc theo phép tính</h3>
      <h4>a) Nhân đơn thức: nhân hệ số, cộng số mũ cùng cơ số</h4>
      <p>Nhân \(7\) với \(-4\) được \(-28\); nhân \(x\) với \(x^2\) được \(x^3\), và nhân \(y^3\) với \(y\) được \(y^4\). Vậy <strong>\(N=-28x^3y^4\)</strong>. Kiểm tra: tổng bậc của hai đơn thức ban đầu là \(4+3=7\), đúng bằng \(3+4\) của kết quả.</p>
      <h4>b) Chia đa thức cho đơn thức: chia tất cả các hạng tử</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chia từng hạng tử cho \(8xy\) và giữ dấu trừ trước hạng tử thứ ba. Phép chia có nghĩa khi \(xy\ne0\).</p></div>
      <p>Ba thương lần lượt là:</p>
      \[\begin{aligned}
        24x^2y^2:8xy &=3xy,\\
        16x^2y:8xy &=2x,\\
        -32xy^2:8xy &=-4y.
      \end{aligned}\]
      <p>Kết quả là <strong>\(3xy+2x-4y\)</strong>. Có thể kiểm tra bằng cách nhân cả ba hạng tử với \(8xy\) để thu lại đa thức ban đầu.</p>
      <h4>c) Một tổng nhân với một hiệu</h4>
      <p>Hai ngoặc có cùng hai biểu thức \(3x\) và \(2y\), chỉ khác dấu ở giữa. Dùng hằng đẳng thức hiệu hai bình phương:</p>
      \[\begin{aligned}&(3x-2y)(3x+2y)\\&=(3x)^2-(2y)^2\\&=9x^2-4y^2.\end{aligned}\]
      <p>Nếu khai triển, hai tích chéo \(+6xy\) và \(-6xy\) triệt tiêu. Đó là lý do kết quả không còn hạng tử xy.</p>
    </section>

    <section>
      <h3>Câu 2 · Gộp hạng tử trước khi thay số</h3>
      <p><strong>a)</strong> Gộp \(2x^2y+3x^2y=5x^2y\) và \(-3xy+5xy=2xy\). Hai nhóm không gộp tiếp được vì số mũ của x khác nhau. Vậy <strong>\(P=5x^2y+2xy+7\)</strong>.</p>
      <p><strong>b)</strong> Thay \(x=-1\), \(y=2\); nhớ viết \((-1)^2\) có ngoặc. Hai hạng tử chứa biến có dấu khác nhau:</p>
      \[\begin{aligned}P&=5(-1)^2\cdot2+2(-1)\cdot2+7\\&=10-4+7=13.\end{aligned}\]
      <p>Đối chiếu với biểu thức ban đầu tại cùng giá trị: \(4+6+7+6-10=13\).</p>
    </section>

    <section>
      <h3>Câu 3 · Lập biểu thức diện tích rồi khai triển</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng. Cộng hai kích thước không cho diện tích; sau khi viết tích, nhân từng hạng tử ở ngoặc này với từng hạng tử ở ngoặc kia.</p></div>
      <figure class="exam-diagram">
        <svg viewBox="0 0 272 174" role="img" aria-label="Sơ đồ khai triển diện tích: chiều dài chia thành 2x và 5, chiều rộng chia thành x và y, tạo bốn ô diện tích 2x bình phương, 5x, 2xy và 5y.">
          <path d="M48 38H231V142H48Z" fill="#e1f1eb" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M159 38V142 M48 90H231" fill="none" stroke="#334d5b" stroke-width="1.4" stroke-dasharray="4 3"/>
          <g fill="#183541" font-size="14" text-anchor="middle"><text x="104" y="27">2x</text><text x="195" y="27">5</text><text x="32" y="69">x</text><text x="32" y="121">y</text><text x="104" y="69">2x²</text><text x="195" y="69">5x</text><text x="104" y="121">2xy</text><text x="195" y="121">5y</text></g>
        </svg>
        <figcaption>Minh họa cho x, y dương: bốn ô nhỏ tương ứng với bốn tích. Hình không theo tỉ lệ.</figcaption>
      </figure>
      <p>Với kích thước theo đề, diện tích là:</p>
      \[\begin{aligned}S&=(2x+5)(x+y)\\&=2x^2+2xy+5x+5y\; (\text{m}^2).\end{aligned}\]
      <p>Kiểm tra với \(x=1\), \(y=2\): kích thước là 7 m và 3 m, diện tích 21 m²; biểu thức khai triển cũng cho \(2+4+5+10=21\).</p>
    </section>

    <section>
      <h3>Câu 4(a–c) · Từ cạnh huyền đến hình chữ nhật và hình bình hành</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 324 190" role="img" aria-label="Tam giác ABC vuông tại C. M là trung điểm AB; N, E là chân các đường vuông góc từ M đến AC, BC. H là giao điểm của đường qua A song song MN và đường qua N song song AM.">
          <path d="M128 52V164H296Z" fill="none" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M128 108H212V164" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <path d="M44 52H128 M44 52 128 108" fill="none" stroke="#9b451c" stroke-width="1.9"/>
          <path d="M128 155H137V164 M128 117H137V108 M203 164V155H212" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="123" y="43">A</text><text x="299" y="170">B</text><text x="117" y="181">C</text><text x="213" y="99">M</text><text x="114" y="104">N</text><text x="208" y="181">E</text><text x="33" y="43">H</text></g>
          <g fill="#183541"><circle cx="128" cy="52" r="2.5"/><circle cx="296" cy="164" r="2.5"/><circle cx="128" cy="164" r="2.5"/><circle cx="212" cy="108" r="2.5"/><circle cx="128" cy="108" r="2.5"/><circle cx="212" cy="164" r="2.5"/><circle cx="44" cy="52" r="2.5"/></g>
        </svg>
        <figcaption>Vẽ tam giác và xác định M trước. Thêm N, E theo hai đường vuông góc, rồi mới dựng H ở ý c. Hình này chưa vẽ đoạn HE.</figcaption>
      </figure>
      <h4>a) Trung tuyến ứng với cạnh huyền</h4>
      <p>Vì tam giác ABC vuông tại C nên cạnh huyền là AB, không phải BC. M là trung điểm AB; trung tuyến CM bằng nửa cạnh huyền. Vậy <strong>\(CM=AB/2=30/2=15\) cm</strong>.</p>
      <h4>b) Tìm ba góc vuông của CNME</h4>
      <p>Ở C, \(\angle NCE=90^\circ\) vì \(AC\perp BC\). Ở N, \(\angle CNM=90^\circ\) vì \(MN\perp AC\). Ở E, \(\angle CEM=90^\circ\) vì \(ME\perp CB\). Tứ giác có ba góc vuông là hình chữ nhật; vậy <strong>CNME là hình chữ nhật</strong>.</p>
      <h4>c) Tìm hai cặp cạnh đối song song của AHNM</h4>
      <p>Đọc theo thứ tự A, H, N, M để ghép đúng các cạnh đối. \(AH\parallel NM\) và \(HN\parallel AM\) đều đúng theo cách dựng H. Vì có hai cặp cạnh đối song song, <strong>AHNM là hình bình hành</strong>.</p>
    </section>

    <section>
      <h3>Câu 4(d) · Dùng hai hình vừa chứng minh để tìm một hình bình hành mới</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> N đã nằm trên AC. Muốn N cũng là trung điểm của HE, hãy thử tạo một hình bình hành có hai đường chéo là AC và HE. Đừng lấy việc H, N, E thẳng hàng từ hình vẽ.</p></div>
      <ol>
        <li><strong>Chứng minh N là trung điểm AC.</strong> Từ hình chữ nhật CNME có \(MN\parallel CE\), do đó \(MN\parallel CB\). Trong tam giác ABC, đường qua trung điểm M của AB song song với BC cắt AC tại trung điểm. Vậy N là trung điểm AC.</li>
        <li><strong>Tìm cặp cạnh đối vừa song song vừa bằng nhau.</strong> Từ hình bình hành AHNM có \(AH\parallel NM\) và \(AH=NM\). Từ hình chữ nhật CNME có \(NM\parallel CE\) và \(NM=CE\). Suy ra \(AH\parallel CE\) và \(AH=CE\), nên AHCE là hình bình hành.</li>
        <li><strong>Dùng tính chất hai đường chéo.</strong> Trong AHCE, hai đường chéo AC và HE cắt nhau tại trung điểm mỗi đường. Trung điểm của AC là N, nên <strong>N là trung điểm HE</strong>. Từ đó mới kết luận được cả \(H,N,E\) thẳng hàng và \(HN=NE\).</li>
      </ol>
    </section>

    <section>
      <h3>Câu 5 · Đo đường trung bình để suy ra khoảng cách qua hồ</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 320 187" role="img" aria-label="Tam giác ABC có cạnh AB đi qua hồ. D và E lần lượt là trung điểm AC và BC. DE nằm ngoài vùng hồ và dài 60 mét.">
          <path d="M98 47Q107 20 147 28Q185 20 199 49Q212 78 181 85Q153 78 141 92Q111 91 98 47Z" fill="#dceff5" stroke="#7eacbf" stroke-width="1.2"/>
          <path d="M32 40 112 162 286 40" fill="none" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M32 40H286" fill="none" stroke="#334d5b" stroke-width="1.8" stroke-dasharray="5 4"/>
          <path d="M72 101H199" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <path d="M47.8 73.2 56.2 67.8 M87.8 134.2 96.2 128.8 M237.7 68.1 243.3 76.3 M241.8 65.3 247.4 73.5 M150.7 129.1 156.3 137.3 M154.8 126.3 160.4 134.5" fill="none" stroke="#334d5b" stroke-width="1.4"/>
          <g fill="#183541" font-size="14"><text x="21" y="32">A</text><text x="287" y="32">B</text><text x="107" y="179">C</text><text x="59" y="110">D</text><text x="203" y="111">E</text><text x="143" y="62" fill="#31637a">Hồ</text><text x="111" y="119" fill="#096f70">60 m</text></g>
          <g fill="#183541"><circle cx="32" cy="40" r="2.5"/><circle cx="286" cy="40" r="2.5"/><circle cx="112" cy="162" r="2.5"/><circle cx="72" cy="101" r="2.5"/><circle cx="199" cy="101" r="2.5"/></g>
        </svg>
        <figcaption>Hai đầu đoạn 60 m là trung điểm của AC và BC. Đoạn cần tìm là cạnh AB, không phải cạnh AC hay BC.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Khi thấy hai trung điểm của hai cạnh trong một tam giác, thử nối chúng và tìm cạnh thứ ba.</p></div>
      <p>D là trung điểm AC, E là trung điểm BC nên DE là đường trung bình của tam giác ABC. Vì vậy \(DE\parallel AB\) và \(DE=\frac12 AB\). Suy ra khoảng cách cần tìm là <strong>\(AB=2DE=2\cdot60=120\) m</strong>.</p>
      <p><strong>Kiểm tra:</strong> Cạnh AB phải dài gấp đôi đoạn đo được. Nếu ra 30 m thì em đã chia đôi sai chiều.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((18x^2y^2-12xy^2):(6xy)\) với \(xy\ne0\).</li>
        <li>Giữ hình Câu 4. Nếu CM dài 17 cm thì cạnh huyền AB dài bao nhiêu?</li>
        <li>Giữ cách đo ở Câu 5. Nếu AB dài 168 m thì đoạn nối hai trung điểm DE dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Chia từng hạng tử: \(18x^2y^2:6xy=3xy\) và \(-12xy^2:6xy=-2y\). Kết quả là \(3xy-2y\).</li>
          <li>\(AB=2CM=34\) cm vì CM là trung tuyến ứng với cạnh huyền.</li>
          <li>DE là đường trung bình, nên \(DE=AB/2=84\) m.</li>
        </ol>
      </details>
    </section>
  `;
}
