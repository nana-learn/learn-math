// THCS Lam Sơn (Lâm Đồng) · Giữa kỳ I Toán 8 · Mã 826 và 827.
function g8LamSonRhombus(second) {
  const [top, right, bottom, left, center] = second ? ["K", "H", "G", "I", "O"] : ["A", "B", "C", "D", "I"];
  const bisector = second ? "M38 85H158" : "M98 22V148";
  return String.raw`
    <figure class="exam-diagram">
      <svg viewBox="0 0 196 173" role="img" aria-label="Tứ giác có hai đường chéo ${top}${bottom} và ${left}${right} vuông góc tại ${center}; mỗi đường chia đường kia thành hai phần bằng nhau.">
        <path d="M98 22 158 85 98 148 38 85Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.8"/>
        <path d="M98 22V148 M38 85H158" fill="none" stroke="#334d5b" stroke-width="1.3"/>
        <path d="${bisector}" fill="none" stroke="#096f70" stroke-width="2.2"/>
        <path d="M98 76H107V85 M93 51H103 M93 119H103 M65 80V90 M70 80V90 M126 80V90 M131 80V90" fill="none" stroke="#334d5b" stroke-width="1.5"/>
        <circle cx="98" cy="85" r="2.4" fill="#183541"/>
        <g fill="#183541" font-size="14" text-anchor="middle"><text x="98" y="16">${top}</text><text x="171" y="90">${right}</text><text x="98" y="166">${bottom}</text><text x="25" y="90">${left}</text><text x="110" y="103">${center}</text></g>
      </svg>
      <figcaption>Hai loại vạch đánh dấu hai cặp đoạn bằng nhau riêng biệt. Không suy ra hai đường chéo dài bằng nhau.</figcaption>
    </figure>
  `;
}

function g8LamSonPathway(second) {
  const width = second ? 3 : 2;
  const perimeter = second ? 54 : 50;
  const lengthVar = second ? "y" : "x";
  const widthVar = second ? "x" : "y";
  const inset = 2 * width;
  const half = perimeter / 2;
  const area = inset * (half - inset);
  return String.raw`
    <section>
      <h3>Tự luận · Câu 4: Biết nửa chu vi là đủ</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 286 164" role="img" aria-label="Mảnh đất hình chữ nhật dài ${lengthVar} mét, rộng ${widthVar} mét. Lối đi được tô màu và rộng ${width} mét ở cả bốn phía của ngôi nhà.">
          <path d="M34 32H242V132H34Z" fill="#d5eee5" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M71 56H205V108H71Z" fill="#fff" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M34 80H71 M205 80H242 M138 32V56 M138 108V132 M34 76V84 M71 76V84 M205 76V84 M242 76V84 M134 32H142 M134 56H142 M134 108H142 M134 132H142" fill="none" stroke="#096f70" stroke-width="1.3"/>
          <g fill="#183541" font-size="13" text-anchor="middle"><text x="138" y="22">${lengthVar} m</text><text x="261" y="90">${widthVar} m</text><text x="52" y="74">${width} m</text><text x="223" y="74">${width} m</text><text x="157" y="49">${width} m</text><text x="157" y="124">${width} m</text><text x="138" y="87">Ngôi nhà</text><text x="138" y="151">Phần tô màu: lối đi</text></g>
        </svg>
        <figcaption>Mỗi kích thước của ngôi nhà bớt ${width} m ở hai đầu, tổng cộng bớt ${inset} m.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không cần tìm riêng x và y. Lấy diện tích đất trừ diện tích nhà; sau khi khai triển, hai tích xy sẽ triệt tiêu.</p></div>
      <p>Ngôi nhà có kích thước \(${lengthVar}-${inset}\) và \(${widthVar}-${inset}\) mét; cả hai phải dương. Vì chu vi đất là ${perimeter} m, \(x+y=${perimeter}/2=${half}\) m. Diện tích lối đi là:</p>
      \[\begin{aligned}
      S&=xy-(x-${inset})(y-${inset})\\
       &=${inset}(x+y)-${inset * inset}\\
       &=${inset}\cdot${half}-${inset * inset}=\boxed{${area}\text{ m}^2}.
      \end{aligned}\]
      <p><strong>Kiểm tra:</strong> Thử \(${lengthVar}=15\), \(${widthVar}=${half - 15}\), đúng nửa chu vi. Đất có diện tích \(15\cdot${half - 15}=${15 * (half - 15)}\) m²; nhà có diện tích \(${15 - inset}\cdot${half - 15 - inset}=${(15 - inset) * (half - 15 - inset)}\) m². Lấy hiệu vẫn được ${area} m².</p>
      <p><strong>Cách dùng lại:</strong> Với lối đi rộng d và chu vi đất P, diện tích lối đi bằng \(2d(x+y)-4d^2=dP-4d^2\). Nếu tính bằng bốn dải rộng d dọc biên, phải trừ bốn ô vuông góc đã bị đếm hai lần.</p>
    </section>
  `;
}

function g8LamSon826Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lam Sơn · Mã 826</h2>
    <p>Làm đề trước rồi đối chiếu. Đề đánh số lại ở từng phần; lời giải giữ đúng thứ tự đó. Câu 1 nhiều lựa chọn có một chỗ không thống nhất giữa dòng liệt kê và các phương án.</p>

    <section>
      <h3>Nhiều lựa chọn · Câu 1–6</h3>
      <ol>
        <li><strong>A theo các phương án.</strong> \(y^2\) là đơn thức. B in \(\sqrt{xy}\), không phải xy như dòng liệt kê phía trên; căn chứa biến nên không là đơn thức. C khai triển thành \(xy^3+y^4\), còn D có y ở mẫu. Nếu chỉ đọc dòng liệt kê thì cả \(y^2\) lẫn \(xy\) đều là đơn thức.</li>
        <li><strong>B.</strong> Có bốn hạng tử: \(5x^2y^2\), \(-4xy\), \(2x^3\), 3. Hằng số 3 cũng là một hạng tử.</li>
        <li><strong>D.</strong> Hai hạng tử \(4x^2y^3\) và \(-4x^2y^3\) triệt tiêu. Còn \(3+xy^2\), có bậc \(1+2=3\), không phải 5.</li>
        <li><strong>A.</strong> Đề hỏi hình <em>không</em> lồi. Hình 2 có hai cạnh cắt nhau ở giữa; Hình 1 và Hình 3 đều lồi.</li>
        <li><strong>C.</strong> Tổng bốn góc của tứ giác là \(360^\circ\), nên \(\angle C+\angle D=360^\circ-60^\circ-115^\circ=185^\circ\).</li>
        <li><strong>D.</strong> Hình thang có hai đường chéo bằng nhau là hình thang cân. Nếu dùng dấu hiệu về góc thì phải nói hai góc kề <em>cùng một đáy</em>; hai góc kề nói chung chưa đủ.</li>
      </ol>
    </section>

    <section>
      <h3>Nhiều lựa chọn · Câu 7–12</h3>
      <ol start="7">
        <li><strong>C.</strong> Cần cả hai cặp cạnh đối bằng nhau. Chỉ một cặp cạnh đối bằng nhau hoặc song song chưa đủ.</li>
        <li><strong>C.</strong> Thay \(x=-2,\ y=1\) được \(\frac14(-2)^2\cdot1^2+(-2)\cdot1+1=1-2+1=0\). Đặt ngoặc khi bình phương số âm.</li>
        <li><strong>B.</strong> Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nhưng không nhất thiết bằng nhau. Nếu chúng bằng nhau, hình bình hành đó là hình chữ nhật.</li>
        <li><strong>B.</strong> O là trung điểm AC, nên \(AC=2OA=6\) cm. Hình vuông có hai đường chéo bằng nhau, vậy \(BD=6\) cm.</li>
        <li><strong>A.</strong> \(7:14=\frac12\), \(x^{3-2}=x\) và \(y^{4-3}=y\), nên thương là \(\frac12xy\).</li>
        <li><strong>D.</strong> Từ \(B-A=2x^2-5\), suy ra \(B=A+(2x^2-5)=6x^2-3xy-3\). Hằng số là \(2-5=-3\).</li>
      </ol>
    </section>

    <section>
      <h3>Đúng–sai · Câu 1: Sai – Sai – Sai – Đúng</h3>
      <ol type="a">
        <li>Bậc của \(-\frac35x^3y^2z\) là \(3+2+1=6\), không phải 5. z có số mũ 1 dù không ghi.</li>
        <li>\(3/z\) có biến ở mẫu, nên B không phải đa thức.</li>
        <li>Thay \((x,y)=(1,2)\) vào C: \(2\cdot1^2\cdot2-3\cdot1\cdot2+2=4-6+2=0\), không phải 2.</li>
        <li>Gộp hai hạng tử chứa \(x^2y^3\) được hệ số \(5+3=8\); hai hạng tử chứa xy có tổng hệ số \(-2-4=-6\). Vậy đa thức thu gọn đúng như đề.</li>
      </ol>
    </section>

    <section>
      <h3>Đúng–sai · Câu 2: Đúng – Đúng – Sai – Sai</h3>
      <ol type="a">
        <li>AC và BD nối hai cặp đỉnh đối nhau, nên là hai đường chéo của tứ giác ABCD.</li>
        <li>\(AB=CD\) và \(AD=BC\) cho cả hai cặp cạnh đối bằng nhau, nên ABCD là hình bình hành.</li>
        <li>\(AB\parallel CD\) đúng, nhưng A và D là hai góc kề, có tổng \(180^\circ\) chứ không nhất thiết bằng nhau. Chỉ cần một vế sai thì cả mệnh đề sai.</li>
        <li>Thêm một góc vuông cho hình chữ nhật. Hai đường chéo hình chữ nhật bằng nhau nhưng không nhất thiết vuông góc; muốn vuông góc thì hình chữ nhật đó phải là hình vuông.</li>
      </ol>
    </section>

    <section>
      <h3>Trả lời ngắn · Câu 1–4</h3>
      <ol>
        <li>Hệ số của \(-2x^2y^4z\) là <strong>\(-2\)</strong>, kể cả dấu trừ.</li>
        <li>Chia từng hạng tử cho \(2xy^2\) với \(xy\ne0\) được \(4x^2-2xy\). So với \(ax^2+bxy\), có \(a=4\), \(b=-2\), nên <strong>\(a\cdot b=-8\)</strong>. Nhân thương với số chia để kiểm tra hai hạng tử ban đầu.</li>
        <li>Trong hình vẽ, A và B cùng kề đáy AB. Hình thang cân cần và đủ có hai góc kề một đáy bằng nhau, nên <strong>\(\angle A=112^\circ\)</strong>.</li>
        <li>Hai đường chéo hình chữ nhật bằng nhau, nên \(2x+5=17\). Suy ra <strong>\(x=6\)</strong>; thay lại được \(2\cdot6+5=17\) cm.</li>
      </ol>
    </section>

    <section>
      <h3>Tự luận · Câu 1–2: Gộp hạng tử và dùng góc kề bù</h3>
      <p><strong>Câu 1a.</strong> Gộp \((5-7)x^3y^2\), \((2+3)xy\), giữ hằng số \(-2\). Kết quả: <strong>\(A=-2x^3y^2+5xy-2\)</strong>.</p>
      <p><strong>Câu 1b.</strong> Nhân mỗi hạng tử của ngoặc thứ nhất với cả hai hạng tử của ngoặc thứ hai:</p>
      \[\begin{aligned}&(x+2y)(x-y)\\&=x^2-xy+2xy-2y^2\\&=x^2+xy-2y^2.\end{aligned}\]
      <p>Thử \(x=y=1\): cả hai dạng đều bằng 0.</p>
      <p><strong>Câu 2.</strong> Hai góc đối của hình bình hành bằng nhau nên \(\angle D=\angle B=100^\circ\). Hai góc A và D cùng phía theo cạnh AD, vì \(AB\parallel CD\), nên \(\angle A=180^\circ-100^\circ=\boxed{80^\circ}\).</p>
    </section>

    <section>
      <h3>Tự luận · Câu 3: Đọc vạch trên đường chéo trước</h3>
      ${g8LamSonRhombus(false)}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đừng giả sử là hình thoi chỉ vì hình trông giống hình thoi. Xác định điểm nào là trung điểm và hai đường nào vuông góc.</p></div>
      <p>Hình vẽ cho \(AI=IC\), \(DI=IB\) và \(AC\perp BD\) tại I. AC và BD cắt nhau tại trung điểm mỗi đường, nên ABCD là hình bình hành. Chúng lại vuông góc, nên ABCD là hình thoi. Trong hình thoi, AC phân giác góc BAD. Vậy <strong>\(\angle BAC=\angle DAC\)</strong>.</p>
      <p><strong>Cách kiểm tra khác:</strong> Hai tam giác BIA và DIA có \(IB=ID\), AI chung và hai góc xen giữa bằng \(90^\circ\). Chúng bằng nhau theo cạnh – góc – cạnh, nên \(\angle BAI=\angle DAI\); tia AI trùng tia AC.</p>
    </section>

    ${g8LamSonPathway(false)}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Thu gọn rồi tìm bậc của \(2x^4y-2x^4y+xy^2-9\).</li>
        <li>Hình vuông có một nửa đường chéo dài 4,5 cm. Đường chéo còn lại dài bao nhiêu?</li>
        <li>Giữ lối đi rộng 2 m. Nếu chu vi đất là 60 m thì diện tích lối đi là bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Còn \(xy^2-9\); bậc là 3.</li>
          <li>Đường chéo đầy đủ dài \(2\cdot4{,}5=9\) cm. Hai đường chéo bằng nhau, nên đường kia cũng dài 9 cm.</li>
          <li>\(x+y=30\) m. Diện tích lối đi là \(4\cdot30-16=104\) m².</li>
        </ol>
      </details>
    </section>
  `;
}

function g8LamSon827Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lam Sơn · Mã 827</h2>
    <p>Làm đề trước rồi đối chiếu theo từng phần. Ở phần đúng–sai, đọc cả kết luận lẫn lý do, rồi phân biệt dữ kiện đề cho với điều có thể suy ra.</p>

    <section>
      <h3>Nhiều lựa chọn · Câu 1–6</h3>
      <ol>
        <li><strong>C.</strong> \(5x^2y^2\), \(-4xy\), 3 là ba hạng tử không đồng dạng. Số 3 không có biến nhưng vẫn được tính.</li>
        <li><strong>A.</strong> \(N-M=3x^3+5\) nên \(N=M+3x^3+5=5x^3+5xy+1\). Kiểm tra: \(1-(-4)=5\), khớp hằng số trong hiệu.</li>
        <li><strong>D.</strong> \(x^3\) là đơn thức. A có y ở mẫu; B là \(\sqrt{3x}\), dấu căn phủ cả x; còn C khai triển thành \(x^2-2xy+y^2\). Nếu đọc “3x” từ bản chữ bị mất dấu căn sẽ hiểu sai phương án B.</li>
        <li><strong>D.</strong> Chỉ Hình 1 lồi. Hình 2 có hai cạnh cắt nhau, còn Hình 3 lõm ở C. Với Hình 1, đường thẳng chứa mỗi cạnh không chia hai đỉnh còn lại về hai phía khác nhau.</li>
        <li><strong>D.</strong> Hình bình hành không nhất thiết có hai đường chéo bằng nhau. Cạnh đối song song, cạnh đối bằng nhau và góc đối bằng nhau đều là tính chất đúng.</li>
        <li><strong>C.</strong> Hình thang có hai đường chéo bằng nhau là hình thang cân. Phương án “hai góc kề bằng nhau” thiếu điều kiện chúng kề <em>cùng một đáy</em>.</li>
      </ol>
    </section>

    <section>
      <h3>Nhiều lựa chọn · Câu 7–12</h3>
      <ol start="7">
        <li><strong>B.</strong> Cả hai cặp cạnh đối song song là định nghĩa hình bình hành. Chỉ một cặp song song thì chưa đủ.</li>
        <li><strong>D.</strong> \(\angle A+\angle D=360^\circ-130^\circ-55^\circ=175^\circ\). Đề hỏi tổng hai góc, không cần tìm riêng góc A hay D.</li>
        <li><strong>A.</strong> Hình vuông có \(BD=AC=6\) cm và O là trung điểm BD. Vậy \(OD=3\) cm.</li>
        <li><strong>D.</strong> \(5xy^2\) và \(-5xy^2\) triệt tiêu. Đa thức còn \(7-4x^2y^3\); bậc là \(2+3=5\).</li>
        <li><strong>B.</strong> Chia hệ số \(6:18=\frac13\); trừ số mũ theo từng biến, được \(\frac13x^2y\).</li>
        <li><strong>B.</strong> Thay \(x=1,\ y=-3\) được \(\frac19\cdot1^2\cdot(-3)^2+1\cdot(-3)+1=1-3+1=-1\).</li>
      </ol>
    </section>

    <section>
      <h3>Đúng–sai · Câu 1: Tách giả thiết và hệ quả</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề cho các cặp cạnh đối <em>bằng nhau</em>. Dùng đó để nhận ra hình bình hành trước, rồi mới suy ra các cạnh đối <em>song song</em> và các góc đối bằng nhau.</p></div>
      <ol type="a">
        <li><strong>Đúng.</strong> MNPQ có bốn đỉnh; hai cặp đỉnh đối là M, P và N, Q, nên hai đường chéo là MP và NQ.</li>
        <li><strong>Bản chấm ghi Sai.</strong> Đề cho \(MN=PQ\), \(MQ=NP\), không cho sẵn hai cặp cạnh song song. Nếu dùng ngay lời giải thích sau chữ “vì” thì còn thiếu một bước. Từ hai cặp cạnh đối bằng nhau, ta kết luận ngay MNPQ là hình bình hành. Cũng có thể chứng minh song song trước: \(\triangle MNP=\triangle PQM\) theo cạnh – cạnh – cạnh (MP chung), nên các góc so le trong tương ứng bằng nhau. Vậy kết luận đúng; chỗ gây tranh cãi là lý do được nêu mà không có bước chứng minh.</li>
        <li><strong>Đúng.</strong> Theo lập luận trên, \(MN\parallel PQ\) và \(\angle M=\angle P\) vì là các góc đối của hình bình hành.</li>
        <li><strong>Đúng.</strong> Nếu có thêm góc N vuông thì hình bình hành là hình chữ nhật. Hai đường chéo của hình chữ nhật bằng nhau, tức \(MP=NQ\).</li>
      </ol>
    </section>

    <section>
      <h3>Đúng–sai · Câu 2: Đúng – Sai – Đúng – Sai</h3>
      <ol type="a">
        <li>Bậc của \(-\frac35x^3y^2z\) là \(3+2+1=6\).</li>
        <li>Thay \((x,y)=(2,1)\), ta có \(3\cdot2^2\cdot1-2\cdot2\cdot1+1=12-4+1=9\), không phải \(-15\).</li>
        <li>\(z/3=(\frac13)z\) có mẫu là hằng số, nên B là đa thức theo x, y, z. Phân biệt \(z/3\) với \(3/z\).</li>
        <li>Hệ số của \(x^2y^3\) là \(4+2=6\), còn hệ số của xy là \(-3+5=2\). Kết quả đúng là \(6x^2y^3+2xy\).</li>
      </ol>
    </section>

    <section>
      <h3>Trả lời ngắn · Câu 1–4</h3>
      <ol>
        <li>C và D cùng kề đáy CD, nên để hình thang cân cần <strong>\(\angle C=\angle D=70^\circ\)</strong>.</li>
        <li>Chia từng hạng tử cho \(2xy^2\) với \(xy\ne0\), được \(4x^2-2xy\). Vậy \(a=4\), \(b=-2\). Đề hỏi thương, không hỏi tích: <strong>\(a:b=4:(-2)=-2\)</strong>.</li>
        <li>Hệ số của \(3x^4y^6\) là <strong>3</strong>. Hai số 4, 6 là số mũ.</li>
        <li>CE và DF là hai đường chéo hình chữ nhật CDEF. Do \(CE=DF\), ta có \(3x+4=19\), suy ra <strong>\(x=5\)</strong>. Thử lại: \(15+4=19\) cm.</li>
      </ol>
    </section>

    <section>
      <h3>Tự luận · Câu 1–2: Giữ đúng dấu khi khai triển</h3>
      <p><strong>Câu 1a.</strong> Gộp \((5-2)x^3y=3x^3y\) và \((2-7)xy=-5xy\), giữ hằng số 4. Vậy <strong>\(B=3x^3y-5xy+4\)</strong>.</p>
      <p><strong>Câu 1b.</strong> Phân phối cả \(2x\) và y vào \(x-y\):</p>
      \[\begin{aligned}&(2x+y)(x-y)\\&=2x^2-2xy+xy-y^2\\&=2x^2-xy-y^2.\end{aligned}\]
      <p>Thử \(x=y=1\): tích bằng 0, và dạng thu gọn bằng \(2-1-1=0\).</p>
      <p><strong>Câu 2.</strong> Hai góc đối bằng nhau nên \(\angle A=\angle C=80^\circ\). Do \(AB\parallel CD\), hai góc A và D trong cùng phía theo AD bù nhau. Vậy \(\angle D=180^\circ-80^\circ=\boxed{100^\circ}\).</p>
    </section>

    <section>
      <h3>Tự luận · Câu 3: Nhận ra đường phân giác của hình thoi</h3>
      ${g8LamSonRhombus(true)}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Góc KIH và GIH đều có đỉnh I và chung tia IH. Hãy chứng minh IH là đường chéo của một hình thoi bằng các dấu trên hình.</p></div>
      <p>Hình cho \(KO=OG\), \(IO=OH\) và \(KG\perp IH\). Hai đường chéo KG và IH cắt nhau tại trung điểm O của mỗi đường nên IKHG là hình bình hành; chúng vuông góc nên IKHG là hình thoi. Đường chéo IH phân giác góc KIG, vậy <strong>\(\angle KIH=\angle GIH\)</strong>.</p>
      <p><strong>Cách kiểm tra khác:</strong> Hai tam giác KIO và GIO có IO chung, \(KO=GO\) và hai góc tại O bằng \(90^\circ\). Chúng bằng nhau theo cạnh – góc – cạnh, nên \(\angle KIO=\angle GIO\); tia IO trùng tia IH.</p>
    </section>

    ${g8LamSonPathway(true)}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Chia \((12x^3y^2-6x^2y^3)\) cho \(3xy^2\) với \(xy\ne0\). Nếu thương là \(ax^2+bxy\), tính \(a:b\).</li>
        <li>Trong hình thoi IKHG, nếu góc KIG bằng \(70^\circ\), góc KIH bằng bao nhiêu?</li>
        <li>Giữ lối đi rộng 3 m. Nếu chu vi đất là 64 m thì diện tích lối đi là bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Thương là \(4x^2-2xy\), nên \(a:b=4:(-2)=-2\).</li>
          <li>IH chia đôi góc KIG, nên \(\angle KIH=35^\circ\).</li>
          <li>\(x+y=32\) m, nên diện tích lối đi là \(6\cdot32-36=156\) m².</li>
        </ol>
      </details>
    </section>
  `;
}
