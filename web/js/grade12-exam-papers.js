// THPT Phùng Khắc Khoan – Thạch Thất, 2025–2026. Each four-page paper is
// followed by its own three-page key. See exam-docs/grade-12/semester-1/.
(() => {
  const r = String.raw;
  const item = (lesson, topic, hint, answer, explanation) => ({lesson, topic, hint, answer, explanation});
  const figure = (caption, height, drawing) => `<figure class="exam-diagram">
    <svg role="img" viewBox="0 0 320 ${height}" aria-label="${caption}">${drawing}</svg>
    <figcaption>${caption}</figcaption></figure>`;

  // Part I. The printed answers for each item are the same letters wherever
  // that item occurs; the order, coefficients and even the requested operation vary.
  const increasing = k => item(1,`Đồng biến trên ℝ · hệ số của x là ${k}`,
    'Loại hàm không xác định trên toàn trục rồi xét dấu đạo hàm của các hàm còn lại.','B',r`
      <p>Phương án C không xác định tại −1. A có đạo hàm \(3x(x-2)\) âm trên (0; 2). D có đạo hàm \(4x(x^2+1)\) âm khi x âm.</p>
      <p>Ở B, đạo hàm là \(3x^2-2x+${k}\). Hệ số đầu dương và biệt thức \(4-12\cdot${k}=${4-12*k}<0\). Đạo hàm dương với mọi x, nên hàm đồng biến trên ℝ.</p>`);
  const decreasing = item(1,'Nghịch biến trên từng khoảng','Đạo hàm âm không cho phép gộp hai khoảng qua nơi hàm không xác định.','B',r`
    <p>Với \(x\ne1\), viết \(y=-1+1/(x-1)\). Vậy \(y'=-1/(x-1)^2<0\). Hàm nghịch biến trên <strong>từng</strong> khoảng \((-\infty;1)\) và \((1;+\infty)\).</p>
    <p>Không kết luận nghịch biến trên cả hợp. Chẳng hạn \(0 < 2\) nhưng \(f(0)=-2 < 0=f(2)\).</p>`);
  const minimum = item(3,'Giá trị nhỏ nhất trên [−1; 4]','Lọc nghiệm đạo hàm theo đoạn rồi so với cả hai đầu mút.','A',r`
    <p>\(f'(x)=3x^2-6\) bằng 0 tại \(\pm\sqrt2\). Chỉ \(\sqrt2\) thuộc đoạn vì \(-\sqrt2 < -1\).</p>
    <p>Ta có \(f(-1)=5\), \(f(4)=40\), còn \(f(\sqrt2)=2\sqrt2-6\sqrt2=-4\sqrt2\). Số nhỏ nhất là \(-4\sqrt2\), nhỏ hơn cả −5.</p>`);
  const graphExtremes = difference => item(3, difference?'Đọc hiệu M − m trên đồ thị':'Đọc tổng M + m trên đồ thị',
    'Theo dõi toàn bộ đường từ x = −1 đến x = 3. Lấy tung độ, không lấy hoành độ.',difference?'A':'B',r`
    <p>Điểm cao nhất là (−1; 2), điểm thấp nhất là (2; −4). Vậy \(M=2\) và \(m=-4\). Điểm (0; −3) chỉ là một cực tiểu địa phương.</p>
    ${difference ? r`<p>Đề có chữ “tổng” nhưng biểu thức in là \(M-m\). Theo biểu thức và đáp án A, tính \(2-(-4)=6\). Nếu tính tổng thì được −2, là phương án B chứ không phải yêu cầu theo kí hiệu.</p>` : r`<p>Đề hỏi tổng: \(M+m=2+(-4)=-2\).</p>`}`);
  const horizontal = hole => item(4, hole?'Tiệm cận ngang và điểm khuyết':'Tiệm cận ngang của phân thức bậc nhất trên bậc hai',
    'Xét giới hạn khi x tiến ra vô cực, không chỉ tìm nghiệm của mẫu.','B',hole ? r`
    <p>Với \(x\ne\pm2\), \((x-2)/(x^2-4)=1/(x+2)\). Thương tiến về 0 khi x tiến ra hai phía vô cực, nên tiệm cận ngang là \(y=0\).</p>
    <p>Điểm bị loại x = 2 chỉ tạo điểm khuyết vì giới hạn tại đó là 1/4.</p>` : r`
    <p>Chia tử và mẫu của \((5x-2)/(4x^2-4)\) cho \(x^2\) khi x khác 0. Tử mới \(5/x-2/x^2\) tiến về 0, mẫu mới \(4-4/x^2\) tiến về 4. Tiệm cận ngang là \(y=0\).</p>`);
  const rationalTable = item(25,'Nhận dạng hàm từ bảng biến thiên','Đọc hai tiệm cận rồi xem dấu đạo hàm để phân biệt hai phương án còn lại.','C',r`
    <p>Vạch đôi tại x = 2, hai đầu tiến về 2. Cần tiệm cận đứng \(x=2\) và ngang \(y=2\). Chỉ còn A và C.</p>
    <p>A viết được \(2-3/(x-2)\), có đạo hàm dương. C viết được \(2+5/(x-2)\), có đạo hàm \(-5/(x-2)^2<0\). C khớp cả hai mũi tên đi xuống và giới hạn phải tại 2 là dương vô cực.</p>`);
  const lowPoint = item(2,'Tọa độ điểm cực tiểu','Tìm nơi đạo hàm đổi từ âm sang dương rồi tính cả tung độ.','B',r`
    <p>Với \(y=x^3-3x^2+2\), đạo hàm là \(3x(x-2)\), có dấu +, −, + qua 0 và 2. Vậy 0 cho cực đại, 2 cho cực tiểu.</p>
    <p>\(y(2)=8-12+2=-2\), nên điểm cần tìm là (2; −2).</p>`);
  const cubicTable = item(5,'Ghép đồ thị bậc ba với bảng biến thiên','Xét nhánh bên phải trước, sau đó đối chiếu hai tung độ cực trị.','A',r`
    <p>Nhánh phải đi lên vô hạn nên chỉ còn hình I và II. Bảng cho cực đại (−1; 2), cực tiểu (1; −2).</p>
    <p>Hình II có hai mức là 4 và 0. Hình I có đúng hai mức 2 và −2, đồng thời tăng, giảm, tăng như bảng.</p>`);
  const basis = z => item(19,`Tọa độ theo cơ sở chuẩn · hệ số k là ${z}`,
    'Đọc ba hệ số theo thứ tự i, j, k. Dấu trừ trước i có nghĩa là hệ số −1.','D',r`
    <p>Tọa độ lần lượt là −1, 2, ${z}. Vậy \(\vec a=(-1;2;${z})\). Kiểm tra bằng cách nhân từng tọa độ với vectơ đơn vị tương ứng rồi cộng lại.</p>`);
  const vector = item(28,'Tọa độ của a − 2b','Tính 2b trước, nhớ đổi dấu của cả ba thành phần khi trừ.','A',r`
    <p>Với \(\vec b=(-2;1;4)\), được \(2\vec b=(-4;2;8)\). Do đó \(\vec u=(1-(-4);1-2;-2-8)\), tức \((5;-1;-10)\).</p>
    <p>Kiểm tra bằng cách cộng lại \(2\vec b\): thu được \((1;1;-2)\).</p>`);
  const range = item(33,'Khoảng biến thiên đường kính cây','Xem hai đầu mút ngoài cùng của các lớp có số liệu. Đơn vị cần tìm là cm.','A',r`
    <p>Lớp đầu [40; 45) có 5 cây, lớp cuối [60; 65) có 3 cây. Khoảng biến thiên của mẫu ghép nhóm là \(R=65-40=25\) cm. Không lấy hiệu các trung điểm hay hiệu hai tần số.</p>`);
  const stdev = variance => item(35,`Độ lệch chuẩn khi phương sai bằng ${variance}`,
    'Từ phương sai sang độ lệch chuẩn dùng phép toán ngược với bình phương.',variance===16?'B':'A',r`
    <p>Độ lệch chuẩn không âm. Từ \(s^2=${variance}\) suy ra \(s=\sqrt{${variance}}=${Math.sqrt(variance)}\). Bình phương kết quả thu lại đúng phương sai.</p>`);

  // Part II. Use the actual assertions on the page, not just a true/false row.
  function rationalTF(first) {
    const h=first?1:2, k=first?2:3, c=first?3:7;
    return item(25,`Hai nhánh của phân thức có mẫu x − ${h}`,'Chia tử cho mẫu để tách phần hằng. Vẽ hai tiệm cận và hai trục trước khi tính diện tích.',first?'Đ · Đ · S · S':'Đ · S · Đ · Đ',r`
      <p><strong>a) Đúng.</strong> Mẫu khác 0 khi \(x\ne${h}\). Viết lại \(y=${k}+\dfrac{${c}}{x-${h}}\).</p>
      <p><strong>b) ${first?'Đúng':'Sai'}.</strong> Tiệm cận đứng là \(x=${h}\), ngang là \(y=${k}\). ${first?'Hai giá trị trùng với mệnh đề.':'Đề ghi y = 2 nhưng tỉ số hai hệ số bậc nhất là 3.'}</p>
      <p><strong>c) ${first?'Sai':'Đúng'}.</strong> \(y'=-${c}/(x-${h})^2<0\) trên từng khoảng xác định. Không có cực trị. Điểm bị loại không phải điểm cực trị.</p>
      <p><strong>d) ${first?'Sai':'Đúng'}.</strong> Hình chữ nhật có hai cạnh dài ${h} và ${k}, nên diện tích bằng ${h*k}${first?', không phải 3':''}.</p>`);
  }
  function pyramid(first) {
    return item(28,'Hệ trục đặt tại tâm đáy hình chóp đều','Đường chéo đáy dài hơn cạnh đáy. Hãy tính OA trước khi viết tọa độ.',first?'Đ · S · Đ · Đ':'S · Đ · Đ · S',r`
      <p>Đáy vuông cạnh 4, đường chéo dài \(4\sqrt2\). Đặt \(r=2\sqrt2\). Theo các tia dương, A(r; 0; 0), B(0; r; 0), S(0; 0; 5). C và D đối xứng với A và B qua O.</p>
      ${figure('Nhìn thẳng xuống đáy theo trục Oz. OA và OB là hai nửa đường chéo vuông góc.',186,`
        <path class="edge" d="M231 90L160 19L89 90L160 161Z"/>
        <path class="guide" d="M62 90H263M160 177V8"/>
        <text x="240" y="82">A</text><text x="139" y="21">B</text><text x="72" y="82">C</text><text x="169" y="174">D</text>
        <text x="141" y="108">O</text><text x="267" y="95">x</text><text x="179" y="22">y</text>
        ${first?'':'<circle class="dot" cx="195.5" cy="54.5" r="3"/><text x="203" y="51">M</text>'}`)}
      ${first ? r`<p><strong>a) Đúng.</strong> Hai cặp vectơ OA, OC và OB, OD đối nhau nên tổng bốn vectơ bằng 0.</p>
      <p><strong>b) Sai.</strong> Tách \(\overrightarrow{SA}=\overrightarrow{SO}+\overrightarrow{OA}\) và tương tự cho ba đỉnh còn lại. Tổng bằng \(4\overrightarrow{SO}\), không phải \(-4\overrightarrow{SO}\).</p>
      <p><strong>c) Đúng.</strong> Theo cách đặt trục, \(A(2\sqrt2;0;0)\).</p>
      <p><strong>d) Đúng.</strong> Vectơ AB có tọa độ \((-r;r;0)\). Cộng hai lần vectơ OS được \((-r;r;10)\), tổng tọa độ là 10.</p>` : r`<p><strong>a) Sai.</strong> M là trung điểm AB, nên \(\overrightarrow{OA}+\overrightarrow{OB}=2\overrightarrow{OM}\), không phải chỉ một lần vectơ OM.</p>
      <p><strong>b) Đúng.</strong> AC và BD cùng có trung điểm O. Hai tổng vectơ cùng bằng \(2\overrightarrow{SO}\).</p>
      <p><strong>c) Đúng.</strong> Trên tia Oy, B có tọa độ \((0;2\sqrt2;0)\).</p>
      <p><strong>d) Sai.</strong> Bốn lần vectơ AB cộng hai lần vectơ OS cho \((-4r;4r;10)\). Hai tọa độ đầu triệt tiêu. Tổng bằng 10, không phải \(8\sqrt2\).</p>`}`);
  }
  function cubicTF(first) {
    return item(5,'Đọc ba điểm và một tiếp tuyến ngang','Đỉnh thấp nằm trên Oy. Dùng cả giá trị hàm và đạo hàm ở đó để giảm số hệ số chưa biết.',first?'S · Đ · S · S':'S · S · Đ · Đ',r`
      <p>Đồ thị cho \(f(0)=1\), \(f'(0)=0\), \(f(-1)=2\), \(f(-2)=1\). Với \(f(x)=ax^3+bx^2+cx+d\), suy ra \(d=1,c=0\). Thay hai điểm còn lại:</p>
      \[\begin{cases}-a+b=1\\-8a+4b=0.\end{cases}\]
      <p>Được b = 2a, nên a = 1 và b = 2. Vậy \(f'(x)=x(3x+4)\), đổi dấu tại \(-4/3\) và 0.</p>
      ${first?r`<p><strong>a) Sai.</strong> Cực tiểu tại x = 0, không phải 1.</p>
      <p><strong>b) Đúng.</strong> Giao với Oy là (0; 1).</p>
      <p><strong>c) Sai.</strong> Hàm đã giảm từ \(-4/3\) tới −1 nên không tăng trên toàn khoảng \((-\infty;-1)\).</p>
      <p><strong>d) Sai.</strong> \(2a+3b+c=2+6+0=8\), không phải 9.</p>`:r`<p><strong>a) Sai.</strong> Cực tiểu tại 0, không phải −1.</p>
      <p><strong>b) Sai.</strong> Trên \((-1;0)\) đạo hàm âm nên hàm giảm.</p>
      <p><strong>c) Đúng.</strong> Phương trình \(f(x)=2\) tương đương \((x+1)(x^2+x-1)=0\). Tam thức có hai nghiệm thực phân biệt, không nhận −1. Tổng cộng ba nghiệm.</p>
      <p><strong>d) Đúng.</strong> \(2a+3b+c=2+6=8\).</p>`}`);
  }
  function cuboid(first) {
    return item(28,'Vectơ trong hình hộp chữ nhật','Đọc trục dương theo AB, AD và AA′. Cần phân biệt đường chéo đáy AC với đường chéo khối AC′.',first?'S · Đ · Đ · Đ':'S · Đ · Đ · S',r`
      <p>Lấy A làm gốc. Từ AB = AA′ = 2, AD = 4, ta có C(2; 4; 0), B′(2; 0; 2), C′(2; 4; 2).</p>
      <p><strong>a) Sai.</strong> Theo quy tắc hình bình hành, \(\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}\), không có hệ số 2.</p>
      <p><strong>b) Đúng.</strong> Thêm vectơ AA′ tức là đi từ C đến C′, được vectơ AC′.</p>
      <p><strong>c) Đúng.</strong> Theo hình, E là tâm đáy ABCD. E và F lần lượt là trung điểm AC và AC′, nên E(1; 2; 0), F(1; 2; 1) và \(\overrightarrow{EF}=(0;0;1)\).</p>
      ${first?r`<p><strong>d) Đúng.</strong> Hai lần vectơ AC trừ ba lần vectơ AB′ cho \((-2;8;-6)\). Bình phương độ dài là \(4+64+36=104\), nên độ dài bằng \(2\sqrt{26}\).</p>`:r`<p><strong>d) Sai.</strong> Tám lần vectơ AC trừ chín lần vectơ AB′ cho \((-2;32;-18)\). Bình phương độ dài bằng \(4+1024+324=1352\). Độ dài là \(26\sqrt2\), khác \(6\sqrt{26}\).</p>`}`);
  }

  function extremeSum(first) {
    return item(25,'Tổng hai giá trị cực trị','Chia đa thức để viết hàm dưới dạng đường thẳng cộng một phân thức đơn giản. Tính tung độ, không cộng hoành độ.',first?'4':'6',first?r`
      <p>Với \(x\ne-1\), ta có \(y=x+3+4/(x+1)\). Do đó \(y'=1-4/(x+1)^2\).</p>
      <p>Giải \((x+1)^2=4\) được −3 và 1. Dấu đạo hàm đổi từ + sang − tại −3 và từ − sang + tại 1.</p>
      <p>Giá trị cực đại \(y(-3)=-2\); giá trị cực tiểu \(y(1)=6\). Chúng ở hai nhánh khác nhau. Tổng bằng 4.</p>`:r`
      <p>Với \(x\ne2\), viết \(y=x+1+1/(x-2)\). Đạo hàm là \(1-1/(x-2)^2\).</p>
      <p>Hai nghiệm đạo hàm là 1 và 3. Dấu đổi từ + sang − tại 1 và từ − sang + tại 3. Điểm x = 2 không thuộc miền xác định.</p>
      <p>Hai giá trị \(y(1)=1\) và \(y(3)=5\) có tổng bằng 6.</p>`);
  }
  function extremaLine(first) {
    const k=first?1:2;
    return item(2,'Đường thẳng qua hai điểm cực trị','Tìm hoành độ cực trị rồi thay vào hàm ban đầu. Đường qua điểm có x = 0 cho ngay hệ số b.',first?'−3':'2',r`
      <p>Đạo hàm \(3x(x-2)\) đổi dấu tại 0 và 2. Thay vào hàm được hai điểm (0; ${k}) và (2; ${k-4}).</p>
      <p>Đường \(y=ax+b\) qua điểm đầu cho b = ${k}. Từ điểm sau, \(2a+${k}=${k-4}\), nên a = −2.</p>
      <p>${first?r`Đề hỏi \(2a+b=-4+1=-3\), chính là tung độ điểm thứ hai.`:r`Đề hỏi \(4a+5b=-8+10=2\).`}</p>`);
  }
  const equalSides = (first) => item(22, first?'Tích vô hướng SA và BC':'Tích vô hướng SB và AC',
    'Viết vectơ nằm ở đáy thành hiệu hai vectơ có gốc S. So sánh hai tích vô hướng nhờ giả thiết cạnh bằng nhau và góc bằng nhau.', '0', r`
    <p>Ba vectơ SA, SB, SC có cùng độ dài và các góc từng cặp bằng nhau. Do đó các tích vô hướng từng cặp đều bằng nhau.</p>
    ${first?r`<p>Vì \(\overrightarrow{BC}=\overrightarrow{SC}-\overrightarrow{SB}\), nhân vô hướng với \(\overrightarrow{SA}\) được hiệu hai tích bằng nhau, tức 0.</p>`:r`<p>Vì \(\overrightarrow{AC}=\overrightarrow{SC}-\overrightarrow{SA}\), nhân vô hướng với \(\overrightarrow{SB}\) được hiệu hai tích bằng nhau, tức 0.</p>`}`);
  const midpoints = item(22,'Tích vô hướng MN và SC','Xét đường trung bình của tam giác DAS. So sánh bình phương AC với tổng hai bình phương cạnh bên.', '0', r`
    <p>M và N là trung điểm DA và DS nên \(\overrightarrow{MN}=\tfrac12\overrightarrow{AS}\). Gọi độ dài chung của cạnh đáy và cạnh bên là t.</p>
    <p>Đáy vuông nên \(AC^2=2t^2=SA^2+SC^2\). Theo định lí Pythagore đảo, tam giác ASC vuông tại S. Do đó MN vuông góc SC và tích vô hướng bằng 0, không phụ thuộc t.</p>`);
  const flight = (first) => item(32,first?'Máy bay đi tiếp 5 phút':'Vị trí máy bay ở phút thứ 30',
    first?'So sánh 5 phút tiếp theo với 10 phút đầu. Cộng vectơ dịch chuyển mới vào B.':'Từ M đến Q mất tổng cộng bao nhiêu phút? N chia đoạn theo tỉ số thời gian.',first?'1595':'2050',first?r`
      <p>Trong 10 phút, độ dịch chuyển từ A tới B là \((940-800;550-500;9-7)\), tức \((140;50;2)\) km.</p>
      <p>Trong 5 phút tiếp theo, vectơ dịch chuyển bằng một nửa, tức (70; 25; 1). Cộng vào B được C(1010; 575; 10). Tổng là 1010 + 575 + 10 = 1595.</p>`:r`
      <p>Chặng M → Q gồm 30 + 10 = 40 phút, vectơ dịch chuyển là (400; 200; 2). N ứng với 30/40 = 3/4 chặng.</p>
      <p>Cộng (300; 150; 1,5) vào M được N(1300; 750; 15,5). Đề chỉ hỏi hai tọa độ đầu: a + b = 1300 + 750 = 2050.</p>`);
  function lamps(first) {
    return item(19,'Khoảng cách giữa hai đèn','Chọn góc phòng trên sàn làm gốc. Khoảng cách tới hai tường là hai tọa độ ngang; khoảng cách tới sàn là cao độ.',first?'1,73':'2,45',r`
      <p>Hai đèn ở cùng góc phòng có thể biểu diễn bằng A(1; 1; ${first?2:3}) và B(2; 2; ${first?3:1}). Hiệu tọa độ là (1; 1; ${first?1:'−2'}).</p>
      <p>${first?r`\(AB=\sqrt{1+1+1}=\sqrt3\approx1{,}73\) m.`:r`\(AB=\sqrt{1+1+4}=\sqrt6\approx2{,}45\) m.`} Làm tròn đến hàng phần trăm sau khi lấy căn.</p>`);
  }
  const tigerQuartile = (first) => item(34,first?'Nhóm chứa Q₁ của mẫu tuổi thọ':'Nhóm chứa Q₃ của mẫu tuổi thọ',
    'Tính vị trí cần tìm trong 20 quan sát rồi cộng dồn tần số. Đề hỏi tổng hai biên, không yêu cầu nội suy.', first?'33':'35',r`
      <p>Từ các tần số 1, 3, 8, 6, 2 được tần số tích lũy 1, 4, 12, 18, 20.</p>
      <p>${first?'Vị trí 20/4 = 5 nằm sau 4 và không vượt 12, thuộc lớp [16; 17). Do đó a + b = 16 + 17 = 33.':'Vị trí 3 × 20/4 = 15 nằm sau 12 và không vượt 18, thuộc lớp [17; 18). Do đó a + b = 17 + 18 = 35.'}</p>`);
  const mode = (tigers) => item(33,tigers?'Nhóm mốt của tuổi thọ':'Nhóm mốt của chiều cao',
    'Các lớp có cùng độ rộng. Chọn lớp đông nhất, sau đó tính khoảng biến thiên của cả bảng.',tigers?'38':'355',tigers?r`
      <p>Tần số lớn nhất là 8 ở nhóm [16; 17) nên a = 16, b = 17. Toàn bộ bảng chạy từ 14 đến 19, do đó R = 5.</p><p>Vậy \(a+b+R=16+17+5=38\).</p>`:r`
      <p>Tần số lớn nhất là 200 ở nhóm [160; 165), nên a = 160, b = 165. Lớp cuối kết thúc ở 180, do đó R = 180 − 150 = 30.</p><p>Vậy \(a+b+R=160+165+30=355\).</p>`);

  function bridge(radius) {
    const result = radius===15?'12,71':'17,71';
    // O=(32,250), four SVG units per metre. K is the near intersection of MI
    // with the circular garden, not the centre I.
    const x=13.91768772235528, y=40-x*x/10, d=Math.hypot(40-x,30-y);
    const M=[32+4*x,250-4*y], K=[192+4*radius*(x-40)/d,130+4*radius*(30-y)/d];
    return item(24,`Cầu ngắn nhất · vườn bán kính ${radius} m`, 'Tìm khoảng cách nhỏ nhất từ bờ parabol tới tâm I. Cây cầu chỉ cần chạm mép vườn. Tối ưu bình phương khoảng cách để bỏ căn.',`${result} m`,r`
      <p><strong>1. Chọn trục và xác định bờ.</strong> Đặt O là gốc, Ox theo OB, Oy theo OA. Ta có A(0; 40), B(20; 0), I(40; 30). Parabol có đỉnh A và trục Oy nên \(y=ax^2+40\). Thay B được \(400a+40=0\), tức \(a=-1/10\).</p>
      ${figure(`M là điểm trên bờ AB. K là điểm gần M nhất trên đường tròn tâm I, bán kính ${radius} m. Cầu chỉ dài MK.`,278,`
        <path class="edge" d="M32 90V10H272V250H112Q72 90 32 90Z"/>
        <path class="guide" d="M32 90V250H112M32 130H192V250M${K}L192 130"/>
        <circle cx="192" cy="130" r="${4*radius}" fill="#cfeada" fill-opacity=".6" stroke="#087571" stroke-width="2"/>
        <path d="M${M}L${K}" stroke="#b94a20" stroke-width="4"/>
        <circle class="dot" cx="192" cy="130" r="3"/><circle class="dot" cx="${M[0]}" cy="${M[1]}" r="3"/><circle class="dot" cx="${K[0]}" cy="${K[1]}" r="3"/>
        <text x="13" y="267">O</text><text x="12" y="94">A</text><text x="107" y="269">B</text>
        <text x="198" y="125">I</text><text x="64" y="178">M</text><text x="${K[0]-5}" y="${K[1]-10}">K</text>
        <text x="84" y="122">40 m</text><text x="198" y="222">30 m</text>`)}
      <p><strong>2. Lập hàm cần tối thiểu hóa.</strong> Lấy \(M(x;40-x^2/10)\) với \(0\le x\le20\). Vì \(40-x\ge20>${radius}\), M luôn ngoài vườn. Theo bất đẳng thức tam giác, \(MK\ge MI-${radius}\), đạt dấu bằng khi K nằm trên đoạn MI.</p>
      <p>Đặt \(f(x)=MI^2\). Từ công thức khoảng cách và tọa độ M, I:</p>
      \[\begin{aligned}f(x)&=(x-40)^2\\&\quad+(10-x^2/10)^2\\&=\frac{x^4}{100}-x^2\\&\quad-80x+1700.\end{aligned}\]
      <p><strong>3. Vì sao chỉ có một điểm cực tiểu?</strong> Ta có \(25f'(x)=x^3-50x-2000\). Gọi vế phải là g(x). Trên [0; 5], \(g(x)\le125-2000<0\). Trên [5; 20], \(g'(x)=3x^2-50>0\), nên g tăng nghiêm ngặt.</p>
      <p>Thay lần lượt 13,91 và 13,92 được hai dấu âm, dương. Chia đôi khoảng hoặc dùng máy tính tìm nghiệm \(x_0\approx13{,}917688\). Vậy f giảm rồi tăng. Hai đầu mút cho \(f(0)=1700\), \(f(20)=1300\), đều lớn hơn \(f(x_0)\approx768{,}08772\).</p>
      <p><strong>4. Trừ bán kính đúng mã.</strong> Khoảng cách tới tâm là \(\sqrt{f(x_0)}\approx27{,}7144\) m. Cầu ngắn nhất dài khoảng <strong>${result} m</strong>, làm tròn đến xentimét.</p>
      <div class="warn"><p><strong>Đối chiếu hướng dẫn.</strong> Bảng in ghi +∞ tại 20 và một dòng ghi 768,8. Thay trực tiếp được 1300 tại 20 và khoảng 768,09 tại điểm cực tiểu. Đáp số cuối của đề vẫn đúng.</p></div>`);
  }
  const river = item(24,'Trạm nước trên bờ sông','Phản chiếu A qua bờ sông để đổi đường gấp khúc thành đường thẳng. Kiểm tra điểm cắt có nằm trên đoạn cho phép không.',r`\(1100\sqrt5\) m`,r`
    <p><strong>1. Dựng điểm đối xứng.</strong> Lấy T đối xứng với A qua đường thẳng A′B′. Khi M nằm trên bờ, \(AM=TM\). Do đó \(AM+MB=TM+MB\ge TB\).</p>
    ${figure('Đoạn TB đi qua M. Hai tam giác vuông TA′M và BB′M đồng dạng.',202,`
      <path class="edge" d="M14 105H306M36 50L146 105L278 39M36 50V160M278 39V105"/>
      <path class="guide" d="M36 160L146 105M36 95H46V105M268 105V95H278"/>
      <text x="20" y="47">A</text><text x="12" y="110">A′</text><text x="17" y="170">T</text>
      <text x="135" y="97">M</text><text x="281" y="31">B</text><text x="280" y="126">B′</text>
      <text x="64" y="66">500</text><text x="247" y="80">600</text><text x="125" y="147">1 000</text><text x="221" y="147">1 200</text>`)}
    <p><strong>2. Xét khi nào đạt dấu bằng.</strong> Đường thẳng TB cắt đoạn A′B′ tại M. Từ hai tam giác đồng dạng, \(A'M/MB'=500/600=5/6\). Vì tổng hai đoạn là 2 200 m nên A′M = 1 000 m và MB′ = 1 200 m.</p>
    <p><strong>3. Tính độ dài.</strong> Hai điểm T và B lệch nhau 2 200 m dọc bờ và 1 100 m theo phương vuông góc. Vậy \(TB=\sqrt{2200^2+1100^2}=1100\sqrt5\) m. Điểm M ở trên đoạn nên cận dưới đạt được.</p>
    <p><strong>Kiểm tra bằng đạo hàm.</strong> Đặt \(x=A'M\), \(u=2200-x\). Trên đoạn \(0\le x\le2200\) có</p>
    \[\begin{aligned}D(x)&=\sqrt{x^2+500^2}\\&\quad+\sqrt{u^2+600^2}.\end{aligned}\]
    <p>Đạo hàm là \(x/AM-u/BM\). Hai thương đều không âm. So sánh bình phương rồi khử mẫu dương, ta chỉ cần so sánh \(600^2x^2\) với \(500^2u^2\) vì hai vế cùng có \(x^2u^2\). Do đó đạo hàm cùng dấu với \(600x-500u\), đổi từ âm sang dương tại x = 1 000.</p>`);
  const drones = first => item(19,'Ba khoảng cách giữa ba drone','Tính lần lượt vectơ AB, BC, AC. Lấy căn cho từng khoảng cách trước khi cộng.',first?'≈ 31,473':'≈ 25,058',first?r`
    <p>A(1; 1; 1), B(5; 7; 9), C(9; 11; 4). Lấy điểm cuối trừ điểm đầu:</p>
    <ul><li>AB: (4; 6; 8), nên \(AB=\sqrt{116}=2\sqrt{29}\).</li>
    <li>BC: (4; 4; −5), nên \(BC=\sqrt{57}\).</li>
    <li>AC: (8; 10; 3), nên \(AC=\sqrt{173}\).</li></ul>
    <p>Tổng là \(2\sqrt{29}+\sqrt{57}+\sqrt{173}\), xấp xỉ 31,473. Làm tròn tới hàng phần mười được 31,5 như hướng dẫn.</p>`:r`
    <p>A(1; 0; 1), B(4; 7; 0), C(9; 1; 4). Tìm độ dài từ các độ chênh tọa độ:</p>
    <ul><li>AB: (3; 7; −1), nên \(AB=\sqrt{59}\).</li>
    <li>BC: (5; −6; 4), nên \(BC=\sqrt{77}\).</li>
    <li>AC: (8; 1; 3), nên \(AC=\sqrt{74}\).</li></ul>
    <p>Tổng bằng \(\sqrt{59}+\sqrt{77}+\sqrt{74}\), xấp xỉ 25,058. Kiểm tra: cộng hai vectơ đầu thu được vectơ thứ ba.</p>`);
  function cable(h) {
    const length=h===10?r`5\sqrt{13}`:r`3\sqrt{41}`;
    return item(19,`Dây cáp từ độ cao ${h} m`,'Góc 30° nằm giữa OB và trục Oy, không phải Ox. Xét tam giác vuông trong mặt đất trước.',r`\(AB=${length}\) m`,r`
      <p>A nằm trên Oz ở độ cao ${h} m, nên A(0; 0; ${h}). B ở mặt đất, nên \(z_B=0\). Quan sát từ trên xuống:</p>
      ${figure('Mặt phẳng Oxy nhìn từ trên. OH là thành phần theo Oy; HB song song với Ox.',161,`
        <path class="edge" d="M34 140V21H286M34 21L220 128.39"/>
        <path class="guide" d="M220 21V128.39H34M209 21V32H220"/>
        <text x="14" y="21">O</text><text x="13" y="148">x</text><text x="291" y="26">y</text>
        <text x="225" y="16">H</text><text x="225" y="145">B</text><text x="113" y="47">30°</text><text x="98" y="90">15 m</text>`)}
      <p>Hạ BH vuông góc Oy. Khi đó \(x_B=15\sin30^\circ=7{,}5\), \(y_B=15\cos30^\circ=15\sqrt3/2\). Vậy \(B(7{,}5;15\sqrt3/2;0)\).</p>
      <p>Tam giác AOB vuông tại O vì OA vuông góc mặt đất. Dùng ngay OB = 15 m:</p>
      \[AB=\sqrt{${h}^2+15^2}=${length}\ \text{m}.\]
      <p>Độ dài lớn hơn cả chiều cao lẫn đoạn OB. Không dùng 15 m làm một tọa độ riêng của B.</p>`);
  }

  // Compute from the printed frequencies, not rounded intermediate values in the key.
  function dispersion(kind) {
    const shot=kind==='shot'||kind==='sum', sum=kind==='sum';
    const freq=shot?[13,45,24,12,6]:kind==='12A'?[6,10,14,5,5]:[7,9,12,6,6];
    const center=shot?20:162.5;
    const rows=freq.map((f,i)=>{
      const x=shot?19.25+i*.5:152.5+5*i;
      return {x,f,d:x-center};
    });
    const n=freq.reduce((a,b)=>a+b,0);
    const total=rows.reduce((s,t)=>s+t.f*t.d,0);
    const squares=rows.reduce((s,t)=>s+t.f*t.d*t.d,0);
    const mean=center+total/n;
    const variance=squares/n-(total/n)**2;
    const sd=Math.sqrt(variance);
    const vi=x=>String(x).replace('.',',');
    const unit=shot?'m':'cm';
    const topic=sum?'Tổng hai giá trị trong mẫu ném tạ':shot?'Độ phân tán của cự li ném tạ':`Độ phân tán chiều cao lớp ${kind}`;
    const answer=sum?'≈ 0,80 (làm tròn tổng đến hàng phần trăm)':`s² = ${vi(+variance.toFixed(6))} ${unit}²; s ≈ ${vi(sd.toFixed(3))} ${unit}`;
    return item(35,topic,'Tìm trung điểm từng nhóm. Trừ cùng một mốc khỏi các trung điểm để tính với số nhỏ hơn mà không đổi phương sai.',answer,r`
      <p><strong>1. Đổi mốc tính.</strong> Đặt \(d_i=c_i-c\), với \(c_i\) là trung điểm nhóm và mốc c = ${vi(center)} ${unit}. Trung bình cũng giảm đi c nên các độ lệch so với trung bình không đổi.</p>
      <table class="dispersion"><caption>fᵢ là tần số, dᵢ là độ lệch so với mốc ${vi(center)}.</caption><thead><tr><th scope="col">cᵢ</th><th scope="col">fᵢ</th><th scope="col">dᵢ</th><th scope="col">fᵢdᵢ</th><th scope="col">fᵢdᵢ²</th></tr></thead>
        <tbody>${rows.map(({x,f,d})=>`<tr><th scope="row">${vi(x)}</th><td>${f}</td><td>${vi(d)}</td><td>${vi(f*d)}</td><td>${vi(f*d*d)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">Σ</th><td>${n}</td><td>—</td><td>${vi(total)}</td><td>${vi(squares)}</td></tr></tfoot></table>
      <p><strong>2. Tính trung bình và phương sai.</strong> Độ lệch trung bình so với mốc là ${vi(total)} : ${n} = ${vi(total/n)}. Cộng lại mốc được trung bình ${vi(mean)} ${unit}.</p>
      \[s^2=\frac{\sum f_i d_i^2}{n}-\left(\frac{\sum f_i d_i}{n}\right)^2.\]
      <p>Thay số: ${vi(squares)} : ${n} − (${vi(total/n)})² = <strong>${vi(+variance.toFixed(6))} ${unit}²</strong>. Lấy căn chưa làm tròn cho độ lệch chuẩn khoảng <strong>${vi(sd.toFixed(6))} ${unit}</strong>.</p>
      ${sum?`<div class="warn"><p><strong>3. Lưu ý cách làm tròn.</strong> Đề hỏi tổng <em>giá trị số</em> vì phương sai và độ lệch chuẩn khác đơn vị. Giữ đủ chữ số cho tổng ${vi((variance+sd).toFixed(6))}…, làm tròn một lần được 0,80. Hướng dẫn cộng hai số đã làm tròn 0,28 + 0,53 nên ghi 0,81. Đề không quy định độ chính xác.</p></div>`:
        shot?'<p>Đến hàng phần trăm, phương sai khoảng 0,28 m² và độ lệch chuẩn khoảng 0,53 m.</p>':
        kind==='12A'?'<p><strong>Đối chiếu.</strong> Tần số lớp cuối là 5 theo bảng, không phải 6 như ở dòng khai triển trong hướng dẫn. Kiểm tra tổng đủ 40 học sinh.</p>':
        '<p><strong>Đối chiếu.</strong> Tổng có trọng số là 6 475, chia cho 40 được 161,875 cm. Số 161,625 xuất hiện ở một bước trong PDF là trung bình của bảng khác.</p>'}`);
  }

  const bank={
    inc6:increasing(6),inc12:increasing(12),decreasing,minimum,sum:graphExtremes(false),difference:graphExtremes(true),
    hole:horizontal(true),horizontal:horizontal(false),rationalTable,lowPoint,cubicTable,neg:basis(-3),pos:basis(3),
    vector,range,s25:stdev(25),s36:stdev(36),s16:stdev(16),
  };
  const editions=[
    {code:'123',page:1,key:5,
      order:'inc6 decreasing minimum sum hole rationalTable lowPoint cubicTable neg vector range s25',
      tf:[rationalTF(true),pyramid(true)], short:[extremeSum(true),equalSides(true),flight(true),tigerQuartile(true)],
      writtenParts:[bridge(15),drones(true),dispersion('shot')]},
    {code:'345',page:8,key:12,
      order:'pos vector minimum range sum horizontal lowPoint s36 cubicTable inc12 rationalTable decreasing',
      tf:[cubicTF(true),cuboid(true)], short:[extremaLine(true),midpoints,lamps(true),mode(true)],
      writtenParts:[river,dispersion('12A'),cable(10)]},
    {code:'567',page:15,key:19,
      order:'neg minimum difference hole s16 rationalTable inc6 decreasing cubicTable vector lowPoint range',
      tf:[rationalTF(false),pyramid(false)], short:[extremeSum(false),equalSides(false),flight(false),tigerQuartile(false)],
      writtenParts:[bridge(10),drones(false),dispersion('sum')]},
    {code:'789',page:22,key:26,
      order:'minimum decreasing range sum rationalTable horizontal lowPoint inc12 s36 vector cubicTable pos',
      tf:[cubicTF(false),cuboid(false)], short:[extremaLine(false),midpoints,lamps(false),mode(false)],
      writtenParts:[river,dispersion('12B'),cable(12)]},
  ];
  const groups = p => [
    ['I','Trắc nghiệm nhiều lựa chọn',p.order.split(' ').map(key => bank[key])],
    ['II','Đúng hay sai theo thứ tự a, b, c, d',p.tf],
    ['III','Trả lời ngắn',p.short],
    ['IV','Tự luận',p.writtenParts],
  ];
  for (const p of editions) p.keyNote=`Đáp án và hướng dẫn chấm mã ${p.code} nằm ở trang ${p.key}–${p.key+2} của PDF. Xem các lưu ý đối chiếu trong lời giải.`;
  const practice=r`<section><h3>Tự luyện thêm · không tính điểm</h3>
    <ol><li>Tìm tổng hai giá trị cực trị của \(f(x)=x^3-3x+5\).</li>
      <li>Cho A(1; 2; 3), B(5; 4; 1). Vật đi thẳng đều từ A đến B trong 6 phút. Tìm vị trí sau 3 phút tiếp theo.</li>
      <li>Ba nhóm [0; 2), [2; 4), [4; 6) có tần số 1, 2, 1. Tính phương sai ghép nhóm.</li></ol>
    <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary><ol>
      <li>Đạo hàm đổi dấu tại −1 và 1. Hai giá trị là 7 và 3, tổng 10.</li>
      <li>Chặng mới dịch chuyển nửa vectơ AB, tức (2; 1; −1). Cộng vào B được (7; 5; 0).</li>
      <li>Trung điểm 1, 3, 5 cho trung bình 3. Phương sai bằng (4 + 0 + 4)/4 = 2.</li>
    </ol></details></section>`;
  addPhungKhacKhoanFinals(12, editions, 4, groups, practice);
})();
