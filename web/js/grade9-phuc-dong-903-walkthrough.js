// Mã đề 903: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9PhucDong903Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phúc Đồng, mã 903</h2>
    <p>Đọc đề và thử làm trên giấy trước. Khi chữa, dừng lại ở phần <strong>Bắt đầu từ đâu?</strong> để thử đoán bước tiếp theo. Nếu đáp án khác, tìm dòng đầu tiên em làm khác và kiểm tra lý do của phép biến đổi đó.</p>

    <section>
      <h3>Bài I.1 · Viết các căn theo cùng một dạng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hạng đầu đã có \(\sqrt5\). Các số dưới căn còn lại đều bằng 5 nhân với một số chính phương. Tách chúng trước khi cộng trừ.</p></div>
      <p><strong>Bước 1. Tách số chính phương.</strong> \(20=4\cdot5\), \(45=9\cdot5\), \(80=16\cdot5\), nên các căn tương ứng là \(2\sqrt5,3\sqrt5,4\sqrt5\).</p>
      <p><strong>Bước 2. Giữ nguyên hệ số ngoài căn.</strong> Hạng \(4\sqrt{45}\) trở thành \(12\sqrt5\); hạng \(-3\sqrt{80}\) trở thành \(-12\sqrt5\). Hai hạng này triệt tiêu:</p>
      \[3\sqrt5-2\sqrt5+12\sqrt5-12\sqrt5=\sqrt5.\]
      <p>Chỉ cộng trừ các hệ số khi phần căn đã giống nhau; không cộng trừ các số dưới dấu căn.</p>
    </section>

    <section>
      <h3>Bài I.2 · Cô lập căn trước khi bình phương</h3>
      <p><strong>Bước 1. Tìm điều kiện chung.</strong> Ba biểu thức dưới căn là \(x-2\), \(4(x-2)\), \(9(x-2)\). Vì 4 và 9 dương, cả ba cùng không âm khi \(x\ge2\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả ba căn đều chứa \(x-2\). Đặt \(u=\sqrt{x-2}\ge0\) thì các căn lần lượt bằng \(u,2u,3u\). Đừng bình phương cả vế trái khi nó vẫn còn là một tổng.</p></div>
      <p><strong>Bước 2. Thay vào và giữ đúng dấu.</strong> Hệ số 3 đứng trước căn thứ hai phải nhân thêm với \(2u\):</p>
      \[u+3\cdot2u-3u=12\quad\iff\quad4u=12\quad\iff\quad u=3.\]
      <p><strong>Bước 3. Trả về \(x\) và thử.</strong> \(\sqrt{x-2}=3\) nên \(x-2=9\), tức \(x=11\). Giá trị này thỏa điều kiện; ba căn lần lượt là 3, 6, 9 và \(3+3\cdot6-9=12\). Vậy nghiệm duy nhất là \(x=11\).</p>
    </section>

    <section>
      <h3>Bài I.3 · Nhân với số dương để bỏ mẫu</h3>
      <p><strong>Bước 1. Dùng bội chung 45.</strong> Mẫu 5 để lại hệ số 9; mẫu 9 để lại hệ số 5. Vì 45 dương, chiều bất phương trình giữ nguyên:</p>
      \[\begin{aligned}
      9(7-2x)&\le5(2x+5)\\
      63-18x&\le10x+25\\
      38&\le28x\quad\Rightarrow\quad x\ge\frac{19}{14}.
      \end{aligned}\]
      <p><strong>Bước 2. Kiểm tra mốc.</strong> Khi \(x=19/14\), hai vế đề gốc đều bằng \(6/7\). Dấu \(\le\) cho phép bằng nên lấy cả mốc. Nếu em thử \(x=0\), vế trái lớn hơn vế phải, phù hợp với việc các số bên trái mốc không phải nghiệm.</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay số vào A, giữ ngoặc ở mẫu</h3>
      <p>Giá trị 4 thỏa \(x&gt;0,\ x\ne9\). Vì \(\sqrt4=2\), mẫu là \(2\) nhân với <em>cả ngoặc</em> \((2+3)\), không phải \(2\cdot2+3\):</p>
      \[A=\frac{5}{2(2+3)}=\frac12.\]
    </section>

    <section>
      <h3>Bài II.2 · Chọn mẫu chung rồi nhận ra bình phương</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai mẫu \(\sqrt{x}-3\) và \(\sqrt{x}+3\) nhân lại đúng bằng \(x-9\). Đặt \(t=\sqrt{x}\) để nhìn rõ các nhân tử; khi đó \(t&gt;0,\ t\ne3\).</p></div>
      <p><strong>Bước 1. Quy đồng theo \((t-3)(t+3)\).</strong> Phân thức thứ nhất thiếu \(t+3\); phân thức cuối thiếu \(t-3\). Nhân cả tử và mẫu với nhân tử còn thiếu; giữ dấu trừ trước hai phân thức sau:</p>
      \[B=\frac{t(t+3)-6t-3(t-3)}{(t-3)(t+3)}.\]
      <p><strong>Bước 2. Khai triển tử.</strong> Dấu trừ trước \(3(t-3)\) cho \(-3t+9\), không phải \(-3t-9\):</p>
      \[t^2+3t-6t-3t+9=t^2-6t+9=(t-3)^2.\]
      <p><strong>Bước 3. Khử một nhân tử khác 0.</strong> Vì \(t\ne3\), chia được cả tử và mẫu cho \(t-3\). Ta có \(B=(t-3)/(t+3)=(\sqrt{x}-3)/(\sqrt{x}+3)\). Vẫn loại \(x=9\) theo điều kiện ban đầu.</p>
      <p><strong>Kiểm tra dấu:</strong> Tại \(x=1\), đề gốc cho \(-1/2+3/4-3/4=-1/2\), khớp với \((1-3)/(1+3)\).</p>
    </section>

    <section>
      <h3>Bài II.3 · Bất phương trình chỉ đúng khi bình phương bằng 0</h3>
      <p><strong>Bước 1. Rút gọn P theo t.</strong> Trên miền đang xét, \(A=5/[t(t+3)]&gt;0\) nên chia được cho A. Nhân B với nghịch đảo của A:</p>
      \[P=\frac{t-3}{t+3}\cdot\frac{t(t+3)}{5}=\frac{t(t-3)}5.\]
      <p><strong>Bước 2. Chuyển tất cả về một vế.</strong> Nhân với 5 dương không đổi chiều; chú ý \(\sqrt{x}=t\):</p>
      \[\begin{aligned}
      t^2-3t&\le5t-16\\
      t^2-8t+16&\le0\\
      (t-4)^2&\le0.
      \end{aligned}\]
      <div class="idea"><p><strong>Vì sao nhận ra \((t-4)^2\)?</strong> Hệ số giữa là \(-8=-2\cdot4\), còn 16 bằng \(4^2\). Bình phương không thể âm; muốn nhỏ hơn hoặc bằng 0 thì buộc phải bằng 0.</p></div>
      <p><strong>Bước 3. Kết luận theo x.</strong> \(t=4\) thỏa \(t&gt;0,\ t\ne3\); do đó \(x=t^2=16\), không phải 4. Thử: \(P=4(4-3)/5=4/5\) và \(\sqrt{x}-16/5=4/5\), nên lấy nghiệm vì đề có dấu \(\le\).</p>
    </section>

    <section>
      <h3>Bài III.1 · Từ số ngày chênh lệch đến năng suất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tổng sản lượng vẫn là 400. Thứ thay đổi là sản phẩm mỗi ngày. Đề hỏi năng suất dự kiến, nên gọi chính năng suất đó làm ẩn.</p></div>
      <p><strong>Bước 1. Lập hai thời gian.</strong> Gọi \(n&gt;0\) là số sản phẩm dự kiến làm mỗi ngày. Năng suất thực tế là \(n+20\). Số ngày bằng sản lượng chia năng suất, nên dự kiến cần \(400/n\) ngày và thực tế cần \(400/(n+20)\) ngày. Kế hoạch dài hơn thực tế 1 ngày:</p>
      \[\frac{400}{n}-\frac{400}{n+20}=1.\]
      <p><strong>Bước 2. Bỏ mẫu rồi phân tích thành tích.</strong> Tử chung của vế trái là \(400(n+20)-400n=8000\). Vì \(n(n+20)&gt;0\), nhân hai vế với mẫu cho:</p>
      \[\begin{aligned}
      n(n+20)&=8000\\
      n^2+20n-8000&=(n-80)(n+100)=0.
      \end{aligned}\]
      <p>Hai số \(-80\) và \(100\) có tổng 20, tích \(-8000\); đó là cách tìm hai nhân tử. Loại \(n=-100\) vì năng suất phải dương. Nhận \(n=80\).</p>
      <p><strong>Bước 3. Thử lại bằng số ngày.</strong> Kế hoạch \(400/80=5\) ngày, thực tế \(400/(80+20)=4\) ngày. Chênh đúng 1 ngày, nên đáp số là <strong>80 sản phẩm mỗi ngày theo kế hoạch</strong>.</p>
    </section>

    <section>
      <h3>Bài III.2 · Tách nợ gốc và tiền lãi</h3>
      <p><strong>Bước 1. Biểu diễn hai khoản vay.</strong> Gọi \(u\) (triệu đồng) là vốn vay ngân hàng A ở mức 8%, với \(0&lt;u&lt;600\). Ngân hàng B cho vay \(600-u\) triệu ở mức 9%.</p>
      <p><strong>Bước 2. Cộng tiền lãi sau 12 tháng.</strong> 12 tháng là một năm, khớp với đơn vị lãi suất. Tổng lãi là 50 triệu, không phải 650 triệu gồm cả vốn:</p>
      \[\begin{aligned}
      0{,}08u+0{,}09(600-u)&=50\\
      54-0{,}01u&=50\\
      0{,}01u&=4\quad\Rightarrow\quad u=400.
      \end{aligned}\]
      <p><strong>Bước 3. Tìm phần còn lại và kiểm tra.</strong> Vay A 400 triệu, vay B \(600-400=200\) triệu. Lãi lần lượt là 32 và 18 triệu, cộng đúng 50 triệu.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Bề rộng thành giếng không phải bán kính ngoài</h3>
      ${g9SolutionFigure("phucDong903Well", "OU = 0,7 m là bán kính miệng giếng; UV = 0,3 m là bề rộng thành. Phần tô màu nằm giữa hai đường tròn đồng tâm.")}
      <p><strong>Bước 1. Đo từ tâm đến mép ngoài.</strong> Từ O ra V phải đi qua U, nên \(OV=OU+UV=0{,}7+0{,}3=1\) m. Không lấy 0,3 m làm bán kính.</p>
      <p><strong>Bước 2. Tính hiệu diện tích.</strong> Thành giếng là hình tròn ngoài bỏ đi miệng giếng, không phải hình tròn có bán kính bằng bề dày thành:</p>
      \[S=\pi(1^2-0{,}7^2)\approx3{,}14\cdot0{,}51=1{,}6014\;\text{m}^2.\]
      <p>Đề yêu cầu làm tròn đến hàng phần mười, nên giữ một chữ số sau dấu phẩy: <strong>1,6 m²</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Từ hai tiếp tuyến đến trực tâm</h3>
      ${g9SolutionFigure("phucDong903Tangents", "Hai góc vuông tại A và B cho đường tròn nét đứt đường kính OM. H là chân đường cao từ A xuống OM.")}
      <h4>a) Nhìn hai góc vuông để tìm đường kính</h4>
      <p><strong>Bắt đầu từ đâu?</strong> M nằm ngoài đường tròn tâm O. Muốn tìm một đường tròn khác qua O và M, hãy xem hai tiếp điểm nhìn đoạn OM dưới góc nào.</p>
      <p>Do \(MA,MB\) là các tiếp tuyến, \(OA\perp MA\) và \(OB\perp MB\), nên \(\angle OAM=\angle OBM=90^\circ\). Hai góc này cùng nhìn đoạn OM dưới góc vuông. Vậy A, B thuộc đường tròn đường kính OM, cùng với hai đầu O, M. Tâm là <strong>trung điểm OM</strong>, bán kính là <strong>\(OM/2\)</strong>.</p>
      <h4>b) Chứng minh vuông góc trước, rồi mới lập hệ thức</h4>
      <p><strong>Bước 1. Tìm đường trung trực.</strong> \(MA=MB\) (hai tiếp tuyến từ M) và \(OA=OB\) (hai bán kính). Vậy O, M đều cách đều A và B, nên OM là đường trung trực AB. Do đó \(OM\perp AB\) tại H.</p>
      <p><strong>Bước 2. Tìm cặp tam giác cho tích cần chứng minh.</strong> Ta muốn có \(OH\cdot OM=OA^2\), tức \(OH/OA=OA/OM\). Trong tam giác OAM vuông tại A, AH là đường cao. Hai tam giác OHA và OAM đồng dạng: góc O chung, góc vuông tại H tương ứng với góc vuông tại A. Vậy:</p>
      \[\frac{OH}{OA}=\frac{OA}{OM}\quad\Rightarrow\quad OH\cdot OM=OA^2=R^2.\]
      <h4>c) Tìm hai đường cao để suy ra đường cao thứ ba</h4>
      ${g9SolutionFigure("orthocenter", "Tô theo nét đứt tam giác MQN. Đường cao từ N đi qua K và O; đường cao từ Q đi qua B và O. Cần chứng minh MQ song song OA để nhận ra đường cao thứ nhất.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cần chứng minh \(MO\perp QN\). Hãy coi MO là ứng viên cho đường cao từ M của tam giác MQN. Nếu O là giao điểm hai đường cao còn lại, ta không phải tính góc giữa MO và QN.</p></div>
      <p><strong>Bước 1. Chứng minh MQ song song OA.</strong> Vì AC là đường kính nên \(BC\perp AB\). Ý b cho \(OM\perp AB\); do đó \(BC\parallel OM\). Để thấy vị trí K, kẻ đường qua M song song OA, cắt đường vuông góc với AC qua O tại \(K'\). Tứ giác \(OAMK'\) là hình chữ nhật: \(AM\parallel OK'\), \(OA\parallel MK'\), và \(OA\perp AM\). Vậy \(OK'=AM\).</p>
      <p>Hai tam giác vuông \(COK'\) và \(OAM\) có \(CO=OA=R\) và \(OK'=AM\), nên bằng nhau. Vì các tia CO và OA cùng hướng, và \(K',M\) cùng phía đối với AC, góc bằng nhau \(\angle OCK'=\angle AOM\) cho \(CK'\parallel OM\). Đường CK′ vì vậy trùng với đường BC qua C. Do K′ cũng thuộc đường vuông góc với AC qua O, ta có \(K'=K\). Suy ra \(MK\parallel OA\), nên \(MQ\parallel OA\).</p>
      <p><strong>Bước 2. Đọc hai cặp đường vuông góc trên hình.</strong></p>
      <ul>
        <li>\(ON\perp OA\) theo cách dựng, \(MQ\parallel OA\) theo bước 1. Vậy \(ON\perp MQ\): đây là đường cao từ N.</li>
        <li>\(QO\) nằm trên đường thẳng OB, \(MN\) nằm trên tiếp tuyến MB. Vì \(OB\perp MB\), ta có \(QO\perp MN\): đây là đường cao từ Q.</li>
      </ul>
      <p><strong>Bước 3. Kết luận bằng trực tâm.</strong> Hai đường cao cắt nhau tại O, nên O là trực tâm. Đường cao từ M đi qua O, do đó <strong>\(MO\perp QN\)</strong>.</p>
      <div class="warn"><p><strong>Lưu ý về hình suy biến.</strong> Đề ngầm cần tam giác MQN không suy biến. Nếu \(AM=R\), từ hình chữ nhật trên có \(OK=R\) và \(MK\perp OK\), nên MK là tiếp tuyến thứ hai và \(K=B\). Khi ấy \(N=Q=B\); hai điểm trùng nhau không xác định được đường thẳng QN.</p></div>
    </section>

    <section>
      <h3>Bài V · Chọn mức giảm để doanh thu lớn nhất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giảm giá làm giá vé giảm nhưng số khách tăng. Không tối đa hóa riêng một đại lượng; doanh thu là <em>giá mỗi người nhân số người</em>.</p></div>
      <p><strong>Bước 1. Gọi \(k\) là số lần giảm 100 nghìn đồng.</strong> Số \(k\) nguyên không âm. Tính bằng triệu đồng, mỗi lần giảm \(0{,}1\) triệu. Sau k lần, giá còn \(2-0{,}1k\) và số người ước tính là \(200+20k\). Giá dương đòi hỏi \(k&lt;20\).</p>
      <p><strong>Bước 2. Viết doanh thu thành một số cố định trừ một bình phương.</strong> Khi khai triển, hai hạng bậc nhất là \(40k\) và \(-20k\), còn hạng bậc hai là \(-2k^2\):</p>
      \[\begin{aligned}
      D(k)&=(2-0{,}1k)(200+20k)\\
          &=400+20k-2k^2\\
          &=400-2(k^2-10k)\\
          &=450-2(k-5)^2.
      \end{aligned}\]
      <p>Ở dòng cuối, dùng \(k^2-10k=(k-5)^2-25\); nhân \(-2\) với \(-25\) làm phần cố định tăng 50.</p>
      <p><strong>Bước 3. Tìm lúc đạt cận và trả lời đúng câu hỏi.</strong> Vì \((k-5)^2\ge0\), doanh thu không vượt quá 450 triệu. \(k=5\) hợp lệ và làm phần trừ bằng 0. Giá mới là <strong>\(2-0{,}1\cdot5=1{,}5\) triệu đồng/người</strong>. Kiểm tra: 300 người trả 1,5 triệu cho đúng 450 triệu doanh thu.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Nếu \(t=\sqrt{x}\) và \((t-6)^2\le0\), tìm \(x\) và giải thích vì sao chỉ có một giá trị.</li>
        <li>Miệng giếng bán kính 1 m, thành rộng 0,2 m. Hãy tìm bán kính ngoài và tính diện tích thành theo \(\pi\).</li>
        <li>Doanh thu là \(320-5(k-4)^2\) với \(k\) nguyên từ 0 đến 10. Chọn \(k\) nào và nêu doanh thu lớn nhất?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Bình phương phải bằng 0 nên \(t=6\). Vì \(x=t^2\), nhận \(x=36\), không phải 6.</li>
          <li>Bán kính ngoài \(1+0{,}2=1{,}2\) m. Diện tích vành khuyên là \(\pi(1{,}2^2-1^2)=0{,}44\pi\;\text{m}^2\).</li>
          <li>Chọn \(k=4\) để phần bị trừ bằng 0. Giá trị 4 hợp lệ nên doanh thu đúng bằng cận trên 320.</li>
        </ol>
      </details>
    </section>
  `;
}
