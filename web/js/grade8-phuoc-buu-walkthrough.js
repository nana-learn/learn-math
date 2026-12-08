// THCS Phước Bửu (TP. Hồ Chí Minh) · Giữa kỳ I Toán 8 · Đề 1 và Đề 2.
function g8PhuocBuuWalkthrough(code) {
  const first = code === 1;
  const [a, b, c, d] = first ? ["A", "B", "C", "D"] : ["M", "N", "P", "Q"];
  const outer = a+b+c+d, inner = `E${b}F${d}`;
  const [coef, highTerm, highX, highY, otherDegree] = first ? [3, "-5x^3y^2", 3, 2, 3] : [5, "14x^3y^4", 3, 4, 2];
  const [sumName, cancelTerm, cXY, dXY, cNumber, dNumber, inputY] = first
    ? ["N", "2xy^2", 6, 3, 7, 1, -5] : ["M", "8x^2y", 5, 2, 6, 3, -4];
  const constant = cNumber+dNumber, value = 6*inputY+constant;
  const [mult, innerY, quotientX, quotientY] = first ? [2, 3, 5, 9] : [3, 5, 9, 12];
  const [plus, big, small, minus] = first ? [4, 101, 99, 3] : [5, 102, 98, 2];
  const k = first ? 2 : 3;
  const mc = first ? [
    String.raw`<strong>B.</strong> Chia hệ số và trừ số mũ: \(12x^2:(4x)=3x^{2-1}=3x\).`,
    String.raw`<strong>D.</strong> \(-6xy^2\) có cùng phần biến \(xy^2\) với \(8xy^2\). Hai hệ số không cần bằng nhau hay cùng dấu.`,
    String.raw`<strong>A.</strong> Bậc của \(3x^2y^4\) là \(2+4=6\). Không tính hệ số 3 vào bậc.`,
    String.raw`<strong>D.</strong> \(\frac4{5y}\) có biến y ở mẫu nên \(\frac4{5y}+2x\) không phải đa thức. Ngược lại \(\frac x2=\frac12x\) có mẫu là hằng số.`,
    String.raw`<strong>D.</strong> Một đường chéo chia tứ giác lồi thành hai tam giác, nên tổng các góc là \(2\cdot180^\circ=360^\circ\).`,
    String.raw`<strong>B.</strong> Hình chữ nhật có bốn góc vuông. Bốn cạnh bằng nhau chỉ cho hình thoi, chưa bảo đảm có góc vuông.`,
    String.raw`<strong>C.</strong> Góc còn thiếu là \(360^\circ-(50^\circ+120^\circ+80^\circ)=110^\circ\).`,
    String.raw`<strong>D.</strong> Cần cả hai cặp cạnh đối song song. Chỉ có một cặp cạnh đối song song chưa đủ, chẳng hạn hình thang có đúng một cặp cạnh đối song song.`,
  ] : [
    String.raw`<strong>B.</strong> \(15x^4:(3x)=5x^{4-1}=5x^3\). Chia hai hệ số nhưng <em>trừ</em> hai số mũ.`,
    String.raw`<strong>A.</strong> \(-6x^2y^3\) có cùng phần biến \(x^2y^3\) với \(5x^2y^3\). Hệ số \(-6\) và 5 khác nhau vẫn được.`,
    String.raw`<strong>A.</strong> Bậc của \(2x^3y^4\) là tổng số mũ \(3+4=7\).`,
    String.raw`<strong>D.</strong> \(\frac4{5x}+2y\) không phải đa thức vì \(\frac4{5x}\) chứa biến x ở mẫu. \(\frac x2\) vẫn là đơn thức.`,
    String.raw`<strong>C.</strong> Một đường chéo chia tứ giác lồi thành hai tam giác, nên tổng các góc là \(2\cdot180^\circ=360^\circ\).`,
    String.raw`<strong>D.</strong> Hình vuông vừa có bốn góc vuông, vừa có bốn cạnh bằng nhau. Chỉ một trong hai điều kiện thì chưa đủ.`,
    String.raw`<strong>B.</strong> Góc Q bằng \(360^\circ-(65^\circ+115^\circ+80^\circ)=100^\circ\).`,
    String.raw`<strong>C (mệnh đề sai).</strong> Hình chữ nhật có hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường, đồng thời có bốn góc vuông. Hai cạnh kề không nhất thiết bằng nhau; chẳng hạn hình chữ nhật 2 cm × 3 cm.`,
  ];
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phước Bửu · Đề ${code}</h2>
    <p>Làm đề trước rồi đối chiếu. Ở bài hình, hãy đánh dấu hai trung điểm trước khi tìm cạnh đối. Ở bài mảnh vườn, cần tính hiệu hai diện tích, không phải tích của hai phần kích thước tăng thêm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–8</h3>
      <ol>${mc.map(answer => `<li>${answer}</li>`).join("\n        ")}</ol>
    </section>

    <section>
      <h3>Bài 1 · Phân biệt hệ số, phần biến và bậc</h3>
      <p><strong>a)</strong> \(A=${coef}xy^2\) là tích của số ${coef} và phần biến \(xy^2\). Vậy <strong>hệ số là ${coef}, phần biến là \(xy^2\)</strong>.</p>
      <p><strong>b)</strong> Đa thức đã thu gọn. Hạng tử \(${highTerm}\) có bậc \(${highX}+${highY}=${highX+highY}\). Hạng tử có biến còn lại có bậc ${otherDegree}, hằng số khác 0 có bậc 0. Lấy bậc lớn nhất, được <strong>bậc của B là ${highX+highY}</strong>. Đừng lấy riêng số mũ lớn nhất của y.</p>
    </section>

    <section>
      <h3>Bài 2 · Gộp hạng tử đồng dạng trước khi thay số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Khi cộng hai đa thức, giữ nguyên dấu của từng hạng tử rồi ghép các hạng tử có cùng phần biến.</p></div>
      <p><strong>a)</strong> Hai hạng tử \(-${cancelTerm}\) và \(${cancelTerm}\) triệt tiêu. Hệ số của xy là \(${cXY}-${dXY}=3\), hằng số là \(${cNumber}+${dNumber}=${constant}\). Vậy <strong>\(${sumName}=3xy+${constant}\)</strong>.</p>
      <p><strong>b)</strong> Tại \(x=2\), \(y=${inputY}\), tích xy âm. Thay vào dạng thu gọn:</p>
      \[${sumName}=3\cdot2\cdot(${inputY})+${constant}=\boxed{${value}}.\]
      <p>Để kiểm tra riêng hằng số, thử \(x=0\): C và D chỉ còn ${cNumber} và ${dNumber}, nên tổng đúng bằng ${constant}.</p>
    </section>

    <section>
      <h3>Bài 3 · Làm phép nhân hoặc chia với từng hạng tử</h3>
      <p><strong>a)</strong> Phân phối \(${mult}xy\) vào cả hai hạng tử trong ngoặc:</p>
      \[\begin{aligned}
      ${mult}xy(x+${innerY}y)&=${mult}xy\cdot x+${mult}xy\cdot${innerY}y\\
        &=\boxed{${mult}x^2y+${mult*innerY}xy^2}.
      \end{aligned}\]
      <p><strong>b)</strong> Chia lần lượt ba hạng tử cho \(x^2y\):</p>
      \[\begin{aligned}
      ${quotientX}x^4y:(x^2y)&=${quotientX}x^2,\\
      -${quotientY}x^2y^2:(x^2y)&=-${quotientY}y,\\
      x^2y:(x^2y)&=1.
      \end{aligned}\]
      <p>Thương là <strong>\(${quotientX}x^2-${quotientY}y+1\)</strong>. Nhân thương với \(x^2y\) sẽ trả lại đủ ba hạng tử. Nếu thay số vào phép chia ban đầu thì cần \(x^2y\ne0\).</p>
    </section>

    <section>
      <h3>Bài 4 · Chọn đúng hằng đẳng thức</h3>
      <p><strong>a)</strong> Bình phương của một tổng có cả hạng tử chéo \(2\cdot x\cdot${plus}\):</p>
      \[(x+${plus})^2=x^2+${2*plus}x+${plus*plus}.\]
      <p><strong>b)</strong> Đây là <em>hiệu hai bình phương</em>, không phải bình phương của một hiệu. Lấy hiệu hai số nhân với tổng hai số:</p>
      \[\begin{aligned}
      ${big}^2-${small}^2&=(${big}-${small})(${big}+${small})\\
       &=${big-small}\cdot200=\boxed{${(big-small)*200}}.
      \end{aligned}\]
      <p><strong>c)</strong> Thấy \(${minus*minus}=${minus}^2\) thì kiểm tra hạng tử giữa: \(-${2*minus}x=-2\cdot x\cdot${minus}\). Vậy <strong>\(x^2-${2*minus}x+${minus*minus}=(x-${minus})^2\)</strong>. Cả hai vế đều bằng 0 khi \(x=${minus}\).</p>
    </section>

    <section>
      <h3>Bài 5 · Từ trung điểm đến hình chữ nhật</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 260 181" role="img" aria-label="Hình bình hành ${outer}, E và F là trung điểm hai cạnh đối. Minh họa cấu hình ý c: tam giác ${b}${d}${c} cân tại ${d} và ${d}F vuông góc ${b}${c}.">
          <path d="M90 147V55H160V147Z" fill="#d5eee5"/>
          <path d="M20 147 90 55H230L160 147Z M90 147V55" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M90 55 160 147 M160 147V55" fill="none" stroke="#096f70" stroke-width="1.7"/>
          <path d="M152 55V63H160 M125 51V59 M195 51V59 M55 143V151 M125 143V151" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14" text-anchor="middle"><text x="19" y="166">${a}</text><text x="90" y="44">${b}</text><text x="232" y="44">${c}</text><text x="160" y="166">${d}</text><text x="90" y="166">E</text><text x="160" y="44">F</text></g>
          <g fill="#183541"><circle cx="20" cy="147" r="2.3"/><circle cx="90" cy="55" r="2.3"/><circle cx="230" cy="55" r="2.3"/><circle cx="160" cy="147" r="2.3"/><circle cx="90" cy="147" r="2.3"/><circle cx="160" cy="55" r="2.3"/></g>
        </svg>
        <figcaption>Hình tô màu là ${inner}. Dấu vuông minh họa kết quả của ý c, không phải giả thiết của ý a hay b.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trung điểm cho các đoạn bằng nửa cạnh. Để chứng minh hình bình hành, hãy tìm một cặp cạnh đối vừa bằng nhau vừa song song. Muốn có hình chữ nhật, sau đó chỉ cần chứng minh thêm một góc vuông.</p></div>
      <p><strong>a)</strong> Hai cạnh đối của hình bình hành ${outer} bằng nhau: \(${a}${d}=${b}${c}\). Vì E và F là trung điểm nên \(E${d}=${a}${d}/2\), \(${b}F=${b}${c}/2\). Suy ra <strong>\(E${d}=${b}F\)</strong>.</p>
      <p><strong>b)</strong> Vì \(${a}${d}\parallel ${b}${c}\), hai đoạn \(E${d}\) và \(${b}F\) nằm trên hai đường thẳng song song. Đây là hai cạnh đối của ${inner}, lại bằng nhau theo ý a. Vậy <strong>${inner} là hình bình hành</strong>.</p>
      <p><strong>c)</strong> Cạnh đối cho \(${a}${b}=${d}${c}\). Giả thiết thêm \(${a}${b}=${b}${d}\) suy ra \(${d}${b}=${d}${c}\), nên tam giác ${b}${d}${c} cân tại ${d}. Trong tam giác cân này, F là trung điểm đáy \(${b}${c}\), nên đường trung tuyến \(${d}F\) cũng là đường cao. Do đó \(\angle ${b}F${d}=90^\circ\). Hình bình hành ở ý b có một góc vuông, nên <strong>${inner} là hình chữ nhật</strong>.</p>
      <p>Kiểm tra mạch lập luận: điều kiện \(${a}${b}=${b}${d}\) chỉ được dùng ở ý c để tạo tam giác cân; không cần điều kiện ấy ở hai ý đầu.</p>
    </section>

    <section>
      <h3>Bài 6 · Tính diện tích tăng thêm bằng hiệu hai lập phương</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 263 151" role="img" aria-label="Hình chữ nhật vườn mới gồm vườn cũ nằm ở góc dưới bên trái và phần tăng thêm màu cam ở phía trên và bên phải.">
          <rect x="20" y="24" width="223" height="104" fill="#fae9d8" stroke="#334d5b" stroke-width="1.7"/>
          <rect x="20" y="57" width="155" height="71" fill="#d5eee5" stroke="#334d5b" stroke-width="1.7"/>
          <g fill="#183541" font-size="14" text-anchor="middle"><text x="128" y="46">Phần tăng thêm</text><text x="98" y="97">Vườn cũ</text></g>
        </svg>
        <figcaption>Phần tăng thêm là diện tích của cả vườn mới trừ diện tích vườn cũ. Hình chỉ minh họa cách tính, không theo tỉ lệ.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chiều dài cũ là bình phương của chiều rộng cũ. Hãy xem chiều dài mới có phải bình phương của chiều rộng mới không; khi đó mỗi diện tích sẽ viết được thành một lập phương.</p></div>
      <p>Vườn cũ rộng \(${k}y\) m, dài \((${k}y)^2\) m, nên có diện tích \((${k}y)^3\) m². Vườn mới rộng \(x+${k}y\) m. Cộng phần chiều dài tăng thêm vào chiều dài cũ:</p>
      \[${k*k}y^2+${2*k}xy+x^2=(x+${k}y)^2.\]
      <p>Diện tích mới là \((x+${k}y)^3\) m². Dùng \(u^3-v^3=(u-v)(u^2+uv+v^2)\) với \(u=x+${k}y\), \(v=${k}y\). Thừa số thứ nhất là \(u-v=x\); trong thừa số thứ hai, hệ số của xy là \(${2*k}+${k}=${3*k}\), và ba hạng tử \(${k*k}y^2\) cho \(${3*k*k}y^2\). Vậy diện tích tăng thêm viết dưới dạng tích là:</p>
      \[\boxed{x(x^2+${3*k}xy+${3*k*k}y^2)}\quad(\text{m}^2).\]
      <p>Thử \(x=y=1\): diện tích mới trừ diện tích cũ là \(${k+1}^3-${k}^3=${(k+1)**3-k**3}\) m², cũng bằng \(1\cdot(1+${3*k}+${3*k*k})\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính nhanh \(103^2-97^2\).</li>
        <li>Giữ cách dựng ở Bài 5. Nếu \(${a}${d}=12\) cm, tính \(${b}F\).</li>
        <li>Phân tích \((x+4y)^3-(4y)^3\) thành tích mà không khai triển hai lập phương.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\((103-97)(103+97)=6\cdot200=1200\).</li>
          <li>Hai cạnh đối bằng nhau nên \(${b}${c}=12\) cm. F là trung điểm nên \(${b}F=6\) cm.</li>
          <li>Hiệu hai cơ số là x. Nhân x với tổng bình phương cơ số thứ nhất, tích hai cơ số và bình phương cơ số thứ hai, thu được \(x(x^2+12xy+48y^2)\).</li>
        </ol>
      </details>
    </section>
  `;
}

function g8PhuocBuu1Walkthrough() { return g8PhuocBuuWalkthrough(1); }
function g8PhuocBuu2Walkthrough() { return g8PhuocBuuWalkthrough(2); }
