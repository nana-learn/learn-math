// Đề Trưng Vương: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9TrungVuongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Trưng Vương</h2>
    <p>Thử đề trên giấy trước. Khi chữa, đọc phần <strong>Bắt đầu từ đâu?</strong> rồi dừng lại thử viết dòng tiếp theo. Nếu kết quả khác, tìm dòng đầu tiên hai cách làm tách nhau và kiểm tra lý do của phép biến đổi đó.</p>

    <section>
      <h3>Bài I.1 · Thay căn bậc hai số học vào A</h3>
      <p><strong>Bước 1. Kiểm tra điều kiện.</strong> Giá trị \(x=16\) thỏa \(x\ge0\), \(x\ne1,4\).</p>
      <p><strong>Bước 2. Thay vào cả tử và mẫu.</strong> Ta dùng \(\sqrt{16}=4\), không dùng \(-4\) vì dấu căn chỉ căn bậc hai không âm:</p>
      \[A(16)=\frac{4-1}{4-2}=\frac32.\]
    </section>

    <section>
      <h3>Bài I.2 · Nhìn mẫu để chọn nhân tử quy đồng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai mẫu \(\sqrt{x}-1\) và \(\sqrt{x}+1\) nhân lại đúng bằng \(x-1\). Đặt \(t=\sqrt{x}\), tức \(t\ge0,\ t\ne1,2\), để nhìn rõ hai nhân tử.</p></div>
      <p><strong>Bước 1. Bổ sung nhân tử thiếu.</strong> Mẫu chung là \((t-1)(t+1)\). Phân thức thứ hai cần thêm \(t-1\), phân thức cuối cần thêm \(t+1\). Giữ dấu trừ trước cả hai tử:</p>
      \[B=\frac{3t^2+1-2t(t-1)-(t+1)}{(t-1)(t+1)}.\]
      <p><strong>Bước 2. Khai triển tử rồi mới khử.</strong> Tử số là:</p>
      \[3t^2+1-2t^2+2t-t-1=t^2+t=t(t+1).\]
      <p>Vì \(t+1&gt;0\), chia cả tử và mẫu cho \(t+1\) được \(B=t/(t-1)=\sqrt{x}/(\sqrt{x}-1)\). Vẫn giữ điều kiện ban đầu.</p>
      <p><strong>Tự kiểm tra dấu:</strong> Chọn \(x=0\) (được phép). Đề gốc cho \(-1-0+1=0\), đúng bằng kết quả rút gọn tại \(t=0\).</p>
    </section>

    <section>
      <h3>Bài I.3 · Giá trị tuyệt đối hỏi về dấu, không chỉ về số 0</h3>
      <p><strong>Bước 1. Rút gọn P.</strong> Dùng kết quả trên và khử \(t-1\) vì \(t\ne1\):</p>
      \[P=\frac{t-1}{t-2}\cdot\frac{t}{t-1}=\frac{t}{t-2}.\]
      <div class="idea"><p><strong>Đọc lại yêu cầu.</strong> \(|P|-P=0\) nghĩa là \(|P|=P\). Mọi số không âm đều bằng giá trị tuyệt đối của chính nó, không chỉ số 0.</p></div>
      <p><strong>Bước 2. Xét riêng tử bằng 0 và tử dương.</strong></p>
      <ul>
        <li>Nếu \(t=0\), phân thức xác định và bằng 0: nhận.</li>
        <li>Nếu \(t&gt;0\), muốn \(P\ge0\) thì mẫu phải dương. Do đó \(t-2&gt;0\), hay \(t&gt;2\). Không nhân ngay bất phương trình với \(t-2\) khi chưa biết dấu của mẫu.</li>
      </ul>
      <p><strong>Bước 3. Trả về x.</strong> \(t=0\) cho \(x=0\); \(t&gt;2\) cho \(x&gt;4\). Vậy <strong>\(x=0\) hoặc \(x&gt;4\)</strong>. Giá trị \(x=4\) không được lấy vì mẫu bằng 0.</p>
    </section>

    <section>
      <h3>Bài II.1 · Viết điểm từ số câu đúng và số câu bị trừ</h3>
      <p><strong>Bước 1. Đặt ẩn theo câu hỏi.</strong> Gọi \(k\) là số câu đúng, nguyên từ 0 đến 20. Tất cả các câu còn lại đều bị trừ điểm, kể cả câu bỏ trống, nên có \(20-k\) câu bị trừ.</p>
      <p><strong>Bước 2. Dịch “ít nhất 74” thành dấu lớn hơn hoặc bằng.</strong> Điểm bằng điểm cộng trừ điểm phạt. Bỏ ngoặc: dấu trừ trước \(2(20-k)\) làm hạng \(-2k\) đổi thành \(+2k\):</p>
      \[5k-2(20-k)=7k-40\ge74\quad\Rightarrow\quad k\ge\frac{114}{7}.\]
      <p><strong>Bước 3. Tìm số nguyên nhỏ nhất đạt yêu cầu.</strong> \(114/7\) nằm giữa 16 và 17; 16 câu chỉ được 72 điểm, 17 câu được 79 điểm. Đáp số là <strong>17 câu</strong>. Ta lấy số nguyên kế tiếp vì 16 chưa đạt mốc, không phải vì quy tắc làm tròn thông thường.</p>
    </section>

    <section>
      <h3>Bài II.2 · Đặt ẩn là số giờ đi một ki-lô-mét</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với cùng vận tốc, thời gian đi 25 km là 25 lần thời gian đi 1 km. Gọi thời gian đi <em>mỗi</em> ki-lô-mét làm ẩn thì hệ chỉ có phép nhân, không có ẩn ở mẫu.</p></div>
      <p><strong>Bước 1. Đặt ẩn và đổi đơn vị.</strong> Gọi \(u,v&gt;0\) lần lượt là số giờ để đi 1 km xuôi và ngược dòng. Đổi 2 giờ 45 phút thành \(11/4\) giờ và 3 giờ 30 phút thành \(7/2\) giờ. Dùng quãng đường xuôi chỉ với u và quãng đường ngược chỉ với v:</p>
      \[\begin{cases}25u+15v=11/4,\\30u+20v=7/2.\end{cases}\]
      <p><strong>Bước 2. Khử v.</strong> Nhân phương trình đầu với 4, phương trình sau với 3 để cả hai cùng có \(60v\):</p>
      \[\begin{aligned}
      100u+60v&=11,\\
      90u+60v&=10{,}5.
      \end{aligned}\]
      <p>Lấy phương trình trên trừ phương trình dưới được \(10u=0{,}5\), tức \(u=1/20\). Thế lại vào phương trình đầu: \(15v=11/4-25/20=1{,}5\), nên \(v=1/10\).</p>
      <p><strong>Bước 3. Đổi giờ/km thành km/giờ.</strong> Phải lấy nghịch đảo, nên vận tốc xuôi là 20 km/h, ngược là 10 km/h. Gọi \(V\) là vận tốc riêng và \(c\) là tốc độ dòng nước. Có \(V+c=20\), \(V-c=10\). Lấy nửa tổng và nửa hiệu: <strong>\(V=15\) km/h, \(c=5\) km/h</strong>.</p>
      <p><strong>Tự kiểm tra:</strong> Tuyến đầu mất \(25/20+15/10=2{,}75\) giờ; tuyến hai mất \(30/20+20/10=3{,}5\) giờ. Hai giá trị khớp đề.</p>
    </section>

    <section>
      <h3>Bài III · Độ dài cung và vị trí dừng của con lắc</h3>
      ${g9SolutionFigure("pendulum", "O là điểm treo, A và B là hai điểm biên. C là điểm thấp nhất ngay dưới O, nên OC là phương thẳng đứng; D là nơi con lắc dừng.")}
      <h4>1) Đo quãng đường theo cung, không theo dây cung</h4>
      <p>Thanh treo dài 60 cm nên bán kính đường tròn là 60 cm. Góc ở tâm \(30^\circ\) chiếm \(30/360=1/12\) vòng. Lấy đúng phần này của chu vi:</p>
      \[\text{Cung }AB\approx\frac{30}{360}\cdot2\cdot3{,}14\cdot60=31{,}4\;\text{cm}.\]
      <h4>2) Tìm con lắc đang đi về phía nào trước khi tính góc</h4>
      <p><strong>Bước 1. Bỏ các lượt đi-về trọn vẹn.</strong> Một lượt \(A\to B\to A\) dài \(2\cdot31{,}4=62{,}8\) cm. Năm lượt dài 314 cm, sáu lượt dài 376,8 cm. Tổng 339,12 cm nằm giữa hai mốc, nên con lắc vừa quay lại A sau năm lượt và đi thêm \(339{,}12-314=25{,}12\) cm. Đoạn dư nhỏ hơn 31,4 cm nên nó chưa tới B lần tiếp theo.</p>
      <p><strong>Bước 2. Đổi phần cung còn lại thành góc ở tâm.</strong> Cùng bán kính, tỉ số hai độ dài cung bằng tỉ số hai góc ở tâm:</p>
      \[\angle AOD=30^\circ\cdot\frac{25{,}12}{31{,}4}=24^\circ.\]
      <p><strong>Bước 3. Đo từ phương thẳng đứng, không đo từ OA.</strong> Hai vị trí biên đối xứng qua OC, nên \(\angle AOC=15^\circ\). Góc \(24^\circ&gt;15^\circ\) cho biết D đã qua C về phía B. Độ lệch cần tìm là <strong>\(24^\circ-15^\circ=9^\circ\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.1–2 · Từ hai góc vuông đến hai góc cùng chắn cung</h3>
      ${g9SolutionFigure("truong", "MA và MC là tiếp tuyến. E là giao điểm thứ hai của MB với đường tròn, khác B. Dùng đường OM để tìm song song rồi chuyển góc về đường tròn.")}
      <h4>1) Tìm đường tròn qua A, O, C, M</h4>
      <p>Vì bán kính vuông góc với tiếp tuyến, \(OA\perp AM\) và \(OC\perp CM\). Vậy \(\angle OAM\) và \(\angle OCM\) đều bằng \(90^\circ\): hai góc cùng nhìn đoạn OM dưới góc vuông. A và C thuộc đường tròn đường kính OM, và hai đầu O, M cũng thuộc đường tròn đó.</p>
      <h4>2) Chứng minh \(OM\parallel BC\) rồi so hai góc</h4>
      <p><strong>Bước 1. Tìm đường vuông góc chung.</strong> \(MA=MC\) vì là hai tiếp tuyến cùng xuất phát từ M, còn \(OA=OC\) vì là bán kính. Vậy O và M cùng nằm trên trung trực của AC, nên \(OM\perp AC\). Mặt khác \(\angle ACB=90^\circ\) vì AB là đường kính, nên \(BC\perp AC\). Do đó \(OM\parallel BC\).</p>
      <p><strong>Bước 2. Chuyển góc ở M sang góc ở B.</strong> Tia BM đi vào đường tròn vì góc MBO nhọn; M ở ngoài nên giao điểm thứ hai E nằm giữa M và B. Mặt khác OM là trung trực AC, nên OC là ảnh đối xứng của OA qua OM. Góc AOM nhọn, do đó C nằm cùng phía với M đối với AB. Vì thế tia MB ngược hướng với tia BE, còn tia MO ngược hướng với tia BC (do \(OM\parallel BC\)). Đổi hướng <em>cả hai</em> cạnh không làm đổi góc, nên \(\angle BMO=\angle CBE\).</p>
      <p><strong>Bước 3. Nhìn hai góc nội tiếp.</strong> Góc CBE và góc CAE đều có hai cạnh đi qua C và E. Chúng cùng chắn cung CE trên nửa đường tròn phía M (cung không chứa A, B), nên \(\angle CBE=\angle CAE\). Ghép hai đẳng thức được <strong>\(\angle BMO=\angle CAE\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.3 · Chọn hai tam giác vuông để chứng minh \(MB\perp ID\)</h3>
      ${g9SolutionFigure("truongPerpendicular", "OD song song AC nên vuông góc OM. Nối ID; gọi T là giao điểm với MB. Cần làm rõ vì sao hai góc ở I và B của tam giác IBT phụ nhau.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> I là trung điểm OB, nên biết \(IB=R/2\). Muốn biết độ nghiêng của ID, còn cần độ cao BD. Hãy dùng cặp tam giác vuông có cạnh BD và AM.</p></div>
      <p><strong>Bước 1. Tìm BD bằng đồng dạng.</strong> Vì \(OD\parallel AC\) và \(AC\perp OM\), ta có \(OD\perp OM\). Đồng thời \(OB\perp MA\), nên hai góc nhọn \(\angle BOD\) và \(\angle AMO\) bằng nhau (các cạnh tương ứng vuông góc). Hai tam giác \(\triangle OBD\) và \(\triangle MAO\) cũng có góc vuông tại B và A. Đặt \(m=MA\), ta được:</p>
      \[\frac{BD}{OB}=\frac{AO}{MA}=\frac{R}{m}\quad\Rightarrow\quad BD=\frac{R^2}{m}.\]
      <p><strong>Bước 2. So góc ID tạo với phương ngang với một góc trong tam giác MAB.</strong> Vì \(IB=R/2\) và \(AB=2R\):</p>
      \[\tan\angle BID=\frac{BD}{IB}=\frac{2R}{m}=\frac{AB}{MA}=\tan\angle AMB.\]
      <p>Hai góc đều nhọn nên \(\angle BID=\angle AMB\).</p>
      <p><strong>Bước 3. Ghép hai góc tại I và B.</strong> Đường MB cắt đoạn ID tại T vì I và D ở hai phía của MB: I cùng phía với A, còn D ở phía bên kia trên tiếp tuyến tại B. Ta có \(\angle BIT=\angle BID\), \(\angle TBI=\angle MBA\). Trong tam giác MAB vuông tại A, \(\angle AMB+\angle MBA=90^\circ\). Vậy trong tam giác IBT, tổng hai góc ở I và B cũng bằng \(90^\circ\), nên góc tại T vuông. Kết luận <strong>\(MB\perp ID\)</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Tìm cả cận dưới, cận trên và lúc đạt mỗi cận</h3>
      ${g9SolutionFigure("squares", "Khu I ở góc trên trái, khu II ở góc dưới phải. Diện tích dùng bình phương cạnh, còn tiền hoa tính theo chu vi bốn cạnh. Hình không theo tỉ lệ.")}
      <p><strong>Bước 1. Dùng cạnh làm ẩn vì giá tính theo mét.</strong> Gọi \(x,y\) (m) là cạnh hai khu I, II. Diện tích cho \(x^2+y^2=5\), \(x,y\ge1\). Do mỗi bình phương ít nhất bằng 1, bình phương kia không quá 4, nên \(1\le x,y\le2\). Cả hai khu đều vừa trong mảnh vườn vì cạnh mỗi khu không quá 2 m và nằm ở hai góc đối diện.</p>
      <p>Chu vi hai khu lần lượt là \(4x\) và \(4y\). Chi phí là \(30\,000\cdot4x+70\,000\cdot4y=40\,000(3x+7y)\) đồng. Chỉ cần chặn biểu thức \(3x+7y\).</p>
      <h4>Chi phí ít nhất</h4>
      <p><strong>Bước 2. Tách theo tổng \(x+y\).</strong> Ta có \(3x+7y=3(x+y)+4y\). Phần \(4y\) ít nhất là 4; để chặn phần còn lại, dùng cả hai đầu mút 1 và 2. Với \(1\le t\le2\), \((t-1)(t-2)\le0\), tức \(t^2+2\le3t\). Áp dụng cho x và y rồi cộng:</p>
      \[3(x+y)\ge x^2+y^2+4=9.\]
      <p>Do đó \(3(x+y)+4y\ge9+4=13\). <strong>Kiểm tra đạt cận:</strong> \((x,y)=(2,1)\) có diện tích tổng 5 và cho đúng 13. Chi phí nhỏ nhất là \(40\,000\cdot13=520\,000\) đồng.</p>
      <h4>Chi phí nhiều nhất</h4>
      <p><strong>Bước 3. Tìm một cận trên đạt được.</strong> Ta muốn dành cạnh lớn cho khu có giá mỗi mét cao hơn, nên thử cặp \((1,2)\). Nhưng thử một cặp chưa đủ để chứng minh. Dùng tổng hai bình phương khoảng cách đến cặp đó:</p>
      \[0\le(x-1)^2+(y-2)^2=10-2x-4y,\]
      <p>vì \(x^2+y^2=5\). Vậy \(x+2y\le5\). Viết \(3x+7y=3(x+2y)+y\), được cận trên \(3\cdot5+2=17\). <strong>Kiểm tra đạt cận:</strong> \((x,y)=(1,2)\) hợp lệ và cho đúng 17. Chi phí lớn nhất là \(40\,000\cdot17=680\,000\) đồng.</p>
      <div class="memory"><p><strong>Kết luận:</strong> Chi phí thấp nhất <strong>520 000 đồng</strong>, cao nhất <strong>680 000 đồng</strong>. Với bài cực trị, luôn làm hai việc: chứng minh không thể vượt cận, rồi tìm một trường hợp thật sự đạt cận.</p></div>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \(|u|-u=0\). Vì sao \(u=2\) cũng thỏa?</li>
        <li>Vận tốc xuôi dòng 18 km/h, ngược dòng 12 km/h. Tìm vận tốc riêng của thuyền và tốc độ dòng nước.</li>
        <li>Con lắc vẫn có cung AB dài 31,4 cm như Bài III. Nếu bắt đầu ở A và đi được 78,5 cm, con lắc dừng lệch phương thẳng đứng bao nhiêu độ?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Mọi \(u\ge0\) đều thỏa vì \(|u|=u\). Nếu \(u&lt;0\), \(|u|-u=-2u&gt;0\), không thỏa.</li>
          <li>Nửa tổng \((18+12)/2=15\) km/h là vận tốc riêng; nửa hiệu \((18-12)/2=3\) km/h là tốc độ dòng nước.</li>
          <li>Sau một lượt đi-về (62,8 cm) con lắc trở lại A. Đoạn dư 15,7 cm đúng bằng nửa cung AB nên dừng ở C, lệch \(0^\circ\).</li>
        </ol>
      </details>
    </section>
  `;
}
