// Short, authored self-checks are quizzes, not scanned school papers. Their
// existing IDs and four-question score totals are used by saved progress.
const { grade7Checks, grade8Checks } = (() => {
  const mc = (prompt, choices, correct, hint, explain) => ({type:'mc',prompt,choices,correct,hint,explain});
  const num = (prompt, answer, hint, explain) => ({type:'num',prompt,answer,hint,explain});
  const fraction = (prompt, answer, hint, explain) => ({type:'text',prompt:prompt+' Viết phân số tối giản.',answer,hint,explain});
  const r = String.raw;
  function check(grade, chapter, topic, focus, review, exercises) {
    const links = review.map(([n,title]) => `<li><a href="#/g/${grade}/lesson/g${grade}-b${n}">Bài ${n} · ${title}</a></li>`).join('');
    return {
      id:`g${grade}-exam-ch${chapter}`, num:100+chapter, chapter,
      activityLabel:'Kiểm tra chương', title:`Kiểm tra chương ${chapter}: ${topic}`,
      summary:`4 câu · ${focus}`,
      body:`<div class="idea"><p><strong>Thử làm trên giấy.</strong> ${focus}</p></div>
        <p>Đây là bài tự kiểm tra do Học Toán biên soạn. Em có thể mở gợi ý riêng từng câu. Điểm chỉ được lưu khi trả lời đủ cả bốn câu.</p>
        <details class="check"><summary>Ôn lại sau khi làm bài</summary><ul>${links}</ul></details>`,
      exercises,
    };
  }
  const grade7Checks = [
    check(7,1,'Số hữu tỉ','So sánh hai số âm, tính với phân số và phân biệt dấu trừ trong lũy thừa.',
      [[1,'So sánh số hữu tỉ'],[2,'Bốn phép tính'],[3,'Lũy thừa'],[4,'Chuyển vế']],[
        mc('Số nào nhỏ nhất?', ['−2/3','−3/4','−1/2','0'],1,'Đưa các phân số về cùng mẫu dương 12.','Với mẫu 12, ba tử số lần lượt là −8, −9, −6. Tử −9 nhỏ nhất, ứng với −3/4.'),
        fraction(r`Tính \(\frac23:\frac45\).`,'5/6','Nhân với nghịch đảo của số chia, không đảo số bị chia.','(2/3) × (5/4) = 10/12 = 5/6.'),
        mc(r`Hai số \((-3)^2\) và \(-3^2\) lần lượt bằng bao nhiêu?`,['−9 và −9','9 và 9','−9 và 9','9 và −9'],3,'Xem dấu trừ có nằm trong cơ số không.','Bình phương cả số −3 cho 9; lấy số đối của 3² cho −9.'),
        fraction(r`Tìm x nếu \(x-\frac34=-\frac16\).`,'7/12','Cộng 3/4 vào hai vế rồi quy đồng.','x = −1/6 + 3/4 = (−2 + 9)/12 = 7/12.'),
      ]),
    check(7,2,'Số thực','Nhận dạng số vô tỉ, tính căn bậc hai số học, khoảng cách và làm tròn.',
      [[5,'Thập phân tuần hoàn'],[6,'Căn bậc hai số học'],[7,'Số thực và giá trị tuyệt đối']],[
        mc('Số nào vô tỉ?', ['0,(3)','−7/5','√5','√25'],2,'Căn bậc hai của số chính phương là số nguyên.','0,(3) = 1/3 và √25 = 5. Số 5 không phải số chính phương nên √5 vô tỉ.'),
        num(r`Tính \(\sqrt{(-6)^2}\).`,6,'Căn bậc hai số học nhận dấu nào?','(−6)² = 36. Lấy căn bậc hai số học được 6, không phải −6 hay ±6.'),
        num('Điểm biểu diễn −2,75 cách 0 bao nhiêu đơn vị?',2.75,'Dùng giá trị tuyệt đối.','Khoảng cách không âm: |−2,75| = 2,75.'),
        mc('Làm tròn 1,995 đến hàng phần trăm được gì?', ['2,00','1,99','1,95','2,10'],0,'Xét chữ số thứ ba sau dấu phẩy, chú ý nhớ qua hai hàng.','Chữ số 5 làm tăng 9 phần trăm lên một đơn vị. Nhớ tiếp qua hàng phần mười, được 2,00.'),
      ]),
  ];
  const grade8Checks = [
    check(8,1,'Đa thức','Thu gọn trước khi tìm bậc. Kiểm tra thương bằng cách nhân ngược.',
      [[1,'Đơn thức'],[3,'Cộng và trừ đa thức'],[4,'Nhân đa thức'],[5,'Chia cho đơn thức']],[
        num(r`Bậc của đơn thức \((-2x^2y)(3xy^3)\) là bao nhiêu?`,7,'Cộng các số mũ của từng biến rồi cộng các số mũ sau thu gọn.','Thu gọn được −6x³y⁴. Bậc là 3 + 4 = 7; không tính hệ số −6.'),
        mc('Hệ số của x trong (3x² − 2x + 5) − (x² − 7x + 1) là gì?', ['−9','5','−5','9'],1,'Dấu trừ bên ngoài tác động tới cả −7x.','Phần bậc nhất là −2x + 7x = 5x.'),
        num('Hình chữ nhật có hai cạnh x + 3 và 2x + 1. Hệ số của x trong đa thức diện tích là bao nhiêu?',7,'Nhân hai nhị thức rồi gom hai tích chứa đúng một x.','(x + 3)(2x + 1) = 2x² + x + 6x + 3. Hệ số cần tìm là 7.'),
        mc(r`Chia đa thức \(12x^3y-6x^2y^2\) cho đơn thức \(3xy\) được gì?`,['4x² − 2y','4x²y − 2xy²','4x² − 2xy','4x³ − 2x²y'],2,'Chia từng hạng tử, trừ số mũ của cùng biến.','Nhân 3xy với 4x² − 2xy được lại 12x³y − 6x²y².'),
      ]),
    check(8,2,'Hằng đẳng thức và phân tích đa thức','Nhận dạng hiệu hai bình phương, lập phương và nhân tử chung.',
      [[6,'Bình phương tổng và hiệu'],[7,'Các hằng đẳng thức lập phương'],[8,'Phân tích thành nhân tử']],[
        mc('Khai triển (2x − 3)² được gì?', ['4x² − 9','4x² − 6x + 9','4x² − 12x + 9','2x² − 12x + 9'],2,'Tính hạng tử giữa bằng hai lần tích có dấu.','Hạng tử giữa là −2 × 2x × 3 = −12x. Hai bình phương ở hai đầu đều mang dấu cộng.'),
        num('Dùng hằng đẳng thức để tính 103 × 97.',9991,'Viết hai số dưới dạng 100 cộng và trừ cùng một số.','(100 + 3)(100 − 3) = 100² − 3² = 9 991.'),
        mc('Phân tích x³ + 8 thành nhân tử.', ['(x + 2)(x² − 2x + 4)','(x + 2)³','(x − 2)(x² + 2x + 4)','(x + 2)(x² + 2x + 4)'],0,'Viết 8 = 2³. Dấu ở hạng tử giữa trong ngoặc thứ hai ngược với dấu của tổng.','Nhân ngược, hai cặp hạng tử bậc nhất và bậc hai triệt tiêu, còn x³ + 8.'),
        num('Có bao nhiêu giá trị x thực để 3x³ − 12x = 0?',3,'Đặt 3x ra ngoài rồi phân tích hiệu hai bình phương.','3x(x − 2)(x + 2) = 0 nên có −2, 0, 2. Không chia cho x làm mất nghiệm 0.'),
      ]),
    check(8,3,'Tứ giác','Dùng tổng bốn góc và các tính chất của hình thang, hình bình hành.',
      [[9,'Tổng các góc của tứ giác'],[10,'Hình thang'],[11,'Hình bình hành']],[
        num('Ba góc của tứ giác lồi là 75°, 105°, 92°. Góc thứ tư bằng bao nhiêu độ?',88,'Kẻ một đường chéo để tách tứ giác thành hai tam giác.','Tổng 360°. Ba góc đã biết có tổng 272°, còn 88°.'),
        mc('Trong hình thang cân ABCD có AB ∥ CD, góc A bằng 68°. Góc C bằng bao nhiêu?', ['68°','22°','90°','112°'],3,'So sánh hai góc kề đáy AB rồi xét cặp góc trong cùng phía theo cạnh BC.','Góc B bằng góc A. Hai góc B và C bù nhau nên góc C bằng 180° − 68° = 112°.'),
        num('Hai đường chéo hình bình hành ABCD cắt tại O. Biết AC = 18 cm. AO dài bao nhiêu cm?',9,'O chia mỗi đường chéo theo tỉ số nào?','O là trung điểm AC, nên AO = 18 : 2 = 9 cm.'),
        mc('Điều kiện nào đủ để kết luận một tứ giác lồi là hình bình hành?', ['Hai đường chéo bằng nhau','Hai đường chéo cắt nhau tại trung điểm mỗi đường','Có một góc vuông','Có một cặp cạnh đối song song'],1,'Phân biệt hai đường chéo bằng nhau và hai đường chéo chia đôi nhau.','Hai đường chéo chia đôi nhau là dấu hiệu nhận biết hình bình hành. Chỉ bằng nhau thì có thể là hình thang cân.'),
      ]),
    check(8,4,'Định lí Thalès','Ghép đúng các đoạn tương ứng, phân biệt cả cạnh với một phần của cạnh.',
      [[12,'Định lí Thalès'],[16,'Đường trung bình'],[17,'Đường phân giác']],[
        num('Trong tam giác ABC, D nằm trên AB, E nằm trên AC và DE ∥ BC. AD = 3, DB = 5, AC = 16. Tính AE.',6,'Tính AB trước khi viết AD/AB = AE/AC.','AB = 8. Suy ra AE = 16 × 3/8 = 6.'),
        mc('D nằm giữa A và B, E nằm giữa A và C trong tam giác ABC. Đẳng thức nào đủ để suy ra DE ∥ BC?', ['AD/DB = AE/EC','AD/AB = EC/AC','AD/AE = DB/AC','AD/DB = AC/AE'],0,'Chọn tỉ số hai phần trên mỗi cạnh theo cùng một thứ tự.','Theo định lí Thalès đảo, AD/DB = AE/EC cho DE ∥ BC.'),
        mc('Đường trung bình của tam giác dài 7,5 cm. Cạnh song song với nó dài bao nhiêu cm?',['3,75','7,5','15','22,5'],2,'Đường trung bình bằng một nửa cạnh tương ứng.','Cạnh tương ứng bằng 2 × 7,5 = 15 cm.'),
        num('Tam giác ABC có AB = 6, AC = 9, BC = 10. Phân giác trong AD cắt BC tại D. Tính BD.',4,'Dùng BD/DC = AB/AC rồi chia BC theo số phần.','BD : DC = 2 : 3. Mỗi phần bằng 10 : 5 = 2, nên BD = 4.'),
      ]),
    check(8,5,'Dữ liệu và biểu đồ','Kiểm tra cách lấy mẫu, chọn biểu đồ và đọc đúng đơn vị trước khi kết luận.',
      [[18,'Thu thập và phân loại dữ liệu'],[19,'Lựa chọn biểu đồ'],[20,'Phân tích số liệu']],[
        mc('Muốn biết môn học yêu thích của cả khối 8, cách khảo sát nào ít thiên lệch nhất?', ['Chỉ hỏi đội tuyển Toán','Chỉ hỏi nhóm bạn thân','Chọn ngẫu nhiên từ mỗi lớp theo tỉ lệ sĩ số','Chỉ hỏi lớp trưởng'],2,'Ai cần có cơ hội được chọn?','Lấy mẫu từ tất cả các lớp tránh chỉ phản ánh sở thích của một nhóm hẹp.'),
        num('Có 40 bạn, mỗi bạn chọn một môn. Ba nhóm có 12, 9 và 11 bạn. Nhóm thứ tư có mấy bạn nếu không có nhóm nào khác?',8,'Tổng các nhóm phải bằng sĩ số.','40 − (12 + 9 + 11) = 8 bạn.'),
        mc('Cần so sánh số sách của hai lớp trong từng tháng. Biểu đồ nào thích hợp nhất?', ['Một hình quạt tròn','Biểu đồ cột kép','Một trục số','Một hình chữ nhật không ghi số'],1,'Mỗi tháng có hai số liệu cần đặt cạnh nhau trên cùng thang đo.','Ghép hai cột theo từng tháng giúp đọc và so sánh hai lớp ở cùng thời điểm.'),
        num('Số bạn đi xe đạp tăng từ 20 lên 25. Mức tăng so với ban đầu là bao nhiêu phần trăm?',25,'Lấy phần tăng chia cho số ban đầu, không chia cho số cuối.','Tăng 5 bạn. Tỉ lệ tăng là 5/20 = 25%.'),
      ]),
    check(8,6,'Phân thức đại số','Ghi điều kiện trước khi rút gọn và kiểm tra cả phân thức làm số chia.',
      [[21,'Điều kiện xác định'],[22,'Rút gọn'],[23,'Cộng, trừ'],[24,'Nhân, chia']],[
        mc(r`Phân thức \(\frac{x+2}{x^2-4}\) xác định khi nào?`,['x ≠ 2','x ≠ −2','Mọi x','x ≠ 2 và x ≠ −2'],3,'Xét mẫu ban đầu, không chỉ mẫu sau khi khử.', 'Mẫu (x − 2)(x + 2) bằng 0 ở cả 2 và −2.'),
        num(r`Tính \(\frac{x^2-9}{x-3}\) tại x = 5.`,8,'Phân tích hiệu hai bình phương.','Với x ≠ 3, rút gọn còn x + 3. Thay 5 được 8.'),
        mc(r`Với \(x\ne0\), rút gọn \(\frac{3}{x}-\frac{1}{x}\).`,['2/x','2','2/x²','4/x'],0,'Cùng mẫu thì chỉ trừ tử.', 'Giữ nguyên mẫu x, lấy 3 − 1 = 2 ở tử.'),
        fraction(r`Tại x = 3, tính \(\frac{x}{x+1}:\frac{x}{2}\).`,'1/2','Kiểm tra số chia khác 0, rồi nhân với nghịch đảo.','(3/4) : (3/2) = (3/4) × (2/3) = 1/2.'),
      ]),
    check(8,7,'Phương trình và hàm số bậc nhất','Lập phương trình, đọc hệ số góc và kiểm tra một điểm bằng phép thế.',
      [[25,'Phương trình bậc nhất'],[26,'Lập phương trình'],[28,'Đồ thị hàm số bậc nhất'],[29,'Hệ số góc']],[
        num('Giải 4x − 7 = 2x + 5.',6,'Trừ 2x ở cả hai vế.','2x = 12 nên x = 6. Hai vế đều bằng 17.'),
        num('Một cuốn vở giá 8 nghìn đồng. Mua một bút 5 nghìn và một số vở hết 61 nghìn. Đã mua mấy cuốn?',7,'Bớt tiền bút trước khi chia.', '8x + 5 = 61, tức 8x = 56. Mua 7 cuốn.'),
        mc('Đường nào song song và không trùng với y = 2x − 1?', ['y = −2x − 1','y = x − 1','y = 2x + 3','y = 2x − 1'],2,'Cùng hệ số góc nhưng khác tung độ gốc.', 'Hai đường có hệ số góc 2, tung độ gốc lần lượt là −1 và 3.'),
        mc('Điểm nào thuộc đồ thị y = −3x + 2?', ['(0; −2)','(2; −4)','(1; 1)','(−1; −1)'],1,'Thay hoành độ từng điểm vào công thức.', 'Tại x = 2, y = −6 + 2 = −4. Ba cặp còn lại không thỏa.'),
      ]),
    check(8,8,'Xác suất của biến cố','Đếm các kết quả đồng khả năng. Phân biệt tỉ lệ quan sát được với xác suất của mô hình.',
      [[30,'Kết quả thuận lợi'],[31,'Tính xác suất bằng tỉ số'],[32,'Xác suất thực nghiệm']],[
        num('Tung hai đồng xu phân biệt, ghi theo thứ tự. Có bao nhiêu kết quả có thể xảy ra?',4,'Mỗi đồng xu có hai khả năng.', 'Có SS, SN, NS và NN. Không gộp SN với NS.'),
        fraction('Có 12 thẻ như nhau đánh số từ 1 đến 12. Rút ngẫu nhiên một thẻ. Xác suất rút được bội của 4?', '1/4','Liệt kê các bội của 4 có trong hộp.','Có 4, 8, 12. Xác suất là 3/12 = 1/4.'),
        mc('Tung xu 50 lần, thấy 28 lần ngửa. Xác suất thực nghiệm mặt ngửa là bao nhiêu?', ['0,5','0,28','0,44','0,56'],3,'Dùng số lần quan sát được chia tổng số lần thử.', '28 : 50 = 0,56. Con số này không nhất thiết bằng 0,5.'),
        mc('Sau 100 lần gieo xúc xắc cân đối, số 6 xuất hiện 20 lần. Nhận xét nào đúng?', ['Tỉ lệ quan sát được là 1/5','Lần sau chắc chắn không ra 6','Xác suất lí thuyết đã đổi thành 1/5','Cứ 5 lần chắc chắn có một mặt 6'],0,'Phân biệt kết quả đã xảy ra với dự đoán cho lần sau.', 'Tỉ lệ thực nghiệm 20/100 = 1/5. Mô hình cân đối vẫn cho xác suất 1/6 mỗi lần gieo độc lập.'),
      ]),
    check(8,9,'Tam giác đồng dạng','Ghép thứ tự đỉnh tương ứng và ghi rõ chiều của tỉ số đồng dạng.',
      [[33,'Tỉ số đồng dạng'],[34,'Các trường hợp đồng dạng'],[35,'Pythagore'],[37,'Hình đồng dạng']],[
        num('Hai tam giác ABC và DEF đồng dạng theo thứ tự đã viết. AB/DE = 2, BC = 14 cm. EF dài mấy cm?',7,'Dùng BC/EF cùng chiều với AB/DE.', 'BC/EF = 2, nên EF = 14 : 2 = 7 cm.'),
        mc('Hai tam giác có hai cặp góc tương ứng bằng nhau. Dùng trường hợp nào để kết luận đồng dạng?', ['Cạnh – cạnh – cạnh','Cạnh – góc – cạnh','Góc – góc','Chưa đủ dữ kiện'],2,'Tổng ba góc mỗi tam giác bằng 180°.', 'Hai cặp góc bằng nhau là đủ theo góc – góc.'),
        num('Tam giác vuông có cạnh huyền 13 cm và một cạnh góc vuông 5 cm. Cạnh còn lại dài bao nhiêu cm?',12,'Lấy bình phương cạnh huyền trừ bình phương cạnh đã biết.', '13² − 5² = 144, nên độ dài dương cần tìm là 12 cm.'),
        mc('Phóng to một tam giác để mỗi cạnh dài gấp 3. Diện tích gấp mấy lần?', ['3','9','6','27'],1,'Chiều cao tương ứng cũng tăng theo cùng tỉ lệ.', 'Đáy và chiều cao cùng gấp 3 nên diện tích gấp 3 × 3 = 9 lần.'),
      ]),
    check(8,10,'Hình chóp đều','Đọc đúng mặt đáy, phân biệt chiều cao khối chóp với đường cao mặt bên.',
      [[38,'Hình chóp tam giác đều'],[39,'Hình chóp tứ giác đều']],[
        mc('Một hình chóp tam giác đều có bao nhiêu mặt bên?', ['2','3','4','6'],1,'Mỗi cạnh đáy ứng với một mặt bên.', 'Đáy tam giác có ba cạnh nên có ba mặt bên, không tính mặt đáy.'),
        num('Hình chóp tứ giác đều có tất cả bao nhiêu cạnh?',8,'Cộng các cạnh đáy và cạnh nối đỉnh với đáy.', '4 cạnh đáy + 4 cạnh bên = 8 cạnh.'),
        num('Chóp đáy vuông cạnh 6 cm, chiều cao khối chóp 4 cm. Thể tích bao nhiêu cm³?',48,'Tính diện tích đáy rồi lấy một phần ba tích với chiều cao.', '6² × 4 : 3 = 48 cm³.'),
        mc('Một chóp tứ giác đều có cạnh đáy 6 cm, đường cao mỗi mặt bên 5 cm. Diện tích xung quanh bằng bao nhiêu?', ['30 cm²','36 cm²','96 cm²','60 cm²'],3,'Cộng diện tích bốn tam giác bằng nhau, không cộng đáy.', 'Diện tích mỗi tam giác là 6 × 5 : 2 = 15 cm². Bốn mặt có tổng 60 cm².'),
      ]),
  ];
  return {grade7Checks,grade8Checks};
})();
