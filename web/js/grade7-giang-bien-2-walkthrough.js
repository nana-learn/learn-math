// Đề cuối kỳ I THCS Giang Biên, Toán 7, Đề 2. Đề ở trang 18–19, đáp án từ trang 20.
function g7GiangBien2Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Giang Biên · Đề 2</h2>
    <p>Em hãy làm đề trước, rồi đọc khung <strong>Bắt đầu từ đâu?</strong> và thử viết bước tiếp theo. Hướng dẫn chấm gốc vẫn được giữ ở cuối; các lưu ý chỉ ra những chỗ cần sửa khi đối chiếu.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>D.</strong> Đề hỏi khẳng định <em>sai</em>. \(\sqrt2\) là số vô tỉ, nên không thuộc \(\mathbb Q\). Ba khẳng định còn lại đúng: 3 là số thực, \(1/2\) là số hữu tỉ và \(-5\) là số nguyên.</li>
        <li><strong>C.</strong> \(|-16|=16\) vì khoảng cách từ \(-16\) đến 0 là 16. Giá trị tuyệt đối không phải số nghịch đảo.</li>
        <li><strong>D.</strong> \(\sqrt{64}=8\) vì \(8^2=64\) và 8 không âm. Câu hỏi là căn bậc hai <em>số học</em>, nên không lấy thêm \(-8\).</li>
        <li><strong>A.</strong> Tỉ lệ thuận có dạng \(y=kx\); với \(k=-2\), ta được \(y=-2x\). Phương án D là một cách viết tương đương, nhưng để <em>biểu diễn \(y\) theo \(x\)</em> như đề hỏi thì chọn A: \(y\) đứng riêng ở vế trái.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>A.</strong> Hai góc kề bù có tổng \(180^\circ\). Vậy \(\angle xOy=180^\circ-80^\circ=100^\circ\).</li>
        <li><strong>B.</strong> Góc \(M_1\) và góc \(N_1\) đều ở trên đường ngang đi qua đỉnh và cùng phía đối với đường cắt. Chúng là hai góc đồng vị; vì \(a\parallel b\) nên \(N_1=M_1=70^\circ\).</li>
        <li><strong>D.</strong> Qua một điểm C <em>nằm ngoài</em> đường thẳng a, chỉ có một đường thẳng song song với a. Điều kiện C nằm ngoài a là một phần của tiên đề song song.</li>
        <li><strong>C.</strong> Tổng ba góc trong tam giác bằng \(180^\circ\). Vì thế \(\angle B=180^\circ-40^\circ-80^\circ=60^\circ\). Kiểm tra: \(40^\circ+60^\circ+80^\circ=180^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Làm tròn đến hàng phần trăm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hàng phần trăm là chữ số thứ hai sau dấu phẩy. Trong \(3{,}14159\ldots\), giữ đến chữ số 4 và xét chữ số ngay sau nó là 1.</p></div>
      <p>Vì \(1&lt;5\), giữ 4 rồi bỏ các chữ số tiếp theo. Vậy <strong>\(\pi\approx3{,}14\)</strong>. Kiểm tra: số gốc nằm dưới mốc giữa \(3{,}145\), nên gần \(3{,}14\) hơn \(3{,}15\).</p>
    </section>

    <section>
      <h3>Bài 2 · Đặt thừa số chung và giữ dấu trừ</h3>
      <h4>a) Ghép hai phần thập phân thành 1</h4>
      <p>\(5{,}4+4{,}6=(5+4)+(0{,}4+0{,}6)=9+1=\boxed{10}\).</p>
      <h4>b) Đặt cùng một thừa số âm ra ngoài</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai tích đều có \(-\frac2{11}\). Đặt nó ra ngoài và giữ phép <em>trừ</em> giữa \(\frac95\) và \(\frac45\).</p></div>
      \[-\frac2{11}\left(\frac95-\frac45\right)=-\frac2{11}\cdot1=-\frac2{11}.\]
      <p>Kiểm tra bằng cách nhân ra: \(-\frac{18}{55}-\left(-\frac8{55}\right)=-\frac{10}{55}=-\frac2{11}\).</p>
      <h4>c) Tách từng hạng tử trước khi cộng</h4>
      <ul>
        <li>Đổi \(0{,}4=\frac25\). Đổi cả số 2 thành \(\frac{10}{5}\) ở trong dấu giá trị tuyệt đối: \(\left|\frac35-2\right|=\left|-\frac75\right|=\frac75\).</li>
        <li>\(\sqrt{\frac{16}{25}}=\frac45\) và \(\left(-\frac12\right)^2=\frac14\), nên tích bằng \(\frac15\). Dấu trước tích là dấu trừ.</li>
        <li>Vì 2025 lẻ, \((-1)^{2025}=-1\). Đề có dấu trừ trước lũy thừa, nên hạng tử cuối là \(-(-1)=+1\).</li>
      </ul>
      \[\frac25+\frac75-\frac15+1=\frac85+1=\frac{13}{5}.\]
      <p class="note"><strong>Đối chiếu hướng dẫn chấm:</strong> Hướng dẫn ghi nhầm \(\frac35-2=-\frac25\), nên cho kết quả \(\frac85\). Thực ra \(0{,}6-2=-1{,}4\); kiểm tra cả biểu thức bằng số thập phân được \(0{,}4+1{,}4-0{,}2+1=2{,}6=\frac{13}{5}\).</p>
    </section>

    <section>
      <h3>Bài 3 · Cô lập x trước khi thử lại</h3>
      <h4>a) Cộng cùng một số vào hai vế</h4>
      <p>Cộng \(\frac12\) vào hai vế: \(x=-\frac34+\frac12=\frac{-3+2}{4}=-\frac14\). Thử lại: \(-\frac14-\frac12=-\frac34\).</p>
      <h4>b) Rút gọn 5 với 15 trước khi nhân</h4>
      <p>Từ \(\frac x5=\frac{16}{15}\), nhân cả hai vế với 5. Vì \(5/15=1/3\), đáp số là <strong>\(x=\frac{16}{3}\)</strong>.</p>
      <p class="note"><strong>Đối chiếu hướng dẫn chấm:</strong> Nếu nhân chéo thì \(15x=16\cdot5=80\), không phải 90. Thử lại: \(\left(\frac{16}{3}\right):5=\frac{16}{15}\); còn \(6:5=\frac{18}{15}\), nên 6 không phải nghiệm.</p>
      <h4>c) Tìm hai số có cùng giá trị tuyệt đối</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế phải bằng \(4\cdot1=4\). Vì giá trị tuyệt đối bị trừ khỏi \(\frac{11}{2}\), nó bằng \(\frac{11}{2}-4\), không phải \(4-\frac{11}{2}\).</p></div>
      \[\left|x+\frac32\right|=\frac{11}{2}-4=\frac32.\]
      <ul>
        <li>\(x+\frac32=\frac32\) cho \(x=0\).</li>
        <li>\(x+\frac32=-\frac32\) cho \(x=-3\).</li>
      </ul>
      <p><strong>Thử lại:</strong> Với cả hai nghiệm, vế trái bằng \(\frac{11}{2}-\frac32=4\).</p>
    </section>

    <section>
      <h3>Bài 4 · Chia tổng số sách theo tỉ lệ 13 : 17 : 22</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mỗi lớp nhận một số phần khác nhau, nhưng mọi phần đều bằng nhau. Cộng \(13+17+22\) để tìm tổng số phần, rồi chia 156 cho số đó.</p></div>
      <p>Gọi \(k\) là số quyển ứng với một phần. Số sách của 7A, 7B và 7C lần lượt là \(13k,17k,22k\). Vì \((13+17+22)k=156\) nên \(k=156:52=3\).</p>
      <p>Vậy 7A chuyển đổi <strong>39 quyển</strong>, 7B <strong>51 quyển</strong>, 7C <strong>66 quyển</strong>. Kiểm tra: \(39+51+66=156\); chia lần lượt cho 3 được \(13:17:22\).</p>
    </section>

    <section>
      <h3>Bài 5.1 · Thể tích bể cá</h3>
      <p>Phần tính bể cá (in số “3.” trong đề) dùng công thức thể tích hình hộp chữ nhật. Diện tích đáy là \(3\cdot1=3\ \text{m}^2\); nhân tiếp với chiều cao \(1{,}5\) m:</p>
      \[V=3\cdot1{,}5=4{,}5\ \text{m}^3.\]
      <p>Ba kích thước đều đo theo mét nên đơn vị thể tích là m³. Nếu đổi ra lít, \(4{,}5\ \text{m}^3=4500\) lít.</p>
    </section>

    <section>
      <h3>Bài 5.2 · Qua ba đường cắt để tìm tia phân giác</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 337 163" role="img" aria-label="a và b nằm ngang. Từ trái qua phải trên a là D, A, C, P. Cx hướng lên trái và nằm giữa CA và CE. Đường c qua B và A, đường d qua C và E">
          <path d="M21 53H318 M21 133H318 M69 26 118 160 M163 152 303 34" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M185.5 133 145 21" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <path d="M101 53A22 22 0 0 1 86.5 73.7 M86 133A22 22 0 0 1 100.5 112.3 M258.5 53A22 22 0 0 0 263.6 67.1" fill="none" stroke="#9b451c" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="25" y="47">b</text><text x="320" y="128">a</text><text x="55" y="28">c</text><text x="306" y="35">d</text>
            <text x="38" y="152">D</text><text x="103" y="151">A</text><text x="182" y="151">C</text><text x="305" y="151">P</text>
            <text x="76" y="46">B</text><text x="276" y="47">E</text><text x="134" y="18" fill="#096f70">x</text>
            <text x="104" y="70" fill="#9b451c">70°</text><text x="63" y="118" fill="#9b451c">70°</text><text x="228" y="72" fill="#9b451c">40°</text>
          </g>
          <g fill="#183541"><circle cx="79" cy="53" r="2.5"/><circle cx="108" cy="133" r="2.5"/><circle cx="43" cy="133" r="2.5"/><circle cx="185.5" cy="133" r="2.5"/><circle cx="280.5" cy="53" r="2.5"/><circle cx="309" cy="133" r="2.5"/></g>
        </svg>
        <figcaption>Hình hoàn chỉnh sau ý c. Khi vẽ, bố trí E đủ xa B về bên phải để C nằm bên phải A như hình. Điểm P được thêm để gọi tên tia CP hướng về phía chữ a.</figcaption>
      </figure>
      <h4>a) Chứng minh a và b song song</h4>
      <p><strong>Giả thiết:</strong> Đường c cắt a tại A, cắt b tại B; \(D\in a\), \(E\in b\) như hình; \(\angle ABE=\angle BAD=70^\circ\). <strong>Kết luận:</strong> \(a\parallel b\).</p>
      <p>Với đường c là đường cắt, góc ABE và góc BAD nằm trong dải giữa a và b, ở hai phía của c. Hai góc so le trong này bằng nhau, nên <strong>\(a\parallel b\)</strong>.</p>
      <h4>b) Đổi sang đường cắt CE</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong kí hiệu \(aCE\), chữ a chỉ hướng từ C sang phải trên đường a, tức tia CP. Góc cần tìm là góc PCE, không phải góc ECA.</p></div>
      <p>Qua E, vẽ tia EC về phía a sao cho \(\angle BEC=40^\circ\). Gọi C là giao điểm với a. Vì a và b song song, \(\angle PCE\) và \(\angle BEC\) là hai góc so le trong qua đường cắt CE. Vậy <strong>\(\angle PCE=40^\circ\)</strong>.</p>
      <h4>c) So sánh hai phần của góc ECA</h4>
      <p>Theo cách bố trí trên hình, CA và CP là hai tia đối nhau, nên \(\angle ECA=180^\circ-\angle PCE=140^\circ\). Chọn tia Cx hướng lên trái, song song với AB và nằm bên trong góc ECA.</p>
      <p>Đường a cắt hai đường song song AB và đường chứa Cx. Hai góc ACx và DAB đồng vị (đều ở trên a, về cùng phía đối với hai đường song song), nên \(\angle ACx=70^\circ\). Phần còn lại là \(\angle xCE=140^\circ-70^\circ=70^\circ\).</p>
      <p>Hai phần bằng nhau và Cx nằm trong góc, do đó <strong>Cx là tia phân giác của góc ECA</strong>. Dòng kết luận trong hướng dẫn chấm ghi nhầm DCA; D, C, A đều trên a nên đó không phải góc cần chia.</p>
    </section>

    <section>
      <h3>Bài 6 · Dùng thời gian còn cháy để lập tỉ lệ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Sau 2 giờ, hai nến có cùng chiều cao <em>còn lại</em>, không phải cùng chiều cao đã cháy. Mỗi nến thấp đi đều, nên phần còn lại bằng thời gian còn cháy chia cho tổng thời gian cháy.</p></div>
      <p>Gọi \(x,y&gt;0\) là chiều cao ban đầu (cm) của hai nến. Nến thứ nhất sau 2 giờ còn \(\frac{4-2}{4}x=\frac x2\); nến thứ hai còn \(\frac{6-2}{6}y=\frac{2y}{3}\).</p>
      <p>Cho hai chiều cao này bằng nhau: \(\frac x2=\frac{2y}{3}\), nên \(3x=4y\), tức \(x:y=4:3\). Với tổng 56 cm, mỗi phần là \(56:(4+3)=8\) cm.</p>
      <p>Nến thứ nhất cao <strong>32 cm</strong>, nến thứ hai <strong>24 cm</strong>. Thử lại: \(32+24=56\), và sau 2 giờ cả hai còn \(32/2=24\cdot2/3=16\) cm. Số 63 trong dòng diễn giải của hướng dẫn chấm là lỗi chép; đề và phép tính đều dùng 56 cm.</p>
      <figure class="exam-diagram">
        <svg viewBox="0 0 345 114" role="img" aria-label="Nến thứ nhất ban đầu cao 32 cm, nến thứ hai 24 cm; sau 2 giờ cả hai cao 16 cm">
          <path d="M86 25H310 M86 63H254" fill="none" stroke="#e1e7e9" stroke-width="19"/>
          <path d="M86 25H198 M86 63H198" fill="none" stroke="#096f70" stroke-width="19"/>
          <path d="M198 12V78" fill="none" stroke="#334d5b" stroke-dasharray="3 4"/>
          <g fill="#183541" font-size="14">
            <text x="14" y="30">Nến 1</text><text x="14" y="68">Nến 2</text>
            <text x="314" y="30">32</text><text x="259" y="68">24</text>
            <text x="120" y="30" fill="#fff">16 cm</text><text x="120" y="68" fill="#fff">16 cm</text>
            <text x="86" y="100" fill="#096f70">Phần còn lại sau 2 giờ</text>
          </g>
        </svg>
        <figcaption>Chiều dài cả thanh biểu thị chiều cao ban đầu (cm). Hai đoạn màu đậm bằng nhau vì chúng biểu thị chiều cao còn lại.</figcaption>
      </figure>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(\left|\frac25-2\right|-(-1)^7\).</li>
        <li>Tìm \(x\) biết \(\frac x7=\frac{18}{21}\).</li>
        <li>Hai nến cháy hết trong 6 giờ và 8 giờ, cao bằng nhau sau 4 giờ. Tổng chiều cao ban đầu là 50 cm. Hỏi mỗi nến cao bao nhiêu?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Giá trị tuyệt đối là \(\frac85\); lũy thừa bằng \(-1\). Kết quả là \(\frac85-(-1)=\frac{13}{5}\).</li>
          <li>Nhân hai vế với 7: \(x=\frac{18\cdot7}{21}=6\). Thử lại: \(6/7=18/21\).</li>
          <li>Sau 4 giờ hai nến còn \(x/3\) và \(y/2\), nên \(2x=3y\), tức \(x:y=3:2\). Một phần là 10 cm; hai nến cao 30 cm và 20 cm. Kiểm tra: sau 4 giờ cả hai còn 10 cm.</li>
        </ol>
      </details>
    </section>
  `;
}
