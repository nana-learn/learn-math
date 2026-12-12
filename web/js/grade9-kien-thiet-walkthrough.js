// THCS Kiến Thiết (TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9KienThietWalkthrough() {
  return String.raw`
    <h2>Lời giải tham khảo từng bước · THCS Kiến Thiết</h2>
    <p>PDF gốc có hai trang đề, không kèm hướng dẫn chấm. Hãy thử chọn bước đầu cho từng bài rồi mới đối chiếu lời giải tham khảo dưới đây.</p>

    <section>
      <h3>Bài 1 · Khử mẫu trong phương trình và bất phương trình</h3>
      <h4>a) Ghi điều kiện trước khi nhân với mẫu chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tách \(x^2-9=(x-3)(x+3)\). Mẫu chung khác 0 khi \(x\ne3\) và \(x\ne-3\); trên miền này, nhân hai vế với mẫu chung không làm mất nghiệm.</p></div>
      <p>Khi nhân với \((x-3)(x+3)\), phân thức đầu mất mẫu \(x-3\) nên còn \(2(x+3)\); phân thức thứ hai mất mẫu \(x+3\) nên còn \(3(x-3)\). Giữ dấu trừ trước cả tích thứ hai: \(-3(x-3)=-3x+9\).</p>
      \[\begin{aligned}
        2(x+3)-3(x-3)&=3x-5,\\
        -x+15&=3x-5,\\
        4x&=20.
      \end{aligned}\]
      <p>Vậy <strong>\(x=5\)</strong>, thỏa điều kiện. Thế vào đề gốc: vế trái là \(1-3/8=5/8\), vế phải là \(10/16=5/8\).</p>
      <h4>b) Giữ chiều khi khử mẫu</h4>
      <p>Nhân cả hai vế với 6 dương. Nhớ nhân cả số 2 ở vế trái với 6.</p>
      \[\begin{aligned}
        3(5x-2)+12&\le2(5x+2),\\
        15x+6&\le10x+4,\\
        5x&\le-2.
      \end{aligned}\]
      <p>Chia cho 5 dương, được <strong>\(x\le-2/5\)</strong>. Tại \(x=-2/5\), hai vế đề gốc đều bằng 0, nên lấy điểm biên.</p>
    </section>

    <section>
      <h3>Bài 2 · Đưa căn về cùng loại và xét dấu</h3>
      <p><strong>a)</strong> Tách thừa số chính phương: \(45=9\cdot5\), \(20=4\cdot5\), \(80=16\cdot5\). Giữ các hệ số đứng trước căn rồi gộp:</p>
      \[3\sqrt5-2\cdot2\sqrt5+\tfrac12\cdot4\sqrt5=\boxed{\sqrt5}.\]
      <p>Vì sao cộng được? Sau khi tách căn, cả ba số hạng đều là bội của \(\sqrt5\). Số bội còn lại là \(3-4+2=1\); phần dưới dấu căn vẫn là 5.</p>
      <p><strong>b)</strong> Lần này không tách thừa số: dưới mỗi dấu căn đã là một bình phương. Căn bậc hai số học luôn không âm, nên \(\sqrt{u^2}=|u|\). Vì \(\sqrt3>1\), cả \(\sqrt3-1\) và \(3+\sqrt3\) đều dương. Vậy biểu thức bằng \((\sqrt3-1)-(3+\sqrt3)=\boxed{-4}\). Dấu trừ áp dụng cho cả ngoặc thứ hai.</p>
    </section>

    <section>
      <h3>Bài 3 · Lấy hình quạt lớn trừ hình quạt nhỏ</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 242 159" role="img" aria-label="Bồn hoa tô màu nằm giữa hai cung đồng tâm, bán kính ngoài 7 mét, bán kính trong 3 mét và góc ở tâm 60 độ.">
          <circle cx="99" cy="79" r="68" fill="none" stroke="#526a75" stroke-width="1.2" stroke-dasharray="5 4"/>
          <circle cx="99" cy="79" r="29.143" fill="none" stroke="#526a75" stroke-width="1.2" stroke-dasharray="5 4"/>
          <path d="M124.239 64.429 157.89 45 A68 68 0 0 1 157.89 113 L124.239 93.571 A29.143 29.143 0 0 0 124.239 64.429Z" fill="#d5eee5" stroke="#096f70" stroke-width="1.7"/>
          <path d="M124.239 64.429 99 79 124.239 93.571 M113.722 70.5 A17 17 0 0 1 113.722 87.5" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="86" y="91">O</text><text x="129" y="84">60°</text><text x="100" y="59">3 m</text><text x="164" y="45">7 m từ O</text></g>
        </svg>
        <figcaption>Bồn hoa chỉ là phần tô màu giữa hai cung, không gồm phần sát tâm O.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hãy tưởng tượng ghép sáu bồn như phần tô màu quanh O. Vì \(6\cdot60^\circ=360^\circ\), chúng vừa kín phần vành giữa hai đường tròn. Cả vành có diện tích \(49\pi-9\pi\); một bồn chỉ lấy một phần sáu. Số \(7-3=4\) m là bề rộng của vành, không phải bán kính của một hình tròn mới.</p></div>
      \[S=\frac{\pi}{6}(7^2-3^2)=\frac{20\pi}{3}\approx20{,}94\ \text{m}^2.\]
      <p>Đề ghi “làm tròn đến mét”, nhưng đây là <em>diện tích</em>, nên hiểu là làm tròn đến đơn vị mét vuông: <strong>21 m²</strong>. Kết quả nhỏ hơn diện tích hình quạt bán kính 7 m vì đã trừ phần trong.</p>
    </section>

    <section>
      <h3>Bài 4 · Phân biệt diện tích bậc hai và chu vi bậc nhất</h3>
      <p><strong>a)</strong> Hai cạnh mới là \(25+x\) và \(40+x\) (m; x không âm trong mô hình). Nhân hai cạnh để tìm diện tích, cộng bốn cạnh để tìm chu vi:</p>
      \[\begin{aligned}
        S&=(25+x)(40+x)=x^2+65x+1000,\\
        P&=2[(25+x)+(40+x)]=4x+130.
      \end{aligned}\]
      <p>S có hạng tử \(x^2\) với hệ số khác 0, nên <strong>không</strong> là hàm số bậc nhất. P có dạng \(ax+b\) với \(a=4\ne0\), nên <strong>là</strong> hàm số bậc nhất của x.</p>
      <p><strong>b)</strong> Chu vi ban đầu là \(2(25+40)=130\) m. Chu vi mới lớn hơn \(144-130=14\) m. Cả bốn cạnh đều dài thêm \(x\), nên phần tăng là \(4x\), không phải \(2x\). Từ \(4x=14\) được <strong>\(x=3{,}5\) m</strong>. Kiểm tra: \(2(28{,}5+43{,}5)=144\) m.</p>
    </section>

    <section>
      <h3>Bài 5 · Dùng hệ số tiền phải trả sau giảm giá</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giảm 10% thì trả 90%; giảm 25% thì trả 75%. Áp dụng mỗi tỷ lệ cho đúng món hàng, không cộng hai tỷ lệ giảm.</p></div>
      <p>Gọi u, v lần lượt là giá niêm yết bộ đồ và bóng rổ (nghìn đồng; u, v dương). Để tính đáp số, lấy số 840 nghìn mà đề gọi là “ước tính” làm tổng giá niêm yết. Khi đó:</p>
      \[u+v=840,\qquad 0{,}9u+0{,}75v=702.\]
      <p><strong>Vì sao chọn nhân với 0,75?</strong> Thử hình dung cả hai món đều bán với 75% giá niêm yết: Nam chỉ trả \(0{,}75\cdot840=630\) nghìn. Trên hóa đơn thật, giá bóng vẫn đúng mức đó. Khoản chênh \(702-630=72\) nghìn chỉ đến từ bộ đồ: phải trả 90% thay vì 75%, tức thêm 15% <em>giá bộ đồ</em>.</p>
      <p>Vậy \(0{,}15u=72\), nên \(u=72/0{,}15=480\). Lấy tổng giá ban đầu trừ giá bộ đồ: \(v=840-480=360\).</p>
      <p><strong>Bộ đồ giá 480 nghìn đồng, bóng rổ giá 360 nghìn đồng.</strong> Kiểm tra: tổng niêm yết là 840 nghìn; sau giảm còn \(432+270=702\) nghìn. Nếu 840 chỉ là một giá trị gần đúng mà không có quy tắc làm tròn, đề không xác định duy nhất hai giá chính xác.</p>
    </section>

    <section>
      <h3>Bài 6 · Tìm hệ số góc rồi tính áp suất theo mô hình</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 279 170" role="img" aria-label="Trục ngang x đo độ cao theo mét, trục đứng y đo áp suất theo milimét thủy ngân. Đường thẳng giảm đi qua hai điểm có tọa độ 0 và 760, 1500 và 635.">
          <path d="M40 143V20 M36 27L40 20 44 27 M40 143H249 M242 139L249 143 242 147" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M40 55H139V143" fill="none" stroke="#526a75" stroke-width="1.15" stroke-dasharray="4 3"/>
          <path d="M40 37.677 232 71.273" stroke="#096f70" stroke-width="1.8"/>
          <g fill="#183541" font-size="13"><text x="46" y="18">y (mmHg)</text><text x="12" y="41">760</text><text x="12" y="60">635</text><text x="31" y="160">0</text><text x="122" y="160">1500</text><text x="204" y="133">x (m)</text></g>
          <g fill="#183541"><circle cx="40" cy="37.677" r="2.4"/><circle cx="139" cy="55" r="2.4"/></g>
        </svg>
        <figcaption>Từ 0 lên 1500 m, áp suất giảm 125 mmHg. Do đó hệ số của x mang dấu âm.</figcaption>
      </figure>
      <p><strong>a)</strong> Tại \(x=0\), \(y=b=760\). Tại \(x=1500\), \(1500a+760=635\), nên \(a=(635-760)/1500=-1/12\). Vậy <strong>\(y=760-x/12\)</strong>. Đọc hệ số \(-1/12\) bằng lời: cứ lên cao thêm 12 m thì áp suất theo mô hình giảm 1 mmHg. Lên 1500 m thì giảm 125 mmHg, vừa đúng chênh lệch đề cho.</p>
      <p><strong>b)</strong> Thay độ cao 3147 m mà đề cho: \(y=760-3147/12=497{,}75\). Theo mô hình tuyến tính của đề, áp suất là <strong>497,75 mmHg</strong> đến hàng phần trăm; đây là số tính theo mô hình, không phải số đo thực tế.</p>
    </section>

    <section>
      <h3>Bài 7 · Dùng tiếp tuyến, góc nội tiếp và tam giác đồng dạng</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 268 189" role="img" aria-label="A nằm bên ngoài đường tròn tâm O. AB và AC là hai tiếp tuyến. C và E là hai đầu đường kính. Cát tuyến từ A gặp đường tròn lần lượt ở D và E; nối BD và BC.">
          <circle cx="110" cy="106" r="66" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M143 48.842 242 106 143 163.158 77 48.842H143V163.158 M110 106H242 M110 106 143 48.842" fill="none" stroke="#334d5b" stroke-width="1.55"/>
          <path d="M77 48.842 242 106 M143 48.842 171.286 81.504 143 163.158" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M143 97H152V106" fill="none" stroke="#334d5b" stroke-width="1.1"/>
          <g fill="#183541" font-size="14"><text x="62" y="46">E</text><text x="139" y="40">B</text><text x="141" y="180">C</text><text x="248" y="111">A</text><text x="176" y="75">D</text><text x="96" y="121">O</text><text x="131" y="123">H</text></g>
          <g fill="#183541"><circle cx="110" cy="106" r="2.2"/><circle cx="171.286" cy="81.504" r="2.2"/></g>
        </svg>
        <figcaption>H là giao điểm của OA và BC. Trên tia AE, thứ tự là A, D, E. Hình được vẽ theo trường hợp góc BOC bằng 120°.</figcaption>
      </figure>
      <h4>a) Tìm đường tròn thứ hai và đường trung trực</h4>
      <p>Do \(AB\perp OB\), \(AC\perp OC\), hai tam giác ABO và ACO vuông tại B và C. Trung điểm của cạnh huyền chung AO cách đều A, B, O, C, nên bốn điểm cùng thuộc <strong>đường tròn đường kính AO</strong>.</p>
      <p>Lại có \(AB=AC\) (hai tiếp tuyến từ A) và \(OB=OC\) (hai bán kính). Vì A và O cùng cách đều B và C, OA là đường trung trực của BC: <strong>\(OA\perp BC\)</strong>. Đặt \(H=OA\cap BC\).</p>
      <h4>b) Liên hệ cát tuyến với tiếp tuyến rồi so sánh hai góc</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> C là tiếp điểm và CE là đường kính, nên \(AC\perp CE\). Thêm góc nội tiếp chắn CE để có một cặp tam giác vuông chung góc tại A.</p></div>
      <ol>
        <li><strong>Tìm đường cao.</strong> Khoanh tam giác ACE: tam giác này vuông tại C vì AC là tiếp tuyến. Góc CDE chắn đường kính CE nên bằng 90°. Vậy D chính là chân đường cao từ C xuống cạnh huyền AE, nằm giữa A và E.</li>
        <li><strong>Ghép cạnh để có tích.</strong> Tam giác lớn ACE và tam giác nhỏ ADC cùng góc tại A; góc vuông C của tam giác lớn ứng với góc vuông D của tam giác nhỏ. Vì thế cạnh huyền AE ứng với AC, còn cạnh góc vuông AC ứng với AD. Từ \(AE/AC=AC/AD\), nhân chéo được <strong>\(AC^2=AD\cdot AE\)</strong>.</li>
        <li><strong>Giữ một cặp tam giác cho cả ý c.</strong> Hai tiếp tuyến cho \(AB=AC\), nên \(AB^2=AD\cdot AE\). Viết lại thành \(AB/AE=AD/AB\). Hai cặp cạnh này kẹp cùng góc ở A vì tia AD trùng tia AE. Do đó \(\triangle ABD\sim\triangle AEB\) (cạnh – góc – cạnh): B của tam giác đầu ứng với E của tam giác sau. Suy ra \(\angle ABD=\angle AEB\).</li>
        <li><strong>Đọc góc trên đường tròn.</strong> Nhìn từ E, tia EA đi qua D nên \(\angle AEB=\angle DEB\). D là giao điểm gần A trên cung nhỏ BC: tia AE đi từ A qua dây BC đến E ở phía O của dây. Bởi vậy C và E ở cùng phía đối với dây BD. Hai góc nội tiếp DEB và DCB cùng nhìn dây BD từ phía đó nên bằng nhau. Vậy <strong>\(\angle ABD=\angle DCB\)</strong>.</li>
      </ol>
      <h4>c) Tính BD từ tỉ số vừa có</h4>
      <p>Đường AO là trục đối xứng đổi B thành C nên \(\angle BOA=\angle AOC=60^\circ\). Trong tam giác vuông AOC, nhìn từ góc O: OC là cạnh kề dài 3 cm, AC là cạnh đối. Vì vậy \(AC=OC\tan60^\circ=3\sqrt3\) cm. Sang tam giác vuông ACE: CE là đường kính dài 6 cm, AE là cạnh huyền. Theo Pythagore, \(AE^2=27+36=63\), nên \(AE=3\sqrt7\) cm.</p>
      <p>E đối diện C nên \(\angle BOE=180^\circ-120^\circ=60^\circ\). Tam giác OBE cân tại O có góc đỉnh \(60^\circ\), vì vậy đều và \(BE=3\) cm. Quay lại hai tam giác đồng dạng ở ý b: cạnh BD đối diện góc A ở tam giác nhỏ ứng với BE ở tam giác lớn. Tỉ số nhỏ trên lớn là \(BD/BE=AB/AE\); ta đã biết cả ba độ dài ở vế phải và mẫu bên trái:</p>
      \[BD=BE\cdot\frac{AB}{AE}=\frac{3\sqrt{21}}7\ \text{cm}.\]
      <p>Vậy <strong>\(BD=3\sqrt{21}/7\) cm</strong>, khoảng 1,964 cm. Kiểm tra: \(AB/AE\lt1\), nên BD phải ngắn hơn BE.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \((x-1)/(x+2)=3/(x+2)\) và ghi điều kiện.</li>
        <li>Tính diện tích phần vành khuyên có góc ở tâm \(90^\circ\), bán kính ngoài 5 m và bán kính trong 3 m.</li>
        <li>Từ A kẻ tiếp tuyến AC và cát tuyến A–D–E tới cùng một đường tròn. Biết \(AD=4\) cm, \(AE=9\) cm. Tính AC.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Loại \(x=-2\). Khử mẫu được \(x-1=3\), nên \(x=4\), nhận.</li>
          <li>Một phần tư hiệu diện tích: \(\pi(25-9)/4=4\pi\) m².</li>
          <li>\(AC^2=AD\cdot AE=36\), nên \(AC=6\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
