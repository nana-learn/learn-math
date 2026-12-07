// Đề cuối kỳ I THCS Tân Triều. Lời giải chỉ hiện sau đề gốc.
function g9TanTrieuWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Tân Triều</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong>, thử viết bước tiếp theo rồi đối chiếu. Với mỗi đáp số, hãy kiểm tra điều kiện, đơn vị hoặc cách làm tròn.</p>

    <section>
      <h3>Câu 1.1 · Tách hiệu hai bình phương để chọn mẫu chung</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(x^2-25=(x-5)(x+5)\), nên đây là mẫu chung. Ghi \(x\ne5\) và \(x\ne-5\) trước khi khử mẫu.</p></div>
      <p><strong>Bước 1. Nhân cả hai vế với mẫu chung khác 0.</strong> Phân thức đầu thiếu \(x+5\), phân thức thứ hai thiếu \(x-5\):</p>
      \[x(x+5)-2(x-5)=x^2.\]
      <p><strong>Bước 2. Khai triển và kiểm tra nghiệm.</strong> Vế trái bằng \(x^2+5x-2x+10=x^2+3x+10\). Khử \(x^2\) ở hai vế, được \(3x+10=0\). Giá trị \(-10/3\) khác \(\pm5\), nên phương trình có nghiệm <strong>\(x=-10/3\)</strong>. Chú ý dấu trừ trước ngoặc làm \(-2\cdot(-5)=+10\).</p>
    </section>

    <section>
      <h3>Câu 1.2 · Khai triển rồi nhận ra hai hạng tử bậc hai triệt tiêu</h3>
      <p>Khai triển \((x+1)(2x-1)=2x^2-x+2x-1=2x^2+x-1\). Trừ \(2x^2\) ở cả hai vế, rồi gom x:</p>
      \[2x^2+x-1&lt;2x^2-4x+1\iff x-1&lt;-4x+1\iff 5x&lt;2.\]
      <p>Chia 5 dương giữ nguyên chiều: <strong>\(x&lt;2/5\)</strong>. Thử \(x=0\): \(-1&lt;1\) đúng. Mốc \(2/5\) cho hai vế bằng nhau nên không lấy.</p>
    </section>

    <section>
      <h3>Câu 2.1 · Thay đúng giá trị của căn số học</h3>
      <p>\(x=16\) thỏa \(x&gt;0\) và \(x\ne9\). Dùng \(\sqrt{16}=4\) ở cả tử và mẫu:</p>
      \[A(16)=\frac{4}{3\cdot4+1}=\frac4{13}.\]
    </section>

    <section>
      <h3>Câu 2.2 · Quy đồng với mẫu đã phân tích</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t&gt;0\) và \(t\ne3\). Khi đó \(x-9=(t-3)(t+3)\) là mẫu chung của ba phân thức.</p></div>
      <p><strong>Bước 1. Quy đồng.</strong> Nhân cả tử và mẫu của phân thức thứ hai với \(t-3\), của phân thức thứ ba với \(t+3\):</p>
      \[B=\frac{t^2+3+2(t-3)+(t+3)}{(t-3)(t+3)}.\]
      <p><strong>Bước 2. Gom tử và khử nhân tử chung.</strong> Tử số bằng \(t^2+3t=t(t+3)\). Vì \(t+3&gt;0\), được khử \(t+3\):</p>
      \[B=\frac{t}{t-3}=\frac{\sqrt{x}}{\sqrt{x}-3}.\]
      <p><strong>Tự kiểm tra:</strong> Khi \(x=16\), biểu thức gốc cho \(19/7+2/7+1=4\); dạng rút gọn cũng cho \(4/(4-3)=4\).</p>
    </section>

    <section>
      <h3>Câu 2.3 · Đưa về xét dấu thay vì nhân với mẫu chưa biết dấu</h3>
      <p>Vì \(t&gt;0\), \(A=t/(3t+1)\ne0\). Chia B cho A, rồi trừ 3 ở cả hai vế:</p>
      \[P=\frac{t}{t-3}:\frac{t}{3t+1}=\frac{3t+1}{t-3},
        \qquad P-3=\frac{10}{t-3}.\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tử 10 luôn dương, nên \(P-3&lt;0\) đúng khi mẫu \(t-3\) âm. Cách này không cần chia trường hợp để nhân chéo.</p></div>
      <p>Kết hợp điều kiện, \(0&lt;t&lt;3\), tức \(0&lt;x&lt;9\). Các số nguyên thỏa là 1 đến 8, nên lớn nhất là <strong>8</strong>. \(x=9\) không xác định; với \(x&gt;9\) thì \(P-3&gt;0\).</p>
    </section>

    <section>
      <h3>Câu 3.1 · Viết giá trị của số trước và sau khi đảo chữ số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dùng a cho chữ số hàng chục và b cho chữ số hàng đơn vị. Số ban đầu là \(10a+b\), không phải \(a+b\). Khi đảo, b chuyển sang hàng chục nên số mới là \(10b+a\).</p></div>
      <p><strong>Bước 1. Lập hệ.</strong> a, b là các chữ số, \(1\le a\le9\), \(0\le b\le9\). Tổng chữ số bằng 12 và số mới lớn hơn 54:</p>
      \[\begin{cases}a+b=12,\\(10b+a)-(10a+b)=54.\end{cases}\]
      <p><strong>Bước 2. Giải và thử lại.</strong> Phương trình thứ hai cho \(9(b-a)=54\), tức \(b-a=6\). Cộng với \(a+b=12\), được \(2b=18\), nên \(b=9\), \(a=3\). Vậy số cần tìm là <strong>39</strong>; kiểm tra \(3+9=12\) và \(93-39=54\).</p>
    </section>

    <section>
      <h3>Câu 3.2 · Đếm số tuần thêm, không đếm lại tuần đầu</h3>
      <p>Gọi n là số tuần nguyên không âm <em>sau tuần đầu</em>. Theo mức trung bình dự kiến, tổng lượt tương tác là \(12500+4500n\). “Ít nhất 50 000” tương ứng với:</p>
      \[12500+4500n\ge50000\iff 4500n\ge37500\iff n\ge\frac{25}{3}.\]
      <p>Phải làm tròn lên để đạt mục tiêu. Sau 8 tuần thêm chỉ có 48 500 lượt, còn 9 tuần thêm cho 53 000 lượt. Vậy công ty cần duy trì <strong>ít nhất 9 tuần nữa</strong>, tức 10 tuần nếu tính cả tuần đầu.</p>
    </section>

    <section>
      <h3>Câu 4.1 · Lấy hình tròn lớn trừ diện tích hồ</h3>
      ${g9SolutionFigure('tanTrieuPath', 'OU = 50 m là bán kính hồ; UV = 5 m là bề rộng lối đi. Bán kính tính đến mép ngoài là OV = 55 m.')}
      <p><strong>Bước 1. Tính diện tích hồ.</strong> \(S_{\text{hồ}}\approx3{,}14\cdot50^2=\mathbf{7850}\ \text{m}^2\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 5 m là độ rộng của vành khăn, không phải bán kính của một hình tròn cần tính. Lối đi là phần bên trong bán kính 55 m nhưng bên ngoài bán kính 50 m.</p></div>
      <p><strong>Bước 2. Tính hiệu rồi mới làm tròn.</strong></p>
      \[S_{\text{lối đi}}\approx3{,}14(55^2-50^2)=3{,}14\cdot525=1648{,}5\ \text{m}^2.\]
      <p>Làm tròn đến hàng đơn vị, được <strong>1 649 m²</strong>. Kiểm tra: cộng hai diện tích <em>trước khi làm tròn</em> được \(3{,}14\cdot55^2=9498{,}5\) m².</p>
    </section>

    <section>
      <h3>Câu 4.2a · Hai góc vuông cùng nhìn đoạn OC</h3>
      ${g9SolutionFigure('tanTrieuCyclic', 'Hai bán kính OA và OM vuông góc với các tiếp tuyến tại A, M. Đường tròn nét đứt có đường kính OC.')}
      <p>Vì CA và CM là các tiếp tuyến, \(OA\perp CA\) và \(OM\perp CM\). Do đó \(\angle OAC=\angle OMC=90^\circ\). Cả A và M nhìn OC dưới góc vuông, nên đều thuộc đường tròn đường kính OC. Hai đầu O, C cũng thuộc đường tròn đó.</p>
      <p>Vậy <strong>O, A, C, M cùng thuộc một đường tròn</strong>, khác với đường tròn tâm O ban đầu.</p>
    </section>

    <section>
      <h3>Câu 4.2b · Từ đường trung bình đến tiếp tuyến thứ hai</h3>
      ${g9SolutionFigure('tanTrieuMidline', 'OH song song AM nên H là trung điểm MB. Đường OD vuông góc MB tại H; phản chiếu qua OD đổi M thành B và giữ nguyên O, D.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> O là trung điểm AB, còn OH song song AM theo cách dựng. Hai dữ kiện này gợi ý định lý đường trung bình trong tam giác AMB.</p></div>
      <p><strong>Bước 1. Xác định H.</strong> Đường qua trung điểm O của AB và song song AM cắt MB tại trung điểm H. Do đó \(OH\) là đường trung bình, nên <strong>\(OH=AM/2\)</strong>.</p>
      <p><strong>Bước 2. Nhận ra trục đối xứng.</strong> Vì \(\angle AMB=90^\circ\) (chắn đường kính AB), nên \(AM\perp MB\). Suy ra \(OD\perp MB\) vì hai đường OD và AM song song. OD đi qua trung điểm H, nên là đường trung trực của MB.</p>
      <p><strong>Bước 3. Chuyển góc vuông ở M sang B.</strong> Qua trục OD, M và B đối xứng; O, D giữ nguyên. Do \(OM\perp MD\) (MD nằm trên tiếp tuyến tại M), ảnh đối xứng của hai đường này thỏa \(OB\perp BD\). Vậy <strong>BD là tiếp tuyến tại B</strong>.</p>
    </section>

    <section>
      <h3>Câu 4.2c · Chứng minh MK là đường trung trực của HE</h3>
      ${g9SolutionFigure('tanTrieuPerpendicular', 'Thêm F là hình chiếu của K lên OM. Hai tam giác OHM và OFK bằng nhau. Tứ giác MEKF là hình chữ nhật, giúp chuyển độ dài MF sang KE.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn \(HE\perp MK\), thử chứng minh cả M và K cách đều H, E. Đề đã cho góc vuông tại E và ý b cho góc vuông tại H, nên hai tam giác KHM và KEM có chung cạnh huyền MK. Chỉ thiếu một cặp cạnh bằng nhau.</p></div>
      <p><strong>Bước 1. Thêm một hình chiếu để so độ dài.</strong> Gọi F là hình chiếu của K lên OM. Theo ý b, \(MH\perp OK\). Vì \(OM=OK=R\), hai tam giác vuông OHM và OFK có cùng cạnh huyền và cùng góc nhọn tại O (góc giữa OM và OK), nên bằng nhau. Suy ra \(OH=OF\).</p>
      <p><strong>Bước 2. Đổi đoạn chênh lệch thành KE.</strong> H, F lần lượt nằm giữa O và K, O và M: chúng là chân chiếu của hai bán kính hợp thành góc nhọn. Do đó \(KH=OK-OH=OM-OF=MF\). Hai đường KE và OM cùng vuông góc CD nên song song. Lại có \(KF\perp OM\) và \(ME\perp OM\) vì ME nằm trên tiếp tuyến tại M. Vậy MEKF là hình chữ nhật, cho \(KE=MF=KH\).</p>
      <p><strong>Bước 3. Dùng cạnh huyền và một cạnh góc vuông.</strong> Hai tam giác KHM và KEM vuông tại H và E, có chung cạnh huyền MK và \(KH=KE\), nên bằng nhau. Do đó \(MH=ME\). Cả K và M đều nằm trên đường trung trực của HE, nên <strong>\(HE\perp MK\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 5 · Tối đa hóa doanh thu theo số nấc tăng giá</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Doanh thu bằng giá vé nhân số vé bán được. Tăng giá làm thừa số thứ nhất tăng, nhưng thừa số thứ hai giảm. Hãy viết cả hai theo cùng một ẩn.</p></div>
      <p><strong>Bước 1. Gọi n là số nấc tăng 5 nghìn đồng.</strong> n là số nguyên, \(0\le n\le30\) để số ghế bán ra không âm. Giá mới là \(100+5n\) nghìn đồng/vé; có \(120-4n\) vé bán được.</p>
      <p><strong>Bước 2. Hoàn thành bình phương.</strong> Doanh thu một suất chiếu (nghìn đồng) là:</p>
      \[\begin{aligned}
      D&=(100+5n)(120-4n)\\
       &=12000+200n-20n^2\\
       &=12500-20(n-5)^2\le12500.
      \end{aligned}\]
      <p><strong>Bước 3. Kiểm tra dấu bằng và trả lời đúng đại lượng.</strong> Dấu bằng đạt khi \(n=5\), là số nguyên trong phạm vi cho phép. Lúc đó bán 100 vé, doanh thu \(125\cdot100=12500\) nghìn đồng. Vậy <strong>giá vé mới là 125 000 đồng</strong>, tức tăng 25 000 đồng so với giá cũ.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giữ biểu thức P và điều kiện của Câu 2. Tìm các số nguyên dương x để \(P&gt;3\).</li>
        <li>Đã có 12 500 lượt tương tác. Nếu mỗi tuần tiếp theo dự kiến thêm 5 000 lượt thì cần ít nhất bao nhiêu tuần nữa để đạt 50 000 lượt?</li>
        <li>Nếu một bài khác cho doanh thu \(8000+240n-20n^2\) nghìn đồng với \(0\le n\le20\) nguyên, doanh thu lớn nhất là bao nhiêu và ở n nào?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(P-3=10/(t-3)&gt;0\) khi \(t&gt;3\), tức \(x&gt;9\). Các nghiệm nguyên là 10, 11, 12, …; không có số lớn nhất.</li>
          <li>\(12500+5000n\ge50000\) cho \(n\ge7{,}5\). Cần thêm 8 tuần; 7 tuần chỉ cho 47 500 lượt.</li>
          <li>Viết \(8720-20(n-6)^2\). Dấu bằng đạt ở \(n=6\), doanh thu lớn nhất là 8,72 triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
