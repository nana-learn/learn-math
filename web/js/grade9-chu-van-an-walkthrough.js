// Đề cuối kỳ I THCS Chu Văn An (Tây Hồ). Lời giải đặt sau ảnh đề gốc.
function g9ChuVanAnWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Chu Văn An</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong>, thử tự viết bước tiếp theo rồi đối chiếu. Ở bài hình, ghi rõ mỗi góc vuông hoặc góc bằng nhau đến từ giả thiết nào.</p>

    <section>
      <h3>Bài I.1 · Thay giá trị của căn, không thay cả biểu thức bằng x</h3>
      <p>Giá trị \(x=4\) thỏa \(x\ge0,\ x\ne1\). Ta có \(\sqrt{4}=2\), nên:</p>
      \[A(4)=\frac{2+2}{2-1}=4.\]
      <p>Kết quả bằng 4 chỉ là trùng với giá trị x được cho. Không thể suy ra \(A=x\) với mọi x.</p>
    </section>

    <section>
      <h3>Bài I.2 · Đổi dấu 1 − x trước khi quy đồng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0,\ t\ne1\). Khi đó \(1-x=-(t-1)(t+1)\). Dấu trừ trước phân thức thứ hai gặp dấu trừ trong mẫu, đổi thành dấu cộng.</p></div>
      <p><strong>Bước 1. Quy đồng theo \((t-1)(t+1)\).</strong></p>
      \[B=\frac{t+2}{t+1}+\frac{2}{(t-1)(t+1)}
         =\frac{(t+2)(t-1)+2}{(t-1)(t+1)}.\]
      <p><strong>Bước 2. Gom tử thành tích rồi khử nhân tử chung.</strong> Tử số bằng \(t^2+t-2+2=t(t+1)\). Vì \(t+1\ge1\), ta khử được \(t+1\) và có:</p>
      \[B=\frac{t}{t-1}=\frac{\sqrt{x}}{\sqrt{x}-1}.\]
      <p><strong>Tự kiểm tra:</strong> Khi \(x=4\), đề gốc cho \(B=4/3-2/(-3)=2\), đúng bằng \(2/(2-1)\).</p>
    </section>

    <section>
      <h3>Bài I.3 · Rút gọn P trước khi giải bất phương trình</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(t-1\) có thể âm hoặc dương. Đừng nhân hai vế với nó. Ta sẽ khử nhân tử đó trong phép chia để chỉ còn mẫu luôn dương.</p></div>
      <p>Vì \(t+2&gt;0\) và \(t\ne1\), biểu thức \(A\) khác 0. Từ hai biểu thức đã có:</p>
      \[P=\frac{t}{t-1}:\frac{t+2}{t-1}=\frac{t}{t+2}.\]
      <p>Nhân bất phương trình với \(2(t+2)&gt;0\) nên giữ nguyên chiều:</p>
      \[\frac{t}{t+2}&lt;\frac12\iff 2t&lt;t+2\iff t&lt;2.\]
      <p>Vì \(t=\sqrt{x}\ge0\), điều này tương đương \(0\le x&lt;4\). Lấy số nguyên rồi loại \(x=1\) theo điều kiện gốc: <strong>\(x\in\{0,2,3\}\)</strong>. Không lấy \(x=4\) vì ở đó \(P=\tfrac12\), trong khi đề yêu cầu nhỏ hơn.</p>
    </section>

    <section>
      <h3>Bài II.1 · Khai triển để thấy xy xuất hiện ở cả hai vế</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhìn qua tưởng là hệ có tích xy. Thử khai triển: mỗi phương trình đều có đúng một xy ở mỗi vế, nên hệ thực chất là bậc nhất.</p></div>
      <p><strong>Bước 1. Bỏ ngoặc và rút gọn từng dòng.</strong></p>
      \[\begin{aligned}
      (x+4)(y+4)&=xy+16\\
      \iff xy+4x+4y+16&=xy+16\\
      \iff x+y&=0.
      \end{aligned}\]
      \[\begin{aligned}
      (x+2)(y-5)&=xy+11\\
      \iff xy-5x+2y-10&=xy+11\\
      \iff -5x+2y&=21.
      \end{aligned}\]
      <p><strong>Bước 2. Thế từ phương trình đơn giản hơn.</strong> Từ \(x+y=0\), có \(y=-x\). Thế vào phương trình kia: \(-5x+2(-x)=21\), nên \(x=-3\) và \(y=3\).</p>
      <p><strong>Thử lại trong hệ gốc:</strong> Phương trình thứ nhất có hai vế bằng 7; phương trình thứ hai có hai vế bằng 2. Vậy nghiệm là <strong>\((x;y)=(-3;3)\)</strong>.</p>
    </section>

    <section>
      <h3>Bài II.2 · Khử tất cả mẫu bằng 12 rồi gom hạng tử</h3>
      <p><strong>Bước 1. Chọn mẫu chung.</strong> Bội chung nhỏ nhất của 6, 2 và 4 là 12. Nhân <em>từng hạng tử</em> với 12; vì 12 dương nên chiều bất phương trình không đổi:</p>
      \[2(x-1)+6(x+1)\le3(3x-5)+6.\]
      <p><strong>Bước 2. Gom các hạng tử chứa x.</strong></p>
      \[8x+4\le9x-9\iff 13\le x.\]
      <p>Vậy <strong>\(x\ge13\)</strong>. Thử ở mốc \(x=13\): hai vế của bất phương trình gốc đều bằng 9. Dấu \(\le\) cho phép lấy cả điểm mốc.</p>
    </section>

    <section>
      <h3>Bài III · Lập hệ từ hóa đơn trước và sau giảm giá</h3>
      <p><strong>Bước 1. Chọn một đơn vị tiền cho mọi số.</strong> Gọi \(a,b&gt;0\) lần lượt là giá niêm yết một quyển vở, một cây bút, tính bằng nghìn đồng. Hóa đơn trước giảm là 22 400 nghìn đồng. Sau giảm, mỗi quyển vở còn \(0{,}95a\), mỗi cây bút còn \(0{,}90b\) nghìn đồng:</p>
      \[\begin{cases}
      1400a+700b=22400,\\
      1400\cdot0{,}95a+700\cdot0{,}90b=21000.
      \end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai số lượng đều là bội của 700. Chia hai phương trình cho 700 trước, rồi nhân phương trình giá niêm yết với \(0{,}9\) để khử b.</p></div>
      <p><strong>Bước 2. Giải hệ đã thu gọn.</strong> Ta có \(2a+b=32\) và \(1{,}9a+0{,}9b=30\). Từ phương trình đầu, \(1{,}8a+0{,}9b=28{,}8\). Lấy phương trình sau giảm trừ phương trình này:</p>
      \[0{,}1a=30-28{,}8=1{,}2\quad\Rightarrow\quad a=12,\qquad b=32-2\cdot12=8.\]
      <p><strong>Bước 3. Kiểm tra hóa đơn.</strong> Giá niêm yết là <strong>12 000 đồng/quyển vở và 8 000 đồng/cây bút</strong>. Trước giảm: \(1400\cdot12+700\cdot8=22400\). Sau giảm: \(1400\cdot11{,}4+700\cdot7{,}2=21000\), đều tính bằng nghìn đồng.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Phân biệt độ dài cung với diện tích phần giấy</h3>
      ${g9SolutionFigure("chuVanAnFan", "Tâm quạt là O. Bán kính ngoài OB = 2,2 dm; phần giấy rộng VB = 1,6 dm theo bán kính. Hai cung giới hạn phần giấy đều là nửa đường tròn.")}
      <h4>a) Chỉ đo đường cong ngoài</h4>
      <p>Cung ngoài bằng nửa chu vi đường tròn bán kính \(R=2{,}2\) dm. Không cộng đường kính vì đề hỏi độ dài <em>cung</em>:</p>
      \[\ell=\frac{2\pi R}{2}=\pi R\approx3{,}14\cdot2{,}2=6{,}908\ \text{dm}.\]
      <p>Làm tròn đến hàng phần mười: <strong>6,9 dm</strong>.</p>
      <h4>b) Lấy nửa hình tròn lớn trừ nửa hình tròn nhỏ</h4>
      <p><strong>Bước 1. Tìm bán kính trong.</strong> \(1{,}6\) dm là bề rộng của phần giấy, không phải bán kính trong. Vậy \(r=2{,}2-1{,}6=0{,}6\) dm.</p>
      <p><strong>Bước 2. Tính phần giấy giữa hai cung.</strong></p>
      \[S=\frac{\pi}{2}(R^2-r^2)\approx\frac{3{,}14}{2}(4{,}84-0{,}36)=7{,}0336\ \text{dm}^2.\]
      <p>Làm tròn đến hàng phần trăm: <strong>7,03 dm²</strong>. Diện tích này phải nhỏ hơn diện tích nửa hình tròn lớn (khoảng 7,60 dm²).</p>
    </section>

    <section>
      <h3>Bài IV.2a · Hai góc vuông cùng nhìn đường kính BC</h3>
      ${g9SolutionFigure("chuVanAnCyclic", "BE vuông góc AC và CF vuông góc AB. Đường tròn nét đứt có đường kính BC, tâm M là trung điểm BC.")}
      <p>Vì E thuộc AC và \(BE\perp AC\), nên \(\angle BEC=90^\circ\). Tương tự, F thuộc AB và \(CF\perp AB\), nên \(\angle BFC=90^\circ\).</p>
      <p>Cả E và F nhìn cùng đoạn BC dưới góc vuông. Vậy E, F thuộc đường tròn đường kính BC; B và C là hai đầu đường kính. Suy ra <strong>B, C, E, F cùng thuộc một đường tròn</strong>, khác với đường tròn ngoại tiếp ABC.</p>
    </section>

    <section>
      <h3>Bài IV.2b · Tìm dây chung trước khi so góc</h3>
      ${g9SolutionFigure("chuVanAnSimilar", "Đường cao AD và đường kính AT tạo hai tam giác vuông ADB và ACT. Hai góc tại B và T cùng nhìn dây AC trên đường tròn tâm O.")}
      <h4>1. Vì sao \(\triangle ADB\sim\triangle ACT\)?</h4>
      <p><strong>Bước 1. Đánh dấu góc vuông.</strong> \(\angle ADB=90^\circ\) vì AD là đường cao. \(\angle ACT=90^\circ\) vì AT là đường kính của đường tròn (O).</p>
      <p><strong>Bước 2. Tìm góc nhọn thứ hai bằng nhau.</strong> D thuộc đoạn BC nên \(\angle ABD=\angle ABC\). Góc ABC và góc ATC là hai góc nội tiếp nhìn dây AC. Cả hai góc đều nhọn (ABC nhọn và ACT vuông tại C), nên chúng bằng nhau, không phải bù nhau.</p>
      <p>Vậy \(\triangle ADB\sim\triangle ACT\) theo góc–góc, với \(A\leftrightarrow A,\ D\leftrightarrow C,\ B\leftrightarrow T\).</p>
      <h4>2. Vì sao \(2\angle HEF+\angle AOC=180^\circ\)?</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Góc ở tâm AOC bằng hai lần góc nội tiếp ABC. Vậy chỉ cần chứng minh HEF phụ với ABC. Dùng lại đường tròn đường kính BC ở ý a.</p></div>
      <p>Vì E, H, B thẳng hàng và H nằm giữa E, B, nên \(\angle HEF=\angle BEF\). Trên đường tròn qua B, C, E, F, hai góc BEF và BCF cùng nhìn dây BF. E và C cùng phía đối với đường thẳng BF (chính là AB), nên hai góc bằng nhau. Trong tam giác BCF vuông tại F, \(\angle CBF=\angle ABC\). Do đó:</p>
      \[\angle HEF=\angle BCF=90^\circ-\angle ABC.\]
      <p>Mặt khác, trên đường tròn (O), \(\angle AOC=2\angle ABC\) vì B nhìn cung nhỏ AC (góc B nhọn). Cộng lại được <strong>\(2\angle HEF+\angle AOC=180^\circ\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2c · So hướng FI và FM từ cùng một đường thẳng</h3>
      ${g9SolutionFigure("chuVanAnProjection", "A, F, I, C nằm trên đường tròn đường kính AC (nét đứt). Trên hình, M là trung điểm BC; ta sẽ chứng minh đường thẳng FI có cùng hướng với FM.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> F và I đều là chân đường vuông góc hạ từ C xuống hai đường qua A. Dựng đường tròn đường kính AC để chuyển góc tại F về góc tại C. Sau đó dùng đường kính AT để chuyển tiếp sang góc tại B.</p></div>
      <p>Ở ý này dùng <em>góc định hướng giữa hai đường thẳng</em>: \(\angle(d_1,d_2)\) là góc quay từ đường \(d_1\) sang đường \(d_2\), tính đến bội của \(180^\circ\). Hai góc có cùng đường xuất phát và cùng số đo thì hai đường đích song song hoặc trùng nhau. Cách viết này không phụ thuộc vào thứ tự các điểm trên một đường.</p>
      <p><strong>Bước 1. Chuyển góc tại F sang góc tại C.</strong> Vì \(AF\perp CF\) và \(AI\perp CI\), nên A, F, I, C cùng thuộc đường tròn đường kính AC. Hai góc AFI và ACI cùng nhìn dây AI, nên dưới dạng góc định hướng:</p>
      \[\angle(AB,FI)=\angle(CA,CI).\]
      <p><strong>Bước 2. Dùng đường kính AT để chuyển sang góc tại B.</strong> Ta có \(CI\perp AT\) theo đề và \(BT\perp AB\) vì góc ABT chắn đường kính AT. Mặt khác \(\angle(CA,AT)=\angle(BC,BT)\), vì hai góc CAT và CBT cùng chắn dây CT trên (O). Do đó, tính theo bội của \(180^\circ\):</p>
      \[\begin{aligned}
      \angle(CA,CI)&=\angle(CA,AT)+90^\circ\\
         &=\angle(BC,BT)+90^\circ\\
         &=\angle(BC,AB).
      \end{aligned}\]
      <p><strong>Bước 3. Nhận ra hướng của FM.</strong> Trong tam giác BFC vuông tại F, M là trung điểm cạnh huyền BC, nên \(MF=MB\). Tam giác BFM cân tại M: hai góc ở đáy FB bằng nhau. Hai tia FM và BM cùng nằm về một phía của AB, nên quay từ AB sang FM và quay từ BC về AB được cùng góc định hướng:</p>
      \[\angle(AB,FM)=\angle(BC,AB)=\angle(AB,FI).\]
      <p>Vì hai đường FI và FM cùng đi qua F, chúng trùng nhau. Vậy <strong>F, M, I thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Tối ưu lợi nhuận, không phải doanh thu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giảm giá làm <em>lãi trên một chiếc</em> nhỏ đi nhưng làm <em>số chiếc bán được</em> tăng lên. Viết cả hai theo cùng một ẩn rồi nhân để tính lợi nhuận tháng.</p></div>
      <p><strong>Bước 1. Đặt ẩn theo số nấc giảm.</strong> Gọi \(n\) là số lần giảm \(100\,000\) đồng, \(n\) nguyên không âm. Tính bằng triệu đồng, giá bán mới là \(16-0{,}1n\); trừ giá nhập 14, lãi trên mỗi chiếc là \(2-0{,}1n\). Theo mô hình đề bài, số chiếc bán trong tháng là \(50+5n\).</p>
      <p><strong>Bước 2. Hoàn thành bình phương.</strong> Lợi nhuận tháng (triệu đồng) là:</p>
      \[\begin{aligned}
      L&=(2-0{,}1n)(50+5n)\\
       &=100+5n-0{,}5n^2\\
       &=112{,}5-0{,}5(n-5)^2\le112{,}5.
      \end{aligned}\]
      <p><strong>Bước 3. Kiểm tra dấu bằng.</strong> Cận trên đạt khi \(n=5\), là số nguyên phù hợp. Mỗi chiếc giảm <strong>500 000 đồng</strong>, còn 15,5 triệu đồng. Dự kiến bán 75 chiếc, lãi 1,5 triệu đồng/chiếc, nên lãi tháng là \(75\cdot1{,}5=112{,}5\) triệu đồng. Đề hỏi <em>mức giảm</em>, không phải giá bán mới.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Với \(x\ge0,\ x\ne1\), tìm các số nguyên x để \(\sqrt{x}/(\sqrt{x}+3)&lt;1/2\). Vì sao không lấy \(x=9\)?</li>
        <li>Một chiếc quạt mở thành nửa hình tròn bán kính 3 dm. Phần giấy rộng 2 dm theo bán kính. Tính diện tích giấy với \(\pi\approx3{,}14\).</li>
        <li>Nếu lợi nhuận được viết là \(L=80+6n-n^2\) triệu đồng với n là số nấc giảm \(100\,000\) đồng, nên giảm bao nhiêu để lãi lớn nhất?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Mẫu dương nên \(2\sqrt{x}&lt;\sqrt{x}+3\), tức \(x&lt;9\). Các số nguyên là \(0,2,3,4,5,6,7,8\). Tại \(x=9\) phân thức bằng \(1/2\), không thỏa dấu nhỏ hơn.</li>
          <li>Bán kính trong là \(3-2=1\) dm. Diện tích giấy bằng \(\tfrac{3{,}14}{2}(3^2-1^2)=12{,}56\) dm².</li>
          <li>\(L=89-(n-3)^2\) đạt lớn nhất ở \(n=3\). Giảm 300 000 đồng, lãi tối đa 89 triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
