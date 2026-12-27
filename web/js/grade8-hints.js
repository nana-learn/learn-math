// The earlier midterms were written as one <section> per question or group,
// followed by a separate self-check. Keep the proofs, diagrams and marking
// notes intact. Only these neutral labels and first steps appear before them.
const G8_STARTS = (() => {
  const angle='Đánh dấu hai đáy song song. Cặp góc kề một đáy và cặp góc theo một cạnh bên có cùng quan hệ không?';
  const centre='Tìm một tứ giác có hai đường chéo đi qua trung điểm của cùng một đoạn. Trung điểm của đoạn ấy có thể có hai vị trí khác nhau không?';
  const price='Lập hai cột: số lượng và đơn giá. Tính tiền từng loại rồi cộng; nếu hỏi số tiền còn lại thì còn một phép trừ.';
  const squares='Viết các hạng tử bậc nhất thành hai lần một tích. Thử ghép mỗi hạng tử với một bình phương và bù lại số tự do.';
  const divide='Chia từng hạng tử, kể cả hạng tử cuối. Chia riêng phần số rồi trừ số mũ của từng biến cùng tên.';
  const polynomial='Xếp các hạng tử theo phần biến. Cộng hệ số cùng cột rồi mới tìm bậc lớn nhất còn lại.';
  const geometry='Ghi riêng điều đề cho và điều cần chứng minh. Nếu một dấu hiệu có vẻ đúng, hãy thử nó trên hình bình hành xiên hoặc hình chữ nhật có hai cạnh kề khác nhau.';
  const lamAlgebra='Giữ dấu của hệ số, tính cả biến có số mũ 1 và kiểm tra xem biến có nằm dưới mẫu hay không.';
  const lamGeometry='Nối hai đỉnh không kề để xác định đường chéo. Xét các cặp cạnh đối trước khi suy ra tính chất của góc.';
  return {
    'trinh-the-xuong':[
      ['Trắc nghiệm · Câu 1–3','Xét số hạng, vị trí biến và số mũ. Đừng cộng số mũ của một hằng số vào bậc của đơn thức.'],
      ['Trắc nghiệm · Câu 4–6','Khoản nào phụ thuộc vào x? Khi bình phương, tách hai bình phương ở đầu và cuối. Với tứ giác, cộng ba góc đã biết.'],
      ['Trắc nghiệm · Câu 7','Một cặp cạnh đối bằng nhau đã đủ chưa? Thử kiểm tra từng mệnh đề bằng một hình thang cân.'],
      ['Trắc nghiệm · Câu 8','Ở ý đầu, so sánh nửa chu vi với chu vi tam giác. Ở ý sau, chỉ tìm hạng tử chứa đúng một x.'],
      ['Bài 1','Xem hai bình phương đầu là hiệu hai bình phương. So sánh phần chứa xy với tích cuối trước khi thay số.'],
      ['Bài 2','Khai triển cả hai vế. Khi hai vế cùng có x² với cùng hệ số, có thể bớt đi lượng nào?'],
      ['Bài 3','Một mặt hàng được trừ số tiền cố định, mặt hàng kia được trừ một phần giá. Viết riêng hai giá sau giảm.'],
      ['Bài 4(a–b)',angle],['Bài 4(c)',centre],
      ['Bài 5','Chuyển hết về một vế rồi nhân 2. Có thể ghép hạng tử chứa xy vào bình phương của một hiệu không?'],
    ],
    'thach-khe':[
      ['Câu 1–7','Thu gọn phần biến theo cùng thứ tự, kiểm tra dấu âm khi nâng lũy thừa rồi so từng biểu thức với dạng hằng đẳng thức.'],
      ['Câu 8–12','Tìm góc còn thiếu bằng tổng bốn góc. Sau đó kiểm tra đề cho tứ giác bất kì hay đã cho hình bình hành.'],
      ['Câu 13–14','Kiểm tra từng ý độc lập. Với phần đa thức, lập cột hệ số; với hình, thử một trường hợp không có góc vuông.'],
      ['Câu 15','Viết lại dưới dạng một tổng nhân một hiệu. Đặt số đứng trước trong hiệu làm số hạng thứ nhất.'],
      ['Câu 16','Tìm hai kích thước của hình chữ nhật tô màu bằng cách trừ phần còn thiếu trên từng cạnh vườn. Đề cho diện tích phần nào?'],
      ['Câu 17–18','Lần theo cạnh bên để tìm góc bù. Ở câu sau, dùng cặp cạnh song song để chuyển một góc của tia phân giác sang đầu kia của đoạn.'],
      ['Câu 19','Đánh dấu số chia âm ở ý a. Ở ý b, hãy khai triển hai tích riêng rồi đổi dấu toàn bộ tích bị trừ.'],
      ['Câu 20','Điểm I là trung điểm của hai đoạn nào? Chọn tứ giác có chính hai đoạn đó làm đường chéo. Sau đó tìm hai đường trung tuyến.'],
      ['Câu 21','Thay 1/x, 1/y, 1/z bằng ba chữ mới. Bình phương tổng của chúng để làm xuất hiện các tích trong điều kiện còn lại.'],
    ],
    'thu-lam':[
      ['Trắc nghiệm · Câu 1–3','Xem dấu căn phủ tới đâu. Muốn tìm số bị chia, lấy thương nhân với số chia. Khi thu gọn, giữ cả dấu trước mỗi hạng tử.'],
      ['Trắc nghiệm · Câu 4–6','Thay số âm trong ngoặc. Với diện tích hình vuông, bình phương cả nhị thức. Tìm bậc sau khi triệt tiêu.'],
      ['Trắc nghiệm · Câu 7–8','Đường chéo vuông góc và đường chéo bằng nhau là hai thông tin khác nhau. Mỗi ý cho thông tin nào?'],
      ['Bài 1','Ở ý a, chia riêng hệ số và phần biến. Ở ý b, kẻ bảng hai hàng hai cột cho hai nhị thức rồi điền cả bốn tích.'],
      ['Bài 2',polynomial],['Bài 3','Khai triển riêng hai tích. Hạng tử bậc hai nào bị triệt tiêu sau phép trừ?'],
      ['Bài 4','Tìm ba hệ số của x², của x và của số tự do. Muốn kết quả không phụ thuộc x thì hai hệ số đầu phải thế nào?'],
      ['Bài 5',price],['Bài 6(a–b)','Trong ABCD, tìm trung điểm chung của hai đường chéo. Sang BCED, xét một cặp cạnh đối song song và bằng nhau.'],
      ['Bài 6(c)','H là trung điểm AG. Xét đường nào qua H vuông góc với AG và tìm các điểm cách đều A và G.'],
      ['Bài 7','Nhận xét 3150 là bội của 1050. Viết hỗn số gần 4 dưới dạng 4 trừ một phân số nhỏ.'],
    ],
    'truong-chinh':[
      ['Câu 1','Ở ba ý, phân biệt lúc cộng số mũ, lúc trừ số mũ và lúc dùng một tổng nhân một hiệu.'],
      ['Câu 2',polynomial],['Câu 3','Viết chiều dài nhân chiều rộng với đủ hai ngoặc, rồi nhân lần lượt từng hạng tử.'],
      ['Câu 4(a–c)','Xác định cạnh huyền đối diện C. Khi dựng thêm các đường, đánh dấu cặp vuông góc và hai cặp song song bằng kí hiệu khác nhau.'],
      ['Câu 4(d)','Từ hai hình ở ý trước, tìm hai đoạn cùng song song và cùng bằng một đoạn thứ ba. Dùng chúng để kiểm tra H, N, E thẳng hàng.'],
      ['Câu 5','Đánh dấu D, E là trung điểm trên hai cạnh xuất phát từ C. So độ dài DE với cạnh bị hồ nước chắn.'],
    ],
    'hoai-nhon-bac':[
      ['Câu 1–6','Tách dấu và hệ số khỏi phần biến. Khi nhân vào ngoặc, kiểm tra xem đã nhân với từng hạng tử chưa.'],
      ['Câu 7–12','Tìm các góc còn thiếu trước. Phân biệt đường chéo chia đôi nhau, vuông góc và bằng nhau.'],
      ['Câu 13','Viết A và B theo cùng thứ tự phần biến. Tính riêng tổng, hiệu rồi so với từng khẳng định.'],
      ['Câu 14','Gọi độ dài MN là m và MQ là n. Biểu diễn ME theo m. Liệu giả thiết đã ràng buộc m với n chưa?'],
      ['Câu 15–18','Đặt số âm trong ngoặc, tìm bậc sau khi thu gọn. Với hình thoi, thử tìm tam giác cân chứa đường chéo đã biết.'],
      ['Câu 19–20','Giữ đúng dấu in trong mã em đang làm. Kẻ mũi tên từ đơn thức ngoài ngoặc tới từng hạng tử bên trong.'],
      ['Câu 21',{1:'I là trung điểm BD. Đoạn nào khác cũng có I là trung điểm? Viết tên tứ giác theo thứ tự quanh hình.',2:'I là trung điểm AC. Hãy xem hai đường chéo của AECD có cắt nhau tại trung điểm mỗi đường không.'}],
      ['Câu 22','Bồn ở chính giữa, nên phải trừ khoảng cách đến mép ở cả hai phía. Lấy diện tích toàn vườn trừ diện tích bồn.'],
    ],
    'dong-hy':[
      ['Trắc nghiệm · Câu 1–4','Đếm số hạng sau khi thu gọn và kiểm tra dấu của tích chéo trong bình phương.'],
      ['Trắc nghiệm · Câu 5–8','Viết lại số mũ sau phép chia. Khi xem hình, chỉ sử dụng những đặc điểm có dấu hoặc số đo trên hình.'],
      ['Trắc nghiệm · Câu 9–12',geometry],['Câu 13','Hai ý đầu dùng phân phối; với ý cuối hãy chia từng hạng tử rồi nhân ngược để soát.'],
      ['Câu 14','Viết kích thước mới: một chiều tăng, một chiều giảm. Hãy nhân chúng trước khi thay số.'],
      ['Câu 15','Nếu Q = P + N thì phải lấy số nào trừ số nào để tìm N? Ghi đủ ngoặc quanh đa thức bị trừ.'],
      ['Câu 16','Tách kí hiệu cung góc khỏi vạch đánh dấu độ dài. Dùng góc đối trước, rồi mới xét cặp cạnh kề.'],
      ['Câu 17(a–b)','Đối chiếu hai đường chéo của ADHP. Sau đó xét trung tuyến AM trong tam giác vuông ABC.'],
      ['Câu 17(c)','Để chứng minh góc tại N vuông, thử chuyển hai góc còn lại của tam giác APN thành hai góc phụ nhau.'],
      ['Câu 18','Tách hạng tử −6xy vào một bình phương có chứa cả x lẫn y, rồi xét phần còn lại.'],
    ],
    'chu-van-an':[
      ['Trắc nghiệm · Câu 1–4','Một số khác 0 cũng là đơn thức. Khi xét bậc, chỉ cộng số mũ của biến, không cộng số mũ có trong hệ số.'],
      ['Trắc nghiệm · Câu 5–8','Khoanh những chữ phủ định trong đề. Với mỗi dấu hiệu nhận biết hình, thử xem một hình không thỏa kết luận có thể thỏa giả thiết không.'],
      ['Bài 1','Thực hiện tích và thương riêng trước khi cộng. Trong phép chia, kiểm tra biến nào còn lại sau khi trừ số mũ.'],
      ['Bài 2','Chỉ một mặt hàng được giảm giá. Số hộp thực mua có còn bằng số hộp dự định mua không?'],
      ['Bài 3','Khai triển hai tích ở mỗi phương trình. Xem hệ số x² còn lại bao nhiêu rồi nhóm các hạng tử bậc nhất.'],
      ['Bài 4(1–2a)','Phân biệt chân đường cao với trung điểm cạnh huyền. Từ ba góc vuông suy ra quan hệ giữa hai đường chéo; sau đó xét trung tuyến.'],
      ['Bài 4(2b)','Tìm một điểm cách đều hai đầu đoạn cần xét. Có thể chỉ ra thêm điểm thứ hai cùng nằm trên đường trung trực không?'],
      ['Bài 5','Viết đa thức theo thương đã cho và một phần dư bậc nhỏ hơn 2. Khi cộng tại hai số đối nhau, hạng tử nào triệt tiêu?'],
    ],
    'lam-son':[
      ['Nhiều lựa chọn · Câu 1–6','Đọc kĩ phạm vi dấu căn và vị trí biến. Đếm cả số tự do như một hạng tử nếu nó khác 0.'],
      ['Nhiều lựa chọn · Câu 7–12','Kiểm tra đề hỏi điều kiện cần hay đủ. Khi tính độ dài, xác định đang xét cả đường chéo hay một nửa.'],
      ['Đúng–sai · Câu 1',{826:lamAlgebra,827:lamGeometry}],['Đúng–sai · Câu 2',{826:lamGeometry,827:lamAlgebra}],
      ['Trả lời ngắn · Câu 1–4','Viết kèm tên đại lượng bên cạnh mỗi đáp số tạm. Đề hỏi hệ số, tích hai hệ số, góc hay độ dài?'],
      ['Tự luận · Câu 1–2','Lập cột cho các hạng tử cùng phần biến. Ở câu hình, xét tổng hai góc kề của hình bình hành.'],
      ['Tự luận · Câu 3','Ghép các vạch giống nhau trên hai đường chéo rồi xét thêm dấu vuông. Hình nào có đường chéo là phân giác góc ở đỉnh?'],
      ['Tự luận · Câu 4','Mỗi chiều của căn nhà bị giảm ở cả hai đầu. Tính hiệu hai diện tích và tìm xem có thể thay cả tổng x + y bằng nửa chu vi không.'],
    ],
    'dinh-tien-hoang':[
      ['Trắc nghiệm · Câu 1–4','Xét phần biến sau thu gọn. Với hình vẽ, đánh dấu đúng các cạnh hay góc được cho bằng nhau.'],
      ['Trắc nghiệm · Câu 5–8',geometry],['Bài 1','Tách hệ số có dấu. Đặt mỗi giá trị âm trong ngoặc trước khi nâng lũy thừa.'],
      ['Bài 2','Phân phối vào từng hạng tử. Ở ý d, tìm riêng hạng tử giữa trong bình phương rồi cộng với tích thứ hai.'],
      ['Bài 3',price],['Bài 4(a–b)',angle],['Bài 4(c)',centre],['Bài 5','Tính trung bình ba số từ tổng đã cho. Thử cộng các bình phương khoảng cách từ từng số đến trung bình đó.'],
    ],
    'doi-ngo':[
      ['Trắc nghiệm · Câu 1–5','Với đơn thức, phân biệt hệ số và bậc. Với đa thức, thử làm phép tính ngược để kiểm tra đa thức còn thiếu.'],
      ['Trắc nghiệm · Câu 6–10','Khi chỉ cần hệ số của x², đánh dấu những cặp thừa số có tổng số mũ bằng 2 thay vì nhân mọi cặp.'],
      ['Trắc nghiệm · Câu 11–15','Nhìn xem đề đã đặt dấu trừ trước ô trống chưa. Khi xét hình thang, phân biệt hai góc kề một đáy với hai góc theo cạnh bên.'],
      ['Trắc nghiệm · Câu 16–20','Ghi điều kiện về đường chéo của từng hình. Với góc có ba chữ, chữ nào chỉ đỉnh phải chia đôi?'],
      ['Bài 1','Gộp các hạng tử đồng dạng trước khi xét bậc. Với phép trừ, đổi dấu toàn bộ nhóm sau.'],
      ['Bài 2','Khai triển bình phương một hiệu. Ở ý sau, tính diện tích cả vườn và diện tích ao riêng rẽ trước khi trừ.'],
      ['Bài 3','Đếm các góc vuông. Để có hình vuông, thử xem AH có chia đôi góc A không. Nhớ chứng minh cả chiều ngược lại.'],
      ['Bài 4','Bắt đầu bằng một bình phương có hạng tử −4xy. Tiếp tục với −4yz, rồi kiểm tra khi nào cả ba bình phương cùng bằng 0.'],
    ],
    'tien-duong':[
      ['Bài 1','Tìm một nhân tử chung ở ý a và hai ngoặc chỉ khác dấu ở ý b. Ở ý c, kiểm tra số mũ còn lại của y.'],
      ['Bài 2','Đề hỏi N − M. Viết riêng đa thức đối của M trước khi điền các hệ số vào từng cột.'],
      ['Bài 3','Khai triển để xem số hạng x² còn hay mất. Nếu còn một bình phương bằng số dương, nhớ xét cả hai dấu.'],
      ['Bài 4',price],['Bài 5(a–b)','Sau khi đánh dấu ba góc vuông, xét các đường qua D song song với hai cạnh góc vuông của tam giác MNP.'],
      ['Bài 5(c)','Dùng hai trung điểm E, F để tìm cặp cạnh song song của EKDF. Đâu là hai đường chéo của tứ giác này?'],
      ['Bài 6','Nhóm một bình phương chứa cả x và y. Phần chỉ còn x có thể ghép với hạng tử −6x bằng cách nào?'],
    ],
    'le-quy-don':[
      ['Trắc nghiệm · Câu 1–5','Phân biệt nhân đơn thức và cộng đơn thức. Khi khai triển bình phương, hạng tử giữa phải tính cả dấu lẫn hệ số 2.'],
      ['Trắc nghiệm · Câu 6–10','Ở Câu 7, thử đưa đa thức về lập phương rồi thay số trực tiếp lần nữa. Khi đọc hình, phân biệt dấu bằng nhau và dấu vuông góc.'],
      ['Trắc nghiệm · Câu 11–15','Với hình thoi, xác định đỉnh của góc được chia đôi. Với hằng đẳng thức lập phương, thử khai triển lại để kiểm tra dấu.'],
      ['Trắc nghiệm · Câu 16–20','Từ x − y và xy, hãy khai triển bình phương của hiệu. Trong tam giác vuông, kiểm tra xem trung tuyến có ứng với cạnh huyền không.'],
      ['Tự luận · Câu 1',divide],['Tự luận · Câu 2','Khai triển bình phương và tích hai ngoặc có dấu đối nhau. Đổi dấu nhóm bị trừ trước khi thay số lớn.'],
      ['Tự luận · Câu 3','Dùng hai góc ở đáy của tam giác cân trước. Sau đó tìm đoạn song song và bằng KH nhờ cách chọn E.'],
      ['Tự luận · Câu 4','Chưa cần tính lũy thừa. Nhân điều kiện với 2 rồi ghép các bình phương chứa x − 1, y − 1 và tổng x + y.'],
    ],
    'da-phuoc':[
      ['Trắc nghiệm · Câu 1–4','Chia riêng phần số, trừ số mũ của cùng một biến và chú ý dấu hệ số.'],['Trắc nghiệm · Câu 5–8',geometry],
      ['Tự luận · Câu 1','Thu gọn tích hai phân số trước, rồi gộp các lũy thừa cùng cơ số.'],
      ['Tự luận · Câu 2','Khi cộng hai đa thức, ghép theo phần biến. Khi tìm x, khai triển hai tích trước để thấy số hạng bậc cao triệt tiêu.'],
      ['Tự luận · Câu 3','Đọc thứ tự đỉnh ABDC. Hai đoạn qua M có phải là đường chéo theo thứ tự này không?'],
      ['Tự luận · Câu 4','Dùng ba góc vuông để suy ra quan hệ giữa các cạnh đối. Sau đó thay một đoạn bằng đoạn bằng nó theo cách dựng E.'],
      ['Tự luận · Câu 5','Mỗi kích thước mất hai dải rộng 3 m. Tìm phần chung của hai kích thước còn lại rồi dùng hiệu hai bình phương.'],
    ],
    'thien-loc':[
      ['Bài 1','Nhân hệ số rồi cộng số mũ theo từng biến. Với đa thức A, tìm hai hạng tử bậc cao triệt tiêu trước.'],
      ['Bài 2','Ở ý 1b, thử coi 3y là một khối trong tổng hai lập phương. Ở ý 2, chú ý dấu trừ trước cả một tích.'],
      ['Bài 3','Lập hai kích thước sau khi bị cắt bớt. Tính diện tích từ các kích thước mới thay vì trừ tích hai phần giảm.'],
      ['Bài 4.1','Đánh dấu trung điểm trên cạnh huyền rồi nhớ quan hệ giữa trung tuyến và cạnh huyền.'],
      ['Bài 4.2','Từ ba góc vuông, suy ra hai cặp cạnh đối song song. Muốn chứng minh thẳng hàng, tìm hai đoạn có cùng trung điểm.'],
      ['Bài 5','Lần này rào cả bốn cạnh. Lấy nửa chu vi để biểu diễn cạnh còn lại rồi hoàn thành bình phương.'],
    ],
    'phu-dien':[
      ['Bài 1','Thực hiện phép chia trong B trước khi cộng. Kiểm tra bậc sau khi loại các hạng tử triệt tiêu.'],
      ['Bài 2','Phân biệt bình phương một tổng với hiệu hai bình phương. Ở phần chia hết, thử đặt 5 ra ngoài sau khi thu gọn.'],
      ['Bài 3','Trừ mức giảm vào từng đơn giá trước khi nhân số lượng. Kiểm tra xem đề đang dùng đồng hay nghìn đồng.'],
      ['Bài 4(a–b)','Đánh dấu các góc vuông do cách dựng. Khi xét tứ giác thứ hai, chọn một cặp cạnh đối vừa bằng nhau vừa song song.'],
      ['Bài 4(c)','Tìm trung điểm chung của AD và GK. Nối điểm ấy với H để xét hai trung tuyến trong hai tam giác khác nhau.'],
      ['Bài 5','Thử viết phần chứa xy thành hai lần bình phương của một hiệu. Dùng điều kiện nguyên dương để chặn x.'],
    ],
    'phuoc-buu':[
      ['Trắc nghiệm · Câu 1–8','Kiểm tra dấu và số mũ trước khi ghép các hạng tử. Với mỗi hình, tách điều kiện đã cho khỏi điều cần kết luận.'],
      ['Bài 1','Hệ số thuộc phần số. Khi tìm bậc đa thức, hãy so tổng số mũ của từng hạng tử.'],['Bài 2',polynomial],
      ['Bài 3','Nhân vào cả hai hạng tử ở ý đầu. Trong ý chia, hạng tử nào có cùng phần biến với số chia?'],
      ['Bài 4','Phân biệt bình phương của tổng với hiệu hai bình phương. Ở ý cuối, thử tính lại hạng tử giữa để kiểm tra.'],
      ['Bài 5','Từ hai trung điểm, tìm hai nửa cạnh đối bằng nhau. Chỉ khi làm ý c mới dùng giả thiết thêm để tìm một tam giác cân.'],
      ['Bài 6','Viết riêng chiều rộng mới và chiều dài mới. Chiều dài có phải bình phương của chiều rộng không? So với diện tích cũ.'],
    ],
    'tan-binh':[
      ['Câu 1','Một dấu trừ đứng riêng trước phần biến ngầm cho hệ số nào? Nhớ xét cả hằng số khi nhận biết đơn thức.'],
      ['Câu 2','Gộp các hạng tử có cùng số mũ của x và y. Đừng thay số trước khi tìm các hạng tử có thể triệt tiêu.'],
      ['Câu 3','Bỏ ngoặc, giữ đúng dấu rồi xét xem các hạng tử bậc cao có triệt tiêu không. Thử nghiệm vào biểu thức gốc.'],
      ['Câu 4',{'01':'Lấy diện tích sân trừ diện tích bồn hoa rồi nhân đơn giá. Nhớ so sánh với quỹ ban đầu trong cùng đơn vị tiền.','02':'Lối đi nằm bên trong. Chiều dài và chiều rộng của phần không lát đều mất hai dải, không phải một.'}],
      ['Câu 5.1','Góc B gồm hai phần bằng x. Dùng tổng bốn góc để tìm x, rồi mới xét tam giác có đỉnh I để tìm y.'],
      ['Câu 5.2','Chứng minh hình chữ nhật trước. Dùng trung tuyến ứng với cạnh huyền để tạo tam giác cân; sau đó tìm trung điểm của hai đường chéo.'],
      ['Câu 6','Tách 2x − 6y thành phần chứa x − y và phần chỉ chứa y để hoàn thành hai bình phương.'],
    ],
    'tien-du-1':[
      ['Trắc nghiệm · Câu 1–5','Xét số hạng, biến ở mẫu và số mũ sau khi thu gọn. Không nhầm hệ số với phần biến.'],
      ['Trắc nghiệm · Câu 6–10','Gộp hạng tử đồng dạng trước khi tìm bậc. Chú ý dấu của hệ số khi nhân hoặc chia.'],
      ['Trắc nghiệm · Câu 11–15','Viết các số chính phương thành bình phương trước khi nhận dạng công thức. Nếu có ba hạng tử, kiểm tra tích chéo.'],
      ['Trắc nghiệm · Câu 16–20','Đọc kĩ chữ “sai”. Hai đường chéo bằng nhau và hai đường chéo vuông góc có vai trò khác nhau.'],
      ['Câu 21',polynomial],['Câu 22','Chia riêng từng hạng tử. Ở ý b, có thể viết (x − 1)² thành (1 − x)² để lộ nhân tử chung nào?'],
      ['Câu 23','Theo đúng bốn chữ in ở ý a, so sánh độ dài hai cạnh đối AD và IC. Đến ý b, tìm một tứ giác có IK làm đường chéo.'],
      ['Câu 24','Đặt dấu trừ ra ngoài rồi ghép bình phương. Khi x càng xa 2, biểu thức tăng hay giảm? So lại với loại cực trị đề hỏi.'],
    ],
    'long-xuyen':[
      ['Câu 1','Xem dấu căn phủ lên số hay biến. Tách hệ số có dấu trước khi tính bậc.'],['Câu 2',polynomial],
      ['Câu 3','Phân biệt một ngoặc được bình phương với hai ngoặc giống nhau nhưng trái dấu ở giữa.'],
      ['Câu 4','Dùng tính chất của hình bình hành ở ý đầu. Ở ý sau, xét cặp cạnh đối vừa song song vừa bằng nhau rồi dùng góc vuông.'],
      ['Câu 5','Khi cộng, ghép theo phần biến. Khi thay y âm, hãy viết cả giá trị của y trong ngoặc trước khi bình phương.'],
      ['Câu 6','Đánh dấu hai đoạn có chung trung điểm M. Đường cao từ đỉnh tam giác cân còn là đường gì?'],
      ['Câu 7','Số ghi trên mỗi cạnh là phần không giáp ô trồng rau. Biểu diễn hai cạnh ô rau theo x rồi lấy diện tích toàn vườn trừ diện tích ô đó.'],
    ],
  };
})();

// The original modules use literal, non-nested <section> boundaries. Preserve
// each fragment verbatim, including lists, figures and any nested practice.
// A heading or template change fails the deployment check rather than silently
// attaching the following question's hint to the wrong proof.
function g8GuidedPaper(slug,code,source) {
  const plan=G8_STARTS[slug];
  const groups=source.split('<section>');
  const [title,notes]=groups.shift().split('</h2>');
  const practice=groups.pop();
  if (!notes || !practice?.includes('Che lời giải rồi thử lại') || plan?.length!==groups.length) {
    throw new Error(`Unexpected Grade 8 sections: ${slug} ${code??''}`);
  }
  const tasks=groups.map((group,i)=>{
    const [label,firstStep]=plan[i];
    const hint=typeof firstStep==='string'?firstStep:firstStep[code];
    const heading=group.trimStart().split('</h3>')[0];
    const prefix=`<h3>${label}`;
    if (!hint || !(heading===prefix || heading.startsWith(prefix+' ·') || heading.startsWith(prefix+':'))) {
      throw new Error(`Missing or misplaced hint: ${slug} ${code??''} ${label}`);
    }
    return `<section class="exam-task guided-group"><h4>${label}</h4>
      <details class="hint"><summary>Gợi ý bước đầu · ${label}</summary><p>${hint}</p></details>
      <details class="worked-answer"><summary>Xem cách giải · ${label}</summary>
        <section>${group}
      </details></section>`;
  });
  return `${title}</h2><p>Chọn gợi ý cho câu đang làm. Mở cách giải khi muốn đối chiếu; các câu khác vẫn được che.</p>
    ${tasks.join('')}
    <details class="check marking-note"><summary>Lưu ý khi đối chiếu đề</summary>${notes}</details>
    <section>${practice}`;
}
