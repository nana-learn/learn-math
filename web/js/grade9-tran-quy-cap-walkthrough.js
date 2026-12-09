// THCS Trần Quý Cáp (Đà Nẵng) · Cuối kỳ I Toán 9 · 2025–2026.
function g9TranQuyCapWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Trần Quý Cáp</h2>
    <p>Làm đề trước rồi đối chiếu. Ở bài rút gọn, nhớ giữ điều kiện của đề gốc sau khi khử nhân tử. Bài 2(c) có một lỗi ở dòng cuối hướng dẫn chấm.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–6</h3>
      <ol>
        <li><strong>D.</strong> \(2x+5y=9\) có dạng \(ax+by=c\) với hai hệ số không đồng thời bằng 0. Ba lựa chọn còn lại chứa bình phương của một hoặc cả hai ẩn.</li>
        <li><strong>B.</strong> Nhân \(a>b\) với 3 dương thì giữ chiều: \(3a>3b\).</li>
        <li><strong>D.</strong> \(2^2=(-2)^2=4\), nên 4 có hai căn bậc hai là 2 và \(-2\). Kí hiệu \(\sqrt4\) chỉ căn bậc hai số học, bằng 2.</li>
        <li><strong>C.</strong> \(50=25\cdot2\), nên \(\sqrt{50}=\sqrt{25}\sqrt2=5\sqrt2\), không đưa nguyên 25 ra khỏi căn.</li>
        <li><strong>D.</strong> Vì \(a,b\ge0\), \(\sqrt{a^2b}=|a|\sqrt b=a\sqrt b\). Khi đưa a vào trong căn, phải bình phương a.</li>
        <li><strong>A.</strong> Tam giác vuông tại B nên AC là cạnh huyền. Với góc C, BC là cạnh kề, do đó \(\cos\alpha=BC/AC\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 7–12</h3>
      <ol start="7">
        <li><strong>B.</strong> Chia đôi một tam giác đều cạnh 2 được tam giác vuông có cạnh đối góc \(60^\circ\) dài \(\sqrt3\) và cạnh huyền dài 2. Vì vậy \(\sin60^\circ=\sqrt3/2\).</li>
        <li><strong>B.</strong> Trong ngữ cảnh tỉ số lượng giác của góc nhọn, đặt máy ở chế độ độ và tính \(\arcsin(0{,}57)\approx34{,}7502^\circ\), làm tròn thành \(35^\circ\). Nếu không giới hạn góc nhọn mà xét đến \(180^\circ\), còn có góc bù xấp xỉ \(145{,}25^\circ\) có cùng sin.</li>
        <li><strong>C.</strong> Xét góc B trong tam giác vuông tại A: cạnh đối là AC, cạnh huyền là BC. Vậy \(\sin B=AC/BC\).</li>
        <li><strong>A.</strong> Mọi đường thẳng qua tâm đều là trục đối xứng của đường tròn, nên có vô số trục.</li>
        <li><strong>D.</strong> Số đo góc ở tâm AOB bằng số đo cung nhỏ AB mà nó chắn, tức \(120^\circ\).</li>
        <li><strong>B.</strong> Cung \(n^\circ\) chiếm \(n/360\) chu vi \(2\pi R\). Suy ra \(\ell=\pi Rn/180\). Thử \(n=360\) phải thu được cả chu vi.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Điều kiện xác định, bất phương trình và phương trình có mẫu</h3>
      <p><strong>a)</strong> \(\sqrt{2x-1}\) xác định khi \(2x-1\ge0\), tức <strong>\(x\ge\frac12\)</strong>. Tại \(x=\frac12\), căn bằng 0 nên vẫn xác định.</p>
      <p><strong>b)</strong> Cộng \(3x\) và trừ 7 ở hai vế được \(7x\lt-21\). Chia cho 7 dương giữ nguyên chiều, nên <strong>\(x\lt-3\)</strong>. Với \(x=-3\), hai vế ban đầu cùng bằng \(-5\), nên không lấy điểm biên.</p>
      <h4>c) Kiểm tra nghiệm sau khi khử mẫu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Các mẫu phải khác 0, nên loại \(x=-1\) và \(x=2\) trước khi nhân hai vế với \((x+1)(x-2)\).</p></div>
      \[\begin{aligned}
      2(x-2)+(x+1)&=3,\\
      3x-3&=3,\\
      x&=2.
      \end{aligned}\]
      <p>Giá trị 2 làm mẫu \(x-2\) bằng 0, nên phải loại. Không còn giá trị nào khác, vậy <strong>phương trình vô nghiệm</strong>.</p>
    </section>

    <section>
      <h3>Bài 2 · Dùng liên hợp, xét dấu và giữ điều kiện</h3>
      <h4>a) Trục căn thức ở mẫu</h4>
      <p>Nhân cả tử và mẫu với \(\sqrt5+1\). Mẫu trở thành \(5-1=4\), nên:</p>
      \[\frac4{\sqrt5-1}=\frac{4(\sqrt5+1)}{4}=\boxed{\sqrt5+1}.\]
      <h4>b) Đưa căn về cùng phần căn</h4>
      <p>\(\sqrt{27}=3\sqrt3\), \(\sqrt{75}=5\sqrt3\) và \(\sqrt{25}=5\). Vì \(5>\sqrt3\), căn cuối bằng \(|5-\sqrt3|=5-\sqrt3\). Cộng các hạng tử:</p>
      \[12\sqrt3-5\sqrt3-5+(5-\sqrt3)=\boxed{6\sqrt3}.\]
      <h4>c) Quy đồng rồi khử đúng nhân tử</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0\), \(t\ne1\). Mẫu \(x-1\) tách được thành \((t-1)(t+1)\). Khi quy đồng, giữ dấu trừ trước cả tử của hai phân thức sau.</p></div>
      <p>Tử số sau quy đồng là \(3(t-1)-(t+1)-(t-3)=t-1\). Do đó:</p>
      \[\frac{t-1}{(t-1)(t+1)}=\frac1{t+1}=\boxed{\frac1{\sqrt{x}+1}}.\]
      <p>Vẫn giữ \(x\ge0,\ x\ne1\). <strong>Đối chiếu bản chấm:</strong> Dòng cuối ghi \(\sqrt{x}+1\), nhưng mẫu còn lại sau khi khử là \(\sqrt{x}+1\), không phải tử. Thử \(x=4\) vào đề gốc được \(1-1+1/3=1/3\), không phải 3.</p>
    </section>

    <section>
      <h3>Bài 3 · Xác định cạnh đối, cạnh kề theo góc E</h3>
      <p>DEF vuông tại D nên EF là cạnh huyền. Nhìn từ E, cạnh không chạm E là DF (cạnh đối); DE là cạnh kề. Từ đó:</p>
      \[\begin{aligned}
      \sin E &= DF/EF, & \cos E &= DE/EF,\\
      \tan E &= DF/DE, & \cot E &= DE/DF.
      \end{aligned}\]
      <p>Kiểm tra: \(\sin E/\cos E=DF/DE\), còn tích của tang và côtang bằng 1.</p>
    </section>

    <section>
      <h3>Bài 4 · Một phần sáu chu vi và một phần sáu diện tích</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 181 169" role="img" aria-label="Đường tròn tâm O bán kính 6 cm. Góc AOB bằng 60 độ. Cung nhỏ AB và hình quạt tương ứng được tô màu.">
          <path d="M84 91 114 39.038 A60 60 0 0 1 144 91Z" fill="#d5eee5"/>
          <circle cx="84" cy="91" r="60" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M84 91 114 39.038 A60 60 0 0 1 144 91Z" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <g fill="#183541" font-size="14"><text x="71" y="104">O</text><text x="115" y="32">A</text><text x="149" y="97">B</text><text x="103" y="82">60°</text><text x="104" y="109">6 cm</text></g>
        </svg>
        <figcaption>Độ dài cung đo dọc theo nét cong; diện tích quạt đo phần tô màu bên trong.</figcaption>
      </figure>
      <p><strong>a)</strong> Cung nhỏ AB đo <strong>\(60^\circ\)</strong>, bằng góc ở tâm. Cung lớn còn lại đo \(360^\circ-60^\circ=\boldsymbol{300^\circ}\). Cung nhỏ bằng một phần sáu vòng nên dài \(\frac16\cdot2\pi\cdot6=\boldsymbol{2\pi}\) cm.</p>
      <p><strong>b)</strong> Lấy một phần sáu diện tích hình tròn: \(S=\frac16\pi\cdot6^2=\boldsymbol{6\pi}\) cm². Kiểm tra bằng \(S=\ell R/2\): \((2\pi)\cdot6/2=6\pi\), đúng như trên.</p>
    </section>

    <section>
      <h3>Bài 5 · Dùng cùng chiều cao cho hai tam giác vuông</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 305 172" role="img" aria-label="Hai người quan sát đứng tại A và B cách nhau 2500 mét. H nằm giữa A và B; máy bay ở C ngay trên H. Góc nâng tại A bằng 37 độ, tại B bằng 30 độ.">
          <path d="M30 132 134.113 53.545 270 132Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M134.113 53.545V132" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M134.113 122H144.113V132" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="18" y="150">A</text><text x="274" y="150">B</text><text x="129" y="45">C</text><text x="129" y="151">H</text><text x="57" y="127">37°</text><text x="213" y="127">30°</text><text x="160" y="161">AB = 2500 m</text></g>
          <g fill="#183541"><circle cx="30" cy="132" r="2.3"/><circle cx="270" cy="132" r="2.3"/><circle cx="134.113" cy="53.545" r="2.3"/><circle cx="134.113" cy="132" r="2.3"/></g>
        </svg>
        <figcaption>Chân đường cao H nằm giữa A và B, nên cộng AH và HB, không lấy hiệu.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chưa biết cả AH lẫn BH, nhưng cả hai đều viết được theo cùng chiều cao h = CH. Với mỗi góc nâng, dùng tang vì h là cạnh đối và đoạn trên mặt đất là cạnh kề.</p></div>
      <p>Trong hai tam giác vuông ACH và BCH, ta có \(AH=h/\tan37^\circ\) và \(BH=h/\tan30^\circ\). Cộng lại và dùng \(AH+BH=2500\):</p>
      \[\begin{aligned}
      h\left(\frac1{\tan37^\circ}+\frac1{\tan30^\circ}\right)&=2500,\\
      h&\approx817{,}235\ \text{m}.
      \end{aligned}\]
      <p>Làm tròn đến mét, <strong>CH ≈ 817 m</strong>. Kiểm tra bằng h chưa làm tròn: AH khoảng 1084,51 m, BH khoảng 1415,49 m, tổng 2500 m. Góc nâng ở A lớn hơn nên A gần H hơn.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Trục căn ở mẫu của \(\frac3{\sqrt7-2}\).</li>
        <li>Với \(x\ge0,\ x\ne4\), rút gọn \(\frac{\sqrt{x}-2}{x-4}\).</li>
        <li>Hai người đứng cách nhau 600 m, nhìn lên một vật ở ngay trên trung điểm với cùng góc nâng \(45^\circ\). Vật cao bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Nhân với liên hợp, mẫu là \(7-4=3\). Kết quả \(\sqrt7+2\).</li>
          <li>\(x-4=(\sqrt{x}-2)(\sqrt{x}+2)\), nên còn \(1/(\sqrt{x}+2)\); vẫn loại \(x=4\).</li>
          <li>Mỗi người cách chân đường cao 300 m. Vì \(\tan45^\circ=1\), chiều cao là 300 m.</li>
        </ol>
      </details>
    </section>
  `;
}
