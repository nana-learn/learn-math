// Đề cuối kỳ I THCS Lý Sơn, mã 901. Lời giải đặt sau hai trang đề gốc.
function g9LySonWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lý Sơn · Mã 901</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong> rồi thử tự viết dòng tiếp theo. Với mỗi phép biến đổi, thử nói rõ vì sao được khử mẫu, đổi dấu hoặc chọn đúng tam giác.</p>

    <section>
      <h3>Bài I.1a · Căn bậc hai số học không âm</h3>
      <p>Ta có \(\sqrt9=3\) và \(\sqrt{(-6)^2}=|-6|=6\). Dùng 6 chứ không dùng \(-6\): căn bậc hai số học của 36 là 6.</p>
      \[\frac23\sqrt9-\frac32\sqrt{(-6)^2}+7=2-9+7=0.\]
    </section>

    <section>
      <h3>Bài I.1b · Nhận ra bình phương ẩn dưới dấu căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong \(8-2\sqrt7\), tách \(8=7+1\). Khi đó ba hạng tử khớp với công thức \((a-b)^2=a^2-2ab+b^2\).</p></div>
      <p>Ta có \(8-2\sqrt7=(\sqrt7-1)^2\). Vì \(\sqrt7&gt;1\) và \(5+\sqrt7&gt;0\), lấy căn số học của mỗi bình phương được:</p>
      \[\sqrt{(5+\sqrt7)^2}-\sqrt{8-2\sqrt7}=(5+\sqrt7)-(\sqrt7-1)=6.\]
      <p><strong>Tự kiểm tra:</strong> Khi bỏ ngoặc thứ hai, cả hai dấu đều đổi. Nếu viết \(1-\sqrt7\) làm giá trị căn thứ hai, kết quả đó âm và không thể là căn bậc hai số học.</p>
    </section>

    <section>
      <h3>Bài I.2a · Tích bằng 0: tách thành hai phương trình nhỏ</h3>
      <p>Vế trái đã là một tích. Không cần khai triển và cũng không được chia cho \(x-5\) vì có thể làm mất nghiệm. Ta có:</p>
      \[(x-5)(5x-1)=0\iff x-5=0\quad\text{hoặc}\quad 5x-1=0.\]
      <p>Vậy <strong>\(x=5\) hoặc \(x=\tfrac15\)</strong>. Thay mỗi nghiệm vào làm một trong hai thừa số bằng 0.</p>
    </section>

    <section>
      <h3>Bài I.2b · Nhân cả hạng tử không có mẫu</h3>
      <p><strong>Bước 1. Khử mẫu bằng 8.</strong> Nhân <em>từng hạng tử</em> với 8: phân thức mẫu 4 được nhân tử số với 2, còn \(-2\) trở thành \(-16\). Số 8 dương nên giữ nguyên chiều bất phương trình:</p>
      \[2(1-2x)-16&lt;1-5x.\]
      <p><strong>Bước 2. Gom hạng tử chứa x.</strong> Vế trái bằng \(-14-4x\). Cộng \(5x+14\) vào hai vế được <strong>\(x&lt;15\)</strong>. Tại \(x=15\), hai vế bằng nhau nên không lấy điểm mốc.</p>
    </section>

    <section>
      <h3>Bài II.1 · Cùng quãng đường, khác thời gian</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề hỏi quãng đường AB, nên gọi ngay \(d\) là quãng đường (km). Cả hai lượt đều đi d km; chỉ vận tốc thay đổi. Lấy thời gian đi trừ thời gian về, vì lượt đi chậm hơn.</p></div>
      <p><strong>Bước 1. Đưa dữ kiện về cùng đơn vị.</strong> \(d&gt;0\). Vận tốc lượt về là \(45+5=50\) km/h. Thời gian đi và về lần lượt là \(d/45\) giờ và \(d/50\) giờ. Đổi \(12\) phút thành \(12/60=1/5\) giờ.</p>
      <p><strong>Bước 2. Lập và giải phương trình.</strong></p>
      \[\frac{d}{45}-\frac{d}{50}=\frac15\iff \frac{d}{450}=\frac15\iff d=90.\]
      <p><strong>Bước 3. Thử lại.</strong> Lượt đi mất \(90/45=2\) giờ; lượt về mất \(90/50=1{,}8\) giờ. Chênh lệch \(0{,}2\) giờ đúng bằng 12 phút. Quãng đường AB dài <strong>90 km</strong>.</p>
    </section>

    <section>
      <h3>Bài II.2 · Viết riêng sản lượng kế hoạch và thực tế</h3>
      <p>Gọi \(a,b\) lần lượt là số sản phẩm theo kế hoạch của tổ 1 và tổ 2, đều là số nguyên dương. Tổ 1 vượt 20% nghĩa là làm 120% kế hoạch, còn tổ 2 giảm 10% nghĩa là làm 90% kế hoạch:</p>
      \[\begin{cases}a+b=700,\\1{,}2a+0{,}9b=720.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn khử b, hãy nhân phương trình kế hoạch với \(0{,}9\). Khi đó hệ số của b khớp với phương trình thực tế.</p></div>
      <p>Lấy phương trình thực tế trừ \(0{,}9a+0{,}9b=630\), được \(0{,}3a=90\). Suy ra \(a=300\), \(b=700-300=400\).</p>
      <p><strong>Thử lại:</strong> \(300+400=700\). Sản lượng thực tế là \(1{,}2\cdot300=360\) và \(0{,}9\cdot400=360\), cộng lại đúng 720. Đề hỏi <em>kế hoạch</em>, nên đáp số là <strong>300 và 400 sản phẩm</strong>.</p>
    </section>

    <section>
      <h3>Bài III.a · Dấu âm đến từ mẫu số</h3>
      <p>Giá trị \(x=1\) thỏa điều kiện \(x\ge0,\ x\ne4\). Thay \(\sqrt1=1\) vào cả tử và mẫu:</p>
      \[B(1)=\frac{1+2}{1-2}=-3.\]
    </section>

    <section>
      <h3>Bài III.b · Tách mẫu x − 4 thành hai nhân tử</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0,\ t\ne2\). Khi đó \(x-4=(t-2)(t+2)\); mẫu của phân thức đầu chỉ thiếu \(t+2\).</p></div>
      <p><strong>Bước 1. Quy đồng rồi giữ dấu trừ trước cả tử thứ hai.</strong></p>
      \[A=\frac{3(t+2)-(t+10)}{(t-2)(t+2)}.\]
      <p><strong>Bước 2. Phân tích tử.</strong> \(3(t+2)-(t+10)=3t+6-t-10=2(t-2)\). Do \(t\ne2\), được khử \(t-2\):</p>
      \[A=\frac{2}{t+2}=\frac{2}{\sqrt{x}+2}.\]
      <p><strong>Tự kiểm tra:</strong> Khi \(x=0\), đề gốc cho \(A=-3/2+10/4=1\), bằng \(2/(0+2)\). Việc khử mẫu không làm \(x=4\) trở lại hợp lệ.</p>
    </section>

    <section>
      <h3>Bài III.c · Đưa về xét dấu một phân thức</h3>
      <p>Từ ý b, \(P=\frac{2}{t+2}\cdot\frac{t+2}{t-2}=\frac{2}{t-2}\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không nhân bất phương trình với \(t-2\) khi chưa biết dấu. Chuyển \(-1\) sang trái và gộp thành một phân thức:</p></div>
      \[P&lt;-1\iff\frac{2}{t-2}+1&lt;0\iff\frac{t}{t-2}&lt;0.\]
      <p>Vì \(t\ge0\), phân thức chỉ âm khi tử dương và mẫu âm. Do đó \(0&lt;t&lt;2\), tương đương \(0&lt;x&lt;4\). Lấy số nguyên, được <strong>\(x\in\{1,2,3\}\)</strong>.</p>
      <p><strong>Kiểm tra mốc:</strong> \(x=0\) cho \(P=-1\) nên bị loại bởi dấu nhỏ hơn; \(x=4\) không xác định.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Độ sâu là cạnh đối, đường lặn là cạnh huyền</h3>
      ${g9SolutionFigure("lySonDive", "C là vị trí bắt đầu lặn, B là vị trí dưới nước. CA nằm trên mặt nước, AB = 100 m là độ sâu và góc ACB bằng 30°.")}
      <p><strong>Bước 1. Chọn tỉ số lượng giác.</strong> Tam giác CAB vuông tại A. Nhìn từ góc C, biết cạnh đối AB và cần cạnh huyền CB, nên dùng sin chứ không dùng tang.</p>
      \[\sin30^\circ=\frac{AB}{CB}\quad\Longrightarrow\quad CB=\frac{100}{1/2}=200\ \text{m}.\]
      <p>Tàu đi được <strong>200 m</strong>. Kết quả phải lớn hơn độ sâu vì CB là cạnh huyền.</p>
    </section>

    <section>
      <h3>Bài IV.2a · Hai điểm nhìn OM dưới góc vuông</h3>
      ${g9SolutionFigure("lySonCyclic", "Hai bán kính OA và OC vuông góc với các tiếp tuyến tại A và C. Đường tròn nét đứt có đường kính OM.")}
      <p>Vì MA và MC là hai tiếp tuyến tại A và C, nên \(OA\perp AM\) và \(OC\perp CM\). Do đó \(\angle OAM=\angle OCM=90^\circ\).</p>
      <p>A và C cùng nhìn đoạn OM dưới góc vuông nên thuộc đường tròn đường kính OM. Hai đầu O, M cũng thuộc đường tròn đó. Vậy <strong>M, A, C, O cùng thuộc một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2b · Từ đường trung trực đến hai cặp cạnh vuông góc</h3>
      ${g9SolutionFigure("lySonAngles", "Đặt BC nằm ngang, B ở bên trái C. K và I cùng nằm trên đường qua H vuông góc BC. Đánh dấu góc vuông tại B và N để thấy BK vuông góc AB, BI vuông góc AH.")}
      <h4>1. Vì sao KB là tiếp tuyến?</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> K nằm trên tiếp tuyến tại C. Vì \(OH\perp BC\), đường OK chia đôi dây BC và là trục đối xứng đổi C thành B. Ta có thể chuyển dấu vuông ở C sang B bằng hai tam giác bằng nhau.</p></div>
      <p>Vì \(OB=OC\), đường vuông góc từ O xuống BC đi qua trung điểm H của BC. K thuộc đường trung trực này, nên \(KB=KC\). Hai tam giác \(OBK\) và \(OCK\) có \(OB=OC\), \(BK=CK\), \(OK\) chung, do đó bằng nhau theo cạnh–cạnh–cạnh. Suy ra \(\angle OBK=\angle OCK=90^\circ\). Vậy <strong>KB là tiếp tuyến tại B</strong>.</p>
      <h4>2. Vì sao \(\angle IBK=\angle HAB\)?</h4>
      <p>Vì AB là đường kính, \(\angle ANB=90^\circ\). Do A, H, N thẳng hàng và B, N, I thẳng hàng, ta có \(BI\perp AH\). Mặt khác \(BK\perp AB\) theo kết quả trên.</p>
      <p><strong>Kiểm tra hướng, không chỉ ghi “cạnh tương ứng vuông góc”.</strong> Trong hình, \(\angle ACB=90^\circ\) vì chắn đường kính AB, nên A ở ngay phía trên C. Hai tia AH và AB đều hướng xuống về bên trái. Quay đồng thời hai hướng đó \(90^\circ\) ngược chiều kim đồng hồ thì chúng đều hướng xuống về bên phải. Đó lần lượt là hướng của BI và BK: chúng vuông góc với AH, AB và đi từ B về phía đường thẳng qua H ở bên phải B. Phép quay giữ nguyên góc giữa hai hướng, nên <strong>\(\angle IBK=\angle HAB\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2c · Đổi hệ thức tích thành bài toán trung điểm</h3>
      ${g9SolutionFigure("lySonMidpoint", "H là trung điểm BC. So hai tam giác vuông BHI và BHK qua cạnh BH chung; cả I và K nằm trên cùng một tia từ H.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vì \(BH=BC/2\), yêu cầu \(BC\cdot KI=BH\cdot KH\) tương đương \(KI=KH/2\). Vậy hãy tìm cách chứng minh I là trung điểm KH.</p></div>
      <p><strong>Bước 1. Tìm hai góc nhọn để dùng tang.</strong> Quay hướng AC xuống dưới \(90^\circ\) ngược chiều kim đồng hồ thì được hướng BH sang phải. Áp dụng cùng phép quay cho AH và AB như ở ý b, được \(\angle HBI=\angle CAH\) và \(\angle HBK=\angle CAB\).</p>
      <p><strong>Bước 2. Viết tang trong các tam giác vuông.</strong> Hai tam giác BHI và BHK vuông tại H; AHC và ABC vuông tại C. Do đó:</p>
      \[\frac{HI}{BH}=\tan\angle HBI=\frac{CH}{AC},\qquad
        \frac{HK}{BH}=\tan\angle HBK=\frac{CB}{AC}.\]
      <p>Chia hai hệ thức: \(HI/HK=CH/CB=1/2\). Theo vị trí đã xét ở ý b, I và K cùng nằm về một phía đối với BC, nên cùng nằm trên tia HK. Vậy I là trung điểm HK và \(KI=KH/2\).</p>
      \[BC\cdot KI=\frac{BC}{2}\cdot KH=BH\cdot KH.\]
    </section>

    <section>
      <h3>Bài V · Dùng tam giác đồng dạng để viết diện tích cửa theo một ẩn</h3>
      ${g9SolutionFigure("lySonGate", "AD là đường cao của tam giác đều, cắt cạnh trên QP của cửa tại E. Đặt ED = x là chiều cao cửa; khi cửa cao lên, đoạn AE và chiều rộng QP giảm.")}
      <p><strong>Bước 1. Tính chiều cao cổng.</strong> Gọi D là trung điểm BC; AD là đường cao của tam giác đều. Vì \(AB=6\) m và \(BD=3\) m, định lý Pythagore cho \(h=AD=\sqrt{6^2-3^2}=3\sqrt3\) m.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chiều rộng QP và chiều cao cửa không thay đổi độc lập. Vì \(QP\parallel BC\), tam giác nhỏ AQP đồng dạng với ABC. Tỉ số hai đường cao cho ta chiều rộng của cửa.</p></div>
      <p><strong>Bước 2. Đặt chiều cao cửa là x.</strong> Gọi E là giao điểm AD và QP. Khi đó \(ED=x\), \(AE=h-x\) và \(0&lt;x&lt;h\). Từ đồng dạng, \(QP/6=(h-x)/h\). Diện tích cửa là:</p>
      \[S=x\cdot QP=\frac{6}{h}x(h-x)
        =\frac{6}{h}\left[\frac{h^2}{4}-\left(x-\frac h2\right)^2\right].\]
      <p><strong>Bước 3. Chứng minh đạt cận.</strong> Bình phương nhỏ nhất bằng 0 tại \(x=h/2\). Khi đó Q, P là trung điểm AB, AC; chiều rộng cửa là 3 m và chiều cao là \(3\sqrt3/2\) m. Hai cạnh bên hạ xuống BC tạo được hình chữ nhật như đề yêu cầu. Vì vậy diện tích lớn nhất là <strong>\(9\sqrt3/2\ \text{m}^2\)</strong> (khoảng 7,79 m²).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(\sqrt{(1-\sqrt5)^2}\). Vì sao không được bỏ căn và dấu bình phương rồi giữ nguyên dấu?</li>
        <li>Giữ nguyên P và điều kiện x của Bài III. Tìm các số nguyên x để \(P\le-1\). Đáp số khác ý c thế nào?</li>
        <li>Nếu cạnh cổng tam giác đều dài 8 m, cửa hình chữ nhật có diện tích lớn nhất là bao nhiêu?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(\sqrt{(1-\sqrt5)^2}=|1-\sqrt5|=\sqrt5-1\) vì \(1-\sqrt5&lt;0\).</li>
          <li>Phân thức \(t/(t-2)\) không dương với \(0\le t&lt;2\). Nghiệm nguyên là \(0,1,2,3\); thêm \(x=0\) vì khi đó \(P=-1\).</li>
          <li>Cổng cao \(4\sqrt3\) m. Cửa lớn nhất có nửa chiều cao cổng và nửa chiều rộng đáy, nên diện tích bằng \(2\sqrt3\cdot4=8\sqrt3\) m².</li>
        </ol>
      </details>
    </section>
  `;
}
