// Mã đề 901: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9NgocLam901Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngọc Lâm, mã 901</h2>
    <p>Thử đề trên giấy trước. Khi chữa, hãy dừng ở phần <strong>Bắt đầu từ đâu?</strong> để tự viết dòng tiếp theo. Nếu kết quả khác nhau, tìm dòng đầu tiên em làm khác và giải thích lại bước đó bằng lời của mình.</p>

    <section>
      <h3>Bài I.1 · Tách số chính phương ra khỏi căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả ba căn đều có thể đưa về \(\sqrt3\). Riêng hạng giữa, phải lấy căn của cả tử và mẫu: \(\sqrt{25}=5\), không phải 25.</p></div>
      <p><strong>Bước 1. Rút gọn từng căn.</strong> \(\sqrt{12}=2\sqrt3\), \(\sqrt{3/25}=\sqrt3/5\), \(\sqrt{75}=5\sqrt3\).</p>
      <p><strong>Bước 2. Giữ hệ số và dấu ngoài căn.</strong></p>
      \[\begin{aligned}
      \sqrt{12}-10\sqrt{3/25}+\sqrt{75}
        &=2\sqrt3-\frac{10}{5}\sqrt3+5\sqrt3\\
        &=(2-2+5)\sqrt3=5\sqrt3.
      \end{aligned}\]
      <p><strong>Tự kiểm tra:</strong> Hai hạng đầu triệt tiêu, nên kết quả phải đúng bằng căn cuối \(\sqrt{75}\).</p>
    </section>

    <section>
      <h3>Bài I.2 · Nhân từng số hạng để bỏ mẫu</h3>
      <p><strong>Bước 1. Chọn bội chung 12.</strong> Mẫu chỉ có 3 và 4, nên nhân cả hai vế với 12. Vì 12 dương, chiều bất phương trình giữ nguyên. Hai hạng \(-x\) và \(5\) không có mẫu viết ra nhưng vẫn phải nhân với 12:</p>
      \[\begin{aligned}
      4(x-2)-12x+60 &\le 3(x+4)+4(2x-5)\\
      -8x+52 &\le 11x-8\\
      60 &\le19x.
      \end{aligned}\]
      <p><strong>Bước 2. Cô lập x và đọc đúng chiều.</strong> Chia cho 19 dương, được \(60/19\le x\), tức <strong>\(x\ge60/19\)</strong>. Dấu cho phép bằng nên lấy cả mốc. Thử \(x=0\) vào đề: vế trái \(13/3\), vế phải \(-2/3\), không thỏa. Điều đó giúp phát hiện nếu em lỡ chọn nửa trục bên trái.</p>
    </section>

    <section>
      <h3>Bài I.3 · Loại nghiệm làm mẫu bằng 0</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Một trong các mẫu đã là tích hai mẫu còn lại. Có thể dùng tích đó để bỏ mẫu, nhưng trước hết phải loại \(x=1/2\) và \(x=-2\).</p></div>
      <p><strong>Bước 1. Nhân với mẫu chung.</strong> Nhân cả hai vế với \((2x-1)(x+2)\), khác 0 theo điều kiện. Chuyển vế phải sang trái:</p>
      \[2x(x+2)-(3-x)-3(2x-1)=0.\]
      <p><strong>Bước 2. Bỏ ngoặc và phân tích thành tích.</strong> Dấu trừ trước \((3-x)\) cho \(-3+x\):</p>
      \[\begin{aligned}
      2x^2+4x-3+x-6x+3&=0\\
      2x^2-x&=0\\
      x(2x-1)&=0.
      \end{aligned}\]
      <p><strong>Bước 3. Đối chiếu từng giá trị.</strong> Giá trị \(x=1/2\) làm mẫu bằng 0 nên bị loại. Giá trị \(x=0\) thỏa điều kiện; thế vào đề, hai vế đều bằng \(3/2\). Vậy nghiệm duy nhất là <strong>\(x=0\)</strong>.</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay số vào biểu thức A</h3>
      <p>Giá trị \(25\) thỏa \(x\ge0,\ x\ne9\). Thay \(\sqrt{25}=5\) vào <em>cả tử và mẫu</em>, nhưng giữ nguyên hai số cộng 3 và 1:</p>
      \[A(25)=\frac{5+3}{5+1}=\frac86=\frac43.\]
    </section>

    <section>
      <h3>Bài II.2 · Quy đồng theo hiệu hai bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhìn \(x-9\) và hai mẫu chứa căn. Đặt \(t=\sqrt{x}\), khi đó \(x=t^2\) và \(x-9=(t-3)(t+3)\). Giữ \(t\ge0,\ t\ne3\).</p></div>
      <p><strong>Bước 1. Bổ sung nhân tử thiếu.</strong> Mẫu \(t+3\) cần thêm \(t-3\); mẫu \(t-3\) cần thêm \(t+3\). Nhân cả tử lẫn mẫu với nhân tử ấy:</p>
      \[B=\frac{t^2+15+(t-3)-4(t+3)}{(t-3)(t+3)}.\]
      <p><strong>Bước 2. Thu gọn tử trước khi khử.</strong> Hạng cuối là \(-4t-12\); hằng số \(15-3-12\) vừa triệt tiêu. Tử còn:</p>
      \[t^2+t-4t=t^2-3t=t(t-3).\]
      <p><strong>Bước 3. Chia cả tử và mẫu cho \(t-3\).</strong> Chia được vì \(t\ne3\): \(B=t/(t+3)=\sqrt{x}/(\sqrt{x}+3)\). Sau khi rút gọn vẫn không được nhận lại \(x=9\).</p>
      <p><strong>Tự kiểm tra:</strong> \(x=0\) được phép. Khi ấy đề gốc cho \(-5/3+1/3+4/3=0\), đúng bằng giá trị của phân thức đã rút gọn.</p>
    </section>

    <section>
      <h3>Bài II.3 · Dùng kết quả ý trước rồi trả về x</h3>
      <p><strong>Bước 1. Nhân A với B đã rút gọn.</strong> Nhân tử \(t+3\) ở tử của A và mẫu của B triệt tiêu vì \(t+3&gt;0\):</p>
      \[P=\frac{t+3}{t+1}\cdot\frac{t}{t+3}=\frac{t}{t+1}.\]
      <p><strong>Bước 2. Giải theo t.</strong> Vì \(t+1&gt;0\), nhân chéo \(P=1/3\) cho \(3t=t+1\), tức \(2t=1\), \(t=1/2\). Số này không bị loại.</p>
      <p><strong>Bước 3. Đổi về x.</strong> \(t\) là căn của \(x\), nên \(x=t^2=1/4\), không phải \(1/2\). Kiểm tra với biểu thức đề bài: tại \(t=1/2\), A bằng \(7/3\); B đã rút gọn bằng \(1/7\). Tích bằng \(1/3\).</p>
    </section>

    <section>
      <h3>Bài III · Diện tích tăng là diện tích mới trừ cũ</h3>
      ${g9SolutionFigure("expanded", "ABCD là hình chữ nhật ban đầu, AEFG là hình mới. Chiều ngang tăng 3 m, chiều dọc tăng 2 m; phần thêm là hai dải và góc chung.")}
      <p><strong>Bước 1. Dùng dữ kiện “dài hơn 5 m”.</strong> Gọi \(w&gt;0\) là chiều rộng cũ; chiều dài cũ là \(w+5\). Rộng mới là \(w+2\); dài mới là \(w+5+3=w+8\).</p>
      <p><strong>Bước 2. Viết phương trình cho phần tăng 91 m².</strong></p>
      \[\begin{aligned}
      (w+8)(w+2)-w(w+5)&=91\\
      (w^2+10w+16)-(w^2+5w)&=91\\
      5w+16&=91.
      \end{aligned}\]
      <p>Hai hạng \(w^2\) mất đi vì lấy mới trừ cũ. Có thể kiểm tra bằng hình: hai dải thêm có diện tích \(3w\) và \(2(w+5)\); góc thêm là \(3\cdot2=6\), tổng cũng bằng \(5w+16\).</p>
      <p><strong>Bước 3. Giải và đối chiếu.</strong> \(w=75/5=15\) m, chiều dài \(w+5=20\) m. Diện tích mới trừ cũ là \(23\cdot17-20\cdot15=391-300=91\) m², khớp đề.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Dùng đúng bán kính của bàn và khăn</h3>
      ${g9SolutionFigure("ngocLam901Tablecloth", "Nhìn khăn khi trải phẳng: OU là bán kính mặt bàn; UV = 20 cm là phần khăn thừa bên ngoài. Vành tô màu là phần rủ.")}
      <h4>a) Diện tích mặt bàn</h4>
      <p>Đường kính 150 cm đi ngang qua cả mặt bàn. Bán kính bằng một nửa, \(r=75\) cm. Thay \(\pi\approx3{,}14\): \(S_{\text{bàn}}\approx3{,}14\cdot75^2=17\,662{,}5\;\text{cm}^2\). Làm tròn đến hàng đơn vị được <strong>17 663 cm²</strong>.</p>
      <h4>b) Diện tích phần khăn rủ</h4>
      <p><strong>Bước 1. Xác định bán kính ngoài.</strong> Bỏ qua bề dày bàn, khi trải phẳng, phần rủ 20 cm kéo dài bán kính thêm 20 cm. Vậy bán kính khăn là \(75+20=95\) cm.</p>
      <p><strong>Bước 2. Trừ diện tích được phủ trên bàn.</strong> Phần rủ là vành khuyên, không phải hình tròn bán kính 20 cm. Tính hiệu trực tiếp, không dùng diện tích bàn đã làm tròn ở ý a:</p>
      \[S_{\text{rủ}}\approx3{,}14(95^2-75^2)=3{,}14\cdot3400=10\,676\;\text{cm}^2.\]
    </section>

    <section>
      <h3>Bài IV.2 · Từ hai tiếp tuyến đến chứng minh thẳng hàng</h3>
      ${g9SolutionFigure("lam901", "S là điểm ngoài, A và B là tiếp điểm. B, O, D nằm trên một đường. N là giao điểm thứ hai của BM với đường tròn; J là điểm phụ dùng ở ý c.")}
      <h4>a) Tìm đường tròn qua S, A, B, O</h4>
      <p>Bán kính vuông góc tiếp tuyến, nên \(\angle SAO=\angle SBO=90^\circ\). Hai góc vuông cùng nhìn đoạn SO, vì vậy A và B thuộc đường tròn đường kính SO. Hai đầu S, O cũng nằm trên đó, nên bốn điểm cùng thuộc một đường tròn. Đây không phải đường tròn ban đầu tâm O.</p>
      <h4>b) Chứng minh hai đường cùng vuông góc AB</h4>
      <p><strong>Bước 1. Tìm đường trung trực.</strong> \(SA=SB\) vì là hai tiếp tuyến từ S, và \(OA=OB\) vì là hai bán kính. Cả S và O cách đều A, B, nên SO là đường trung trực của AB. Suy ra \(SO\perp AB\) tại H.</p>
      <p><strong>Bước 2. Dùng đường kính BD.</strong> Góc nội tiếp BAD chắn đường kính BD nên \(\angle BAD=90^\circ\), tức \(AD\perp AB\). Vì AD và SO là hai đường khác nhau cùng vuông góc AB, ta có \(AD\parallel SO\).</p>
      <h4>c) Đổi mục tiêu “thẳng hàng” thành “cùng vuông góc”</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\angle BND=90^\circ\) vì BD là đường kính. B, M, N thẳng hàng, nên \(DN\perp BM\). Chỉ cần chứng minh \(DH\perp BM\) thì DN và DH phải trùng nhau. Không cần tính vị trí N.</p></div>
      ${g9SolutionFigure("ngocLam901Projection", "Hai tam giác vuông BHM và HJD. DJ được kẻ vuông góc SO; tia HX song song BM giúp thấy hai góc cộng lại thành góc vuông.")}
      <p><strong>Bước 1. Tạo hai tam giác vuông để so sánh.</strong> Gọi J là hình chiếu của D lên đường thẳng SO. Vì D là ảnh của B qua phép đối xứng tâm O, chân chiếu J cũng là ảnh của H qua O. Do đó \(HJ=2OH\), \(JD=HB\).</p>
      <p><strong>Bước 2. Dùng giả thiết M là trung điểm.</strong> Trong tam giác OBS vuông tại B (SB là tiếp tuyến), BH là đường cao xuống OS, nên \(HB^2=OH\cdot HS\). Vì \(HS=2HM\), ta có:</p>
      \[HB^2=2OH\cdot HM=HJ\cdot HM\quad\Rightarrow\quad \frac{HB}{HM}=\frac{HJ}{JD}.\]
      <p><strong>Bước 3. Đổi tỉ số cạnh thành góc.</strong> Hai tỉ số trên lần lượt là \(\tan\angle BMH\) và \(\tan\angle HDJ\). Hai góc đều nhọn nên \(\angle BMH=\angle HDJ\). Trong tam giác HJD, \(\angle HDJ+\angle DHJ=90^\circ\), vậy \(\angle BMH+\angle DHJ=90^\circ\).</p>
      <p>Để thấy rõ vì sao hai đường vuông góc, vẽ qua H tia HX cùng hướng với tia MB. Vì HB vuông góc SO và M nằm bên phải H theo hình, tia HX chếch về phía J và về phía B của SO; còn HD chếch về phía J nhưng về phía đối diện. Tia HJ nằm giữa HX và HD. Ta có \(\angle XHJ=\angle BMH\) vì hai cặp tia cùng hướng, nên \(\angle XHD=\angle BMH+\angle DHJ=90^\circ\). Vì \(HX\parallel BM\), suy ra \(DH\perp BM\). Vậy DH và DN cùng qua D và cùng vuông góc BM, nên <strong>D, H, N thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Bể không nắp: biến thể tích cố định thành cận dưới diện tích</h3>
      ${g9SolutionFigure("tank", "ABCD là đáy; EFGH là miệng bể, không có nắp. Diện tích tính tiền gồm đáy và hai cặp mặt bên, không tính miệng.")}
      <p><strong>Bước 1. Dùng thể tích để còn một ẩn.</strong> Gọi \(w&gt;0\) là chiều rộng đáy (m), chiều dài là \(4w\), chiều cao là \(h\). Thể tích \(w\cdot4w\cdot h=400\) nên \(h=100/w^2\).</p>
      <p><strong>Bước 2. Cộng đúng năm mặt.</strong> Một đáy có diện tích \(4w^2\). Hai mặt bên hẹp có tổng \(2wh\), hai mặt bên dài có tổng \(2\cdot4wh\). Vì giá công tính theo m², chi phí nhỏ nhất khi diện tích này nhỏ nhất:</p>
      \[S=4w^2+2wh+8wh=4w^2+\frac{1000}{w}.\]
      <div class="idea"><p><strong>Vì sao tách \(1000/w\) thành hai phần?</strong> Ta cần một tích không đổi. Hạng \(4w^2\) chứa \(w^2\); hai hạng có mẫu \(w\) sẽ khử được \(w^2\) trong tích. Viết \(S=4w^2+500/w+500/w\).</p></div>
      <p><strong>Bước 3. Tìm cận dưới và điều kiện dấu bằng.</strong> Ba số hạng dương có tích \(4\cdot500\cdot500=1\,000\,000\). Theo bất đẳng thức trung bình cộng – trung bình nhân, tổng ít nhất là \(3\sqrt[3]{1\,000\,000}=300\), đạt khi ba hạng bằng nhau:</p>
      \[4w^2=\frac{500}{w}\quad\Rightarrow\quad w^3=125\quad\Rightarrow\quad w=5.\]
      <p><strong>Bước 4. Kiểm tra cận có đạt được.</strong> Với rộng 5 m, dài 20 m và cao 4 m, thể tích đúng 400 m³. Cả ba số hạng của S đều bằng 100, nên diện tích đúng bằng cận dưới 300 m². Vậy chiều rộng tối ưu là <strong>5 m</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((2x-1)/[(2x-1)(x+2)]\). Sau khi rút gọn, có được dùng \(x=1/2\) không?</li>
        <li>Một hình chữ nhật 12 m × 8 m tăng mỗi cạnh 1 m. Tìm diện tích tăng bằng cách tách hai dải và một góc.</li>
        <li>Trong ý IV.2c, vì sao chỉ cần chứng minh \(DH\perp BM\) để kết luận D, H, N thẳng hàng?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Rút được \(1/(x+2)\) nhưng vẫn loại \(x=1/2\) và \(x=-2\), vì chúng làm mẫu đề gốc bằng 0.</li>
          <li>Hai dải có diện tích \(12\cdot1\) và \(8\cdot1\); góc thêm \(1\cdot1\). Tổng \(12+8+1=21\) m².</li>
          <li>Do BD là đường kính và B, N, M thẳng hàng, \(DN\perp BM\). Qua D chỉ có một đường vuông góc với BM, nên DH trùng DN.</li>
        </ol>
      </details>
    </section>
  `;
}
