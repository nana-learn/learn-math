// THCS Tương Bình Hiệp (TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9TuongBinhHiepWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Tương Bình Hiệp</h2>
    <p>Làm đề trước rồi đối chiếu. Ở phần căn thức, hãy xét dấu trước khi khử căn. Ở Câu 8, mỗi cặp tiếp tuyến tạo ra hai tam giác vuông bằng nhau; đó là chìa khóa để tìm các góc.</p>

    <section>
      <h3>Câu 1 · Thay số vào cả hai vế</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề chỉ yêu cầu kiểm tra hai giá trị, nên tính từng vế rồi so sánh. Dấu \(>\) không chấp nhận hai vế bằng nhau.</p></div>
      <p><strong>a)</strong> Với \(x=4\), vế trái là \(-5\cdot4+9=-11\); vế phải là \(-2\cdot4-3=-11\). Hai vế bằng nhau, nên <strong>\(x=4\) không là nghiệm</strong>.</p>
      <p><strong>b)</strong> Với \(x=3\), vế trái là \(-6\), vế phải là \(-9\). Vì \(-6>-9\), <strong>\(x=3\) là nghiệm</strong>.</p>
      <p>Kiểm tra tổng quát: chuyển vế được \(-3x>-12\). Chia cho \(-3\) và đổi chiều được \(x&lt;4\), khớp với hai kết luận.</p>
    </section>

    <section>
      <h3>Câu 2 · Xét cả dấu của phân thức lẫn điều kiện mẫu</h3>
      <p><strong>a)</strong> \(\sqrt{2x+1}\) có nghĩa khi \(2x+1\ge0\), tức <strong>\(x\ge-\frac12\)</strong>. Tại \(x=-\frac12\) căn bằng 0, vẫn có nghĩa.</p>
      <p><strong>b)</strong> \(\sqrt{\frac{-1}{5-2x}}\) có nghĩa khi mẫu khác 0 và phân thức không âm. Tử số luôn âm, không thể bằng 0, nên mẫu phải âm: \(5-2x&lt;0\), tức <strong>\(x>\frac52\)</strong>. Thử \(x=3\) thì phân thức bằng 1; \(x=\frac52\) bị loại vì mẫu bằng 0.</p>
    </section>

    <section>
      <h3>Câu 3 · Cho từng thừa số bằng 0</h3>
      <p>Tích \((2x+1)(\frac12-2x)\) bằng 0 khi ít nhất một thừa số bằng 0. Không cần khai triển:</p>
      <ul>
        <li>\(2x+1=0\) cho \(x=-\frac12\).</li>
        <li>\(\frac12-2x=0\) cho \(x=\frac14\).</li>
      </ul>
      <p>Vậy tập nghiệm là <strong>\(\{-\frac12;\frac14\}\)</strong>. Thay mỗi nghiệm vào tích, đúng một thừa số bằng 0.</p>
    </section>

    <section>
      <h3>Câu 4 · Làm tròn ở cuối và giữ dấu giá trị tuyệt đối</h3>
      <h4>a) Tính đến ba chữ số thập phân</h4>
      <p>Dùng phím căn bậc hai cho hai biểu thức đầu và phím căn bậc ba cho hai biểu thức sau. Đặt \(25/729\) vào trọn trong dấu căn; số âm \(-26{,}098\) vẫn có căn bậc ba thực. Giữ các chữ số trên máy cho đến bước làm tròn:</p>
      <ul>
        <li>\(\sqrt{27}=5{,}196152\ldots\approx\boldsymbol{5{,}196}\).</li>
        <li>\(-\sqrt{18{,}09}=-4{,}253234\ldots\approx\boldsymbol{-4{,}253}\). Dấu trừ nằm ngoài căn.</li>
        <li>\(\sqrt[3]{25/729}=0{,}324890\ldots\approx\boldsymbol{0{,}325}\).</li>
        <li>\(\sqrt[3]{-26{,}098}=-2{,}966213\ldots\approx\boldsymbol{-2{,}966}\).</li>
      </ul>
      <p><strong>Đối chiếu bản chấm:</strong> Dòng cuối dùng số dưới căn \(-6{,}98\), không phải \(-26{,}098\) như đề. Có thể kiểm tra kết quả đúng bằng cách lập phương \(-2{,}966\) để được xấp xỉ \(-26{,}098\).</p>
      <h4>b) Nhận ra một bình phương</h4>
      <p>\(a^2-4a+4=(a-2)^2\), nên căn bằng \(|a-2|\). Vì \(a&lt;2\), ta có <strong>\(|a-2|=2-a\)</strong>, đúng là một kết quả dương.</p>
      <h4>c) Khử mẫu dưới dấu căn</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tạo mẫu là bình phương: nhân tử và mẫu trong căn với \(2y\). Khi đưa \(x^2\) ra ngoài căn, phải lấy \(|x|\), không lấy x.</p></div>
      \[\sqrt{\frac{x^2}{2y}}=\frac{|x|\sqrt{2y}}{2y}.\]
      <p>Vì \(x&lt;0\), \(|x|=-x\). Nhân với \(2xy\) rồi khử \(2y\) được <strong>\(-x^2\sqrt{2y}\)</strong>. Kiểm tra dấu: căn dương, \(2xy\) âm, nên kết quả phải âm.</p>
    </section>

    <section>
      <h3>Câu 5 · Đánh dấu cạnh đối và cạnh kề của góc P</h3>
      <p><strong>a)</strong> Góc vuông ở M nên NP là cạnh huyền. Theo định lý Pythagore, \(NP^2=MN^2+MP^2=11+14=25\), do đó <strong>\(NP=5\) cm</strong>.</p>
      <p><strong>b)</strong> Nhìn từ P, MN là cạnh đối và MP là cạnh kề. Tính theo độ dài chính xác rồi mới làm tròn đến hàng phần trăm:</p>
      \[\begin{aligned}
      \sin P&=\frac{\sqrt{11}}5\approx0{,}66,\\
      \cos P&=\frac{\sqrt{14}}5\approx0{,}75,\\
      \tan P&=\frac{\sqrt{11}}{\sqrt{14}}\approx0{,}89,\\
      \cot P&=\frac{\sqrt{14}}{\sqrt{11}}\approx1{,}13.
      \end{aligned}\]
      <p>Kiểm tra: \(\sin^2P+\cos^2P=(11+14)/25=1\) và \(\tan P\cdot\cot P=1\) khi dùng các giá trị chưa làm tròn.</p>
    </section>

    <section>
      <h3>Câu 6 · Đọc đỉnh góc và nhận ra cung chung</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 230 211" role="img" aria-label="Đường tròn tâm O có các dây AB, AD, CB và CD. Hai bán kính OB và OD chắn cung nhỏ BD tô đậm.">
          <circle cx="114" cy="104" r="74" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M126.85 176.876 57.313 56.434 188 104 145.274 36.933 126.85 176.876" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M126.85 176.876 114 104H188 M188 104 A74 74 0 0 1 126.85 176.876" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <g fill="#183541" font-size="14"><text x="43" y="53">A</text><text x="123" y="197">B</text><text x="149" y="29">C</text><text x="195" y="106">D</text><text x="99" y="100">O</text></g>
          <g fill="#183541"><circle cx="57.313" cy="56.434" r="2.3"/><circle cx="126.85" cy="176.876" r="2.3"/><circle cx="145.274" cy="36.933" r="2.3"/><circle cx="188" cy="104" r="2.3"/><circle cx="114" cy="104" r="2.3"/></g>
        </svg>
        <figcaption>Góc BAD và góc BCD cùng chắn cung nhỏ BD tô đậm. Góc BOD có đỉnh ở tâm.</figcaption>
      </figure>
      <p><strong>a)</strong> Góc ở tâm là <strong>\(\angle BOD\)</strong>. Góc nội tiếp có đỉnh trên đường tròn và hai cạnh chứa hai dây cung. Nhìn hai dây tại mỗi đỉnh, ta được <strong>\(\angle BAD,\ \angle ABC,\ \angle BCD,\ \angle ADC\)</strong>. Ví dụ, BO là bán kính chứ không phải dây cung, nên góc ABO không được liệt kê.</p>
      <p><strong>b)</strong> Góc BAD bằng \(40^\circ\) và chắn cung nhỏ BD. Góc ở tâm chắn cùng cung có số đo gấp đôi, nên <strong>\(\angle BOD=80^\circ\)</strong>. Góc BCD cũng là góc nội tiếp chắn cung ấy, nên <strong>\(\angle BCD=40^\circ\)</strong>.</p>
    </section>

    <section>
      <h3>Câu 7 · Dùng tổng và hiệu vận tốc</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai xe xuất phát cùng lúc và đi ngược chiều nhau, nên đến lúc gặp, <em>tổng</em> quãng đường đi được bằng 160 km. Đổi 36 phút thành giờ, không viết 1,36 giờ.</p></div>
      <p>Thời gian mỗi xe đi là \(1+36/60=8/5\) giờ. Gọi x, y lần lượt là vận tốc ô tô và xe khách (km/h), với \(x>y>0\). Tổng quãng đường cho \(\frac85(x+y)=160\), tức \(x+y=100\). Ô tô nhanh hơn 10 km/h nên \(x-y=10\).</p>
      <p>Cộng hai phương trình: \(2x=110\), suy ra \(x=55\). Khi đó \(y=100-55=45\). Vậy <strong>ô tô chạy 55 km/h, xe khách chạy 45 km/h</strong>.</p>
      <p>Kiểm tra: ô tô đi \(55\cdot\frac85=88\) km, xe khách đi \(45\cdot\frac85=72\) km. Tổng là 160 km và hiệu vận tốc đúng bằng 10 km/h.</p>
    </section>

    <section>
      <h3>Câu 8 · Từ tiếp tuyến đến góc vuông, đường tròn và tỉ số</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 260 214" role="img" aria-label="Đường tròn tâm O, đường kính AB. Tiếp tuyến qua C cắt các tiếp tuyến tại A và B ở D, E. Nét đứt biểu diễn đường tròn đường kính OE qua B và C.">
          <circle cx="166" cy="72.537" r="63.901" fill="none" stroke="#526a75" stroke-width="1.2" stroke-dasharray="4 3"/>
          <circle cx="131" cy="126" r="70" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M61 60V126H201V10 M61 80.174 201 19.073" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M61 126 103 61.844 201 126 M131 126 103 61.844" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M61 80.174 131 126 201 19.073" fill="none" stroke="#096f70" stroke-width="1.9"/>
          <path d="M61 118H69V126 M193 126V118H201" fill="none" stroke="#334d5b" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="47" y="143">A</text><text x="205" y="142">B</text><text x="93" y="55">C</text><text x="44" y="84">D</text><text x="205" y="19">E</text><text x="125" y="144">O</text><text x="173" y="78">I</text></g>
          <g fill="#183541"><circle cx="61" cy="126" r="2.3"/><circle cx="201" cy="126" r="2.3"/><circle cx="103" cy="61.844" r="2.3"/><circle cx="61" cy="80.174" r="2.3"/><circle cx="201" cy="19.073" r="2.3"/><circle cx="131" cy="126" r="2.3"/><circle cx="166" cy="72.537" r="2.3"/></g>
        </svg>
        <figcaption>Nét đứt là đường tròn thứ hai, tâm I và đường kính OE. Hai đường tròn có chung B, C.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tại A, B, C, bán kính vuông góc tiếp tuyến. Dùng các góc vuông ấy lần lượt để tìm phân giác, đường tròn đường kính OE và hai tam giác đồng dạng.</p></div>
      <h4>a) Chứng minh \(OD\perp OE\)</h4>
      <p>Hai tam giác vuông OAD và OCD có cạnh huyền chung OD và \(OA=OC\), nên bằng nhau. Vì vậy OD chia đôi góc AOC. Tương tự, hai tam giác vuông OCE và OBE có cạnh huyền chung OE và \(OC=OB\), nên OE chia đôi góc COB.</p>
      <p>Vì A, O, B thẳng hàng và O nằm giữa A, B, hai góc AOC và COB có tổng \(180^\circ\). Hai tia phân giác nằm về hai phía của OC, nên</p>
      \[\angle DOE=\tfrac12\angle AOC+\tfrac12\angle COB=90^\circ.\]
      <p>Do đó <strong>\(OD\perp OE\)</strong>.</p>
      <h4>b) Chỉ ra tâm của đường tròn qua O, C, E, B</h4>
      <p>\(OC\perp CE\) và \(OB\perp BE\), nên hai tam giác OCE, OBE vuông lần lượt tại C, B, với cùng cạnh huyền OE. Gọi I là trung điểm OE. Tính chất trung tuyến ứng với cạnh huyền cho \(IC=IO=IE=IB=OE/2\). Vậy <strong>O, C, E, B cùng nằm trên đường tròn đường kính OE</strong>.</p>
      <h4>c) Biến đẳng thức tích thành tỉ số</h4>
      <p>Cần chứng minh \(OD/AC=OE/CB\). Ta tìm hai tam giác chứa các cặp cạnh đó. Trong tam giác ODC vuông tại C, \(\angle ODC=90^\circ-\angle DOC\). Vì C nằm giữa D và E trên tiếp tuyến, \(\angle ODE=\angle ODC\). Mà \(\angle DOC=\tfrac12\angle AOC\), nên:</p>
      \[\angle ODE=90^\circ-\tfrac12\angle AOC=\tfrac12\angle BOC.\]
      <p>Góc nội tiếp BAC chắn cùng cung BC với góc ở tâm BOC, vì vậy \(\angle BAC=\tfrac12\angle BOC=\angle ODE\). Ngoài ra, \(\angle ACB=90^\circ\) vì AB là đường kính, và \(\angle DOE=90^\circ\) theo ý a.</p>
      <p>Suy ra \(\triangle DOE\sim\triangle ACB\) theo góc – góc, với D ↔ A, O ↔ C, E ↔ B. Do đó \(OD/AC=OE/CB\). Nhân chéo được <strong>\(OD\cdot CB=OE\cdot AC\)</strong>.</p>
      <p><strong>Lưu ý về đề:</strong> C phải khác A và B để dựng được D, E. Điều kiện \(AC&lt;BC\) đã loại B, nhưng nếu \(C=A\) thì hai tiếp tuyến tại C và A trùng nhau. Phần hình học trong bản chấm ghi “Câu 9”, nhưng khớp với Câu 8 của đề.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm điều kiện để \(\sqrt{\frac{-3}{7-2x}}\) có nghĩa.</li>
        <li>Trong một đường tròn, góc nội tiếp chắn cung nhỏ BD bằng \(35^\circ\). Tính số đo cung nhỏ và cung lớn BD.</li>
        <li>Giữ hình Câu 8. Nếu \(AC=6\) cm, \(BC=8\) cm và \(OD=9\) cm, tính OE.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Tử âm nên mẫu phải âm. \(7-2x&lt;0\) cho \(x>\frac72\).</li>
          <li>Cung nhỏ đo \(2\cdot35^\circ=70^\circ\); cung lớn đo \(360^\circ-70^\circ=290^\circ\).</li>
          <li>\(OE=OD\cdot CB/AC=9\cdot8/6=12\) cm.</li>
        </ol>
      </details>
    </section>
  `;
}
