// Mã đề 901: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9PhucDong901Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phúc Đồng, mã 901</h2>
    <p>Đặt bài làm bên cạnh lời giải. Trước khi đọc phần tính, hãy thử viết bước đầu trên giấy. Nếu đáp án khác, tìm dòng đầu tiên em làm khác: đó là chỗ cần sửa, không phải chỉ là con số cuối.</p>

    <section>
      <h3>Bài I.1 · Gom các căn có cùng phần dưới dấu căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 20, 45 và 80 đều chia hết cho 5. Sau khi tách 5, phần còn lại lần lượt là 4, 9 và 16, đều là số chính phương.</p></div>
      <p><strong>Bước 1. Đưa về cùng căn \(\sqrt5\).</strong> \(\sqrt{20}=2\sqrt5\), \(\sqrt{45}=3\sqrt5\), \(\sqrt{80}=4\sqrt5\).</p>
      <p><strong>Bước 2. Nhân cả các hệ số đứng ngoài căn.</strong> Ta có \(\tfrac13\cdot3=1\), còn \(0{,}75\cdot4=3\). Vì hạng cuối mang dấu trừ:</p>
      \[A=2\sqrt5+\sqrt5-3\sqrt5=(2+1-3)\sqrt5=0.\]
      <p><strong>Tự kiểm tra:</strong> Hai phần đầu cộng đúng bằng phần bị trừ. Em chỉ cộng trừ các hệ số, không cộng trừ những số dưới dấu căn.</p>
    </section>

    <section>
      <h3>Bài I.2 · Rút gọn các căn trước khi giải phương trình</h3>
      <p><strong>Bước 1. Ghi điều kiện.</strong> Vì \(4x-4=4(x-1)\) và \(9x-9=9(x-1)\), cả ba căn xác định khi \(x-1\ge0\), tức \(x\ge1\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả ba căn cùng chứa \(x-1\). Đặt \(u=\sqrt{x-1}\ge0\). Hai căn còn lại là \(2u\) và \(3u\), vì \(\sqrt4=2\) và \(\sqrt9=3\).</p></div>
      <p><strong>Bước 2. Thay vào mà không bỏ sót hệ số.</strong></p>
      \[\begin{aligned}
      2u-\tfrac14\cdot2u+\tfrac12\cdot3u&=3\\
      (2-\tfrac12+\tfrac32)u&=3\\
      3u&=3\quad\Rightarrow\quad u=1.
      \end{aligned}\]
      <p><strong>Bước 3. Quay lại ẩn \(x\).</strong> \(\sqrt{x-1}=1\) nên \(x-1=1\), tức \(x=2\). Giá trị này thỏa điều kiện. Thử lại: ba căn lần lượt là 1, 2, 3; vế trái là \(2-\tfrac12+\tfrac32=3\).</p>
    </section>

    <section>
      <h3>Bài I.3 · Bỏ mẫu mà không đổi chiều</h3>
      <p><strong>Bước 1. Chọn bội chung dương.</strong> Nhân hai vế với 22: mẫu 2 để lại hệ số 11, mẫu 11 để lại hệ số 2. Vì \(22&gt;0\), chiều bất phương trình không đổi.</p>
      \[\begin{aligned}
      11(2-x)&\le 2(5x+4)\\
      22-11x&\le 10x+8\\
      14&\le21x\quad\Rightarrow\quad x\ge\tfrac23.
      \end{aligned}\]
      <p><strong>Bước 2. Đọc nghiệm theo chiều quen thuộc.</strong> \(\tfrac23\le x\) cũng chính là \(x\ge\tfrac23\): khi đổi vị trí hai vế, phải viết ký hiệu quay sang phía kia. Thử \(x=\tfrac23\), hai vế của đề đều bằng \(\tfrac23\), nên lấy cả mốc này.</p>
    </section>

    <section>
      <h3>Bài II.1 · Tính giá trị của A tại \(x=16\)</h3>
      <p>Trước khi thay, kiểm tra \(16\ge0\) và 16 không phải 4 hay 9. Dùng căn bậc hai số học \(\sqrt{16}=4\), không dùng \(-4\):</p>
      \[A=\frac{\sqrt{16}-2}{\sqrt{16}-3}=\frac{4-2}{4-3}=2.\]
    </section>

    <section>
      <h3>Bài II.2 · Nhìn mẫu để chọn cách quy đồng B</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(x-4\) là hiệu hai bình phương: \(x-4=(\sqrt x-2)(\sqrt x+2)\). Hai nhân tử xuất hiện đúng ở hai mẫu còn lại. Đặt \(t=\sqrt x\) để thấy rõ cần nhân thêm gì.</p></div>
      <p><strong>Bước 1. Đổi mẫu, giữ điều kiện.</strong> Từ \(x\ge0,\ x\ne4,9\), ta có \(t\ge0,\ t\ne2,3\). Mẫu chung là \((t-2)(t+2)\). Phân thức \(3/(t+2)\) thiếu \(t-2\), còn \(t/(t-2)\) thiếu \(t+2\); nhân <em>cả tử lẫn mẫu</em> với nhân tử còn thiếu:</p>
      \[B=\frac{-9t+10+3(t-2)+t(t+2)}{(t-2)(t+2)}.\]
      <p><strong>Bước 2. Khai triển tử rồi tìm nhân tử chung với mẫu.</strong></p>
      \[\begin{aligned}
      &-9t+10+3t-6+t^2+2t\\
      &\qquad=t^2-4t+4=(t-2)^2.
      \end{aligned}\]
      <p><strong>Bước 3. Khử đúng một nhân tử \(t-2\).</strong> Được phép chia cả tử và mẫu vì \(t\ne2\):</p>
      \[B=\frac{(t-2)^2}{(t-2)(t+2)}=\frac{t-2}{t+2}=\frac{\sqrt x-2}{\sqrt x+2}.\]
      <p><strong>Tự kiểm tra dấu:</strong> Chọn \(x=0\), được phép. Biểu thức ban đầu cho \(10/(-4)+3/2=-1\); biểu thức rút gọn cho \((-2)/2=-1\). Thử số giúp phát hiện sai dấu, nhưng phép quy đồng ở trên mới là chứng minh.</p>
    </section>

    <section>
      <h3>Bài II.3 · Chia hai biểu thức rồi giải bất phương trình</h3>
      <p><strong>Bước 1. Kiểm tra số chia.</strong> \(A=(t-2)/(t-3)\) xác định vì \(t\ne3\), và khác 0 vì \(t\ne2\). Chia cho A là nhân với nghịch đảo:</p>
      \[P=\frac{t-2}{t+2}\cdot\frac{t-3}{t-2}=\frac{t-3}{t+2}.\]
      <p><strong>Bước 2. Xét dấu mẫu trước khi nhân.</strong> \(t\ge0\) nên \(2(t+2)&gt;0\); nhân hai vế với số này không đổi chiều:</p>
      \[\frac{t-3}{t+2}&lt;\frac12\quad\iff\quad 2t-6&lt;t+2\quad\iff\quad t&lt;8.\]
      <p><strong>Bước 3. Trả về \(x\) và đối chiếu đề gốc.</strong> \(0\le t&lt;8\) nên \(0\le x=t^2&lt;64\). Loại \(x=4,9\) theo điều kiện. Giá trị 0 được lấy; 64 không được lấy vì khi đó \(P=1/2\), không nhỏ hơn.</p>
      <div class="memory"><p><strong>Kết luận:</strong> \(0\le x&lt;64\), với \(x\ne4,9\). Nhớ ghi điều kiện lúc đầu và dùng lại khi kết luận, kể cả khi các mẫu cũ đã được khử hết.</p></div>
    </section>

    <section>
      <h3>Bài III.1 · Dịch “về lâu hơn đi” thành phép trừ</h3>
      <p><strong>Bước 1. Đặt ẩn theo câu hỏi.</strong> Gọi \(s&gt;0\) là độ dài AB (km). Cả hai lượt cùng quãng đường \(s\), nhưng lượt đi chạy 15 km/h, lượt về 12 km/h.</p>
      <p><strong>Bước 2. Tính thời gian từng lượt.</strong> Dùng thời gian bằng quãng đường chia vận tốc: đi hết \(s/15\) giờ, về hết \(s/12\) giờ. Đổi 45 phút thành \(3/4\) giờ để khớp đơn vị, rồi lấy thời gian <em>về trừ đi</em> thời gian đi:</p>
      \[\frac{s}{12}-\frac{s}{15}=\frac34.\]
      <p><strong>Bước 3. Giải và thử lại.</strong> Nhân 60 được \(5s-4s=45\), tức \(s=45\) km. Thử: lượt đi hết 3 giờ; lượt về hết \(45/12=3{,}75\) giờ, tức 3 giờ 45 phút. Chênh đúng 45 phút.</p>
    </section>

    <section>
      <h3>Bài III.2 · Tìm giá niêm yết, không phải giá đã giảm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tivi giảm 20% nghĩa là bác Hà <em>trả 80%</em> giá niêm yết. Máy giặt giảm 25% nghĩa là trả 75%. Con số 22 triệu là tổng tiền phải trả, không phải tổng tiền giảm.</p></div>
      <p><strong>Bước 1. Gọi ẩn theo đề hỏi.</strong> Gọi \(u,v&gt;0\) lần lượt là giá niêm yết tivi và máy giặt, tính bằng triệu đồng. Viết một dòng cho tổng trước giảm và một dòng cho tổng sau giảm:</p>
      \[\begin{cases}
      u+v=28{,}5,\\
      0{,}80u+0{,}75v=22.
      \end{cases}\]
      <p><strong>Bước 2. Chọn hệ số để khử \(v\).</strong> Nhân phương trình đầu với \(0{,}75\), rồi lấy phương trình thứ hai trừ đi. Hai hạng \(0{,}75v\) triệt tiêu:</p>
      \[0{,}05u=22-0{,}75\cdot28{,}5=0{,}625\quad\Rightarrow\quad u=12{,}5.\]
      <p><strong>Bước 3. Tìm giá còn lại và kiểm tra bằng tiền thực trả.</strong> \(v=28{,}5-12{,}5=16\). Tivi trả \(0{,}8\cdot12{,}5=10\) triệu; máy giặt trả \(0{,}75\cdot16=12\) triệu. Tổng đúng 22 triệu. Vậy giá <em>niêm yết</em> lần lượt là <strong>12,5 triệu và 16 triệu đồng</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Nhìn vành khuyên như hình tròn lớn bị khoét lỗ</h3>
      ${g9SolutionFigure("phucDong901Annulus", "Hai đường tròn cùng tâm O; OU = 1,5 cm, OV = 6 cm. Chỉ tính phần tô màu, không tính lỗ bên trong.")}
      <p><strong>Bước 1. Chọn hai diện tích cần trừ.</strong> Diện tích hình tròn lớn là \(\pi\cdot6^2\); diện tích lỗ là \(\pi\cdot(1{,}5)^2\). Phần cần tính bằng hiệu hai diện tích. Không lấy \(\pi(6-1{,}5)^2\) vì vành khuyên không phải một hình tròn có bán kính \(6-1{,}5\).</p>
      <p><strong>Bước 2. Thay \(\pi\approx3{,}14\), làm tròn ở cuối.</strong></p>
      \[S=\pi(36-2{,}25)\approx3{,}14\cdot33{,}75=105{,}975\;\text{cm}^2.\]
      <p>Làm tròn đến hàng đơn vị được <strong>\(106\;\text{cm}^2\)</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Hai tiếp tuyến, đường kính và hình quạt</h3>
      ${g9SolutionFigure("phucDong901Tangents", "AB và AC là hai tiếp tuyến; B, O, D thẳng hàng. E nằm trên AD nhưng không cần dùng để chứng minh các ý a–c.")}
      <h4>a) Chọn đúng đường kính, rồi xác định tâm và bán kính</h4>
      <p><strong>Bắt đầu từ đâu?</strong> A nằm ngoài đường tròn tâm O, nên đường tròn cần tìm không phải đường tròn ban đầu. Hãy tìm hai góc vuông cùng nhìn một đoạn.</p>
      <p>Vì bán kính vuông góc tiếp tuyến, \(\angle ABO=\angle ACO=90^\circ\). Hai góc tại B và C cùng nhìn đoạn AO dưới góc vuông, nên B và C nằm trên đường tròn đường kính AO. Hai đầu A và O cũng thuộc đường tròn đó. Tâm của đường tròn mới là <strong>trung điểm I của AO</strong> và bán kính là <strong>\(AO/2\)</strong>.</p>
      <h4>b) Muốn chứng minh song song, hãy tìm đường vuông góc chung</h4>
      <p><strong>Bước 1. Vì sao \(OA\perp BC\)?</strong> Hai tiếp tuyến từ A cho \(AB=AC\); hai bán kính cho \(OB=OC\). Vậy cả A và O đều cách đều B và C. Đường qua hai điểm ấy chính là đường trung trực của BC, nên \(OA\perp BC\) tại H.</p>
      <p><strong>Bước 2. Vì sao \(CD\perp BC\)?</strong> C nằm trên đường tròn có đường kính BD. Góc nội tiếp \(\angle BCD\) chắn đường kính đó nên bằng \(90^\circ\). Do OA và CD là hai đường khác nhau cùng vuông góc BC, suy ra \(OA\parallel CD\).</p>
      <h4>c) Tìm góc ở tâm trước, diện tích sau</h4>
      ${g9SolutionFigure("sector", "Phần tô màu là quạt giới hạn bởi OC, OD và cung nhỏ CD. Tia OD đối với tia OB: đừng nhầm góc của quạt với góc BOC.")}
      <p><strong>Bước 1. Dùng điều kiện độ dài để tìm một góc.</strong> \(OA=BD=2R\). Trong tam giác AOB vuông tại B, OB là cạnh kề của góc BOA, AO là cạnh huyền. Do đó \(\cos\angle BOA=OB/OA=R/(2R)=1/2\), suy ra \(\angle BOA=60^\circ\).</p>
      <p><strong>Bước 2. Đổi sang đúng góc của hình quạt.</strong> Hai tam giác OBA, OCA bằng nhau vì chúng vuông, có chung cạnh huyền OA và \(OB=OC\). Vậy \(\angle AOC=\angle BOA=60^\circ\). Vì tia OA nằm giữa OB và OC, \(\angle BOC=120^\circ\). Nhưng OD là tia đối của OB nên \(\angle COD=180^\circ-120^\circ=60^\circ\).</p>
      <p><strong>Bước 3. Lấy đúng phần của hình tròn.</strong> Góc quạt chiếm \(60/360=1/6\) vòng. Vậy diện tích quạt là <strong>\(\pi R^2/6\)</strong>.</p>
    </section>

    <section>
      <h3>Bài V · Tối ưu trang giấy: tách phần cố định khỏi phần thay đổi</h3>
      ${g9SolutionFigure("page", "Khung trong là phần chữ 384 cm², khung ngoài là trang giấy. Hai lề trái–phải cộng 4 cm vào chiều ngang; hai lề trên–dưới cộng 6 cm vào chiều dọc.")}
      <p><strong>Bước 1. Gọi ẩn cho phần chữ.</strong> Gọi \(u,v&gt;0\) lần lượt là chiều ngang và chiều dọc <em>phần chữ</em> (cm), nên \(uv=384\). Trang giấy có kích thước \(u+4\) và \(v+6\).</p>
      <p><strong>Bước 2. Khai triển để thấy phần nào thực sự thay đổi.</strong></p>
      \[S=(u+4)(v+6)=uv+6u+4v+24=408+6u+4v.\]
      <div class="idea"><p><strong>Vì sao nghĩ đến bất đẳng thức?</strong> Ta phải làm tổng \(6u+4v\) nhỏ nhất, trong khi tích \((6u)(4v)=24uv=9216\) không đổi. Hai số dương có tích cố định đạt tổng nhỏ nhất khi <em>bằng nhau</em>, không phải khi \(u=v\).</p></div>
      <p><strong>Bước 3. Chứng minh cận dưới và tìm lúc đạt cận.</strong> Từ \((\sqrt{6u}-\sqrt{4v})^2\ge0\) suy ra:</p>
      \[6u+4v\ge2\sqrt{(6u)(4v)}=192.\]
      <p>Dấu bằng xảy ra khi \(6u=4v\), hay \(v=3u/2\). Thế vào \(uv=384\): \(3u^2/2=384\), nên \(u^2=256\). Chọn \(u=16\) vì độ dài dương; khi đó \(v=24\).</p>
      <p><strong>Bước 4. Trả lời cho cả trang.</strong> Cộng hai cặp lề vào lại: ngang \(16+4=20\) cm, dọc \(24+6=30\) cm. Kiểm tra: phần chữ có diện tích \(16\cdot24=384\) và trang giấy có diện tích \(20\cdot30=600=408+192\;\text{cm}^2\), đúng bằng cận dưới. Vậy đây là kích thước tối ưu.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Rút gọn \((\sqrt x-2)^2/(x-4)\) với \(x\ge0,\ x\ne4\). Sau khi rút gọn có được nhận lại \(x=4\) không?</li>
        <li>Vẫn với hình quạt ở Bài IV.2c, nếu \(R=6\) cm thì quạt nhỏ COD có diện tích bao nhiêu theo \(\pi\)?</li>
        <li>Một khung chữ khác có diện tích 200 cm². Mỗi lề trái/phải rộng 1 cm, mỗi lề trên/dưới rộng 2 cm. Gọi chiều ngang và dọc của phần chữ là \(u,v\); tìm kích thước tối ưu của cả trang.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Phân tích mẫu \(x-4=(\sqrt x-2)(\sqrt x+2)\). Kết quả \((\sqrt x-2)/(\sqrt x+2)\), vẫn loại \(x=4\) vì mẫu ban đầu bằng 0.</li>
          <li>Góc quạt vẫn là \(60^\circ\), nên diện tích là \(\pi\cdot6^2/6=6\pi\;\text{cm}^2\).</li>
          <li>Diện tích trang là \((u+2)(v+4)=208+4u+2v\). Vì tích \((4u)(2v)=8uv\) cố định, tổng nhỏ nhất khi \(4u=2v\), tức \(v=2u\). Từ \(uv=200\) được \(u=10,v=20\). Cả trang ngang 12 cm, dọc 24 cm.</li>
        </ol>
      </details>
    </section>
  `;
}
