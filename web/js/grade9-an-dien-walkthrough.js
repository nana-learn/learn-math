// THCS An Điền (Long Nguyên, TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9AnDienWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS An Điền</h2>
    <p>Làm đề trước rồi đối chiếu. Ở Bài 3, kết quả tính theo góc và khoảng cách in trong đề khác bản chấm; lời giải dưới đây kiểm tra lại phép tính từ số liệu gốc.</p>

    <section>
      <h3>Bài 1 · Chọn phương pháp theo dạng phương trình</h3>
      <h4>a) Cho từng thừa số bằng 0</h4>
      <p>Tích \((2x-6)(x+2)\) bằng 0 khi ít nhất một thừa số bằng 0. Từ \(2x-6=0\) được \(x=3\); từ \(x+2=0\) được \(x=-2\). Tập nghiệm là <strong>\(\{-2;3\}\)</strong>. Thay mỗi nghiệm vào tích, một thừa số bằng 0.</p>
      <h4>b) Đặt điều kiện rồi khử mẫu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai mẫu là \(x-2\) và \(x-3\), nên loại \(x=2\) và \(x=3\) trước khi nhân hai vế với \((x-2)(x-3)\).</p></div>
      <p>Nhân hai vế với mẫu chung. Vế trái thành \((x+3)(x-3)+(x+2)(x-2)\), vế phải thành \(2(x-2)(x-3)\). Khai triển và rút gọn:</p>
      \[\begin{aligned}
      2x^2-13&=2x^2-10x+12,\\
      10x&=25.
      \end{aligned}\]
      <p>Suy ra <strong>\(x=5/2\)</strong>, thỏa điều kiện. Thử vào hai phân thức ban đầu: chúng lần lượt bằng 11 và \(-9\), tổng đúng bằng 2.</p>
      <h4>c) Tạo hai hệ số đối nhau để khử y</h4>
      <p>Nhân \(3x-y=3\) với 3, được \(9x-3y=9\). Cộng với \(x+3y=1\) được \(10x=10\), nên \(x=1\). Thay lại vào phương trình thứ hai: \(3-y=3\) nên \(y=0\). Nghiệm là <strong>\((x;y)=(1;0)\)</strong>; thay lại cả hai vế trái cho 1 và 3 như đề.</p>
    </section>

    <section>
      <h3>Bài 2 · Theo dõi chiều bất phương trình và dấu dưới căn</h3>
      <h4>a) Khử mẫu bằng số dương</h4>
      <p>Nhân cả hai vế với 12, không đổi chiều. Sau khi khai triển và chuyển vế:</p>
      \[\begin{aligned}
      4(2x-3)&\le3(3x-2),\\
      8x-12&\le9x-6,\\
      -x&\le6.
      \end{aligned}\]
      <p>Chia hai vế cho \(-1\) thì phải đổi chiều, được <strong>\(x\ge-6\)</strong>. Thử \(x=-6\): hai vế ban đầu cùng bằng \(-5\), nên lấy điểm biên.</p>
      <h4>b) Khử căn của bình phương bằng giá trị tuyệt đối</h4>
      <p>\(\sqrt{12}=2\sqrt3\). Căn cuối bằng \(|\sqrt5-\sqrt3|\); vì \(5>3\) nên \(\sqrt5-\sqrt3>0\). Do đó:</p>
      \[2\sqrt3-\sqrt5+(\sqrt5-\sqrt3)=\boxed{\sqrt3}.\]
      <p>Hai hạng tử chứa \(\sqrt5\) triệt tiêu. Nếu đổi dấu bên trong giá trị tuyệt đối ở đây thì sẽ không có sự triệt tiêu đó.</p>
    </section>

    <section>
      <h3>Bài 3 · Tính phần cao hơn tầm mắt rồi cộng 1,5 m</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 295 235" role="img" aria-label="Người đứng tại A, mắt ở C cao 1,5 mét. Chân tòa nhà B cách A 250 mét. Đường ngang từ C gặp tòa nhà tại E. Góc nâng ECD bằng 35 độ.">
          <path d="M34 182H256V205H34Z" fill="#eef5f2"/>
          <path d="M34 205H256V26.554L34 182Z" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M34 182H256 M245 182V171H256 M245 205V194H256" fill="none" stroke="#526a75" stroke-width="1.3"/>
          <path d="M34 182 256 26.554 M65 182 A31 31 0 0 0 59.394 164.219" fill="none" stroke="#096f70" stroke-width="1.7"/>
          <g fill="#183541" font-size="14"><text x="19" y="212">A</text><text x="263" y="209">B</text><text x="18" y="178">C</text><text x="260" y="23">D</text><text x="263" y="181">E</text><text x="72" y="177">35°</text><text x="45" y="200">1,5 m</text><text x="130" y="223">250 m</text></g>
          <g fill="#183541"><circle cx="34" cy="182" r="2.3"/><circle cx="34" cy="205" r="2.3"/><circle cx="256" cy="205" r="2.3"/><circle cx="256" cy="182" r="2.3"/><circle cx="256" cy="26.554" r="2.3"/></g>
        </svg>
        <figcaption>Góc nâng đo từ đường ngang CE. Độ cao tầm mắt được phóng đại để thấy rõ đoạn EB.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong tam giác CED, cạnh ngang CE là cạnh kề góc \(35^\circ\), còn DE là cạnh đối. Dùng tang để tìm DE, nhưng đó chưa phải chiều cao cả tòa nhà.</p></div>
      <p>Đường ngang qua mắt cho \(CE=AB=250\) m và \(EB=AC=1{,}5\) m. Trong tam giác vuông CED, \(DE=CE\tan35^\circ\). Đặt máy ở chế độ độ, giữ giá trị chưa làm tròn rồi mới cộng EB:</p>
      \[\begin{aligned}
      DB&=250\tan35^\circ+1{,}5\\
        &\approx176{,}5519\ \text{m}.
      \end{aligned}\]
      <p>Chiều cao làm tròn đến hàng phần mười là <strong>176,6 m</strong>.</p>
      <p><strong>Đối chiếu bản chấm:</strong> \(\tan35^\circ\approx0{,}7002\), nên \(250\tan35^\circ\approx175{,}05\) m, không phải 118,5 m. Vì vậy 120 m không khớp với số liệu in trong đề.</p>
    </section>

    <section>
      <h3>Bài 4 · Đổi 30 phút sang giờ trước khi lập hệ</h3>
      <p>Gọi x và y lần lượt là <em>thời gian</em> đi AB và BC (giờ), với \(x>0\), \(y>0\). Đi đoạn AB ít hơn 30 phút, tức \(y=x+0{,}5\). Tổng quãng đường bằng tổng hai tích vận tốc với thời gian:</p>
      \[\begin{aligned}
      50x+45y&=165,\\
      50x+45(x+0{,}5)&=165,\\
      95x&=142{,}5.
      \end{aligned}\]
      <p>Vậy \(x=1{,}5\), \(y=2\): <strong>đoạn AB mất 1 giờ 30 phút, đoạn BC mất 2 giờ</strong>. Kiểm tra: \(50\cdot1{,}5+45\cdot2=75+90=165\) km; hiệu thời gian đúng bằng nửa giờ. Bản chấm gọi nhầm hai kết quả này là vận tốc; đơn vị giờ cho thấy đây là thời gian.</p>
    </section>

    <section>
      <h3>Bài 5 · Dùng góc vuông từ tiếp tuyến và đường kính</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 202 186" role="img" aria-label="Đường tròn tâm O có hai tiếp tuyến MA và MB. Đường kính AK đi qua O, BK song song OM. Dây AB cắt OM tại H. Đường tròn nét đứt có đường kính OM.">
          <circle cx="90" cy="88" r="60" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <circle cx="127.5" cy="88" r="37.5" fill="none" stroke="#526a75" stroke-width="1.2" stroke-dasharray="3 3"/>
          <path d="M90 88H165L138 52 42 124H138L165 88 M138 52V124 M90 88 138 124" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M90 88H165 M42 124H138" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M130 88V80H138 M130 124V116H138" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="136" y="43">A</text><text x="137" y="140">B</text><text x="26" y="138">K</text><text x="77" y="85">O</text><text x="141" y="104">H</text><text x="174" y="92">M</text></g>
          <g fill="#183541"><circle cx="90" cy="88" r="2.3"/><circle cx="165" cy="88" r="2.3"/><circle cx="138" cy="52" r="2.3"/><circle cx="138" cy="124" r="2.3"/><circle cx="42" cy="124" r="2.3"/><circle cx="138" cy="88" r="2.3"/></g>
        </svg>
        <figcaption>Đường tròn nét đứt qua O, A, M, B có đường kính OM. Hai đoạn tô đậm OM và BK cùng vuông góc AB.</figcaption>
      </figure>
      <h4>a) Tính độ dài tiếp tuyến</h4>
      <p>Bán kính OA vuông góc tiếp tuyến MA tại A. Tam giác OAM vuông tại A, có cạnh huyền \(OM=5\) cm và \(OA=4\) cm. Pythagore cho <strong>\(MA=\sqrt{5^2-4^2}=3\) cm</strong>. Kiểm tra: \(3^2+4^2=5^2\).</p>
      <h4>b) Tìm đường kính của đường tròn qua bốn điểm</h4>
      <p>\(\angle OAM=90^\circ\) và \(\angle OBM=90^\circ\) vì OA, OB vuông góc các tiếp tuyến tại A, B. Cả hai góc cùng nhìn đoạn OM dưới góc vuông. Vậy A và B đều nằm trên đường tròn đường kính OM, tức <strong>O, A, M, B cùng thuộc một đường tròn</strong>.</p>
      <h4>c) Tìm một đường thẳng vuông góc với cả OM và BK</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai điểm O, M đều cách đều A và B, nên OM là đường trung trực của AB. Hãy dùng đường kính AK để chứng minh BK cũng vuông góc AB.</p></div>
      <p>Ta có \(OA=OB\) và \(MA=MB\) vì hai tiếp tuyến xuất phát từ cùng điểm M. Do đó \(OM\perp AB\) tại H. Mặt khác \(\angle ABK=90^\circ\) là góc nội tiếp chắn đường kính AK của đường tròn (O), nên \(BK\perp AB\) tại B. Hai đường thẳng phân biệt cùng vuông góc AB, suy ra <strong>\(OM\parallel BK\)</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \(\frac{x+2}{x-2}+\frac{x+1}{x-3}=2\) và nhớ kiểm tra điều kiện.</li>
        <li>Mắt người quan sát cao 1,5 m, cách chân tòa nhà 50 m và thấy đỉnh dưới góc nâng \(45^\circ\). Tòa nhà cao bao nhiêu?</li>
        <li>Giữ cách dựng ở Bài 5 với \(OA=5\) cm và \(OM=13\) cm. Tính MA và bán kính của đường tròn qua O, A, M, B.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Với \(x\ne2,3\), hai phân thức viết lần lượt thành \(1+4/(x-2)\) và \(1+4/(x-3)\). Phương trình tương đương \(4(2x-5)=0\), được \(x=5/2\), thỏa điều kiện.</li>
          <li>Độ cao trên tầm mắt là \(50\tan45^\circ=50\) m; cộng 1,5 m được 51,5 m.</li>
          <li>\(MA=\sqrt{13^2-5^2}=12\) cm. Đường tròn qua bốn điểm có đường kính OM nên bán kính 6,5 cm.</li>
        </ol>
      </details>
    </section>
  `;
}
