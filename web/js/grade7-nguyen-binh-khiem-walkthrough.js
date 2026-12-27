// Đề cuối kỳ I THCS Nguyễn Bỉnh Khiêm, Toán 7, mã 701. PDF gốc chỉ có hai trang đề.
function g7NguyenBinhKhiemWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Nguyễn Bỉnh Khiêm · Mã 701</h2>
    <p>Em hãy làm đề trước, rồi đọc khung <strong>Bắt đầu từ đâu?</strong> và thử tự viết bước tiếp theo. PDF gốc không kèm hướng dẫn chấm; dưới đây là lời giải để em tự đối chiếu.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>B.</strong> \(8\) không phải số chính phương, nên \(\sqrt8\) là số vô tỉ. \(\frac15\) là phân số, \(2{,}(017)\) là số thập phân vô hạn tuần hoàn, còn \(-\sqrt4=-2\) là số nguyên. Cả ba đều hữu tỉ.</li>
        <li><strong>D.</strong> \(\sqrt9=3\) vì \(3^2=9\) và 3 không âm. Căn bậc hai <em>số học</em> không cho kết quả âm (loại A, B); \(-4\) không có căn bậc hai trong tập số thực (loại C).</li>
        <li><strong>B.</strong> Chia hai vế của \(14\cdot63=21\cdot42\) cho \(21\cdot63\) được \(\frac{14}{21}=\frac{42}{63}\). Kiểm tra ngược bằng tích chéo, hoặc rút gọn cả hai vế về \(\frac23\).</li>
        <li><strong>A.</strong> Tỉ lệ thuận có dạng \(y=kx\) với \(k\ne0\); ở đây \(k=-2\) vẫn thỏa mãn. Ở B và C, tích \(xy\) không đổi nên đó là tỉ lệ nghịch. Ở D, \(y/x=x\) khi \(x\ne0\), nên tỉ số không cố định.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>D.</strong> Làm tròn \(100\,005\,134\) đến hàng nghìn: xét chữ số hàng trăm là 1. Vì \(1&lt;5\), giữ nguyên hàng nghìn rồi thay ba chữ số cuối bằng 0, được \(100\,005\,000\). Số gốc chỉ cách mốc này 134, ít hơn 500.</li>
        <li><strong>A.</strong> Xem AB là đường cắt hai đường song song MN và BC. Hai góc AMN và ABC ở cùng vị trí tương ứng tại M và B, nên \(\angle AMN=\angle ABC=20^\circ\). Góc \(70^\circ\) ở N thuộc đường cắt AC, không cần dùng.</li>
        <li><strong>A.</strong> Hai góc kề bù có tổng \(180^\circ\), nên \(\angle yOz=180^\circ-35^\circ=145^\circ\). Không nhầm với hai góc phụ nhau có tổng \(90^\circ\).</li>
        <li><strong>C.</strong> Hai đáy của lăng trụ là hai tam giác bằng nhau theo thứ tự \(ABC\) và \(A'B'C'\). Cạnh AC tương ứng với \(A'C'\), nên \(AC=6\) cm. Cạnh bên \(AA'\) cũng dài 6 cm nhưng không phải căn cứ để tính AC.</li>
      </ol>
      <figure class="exam-diagram">
        <svg viewBox="0 0 320 124" role="img" aria-label="Câu 6: đường AB cắt đường ngang MN tại M và BC tại B; góc AMN đồng vị với góc ABC bằng 20 độ">
          <path d="M69 21 40 101H291Z M23 56H249" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M166 56 69 21 M166 56H109 M291 101 230 79 M291 101H230" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <path d="M136 56 A30 30 0 0 1 138 46 M261 101 A30 30 0 0 1 263 91" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <g font-size="14" fill="#183541">
            <text x="63" y="16">A</text><text x="296" y="106">B</text><text x="27" y="115">C</text><text x="45" y="48">N</text><text x="173" y="52">M</text>
            <text x="118" y="47" fill="#096f70">?</text><text x="222" y="94" fill="#096f70">20°</text>
          </g>
        </svg>
        <figcaption>Câu 6: Quan sát cùng một phía của đường AB và cùng phía trên hai đường song song.</figcaption>
      </figure>
    </section>

    <section>
      <h3>Bài 1 · Chọn phép tính trước khi quy đồng</h3>
      <h4>a) Nhân trước, trừ sau</h4>
      <p>Rút gọn trong tích \(\frac17\cdot\frac72=\frac12\). Quy đồng ở phép trừ còn lại:</p>
      \[\frac25-\frac12=\frac4{10}-\frac5{10}=-\frac1{10}.\]
      <p>Kiểm tra dấu: \(\frac25=0{,}4\) nhỏ hơn \(\frac12=0{,}5\), nên hiệu phải âm.</p>
      <h4>b) Đặt thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai tích đầu cùng có \(\frac{2024}{2023}\). Hãy ghép \(\frac{22}{27}\) và \(\frac5{27}\) trước, thay vì nhân từng tích.</p></div>
      \[\frac{2024}{2023}\left(\frac{22}{27}+\frac5{27}\right)-\frac1{2023}\]
      <p>Trong ngoặc bằng 1, nên kết quả là \(\frac{2024-1}{2023}=\boxed{1}\).</p>
      <h4>c) Tính căn, giá trị tuyệt đối và lũy thừa trước</h4>
      <p>\(\sqrt{\frac1{10000}}=\frac1{100}\) vì \(\left(\frac1{100}\right)^2=\frac1{10000}\). Đồng thời \(|-10|=10\) và \(2024^0=1\) vì cơ số khác 0. Giữ dấu trừ trước tích:</p>
      \[\begin{aligned}&\frac1{100}-10\cdot\frac5{100}+1\\&=\frac{1-50+100}{100}=\frac{51}{100}.\end{aligned}\]
      <p>Kiểm tra bằng số thập phân: \(0{,}01-0{,}5+1=0{,}51\).</p>
    </section>

    <section>
      <h3>Bài 2 · Giữ đúng dấu khi tìm x</h3>
      <h4>a) Cô lập tích chứa x rồi chia</h4>
      <p>Cộng \(\frac37\) vào hai vế để còn hạng tử chứa x ở vế trái:</p>
      \[\begin{aligned}\frac25 x&=-\frac45+\frac37\\&=\frac{-28+15}{35}=-\frac{13}{35}.\end{aligned}\]
      <p>Chia cho \(\frac25\) là nhân với \(\frac52\), được <strong>\(x=-\frac{13}{14}\)</strong>. Thử lại: \(\frac25 x-\frac37=-\frac{13}{35}-\frac{15}{35}=-\frac45\).</p>
      <h4>b) Giá trị tuyệt đối cho hai trường hợp</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cộng \(\frac12\) vào hai vế. Khi \(\left|x-\frac32\right|=\frac32\), số trong dấu giá trị tuyệt đối có thể là \(\frac32\) <em>hoặc</em> \(-\frac32\).</p></div>
      <ul>
        <li>\(x-\frac32=\frac32\) cho \(x=3\).</li>
        <li>\(x-\frac32=-\frac32\) cho \(x=0\).</li>
      </ul>
      <p>Thử lại: cả 0 và 3 đều cách \(\frac32\) một khoảng \(\frac32\). Trừ \(\frac12\) khỏi giá trị tuyệt đối thì còn đúng 1.</p>
      <h4>c) Tính mẫu số rồi đọc dấu của nghiệm</h4>
      <p>Vế trái \(\frac42=2\); vế phải là \(\frac{-x}{4}\) vì \(\sqrt{16}=4\). Nhân hai vế với 4 được \(-x=8\), vậy <strong>\(x=-8\)</strong>. Thay vào vế phải được \(-(-8)/4=2\).</p>
    </section>

    <section>
      <h3>Bài 3 · Chỉ cộng số phần của Hùng và Dũng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 100 điểm là tổng của <em>hai</em> bạn. Dùng \(10+15\) phần để tìm giá trị mỗi phần, không dùng \(10+12+15\).</p></div>
      <p>Gọi \(k\) là số điểm ứng với một phần. Theo đúng thứ tự trong đề, điểm của Hùng, Cường, Dũng là \(10k,12k,15k\). Từ tổng điểm của Hùng và Dũng:</p>
      \[\begin{aligned}10k+15k&=100,\\25k&=100,\\k&=100:25=4.\end{aligned}\]
      <p>Vậy Hùng được <strong>40 điểm</strong>, Cường <strong>48 điểm</strong>, Dũng <strong>60 điểm</strong>. Thử lại: \(40+60=100\), còn \(40:48:60=10:12:15\).</p>
    </section>

    <section>
      <h3>Bài 4.1 · Phân biệt đối đỉnh và kề bù</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 320 171" role="img" aria-label="Hai đường thẳng cắt nhau tại O; Ox và Om đối nhau, Oy và On đối nhau; xOy và nOm đều bằng 60 độ">
          <path d="M44 82H276 M120 151.3 200 12.7" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M190 82 A30 30 0 0 0 175 56 M130 82 A30 30 0 0 0 145 108" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <circle cx="160" cy="82" r="3" fill="#183541"/>
          <g font-size="14" fill="#183541">
            <text x="282" y="87">x</text><text x="27" y="87">m</text><text x="206" y="18">y</text><text x="110" y="161">n</text><text x="145" y="76">O</text>
            <text x="192" y="70" fill="#096f70">60°</text><text x="108" y="104" fill="#096f70">60°</text>
          </g>
        </svg>
        <figcaption>Mỗi đường thẳng tạo thành hai tia đối nhau. Hai góc đánh dấu không chung cạnh và đối đỉnh.</figcaption>
      </figure>
      <p><strong>Góc nOm:</strong> Thay cả hai tia của góc \(xOy\) bằng các tia đối \(Om\) và \(On\). Ta được góc đối đỉnh nên <strong>\(\angle nOm=60^\circ\)</strong>.</p>
      <p><strong>Góc nOx:</strong> Góc \(nOx\) chung tia Ox với góc \(xOy\); hai tia còn lại On và Oy đối nhau. Hai góc kề bù nên <strong>\(\angle nOx=180^\circ-60^\circ=120^\circ\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.2 · Nối các dữ kiện bằng quan hệ song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 320 173" role="img" aria-label="a và b đều vuông góc với AC. B, D và T nằm trên c; BT đối BD. Tia BE chia góc ABD thành hai góc bằng nhau">
          <path d="M22 59H295 M22 139H295 M52 21V155 M187 13 238 170" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M52 59H62V69H52 M52 129H62V139" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M202 59 144 139 M208.5 139 A19.5 19.5 0 0 1 222 120.5" fill="none" stroke="#096f70" stroke-width="2"/>
          <g font-size="14" fill="#183541">
            <text x="22" y="51">a</text><text x="22" y="132">b</text><text x="206" y="25">c</text><text x="173" y="17">T</text>
            <text x="59" y="52">A</text><text x="210" y="54">B</text><text x="58" y="156">C</text><text x="232" y="154">D</text><text x="139" y="156">E</text>
            <text x="184" y="131" fill="#096f70">72°</text>
          </g>
          <g fill="#183541"><circle cx="202" cy="59" r="2.8"/><circle cx="144" cy="139" r="2.8"/><circle cx="228" cy="139" r="2.8"/><circle cx="187" cy="13" r="2.8"/></g>
        </svg>
        <figcaption>Tia BE được vẽ thêm ở ý c. T nằm trên phần đường c phía trên B, nên BT là tia đối của BD.</figcaption>
      </figure>
      <h4>a) Chứng minh AB song song với CD</h4>
      <p>AB nằm trên a, CD nằm trên b. Hai đường thẳng phân biệt a và b cùng vuông góc với AC nên song song. Vậy <strong>\(AB\parallel CD\)</strong>.</p>
      <h4>b) Hai góc trong cùng phía bù nhau</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chọn BD làm đường cắt. Góc ABD và góc CDB đều nằm giữa a và b, về cùng một phía của BD. Chúng có tổng \(180^\circ\), không phải bằng nhau.</p></div>
      \[\begin{aligned}\angle ABD&=180^\circ-\angle CDB\\&=180^\circ-72^\circ\\&=108^\circ.\end{aligned}\]
      <h4>c) Chia đôi góc ABD rồi dùng hai tia đối nhau</h4>
      <p>BE là tia phân giác nên \(\angle ABE=\angle EBD=108^\circ:2=54^\circ\).</p>
      <p class="note"><strong>Cách đọc kí hiệu trong đề:</strong> c là tên đường thẳng, không phải tên một điểm. Kí hiệu \(cBE\) trên đề được hiểu là góc giữa BE và tia trên c đi từ B về phía chữ c trong hình, tức tia BT, không phải tia BD.</p>
      <p>Vì BT và BD là hai tia đối nhau, góc TBE và góc EBD kề bù. Suy ra <strong>\(\angle TBE=180^\circ-54^\circ=126^\circ\)</strong>.</p>
      <p><strong>Kiểm tra theo hướng khác:</strong> \(\angle ABT=180^\circ-108^\circ=72^\circ\). Tia BA nằm trong góc TBE, nên \(\angle TBE=72^\circ+54^\circ=126^\circ\).</p>
    </section>

    <section>
      <h3>Bài 5.1 · Hai lần giảm giá có hai mức giá gốc khác nhau</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giảm 30% nghĩa là trả 70% giá niêm yết. Lần giảm 5% tiếp theo tính trên <em>giá đã giảm</em>, không phải trên 450 000 đồng.</p></div>
      <p><strong>Lần 1:</strong> \(450\,000\cdot0{,}70=315\,000\) đồng.</p>
      <p><strong>Lần 2:</strong> Nam trả \(315\,000\cdot0{,}95=299\,250\) đồng trước khi làm tròn.</p>
      <p><strong>Làm tròn cuối cùng:</strong> 299 250 gần 299 000 hơn 300 000 (cách 250 đồng so với 750 đồng). Theo yêu cầu của đề, đáp số là <strong>299 000 đồng</strong>.</p>
      <p><strong>Tự kiểm tra:</strong> \(0{,}70\cdot0{,}95=0{,}665\), tức còn trả 66,5% giá niêm yết. Mức giảm gộp là 33,5%, không phải 35%.</p>
    </section>

    <section>
      <h3>Bài 5.2 · Đặt tỉ số chung rồi khử thừa số chung</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(\frac x5=\frac y7=\frac z4=k\). Bình phương ở tử và các tích ở mẫu đều tạo ra \(k^2\); vì thế không cần biết từng giá trị x, y, z.</p></div>
      <p>Ta có \(x=5k\), \(y=7k\), \(z=4k\) và \(k\ne0\) vì x, y, z khác 0. Tính riêng tử và mẫu:</p>
      \[\begin{aligned}&(x+3y-4z)^2\\&=(5+21-16)^2k^2\\&=(10k)^2=100k^2.\end{aligned}\]
      \[\begin{aligned}xy-yz+zx&=(35-28+20)k^2\\&=27k^2.\end{aligned}\]
      <p>Mẫu khác 0 vì \(k\ne0\), nên khử được \(k^2\) và có <strong>\(A=\frac{100}{27}\)</strong>. Thử nhanh với \(k=1\): bộ \((5,7,4)\) cho tử 100 và mẫu 27, đúng với kết quả.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giữ tỉ lệ \(10:12:15\) ở Bài 3, nhưng giả sử tổng điểm của Hùng và Cường là 132. Tìm điểm của cả ba bạn.</li>
        <li>Giữ hình Bài 4.2, thay \(\angle CDB=68^\circ\). Tính \(\angle ABD\) và \(\angle TBE\).</li>
        <li>Một đôi giày giá 600 000 đồng giảm 25%, rồi giảm thêm 10% trên giá đã giảm. Khách trả bao nhiêu?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Lần này dùng \(10+12=22\) phần. Một phần bằng \(132:22=6\) điểm, nên Hùng, Cường, Dũng lần lượt được 60, 72 và 90 điểm.</li>
          <li>\(\angle ABD=180^\circ-68^\circ=112^\circ\). BE chia đôi nên \(\angle EBD=56^\circ\); góc kề bù \(\angle TBE=124^\circ\).</li>
          <li>Lần đầu còn \(600\,000\cdot0{,}75=450\,000\) đồng, lần sau còn \(450\,000\cdot0{,}90=405\,000\) đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
