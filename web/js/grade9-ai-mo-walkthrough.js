// Mã đề 902: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9AiMoWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ái Mộ, mã 902</h2>
    <p>So sánh với bài làm của em. Ở mỗi câu, hãy thử viết bước đầu rồi mới đọc phần tính. Nếu bị kẹt ở câu hình, đọc mục tiêu và tìm trên hình những điểm hoặc đoạn được nhắc đến trước khi đọc chứng minh.</p>

    <section>
      <h3>Bài I.1 · Giải phương trình tích</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế trái <em>đã là tích</em>, vế phải bằng 0. Không cần khai triển. Tích bằng 0 khi ít nhất một thừa số bằng 0.</p></div>
      <p><strong>Bước 1. Xét từng thừa số.</strong> Từ \((-x+5)(x-7)=0\), ta có hai trường hợp:</p>
      \[ -x+5=0\quad\text{hoặc}\quad x-7=0. \]
      <p><strong>Bước 2. Giải từng phương trình nhỏ.</strong> Trường hợp đầu cho \(-x=-5\), tức \(x=5\). Trường hợp sau cho \(x=7\).</p>
      <p><strong>Tự kiểm tra:</strong> Với \(x=5\), thừa số đầu bằng 0; với \(x=7\), thừa số sau bằng 0. Phương trình có hai nghiệm <strong>\(5\) và \(7\)</strong>. Hai thừa số không cần cùng bằng 0.</p>
    </section>

    <section>
      <h3>Bài I.2 · Giải phương trình có ẩn ở mẫu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trước khi nhân chéo, hỏi: giá trị nào làm một mẫu bằng 0? Hai mẫu là \(x\) và \(x+20\), nên điều kiện là \(x\ne0,\ x\ne-20\).</p></div>
      <p><strong>Bước 1. Bỏ mẫu.</strong> Nhân <em>cả hai vế</em> với \(x(x+20)\). Ở vế trái khử \(x\), còn \(60(x+20)\). Ở vế phải khử \(x+20\), còn \(90x\). Cả hai thừa số được khử đều khác 0.</p>
      <p><strong>Bước 2. Giải phương trình còn lại.</strong></p>
      \[\begin{aligned}
      60(x+20)&=90x\\
      60x+1200&=90x\\
      1200&=30x\\
      x&=40.
      \end{aligned}\]
      <div class="memory"><p><strong>Kiểm tra vào đề gốc:</strong> \(40\) thỏa điều kiện và \(60/40=90/(40+20)=3/2\). Vậy nghiệm duy nhất là \(x=40\). Thói quen cần giữ: viết điều kiện → bỏ mẫu → giải → đối chiếu điều kiện.</p></div>
    </section>

    <section>
      <h3>Bài II.1 · Nhìn ra hệ bậc nhất sau khi khai triển</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế phải của hai phương trình lần lượt là \(6xy\) và \(4xy\). Nhân hai hạng chứa ẩn ở mỗi vế trái cũng cho đúng các tích ấy. Vậy ta khai triển để <em>triệt tiêu</em> \(xy\), không đặt \(xy\) làm ẩn mới.</p></div>
      <p><strong>Bước 1. Khai triển và viết từng số hạng.</strong></p>
      \[\begin{aligned}
      (3x+2)(2y-3)&=6xy-9x+4y-6,\\
      (4x+5)(y-5)&=4xy-20x+5y-25.
      \end{aligned}\]
      <p>Trừ \(6xy\) ở cả hai vế của phương trình đầu và \(4xy\) ở cả hai vế của phương trình sau. Chuyển các hằng số sang phải:</p>
      \[\begin{cases}-9x+4y=6,\\-20x+5y=25.\end{cases}\]
      <p><strong>Bước 2. Chọn phương trình dễ cô lập một ẩn.</strong> Phương trình sau chia hết cho 5, cho \(-4x+y=5\), tức \(y=4x+5\). Thế cả cụm \(4x+5\) vào phương trình đầu:</p>
      \[\begin{aligned}
      -9x+4(4x+5)&=6\\
      7x+20&=6\\
      7x&=-14\quad\Rightarrow\quad x=-2.
      \end{aligned}\]
      <p><strong>Bước 3. Tìm ẩn còn lại và thử.</strong> \(y=4(-2)+5=-3\). Trong hệ gốc, phương trình đầu cho \((-4)(-9)=36=6(-2)(-3)\); phương trình sau cho \((-3)(-8)=24=4(-2)(-3)\). Vậy nghiệm của hệ là <strong>\((-2;-3)\)</strong>.</p>
    </section>

    <section>
      <h3>Bài II.2 · Khi nào phải đổi chiều bất phương trình?</h3>
      <p><strong>Bước 1. Nhân cả hai vế với 2.</strong> Số 2 dương nên dấu \(&lt;\) giữ nguyên. Hạng tử \(-x\) đứng ngoài phân thức cũng phải nhân với 2:</p>
      \[ \frac{8-3x}{2}-x&lt;5\quad\iff\quad 8-3x-2x&lt;10. \]
      <p><strong>Bước 2. Thu gọn rồi chia.</strong> Trừ 8 ở hai vế được \(-5x&lt;2\). Chia cho \(-5\) là chia cho số âm, nên <em>đổi chiều ở bước này</em>:</p>
      \[ x&gt;-\frac25. \]
      <div class="warn"><p><strong>Kiểm tra chiều và điểm biên:</strong> \(x=0\) nằm bên phải \(-2/5\); thế vào đề được \(4&lt;5\), đúng. Thế chính \(x=-2/5\) thì vế trái bằng 5, nên không lấy điểm biên. Nếu em được \(x&lt;-2/5\), hãy xem lại bước chia cho \(-5\).</p></div>
    </section>

    <section>
      <h3>Bài III.1 · Hai người thợ: cộng năng suất, không cộng số ngày</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề hỏi thời gian làm riêng, nhưng dữ kiện lại nói mỗi người hoàn thành được <em>một phần</em> ngôi nhà. Gọi ẩn là phần việc làm trong một ngày để hệ phương trình không có ẩn ở mẫu.</p></div>
      <p><strong>Bước 1. Chọn đơn vị và ẩn.</strong> Coi sơn cả nhà là 1 công việc. Gọi \(u,v&gt;0\) lần lượt là phần công việc người thứ nhất và thứ hai làm trong một ngày. Nếu một người làm được \(u\) công việc mỗi ngày thì cần \(1/u\) ngày để làm trọn 1 công việc.</p>
      <p><strong>Bước 2. Viết một phương trình cho mỗi tình huống.</strong></p>
      <ul>
        <li><strong>Cùng làm 6 ngày:</strong> mỗi ngày hoàn thành \(u+v\), nên \(6(u+v)=1\), hay \(u+v=1/6\).</li>
        <li><strong>Làm nối tiếp:</strong> người thứ nhất làm 5 ngày được \(5u\); người thứ hai làm tiếp 4 ngày được \(4v\). Tổng phần đã làm là \(5u+4v=7/9\).</li>
      </ul>
      <p><strong>Bước 3. Khử \(v\).</strong> Nhân phương trình đầu với 4 để có cùng số hạng \(4v\). Lấy phương trình thứ hai trừ phương trình vừa nhân:</p>
      \[\begin{aligned}
      (5u+4v)-(4u+4v)&=\frac79-\frac46,\\
      u&=\frac79-\frac69=\frac19.
      \end{aligned}\]
      <p>Thế vào phương trình đầu: \(v=1/6-1/9=3/18-2/18=1/18\).</p>
      <p><strong>Bước 4. Trả lời đúng đại lượng đề hỏi.</strong> Người thứ nhất cần \(1:(1/9)=9\) ngày; người thứ hai cần \(1:(1/18)=18\) ngày. Kiểm tra: \(6(1/9+1/18)=1\) và \(5/9+4/18=7/9\), đúng cả hai tình huống.</p>
    </section>

    <section>
      <h3>Bài III.2 · Cùng quãng đường, khác thời gian</h3>
      <p><strong>Bước 1. Gọi ẩn và quy về cùng đơn vị.</strong> Gọi \(s&gt;0\) là độ dài AB tính bằng km. Cả lượt đi lẫn lượt về đều dài \(s\) km. Vì vận tốc tính theo km/h, ta đổi \(45\) phút thành \(45/60=3/4\) giờ.</p>
      <p><strong>Bước 2. Đọc cụm “thời gian về nhiều hơn”.</strong> Thời gian bằng đường đi chia vận tốc. Lượt đi mất \(s/40\) giờ, lượt về mất \(s/30\) giờ. Lượt về chậm hơn, nên lấy thời gian <em>về trừ đi</em> thời gian đi:</p>
      \[\frac{s}{30}-\frac{s}{40}=\frac34.\]
      <p><strong>Bước 3. Nhân với bội chung 120.</strong> Ta có \(4s-3s=90\), nên \(s=90\) km. Thử lại: lượt về \(90/30=3\) giờ; lượt đi \(90/40=2{,}25\) giờ, tức 2 giờ 15 phút. Chênh đúng 45 phút.</p>
      <div class="memory"><p><strong>Cách làm cho bài đi–về:</strong> Viết riêng quãng đường, vận tốc và thời gian mỗi lượt. Kiểm tra đơn vị. Lấy số lớn trừ số nhỏ theo đúng câu chữ, không đoán theo thứ tự kể.</p></div>
    </section>

    <section>
      <h3>Bài IV.1 · Vì sao vùng bò ăn được chỉ là một phần tư hình tròn?</h3>
      ${g9SolutionFigure("pasture", "Nhìn từ trên xuống: A là cột buộc dây. Hình quạt AB′D′ nằm trong vườn vuông ABCD. Cung B′D′ là ranh giới xa nhất mà bò tới được.")}
      <p><strong>Bước 1. Xác định tâm, bán kính và góc.</strong> Bò không thể cách cột A hơn 1,5 m nên bán kính là 1,5 m. Hai cạnh vườn đi qua A tạo góc vuông. Vì dây ngắn hơn cạnh vườn 5 m, hai cạnh đối diện không cắt bớt hình quạt. Vùng lớn nhất bò tới được chiếm \(90^\circ/360^\circ=1/4\) hình tròn.</p>
      <p><strong>Bước 2. Tính phần không ăn được.</strong> Lấy diện tích cả vườn trừ hình quạt:</p>
      \[\begin{aligned}
      S_{\text{còn lại}}&=5^2-\frac14\pi\,(1{,}5)^2\\
      &=25-\frac{9\pi}{16}\\
      &\approx25-1{,}76625=23{,}23375\ \text{m}^2.
      \end{aligned}\]
      <p><strong>Tự kiểm tra:</strong> Phần còn lại nhỏ hơn \(25\ \text{m}^2\) nhưng không giảm nhiều. Cả hai độ dài đều tính bằng mét nên kết quả tính bằng mét vuông.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Tách hình lớn thành các cấu hình quen thuộc</h3>
      <h4>a) Tìm đường tròn qua A, C, M, O</h4>
      ${g9SolutionFigure("aimoCyclic", "Hai góc vuông OAM và OCM cùng nhìn đoạn OM. Đường tròn nét đứt có đường kính OM, khác với đường tròn tâm O ban đầu.")}
      <p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh bốn điểm cùng thuộc một đường tròn, hãy tìm hai góc cùng nhìn một đoạn. Vì \(MA\) và \(MC\) là tiếp tuyến, các bán kính tới tiếp điểm cho \(OA\perp AM\) và \(OC\perp CM\).</p>
      <p><strong>Viết chứng minh.</strong> \(\angle OAM=\angle OCM=90^\circ\). Cả A và C đều nhìn đoạn \(OM\) dưới góc vuông. Theo định lý đảo về góc nội tiếp chắn đường kính, A và C thuộc đường tròn đường kính \(OM\). Hai đầu O, M cũng thuộc đường tròn đó. Vậy A, C, M, O đồng viên.</p>
      <h4>b) Nhận ra tiếp tuyến tại D bằng đối xứng</h4>
      ${g9SolutionFigure("aimoReflect", "C và D nằm ở hai phía của trục AB. Khi phản chiếu qua AB, O và F không đổi; đoạn FC biến thành FD.")}
      <p><strong>Bước 1. Chọn điều cần chứng minh.</strong> D đã nằm trên đường tròn \((O)\). Chỉ còn cần chứng minh \(FD\perp OD\) để kết luận FD là tiếp tuyến.</p>
      <p><strong>Bước 2. Tìm góc vuông có sẵn.</strong> Vì F nằm trên đường thẳng \(MC\), ta có \(FC\perp OC\). Đường \(AB\) đi qua tâm và vuông góc dây \(CD\) tại H, nên chia đôi dây này. Nói cách khác, C và D đối xứng qua \(AB\).</p>
      <p><strong>Bước 3. Phản chiếu cả hai cạnh của góc vuông.</strong> O và F nằm trên trục đối xứng, nên giữ nguyên. Đường \(FC\) biến thành \(FD\), còn \(OC\) biến thành \(OD\). Phép đối xứng giữ góc vuông nên \(FD\perp OD\). Đây chính là dấu hiệu tiếp tuyến tại D.</p>
      <h4>c) Hệ thức thứ nhất: \(BC=2IO\)</h4>
      ${g9SolutionFigure("aimoMidline", "Chỉ giữ tam giác ABC và đoạn OI. O là trung điểm AB; I là trung điểm AC. OI là đường trung bình của tam giác.")}
      <p><strong>Bắt đầu từ đâu?</strong> Thấy một đoạn bằng <em>một nửa</em> một cạnh của tam giác, hãy tìm hai trung điểm. O là trung điểm AB vì AB là đường kính; ta cần chứng minh I là trung điểm AC.</p>
      <p>Hai tiếp tuyến từ M cho \(MA=MC\); hai bán kính cho \(OA=OC\). Vậy M và O đều cách đều A và C, nên \(OM\) là đường trung trực của \(AC\). Vì \(I=OM\cap AC\), I là trung điểm AC. Đoạn \(OI\) nối hai trung điểm trong tam giác ABC, nên \(IO=BC/2\), hay \(BC=2IO\).</p>
      <h4>c) Hệ thức thứ hai: \(AF\cdot BH=BF\cdot AH\)</h4>
      ${g9SolutionFigure("aimoProjection", "Tam giác OCF vuông tại C. H là chân đường cao xuống OF. Thứ tự trên đường thẳng là A, O, H, B, F; kiểm tra thứ tự trước khi cộng hoặc trừ đoạn.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết mục tiêu thành \(AF/BF=AH/BH\). Cả bốn đoạn nằm trên cùng đường thẳng. Nếu viết chúng theo khoảng cách từ O, ta chỉ còn cần một hệ thức nối \(OH\) và \(OF\).</p></div>
      <p><strong>Bước 1. Xác định đúng thứ tự điểm, không đoán theo hình.</strong> Tam giác ABC vuông tại C vì AB là đường kính. Với đường cao CH, hệ thức hình chiếu cho \(AC^2=AB\cdot AH\) và \(BC^2=AB\cdot BH\). Từ \(AC&gt;BC\) suy ra \(AH&gt;BH\), nên H nằm giữa trung điểm O và B.</p>
      <p><strong>Bước 2. Tìm hệ thức nối \(OH\) và \(OF\).</strong> Tam giác OCF vuông tại C vì CF là tiếp tuyến. CH vuông góc đường thẳng OF nên H là chân đường cao và nằm giữa O, F; vậy F trên tia OB. Hai tam giác \(OHC\) và \(OCF\) đồng dạng vì có góc O chung và có một góc vuông. Lập tỉ số:</p>
      \[\frac{OH}{OC}=\frac{OC}{OF}\quad\Rightarrow\quad OH\cdot OF=OC^2=R^2.\]
      <p>Vì \(OH&lt;R\), hệ thức này còn cho \(OF&gt;R\): F ở ngoài đoạn AB về phía B.</p>
      <p><strong>Bước 3. Đưa hai tỉ số về cùng dạng.</strong> Đặt \(h=OH\), \(f=OF\). Từ thứ tự \(A,O,H,B,F\), có \(AH=R+h\), \(BH=R-h\), \(AF=f+R\), \(BF=f-R\). Thay \(f=R^2/h\) vào tỉ số phía F:</p>
      \[\frac{AF}{BF}=\frac{f+R}{f-R}
        =\frac{R^2/h+R}{R^2/h-R}
        =\frac{R+h}{R-h}=\frac{AH}{BH}.\]
      <p>Ở phép rút gọn, ta chia cả tử và mẫu cho \(R/h\). Nhân chéo, được <strong>\(AF\cdot BH=BF\cdot AH\)</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Từ \((3-x)/2-x&lt;3\), em sẽ nhân với số nào để bỏ mẫu? Ở bước nào phải đổi chiều?</li>
        <li>Hai người cùng làm xong việc trong 8 ngày. Riêng người thứ nhất mỗi ngày làm được \(1/12\) công việc. Người thứ hai làm riêng mất bao lâu?</li>
        <li>Trong hình Bài IV.2, nếu \(R=5\) cm và \(OH=3\) cm, hãy tìm \(OF\) và tính hai tỉ số \(AF/BF\), \(AH/BH\).</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Nhân với 2 được \(3-x-2x&lt;6\), tức \(-3x&lt;3\). Chia cho \(-3\) mới đổi chiều: \(x&gt;-1\).</li>
          <li>Năng suất của người thứ hai là \(1/8-1/12=1/24\) công việc/ngày; cần 24 ngày.</li>
          <li>\(OF=R^2/OH=25/3\) cm. Khi đó \(AF/BF=(25/3+5)/(25/3-5)=4\); \(AH/BH=(5+3)/(5-3)=4\).</li>
        </ol>
      </details>
    </section>
  `;
}
