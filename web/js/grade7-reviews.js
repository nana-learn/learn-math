// The legacy quiz number in the URL is not the course chapter number.
// Keep IDs, chapter assignments and eight-point totals for stored results.
const G7_REVIEWS = (() => {
  const mc=(prompt,choices,correct,hint,explain)=>({type:'mc',prompt,choices,correct,hint,explain});
  const num=(prompt,answer,hint,explain)=>({type:'num',prompt,answer,hint,explain});
  const r=String.raw;
  function review(id,num,chapter,title,focus,notes,links,exercises) {
    const activityLabel=chapter?'Ôn tập':'Mở rộng';
    const list=links.map(([n,topic])=>`<li><a href="#/g/7/lesson/g7-b${n}">Bài ${n} · ${topic}</a></li>`).join('');
    return {id:`g7-ch${id}-quiz`,num,chapter,activityLabel,title,summary:`8 câu · ${focus}`,
      body:`<div class="idea"><strong>${chapter?'Thử trên giấy':'Mở rộng ngoài chương trình lớp 7'}.</strong> ${focus}</div>
        <p>Thử trả lời trước khi mở gợi ý. Nếu chưa làm đủ tám câu, em có thể quay lại các câu bỏ trống rồi kiểm tra tiếp.</p>
        <details class="check"><summary>Nhắc lại phương pháp</summary><p>${notes}</p>${list?`<ul>${list}</ul>`:''}</details>`,exercises};
  }
  return [
    review(1,99,1,'Ôn tập: số hữu tỉ và thứ tự phép tính',
      'So sánh phân số, xử lí dấu âm và tìm số chưa biết.',
      'Khi so sánh, quy đồng với mẫu dương. Khi chia, nhân với nghịch đảo của số chia khác 0. Chú ý cơ số có bao gồm dấu trừ hay không.',
      [[1,'So sánh số hữu tỉ'],[2,'Các phép tính'],[3,'Lũy thừa'],[4,'Chuyển vế']],[
        mc('Số nào nằm giữa −1 và −1/2?', ['−5/4','−3/4','−1/4','1/4'],1,'Đổi hai đầu mút về mẫu 4.', '−4/4 < −3/4 < −2/4.'),
        mc('Số đối của 5/(−7) là số nào?', ['−7/5','−5/7','7/5','5/7'],3,'Hai số đối có tổng bằng 0.', '5/(−7) = −5/7. Cộng 5/7 được 0.'),
        num('Tính −1,25 + 0,75.',-0.5,'Lấy hiệu hai giá trị tuyệt đối và chọn dấu của số có giá trị tuyệt đối lớn hơn.', '1,25 − 0,75 = 0,5. Vì 1,25 lớn hơn 0,75 nên kết quả mang dấu âm: −0,5.'),
        mc(r`Tính \(-\frac23\cdot\frac9{10}\).`,['−3/5','3/5','−5/3','−6/13'],0,'Xác định dấu rồi rút gọn chéo trước khi nhân.', 'Tích âm, độ lớn 18/30 = 3/5.'),
        num(r`Tính \(\frac34:\frac38\).`,2,'Nhân phân số đầu với nghịch đảo của phân số sau.', '(3/4) × (8/3) = 2.'),
        num('Tính (−2)³ + 3².',1,'Tính hai lũy thừa trước. Số mũ 3 lẻ.', '−8 + 9 = 1.'),
        mc(r`Với \(a\ne0\), rút gọn \(a^7:a^3\).`,['a¹⁰','a²¹','a⁴','a³'],2,'Cùng cơ số, khi chia ta xử lí hai số mũ thế nào?', 'Khử ba thừa số a ở cả tử và mẫu, còn 7 − 3 = 4 thừa số.'),
        num('Tìm x nếu x − 1,2 = −3,5.',-2.3,'Cộng 1,2 vào cả hai vế.', 'x = −3,5 + 1,2 = −2,3. Thử lại: −2,3 − 1,2 = −3,5.'),
      ]),
    review(3,101,2,'Ôn tập: số thập phân tuần hoàn và làm tròn',
      'Phân biệt một số với giá trị gần đúng của nó. Tìm chu kì ngắn nhất trước khi viết trong ngoặc.',
      'Trong 0,1(6), chỉ chữ số 6 lặp lại. Khi làm tròn, dùng giá trị gốc và nhìn chữ số ngay sau hàng cần giữ, tránh làm tròn nhiều lần.',
      [[5,'Thập phân hữu hạn và tuần hoàn'],[7,'So sánh số thực']],[
        mc('Số nào bằng 1/6?', ['0,(16)','0,16','0,1(6)','0,6'],2,'Chia 1 cho 6. Xem sau bước nào số dư bắt đầu lặp.', '1/6 = 0,1666…; chỉ 6 lặp lại.'),
        mc('Phân số nào viết được dưới dạng thập phân hữu hạn?', ['7/40','1/3','5/12','4/11'],0,'Rút gọn rồi xem mẫu chỉ gồm các thừa số nguyên tố 2 và 5 hay không.', '40 = 2³ × 5 nên 7/40 = 0,175. Ba mẫu còn lại có thừa số nguyên tố khác.'),
        num('Chu kì ngắn nhất của 0,2(135) có mấy chữ số?',3,'Không tính chữ số đứng trước ngoặc.', 'Khối 135 lặp lại; không có khối ngắn hơn tạo dãy này.'),
        num('Làm tròn 3,47 đến hàng phần mười.',3.5,'Xem chữ số hàng phần trăm.', 'Hàng phần trăm là 7 nên tăng 4 phần mười lên 5 phần mười.'),
        num('Làm tròn trực tiếp 2,449 đến hàng phần mười.',2.4,'Chỉ xét chữ số ở hàng phần trăm của số ban đầu.', 'Chữ số thứ hai sau dấu phẩy là 4. Không làm tròn qua 2,45 vì sẽ đổi kết quả.'),
        mc('So sánh 0,(3) và 0,333.', ['Bằng nhau','0,(3) nhỏ hơn','Không thể so sánh','0,(3) lớn hơn'],3,'Viết tới chữ số thứ tư sau dấu phẩy.', '0,3333… lớn hơn 0,3330… ngay ở hàng thứ tư.'),
        num('Tính 2,4 : 0,06.',40,'Nhân cả số bị chia và số chia với 100.', '240 : 6 = 40. Kiểm tra 40 × 0,06 = 2,4.'),
        mc('Làm tròn đến hàng phần trăm, sai lệch tuyệt đối tối đa là bao nhiêu?', ['0,05','0,005','0,01','0,5'],1,'Lấy nửa khoảng cách giữa hai mốc phần trăm liên tiếp.', 'Hai mốc cách nhau 0,01. Khoảng cách từ trung điểm đến mỗi mốc là 0,005.'),
      ]),
    review(4,102,2,'Ôn tập: căn bậc hai số học và số thực',
      'Phân biệt giá trị của một căn với các nghiệm của phương trình bình phương.',
      'Căn bậc hai số học là số không âm. Giá trị tuyệt đối biểu diễn khoảng cách đến 0. Khi so hai số không âm, có thể so các bình phương của chúng.',
      [[6,'Căn bậc hai số học'],[7,'Số thực và trục số']],[
        num('Căn bậc hai số học của 81 bằng bao nhiêu?',9,'Tìm số không âm có bình phương bằng 81.', '9² = 81 và 9 không âm. Không viết ±9 cho căn số học.'),
        mc('Tất cả số thực x thỏa x² = 36 là gì?', ['Chỉ 6','Chỉ −6','0 và 6','−6 và 6'],3,'Xét cả số âm lẫn số dương.', 'Hai số đối nhau có cùng bình phương: 6² = (−6)² = 36.'),
        mc('Số nào vô tỉ?', ['0,(27)','√7','√49','−4/9'],1,'Phân biệt căn của số chính phương và số không chính phương.', '7 không phải số chính phương nên √7 vô tỉ. √49 = 7 và hai số còn lại viết được thành phân số.'),
        num('Tính |−2,6| − |1,1|.',1.5,'Tìm hai khoảng cách đến 0 rồi mới trừ.', '2,6 − 1,1 = 1,5.'),
        mc('Số √20 nằm giữa hai số nguyên liên tiếp nào?', ['2 và 3','3 và 4','4 và 5','5 và 6'],2,'Tìm hai số chính phương nằm hai bên 20.', '16 < 20 < 25 nên 4 < √20 < 5.'),
        num(r`Tính \(\sqrt{(-5)^2}-7\).`,-2,'Bình phương trước, lấy căn số học sau.', 'Căn số học của 25 là 5, rồi 5 − 7 = −2.'),
        mc('Phát biểu nào đúng?', ['Mọi số hữu tỉ là số thực','Số vô tỉ không nằm trên trục số','Mọi số thực là số nguyên','Số 0 là số vô tỉ'],0,'Tập số thực gồm những loại số nào?', 'Tập số thực gồm số hữu tỉ và số vô tỉ. 0 = 0/1 là hữu tỉ.'),
        num('Trên trục số, khoảng cách giữa −1,5 và 2 bằng bao nhiêu?',3.5,'Hai điểm nằm ở hai phía của 0.', 'Đi từ −1,5 đến 0 rồi từ 0 đến 2, tổng độ dài là 1,5 + 2 = 3,5.'),
      ]),
    review(5,103,6,'Ôn tập: tỉ lệ thuận và tỉ lệ nghịch',
      'Kiểm tra đại lượng nào không đổi: thương, tích hay chỉ là một khoản phí cố định.',
      'Với y = kx, tỉ số y/x không đổi khi x khác 0. Với y = a/x, tích xy không đổi. Trong bài toán năng suất, phải cố định khối lượng công việc và nêu giả thiết về năng suất.',
      [[20,'Tỉ lệ thức'],[21,'Dãy tỉ số bằng nhau'],[22,'Tỉ lệ thuận'],[23,'Tỉ lệ nghịch']],[
        num('y tỉ lệ thuận với x. Khi x = 2 thì y = 6. Tìm k trong y = kx.',3,'Lấy y chia cho x.', 'k = 6 : 2 = 3.'),
        num('4 kg gạo giá 72 nghìn đồng. Cùng đơn giá, 7 kg giá bao nhiêu nghìn đồng?',126,'Tìm giá một kilôgam rồi nhân số kilôgam mới.', '72 : 4 = 18, nên 7 × 18 = 126 nghìn đồng.'),
        mc('Công thức nào cho y tỉ lệ nghịch với x dương?', ['y = 5x','y = x + 5','y = 5/x','y = x²'],2,'Nhân từng biểu thức với x. Tích nào không đổi?', 'Với y = 5/x ta có xy = 5 cho mọi x dương.'),
        num('Sáu máy giống nhau làm xong một lô hàng trong 8 giờ. Nếu công việc chia đều, 12 máy như vậy cần mấy giờ?',4,'Tổng số giờ máy làm việc phải được giữ nguyên.', '6 × 8 = 48 giờ máy. Với 12 máy, cần 48 : 12 = 4 giờ.'),
        mc('Tiền xe bằng 10 nghìn đồng mở cửa cộng 3 nghìn đồng mỗi kilômét. Tiền xe và số kilômét có tỉ lệ thuận không?', ['Không, vì có khoản cố định','Có, vì cùng tăng','Có, vì 3 là hằng số','Tỉ lệ nghịch'],0,'So sánh tiền đi 1 km và 2 km.', '13 nghìn và 16 nghìn không gấp đôi nhau. Cùng tăng chưa đủ để tỉ lệ thuận.'),
        num('Chia 45 quyển vở cho hai nhóm theo tỉ lệ 2 : 3. Nhóm ít hơn nhận bao nhiêu quyển?',18,'Cộng số phần rồi tìm giá trị một phần.', '45 : 5 = 9 quyển mỗi phần. Nhóm nhỏ nhận 2 × 9 = 18.'),
        mc('Cùng quãng đường, vận tốc tăng gấp 3 thì thời gian thay đổi thế nào?', ['Gấp 3','Giảm 3 giờ','Không đổi','Còn một phần ba'],3,'Dùng tích vận tốc và thời gian.', 'Quãng đường cố định nên vận tốc và thời gian tỉ lệ nghịch.'),
        num('Biết x/6 = 5/3. Tìm x.',10,'Nhân hai vế với 6.', 'x = 6 × 5/3 = 10. Kiểm tra 10 × 3 = 6 × 5.'),
      ]),
    review(6,104,5,'Ôn tập: khảo sát và biểu đồ',
      'Chọn đúng nhóm để hỏi, đọc đơn vị trên biểu đồ và kiểm tra tổng trước khi kết luận.',
      'Biểu đồ quạt tròn mô tả cơ cấu của cả nhóm. Biểu đồ đoạn thẳng cho thấy thay đổi theo thời gian. Nếu mỗi người chọn nhiều phương án thì tổng số lượt có thể lớn hơn số người.',
      [[17,'Thu thập và phân loại'],[18,'Biểu đồ quạt tròn'],[19,'Biểu đồ đoạn thẳng']],[
        mc('Muốn biết cách đi học của học sinh toàn trường, nên hỏi ai?', ['Chỉ học sinh đi xe đạp','Chỉ đội bóng','Chỉ một lớp','Một mẫu ngẫu nhiên từ các khối theo quy mô'],3,'Nhóm cần tìm hiểu gồm nhiều khối và nhiều cách đến trường.', 'Chọn từ các khối tránh chỉ đại diện cho một nhóm có sẵn cùng đặc điểm.'),
        mc('Dữ liệu nào là tên nhóm, không phải số đo hay số đếm?', ['Số bạn trong lớp','Môn thể thao yêu thích','Số sách','Thời gian chờ'],1,'Có thể lấy tổng hoặc trung bình các giá trị đó một cách có nghĩa không?', 'Bơi, cầu lông, bóng bàn là tên loại, không phải số đo.'),
        num('Có 40 bạn, mỗi bạn chọn một mục. Nhóm A chiếm 35%. Nhóm A có mấy bạn?',14,'Đổi phần trăm thành phân số có mẫu 100.', '40 × 35/100 = 14 bạn.'),
        num('Biểu đồ quạt có ba phần: 25%, 45% và phần còn lại. Phần còn lại chiếm mấy phần trăm?',30,'Tổng các phần của cả hình tròn là bao nhiêu phần trăm?', '100 − 25 − 45 = 30%.'),
        mc('Biểu đồ nào thích hợp để thấy nhiệt độ thay đổi trong ngày theo từng giờ?', ['Quạt tròn','Một cột duy nhất','Đoạn thẳng','Một sơ đồ hình học'],2,'Trục ngang có thứ tự thời gian.', 'Đoạn nối hai mốc liên tiếp giúp thấy nhiệt độ tăng hay giảm.'),
        num('Lượt mượn sách từ thứ Hai đến thứ Năm lần lượt là 12, 17, 15, 23. Mức tăng lớn nhất giữa hai ngày liên tiếp là bao nhiêu lượt?',8,'Tính hiệu sau trừ trước cho ba cặp ngày.', 'Các mức thay đổi là +5, −2, +8. Mức tăng lớn nhất là 8 lượt.'),
        mc('Mỗi bạn được chọn đúng một câu lạc bộ. Trong 30 phiếu hợp lệ, số lượt ở ba nhóm là 12, 10, 11. Nhận xét nào đúng?', ['Phải kiểm tra lại vì tổng vượt 30','Bảng chắc chắn đúng','Thiếu 3 lượt','Phải thêm một nhóm'],0,'Cộng ba nhóm và so với số phiếu.', '12 + 10 + 11 = 33. Nếu mỗi phiếu đúng một lựa chọn thì tổng phải bằng 30.'),
        num('Một phần quạt ứng với 20% tổng số. Góc ở tâm của phần ấy bằng mấy độ?',72,'Dùng 20% của một vòng tròn.', '360 × 20/100 = 72°.'),
      ]),
    // Chapter 0 remains accessible only from its existing direct URL.
    review(2,105,0,'Mở rộng: phép biến hình',
      'Bài này dành cho người muốn tìm hiểu thêm, không tính vào tiến độ các chương lớp 7.',
      'Phép tịnh tiến dời mọi điểm cùng hướng và cùng độ dài. Phép quay giữ nguyên khoảng cách đến tâm. Với phép vị tự tâm O tỉ số k khác 0, độ dài được nhân với |k|; khi k âm, ảnh nằm ở phía đối diện qua O.',[],[
        mc('Dịch chuyển cả hình sang phải 3 ô. Mỗi đỉnh thay đổi thế nào?', ['Chỉ đỉnh trái đi 3 ô','Mỗi đỉnh đi sang phải 3 ô','Mỗi đỉnh đi lên 3 ô','Hình bị kéo dài 3 ô'],1,'Phép tịnh tiến tác động giống nhau lên mọi điểm.', 'Tất cả các đỉnh cùng dời sang phải 3 ô, hình dạng và kích thước không đổi.'),
        num('Quay điểm M quanh O một góc 90°. Biết OM = 7 cm. Khoảng cách từ ảnh đến O bằng mấy cm?',7,'Hình dung đầu kim đồng hồ quay quanh tâm.', 'Phép quay giữ khoảng cách đến tâm, nên vẫn là 7 cm.'),
        mc('Điểm M nằm ngoài đường d. Gọi M′ đối xứng với M qua d. Mô tả đầy đủ quan hệ giữa d và MM′.', ['d song song MM′','d đi qua M','d không cắt MM′','d là đường trung trực của MM′'],3,'Khi gấp theo d, M và M′ phải chồng khít.', 'Trục đối xứng vuông góc MM′ và đi qua trung điểm của MM′.'),
        num('Phép vị tự tỉ số −3 biến đoạn dài 4 cm thành đoạn dài mấy cm?',12,'Độ dài dùng giá trị tuyệt đối của tỉ số.', 'Dấu âm đổi phía. Độ dài mới là 3 × 4 = 12 cm.'),
        mc('Phép nào không giữ nguyên độ dài của một đoạn khác 0?', ['Phóng to gấp đôi','Tịnh tiến','Quay 90°','Đối xứng trục'],0,'So chiều dài đoạn sau từng phép với ban đầu.', 'Chỉ phép phóng to gấp đôi làm độ dài nhân 2.'),
        mc('Theo quy ước góc quay dương là ngược chiều kim đồng hồ, góc −60° chỉ hướng nào?', ['Không có hướng','Ngược chiều kim đồng hồ','Cùng chiều kim đồng hồ','Phụ thuộc độ dài bán kính'],2,'Dấu âm đổi chiều quay so với chiều dương.', 'Góc quay âm theo chiều kim đồng hồ trong quy ước đã nêu.'),
        num('Hình vuông cạnh 3 cm được phóng theo tỉ số 2. Chu vi mới bằng mấy cm?',24,'Tính cạnh mới rồi nhân 4.', 'Cạnh mới 6 cm, chu vi 4 × 6 = 24 cm.'),
        mc('Hai hình bằng nhau khi nào?', ['Chỉ cần cùng diện tích','Có thể chồng khít sau khi dời, quay hoặc lật','Chỉ cần cùng chu vi','Chỉ cần cùng số đỉnh'],1,'Xét hai hình chữ nhật 2 × 6 và 3 × 4 có cùng diện tích.', 'Chồng khít nghĩa là trùng từng điểm tương ứng. Chỉ bằng diện tích hoặc chu vi thì chưa đủ.'),
      ]),
  ];
})();
