// THCS Huỳnh Thúc Kháng (Tam Anh, Đà Nẵng) · Cuối kỳ I Toán 9 · Mã 1 và 2.
function g9HuynhThucKhangChoices(first) {
  const notes = first ? [
    String.raw`<strong>B.</strong> Có hai phương trình: \(x=0\) viết được thành \(x+0y=0\), và \(-x-y=1\) có dạng \(ax+by=c\). Hai phương trình còn lại chứa \(xy\) hoặc bình phương của ẩn.`,
    String.raw`<strong>C.</strong> Cho từng thừa số bằng 0: \(5-x=0\) cho \(x=5\), còn \(x-1=0\) cho \(x=1\).`,
    String.raw`<strong>D.</strong> “Ít nhất 16” nghĩa là 16 cũng được chấp nhận: \(x\ge16\).`,
    String.raw`<strong>B.</strong> Cả 6 và \(-6\) khi bình phương đều cho 36. Riêng kí hiệu \(\sqrt{36}\) chỉ căn bậc hai số học, bằng 6.`,
    String.raw`<strong>C.</strong> Điều kiện dưới dấu căn là \(x-1\ge0\), tức \(x\ge1\). Tại \(x=1\), căn bằng 0 và vẫn xác định.`,
    String.raw`<strong>D.</strong> \(\sqrt{M^2N}=|M|\sqrt N=M\sqrt N\) vì \(M\ge0\).`,
    String.raw`<strong>A.</strong> Vì \(5<9\), ta có \(\sqrt5<3\). Còn \(4=\sqrt{16}\), không phải lớn hơn.`,
    String.raw`<strong>A.</strong> Tâm đường tròn là tâm đối xứng duy nhất. Mỗi đường thẳng qua tâm là một trục đối xứng nên có vô số trục.`,
    String.raw`<strong>A.</strong> \(\angle AOB\) có đỉnh O là tâm. Nhìn chữ ở giữa tên góc, không chỉ nhìn hai điểm trên đường tròn.`,
    String.raw`<strong>B.</strong> Nằm <em>trên</em> đường tròn nghĩa là khoảng cách đến tâm bằng đúng bán kính: \(OM=2\) cm.`,
    String.raw`<strong>C.</strong> Hai cung chung hai mút phủ cả đường tròn. Bởi vậy số đo cung lớn bằng \(360^\circ\) trừ số đo cung nhỏ.`,
    String.raw`<strong>D.</strong> Hình quạt chiếm \(n/360\) diện tích hình tròn. Vì thế \(S=\pi R^2n/360\).`,
  ] : [
    String.raw`<strong>C.</strong> Có ba phương trình theo hai ẩn x, y: \(4x-5y=1\), \(-x+0y=2\) và \(0x+6y=8\). Phương trình \(x+y-z=3\) có ba ẩn.`,
    String.raw`<strong>A.</strong> Tích \((5-x)(x+1)\) bằng 0 khi \(x=5\) hoặc \(x=-1\).`,
    String.raw`<strong>B.</strong> “Tối đa 25” nghĩa là không vượt quá 25, nên \(x\le25\).`,
    String.raw`<strong>C.</strong> Hai căn bậc hai của 49 là 7 và \(-7\). Kí hiệu \(\sqrt{49}\) chỉ lấy số không âm 7.`,
    String.raw`<strong>A.</strong> Điều kiện \(x-2\ge0\) cho \(x\ge2\). Không loại trường hợp căn bằng 0.`,
    String.raw`<strong>B.</strong> \(\sqrt{M^2N}=|M|\sqrt N=-M\sqrt N\) vì \(M<0\). Dấu trừ trước M làm kết quả không âm.`,
    String.raw`<strong>D.</strong> Vì \(11>9\), suy ra \(\sqrt{11}>3\). Chẳng hạn ở C, \(2>\sqrt3\) vì \(4>3\).`,
    String.raw`<strong>D.</strong> Mọi đường thẳng qua tâm đều là trục đối xứng, nên có vô số trục. Đường tròn vẫn có một tâm đối xứng.`,
    String.raw`<strong>D.</strong> Nằm <em>bên trong</em> đường tròn nghĩa là \(OM<2\) cm. Dấu bằng sẽ đặt M trên đường tròn.`,
    String.raw`<strong>C.</strong> Hình 3 có đỉnh góc ở chính tâm. Ở hình 4, một cạnh đi qua tâm nhưng đỉnh góc ở ngoài, nên không phải góc ở tâm.`,
    String.raw`<strong>A.</strong> Số đo của cung nhỏ bằng số đo góc ở tâm chắn cung ấy. Nếu góc ở tâm là \(60^\circ\) thì cung nhỏ đo \(60^\circ\).`,
    String.raw`<strong>B.</strong> Cung chiếm \(n/360\) chu vi \(2\pi R\). Suy ra độ dài là \(\pi Rn/180\), không có \(R^2\).`,
  ];
  return [0,6].map(start => String.raw`
    <section>
      <h3>Trắc nghiệm · Câu ${start+1}–${start+6}</h3>
      <ol start="${start+1}">${notes.slice(start,start+6).map(note => `<li>${note}</li>`).join("\n        ")}</ol>
    </section>
  `).join("");
}

function g9HuynhThucKhangAlgebra(first) {
  return first ? String.raw`
    <section>
      <h3>Bài 1 · Đổi chiều bất phương trình và dùng phép cộng đại số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với bất phương trình, theo dõi dấu của số dùng để chia. Với hệ, hai hệ số của y trái dấu, nên cộng hai phương trình để khử y.</p></div>
      <p><strong>a)</strong> Chuyển vế được \(-4x+2x>1-3\), tức \(-2x>-2\). Chia cho \(-2\) phải đổi chiều, được <strong>\(x<1\)</strong>. Thử \(x=0\) cho \(3>1\); tại \(x=1\) hai vế bằng nhau nên không lấy.</p>
      <p><strong>b)</strong> Cộng \(x-y=1\) với \(3x+y=7\) được \(4x=8\), tức \(x=2\). Thay vào phương trình đầu: \(2-y=1\), nên \(y=1\). Kiểm tra phương trình sau: \(3\cdot2+1=7\). Vậy nghiệm là <strong>\((2;1)\)</strong>.</p>
    </section>
    <section>
      <h3>Bài 2 · Xét dấu trước khi đưa thừa số ra ngoài căn</h3>
      <p><strong>a)</strong> \(\sqrt{81}=9\), \(\sqrt{(-2{,}5)^2}=|-2{,}5|=2{,}5\). Vì \(\sqrt2>1\), ta có \(\sqrt{(1-\sqrt2)^2}=|1-\sqrt2|=\sqrt2-1\). Kết quả của căn bậc hai số học phải không âm.</p>
      <p><strong>b) Biểu thức M.</strong> Vì \(x>0,y>0\), căn ở mẫu dương. Gộp hai căn thành một, rút gọn trong căn rồi dùng \(x/y>0\):</p>
      \[M=\sqrt{\frac{108x^3y}{3xy^3}}=\sqrt{\frac{36x^2}{y^2}}=\boxed{\frac{6x}{y}}.\]
      <p><strong>Biểu thức N.</strong> Rút gọn \(\sqrt{48}=4\sqrt3\), \(\sqrt{27}=3\sqrt3\). Nhân tử và mẫu của phân số với biểu thức liên hợp \(\sqrt3+2\):</p>
      \[\frac1{\sqrt3-2}=\frac{\sqrt3+2}{3-4}=-\sqrt3-2.\]
      <p>Vì thế \(N=20\sqrt3-9\sqrt3-\sqrt3-2=\boxed{10\sqrt3-2}\). Phân số ban đầu âm vì \(\sqrt3-2<0\), khớp với dấu sau khi trục căn.</p>
    </section>
  ` : String.raw`
    <section>
      <h3>Bài 1 · Đổi chiều bất phương trình và dùng phép cộng đại số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với bất phương trình, theo dõi dấu của số dùng để chia. Với hệ, y và \(-y\) sẽ triệt tiêu khi cộng vế với vế.</p></div>
      <p><strong>a)</strong> Chuyển vế được \(4x-6x\le-1-3\), tức \(-2x\le-4\). Chia cho \(-2\) và đổi chiều, được <strong>\(x\ge2\)</strong>. Thử \(x=2\) cho hai vế cùng bằng 11, nên lấy dấu bằng.</p>
      <p><strong>b)</strong> Cộng \(x+y=2\) với \(2x-y=1\) được \(3x=3\), tức \(x=1\). Thay vào phương trình đầu: \(1+y=2\), nên \(y=1\). Kiểm tra phương trình sau: \(2\cdot1-1=1\). Vậy nghiệm là <strong>\((1;1)\)</strong>.</p>
    </section>
    <section>
      <h3>Bài 2 · Xét dấu trước khi đưa thừa số ra ngoài căn</h3>
      <p><strong>a)</strong> \(\sqrt{64}=8\), \(\sqrt{(-1{,}7)^2}=|-1{,}7|=1{,}7\). Vì \(2>\sqrt3\), ta có \(\sqrt{(2-\sqrt3)^2}=|2-\sqrt3|=2-\sqrt3\).</p>
      <p><strong>b) Biểu thức M.</strong> Hai biểu thức dưới dấu căn đều không âm vì \(x\ge0\). Nhân chúng trong một căn. Vì \(y<0\), nhớ dùng \(|y|=-y\):</p>
      \[M=\sqrt{144x^4y^2}=12x^2|y|=\boxed{-12x^2y}.\]
      <p>Phép rút gọn vẫn đúng tại \(x=0\) như điều kiện đề cho; khi đó hai vế cùng bằng 0.</p>
      <p><strong>Biểu thức N.</strong> Rút gọn \(\sqrt{20}=2\sqrt5\), \(\sqrt{45}=3\sqrt5\). Trục căn ở mẫu bằng liên hợp:</p>
      \[\frac1{\sqrt5+2}=\frac{\sqrt5-2}{5-4}=\sqrt5-2.\]
      <p>Trừ <em>cả hai</em> hạng tử của kết quả này: \(N=10\sqrt5-6\sqrt5-(\sqrt5-2)=\boxed{3\sqrt5+2}\).</p>
    </section>
  `;
}

function g9HuynhThucKhangCircle(first) {
  // Cùng cấu hình góc, khác tên điểm và bán kính.
  const [a,b,c,o,h] = first ? ["A","B","C","O","H"] : ["M","P","N","I","Q"];
  return String.raw`
    <section>
      <h3>Bài 3 · Từ tam giác vuông đến tiếp tuyến và cung nhỏ</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 220 213" role="img" aria-label="Tam giác vuông tại ${a}. Đường tròn tâm ${o}, đường kính ${a}${c}, gặp cạnh huyền tại ${h} và ${c}. Hình quạt nhỏ giữa hai bán kính ${o}${a} và ${o}${h} được tô màu.">
          <path d="M118 125H46 A72 72 0 0 1 82 62.646Z" fill="#d5eee5"/>
          <circle cx="118" cy="125" r="72" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M46 41.862V125H190Z M46 117H54V125" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M118 125 82 62.646 M46 125 A72 72 0 0 1 82 62.646" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <g fill="#183541" font-size="14"><text x="33" y="137">${a}</text><text x="35" y="36">${b}</text><text x="195" y="130">${c}</text><text x="113" y="145">${o}</text><text x="82" y="55">${h}</text><text x="144" y="121">30°</text></g>
          <g fill="#183541"><circle cx="46" cy="41.862" r="2.3"/><circle cx="46" cy="125" r="2.3"/><circle cx="190" cy="125" r="2.3"/><circle cx="118" cy="125" r="2.3"/><circle cx="82" cy="62.646" r="2.3"/></g>
        </svg>
        <figcaption>Góc nội tiếp tại ${c} và góc ở tâm tại ${o} cùng chắn cung nhỏ ${a}${h}; đoạn ${a}${b} vuông góc bán kính tại ${a}.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giải tam giác trước để tìm đường kính. Sau đó tìm góc nội tiếp chắn cung cần tính. Nếu cùng chắn một cung, số đo góc ở tâm bằng hai lần số đo góc nội tiếp.</p></div>
      ${first ? String.raw`
        <p><strong>a)</strong> \(\angle B=90^\circ-30^\circ=60^\circ\). Đối với góc C, AB là cạnh đối: \(BC=8/\sin30^\circ=16\) cm. Mặt khác \(AC=8/\tan30^\circ=8\sqrt3\) cm. Kiểm tra: \(8^2+(8\sqrt3)^2=16^2\).</p>
        <p><strong>b)</strong> A thuộc đường tròn đường kính AC, và OA nằm trên AC. Vì \(AB\perp AC\) tại A, AB vuông góc OA tại đầu mút A của bán kính, nên <strong>AB là tiếp tuyến tại A</strong>.</p>
        <p><strong>c)</strong> H là giao điểm thứ hai của BC với đường tròn, nên \(\angle ACH=\angle ACB=30^\circ\). Đây là góc nội tiếp chắn cung AH không chứa C. Góc ở tâm \(\angle AOH=60^\circ\), bán kính \(OA=4\sqrt3\) cm. Độ dài cung nhỏ AH là:</p>
        \[\ell=\frac{60}{360}\cdot 2\pi\cdot4\sqrt3=\boxed{\frac{4\pi\sqrt3}{3}}\quad(\text{cm}).\]
      ` : String.raw`
        <p><strong>a)</strong> \(\angle P=90^\circ-30^\circ=60^\circ\). Với góc N, MN là cạnh kề: \(MP=12\tan30^\circ=4\sqrt3\) cm và \(NP=12/\cos30^\circ=8\sqrt3\) cm. Kiểm tra: \(12^2+(4\sqrt3)^2=(8\sqrt3)^2\).</p>
        <p><strong>b)</strong> M thuộc đường tròn tâm I, đường kính MN. Vì MP vuông góc MN tại M nên MP vuông góc bán kính IM tại M. Vậy <strong>MP là tiếp tuyến tại M</strong>.</p>
        <p><strong>c)</strong> Q là giao điểm thứ hai của NP với đường tròn, nên \(\angle MNQ=30^\circ\). Đây là góc nội tiếp chắn cung MQ không chứa N. Do đó \(\angle MIQ=60^\circ\) và \(IM=12/2=6\) cm. Diện tích hình quạt nhỏ là:</p>
        \[S=\frac{60}{360}\cdot\pi\cdot 6^2=\boxed{6\pi}\quad(\text{cm}^2).\]
      `}
      <p>Kiểm tra: góc \(60^\circ\) chiếm một phần sáu vòng tròn, nên chỉ lấy một phần sáu ${first ? "chu vi, không lấy diện tích" : "diện tích hình tròn, không lấy chu vi"}.</p>
    </section>
  `;
}

function g9HuynhThucKhangWalkthrough(code) {
  const first = code === 1;
  const [disc, cog, wheel, metres, perTurn, rounded, turns, whole, guide] = first
    ? [14,4,67,2000,"2{,}345","7{,}4","271{,}48",272,270]
    : [16,5,65,3000,"2{,}08","6{,}5","459{,}10",460,462];
  return String.raw`
    <h2>Chữa đề từng bước · THCS Huỳnh Thúc Kháng · Mã ${code}</h2>
    <p>Làm đề trước rồi đối chiếu. Ở bài đường tròn, xác định góc chắn cung trước khi dùng công thức. Ở bài xe đạp, giữ giá trị chính xác đến bước cuối để tránh sai số tích lũy.</p>
    ${g9HuynhThucKhangChoices(first)}
    ${g9HuynhThucKhangAlgebra(first)}
    ${g9HuynhThucKhangCircle(first)}
    <section>
      <h3>Bài 4(a) · Đặt \(t=\sqrt{x}\) để phân tích mẫu</h3>
      ${first ? String.raw`
        <p>Đặt \(t=\sqrt{x}>0\), \(t\ne1\). Khi đó \(x-1=(t-1)(t+1)\) và \(x+\sqrt{x}=t(t+1)\). Rút gọn hai phân thức rồi quy đồng:</p>
        \[\begin{aligned}
        A&=\frac{t}{t-1}-\frac1{t(t-1)}\\
         &=\frac{t^2-1}{t(t-1)}=\frac{t+1}{t}.
        \end{aligned}\]
        <p>Để \(A=3\), cần \(t+1=3t\), nên \(t=1/2\) và <strong>\(x=1/4\)</strong>. Giá trị này thỏa điều kiện; thay \(t=1/2\) vào dạng rút gọn được 3.</p>
      ` : String.raw`
        <p>Đặt \(t=\sqrt{x}>0\), \(t\ne2\). Vì \(x-2\sqrt{x}=t(t-2)\) và \(x-4=(t-2)(t+2)\), ta được:</p>
        \[\begin{aligned}
        A&=\frac1{t-2}-\frac4{(t-2)(t+2)}\\
         &=\frac{t+2-4}{(t-2)(t+2)}=\frac1{t+2}.
        \end{aligned}\]
        <p>Để \(A=2/5\), cần \(5=2(t+2)\), nên \(t=1/2\) và <strong>\(x=1/4\)</strong>. Giá trị này thỏa điều kiện và \(1/(t+2)=2/5\).</p>
      `}
    </section>
    <section>
      <h3>Bài 4(b) · Nối số vòng quay với quãng đường</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Một vòng bàn đạp kéo xích đi một chu vi giò đĩa. Chia đoạn xích đó cho chu vi líp để tìm số vòng quay của bánh xe. Giả sử xích và bánh xe không trượt.</p></div>
      <ol>
        <li>Giò đĩa có chu vi \(${2*disc}\pi\) cm, líp có chu vi \(${2*cog}\pi\) cm. Một vòng bàn đạp làm líp và bánh xe quay \(\frac{${2*disc}\pi}{${2*cog}\pi}=\frac{${disc}}{${cog}}\) vòng.</li>
        <li>Mỗi vòng bánh xe đi \(${wheel}\pi\) cm. Vậy một vòng bàn đạp đi \(\frac{${disc}}{${cog}}\cdot${wheel}\pi\) cm, tức \(${perTurn}\pi\) m. Làm tròn đến hàng phần mười: <strong>\(${rounded}\) m</strong>.</li>
        <li>Để đi đúng \(${metres}\) m trong mô hình, dùng quãng đường <em>chưa làm tròn</em>: \(\frac{${metres}}{${perTurn}\pi}\approx${turns}\) vòng. Nếu chỉ đếm vòng nguyên và cần đi <em>ít nhất</em> quãng đường ấy, phải làm tròn lên: <strong>${whole} vòng</strong>.</li>
      </ol>
      <p><strong>Đối chiếu bản chấm:</strong> Bản chấm lấy \(${metres}:${rounded}\) rồi làm tròn, cho khoảng ${guide} vòng. Kết quả khác vì đã làm tròn quãng đường mỗi vòng trước khi chia; giá trị theo mô hình là khoảng \(${turns}\) vòng.</p>
    </section>
    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(\sqrt{(x-3)^2}\) với \(x<3\).</li>
        <li>Góc nội tiếp \(40^\circ\) chắn cung nhỏ của đường tròn bán kính 9 cm. Tính độ dài cung đó.</li>
        <li>Giò đĩa bán kính 12 cm, líp bán kính 4 cm, bánh xe đường kính 60 cm. Tính quãng đường chính xác sau một vòng bàn đạp.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(\sqrt{(x-3)^2}=|x-3|=3-x\) vì \(x-3<0\).</li>
          <li>Góc ở tâm bằng \(80^\circ\), nên cung dài \(\frac{80}{360}\cdot18\pi=4\pi\) cm.</li>
          <li>Bánh xe quay \(12/4=3\) vòng, đi \(3\cdot60\pi=180\pi\) cm, tức \(1{,}8\pi\) m.</li>
        </ol>
      </details>
    </section>
  `;
}

function g9HuynhThucKhang1Walkthrough() { return g9HuynhThucKhangWalkthrough(1); }
function g9HuynhThucKhang2Walkthrough() { return g9HuynhThucKhangWalkthrough(2); }
