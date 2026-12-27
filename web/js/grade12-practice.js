// Stable lesson and review IDs also identify saved scores. Fractions use text
// only where a reduced fraction is explicitly requested, not for general numbers.
const {practice:G12_PRACTICE, reviews:G12_REVIEWS} = (() => {
  const mc = (prompt, choices, correct, hint, explain) => ({type:'mc',prompt,choices,correct,hint,explain});
  const num = (prompt, answer, hint, explain) => ({type:'num',prompt,answer,hint,explain});
  const frac = (prompt, answer, hint, explain) => ({type:'text',prompt:prompt+' Viết phân số tối giản.',answer,hint,explain});
  const practice = {
    1:[
      mc('Hàm nào đồng biến trên toàn bộ ℝ?', ['y = x²','y = x³','y = −x','y = 1/x'],1,'Xét cả tập xác định và dấu đạo hàm.','Đạo hàm 3x² dương trừ tại 0. Hàm x³ vẫn tăng qua 0.'),
      mc('Hàm y = x³ − 3x nghịch biến trên khoảng nào?', ['(−∞; −1)','(1; +∞)','(−1; 1)','(0; 2)'],2,'Xét dấu 3(x − 1)(x + 1).','Hai thừa số trái dấu giữa hai nghiệm −1 và 1.'),
      num('Đạo hàm của y = x³ − 3x tại x = 2 bằng bao nhiêu?',9,'Tính đạo hàm trước khi thay số.','3 × 2² − 3 = 9.'),
      mc('Đạo hàm âm trên từng khoảng (−∞; 1), (1; +∞). Có thể kết luận gì?', ['Nghịch biến trên từng khoảng ấy','Nghịch biến trên ℝ','Đồng biến trên mỗi khoảng','Có cực tiểu tại 1'],0,'Không biết hàm có xác định tại 1 hay không.','Dấu âm cho kết luận riêng trên từng khoảng. Không được tự nối qua 1.'),
    ],
    2:[
      num('Hàm y = x³ có bao nhiêu điểm cực trị?',0,'Đạo hàm ở hai phía của 0 có đổi dấu không?','3x² không âm ở cả hai phía. Điểm dừng 0 không phải cực trị.'),
      mc('Nếu f liên tục tại a và đạo hàm đổi dấu từ − sang + qua a, f có gì tại a?', ['Cực đại','Tiệm cận đứng','Không có cực trị','Cực tiểu'],3,'Hình dung đi xuống rồi đi lên.','Các giá trị ở gần hai phía đều lớn hơn f(a).'),
      mc('Giá trị cực tiểu của y = x² + 4/x trên x > 0 bằng bao nhiêu?', ['3','∛2','3∛4','4'],2,'Sau khi tìm t sao cho t³ = 2, hãy tính f(t).','Tại t = ∛2, đạo hàm đổi từ − sang +. Vì 4/t = 2t², giá trị là 3t² = 3∛4.'),
      num('Hàm y = x⁴ − 2x² có bao nhiêu điểm cực trị?',3,'Tách 4x(x − 1)(x + 1).','Ba nghiệm đơn −1, 0, 1 đều làm đạo hàm đổi dấu.'),
    ],
    3:[
      num('Giá trị lớn nhất của −x² + 4x trên [0; 3]?',4,'So sánh hai đầu mút và đỉnh.', 'Giá trị tại 0, 2, 3 lần lượt là 0, 4, 3.'),
      mc('Điểm nào cần loại khi tìm cực trị tuyệt đối của x³ − 6x trên [−1; 4]?', ['−1','−√2','√2','4'],1,'So sánh từng ứng viên với hai đầu đoạn.', '−√2 nhỏ hơn −1 nên nằm ngoài đoạn.'),
      num('Giá trị nhỏ nhất của x² + 1 trên [2; 5]?',5,'Đỉnh parabol có nằm trong đoạn không?', 'Hàm tăng trên đoạn dương. Tại x = 2 được 5.'),
      mc('Hàm y = x trên khoảng (0; 1) có giá trị lớn nhất không?', ['Có, bằng 1','Có, bằng 0,99','Không, vì không nhận 1','Có, bằng 0'],2,'Kiểm tra đầu mút phải có thuộc miền xét không.', 'Với x bất kì trong khoảng, (x + 1)/2 vẫn trong khoảng và lớn hơn x.'),
    ],
    4:[
      num('Tiệm cận đứng của y = 1/(x − 2) là x = a. Tìm a.',2,'Khi nào mẫu tiến tới 0 còn tử khác 0?', 'Khi x tiến tới 2, thương có độ lớn tăng không giới hạn.'),
      num('Tiệm cận ngang của y = (3x − 1)/(x + 2) là y = b. Tìm b.',3,'Chia tử và mẫu cho x.', 'Khi x tiến ra vô cực, thương tiến tới 3/1.'),
      mc('Tại x = 2, đồ thị (x − 2)/(x² − 4) có gì?', ['Tiệm cận đứng','Một điểm khuyết','Điểm cực đại','Giao với trục hoành'],1,'Khử nhân tử chung khi x ≠ 2 rồi tính giới hạn.', 'Giới hạn bằng 1/4 nhưng hàm ban đầu không xác định ở 2.'),
      mc('Tiệm cận xiên của y = (x² + 1)/(x − 1)?', ['y = x − 1','y = 1','x = 1','y = x + 1'],3,'Chia đa thức, giữ phần thương.', 'y = x + 1 + 2/(x − 1). Phần dư chia mẫu tiến về 0.'),
    ],
    5:[
      num('Đồ thị y = x³ − 3x² + 2 đạt cực tiểu tại hoành độ nào?',2,'Tìm nghiệm làm 3x(x − 2) đổi từ âm sang dương.', 'Tại 0 dấu đổi từ + sang −, tại 2 từ − sang +.'),
      mc('Đồ thị y = x⁴ có tính chất nào?', ['Là đường thẳng','Là parabol bậc hai','Đối xứng qua Oy và có một cực tiểu','Có hai cực đại'],2,'So sánh f(x) và f(−x), rồi xét dấu 4x³.', 'Hàm chẵn, giảm rồi tăng qua 0. Đồ thị bậc bốn không phải parabol.'),
      num('Đồ thị y = x³ − 3x + 5 cắt Oy ở tung độ nào?',5,'Trên Oy, x bằng bao nhiêu?', 'Thay x = 0 được y = 5.'),
      mc('Tâm đối xứng của đồ thị có hai cực trị (0; 2) và (2; −2) của một hàm bậc ba?', ['(1; 0)','(2; 0)','(0; 0)','(1; 2)'],0,'Lấy trung điểm hai cực trị.', 'Trung bình hoành độ bằng 1, trung bình tung độ bằng 0.'),
    ],
    6:[
      num('Có bao nhiêu giao điểm của y = x² và y = 2x?',2,'Đặt hai tung độ bằng nhau.', 'x(x − 2) = 0 cho hai hoành độ 0 và 2.'),
      mc('Khi nào x³ − 3x + 1 = m có ba nghiệm phân biệt?', ['−1 < m < 1','−1 < m < 3','−1 ≤ m ≤ 3','m > 3'],1,'Xét hai giá trị ở x = −1 và x = 1.', 'Cực đại 3, cực tiểu −1. Đường ngang phải ở hẳn giữa hai mức đó.'),
      frac('Tìm m để y = x² và y = x + m tiếp xúc.', '-1/4','Phương trình hoành độ phải có nghiệm kép.', 'x² − x − m = 0 có Δ = 1 + 4m. Đặt Δ = 0 được m = −1/4.'),
      num('Phương trình x³ − 3x + 1 = 3 có mấy nghiệm thực phân biệt?',2,'Đường ngang đi qua cực đại. Một tiếp điểm được tính mấy lần?', 'Ta có (x + 1)²(x − 2) = 0. Hai nghiệm phân biệt là −1 và 2.'),
    ],
    7:[
      num('Viết 2³ · 2⁴ = 2ᵏ. Tìm k.',7,'Đếm số thừa số 2.', 'Cùng cơ số nên cộng 3 + 4.'),
      num('Viết (3²)⁴ = 3ᵏ. Tìm k.',8,'Có bốn nhóm, mỗi nhóm hai thừa số 3.', 'Số mũ bằng 2 × 4 = 8.'),
      frac('Tính 5⁻².', '1/25','Dùng nghịch đảo của lũy thừa dương.', '5⁻² = 1/5² = 1/25.'),
      num('Tính 27^(2/3).',9,'Lấy căn bậc ba trước khi bình phương.', '∛27 = 3, rồi 3² = 9.'),
    ],
    8:[
      num('Tính log₃ 27.',3,'Viết 27 thành lũy thừa của 3.', '3³ = 27.'),
      num('Tính log₂ 16 + log₂ 2.',5,'Gộp hai đối số bằng phép nhân.', 'log₂ 32 = 5.'),
      mc('Với x, y dương, log₅ x − log₅ y bằng gì?', ['log₅(x − y)','log₅(xy)','log₅(x/y)','log₅(y/x)'],2,'Phép chia hai lũy thừa cùng cơ số trừ số mũ.', 'Hiệu hai lôgarit bằng lôgarit của thương theo đúng thứ tự.'),
      mc('Điều kiện của log₃(x − 2) là gì?', ['x > 2','x ≥ 2','x ≠ 2','x < 2'],0,'Đối số phải dương.', 'x − 2 > 0 tương đương x > 2.'),
    ],
    9:[
      mc('Hàm nào nghịch biến trên ℝ?', ['2ˣ','(1/3)ˣ','5ˣ','eˣ'],1,'Xét cơ số so với 1.', '1/3 nằm giữa 0 và 1 nên hàm mũ giảm.'),
      mc('Điểm nào trên đồ thị y = log₃ x?', ['(0; 1)','(1; 1)','(2; 9)','(9; 2)'],3,'Đổi về 3 mũ y bằng x.', '3² = 9 nên log₃ 9 = 2.'),
      num('Tiệm cận ngang của y = 3⁻ˣ là y = b. Tìm b.',0,'Xét khi x tăng đến dương vô cực.', '3⁻ˣ = 1/3ˣ tiến về 0.'),
      num('Hai đồ thị y = 2ˣ và y = log₂ x đối xứng qua y = kx. Tìm k.',1,'Hai hàm ngược đổi chỗ x và y.', 'Đường đối xứng là y = x.'),
    ],
    10:[
      num('Giải 3ˣ = 27.',3,'Đưa về cùng cơ số.', '27 = 3³.'),
      num('Giải log₅ x = 2.',25,'Đổi thành dạng lũy thừa.', 'x = 5² = 25.'),
      num('Giải 2^(x + 2) = 32.',3,'So sánh x + 2 với số mũ của 2 trong 32.', 'x + 2 = 5 nên x = 3.'),
      num('Giải log₂(x − 1) + log₂(x + 1) = 3.',3,'Gộp tích nhưng giữ điều kiện của từng đối số.', 'x² − 1 = 8, chỉ x = 3 thỏa x > 1.'),
    ],
    11:[
      mc('Giải 3ˣ > 27.', ['x < 3','x ≥ 3','x > 3','x > 9'],2,'Cơ số lớn hơn 1.', '3ˣ > 3³ tương đương x > 3.'),
      mc('Giải (1/3)ˣ < 9.', ['x > −2','x < −2','x > 2','x < 2'],0,'Đưa 9 về lũy thừa cơ số 1/3 rồi đổi chiều.', '9 = (1/3)⁻². Hàm giảm nên x > −2.'),
      num('Số nguyên nhỏ nhất thỏa log₂(x + 1) > 2?',4,'Đổi về x + 1 > 2².', 'x > 3, số nguyên đầu tiên là 4.'),
      num('Có mấy số nguyên dương thỏa log₅(3 − x) ≥ 0?',2,'Đối số phải lớn hơn hoặc bằng 5⁰.', '3 − x ≥ 1 nên x ≤ 2. Có 1 và 2.'),
    ],
    12:[
      mc('Họ tất cả nguyên hàm của 2x trên ℝ?', ['2x² + C','x² + C','x²','2 + C'],1,'Cần tính cả hằng số tùy ý.', 'Đạo hàm x² là 2x. Hằng số C cho toàn bộ họ.'),
      mc('Một nguyên hàm của cos(3x) là gì?', ['sin(3x)','3sin(3x)','−sin(3x)/3','sin(3x)/3'],3,'Lấy đạo hàm ngược để kiểm tra hệ số.', 'Đạo hàm của sin(3x) chứa hệ số 3 nên phải chia 3.'),
      num('F′(x) = 2x, F(0) = 5. Tính F(3).',14,'Tìm C trước.', 'F(x) = x² + 5, nên F(3) = 14.'),
      mc('Trên khoảng x < 0, một nguyên hàm của 1/x là gì?', ['ln x','−1/x²','ln(−x)','1/x'],2,'Tìm cách viết ln|x| khi x âm.', 'ln(−x) xác định trên khoảng này và có đạo hàm (−1)/(−x) = 1/x.'),
    ],
    13:[
      num('Tính tích phân của 2x từ 0 đến 1.',1,'Chọn nguyên hàm x².', '1² − 0² = 1.'),
      num('Tính tích phân của cos x từ 0 đến π.',0,'Tính hiệu hai giá trị của sin x.', 'sin π − sin 0 = 0. Hai phần có dấu đối nhau.'),
      frac('Tính tích phân của x² từ 1 đến 2.', '7/3','Dùng nguyên hàm x³/3.', '(8 − 1)/3 = 7/3.'),
      num('Tích phân của f từ 1 đến 4 bằng 7. Tích phân của f từ 4 đến 1 bằng bao nhiêu?',-7,'Đổi thứ tự hai cận.', 'Đổi cận làm tích phân đổi dấu.'),
    ],
    14:[
      num('Diện tích giữa y = x và Ox từ 0 đến 2?',2,'Miền này là tam giác vuông.', 'Nửa tích 2 × 2 bằng 2.'),
      frac('Diện tích giữa y = x và y = x² trên [0; 1]?', '1/6','Ở giữa đoạn, đường nào nằm trên?', 'Tích phân của x − x² bằng 1/2 − 1/3 = 1/6.'),
      frac('Quay miền dưới y = x và trên Ox từ 0 đến 1 quanh Ox, thể tích là kπ. Tìm k.', '1/3','Mặt cắt là đĩa bán kính x.', 'Tích phân của πx² từ 0 đến 1 bằng π/3.'),
      num('Diện tích giữa y = x và Ox trên [−1; 1]?',1,'Chia miền tại gốc. Cộng diện tích, không trừ.', 'Mỗi bên là một tam giác diện tích 1/2. Tổng là 1.'),
    ],
    15:[
      num('Phần ảo của z = 5 − 3i?',-3,'Đọc hệ số của i, kể cả dấu.', 'Phần ảo là số thực −3, không phải −3i.'),
      num('Tính môđun của 3 + 4i.',5,'Dùng khoảng cách từ (3; 4) đến gốc.', '√(9 + 16) = 5.'),
      mc('Số liên hợp của −1 + 2i?', ['1 + 2i','1 − 2i','−1 − 2i','−2 + i'],2,'Giữ phần thực.', 'Chỉ đổi dấu phần ảo.'),
      mc('Điểm biểu diễn 2 − i là gì?', ['(−1; 2)','(2; −1)','(2; 1)','(−2; 1)'],1,'Hoành độ là phần thực, tung độ là phần ảo.', 'Phần thực 2, phần ảo −1.'),
    ],
    16:[
      mc('Tính (3 + 2i) + (1 − 5i).', ['4 + 3i','2 − 3i','4 − 3i','4 − 7i'],2,'Cộng hai hệ số của i.', 'Phần thực 4, phần ảo 2 − 5 = −3.'),
      mc('Tính (2 + i)(3 − i).', ['5 + i','7 + i','7 − i','5 − i'],1,'Đừng nhầm −i² với −1.', '6 − 2i + 3i − i² = 7 + i.'),
      num('Phần ảo của (1 + i)²?',2,'Khai triển bình phương của tổng.', '1 + 2i + i² = 2i nên phần ảo bằng 2.'),
      num('Phần thực của (1 − 2i)(1 + 2i)?',5,'Nhân hai số liên hợp.', '1 − 4i² = 5.'),
    ],
    17:[
      mc('Tính (3 + i)/(1 − i).', ['1 − 2i','2 + i','2 − i','1 + 2i'],3,'Nhân cả tử và mẫu với 1 + i.', 'Tử mới là 2 + 4i, mẫu là 2.'),
      mc('1/i bằng số nào?', ['i','−i','1','−1'],1,'Số nào nhân với i sẽ bằng 1?', 'i(−i) = −i² = 1.'),
      num('Phần thực của (2 + 3i)/i?',3,'Chia từng số hạng cho i.', '2/i + 3 = 3 − 2i.'),
      frac('Phần ảo của (1 + 2i)/(2 + i)?', '3/5','Nhân với liên hợp 2 − i của mẫu.', 'Thương là (4 + 3i)/5.'),
    ],
    18:[
      mc('Trong ℂ, x² + 9 = 0 có hai nghiệm nào?', ['3 và −3','9i và −9i','3i và −3i','i và −i'],2,'Bình phương mỗi ứng viên.', '(±3i)² = −9.'),
      mc('Nghiệm của x² − 2x + 2 = 0 trong ℂ?', ['1 ± i','−1 ± i','2 ± i','±2i'],0,'Đưa về bình phương của x − 1.', '(x − 1)² = −1 nên x = 1 ± i.'),
      num('Tổng hai nghiệm phức của x² + x + 1 = 0?',-1,'Viète vẫn áp dụng cho nghiệm phức.', 'Tổng bằng đối của hệ số x chia hệ số x².'),
      num('Tích hai nghiệm của x² + 4x + 5 = 0?',5,'Dùng hệ số tự do hoặc nhân hai số liên hợp.', '(−2 + i)(−2 − i) = 4 + 1 = 5.'),
    ],
    19:[
      mc('A(1; 2; 3), B(4; 5; 6). Vectơ AB có tọa độ nào?', ['(5; 7; 9)','(−3; −3; −3)','(3; 3; 3)','(3; 3; 9)'],2,'Lấy B trừ A.', 'Mỗi tọa độ tăng 3 đơn vị.'),
      num('Khoảng cách từ O tới (3; 4; 12)?',13,'Xét hình chiếu trên Oxy trước.', '√(3² + 4² + 12²) = 13.'),
      num('Trung điểm của A(1; 3; 5) và B(3; 7; 9) có cao độ bao nhiêu?',7,'Lấy trung bình hai tọa độ thứ ba.', '(5 + 9)/2 = 7.'),
      mc('Vectơ −i + 2j − 3k trong cơ sở chuẩn có tọa độ nào?', ['(−1; 2; −3)','(1; 2; −3)','(−3; 2; −1)','(2; −3; −1)'],0,'Đọc lần lượt hệ số của i, j, k.', 'Hệ số trước i là −1, trước j là 2, trước k là −3.'),
    ],
    20:[
      mc('Phương trình mặt phẳng (Oxy) là gì?', ['x = 0','y = 0','x + y = 0','z = 0'],3,'Tọa độ nào không thay đổi trong mặt ngang?', 'Cao độ của mọi điểm đều bằng 0.'),
      mc('Một pháp tuyến của 2x − 3y + z − 5 = 0?', ['(2; 3; 1)','(2; −3; 1)','(2; −3; −5)','(1; 1; 1)'],1,'Không lấy hằng số tự do.', 'Ba hệ số đi cùng x, y, z là 2, −3, 1.'),
      num('Mặt phẳng x + 2y − z + d = 0 qua (2; 1; −1). Tìm d.',-5,'Thay đủ ba tọa độ.', '2 + 2 + 1 + d = 0 nên d = −5.'),
      num('Mặt phẳng (Oyz) có phương trình x = a. Tìm a.',0,'Điểm trên mặt Oyz không dịch chuyển theo Ox.', 'Hoành độ phải bằng 0.'),
    ],
    21:[
      mc('Đường qua (1; 2; 3) song song Ox có hai tọa độ cố định nào?', ['x = 1, y = 2','y = 2, z = 3','x = 1, z = 3','y = 1, z = 2'],1,'Chỉ hoành độ thay đổi.', 'Có thể viết x = 1 + t, y = 2, z = 3.'),
      mc('Một vectơ chỉ phương của (x − 1)/2 = (y + 3)/(−1) = z/4?', ['(1; −3; 0)','(2; 1; 4)','(2; −1; 4)','(1; 3; 4)'],2,'Đặt ba thương cùng bằng t.', 'Các hệ số của t lần lượt là 2, −1, 4.'),
      num('Đường x = 1 + 2t, y = 2, z = 3 − 4t có z bằng bao nhiêu khi x = 5?',-5,'Dùng cùng một giá trị t.', 'x = 5 cho t = 2. Vậy z = 3 − 8 = −5.'),
      num('Đường qua A(2; 3; 4) song song Oz cắt (Oxy) tại điểm có tổng tọa độ bằng bao nhiêu?',5,'Giữ x và y, đặt z = 0.', 'Giao điểm (2; 3; 0) có tổng 5.'),
    ],
    22:[
      num('Tích vô hướng của (1; 2; 2) và (2; −1; 0)?',0,'Cộng ba tích cùng vị trí.', '2 − 2 + 0 = 0.'),
      num('Hai vectơ khác 0 có tích vô hướng bằng 0. Góc giữa chúng bằng mấy độ?',90,'Tích hai độ dài khác 0.', 'Côsin của góc bằng 0 nên góc vuông.'),
      num('Hai vectơ dài 3 và 4, tạo góc 60°. Tính tích vô hướng.',6,'Nhân tích độ dài với côsin góc.', '3 × 4 × 1/2 = 6.'),
      num('Tìm k để (k; 1; 2) và (1; 1; −2) vuông góc.',3,'Đặt tổng ba tích bằng 0.', 'k + 1 − 4 = 0 cho k = 3.'),
    ],
    23:[
      num('Hộp chữ nhật có ba kích thước 2, 3, 4. Thể tích?',24,'Nhân diện tích đáy với chiều cao.', '2 × 3 × 4 = 24.'),
      num('Chóp đáy vuông cạnh 4, chiều cao 6. Thể tích?',32,'Diện tích đáy là 4².', '16 × 6/3 = 32.'),
      num('Hình lập phương cạnh 5 cm có thể tích bao nhiêu cm³?',125,'Lấy lũy thừa bậc ba của cạnh.', '5³ = 125.'),
      num('Tăng gấp ba mọi độ dài của khối đa diện. Thể tích gấp mấy lần?',27,'Thể tích phụ thuộc ba chiều.', 'Hệ số là 3³ = 27.'),
    ],
    24:[
      num('Dùng 60 m rào ba cạnh vườn sát tường. Cạnh vuông góc với tường dài bao nhiêu mét để diện tích lớn nhất?',15,'Gọi hai cạnh bằng nhau là x, cạnh còn lại 60 − 2x.', 'S′ = 60 − 4x đổi từ + sang − tại x = 15.'),
      num('Chu vi hình chữ nhật 40 m. Diện tích lớn nhất tính theo m²?',100,'Hai cạnh có tổng 20. Xét x(20 − x).', 'Diện tích bằng 100 − (x − 10)², đạt 100 với hình vuông.'),
      mc('Để tối thiểu hóa khoảng cách d ≥ 0, có thể thay bằng việc gì?', ['Tối đa hóa d²','Tối thiểu hóa d²','Tối thiểu hóa −d','Tối đa hóa d + 1'],1,'Hàm bình phương có tính chất gì trên nửa trục không âm?', 'Trên [0; +∞), bình phương đồng biến nên cùng vị trí nhỏ nhất.'),
      mc('Lợi nhuận P(n) = 50 − (n − 3,5)² với n nguyên không âm. Chọn n nào?', ['Chỉ 3','3,5','3 hoặc 4','Chỉ 4'],2,'So sánh hai số nguyên sát đỉnh.', '3 và 4 đều cách 3,5 đúng 0,5 và cho cùng lợi nhuận lớn nhất.'),
    ],
    25:[
      mc('Tiệm cận xiên của (x² + 4x + 7)/(x + 1) là gì?', ['y = x + 3','y = x + 1','y = 4','y = −x + 3'],0,'Chia tử cho mẫu.', 'Phần thương x + 3, phần còn lại 4/(x + 1) tiến về 0.'),
      num('Tổng hai giá trị cực trị của y = x + 3 + 4/(x + 1)?',4,'Giải 1 − 4/(x + 1)² = 0 và thay hai nghiệm vào y.', 'Tại −3 và 1 được −2 và 6, tổng 4.'),
      mc('Tâm đối xứng của đồ thị y = 2 + 5/(x − 2)?', ['(−2; 2)','(2; −2)','(0; 0)','(2; 2)'],3,'Tìm giao hai tiệm cận.', 'Hai tiệm cận x = 2 và y = 2 cắt nhau tại (2; 2).'),
      num('Hàm y = 3 + 7/(x − 2) có mấy điểm cực trị?',0,'Xét dấu −7/(x − 2)².', 'Đạo hàm luôn âm trên từng khoảng, còn x = 2 không thuộc miền xác định.'),
    ],
    26:[
      num('Vận tốc v(t) = 2t − 4 m/s bằng 0 tại giây thứ mấy?',2,'Giải phương trình theo t.', '2t = 4 cho t = 2.'),
      num('Vận tốc v(t) = 2t − 4 m/s. Độ dịch chuyển từ t = 0 tới t = 5, tính theo mét?',5,'Dùng nguyên hàm t² − 4t.', '25 − 20 − 0 = 5 m.'),
      num('Cùng vận tốc v(t) = 2t − 4 m/s. Quãng đường từ giây 0 tới giây 5, tính theo mét?',13,'Tách tại lúc đổi chiều.', 'Đi ngược 4 m rồi đi xuôi 9 m, tổng 13 m.'),
      num('Một xe chạy 6 m/s trong 5 giây rồi dừng. Trong 5 giây đó xe đi mấy mét?',30,'Vận tốc không đổi, lấy diện tích hình chữ nhật.', '6 × 5 = 30 m.'),
    ],
    27:[
      num('Hình trụ bán kính 3, cao 5 có thể tích kπ. Tìm k.',45,'Bình phương bán kính, nhân chiều cao.', '3² × 5 = 45.'),
      num('Khối nón bán kính 3, cao 5 có thể tích kπ. Tìm k.',15,'So với trụ cùng đáy và chiều cao.', '3² × 5/3 = 15.'),
      num('Quả cầu bán kính 3 có thể tích kπ. Tìm k.',36,'Dùng 4R³/3.', '4 × 27/3 = 36.'),
      num('Diện tích mặt cầu bán kính 2 là kπ. Tìm k.',16,'Diện tích dùng bình phương bán kính.', '4 × 2² = 16.'),
    ],
    28:[
      mc('a = (1; 1; −2), b = (−2; 1; 4). Tọa độ a − 2b?', ['(−3; 3; 6)','(5; −1; 10)','(5; −1; −10)','(3; 0; −6)'],2,'Nhân b với 2 trước rồi trừ.', '2b = (−4; 2; 8). Do đó a − 2b = (5; −1; −10).'),
      mc('ABCD là hình bình hành. Tổng vectơ AB và AD bằng vectơ nào?', ['AC','CA','BD','2AC'],0,'Hai vectơ cạnh có cùng gốc A.', 'Đường chéo xuất phát từ A biểu diễn tổng.'),
      num('M là trung điểm AB, O khác M. Vectơ OA + OB bằng k lần vectơ OM. Tìm k.',2,'Tọa độ trung điểm bằng trung bình từng cặp tọa độ.', 'OM = (OA + OB)/2 theo vectơ, suy ra k = 2.'),
      num('A là gốc, C′(2; 4; 2) là đỉnh đối diện trong hình hộp. Tâm hộp có tổng tọa độ bằng bao nhiêu?',4,'Tâm là trung điểm AC′.', 'Tâm (1; 2; 1) có tổng 4.'),
    ],
    29:[
      num('Khoảng cách từ O tới mặt phẳng 2x − y + 2z − 9 = 0?',3,'Chia giá trị tuyệt đối của hằng số cho độ dài pháp tuyến.', '9/√(4 + 1 + 4) = 3.'),
      num('Khoảng cách từ (1; 2; 3) tới 2x − y + 2z − 6 = 0?',0,'Thử xem điểm có nằm trên mặt phẳng không.', '2 − 2 + 6 − 6 = 0 nên điểm thuộc mặt phẳng.'),
      mc('Mặt phẳng qua (1; 0; 0), (0; 2; 0), (0; 0; 3) có phương trình nào?', ['x + y + z = 6','6x + 3y + 2z = 6','2x + 3y + 6z = 6','x + 2y + 3z = 1'],1,'Thử thay cả ba điểm, không chỉ điểm đầu.', 'Ba điểm đều cho vế trái bằng 6 ở phương án thứ hai.'),
      mc('Hai mặt phẳng x + y + z = 1 và 2x + 2y + 2z = 3 thế nào?', ['Trùng nhau','Vuông góc','Cắt theo đường thẳng','Song song, phân biệt'],3,'Chia phương trình sau cho 2.', 'Hai vế trái giống nhau nhưng hằng số là 1 và 1,5 nên hai mặt không gặp nhau.'),
    ],
    30:[
      num('Góc giữa hai đường có chỉ phương (1; 1; 0) và (1; −1; 0) bằng mấy độ?',90,'Xét tích vô hướng.', '1 − 1 = 0 nên hai phương vuông góc.'),
      num('Góc giữa đường có chỉ phương (1; 0; 1) và (Oxy) bằng mấy độ?',45,'Dùng sin góc đường và mặt.', 'Pháp tuyến (0; 0; 1) cho sin góc bằng 1/√2.'),
      mc('Đường Ox và đường (0; t; 1) với t thực có vị trí nào?', ['Song song','Chéo nhau','Cắt nhau','Trùng nhau'],1,'So sánh hướng và cao độ.', 'Hướng khác nhau, một đường có z = 0, đường kia z = 1 nên không có điểm chung.'),
      mc('Hai pháp tuyến khác 0 vuông góc. Hai mặt phẳng tương ứng thế nào?', ['Song song','Trùng nhau','Vuông góc','Không đủ dữ kiện'],2,'Góc giữa hai mặt bằng góc nhọn hoặc vuông giữa hai phương pháp tuyến.', 'Tích vô hướng hai pháp tuyến bằng 0 cho góc 90°.'),
    ],
    31:[
      mc('Tâm của (x − 1)² + (y + 2)² + (z − 3)² = 25?', ['(−1; 2; −3)','(1; 2; 3)','(1; −2; 3)','(−1; −2; −3)'],2,'Tìm tọa độ làm cả ba bình phương bằng 0.', 'Cần x = 1, y = −2, z = 3.'),
      num('Mặt cầu x² + y² + z² − 2x + 4y − 6z = 11 có bán kính bao nhiêu?',5,'Cộng 1 + 4 + 9 vào hai vế để ghép bình phương.', 'R² = 11 + 14 = 25, suy ra R = 5.'),
      num('Mặt cầu tâm (1; 2; 3) đi qua (4; 6; 3). Tìm R².',25,'Tính bình phương khoảng cách từ tâm đến điểm.', '3² + 4² + 0² = 25.'),
      mc('Mặt cầu tâm (0; 0; 3), bán kính 3 so với (Oxy)?', ['Tiếp xúc','Cắt theo đường tròn bán kính 3','Không gặp nhau','Tâm nằm trên mặt phẳng'],0,'So sánh khoảng cách từ tâm đến mặt với R.', 'Khoảng cách là 3, đúng bằng bán kính.'),
    ],
    32:[
      num('Vật đi thẳng đều từ (0; 0; 0) đến (6; 2; 4) trong 2 giây. Sau 1 giây tiếp theo, x bằng bao nhiêu?',9,'Mỗi giây x tăng cùng lượng.', 'Sau 2 giây x = 6, đi thêm 1 giây tăng 3 nên x = 9.'),
      num('Vật đi thẳng đều từ A(2; 1; 5) tới B(8; 3; 4) trong 4 giây. Sau 2 giây tiếp theo, z bằng bao nhiêu?',3.5,'Chặng đầu z giảm 1.', 'Chặng tiếp giảm 0,5 từ 4 nên z = 3,5.'),
      frac('Vật đi thẳng đều 30 phút rồi thêm 10 phút. Chặng đầu chiếm phần nào của cả quãng đường?', '3/4','Mẫu số phải là tổng thời gian.', '30/(30 + 10) = 3/4.'),
      num('Xét chuyển động thẳng đều 40 phút, x tăng từ 100 tới 500. Ở phút thứ 30, x bằng bao nhiêu?',400,'Tính phần tăng chứ không nhân thẳng tọa độ cuối với 3/4.', '100 + (500 − 100) × 3/4 = 400.'),
    ],
    33:[
      num('Nhóm [19; 19,5) có giá trị đại diện bằng bao nhiêu?',19.25,'Lấy trung điểm hai biên.', '(19 + 19,5)/2 = 19,25.'),
      num('Mẫu ghép nhóm có lớp đầu [40; 45), lớp cuối [60; 65), cả hai có số liệu. Tính khoảng biến thiên.',25,'Lấy hai biên ngoài cùng.', 'R = 65 − 40 = 25, không dùng trung điểm.'),
      num('Năm nhóm có tần số 5, 20, 18, 7, 3. Tính cỡ mẫu.',53,'Cộng tần số, không đếm số nhóm.', '5 + 20 + 18 + 7 + 3 = 53.'),
      mc('Giá trị đúng bằng 20 nằm trong lớp nào?', ['[19; 19,5)','[19,5; 20)','[20,5; 21)','[20; 20,5)'],3,'Phân biệt ngoặc tròn và ngoặc vuông.', 'Nhận đầu trái, không nhận đầu phải.'),
    ],
    34:[
      num('Mẫu có 20 số liệu. Vị trí n/4 để nội suy Q₁ bằng bao nhiêu?',5,'Chia cỡ mẫu thành bốn phần.', '20/4 = 5.'),
      mc('Các lớp từ [14; 15) đến [18; 19) rộng 1, có tần số 1, 3, 8, 6, 2. Nhóm chứa Q₃?', ['[15; 16)','[16; 17)','[17; 18)','[18; 19)'],2,'Tìm nhóm chứa vị trí 3n/4.', 'Tần số tích lũy là 1, 4, 12, 18, 20. Vị trí 15 nằm ở nhóm thứ tư.'),
      num('Q₁ = 12,5 và Q₃ = 18. Tính khoảng tứ phân vị.',5.5,'Lấy hiệu hai tứ phân vị.', '18 − 12,5 = 5,5.'),
      num('Cỡ mẫu 40. Nhóm [10; 20) chứa Q₁, tần số 12, có 4 quan sát ở trước nhóm. Tính Q₁.',15,'Vị trí 10 cách đầu nhóm bao nhiêu quan sát?', 'Q₁ = 10 + (10 − 4) × 10/12 = 15.'),
    ],
    35:[
      num('Phương sai bằng 25. Độ lệch chuẩn bằng bao nhiêu?',5,'Lấy căn bậc hai không âm.', '√25 = 5.'),
      num('Ba trung điểm 1, 3, 5 có tần số 2, 4, 2. Tính số trung bình.',3,'Dùng tổng có trọng số.', '(2 + 12 + 10)/8 = 3.'),
      num('Ba trung điểm 1, 3, 5 có tần số 2, 4, 2. Phương sai ghép nhóm bằng bao nhiêu?',2,'Trung bình là 3. Mỗi số liệu ở nhóm ngoài lệch 2 đơn vị.', '(2 × 4 + 4 × 0 + 2 × 4)/8 = 2.'),
      mc('Đo chiều cao bằng cm. Đơn vị của phương sai và độ lệch chuẩn lần lượt là gì?', ['cm và cm','cm² và cm','cm và cm²','Cả hai không có đơn vị'],1,'Bình phương độ lệch rồi lấy căn ở bước nào?', 'Phương sai dùng bình phương, độ lệch chuẩn trở về cùng đơn vị với dữ liệu.'),
    ],
    36:[
      mc('Hai mẫu cùng đo thời gian chờ, cùng trung bình. Mẫu A có s = 1,2 phút, mẫu B có s = 2,4 phút. Mẫu nào tập trung hơn?', ['A','B','Như nhau','Không so được'],0,'So sánh độ lệch chuẩn cùng đơn vị.', 'Mẫu A có độ lệch chuẩn nhỏ hơn.'),
      num('Phương sai mẫu B gấp 9 lần mẫu A, cả hai dương. Độ lệch chuẩn B gấp mấy lần A?',3,'Lấy căn tỉ số phương sai.', '√9 = 3.'),
      mc('Cộng cùng 5 vào mọi trung điểm nhóm và giữ nguyên tần số. Độ lệch chuẩn thay đổi thế nào?', ['Tăng 5','Giảm 5','Không đổi','Gấp 5'],2,'Trung bình cũng tăng 5.', 'Các độ lệch so với trung bình không đổi.'),
      num('Đổi đơn vị đo từ m sang cm. Độ lệch chuẩn dương tăng lên bao nhiêu lần?',100,'Độ lệch chuẩn có cùng đơn vị với số đo.', 'Các độ lệch gấp 100 lần, phương sai gấp 10 000 lần nên độ lệch chuẩn gấp 100 lần.'),
    ],
    37:[
      frac('15 bạn chơi cờ, trong đó 9 bạn chơi cầu lông. Chọn ngẫu nhiên trong nhóm cờ. Xác suất cũng chơi cầu lông?', '3/5','Mẫu số là số bạn đã thỏa điều kiện.', '9/15 = 3/5.'),
      num('P(A ∩ B) = 0,12, P(B) = 0,3. Tìm P(A | B).',0.4,'Chia cho xác suất đứng sau dấu gạch.', '0,12 : 0,3 = 0,4.'),
      mc('Công thức P(A | B) = P(A ∩ B)/P(B) cần điều kiện nào?', ['P(A) = 1','P(B) > 0','A và B độc lập','A và B xung khắc'],1,'Mẫu số phải khác 0.', 'P(B) phải dương để có thể chia.'),
      frac('Gieo xúc xắc cân đối. Biết số ra chẵn, xác suất số đó lớn hơn 3?', '2/3','Chỉ giữ các số chẵn.', 'Hai trong ba số 2, 4, 6 lớn hơn 3.'),
    ],
    38:[
      frac('Hộp có 3 bi đỏ, 2 bi xanh. Rút lần lượt không hoàn lại. Biết viên đầu đỏ, xác suất viên sau xanh?', '1/2','Đếm lại số bi còn trong hộp.', 'Còn 4 viên trong đó 2 xanh, nên 2/4 = 1/2.'),
      frac('Cũng hộp 3 đỏ, 2 xanh, rút không hoàn lại. Xác suất đỏ rồi xanh?', '3/10','Nhân xác suất đầu đỏ với xác suất sau xanh khi đầu đỏ.', '(3/5)(2/4) = 3/10.'),
      num('P(A) = 0,4 và P(B | A) = 0,7. Tính P(A ∩ B).',0.28,'Đi dọc một nhánh thì nhân.', '0,4 × 0,7 = 0,28.'),
      num('Hai lần thử độc lập có xác suất thành công mỗi lần 0,8. Xác suất thành công cả hai?',0.64,'Độc lập nên xác suất lần sau không đổi.', '0,8 × 0,8 = 0,64.'),
    ],
    39:[
      num('Xưởng A làm 60% sản phẩm, 2% sản phẩm A bị lỗi. Xác suất một sản phẩm ngẫu nhiên vừa từ A vừa bị lỗi?',0.012,'Nhân hai xác suất trên đường đi tới A lỗi.', '0,6 × 0,02 = 0,012.'),
      num('A và B làm 60% và 40% sản phẩm, tỉ lệ lỗi là 2% và 5%. Tỉ lệ lỗi chung tính theo phần trăm?',3.2,'Tính đóng góp của từng xưởng trước khi cộng.', '0,6 × 2 + 0,4 × 5 = 3,2 phần trăm.'),
      mc('Muốn cộng các xác suất giao của cùng biến cố với từng nguồn để ra xác suất toàn phần, các nguồn phải thế nào?', ['Có cùng xác suất','Độc lập từng đôi','Loại trừ nhau và phủ hết khả năng','Có cùng số phần tử'],2,'Mỗi kết quả phải thuộc đúng một nguồn.', 'Không bỏ sót và không đếm hai lần bất cứ kết quả nào.'),
      num('Có mưa với xác suất 0,25. Xác suất đi muộn khi mưa là 0,4 và khi không mưa là 0,2. Xác suất đi muộn?',0.25,'Chia thành hai đường đi theo thời tiết.', '0,25 × 0,4 + 0,75 × 0,2 = 0,25.'),
    ],
    40:[
      frac('Trong 32 sản phẩm lỗi, 12 từ A và 20 từ B. Chọn ngẫu nhiên một sản phẩm lỗi. Xác suất từ A?', '3/8','Chỉ xét nhóm sản phẩm lỗi.', '12/32 = 3/8.'),
      num('P(A) = 0,5, P(B | A) = 0,6, P(B) = 0,4. Tính P(A | B).',0.75,'Tính xác suất giao rồi chia cho P(B).', '0,5 × 0,6 : 0,4 = 0,75.'),
      mc('Đã biết một đơn giao muộn. Muốn tìm xác suất đơn đó do đội A giao, mẫu số là gì?', ['Xác suất do A giao','Xác suất giao muộn của tất cả các đội','Xác suất vừa do A giao vừa muộn','Xác suất đúng giờ'],1,'Điều gì đã được biết?', 'Đã biết muộn nên chỉ xét nhóm muộn, không phân biệt nguồn.'),
      num('Xác suất mưa là 0,25, xác suất đi muộn khi mưa là 0,4 và xác suất muộn chung là 0,25. Biết đã muộn, xác suất trời mưa?',0.4,'Tử là xác suất vừa mưa vừa muộn.', '0,25 × 0,4 : 0,25 = 0,4.'),
    ],
  };

  const reviews = [];
  function review(id, num, chapter, title, focus, exercises) {
    const test = id.startsWith('g12-exam');
    reviews.push({id, num, chapter, title, exercises, activityLabel:test?'Kiểm tra chương':'Ôn tập chương',
      summary:`${exercises.length} câu · ${focus}`,
      body:`<div class="idea"><p><strong>Trước khi làm:</strong> ${focus}</p></div>
        <p>Thử giải ${exercises.length} câu trên giấy, sau đó nhập đáp án. Nếu sai, hãy tìm bước đầu tiên cần sửa trong lời giải của em. Điểm chỉ được lưu khi em làm đủ.</p>`,
    });
  }
  review('g12-ch1-quiz',99,1,'Ôn tập: ứng dụng đạo hàm','Vẽ bảng dấu, xét cả các đầu mút và kiểm tra miền xác định.',[
    num('Đạo hàm của y = x³ − 3x bằng 0 tại bao nhiêu điểm?',2,'Giải 3x² − 3 = 0.', 'Hai nghiệm −1 và 1.'),
    mc('Khi đạo hàm đổi từ dương sang âm qua một điểm liên tục bên trong miền xét, hàm đạt gì tại đó?', ['Cực tiểu','Cực đại','Tiệm cận','Không có cực trị'],1,'Hàm tăng rồi giảm.', 'Điểm chuyển từ tăng sang giảm là cực đại.'),
    num('Giá trị lớn nhất của −x² + 6x trên [0; 4]?',9,'Tìm đỉnh và kiểm tra hai đầu.', 'Tại x = 3 đạt 9, hai đầu cho 0 và 8.'),
    num('Tiệm cận đứng x = a của 1/(x + 3) cho a bằng bao nhiêu?',-3,'Xét nghiệm mẫu số.', 'x + 3 = 0 khi x = −3, tử không triệt tiêu.'),
    mc('Đường nào là tiệm cận ngang của (2x − 1)/(x + 3)?', ['x = −3','y = 0','x = 2','y = 2'],3,'Xét giới hạn khi x tiến ra vô cực.', 'Tỉ số hệ số bậc cao nhất là 2.'),
    num('Hàm y = x³ − 3x + 2 có giá trị cực đại bằng bao nhiêu?',4,'Chọn nghiệm đạo hàm đổi từ + sang −.', 'Tại x = −1, giá trị là −1 + 3 + 2 = 4.'),
    num('Số giao điểm của y = x³ − 3x và y = 0?',3,'Phân tích x(x² − 3).', 'Có 0 và hai nghiệm ±√3.'),
    mc('Hàm nào không có cực trị?', ['y = x³','y = x²','y = −x²','y = |x|'],0,'Tìm hàm không đổi chiều qua 0.', 'x³ tăng trên ℝ dù có đạo hàm bằng 0 tại gốc.'),
    num('Giá trị nhỏ nhất của x + 4/x trên x > 0?',4,'Giải 1 − 4/x² = 0.', 'Dấu đạo hàm đổi từ − sang + tại 2. Giá trị là 2 + 2 = 4.'),
    mc('Đồ thị y = x + 1/x có tiệm cận xiên nào?', ['y = 0','x = 0','y = x','y = x + 1'],2,'Trừ thử đường thẳng để hiệu tiến về 0.', 'Hiệu với y = x bằng 1/x, tiến về 0.'),
  ]);
  review('g12-ch2-quiz',99,2,'Ôn tập: mũ và lôgarit','Giữ đúng điều kiện cơ số và đối số. Kiểm tra chiều bất đẳng thức.',[
    num('Tính 2³ × 2⁴.',128,'Cộng hai số mũ.', '2⁷ = 128.'),
    num('Tính (3²)².',81,'Nhân số mũ.', '3⁴ = 81.'),
    num('Tính log₂ 8.',3,'Đặt 2ᵏ = 8.', '2³ = 8.'),
    mc('log₁₀ x có nghĩa khi nào?', ['x ≠ 0','x ≥ 0','x > 0','x > 1'],2,'Đối số là giá trị của hàm mũ.', 'Chỉ cần đối số dương.'),
    num('Tính e^(ln 5).',5,'Hai hàm là hai hàm ngược.', 'Lấy hàm mũ cơ số e của ln 5 trả lại 5.'),
    num('Tính 4^(log₂ 3).',9,'Đưa 4 về cơ số 2.', '(2^(log₂ 3))² = 3².'),
    mc('Đạo hàm của y = eˣ?', ['xeˣ','eˣ','1/x','1'],1,'Đây là hàm mũ đặc biệt có ln cơ số bằng 1.', 'Đạo hàm của eˣ là chính nó.'),
    mc('Giải (1/2)ˣ ≥ 1/4.', ['x > 2','x ≥ 2','x < 2','x ≤ 2'],3,'Hàm mũ có cơ số dưới 1.', 'Đổi chiều và giữ dấu bằng.'),
  ]);
  review('g12-ch3-quiz',100,3,'Ôn tập: nguyên hàm và tích phân','Lấy đạo hàm để kiểm tra nguyên hàm. Phân biệt tích phân có dấu với diện tích.',[
    mc('Một nguyên hàm của sin x?', ['−cos x','cos x','tan x','−sin x'],0,'Đạo hàm của cos x có dấu âm.', '(−cos x)′ = sin x.'),
    mc('Một nguyên hàm của e^(2x)?', ['e^(2x)','2e^(2x)','e^(2x)/2','eˣ'],2,'Bù hệ số của hàm trong.', 'Lấy đạo hàm làm xuất hiện hệ số 2.'),
    num('Tích phân của 3x² từ 0 tới 2?',8,'Tìm hàm có đạo hàm 3x².', '2³ − 0³ = 8.'),
    num('Tích phân của x³ từ −2 tới 2?',0,'Đây là hàm lẻ trên đoạn đối xứng.', 'Hai phần có độ lớn bằng nhau, trái dấu.'),
    num('F′ = f, F(1) = 4, F(3) = 9. Tích phân của f từ 1 đến 3?',5,'Lấy giá trị cận trên trừ cận dưới.', '9 − 4 = 5.'),
    num('Diện tích giữa y = 2x và Ox từ −1 đến 1?',2,'Cộng hai tam giác.', 'Mỗi tam giác có diện tích 1.'),
    num('Vật có v(t) = 3t² m/s. Quãng đường từ 0 đến 3 giây tính theo mét?',27,'Vận tốc không âm.', 'Tích phân bằng 3³ = 27.'),
    mc('Mặt cắt vuông góc trục quay là đĩa bán kính r. Diện tích mặt cắt?', ['2πr','πr²','4πr²','πr'],1,'Không nhầm chu vi với diện tích.', 'Đĩa tròn có diện tích πr².'),
  ]);
  review('g12-ch4-quiz',101,4,'Đọc thêm: số phức','Thay i² bằng −1 và dùng liên hợp để kiểm tra phép chia.',[
    num('i² bằng bao nhiêu?',-1,'Dùng định nghĩa đơn vị ảo.', 'i² = −1.'),
    num('i⁴ bằng bao nhiêu?',1,'Viết thành bình phương của i².', '(−1)² = 1.'),
    mc('Số liên hợp của 3 − 5i?', ['−3 + 5i','3 + 5i','3 − 5i','−3 − 5i'],1,'Phản chiếu qua trục thực.', 'Giữ 3 và đổi dấu −5.'),
    num('Môđun của −5 + 12i?',13,'Cộng bình phương hai thành phần rồi lấy căn.', '√169 = 13.'),
    num('Phần thực của (1 + i)²?',0,'Khai triển rồi thay i².', '1 + 2i − 1 = 2i.'),
    mc('Tính (1 + i)/(1 − i).', ['1','−1','−i','i'],3,'Nhân cả tử và mẫu với 1 + i.', 'Tử bằng 2i, mẫu bằng 2.'),
    num('Phần ảo của (3 − i)(2 + i)?',1,'Cộng hai tích chéo có i.', '3i − 2i = i nên hệ số là 1.'),
    mc('Nghiệm của x² + 4 = 0 trong ℂ?', ['±2','±4i','±2i','Vô nghiệm'],2,'Cần bình phương bằng −4.', 'Hai số ±2i đều có bình phương bằng −4.'),
  ]);
  review('g12-ch5-quiz',102,6,'Ôn tập: khối đa diện','Đọc đúng loại khối trước khi chọn công thức thể tích.',[
    num('Hộp chữ nhật có ba kích thước 2, 3, 5. Thể tích?',30,'Nhân ba kích thước.', '2 × 3 × 5 = 30.'),
    num('Lập phương cạnh 4 có diện tích toàn phần bao nhiêu?',96,'Có sáu mặt bằng nhau.', '6 × 4² = 96.'),
    num('Tứ diện có mấy cạnh?',6,'Đếm ba cạnh đáy rồi ba cạnh bên.', '3 + 3 = 6.'),
    mc('Thể tích khối chóp có đáy diện tích B và cao h?', ['Bh','Bh/2','Bh/3','3Bh'],2,'So với lăng trụ cùng đáy và chiều cao.', 'Khối chóp chiếm một phần ba thể tích đó.'),
    num('Chóp có thể tích 30, đáy diện tích 15. Chiều cao?',6,'Giải phương trình V = Bh/3 theo h.', 'h = 3 × 30/15 = 6.'),
    num('Lăng trụ đứng đáy tam giác vuông có hai cạnh góc vuông 3 và 4, cao 10. Thể tích?',60,'Tính diện tích tam giác đáy.', 'Đáy 6, nhân chiều cao 10 được 60.'),
    mc('Hai khối đồng dạng với tỉ số độ dài 2. Tỉ số thể tích?', ['8','4','2','6'],0,'Mỗi chiều đều tăng theo tỉ số 2.', '2³ = 8.'),
    num('Lập phương thể tích 216 có cạnh bằng bao nhiêu?',6,'Lấy căn bậc ba.', '6³ = 216.'),
  ]);
  review('g12-ch6-quiz',103,7,'Ôn tập: nón, trụ và cầu','Ghi bán kính, chiều cao và đường sinh riêng; phân biệt diện tích với thể tích.',[
    num('Hình nón vuông có bán kính 3 và chiều cao 4. Đường sinh?',5,'Đường sinh là cạnh huyền.', '√(9 + 16) = 5.'),
    num('Diện tích xung quanh hình nón bán kính 3, đường sinh 5 bằng kπ. Tìm k.',15,'Dùng π nhân bán kính và đường sinh.', '3 × 5 = 15.'),
    mc('Thể tích khối trụ bán kính r, cao h?', ['2πrh','πr²h','πr²h/3','4πr³/3'],1,'Diện tích đáy nhân chiều cao.', 'Đáy là đĩa bán kính r.'),
    num('Hình trụ bán kính 2, cao 4 có diện tích xung quanh kπ. Tìm k.',16,'Lấy chu vi đáy nhân chiều cao.', '2 × 2 × 4 = 16.'),
    num('Mặt cầu đường kính 6 có diện tích kπ. Tìm k.',36,'Đổi đường kính ra bán kính trước.', '4 × 3² = 36.'),
    frac('Khối cầu bán kính 2 có thể tích kπ. Tìm k.', '32/3','Dùng 4R³/3.', '4 × 8/3 = 32/3.'),
    mc('Gấp đôi bán kính một mặt cầu, diện tích gấp mấy lần?', ['2','8','4','16'],2,'Diện tích tỉ lệ với R².', '2² = 4.'),
    num('Khối nón và trụ cùng bán kính, cùng chiều cao. Nếu trụ có thể tích 90 thì nón có thể tích bao nhiêu?',30,'So sánh hai công thức.', '90/3 = 30.'),
  ]);
  review('g12-ch7-quiz',104,5,'Ôn tập: tọa độ trong không gian','Kiểm tra thứ tự các tọa độ và chiều của vectơ trước khi tính.',[
    num('A(1; 2; 3), B(4; 5; 6). Tổng tọa độ vectơ AB?',9,'Tìm độ thay đổi trên từng trục.', 'Vectơ (3; 3; 3), tổng bằng 9.'),
    num('Vectơ (2; −3; 6) có độ dài bao nhiêu?',7,'Lấy căn tổng ba bình phương.', '√(4 + 9 + 36) = 7.'),
    mc('Mặt phẳng (Oxz) có phương trình nào?', ['x = 0','z = 0','y = 0','x + z = 0'],2,'Tọa độ nào bị khuyết trong tên mặt?', 'Mọi điểm đều có tung độ 0.'),
    num('Tích vô hướng của (1; 2; 3) và (3; 2; 1)?',10,'Cộng ba tích tương ứng.', '3 + 4 + 3 = 10.'),
    mc('Vectơ chỉ phương của x = 1 − t, y = 2 + 3t, z = 4?', ['(1; 2; 4)','(−1; 3; 0)','(1; 3; 4)','(−1; 3; 4)'],1,'Lấy hệ số của t.', 'Cao độ không đổi nên thành phần thứ ba bằng 0.'),
    num('Trung điểm hai điểm có cao độ −2 và 8 có cao độ bao nhiêu?',3,'Lấy trung bình.', '(−2 + 8)/2 = 3.'),
    num('Khoảng cách từ (1; 2; −3) tới (Oxy)?',3,'Đo theo trục Oz.', 'Giá trị tuyệt đối của cao độ là 3.'),
    mc('Đường d có chỉ phương (0; 0; 2) so với (Oxy) thế nào?', ['Nằm trong mặt','Song song mặt','Tạo góc 45°','Vuông góc mặt'],3,'So sánh với pháp tuyến của mặt phẳng.', 'Chỉ phương cùng phương với (0; 0; 1) nên đường vuông góc mặt.'),
  ]);
  review('g12-ch8-quiz',105,8,'Ôn tập cuối năm','Kết hợp đồ thị, tích phân, Oxyz, dữ liệu ghép nhóm và xác suất.',[
    num('Hệ số góc tiếp tuyến của y = x³ − 3x tại x = 0?',-3,'Tính y′ tại 0.', '3 × 0² − 3 = −3.'),
    frac('Tích phân của x² từ 0 tới 1?', '1/3','Dùng x³/3.', '1³/3 − 0³/3 = 1/3.'),
    num('Bán kính của x² + y² + z² = 49?',7,'Vế phải là R².', 'R = √49 = 7.'),
    mc('Hai mặt phẳng có pháp tuyến không cùng phương thì sao?', ['Cắt nhau','Song song','Trùng nhau','Không thể kết luận'],0,'Hai mặt song song hoặc trùng có pháp tuyến thế nào?', 'Hai mặt không thể song song hay trùng nên giao theo đường thẳng.'),
    num('Mẫu ghép nhóm có Q₁ = 16, Q₃ = 20. Khoảng tứ phân vị?',4,'Lấy hiệu hai tứ phân vị.', '20 − 16 = 4.'),
    num('Độ lệch chuẩn bằng 1,5. Phương sai?',2.25,'Đảo phép lấy căn.', '1,5² = 2,25.'),
    mc('P(B) > 0. P(A | B) bằng gì?', ['P(A)P(B)','P(A ∩ B)/P(A)','P(A ∩ B)/P(B)','P(A ∪ B)'],2,'Mẫu số phải là xác suất của điều đã biết.', 'Điều kiện là B, tử số đếm các trường hợp thỏa cả hai.'),
    num('P(A) = 0,4, P(B | A) = 0,5. Tìm P(A ∩ B).',0.2,'Dùng công thức nhân.', '0,4 × 0,5 = 0,2.'),
  ]);
  review('g12-exam-ch1',101,1,'Kiểm tra: khảo sát hàm số','Phân biệt nghiệm đạo hàm, hoành độ cực trị và giá trị cực trị.',[
    mc('Hàm y = x³ − 3x tăng trên khoảng nào?', ['(−1; 1)','(0; 2)','(1; +∞)','ℝ'],2,'Tìm dấu của 3(x² − 1).', 'Đạo hàm dương với x > 1; các lựa chọn còn lại chứa phần hàm giảm.'),
    num('Tổng hai giá trị cực trị của y = x³ − 3x + 3?',6,'Thay hai nghiệm của y′ vào y.', 'Tại −1 và 1 lần lượt được 5 và 1.'),
    mc('Đồ thị y = 2 + 1/(x − 1) có cặp tiệm cận nào?', ['x = −1 và y = 2','x = 1 và y = 2','x = 1 và y = 0','x = 2 và y = 1'],1,'Xét mẫu và giới hạn khi x ra vô cực.', 'Mẫu bằng 0 tại 1; phần phân thức tiến về 0 khi x ra vô cực.'),
    num('Giá trị nhỏ nhất của x² − 6x + 10 trên [0; 4]?',1,'Hoàn thành bình phương.', '(x − 3)² + 1 đạt 1 tại x = 3.'),
  ]);
  review('g12-exam-ch2',102,2,'Kiểm tra: mũ và lôgarit','Kiểm tra cơ số, đối số và giới hạn của nghiệm.',[
    num('Giải 2^(2x) = 16.',2,'Viết 16 thành lũy thừa cơ số 2.', '2x = 4 nên x = 2.'),
    mc('Tập xác định của log₂(3 − x)?', ['x > 3','x ≥ 3','x ≤ 3','x < 3'],3,'Cần 3 − x dương.', 'Đổi dấu khi nhân hai vế với −1.'),
    num('Tính log₃ 18 − log₃ 2.',2,'Biến hiệu thành lôgarit của thương.', 'log₃ 9 = 2.'),
    mc('Hàm nào giảm trên khoảng (0; +∞)?', ['log₂ x','ln x','log₀,₅ x','3ˣ'],2,'Tìm cơ số nằm giữa 0 và 1.', 'Lôgarit cơ số 0,5 nghịch biến.'),
  ]);
  review('g12-exam-ch3',103,3,'Kiểm tra: tích phân và ứng dụng','Tính nguyên hàm và xác định có cần dùng giá trị tuyệt đối hay không.',[
    num('Tích phân của 4x từ 1 tới 2?',6,'Dùng 2x².', '8 − 2 = 6.'),
    mc('Một nguyên hàm của 1/x trên x > 0?', ['ln x','−1/x','x²','eˣ'],0,'Thử đạo hàm từng lựa chọn.', 'Đạo hàm ln x là 1/x.'),
    frac('Diện tích giữa đồ thị y = x², trục hoành và hai đường x = 0, x = 1?', '1/3','Hàm không âm trên cả đoạn.', 'Tích phân từ 0 tới 1 của x² bằng 1/3.'),
    mc('Nếu vận tốc đổi dấu, muốn tìm quãng đường phải tích phân đại lượng nào?', ['Gia tốc','Vận tốc có dấu','Giá trị tuyệt đối của vận tốc','Vị trí'],2,'Quãng đường không giảm khi vật quay lại.', 'Tích phân tốc độ |v| cộng độ dài của từng chặng.'),
  ]);
  return {practice,reviews};
})();
