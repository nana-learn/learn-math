// Đề cuối kỳ I THCS Giang Biên, Toán 7, Đề 1. Đề ở trang 12–13, đáp án từ trang 14.
function g7GiangBien1Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Giang Biên · Đề 1</h2>
    <p>Hãy làm đề trước. Khi chữa, đọc khung <strong>Bắt đầu từ đâu?</strong>, tự viết dòng tiếp theo rồi đối chiếu. Các lưu ý ở Bài 4 và Bài 5.1 giải thích hai chỗ sai trong hướng dẫn chấm gốc.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>B.</strong> \(\mathbb R\) là tập hợp số thực, gồm cả số hữu tỉ và số vô tỉ. \(\mathbb Q\), \(\mathbb Z\) và \(\mathbb N\) lần lượt chỉ các tập số hữu tỉ, số nguyên và số tự nhiên.</li>
        <li><strong>A.</strong> \(\left|-\frac35\right|=\frac35\) vì giá trị tuyệt đối là khoảng cách từ số đó đến 0. Chỉ bỏ dấu âm, không đảo tử và mẫu.</li>
        <li><strong>B.</strong> \(\sqrt{81}=9\) vì \(9^2=81\) và 9 không âm. \(-9\) cũng có bình phương là 81, nhưng không phải căn bậc hai <em>số học</em>.</li>
        <li><strong>A.</strong> “\(y\) tỉ lệ thuận với \(x\) theo hệ số 2” nghĩa là \(y=2x\). Phương án D viết \(x=\frac12y\), tương đương về đại số, nhưng đề hỏi biểu diễn <em>\(y\) theo \(x\)</em>, nên chọn A, dạng có \(y\) đứng riêng ở vế trái.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>B.</strong> Hai góc \(mAn\) và \(nAt\) chung tia An, còn Am và At đối nhau. Hai góc kề bù nên \(\angle mAn=180^\circ-120^\circ=60^\circ\).</li>
        <li><strong>D.</strong> Góc \(60^\circ\) ở A và góc \(B_1\) đều nằm trên đường ngang đi qua đỉnh, về cùng phía của đường cắt c. Chúng là hai góc đồng vị, nên \(B_1=60^\circ\) vì \(a\parallel b\).</li>
        <li><strong>B.</strong> Hai góc đối đỉnh thì bằng nhau. Chúng chỉ bù nhau trong trường hợp đặc biệt khi mỗi góc đo \(90^\circ\).</li>
        <li><strong>B.</strong> Tổng ba góc trong tam giác là \(180^\circ\). Vậy \(\angle C=180^\circ-60^\circ-80^\circ=40^\circ\). Cộng lại: \(60^\circ+80^\circ+40^\circ=180^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Nhìn chữ số ngay sau hàng phần mười</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong \(2{,}718281828\ldots\), chữ số cần giữ là 7 ở hàng phần mười. Xét chữ số 1 ở hàng phần trăm để biết có tăng 7 lên hay không.</p></div>
      <p>Vì \(1&lt;5\), giữ nguyên 7 rồi bỏ các chữ số sau đó. Kết quả là <strong>\(e\approx2{,}7\)</strong>. Tự kiểm tra: số gốc nhỏ hơn mốc giữa \(2{,}75\), nên gần \(2{,}7\) hơn \(2{,}8\).</p>
    </section>

    <section>
      <h3>Bài 2 · Chọn cách nhóm để tính gọn</h3>
      <h4>a) Ghép phần nguyên và phần thập phân</h4>
      <p>\(2{,}3=2+0{,}3\), \(2{,}7=2+0{,}7\). Cộng phần nguyên được 4; \(0{,}3+0{,}7=1\). Vậy <strong>\(2{,}3+2{,}7=5\)</strong>.</p>
      <h4>b) Đặt thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai tích đều có \(\frac57\). Đặt nó ra ngoài rồi cộng hai phân số cùng mẫu 11. Như vậy không phải quy đồng các tích.</p></div>
      \[\frac57\left(-\frac2{11}-\frac9{11}\right)=\frac57\cdot(-1)=-\frac57.\]
      <p>Tự kiểm tra: cả hai tích ban đầu đều âm, nên tổng phải âm.</p>
      <h4>c) Tính căn, giá trị tuyệt đối và lũy thừa trước</h4>
      <ul>
        <li>\(\sqrt{\frac4{25}}=\frac25\), vì \(\frac25\) không âm và bình phương bằng \(\frac4{25}\).</li>
        <li>\(2-\frac{12}{5}=\frac{10-12}{5}=-\frac25\), nên \(\left|2-\frac{12}{5}\right|=\frac25\).</li>
        <li>\(\left(-\frac13\right)^2=\frac19\), nên \(\frac95\cdot\frac19=\frac15\). Hạng tử này mang dấu trừ trong biểu thức gốc, còn \(0{,}2=\frac15\) mang dấu cộng.</li>
      </ul>
      \[\frac25+\frac25-\frac15+\frac15=\frac45.\]
      <p>Hai hạng tử cuối triệt tiêu; chỉ còn cộng hai phân số \(\frac25\).</p>
    </section>

    <section>
      <h3>Bài 3 · Cô lập biểu thức chứa x</h3>
      <h4>a) Trừ cùng một số ở hai vế</h4>
      <p>Trừ \(\frac12\) ở cả hai vế: <strong>\(x=\frac34-\frac12=\frac{3-2}{4}=\frac14\)</strong>. Thử lại: \(\frac14+\frac12=\frac34\).</p>
      <h4>b) Rút gọn vế phải rồi nhân</h4>
      <p>\(\frac{12}{3}=4\), nên \(\frac x7=4\). Nhân hai vế với 7, được <strong>\(x=28\)</strong>. Thử lại: \(28:7=4=12:3\).</p>
      <h4>c) Đưa giá trị tuyệt đối về một vế</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\sqrt9\cdot2024^0=3\cdot1=3\). Vì giá trị tuyệt đối đang bị trừ khỏi \(\frac{15}{2}\), hãy lấy \(\frac{15}{2}\) trừ 3 để tìm giá trị của nó.</p></div>
      \[\left|x+\frac12\right|=\frac{15}{2}-3=\frac92.\]
      <ul>
        <li>Nếu \(x+\frac12=\frac92\), thì \(x=\frac92-\frac12=4\).</li>
        <li>Nếu \(x+\frac12=-\frac92\), thì \(x=-\frac92-\frac12=-5\).</li>
      </ul>
      <p><strong>Tự kiểm tra:</strong> Hai nghiệm đều cho giá trị tuyệt đối \(\frac92\), nên vế trái bằng \(\frac{15-9}{2}=3\), đúng bằng vế phải.</p>
    </section>

    <section>
      <h3>Bài 4 · Chia 40 tấn theo tỉ lệ 2 : 5 : 3</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tỉ lệ cho biết số phần của từng vật liệu. Tổng 40 tấn ứng với \(2+5+3=10\) phần bằng nhau; hãy tìm khối lượng của một phần trước.</p></div>
      <p>Gọi \(k&gt;0\) là số tấn ứng với một phần. Xi măng, cát, đá lần lượt có khối lượng \(2k,5k,3k\). Ta có \((2+5+3)k=40\), nên \(k=4\) tấn.</p>
      <p>Vậy cần <strong>8 tấn xi măng, 20 tấn cát và 12 tấn đá</strong>. Kiểm tra cả hai dữ kiện: \(8+20+12=40\) và \(8:20:12=2:5:3\).</p>
      <p class="note"><strong>Đối chiếu hướng dẫn chấm:</strong> Từ tỉ số chung bằng 4, khối lượng đá là \(3\cdot4=12\) tấn, không phải 9 tấn như bản gốc. Nếu dùng 9 thì tổng chỉ được 37 tấn.</p>
    </section>

    <section>
      <h3>Bài 5.1 · Tính thể tích và kiểm tra đơn vị</h3>
      <p>Thể tích hình hộp chữ nhật bằng diện tích đáy nhân chiều cao. Cả ba kích thước đều tính theo mét, nên kết quả trực tiếp là mét khối:</p>
      \[V=(2\cdot1{,}2)\cdot1=2{,}4\ \text{m}^3.\]
      <p class="note"><strong>Đối chiếu hướng dẫn chấm:</strong> Phép nhân cho đúng số \(2{,}4\) nhưng hướng dẫn chấm ghi nhầm “lít”. Vì \(1\ \text{m}^3=1000\) lít, thể tích bể là <strong>2,4 m³</strong>, tức <strong>2 400 lít</strong>.</p>
    </section>

    <section>
      <h3>Bài 5.2 · Chọn đúng đường cắt ở mỗi bước</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 328 182" role="img" aria-label="Hai đường ngang a và b; E, A, B thẳng hàng trên c. P, C, A theo thứ tự từ trái sang phải. Cx nằm giữa CA và CD và song song AB">
          <path d="M19 51H295 M22 136H308 M143 25 291 149 M73 23 99 168" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M78 51 204 156.7" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <path d="M152 51A22 22 0 0 1 157 37 M253 136A22 22 0 0 1 258 122 M89 115A21 21 0 0 1 114 136" fill="none" stroke="#9b451c" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="20" y="43">a</text><text x="22" y="153">b</text><text x="297" y="158">c</text><text x="102" y="168">d</text>
            <text x="35" y="68">P</text><text x="65" y="68">C</text><text x="177" y="44">A</text><text x="137" y="21">E</text><text x="80" y="154">D</text><text x="270" y="155">B</text>
            <text x="124" y="46" fill="#9b451c">40°</text><text x="223" y="129" fill="#9b451c">40°</text><text x="113" y="116" fill="#9b451c">100°</text><text x="208" y="161" fill="#096f70">x</text>
          </g>
          <g fill="#183541"><circle cx="42" cy="51" r="2.5"/><circle cx="78" cy="51" r="2.5"/><circle cx="174" cy="51" r="2.5"/><circle cx="143" cy="25" r="2.5"/><circle cx="93" cy="136" r="2.5"/><circle cx="275.5" cy="136" r="2.5"/></g>
        </svg>
        <figcaption>Hình hoàn chỉnh sau ý c, theo cách bố trí của hướng dẫn chấm. Điểm P được thêm trên a, bên trái C và A, để gọi tên các góc dùng tia hướng về phía chữ a.</figcaption>
      </figure>
      <h4>a) Viết giả thiết, kết luận rồi dùng góc đồng vị</h4>
      <p><strong>Giả thiết:</strong> Đường c cắt a tại A và b tại B; E, A, B thẳng hàng theo thứ tự đó, D thuộc b; \(\angle EAP=\angle ABD=40^\circ\) theo hình vẽ. <strong>Kết luận:</strong> \(a\parallel b\).</p>
      <p>Đường c là đường cắt. Hai góc EAP và ABD nằm ở cùng vị trí tương ứng tại A và B: cùng ở phía trên đường ngang và cùng phía đối với c. Hai góc đồng vị bằng nhau nên <strong>\(a\parallel b\)</strong>.</p>
      <h4>b) Đổi sang đường cắt CD</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chữ a trong \(aCD\) chỉ tia từ C hướng về phía chữ a trên hình, tức CP. Tìm góc tạo bởi CD với b để so sánh với góc PCD.</p></div>
      <p>Qua D vẽ tia DC tạo với DB góc \(100^\circ\) về phía đường a; giao điểm với a là C. Khi CD cắt hai đường song song a và b, góc PCD và góc CDB là hai góc so le trong, nên <strong>\(\angle PCD=100^\circ\)</strong>.</p>
      <h4>c) Kiểm tra tia nằm trong góc và chia góc thành hai phần bằng nhau</h4>
      <p>Chọn tia Cx hướng xuống bên phải như hình, song song với AB và nằm trong góc DCA. Dùng a làm đường cắt hai đường song song AB và đường chứa Cx: \(\angle ACx=\angle EAC=40^\circ\) (so le trong). Góc EAC chính là góc EAP vì AC và AP cùng hướng.</p>
      <p>Hai tia CP và CA đối nhau nên góc PCD và góc DCA kề bù. Suy ra \(\angle DCA=180^\circ-100^\circ=80^\circ\).</p>
      <p>Vì Cx nằm trong góc DCA, \(\angle DCx=80^\circ-40^\circ=40^\circ=\angle xCA\). Vậy <strong>Cx là tia phân giác của góc DCA</strong>. Nếu vẽ tia theo chiều ngược lại, nó vẫn nằm trên đường song song với AB nhưng không nằm trong góc cần chia.</p>
    </section>

    <section>
      <h3>Bài 6 · So sánh chiều cao còn lại sau 3 giờ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai ngọn nến không nhất thiết thấp đi cùng số xăng-ti-mét mỗi giờ. Mỗi ngọn mất đi một <em>phần</em> chiều cao ban đầu: sau 3 giờ, nến thứ nhất còn \((6-3)/6\), nến thứ hai còn \((8-3)/8\).</p></div>
      <p>Gọi \(x,y&gt;0\) là chiều cao ban đầu của nến thứ nhất và thứ hai. Đề in thiếu đơn vị ở số 63; ta dùng cm theo hướng dẫn chấm. Do mỗi nến thấp đi đều, sau 3 giờ nến thứ nhất còn \(x/2\), nến thứ hai còn \(5y/8\).</p>
      <p>Hai chiều cao lúc đó bằng nhau, nên \(\frac x2=\frac{5y}{8}\), tức \(4x=5y\). Vậy \(x:y=5:4\) (không phải \(4:5\)). Tổng \(x+y=63\) ứng với 9 phần, mỗi phần \(63:9=7\) cm.</p>
      <p>Chiều cao ban đầu: nến thứ nhất <strong>35 cm</strong>; nến thứ hai <strong>28 cm</strong>. Kiểm tra: \(35+28=63\), và sau 3 giờ cả hai còn \(35/2=28\cdot5/8=17{,}5\) cm.</p>
      <figure class="exam-diagram">
        <svg viewBox="0 0 354 115" role="img" aria-label="Nến thứ nhất ban đầu 35 cm, nến thứ hai 28 cm; cả hai còn lại 17,5 cm sau 3 giờ">
          <path d="M106 24H316 M106 62H274" fill="none" stroke="#e1e7e9" stroke-width="19"/>
          <path d="M106 24H211 M106 62H211" fill="none" stroke="#096f70" stroke-width="19"/>
          <path d="M211 12V77" fill="none" stroke="#334d5b" stroke-dasharray="3 4"/>
          <g font-size="14" fill="#183541">
            <text x="14" y="29">Nến 1</text><text x="14" y="67">Nến 2</text><text x="232" y="29">35 cm ban đầu</text><text x="223" y="67">28 cm ban đầu</text>
            <text x="131" y="29" fill="#fff">17,5 cm</text><text x="131" y="67" fill="#fff">17,5 cm</text>
            <text x="106" y="100" fill="#096f70">Phần còn lại sau 3 giờ</text>
          </g>
        </svg>
        <figcaption>Hai đoạn màu đậm bằng nhau vì biểu thị chiều cao còn lại, không phải lượng nến đã cháy.</figcaption>
      </figure>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm \(x\) biết \(5-\left|x-\frac12\right|=2\).</li>
        <li>Một bể hình hộp dài \(1{,}5\) m, rộng \(0{,}8\) m và cao \(0{,}5\) m. Tính thể tích theo mét khối và theo lít.</li>
        <li>Hai nến vẫn cháy hết trong 6 giờ và 8 giờ, nhưng bằng chiều cao sau 2 giờ. Nếu tổng chiều cao ban đầu là 51 cm thì mỗi ngọn cao bao nhiêu?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(\left|x-\frac12\right|=3\), nên \(x=\frac12+3=\frac72\) hoặc \(x=\frac12-3=-\frac52\).</li>
          <li>\(1{,}5\cdot0{,}8\cdot0{,}5=0{,}6\ \text{m}^3\), tức 600 lít.</li>
          <li>Sau 2 giờ còn \(2x/3\) và \(3y/4\). Cho bằng nhau được \(8x=9y\), nên \(x:y=9:8\). Một phần bằng \(51:17=3\) cm; hai ngọn cao 27 và 24 cm. Kiểm tra: sau 2 giờ cả hai còn 18 cm.</li>
        </ol>
      </details>
    </section>
  `;
}
