// THCS Long Toàn (phường Bà Rịa, TP. Hồ Chí Minh) · Cuối kỳ I Toán 9 · 2025–2026.
function g9LongToanWalkthrough() {
  return String.raw`
    <h2>Lời giải tham khảo từng bước · THCS Long Toàn</h2>
    <p>PDF gốc gồm ma trận, bản đặc tả và hai trang đề; không kèm hướng dẫn chấm. Em hãy làm đề trước rồi dùng lời giải tham khảo này để đối chiếu cách chọn phương pháp và kiểm tra kết quả.</p>

    <section>
      <h3>Phần I · Câu 1–6: Nhận dạng, thế nghiệm và kiểm tra bằng lũy thừa</h3>
      <ol>
        <li><strong>D.</strong> Trong \(ax+by=c\), a và b không được đồng thời bằng 0. Ở D, cả hai hệ số đều là 0. B và C mỗi phương trình chỉ có <em>một</em> hệ số bằng 0 nên vẫn đúng dạng.</li>
        <li><strong>C.</strong> Thế \((x;y)=(1;2)\) được \(4\cdot1-2=2\) và \(1+3\cdot2=7\). Cặp số thỏa mãn <em>cả hai</em> phương trình.</li>
        <li><strong>C.</strong> \(x^2\ge0\) dùng dấu so sánh và đúng với mọi x thực. Ba lựa chọn còn lại dùng dấu bằng.</li>
        <li><strong>B.</strong> \(3x\le0\) là bất phương trình bậc nhất một ẩn vì hệ số của x khác 0. A có hệ số x bằng 0, C có hai ẩn, D chứa \(x^2\).</li>
        <li><strong>D.</strong> \(3^2=(-3)^2=9\), nên 9 có hai căn bậc hai là 3 và \(-3\). Kí hiệu \(\sqrt9\) chỉ căn bậc hai số học, bằng 3.</li>
        <li><strong>A.</strong> \(x=\sqrt[3]{a}\) khi và chỉ khi \(x^3=a\). Ví dụ, căn bậc ba của \(-8\) là \(-2\) vì \((-2)^3=-8\).</li>
      </ol>
    </section>

    <section>
      <h3>Phần I · Câu 7–12: Góc phụ nhau, tỉ số lượng giác và đường tròn</h3>
      <ol start="7">
        <li><strong>B.</strong> \(37^\circ+53^\circ=90^\circ\). Hai góc phụ nhau có côsin góc này bằng sin góc kia: \(\cos37^\circ=\sin53^\circ\).</li>
        <li><strong>A.</strong> Cạnh dài 5 là cạnh huyền, còn cạnh góc vuông kề góc \(\alpha\) dài 3. Do đó \(\cos\alpha=3/5\), không phải \(4/5\) (tỉ số dùng cạnh đối).</li>
        <li><strong>A.</strong> \(\tan\alpha\) bằng cạnh đối chia cạnh kề. Cả hai đều là cạnh góc vuông.</li>
        <li><strong>D.</strong> \(\cot\alpha\) bằng cạnh kề chia cạnh đối, là nghịch đảo của \(\tan\alpha\).</li>
        <li><strong>D.</strong> Mọi đường thẳng qua tâm đều là một trục đối xứng, nên đường tròn có vô số trục đối xứng.</li>
        <li><strong>B là khẳng định sai.</strong> Góc ở tâm có đỉnh <em>trùng với tâm</em>, không phải nằm trên đường tròn. Số đo góc ở tâm bằng số đo cung nó chắn; nửa đường tròn có số đo \(180^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Phần II · Câu 13: Tính gần đúng hoặc rút gọn chính xác</h3>
      <h4>a) Chỉ làm tròn sau khi tính cả biểu thức</h4>
      <p>Nhập \(\sqrt6+\sqrt{13}\) để được \(6{,}055041\ldots\), làm tròn thành <strong>6,055</strong>. Với phân thức, nhập cả tổng hai căn bậc ba trong ngoặc rồi chia cho 2:</p>
      \[\frac{\sqrt[3]{17}+\sqrt[3]{20}}2=2{,}642849\ldots\approx\boxed{2{,}643}.\]
      <p>Kiểm tra: trung bình hai căn bậc ba phải nằm giữa \(\sqrt[3]{17}\) và \(\sqrt[3]{20}\).</p>
      <h4>b) Tách tích trong căn và xét dấu trước khi bỏ căn</h4>
      <p>Ở biểu thức đầu, dấu chấm giữa 25 và \(1{,}21\) là dấu nhân; cả tích nằm dưới căn. Vì cả hai thừa số không âm:</p>
      \[\sqrt{25\cdot1{,}21}=5\cdot1{,}1=\boxed{5{,}5}.\]
      <p>Ở biểu thức sau, \(\sqrt{(2-\sqrt3)^2}=|2-\sqrt3|\). Vì \(2>\sqrt3\), giá trị tuyệt đối bằng \(2-\sqrt3\). Cộng thêm \(2\sqrt3\) ngoài căn, kết quả là <strong>\(2+\sqrt3\)</strong>.</p>
    </section>

    <section>
      <h3>Phần II · Câu 14: Giải bất phương trình, phương trình và hệ</h3>
      <h4>a) Giải bất phương trình</h4>
      <p>Cộng 12 vào hai vế được \(4x>12\). Chia cho 4 dương, giữ chiều: <strong>\(x>3\)</strong>. Tại \(x=3\) vế trái bằng 0, nên không lấy điểm biên.</p>
      <h4>b) Ghi điều kiện rồi khử mẫu</h4>
      <p>Điều kiện là \(x\ne1\). Nhân hai vế với \(x-1\), kể cả số 2 ở vế phải:</p>
      \[3x-2=2(x-1)-x=x-2.\]
      <p>Suy ra \(2x=0\), tức <strong>\(x=0\)</strong>. Giá trị này thỏa điều kiện; thế trở lại, hai vế bằng 2.</p>
      <h4>c) Lập hệ từ chu vi và hiệu hai diện tích</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nửa chu vi cho tổng hai kích thước. Diện tích mới có vẻ chứa tích hai ẩn, nhưng khi trừ diện tích cũ thì tích đó triệt tiêu.</p></div>
      <p>Gọi x và y lần lượt là chiều dài và chiều rộng ban đầu (m), với \(x\ge y>1\). Từ chu vi, \(x+y=25\). Do diện tích không đổi:</p>
      \[(x+5)(y-1)=xy.\]
      <p>Khai triển rồi trừ \(xy\) được \(-x+5y-5=0\), hay \(x=5y-5\). Thế vào \(x+y=25\), ta có \(6y=30\). Vậy <strong>chiều dài 20 m, chiều rộng 5 m</strong>. Kiểm tra: \(2(20+5)=50\) m và \(20\cdot5=25\cdot4=100\) m².</p>
    </section>

    <section>
      <h3>Phần II · Câu 15: Vị trí hai đường tròn, hình quạt và số đo góc</h3>
      <p><strong>a)</strong> So sánh khoảng cách hai tâm với tổng bán kính: \(OO'=9=5+4=R+R'\). Hai đường tròn <strong>tiếp xúc ngoài</strong> tại một điểm nằm giữa hai tâm. Tiếp xúc trong sẽ cho khoảng cách bằng hiệu hai bán kính, không phải tổng.</p>
      <p><strong>b)</strong> \(36^\circ\) là một phần mười vòng tròn. Diện tích quạt là \(\frac1{10}\pi\cdot12^2=14{,}4\pi\) cm², làm tròn thành <strong>45,24 cm²</strong>.</p>
      <h4>c) Nhận đúng cung chứa m</h4>
      <figure class="exam-diagram">
        <svg viewBox="0 0 211 161" role="img" aria-label="Đường tròn tâm O, B ở phía trên bên phải, C ở phía dưới bên phải, m nằm trên cung nhỏ BC. Góc ở tâm BOC bằng 110 độ. Góc nội tiếp BAC chắn cung BmC.">
          <circle cx="115" cy="80" r="56" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M115 80 147.12 34.128 A56 56 0 0 1 147.12 125.872Z" fill="#d5eee5" stroke="#096f70" stroke-width="1.7"/>
          <path d="M147.12 34.128 59 80 147.12 125.872" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M124.18 66.894 A16 16 0 0 1 124.18 93.106" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="45" y="85">A</text><text x="148" y="28">B</text><text x="149" y="140">C</text><text x="100" y="85">O</text><text x="177" y="85">m</text><text x="133" y="85">110°</text></g>
        </svg>
        <figcaption>Cung cần đo đi từ B qua m tới C; góc BAC chắn chính cung đó.</figcaption>
      </figure>
      <p>Cung nhỏ BmC có số đo bằng góc ở tâm BOC, tức <strong>\(110^\circ\)</strong>. Góc nội tiếp BAC bằng nửa số đo cung bị chắn, nên <strong>\(\angle BAC=55^\circ\)</strong>. Không dùng cung lớn \(250^\circ\), vì cung lớn chứa đỉnh A.</p>
    </section>

    <section>
      <h3>Phần II · Câu 16: Dùng đối xứng để có tiếp tuyến thứ hai</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 253 186" role="img" aria-label="Đường tròn tâm O có đường kính AB. OI vuông góc dây AC tại trung điểm I. Tiếp tuyến tại C gặp đường thẳng OI ở K. Nối K với A.">
          <circle cx="139" cy="104" r="70" fill="none" stroke="#526a75" stroke-width="1.4"/>
          <path d="M69 104H209L151.155 35.063Z M139 104 151.155 35.063" fill="none" stroke="#334d5b" stroke-width="1.55"/>
          <path d="M69 104V20.577L151.155 35.063 M69 20.577 139 104" fill="none" stroke="#096f70" stroke-width="1.85"/>
          <path d="M69 96H77V104" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="54" y="116">A</text><text x="215" y="109">B</text><text x="153" y="30">C</text><text x="57" y="21">K</text><text x="101" y="62">I</text><text x="135" y="122">O</text></g>
          <g fill="#183541"><circle cx="110.078" cy="69.532" r="2.3"/><circle cx="139" cy="104" r="2.3"/></g>
        </svg>
        <figcaption>Đường thẳng OI là trục đối xứng đổi A thành C và giữ nguyên K.</figcaption>
      </figure>
      <p><strong>a)</strong> Góc ACB là góc nội tiếp chắn đường kính AB, tức chắn nửa đường tròn \(180^\circ\). Vì vậy <strong>\(\angle ACB=90^\circ\)</strong>.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Để chứng minh KA tiếp xúc tại A, cần chỉ ra \(KA\perp OA\). Đã có góc vuông ở C, hãy tìm cách chuyển nó sang A.</p></div>
      <p><strong>b)</strong> Đường thẳng qua tâm vuông góc với dây AC thì đi qua trung điểm I của dây. Vậy OI là đường trung trực của AC. Do K nằm trên OI, \(KA=KC\). Hai tam giác OAK và OCK có \(OA=OC\), \(KA=KC\) và OK chung, nên bằng nhau theo cạnh – cạnh – cạnh.</p>
      <p>Vì KC là tiếp tuyến tại C nên \(\angle OCK=90^\circ\). Hai tam giác bằng nhau cho \(\angle OAK=90^\circ\). Do A nằm trên đường tròn, <strong>KA là tiếp tuyến tại A</strong>.</p>
    </section>

    <section>
      <h3>Phần II · Câu 17: Dùng hai tia tiếp tuyến để tìm hai mép vùng tối</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 287 233" role="img" aria-label="A là đèn, B là chân cột. Bánh xe tâm O tiếp xúc mặt đất giữa D và C, bán kính 2 mét. H trên cột cùng độ cao với O, OH là 3 mét. Tia từ A qua T chạm đất tại C, tia từ A qua S chạm đất tại D.">
          <path d="M250 30 114.352 201H226.048Z" fill="#d5eee5"/>
          <path d="M92 201H266 M250 30V201 M240 201V191H250" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <circle cx="193" cy="163" r="38" fill="#fff" stroke="#526a75" stroke-width="1.4"/>
          <path d="M250 30 114.352 201 M250 30 226.048 201" fill="none" stroke="#096f70" stroke-width="1.7"/>
          <path d="M250 30 193 163H250 M193 163V201 M193 163 230.633 168.271" fill="none" stroke="#526a75" stroke-width="1.1" stroke-dasharray="4 3"/>
          <path d="M114.352 201H226.048" stroke="#096f70" stroke-width="3"/>
          <g fill="#183541" font-size="14"><text x="248" y="23">A</text><text x="249" y="219">B</text><text x="221" y="219">C</text><text x="107" y="219">D</text><text x="255" y="168">H</text><text x="179" y="158">O</text><text x="149" y="139">S</text><text x="222" y="157">T</text><text x="252" y="100">9 m</text><text x="205" y="182">3 m</text></g>
          <g fill="#183541"><circle cx="193" cy="163" r="2.2"/><circle cx="163.229" cy="139.384" r="2.2"/><circle cx="230.633" cy="168.271" r="2.2"/></g>
        </svg>
        <figcaption>Hai tia vừa chạm bánh xe tại S và T là biên của bóng. Trên mặt đất, lấy khoảng cách BD trừ BC.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nối đèn A với tâm O. Đường AO nằm giữa hai tia tiếp tuyến. Tìm góc của AO với cột rồi trừ hoặc cộng góc lệch của mỗi tia biên.</p></div>
      <ol>
        <li><strong>Tìm hướng AO.</strong> Gọi H là điểm trên cột ngang với O. Ta có \(BH=2\) m (cao bằng bán kính), \(AH=9-2=7\) m và \(OH=3\) m. Trong tam giác vuông AHO, đặt \(\beta=\angle BAO\). Khi đó \(\tan\beta=3/7\) và \(AO=\sqrt{7^2+3^2}=\sqrt{58}\) m.</li>
        <li><strong>Tìm góc lệch của hai tia biên.</strong> Gọi T và S là các tiếp điểm trên AC và AD. Vì \(OT\perp AT\) và \(OS\perp AS\), hai tam giác AOT, AOS vuông có chung cạnh huyền AO và \(OT=OS=2\) m. Hai góc lệch khỏi AO cùng bằng \(\delta\), với \(\sin\delta=2/\sqrt{58}\). Tính được \(\beta\approx23{,}199^\circ\), \(\delta\approx15{,}225^\circ\), nên cả C và D nằm cùng phía với bánh xe so với cột.</li>
        <li><strong>Đổi góc ra khoảng cách trên đất.</strong> Trong hai tam giác ABC và ABD vuông tại B, cạnh kề các góc tại A là \(AB=9\) m. Dùng tang với góc \(\beta-\delta\) cho C và \(\beta+\delta\) cho D.</li>
      </ol>
      \[BC=9\tan(\beta-\delta)\approx1{,}2606\ \text{m}.\]
      \[BD=9\tan(\beta+\delta)\approx7{,}1394\ \text{m}.\]
      <p>Giữ các góc chưa làm tròn khi bấm máy. Vì C nằm giữa B và D, \(CD=BD-BC\approx5{,}8788\) m, làm tròn được <strong>5,88 m</strong>. Kiểm tra: chân bánh xe cách B 3 m, nằm giữa hai mép vì \(1{,}2606\lt3\lt7{,}1394\).</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(\sqrt{(1-\sqrt5)^2}+1\).</li>
        <li>Giải \((2x-1)/(x-2)=3/(x-2)\). Nghiệm thu được sau khi khử mẫu có nhận không?</li>
        <li>Một góc nội tiếp chắn cung nhỏ \(84^\circ\). Tính số đo góc nội tiếp đó và góc ở tâm chắn cùng cung.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(1-\sqrt5\lt0\), nên căn bằng \(\sqrt5-1\). Cộng 1 được \(\sqrt5\).</li>
          <li>Điều kiện \(x\ne2\). Sau khi khử mẫu được \(2x-1=3\) nên \(x=2\), phải loại. Phương trình vô nghiệm.</li>
          <li>Góc nội tiếp bằng \(42^\circ\), góc ở tâm bằng \(84^\circ\).</li>
        </ol>
      </details>
    </section>
  `;
}
