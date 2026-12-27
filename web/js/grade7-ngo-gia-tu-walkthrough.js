// Đề cuối kỳ I THCS Ngô Gia Tự, Toán 7, mã 01. Hướng dẫn chấm bắt đầu ở trang PDF 3.
function g7NgoGiaTuWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngô Gia Tự · Mã 01</h2>
    <p>Hãy tự làm đề trước. Khi chữa, đọc khung <strong>Bắt đầu từ đâu?</strong>, thử viết dòng tiếp theo rồi đối chiếu. Cuối bài có ba câu tự luyện và liên kết tới hướng dẫn chấm của trường.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 270 130" role="img" aria-label="Câu 1: x và 45 độ đều nằm phía trên đường ngang và bên phải đường cắt c">
          <path d="M22 43H248 M22 93H248 M67 119 177 9" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M164 43 A21 21 0 0 0 158 28 M114 93 A21 21 0 0 0 108 78" fill="none" stroke="#096f70" stroke-width="2"/>
          <g font-size="14" fill="#183541">
            <text x="235" y="36">a</text><text x="235" y="86">b</text><text x="184" y="15">c</text>
            <text x="172" y="36" fill="#096f70">x</text><text x="122" y="86" fill="#096f70">45°</text>
          </g>
        </svg>
        <figcaption>Câu 1: Hai góc ở cùng vị trí tương ứng tại hai giao điểm, nên là góc đồng vị.</figcaption>
      </figure>
      <ol>
        <li><strong>C.</strong> Đường c cắt hai đường song song a và b. Góc x và góc \(45^\circ\) là hai góc đồng vị nên \(x=45^\circ\). Không lấy \(180^\circ-45^\circ\): hai góc được hỏi không kề bù.</li>
        <li><strong>B.</strong> \(6^2=36\) và \(6\ge0\), vậy \(\sqrt{36}=6\). Số \(-6\) cũng có bình phương bằng 36, nhưng căn bậc hai <em>số học</em> chỉ lấy số không âm.</li>
        <li><strong>D.</strong> \(|-20|=20\), vì khoảng cách từ \(-20\) đến 0 là 20. Chẳng hạn ở phương án B, vế trái là \(-20\) nhưng vế phải là 20.</li>
        <li><strong>A.</strong> Đề hỏi mệnh đề <em>sai</em>. Từ \(\frac{12}{a}=\frac6b\) với \(a,b\ne0\), nhân chéo được \(12b=6a\), tức \(a=2b\). Phương án B và D cũng cho \(6a=12b\), C là giả thiết. A lại cho \(12a=6b\), tức \(a=b/2\), trái với \(a=2b\) vì \(b\ne0\). Thử nhanh bằng \(a=2,b=1\) cũng loại được A.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>A.</strong> Làm tròn \(-75{,}456\) đến hàng phần trăm: chữ số kế tiếp là 6. Làm tròn \(75{,}456\) thành \(75{,}46\) rồi giữ dấu âm. Kiểm tra: \(-75{,}456\) cách \(-75{,}46\) một khoảng \(0{,}004\), gần hơn \(-75{,}45\) (cách \(0{,}006\)).</li>
        <li><strong>B.</strong> Góc CBD có hai cạnh BC và BD. Tia đối của BC là BE, tia đối của BD là BA; vậy góc tạo bởi hai tia đối là góc ABE.</li>
        <li><strong>A.</strong> Trong câu “Nếu … thì …”, giả thiết đứng sau chữ “nếu”: một đường thẳng cắt hai đường thẳng song song. Hai góc đồng vị bằng nhau là <em>kết luận</em>, không phải giả thiết.</li>
        <li><strong>D.</strong> Tia Oz chia góc \(xOy\) thành hai góc bằng nhau. Mỗi góc đo \(80^\circ:2=40^\circ\); cộng hai góc nhỏ lại được \(80^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Thực hiện phép tính</h3>
      <h4>a) Bỏ ngoặc rồi cộng hai phân số cùng mẫu</h4>
      <p>Trước ngoặc là dấu cộng nên không đổi dấu các hạng tử bên trong. Gom hai phân số mẫu 3 trước:</p>
      \[\begin{aligned}\frac73+\left(\frac23-2\right)&=\frac{7+2}{3}-2\\&=3-2=1.\end{aligned}\]
      <h4>b) Đặt thừa số chung để tính nhanh</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai tích đều có thừa số \(-\frac29\); hãy dùng tính chất phân phối theo chiều ngược. Hai hỗn số có cùng phần phân số nên cộng trong ngoặc sẽ gọn hơn.</p></div>
      <p>Nhớ \(5\frac14\) là \(5+\frac14\), không phải \(5\cdot\frac14\). Tổng hai hỗn số là \(5+2+\frac14+\frac14=7\frac12=\frac{15}{2}\).</p>
      \[-\frac29\left(5\frac14+2\frac14\right)=-\frac29\cdot\frac{15}{2}=-\frac53.\]
      <p><strong>Kiểm tra dấu:</strong> Tổng trong ngoặc dương, thừa số chung âm, nên kết quả phải âm.</p>
      <h4>c) Tách ba hạng tử và giữ dấu</h4>
      <p>Vì \(-2025\ne0\), ta có \((-2025)^0=1\). Tích \(\left|-\frac53\right|\sqrt{81}=\frac53\cdot9=15\), nhưng trước tích có dấu <em>trừ</em>. Hạng tử cuối cũng âm vì chia số dương cho số âm:</p>
      \[\begin{aligned}0{,}35:\left(-\frac1{10}\right)&=\frac7{20}\cdot(-10)\\&=-\frac72.\end{aligned}\]
      <p>Ghép lại: \(1-15+\left(-\frac72\right)=-14-\frac72=\boxed{-\frac{35}{2}}\). Có thể thử lại bằng số thập phân: \(1-15-3{,}5=-17{,}5\).</p>
    </section>

    <section>
      <h3>Bài 2 · Chọn phép biến đổi theo vị trí của x</h3>
      <h4>a) Cộng cùng một số vào hai vế</h4>
      <p>Cộng \(\frac5{14}\) vào hai vế để bỏ số trừ bên trái. Quy đồng ở vế phải:</p>
      \[x=-\frac17+\frac5{14}=\frac{-2+5}{14}=\frac3{14}.\]
      <p>Thử lại: \(\frac3{14}-\frac5{14}=-\frac2{14}=-\frac17\).</p>
      <h4>b) Kiểm tra điều kiện rồi nhân chéo</h4>
      <p>Trong đề gốc, \(\frac{4{,}2}{x}=\frac7{10}\) nên \(x\ne0\). Nhân chéo cho \(7x=4{,}2\cdot10=42\), suy ra <strong>\(x=6\)</strong>. Thay trở lại: \(4{,}2:6=0{,}7=\frac7{10}\).</p>
      <h4>c) Giá trị tuyệt đối dương cho hai trường hợp</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cộng \(1{,}5\) vào hai vế để còn \(\left|x-\frac12\right|=1{,}5\). Số trong dấu giá trị tuyệt đối có thể là \(1{,}5\) hoặc \(-1{,}5\).</p></div>
      <ul>
        <li>\(x-\frac12=\frac32\) nên \(x=\frac32+\frac12=2\).</li>
        <li>\(x-\frac12=-\frac32\) nên \(x=-\frac32+\frac12=-1\).</li>
      </ul>
      <p><strong>Thử lại:</strong> Với hai nghiệm \(2\) và \(-1\), biểu thức trong dấu giá trị tuyệt đối lần lượt là \(1{,}5\) và \(-1{,}5\). Lấy giá trị tuyệt đối rồi trừ \(1{,}5\) đều được 0.</p>
    </section>

    <section>
      <h3>Bài 3 · Chia tổng theo tỉ lệ 4 : 5 : 6</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tổng 600 quyển ứng với \(4+5+6\) phần bằng nhau, không phải 3 phần. Tìm số vở trong một phần rồi nhân theo thứ tự các lớp.</p></div>
      <p>Gọi \(a,b,c\) lần lượt là số quyển của 7A, 7B, 7C. Theo đề, \(a+b+c=600\) và \(\frac a4=\frac b5=\frac c6\). Gọi tỉ số chung là \(k\), ta có \(a=4k\), \(b=5k\), \(c=6k\). Vì vậy:</p>
      \[\begin{aligned}(4+5+6)k&=600,\\15k&=600,\\k&=600:15=40.\end{aligned}\]
      <p>Vậy 7A góp <strong>160 quyển</strong>, 7B góp <strong>200 quyển</strong>, 7C góp <strong>240 quyển</strong>. Kiểm tra cả hai dữ kiện: \(160+200+240=600\), và mỗi số chia cho 40 lần lượt được 4, 5, 6.</p>
      <p class="note"><strong>Lưu ý khi xem hướng dẫn chấm:</strong> Dòng lập tỉ số ban đầu ghi nhầm mẫu của phần 7C là 3. Đề gốc cho \(4:5:6\); phép tính tiếp theo và đáp số trong hướng dẫn chấm cũng dùng mẫu 6.</p>
    </section>

    <section>
      <h3>Bài 4 · Từ góc đồng vị đến hai đường cùng vuông góc</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 350 194" role="img" aria-label="T nằm trên tia đối của AB. Hình cho góc TAD và ABC bằng 60 độ, góc DAC bằng 30 độ, AC vuông góc CD">
          <path d="M28 66H327 M16 144H304 M49 180 145 14 M250 144 295 66" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M115 66 250 144" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <path d="M134 66 A19 19 0 0 0 124.5 49.5 M89 144 A19 19 0 0 0 79.5 127.5" fill="none" stroke="#9b451c" stroke-width="1.7"/>
          <path d="M145 66 A30 30 0 0 1 141 81" fill="none" stroke="#096f70" stroke-width="1.7"/>
          <path d="M241 138.8 246.2 129.8 255.2 135" fill="none" stroke="#096f70" stroke-width="1.7"/>
          <g font-size="14" fill="#183541">
            <text x="99" y="61">A</text><text x="75" y="162">B</text><text x="246" y="162">C</text><text x="293" y="58">D</text><text x="151" y="20">T</text>
            <text x="138" y="54" fill="#9b451c">60°</text><text x="94" y="137" fill="#9b451c">60°</text><text x="152" y="81" fill="#096f70">30°</text>
          </g>
          <g fill="#183541"><circle cx="115" cy="66" r="3"/><circle cx="70" cy="144" r="3"/><circle cx="250" cy="144" r="3"/><circle cx="295" cy="66" r="3"/></g>
        </svg>
        <figcaption>Thêm điểm T trên tia đối của tia AB để gọi tên góc 60° tại A. Dấu vuông ở C cho biết AC vuông góc với CD; đó không phải góc giữa BC và CD.</figcaption>
      </figure>
      <h4>a) Chứng minh AD song song với BC</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tìm đường đi qua cả hai góc \(60^\circ\). Đó là đường AB cắt AD tại A và BC tại B; hai góc đã cho ở cùng vị trí tương ứng.</p></div>
      <p>Gọi T là điểm trên tia đối của tia AB. Hai góc đồng vị \(\angle TAD\) và \(\angle ABC\) đều bằng \(60^\circ\), nên <strong>\(AD\parallel BC\)</strong> theo dấu hiệu nhận biết hai đường thẳng song song.</p>
      <h4>b) Tính góc ACB</h4>
      <p>Lần này chọn AC là đường cắt hai đường song song AD và BC. Góc DAC và góc ACB nằm giữa hai đường song song, ở hai phía của AC: đó là hai góc so le trong, nên <strong>\(\angle ACB=\angle DAC=30^\circ\)</strong>.</p>
      <h4>c) Chứng minh AB song song với CD</h4>
      <p><strong>Bước 1.</strong> Ta đã biết hai góc của tam giác ABC. Dùng tổng ba góc trong tam giác để tìm góc còn lại:</p>
      \[\angle BAC=180^\circ-60^\circ-30^\circ=90^\circ.\]
      <p><strong>Bước 2.</strong> Từ góc BAC vuông suy ra \(AB\perp AC\). Dấu vuông tại C cho \(CD\perp AC\). Hai đường thẳng phân biệt cùng vuông góc với AC nên <strong>\(AB\parallel CD\)</strong>.</p>
      <p><strong>Kiểm tra bằng góc tại A:</strong> Hai tia AT và AB đối nhau, còn tia AD nằm trong góc TAC. Do đó \(\angle BAC=180^\circ-(60^\circ+30^\circ)=90^\circ\), đúng với kết quả trên.</p>
    </section>

    <section>
      <h3>Bài 5 · Tách phần nguyên rồi xét ước lẻ</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Để xét \(\frac{6x+5}{2x-1}\) có nguyên không, hãy tách tử thành một bội của mẫu cộng với một số cố định. Chọn 3 vì \(3\cdot2x=6x\).</p></div>
      <p><strong>Bước 1. Tách biểu thức.</strong> Với \(x\in\mathbb Z\), \(2x-1\) luôn lẻ nên khác 0. Vì \(6x+5=3(2x-1)+8\), ta có:</p>
      \[A=3+\frac{8}{2x-1}.\]
      <p><strong>Bước 2. Chỉ giữ các ước lẻ.</strong> Vì 3 là số nguyên, \(A\) nguyên khi và chỉ khi \(2x-1\) là ước của 8. Các ước lẻ của 8 chỉ là \(-1,1\); các ước còn lại đều chẵn.</p>
      <ul>
        <li>\(2x-1=-1\) cho \(x=0\), thay vào đề gốc được \(A=-5\).</li>
        <li>\(2x-1=1\) cho \(x=1\), thay vào đề gốc được \(A=11\).</li>
      </ul>
      <p>Cả hai giá trị đều thỏa mãn, và không còn ước lẻ nào để xét. Vậy <strong>\(x\in\{0,1\}\)</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm \(x\) biết \(\left|x+\frac13\right|=\frac43\).</li>
        <li>Trong hình Bài 4, giữ cách bố trí các điểm và góc vuông tại C. Thay cả hai góc \(60^\circ\) bằng \(70^\circ\) và góc DAC bằng \(20^\circ\). Tính góc ACB. AB và CD còn song song không?</li>
        <li>Tìm số nguyên \(x\) để \(\frac{6x+6}{2x-1}\) là số nguyên.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(x+\frac13=\frac43\) hoặc \(x+\frac13=-\frac43\). Suy ra \(x=1\) hoặc \(x=-\frac53\).</li>
          <li>Hai góc đồng vị vẫn bằng nhau, nên \(AD\parallel BC\) và \(\angle ACB=20^\circ\). Khi đó \(\angle BAC=180^\circ-70^\circ-20^\circ=90^\circ\). AB và CD vẫn cùng vuông góc với AC.</li>
          <li>Tách thành \(3+\frac9{2x-1}\). Cho \(2x-1=d\) với \(d\) lần lượt là các ước \(\pm1,\pm3,\pm9\) của 9. Khi đó \(x=\frac{d+1}{2}\). Kết quả: \(x\in\{-4,-1,0,1,2,5\}\).</li>
        </ol>
      </details>
    </section>
  `;
}
