// Chapters V and VIII. Examples use invented classroom data, never individual records.
const G8_DATA = (() => {
  const {num,mc}=G8;
  const unit=G8.chapter(5), probability=G8.chapter(8);
  const fraction=(prompt,answer,hint,explain)=>({type:'text',prompt:prompt+' Viết phân số tối giản dạng a/b.',answer,hint,explain});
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
    probability(30,'Kết quả có thể và kết quả thuận lợi',
      'Liệt kê các kết quả có thể trước, sau đó đánh dấu những kết quả làm biến cố xảy ra. Một kết quả có thể thuận lợi cho nhiều biến cố.',
      `<p>Mỗi lần thực hiện một phép thử cho một kết quả. Tập hợp các kết quả có thể gọi là <strong>không gian mẫu</strong>. Kết quả thuận lợi cho một biến cố là kết quả làm cho điều ta đang xét xảy ra.</p>
       <p>Khi tung một đồng xu hai lần, ghi S là sấp, N là ngửa. Viết mặt lần thứ nhất trước: SN khác NS. Cụm từ <strong>ít nhất một</strong> cho phép cả hai lần cùng thỏa, còn <strong>đúng một</strong> thì không.</p>`,
      'Tung đồng xu hai lần. Có bao nhiêu kết quả thuận lợi cho biến cố “ít nhất một lần ngửa”? Có bao nhiêu kết quả cho “đúng một lần ngửa”?',
      'Từ mỗi kết quả ở lần thứ nhất, vẽ hai nhánh cho lần thứ hai. Thử xem NN thuộc biến cố nào.',
      ['Bốn kết quả có thể là SS, SN, NS và NN.','Có ít nhất một lần ngửa: SN, NS, NN. Đếm được 3 kết quả.','Có đúng một lần ngửa: SN và NS. Chỉ có 2 kết quả vì NN có hai lần ngửa.'],
      'Chỉ có SS không chứa chữ N. Vậy biến cố đầu có 4 − 1 = 3 kết quả. Việc đếm này chưa đòi hỏi đồng xu cân đối.',
      [['Tung xu ba lần. Liệt kê các kết quả có đúng hai mặt sấp.', 'Chọn vị trí duy nhất của N: NSS, SNS, SSN.'],['Gieo xúc xắc một lần. Lấy các kết quả vừa chẵn vừa lớn hơn 3.', 'Các số chẵn là 2, 4, 6. Chỉ 4 và 6 lớn hơn 3.']],[
        num('Gieo một xúc xắc đánh số từ 1 đến 6. Có bao nhiêu kết quả thuận lợi cho “số chấm lớn hơn 4”?',2,'Không tính chính số 4.', 'Chỉ 5 và 6 thỏa mãn.'),
        mc('Tung một đồng xu hai lần, ghi theo thứ tự. Danh sách nào đầy đủ, không lặp?', ['SS, SN, NN','SS, SN, NS, NN','SS, NS, NS, NN','S, N'],1,'Mỗi kết quả phải có hai kí hiệu. Kiểm tra cả hai thứ tự của S và N.', 'Từ S có SS, SN; từ N có NS, NN.'),
        num('Tung đồng xu ba lần. Có bao nhiêu dãy kết quả có thể?',8,'Mỗi dãy ở bước trước tách thành hai nhánh.', '2 × 2 × 2 = 8 dãy.'),
        num('Gieo xúc xắc một lần. Có bao nhiêu kết quả thuận lợi cho “số chấm chẵn hoặc lớn hơn 4”?',4,'Số thỏa cả hai điều kiện chỉ đếm một lần.', 'Các kết quả là 2, 4, 5, 6. Số 6 vừa chẵn vừa lớn hơn 4 nhưng chỉ tính một lần.'),
        mc('Hai lần tung xu cho kết quả NN. Biến cố nào không xảy ra?', ['Hai mặt giống nhau','Ít nhất một lần ngửa','Lần đầu ngửa','Đúng một lần ngửa'],3,'Phân biệt “đúng một” và “ít nhất một”.', 'NN có hai lần ngửa nên không có đúng một lần ngửa.'),
        num('Chọn một số trong các số 1 đến 10. Có bao nhiêu kết quả là bội của 3?',3,'Dừng trước bội đầu tiên vượt 10.', 'Có 3, 6 và 9.'),
      ]),
    probability(31,'Xác suất bằng tỉ số: khi nào được đếm?',
      'Có hai màu không có nghĩa là mỗi màu chiếm một nửa cơ hội. Phải tìm các kết quả có khả năng xảy ra như nhau.',
      `<p>Nếu có n kết quả <strong>đồng khả năng</strong> và m kết quả thuận lợi cho biến cố A thì P(A) = m/n. Vì 0 ≤ m ≤ n, xác suất nằm từ 0 đến 1. Biến cố không thể có xác suất 0; biến cố chắc chắn có xác suất 1.</p>
       <p>Với một túi bi giống nhau về kích thước và khối lượng, trộn đều rồi rút ngẫu nhiên, từng viên có cùng cơ hội. Hãy tưởng tượng đánh số từng viên trước khi đếm theo màu.</p>`,
      'Một túi có 2 viên đỏ và 4 viên xanh giống nhau ngoài màu sắc. Rút ngẫu nhiên một viên. Vì sao không thể gán xác suất 1/2 cho mỗi màu?',
      'Hãy đếm theo số viên, không theo số tên màu. Đánh dấu các viên đỏ trong sáu khả năng.',
      ['Có 6 viên đồng khả năng. Hai kết quả thuận lợi cho biến cố rút được bi đỏ.','Xác suất đỏ là 2/6 = 1/3. Có 4 viên xanh nên xác suất xanh là 4/6 = 2/3.','Hai màu không đồng khả năng vì số viên của mỗi màu khác nhau.'],
      '1/3 + 2/3 = 1. Không viết 1/3 = 0,333 vì đó chỉ là giá trị gần đúng.',
      [['Gieo xúc xắc cân đối. Tính xác suất được ít nhất 5 chấm.', 'Có 5 và 6 thuận lợi, được 2/6 = 1/3.'],['Túi có 2 bi đỏ và 3 bi xanh. Rút ngẫu nhiên hai lần, mỗi lần trả lại bi và trộn đều. Tính xác suất lần đầu đỏ, lần sau xanh.', 'Đánh số bi. Có 5 × 5 = 25 cặp có thứ tự đồng khả năng; 2 × 3 = 6 cặp thuận lợi. Kết quả 6/25.']],[
        fraction('Trong 12 thẻ như nhau đánh số 1 đến 12, chọn đều một thẻ. Xác suất được bội của 3 là bao nhiêu?','1/3','Liệt kê 3, 6, … đến 12 rồi rút gọn.', 'Bốn thẻ thuận lợi trên 12 thẻ: 4/12 = 1/3.'),
        fraction('Gieo xúc xắc cân đối. Xác suất số chấm chẵn là bao nhiêu?','1/2','Đếm các mặt chẵn trong 6 mặt.', '2, 4, 6 cho 3/6 = 1/2.'),
        fraction('Chọn ngẫu nhiên một bạn trong lớp gồm 12 bạn nam, 18 bạn nữ, mỗi bạn có cơ hội như nhau. Xác suất chọn được bạn nữ?','3/5','Mẫu số là sĩ số, không phải số bạn nam.', '18/(12 + 18) = 18/30 = 3/5.'),
        mc('Vòng quay có hai vùng đỏ và xanh chiếm 90° và 270°. Kim dừng đều theo góc. Xác suất trúng đỏ bằng bao nhiêu?', ['1/2','3/4','1/4','1/3'],2,'Chia hình tròn thành bốn góc vuông có cùng cơ hội.', 'Vùng đỏ chiếm 90/360 = 1/4, không phải 1/2 chỉ vì có hai màu.'),
        fraction('Tung độc lập hai đồng xu cân đối. Xác suất có ít nhất một mặt ngửa?','3/4','Liệt kê các cặp theo thứ tự hai đồng xu. Loại cặp không có mặt ngửa.', 'SN, NS, NN thuận lợi trên 4 kết quả đồng khả năng nên được 3/4.'),
        mc('Hộp có 5 thẻ đỏ, 1 thẻ xanh. Nếu mỗi thẻ có cùng cơ hội được rút, cách tính nào đúng?', ['P(đỏ) = 5/6','P(đỏ) = 1/2','P(đỏ) = 1/5','P(đỏ) = 6/5'],0,'Mẫu số phải tính tất cả thẻ, không chỉ các thẻ đỏ.', 'Có 5 trong 6 thẻ là đỏ. Hai màu không đồng khả năng.'),
      ]),
    probability(32,'Xác suất thực nghiệm và dự đoán',
      'Một mô hình cho ta dự đoán, còn thí nghiệm cho ta số liệu. Hai giá trị không nhất thiết trùng nhau sau một số hữu hạn lần thử.',
      `<p>Đã thử n lần với n dương, biến cố xảy ra m lần thì xác suất thực nghiệm bằng m/n. Khi chưa thử lần nào, chưa có tỉ số. Với nhiều lần thử độc lập trong cùng điều kiện, tỉ lệ quan sát thường gần xác suất của mô hình hơn, nhưng không nhất thiết gần hơn sau mỗi lần thử.</p>
       <p>Trong mô phỏng, túi có hai viên đỏ và bốn viên xanh. Sau mỗi lần rút, trả lại viên bi và trộn đều. Xác suất đỏ theo mô hình luôn bằng 1/3. Đường vàng cho biết tỉ lệ đỏ đã quan sát đến từng thời điểm.</p>`,
      'Ba lần rút đầu là đỏ, xanh, xanh. Lần thứ tư rút được đỏ. Tỉ lệ đỏ gần hay xa 1/3 hơn sau lần thứ tư?',
      'Viết lại số lần đỏ và tổng số lần thử tại từng mốc. Đừng thay đổi xác suất của mô hình.',
      ['Sau 3 lần có 1 lần đỏ, tỉ lệ đúng 1/3.','Sau 4 lần có 2 lần đỏ, tỉ lệ 2/4 = 1/2.','Khoảng cách tới 1/3 tăng từ 0 lên 1/6. Như vậy thêm một lần thử có thể làm tỉ lệ xa hơn.'],
      'Vì viên bi được trả lại, lần thứ năm vẫn có xác suất đỏ 1/3. Không có quy luật buộc lần tới phải xanh để bù.',
      [['Một đồng xu cân đối được tung 40 lần, có 22 lần ngửa. Phân biệt tỉ lệ thực nghiệm và xác suất theo mô hình.', 'Tỉ lệ ngửa đã thấy là 22/40 = 0,55. Xác suất của đồng xu cân đối vẫn là 0,5.'],['Trong 300 lần rút ở mô phỏng trên, dự đoán bao nhiêu lần đỏ?', '300 × 1/3 = 100 lần. Đây là dự đoán, không phải số lần chắc chắn sẽ xảy ra.']],[
        num('Tung xu 50 lần, thấy 28 lần ngửa. Viết xác suất thực nghiệm mặt ngửa dưới dạng thập phân.',0.56,'Chia số lần ngửa cho tổng số lần tung.', '28 : 50 = 0,56.'),
        num('Trong 100 lần ném bóng, có 85 lần trúng. Viết tỉ lệ trúng dưới dạng thập phân.',0.85,'Lấy số lần trúng chia số lần thử.', '85/100 = 0,85.'),
        fraction('Gieo xúc xắc 60 lần, mặt 3 xuất hiện 8 lần. Xác suất thực nghiệm mặt 3 bằng bao nhiêu?','2/15','Dùng số liệu quan sát chứ không lấy ngay 1/6.', '8/60 = 2/15 sau khi chia cả tử và mẫu cho 4.'),
        num('Một trò chơi có xác suất thắng 0,6 mỗi lượt. Dự đoán số lượt thắng trong 100 lượt.',60,'Nhân số lượt chơi với xác suất.', '100 × 0,6 = 60. Kết quả thật có thể khác.'),
        mc('Tung một đồng xu cân đối nhiều lần độc lập. Nhận xét nào đúng?', ['Sau mỗi lần tỉ lệ ngửa gần 1/2 hơn','Tỉ lệ ngửa thường gần 1/2 khi số lần đủ lớn','Lần sau chắc chắn ngửa nếu vừa có ba lần sấp','Cứ 10 lần có đúng 5 lần ngửa'],1,'Chú ý các từ “mỗi”, “chắc chắn”, “đúng”.', 'Xu hướng dài hạn không ép kết quả của từng nhóm nhỏ hay của lần tiếp theo.'),
        num('Một hộp có 3 bi đỏ, 7 bi xanh như nhau ngoài màu. Rút ngẫu nhiên 100 lần, mỗi lần trả lại và trộn đều. Dự đoán số lần đỏ.',30,'Xác suất đỏ không đổi sau khi trả lại viên bi.', '100 × 3/10 = 30 lần theo dự đoán.'),
      ]),
  ];
})();
