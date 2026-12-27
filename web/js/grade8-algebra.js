// Free-form algebra belongs on paper: the graded items ask for a coefficient,
// a value or a choice, not a particular order or spelling of equivalent terms.
const G8_ALGEBRA = (() => {
  const r=String.raw;
  const mc=(prompt,choices,correct,hint,explain)=>({type:'mc',prompt,choices,correct,hint,explain});
  const num=(prompt,answer,hint,explain)=>({type:'num',prompt,answer,hint,explain});
  function unit(n,title,summary,concept,question,hint,steps,check,extra,exercises) {
    const lesson=studyLesson(8,exercises,g8Figure,n,n<=5?1:2,title,summary,concept,question,hint,steps,check);
    lesson.extra=extra;
    return lesson;
  }
  return [
    unit(1,'Đơn thức',
      'Hai mảnh ghép của một đơn thức là hệ số và phần biến. Thu gọn trước khi tìm hệ số, phần biến và bậc.',
      r`<p>Một số, một biến hoặc một tích của các số và biến là <strong>đơn thức</strong>. Ta chỉ dùng số mũ nguyên không âm của biến. Ví dụ \(-3x^2y\) là đơn thức; \(x+y\) là một tổng và \(3/x\) có biến ở mẫu nên không phải đơn thức.</p>
        <p>Nhân các hệ số với nhau; khi nhân hai lũy thừa cùng cơ số thì cộng số mũ. Sau thu gọn, mỗi biến xuất hiện một lần. Bậc của đơn thức khác 0 là tổng số mũ của các biến. Hằng số khác 0 có bậc 0; đơn thức 0 không có bậc.</p>
        <p>Hai đơn thức khác 0 <strong>đồng dạng</strong> khi phần biến giống nhau. Ta cộng hoặc trừ các hệ số và giữ nguyên phần biến, giống như đếm số tấm bìa cùng loại.</p>`,
      r`Thu gọn \(M=(-2xy^2)\cdot(3x^3y)\), nêu hệ số, phần biến và bậc.`,
      'Viết x thành x¹, y thành y¹. Chỉ cộng các số mũ của cùng một biến.',
      ['Hệ số là (−2) × 3 = −6.',r`Phần biến là \(x^{1+3}y^{2+1}=x^4y^3\). Do đó \(M=-6x^4y^3\).`,'Bậc bằng 4 + 3 = 7. Dấu âm và độ lớn của hệ số không ảnh hưởng tới bậc.'],
      'Thử x = 1, y = −1: biểu thức đầu là (−2) × (−3) = 6, biểu thức sau cũng bằng 6.',
      [['Thu gọn (−5x²y) × (−2xy³).','Hai hệ số âm nhân nhau cho 10; cộng số mũ được 10x³y⁴.'],['Gộp 7x²y − 3yx².','Đổi thứ tự yx² thành x²y. Phần biến giống nhau nên còn 4x²y.']],[
        mc('Biểu thức nào là đơn thức?', ['x + 2','3/x','−7y²','√x'],2,'Kiểm tra phép tính và số mũ của biến.','−7y² là tích của −7, y và y. Ba biểu thức khác chứa tổng, biến ở mẫu hoặc căn của biến.'),
        num('Đơn thức −3x²y³ có bậc bao nhiêu?',5,'Không cộng hệ số vào bậc.', 'Tổng số mũ của x và y là 2 + 3 = 5.'),
        num(r`Hệ số của \(\frac58x^4y\) là bao nhiêu? Viết dưới dạng thập phân.`,0.625,'Tách phần số rồi chia tử cho mẫu.', '5 : 8 = 0,625. Phần biến là x⁴y.'),
        mc('Đơn thức nào đồng dạng với −x²y?', ['3xy²','7yx²','x²','−xy'],1,'Đổi thứ tự các thừa số trước khi so sánh.', '7yx² = 7x²y. Các biến và số mũ đều trùng khớp.'),
        num('Tính −2x³y tại x = 2, y = −1.',16,'Tính lũy thừa trước rồi xét dấu.', '−2 × 8 × (−1) = 16.'),
        num('Hệ số của (−4xy)(2x²y) sau khi thu gọn là bao nhiêu?',-8,'Nhân hai phần số với nhau.', 'Tích là −8x³y², hệ số bằng −8.'),
        mc('Câu nào đúng về bậc?', ['0 có bậc 0','−5 có bậc 5','x có bậc 0','−5 có bậc 0'],3,'Phân biệt hằng số khác 0 và đơn thức 0.', 'Hằng số −5 không có biến nên có bậc 0. Đơn thức 0 không có bậc.'),
      ]),
    unit(2,'Đa thức và bậc sau khi thu gọn',
      'Đừng chọn ngay số mũ lớn nhất nhìn thấy. Hai hạng tử bậc cao có thể triệt tiêu nhau.',
      r`<p>Đa thức là tổng các đơn thức, mỗi đơn thức trong tổng là một hạng tử. Phép trừ là cộng với số đối. Một đơn thức cũng là một đa thức.</p>
        <p>Để thu gọn, ghép các hạng tử đồng dạng, cộng hệ số rồi bỏ các hạng tử có hệ số 0. Bậc của đa thức khác 0 là bậc lớn nhất trong các hạng tử <strong>còn lại</strong>. Chẳng hạn \(x^2y^3\) là một hạng tử bậc 5, không phải bậc 3. Đa thức 0 không có bậc.</p>`,
      'Thu gọn P = 4x³y − 2xy + 5 − 4yx³ + 7xy, tìm bậc và tính P tại x = −2, y = 3.',
      'Đưa các biến trong mỗi tích về cùng thứ tự. Giữ dấu ngay trước mỗi hạng tử.',
      ['4x³y và −4yx³ là hai số đối nhau. Bỏ cả hai khỏi tổng.','−2xy + 7xy = 5xy. Vậy P = 5xy + 5. Hai hạng tử còn lại có bậc 2 và 0, nên P có bậc 2.','Thay số: 5 × (−2) × 3 + 5 = −25.'],
      'Thay trực tiếp được −96 + 12 + 5 + 96 − 42 = −25. Dạng thu gọn giúp tránh hai phép tính lớn.',
      [['Tìm bậc của x⁵ − x⁵ + 3x²y² − 1.','Hai hạng tử bậc 5 triệt tiêu. Hạng tử 3x²y² còn lại có bậc 4.'],['Tính 2x² − 3x + 1 tại x = −1.','Viết (−1)² = 1. Giá trị là 2 + 3 + 1 = 6.']],[
        mc('Sau thu gọn, đa thức nào có đúng ba hạng tử?', ['3x² − 2x + 1','x² + x² + 1','x + y − y','x³'],0,'Gộp các hạng tử cùng phần biến.', '3x², −2x và 1 không đồng dạng nên còn cả ba hạng tử.'),
        num('Hệ số của x² trong 2x² + 3x − x² + 5 là bao nhiêu?',1,'Hệ số của −x² là bao nhiêu?', '2 − 1 = 1. Đa thức thu gọn là x² + 3x + 5.'),
        num('Tính x² + 2x − 3 tại x = 2.',5,'Thay cả hai chữ x.', '4 + 4 − 3 = 5.'),
        mc('Thu gọn 3x²y − 5x²y + 2xy.', ['0','−2xy','−2x²y + 2xy','8x²y + 2xy'],2,'So sánh số mũ của x trong từng hạng tử.', 'Chỉ gộp hai hạng tử đầu: (3 − 5)x²y = −2x²y. Hạng tử 2xy giữ nguyên.'),
        num('Bậc của 10x⁴y − x²y² + 8x³ − 2024 là bao nhiêu?',5,'Tìm bậc của từng hạng tử.', 'Các bậc lần lượt là 5, 4, 3, 0. Bậc lớn nhất là 5.'),
        num('Tìm bậc của x⁶ − y³ − x⁶ + 2xy.',3,'Thu gọn trước khi chọn bậc.', 'Hai hạng tử x⁶ và −x⁶ triệt tiêu. Bậc của −y³ + 2xy là 3.'),
        mc('Sau khi thu gọn 2xy − 2yx, kết luận nào đúng?', ['Bậc 2','Đa thức 0, không có bậc','Bậc 1','Bậc 0'],1,'Nhớ tính giao hoán của phép nhân.', 'xy = yx nên kết quả là 0. Không gán bậc 0 cho đa thức 0.'),
      ]),
    unit(3,'Cộng và trừ đa thức',
      'Khi trừ cả một đa thức, dấu trừ tác động lên từng hạng tử trong ngoặc, kể cả số tự do.',
      r`<p>Muốn cộng, bỏ ngoặc sau dấu cộng và ghép các hạng tử đồng dạng. Muốn trừ, cộng với đa thức đối. Chẳng hạn \(-(a-b+c)=-a+b-c\) vì đang nhân cả tổng với −1.</p>
        <p>Có thể xếp hạng tử theo cột. Chỗ trống ứng với hệ số 0. Muốn tìm đa thức M trong \(M+P=Q\), lấy \(Q-P\) rồi cộng P trở lại để kiểm tra.</p>`,
      'Tìm M biết M + (2x² − 3xy + 1) = 5x² + xy − 4.',
      'Lấy tổng trừ đa thức đã biết. Đừng bỏ ngoặc trước khi viết đủ các hạng tử.',
      ['M = (5x² + xy − 4) − (2x² − 3xy + 1).','Đổi dấu cả ba hạng tử sau: −2x² + 3xy − 1.','Gộp từng cột: M = 3x² + 4xy − 5.'],
      'Cộng lại, hệ số của xy là 4 − 3 = 1 và số tự do là −5 + 1 = −4, đúng vế phải.',
      [['Tính (3x² + 2x) + (x² − x).','(3 + 1)x² + (2 − 1)x = 4x² + x.'],['Đổi thứ tự hai đa thức trong một phép trừ có tác dụng gì?', 'Kết quả đổi dấu vì Q − P = −(P − Q).']],[
        num('Hệ số của x trong (3x² + 2x) + (x² − x) là bao nhiêu?',1,'Chỉ cộng các hạng tử có đúng một x.', '2x − x = x, tức hệ số bằng 1.'),
        mc('Tính (2x² + 3x) − (x² − x).', ['x² + 2x','3x² + 2x','3x² + 4x','x² + 4x'],3,'Dấu trừ trước ngoặc đổi dấu cả −x.', '2x² + 3x − x² + x = x² + 4x.'),
        num('Tính (2x² + 3x) + (x² − x) tại x = 2.',16,'Thu gọn thành một đa thức trước.', '3x² + 2x tại 2 là 12 + 4 = 16.'),
        mc('Rút gọn (3x² − 2x + 1) − (x² + x − 2).',['2x² − x − 1','2x² − 3x + 3','4x² − 3x + 3','2x² − 3x − 1'],1,'Xét riêng dấu của số tự do cuối cùng.', 'Trừ ngoặc sau tức cộng −x² − x + 2. Hệ số là 2, −3, 3.'),
        num('Số tự do của 2(x² + 3x) − 3(x − 2) là bao nhiêu?',6,'Đặt x = 0 để mọi hạng tử chứa biến đều mất.', 'Còn −3 × (−2) = 6.'),
        num('M + (2xy − 3) = −5xy + 9. Hệ số của xy trong M là bao nhiêu?',-7,'Trừ 2xy khỏi hạng tử cùng loại bên phải.', '−5 − 2 = −7. Thật vậy M = −7xy + 12.'),
      ]),
    unit(4,'Nhân đa thức',
      'Một tích hai nhị thức tạo ra bốn tích nhỏ trước khi thu gọn. Bảng nhân giúp giữ đúng cả dấu lẫn số hạng.',
      r`<p>Tính phân phối cho \(A(B+C)=AB+AC\). Áp dụng hai lần:</p>
        \[(A+B)(C+D)\]
        \[=AC+AD+BC+BD.\]
        <p>Mỗi ô là một tích của nhãn hàng và nhãn cột. Nếu nhãn là số âm, phải nhân cả dấu. Nhân xong mới cộng các ô đồng dạng.</p>`,
      'Một sân hình chữ nhật có hai cạnh 2x + 3 và x − 2 (m), x > 2. Viết đa thức diện tích rồi tính khi x = 5.',
      'Đặt 2x, 3 ở hai hàng; x, −2 ở hai cột. Điền bốn ô.',
      ['Hàng trên cho 2x² và −4x. Hàng dưới cho 3x và −6.','Gộp −4x + 3x = −x. Diện tích là 2x² − x − 6 (m²).','Tại x = 5 được 50 − 5 − 6 = 39 m².'],
      'Đo theo hai cạnh: 13 × 3 = 39 m². Cùng kết quả với đa thức.',
      [['Khai triển (x + 2)(x + 3).','x² + 3x + 2x + 6 = x² + 5x + 6.'],['Nhân (x − y)(x + y). Vì sao không còn hạng tử xy?', 'Hai tích xy và −yx triệt tiêu nhau, còn x² − y².']],[
        mc('Phân phối 2x vào x − 3 được gì?', ['2x² − 3','2x² − 6x','2x² + 6x','2x − 6'],1,'Nhân 2x với cả −3.', '2x × x = 2x² và 2x × (−3) = −6x.'),
        num('Hệ số của x trong (x + 2)(x + 5) là bao nhiêu?',7,'Có hai tích chứa đúng một x.', '5x + 2x = 7x.'),
        num('Tính (x + 1)(x − 1) tại x = 5.',24,'Có thể thay số trước khi nhân.', '6 × 4 = 24.'),
        mc('Khai triển (2x − 1)(x + 4).',['2x² + 9x − 4','2x² + 7x + 4','2x² + 7x − 4','2x² − 7x − 4'],2,'Giữ dấu trừ ở hàng −1. Kiểm tra giá trị tại x = 1.', '2x² + 8x − x − 4 = 2x² + 7x − 4. Tại x = 1 được 5, không phải 7.'),
        num('Hệ số của x trong (x − 2)(x − 2) là bao nhiêu?',-4,'Hai tích chéo cùng dấu.', '−2x − 2x = −4x.'),
        num('Hệ số của x² trong (2x² − 3x + 1)(x − 2) là bao nhiêu?',-7,'Tìm các ô có tổng số mũ đúng bằng 2.', '2x² × (−2) và (−3x) × x cho −4x² − 3x² = −7x².'),
      ]),
    unit(5,'Chia đa thức cho đơn thức',
      'Muốn chia hết, mỗi hạng tử sau khi thu gọn đều phải chia hết cho đơn thức chia khác 0.',
      r`<p>Chia hai đơn thức: chia hệ số rồi trừ số mũ của từng biến cùng tên. Muốn thương vẫn là đơn thức, mỗi số mũ ở số bị chia phải không nhỏ hơn số mũ tương ứng ở số chia. Biến vắng mặt có số mũ 0.</p>
        <p>Vì \(M(P+Q)=MP+MQ\), ta chia từng hạng tử của tổng cho M. Nếu một hạng tử bằng đúng M, thương của nó là 1 chứ không phải 0. Khi thay số vào phép chia ban đầu, kiểm tra giá trị số chia khác 0.</p>`,
      r`Chia \(12x^3y^2-8x^2y^3+4x^2y^2\) cho \(4x^2y^2\).`,
      'So sánh số mũ x và y của từng hạng tử với 2. Chú ý hạng tử cuối.',
      ['Hạng tử thứ nhất: 12 : 4 = 3. Số mũ x giảm từ 3 xuống 1, hai thừa số y² khử nhau. Được 3x.','Hạng tử thứ hai cho −2y; hạng tử cuối bằng đúng số chia nên cho 1.','Cộng ba thương: 3x − 2y + 1.'],
      'Nhân từng hạng tử với 4x²y² sẽ khôi phục đủ ba hạng tử ban đầu.',
      [['Tính (4x³y − 2x²y²) : (2x²y).','Hai thương là 2x và −y nên kết quả là 2x − y.'],['Vì sao 6x²y không chia hết cho 3xy² trong các đa thức?', 'Số mũ y là 1, nhỏ hơn 2. Thương 2x/y có biến ở mẫu.']],[
        mc('Tính (8x² + 4x) : (4x).',['2x + 1','2x','2x + 4','4x + 1'],0,'Hạng tử 4x phải được chia cho 4x.', '8x² : 4x = 2x và 4x : 4x = 1.'),
        num('Số tự do trong thương (12x³ − 6x²) : (3x²) là bao nhiêu?',-2,'Tìm hạng tử có cùng phần biến với số chia.', 'Thương là 4x − 2 nên số tự do là −2.'),
        num('Tính (6x² + 9x) : (3x) tại x = 2.',7,'Có thể chia cả hai hạng tử cho 3x trước.', 'Thương 2x + 3 tại x = 2 là 7.'),
        mc('Đơn thức nào chia hết cho 3xy²?', ['6x²y','9xy','5y²z','2x³y²'],3,'Hệ số có thể là phân số. Quan trọng là số mũ của từng biến.', '2x³y² cho thương (2/3)x². Hai lựa chọn đầu thiếu y và lựa chọn thứ ba thiếu x.'),
        num('Sau khi chia 15x⁴y³ cho 5x²y, số mũ của y là bao nhiêu?',2,'Khi chia hai lũy thừa cùng cơ số, trừ các số mũ.', 'y³ : y = y² nên số mũ là 2.'),
        mc('Giá trị nào không được thay vào phép chia (9x² − 6x) : (3x)?',['−1','0','1','2'],1,'Xét số chia của biểu thức ban đầu.', '3x bằng 0 tại x = 0. Đa thức thương 3x − 2 vẫn tính được ở 0 nhưng phép chia ban đầu thì không.'),
      ]),
    unit(6,'Bình phương của tổng, hiệu và hiệu hai bình phương',
      'Vì sao (a + b)² có thêm 2ab? Cắt một hình vuông thành bốn phần để thấy hai hình chữ nhật thường bị bỏ quên.',
      r`<p>Hằng đẳng thức là đẳng thức đúng với mọi giá trị của biến mà hai vế xác định. Ba công thức sau đúng với mọi biểu thức A, B nhận giá trị thực:</p>
        \[(A+B)^2=A^2+2AB+B^2,\]
        \[(A-B)^2=A^2-2AB+B^2,\]
        \[A^2-B^2=(A-B)(A+B).\]
        <p>Hình minh họa dùng độ dài dương. Với mọi dấu, có thể kiểm chứng bằng cách nhân hai ngoặc. Trong bình phương của hiệu, hai tích chéo đều là −AB; trong hiệu hai bình phương, chúng trái dấu và triệt tiêu.</p>`,
      'Tìm giá trị nhỏ nhất của P = x² − 8x + 21 với x là số thực.',
      'Muốn biến x² − 8x thành một bình phương, cần thêm bình phương của nửa hệ số −8.',
      ['Tách 21 = 16 + 5.','x² − 8x + 16 = (x − 4)², nên P = (x − 4)² + 5.','Bình phương không âm, vậy P ≥ 5. Tại x = 4, bình phương bằng 0 nên giá trị nhỏ nhất đúng là 5.'],
      'Thay x = 4 vào đề được 16 − 32 + 21 = 5. Phải chỉ ra cả cận dưới và giá trị x đạt cận.',
      [['Tính nhanh 99 × 101.','(100 − 1)(100 + 1) = 100² − 1 = 9 999.'],['Rút gọn (x + 2)² − (x − 3)(x + 3).','x² + 4x + 4 − (x² − 9) = 4x + 13.']],[
        num('Hệ số của x trong (x + 5)² bằng bao nhiêu?',10,'Hạng tử giữa là hai lần tích.', '2 × x × 5 = 10x.'),
        mc('Khai triển (3x − 2)².', ['9x² − 4','9x² − 6x + 4','9x² − 12x + 4','3x² − 12x + 4'],2,'Bình phương cả 3 và x; nhớ dấu của tích chéo.', 'Hai tích chéo đều là −6x nên hệ số giữa là −12.'),
        mc('Viết x² − 36 thành tích.', ['(x − 6)²','(x − 6)(x + 6)','(x − 18)(x + 2)','(x + 6)²'],1,'Đây là hiệu của hai bình phương, không phải bình phương của hiệu.', '36 = 6² nên x² − 6² = (x − 6)(x + 6).'),
        num('Trong (3x − 7y)² = 9x² − kxy + 49y², k bằng bao nhiêu?',42,'Dấu trừ đã viết trước k.', '−2 × 3x × 7y = −42xy nên k = 42.'),
        num('Tính (x + 3)² tại x = 2.',25,'Tính trong ngoặc trước.', '(2 + 3)² = 25.'),
        mc('Biểu thức nào bằng 4x² − 9?', ['(2x − 3)²','(4x − 3)(x + 3)','(2x + 3)²','(2x − 3)(2x + 3)'],3,'Viết 4x² thành bình phương một đơn thức.', '(2x)² − 3² là hiệu hai bình phương.'),
        num('Tính nhanh 101² − 1.',10200,'Viết 1 = 1² rồi dùng hiệu hai bình phương.', '(101 − 1)(101 + 1) = 100 × 102 = 10 200.'),
      ]),
    unit(7,'Lập phương của tổng, hiệu và tổng, hiệu hai lập phương',
      'Nhìn vị trí số mũ 3: nó đặt ngoài cả ngoặc hay đặt riêng trên từng số hạng?',
      r`<p>Nhân bình phương của tổng với thêm một ngoặc A + B. Hệ số ở giữa là 3 vì có ba cách chọn B từ một trong ba ngoặc và ba cách chọn hai lần B.</p>
        \[\begin{aligned}(A+B)^3&=A^3+3A^2B\\&\quad+3AB^2+B^3,\\ (A-B)^3&=A^3-3A^2B\\&\quad+3AB^2-B^3.\end{aligned}\]
        <p>Khi chỉ có hai lập phương, ta cần một tích sao cho các hạng tử ở giữa triệt tiêu:</p>
        \[\begin{aligned}A^3+B^3&=(A+B)\\&\;\cdot(A^2-AB+B^2),\end{aligned}\]
        \[\begin{aligned}A^3-B^3&=(A-B)\\&\;\cdot(A^2+AB+B^2).\end{aligned}\]
        <p>Dấu trước AB trong ngoặc thứ hai ngược với dấu trong ngoặc thứ nhất. Dấu trước B² luôn là dấu cộng.</p>`,
      'Chứng minh (x + 2)(x² − 2x + 4) − x³ không phụ thuộc vào x.',
      'Nhận ra 4 = 2² và kiểm tra dấu ở hạng tử giữa của ngoặc thứ hai.',
      ['Dùng công thức tổng hai lập phương với A = x và B = 2.','Tích hai ngoặc là x³ + 2³ = x³ + 8.','Trừ x³ còn 8. Không còn biến nên kết quả không phụ thuộc vào x.'],
      'Thử x = −2 thì tích bằng 0, trừ (−2)³ cũng được 8. Thử số chỉ giúp soát lỗi, không thay thế chứng minh.',
      [['Khai triển (2x − 1)³.','8x³ − 3 × 4x² + 3 × 2x − 1 = 8x³ − 12x² + 6x − 1.'],['Phân tích x³ + 27.','Nhận 27 = 3³. Kết quả là (x + 3)(x² − 3x + 9).']],[
        num('Hệ số của x² trong (x + 3)³ là bao nhiêu?',9,'Dùng hạng tử 3A²B.', '3 × x² × 3 = 9x².'),
        num('Hệ số của x² trong (2x − 1)³ bằng bao nhiêu?',-12,'Bình phương cả 2x rồi nhân với −3.', '−3 × 4x² = −12x².'),
        mc('Phân tích x³ + 27 thành nhân tử.', ['(x + 3)³','(x + 3)(x² + 3x + 9)','(x + 3)(x² − 3x + 9)','(x − 3)(x² + 3x + 9)'],2,'Dấu trước 3x phải giúp triệt tiêu hai tích bậc hai.', 'Với B = 3, công thức tổng hai lập phương cho (x + 3)(x² − 3x + 9).'),
        mc('Khai triển (x − 2)³.', ['x³ − 6x² + 12x − 8','x³ − 8','x³ + 6x² − 12x − 8','x³ − 6x² − 12x − 8'],0,'Hai hạng tử chứa lũy thừa lẻ của −2 mang dấu âm.', 'Hệ số lần lượt là 1, −6, 12, −8.'),
        num('Tính (x + 1)³ − x³ tại x = 2.',19,'Thay vào từng lập phương, không lấy lập phương của hiệu.', '3³ − 2³ = 27 − 8 = 19.'),
        mc('Biểu thức nào bằng 8x³ − 1?', ['(2x − 1)³','(2x + 1)(4x² − 2x + 1)','(2x − 1)(4x² − 2x + 1)','(2x − 1)(4x² + 2x + 1)'],3,'Đặt A = 2x, B = 1 trong hiệu hai lập phương.', 'Dấu trừ ở ngoặc thứ nhất đi cùng dấu cộng trước 2x ở ngoặc thứ hai.'),
        num('Tính nhanh 1001³ − 1.',1003003000,'Dùng hiệu hai lập phương để tách thừa số 1 000.', '1 000 × (1 002 001 + 1 001 + 1) = 1 003 003 000.'),
      ]),
    unit(8,'Phân tích đa thức thành nhân tử',
      'Đi ngược phép phân phối: biến một tổng thành tích. Hãy tìm nhân tử chung trước, rồi mới thử nhóm hoặc dùng hằng đẳng thức.',
      r`<p>Phân tích thành nhân tử là viết đa thức dưới dạng tích. Ví dụ \(ax+ay=a(x+y)\). Nếu không có nhân tử chung cho mọi hạng tử, hãy nhóm để tạo một ngoặc lặp lại. Khi đặt dấu trừ trước một nhóm, đổi dấu tất cả hạng tử trong nhóm.</p>
        <p>Nhìn hai hạng tử, thử hiệu hai bình phương hoặc tổng, hiệu hai lập phương. Nhìn ba hạng tử, kiểm tra hạng tử giữa có đúng bằng hai lần tích có dấu không. Cuối cùng nhân ngược để soát từng hệ số.</p>`,
      'Phân tích x³ + 2x² − 9x − 18 thành nhân tử.',
      'Ghép hai hạng tử đầu, ghép hai hạng tử cuối. Thử đặt −9 ra ngoài nhóm thứ hai.',
      ['Nhóm thành x²(x + 2) − 9(x + 2).','Đặt (x + 2) chung: (x + 2)(x² − 9).','Tiếp tục tách hiệu hai bình phương: (x + 2)(x − 3)(x + 3).'],
      'Nhân hai ngoặc cuối được x² − 9. Nhân tiếp với x + 2 thu lại đúng bốn hạng tử đã cho.',
      [['Phân tích 2x³ − 8x.','Đặt 2x chung rồi dùng hiệu hai bình phương: 2x(x − 2)(x + 2).'],['Giải x² − 5x = 0. Vì sao không chia ngay cho x?', 'x(x − 5) = 0 nên x = 0 hoặc x = 5. Chia cho x làm mất nghiệm 0.']],[
        mc('Phân tích x² + 6x + 9.', ['(x − 3)²','(x + 3)²','(x + 9)²','(x − 3)(x + 3)'],1,'Kiểm tra hạng tử giữa khi bình phương một tổng.', '6x = 2 × x × 3 và 9 = 3² nên được (x + 3)².'),
        mc('Phân tích 9x² − 4.', ['(9x − 2)(x + 2)','(3x − 2)²','(3x − 2)(3x + 2)','(3x + 2)²'],2,'Tìm hai biểu thức khi bình phương cho 9x² và 4.', '(3x)² − 2² = (3x − 2)(3x + 2).'),
        num('Trong x³ + 8 = (x + 2)(x² + kx + 4), k bằng bao nhiêu?',-2,'Dùng tổng hai lập phương, chú ý dấu.', 'Hạng tử giữa của ngoặc thứ hai là −2x nên k = −2.'),
        mc('Phân tích ax + ay − bx − by.', ['(a − b)(x − y)','(a + b)(x + y)','(a + b)(x − y)','(a − b)(x + y)'],3,'Đặt −b ra ngoài hai hạng tử cuối.', 'a(x + y) − b(x + y) = (a − b)(x + y).'),
        num('Có bao nhiêu nghiệm thực phân biệt của x⁴ − 16 = 0?',2,'Dùng hiệu hai bình phương hai lần. Xét xem x² + 4 có thể bằng 0 không.', 'Tích (x − 2)(x + 2)(x² + 4) bằng 0 tại 2 và −2. Thừa số cuối luôn dương.'),
        num('Tính x² + 10x + 25 tại x = −4.',1,'Viết thành bình phương một tổng.', '(x + 5)² = (−4 + 5)² = 1.'),
      ]),
  ];
})();
