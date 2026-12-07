// Mã T9-G1-901: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9NgocThuyWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngọc Thụy, mã T9-G1-901</h2>
    <p>Đặt bài làm bên cạnh lời giải. Đọc phần <strong>Bắt đầu từ đâu?</strong>, dừng lại để tự viết dòng tiếp theo, rồi mới đối chiếu. Nếu bị kẹt ở câu hình, hãy tìm trên hình đúng đoạn hoặc góc được nhắc đến trước khi đọc chứng minh.</p>

    <section>
      <h3>Bài I.1a · Đưa các căn về cùng loại</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong 32, 8 và 50, em có thể tách được số chính phương nào để phần còn lại đều là 2?</p></div>
      <p><strong>Bước 1. Tách số chính phương.</strong> Vì \(32=16\cdot2\), \(8=4\cdot2\), \(50=25\cdot2\), ta có \(\sqrt{32}=4\sqrt2\), \(\sqrt8=2\sqrt2\), \(\sqrt{50}=5\sqrt2\).</p>
      <p><strong>Bước 2. Thay vào, giữ nguyên hệ số và dấu.</strong> Hạng thứ hai có hệ số \(-3\), hạng thứ ba có hệ số \(2\):</p>
      \[\begin{aligned}
      \sqrt{32}-3\sqrt8+2\sqrt{50}
        &=4\sqrt2-3\cdot2\sqrt2+2\cdot5\sqrt2\\
        &=(4-6+10)\sqrt2=8\sqrt2.
      \end{aligned}\]
      <p>Hãy nghĩ \(\sqrt2\) như một đơn vị chung: cộng các hệ số đứng trước, không cộng các số dưới dấu căn.</p>
    </section>

    <section>
      <h3>Bài I.1b · Xét dấu trước khi bỏ căn của bình phương</h3>
      <p><strong>Bước 1. Rút gọn căn thông thường.</strong> \(\sqrt{27}=\sqrt{9\cdot3}=3\sqrt3\), nên \(-2\sqrt{27}=-6\sqrt3\).</p>
      <p><strong>Bước 2. Tìm dấu của biểu thức trong ngoặc.</strong> \(\sqrt3&lt;2\) vì \(3&lt;2^2\). Do đó \(\sqrt3-2\) âm. Căn bậc hai số học không âm, nên:</p>
      \[\sqrt{(\sqrt3-2)^2}=|\sqrt3-2|=2-\sqrt3.\]
      <p><strong>Bước 3. Gom phần số và phần căn.</strong> \(5-6\sqrt3+(2-\sqrt3)=7-7\sqrt3\).</p>
      <div class="warn"><p><strong>Bẫy:</strong> \(\sqrt{u^2}=|u|\), không phải luôn bằng \(u\). Chẳng hạn \(\sqrt{(-2)^2}=2\), không phải \(-2\).</p></div>
    </section>

    <section>
      <h3>Bài I.1c · Dùng liên hợp để làm mất căn ở mẫu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(\sqrt2-1\) gợi đến \(\sqrt2+1\): khi nhân hai biểu thức này, hai hạng chứa căn triệt tiêu. Đó là công dụng của biểu thức liên hợp.</p></div>
      <p><strong>Bước 1. Làm gọn từng phân thức.</strong> Nhân cả tử và mẫu của phân thức đầu với \(\sqrt2+1\); nhân cả tử và mẫu của phân thức sau với \(\sqrt2\):</p>
      \[\begin{aligned}
      \frac{2}{\sqrt2-1}&=\frac{2(\sqrt2+1)}{2-1}=2(\sqrt2+1),\\
      \frac{3}{\sqrt2}&=\frac{3\sqrt2}{2}.
      \end{aligned}\]
      <p><strong>Bước 2. Thay lại, để ý dấu trừ đứng trước phân thức đầu.</strong> Trừ \(2(\sqrt2+1)\) nghĩa là trừ cả \(2\sqrt2\) lẫn \(2\):</p>
      \[3-2(\sqrt2+1)+\frac{3\sqrt2}{2}
        =1+\left(-2+\frac32\right)\sqrt2=1-\frac{\sqrt2}{2}.\]
    </section>

    <section>
      <h3>Bài I.2a · Gom hai căn trước khi bình phương</h3>
      <p><strong>Bước 1. Tìm điều kiện xác định.</strong> Hai số dưới căn phải không âm. Vì \(9x-18=9(x-2)\), cả hai cùng cho điều kiện \(x\ge2\).</p>
      <div class="idea"><p><strong>Nhìn cấu trúc.</strong> Hai căn chỉ khác nhau một thừa số: \(\sqrt{9(x-2)}=3\sqrt{x-2}\). Hệ số 3 <em>ngoài căn</em> trong đề vẫn phải giữ, nên hạng thứ hai bằng \(3\cdot3\sqrt{x-2}\), không phải \(3\sqrt{x-2}\).</p></div>
      <p><strong>Bước 2. Cô lập căn rồi tìm \(x\).</strong></p>
      \[\begin{aligned}
      \sqrt{x-2}+3\sqrt{9x-18}&=10\\
      (1+9)\sqrt{x-2}&=10\\
      \sqrt{x-2}&=1.
      \end{aligned}\]
      <p>Cả hai vế ở dòng cuối đều không âm, nên bình phương được \(x-2=1\), tức \(x=3\). Thử vào phương trình gốc: \(\sqrt{3-2}+3\sqrt{27-18}=1+3\cdot3=10\). Vậy nghiệm duy nhất là \(x=3\).</p>
    </section>

    <section>
      <h3>Bài I.2b · Chọn phương trình dễ thế</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong phương trình \(-x+2y=3\), hệ số của \(x\) là \(-1\). Tách \(x\) ở đây không tạo phân số: \(x=2y-3\).</p></div>
      <p><strong>Bước 1. Thế vào phương trình còn lại.</strong> Giữ ngoặc để hệ số 2 nhân với cả \(2y\) và \(-3\):</p>
      \[2(2y-3)-3y=-5\quad\iff\quad y-6=-5\quad\iff\quad y=1.\]
      <p><strong>Bước 2. Tìm \(x\) và thử cả hai phương trình.</strong> \(x=2\cdot1-3=-1\). Kiểm tra: \(2(-1)-3\cdot1=-5\) và \(-(-1)+2\cdot1=3\). Cả hai đều đúng, nên nghiệm là \((x;y)=(-1;1)\).</p>
    </section>

    <section>
      <h3>Bài I.2c · Bỏ mẫu mà không đổi chiều</h3>
      <p><strong>Bước 1. Nhân cả hai vế với 15.</strong> Vì 15 là bội chung dương của 3 và 5 nên bỏ được mẫu, chiều \(\ge\) giữ nguyên. Nhớ nhân cả vế phải: \(15\cdot2=30\).</p>
      \[\begin{aligned}
      &\phantom{\iff}\;5(x-1)+3(3-x)\ge30\\
      &\iff 5x-5+9-3x\ge30\\
      &\iff 2x+4\ge30\\
      &\iff 2x\ge26\iff x\ge13.
      \end{aligned}\]
      <p><strong>Bước 2. Kiểm tra điểm biên.</strong> Tại \(x=13\), vế trái đề gốc là \(12/3-10/5=2\), đúng bằng vế phải. Vì dấu là \(\ge\), lấy cả \(13\), không chỉ lấy các số lớn hơn \(13\).</p>
    </section>

    <section>
      <h3>Bài II · Phân biệt vốn ban đầu và tiền lãi</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 250 triệu là toàn bộ <em>vốn ban đầu</em>; 15 triệu là phần <em>lãi</em> cộng lại. Đề cho tổng vốn nên chỉ cần một ẩn.</p></div>
      <p><strong>Bước 1. Đặt ẩn và chọn đơn vị.</strong> Gọi \(u\) là số tiền gửi ngân hàng, tính bằng triệu đồng, với \(0&lt;u&lt;250\). Số tiền mua vàng là \(250-u\) triệu.</p>
      <p><strong>Bước 2. Đổi tỉ lệ phần trăm và cộng đúng đại lượng.</strong> Sau một năm, lãi ngân hàng là \(0{,}05u\); lãi từ vàng là \(0{,}07(250-u)\). Chỉ cộng hai phần lãi:</p>
      \[\begin{aligned}
      0{,}05u+0{,}07(250-u)&=15\\
      17{,}5-0{,}02u&=15\\
      0{,}02u&=2{,}5\quad\Rightarrow\quad u=125.
      \end{aligned}\]
      <p><strong>Bước 3. Tính phần còn lại và thử.</strong> Vốn mua vàng là \(250-125=125\) triệu đồng. Hai khoản lãi là \(6{,}25\) và \(8{,}75\) triệu, tổng đúng 15 triệu. Vậy bác Huy đầu tư <strong>125 triệu đồng vào mỗi khoản</strong>.</p>
      <div class="memory"><p><strong>Cách nghĩ khác để kiểm tra:</strong> Lãi chung là \(15/250=6\%\), đúng giữa \(5\%\) và \(7\%\). Mỗi đồng gửi ngân hàng kéo tỉ lệ xuống 1 điểm phần trăm so với 6%; mỗi đồng mua vàng kéo lên bằng ấy. Muốn cân bằng thì hai khoản vốn bằng nhau.</p></div>
    </section>

    <section>
      <h3>Bài III.1 · Tìm góc từ chiều cao và chiều dài bóng</h3>
      ${g9SolutionFigure("shadow", "A là đỉnh tháp, H là chân tháp, B là đầu bóng. Góc α ở B nằm giữa tia nắng BA và mặt đất BH.")}
      <p><strong>Bước 1. Xác định hai cạnh theo góc ở B.</strong> \(AH=325\) m là cạnh <em>đối</em>, \(BH=600\) m là cạnh <em>kề</em>. Tia nắng đi theo \(AB\), cạnh huyền, nhưng đề không cho độ dài này.</p>
      <p><strong>Bước 2. Chọn tỉ số chứa đúng hai cạnh đã biết.</strong> Đối chia kề là tan, nên \(\tan\alpha=325/600=13/24\). Dùng chức năng \(\tan^{-1}\) trên máy tính ở chế độ độ (DEG), được \(\alpha\approx28{,}44^\circ\). Làm tròn đến độ: <strong>\(28^\circ\)</strong>.</p>
      <p><strong>Kiểm tra nhanh:</strong> Chiều cao ngắn hơn bóng, nên \(\tan\alpha&lt;1\) và góc nhọn \(\alpha&lt;45^\circ\). Nếu em ra một góc lớn hơn \(45^\circ\), hãy xem đã đảo cạnh đối và cạnh kề chưa.</p>
    </section>

    <section>
      <h3>Bài III.2 · Hai tiếp tuyến, một cát tuyến và một đường phụ</h3>
      <h4>a) Tìm đường tròn qua A, B, O, C</h4>
      ${g9SolutionFigure("ngocThuyTangents", "Đường tròn nét liền có tâm O. Hai góc vuông tại B và C nhìn đoạn AO nên B, C còn nằm trên đường tròn nét đứt đường kính AO.")}
      <p><strong>Bắt đầu từ đâu?</strong> Ta cần một đường tròn đi qua A và O, mặc dù A nằm ngoài đường tròn ban đầu. Vì các bán kính tới tiếp điểm vuông góc tiếp tuyến, \(OB\perp AB\) và \(OC\perp AC\).</p>
      <p>Hai góc \(\angle ABO\) và \(\angle ACO\) đều vuông và đều có hai đầu là A, O. Theo tính chất điểm nhìn một đoạn dưới góc vuông, B và C thuộc đường tròn đường kính AO. Hai đầu A, O cũng thuộc đường tròn này, nên cả bốn điểm cùng nằm trên một đường tròn.</p>
      <h4>b) Chứng minh \(AO\perp BC\), rồi nối hai tích qua \(AB^2\)</h4>
      ${g9SolutionFigure("ngocThuySecant", "BH là đường cao của tam giác vuông ABO. Trên tia AO, M ở trước O và N ở sau O; đọc thứ tự để biết khi nào trừ R, khi nào cộng R.")}
      <p><strong>Bước 1. Tìm đường trung trực.</strong> \(AB=AC\) vì là hai tiếp tuyến từ A. \(OB=OC\) vì là hai bán kính. Vậy A và O đều cách đều B và C, nên đường AO là đường trung trực của BC. Do đó \(AO\perp BC\) tại H.</p>
      <p><strong>Bước 2. Dùng tam giác vuông để tính \(AH\cdot AO\).</strong> Trong tam giác ABO vuông tại B, BH là đường cao xuống cạnh huyền AO. Hai tam giác \(AHB\) và \(ABO\) có góc A chung và hai góc vuông tương ứng tại H, B. Từ đồng dạng:</p>
      \[\frac{AH}{AB}=\frac{AB}{AO}\quad\Rightarrow\quad AH\cdot AO=AB^2.\]
      <p><strong>Bước 3. Viết \(AM\) và \(AN\) bằng độ dài từ A đến O.</strong> Vì \(OM=ON=R\) và A, M, O, N theo thứ tự trên tia AO, ta có \(AM=AO-R\) nhưng \(AN=AO+R\). Vì vậy:</p>
      \[AM\cdot AN=(AO-R)(AO+R)=AO^2-R^2=AB^2.\]
      <p>Đẳng thức cuối dùng Pythagore trong tam giác ABO: \(AO^2=AB^2+OB^2\) và \(OB=R\). Hai tích cùng bằng \(AB^2\), nên \(AM\cdot AN=AH\cdot AO\).</p>
      <h4>c) Tìm đường phụ để chứng minh K là trung điểm CE</h4>
      ${g9SolutionFigure("ngocThuyTalet", "Kéo dài DC đến L trên đường thẳng BA. Đoạn CE song song với BL; đường DA cắt BL tại A và cắt CE tại K. Hãy nhìn hai cặp tam giác có chung đỉnh D.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> K chia đoạn nhỏ CE. Nếu tìm được một đoạn song song với CE mà A chia đôi, đường DA sẽ cho phép chuyển việc “chia đôi” từ đoạn lớn sang đoạn nhỏ bằng Ta-lét. Ở đây \(CE\perp BD\) và \(BA\perp BD\), nên hãy tìm đoạn lớn trên đường BA.</p></div>
      <p><strong>Bước 1. Vẽ L và chứng minh A là trung điểm BL.</strong> Kéo dài DC đến khi gặp đường BA tại L. Vì BD là đường kính nên \(\angle BCD=90^\circ\), hay \(DC\perp BC\). Theo ý b, \(AO\perp BC\), nên \(DC\parallel AO\); đường DC cắt BA vì AO cắt BA. Trong tam giác BDL vuông tại B, C là chân đường cao xuống DL, nên C nằm giữa D và L. Tam giác BCL vuông tại C. Trung điểm cạnh huyền BL cách đều B và C. Mặt khác A thuộc đường BL và \(AB=AC\), nên A cũng cách đều B và C. Đường trung trực của BC chỉ cắt BL ở một điểm, vì vậy A chính là trung điểm BL, tức \(BA=AL\).</p>
      <p><strong>Bước 2. So sánh hai tỉ số với cùng \(DK/DA\).</strong> Vì \(CE\parallel BL\), ta có \(EK\parallel BA\) và \(KC\parallel AL\). Nhìn từ D:</p>
      <ul>
        <li>Trong tam giác DBA, \(\triangle DEK\sim\triangle DBA\), nên \(EK/BA=DK/DA\).</li>
        <li>Trong tam giác DLA, \(\triangle DCK\sim\triangle DLA\), nên \(KC/AL=DK/DA\).</li>
      </ul>
      <p><strong>Bước 3. Kết luận.</strong> Hai tỉ số bằng nhau và \(BA=AL\), nên \(EK=KC\). K nằm trên đoạn CE, vậy K là trung điểm CE.</p>
      <div class="memory"><p><strong>Cách nghĩ để dùng lại:</strong> Khi đường song song cắt hai cạnh của tam giác, một đường kẻ từ đỉnh chia đoạn cắt theo cùng tỉ lệ với cạnh đáy. Nếu chia đôi cạnh đáy, nó cũng chia đôi đoạn song song ấy.</p></div>
    </section>

    <section>
      <h3>Bài IV · Nhận ra tổng hai bình phương</h3>
      <p><strong>Bước 1. Ghi điều kiện.</strong> \(\sqrt{x+1}\) xác định khi \(x+1\ge0\), tức \(x\ge-1\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giữ \(x^2\) vì nó đã là một bình phương. Phần còn lại là \(x+2-2\sqrt{x+1}\). Đặt \(u=\sqrt{x+1}\), ta thấy \(x+2=(x+1)+1=u^2+1\), vừa đủ để ghép với \(-2u\).</p></div>
      <p><strong>Bước 2. Viết thành tổng hai số không âm.</strong> Vì \(u^2-2u+1=(u-1)^2\), phương trình đã cho tương đương:</p>
      \[x^2+(\sqrt{x+1}-1)^2=0.\]
      <p><strong>Bước 3. Cả hai bình phương cùng phải bằng 0.</strong> Bình phương thứ nhất buộc \(x=0\). Kiểm tra bình phương thứ hai: \(\sqrt{0+1}-1=0\), nên cũng đúng. Thế vào đề gốc cho \(0+0+2-2\sqrt1=0\). Vậy nghiệm duy nhất là \(x=0\).</p>
      <p>Không cần bình phương hai vế của phương trình ban đầu. Nhận ra bình phương có sẵn giúp tránh tạo đa thức bậc cao và phải loại nghiệm ngoại lai.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(\sqrt{18}+\sqrt{(1-\sqrt2)^2}\). Khi bỏ giá trị tuyệt đối, giữ hay đổi dấu của \(1-\sqrt2\)?</li>
        <li>Một cột cao 30 m có bóng dài 30 m. Hãy chọn tỉ số lượng giác và tìm góc giữa tia nắng và mặt đất.</li>
        <li>Trong hình Bài III.2, nếu \(AO=13\) cm và \(R=5\) cm, hãy tìm tích \(AM\cdot AN\), rồi suy ra \(AB\). Đoạn nào phải cộng \(R\)?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Vì \(1-\sqrt2&lt;0\), căn thứ hai bằng \(\sqrt2-1\). Cộng với \(3\sqrt2\), được \(4\sqrt2-1\).</li>
          <li>Biết đối và kề nên dùng \(\tan\alpha=30/30=1\). Góc nhọn có tan bằng 1 là \(45^\circ\).</li>
          <li>\(AM=13-5=8\) cm; \(AN=13+5=18\) cm vì N nằm sau O. Tích bằng \(144\ \text{cm}^2\). Vì tích bằng \(AB^2\) nên \(AB=12\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
