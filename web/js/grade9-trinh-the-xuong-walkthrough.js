// Đề giữa kỳ I THCS Trịnh Thế Xương. Chỉ hiển thị sau ảnh đề gốc.
function g9TrinhTheXuongWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Trịnh Thế Xương</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa bài, đọc phần <strong>Bắt đầu từ đâu?</strong>, thử tự viết bước tiếp theo rồi đối chiếu. Ở bài hình, chỉ ra dữ kiện nào cho phép em viết mỗi góc vuông, cặp đường song song hay đẳng thức.</p>

    <section>
      <h3>Bài I.a · Dùng dạng tích có sẵn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế trái đã là một tích và vế phải bằng 0. Không cần khai triển thành phương trình bậc hai.</p></div>
      <p>Tích bằng 0 khi <em>ít nhất một</em> thừa số bằng 0. Giải hai phương trình nhỏ:</p>
      \[2x-1=0\quad\text{hoặc}\quad x+5=0
        \qquad\Longrightarrow\qquad x=\tfrac12\quad\text{hoặc}\quad x=-5.\]
      <p><strong>Tự kiểm tra:</strong> Với \(x=\tfrac12\), thừa số thứ nhất bằng 0; với \(x=-5\), thừa số thứ hai bằng 0. Chia ngay hai vế cho \(x+5\) sẽ làm mất nghiệm \(-5\).</p>
    </section>

    <section>
      <h3>Bài I.b · Ghi điều kiện rồi mới khử mẫu</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Mẫu \(x^2-1\) là hiệu hai bình phương: \((x-1)(x+1)\). Đây cũng là mẫu chung của ba phân thức.</p></div>
      <p><strong>Bước 1. Loại giá trị làm mẫu bằng 0.</strong> Điều kiện xác định là \(x\ne1\) và \(x\ne-1\).</p>
      <p><strong>Bước 2. Nhân cả hai vế với mẫu chung.</strong> Mẫu chung khác 0 theo điều kiện. Nhớ dấu trừ đứng trước toàn bộ tích \(x(x-1)\):</p>
      \[\begin{aligned}
      (x+1)(x+1)-x(x-1)&=2x+5\\
      x^2+2x+1-x^2+x&=2x+5\\
      3x+1&=2x+5\\
      x&=4.
      \end{aligned}\]
      <p><strong>Bước 3. Đối chiếu điều kiện.</strong> \(4\ne\pm1\), nên nhận <strong>\(x=4\)</strong>. Thử lại: \(5/3-4/5=13/15\), đúng bằng vế phải.</p>
    </section>

    <section>
      <h3>Bài I.c · Cộng hai phương trình để khử y</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hệ số của y là 3 và −3. Cộng hai vế tương ứng thì y biến mất ngay.</p></div>
      \[\begin{cases}x+3y=5,\\4x-3y=10\end{cases}
        \quad\Longrightarrow\quad 5x=15\quad\Longrightarrow\quad x=3.\]
      <p>Thế vào phương trình đầu: \(3+3y=5\), nên \(y=\tfrac23\). Vậy <strong>\((x;y)=(3;\tfrac23)\)</strong>. Thử phương trình còn lại: \(4\cdot3-3\cdot\tfrac23=12-2=10\).</p>
    </section>

    <section>
      <h3>Bài I.d · Bỏ ngoặc, rồi tạo hai hệ số đối nhau</h3>
      <p><strong>Bước 1. Đưa hệ về dạng dễ so sánh.</strong> Ta có \(5(x-2)=5x-10\), còn \(-4(4-y)=-16+4y\). Chuyển hằng số sang phải:</p>
      \[\begin{cases}5x+3y=19,\\3x+4y=18.\end{cases}\]
      <p><strong>Bước 2. Chọn ẩn để khử.</strong> Chọn y vì có thể đưa 3 và 4 về cùng 12. Nhân phương trình trên với 4 và phương trình dưới với 3:</p>
      \[\begin{cases}20x+12y=76,\\9x+12y=54.\end{cases}\]
      <p>Lấy phương trình trên trừ phương trình dưới: \(11x=22\), suy ra \(x=2\). Thế vào \(5x+3y=19\) được \(3y=9\), nên \(y=3\).</p>
      <p><strong>Tự kiểm tra trong đề gốc:</strong> \(5(2-2)+3\cdot3=9\) và \(3\cdot2-4(4-3)=2\). Vậy hệ có nghiệm <strong>\((2;3)\)</strong>.</p>
    </section>

    <section>
      <h3>Bài II.1 · Đếm số bông và tính tiền bằng hai phương trình</h3>
      <p><strong>Bước 1. Chọn ẩn và đơn vị.</strong> Gọi \(x,y\) lần lượt là số bông hồng và bông cúc, đều là số nguyên dương. Tính tiền theo nghìn đồng thì một bông hồng giá 8, một bông cúc giá 6:</p>
      \[\begin{cases}x+y=25,\\8x+6y=180.\end{cases}\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu cả 25 bông đều là hoa cúc, chúng chỉ tốn \(6\cdot25=150\) nghìn đồng. Mỗi bông hồng thay cho một bông cúc làm tăng 2 nghìn đồng. Đó là lý do ta lấy phương trình tiền trừ 6 lần phương trình số bông.</p></div>
      <p><strong>Bước 2. Khử y.</strong> \((8x+6y)-(6x+6y)=180-150\), nên \(2x=30\). Do đó \(x=15\), \(y=25-15=10\).</p>
      <p><strong>Bước 3. Thử cả hai dữ kiện.</strong> \(15+10=25\) bông và \(8\cdot15+6\cdot10=180\) nghìn đồng. Vậy người đó mua <strong>15 bông hồng và 10 bông cúc</strong>.</p>
    </section>

    <section>
      <h3>Bài II.2 · Phân biệt vận tốc lúc gặp nhau và vận tốc giả định</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai xe chạy về phía nhau nên khi gặp, <em>tổng quãng đường</em> bằng 200 km. Còn dữ kiện “nếu tăng, giảm” chỉ để lập phương trình thứ hai, không dùng để tính quãng đường đã đi.</p></div>
      <p><strong>Bước 1. Viết phương trình theo chuyển động thực tế.</strong> Gọi \(x,y\) lần lượt là vận tốc ô tô và xe máy (km/h). Ta có \(x&gt;0\), \(y&gt;5\) để sau khi giảm 5 km/h xe máy vẫn chạy. Trong 2 giờ, hai xe đi được \(2x\) và \(2y\) km, nên \(2x+2y=200\), tức \(x+y=100\).</p>
      <p><strong>Bước 2. Viết phương trình theo giả thiết thay đổi.</strong> Lấy <em>vận tốc mới</em> của ô tô bằng 2 lần <em>vận tốc mới</em> của xe máy:</p>
      \[x+10=2(y-5)=2y-10\quad\Longrightarrow\quad x-2y=-20.\]
      <p><strong>Bước 3. Giải và kiểm tra.</strong> Lấy \(x+y=100\) trừ \(x-2y=-20\), được \(3y=120\). Vậy xe máy chạy <strong>40 km/h</strong> và ô tô chạy <strong>60 km/h</strong>. Hai xe đi \(80+120=200\) km; nếu đổi vận tốc thì \(60+10=70=2(40-5)\).</p>
    </section>

    <section>
      <h3>Bài III · Chọn tan vì biết cạnh kề và cần cạnh đối</h3>
      ${g9SolutionFigure("trinhFlagpole", "Cột cờ AH vuông góc mặt đất BH. Tại góc B = 68°, AH là cạnh đối và BH = 5 m là cạnh kề.")}
      <p><strong>Bước 1. Nhìn từ góc B.</strong> Tam giác AHB vuông tại H. Ta cần AH (cạnh đối) và đã có BH (cạnh kề); không biết cạnh huyền AB, nên chọn tang chứ không chọn sin hay cos.</p>
      <p><strong>Bước 2. Lập công thức rồi bấm máy ở chế độ độ (DEG).</strong></p>
      \[\tan 68^\circ=\frac{AH}{BH}
        \quad\Longrightarrow\quad AH=5\tan 68^\circ\approx12{,}375\ \text{m}.\]
      <p>Làm tròn đến hàng phần mười, cột cờ cao khoảng <strong>12,4 m</strong>. Kết quả lớn hơn 5 m là hợp lý vì \(68^\circ&gt;45^\circ\), cạnh đối dài hơn cạnh kề.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Chọn tam giác vuông phù hợp với từng đoạn</h3>
      ${g9SolutionFigure("trinhHeight", "Tính AB, BC trong tam giác ABC vuông tại A. Tính AH trong tam giác AHC vuông tại H; góc ACH bằng 30° vì H nằm trên BC.")}
      <p><strong>Bước 1. Tính AB từ cạnh đối và cạnh kề góc B.</strong> Trong tam giác ABC, \(\tan B=AC/AB\), nên:</p>
      \[AB=\frac{7}{\tan60^\circ}=\frac{7}{\sqrt{3}}\approx4{,}0\ \text{cm}.\]
      <p><strong>Bước 2. Tính BC mà không dùng số AB đã làm tròn.</strong> AC đối diện góc B, BC là cạnh huyền nên \(\sin B=AC/BC\):</p>
      \[BC=\frac{7}{\sin60^\circ}=\frac{14}{\sqrt{3}}\approx8{,}1\ \text{cm}.\]
      <p><strong>Bước 3. Đổi sang tam giác AHC.</strong> Góc C bằng \(90^\circ-60^\circ=30^\circ\). Lúc này AC là cạnh huyền, AH đối diện góc ACH. Do đó \(AH=AC\sin30^\circ=7\cdot\tfrac12=\mathbf{3{,}5\ \text{cm}}\). Mỗi đoạn chỉ làm tròn khi ghi kết quả cuối.</p>
    </section>

    <section>
      <h3>Bài IV.2 · Nối hai tam giác bằng đoạn AH</h3>
      ${g9SolutionFigure("trinhProjections", "M và N là hình chiếu của H trên AB và AC. Đoạn AH là cạnh huyền của cả AMH lẫn ANH, nhưng là cạnh góc vuông của AHB.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong tam giác AHB vuông tại H, HM là đường cao xuống cạnh huyền AB. Còn ở hệ thức có \(\sin^2 B\), hãy tìm hai tỉ số cùng bằng \(\sin B\) sao cho khi nhân lại, AH triệt tiêu.</p></div>
      <h4>a) Vì sao \(AM\cdot AB=AH^2\)?</h4>
      <p>Hai tam giác AMH và AHB cùng có góc tại A (tia AM trùng tia AB); hai góc tại M và H lần lượt vuông. Vậy \(\triangle AMH\sim\triangle AHB\) theo thứ tự đỉnh tương ứng, cho:</p>
      \[\frac{AM}{AH}=\frac{AH}{AB}\quad\Longrightarrow\quad AM\cdot AB=AH^2.\]
      <h4>b) Vì sao \(HN=AB\sin^2 B\)?</h4>
      <p><strong>Bước 1. Tìm góc B trong tam giác ANH.</strong> Trong tam giác AHB, \(\angle BAH=90^\circ-B\). Vì \(\angle BAN=90^\circ\), nên \(\angle HAN=90^\circ-\angle BAH=B\).</p>
      <p><strong>Bước 2. Viết tỉ số sin ở hai tam giác.</strong> Trong AHB, \(\sin B=AH/AB\). Trong ANH, \(\sin\angle HAN=HN/AH\). Cùng là sin của một góc, nên:</p>
      \[\sin^2 B=\frac{AH}{AB}\cdot\frac{HN}{AH}=\frac{HN}{AB}.
        \qquad\text{Vậy }HN=AB\sin^2 B.\]
      <p><strong>Mẹo kiểm tra:</strong> \(\sin^2 B\) không có đơn vị, nên vế phải mang đơn vị độ dài như HN. Ký hiệu \(\sin^2 B\) là \((\sin B)^2\), không phải \(\sin(2B)\).</p>
    </section>

    <section>
      <h3>Bài IV.3 · Dùng đường trung bình để chuyển bài toán về trực tâm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không có sẵn tam giác vuông nào chứa cả AI và CK. Hãy tìm một đường <em>song song với CK</em> rồi chứng minh đường đó vuông góc với AI. Điều kiện \(NK=BM\) giúp tạo hình bình hành.</p></div>
      <h4>Bước 1. Tìm đường song song với CK</h4>
      ${g9SolutionFigure("trinhMidline", "AKHB là hình bình hành. Hai đường chéo AH và KB cắt nhau tại trung điểm O. Nối O với trung điểm E của BC để được đường trung bình OE trong tam giác BKC.")}
      <p>AMHN là hình chữ nhật vì có góc vuông tại A, M, N. Do đó \(HN\parallel AB\) và \(HN=AM\). Vì K nằm trên tia đối của tia NH, N ở giữa H và K. Suy ra:</p>
      \[KH=KN+NH=BM+AM=AB,\qquad KH\parallel AB.\]
      <p>Tứ giác AKHB có hai cạnh đối KH và AB vừa song song vừa bằng nhau, nên là hình bình hành. Gọi O là trung điểm AH; hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường, nên O cũng là trung điểm BK. Lấy E là trung điểm BC. Trong tam giác BKC, đoạn OE nối hai trung điểm, nên <strong>\(OE\parallel CK\)</strong>.</p>
      <h4>Bước 2. Chứng minh MN vuông góc với AE</h4>
      ${g9SolutionFigure("trinhOrthocenter", "Xét tam giác AIE. Đường cao từ A đi qua H, đường cao từ I đi qua F, và hai đường cao cắt nhau tại O. Nối E với O để có đường cao thứ ba.")}
      <p>Trong tam giác ABC vuông tại A, E là trung điểm cạnh huyền, nên \(EA=EB\). Suy ra \(\angle BAE=\angle ABE=B\). Mặt khác, trong hình chữ nhật AMHN, \(AN=MH\). Hai tam giác vuông AMN và MAH có các cạnh góc vuông tương ứng bằng nhau (cạnh AM chung), nên \(\angle AMN=\angle MAH\).</p>
      <p>Gọi F là giao điểm của tia AE với MN. Tia AE nằm trong góc MAN nên cắt cạnh MN của tam giác AMN. Trong tam giác AMF:</p>
      \[\angle MAF+\angle AMF=\angle BAE+\angle MAH
        =B+(90^\circ-B)=90^\circ.\]
      <p>Vì vậy góc AFM vuông, tức <strong>\(MN\perp AE\)</strong>.</p>
      <h4>Bước 3. Nhận ra hai đường cao của tam giác AIE</h4>
      <ul>
        <li>\(AH\perp BC\), mà I và E đều nằm trên đường BC. Do đó AH là đường cao kẻ từ A đến đường thẳng IE.</li>
        <li>\(IF\) nằm trên MN và \(MN\perp AE\). Do đó IF là đường cao kẻ từ I đến đường thẳng AE.</li>
      </ul>
      <p>O là trung điểm AH và cũng thuộc MN vì AH và MN là hai đường chéo của hình chữ nhật AMHN. Vậy O là giao điểm hai đường cao, tức trực tâm của tam giác AIE. Đường cao thứ ba đi qua E và O, nên \(EO\perp AI\). Kết hợp với \(OE\parallel CK\), suy ra <strong>\(AI\perp CK\)</strong>.</p>
      <p><strong>Điều cần nhớ:</strong> O có hai vai trò: trong hình bình hành, O là trung điểm BK; trong hình chữ nhật, O nằm trên MN. Cả hai đều xuất phát từ cùng một cách chọn: O là trung điểm AH.</p>
    </section>

    <section>
      <h3>Bài V · Ghép hai giới hạn để chứng minh lãi cao nhất</h3>
      <p><strong>Bước 1. Đặt ẩn theo đơn vị 100 m².</strong> Gọi \(x,y\) là diện tích trồng đậu và cà tính theo đơn vị 100 m². Chẳng hạn \(x=6\) nghĩa là trồng \(600\) m² đậu. Diện tích có thể không dùng hết, nên viết \(x+y\le8\); nếu dùng hết thì dấu bằng xảy ra. Giới hạn 90 công cho \(10x+15y\le90\), tức \(2x+3y\le18\). Tiền lãi là \(T=7x+9y\) triệu đồng.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cà cho nhiều lãi hơn trên cùng diện tích nhưng cũng tốn nhiều công hơn. Vì vậy phải dùng cả hai giới hạn. Tìm hệ số dương để ghép vế trái của hai giới hạn thành đúng \(7x+9y\).</p></div>
      <p><strong>Bước 2. Tìm hệ số nhân thay vì đoán.</strong> Viết \(T=u(x+y)+v(2x+3y)\). So hệ số của x và y: \(u+2v=7\) và \(u+3v=9\). Trừ hai phương trình cho \(v=2\), rồi \(u=3\). Cả hai đều dương, nên:</p>
      \[T=3(x+y)+2(2x+3y)\le3\cdot8+2\cdot18=60.\]
      <p><strong>Bước 3. Tìm phương án đạt cận.</strong> Vì hai hệ số nhân đều dương, muốn đạt 60 thì phải vừa dùng hết 800 m² vừa dùng đủ 90 công. Lấy \(2x+3y=18\) trừ hai lần \(x+y=8\), được \(y=2\), rồi \(x=6\).</p>
      <p><strong>Kiểm tra rồi kết luận:</strong> Trồng <strong>600 m² đậu và 200 m² cà</strong> dùng đúng 800 m² và \(10\cdot6+15\cdot2=90\) công. Lãi \(7\cdot6+9\cdot2=60\) triệu đồng, bằng cận trên, nên đây là <strong>mức lãi cao nhất</strong>.</p>
    </section>

    <section>
      <h3>Tự luyện trước khi xem đáp án</h3>
      <ol>
        <li>Giải \(\dfrac{1}{x-2}+\dfrac{1}{x+2}=\dfrac{4}{x^2-4}\). Vì sao không được nhận giá trị tìm được sau khi khử mẫu?</li>
        <li>Một cây thẳng đứng có bóng dài 8 m. Tia nắng hợp với mặt đất góc \(35^\circ\). Cây cao bao nhiêu mét (làm tròn đến hàng phần mười)?</li>
        <li>Giữ nguyên Bài V nhưng chỉ có 85 công. Dùng lại cách ghép hai giới hạn để tìm diện tích mỗi loại và lãi cao nhất.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Điều kiện \(x\ne\pm2\). Nhân với \((x-2)(x+2)\) được \((x+2)+(x-2)=4\), suy ra \(x=2\). Giá trị này bị loại nên phương trình vô nghiệm.</li>
          <li>Chiều cao là cạnh đối, bóng là cạnh kề, nên chiều cao bằng \(8\tan35^\circ\approx5{,}6\) m.</li>
          <li>Giới hạn công đổi thành \(2x+3y\le17\); do đó \(T\le3\cdot8+2\cdot17=58\) triệu đồng. Giải \(x+y=8\), \(2x+3y=17\) được \(x=7,y=1\). Kiểm tra \(70+15=85\) công. Vậy trồng 700 m² đậu và 100 m² cà để lãi 58 triệu đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
