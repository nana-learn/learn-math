// One neutral heading, first step and main lesson per printed group. Both
// directions of the revision links use this same plan, including code changes.
function grade7Guide(slug,code) {
  const item=(label,n,hint)=>[label,hint,n];
  const first=(n,hint)=>item('Trắc nghiệm · Câu 1–4',n,hint);
  const second=(n,hint)=>item('Trắc nghiệm · Câu 5–8',n,hint);
  const group='Đọc dấu trước từng hạng tử. Tìm hai phân số cùng mẫu hoặc hai tích có thừa số chung trước khi quy đồng.';
  const isolate='Tách phần chứa x bằng phép tính ngược. Nếu còn giá trị tuyệt đối, xét dấu của vế kia trước khi chia trường hợp.';
  const parts='Đặt một phần bằng k, viết từng đại lượng theo k. Đề cho tổng hay hiệu? Dùng đúng phép tính ấy với số phần.';
  const angles='Chỉ rõ hai đường cần xét và đường cắt chúng. Đánh dấu góc đồng vị hoặc so le trong, rồi mới dùng quan hệ song song.';
  const roots='Phân biệt căn bậc hai số học với hai nghiệm của phương trình bình phương. Xét xem số dưới dấu căn có là số chính phương không.';
  const negative='Giữ nguyên dấu của từng số khi chuyển vế. Thử lại bằng cách thay vào cả hai vế của phương trình gốc.';
  const rounding='Xác định hàng cần giữ, nhìn đúng một chữ số ngay sau hàng ấy. Không làm tròn qua nhiều bước.';
  const bisect='Xác định góc lớn do hai tia ngoài cùng tạo nên. Chỉ chia đôi khi đã biết tia ở giữa là phân giác.';
  const volume='Đổi các kích thước về cùng đơn vị. Lấy diện tích đáy nhân chiều cao; đơn vị thể tích có số mũ nào?';
  const discount='Tính số tiền còn lại sau lần thay đổi đầu tiên. Lần sau, phần trăm được tính trên giá ban đầu hay giá vừa cập nhật?';
  const common='Đặt các tỉ số bằng k. Biểu diễn các ẩn theo k, giữ nguyên dấu của từng hiệu và chưa vội chia cho biểu thức có thể bằng 0.';
  switch (slug) {
    case 'ly-son': return [
      first(7,'Vẽ các tập số tự nhiên, số nguyên, số hữu tỉ nằm trong tập số thực. Phần nào còn ở ngoài tập hữu tỉ?'),
      item('Đúng sai · Câu 5–8',20,'Kiểm tra tỉ lệ thức bằng hai tích chéo. Với hai góc, phân biệt tổng bằng 180° và có thêm một cạnh chung, hai cạnh kia đối nhau.'),
      item('Bài 1.1',6,'Rút gọn các căn có thể tính chính xác trước. Với số còn lại, chỉ làm tròn ở bước cuối.'),
      item('Bài 1.2',7,'Xếp thành hai nhóm theo dấu. Trong hai số âm, số nào xa 0 hơn lại nằm ở bên nào?'),
      item('Bài 2',2,group),item('Bài 3',4,isolate),item('Bài 4',21,parts),
      item('Bài 5.1',37,'Dùng đường cao của tam giác khi tính diện tích đáy. Chiều cao lăng trụ là khoảng cách giữa hai đáy, không phải đoạn vừa dùng.'),
      item('Bài 5.2',9,angles),item('Bài 6',22,'Viết tổng và hiệu theo cùng hệ số. Cộng hai đẳng thức sẽ loại được ẩn nào?'),
    ];
    case 'ngo-gia-tu': return [
      first(10,'Quan sát vị trí hai góc so với cát tuyến. Cùng vị trí ở hai giao điểm hay kề nhau tại một giao điểm?'),second(5,rounding),
      item('Bài 1',2,group),item('Bài 2',4,negative),item('Bài 3',21,parts),
      item('Bài 4',9,'Tìm hai góc đồng vị bằng nhau trước. Nếu một đường vuông góc với một trong hai đường song song, điều gì xảy ra ở giao điểm còn lại?'),
      item('Bài 5',24,'Tách tử số thành một bội của mẫu cộng phần dư. Muốn biểu thức nguyên, mẫu phải là ước của số nào? Xét cả ước âm.'),
    ];
    case 'hat-mon': return [
      item('Trắc nghiệm · Câu 1–8',6,roots),item('Trắc nghiệm · Câu 9–12',8,bisect),
      item('Câu 13',18,'Ghép mỗi kiểu nét với chú giải. Khối lượng đã cho ứng với một phần hay cả hình tròn?'),
      item('Câu 14',12,'Trong tam giác vuông, hai góc nhọn có tổng bao nhiêu? Tìm góc cần chia trước khi dùng tia phân giác.'),
      item('Câu 15',2,'Vẽ hai đoạn ống chồng lên nhau. Phần nối đã được đếm bao nhiêu lần trong tổng hai chiều dài?'),
      item('Bài 1',2,group),item('Bài 2a',4,'Đổi phép trừ một số âm thành phép cộng số đối. Sau đó đưa các số đã biết về cùng một vế.'),
      item('Bài 2b',19,'Lập bảng đếm theo từng mức cân nặng, kiểm tra tổng rồi mới chấm các điểm và nối theo thứ tự.'),
      item('Bài 3',15,'Tìm cạnh huyền của mỗi tam giác vuông và một cặp góc nhọn bằng nhau. Sau đó xét các góc ở đáy của hai tam giác cân.'),
      item('Bài 4',3,'Thử ghép ba lũy thừa liên tiếp, rồi thử nhóm bốn số hạng. Kiểm tra xem 2022 số hạng chia đều được cho từng cỡ nhóm không.'),
    ];
    case 'nguyen-binh-khiem': return [
      first(6,roots),second(5,rounding),item('Bài 1',2,group),item('Bài 2',4,negative),
      item('Bài 3',21,'Khoanh tên hai bạn có tổng đã biết. Chỉ cộng số phần của đúng hai bạn đó khi tính giá trị một phần.'),
      item('Bài 4.1',8,'Nếu thay cả hai tia bằng các tia đối thì được góc nào? Nếu chỉ thay một tia thì sao?'),
      item('Bài 4.2',10,angles),item('Bài 5.1',2,discount),
      item('Bài 5.2',21,'Biểu diễn ba ẩn theo cùng k. Tìm lũy thừa của k xuất hiện ở cả tử và mẫu, rồi kiểm tra khi nào được khử.'),
    ];
    case 'giang-bien': return [
      first(7,'Phân loại số hữu tỉ và số vô tỉ trước. Kiểm tra đề hỏi phát biểu đúng hay phát biểu sai.'),
      second(8,'Nhận diện hai tia đối nhau. Góc kề bù và góc đối đỉnh có cùng cách tính không?'),
      item('Bài 1',5,rounding),item('Bài 2',2,group),item('Bài 3',4,isolate),item('Bài 4',21,parts),
      item('Bài 5.1',36,volume),item('Bài 5.2',10,angles),
      item('Bài 6',22,code==='1'?'Mỗi ngọn nến mất đều một phần chiều cao ban đầu trong mỗi giờ. So sánh phần còn lại sau 3 giờ, không so phần đã cháy.':'Hai chiều cao còn lại sau 2 giờ bằng nhau. Với từng ngọn nến, tính thời gian còn cháy chia cho tổng thời gian cháy.'),
    ];
    case 'do-ngoc-du': return [
      first(5,'Xem dãy thập phân dừng lại hay có một khối chữ số trong ngoặc lặp mãi.'),second(13,'Muốn dùng cạnh – góc – cạnh, xác định hai cạnh tạo nên góc đã biết.'),
      item('Bài 1',4,'Tính riêng các lũy thừa và biểu thức trong ngoặc. Dùng dấu ngoặc để giữ đúng dấu khi trừ.'),item('Bài 2',4,isolate),
      item('Bài 3',18,'Kiểm tra chú giải biểu đồ rồi nhân tỉ lệ của từng nhóm với tổng số học sinh.'),
      item('Bài 4a–b',13,'Xác định cặp góc bằng nhau do tia phân giác. Tìm cạnh chung và cặp cạnh còn lại cần ghép.'),
      item('Bài 4c–d',16,'So hai góc tại cùng một đỉnh. Nếu muốn chứng minh thẳng hàng, hãy kiểm tra hai tia đối nhau hoặc hai điểm cùng thuộc đường trung trực.'),
      item('Bài 5',2,discount),
    ];
    case 'duc-giang': return [
      first(6,roots),second(23,'Cùng khối lượng công việc và năng suất mỗi người như nhau. Khi số người tăng, thời gian phải tăng hay giảm?'),
      item('Bài 1',2,group),item('Bài 2',4,isolate),item('Bài 3',22,'Số quyển mỗi lớp đóng góp tỉ lệ với sĩ số. Tính số quyển ứng với một học sinh trước.'),
      item('Bài 4.1',37,'Nhận dạng đáy tam giác và chiều dài trại. Khi tính vải, chỉ đếm những mặt thật sự được phủ.'),
      item('Bài 4.2',10,angles),item('Bài 5',3,'Xét dấu từng lũy thừa có số mũ chẵn. Muốn đạt cận dưới, các cơ số phải cùng thỏa điều kiện nào?'),
    ];
    case 'ai-mo': return [
      first(6,roots),second(code==='701'?5:20,code==='701'?rounding:'Nếu x ở mẫu, hãy ghi điều kiện trước rồi nhân chéo và thay lại để kiểm tra.'),
      item('Bài I',2,group),item('Bài II',4,isolate),item('Bài III',21,parts),
      item('Bài IV.1',36,code==='701'?'Tưởng tượng trải các mặt cần lát ra giấy. Đề có yêu cầu lát mặt trên của bể không?':'Liệt kê các cặp mặt đối diện của hộp. Cần tính diện tích tất cả mặt ngoài, không phải thể tích.'),
      item('Bài IV.2',9,angles),item('Bài V',21,common),
    ];
    case 'ngoc-thuy': return [
      item('Bài 1',2,group),item('Bài 2',4,negative),item('Bài 3',21,'Đề cho chênh lệch hai số lượng. Tìm hiệu số phần của chính hai đại lượng đó, không cộng tất cả số phần.'),
      item('Bài 4.1',12,'Hai góc ở đáy đã biết. Góc đỉnh chiếm phần nào trong tổng ba góc của tam giác?'),
      item('Bài 4.2(a–b)',9,'Chọn AB làm đường cắt khi xét song song. Khi chuyển sang tính góc, thử dùng EF làm đường cắt mới.'),
      item('Bài 4.2(c)',31,'Xét vị trí G so với đoạn đã cho trước khi so sánh hai cạnh qua hai góc đối diện của một tam giác.'),
      item('Bài 5',21,'Cộng cả ba tử số: mỗi ẩn được đếm mấy lần? Từ tổng ba ẩn, trừ từng tổng đôi để tìm từng ẩn.'),
    ];
    case 'phuc-dong': return [
      first(code==='702'?5:6,code==='702'?'Rút gọn phân số. Thử phân tích mẫu thành thừa số nguyên tố để tìm số thập phân hữu hạn.':roots),
      second(7,'Coi giá trị tuyệt đối là khoảng cách đến 0. Có mấy điểm trên trục số cách 0 một khoảng dương cho trước?'),
      item('Bài 1',2,group),item('Bài 2',4,code==='702'?'Có một ẩn thì dùng phép tính ngược. Nếu có hai ẩn trong một tỉ lệ thức, thử biểu diễn cả hai theo cùng một số.':negative),
      item('Bài 3',21,parts),item('Bài 4',8,code==='703'?'Tìm góc kề bù trước rồi xác định góc đối đỉnh với nó.':bisect),
      item('Bài 5',10,angles),item('Bài 6',2,code==='702'?'Tính cả gốc lẫn lãi cuối năm một. Sau khi chuyển hết tiền, lãi suất nào được dùng cho năm hai?':'Lập bảng hai hàng cho hai nơi gửi. Sau năm thứ nhất, chuyển một nửa số dư chứ không phải một nửa tiền gốc ban đầu.'),
    ];
    case 'le-ngoc-han': return [
      first(6,roots),second(12,'Tính góc còn lại của tam giác vuông từ tổng hai góc nhọn. Sau đó ghép cạnh với góc đối diện.'),
      item('Bài 1',4,group),item('Bài 2',4,isolate),item('Bài 3',21,parts),
      item('Bài 4.1',31,'Trong cùng một tam giác, tìm góc đối diện mỗi quãng đường rồi so sánh hai số đo góc.'),
      item('Bài 4.2(a–b)',9,'Đánh dấu hai góc bằng nhau do tia phân giác. Từ các đường song song, chuyển góc về cùng một tam giác.'),
      item('Bài 4.2(c)',14,'Ghép hai tam giác theo đúng thứ tự các cạnh và góc đã biết. Cần hai góc nào có tổng bằng góc bẹt?'),
      item('Bài 5',21,'Đặt S là tổng ba ẩn. Sau khi cộng ba đẳng thức, phải tách trường hợp S bằng 0 trước khi chia cho S.'),
    ];
    case 'ngoc-lam': return [
      first(1,'Để kiểm tra hai phân số bằng nhau, nhân cả tử và mẫu với cùng một số khác 0, không đảo tử và mẫu.'),
      item('Câu 5–8',36,'Khi làm tròn, nhìn chữ số ngay sau hàng cần giữ. Thể tích hình lập phương dùng lũy thừa bậc mấy của cạnh?'),
      item('Bài 1',2,group),item('Bài 2',4,isolate),item('Bài 3',21,parts),
      item('Bài 4',10,'Qua đỉnh của góc gấp khúc, kẻ một đường song song với hai đường đã cho. Tách góc lớn theo tia vừa dựng.'),
      item('Bài 5',21,code==='701'?'Đặt s là tổng ba ẩn. Cộng các đẳng thức sau khi nhân với mẫu, nhưng đừng chia cho s nếu chưa xét s bằng 0.':'Ghi điều kiện để mọi phân số đều có nghĩa. Cộng ba đẳng thức rồi thay lại từng giá trị có thể của tổng vào các mẫu.'),
    ];
    case 'tan-trieu': return [
      first(2,group),second(19,'Tìm ngày trên trục ngang rồi dóng lên điểm dữ liệu. Kiểm tra đơn vị trước khi ghi kết quả.'),
      item('Bài 1',2,'Rút gọn lũy thừa và phép chia trước. Chỉ quy đồng những phân số còn lại.'),item('Bài 2',4,isolate),
      item('Bài 3',19,'Ghi các năm cách đều theo thời gian. Chọn thang đo đủ chứa số liệu lớn nhất rồi chấm từng cặp giá trị.'),
      item('Bài 4(a–b)',15,'Nhận ra hai tam giác vuông có cạnh huyền chung. Tia phân giác cho thêm cặp góc nhọn nào bằng nhau?'),
      item('Bài 4(c)',15,'Tìm hai tam giác vuông chung cạnh huyền MN. Để so hai góc ở M, còn thiếu đẳng thức nào về cạnh góc vuông?'),
      item('Bài 5',7,'Giá trị tuyệt đối và bình phương đều không âm. Tìm cận dưới cho một vế và cận trên cho vế kia, rồi kiểm tra khi xảy ra dấu bằng.'),
    ];
    case 'thai-thinh': return [
      first(7,'Kiểm tra kí hiệu mỗi tập hợp số. Tập nào gồm cả số hữu tỉ lẫn vô tỉ?'),second(13,'Đọc tên hai tam giác từ trái sang phải. Các đỉnh cùng vị trí cho ta cặp góc và cặp cạnh tương ứng nào?'),
      item('Câu I',2,group),item('Câu II',4,negative),item('Câu III',19,'Đọc riêng từng điểm và đơn vị của trục dọc. Đề yêu cầu một giá trị, tổng hay hiệu?'),
      item('Câu IV(1–2)',13,'Dùng cạnh chung BE và hai đoạn bằng nhau ở B. Xác định góc xen giữa nhờ tia phân giác.'),
      item('Câu IV(3)',14,'Từ trung điểm H, tìm hai tam giác chung BH. Thử chứng minh BH và BE là hai tia phân giác của cùng một góc.'),
      item('Câu V',2,'Đổi giới hạn khối lượng và khối lượng hiện có về cùng đơn vị. Chia phần còn lại cho khối lượng một quyển, rồi thử thêm một quyển nữa.'),
    ];
    case 'thanh-cong': return [
      item('Bài 1',2,group),item('Bài 2',4,isolate),item('Bài 3',22,'Vận tốc tính theo kilômét mỗi giờ. Chia quãng đường cho vận tốc rồi kiểm tra cần đổi giờ sang phút không.'),
      item('Bài 4.1',18,'Đối chiếu từng kiểu tô với chú giải. Mục chiếm phần lớn nhất và mục mà ý b hỏi có phải cùng một nhóm không?'),
      item('Bài 4.2',19,'Chọn trục ngang theo thời gian, trục đứng theo chỉ số AQI. Giữ khoảng chia bằng nhau và nối các điểm theo thứ tự.'),
      item('Bài 5.1',12,'Góc cần tìm nằm trong hay ngoài tam giác? Đánh dấu cặp góc kề bù trước khi dùng tổng ba góc.'),
      item('Bài 5.2(a–b)',15,'Với hai tam giác nhỏ, xác định cạnh huyền chung và góc nhọn do tia phân giác tạo ra. Giữ lại cặp cạnh bằng nhau cho ý sau.'),
      item('Bài 5.2(c)',16,'M là trung điểm của QC. Muốn B và D cùng thuộc đường trung trực của QC, cần chứng minh hai cặp độ dài nào bằng nhau?'),
      item('Bài 6',3,'Vì n lớn hơn 6, có thể đặt thừa số 2⁶ ra ngoài. Kiểm tra xem thừa số ấy có là số chính phương trước khi thử từng n.'),
    ];
  }
}
