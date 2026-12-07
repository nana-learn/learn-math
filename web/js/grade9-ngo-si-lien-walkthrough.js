// Đề THCS Ngô Sĩ Liên (Cửa Nam): trang 1–2 là đề, trang 3–4 là hướng dẫn chấm.
function g9NgoSiLienWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Ngô Sĩ Liên</h2>
    <p>Làm đề trước khi mở lời giải. Đọc <strong>Bắt đầu từ đâu?</strong> rồi thử tự viết bước kế tiếp. Khi đối chiếu, chú ý điều kiện xác định, đơn vị và lý do chọn hình phụ.</p>

    <section>
      <h3>Bài 1.a · Rút các căn về cùng dạng rồi mới nhân</h3>
      <p>Vì \(75=25\cdot3\) và \(27=9\cdot3\), ta có \(\sqrt{75}=5\sqrt3\), \(\sqrt{27}=3\sqrt3\). Do đó:</p>
      \[A=(8\sqrt3-10\sqrt3+3\sqrt3)\sqrt3=\sqrt3\cdot\sqrt3=3.\]
      <p><strong>Tự kiểm tra:</strong> Hệ số trong ngoặc là \(8-10+3=1\), không phải 0.</p>
    </section>

    <section>
      <h3>Bài 1.b · Dùng liên hợp và giá trị tuyệt đối</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(3+\sqrt2\) có liên hợp \(3-\sqrt2\); tích của chúng là \(9-2=7\). Với căn cuối, dùng \(\sqrt{u^2}=|u|\).</p></div>
      <p>Nhân tử và mẫu phân thức với \(3-\sqrt2\), được \(14/(3+\sqrt2)=2(3-\sqrt2)=6-2\sqrt2\). Vì \(1-2\sqrt2&lt;0\), căn cuối bằng \(|1-2\sqrt2|=2\sqrt2-1\).</p>
      \[B=(6-2\sqrt2)+(2\sqrt2-1)=5.\]
      <p>Hai hạng tử chứa căn triệt tiêu. Không được lấy \(1-2\sqrt2\) làm giá trị của căn số học vì số đó âm.</p>
    </section>

    <section>
      <h3>Bài 2.1 · Tách thời gian làm chung và làm riêng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Coi cả bức tranh là 1 công việc. Mỗi ngày làm chung được \(1/4\) bức tranh. Sau 2 ngày làm chung, nhóm II chỉ còn phải làm <em>phần còn lại</em>, không phải cả bức tranh.</p></div>
      <p><strong>Bước 1. Tìm năng suất nhóm II.</strong> Hai nhóm làm được \(2\cdot\tfrac14=\tfrac12\) bức tranh trong 2 ngày. Nhóm II làm nốt \(1/2\) trong 6 ngày, nên mỗi ngày làm \(\tfrac12:6=\tfrac1{12}\).</p>
      <p><strong>Bước 2. Tìm năng suất nhóm I rồi đổi về thời gian.</strong> Nhóm I làm \(\tfrac14-\tfrac1{12}=\tfrac16\) bức tranh mỗi ngày. Do đó nếu làm riêng, <strong>nhóm I cần 6 ngày, nhóm II cần 12 ngày</strong>.</p>
      <p><strong>Kiểm tra:</strong> \(1/6+1/12=1/4\) và \(2/4+6/12=1\), đúng cả hai dữ kiện.</p>
    </section>

    <section>
      <h3>Bài 2.2 · Cùng quãng đường, nhanh hơn thì mất ít thời gian hơn</h3>
      <p>Gọi \(s&gt;0\) là quãng đường (km). Hai vận tốc là 8 và \(8+4=12\) km/h. Giả sử Hải xuất phát cùng giờ như mọi ngày, đến sớm 10 phút nghĩa là thời gian đi giảm \(1/6\) giờ.</p>
      \[\frac{s}{8}-\frac{s}{12}=\frac16\iff \frac{s}{24}=\frac16\iff s=4.\]
      <p><strong>Thử lại:</strong> Đi 4 km với 8 km/h mất 30 phút, còn với 12 km/h mất 20 phút. Chênh đúng 10 phút, nên quãng đường là <strong>4 km</strong>.</p>
    </section>

    <section>
      <h3>Bài 3.a · Thay giá trị của căn ở cả tử và mẫu</h3>
      <p>\(x=1\) thỏa \(x\ge0\), \(x\ne4\), \(x\ne9\). Vì \(\sqrt1=1\), ta có \(C(1)=(1+2)/(1-3)=\mathbf{-3/2}\). Tử dương nhưng mẫu âm nên kết quả âm.</p>
    </section>

    <section>
      <h3>Bài 3.b · Quy đồng rồi nhận ra nhân tử đối dấu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\) với \(t\ge0,\ t\ne2,\ t\ne3\). Khi đó \(x-4=(t-2)(t+2)\), nên mẫu đầu chỉ thiếu \(t+2\).</p></div>
      \[\begin{aligned}
      D&=\frac{(3-2t)(t+2)+(2t^2-4)}{(t-2)(t+2)}\\
       &=\frac{3t+6-2t^2-4t+2t^2-4}{(t-2)(t+2)}\\
       &=\frac{2-t}{(t-2)(t+2)}=-\frac1{t+2}.
      \end{aligned}\]
      <p>Vì \(2-t=-(t-2)\), khi khử \(t-2\ne0\) phải giữ dấu âm. Vậy <strong>\(D=-1/(\sqrt{x}+2)\)</strong>. Không nhận lại các giá trị đã loại.</p>
    </section>

    <section>
      <h3>Bài 3.c · Xét dấu sau khi rút gọn thương</h3>
      <p>Vì \(t+2&gt;0\) và \(t\ne3\), \(C=(t+2)/(t-3)\ne0\). Đổi phép chia thành nhân nghịch đảo:</p>
      \[I=-\frac1{t+2}\cdot\frac{t-3}{t+2}=\frac{3-t}{(t+2)^2}.\]
      <p>Mẫu luôn dương, nên \(I\le0\) khi \(3-t\le0\), tức \(t\ge3\) hay \(x\ge9\). Tuy nhiên \(x=9\) làm C không xác định, nên chỉ nhận \(x&gt;9\). Số nguyên nhỏ nhất là <strong>10</strong>; tại đó tử âm, mẫu dương.</p>
    </section>

    <section>
      <h3>Bài 4 · Chia cho 0,5 trước khi lấy căn bậc ba</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Công thức đề cho là \(v=\sqrt[3]{P/0{,}5}=\sqrt[3]{2P}\). Dùng P tính theo watt và lấy <em>căn bậc ba</em>, không phải căn bậc hai.</p></div>
      <p><strong>a)</strong> Với \(P=500\) W, \(v=\sqrt[3]{1000}=\mathbf{10}\ \text{m/s}\).</p>
      <p><strong>b)</strong> Với \(P=32000\) W, \(v=\sqrt[3]{64000}=\mathbf{40}\ \text{m/s}\).</p>
      <p><strong>Thử lại:</strong> \(0{,}5\cdot10^3=500\), \(0{,}5\cdot40^3=32000\). Công suất tăng 64 lần, nhưng vận tốc chỉ tăng 4 lần vì \(4^3=64\).</p>
    </section>

    <section>
      <h3>Bài 5.a · Tìm đường kính chung của hai tam giác vuông</h3>
      ${g9SolutionFigure('ngoSiLienCyclic', 'Hai góc vuông tại A và B cùng nhìn OM. Đường tròn nét đứt có đường kính OM, khác với đường tròn tâm O.')}
      <p>OA vuông góc MA và OB vuông góc MB vì bán kính vuông góc tiếp tuyến tại tiếp điểm. Vậy \(\angle MAO=\angle MBO=90^\circ\). A và B cùng thuộc đường tròn đường kính OM, cùng với hai đầu O và M. Suy ra <strong>M, B, O, A cùng thuộc một đường tròn</strong>.</p>
      <p>Ở dòng về tiếp tuyến MA trong hướng dẫn chấm, đường vuông góc với MA là <strong>OA</strong>, không phải MO.</p>
    </section>

    <section>
      <h3>Bài 5.b · Nhận ra trung trực rồi đổi tích thành tỉ số</h3>
      ${g9SolutionFigure('ngoSiLienProduct', 'OM là trung trực của AB và song song AD. So hai tam giác vuông AMO và ABD để ghép đúng các cạnh.')}
      <p><strong>Bước 1. Tìm trung điểm.</strong> Ta có \(MA=MB\) (hai tiếp tuyến từ M) và \(OA=OB\) (hai bán kính). Vậy OM là đường trung trực của AB; giao điểm H là trung điểm AB và \(OM\perp AB\).</p>
      <p><strong>Bước 2. So hai tam giác vuông.</strong> Đường kính BD cho \(\angle BAD=90^\circ\). Tam giác AMO cũng vuông tại A. Trong tam giác vuông AHM, \(\angle AMO=90^\circ-\angle MAH\); vì \(MA\perp OA\) và tia AH trùng tia AB, nên \(90^\circ-\angle MAH=\angle BAO\). Tam giác AOB cân tại O cho \(\angle BAO=\angle ABO=\angle ABD\).</p>
      <p>Do đó \(\triangle AMO\sim\triangle ABD\), với M tương ứng B và O tương ứng D:</p>
      \[\frac{AM}{AB}=\frac{AO}{AD}\quad\Longrightarrow\quad AM\cdot AD=AB\cdot AO=AB\cdot R.\]
    </section>

    <section>
      <h3>Bài 5.c(i) · Dùng hình chiếu để chứng minh hệ thức tích</h3>
      ${g9SolutionFigure('ngoSiLienAuxiliary', 'Hạ DL vuông góc OM. L và H đối xứng qua O; H, N, A, K theo thứ tự trên cùng một tia. Đoạn phụ DL dùng để so các tam giác vuông.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vì H là trung điểm AB, hãy đặt \(u=AH=BH\), \(v=HN\). Tích \(NA\cdot NB\) sẽ thành \(u^2-v^2\); ta tìm cách viết \(NK\cdot NH\) cũng theo các đoạn tính từ H.</p></div>
      <p><strong>Bước 1. Dựng L và đọc thứ tự các điểm.</strong> Hạ \(DL\perp OM\). Vì B và D đối xứng qua O, hai hình chiếu H và L cũng đối xứng qua O. Suy ra \(OL=OH\) và \(DL=BH=AH\). Lại có \(AD\parallel OM\) vì cùng vuông góc AB, nên \(AD=LH=2OH\). H nằm giữa L và M; đường qua H song song LD cắt MD tại N nằm giữa H và A, theo tỉ số:</p>
      \[\frac{HN}{DL}=\frac{HM}{LM}.\]
      <p><strong>Bước 2. Tính HK.</strong> Tiếp tuyến DK vuông góc DO. Trên hình, tia DO hướng lên về phía AB, nên tia DK hướng xuống về phía AB và gặp AB tại K ngoài A trên tia HA. Hai tam giác vuông DAK và DLO có \(\angle ADK=\angle LDO\) (đều phụ với \(\angle ADO\)). Vì thế \(AK/AD=OL/DL=OH/AH\), suy ra \(AK\cdot AH=AD\cdot OH\).</p>
      <p><strong>Bước 3. Ghép hai hệ thức.</strong> Trong tam giác vuông OAM, AH là đường cao xuống cạnh huyền; đồng dạng \(\triangle OHA\sim\triangle AHM\) cho \(AH^2=OH\cdot HM\). Do đó:</p>
      \[\begin{aligned}
      HK\cdot AH&=(AH+AK)AH\\
       &=OH\cdot HM+AD\cdot OH=OH\cdot LM.
      \end{aligned}\]
      <p>Nhân với \(HN/AH=HM/LM\) được \(HK\cdot HN=OH\cdot HM=AH^2\). Vì H, N, A, K theo thứ tự trên cùng một tia:</p>
      \[NA\cdot NB=(AH-HN)(AH+HN)=AH^2-HN^2
        =(HK-HN)HN=NK\cdot NH.\]
    </section>

    <section>
      <h3>Bài 5.c(ii) · Đổi hệ thức tích thành hai góc bằng nhau</h3>
      ${g9SolutionFigure('ngoSiLienPerpendicular', 'OH nằm ngang và HK thẳng đứng. Hai tam giác OHN và KHM vuông tại H; cặp góc tại O và K giúp so hướng của ON và KM.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Phần (i) cho \(HK\cdot HN=OH\cdot HM\). Chia cho \(HK\cdot HM\) để tìm tỉ số cạnh của hai tam giác vuông.</p></div>
      <p>Ta được \(OH/HK=HN/HM\). Hai tam giác vuông OHN và KHM có các cạnh góc vuông tương ứng tỉ lệ nên đồng dạng. Do đó \(\angle HON=\angle HKM\).</p>
      <p>Quay hướng OH một góc \(90^\circ\) ngược chiều kim đồng hồ thì được hướng KH. Trên hình, từ OH đến ON và từ KH đến KM đều quay theo chiều kim đồng hồ một góc bằng nhau. Vì vậy, phép quay \(90^\circ\) ngược chiều kim đồng hồ cũng biến hướng ON thành hướng KM. Vậy <strong>\(ON\perp MK\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 6 · Tối ưu cách chia vận tốc, rồi tối ưu tổng vận tốc</h3>
      <p><strong>Bước 1. Lập hàm năng lượng.</strong> Gọi x, y là hai vận tốc (m/s), \(x,y&gt;0\), \(x+y\le6\). Thời gian qua hai khu là \(6/x\) và \(24/y\) giây. Theo mô hình đề bài, năng lượng là \(E=x+y+6/x+24/y\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không được tự đặt \(x+y=6\): đề chỉ nói <em>không vượt quá</em> 6. Gọi \(s=x+y\), tìm cận cho thời gian khi đã biết s, rồi mới chọn s.</p></div>
      <p><strong>Bước 2. Giữ s cố định.</strong> Hai độ dài có dạng \(6\cdot1^2\) và \(6\cdot2^2\). Quy đồng phần thời gian với \(54/s=6(1+2)^2/s\) làm xuất hiện một bình phương:</p>
      \[\frac6x+\frac{24}{y}-\frac{54}{s}=\frac{6(y-2x)^2}{xys}\ge0.\]
      <p>Vậy \(E\ge s+54/s\), với dấu bằng ở bước này đúng khi \(y=2x\).</p>
      <p><strong>Bước 3. Kiểm tra mọi \(0&lt;s\le6\).</strong></p>
      \[s+\frac{54}{s}-15=\frac{(6-s)(9-s)}s\ge0.\]
      <p>Dấu bằng chỉ khi \(s=6\). Ghép với \(y=2x\) được <strong>\(x=2\) m/s ở khu A, \(y=4\) m/s ở khu B</strong>. Kiểm tra: tổng vận tốc bằng 6, thời gian \(6/2+24/4=9\) giây, tổng năng lượng \(6+9=15\), đúng cận dưới.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(\sqrt{(2-3\sqrt2)^2}\). Vì sao không thể cho kết quả âm?</li>
        <li>Theo công thức Bài 4, nếu tuabin phát 4 000 W thì gió thổi với vận tốc bao nhiêu?</li>
        <li>Trong Bài 6, nếu giữ tổng vận tốc \(s=5\) m/s, cách chia x, y nào cho thời gian ít nhất?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Vì \(2-3\sqrt2&lt;0\), căn bằng \(|2-3\sqrt2|=3\sqrt2-2\). Căn bậc hai số học không âm.</li>
          <li>\(v=\sqrt[3]{4000/0{,}5}=\sqrt[3]{8000}=20\) m/s.</li>
          <li>Dấu bằng trong cận thời gian cần \(y=2x\). Vì \(x+y=5\), chọn \(x=5/3\) và \(y=10/3\) m/s; thời gian ngắn nhất là \(54/5=10{,}8\) giây.</li>
        </ol>
      </details>
    </section>
  `;
}
