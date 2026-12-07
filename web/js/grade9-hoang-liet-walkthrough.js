// Đề cuối kỳ I THCS Hoàng Liệt. Lời giải đặt sau hai trang đề gốc.
function g9HoangLietWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Hoàng Liệt</h2>
    <p>Làm đề trước khi mở lời giải. Đọc <strong>Bắt đầu từ đâu?</strong> rồi thử viết bước tiếp theo. Khi đối chiếu, hãy kiểm tra dấu, đơn vị và điều kiện để đạt được đáp số.</p>

    <section>
      <h3>Bài 1.1 · Tích bằng 0: xét từng thừa số</h3>
      <p><strong>Bắt đầu từ đâu?</strong> Đề đã cho phương trình ở dạng tích. Không cần khai triển và không chia cho một thừa số có thể bằng 0.</p>
      \[(x+5)(3x-9)=0\iff x+5=0\quad\text{hoặc}\quad 3x-9=0.\]
      <p>Vậy <strong>\(x=-5\) hoặc \(x=3\)</strong>. Thay mỗi giá trị vào thì một thừa số bằng 0, đúng với phương trình gốc.</p>
    </section>

    <section>
      <h3>Bài 1.2 · Khử mẫu trước, rồi cộng đại số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Dòng đầu có mẫu 2, dòng sau có mẫu 4 và 3. Nhân riêng từng phương trình với mẫu chung của nó để các hệ số thành số nguyên.</p></div>
      <p>Nhân dòng đầu với 2 và dòng sau với 12 (kể cả vế phải):</p>
      \[\begin{cases}6x-y=-2,\\3x-4y=-8.\end{cases}\]
      <p>Nhân dòng đầu với 4, được \(24x-4y=-8\). Lấy dòng này trừ dòng thứ hai: \(21x=0\), nên \(x=0\). Thế lại được \(y=2\).</p>
      <p><strong>Kiểm tra:</strong> \(3\cdot0-2/2=-1\) và \(0/4-2/3=-2/3\). Nghiệm là <strong>\((x;y)=(0;2)\)</strong>.</p>
    </section>

    <section>
      <h3>Bài 1.3 · Chia cho số âm thì đổi chiều</h3>
      \[3x-5-2x&gt;25+4x\iff x-5&gt;25+4x\iff -3x&gt;30.\]
      <p>Chia cả hai vế cho \(-3\) phải đổi dấu \(&gt;\) thành \(&lt;\). Vậy <strong>\(x&lt;-10\)</strong>. Với \(x=-11\), hai vế là \(-16\) và \(-19\), nên bất phương trình đúng; tại \(-10\) hai vế bằng nhau nên không lấy mốc.</p>
    </section>

    <section>
      <h3>Bài 2 · Đếm số vé và tính tổng tiền bằng hai phương trình</h3>
      <p><strong>Bước 1. Chọn ẩn và đơn vị.</strong> Gọi a, b là số vé loại I và II, nguyên không âm. Tính tiền bằng nghìn đồng: giá mỗi vé là 100 và 75, tổng thu là 44 500.</p>
      \[\begin{cases}a+b=500,\\100a+75b=44500.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu cả 500 vé đều là loại II thì thu được \(75\cdot500=37500\) nghìn đồng. Mỗi vé loại I thay một vé loại II làm tiền thu tăng 25 nghìn đồng. Đó là lý do ta trừ 75 lần phương trình số vé khỏi phương trình tiền.</p></div>
      <p><strong>Bước 2. Giải và thử lại.</strong> \(25a=44500-37500=7000\), nên \(a=280\), \(b=220\). Số vé là \(280+220=500\); số tiền là \(100\cdot280+75\cdot220=44500\) nghìn đồng. Vậy bán <strong>280 vé loại I và 220 vé loại II</strong>.</p>
    </section>

    <section>
      <h3>Bài 3.1 · Gom các căn đồng dạng</h3>
      <p>\(98=49\cdot2\), \(32=16\cdot2\), \(8=4\cdot2\), nên các căn đều đưa được về bội số của \(\sqrt2\):</p>
      \[\sqrt{98}-\sqrt{32}+\sqrt2(\sqrt8-3)
        =7\sqrt2-4\sqrt2+\sqrt2(2\sqrt2-3).\]
      <p>Khai triển ngoặc cuối được \(4-3\sqrt2\). Các hạng tử chứa căn triệt tiêu, nên giá trị là <strong>4</strong>.</p>
    </section>

    <section>
      <h3>Bài 3.2 · Thay độ sâu vào công thức tốc độ sóng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Công thức \(v=\sqrt{dg}\) dùng <em>độ sâu đại dương</em> d. Con số về chiều cao sóng và độ lớn trận động đất là bối cảnh, không thay vào công thức.</p></div>
      <p>Thay \(d=400\) m và \(g=9{,}81\) m/s²:</p>
      \[v=\sqrt{400\cdot9{,}81}=\sqrt{3924}\approx62{,}641839\ \text{m/s}.\]
      <p>Làm tròn đến hàng phần trăm được <strong>62,64 m/s</strong>. Kiểm tra nhanh: \(62^2&lt;3924&lt;63^2\), nên kết quả nằm giữa 62 và 63 m/s.</p>
    </section>

    <section>
      <h3>Bài 3.3a · Thay giá trị của căn ở cả tử và mẫu</h3>
      <p>\(x=9\) thỏa điều kiện \(x\ge0,\ x\ne4\). Vì \(\sqrt9=3\), ta có \(A(9)=4\cdot3/(3+2)=\mathbf{12/5}\).</p>
    </section>

    <section>
      <h3>Bài 3.3b · Quy đồng để thấy nhân tử chung t − 2</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\) với \(t\ge0,\ t\ne2\). Mẫu \(x-4=(t-2)(t+2)\) chứa luôn mẫu của phân thức thứ hai.</p></div>
      <p>Nhân cả tử và mẫu của phân thức thứ hai với \(t+2\). Giữ dấu trừ trước cả tích:</p>
      \[B=\frac{t^2+4-2(t+2)}{(t-2)(t+2)}
        =\frac{t^2-2t}{(t-2)(t+2)}=\frac{t}{t+2}.\]
      <p>Ở dòng cuối, viết tử bằng \(t(t-2)\) rồi khử \(t-2\ne0\). Vậy <strong>\(B=\sqrt{x}/(\sqrt{x}+2)\)</strong>. Dạng mới không làm \(x=4\) trở lại hợp lệ.</p>
    </section>

    <section>
      <h3>Bài 3.3c · Giải với t rồi quay lại chọn số tự nhiên x</h3>
      <p>Hai biểu thức cùng mẫu \(t+2\), nên \(A-B=(4t-t)/(t+2)=3t/(t+2)\). Vì \(2(t+2)&gt;0\), nhân hai vế mà không đổi chiều:</p>
      \[\frac{3t}{t+2}\le\frac52\iff6t\le5t+10\iff t\le10.\]
      <p>Do \(t=\sqrt{x}\ge0\), suy ra \(0\le x\le100\) và vẫn loại \(x=4\). Số tự nhiên lớn nhất là <strong>100</strong>. Thử lại: \(t=10\) cho \(3t/(t+2)=30/12=5/2\), đúng dấu bằng.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Độ sâu không phải quãng đường đi của tàu</h3>
      ${g9SolutionFigure('hoangLietDive', 'A là vị trí bắt đầu lặn; AC nằm trên mặt biển; BC là độ sâu. Đường lặn AB hợp với AC góc 21°.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong tam giác ABC vuông tại C, nhìn từ góc A: BC là cạnh đối, AB là cạnh huyền. Hai đại lượng này liên hệ bằng \(\sin21^\circ=BC/AB\).</p></div>
      <h4>a) Biết quãng đường lặn, tính độ sâu</h4>
      <p>Thay \(AB=250\) m: \(BC=250\sin21^\circ\approx89{,}592\) m. Làm tròn đến hàng đơn vị, tàu ở độ sâu khoảng <strong>90 m</strong>.</p>
      <h4>b) Biết độ sâu, tính quãng đường rồi tính thời gian</h4>
      <p>Để đạt \(BC=200\) m, tàu phải đi \(AB=200/\sin21^\circ\) m. Đổi \(9\) km/h thành \(9000/60=150\) m/phút. Thời gian là:</p>
      \[t=\frac{200}{150\sin21^\circ}\approx3{,}72\ \text{phút}.\]
      <p>Làm tròn đến phút được <strong>4 phút</strong>. Bấm máy ở chế độ độ (DEG) và không dùng 200 m làm quãng đường dọc theo đường lặn.</p>
    </section>

    <section>
      <h3>Bài 4.2a · Hai góc vuông xác định đường tròn đường kính OM</h3>
      ${g9SolutionFigure('hoangLietCyclic', 'OA vuông góc AM theo cách dựng; OB vuông góc tiếp tuyến MB. Đường tròn nét đứt có đường kính OM.')}
      <p>Vì \(AM\perp OA\) và \(MB\perp OB\), ta có \(\angle OAM=\angle OBM=90^\circ\). A và B đều nhìn đoạn OM dưới góc vuông, nên thuộc đường tròn đường kính OM. O và M là hai đầu đường kính đó. Vậy <strong>A, M, O, B cùng thuộc một đường tròn</strong>.</p>
      <p>Đề cho M bất kỳ trên d. Hình minh họa trường hợp \(M\ne A\) để thấy bốn điểm phân biệt. Nếu \(M=A\), điểm A trùng M và các điểm còn lại vẫn nằm trên đường tròn đường kính OM.</p>
    </section>

    <section>
      <h3>Bài 4.2b · Dùng đối xứng để tìm tiếp tuyến, dùng đồng dạng để so hai tích</h3>
      ${g9SolutionFigure('hoangLietTangents', 'OM chia đôi góc BOC. H là chân vuông góc từ B xuống OM; K nằm trên tia OA và trên đường thẳng BC.')}
      <h4>1. Vì sao MC cũng là tiếp tuyến?</h4>
      <p>Hai tam giác OBM và OCM có \(OB=OC\), OM chung và \(\angle BOM=\angle MOC\) vì OM là phân giác. Do đó chúng bằng nhau theo cạnh–góc–cạnh. Suy ra \(\angle OCM=\angle OBM=90^\circ\), nên <strong>MC là tiếp tuyến tại C</strong>.</p>
      <h4>2. Vì sao \(OK\cdot OA=OH\cdot OM=R^2\)?</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong tam giác cân OBC, phân giác OM cũng là đường cao, nên \(BC\perp OM\) tại H. H vừa là chân đường cao trong OBM, vừa tạo tam giác vuông OHK.</p></div>
      <p><strong>Tích thứ nhất cần tính là \(OH\cdot OM\).</strong> Hai tam giác vuông OHB và OBM cùng có góc O. Từ đồng dạng, \(OH/OB=OB/OM\), nên:</p>
      \[OH\cdot OM=OB^2=R^2.\]
      <p><strong>Đổi từ H sang K.</strong> Khi \(M\ne A\), góc giữa OM và OA nhọn. Đường qua H vuông góc OM cắt tia OA tại K. Hai tam giác OHK và OAM lần lượt vuông tại H và A, cùng có góc O, nên:</p>
      \[\frac{OH}{OA}=\frac{OK}{OM}\quad\Longrightarrow\quad OK\cdot OA=OH\cdot OM.\]
      <p>Kết hợp được <strong>\(OK\cdot OA=OH\cdot OM=R^2\)</strong>. Nếu \(M=A\), thì K trùng H và OA bằng OM, nên hai tích bằng nhau ngay.</p>
    </section>

    <section>
      <h3>Bài 4.2c · Chuyển trung điểm từ đoạn lớn sang đoạn nhỏ</h3>
      ${g9SolutionFigure('hoangLietMidpoint', 'Kéo dài EC đến khi gặp đường thẳng BM tại L. Đoạn CG song song BL; đường EM cắt đoạn CG tại I.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh I chia đôi CG, hãy tìm một đoạn lớn song song với CG mà M chia đôi. Vì CG và MB cùng vuông góc BE, hãy kéo dài EC tới đường thẳng BM.</p></div>
      <p><strong>Bước 1. Dựng L.</strong> Gọi L là giao điểm của EC và BM. Đường kính BE cho \(\angle BCE=90^\circ\), nên \(EC\perp BC\). Do \(OM\perp BC\), ta có \(EC\parallel OM\) và EC cắt BM. Tam giác BEL vuông tại B; C là chân đường cao từ B xuống EL nên nằm giữa E và L.</p>
      <p><strong>Bước 2. Chứng minh M là trung điểm BL.</strong> Tam giác BCL vuông tại C. Trung điểm cạnh huyền BL cách đều B và C. M nằm trên BL và \(MB=MC\) vì là hai tiếp tuyến từ M, nên M cũng thuộc đường trung trực BC. Đường trung trực này chỉ cắt BL tại một điểm, do đó M là trung điểm BL.</p>
      <p><strong>Bước 3. Dùng hai cặp tam giác đồng dạng.</strong> Trong tam giác BEL, G nằm trên EB và \(CG\parallel BL\), còn EM cắt GC tại I. Vì \(\triangle EGI\sim\triangle EBM\) và \(\triangle ECI\sim\triangle ELM\), ta có:</p>
      \[\frac{GI}{BM}=\frac{EI}{EM}=\frac{IC}{ML}.\]
      <p>Vì \(BM=ML\), suy ra \(GI=IC\). I nằm trên đoạn CG, nên <strong>I là trung điểm của CG</strong>.</p>
    </section>

    <section>
      <h3>Bài 5 · Tính chi phí theo số máy rồi kiểm tra dấu bằng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Số máy tăng thì tiền thiết lập tăng, nhưng số giờ để hoàn thành giảm. Chỉ một người giám sát tất cả các máy, nên phí giám sát theo giờ không nhân thêm số máy.</p></div>
      <p><strong>Bước 1. Viết thời gian và chi phí.</strong> Gọi n là số máy nguyên dương chạy đồng thời. Cả nhóm làm \(40n\) quả/giờ, nên phải chạy \(10000/(40n)=250/n\) giờ. Tổng chi phí (nghìn đồng) là:</p>
      \[C=200n+180\cdot\frac{250}{n}=200n+\frac{45000}{n}.\]
      <p><strong>Bước 2. Biến đổi về bình phương.</strong> Vì \(45000=200\cdot15^2\), ta có:</p>
      \[C=6000+\frac{200(n-15)^2}{n}\ge6000.\]
      <p><strong>Bước 3. Chọn số máy và thử lại.</strong> Dấu bằng đúng khi \(n=15\), là số nguyên dương. Theo mô hình năng suất của đề, thời gian là \(250/15=50/3\) giờ (16 giờ 40 phút); tiền thiết lập và tiền giám sát đều là 3 triệu đồng. Vậy nên dùng <strong>15 máy</strong>, chi phí nhỏ nhất <strong>6 triệu đồng</strong>, với giả thiết công ty có đủ máy và phí giám sát tính theo thời gian chạy thực tế.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giữ nguyên A và B ở Bài 3.3. Tìm số tự nhiên x lớn nhất để \(A-B\le2\).</li>
        <li>Tàu lặn theo góc \(30^\circ\) và đi được 180 m theo đường lặn. Độ sâu là bao nhiêu?</li>
        <li>Nếu một bài toán khác có chi phí \(200n+28800/n\) nghìn đồng với n nguyên dương, tìm số máy tối ưu.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(3t/(t+2)\le2\iff t\le4\), nên \(0\le x\le16\), loại 4. Giá trị lớn nhất là 16.</li>
          <li>Độ sâu bằng \(180\sin30^\circ=90\) m.</li>
          <li>\(200n+28800/n=4800+200(n-12)^2/n\). Chọn 12 máy để đạt cận dưới 4,8 triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
