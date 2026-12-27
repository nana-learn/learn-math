// Chapter V. Examples use invented classroom data, never individual records.
const G8_DATA = (() => {
  const {num,mc}=G8;
  const unit=G8.chapter(5);
  return [
    unit(14,'Đọc dữ liệu: tên, đơn vị và tổng',
      'Trước khi tính, hãy nói rõ mỗi số đang đếm gì. Một hình trên biểu đồ tranh có thể đại diện cho nhiều đối tượng.',
      `<p><strong>Ba câu hỏi khi đọc biểu đồ:</strong> Ai hay vật gì được quan sát? Một đơn vị trên trục hoặc một kí hiệu có giá trị bao nhiêu? Các nhóm có chồng lên nhau không?</p>
       <p>Chỉ cộng các nhóm để được tổng khi mỗi đối tượng được tính đúng một lần và không bị bỏ sót. Nếu một bạn được chọn nhiều môn yêu thích, tổng số lượt chọn có thể lớn hơn số bạn. Nếu mỗi bạn chọn đúng một môn thì hai tổng phải bằng nhau.</p>`,
      'Ba tổ thu gom giấy. Trên biểu đồ tranh bên trên, mỗi hình tròn là 2 kg giấy. Ba tổ thu được tổng cộng bao nhiêu kilôgam? Một bạn ghi 12 kg, em kiểm tra thế nào?',
      'Đếm số biểu tượng từng hàng rồi đọc lại chú giải. Phân biệt số hình với khối lượng.',
      ['Tổ 1 có 4 hình, tổ 2 có 5 hình, tổ 3 có 3 hình.','Có tất cả 4 + 5 + 3 = 12 hình. Mỗi hình ứng với 2 kg nên khối lượng là 12 × 2 = 24 kg.','Bạn đã ghi số hình thay cho số kilôgam.'],
      'Đổi ra khối lượng từng tổ trước: 8 + 10 + 6 = 24 kg. Hai cách phải khớp.',
      [['Nếu mỗi hình biểu thị 4 kg, cần bao nhiêu hình để biểu diễn 24 kg?', '24 : 4 = 6 hình. Đổi chú giải thì phải vẽ lại số hình.'],['Một lớp có 35 bạn. Có 20 bạn chọn bơi và 18 bạn chọn cờ. Kết quả có chắc chắn sai không?', 'Chưa chắc. Nếu được chọn cả hai thì ít nhất 3 bạn đã chọn cả bơi và cờ. Nếu chỉ chọn đúng một, tổng 38 là sai.']],[
        num('Chú giải: mỗi hình lá ứng với 5 cây. Hàng có 7 hình lá biểu diễn bao nhiêu cây?',35,'Đọc số cây ứng với một biểu tượng trước.', '7 × 5 = 35 cây.'),
        num('Mỗi hình xe ứng với 4 chiếc. Cần vẽ mấy hình cho 28 chiếc?',7,'Chia số xe cho số xe mỗi hình biểu thị.', '28 : 4 = 7 hình.'),
        mc('Có 30 bạn, mỗi bạn chọn đúng một trong ba màu. Bảng nào có thể đúng?', ['12, 12, 9','9, 8, 10','12, 10, 8','18, 15, 2'],2,'Cộng số bạn của ba nhóm.', 'Chỉ 12 + 10 + 8 = 30. Các bảng kia cho 33, 27 và 35 lượt.'),
        num('Trong 40 phiếu hợp lệ, mỗi phiếu chọn đúng một mục. Có 13 phiếu chọn A và 11 phiếu chọn B, còn lại chọn C. Có bao nhiêu phiếu chọn C?',16,'Trừ hai nhóm đã biết khỏi tổng.', '40 − 13 − 11 = 16 phiếu.'),
        mc('Một bạn được đăng kí tối đa hai câu lạc bộ. 25 bạn nộp 31 lượt đăng kí. Nhận xét nào đúng?', ['Có thể xảy ra','Chắc chắn sai','Phải có 31 bạn','Có đúng 31 câu lạc bộ'],0,'Có được tính một bạn hai lần ở hai nhóm khác nhau không?', 'Có thể có 6 bạn đăng kí hai câu lạc bộ và 19 bạn đăng kí một: 12 + 19 = 31.'),
        mc('Trục ngang ghi điểm, chiều cao cột cho biết số bạn đạt điểm đó. Cột cao nhất chỉ điều gì?', ['Điểm cao nhất','Điểm trung bình','Điểm thấp nhất','Điểm có nhiều bạn đạt nhất'],3,'Phân biệt vị trí cột với độ cao của nó.', 'Độ cao biểu thị số bạn. Có thể rất nhiều bạn đạt 7 nhưng chỉ một bạn đạt 10.'),
      ]),
    unit(18,'Thu thập, phân loại và kiểm tra dữ liệu',
      'Hỏi đúng đối tượng quan trọng không kém hỏi đủ người. Hãy xem nhóm được hỏi có phản ánh nhóm cần tìm hiểu không.',
      `<p>Phỏng vấn, quan sát hay tự đo là thu thập <strong>trực tiếp</strong>. Đọc số liệu từ sổ thống kê, báo cáo hay một bảng có sẵn là thu thập <strong>gián tiếp</strong>. Ghi lại nguồn, thời gian và đơn vị để so sánh đúng.</p>
       <p>Tên môn thể thao là dữ liệu phân loại. Mức độ hài lòng có thể sắp thứ tự. Số anh chị em là số liệu rời rạc do đếm. Chiều cao là số liệu liên tục do đo, kể cả khi ghi tròn đến xentimét. Một mã số học sinh chỉ là nhãn, không dùng để tính trung bình.</p>`,
      'Khối 8 có ba lớp 8A, 8B, 8C lần lượt có 40, 30, 30 bạn. Muốn hỏi 20 bạn về giờ mở thư viện, có nên chỉ hỏi 20 bạn đang ở thư viện? Hãy đề xuất một cách chọn khác.',
      'Những ai không thể có mặt ở thư viện vào giờ hiện tại? Thử chia 20 suất theo sĩ số từng lớp.',
      ['Chỉ hỏi bạn đang ở thư viện dễ bỏ sót chính các bạn không đến được vào giờ này.','Toàn khối có 100 bạn. Lấy 20 trên 100, tức một phần năm mỗi lớp: 8A chọn 8, 8B và 8C mỗi lớp chọn 6.','Trong từng lớp, bốc thăm từ danh sách đầy đủ, không lấy trùng. Hỏi cùng một câu với các lựa chọn giống nhau.'],
      '8 + 6 + 6 = 20. Cách chọn giảm thiên lệch, không bảo đảm kết quả của mẫu giống hệt cả khối.',
      [['Một bạn ghi thời gian đi học là −8 phút. Nên làm gì?', 'Thời lượng không thể âm. Kiểm tra phiếu gốc hoặc hỏi lại, không tự đổi thành 8.'],['Đếm được 12 xe trong 10 phút rồi đọc số xe ngày hôm trước trong báo cáo. Hai nguồn thuộc loại nào?', 'Tự đếm là trực tiếp. Lấy số từ báo cáo là gián tiếp. So sánh cần cùng khoảng thời gian quan sát.']],[
        mc('Đâu là dữ liệu phân loại dù cách ghi có chữ số?', ['Số trang đã đọc','Mã tuyến xe buýt','Thời gian chờ xe','Chiều dài quãng đường'],1,'Có ý nghĩa gì nếu lấy trung bình các giá trị này?', 'Mã tuyến dùng để gọi tên. Tuyến 20 không dài gấp đôi tuyến 10.'),
        mc('Đại lượng nào là số liệu rời rạc?', ['Khối lượng cặp','Nhiệt độ','Số bạn đi bộ','Thời gian đi học'],2,'Tìm đại lượng phải đếm theo từng người hoặc vật.', 'Số bạn đi bộ là số nguyên không âm; ba đại lượng kia được đo trên một thang liên tục.'),
        mc('Ghi chiều cao đến xentimét gần nhất. Chiều cao vốn là loại dữ liệu nào?', ['Liên tục','Nhãn không có thứ tự','Chỉ nhận số nguyên','Không phải số liệu'],0,'Làm tròn có làm thay đổi đại lượng gốc không?', 'Giá trị thật có thể nằm giữa hai xentimét. Số được ghi là kết quả làm tròn.'),
        num('Ba lớp có 30, 40 và 50 học sinh. Chọn 24 bạn theo tỉ lệ sĩ số. Chọn mấy bạn từ lớp 50 người?',10,'Tìm tỉ lệ mẫu so với tổng số học sinh.', '24/120 = 1/5 nên chọn 50 : 5 = 10 bạn.'),
        mc('Cách nào thu thập dữ liệu gián tiếp?', ['Đo chiều cao một cây','Điều tra bằng phiếu','Đếm xe ở cổng','Tra lượng mưa trong báo cáo khí tượng'],3,'Tìm dữ liệu đã có người khác thu thập.', 'Báo cáo là nguồn có sẵn, không phải phép đo do em thực hiện.'),
        mc('Một bảng ghi số ngày nghỉ của từng bạn trong tháng có 20 ngày học. Giá trị nào phải kiểm tra lại?', ['0','21','12','20'],1,'Dùng giới hạn số ngày học trong tháng.', 'Không thể nghỉ 21 ngày học trong một tháng chỉ có 20 ngày học.'),
      ]),
    unit(19,'Chuyển bảng số liệu thành biểu đồ',
      'Cùng một bảng số liệu có thể vẽ nhiều kiểu biểu đồ. Chọn kiểu giúp người đọc trả lời câu hỏi dễ nhất.',
      `<p>Dùng <strong>cột</strong> để so sánh số lượng; <strong>cột kép</strong> khi so hai nhóm ở từng mốc; <strong>đoạn thẳng</strong> để theo dõi diễn biến theo thời gian. Biểu đồ quạt tròn biểu diễn các phần không chồng nhau của cùng một tổng thể.</p>
       <table><caption>Số sách hai lớp mượn theo tuần (cuốn)</caption>
         <thead><tr><th scope="col">Tuần</th><th scope="col">8A</th><th scope="col">8B</th></tr></thead>
         <tbody><tr><th scope="row">1</th><td>12</td><td>8</td></tr><tr><th scope="row">2</th><td>16</td><td>20</td></tr><tr><th scope="row">3</th><td>20</td><td>12</td></tr></tbody></table>
       <p>Hãy tự vẽ trước: đặt các tuần trên trục ngang, ghi đơn vị ở trục đứng, bắt đầu cột từ 0 và dùng cùng thang đo cho cả hai lớp.</p>`,
      'Tuần nào chênh lệch lớn nhất? Trong cả ba tuần lớp nào mượn nhiều sách hơn và nhiều hơn bao nhiêu cuốn?',
      'So sánh từng cặp cột trước. Khi tính tổng, đổi sang đọc các cột của cùng một lớp.',
      ['Độ chênh theo từng tuần lần lượt là 4, 4 và 8 cuốn. Tuần 3 có chênh lệch lớn nhất.','8A mượn 12 + 16 + 20 = 48 cuốn; 8B mượn 8 + 20 + 12 = 40 cuốn.','8A mượn nhiều hơn 48 − 40 = 8 cuốn, dù tuần 2 mượn ít hơn 8B.'],
      'Cộng theo tuần: 20 + 36 + 32 = 88 cuốn, đúng bằng 48 + 40. Không thể suy ra có 88 bạn mượn sách.',
      [['Muốn biểu diễn riêng cơ cấu số sách của hai lớp ở tuần 1 bằng hình quạt, mỗi lớp chiếm bao nhiêu phần trăm?', 'Tổng 20 cuốn. 8A chiếm 12/20 = 60%, 8B chiếm 40%.'],['Ba nhóm được ghi đúng 30%, 45%, 35%. Có thể là ba phần không trùng nhau của cùng một hình tròn không?', 'Không. Tổng là 110%, lớn hơn 100%. Cần kiểm tra cách chia nhóm và mẫu số.']],[
        mc('Nên dùng biểu đồ nào để theo dõi nhiệt độ ngoài trời lúc 7, 9, 11, 13 và 15 giờ?', ['Quạt tròn','Đoạn thẳng','Một hình tròn duy nhất','Sơ đồ cây'],1,'Các thời điểm có thứ tự và ta cần thấy xu hướng.', 'Đoạn thẳng nối các mốc theo thời gian giúp thấy các khoảng tăng giảm.'),
        num('Theo bảng số sách, tuần 2 hai lớp mượn tổng cộng bao nhiêu cuốn?',36,'Đọc cả hai ô trên cùng một hàng.', '16 + 20 = 36 cuốn.'),
        num('Số sách lớp 8A mượn ở tuần 3 tăng bao nhiêu cuốn so với tuần 1?',8,'So hai cột của cùng lớp, lấy số sau trừ số trước.', '20 − 12 = 8 cuốn.'),
        mc('Khi dùng cột kép, thao tác nào dễ gây hiểu nhầm?', ['Chú giải rõ hai lớp','Cột cùng độ rộng','Dùng hai thang đo khác nhau nhưng không ghi rõ','Ghi đơn vị trên trục đứng'],2,'Độ cao bằng nhau cần biểu diễn cùng một số lượng.', 'Hai thang đo khác nhau làm độ cao các cột không thể so sánh trực tiếp.'),
        num('Hình quạt có ba phần. Hai phần là 30% và 45%. Phần còn lại chiếm bao nhiêu phần trăm?',25,'Ba phần ghép trọn một hình tròn.', '100 − 30 − 45 = 25%.'),
        num('Một phần quạt tròn chiếm 25% tổng số 80 người. Góc ở tâm của phần quạt đó bằng bao nhiêu độ?',90,'Nhân tỉ lệ với số độ của cả vòng tròn, không nhân với số người.', '25% × 360° = 90°. Con số 20 là số người, không phải số độ.'),
      ]),
    unit(20,'Phân tích số liệu và nhận ra biểu đồ dễ gây nhầm',
      'Một cột trông cao gấp ba cột khác có luôn nghĩa là số liệu gấp ba? Hãy kiểm tra mốc bắt đầu của trục đứng.',
      `<p>Khi so sánh bằng chiều cao cột, nên bắt đầu từ 0. Nếu cắt bớt trục, chiều cao nhìn thấy chỉ biểu diễn phần vượt quá mốc bị cắt. Thử thay đổi mốc trong hình, còn số liệu giữ nguyên.</p>
       <p><strong>Mức tăng</strong> bằng số sau trừ số trước. Để tính tỉ lệ tăng, chia mức tăng cho <em>số ban đầu</em> nếu số này dương. Khi tính phần trăm của một nhóm trong tổng thể, mẫu số lại là <em>tổng số quan sát</em>.</p>`,
      'Tuần trước thư viện có 48 lượt mượn, tuần sau có 52 lượt. Bạn An cắt trục ở 46 rồi kết luận số lượt mượn gấp ba. Hãy giải thích và tính tỉ lệ tăng, làm tròn đến hàng phần mười của phần trăm.',
      'So sánh 52 − 46 với 48 − 46. Sau đó quay về hai giá trị thật và chọn đúng mẫu số.',
      ['Trên hình bị cắt, hai chiều cao tương ứng 2 và 6 đơn vị. 6 : 2 = 3 chỉ là tỉ số giữa hai phần nhìn thấy.','Số lượt mượn tăng 52 − 48 = 4. So với tuần trước, tỉ lệ tăng là 4/48 = 1/12.','Đổi sang phần trăm: 100 : 12 ≈ 8,3. Số lượt tăng khoảng 8,3%, không phải gấp ba.'],
      'Nếu gấp ba thật thì phải là 48 × 3 = 144 lượt. Dùng trục bắt đầu từ 0 để kiểm tra trực quan.',
      [['Mở rộng: 2 bạn được 5 điểm, 3 bạn được 6, 5 bạn được 7, 4 bạn được 8, 4 bạn được 9 và 2 bạn được 10. Điểm trung bình là bao nhiêu?', 'Tổng điểm là 10 + 18 + 35 + 32 + 36 + 20 = 151. Có 20 bạn nên trung bình là 151 : 20 = 7,55. Điểm phổ biến nhất là 7.'],['Một tỉ lệ tăng từ 40% lên 50%. Tăng 10% hay 10 điểm phần trăm?', 'Chênh lệch là 10 điểm phần trăm. So với ban đầu, mức tăng tương đối là 10/40 = 25%.']],[
        num('Tuần trước có 40 lượt, tuần này có 50 lượt. Tăng bao nhiêu phần trăm so với tuần trước?',25,'Mẫu số là số lượt tuần trước.', 'Tăng 10 lượt. 10/40 = 25%.'),
        num('Có 2 bạn đọc 1 cuốn, 3 bạn đọc 2 cuốn, 4 bạn đọc 3 cuốn và 1 bạn đọc 4 cuốn. Trung bình mỗi bạn đọc bao nhiêu cuốn?',2.4,'Tính tổng số sách, không lấy trung bình đơn giản của bốn mức.', 'Tổng 2 + 6 + 12 + 4 = 24 cuốn, chia 10 bạn được 2,4.'),
        mc('Tháng trước bán 98 vé, tháng này bán 100. Trục cột bắt đầu từ 96. Điều nào đúng?', ['Bán gấp đôi','Tăng 100 vé','Tăng 2 vé','Bán ít đi 2 vé'],2,'Phân biệt chiều cao vẽ từ 96 với số vé thực.', 'Chênh lệch thật là 100 − 98 = 2 vé. Chỉ phần vượt 96 mới gấp đôi.'),
        num('Biểu đồ quạt có ba phần 30%, 45%, 25% với tổng 200 người. Phần lớn nhất có bao nhiêu người?',90,'Đổi tỉ lệ lớn nhất thành số thập phân rồi nhân tổng.', '0,45 × 200 = 90 người.'),
        num('Có 3 bạn được 6 điểm, 5 bạn được 7, 4 bạn được 8 và 2 bạn được 9. Bao nhiêu phần trăm đạt từ 8 điểm trở lên? Làm tròn đến một chữ số thập phân, chỉ nhập số.',42.9,'Cộng số bạn được 8 và 9. Mẫu số phải tính đủ cả bốn nhóm.', 'Có 4 + 2 = 6 bạn trong tổng 3 + 5 + 4 + 2 = 14 bạn. Tỉ lệ là 6/14 × 100% ≈ 42,9%.'),
        mc('Biểu đồ cho thấy lượng nước bán ra và nhiệt độ cùng tăng trong ba ngày. Kết luận nào chắc chắn đúng?', ['Hai đại lượng cùng tăng trong ba ngày đó','Nhiệt độ là nguyên nhân duy nhất','Ngày mai chắc chắn bán nhiều hơn','Mọi cửa hàng đều bán nhiều hơn'],0,'Chỉ kết luận điều dữ liệu thật sự cho thấy.', 'Ba ngày quan sát cho thấy hai xu hướng cùng tăng, không đủ để chứng minh nguyên nhân hay dự đoán chắc chắn.'),
      ]),
  ];
})();
