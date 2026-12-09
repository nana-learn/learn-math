// THCS Võ Trường Toản (xã Nghĩa Thành, TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9VoTruongToanWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Võ Trường Toản</h2>
    <p>Làm đề trước rồi đối chiếu. Ở Câu 3 trắc nghiệm và Bài 1(c), cần phân biệt kết quả toán học với cách ghi trong đề hoặc hướng dẫn chấm. Các trang gốc được giữ nguyên.</p>

    <section>
      <h3>Phần I · Câu 1–6: Kiểm tra dạng phương trình và phép biến đổi</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Xét riêng từng phương trình trong một hệ. Khi đề hỏi cặp số có phải nghiệm hay không, phải thay vào cả hai phương trình.</p></div>
      <ol>
        <li><strong>A.</strong> \(3x-5=0\) có dạng \(ax+b=0\) với \(a=3\ne0\). Phương án B có hệ số của x bằng 0; C và D đều có hạng tử \(x^2\) sau khi khai triển.</li>
        <li><strong>B.</strong> Cả hai mẫu phải khác 0: \(x-2\ne0\) và \(x-3\ne0\). Vậy phải loại cả \(x=2\) lẫn \(x=3\).</li>
        <li><strong>C theo bản chấm, nhưng A cũng đúng theo định nghĩa.</strong> Một phương trình dạng \(ax+by=c\) chỉ yêu cầu a, b không đồng thời bằng 0. Cả hai dòng ở C thỏa mãn. Ở A, dòng thứ hai viết được thành \(2x+0y=1\); cả hai dòng của A cũng đúng dạng, dù hệ A vô nghiệm vì một dòng đòi \(x=2\), dòng kia đòi \(x=1/2\). Hệ có thể vô nghiệm mà vẫn là hệ bậc nhất. B chứa \(x^2\); D có dòng với cả hai hệ số bằng 0.</li>
        <li><strong>D.</strong> Thay \((2;1)\): \(x+y=2+1=3\) và \(x-y=2-1=1\). Hai kết quả cùng khớp với hệ D.</li>
        <li><strong>D.</strong> Cộng cùng 5 vào hai vế giữ chiều: \(a+5\lt b+5\). Nhân với số âm thì đổi chiều, nên từ \(a\lt b\) phải có \(-a>-b\), không phải phương án C.</li>
        <li><strong>C.</strong> Cộng 5 vào hai vế của \(x-5>0\) được \(x>5\). Không lấy \(x=5\) vì vế trái bằng 0.</li>
      </ol>
    </section>

    <section>
      <h3>Phần I · Câu 7–12: Căn bậc hai, lượng giác và đường tròn</h3>
      <ol start="7">
        <li><strong>B.</strong> \((2/9)^2=(-2/9)^2=4/81\), nên có hai căn bậc hai là \(2/9\) và \(-2/9\). Riêng căn bậc hai <em>số học</em> là \(2/9\).</li>
        <li><strong>A.</strong> \(\sqrt{3-2x}\) xác định khi \(3-2x\ge0\) (tức \(x\le3/2\)). Lấy cả trường hợp dưới căn bằng 0.</li>
        <li><strong>A.</strong> Cạnh kề chia cạnh huyền là \(\cos\alpha\). Với góc B, đó là \(AB/BC\).</li>
        <li><strong>B.</strong> Nhìn từ B, AC là cạnh đối và AB là cạnh kề. Vậy \(\tan B=AC/AB=2\), suy ra \(AC=2AB\).</li>
        <li><strong>C.</strong> Có đúng một điểm chung thì đường thẳng tiếp xúc với đường tròn. Cắt nhau có hai điểm chung; không giao nhau có 0 điểm chung.</li>
        <li><strong>B (Hình 2).</strong> Đỉnh C nằm trên đường tròn và hai cạnh chứa hai dây CA, CB. Hình 1 có đỉnh ở tâm; Hình 3 có một cạnh là tiếp tuyến; Hình 4 có đỉnh ngoài đường tròn.</li>
      </ol>
    </section>

    <section>
      <h3>Phần II · Bài 1: Chọn liên hợp, tách chính phương hoặc phân tích nhân tử</h3>
      <h4>a) Nhân với biểu thức liên hợp</h4>
      <p>Nhân tử và mẫu với \(\sqrt3+1\), để mẫu thành \(3-1=2\):</p>
      \[\frac4{\sqrt3-1}=\frac{4(\sqrt3+1)}{2}=\boxed{2\sqrt3+2}.\]
      <h4>b) Đưa về cùng phần căn</h4>
      <p>\(\sqrt{27}=\sqrt{9\cdot3}=3\sqrt3\) và \(\sqrt{48}=\sqrt{16\cdot3}=4\sqrt3\). Giữ hệ số 2 trước căn cuối, ta được \((3-2+2\cdot4)\sqrt3=\boxed{9\sqrt3}\).</p>
      <h4>c) Kiểm tra điều kiện trước khi khử nhân tử</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề cho \(a>0\), nhưng mẫu \(1-\sqrt a\) còn đòi \(a\ne1\). Đặt \(t=\sqrt a\) để nhận ra hiệu hai lập phương ở tử.</p></div>
      <p>Vì \(a\sqrt a=t^3\), áp dụng \(1-t^3=(1-t)(1+t+t^2)\). Ta được:</p>
      \[\frac{1-a\sqrt a}{1-\sqrt a}
        =\frac{(1-t)(1+t+t^2)}{1-t}
        =\boxed{1+\sqrt a+a}.\]
      <p><strong>Điều kiện vẫn là \(a>0,\ a\ne1\).</strong> Bản chấm rút gọn đúng nhưng không ghi điều kiện loại 1. Với \(a=1\), phân thức ban đầu là \(0/0\), không xác định, dù biểu thức rút gọn cho 3. Thử \(a=4\), cả hai dạng đều bằng 7.</p>
    </section>

    <section>
      <h3>Phần II · Bài 2: Giữ chiều khi nhân với số dương</h3>
      <p><strong>a)</strong> Trừ x rồi trừ 4 ở hai vế: \(2x+4>x-10\) tương đương <strong>\(x>-14\)</strong>. Tại \(x=-14\), hai vế cùng bằng \(-24\) nên không lấy.</p>
      <p><strong>b)</strong> Nhân hai vế với 8 dương để khử tất cả mẫu, giữ nguyên chiều. Nhớ giữ ngoặc trong \(-(5-x)\):</p>
      \[\begin{aligned}
        2(2x-3)-4(x-1)&\ge 8x-(5-x),\\
        -2&\ge 9x-5,\\
        9x&\le 3.
      \end{aligned}\]
      <p>Chia cho 9 dương được <strong>\(x\le1/3\)</strong>. Kiểm tra điểm biên bằng dòng giữa: với \(x=1/3\), \(9x-5=-2\) nên dấu bằng được lấy.</p>
    </section>

    <section>
      <h3>Phần II · Bài 3: Lập một phương trình cho mỗi người mua</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chọn ẩn là <em>đơn giá</em>, không phải số quả. Nhân mỗi đơn giá với số quả tương ứng trong từng lượt mua.</p></div>
      <p>Gọi x là giá một quả quýt và y là giá một quả cam (đồng; x, y dương). Từ hai lượt mua, ta có:</p>
      \[\begin{cases}
        10x+7y=17\,800 & (\text{Vân}),\\
        12x+6y=18\,000 & (\text{Lan}).
      \end{cases}\]
      <p>Phương trình thứ hai chia được cho 6: \(2x+y=3\,000\), nên \(y=3\,000-2x\). Thế vào phương trình đầu:</p>
      \[10x+7(3\,000-2x)=17\,800.\]
      <p>Rút gọn được \(-4x=-3\,200\), suy ra \(x=800\), rồi \(y=1\,400\). Kiểm tra: Vân trả \(8\,000+9\,800=17\,800\) đồng, Lan trả \(9\,600+8\,400=18\,000\) đồng.</p>
      <p><strong>Một quả quýt giá 800 đồng, một quả cam giá 1 400 đồng.</strong></p>
    </section>

    <section>
      <h3>Phần II · Bài 4: Dùng góc nâng rồi cộng độ cao tầm mắt</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 253 182" role="img" aria-label="O là mắt người quan sát ở trên C. A là đỉnh tháp, D là chân tháp. OB nằm ngang và gặp AD tại B, góc AOB bằng 36 độ, CD dài 120 mét, OC dài 1,6 mét.">
          <path d="M39 126 181 22.831 181 126Z" fill="#e6f4ef" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M39 126V148H181V126" fill="none" stroke="#334d5b" stroke-width="1.55"/>
          <path d="M181 22.831V148" fill="none" stroke="#096f70" stroke-width="1.8"/>
          <path d="M171 126V116H181" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="25" y="124">O</text><text x="23" y="154">C</text><text x="187" y="28">A</text><text x="187" y="131">B</text><text x="187" y="154">D</text><text x="63" y="121">36°</text><text x="96" y="167">120 m</text><text x="47" y="143">1,6 m</text></g>
        </svg>
        <figcaption>Hình không theo tỉ lệ. Tang của góc nâng cho AB (phần cao hơn mắt), không cho trực tiếp AD.</figcaption>
      </figure>
      <p>Tứ giác OBDC là hình chữ nhật, nên \(OB=CD=120\) m và \(BD=OC=1{,}6\) m. Tam giác cần xét là <strong>AOB</strong> vuông tại B (bản chấm có chỗ ghi nhầm ABC). Theo góc tại O, \(\tan36^\circ=AB/OB\).</p>
      <p>Đặt máy tính ở chế độ độ. Tính AB rồi cộng BD trước khi làm tròn:</p>
      \[AD=120\tan36^\circ+1{,}6\approx88{,}7851\ \text{m}.\]
      <p>Làm tròn đến xentimét tức giữ hai chữ số thập phân khi ghi bằng mét: <strong>88,79 m</strong>. Đáp số phải lớn hơn phần AB khoảng 1,6 m.</p>
    </section>

    <section>
      <h3>Phần II · Bài 5: Trừ nửa hình tròn không có giấy</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 240 155" role="img" aria-label="Mặt quạt là nửa vành khuyên. Bán kính ngoài 28 xentimét; bề rộng phần giấy theo bán kính là 21 xentimét; bán kính phần trống là 7 xentimét.">
          <path d="M36 112 A84 84 0 0 1 204 112H141 A21 21 0 0 0 99 112Z" fill="#f8e3b9" stroke="#835421" stroke-width="1.6"/>
          <path d="M36 112H120 M141 112H204" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <g fill="#183541" font-size="14"><text x="57" y="133">28 cm</text><text x="148" y="133">21 cm</text><text x="106" y="150">Tâm</text></g>
          <circle cx="120" cy="112" r="2.6" fill="#183541"/>
        </svg>
        <figcaption>Phần giấy được tô màu. Đoạn 21 cm là bề rộng của giấy dọc theo nan quạt, không phải bán kính trong.</figcaption>
      </figure>
      <p>Theo hình, bán kính ngoài bằng 28 cm. Bán kính trong bằng \(28-21=7\) cm. Diện tích một mặt giấy là nửa hiệu hai diện tích hình tròn:</p>
      \[S=\frac{\pi}{2}(28^2-7^2)=\frac{735\pi}{2}\ \text{cm}^2.\]
      <p>Lấy \(\pi\) theo máy tính, được khoảng \(1154{,}5353\) cm², làm tròn thành <strong>1154,54 cm²</strong>. Kết quả nhỏ hơn diện tích toàn bộ nửa hình tròn bán kính 28 cm, đúng vì đã trừ phần trống.</p>
    </section>

    <section>
      <h3>Phần II · Bài 6: Dùng đường kính và tính đối xứng qua OI</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 246 197" role="img" aria-label="Đường tròn tâm O có đường kính AB. C nằm trên đường tròn và AC bằng bán kính. I là trung điểm AC; O, I, M thẳng hàng. M nằm trên tiếp tuyến tại A; MC nối M với C.">
          <circle cx="132" cy="111" r="70" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M62 111H202L97 50.378 62 111 M132 111 97 50.378 M62 27V141" fill="none" stroke="#334d5b" stroke-width="1.55"/>
          <path d="M132 111 62 70.585 97 50.378" fill="none" stroke="#096f70" stroke-width="1.9"/>
          <path d="M62 102H71V111 M92.5 58.172 100.294 62.672 104.794 54.878" fill="none" stroke="#334d5b" stroke-width="1.15"/>
          <g fill="#183541" font-size="14"><text x="45" y="125">A</text><text x="207" y="116">B</text><text x="92" y="43">C</text><text x="125" y="129">O</text><text x="84" y="78">I</text><text x="44" y="68">M</text><text x="48" y="32">x</text></g>
          <g fill="#183541"><circle cx="79.5" cy="80.689" r="2.2"/><circle cx="132" cy="111" r="2.2"/><circle cx="62" cy="70.585" r="2.2"/></g>
        </svg>
        <figcaption>Đường OI vừa đi qua trung điểm AC, vừa chia góc COA thành hai phần bằng nhau.</figcaption>
      </figure>
      <h4>a) Nhận ra góc nội tiếp chắn đường kính</h4>
      <p>Vì AB là đường kính nên \(\angle ACB=90^\circ\). Trong tam giác ABC vuông tại C, cạnh huyền \(AB=2R\), còn \(AC=R\). Định lý Pythagore cho:</p>
      \[BC=\sqrt{(2R)^2-R^2}=\boxed{R\sqrt3}.\]
      <p>Kiểm tra: \(R\sqrt3\lt2R\), phù hợp vì BC là cạnh góc vuông.</p>
      <h4>b) Từ phân giác đến tiếp tuyến thứ hai</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh MC là tiếp tuyến, cần \(MC\perp OC\). Hãy chuyển góc vuông đã biết ở A sang C bằng hai tam giác có chung cạnh OM.</p></div>
      <ol>
        <li>\(OA=OC=AC=R\) nên OAC là tam giác đều. I là trung điểm AC, do đó tia OI là phân giác của góc COA và tạo với OA góc \(30^\circ\). Vì AM là tiếp tuyến tại A nên tam giác OAM vuông tại A; góc AOM phải nhọn. Do O, I, M thẳng hàng, M nằm trên tia OI, không nằm trên tia đối (tạo góc \(150^\circ\) với OA). Vậy <strong>tia OM là phân giác góc COA</strong>.</li>
        <li>Hai tam giác OAM và OCM có \(OA=OC\), OM chung và \(\angle AOM=\angle COM\). Chúng bằng nhau theo cạnh – góc – cạnh, nên \(\angle OCM=\angle OAM=90^\circ\). Vậy MC vuông góc bán kính OC tại C, tức <strong>MC là tiếp tuyến tại C</strong>.</li>
      </ol>
      <p>Đối chiếu thang điểm: đề ghi Bài 5 là 0,5 điểm và Bài 6 là 2,0 điểm. Hai nhãn tổng ở lề trang 4 của bản chấm đều in 1,0 điểm, nhưng cộng các điểm thành phần vẫn ra 0,5 và 2,0 như đề.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((1-a)/(1-\sqrt a)\) với \(a>0\). Cần loại giá trị nào?</li>
        <li>Phần giấy của một mặt quạt là nửa vành khuyên. Bán kính ngoài 15 cm, bề rộng giấy theo nan quạt 10 cm. Tính diện tích chính xác.</li>
        <li>Một tam giác nội tiếp có cạnh huyền là đường kính dài 12 cm. Một cạnh góc vuông dài 6 cm. Tính cạnh góc vuông còn lại.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Loại \(a=1\). Vì \(1-a=(1-\sqrt a)(1+\sqrt a)\), kết quả là \(1+\sqrt a\).</li>
          <li>Bán kính trong là 5 cm. Diện tích bằng \(\tfrac\pi2(15^2-5^2)=100\pi\) cm².</li>
          <li>Cạnh còn lại bằng \(\sqrt{12^2-6^2}=6\sqrt3\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
