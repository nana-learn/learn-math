// Existing lesson IDs 1–43 stay attached to their original topics. Later
// numbers fill gaps in the course without renumbering bookmarks or scores.
const G6_LESSONS = (() => {
  const r = String.raw;
  const items = [];
  function lesson(n, chapter, title, summary, theory, ...worked) {
    const entry = studyLesson(6, G6_PRACTICE[n], g6LessonFigure, n, chapter, title, summary, `<p>${theory}</p>`, ...worked);
    entry.extra = G6_EXTRA[n];
    items.push(entry);
  }

  lesson(1,1,'Tập hợp','Một tập hợp cho biết những đối tượng nào được chọn. Mỗi đối tượng chỉ cần ghi một lần.',
    r`Dùng ngoặc nhọn để liệt kê phần tử. Kí hiệu \(a\in A\) đọc là “a thuộc A”, còn \(b\notin A\) là “b không thuộc A”. Nếu mọi phần tử của B đều thuộc A thì B là tập con của A. Có thể mô tả một tập bằng tính chất chung. Trong chương trình này \(\mathbb N\) gồm cả 0, còn \(\mathbb N^*\) gồm các số tự nhiên khác 0.`,
    'Viết tập A các số tự nhiên chẵn nhỏ hơn 9. A có mấy phần tử?',
    'Bắt đầu từ số tự nhiên nhỏ nhất, đi từng bước 2 và dừng trước 9.', [
      '0 là số chẵn vì 0 = 2 × 0. Tiếp theo là 2, 4, 6 và 8.',
      r`Vậy \(A=\{0;2;4;6;8\}\), có 5 phần tử.`
    ], 'Ghi theo thứ tự ngược lại không làm thay đổi tập. Số 10 chẵn nhưng không nhỏ hơn 9.');

  lesson(2,1,'Cách ghi số tự nhiên và số La Mã','Cùng chữ số 5, ở hàng trăm nó có giá trị gấp 100 lần ở hàng đơn vị.',
    'Trong hệ thập phân, mỗi hàng bên trái gấp 10 lần hàng liền bên phải. Chữ số 0 giữ chỗ. Đọc số lớn bằng cách tách từ phải sang trái thành từng lớp ba chữ số.</p><p><strong>Số La Mã từ 1 đến 30.</strong> I, V, X lần lượt là 1, 5, 10. Các số từ 1 đến 9 viết là I, II, III, IV, V, VI, VII, VIII, IX. Ghép X hoặc XX ở trước để thêm 10 hoặc 20. Ví dụ XIV là 14, XXIX là 29 và XXX là 30.',
    'Viết số gồm 2 triệu, 5 nghìn và 3 đơn vị. Chữ số 5 có giá trị bao nhiêu?',
    'Kẻ ba ô cho lớp triệu, lớp nghìn và lớp đơn vị. Hai lớp cuối phải có đủ ba chữ số.', [
      'Lớp triệu là 2, lớp nghìn là 005, lớp đơn vị là 003.',
      'Ghép lại được 2 005 003. Chữ số 5 đứng ở hàng nghìn nên có giá trị 5 000.'
    ], '2 000 000 + 5 000 + 3 = 2 005 003. Bỏ số 0 giữa các hàng sẽ làm sai giá trị.');

  lesson(3,1,'Thứ tự trong tập hợp các số tự nhiên','Trên tia số hướng sang phải, số nhỏ hơn nằm bên trái số lớn hơn.',
    'So hai số viết theo cách thông thường: số có nhiều chữ số hơn thì lớn hơn. Nếu số chữ số bằng nhau, so từ trái sang phải ở hàng đầu tiên khác nhau. Mọi số tự nhiên có số liền sau; riêng 0 không có số liền trước trong ℕ.',
    r`Tìm các số tự nhiên lẻ x thỏa \(4 < x\le9\).`,
    'Dấu nào cho phép lấy cả đầu mút?', [
      'Loại 4 nhưng nhận 9. Các ứng viên là 5, 6, 7, 8, 9.',
      r`Bỏ hai số chẵn, được \(x\in\{5;7;9\}\).`
    ], '9 đứng đúng ở đầu mút được nhận. Nếu thay ≤ bằng dấu nhỏ hơn, chỉ còn 5 và 7.');

  lesson(4,1,'Phép cộng và phép trừ số tự nhiên','Cộng để gộp, trừ để tìm phần còn lại hoặc phần chênh lệch.',
    r`Trong \(\mathbb N\), hiệu \(a-b\) là số tự nhiên khi \(a\ge b\). Phép cộng cho phép đổi chỗ và nhóm các số hạng. Để kiểm tra phép trừ, cộng hiệu với số trừ.`,
    'Thư viện có 215 quyển truyện, cho mượn 89 quyển rồi nhận thêm 24 quyển mới. Còn bao nhiêu quyển ở thư viện?',
    'Thử thay 89 bằng 90 để tính nhẩm. Em đã trừ thừa hay thiếu?', [
      '215 − 90 = 125. Trừ thừa 1 quyển nên phải cộng lại: 125 + 1 = 126.',
      'Nhận thêm 24 quyển: 126 + 24 = 150 quyển.'
    ], '150 quyển ở thư viện và 89 quyển đang cho mượn có tổng 239, bằng 215 + 24.');

  lesson(5,1,'Phép nhân và phép chia số tự nhiên','Phép nhân đếm các nhóm bằng nhau. Phép chia cho biết số nhóm hoặc số phần tử trong mỗi nhóm.',
    r`Với số chia b khác 0, phép chia có dư viết \(a=bq+r\), trong đó \(0\le r\lt b\). Khi r = 0, phép chia hết. Nếu r còn lớn hơn hoặc bằng b thì vẫn chia thêm được một nhóm.`,
    'Có 23 chiếc bánh. Mỗi hộp chứa tối đa 5 chiếc. Đóng được mấy hộp đầy? Cần ít nhất mấy hộp để mang hết bánh?',
    'Phân biệt số hộp đầy với tổng số hộp cần dùng.', [
      '23 = 5 × 4 + 3. Có 4 hộp đầy và 3 chiếc còn lại.',
      'Ba chiếc vẫn cần một hộp nữa, nên phải dùng ít nhất 5 hộp.'
    ], '4 hộp chỉ chứa 20 chiếc. 5 hộp chứa tối đa 25 chiếc, đủ chỗ.');

  lesson(6,1,'Lũy thừa với số mũ tự nhiên','Số mũ đếm số thừa số giống nhau, không phải số lần cộng.',
    r`Với n nguyên dương, \(a^n\) là tích của n thừa số a. Quy ước \(a^0=1\) khi \(a\ne0\). Cùng cơ số, khi nhân ta cộng số mũ; khi chia ta trừ số mũ nếu cơ số khác 0 và số mũ ở tử không nhỏ hơn số mũ ở mẫu.`,
    r`Tính \(4^5:4^3+2^3\).`,
    'Viết thương thành tích để thấy bao nhiêu thừa số 4 được bỏ đi.', [
      r`Khử ba thừa số 4 ở cả tử và mẫu, còn \(4^{5-3}=4^2=16\).`,
      r`Tính \(2^3=2\cdot2\cdot2=8\). Tổng bằng 16 + 8 = 24.`
    ], 'Chỉ cộng số mũ khi nhân hai lũy thừa cùng cơ số. Không áp dụng quy tắc ấy cho phép cộng.');

  lesson(7,1,'Thứ tự thực hiện các phép tính','Làm từ trong ngoặc ra ngoài, rồi đến lũy thừa, nhân chia, cuối cùng cộng trừ.',
    'Nhân và chia cùng mức ưu tiên, làm từ trái sang phải. Cộng và trừ cũng vậy. Dấu chấm giữa hai số trong đề Toán tiếng Việt thường là phép nhân, không phải dấu phẩy thập phân.',
    r`Tính \(48:[2\cdot(7-3)]+3^2\).`,
    'Gạch dưới biểu thức trong ngoặc tròn. Cả ngoặc vuông đóng vai trò số chia.', [
      'Trong ngoặc tròn: 7 − 3 = 4. Trong ngoặc vuông: 2 × 4 = 8.',
      'Tính lũy thừa được 9. Còn 48 : 8 + 9 = 6 + 9 = 15.'
    ], 'Nếu bỏ ngoặc vuông, 48 : 2 × 4 = 96 chứ không phải 6. Ngoặc làm thay đổi phép tính.');

  lesson(8,2,'Quan hệ chia hết và tính chất','Trong kí hiệu b ∣ a, số b đứng trước là ước, còn a đứng sau là bội.',
    r`Số tự nhiên a chia hết cho b khác 0 khi \(a=b\cdot k\) với \(k\in\mathbb N\). Viết \(b\mid a\). Chẳng hạn \(6\mid36\) nghĩa là 36 chia hết cho 6.</p><p><strong>Không đảo chiều:</strong> 0 chia hết cho mọi số khác 0 vì \(0=b\cdot0\). Không được chia cho 0.`,
    'Biết 36 và 18 cùng chia hết cho 6. Không cộng trước, hãy giải thích vì sao tổng cũng chia hết cho 6.',
    'Mỗi số là một số nhóm 6. Khi gộp hai bộ nhóm, có nhóm nào bị lẻ không?', [
      'Viết 36 = 6 × 6 và 18 = 6 × 3. Vậy tổng bằng 6 × (6 + 3).',
      'Có 9 nhóm đủ 6. Do đó 36 + 18 chia hết cho 6. Tương tự, hiệu 36 − 18 gồm 6 − 3 nhóm đủ 6.'
    ], '54 : 6 = 9 nhưng 6 không chia hết cho 54. Nếu chỉ một trong hai số hạng chia hết cho 6 thì tổng không chia hết cho 6.');

  lesson(9,2,'Dấu hiệu chia hết cho 2, 3, 5 và 9','Xem chữ số tận cùng khi xét 2 hoặc 5. Cộng các chữ số khi xét 3 hoặc 9.',
    'Chia hết cho 2 khi tận cùng là 0, 2, 4, 6 hoặc 8. Chia hết cho 5 khi tận cùng là 0 hoặc 5. Muốn xét 3 hay 9, kiểm tra tổng các chữ số có chia hết cho số đó không. Mọi bội của 9 là bội của 3, nhưng 6 chia hết cho 3 mà không chia hết cho 9.',
    'Điền một chữ số vào ô trống của 3□6 để được số chia hết cho cả 2 và 9. Tìm tất cả đáp án.',
    'Tận cùng là 6 nên đã thỏa điều kiện nào? Tổng chữ số nhỏ nhất và lớn nhất là bao nhiêu?', [
      'Số đã chẵn. Tổng chữ số bằng 9 + □, nằm từ 9 đến 18.',
      'Chỉ 9 và 18 là bội của 9 trong khoảng này. Điền 0 hoặc 9, được 306 và 396.'
    ], '306 : 9 = 34, 396 : 9 = 44. Đừng bỏ sót chữ số 0 ở hàng chục.');

  lesson(10,2,'Số nguyên tố và phân tích ra thừa số nguyên tố','Một số nguyên tố chỉ có đúng hai ước tự nhiên: 1 và chính nó.',
    'Số tự nhiên lớn hơn 1 có nhiều hơn hai ước gọi là hợp số. 0 và 1 không thuộc loại nào trong hai loại ấy. Số 2 là số nguyên tố chẵn duy nhất. Khi phân tích, tách tiếp từng thừa số còn là hợp số.',
    'Phân tích 60 ra thừa số nguyên tố theo hai cách khác nhau.',
    'Thử bắt đầu từ 6 × 10, sau đó thử từ 4 × 15. Có thể dừng ở 4 hay 6 không?', [
      '6 × 10 = (2 × 3) × (2 × 5). Còn 4 × 15 = (2 × 2) × (3 × 5).',
      r`Đổi thứ tự, hai cách đều cho \(60=2^2\cdot3\cdot5\). Không thể tách 2, 3 hoặc 5 thành hai thừa số tự nhiên lớn hơn 1 nữa.`
    ], '4 × 15 có giá trị đúng nhưng chưa phải tích các số nguyên tố.');

  lesson(11,2,'Ước chung và ước chung lớn nhất','Khi chia hết nhiều loại đồ vật vào các phần giống nhau, số phần phải là ước của từng số lượng.',
    'Ước chung lớn nhất (ƯCLN) là số tự nhiên lớn nhất mà tất cả các số đã cho đều chia hết cho nó. Khi phân tích ra thừa số nguyên tố, giữ các thừa số chung với số mũ nhỏ nhất. Hai số có ƯCLN bằng 1 gọi là hai số nguyên tố cùng nhau.',
    'Có 24 bút chì và 36 quyển vở. Chia hết thành nhiều phần quà giống nhau nhất. Mỗi phần có gì?',
    'Số phần quà là số chia hay số bị chia? Cả 24 và 36 phải chia hết cho số phần đó.', [
      r`\(24=2^3\cdot3\), \(36=2^2\cdot3^2\). Giữ hai thừa số 2 và một thừa số 3 chung.`,
      'ƯCLN(24, 36) = 12. Chia được 12 phần, mỗi phần có 24 : 12 = 2 bút và 36 : 12 = 3 vở.'
    ], '12 phần dùng đủ 24 bút và 36 vở. Nếu hai số cùng chia hết cho một số d, hiệu của chúng cũng chia hết cho d.');

  lesson(12,2,'Bội chung và bội chung nhỏ nhất','Khi hai việc lặp lại theo nhịp riêng, lần trùng tiếp theo ứng với bội chung dương nhỏ nhất.',
    'Bội chung là số chia hết cho từng số đã cho. BCNN của các số dương là bội chung nhỏ nhất khác 0. Khi phân tích ra thừa số nguyên tố, lấy tất cả các thừa số xuất hiện với số mũ lớn nhất. Các bội chung là bội của BCNN.',
    'Hai tuyến xe cùng rời bến lúc 7 giờ. Tuyến A cách 6 phút một chuyến, tuyến B cách 8 phút một chuyến. Khi nào hai xe lại cùng rời bến lần đầu?',
    'Liệt kê các mốc phút sau 7 giờ của từng tuyến. Không tính thời điểm ban đầu.', [
      'Tuyến A có các mốc 6, 12, 18, 24, … Tuyến B có 8, 16, 24, …',
      r`Vì \(6=2\cdot3\) và \(8=2^3\), BCNN là \(2^3\cdot3=24\). Hai xe lại cùng đi lúc 7 giờ 24 phút.`
    ], '24 : 6 = 4 và 24 : 8 = 3. Mốc 0 là bội chung nhưng không phải lần tiếp theo.');

  lesson(13,3,'Số nguyên, số đối và trục số','Dùng số âm để mô tả phía dưới, phía trước hoặc phần thiếu so với mốc 0.',
    r`Tập \(\mathbb Z\) gồm số nguyên âm, số 0 và số nguyên dương. Trên trục số, điểm bên trái biểu diễn số nhỏ hơn. Hai số đối nhau nằm hai phía và cách đều 0; số đối của 0 là 0. Khoảng cách từ a đến 0 được viết \(|a|\).`,
    'Nhiệt độ ở hai nơi lần lượt là −8°C và −3°C. Nơi nào lạnh hơn? Hai nhiệt độ chênh nhau bao nhiêu độ?',
    'Đặt hai điểm lên trục số. Nhiệt độ nào nằm bên trái?', [
      '−8 nằm bên trái −3 nên nơi có nhiệt độ −8°C lạnh hơn.',
      'Từ −8 đi sang phải 5 bước đến −3. Chênh lệch là 5°C.'
    ], 'Cả hai số đều âm. Trong hai số âm, số cách 0 xa hơn là số nhỏ hơn.');

  lesson(14,3,'Cộng hai số nguyên cùng dấu','Hai lần đi cùng hướng làm khoảng cách đến điểm xuất phát tăng lên.',
    'Cộng hai số âm: cộng hai khoảng cách đến 0 rồi đặt dấu âm trước kết quả. Cộng hai số dương như cộng số tự nhiên. Cộng 0 không làm thay đổi số ban đầu.',
    'Tài khoản đang thiếu 35 nghìn đồng, sau đó bị trừ thêm 15 nghìn đồng. Số dư mới là bao nhiêu?',
    'Quy ước số tiền thiếu là số âm. Hai biến động đang cùng hay ngược hướng?', [
      'Đơn vị nghìn đồng: số dư ban đầu −35, thay đổi −15.',
      'Tổng (−35) + (−15) = −(35 + 15) = −50. Tài khoản thiếu 50 nghìn đồng.'
    ], 'Kết quả phải nhỏ hơn −35 vì vừa bị trừ thêm.');

  lesson(15,3,'Cộng hai số nguyên khác dấu','Hai lượng trái dấu bù trừ nhau. Phần chưa được bù quyết định dấu kết quả.',
    'So sánh khoảng cách của mỗi số đến 0. Lấy khoảng cách lớn trừ khoảng cách nhỏ, rồi giữ dấu của số xa 0 hơn. Hai số đối nhau có tổng bằng 0.',
    'Một thợ lặn ở độ cao −12 m so với mặt nước rồi bơi lên 7 m. Độ cao mới là bao nhiêu?',
    'Bơi lên là cộng số dương. Cần lên bao nhiêu mét mới đến mặt nước?', [
      'Từ −12 dịch 7 đơn vị sang phải. Còn cách mặt nước 12 − 7 = 5 m.',
      'Thợ lặn vẫn dưới mặt nước nên độ cao là −5 m. Viết (−12) + 7 = −5.'
    ], 'Đi thêm 5 m sẽ lên tới 0. Kết quả +5 m sẽ có nghĩa đã ở trên mặt nước.');

  lesson(16,3,'Tính chất của phép cộng số nguyên','Đổi chỗ và nhóm các số hạng để tạo tổng tròn hoặc ghép cặp số đối nhau.',
    r`Giao hoán: \(a+b=b+a\). Kết hợp: \((a+b)+c=a+(b+c)\). Tổng \(a+(-a)=0\). Khi chuyển vị trí một số hạng, phải mang theo dấu của nó.`,
    'Tính nhanh (−18) + 37 + (−82) + (−37).',
    'Số nào triệt tiêu 37? Hai số âm còn lại ghép được số tròn nào?', [
      'Đổi chỗ rồi ghép 37 và −37. Tổng của chúng bằng 0.',
      'Còn (−18) + (−82) = −100. Vậy cả tổng là −100.'
    ], 'Nếu tính từ trái qua phải, lần lượt được 19, −63, −100. Hai cách phải khớp.');

  lesson(17,3,'Phép trừ hai số nguyên','Trừ một số là cộng với số đối của nó.',
    r`Với hai số nguyên, \(a-b=a+(-b)\). Chỉ đổi dấu số đứng sau phép trừ, không đổi số đầu. Phép trừ không có tính giao hoán: chẳng hạn 5 − 3 khác 3 − 5.`,
    'Buổi sáng nhiệt độ là −3°C, buổi trưa là 5°C. Nhiệt độ tăng bao nhiêu độ?',
    'Lấy giá trị sau trừ giá trị trước. Số đối của −3 là gì?', [
      'Mức tăng là 5 − (−3). Đổi phép trừ thành cộng: 5 + 3 = 8.',
      'Vậy nhiệt độ tăng 8°C.'
    ], 'Từ −3 lên 0 cần tăng 3 độ, từ 0 lên 5 tăng thêm 5 độ.');

  lesson(18,4,'Tam giác cân và tam giác đều','Xét các cạnh bằng nhau rồi thử gấp hình để tìm trục đối xứng.',
    'Tam giác cân có hai cạnh bằng nhau. Tam giác đều có cả ba cạnh bằng nhau, mỗi góc 60° và có ba trục đối xứng. Để vẽ tam giác đều ABC, vẽ AB rồi dùng cùng độ mở compa bằng AB, vẽ hai cung tâm A và B. Chọn một giao điểm làm C.',
    'Tam giác ABC cân tại A có AB = 7 cm và chu vi 20 cm. Tìm BC. Tam giác này có đều không?',
    'Cân tại A nghĩa là hai cạnh nào cùng bằng 7 cm?', [
      'AB = AC = 7 cm. Tổng hai cạnh bên là 14 cm.',
      'BC = 20 − 14 = 6 cm. Vì 6 khác 7 nên tam giác này không đều.'
    ], '7 + 7 + 6 = 20. Tam giác đều cũng là tam giác cân nhưng chiều ngược lại không luôn đúng.');

  lesson(19,4,'Hình vuông và hình chữ nhật','Chu vi đo đường bao; diện tích đo phần mặt được phủ.',
    r`Hình chữ nhật có bốn góc vuông, các cạnh đối bằng nhau, hai đường chéo bằng nhau. Dài a, rộng b thì \(P=2(a+b)\), \(S=ab\). Hình vuông có thêm bốn cạnh bằng nhau: \(P=4a\), \(S=a^2\).`,
    'Một phòng dài 6 m, rộng 4 m. Dùng gạch vuông cạnh 50 cm, không tính mạch vữa. Cần bao nhiêu viên?',
    'Đổi cạnh phòng sang xentimét rồi đếm số viên dọc từng cạnh.', [
      '6 m = 600 cm, 4 m = 400 cm. Theo chiều dài có 600 : 50 = 12 viên; chiều rộng có 400 : 50 = 8 viên.',
      'Có 8 hàng, mỗi hàng 12 viên, cần 8 × 12 = 96 viên.'
    ], 'Bốn viên phủ đúng 1 m². Diện tích 24 m² cần 24 × 4 = 96 viên. Chu vi 20 m không dùng để tính số viên lát nền.');

  lesson(20,4,'Hình thoi và hình bình hành','Cắt một góc tam giác rồi ghép sang đầu bên kia để hiểu công thức diện tích.',
    r`Hình bình hành có hai cặp cạnh đối song song và bằng nhau. Diện tích bằng đáy nhân chiều cao vuông góc tương ứng. Chu vi là hai lần tổng hai cạnh kề. Hình thoi có bốn cạnh bằng nhau, hai đường chéo vuông góc và \(S=d_1d_2/2\).`,
    'Một hình bình hành có đáy 12 cm, cạnh bên 7 cm, chiều cao ứng với đáy 5 cm. Tính chu vi và diện tích.',
    'Đoạn nào thuộc đường bao? Đoạn nào cho biết khoảng cách vuông góc giữa hai đáy?', [
      'Chu vi dùng hai cạnh kề: 2 × (12 + 7) = 38 cm.',
      'Diện tích dùng chiều cao: 12 × 5 = 60 cm². Không lấy 12 × 7.'
    ], 'Khi ghép lại thành hình chữ nhật, đáy vẫn dài 12 cm và chiều cao vẫn bằng 5 cm.');

  lesson(21,4,'Hình lục giác đều','Ghép sáu tam giác đều bằng nhau quanh một điểm để tạo thành lục giác đều.',
    'Lục giác đều có 6 cạnh bằng nhau, 6 góc bằng nhau và 3 đường chéo chính bằng nhau. Mỗi góc ở đỉnh gồm hai góc 60°, nên bằng 120°. Mỗi đường chéo chính nối hai đỉnh đối diện dài bằng hai cạnh.',
    'Một ô tổ ong là lục giác đều cạnh 3 cm. Tính chu vi và độ dài một đường chéo chính.',
    'Đếm các cạnh ngoài. Đường chéo chính đi qua tâm và gồm hai đoạn bằng cạnh.', [
      'Chu vi là 6 × 3 = 18 cm.',
      'Đường chéo chính dài 2 × 3 = 6 cm.'
    ], 'Không tính các đoạn nối đỉnh với tâm vào chu vi. Tổng sáu góc trong là 6 × 120° = 720°.');

  lesson(22,5,'Hình có trục đối xứng','Đường gấp là trục đối xứng nếu hai phần của cả hình chồng khít.',
    'Khi gấp theo trục, mỗi điểm trên trục giữ nguyên; các điểm còn lại ghép thành cặp. Đừng chỉ xét viền ngoài của một biển báo: hình vẽ bên trong cũng phải khớp.',
    'Vì sao hình chữ nhật dài 8 cm, rộng 5 cm có hai trục đối xứng nhưng hình vuông có bốn?',
    'Thử gấp qua các trung điểm rồi thử gấp theo đường chéo.', [
      'Hai đường đi qua trung điểm các cặp cạnh đối đều chia hình chữ nhật thành hai phần khớp nhau khi gấp.',
      'Gấp theo đường chéo sẽ đặt cạnh 8 cm lên cạnh 5 cm nên không khớp. Với hình vuông, bốn cạnh bằng nhau nên cả hai đường chéo cũng là trục.'
    ], 'Hình chữ nhật không vuông có 2 trục, hình vuông có 2 + 2 = 4 trục.');

  lesson(23,5,'Hình có tâm đối xứng','Quay nửa vòng quanh một điểm. Nếu hình trùng khít hình ban đầu, điểm đó là tâm đối xứng.',
    'Quay nửa vòng là quay 180°, khác với gấp theo một đường. Tâm của đoạn thẳng là trung điểm. Tâm của hình bình hành là giao điểm hai đường chéo. Có tâm đối xứng chưa chắc có trục đối xứng.',
    'Cho hình bình hành ABCD có hai đường chéo cắt nhau ở O. Quay nửa vòng quanh O, đỉnh A và cạnh AB đi đâu?',
    'O là trung điểm của cả AC lẫn BD. Tìm ảnh từng đầu mút.', [
      'A đổi chỗ với C, B đổi chỗ với D. Vì thế đoạn AB trở thành đoạn CD.',
      'Hai cạnh AD và BC cũng đổi chỗ. Toàn bộ hình trùng với chính nó.'
    ], 'Một hình bình hành không phải hình chữ nhật hay hình thoi vẫn có tâm O, nhưng không có trục đối xứng.');

  lesson(24,9,'Thu thập và phân loại dữ liệu','Trước khi đếm, xác định mình hỏi ai, hỏi điều gì và mỗi người được chọn mấy lần.',
    'Dữ liệu số như chiều cao hay số buổi tập cho phép tính toán. Dữ liệu không phải số như tên môn học dùng để phân loại. Số áo chỉ là mã nhận biết; cộng số áo không cho biết có bao nhiêu cầu thủ. Tần số là số lần một giá trị xuất hiện.',
    'Có 20 bạn, mỗi bạn chọn một loại quả. Bảng ghi 5 táo, 8 cam, 4 chuối và 4 xoài. Có nên dùng ngay bảng này không?',
    'Đối chiếu tổng lượt chọn với số bạn. Nếu mỗi bạn được chọn hai loại thì sao?', [
      'Tổng ghi nhận là 5 + 8 + 4 + 4 = 21, nhiều hơn số bạn một lượt.',
      'Vì mỗi người chỉ chọn một loại nên cần kiểm tra phiếu gốc, tìm chỗ đếm trùng hoặc ghi sai. Không tự ý bớt một phiếu.'
    ], 'Nếu được chọn nhiều loại thì tổng 21 chưa chắc sai. Cần đọc quy định trước khi kết luận.');

  lesson(25,9,'Biểu đồ tranh','Đọc chú giải trước khi đếm hình. Một hình có thể đại diện cho nhiều đối tượng.',
    'Số lượng bằng số hình nhân với giá trị của một hình. Nửa hình ứng với nửa giá trị chú giải nếu biểu đồ có quy ước đó. Với đối tượng đếm từng chiếc, hãy chọn đơn vị sao cho không sinh ra nửa người hay nửa chiếc xe.',
    'Một hình quyển sách đại diện 4 cuốn. Lớp 6A có ba hình và nửa hình; 6B có hai hình. Hai lớp góp bao nhiêu cuốn?',
    'Nửa hình đại diện cho mấy cuốn? Tính riêng từng lớp.', [
      '6A góp 3 × 4 + 2 = 14 cuốn. 6B góp 2 × 4 = 8 cuốn.',
      'Tổng là 14 + 8 = 22 cuốn.'
    ], 'Năm hình nguyên và nửa hình ứng với 20 + 2 = 22 cuốn.');

  lesson(26,9,'Biểu đồ cột','Xác định giá trị của một khoảng chia rồi mới đọc chiều cao cột.',
    'Trục ngang thường ghi tên các nhóm. Trục đứng cho biết đơn vị và thang đo. Cột bắt đầu từ 0 cho phép so sánh số lượng bằng tỉ lệ chiều cao. Nếu trục bị cắt, hãy đọc con số thay vì đo bằng mắt.',
    'Ba lớp trồng cây, các cột cao lần lượt 5, 7, 4 ô. Mỗi ô biểu thị 2 cây. Lớp trồng nhiều nhất hơn lớp trồng ít nhất mấy cây?',
    'Tìm cột cao nhất, thấp nhất. Hiệu chiều cao đang tính theo ô hay theo cây?', [
      'Cột 7 ô ứng với 14 cây; cột 4 ô ứng với 8 cây.',
      'Chênh lệch 14 − 8 = 6 cây.'
    ], 'Tính theo số ô: (7 − 4) × 2 = 6 cây.');

  lesson(27,9,'Biểu đồ cột kép','Trong mỗi cặp cột, dùng chú giải để phân biệt hai nhóm cần so sánh.',
    'Hai cột cạnh nhau thường mô tả hai bộ dữ liệu của cùng một đối tượng trên cùng một thang đo. Muốn tìm mức tăng, lấy số sau trừ số trước. Muốn tìm tổng, cộng các cột của đúng nhóm.',
    'Năm trước, lớp 6A và 6B trồng lần lượt 10 và 14 cây. Năm nay hai lớp trồng 16 và 18 cây. Lớp nào tăng nhiều hơn?',
    'Cột cao nhất năm nay có nhất thiết là lớp tăng nhiều nhất không?', [
      '6A tăng 16 − 10 = 6 cây. 6B tăng 18 − 14 = 4 cây.',
      '6A tăng nhiều hơn 6B là 2 cây dù năm nay trồng ít cây hơn.'
    ], 'Hai lớp tăng tổng cộng 10 cây: từ 24 lên 34.');

  lesson(28,6,'Phân số và tính chất cơ bản','Một phân số biểu diễn một phép chia. Có thể đổi cách chia phần mà vẫn giữ cùng một lượng.',
    r`Phân số \(a/b\) có tử và mẫu là số nguyên, mẫu khác 0. Nhân cả tử và mẫu với cùng một số nguyên khác 0 hoặc chia cả hai cho cùng một ước chung khác 0 thì giá trị không đổi. Có thể chuyển dấu âm của mẫu lên tử.`,
    r`Viết \(\frac{2}{-5}\) thành phân số có mẫu 15.`,
    'Từ −5 tới 15, em phải nhân với số nào? Tử cũng phải nhân đúng số đó.', [
      r`\((-5)\cdot(-3)=15\). Nhân tử với −3 được \(2\cdot(-3)=-6\).`,
      r`Vậy \(\frac{2}{-5}=\frac{-6}{15}\).`
    ], r`Nhân chéo: \(2\cdot15=(-5)\cdot(-6)=30\).`);

  lesson(29,6,'Rút gọn phân số và phân số tối giản','Tìm số chia chung của tử và mẫu, rồi chia cả hai cho cùng số ấy.',
    r`Với mẫu dương, một phân số tối giản khi ƯCLN của giá trị tuyệt đối của tử và mẫu bằng 1. Chia cả hai cho ƯCLN sẽ rút gọn trong một bước. Tử và mẫu không nhất thiết đều là số nguyên tố.`,
    r`Rút gọn \(\frac{-36}{48}\).`,
    'Tìm ƯCLN của 36 và 48, giữ dấu âm cho kết quả.', [
      '36 = 12 × 3 và 48 = 12 × 4. Hai số 3 và 4 không có ước chung dương nào lớn hơn 1.',
      r`Chia cả hai cho 12 được \(-3/4\).`
    ], 'Nhân lại tử và mẫu với 12 thu được phân số ban đầu. Chỉ chia một trong hai số sẽ làm đổi giá trị.');

  lesson(30,6,'Quy đồng mẫu số nhiều phân số','Chọn cùng một đơn vị phần để có thể cộng, trừ và so sánh.',
    'Đưa các mẫu về số dương. Chọn một bội chung dương của các mẫu, thường dùng BCNN. Với mỗi phân số, lấy mẫu chung chia cho mẫu cũ để tìm thừa số phụ; nhân cả tử và mẫu với thừa số đó.',
    r`Quy đồng \(\frac14,\frac16,\frac18\) với mẫu chung dương nhỏ nhất.`,
    'Tìm số nhỏ nhất khác 0 chia hết cho 4, 6 và 8.', [
      'BCNN(4, 6, 8) = 24. Ba thừa số phụ lần lượt là 6, 4, 3.',
      r`Ba phân số tương ứng là \(\frac6{24},\frac4{24},\frac3{24}\).`
    ], 'Trong ba phân số cùng tử 1, phân số có mẫu nhỏ nhất là lớn nhất. Tử 6 ở kết quả đầu phù hợp điều đó.');

  lesson(31,6,'So sánh phân số','Cùng một cái bánh, chia thành các phần bằng nhau rồi so số phần được lấy.',
    'Với cùng mẫu dương, tử lớn hơn cho phân số lớn hơn. Khi khác mẫu, có thể quy đồng hoặc so với một mốc như 0, 1/2, 1. Khi đổi từ hai số dương sang hai số đối của chúng, thứ tự đảo lại.',
    r`So sánh \(\frac56\) và \(\frac78\) mà không dùng số thập phân.`,
    'Mỗi phân số còn thiếu bao nhiêu để bằng 1?', [
      r`Phân số thứ nhất thiếu \(1/6\), phân số thứ hai thiếu \(1/8\).`,
      r`Vì \(1/6>1/8\), phân số thứ nhất thiếu nhiều hơn. Vậy \(5/6 < 7/8\).`
    ], r`Quy đồng mẫu 24 được \(20/24 < 21/24\).`);

  lesson(32,6,'Hỗn số và số thập phân','Mỗi đơn vị nguyên có thể tách thành nhiều phần cùng mẫu với phần lẻ.',
    r`Với hỗn số dương \(a\frac bc\), ta có \(a\frac bc=a+b/c=(ac+b)/c\). Đổi ngược lại bằng phép chia có dư. Muốn viết thành số thập phân hữu hạn, thử đưa mẫu về 10, 100, 1 000, …`,
    r`Đổi \(2\frac34\) ra phân số và số thập phân.`,
    'Có bao nhiêu phần tư trong hai đơn vị nguyên?', [
      'Hai đơn vị là 8 phần tư. Thêm 3 phần tư được 11/4.',
      r`Nhân tử và mẫu với 25: \(11/4=275/100=2{,}75\).`
    ], '11 : 4 được 2 dư 3, trở lại đúng hỗn số ban đầu.');

  lesson(33,6,'Phép cộng phân số','Trước khi cộng số phần, phải chắc chắn các phần có cùng kích thước.',
    r`Với mẫu dương m, \(\frac am+\frac bm=\frac{a+b}{m}\). Khi khác mẫu, hãy quy đồng trước. Không cộng mẫu số.`,
    r`Một nhóm đọc \(1/3\) cuốn sách buổi sáng và thêm \(1/4\) cuốn ấy buổi chiều. Nhóm đọc được bao nhiêu phần cuốn sách?`,
    'Thử chia cả cuốn thành 12 phần bằng nhau.', [
      r`Buổi sáng đọc \(4/12\) cuốn, buổi chiều đọc \(3/12\) cuốn.`,
      r`Cộng số phần: \((4+3)/12=7/12\) cuốn.`
    ], '7/12 lớn hơn từng phần riêng và nhỏ hơn 1. Nếu ra 2/7 thì kết quả lại nhỏ hơn 1/3, không hợp lí.');

  lesson(34,6,'Phép trừ phân số','Trừ một phân số là cộng với phân số đối của nó.',
    r`Hai phân số cùng mẫu dương thì trừ tử và giữ mẫu. Nếu khác mẫu, quy đồng trước. Số đối của \(a/b\) là \((-a)/b\).`,
    r`Tính \(\frac38-\frac34\).`,
    'Phần bị bớt lớn hơn phần có ban đầu. Em dự đoán kết quả mang dấu gì?', [
      r`Đổi \(3/4=6/8\).`,
      r`Hiệu bằng \((3-6)/8=-3/8\).`
    ], 'Cộng lại: −3/8 + 6/8 = 3/8.');

  lesson(35,6,'Phép nhân phân số','Tìm một phần của một phần bằng phép nhân.',
    r`Nhân tử với tử, mẫu với mẫu: \(\frac ab\cdot\frac cd=\frac{ac}{bd}\), với b, d khác 0. Có thể rút gọn thừa số chung giữa tử và mẫu trước khi nhân.`,
    'Vườn có 3/5 diện tích trồng rau. Trong phần rau, 2/3 dành trồng cải. Cải chiếm bao nhiêu phần cả vườn?',
    'Chia vườn thành 5 cột và 3 hàng bằng nhau. Tô 3 cột, rồi giữ 2 hàng trong phần đó.', [
      'Cả vườn có 15 ô bằng nhau. Phần cải chiếm 3 × 2 = 6 ô.',
      r`Do đó \(\frac35\cdot\frac23=\frac6{15}=\frac25\).`
    ], '2/5 nhỏ hơn 3/5 vì phần cải chỉ là một phần diện tích rau.');

  lesson(36,6,'Phép chia phân số','Đếm xem một lượng chứa được bao nhiêu phần bằng số chia.',
    r`Chia cho một phân số khác 0 là nhân với nghịch đảo của <strong>số chia</strong>. Với b, c, d khác 0: \(\frac ab:\frac cd=\frac ab\cdot\frac dc\).`,
    r`Có \(2\frac12\) lít nước. Rót vào các bình, mỗi bình \(5/4\) lít. Được mấy bình đầy?`,
    'Đổi hỗn số ra phân số. Phân số nào phải đảo?', [
      r`Có \(5/2\) lít. Số bình là \(\frac52:\frac54\).`,
      r`Nhân với \(4/5\), được \(\frac52\cdot\frac45=2\) bình.`
    ], 'Hai bình chứa 2 × 5/4 = 5/2 lít, vừa đủ.');

  lesson(37,6,'Tính giá trị biểu thức có phân số','Xác định phép tính cuối cùng để biết cần hoàn thành phần nào trước.',
    'Dấu ngoặc ưu tiên trước, sau đó nhân chia rồi cộng trừ. Với một phép chia cho cả tổng, tính tổng xong mới lấy nghịch đảo. Chỉ rút gọn thừa số chung của tích, không gạch bỏ qua dấu cộng.',
    r`Tính \(\frac45:\left(\frac12+\frac13\right)\).`,
    'Mẫu chung nhỏ nhất của 2 và 3 là bao nhiêu? Hãy tính cả ngoặc trước.', [
      r`Trong ngoặc được \(3/6+2/6=5/6\).`,
      r`Vậy \(\frac45:\frac56=\frac45\cdot\frac65=\frac{24}{25}\).`
    ], 'Nhân 24/25 với 5/6 thu lại 4/5.');

  lesson(38,7,'Số thập phân','Mỗi vị trí sau dấu phẩy cho biết phần mười, phần trăm, phần nghìn, …',
    'Giữ các chữ số 0 ngay sau dấu phẩy nếu sau chúng còn chữ số khác 0. Có thể thêm hoặc bỏ các chữ số 0 ở tận cùng phần thập phân. Hai số đối nhau chỉ khác dấu nếu khác 0.',
    'Đọc số 8,025 rồi viết thành phân số có mẫu 1 000.',
    'Sau dấu phẩy có mấy chữ số? Chữ số 2 ở hàng nào?', [
      'Đọc từng chữ số sau dấu phẩy: tám phẩy không hai năm. Số 2 chỉ hai phần trăm, số 5 chỉ năm phần nghìn.',
      r`\(8{,}025=8+25/1000=8025/1000\).`
    ], '8,025 nhỏ hơn 8,1. Bỏ chữ số 0 ở giữa sẽ thành 8,25 và làm đổi giá trị.');

  lesson(39,7,'So sánh số thập phân','So phần nguyên, sau đó so từng hàng thập phân từ trái sang phải.',
    'Có thể thêm số 0 vào cuối phần thập phân để hai số có cùng số chữ số sau dấu phẩy. Với hai số âm, số có phần giá trị tuyệt đối nhỏ hơn lại lớn hơn.',
    'Xếp 2,3; 2,03; 2,30; 2,003 theo thứ tự từ bé đến lớn.',
    'Viết cả bốn số với ba chữ số sau dấu phẩy.', [
      'Ta có 2,300; 2,030; 2,300; 2,003. Phần nguyên đều là 2.',
      'So 003, 030 và 300, suy ra 2,003 < 2,03 < 2,3 = 2,30.'
    ], '2,3 và 2,30 biểu diễn cùng một điểm trên trục số, không có số nào trong hai cách viết này lớn hơn.');

  lesson(40,7,'Cộng, trừ số thập phân','Đặt dấu phẩy thẳng cột để cộng trừ đúng các hàng cùng giá trị.',
    'Có thể thêm số 0 ở cuối phần thập phân rồi làm như với số tự nhiên. Với số âm, dùng quy tắc dấu như khi cộng trừ số nguyên.',
    'Một cuộn dây dài 6,4 m. Cắt đi 2,75 m, còn lại bao nhiêu mét?',
    'Đổi cả hai độ dài về xentimét hoặc viết 6,4 thành 6,40.', [
      '6,4 m = 640 cm, còn 2,75 m = 275 cm.',
      '640 − 275 = 365 cm, tức 3,65 m.'
    ], '3,65 + 2,75 = 6,40 m, đúng độ dài ban đầu.');

  lesson(41,7,'Nhân số thập phân','Nhân hai độ lớn như số tự nhiên rồi đặt lại dấu phẩy và xác định dấu của tích.',
    'Tổng số chữ số sau dấu phẩy của hai thừa số cho biết cần tách bao nhiêu chữ số từ phải sang trái trong tích trước khi rút gọn các số 0 cuối. Hai thừa số khác dấu cho tích âm.',
    'Một tấm bìa hình chữ nhật dài 2,5 m, rộng 1,2 m. Diện tích là bao nhiêu?',
    'Nhân 25 với 12. Khi bỏ hai dấu phẩy, mỗi số đã được nhân với 10.', [
      '25 × 12 = 300. Tích tạm lớn gấp 100 lần tích cần tìm.',
      'Chia 300 cho 100 được 3,00. Diện tích là 3 m².'
    ], '2,5 × 1,2 = 2,5 × (1 + 0,2) = 2,5 + 0,5 = 3.');

  lesson(42,7,'Chia số thập phân','Nhân cả số bị chia lẫn số chia với cùng một lũy thừa của 10 để số chia thành số nguyên.',
    'Thương không đổi khi cùng nhân hai số với 10, 100, … Điều kiện: số chia khác 0. Đếm chữ số thập phân của số chia để biết cần dời cả hai dấu phẩy bao nhiêu hàng.',
    'Chia đều 5,4 lít nước vào các cốc 0,09 lít. Có bao nhiêu cốc đầy?',
    'Làm cho 0,09 thành số tự nhiên. Cần nhân số bị chia với cùng hệ số.', [
      'Nhân cả hai số với 100, phép tính thành 540 : 9.',
      'Được 60 cốc. Không phải 6 cốc vì 5,4 × 100 = 540.'
    ], '60 × 0,09 = 5,4 lít.');

  lesson(43,7,'Tỉ số phần trăm','Xác định đại lượng nào đóng vai trò 100% trước khi tính.',
    r`Kí hiệu \(p\%\) nghĩa là \(p/100\). Tìm p% của một lượng thì nhân với \(p/100\). Khi biết một phần và muốn tìm toàn bộ, chia phần đã biết cho tỉ số tương ứng khác 0.`,
    'Một ba lô giảm giá 20%, khách trả 240 nghìn đồng. Giá ban đầu là bao nhiêu?',
    '240 nghìn là phần tiền đã trả, không phải phần giảm. Khách trả mấy phần trăm?', [
      'Giá ban đầu ứng với 100%. Sau giảm còn 100% − 20% = 80%.',
      '80% giá ban đầu là 240 nghìn, nên 1% là 3 nghìn. Giá ban đầu là 300 nghìn đồng.'
    ], '20% của 300 nghìn là 60 nghìn. Lấy 300 trừ 60 thu lại 240 nghìn.');

  lesson(44,3,'Quy tắc dấu ngoặc','Dấu trừ đứng trước ngoặc tác động đến tất cả số hạng trong ngoặc.',
    r`Bỏ ngoặc có dấu cộng phía trước thì giữ các dấu bên trong. Khi có dấu trừ phía trước, đổi dấu từng số hạng: \(a-(b-c)=a-b+c\). Có thể giữ nguyên ngoặc và tính bên trong trước để kiểm tra.`,
    'Tính nhanh 125 − (25 − 17) − 17.', 'Mở ngoặc sao cho hai số 17 triệt tiêu nhau.', [
      'Dấu trừ trước ngoặc làm +25 thành −25 và −17 thành +17.',
      '125 − 25 + 17 − 17 = 100.'
    ], 'Tính trong ngoặc trước: 25 − 17 = 8. Sau đó 125 − 8 − 17 = 100.');

  lesson(45,3,'Nhân hai số nguyên','Xét dấu trước, rồi nhân hai độ lớn. Dùng tính phân phối để giải thích dấu của tích.',
    r`Hai số khác 0 cùng dấu cho tích dương, khác dấu cho tích âm. Mọi số nhân với 0 đều bằng 0. Tính phân phối: \(a(b+c)=ab+ac\). Chẳng hạn \(7\cdot12+7\cdot8=7(12+8)\).`,
    'Vì sao (−3) × (−4) lại bằng 12?', 'Bắt đầu từ (−3) × 0. Viết 0 thành 4 + (−4).', [
      'Theo tính phân phối, 0 = (−3) × 4 + (−3) × (−4).',
      'Tích đầu bằng −12. Để tổng bằng 0, tích còn lại phải bằng 12.'
    ], 'Với nhiều thừa số khác 0, ghép từng cặp âm. Số thừa số âm chẵn cho tích dương, lẻ cho tích âm.');

  lesson(46,3,'Chia hết, ước và bội trong tập số nguyên','Phép chia hết trong ℤ có thể cho thương âm. Ước nguyên của một số khác 0 đi theo từng cặp đối nhau.',
    r`Với \(a,b\in\mathbb Z\) và \(b\ne0\), nếu có số nguyên q để \(a=bq\) thì a chia hết cho b. Hai số khác 0 cùng dấu cho thương dương, khác dấu cho thương âm. Không thể chia cho 0.`,
    'Tìm tất cả các ước nguyên của −12.', 'Tìm các cặp thừa số dương của 12 trước, rồi xét cả hai dấu.', [
      'Ba cặp là 1 và 12; 2 và 6; 3 và 4. Có 6 ước dương.',
      'Mỗi số đối cũng là ước. Danh sách là −12, −6, −4, −3, −2, −1, 1, 2, 3, 4, 6, 12.'
    ], 'Chẳng hạn (−12) : 3 = −4 và (−12) : (−3) = 4. Cả hai thương đều là số nguyên.');

  lesson(47,4,'Hình thang cân và diện tích hình ghép','Hai đáy song song, chiều cao là khoảng cách vuông góc giữa hai đáy.',
    'Hình thang cân có hai góc kề một đáy bằng nhau, hai cạnh bên bằng nhau và hai đường chéo bằng nhau. Ghép hai hình thang bằng nhau thành hình bình hành có đáy bằng tổng hai đáy cũ, chiều cao không đổi.',
    'Bồn hoa hình thang cân có hai đáy dài 10 m và 4 m, cao 4 m, hai cạnh bên đều 5 m. Tính diện tích và chu vi.',
    'Để tính diện tích, tưởng tượng ghép thêm một bản sao quay nửa vòng.', [
      'Hai bồn ghép lại có diện tích (10 + 4) × 4 = 56 m². Một bồn rộng 28 m².',
      'Chu vi dùng bốn cạnh thật: 10 + 4 + 5 + 5 = 24 m.'
    ], 'Không dùng cạnh bên 5 m thay cho chiều cao 4 m. Đơn vị diện tích là mét vuông, chu vi là mét.');

  lesson(48,6,'Tìm một phần và tìm số ban đầu','Nhìn xem đề đã cho toàn bộ hay mới cho một phần.',
    r`Tìm \(a/b\) của N thì nhân N với \(a/b\). Ngược lại, nếu \(a/b\) của N là M và phân số khác 0 thì \(N=M:(a/b)\). Có thể vẽ b ô bằng nhau rồi tìm giá trị một ô.`,
    'Một lớp có 18 bạn tham gia câu lạc bộ, chiếm 3/5 sĩ số lớp. Lớp có bao nhiêu học sinh?',
    '18 bạn tương ứng 3 ô hay 5 ô? Tìm số bạn của một ô.', [
      'Ba ô có 18 bạn nên mỗi ô có 18 : 3 = 6 bạn.',
      'Toàn bộ 5 ô có 6 × 5 = 30 bạn.'
    ], '3/5 của 30 là 18. Nếu lấy 3/5 của 18 thì đang tính nhầm chiều.');

  lesson(49,7,'Ước lượng và làm tròn số thập phân','Xác định hàng cần giữ, nhìn đúng một chữ số ngay bên phải hàng đó.',
    'Nếu chữ số ngay sau hàng cần giữ từ 5 đến 9 thì tăng chữ số cuối được giữ thêm 1, có nhớ khi cần. Nếu từ 0 đến 4 thì giữ nguyên. Với số âm, làm tròn độ lớn rồi đặt lại dấu âm. Không làm tròn liên tiếp qua từng hàng.',
    'Làm tròn 2,449 đến hàng phần mười. Vì sao không nên làm tròn đến hàng phần trăm trước?',
    'Chữ số quyết định ở đây là chữ số thứ hai sau dấu phẩy.', [
      'Hàng phần trăm là 4 nên giữ nguyên hàng phần mười. Kết quả là 2,4.',
      'Nếu làm tròn qua 2,45 rồi làm tròn tiếp, em sẽ được 2,5, khác với làm tròn trực tiếp.'
    ], '2,449 cách 2,4 là 0,049 và cách 2,5 là 0,051. Nó gần 2,4 hơn.');

  lesson(50,7,'Tỉ số của hai đại lượng','Đổi hai số đo về cùng đơn vị rồi chia theo đúng thứ tự câu hỏi.',
    r`Tỉ số của a và b với \(b\ne0\) là \(a:b=a/b\). Khi so sánh hai độ dài, hai khối lượng hoặc hai thời gian, đổi về cùng đơn vị trước. Đảo thứ tự thường làm thay đổi kết quả.`,
    'Trên sơ đồ, đoạn đường dài 4 cm. Ngoài thực tế nó dài 80 m. Tỉ số độ dài trên sơ đồ so với thực tế bằng bao nhiêu?',
    'Đổi mét ra xentimét. Độ dài nào đặt ở tử?', [
      '80 m = 8 000 cm. Tỉ số cần tìm là 4 : 8 000.',
      'Rút gọn được 1 : 2 000. Trên sơ đồ, 1 cm biểu thị 2 000 cm, tức 20 m.'
    ], 'Bốn lần 20 m là 80 m. Tỉ số không kèm đơn vị.');

  lesson(51,8,'Điểm và đường thẳng','Điểm đánh dấu một vị trí. Đường thẳng kéo dài mãi về cả hai phía.',
    r`Dùng chữ in hoa A, B, C để đặt tên điểm; dùng chữ thường d hoặc hai điểm phân biệt để đặt tên đường thẳng. Nếu A thuộc d, viết \(A\in d\). Qua hai điểm phân biệt có đúng một đường thẳng.`,
    'Hai điểm A, B thuộc d; C không thuộc d. Đường thẳng AB và BA có khác nhau không? Có thể kẻ qua A, B một đường khác d không?',
    'Đặt cạnh thước qua cả A và B. Đảo đầu thước có làm đổi đường kẻ không?', [
      'AB và BA cùng là đường thẳng qua hai điểm A, B. Tên gọi đảo thứ tự nhưng đường không đổi.',
      'Đã có đường d qua cả hai, nên không thể có đường thẳng thứ hai qua chúng.'
    ], 'Qua A một mình có thể kẻ nhiều đường. Cần hai điểm phân biệt để xác định duy nhất một đường thẳng.');

  lesson(52,8,'Ba điểm thẳng hàng và vị trí hai đường thẳng','Ba điểm thẳng hàng nếu có một đường thẳng đi qua cả ba.',
    'Trong ba điểm phân biệt thẳng hàng, có đúng một điểm nằm giữa hai điểm kia. Trong mặt phẳng, hai đường thẳng phân biệt có một điểm chung thì cắt nhau, không có điểm chung thì song song.',
    'A, B, C thẳng hàng theo thứ tự ấy; D ở ngoài đường thẳng AB. Hai đường AC và BD cắt nhau ở đâu?',
    'Điểm nào vừa nằm trên AC vừa có mặt trong tên đường BD?', [
      'Vì B nằm giữa A và C nên B thuộc đường AC. B cũng thuộc đường BD.',
      'D không thuộc AC nên hai đường là phân biệt. Chúng cắt nhau tại B.'
    ], 'Nếu D cũng thuộc AC và khác B, BD sẽ trùng AC, không còn là hai đường phân biệt.');

  lesson(53,8,'Tia và hai tia đối nhau','Tia có một gốc và kéo dài mãi theo một hướng. Khi đọc tên tia, đọc gốc trước.',
    'Tia AB có gốc A và đi qua B. Hai tia đối nhau phải cùng gốc và hợp thành một đường thẳng. Hai tia cùng gốc đi theo cùng một hướng thì trùng nhau.',
    'A, O, B, C thẳng hàng theo thứ tự đó. So sánh tia OB với tia OC và tia OA.',
    'Đặt ngón tay ở O, sau đó chỉ về từng điểm. Hướng chỉ có thay đổi không?', [
      'B và C cùng phía đối với O, nên hai tia OB và OC trùng nhau.',
      'A ở phía còn lại. Hai tia OA và OB cùng gốc O và tạo thành đường thẳng nên đối nhau.'
    ], 'Hai tia AB và BA không phải hai tia đối nhau vì không cùng gốc.');

  lesson(54,8,'Đoạn thẳng và độ dài đoạn thẳng','Đoạn AB gồm hai đầu mút A, B và tất cả các điểm nằm giữa chúng.',
    r`Nếu M nằm giữa A và B thì \(AM+MB=AB\). Đổi về cùng đơn vị trước khi cộng. Khi đo bằng thước không đặt ở vạch 0, lấy số ở vạch cuối trừ số ở vạch đầu.`,
    'A và B ở vạch 2 cm và 11 cm của thước. M ở vạch 6 cm. Tính AM, MB và AB.',
    'Các vạch cho biết vị trí. Muốn tính độ dài, lấy hiệu hai vị trí.', [
      'AM = 6 − 2 = 4 cm, MB = 11 − 6 = 5 cm.',
      'AB = 11 − 2 = 9 cm. M ở giữa hai đầu mút nên cũng có AB = 4 + 5 = 9 cm.'
    ], 'Không đọc AB là 11 cm vì A không đặt ở vạch 0.');

  lesson(55,8,'Trung điểm của đoạn thẳng','Trung điểm cần đủ hai điều kiện: nằm giữa và cách đều hai đầu mút.',
    r`M là trung điểm AB nếu M nằm giữa A, B và \(MA=MB\). Khi đó \(MA=MB=AB/2\). Chỉ cách đều hai đầu mút mà không thuộc đoạn thì chưa đủ.`,
    'AB dài 10 cm. M thuộc đoạn AB, AM = 4 cm. Dịch M về phía nào, bao xa để được trung điểm?',
    'Tìm vị trí chính giữa tính từ A. So sánh với 4 cm hiện có.', [
      'Trung điểm cách A một đoạn 10 : 2 = 5 cm.',
      'Mới đi 4 cm từ A, cần đi thêm 1 cm về phía B.'
    ], 'Ở vị trí mới, khoảng cách tới B cũng là 10 − 5 = 5 cm.');

  lesson(56,8,'Góc và các loại góc','Hai tia chung gốc tạo thành một góc. Gốc chung là đỉnh, hai tia là hai cạnh.',
    r`Khi viết \(\widehat{AOB}\), chữ ở giữa là đỉnh O. Góc nhọn lớn hơn 0° và nhỏ hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và nhỏ hơn 180°, góc bẹt bằng 180°.`,
    'Trên mặt đồng hồ lúc đúng 4 giờ, góc nhỏ giữa hai kim có số đo bao nhiêu? Thuộc loại góc nào?',
    'Một vòng có 360° chia thành 12 khoảng bằng nhau. Hai kim cách nhau mấy khoảng?', [
      'Mỗi khoảng ứng với 360° : 12 = 30°. Lúc 4 giờ, kim phút chỉ 12 và kim giờ chỉ 4.',
      'Góc nhỏ gồm 4 khoảng, bằng 4 × 30° = 120°. Đây là góc tù.'
    ], 'Ở 3 giờ hai kim vuông góc. Góc nhỏ lúc 4 giờ lớn hơn góc vuông nhưng chưa tới góc bẹt.');

  lesson(57,8,'Đo góc và vẽ góc bằng thước đo độ','Đặt tâm thước đúng đỉnh, lấy cạnh thứ nhất làm mốc 0° rồi đọc theo đúng dãy số.',
    'Thước bán nguyệt có hai dãy số đi ngược nhau. Chọn dãy bắt đầu ở 0° trên cạnh đã đặt. Một điểm nằm bên trong góc nhỏ hơn góc bẹt khi tia từ đỉnh qua điểm ấy nằm giữa hai cạnh, không trùng cạnh nào.',
    'Tia Ox hướng sang phải. Cạnh Oy đi qua vạch ghi hai số 60 và 120. Góc xOy là góc tù. Đọc số nào?',
    'Chọn dãy có mốc 0 ở bên phải và ước lượng độ mở trước khi đọc.', [
      'Góc tù lớn hơn 90°, nên không thể bằng 60°.',
      'Đọc 120° theo dãy bắt đầu tại cạnh Ox. Muốn vẽ lại, đánh dấu vạch 120° rồi kẻ tia từ O qua dấu đó.'
    ], 'Thử thanh trượt từ 60° sang 120°. Hai góc mở về hai phía khác nhau so với tia 90°.');

  lesson(58,9,'Kết quả có thể xảy ra và xác suất thực nghiệm','Ghi kết quả sau từng lần thử, rồi so số lần sự kiện xảy ra với tổng số lần thử.',
    'Một lần tung đồng xu có thể được mặt sấp hoặc mặt ngửa. Với n lần thử, n khác 0, nếu sự kiện xảy ra k lần thì xác suất thực nghiệm là k/n. Giá trị này phụ thuộc vào kết quả đã quan sát và có thể thay đổi khi thử thêm.',
    'Sau 10 lần tung có 6 lần ngửa. Tung thêm 5 lần, có 2 lần ngửa. Tính xác suất thực nghiệm của mặt ngửa sau cả hai lượt.',
    'Cộng số lần ngửa và tổng số lần tung riêng biệt. Có nên lấy trung bình hai phân số không?', [
      'Có tổng cộng 6 + 2 = 8 lần ngửa trong 10 + 5 = 15 lần tung.',
      'Xác suất thực nghiệm là 8/15. Hai lượt dài khác nhau nên không lấy trung bình cộng của 6/10 và 2/5.'
    ], 'Có 7 lần sấp; 8/15 + 7/15 = 1. Kết quả này không dự đoán chắc chắn lần tung tiếp theo.');

  return [...items, ...G6_REVIEWS].sort((a,b) => a.chapter-b.chapter || a.num-b.num);
})();

{
  const course = COURSES.find(c => c.id === '6');
  course.subtitle = '9 chương · 58 bài học, 8 bài ôn tập và đề cuối học kỳ I';
  course.blurb = 'Từ số tự nhiên đến hình học và xác suất thực nghiệm. Có hình minh họa, ví dụ và bài tự kiểm tra.';
  course.lessons = G6_LESSONS;
}
