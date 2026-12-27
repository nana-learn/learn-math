// Đề cuối kỳ I THCS Ngọc Thụy, Toán 7, mã T7-CK1-711. PDF gốc chỉ có đề thi.
function g7NgocThuyWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngọc Thụy · T7-CK1-711</h2>
    <p>Hãy tự làm đề trước, rồi đọc khung <strong>Bắt đầu từ đâu?</strong> và thử viết dòng tiếp theo. PDF gốc không kèm hướng dẫn chấm. Ở Bài 4.2(c), lời giải xét cả hai vị trí của G vì đề chưa chỉ rõ G nằm về phía nào của F.</p>

    <section>
      <h3>Bài 1 · Chọn cách nhóm trước khi tính</h3>
      <h4>a) Ghép hai phân số cùng mẫu 13</h4>
      <p>Đổi chỗ các hạng tử nhưng giữ dấu trừ trước \(\frac2{13}\):</p>
      \[\left(\frac{15}{13}-\frac2{13}\right)+\frac73=1+\frac73=\frac{10}{3}.\]
      <h4>b) Tính căn và lũy thừa trước</h4>
      <p>\(\sqrt{\frac{16}{49}}=\frac47\) vì \(\frac47\) không âm và bình phương của nó bằng \(\frac{16}{49}\). Vì số mũ 3 lẻ, \(\left(-\frac12\right)^3=-\frac18\). Hai hạng tử mẫu 8 cộng thành \(-1\):</p>
      \[\frac47-\frac18-\frac78=\frac47-1=-\frac37.\]
      <h4>c) Đặt thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai tích có thừa số \(\frac{13}{25}\), còn \(39{,}1+60{,}9=100\). Đặt thừa số chung để tận dụng tổng tròn này.</p></div>
      \[\begin{aligned}&(-39{,}1-60{,}9)\cdot\frac{13}{25}\\&=-100\cdot\frac{13}{25}\\&=-4\cdot13=-52.\end{aligned}\]
      <p>Kiểm tra dấu: tích thứ nhất âm, rồi còn trừ một tích dương, nên kết quả phải âm.</p>
      <h4>d) Tính trong dấu giá trị tuyệt đối trước</h4>
      <p>\(-\frac34+1=\frac14&gt;0\), vậy \(\left|-\frac34+1\right|=\frac14\). Ghép \(\frac14\) với \(\frac1{20}\) trước vì 20 chia hết cho 4:</p>
      \[\begin{aligned}&\frac14+\frac1{20}-\frac17\\&=\frac{5+1}{20}-\frac17=\frac3{10}-\frac17\\&=\frac{21-10}{70}=\frac{11}{70}.\end{aligned}\]
    </section>

    <section>
      <h3>Bài 2 · Cô lập ẩn rồi thay ngược để kiểm tra</h3>
      <h4>a) Giữ nguyên ngoặc cho đến khi tìm được x − 3</h4>
      <p>Vế phải bằng \((-4)\cdot\frac78=-\frac72\). Nhân <em>cả hai vế</em> với 3, được \(x-3=-\frac{21}{2}\). Cộng 3 vào hai vế:</p>
      \[x=-\frac{21}{2}+\frac62=-\frac{15}{2}.\]
      <p>Thử lại: \(\frac13\left(-\frac{15}{2}-3\right)=-\frac72\), đúng bằng vế phải.</p>
      <h4>b) Tìm tỉ số chung từ tổng đã cho</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\frac x7=\frac y5=k\) nghĩa là x có 7 phần, y có 5 phần. Tổng 24 ứng với 12 phần.</p></div>
      <p>Thay \(x=7k\), \(y=5k\) vào \(x+y=24\): \(12k=24\), nên \(k=2\). Do đó <strong>\(x=14\)</strong> (và \(y=10\)). Thử cả hai điều kiện: \(14/7=10/5=2\) và \(14+10=24\).</p>
      <h4>c) Xét cả hai dấu trong giá trị tuyệt đối</h4>
      <p>Cộng \(\frac13\) vào hai vế để được \(|5x-2|=\frac12+\frac13=\frac56\). Có hai trường hợp:</p>
      <ul>
        <li>\(5x-2=\frac56\), nên \(5x=\frac{17}{6}\) và \(x=\frac{17}{30}\).</li>
        <li>\(5x-2=-\frac56\), nên \(5x=\frac76\) và \(x=\frac7{30}\).</li>
      </ul>
      <p><strong>Thử lại:</strong> Hai nghiệm làm \(5x-2\) lần lượt bằng \(\frac56\) và \(-\frac56\). Lấy giá trị tuyệt đối rồi trừ \(\frac13\) đều được \(\frac12\).</p>
    </section>

    <section>
      <h3>Bài 3 · Dùng hiệu số phần vì đề cho chênh lệch</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 18 cây là phần 7C <em>nhiều hơn</em> 7B, không phải tổng của ba lớp. Lấy 10 phần trừ 7 phần để biết 18 cây ứng với bao nhiêu phần.</p></div>
      <p>Gọi \(k\) là số cây của một phần. Ba lớp trồng lần lượt \(6k,7k,10k\) cây. Ta có \(10k-7k=18\), nên \(k=18:3=6\).</p>
      <p>Vậy 7A trồng <strong>36 cây</strong>, 7B <strong>42 cây</strong>, 7C <strong>60 cây</strong>. Kiểm tra: \(60-42=18\), và chia cả ba số cho 6 được đúng tỉ lệ \(6:7:10\).</p>
    </section>

    <section>
      <h3>Bài 4.1 · Tính góc đỉnh của tam giác</h3>
      <p>Tổng ba góc trong tam giác MNP bằng \(180^\circ\). Hai góc tại N và P mỗi góc \(50^\circ\), nên:</p>
      \[\angle NMP=180^\circ-50^\circ-50^\circ=80^\circ.\]
      <p>Hai góc ở đáy bằng nhau cho biết tam giác cân, không cho biết tam giác đều. Dùng số đo trong đề thay vì ước lượng từ ảnh biển báo.</p>
    </section>

    <section>
      <h3>Bài 4.2(a–b) · Dùng AB để chứng minh song song, rồi dùng EF để chuyển góc</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 310 158" role="img" aria-label="m và n lần lượt đi qua A và B, cùng vuông góc với AB. Đường chéo x cắt m tại E và n tại F. E1 và F1 nằm dưới các đường ngang, bên trái x">
          <path d="M22 47H288 M22 112H288 M66 15V145 M165 146 257 14" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M66 58H77V47 M66 101H77V112" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M212 47A22 22 0 0 0 221.4 65 M166.5 112A22 22 0 0 0 175.9 130" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="24" y="40">m</text><text x="24" y="105">n</text><text x="261" y="20">x</text>
            <text x="48" y="42">A</text><text x="48" y="107">B</text><text x="234" y="42">E</text><text x="192" y="129">F</text>
            <text x="81" y="63">A₁</text><text x="81" y="106">B₁</text><text x="81" y="129">B₂</text>
            <text x="195" y="67" fill="#096f70">E₁</text><text x="151" y="131" fill="#096f70">F₁</text>
          </g>
          <g fill="#183541"><circle cx="66" cy="47" r="3"/><circle cx="66" cy="112" r="3"/><circle cx="234" cy="47" r="3"/><circle cx="188.7" cy="112" r="3"/></g>
        </svg>
        <figcaption>B₁ và B₂ kề bù tại B. E₁ và F₁ nằm ở cùng vị trí tương ứng tại E và F.</figcaption>
      </figure>
      <h4>a) Tính góc B₂</h4>
      <p>Vì \(n\perp AB\) tại B, góc \(B_1=90^\circ\). Góc \(B_2\) kề bù với \(B_1\), nên <strong>\(B_2=180^\circ-90^\circ=90^\circ\)</strong>. Ý này không cần biết \(m\parallel n\).</p>
      <h4>b) Chứng minh m song song n rồi tính F₁</h4>
      <p>Hai đường thẳng phân biệt m và n cùng vuông góc với AB nên <strong>\(m\parallel n\)</strong>. Đường x cắt chúng tại E và F. Góc \(E_1\) và \(F_1\) đồng vị (đều ở dưới đường ngang, cùng phía đối với x), nên <strong>\(F_1=E_1=55^\circ\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.2(c) · So sánh cạnh đối diện với góc và kiểm tra vị trí G</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 330 149" role="img" aria-label="Hai cách chọn G trên n: G trái ở bên trái F, G phải ở bên phải F. Hai góc tại G đều bằng 40 độ">
          <path d="M22 29H308 M22 115H308 M172 29 111.8 115" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M172 29 69.5 115 M172 29 274.5 115" fill="none" stroke="#096f70" stroke-width="2" stroke-dasharray="5 3"/>
          <path d="M91.5 115A22 22 0 0 0 86.4 100.9 M252.5 115A22 22 0 0 1 257.6 100.9" fill="none" stroke="#096f70" stroke-width="1.5"/>
          <g fill="#183541" font-size="14">
            <text x="24" y="22">m</text><text x="24" y="108">n</text><text x="168" y="22">E</text><text x="107" y="135">F</text>
            <text x="57" y="135">Gₜ</text><text x="267" y="135">Gₚ</text>
            <text x="72" y="93" fill="#096f70">40°</text><text x="231" y="106" fill="#096f70">40°</text>
          </g>
          <g fill="#183541"><circle cx="172" cy="29" r="3"/><circle cx="111.8" cy="115" r="3"/><circle cx="69.5" cy="115" r="3"/><circle cx="274.5" cy="115" r="3"/></g>
        </svg>
        <figcaption>Gₜ và Gₚ là hai cách dựng riêng: từ E vẽ tia đi xuống trái hoặc xuống phải, tạo góc nhọn 40° với phương ngang. Cả hai giao điểm đều thỏa góc EGF bằng 40°.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong tam giác EFG, cạnh EG đối diện góc tại F, còn FG đối diện góc tại E. Phải đọc đúng tia FG: ở bên phải F, góc tại F là \(55^\circ\); ở bên trái, góc đó đổi sang góc bù.</p></div>
      <p><strong>Trường hợp cho kết luận của đề: G ở bên phải F.</strong> Góc EFG đối đỉnh với \(F_1\), nên \(\angle EFG=55^\circ\). Vì \(\angle EGF=40^\circ\), ta có \(\angle FEG=180^\circ-55^\circ-40^\circ=85^\circ\). Vì \(55^\circ&lt;85^\circ\), cạnh đối diện góc nhỏ hơn ngắn hơn: <strong>\(EG&lt;FG\)</strong>.</p>
      <p><strong>Kiểm tra trường hợp còn lại: G ở bên trái F.</strong> Có thể dựng EG về bên trái với \(\angle AEG=40^\circ\); tia EG nằm giữa EA và EF (vì \(40^\circ&lt;55^\circ\)) và gặp n bên trái F. Khi đó \(\angle EGF=40^\circ\) theo góc so le trong, nhưng \(\angle EFG=180^\circ-55^\circ=125^\circ\) và \(\angle FEG=15^\circ\). Lúc này <strong>\(EG&gt;FG\)</strong>.</p>
      <p class="note"><strong>Lưu ý về đề gốc:</strong> Điều kiện \(\angle EGF=40^\circ\) không tự xác định phía của G. Cần thêm “G nằm bên phải F theo hình” để khẳng định bất đẳng thức đã cho.</p>
    </section>

    <section>
      <h3>Bài 5 · Cộng ba tử số để tìm a + b + c</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ba tử là tổng từng cặp. Cộng cả ba, mỗi biến xuất hiện đúng hai lần. Tìm \(a+b+c\) trước, rồi trừ từng cặp để tìm a, b, c theo tỉ số chung.</p></div>
      <p>Đặt \(\frac{a+b}{3}=\frac{b+c}{4}=\frac{c+a}{5}=k\). Ta có \(a+b=3k\), \(b+c=4k\), \(c+a=5k\). Cộng lại được \(2(a+b+c)=12k\), nên \(a+b+c=6k\).</p>
      <ul>
        <li>Trừ \(b+c=4k\) khỏi tổng, còn \(a=2k\).</li>
        <li>Trừ \(c+a=5k\) khỏi tổng, còn \(b=k\).</li>
        <li>Trừ \(a+b=3k\) khỏi tổng, còn \(c=3k\).</li>
      </ul>
      \[\begin{aligned}M&=10\cdot2k+k-7\cdot3k+2017\\&=(20+1-21)k+2017\\&=0\cdot k+2017=2017.\end{aligned}\]
      <p>Vậy <strong>\(M=2017\)</strong>. Không cần tìm k: hệ số của k bằng 0. Thử với \(k=1\), bộ \((2,1,3)\) thỏa tỉ lệ và cho \(20+1-21+2017=2017\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \(|3x-1|-\frac14=\frac14\).</li>
        <li>Giữ tỉ lệ \(6:7:10\) ở Bài 3, nhưng lần này 7C trồng nhiều hơn 7A 16 cây. Tìm số cây của từng lớp.</li>
        <li>Giữ điều kiện Bài 5. Tính \(a+4b-2c\) mà không tìm k.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(|3x-1|=\frac12\). Từ \(3x-1=\pm\frac12\), được \(x=\frac12\) hoặc \(x=\frac16\).</li>
          <li>Hiệu \(10-6=4\) phần ứng với 16 cây, nên mỗi phần là 4 cây. Ba lớp lần lượt trồng 24, 28 và 40 cây.</li>
          <li>Thay \(a=2k, b=k, c=3k\), được \(2k+4k-6k=0\).</li>
        </ol>
      </details>
    </section>
  `;
}
