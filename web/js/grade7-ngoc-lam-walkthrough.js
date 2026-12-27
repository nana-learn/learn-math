// Đề cuối kỳ I THCS Ngọc Lâm, Toán 7. Mã 701 ở trang 1–2, mã 702 ở trang 3–4.
function g7NgocLamOppositeAngles() {
  return `<figure class="exam-diagram">
    <svg viewBox="0 0 262 126" role="img" aria-label="Hai đường cắt nhau tại O: Ox đối với Oy, Oz đối với Ot. Hai góc yOz và xOt được đánh dấu giống nhau">
      <path d="M29 63H231 M77 111 173 15" fill="none" stroke="#334d5b" stroke-width="2"/>
      <path d="M154 63A29 29 0 0 0 145.5 42.5 M96 63A29 29 0 0 0 104.5 83.5" fill="none" stroke="#096f70" stroke-width="2"/>
      <g fill="#183541" font-size="14"><text x="18" y="68">z</text><text x="237" y="68">t</text><text x="179" y="21">x</text><text x="64" y="114">y</text><text x="106" y="56">O</text><circle cx="125" cy="63" r="2.5"/></g>
    </svg>
    <figcaption>Câu 8: Muốn tìm góc đối đỉnh, thay cả hai tia của góc bằng hai tia đối, không chỉ thay một tia.</figcaption>
  </figure>`;
}

function g7NgocLamBrokenLine({ top, bottom, middle, upperRay, lowerRay, sideAngle, topAngle, bendAngle }) {
  const bx = 72, by = 135, ty = 49, ey = 92, ex = 180;
  const ax = Math.round(bx + (by - ty) / Math.tan(sideAngle * Math.PI / 180));
  const tx = Math.round(ex + (ey - ty) / Math.tan(topAngle * Math.PI / 180));
  const nx = Math.round(ex + (by - ey) / Math.tan(bendAngle * Math.PI / 180));
  const edgeX = y => Math.round(bx + (by - y) * (ax - bx) / (by - ty));
  return `<figure class="exam-diagram">
    <svg viewBox="0 0 339 169" role="img" aria-label="Hai đoạn ngang A${top} và B${bottom}; tia ${middle}P nằm giữa ${middle}${top} và ${middle}${bottom} và song song hai đoạn ngang">
      <path d="M${edgeX(156)} 156L${edgeX(17)} 17 M${ax} 49H${tx}L180 92 ${nx} 135H72" fill="none" stroke="#334d5b" stroke-width="2"/>
      <path d="M180 92H${nx+4}" fill="none" stroke="#096f70" stroke-width="2" stroke-dasharray="5 4"/>
      <g fill="#183541" font-size="14">
        <text x="${ax-16}" y="43">A</text><text x="57" y="131">B</text>
        <text x="${edgeX(17)-11}" y="19">${upperRay}</text><text x="${edgeX(156)-11}" y="158">${lowerRay}</text>
        <text x="${tx+4}" y="44">${top}</text><text x="${nx+5}" y="140">${bottom}</text><text x="162" y="96">${middle}</text><text x="${nx+6}" y="97" fill="#096f70">P</text>
        <text x="${ax+11}" y="41">${sideAngle}°</text><text x="84" y="153">${180-sideAngle}°</text>
        <text x="${tx-43}" y="65">${topAngle}°</text><text x="${nx-48}" y="129">${bendAngle}°</text>
      </g>
      <g fill="#183541"><circle cx="${ax}" cy="49" r="2.5"/><circle cx="72" cy="135" r="2.5"/><circle cx="${tx}" cy="49" r="2.5"/><circle cx="180" cy="92" r="2.5"/><circle cx="${nx}" cy="135" r="2.5"/></g>
    </svg>
    <figcaption>Nét đứt là tia phụ ${middle}P, chỉ vẽ sau khi chứng minh A${top} song song B${bottom}.</figcaption>
  </figure>`;
}

function g7NgocLam701Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngọc Lâm · Mã 701</h2>
    <p>Làm đề trước, rồi mở từng phần để đối chiếu. Hãy đặc biệt để ý hai dấu cần xét khi giải phương trình và điều kiện khác 0 khi khử mẫu. PDF gốc không kèm hướng dẫn chấm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>C.</strong> Nhân cả tử và mẫu của \(\frac25\) với 2, được \(\frac4{10}\). Nhân chỉ tử hoặc chỉ mẫu sẽ đổi giá trị phân số.</li>
        <li><strong>C.</strong> \(\sqrt3\) vô tỉ vì 3 không phải số chính phương. \(-4\), 0 và \(\frac23\) đều là số hữu tỉ.</li>
        <li><strong>B.</strong> \(\sqrt{16}=4\) vì \(4^2=16\) và 4 không âm. Căn số học không lấy \(-4\).</li>
        <li><strong>D.</strong> Giá trị tuyệt đối là khoảng cách đến 0, nên \(|-7|=7\), không phải \(-7\). Đề hỏi cách viết <em>sai</em>.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 5–8 · Điền số và xét đúng, sai</h3>
      <ol start="5">
        <li><strong>9,3.</strong> Giữ đến hàng phần mười của \(9{,}2745\). Chữ số hàng phần trăm là 7 nên tăng chữ số 2 thành 3.</li>
        <li><strong>\(8000\ \text{cm}^3\).</strong> Hình lập phương có ba kích thước đều bằng 20 cm. Thể tích là \(20^3=20\cdot20\cdot20=8000\); không dừng ở diện tích \(20^2\).</li>
        <li><strong>A đúng, B đúng.</strong> Từ \(a/b=c/d\), nhân chéo được \(ad=bc\). Chia hai vế của đẳng thức này cho \(cd\) cho \(a/c=b/d\) (ý A); chia cho \(ab\) cho \(d/b=c/a\) (ý B). Các mẫu dùng được vì cả bốn số khác 0.</li>
        <li><strong>A đúng, B sai.</strong> Oy đối với Ox, Ot đối với Oz, nên yOt đối đỉnh với xOz. Đổi cả hai cạnh của xOt thì được yOz, không phải yOt.</li>
      </ol>
      ${g7NgocLamOppositeAngles()}
    </section>

    <section>
      <h3>Bài 1 · Nhóm hạng tử và tính theo thứ tự</h3>
      <h4>a) Ghép hai số cùng mẫu</h4>
      <p>Dấu cộng trước ngoặc không đổi dấu bên trong. Ta có \(\frac23+\left(\frac43-1\right)=\frac{2+4}{3}-1=2-1=\boxed{1}\).</p>
      <h4>b) Đặt thừa số chung, giữ dấu trừ</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai tích có chung \(-\frac72\). Đưa số này ra ngoài rồi mới tính hiệu bên trong ngoặc.</p></div>
      \[\begin{aligned}&\left(-\frac72\right)\left(-\frac67-\frac17-5\right)\\&=\left(-\frac72\right)(-1-5)\\&=\left(-\frac72\right)(-6)=21.\end{aligned}\]
      <p>Kiểm tra dấu: số trong ngoặc âm và thừa số bên ngoài âm, nên tích dương.</p>
      <h4>c) Tách phép nhân, phép chia và lũy thừa</h4>
      <p>\(\left|-\frac9{40}\right|\sqrt{100}=\frac9{40}\cdot10=\frac94\). Mặt khác \(0{,}5:\frac47=\frac12\cdot\frac74=\frac78\), và \(2023^0=1\).</p>
      \[\frac94-\frac78+1=\frac{18-7+8}{8}=\frac{19}{8}.\]
      <p>Khi chia cho một phân số, nhân với số nghịch đảo; không nhân với chính phân số đã cho.</p>
    </section>

    <section>
      <h3>Bài 2 · Cô lập ẩn rồi thử lại</h3>
      <h4>a) Trừ cùng một số ở hai vế</h4>
      <p>\(x=-\frac52-\frac72=-\frac{12}{2}=\boxed{-6}\). Thử lại: \(-6+\frac72=-\frac52\).</p>
      <h4>b) Đặt điều kiện trước khi nhân chéo</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(x-2\) buộc \(x\ne2\). Nhân chéo sẽ tạo bình phương của <em>cả</em> \(x-2\), nên phải xét hai dấu.</p></div>
      <p>Từ \(\frac{x-2}{2}=\frac{50}{x-2}\) suy ra \((x-2)^2=100\). Nếu \(x-2=10\) thì \(x=12\); nếu \(x-2=-10\) thì \(x=-8\). Cả hai thỏa điều kiện và cho hai vế cùng bằng 5 hoặc cùng bằng \(-5\).</p>
      <h4>c) Tách hai trường hợp sau khi cô lập giá trị tuyệt đối</h4>
      <p>Trừ \(\frac32\) ở hai vế được \(|x+1|=2-\frac32=\frac12\). Từ \(x+1=\frac12\) hoặc \(x+1=-\frac12\), ta được <strong>\(x=-\frac12\) hoặc \(x=-\frac32\)</strong>. Thay lại, cả hai đều cho \(\frac12+\frac32=2\).</p>
    </section>

    <section>
      <h3>Bài 3 · Chia 500 quyển vở theo tỉ lệ 5 : 2 : 3</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tổng 500 quyển ứng với \(5+2+3\) phần bằng nhau. Đừng chia đều cho ba lớp.</p></div>
      <p>Gọi \(k\) là số vở ứng với một phần. Ba lớp 7A, 7B, 7C góp lần lượt \(5k,2k,3k\), nên \(10k=500\) và \(k=50\).</p>
      <p>Vậy ba lớp góp lần lượt <strong>250, 100 và 150 quyển</strong>. Kiểm tra: tổng bằng 500 và chia cả ba số cho 50 được \(5:2:3\).</p>
    </section>

    <section>
      <h3>Bài 4 · Dùng đường song song qua đỉnh của góc gấp khúc</h3>
      ${g7NgocLamBrokenLine({ top: "C", bottom: "E", middle: "D", upperRay: "x", lowerRay: "y", sideAngle: 60, topAngle: 50, bendAngle: 20 })}
      <p><strong>a)</strong> BA và By là hai tia đối nhau. Góc ABE và EBy kề bù, nên \(\angle ABE=180^\circ-120^\circ=\boxed{60^\circ}\).</p>
      <p><strong>b)</strong> Trên đường cắt AB, góc CAx và ABE là hai góc đồng vị cùng bằng \(60^\circ\). Vì vậy <strong>\(AC\parallel BE\)</strong>.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở ý c?</strong> Hai góc đã cho nằm ở hai đỉnh C và E, còn góc cần tìm nằm ở D. Vẽ tia DP hướng sang phải, song song với AC và BE, để chuyển cả hai góc về D.</p></div>
      <p><strong>c)</strong> Qua đường cắt CD, \(\angle CDP=\angle ACD=50^\circ\) (so le trong). Qua đường cắt DE, \(\angle PDE=\angle DEB=20^\circ\) (so le trong). Tia DP nằm trong góc CDE như hình, nên \(\angle CDE=50^\circ+20^\circ=\boxed{70^\circ}\).</p>
    </section>

    <section>
      <h3>Bài 5 · Tìm tổng trước rồi tìm từng ẩn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(s=a+b+c\). Nhân chéo từng phân số với \(1/s\), rồi cộng ba đẳng thức; mỗi biến ở vế trái sẽ xuất hiện hai lần.</p></div>
      <p>Điều kiện: \(a,b,c,s\ne0\). Ta có \(s(b+c+1)=4a\), \(s(a+c+2)=4b\), \(s(a+b-3)=4c\). Cộng lại:</p>
      \[s(2s+1+2-3)=4s.\]
      <p>Vì \(s\ne0\), chia cho s được \(2s=4\), nên \(s=2\). Thay lại và dùng \(b+c=2-a\), \(a+c=2-b\), \(a+b=2-c\):</p>
      <ul>
        <li>\(2(3-a)=4a\), nên \(a=1\).</li>
        <li>\(2(4-b)=4b\), nên \(b=\frac43\).</li>
        <li>\(2(-1-c)=4c\), nên \(c=-\frac13\).</li>
      </ul>
      <p><strong>Thử lại:</strong> Tổng bằng 2 và không mẫu nào bằng 0. Ba phân số lần lượt bằng \(2/4\), \((8/3)/(16/3)\), \((-2/3)/(-4/3)\), đều bằng \(\frac12=1/s\). Vậy <strong>\((a,b,c)=\left(1,\frac43,-\frac13\right)\)</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \(\frac{x-1}{2}=\frac{18}{x-1}\).</li>
        <li>Giữ hình Bài 4, đổi góc ACD thành \(43^\circ\), góc DEB thành \(28^\circ\). Tính góc CDE.</li>
        <li>Trong Bài 5, vì sao phải kiểm tra \(c=-\frac13\) nhưng không cần loại nó chỉ vì âm?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Với \(x\ne1\), nhân chéo được \((x-1)^2=36\). Vậy \(x=7\) hoặc \(x=-5\).</li>
          <li>Tia phụ qua D tách góc thành hai phần \(43^\circ\) và \(28^\circ\), nên kết quả là \(71^\circ\).</li>
          <li>Đề không yêu cầu các biến dương. Chỉ cần các mẫu khác 0 và các tỉ số bằng nhau; \(c=-\frac13\) đáp ứng cả hai khi thay cùng a và b đã tìm.</li>
        </ol>
      </details>
    </section>
  `;
}

function g7NgocLam702Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngọc Lâm · Mã 702</h2>
    <p>Làm đề trước, rồi đọc khung <strong>Bắt đầu từ đâu?</strong> và thử viết dòng tiếp theo. PDF gốc không kèm hướng dẫn chấm. Bài 5 vô nghiệm theo đúng dữ kiện in trong đề; lời giải chỉ rõ điều kiện bị vi phạm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>B.</strong> \(\frac34=\frac{3\cdot2}{4\cdot2}=\frac68\). \(\frac43\) là phân số nghịch đảo chứ không bằng \(\frac34\).</li>
        <li><strong>A.</strong> \(\sqrt2\) là số vô tỉ. \(-1\), 0 và \(\frac52\) đều là số hữu tỉ.</li>
        <li><strong>C.</strong> \(\sqrt{81}=9\) vì \(9^2=81\) và 9 không âm.</li>
        <li><strong>D.</strong> \(|-5|=5\), không phải \(-5\). Giá trị tuyệt đối không thể âm.</li>
      </ol>
    </section>

    <section>
      <h3>Câu 5–8 · Điền số và xét đúng, sai</h3>
      <ol start="5">
        <li><strong>8,3.</strong> Hàng phần mười là 3, hàng phần trăm là 2. Vì \(2&lt;5\) nên giữ 3 rồi bỏ các chữ số sau.</li>
        <li><strong>\(27\,000\ \text{cm}^3\).</strong> Thể tích lập phương là \(30^3=30\cdot30\cdot30=27\,000\), không phải \(30^2\).</li>
        <li><strong>A đúng, B sai.</strong> Từ \(a/b=c/d\) suy ra \(ad=bc\) bằng tích chéo. Muốn kiểm tra B, thử \(a=1,b=2,c=2,d=4\): \(a/b=c/d=1/2\), nhưng \(a/d=1/4\) và \(c/b=1\).</li>
        <li><strong>A đúng, B sai.</strong> Thay cả hai tia Oy và Oz bằng các tia đối, ta được xOt. Với xOz, làm tương tự được yOt, không phải xOt.</li>
      </ol>
      ${g7NgocLamOppositeAngles()}
    </section>

    <section>
      <h3>Bài 1 · Tính gọn các biểu thức</h3>
      <h4>a) Bỏ ngoặc sau dấu cộng</h4>
      <p>Giữ nguyên dấu của các hạng tử, rồi gom mẫu 4: \(\frac94+\left(\frac74-3\right)=\frac{9+7}{4}-3=4-3=\boxed{1}\).</p>
      <h4>b) Đổi thứ tự trong tích rồi đặt thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai tích đều có \(-\frac72\), dù ở vị trí khác nhau. Đặt thừa số đó ra ngoài, giữ dấu trừ giữa hai tích.</p></div>
      \[\begin{aligned}&\left(-\frac72\right)\left(\frac{36}{5}-\frac{11}{5}\right)\\&=\left(-\frac72\right)\frac{25}{5}\\&=\left(-\frac72\right)\cdot5=-\frac{35}{2}.\end{aligned}\]
      <h4>c) Đổi số thập phân để thực hiện phép chia</h4>
      <p>\(\left|-\frac7{20}\right|\sqrt{36}=\frac7{20}\cdot6=\frac{21}{10}\). Vì \(0{,}25=\frac14\), ta có \(0{,}25:\frac54=\frac14\cdot\frac45=\frac15\); còn \(2024^0=1\).</p>
      \[\frac{21}{10}-\frac15+1=\frac{21-2+10}{10}=\frac{29}{10}.\]
      <p>Kiểm tra bằng số thập phân: \(2{,}1-0{,}2+1=2{,}9\).</p>
    </section>

    <section>
      <h3>Bài 2 · Chọn bước đầu theo dạng phương trình</h3>
      <h4>a) Trừ \(\frac74\) ở cả hai vế</h4>
      <p>\(x=\frac12-\frac74=\frac{2-7}{4}=-\frac54\). Thử lại: \(-\frac54+\frac74=\frac12\).</p>
      <h4>b) Nhân chéo, rồi xét cả hai căn của 81</h4>
      <p>Điều kiện \(x\ne-1\). Từ \(\frac{x+1}{3}=\frac{27}{x+1}\) suy ra \((x+1)^2=81\), nên \(x+1=9\) hoặc \(x+1=-9\). Vậy <strong>\(x=8\) hoặc \(x=-10\)</strong>. Cả hai thỏa điều kiện; khi thay vào, hai vế cùng bằng 3 hoặc cùng bằng \(-3\).</p>
      <h4>c) Cô lập giá trị tuyệt đối</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trừ \(\frac43\) trước, rồi mới xét hai dấu của \(x-2\).</p></div>
      <p>\(|x-2|=3-\frac43=\frac53\). Nếu \(x-2=\frac53\) thì \(x=\frac{11}{3}\); nếu \(x-2=-\frac53\) thì \(x=\frac13\). Thử lại: cả hai đều cho vế trái \(\frac53+\frac43=3\).</p>
    </section>

    <section>
      <h3>Bài 3 · Chia 450 quyển sách theo tỉ lệ 3 : 5 : 7</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dùng tên lớp ghi trong đề: 6A, 6B, 6C. Mỗi lớp có số phần khác nhau nhưng một phần có cùng giá trị.</p></div>
      <p>Đặt số sách lần lượt là \(3k,5k,7k\). Vì \((3+5+7)k=450\), nên \(k=450:15=30\).</p>
      <p>Vậy các lớp 6A, 6B, 6C góp lần lượt <strong>90, 150 và 210 quyển</strong>. Kiểm tra tổng 450 và tỉ lệ \(90:150:210=3:5:7\).</p>
    </section>

    <section>
      <h3>Bài 4 · Dùng góc đồng vị và một tia phụ</h3>
      ${g7NgocLamBrokenLine({ top: "M", bottom: "N", middle: "E", upperRay: "z", lowerRay: "t", sideAngle: 70, topAngle: 45, bendAngle: 25 })}
      <p><strong>a)</strong> BA đối với Bt, nên góc ABN và NBt kề bù. Vậy \(\angle ABN=180^\circ-110^\circ=\boxed{70^\circ}\).</p>
      <p><strong>b)</strong> Góc MAz và ABN đồng vị qua AB và cùng bằng \(70^\circ\). Do đó <strong>\(AM\parallel BN\)</strong>.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu ở ý c?</strong> Kẻ tia EP nằm trong góc MEN và song song với AM, BN. Hai đường cắt EM và EN sẽ lần lượt đưa một góc về E.</p></div>
      <p><strong>c)</strong> \(\angle MEP=\angle AME=45^\circ\) qua đường cắt EM, và \(\angle PEN=\angle ENB=25^\circ\) qua đường cắt EN (đều là so le trong). Cộng hai phần được \(\angle MEN=45^\circ+25^\circ=\boxed{70^\circ}\).</p>
    </section>

    <section>
      <h3>Bài 5 · Kiểm tra mẫu số: đề in vô nghiệm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Điều kiện \(a,b,c,a+b+c\ne0\) là một phần của bài toán. Mọi giá trị tìm được đều phải thỏa điều kiện đó.</p></div>
      <p>Đặt \(s=a+b+c\). Nhân chéo từng phân số với \(1/s\) được \(s(b+c+2)=4a\), \(s(a+c+1)=4b\) và \(s(a+b-1)=4c\). Cộng lại:</p>
      \[s(2s+2+1-1)=4s.\]
      <p>Vì \(s\ne0\), suy ra \(2s+2=4\), tức \(s=1\). Khi đó \(a+b-1=a+b-s=-c\). Dùng đẳng thức thứ ba với \(s=1\): \(-c=4c\), nên \(c=0\).</p>
      <p class="note"><strong>Kết luận:</strong> \(c=0\) làm mẫu \(4c\) bằng 0, trái điều kiện. Vì mọi nghiệm đều phải có \(s=1\) và dẫn đến mâu thuẫn này, <strong>Bài 5 không có nghiệm theo đề in</strong>. Không được bỏ phân số thứ ba để nhận một bộ số.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \(\frac{x+2}{4}=\frac9{x+2}\).</li>
        <li>Giữ hình Bài 4 nhưng đổi góc AME thành \(50^\circ\), góc ENB thành \(30^\circ\). Tính góc MEN.</li>
        <li>Vì sao trong Bài 5 không được giữ \(c=0\), dù đẳng thức đã nhân chéo \(s(a+b-1)=4c\) vẫn đúng khi hai vế bằng 0?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Với \(x\ne-2\), nhân chéo được \((x+2)^2=36\), nên \(x=4\) hoặc \(x=-8\).</li>
          <li>Tia EP tách góc MEN thành hai góc \(50^\circ\) và \(30^\circ\), tổng bằng \(80^\circ\).</li>
          <li>Nhân chéo chỉ cho phương trình tương đương trên miền xác định ban đầu. \(c=0\) khiến phân số có mẫu \(4c\) không xác định, nên bị loại.</li>
        </ol>
      </details>
    </section>
  `;
}
