// Existing bookmarks and scores use the site's own numbers, not textbook numbers.
// Keep 1–23 and all eleven reviews. The GDPT 2018 additions start at 24.
const G12_CHAPTERS = [
  {id: 1, title: 'Ứng dụng đạo hàm và khảo sát hàm số', intro: 'Đọc dấu đạo hàm, nối với đồ thị, rồi dùng để tìm phương án tốt nhất.'},
  {id: 2, title: 'Ôn tập: lũy thừa, hàm số mũ và lôgarit', intro: 'Kiến thức nền từ lớp 11, dùng lại khi tính đạo hàm và nguyên hàm.'},
  {id: 3, title: 'Nguyên hàm, tích phân và ứng dụng'},
  {id: 4, title: 'Đọc thêm: số phức', intro: 'Chuyên đề mở rộng. Các bài này không thuộc nội dung cốt lõi Toán 12 của chương trình GDPT 2018.'},
  {id: 5, title: 'Vectơ và phương pháp tọa độ trong không gian'},
  {id: 6, title: 'Ôn hình học: khối đa diện'},
  {id: 7, title: 'Ôn hình học: hình trụ, hình nón và hình cầu'},
  {id: 8, title: 'Góc, khoảng cách và mặt cầu trong không gian'},
  {id: 9, title: 'Độ phân tán của mẫu số liệu ghép nhóm'},
  {id: 10, title: 'Xác suất có điều kiện, xác suất toàn phần và Bayes'},
];

const G12_LESSONS = (() => {
  const r = String.raw;
  const lessons = [];
  function lesson(n, chapter, title, summary, theory, ...example) {
    lessons.push(studyLesson(12, G12_PRACTICE[n], g12LessonFigure, n, chapter, title, summary, `<p>${theory}</p>`, ...example));
  }

  lesson(1,1,'Sự đồng biến, nghịch biến của hàm số','Đi từ trái sang phải trên đồ thị. Ở đâu đường cong đi lên, ở đó giá trị hàm tăng.',
    r`Trên một khoảng, nếu \(f'(x)>0\) thì hàm đồng biến; nếu \(f'(x)<0\) thì hàm nghịch biến. Kết luận vẫn đúng khi đạo hàm bằng 0 tại hữu hạn điểm và giữ dấu ở các điểm còn lại.</p><p>Chia miền xét tại những điểm bị loại khỏi tập xác định, điểm đạo hàm bằng 0 hoặc không tồn tại. Xét từng khoảng, không gộp qua chỗ đứt.`,
    r`Tìm các khoảng đồng biến của \(f(x)=x^3-3x\).`,
    'Tách đạo hàm thành tích. Những điểm nào chia trục số thành các khoảng cần thử?', [
      r`Hàm xác định trên \(\mathbb R\). Đạo hàm \(f'(x)=3(x-1)(x+1)\) bằng 0 tại −1 và 1.`,
      'Hai thừa số cùng dấu khi x nhỏ hơn −1 hoặc lớn hơn 1. Ở giữa, chúng trái dấu.',
      r`Hàm đồng biến trên từng khoảng \((-\infty;-1)\) và \((1;+\infty)\), nghịch biến trên \((-1;1)\).`
    ], 'Tại x = −2, 0, 2, dấu đạo hàm lần lượt là +, −, +. Không dùng dấu của chính f thay cho dấu của đạo hàm.');

  lesson(2,1,'Cực trị của hàm số','Tìm chỗ đổi chiều, không chỉ tìm nơi đạo hàm bằng 0.',
    r`Nếu hàm liên tục tại điểm trong miền xét và đạo hàm đổi dấu từ dương sang âm khi đi qua đó, ta có cực đại. Từ âm sang dương cho cực tiểu. Phân biệt hoành độ \(x_0\), giá trị \(f(x_0)\) và điểm \((x_0;f(x_0))\) trên đồ thị.</p><p>Ví dụ \(x^3\) có đạo hàm bằng 0 tại 0 nhưng vẫn tăng qua 0. Ngược lại, \(|x|\) có cực tiểu tại 0 dù không có đạo hàm ở đó.`,
    r`Tìm cực tiểu của \(f(x)=x^2+4/x\) với \(x>0\).`,
    'Quy đồng đạo hàm để chỉ còn xét dấu của tử. Sau khi tìm x, em vẫn cần tính giá trị hàm.', [
      r`\(f'(x)=2x-4/x^2=2(x^3-2)/x^2\). Mẫu luôn dương.`,
      r`Đặt \(t=\sqrt[3]{2}\). Đạo hàm âm khi \(0 < x < t\), dương khi \(x>t\). Hàm đạt cực tiểu tại t.`,
      r`Vì \(t^3=2\) nên \(4/t=2t^2\). Giá trị cực tiểu là \(3t^2=3\sqrt[3]{4}\).`
    ], r`Giá trị khoảng 4,76; không nhầm với hoành độ khoảng 1,26 hoặc với riêng hệ số 3.`);

  lesson(3,1,'Giá trị lớn nhất và nhỏ nhất','Trên đoạn đóng, đừng bỏ quên hai đầu mút.',
    r`Hàm liên tục trên \([a;b]\) đạt cả giá trị lớn nhất và nhỏ nhất. So sánh giá trị ở a, b và các điểm bên trong nơi đạo hàm bằng 0 hoặc không tồn tại. Chỉ giữ điểm thuộc đoạn đã cho.`,
    r`Tìm hai giá trị lớn nhất, nhỏ nhất của \(f(x)=x^3-6x\) trên \([-1;4]\).`,
    'Đạo hàm có hai nghiệm. Có phải cả hai đều nằm trong đoạn không?', [
      r`Giải \(3x^2-6=0\), được \(x=\pm\sqrt2\). Loại \(-\sqrt2\) vì nhỏ hơn −1.`,
      r`Tính \(f(-1)=5\), \(f(4)=40\). Vì \((\sqrt2)^3=2\sqrt2\), có \(f(\sqrt2)=-4\sqrt2\).`,
      r`Giá trị nhỏ nhất là \(-4\sqrt2\) tại \(x=\sqrt2\); lớn nhất là 40 tại x = 4.`
    ], 'Hàm giảm từ −1 tới √2 rồi tăng tới 4. Đầu mút 4 cho giá trị lớn nhất dù đạo hàm tại đó khác 0.');

  lesson(4,1,'Tiệm cận đứng, ngang và xiên','Một nghiệm của mẫu số có thể chỉ tạo ra một điểm khuyết.',
    r`Đường \(x=a\) là tiệm cận đứng nếu ít nhất một giới hạn một phía tại a là vô cực. Khi \(x\to+\infty\) hoặc \(x\to-\infty\), nếu \(f(x)\to b\) thì \(y=b\) là tiệm cận ngang. Nếu \(f(x)-(mx+b)\to0\), với \(m\ne0\), thì \(y=mx+b\) là tiệm cận xiên.`,
    r`Tìm các tiệm cận của \(y=\dfrac{x-2}{x^2-4}\).`,
    'Ghi hai giá trị loại trước khi rút gọn, rồi xét giới hạn ở từng giá trị đó.', [
      r`Loại x = −2 và 2. Trên miền xác định, khử nhân tử \(x-2\) được \(y=1/(x+2)\).`,
      'Khi x tiến tới 2, giới hạn là 1/4: chỉ có điểm khuyết. Khi x tiến tới −2 từ bên phải, giá trị tiến tới dương vô cực.',
      'Ở cả hai phía vô cực, giá trị tiến về 0. Vậy tiệm cận đứng là x = −2, tiệm cận ngang là y = 0.'
    ], 'Đồ thị thiếu điểm (2; 1/4), không có đường tiệm cận đứng x = 2.');

  lesson(5,1,'Khảo sát và vẽ đồ thị hàm bậc ba','Dùng dấu đạo hàm, hai đầu đồ thị và các điểm đặc biệt để kiểm tra hình vẽ.',
    r`Ghi tập xác định, xét giới hạn ở hai đầu, tìm điểm dừng và dấu đạo hàm. Lập bảng biến thiên trước khi vẽ. Với hàm bậc ba có hai điểm cực trị, trung điểm của chúng là tâm đối xứng của đồ thị.`,
    r`Khảo sát \(f(x)=x^3-3x^2+2\). Xác định điểm cực tiểu trên đồ thị.`,
    'Đạo hàm có nhân tử chung x. Dấu đổi theo hướng nào tại mỗi nghiệm?', [
      r`Hàm xác định trên \(\mathbb R\). Hệ số bậc ba dương nên nhánh trái đi xuống vô hạn, nhánh phải đi lên vô hạn.`,
      r`\(f'(x)=3x(x-2)\). Từ trái qua phải, dấu là +, −, + qua hai mốc 0 và 2.`,
      'Hàm tăng tới (0; 2), giảm tới (2; −2), rồi tăng. Điểm cực tiểu là (2; −2), không chỉ là số −2.'
    ], r`Trung điểm hai cực trị là (1; 0). Thay \(x=1+t\) được \(f(1+t)=t^3-3t\), một hàm lẻ theo t.`);

  lesson(6,1,'Tương giao của các đồ thị','Thay đổi độ cao của đường ngang để thấy số nghiệm thay đổi.',
    r`Mỗi nghiệm phân biệt của \(f(x)=m\) cho một giao điểm của đồ thị với \(y=m\). Tại giá trị cực trị có thể xuất hiện tiếp xúc: một nghiệm kép vẫn chỉ cho một giao điểm.`,
    r`Khi nào \(x^3-3x+1=m\) có ba nghiệm phân biệt?`,
    'Tìm hai mức cao tại cực đại và cực tiểu. Thử kéo đường ngang tới chính các mức này.', [
      r`\(f'(x)=3(x-1)(x+1)\). Dấu của đạo hàm là +, −, + qua −1 và 1.`,
      r`Cực đại \(f(-1)=3\), cực tiểu \(f(1)=-1\). Mỗi khoảng đơn điệu cho đúng một giao điểm khi m nằm giữa hai mức đó.`,
      r`Vậy \(-1 < m < 3\). Tại m = −1 hoặc 3, chỉ có hai nghiệm phân biệt.`
    ], 'm = 2 vẫn cho ba nghiệm. Nếu lấy cận trên bằng 1 thì em đã bỏ sót trường hợp này.');

  lesson(7,2,'Ôn lũy thừa','Phân biệt tích các lũy thừa với lũy thừa của một lũy thừa.',
    r`Với \(a>0\), ta có \(a^m a^n=a^{m+n}\), \((a^m)^n=a^{mn}\), \(a^{-n}=1/a^n\). Với n nguyên dương, \(a^{1/n}=\sqrt[n]a\).`,
    r`Tính \(8^{2/3}\cdot 2^{-1}\) mà không dùng số thập phân.`,
    'Đưa 8 về cơ số 2 hoặc lấy căn bậc ba trước.', [
      r`\(8^{2/3}=(\sqrt[3]8)^2=4\).`,
      r`Nhân với \(2^{-1}=1/2\) được 2.`
    ], r`Cùng cơ số 2, số mũ của tích là \(3\cdot(2/3)-1=1\).`);

  lesson(8,2,'Ôn lôgarit','Tìm số mũ cần thiết để đi từ cơ số tới đối số.',
    r`Với \(a>0, a\ne1, b>0\), ta có \(\log_a b=c\) khi và chỉ khi \(a^c=b\). Lôgarit biến tích thành tổng và thương thành hiệu nếu các đối số dương. Không tách lôgarit của một tổng.`,
    r`Tính \(\log_2 12+\log_2 6-\log_2 9\).`,
    'Gộp lại trước khi thử tính từng lôgarit.', [
      r`Vì các đối số đều dương, biểu thức bằng \(\log_2(12\cdot6/9)\).`,
      r`Đối số rút gọn thành 8. Vì \(2^3=8\) nên kết quả bằng 3.`
    ], 'Một phép cộng lôgarit tương ứng một phép nhân, không phải cộng hai đối số.');

  lesson(9,2,'Hàm số mũ và hàm số lôgarit','Hàm ngược đổi vai trò đầu vào và đầu ra, nên hai đồ thị đối xứng qua y = x.',
    r`Với cơ số a dương, khác 1, hàm \(a^x\) xác định trên toàn trục số và luôn dương. Hàm \(\log_a x\) xác định khi \(x>0\). Cả hai cùng tăng nếu \(a>1\), cùng giảm nếu \(0 < a < 1\).`,
    r`So sánh hai đồ thị \(y=2^x\) và \(y=\log_2 x\): tìm điểm ứng với (2; 4) và các tiệm cận.`,
    'Đổi chỗ hai tọa độ. Trục hoành và trục tung cũng đổi chỗ qua đường y = x.', [
      'Vì 2² = 4 nên (2; 4) ở đồ thị mũ. Điểm (4; 2) ở đồ thị lôgarit.',
      'Hàm mũ tiến tới 0 khi x tiến về âm vô cực. Tiệm cận ngang là y = 0. Đồ thị lôgarit có tiệm cận đứng x = 0.'
    ], 'Hai điểm (0; 1) và (1; 0) cũng đổi chỗ.');

  lesson(10,2,'Phương trình mũ và lôgarit','Ghi điều kiện của từng lôgarit trước khi gộp chúng.',
    r`Hai lũy thừa cùng cơ số dương khác 1 bằng nhau khi hai số mũ bằng nhau. Trước khi dùng \(\log_a u+\log_a v=\log_a(uv)\) phải có cả \(u>0\) và \(v>0\), không chỉ \(uv>0\).`,
    r`Giải \(\log_2(x-1)+\log_2(x+1)=3\).`,
    'Miền xác định là giao hai điều kiện. Sau đó chuyển phương trình về một tích.', [
      'Hai đối số đều dương khi x > 1.',
      r`Gộp lại được \((x-1)(x+1)=2^3=8\), tức \(x^2=9\).`,
      'Loại −3 vì nằm ngoài miền xác định. Chỉ nhận 3.'
    ], 'Thay x = 3 vào hai lôgarit ban đầu được 1 + 2 = 3.');

  lesson(11,2,'Bất phương trình mũ và lôgarit','Cơ số trong khoảng (0; 1) làm đảo chiều so sánh.',
    r`Đưa hai vế về cùng cơ số. Nếu \(a>1\), hàm mũ và lôgarit đồng biến nên giữ chiều. Nếu \(0 < a < 1\), chúng nghịch biến nên đổi chiều. Mọi đối số lôgarit đều phải dương.`,
    r`Giải \(\log_{1/3}(x+1)\ge-1\).`,
    'Viết −1 dưới dạng lôgarit cùng cơ số. Điều kiện x + 1 > 0 có được bỏ đi không?', [
      r`Cần \(x>-1\). Vì \((1/3)^{-1}=3\), vế phải bằng \(\log_{1/3}3\).`,
      r`Hàm nghịch biến nên \(x+1\le3\). Kết hợp điều kiện được \(-1 < x\le2\).`
    ], 'Khi x = 2 có dấu bằng. Khi x = −1, đối số bằng 0 nên bị loại.');

  lesson(12,3,'Nguyên hàm','Đảo ngược phép lấy đạo hàm. Mọi nguyên hàm trên cùng một khoảng chỉ khác nhau một hằng số.',
    r`Nếu \(F'=f\) trên một khoảng thì họ nguyên hàm là \(F(x)+C\). Với \(x>0, p\ne-1\), một nguyên hàm của \(x^p\) là \(x^{p+1}/(p+1)\). Với \(1/x\), dùng \(\ln|x|\) trên mỗi khoảng không chứa 0.</p><p>Nguyên hàm của \(\cos x\) là \(\sin x\); của \(\sin x\) là \(-\cos x\); của \(e^x\) là chính nó. Với \(a>0, a\ne1\), một nguyên hàm của \(a^x\) là \(a^x/\ln a\).</p><p>Trên từng khoảng xác định, \(1/\cos^2x\) có nguyên hàm \(\tan x\), còn \(1/\sin^2x\) có nguyên hàm \(-\cot x\). Có thể tự kiểm bằng cách lấy đạo hàm.`,
    r`Tìm F biết \(F'(x)=2x+\cos(3x)\) và \(F(0)=4\).`,
    'Đạo hàm của sin(3x) có thêm hệ số nào? Cần bù hệ số đó ra sao?', [
      r`Một nguyên hàm của \(2x\) là \(x^2\). Đạo hàm của \(\sin(3x)\) bằng \(3\cos(3x)\), nên chia cho 3.`,
      r`\(F(x)=x^2+\sin(3x)/3+C\). Thay x = 0 cho C = 4.`
    ], r`Lấy đạo hàm của \(x^2+\sin(3x)/3+4\) thu lại đúng đề. Điều kiện ban đầu đã chọn một hàm duy nhất.`);

  lesson(13,3,'Tích phân xác định','Cộng các phần có dấu, rồi dùng giá trị của nguyên hàm ở hai đầu mút.',
    r`Nếu f liên tục trên \([a;b]\) và \(F'=f\), thì \(\int_a^b f(x)\,dx=F(b)-F(a)\). Đổi thứ tự hai cận làm đổi dấu. Có thể tách tích phân ở một điểm giữa hai cận. Hằng số C triệt tiêu khi lấy hiệu.`,
    r`Tính \(\displaystyle\int_0^3 (2x-2)\,dx\). Tại sao kết quả nhỏ hơn diện tích hình phẳng?`,
    'Đường thẳng cắt trục hoành ở đâu? Phần phía dưới đóng góp dấu gì?', [
      r`Một nguyên hàm là \(F(x)=x^2-2x\). Hiệu \(F(3)-F(0)=9-6=3\).`,
      'Trên [0; 1] tam giác dưới trục đóng góp −1; trên [1; 3] tam giác phía trên đóng góp 4. Tổng có dấu bằng 3.'
    ], 'Diện tích hình học cộng hai số dương 1 + 4 = 5. Không tự đổi âm thành dương khi đề chỉ hỏi tích phân.');

  lesson(14,3,'Diện tích và thể tích bằng tích phân','Mỗi lát nhỏ có chiều cao hoặc diện tích mặt cắt riêng.',
    r`Trên \([a;b]\), diện tích giữa hai đồ thị là \(\int_a^b |f(x)-g(x)|\,dx\). Chia khoảng tại nơi hai đường đổi vị trí. Nếu mặt cắt vuông góc Ox có diện tích \(S(x)\), thể tích bằng \(\int_a^b S(x)\,dx\). Với lát vành khăn, \(S=\pi(R^2-r^2)\), R là bán kính ngoài.`,
    r`Tính diện tích giữa \(y=x\) và \(y=x^2\) trên [0; 1]. Nếu quay miền đó quanh Ox thì thể tích bằng bao nhiêu?`,
    'Thử x = 1/2 để chọn đường phía trên. Khi quay, lấy hiệu bình phương chứ không bình phương hiệu.', [
      r`Trên [0; 1] có \(x\ge x^2\), nên diện tích bằng \(\int_0^1(x-x^2)\,dx=1/2-1/3=1/6\).`,
      r`Bán kính ngoài là x, trong là \(x^2\). Mặt cắt có diện tích \(\pi(x^2-x^4)\).`,
      r`Thể tích bằng \(\pi(1/3-1/5)=2\pi/15\).`
    ], 'Tại x = 0 và 1, hai đường gặp nhau nên diện tích lát cắt đều bằng 0.');

  lesson(15,4,'Số phức và biểu diễn hình học','Đọc phần thực, phần ảo và môđun trên một mặt phẳng.',
    r`Với \(i^2=-1\), số phức \(z=a+bi\) ứng với điểm (a; b). Phần ảo là số thực b, không phải bi. Số liên hợp \(\bar z=a-bi\) ứng với điểm đối xứng qua trục thực. Môđun \(|z|=\sqrt{a^2+b^2}\) là khoảng cách đến gốc.`,
    r`Cho \(z=-3+4i\). Tìm số liên hợp, môđun và tích của z với số liên hợp.`,
    'Đổi dấu tung độ khi lấy liên hợp. Khi nhân, dùng hiệu hai bình phương.', [
      r`\(\bar z=-3-4i\), còn \(|z|=\sqrt{9+16}=5\).`,
      r`\(z\bar z=(-3)^2-(4i)^2=9+16=25\).`
    ], 'Tích bằng bình phương môđun, luôn là số thực không âm.');

  lesson(16,4,'Cộng, trừ và nhân số phức','Thực hiện phép nhân phân phối rồi thay i² bằng −1.',
    r`Cộng hoặc trừ riêng phần thực và phần ảo. Khi nhân, hai tích chứa i cộng vào phần ảo, còn tích chứa \(i^2\) đổi dấu và góp vào phần thực.</p>\[\begin{aligned}&(a+bi)(c+di)\\&\quad=(ac-bd)+(ad+bc)i.\end{aligned}\]<p>Kiểm tra nhanh: nếu cả b và d bằng 0, ta thu lại tích hai số thực ac.`,
    r`Tính \((2+i)(3-i)\).`,
    'Tách bốn tích nhỏ. Đặc biệt, −i² bằng bao nhiêu?', [
      r`Nhân phân phối được \(6-2i+3i-i^2\).`,
      r`Do \(-i^2=1\), phần thực là \(6+1=7\), phần ảo là \(-2+3=1\). Kết quả \(7+i\).`
    ], 'Bình phương môđun của tích là 50. Hai thừa số cho 5 × 10 = 50.');

  lesson(17,4,'Phép chia số phức','Nhân cả tử và mẫu với số liên hợp của mẫu để đưa mẫu về số thực.',
    r`Với \(w\ne0\), ta có \(z/w=z\bar w/|w|^2\). Lấy liên hợp của mẫu, không phải của tử.`,
    r`Tính \((3+i)/(1-i)\).`,
    'Cần nhân 1 − i với số nào để thu được số thực dương?', [
      r`Nhân cả tử và mẫu với \(1+i\). Mẫu thành \(1-i^2=2\).`,
      r`Tử là \(3+4i+i^2=2+4i\). Chia cả hai thành phần cho 2 được \(1+2i\).`
    ], r`Nhân ngược: \((1+2i)(1-i)=3+i\).`);

  lesson(18,4,'Phương trình bậc hai hệ số thực trong ℂ','Biệt thức âm loại nghiệm thực nhưng vẫn cho một cặp nghiệm phức liên hợp.',
    r`Cho \(ax^2+bx+c=0\), hệ số thực và \(a\ne0\). Nếu \(\Delta=b^2-4ac<0\), hai nghiệm là \(x=(-b\pm i\sqrt{-\Delta})/(2a)\).`,
    r`Giải \(x^2+4x+5=0\) trong tập số phức.`,
    'Hoàn thành bình phương để xuất hiện −1.', [
      r`Ta có \((x+2)^2=-1\).`,
      r`Vì \(i^2=(-i)^2=-1\), hai nghiệm là \(-2+i\) và \(-2-i\).`
    ], 'Tổng hai nghiệm bằng −4, tích bằng 5. Cả hai đều phù hợp hệ thức Viète.');

  lesson(19,5,'Tọa độ trong không gian','Đọc ba thành phần theo thứ tự Ox, Oy, Oz. Từ điểm đầu tới điểm cuối, lấy cuối trừ đầu.',
    r`Nếu \(\overrightarrow{AB}=(u;v;w)\), thì \(u=x_B-x_A\), \(v=y_B-y_A\), \(w=z_B-z_A\). Độ dài \(AB=\sqrt{u^2+v^2+w^2}\). Trung điểm có từng tọa độ là trung bình của hai tọa độ tương ứng.`,
    'Cho A(1; 2; 3), B(4; 6; 15). Tìm khoảng cách AB và tọa độ trung điểm.',
    'Tính độ dài hình chiếu xuống mặt phẳng ngang rồi ghép thêm độ chênh cao.', [
      'Vectơ AB có tọa độ (3; 4; 12). Hình chiếu ngang dài 5.',
      r`\(AB=\sqrt{5^2+12^2}=13\). Trung điểm là \((2{,}5;4;9)\).`
    ], 'Từ A đến trung điểm chỉ đi nửa vectơ (3; 4; 12), nên đoạn này dài 6,5.');

  lesson(20,5,'Phương trình mặt phẳng','Một điểm cố định và một hướng vuông góc đủ để xác định mặt phẳng.',
    r`Mặt phẳng qua \(M(x_0;y_0;z_0)\) có pháp tuyến \(\vec n=(a;b;c)\ne\vec0\) gồm các điểm X sao cho \(\vec n\cdot\overrightarrow{MX}=0\). Khai triển được \(ax+by+cz+d=0\), với \(d=-ax_0-by_0-cz_0\).`,
    'Viết phương trình mặt phẳng qua M(1; 2; −1) có pháp tuyến (2; −3; 1).',
    'Giữ nguyên hệ số của x, y, z. Tìm hằng số bằng cách thay điểm M.', [
      r`Dạng tổng quát là \(2x-3y+z+d=0\).`,
      r`Thay M: \(2-6-1+d=0\) nên \(d=5\). Được \(2x-3y+z+5=0\).`
    ], 'Nhân cả phương trình với −1 không làm thay đổi mặt phẳng.');

  lesson(21,5,'Phương trình đường thẳng trong không gian','Một điểm cho nơi xuất phát, một vectơ khác 0 cho hướng di chuyển.',
    r`Đường qua A có vectơ chỉ phương \((u;v;w)\ne\vec0\) có dạng \(x=x_A+ut\), \(y=y_A+vt\), \(z=z_A+wt\) với cùng \(t\in\mathbb R\). Chỉ viết ba thương bằng nhau khi cả ba thành phần chỉ phương khác 0.`,
    'Viết phương trình đường qua A(1; 2; 3), B(3; 2; −1). Điểm C(5; 2; −5) có thuộc đường này không?',
    'Lấy B trừ A. Một thành phần bằng 0 có ý nghĩa gì?', [
      r`Chỉ phương là \((2;0;-4)\). Vậy \(x=1+2t,\ y=2,\ z=3-4t\).`,
      'Tại C, từ x = 5 suy ra t = 2. Thay vào cho y = 2 và z = −5 nên C thuộc đường.'
    ], 'Không viết (y − 2)/0. Tọa độ y không đổi trên đường này.');

  lesson(22,5,'Tích vô hướng và ứng dụng','Dùng hai cách tính cùng một tích để chuyển giữa tọa độ và góc.',
    r`Tích vô hướng của \((a;b;c)\) và \((u;v;w)\) là \(au+bv+cw\). Nếu cả hai vectơ khác 0, tích còn bằng tích hai độ dài nhân côsin góc giữa chúng. Tích bằng 0 khi hai hướng vuông góc.`,
    'Cho u = (1; 2; 2), v = (2; −1; 0). Tìm góc giữa u và v, rồi tính độ dài u + v.',
    'Tính tích vô hướng trước. Nếu hai hướng vuông góc, có thể kiểm tra bằng Pythagore.', [
      r`\(\vec u\cdot\vec v=2-2+0=0\). Hai vectơ khác 0 nên góc bằng 90°.`,
      r`Tổng có tọa độ \((3;1;2)\), dài \(\sqrt{9+1+4}=\sqrt{14}\).`
    ], 'Bình phương hai độ dài riêng là 9 và 5, tổng bằng 14.');

  lesson(23,6,'Khối đa diện và thể tích','Chọn đáy và đo đúng chiều cao vuông góc. Một cạnh xiên không nhất thiết là chiều cao.',
    r`Khối lăng trụ có diện tích đáy B và chiều cao h có thể tích \(V=Bh\). Khối chóp cùng đáy và chiều cao chỉ có thể tích \(Bh/3\). Với hai khối đồng dạng tỉ số k dương, tỉ số thể tích là \(k^3\).`,
    'Một khối chóp có đáy vuông cạnh 6 cm, chiều cao 9 cm. Cắt bằng mặt phẳng song song đáy qua trung điểm một cạnh bên. Khối chóp nhỏ ở đỉnh có thể tích bao nhiêu?',
    'Khối nhỏ có cả chiều cao lẫn mọi kích thước của đáy giảm theo cùng tỉ số.', [
      'Thể tích ban đầu là 6² × 9 : 3 = 108 cm³.',
      'Khối nhỏ đồng dạng với khối ban đầu theo tỉ số 1/2. Thể tích bằng 108 : 8 = 13,5 cm³.'
    ], 'Tính trực tiếp: cạnh đáy mới 3 cm, chiều cao 4,5 cm nên 3² × 4,5 : 3 = 13,5.');

  lesson(24,1,'Tối ưu trong thực tế','Chọn ẩn có đơn vị, xác định miền hợp lệ, rồi tìm và kiểm tra phương án tốt nhất.',
    r`Muốn tối thiểu hóa một khoảng cách không âm d, có thể tối thiểu hóa \(d^2\) để bỏ căn. Muốn tối đa hóa diện tích với chu vi cho trước, dùng ràng buộc loại bớt một ẩn. Luôn kiểm tra các biên và điều kiện nguyên nếu có.`,
    'Một khu vườn hình chữ nhật tựa vào bức tường dài. Có 40 m rào để làm ba cạnh còn lại. Chọn kích thước nào để diện tích lớn nhất?',
    'Hai cạnh nào cùng dùng một độ dài x? Cạnh dọc theo tường có cần rào không?', [
      r`Gọi x là độ dài một cạnh vuông góc tường. Cạnh còn lại dài \(40-2x\), với \(0 < x < 20\).`,
      r`Diện tích \(S=40x-2x^2\), đạo hàm \(S'=40-4x\). Dấu đổi từ + sang − tại x = 10.`,
      'Chọn cạnh vuông góc 10 m, cạnh song song 20 m. Diện tích lớn nhất là 200 m².'
    ], r`\(S=200-2(x-10)^2\le200\), và 10 + 20 + 10 = 40 m.`);

  lesson(25,1,'Khảo sát hàm phân thức','Chia đa thức để lộ tiệm cận và một phần dư dễ lấy đạo hàm.',
    r`Nếu \(f(x)=ax+b+c/(x-h)\), với \(c\ne0\), đồ thị có tiệm cận đứng \(x=h\) và tiệm cận \(y=ax+b\) (ngang nếu a = 0, xiên nếu a khác 0). Giao hai đường là tâm đối xứng. Xét đạo hàm riêng trên từng khoảng của miền xác định.`,
    r`Tìm các giá trị cực trị của \(y=\dfrac{x^2+4x+7}{x+1}\).`,
    'Chia tử cho mẫu trước. Xét cả hai phía của x = −1.', [
      r`Với \(x\ne-1\), ta có \(y=x+3+4/(x+1)\).`,
      r`Đạo hàm \(y'=1-4/(x+1)^2\) bằng 0 tại −3 và 1. Nó dương khi \(|x+1|>2\), âm khi \(0 < |x+1| < 2\).`,
      'Ở −3, dấu đổi từ + sang − nên giá trị cực đại là −2. Ở 1, dấu đổi từ − sang + nên giá trị cực tiểu là 6.'
    ], 'Hai cực trị thuộc hai nhánh khác nhau. Cực đại địa phương có thể nhỏ hơn cực tiểu của nhánh kia.');

  lesson(26,3,'Tích phân trong bài toán chuyển động','Vận tốc có dấu cho độ dịch chuyển, còn tốc độ cho quãng đường.',
    r`Khi vận tốc v liên tục theo thời gian, độ dịch chuyển từ a đến b là \(\int_a^b v(t)\,dt\). Quãng đường là \(\int_a^b |v(t)|\,dt\). Tách khoảng tại những thời điểm vận tốc đổi dấu.`,
    'Một vật chuyển động thẳng với v(t) = 2t − 4 (m/s) trong 5 giây đầu. Tính độ dịch chuyển và quãng đường.',
    'Khi nào vật đổi chiều? Ghi riêng độ dịch chuyển trước và sau thời điểm này.', [
      r`Vận tốc đổi dấu tại t = 2. Dùng nguyên hàm \(F(t)=t^2-4t\).`,
      'Hai giây đầu dịch chuyển −4 m. Ba giây sau dịch chuyển F(5) − F(2) = 5 − (−4) = 9 m.',
      'Độ dịch chuyển là −4 + 9 = 5 m. Quãng đường là 4 + 9 = 13 m.'
    ], 'Quãng đường luôn ít nhất bằng độ lớn của độ dịch chuyển.');

  lesson(27,7,'Hình trụ, hình nón và hình cầu','So sánh thể tích bằng cách giữ nguyên bán kính và chiều cao.',
    r`Với bán kính R, chiều cao h, thể tích khối trụ là \(\pi R^2h\), khối nón là \(\pi R^2h/3\). Khối cầu có thể tích \(4\pi R^3/3\), còn diện tích mặt cầu là \(4\pi R^2\). Chiều cao hình nón khác đường sinh.`,
    'Một quả cầu bán kính 3 cm vừa khít trong hộp trụ. Phần thể tích còn trống bằng bao nhiêu?',
    'Chiều cao hộp bằng đường kính quả cầu. Tìm thể tích hộp trước.', [
      r`Hộp có bán kính 3 và cao 6. Thể tích bằng \(54\pi\) cm³.`,
      r`Khối cầu chiếm \(36\pi\) cm³. Phần trống là \(18\pi\) cm³.`
    ], 'Phần trống bằng một phần ba hộp, đúng bằng thể tích khối nón cùng đáy và chiều cao với hộp.');

  lesson(28,5,'Phép toán vectơ và tâm hình hộp','Cộng theo đường đi, lấy trung bình để tìm tâm và trừ theo từng tọa độ.',
    r`Trong hình hộp \(ABCD.A'B'C'D'\), ba vectơ cạnh tại A có tổng bằng vectơ đường chéo \(\overrightarrow{AC'}\). Với trung điểm M của AB và điểm O bất kì, \(\overrightarrow{OA}+\overrightarrow{OB}=2\overrightarrow{OM}\).`,
    'Đặt gốc tại A, các trục lần lượt theo AB, AD, AA′ của hình hộp chữ nhật có ba kích thước 2, 4, 2. E là tâm đáy, F là tâm hộp. Tìm vectơ EF.',
    'Dùng hai đường chéo AC và AC′, không lấy trung điểm của hai cạnh bên bất kì.', [
      'Ta có C(2; 4; 0), C′(2; 4; 2). Lấy trung điểm với A cho E(1; 2; 0), F(1; 2; 1).',
      r`Lấy F trừ E: \(\overrightarrow{EF}=(0;0;1)\).`
    ], 'Hai tâm thẳng hàng theo phương thẳng đứng. EF dài bằng một nửa chiều cao.');

  lesson(29,8,'Mặt phẳng qua ba điểm và khoảng cách','Dùng hai hướng trong mặt phẳng để tìm một vectơ vuông góc với cả hai.',
    r`Qua ba điểm không thẳng hàng A, B, C, tìm vectơ khác 0 vuông góc với AB và AC rồi dùng một điểm để viết phương trình. Với \((P):ax+by+cz+d=0\) và \(M(u;v;w)\), khoảng cách là</p>\[\frac{|au+bv+cw+d|}{\sqrt{a^2+b^2+c^2}}.\]<p>Nếu M nằm trên (P), tử số bằng 0. Nhân cả phương trình mặt phẳng với cùng một số khác 0 không đổi khoảng cách.`,
    'Viết phương trình mặt phẳng qua A(1; 0; 0), B(0; 2; 0), C(0; 0; 3). Tính khoảng cách từ O đến mặt phẳng.',
    'Chọn dạng ax + by + cz = 6 để các hệ số nguyên. Vì sao có thể chọn vế phải khác 0?', [
      'Ba điểm nằm trên ba trục, đều khác gốc và không thẳng hàng. Mặt phẳng qua chúng không chứa O. Thay lần lượt vào phương trình cho a = 6, b = 3, c = 2.',
      r`Pháp tuyến \((6;3;2)\) có độ dài 7. Khoảng cách từ O tới \(6x+3y+2z-6=0\) là \(6/7\).`
    ], 'Tích vô hướng của (6; 3; 2) với (−1; 2; 0) và (−1; 0; 3) đều bằng 0.');

  lesson(30,8,'Góc và vị trí tương đối trong Oxyz','Phân biệt góc giữa hai vectơ với góc giữa hai đường thẳng hoặc giữa đường và mặt.',
    r`Góc giữa hai đường dùng hai vectơ chỉ phương, góc giữa hai mặt dùng hai pháp tuyến. Cả hai lấy trị tuyệt đối của tích vô hướng chia tích độ dài để tính côsin. Góc giữa đường có chỉ phương u và mặt có pháp tuyến n lại dùng</p>\[\sin\alpha=\frac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}.\]<p>Với hai đường không cùng phương, giải hệ tìm điểm chung: có nghiệm thì cắt nhau, không có nghiệm thì chéo nhau.`,
    'Đường thẳng có chỉ phương (1; 0; 1). Tính góc của đường với (Oxy).',
    'Chọn pháp tuyến của mặt ngang. Góc với pháp tuyến và góc với mặt cộng lại bao nhiêu?', [
      'Chọn pháp tuyến (0; 0; 1). Tích vô hướng bằng 1, hai độ dài là √2 và 1.',
      r`Suy ra \(\sin\alpha=1/\sqrt2\). Góc cần tìm là 45°.`
    ], 'Khi đi một đơn vị theo phương ngang, đường cũng tăng độ cao đúng một đơn vị.');

  lesson(31,8,'Phương trình mặt cầu','Mọi điểm trên mặt cầu đều cách tâm một khoảng R. Khối cầu còn gồm các điểm bên trong.',
    r`Mặt cầu tâm \(I(a;b;c)\), bán kính \(R>0\) có phương trình</p>\[\begin{aligned}R^2&=(x-a)^2+(y-b)^2\\&\quad+(z-c)^2.\end{aligned}\]<p>Nếu khoảng cách từ tâm đến một mặt phẳng bằng R thì mặt phẳng đó tiếp xúc mặt cầu.`,
    r`Tìm tâm và bán kính của mặt cầu \(x^2+y^2+z^2-2x+4y-6z=11\).`,
    'Hoàn thành bình phương theo từng biến, đặc biệt chú ý dấu của hệ số y.', [
      r`Cộng vào hai vế \(1+4+9=14\) để tạo ba bình phương.`,
      r`Ta có \((x-1)^2+(y+2)^2+(z-3)^2=25\). Tâm là (1; −2; 3), bán kính 5.`
    ], 'Đi từ tâm sang phải 5 đơn vị được (6; −2; 3). Thay vào phương trình ban đầu được 11.');

  lesson(32,8,'Chuyển động thẳng đều trong không gian','Với vectơ vận tốc không đổi, tỉ số thời gian bằng hệ số nhân của vectơ dịch chuyển.',
    r`Nếu vật đi từ A tới B trong T đơn vị thời gian và đi tiếp trong t đơn vị thì \(\overrightarrow{BC}=\dfrac tT\overrightarrow{AB}\). Muốn tìm C, cộng độ dịch chuyển mới vào B chứ không cộng vào A. Hai thời lượng phải cùng đơn vị.`,
    'Một thiết bị đi thẳng đều từ A(2; 1; 5) tới B(8; 3; 4) hết 4 giây. Sau 2 giây nữa nó ở đâu?',
    'Hai giây tiếp theo bằng mấy phần thời gian của chặng đầu?', [
      'Chặng đầu dịch chuyển (6; 2; −1). Hai giây tiếp theo dịch chuyển (3; 1; −0,5).',
      'Cộng vào B được C(11; 4; 3,5).'
    ], 'Tọa độ z đang giảm, nên sau khi đi tiếp phải nhỏ hơn 4.');

  lesson(33,9,'Đọc mẫu ghép nhóm và khoảng biến thiên','Dùng đầu mút để tính độ rộng, dùng trung điểm khi đại diện cho các quan sát trong nhóm.',
    r`Nhóm \([a;b)\) nhận a, không nhận b; giá trị đại diện là \((a+b)/2\). Khoảng biến thiên của mẫu ghép nhóm bằng đầu phải nhóm cuối có số liệu trừ đầu trái nhóm đầu có số liệu. Không thể suy ra chính xác hai cực trị của mẫu gốc.`,
    'Đường kính cây chia thành các nhóm từ [40; 45) đến [60; 65) cm, tần số 5, 20, 18, 7, 3. Tính cỡ mẫu và khoảng biến thiên.',
    'Một câu cần cộng tần số, câu còn lại cần đọc trục đo. Đừng dùng khoảng cách giữa hai trung điểm.', [
      'Cỡ mẫu bằng 5 + 20 + 18 + 7 + 3 = 53 cây.',
      'Hai biên ngoài là 40 và 65 cm. Khoảng biến thiên ghép nhóm là 65 − 40 = 25 cm.'
    ], 'Có 5 lớp rộng 5 cm nên tổng độ rộng là 25 cm. Không có nghĩa đường kính lớn nhất đo được đúng 65 cm.');

  lesson(34,9,'Tứ phân vị và khoảng tứ phân vị','Dùng tần số tích lũy để tìm nhóm chứa 25% và 75% số liệu, rồi nội suy trong nhóm.',
    r`Với \(r=1,3\), đặt \(p=rn/4\). Chọn nhóm có tần số tích lũy lần đầu đạt hoặc vượt p. Gọi L là đầu trái, h là độ rộng, f là tần số nhóm đó và F là tổng tần số trước nhóm. Khi các lớp liên tiếp, tính</p>\[Q_r=L+\frac{p-F}{f}h.\]<p>Khoảng tứ phân vị là \(\Delta_Q=Q_3-Q_1\), mô tả độ trải của nửa giữa mẫu.`,
    'Ba nhóm [0; 10), [10; 20), [20; 30) có tần số 4, 10, 6. Tìm khoảng tứ phân vị.',
    'Cộng dồn được 4, 14, 20. Xác định riêng nhóm chứa mỗi vị trí.', [
      r`Có 20 quan sát. Vị trí 5 nằm ở nhóm giữa nên \(Q_1=10+(5-4)\cdot10/10=11\).`,
      r`Vị trí 15 nằm ở nhóm cuối, nên \(Q_3=20+(15-14)\cdot10/6=65/3\).`,
      r`Hiệu \(\Delta_Q=65/3-11=32/3\approx10{,}67\).`
    ], 'Q₁ phải nằm giữa 10 và 20, Q₃ nằm giữa 20 và 30. Không dùng cùng một tần số cho cả hai.');

  lesson(35,9,'Phương sai và độ lệch chuẩn ghép nhóm','Nhân mỗi bình phương độ lệch với tần số của chính nhóm đó. Chỉ làm tròn khi đã tính xong.',
    r`Gọi \(c_i\) là trung điểm, \(f_i\) là tần số và \(n=\sum f_i\). Tính \(\bar x=\sum f_i c_i/n\), rồi dùng một trong hai công thức tương đương:</p>\[\begin{aligned}s^2&=\frac{\sum f_i(c_i-\bar x)^2}{n}\\&=\frac{\sum f_i c_i^2}{n}-\bar x^2.\end{aligned}\]<p>Độ lệch chuẩn \(s=\sqrt{s^2}\) có cùng đơn vị với dữ liệu. Công thức mô tả mẫu trong chương trình này chia cho n, không phải n − 1.`,
    'Thời gian chờ (phút) thuộc ba nhóm [0; 2), [2; 4), [4; 6) với tần số 2, 4, 2. Tính phương sai và độ lệch chuẩn.',
    'Ba trung điểm cách đều nhau. Hai nhóm ngoài có cùng tần số, nên trung bình nằm ở đâu?', [
      'Các trung điểm là 1, 3, 5. Trung bình bằng (2 × 1 + 4 × 3 + 2 × 5)/8 = 3 phút.',
      'Độ lệch là −2, 0, 2. Tổng bình phương có trọng số là 2 × 4 + 4 × 0 + 2 × 4 = 16.',
      r`Phương sai bằng 2 phút². Độ lệch chuẩn là \(\sqrt2\approx1{,}41\) phút.`
    ], 'Theo công thức thứ hai, trung bình bình phương là 88/8 = 11. Trừ 3² cũng được 2.');

  lesson(36,9,'So sánh độ ổn định của hai mẫu','Cùng trung bình và cùng khoảng biến thiên chưa chắc đã có cùng độ phân tán.',
    r`Khi hai mẫu đo cùng đại lượng, cùng đơn vị và có trung bình gần nhau, mẫu có độ lệch chuẩn nhỏ hơn tập trung quanh trung bình hơn. Khoảng biến thiên chỉ dựa vào hai biên. Khoảng tứ phân vị ít nhạy với các giá trị rất xa trung tâm.`,
    'Cùng các nhóm [0; 2), [2; 4), [4; 6), lớp A có tần số 1, 8, 1 còn lớp B có 4, 2, 4. Lớp nào có thời gian chờ ổn định hơn?',
    'Cả hai mẫu đối xứng quanh 3. Mỗi quan sát ở nhóm ngoài đóng góp bao nhiêu vào tổng bình phương độ lệch?', [
      'Hai trung bình ghép nhóm đều bằng 3, hai khoảng biến thiên đều bằng 6. Mỗi nhóm ngoài có độ lệch bình phương bằng 4.',
      'Phương sai A bằng 2 × 4/10 = 0,8. Phương sai B bằng 8 × 4/10 = 3,2.',
      'A tập trung hơn. Phương sai B gấp bốn lần nên độ lệch chuẩn B gấp hai lần A.'
    ], 'A có 8 trong 10 quan sát nằm ở nhóm giữa, phù hợp với độ lệch chuẩn nhỏ hơn.');

  lesson(37,10,'Xác suất có điều kiện','Khi đã biết B xảy ra, chỉ xét các trường hợp còn có thể xảy ra trong B.',
    r`Với \(P(B)>0\), định nghĩa \(P(A\mid B)=P(A\cap B)/P(B)\). Trong bảng đếm các kết quả đồng khả năng, mẫu số là số phần tử của B. Đổi thứ tự A và B thường làm thay đổi mẫu số.`,
    'Một lớp có 40 bạn. Có 24 bạn chơi cầu lông, 15 bạn chơi cờ, 9 bạn chơi cả hai. Chọn ngẫu nhiên một bạn. Biết bạn ấy chơi cờ, xác suất bạn đó cũng chơi cầu lông là bao nhiêu?',
    'Khoanh nhóm thỏa điều đã biết. Trong nhóm này có bao nhiêu bạn thỏa thêm điều được hỏi?', [
      'Đã biết bạn được chọn chơi cờ, nên nhóm đang xét chỉ còn 15 bạn, không phải 40.',
      'Trong 15 bạn đó có 9 bạn chơi cả hai. Xác suất bằng 9/15 = 3/5.'
    ], 'Nếu biết bạn đó chơi cầu lông rồi hỏi về cờ, kết quả là 9/24 = 3/8, khác 3/5.');

  lesson(38,10,'Sơ đồ cây và quy tắc nhân','Đi dọc một nhánh thì nhân. Nếu không hoàn lại, nhớ cập nhật số vật còn trong hộp.',
    r`Khi \(P(A)>0\), ta có \(P(A\cap B)=P(A)P(B\mid A)\). Nếu A và B độc lập thì \(P(B\mid A)=P(B)\). Các nhánh xuất phát từ cùng một nút phải có tổng xác suất bằng 1.`,
    'Hộp có 3 bi đỏ, 2 bi xanh. Rút ngẫu nhiên lần lượt hai viên không hoàn lại. Tính xác suất hai viên khác màu.',
    'Có hai thứ tự khác màu. Rút một viên xong, mẫu số lần thứ hai còn bao nhiêu?', [
      r`Đỏ rồi xanh có xác suất \((3/5)(2/4)=3/10\).`,
      r`Xanh rồi đỏ có xác suất \((2/5)(3/4)=3/10\).`,
      'Hai đường đi xung khắc, cộng được 3/5.'
    ], 'Nếu chọn cùng lúc, 3 × 2 = 6 cặp khác màu trong 10 cặp có thể, vẫn là 3/5.');

  lesson(39,10,'Công thức xác suất toàn phần','Một kết quả có thể đến từ nhiều nguồn. Tính phần đóng góp của từng nguồn trước khi cộng.',
    r`Nếu \(0 < P(A) < 1\), chia biến cố B theo hai nhánh A và biến cố đối:</p>\[\begin{aligned}P(B)&=P(A)P(B\mid A)\\&+P(\bar A)P(B\mid\bar A).\end{aligned}\]<p>Với nhiều nguồn, chúng phải đôi một xung khắc và phủ hết các khả năng.`,
    'Xưởng A làm 60% sản phẩm, xưởng B làm phần còn lại. Tỉ lệ sản phẩm lỗi tương ứng là 2% và 5%. Một sản phẩm ngẫu nhiên có xác suất lỗi bao nhiêu?',
    'Hình dung 1 000 sản phẩm với đúng các tỉ lệ đã cho. Mỗi xưởng đóng góp bao nhiêu sản phẩm lỗi?', [
      'Trong 600 sản phẩm của A có 12 sản phẩm lỗi; trong 400 sản phẩm của B có 20 sản phẩm lỗi.',
      'Tổng là 32 trên 1 000, nên xác suất lỗi bằng 0,032 = 3,2%.'
    ], '3,2% nằm giữa 2% và 5%. Không lấy trung bình cộng 3,5% vì hai xưởng không sản xuất bằng nhau.');

  lesson(40,10,'Công thức Bayes','Biết kết quả rồi hỏi ngược về nguồn: thu hẹp mẫu số về những trường hợp cho kết quả đó.',
    r`Khi \(P(A)>0, P(B)>0\), công thức Bayes là</p>\[P(A\mid B)=\frac{P(A)P(B\mid A)}{P(B)}.\]<p>Tử số là xác suất vừa từ nguồn A vừa có kết quả B. Mẫu số lấy mọi nguồn cho ra B, tính bằng xác suất toàn phần.`,
    'Xưởng A làm 60% sản phẩm, xưởng B làm 40%. Tỉ lệ lỗi tương ứng là 2% và 5%. Biết một sản phẩm ngẫu nhiên bị lỗi, xác suất nó đến từ A là bao nhiêu?',
    'Nếu có 1 000 sản phẩm, hãy chỉ nhìn các sản phẩm lỗi. Đây là nhóm nào trong sơ đồ?', [
      'Xác suất vừa từ A vừa lỗi bằng 0,6 × 0,02 = 0,012. Từ B và lỗi là 0,4 × 0,05 = 0,02.',
      'Xác suất lỗi chung là 0,032. Chia 0,012 cho 0,032 được 3/8 = 37,5%. Thay đổi thị phần của A trên thanh trượt để xem kết quả thay đổi thế nào dù tỉ lệ lỗi riêng của mỗi xưởng giữ nguyên.'
    ], 'Trong 32 sản phẩm lỗi của mô hình 1 000 sản phẩm, 12 đến từ A và 20 từ B. Hai tỉ lệ cộng lại bằng 100%.');

  return [...lessons, ...G12_REVIEWS].sort((a,b) => a.chapter-b.chapter || a.num-b.num);
})();

{
  const course = COURSES.find(c => c.id === '12');
  course.subtitle = '10 chương · 40 bài học, 11 bài ôn và kiểm tra, đề cuối học kỳ I';
  course.blurb = 'Giải tích, tọa độ không gian, thống kê ghép nhóm và xác suất có điều kiện.';
  course.chapters = G12_CHAPTERS;
  course.lessons = G12_LESSONS;
}
