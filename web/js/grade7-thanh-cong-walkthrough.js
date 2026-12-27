// Đề cuối kỳ I THCS Thành Công, Toán 7. PDF gốc gồm hai trang đề, không kèm hướng dẫn chấm.
function g7ThanhCongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Thành Công</h2>
    <p>Hãy làm đề trước rồi đối chiếu. Đề không dùng máy tính cầm tay, nên lời giải ưu tiên rút gọn phân số, tách thừa số chung và kiểm tra bằng phép tính nhẩm.</p>

    <section>
      <h3>Bài 1 · Tính gọn và giữ đúng dấu</h3>
      <h4>a) Chia phân số trước khi cộng</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chia cho \(-\frac35\) là nhân với \(-\frac53\). Đổi \(0{,}25\) thành \(\frac14\) để nhìn thấy hai số đối nhau.</p></div>
      \[\frac3{20}:\left(-\frac35\right)=\frac3{20}\cdot\left(-\frac53\right)=-\frac14.\]
      <p>Vậy \(-\frac14+0{,}25=-\frac14+\frac14=\boxed{0}\). Kiểm tra thương: \((-\frac14)(-\frac35)=\frac3{20}\).</p>
      <h4>b) Đưa về cùng một thừa số</h4>
      <p>\(\left|-\frac4{25}\right|=\frac4{25}\), \(\left(\frac25\right)^2=\frac4{25}\) và \(\sqrt{\frac14}=\frac12\). Vì hai tích đầu cùng có \(\frac4{25}\), ta đặt thừa số chung:</p>
      \[\begin{aligned}&\frac4{25}\left(\frac{40}{19}-\frac{21}{19}\right)+\frac12\\&=\frac4{25}+\frac12\\&=\frac{8+25}{50}=\frac{33}{50}.\end{aligned}\]
      <p>Hiệu trong ngoặc đúng bằng 1. Kết quả là \(0{,}66\), lớn hơn \(\frac12\) đúng \(0{,}16\).</p>
    </section>

    <section>
      <h3>Bài 2 · Nhìn dạng phương trình để chọn bước đầu</h3>
      <h4>a) Cô lập tích chứa x</h4>
      <p>Từ \(4{,}75-2x=0{,}75\), trừ \(4{,}75\) ở cả hai vế được \(-2x=-4\). Chia cho \(-2\), suy ra <strong>\(x=2\)</strong>. Thử lại: \(4{,}75-2\cdot2=0{,}75\).</p>
      <h4>b) Tích bằng 0 thì xét từng thừa số</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không cần khai triển tích \((2-x)(9x^2-25)\). Cũng không chia cho \(2-x\) vì có thể làm mất nghiệm \(x=2\).</p></div>
      <ul>
        <li>\(2-x=0\) cho \(x=2\).</li>
        <li>\(9x^2-25=0\) cho \(x^2=\frac{25}{9}\), nên \(x=\frac53\) hoặc \(x=-\frac53\).</li>
      </ul>
      <p>Vậy có <strong>ba nghiệm: \(2,\ \frac53,\ -\frac53\)</strong>. Nghiệm 2 làm thừa số đầu bằng 0; hai nghiệm còn lại làm thừa số thứ hai bằng 0.</p>
    </section>

    <section>
      <h3>Bài 3 · Phân biệt quãng đường và thời gian</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn tìm quãng đường thì dùng \(s=vt\). Muốn tìm thời gian thì dùng \(t=s/v\). Với vận tốc tính bằng km/h, giữ thời gian theo giờ cho đến khi tính xong.</p></div>
      <p><strong>a)</strong> Tuyến thường ngày dài khoảng \(12\cdot\frac15=\frac{12}{5}=2{,}4\) km. Kiểm tra: \(\frac15\) giờ là 12 phút, và \(2{,}4:12=\frac15\) giờ.</p>
      <p><strong>b)</strong> Đề ghi đường vòng dài khoảng 3 km, tức 3 km là <em>chiều dài cả tuyến mới</em>. Không cộng thêm 3 km vào 2,4 km. Thời gian đi tuyến mới là:</p>
      \[t=3:12=\frac14\ \text{giờ}=15\ \text{phút}.\]
      <p>Cùng vận tốc mà đi xa hơn thì phải mất nhiều thời gian hơn: 15 phút so với 12 phút.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Ghép từng phần trăm với chú giải</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dò kiểu nét của từng hình quạt với ô trong chú giải. Ý a hỏi nhóm lớn nhất; ý b hỏi nhóm học tập, nên không dùng cùng một tỉ lệ cho cả hai ý.</p></div>
      <p><strong>a)</strong> Phần chấm đen trên nền trắng chiếm <strong>40%</strong>, ứng với <strong>kết nối bạn bè</strong>. Đây là mức lớn nhất, so với 35% phục vụ học tập và 25% giải trí.</p>
      <p><strong>b)</strong> Phục vụ học tập chiếm 35% của 720 học sinh. Có \(720\cdot\frac{35}{100}=\boxed{252}\) học sinh. Có thể tính nhẩm: 30% của 720 là 216, thêm 5% là 36, được 252.</p>
    </section>

    <section>
      <h3>Bài 4.2 · Vẽ biểu đồ đoạn thẳng của chỉ số AQI</h3>
      <p><strong>Bước 1.</strong> Trục ngang ghi các ngày 8 đến 13 tháng 12, cách đều nhau. Trục dọc ghi chỉ số AQI. Có thể chọn các vạch từ 180 đến 280, cách nhau 20 đơn vị, và ghi rõ trục dọc không bắt đầu từ 0.</p>
      <p><strong>Bước 2.</strong> Chấm đúng sáu điểm: \((8;192)\), \((9;188)\), \((10;220)\), \((11;227)\), \((12;267)\), \((13;260)\). Nối các điểm kề nhau theo thứ tự ngày, không sắp xếp theo độ lớn của AQI.</p>
      <figure class="exam-diagram">
        <svg viewBox="0 0 334 208" role="img" aria-label="Biểu đồ AQI Hà Nội khoảng 8 giờ sáng: ngày 8 đến 13 tháng 12 lần lượt là 192, 188, 220, 227, 267 và 260">
          <path d="M43 30H315 M43 56H315 M43 82H315 M43 108H315 M43 134H315" fill="none" stroke="#c8d4d8" stroke-width="1"/>
          <path d="M43 27V160H315 M64 160v5 M111 160v5 M158 160v5 M205 160v5 M252 160v5 M299 160v5" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M64 144.4 111 149.6 158 108 205 98.9 252 46.9 299 56" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <g fill="#096f70"><circle cx="64" cy="144.4" r="3.3"/><circle cx="111" cy="149.6" r="3.3"/><circle cx="158" cy="108" r="3.3"/><circle cx="205" cy="98.9" r="3.3"/><circle cx="252" cy="46.9" r="3.3"/><circle cx="299" cy="56" r="3.3"/></g>
          <g fill="#183541" font-size="12">
            <text x="17" y="18">AQI</text><text x="15" y="34">280</text><text x="15" y="60">260</text><text x="15" y="86">240</text><text x="15" y="112">220</text><text x="15" y="138">200</text><text x="15" y="164">180</text>
            <text x="60" y="180">8</text><text x="107" y="180">9</text><text x="150" y="180">10</text><text x="197" y="180">11</text><text x="244" y="180">12</text><text x="291" y="180">13</text><text x="179" y="199">Ngày tháng 12/2025</text>
            <text x="54" y="137">192</text><text x="102" y="141">188</text><text x="147" y="99">220</text><text x="195" y="90">227</text><text x="242" y="38">267</text><text x="290" y="48">260</text>
          </g>
        </svg>
        <figcaption>Chỉ số AQI Hà Nội khoảng 8 giờ sáng từ 8 đến 13/12/2025, theo bảng trong đề. Trục dọc hiển thị từ 180 đến 280.</figcaption>
      </figure>
      <p><strong>Kiểm tra:</strong> Từ ngày 8 sang ngày 9 đoạn thẳng đi xuống vì \(192&gt;188\). Điểm cao nhất là ngày 12, rồi hạ từ 267 xuống 260 vào ngày 13.</p>
    </section>

    <section>
      <h3>Bài 5.1 · Phân biệt góc trong tam giác và góc ngoài</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 320 124" role="img" aria-label="Hình 1: tam giác ABC vuông tại A và góc C là 30 độ. Hình 2: G, E, F thẳng hàng, góc GED là 140 độ, hai góc tại D và F đều ghi x">
          <path d="M28 96V40L125 96Z M28 86H38V96" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M164 96H292L269 33 194 96 M181 96A13 13 0 0 1 204 87.6" fill="none" stroke="#334d5b" stroke-width="2"/>
          <g fill="#183541" font-size="13">
            <text x="18" y="112">A</text><text x="21" y="34">B</text><text x="128" y="104">C</text><text x="88" y="90" fill="#096f70">30°</text>
            <text x="160" y="112">G</text><text x="188" y="112">E</text><text x="300" y="106">F</text><text x="266" y="27">D</text>
            <text x="174" y="74" fill="#9b451c">140°</text><text x="261" y="54">x</text><text x="280" y="91">x</text>
          </g>
        </svg>
        <figcaption>Hình 1 dùng góc vuông tại A. Ở Hình 2, góc 140° nằm ngoài tam giác DEF và kề bù với góc DEF.</figcaption>
      </figure>
      <p><strong>Hình 1:</strong> Tổng ba góc trong tam giác ABC là \(180^\circ\). Vì A vuông và C bằng \(30^\circ\), nên \(\angle B=180^\circ-90^\circ-30^\circ=\boxed{60^\circ}\).</p>
      <p><strong>Hình 2:</strong> EG và EF là hai tia đối nhau nên \(\angle DEF=180^\circ-140^\circ=40^\circ\). Hai góc ở D và F đều bằng x, do đó \(2x+40^\circ=180^\circ\) và <strong>\(x=70^\circ\)</strong>. Kiểm tra: góc ngoài \(140^\circ\) bằng tổng hai góc trong không kề, tức \(70^\circ+70^\circ\).</p>
    </section>

    <section>
      <h3>Bài 5.2(a–b) · Dùng kết quả tam giác nhỏ cho tam giác phía ngoài</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 292 221" role="img" aria-label="ABC vuông tại A; D nằm trên AC, E nằm trên BC. Tia ED qua D gặp tia BA kéo dài ở Q. M là trung điểm QC, và đoạn nét đứt DM là phần cần chứng minh cùng phương BD">
          <path d="M100 22V193.4L244 115 100 22 M100 115H244 M178.1 72.5 100 193.4" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M100 22 150.65 115" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <path d="M150.65 115 172 154.2" fill="none" stroke="#9b451c" stroke-width="2" stroke-dasharray="4 4"/>
          <path d="M100 105H110V115 M170.5 67.6 165.6 75.2 173.2 80.1" fill="none" stroke="#334d5b" stroke-width="1.4"/>
          <g fill="#183541" font-size="14">
            <text x="83" y="117">A</text><text x="89" y="18">B</text><text x="251" y="120">C</text><text x="144" y="106">D</text>
            <text x="183" y="68">E</text><text x="87" y="207">Q</text><text x="175" y="171">M</text>
          </g>
          <g fill="#183541"><circle cx="100" cy="22" r="2.5"/><circle cx="100" cy="115" r="2.5"/><circle cx="244" cy="115" r="2.5"/><circle cx="178.1" cy="72.5" r="2.5"/><circle cx="150.65" cy="115" r="2.5"/><circle cx="100" cy="193.4" r="2.5"/><circle cx="172" cy="154.2" r="2.5"/></g>
        </svg>
        <figcaption>Vẽ ABC, D và E trước; thêm Q ở ý b, M ở ý c. Nét đứt DM chỉ vị trí sau khi đã chứng minh B, D, M thẳng hàng.</figcaption>
      </figure>
      <h4>a) Hai tam giác vuông cùng dùng cạnh huyền BD</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Góc vuông ở A và E. Hãy tìm cạnh đối diện hai góc vuông: đó là cạnh chung BD. Góc nhọn bằng nhau đến từ tia phân giác tại B.</p></div>
      <p>Hai tam giác ABD và EBD vuông tại A và E. Do BD là tia phân giác còn E nằm trên BC, \(\angle ABD=\angle EBD\). Chúng có cùng cạnh huyền BD nên <strong>\(\triangle ABD=\triangle EBD\)</strong> theo cạnh huyền – góc nhọn. Suy ra \(AD=ED\) và \(AB=EB\).</p>
      <h4>b) Ghép cạnh đã biết với hai góc kề cạnh</h4>
      <p><strong>Xác định thứ tự các điểm.</strong> Đường ED đi qua tam giác từ cạnh BC tại E đến cạnh AC tại D; kéo dài qua mỗi điểm thì ra ngoài tam giác qua cạnh tương ứng. Vì vậy đường này không cắt đoạn BA. Q thuộc tia BA nên nằm sau A. Q và E khác phía với AC, do đó D nằm giữa E và Q.</p>
      <p>Xét hai tam giác ADQ và EDC: \(\angle DAQ=\angle DEC=90^\circ\). Tại D, DA đối với DC, DQ đối với DE, nên \(\angle ADQ=\angle EDC\) (đối đỉnh). Hai cạnh \(AD=ED\) nằm xen giữa hai góc đã xét. Theo góc – cạnh – góc, \(\triangle ADQ=\triangle EDC\).</p>
      <p>Suy ra <strong>\(DQ=DC\)</strong>; đồng thời \(AQ=EC\), sẽ dùng ở ý c.</p>
    </section>

    <section>
      <h3>Bài 5.2(c) · Hai điểm cách đều Q và C cùng nằm trên đường trung trực</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> M là trung điểm QC. Để chứng minh B, D, M thẳng hàng, hãy tìm một đường thẳng đi qua M mà cả B và D đều thuộc.</p></div>
      <p>Vì A nằm giữa B và Q, còn E nằm giữa B và C, ta có \(BQ=BA+AQ=BE+EC=BC\). Vậy B cách đều Q và C. Theo ý b, \(DQ=DC\), nên D cũng cách đều Q và C.</p>
      <p>B và D cùng thuộc đường trung trực của QC. Trung điểm M cũng thuộc đường trung trực đó; vì thế <strong>B, D, M thẳng hàng</strong>. Không cần đo trên hình hay giả sử trước BD cắt QC tại M.</p>
    </section>

    <section>
      <h3>Bài 6 · Rút thừa số chính phương rồi thử từ số mũ nhỏ nhất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ba số hạng cùng chia hết cho \(2^6=8^2\) vì \(n&gt;6\). Đưa \(8^2\) ra ngoài để chỉ phải xét các số nhỏ.</p></div>
      \[\begin{aligned}&2^6+2^9+2^n\\&=2^6\left(1+2^3+2^{n-6}\right)\\&=8^2\left(9+2^{n-6}\right).\end{aligned}\]
      <p>Tích này là số chính phương khi và chỉ khi phần trong ngoặc là số chính phương. Thật vậy, nếu tích bằng \(m^2\), thì \(2^6\) chia hết vào \(m^2\) nên m phải chứa ít nhất ba thừa số 2 (khi bình phương, số thừa số 2 tăng gấp đôi). Khi đó \(m/8\) nguyên và phần trong ngoặc bằng \((m/8)^2\). Chiều ngược lại đúng vì tích hai số chính phương là số chính phương.</p>
      <ul>
        <li>\(n=7\): được 11, nằm giữa \(3^2=9\) và \(4^2=16\).</li>
        <li>\(n=8\): được 13, cũng nằm giữa 9 và 16.</li>
        <li>\(n=9\): được 17, nằm giữa 16 và \(5^2=25\).</li>
        <li>\(n=10\): được 25, đúng bằng \(5^2\).</li>
      </ul>
      <p>Vậy <strong>\(n=10\) là số nhỏ nhất</strong>. Thử lại: \(2^6+2^9+2^{10}=64+512+1024=1600=40^2\). Ba số tự nhiên từ 7 đến 9 đều đã bị loại.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \((3-x)(4x^2-9)=0\).</li>
        <li>Theo bảng AQI trong đề, giữa hai ngày liên tiếp nào chỉ số tăng nhiều nhất? Tăng bao nhiêu?</li>
        <li>Tìm số tự nhiên \(n&gt;4\) nhỏ nhất sao cho \(2^4+2^7+2^n\) là số chính phương.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(3-x=0\) hoặc \(x^2=\frac94\), nên \(x=3\) hoặc \(x=\pm\frac32\).</li>
          <li>Các mức thay đổi liên tiếp là \(-4,+32,+7,+40,-7\). Tăng nhiều nhất từ ngày 11 sang ngày 12, tăng 40 đơn vị AQI.</li>
          <li>Tách \(2^4(9+2^{n-4})\). Thử n từ 5 trở đi, phần trong ngoặc lần lượt là 11, 13, 17, 25. Số chính phương đầu tiên là 25 khi \(n=8\); tích khi đó bằng \((4\cdot5)^2=400\).</li>
        </ol>
      </details>
    </section>
  `;
}
