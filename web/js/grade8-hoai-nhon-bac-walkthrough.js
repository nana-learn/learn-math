// THCS Hoài Nhơn Bắc · Giữa kỳ I Toán 8 · Đề 1 và Đề 2.
function g8HoaiNhonBacMidpoints() {
  return String.raw`
    <figure class="exam-diagram">
      <svg viewBox="0 0 271 142" role="img" aria-label="Hình bình hành MNPQ, E là trung điểm MN và F là trung điểm PQ. Tô màu tứ giác MEFQ.">
        <path d="M68 45H152L113 113H29Z" fill="#e1f1eb" stroke="#096f70" stroke-width="2"/>
        <path d="M152 45H236L197 113H113" fill="none" stroke="#334d5b" stroke-width="1.7"/>
        <path d="M110 40v10 M194 40v10 M71 108v10 M155 108v10" stroke="#334d5b" stroke-width="1.3"/>
        <g fill="#183541" font-size="14" text-anchor="middle"><text x="68" y="34">M</text><text x="152" y="34">E</text><text x="236" y="34">N</text><text x="197" y="134">P</text><text x="113" y="134">F</text><text x="29" y="134">Q</text></g>
      </svg>
      <figcaption>E và F chia hai cạnh đối thành bốn đoạn bằng nhau. Các vạch không cho biết độ dài MQ.</figcaption>
    </figure>
    <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết các đoạn bằng nhau từ hai trung điểm, rồi kiểm tra điều kiện riêng của hình bình hành, hình thoi và hình vuông. Không dùng độ dài đo trên hình minh họa.</p></div>
  `;
}

function g8HoaiNhonBacTrapezoid(second) {
  const extraX = second ? 276 : 40;
  const iX = second ? 173 : 143;
  const iLabel = second ? 177 : 130;
  const baseExtension = second ? "M216 43H276" : "M40 43H100";
  const diagonals = second ? "M100 43 246 125 M70 125 276 43" : "M216 43 70 125 M246 125 40 43";
  const triangle = second ? "M216 43 246 125 276 43" : "M40 43 70 125 100 43";
  const description = second ? "AC và DE cắt nhau tại I; hai cạnh CB, CE của tam giác BEC bằng nhau." : "BD và CE cắt nhau tại I; hai cạnh DA, DE của tam giác AED bằng nhau.";
  return String.raw`
    <figure class="exam-diagram">
      <svg viewBox="0 0 316 151" role="img" aria-label="Hình thang cân ABCD. ${description}">
        <path d="M100 43H216L246 125H70Z ${baseExtension}" fill="none" stroke="#334d5b" stroke-width="1.8"/>
        <path d="${triangle}" fill="none" stroke="#096f70" stroke-width="2.3"/>
        <path d="${diagonals}" fill="none" stroke="#9b451c" stroke-width="1.6" stroke-dasharray="5 3"/>
        <g fill="#183541" font-size="14" text-anchor="middle"><text x="100" y="33">A</text><text x="216" y="33">B</text><text x="246" y="144">C</text><text x="70" y="144">D</text><text x="${extraX}" y="33">E</text><text x="${iLabel}" y="101">I</text></g>
        <g fill="#183541"><circle cx="100" cy="43" r="2.3"/><circle cx="216" cy="43" r="2.3"/><circle cx="246" cy="125" r="2.3"/><circle cx="70" cy="125" r="2.3"/><circle cx="${extraX}" cy="43" r="2.3"/><circle cx="${iX}" cy="84" r="2.3"/></g>
      </svg>
      <figcaption>Dựng E đối xứng với ${second ? "D" : "C"} qua I. Việc E thuộc đường thẳng AB là kết luận ở ý b.</figcaption>
    </figure>
  `;
}

function g8HoaiNhonBacGarden() {
  return String.raw`
    <section>
      <h3>Câu 22 · Trừ diện tích bồn hoa khỏi diện tích cả vườn</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 247 195" role="img" aria-label="Vườn hình vuông cạnh 20 mét, bồn hoa hình vuông ở giữa. Trên một cạnh ngang, hai đầu chừa cỏ mỗi bên x mét.">
          <path d="M54 31H190V167H54Z" fill="#d5eee5" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M80 57H164V141H80Z" fill="#fff" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M54 99H80 M164 99H190 M54 94V104 M80 94V104 M164 94V104 M190 94V104" fill="none" stroke="#096f70" stroke-width="1.5"/>
          <g fill="#183541" font-size="14" text-anchor="middle"><text x="122" y="22">20 m</text><text x="67" y="89">x</text><text x="177" y="89">x</text><text x="122" y="93">Bồn hoa</text><text x="122" y="118">20 − 2x</text><text x="122" y="187">Phần tô màu: thảm cỏ</text></g>
        </svg>
        <figcaption>Theo một đường ngang: phần cỏ bên trái, bồn hoa, phần cỏ bên phải có tổng chiều dài 20 m.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tìm cạnh bồn hoa trước. Phải bớt x ở <em>cả hai đầu</em> của cạnh dài 20 m, không phải chỉ bớt một lần.</p></div>
      <p>Cạnh bồn hoa là <strong>\(20-2x\) m</strong>. Để cả bồn hoa lẫn dải cỏ có kích thước dương, cần \(0&lt;x&lt;10\).</p>
      <p>Diện tích cả vườn là \(20^2=400\) m², còn diện tích bồn hoa là \((20-2x)^2\) m². Lấy hiệu:</p>
      \[\begin{aligned}
      S_{\text{cỏ}}&=400-(20-2x)^2\\
                  &=400-(400-80x+4x^2)\\
                  &=\boxed{80x-4x^2}\quad(\text{m}^2).
      \end{aligned}\]
      <p>Kiểm tra với \(x=2\): bồn hoa cạnh 16 m, nên còn \(400-256=144\) m² cỏ. Đa thức cũng cho \(160-16=144\). Không tính \(4(20x)\) rồi dừng: cách cộng bốn dải rộng x sẽ đếm trùng bốn góc.</p>
    </section>
  `;
}

function g8HoaiNhonBac1Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Hoài Nhơn Bắc · Mã 1</h2>
    <p>Làm đề trước rồi đối chiếu. Ở phần đúng–sai, hãy tự sửa mệnh đề sai. Ở phần hình, hãy ghi rõ đoạn nào là cạnh, đoạn nào là đường chéo của tứ giác đang xét.</p>

    <section>
      <h3>Câu 1–6 · Tách hệ số và phần biến</h3>
      <ol>
        <li><strong>B.</strong> \(-6x^2y\) là tích của một số với các biến có số mũ nguyên không âm. A và C có hai hạng tử không đồng dạng; D có x ở mẫu.</li>
        <li><strong>A.</strong> Trong \(-7x^2y^3\), hệ số là \(-7\), kể cả dấu trừ. Các số 2 và 3 là số mũ.</li>
        <li><strong>B.</strong> \(-3x^2y\) đồng dạng với \(\frac23x^2y\) vì cùng phần biến \(x^2y\). Hệ số không cần giống nhau.</li>
        <li><strong>D.</strong> Đếm \(x^2,\ 2xy,\ -yz,\ y,\ -1\): có năm hạng tử. Hằng số \(-1\) vẫn được tính; xy và yz không đồng dạng.</li>
        <li><strong>D.</strong> Chia hệ số \(12:3=4\), trừ các số mũ \(3-3=0\), \(4-1=3\). Thương là \(4y^3\); x không còn trong kết quả.</li>
        <li><strong>A.</strong> Phân phối \(2xy\) vào cả x lẫn \(-3y\): \(2xy(x-3y)=2x^2y-6xy^2\).</li>
      </ol>
    </section>

    <section>
      <h3>Câu 7–12 · Dùng đúng dấu hiệu nhận biết hình</h3>
      <ol start="7">
        <li><strong>A.</strong> Tổng bốn góc của tứ giác là \(360^\circ\), nên \(\angle D=360^\circ-70^\circ-80^\circ-100^\circ=110^\circ\).</li>
        <li><strong>A.</strong> O là trung điểm của mỗi đường chéo hình bình hành. Do đó \(AC=2OA=8\) cm, còn \(OB=BD/2=5\) cm. Một câu phải nhân đôi, một câu phải chia đôi.</li>
        <li><strong>Phương án “Hình thang cân”.</strong> Hình thang có hai đường chéo bằng nhau là hình thang cân. Đề in hai phương án cùng chữ D; chọn phương án cuối, không phải “Hình chữ nhật”.</li>
        <li><strong>B.</strong> Hai đường chéo bằng nhau vì là đường chéo hình chữ nhật và cắt nhau tại trung điểm mỗi đường vì hình chữ nhật là hình bình hành. Chúng không nhất thiết vuông góc.</li>
        <li><strong>C.</strong> Với hình bình hành, hai đường chéo bằng nhau cho hình chữ nhật, còn vuông góc cho hình thoi. Đủ cả hai điều kiện thì tên gọi cụ thể nhất là hình vuông.</li>
        <li><strong>C.</strong> Hình bình hành có hai đường chéo vuông góc là hình thoi. Hai cạnh đối song song đã là tính chất có sẵn; thêm điều đó không đủ.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 13 · Đúng – Sai – Đúng – Đúng</h3>
      <ol type="a">
        <li>Cộng hai hạng tử \(3x^2y\) được \(6x^2y\), giữ nguyên hai hạng tử còn lại của B. Vậy tổng in trong đề đúng.</li>
        <li>Trừ B thì phải đổi dấu <em>tất cả</em> các hạng tử của B. Hai hạng tử \(3x^2y\) triệt tiêu; kết quả đúng là \(A-B=2x^2y^3-4x^4y^2\).</li>
        <li>Nhân \(3x^2y\) với từng hạng tử của B theo thứ tự, được \(9x^4y^2\), \(-6x^4y^4\), \(12x^6y^3\). Tổng ba tích đúng như đề.</li>
        <li>Chia từng hạng tử của B cho \(3x^2y\) (với \(xy\ne0\)), được \(1\), \(-\frac23y^2\), \(\frac43x^2y\). Thương đúng như đề.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 14 · Đúng – Đúng – Sai – Sai</h3>
      ${g8HoaiNhonBacMidpoints()}
      <ol type="a">
        <li>Vì \(MN\parallel PQ\) và \(MN=PQ\), hai nửa \(ME=MN/2\), \(PF=PQ/2\) bằng nhau và song song.</li>
        <li>Tương tự \(ME=FQ\) và \(ME\parallel FQ\). Hai đoạn ấy là một cặp cạnh đối của MEFQ, nên MEFQ là hình bình hành.</li>
        <li>Góc M bằng \(90^\circ\) chỉ bảo đảm MEFQ là hình chữ nhật. Để là hình vuông còn cần \(ME=MQ\), tức \(MN=2MQ\). Vì vậy mệnh đề “khi và chỉ khi” thiếu điều kiện về cạnh.</li>
        <li>Muốn MEFQ là hình thoi cần \(ME=MQ\); số đo góc không quyết định hai độ dài đó. Ví dụ lấy \(MN=8\) cm và \(MQ=3\) cm, thì \(ME=4\) cm, khác MQ, dù góc M là \(120^\circ\) như đề.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 15–18 · Trả lời ngắn, kiểm tra trước khi điền</h3>
      <p><strong>Câu 15.</strong> \(2(-1)^2\cdot2-5(-1)\cdot2+1=4+10+1=15\).</p>
      <p><strong>Câu 16.</strong> Hai hạng tử chứa \(x^6y^3\) triệt tiêu. Hạng tử bậc cao nhất còn lại là \(-x^3y^3\), có bậc \(3+3=6\). Không lấy bậc 9 trước khi thu gọn.</p>
      <p><strong>Câu 17.</strong> Hai góc kề của hình bình hành có tổng \(180^\circ\). Lấy tổng trừ hiệu \(\angle A-\angle B=40^\circ\) được \(2\angle B=140^\circ\). Vậy \(\angle B=70^\circ\); góc A là \(110^\circ\), đúng cả tổng lẫn hiệu.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở Câu 18?</strong> Đề chỉ cho một đường chéo của hình thoi. Hãy xem đường chéo đó là cạnh đáy của một tam giác cân để tìm độ dài cạnh hình thoi.</p></div>
      <p><strong>Câu 18.</strong> \(\angle A=180^\circ-120^\circ=60^\circ\). Tam giác ABD cân tại A vì \(AB=AD\). Mỗi góc ở đáy bằng \((180^\circ-60^\circ)/2=60^\circ\). Tam giác ABD đều, nên \(AB=BD=4\) cm. Chu vi hình thoi là <strong>\(4\cdot4=16\) cm</strong>.</p>
    </section>

    <section>
      <h3>Câu 19–20 · Phân phối đủ, giữ dấu trừ</h3>
      <p><strong>Câu 19.</strong> Nhân \(3x^2y\) với cả ba hạng tử \(2x^2,\ -xy,\ 1\). Cộng số mũ cùng cơ số trong từng tích:</p>
      \[M=6x^4y-3x^3y^2+3x^2y.\]
      <p>Thử \(x=y=1\): đề gốc cho \(3(2-1+1)=6\), kết quả cũng cho \(6-3+3=6\).</p>
      <p><strong>Câu 20.</strong> \((x+2)(x-2)=x^2-4\). Phần \(-x(4+x)\) là \(-4x-x^2\). Hai hạng tử bậc hai triệt tiêu, nên <strong>\(N=-4x-4\)</strong>. Thử \(x=0\) thu được \(-4\) ở cả hai dạng.</p>
    </section>

    <section>
      <h3>Câu 21 · Dùng trung điểm để dựng hình bình hành</h3>
      ${g8HoaiNhonBacTrapezoid(false)}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong tứ giác BEDC, hai đường chéo là BD và EC. Điểm I có vai trò gì trên cả hai đoạn?</p></div>
      <p><strong>a)</strong> I là trung điểm BD theo đề. E nằm trên tia đối của tia IC và \(IE=IC\), nên I cũng là trung điểm EC. Hai đường chéo BD và EC cắt nhau tại trung điểm mỗi đường; vậy <strong>BEDC là hình bình hành</strong>.</p>
      <p><strong>b)</strong> Từ BEDC suy ra \(BE\parallel DC\). AB cũng song song DC; qua B chỉ có một đường thẳng song song với DC, nên E, A, B thẳng hàng. Hơn nữa \(DE=BC\) vì BEDC là hình bình hành và \(BC=AD\) vì ABCD là hình thang cân. Vậy \(DE=AD\), tức <strong>tam giác AED cân tại D</strong>.</p>
    </section>

    ${g8HoaiNhonBacGarden()}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Chia \(18x^4y^5\) cho \(6x^4y^2\) với \(xy\ne0\).</li>
        <li>Hai góc kề A, B của hình bình hành có \(\angle A-\angle B=30^\circ\). Tính góc B.</li>
        <li>Giữ khu vườn ở Câu 22. Nếu dải cỏ rộng 3 m, diện tích thảm cỏ bằng bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Thương bằng \(3y^3\) vì x có cùng số mũ 4 trong số bị chia và số chia.</li>
          <li>\(2\angle B=180^\circ-30^\circ=150^\circ\), nên \(\angle B=75^\circ\).</li>
          <li>Bồn hoa cạnh \(20-2\cdot3=14\) m. Phần cỏ có diện tích \(400-14^2=204\) m².</li>
        </ol>
      </details>
    </section>
  `;
}

function g8HoaiNhonBac2Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Hoài Nhơn Bắc · Mã 2</h2>
    <p>Làm đề trước rồi đối chiếu. Câu 14(c) và Câu 19 có kết quả khác hướng dẫn chấm: lời giải dùng phản ví dụ và phép thử để chỉ ra chỗ sai, không sửa đề gốc.</p>

    <section>
      <h3>Câu 1–6 · Đọc cả dấu và số mũ</h3>
      <ol>
        <li><strong>D.</strong> \(-6x^2y\) là đơn thức. Hai phương án in chữ C đều không đúng: \(x^2-2y\) có hai hạng tử, còn \(1/x+y\) có x ở mẫu.</li>
        <li><strong>B.</strong> \(-x^2y^3=(-1)x^2y^3\), nên hệ số là \(-1\), không phải 1.</li>
        <li><strong>C.</strong> \(-x^2y^3\) có cùng phần biến \(x^2y^3\) với đơn thức đề cho. Không cần giữ hệ số \(\frac23\).</li>
        <li><strong>C.</strong> \(x^2,\ 2xy,\ -y,\ 1\) có phần biến khác nhau, nên đa thức đã thu gọn có bốn hạng tử.</li>
        <li><strong>A.</strong> \(12:3=4\), \(x^{3-2}=x\), \(y^{4-1}=y^3\). Kết quả \(4xy^3\); lưu ý số chia chỉ chứa \(x^2\), không phải \(x^3\).</li>
        <li><strong>C.</strong> Nhân \(2xy\) với x rồi với \(+3y\), được \(2x^2y+6xy^2\).</li>
      </ol>
    </section>

    <section>
      <h3>Câu 7–12 · Phân biệt hai đường chéo bằng nhau và vuông góc</h3>
      <ol start="7">
        <li><strong>D.</strong> \(\angle D=360^\circ-(60^\circ+80^\circ+100^\circ)=120^\circ\).</li>
        <li><strong>B.</strong> Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường, nên \(AC=2OA=8\) cm và \(OB=BD/2=5\) cm.</li>
        <li><strong>C.</strong> Hình thang có hai góc kề cùng một đáy bằng nhau là hình thang cân. Không cần có góc vuông.</li>
        <li><strong>A.</strong> Hai đường chéo hình thoi vuông góc. Chúng cắt nhau tại trung điểm mỗi đường, nhưng không nhất thiết bằng nhau; vì vậy B sai.</li>
        <li><strong>B.</strong> Với hình bình hành, hai đường chéo vuông góc đủ để kết luận là hình thoi. Chưa đủ để kết luận hình vuông.</li>
        <li><strong>C.</strong> Một góc vuông của hình bình hành kéo theo cả bốn góc vuông: góc kề bù, góc đối bằng nhau. Khi đó là hình chữ nhật.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 13 · Sai – Sai – Đúng – Đúng</h3>
      <ol type="a">
        <li>Trong \(A+B\), \(2xy\) và \(-2xy\) triệt tiêu. Tổng đúng là \(3x^2y-2x^2y^3\), không có \(-4xy\).</li>
        <li>Đổi dấu mọi hạng tử của B rồi mới cộng với A, được \(A-B=4xy-3x^2y+2x^2y^3\).</li>
        <li>Phân phối \(2xy\) vào cả ba hạng tử của B, được \(6x^3y^2-4x^3y^4-4x^2y^2\), đúng như đề.</li>
        <li>Với \(xy\ne0\), chia từng hạng tử của B cho \(2xy\), được \(\frac32x\), \(-xy^2\) và \(-1\). Thương đúng như đề.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 14 · Đúng – Sai – Sai – Sai</h3>
      ${g8HoaiNhonBacMidpoints()}
      <ol type="a">
        <li>\(ME=MN/2=PQ/2=PF\); ME và PF song song vì nằm trên hai cạnh đối song song của MNPQ.</li>
        <li>\(ME\parallel FQ\) và \(ME=FQ\), nên MEFQ là hình bình hành. Nhưng đề không cho \(ME=MQ\), nên <em>không luôn</em> là hình thoi. Chẳng hạn \(MN=8\) cm và \(MQ=3\) cm thì \(ME=4\) cm, khác MQ.</li>
        <li><strong>Sai, dù bản chấm ghi Đúng.</strong> Hình bình hành MEFQ là hình thoi khi và chỉ khi \(ME=MQ\), tức \(MN=2MQ\), chứ không phụ thuộc việc góc M có vuông không. Lấy \(MN=8\) cm, \(MQ=4\) cm và \(\angle M=120^\circ\) như đề: MEFQ là hình thoi dù góc M không vuông. Ngược lại, góc vuông mà hai cạnh kề khác nhau chỉ cho hình chữ nhật.</li>
        <li>Mệnh đề “luôn luôn” sai: ví dụ ở ý b đã cho một hình không phải hình thoi. Muốn có hình thoi vẫn phải thêm điều kiện về độ dài hai cạnh kề.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 15–18 · Thay số, tìm bậc và tính góc có kiểm tra</h3>
      <p><strong>Câu 15.</strong> \(2\cdot1^2(-2)-5\cdot1(-2)+1=-4+10+1=7\). Hai hạng tử chứa biến có dấu khác nhau.</p>
      <p><strong>Câu 16.</strong> Hai hạng tử chứa \(x^6y^3\) triệt tiêu. So sánh \(-x^2y^3\) bậc 5 và \(3x^5y\) bậc 6 với các hạng tử còn lại. Bậc cần tìm là <strong>6</strong>.</p>
      <p><strong>Câu 17.</strong> \(\angle A+\angle B=180^\circ\) và \(\angle A-\angle B=60^\circ\). Cộng hai đẳng thức cho \(2\angle A=240^\circ\), nên \(\angle A=120^\circ\). Kiểm tra: \(\angle B=60^\circ\), hiệu đúng bằng \(60^\circ\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở Câu 18?</strong> Đường chéo AC là đáy của tam giác cân ABC. Tìm góc ở đỉnh B của tam giác đó bằng tính chất hai góc kề bù của hình thoi.</p></div>
      <p><strong>Câu 18.</strong> \(\angle B=180^\circ-120^\circ=60^\circ\). Do \(AB=BC\), tam giác ABC cân tại B; mỗi góc ở đáy bằng \((180^\circ-60^\circ)/2=60^\circ\). Vậy tam giác ABC đều, nên \(AB=AC=6\) cm. Chu vi là <strong>\(4\cdot6=24\) cm</strong>.</p>
    </section>

    <section>
      <h3>Câu 19–20 · Giữ nguyên dấu in trong đề</h3>
      <p><strong>Câu 19.</strong> Nhân \(3xy^2\) lần lượt với \(2x^2\), \(+xy\) và \(-1\):</p>
      \[M=\boxed{6x^3y^2+3x^2y^3-3xy^2}.\]
      <p><strong>Đối chiếu:</strong> Bản chấm đảo dấu của hai tích sau. Có thể bắt lỗi bằng cách thử \(x=1,\ y=2\): đề gốc cho \(12(2+2-1)=36\), đúng bằng \(24+24-12\); biểu thức trong bản chấm cho \(24-24+12=12\).</p>
      <p><strong>Câu 20.</strong> \((x+3)(x-3)=x^2-9\), còn \(-x(6+x)=-6x-x^2\). Cộng lại được <strong>\(N=-6x-9\)</strong>. Thử \(x=3\): tích đầu bằng 0, nên \(N=-3(6+3)=-27\), đúng với dạng rút gọn.</p>
    </section>

    <section>
      <h3>Câu 21 · Chọn đúng đường chéo sau khi đổi cách dựng E</h3>
      ${g8HoaiNhonBacTrapezoid(true)}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Lần này I nằm trên AC. Đọc thứ tự AECD để nhận ra cặp đường chéo cần dùng, không lấy BD từ mã đề 1.</p></div>
      <p><strong>a)</strong> I là trung điểm AC theo đề. E nằm trên tia đối của tia ID và \(IE=ID\), nên I là trung điểm DE. Hai đường chéo AC và DE cắt nhau tại trung điểm mỗi đường, suy ra <strong>AECD là hình bình hành</strong>.</p>
      <p><strong>b)</strong> \(AE\parallel CD\) vì AECD là hình bình hành; \(AB\parallel CD\) theo giả thiết. Hai đường thẳng cùng đi qua A và cùng song song CD phải trùng nhau. Vậy A, B, E thẳng hàng. Mặt khác \(CE=AD\) trong hình bình hành AECD và \(AD=BC\) trong hình thang cân ABCD. Suy ra \(CE=BC\), nên <strong>tam giác BEC cân tại C</strong>.</p>
    </section>

    ${g8HoaiNhonBacGarden()}

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Khai triển \(2xy^2(x^2+xy-2)\) và thử tại \(x=y=1\).</li>
        <li>Giữ cách dựng E và F ở Câu 14. Nếu \(MN=14\) cm, \(MQ=7\) cm và \(\angle M=100^\circ\), MEFQ là hình gì?</li>
        <li>Giữ khu vườn ở Câu 22. Nếu dải cỏ rộng 4 m, diện tích thảm cỏ bằng bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(2x^3y^2+2x^2y^3-4xy^2\). Tại \(x=y=1\), cả hai dạng đều bằng 0.</li>
          <li>\(ME=MN/2=7=MQ\), nên hình bình hành MEFQ là hình thoi. Góc M không vuông, nên không phải hình vuông.</li>
          <li>Bồn hoa cạnh \(20-2\cdot4=12\) m. Diện tích cỏ là \(400-144=256\) m².</li>
        </ol>
      </details>
    </section>
  `;
}
