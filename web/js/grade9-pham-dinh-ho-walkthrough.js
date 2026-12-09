// THCS Phạm Đình Hổ (TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9PhamDinhHoWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phạm Đình Hổ</h2>
    <p>Làm đề trước rồi đối chiếu từng bước. Trong Câu 5(b), lời văn về giao điểm M không khớp hình của bản chấm; phần chữa nêu rõ cách hiểu trước khi chứng minh.</p>

    <section>
      <h3>Phần I · Câu 1–4: Nhận dạng, thế nghiệm và xét dấu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đọc kỹ chữ “không phải” ở Câu 1. Khi kiểm tra nghiệm của một hệ, thay cặp số vào <em>cả hai</em> phương trình.</p></div>
      <ol>
        <li><strong>A.</strong> Phương trình \(x+y^2=1\) chứa \(y^2\) nên không có dạng bậc nhất \(ax+by=c\). Một trong hai hệ số a, b có thể bằng 0, vì vậy \(2y=1\) và \(0x+y=2\) vẫn là phương trình bậc nhất hai ẩn.</li>
        <li><strong>B.</strong> Với \(x=0{,}2\), \(y=-1{,}4\), ta có \(x-2y=0{,}2+2{,}8=3\) và \(2x+y=0{,}4-1{,}4=-1\). Cả hai vế phải đều khớp.</li>
        <li><strong>C.</strong> Nhân \(a\ge b\) với \(c>0\) giữ nguyên chiều: \(ac\ge bc\). Trường hợp \(a=b\) cho thấy không được thay bằng dấu lớn hơn nghiêm ngặt.</li>
        <li><strong>D.</strong> \(4x-1>0\) tương đương \(4x>1\), rồi chia cho 4 dương được \(x>\frac14\). Tại \(x=\frac14\), vế trái bằng 0 nên không lấy.</li>
      </ol>
    </section>

    <section>
      <h3>Phần I · Câu 5–8: Căn thức, lượng giác và góc nội tiếp</h3>
      <ol start="5">
        <li><strong>C.</strong> \(\sqrt{6-2x}\) xác định khi \(6-2x\ge0\), hay \(2x\le6\), tức \(x\le3\). Điểm biên làm căn bằng 0 nên được lấy.</li>
        <li><strong>B.</strong> \(\sqrt{x+1}\) có đúng dạng \(\sqrt{A}\). Phương án A có chứa \(\sqrt{x}\) nhưng toàn biểu thức là bình phương của một hiệu; C và D là căn bậc ba.</li>
        <li><strong>D là khẳng định sai.</strong> Theo Pythagore, \(BC=\sqrt{3^2+4^2}=5\). Nhìn từ góc B, AC là cạnh đối và AB là cạnh kề. Vì vậy sin, côsin, tang lần lượt là \(4/5,\ 3/5,\ 4/3\); còn \(\cot B=AB/AC=3/4\), không phải \(4/5\).</li>
        <li><strong>A (Hình 2).</strong> Đỉnh C nằm trên đường tròn và hai cạnh chứa hai dây CA, CB. Hình 1 là góc ở tâm; Hình 3 có một cạnh là tiếp tuyến; Hình 4 có đỉnh nằm ngoài đường tròn.</li>
      </ol>
    </section>

    <section>
      <h3>Phần II · Câu 1: Khử mẫu và khử một ẩn</h3>
      <h4>a) Phương trình chứa ẩn ở mẫu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Loại \(x=2\) và \(x=-3\) trước. Sau đó mới nhân hai vế với mẫu chung \((x-2)(x+3)\).</p></div>
      \[\begin{aligned}
        8(x+3)-5(x-2)&=4,\\
        3x+34&=4,\\
        x&=-10.
      \end{aligned}\]
      <p>Khi khai triển, \(-5(x-2)=-5x+10\). Giá trị \(-10\) thỏa điều kiện và cho \(8(-7)-5(-12)=4\) ở phương trình đã khử mẫu. Vậy <strong>\(x=-10\)</strong>.</p>
      <h4>b) Hệ hai phương trình</h4>
      <p>Nhân phương trình \(2x-5y=-1\) với 2, và \(3x+2y=8\) với 5. Hai hệ số của y đối nhau nên cộng theo vế cho \(19x=38\), tức \(x=2\).</p>
      <p>Thế vào \(3x+2y=8\): \(6+2y=8\), suy ra \(y=1\). Kiểm tra phương trình đầu: \(2\cdot2-5\cdot1=-1\). Vậy <strong>\((x;y)=(2;1)\)</strong>.</p>
    </section>

    <section>
      <h3>Phần II · Câu 2: Đưa về cùng phần căn và trục căn ở mẫu</h3>
      <h4>a) Tách thừa số chính phương</h4>
      <p>Viết \(162=81\cdot2\), \(200=100\cdot2\), \(98=49\cdot2\). Ba căn tương ứng bằng \(9\sqrt2\), \(10\sqrt2\), \(7\sqrt2\). Gộp hệ số, nhớ hệ số 2 trước căn cuối:</p>
      \[(1+9-10+2\cdot7)\sqrt2=\boxed{14\sqrt2}.\]
      <h4>b) Rút gọn từng phân thức trước khi trừ</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ở phân thức thứ nhất dùng liên hợp. Ở phân thức thứ hai, tách \(\sqrt5\) từ tử để xuất hiện nhân tử đối dấu với mẫu.</p></div>
      \[\frac8{3+\sqrt5}=\frac{8(3-\sqrt5)}{9-5}=2(3-\sqrt5).\]
      \[\frac{\sqrt{15}-\sqrt{20}}{2-\sqrt3}
        =\frac{\sqrt5(\sqrt3-2)}{2-\sqrt3}=-\sqrt5.\]
      <p>Đề yêu cầu lấy phân thức đầu <em>trừ</em> phân thức sau. Trừ một số âm thành cộng: \(2(3-\sqrt5)+\sqrt5=\boxed{6-\sqrt5}\).</p>
    </section>

    <section>
      <h3>Phần II · Câu 3: Đổi tiền đã trả về tiền niêm yết</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giảm 10% nghĩa là trả 90% giá niêm yết, không phải giảm 10% trên số 450 000 đồng đã trả.</p></div>
      <p>Gọi x là số cuốn sách, y là số quyển tập, đều là số nguyên dương. Tính tiền theo nghìn đồng. Trước giảm, tổng tiền là \(450/0{,}9=500\). Ta có:</p>
      \[x+y=30,\qquad 30x+10y=500.\]
      <p>Chia phương trình tiền cho 10 được \(3x+y=50\). Trừ phương trình số lượng được \(2x=20\), nên \(x=10\), \(y=20\).</p>
      <p><strong>Kết quả: 10 cuốn sách và 20 quyển tập.</strong> Kiểm tra: tổng là 30 món và \(0{,}9(30\cdot10+10\cdot20)=450\) nghìn đồng.</p>
    </section>

    <section>
      <h3>Phần II · Câu 4: Dùng tang khi biết chiều dài bóng</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 208 183" role="img" aria-label="Tam giác ABH vuông tại H. A là đầu bóng, AH dài 36 mét, góc tại A là 55 độ, BH là chiều cao tòa nhà.">
          <path d="M24 153 110 30.18 110 153Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M110 30.18V153" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M100 153V143H110" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="17" y="170">A</text><text x="105" y="22">B</text><text x="106" y="170">H</text><text x="41" y="148">55°</text><text x="49" y="172">36 m</text><text x="119" y="94">Chiều cao</text></g>
        </svg>
        <figcaption>Với góc ở đầu bóng A, chiều cao BH là cạnh đối và chiều dài bóng AH là cạnh kề.</figcaption>
      </figure>
      <p>Dùng \(\tan55^\circ=BH/AH\). Đặt máy tính ở chế độ độ, ta được \(BH=36\tan55^\circ\approx51{,}413\) m. Làm tròn đến hàng phần mười: <strong>51,4 m</strong>. Kết quả lớn hơn 36 m, phù hợp vì \(55^\circ>45^\circ\).</p>
    </section>

    <section>
      <h3>Phần II · Câu 5(a): Từ tiếp tuyến đến tam giác đồng dạng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tìm hai điểm cùng cách đều B, C để nhận ra đường trung trực. Sau đó dùng góc vuông do tiếp tuyến tạo ra.</p></div>
      <p>Vì \(AB,AC\) là hai tiếp tuyến kẻ từ A, \(AB=AC\); đồng thời \(OB=OC=R\). Vậy A và O đều thuộc đường trung trực của BC, nên đường thẳng OA vuông góc BC tại trung điểm H.</p>
      <p>Vì \(OB\perp AB\), tam giác OBA vuông tại B, và H là chân đường cao từ B xuống cạnh huyền OA. Hai tam giác OBH và OAB đồng dạng: cùng góc tại O, góc H của tam giác nhỏ ứng với góc B của tam giác lớn. Do đó:</p>
      \[\frac{OH}{OB}=\frac{OB}{OA}\quad\Longrightarrow\quad OH\cdot OA=OB^2=\boxed{R^2}.\]
    </section>

    <section>
      <h3>Phần II · Câu 5(b): Dùng đường song song để tìm trung điểm</h3>
      <p><strong>Cách hiểu theo hình trong bản chấm:</strong> K là chân đường vuông góc từ B xuống CD; M là giao điểm của <em>BK và AD</em>. Câu in ghép cả CD vào cụm “cắt AD tại điểm M”, nhưng CD gặp AD tại D, không phải M trong hình.</p>
      <figure class="exam-diagram">
        <svg viewBox="0 0 305 188" role="img" aria-label="Đường tròn tâm O có đường kính CD. Hai tiếp tuyến từ A có tiếp điểm B và C. OA cắt BC ở H. BK vuông góc CD và cắt AD ở M. I nằm trên đường thẳng DB, với C, A, I thẳng hàng và AC bằng AI.">
          <circle cx="101" cy="106" r="65" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M62 54H278.667 M62 54 140 158 M140 54V158 M101 106H209.333 M101 106 140 54 209.333 106 M62 54 209.333 106" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M90.08 91.44 140 54 M140 158 278.667 54" fill="none" stroke="#096f70" stroke-width="1.9"/>
          <path d="M140 98H148V106 M95.48 98.64 102.68 93.24 97.28 86.04" fill="none" stroke="#334d5b" stroke-width="1.1"/>
          <g fill="#183541" font-size="14"><text x="52" y="46">D</text><text x="135" y="45">B</text><text x="283" y="54">I</text><text x="130" y="173">C</text><text x="214" y="121">A</text><text x="87" y="121">O</text><text x="144" y="121">H</text><text x="75" y="97">K</text><text x="113" y="69">M</text></g>
          <g fill="#183541"><circle cx="101" cy="106" r="2.2"/><circle cx="115.04" cy="72.72" r="2.2"/></g>
        </svg>
        <figcaption>Trong tam giác DCI, đoạn KB song song với CI. Đường DA qua trung điểm của CI sẽ chia KB thành hai đoạn bằng nhau.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cần chứng minh \(KM=MB\). Ta tạo một đoạn lớn hơn cũng bị AD chia đôi: lấy I trên tia CA sao cho A là trung điểm CI.</p></div>
      <ol>
        <li><strong>Đưa I lên đường thẳng DB.</strong> Trong tam giác DCI, O là trung điểm CD và A là trung điểm CI nên \(OA\parallel DI\). Mặt khác \(\angle CBD=90^\circ\) vì chắn đường kính CD, nên \(DB\perp BC\). Vì \(OA\perp BC\) theo ý (a), \(DB\parallel OA\). Hai đường DB và DI cùng qua D và song song với OA, do đó D, B, I thẳng hàng.</li>
        <li><strong>Dùng hai cặp tam giác đồng dạng.</strong> \(BK\perp CD\); còn \(AC\perp CD\) vì AC là tiếp tuyến tại C. Vậy \(BK\parallel CI\). K nằm trong đoạn CD (chân đường cao xuống cạnh huyền của tam giác BCD), nên đường song song này cắt DI tại B và cắt DA tại M nằm giữa K và B. Trong hai tam giác DCA và DAI, áp dụng định lý Thales:</li>
      </ol>
      \[\frac{KM}{CA}=\frac{DM}{DA}=\frac{MB}{AI}.\]
      <p>Vì \(CA=AI\), suy ra \(KM=MB\). Cùng với việc M nằm giữa K và B, kết luận <strong>M là trung điểm BK</strong>.</p>
    </section>

    <section>
      <h3>Phần II · Câu 6: Tìm bán kính đường ray từ tam giác vuông</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 224 186" role="img" aria-label="Hai đường tròn đồng tâm O. A và C nằm trên đường tròn ngoài, B nằm trên đường tròn trong và giữa O và A. BC vuông góc OB.">
          <circle cx="96" cy="101" r="68" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <circle cx="96" cy="101" r="49" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M96 101V52H143.148Z" fill="#d5eee5"/>
          <path d="M96 33V101L143.148 52H96" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M96 61H105V52" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="91" y="26">A</text><text x="80" y="61">B</text><text x="148" y="51">C</text><text x="83" y="114">O</text><text x="111" y="39">28,4 m</text><text x="19" y="36">AB ≈ 1,1 m</text></g>
        </svg>
        <figcaption>Hình không theo tỉ lệ. OA và OC là bán kính ngoài; OB ngắn hơn OA một đoạn AB.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nối O với C. Theo sơ đồ, BC vuông góc OB. Nhờ vậy dùng được Pythagore trong tam giác OBC thay vì ước lượng độ cong theo hình vẽ.</p></div>
      <p>Lấy các độ dài gần đúng đã cho làm số liệu tính. Khi đó \(OC=OA=R\) và \(OB=R-1{,}1\). Định lý Pythagore cho:</p>
      \[\begin{aligned}
        R^2&=(R-1{,}1)^2+28{,}4^2,\\
        2{,}2R&=28{,}4^2+1{,}1^2,\\
        R&=\frac{807{,}77}{2{,}2}\approx367{,}168\ \text{m}.
      \end{aligned}\]
      <p>Bán kính ngoài xấp xỉ <strong>367,2 m</strong> nếu lấy đến một chữ số thập phân. Kiểm tra với R chưa làm tròn: \(R^2-(R-1{,}1)^2=806{,}56=28{,}4^2\). Bán kính lớn hợp lý vì mép cung chỉ lệch 1,1 m sau một đoạn ngang dài 28,4 m.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \(\frac{x-2}{x+1}=\frac3{x+1}\). Điều kiện nào cần ghi trước?</li>
        <li>Hai đường tròn đồng tâm. Bán kính ngoài dài hơn bán kính trong 2 m. Từ một điểm B trên đường tròn trong, kẻ đường vuông góc OB, gặp đường tròn ngoài tại C với \(BC=12\) m. Tính bán kính ngoài.</li>
        <li>Trong Câu 5(a), nếu \(OA=10\) cm và \(R=6\) cm thì OH dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Điều kiện \(x\ne-1\). Khử mẫu được \(x-2=3\), nên \(x=5\); giá trị này nhận được.</li>
          <li>\(R^2=(R-2)^2+12^2\) cho \(4R=148\), nên \(R=37\) m.</li>
          <li>\(OH=R^2/OA=36/10=3{,}6\) cm. Nhân lại với 10 cm được \(36\ \text{cm}^2\).</li>
        </ol>
      </details>
    </section>
  `;
}
