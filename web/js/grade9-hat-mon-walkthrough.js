// Đề Hát Môn nằm ở trang 5 của PDF; hướng dẫn chấm bắt đầu ở trang 6.
function g9HatMonWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Hát Môn</h2>
    <p>Làm đề trước khi xem lời giải. Đọc phần <strong>Bắt đầu từ đâu?</strong>, thử tự viết bước tiếp theo rồi đối chiếu. Khi kết quả khác, hãy tìm phép biến đổi đầu tiên mà em và lời giải làm khác nhau.</p>

    <section>
      <h3>Bài I.a · Thay giá trị của căn vào cả tử và mẫu</h3>
      <p>Giá trị \(x=25\) thỏa \(x\ge0,\ x\ne1\). Vì \(\sqrt{25}=5\), ta có:</p>
      \[A(25)=\frac{5-2}{5-1}=\frac34.\]
      <p>Thay 5 ở cả hai vị trí có \(\sqrt{x}\), không thay trực tiếp 25 vào các vị trí đó.</p>
    </section>

    <section>
      <h3>Bài I.b · Quy đồng để thấy bình phương ở tử</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0,\ t\ne1\). Nhìn \(x-1=t^2-1=(t-1)(t+1)\) để chọn mẫu chung.</p></div>
      <p><strong>Bước 1. Quy đồng ba phân thức.</strong> Mẫu của phân thức thứ hai thiếu \(t-1\); mẫu của phân thức thứ ba thiếu \(t+1\):</p>
      \[B=\frac{t^2-5-2(t-1)+4(t+1)}{(t-1)(t+1)}.\]
      <p><strong>Bước 2. Gom hạng tử rồi phân tích.</strong> Tử bằng \(t^2-5-2t+2+4t+4=t^2+2t+1=(t+1)^2\). Vì \(t+1&gt;0\), được khử một nhân tử \(t+1\):</p>
      \[B=\frac{t+1}{t-1}=\frac{\sqrt{x}+1}{\sqrt{x}-1}.\]
      <p><strong>Tự kiểm tra:</strong> Với \(x=25\), biểu thức gốc cho \(20/24-2/6+4/4=3/2\), bằng \(6/4\) từ kết quả mới.</p>
    </section>

    <section>
      <h3>Bài I.c · Tìm khoảng nghiệm trước, rồi mới chọn số nguyên tố</h3>
      <p><strong>Bước 1. Rút gọn thương.</strong> Vì \(t+1&gt;0\) và \(t\ne1\), nên B khác 0, và:</p>
      \[P=\frac{t-2}{t-1}:\frac{t+1}{t-1}=\frac{t-2}{t+1}.\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Sau rút gọn, mẫu \(t+1\) luôn dương. Đây mới là lúc có thể nhân chéo bất phương trình mà không phải chia trường hợp.</p></div>
      <p><strong>Bước 2. Giải bất phương trình.</strong> Nhân với \(2(t+1)&gt;0\), được:</p>
      \[\frac{t-2}{t+1}&lt;\frac12\iff 2(t-2)&lt;t+1\iff t&lt;5.\]
      <p>Vì \(t=\sqrt{x}\ge0\), điều này tương đương \(0\le x&lt;25\), đồng thời \(x\ne1\) theo điều kiện gốc.</p>
      <p><strong>Bước 3. Kiểm tra từ trên xuống.</strong> 24 là số chẵn. 23 không chia hết cho 2 hoặc 3, là hai số nguyên tố không vượt quá \(\sqrt{23}\). Vậy số nguyên tố lớn nhất cần tìm là <strong>23</strong>. Mốc 25 cho \(P=1/2\), không thỏa dấu nhỏ hơn.</p>
    </section>

    <section>
      <h3>Bài II.1a · Căn bậc ba của số âm vẫn xác định</h3>
      <p>Tìm số mà khi lập phương cho đúng giá trị dưới dấu căn: \((-5)^3=-125\), \(2^3=8\), \(4^3=64\). Vì thế:</p>
      \[\sqrt[3]{-125}-\sqrt[3]{8}-2\sqrt[3]{64}=-5-2-2\cdot4=-15.\]
      <p>Khác với căn bậc hai số học, căn bậc ba của một số âm là số âm.</p>
    </section>

    <section>
      <h3>Bài II.1b · Tính từng căn trước khi nhân hệ số</h3>
      <p>Ta có \(\sqrt9=3\), \(\sqrt{4/25}=\sqrt4/\sqrt{25}=2/5\), và \(\sqrt{225}=15\). Thay từng giá trị vào:</p>
      \[\frac23\sqrt9-\frac52\sqrt{\frac4{25}}+\sqrt{225}
        =\frac23\cdot3-\frac52\cdot\frac25+15=2-1+15=16.\]
      <p><strong>Tự kiểm tra:</strong> Hạng tử ở giữa bằng \(-1\) vì \(5/2\) và \(2/5\) là hai số nghịch đảo.</p>
    </section>

    <section>
      <h3>Bài II.2 · Biểu thức dưới căn phải không âm</h3>
      <p>Căn bậc hai \(\sqrt{3x-24}\) xác định khi \(3x-24\ge0\). Cộng 24 rồi chia cho 3 dương, được <strong>\(x\ge8\)</strong>.</p>
      <p>Tại \(x=8\), căn bằng 0 và vẫn xác định. Nếu \(x&lt;8\), biểu thức dưới căn âm nên không xác định trong tập số thực.</p>
    </section>

    <section>
      <h3>Bài III.1a · Dùng hiệu hai bình phương thay vì khai triển</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề đã cho hai bình phương trừ nhau. Gọi hai biểu thức trong ngoặc là u, v rồi dùng \(u^2-v^2=(u-v)(u+v)\).</p></div>
      <p>Hiệu hai biểu thức là \((3x-4)-(x+2)=2x-6\); tổng là \((3x-4)+(x+2)=4x-2\). Do đó:</p>
      \[(3x-4)^2-(x+2)^2=0\iff (2x-6)(4x-2)=0.\]
      <p>Cho một trong hai thừa số bằng 0, được <strong>\(x=3\) hoặc \(x=\tfrac12\)</strong>. Hai nghiệm ứng với hai khả năng khác nhau: hai biểu thức bằng nhau hoặc đối nhau.</p>
    </section>

    <section>
      <h3>Bài III.1b · Giữ ngoặc sau dấu trừ khi khử mẫu</h3>
      <p>Mẫu chung nhỏ nhất là 21. Nhân cả hai vế với 21 dương; chiều bất phương trình giữ nguyên. Viết cả tử thứ hai trong ngoặc để dấu trừ tác động lên cả hai hạng tử:</p>
      \[\begin{aligned}
      7(3x+2)-3(3x-1)&amp;&lt;42\\
      21x+14-9x+3&amp;&lt;42\\
      12x&amp;&lt;25.
      \end{aligned}\]
      <p>Chia cho 12 dương, được <strong>\(x&lt;\tfrac{25}{12}\)</strong>. Tại mốc \(25/12\) hai vế bằng nhau, nên không lấy mốc.</p>
    </section>

    <section>
      <h3>Bài III.2 · Tách số áo mỗi ngày khỏi tổng số áo</h3>
      <p><strong>Bước 1. Đặt ẩn theo điều đề hỏi.</strong> Gọi a, b là số áo mỗi ngày của tổ 1 và tổ 2, đều là số nguyên dương. Trong số ngày đề cho, hai tổ may được \(3a\) và \(5b\) áo. Mỗi ngày tổ 1 nhiều hơn tổ 2 đúng 10 chiếc:</p>
      \[\begin{cases}3a+5b=1310,\\a-b=10.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Phương trình thứ hai cho ngay \(a=b+10\). Thế vào phương trình tổng số áo để chỉ còn một ẩn.</p></div>
      <p><strong>Bước 2. Giải hệ.</strong> \(3(b+10)+5b=1310\), nên \(8b=1280\). Suy ra \(b=160\), \(a=170\).</p>
      <p><strong>Bước 3. Thử cả hai điều kiện.</strong> \(170-160=10\) áo/ngày và \(3\cdot170+5\cdot160=1310\) áo. Vậy <strong>tổ 1 may 170 áo/ngày, tổ 2 may 160 áo/ngày</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Tính chiều cao từ cạnh kề và góc 34°</h3>
      ${g9SolutionFigure("hatMonTower", "A là đỉnh tháp, H là chân tháp và B là đầu bóng. BH = 8,6 m là cạnh kề của góc B = 34°; AH là chiều cao cần tính.")}
      <p><strong>Bước 1. Chọn tang.</strong> Trong tam giác AHB vuông tại H, ta biết cạnh kề BH và cần cạnh đối AH của góc B, nên \(\tan B=AH/BH\).</p>
      <p><strong>Bước 2. Dùng chế độ độ (DEG) rồi làm tròn.</strong></p>
      \[AH=8{,}6\tan34^\circ\approx5{,}80077\ \text{m}.\]
      <p>Chiều cao tháp theo đề là <strong>5,80 m</strong>, làm tròn đến hàng phần trăm.</p>
      <div class="warn"><p><strong>Đối chiếu bản gốc:</strong> Cả lời văn và hình đề đều ghi \(34^\circ\). Hướng dẫn chấm ở trang 8 dùng \(36^\circ\) nên cho 6,25 m. Hai kết quả ứng với hai góc khác nhau; lời giải này dùng \(34^\circ\) đúng như đề in.</p></div>
    </section>

    <section>
      <h3>Bài IV.2a · Tìm đường kính của đường tròn qua A, M, C, O</h3>
      ${g9SolutionFigure("aimoCyclic", "Hai góc vuông tại A và C cùng nhìn đoạn OM. Đường tròn nét đứt có đường kính OM, khác với đường tròn tâm O ban đầu.")}
      <p>MA và MC là hai tiếp tuyến tại A và C, nên \(MA\perp OA\) và \(MC\perp OC\). Vì \(\angle MAO=\angle MCO=90^\circ\), cả A và C đều nhìn đoạn MO dưới góc vuông, tức đều thuộc đường tròn đường kính MO.</p>
      <p>M, O là hai đầu đường kính đó. Vậy <strong>A, M, C, O cùng nằm trên một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2b · Phản chiếu tiếp tuyến qua đường kính AB</h3>
      ${g9SolutionFigure("aimoReflect", "C và D đối xứng qua AB, còn O và F nằm trên trục AB. Khi phản chiếu, OC biến thành OD và FC biến thành FD.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> F đã nằm trên tiếp tuyến tại C. Muốn có tiếp tuyến từ cùng điểm F tại D, hãy tìm phép đối xứng đổi C thành D nhưng giữ nguyên F.</p></div>
      <p>Vì đường kính AB vuông góc dây CD tại H, nên H là trung điểm CD. Do đó C và D đối xứng qua AB, còn O và F cố định vì thuộc AB.</p>
      <p>Phản chiếu qua AB biến \(OC\perp FC\) thành \(OD\perp FD\). Vì D thuộc đường tròn (O; R), <strong>DF là tiếp tuyến tại D</strong>. Không cần tính độ dài của đoạn DF.</p>
    </section>

    <section>
      <h3>Bài IV.2c · Hai đường phân giác cho cùng một tỉ số</h3>
      ${g9SolutionFigure("hatMonBisectors", "Xét tam giác HCF. B nằm giữa H và F; CB chia góc HCF. A ở ngoài đoạn HF và CA vuông góc CB: đó là đường phân giác ngoài tại C.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đổi tích cần chứng minh thành \(BH/BF=AH/AF\). Hai tỉ số cùng dùng H và F, nên xét tam giác HCF và tìm vai trò của hai đường CB, CA.</p></div>
      <p><strong>Bước 1. Xác định thứ tự điểm.</strong> Trong hai tam giác vuông AHC và BHC, cạnh CH chung; \(AC&gt;BC\) nên \(AH&gt;BH\). Do đó H nằm giữa O và B. Tam giác OCF vuông tại C và H là chân đường cao xuống cạnh huyền OF, nên H nằm giữa O và F. Lại có \(OF&gt;OC=OB\), suy ra trên đường kính kéo dài, các điểm theo thứ tự A, O, H, B, F.</p>
      <p><strong>Bước 2. Chỉ ra hai đường phân giác.</strong> Vì \(OC\perp CF\), ta có \(\angle BCF=90^\circ-\angle OCB\). Vì \(CH\perp AB\), ta có \(\angle HCB=90^\circ-\angle OBC\). Tam giác OBC cân tại O nên \(\angle OCB=\angle OBC\). Suy ra \(\angle BCF=\angle HCB\), tức CB là phân giác trong. Mặt khác \(\angle ACB=90^\circ\) do chắn đường kính AB. Hai đường phân giác trong và ngoài vuông góc, nên CA là đường phân giác ngoài của góc HCF.</p>
      <p><strong>Bước 3. Lấy tỉ số hai phần.</strong> Định lý phân giác trong cho \(BH/BF=CH/CF\). Với A trên phân giác ngoài, khoảng cách từ A tới hai đường thẳng CH và CF bằng nhau. Vì hai tam giác ACH, ACF có chung chiều cao khi lấy đáy trên đường HF, ta cũng có:</p>
      \[\frac{AH}{AF}=\frac{S_{ACH}}{S_{ACF}}=\frac{CH}{CF}.\]
      <p>Đẳng thức cuối dùng CH và CF làm đáy, lúc này hai chiều cao từ A bằng nhau. Vậy \(BH/BF=AH/AF\), nhân chéo được <strong>\(AF\cdot BH=BF\cdot AH\)</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Ghép hai biểu thức liên hợp để làm mất dấu căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đừng nhân hai ngoặc rồi cố bình phương. Số 2026 ở vế phải cũng là hiệu \((\sqrt{x^2+2026})^2-x^2\). Hãy dùng hiệu này để tìm biểu thức ghép cặp với \(\sqrt{x^2+2026}+x\).</p></div>
      <p><strong>Bước 1. Viết hai tích bằng cùng một số.</strong> Đặt \(U=\sqrt{x^2+2026}\), \(V=\sqrt{y^2+2026}\). Ta có \(U&gt;|x|\), \(V&gt;|y|\), nên \(U+x\) và \(V+y\) đều dương. Theo đề và theo hiệu hai bình phương:</p>
      \[(U+x)(V+y)=2026=(U+x)(U-x).\]
      <p><strong>Bước 2. Chia cho thừa số chung khác 0.</strong> Chia cho \(U+x\), được \(V+y=U-x\). Làm tương tự với \((V+y)(V-y)=2026\), được \(U+x=V-y\).</p>
      <p><strong>Bước 3. Cộng hai đẳng thức.</strong> Khi đó \(U+V+x+y=U+V-x-y\), nên <strong>\(x+y=0\)</strong>.</p>
      <p><strong>Tự kiểm tra:</strong> Nếu \(y=-x\) thì hai căn bằng nhau và hai ngoặc đúng là hai biểu thức liên hợp có tích 2026. Đề chỉ xác định tổng, không buộc từng số phải bằng 0.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giữ nguyên P của Bài I. Tìm số nguyên tố lớn nhất x để \(P&lt;0\).</li>
        <li>Góc tia nắng với mặt đất là \(45^\circ\). Bóng một cột thẳng đứng dài 7,2 m. Cột cao bao nhiêu?</li>
        <li>Biết \((\sqrt{z^2+9}+z)(\sqrt{w^2+9}+w)=9\). Tính \(z+w\).</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Vì mẫu \(\sqrt{x}+1&gt;0\), cần \(\sqrt{x}&lt;2\), tức \(x&lt;4\). Lấy số nguyên tố lớn nhất là 3.</li>
          <li>Chiều cao bằng \(7{,}2\tan45^\circ=7{,}2\) m. Hai cạnh góc vuông bằng nhau vì tam giác vuông có góc nhọn \(45^\circ\).</li>
          <li>Nhân mỗi ngoặc với biểu thức liên hợp của nó đều được 9. So hai tích rồi chia cho từng ngoặc dương, thu được \(\sqrt{w^2+9}+w=\sqrt{z^2+9}-z\) và \(\sqrt{z^2+9}+z=\sqrt{w^2+9}-w\). Cộng lại được \(z+w=0\).</li>
        </ol>
      </details>
    </section>
  `;
}
