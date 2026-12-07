// Đề cuối kỳ I THCS Nguyễn Trường Tộ (Ô Chợ Dừa). Lời giải đặt sau đề gốc.
function g9NguyenTruongToWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Nguyễn Trường Tộ</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong> rồi thử viết bước tiếp theo. Hãy kiểm tra nghiệm theo cả điều kiện của biểu thức và giới hạn thực tế trong đề.</p>

    <section>
      <h3>Bài I.1 · Đưa về phương trình tích để giữ đủ nghiệm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai vế cùng có \(2x-1\). Đừng chia ngay cho nó: nếu \(2x-1=0\) thì phép chia làm mất một nghiệm.</p></div>
      <p>Chuyển hết sang một vế rồi đặt nhân tử chung:</p>
      \[10(2x-1)-(3x+7)(2x-1)=0
        \iff (2x-1)(3-3x)=0.\]
      <p>Tích bằng 0 khi \(2x-1=0\) hoặc \(3-3x=0\), nên <strong>\(x=1/2\) hoặc \(x=1\)</strong>. Với \(x=1/2\), cả hai vế bằng 0; với \(x=1\), cả hai vế bằng 10.</p>
    </section>

    <section>
      <h3>Bài I.2 · Ghi điều kiện, khử mẫu, rồi đặt nhân tử chung</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(x^2-9=(x-3)(x+3)\) chứa cả hai mẫu còn lại. Loại \(x=3\) và \(x=-3\) trước khi nhân hai vế với mẫu chung.</p></div>
      <p><strong>Bước 1. Khử mẫu khác 0, giữ ngoặc sau dấu trừ.</strong></p>
      \[\begin{aligned}
      (2x-2)(x+3)-(x-5)(x-3)&=-21\\
      (2x^2+4x-6)-(x^2-8x+15)&=-21\\
      x^2+12x-21&=-21.
      \end{aligned}\]
      <p><strong>Bước 2. Phân tích và thử điều kiện.</strong> Ta được \(x^2+12x=x(x+12)=0\). Hai giá trị \(0,-12\) đều khác \(\pm3\), nên tập nghiệm là <strong>\(\{0,-12\}\)</strong>. Không chia cho x ở bước cuối vì \(x=0\) là một nghiệm.</p>
    </section>

    <section>
      <h3>Bài I.3 · Khai triển để thấy tích xy triệt tiêu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Phương trình thứ hai trông có bậc hai, nhưng khi khai triển, mỗi vế đều có đúng một hạng tử \(2xy\). Hệ sau rút gọn chỉ còn bậc nhất.</p></div>
      <p><strong>Bước 1. Khai triển phương trình thứ hai:</strong></p>
      \[2xy-4x+10y-20=2xy-2x-6y+6.\]
      <p>Khử \(2xy\) rồi gom hạng tử, được \(-2x+16y=26\), tức \(x-8y=-13\).</p>
      <p><strong>Bước 2. Thế vào phương trình đầu.</strong> Vì \(x=8y-13\), ta có \(3(8y-13)-2y=5\), tức \(22y=44\). Vậy \(y=2\) và \(x=3\).</p>
      <p><strong>Thử lại:</strong> \(3\cdot3-2\cdot2=5\). Trong phương trình thứ hai, \(2y-4=0\) và \(2x-6=0\) nên hai vế cùng bằng 0. Nghiệm là <strong>\((x;y)=(3;2)\)</strong>.</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay giá trị của căn ở cả tử lẫn mẫu</h3>
      <p>\(x=4\) thỏa \(x\ge0\), \(x\ne1\). Dùng \(\sqrt4=2\) ở cả hai vị trí:</p>
      \[A(4)=\frac{2\cdot2-1}{2+1}=1.\]
    </section>

    <section>
      <h3>Bài II.2 · Quy đồng rồi tìm bình phương ở tử</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0\), \(t\ne1\). Mẫu \(x-1=(t-1)(t+1)\) chứa cả hai mẫu còn lại.</p></div>
      <p>Quy đồng ba phân thức, giữ dấu trừ trước tích \(t(t+1)\):</p>
      \[\begin{aligned}
      B&=\frac{(2t+5)(t-1)-t(t+1)+6}{(t-1)(t+1)}\\
       &=\frac{2t^2+3t-5-t^2-t+6}{(t-1)(t+1)}\\
       &=\frac{(t+1)^2}{(t-1)(t+1)}=\frac{t+1}{t-1}.
      \end{aligned}\]
      <p>Được khử \(t+1\) vì nó luôn dương. Vậy <strong>\(B=(\sqrt{x}+1)/(\sqrt{x}-1)\)</strong>. Kiểm tra tại \(x=4\): đề gốc cho \(9/3-2+6/3=3\), đúng bằng \(3/1\).</p>
    </section>

    <section>
      <h3>Bài II.3 · Rút gọn tích trước khi giải phương trình</h3>
      <p>Nhân A với B đã rút gọn và khử \(t+1&gt;0\):</p>
      \[P=\frac{2t-1}{t+1}\cdot\frac{t+1}{t-1}=\frac{2t-1}{t-1}.\]
      <p>Vì \(t\ne1\), nhân hai vế của phương trình với \(4(t-1)\) được:</p>
      \[P=\frac94\iff 4(2t-1)=9(t-1)\iff t=5.\]
      <p>Vậy <strong>\(x=25\)</strong>. Giá trị này thỏa điều kiện và cho \(P=(10-1)/(5-1)=9/4\). Đây là phương trình, không cần xét dấu của mẫu như khi nhân một bất phương trình.</p>
    </section>

    <section>
      <h3>Bài III.1 · Phần tăng thêm gồm hai dải và một góc</h3>
      ${g9SolutionFigure('nguyenTruongToGarden', 'ABCD là vườn cũ; AEFG là vườn sau khi tăng chiều dài thêm 2 m và chiều rộng thêm 3 m. Phần ngoài đường nét đứt là diện tích tăng thêm.')}
      <p><strong>Bước 1. Lập phương trình chu vi.</strong> Gọi a, b là chiều dài và chiều rộng ban đầu (m), \(a\ge b&gt;0\). Ta có \(2(a+b)=50\), tức \(a+b=25\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Diện tích mới là \((a+2)(b+3)\). Lấy nó trừ \(ab\), không chỉ nhân \(2\cdot3\): còn hai dải dọc theo các cạnh cũ.</p></div>
      <p><strong>Bước 2. Lập phương trình diện tích và khử b.</strong></p>
      \[(a+2)(b+3)-ab=72\iff 3a+2b+6=72\iff 3a+2b=66.\]
      <p>Trừ \(2(a+b)=50\) được \(a=16\), rồi \(b=9\). Diện tích vườn ban đầu là <strong>\(16\cdot9=144\) m²</strong>. Thử lại: chu vi là 50 m, diện tích mới \(18\cdot12=216\) m², tăng đúng 72 m².</p>
    </section>

    <section>
      <h3>Bài III.2 · Hai nghiệm đại số, chỉ một nghiệm phù hợp năng suất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dù làm nhanh hơn mỗi giờ, người công nhân được giao nhiều sản phẩm hơn. Hãy so hai <em>thời gian</em>, không so riêng hai năng suất.</p></div>
      <p><strong>Bước 1. Đặt ẩn và đổi đơn vị.</strong> Gọi x là số sản phẩm/giờ dự định. Thực tế làm \(x+10\) sản phẩm/giờ và không thể vượt 60, nên \(0&lt;x\le50\). Đổi 6 phút thành \(1/10\) giờ. Thời gian thực tế trừ dự định bằng:</p>
      \[\frac{150}{x+10}-\frac{120}{x}=\frac1{10}.\]
      <p><strong>Bước 2. Nhân với \(10x(x+10)\ne0\).</strong></p>
      \[\begin{aligned}
      1500x-1200(x+10)&=x(x+10)\\
      x^2-290x+12000&=0\\
      (x-50)(x-240)&=0.
      \end{aligned}\]
      <p>Để phân tích, tìm 50 và 240 có tổng 290 và tích 12 000. Chỉ \(x=50\) thỏa giới hạn; \(x=240\) sẽ đòi năng suất thực tế 250, vượt 60.</p>
      <p><strong>Bước 3. Thử lại.</strong> Dự định mất \(120/50=2{,}4\) giờ; thực tế mất \(150/60=2{,}5\) giờ. Chênh đúng 6 phút. Vậy dự định làm <strong>50 sản phẩm/giờ</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Tìm đường kính từ hai góc vuông</h3>
      ${g9SolutionFigure('ngocThuyTangents', 'B và C là hai tiếp điểm. Đường tròn nét đứt có đường kính AO; đường tròn nét liền là đường tròn tâm O ban đầu.')}
      <p>Vì \(OB\perp AB\) và \(OC\perp AC\), ta có \(\angle ABO=\angle ACO=90^\circ\). B và C cùng nhìn AO dưới góc vuông, nên thuộc đường tròn đường kính AO. Hai đầu A, O cũng thuộc đường tròn này. Vậy <strong>A, B, O, C cùng thuộc một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Dùng đường trung trực rồi nhận ra hình chiếu</h3>
      ${g9SolutionFigure('ngocThuySecant', 'BH là đường cao xuống cạnh huyền OA của tam giác OBA. Các điểm M, N trên tia AO sẽ dùng ở ý 3.')}
      <p><strong>Bước 1. Chứng minh vuông góc.</strong> \(OB=OC\) vì là bán kính, \(AB=AC\) vì là hai tiếp tuyến từ cùng điểm A. Vậy O và A cùng cách đều B, C; đường OA là đường trung trực của BC. Do đó <strong>\(OA\perp BC\)</strong> tại H.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đổi hệ thức cần chứng minh thành \(OH/OB=OB/OA\). Hãy tìm hai tam giác vuông có các cạnh đó và có góc O chung.</p></div>
      <p><strong>Bước 2. Dùng đồng dạng.</strong> H là chân đường cao từ B xuống cạnh huyền OA. Hai tam giác \(OHB\) và \(OBA\) có góc O chung và hai góc vuông ở H và B, nên:</p>
      \[\triangle OHB\sim\triangle OBA\quad\Longrightarrow\quad
        \frac{OH}{OB}=\frac{OB}{OA}\quad\Longrightarrow\quad OH\cdot OA=OB^2=R^2.\]
    </section>

    <section>
      <h3>Bài IV.3 · Viết cả hai tích theo AO và R</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trên tia AO, thứ tự là A, M, O, N. Đọc thứ tự điểm để thấy khi nào cộng R, khi nào trừ R.</p></div>
      <p>Vì \(OM=ON=R\), ta có \(AM=AO-R\), \(AN=AO+R\). Do đó:</p>
      \[AM\cdot AN=(AO-R)(AO+R)=AO^2-R^2.\]
      <p>H nằm giữa A và O (chân đường cao xuống cạnh huyền OA), nên \(AH=AO-OH\). Dùng kết quả ý 2:</p>
      \[AH\cdot AO=AO^2-OH\cdot AO=AO^2-R^2.\]
      <p>Hai tích cùng bằng một biểu thức, nên <strong>\(AM\cdot AN=AH\cdot AO\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.4 · Chuyển trung điểm qua hai đoạn song song</h3>
      ${g9SolutionFigure('ngocThuyTalet', 'Kéo dài DC gặp tia BA tại L. Khi A chia đôi BL, phép cắt song song qua CE sẽ cho K chia đôi CE.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cần chứng minh K chia đôi CE. Tìm một đoạn song song với CE mà A chia đôi, để chuyển tỉ số qua hai tam giác có chung đỉnh D.</p></div>
      <p><strong>Bước 1. Dựng đoạn lớn BL.</strong> Gọi L là giao điểm của DC và BA. Do BD là đường kính, \(\angle BCD=90^\circ\), nên \(CD\perp BC\). Theo ý 2, \(AO\perp BC\), suy ra \(CD\parallel AO\); vì AO cắt BA, nên L tồn tại.</p>
      <p><strong>Bước 2. Chứng minh A là trung điểm BL.</strong> Tam giác BDL vuông tại B và C là chân đường cao xuống DL, nên C nằm giữa D và L. Tam giác BCL vuông tại C; trung điểm cạnh huyền BL cách đều B và C. Mà \(AB=AC\) và A nằm trên đường BL. Đường trung trực BC chỉ cắt đường BL ở một điểm, nên A là trung điểm BL, tức \(BA=AL\).</p>
      <p><strong>Bước 3. Dùng hai cặp tam giác đồng dạng.</strong> Vì \(BA\perp BD\) và \(CE\perp BD\), nên \(CE\parallel BL\). Trong tam giác DBL, E thuộc DB, C thuộc DL; đường DA cắt đoạn song song EC tại K. Từ \(\triangle DEK\sim\triangle DBA\) và \(\triangle DCK\sim\triangle DLA\):</p>
      \[\frac{EK}{BA}=\frac{DK}{DA}=\frac{KC}{AL}.\]
      <p>Vì \(BA=AL\), suy ra \(EK=KC\). Vậy <strong>K là trung điểm CE</strong>.</p>
    </section>

    <section>
      <h3>Bài V.1 · Trừ cận rồi tìm bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh vế trái ít nhất bằng \(3/2\), hãy trừ \(3/2\) rồi thử viết hiệu dưới dạng không âm. Thử \(x=1\) cho dấu bằng, nên tìm nhân tử \(x-1\).</p></div>
      <p>Với \(x&gt;0\), quy đồng rồi nhóm tử:</p>
      \[\begin{aligned}
      \frac{x^2}{2}+\frac1x-\frac32
      &=\frac{x^3-3x+2}{2x}\\
      &=\frac{(x-1)(x^2+x-2)}{2x}\\
      &=\frac{(x-1)^2(x+2)}{2x}\ge0.
      \end{aligned}\]
      <p>Mẫu \(2x&gt;0\) và \(x+2&gt;0\), nên kết quả đúng với mọi x dương. Dấu bằng xảy ra đúng khi \(x=1\).</p>
    </section>

    <section>
      <h3>Bài V.2 · Biến các phân thức hai biến thành ba nghịch đảo</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ý 1 đã cho cận cho \(a^2/2+1/a\), và tương tự với b, c. Sau khi khai triển đề, phần bình phương đã đúng dạng này; ta chỉ cần so phần phân thức với \(1/a+1/b+1/c\).</p></div>
      <p><strong>Bước 1. Quy đồng phần phân thức.</strong> Vì \(a,b,c&gt;0\), hiệu hai tổng là:</p>
      \[\begin{aligned}
      &\left(\frac{a}{bc}+\frac{b}{ca}+\frac{c}{ab}\right)
         -\left(\frac1a+\frac1b+\frac1c\right)\\
      &=\frac{a^2+b^2+c^2-ab-bc-ca}{abc}\\
      &=\frac{(a-b)^2+(b-c)^2+(c-a)^2}{2abc}\ge0.
      \end{aligned}\]
      <p><strong>Bước 2. Dùng ý 1 ba lần.</strong> Sau khi khai triển, vế trái đề bài không nhỏ hơn</p>
      \[\left(\frac{a^2}{2}+\frac1a\right)+
        \left(\frac{b^2}{2}+\frac1b\right)+
        \left(\frac{c^2}{2}+\frac1c\right)\ge3\cdot\frac32=\frac92.\]
      <p>Vậy bất đẳng thức được chứng minh. Ba lần áp dụng ý 1 đều đạt dấu bằng khi \(a=b=c=1\); khi đó phép so sánh ở bước 1 cũng đạt dấu bằng.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \(5(x-4)=(2x+1)(x-4)\). Vì sao không chia ngay cho \(x-4\)?</li>
        <li>Giữ A và B ở Bài II. Tìm x để \(AB=5/2\).</li>
        <li>Trong hình Bài IV, nếu \(AO=10\) cm và \(R=6\) cm, tính \(AM\cdot AN\) và độ dài AH.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Chuyển vế được \((x-4)(4-2x)=0\), nên \(x=4\) hoặc \(x=2\). Chia ngay cho \(x-4\) làm mất nghiệm 4.</li>
          <li>Với \(t=\sqrt{x}\), \(2(2t-1)=5(t-1)\) cho \(t=3\), tức \(x=9\) (thỏa điều kiện).</li>
          <li>\(AM\cdot AN=(10-6)(10+6)=64\) cm². Vì \(AH\cdot AO=64\), nên \(AH=6{,}4\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
