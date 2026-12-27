// Đề cuối kỳ I THCS Lý Sơn, Toán 7, mã T701. Chữa theo hai trang đề gốc.
function g7LySonWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lý Sơn · Mã T701</h2>
    <p>Hãy tự làm đề trước. Khi chữa, đọc khung <strong>Bắt đầu từ đâu?</strong>, thử viết bước tiếp theo rồi đối chiếu. PDF gốc chỉ có đề thi, không kèm hướng dẫn chấm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>B.</strong> Số thực kí hiệu là \(\mathbb R\), gồm số hữu tỉ và số vô tỉ. \(\mathbb Q\) chỉ là tập hợp số hữu tỉ; \(\mathbb Z\) là tập hợp số nguyên.</li>
        <li><strong>B.</strong> \(\frac{2025}{-2026}=-\frac{2025}{2026}\), nên số đối là \(\frac{2025}{2026}\). Số đối cộng với số ban đầu bằng 0; không đảo tử và mẫu như khi tìm số nghịch đảo.</li>
        <li><strong>D.</strong> Có ba chữ số sau dấu phẩy nên \(0{,}016=\frac{16}{1000}=\frac{2}{125}\) (chia cả tử và mẫu cho 8).</li>
        <li><strong>C.</strong> \(\sqrt{36}=6\) vì \(6^2=36\) và \(6\) không âm. \((-6)^2\) cũng bằng 36, nhưng \(-6\) không phải căn bậc hai <em>số học</em>.</li>
      </ol>
    </section>

    <section>
      <h3>Đúng sai · Câu 5–8</h3>
      <ol start="5">
        <li><strong>Đ.</strong> Chia hai vế của \(2a=11b\) cho \(22\) được \(\frac{a}{11}=\frac b2\). Kiểm tra ngược bằng tích chéo: \(a\cdot2=11\cdot b\).</li>
        <li><strong>S.</strong> Hai góc bù nhau có tổng \(180^\circ\). Tổng \(90^\circ\) là hai góc phụ nhau.</li>
        <li><strong>Đ.</strong> Đáy là hình vuông diện tích \(a^2\) cm², chiều cao là \(a\) cm. Thể tích là \(a^2\cdot a=a^3\) cm³.</li>
        <li><strong>S.</strong> Hai cạnh của góc BOA là OB và OA. Tia OA là một cạnh nên không thể là tia nằm bên trong và chia đôi góc BOA. Hình đặt OA <em>bên trong góc BOC</em>, không phải góc BOA.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1.1 · Nhận diện số vô tỉ rồi làm tròn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Số vô tỉ có dạng thập phân vô hạn <em>không tuần hoàn</em>. Hãy loại các số viết được dưới dạng phân số, rồi mới làm tròn.</p></div>
      <p><strong>Loại các số hữu tỉ.</strong> \(-12{,}(3)\) và \(0{,}12(31)\) có chu kì ghi trong ngoặc. \(\frac25\), \(-2\) và \(-\sqrt{36}=-6\) cũng là số hữu tỉ. \(\sqrt7\) là số vô tỉ vì 7 không phải số chính phương.</p>
      <p><strong>Làm tròn đến hàng đơn vị.</strong> Làm tròn đến hàng này cho sai số không quá \(0{,}5\). Ta có \(\sqrt7\approx2{,}646\), nên làm tròn được <strong>3</strong>. Có thể kiểm tra không cần máy: \(2{,}5^2=6{,}25&lt;7&lt;9=3^2\), nên \(\sqrt7\) nằm giữa \(2{,}5\) và 3.</p>
      <p class="note"><strong>Lưu ý về đề gốc:</strong> \(1{,}256789\ldots\) chưa cho biết các chữ số sau dấu ba chấm. Chẳng hạn, nếu cụm 256789 lặp lại mãi thì số đó hữu tỉ. Nếu đề muốn chỉ một số thập phân vô hạn không tuần hoàn, thì đây cũng là số vô tỉ và làm tròn được <strong>1</strong>, vì nó nằm giữa 1 và \(1{,}5\).</p>
    </section>

    <section>
      <h3>Bài 1.2 · Sắp xếp số âm trước, số dương sau</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chia dãy theo dấu. Với hai số âm, số có giá trị tuyệt đối lớn hơn nằm xa 0 hơn về bên trái.</p></div>
      <p>Vì \(2{,}73&gt;2{,}15\) nên \(-2{,}73&lt;-2{,}15\). Phân số \(\frac23\) nằm giữa 0 và 1, nên nhỏ hơn hai số có phần nguyên là 5. Giữa \(5{,}26\) và \(5{,}62\), so sánh chữ số hàng phần mười: \(2&lt;6\).</p>
      \[-2{,}73 &lt; -2{,}15 &lt; \frac23 &lt; 5{,}26 &lt; 5{,}62.\]
    </section>

    <section>
      <h3>Bài 2 · Thực hiện phép tính</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết số thập phân thành phân số khi cần cộng. Nếu có ngoặc, tính trong ngoặc trước; tính lũy thừa, căn và giá trị tuyệt đối trước khi ghép các kết quả.</p></div>
      <h4>a) Đưa về cùng mẫu</h4>
      \[\begin{aligned}0{,}25+\frac14&=\frac{25}{100}+\frac14\\&=\frac14+\frac14=\frac12.\end{aligned}\]
      <h4>b) Tìm hai căn bậc hai số học</h4>
      <p>\(\sqrt{36}=6\) và \(\sqrt{\frac14}=\frac12\), vì \(\frac12\) không âm và bình phương của nó bằng \(\frac14\).</p>
      \[6-3\cdot\frac12+\frac32=6-\frac32+\frac32=6.\]
      <h4>c) Tính trong ngoặc vuông trước</h4>
      <p>\(\left(-\frac13\right)^2=\frac19\) và \(\sqrt{25}=5\). Chia cho \(\frac19\) là nhân với 9:</p>
      \[\frac{15}{9}:\frac19-5=\frac{15}{9}\cdot9-5=10.\]
      <p>Thay kết quả vào biểu thức. Nhớ \(\left|-\frac12\right|=\frac12\) nhưng trước dấu giá trị tuyệt đối vẫn có dấu trừ.</p>
      \[\frac23\cdot10-\frac12=\frac{40-3}{6}=\frac{37}{6}.\]
    </section>

    <section>
      <h3>Bài 3 · Tìm x</h3>
      <h4>a) Cộng cùng một số vào hai vế</h4>
      <p>Muốn giữ lại \(x\), cộng \(\frac12\) vào cả hai vế:</p>
      \[x=\frac56+\frac12=\frac56+\frac36=\frac43.\]
      <p>Thử lại: \(\frac43-\frac12=\frac{8-3}{6}=\frac56\).</p>
      <h4>b) Đặt điều kiện rồi nhân chéo</h4>
      <p>Vì \(x\) ở mẫu nên \(x\ne0\). Từ \(\frac{0{,}16}{x}=\frac{0{,}32}{8}\) suy ra \(0{,}32x=0{,}16\cdot8\). Vì \(0{,}32=2\cdot0{,}16\), chia hai vế cho \(0{,}16\) được \(2x=8\), tức <strong>\(x=4\)</strong>.</p>
      <p>Thử lại: cả \(0{,}16:4\) lẫn \(0{,}32:8\) đều bằng \(0{,}04\).</p>
      <h4>c) Cô lập giá trị tuyệt đối rồi xét hai trường hợp</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đưa phương trình về \(|A|=k\). Khi \(k&gt;0\), cả \(k\) và \(-k\) đều cách 0 một khoảng \(k\).</p></div>
      \[\left|x-\frac13\right|=\frac23+\frac12=\frac76.\]
      <ul>
        <li>Nếu \(x-\frac13=\frac76\), thì \(x=\frac76+\frac26=\frac32\).</li>
        <li>Nếu \(x-\frac13=-\frac76\), thì \(x=-\frac76+\frac26=-\frac56\).</li>
      </ul>
      <p>Thử lại: cả hai nghiệm đều cho giá trị tuyệt đối bằng \(\frac76\); trừ \(\frac12\) còn \(\frac23\).</p>
    </section>

    <section>
      <h3>Bài 4 · Tìm giá trị của một phần tỉ lệ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ba lớp góp theo tỉ lệ \(3:4:5\), tức lần lượt góp 3, 4 và 5 phần <em>bằng nhau</em>. Vì đề cho tổng, hãy cộng số phần trước.</p></div>
      <p>Gọi \(k\) là số quyển sách ứng với một phần (\(k&gt;0\)). Ba lớp 7A, 7B, 7C góp lần lượt \(3k,4k,5k\) quyển.</p>
      \[\begin{aligned}3k+4k+5k&=132,\\12k&=132,\\ k&=132:12=11.\end{aligned}\]
      <p>Vậy 7A góp <strong>33 quyển</strong>, 7B góp <strong>44 quyển</strong>, 7C góp <strong>55 quyển</strong>. Kiểm tra: \(33+44+55=132\); chia từng số cho 11 được đúng thứ tự \(3:4:5\).</p>
    </section>

    <section>
      <h3>Bài 5.1 · Phân biệt hai đường cao</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 300 225" role="img" aria-label="Lăng trụ với AC và BH nằm trong đáy ABC; AA phẩy nối hai đáy">
          <path d="M100 109 163 15 232 43 100 109 M163 15V103 M232 43V131 M100 197 163 103 M100 197 232 131" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M163 103 232 131" fill="none" stroke="#334d5b" stroke-dasharray="5 4"/>
          <path d="M100 109 232 43 M163 15 188 65" fill="none" stroke="#096f70" stroke-width="3"/>
          <path d="M100 109V197" fill="none" stroke="#9b451c" stroke-width="3"/>
          <path d="M180 69 176 61 184 57" fill="none" stroke="#096f70" stroke-width="1.5"/>
          <g font-size="14" fill="#183541">
            <text x="86" y="110">A</text><text x="151" y="14">B</text><text x="238" y="44">C</text><text x="194" y="79">H</text>
            <text x="91" y="216">A′</text><text x="147" y="116">B′</text><text x="238" y="138">C′</text>
            <text x="192" y="39" fill="#096f70">2 cm</text><text x="147" y="97" fill="#096f70">4 cm</text><text x="50" y="156" fill="#9b451c">10 cm</text>
          </g>
        </svg>
        <figcaption>Hình minh họa không theo tỉ lệ. BH vuông góc với AC trong đáy; AA′ là chiều cao của lăng trụ đứng.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tính diện tích tam giác ABC bằng cặp cạnh đáy–đường cao \(AC, BH\). Sau đó mới nhân với khoảng cách giữa hai đáy \(AA'\).</p></div>
      \[S_{ABC}=\frac{4\cdot2}{2}=4\ \text{cm}^2.\]
      \[V=S_{ABC}\cdot AA'=4\cdot10=40\ \text{cm}^3.\]
      <p><strong>Kiểm tra đơn vị:</strong> cm² nhân cm ra cm³. Không dùng BH = 2 cm làm chiều cao của cả khối.</p>
      <p class="note"><strong>Lưu ý về đề gốc:</strong> Đề ghi “lăng trụ tam giác đều”, nhưng nếu ABC thật sự đều thì đường cao BH đi qua trung điểm H của AC, nên \(AH=2\) cm. Nếu \(BH=2\) cm như đề cho, tam giác BHA lại vuông cân và góc BAH bằng \(45^\circ\), không phải \(60^\circ\). Vì vậy không có lăng trụ đều thỏa đồng thời các số đo. <strong>40 cm³</strong> là kết quả khi hiểu đề muốn tính thể tích lăng trụ <em>đứng</em> có đáy tam giác với các kích thước đã cho.</p>
    </section>

    <section>
      <h3>Bài 5.2 · Đọc góc so le trong và chứng minh song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 324 185" role="img" aria-label="Đường x vuông góc với a và b tại M và N; đường y cắt a tại I và cắt b tại K">
          <path d="M20 55H306 M20 130H306 M55 12V173 M130 14 238 177" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M55 43H67V55 M55 118H67V130" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <g fill="#183541" font-size="14">
            <text x="40" y="24">x</text><text x="145" y="24">y</text><text x="288" y="47">a</text><text x="288" y="122">b</text>
            <text x="34" y="72">M</text><text x="34" y="147">N</text>
            <text x="132" y="47">I₄</text><text x="171" y="47">I₃</text><text x="182" y="72" fill="#096f70">I₂</text><text x="134" y="73" fill="#9b451c">I₁</text>
            <text x="181" y="120" fill="#096f70">K₄</text><text x="222" y="120" fill="#9b451c">K₃</text><text x="231" y="148">K₂</text><text x="181" y="148">K₁</text>
          </g>
          <g fill="#183541"><circle cx="55" cy="55" r="3"/><circle cx="55" cy="130" r="3"/><circle cx="157" cy="55" r="3"/><circle cx="207" cy="130" r="3"/></g>
        </svg>
        <figcaption>Chọn các góc nằm giữa a và b; mỗi cặp so le trong gồm hai góc ở hai phía của đường cắt y.</figcaption>
      </figure>
      <h4>a) Tìm hai cặp góc</h4>
      <p>Góc nằm trong dải giữa a và b là \(I_1,I_2\) ở dưới a và \(K_3,K_4\) ở trên b. Ghép hai góc ở hai bên đường cắt y: <strong>\(I_1\) với \(K_3\)</strong>, và <strong>\(I_2\) với \(K_4\)</strong>. Việc nhận ra vị trí so le trong chưa đòi hỏi chứng minh song song.</p>
      <h4>b) Dùng hai dấu vuông</h4>
      <p>Hình cho \(a\perp x\) tại M và \(b\perp x\) tại N. Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song, nên <strong>\(a\parallel b\)</strong>.</p>
      <h4>c) Đi từ góc đã biết đến góc cần tìm</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(K_4\) không so le trong với \(I_1\). Trước hết chuyển \(K_4\) lên góc \(I_2\), rồi dùng cặp góc kề bù ngay tại I.</p></div>
      <p>Vì \(a\parallel b\), hai góc so le trong \(I_2\) và \(K_4\) bằng nhau, nên \(I_2=30^\circ\). Hai góc \(I_1,I_2\) kề bù do hai cạnh không chung là hai tia đối nhau trên a.</p>
      \[I_1=180^\circ-30^\circ=150^\circ.\]
      <p><strong>Kiểm tra bằng đường khác:</strong> \(K_3=180^\circ-K_4=150^\circ\), rồi \(I_1=K_3\) vì so le trong.</p>
    </section>

    <section>
      <h3>Bài 6 · Dùng cùng một hệ số tỉ lệ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề cho cả hiệu và tổng. Viết chúng bằng cùng một hệ số; cộng hai biểu thức để tìm \(x\), trừ để tìm \(y\).</p></div>
      <p>Đặt \(x-y=k\), \(x+y=9k\), \(xy=30k\). Vì \(x,y\ne0\) nên \(xy\ne0\), do đó \(k\ne0\).</p>
      <p>Cộng hai đẳng thức đầu: \(2x=10k\), nên \(x=5k\). Lấy tổng trừ hiệu: \(2y=8k\), nên \(y=4k\).</p>
      <p>Tính tích theo hai cách: \(xy=(5k)(4k)=20k^2\) và \(xy=30k\). Chia \(20k^2=30k\) cho \(20k\) (được phép vì \(k\ne0\)), ta được \(k=\frac32\).</p>
      \[xy=30\cdot\frac32=45.\]
      <p><strong>Thử lại:</strong> \(x=\frac{15}{2}\) và \(y=6\). Hiệu, tổng và tích lần lượt là \(\frac32,\frac{27}{2},45\). Chia cả ba cho \(\frac32\) được \(1:9:30\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm \(x\) biết \(\left|x-\frac14\right|-\frac12=\frac14\).</li>
        <li>Ba lớp góp 154 quyển sách theo tỉ lệ \(2:5:7\). Mỗi lớp góp bao nhiêu?</li>
        <li>Giữ nguyên hình Bài 5.2, thay \(K_4=42^\circ\). Tính \(I_2\) và \(I_1\).</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Giá trị tuyệt đối bằng \(\frac34\). Từ \(x-\frac14=\pm\frac34\), được \(x=1\) hoặc \(x=-\frac12\).</li>
          <li>Một phần là \(154:(2+5+7)=11\) quyển. Ba lớp lần lượt góp 22, 55 và 77 quyển.</li>
          <li>\(I_2=K_4=42^\circ\) (so le trong), \(I_1=180^\circ-42^\circ=138^\circ\) (kề bù với \(I_2\)).</li>
        </ol>
      </details>
    </section>
  `;
}
