// Đề cuối kỳ I THCS Dịch Vọng. Lời giải đặt sau hai trang đề gốc.
function g9DichVongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Dịch Vọng</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong>, rồi thử tự viết dòng tiếp theo. Để kiểm tra mình hiểu bài, hãy giải thích vì sao chọn mẫu số, tam giác hoặc cách đặt ẩn đó.</p>

    <section>
      <h3>Bài I.1 · Đọc đúng đầu mút của khoảng ghép nhóm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ký hiệu \([a;b)\) nghĩa là lấy cả a nhưng không lấy b. Vì thế đúng 6 giờ thuộc nhóm \([6;8)\), không thuộc nhóm \([4;6)\).</p></div>
      <h4>a) Từ 6 giờ trở lên: cộng hai nhóm cuối</h4>
      <p>Chọn các nhóm \([6;8)\) và \([8;10)\). Hai nhóm có lần lượt 6 và 5 học sinh, nên số bạn đạt chỉ tiêu là <strong>\(6+5=11\) học sinh</strong>.</p>
      <h4>b) Từ 4 đến dưới 6 giờ: lấy một nhóm chia cho cả mẫu</h4>
      <p>Nhóm \([4;6)\) có 18 học sinh. Tổng số học sinh được khảo sát là \(7+14+18+6+5=50\). Vậy tần số tương đối của nhóm này là:</p>
      \[\frac{18}{50}\cdot100\%=36\%.\]
      <p><strong>Tự kiểm tra:</strong> 18 là <em>tần số</em> (số học sinh); 36% là <em>tần số tương đối</em>. Khoảng rộng 2 giờ không phải mẫu số của phép chia.</p>
    </section>

    <section>
      <h3>Bài I.2 · Đếm cặp bút, không đếm theo thứ tự</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Lấy đồng thời hai chiếc nên cặp \(X_1,D\) và cặp \(D,X_1\) là một kết quả. Dù ba bút xanh cùng màu, chúng vẫn là ba chiếc khác nhau.</p></div>
      <p><strong>Bước 1. Ghi đủ các cặp đồng khả năng.</strong> Gọi ba bút xanh là \(X_1,X_2,X_3\), bút đỏ là D. Ba cặp xanh–xanh là \(X_1X_2, X_1X_3, X_2X_3\); ba cặp xanh–đỏ là \(X_1D,X_2D,X_3D\). Tổng cộng có 6 cặp.</p>
      <p><strong>Bước 2. Đếm kết quả thuận lợi.</strong> Hai bút khác màu nghĩa là lấy đúng một bút xanh và một bút đỏ, nên có 3 cặp thuận lợi. Xác suất cần tìm là <strong>\(P(A)=3/6=1/2\)</strong>.</p>
      <p><strong>Cách kiểm tra nhanh:</strong> Vì chỉ có một bút đỏ, hai bút khác màu đúng khi cặp có chứa chiếc đỏ. Một nửa trong số 6 cặp chứa chiếc này.</p>
    </section>

    <section>
      <h3>Bài II.a · Thay giá trị của căn vào A</h3>
      <p>Giá trị \(x=64\) thỏa \(x\ge0,\ x\ne1\). Thay \(\sqrt{64}=8\) vào <em>cả hai</em> vị trí:</p>
      \[A(64)=\frac{8-1}{8+1}=\frac79.\]
    </section>

    <section>
      <h3>Bài II.b · Đổi dấu và nhìn ra mẫu chung</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0,\ t\ne1\). Khi đó \(1-t=-(t-1)\) và \(x-1=t^2-1=(t-1)(t+1)\). Vì vậy \(-5/(1-t)=+5/(t-1)\).</p></div>
      <p><strong>Bước 1. Quy đồng ba phân thức.</strong> Phân thức đầu thiếu \(t-1\), phân thức thứ hai thiếu \(t+1\):</p>
      \[\begin{aligned}
      B&=\frac{t+3}{t+1}+\frac5{t-1}+\frac4{(t-1)(t+1)}\\
       &=\frac{(t+3)(t-1)+5(t+1)+4}{(t-1)(t+1)}.
      \end{aligned}\]
      <p><strong>Bước 2. Phân tích tử để khử nhân tử chung.</strong> Tử số bằng \(t^2+2t-3+5t+5+4=t^2+7t+6=(t+1)(t+6)\). Vì \(t+1&gt;0\), ta khử được \(t+1\):</p>
      \[B=\frac{t+6}{t-1}=\frac{\sqrt{x}+6}{\sqrt{x}-1}.\]
      <p><strong>Tự kiểm tra:</strong> Thử \(t=0\) ở biểu thức gốc: \(3-5-4=-6\). Dạng rút gọn cũng cho \(6/(-1)=-6\).</p>
    </section>

    <section>
      <h3>Bài II.c · Dùng dấu của P để chọn nghiệm của P² = 4</h3>
      <p><strong>Bước 1. Rút gọn tích.</strong> Vì \(t-1\ne0\), ta khử được nhân tử này:</p>
      \[P=\frac{t-1}{t+1}\cdot\frac{t+6}{t-1}=\frac{t+6}{t+1}&gt;0.\]
      <p><strong>Bước 2. Xét hai khả năng trước khi loại.</strong> Từ \(P^2=4\), suy ra \(P=2\) hoặc \(P=-2\). Tử và mẫu của dạng rút gọn đều dương, nên chỉ có thể \(P=2\):</p>
      \[t+6=2(t+1)\iff t=4\iff x=16.\]
      <p><strong>Bước 3. Thử lại.</strong> \(x=16\) thỏa điều kiện ban đầu và cho \(P=10/5=2\), nên \(P^2=4\). Vậy <strong>\(x=16\)</strong>.</p>
    </section>

    <section>
      <h3>Bài III · Dùng “không còn chỗ trống” để lập phương trình</h3>
      <p><strong>Bước 1. Viết một phương trình đếm xe và một phương trình đếm ghế.</strong> Gọi \(a,b\) lần lượt là số xe 45 chỗ và 30 chỗ, là các số nguyên không âm. Có 15 xe và tổng số chỗ đúng bằng 615 (vì không còn chỗ trống):</p>
      \[\begin{cases}a+b=15,\\45a+30b=615.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu cả 15 xe đều có 30 chỗ thì chỉ có \(15\cdot30=450\) ghế. Mỗi lần thay một xe 30 chỗ bằng xe 45 chỗ thì tăng đúng 15 ghế. Đây cũng là lý do nhân phương trình đầu với 30 rồi trừ.</p></div>
      <p><strong>Bước 2. Khử b.</strong> Trừ \(30a+30b=450\) khỏi phương trình số ghế, được \(15a=165\). Vậy \(a=11\), \(b=15-11=4\).</p>
      <p><strong>Bước 3. Kiểm tra cả hai yêu cầu.</strong> Có \(11+4=15\) xe và \(45\cdot11+30\cdot4=495+120=615\) chỗ. Cần thuê <strong>11 xe loại 45 chỗ và 4 xe loại 30 chỗ</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Tính diện tích một phần tám chiếc bánh</h3>
      ${g9SolutionFigure("dichVongPizza", "O là tâm. Hai bán kính OA và OB giới hạn một trong 8 miếng đều nhau; góc AOB bằng 45°.")}
      <h4>a) Từ đường kính ra bán kính trước khi tính diện tích</h4>
      <p>Đường kính 20 cm nên bán kính 10 cm. Tám miếng bằng nhau nên mỗi miếng chiếm \(1/8\) diện tích cả bánh:</p>
      \[S_1=\frac{\pi\cdot10^2}{8}=12{,}5\pi\;\text{cm}^2\approx39{,}25\;\text{cm}^2.\]
      <h4>b) Tính diện tích cần phủ rồi đổi ra gam</h4>
      <p>Hai miếng có diện tích \(2\cdot39{,}25=78{,}5\) cm² khi lấy \(\pi\approx3{,}14\). Một gam phủ được 2 cm², nên số gam cần là \(78{,}5:2=\mathbf{39{,}25}\) <strong>gam</strong>. Kết quả trùng số với ý a vì diện tích được nhân 2 rồi chia 2, nhưng hai kết quả khác đơn vị.</p>
    </section>

    <section>
      <h3>Bài IV.2a · Dùng tiếp tuyến để tìm đường kính OC</h3>
      ${g9SolutionFigure("dichVongCyclic", "Hai góc vuông tại A và M cùng nhìn đoạn OC. Đường tròn nét đứt có đường kính OC, khác với nửa đường tròn đường kính AB.")}
      <p>Vì CA và CM là hai tiếp tuyến tại A và M, nên \(OA\perp AC\) và \(OM\perp MC\). Do đó \(\angle OAC=\angle OMC=90^\circ\).</p>
      <p>Điểm A và M đều nhìn đoạn OC dưới một góc vuông, nên cùng nằm trên đường tròn đường kính OC. Hai đầu O, C cũng thuộc đường tròn đó. Vậy <strong>A, C, O, M cùng thuộc một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2b · Nhận ra hình chiếu trên cạnh huyền BC</h3>
      ${g9SolutionFigure("dichVongSecant", "K nằm trên CB và trên nửa đường tròn đường kính AB, nên AK vuông góc BC. Hai tam giác BKA và BAC có góc B chung.")}
      <p><strong>Bước 1. Tìm góc vuông tại K.</strong> Góc AKB chắn đường kính AB, nên \(\angle AKB=90^\circ\). Vậy tam giác AKB vuông tại K.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cần chứng minh \(BK\cdot BC=(2R)^2=BA^2\). Viết lại thành \(BK/BA=BA/BC\): hai tỉ số này gợi ý hai tam giác vuông cùng có góc ở B.</p></div>
      <p><strong>Bước 2. So các góc rồi ghi đúng thứ tự đỉnh.</strong> Tam giác BAC vuông tại A vì \(CA\perp AB\). Tam giác BKA vuông tại K, có \(\angle KBA=\angle ABC\) vì tia BK trùng tia BC. Do đó \(\triangle BKA\sim\triangle BAC\) theo góc–góc:</p>
      \[\frac{BK}{BA}=\frac{BA}{BC}\quad\Longrightarrow\quad BK\cdot BC=BA^2=4R^2.\]
      <p><strong>Tự kiểm tra:</strong> BA là cạnh huyền của tam giác nhỏ BKA, nhưng là cạnh góc vuông của tam giác lớn BAC. Vì vậy BA xuất hiện ở cả hai tỉ số với vai trò khác nhau.</p>
    </section>

    <section>
      <h3>Bài IV.2c · Dùng góc bằng nhau để biến “trung điểm” thành tỉ số 1/2</h3>
      ${g9SolutionFigure("dichVongMidpoint", "OC chia góc AOM thành hai phần bằng nhau. Điểm I là trung điểm MH; đường nét đứt CB cắt MH tại điểm cần chứng minh là I.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vì K đã nằm trên CB, chỉ cần đưa I lên đường thẳng CB. Đặt tên J cho giao điểm của CB với đường MH. Hai đường MH và AC song song, nên có thể tính \(HJ/BH\) bằng \(CA/BA\), rồi so với \(HI/BH\).</p></div>
      <p><strong>Bước 1. Nối góc ở O với góc ở B.</strong> Hai tam giác vuông AOC và MOC có cùng cạnh huyền OC và \(OA=OM\), nên bằng nhau. Vì vậy OC là tia phân giác của góc AOM. Mặt khác \(\angle ABM\) là góc nội tiếp chắn cung AM (không chứa B), nên:</p>
      \[\angle AOC=\tfrac12\angle AOM=\angle ABM.\]
      <p><strong>Bước 2. Viết tang của góc đó trong hai tam giác vuông.</strong> Trong AOC, tang bằng \(CA/AO\); trong BHM, tang của \(\angle HBM=\angle ABM\) bằng \(MH/BH\). Vì \(HI=MH/2\) và \(BA=2AO\), suy ra:</p>
      \[\frac{HI}{BH}=\frac12\cdot\frac{MH}{BH}
        =\frac12\cdot\frac{CA}{AO}=\frac{CA}{BA}.\]
      <p><strong>Bước 3. So vị trí I với giao điểm J.</strong> Do \(HJ\parallel AC\), hai tam giác BHJ và BAC đồng dạng, nên \(HJ/BH=CA/BA\). Vậy \(HJ=HI\). Tia HJ và tia HI cùng hướng về phía nửa đường tròn tính từ H, nên I và J trùng nhau. Suy ra I nằm trên CB, tức <strong>K, C, I thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Tìm chiều cao cho mặt cắt lớn nhất</h3>
      ${g9SolutionFigure("dichVongGutter", "Mặt cắt ngang sau khi gập: AB và CD đều cao x, đáy BC rộng 60 − 2x (cm). Cạnh AD nét đứt là miệng máng, không phải tấm tôn.")}
      <p><strong>Bước 1. Giữ nguyên tổng chiều rộng tấm tôn.</strong> Gọi x (cm) là chiều cao gập ở <em>mỗi</em> bên. Hai bên dùng \(2x\) cm tôn, nên đáy rộng \(60-2x\) cm. Chiều cao và đáy đều dương, do đó \(0&lt;x&lt;30\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Khi tăng x, máng cao hơn nhưng đáy hẹp lại. Không thể tối ưu riêng một kích thước. Viết diện tích theo x, rồi tách một bình phương để thấy giá trị lớn nhất.</p></div>
      <p><strong>Bước 2. Hoàn thành bình phương.</strong></p>
      \[\begin{aligned}
      S&=x(60-2x)=-2(x^2-30x)\\
       &=450-2(x-15)^2\le450\;\text{cm}^2.
      \end{aligned}\]
      <p><strong>Bước 3. Kiểm tra dấu bằng.</strong> Dấu bằng đạt khi \(x=15\), nằm trong khoảng cho phép. Cần <strong>gập mỗi mép lên 15 cm</strong>; đáy còn 30 cm, nên diện tích lớn nhất là \(15\cdot30=450\) cm². Kiểm tra tấm tôn: \(15+30+15=60\) cm.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Hộp có bốn bút xanh và một bút đỏ. Lấy đồng thời hai bút. Xác suất lấy được hai bút khác màu là bao nhiêu?</li>
        <li>Giữ nguyên định nghĩa P và điều kiện x của Bài II. Tìm x để \(P^2=49/4\). Giá trị sau khi giải có được nhận không?</li>
        <li>Nếu tấm tôn chỉ rộng 48 cm, nên gập mỗi mép lên bao nhiêu để mặt cắt ngang lớn nhất? Tính diện tích đó.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Có 6 cặp xanh–xanh và 4 cặp xanh–đỏ, nên xác suất là \(4/(6+4)=2/5\).</li>
          <li>Vì \(P&gt;0\), ta cần \((t+6)/(t+1)=7/2\). Nhân chéo được \(2t+12=7t+7\), suy ra \(t=1\) và \(x=1\). Giá trị này bị loại theo đề gốc, nên không có nghiệm.</li>
          <li>Với \(0&lt;x&lt;24\), \(S=x(48-2x)=288-2(x-12)^2\). Gập mỗi bên 12 cm, đáy rộng 24 cm, đạt 288 cm².</li>
        </ol>
      </details>
    </section>
  `;
}
