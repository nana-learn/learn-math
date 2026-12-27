// THPT Phùng Khắc Khoan – Thạch Thất. Source and PDF page map: exam-docs/grade-10/semester-1/README.md.
// A code combines different blocks; taking an entire answer key from another code is incorrect.
(() => {
  const course = COURSES.find(c => c.id === '10');
  const base = 'de/hk1-toan10-2025-2026/phung-khac-khoan';
  const r = String.raw;
  const part = (lesson, topic, hint, answer, explanation) => ({lesson, topic, hint, answer, explanation});
  const firstSix = {
    negation: [
      part(1, 'Phủ định mệnh đề', 'Đổi lượng từ, giữ tập số rồi phủ định dấu so sánh.', 'B',
        r`<p>Phủ định “với mọi” là “tồn tại”. Phủ định của \(x^2>0\) là \(x^2\le0\). Vì vậy chọn \(\exists x\in\mathbb R,\ x^2\le0\).</p><p>Thử \(x=0\) thấy câu ban đầu sai. Phương án D tương đương về giá trị đúng sai vì bình phương thực không âm, nhưng B là dạng phủ định trực tiếp theo quy tắc, cũng là lựa chọn trong gợi ý đáp án.</p>`),
      part(2, 'Ước tự nhiên của 12', 'Đề hỏi khẳng định sai. Ghép các cặp số có tích 12.', 'D',
        r`<p>Ba cặp là 1 và 12, 2 và 6, 3 và 4. Vậy \(A=\{1,2,3,4,6,12\}\). Mệnh đề \(4\notin A\) sai vì \(12=4\cdot3\).</p>`),
      part(31, 'Thử điểm trong nửa mặt phẳng', 'Thay lần lượt hoành độ và tung độ vào 3x − 2y.', 'A',
        r`<p>Tại \(P(2;3)\), ta có \(3\cdot2-2\cdot3=0\le1\). Tại M, N, Q, vế trái lần lượt là 5, 2, 3, đều lớn hơn 1. Chú ý trừ một số âm.</p>`),
      part(32, 'Kiểm tra đồng thời hai điều kiện', 'Điểm nằm trên biên nào bị loại? Dấu lớn hơn không nhận trường hợp bằng.', 'D',
        r`<p>Tại \(D(1;0)\) có \(x-2y=1>0\) và \(x+y=1\le1\). Các điểm A, B, C cho \(x-2y\) lần lượt là −1, −3, 0 nên đều trượt điều kiện đầu.</p>`),
      part(17, 'Côsin góc tù', 'Ghép góc 120° với góc bù quen thuộc.', 'C',
        r`<p>\(120^\circ=180^\circ-60^\circ\). Hai góc bù nhau có côsin đối nhau, nên \(\cos120^\circ=-\cos60^\circ=-1/2\). Dấu âm phù hợp với góc tù.</p>`),
      part(10, 'Độ dài và hướng', 'Độ dài có thể âm không? Vectơ có thêm thông tin gì so với đoạn thẳng?', 'C',
        r`<p>Mọi vectơ-không có độ dài 0. Độ dài của \(\overrightarrow{AB}\) là AB, không phải −AB; hai vectơ AB và BA ngược hướng. Định nghĩa vectơ cần nêu đoạn thẳng <em>có hướng</em>.</p>`),
    ],
    implication: [
      part(1, 'Kiểm tra mệnh đề kéo theo', 'Tìm một phản ví dụ có giả thiết đúng mà kết luận sai để loại từng lựa chọn.', 'B',
        r`<p>Nếu số nguyên tố lớn hơn 2 là số chẵn thì nó có ước 2 khác 1 và chính nó, vô lí. Vậy nó lẻ.</p><p>Loại A bằng 9, loại C bằng \(-3 < -1\) nhưng \(9>1\). Hình chữ nhật kích thước 2 × 1 có hai đường chéo không vuông góc, loại D.</p>`),
      part(2, 'Đếm số nguyên', 'Một đầu mút bị loại, một đầu mút được nhận.', 'B',
        r`<p>Điều kiện \(-2 < x\le3\) nhận các số nguyên −1, 0, 1, 2, 3. Đếm được 5 số; đừng bỏ quên 0.</p>`),
      part(31, 'Nhận dạng bất phương trình bậc nhất', 'Tìm dấu bất đẳng thức và loại tích hai ẩn hoặc lũy thừa bậc cao.', 'D',
        r`<p>Chỉ \(5x-y < 0\) phù hợp. Phương án A có \(x^2\), B là phương trình, còn C có \(xy\) là hạng tử bậc hai.</p>`),
      part(32, 'Chọn điểm thuộc miền giao', 'Thử điều kiện y không âm trước, sau đó tính tổng hai tọa độ.', 'B',
        r`<p>Tại \((-1;0)\), có \(y=0\ge0\), \(x+y=-1\le2\). Ba điểm còn lại cho tổng 3, 3 và 4, đều vượt 2. Không có điều kiện x không âm.</p>`),
      part(17, 'Tìm côsin khi biết sin', 'Tính bình phương trước rồi lấy dấu theo vị trí góc.', 'B',
        r`<p>\(\cos^2\alpha=1-(1/3)^2=8/9\). Vì góc tù nên côsin âm. Chọn \(\cos\alpha=-2\sqrt2/3\), không phải −8/9.</p>`),
      part(12, 'Vectơ-không trong hình vuông', 'Tìm hai cạnh đối, kiểm tra các mũi tên có cùng chiều không.', 'B',
        r`<p>Hình vuông ABCD là hình bình hành, nên \(\overrightarrow{AB}=\overrightarrow{DC}\). Lấy hiệu được vectơ-không. Hai đường chéo tuy dài bằng nhau nhưng khác hướng.</p>`),
    ],
  };
  const lastSix = {
    difference: [
      part(12, 'Hiệu hai vectơ', 'Đổi trừ AC thành cộng CA, sau đó nối đuôi.', 'A',
        r`<p>\(\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CA}+\overrightarrow{AB}=\overrightarrow{CB}\). Đi từ C tới A rồi tới B, không phải chiều ngược lại.</p>`),
      part(15, 'Tọa độ vectơ AB', 'Lấy điểm cuối trừ điểm đầu, nhớ ngoặc quanh −1.', 'A',
        r`<p>Độ thay đổi hoành độ là \(2-(-1)=3\), tung độ là \(-5-3=-8\). Vậy \(\overrightarrow{AB}=(3;-8)\). Thử cộng vào A sẽ được B.</p>`),
      part(26, 'Quy tròn đến hàng phần mười', 'Sau dấu phẩy giữ lại mấy chữ số?', 'B',
        r`<p>Trong 15,367, chữ số hàng phần mười là 3. Hàng phần trăm là 6 nên tăng 3 lên 4. Kết quả là 15,4.</p>`),
      part(28, 'Khoảng biến thiên', 'Bắt đầu bằng việc tìm hai đầu của dãy đã sắp.', 'A',
        r`<p>Nhỏ nhất 2, lớn nhất 10. Khoảng biến thiên \(R=10-2=8\), không phải số giá trị trong mẫu.</p>`),
      part(4, 'Giao hai khoảng', 'Muốn thuộc giao, một số phải thỏa cả hai điều kiện.', 'B',
        r`<p>Cần đồng thời \(-2\le x < 3\) và \(1 < x\le5\). Số 1 không ở tập thứ hai, 3 không ở tập thứ nhất. Giao là \((1;3)\).</p>`),
      part(27, 'Trung vị', 'Sắp tăng dần trước khi tìm phần tử ở giữa.', 'B',
        r`<p>Dãy tăng là 1, 2, 3, 4, 5, 8, 10. Có 7 giá trị nên trung vị ở vị trí thứ 4, bằng 4.</p>`),
    ],
    midpoint: [
      part(13, 'Trung điểm và độ dài', 'Phân biệt hai vectơ đối nhau với hai độ dài bằng nhau.', 'D',
        r`<p>Vì M là trung điểm nên \(\overrightarrow{MA}=-\overrightarrow{MB}\), tổng hai vectơ bằng 0. Chỉ khi lấy độ dài mới có \(MA=MB=AB/2\).</p>`),
      part(15, 'Từ điểm đầu đến điểm cuối', 'Muốn tìm B, cộng độ dịch chuyển vào A.', 'A',
        r`<p>\(x_B=1+3=4\), \(y_B=4-1=3\), nên \(B(4;3)\). Kiểm tra: \((4-1;3-4)=(3;-1)\).</p>`),
      part(26, 'Độ chính xác của phép đo', 'Đọc đơn vị đi kèm dấu ±.', 'A',
        r`<p>Trong \(175\pm0{,}5\) m, độ chính xác là 0,5 m. Khoảng cho phép từ 174,5 tới 175,5 m. Tỉ số 0,5/175 không có đơn vị mét.</p>`),
      part(28, 'Khoảng biến thiên', 'Không lấy hiệu của phần tử cuối và đầu khi chưa sắp mẫu.', 'A',
        r`<p>Từ mẫu 10, 12, 11, 15, 8, 20, lấy lớn nhất trừ nhỏ nhất: \(R=20-8=12\).</p>`),
      part(4, 'Hợp hai khoảng', 'Hợp lấy mọi điểm có mặt trong ít nhất một tập.', 'B',
        r`<p>Hai khoảng \((-\infty;4]\) và \([1;6)\) chồng lên nhau trên \([1;4]\), nên hợp không bị ngắt. Không bên nào nhận 6. Hợp là \((-\infty;6)\).</p>`),
      part(27, 'Tứ phân vị thứ nhất', 'Mẫu có tám số. Tìm trung vị của nửa dưới.', 'B',
        r`<p>Nửa dưới là 2, 2, 4, 5. Trung bình hai số giữa cho \(Q_1=(2+4)/2=3\). Tứ phân vị không nhất thiết xuất hiện trong mẫu.</p>`),
    ],
  };

  const statistics = {
    eggs: part(28, 'Khối lượng 20 quả trứng', 'Sắp mẫu, giữ cả các số lặp. Ghi riêng tổng các giá trị và tổng bình phương.', 'Đ · Đ · S · Đ', r`
      <p><strong>a)</strong> Sắp tăng: 29, 36, 38, 39, 39, 40, 40, 40, 41, 41, 41, 41, 42, 42, 42, 43, 43, 44, 45, 48. Nhỏ nhất 29: <strong>đúng</strong>.</p>
      <p><strong>b)</strong> Tổng 814, nên \(\bar x=814/20=40{,}7\): <strong>đúng</strong>.</p>
      <p><strong>c)</strong> Nửa dưới có hai số giữa là 39 và 40, nửa trên là 42 và 43. Do đó \(Q_1=39{,}5\), \(Q_3=42{,}5\). Khoảng tứ phân vị bằng 3, không phải 2: <strong>sai</strong>.</p>
      <p><strong>d)</strong> Tổng bình phương là 33 402. Chia cho 20 rồi trừ bình phương trung bình:</p>
      \[s^2=\frac{33\,402}{20}-40{,}7^2=13{,}61.\]
      <p>Lấy căn được \(s\approx3{,}69\): <strong>đúng</strong>. Nếu máy hiện 3,79 thì đã chọn công thức chia cho 19.</p>`),
    bus: part(28, 'Thời gian chờ xe buýt', 'Dãy đã có thứ tự. Chia làm hai nửa năm phần tử và phân biệt phương sai với độ lệch chuẩn.', 'Đ · S · S · Đ', r`
      <p><strong>a)</strong> Giá trị lớn nhất là 25 phút, không ai chờ quá 30 phút: <strong>đúng</strong>.</p>
      <p><strong>b)</strong> Tổng 10 số là 88, nên trung bình 8,8 phút chứ không phải 8 phút: <strong>sai</strong>.</p>
      <p><strong>c)</strong> Nửa dưới 1, 4, 5, 6, 6 có trung vị 5. Nửa trên 8, 10, 11, 12, 25 có trung vị 11. Vậy \(\Delta_Q=11-5=6\), không phải 5: <strong>sai</strong>.</p>
      <p><strong>d)</strong> Tổng các bình phương là 1 168. Phương sai \(s^2=1168/10-8{,}8^2=39{,}36\) phút²: <strong>đúng</strong>. Không lấy căn vì đề hỏi phương sai.</p>`),
  };
  const vectors = {
    weighted: part(13, 'Vị trí M và tích vô hướng', 'Thay MB bằng MA + AB theo vectơ. Khi tính CM, hãy đi qua A.', 'Đ · Đ · S · Đ', r`
      <p><strong>a, b)</strong> Thay \(\overrightarrow{MB}=\overrightarrow{MA}+\overrightarrow{AB}\) vào điều kiện:</p>
      \[5\overrightarrow{MA}+3\overrightarrow{AB}=\vec0.\]
      <p>Vậy \(\overrightarrow{AM}=\frac35\overrightarrow{AB}\). Vì \(0 < 3/5 < 1\), M nằm giữa A và B. Cả hai ý đều <strong>đúng</strong>.</p>
      <p><strong>c)</strong> Đi từ C qua A tới M:</p>
      \[\overrightarrow{CM}=-\overrightarrow{AC}+\tfrac35\overrightarrow{AB}.\]
      <p>Hệ số của vectơ AC là −1, không phải −2/5: <strong>sai</strong>.</p>
      <p><strong>d)</strong> Vì \(AB=a, AC=2a\), góc A bằng 60°, nên \(\overrightarrow{AC}\cdot\overrightarrow{AB}=a^2\). Đổi AC thành CA làm tích đổi dấu. Từ ý c:</p>
      \[\begin{aligned}\overrightarrow{CA}\cdot\overrightarrow{CM}&=4a^2-\tfrac35a^2\\&=\tfrac{17}5a^2.\end{aligned}\]
      <p>Do đó ý d <strong>đúng</strong>.</p>`),
    equilateral: part(18, 'Ba trung điểm trong tam giác đều', 'Xác định hướng của đường trung bình DF. Trong tam giác đều, đường trung tuyến BE còn là đường gì?', 'S · Đ · S · Đ', r`
      <p><strong>a)</strong> D và F là trung điểm của AB và BC nên \(\overrightarrow{DF}=\frac12\overrightarrow{AC}\). Hai vectơ cùng hướng, không ngược hướng: <strong>sai</strong>.</p>
      <p><strong>b)</strong> E là trung điểm AC, do đó \(\overrightarrow{DF}=\overrightarrow{AE}\). Thay vào tổng được \(\overrightarrow{DA}+\overrightarrow{AE}=\overrightarrow{DE}\): <strong>đúng</strong>.</p>
      <p><strong>c)</strong> Hệ số là \(+1/2\), không phải \(-1/2\): <strong>sai</strong>.</p>
      <p><strong>d)</strong> Vì tam giác đều nên trung tuyến BE vuông góc với AC. Lại có DF song song AC, suy ra \(\overrightarrow{DF}\cdot\overrightarrow{BE}=0\): <strong>đúng</strong>.</p>`),
  };
  const force = (car) => part(19, 'Cân bằng ba lực', 'Vật đứng yên nên lực thứ ba phải triệt tiêu tổng hai lực đầu. Dùng bình phương độ dài tổng.', car?'43,3 N':'60 N', r`
    <p>Gọi f là độ lớn chung của hai lực đầu. Vật cân bằng nên \(\vec F_3=-(\vec F_1+\vec F_2)\). Do góc xen giữa bằng 60°:</p>
    \[\begin{aligned}|\vec F_3|^2&=2f^2+2f^2\cos60^\circ\\&=3f^2.\end{aligned}\]
    <p>Vì độ lớn không âm, \(|\vec F_3|=f\sqrt3\). ${car ? r`Thay \(f=25\) N được \(25\sqrt3\approx43{,}3\) N (làm tròn một chữ số thập phân).` : r`Thay \(f=20\sqrt3\) N được \(20\sqrt3\cdot\sqrt3=60\) N. Vậy \(a=60\).`}</p>`);
  const count = {
    difference: part(4, 'Số phần tử của hiệu hai tập', 'Giải phương trình để lập A. Kiểm tra từng nghiệm có thuộc B hay không.', '0', r`
      <p>Phân tích \((x-1)(x-3)=0\), suy ra \(A=\{1,3\}\). Các số nguyên có giá trị tuyệt đối nhỏ hơn 4 là −3, −2, −1, 0, 1, 2, 3.</p><p>Cả hai nghiệm đều thuộc B. Vì thế \(A\setminus B=\varnothing\), số phần tử bằng 0. Không nhầm với tập \(\{0\}\).</p>`),
    integers: part(2, 'Đếm số nguyên trong B', 'Trước khi bỏ dấu giá trị tuyệt đối, xét dấu của x² + 1.', '3', r`
      <p>Với mọi x, \(x^2+1\ge1\), nên \(|x^2+1|\le2\) tương đương \(x^2\le1\). Có ba số nguyên thỏa mãn là −1, 0, 1. Hai đầu mút được nhận vì có dấu bằng.</p>`),
  };
  const trig = {
    special: part(17, 'Các góc đặc biệt', 'Tính riêng bốn giá trị lượng giác. Chú ý dấu côsin ở 180°.', '−6,5', r`
      <p>Ta có \(\sin90^\circ=1\), \(\cos0^\circ=1\), \(\cos60^\circ=1/2\) và \(\cos180^\circ=-1\). Thay theo đúng thứ tự:</p>\[A=3+2-3/2-10=-6{,}5.\]`),
    fraction: part(17, 'Phân thức lượng giác', 'Bình phương giá trị sin và côsin trước khi tính tử và mẫu.', '0,73', r`
      <p>\(\sin^2 30^\circ=1/4\), \(\cos^2 30^\circ=3/4\), nên phân thức đầu bằng \((1/2)/(-1/2)=-1\).</p>
      <p>Vì \(4\sin60^\circ=2\sqrt3\), \(\cot30^\circ=\sqrt3\), nên \(B=-1+\sqrt3\approx0{,}73\). Chỉ làm tròn ở cuối.</p>`),
  };
  const center = {
    circumcenter: part(21, 'Tâm đường tròn ngoại tiếp', 'BC thẳng đứng. Hãy tìm đường trung trực của BC rồi dùng IA = IB.', '0,75', r`
      <p>Với B(2; 4), C(2; −2), trung điểm BC là (2; 1), nên trung trực có phương trình \(y=1\). Đặt \(I(x;1)\).</p>
      <p>Vì A(−4; 1) và \(IA^2=IB^2\):</p>
      \[\begin{aligned}(x+4)^2&=(x-2)^2+9\\8x+16&=-4x+13\\12x&=-3.\end{aligned}\]
      <p>Suy ra \(x=-1/4\), tổng \(x+y=3/4=0{,}75\). Kiểm tra: cả ba khoảng cách đều bằng 15/4.</p>`),
    orthocenter: part(18, 'Trực tâm tam giác', 'BC thẳng đứng nên đường cao qua A nằm ngang. Đường cao qua B phải vuông góc với AC.', '1,5', r`
      <p>Đường cao qua A(−4; 1) có phương trình \(y=1\), nên đặt \(H(x;1)\). Từ B(2; 4), C(2; −2), ta có \(\overrightarrow{BH}=(x-2;-3)\), \(\overrightarrow{AC}=(6;-3)\).</p>
      <p>Do \(BH\perp AC\), tích vô hướng bằng 0: \(6(x-2)+9=0\), nên \(x=1/2\). Tổng \(x+y=1{,}5\).</p><p>Kiểm tra: \(\overrightarrow{CH}=(-1{,}5;3)\) cũng vuông góc với \(\overrightarrow{AB}=(6;3)\).</p>`),
  };

  const region = {
    negative: part(32, 'Vẽ miền nghiệm có cả hoành độ âm', 'Đề chỉ yêu cầu y không âm. Đừng tự thêm x ≥ 0. Với mỗi x, y phải ở dưới cả ba đường.', 'A(0; 2), B(−1; 0), C(5; 0), D(2; 3)', r`
      <p><strong>1. Đưa về dạng dễ vẽ.</strong> Giữ \(y\ge0\) và viết ba điều kiện còn lại:</p>
      \[\begin{cases}y\le 2x+2\\y\le x/2+2\\y\le5-x.\end{cases}\]
      <p>Vẽ cả bốn biên bằng nét liền. Điểm (1; 1) thỏa đồng thời cả bốn điều kiện, nên giữ phía chứa điểm ấy.</p>
      <p><strong>2. Lấy các giao điểm thỏa toàn hệ.</strong> Trên Ox, thay y = 0 cho \(-1\le x\le5\). Hai đầu là B(−1; 0) và C(5; 0).</p>
      <ul><li>Hai đường tăng cắt nhau khi \(2x+2=x/2+2\), được A(0; 2).</li><li>Giải \(x/2+2=5-x\) được D(2; 3).</li><li>Giao (1; 4) của hai đường còn lại bị loại vì \(4>1/2+2\).</li></ul>
      ${g10RegionFigure({caption:'Miền xanh gồm cả biên. B nằm bên trái gốc tọa độ; mỗi ô lưới ứng với một đơn vị.',bounds:[-2,6,-1,5],lines:[[-1.5,-1,1.5,5],[-2,1,6,5],[0,5,6,-1]],vertices:[[0,2,'A',-15,-4],[-1,0,'B',-8,20],[5,0,'C',9,20],[2,3,'D',10,-9]]})}
      <p><strong>3. Kết luận.</strong> Lấy miền bên trong tứ giác ABCD và cả biên. Ba cạnh BA, AD, DC nằm trên ba đường vừa vẽ, còn BC nằm trên Ox.</p>
      <div class="warn"><p><strong>Đối chiếu PDF.</strong> Phần chữ trong gợi ý ghi B(0; 0), D(3; 3). Gốc O nằm trên cạnh BC nhưng không phải đỉnh. Điểm (3; 3) cho \(x+y=6>5\), không thể là nghiệm. Các tọa độ trên được tính từ hệ in trong đề.</p></div>`),
    positive: part(32, 'Vẽ miền nghiệm trong góc phần tư thứ nhất', 'Trên mỗi trục, kiểm tra cả hai ràng buộc trên. Giao với một đường chưa chắc đã thỏa đường kia.', 'A(0; 6), B(0; 0), C(3; 0), D(1,5; 4,5)', r`
      <p><strong>1.</strong> Cần \(x,y\ge0\) và đồng thời \(y\le6-x\), \(y\le9-3x\). Vẽ hai đường qua các cặp điểm (0; 6), (6; 0) và (0; 9), (3; 0). Lấy phần phía dưới cả hai trong góc phần tư thứ nhất, kể cả biên.</p>
      <p><strong>2.</strong> Trên Ox cần \(x\le6\) và \(3x\le9\), nên chỉ đi tới C(3; 0). Trên Oy cần \(y\le6\) và \(y\le9\), nên chỉ đi tới A(0; 6). B là gốc tọa độ.</p>
      <p><strong>3.</strong> Trừ phương trình \(x+y=6\) khỏi \(3x+y=9\) được \(2x=3\). Vậy D có tọa độ \((3/2;9/2)\). Miền nghiệm là tứ giác ABCD gồm cả biên.</p>
      ${g10RegionFigure({caption:'C là giao của 3x + y = 9 với Ox. Mỗi ô lưới ứng với một đơn vị.',bounds:[-1,7,-1,9],lines:[[0,6,6,0],[0,9,3,0]],vertices:[[0,6,'A',-14,0],[0,0,'B',-11,16],[3,0,'C',12,17],[1.5,4.5,'D',15,-5]]})}
      <div class="warn"><p><strong>Đối chiếu PDF.</strong> Gợi ý ghi C(4; 0), nhưng \(3\cdot4+0=12>9\). Thay C(3; 0) được 9, đúng trên biên.</p></div>`),
  };
  const optimum = {
    farm: part(32, 'Chia diện tích trồng dứa và củ đậu', 'Viết một ràng buộc cho diện tích, một cho ngày công. Đổi đơn vị công bằng cách chia cả hai vế cho 10.', '6 ha dứa, 2 ha củ đậu · 26 triệu đồng', r`
      <p>Gọi x, y là diện tích trồng dứa, củ đậu (ha). Hai đại lượng không âm. Có không quá 8 ha và 180 công:</p>
      \[\begin{cases}x+y\le8\\2x+3y\le18.\end{cases}\]
      <p>Cần tối đa hóa \(F=3x+4y\) (triệu đồng). Trên các trục, x tối đa 8, y tối đa 6. Tại giao hai biên, trừ hai lần dòng đầu khỏi dòng sau cho y = 2, rồi x = 6.</p>
      ${g10RegionFigure({caption:'O(0; 0), A(8; 0), B(6; 2), C(0; 6). Miền xanh đáp ứng cả hai giới hạn.',bounds:[-1,10,-1,9],lines:[[0,8,8,0],[0,6,9,0]],vertices:[[0,0,'O',-10,15],[8,0,'A',11,17],[6,2,'B',13,-8],[0,6,'C',-15,0]]})}
      <p>F tại O, A, B, C lần lượt là 0, 24, 26, 24. Chọn B, tức 6 ha dứa và 2 ha củ đậu. Dùng đúng \(6\cdot20+2\cdot30=180\) công.</p>
      <p><strong>Vì sao không thể cao hơn?</strong> Cộng hai điều kiện được \(3x+4y\le8+18=26\). B đạt cận trên này.</p>`),
    factory: part(32, 'Tối đa hóa lợi nhuận của xưởng', 'Đặt ẩn theo kg sản phẩm. Đừng cộng kg nguyên liệu với giờ lao động.', '20 kg loại I, 40 kg loại II · 2 triệu đồng', r`
      <p>Đặt x, y là khối lượng loại I, II (kg), đều không âm. Nguyên liệu: \(2x+4y\le200\). Thời gian: \(30x+15y\le1200\). Chia riêng từng dòng cho 2 và 15:</p>
      \[\begin{cases}x+2y\le100\\2x+y\le80.\end{cases}\]
      <p>Cần tối đa hóa \(L=40x+30y\) (nghìn đồng). Hai đường biên cắt nhau tại B(20; 40): lấy hai lần phương trình thứ hai trừ phương trình thứ nhất được \(3x=60\).</p>
      ${g10RegionFigure({caption:'Mỗi ô ứng với 10 kg. O(0; 0), A(40; 0), B(20; 40), C(0; 50).',bounds:[-10,80,-10,80],step:10,lines:[[0,50,80,10],[0,80,40,0]],vertices:[[0,0,'O',-10,15],[40,0,'A',12,17],[20,40,'B',12,-7],[0,50,'C',-14,0]]})}
      <p>Tại O, A, B, C lợi nhuận lần lượt là 0, 1 600, 2 000, 1 500 nghìn đồng. Vậy làm 20 kg loại I và 40 kg loại II. Phương án dùng 200 kg nguyên liệu và 1 200 giờ.</p>
      <p><strong>Kiểm tra cận trên.</strong> Nhân dòng đầu với 20, dòng sau với 50, cộng lại được \(120x+90y\le6\,000\), tức \(L\le2\,000\). Tại B có dấu bằng.</p>`),
  };
  const race = part(20, 'Thời gian qua ba chặng đường', 'BC là khoảng cách ngang, không phải quãng đường leo và xuống dốc. Ghép từng cạnh dốc với góc đối diện.', 'Khoảng 1,428 giờ, tức khoảng 1 giờ 26 phút', r`
    <p><strong>1. Dựng lại hình từ dữ kiện.</strong> Đề nhắc đến hình nhưng phần dưới câu hỏi không có hình. Trên đường bằng lấy AC = 10 km. Trong tam giác BCD, đáy BC = 20 km, góc C bằng 45° và góc B bằng 30°.</p>
    <figure class="exam-diagram"><svg viewBox="0 0 330 155" role="img" aria-label="Từ A chạy ngang tới C, lên dốc CD và xuống dốc DB">
      <path class="edge" d="M15 111H115L188.205 37.795L315 111"/><path class="guide" d="M115 111H315"/>
      <text x="8" y="132">A</text><text x="108" y="132">C</text><text x="183" y="29">D</text><text x="308" y="132">B</text>
      <text x="42" y="99">10 km</text><text x="194" y="132">20 km</text><text x="148" y="102">45°</text><text x="254" y="102">30°</text>
    </svg><figcaption>Hình minh họa dựng theo số liệu đề. Xe đi theo nét liền A → C → D → B, không đi đoạn BC nét đứt.</figcaption></figure>
    <p><strong>2. Tính từng đoạn dốc.</strong> Góc D bằng \(180^\circ-45^\circ-30^\circ=105^\circ\). Định lí sin cho:</p>
    \[\frac{CD}{\sin30^\circ}=\frac{DB}{\sin45^\circ}=\frac{20}{\sin105^\circ}.\]
    <p>Nhân lần lượt với \(\sin30^\circ\) và \(\sin45^\circ\) được \(CD\approx10{,}353\) km và \(DB\approx14{,}641\) km. CD ngắn hơn DB vì đối diện góc nhỏ hơn.</p>
    <p><strong>3. Cộng thời gian, không cộng vận tốc.</strong> Thời gian bằng quãng đường chia vận tốc. Dùng số chưa làm tròn cho CD và DB:</p>
    \[T=\frac{10}{100}+\frac{CD}{10}+\frac{DB}{50}.\]
    <p>Kết quả khoảng 1,4281 giờ. Nhân phần lẻ với 60 được khoảng 25,69 phút, tức gần 1 giờ 26 phút. Chặng lên dốc chậm nhất chiếm hơn 1 giờ, phù hợp kết quả.</p>`);

  // Each pair of codes shares only some questions, not all questions on a page.
  const editions = [
    { code:'1234', page:1, key:13, first:'negation',   last:'difference', sample:'eggs', vector:'weighted',    car:true,  angle:'special',  point:'circumcenter', system:'negative', model:'farm' },
    { code:'3456', page:4, key:16, first:'implication',last:'midpoint',   sample:'bus',  vector:'equilateral', car:false, angle:'fraction', point:'orthocenter',  system:'positive', model:'factory' },
    { code:'5678', page:7, key:19, first:'implication',last:'difference', sample:'bus',  vector:'weighted',    car:false, angle:'special',  point:'circumcenter', system:'positive', model:'farm' },
    { code:'6789', page:10,key:22, first:'negation',   last:'midpoint',   sample:'eggs', vector:'equilateral', car:true,  angle:'fraction', point:'orthocenter',  system:'negative', model:'factory' },
  ];
  const lessons = new Map(course.lessons.map(l => [l.num, l]));
  function questionsFor(p) {
    return [
      ['I', 'Trắc nghiệm nhiều lựa chọn', [...firstSix[p.first], ...lastSix[p.last]]],
      ['II', 'Đúng hay sai theo thứ tự a, b, c, d', [statistics[p.sample], vectors[p.vector]]],
      ['III', 'Trả lời ngắn', [force(p.car), p.car ? count.difference : count.integers, trig[p.angle], center[p.point]]],
      ['IV', 'Tự luận', [region[p.system], optimum[p.model], race]],
    ];
  }
  function walkthrough(p, groups) {
    return `<h2>Lời giải tham khảo · Mã ${p.code}</h2>
      <p>Giữ bài làm bên cạnh. Mở gợi ý nếu em chưa tìm được bước đầu. Đáp số và phép tính nằm trong mục riêng của từng câu.</p>
      ${groups.map(([roman, title, questions]) => `<section><h3>Phần ${roman} · ${title}</h3>
        ${questions.map(({ lesson, topic, hint, answer, explanation }, i) => {
          const label = `${roman}.${i+1}`;
          const review = lessons.get(lesson);
          return `<section class="exam-task" data-part="${label}"><h4>${label} · ${topic}</h4>
            <details class="hint"><summary>Gợi ý bước đầu</summary><p>${hint}</p></details>
            <details class="check worked-answer"><summary>Xem cách giải · ${label}</summary>
              <p><strong>${answer}</strong></p>${explanation}
              <p><a href="#/g/10/lesson/${review.id}">Ôn bài ${lesson}: ${review.title}</a></p>
            </details></section>`;
        }).join('')}</section>`).join('')}
      <section><h3>Tự luyện thêm · không tính điểm</h3>
        <ol><li>Hai lực cùng độ lớn 8 N, hợp góc 120°. Cần lực thứ ba có độ lớn bao nhiêu để cân bằng?</li>
        <li>Tìm phương sai của mẫu 1, 3, 5, 7.</li>
        <li>Với x, y không âm, x + y ≤ 7 và x + 2y ≤ 10, tìm giá trị lớn nhất của 2x + 3y.</li></ol>
        <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
          <ol><li>Bình phương độ lớn tổng là 64 + 64 + 128 × (−1/2) = 64. Lực cân bằng có độ lớn 8 N.</li>
          <li>Trung bình 4. Phương sai bằng (9 + 1 + 1 + 9) : 4 = 5.</li>
          <li>Cộng hai điều kiện được 2x + 3y ≤ 17. Tại (4; 3) cả hai dấu bằng cùng xảy ra, vậy giá trị lớn nhất là 17.</li></ol>
        </details></section>`;
  }
  course.examChapterId = 11;
  course.chapters.push({id:11, label:'Đề thi', title:'Đề cuối học kỳ I Toán 10', intro:'THPT Phùng Khắc Khoan – Thạch Thất, Hà Nội. Chọn đúng mã trên đầu trang đề. Mỗi mã có lời giải và tiến độ riêng.'});
  for (const [i, p] of editions.entries()) {
    const id = `g10-hk1-2025-2026-phung-khac-khoan-${p.code}`;
    const groups = questionsFor(p);
    // Build the reverse links from the same mapping. A repeated question in a
    // different code shouldn't send students back to practise it twice.
    for (const [roman, , questions] of groups) {
      questions.forEach(({lesson, topic}, j) => {
        const examples = lessons.get(lesson).examExamples;
        if (!examples.some(e => e.topic === topic)) {
          examples.push({id, code: p.code, label: `${roman}.${j+1}`, topic});
        }
      });
    }
    course.lessons.push({
      id, num: `Đ${i+1}`, chapter: course.examChapterId,
      title: `Đề cuối kỳ I – THPT Phùng Khắc Khoan · Mã ${p.code}`,
      summary: 'Thạch Thất, Hà Nội · 2025–2026 · 90 phút · 3 trang đề',
      paperNote: `Toán 10 · Mã ${p.code} · 90 phút. Làm cả bốn phần trên giấy. Ảnh đề và PDF gốc được giữ nguyên.`,
      files: [{label:'Mở PDF gốc', href:`${base}.pdf#page=${p.page}`}],
      pages: [0,1,2].map(n => `${base}-${p.page+n}.jpg`),
      solutionPDF: `${base}.pdf#page=${p.key}`,
      solutionPDFNote: `Gợi ý đáp án mã ${p.code} bắt đầu ở trang ${p.key} của PDF. Xem lưu ý về tọa độ đỉnh tại IV.1.`,
      body: '', exercises: [], walkthrough: () => walkthrough(p, groups),
    });
  }
})();
