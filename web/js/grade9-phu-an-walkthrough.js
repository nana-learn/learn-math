// THCS Phú An (TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9PhuAnWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phú An</h2>
    <p>Làm đề trước rồi đối chiếu. Ở trắc nghiệm Câu 11, hãy phân biệt đường kính với bán kính: bản chấm chọn D nhưng số liệu in trong đề cho A.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–6</h3>
      <ol>
        <li><strong>C.</strong> Hai mẫu là \(2x\) và \(x+5\). Cả hai phải khác 0, nên \(x\ne0\) và \(x\ne-5\). Không cần mẫu dương, chỉ cần mẫu khác 0.</li>
        <li><strong>A.</strong> \(-x+y=1\) và \(0x+2y=1\) đều có dạng \(ax+by=c\), với ít nhất một hệ số khác 0. B có \(y^2\), C có thêm z, còn D có phương trình với cả hai hệ số bằng 0.</li>
        <li><strong>B.</strong> Cộng \(2x+y=3\) và \(x-y=6\) để khử y, được \(3x=9\). Vậy \(x=3\), \(y=-3\). Thử lại: \(6-3=3\) và \(3-(-3)=6\).</li>
        <li><strong>D.</strong> Tích bằng 0 nếu \(x-2=0\) hoặc \(4-3x=0\), cho hai nghiệm \(2\) và \(4/3\).</li>
        <li><strong>B.</strong> \(\frac53x-2>0\) có hệ số của x khác 0 và x ở bậc nhất. A có hệ số 0, C chứa \(x^2\), còn D chứa x ở mẫu.</li>
        <li><strong>A.</strong> Cộng 3 vào hai vế được \(x>10\). Tại \(x=10\), hai vế bằng nhau nên không lấy điểm biên.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 7–12</h3>
      <ol start="7">
        <li><strong>A.</strong> Tách thừa số chính phương: \(\sqrt{18}=3\sqrt2\), \(\sqrt{50}=5\sqrt2\), \(\sqrt{32}=4\sqrt2\). Gộp hệ số được \((6-1+4)\sqrt2=9\sqrt2\).</li>
        <li><strong>C.</strong> Vì \(2\sqrt5>3\), nên \(\sqrt{(3-2\sqrt5)^2}=|3-2\sqrt5|=2\sqrt5-3\). Trừ \(\sqrt{20}=2\sqrt5\) còn \(-3\).</li>
        <li><strong>D.</strong> Chiều cao cây là cạnh đối với góc \(50^\circ\), bóng dài 12 m là cạnh kề. Do đó chiều cao bằng \(12\tan50^\circ\approx14{,}30\) m, làm tròn đến mét được 14 m. Dùng chế độ độ trên máy tính.</li>
        <li><strong>C.</strong> Với góc C, AC là cạnh kề và BC là cạnh huyền, nên \(\cos\alpha=AC/BC\). AB là cạnh đối.</li>
        <li><strong>A theo đề in.</strong> Đường kính là 5 cm nên chu vi là \(5\pi\) cm. Cung \(60^\circ\) chiếm \(1/6\) vòng, dài \(5\pi/6\approx2{,}6167\) cm với \(\pi\approx3{,}14\); làm tròn được <strong>2,62 cm</strong>. Đáp án D (5,23 cm) trong bản chấm tương ứng với việc dùng 5 cm làm <em>bán kính</em>, không phải đường kính.</li>
        <li><strong>B.</strong> Hình quạt \(60^\circ\) chiếm \(60/360=1/6\) diện tích hình tròn. Vì vậy diện tích là \(\pi R^2/6\).</li>
      </ol>
    </section>

    <section>
      <h3>Tự luận · Câu 1: Trục căn rồi tìm hạng tử triệt tiêu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mỗi mẫu là tổng hai số có hiệu hai bình phương bằng 1. Nhân cả tử và mẫu với biểu thức liên hợp để khử căn ở mẫu.</p></div>
      \[\begin{aligned}
      \frac{1}{\sqrt2+1}&=\frac{\sqrt2-1}{2-1}=\sqrt2-1,\\
      \frac{1}{\sqrt3+\sqrt2}&=\frac{\sqrt3-\sqrt2}{3-2}=\sqrt3-\sqrt2.
      \end{aligned}\]
      <p>Cộng lại, hai hạng tử chứa \(\sqrt2\) triệt tiêu, còn <strong>\(\sqrt3-1\)</strong>. Kết quả dương, phù hợp với tổng hai phân số dương.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 2: Chỉ bớt x theo chiều dài mảnh đất</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 270 152" role="img" aria-label="Mảnh đất hình chữ nhật dài 14 mét và rộng 8 mét. Dải làm đường rộng x chạy suốt cạnh 8 mét, phần vườn rộng 14 trừ x.">
          <path d="M26 31H167V107H26Z" fill="#d5eee5"/>
          <path d="M167 31H232V107H167Z" fill="#fae9d8"/>
          <path d="M26 31H232V107H26Z M167 31V107" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M26 22H232 M26 17V26 M232 17V26 M26 115H167 M26 112V120 M167 112V120 M232 112V120 M167 115H232" fill="none" stroke="#526a75" stroke-width="1.2"/>
          <g fill="#183541" font-size="13" text-anchor="middle"><text x="128" y="16">14 m</text><text x="249" y="73">8 m</text><text x="96" y="73">Vườn</text><text x="199" y="73">Đường</text><text x="96" y="136">(14 − x) m</text><text x="199" y="136">x m</text></g>
        </svg>
        <figcaption>Đường là một dải chữ nhật chạy hết chiều rộng 8 m, không phải lối đi bao quanh vườn.</figcaption>
      </figure>
      <p><strong>a)</strong> Để cả hai phần có diện tích dương, \(0&lt;x&lt;14\). Phần vườn có các cạnh 8 m và \(14-x\) m. Diện tích là <strong>\(S=8(14-x)=112-8x\)</strong> (m²).</p>
      <p><strong>b)</strong> Giải \(112-8x=72\), tức \(-8x=-40\), được <strong>\(x=5\) m</strong>, thỏa điều kiện. Kiểm tra: vườn còn dài \(14-5=9\) m, nên diện tích \(8\cdot9=72\) m².</p>
    </section>

    <section>
      <h3>Tự luận · Câu 3: Chọn phép giải phù hợp</h3>
      <p><strong>a)</strong> Phương trình đã ở dạng tích. Cho từng thừa số bằng 0: \(5x-4=0\) cho \(x=4/5\); \(4x+6=0\) cho \(x=-3/2\). Vậy tập nghiệm là <strong>\(\{4/5;-3/2\}\)</strong>.</p>
      <p><strong>b)</strong> Muốn khử x, nhân phương trình \(x+2y=4\) với 2, được \(2x+4y=8\). Lấy phương trình này trừ \(2x+3y=7\), còn \(y=1\). Thay lại: \(x+2=4\) nên \(x=2\). Nghiệm là <strong>\((x;y)=(2;1)\)</strong>; kiểm tra \(2\cdot2+3\cdot1=7\) và \(2+2\cdot1=4\).</p>
    </section>

    <section>
      <h3>Tự luận · Câu 4: Lập hệ từ giá trước và sau giảm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Gọi x, y lần lượt là giá niêm yết của cặp và sách, tính theo <em>nghìn đồng</em>. Giảm 20% nghĩa là trả 80% giá cặp, còn giảm 10% nghĩa là trả 90% giá sách.</p></div>
      <p>Với \(x,y>0\), giá niêm yết cho \(x+y=500\); giá phải trả cho \(0{,}8x+0{,}9y=430\). Nhân phương trình đầu với \(0{,}8\) được \(0{,}8x+0{,}8y=400\). Lấy phương trình giá sau giảm trừ phương trình mới, được \(0{,}1y=30\). Do đó \(y=300\), \(x=200\).</p>
      <p>Vậy giá niêm yết của <strong>chiếc cặp là 200 000 đồng</strong> và của <strong>bộ sách là 300 000 đồng</strong>. Kiểm tra: sau giảm, Nam trả \(0{,}8\cdot200+0{,}9\cdot300=160+270=430\) nghìn đồng.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 5: Hai tiếp tuyến tạo đường tròn đường kính OM</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 253 193" role="img" aria-label="Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn tâm O. Dây AB vuông góc OM tại H. Đường tròn nét đứt có đường kính OM và đi qua A, B.">
          <circle cx="86" cy="96" r="68" fill="none" stroke="#526a75" stroke-width="1.6"/>
          <circle cx="154" cy="96" r="68" fill="none" stroke="#526a75" stroke-width="1.2" stroke-dasharray="4 3"/>
          <path d="M86 96 120 37.11 222 96 120 154.89Z M86 96H222" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M120 37.11V154.89" stroke="#096f70" stroke-width="1.8"/>
          <path d="M112 96V88H120" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="112" y="24">A</text><text x="112" y="175">B</text><text x="69" y="108">O</text><text x="125" y="113">H</text><text x="228" y="100">M</text></g>
          <g fill="#183541"><circle cx="86" cy="96" r="2.3"/><circle cx="120" cy="37.11" r="2.3"/><circle cx="120" cy="154.89" r="2.3"/><circle cx="120" cy="96" r="2.3"/><circle cx="222" cy="96" r="2.3"/></g>
        </svg>
        <figcaption>Đường tròn nét đứt có đường kính OM. Trong tam giác OAM, AH là đường cao xuống cạnh huyền.</figcaption>
      </figure>
      <h4>a) Chỉ ra hai góc cùng chắn đường kính</h4>
      <p>Bán kính vuông góc với tiếp tuyến tại tiếp điểm, nên \(OA\perp MA\) và \(OB\perp MB\). Vì \(\angle OAM=\angle OBM=90^\circ\), cả A và B đều nằm trên đường tròn đường kính OM. Vậy <strong>M, A, O, B cùng thuộc một đường tròn</strong>, với tâm là trung điểm OM.</p>
      <h4>b) Đưa về hai tam giác vuông đồng dạng</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn có \(AH^2=OH\cdot MH\), hãy tìm hình có AH là đường cao xuống cạnh huyền OM. Tỉ số cần chứng minh là \(OH/AH=AH/MH\).</p></div>
      <p>Ta có \(OA=OB\) (hai bán kính) và \(MA=MB\) (hai tiếp tuyến từ M), nên O và M cùng nằm trên đường trung trực của AB. Vậy \(OM\perp AB\) tại H; AH là đường cao của tam giác vuông OAM.</p>
      <p>Hai tam giác OHA và AHM đều vuông tại H. Góc OAH và góc AMH cùng phụ với góc AOM nên bằng nhau. Suy ra \(\triangle OHA\sim\triangle AHM\), với O ứng với A, H ứng với H, A ứng với M. Do đó:</p>
      \[\frac{OH}{AH}=\frac{AH}{HM}\quad\Rightarrow\quad\boxed{AH^2=OH\cdot MH}.\]
      <p>Hai thừa số ở vế phải là hai đoạn của cạnh huyền; cả hai vế có đơn vị độ dài bình phương.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(\frac1{\sqrt3+\sqrt2}+\frac1{2+\sqrt3}\).</li>
        <li>Đường tròn có đường kính 6 cm. Tính độ dài cung \(120^\circ\) theo \(\pi\).</li>
        <li>Giữ hình Câu 5. Nếu \(OH=4\) cm, \(MH=9\) cm thì AH dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hai phân số bằng \(\sqrt3-\sqrt2\) và \(2-\sqrt3\), nên tổng là \(2-\sqrt2\).</li>
          <li>Chu vi bằng \(6\pi\) cm. Cung chiếm \(120/360=1/3\) chu vi, nên dài \(2\pi\) cm.</li>
          <li>\(AH^2=4\cdot9=36\), nên \(AH=6\) cm (lấy độ dài dương).</li>
        </ol>
      </details>
    </section>
  `;
}
