// THCS Đồng Hỷ · Đề giữa kỳ I Toán 8 · 2026–2027.
function g8DongHyWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đồng Hỷ</h2>
    <p>Hãy tự làm trước rồi đối chiếu. Khi bỏ ngoặc, kiểm tra dấu của từng hạng tử. Khi chứng minh góc vuông ở Câu 17, hãy tìm hai góc phụ nhau trước thay vì suy ra từ hình vẽ.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4: Nhìn phần biến và dấu trước ngoặc</h3>
      <ol>
        <li><strong>A.</strong> \(12x^2y\) là tích của một số với các biến có số mũ nguyên không âm. B có hai hạng tử, C có phép chia cho x, còn D khai triển thành \(xy+x\), không phải đơn thức.</li>
        <li><strong>D.</strong> \(3x^2y\) có cùng phần biến \(x^2y\) với \(-\frac35x^2y\). Cùng hệ số như phương án C không đủ: phần biến ở đó là \(xy^2\).</li>
        <li><strong>C.</strong> Đổi dấu <em>cả hai</em> hạng tử trong ngoặc thứ hai: \((x+y)-(3x-y)=x+y-3x+y=-2x+2y\).</li>
        <li><strong>A.</strong> \(4y^2=(2y)^2\), còn hạng tử giữa là \(-2\cdot x\cdot2y\). Vậy biểu thức bằng \((x-2y)^2\), không phải bình phương của tổng.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8: Đọc đúng số mũ, dấu trừ và hình vẽ</h3>
      <ol start="5">
        <li><strong>C.</strong> Bậc của \(2x^3yz^2\) là \(3+1+2=6\). y không ghi số mũ thì hiểu là mũ 1; hệ số 2 không được cộng vào bậc.</li>
        <li><strong>C.</strong> Hai hệ số âm nhân nhau cho \((-2)(-\frac12)=1\). Phần biến là \(x\cdot x^2\cdot y=x^3y\), nên kết quả là \(x^3y\).</li>
        <li><strong>B.</strong> \((\frac12x-y)^2=\frac14x^2-xy+y^2\). Đề đã in dấu trừ trước chỗ trống, nên điền \(xy\), không điền \(-xy\).</li>
        <li><strong>A.</strong> Hình 1 là tứ giác lồi: với mỗi đường thẳng chứa một cạnh, hai đỉnh còn lại đều nằm về cùng một phía. Hình 2 có hai cạnh cắt nhau; Hình 3 có B, C, D thẳng hàng; Hình 4 bị lõm tại C.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 9–12: Dùng dấu hiệu đủ để kết luận</h3>
      <ol start="9">
        <li><strong>C.</strong> Tổng bốn góc của tứ giác bằng \(360^\circ\), nên \(\angle D=360^\circ-(50^\circ+120^\circ+120^\circ)=70^\circ\).</li>
        <li><strong>D.</strong> Tứ giác có hai cặp góc đối bằng nhau là hình bình hành. Chỉ hai góc bằng nhau hoặc chỉ hai góc vuông thì chưa đủ; hình thang vuông không phải hình chữ nhật là một phản ví dụ.</li>
        <li><strong>D.</strong> Hình thang có hai góc kề một đáy bằng nhau là hình thang cân. Đề không cho các góc đó bằng \(90^\circ\).</li>
        <li><strong>C.</strong> Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật, chưa chắc là hình vuông. Hình chữ nhật \(3\times4\) có hai đường chéo cùng dài 5 nhưng hai cạnh kề khác nhau. Trong D, đường chéo chia góc vuông thành hai góc \(45^\circ\), tạo một tam giác vuông cân, nên hai cạnh kề bằng nhau và đủ để kết luận hình vuông.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 13 · Phân phối khi nhân, chia từng hạng tử khi chia</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với phép nhân, không bỏ sót hạng tử nào trong ngoặc. Với phép chia cho đơn thức, chia cả ba hạng tử và giữ dấu của từng hạng tử.</p></div>
      <p><strong>a)</strong> Nhân \(2x^2\) lần lượt với \(x^2y\) và \(-4y^2\):</p>
      \[2x^2(x^2y-4y^2)=2x^4y-8x^2y^2.\]
      <p><strong>b)</strong> Có bốn tích. Viết \(x(x^2-5)+y(x^2-5)\), rồi khai triển:</p>
      \[\begin{aligned}&(x+y)(x^2-5)\\&=x^3-5x+x^2y-5y.\end{aligned}\]
      <p><strong>c)</strong> Với \(xy\ne0\), chia hệ số cho 3 và trừ số mũ theo từng biến:</p>
      \[\begin{aligned}
      6x^4y^2:3x^2y &= 2x^2y,\\
      -9x^2y^2:3x^2y &= -3y,\\
      -3x^3y^4:3x^2y &= -xy^3.
      \end{aligned}\]
      <p>Thương là <strong>\(2x^2y-3y-xy^3\)</strong>. Nhân thương với \(3x^2y\) sẽ thu lại đúng ba hạng tử của số bị chia.</p>
    </section>

    <section>
      <h3>Câu 14 · Đổi kích thước trước khi tính diện tích</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tăng 2 m và giảm 3 m là thay đổi hai cạnh, không phải cộng 2 rồi trừ 3 vào diện tích. Viết hai độ dài mới trước khi nhân.</p></div>
      <p><strong>a)</strong> Diện tích ban đầu là \(xy\) m².</p>
      <p><strong>b)</strong> Hai cạnh mới là \(x+2\) m và \(y-3\) m. Cần \(y&gt;3\) để chiều rộng mới dương. Đa thức diện tích là:</p>
      \[\begin{aligned}S&=(x+2)(y-3)\\&=xy-3x+2y-6\;(\text{m}^2).\end{aligned}\]
      <p>Khi \(x=10,\ y=4\), cách nhanh là tính theo kích thước mới: \(12\cdot1=\boxed{12\text{ m}^2}\). Thay vào dạng khai triển cũng cho \(40-30+8-6=12\).</p>
    </section>

    <section>
      <h3>Câu 15 · Phân biệt P + Q và Q − P</h3>
      <p><strong>a)</strong> Trong tổng, hệ số của \(x^3\) là \(2+1=3\), hệ số của \(x^2y\) là \(1-2=-1\); hai hạng tử chứa \(xy^2\) triệt tiêu. Hằng số là \(5-6=-1\). Vậy <strong>\(P+Q=3x^3-x^2y-1\)</strong>.</p>
      <p><strong>b)</strong> Từ \(Q=P+N\) suy ra \(N=Q-P\), không phải \(P-Q\). Giữ thứ tự này rồi đổi dấu toàn bộ P:</p>
      \[\begin{aligned}
      N &= (1-2)x^3+(-2-1)x^2y\\
        &\quad+(1-(-1))xy^2+(-6-5)\\
        &=\boxed{-x^3-3x^2y+2xy^2-11}.
      \end{aligned}\]
      <p><strong>Kiểm tra:</strong> Cộng lại với P cho các hệ số \(2-1=1\), \(1-3=-2\), \(-1+2=1\) và \(5-11=-6\), đúng với Q.</p>
    </section>

    <section>
      <h3>Câu 16 · Đọc các kí hiệu, không đo trên hình</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 214 143" role="img" aria-label="Tứ giác ABCD có một cung ở góc A và C, hai cung ở góc B và D, một vạch trên mỗi cạnh AB và BC.">
          <path d="M83 31H183L123 111H23Z" fill="#e8f4ef" stroke="#334d5b" stroke-width="2"/>
          <path d="M71 47A20 20 0 0 0 103 31 M135 95A20 20 0 0 0 103 111 M169 31A14 14 0 0 0 174.6 42.2 M162 31A21 21 0 0 0 170.4 47.8 M37 111A14 14 0 0 0 31.4 99.8 M44 111A21 21 0 0 0 35.6 94.2 M133 26V36 M149 68 157 74" fill="none" stroke="#096f70" stroke-width="1.5"/>
          <g fill="#183541" font-size="14"><text x="76" y="23">A</text><text x="187" y="29">B</text><text x="126" y="130">C</text><text x="11" y="130">D</text></g>
        </svg>
        <figcaption>Cung giống nhau chỉ góc bằng nhau. Hai dấu gạch ở AB và BC cho biết đó là hai cạnh bằng nhau.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hãy ghi riêng hai dữ kiện: hai cặp góc đối bằng nhau và hai cạnh kề bằng nhau. Dùng dữ kiện về góc trước để nhận ra hình bình hành.</p></div>
      <p>Từ hình vẽ, \(\angle A=\angle C\) và \(\angle B=\angle D\), nên ABCD là hình bình hành theo dấu hiệu hai cặp góc đối bằng nhau. Lại có \(AB=BC\). Hai cạnh kề bằng nhau trong hình bình hành kéo theo cả bốn cạnh bằng nhau. Vậy <strong>ABCD là hình thoi</strong>. Đề không cho góc vuông để kết luận hình vuông.</p>
    </section>

    <section>
      <h3>Câu 17(a–b) · Nhận ra hình chữ nhật và trung tuyến ứng với cạnh huyền</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 246 172" role="img" aria-label="Tam giác ABC vuông tại A, H là chân đường cao trên BC, M là trung điểm BC. ADHP là hình chữ nhật; hai đường chéo AH và DP gặp nhau tại O. AM cắt DP tại N.">
          <path d="M58 22V142H218Z" fill="none" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M58 65.2H115.6V142" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M58 142 115.6 65.2 M58 65.2 115.6 142" fill="none" stroke="#9b451c" stroke-width="1.5"/>
          <path d="M58 142 138 82" fill="none" stroke="#096f70" stroke-width="1.7" stroke-dasharray="5 3"/>
          <path d="M58 133H67V142 M109.6 73.2 117.6 79.2 123.6 71.2" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="43" y="156">A</text><text x="46" y="19">B</text><text x="223" y="149">C</text><text x="41" y="68">D</text><text x="111" y="159">P</text><text x="118" y="59">H</text><text x="140" y="77">M</text><text x="72" y="104">O</text><text x="98" y="120">N</text></g>
          <g fill="#183541"><circle cx="58" cy="142" r="2.4"/><circle cx="58" cy="22" r="2.4"/><circle cx="218" cy="142" r="2.4"/><circle cx="58" cy="65.2" r="2.4"/><circle cx="115.6" cy="142" r="2.4"/><circle cx="115.6" cy="65.2" r="2.4"/><circle cx="138" cy="82" r="2.4"/><circle cx="86.8" cy="103.6" r="2.4"/><circle cx="94.864" cy="114.352" r="2.4"/></g>
        </svg>
        <figcaption>Đọc O là giao điểm của AH và DP; đọc N là giao điểm của AM và DP. Hai điểm có vai trò khác nhau trong lời giải.</figcaption>
      </figure>
      <p><strong>a)</strong> Vì D nằm trên AB và P nằm trên AC, \(AD\parallel HP\), \(DH\parallel AP\) theo cách kẻ. Vậy ADHP là hình bình hành. Góc DAP vuông, nên ADHP là hình chữ nhật. Hai đường chéo của hình chữ nhật bằng nhau, tức <strong>\(AH=DP\)</strong>.</p>
      <p><strong>b)</strong> M là trung điểm cạnh huyền BC của tam giác vuông ABC, nên \(AM=BM=CM=BC/2\). Đặc biệt \(AM=CM\), do đó <strong>tam giác MAC cân tại M</strong>. Không có dữ kiện để khẳng định nó luôn là tam giác đều.</p>
    </section>

    <section>
      <h3>Câu 17(c) · Chuyển hai góc cần cộng sang tam giác AHC</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Để chứng minh tam giác APN vuông tại N, hãy tìm cách chứng minh \(\angle NAP+\angle APN=90^\circ\). Dùng một tam giác cân cho mỗi góc.</p></div>
      <ol>
        <li>Vì N nằm trên AM và P nằm trên AC, \(\angle NAP=\angle MAC\). Tam giác MAC cân tại M, nên \(\angle MAC=\angle ACM=\angle ACH\) (M và H cùng nằm trên tia CB).</li>
        <li>O là trung điểm của hai đường chéo bằng nhau AH và DP, nên \(OA=OP\). Tam giác AOP cân tại O cho \(\angle APO=\angle PAO\). Hai tia PN và PO cùng hướng về D trên đoạn PD, nên \(\angle APN=\angle APO=\angle PAO=\angle CAH\).</li>
        <li>Trong tam giác AHC, \(AH\perp HC\) nên \(\angle ACH+\angle CAH=90^\circ\). Thay vào hai kết quả trên, được \(\angle NAP+\angle APN=90^\circ\). Do đó \(\angle ANP=90^\circ\), tức <strong>tam giác APN vuông tại N</strong>.</li>
      </ol>
      <p>Hình minh họa vẽ O và N khác nhau. Nếu \(AB=AC\), đường cao và trung tuyến trùng nhau, nên \(O=N\); các đẳng thức góc trên vẫn dùng được.</p>
    </section>

    <section>
      <h3>Câu 18 · Hoàn thành bình phương trước khi tính lũy thừa</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hạng tử \(-6xy\) gợi ý \((x-3y)^2\). Trừ phần bình phương này khỏi vế trái, rồi xem phần còn lại ghép được thành những bình phương nào.</p></div>
      <p>Sau khi lấy ra \((x-3y)^2=x^2-6xy+9y^2\), phần còn lại là \(x^2-6x+y^2-2y+10\). Tách \(10=9+1\) để hoàn thành hai bình phương. Phương trình trở thành:</p>
      \[\begin{aligned}&(x-3y)^2+(x-3)^2\\&\quad+(y-1)^2=0.\end{aligned}\]
      <p>Ba số hạng đều không âm, nên mỗi bình phương phải bằng 0. Từ hai bình phương cuối, \(x=3\), \(y=1\). Thử lại: \(x-3y=0\), và mẫu \(x=3\) khác 0.</p>
      \[\begin{aligned}A&=\frac{(3+1-4)^{2026}-1^{2026}}3\\&=\frac{0-1}3=\boxed{-\frac13}.\end{aligned}\]
      <p>Số mũ 2026 không làm mất dấu trừ: đề lấy \(0^{2026}\) <em>trừ</em> \(1^{2026}\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Khai triển \((2x-3y)^2\). Hạng tử xy mang dấu gì?</li>
        <li>Giữ cách đổi kích thước ở Câu 14. Nếu \(x=12\), \(y=5\), diện tích mới bằng bao nhiêu?</li>
        <li>Tìm x và y biết \(2x^2+10y^2-6xy-12x-4y+40=0\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(4x^2-12xy+9y^2\). Hạng tử giữa mang dấu trừ vì đây là bình phương của một hiệu.</li>
          <li>Hai cạnh mới là 14 m và 2 m, nên diện tích là 28 m².</li>
          <li>Vế trái bằng \((x-3y)^2+(x-6)^2+(y-2)^2\). Mỗi bình phương phải bằng 0, nên \(x=6,\ y=2\); thử lại \(x-3y=0\).</li>
        </ol>
      </details>
    </section>
  `;
}
