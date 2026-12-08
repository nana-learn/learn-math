// Đề giữa kỳ I Toán 8, TH&THCS Tây Hồ · năm học 2026–2027.
function g8TayHoWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · TH&THCS Tây Hồ</h2>
    <p>Hãy làm đề trước rồi đối chiếu từng bước. Ở Bài 5, thử thay kích thước tìm được vào tổng chiều dài hàng rào: không đạt điều kiện thì dù diện tích lớn đến đâu cũng không phải đáp án.</p>

    <section>
      <h3>Bài 1 · Tính riêng hệ số và phần biến</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Khi nhân các lũy thừa cùng cơ số, cộng số mũ; khi chia, trừ số mũ. Khi cộng, chỉ gộp các hạng tử có cùng phần biến.</p></div>
      <ol type="a">
        <li>Nhân hệ số và gộp lũy thừa: \(2x^3y\cdot3x^2y^2=6x^{3+2}y^{1+2}=6x^5y^3\).</li>
        <li>Phân phối \(xy^2\) vào cả hai hạng tử: \(xy^2(6x^3y+2xy)=6x^4y^3+2x^2y^3\). Chưa thể cộng hai hạng tử vì số mũ của x khác nhau.</li>
        <li>Chia từng hạng tử cho \(4xy\):
          \[\frac{10}{4}x-\frac84y+\frac14=\frac52x-2y+\frac14.\]
          Nếu tính giá trị của thương ban đầu thì cần \(xy\ne0\). Nhân kết quả với \(4xy\) sẽ thu lại \(10x^2y-8xy^2+xy\) đúng như đề. Bản chấm chép hệ số đầu là 12 nhưng kết quả \(\frac52x\) tương ứng với 10 trong đề.</li>
        <li>Trước hai ngoặc đều là dấu cộng, nên giữ nguyên dấu các hạng tử khi bỏ ngoặc. Thu gọn được \((5+4)x^2+(-2-10)xy+(3+7)=9x^2-12xy+10\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 2 · Rút gọn trước khi giải phương trình</h3>
      <ol type="a">
        <li>Thay \(x=2\) vào M: \(2^2-4\cdot2-5=4-8-5=-9\).</li>
        <li>Dùng bình phương của tổng và hiệu hai bình phương. Chú ý dấu trừ đổi dấu <em>cả</em> hai hạng tử trong \(x^2-4\):
          \[\begin{aligned}N&=(x^2+2x+1)-(x^2-4)=2x+5,\\ C&=(x^2-4x-5)+(2x+5)=x^2-2x.\end{aligned}\]</li>
        <li>Đặt \(x^2-2x=-2x+1\). Cộng \(2x\) ở cả hai vế được \(x^2=1\), nên <strong>\(x=1\) hoặc \(x=-1\)</strong>. Thử hai nghiệm: C lần lượt bằng \(-1\) và 3, cũng là các giá trị của \(-2x+1\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 3 · Tính quãng đường từng chặng rồi cộng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai chặng đều dùng \(s=vt\), nhưng có vận tốc và thời gian khác nhau. Km/h nhân với giờ cho kết quả tính bằng km.</p></div>
      <p><strong>a)</strong> Xe buýt đi được \(45(x+1)\) km, xe máy đi được \(40\left(x-\frac12\right)\) km. Tổng là \(45(x+1)+40\left(x-\frac12\right)\) km.</p>
      <p><strong>b)</strong> Khai triển và gộp: \(45x+45+40x-20=85x+25\). Với \(x=\frac32\), tổng quãng đường là \(85\cdot\frac32+25=\boxed{152{,}5\text{ km}}\).</p>
      <p><strong>Kiểm tra:</strong> Hai chặng kéo dài 2,5 giờ và 1 giờ, tương ứng với 112,5 km và 40 km. Cộng lại được 152,5 km.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Dùng góc ở đáy trước, góc kề cạnh bên sau</h3>
      <p>Hình thang cân có đáy AB, nên \(\angle B=\angle A=120^\circ\). Vì \(AB\parallel CD\), hai góc trong cùng phía theo đường cắt BC có tổng \(180^\circ\). Do đó \(\angle C=180^\circ-120^\circ=\boxed{60^\circ}\). Góc D cũng bằng \(60^\circ\), nên tổng bốn góc là \(360^\circ\).</p>
    </section>

    <section>
      <h3>Bài 4.2(a–b) · Từ vuông góc đến song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 314 152" role="img" aria-label="A và M lần lượt là trung điểm của FC và BC. H, D, M nằm trên đoạn ngang. Ba đường trung tuyến BA, FM và CH của tam giác BFC gặp nhau tại G">
          <path d="M25 124 155 24 285 124Z M155 24V124 M90 74H220V124 M90 124 155 74 M155 124 220 74" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M25 124 220 74 M90 74 285 124" fill="none" stroke="#096f70" stroke-width="1.7" stroke-dasharray="5 3"/>
          <path d="M155 115H164V124 M155 74H162V81H155 M213 124V117H220" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="13"><text x="150" y="18">B</text><text x="149" y="142">A</text><text x="291" y="129">C</text><text x="142" y="68">D</text><text x="216" y="142">E</text><text x="224" y="71">M</text><text x="85" y="142">K</text><text x="19" y="142">F</text><text x="79" y="68">H</text><text x="159" y="105">G</text></g>
          <g fill="#183541"><circle cx="25" cy="124" r="2.4"/><circle cx="90" cy="124" r="2.4"/><circle cx="155" cy="124" r="2.4"/><circle cx="220" cy="124" r="2.4"/><circle cx="285" cy="124" r="2.4"/><circle cx="155" cy="24" r="2.4"/><circle cx="155" cy="74" r="2.4"/><circle cx="220" cy="74" r="2.4"/><circle cx="90" cy="74" r="2.4"/><circle cx="155" cy="90.67" r="2.4"/></g>
        </svg>
        <figcaption>Dựng A, B, C, M, D, E trước; thêm K ở ý b và F, H, G ở ý c. Hai nét đứt giúp nhìn đường trung tuyến ở ý c.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết tên ba góc vuông từ giả thiết. Sau đó dùng các cạnh đối của hình chữ nhật để tìm một cặp cạnh vừa song song, vừa bằng nhau.</p></div>
      <p><strong>a)</strong> \(\angle DAE=90^\circ\) vì tam giác ABC vuông tại A. \(\angle ADM=\angle AEM=90^\circ\) theo cách kẻ MD, ME. Tứ giác có ba góc vuông là hình chữ nhật, nên ADME là hình chữ nhật.</p>
      <p><strong>b)</strong> Ta có \(DM\parallel AE\), \(DM=AE\); mà K, A, E thẳng hàng và \(AK=AE\). Vậy DM và KA song song, bằng nhau. Chúng là hai cạnh đối của tứ giác DMAK, nên DMAK là hình bình hành và \(KD\parallel AM\).</p>
      <p>Do \(DM\parallel KC\), DMCK là hình thang. Từ \(KD\parallel AM\) suy ra \(\angle DKC=\angle MAC\). M là trung điểm cạnh huyền BC nên \(MA=MC\), suy ra \(\angle MAC=\angle MCA\). Mà hai tia CA và CK trùng nhau, nên \(\angle MCA=\angle MCK\). Vậy hai góc kề đáy KC bằng nhau và <strong>DMCK là hình thang cân</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.2(c) · Dùng ba đường trung tuyến của tam giác BFC</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Từ \(FM\) và M là trung điểm BC, nhìn tam giác lớn BFC. Muốn cả G và H liên quan đến đường trung tuyến, hãy chứng minh A là trung điểm FC và H là trung điểm BF.</p></div>
      <ol>
        <li>Vì \(ME\parallel AB\) và M là trung điểm BC nên E là trung điểm AC. Chọn F trên tia AK khác A, tức K nằm giữa A và F. Do đó \(AF=AK+KF=2AK=2AE=AC\), suy ra A là trung điểm FC. Hai trung tuyến BA và FM cắt nhau ở G, nên G là trọng tâm tam giác BFC.</li>
        <li>Vì \(MD\parallel AC\) và M là trung điểm BC nên D là trung điểm BA. Trong tam giác BAF, đường qua D song song với AF cắt BF ở H, nên H là trung điểm BF.</li>
        <li>Vậy CH là trung tuyến thứ ba và đi qua G. Kết luận <strong>C, G, H thẳng hàng</strong>.</li>
      </ol>
      <p><strong>Lưu ý cách đọc đề:</strong> Điều kiện \(AK=KF\) trên tia AK cũng cho \(F=A\) nếu cho phép lấy điểm trùng A. Khi đó \(G=A\), \(H=D\) và kết luận không đúng. Hình trong hướng dẫn chấm dùng điểm F nằm sau K.</p>
    </section>

    <section>
      <h3>Bài 5 · Chỉ tính ba cạnh có hàng rào</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 300 157" role="img" aria-label="Hình chữ nhật có một cạnh dài dọc bờ tường không cần rào, còn ba cạnh có hàng rào gồm hai cạnh rộng x và một cạnh dài y">
          <path d="M57 41H245" stroke="#9b451c" stroke-width="6"/>
          <path d="M66 44V117H236V44" fill="#e1f1eb" stroke="#096f70" stroke-width="2.4"/>
          <g fill="#183541" font-size="14"><text x="151" y="27" text-anchor="middle">Bờ tường (không rào)</text><text x="42" y="84">x</text><text x="250" y="84">x</text><text x="151" y="140" text-anchor="middle">y</text></g>
        </svg>
        <figcaption>Mỗi cạnh vuông góc với tường dài x mét. Chỉ rào một cạnh song song với tường, dài y mét.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dùng ngân sách để tìm số mét hàng rào trước. Hãy viết \(x+x+y\) ngay trên hình để không bỏ sót một cạnh rộng.</p></div>
      <p>Với 3.000.000 đồng và giá 125.000 đồng/mét, bác An rào được \(3\,000\,000:125\,000=24\) m. Vậy \(2x+y=24\), suy ra \(y=24-2x\) với \(0&lt;x&lt;12\).</p>
      \[S=x(24-2x)=72-2(x-6)^2\le72.\]
      <p>Dấu bằng xảy ra khi \(x=6\) m và \(y=12\) m. Kích thước này dùng đúng \(2\cdot6+12=24\) m rào và có diện tích <strong>\(72\text{ m}^2\)</strong>, nên đây là giá trị lớn nhất.</p>
      <p><strong>Đối chiếu bản chấm:</strong> Bản chấm ghi đúng \(2x+y=24\) nhưng dòng sau viết \(y=24-x\), làm thiếu một cạnh rộng. Kích thước \(12\times12\) trong bản chấm cần tới 36 m rào, vượt ngân sách. Theo đề gốc, kết quả là 72 m².</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Thu gọn \((x+2)^2-(x-3)(x+3)\).</li>
        <li>Hình thang cân ABCD có \(AB\parallel CD\), góc A bằng \(112^\circ\). Tính góc C.</li>
        <li>Nếu có 32 m hàng rào để rào ba cạnh theo Bài 5, diện tích lớn nhất là bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(x^2+4x+4-(x^2-9)=4x+13\).</li>
          <li>Góc B bằng \(112^\circ\); góc C bằng \(180^\circ-112^\circ=68^\circ\).</li>
          <li>\(S=x(32-2x)=128-2(x-8)^2\). Lớn nhất là \(128\text{ m}^2\) khi rộng 8 m, dài 16 m; đúng \(8+8+16=32\) m rào.</li>
        </ol>
      </details>
    </section>
  `;
}
