// THCS Phạm Hữu Lầu (Tân Mỹ, TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9PhamHuuLauWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phạm Hữu Lầu</h2>
    <p>PDF gốc chỉ có hai trang đề, không kèm hướng dẫn chấm. Hãy làm đề trước rồi mở lời giải tham khảo dưới đây để đối chiếu.</p>

    <section>
      <h3>Câu 1 · Tách thừa số chính phương và trục căn</h3>
      <h4>a) Đưa các căn về cùng phần căn</h4>
      <p>\(45=9\cdot5\), \(720=144\cdot5\), nên \(\sqrt{45}=3\sqrt5\), \(\sqrt{720}=12\sqrt5\). Còn \(\sqrt{1/5}=\sqrt5/5\). Gộp hệ số:</p>
      \[(12-24+4-1)\sqrt5=\boxed{-9\sqrt5}.\]
      <h4>b) Nhận ra hai bình phương, rồi xét dấu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong \(28-10\sqrt3\), thử ghép \(28=25+3\), vì \(-10\sqrt3=-2\cdot5\cdot\sqrt3\).</p></div>
      <p>Vậy \(28-10\sqrt3=(5-\sqrt3)^2\). Cả \(5-\sqrt3\) và \(4-2\sqrt3\) đều dương vì \(\sqrt3<2\). Áp dụng \(\sqrt{u^2}=|u|\) và \(\sqrt{27}=3\sqrt3\):</p>
      \[(5-\sqrt3)+(4-2\sqrt3)+3\sqrt3=\boxed{9}.\]
      <p>Kiểm tra: hệ số của \(\sqrt3\) là \(-1-2+3=0\), nên chỉ còn hai hằng số.</p>
      <h4>c) Nhân tử và mẫu với biểu thức liên hợp</h4>
      \[\begin{aligned}
      \frac{8}{\sqrt5-1}&=\frac{8(\sqrt5+1)}{5-1}=2\sqrt5+2,\\
      \frac{3}{2+\sqrt5}&=\frac{3(\sqrt5-2)}{5-4}=3\sqrt5-6.
      \end{aligned}\]
      <p>Lấy phân thức thứ nhất trừ phân thức thứ hai; dấu trừ đổi cả hai hạng tử của kết quả thứ hai. Còn lại <strong>\(8-\sqrt5\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 2 · Đếm theo giá trị rồi vẽ biểu đồ cột</h3>
      <p><strong>a)</strong> Có <strong>6 giá trị khác nhau: 5, 6, 7, 8, 9 và 10</strong>. Một điểm xuất hiện nhiều lần vẫn chỉ là một giá trị khác nhau.</p>
      <p><strong>b)</strong> Đếm số lần xuất hiện của từng điểm. Chẳng hạn, điểm 7 xuất hiện ở năm hàng lần lượt 2, 0, 1, 3 và 2 lần, tổng cộng 8 lần.</p>
      <table>
        <thead><tr><th scope="col">Điểm</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th><th scope="col">8</th><th scope="col">9</th><th scope="col">10</th></tr></thead>
        <tbody><tr><th scope="row">Tần số</th><td>4</td><td>7</td><td>8</td><td>7</td><td>3</td><td>1</td></tr></tbody>
      </table>
      <p>Kiểm tra: \(4+7+8+7+3+1=30\), đúng bằng số ô \(5\cdot6\) trong bảng gốc.</p>
      <p><strong>c)</strong> Trục ngang ghi điểm, trục dọc ghi tần số. Vẽ các cột rộng bằng nhau; chiều cao mỗi cột bằng tần số chứ không phải bằng điểm.</p>
      <figure class="exam-diagram">
        <svg viewBox="0 0 283 186" role="img" aria-label="Biểu đồ tần số điểm Toán: điểm 5 có 4 học sinh, điểm 6 có 7, điểm 7 có 8, điểm 8 có 7, điểm 9 có 3, điểm 10 có 1.">
          <path d="M39 119H264 M39 93H264 M39 67H264 M39 41H264" fill="none" stroke="#c5d3d9"/>
          <path d="M39 29V145H267" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <g fill="#a8d7ca" stroke="#096f70" stroke-width="1.2"><rect x="48" y="93" width="22" height="52"/><rect x="85" y="54" width="22" height="91"/><rect x="122" y="41" width="22" height="104"/><rect x="159" y="54" width="22" height="91"/><rect x="196" y="106" width="22" height="39"/><rect x="233" y="132" width="22" height="13"/></g>
          <g fill="#183541" font-size="12" text-anchor="end"><text x="33" y="149">0</text><text x="33" y="123">2</text><text x="33" y="97">4</text><text x="33" y="71">6</text><text x="33" y="45">8</text></g>
          <g fill="#183541" font-size="12" text-anchor="middle"><text x="59" y="88">4</text><text x="96" y="49">7</text><text x="133" y="36">8</text><text x="170" y="49">7</text><text x="207" y="101">3</text><text x="244" y="127">1</text><text x="59" y="160">5</text><text x="96" y="160">6</text><text x="133" y="160">7</text><text x="170" y="160">8</text><text x="207" y="160">9</text><text x="244" y="160">10</text></g>
          <g fill="#183541" font-size="12"><text x="22" y="18">Tần số (học sinh)</text><text x="237" y="178">Điểm</text></g>
        </svg>
        <figcaption>Cột điểm 7 cao nhất; cột điểm 10 thấp nhất.</figcaption>
      </figure>
    </section>

    <section>
      <h3>Câu 3 · Nhân phần trăm với đúng nhóm học sinh</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 25% tính trên số nam sinh, còn 20% tính trên số nữ sinh. Không nhân cả hai tỉ lệ với sĩ số 35.</p></div>
      <p>Gọi x và y là số nam sinh và nữ sinh, với x, y là số nguyên dương. Sĩ số cho \(x+y=35\); số học sinh không cận thị cho \(x/4+y/5=8\). Nhân phương trình thứ hai với 20 thì được \(5x+4y=160\). Lấy phương trình này trừ \(4(x+y)=140\), được \(x=20\), suy ra \(y=15\).</p>
      <p>Vậy lớp có <strong>20 nam sinh và 15 nữ sinh</strong>. Kiểm tra: \(20+15=35\), và số không cận thị là \(20/4+15/5=5+3=8\).</p>
    </section>

    <section>
      <h3>Câu 4 · Tách các mức giá trước khi cộng tiền</h3>
      <p>Theo cách hiểu của đề, các sản phẩm có cùng giá niêm yết x nghìn đồng. Sản phẩm thứ nhất giá x; thứ hai giá \(x-10\); thứ ba giá \(0{,}9x\). Từ thứ 4 đến thứ 13 có <strong>10 sản phẩm</strong>, mỗi sản phẩm giá \(0{,}8x\). Tổng tiền tính theo nghìn đồng là:</p>
      \[\begin{aligned}
      x+(x-10)+0{,}9x+10\cdot0{,}8x&=1298,\\
      10{,}9x-10&=1298.
      \end{aligned}\]
      <p>Suy ra \(10{,}9x=1308\), tức \(x=120\), lớn hơn 10 nên giá sau giảm vẫn dương. Giá niêm yết là <strong>120 000 đồng</strong> một sản phẩm.</p>
      <p>Kiểm tra theo từng mức: \(120+110+108+10\cdot96=1298\) nghìn đồng.</p>
    </section>

    <section>
      <h3>Câu 5 · Dùng tiếp tuyến, đường kính và hiệu hai diện tích</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 280 211" role="img" aria-label="Từ A kẻ hai tiếp tuyến AM và AN đến đường tròn tâm O. OA cắt MN tại I. MB là đường kính, AB cắt đường tròn lần nữa tại C. Tô tứ giác OINB.">
          <path d="M100 109H137.5V173.952H62.5Z" fill="#d5eee5"/>
          <circle cx="100" cy="109" r="75" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M137.5 44.048 250 109 137.5 173.952 M100 109H250 M137.5 44.048V173.952H62.5L137.5 44.048 M62.5 173.952 250 109" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M137.5 44.048 169.643 136.837 137.5 173.952" fill="none" stroke="#096f70" stroke-width="1.5"/>
          <path d="M129.5 109V101H137.5 M129.5 173.952V165.952H137.5" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="131" y="34">M</text><text x="256" y="113">A</text><text x="139" y="193">N</text><text x="49" y="187">B</text><text x="89" y="103">O</text><text x="126" y="124">I</text><text x="175" y="150">C</text></g>
          <g fill="#183541"><circle cx="100" cy="109" r="2.3"/><circle cx="250" cy="109" r="2.3"/><circle cx="137.5" cy="109" r="2.3"/><circle cx="137.5" cy="44.048" r="2.3"/><circle cx="137.5" cy="173.952" r="2.3"/><circle cx="62.5" cy="173.952" r="2.3"/><circle cx="169.643" cy="136.837" r="2.3"/></g>
        </svg>
        <figcaption>Tứ giác OINB tô màu là phần còn lại của tam giác MBN sau khi bỏ tam giác MOI.</figcaption>
      </figure>
      <h4>a) Nhận ra đường trung trực</h4>
      <p>\(OM=ON\) là hai bán kính, \(AM=AN\) là hai tiếp tuyến từ A. Vậy O và A đều cách đều M, N, nên OA là đường trung trực của MN. Do đó <strong>\(OA\perp MN\) tại I và \(IM=IN\)</strong>.</p>
      <h4>b) Đọc đường kính MB theo hai cách</h4>
      <p>Vì OM nằm trên MB và \(AM\perp OM\), tam giác AMB vuông tại M. Mặt khác \(\angle MCB=90^\circ\) vì là góc nội tiếp chắn đường kính MB. Vậy C là chân đường cao từ M xuống cạnh huyền AB, nên C nằm giữa A và B.</p>
      <p>Hai tam giác ACM và AMB đồng dạng: cùng góc A, góc vuông tại C ứng với góc vuông tại M. Từ \(AC/AM=AM/AB\), suy ra <strong>\(AM^2=AC\cdot AB\)</strong>.</p>
      <p>Góc CNA là góc giữa tiếp tuyến NA và dây NC. Theo định lý góc tạo bởi tiếp tuyến và dây cung, góc này bằng góc nội tiếp CMN cùng chắn cung nhỏ CN. Vậy <strong>\(\angle CMN=\angle CNA\)</strong>.</p>
      <h4>c) Tính tam giác lớn rồi trừ phần thừa</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(OA=2R\) cho góc đặc biệt trong tam giác vuông OMA. Từ đó tính OI và MI, rồi dùng \(MN=2MI\) trong tam giác MBN.</p></div>
      <ol>
        <li>\(\cos\angle MOA=OM/OA=1/2\), nên góc MOA bằng \(60^\circ\). Trong tam giác vuông OIM, \(OI=R/2\) và \(MI=R\sqrt3/2\). Do I là trung điểm MN, \(MN=R\sqrt3\).</li>
        <li>Tam giác MBN vuông tại N vì MB là đường kính. Pythagore cho \(BN^2=(2R)^2-(R\sqrt3)^2=R^2\), nên \(BN=R\). Diện tích tam giác là <strong>\(S_{MBN}=\frac{\sqrt3}{2}R^2\)</strong>.</li>
        <li>O nằm trên MB, I nằm trên MN. Cắt bỏ tam giác MOI có diện tích \(\frac12\cdot OI\cdot MI=\frac{\sqrt3}{8}R^2\) khỏi tam giác MBN:</li>
      </ol>
      \[S_{OINB}=\frac{\sqrt3}{2}R^2-\frac{\sqrt3}{8}R^2=\boxed{\frac{3\sqrt3}{8}R^2}.\]
      <p>Kiểm tra bằng hình thang: \(OI\parallel NB\) vì cả hai vuông góc MN. Hai đáy dài \(R/2\), R; chiều cao \(IN=R\sqrt3/2\), cho cùng diện tích.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(\sqrt{13-4\sqrt{10}}\).</li>
        <li>Dựa vào bảng ở Câu 2, có bao nhiêu bạn đạt từ 8 điểm trở lên?</li>
        <li>Giữ hình Câu 5. Nếu \(R=4\) cm, tính diện tích tứ giác OINB.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(13-4\sqrt{10}=(\sqrt5-2\sqrt2)^2\). Vì \(\sqrt5<2\sqrt2\), căn bằng \(2\sqrt2-\sqrt5\).</li>
          <li>Cộng tần số của 8, 9 và 10: \(7+3+1=11\) bạn.</li>
          <li>\(\frac{3\sqrt3}{8}\cdot4^2=6\sqrt3\) cm².</li>
        </ol>
      </details>
    </section>
  `;
}
