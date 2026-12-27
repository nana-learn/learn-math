// Stable site numbers, not the textbook's table of contents. Older enrichment
// routes (transformations and vectors) stay available alongside GDPT 2018 topics.
const G11_CHAPTERS = [
  { id:1, title:'Góc, hàm số và phương trình lượng giác', intro:'Nếu chưa quen đơn vị radian, hãy xem Bài 24 trước khi giải phương trình.' },
  { id:2, title:'Tổ hợp và các quy tắc tính xác suất', intro:'Bài 3–4 ôn công cụ đếm. Bài 26–27 dùng các công cụ đó để tính xác suất.' },
  { id:3, title:'Dãy số, cấp số cộng và cấp số nhân' },
  { id:4, title:'Giới hạn và hàm số liên tục' },
  { id:5, title:'Đạo hàm và ứng dụng' },
  { id:6, title:'Mở rộng: phép dời hình và phép đồng dạng', intro:'Chuyên đề bổ trợ về biến hình trong mặt phẳng.' },
  { id:7, title:'Đường thẳng, mặt phẳng và quan hệ song song' },
  { id:8, title:'Quan hệ vuông góc, khoảng cách và thể tích', intro:'Bài 14 và 18 là phần mở rộng bằng vectơ. Các bài còn lại dùng hình học không gian.' },
  { id:9, title:'Hàm số mũ và hàm số lôgarit' },
  { id:10, title:'Các số đặc trưng của mẫu số liệu ghép nhóm' },
];

const G11_LESSONS = (() => {
  const r = String.raw;
  const items = [];
  function lesson(n, chapter, title, summary, theory, ...example) {
    items.push(studyLesson(11, G11_PRACTICE[n], g11LessonFigure, n, chapter, title, summary, `<p>${theory}</p>`, ...example));
  }

  lesson(1,1,'Hàm số lượng giác','Đọc sin và côsin từ hai tọa độ của cùng một điểm trên đường tròn đơn vị.',
    r`Quay bán kính một góc x (radian), ta tới điểm \(M(\cos x;\sin x)\). Hai tọa độ nằm trong \([-1;1]\) và \(\sin^2x+\cos^2x=1\).</p><p>Đổi x thành −x phản chiếu M qua trục hoành: côsin giữ nguyên (hàm chẵn), sin đổi dấu (hàm lẻ). Cả hai có chu kì nhỏ nhất dương \(2\pi\).`,
    r`Biết \(\cos x=-3/5\) và \(\pi/2 < x < \pi\). Tìm \(\sin x\) và \(\tan x\).`,
    'Tọa độ nào còn thiếu? Hãy chọn dấu bằng vị trí của M, không chỉ bằng phép lấy căn.', [
      r`Từ \(\sin^2x=1-9/25=16/25\), suy ra \(|\sin x|=4/5\).`,
      r`M thuộc góc phần tư II, nằm phía trên trục hoành, nên \(\sin x=4/5\).`,
      r`Côsin khác 0, do đó \(\tan x=\sin x/\cos x=-4/3\).`
    ], 'Góc phần tư II có hoành độ âm, tung độ dương. Tang phải âm.');

  lesson(2,1,'Phương trình lượng giác cơ bản','Tìm các điểm phù hợp trong một vòng trước khi cộng số vòng quay.',
    r`Với \(k\in\mathbb Z\), các góc cùng sin với a là \(a+2k\pi\) hoặc \(\pi-a+2k\pi\). Các góc cùng côsin với a là \(\pm a+2k\pi\). Khi tang hoặc côtang xác định, các góc cùng tang hoặc cùng côtang với a là \(a+k\pi\).</p><p>Nếu vế phải nằm ngoài \([-1;1]\) thì phương trình sin hoặc côsin không có nghiệm thực.`,
    r`Giải \(\cos(x-\pi/4)=\sqrt3/2\) trên \((0;\pi)\).`,
    'Đặt góc trong ngoặc bằng u. Trên đường tròn có hai điểm có cùng hoành độ này.', [
      r`Ta có \(\cos u=\cos(\pi/6)\) nên \(u=\pm\pi/6+2k\pi\).`,
      r`Cộng \(\pi/4\) vào cả hai họ nghiệm. Được \(x=\pi/12+2k\pi\) hoặc \(x=5\pi/12+2k\pi\).`,
      r`Chỉ \(k=0\) cho nghiệm trong khoảng đề bài, nên nhận \(\pi/12\) và \(5\pi/12\).`
    ], r`Trừ \(\pi/4\) lần lượt được \(-\pi/6\) và \(\pi/6\), cùng có côsin \(\sqrt3/2\).`);

  lesson(3,2,'Ôn hoán vị, chỉnh hợp và tổ hợp','Đổi chỗ hai người có tạo kết quả mới không? Câu trả lời quyết định công thức đếm.',
    r`Xếp đủ n phần tử phân biệt có \(n!\) cách. Chọn k phần tử không lặp và xếp thứ tự có \(A_n^k=n!/(n-k)!\) cách. Nếu không phân vai, mỗi nhóm bị đếm \(k!\) lần nên \(C_n^k=A_n^k/k!\), với \(0\le k\le n\).`,
    'Bảy bạn dự thi. So sánh số cách chọn hai đại diện với số cách chọn một đội trưởng và một đội phó.',
    'Cặp An, Bình có giống cặp Bình, An trong cả hai tình huống không?', [
      'Với hai chức vụ khác nhau, có 7 lựa chọn đội trưởng, rồi 6 lựa chọn đội phó: 42 cách.',
      'Hai đại diện ngang vai. Mỗi cặp đã bị đếm theo hai thứ tự, nên chỉ có 42 : 2 = 21 cách.'
    ], 'Mỗi nhóm hai bạn có đúng hai cách phân hai chức vụ.');

  lesson(4,2,'Ôn nhị thức Newton','Tìm hệ số bằng cách đếm xem phải lấy số hạng nào từ mỗi ngoặc.',
    r`Trong n thừa số \((a+b)\), chọn b từ k ngoặc và chọn a từ các ngoặc còn lại. Có \(C_n^k\) cách, nên số hạng tương ứng là \(C_n^ka^{n-k}b^k\). Tổng hai số mũ là n.`,
    r`Tìm hệ số của \(x^2\) trong \((x-2)^5\).`,
    'Muốn thu được đúng hai thừa số x thì còn mấy thừa số −2?', [
      r`Chọn hai trong năm ngoặc để lấy x, có \(C_5^2=10\) cách.`,
      r`Ba ngoặc còn lại cho \((-2)^3=-8\). Tổng đóng góp bằng \(-80x^2\), nên hệ số là −80.`
    ], 'Chọn ba vị trí cho −2 cũng cho 10 cách. Số mũ của −2 lẻ nên hệ số âm.');

  lesson(5,3,'Dãy số','Phân biệt chỉ số với giá trị, rồi so sánh hai số hạng liên tiếp.',
    r`Dãy có thể cho bằng công thức \(u_n\) hoặc số hạng đầu và quy tắc truy hồi. Từ đây lấy \(n=1,2,\ldots\) nếu đề không nói khác. Nếu \(u_{n+1}-u_n\) luôn dương thì dãy tăng; luôn âm thì dãy giảm.`,
    r`Dãy \(u_n=3+1/n\) tăng hay giảm? Có bị chặn không?`,
    'Viết ba số hạng đầu để dự đoán, rồi chứng minh cho n bất kì.', [
      r`Ba số đầu là \(4,7/2,10/3\). Ta dự đoán dãy giảm.`,
      r`Hiệu \(u_{n+1}-u_n=-1/[n(n+1)]\) âm với mọi n nguyên dương.`,
      r`Vì \(0 < 1/n\le1\), nên \(3 < u_n\le4\). Dãy bị chặn cả hai phía.`
    ], '4 là số hạng lớn nhất. Dãy tiến gần 3 nhưng không có số hạng nào bằng 3.');

  lesson(6,3,'Cấp số cộng','Mỗi bước thêm cùng một lượng. Từ số hạng đầu tới số thứ n có n − 1 bước.',
    r`Nếu \(u_{n+1}=u_n+d\) với d không đổi thì \(u_n=u_1+(n-1)d\). Viết tổng một lần xuôi và một lần ngược. Mỗi cặp có tổng \(u_1+u_n\), nên \(S_n=n(u_1+u_n)/2\).`,
    r`Cho \(u_2=5, u_3=8\). Tìm \(u_{10}\) và \(S_{10}\).`,
    'Hai số đã cho đứng liên tiếp. Lùi một bước để tìm số đầu.', [
      r`Công sai \(d=8-5=3\). Số đầu \(u_1=5-3=2\).`,
      r`Đi 9 bước: \(u_{10}=2+9\cdot3=29\).`,
      r`\(S_{10}=10(2+29)/2=155\).`
    ], 'Ghép số đầu với số cuối được 31. Có năm cặp nên tổng bằng 155.');

  lesson(7,4,'Giới hạn của dãy số','Khi n lớn, hãy tách phần ổn định khỏi phần nhỏ dần.',
    r`Với \(p>0\), \(1/n^p\to0\). Với \(|q|<1\), \(q^n\to0\). Có thể lấy giới hạn của thương khi cả hai giới hạn hữu hạn và giới hạn mẫu khác 0. Không thay kí hiệu vô cực như một con số.`,
    r`Tìm giới hạn của \(u_n=(3n^2-2)/(2n^2+n)\).`,
    'Chia cả tử và mẫu cho cùng lũy thừa bậc cao nhất của n.', [
      r`Chia cho \(n^2\) được \(u_n=\dfrac{3-2/n^2}{2+1/n}\).`,
      r`Khi \(n\to+\infty\), tử tiến tới 3, mẫu tiến tới 2 khác 0. Giới hạn là \(3/2\).`
    ], 'Với n = 100, thương bằng 29 998/20 100, gần 1,5 và nhỏ hơn 1,5.');

  lesson(8,4,'Giới hạn của hàm số','Giới hạn xét các giá trị gần điểm đang xét, không đòi hỏi hàm đã xác định tại điểm ấy.',
    r`Tại \(x=a\), giới hạn hữu hạn tồn tại nếu hai giới hạn trái và phải cùng tồn tại hữu hạn và bằng nhau. Khi thay trực tiếp được dạng \(0/0\), cần biến đổi với \(x\ne a\) trước khi tính lại.</p><p>Ở vô cực, xét hành vi khi x rất lớn về độ lớn. Ví dụ \((3x+2)/x=3+2/x\) tiến đến 3 khi \(x\to+\infty\) hoặc \(x\to-\infty\). Ngược lại, khi x tiến đến 0 từ hai phía, \(1/x\) lần lượt tiến tới \(-\infty\) bên trái và \(+\infty\) bên phải.`,
    r`Tính \(\displaystyle\lim_{x\to 2}\frac{x^2-4}{x-2}\).`,
    'Phân tích hiệu hai bình phương. Phép khử chỉ dùng ở đâu?', [
      r`Với \(x\ne2\), tử là \((x-2)(x+2)\), nên thương bằng \(x+2\).`,
      'Dù tiến từ trái hay phải, x + 2 đều tiến tới 4. Giới hạn là 4.'
    ], 'Tại 1,99 và 2,01, thương lần lượt bằng 3,99 và 4,01. Biểu thức ban đầu vẫn không xác định ở 2.');

  lesson(9,5,'Đạo hàm tại một điểm','Từ độ dốc của dây cung đến độ dốc của tiếp tuyến.',
    r`Với \(h\ne0\), hệ số góc dây cung từ điểm có hoành độ a tới điểm có hoành độ \(a+h\) là tỉ số giữa mức tăng của hàm và h. Nếu giới hạn hữu hạn sau tồn tại, đó là đạo hàm:</p>\[f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h.\]<p>Với hàm quãng đường theo thời gian, đạo hàm cho tốc độ tức thời khi hàm khả vi.`,
    r`Dùng định nghĩa tính \(f'(2)\) với \(f(x)=x^2\).`,
    'Khai triển bình phương trước khi chia cho h. Không đặt h bằng 0 trong thương.', [
      r`\(f(2+h)-f(2)=4h+h^2\).`,
      r`Với \(h\ne0\), chia cho h được \(4+h\). Khi h tiến về 0, kết quả tiến về 4.`
    ], 'Hệ số góc với h = 0,1 là 4,1; với h = −0,1 là 3,9. Hai phía cùng tiến tới 4.');

  lesson(10,6,'Phép dời hình','Một phép dời hình giữ khoảng cách giữa mọi cặp điểm, nhưng không nhất thiết giữ nguyên hướng.',
    r`Tịnh tiến theo \((a;b)\) biến \((x;y)\) thành \((x+a;y+b)\). Đối xứng qua Ox đổi dấu tung độ; đối xứng tâm O đổi dấu cả hai tọa độ. Quay quanh O một góc dương 90° biến \((x;y)\) thành \((-y;x)\).`,
    'Quay A(3; 1) quanh O một góc 90° ngược chiều kim đồng hồ, sau đó tịnh tiến theo (2; −1). Tìm ảnh cuối.',
    'Làm theo thứ tự đề. Ghi riêng ảnh sau phép quay.', [
      'Quay góc dương 90° được A′(−1; 3).',
      'Cộng (2; −1) vào tọa độ A′ được A″(1; 2).'
    ], 'Nếu tịnh tiến trước thì được (5; 0), quay tiếp được (0; 5). Thứ tự thực hiện có ý nghĩa.');

  lesson(11,6,'Phép vị tự và phép đồng dạng','Hệ số có dấu quyết định phía đặt ảnh. Độ dài luôn nhân với một số không âm.',
    r`Phép vị tự tâm O, tỉ số \(k\ne0\), cho \(\overrightarrow{OM'}=k\overrightarrow{OM}\). Khi k âm, M và ảnh nằm hai phía của O nếu M khác O. Phép đồng dạng tỉ số \(r>0\) nhân độ dài với r và diện tích với \(r^2\).`,
    'Hình chữ nhật có hai cạnh 8 cm, 6 cm. Vị tự tỉ số −3/2. Tính chu vi và diện tích ảnh.',
    'Tách dấu âm khỏi hệ số thay đổi độ dài. Diện tích phụ thuộc vào mấy kích thước?', [
      'Hai cạnh ảnh là 12 và 9 cm. Chu vi bằng 2 × (12 + 9) = 42 cm.',
      'Diện tích bằng 12 × 9 = 108 cm².'
    ], 'Chu vi gấp 1,5 lần 28 cm, còn diện tích gấp 2,25 lần 48 cm².');

  lesson(12,7,'Đường thẳng và mặt phẳng trong không gian','Muốn tìm giao điểm với một mặt phẳng, hãy đưa bài toán về hai đường trong cùng một mặt phẳng.',
    r`Ba điểm không thẳng hàng xác định một mặt phẳng. Nếu hai điểm phân biệt cùng thuộc một mặt phẳng thì cả đường thẳng qua chúng nằm trong mặt phẳng đó. Hai mặt phẳng phân biệt có điểm chung thì cắt nhau theo một đường thẳng.`,
    r`Cho hình chóp S.ABC. E và F lần lượt nằm trong các cạnh SA và AC. Biết EF không song song SC. Tìm giao điểm của SC và \((BEF)\).`,
    'Chọn mặt phẳng chứa SC mà em đã biết hai điểm chung với (BEF).', [
      'Mặt phẳng (SAC) chứa SC và cả E, F. Hai mặt phẳng (SAC) và (BEF) phân biệt vì B không thuộc (SAC).',
      'Giao tuyến là EF. Trong (SAC), kéo dài EF và SC nếu cần, gọi giao điểm là I.',
      'I thuộc SC và thuộc EF nên I thuộc (BEF). Đó là giao điểm cần tìm.'
    ], 'Kết quả là giao của hai đường thẳng, không nhất thiết nằm trên cả hai đoạn thẳng.');

  lesson(13,7,'Hai đường thẳng song song và hai đường chéo nhau','Trong không gian, không cắt nhau chưa đủ để kết luận song song.',
    r`Hai đường phân biệt cùng nằm trong một mặt phẳng và không có điểm chung thì song song. Hai đường không cùng thuộc bất kì mặt phẳng nào gọi là chéo nhau. Hai đường cắt nhau hoặc song song đều đồng phẳng.`,
    r`Trong hình hộp \(ABCD.A'B'C'D'\), xét vị trí của AB đối với CD và đối với CC′.`,
    'Bắt đầu từ mặt đáy. Nếu có một mặt phẳng chứa cả AB và CC′ thì nó phải chứa ba điểm nào?', [
      'Đáy ABCD là hình bình hành nên AB song song CD.',
      'Nếu một mặt phẳng chứa AB và CC′ thì nó chứa A, B, C nên là mặt đáy. Nhưng C′ không ở đáy. Vậy AB và CC′ chéo nhau.'
    ], 'Trên hình chiếu, các nét có thể cắt nhau dù hai đường thật không có điểm chung.');

  lesson(14,8,'Mở rộng: vectơ trong không gian','Một độ dịch chuyển trong không gian có thể cần ba thành phần thay vì hai.',
    r`Trong một hệ trục vuông góc, nếu \(\vec u=(a;b;c)\), \(\vec v=(d;e;f)\) thì \(\vec u+\vec v=(a+d;b+e;c+f)\). Khoảng cách giữa hai điểm bằng độ dài vectơ nối chúng. Quy tắc ba điểm trong mặt phẳng vẫn đúng.`,
    r`Cho \(\overrightarrow{AB}=(2;-1;3)\), \(\overrightarrow{BC}=(1;4;-2)\). Tìm \(\overrightarrow{AC}\) và độ dài AC.`,
    'Đường đi A → B → C cho phép cộng. Không cộng hai độ dài trước.', [
      r`Theo quy tắc ba điểm \(\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{BC}\), tọa độ là \((3;3;1)\).`,
      r`Độ dài \(AC=\sqrt{3^2+3^2+1^2}=\sqrt{19}\).`
    ], 'Lấy (3; 3; 1) trừ (2; −1; 3) để thu lại (1; 4; −2).');

  lesson(15,8,'Góc và sự vuông góc giữa hai đường thẳng','Hai đường thẳng trong không gian có thể vuông góc dù không gặp nhau.',
    r`Qua một điểm, dựng hai đường lần lượt cùng phương với hai đường đã cho. Lấy góc không vượt quá 90° giữa hai hướng ấy. Khi góc bằng 90°, hai đường vuông góc. Hai đường cùng vuông góc với một đường thứ ba không nhất thiết song song.`,
    r`Cho hình lập phương \(ABCD.A'B'C'D'\). Tính góc giữa AB và CC′.`,
    'Qua B, cạnh nào song song với CC′?', [
      'Cạnh BB′ song song CC′. Vì vậy thay CC′ bằng BB′ để xét góc với AB.',
      'Mặt ABB′A′ là hình vuông, nên AB vuông góc BB′. Góc cần tìm bằng 90°.'
    ], 'AB và CC′ chéo nhau. Điều đó không ngăn hai hướng của chúng tạo góc vuông.');

  lesson(16,7,'Hai mặt phẳng song song','Dùng hai hướng cắt nhau để chứng minh song song, không chỉ một cặp đường thẳng.',
    r`Hai mặt phẳng phân biệt không có điểm chung thì song song. Một dấu hiệu: mặt phẳng thứ nhất chứa hai đường thẳng cắt nhau cùng song song với mặt phẳng thứ hai. Một mặt phẳng khác cắt hai mặt phẳng song song theo hai giao tuyến song song.`,
    'Trong tứ diện S.ABC, lấy M, N, P lần lượt là trung điểm SA, SB, SC. Chứng minh (MNP) song song (ABC).',
    'Xét hai tam giác có chung cạnh SA. Mỗi đường trung bình cho một hướng.', [
      'Trong tam giác SAB, MN song song AB. Trong tam giác SAC, MP song song AC.',
      'MN và MP đi qua M ngoài (ABC), nên từng đường đều song song với (ABC). Chúng cắt nhau tại M, vì thế (MNP) song song (ABC).'
    ], 'Trong tam giác SBC, NP cũng song song BC. Đây là hướng thứ ba, phù hợp với kết luận.');

  lesson(17,7,'Phép chiếu song song','Chiếu từng điểm theo cùng một phương, không mặc nhiên giữ nguyên độ dài hay góc.',
    r`Chọn phương chiếu cắt mặt phẳng nhận ảnh. Qua mỗi điểm kẻ đường theo phương đó để lấy giao điểm. Một đường cùng phương chiếu bị thu thành một điểm. Trên một đường không cùng phương chiếu, phép chiếu giữ thứ tự và tỉ số độ dài các đoạn. Tỉ số cũng được giữ với hai đoạn nằm trên hai đường song song nếu ảnh không bị thu thành điểm.`,
    'M nằm giữa A, B và AM : MB = 2 : 3. Sau phép chiếu song song được đoạn A′B′ dài 15 cm. Tìm A′M′.',
    'Không cần biết độ dài AB ban đầu. Chia đoạn ảnh theo số phần bằng nhau.', [
      'Vì đoạn ảnh dài 15 cm nên hai đầu ảnh không trùng nhau. Tỉ số A′M′ : M′B′ vẫn bằng 2 : 3.',
      'Một phần dài 15 : 5 = 3 cm. Vậy A′M′ = 2 × 3 = 6 cm.'
    ], 'Đoạn còn lại 9 cm. Hai độ dài có tỉ số 6 : 9 = 2 : 3 và tổng 15 cm.');

  lesson(18,8,'Mở rộng: phân tích vectơ theo ba hướng','Ba vectơ không đồng phẳng cho ba hướng độc lập để mô tả một vị trí.',
    r`Nếu \(\vec a,\vec b,\vec c\) không đồng phẳng thì mỗi vectơ \(\vec u\) viết được duy nhất dưới dạng \(x\vec a+y\vec b+z\vec c\). Có thể so sánh các hệ số tương ứng. Ba hướng không nhất thiết đôi một vuông góc.`,
    'Trong hình hộp OABC.O′A′B′C′, phân tích vectơ OB′ theo các vectơ OA, OC, OO′.',
    'Đi từ O đến B trong đáy trước, sau đó đi từ B lên B′.', [
      r`Đáy là hình bình hành nên \(\overrightarrow{OB}=\overrightarrow{OA}+\overrightarrow{OC}\).`,
      r`Thêm \(\overrightarrow{BB'}=\overrightarrow{OO'}\). Vậy ba hệ số trong biểu diễn của \(\overrightarrow{OB'}\) đều bằng 1.`
    ], 'Nếu chỉ đi tới trung điểm OB′, cả ba hệ số đều giảm một nửa.');

  lesson(19,8,'Hai mặt phẳng vuông góc','Muốn đo góc theo một cạnh chung, cắt hai mặt bằng một mặt phẳng vuông góc với cạnh ấy.',
    r`Hai mặt phẳng cắt nhau theo d. Từ cùng một điểm trên d, dựng trong mỗi mặt một đường vuông góc d. Góc giữa hai đường này là góc giữa hai mặt phẳng. Một mặt phẳng chứa đường thẳng vuông góc với mặt phẳng kia thì hai mặt phẳng vuông góc.`,
    'Cho hình chóp S.ABC có SA vuông góc (ABC). Chứng minh (SAB) vuông góc (ABC). Nếu AB vuông góc AC thì (SAB) và (SAC) tạo góc bao nhiêu?',
    'Tìm đường vuông góc với đáy trong (SAB). Ở câu sau hãy đổi sang giao tuyến SA.', [
      'Vì SA nằm trong (SAB) và vuông góc với đáy nên (SAB) vuông góc với đáy.',
      'Hai mặt bên có giao tuyến SA. Hai đường AB và AC trong từng mặt cùng vuông góc SA tại A. Góc giữa hai mặt bằng góc giữa AB và AC, tức 90°.'
    ], 'Nếu bỏ điều kiện AB vuông góc AC, hai mặt bên vẫn vuông góc với đáy nhưng chưa chắc vuông góc với nhau.');

  lesson(20,8,'Khoảng cách trong không gian','Tìm đoạn vuông góc trước, sau đó mới tính độ dài.',
    r`Nếu H là hình chiếu vuông góc của M lên mặt phẳng (P) thì \(d(M,(P))=MH\). Với mọi điểm A khác H thuộc (P), \(MA^2=MH^2+HA^2\) nên MH ngắn nhất. Khoảng cách giữa hai mặt phẳng song song là khoảng cách từ một điểm bất kì trên mặt này đến mặt kia.</p><p>Với hai đường chéo nhau, tìm đoạn nối có hai đầu nằm trên hai đường và vuông góc với cả hai. Độ dài đoạn vuông góc chung này là khoảng cách giữa hai đường.`,
    r`Trong hình hộp chữ nhật \(ABCD.A'B'C'D'\) có AB = 3, BC = 4, AA′ = 12. Tính khoảng cách từ A′ đến đáy và độ dài A′C.`,
    'Phân biệt đường chéo của hộp với chiều cao. Tính đường chéo đáy trước.', [
      'A′A vuông góc (ABCD), nên khoảng cách cần tìm là 12.',
      r`Đáy cho \(AC=\sqrt{3^2+4^2}=5\). Tam giác A′AC vuông tại A nên \(A'C=\sqrt{12^2+5^2}=13\).`
    ], 'Đoạn xiên 13 dài hơn đoạn vuông góc 12.');

  lesson(21,1,'Phương trình bậc hai theo một hàm lượng giác','Đặt ẩn phụ rồi kiểm tra miền giá trị trước khi tìm góc.',
    r`Nếu đặt \(t=\sin x\) hoặc \(t=\cos x\) thì \(-1\le t\le1\). Với \(t=\tan x\), không đặt điều kiện này; chỉ xét các góc mà tang xác định. Một giá trị t có thể cho nhiều góc khác nhau.`,
    r`Giải \(2\sin^2 x-5\sin x+2=0\) trên \([0;2\pi)\).`,
    'Tách tam thức theo t. Kiểm tra từng nghiệm có thể là tung độ trên đường tròn đơn vị không.', [
      r`Đặt \(t=\sin x\). Ta có \((2t-1)(t-2)=0\), nên \(t=1/2\) hoặc \(t=2\).`,
      r`Loại 2 vì lớn hơn 1. Trong một vòng, đường ngang ở độ cao 1/2 gặp đường tròn tại hai điểm.`,
      r`Hai góc là \(\pi/6\) và \(5\pi/6\).`
    ], 'Cả hai có sin bằng 1/2. Nếu đối số là 2x thì phải xét hai vòng cho 2x.');

  lesson(22,1,'Phương trình bậc nhất theo sin và côsin','Gộp hai dao động cùng tần số thành một hàm sin có góc dịch.',
    r`Với a, b không cùng bằng 0, đặt \(R=\sqrt{a^2+b^2}\). Chọn \(\cos\varphi=a/R\), \(\sin\varphi=b/R\). Khi đó \(a\sin x+b\cos x=R\sin(x+\varphi)\). Vế phải chỉ nhận giá trị từ −R đến R.`,
    r`Giải \(\sqrt3\sin x+\cos x=1\).`,
    'Chia cả hai vế cho 2. Góc nào có côsin bằng √3/2 và sin bằng 1/2?', [
      r`Dùng công thức cộng: \(\sin(x+\pi/6)=1/2\).`,
      r`Vậy \(x+\pi/6=\pi/6+2k\pi\) hoặc \(x+\pi/6=5\pi/6+2k\pi\).`,
      r`Trừ \(\pi/6\): \(x=2k\pi\) hoặc \(x=2\pi/3+2k\pi\), với \(k\in\mathbb Z\).`
    ], r`Thử x = 0 được 1. Với \(x=2\pi/3\), vế trái bằng \(3/2-1/2=1\).`);

  lesson(23,1,'Tập xác định và chu kì lượng giác','Đừng nhầm điều kiện để biểu thức có nghĩa với điều kiện để nó bằng 0.',
    r`\(\tan x=\sin x/\cos x\) loại \(x=\pi/2+k\pi\). Còn \(\cot x=\cos x/\sin x\) loại \(x=k\pi\), với \(k\in\mathbb Z\). Cả hai là hàm lẻ, có chu kì nhỏ nhất dương \(\pi\) và tập giá trị \(\mathbb R\).</p><p>Với \(a\ne0\), chu kì của \(\sin(ax+b)\) và \(\cos(ax+b)\) là \(2\pi/|a|\); với tang và côtang là \(\pi/|a|\).`,
    r`So sánh tập xác định của \(\sqrt{1-\cos x}\) và \(1/\sqrt{1-\cos x}\).`,
    'Tìm giá trị nhỏ nhất của 1 − cos x. Căn bằng 0 có làm hỏng cả hai biểu thức không?', [
      r`Do \(\cos x\le1\), biểu thức dưới căn không âm với mọi x thực. Hàm thứ nhất xác định trên \(\mathbb R\).`,
      r`Ở hàm thứ hai, mẫu phải khác 0. Loại \(\cos x=1\), tức \(x=2k\pi\), \(k\in\mathbb Z\).`
    ], 'Tại x = 0, hàm thứ nhất có giá trị 0, hàm thứ hai không xác định.');

  lesson(24,1,'Góc lượng giác và radian','Đọc chiều quay và số vòng, không chỉ nhìn hai tia đầu và cuối.',
    r`Một vòng bằng \(360^\circ=2\pi\) radian. Chiều ngược kim đồng hồ là chiều dương. Cùng tia đầu và tia cuối, các số đo chênh nhau một bội nguyên của \(2\pi\). Trên đường tròn bán kính R, cung ứng với một lượt quay góc \(\alpha\) radian có độ dài \(R|\alpha|\).`,
    'Tia cuối tạo góc 60° phía trên trục ngang dương. Nếu quay theo chiều kim đồng hồ từ trục đó, chưa đủ một vòng, góc đã quay bằng bao nhiêu radian?',
    'Góc cần tìm phải âm. Một vòng còn thiếu bao nhiêu độ?', [
      'Độ lớn của lượt quay là 360° − 60° = 300°. Theo chiều kim đồng hồ nên số đo là −300°.',
      r`Nhân với \(\pi/180\) để đổi ra radian, được \(-5\pi/3\).`
    ], r`Cộng thêm \(2\pi\) được \(\pi/3\). Hai góc có cùng tia cuối nhưng mô tả hai lượt quay khác nhau.`);

  lesson(25,1,'Công thức cộng và biến đổi lượng giác','Ghép các góc đặc biệt để tính góc mới, hoặc khai triển để triệt tiêu những số hạng đối nhau.',
    r`\[\begin{aligned}\sin(a+b)&=\sin a\cos b\\&\quad+\cos a\sin b,\\\cos(a-b)&=\cos a\cos b\\&\quad+\sin a\sin b.\end{aligned}\]Đổi b thành −b để có hai công thức còn lại. Cho \(b=a\) trong công thức cộng ta được \(\sin2a=2\sin a\cos a\), \(\cos2a=\cos^2a-\sin^2a\).`,
    r`Rút gọn \(\cos(a-b)+\cos(a+b)\). Áp dụng với \(a=2\pi/3\).`,
    'Khai triển hai côsin. Cặp tích nào có dấu ngược nhau?', [
      r`Hai tích \(\sin a\sin b\) trái dấu, hai tích \(\cos a\cos b\) cùng dấu. Tổng là \(2\cos a\cos b\).`,
      r`Vì \(\cos(2\pi/3)=-1/2\), kết quả là \(-\cos b\).`
    ], r`Thay b = 0, tổng ban đầu là \(2\cos(2\pi/3)=-1\), đúng bằng \(-\cos0\).`);

  lesson(26,2,'Hợp, giao và quy tắc cộng xác suất','Từ “hoặc” bao gồm cả trường hợp hai biến cố cùng xảy ra.',
    r`\(A\cup B\) nghĩa là ít nhất một biến cố xảy ra. \(A\cap B\) nghĩa là cả hai xảy ra. Khi cộng hai xác suất, phần chung bị tính hai lần, nên\[\begin{aligned}P(A\cup B)&=P(A)+P(B)\\&\quad-P(A\cap B).\end{aligned}\]Nếu hai biến cố xung khắc thì giao rỗng, không có phần trùng để trừ.`,
    'Rút ngẫu nhiên một thẻ trong 12 thẻ đánh số 1 đến 12. Tính xác suất số trên thẻ chia hết cho 2 hoặc 3.',
    'Có bao nhiêu số chia hết cho cả hai? Chúng là bội của số nào?', [
      'Có 6 số chẵn, 4 bội của 3. Hai số 6 và 12 có mặt ở cả hai danh sách.',
      r`Còn \(6+4-2=8\) thẻ thuận lợi. Xác suất là \(8/12=2/3\).`
    ], 'Bốn thẻ không thỏa là 1, 5, 7, 11. Đếm theo biến cố đối cũng cho 8 thẻ thuận lợi.');

  lesson(27,2,'Biến cố độc lập và quy tắc nhân','Độc lập không phải là xung khắc: hai biến cố độc lập vẫn có thể cùng xảy ra.',
    r`A và B độc lập khi việc xảy ra của biến cố này không làm thay đổi xác suất của biến cố kia. Khi đó \(P(A\cap B)=P(A)P(B)\). Hai biến cố xung khắc có xác suất dương không thể độc lập, vì xác suất giao bằng 0 trong khi tích dương.`,
    'Hai cầu thủ sút độc lập, mỗi người sút một lần với xác suất ghi bàn lần lượt 0,8 và 0,6. Xác suất có ít nhất một bàn là bao nhiêu?',
    'Biến cố đối của “ít nhất một bàn” là gì?', [
      'Xác suất trượt lần lượt là 0,2 và 0,4. Vì các lần sút độc lập, xác suất cả hai trượt là 0,2 × 0,4 = 0,08.',
      'Lấy 1 − 0,08 = 0,92, tức 92%.'
    ], 'Quy tắc cộng cũng cho 0,8 + 0,6 − 0,8 × 0,6 = 0,92.');

  lesson(28,3,'Cấp số nhân và tăng trưởng theo phần trăm','Khi mỗi bước nhân cùng một hệ số, số mũ đếm số lần thay đổi.',
    r`Cấp số nhân thỏa \(u_{n+1}=qu_n\). Với \(n\ge2\), \(u_n=u_1q^{n-1}\). Lấy tổng trừ q lần tổng, các số hạng giữa triệt tiêu. Nếu \(q\ne1\) thì \(S_n=u_1(1-q^n)/(1-q)\); nếu \(q=1\) thì \(S_n=nu_1\).`,
    'Một máy mới giá 500 triệu đồng, mỗi năm giảm 10% so với năm ngay trước. Sau ba năm máy còn giá bao nhiêu?',
    'Sau một năm, máy còn bao nhiêu phần trăm giá cũ? Chọn thời điểm mua là năm 0.', [
      'Mỗi năm nhân giá hiện tại với 0,9. Hai năm đầu lần lượt còn 450 và 405 triệu đồng.',
      r`Sau năm thứ ba còn \(500\cdot0{,}9^3=364{,}5\) triệu đồng.`
    ], 'Không trừ đều 50 triệu mỗi năm. Năm thứ ba chỉ giảm 10% của 405 triệu.');

  lesson(29,4,'Giới hạn một phía và hàm số liên tục','Tại điểm nối, so sánh giới hạn bên trái, giới hạn bên phải và giá trị của hàm.',
    r`Giới hạn hữu hạn tại a tồn tại nếu hai giới hạn một phía hữu hạn và bằng nhau. Để liên tục tại a, hàm còn phải xác định tại a và \(\lim_{x\to a} f(x)=f(a)\).`,
    r`Tìm m để hàm liên tục tại 0.\[f(x)=\begin{cases}x+2m&x < 0,\\x^2+x+1&x\ge0.\end{cases}\]`,
    'Mỗi phía dùng một công thức. Dấu bằng nằm ở nhánh nào?', [
      r`Với \(x\to0^-\), giới hạn là \(2m\). Với \(x\to0^+\), giới hạn là 1.`,
      r`Nhánh thứ hai nhận 0 nên \(f(0)=1\). Cần \(2m=1\), suy ra \(m=1/2\).`
    ], 'Khi m = 1/2, hai nhánh cùng tiến đến điểm (0; 1). Nếu chỉ sửa f(0) thành 2 thì giới hạn vẫn là 1 nhưng không còn liên tục.');

  lesson(30,5,'Quy tắc tính đạo hàm','Nhìn phép toán ngoài cùng trước: tổng, tích, thương hay hàm hợp?',
    r`Đạo hàm của hằng số bằng 0, \((x^n)'=nx^{n-1}\) với n nguyên dương. Đạo hàm của tổng bằng tổng đạo hàm. Với các hàm khả vi: \((uv)'=u'v+uv'\) và \((u/v)'=(u'v-uv')/v^2\) khi \(v\ne0\). Hàm hợp có \((f(u))'=f'(u)u'\).</p><p>Với góc đo bằng radian: \((\sin x)'=\cos x\), \((\cos x)'=-\sin x\). Tại các điểm xác định, \((\tan x)'=1/\cos^2 x\) và \((\cot x)'=-1/\sin^2 x\).</p><p>Với \(a>0,a\ne1\), ta có \((a^x)'=a^x\ln a\), còn \((\log_a x)'=1/(x\ln a)\) với x dương. Lấy \(a=e\) được \((e^x)'=e^x\) và \((\ln x)'=1/x\).`,
    r`Tính đạo hàm của \(y=x^2\sin(3x)\).`,
    'Phép ngoài cùng là phép nhân. Trong thừa số thứ hai còn có một hàm hợp.', [
      r`Đặt \(u=x^2, v=\sin(3x)\). Được \(u'=2x\) và \(v'=3\cos(3x)\).`,
      r`Theo quy tắc tích, \(y'=2x\sin(3x)+3x^2\cos(3x)\).`
    ], 'Nếu thiếu hệ số 3, em đã bỏ đạo hàm của hàm trong. Nếu chỉ có một số hạng, xem lại quy tắc tích.');

  lesson(31,5,'Tiếp tuyến, vận tốc và đạo hàm cấp hai','Đạo hàm của vị trí cho vận tốc. Đạo hàm của vận tốc cho gia tốc.',
    r`Tiếp tuyến tại điểm có hoành độ a có phương trình \(y=f(a)+f'(a)(x-a)\). Gọi \(f''=(f')'\) là đạo hàm cấp hai. Với vị trí \(s(t)\) tính theo mét và thời gian tính theo giây, vận tốc có đơn vị m/s, gia tốc có đơn vị m/s².`,
    r`Một vật chuyển động thẳng với \(s(t)=t^3-3t\). Tại \(t=2\), tính vận tốc, gia tốc và viết tiếp tuyến của đồ thị vị trí theo thời gian.`,
    'Tìm ba số: s(2), đạo hàm lần một và lần hai tại 2.', [
      r`\(s(2)=2\) m. Ta có \(v(t)=3t^2-3\) và \(a(t)=6t\).`,
      r`Tại 2 giây, vận tốc là 9 m/s, gia tốc là 12 m/s².`,
      r`Tiếp tuyến có hệ số góc 9, đi qua (2; 2), nên \(y=2+9(t-2)\).`
    ], 'Thay t = 2 vào đường tiếp tuyến được 2. Không dùng gia tốc làm hệ số góc của đồ thị vị trí.');

  lesson(32,7,'Đường thẳng song song với mặt phẳng','Để chứng minh song song, vừa tìm một hướng trong mặt phẳng vừa loại khả năng đường nằm trong mặt phẳng.',
    r`Nếu d không nằm trong (P) và d song song với một đường trong (P) thì \(d\parallel(P)\). Nếu (Q) chứa d và cắt (P) theo một giao tuyến, giao tuyến ấy song song với d.`,
    'Cho hình chóp S.ABC. M và N là trung điểm của SB và SC. Chứng minh MN song song (ABC).',
    'Xét tam giác SBC. Mặt bên (SBC) gặp đáy ở đường nào?', [
      'MN là đường trung bình của tam giác SBC nên MN song song BC.',
      'M ở trên SB và khác B nên M không nằm trong đáy. Vậy MN không nằm trong (ABC).',
      'Vì BC nằm trong (ABC), đủ hai điều kiện để kết luận MN song song (ABC).'
    ], 'MN nằm trong (SBC), nên không được nói MN song song với chính (SBC).');

  lesson(33,8,'Đường vuông góc với mặt phẳng và góc đường – mặt','Chứng minh vuông góc bằng hai hướng cắt nhau. Đo góc bằng hình chiếu.',
    r`Một đường vuông góc với hai đường cắt nhau nằm trong (P) thì vuông góc với (P). Góc giữa một đường xiên và (P) là góc giữa đường đó với hình chiếu vuông góc của nó lên (P). Trường hợp đường vuông góc với (P), quy ước góc bằng 90°.`,
    'Cho SA vuông góc với cả AB và AC của tam giác ABC. Biết SA = 3, AB = 4. Tính sin của góc giữa SB và (ABC).',
    'Tìm ảnh của S và B khi chiếu vuông góc xuống đáy.', [
      'AB, AC cắt nhau, nên SA vuông góc (ABC). S chiếu xuống A, còn B giữ nguyên.',
      'Hình chiếu SB là AB, nên góc cần tìm là SBA. Tam giác SAB vuông tại A cho SB = 5.',
      r`Vậy \(\sin\widehat{SBA}=SA/SB=3/5\).`
    ], 'Góc ASB là góc với đường vuông góc, phụ với góc cần tìm.');

  lesson(34,8,'Thể tích khối lăng trụ và khối chóp','Đo chiều cao vuông góc với đáy, không đo dọc theo cạnh xiên.',
    r`Với diện tích đáy B và chiều cao h, thể tích khối lăng trụ là \(Bh\), thể tích khối chóp là \(Bh/3\). Đổi các độ dài về cùng đơn vị trước khi tính; thể tích mang đơn vị khối.`,
    'Khối chóp có đáy vuông cạnh 6 cm. Chân đường cao là tâm đáy, cạnh bên dài 5 cm. Tính thể tích chính xác.',
    'Từ tâm hình vuông tới một đỉnh dài bằng nửa đường chéo. Dùng tam giác vuông chứa cạnh bên.', [
      r`Đường chéo đáy dài \(6\sqrt2\) cm. Từ tâm tới đỉnh đáy dài \(3\sqrt2\) cm.`,
      r`Chiều cao \(h=\sqrt{25-18}=\sqrt7\) cm.`,
      r`Thể tích \(V=36\sqrt7/3=12\sqrt7\) cm³.`
    ], 'Chiều cao nhỏ hơn cạnh bên 5 cm. Khối lăng trụ cùng đáy và chiều cao có thể tích gấp ba.');

  lesson(35,9,'Lũy thừa và lôgarit','Lôgarit trả lời câu hỏi: cần nâng cơ số lên số mũ nào?',
    r`Cho \(a>0,a\ne1\) và \(b>0\). Ta có \(\log_a b=c\) khi và chỉ khi \(a^c=b\). Với x, y dương, \(\log_a(xy)=\log_a x+\log_a y\) và \(\log_a(x^k)=k\log_a x\). Không có quy tắc tách lôgarit của một tổng.`,
    r`Tính \(\log_2(8\sqrt2)\) theo hai cách.`,
    'Viết 8 và căn 2 thành lũy thừa cùng cơ số.', [
      r`\(8\sqrt2=2^3\cdot2^{1/2}=2^{7/2}\), nên kết quả bằng \(7/2\).`,
      r`Hoặc tách tích: \(\log_2 8+\log_2\sqrt2=3+1/2\).`
    ], 'Số trong lôgarit nằm giữa 8 và 16 nên kết quả phải nằm giữa 3 và 4.');

  lesson(36,9,'Hàm số mũ và hàm số lôgarit','Nhìn cơ số để biết chiều biến thiên. Đổi chỗ đầu vào và đầu ra để chuyển giữa hai đồ thị.',
    r`Khi \(a>0,a\ne1\), hàm \(y=a^x\) nhận mọi x thực và cho giá trị dương. Hàm ngược \(y=\log_a x\) chỉ nhận x dương và cho mọi giá trị thực. Hai đồ thị đối xứng qua \(y=x\). Cả hai đồng biến nếu \(a>1\), nghịch biến nếu \(0 < a < 1\).`,
    r`Xếp theo thứ tự tăng dần: \((1/2)^{-1}\), \((1/2)^0\), \((1/2)^3\).`,
    'Cơ số nằm giữa 0 và 1. Số mũ tăng làm giá trị thay đổi theo hướng nào?', [
      'Số mũ lớn nhất là 3 nhưng giá trị tương ứng nhỏ nhất, bằng 1/8.',
      'Hai giá trị còn lại là 1 và 2. Thứ tự tăng là 1/8, 1, 2.'
    ], r`Lấy lôgarit cơ số 1/2 của ba giá trị vừa xếp, được lần lượt 3, 0, −1, đúng thứ tự giảm.`);

  lesson(37,9,'Phương trình và bất phương trình mũ, lôgarit','Ghi miền xác định, đưa về cùng cơ số rồi mới so sánh.',
    r`Với \(a>0,a\ne1\), hai lũy thừa cùng cơ số bằng nhau khi hai số mũ bằng nhau. Lôgarit cùng cơ số bằng nhau khi hai đối số dương và bằng nhau. Với bất phương trình, cơ số trong khoảng (0; 1) làm đảo chiều so sánh.`,
    r`Giải \(\log_{1/2}(x-1)\ge-2\).`,
    'Đối số cần dương. Viết −2 thành lôgarit cùng cơ số, rồi xét chiều biến thiên.', [
      r`Điều kiện \(x-1>0\), tức \(x>1\). Ta có \((1/2)^{-2}=4\).`,
      r`Vì hàm nghịch biến nên \(x-1\le4\). Kết hợp điều kiện, ta có \(1 < x\le5\).`
    ], 'Tại x = 5, hai vế bằng nhau. Tại x = 1, lôgarit không có nghĩa nên không nhận.');

  lesson(38,10,'Mẫu số liệu ghép nhóm và số trung bình','Dùng trung điểm của từng nhóm làm đại diện và tính trung bình có trọng số.',
    r`Khoảng \([a;b)\) nhận a nhưng loại b. Trung điểm \(c=(a+b)/2\) đại diện cho nhóm. Tần số f cho biết nhóm có bao nhiêu quan sát. Với n là tổng các tần số, số trung bình của mẫu ghép nhóm là \(\bar x=\sum f_i c_i/n\). Đó là ước lượng vì ta không biết từng giá trị gốc.`,
    'Thời gian chờ (phút) thuộc ba nhóm [0; 4), [4; 8), [8; 12) với tần số 2, 5, 3. Ước lượng thời gian chờ trung bình.',
    'Nếu thay từng số đo bằng trung điểm nhóm, số 6 sẽ xuất hiện bao nhiêu lần?', [
      'Ba trung điểm là 2, 6, 10. Cỡ mẫu là 2 + 5 + 3 = 10.',
      'Tổng đại diện bằng 2 × 2 + 5 × 6 + 3 × 10 = 64. Chia cho 10 được 6,4 phút.'
    ], 'Không chia cho ba nhóm. Tần số không bằng nhau nên trung bình của ba trung điểm không phải kết quả cần tìm.');

  lesson(39,10,'Trung vị, tứ phân vị và mốt của mẫu ghép nhóm','Tần số tích lũy chỉ ra nhóm chứa vị trí cần tìm. Nội suy để ước lượng bên trong nhóm.',
    r`Với \(r=1,2,3\), xét vị trí \(p=rn/4\). Tìm nhóm có tần số tích lũy lần đầu đạt hoặc vượt p. Gọi L là đầu trái nhóm, h là độ rộng, f là tần số và F là tổng tần số trước nhóm. Khi các nhóm liền nhau, dùng\[Q_r=L+\frac{p-F}{f}h.\]Trung vị là \(Q_2\). Với các nhóm rộng bằng nhau và một nhóm giữa có tần số cao nhất, đặt \(d_1,d_2\) là hai chênh lệch giữa tần số đó và tần số nhóm trước, sau. Ước lượng mốt bằng \(L+h d_1/(d_1+d_2)\) với L, h của nhóm mốt.`,
    'Ba nhóm [0; 10), [10; 20), [20; 30) có tần số 4, 10, 6. Tìm trung vị và mốt ước lượng.',
    'Cộng dồn được 4, 14, 20. Vị trí thứ 10 nằm trong nhóm nào?', [
      r`Cả nhóm trung vị và nhóm mốt đều là [10; 20). Với trung vị, \(p=10,F=4,f=10\).`,
      r`\(Q_2=10+10(10-4)/10=16\).`,
      r`Hai chênh lệch là 6 và 4. Mốt ước lượng là \(10+10\cdot6/(6+4)=16\).`
    ], 'Hai kết quả cùng nằm trong nhóm [10; 20). Chúng bằng nhau trong ví dụ này nhưng không phải lúc nào cũng bằng nhau.');

  lesson(40,4,'Tổng cấp số nhân lùi vô hạn','Một dãy số hạng tiến về 0 chưa đủ để khẳng định tổng vô hạn hữu hạn. Với cấp số nhân, hãy kiểm tra công bội.',
    r`Khi \(|q| < 1\), ta có \(q^n\to0\). Từ tổng n số hạng đầu \(S_n=u_1(1-q^n)/(1-q)\), suy ra tổng vô hạn \(S=u_1/(1-q)\). S có thể là giới hạn mà không tổng hữu hạn nào đạt tới.`,
    'Một quả bóng rơi từ độ cao 3 m. Sau mỗi lần chạm đất nó nảy lên bằng nửa độ cao vừa rơi. Tổng quãng đường trong mô hình vô hạn là bao nhiêu?',
    'Đếm lần rơi đầu đúng một lần. Mỗi lần nảy sau đó có cả chiều lên và chiều xuống.', [
      r`Các độ cao nảy lên là \(3/2,3/4,3/8,\ldots\), có công bội 1/2.`,
      r`Tổng đường đi lên bằng \((3/2)/(1-1/2)=3\) m.`,
      'Tổng đường đi xuống là 3 m ban đầu và 3 m sau các lần nảy. Tổng hai chiều bằng 9 m.'
    ], 'Sau lần rơi đầu và hai lượt nảy lên xuống, bóng đã đi 7,5 m. Phần đường còn lại là 1,5 m.');

  // Keep the legacy review IDs and their score denominators, but put the
  // review after the lessons rather than starting the course at “Bài 99”.
  return [...items, ...G11_REVIEWS].sort((a,b) => a.chapter-b.chapter || a.num-b.num);
})();
