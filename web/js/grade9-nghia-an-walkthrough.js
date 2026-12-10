// THCS Nghĩa An (Nghệ An) · Cuối kỳ I Toán 9 · 2025–2026.
// Hai mã dùng chung nội dung, nhưng thứ tự câu và thứ tự phương án thay đổi.
function g9NghiaAnChoices(code) {
  const notes = {
    domain: String.raw`Căn \(\sqrt{x-2}\) có nghĩa khi \(x-2\ge0\), tức \(x\ge2\). Điểm biên \(x=2\) vẫn được lấy vì căn bằng 0.`,
    cosine: String.raw`Cạnh dài 5 đối diện góc vuông là cạnh huyền; cạnh góc vuông nằm sát \(\alpha\) dài 3. Vậy \(\cos\alpha=3/5\), không phải \(4/5\) (đó là sin).`,
    linear: String.raw`Trong phương trình \(ax+by=c\), a và b không được đồng thời bằng 0. Chỉ \(0x-0y=4\) không thỏa điều kiện này. Một hệ số bằng 0 vẫn được.`,
    circles: String.raw`Khoảng cách hai tâm bằng tổng bán kính: \(OO'=7=4+3\) cm. Hai đường tròn <strong>tiếp xúc ngoài</strong>. Nếu tiếp xúc trong thì khoảng cách phải bằng hiệu bán kính.`,
    tangent: String.raw`Tiếp tuyến tại B vuông góc với bán kính đi qua B: \(AB\perp OB\). Hai đường chỉ có một điểm chung là B.`,
    system: String.raw`Cộng \(2x+y=5\) và \(3x-y=5\) được \(5x=10\), nên \(x=2\). Thế vào phương trình đầu được \(y=1\). Kiểm tra phương trình sau: \(3\cdot2-1=5\).`,
    simplify: String.raw`Tách mẫu \(x-1=(\sqrt x-1)(\sqrt x+1)\). Vì \(x\ne1\), khử được \(\sqrt x-1\), còn \(\frac1{\sqrt x+1}\). Vẫn giữ \(x\ge0,\ x\ne1\).`,
    roots: String.raw`Tính từng căn bậc hai số học trước: \(\sqrt{64}-\sqrt{16}=8-4=4\). Không đưa dấu trừ vào dưới một căn chung.`,
    flight: String.raw`Đoạn bay 10 km là cạnh huyền, độ cao là cạnh đối góc \(20^\circ\). Tính \(10\sin20^\circ\approx3{,}4202\) km, làm tròn đến hàng phần mười được <strong>3,4 km</strong>.`,
    clock: String.raw`Kim phút chỉ 12, kim giờ chỉ 2. Mỗi khoảng giữa hai số liên tiếp là \(360^\circ/12=30^\circ\). Góc nhỏ giữa hai kim gồm hai khoảng, tức \(60^\circ\).`,
  };
  const order = code === 101
    ? [["domain", "A"], ["cosine", "A"], ["linear", "A"], ["circles", "B"], ["tangent", "B"], ["system", "B"], ["simplify", "C"], ["roots", "A"], ["flight", "C"], ["clock", "A"]]
    : [["clock", "D"], ["roots", "B"], ["circles", "A"], ["flight", "D"], ["tangent", "D"], ["cosine", "A"], ["system", "D"], ["domain", "C"], ["linear", "C"], ["simplify", "B"]];
  return [0, 5].map(start => `
    <section>
      <h3>Trắc nghiệm · Phần I · Câu ${start + 1}–${start + 5}</h3>
      <ol start="${start + 1}">${order.slice(start, start + 5).map(([topic, letter]) => `<li><strong>${letter}.</strong> ${notes[topic]}</li>`).join("\n        ")}</ol>
    </section>
  `).join("");
}

function g9NghiaAnWalkthrough(code) {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Nghĩa An · Mã ${code}</h2>
    <p>Làm đề trước rồi đối chiếu theo đúng thứ tự của mã ${code}. Hai mã 101 và 102 hoán đổi câu và phương án ở Phần I; các phần sau giống nhau. Bảng chấm có thêm hai dòng 103 và 104, nhưng PDF này không có trang đề của hai mã đó.</p>

    ${g9NghiaAnChoices(code)}
    <figure class="exam-diagram">
      <svg viewBox="0 0 262 122" role="img" aria-label="Đường bay 10 kilômét nghiêng 20 độ với mặt đất. Độ cao h là cạnh góc vuông đối diện góc 20 độ.">
        <path d="M27 95 212 27.665V95Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.6"/>
        <path d="M212 27.665V95" fill="none" stroke="#096f70" stroke-width="1.8"/>
        <path d="M202 95V85H212" fill="none" stroke="#334d5b" stroke-width="1.2"/>
        <g fill="#183541" font-size="14"><text x="63" y="91">20°</text><text x="117" y="52">10 km</text><text x="220" y="65">h</text><text x="115" y="113">Mặt đất</text></g>
      </svg>
      <figcaption>Câu ${code === 101 ? 9 : 4}: Cần độ cao h và đã biết cạnh huyền, nên dùng sin, không dùng tang.</figcaption>
    </figure>

    <section>
      <h3>Trắc nghiệm · Phần II · Câu 11: Giữ điều kiện khi khử căn ở mẫu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(\sqrt x-2\) gợi ý viết \(x-4\) thành hiệu hai bình phương. Kiểm tra điều kiện trước khi khử nhân tử.</p></div>
      <ol type="a">
        <li><strong>Đúng.</strong> Căn đòi \(x\ge0\), còn mẫu khác 0 đòi \(\sqrt x\ne2\), tức \(x\ne4\).</li>
        <li><strong>Đúng.</strong> \(x-4=(\sqrt x-2)(\sqrt x+2)\), nên rút gọn được \(A=\sqrt x+2\) trên tập xác định.</li>
        <li><strong>Sai.</strong> Khi \(x=9\), \(A=3+2=5\), không phải 11. Thế trực tiếp cũng cho \((9-4)/(3-2)=5\).</li>
        <li><strong>Đúng.</strong> \(A=2\) tương đương \(\sqrt x=0\), nên \(x=0\). Giá trị này hợp lệ, vì mẫu bằng \(-2\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Phần III · Câu 12: Khử mẫu chung</h3>
      <p>Với \(x\ne\pm1\), mẫu chung \((x+1)(x-1)=x^2-1\) khác 0. Nhân hai vế với mẫu chung được:</p>
      \[(x-1)+(x+1)=x\quad\Longleftrightarrow\quad 2x=x.\]
      <p>Vậy <strong>\(x=0\)</strong>. Điểm này không bị loại: vế trái là \(1+(-1)=0\), bằng vế phải.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 1: Rút gọn căn thức và giải bất phương trình</h3>
      <h4>a) Đưa các căn về cùng loại</h4>
      <p>\(\sqrt8=2\sqrt2\), \(\sqrt{18}=3\sqrt2\). Giữ dấu trừ ở hạng tử cuối và gộp các hệ số:</p>
      \[3\sqrt2+2\sqrt2-3\sqrt2=\boxed{2\sqrt2}.\]
      <h4>b) Quy đồng trong ngoặc rồi rút gọn tích</h4>
      <p>Đặt \(t=\sqrt x\). Từ \(x>0,\ x\ne1\) có \(t>0,\ t\ne1\). Mẫu chung trong ngoặc là \((t-1)(t+1)=x-1\). Hai tử sau quy đồng cộng lại thành \((t+1)+(t-1)=2t\).</p>
      \[P=\frac{2t}{x-1}\cdot\frac{x-1}{t}=\boxed{2}.\]
      <p>Chỉ khử được vì \(t\ne0\) và \(x-1\ne0\). Vẫn giữ điều kiện \(x>0,\ x\ne1\), dù kết quả là một hằng số. Thử \(x=4\): ngoặc bằng \(1+1/3=4/3\), thừa số còn lại là \(3/2\), tích đúng bằng 2.</p>
      <h4>c) Giữ chiều khi chia cho số dương</h4>
      <p>Trừ 5 hai vế của \(2x+5\le3\) được \(2x\le-2\). Chia cho 2 dương, suy ra <strong>\(x\le-1\)</strong>. Điểm biên \(-1\) cho hai vế đều bằng 3 nên được lấy.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 2: Dùng tổng và hiệu để tìm số sách</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> “Hai lớp được 250” cho phương trình tổng. “9A nhiều hơn 9B 30” cho hiệu theo đúng thứ tự 9A trừ 9B.</p></div>
      <p>Gọi x, y lần lượt là số cuốn sách của 9A và 9B (số nguyên không âm). Ta có \(x+y=250\) và \(x-y=30\). Cộng theo vế được \(2x=280\), nên \(x=140\) và \(y=250-140=110\).</p>
      <p><strong>9A góp 140 cuốn, 9B góp 110 cuốn.</strong> Kiểm tra: \(140+110=250\) và \(140-110=30\).</p>
      <p><strong>Lưu ý về biểu điểm:</strong> Bản chấm in các mức 0,25; 0,55; 0,25 cho câu này, cộng thành 1,05 điểm, trong khi đề ghi tổng 1,0 điểm. Kết quả toán học không thay đổi.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 3: Chứng minh cả hai tích cùng bằng AB²</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 278 184" role="img" aria-label="Từ A kẻ hai tiếp tuyến AB và AC đến đường tròn tâm O. AO cắt dây BC tại H. BD là đường kính và cát tuyến từ A gặp đường tròn lần lượt ở K rồi D. Vẽ đoạn BK.">
          <circle cx="195" cy="100" r="62" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M171.703 42.543 30 100 171.703 157.457V42.543L218.297 157.457 M30 100H195" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M30 100 218.297 157.457 M171.703 42.543 143.594 134.662" fill="none" stroke="#096f70" stroke-width="1.9"/>
          <path d="M162.703 100V91H171.703" fill="none" stroke="#334d5b" stroke-width="1.15"/>
          <g fill="#183541" font-size="14"><text x="16" y="104">A</text><text x="162" y="37">B</text><text x="163" y="174">C</text><text x="223" y="166">D</text><text x="125" y="145">K</text><text x="155" y="89">H</text><text x="199" y="96">O</text></g>
          <g fill="#183541"><circle cx="171.703" cy="100" r="2.3"/><circle cx="195" cy="100" r="2.3"/><circle cx="143.594" cy="134.662" r="2.3"/></g>
        </svg>
        <figcaption>Trên cát tuyến, K là giao điểm khác D. Nối BK để tạo góc vuông chắn đường kính BD.</figcaption>
      </figure>
      <h4>a) Nhận ra đường trung trực của BC</h4>
      <p>Hai tiếp tuyến từ A cho \(AB=AC\), còn \(OB=OC=R\). Hai điểm O và A cùng cách đều B và C nên đường thẳng AO là đường trung trực của BC. Do đó <strong>\(AO\perp BC\)</strong> tại H.</p>
      <h4>b) Dùng hai cặp tam giác đồng dạng</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai tích đều cần liên hệ với bình phương AB. Với AH và AO, dùng đường cao BH của tam giác vuông ABO; với AK và AD, dùng góc vuông do đường kính BD tạo ra.</p></div>
      <ol>
        <li>\(AB\perp OB\) tại tiếp điểm. Từ ý (a), \(BH\perp AO\); H là chân đường cao từ B trong tam giác vuông ABO. Hai tam giác ABO và AHB cùng góc tại A, với góc B của tam giác lớn ứng với góc H của tam giác nhỏ. Suy ra \(AB/AH=AO/AB\), hay <strong>\(AB^2=AH\cdot AO\)</strong>.</li>
        <li>Vì B, O, D thẳng hàng, \(\angle ABD=90^\circ\). Mặt khác, \(\angle BKD=90^\circ\) vì chắn đường kính BD, nên \(\angle AKB=90^\circ\). Tia AK cùng hướng với tia AD, vậy \(\angle BAD=\angle KAB\). Do đó \(\triangle ABD\sim\triangle AKB\); suy ra \(AB/AK=AD/AB\), hay \(AK\cdot AD=AB^2\).</li>
      </ol>
      <p>Ghép hai đẳng thức: <strong>\(AK\cdot AD=AH\cdot AO\)</strong>. Kiểm tra cách ghép cạnh: trong mỗi cặp đồng dạng, AB xuất hiện một lần ở tam giác lớn và một lần ở tam giác nhỏ.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 4: Cân bằng chi phí lắp máy và chi phí giám sát</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhiều máy làm tăng tiền thiết lập nhưng giảm số giờ giám sát. Người giám sát theo dõi tất cả máy cùng lúc, nên không nhân thêm số máy vào tiền công mỗi giờ.</p></div>
      <p>Gọi x là số máy sử dụng, một số nguyên dương. Tổng năng suất là \(30x\) quả/giờ, nên thời gian theo mô hình của đề là \(8000/(30x)\) giờ. Tính tiền theo <em>nghìn đồng</em>:</p>
      \[C(x)=200x+192\cdot\frac{8000}{30x}=200x+\frac{51\,200}{x}.\]
      <p>Hai số hạng đều dương và tích của chúng không đổi. Bất đẳng thức trung bình cộng – trung bình nhân cho:</p>
      \[C(x)\ge 2\sqrt{200\cdot51\,200}=6\,400.\]
      <p>Dấu bằng xảy ra khi \(200x=51\,200/x\), tức \(x^2=256\). Vì x dương nên \(x=16\). Giá trị này là số nguyên, nên cận dưới đạt được: <strong>dùng 16 máy, chi phí tối thiểu 6,4 triệu đồng</strong>.</p>
      <p>Kiểm tra: 16 máy làm 480 quả/giờ, cần \(50/3\) giờ. Phí thiết lập là 3 200 nghìn đồng, phí giám sát cũng là 3 200 nghìn đồng. Theo cách tính của đề và bản chấm, phí theo giờ được tính theo thời gian thực và công ty có đủ 16 máy.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((x-9)/(\sqrt x-3)\) và ghi điều kiện xác định.</li>
        <li>Một máy bay đi lên 8 km theo đường nghiêng \(30^\circ\) với mặt đất. Độ cao tăng bao nhiêu?</li>
        <li>Với x là số nguyên dương, tìm giá trị nhỏ nhất của \(100x+6\,400/x\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Với \(x\ge0,\ x\ne9\), tách \(x-9=(\sqrt x-3)(\sqrt x+3)\); còn \(\sqrt x+3\).</li>
          <li>Độ cao tăng \(8\sin30^\circ=4\) km.</li>
          <li>Hai số hạng có tích không đổi. Dấu bằng khi \(100x=6\,400/x\), tức \(x=8\). Giá trị nhỏ nhất là \(800+800=1\,600\).</li>
        </ol>
      </details>
    </section>
  `;
}

function g9NghiaAn101Walkthrough() { return g9NghiaAnWalkthrough(101); }
function g9NghiaAn102Walkthrough() { return g9NghiaAnWalkthrough(102); }
