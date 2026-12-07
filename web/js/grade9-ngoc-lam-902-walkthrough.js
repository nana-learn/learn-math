// Mã đề 902: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9NgocLam902Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngọc Lâm, mã 902</h2>
    <p>Làm đề trên giấy trước. Khi chữa, hãy đọc phần <strong>Bắt đầu từ đâu?</strong>, dừng lại để đoán bước tiếp theo, rồi mới đối chiếu. Nếu bài làm khác lời giải, tìm dòng đầu tiên hai cách làm cho kết quả khác nhau.</p>

    <section>
      <h3>Bài I.1 · Đưa các căn về cùng phần dưới dấu căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả ba căn đều có thể viết theo \(\sqrt2\). Ở hạng giữa, mẫu dưới dấu căn là 9 nên khi lấy căn mẫu trở thành 3.</p></div>
      <p><strong>Bước 1. Rút gọn từng căn.</strong> Vì \(18=9\cdot2\) và \(32=16\cdot2\), ta có \(\sqrt{18}=3\sqrt2\), \(\sqrt{32}=4\sqrt2\). Ngoài ra \(\sqrt{2/9}=\sqrt2/3\).</p>
      <p><strong>Bước 2. Nhân hệ số ngoài căn rồi gom.</strong> Hạng giữa là \(-36\cdot\sqrt2/3=-12\sqrt2\). Vậy:</p>
      \[3\sqrt2-12\sqrt2+4\sqrt2=(3-12+4)\sqrt2=-5\sqrt2.\]
      <p><strong>Kiểm tra dấu:</strong> Hai hạng dương cộng lại là \(7\sqrt2\), nhỏ hơn \(12\sqrt2\) bị trừ, nên kết quả âm.</p>
    </section>

    <section>
      <h3>Bài I.2 · Bỏ mẫu mà không làm mất hai hạng ngoài phân thức</h3>
      <p><strong>Bước 1. Nhân cả hai vế với 20.</strong> 20 chia hết cho 5, 2 và 4. Vì 20 dương, chiều bất phương trình không đổi. Nhớ nhân cả hai hạng \(-x\) và \(3\) với 20:</p>
      \[\begin{aligned}
      4(2x-1)-20x+60&\le10(x+4)+5(x-3)\\
      -12x+56&\le15x+25\\
      31&\le27x.
      \end{aligned}\]
      <p><strong>Bước 2. Cô lập x.</strong> Chia hai vế cho 27 dương được \(31/27\le x\), tức <strong>\(x\ge31/27\)</strong>. Ở mốc \(x=31/27\), hai vế của đề cùng bằng \(19/9\), nên lấy cả mốc. Thử \(x=0\) cho vế trái \(14/5\) lớn hơn vế phải \(5/4\), đúng là không thỏa.</p>
    </section>

    <section>
      <h3>Bài I.3 · Điều kiện xác định quyết định nghiệm nào được nhận</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu ở vế phải đã là tích hai mẫu ở vế trái. Trước khi nhân để bỏ mẫu, loại \(x=1/2\) và \(x=-2\).</p></div>
      <p><strong>Bước 1. Nhân hai vế với \((2x-1)(x+2)\).</strong> Số nhân khác 0 trên miền đang xét. Phân thức thứ nhất ở vế trái còn \(2x(x+2)\); phân thức thứ hai còn \(-3(2x-1)\); vế phải còn \(3-x\).</p>
      <p><strong>Bước 2. Chuyển vế rồi phân tích thành tích.</strong> Nhớ dấu trừ đổi dấu cả hai hạng của \(3-x\):</p>
      \[\begin{aligned}
      2x(x+2)-3(2x-1)-(3-x)&=0\\
      2x^2+4x-6x+3-3+x&=0\\
      x(2x-1)&=0.
      \end{aligned}\]
      <p><strong>Bước 3. Kiểm tra từng giá trị.</strong> Tích bằng 0 cho \(x=0\) hoặc \(x=1/2\), nhưng \(x=1/2\) bị loại do làm mẫu bằng 0. Với \(x=0\), hai vế của <em>đề gốc</em> cùng bằng \(-3/2\). Vậy nghiệm duy nhất là <strong>\(x=0\)</strong>.</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay số vào A</h3>
      <p>Giá trị \(36\) thỏa \(x&gt;0,\ x\ne9\). Thay \(\sqrt{36}=6\) vào cả tử và mẫu, không thay \(\sqrt{x}\) bằng \(36\):</p>
      \[A(36)=\frac{6+2}{6}=\frac86=\frac43.\]
    </section>

    <section>
      <h3>Bài II.2 · Đổi dấu mẫu trước khi quy đồng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t&gt;0,\ t\ne3\). Ta có \(x-3\sqrt{x}=t^2-3t=t(t-3)\). Mẫu \(3-t\) ở phân thức thứ hai chỉ khác \(t-3\) một dấu trừ.</p></div>
      <p><strong>Bước 1. Viết tất cả theo cùng nhân tử \(t-3\).</strong> Vì \(3-t=-(t-3)\), hạng \(-7/(3-t)\) đổi thành <em>cộng</em> \(7/(t-3)\):</p>
      \[B=\frac{t+3}{t}+\frac7{t-3}-\frac{5t-9}{t(t-3)}.\]
      <p><strong>Bước 2. Quy đồng.</strong> Phân thức đầu thiếu \(t-3\); phân thức giữa thiếu \(t\). Nhân cả tử lẫn mẫu với nhân tử thiếu, rồi khai triển tử chung. Dấu trừ trước \((5t-9)\) cho \(-5t+9\):</p>
      \[\begin{aligned}
      (t+3)(t-3)+7t-(5t-9)&=t^2-9+7t-5t+9\\
                          &=t^2+2t=t(t+2).
      \end{aligned}\]
      <p><strong>Bước 3. Chỉ khử nhân tử khác 0.</strong> Chia tử và mẫu cho \(t\) vì \(t&gt;0\). Ta được \(B=(t+2)/(t-3)=(\sqrt{x}+2)/(\sqrt{x}-3)\). Vẫn giữ điều kiện ban đầu.</p>
      <p><strong>Tự kiểm tra dấu:</strong> Tại \(x=1\), đề gốc cho \(4-7/2-2=-3/2\). Phân thức rút gọn cho \((1+2)/(1-3)=-3/2\), khớp nhau.</p>
    </section>

    <section>
      <h3>Bài II.3 · Chia cho B bằng cách nhân với nghịch đảo</h3>
      <p><strong>Bước 1. Kiểm tra số chia.</strong> \(B=(t+2)/(t-3)\) có tử dương và mẫu khác 0, nên B xác định và khác 0. Ta dùng kết quả của ý 2 để tránh chia các biểu thức dài:</p>
      \[P=A:B=\frac{t+2}{t}\cdot\frac{t-3}{t+2}=\frac{t-3}{t}.\]
      <p><strong>Bước 2. Giải theo t rồi đổi về x.</strong> Nhân chéo \((t-3)/t=1/4\) được \(4(t-3)=t\), tức \(3t=12\), nên \(t=4\). Giá trị này thỏa điều kiện; \(x=t^2=16\), không phải 4.</p>
      <p><strong>Tự kiểm tra:</strong> Khi \(t=4\), A bằng \(6/4\), B bằng \(6/1\). Lấy A chia B đúng bằng \(1/4\).</p>
    </section>

    <section>
      <h3>Bài III · Nhận ra hai diện tích có một thừa số chung</h3>
      ${g9SolutionFigure("ngocLam902Expansion", "ABCD là hình ban đầu; AEFG là hình mới. Cạnh dài tăng 2 m theo chiều ngang và cạnh rộng tăng 3 m theo chiều dọc.")}
      <p><strong>Bước 1. Gọi chiều rộng cũ là \(w&gt;0\) mét.</strong> Chiều dài cũ là \(w+3\). Tăng chiều dài thêm 2 m cho \(w+5\); tăng chiều rộng thêm 3 m cho \(w+3\). Như vậy <em>chiều rộng mới bằng chiều dài cũ</em>.</p>
      <p><strong>Bước 2. Lấy diện tích mới trừ cũ và đặt thừa số chung.</strong> Cả hai tích đều chứa \(w+3\); không cần khai triển:</p>
      \[\begin{aligned}
      (w+5)(w+3)-w(w+3)&=100\\
      (w+3)[(w+5)-w]&=100\\
      5(w+3)&=100.
      \end{aligned}\]
      <p><strong>Bước 3. Quay lại kích thước ban đầu.</strong> \(w+3=20\) nên chiều rộng cũ là 17 m, chiều dài cũ là 20 m. Thử bằng kích thước mới 22 m × 20 m: \(22\cdot20-20\cdot17=100\;\text{m}^2\), đúng với đề.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Phân biệt mặt bàn và phần khăn rủ</h3>
      ${g9SolutionFigure("ngocLam902Tablecloth", "Khi trải khăn phẳng, OU = 80 cm là bán kính mặt bàn; UV = 15 cm là phần khăn thừa. Vành tô màu là phần rủ cần tính ở ý b.")}
      <h4>a) Đổi đường kính sang bán kính</h4>
      <p>Mặt bàn có đường kính 160 cm, nên bán kính là \(160/2=80\) cm. Diện tích mặt bàn xấp xỉ \(3{,}14\cdot80^2=20\,096\;\text{cm}^2\). Không dùng 160 trong công thức \(\pi r^2\), vì \(r\) là bán kính.</p>
      <h4>b) Lấy diện tích khăn trừ phần phủ mặt bàn</h4>
      <p><strong>Bước 1. Tìm bán kính ngoài.</strong> Bàn có bề dày không đáng kể. Khi trải phẳng, 15 cm phần rủ làm bán kính khăn tăng từ 80 lên \(80+15=95\) cm.</p>
      <p><strong>Bước 2. Tính hiệu, rồi làm tròn.</strong> Không lấy \(\pi\cdot15^2\): 15 cm chỉ là bề rộng của vành khuyên.</p>
      \[S_{\text{rủ}}\approx3{,}14(95^2-80^2)=3{,}14\cdot2625=8\,242{,}5\;\text{cm}^2.\]
      <p>Làm tròn đến hàng đơn vị được <strong>8 243 cm²</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Từ hai tiếp tuyến đến ba điểm thẳng hàng</h3>
      ${g9SolutionFigure("lam902", "A là điểm ngoài, B và C là tiếp điểm. O nằm trên đường kính BD, H là giao điểm AO và BC. N là giao điểm thứ hai của BM với đường tròn.")}
      <h4>a) Tìm đường tròn qua A, B, O, C</h4>
      <p><strong>Bắt đầu từ đâu?</strong> A ở ngoài đường tròn tâm O, nên đường tròn cần tìm không phải đường tròn ban đầu. Hai bán kính đến tiếp điểm vuông góc với tiếp tuyến: \(OB\perp AB\), \(OC\perp AC\). Vậy B và C cùng nhìn AO dưới góc vuông, nên cùng thuộc đường tròn đường kính AO. Cả A và O là hai đầu đường kính đó.</p>
      <h4>b) Chứng minh vuông góc rồi suy ra song song</h4>
      <p><strong>Bước 1. Tìm đường trung trực BC.</strong> \(AB=AC\) vì là hai tiếp tuyến từ A; \(OB=OC\) vì là hai bán kính. A và O đều cách đều B, C, nên AO là đường trung trực BC. Vậy \(AO\perp BC\) tại H.</p>
      <p><strong>Bước 2. Dùng BD là đường kính.</strong> Góc nội tiếp BCD chắn BD nên vuông. Do đó \(CD\perp BC\). Hai đường AO và CD cùng vuông góc BC, nên \(CD\parallel AO\).</p>
      <h4>c) Đổi mục tiêu “thẳng hàng” thành “cùng vuông góc”</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\angle BND=90^\circ\) vì BD là đường kính. Vì B, M, N thẳng hàng, ta đã có \(DN\perp BM\). Nếu chứng minh được \(DH\perp BM\), qua D chỉ có một đường vuông góc với BM: DH phải trùng DN.</p></div>
      ${g9SolutionFigure("ngocLamProjection", "Hai tam giác vuông BHM và HJD dùng chung đường thẳng JM. Tia HX song song BM chuyển góc ở M về H để so với góc DHJ.")}
      <p><strong>Bước 1. Kẻ đường phụ DJ.</strong> Gọi J là hình chiếu của D lên AO. B và D đối xứng qua O (trung điểm BD). Phép đối xứng tâm O biến đường BH thành đường DJ: ảnh phải đi qua D và vuông góc AO. Vì đường AO giữ nguyên qua phép đối xứng, H và J cũng đối xứng qua O. Do đó \(HJ=2OH\) và \(JD=HB\).</p>
      <p><strong>Bước 2. Dùng giả thiết trung điểm M để so cạnh.</strong> Trong tam giác vuông ABO, BH là đường cao xuống AO, nên \(HB^2=AH\cdot OH\). Vì M là trung điểm AH, ta có \(AH=2HM\), do đó:</p>
      \[HB^2=2HM\cdot OH=HM\cdot HJ\quad\Rightarrow\quad\frac{HB}{HM}=\frac{HJ}{JD}.\]
      <p><strong>Bước 3. Biến tỉ số thành góc.</strong> Trong tam giác BHM, \(HB/HM=\tan\angle BMH\); trong tam giác HJD, \(HJ/JD=\tan\angle HDJ\). Hai góc nhọn có tang bằng nhau nên \(\angle BMH=\angle HDJ\). Từ \(\angle HDJ+\angle DHJ=90^\circ\), suy ra \(\angle BMH+\angle DHJ=90^\circ\).</p>
      <p><strong>Bước 4. Đưa hai góc về cùng đỉnh H.</strong> Qua H vẽ tia HX cùng hướng với tia MB. Vì \(HX\parallel MB\), \(\angle XHJ=\angle BMH\). Tia HX hướng về phía B và tia HD hướng về phía D; hai tia cùng chếch về phía J nhưng nằm ở hai phía của đường AO, nên \(\angle XHD=\angle XHJ+\angle DHJ=90^\circ\). Vậy \(DH\perp HX\), cũng tức \(DH\perp BM\).</p>
      <p>Hai đường DH và DN cùng qua D và cùng vuông góc với BM, nên trùng nhau. Vậy <strong>D, H, N thẳng hàng</strong>. Không cần tính bất kỳ tọa độ nào của N.</p>
    </section>

    <section>
      <h3>Bài 5 · Đường chéo cố định: diện tích lớn nhất khi hai cạnh bằng nhau</h3>
      ${g9SolutionFigure("diagonal", "Đường chéo AC = 40 m là cạnh huyền của tam giác vuông ABC. Khi thay đổi hai cạnh góc vuông, tổng bình phương của chúng vẫn cố định.")}
      <p><strong>Bước 1. Dịch đường chéo thành một hệ thức.</strong> Gọi \(a,b&gt;0\) là hai cạnh (m). Theo Pythagore, \(a^2+b^2=40^2=1600\). Đại lượng cần làm lớn nhất lại là \(S=ab\), không phải \(a+b\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Bình phương \((a-b)^2\) chứa cả tổng \(a^2+b^2\) đã biết và tích \(ab\) đang cần. Khai triển sẽ nối hai dữ kiện đó.</p></div>
      <p><strong>Bước 2. Tìm cận trên và lúc đạt cận.</strong></p>
      \[2ab=a^2+b^2-(a-b)^2=1600-(a-b)^2\le1600.\]
      <p>Vậy \(S\le800\;\text{m}^2\). Dấu bằng chỉ xảy ra khi \((a-b)^2=0\), tức \(a=b\). Lúc đó \(2a^2=1600\), nên mỗi cạnh là \(\sqrt{800}=20\sqrt2\) m.</p>
      <p><strong>Bước 3. Phân biệt chính xác với làm tròn.</strong> Kích thước chính xác là <strong>\(20\sqrt2\) m × \(20\sqrt2\) m</strong> (mỗi cạnh khoảng 28,28 m). Theo yêu cầu làm tròn đến mét, báo khoảng <strong>28 m × 28 m</strong>. Đừng dùng 28 m để kiểm tra đường chéo bằng đúng 40 m: số 28 đã làm tròn.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Viết \(-4/(3-t)\) với mẫu \(t-3\). Dấu ở tử đổi thế nào?</li>
        <li>Khăn có bán kính 65 cm phủ bàn bán kính 50 cm. Tính diện tích phần rủ theo \(\pi\).</li>
        <li>Hình chữ nhật có đường chéo 10 m. Chứng minh diện tích không quá 50 m² và tìm kích thước đạt được.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Với \(t\ne3\), \(3-t=-(t-3)\), nên \(-4/(3-t)=4/(t-3)\).</li>
          <li>Lấy hiệu hai diện tích: \(\pi(65^2-50^2)=1725\pi\;\text{cm}^2\).</li>
          <li>\(2ab\le a^2+b^2=100\), nên \(ab\le50\). Dấu bằng khi \(a=b=5\sqrt2\) m.</li>
        </ol>
      </details>
    </section>
  `;
}
