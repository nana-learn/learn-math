// THCS Chu Văn An (Thanh Liệt) · Giữa kỳ I Toán 8 · Đề 01 và 02.
function g8ChuVanAnGeometry(second) {
  const [foot, side, top, mid, center, mirror, cross, projection] = second
    ? ["K", "E", "F", "M", "N", "G", "J", "I"]
    : ["H", "M", "N", "K", "E", "P", "G", "Q"];
  return String.raw`
    <section>
      <h3>Bài 4(1–2a) · Dùng hai đường chéo để nhận ra hình</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 252 220" role="img" aria-label="Tam giác ABC vuông tại A, ${foot} là chân đường cao, ${mid} là trung điểm BC. Hai đường chéo của hình chữ nhật A${side}${foot}${top} cắt tại O. Hai đường chéo của hình thoi A${mid}C${mirror} cắt tại ${center}.">
          <path d="M66 197V77H226Z" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M66 153.8H123.6V77 M66 77 123.6 153.8 M66 153.8 123.6 77" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <path d="M66 77 146 17 226 77 146 137Z M146 17V137" fill="none" stroke="#9b451c" stroke-width="1.6" stroke-dasharray="5 3"/>
          <path d="M66 86H75V77 M66 145.8H74V153.8 M115.6 77V85H123.6" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14" text-anchor="middle"><text x="56" y="72">A</text><text x="61" y="214">B</text><text x="236" y="76">C</text><text x="125" y="170">${foot}</text><text x="54" y="159">${side}</text><text x="121" y="69">${top}</text><text x="152" y="152">${mid}</text><text x="151" y="69">${center}</text><text x="151" y="14">${mirror}</text><text x="90" y="110">O</text></g>
          <g fill="#183541"><circle cx="66" cy="77" r="2.3"/><circle cx="66" cy="197" r="2.3"/><circle cx="226" cy="77" r="2.3"/><circle cx="123.6" cy="153.8" r="2.3"/><circle cx="66" cy="153.8" r="2.3"/><circle cx="123.6" cy="77" r="2.3"/><circle cx="146" cy="137" r="2.3"/><circle cx="146" cy="77" r="2.3"/><circle cx="146" cy="17" r="2.3"/><circle cx="94.8" cy="115.4" r="2.3"/></g>
        </svg>
        <figcaption>O là tâm hình chữ nhật; ${center} là trung điểm AC và là tâm hình thoi. Hai điểm này có vai trò khác nhau.</figcaption>
      </figure>
      <h4>1) Chứng minh hình chữ nhật rồi so sánh nửa đường chéo</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đếm ba góc vuông từ giả thiết. Sau đó tìm OA và O${top} trên hai đường chéo của hình chữ nhật.</p></div>
      <p>Góc tại A vuông vì \(AB\perp AC\). Góc tại ${side} và góc tại ${top} vuông theo hai đường vuông góc kẻ từ ${foot}. Tứ giác có ba góc vuông là hình chữ nhật, nên <strong>A${side}${foot}${top} là hình chữ nhật</strong>.</p>
      <p>Hai đường chéo \(A${foot}\) và \(${side}${top}\) bằng nhau và cắt nhau tại trung điểm O. Do đó \(OA=A${foot}/2\) và \(O${top}=${side}${top}/2\), suy ra <strong>\(OA=O${top}\)</strong>.</p>
      <h4>2a) Từ trung tuyến của tam giác vuông đến hình thoi</h4>
      <p>Vì ${mid} là trung điểm cạnh huyền BC nên \(A${mid}=${mid}C=BC/2\). Mặt khác, ${center} là trung điểm của AC và \(${mirror}${mid}\) theo cách dựng. Đây là hai đường chéo của tứ giác A${mid}C${mirror}; chúng cắt nhau tại trung điểm mỗi đường nên tứ giác là hình bình hành. Hai cạnh kề \(A${mid}\) và \(${mid}C\) bằng nhau, do đó <strong>A${mid}C${mirror} là hình thoi</strong>.</p>
    </section>

    <section>
      <h3>Bài 4(2b) · Dùng đường trung trực để chứng minh hai đoạn bằng nhau</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 251 222" role="img" aria-label="${cross} là giao điểm của A${mid} và ${side}${top}. ${foot}${projection} vuông góc A${mid}. Đường thẳng ${side}${top} đi qua O và là đường trung trực của A${projection}.">
          <path d="M66 197V77H226Z" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M66 77 146 137 M66 77 123.6 153.8 M123.6 77V153.8" fill="none" stroke="#334d5b" stroke-width="1.4"/>
          <path d="M66 153.8 123.6 77 M123.6 153.8 139.728 132.296" fill="none" stroke="#096f70" stroke-width="1.9"/>
          <path d="M66 153.8H123.6 M66 153.8 139.728 132.296" fill="none" stroke="#9b451c" stroke-width="1.7" stroke-dasharray="4 3"/>
          <path d="M109.264 109.448L114.064 103.048 107.664 98.248 M133.328 127.496L128.528 133.896 134.928 138.696" fill="none" stroke="#096f70" stroke-width="1.2"/>
          <g fill="#183541" font-size="14" text-anchor="middle"><text x="56" y="72">A</text><text x="61" y="214">B</text><text x="236" y="76">C</text><text x="125" y="171">${foot}</text><text x="54" y="159">${side}</text><text x="124" y="69">${top}</text><text x="153" y="151">${mid}</text><text x="83" y="115">O</text><text x="105" y="95">${cross}</text><text x="147" y="127">${projection}</text></g>
          <g fill="#183541"><circle cx="66" cy="77" r="2.3"/><circle cx="66" cy="197" r="2.3"/><circle cx="226" cy="77" r="2.3"/><circle cx="123.6" cy="153.8" r="2.3"/><circle cx="66" cy="153.8" r="2.3"/><circle cx="123.6" cy="77" r="2.3"/><circle cx="146" cy="137" r="2.3"/><circle cx="94.8" cy="115.4" r="2.3"/><circle cx="102.864" cy="104.648" r="2.3"/><circle cx="139.728" cy="132.296" r="2.3"/></g>
        </svg>
        <figcaption>Hai đoạn nét đứt là hai đoạn cần so sánh. Không cần vẽ lại điểm ${mirror} của ý 2a.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vì \(A${side}=${foot}${top}\) trong hình chữ nhật, chỉ cần chỉ ra ${side} cách đều A và ${projection}. Muốn vậy, tìm đường trung trực của \(A${projection}\).</p></div>
      <ol>
        <li><strong>Tìm đường vuông góc.</strong> Gọi ${cross} là giao điểm của \(A${mid}\) và \(${side}${top}\). Trong tam giác cân \(A${mid}C\), \(\angle ${cross}A${top}=\angle AC${mid}=\angle AC${foot}\), vì ${mid} và ${foot} cùng nằm trên tia CB. Do \(OA=O${top}\), tam giác \(AO${top}\) cân tại O, nên \(\angle A${top}${cross}=\angle A${top}O=\angle ${top}AO=\angle CA${foot}\). Hai góc \(\angle AC${foot}\) và \(\angle CA${foot}\) phụ nhau trong tam giác vuông \(AC${foot}\). Vậy tam giác \(A${top}${cross}\) vuông tại ${cross}, tức \(A${mid}\perp ${side}${top}\).</li>
        <li><strong>Tìm trung điểm.</strong> Theo cách kẻ, \(${foot}${projection}\perp A${mid}\), nên \(${foot}${projection}\parallel ${side}${top}\). Trong tam giác \(A${foot}${projection}\), O là trung điểm \(A${foot}\). Đường thẳng \(O${cross}\) qua O và song song với \(${foot}${projection}\), nên ${cross} là trung điểm \(A${projection}\).</li>
        <li><strong>Kết luận.</strong> \(${side}${top}\) đi qua trung điểm ${cross} và vuông góc \(A${projection}\), nên là đường trung trực của \(A${projection}\). Điểm ${side} nằm trên đường đó, do vậy \(${side}${projection}=A${side}\). Kết hợp \(A${side}=${foot}${top}\), ta được <strong>\(${side}${projection}=${foot}${top}\)</strong>.</li>
      </ol>
    </section>
  `;
}

function g8ChuVanAnRemainder() {
  return String.raw`
    <section>
      <h3>Bài 5 · Cộng tại hai giá trị đối nhau để triệt tiêu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không tính \(2023^3\). Thay x và \(-x\) rồi cộng để các hạng tử bậc lẻ tự triệt tiêu.</p></div>
      <p>Chia cho \(x-2\) dư 11 nghĩa là \(f(x)=(x-2)q(x)+11\), nên \(f(2)=11\). Tương tự, chia cho \(x+2\) dư \(-1\) cho \(f(-2)=-1\).</p>
      <p>Khi chia cho \(x^2-4\), số dư có bậc nhỏ hơn 2 nên viết được là \(ax+b\). Với thương \(3x\) theo đề:</p>
      \[f(x)=3x(x^2-4)+ax+b.\]
      <p>Thay 2 và \(-2\), phần chứa \(x^2-4\) bằng 0. Ta có \(2a+b=11\) và \(-2a+b=-1\). Cộng hai đẳng thức được \(2b=10\); trừ hai đẳng thức được \(4a=12\). Vậy \(a=3\), \(b=5\).</p>
      <p>Với mọi t, khi cộng \(f(t)\) và \(f(-t)\), hai hạng tử chứa \(3t(t^2-4)\) triệt tiêu, cũng như \(at\) và \(-at\). Chỉ còn \(2b=10\), nên <strong>\(f(2023)+f(-2023)=10\)</strong>.</p>
      <p><strong>Đối chiếu bản chấm:</strong> \(3x(x^2-4)+3x+5=3x^3-9x+5\). Bản chấm in \(3x^2\) thay vì \(3x^3\); bản in đó không thỏa \(f(2)=11\). Kết quả cuối 10 vẫn đúng khi dùng đa thức bậc ba.</p>
    </section>
  `;
}

function g8ChuVanAn01Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Chu Văn An · Mã 01</h2>
    <p>Làm đề trước rồi đối chiếu. Khi khai triển, đánh dấu những hạng tử có thể triệt tiêu. Ở bài hình, phân biệt chân đường cao H với trung điểm K của cạnh huyền.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4: Đọc đúng phần biến và bậc</h3>
      <ol>
        <li><strong>B.</strong> \(5x+9\) là tổng của hai hạng tử không đồng dạng nên không phải đơn thức. Số 2 vẫn là một đơn thức hằng.</li>
        <li><strong>B.</strong> Bậc của \(xy\), \(xy^5\), \(x^5yz\) lần lượt là 2, 6, 7. Không có hạng tử nào triệt tiêu, nên bậc của đa thức là 7.</li>
        <li><strong>C.</strong> Thay \(x=y=1\) được \(1+2-4=-1\). Giữ dấu trừ ở hạng tử cuối.</li>
        <li><strong>A.</strong> Hệ số của \(x^2y\) là \(-5+4=-1\); hệ số của \(xy^2\) là \(-3-7=-10\). Hai nhóm không đồng dạng, nên kết quả là \(-x^2y-10xy^2\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8: Dùng đủ dữ kiện để kết luận</h3>
      <ol start="5">
        <li><strong>A.</strong> Chia từng hạng tử cho \(4x^2\): chia hệ số, trừ số mũ. Ba thương là \(-2x^3\), \(3x\), \(-4\), nên tổng là \(-2x^3+3x-4\).</li>
        <li><strong>D.</strong> Hai góc kề đáy CD bằng nhau nên \(\angle C=\angle D=110^\circ\). Vì \(AB\parallel CD\), \(\angle B+\angle C=180^\circ\). Vậy góc B bằng \(70^\circ\).</li>
        <li><strong>C.</strong> Hai đường chéo của tứ giác cắt nhau tại trung điểm mỗi đường là dấu hiệu hình bình hành. Một cặp cạnh song song, hoặc chỉ hai cạnh bằng nhau, chưa đủ.</li>
        <li><strong>D.</strong> Dữ kiện về trung điểm cho hình bình hành. Thêm hai đường chéo bằng nhau thì kết luận cụ thể nhất là hình chữ nhật. Không cần giả sử hai đường chéo vuông góc.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Chọn quy tắc theo từng phép tính</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với phép nhân, phân phối vào mọi hạng tử. Với phép chia, chia từng hạng tử và giữ dấu. Hai phép chia ở bài này cần \(xy\ne0\).</p></div>
      <p><strong>1)</strong> Nhân \(12xy\) vào ba hạng tử. Ba hệ số lần lượt là 12, 6 và \(-4\); cộng số mũ theo từng biến:</p>
      \[12x^4y^2+6x^3y-4x^2y^2.\]
      <p><strong>2)</strong> Chia cho \(-2x^2y\) cho các hệ số \(-3\), 2 và \(-\frac52\). Phần biến còn lại lần lượt là \(x^2,\ xy^2,\ y\), nên thương là <strong>\(-3x^2+2xy^2-\frac52y\)</strong>. Hai dấu âm ở hạng tử thứ hai cho thương dương.</p>
      <p><strong>3)</strong> Tích \((x+y)(2x-y)=2x^2+xy-y^2\). Thương \((xy^4-x^3y^2):xy^2=y^2-x^2\). Khi cộng, hai hạng tử chứa \(y^2\) triệt tiêu, còn <strong>\(x^2+xy\)</strong>. Thử \(x=y=1\): tích bằng 2, thương bằng 0, đúng với kết quả thu gọn.</p>
    </section>

    <section>
      <h3>Bài 2 · Đổi cả đơn giá và số lượng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đổi các đơn giá sang nghìn đồng trước. Món được giảm giá là bánh, và mức giá mới áp dụng cho tất cả các hộp bánh mua.</p></div>
      <p><strong>a)</strong> Bác Lan dự định mua x hộp bánh và y gói kẹo, nên trả \(35x+20y\) nghìn đồng theo giá niêm yết.</p>
      <p><strong>b)</strong> Bánh còn \(35-5=30\) nghìn đồng mỗi hộp và lượng mua tăng thành \(x+2\). Kẹo vẫn là y gói, giá 20 nghìn đồng mỗi gói. Tiền thực trả là \(30(x+2)+20y\) nghìn đồng.</p>
      <p>Với \(x=8,\ y=5\), có 10 hộp bánh và 5 gói kẹo. Tiền bánh 300 nghìn, tiền kẹo 100 nghìn: bác Lan trả <strong>400.000 đồng</strong>.</p>
    </section>

    <section>
      <h3>Bài 3 · Hai hạng tử bậc hai triệt tiêu</h3>
      <p><strong>1)</strong> \(3x(x-5)=3x^2-15x\). Tích \((2-x)(3x+5)=-3x^2+x+10\). Cộng hai tích cho \(-14x+10\), nên \(-14x+10=-2\). Suy ra <strong>\(x=\frac67\)</strong>. Thử: \(-14\cdot\frac67+10=-2\).</p>
      <p><strong>2)</strong> Hai tích là \(x^2-x-6\) và \(x^2-4x-5\). Đổi dấu toàn bộ tích thứ hai rồi cộng:</p>
      \[\begin{aligned}&(x^2-x-6)-(x^2-4x-5)\\&=(-1+4)x-6+5\\&=3x-1.\end{aligned}\]
      <p>Giải \(3x-1=2\) được <strong>\(x=1\)</strong>. Thử vào đề gốc: \(3(-2)-2(-4)=2\).</p>
    </section>

    ${g8ChuVanAnGeometry(false)}
    ${g8ChuVanAnRemainder()}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((x+3)(x-2)-(x+1)(x-4)\).</li>
        <li>Giữ giá và khuyến mại ở Bài 2. Nếu dự định mua 6 hộp bánh và 4 gói kẹo, bác Lan thực trả bao nhiêu?</li>
        <li>Với f ở Bài 5, tính \(f(10)+f(-10)\) mà không tính riêng từng giá trị.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\((x^2+x-6)-(x^2-3x-4)=4x-2\).</li>
          <li>Có 8 hộp bánh giá 30 nghìn đồng và 4 gói kẹo giá 20 nghìn đồng. Trả \(240+80=320\) nghìn đồng.</li>
          <li>Các hạng tử bậc lẻ triệt tiêu, còn \(5+5=10\).</li>
        </ol>
      </details>
    </section>
  `;
}

function g8ChuVanAn02Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Chu Văn An · Mã 02</h2>
    <p>Làm đề trước rồi đối chiếu. Khi so hai mã, không dùng lại tên điểm: trong mã 02, K là chân đường cao còn M là trung điểm cạnh huyền.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4: Phân biệt hệ số và phần biến</h3>
      <ol>
        <li><strong>D.</strong> \(\frac5{2x}\) có biến x ở mẫu, nên không phải đơn thức. Hệ số âm như ở B không làm mất tính đơn thức.</li>
        <li><strong>C.</strong> Hạng tử \(-x^4y^4\) có bậc \(4+4=8\), cao hơn \(x^6\) bậc 6 và các hạng tử còn lại. Vậy đa thức có bậc 8.</li>
        <li><strong>B.</strong> Thay \(x=y=1\) cho \(1-1+4=4\).</li>
        <li><strong>D.</strong> Gộp riêng \((4-10)x^2y\) và \((6+4)x^3y^2\), được \(-6x^2y+10x^3y^2\). Không gộp tiếp hai hạng tử khác phần biến.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8: Chú ý câu hỏi phủ định</h3>
      <ol start="5">
        <li><strong>C.</strong> Chia từng hạng tử cho \(4x^2\): lần lượt được \(2x^3\), \(3x\), \(-4\). Kết quả \(2x^3+3x-4\).</li>
        <li><strong>B.</strong> \(\angle C=\angle D=100^\circ\) vì hình thang cân. Do hai đáy song song, \(\angle B=180^\circ-100^\circ=80^\circ\).</li>
        <li><strong>C.</strong> Đề hỏi tính chất <em>không luôn đúng</em>. Hai đường chéo hình thoi vuông góc, cắt nhau tại trung điểm mỗi đường và phân giác các góc, nhưng không nhất thiết bằng nhau.</li>
        <li><strong>B.</strong> Một góc vuông trong hình bình hành kéo theo cả bốn góc vuông vì các góc kề bù và góc đối bằng nhau. Kết luận cụ thể là hình chữ nhật; chưa có dữ kiện về hai cạnh kề bằng nhau để kết luận hình vuông.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Phân phối và theo dõi số mũ của từng biến</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giữ z trong tích chứa z. Khi chia, trừ đúng số mũ ở mẫu; trong ý 3, \(y^3:y^2\) còn y. Hai phép chia cần \(xy\ne0\).</p></div>
      <p><strong>1)</strong> Nhân \(9xy\) lần lượt với \(x^2y\), \(\frac12x^2z\) và \(-\frac13xy\):</p>
      \[9x^3y^2+\frac92x^3yz-3x^2y^2.\]
      <p><strong>2)</strong> Chia từng hạng tử cho \(-2x^2y\). Hạng tử đầu và cuối có hệ số âm nên cho thương dương; hạng tử giữa cho thương âm. Kết quả là <strong>\(\frac32x^2-2xy^2+\frac52y\)</strong>. Nhân thương với \(-2x^2y\) sẽ thu lại tử thức.</p>
      <p><strong>3)</strong> Tích \((3x+y)(2x-y)=6x^2-xy-y^2\). Thương \((xy^4-x^3y^3):xy^2=y^2-x^2y\). Cộng hai kết quả, \(y^2\) triệt tiêu; còn <strong>\(6x^2-xy-x^2y\)</strong>. Thử tại \(x=y=1\): tích bằng 4, thương bằng 0, dạng thu gọn cũng bằng 4.</p>
    </section>

    <section>
      <h3>Bài 2 · Tách bánh và kẹo để không áp nhầm khuyến mại</h3>
      <p><strong>a)</strong> Tính theo nghìn đồng, giá niêm yết của một hộp bánh và một gói kẹo lần lượt là 45 và 30. Bác Hồng dự định trả \(45x+30y\) nghìn đồng.</p>
      <p><strong>b)</strong> Mỗi hộp bánh giảm 5 nghìn đồng, còn 40 nghìn đồng. Bác mua \(x+3\) hộp bánh và vẫn mua y gói kẹo. Tiền thực trả là \(40(x+3)+30y\) nghìn đồng.</p>
      <p>Thay \(x=8\), \(y=5\) được \(40\cdot11+30\cdot5=440+150=590\) nghìn đồng. Vậy bác Hồng trả <strong>590.000 đồng</strong>.</p>
    </section>

    <section>
      <h3>Bài 3 · Triệt tiêu bậc hai nhưng giữ số hạng tự do</h3>
      <p><strong>1)</strong> \(2x(x-5)=2x^2-10x\), còn \((4-x)(2x+3)=-2x^2+5x+12\). Cộng được \(-5x+12\). Giải \(-5x+12=26\) cho <strong>\(x=-\frac{14}{5}\)</strong>. Thử: \(14+12=26\).</p>
      <p><strong>2)</strong> Tích thứ nhất bằng \(x^2-3x-10\); tích thứ hai bằng \(x^2+2x-3\). Dấu trừ áp dụng cả cho hằng số \(-3\):</p>
      \[\begin{aligned}&(x^2-3x-10)-(x^2+2x-3)\\&=(-3-2)x-10+3\\&=-5x-7.\end{aligned}\]
      <p>Giải \(-5x-7=1\) được <strong>\(x=-\frac85\)</strong>. Thử lại: \(8-7=1\).</p>
    </section>

    ${g8ChuVanAnGeometry(true)}
    ${g8ChuVanAnRemainder()}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Chia \((-6x^4y+8x^2y^3)\) cho \(-2x^2y\) với \(xy\ne0\).</li>
        <li>Giữ giá và khuyến mại ở Bài 2. Nếu dự định mua 6 hộp bánh và 4 gói kẹo, bác Hồng thực trả bao nhiêu?</li>
        <li>Với f ở Bài 5, tìm \(f(t)+f(-t)\) cho mọi t.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hai thương lần lượt là \(3x^2\) và \(-4y^2\). Kết quả \(3x^2-4y^2\).</li>
          <li>Có 9 hộp bánh và 4 gói kẹo. Tiền thực trả là \(40\cdot9+30\cdot4=480\) nghìn đồng.</li>
          <li>Thay t và \(-t\) vào \(3x^3-9x+5\), hai hạng tử bậc lẻ triệt tiêu; chỉ còn \(5+5=10\).</li>
        </ol>
      </details>
    </section>
  `;
}
