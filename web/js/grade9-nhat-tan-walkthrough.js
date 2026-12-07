// Đề cuối kỳ I THCS Nhật Tân (Tây Hồ). Lời giải đặt sau ảnh đề gốc.
function g9NhatTanWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Nhật Tân</h2>
    <p>Làm đề trước khi mở lời giải. Đọc <strong>Bắt đầu từ đâu?</strong> rồi thử tự viết bước tiếp theo. Khi đối chiếu, hãy kiểm tra cả điều kiện xác định, đơn vị và đại lượng mà đề hỏi.</p>

    <section>
      <h3>Bài I.a · Khử mẫu rồi loại nghiệm không xác định</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(x^2-1=(x-1)(x+1)\) là mẫu chung. Phải ghi \(x\ne1\) và \(x\ne-1\) trước khi khử mẫu, vì một trong hai giá trị bị loại xuất hiện trở lại ở cuối bài.</p></div>
      <p>Nhân hai vế với \((x-1)(x+1)\ne0\); vế phải có thêm nhân tử \(x-1\):</p>
      \[\begin{aligned}
      (x+1)-4x&=(x-1)^2\\
      1-3x&=x^2-2x+1\\
      x(x+1)&=0.
      \end{aligned}\]
      <p>Hai ứng viên là \(0,-1\). Loại \(-1\) vì làm mẫu bằng 0. Thử \(x=0\): hai vế của phương trình gốc cùng bằng \(-1\). Vậy nghiệm duy nhất là <strong>\(x=0\)</strong>.</p>
    </section>

    <section>
      <h3>Bài I.b · Nhân với mẫu chung dương rồi gom x</h3>
      <p>Bội chung nhỏ nhất của 2, 3, 4 là 12. Nhân <em>mọi</em> hạng tử với 12 dương nên chiều bất phương trình không đổi:</p>
      \[6(x+1)+4(2-x)\le9x\iff 2x+14\le9x\iff x\ge2.\]
      <p>Vậy <strong>\(x\ge2\)</strong>. Mốc 2 cho hai vế bằng \(3/2\), nên được lấy. Chú ý \(4(2-x)=8-4x\).</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay căn số học ở cả tử và mẫu</h3>
      <p>\(x=9\) thỏa \(x&gt;0\) và \(x\ne4\). Vì \(\sqrt9=3\), ta có \(A(9)=3/(3+1)=\mathbf{3/4}\).</p>
    </section>

    <section>
      <h3>Bài II.2 · Quy đồng sao cho tử xuất hiện hai bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\) với \(t&gt;0,\ t\ne2\). Khi đó \(x-4=(t-2)(t+2)\). Hai phân thức đầu khi quy đồng sẽ cho \((t-2)^2\) và \((t+2)^2\) ở tử.</p></div>
      <p>Giữ dấu trừ trước toàn bộ tử của phân thức thứ ba:</p>
      \[\begin{aligned}
      B&=\frac{(t-2)^2+(t+2)^2-(t^2-2t+8)}{(t-2)(t+2)}\\
       &=\frac{2t^2+8-t^2+2t-8}{(t-2)(t+2)}\\
       &=\frac{t(t+2)}{(t-2)(t+2)}=\frac{t}{t-2}.
      \end{aligned}\]
      <p>Được khử \(t+2\) vì nó luôn dương. Vậy <strong>\(B=\sqrt{x}/(\sqrt{x}-2)\)</strong>; không nhận lại \(x=4\).</p>
    </section>

    <section>
      <h3>Bài II.3 · Xét dấu trước, chọn số nguyên tố sau</h3>
      <p>Vì \(t&gt;0\) và \(t\ne2\), nên \(B\ne0\). Chia A cho B và khử t:</p>
      \[P=\frac{t}{t+1}:\frac{t}{t-2}=\frac{t-2}{t+1}.\]
      <p>Mẫu \(t+1\) dương, nên \(P&lt;0\) đúng khi \(t-2&lt;0\). Kết hợp điều kiện, \(0&lt;t&lt;2\), tức \(0&lt;x&lt;4\). Trong 1, 2, 3 chỉ có 2 và 3 là số nguyên tố. Vậy <strong>\(x=2\) hoặc \(x=3\)</strong>; 1 không phải số nguyên tố.</p>
    </section>

    <section>
      <h3>Bài III.1 · Lập riêng phương trình số vé và phương trình tiền</h3>
      <p><strong>Bước 1. Chọn ẩn và đơn vị.</strong> Gọi a, b là số vé loại I và II, nguyên không âm. Dùng nghìn đồng: giá mỗi vé là 250 và 150; tổng thu 285 triệu đồng bằng 285 000 nghìn đồng.</p>
      \[\begin{cases}a+b=1500,\\250a+150b=285000.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu mọi vé đều là loại II, tổng thu chỉ 225 000 nghìn đồng. Mỗi vé loại I thay vé loại II tăng 100 nghìn đồng. Đó là ý nghĩa của phép trừ 150 lần phương trình số vé khỏi phương trình tiền.</p></div>
      <p><strong>Bước 2. Giải và thử.</strong> \(100a=285000-225000=60000\), nên \(a=600\), \(b=900\). Kiểm tra: \(600+900=1500\) và \(250\cdot600+150\cdot900=285000\). Vậy có <strong>600 vé loại I và 900 vé loại II</strong>.</p>
    </section>

    <section>
      <h3>Bài III.2 · “Nhiều nhất” là chọn số nguyên không vượt ngân sách</h3>
      <p>Gọi n là số vở nguyên không âm. Tập giấy giá 18 nghìn đồng chỉ mua một lần; mỗi quyển vở giá 13 nghìn:</p>
      \[18+13n\le180\iff n\le\frac{162}{13}\approx12{,}46.\]
      <p>Hoa mua được nhiều nhất <strong>12 quyển</strong>. Cả tập giấy và 12 quyển hết 174 nghìn đồng; mua 13 quyển thì hết 187 nghìn đồng, vượt ngân sách. Không làm tròn lên.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Từ cung tròn của một miếng đến số miếng</h3>
      ${g9SolutionFigure('nhatTanPizza', 'Miếng tô màu là một trong sáu phần bằng nhau suy ra từ số liệu đề. OA và OB dài 15 cm; cung AB có độ dài khoảng 15,7 cm.')}
      <h4>a) Tính diện tích cả bánh</h4>
      <p>Đường kính 30 cm cho bán kính 15 cm. Diện tích mặt bánh là \(\pi r^2\approx3{,}14\cdot15^2=\mathbf{706{,}5}\ \text{cm}^2\).</p>
      <h4>b) Chia chu vi cho độ dài một cung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Các cung của những miếng bằng nhau ghép thành đường tròn ngoài. Vì thế dùng <em>chu vi</em> để đếm miếng, sau đó mới chia <em>diện tích</em> cho số miếng.</p></div>
      <p>Chu vi bánh là \(2\cdot3{,}14\cdot15=94{,}2\) cm. Với cung khoảng 15,7 cm, số phần là \(94{,}2/15{,}7=\mathbf{6}\). Mỗi phần có diện tích \(706{,}5/6=\mathbf{117{,}75}\ \text{cm}^2\). Hình pizza trong đề chỉ minh họa; lấy số miếng theo dữ kiện độ dài, không đếm nét cắt trên ảnh.</p>
    </section>

    <section>
      <h3>Bài IV.2a · Hai góc vuông cùng chắn đoạn AO</h3>
      ${g9SolutionFigure('ngocThuyTangents', 'B và C là hai tiếp điểm. Đường tròn nét đứt có đường kính AO, khác với đường tròn tâm O ban đầu.')}
      <p>Vì \(AB\perp OB\) và \(AC\perp OC\), \(\angle ABO=\angle ACO=90^\circ\). Hai điểm B và C đều nhìn đoạn AO dưới góc vuông, nên thuộc đường tròn đường kính AO. Hai đầu A và O cũng thuộc đường tròn này. Vậy <strong>A, B, O, C cùng thuộc một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2b · Đổi bình phương cả dây thành bình phương nửa dây</h3>
      ${g9SolutionFigure('giang01Projection', 'OA đi qua trung điểm H của dây BC. Trong tam giác vuông OCA, CH là đường cao xuống cạnh huyền OA.')}
      <p><strong>Bước 1. Nhận ra đường trung trực.</strong> \(AB=AC\) vì là hai tiếp tuyến từ A; \(OB=OC\) vì đều là bán kính. A và O cùng cách đều B, C, nên OA là đường trung trực của BC. Do đó <strong>\(OA\perp BC\)</strong> tại H và \(BC=2CH\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hệ thức cần chứng minh có hệ số 4 vì \(BC^2=(2CH)^2\). Chỉ cần tìm hệ thức \(CH^2=HO\cdot HA\) trong tam giác vuông OCA.</p></div>
      <p><strong>Bước 2. So hai tam giác hai bên đường cao.</strong> \(\triangle OHC\sim\triangle CHA\): cùng vuông tại H, và \(\angle HOC=\angle HCA\) vì cùng phụ với góc CAO. Suy ra:</p>
      \[\frac{OH}{CH}=\frac{CH}{HA}\quad\Longrightarrow\quad CH^2=OH\cdot HA.\]
      <p>Nhân với 4, được <strong>\(BC^2=4HO\cdot HA\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2c · Qua D chỉ có một đường vuông góc với CM</h3>
      ${g9SolutionFigure('nhatTanProjection', 'C và D đối xứng qua O, nên hình chiếu H và J của chúng lên AO cũng đối xứng. Tia HX song song với MC để đưa góc ở M về H.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> N là giao điểm thứ hai của CM với (O), khác C. Vì CD là đường kính, \(\angle CND=90^\circ\), nên \(DN\perp CM\). Chỉ cần chứng minh \(DH\perp CM\) thì DH và DN phải trùng nhau.</p></div>
      <p><strong>Bước 1. Dựng hình chiếu J của D lên AO.</strong> Đối xứng tâm O biến C thành D, nên biến hình chiếu H của C thành hình chiếu J của D. Vậy \(HJ=2OH\) và \(JD=CH\).</p>
      <p><strong>Bước 2. Dùng trung điểm M để đổi tích thành tỉ số.</strong> Từ ý b, \(CH^2=OH\cdot HA\). Vì \(HA=2HM\), ta được:</p>
      \[CH^2=HM\cdot HJ\quad\Longrightarrow\quad \frac{CH}{HM}=\frac{HJ}{JD}.\]
      <p><strong>Bước 3. Chuyển từ tỉ số sang góc.</strong> Trong hai tam giác vuông CHM và HJD, \(CH/HM=\tan\angle CMH\) và \(HJ/JD=\tan\angle HDJ\). Hai góc này nhọn và có tang bằng nhau, nên \(\angle CMH=\angle HDJ\).</p>
      <p>Qua H kẻ tia HX cùng hướng với MC. Khi đó \(\angle XHJ=\angle CMH\). Tia HX và tia HD nằm về hai phía của AO và đều chếch về phía J, nên \(\angle XHD=\angle XHJ+\angle DHJ=\angle HDJ+\angle DHJ=90^\circ\). Vậy \(DH\perp CM\). Hai đường DH và DN cùng qua D và đều vuông góc CM, nên <strong>D, H, N thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Tối đa hóa lợi nhuận, không phải doanh thu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cửa hàng chỉ lãi bằng giá bán trừ giá nhập trên mỗi chiếc. Giảm giá làm lãi trên một chiếc giảm nhưng số máy bán tăng. Viết hai đại lượng theo cùng số nấc giảm.</p></div>
      <p><strong>Bước 1. Chọn ẩn.</strong> Gọi n là số nấc giảm 200 nghìn đồng, nguyên không âm. Tính theo triệu đồng, giá bán là \(22-0{,}2n\), lãi mỗi máy là \(4-0{,}2n\), còn số máy bán trong năm là \(500+50n\).</p>
      <p><strong>Bước 2. Hoàn thành bình phương.</strong> Lợi nhuận năm theo triệu đồng là:</p>
      \[\begin{aligned}
      L&=(4-0{,}2n)(500+50n)\\
       &=2000+100n-10n^2\\
       &=2250-10(n-5)^2\le2250.
      \end{aligned}\]
      <p><strong>Bước 3. Kiểm tra dấu bằng, rồi trả lời đúng đại lượng.</strong> \(n=5\) là số nguyên hợp lệ, nên giảm \(5\cdot0{,}2=1\) triệu đồng. Giá mới là <strong>21 triệu đồng/chiếc</strong>. Thử lại: bán 750 chiếc, mỗi chiếc lãi 3 triệu, tổng \(750\cdot3=2250\) triệu đồng, đúng cận trên.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \((x^2-1)/(x+1)=2\). Nghiệm sau khi rút gọn có được nhận không?</li>
        <li>Cùng chiếc pizza ở Bài IV.1, nếu mỗi cung dài khoảng 11,775 cm thì chia được bao nhiêu phần?</li>
        <li>Nếu giá bán hiện tại vẫn là 22 triệu đồng và mỗi nấc giảm 0,2 triệu, nhưng lợi nhuận của mô hình mới là \(1800+120n-10n^2\) triệu đồng, nên bán giá bao nhiêu?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Điều kiện \(x\ne-1\). Khử \(x+1\) được \(x-1=2\), nên \(x=3\), thỏa điều kiện.</li>
          <li>Chu vi vẫn là 94,2 cm. Chia \(94{,}2/11{,}775=8\), được 8 phần.</li>
          <li>\(1800+120n-10n^2=2160-10(n-6)^2\), lớn nhất ở \(n=6\). Giá mới là \(22-0{,}2\cdot6=20{,}8\) triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
