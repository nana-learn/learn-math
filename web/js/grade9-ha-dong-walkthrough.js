// Đề Hà Đông: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9HaDongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · Hà Đông</h2>
    <p>Làm đề trên giấy trước. Khi chữa bài, đọc phần <strong>Bắt đầu từ đâu?</strong>, thử tự viết bước tiếp theo rồi mới đối chiếu. Nếu làm khác, tìm dòng đầu tiên hai cách cho kết quả khác nhau và giải thích vì sao.</p>

    <section>
      <h3>Bài 1.1a · Đưa các căn về cùng một dạng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 20, 45 và 80 đều bằng 5 nhân với một số chính phương. Tách phần chính phương trước khi cộng trừ.</p></div>
      <p><strong>Bước 1.</strong> Vì \(20=4\cdot5\), \(45=9\cdot5\), \(80=16\cdot5\), ba căn lần lượt bằng \(2\sqrt5,3\sqrt5,4\sqrt5\).</p>
      <p><strong>Bước 2.</strong> Nhân cả hệ số ngoài căn: \(\tfrac13\cdot3=1\), \(0{,}75\cdot4=3\). Do đó:</p>
      \[ A=2\sqrt5+\sqrt5-3\sqrt5=0. \]
      <p><strong>Kiểm tra:</strong> Hai hạng dương cộng đúng bằng phần bị trừ; không cộng các số dưới dấu căn.</p>
    </section>

    <section>
      <h3>Bài 1.1b · Làm gọn từng phân thức rồi nhận ra hiệu hai bình phương</h3>
      <p><strong>Bước 1. Tìm nhân tử giống mẫu.</strong> \(\sqrt6+\sqrt2=\sqrt2(\sqrt3+1)\), nên \((\sqrt6+\sqrt2)/(1+\sqrt3)=\sqrt2\).</p>
      <p><strong>Bước 2. Khử căn ở mẫu còn lại.</strong> Mẫu \(\sqrt5-\sqrt2\) gợi biểu thức liên hợp \(\sqrt5+\sqrt2\). Nhân cả tử lẫn mẫu, mẫu mới là \(5-2=3\):</p>
      \[\frac{3}{\sqrt5-\sqrt2}=\frac{3(\sqrt5+\sqrt2)}{5-2}=\sqrt5+\sqrt2.\]
      <p><strong>Bước 3. Nhìn cả tích.</strong> Ngoặc đầu trở thành \(\sqrt5+2\sqrt2\); ngoặc sau là \(\sqrt5-\sqrt8=\sqrt5-2\sqrt2\). Đây là tổng và hiệu của cùng hai số:</p>
      \[B=(\sqrt5+2\sqrt2)(\sqrt5-2\sqrt2)=5-8=-3.\]
      <p>Thấy dạng \((u+v)(u-v)\), dùng \(u^2-v^2\) sẽ ngắn hơn nhân từng hạng.</p>
    </section>

    <section>
      <h3>Bài 1.2 · Gom căn trước khi bình phương</h3>
      <p><strong>Bước 1. Tìm điều kiện chung.</strong> Các biểu thức dưới căn là \(x-1\), \(4(x-1)\), \(9(x-1)\). Cả ba không âm đúng khi \(x\ge1\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(u=\sqrt{x-1}\ge0\) thì ba căn lần lượt bằng \(u,2u,3u\). Giải theo u trước, không bình phương một tổng nhiều căn.</p></div>
      <p><strong>Bước 2. Giữ hệ số và dấu ngoài căn.</strong></p>
      \[2u-\frac14\cdot2u+\frac12\cdot3u=3
        \quad\iff\quad3u=3\quad\iff\quad u=1.\]
      <p><strong>Bước 3. Trả về x và thử.</strong> \(x-1=1\) nên \(x=2\), thỏa điều kiện. Thử vào đề: ba căn là 1, 2 và 3; vế trái bằng \(2-\tfrac12+\tfrac32=3\).</p>
    </section>

    <section>
      <h3>Bài 2.1 · Thay giá trị vào A</h3>
      <p>Kiểm tra 16 thỏa \(x\ge0,\ x\ne4,9\). Dùng căn bậc hai số học \(\sqrt{16}=4\):</p>
      \[A=\frac{\sqrt{16}-2}{\sqrt{16}-3}=\frac{4-2}{4-3}=2.\]
    </section>

    <section>
      <h3>Bài 2.2 · Chọn mẫu chung từ hiệu hai bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai mẫu \(\sqrt{x}-2\) và \(\sqrt{x}+2\) nhân lại bằng \(x-4\). Đặt \(t=\sqrt{x}\) để nhìn rõ nhân tử: \(t\ge0,\ t\ne2,3\).</p></div>
      <p><strong>Bước 1. Bổ sung nhân tử còn thiếu.</strong> Phân thức đầu cần thêm \(t+2\), phân thức thứ hai cần thêm \(t-2\). Nhân cả tử và mẫu; giữ cả ngoặc sau dấu trừ ở hạng cuối:</p>
      \[B=\frac{t(t+2)+3(t-2)-(9t-10)}{(t-2)(t+2)}.\]
      <p><strong>Bước 2. Khai triển tử rồi phân tích thành tích.</strong> Dấu trừ cho \(-(9t-10)=-9t+10\), nên tử là:</p>
      \[t^2+2t+3t-6-9t+10=t^2-4t+4=(t-2)^2.\]
      <p><strong>Bước 3. Khử đúng một nhân tử.</strong> Vì \(t\ne2\), chia cả tử và mẫu cho \(t-2\), được \(B=(t-2)/(t+2)\). Vẫn loại \(x=4,9\) theo đề gốc.</p>
    </section>

    <section>
      <h3>Bài 2.3 · Giải bất phương trình rồi lọc số nguyên tố</h3>
      <p><strong>Bước 1. Kiểm tra số chia và rút gọn P.</strong> \(A=(t-2)/(t-3)\) xác định và khác 0 trên miền đã cho. Chia cho A nghĩa là nhân với nghịch đảo của A:</p>
      \[P=\frac{t-2}{t+2}\cdot\frac{t-3}{t-2}=\frac{t-3}{t+2}.\]
      <p><strong>Bước 2. Xét dấu mẫu trước khi nhân.</strong> Vì \(t\ge0\), số \(4(t+2)\) dương. Nhân hai vế với nó không đổi chiều:</p>
      \[\frac{t-3}{t+2}\le-\frac14\quad\iff\quad4(t-3)\le-(t+2)\quad\iff\quad5t\le10.\]
      <p><strong>Bước 3. Trả về x, rồi lọc.</strong> \(0\le t\le2\) cho \(0\le x=t^2\le4\). Giá trị 4 bị loại theo điều kiện. Trong 0, 1, 2, 3, chỉ <strong>2 và 3</strong> là số nguyên tố. Đề yêu cầu nguyên tố đối với x, không phải t.</p>
    </section>

    <section>
      <h3>Bài 3 · Tách phương trình số vé và phương trình tiền vé</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đề cho hai tổng khác đơn vị: 575 <em>vé</em> và 47 750 000 <em>đồng</em>. Mỗi tổng cho một phương trình.</p></div>
      <p><strong>Bước 1. Đặt ẩn và đổi đơn vị tiền.</strong> Gọi \(u,v\) là số vé loại I, II, nguyên không âm. Tính theo nghìn đồng, giá vé là 100 và 70; tổng thu là 47 750. Hệ là:</p>
      \[\begin{cases}u+v=575,\\100u+70v=47\,750.\end{cases}\]
      <p><strong>Bước 2. Khử v.</strong> Nhân phương trình đầu với 70 rồi lấy phương trình tiền trừ đi: \(30u=47\,750-70\cdot575=7\,500\). Có thể hiểu: nếu đều là vé 70 nghìn thì chỉ thu 40 250 nghìn; mỗi vé đổi sang loại I tăng đúng 30 nghìn.</p>
      <p><strong>Bước 3. Trả lời và thử.</strong> \(u=250\), \(v=575-250=325\). Kiểm tra \(100\cdot250+70\cdot325=47\,750\) nghìn đồng. Vậy bán <strong>250 vé loại I và 325 vé loại II</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Chiều cao ban đầu là tổng hai đoạn</h3>
      ${g9SolutionFigure("tree", "A là nơi ngọn chạm đất, H là gốc cây, B là chỗ gãy. AH = 7,5 m nằm trên đất; góc ở A là 20°. Chiều cao ban đầu là BH + BA.")}
      <p><strong>Bước 1. Chọn tỉ số cho phần còn đứng.</strong> Tam giác ABH vuông tại H. Với góc 20° ở A, AH là cạnh kề, BH là cạnh đối. Từ \(\tan20^\circ=BH/AH\), có \(BH=7{,}5\tan20^\circ\).</p>
      <p><strong>Bước 2. Chọn tỉ số cho phần gãy.</strong> Thân gãy là cạnh huyền AB, không phải đoạn nằm trên đất AH. Từ \(\cos20^\circ=AH/AB\), có \(AB=7{,}5/\cos20^\circ\).</p>
      <p><strong>Bước 3. Cộng trước, làm tròn sau.</strong> Bật chế độ độ (DEG), tính tổng:</p>
      \[BH+AB=7{,}5\tan20^\circ+\frac{7{,}5}{\cos20^\circ}\approx10{,}7111\;\text{m}.\]
      <p>Làm tròn đến hai chữ số thập phân được <strong>10,71 m</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.2 · Dùng góc vuông, đối xứng và đường trung bình</h3>
      ${g9SolutionFigure("hadongReflect", "H là chân đường cao lên BC. H và M đối xứng qua AC; H và D đối xứng qua AB. Khi đọc ý b, theo dõi hai ảnh của H qua hai trục khác nhau.")}
      <h4>a) Nhận ra đường tròn thứ hai qua A, M, C, H</h4>
      <p>\(AM\perp CM\) vì CM là tiếp tuyến; \(AH\perp HC\) vì AH là đường cao. Do đó \(\angle AMC=\angle AHC=90^\circ\). Hai góc vuông nhìn cùng đoạn AC, nên M và H nằm trên đường tròn đường kính AC, cùng với A và C.</p>
      <h4>b) Chứng minh BD là tiếp tuyến; nối hai tích qua \(AH^2\)</h4>
      <p><strong>Bước 1. Tìm tiếp tuyến đã có ở H.</strong> H nằm trên đường tròn tâm A bán kính AH. Vì \(AH\perp BC\), đường BC là tiếp tuyến tại H. Hai tiếp tuyến từ C cho \(CM=CH\); hai bán kính cho \(AM=AH\). Do đó A và C đều cách đều M, H, nên AC là trung trực MH. M là ảnh của H qua AC.</p>
      <p><strong>Bước 2. Đưa tiếp tuyến ở H xuống D.</strong> Hai trục AB và AC vuông góc tại A. Phản chiếu qua AC rồi qua AB tương đương quay 180° quanh A. Vì D đối xứng với M qua A (MD là đường kính), D chính là ảnh của H qua AB. B nằm trên trục AB, nên phép đối xứng này đổi BH thành BD, đổi AH thành AD và giữ góc vuông. Vậy \(BD\perp AD\) tại D: BD là tiếp tuyến.</p>
      <p><strong>Bước 3. Tìm đại lượng trung gian.</strong> Vì \(AC\perp MH\) tại I, HI là đường cao của tam giác AHC vuông tại H. Hệ thức hình chiếu cho \(AI\cdot AC=AH^2\). Còn trong tam giác ABC vuông tại A, AH là đường cao xuống BC, nên \(BH\cdot HC=AH^2\). Hai tích bằng nhau vì cùng bằng bình phương của AH.</p>
      <h4>c) Chứng minh PQ và DM cùng vuông góc AO</h4>
      ${g9SolutionFigure("hadong", "Hai đường tròn tâm A và O cùng đi qua P, Q. Các tâm A, O cùng nằm trên đường trung trực của dây chung PQ.")}
      <p><strong>Bước 1. Xử lý dây chung PQ.</strong> Từ \(AP=AQ\) và \(OP=OQ\), suy ra AO là đường trung trực PQ. Vậy \(PQ\perp AO\). Còn phải chứng minh \(DM\perp AO\).</p>
      ${g9SolutionFigure("hadongMidline", "B′ là ảnh của B qua AC. A là trung điểm BB′, O là trung điểm BC. Đường AO song song với cạnh B′C của tam giác BB′C.")}
      <p><strong>Bước 2. Tìm một đường song song AO.</strong> Lấy B′ đối xứng B qua AC. Do \(AB\perp AC\) tại A, A là trung điểm BB′. O là trung điểm BC vì BC là đường kính. Trong tam giác BB′C, đoạn AO nối hai trung điểm nên \(AO\parallel B'C\).</p>
      <p><strong>Bước 3. Phản chiếu cặp đường vuông góc.</strong> Qua trục AC, đường AH biến thành AM (ý b), đường BC biến thành B′C. Vì \(AH\perp BC\) nên \(AM\perp B'C\), tức \(AM\perp AO\). Do D, A, M thẳng hàng, \(DM\perp AO\). Hai đường PQ và DM cùng vuông góc AO nên <strong>\(PQ\parallel DM\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 5 · Từ góc vuông đến một tích không đổi</h3>
      ${g9SolutionFigure("garden", "Hai đoạn MB và NC song song, cách nhau 5 m. Hình thang MBCN gồm tam giác ABC và hai tam giác ở góc M, N. Hình minh họa vị trí đạt cận dưới khi hai cạnh đứng đủ dài.")}
      <p><strong>Bước 1. Dùng điều kiện vuông để liên hệ hai vị trí.</strong> Đặt \(x=MB&gt;0\), \(y=NC&gt;0\). Hai góc BAM và ACN đều phụ với góc CAN: góc thứ nhất do AB vuông góc AC và AM, AN là hai tia đối; góc thứ hai do tam giác CNA vuông tại N.</p>
      <p>Vì \(\angle BAM=\angle ACN\) và hai góc tại M, N đều vuông, \(\triangle AMB\sim\triangle CNA\). Hai cặp cạnh tương ứng cho:</p>
      \[\frac{MB}{AN}=\frac{AM}{NC}\quad\Rightarrow\quad xy=AM\cdot AN=4.\]
      <p><strong>Bước 2. Viết diện tích cần làm nhỏ nhất.</strong> Tính diện tích hình thang có hai cạnh song song dài x và y, cách nhau 5 m; trừ hai tam giác vuông cạnh đáy lần lượt 4 m và 1 m:</p>
      \[\begin{aligned}
       S_{ABC}&=\frac{5(x+y)}2-\frac{4x}2-\frac{y}2\\
              &=\frac{x+4y}{2}.
      \end{aligned}\]
      <p><strong>Bước 3. Tìm cận dưới và khi nào đạt.</strong> Hai số dương x và \(4y\) có tích \(4xy=16\). Vì \((\sqrt{x}-\sqrt{4y})^2\ge0\), ta có \(x+4y\ge2\sqrt{16}=8\). Vậy \(S_{ABC}\ge4\;\text{m}^2\). Dấu bằng khi \(x=4y\); kết hợp \(xy=4\) cho \(y=1\), \(x=4\).</p>
      <div class="memory"><p><strong>Kết luận theo hình dự kiến:</strong> Chọn B cách M <strong>4 m</strong> và C cách N <strong>1 m</strong>, khi \(MP\ge4\) m và \(NQ\ge1\) m. Diện tích khi đó là <strong>4 m²</strong>; góc vuông được bảo đảm vì \(xy=4\) (đảo lại lập luận đồng dạng ở bước 1).</p></div>
      <div class="warn"><p><strong>Vì sao phải kiểm tra hai cạnh đứng?</strong> B và C nằm trên đoạn, không phải tia vô hạn. Đề không cho độ dài MP, NQ. Nếu một cạnh quá ngắn để đặt vị trí trên, không thể khẳng định đạt 4 m²; cần biết độ dài hai cạnh để chọn vị trí tốt nhất còn khả thi.</p></div>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \(3/(\sqrt5+\sqrt2)\). Vì sao phải nhân cả tử và mẫu?</li>
        <li>100 vé gồm vé 20 nghìn và 30 nghìn, thu 2 400 nghìn. Viết hệ và tìm số vé 30 nghìn.</li>
        <li>Trong tam giác vuông, đường cao chia cạnh huyền thành hai đoạn 4 cm và 9 cm. Tính đường cao và nêu hệ thức đã dùng.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Nhân với \((\sqrt5-\sqrt2)/(\sqrt5-\sqrt2)=1\) không đổi giá trị; mẫu mới là 3 nên kết quả là \(\sqrt5-\sqrt2\).</li>
          <li>Gọi \(u,v\) là số vé 20 nghìn và 30 nghìn. Có \(u+v=100\), \(20u+30v=2400\). Trừ \(20(u+v)=2000\), được \(10v=400\), tức 40 vé 30 nghìn.</li>
          <li>Bình phương đường cao bằng tích hai hình chiếu: \(h^2=4\cdot9=36\). Chọn \(h=6\) cm vì độ dài dương.</li>
        </ol>
      </details>
    </section>
  `;
}
