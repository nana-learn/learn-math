// Đề cuối kỳ I THCS Phúc Đồng, Toán 7. Ba mã 701, 702, 703 lần lượt ở trang 1–2, 3–4, 5–6.
function g7PhucDongRays(rays, caption) {
  const lines = rays.map(([label, degrees, lx, ly]) => {
    const angle = degrees * Math.PI / 180;
    const x = (132 + 58 * Math.cos(angle)).toFixed(1);
    const y = (80 - 58 * Math.sin(angle)).toFixed(1);
    return `<path d="M132 80L${x} ${y}" fill="none" stroke="#334d5b" stroke-width="2"/><text x="${lx}" y="${ly}">${label}</text>`;
  }).join("");
  return `<figure class="exam-diagram">
    <svg viewBox="0 0 264 155" role="img" aria-label="${caption}">
      <g fill="#183541" font-size="14">${lines}<circle cx="132" cy="80" r="3"/><text x="137" y="96">O</text></g>
    </svg>
    <figcaption>${caption}</figcaption>
  </figure>`;
}

function g7PhucDong701Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phúc Đồng · Mã 701</h2>
    <p>Làm đề trước rồi đối chiếu từng ý. Ở phần tìm ẩn, hãy thay nghiệm trở lại; ở bài gửi tiết kiệm, hãy ghi rõ số dư trước và sau khi chuyển tiền. PDF gốc không kèm hướng dẫn chấm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>A.</strong> \(\sqrt6\) là số vô tỉ vì 6 không phải số chính phương; \(-3\), \(\sqrt{49}=7\) và \(-\frac25\) đều là số hữu tỉ.</li>
        <li><strong>A.</strong> \(\frac38\in\mathbb Q\) vì là thương của hai số nguyên với mẫu khác 0. \(-\frac79\) không nguyên, \(\frac34\) không tự nhiên và \(-2\) là số nguyên âm chứ không phải số tự nhiên.</li>
        <li><strong>C.</strong> Nhân \(-\frac43=\frac x9\) với 9 được \(x=-4\cdot3=-12\). Kiểm tra: \(-12/9=-4/3\).</li>
        <li><strong>D.</strong> \(\sqrt9=3\) vì \(3^2=9\) và \(3\ge0\). Căn số học không âm; \(\sqrt{-4}\) không xác định trong tập số thực.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>D.</strong> \(|x|=8\) nghĩa là khoảng cách từ x đến 0 bằng 8, nên \(x=8\) hoặc \(x=-8\).</li>
        <li><strong>A.</strong> Chọn hình 1: mỗi đáy có ba cạnh, hai đáy tam giác bằng nhau và các mặt bên là hình chữ nhật. Các nét đứt chỉ cạnh khuất, vẫn phải tính khi nhận ra đáy.</li>
        <li><strong>C.</strong> Ox và Oy đối nhau, nên \(\angle xOt=180^\circ-50^\circ=130^\circ\). Oz chia góc đó thành hai phần bằng nhau, vậy \(\angle zOt=65^\circ\). Không chia đôi góc \(50^\circ\).</li>
        <li><strong>C.</strong> Nếu một đường thẳng cắt hai đường thẳng và có một cặp góc so le trong bằng nhau thì hai đường thẳng đó song song: \(a\parallel b\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Tính gọn nhưng giữ dấu</h3>
      <h4>a) Ghép hai tích có cùng thừa số</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(\frac5{12}\) ra ngoài. Hai số thập phân âm có tổng tròn, nên không cần nhân riêng từng số.</p></div>
      \[\begin{aligned}&\frac5{12}(-3{,}25-6{,}75)\\&=\frac5{12}(-10)=-\frac{25}{6}.\end{aligned}\]
      <h4>b) Tính căn, giá trị tuyệt đối và lũy thừa trước</h4>
      <p>\((-2025)^0=1\) vì cơ số khác 0; \(\sqrt{25/16}=\frac54\); \(|2{,}5|=\frac52\); \(\left(-\frac32\right)^3=-\frac{27}{8}\) vì số mũ lẻ. Giữ dấu trừ trước căn và cộng số âm cuối:</p>
      \[\begin{aligned}&1-\frac54+\frac52-\frac{27}{8}\\&=\frac{8-10+20-27}{8}\\&=-\frac98.\end{aligned}\]
    </section>

    <section>
      <h3>Bài 2 · Cô lập ẩn rồi thay ngược</h3>
      <h4>a) Tính hệ số của x trước khi chia</h4>
      <p>\(\left(-\frac35\right)^2=\frac9{25}\). Chia hai vế cho \(\frac9{25}\), được \(x=-\frac35\cdot\frac{25}{9}=-\frac53\). Thử lại: \(-\frac53\cdot\frac9{25}=-\frac35\).</p>
      <h4>b) Dùng tỉ số chung</h4>
      <p>Đặt \(x=5k\), \(y=2k\) theo tỉ lệ thức. Tổng 14 cho \((5+2)k=14\), nên \(k=2\). Vậy <strong>\(x=10,\ y=4\)</strong>. Kiểm tra: \(10+4=14\) và \(10/5=4/2=2\).</p>
      <h4>c) Đưa giá trị tuyệt đối về một vế</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế phải \((-1)^3=-1\). Cộng \(\frac73\) trước; sau đó xét cả hai dấu của biểu thức bên trong.</p></div>
      \[\left|\frac23-x\right|=-1+\frac73=\frac43.\]
      <ul>
        <li>\(\frac23-x=\frac43\) cho \(-x=\frac23\), nên \(x=-\frac23\).</li>
        <li>\(\frac23-x=-\frac43\) cho \(-x=-2\), nên \(x=2\).</li>
      </ul>
      <p>Cả hai nghiệm cho vế trái \(-\frac73+\frac43=-1\), đúng bằng vế phải.</p>
    </section>

    <section>
      <h3>Bài 3 · Chia 180 cây theo tỉ lệ 3 : 4 : 5</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 180 cây ứng với \(3+4+5=12\) phần bằng nhau, không phải 3 phần. Tìm số cây trong một phần rồi nhân.</p></div>
      <p>Đặt số cây của ba đội A, B, C là \(3k,4k,5k\). Tổng \(12k=180\) cho \(k=15\). Vậy lần lượt trồng <strong>45, 60 và 75 cây</strong>. Kiểm tra: tổng bằng 180, chia từng số cho 15 được đúng \(3:4:5\).</p>
    </section>

    <section>
      <h3>Bài 4 · Tia phân giác, sau đó là góc kề bù</h3>
      ${g7PhucDongRays([["x",0,196,85],["t",40,179,39],["y",80,141,18],["m",180,60,85]], "Vẽ Ox và Om đối nhau, Oy sao cho xOy = 80°, rồi vẽ Ot nằm giữa Ox và Oy.")}
      <p><strong>a)</strong> Ot chia góc xOy thành hai góc bằng nhau, nên <strong>\(\angle xOt=80^\circ:2=40^\circ\)</strong>.</p>
      <p><strong>b)</strong> Om đối với Ox, nên góc mOt và tOx kề bù. Vậy <strong>\(\angle mOt=180^\circ-40^\circ=140^\circ\)</strong>. Hai góc \(40^\circ\) và \(140^\circ\) cộng đủ góc bẹt xOm.</p>
    </section>

    <section>
      <h3>Bài 5 · Đổi đường cắt sau khi chứng minh song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 335 164" role="img" aria-label="H, D, C thẳng hàng và F, B, M thẳng hàng; E, B, D ở hàng trên, A, F, H ở hàng dưới">
          <path d="M25 57H309 M25 123H309 M35 148 126 18 M160 18 235 148" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M119 57A18 18 0 0 0 111.3 42.3 M73 123A18 18 0 0 0 65.3 108.3 M242.6 123A22 22 0 0 0 209.6 104" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="126" y="20">C</text><text x="92" y="74">D</text><text x="149" y="17">M</text><text x="168" y="76">B</text><text x="280" y="74">E</text><text x="45" y="141">H</text><text x="207" y="142">F</text><text x="280" y="142">A</text>
            <text x="123" y="49" fill="#096f70">55°</text><text x="77" y="115" fill="#096f70">55°</text><text x="245" y="116" fill="#096f70">120°</text>
          </g>
          <g fill="#183541"><circle cx="98" cy="57" r="2.6"/><circle cx="182.5" cy="57" r="2.6"/><circle cx="52.5" cy="123" r="2.6"/><circle cx="220.6" cy="123" r="2.6"/><circle cx="283" cy="57" r="2.6"/><circle cx="283" cy="123" r="2.6"/></g>
        </svg>
        <figcaption>Đường CDH dùng ở ý a; đường MBF dùng ở ý b.</figcaption>
      </figure>
      <p><strong>a)</strong> CDH cắt ED tại D và AH tại H. Hai góc CDB và DHF đồng vị và cùng bằng \(55^\circ\), vì vậy <strong>\(ED\parallel AH\)</strong>.</p>
      <p><strong>b)</strong> Giờ dùng BF làm đường cắt hai đường song song: \(\angle MBE=\angle BFA=120^\circ\) (đồng vị). Vì BD và BE là hai tia đối nhau nên góc MBD kề bù với MBE. Do đó <strong>\(\angle MBD=60^\circ\)</strong>, không phải \(120^\circ\).</p>
    </section>

    <section>
      <h3>Bài 6 · Cập nhật số dư sau mỗi năm và sau khi chuyển tiền</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tính theo triệu đồng. Sau một năm, số dư bằng số tiền gửi nhân với \(1+\) lãi suất. Năm hai chuyển một nửa <em>cả gốc lẫn lãi</em> ở A, không phải một nửa 80 triệu ban đầu.</p></div>
      <p><strong>a)</strong> Cuối năm thứ nhất, A có \(80\cdot1{,}05=84\) và B có \(60\cdot1{,}06=63{,}6\). Tổng là <strong>147,6 triệu đồng</strong>.</p>
      <p><strong>b)</strong> Đầu năm thứ hai, chuyển \(84:2=42\) từ A sang B. A còn 42, B có \(63{,}6+42=105{,}6\). Đây chỉ là chuyển tiền, nên tổng vẫn là \(42+105{,}6=147{,}6\).</p>
      <p>Tính theo lãi suất mới: cuối năm hai A có \(42\cdot1{,}06=44{,}52\); B có \(105{,}6\cdot1{,}05=110{,}88\). Tổng là <strong>155,4 triệu đồng</strong>.</p>
      <p><strong>Thử lại:</strong> Năm hai lãi riêng \(42\cdot0{,}06=2{,}52\) và \(105{,}6\cdot0{,}05=5{,}28\) triệu. Cộng \(7{,}8\) vào \(147{,}6\) cũng ra \(155{,}4\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \(\left|\frac13-x\right|=\frac56\).</li>
        <li>Giữ hình Bài 5 nhưng thay góc BFA bằng \(110^\circ\). Tính góc MBD.</li>
        <li>Nếu giữ nguyên toàn bộ số dư của hai ngân hàng sau năm thứ nhất, không chuyển tiền, tổng cuối năm hai là bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(\frac13-x=\pm\frac56\), nên \(x=-\frac12\) hoặc \(x=\frac76\).</li>
          <li>Góc MBE đồng vị với BFA nên bằng \(110^\circ\). Góc MBD kề bù với MBE, bằng \(70^\circ\).</li>
          <li>\(84\cdot1{,}06+63{,}6\cdot1{,}05=89{,}04+66{,}78=155{,}82\) triệu đồng. Không chuyển sang nơi có lãi suất thấp hơn nên thu thêm \(0{,}42\) triệu.</li>
        </ol>
      </details>
    </section>
  `;
}

function g7PhucDong702Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phúc Đồng · Mã 702</h2>
    <p>Làm đề trước rồi đối chiếu. Chú ý phân biệt đề cho <em>tổng</em> hay <em>hiệu</em> và ngân hàng nào thực sự giữ tiền trong năm thứ hai. PDF gốc không kèm hướng dẫn chấm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>D.</strong> Khi phân số đã tối giản, mẫu chỉ có thừa số nguyên tố 2 hoặc 5 thì số thập phân hữu hạn. Mẫu 50, 25 và 80 đều thuộc loại đó. Còn \(7/11=0{,}(63)\) là số thập phân vô hạn tuần hoàn.</li>
        <li><strong>B.</strong> \(-\frac79\) là số hữu tỉ vì tử và mẫu đều nguyên, mẫu khác 0. \(\frac38,\frac34\) không nguyên và \(-2\) không tự nhiên.</li>
        <li><strong>C.</strong> Vì x ở mẫu nên \(x\ne0\). Nhân chéo: \(30=-5x\), được \(x=-6\). Thử lại: \(10/(-6)=-5/3\).</li>
        <li><strong>B.</strong> Đề hỏi kết quả <em>sai</em>. \(\sqrt9=3\), không phải \(-3\). Ngược lại, \(-\sqrt4=-2\) đúng vì dấu trừ ở bên ngoài căn.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>D.</strong> Cả 16 và \(-16\) đều cách 0 đúng 16 đơn vị, nên \(x=16\) hoặc \(x=-16\).</li>
        <li><strong>C.</strong> Trong hình hộp chữ nhật, \(AA',BB',CC',DD'\) là bốn cạnh cùng phương và bằng nhau. Vậy \(CC'=AA'=8\) cm; đường chéo không phải cạnh tương ứng.</li>
        <li><strong>C.</strong> On và Om đối nhau nên \(\angle xOn=180^\circ-30^\circ=150^\circ\). Vì Ot phân giác góc xOn, \(\angle xOt=150^\circ:2=75^\circ\).</li>
        <li><strong>C.</strong> Cặp góc đồng vị bằng nhau là dấu hiệu nhận biết \(a\parallel b\) khi c cắt hai đường đó.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Nhận ra thừa số chung và số hạng triệt tiêu</h3>
      <h4>a) Hỗn số âm mang dấu trừ cho cả hỗn số</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(-2\frac56=-\left(2+\frac56\right)\), còn \(\sqrt{25/36}=\frac56\). Cả hai tích đều có thừa số \(\frac72\).</p></div>
      \[\begin{aligned}&\left(-2-\frac56+\frac56\right)\cdot\frac72\\&=-2\cdot\frac72=-7.\end{aligned}\]
      <p>Tự kiểm tra: hai phần phân số triệt tiêu; nếu kết quả còn mẫu 6, hãy xem lại dấu của hỗn số âm.</p>
      <h4>b) Tính lũy thừa và căn trước</h4>
      <p>\(\left(-\frac52\right)^2=\frac{25}{4}\), nên \(5:\frac{25}{4}=5\cdot\frac4{25}=\frac45\). Còn \(\frac{2}{15}\sqrt{\frac94}=\frac{2}{15}\cdot\frac32=\frac15\), và \(2023^0=1\).</p>
      \[\frac45+\frac15-1=0.\]
    </section>

    <section>
      <h3>Bài 2 · Cô lập x, hoặc dùng tỉ số chung nếu có hai ẩn</h3>
      <h4>a) Chia cho hệ số đã bình phương</h4>
      <p>Hệ số của x là \(\left(-\frac54\right)^2=\frac{25}{16}\). Chia hai vế cho hệ số đó: \(x=-\frac54\cdot\frac{16}{25}=-\frac45\). Thử lại: \(-\frac45\cdot\frac{25}{16}=-\frac54\).</p>
      <h4>b) Dùng hiệu chứ không dùng tổng số phần</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết \(x=5k\) và \(y=2k\). Đề cho \(x-y=12\), nên 12 ứng với \(5-2=3\) phần.</p></div>
      <p>\((5-2)k=12\) cho \(k=4\). Vậy <strong>\(x=20,\ y=8\)</strong>. Kiểm tra: \(20-8=12\) và \(20/5=8/2=4\).</p>
      <h4>c) Hai điểm cách \(\frac34\) một khoảng \(\frac45\)</h4>
      <p>\(2025^0=1\) nên \(\left|\frac34-x\right|=1-\frac15=\frac45\). Xét cả hai dấu:</p>
      <ul>
        <li>\(\frac34-x=\frac45\) cho \(x=\frac34-\frac45=-\frac1{20}\).</li>
        <li>\(\frac34-x=-\frac45\) cho \(x=\frac34+\frac45=\frac{31}{20}\).</li>
      </ul>
      <p>Thay lại, cả hai đều cho vế trái \(\frac15+\frac45=1\).</p>
    </section>

    <section>
      <h3>Bài 3 · Chia 150 tấm thiệp theo tỉ lệ 6 : 4 : 5</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giữ đúng thứ tự 7A, 7B, 7C. Lớp 7B ứng với 4 phần, không phải 5 phần.</p></div>
      <p>Đặt số thiệp lần lượt là \(6k,4k,5k\). Ta có \((6+4+5)k=150\), nên \(k=10\). Vậy 7A làm <strong>60</strong>, 7B <strong>40</strong>, 7C <strong>50</strong> tấm. Thử lại cả tổng 150 và tỉ lệ \(6:4:5\).</p>
    </section>

    <section>
      <h3>Bài 4 · Chia góc 140° rồi tính góc kề bù</h3>
      ${g7PhucDongRays([["a",0,196,85],["x",70,155,27],["b",140,73,43],["y",180,60,85]], "Vẽ góc aOb = 140°, đặt tia Ox ở trong góc để chia đôi; Oy là tia đối của Oa.")}
      <p><strong>a)</strong> Ox là phân giác, nên \(\angle aOx=\angle xOb=140^\circ:2=70^\circ\).</p>
      <p><strong>b)</strong> Góc aOx và xOy chung cạnh Ox, hai cạnh còn lại Oa và Oy đối nhau. Hai góc kề bù nên <strong>\(\angle xOy=180^\circ-70^\circ=110^\circ\)</strong>. Tự kiểm tra: \(70^\circ+110^\circ=180^\circ\).</p>
    </section>

    <section>
      <h3>Bài 5 · Hai đường cùng vuông góc, hai góc cùng phía</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 315 156" role="img" aria-label="Đường m vuông góc với by tại D và ax tại E. Đường cắt BC tạo góc BCD bằng 62 độ">
          <path d="M19 48H293 M19 111H293 M80 18V139 M167 139 232 17" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M80 48H91V59H80 M80 100H91V111" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M195.5 48A20 20 0 0 0 206.1 65.7" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="18" y="41">b</text><text x="298" y="53">y</text><text x="18" y="105">a</text><text x="298" y="116">x</text><text x="62" y="22">m</text>
            <text x="64" y="66">D</text><text x="64" y="129">E</text><text x="202" y="42">C</text><text x="188" y="130">B</text><text x="171" y="70" fill="#096f70">62°</text>
          </g>
          <g fill="#183541"><circle cx="80" cy="48" r="2.6"/><circle cx="80" cy="111" r="2.6"/><circle cx="215.5" cy="48" r="2.6"/><circle cx="181.9" cy="111" r="2.6"/></g>
        </svg>
        <figcaption>Hai dấu vuông nằm trên đường m. Các góc BCD và CBE nằm trong dải giữa by và ax, cùng phía với BC.</figcaption>
      </figure>
      <p><strong>a)</strong> Hai đường phân biệt ax và by đều vuông góc với m nên <strong>\(ax\parallel by\)</strong>.</p>
      <p><strong>b)</strong> Với BC là đường cắt hai đường song song, góc BCD và CBE là hai góc trong cùng phía, không phải so le trong. Chúng bù nhau nên <strong>\(\angle CBE=180^\circ-62^\circ=118^\circ\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 6 · Gộp số dư rồi dùng lãi suất của nơi nhận tiền</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cuối năm một, cả hai ngân hàng trả cùng lãi suất 5%. Đầu năm hai, C chuyển <em>toàn bộ</em> số dư sang D, nên không có khoản nào tiếp tục hưởng 4,5% ở C.</p></div>
      <p><strong>a)</strong> Tính theo triệu đồng: C có \(40\cdot1{,}05=42\) và D có \(60\cdot1{,}05=63\). Tổng là <strong>105 triệu đồng</strong>. Có thể kiểm tra nhanh: \((40+60)\cdot1{,}05=105\).</p>
      <p><strong>b)</strong> Sau khi chuyển, C có 0; D có \(63+42=105\) triệu. Cuối năm hai, D trả lãi \(105\cdot0{,}06=6{,}3\) triệu. Tổng cả gốc lẫn lãi là <strong>111,3 triệu đồng</strong>. Tính lãi trên 105, không phải trên số tiền gốc 100.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Biết \(x/5=y/2\) và \(x-y=9\). Tìm x và y.</li>
        <li>Giữ hình Bài 5, đổi góc BCD thành \(70^\circ\). Tính góc CBE.</li>
        <li>Ở Bài 6, nếu không chuyển tiền và giữ nguyên số dư ở từng ngân hàng cho năm hai, tổng cuối năm hai bằng bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Hiệu 3 phần bằng 9, nên một phần là 3. Vậy \(x=15,\ y=6\).</li>
          <li>Hai góc trong cùng phía bù nhau, nên \(\angle CBE=110^\circ\).</li>
          <li>\(42\cdot1{,}045+63\cdot1{,}06=43{,}89+66{,}78=110{,}67\) triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}

function g7PhucDong703Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phúc Đồng · Mã 703</h2>
    <p>Làm đề trước, rồi đọc khung <strong>Bắt đầu từ đâu?</strong> và tự viết bước tiếp theo. Bài 4(b) có cách ghi tên tia không rõ; phần hình học giải thích cách hiểu trước khi tính. PDF gốc không kèm hướng dẫn chấm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>A.</strong> \(\sqrt2\) là số vô tỉ. Ba số còn lại đều là số nguyên: \(-22\), \(\sqrt{169}=13\) và \(-64/8=-8\).</li>
        <li><strong>A.</strong> \(\frac25\) thuộc \(\mathbb Q\). \(-\frac92\) không nguyên, \(16{,}2\) không tự nhiên và \(-99\) là số nguyên âm.</li>
        <li><strong>D.</strong> Nhân hai vế của \(\frac{x}{-9}=\frac{16}{45}\) với \(-9\): \(x=-\frac{16}{5}\). Kiểm tra dấu: chia kết quả âm cho \(-9\) cho vế phải dương.</li>
        <li><strong>B.</strong> \(\sqrt{121}=11\), vì \(11^2=121\) và 11 không âm. Không lấy \(-11\) cho căn bậc hai số học.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>B.</strong> Tính chia trước khi trừ: \(2^6:2^2-2^1=2^4-2=14\). Do đó \(2|x|=14\), tức \(|x|=7\). Vậy \(x=7\) hoặc \(x=-7\).</li>
        <li><strong>D.</strong> Hình 4 biểu diễn hình lập phương: sáu mặt là hình vuông, các cạnh bằng nhau. Hình 2 là hình hộp chữ nhật kéo dài, còn hình 1 và 3 có đáy không phải hình vuông.</li>
        <li><strong>C.</strong> Ox và Oy đối nhau. Góc zOt là phần còn lại sau khi trừ \(30^\circ\) và \(60^\circ\) khỏi \(180^\circ\), nên bằng \(90^\circ\). Om là phân giác của zOt nên \(\angle mOt=45^\circ\).</li>
        <li><strong>D.</strong> Hai đường thẳng phân biệt a và b cùng vuông góc với c thì \(a\parallel b\). Các phương án của câu này nằm ở đầu trang đề thứ hai.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Nhóm số thập phân và các số đối nhau</h3>
      <h4>a) Đổi thứ tự trong một tích rồi đặt thừa số chung</h4>
      <p>Đưa \(-\frac32\) ra ngoài ở cả hai tích. Vì \(9{,}6+0{,}4=10\), ta có:</p>
      \[\begin{aligned}&\left(-\frac32\right)(9{,}6+0{,}4)\\&=\left(-\frac32\right)\cdot10=-15.\end{aligned}\]
      <h4>b) Tìm hai cặp triệt tiêu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \((-1)^3=-1\), còn hỗn số khác 0 nâng lên lũy thừa 0 bằng 1. Hai hạng tử giữa có cùng độ lớn nhưng trái dấu.</p></div>
      <p>\(\left|-\frac{13}{12}\right|=\frac{13}{12}\) và \(\sqrt{169/144}=\frac{13}{12}\). Thay vào, ta được \(-1+\frac{13}{12}-\frac{13}{12}+1=\boxed{0}\).</p>
    </section>

    <section>
      <h3>Bài 2 · Giữ dấu âm trước x</h3>
      <h4>a) Tìm −x trước</h4>
      <p>\(\left(-\frac23\right)^2=\frac49\), nên \(\frac49-x=\frac83=\frac{24}{9}\). Trừ \(\frac49\) ở hai vế được \(-x=\frac{20}{9}\). Vậy <strong>\(x=-\frac{20}{9}\)</strong>; thay lại được \(\frac49+\frac{20}{9}=\frac83\).</p>
      <h4>b) Tìm tỉ số chung từ tổng</h4>
      <p>Viết \(x=7k\) và \(y=3k\). Từ \((7+3)k=40\), có \(k=4\); vậy <strong>\(x=28,\ y=12\)</strong>. Kiểm tra tổng 40 và \(28/7=12/3=4\).</p>
      <h4>c) Tính 4⁴ trước rồi xét hai dấu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \((-2)^4=16\), còn \(4^4=256\). Nhân hai vế với 16 để bỏ hệ số \(\frac1{16}\), không bỏ dấu giá trị tuyệt đối.</p></div>
      \[|x+256|=16\cdot16=256.\]
      <ul>
        <li>\(x+256=256\) cho \(x=0\).</li>
        <li>\(x+256=-256\) cho \(x=-512\).</li>
      </ul>
      <p>Cả hai đều cho vế trái ban đầu \(256:16=16\). Số 0 không bị loại vì x không ở mẫu.</p>
    </section>

    <section>
      <h3>Bài 3 · Tách dữ kiện cần dùng khỏi phần mô tả</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Phần nói về đất và độ mặn giải thích bối cảnh. Để tính số cây, dùng tỉ lệ \(6:7:9\) của ba nhóm và tổng 440 cây.</p></div>
      <p>Gọi số cây của A, B và C lần lượt là \(6k,7k,9k\). Tổng \((6+7+9)k=440\) cho \(k=440:22=20\). Vậy lần lượt trồng <strong>120, 140 và 180 cây</strong>. Kiểm tra: \(120+140+180=440\), và chia mỗi số cho 20 được đúng tỉ lệ.</p>
    </section>

    <section>
      <h3>Bài 4 · Từ góc kề bù đến góc đối đỉnh</h3>
      ${g7PhucDongRays([["x",0,196,85],["y",80,144,18],["z",180,60,85],["t",260,110,144]], "Theo cách hiểu ở ý b, Ox và Oz đối nhau, Oy và Ot đối nhau.")}
      <p><strong>a)</strong> Ox và Oz đối nhau, nên xOy và yOz kề bù. Do đó <strong>\(\angle yOz=180^\circ-80^\circ=100^\circ\)</strong>.</p>
      <p class="note"><strong>Đọc ý b:</strong> Bản in gọi \(xOy\) là “tia”, nhưng \(xOy\) là tên góc. Nếu hiểu ý đề là <em>Ot là tia đối của Oy</em> (để tạo góc đối đỉnh với xOy), ta giải như sau. Nếu giữ nguyên câu chữ, Ot chưa được xác định.</p>
      <p><strong>b)</strong> Với cách hiểu đó, hai cạnh của góc zOt lần lượt đối với Ox và Oy. Hai góc zOt và xOy đối đỉnh, nên <strong>\(\angle zOt=80^\circ\)</strong>. Kiểm tra theo cách khác: zOt kề bù với yOz, nên bằng \(180^\circ-100^\circ\).</p>
    </section>

    <section>
      <h3>Bài 5 · Chuyển góc qua hai đường song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 330 172" role="img" aria-label="AC và BD cắt hai đường chéo AB và CD; xAB và ABD là hai góc so le trong bằng 80 độ, tCx phẩy bằng 115 độ">
          <path d="M20 56H305 M20 123H305 M78 145 100 19 M178 18 238 147" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M75.5 56A18 18 0 0 0 90.4 73.7 M99.8 123A18 18 0 0 0 84.9 105.3 M218.7 56A23 23 0 0 0 186 35.2" fill="none" stroke="#096f70" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="27" y="48">x</text><text x="285" y="48">x′</text><text x="27" y="116">y</text><text x="285" y="115">y′</text>
            <text x="79" y="18">z</text><text x="61" y="152">z′</text><text x="165" y="19">t</text><text x="241" y="154">t′</text>
            <text x="82" y="49">A</text><text x="66" y="139">B</text><text x="196" y="76">C</text><text x="212" y="140">D</text>
            <text x="52" y="80" fill="#096f70">80°</text><text x="103" y="113" fill="#096f70">80°</text><text x="218" y="37" fill="#096f70">115°</text>
          </g>
          <g fill="#183541"><circle cx="93.5" cy="56" r="2.6"/><circle cx="81.8" cy="123" r="2.6"/><circle cx="195.7" cy="56" r="2.6"/><circle cx="226.8" cy="123" r="2.6"/></g>
        </svg>
        <figcaption>Dùng AB để chứng minh song song, rồi dùng CD để đưa góc 115° từ C xuống D.</figcaption>
      </figure>
      <p><strong>a)</strong> Góc xAB và ABD nằm giữa AC và BD, ở hai phía của đường cắt AB. Vì hai góc so le trong này đều bằng \(80^\circ\), suy ra <strong>\(AC\parallel BD\)</strong>.</p>
      <p><strong>b)</strong> Qua đường cắt CD, góc \(tDy'\) đồng vị với \(tCx'\), nên bằng \(115^\circ\). Tại D, DB đối với \(Dy'\) và \(Dt'\) đối với Dt, nên \(BDt'\) đối đỉnh với \(tDy'\). Vậy <strong>\(\angle BDt'=115^\circ\)</strong>. Góc \(65^\circ\) là góc kề bù, không phải góc đề hỏi.</p>
    </section>

    <section>
      <h3>Bài 6 · Tách số dư cuối năm một khỏi tiền gốc của năm hai</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dùng đơn vị triệu đồng. Tính lãi của từng quỹ riêng vì lãi suất khác nhau. Sau đó chuyển đúng một nửa số dư quỹ A, rồi tính năm thứ hai từ các số dư mới.</p></div>
      <p><strong>a)</strong> Cuối năm thứ nhất A có \(100\cdot1{,}05=105\), B có \(80\cdot1{,}08=86{,}4\). Tổng là <strong>191,4 triệu đồng</strong>.</p>
      <p><strong>b)</strong> Chuyển \(105:2=52{,}5\) sang B, nên A còn \(52{,}5\) và B có \(86{,}4+52{,}5=138{,}9\). Kiểm tra tổng vẫn bằng \(191{,}4\).</p>
      <p>Cuối năm thứ hai, A có \(52{,}5\cdot1{,}10=57{,}75\), B có \(138{,}9\cdot1{,}06=147{,}234\). Tổng là <strong>204,984 triệu đồng</strong>, tức <strong>204 984 000 đồng</strong>.</p>
      <p><strong>Thử lại bằng tiền lãi:</strong> Năm hai A lãi \(5{,}25\), B lãi \(8{,}334\) triệu. Tổng \(191{,}4+5{,}25+8{,}334=204{,}984\) triệu. Không làm tròn giữa các bước.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \(\frac18|x+2^4|=2\).</li>
        <li>Giữ hình Bài 5 nhưng đổi góc \(tCx'\) thành \(125^\circ\). Tính góc \(BDt'\).</li>
        <li>Ở Bài 6, nếu giữ tiền ở từng quỹ trong năm thứ hai, không chuyển tiền, tổng cuối năm hai là bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(|x+16|=16\), nên \(x+16=\pm16\). Vậy \(x=0\) hoặc \(x=-32\).</li>
          <li>Góc \(tDy'\) đồng vị với \(tCx'\) và đối đỉnh với \(BDt'\). Vì vậy \(\angle BDt'=125^\circ\).</li>
          <li>\(105\cdot1{,}10+86{,}4\cdot1{,}06=115{,}5+91{,}584=207{,}084\) triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
