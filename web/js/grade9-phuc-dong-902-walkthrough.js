// Mã đề 902: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9PhucDong902Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phúc Đồng, mã 902</h2>
    <p>Đọc câu hỏi trước, rồi thử viết bước đầu trên giấy. Khi đối chiếu lời giải, hãy tự hỏi: <strong>Chi tiết nào trong đề gợi ra bước này?</strong> Nếu đáp số khác, tìm dòng đầu tiên em làm khác thay vì chỉ sửa kết quả cuối.</p>

    <section>
      <h3>Bài I.1 · Tách số chính phương để thấy căn chung</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hạng đầu đã có \(\sqrt3\). Thử chia 12, 48 và 75 cho 3: kết quả lần lượt là 4, 16, 25, đều là số chính phương.</p></div>
      <p><strong>Bước 1. Đưa mọi căn về \(\sqrt3\).</strong> \(\sqrt{12}=2\sqrt3\), \(\sqrt{48}=4\sqrt3\), \(\sqrt{75}=5\sqrt3\).</p>
      <p><strong>Bước 2. Nhân hết hệ số bên ngoài rồi gom.</strong> Chẳng hạn \(-7\sqrt{75}=-7\cdot5\sqrt3=-35\sqrt3\), không phải \(-7\cdot25\sqrt3\).</p>
      \[\begin{aligned}
      2\sqrt3-\sqrt{12}+5\sqrt{48}-7\sqrt{75}
        &=(2-2+5\cdot4-7\cdot5)\sqrt3\\
        &=(20-35)\sqrt3=-15\sqrt3.
      \end{aligned}\]
      <p><strong>Kiểm tra dấu:</strong> Hai hạng đầu triệt tiêu nhau; phần dương \(20\sqrt3\) nhỏ hơn phần bị trừ \(35\sqrt3\), nên kết quả âm.</p>
    </section>

    <section>
      <h3>Bài I.2 · Gom căn trước, cô lập căn sau</h3>
      <p><strong>Bước 1. Ghi điều kiện.</strong> Vì \(4x+12=4(x+3)\) và \(9x+27=9(x+3)\), ba biểu thức dưới căn đều không âm khi \(x+3\ge0\), tức \(x\ge-3\).</p>
      <div class="idea"><p><strong>Vì sao chưa bình phương hai vế?</strong> Ba căn có cùng phần \(x+3\). Đặt \(u=\sqrt{x+3}\ge0\), chúng lần lượt bằng \(u,2u,3u\). Ta giải được ngay một phương trình bậc nhất theo \(u\), không cần bình phương một tổng.</p></div>
      <p><strong>Bước 2. Giữ hệ số \(-4\) ngoài căn thứ ba.</strong></p>
      \[u+2u-4\cdot3u=-18\quad\iff\quad -9u=-18\quad\iff\quad u=2.\]
      <p><strong>Bước 3. Trả về \(x\).</strong> \(\sqrt{x+3}=2\) nên \(x+3=4\), tức \(x=1\). Thử vào đề: ba căn bằng 2, 4 và 6; vế trái là \(2+4-4\cdot6=-18\). Vậy nghiệm duy nhất là \(x=1\).</p>
    </section>

    <section>
      <h3>Bài I.3 · Bỏ mẫu bằng bội chung dương</h3>
      <p><strong>Bước 1. Nhân với 21.</strong> Vì 21 chia hết cho 3 và 7, mẫu 3 để lại hệ số 7; mẫu 7 để lại hệ số 3. Nhân với số dương không đổi chiều bất phương trình:</p>
      \[\begin{aligned}
      7(5-x)&\le3(4x+9)\\
      35-7x&\le12x+27\\
      8&\le19x\quad\Rightarrow\quad x\ge\frac8{19}.
      \end{aligned}\]
      <p><strong>Bước 2. Kiểm tra dấu và mốc.</strong> Khi chia cho 19 dương, dấu vẫn là \(\le\): \(8/19\le x\), cũng là \(x\ge8/19\). Ở mốc \(x=8/19\), hai vế đề gốc đều bằng \(29/19\), nên lấy cả mốc.</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay số vào A</h3>
      <p>Kiểm tra 36 thỏa \(x&gt;0,\ x\ne9\). Dùng căn bậc hai số học \(\sqrt{36}=6\), không dùng \(-6\):</p>
      \[A=\frac{3+\sqrt{36}}{\sqrt{36}}=\frac{3+6}{6}=\frac32.\]
    </section>

    <section>
      <h3>Bài II.2 · Rút gọn trong ngoặc rồi mới chia</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\). Khi đó \(x-9=t^2-9=(t-3)(t+3)\), nên mẫu của phân thức thứ nhất chứa đúng hai nhân tử xuất hiện ở phần còn lại.</p></div>
      <p><strong>Bước 1. Giữ điều kiện.</strong> \(x&gt;0,\ x\ne9\) cho \(t&gt;0,\ t\ne3\). Nhờ vậy số chia \(t/(t-3)\) vừa xác định vừa khác 0.</p>
      <p><strong>Bước 2. Cộng hai phân thức trong ngoặc.</strong> Mẫu \(t+3\) còn thiếu \(t-3\), nên nhân cả tử và mẫu của phân thức thứ hai với \(t-3\):</p>
      \[\begin{aligned}
      \frac{t^2+3}{(t-3)(t+3)}+\frac1{t+3}
        &=\frac{t^2+3+(t-3)}{(t-3)(t+3)}\\
        &=\frac{t(t+1)}{(t-3)(t+3)}.
      \end{aligned}\]
      <p><strong>Bước 3. Chia bằng cách nhân với nghịch đảo.</strong> Chỉ lúc này mới khử các nhân tử \(t\) và \(t-3\). Chúng khác 0 theo điều kiện:</p>
      \[B=\frac{t(t+1)}{(t-3)(t+3)}\cdot\frac{t-3}{t}=\frac{t+1}{t+3}=\frac{\sqrt{x}+1}{\sqrt{x}+3}.\]
      <p><strong>Tự kiểm tra:</strong> Tại \(x=1\), ngoặc ban đầu bằng \(4/(-8)+1/4=-1/4\), số chia bằng \(1/(-2)\). Kết quả là \(1/2\), khớp với \((1+1)/(1+3)\).</p>
    </section>

    <section>
      <h3>Bài II.3 · Giải theo t, tìm số nguyên theo x</h3>
      <p><strong>Bước 1. Dùng kết quả vừa rút gọn.</strong> \(A=(t+3)/t\), còn \(B=(t+1)/(t+3)\). Nhân lại, \(t+3\) triệt tiêu:</p>
      \[AB=\frac{t+3}{t}\cdot\frac{t+1}{t+3}=\frac{t+1}{t}.\]
      <p><strong>Bước 2. Nhân chéo sau khi xét dấu.</strong> Vì \(2t&gt;0\), ta có:</p>
      \[\frac{t+1}{t}&gt;\frac32\quad\iff\quad 2t+2&gt;3t\quad\iff\quad t&lt;2.\]
      <p><strong>Bước 3. Quay lại \(x\).</strong> Từ \(0&lt;t&lt;2\) suy ra \(0&lt;x=t^2&lt;4\). Lấy những giá trị nguyên của <em>\(x\)</em>: \(1,2,3\). Cả ba đều khác 9. Không cần \(t\) nguyên: chẳng hạn \(x=2\) vẫn hợp lệ dù \(t=\sqrt2\) không nguyên.</p>
      <div class="memory"><p><strong>Kiểm tra biên:</strong> \(x=0\) không thuộc điều kiện xác định; \(x=4\) cho \(AB=3/2\), không thỏa dấu lớn hơn nghiêm ngặt.</p></div>
    </section>

    <section>
      <h3>Bài III.1 · Ít xe hơn thì tải trên một xe tăng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tổng tải 60 tấn không đổi; số xe thay đổi. Cụm “nhiều hơn 1 tấn” nói về tải của <em>mỗi xe</em>, không phải tổng hàng.</p></div>
      <p><strong>Bước 1. Đặt ẩn và so sánh hai tình huống.</strong> Gọi \(n\) là số xe ban đầu, nguyên và \(n&gt;3\) để sau khi bớt vẫn còn xe. Ban đầu mỗi xe dự kiến chở \(60/n\) tấn. Sau khi bớt 3 xe, mỗi xe chở \(60/(n-3)\) tấn. Lấy tải mới trừ tải cũ:</p>
      \[\frac{60}{n-3}-\frac{60}{n}=1.\]
      <p><strong>Bước 2. Quy đồng và giải.</strong> Tử chung \(60n-60(n-3)=180\). Vì mẫu \(n(n-3)\) khác 0:</p>
      \[\begin{aligned}
      n(n-3)&=180\\
      n^2-3n-180&=0\\
      (n-15)(n+12)&=0.
      \end{aligned}\]
      <p>Hai số \(-15\) và \(12\) có tổng \(-3\), tích \(-180\), nên ta tách được như dòng cuối. Loại \(n=-12\) vì không thể là số xe; nhận \(n=15\).</p>
      <p><strong>Bước 3. Thử bằng số tấn trên mỗi xe.</strong> Ban đầu \(60/15=4\) tấn/xe. Còn 12 xe thì \(60/12=5\) tấn/xe, tăng đúng 1 tấn. Vậy đội có <strong>15 xe lúc đầu</strong>.</p>
    </section>

    <section>
      <h3>Bài III.2 · Lập phương trình cho tiền lãi, không phải vốn</h3>
      <p><strong>Bước 1. Tách vốn thành hai khoản.</strong> Gọi \(u\) (triệu đồng) là vốn khoản lãi suất 6%, với \(0&lt;u&lt;800\). Vốn khoản lãi suất 8% là \(800-u\) triệu.</p>
      <p><strong>Bước 2. Tính phần lãi của mỗi khoản sau một năm.</strong> Đổi 6% và 8% thành \(0{,}06\) và \(0{,}08\). Chỉ cộng phần lãi rồi đặt bằng 54:</p>
      \[\begin{aligned}
      0{,}06u+0{,}08(800-u)&=54\\
      64-0{,}02u&=54\\
      0{,}02u&=10\quad\Rightarrow\quad u=500.
      \end{aligned}\]
      <p><strong>Bước 3. Tính phần còn lại và kiểm tra.</strong> Khoản thứ nhất là <strong>500 triệu</strong>, khoản thứ hai là <strong>300 triệu đồng</strong>. Lãi tương ứng \(0{,}06\cdot500=30\) và \(0{,}08\cdot300=24\) triệu, cộng lại đúng 54 triệu.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Hình quạt là một phần của hình tròn</h3>
      ${g9SolutionFigure("fan", "Hai nan biên OA và OB dài 25 cm, tạo góc 130° tại tâm O. Phần tô màu là hình quạt OAB, có biên cong là cung AB.")}
      <p><strong>Bước 1. Tính tỉ phần theo góc ở tâm.</strong> Hình tròn trọn vẹn có góc \(360^\circ\), còn quạt chiếm \(130/360\) vòng. Diện tích cũng bằng chừng ấy phần của diện tích hình tròn bán kính 25 cm:</p>
      \[S=\frac{130}{360}\pi\cdot25^2\approx\frac{130}{360}\cdot3{,}14\cdot625=708{,}6805\ldots\;\text{cm}^2.\]
      <p><strong>Bước 2. Làm tròn ở dòng cuối.</strong> Hàng phần trăm là hai chữ số sau dấu phẩy. Chữ số thứ ba là 0, nên kết quả là <strong>708,68 cm²</strong>. Kiểm tra: góc 130° nhỏ hơn nửa vòng tròn, nên diện tích quạt phải nhỏ hơn một nửa diện tích hình tròn.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Hai tiếp tuyến, một đường cao và một trung điểm</h3>
      <h4>a) Tìm đường tròn qua A, B, C, O</h4>
      ${g9SolutionFigure("ngocThuyTangents", "B và C là tiếp điểm. Đường tròn nét đứt có đường kính AO, không phải đường tròn nét liền tâm O.")}
      <p><strong>Bắt đầu từ đâu?</strong> Bán kính vuông góc với tiếp tuyến tại tiếp điểm: \(OB\perp AB\), \(OC\perp AC\). Nhìn xem hai góc vuông ấy có chung hai điểm đầu mút nào.</p>
      <p>Hai góc \(\angle ABO\) và \(\angle ACO\) đều nhìn đoạn AO dưới góc vuông. Vì thế B và C thuộc đường tròn đường kính AO. Hai đầu A, O cũng thuộc đường tròn này. Tâm là <strong>trung điểm của AO</strong>, bán kính là <strong>\(AO/2\)</strong>.</p>
      <h4>b) Chứng minh \(AO\perp BC\) và \(AH\cdot AO=AB^2\)</h4>
      ${g9SolutionFigure("ngocThuySecant", "H là chân đường cao từ B xuống AO. Trong hai tam giác AHB và ABO, AH tương ứng AB, còn AB tương ứng AO. M và N không cần dùng trong ý này.")}
      <p><strong>Bước 1. Nhận ra đường trung trực của BC.</strong> Vì hai tiếp tuyến cùng xuất phát từ A, \(AB=AC\). Hai bán kính cho \(OB=OC\). Vậy A và O đều cách đều B, C, nên đường AO là đường trung trực BC. Suy ra \(AO\perp BC\) tại H.</p>
      <p><strong>Bước 2. Đổi tích cần chứng minh thành tỉ số.</strong> Muốn có \(AH\cdot AO=AB^2\), ta tìm hai tam giác cho \(AH/AB=AB/AO\). Trong tam giác ABO vuông tại B, BH là đường cao xuống cạnh huyền. Hai tam giác AHB và ABO có chung góc A và có góc vuông tương ứng tại H, B. Do đó \(\triangle AHB\sim\triangle ABO\).</p>
      \[\frac{AH}{AB}=\frac{AB}{AO}\quad\Rightarrow\quad AH\cdot AO=AB^2.\]
      <h4>c) Tạo một đoạn lớn đã biết trung điểm</h4>
      ${g9SolutionFigure("ngocThuyTalet", "Trên tia BA lấy L sao cho A là trung điểm BL. Khi chứng minh được D, C, L thẳng hàng, hình lớn là tam giác DBL và CE song song với cạnh BL.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ta muốn DA chia đôi đoạn CE. Vì \(CE\perp BD\) và \(BA\perp BD\), CE song song với BA. Hãy tạo một đoạn trên BA mà A chia đôi, rồi dùng các tam giác đồng dạng có chung đỉnh D.</p></div>
      <p><strong>Bước 1. Chọn L, rồi chứng minh L nằm trên đường DC.</strong> Lấy L trên tia BA, ở phía ngoài A, sao cho \(AL=AB\). Khi đó \(AB=AL=AC\) (do hai tiếp tuyến từ A bằng nhau). Vậy B, L, C cùng thuộc đường tròn tâm A có đường kính BL, nên \(BC\perp CL\). Trong đường tròn tâm O, BD là đường kính nên \(BC\perp CD\). Hai đường CL và CD cùng đi qua C và vuông góc BC, nên chúng trùng nhau. Tam giác DBL vuông tại B, và C là chân đường cao từ B xuống cạnh huyền DL, nên C nằm giữa D và L.</p>
      <p><strong>Bước 2. Dùng cùng một tỉ số thu nhỏ từ D.</strong> Trong tam giác DBL, \(CE\parallel BL\). Đường DA qua trung điểm A của BL nên cắt đoạn CE tại K. Từ \(EK\parallel BA\) và \(KC\parallel AL\), áp dụng đồng dạng cho hai cặp:</p>
      <ul>
        <li>\(\triangle DEK\sim\triangle DBA\), nên \(EK/BA=DK/DA\).</li>
        <li>\(\triangle DCK\sim\triangle DLA\), nên \(KC/AL=DK/DA\).</li>
      </ul>
      <p><strong>Bước 3. Kết luận.</strong> Hai tỉ số bằng nhau và \(BA=AL\), nên \(EK=KC\). Vậy K là trung điểm CE. Điều cần nhớ: giữ cùng tỉ số \(DK/DA\) ở cả hai phía của đường DA.</p>
    </section>

    <section>
      <h3>Bài V · Liệt kê đủ phương án nguyên rồi mới so tiền</h3>
      <p><strong>Bước 1. Dịch “vừa đủ” thành dấu bằng.</strong> Gọi \(a,b\) lần lượt là số xe 35 chỗ và 50 chỗ, nguyên không âm. Không được thừa ghế, nên:</p>
      \[35a+50b=645\quad\iff\quad 7a+10b=129.\]
      <p><strong>Bước 2. Tìm mọi cách ghép đủ chỗ.</strong> Từ \(7a\le129\) suy ra \(0\le a\le18\). Vì \(10b\) tận cùng bằng 0, \(7a\) phải tận cùng bằng 9. Ta biết \(7\cdot7=49\). Hiệu \(7a-49=7(a-7)\) chia hết cho 10, mà 7 và 10 không có ước chung lớn hơn 1, nên \(a-7\) chia hết cho 10. Trong đoạn từ 0 đến 18, chỉ có \(a=7\) hoặc \(a=17\).</p>
      <ul>
        <li>\(a=7\) cho \(10b=129-49=80\), tức \(b=8\). Kiểm tra: \(245+400=645\) chỗ.</li>
        <li>\(a=17\) cho \(10b=129-119=10\), tức \(b=1\). Kiểm tra: \(595+50=645\) chỗ.</li>
      </ul>
      <div class="warn"><p><strong>Lưu ý về bản in:</strong> Giá xe 50 chỗ được in là “5 200 00” đồng, không theo cách nhóm chữ số thông thường. Không tự sửa con số mà không nói rõ giả thiết. Hai cách đọc dẫn đến hai phương án tối ưu khác nhau.</p></div>
      <p><strong>Bước 3. So sánh tiền (đơn vị: triệu đồng).</strong> Xe 35 chỗ giá 3,5 triệu. Xét lần lượt từng cách đọc:</p>
      <ul>
        <li><strong>Nếu hiểu giá là 5 200 000 đồng</strong> (5,2 triệu/xe): phương án \((7;8)\) tốn \(7\cdot3{,}5+8\cdot5{,}2=66{,}1\); phương án \((17;1)\) tốn \(17\cdot3{,}5+5{,}2=64{,}7\). Chọn <strong>17 xe 35 chỗ và 1 xe 50 chỗ</strong>.</li>
        <li><strong>Nếu đọc đúng sáu chữ số là 520 000 đồng</strong> (0,52 triệu/xe): hai phương án lần lượt tốn 28,66 và 60,02 triệu. Chọn <strong>7 xe 35 chỗ và 8 xe 50 chỗ</strong>.</li>
      </ul>
      <p><strong>Kiểm tra bằng cách đổi xe:</strong> Hai phương án chỉ khác việc thay 7 xe 50 chỗ bằng 10 xe 35 chỗ, cùng 350 ghế. Mười xe nhỏ giá 35 triệu. So sánh con số ấy với giá 7 xe lớn; đây cũng là cách biết vì sao kết quả đổi khi đọc khác giá.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Với \(t&gt;0,\ t\ne3\), rút gọn \(\dfrac{t(t+2)}{(t-3)(t+3)}:\dfrac{t}{t-3}\). Vì sao được khử \(t\) và \(t-3\)?</li>
        <li>Đội xe dự định chia đều 40 tấn hàng cho 10 xe. Nếu bớt 2 xe, mỗi xe còn lại chở thêm bao nhiêu tấn?</li>
        <li>Trong Bài V, giá xe 50 chỗ phải bằng bao nhiêu thì hai phương án có chi phí bằng nhau?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Nhân với \((t-3)/t\), được \((t+2)/(t+3)\). Khử được các nhân tử vì \(t&gt;0\) và \(t\ne3\), vẫn giữ điều kiện này.</li>
          <li>Còn 8 xe. Tải mới trừ tải cũ là \(40/8-40/10=1\) tấn mỗi xe.</li>
          <li>Gọi giá xe 50 chỗ là \(p\) triệu. Hai phương án cùng giá khi \(7p=10\cdot3{,}5=35\), tức \(p=5\) triệu đồng/xe.</li>
        </ol>
      </details>
    </section>
  `;
}
