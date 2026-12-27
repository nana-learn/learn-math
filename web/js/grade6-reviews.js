// The old review IDs don't all match the site's chapter numbers. Keep both
// the route and the saved score denominator, and label reviews separately.
const G6_REVIEWS = (() => {
  const num = (prompt,answer,hint,explain) => ({type:'num',prompt,answer,hint,explain});
  const mc = (prompt,choices,correct,hint,explain) => ({type:'mc',prompt,choices,correct,hint,explain});
  const frac = (prompt,answer,hint,explain) => ({type:'text',prompt:prompt+' Viết phân số tối giản.',answer,hint,explain});
  Object.assign(G6_PRACTICE, {
    44:[
      num('Tính 30 − (12 − 5).',23,'Làm trong ngoặc trước hoặc đổi dấu cả hai số hạng.','30 − 12 + 5 = 23. Trong ngoặc là 7, nên cũng được 30 − 7 = 23.'),
      mc('Bỏ ngoặc trong a − (b + c) được gì?', ['a − b + c','a − b − c','a + b − c','a + b + c'],1,'Dấu trừ áp dụng cho cả tổng.','Trừ tổng b + c nghĩa là bớt b rồi bớt tiếp c.'),
      num('Tính nhanh 68 − (18 + 7) + 7.',50,'Sau khi mở ngoặc có cặp số đối nhau nào?', '68 − 18 − 7 + 7 = 68 − 18 = 50.'),
      num('Tính (−9) − (−6 − 4).',1,'Đổi dấu hai số trong ngoặc thứ hai.', '−9 + 6 + 4 = 1. Kiểm tra: −9 − (−10) = 1.'),
    ],
    45:[
      num('Tính (−7) × 6.',-42,'Hai thừa số khác dấu.', '7 × 6 = 42, tích khác dấu là −42.'),
      num('Tính (−8) × (−5).',40,'Xét dấu trước, độ lớn sau.', 'Hai thừa số âm cho tích dương. 8 × 5 = 40.'),
      mc('Tích ba số nguyên âm có dấu gì?', ['Dương','Bằng 0','Âm','Tùy độ lớn'],2,'Ghép hai thừa số âm đầu tiên.', 'Tích hai số âm là số dương. Nhân thêm số âm thứ ba được số âm.'),
      num('Nhiệt độ giảm 2°C mỗi giờ trong 4 giờ. Viết mức thay đổi có dấu, đơn vị °C.',-8,'Giảm được biểu thị bằng số âm.', '4 × (−2) = −8, tức giảm 8°C.'),
    ],
    46:[
      num('Tính (−42) : 6.',-7,'Tìm số nhân với 6 được −42.', '6 × (−7) = −42.'),
      num('Tính (−56) : (−8).',7,'Hai số âm có thương mang dấu nào?', 'Thương dương và 8 × 7 = 56.'),
      num('Số 6 có bao nhiêu ước trong tập số nguyên?',8,'Tìm các ước dương rồi thêm số đối của từng ước.', 'Bốn ước dương là 1, 2, 3, 6 và còn có bốn ước âm.'),
      mc('Số nào không phải bội nguyên của −4?', ['−12','0','8','−6'],3,'Bội của −4 có thể âm, dương hoặc bằng 0.', '−12, 0, 8 lần lượt bằng −4 nhân với 3, 0, −2. Không có số nguyên nào nhân −4 được −6.'),
    ],
    47:[
      num('Hình thang có đáy 8 cm và 14 cm, cao 5 cm. Diện tích bao nhiêu cm²?',55,'Lấy trung bình hai đáy rồi nhân chiều cao.', '(8 + 14) × 5 : 2 = 55 cm².'),
      num('Hình thang cân có đáy 10 m và 4 m, mỗi cạnh bên 5 m. Chu vi bao nhiêu mét?',24,'Đi một vòng theo cả bốn cạnh.', '10 + 4 + 5 + 5 = 24 m.'),
      num('Hình thang diện tích 48 m², hai đáy 6 m và 10 m. Chiều cao bao nhiêu mét?',6,'Chia diện tích cho trung bình hai đáy.', 'Trung bình hai đáy là 8 m. Chiều cao 48 : 8 = 6 m.'),
      mc('Đoạn nào cho biết chiều cao của hình thang?', ['Một đường chéo bất kì','Đoạn vuông góc nối hai đường thẳng chứa hai đáy','Cạnh bên bất kì','Đáy ngắn'],1,'Chiều cao là khoảng cách giữa hai đường thẳng song song.', 'Cạnh bên xiên không đo được khoảng cách vuông góc giữa hai đáy.'),
    ],
    48:[
      num('Tính 3/5 của 40.',24,'Tìm 1/5 trước.', '40 : 5 = 8; 8 × 3 = 24.'),
      num('Biết 3/5 của một số bằng 24. Số đó là bao nhiêu?',40,'24 tương ứng với ba phần bằng nhau.', 'Mỗi phần là 8, năm phần là 40.'),
      num('An đã đọc 2/3 quyển sách, còn 18 trang. Sách có mấy trang?',54,'18 trang ứng với phần còn lại, không phải phần đã đọc.', 'Còn 1/3 quyển sách. Toàn bộ có 18 × 3 = 54 trang.'),
      num('Một thùng có 36 lít. Dùng 5/12 số nước, còn lại bao nhiêu lít?',21,'Tìm phần nước còn lại.', 'Còn 7/12 thùng. Lấy 36 : 12 × 7 = 21 lít.'),
    ],
    49:[
      num('Làm tròn 7,856 đến hàng phần trăm.',7.86,'Giữ hai chữ số sau dấu phẩy.', 'Chữ số thứ ba là 6 nên 7,85 tăng lên 7,86.'),
      num('Làm tròn −3,27 đến hàng phần mười.',-3.3,'Làm tròn độ lớn trước.', '3,27 gần 3,3 hơn 3,2. Đặt lại dấu âm, được −3,3.'),
      num('Làm tròn 19,95 đến hàng đơn vị.',20,'So sánh phần lẻ với 0,5.', '19,95 cách 20 chỉ 0,05 nên làm tròn thành 20.'),
      mc('Ước lượng hợp lí cho 19,8 × 5,1 là gì?', ['10','50','100','1 000'],2,'Chọn hai số nguyên gần hai thừa số.', '20 × 5 = 100. Tích thật là 100,98.'),
    ],
    50:[
      frac('Tỉ số của 25 cm và 1 m là bao nhiêu?', '1/4','Đổi cả hai độ dài về cm.', '1 m = 100 cm nên tỉ số là 25/100 = 1/4.'),
      num('Trên bản đồ tỉ lệ 1 : 1 000, đoạn 6 cm ứng với bao nhiêu mét?',60,'Tính độ dài thật bằng cm rồi đổi ra mét.', '6 × 1 000 = 6 000 cm = 60 m.'),
      num('Tỉ số của 2 giờ và 30 phút bằng bao nhiêu?',4,'Đổi giờ ra phút trước khi chia.', '120 : 30 = 4.'),
      frac('Lớp có 12 bạn nam, 18 bạn nữ. Tìm tỉ số số bạn nam so với số bạn nữ.', '2/3','Mẫu số là số bạn nữ, không phải sĩ số.', '12/18 = 2/3. Nếu so với cả lớp thì mẫu số mới là 30.'),
    ],
    51:[
      num('Qua hai điểm phân biệt A và B kẻ được mấy đường thẳng?',1,'Đặt cạnh thước qua cả hai điểm.', 'Chỉ có một vị trí của đường thẳng qua cả A và B.'),
      mc('A thuộc đường thẳng d được viết như thế nào?', ['A ∈ d','A ∉ d','d ∈ A','A = d'],0,'Tên điểm đặt ở bên trái kí hiệu thuộc.', 'A ∈ d đọc là A thuộc d.'),
      mc('Đường thẳng AB và BA với A khác B là hai đường thế nào?', ['Song song','Vuông góc','Trùng nhau','Cắt nhau tại A'],2,'Cả hai tên chỉ đường qua cùng cặp điểm.', 'Qua A, B có duy nhất một đường thẳng, đảo tên không đổi đường.'),
      mc('Qua một điểm A, nếu không thêm điều kiện, có thể vẽ bao nhiêu đường thẳng?', ['Không có','Một','Hai','Vô số'],3,'Giữ một đầu thước qua A rồi xoay.', 'Mỗi hướng khác nhau cho một đường khác qua A.'),
    ],
    52:[
      mc('A, B, C thẳng hàng theo thứ tự A, C, B. Điểm nào nằm giữa hai điểm kia?', ['A','C','B','Không có'],1,'Đọc lại thứ tự được cho sau chữ “thứ tự”.', 'Đi từ A đến B gặp C trước khi đến B.'),
      num('Hai đường thẳng phân biệt cắt nhau có mấy điểm chung?',1,'Nếu có thêm một điểm chung nữa thì sao?', 'Có hai điểm chung phân biệt thì chúng trùng nhau. Hai đường cắt nhau chỉ có một điểm chung.'),
      mc('Trong mặt phẳng, hai đường thẳng không có điểm chung thì thế nào?', ['Cắt nhau','Trùng nhau','Song song','Vuông góc'],2,'Xét cả đường thẳng chứ không chỉ đoạn trên giấy.', 'Hai đường trong mặt phẳng không có điểm chung là hai đường song song.'),
      num('Ba điểm A, B, C không thẳng hàng. Có mấy đường thẳng đi qua từng cặp điểm?',3,'Liệt kê các cặp, không đếm AB và BA hai lần.', 'AB, BC và CA là ba đường khác nhau.'),
    ],
    53:[
      mc('Gốc của tia AB là điểm nào?', ['B','Trung điểm AB','A','Điểm bất kì trên AB'],2,'Đọc tên điểm đứng đầu.', 'Tia AB bắt đầu ở A, đi qua B và kéo dài tiếp.'),
      mc('A, O, B thẳng hàng, O nằm giữa. Hai tia nào đối nhau?', ['OA và OB','AO và BO','AB và BA','AO và AB'],0,'Hai tia đối nhau phải có cùng gốc.', 'OA và OB cùng gốc O, hướng về hai phía ngược nhau.'),
      mc('A, B, C thẳng hàng theo thứ tự ấy. Hai tia AB và AC thế nào?', ['Đối nhau','Trùng nhau','Không chung điểm','Khác gốc'],1,'Từ A nhìn về B và về C có đổi hướng không?', 'Cùng gốc A, B và C cùng phía nên hai tia trùng nhau.'),
      num('Điểm O trên đường thẳng d chia d thành mấy tia đối nhau có gốc O?',2,'Xét cả hai phía của O.', 'Mỗi phía xác định một tia của cặp tia đối nhau.'),
    ],
    54:[
      num('M nằm giữa A và B, AM = 3 cm, MB = 8 cm. AB dài mấy cm?',11,'Cộng hai đoạn kề nhau.', 'AB = AM + MB = 3 + 8 = 11 cm.'),
      num('AB = 12 cm, M thuộc đoạn AB và AM = 5 cm. MB dài mấy cm?',7,'Lấy cả đoạn trừ phần đã biết.', 'MB = 12 − 5 = 7 cm.'),
      num('Hai đầu bút ở vạch 3 cm và 17 cm. Bút dài mấy cm?',14,'Đầu bút không ở vạch 0.', '17 − 3 = 14 cm.'),
      num('Đoạn thứ nhất dài 1 m, đoạn thứ hai dài 35 cm. Tổng hai độ dài bằng mấy cm?',135,'Đổi về cùng đơn vị.', '100 cm + 35 cm = 135 cm.'),
    ],
    55:[
      num('M là trung điểm đoạn AB dài 14 cm. AM dài mấy cm?',7,'Hai nửa của đoạn bằng nhau.', '14 : 2 = 7 cm.'),
      num('I là trung điểm MN và IN dài 4,5 cm. MN dài mấy cm?',9,'IN là một nửa hay cả đoạn?', 'MN = 2 × 4,5 = 9 cm.'),
      mc('Chỉ biết MA = MB và A khác B. M có chắc là trung điểm AB không?', ['Có, chỉ cần bằng nhau','Có, nếu MA lớn hơn 1','Không, M có thể ở ngoài đường thẳng AB','Không, vì MA phải khác MB'],2,'Thử nghĩ về đỉnh của tam giác cân.', 'Đỉnh tam giác cân cách đều hai đầu đáy mà không nằm trên đáy.'),
      num('A và B ở vạch 2 cm và 10 cm trên thước. Trung điểm nằm ở vạch bao nhiêu cm?',6,'Tính nửa độ dài rồi cộng vào vị trí A.', 'AB dài 8 cm, đi từ A thêm 4 cm đến vạch 6 cm.'),
    ],
    56:[
      mc('Góc ABC có đỉnh nào?', ['A','B','C','Không đủ dữ kiện'],1,'Đỉnh được viết ở giữa.', 'Hai tia BA, BC có chung gốc B.'),
      mc('Góc 89° thuộc loại nào?', ['Vuông','Tù','Bẹt','Nhọn'],3,'So sánh với 90°.', '0° < 89° < 90° nên đây là góc nhọn.'),
      num('Hai tia đối nhau tạo thành góc bao nhiêu độ?',180,'Đây là nửa vòng quay.', 'Góc bẹt bằng 180°.'),
      mc('Góc nào là góc tù?', ['115°','90°','75°','180°'],0,'Tìm số nằm hẳn giữa 90 và 180.', '115° lớn hơn góc vuông và nhỏ hơn góc bẹt.'),
    ],
    57:[
      mc('Khi đo góc xOy, phải đặt tâm thước ở đâu?', ['Ở x','Ở một điểm bất kì trên Oy','Ở O','Ở vạch 90°'],2,'Xác định điểm chung của hai tia.', 'O là đỉnh góc nên phải trùng tâm thước.'),
      num('Vạch có hai số 40 và 140. Biết góc nhọn, số đo là bao nhiêu độ?',40,'Loại số lớn hơn 90.', 'Góc nhọn nhỏ hơn 90° nên chọn 40°.'),
      num('Vạch có hai số 65 và 115. Biết góc tù, số đo là bao nhiêu độ?',115,'Kiểm tra góc so với góc vuông.', '115° lớn hơn 90° và nhỏ hơn 180°.'),
      mc('Khi cạnh đầu trùng vạch 0 bên phải, ta đọc theo dãy nào?', ['Bắt đầu từ 0 bên trái','Bắt đầu từ 0 bên phải','Luôn đọc số bé hơn','Luôn đọc số lớn hơn'],1,'Vạch xuất phát phải ứng với 0°.', 'Chọn dãy có số 0 trùng với cạnh đầu, ở đây là bên phải.'),
    ],
    58:[
      frac('Tung đồng xu 20 lần, thấy 12 lần ngửa. Xác suất thực nghiệm mặt ngửa?', '3/5','Mẫu số là số lần đã tung.', '12/20 = 3/5.'),
      num('Tung đồng xu 25 lần có 9 lần sấp. Có bao nhiêu lần ngửa?',16,'Mỗi lần chỉ có một trong hai kết quả.', '25 − 9 = 16 lần ngửa.'),
      frac('Hai lượt có 4 lần ngửa trong 10 lần tung và 5 lần ngửa trong 20 lần tung. Xác suất thực nghiệm gộp?', '3/10','Cộng số lần ngửa và số lần thử riêng.', '9 lần ngửa trong 30 lần tung, được 9/30 = 3/10.'),
      mc('Đã có 6 lần ngửa trong 10 lần tung đồng xu cân đối. Kết luận nào đúng?', ['Lần sau chắc chắn sấp','Lần sau chắc chắn ngửa','Tỉ lệ ngửa đã quan sát là 6/10','Cứ 10 lần luôn có 6 lần ngửa'],2,'Phân biệt kết quả đã có với dự đoán tương lai.', '6/10 mô tả 10 lần vừa quan sát. Không quyết định mặt xuất hiện lần tới.'),
    ],
  });

  const reviews=[];
  function review(oldNumber,chapter,title,focus,exercises) {
    const extra=oldNumber===7;
    reviews.push({id:`g6-ch${oldNumber}-quiz`,num:100+oldNumber,chapter,title,exercises,
      activityLabel:extra?'Ôn kiến thức cũ':'Ôn tập',summary:`8 câu · ${focus}`,
      body:`<div class="idea"><p><strong>Trước khi làm:</strong> ${focus}</p></div>
        <p>Thử giải trên giấy trước. Mở gợi ý riêng cho câu còn vướng. Nếu nộp khi chưa làm đủ, trang không ghi đè điểm đã lưu.</p>`,
    });
  }
  review(1,1,'Ôn tập: số tự nhiên','Đọc kĩ đầu mút, phân biệt chữ số với giá trị của nó và giữ đúng thứ tự phép tính.',[
    mc('Tập ℕ* gồm các số nào?', ['Mọi số nguyên','Các số tự nhiên khác 0','Chỉ số lẻ','Chỉ số chẵn'],1,'Dấu sao loại một phần tử khỏi ℕ.', 'ℕ* = {1; 2; 3; …}.'),
    num('Tập {2; 3; 3; 5} có mấy phần tử?',3,'Số lặp lại có được đếm hai lần không?', 'Các phần tử khác nhau là 2, 3, 5.'),
    num('Chữ số 7 trong 37 052 có giá trị bằng bao nhiêu?',7000,'Đếm hàng từ phải sang.', '7 ở hàng nghìn nên có giá trị 7 000.'),
    num('Số liền sau 9 999?',10000,'Cộng một đơn vị.', '9 999 + 1 = 10 000.'),
    mc('So sánh 4 052 với 4 025.', ['Nhỏ hơn','Bằng nhau','Lớn hơn','Không so được'],2,'Tìm hàng đầu tiên khác nhau từ trái sang.', 'Cùng 4 nghìn, 0 trăm, nhưng 5 chục lớn hơn 2 chục.'),
    num('Tính 2³ + 3².',17,'Tính riêng hai lũy thừa.', '8 + 9 = 17.'),
    num('Tính 36 : 6 × 2.',12,'Nhân và chia cùng cấp.', 'Từ trái sang phải: 36 : 6 = 6, rồi 6 × 2 = 12.'),
    num('Tính 30 − 2 × (3 + 4).',16,'Ngoặc trước, rồi nhân, rồi trừ.', '30 − 2 × 7 = 16.'),
  ]);
  review(2,2,'Ôn tập: tính chia hết','Tách số thành thừa số nguyên tố. Ước chung dùng để chia đều, bội chung dùng khi nhiều nhịp trùng nhau.',[
    mc('Số nào chia hết cho 9?', ['124','151','305','234'],3,'Tính tổng chữ số.', '2 + 3 + 4 = 9; các số khác không có tổng chữ số chia hết cho 9.'),
    num('ƯCLN(18, 30) bằng bao nhiêu?',6,'Tìm các ước chung của hai số.', 'Các ước chung là 1, 2, 3, 6. Lớn nhất là 6.'),
    num('BCNN(8, 12) bằng bao nhiêu?',24,'Dò bội dương của 12 cho tới khi gặp bội của 8.', '12 không chia hết cho 8, còn 24 = 3 × 8.'),
    mc('Số nào là số nguyên tố?', ['1','13','15','21'],1,'Loại 1 và các số tách được thành tích hai số lớn hơn 1.', '13 chỉ có hai ước 1 và 13.'),
    mc('Đâu là phân tích 12 ra thừa số nguyên tố?', ['4 × 3','2 × 6','2² × 3','1 × 12'],2,'Mọi thừa số trong tích đều phải nguyên tố.', '4 và 6 còn tách được, 1 không phải số nguyên tố. 12 = 2 × 2 × 3.'),
    num('Chữ số cuối của một số chia hết cho cả 2 và 5 là gì?',0,'Chữ số đó vừa chẵn vừa là 0 hoặc 5.', 'Chỉ 0 thỏa cả hai.'),
    num('Chia đều 20 bút và 30 vở thành nhiều phần quà giống nhau nhất. Có mấy phần?',10,'Số phần phải chia hết được cả hai số lượng.', 'ƯCLN(20, 30) = 10. Mỗi phần có 2 bút và 3 vở.'),
    num('Hai chuông vừa reo cùng lúc, cứ 4 phút và 6 phút lại reo. Sau ít nhất mấy phút cùng reo?',12,'Tìm bội chung dương nhỏ nhất.', '12 = 4 × 3 = 6 × 2 là lần đầu sau lúc xuất phát.'),
  ]);
  review(3,2,'Ôn tập: phép chia và ước, bội','Phân biệt thương và số dư. Đọc b ∣ a là a chia hết cho b.',[
    num('Tính 24 : 6.',4,'Tìm số nhân với 6 được 24.', '6 × 4 = 24.'),
    num('Chia 41 cho 6, số dư là bao nhiêu?',5,'Tìm bội lớn nhất của 6 không vượt 41.', '41 = 6 × 6 + 5. Số dư nhỏ hơn 6.'),
    mc('Khi chia cho 5, số nào không thể là số dư?', ['0','3','5','4'],2,'Số dư phải nhỏ hơn số chia.', 'Số dư chỉ có thể là 0, 1, 2, 3, 4.'),
    mc('Kí hiệu 7 ∣ 35 nghĩa là gì?', ['7 là ước của 35','7 là bội của 35','35 là ước của 7','7 chia hết cho 35'],0,'Số nào có thể viết thành 7 nhân một số tự nhiên?', '35 = 7 × 5. Vì vậy 7 là ước của 35.'),
    num('Có bao nhiêu ước tự nhiên của 16?',5,'Liệt kê các cặp có tích 16.', 'Có 1, 2, 4, 8, 16. Không đếm 4 hai lần.'),
    num('Bội dương nhỏ nhất của 9 lớn hơn 30?',36,'So sánh hai bội liên tiếp ở gần 30.', '27 < 30 < 36. Bội đầu vượt 30 là 36.'),
    num('Tính 0 : 17.',0,'Kiểm tra số chia có bằng 0 hay không.', '17 khác 0 và 0 = 17 × 0.'),
    mc('Tổng nào không chia hết cho 6?', ['18 + 24','18 + 25','12 + 36','30 + 42'],1,'Nếu chỉ một số hạng không chia hết cho 6 thì sao?', '18 + 25 = 43, chia 6 dư 1.'),
  ]);
  review(4,8,'Ôn tập: điểm, đường thẳng và đoạn thẳng','Vẽ và ghi tên các điểm theo đúng thứ tự. Kiểm tra điều kiện nằm giữa trước khi cộng độ dài.',[
    num('Qua hai điểm A và B phân biệt có mấy đường thẳng?',1,'Không đếm AB và BA thành hai đường.', 'Đó là hai tên của cùng một đường thẳng.'),
    mc('Điểm nào nằm giữa khi các điểm thẳng hàng theo thứ tự B, A, C?', ['B','C','A','Không có'],2,'Đọc thứ tự chứ không theo bảng chữ cái.', 'Từ B đến C qua A nên A nằm giữa.'),
    mc('Kí hiệu nào chỉ M không nằm trên đường d?', ['M ∈ d','M ∉ d','M = d','d ∈ M'],1,'Đặt tên điểm trước.', 'M ∉ d nghĩa là M không thuộc d.'),
    num('AM = 4 cm, MB = 3 cm, M nằm giữa A và B. AB dài bao nhiêu cm?',7,'Cộng hai phần.', '4 + 3 = 7 cm.'),
    num('M là trung điểm đoạn dài 18 cm. Mỗi nửa dài bao nhiêu cm?',9,'Chia đều cho hai.', '18 : 2 = 9 cm.'),
    mc('Hai tia đối nhau phải có đặc điểm nào?', ['Khác gốc','Trùng nhau','Vuông góc','Cùng gốc và hợp thành đường thẳng'],3,'Xét cả gốc lẫn hướng.', 'Cùng gốc là cần nhưng chưa đủ. Hai hướng phải ngược nhau trên cùng một đường.'),
    num('Hai đường thẳng song song trong mặt phẳng có mấy điểm chung?',0,'Hình dung kéo dài đường mãi về hai phía.', 'Hai đường song song không cắt nhau.'),
    num('Hai mút đoạn thẳng ở vạch 4 cm và 16 cm. Độ dài đoạn tính theo cm?',12,'Vạch đầu không phải 0.', '16 − 4 = 12 cm.'),
  ]);
  review(5,6,'Ôn tập: phân số','Xét dấu của mẫu trước khi so sánh. Dùng dạng tối giản khi đề yêu cầu.',[
    num('Tính 3/4 + 1/4.',1,'Cùng mẫu nên cộng tử.', '4/4 = 1.'),
    frac('Rút gọn 18/24.', '3/4','Tìm ước chung lớn nhất.', 'Chia cả hai cho 6 được 3/4.'),
    mc('Phân số nào bằng −2/3?', ['4/6','2/−3','−2/−3','−3/2'],1,'Dấu âm nằm ở tử hoặc mẫu đều làm phân số âm.', 'Nhân cả tử và mẫu của −2/3 với −1 được 2/(−3).'),
    frac('Tính 1/2 + 1/3.', '5/6','Chọn mẫu chung 6.', '3/6 + 2/6 = 5/6.'),
    frac('Tính 3/4 − 1/3.', '5/12','Đổi sang các phần mười hai.', '9/12 − 4/12 = 5/12.'),
    frac('Tính 2/3 × 9/10.', '3/5','Rút gọn thừa số chung trước khi nhân.', '18/30 = 3/5.'),
    mc('Nghịch đảo của 3/5 là số nào?', ['−3/5','−5/3','5/3','2/5'],2,'Tích của hai số nghịch đảo bằng 1.', '(3/5) × (5/3) = 1.'),
    num('3/8 của 32 bằng bao nhiêu?',12,'Tìm một phần tám trước.', '32 : 8 × 3 = 12.'),
  ]);
  review(6,8,'Ôn tập: góc và số đo góc','Đặt tâm thước ở đỉnh, xác định mốc 0 và so độ mở với một góc vuông.',[
    num('Góc vuông có số đo bao nhiêu độ?',90,'Một vòng có bốn góc vuông.', '360° : 4 = 90°.'),
    mc('Góc 30° thuộc loại nào?', ['Tù','Vuông','Bẹt','Nhọn'],3,'So với góc vuông.', '30° lớn hơn 0° và nhỏ hơn 90°.'),
    mc('Góc nào là góc tù?', ['125°','45°','90°','180°'],0,'Cần lớn hơn góc vuông và nhỏ hơn góc bẹt.', 'Chỉ 125° nằm giữa 90° và 180°.'),
    num('Góc bẹt bằng mấy độ?',180,'Góc này tạo bởi hai tia đối nhau.', 'Hai góc vuông ghép thành góc bẹt: 2 × 90°.'),
    mc('Góc MNP có đỉnh ở đâu?', ['M','P','N','Không xác định'],2,'Tên đỉnh nằm giữa.', 'Hai cạnh là tia NM và NP.'),
    num('Vạch 55°/125° của thước ứng với một góc nhọn đang đo. Đọc mấy độ?',55,'Chọn giá trị dưới 90.', '125° là góc tù nên loại.'),
    num('Lúc 3 giờ đúng, góc nhỏ giữa hai kim bằng mấy độ?',90,'Mỗi khoảng giữa hai số liên tiếp bằng 30°.', 'Ba khoảng cho 90°.'),
    num('Lúc 5 giờ đúng, góc nhỏ giữa hai kim bằng mấy độ?',150,'Đếm số khoảng từ số 12 tới số 5.', '5 × 30° = 150°.'),
  ]);
  review(7,8,'Ôn kiến thức cũ: thể tích hình hộp','Đổi về cùng đơn vị. Hình hộp chữ nhật có thể tích bằng dài × rộng × cao, lập phương cạnh a có thể tích a³.',[
    num('Hộp chữ nhật 2 cm × 3 cm × 4 cm có thể tích mấy cm³?',24,'Tìm số khối đơn vị trong một lớp, rồi nhân số lớp.', '2 × 3 × 4 = 24 cm³.'),
    mc('Đơn vị nào đo thể tích?', ['cm','cm²','cm³','kg'],2,'Thể tích tính theo ba chiều.', 'cm³ là xentimét khối.'),
    num('Lập phương cạnh 5 cm có thể tích bao nhiêu cm³?',125,'Nhân ba thừa số bằng nhau.', '5 × 5 × 5 = 125.'),
    num('Lập phương thể tích 64 cm³ có cạnh dài mấy cm?',4,'Tìm một số nhân với chính nó ba thừa số được 64.', '4 × 4 × 4 = 64.'),
    num('Hộp thể tích 120 cm³, đáy có diện tích 24 cm². Cao bao nhiêu cm?',5,'Chia thể tích cho diện tích đáy.', '120 : 24 = 5 cm.'),
    mc('Một lít bằng bao nhiêu xentimét khối?', ['10','100','10 000','1 000'],3,'Một lít là một đềximét khối.', '1 dm³ = 10 × 10 × 10 cm³ = 1 000 cm³.'),
    num('Tăng gấp đôi cạnh lập phương, thể tích gấp mấy lần?',8,'Cả ba chiều đều gấp đôi.', '2 × 2 × 2 = 8.'),
    num('Một bể dài 2 m, rộng 1 m, nước cao 0,5 m. Thể tích nước bằng bao nhiêu m³?',1,'Dùng chiều cao của nước.', '2 × 1 × 0,5 = 1 m³.'),
  ]);
  review(8,4,'Ôn tập: chu vi và diện tích','Chọn đúng loại đơn vị: độ dài cho đường bao, diện tích cho phần mặt được phủ.',[
    num('Hình chữ nhật dài 12 cm, rộng 5 cm. Diện tích bao nhiêu cm²?',60,'Đếm năm hàng, mỗi hàng 12 ô.', '12 × 5 = 60.'),
    num('Hình vuông cạnh 7 cm có chu vi mấy cm?',28,'Cộng bốn cạnh bằng nhau.', '4 × 7 = 28.'),
    mc('Để tính diện tích hình bình hành, nhân đáy với đại lượng nào?', ['Cạnh xiên','Chiều cao tương ứng','Đường chéo','Chu vi'],1,'Cần khoảng cách vuông góc giữa hai đáy.', 'Cắt ghép thành hình chữ nhật có cùng đáy và chiều cao.'),
    num('Hình thoi có hai đường chéo dài 8 cm và 10 cm. Diện tích bao nhiêu cm²?',40,'Lấy nửa tích hai đường chéo.', '8 × 10 : 2 = 40.'),
    num('Tam giác đều có chu vi 27 cm. Mỗi cạnh dài bao nhiêu cm?',9,'Chia đều thành ba cạnh.', '27 : 3 = 9.'),
    num('Lục giác đều cạnh 4 cm có chu vi mấy cm?',24,'Chỉ đếm sáu cạnh ngoài.', '6 × 4 = 24.'),
    mc('Diện tích 1 m² bằng bao nhiêu cm²?', ['100','1 000','10 000','10'],2,'Mỗi chiều của ô vuông 1 m bằng 100 cm.', '100 × 100 = 10 000 cm².'),
    num('Bồn hoa hình thang có hai đáy 6 m và 10 m, cao 4 m. Diện tích mấy m²?',32,'Lấy trung bình cộng hai đáy rồi nhân chiều cao.', '(6 + 10) : 2 × 4 = 32.'),
  ]);
  return reviews;
})();
