// Đề cuối kỳ I THCS Nguyễn Du (Hoàn Kiếm). Lời giải đặt sau đề gốc.
function g9NguyenDuWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Nguyễn Du</h2>
    <p>Làm đề trước khi xem lời giải. Đọc <strong>Bắt đầu từ đâu?</strong> rồi thử tự viết bước tiếp theo. Khi kiểm tra, hãy xem lại điều kiện của nghiệm, đại lượng đề hỏi và lý do chọn hình phụ.</p>

    <section>
      <h3>Bài 1.a · Thay giá trị của căn trước khi tính</h3>
      <p>\(x=25\) thỏa \(x\ge0\), \(x\ne4\). Vì \(\sqrt{25}=5\), ta có:</p>
      \[A(25)=\frac{5}{5-2}=\frac53.\]
    </section>

    <section>
      <h3>Bài 1.b · Đổi dấu 4 − x rồi mới quy đồng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\), với \(t\ge0\) và \(t\ne2\). Ta có \(4-x=-(t-2)(t+2)\); dấu trừ trước phân thức thứ ba sẽ đổi thành dấu cộng.</p></div>
      <p><strong>Bước 1. Quy đồng theo \((t-2)(t+2)\).</strong></p>
      \[B=\frac{(t-2)+t(t+2)+(t+6)}{(t-2)(t+2)}.\]
      <p><strong>Bước 2. Rút gọn tử và tìm nhân tử chung.</strong> Tử số bằng \(t^2+4t+4=(t+2)^2\). Vì \(t+2\ge2\), ta khử được một nhân tử \(t+2\):</p>
      \[B=\frac{t+2}{t-2}=\frac{\sqrt{x}+2}{\sqrt{x}-2}.\]
      <p><strong>Tự kiểm tra:</strong> Tại \(x=0\), đề gốc cho \(1/2-6/4=-1\); dạng rút gọn cũng cho \(2/(-2)=-1\).</p>
    </section>

    <section>
      <h3>Bài 1.c · Khoanh vùng giá trị nguyên của M, không khoanh vùng x nguyên</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề hỏi <em>x thực</em> để M là số nguyên. Trước hết rút gọn M rồi tìm xem M có thể là những số nguyên nào.</p></div>
      <p>Vì \(t\ne2\) và \(t+2&gt;0\), nên \(B\ne0\). Do đó:</p>
      \[M=\frac{5}{t-2}:\frac{t+2}{t-2}=\frac{5}{t+2}.\]
      <p>Vì \(t\ge0\), ta có \(0&lt;M\le5/2\). Chỉ còn hai số nguyên 1 và 2:</p>
      <ul>
        <li>\(M=1\) thì \(t+2=5\), nên \(t=3\) và \(x=9\).</li>
        <li>\(M=2\) thì \(t+2=5/2\), nên \(t=1/2\) và \(x=1/4\).</li>
      </ul>
      <p>Cả hai giá trị đều thỏa điều kiện gốc. Vậy <strong>\(x\in\{1/4,9\}\)</strong>. Không loại \(1/4\): số cần nguyên là M.</p>
    </section>

    <section>
      <h3>Bài 2.1a · Đưa các căn về cùng một căn thức</h3>
      <p>Phân tích số dưới căn: \(8=4\cdot2\), \(18=9\cdot2\), \(50=25\cdot2\). Khi đó:</p>
      \[(\sqrt8-2\sqrt{18}+3\sqrt{50})\sqrt2
        =(2\sqrt2-6\sqrt2+15\sqrt2)\sqrt2=11\cdot2=22.\]
      <p>Gom hệ số trong ngoặc trước, rồi nhân với \(\sqrt2\) ở ngoài.</p>
    </section>

    <section>
      <h3>Bài 2.1b · Dùng nhân tử chung, liên hợp và giá trị tuyệt đối</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tách thành ba hạng tử: phân thức đầu đã có thể khử nhân tử; phân thức thứ hai cần liên hợp; căn cuối là căn của một bình phương.</p></div>
      <p><strong>Bước 1. Rút gọn từng phần.</strong> \(5\sqrt3-5=5(\sqrt3-1)\), nên phân thức đầu bằng 5. Với phân thức thứ hai, nhân cả tử và mẫu với \(\sqrt2+3\):</p>
      \[-\frac{2}{\sqrt2-3}=-\frac{2(\sqrt2+3)}{2-9}=\frac{2(\sqrt2+3)}7.\]
      <p>Căn cuối bằng \(|1-\sqrt2|=\sqrt2-1\), vì \(\sqrt2&gt;1\).</p>
      <p><strong>Bước 2. Gom hạng tử thường và hạng tử chứa căn.</strong></p>
      \[5+\frac{2(\sqrt2+3)}7+\sqrt2-1=\frac{34+9\sqrt2}{7}.\]
      <p><strong>Tự kiểm tra dấu:</strong> Mẫu \(\sqrt2-3\) âm, nên hạng tử có dấu trừ ở trước phân thức phải cho giá trị dương.</p>
    </section>

    <section>
      <h3>Bài 2.2 · Tách hai trường hợp của giá trị tuyệt đối</h3>
      <p>Vế trái bằng \(\sqrt{(x-3)^2}=|x-3|\). Vế phải phải không âm, nên \(2x-1\ge0\), tức \(x\ge1/2\).</p>
      <ul>
        <li>Nếu \(x\ge3\), phương trình thành \(x-3=2x-1\), cho \(x=-2\). Loại vì không thuộc trường hợp này.</li>
        <li>Nếu \(1/2\le x&lt;3\), phương trình thành \(3-x=2x-1\), nên \(3x=4\) và \(x=4/3\). Giá trị này thỏa điều kiện.</li>
      </ul>
      <p>Vậy phương trình có nghiệm <strong>\(x=4/3\)</strong>. Thử lại: \(|4/3-3|=5/3=2\cdot(4/3)-1\).</p>
    </section>

    <section>
      <h3>Bài 3 · Ba cách đi nhưng cùng một quãng đường</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Gọi v là vận tốc dự định (km/h), t là thời gian dự định (giờ). Dù đến sớm hay muộn, xe vẫn đi cùng quãng đường \(vt\). Mỗi tình huống tạo một phương trình.</p></div>
      <p>Để các vận tốc và thời gian đều dương, cần \(v&gt;10\) và \(t&gt;1\). Đổi 1 giờ 30 phút thành 1,5 giờ. Khi đi chậm: \((v-10)(t+1{,}5)=vt\). Khi đi nhanh: \((v+10)(t-1)=vt\).</p>
      <p><strong>Bước 1. Khai triển để khử vt ở hai vế mỗi phương trình.</strong></p>
      \[\begin{cases}1{,}5v-10t=15,\\-v+10t=10.\end{cases}\]
      <p><strong>Bước 2. Cộng hai phương trình.</strong> Các hạng tử chứa t triệt tiêu, cho \(0{,}5v=25\), nên \(v=50\). Thế vào dòng thứ hai được \(10t=60\), tức \(t=6\). Vậy \(AB=50\cdot6=\mathbf{300}\) <strong>km</strong>.</p>
      <p><strong>Thử hai tình huống:</strong> \(300/40=7{,}5\) giờ, muộn 1,5 giờ; \(300/60=5\) giờ, sớm 1 giờ. Cả hai đúng như đề.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Phân biệt cả hình quạt với phần giấy ở hai mặt</h3>
      ${g9SolutionFigure('nguyenDuFan', 'Góc AOB bằng 150°. OA = OB = 25 cm, còn OU = OV = 10 cm. Giấy của mỗi mặt nằm giữa hai cung AB và UV.')}
      <h4>a) Diện tích của cả hình quạt</h4>
      <p>Góc ở tâm chiếm \(150/360=5/12\) vòng tròn. Vì thế diện tích cả hình quạt là:</p>
      \[S=\frac5{12}\cdot3{,}14\cdot25^2\approx817{,}708\ \text{cm}^2.\]
      <p>Làm tròn đến hàng đơn vị được <strong>818 cm²</strong>.</p>
      <h4>b) Trừ phần nan trống trước, rồi nhân hai</h4>
      <p>Mỗi mặt có cùng góc 150°. Phần không dán là hình quạt bán kính 10 cm, nên phần dán một mặt có diện tích bằng hiệu hai hình quạt. Đề yêu cầu dán cả hai mặt và bỏ qua mép dán:</p>
      \[S_{\text{giấy}}=2\cdot\frac5{12}\cdot3{,}14(25^2-10^2)=1373{,}75\ \text{cm}^2.\]
      <p>Cần <strong>1 374 cm²</strong> giấy sau khi làm tròn. Giữ số chưa làm tròn từ ý a (hoặc dùng công thức trực tiếp) để tránh sai số.</p>
    </section>

    <section>
      <h3>Bài 4.2a · Hai góc vuông cùng nhìn đoạn OM</h3>
      ${g9SolutionFigure('nguyenDuCyclic', 'OA và OC vuông góc với hai tiếp tuyến tại A và C. Đường tròn nét đứt có đường kính OM.')}
      <p>Vì \(MA\perp OA\) và \(MC\perp OC\), ta có \(\angle OAM=\angle OCM=90^\circ\). Cả A và C nhìn đoạn OM dưới góc vuông nên thuộc đường tròn đường kính OM. Hai đầu O, M cũng thuộc đường tròn đó.</p>
      <p>Vậy <strong>A, M, C, O cùng thuộc một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.2b · Tìm đường trung trực rồi tách hiệu hai bình phương</h3>
      ${g9SolutionFigure('nguyenDuTangent', 'OM và BC đều vuông góc với AC. F nằm ngoài B trên đường thẳng AB; tam giác OCF vuông tại C.')}
      <p><strong>Bước 1. Tìm hai đường cùng vuông góc với AC.</strong> \(OA=OC\) và \(MA=MC\), nên OM là đường trung trực của AC. Mặt khác \(\angle ACB=90^\circ\) vì AB là đường kính. Vậy <strong>\(OM\parallel BC\)</strong>.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh một bình phương bằng tích hai đoạn trên cùng đường thẳng, thử viết tích ấy thành hiệu hai bình phương để dùng định lý Pythagore.</p></div>
      <p><strong>Bước 2. Xác định vị trí F trước khi cộng, trừ độ dài.</strong> Gọi T là hình chiếu của C trên AB. Vì \(CA&gt;CB\), hai tam giác vuông CAT và CBT cho \(AT&gt;BT\), nên T nằm giữa O và B. Trong tam giác OCF vuông tại C, T nằm giữa O và F vì là chân đường cao xuống cạnh huyền OF. Do đó F nằm trên tia OB; vì \(OF&gt;OC=OB\), F nằm ngoài B.</p>
      <p><strong>Bước 3. Dùng bán kính \(R=OA=OB=OC\).</strong> \(FB=FO-R\) và \(FA=FO+R\). Vì \(OC\perp FC\), ta có:</p>
      \[FB\cdot FA=(FO-R)(FO+R)=FO^2-OC^2=FC^2.\]
    </section>

    <section>
      <h3>Bài 4.2c · Tìm điểm chung bằng cách chứng minh hai khoảng cách bằng nhau</h3>
      ${g9SolutionFigure('nguyenDuCollinear', 'I là trung điểm OM. Đường qua I và H là trung trực OM. Đường ngang qua M đi qua D và cắt tia OC tại điểm X; ta sẽ chứng minh X chính là G.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chọn trước hai đường dễ dựng: đường ngang qua M và tia OC. Gọi giao điểm là X. Nếu chứng minh D nằm trên đường ngang, và X nằm trên IH, thì X chính là G.</p></div>
      <p><strong>Bước 1. Chứng minh đường ngang qua M đi qua D.</strong> Gọi J là giao điểm của đường ngang này với đường thẳng qua O vuông góc AB. Vì \(AM\parallel OJ\) và \(MJ\parallel AO\), tứ giác AOJM là hình chữ nhật. Do đó \(MJ=AO=OB\) và \(MJ\parallel OB\). Tứ giác OBJM là hình bình hành, nên \(BJ\parallel OM\). Theo ý b, \(BC\parallel OM\); vậy J thuộc BC, nên \(J=D\).</p>
      <p><strong>Bước 2. Chứng minh IH là đường trung trực của OM.</strong> Vì \(CA&gt;CB\), C nằm về phía B đối với đường trung trực của AB, còn M nằm về phía A. Vậy H, giao điểm của MC với đường đó, nằm giữa M và C. Hai tam giác vuông OAM và OCM có chung cạnh huyền OM và \(OA=OC\), nên bằng nhau. Suy ra \(\angle CMO=\angle AMO\) và \(\angle MOC=\angle AOM\). Vì \(MH\) cùng tia với MC và \(OH\parallel AM\), ta có:</p>
      \[\angle HMO=\angle CMO=\angle AMO=\angle MOH.\]
      <p>Tam giác HMO cân tại H, tức \(HM=HO\). Vậy đường qua H và trung điểm I là đường trung trực của OM.</p>
      <p><strong>Bước 3. Chứng minh X thuộc IH.</strong> Tia OC hướng lên về phía B nên cắt đường ngang qua M tại X ở bên phải D. Vì \(MX\parallel AB\), \(\angle OMX=\angle AOM\) (so le trong). Mặt khác \(\angle MOX=\angle MOC=\angle AOM\). Hai góc ở M và O bằng nhau, nên \(XM=XO\). Do đó X thuộc đường trung trực IH. Vì X cũng nằm trên OC, \(X=G\). Vậy <strong>M, D, G thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài 5 · Viết chi phí theo số máy, rồi chứng minh cận dưới</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dùng nhiều máy thì tốn thêm tiền thiết lập, nhưng giảm số giờ phải giám sát. Khoản 160 nghìn đồng mỗi giờ áp dụng cho <em>tất cả máy đang chạy</em>, không phải 160 nghìn cho mỗi máy.</p></div>
      <p><strong>Bước 1. Viết thời gian và chi phí.</strong> Gọi \(n&gt;0\) là số máy nguyên chạy đồng thời. Mỗi giờ đóng được \(200n\) hộp, nên cần \(50000/(200n)=250/n\) giờ. Tổng chi phí, tính bằng nghìn đồng, là:</p>
      \[C=100n+160\cdot\frac{250}{n}=100n+\frac{40000}{n}.\]
      <p><strong>Bước 2. Tách thành phần cố định và phần không âm.</strong> Vì \(40000=100\cdot20^2\), ta có:</p>
      \[C=4000+\frac{100(n-20)^2}{n}\ge4000.\]
      <p><strong>Bước 3. Kiểm tra đạt cận.</strong> Dấu bằng xảy ra khi \(n=20\), là số nguyên. Khi ấy chạy 12,5 giờ, đóng đủ 50 000 hộp; thiết lập tốn 2 triệu và giám sát tốn 2 triệu. Vậy nên dùng <strong>20 máy</strong>, chi phí nhỏ nhất <strong>4 triệu đồng</strong>, nếu có đủ máy và tính phí giám sát theo thời gian thực như mô hình đề bài.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giữ điều kiện và biểu thức M ở Bài 1. Có x nào để \(M=3\) không?</li>
        <li>Giải \(\sqrt{(x-4)^2}=2x-1\). Kiểm tra nghiệm ở đúng trường hợp.</li>
        <li>Nếu tổng chi phí của một đơn hàng khác là \(100n+14400/n\) nghìn đồng, với n nguyên dương, nên dùng bao nhiêu máy?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Không. \(M=5/(t+2)\le5/2&lt;3\) vì \(t\ge0\).</li>
          <li>Điều kiện \(x\ge1/2\). Nếu \(x\ge4\) thì \(x-4=2x-1\) cho \(x=-3\), loại. Nếu \(x&lt;4\) thì \(4-x=2x-1\) cho \(x=5/3\), nhận.</li>
          <li>\(100n+14400/n=2400+100(n-12)^2/n\). Cần dùng 12 máy, chi phí nhỏ nhất là 2,4 triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
