// THPT Lương Thế Vinh (TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · Đề lẻ · 2025–2026.
function g9LuongTheVinhWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THPT Lương Thế Vinh · Đề lẻ</h2>
    <p>Làm đề trước rồi đối chiếu. PDF gốc có hai trang Đề lẻ và hai trang đáp án. Dòng hướng dẫn có nhắc “ĐỀ CHẴN/LẺ”, nhưng tệp này không có Đề chẵn.</p>

    <section>
      <h3>Câu 1 · Gộp các căn cùng loại và giải phương trình tích</h3>
      <h4>a) Đưa các căn về cùng phần căn</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Số dưới căn đều là 3 nhân với một số chính phương. Tách số chính phương ra khỏi căn rồi mới gộp các hệ số.</p></div>
      <p>Vì \(108=36\cdot3\), \(192=64\cdot3\) và \(27=9\cdot3\), ba căn tương ứng là \(6\sqrt3\), \(8\sqrt3\) và \(3\sqrt3\). Giữ cả hệ số và dấu ở trước mỗi căn:</p>
      \[(5-6+2\cdot8-3\cdot3)\sqrt3=\boxed{6\sqrt3}.\]
      <h4>b) Cho từng thừa số bằng 0</h4>
      <p>Tích \((3x-21)(\tfrac12x+4)\) bằng 0 khi có ít nhất một thừa số bằng 0. Không chia hai vế cho một thừa số vì có thể làm mất nghiệm.</p>
      <ul>
        <li>\(3x-21=0\) cho \(3x=21\), nên \(x=7\).</li>
        <li>\(\tfrac12x+4=0\) cho \(\tfrac12x=-4\), nên \(x=-8\).</li>
      </ul>
      <p>Thế 7 thì thừa số đầu bằng 0; thế \(-8\) thì thừa số sau bằng 0. Vậy <strong>tập nghiệm là \(\{-8;7\}\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 2 · Dùng tổng phần tăng để tìm sản lượng tháng thứ nhất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 15% và 20% được tính trên sản lượng tháng thứ nhất của <em>từng tổ</em>, không phải trên tổng 800 của cả hai tổ.</p></div>
      <p>Gọi x và y lần lượt là số chi tiết tổ một và tổ hai làm được trong tháng thứ nhất (x, y là số nguyên dương). Theo đề, \(x+y=800\). Tháng thứ hai các tổ làm được lần lượt \(1{,}15x\) và \(1{,}20y\), nên \(1{,}15x+1{,}20y=945\).</p>
      <p>Trừ phương trình tổng tháng thứ nhất khỏi phương trình tháng thứ hai. Ta được phương trình tính riêng phần tăng:</p>
      \[0{,}15x+0{,}20y=945-800=145.\]
      <p>Nếu cả hai tổ đều tăng 15%, tổng phần tăng sẽ là \(0{,}15(x+y)=120\). Trừ 120 khỏi 145 thì còn đúng phần 5% tăng thêm của tổ hai. Do đó \(0{,}05y=25\), suy ra \(y=500\), rồi \(x=800-500=300\).</p>
      <p><strong>Tháng thứ nhất: tổ một 300 chi tiết, tổ hai 500 chi tiết.</strong> Kiểm tra tháng thứ hai: tổ một làm 345, tổ hai làm 600; cộng lại đúng 945.</p>
    </section>

    <section>
      <h3>Câu 3 · Cộng khoảng cách ban đầu với quãng đường xe đã đi</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 295 98" role="img" aria-label="Xe đi từ bến về phía Quy Nhơn, ra xa bưu điện Huế. Từ xe đến bến là 50x kilômét; từ bến đến bưu điện là 4 kilômét.">
          <path d="M254 50H23 M23 50L33 45 M23 50L33 55" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M50 50H171" fill="none" stroke="#096f70" stroke-width="3"/>
          <g fill="#183541" font-size="14"><text x="33" y="25">Hướng Quy Nhơn</text><text x="85" y="43">50x km</text><text x="196" y="43">4 km</text><text x="39" y="74">Xe</text><text x="149" y="74">Bến xe</text><text x="198" y="74">Bưu điện Huế</text></g>
          <g fill="#183541"><circle cx="50" cy="50" r="3"/><circle cx="171" cy="50" r="3"/><circle cx="254" cy="50" r="3"/></g>
        </svg>
        <figcaption>Sơ đồ không theo tỉ lệ. Khi xe chạy, bến xe nằm giữa xe và bưu điện trên sơ đồ của đề.</figcaption>
      </figure>
      <p><strong>a)</strong> Sau x giờ xe đi thêm \(50x\) km. Ngay lúc xuất phát xe đã cách bưu điện 4 km và đang đi ra xa, nên khoảng cách là <strong>\(y=4+50x\)</strong> (km), với \(x\ge0\) trong thời gian xe chạy theo mô hình của đề. Kiểm tra: \(x=0\) cho \(y=4\).</p>
      <p><strong>b)</strong> Thay \(y=104\) được \(4+50x=104\), hay \(50x=100\). Suy ra <strong>\(x=2\) giờ</strong>. Sau 2 giờ xe đi được 100 km tính từ bến, nên cách bưu điện 104 km.</p>
    </section>

    <section>
      <h3>Câu 4 · Lấy đúng phần diện tích của hình tròn</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 232 143" role="img" aria-label="Hình quạt AOB có bán kính 25 xentimét và góc ở tâm 130 độ; phần diện tích cần tính được tô màu.">
          <path d="M116 109 43.495 75.191 A80 80 0 0 1 188.505 75.191Z" fill="#d5eee5" stroke="#096f70" stroke-width="1.7"/>
          <path d="M94.249 98.857 A24 24 0 0 1 137.751 98.857" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="29" y="81">A</text><text x="194" y="81">B</text><text x="110" y="127">O</text><text x="99" y="77">130°</text><text x="48" y="106">25 cm</text></g>
        </svg>
        <figcaption>Góc 130° chiếm \(130/360\) của một vòng, nên lấy đúng phần đó của diện tích hình tròn.</figcaption>
      </figure>
      <p>Đề cho bán kính 25 cm, không phải đường kính. Giữ nguyên \(\pi\) theo máy tính, chỉ làm tròn ở kết quả cuối:</p>
      \[S=\frac{130}{360}\cdot\pi\cdot25^2\approx709{,}0400086\ \text{cm}^2.\]
      <p>Đáp số: <strong>709,04 cm²</strong>. Có thể kiểm tra nhanh: 130° lớn hơn một phần ba vòng (120°) và nhỏ hơn nửa vòng (180°), nên diện tích phải nằm giữa \(625\pi/3\) và \(625\pi/2\).</p>
    </section>

    <section>
      <h3>Câu 5(a) · Nhận ra đường tròn đường kính OA và đường trung trực BC</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Bán kính vuông góc với tiếp tuyến tại tiếp điểm. Hai góc vuông cùng nhìn đoạn OA gợi ý một đường tròn có đường kính OA.</p></div>
      <p>Vì \(AB\perp OB\) và \(AC\perp OC\), hai tam giác OBA và OCA đều vuông. Gọi J là trung điểm OA. Tính chất trung điểm cạnh huyền cho \(JB=JO=JA\) và \(JC=JO=JA\). Vậy O, B, A, C cùng nằm trên đường tròn tâm J, đường kính OA.</p>
      <p>Mặt khác, \(OB=OC=R\), còn \(AB=AC\) vì là hai tiếp tuyến kẻ từ A. Hai điểm khác nhau O và A đều cách đều B, C, nên <strong>OA là đường trung trực của BC</strong>. Gọi H là giao điểm của OA và BC.</p>
    </section>

    <section>
      <h3>Câu 5(b) · Tìm CD bằng đường trung bình</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 285 185" role="img" aria-label="Đường tròn tâm O có đường kính BD. Hai tiếp tuyến AB và AC gặp nhau tại A. BC vuông góc OA tại H. D, C, E thẳng hàng trên đường song song OA; OE vuông góc BD.">
          <path d="M90 86H250L210 155.282H130Z" fill="#e6f4ef"/>
          <circle cx="90" cy="86" r="80" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M50 155.282 130 16.718 250 86 130 155.282V16.718 M90 86H250L210 155.282H50 M90 86 130 155.282" fill="none" stroke="#334d5b" stroke-width="1.55"/>
          <path d="M90 86 210 155.282 M250 86 130 155.282" fill="none" stroke="#096f70" stroke-width="1.85"/>
          <path d="M122 86V78H130 M94 79.072 100.928 83.072 96.928 90" fill="none" stroke="#334d5b" stroke-width="1.1"/>
          <g fill="#183541" font-size="14"><text x="131" y="16">B</text><text x="128" y="174">C</text><text x="35" y="165">D</text><text x="214" y="165">E</text><text x="75" y="82">O</text><text x="136" y="80">H</text><text x="255" y="91">A</text></g>
          <g fill="#183541"><circle cx="90" cy="86" r="2.3"/><circle cx="130" cy="86" r="2.3"/></g>
        </svg>
        <figcaption>OH nối hai trung điểm của BD và BC. Ở ý (c), hai đường chéo OE và AC được tô đậm.</figcaption>
      </figure>
      <p>Trong tam giác BCD, O là trung điểm BD và H là trung điểm BC. Do đó OH là đường trung bình: \(OH\parallel CD\) và \(CD=2OH\). Vì O, H, A thẳng hàng, suy ra <strong>\(OA\parallel CD\)</strong>.</p>
      <p>Trong tam giác OBA vuông tại B, H là chân đường cao xuống cạnh huyền OA. Theo đề \(OA=2R\), nên \(\cos\angle BOA=OB/OA=1/2\). Tam giác OBH vuông tại H có cùng góc tại O, do đó \(OH=OB\cdot\tfrac12=R/2\).</p>
      <p>Vậy \(CD=2OH=R\), tức <strong>5 cm</strong>. Kiểm tra: CD là dây không qua tâm nên ngắn hơn đường kính BD dài 10 cm.</p>
    </section>

    <section>
      <h3>Câu 5(c) · Chứng minh hai đường chéo của hình thang bằng nhau</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đã có OA song song CE. Để chứng minh hình thang cân, có thể so sánh hai đường chéo OE và AC qua hai tam giác vuông; không cần tính cạnh AE.</p></div>
      <ol>
        <li><strong>Xác định vị trí E.</strong> Vì BD là đường kính, \(\angle BCD=90^\circ\). Trong tam giác BCD, \(\cos\angle BDC=CD/BD=1/2\), nên \(\angle ODC=60^\circ\). Đường trung trực của BD đi qua O và vuông góc BD, nên tam giác DOE vuông tại O. Góc tại D của tam giác này phải nhọn, do đó E nằm trên tia DC (nếu ở tia đối thì góc tại D là \(120^\circ\)).</li>
        <li><strong>So sánh hai đường chéo.</strong> Từ \(DO/DE=\cos60^\circ=1/2\), suy ra \(DE=2R=OA\). Vì \(DC=R\), thứ tự trên tia là D, C, E. Tam giác DOE vuông tại O và tam giác OCA vuông tại C có cạnh huyền \(DE=OA\) và cạnh góc vuông \(DO=OC=R\). Hai tam giác bằng nhau theo cạnh huyền – cạnh góc vuông, nên \(OE=AC\).</li>
        <li><strong>Kết luận đúng tứ giác.</strong> Hai đáy OA và CE song song, cùng chiều từ O đến A và từ C đến E theo hướng của đường trung bình OH. Vì vậy OAEC là hình thang, với hai đường chéo OE và AC bằng nhau. Suy ra <strong>OAEC là hình thang cân</strong>.</li>
      </ol>
      <p>Kiểm tra: \(CE=DE-DC=R\), bằng nửa OA. Mỗi đường chéo dài \(\sqrt{(2R)^2-R^2}=R\sqrt3\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(2\sqrt{48}-\sqrt{75}\).</li>
        <li>Hai tổ làm 600 sản phẩm tháng đầu. Tháng sau tổ một tăng 10%, tổ hai tăng 20%, tổng lên 690. Hỏi tháng đầu mỗi tổ làm bao nhiêu?</li>
        <li>Từ A kẻ tiếp tuyến AC đến đường tròn tâm O. Biết \(OA=12\) cm và bán kính \(OC=6\) cm. Tính AC.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(\sqrt{48}=4\sqrt3\), \(\sqrt{75}=5\sqrt3\), nên kết quả là \(3\sqrt3\).</li>
          <li>Nếu cả hai cùng tăng 10% thì tăng 60. Phần vượt thêm là \(90-60=30\), bằng 10% sản lượng tháng đầu của tổ hai. Vậy mỗi tổ làm 300 sản phẩm tháng đầu.</li>
          <li>\(OC\perp AC\), nên \(AC=\sqrt{12^2-6^2}=6\sqrt3\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
