// THCS Phước Bửu (TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9PhuocBuuWalkthrough(second) {
  const edition = second ? 2 : 1;
  const speed = second ? 40 : 50;
  const root = second ? 18 : 24;
  const outer = second ? 60 : 55;
  const inner = second ? 38 : 33;
  const innerDraw = 64 * inner / outer;
  // P and Q are the two contact points; T is the midpoint of AH.
  const [p, q, t] = second ? ["B", "D", "E"] : ["D", "E", "M"];
  const answers = second ? "BABCDDCD" : "DCCACBAB";
  const choices = [
    String.raw`\(${second ? String.raw`2x-3\lt0` : "2x+4>0"}\) là bất phương trình bậc nhất một ẩn: x có hệ số 2 khác 0. Ba lựa chọn còn lại chứa căn, chứa \(x^2\) hoặc có hệ số của x bằng 0.`,
    String.raw`“Tối đa” nghĩa là không vượt quá ${speed} km/h; chạy đúng ${speed} km/h vẫn thỏa giới hạn. Vậy \(x\le${speed}\).`,
    String.raw`Cần cả \(\sqrt{${root}}\) và \(-\sqrt{${root}}\), vì bình phương mỗi số đều bằng ${root}. Chỉ khi hỏi căn bậc hai <em>số học</em> mới lấy riêng số không âm.`,
    second ? String.raw`\(\sqrt{75}:\sqrt3=\sqrt{75/3}=\sqrt{25}=5\), không phải 25.` : String.raw`\(\sqrt{32}:\sqrt2=\sqrt{32/2}=\sqrt{16}=4\), không phải 16.`,
    String.raw`Cần \(-${second ? 5 : 4}x\ge0\). Chia cho số âm phải đổi chiều, được \(x\le0\). Tại \(x=0\), căn bằng 0 nên vẫn xác định.`,
    second ? String.raw`Hai hạng tử đều có phần căn \(\sqrt y\). Trừ hệ số cho \((7-1)\sqrt y=6\sqrt y\).` : String.raw`Hai hạng tử đều có phần căn \(\sqrt x\). Trừ hệ số cho \((6-1)\sqrt x=5\sqrt x\).`,
    second ? "Hình 3 là góc ở tâm vì đỉnh nằm tại O và hai cạnh đi theo hai bán kính. Hình 1 là góc nội tiếp." : "Hình 1 là góc nội tiếp vì đỉnh A nằm trên đường tròn và hai cạnh chứa hai dây AB, AC. Hình 3 là góc ở tâm.",
    String.raw`Cung \(n^\circ\) chiếm \(n/360\) của chu vi \(2\pi R\), nên \(\ell=\pi Rn/180\). Thử \(n=360\) phải thu được cả chu vi.`,
  ];
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phước Bửu · Đề ${edition}</h2>
    <p>Làm đúng Đề ${edition} rồi đối chiếu. Hai đề có cùng dạng bài nhưng khác số liệu, thứ tự phương án và tên điểm trong bài hình.</p>

    <section>
      <h3>Phần I · Trắc nghiệm: Câu 1–8</h3>
      <ol>${choices.map((text, i) => `<li><strong>${answers[i]}.</strong> ${text}</li>`).join("\n        ")}</ol>
    </section>

    <section>
      <h3>Phần II · Bài 1: Chọn quy tắc đúng cho mỗi căn</h3>
      <h4>a) Căn bậc ba của số âm</h4>
      ${second ? String.raw`<p>\(\sqrt{64}=8\), còn \(\sqrt[3]{-27}=-3\) vì \((-3)^3=-27\). Vậy tổng là <strong>\(8-3=5\)</strong>.</p>` : String.raw`<p>\(\sqrt{81}=9\), còn \(\sqrt[3]{-8}=-2\) vì \((-2)^3=-8\). Vậy tổng là <strong>\(9-2=7\)</strong>.</p>`}
      <h4>b) Thực hiện phép chia trước phép cộng</h4>
      ${second ? String.raw`<p>\(\sqrt{30}:\sqrt{10}=\sqrt3\), còn \(\sqrt{12}=\sqrt{4\cdot3}=2\sqrt3\). Cộng lại được <strong>\(3\sqrt3\)</strong>.</p>` : String.raw`<p>\(\sqrt{50}:\sqrt{10}=\sqrt5\), còn \(\sqrt{20}=\sqrt{4\cdot5}=2\sqrt5\). Cộng lại được <strong>\(3\sqrt5\)</strong>.</p>`}
      <h4>c) Xét dấu trước khi bỏ căn</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\sqrt{u^2}=|u|\), không phải luôn bằng u. Trong phân thức, tách một thừa số từ tử để xuất hiện đúng mẫu.</p></div>
      ${second ? String.raw`<p>Vì \(\sqrt3\lt5\), căn đầu bằng \(|\sqrt3-5|=5-\sqrt3\). Tử của phân thức là \(3+\sqrt3=\sqrt3(\sqrt3+1)\), nên phân thức bằng \(\sqrt3\). Tổng là <strong>\(5-\sqrt3+\sqrt3=5\)</strong>.</p>` : String.raw`<p>Vì \(\sqrt2\lt3\), căn đầu bằng \(|\sqrt2-3|=3-\sqrt2\). Tử của phân thức là \(2+\sqrt2=\sqrt2(\sqrt2+1)\), nên phân thức bằng \(\sqrt2\). Tổng là <strong>\(3-\sqrt2+\sqrt2=3\)</strong>.</p>`}
    </section>

    <section>
      <h3>Phần II · Bài 2: Từ bất phương trình đến số lượng mua được</h3>
      ${second ? String.raw`
      <p><strong>a)</strong> Trừ \(3x+6\) ở hai vế được \(2x\ge4\). Chia cho 2 dương, suy ra <strong>\(x\ge2\)</strong>. Tại \(x=2\), hai vế đề gốc đều bằng 16.</p>
      <p><strong>b)</strong> Gọi x là số hoa hồng (số nguyên không âm). Tính theo nghìn đồng: hai hoa đồng tiền tốn 24, x hoa hồng tốn \(5x\). Cần \(24+5x\le70\), nên \(5x\le46\) và \(x\le9{,}2\). Số nguyên lớn nhất thỏa mãn là 9.</p>
      <p><strong>Lan mua được nhiều nhất 9 hoa hồng.</strong> Kiểm tra: 9 hoa cho tổng 69 nghìn, nhưng 10 hoa cho tổng 74 nghìn, vượt 70 nghìn.</p>` : String.raw`
      <p><strong>a)</strong> Trừ \(3x+4\) ở hai vế được \(2x\le4\). Chia cho 2 dương, suy ra <strong>\(x\le2\)</strong>. Tại \(x=2\), hai vế đề gốc đều bằng 14.</p>
      <p><strong>b)</strong> Gọi x là số bút bi (số nguyên không âm). Tính theo nghìn đồng: hai thước tốn 24, x bút tốn \(8x\). Cần \(24+8x\le50\), nên \(8x\le26\) và \(x\le3{,}25\). Số nguyên lớn nhất thỏa mãn là 3.</p>
      <p><strong>Đạt mua được nhiều nhất 3 bút bi.</strong> Kiểm tra: 3 bút cho tổng 48 nghìn, nhưng 4 bút cho tổng 56 nghìn, vượt 50 nghìn.</p>`}
    </section>

    <section>
      <h3>Phần II · Bài 3: Tách chính phương và phân tích lập phương</h3>
      <h4>a) Đưa các căn về cùng phần căn</h4>
      ${second ? String.raw`<p>Với \(a\ge0\), các số 16, 4 và 196 lần lượt là bình phương của 4, 2 và 14. Tách rồi gộp hệ số: \((4+2-14)\sqrt a=\boxed{-8\sqrt a}\).</p>` : String.raw`<p>Với \(a\ge0\), các số 9, 25 và 169 lần lượt là bình phương của 3, 5 và 13. Tách rồi gộp hệ số: \((3+5-13)\sqrt a=\boxed{-5\sqrt a}\).</p>`}
      <h4>b) Rút gọn từng thừa số</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(u=\sqrt a\), với \(u\ge0,\ u\ne1\). Khi đó \(a\sqrt a=u^3\), còn \(1-a=(1-u)(1+u)\). Hai mẫu đều có thể tách từ các tử hoặc mẫu thích hợp.</p></div>
      ${second ? String.raw`
      <p>Vì \(1+u^3=(1+u)(1-u+u^2)\), thừa số thứ nhất là:</p>
      \[\frac{1+u^3}{1+u}-u=1-2u+u^2=(1-u)^2.\]
      <p>Trong thừa số thứ hai, khử \(1+u\) trong \(\frac{1+u}{(1-u)(1+u)}\), rồi bình phương được \(1/(1-u)^2\). Nhân hai kết quả, vế trái bằng <strong>1</strong>.</p>` : String.raw`
      <p>Vì \(1-u^3=(1-u)(1+u+u^2)\), thừa số thứ nhất là:</p>
      \[\frac{1-u^3}{1-u}+u=1+2u+u^2=(1+u)^2.\]
      <p>Trong thừa số thứ hai, khử \(1-u\) trong \(\frac{1-u}{(1-u)(1+u)}\), rồi bình phương được \(1/(1+u)^2\). Nhân hai kết quả, vế trái bằng <strong>1</strong>.</p>`}
      <p>Giữ nguyên \(a\ge0,\ a\ne1\). Không được thay \(a=1\) vào đề gốc dù giá trị rút gọn là hằng số.</p>
    </section>

    <section>
      <h3>Phần II · Bài 4: Phân biệt hình quạt và hình vành khuyên</h3>
      ${second ? String.raw`<p><strong>a)</strong> Góc \(45^\circ\) chiếm \(45/360=1/8\) vòng. Diện tích miếng pizza là \(\pi\cdot30^2/8=112{,}5\pi\) cm², làm tròn thành <strong>353,4 cm²</strong>.</p>` : String.raw`<p><strong>a)</strong> Góc \(60^\circ\) chiếm \(60/360=1/6\) vòng. Diện tích miếng pizza là \(\pi\cdot30^2/6=150\pi\) cm², làm tròn thành <strong>471,2 cm²</strong>.</p>`}
      <figure class="exam-diagram">
        <svg viewBox="0 0 275 163" role="img" aria-label="Thành giếng là vành khuyên tô màu. Bán kính trong ${inner} xentimét, bề rộng thành 22 xentimét, bán kính ngoài ${outer} xentimét.">
          <circle cx="111" cy="80" r="64" fill="#f8e3b9" stroke="#835421" stroke-width="1.5"/>
          <circle cx="111" cy="80" r="${innerDraw}" fill="white" stroke="#835421" stroke-width="1.5"/>
          <path d="M111 80H175 M${111+innerDraw} 75v10 M175 75v10" fill="none" stroke="#334d5b" stroke-width="1.4"/>
          <path d="M175 65L204 54" fill="none" stroke="#334d5b" stroke-width="1.1"/>
          <g fill="#183541" font-size="14"><text x="88" y="72">${inner} cm</text><text x="207" y="56">22 cm</text></g>
          <circle cx="111" cy="80" r="2.4" fill="#183541"/>
        </svg>
        <figcaption>Bề rộng 22 cm là phần tăng của bán kính, không phải phần tăng của đường kính.</figcaption>
      </figure>
      <p><strong>b)</strong> Chia đường kính miệng giếng cho 2 được \(r=${second ? 76 : 66}/2=${inner}\) cm. Bán kính ngoài là \(R=${inner}+22=${outer}\) cm. Phần cần tính là diện tích hình tròn ngoài trừ hình tròn trong:</p>
      \[S=\pi(${outer}^2-${inner}^2)=${second ? "2\\,156" : "1\\,936"}\pi\ \text{cm}^2.\]
      <p>Giữ \(\pi\) theo máy tính, rồi làm tròn đến đơn vị: <strong>${second ? "6 773" : "6 082"} cm²</strong>. Kiểm tra hiệu hai bình phương bằng \((R-r)(R+r)=22\cdot${outer+inner}\).</p>
    </section>

    <section>
      <h3>Phần II · Bài 5: Từ đường trung trực đến hai tam giác đồng dạng</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 290 179" role="img" aria-label="Từ A có hai tiếp tuyến tại ${p} và ${q}. OA cắt dây ${p}${q} tại H; ${p}C là đường kính; ${t} là trung điểm AH. Vẽ ${p}${t} và CH.">
          <circle cx="96" cy="93" r="65" fill="none" stroke="#526a75" stroke-width="1.45"/>
          <path d="M71 153 121 33 265 93 121 153H71 M121 33V153 M96 93H265" fill="none" stroke="#334d5b" stroke-width="1.55"/>
          <path d="M121 33 193 93 M71 153 121 93" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M121 84H130V93 M157 89V97 M229 89V97" fill="none" stroke="#334d5b" stroke-width="1.1"/>
          <g fill="#183541" font-size="14"><text x="119" y="25">${p}</text><text x="122" y="170">${q}</text><text x="61" y="169">C</text><text x="81" y="89">O</text><text x="125" y="110">H</text><text x="189" y="110">${t}</text><text x="271" y="98">A</text></g>
          <g fill="#183541"><circle cx="96" cy="93" r="2.2"/><circle cx="121" cy="93" r="2.2"/><circle cx="193" cy="93" r="2.2"/></g>
        </svg>
        <figcaption>H là trung điểm của ${p}${q}; ${t} là trung điểm của AH. Hai quan hệ “bằng một nửa” được dùng cùng nhau ở ý (b).</figcaption>
      </figure>
      <p><strong>a)</strong> Hai tiếp tuyến từ A cho \(A${p}=A${q}\), còn hai bán kính cho \(O${p}=O${q}\). Vì A và O đều cách đều ${p} và ${q}, đường thẳng OA là đường trung trực của ${p}${q}. Suy ra <strong>\(OA\perp ${p}${q}\)</strong> tại H; đồng thời \(${p}H=H${q}\).</p>
      <h4>b) Chứng minh \(\angle A${p}${t}=\angle ${p}CH\)</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn so sánh hai góc này, hãy tìm hai tam giác đồng dạng chứa chúng. Dùng thêm một cặp tam giác vuông để có sẵn tỉ số cạnh.</p></div>
      <ol>
        <li><strong>Tìm cặp đồng dạng thứ nhất.</strong> \(\angle AH${p}=90^\circ\); \(\angle ${p}${q}C=90^\circ\) vì chắn đường kính ${p}C. Mặt khác \(A${p}\perp ${p}C\) do tiếp tuyến vuông góc bán kính, và \(AH\perp ${p}${q}\). Hai góc nhọn có các cạnh tương ứng vuông góc nên \(\angle ${p}AH=\angle C${p}${q}\). Vậy \(\triangle A${p}H\sim\triangle ${p}C${q}\) theo góc – góc.</li>
        <li><strong>Đổi tỉ số sang hai đoạn một nửa.</strong> Từ cặp đồng dạng, \(A${p}/${p}C=AH/${p}${q}\). Mà \(AH=2A${t}\) và \(${p}${q}=2${p}H\), nên tỉ số này bằng \(A${t}/${p}H\).</li>
        <li><strong>Dùng cạnh – góc – cạnh.</strong> Vì ${t} thuộc đoạn AH và H thuộc đoạn ${p}${q}, góc xen giữa \(\angle ${p}A${t}=\angle C${p}H\) theo bước 1. Kết hợp hai tỉ số cạnh, suy ra \(\triangle A${p}${t}\sim\triangle ${p}CH\). Đỉnh ${p} của tam giác thứ nhất ứng với C của tam giác thứ hai, nên <strong>\(\angle A${p}${t}=\angle ${p}CH\)</strong>.</li>
      </ol>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(\sqrt{(\sqrt5-4)^2}+\sqrt5\).</li>
        <li>Có 41 nghìn đồng. Mua một quyển vở giá 15 nghìn rồi mua các bút chì giá 7 nghìn một chiếc. Mua nhiều nhất mấy chiếc?</li>
        <li>Một vành khuyên có bán kính trong 8 cm và rộng 3 cm. Tính diện tích chính xác.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Vì \(\sqrt5\lt4\), căn đầu bằng \(4-\sqrt5\), nên tổng bằng 4.</li>
          <li>\(15+7x\le41\) cho \(x\le26/7\). Mua được nhiều nhất 3 chiếc; 4 chiếc tốn 43 nghìn.</li>
          <li>Bán kính ngoài 11 cm, diện tích \(\pi(11^2-8^2)=57\pi\) cm².</li>
        </ol>
      </details>
    </section>
  `;
}

function g9PhuocBuu1Walkthrough() { return g9PhuocBuuWalkthrough(false); }
function g9PhuocBuu2Walkthrough() { return g9PhuocBuuWalkthrough(true); }
