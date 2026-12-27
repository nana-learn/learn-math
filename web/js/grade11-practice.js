// The keys are permanent lesson numbers; review IDs predate the new lessons.
const { practice: G11_PRACTICE, reviews: G11_REVIEWS } = (() => {
  const mc = (prompt, choices, correct, hint, explain) => ({type:'mc', prompt, choices, correct, hint, explain});
  const num = (prompt, answer, hint, explain) => ({type:'num', prompt, answer, hint, explain});
  const fraction = (prompt, answer, hint, explain) => ({type:'text', prompt:prompt+' Viết phân số tối giản.', answer, hint, explain});
  const practice = {
    1: [
      mc('Hàm nào chẵn trên tập xác định của nó?', ['sin x','tan x','cos x','cot x'],2,'Phản chiếu điểm trên đường tròn qua trục hoành.','Hoành độ giữ nguyên nên cos(−x) = cos x.'),
      fraction('Với góc nhọn x có sin x = 5/13, tính cos x.', '12/13','Dùng tổng bình phương và dấu của côsin.','cos² x = 1 − 25/169 = 144/169. Góc nhọn có côsin dương.'),
      num('Giá trị nhỏ nhất của 2 − 3 sin x là bao nhiêu?',-1,'Hệ số của sin x âm. Chọn sin x lớn hay nhỏ?','Khi sin x = 1, biểu thức đạt 2 − 3 = −1.'),
    ],
    2: [
      mc('Với k nguyên, đâu là tất cả nghiệm của sin x = 0?', ['x = 2kπ','x = kπ','x = π/2 + kπ','x = π + 2kπ'],1,'Tìm hai giao điểm của đường tròn đơn vị với trục hoành.','Cứ mỗi nửa vòng, tung độ lại bằng 0. Hai họ 2kπ và π + 2kπ gộp thành kπ.'),
      mc('Nghiệm của cos x = −1 với k nguyên?', ['kπ','π/2 + kπ','2kπ','π + 2kπ'],3,'Hoành độ nhỏ nhất nằm ở điểm nào?','Điểm (−1; 0) ứng với góc π cộng một số nguyên vòng.'),
      num('Trên [0; 2π), phương trình tan x = √3 có bao nhiêu nghiệm?',2,'Hai nghiệm liên tiếp của phương trình tang cách nhau bao nhiêu?','Nhận π/3 và 4π/3. Cả hai đều có côsin khác 0.'),
    ],
    3: [
      num('Xếp 4 bạn vào một hàng ngang. Có bao nhiêu cách?',24,'Mỗi chỗ được lấp sẽ bớt đi một lựa chọn.','4 × 3 × 2 × 1 = 24 hoán vị.'),
      num('Chọn 2 bạn trong 6 bạn, không phân vai. Có mấy cách?',15,'Nếu chọn lần lượt, mỗi cặp xuất hiện mấy lần?','Có 6 × 5 cặp có thứ tự. Chia 2 được 15.'),
      num('Chọn một đội trưởng và một thư kí khác nhau từ 7 người. Có mấy cách?',42,'Hai chức vụ khác nhau nên thứ tự quan trọng.','Có 7 cách chọn đội trưởng, sau đó 6 cách chọn thư kí.'),
    ],
    4: [
      mc('Khai triển (x + 1)⁵ theo lũy thừa giảm của x. Số hạng thứ hai là gì?', ['5x⁴','5x','10x³','x⁴'],0,'Chọn đúng một ngoặc cho số 1.','Có 5 cách lấy 1 và bốn ngoặc còn lại cho x⁴.'),
      num('Hệ số của x² trong (x + 2)³?',6,'Chọn hai ngoặc lấy x; ngoặc còn lại đóng góp bao nhiêu?','Có 3 cách, mỗi cách cho 2x². Hệ số là 6.'),
      num('Hệ số của x trong (1 − 2x)⁴?',-8,'Cần đúng một thừa số chứa x.','Có 4 cách lấy −2x, cho hệ số 4 × (−2) = −8.'),
    ],
    5: [
      mc('Dãy uₙ = 5 − 2n, n ≥ 1, có tính chất nào?', ['Tăng','Không đổi','Giảm','Đổi chiều liên tục'],2,'So sánh hai số hạng liên tiếp.','uₙ₊₁ − uₙ = −2 nên dãy giảm.'),
      num('Dãy uₙ = n² − 2n. Tính u₁₀.',80,'Thay cùng một chỉ số vào cả hai vị trí của n.','10² − 2 × 10 = 80.'),
      mc('Với n ≥ 1, dãy uₙ = 3 + 1/n thỏa điều nào?', ['uₙ ≤ 3','3 < uₙ ≤ 4','3 ≤ uₙ < 4','uₙ > 4'],1,'Thử n = 1 và xét dấu của 1/n.','Số đầu bằng 4; mọi số hạng đều lớn hơn 3.'),
    ],
    6: [
      num('Cấp số cộng có u₁ = 2, d = 3. Tính u₅.',14,'Đếm số bước từ vị trí 1 tới vị trí 5.','u₅ = 2 + 4 × 3 = 14.'),
      num('Tổng năm số hạng đầu của cấp số cộng 1, 3, 5, …?',25,'Tìm số thứ năm rồi ghép đầu với cuối.','Số thứ năm bằng 9. Tổng là 5 × (1 + 9)/2 = 25.'),
      num('Cấp số cộng có u₃ = 8, u₅ = 14. Tìm d.',3,'Hiệu hai số hạng đã cho gồm mấy công sai?','Hai bước tăng tổng cộng 6, nên d = 6/2 = 3.'),
    ],
    7: [
      num('Khi n tăng đến vô cực, 1/n² tiến tới số nào?',0,'Mẫu dương tăng không giới hạn còn tử không đổi.','Có 0 < 1/n² ≤ 1/n với n ≥ 1, nên giới hạn là 0.'),
      mc('Khi n → +∞, (3/2)ⁿ có giới hạn nào?', ['0','1','3/2','+∞'],3,'So sánh cơ số với 1.','Mỗi bước nhân 1,5 nên dãy tăng không bị chặn trên.'),
      fraction('Tìm giới hạn của (1 − 4n)/(5n) khi n → +∞.', '-4/5','Chia cả hai phần cho n.','Ta có 1/(5n) − 4/5, trong đó số hạng đầu tiến về 0.'),
    ],
    8: [
      num('Khi x → 2, (x² − 4)/(x − 2) tiến tới bao nhiêu?',4,'Khử nhân tử chung khi x khác 2.','Với x ≠ 2, thương bằng x + 2 nên giới hạn là 4.'),
      num('Tính giới hạn của (x² − 1)/(x + 1) khi x → −1.',-2,'Phân tích hiệu hai bình phương.','Sau khi khử x + 1 còn x − 1, tiến tới −2.'),
      mc('Giới hạn hai phía của |x|/x khi x → 0 là gì?', ['−1','Không tồn tại','1','0'],1,'Viết riêng biểu thức khi x âm và x dương.','Bên trái bằng −1, bên phải bằng 1, nên không có giới hạn chung.'),
    ],
    9: [
      num('Với f(x) = x² + 3x, tính f′(1).',5,'Tìm biểu thức đạo hàm rồi mới thay 1.','f′(x) = 2x + 3 nên f′(1) = 5.'),
      mc('Thương sai phân của f(x) = x² tại a, với h ≠ 0, rút gọn thành gì?', ['2a','a + h','2a + h','2a − h'],2,'Khai triển (a + h)² − a² rồi chia h.','Tử là 2ah + h². Chỉ khi lấy giới hạn mới còn 2a.'),
      num('Đạo hàm của một hàm hằng tại mọi điểm trong ℝ bằng bao nhiêu?',0,'Giá trị hàm thay đổi thế nào khi đổi đầu vào?','Hiệu hai giá trị bằng 0 với mọi h, nên giới hạn thương bằng 0.'),
    ],
    10: [
      mc('Tịnh tiến (5; 1) theo vectơ (−2; 3) cho điểm nào?', ['(7; −2)','(3; 4)','(−3; 4)','(3; −2)'],1,'Cộng riêng từng tọa độ.','Đi sang trái 2, lên 3 nên được (3; 4).'),
      mc('Đối xứng tâm O biến (a; b) thành điểm nào?', ['(a; −b)','(−a; b)','(b; a)','(−a; −b)'],3,'O phải là trung điểm của điểm gốc và ảnh.','Trung bình từng cặp tọa độ phải bằng 0.'),
      mc('Quay (1; 0) quanh O một góc dương 90°. Được điểm nào?', ['(0; 1)','(0; −1)','(−1; 0)','(1; 1)'],0,'Góc dương quay ngược chiều kim đồng hồ.','Tia Ox dương quay thành tia Oy dương, độ dài vẫn bằng 1.'),
    ],
    11: [
      num('Đoạn dài 5 cm qua phép vị tự tỉ số −2 có ảnh dài mấy cm?',10,'Độ dài dùng giá trị tuyệt đối của tỉ số.','|−2| × 5 = 10 cm.'),
      mc('Đại lượng nào luôn được giữ qua phép đồng dạng tỉ số 3?', ['Diện tích','Độ dài','Số đo góc','Chu vi'],2,'Hai tam giác đồng dạng có các góc tương ứng thế nào?','Số đo góc được giữ, độ dài và chu vi gấp 3, diện tích gấp 9.'),
      num('Hình diện tích 12 cm² qua phép vị tự tỉ số 1/2 có diện tích bao nhiêu cm²?',3,'Diện tích thay đổi theo bình phương tỉ số.','12 × (1/2)² = 3 cm².'),
    ],
    12: [
      num('Qua ba điểm không thẳng hàng xác định được bao nhiêu mặt phẳng?',1,'Thử hình dung mặt bàn đặt qua ba chân không thẳng hàng.','Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng.'),
      mc('Hai mặt phẳng phân biệt cùng chứa hai điểm A, B khác nhau. Giao tuyến là gì?', ['Chỉ A','Chỉ đoạn AB','Đường thẳng AB','Không có giao tuyến'],2,'Một mặt phẳng chứa hai điểm thì chứa cả đường nào?','Cả đường AB nằm trong hai mặt phẳng phân biệt nên đây là giao tuyến.'),
      mc('Trong tứ diện ABCD, đường BD gặp mặt phẳng (ACD) ở đâu?', ['A','D','C','B'],1,'Đỉnh nào của BD nằm trong mặt được hỏi?','D thuộc cả hai, B ở ngoài (ACD), nên chỉ có giao điểm D.'),
    ],
    13: [
      mc('Hai đường thẳng phân biệt trong không gian không có điểm chung. Có thể kết luận gì?', ['Luôn song song','Luôn chéo nhau','Luôn vuông góc','Song song hoặc chéo nhau'],3,'Còn thiếu dữ kiện về mặt phẳng chứa hai đường.','Nếu đồng phẳng thì song song; nếu không thì chéo nhau.'),
      mc('Hai cạnh đối AB và CD của tứ diện ABCD có vị trí nào?', ['Chéo nhau','Song song','Cắt nhau','Trùng nhau'],0,'Nếu chúng cùng thuộc một mặt phẳng, cả bốn đỉnh sẽ ra sao?','Bốn đỉnh tứ diện không đồng phẳng, nên hai cạnh đối chéo nhau.'),
      mc('Hai đường phân biệt cùng song song với một đường thứ ba thì sao?', ['Cắt nhau','Chéo nhau','Song song','Chưa đủ dữ kiện'],2,'So sánh hai phương của chúng.','Hai đường cùng phương và phân biệt thì song song.'),
    ],
    14: [
      mc('u = (2; −1; 3), v = (1; 4; −2). Tìm u + v.', ['(3; 5; 1)','(3; 3; 1)','(1; −5; 5)','(3; 3; 5)'],1,'Cộng các tọa độ cùng vị trí.','2 + 1 = 3, −1 + 4 = 3, 3 − 2 = 1.'),
      num('Độ dài của vectơ (2; −3; 6)?',7,'Bình phương cả ba thành phần rồi cộng.','√(4 + 9 + 36) = 7.'),
      num('Cho u = (3; −4; 5). Tọa độ thứ hai của −2u?',8,'Hệ số nhân vào từng thành phần.','(−2) × (−4) = 8.'),
    ],
    15: [
      mc('Trong không gian, hai đường thẳng chéo nhau có thể vuông góc không?', ['Không vì không cắt nhau','Chỉ khi trùng nhau','Có, nếu góc giữa hai hướng bằng 90°','Chỉ khi cùng nằm trên một mặt phẳng'],2,'Dời song song một đường tới điểm thuộc đường kia.','Góc giữa hai đường được xác định qua các đường cùng phương, không cần hai đường ban đầu cắt nhau.'),
      num('Nếu a vuông góc với b và b song song c thì góc giữa a và c bằng mấy độ?',90,'Thay hướng của c bằng hướng của b.','Hai hướng song song cho cùng góc với a.'),
      mc('Hai đường phân biệt cùng vuông góc với một đường thứ ba trong không gian có nhất thiết song song?', ['Không, chẳng hạn hai trục Ox và Oy cùng vuông góc Oz','Có trong mọi trường hợp','Chỉ khi cắt nhau','Không thể cùng vuông góc'],0,'Hình dung ba cạnh của khối lập phương cùng xuất phát tại một đỉnh.','Hai trục Ox và Oy cắt nhau dù cùng vuông góc với Oz.'),
    ],
    16: [
      mc('Hai mặt phẳng phân biệt không có điểm chung thì thế nào?', ['Trùng nhau','Song song','Vuông góc','Cắt nhau'],1,'Dùng định nghĩa thay vì hình vẽ.','Không có điểm chung chính là điều kiện song song của hai mặt phẳng.'),
      mc('Cho (P) song song (Q) và a nằm trong (P). Quan hệ giữa a và (Q)?', ['a nằm trong (Q)','a cắt (Q)','a vuông góc (Q)','a song song (Q)'],3,'Nếu a có điểm chung với (Q) thì hai mặt phẳng có điểm chung không?','Mọi điểm của a đều thuộc (P), nên không điểm nào thuộc (Q).'),
      mc('Trong lăng trụ ABC.A′B′C′, mặt phẳng nào song song (ABC)?', ['(ABB′)','(ACC′)','(A′B′C′)','(BCC′)'],2,'Xét hai mặt đáy.','Hai đáy lăng trụ nằm trên hai mặt phẳng song song.'),
    ],
    17: [
      mc('Một đường thẳng cùng phương chiếu có ảnh qua phép chiếu song song là gì?', ['Một điểm','Một đường tròn','Một đoạn thẳng khác 0','Một mặt phẳng'],0,'Các điểm trên đường đó có chung đường chiếu không?','Cả đường có cùng một giao điểm với mặt phẳng nhận ảnh.'),
      mc('M là trung điểm AB, ảnh A′ và B′ khác nhau. M′ là gì?', ['Luôn trùng A′','Trung điểm A′B′','Luôn trùng B′','Không thể biết'],1,'Xét tỉ số AM : MB.','Hai đoạn cùng nằm trên AB và có tỉ số 1. Ảnh không suy biến nên vẫn chia đôi.'),
      num('AM : MB = 3 : 2, M nằm giữa A và B. Đoạn ảnh A′B′ dài 20 cm. A′M′ dài mấy cm?',12,'Chia đoạn ảnh thành năm phần bằng nhau.','Mỗi phần dài 4 cm, A′M′ gồm 3 phần nên dài 12 cm.'),
    ],
    18: [
      num('Có bao nhiêu cách phân tích một vectơ theo ba vectơ cố định không đồng phẳng?',1,'Ba hướng độc lập nên không thể thay đổi một hệ số mà bù bằng hai hướng còn lại.','Định lí phân tích cho một bộ ba hệ số duy nhất.'),
      num('Với a, b, c không đồng phẳng, u = 2a + 3b − c. Hệ số của b trong u?',3,'Đọc đúng thành phần đứng trước b.','u có bộ hệ số (2; 3; −1).'),
      mc('Cho u = a + b + c, M là trung điểm OB, vectơ OB = u. Vectơ OM bằng gì?', ['a + b','2u','a − b + c','(a + b + c)/2'],3,'Đi được nửa đường từ O đến B.','Hệ số của cả ba thành phần đều giảm một nửa.'),
    ],
    19: [
      mc('Dữ kiện nào đủ để (P) vuông góc (Q)?', ['Hai mặt có một điểm chung','Một đường nằm trong (P) vuông góc (Q)','Hai mặt có một đường chung','Hai mặt cùng song song với d'],1,'Tìm đường vuông góc với cả mặt phẳng kia.','Một đường trong (P) vuông góc (Q) là dấu hiệu đủ.'),
      num('Góc giữa hai mặt bên kề nhau của hình lập phương bằng bao nhiêu độ?',90,'Cắt vuông góc với cạnh chung bằng mặt đáy.','Hai giao tuyến trên đáy là hai cạnh kề của hình vuông.'),
      mc('Hai mặt phẳng vuông góc có giao tuyến d. Đường a trong mặt thứ nhất và vuông góc d thì sao?', ['Song song mặt thứ hai','Nằm trong mặt thứ hai','Vuông góc mặt thứ hai','Trùng d'],2,'Qua giao điểm với d, xét đường trong mặt thứ hai vuông góc d.','a vuông góc với d và với đường vừa dựng, nên vuông góc mặt thứ hai.'),
    ],
    20: [
      mc('Khoảng cách từ M ngoài (P) tới (P) là gì?', ['Độ dài đoạn vuông góc hạ từ M đến (P)','Độ dài đoạn xiên bất kì','Diện tích hình chiếu','Độ dài lớn nhất từ M đến điểm của (P)'],0,'Đoạn nối ngắn nhất có hướng nào?','Chân vuông góc cho đoạn ngắn nhất theo định lí Pythagore.'),
      num('Khối hộp chữ nhật cao 9 cm. Hai mặt phẳng chứa hai đáy cách nhau bao nhiêu cm?',9,'Các cạnh bên có vuông góc với đáy không?','Cạnh bên là đoạn vuông góc chung của hai mặt đáy, dài 9 cm.'),
      num('MH vuông góc (P), H và A thuộc (P), MA = 13, HA = 5. Tính khoảng cách từ M đến (P).',12,'MA là cạnh huyền của tam giác MHA.','MH = √(13² − 5²) = 12.'),
    ],
    21: [
      num('Có bao nhiêu nghiệm của 2sin²x − 5sin x + 2 = 0 trên [0; 2π)?',2,'Đặt t = sin x, nhớ điều kiện của t.','Chỉ t = 1/2 hợp lệ. Hai góc là π/6 và 5π/6.'),
      mc('Giải cos²x + 2cos x − 3 = 0 với k nguyên.', ['x = kπ','x = π + 2kπ','x = 2kπ','Vô nghiệm'],2,'Phân tích thành (t − 1)(t + 3).','Chỉ t = 1 thuộc [−1; 1]. Côsin bằng 1 tại x = 2kπ.'),
      mc('Đặt t = tan x để giải 3tan²x − 4tan x + 1 = 0. Nhận những giá trị t nào?', ['Chỉ 1','1 và 1/3','Chỉ 1/3','−1 và −1/3'],1,'Khác với sin, tang nhận mọi giá trị thực.','(3t − 1)(t − 1) = 0. Cả hai nghiệm đều nhận được.'),
    ],
    22: [
      num('Giá trị lớn nhất của 3sin x + 4cos x?',5,'Tìm biên độ bằng căn tổng bình phương hai hệ số.','Viết thành 5sin(x + φ), nên giá trị lớn nhất bằng 5.'),
      mc('Nghiệm của √3 sin x + cos x = 1 trong [0; 2π) là gì?', ['−π/6 và 5π/6','π/6 và 7π/6','0 và π','0 và 2π/3'],3,'Viết vế trái bằng 2sin(x + π/6) rồi trừ góc dịch.','x + π/6 bằng π/6 hoặc 5π/6 theo môđun 2π. Trừ π/6 được 0 và 2π/3.'),
      mc('Tất cả nghiệm của sin 2x + cos 2x = 0 với k nguyên?', ['x = −π/8 + kπ/2','x = −π/4 + kπ','x = π/8 + kπ/2','x = −π/8 + kπ'],0,'Đưa về sin(2x + π/4) = 0.','2x + π/4 = kπ. Phải chia cả phần chứa k cho 2.'),
    ],
    23: [
      mc('Hàm tan(2x) loại những giá trị x nào, với k nguyên?', ['π/2 + kπ','π/4 + kπ/2','kπ/2','π/4 + kπ'],1,'Tìm các giá trị làm cos(2x) bằng 0.','2x = π/2 + kπ nên loại x = π/4 + kπ/2.'),
      mc('Tập xác định của y = √(1 − cos x)?', ['Các x khác 2kπ','Chỉ x = 2kπ','Mọi số thực','Chỉ các x dương'],2,'Căn ở tử được phép bằng 0.','Vì cos x ≤ 1 nên 1 − cos x luôn không âm, kể cả tại 2kπ.'),
      mc('Chu kì nhỏ nhất dương của y = sin(3x)?', ['6π','π/3','2π','2π/3'],3,'Muốn đối số tăng một vòng, x phải tăng bao nhiêu?','3T = 2π nên T = 2π/3.'),
    ],
    24: [
      num('Đổi π/3 radian ra độ.',60,'Một nửa vòng là π radian.','180° : 3 = 60°.'),
      mc('Góc −300° bằng bao nhiêu radian?', ['−5π/3','π/3','−3π/5','−5π/6'],0,'Nhân số đo độ với π/180.','−300π/180 = −5π/3. Góc π/3 chỉ cùng tia cuối.'),
      num('Quay theo chiều kim đồng hồ chưa đủ một vòng tới tia tạo góc dương 45° với tia đầu. Số đo có dấu bằng mấy độ?',-315,'Lấy góc dương trừ một vòng.','45 − 360 = −315°.'),
      num('Đường tròn bán kính 6 cm. Góc 0,5 radian chắn cung dài bao nhiêu cm?',3,'Góc đã đo bằng radian.','Độ dài bằng 6 × 0,5 = 3 cm.'),
    ],
    25: [
      mc('Công thức đúng cho sin(a + b)?', ['sin a sin b + cos a cos b','sin a cos b − cos a sin b','sin a cos b + cos a sin b','cos a cos b − sin a sin b'],2,'Thử b = 0 và a = 0 để kiểm tra hai số hạng.','Công thức cộng của sin có hai tích chéo cùng dấu cộng.'),
      mc('cos(a − b) bằng biểu thức nào?', ['cos a cos b − sin a sin b','cos a cos b + sin a sin b','sin a cos b − cos a sin b','sin a cos b + cos a sin b'],1,'Thử a = b. Kết quả phải bằng 1.','Hai tích cùng loại mang dấu cộng; khi a = b được cos²a + sin²a = 1.'),
      num('Tìm k sao cho cos(2π/3 − x) + cos(2π/3 + x) = k cos x với mọi x.',-1,'Cộng hai công thức côsin.','Hệ số là 2cos(2π/3) = −1.'),
      fraction('Nếu sin x = 3/5 và cos x = 4/5, tính sin 2x.', '24/25','Dùng công thức nhân đôi.','2 × (3/5) × (4/5) = 24/25.'),
    ],
    26: [
      num('P(A) = 0,5, P(B) = 0,4, P(A ∩ B) = 0,2. Tính P(A ∪ B).',0.7,'Trừ phần đã tính hai lần.','0,5 + 0,4 − 0,2 = 0,7.'),
      fraction('Gieo xúc xắc cân đối. Xác suất ra số chẵn hoặc lớn hơn 4?', '2/3','Số 6 thỏa cả hai điều kiện.','Có 2, 4, 5, 6 nên xác suất là 4/6 = 2/3.'),
      mc('A và B xung khắc thì điều nào luôn đúng?', ['P(A ∩ B) = 0','P(A) = P(B)','P(A ∪ B) = 1','A và B luôn độc lập'],0,'Có kết quả nào làm cả hai cùng xảy ra không?','Hai biến cố xung khắc có giao rỗng, không nhất thiết phủ toàn bộ không gian mẫu.'),
      num('P(A ∪ B) = 0,8, P(A) = 0,5, P(B) = 0,6. Tìm P(A ∩ B).',0.3,'Chuyển vế trong công thức cộng.','0,5 + 0,6 − 0,8 = 0,3.'),
    ],
    27: [
      num('Hai biến cố độc lập có xác suất 0,3 và 0,7. Xác suất đồng thời xảy ra?',0.21,'Đề đã cho điều kiện để dùng quy tắc nhân.','0,3 × 0,7 = 0,21.'),
      num('Hai lần thử độc lập, xác suất thành công mỗi lần là 0,6. Xác suất có ít nhất một lần thành công?',0.84,'Tính xác suất trượt cả hai trước.','1 − 0,4² = 0,84.'),
      mc('Hai biến cố xung khắc, mỗi biến cố có xác suất dương. Chúng độc lập không?', ['Có, vì không trùng','Có nếu bằng nhau','Không, vì xác suất giao bằng 0 còn tích dương','Không đủ dữ kiện'],2,'So sánh xác suất giao với tích hai xác suất.','Hai đại lượng khác nhau nên không độc lập.'),
      fraction('Tung ba đồng xu cân đối độc lập. Xác suất cả ba cùng ngửa?', '1/8','Nhân ba xác suất của từng lần ngửa.','(1/2)³ = 1/8.'),
    ],
    28: [
      num('Cấp số nhân có u₁ = 3, q = 2. Tính u₅.',48,'Từ số đầu tới số thứ năm có bốn bước.','3 × 2⁴ = 48.'),
      num('Tổng bốn số hạng đầu của cấp số nhân 2, 6, 18, …?',80,'Tìm công bội rồi tính số thứ tư.','2 + 6 + 18 + 54 = 80.'),
      num('Giá ban đầu 200 triệu đồng, mỗi năm giảm 10% giá năm trước. Sau hai năm còn bao nhiêu triệu?',162,'Mỗi năm giữ lại 90% giá gần nhất.','200 × 0,9² = 162.'),
      num('Cấp số nhân có u₁ = 7 và q = 1. Tính S₁₀.',70,'Công thức có mẫu 1 − q không dùng được ở đây.','Cả 10 số đều bằng 7 nên tổng là 70.'),
    ],
    29: [
      num('Với x < 0, f(x) = x + 2m. Với x ≥ 0, f(x) = x² + x + 1. Tìm m để f liên tục tại 0.',0.5,'Đặt hai giới hạn một phía bằng nhau và kiểm tra f(0).','2m = 1 = f(0) nên m = 0,5.'),
      mc('Giới hạn của f khi x → 2 bằng 4 nhưng f(2) = 5. Kết luận?', ['Liên tục tại 2','Có giới hạn nhưng không liên tục tại 2','Không có giới hạn tại 2','Không xác định tại 2'],1,'So sánh giới hạn và giá trị tại điểm.','Giới hạn khác giá trị hàm, nên không liên tục.'),
      num('Giá trị cần gán tại x = 1 để (x² − 1)/(x − 1) liên tục?',2,'Khử nhân tử chung ngoài x = 1.','Với x khác 1, thương bằng x + 1, tiến tới 2.'),
      mc('Giới hạn trái bằng 2, giới hạn phải bằng 3. Có thể gán giá trị nào tại điểm nối để hàm liên tục?', ['2','2,5','3','Không có giá trị nào'],3,'Thay đổi giá trị tại một điểm có làm đổi giới hạn một phía không?','Hai giới hạn khác nhau nên không tồn tại giới hạn hai phía.'),
    ],
    30: [
      mc('Đạo hàm của sin(2x) là gì?', ['cos(2x)','2cos(2x)','−2cos(2x)','2sin(2x)'],1,'Nhớ đạo hàm của 2x.','Quy tắc hàm hợp cho cos(2x) nhân 2.'),
      num('Với y = (x² + 1)³, tính y′ tại x = 1.',24,'Hàm ngoài là lập phương, hàm trong là x² + 1.','y′ = 3(x² + 1)² × 2x. Tại 1 được 3 × 4 × 2 = 24.'),
      num('Với y = x·eˣ, tính y′ tại x = 0.',1,'Dùng đạo hàm tích rồi thay e⁰ = 1.','y′ = eˣ + xeˣ, nên y′(0) = 1.'),
      fraction('Với y = ln x, tính y′ tại x = 4.', '1/4','Trên x dương, đạo hàm của ln x là nghịch đảo của x.','Thay x = 4 vào 1/x được 1/4.'),
    ],
    31: [
      num('Hệ số góc tiếp tuyến của y = x² tại x = 3?',6,'Hệ số góc là đạo hàm tại điểm tiếp xúc.','Đạo hàm 2x tại 3 bằng 6.'),
      mc('Tiếp tuyến của y = x² tại (1; 1) là đường nào?', ['y = 2x + 1','y = x','y = 2x − 1','y = −2x + 3'],2,'Cần qua điểm (1; 1) và có hệ số góc 2.','y − 1 = 2(x − 1) nên y = 2x − 1.'),
      num('s(t) = t³ − 3t, tính theo mét và giây. Vận tốc tại t = 2 bằng mấy m/s?',9,'Lấy đạo hàm một lần.','v(t) = 3t² − 3 nên v(2) = 9.'),
      num('s(t) = 2t² + 5t (m), t tính theo giây. Gia tốc bằng mấy m/s²?',4,'Tính đạo hàm của vận tốc.','v(t) = 4t + 5. Lấy đạo hàm lần nữa được 4.'),
    ],
    32: [
      mc('Điều kiện đủ để d song song mặt phẳng (P) là gì?', ['d song song một đường trong (P) và d không nằm trong (P)','d có một điểm chung với (P)','d nằm trong (P)','d vuông góc một đường trong (P)'],0,'Cần loại khả năng d nằm hẳn trong mặt phẳng.','Song song một đường trong mặt phẳng và không nằm trong mặt phẳng là đủ.'),
      mc('Trong chóp S.ABC, M, N là trung điểm SB, SC. MN song song mặt phẳng nào?', ['(SAB)','(SBC)','(ABC)','(SAC)'],2,'Dùng đường trung bình của tam giác SBC.','MN song song BC và không nằm trong đáy.'),
      num('Đường d song song (P) có mấy điểm chung với (P)?',0,'Phân biệt song song với nằm trong.','Theo định nghĩa, hai tập điểm không có điểm chung.'),
      mc('Mặt phẳng (Q) chứa d song song (P), và cắt (P) theo a. Khi đó d và a thế nào?', ['Cắt nhau','Song song','Chéo nhau','Trùng nhau'],1,'Cả hai ở trong (Q). Chúng có thể gặp nhau không?','Nếu gặp nhau thì d gặp (P), vô lí. Hai đường đồng phẳng không cắt nhau nên song song.'),
    ],
    33: [
      mc('Để kết luận d vuông góc (P), có thể chứng minh d vuông góc với những đường nào?', ['Một đường trong (P)','Hai đường song song trong (P)','Hai đường cắt nhau trong (P)','Một đường song song (P)'],2,'Cần hai hướng khác nhau trong mặt phẳng.','Hai đường cắt nhau trong (P) cung cấp đủ hai phương.'),
      fraction('SA vuông góc đáy ABC tại A, SA = 3, AB = 4. Tính sin góc giữa SB và đáy.', '3/5','Góc cần tìm ở B trong tam giác SAB.','SB = 5 và sin góc SBA = SA/SB = 3/5.'),
      num('Một đường thẳng vuông góc với mặt phẳng. Góc đường – mặt bằng bao nhiêu độ?',90,'Xét trường hợp hình chiếu là một điểm.','Góc đường – mặt khi vuông góc được quy ước là 90°.'),
      mc('Nếu SA vuông góc mặt phẳng (ABC), hình chiếu vuông góc của SC lên (ABC) là gì?', ['AC','AB','BC','SA'],0,'Xác định riêng ảnh S và C.','S chiếu xuống A và C đã ở đáy nên ảnh là AC.'),
    ],
    34: [
      num('Lăng trụ có diện tích đáy 12 cm² và chiều cao 5 cm. Thể tích tính theo cm³?',60,'Dùng chiều cao vuông góc.','12 × 5 = 60 cm³.'),
      num('Khối chóp có diện tích đáy 12 cm² và chiều cao 5 cm. Thể tích tính theo cm³?',20,'So sánh với lăng trụ cùng đáy và chiều cao.','12 × 5 : 3 = 20 cm³.'),
      num('Chóp đáy vuông cạnh 4 m có thể tích 32 m³. Cao bao nhiêu mét?',6,'Giải h từ V = Bh/3.','h = 3 × 32 / 16 = 6 m.'),
      num('Giữ nguyên chiều cao chóp, tăng gấp đôi cạnh đáy vuông. Thể tích gấp mấy lần?',4,'Diện tích đáy thay đổi theo bình phương hệ số.','Đáy gấp 2² = 4 lần còn chiều cao không đổi.'),
    ],
    35: [
      num('Tính log₂ 32.',5,'Viết 32 thành lũy thừa của 2.','2⁵ = 32 nên log₂ 32 = 5.'),
      num('Tính log₃(1/9).',-2,'Đưa 9 xuống mẫu tương ứng số mũ có dấu nào?','3⁻² = 1/9.'),
      mc('Với x, y dương, log₂(xy) bằng gì?', ['log₂ x · log₂ y','log₂ x + log₂ y','log₂ x − log₂ y','log₂(x + y)'],1,'Nhân hai lũy thừa cùng cơ số thì cộng số mũ.','Lôgarit của tích bằng tổng hai lôgarit.'),
      fraction('Tính log₂ √8.', '3/2','Viết √8 bằng một lũy thừa của 2.','√8 = (2³)^(1/2) = 2^(3/2).'),
    ],
    36: [
      mc('Hàm nào nghịch biến trên ℝ?', ['2ˣ','3ˣ','(1/3)ˣ','eˣ'],2,'Xét vị trí cơ số so với 1.','Cơ số 1/3 thuộc (0; 1).'),
      mc('Tập xác định của log₅ x là gì?', ['(0; +∞)','[0; +∞)','ℝ','ℝ trừ 1'],0,'Đối số của lôgarit phải có dấu gì?','5 mũ một số thực luôn dương, không bằng 0.'),
      num('Đồ thị y = 7ˣ cắt Oy tại tung độ bao nhiêu?',1,'Trên trục tung x = 0.','7⁰ = 1.'),
      num('Đồ thị y = log₂ x đi qua (8; b). Tìm b.',3,'Đổi về 2 mũ b bằng 8.','Vì 2³ = 8 nên b = 3.'),
    ],
    37: [
      num('Giải phương trình 3^(x + 1) = 81.',3,'Đưa 81 về cơ số 3.','x + 1 = 4 nên x = 3.'),
      num('Giải log₂(x − 1) = 3.',9,'Kiểm tra x > 1 rồi đổi sang lũy thừa.','x − 1 = 8 cho x = 9, thỏa điều kiện.'),
      mc('Giải (1/2)ˣ > 1/8.', ['x > 3','x < 3','x ≥ 3','x ≤ 3'],1,'Viết 1/8 là lũy thừa cơ số 1/2.','Cơ số nhỏ hơn 1 nên đảo chiều so sánh số mũ, được x < 3.'),
      num('Có bao nhiêu số nguyên thỏa log₂(x − 1) ≤ 2?',4,'Kết hợp điều kiện x > 1 với cận trên.','0 < x − 1 ≤ 4. Có các số 2, 3, 4, 5.'),
    ],
    38: [
      num('Giá trị đại diện của nhóm [7; 11)?',9,'Tìm trung điểm hai đầu mút.','(7 + 11)/2 = 9.'),
      mc('Một học sinh được đúng 7 điểm thuộc nhóm nào?', ['[5; 6)','[6; 7)','[7; 8)','[8; 9)'],2,'Đầu trái được nhận, đầu phải bị loại.','Nhóm bắt đầu tại 7 nhận điểm 7.'),
      num('Các nhóm [3; 4), [4; 5), [5; 6), [6; 7) có tần số 2, 3, 3, 14. Có mấy điểm dưới 6?',8,'Nhóm bắt đầu tại 6 có được tính không?','Cộng ba nhóm đầu: 2 + 3 + 3 = 8.'),
      num('Hai nhóm [0; 4), [4; 8) có tần số 1 và 3. Trung bình ghép nhóm?',5,'Mỗi trung điểm phải nhân với tần số tương ứng.','(2 × 1 + 6 × 3)/4 = 5.'),
    ],
    39: [
      num('Ba nhóm [0; 10), [10; 20), [20; 30) có tần số 4, 10, 6. Trung vị ghép nhóm?',16,'Vị trí n/2 là 10. Có 4 quan sát ở trước nhóm giữa.','10 + (10 − 4) × 10/10 = 16.'),
      num('Vẫn với ba nhóm rộng 10 bắt đầu tại 0, tần số 4, 10, 6. Tính Q₁.',11,'Vị trí n/4 bằng 5 nằm trong nhóm thứ hai.','10 + (5 − 4) × 10/10 = 11.'),
      mc('Tần số của ba nhóm rộng bằng nhau lần lượt 3, 11, 6. Nhóm mốt là nhóm nào?', ['Nhóm thứ nhất','Nhóm thứ hai','Nhóm thứ ba','Không biết'],1,'Tìm tần số cao nhất.','Nhóm thứ hai có tần số 11, cao nhất.'),
      num('Nhóm mốt [10; 20) có tần số 12. Hai nhóm kề cùng độ rộng và đều có tần số 6. Tính mốt ước lượng.',15,'Hai độ chênh với hàng xóm bằng nhau.','10 + 10 × 6/(6 + 6) = 15.'),
    ],
    40: [
      num('Tính tổng vô hạn 1 + 1/2 + 1/4 + …',2,'Tìm công bội rồi kiểm tra trị tuyệt đối nhỏ hơn 1.','1/(1 − 1/2) = 2.'),
      num('Tính tổng vô hạn 6 − 3 + 1,5 − 0,75 + …',4,'Các số hạng đổi dấu nên công bội âm.','q = −1/2, tổng là 6/(1 + 1/2) = 4.'),
      mc('Với số hạng đầu khác 0, công bội nào cho tổng vô hạn hữu hạn?', ['−2','1','−1','−0,8'],3,'Xét giá trị tuyệt đối của công bội.','Chỉ −0,8 có trị tuyệt đối nhỏ hơn 1.'),
      num('Cấp số nhân lùi vô hạn có tổng 12, q = 1/4. Tìm số hạng đầu.',9,'Giải u₁ từ S = u₁/(1 − q).','u₁ = 12 × (1 − 1/4) = 9.'),
    ],
  };

  const reviews = [];
  function review(chapter, num, title, focus, exercises) {
    const test = exercises.length === 4;
    reviews.push({
      id: test ? `g11-exam-ch${chapter}` : `g11-ch${chapter}-quiz`, chapter, num,
      activityLabel:test ? 'Kiểm tra chương' : 'Ôn tập chương', title,
      summary:`${exercises.length} câu · ${focus}`,
      body:`<div class="idea"><p><strong>Trước khi làm:</strong> ${focus}</p></div>
        <p>Thử giải ${exercises.length} câu trước khi mở gợi ý. Sau khi kiểm tra, tìm bước đầu tiên em đã làm khác với lời giải. Trang chỉ lưu điểm khi em trả lời đủ.</p>`,
      exercises,
    });
  }
  review(1,101,'Kiểm tra: lượng giác','Đọc đơn vị góc, xét miền giá trị và đếm nghiệm trên đúng khoảng.',[
    fraction('Tính cos(2π/3).','-1/2','Dùng hai góc bù nhau.','cos(2π/3) = −cos(π/3) = −1/2.'),
    mc('Hàm nào có chu kì nhỏ nhất dương π?', ['sin x','cos x','tan x','sin(x/2)'],2,'Tìm hàm lặp lại sau nửa vòng.','Tang là tỉ số sin và côsin; sau nửa vòng cả tử lẫn mẫu cùng đổi dấu.'),
    num('Trên [0; 2π), sin x = 1/2 có mấy nghiệm?',2,'Đường ngang ở độ cao 1/2 cắt đường tròn ở mấy điểm?','Hai nghiệm π/6 và 5π/6.'),
    mc('Tập giá trị của 1 + 2cos x?', ['[−2; 2]','[−1; 3]','[0; 3]','[−3; 1]'],1,'Nhân khoảng giá trị của côsin với 2 rồi cộng 1.','Từ −1 ≤ cos x ≤ 1 được −1 ≤ 1 + 2cos x ≤ 3.'),
  ]);
  review(2,102,'Kiểm tra: đếm và xác suất','Phân biệt chọn nhóm với phân vai; xác định khi nào được nhân xác suất.',[
    num('Từ 6 bạn chọn 3 bạn đi thi, không phân vai. Mấy cách?',20,'Mỗi bộ ba có 3! thứ tự.','6 × 5 × 4 : 6 = 20.'),
    num('Từ 6 bạn chọn trưởng nhóm và thư kí khác nhau. Mấy cách?',30,'Xét hai vị trí phân biệt.','6 cách chọn trưởng nhóm, 5 cách chọn thư kí.'),
    mc('P(A) = 0,2, P(B) = 0,5, A và B độc lập. P(A ∩ B) bằng?', ['0,7','0,3','0','0,1'],3,'Đọc lại điều kiện độc lập.','0,2 × 0,5 = 0,1.'),
    num('Hai biến cố xung khắc có xác suất 0,25 và 0,35. Xác suất hợp?',0.6,'Phần giao có xác suất bằng bao nhiêu?','Không có phần trùng nên cộng được 0,6.'),
  ]);
  review(2,99,'Ôn tập: tổ hợp và xác suất','Xét thứ tự, phần giao và biến cố đối trước khi tính.',[
    num('Có bao nhiêu cách xếp 5 quyển sách khác nhau thành hàng?',120,'Số sách có thể đặt giảm sau mỗi lần chọn.','5! = 120.'),
    mc('Chọn 3 bạn trong 8 bạn làm tổ trực không phân vai. Dùng phép đếm nào?', ['Hoán vị 8','Chỉnh hợp chập 3','Tổ hợp chập 3','Nhân 8 ba lần'],2,'Đổi thứ tự kể tên không tạo tổ mới.','Mỗi tổ là một tập con 3 phần tử.'),
    num('Tổng hệ số của (1 + x)⁵?',32,'Thay x bằng 1.','(1 + 1)⁵ = 32.'),
    num('Hai xúc xắc phân biệt có bao nhiêu kết quả có thứ tự?',36,'Mỗi số của viên thứ nhất ghép được với 6 số của viên kia.','6 × 6 = 36.'),
    fraction('Gieo hai xúc xắc cân đối độc lập. Xác suất tổng bằng 7?', '1/6','Đếm các cặp theo thứ tự.','Sáu cặp trong 36 cặp, rút gọn còn 1/6.'),
    mc('Tung xu cân đối một lần. A là ngửa, B là sấp. Quan hệ?', ['Xung khắc','Độc lập','Trùng nhau','Cùng xảy ra được'],0,'Một lần tung có thể vừa sấp vừa ngửa không?','A và B không có kết quả chung, xác suất mỗi bên đều dương.'),
    num('Hai lần bắn độc lập, xác suất trượt mỗi lần 0,2. Xác suất trượt cả hai?',0.04,'Lấy giao hai biến cố độc lập.','0,2² = 0,04.'),
    num('Xác suất trượt cả hai lần là 0,04. Xác suất trúng ít nhất một lần?',0.96,'Dùng biến cố đối.','1 − 0,04 = 0,96.'),
  ]);
  review(3,100,'Ôn tập: dãy số và hai loại cấp số','Đọc chỉ số đầu; phân biệt bước cộng cố định với hệ số nhân cố định.',[
    num('uₙ = 2n + 1. Tính u₃.',7,'Thay n bằng chỉ số được hỏi.','2 × 3 + 1 = 7.'),
    mc('Dãy 5, 2, −1, −4, … có công sai nào?', ['3','−3','−1','2'],1,'Lấy số sau trừ số trước.','2 − 5 = −3, các hiệu sau cũng vậy.'),
    num('Cấp số cộng có u₂ = 2, u₃ = 6. Tìm u₁.',-2,'Lùi một bước bằng cách trừ công sai.','d = 4, nên u₁ = 2 − 4 = −2.'),
    num('Tính tổng các số nguyên từ 1 đến 20.',210,'Ghép mỗi số với số đối xứng trong danh sách.','10 cặp có tổng 21 mỗi cặp.'),
    num('Cấp số nhân có u₁ = 2, u₂ = −6. Tìm q.',-3,'Chia số thứ hai cho số thứ nhất.','−6/2 = −3.'),
    num('Cấp số nhân có u₁ = 5, q = 2. Tính u₄.',40,'Từ u₁ đến u₄ có ba lần nhân.','5 × 2³ = 40.'),
    mc('Tăng 8% mỗi năm ứng với công bội nào?', ['0,08','0,92','8','1,08'],3,'Giữ lại toàn bộ giá trị cũ rồi thêm phần tăng.','100% + 8% = 108% = 1,08.'),
    num('100 triệu gửi lãi kép 5% mỗi năm, không rút tiền. Sau hai năm được mấy triệu?',110.25,'Tiền lãi năm thứ hai tính cả lãi năm thứ nhất.','100 × 1,05² = 110,25.'),
  ]);
  review(4,101,'Ôn tập: giới hạn và liên tục','Khi gặp 0/0, tìm nhân tử chung hoặc nhân liên hợp; tại điểm nối xét riêng từng phía.',[
    fraction('Giới hạn của (2n + 1)/(3n − 1) khi n → +∞?', '2/3','Chia cho n.','Tử tiến tới 2 và mẫu tiến tới 3.'),
    num('Giới hạn của (−0,4)ⁿ khi n → +∞?',0,'Xét độ lớn thay vì chỉ nhìn dấu.','Trị tuyệt đối là 0,4ⁿ, tiến về 0.'),
    mc('Dãy (−1)ⁿ có giới hạn nào?', ['1','−1','Không có giới hạn','0'],2,'So sánh các chỉ số chẵn và lẻ.','Hai dãy con có hai giới hạn khác nhau.'),
    num('Khi x → 3, (x² − 9)/(x − 3) tiến tới bao nhiêu?',6,'Khử x − 3 với x khác 3.','Còn x + 3 nên giới hạn là 6.'),
    fraction('Giới hạn của (√x − 2)/(x − 4) khi x → 4?', '1/4','Nhân với liên hợp của tử.','Còn 1/(√x + 2), giới hạn bằng 1/4.'),
    mc('Khi x → 0 từ bên trái, 1/x tiến tới đâu?', ['+∞','−∞','0','1'],1,'Thử số âm rất gần 0.','Nghịch đảo âm và có độ lớn tăng không giới hạn.'),
    num('Hàm liên tục tại 2 và giới hạn tại 2 là 7. Tìm f(2).',7,'So sánh giá trị hàm với giới hạn.','Liên tục buộc f(2) bằng giới hạn.'),
    num('Tổng 3 + 1,5 + 0,75 + … theo cấp số nhân vô hạn?',6,'Công bội bằng 1/2.','3/(1 − 1/2) = 6.'),
  ]);
  review(5,102,'Ôn tập: đạo hàm','Nhìn phép toán ngoài cùng và xác định đạo hàm nào mô tả đại lượng được hỏi.',[
    mc('Đạo hàm của x⁴?', ['4x³','x³','4x','x⁴/4'],0,'Giảm số mũ đi một và nhân với số mũ cũ.','Quy tắc lũy thừa cho 4x³.'),
    num('Đạo hàm của 7x − 9 tại x = 2?',7,'Hệ số góc đường thẳng không đổi.','Đạo hàm hằng số bằng 0, còn 7.'),
    num('Đạo hàm của sin(3x) tại x = 0?',3,'Dùng hàm hợp rồi thay cos 0.','3cos(3x) tại 0 bằng 3.'),
    mc('Đạo hàm của cos x?', ['sin x','−cos x','−sin x','cos x'],2,'Chú ý hàm giảm gần π/2.','Công thức theo radian là −sin x.'),
    num('f(x) = x³. Tính f″(2).',12,'Lấy đạo hàm hai lần.','f′ = 3x², f″ = 6x, tại 2 được 12.'),
    num('f(x) = x² − 4x. Tiếp tuyến nằm ngang ở hoành độ nào?',2,'Đặt hệ số góc bằng 0.','2x − 4 = 0 cho x = 2.'),
    num('s(t) = 3t² − t (m). Vận tốc tại t = 2 giây bằng bao nhiêu m/s?',11,'Lấy đạo hàm vị trí theo thời gian.','s′(2) = 6 × 2 − 1 = 11.'),
    mc('Đạo hàm của u/v khi v ≠ 0?', ['u′/v′','(u′v − uv′)/v²','(u′v + uv′)/v²','(uv′ − u′v)/v²'],1,'Đạo hàm tử nhân mẫu đứng trước dấu trừ.','Quy tắc thương cho (u′v − uv′)/v².'),
  ]);
  review(6,103,'Ôn chuyên đề: phép biến hình','Ghi tâm, chiều và tỉ số trước khi tìm ảnh. Độ dài không thể âm.',[
    num('Tịnh tiến (2; 3) theo (4; −1). Hoành độ ảnh?',6,'Cộng thành phần ngang.','2 + 4 = 6.'),
    mc('Đối xứng qua Ox biến (2; 3) thành?', ['(−2; 3)','(2; −3)','(−2; −3)','(3; 2)'],1,'Khoảng cách theo chiều ngang giữ nguyên.','Tung độ đổi dấu, hoành độ giữ nguyên.'),
    num('Quay một điểm cách O 7 cm quanh O một góc 60°. Ảnh cách O bao nhiêu cm?',7,'Phép quay có giữ bán kính không?','Tất cả vị trí trên quỹ đạo cách O cùng 7 cm.'),
    num('Vị tự tỉ số −3 biến đoạn 4 cm thành đoạn dài mấy cm?',12,'Dùng độ lớn của tỉ số.','3 × 4 = 12.'),
    mc('Vị tự tâm O tỉ số âm biến điểm M khác O thành M′. M′ nằm ở đâu?', ['Trên tia OM','Tại O','Trên tia đối của OM','Luôn trùng M'],2,'Hai vectơ nối tâm tới điểm và ảnh có cùng hướng không?','Nhân vectơ với số âm đảo hướng.'),
    num('Đồng dạng tỉ số 3 nhân diện tích với hệ số nào?',9,'Diện tích có hai chiều.','3² = 9.'),
    num('Tam giác chu vi 18 cm qua phép đồng dạng tỉ số 1/3 có chu vi mấy cm?',6,'Chu vi là tổng độ dài.','18 : 3 = 6 cm.'),
    mc('Phép nào không phải phép dời hình?', ['Tịnh tiến','Quay','Đối xứng trục','Vị tự tỉ số 2'],3,'Kiểm tra khả năng giữ độ dài.','Vị tự tỉ số 2 làm độ dài gấp đôi.'),
  ]);
  review(7,104,'Ôn tập: quan hệ song song','Tìm mặt phẳng chứa đường và phân biệt nằm trong, cắt, song song.',[
    mc('Hai đường thẳng song song trong không gian thì thế nào?', ['Đồng phẳng','Không đồng phẳng','Có một điểm chung','Vuông góc'],0,'Xét định nghĩa hai đường song song.','Đó là hai đường đồng phẳng và không giao nhau.'),
    num('Hai mặt phẳng phân biệt có điểm chung. Có mấy giao tuyến?',1,'Giao của hai mặt phẳng phân biệt cắt nhau là gì?','Giao là một đường thẳng duy nhất.'),
    mc('Hai đường không cùng thuộc bất cứ mặt phẳng nào gọi là gì?', ['Song song','Trùng nhau','Chéo nhau','Cắt nhau'],2,'Hai đường cắt nhau luôn xác định được mặt phẳng.','Không đồng phẳng là dấu hiệu của hai đường chéo nhau.'),
    mc('Trong chóp S.ABC, giao tuyến của (SAB) và (SBC)?', ['SA','SB','SC','AC'],1,'Tìm hai đỉnh chung.','Cả hai mặt đều chứa S và B.'),
    mc('M, N là trung điểm SA, SB trong chóp S.ABC. MN song song đường nào?', ['SC','BC','AC','AB'],3,'Xét tam giác SAB.','MN là đường trung bình nên MN song song AB.'),
    num('Một hình hộp có bao nhiêu cặp mặt đối diện song song?',3,'Ghép mỗi mặt với mặt đối diện.','Sáu mặt ghép thành ba cặp.'),
    mc('Ảnh của hai đường song song không cùng phương chiếu có thể thế nào?', ['Song song hoặc trùng nhau','Luôn vuông góc','Luôn là hai điểm','Luôn chéo nhau'],0,'Có thể chiếu cả hai lên cùng một đường không?','Phương chung được bảo toàn nhưng hai ảnh có thể trùng nhau.'),
    fraction('M và N là trung điểm SA, SB. Tỉ số MN/AB trong tam giác SAB?', '1/2','So sánh hai tam giác đồng dạng.','SM/SA = 1/2 nên MN/AB = 1/2.'),
  ]);
  review(8,105,'Ôn tập: vectơ và vuông góc trong không gian','Đưa về một góc phẳng hoặc tam giác vuông; phân biệt chiều cao và cạnh xiên.',[
    num('Độ dài của vectơ (1; 2; 2)?',3,'Cộng ba bình phương rồi lấy căn.','√(1 + 4 + 4) = 3.'),
    mc('Hai vectơ khác 0 có tích vô hướng bằng 0 thì thế nào?', ['Cùng hướng','Vuông góc','Song song','Ngược hướng'],1,'Côsin của góc giữa chúng bằng bao nhiêu?','Tích độ dài khác 0, nên côsin bằng 0.'),
    num('Góc giữa hai đường thẳng song song bằng bao nhiêu độ?',0,'Hai đường có cùng phương.','Góc giữa hai phương trùng nhau bằng 0°.'),
    num('Tam giác SHA vuông tại H có SA = 10 và HA = 6. Tìm SH.',8,'SA là cạnh huyền.','SH = √(100 − 36) = 8.'),
    mc('Khoảng cách giữa hai đường chéo nhau là độ dài đoạn nào?', ['Đoạn nối hai điểm tùy ý','Đường chéo hình hộp','Đoạn vuông góc chung','Hình chiếu của một đường'],2,'Cần một đoạn nối ngắn nhất.','Đoạn vuông góc chung nối hai đường và vuông góc với cả hai.'),
    num('Hình lập phương cạnh 4 cm có thể tích bao nhiêu cm³?',64,'Xem như một lăng trụ đứng.','4² × 4 = 64.'),
    num('Khối chóp có đáy diện tích 18 và cao 4. Tính thể tích.',24,'Lấy một phần ba tích diện tích đáy và chiều cao.','18 × 4 : 3 = 24.'),
    mc('Chóp S.ABC có SA vuông góc đáy. Góc giữa SC và đáy là góc nào?', ['ASC','SAC','SBC','SCA'],3,'Xác định ảnh của SC trên đáy.','Hình chiếu là AC. Góc giữa SC và CA tại C là góc SCA.'),
  ]);
  return {practice, reviews};
})();
