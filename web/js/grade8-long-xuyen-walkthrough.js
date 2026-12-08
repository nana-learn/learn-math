// THCS Long Xuyên (Hải Phòng) · Giữa kỳ I Toán 8 · Đề số 1 · 2026–2027.
function g8LongXuyenWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Long Xuyên · Đề số 1</h2>
    <p>Làm đề trước rồi đối chiếu. Ở bài hình, nối các đỉnh theo đúng thứ tự để nhận ra đường chéo. Ở bài khu vườn, các số 15 và 10 đo phần cạnh không giáp ô rau, không phải hai cạnh của ô rau.</p>

    <section>
      <h3>Câu 1 · Phân biệt hệ số và phần biến</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Xem biểu thức có viết được thành một số nhân với các lũy thừa của biến có số mũ nguyên không âm hay không.</p></div>
      <p><strong>a)</strong> Hai đơn thức là <strong>\(-4xy^2\)</strong> và <strong>\((\sqrt2+1)x^2y\)</strong>. Ở biểu thức thứ hai, dấu căn chỉ phủ số 2; cả \(\sqrt2+1\) là một hệ số không chứa biến.</p>
      <p>Loại \(\frac2x\) và \(\frac{x}{x+y}\) vì còn biến ở mẫu; loại \(3\sqrt{x}\) vì biến nằm trong căn. \(x-2y\) là hiệu hai hạng tử không đồng dạng nên không gộp thành một đơn thức.</p>
      <p><strong>b)</strong> Trong \(A=-2xy^3\), hệ số là <strong>\(-2\)</strong>; bậc là <strong>\(1+3=4\)</strong>. Biến x có số mũ 1 dù không viết ra.</p>
    </section>

    <section>
      <h3>Câu 2 · Thu gọn rồi mới tìm bậc</h3>
      <p><strong>a)</strong> Hai hạng tử \(x^3\) và \(-x^3\) triệt tiêu. Gộp \(-2xy+5xy=3xy\) và \(1-4=-3\), được <strong>\(A=3xy-3\)</strong>.</p>
      <p><strong>b)</strong> Hạng tử bậc cao nhất còn lại là \(3xy\), có bậc \(1+1=2\). Vậy A có <strong>bậc 2</strong> và <strong>hệ số tự do \(-3\)</strong>. Thử \(x=y=0\) trong đề gốc: chỉ còn \(1-4=-3\), đúng bằng hệ số tự do.</p>
    </section>

    <section>
      <h3>Câu 3 · Phân biệt hai hằng đẳng thức</h3>
      <p><strong>a)</strong> Hai ngoặc giống nhau nên dùng bình phương của một tổng. Hạng tử giữa là hai lần tích của x và 2:</p>
      \[\begin{aligned}
      (x+2)^2&=x^2+2\cdot x\cdot2+2^2\\
             &=\boxed{x^2+4x+4}.
      \end{aligned}\]
      <p><strong>b)</strong> Hai ngoặc có cùng y và chỉ khác dấu trước số 3. Khi nhân, \(3y\) và \(-3y\) triệt tiêu, nên \((y-3)(y+3)=y^2-3^2\), tức <strong>\(y^2-9\)</strong>. Thử \(y=3\): tích và hiệu đều bằng 0.</p>
    </section>

    <section>
      <h3>Câu 4 · Từ tính chất đến dấu hiệu nhận biết</h3>
      <p><strong>a)</strong> Theo thứ tự M–N–P–Q, MQ và NP là hai cạnh đối, còn góc N và góc Q là hai góc đối. Vì MNPQ là hình bình hành, <strong>\(MQ=NP\) và \(\widehat N=\widehat Q\)</strong>.</p>
      <p><strong>b)</strong> AB và CD là hai cạnh đối vừa song song vừa bằng nhau, nên ABCD là hình bình hành. Hình bình hành có một góc vuông thì các góc kề bù và các góc đối bằng nhau, nên cả bốn góc đều vuông. Vậy <strong>ABCD là hình chữ nhật</strong>; chưa đủ dữ kiện để kết luận là hình vuông.</p>
    </section>

    <section>
      <h3>Câu 5 · Gộp theo phần biến và giữ ngoặc khi thay số</h3>
      <p><strong>a)</strong> Vì đang tính tổng, giữ nguyên dấu của từng hạng tử. Nhóm \(x^2\) có hệ số \(1-2=-1\); nhóm xy có hệ số \(-2+5=3\); hai hạng tử chứa \(y^2\) triệt tiêu. Vậy <strong>\(P=-x^2+3xy\)</strong>. Thử \(x=y=1\): \(M=0\), \(N=2\), tổng đúng bằng \(-1+3=2\).</p>
      <p><strong>b)</strong> \(y=-2\) cho \(y^2=(-2)^2=4\), không phải \(-4\). Do đó:</p>
      \[Q=1^3-2\cdot(-2)^2=1-8=\boxed{-7}.\]
    </section>

    <section>
      <h3>Câu 6 · Dùng hai đường chéo, rồi chuyển độ dài sang cạnh đối</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 226 165" role="img" aria-label="Tam giác ABC cân tại A, có đường cao AH. Hình chữ nhật AHCD được tô màu. Hai đường chéo AC và HD cắt nhau ở trung điểm M.">
          <path d="M108 37H188V137H108Z" fill="#d5eee5"/>
          <path d="M28 137 108 37H188V137H28 M108 37V137" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M108 37 188 137 M108 137 188 37" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M108 128H117V137" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="102" y="28">A</text><text x="15" y="153">B</text><text x="194" y="152">C</text><text x="194" y="34">D</text><text x="103" y="154">H</text><text x="158" y="92">M</text></g>
          <g fill="#183541"><circle cx="108" cy="37" r="2.3"/><circle cx="28" cy="137" r="2.3"/><circle cx="188" cy="137" r="2.3"/><circle cx="188" cy="37" r="2.3"/><circle cx="108" cy="137" r="2.3"/><circle cx="148" cy="87" r="2.5"/></g>
        </svg>
        <figcaption>Hình tô màu là AHCD; các đường chéo của nó là AC và HD. Tứ giác ABHD dùng chung cạnh AD.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề cho M là trung điểm của hai đoạn. Hãy xem hai đoạn đó là đường chéo của tứ giác nào, rồi dùng góc vuông từ đường cao AH.</p></div>
      <p><strong>a)</strong> Trong tứ giác AHCD, hai đường chéo AC và HD cắt nhau tại M, là trung điểm của cả hai. Vậy AHCD là hình bình hành. Vì \(AH\perp BC\) và HC nằm trên BC, ta có \(\angle AHC=90^\circ\). Suy ra <strong>AHCD là hình chữ nhật</strong>.</p>
      <p><strong>Đối chiếu bản chấm:</strong> Dòng gọi BD là đường chéo của AHCD bị nhầm tên. B không phải đỉnh của tứ giác này; đường chéo đúng là HD.</p>
      <p><strong>b)</strong> Từ hình chữ nhật AHCD, \(AD\parallel HC\) và \(AD=HC\). Tam giác ABC cân tại A nên đường cao AH đồng thời là trung tuyến, cho \(BH=HC\). Do đó \(AD\parallel BH\) và \(AD=BH\). AD và BH là hai cạnh đối của ABHD, nên <strong>ABHD là hình bình hành</strong>.</p>
    </section>

    <section>
      <h3>Câu 7 · Tính diện tích phần không trồng rau</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 264 222" role="img" aria-label="Vườn hình vuông cạnh x. Ô rau xanh ở góc trên bên phải, cách cạnh trái 15 mét và cách cạnh dưới 10 mét. Đường nét đứt chia phần không trồng rau thành hai hình chữ nhật.">
          <rect x="50" y="34" width="150" height="150" fill="#f7f4e9" stroke="#334d5b" stroke-width="1.7"/>
          <rect x="140" y="34" width="60" height="90" fill="#d5eee5" stroke="#096f70" stroke-width="1.6"/>
          <path d="M140 124V184" fill="none" stroke="#526a75" stroke-width="1.4" stroke-dasharray="4 3"/>
          <path d="M50 24H140 M50 20V28 M140 20V28 M211 124V184 M207 124H215 M207 184H215 M50 195H200 M50 191V199 M200 191V199" fill="none" stroke="#526a75" stroke-width="1.2"/>
          <g fill="#183541" font-size="13" text-anchor="middle"><text x="95" y="17">15 m</text><text x="234" y="159">10 m</text><text x="125" y="213">x (m)</text><text x="170" y="83">Rau</text><text x="95" y="112">Phần 1</text><text x="170" y="160">Phần 2</text></g>
        </svg>
        <figcaption>Hai phần không trồng rau không chồng lên nhau: phần 1 ở bên trái, phần 2 ở ngay dưới ô rau.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Kéo thẳng cạnh trái của ô rau xuống đáy vườn. Phần đất không trồng rau tách thành hai hình chữ nhật có kích thước đọc được trực tiếp từ hình.</p></div>
      <p>Phần 1 rộng 15 m, cao x m. Phần 2 rộng \(x-15\) m, cao 10 m. Ô rau phải có hai cạnh dương nên \(x>15\) và \(x>10\). Cộng hai diện tích không trồng rau:</p>
      \[\begin{aligned}
      15x+10(x-15)&=475\\
      \Rightarrow\quad 25x-150&=475.
      \end{aligned}\]
      <p>Từ \(25x=625\), được <strong>\(x=25\) m</strong>, thỏa điều kiện.</p>
      <p><strong>Cách khác và kiểm tra:</strong> Ô rau rộng \(x-15\), cao \(x-10\), nên phần còn lại là \(x^2-(x-15)(x-10)=25x-150\) m². Vế phải của phương trình phải là <strong>475</strong>, không phải 47 như dòng cuối bản chấm. Với \(x=25\), diện tích vườn là 625 m² và ô rau là \(10\cdot15=150\) m²; hiệu đúng bằng 475 m².</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Thu gọn \(x^3-y^2-x^3+4y^2-6\), rồi tìm bậc và hệ số tự do.</li>
        <li>Giữ hình Câu 6. Nếu \(BC=16\) cm và \(AC=13\) cm, tính AD và HD.</li>
        <li>Giữ cách chia ở Câu 7. Nếu diện tích không trồng rau là 600 m² thì cạnh vườn dài bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Còn \(3y^2-6\), có bậc 2 và hệ số tự do \(-6\).</li>
          <li>H là trung điểm BC nên \(HC=8\) cm và \(AD=HC=8\) cm. Hai đường chéo của hình chữ nhật bằng nhau, nên \(HD=AC=13\) cm.</li>
          <li>Giải \(25x-150=600\) được \(x=30\) m, thỏa \(x>15\). Kiểm tra: \(30^2-15\cdot20=600\) m².</li>
        </ol>
      </details>
    </section>
  `;
}
