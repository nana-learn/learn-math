// TH&THCS Tiên Dương · Giữa kỳ I Toán 8 · Đề 02 · 2026–2027.
function g8TienDuongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · TH&THCS Tiên Dương · Mã 02</h2>
    <p>Làm đề trước rồi đối chiếu. Khi chia đơn thức, trừ số mũ của <em>từng</em> biến. Ở bài hình, hãy ghi rõ tứ giác nào đang xét: cùng một đoạn có thể là cạnh của hình này nhưng là đường chéo của hình khác.</p>

    <section>
      <h3>Bài 1 · Chọn cách rút gọn theo dạng biểu thức</h3>
      <h4>a) Đặt nhân tử chung</h4>
      <p>Hai hạng tử đều chứa \(7x\). Đặt nhân tử chung để thấy phần x trong ngoặc triệt tiêu:</p>
      \[\begin{aligned}&7x^2-7x(x+3)\\&=7x\bigl[x-(x+3)\bigr]\\&=7x(-3)=\boxed{-21x}.\end{aligned}\]
      <p>Chú ý dấu trừ đứng trước cả \(x+3\). Thử \(x=1\) được \(7-28=-21\).</p>
      <h4>b) Hiệu nhân tổng</h4>
      <p>Hai ngoặc có cùng x và y, chỉ khác dấu. Dùng hiệu hai bình phương: \((x-y)(x+y)=x^2-y^2\). Nếu khai triển, \(+xy\) và \(-xy\) triệt tiêu.</p>
      <h4>c) Chia từng hạng tử, không bỏ mất y</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chia riêng từng hạng tử cho \(3x^2y^2\). Muốn phép chia xác định thì \(xy\ne0\).</p></div>
      <p>Ở hạng tử đầu, \(3:3=1\), \(x^4:x^2=x^2\), \(y^3:y^2=y\). Ở hạng tử thứ hai, thương là \(-3\). Vậy kết quả là <strong>\(x^2y-3\)</strong>.</p>
      <p><strong>Đối chiếu bản chấm:</strong> Bản chấm in \(x^2-3\), bỏ sót y. Nhân kết quả đúng với số chia để kiểm tra: \(3x^2y^2(x^2y-3)=3x^4y^3-9x^2y^2\), đúng tử thức.</p>
    </section>

    <section>
      <h3>Bài 2 · Giữ dấu khi cộng, đổi dấu khi trừ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Xếp theo phần biến \(x^3\), \(x^2y\), \(xy^2\) và hằng số. Chỉ các hạng tử cùng phần biến mới gộp được.</p></div>
      <p><strong>a)</strong> Trong \(M+N\), các cặp \(-x^3,+x^3\) và \(-x^2y,+x^2y\) triệt tiêu. Hai hạng tử \(xy^2\) cộng thành \(2xy^2\); các hằng số cho \(4-6=-2\). Vậy <strong>\(M+N=2xy^2-2\)</strong>.</p>
      <p><strong>b)</strong> Tính \(N-M\), không phải \(M-N\). Đổi dấu mọi hạng tử của M, rồi cộng với N:</p>
      \[\begin{aligned}
      -M&=-xy^2+x^2y+x^3-4,\\
      N-M&=2x^3+2x^2y-10.
      \end{aligned}\]
      <p>Kiểm tra bằng phép ngược: cộng lại với M được \(x^3+xy^2+x^2y-6\), đúng N.</p>
    </section>

    <section>
      <h3>Bài 3 · Xem bậc hai có triệt tiêu hay không</h3>
      <h4>a) Phân phối 4 vào ngoặc</h4>
      <p>Vế trái thành \(4x^2-4x-4x^2-12=-4x-12\). Giải \(-4x-12=0\) được <strong>\(x=-3\)</strong>. Thử: \(-4(-3)-12=0\).</p>
      <h4>b) Giữ cả hai nghiệm của phương trình bình phương</h4>
      <p>\((x-2)(x+2)=x^2-4\), nên \(x^2-4=5\), tức \(x^2=9\). Có hai nghiệm <strong>\(x=3\) và \(x=-3\)</strong>. Thay vào tích ban đầu lần lượt cho \(1\cdot5=5\) và \((-5)(-1)=5\).</p>
      <h4>c) Đổi dấu toàn bộ tích thứ hai</h4>
      <p>Hai biểu thức trong phép trừ lần lượt bằng \(x^2-4x+4\) và \(x^2+3x-40\). Vế trái là:</p>
      \[\begin{aligned}&(x^2-4x+4)-(x^2+3x-40)\\&=(-4-3)x+(4+40)\\&=-7x+44.\end{aligned}\]
      <p>Từ \(-7x+44=16\) suy ra \(-7x=-28\), hay <strong>\(x=4\)</strong>. Thử trong đề gốc: \(2^2-(-1)\cdot12=16\).</p>
    </section>

    <section>
      <h3>Bài 4 · Tính tiền đã trả trước khi tìm tiền còn lại</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giữ đơn vị nghìn đồng cho cả hai món. Mỗi số lượng chỉ nhân với đơn giá của đúng món đó.</p></div>
      <p><strong>a)</strong> x quyển vở giá \(13x\) nghìn đồng; y chiếc bút giá \(5y\) nghìn đồng. Tổng tiền dự định là <strong>\(13x+5y\) nghìn đồng</strong>.</p>
      <p><strong>b)</strong> Vở hết \(13\cdot20=260\) nghìn đồng, bút hết \(5\cdot12=60\) nghìn đồng. Lan trả \(260+60=320\) nghìn đồng, nên còn <strong>\(400-320=80\) nghìn đồng</strong>.</p>
      <p>Kiểm tra: \(320+80=400\). Đề hỏi tiền <em>còn lại</em>, không hỏi tổng số tiền đã trả.</p>
    </section>

    <section>
      <h3>Bài 5(a–b) · Nhận ra hình chữ nhật rồi dùng trung điểm</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 226 164" role="img" aria-label="Tam giác MNP vuông tại M, D là trung điểm NP. Các đoạn DE và DF vuông góc với MN và MP; hình chữ nhật MEDF được tô màu.">
          <path d="M54 85H126V139H54Z" fill="#d5eee5"/>
          <path d="M54 31V139H198Z M54 85H126V139" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M54 139 126 85 M54 85 126 139" fill="none" stroke="#096f70" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M54 131H62V139 M54 93H62V85 M118 139V131H126" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="43" y="23">N</text><text x="36" y="149">M</text><text x="203" y="146">P</text><text x="40" y="90">E</text><text x="128" y="79">D</text><text x="122" y="155">F</text></g>
          <g fill="#183541"><circle cx="54" cy="31" r="2.3"/><circle cx="54" cy="139" r="2.3"/><circle cx="198" cy="139" r="2.3"/><circle cx="54" cy="85" r="2.3"/><circle cx="126" cy="85" r="2.3"/><circle cx="126" cy="139" r="2.3"/></g>
        </svg>
        <figcaption>Vẽ D ở giữa NP, rồi hạ hai đường vuông góc xuống MN và MP. Hai nét đứt là hai đường chéo của MEDF.</figcaption>
      </figure>
      <p><strong>a)</strong> \(\angle EMF=90^\circ\) vì tam giác MNP vuông tại M; \(\angle MED=\angle MFD=90^\circ\) theo cách kẻ. Tứ giác có ba góc vuông là hình chữ nhật. Vậy <strong>MEDF là hình chữ nhật</strong>; hai đường chéo của nó bằng nhau nên <strong>\(MD=EF\)</strong>.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở ý b?</strong> D đã là trung điểm NP. Hãy xem đường DF có song song với cạnh còn lại của tam giác MNP để suy ra F là trung điểm hay không.</p></div>
      <p><strong>b)</strong> \(DF\parallel MN\) vì cả hai vuông góc với MP. Đường qua trung điểm D của NP song song MN cắt MP tại trung điểm, nên F là trung điểm MP. Tương tự, \(DE\parallel MP\) nên E là trung điểm MN; kết quả này sẽ dùng ở ý c.</p>
      <p>Trong MEDF, \(DE=MF\) và \(DE\parallel MF\). Do \(MF=FP\), suy ra \(DE=FP\) và \(DE\parallel FP\). Vậy <strong>EDPF là hình bình hành</strong> vì có một cặp cạnh đối vừa song song vừa bằng nhau.</p>
      <p><strong>Đối chiếu bản chấm:</strong> Nếu dùng tam giác MDP thì tam giác này cân tại <em>D</em>, không phải M: trung tuyến đến cạnh huyền cho \(DM=DP=NP/2\). Ở ý b cần \(FP=DE\); đoạn KF được dùng ở ý c, khi K đã được dựng.</p>
    </section>

    <section>
      <h3>Bài 5(c) · Chứng minh hai đáy song song rồi so sánh đường chéo</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 226 164" role="img" aria-label="K là chân đường cao MK và nằm giữa N, D. Hai đáy KD và EF của tứ giác EKDF được tô đậm; các nét đứt là đường chéo ED và KF.">
          <path d="M54 85 105.84 69.88 126 85V139Z" fill="#e6f4ef"/>
          <path d="M54 31V139H198Z M54 85 105.84 69.88 M126 85V139 M54 139 105.84 69.88" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M105.84 69.88 126 85 M54 85 126 139" fill="none" stroke="#096f70" stroke-width="2.1"/>
          <path d="M54 85H126 M105.84 69.88 126 139" fill="none" stroke="#9b451c" stroke-width="1.5" stroke-dasharray="4 3"/>
          <path d="M101.64 75.48 107.24 79.68 111.44 74.08" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="43" y="23">N</text><text x="36" y="149">M</text><text x="203" y="146">P</text><text x="40" y="90">E</text><text x="131" y="81">D</text><text x="122" y="155">F</text><text x="102" y="61">K</text></g>
          <g fill="#183541"><circle cx="54" cy="31" r="2.3"/><circle cx="54" cy="139" r="2.3"/><circle cx="198" cy="139" r="2.3"/><circle cx="54" cy="85" r="2.3"/><circle cx="126" cy="85" r="2.3"/><circle cx="126" cy="139" r="2.3"/><circle cx="105.84" cy="69.88" r="2.3"/></g>
        </svg>
        <figcaption>Đọc tứ giác theo thứ tự E, K, D, F. Hai đường chéo là ED và KF; không nhầm với hai cạnh bên EK và DF.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> E và F là trung điểm của hai cạnh trong tam giác MNP. Trước khi tìm đường chéo bằng nhau, hãy dùng đường trung bình EF để tìm cặp cạnh song song.</p></div>
      <ol>
        <li><strong>Xác định vị trí của K.</strong> Hạ đường cao từ góc vuông M thì K nằm trong NP. Trong hai tam giác vuông MKN và MKP, cạnh MK chung, còn \(MN&lt;MP\). Theo định lí Pythagore, \(KN^2=MN^2-MK^2&lt;MP^2-MK^2=KP^2\). Vậy K gần N hơn P, tức K nằm giữa N và D.</li>
        <li><strong>Nhận ra hình thang.</strong> E và F lần lượt là trung điểm MN và MP, nên \(EF\parallel NP\). Do K, D thuộc NP, suy ra \(EF\parallel KD\). Hơn nữa \(KD&lt;ND=NP/2=EF\), nên hai đáy khác nhau.</li>
        <li><strong>So sánh hai đường chéo.</strong> Tam giác MKP vuông tại K và F là trung điểm cạnh huyền MP. Do đó \(KF=MF=MP/2\). Lại có \(MF=DE\) theo tính chất hình chữ nhật, nên \(KF=DE\).</li>
      </ol>
      <p>Hình thang EKDF có hai đường chéo bằng nhau, nên <strong>EKDF là hình thang cân</strong>.</p>
    </section>

    <section>
      <h3>Bài 6 · Hoàn thành hai bình phương và kiểm tra dấu bằng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhìn \(9y^2\) và \(6xy\) để nhận ra \((x+3y)^2\). Dùng một phần \(x^2\) cho bình phương này, phần còn lại ghép với \(-6x\).</p></div>
      <p>Ta có \(x^2+6xy+9y^2=(x+3y)^2\) và \(x^2-6x=(x-3)^2-9\). Vậy:</p>
      \[\begin{aligned}A&=(x+3y)^2+(x-3)^2\\&\quad+2017\\&\ge2017.\end{aligned}\]
      <p>Hai bình phương cùng bằng 0 khi \(x=3\) và \(3+3y=0\), tức \(y=-1\). Thử lại trong đề gốc: \(18+9-18-18+2026=2017\).</p>
      <p>Vì giá trị 2017 đạt được, <strong>giá trị nhỏ nhất là 2017 tại \((x,y)=(3,-1)\)</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \((x-2)(x+2)=12\). Có bao nhiêu nghiệm?</li>
        <li>Giữ đơn giá ở Bài 4. Nếu Lan có 250 nghìn và mua 12 quyển vở, 8 chiếc bút, Lan còn bao nhiêu?</li>
        <li>Tìm giá trị nhỏ nhất của \(2x^2+9y^2-8x+6xy+25\) và bộ giá trị đạt được.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(x^2-4=12\), nên \(x^2=16\). Có hai nghiệm \(x=4\) và \(x=-4\).</li>
          <li>Trả \(13\cdot12+5\cdot8=196\) nghìn đồng, nên còn \(250-196=54\) nghìn đồng.</li>
          <li>Biểu thức bằng \((x+3y)^2+(x-4)^2+9\). Giá trị nhỏ nhất là 9 khi \(x=4\) và \(x+3y=0\), tức \(y=-\frac43\).</li>
        </ol>
      </details>
    </section>
  `;
}
