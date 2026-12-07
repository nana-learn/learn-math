// Mã đề 01: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9NgoGiaTuWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngô Gia Tự, mã 01</h2>
    <p>Đặt bài làm của em cạnh lời giải. Ở mỗi câu, hãy đọc phần <strong>Bắt đầu từ đâu?</strong>, rồi thử viết dòng tiếp theo trên giấy trước khi đọc tiếp. Nếu kết quả khác nhau, tìm <em>dòng đầu tiên</em> em làm khác và xem vì sao.</p>

    <section>
      <h3>Câu I.1 · Giải hệ bằng phép thế</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Phương trình \(y=6-5x\) đã cho biết \(y\) bằng gì. Ta có thể thay \(y\) trong phương trình còn lại bằng cả cụm \(6-5x\) để chỉ còn một ẩn.</p></div>
      <p><strong>Bước 1. Thế và giải tìm \(x\).</strong> Viết ngoặc để hệ số 2 nhân với cả hai số hạng:</p>
      \[\begin{aligned}
      x&=2(6-5x)-1\\
       &=12-10x-1\\
       &=11-10x.
      \end{aligned}\]
      <p>Cộng \(10x\) vào hai vế được \(11x=11\). Chia cho 11, được \(x=1\).</p>
      <p><strong>Bước 2. Thế ngược lại để tìm \(y\).</strong> Từ \(y=6-5x\), ta có \(y=6-5\cdot1=1\). Kiểm tra phương trình còn lại: \(2\cdot1-1=1\), đúng bằng \(x\).</p>
      <div class="memory"><p><strong>Kết luận:</strong> Hệ có nghiệm duy nhất \((x;y)=(1;1)\). Khi một phương trình đã tách sẵn một ẩn, hãy thử phép thế trước.</p></div>
    </section>

    <section>
      <h3>Câu I.2 · Giải bất phương trình có phân số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu là 4 và 6. Bội chung nhỏ nhất là 12, nên nhân cả hai vế với 12 để bỏ mẫu. Vì 12 dương, chiều \(&lt;\) không đổi.</p></div>
      <p><strong>Bước 1. Nhân từng số hạng</strong>, kể cả số 1 ở vế phải. Giữ nguyên ngoặc quanh \(x+3\):</p>
      \[\begin{aligned}
      &\phantom{\iff} 3(x+3)-2x &lt; 12\\
      &\iff 3x+9-2x &lt; 12\\
      &\iff x+9 &lt; 12\\
      &\iff x &lt; 3.
      \end{aligned}\]
      <p><strong>Bước 2. Kiểm tra mốc.</strong> Thử \(x=3\) vào đề: vế trái là \(6/4-3/6=1\). Do đề đòi <em>nhỏ hơn</em> 1, không lấy số 3. Thử \(x=0\) ở bên trái mốc: \(3/4&lt;1\), đúng.</p>
      <div class="memory"><p><strong>Kết luận:</strong> \(x&lt;3\). Chỉ đổi chiều bất phương trình khi nhân hoặc chia cả hai vế cho số âm.</p></div>
    </section>

    <section>
      <h3>Câu I.3 · Đưa các căn về dạng cùng loại</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai số 20 và 45 đều viết được thành một số chính phương nhân với 5. Còn căn của một bình phương thì xử lý bằng giá trị tuyệt đối.</p></div>
      <p><strong>Bước 1. Tách thừa số chính phương.</strong> \(\sqrt{20}=\sqrt{4\cdot5}=2\sqrt5\) và \(\tfrac13\sqrt{45}=\tfrac13\sqrt{9\cdot5}=\sqrt5\).</p>
      <p><strong>Bước 2. Xét dấu trước khi bỏ giá trị tuyệt đối.</strong> Vì \(\sqrt5&gt;1\), số \(1-\sqrt5\) âm. Căn bậc hai số học không âm, nên</p>
      \[\sqrt{(1-\sqrt5)^2}=|1-\sqrt5|=\sqrt5-1.\]
      <p><strong>Bước 3. Gom các số hạng có \(\sqrt5\).</strong> Nhớ nhân 2 với cả hai số hạng trong ngoặc:</p>
      \[A=2\sqrt5-\sqrt5+2(\sqrt5-1)=3\sqrt5-2.\]
      <div class="warn"><p><strong>Bẫy:</strong> \(\sqrt{u^2}=|u|\), không phải luôn bằng \(u\). Chẳng hạn \(\sqrt{(-3)^2}=3\), không phải \(-3\).</p></div>
    </section>

    <section>
      <h3>Câu II.1 · Tính giá trị của biểu thức \(A\)</h3>
      <p><strong>Bắt đầu từ đâu?</strong> Kiểm tra \(x=4\) thỏa \(x&gt;0,\ x\ne9\). Khi thay số, phân biệt \(x=4\) ở tử với \(\sqrt{x}=2\) ở mẫu:</p>
      \[A=\frac{x+7}{3\sqrt{x}}=\frac{4+7}{3\cdot2}=\frac{11}{6}.\]
      <p>Viết tử và mẫu riêng trước khi chia sẽ giúp em không đọc nhầm \(3\sqrt{x}\) thành \(\sqrt{3x}\).</p>
    </section>

    <section>
      <h3>Câu II.2 · Rút gọn biểu thức chứa căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhìn hai mẫu \(\sqrt{x}-3\) và \(\sqrt{x}+3\). Tích của chúng là \(x-9\), gần giống mẫu thứ ba \(9-x\) nhưng <strong>ngược dấu</strong>. Đó là dấu hiệu để đặt \(t=\sqrt{x}\) và quy đồng.</p></div>
      <p><strong>Bước 1. Đổi sang \(t\) và giữ điều kiện.</strong> Vì \(x&gt;0,\ x\ne9\), ta có \(t&gt;0,\ t\ne3\), và \(x=t^2\). Mẫu cuối là \(9-t^2=-(t-3)(t+3)\), nên phân thức cuối đổi từ dấu cộng thành dấu trừ:</p>
      \[\begin{aligned}
      B&=\frac{t+1}{t-3}+\frac{2t}{t+3}
      -\frac{7t+3}{(t-3)(t+3)}.
      \end{aligned}\]
      <p><strong>Bước 2. Quy đồng.</strong> Phân thức đầu thiếu nhân tử \(t+3\); phân thức thứ hai thiếu \(t-3\). Nhân <em>cả tử lẫn mẫu</em> với nhân tử còn thiếu. Khi ấy tử chung là:</p>
      \[ (t+1)(t+3)+2t(t-3)-(7t+3). \]
      <p>Em hãy khai triển trên giấy trước. Dấu trừ cuối phải đổi dấu cả \(7t\) lẫn \(3\):</p>
      \[\begin{aligned}
      &t^2+4t+3+2t^2-6t-7t-3\\
      &\qquad=3t^2-9t=3t(t-3).
      \end{aligned}\]
      <p><strong>Bước 3. Khử nhân tử chung.</strong> Bây giờ tử đã là một tích. Ta được phép chia cả tử và mẫu cho \(t-3\) vì \(t\ne3\):</p>
      \[B=\frac{3t(t-3)}{(t-3)(t+3)}=\frac{3t}{t+3}=\frac{3\sqrt{x}}{\sqrt{x}+3}.\]
      <p><strong>Tự kiểm tra bằng một giá trị đơn giản.</strong> Chọn \(x=1\) (được phép). Biểu thức ban đầu cho \(-1+1/2+5/4=3/4\), khớp với biểu thức rút gọn. Thử số giúp phát hiện sai dấu; chứng minh vẫn là các phép biến đổi ở trên.</p>
      <div class="memory"><p><strong>Cách làm cho bài tương tự:</strong> Điều kiện → đặt \(t=\sqrt{x}\) → phân tích mẫu → để ý dấu → quy đồng → đưa tử về tích → khử nhân tử khác 0. Mẫu mới không bằng 0 tại \(x=9\) không có nghĩa là đề gốc cho phép dùng \(x=9\).</p></div>
    </section>

    <section>
      <h3>Câu III · Từ lời văn đến hệ phương trình</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Câu hỏi hỏi số dụng cụ <em>theo kế hoạch</em>. Gọi số đó của hai xí nghiệp là \(u\) và \(v\), đều là số nguyên dương. Đừng dùng cùng một ẩn lúc thì chỉ kế hoạch, lúc thì chỉ sản lượng thực tế.</p></div>
      <p><strong>Bước 1. Tách hai dòng thông tin.</strong> Tổng kế hoạch là 350 nên \(u+v=350\). Xí nghiệp I làm <em>thêm</em> \(0{,}20u\), xí nghiệp II làm <em>thêm</em> \(0{,}10v\). Con số 50 là tổng phần làm thêm, không phải tổng thực tế.</p>
      \[\begin{cases}
        u+v=350,\\
        0{,}20u+0{,}10v=50.
      \end{cases}\]
      <p><strong>Bước 2. Chọn cách khử.</strong> Nhân phương trình đầu với \(0{,}10\) cho \(0{,}10u+0{,}10v=35\). Hai phương trình có cùng số hạng \(0{,}10v\), nên lấy phương trình thứ hai trừ phương trình vừa nhân:</p>
      \[0{,}10u=50-35=15\quad\Rightarrow\quad u=150.\]
      <p><strong>Bước 3. Thế lại và kiểm tra theo lời văn.</strong> \(v=350-150=200\). Số làm thêm lần lượt là \(20\%\cdot150=30\) và \(10\%\cdot200=20\), cộng lại đúng 50.</p>
      <div class="memory"><p><strong>Trả lời:</strong> Xí nghiệp I phải làm 150 dụng cụ, xí nghiệp II phải làm 200 dụng cụ theo kế hoạch. Với bài phần trăm, hãy gạch dưới “tổng ban đầu”, “tăng thêm” hoặc “tổng sau khi tăng” trước khi viết phương trình.</p></div>
    </section>

    <section>
      <h3>Câu IV.1 · Chọn sin, cos hay tan?</h3>
      ${g9SolutionFigure("flight", "AB là đường bay nghiêng; AH là phương ngang và BH là độ cao. Góc 20° nằm ở A.")}
      <p><strong>Bước 1. Đánh dấu cạnh đã biết và cạnh cần tìm.</strong> Tam giác \(ABH\) vuông tại \(H\), nên \(AB\) là cạnh huyền. Tính từ góc ở \(A\), \(BH=2000\) m là cạnh <em>đối</em>. Cạnh \(AH\) không cần dùng.</p>
      <p><strong>Bước 2. Chọn tỉ số chứa cả hai cạnh.</strong> Đối chia huyền là sin. Ta có:</p>
      \[\sin20^\circ=\frac{BH}{AB}=\frac{2000}{AB}
        \quad\Rightarrow\quad AB=\frac{2000}{\sin20^\circ}.\]
      <p><strong>Bước 3. Tính rồi mới làm tròn.</strong> Chọn chế độ độ (DEG), tính được khoảng \(5847{,}6088\) m. Làm tròn đến hàng phần mười: <strong>\(5847{,}6\) m</strong>. Kiểm tra nhanh: cạnh huyền phải dài hơn độ cao 2000 m. Nếu em nhân 2000 với sin, kết quả lại nhỏ hơn độ cao — đó là dấu hiệu đã đảo phép tính.</p>
    </section>

    <section>
      <h3>Câu IV.2 · Đọc hình hai tiếp tuyến và nối các ý</h3>
      ${g9SolutionFigure("ngt", "AB, AC là hai tiếp tuyến; OB và OC là bán kính. H là giao điểm của BC và OA. I là điểm trên đoạn OA thuộc đường tròn tâm O.")}
      <p>Trước khi chứng minh, hãy đánh dấu \(OB\perp AB\), \(OC\perp AC\) ở hai tiếp điểm. Đây là hai góc vuông có từ giả thiết, không phải vì nhìn hình thấy có vẻ vuông.</p>
      <h4>a) Vì sao bốn điểm \(A,B,C,O\) cùng thuộc một đường tròn?</h4>
      <p><strong>Nhìn theo mục tiêu.</strong> Cần tìm <em>một</em> đường tròn đi qua tất cả bốn điểm. Hai góc vuông ở \(B\) và \(C\) đều nhìn cùng đoạn \(AO\): hai cạnh của mỗi góc lần lượt nối tới \(A\) và \(O\). Vì vậy hãy thử đường tròn đường kính \(AO\), không phải đường tròn ban đầu tâm \(O\).</p>
      <p><strong>Viết chứng minh.</strong> Do \(AB\) là tiếp tuyến tại \(B\), \(\angle ABO=90^\circ\). Tương tự \(\angle ACO=90^\circ\). Theo tính chất điểm nhìn đoạn \(AO\) dưới góc vuông, cả \(B\) và \(C\) nằm trên đường tròn đường kính \(AO\). Hai đầu đường kính \(A,O\) cũng thuộc đường tròn đó.</p>
      <h4>b) Vì sao \(OA\perp BC\), rồi \(OH\cdot OA=R^2\)?</h4>
      <p><strong>Bước 1. Chứng minh vuông góc trước.</strong> Vì \(AB,AC\) là hai tiếp tuyến kẻ từ \(A\), \(AB=AC\). Hai bán kính cho \(OB=OC\). Do đó \(A\) và \(O\) đều cách đều \(B,C\), nên cùng nằm trên đường trung trực của \(BC\). Vậy đường thẳng \(OA\) vuông góc \(BC\) tại \(H\).</p>
      <p><strong>Bước 2. Biến tích cần chứng minh thành một tỉ số.</strong> Ta có \(OB=R\). Muốn chứng minh \(OH\cdot OA=OB^2\), hãy tìm hai tam giác cho \(OH/OB=OB/OA\). Sau bước 1, \(BH\) là đường cao của tam giác vuông \(OBA\), nên xét tam giác nhỏ \(OHB\) ngay trong tam giác lớn \(OBA\).</p>
      <p>Hai tam giác có cùng góc tại \(O\). Góc vuông tại \(H\) của tam giác nhỏ tương ứng với góc vuông tại \(B\) của tam giác lớn; thứ tự tương ứng là \(O\leftrightarrow O,\ H\leftrightarrow B,\ B\leftrightarrow A\). Vậy \(\triangle OHB\sim\triangle OBA\), suy ra</p>
      \[\frac{OH}{OB}=\frac{OB}{OA}
        \quad\Rightarrow\quad OH\cdot OA=OB^2=R^2.\]
      <h4>c) Dùng kết quả ý b, không cần tìm thêm một cặp tam giác</h4>
      <p><strong>Bước 1. Xác định đúng thứ tự điểm.</strong> Đặt \(d=OA\). Vì \(A\) ở ngoài đường tròn nên \(d&gt;R\). Từ ý b, \(OH=R^2/d&lt;R=OI\). Vậy thứ tự trên đoạn \(OA\) là \(O,H,I,A\). Đọc đúng thứ tự để biết độ dài nào trừ độ dài nào.</p>
      \[IH=OI-OH=R-\frac{R^2}{d},\qquad IA=OA-OI=d-R.\]
      <p><strong>Bước 2. Thay vào vế trái và đưa về vế phải.</strong></p>
      \[\begin{aligned}
      OA\cdot IH &= d\left(R-\frac{R^2}{d}\right)\\
                 &=dR-R^2=R(d-R)\\
                 &=OB\cdot IA.
      \end{aligned}\]
      <div class="memory"><p><strong>Cách nghĩ:</strong> Khi các đoạn đều nằm trên một đường thẳng, thử viết chúng bằng hiệu khoảng cách từ một điểm chung. Ở đây gốc chung là \(O\); ý b đã cung cấp độ dài \(OH\).</p></div>
    </section>

    <section>
      <h3>Câu V · Nhận ra tổng hai bình phương</h3>
      <p><strong>Bước 1. Ghi điều kiện.</strong> Căn \(\sqrt{3x+10}\) xác định khi \(3x+10\ge0\), tức \(x\ge-10/3\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu bình phương cả hai vế ngay, em sẽ tạo một đa thức bậc bốn. Hãy nhìn hệ số 2 trước căn. Khi dời sang trái, \(-2\sqrt{3x+10}\) có dạng \(-2u\). Trong \((u-1)^2=u^2-2u+1\), ta còn cần đúng \(u^2+1=(3x+10)+1\).</p></div>
      <p><strong>Bước 2. Tách đa thức để dành phần ghép với căn.</strong> Lấy \((3x+10)+1\) ra khỏi \(x^2+9x+20\). Phần còn lại là \(x^2+6x+9=(x+3)^2\). Thay lại, vế trái sau khi chuyển vế trở thành:</p>
      \[\begin{aligned}
      &(x+3)^2+\bigl[(3x+10)-2\sqrt{3x+10}+1\bigr]\\
      &\qquad=(x+3)^2+(\sqrt{3x+10}-1)^2.
      \end{aligned}\]
      <p><strong>Bước 3. Khi nào tổng này bằng 0?</strong> Hai bình phương đều không âm, nên <em>cả hai</em> phải bằng 0. Bình phương thứ nhất buộc \(x=-3\). Thử giá trị đó: \(3(-3)+10=1\), nên bình phương thứ hai cũng bằng 0.</p>
      <p><strong>Kiểm tra vào đề gốc:</strong> vế trái \(9-27+20=2\), vế phải \(2\sqrt1=2\). Vậy nghiệm duy nhất là <strong>\(x=-3\)</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <p>Trả lời bằng một dòng tính và một câu giải thích. Nếu không nhớ đáp số nhưng giải thích được vì sao mình chọn bước đó, em đã học được cách làm.</p>
      <ul>
        <li><strong>Dấu khi quy đồng:</strong> Với \(t\ne3,-3\), viết \(2/(9-t^2)\) với mẫu \((t-3)(t+3)\). Dấu ở tử phải là gì?</li>
        <li><strong>Lập hệ:</strong> Hai tổ dự kiến làm 200 sản phẩm. Tổ thứ nhất vượt 20%, tổ thứ hai vượt 10%, hai tổ làm thêm 28 sản phẩm. Viết hệ và tìm kế hoạch từng tổ.</li>
        <li><strong>Hình học:</strong> Cùng cấu hình câu IV.2, nếu \(OA=10\) cm và \(R=5\) cm, hãy tính \(OH\) và \(IH\). H nằm ở phía nào của I?</li>
      </ul>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(-2/[(t-3)(t+3)]\), vì \(9-t^2=-(t-3)(t+3)\).</li>
          <li>\(u+v=200\), \(0{,}20u+0{,}10v=28\). Trừ \(0{,}10(u+v)=20\) được \(0{,}10u=8\). Tổ thứ nhất 80, tổ thứ hai 120 sản phẩm.</li>
          <li>\(OH=R^2/OA=2{,}5\) cm; \(OI=5\) cm. H nằm giữa O và I, nên \(IH=5-2{,}5=2{,}5\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
