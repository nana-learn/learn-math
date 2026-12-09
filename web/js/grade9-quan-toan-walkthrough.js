// THCS Quán Toan (Hồng An, Hải Phòng) · Cuối kỳ I Toán 9 · Mã 901 và 903.
function g9QuanToanChoices(first) {
  const notes = {
    load: String.raw`Biển ghi 10 tấn là giới hạn tối đa: xe được phép có tổng trọng tải \(P\le10\) tấn, kể cả đúng 10 tấn.`,
    central: String.raw`Hình 3 có đỉnh góc ở chính tâm O. Một góc chỉ có cạnh đi qua tâm không nhất thiết là góc ở tâm.`,
    cos: String.raw`\(NP=\sqrt{9^2+12^2}=15\) cm. Với góc N, MN là cạnh kề, nên \(\cos N=MN/NP=9/15=3/5\).`,
    sqrt: String.raw`Căn bậc hai <em>số học</em> phải không âm, nên là \(\sqrt7\), không phải \(\pm\sqrt7\).`,
    system: String.raw`Từ \(2x+y=-3\) suy ra \(y=-3-2x\). Thay vào \(x+3y=1\) được \(-5x=10\), nên \(x=-2\), \(y=1\). Thay lại, hai vế trái lần lượt là \(-3\) và 1.`,
    tan: String.raw`Mệnh đề sai là \(\tan C=AH/AC\): trong tam giác AHC vuông tại H, AC là cạnh huyền, nên \(AH/AC=\sin C\). Tỉ số tang đúng là \(AH/HC\).`,
    separate: String.raw`Khoảng cách hai tâm là 9 cm, lớn hơn tổng bán kính \(6+2=8\) cm. Hai đường tròn ở ngoài nhau.`,
    tangent: String.raw`Mệnh đề sai là “vuông góc tại trung điểm của OA”. Vì \(OB=OC\) và \(AB=AC\), OA là đường trung trực của BC: nó đi qua trung điểm <em>BC</em>, không nhất thiết qua trung điểm OA.`,
    linear: String.raw`Hệ đúng có \(x+\sqrt3\,y=-2\) và \(2x-y=\sqrt5\). Căn của hằng số vẫn là hệ số hoặc hằng số hợp lệ. Các hệ còn lại chứa \(x^2\) hoặc có phương trình mà cả hai hệ số của ẩn đều bằng 0.`,
    domain: String.raw`\(\sqrt{1-4x}\) xác định khi \(1-4x\ge0\), tức \(x\le1/4\). Lấy cả điểm biên vì khi đó căn bằng 0.`,
    length: String.raw`OA vuông góc tiếp tuyến MA. Theo Pythagore, \(MA=\sqrt{13^2-5^2}=12\) cm.`,
    inequality: first ? String.raw`Bất phương trình \(2x-4\ge0\) tương đương \(x\ge2\). Cả \(\sqrt5,\ 11/5,\ 2,\ 3\) đều thỏa mãn. Bản chấm ghi D, nhưng D in là 3 và cho \(2\cdot3-4=2\ge0\).` : String.raw`Cần \(x\ge2\). Trong bốn lựa chọn, chỉ \(\sqrt3\) nhỏ hơn 2 vì \(3<4\); nó không phải là nghiệm.`,
  };
  const rows = first
    ? [["B","load"],["A","central"],["B","cos"],["B","sqrt"],["A","system"],["A","tan"],["B","separate"],["C","tangent"],["B","linear"],["B","domain"],["C","length"],[null,"inequality"]]
    : [["D","central"],["B","tangent"],["B","inequality"],["C","tan"],["D","domain"],["C","cos"],["A","linear"],["C","load"],["C","separate"],["C","sqrt"],["C","length"],["A","system"]];
  return [0,6].map(start => String.raw`
    <section>
      <h3>Phần I · Câu ${start+1}–${start+6}</h3>
      <ol start="${start+1}">${rows.slice(start,start+6).map(([answer,id]) => `<li><strong>${answer ? answer + "." : "Không có phương án đúng."}</strong> ${notes[id]}</li>`).join("\n        ")}</ol>
    </section>
  `).join("");
}

function g9QuanToanTrueFalse(first) {
  const groups = {
    inequality: {
      title: "Nhân bất đẳng thức: xét dấu hệ số",
      items: [
        String.raw`<strong>Sai.</strong> \(2-\sqrt5<0\), nên khi nhân hai vế với số này phải đổi chiều thành \((2-\sqrt5)a\le(2-\sqrt5)b\).`,
        String.raw`<strong>Sai.</strong> \(\sqrt{2025}=45>0\), nên nhân với nó rồi trừ 2026 ở cả hai vế vẫn giữ chiều \(\ge\).`,
        String.raw`<strong>Đúng.</strong> Nhân \(a\ge b\) với \(-5\) phải đổi chiều, được \(-5a\le-5b\).`,
        String.raw`<strong>Đúng.</strong> \(m<0\) cho \(-m^2<0\). Nhân với \(-m^2\) thì đổi chiều; cộng 3 vào cả hai vế không đổi chiều nữa.`,
      ],
    },
    radical: {
      title: "Rút gọn B nhưng giữ điều kiện của đề gốc",
      setup: String.raw`
        <p>Đặt \(t=\sqrt{x}\), với \(x\ge0\) và \(x\ne9\). Khi đó \(x-9=(t-3)(t+3)\). Quy đồng:</p>
        \[\begin{aligned}
        B&=\frac{3(t-3)+(3t+27)}{(t-3)(t+3)}\\
         &=\frac{6(t+3)}{(t-3)(t+3)}=\frac6{t-3}.
        \end{aligned}\]
        <p>Nhân với \(A=(t-3)/(t+3)\) được \(P=6/(t+3)\), vẫn giữ điều kiện \(x\ne9\).</p>`,
      items: [
        String.raw`<strong>Sai.</strong> Tại \(x=3\), \(P=6/(\sqrt3+3)\ne1\) vì \(\sqrt3+3\ne6\).`,
        String.raw`<strong>Đúng.</strong> Dạng thu gọn của B là \(6/(\sqrt{x}-3)\).`,
        String.raw`<strong>Sai.</strong> Tử 6 dương. B không âm khi \(\sqrt{x}-3>0\), tức \(x>9\), không lấy \(x=9\).`,
        String.raw`<strong>Đúng.</strong> Điều kiện chung của A và B là \(x\ge0,\ x\ne9\). Riêng A có nghĩa cả ở \(x=9\) vì mẫu \(\sqrt{x}+3\) luôn dương.`,
      ],
    },
    travel: {
      title: "Đổi 30 phút sang giờ trước khi lập hệ",
      setup: String.raw`
        <p>Hai thời gian x, y đo bằng giờ. Đoạn BC mất nhiều hơn 30 phút, tức \(y=x+0{,}5\). Dùng quãng đường bằng vận tốc nhân thời gian:</p>
        \[60x+50(x+0{,}5)=190.\]
        <p>Suy ra \(110x=165\), nên \(x=1{,}5\), \(y=2\). Kiểm tra: \(60\cdot1{,}5+50\cdot2=90+100=190\) km.</p>`,
      items: [
        String.raw`<strong>Đúng.</strong> Xe đi đoạn AB trong 1,5 giờ.`,
        String.raw`<strong>Sai.</strong> x và y phải dương nhưng không nhất thiết là số tự nhiên. Từ \(y=x+0{,}5\) mới suy ra \(y>0{,}5\).`,
        String.raw`<strong>Đúng.</strong> Vận tốc tính bằng km/h, nên hai quãng đường tính bằng km lần lượt là \(60x\) và \(50y\).`,
        String.raw`<strong>Sai.</strong> Chênh lệch là 30 <em>phút</em>, hay 0,5 <em>giờ</em>; đúng là \(y-x=0{,}5\).`,
      ],
    },
    circle: {
      title: "Góc nội tiếp chắn đường kính và cung nhỏ",
      setup: String.raw`
        <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> B là một giao điểm của BC với đường tròn đường kính AB; M là giao điểm còn lại. Góc AMB chắn đường kính, nên AM là đường cao của tam giác ABC.</p></div>`,
      items: [
        String.raw`<strong>Đúng.</strong> \(\angle AMB=90^\circ\) vì AB là đường kính, và B, M, C thẳng hàng. Vậy \(AM\perp BC\).`,
        String.raw`<strong>Đúng.</strong> \(\angle AMC=90^\circ\), nên M nằm trên đường tròn đường kính AC.`,
        String.raw`<strong>Sai.</strong> \(\angle ABM=50^\circ\) vì \(\angle ACB=40^\circ\). Trong tam giác AMB vuông tại M, \(\angle BAM=40^\circ\). Cung nhỏ BM đo \(80^\circ\), nên dài \(\frac{80}{360}\cdot 5\pi=\frac{10\pi}{9}\) cm. Mệnh đề thiếu \(\pi\).`,
        String.raw`<strong>Sai.</strong> Bán kính \(IA=AB/2=5/2\) cm, nên diện tích là \(\pi(5/2)^2=25\pi/4\) cm², không phải \(25\pi/2\) cm².`,
      ],
    },
  };
  const order = first ? [["inequality"],["radical"],["travel"],["circle"]]
    : [["travel",[3,2,1,0]],["circle",[2,1,0,3]],["radical",[1,0,2,3]],["inequality",[2,1,3,0]]];
  return order.map(([id, permutation = [0,1,2,3]], n) => {
    const group = groups[id];
    return String.raw`
      <section>
        <h3>Phần II · Câu ${n+1}: ${group.title}</h3>
        ${group.setup || ""}
        <ol type="a">${permutation.map(i => `<li>${group.items[i]}</li>`).join("\n          ")}</ol>
      </section>
    `;
  }).join("");
}

function g9QuanToanShort(first) {
  const problems = {
    disc: {
      title: "Diện tích vành khuyên",
      body: String.raw`
        <p>Lấy diện tích hình tròn lớn trừ diện tích lỗ tròn. Dùng bán kính, không lấy đường kính hay bình phương hiệu hai bán kính.</p>
        \[S=3{,}14(5^2-1{,}5^2)=71{,}435\ \text{cm}^2.\]
        <p>Làm tròn đến hàng đơn vị được <strong>71 cm²</strong>.</p>`,
    },
    maximum: {
      title: "Tìm cận trên và chỉ ra khi đạt được",
      body: String.raw`
        <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x-16}\ge0\) để tử là t và mẫu chứa \(t^2+16\). Tìm một bình phương cho phép so sánh mẫu với bội của t.</p></div>
        <p>Vì \(x=t^2+16\), \(A=\frac{t}{3(t^2+16)}\). Từ \((t-4)^2\ge0\) suy ra \(t^2+16\ge8t\). Do mẫu dương, ta có:</p>
        \[24t\le 3(t^2+16)\quad\Rightarrow\quad A\le\frac1{24}.\]
        <p>Dấu bằng xảy ra khi \(t=4\), tức \(x=32\), thỏa \(x\ge16\). Kiểm tra \(A=4/(3\cdot32)=1/24\). Giá trị lớn nhất là \(1/24\), làm tròn thành <strong>0,04</strong>.</p>`,
    },
    trig: {
      title: "Dùng góc đặc biệt rồi mới làm tròn",
      body: String.raw`
        <p>\(\sin30^\circ=1/2\) và \(\cos30^\circ=\sqrt3/2\). Thay vào biểu thức:</p>
        \[M=\tfrac12-2\cdot\tfrac{\sqrt3}{2}=\tfrac12-\sqrt3.\]
        <p>Làm tròn đến hàng phần trăm được <strong>−1,23</strong>. Kết quả phải âm vì \(\sqrt3>1/2\).</p>`,
    },
    exact: {
      title: "Tách nhân tử và dùng giá trị tuyệt đối",
      body: String.raw`
        <p>Tử số \(\sqrt5-5=\sqrt5(1-\sqrt5)\), nên chia cho \(1-\sqrt5\ne0\) được \(\sqrt5\). Vì \(2<\sqrt5\), căn bậc hai của bình phương là \(|2-\sqrt5|=\sqrt5-2\). Do đó:</p>
        \[A=\sqrt5-(\sqrt5-2)=\boxed{2}.\]`,
    },
    score: {
      title: "Trung bình có hệ số",
      body: String.raw`
        <p>Gọi v là điểm Ngữ văn. Tổng hệ số là \(2+2+1=5\), không phải 3. Muốn đạt ít nhất 8, tổng điểm sau khi nhân hệ số phải ít nhất là \(5\cdot8=40\):</p>
        \[2\cdot9{,}25+2v+7{,}75\ge40.\]
        <p>Suy ra \(2v\ge13{,}75\), tức \(v\ge6{,}875\). Ngưỡng chính xác là 6,875; làm tròn theo yêu cầu được <strong>6,9 điểm</strong>. Với 6,9 điểm, điểm trung bình là 8,01; với 6,8 điểm thì dưới 8.</p>`,
    },
    lamp: {
      title: "Tính AD trước, rồi trừ AC",
      body: String.raw`
        <figure class="exam-diagram">
          <svg viewBox="0 0 290 187" role="img" aria-label="Đèn đặt tại B, cao 2,95 mét trên chân tường A. C cách A 1,88 mét. Hai tia BC và BD tạo góc 25 độ; đoạn CD là phần sàn được chiếu sáng.">
            <path d="M231 37 155.8 155H45.714Z" fill="#d5eee5"/>
            <path d="M45.714 155H231V37L45.714 155 M231 37 155.8 155" fill="none" stroke="#334d5b" stroke-width="1.7"/>
            <path d="M45.714 155H155.8" stroke="#096f70" stroke-width="2.5"/>
            <path d="M221 155V145H231 M195.6 59.55 A42 42 0 0 0 208.43 72.42" fill="none" stroke="#526a75" stroke-width="1.3"/>
            <g fill="#183541" font-size="14"><text x="235" y="33">B</text><text x="235" y="171">A</text><text x="151" y="173">C</text><text x="40" y="172">D</text><text x="238" y="97">2,95 m</text><text x="170" y="173">1,88 m</text><text x="176" y="77">25°</text></g>
            <g fill="#183541"><circle cx="45.714" cy="155" r="2.3"/><circle cx="155.8" cy="155" r="2.3"/><circle cx="231" cy="155" r="2.3"/><circle cx="231" cy="37" r="2.3"/></g>
          </svg>
          <figcaption>Từ chân tường A đi qua C rồi đến D. Góc 25° nằm giữa hai tia sáng, không nằm giữa tia sáng và tường.</figcaption>
        </figure>
        <p>Trong tam giác ABC vuông tại A, \(\tan\angle ABC=AC/AB=1{,}88/2{,}95\). Dùng chế độ độ, suy ra \(\angle ABC\approx32{,}51^\circ\), làm tròn là \(33^\circ\). Vì \(\angle DBC=25^\circ\), góc ABD làm tròn là \(58^\circ\).</p>
        <p>Trong tam giác ABD, \(AD=AB\tan\angle ABD\). Nếu dùng \(58^\circ\) theo yêu cầu làm tròn góc thì \(AD\approx4{,}72\) m. Trừ \(AC=1{,}88\) m, được \(CD\approx2{,}84\) m, làm tròn thành <strong>2,8 m</strong>. Giữ nguyên góc đến cuối phép tính cho khoảng 2,75 m, cũng làm tròn đến 2,8 m.</p>`,
    },
  };
  const order = first ? ["disc","maximum","trig","exact","score","lamp"] : ["disc","score","maximum","trig","lamp","exact"];
  return order.map((id,n) => String.raw`
    <section>
      <h3>Phần III · Câu ${n+1}: ${problems[id].title}</h3>
      ${problems[id].body}
    </section>
  `).join("");
}

function g9QuanToanWalkthrough(code) {
  const first = code === 901;
  return String.raw`
    <h2>Chữa đề từng bước · THCS Quán Toan · Mã ${code}</h2>
    <p>Làm đề trước rồi đối chiếu. Hai mã dùng chung nội dung nhưng đổi thứ tự câu, ý và phương án. ${first ? "Riêng Phần I, Câu 12 của mã 901 không có phương án đúng theo bản in." : "Bản chấm trong PDF liệt kê thêm các mã khác nhưng nguồn chỉ có đề gốc 901 và 903."}</p>
    ${g9QuanToanChoices(first)}
    ${g9QuanToanTrueFalse(first)}
    ${g9QuanToanShort(first)}
    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải bất phương trình \(3x-6>0\). Có lấy \(x=2\) không?</li>
        <li>Cho \(T=\sqrt{x-4}/x\) với \(x\ge4\). Tìm giá trị lớn nhất.</li>
        <li>Một góc nội tiếp đo \(36^\circ\) chắn cung nhỏ của đường tròn bán kính 5 cm. Tính độ dài cung.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Nghiệm là \(x>2\); không lấy 2 vì tại đó vế trái bằng 0.</li>
          <li>Đặt \(t=\sqrt{x-4}\), dùng \((t-2)^2\ge0\) để có \(t^2+4\ge4t\). Vậy \(T\le1/4\), đạt khi \(t=2\) hay \(x=8\).</li>
          <li>Cung nhỏ đo \(72^\circ\), nên dài \(\frac{72}{360}\cdot10\pi=2\pi\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}

function g9QuanToan901Walkthrough() { return g9QuanToanWalkthrough(901); }
function g9QuanToan903Walkthrough() { return g9QuanToanWalkthrough(903); }
