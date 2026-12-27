// THCS Thạch Khê · Đề giữa kỳ I Toán 8 · Đề 01 và 02.
function g8ThachKheGarden(area, side) {
  return String.raw`
    <h3>Câu 16 · Lấy diện tích cả vườn trừ phần trồng rau</h3>
    <figure class="exam-diagram">
      <svg viewBox="0 0 237 193" role="img" aria-label="Vườn hình vuông cạnh x mét. Mảnh rau nằm ở góc dưới bên phải, cách cạnh trên 10 mét và cách cạnh trái 15 mét.">
        <rect x="42" y="31" width="123" height="123" fill="none" stroke="#334d5b" stroke-width="2"/>
        <rect x="112" y="75" width="53" height="79" fill="#d5eee5" stroke="#096f70" stroke-width="1.7"/>
        <path d="M42 161v9m70-9v9M42 165h70 M172 31h9m-9 44h9m-5-44v44" fill="none" stroke="#334d5b" stroke-width="1.4"/>
        <g fill="#183541" font-size="13" text-anchor="middle"><text x="103.5" y="22">x (m)</text><text x="201" y="57">10 m</text><text x="77" y="184">15 m</text><text x="138.5" y="110">Phần</text><text x="138.5" y="128">trồng rau</text></g>
      </svg>
      <figcaption>15 m và 10 m là các đoạn <em>bên ngoài</em> mảnh rau, không phải hai cạnh của mảnh rau. Hình không theo tỉ lệ.</figcaption>
    </figure>
    <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trên mỗi cạnh của hình vuông, lấy độ dài cả cạnh trừ phần nằm ngoài mảnh rau. Mảnh rau rộng \(x-15\) m và dài theo chiều còn lại \(x-10\) m. Vì mảnh rau có diện tích dương nên \(x&gt;15\).</p></div>
    <p>Diện tích không trồng rau, tính theo mét vuông:</p>
    \[\begin{aligned}
    S &= x^2-(x-15)(x-10)\\
      &= x^2-(x^2-25x+150)\\
      &=25x-150.
    \end{aligned}\]
    <p>Vì \(S=${area}\), ta có \(25x=${area + 150}\), suy ra <strong>\(x=${side}\) m</strong>, thỏa điều kiện. Kiểm tra bằng diện tích thật: \(${side}^2-${side - 15}\cdot${side - 10}=${area}\) m².</p>
  `;
}

// Đổi tên đỉnh góc vuông giữa hai mã; các quan hệ hình học giữ nguyên.
function g8ThachKheGeometry(right, short) {
  const shape = right === "A" ? "AHKC" : "HKCB";
  return String.raw`
    <h3>Câu 20 · Từ đường chéo đến đường trung tuyến</h3>
    <figure class="exam-diagram">
      <svg viewBox="0 0 210 288" role="img" aria-label="Tam giác ${right}${short}C vuông tại ${right}. H nằm trên ${short}C, M và N là hai chân đường vuông góc từ H xuống hai cạnh góc vuông. O là giao điểm MN với ${right}H. Đường chéo ${right}K cắt HC tại I và cắt CO tại D.">
        <path d="M58 81V261H178Z M141.08 25.62 58 81 M141.08 25.62V261 M58 205.62H141.08" fill="none" stroke="#334d5b" stroke-width="1.7"/>
        <path d="M58 205.62 141.08 261 M58 261 141.08 205.62" fill="none" stroke="#334d5b" stroke-width="1.5"/>
        <path d="M58 261 141.08 25.62" fill="none" stroke="#096f70" stroke-width="2"/>
        <path d="M58 81 99.54 233.31" fill="none" stroke="#9b451c" stroke-width="1.7" stroke-dasharray="4 3"/>
        <path d="M58 252H67V261 M133.08 261V253H141.08 M66 205.62V213.62H58" fill="none" stroke="#334d5b" stroke-width="1.2"/>
        <g fill="#183541" font-size="14"><text x="42" y="276">${right}</text><text x="182" y="269">${short}</text><text x="43" y="79">C</text><text x="147" y="23">K</text><text x="148" y="205">H</text><text x="137" y="279">M</text><text x="41" y="211">N</text><text x="107" y="141">I</text><text x="67" y="185">D</text><text x="83" y="232">O</text></g>
        <g fill="#183541"><circle cx="58" cy="261" r="2.4"/><circle cx="178" cy="261" r="2.4"/><circle cx="58" cy="81" r="2.4"/><circle cx="141.08" cy="25.62" r="2.4"/><circle cx="141.08" cy="205.62" r="2.4"/><circle cx="141.08" cy="261" r="2.4"/><circle cx="58" cy="205.62" r="2.4"/><circle cx="99.54" cy="143.31" r="2.4"/><circle cx="85.69" cy="182.54" r="2.4"/><circle cx="99.54" cy="233.31" r="2.4"/></g>
      </svg>
      <figcaption>Xác định H, M, N trước, rồi lấy I là trung điểm HC và kéo dài ${right}I đến K. Đường nét đứt CO dùng ở ý c.</figcaption>
    </figure>
    <h4>a) Tìm hai đường chéo của tứ giác cần chứng minh</h4>
    <p>Hai đường chéo của tứ giác ${shape} là \(${right}K\) và HC. Theo cách dựng, I là trung điểm của cả hai. Vậy <strong>${shape} là hình bình hành</strong>.</p>
    <h4>b) Dùng hình chữ nhật để suy ra góc bằng nhau</h4>
    <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\angle OMH\) có đỉnh M. Muốn chuyển sang góc ở H, thử chứng minh tam giác OMH cân. Tìm OM và OH trên hai đường chéo của hình chữ nhật.</p></div>
    <p>Tứ giác ${right}MHN có ba góc vuông tại ${right}, M, N, nên là hình chữ nhật. Do đó \(MH\parallel ${right}C\). Hai đường chéo MN và \(${right}H\) bằng nhau và cắt nhau tại trung điểm O, suy ra \(OM=OH\). Tam giác OMH cân tại O nên \(\angle OMH=\angle MHO\).</p>
    <p>Theo ý a, HK song song \(${right}C\) và KC song song \(H${right}\). Cụ thể, tia HM cùng hướng với tia KH, còn tia HO cùng hướng với tia KC. Vậy \(\angle MHO=\angle HKC\), suy ra <strong>\(\angle OMH=\angle HKC\)</strong>.</p>
    <h4>c) Nhận ra giao điểm của hai đường trung tuyến</h4>
    <p>Trong tam giác \(${right}HC\), O là trung điểm \(${right}H\), còn I là trung điểm HC. Vậy CO và \(${right}I\) là hai đường trung tuyến. Vì \(${right},I,K\) thẳng hàng, \(D=CO\cap ${right}K\) chính là trọng tâm. Do đó \(${right}D=\frac23${right}I\). Mặt khác \(${right}K=2${right}I\), nên <strong>\(${right}K=3${right}D\)</strong>. Hệ số 3 đến từ cả tính chất trọng tâm lẫn việc I là trung điểm \(${right}K\).</p>
  `;
}

function g8ThachKheReciprocals() {
  return String.raw`
    <section>
      <h3>Câu 21 · Đặt ẩn phụ rồi đưa về tổng hai bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Điều kiện chỉ chứa các nghịch đảo và tích của chúng. Đặt \(u=1/x,\ v=1/y,\ w=1/z\) để nhìn rõ hằng đẳng thức; chưa cần tính lũy thừa 2026.</p></div>
      <p>Hai giả thiết trở thành \(u+v+w=2\) và \(2uv-w^2=4\). Bình phương đẳng thức thứ nhất rồi trừ đẳng thức thứ hai. Hai vế phải đều là 4, còn vế trái nhóm được thành:</p>
      \[\begin{aligned}
      0&=(u+v+w)^2-(2uv-w^2)\\
       &=u^2+v^2+2w^2+2uw+2vw\\
       &=(u+w)^2+(v+w)^2.
      \end{aligned}\]
      <p>Vì hai bình phương đều không âm, \(u=v=-w\). Thay vào \(u+v+w=2\) được \(u=v=2\), \(w=-2\). Suy ra \(x=y=\frac12\), \(z=-\frac12\).</p>
      <p>Kiểm tra điều kiện thứ hai: \(2\cdot2\cdot2-(-2)^2=4\). Khi đó \(x+2y+z=\frac12+1-\frac12=1\), nên <strong>\(P=1^{2026}=1\)</strong>.</p>
    </section>
  `;
}

function g8ThachKhe01Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Thạch Khê · Mã 01</h2>
    <p>Làm đề trước rồi đối chiếu. Ở câu đúng–sai, nếu mệnh đề sai, hãy thử viết kết quả đúng hoặc tìm một phản ví dụ. Ở Câu 19(a), lời giải dùng đúng hệ số in trong đề, khác bản chấm.</p>

    <section>
      <h3>Câu 1–7 · Đơn thức, đa thức và hằng đẳng thức</h3>
      <ol>
        <li><strong>D.</strong> \(-\frac23xy^2\) là tích của một số với các biến có số mũ nguyên không âm. A có biến ở mẫu; B và C đều cho hai hạng tử không đồng dạng.</li>
        <li><strong>C.</strong> \(-3x^2y\) và \(x^2y\) có cùng phần biến \(x^2y\); hệ số không cần giống nhau.</li>
        <li><strong>D.</strong> Đặt \(x=0\) trong đẳng thức, được \(a^3=64\), nên \(a=4\). Kiểm tra: \(3a=12\) và \(3a^2=48\), khớp hai hệ số còn lại.</li>
        <li><strong>B.</strong> Viết \(yx^2=x^2y\). Hai hạng tử ở B gộp được thành \((-1+\frac15)x^2y=-\frac45x^2y\). Ở D, chia cho 5 chỉ cho hai hạng tử khác phần biến, \(x/5\) và \(2y/5\).</li>
        <li><strong>D.</strong> Chia hệ số \(10:(-2)=-5\), trừ số mũ của mỗi biến: \(x^{5-3}y^{3-1}=x^2y^2\). Kết quả \(-5x^2y^2\).</li>
        <li><strong>A.</strong> Nhân \(3x\) với cả x và \(-2\): \(3x(x-2)=3x^2-6x\).</li>
        <li><strong>C.</strong> \(x^2-25=x^2-5^2=(x-5)(x+5)\). Đổi \(x-5\) thành \(5-x\) sẽ đổi dấu cả tích.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 8–12 · Đọc đúng giả thiết hình học</h3>
      <ol start="8">
        <li><strong>D.</strong> \(\angle B=360^\circ-110^\circ-70^\circ-80^\circ=100^\circ\).</li>
        <li><strong>A.</strong> Hình thang có hai đường chéo bằng nhau là hình thang cân. Từ “hình thang” là giả thiết cần dùng cho dấu hiệu này.</li>
        <li><strong>B.</strong> Hai cặp cạnh đối bằng nhau là dấu hiệu nhận biết hình bình hành. Đề chưa cho góc vuông hay hai cạnh kề bằng nhau để kết luận cụ thể hơn.</li>
        <li><strong>C.</strong> Hình bình hành có một góc vuông thì hai góc kề bù với góc đó và góc đối bằng góc đó; cả bốn góc đều vuông. Kết luận cụ thể nhất là hình chữ nhật.</li>
        <li><strong>D.</strong> Hai cạnh kề bằng nhau, còn các cạnh đối của hình bình hành bằng nhau từng cặp, nên cả bốn cạnh bằng nhau. Kết luận cụ thể nhất là hình thoi.</li>
      </ol>
      <p>Nếu dùng định nghĩa hình thang bao gồm hình bình hành, ở Câu 11 và 12 có phương án mô tả một loại hình rộng hơn. Bản chấm chọn loại hình cụ thể nhất.</p>
    </section>

    <section>
      <h3>Câu 13–14 · Kiểm tra từng mệnh đề</h3>
      <h4>Câu 13: Đúng – Đúng – Sai – Sai</h4>
      <ol type="a">
        <li>Cả hai đa thức có hạng tử bậc 2 và không có hạng tử nào bậc cao hơn.</li>
        <li>Trong \(A+B\), hai hạng tử chứa xy triệt tiêu, còn \(3x^2-3y^2-2\).</li>
        <li>Trừ B phải đổi dấu tất cả hạng tử của B. Ta có \(A-B=x^2-2xy+y^2+2\). Tại \((1,-1)\) giá trị là \(1+2+1+2=6\), không phải 7.</li>
        <li>\((-3x)(-y^2)=+3xy^2\). Tích đúng là \(-6x^3+3x^2y+3xy^2\).</li>
      </ol>
      <h4>Câu 14: Đúng – Sai – Đúng – Đúng</h4>
      <ol type="a">
        <li>Hình vuông vừa là hình chữ nhật (hai đường chéo bằng nhau), vừa là hình thoi (hai đường chéo vuông góc).</li>
        <li>Trung tuyến chỉ cho \(BM=MC=5\) cm, không cho \(AM=5\) cm. Ví dụ, nếu ABC đều cạnh 10 cm thì \(AM=5\sqrt3\) cm.</li>
        <li>Góc kề cùng đáy với góc vuông cũng vuông vì hình thang cân. Hai góc còn lại bù với hai góc đó nên cũng vuông. Tứ giác là hình chữ nhật.</li>
        <li>Trong tam giác cân, đường cao AH cũng là trung tuyến, nên H là trung điểm BC. Điều kiện \(HD=HA\) trên hai tia đối nhau cho H là trung điểm AD. Hai đường chéo AD và BC của ACDB cắt nhau tại trung điểm mỗi đường, nên ACDB là hình bình hành. Chúng lại vuông góc, nên ACDB là hình thoi.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 15 · Giữ số 3 ở vị trí số hạng thứ nhất</h3>
      <p>\((3+x)(3-x)=3^2-x^2=\boxed{9-x^2}\). Kiểm tra tại \(x=0\) được 9, không phải \(-9\).</p>
    </section>

    <section>${g8ThachKheGarden(475, 25)}</section>

    <section>
      <h3>Câu 17–18 · Tìm cặp góc bằng nhau nhờ cạnh song song</h3>
      <p><strong>Câu 17.</strong> Vì \(AB\parallel CD\), hai góc B và C ở trong cùng phía theo cạnh cắt BC, nên \(\angle C=180^\circ-50^\circ=130^\circ\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở Câu 18?</strong> E nằm trên BC. Muốn tìm EC, hãy lấy BC trừ BE. Dùng tia phân giác và hai cạnh song song để chứng minh tam giác ABE cân.</p></div>
      <p>Vì \(AD\parallel BE\), nên \(\angle DAE=\angle AEB\) (so le trong). Vì AE là tia phân giác, \(\angle BAE=\angle DAE\). Suy ra \(\angle BAE=\angle AEB\), nên \(BE=BA=5\) cm. Do \(BC=AD=7{,}5\) cm, ta có <strong>\(EC=7{,}5-5=2{,}5\) cm</strong>.</p>
    </section>

    <section>
      <h3>Câu 19 · Chia từng hạng tử và triệt tiêu bậc hai</h3>
      <p><strong>a)</strong> Với \(x\ne0\), chia lần lượt ba hạng tử cho \(-4x^2\), rồi cộng hạng tử ngoài phép chia:</p>
      \[\begin{aligned}&-x^2+2y^2-3x^3y+3x^3y\\&=\boxed{-x^2+2y^2}.\end{aligned}\]
      <p><strong>Đối chiếu:</strong> Bản chấm ghi \(-2x^2+2y^2\), nhưng hệ số đầu in trong đề là 4, nên \(4x^4:(-4x^2)=-x^2\). Nhân thương trước khi cộng \(3x^3y\) với \(-4x^2\) sẽ thu lại đúng tử thức.</p>
      <p><strong>b)</strong> \((x+4)^2=x^2+8x+16\), còn \((x+1)(x-1)=x^2-1\). Trừ hai biểu thức được \(8x+17\). Vì \(8x+17=16\), nên <strong>\(x=-\frac18\)</strong>. Khi thay lại, \(8(-\frac18)+17=16\).</p>
    </section>

    <section>${g8ThachKheGeometry("A", "B")}</section>
    ${g8ThachKheReciprocals()}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \((-12x^4y^3):(3x^2y)\) với \(xy\ne0\).</li>
        <li>Giữ hình Câu 16. Nếu diện tích không trồng rau là 600 m² thì cạnh vườn dài bao nhiêu?</li>
        <li>Giữ hình Câu 20. Nếu AK dài 18 cm, AD dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hệ số \(-12:3=-4\); trừ số mũ từng biến được \(-4x^2y^2\).</li>
          <li>\(25x-150=600\) nên \(x=30\) m. Kiểm tra: \(900-15\cdot20=600\) m².</li>
          <li>\(AD=AK/3=6\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}

function g8ThachKhe02Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Thạch Khê · Mã 02</h2>
    <p>Làm đề trước rồi đối chiếu. Ở câu hình học, hãy chọn dấu hiệu phù hợp với dữ kiện, không phải tên hình nhìn có vẻ giống. Ở Câu 19(a), để ý dấu âm khi chia hạng tử chứa \(y^3\).</p>

    <section>
      <h3>Câu 1–7 · Viết lại phần biến trước khi so sánh</h3>
      <ol>
        <li><strong>B.</strong> \(-\frac15x^4y^5\) có một hạng tử, các biến có số mũ nguyên không âm. A có biến ở mẫu, còn C và D có hai hạng tử không đồng dạng.</li>
        <li><strong>D.</strong> Viết \(yx^2z=x^2yz\). Hai đơn thức ở D có cùng phần biến \(x^2yz\) và đều có hệ số khác 0.</li>
        <li><strong>B.</strong> \(x^4y\) và \(-2yx^4\) đồng dạng nên còn gộp được: \(x^4y+x-2yx^4=x-x^4y\). Ở D, chia cho 5 cho hai hạng tử khác phần biến, không gộp được.</li>
        <li><strong>C.</strong> Đặt \(x=0\), được \((-a)^3=-8\), suy ra \(a=2\). Khai triển \((x-2)^3\) cho hệ số \(-6\) của \(x^2\) và 12 của x, đúng đề. Hai phương án A và B cùng in số 8, nhưng cả hai đều sai.</li>
        <li><strong>A.</strong> Chia hệ số \(-6:2=-3\) và trừ số mũ của từng biến: \(x^{4-3}y^{3-1}=xy^2\). Kết quả \(-3xy^2\).</li>
        <li><strong>D.</strong> \(2x(x-3)=2x\cdot x-2x\cdot3=2x^2-6x\).</li>
        <li><strong>B.</strong> \(x^2-4=x^2-2^2=(x-2)(x+2)\). Khi thay \(x=0\), tích phải cho \(-4\), không phải 4.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 8–12 · Nhận biết hình theo đúng điều kiện</h3>
      <ol start="8">
        <li><strong>A.</strong> \(\angle B=360^\circ-(110^\circ+70^\circ+60^\circ)=120^\circ\).</li>
        <li><strong>C.</strong> Hai đường chéo bằng nhau là dấu hiệu nhận biết hình chữ nhật khi đã biết tứ giác là hình bình hành.</li>
        <li><strong>B.</strong> Nếu \(\angle A=\angle C\) và \(\angle B=\angle D\), tổng bốn góc cho \(\angle A+\angle B=180^\circ\). Do \(\angle A=\angle C\), cũng có \(\angle B+\angle C=180^\circ\). Hai cặp góc trong cùng phía bù nhau cho hai cặp cạnh đối song song, nên tứ giác là hình bình hành.</li>
        <li><strong>D.</strong> Hình thoi là hình bình hành nên một góc vuông kéo theo cả bốn góc vuông. Bốn cạnh vốn đã bằng nhau. Kết luận cụ thể nhất là hình vuông.</li>
        <li><strong>A.</strong> Hình thang có hai góc kề một đáy bằng nhau là hình thang cân theo định nghĩa.</li>
      </ol>
      <p>Ở Câu 11, hình vuông cũng là hình thoi và hình chữ nhật; ở Câu 12, hình thang cân cũng là hình thang. Bản chấm chọn tên gọi cụ thể nhất theo dữ kiện.</p>
    </section>

    <section>
      <h3>Câu 13–14 · Kiểm tra từng mệnh đề</h3>
      <h4>Câu 13: Sai – Sai – Đúng – Đúng</h4>
      <ol type="a">
        <li>Hai hạng tử bậc cao nhất của P là \(x^2\) và \(-4xy\), đều bậc 2. Vậy P bậc 2, không phải 3.</li>
        <li>\(-4xy+(-2xy)=-6xy\) và \(9+7=16\). Do đó \(P+Q=x^2-6xy-y^2+16\).</li>
        <li>Tại \((1,-1)\), có \(P=1+4+9=14\), \(Q=2-1+7=8\). Hiệu \(P-Q=6\) như đề nêu.</li>
        <li>Phân phối \(-3x\) vào cả ba hạng tử của Q, được \(6x^2y+3xy^2-21x\), đúng mệnh đề.</li>
      </ol>
      <h4>Câu 14: Đúng – Sai – Sai – Đúng</h4>
      <ol type="a">
        <li>Hình vuông có hai cạnh kề vuông góc và hai đường chéo bằng nhau, nên \(AB\perp BC\) và \(AC=BD\).</li>
        <li>Từ giả thiết trung tuyến chỉ biết \(BM=MC=3\) cm. Chẳng hạn nếu ABC đều cạnh 6 cm, thì \(AM=3\sqrt3\) cm, khác 3 cm.</li>
        <li>Theo quy ước hình thang có <em>ít nhất</em> một cặp cạnh đối song song, hình bình hành không có góc vuông là phản ví dụ: nếu chọn một cặp cạnh đối làm đáy, hai cạnh bên bằng nhau nhưng hai góc kề đáy không bằng nhau. Vì vậy mệnh đề sai theo cách hiểu của bản chấm. Nếu quy ước hình thang có <em>đúng một</em> cặp cạnh đối song song, phản ví dụ này bị loại và mệnh đề đúng.</li>
        <li>H là trung điểm AC do BH là trung tuyến, và là trung điểm BD do \(HD=HB\) trên hai tia đối nhau. Vậy ABCD là hình bình hành. Tam giác ABC cân tại B, nên \(BA=BC\). Hình bình hành có hai cạnh kề bằng nhau là hình thoi.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 15 · Nhận ra hiệu hai bình phương</h3>
      <p>\((4-x)(4+x)=4^2-x^2=\boxed{16-x^2}\). Kiểm tra tại \(x=4\): có một nhân tử bằng 0, và \(16-4^2=0\).</p>
    </section>

    <section>${g8ThachKheGarden(900, 42)}</section>

    <section>
      <h3>Câu 17–18 · Dùng góc ở đáy và tia phân giác</h3>
      <p><strong>Câu 17.</strong> Vì hình thang cân, \(\angle D=\angle C=150^\circ\). Do \(AB\parallel CD\), hai góc A, D trong cùng phía theo cạnh AD bù nhau, nên \(\angle A=180^\circ-150^\circ=30^\circ\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở Câu 18?</strong> Cần biết AM để lấy AB trừ AM. Hãy tìm hai góc bằng nhau trong tam giác ADM: một góc đến từ tia phân giác, góc còn lại đến từ hai cạnh đối song song.</p></div>
      <p>Vì DM là tia phân giác của góc ADC, \(\angle ADM=\angle MDC\). Mặt khác \(AM\parallel DC\) nên \(\angle MDC=\angle AMD\) (so le trong). Tam giác ADM cân tại A, suy ra \(AM=AD=7{,}5\) cm. Vậy <strong>\(MB=15-7{,}5=7{,}5\) cm</strong>.</p>
    </section>

    <section>
      <h3>Câu 19 · Kiểm soát dấu khi chia và khi bỏ ngoặc</h3>
      <p><strong>a)</strong> Với \(x\ne0\), chia từng hạng tử trong ngoặc cho \(-3x^2\). Chú ý \(6x^2y^3:(-3x^2)=-2y^3\). Sau đó trừ \(4xy\):</p>
      \[\begin{aligned}&-x^2-2y^3+4xy-4xy\\&=\boxed{-x^2-2y^3}.\end{aligned}\]
      <p><strong>Đối chiếu:</strong> Bản chấm ghi đúng \(-2y^3\) ở dòng trung gian nhưng đổi thành \(+2y^3\) ở dòng kết quả. Thử \(x=y=1\) trong đề gốc cho \((3+6-12):(-3)-4=-3\), khớp \(-1-2\), không khớp \(-1+2\).</p>
      <p><strong>b)</strong> Khai triển \((x-2)^2=x^2-4x+4\) và \((x+3)(x-3)=x^2-9\). Sau khi đổi dấu cả hai hạng tử của tích thứ hai, vế trái là \(x^2-4x+4-x^2+9=-4x+13\). Giải \(-4x+13=-3\) được <strong>\(x=4\)</strong>. Thử lại: \((4-2)^2-(4+3)(4-3)=4-7=-3\).</p>
    </section>

    <section>${g8ThachKheGeometry("B", "A")}</section>
    ${g8ThachKheReciprocals()}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Khai triển \((7-x)(7+x)\), rồi kiểm tra tại \(x=7\).</li>
        <li>Giữ hình Câu 16. Nếu diện tích không trồng rau là 725 m² thì cạnh vườn dài bao nhiêu?</li>
        <li>Giữ hình Câu 20. Nếu BK dài 21 cm, BD dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(49-x^2\). Tại \(x=7\), cả tích và hiệu đều bằng 0.</li>
          <li>\(25x-150=725\) nên \(x=35\) m. Kiểm tra: \(35^2-20\cdot25=725\) m².</li>
          <li>\(BD=BK/3=7\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
