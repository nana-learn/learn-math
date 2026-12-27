// THCS Lê Quý Đôn (Bắc Giang, Bắc Ninh) · Giữa kỳ I Toán 8 · Mã 801 và 802.
function g8LeQuyDonChoices(code) {
  // Hai mã dùng cùng bộ câu hỏi, nhưng đổi thứ tự câu và phương án.
  const notes = {
    multiply: String.raw`Nhân hệ số \(5(-3)=-15\); cộng số mũ của x: \(x^2\cdot x=x^3\), giữ \(y^3\). Kết quả \(-15x^3y^3\).`,
    add: String.raw`Hai hạng tử \(-2x^2\) và \(2x^2\) triệt tiêu; \(y-2y=-y\).`,
    distribute: String.raw`Nhân \(3x\) với từng hạng tử: \(3x(3x^2-2)=9x^3-6x\). Cả hai tích đều phải có thừa số \(3x\).`,
    divide: String.raw`Chia từng hạng tử cho \(3xy^2\), các thương là \(x^3\), \(2xy\), \(-4\). Kết quả \(x^3+2xy-4\). Nhân lại với \(3xy^2\) sẽ thu được tử thức.`,
    square: String.raw`\((3x-4y)^2=(3x)^2-2(3x)(4y)+(4y)^2=9x^2-24xy+16y^2\). Không quên hệ số 2 ở hạng tử giữa.`,
    factor: String.raw`\(9=3^2\) và \(-6a=-2\cdot a\cdot3\), nên \(a^2-6a+9=(a-3)^2\).`,
    cube: String.raw`\(x^3+3x^2+3x+1=(x+1)^3\). Tại \(x=-1\) được \(0^3=0\); thay trực tiếp cũng cho \(-1+3-3+1=0\). Cả bốn phương án in trong đề đều khác 0, dù hướng dẫn chấm ghi D (8).`,
    rhombus: String.raw`Hai loại vạch trên hình chỉ hai cặp nửa đường chéo bằng nhau, nên ABCD là hình bình hành. Dấu vuông cho biết hai đường chéo vuông góc, suy ra ABCD là hình thoi. Không có kí hiệu cho biết hai đường chéo bằng nhau.`,
    total: String.raw`Tổng bốn góc là \(360^\circ\), nên \(\angle B=360^\circ-70^\circ-120^\circ-110^\circ=60^\circ\).`,
    halfway: String.raw`O chia đôi mỗi đường chéo của hình bình hành. Biết AC thì suy ra \(OA=AC/2=4\) cm; không suy ra độ dài của BD, OB hay AB.`,
    opposite: String.raw`\(\angle D=360^\circ-100^\circ-80^\circ-100^\circ=80^\circ\). Hai cặp góc đối đều bằng nhau, nên ABCD là hình bình hành. Chưa có dữ kiện về hai cạnh kề bằng nhau để gọi là hình thoi.`,
    bisect: String.raw`BD là đường chéo của hình thoi, phân giác góc ABC. Vì vậy \(\angle ABD=100^\circ/2=50^\circ\).`,
    constant: String.raw`Dùng \((4+x)(x-4)=x^2-16\). Sau khi khai triển, hệ số của \(x^2\) là \(5+4-9=0\), hệ số của x là \(40-40=0\). Còn hằng số \(80+100+144=324\).`,
    difference: String.raw`\((a-b)^3=a^3-b^3-3ab(a-b)\), nên \(a^3-b^3=(a-b)^3+3ab(a-b)\). Đề ghi “với mọi x”, nhưng đẳng thức đang xét theo a và b.`,
    legs: String.raw`Nếu \(AB\parallel CD\) là hai đáy thì AD và BC là hai cạnh bên; hình thang cân có \(AD=BC\). Không nhất thiết hai đáy bằng nhau.`,
    rectangle: String.raw`Một góc vuông trong hình bình hành kéo theo cả bốn góc vuông vì góc kề bù và góc đối bằng nhau. Đó là dấu hiệu hình chữ nhật; hai đường chéo vuông góc không đủ.`,
    squares: String.raw`\((x-y)^2=x^2+y^2-2xy\), nên \(x^2+y^2=(x-y)^2+2xy=4^2+2(-3)=10\).`,
    hypotenuse: String.raw`Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền. Ở đây \(AM=BC/2\), nên \(BC=2\cdot5=10\) cm.`,
    differenceSquares: String.raw`\(16x^2-y^2=(4x)^2-y^2=(4x-y)(4x+y)\). Nếu viết \(y-4x\) ở ngoặc thứ nhất, cả tích đổi dấu.`,
    monomial: String.raw`\(-30x^2y\) là một tích gồm hệ số và phần biến, nên là đơn thức. Ba lựa chọn còn lại có hai hạng tử không đồng dạng.`,
  };
  const order = code === 801
    ? [["D", "multiply"], ["D", "add"], ["C", "distribute"], ["A", "divide"], ["A", "square"], ["D", "factor"], [null, "cube"], ["B", "rhombus"], ["C", "total"], ["D", "halfway"], ["B", "opposite"], ["A", "bisect"], ["C", "constant"], ["C", "difference"], ["D", "legs"], ["B", "rectangle"], ["C", "squares"], ["B", "hypotenuse"], ["A", "differenceSquares"], ["C", "monomial"]]
    : [["D", "monomial"], ["B", "differenceSquares"], ["A", "distribute"], ["D", "rectangle"], ["A", "square"], ["B", "factor"], [null, "cube"], ["B", "rhombus"], ["C", "total"], ["A", "legs"], ["D", "opposite"], ["A", "bisect"], ["C", "constant"], ["C", "difference"], ["C", "halfway"], ["A", "divide"], ["A", "squares"], ["C", "hypotenuse"], ["B", "add"], ["D", "multiply"]];
  return [0, 5, 10, 15].map(start => String.raw`
    <section>
      <h3>Trắc nghiệm · Câu ${start+1}–${start+5}</h3>
      <ol start="${start+1}">
        ${order.slice(start, start+5).map(([answer, key]) => `<li><strong>${answer ? answer + "." : "Không có phương án đúng."}</strong> ${notes[key]}</li>`).join("\n        ")}
      </ol>
    </section>
  `).join("");
}

function g8LeQuyDonWritten() {
  return String.raw`
    <section>
      <h3>Tự luận · Câu 1: Chia từng hạng tử, rồi tìm phần còn thiếu</h3>
      <h4>1) Chia đa thức cho đơn thức âm</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chia riêng từng hạng tử cho \(-5xyz\), với \(xyz\ne0\). Chia hệ số và trừ số mũ của từng biến.</p></div>
      \[\begin{aligned}
      20x^3y^2z^2:(-5xyz)&=-4x^2yz,\\
      -15x^2y^2z:(-5xyz)&=3xy,\\
      -5xyz:(-5xyz)&=1.
      \end{aligned}\]
      <p>Thương là <strong>\(-4x^2yz+3xy+1\)</strong>. Nhân thương với \(-5xyz\) sẽ thu lại đủ ba hạng tử ban đầu.</p>
      <h4>2) Lấy tổng trừ đa thức đã biết</h4>
      <p>Để tìm P, lấy vế phải trừ \(3x^2y-4xy+x\). Sau khi đổi dấu cả ba hạng tử, hai hạng tử chứa \(x^2y\) triệt tiêu; còn \(4xy+4xy=8xy\), \(-x-x=-2x\) và hằng số 2. Vậy <strong>\(P=8xy-2x+2\)</strong>. Cộng P lại với \(3x^2y-4xy+x\) để kiểm tra.</p>
      <h4>3) Nhận ra hiệu hai bình phương</h4>
      <p>Lấy hiệu và tổng của \(x+2\) và \(x-2\), được 4 và \(2x\). Nhân hai kết quả rồi trừ 12:</p>
      \[A=4\cdot2x-12=\boxed{8x-12}.\]
      <p>Thử \(x=0\): hai bình phương ban đầu bằng nhau, nên A bằng \(-12\), đúng với dạng thu gọn.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 2: Rút gọn trước khi thay số hoặc giải</h3>
      <h4>1) Không bình phương số lớn</h4>
      <p>\((x-3)(x+3)=x^2-9\). Khi trừ \((x+1)^2\), đổi dấu <em>cả ba</em> hạng tử:</p>
      \[\begin{aligned}B&=(x^2-9)-(x^2+2x+1)\\&=x^2-9-x^2-2x-1\\&=-2x-10.\end{aligned}\]
      <p>Tại \(x=-1018\), \(B=2036-10=\boxed{2026}\).</p>
      <p><strong>Đối chiếu bản chấm:</strong> Dòng đầu của lời giải in \((x-2)(x+2)\), trong khi đề gốc là \((x-3)(x+3)\). Hằng số \(-9\) ở bước tiếp theo và đáp số 2026 đều khớp với đề gốc.</p>
      <h4>2) Kiểm tra các hạng tử bậc hai có triệt tiêu không</h4>
      <p>Khai triển ba phần của vế trái: \(16x^2+24x+9\), \(-16x^2-96x\), \(70x+7\). Hai hạng tử bậc hai triệt tiêu. Hệ số của x là \(24-96+70=-2\), hằng số là 16. Giải \(-2x+16=0\) được <strong>\(x=8\)</strong>. Thử lại trong đề gốc: \(35^2-16\cdot8\cdot14+7\cdot81=1225-1792+567=0\).</p>
    </section>

    <section>
      <h3>Tự luận · Câu 3: Chuyển độ dài qua một hình bình hành</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 230 170" role="img" aria-label="Tam giác ABC cân tại A, K trên AC và BK vuông góc AC. HK song song BC. E nằm trên BC sao cho CE bằng HK. Tô màu hình bình hành HKCE.">
          <path d="M94 92H166L190 140H118Z" fill="#d5eee5"/>
          <path d="M70 140 130 20 190 140Z M94 92H166 M94 92 118 140" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M70 140 166 92" fill="none" stroke="#096f70" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M158 96 162 104 170 100 M128 88V96 M152 136V144" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="125" y="14">A</text><text x="57" y="154">B</text><text x="194" y="154">C</text><text x="80" y="89">H</text><text x="172" y="87">K</text><text x="114" y="158">E</text></g>
          <g fill="#183541"><circle cx="70" cy="140" r="2.3"/><circle cx="130" cy="20" r="2.3"/><circle cx="190" cy="140" r="2.3"/><circle cx="94" cy="92" r="2.3"/><circle cx="166" cy="92" r="2.3"/><circle cx="118" cy="140" r="2.3"/></g>
        </svg>
        <figcaption>HK và CE có cùng dấu gạch theo giả thiết ý 2. BK là đường cao, không phải cạnh bên của hình thang BHKC.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai góc ở đáy của tam giác cân cho hai góc ở đáy của hình thang. Để chứng minh HBE cân, thử tìm một đoạn cùng bằng HB và HE.</p></div>
      <p><strong>1)</strong> \(HK\parallel BC\) theo cách kẻ, nên BHKC là hình thang. Vì H thuộc AB và K thuộc AC, \(\angle HBC=\angle ABC\) và \(\angle BCK=\angle BCA\). Hai góc này bằng nhau vì ABC cân tại A, nên <strong>BHKC là hình thang cân</strong>, có hai cạnh bên \(BH=KC\).</p>
      <p><strong>2)</strong> Vì \(E\in BC\), ta có \(HK\parallel CE\), và \(HK=CE\) theo đề. Cặp cạnh đối vừa song song vừa bằng nhau cho HKCE là hình bình hành. Suy ra \(HE=KC\); kết hợp \(BH=KC\) được \(HE=HB\). Vậy <strong>tam giác HBE cân tại H</strong>.</p>
      <p><strong>Lưu ý về hình:</strong> Cách dựng yêu cầu H nằm trên cạnh AB, và hình thang không suy biến. Đó là cấu hình với góc A nhọn như hình minh họa. Nếu \(\angle A=90^\circ\) thì K trùng A và H cũng trùng A; nếu góc A tù thì K nằm ngoài cạnh AC về phía A, và đường song song qua K chỉ gặp phần kéo dài của AB.</p>
    </section>

    <section>
      <h3>Tự luận · Câu 4: Tìm x, y trước khi tính lũy thừa</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Có hạng tử \(+xy\), nên thử bình phương của một tổng. Nhân phương trình với 2 để hạng tử chéo thành \(+2xy\).</p></div>
      <p>Sau khi nhân 2, tách phần chứa \(2xy\) thành \((x+y-2)^2\). Phần còn lại là \(x^2-2x+1+y^2-2y+1\). Do đó phương trình tương đương:</p>
      \[\begin{aligned}&(x+y-2)^2+(x-1)^2\\&\quad+(y-1)^2=0.\end{aligned}\]
      <p>Tổng các số không âm bằng 0 chỉ khi từng số bằng 0. Từ hai bình phương cuối, \(x=y=1\); thử lại thấy \(x+y-2=0\). Thay vào biểu thức cần tính:</p>
      \[Q=0^{2025}+(-1)^{2026}+1^{2027}=\boxed{2}.\]
      <p>Số mũ 2026 chẵn, nên \((-1)^{2026}=1\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(x^3+3x^2+3x+1\) tại \(x=-2\) bằng hằng đẳng thức.</li>
        <li>Rút gọn \((x-4)(x+4)-(x+2)^2\).</li>
        <li>Tìm x, y biết \(x^2+y^2+xy-6x-6y+12=0\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Biểu thức bằng \((x+1)^3\), tại \(x=-2\) cho \((-1)^3=-1\).</li>
          <li>\((x^2-16)-(x^2+4x+4)=-4x-20\).</li>
          <li>Nhân 2 rồi nhóm thành \((x+y-4)^2+(x-2)^2+(y-2)^2=0\), nên \(x=y=2\).</li>
        </ol>
      </details>
    </section>
  `;
}

function g8LeQuyDonWalkthrough(code) {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lê Quý Đôn · Mã ${code}</h2>
    <p>Làm đề trước rồi đối chiếu. Hai mã dùng chung phần tự luận, nhưng thứ tự câu và chữ cái đáp án trắc nghiệm khác nhau. Câu 7 trắc nghiệm không có phương án đúng; ghi chú dưới đây giải thích kết quả theo đề gốc.</p>
    ${g8LeQuyDonChoices(code)}
    ${g8LeQuyDonWritten()}
  `;
}

function g8LeQuyDon801Walkthrough() { return g8LeQuyDonWalkthrough(801); }
function g8LeQuyDon802Walkthrough() { return g8LeQuyDonWalkthrough(802); }
