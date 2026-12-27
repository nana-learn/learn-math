// TH&THCS Thư Lâm · Đề giữa kỳ I Toán 8, mã 2 · 2026–2027.
function g8ThuLamWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · TH&THCS Thư Lâm · Mã 2</h2>
    <p>Hãy tự làm trước khi đối chiếu. Khi rút gọn, chú ý những hạng tử triệt tiêu. Khi làm hình, hãy đánh dấu trung điểm trước: cùng một điểm có thể là trung điểm của hai đoạn khác nhau.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–3: Nhìn hệ số và phần biến riêng</h3>
      <ol>
        <li><strong>B.</strong> Dấu căn chỉ phủ số 3, nên \(\sqrt3\,xy\) là một đơn thức có hệ số \(\sqrt3\). A và D là tổng hoặc hiệu của hai hạng tử không đồng dạng; C có biến y ở mẫu.</li>
        <li><strong>C.</strong> Muốn tìm số bị chia, lấy thương nhân với số chia: \(P=(-2xy^2)(3x^2y)=-6x^3y^3\). Kiểm tra bằng cách chia hệ số và trừ số mũ: \((-6):3=-2\), \(3-2=1\) với x và \(3-1=2\) với y.</li>
        <li><strong>C.</strong> Ghép \(4xy-4xy=0\) và \(3x^2y-2x^2y=x^2y\). Kết quả là \(M=x^2y+5\). Không gộp xy với \(x^2y\) vì phần biến khác nhau.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 4–6: Đặt ngoặc khi thay số âm</h3>
      <ol start="4">
        <li><strong>D.</strong> Thay \(x=2,\ y=-3\) được \(2^2(-3)^2-3(-3)+7=36+9+7=52\). Cả \((-3)^2\) lẫn \(-3(-3)\) đều dương.</li>
        <li><strong>D.</strong> Diện tích là bình phương của cạnh: \((2x+3)^2=(2x)^2+2(2x)\cdot3+3^2=4x^2+12x+9\) (cm²). Hạng tử giữa là \(12x\), không phải \(6x\).</li>
        <li><strong>A.</strong> Phải thu gọn trước khi tìm bậc. Hai hạng tử \(5x^2y^2\) và \(-5x^2y^2\) triệt tiêu, còn \(-2xy^2-4x+1\). Hạng tử bậc cao nhất là \(-2xy^2\), có bậc \(1+2=3\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 7–8: Đường chéo cho phép kết luận gì?</h3>
      <ol start="7">
        <li><strong>Đúng.</strong> Dùng cách hiểu hình thang là tứ giác có ít nhất một cặp cạnh đối song song. Cặp cạnh đáy đã song song; hai cạnh bên cũng song song theo giả thiết, nên tứ giác là hình bình hành. Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.</li>
        <li><strong>Sai.</strong> Hai đường chéo cắt nhau tại trung điểm của mỗi đường là tính chất có sẵn của hình bình hành. Thêm điều kiện vuông góc chỉ cho hình thoi; để kết luận hình vuông còn cần hai đường chéo bằng nhau. Chẳng hạn, hai đoạn dài 6 cm và 8 cm cắt vuông góc tại trung điểm của mỗi đoạn tạo thành hai đường chéo của một hình thoi không phải hình vuông.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Chia từng phần, nhân đủ từng cặp</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với phép chia, chia hai hệ số rồi trừ số mũ theo từng biến. Với tích hai đa thức, mỗi hạng tử của ngoặc thứ nhất phải nhân với cả hai hạng tử của ngoặc thứ hai.</p></div>
      <p><strong>a)</strong> Với \(xy\ne0\) để phép chia xác định:</p>
      \[\begin{aligned}&8x^3y^2:(-4xy^2)\\&=\frac{8}{-4}x^{3-1}y^{2-2}\\&=\boxed{-2x^2}.\end{aligned}\]
      <p>Nhân lại \((-2x^2)(-4xy^2)=8x^3y^2\), đúng số bị chia.</p>
      <p><strong>b)</strong> Khai triển rồi gom hai hạng tử chứa xy:</p>
      \[\begin{aligned}
      &(2x-3y)(3x+5y)\\
      &= 6x^2+10xy-9xy-15y^2\\
      &=\boxed{6x^2+xy-15y^2}.
      \end{aligned}\]
      <p>Thử \(x=y=1\): tích ban đầu bằng \((-1)\cdot8=-8\); kết quả thu gọn cũng bằng \(6+1-15=-8\).</p>
    </section>

    <section>
      <h3>Bài 2 · Tính giá trị rồi tìm bậc của tổng</h3>
      <p><strong>a)</strong> Thay \((x,y)=(-1,2)\) vào P. Hạng tử \(-3xy^2\) trở thành số dương vì \(x=-1\):</p>
      \[\begin{aligned}P&=(-1)^4-3(-1)\cdot2^2\\&\quad+2(-1)\cdot2-5\\&=1+12-4-5=4.\end{aligned}\]
      <p><strong>b)</strong> Xếp các hạng tử đồng dạng cạnh nhau. Hai hạng tử \(x^4\) và \(-x^4\) triệt tiêu. Từ \(-3xy^2+4xy^2=xy^2\), \(2xy-7xy=-5xy\) và \(-5-2=-7\), suy ra <strong>\(M=xy^2-5xy-7\)</strong>.</p>
      <p>Bậc của các hạng tử còn lại lần lượt là 3, 2, 0. Do đó M có <strong>bậc 3</strong>, không phải bậc 4 như P và Q.</p>
    </section>

    <section>
      <h3>Bài 3 · Rút gọn để thấy phương trình bậc nhất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Khai triển để kiểm tra các hạng tử bậc hai có triệt tiêu hay không. Khi trừ một tích, giữ ngoặc cho đến khi đã đổi dấu toàn bộ tích.</p></div>
      <p><strong>a)</strong> \(5x(2x-1)-10x^2=10x^2-5x-10x^2=-5x\). Vậy \(-5x=20\) cho <strong>\(x=-4\)</strong>. Thử: \((-5)(-4)=20\).</p>
      <p><strong>b)</strong> Hai tích sau khi khai triển là \(12x^2-5x-2\) và \(12x^2-6x\). Lấy tích thứ nhất trừ tích thứ hai:</p>
      \[\begin{aligned}&12x^2-5x-2-12x^2+6x\\&=(-5+6)x-2=x-2.\end{aligned}\]
      <p>Do đó \(x-2=5\) cho <strong>\(x=7\)</strong>. Thử trong đề gốc: \((21-2)(28+1)-42(14-1)=551-546=5\).</p>
    </section>

    <section>
      <h3>Bài 4 · Chứng minh kết quả là một hằng số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Thử vài giá trị của x có thể giúp đoán đáp án, nhưng không chứng minh được kết quả luôn đúng. Phải chỉ ra vì sao mọi hạng tử chứa x biến mất.</p></div>
      <p>Ta có \((2x+5)(8x-1)=16x^2+38x-5\) và \(-4x(4x-3)=-16x^2+12x\). Chú ý tích của hai dấu âm cho \(+12x\).</p>
      \[\begin{aligned}A&=(16-16)x^2\\&\quad+(38+12-50)x\\&\quad-5-9\\&=-14.\end{aligned}\]
      <p>Cả hệ số bậc hai lẫn hệ số bậc nhất đều bằng 0. Vì vậy <strong>\(A=-14\) với mọi x</strong>. Thay \(x=0\) cho \(5(-1)-9=-14\), kiểm tra được phần hằng.</p>
    </section>

    <section>
      <h3>Bài 5 · Lấy số lượng nhân với đơn giá</h3>
      <p><strong>a)</strong> 10 bút giá \(10x\) đồng và 25 quyển vở giá \(25y\) đồng. Số tiền phải trả là \(10x+25y\) đồng.</p>
      <p><strong>b)</strong> Thay đúng đơn giá vào từng biến:</p>
      \[\begin{aligned}10\cdot4\,500&=45\,000,\\25\cdot9\,000&=225\,000.\end{aligned}\]
      <p>Cộng hai khoản: \(45\,000+225\,000=270\,000\) đồng.</p>
      <p>Hoa phải trả <strong>270.000 đồng</strong>. Kiểm tra: một quyển vở đắt gấp đôi một bút. Tính theo giá bút, cả đơn hàng tương đương \(10+2\cdot25=60\) chiếc, cũng cho \(60\cdot4\,500=270\,000\) đồng.</p>
    </section>

    <section>
      <h3>Bài 6(a–b) · Dùng hai lần dấu hiệu hình bình hành</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 326 156" role="img" aria-label="ABCD là hình chữ nhật, hai đường chéo AC và BD cắt tại I. Điểm E ở phía ngoài D trên đường thẳng AD, M là trung điểm của CD và BE.">
          <path d="M44 33H172V129H44Z M172 33H300L172 129" fill="none" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M44 33 172 129 M44 129 172 33" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <path d="M44 129 300 33" fill="none" stroke="#9b451c" stroke-width="1.6" stroke-dasharray="5 4"/>
          <path d="M44 42H53V33" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="34" y="24">A</text><text x="30" y="143">B</text><text x="173" y="146">C</text><text x="167" y="24">D</text><text x="298" y="24">E</text><text x="104" y="69">I</text><text x="180" y="87">M</text></g>
          <g fill="#183541"><circle cx="44" cy="33" r="2.5"/><circle cx="44" cy="129" r="2.5"/><circle cx="172" cy="129" r="2.5"/><circle cx="172" cy="33" r="2.5"/><circle cx="300" cy="33" r="2.5"/><circle cx="108" cy="81" r="2.5"/><circle cx="172" cy="81" r="2.5"/></g>
        </svg>
        <figcaption>Hai đường chéo của ABCD gặp nhau tại I. Đoạn nét đứt BE đi qua M là điều cần chứng minh ở ý b.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ý a cho trung điểm của hai đường chéo. Sang ý b, hãy đổi cách nhìn: BC và DE là một cặp cạnh đối của tứ giác BCED.</p></div>
      <p><strong>a)</strong> Hai đường chéo BD và AC cắt nhau tại trung điểm I của mỗi đường, nên ABCD là hình bình hành. Tam giác ABD vuông tại A nên \(\angle BAD=90^\circ\). Hình bình hành có một góc vuông là hình chữ nhật. Vậy <strong>ABCD là hình chữ nhật</strong>.</p>
      <p><strong>b)</strong> Từ hình chữ nhật, \(BC\parallel AD\) và \(BC=AD\). Vì A, D, E thẳng hàng và \(DE=DA\), suy ra \(BC\parallel DE\) và \(BC=DE\). Như vậy <strong>BCED là hình bình hành</strong> vì có một cặp cạnh đối vừa song song vừa bằng nhau.</p>
      <p>Hai đường chéo CD và BE của BCED cắt nhau tại trung điểm mỗi đường. M là trung điểm CD nên cũng là trung điểm BE. Do đó <strong>\(MB=ME\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 6(c) · Tìm hai đáy song song rồi so sánh đường chéo</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 211 182" role="img" aria-label="H nằm trên BD và là trung điểm AG, I là trung điểm AC. Đường trung bình HI của tam giác AGC nằm trên BD. BDCG có hai đáy BD và CG.">
          <path d="M44 33H172V129H44Z M44 33 172 129 M44 33 136.16 155.88" fill="none" stroke="#687c86" stroke-width="1.4"/>
          <path d="M44 129 136.16 155.88 M44 129 172 33 M172 129 136.16 155.88" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <path d="M172 33 136.16 155.88" fill="none" stroke="#9b451c" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M84.08 86.44 92.08 80.44 98.08 88.44" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="33" y="25">A</text><text x="30" y="141">B</text><text x="176" y="134">C</text><text x="170" y="25">D</text><text x="133" y="172">G</text><text x="78" y="109">H</text><text x="110" y="73">I</text></g>
          <g fill="#183541"><circle cx="44" cy="33" r="2.5"/><circle cx="44" cy="129" r="2.5"/><circle cx="172" cy="129" r="2.5"/><circle cx="172" cy="33" r="2.5"/><circle cx="136.16" cy="155.88" r="2.5"/><circle cx="90.08" cy="94.44" r="2.5"/><circle cx="108" cy="81" r="2.5"/></g>
        </svg>
        <figcaption>Ở ý c chỉ cần hình chữ nhật ABCD và điểm G. Không cần dùng E hay M của ý b.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Để chứng minh BDCG là hình thang cân, hãy tìm một cặp cạnh song song trước. Sau đó dùng dấu hiệu hai đường chéo bằng nhau, không cố chứng minh riêng từng góc đáy.</p></div>
      <ol>
        <li><strong>Chứng minh có hai đáy song song.</strong> H là trung điểm AG và I là trung điểm AC. Nếu H trùng I, AH sẽ là đường trung trực của BD và cho \(AB=AD\), trái giả thiết. Vậy H và I là hai điểm khác nhau, nên HI là đường trung bình của tam giác AGC, nên \(HI\parallel GC\). Vì H và I cùng nằm trên BD, suy ra \(BD\parallel GC\), tức BDCG là hình thang.</li>
        <li><strong>So sánh hai đường chéo của hình thang.</strong> Do \(BD\perp AG\) tại trung điểm H của AG, BD là đường trung trực của AG. D thuộc BD nên \(DA=DG\). Mặt khác \(DA=BC\) theo tính chất hình chữ nhật, suy ra \(DG=BC\).</li>
        <li>Hai đường chéo của BDCG là DG và BC. Chúng bằng nhau, nên <strong>BDCG là hình thang cân</strong>.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 7 · Tạo các phân số giống nhau để triệt tiêu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không quy đồng cả biểu thức. Ghép hai hạng tử có thừa số \(\frac1{1050}\). Hỗn số \(3\frac{6516}{6517}\) chỉ kém 4 đúng \(\frac1{6517}\).</p></div>
      <p>Vì \(3150=3\cdot1050\), ta có \(\frac1{1050}=\frac3{3150}\). Đặt \(a=\frac1{3150}\) và \(b=\frac1{6517}\). Hỗn số đầu là \(2+a\); khi ghép hai hạng tử giữa, ta được:</p>
      \[\frac1{1050}\left(4-3\frac{6516}{6517}\right)=3ab.\]
      <p>Hai hạng tử còn lại là \((2+a)\cdot3b\) và \(-6ab\). Vì vậy:</p>
      \[\begin{aligned}S&=(2+a)\cdot3b+3ab-6ab\\&=6b+(3+3-6)ab\\&=6b=\boxed{\frac6{6517}}.\end{aligned}\]
      <p>Kiểm tra phần dễ sót: tích đầu sinh ra \(3ab\), hai hạng tử giữa cho thêm \(3ab\), đúng bằng \(6ab\) bị trừ ở cuối.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Hai đường chéo của một hình bình hành vuông góc và dài 10 cm, 24 cm. Hình ấy là hình gì? Tính độ dài cạnh.</li>
        <li>Rút gọn \((3x-2)(2x+5)-6x^2\).</li>
        <li>Tính nhanh \(\left(2+\frac1{30}\right)\frac3{11}-\frac3{30\cdot11}\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Đó là hình thoi, không phải hình vuông vì hai đường chéo không bằng nhau. Nửa hai đường chéo dài 5 cm và 12 cm, vuông góc nhau. Theo định lí Pythagore, cạnh dài \(\sqrt{5^2+12^2}=13\) cm.</li>
          <li>Khai triển được \(6x^2+15x-4x-10-6x^2=11x-10\).</li>
          <li>Phân phối \(\frac3{11}\): phần \(\frac1{30}\cdot\frac3{11}\) bị trừ đúng bằng nó, nên còn \(2\cdot\frac3{11}=\frac6{11}\).</li>
        </ol>
      </details>
    </section>
  `;
}
