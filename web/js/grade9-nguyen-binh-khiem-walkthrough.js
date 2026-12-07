// Đề cuối kỳ I THCS Nguyễn Bỉnh Khiêm, mã 901. Chỉ hiện sau hai trang đề gốc.
function g9NguyenBinhKhiemWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Nguyễn Bỉnh Khiêm · Mã 901</h2>
    <p>Làm đề trước khi đọc lời giải. Khi chữa bài, đọc <strong>Bắt đầu từ đâu?</strong> rồi thử tự viết bước tiếp theo. Chú ý kiểm tra nghiệm trong đề gốc và giải thích vì sao chọn đúng cặp tam giác.</p>

    <section>
      <h3>Câu 1.1 · Cộng hai phương trình để khử y</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hệ có \(+y\) ở dòng đầu và \(-y\) ở dòng sau. Cộng hai phương trình thì y bị triệt tiêu ngay.</p></div>
      <p><strong>Bước 1. Cộng hai vế tương ứng.</strong> Từ \(3x+y=7\) và \(x-y=-15\), được \(4x=7-15=-8\), nên \(x=-2\).</p>
      <p><strong>Bước 2. Thế và thử lại.</strong> Thay vào dòng đầu: \(-6+y=7\) nên \(y=13\). Thử dòng còn lại: \(-2-13=-15\). Vậy nghiệm của hệ là <strong>\((x;y)=(-2;13)\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 1.2 · Phân biệt lúc giữ chiều và lúc đổi chiều</h3>
      <p><strong>Bước 1. Nhân toàn bộ bất phương trình với 2.</strong> Số 2 dương nên giữ chiều. Hạng tử \(-x\) ở ngoài phân thức cũng phải nhân 2:</p>
      \[\frac{8-3x}{2}-x&lt;5\iff 8-3x-2x&lt;10\iff -5x&lt;2.\]
      <p><strong>Bước 2. Chia cho số âm.</strong> Chia cả hai vế cho \(-5\) thì đổi chiều, được <strong>\(x&gt;-\frac25\)</strong>. Thử \(x=0\) trong đề gốc: \(4&lt;5\) đúng; mốc \(-2/5\) không lấy vì hai vế bằng nhau.</p>
    </section>

    <section>
      <h3>Câu 1.3 · Ghi điều kiện rồi khử mẫu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai mẫu phải khác 0. Viết điều kiện \(x\ne\tfrac12,\ x\ne-\tfrac52\) trước khi nhân chéo.</p></div>
      <p>Nhân hai vế với \((2x-1)(2x+5)\ne0\), rồi khai triển:</p>
      \[\begin{aligned}
      x(2x+5)&=(x-2)(2x-1)\\
      2x^2+5x&=2x^2-5x+2\\
      10x&=2.
      \end{aligned}\]
      <p><strong>Kiểm tra:</strong> \(x=\tfrac15\) không làm mẫu bằng 0 và thay vào hai vế đều được \(-\tfrac13\). Vậy phương trình có nghiệm <strong>\(x=\tfrac15\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 2.a · Tử có x, mẫu có căn bậc hai của x</h3>
      <p>Giá trị \(x=4\) thỏa \(x&gt;0,\ x\ne9\). Thay 4 vào tử, nhưng dùng \(\sqrt{4}=2\) ở mẫu:</p>
      \[P(4)=\frac{4+7}{3\cdot2}=\frac{11}{6}.\]
    </section>

    <section>
      <h3>Câu 2.b · Quy đồng để xuất hiện nhân tử cần khử</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t&gt;0,\ t\ne3\). Vì \(x-9=(t-3)(t+3)\), hai mẫu đầu chỉ thiếu một nhân tử để thành mẫu chung.</p></div>
      <p><strong>Bước 1. Quy đồng, giữ dấu trừ trước cả tử thứ ba.</strong></p>
      \[Q=\frac{(t+1)(t+3)+2t(t-3)-(7t+3)}{(t-3)(t+3)}.\]
      <p><strong>Bước 2. Gom tử và phân tích thành tích.</strong></p>
      \[\begin{aligned}
      &(t+1)(t+3)+2t(t-3)-(7t+3)\\
      &\quad=t^2+4t+3+2t^2-6t-7t-3\\
      &\quad=3t^2-9t=3t(t-3).
      \end{aligned}\]
      <p>Vì \(t\ne3\), khử được \(t-3\) và suy ra <strong>\(Q=\frac{3t}{t+3}=\frac{3\sqrt{x}}{\sqrt{x}+3}\)</strong>. Điều kiện \(x\ne9\) vẫn giữ nguyên sau khi rút gọn.</p>
    </section>

    <section>
      <h3>Câu 2.c · Bình phương không dương chỉ có thể bằng 0</h3>
      <p>Nhân P và Q sau rút gọn. Vì \(t&gt;0\), khử được \(3t\):</p>
      \[A=\frac{t^2+7}{3t}\cdot\frac{3t}{t+3}=\frac{t^2+7}{t+3}.\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(t+3\) luôn dương. Nhân bất phương trình với mẫu, rồi tìm xem vế trái sau khi chuyển hết hạng tử có phải bình phương hay không.</p></div>
      \[A\le2\iff t^2+7\le2t+6\iff (t-1)^2\le0.\]
      <p>Bình phương không âm, nên dấu bằng phải xảy ra: \(t=1\), tức <strong>\(x=1\)</strong>. Thử lại: giá trị này được phép và \(A=(1+7)/(1+3)=2\). Do đó không có trường hợp \(A&lt;2\).</p>
    </section>

    <section>
      <h3>Câu 3 · Tách hai khoản vốn khỏi hai khoản lãi</h3>
      <p><strong>Bước 1. Lập hệ theo đơn vị triệu đồng.</strong> Gọi a, b là số tiền đầu tư vào khoản lãi 6% và khoản lãi 8%, đều dương. Tổng vốn là 400; tổng <em>tiền lãi</em> sau một năm là 27:</p>
      \[\begin{cases}a+b=400,\\0{,}06a+0{,}08b=27.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu cả 400 triệu đều hưởng 6%, lãi chỉ là 24 triệu. Khoản thứ hai hưởng thêm 2% trên phần vốn b; chính phần đó tạo thêm \(27-24=3\) triệu.</p></div>
      <p><strong>Bước 2. Thực hiện phép khử tương ứng.</strong> Lấy phương trình lãi trừ \(0{,}06(a+b)=24\), được \(0{,}02b=3\). Suy ra \(b=150\), rồi \(a=250\).</p>
      <p><strong>Bước 3. Thử cả vốn và lãi.</strong> Hai vốn cộng lại bằng 400; hai lãi là \(0{,}06\cdot250=15\) và \(0{,}08\cdot150=12\), cộng lại bằng 27. Vậy bác Long đầu tư <strong>250 triệu ở khoản 6% và 150 triệu ở khoản 8%</strong>.</p>
    </section>

    <section>
      <h3>Câu 4.1 · Nhìn từ góc 42° để chọn đúng tỉ số</h3>
      ${g9SolutionFigure("nbkCable", "AB = 16 m là tay cẩu, AC nằm ngang và BC là dây cáp thẳng đứng. Góc giữa AB và AC bằng 42°.")}
      <p>Tam giác ABC vuông tại C. Nhìn từ góc A, BC là cạnh đối còn AB là cạnh huyền. Biết cạnh huyền và cần cạnh đối nên chọn sin:</p>
      \[\sin42^\circ=\frac{BC}{16}\quad\Longrightarrow\quad BC=16\sin42^\circ\approx10{,}706\ \text{m}.\]
      <p>Bấm máy ở chế độ độ (DEG) rồi làm tròn đến hàng phần mười: <strong>10,7 m</strong>. Dây cáp ngắn hơn tay cẩu, phù hợp với quan hệ giữa cạnh góc vuông và cạnh huyền trong hình.</p>
    </section>

    <section>
      <h3>Câu 4.2a · Tìm đường kính qua hai góc vuông</h3>
      ${g9SolutionFigure("nbkCyclic", "Đường tròn nét đứt có đường kính OD. Hai bán kính OB và OA vuông góc với các tiếp tuyến tại B và A.")}
      <p>BD và AD là tiếp tuyến tại B và A, nên \(OB\perp BD\), \(OA\perp AD\). Do đó \(\angle OBD=\angle OAD=90^\circ\). Hai điểm B, A cùng nhìn đoạn OD dưới góc vuông, nên đều thuộc đường tròn đường kính OD. Hai đầu O, D cũng thuộc đường tròn đó.</p>
      <p>Vậy <strong>A, D, B, O cùng thuộc một đường tròn</strong>. Đừng nhầm đường tròn đường kính OD với nửa đường tròn đường kính BC ban đầu.</p>
    </section>

    <section>
      <h3>Câu 4.2b · Tìm đường trung trực và một cặp tam giác đồng dạng</h3>
      ${g9SolutionFigure("nbkSecant", "O và D cách đều hai đầu A, B. Tia CA cắt tiếp tuyến tại B ở E; hai tam giác vuông CAB và CBE có góc tại C chung.")}
      <h4>1. Vì sao \(OD\perp AB\)?</h4>
      <p>Hai bán kính \(OA=OB\). Hai tiếp tuyến từ cùng điểm D có \(DA=DB\). Vì cả O và D đều cách đều A và B, OD là đường trung trực của AB, nên <strong>\(OD\perp AB\)</strong>. Kết quả này còn cho biết K ở ý c là trung điểm AB.</p>
      <h4>2. Vì sao \(CA\cdot CE=4R^2\)?</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vì \(4R^2=CB^2\), hãy đổi hệ thức tích thành \(CA/CB=CB/CE\) để tìm hai tam giác có đúng các cạnh đó.</p></div>
      <p>Ta có \(\angle CAB=90^\circ\) vì chắn đường kính BC; \(\angle CBE=90^\circ\) vì BE là tiếp tuyến tại B. Hai tam giác còn chung góc C vì tia CA và CE trùng nhau. Vậy \(\triangle CAB\sim\triangle CBE\) theo góc–góc, với \(C\leftrightarrow C,\ A\leftrightarrow B,\ B\leftrightarrow E\). Suy ra:</p>
      \[\frac{CA}{CB}=\frac{CB}{CE}\quad\Longrightarrow\quad CA\cdot CE=CB^2=(2R)^2=4R^2.\]
    </section>

    <section>
      <h3>Câu 4.2c · Ba đường gặp nhau tại trung điểm AH</h3>
      ${g9SolutionFigure("nbkMidpoints", "M là trung điểm AH. Đường KI đi qua M theo định lý đường trung bình; đường CD cũng đi qua M vì D là trung điểm BE.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chọn giao điểm của hai đường dễ hiểu trước: K, I là trung điểm hai cạnh của tam giác ABC, nên KI song song BC. Khi cắt AH, đường này sẽ cho một trung điểm nữa. Chỉ còn chứng minh CD đi qua điểm đó.</p></div>
      <p><strong>Bước 1. Xác định giao điểm M của KI và AH.</strong> Đường trung trực OD cho K là trung điểm AB, và I là trung điểm AC. Vì vậy KI là đường trung bình của tam giác ABC, nên \(KI\parallel BC\). Trong tam giác AHC, đường qua trung điểm I của AC và song song HC cắt AH tại trung điểm M. Vậy \(HM=AH/2\).</p>
      <p><strong>Bước 2. Nhận ra D là trung điểm BE.</strong> Vì A nằm trên tia CE và \(AB\perp AC\), tam giác BAE vuông tại A. Trung điểm của cạnh huyền BE cách đều A và B, nên thuộc đường trung trực OD của AB. Mà \(D=BE\cap OD\), nên D chính là trung điểm BE.</p>
      <p><strong>Bước 3. Chứng minh CD cắt AH đúng tại M.</strong> Gọi X là giao điểm của CD và AH. Ta có \(AH\parallel BE\) vì cả hai vuông góc BC. So tam giác CHX với CBD, rồi tam giác CHA với CBE:</p>
      \[\frac{HX}{BD}=\frac{CH}{CB}=\frac{AH}{BE}.\]
      <p>Vậy \(HX/AH=BD/BE=1/2\). Hai điểm X và M đều nằm trên tia HA: D nằm giữa B và E, nên đường CD cắt đoạn HA bên trong tam giác CBE. Suy ra \(X=M\). Vậy <strong>AH, KI, CD đồng quy tại trung điểm AH</strong>.</p>
    </section>

    <section>
      <h3>Câu 5 · Tách chi phí thiết lập và chi phí theo giờ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dùng thêm máy làm tăng chi phí thiết lập nhưng giảm thời gian cần người giám sát. Chỉ có một người giám sát tất cả các máy, nên tiền giám sát tính theo tổng thời gian chạy, không nhân thêm số máy.</p></div>
      <p><strong>Bước 1. Viết chi phí theo số máy.</strong> Gọi \(n\) là số máy nguyên dương chạy đồng thời. Năng suất cả nhóm là \(30n\) quả/giờ, nên để làm 8 000 quả cần \(8000/(30n)\) giờ. Theo đơn giá trong đề, tổng chi phí tính bằng nghìn đồng là:</p>
      \[C(n)=200n+192\cdot\frac{8000}{30n}=200n+\frac{51200}{n}.\]
      <p><strong>Bước 2. Viết chênh lệch dưới dạng không âm.</strong> Vì \(51200=200\cdot16^2\), quy đồng và hoàn thành bình phương:</p>
      \[C(n)=200\left(n+\frac{16^2}{n}\right)
        =6400+\frac{200(n-16)^2}{n}\ge6400.\]
      <p><strong>Bước 3. Kiểm tra cận đạt được.</strong> Dấu bằng xảy ra đúng khi \(n=16\), là số nguyên. Mỗi máy làm 500 quả trong 16 giờ 40 phút. Chi phí thiết lập là 3 200 nghìn đồng và giám sát là \(192\cdot(50/3)=3200\) nghìn đồng, tổng <strong>6,4 triệu đồng</strong>.</p>
      <p>Vậy theo mô hình đề bài, nên dùng <strong>16 máy</strong>, với điều kiện công ty có ít nhất 16 máy và tiền giám sát tính theo thời gian thực (đề không nêu quy tắc làm tròn giờ).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \((6-2x)/3-x&lt;4\). Ở bước nào phải đổi chiều bất phương trình?</li>
        <li>Giữ nguyên điều kiện và biểu thức A ở Câu 2. Tìm x để \(A&lt;2\) thay vì \(A\le2\).</li>
        <li>Nếu một bài toán khác có chi phí \(100n+8100/n\) nghìn đồng, với n nguyên dương, dùng cách ở Câu 5 để tìm số máy và chi phí nhỏ nhất.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Nhân 3 dương, được \(6-2x-3x&lt;12\), tức \(-5x&lt;6\). Chia cho \(-5\) phải đổi chiều: \(x&gt;-6/5\).</li>
          <li>Mẫu \(t+3\) dương, nên \(A&lt;2\) tương đương \((t-1)^2&lt;0\), vô nghiệm.</li>
          <li>\(100n+8100/n=1800+100(n-9)^2/n\). Cận dưới đạt tại \(n=9\), cho chi phí nhỏ nhất 1,8 triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
