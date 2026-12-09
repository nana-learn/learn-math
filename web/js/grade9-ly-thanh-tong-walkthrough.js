// THCS Lý Thánh Tông (Chánh Hưng, TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9LyThanhTongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lý Thánh Tông</h2>
    <p>Làm đề trước rồi đối chiếu. PDF gốc chỉ có hai trang đề, không kèm hướng dẫn chấm. Phần dưới là lời giải tham khảo.</p>

    <section>
      <h3>Câu 1 · Tách thừa số chính phương và xét dấu trong căn</h3>
      <h4>a) Đưa các căn về cùng phần căn</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả bốn số dưới căn đều bằng 3 nhân với một số chính phương: \(48=16\cdot3\), \(75=25\cdot3\), \(147=49\cdot3\), \(243=81\cdot3\).</p></div>
      <p>Các căn lần lượt là \(4\sqrt3,\ 5\sqrt3,\ 7\sqrt3,\ 9\sqrt3\). Giữ các hệ số và dấu ở ngoài căn rồi gộp:</p>
      \[(20-10-21+9)\sqrt3=\boxed{-2\sqrt3}.\]
      <p>Kiểm tra dấu: tổng hệ số dương là 29, nhỏ hơn tổng độ lớn của hệ số âm là 31.</p>
      <h4>b) Nhận ra hai bình phương</h4>
      <p>Căn đầu bằng \(|\sqrt5+2|=\sqrt5+2\). Ở căn sau, \(6=5+1\) và hạng tử chéo là \(-2\sqrt5\), nên \(6-2\sqrt5=(\sqrt5-1)^2\). Vì \(\sqrt5>1\), căn sau bằng \(\sqrt5-1\). Cộng lại được <strong>\(2\sqrt5+1\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 2 · Đặt nhân tử chung, rồi khử mẫu</h3>
      <p><strong>a)</strong> Hai hạng tử cùng chứa \(x+6\). Đặt nhân tử này ra ngoài:</p>
      \[2x(x+6)-5(x+6)=(x+6)(2x-5).\]
      <p>Tích bằng 0 khi \(x+6=0\) hoặc \(2x-5=0\). Vậy <strong>\(x=-6\) hoặc \(x=\frac52\)</strong>. Không chia ngay cho \(x+6\) vì sẽ mất nghiệm \(-6\).</p>
      <p><strong>b)</strong> Nhân cả hai vế của bất phương trình với 12, bội chung của 4, 6 và 3. Vì 12 dương nên giữ chiều bất phương trình:</p>
      \[\begin{aligned}
      3(x+3)-10&\lt 4(x-2)\\
      3x-1&\lt 4x-8\\
      7&\lt x.
      \end{aligned}\]
      <p>Vậy nghiệm là <strong>\(x>7\)</strong>. Tại \(x=7\) hai vế ban đầu cùng bằng \(5/3\), nên điểm biên không được lấy.</p>
    </section>

    <section>
      <h3>Câu 3 · Phân biệt diện tích trồng hoa và diện tích lối đi</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Lối đi rộng 1 m ở mỗi đầu của cả hai kích thước. Vậy chiều dài và chiều rộng của phần trồng hoa đều giảm 2 m so với khu vườn.</p></div>
      <p><strong>a)</strong> Phần trồng hoa có kích thước \(3a-2\) m và \(a-2\) m, đều dương vì \(a>2\). Diện tích là:</p>
      \[(3a-2)(a-2)=\boxed{3a^2-8a+4}\quad(\text{m}^2).\]
      <p><strong>b)</strong> Toàn vườn có diện tích \(3a\cdot a=3a^2\) m². Lấy toàn vườn trừ phần trồng hoa, được \(8a-4\) m² lối đi. Giải \(8a-4=76\) được \(a=10\), thỏa điều kiện. Vậy vườn <strong>dài 30 m, rộng 10 m</strong>.</p>
      <p>Kiểm tra: \(30\cdot10-28\cdot8=300-224=76\) m². Dùng hiệu hai hình chữ nhật giúp không đếm trùng các góc lối đi.</p>
    </section>

    <section>
      <h3>Câu 4 · Lập hệ từ số tờ và số tiền</h3>
      <p>Tiền trong heo đất là \(560\,000-40\,000=520\,000\) đồng. Gọi x, y lần lượt là số tờ 10 000 đồng và 20 000 đồng, với x, y là các số nguyên không âm.</p>
      <p>Tổng số tờ là \(x+y=32\). Tính theo nghìn đồng, tổng số tiền là \(10x+20y=520\), hay \(x+2y=52\). Lấy phương trình thứ hai đã rút gọn trừ phương trình thứ nhất, được \(y=20\), nên \(x=12\).</p>
      <p>Vậy Mai có <strong>12 tờ 10 000 đồng và 20 tờ 20 000 đồng</strong>. Kiểm tra: \(12+20=32\) tờ, và \(120+400+40=560\) nghìn đồng sau khi xin thêm.</p>
    </section>

    <section>
      <h3>Câu 5 · Lấy đúng phần của diện tích hoặc của chu vi</h3>
      <p>Hình quạt chiếm \(150/360=5/12\) hình tròn. Dùng cùng phân số đó cho cả hai ý, nhưng nhân với hai đại lượng khác nhau.</p>
      <p><strong>a)</strong> Diện tích hình tròn bán kính 2 dm là \(\pi\cdot2^2=4\pi\) dm². Diện tích quạt bằng \(\frac5{12}\cdot4\pi=\frac{5\pi}3\) dm², làm tròn được <strong>5,24 dm²</strong>.</p>
      <p><strong>b)</strong> Chu vi hình tròn là \(2\pi\cdot2=4\pi\) dm. Độ dài cung bằng <strong>\(\frac5{12}\cdot4\pi=\frac{5\pi}3\) dm</strong> (xấp xỉ 5,24 dm). Hai kết quả trùng giá trị số vì bán kính bằng 2, nhưng đơn vị khác nhau.</p>
    </section>

    <section>
      <h3>Câu 6 · Chọn sin cho cạnh huyền, chọn tan cho cạnh kề</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 266 169" role="img" aria-label="Tam giác ABC vuông tại A. Góc C giữa tia nắng CB và mặt đất CA bằng 35 độ. AB là chiều cao tòa nhà, bằng 70 mét.">
          <path d="M30 134H200V14.965Z" fill="#eef5f2" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M30 134 200 14.965" stroke="#096f70" stroke-width="2"/>
          <path d="M190 134V124H200 M58 134 A28 28 0 0 0 52.936 117.94" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="18" y="152">C</text><text x="194" y="153">A</text><text x="206" y="19">B</text><text x="208" y="79">70 m</text><text x="69" y="130">35°</text></g>
        </svg>
        <figcaption>So với góc C, AB là cạnh đối; CA là cạnh kề và BC là cạnh huyền.</figcaption>
      </figure>
      <p>Tam giác ABC vuông tại A, có \(\angle BCA=35^\circ\). Biết cạnh đối \(AB=70\) m. Viết mỗi tỉ số với cạnh cần tìm rồi giải; đặt máy tính ở chế độ độ:</p>
      \[\begin{aligned}
      BC&=\frac{70}{\sin 35^\circ}\approx\boxed{122{,}04}\ \text{m},\\
      CA&=\frac{70}{\tan 35^\circ}\approx\boxed{99{,}97}\ \text{m}.
      \end{aligned}\]
      <p>Kiểm tra: BC là cạnh huyền nên dài hơn CA. Theo Pythagore, dùng CA chưa làm tròn thì \(BC^2=70^2+CA^2\).</p>
    </section>

    <section>
      <h3>Câu 7 · Dùng đường kính, tính đối xứng rồi trừ hình quạt</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 289 204" role="img" aria-label="Đường tròn tâm O có dây BC vuông góc OA tại H và đường kính CD. Hai tiếp tuyến từ A là AB, AC. Tô vùng giới hạn bởi hai tiếp tuyến và cung nhỏ BC.">
          <circle cx="108" cy="105" r="78" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M264 105 147 37.45 A78 78 0 0 1 147 172.55Z" fill="#d5eee5"/>
          <path d="M69 37.45H147V172.55L69 37.45 M108 105H264 M108 105 147 37.45" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M264 105 147 37.45 A78 78 0 0 1 147 172.55Z" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M139 105V97H147" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="270" y="109">A</text><text x="149" y="30">B</text><text x="150" y="188">C</text><text x="54" y="35">D</text><text x="98" y="123">O</text><text x="134" y="123">H</text></g>
          <g fill="#183541"><circle cx="264" cy="105" r="2.3"/><circle cx="147" cy="37.45" r="2.3"/><circle cx="147" cy="172.55" r="2.3"/><circle cx="69" cy="37.45" r="2.3"/><circle cx="108" cy="105" r="2.3"/><circle cx="147" cy="105" r="2.3"/></g>
        </svg>
        <figcaption>Vùng tô xanh là phần cần tính ở ý c. Để có vùng này, lấy tứ giác ABOC trừ hình quạt BOC.</figcaption>
      </figure>
      <h4>a) Chứng minh song song và hệ thức cạnh góc vuông</h4>
      <p>CD là đường kính nên \(\angle CBD=90^\circ\) (góc nội tiếp chắn nửa đường tròn). Do đó \(DB\perp BC\). Đề cũng cho \(OA\perp BC\), nên <strong>\(DB\parallel OA\)</strong>.</p>
      <p>Vì AB là tiếp tuyến tại B, \(OB\perp AB\). Trong tam giác ABO vuông tại B, BH là đường cao xuống cạnh huyền AO. Hai tam giác AHB và ABO đồng dạng: cùng góc A, và H ứng với B là hai đỉnh góc vuông. Suy ra \(AH/AB=AB/AO\), tức <strong>\(AB^2=AH\cdot AO\)</strong>.</p>
      <h4>b) Chứng minh AC là tiếp tuyến</h4>
      <p>Đường thẳng OA đi qua tâm và vuông góc dây BC nên H là trung điểm BC. Do đó B và C đối xứng nhau qua OA. Phép đối xứng giữ nguyên A và O, biến AB thành AC, OB thành OC. Từ \(AB\perp OB\) suy ra \(AC\perp OC\) tại C. Vì C nằm trên đường tròn, <strong>AC là tiếp tuyến tại C</strong>.</p>
      <h4>c) Tính diện tích vùng giới hạn bởi hai tiếp tuyến và cung nhỏ</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nối O với hai tiếp điểm. Vùng cần tìm không phải toàn bộ tam giác ABC: phải bỏ phần nằm trong đường tròn. Tính diện tích tứ giác ABOC rồi trừ phần quạt BOC.</p></div>
      <ol>
        <li>Trong tam giác vuông ABO, \(AO=2R\), \(OB=R\). Vì \(\cos\angle BOA=R/(2R)=1/2\), góc BOA bằng \(60^\circ\). Do đối xứng, góc AOC cũng bằng \(60^\circ\). Cung nhỏ BC có góc ở tâm \(120^\circ\).</li>
        <li>\(AB=\sqrt{(2R)^2-R^2}=R\sqrt3\). Tứ giác ABOC gồm hai tam giác vuông bằng nhau, nên diện tích là \(2\cdot\frac12\cdot R\cdot R\sqrt3=R^2\sqrt3\).</li>
        <li>Hình quạt BOC chiếm \(120/360=1/3\) hình tròn, có diện tích \(\pi R^2/3\). Trừ hai diện tích rồi mới làm tròn với \(R=5\) cm:</li>
      </ol>
      \[\begin{aligned}
      S&=R^2\sqrt3-\frac{\pi R^2}{3}\\
       &=25\sqrt3-\frac{25\pi}{3}\approx\boxed{17{,}1}\ \text{cm}^2.
      \end{aligned}\]
      <p>Kiểm tra: diện tích tứ giác khoảng 43,30 cm², hình quạt khoảng 26,18 cm². Hiệu dương và nhỏ hơn diện tích tứ giác, đúng với phần tô màu.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(\sqrt{8-2\sqrt7}\).</li>
        <li>Giữ kích thước và lối đi ở Câu 3. Nếu diện tích lối đi là 60 m², khu vườn dài và rộng bao nhiêu?</li>
        <li>Giữ cách dựng Câu 7 với \(OA=2R\). Nếu tăng bán kính gấp đôi, diện tích vùng tô màu tăng bao nhiêu lần?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(8-2\sqrt7=(\sqrt7-1)^2\), nên căn bằng \(\sqrt7-1\) vì \(\sqrt7>1\).</li>
          <li>\(8a-4=60\) cho \(a=8\) m; chiều dài \(3a=24\) m.</li>
          <li>Góc ở tâm không đổi. Diện tích là \(R^2(\sqrt3-\pi/3)\), nên tăng gấp 4 lần.</li>
        </ol>
      </details>
    </section>
  `;
}
