// The lesson numbers are site IDs, not textbook page or chapter numbers.
// Keep 1–30 stable for bookmarks and saved quizzes. Additional topics start at 31.
const G10_CHAPTERS = [
  { id: 1, title: 'Mệnh đề và tập hợp' },
  { id: 2, title: 'Bất đẳng thức và bất phương trình', intro: 'Ôn dấu và phép biến đổi trước khi vẽ miền nghiệm và tìm phương án tối ưu.' },
  { id: 3, title: 'Hàm số, tam thức và phương trình bậc hai' },
  { id: 4, title: 'Vectơ và tọa độ' },
  { id: 5, title: 'Tích vô hướng và hệ thức lượng trong tam giác' },
  { id: 6, title: 'Đường thẳng trong mặt phẳng tọa độ', intro: 'Từ một điểm và một hướng, viết phương trình. Dùng phương trình để xét giao điểm, góc và khoảng cách.' },
  { id: 7, title: 'Đường tròn và ba đường conic' },
  { id: 8, title: 'Đại số tổ hợp' },
  { id: 9, title: 'Số gần đúng và thống kê mẫu số liệu không ghép nhóm' },
  { id: 10, title: 'Xác suất theo định nghĩa cổ điển' },
];

const G10_LESSONS = (() => {
  const r = String.raw;
  const items = [];
  // All fields here are authored HTML. Never interpolate a student's input.
  function lesson(num, chapter, title, summary, concept, question, hint, steps, check) {
    items.push({
      id: `g10-b${num}`, num, chapter, title, summary,
      exercises: G10_PRACTICE[num], examExamples: [],
      get body() {
        return `<p>${summary}</p>
          <div class="definition">${concept}</div>
          ${g10LessonFigure(num)}
          <section class="example worked-example">
            <h2>Thử giải trên giấy</h2><p>${question}</p>
            <details class="hint"><summary>Bắt đầu từ đâu?</summary><p>${hint}</p></details>
            <details class="check"><summary>Xem lời giải từng bước</summary>
              <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
              <p><strong>Kiểm tra lại.</strong> ${check}</p>
            </details>
          </section>
          ${this.examExamples.length ? `<details class="check exam-examples"><summary>Thử sức với đề cuối kỳ I</summary>
            <p>THPT Phùng Khắc Khoan · Tìm đúng mã và số câu trong ảnh đề. Hãy thử làm trước khi mở gợi ý.</p>
            <ul>${this.examExamples.map(e => `<li><a href="#/g/10/lesson/${e.id}">Mã ${e.code} · ${e.label} · ${e.topic}</a></li>`).join('')}</ul>
          </details>` : ''}`;
      },
    });
  }

  lesson(1, 1, 'Mệnh đề', 'Phân biệt một câu sai với một câu chưa có giá trị đúng, sai.',
    r`<p><strong>Mệnh đề</strong> là câu khẳng định có giá trị đúng hoặc sai. “7 là số chẵn” sai nhưng vẫn là mệnh đề. “Hãy tính tổng” là yêu cầu. “\(x>3\)” còn phụ thuộc vào \(x\).</p>
      <p>Phủ định “mọi” bằng “tồn tại ít nhất một” và phủ định điều kiện phía sau. Phủ định “tồn tại” thì làm ngược lại.</p>
      <p>Trong \(P\Rightarrow Q\), P là điều kiện đủ để có Q; Q là điều kiện cần để có P. Chỉ khi cả hai chiều đúng mới viết \(P\Leftrightarrow Q\).</p>`,
    r`Phủ định mệnh đề “Mọi số nguyên \(n\) đều có \(n^2>n\)”. Mệnh đề ban đầu đúng hay sai?`,
    'Muốn bác bỏ câu nói về tất cả các số, em cần bao nhiêu phản ví dụ?', [
      r`Giữ miền số nguyên. Đổi \(\forall\) thành \(\exists\) và đổi \(>\) thành \(\le\).`,
      r`Phủ định là “Có một số nguyên \(n\) sao cho \(n^2\le n\)”. Chọn \(n=1\): \(1^2=1\).`,
      'Phủ định đúng, nên câu ban đầu sai.'
    ], 'Nếu chỉ đổi thành dấu nhỏ hơn, em bỏ sót chính trường hợp bằng nhau.');

  lesson(2, 1, 'Tập hợp', 'Đọc điều kiện, xác định tập số đang xét rồi liệt kê mỗi phần tử một lần.',
    r`<p>\(x\in A\) nghĩa là x thuộc A. Tập rỗng \(\varnothing\) không có phần tử nào, còn \(\{0\}\) có một phần tử. Ở đây \(\mathbb N\) gồm cả 0, còn \(\mathbb Z\) gồm các số nguyên âm, 0 và các số nguyên dương.</p>
      <p>Dấu ngoặc vuông nhận đầu mút, ngoặc tròn loại đầu mút. Không nhận \(\pm\infty\) như một số.</p>`,
    r`Có bao nhiêu phần tử trong \(A=\{x\in\mathbb Z\mid -3 < x\le 2\}\)?`,
    'Chấm hai đầu trên trục số. Bắt đầu từ số nguyên đầu tiên bên phải −3.', [
      '−3 bị loại vì dấu nhỏ hơn nghiêm ngặt. Số 2 được nhận vì có dấu bằng.',
      r`\(A=\{-2,-1,0,1,2\}\), có 5 phần tử.`
    ], 'Tính cả hai đầu của dãy nguyên liên tiếp: 2 − (−2) + 1 = 5.');

  lesson(3, 1, 'Tập con và tập bằng nhau', 'Một phần tử nằm ngoài tập đích là đủ để bác bỏ quan hệ tập con.',
    r`<p>\(A\subseteq B\) nếu mọi phần tử của A đều thuộc B. Luôn có \(\varnothing\subseteq A\) và \(A\subseteq A\). Hai tập bằng nhau khi mỗi tập là tập con của tập kia.</p>
      <p>Phân biệt \(2\in A\) với \(\{2\}\subseteq A\): một bên là số, một bên là tập chỉ chứa số ấy.</p>`,
    'Một đội có ba bạn An, Bình, Chi. Có bao nhiêu nhóm con chứa An, kể cả nhóm đủ ba người?',
    'An đã được chọn. Mỗi bạn còn lại có mấy khả năng?', [
      'Bình có thể tham gia hoặc không. Trong mỗi trường hợp, Chi cũng có hai lựa chọn.',
      'Có 2 × 2 = 4 nhóm: An; An và Bình; An và Chi; cả ba.'
    ], r`Một tập n phần tử có \(2^n\) tập con. Ở đây chỉ có hai người được tự do chọn tham gia hay không, nên dùng \(2^2\).`);

  lesson(4, 1, 'Các phép toán tập hợp', 'Dùng câu hỏi “thuộc một tập, cả hai hay chỉ tập đầu?” để chọn phép toán.',
    r`<p>\(A\cup B\) nhận phần tử thuộc ít nhất một tập. \(A\cap B\) chỉ nhận phần tử chung. \(A\setminus B\) giữ phần thuộc A nhưng không thuộc B. Nếu \(A\subseteq U\) thì \(U\setminus A\) là phần bù của A trong U.</p>`,
    r`Cho \(A=[-2;4)\), \(B=(1;6]\). Tìm giao, hợp và hiệu \(A\setminus B\).`,
    'Xét riêng 1 và 4. Có mặt ở một tập đã đủ để được nhận vào giao chưa?', [
      r`Phần chung ở giữa 1 và 4, loại cả hai đầu: \(A\cap B=(1;4)\).`,
      r`Hai khoảng chồng lên nhau nên hợp nối liền từ −2 đến 6: \(A\cup B=[-2;6]\).`,
      r`Bỏ khỏi A những số thuộc B. Vì \(1\notin B\) nên \(A\setminus B=[-2;1]\).`
    ], 'Số 4 chỉ thuộc B nên có mặt trong hợp nhưng không có mặt trong giao hay hiệu A trừ B.');

  lesson(5, 2, 'Bất đẳng thức', 'Cộng cùng một lượng giữ nguyên thứ tự. Nhân với số âm đảo thứ tự.',
    r`<p>Nếu \(a>b\) thì \(a-b>0\). Cộng c vào cả hai vế giữ nguyên hiệu. Nhân với c làm hiệu thành \(c(a-b)\): dương nếu \(c>0\), âm nếu \(c<0\), bằng 0 nếu \(c=0\).</p>`,
    r`Với \(a\lt b\), so sánh \(3-2a\) và \(3-2b\). Có suy ra \(a^2\lt b^2\) không?`,
    'Xét dấu của hệ số −2. Với câu hỏi sau, thử hai số âm.', [
      r`Nhân với −2: \(-2a>-2b\). Cộng 3 vào hai vế: \(3-2a>3-2b\).`,
      r`Chọn \(a=-3,b=-1\). Khi đó \(a^2=9>1=b^2\), nên không thể kết luận như vậy.`
    ], 'Bình phương giữ thứ tự trên các số không âm, không giữ thứ tự trên toàn bộ trục số.');

  lesson(6, 2, 'Bất phương trình một ẩn', 'Tìm tất cả giá trị làm bất đẳng thức đúng, không chỉ một giá trị thử.',
    r`<p>Phép biến đổi tương đương giữ nguyên tập nghiệm. Chuyển vế bằng cách cộng hoặc trừ cùng một biểu thức. Chỉ chia hai vế khi biết số chia khác 0 và biết dấu của nó.</p>`,
    'Thẻ xe còn 65 nghìn đồng. Giữ lại ít nhất 9 nghìn, mỗi lượt đi hết 8 nghìn. Đi được tối đa mấy lượt?',
    'Sau n lượt, thẻ còn bao nhiêu nghìn đồng? “Ít nhất” có cho phép đúng bằng 9 không?', [
      r`Gọi n là số lượt, \(n\in\mathbb N\). Cần \(65-8n\ge9\).`,
      r`Trừ 65 được \(-8n\ge-56\). Chia cho −8, đổi chiều: \(n\le7\). Tối đa 7 lượt.`
    ], '7 lượt còn đúng 9 nghìn. 8 lượt chỉ còn 1 nghìn, không đạt yêu cầu.');

  lesson(7, 2, 'Dấu của nhị thức bậc nhất', 'Tìm điểm đổi dấu trước, rồi đọc hai phía của nghiệm.',
    r`<p>Với \(f(x)=ax+b\), \(a\ne0\), đặt \(x_0=-b/a\). Ta có \(f(x)=a(x-x_0)\). Bên phải \(x_0\), nhị thức cùng dấu với a. Bên trái, nó trái dấu với a. Tại nghiệm, giá trị bằng 0.</p>`,
    r`Tìm điều kiện để \(\sqrt{6-2x}\) có nghĩa và để \(1/\sqrt{6-2x}\) có nghĩa.`,
    'Trước tiên xét dấu 6 − 2x. Tại điểm bằng 0, có phép chia nào không thực hiện được?', [
      r`Viết \(6-2x=-2(x-3)\). Biểu thức dương bên trái 3 và âm bên phải 3.`,
      r`Căn bậc hai cần \(6-2x\ge0\), nên \(x\le3\). Căn ở mẫu còn phải khác 0, nên \(x<3\).`
    ], 'Thử x = 3: căn bằng 0 nhưng 1 chia cho 0 không có nghĩa.');

  lesson(8, 3, 'Hàm số bậc hai', 'Viết về dạng bình phương để đọc đỉnh, trục đối xứng và cực trị.',
    r`<p>Đồ thị \(y=ax^2+bx+c\), \(a\ne0\), là parabol. Viết \(y=a(x-h)^2+k\) thì đỉnh là \((h;k)\), trục đối xứng là \(x=h=-b/(2a)\).</p>
      <p>Nếu \(a>0\), hàm giảm bên trái đỉnh rồi tăng bên phải, giá trị nhỏ nhất là k. Nếu \(a<0\), chiều biến thiên đảo lại và k là giá trị lớn nhất.</p>`,
    r`Cổng vòm có độ cao \(h(x)=-x^2+4x\) mét, với \(0\le x\le4\). Xe rộng 2 m, cao 3,2 m, đi chính giữa thì có lọt không?`,
    'Xe có hai mép cách trục giữa 1 m. Đừng chỉ so chiều cao với đỉnh cổng.', [
      r`Hoàn thành bình phương: \(h(x)=4-(x-2)^2\). Đỉnh cao 4 m tại \(x=2\).`,
      r`Hai mép xe ở \(x=1\) và \(x=3\). Tại đó cổng chỉ cao \(4-1=3\) m. Xe không lọt.`
    ], 'Độ cao nhỏ nhất trên bề ngang xe nằm ở hai mép, không phải chính giữa.');

  lesson(9, 3, 'Dấu của tam thức bậc hai', 'Nhìn vị trí của parabol so với trục hoành để giải bất phương trình.',
    r`<p>Đặt \(f(x)=ax^2+bx+c\), \(a\ne0\), \(\Delta=b^2-4ac\).</p>
      <ul><li>Hai nghiệm phân biệt: ngoài hai nghiệm cùng dấu với a, giữa hai nghiệm trái dấu với a.</li><li>Nghiệm kép: cùng dấu với a trừ tại nghiệm, nơi giá trị bằng 0.</li><li>Không có nghiệm thực: luôn cùng dấu với a.</li></ul>`,
    r`Giải \(-x^2+4x-3\ge0\).`,
    'Tách thành tích. Hệ số bậc hai là số âm, nên miền dương nằm ở đâu?', [
      r`Ta có \(f(x)=-(x-1)(x-3)\), hai nghiệm là 1 và 3.`,
      'Giữa 1 và 3, hai thừa số trái dấu, đổi dấu tích được số dương. Bên ngoài, giá trị âm.',
      r`Dấu \(\ge\) cho phép bằng 0 nên nhận cả hai nghiệm: \(x\in[1;3]\).`
    ], 'Tại 2 giá trị bằng 1, tại 0 bằng −3. Nếu đổi thành dấu lớn hơn thì loại 1 và 3.');

  lesson(10, 4, 'Vectơ trong mặt phẳng', 'Độ dài chỉ cho biết đi bao xa. Vectơ còn cho biết đi theo hướng nào.',
    r`<p>\(\overrightarrow{AB}\) có điểm đầu A, điểm cuối B. Độ dài \(|\overrightarrow{AB}|=AB\) không âm. Hai vectơ khác vectơ-không bằng nhau khi cùng hướng và cùng độ dài. Mọi vectơ có điểm đầu trùng điểm cuối đều bằng \(\vec 0\).</p>`,
    r`Trong hình bình hành ABCD, vectơ nào bằng \(\overrightarrow{AB}\): \(\overrightarrow{CD}\) hay \(\overrightarrow{DC}\)?`,
    'Đặt ngón tay ở A rồi đi đến B. Từ góc nào ở cạnh đối diện em đi được đúng như thế?', [
      'Hai cạnh đối song song và bằng nhau nên đã thỏa điều kiện độ dài.',
      r`Từ D đến C cùng hướng với từ A đến B. Vì vậy \(\overrightarrow{AB}=\overrightarrow{DC}\).`,
      r`Đổi thứ tự hai đầu: \(\overrightarrow{CD}=-\overrightarrow{AB}\).`
    ], 'Chỉ biết hai đoạn thẳng bằng nhau chưa đủ để kết luận hai vectơ bằng nhau.');

  lesson(11, 4, 'Tổng và hiệu của hai vectơ', 'Ghép hai chặng bằng cách đặt đầu chặng sau tại cuối chặng trước.',
    r`<p>Quy tắc ba điểm: \(\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}\). Với hình bình hành ABCD, tổng hai vectơ cạnh xuất phát từ A là vectơ đường chéo \(\overrightarrow{AC}\). Trừ một vectơ là cộng vectơ đối.</p>`,
    'Một người đi 3 km về đông rồi 4 km về bắc. Độ dài vectơ dịch chuyển có bằng quãng đường đã đi không?',
    'Nối vị trí đầu với vị trí cuối. Hai chặng vuông góc tạo thành tam giác gì?', [
      'Quãng đường là 3 + 4 = 7 km, cộng theo đường thực đi.',
      r`Hai vectơ nối đuôi có tổng là vectơ từ đầu đến cuối. Độ dài là \(\sqrt{3^2+4^2}=5\) km.`
    ], 'Nếu quay lại theo đường thẳng 5 km, tổng ba vectơ bằng vectơ-không dù đã đi 12 km.');

  lesson(12, 4, 'Hiệu của hai vectơ', 'Khi hai mũi tên cùng gốc, tìm đúng chiều mũi tên nối hai đầu còn lại.',
    r`<p>Với cùng điểm đầu A, \(\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}\). Đi từ điểm cuối của vectơ đứng sau dấu trừ (C) tới điểm cuối của vectơ đứng trước (B).</p>`,
    r`Cho \(A(1;1), B(3;4), C(2;3)\). Tính \(\overrightarrow{AB}-\overrightarrow{AC}\) theo hai cách.`,
    'Viết vectơ đối của AC, sau đó đổi thứ tự phép cộng để ghép đường đi.', [
      r`\(\overrightarrow{CA}+\overrightarrow{AB}=\overrightarrow{CB}\). Từ C đến B, mỗi tọa độ tăng 1, nên được \((1;1)\).`,
      r`Mặt khác, \(\overrightarrow{AB}=(2;3)\) và \(\overrightarrow{AC}=(1;2)\). Hiệu cũng bằng \((1;1)\).`
    ], r`Cộng lại \(\overrightarrow{AC}+\overrightarrow{CB}=\overrightarrow{AB}\). Nếu đi từ B sang C, em sẽ được dấu ngược.`);

  lesson(13, 4, 'Tích của vectơ với một số', 'Dùng dấu của hệ số để xác định hướng, dùng giá trị tuyệt đối của nó để tính độ dài.',
    r`<p>\(|k\vec u|=|k|\,|\vec u|\). Với \(\vec u\ne\vec0\), tích cùng hướng khi \(k>0\), ngược hướng khi \(k<0\). Tích bằng \(\vec0\) khi \(k=0\) hoặc \(\vec u=\vec0\).</p>`,
    r`A và B khác nhau. Tìm vị trí M thỏa \(3\overrightarrow{MA}+2\overrightarrow{MB}=\vec0\).`,
    'Đưa cả hai vectơ về cùng điểm đầu A. Hãy đi từ M qua A tới B.', [
      r`Thay \(\overrightarrow{MB}=\overrightarrow{MA}+\overrightarrow{AB}\) vào điều kiện.`,
      r`Được \(5\overrightarrow{MA}+2\overrightarrow{AB}=\vec0\), nên \(\overrightarrow{AM}=\frac25\overrightarrow{AB}\).`,
      'Hệ số nằm giữa 0 và 1, nên M nằm giữa A và B, với AM : MB = 2 : 3.'
    ], 'Nếu AB = 10 thì AM = 4, MB = 6. Hai vectơ từ M ngược hướng và 3 × 4 = 2 × 6.');

  lesson(14, 4, 'Hệ trục tọa độ', 'Đọc hoành độ trước, tung độ sau. Một tọa độ bằng 0 nghĩa là điểm nằm trên trục.',
    r`<p>Trên hệ trục vuông góc Oxy, \(M(x;y)\) nghĩa là \(\overrightarrow{OM}=x\vec i+y\vec j\), với hai vectơ đơn vị theo hai trục. Qua Ox, giữ x và đổi dấu y. Qua Oy, giữ y và đổi dấu x.</p>`,
    r`Cho \(M(4;-2)\). Tìm điểm N đối xứng với M qua Oy và trung điểm I của MN.`,
    'Gấp mặt phẳng theo trục đứng. Hai điểm có còn ở cùng độ cao không?', [
      r`Giữ tung độ −2 và đổi dấu hoành độ được \(N(-4;-2)\).`,
      r`Lấy trung bình từng cặp tọa độ: \(x_I=(4-4)/2=0\), \(y_I=-2\). Vậy \(I(0;-2)\).`
    ], 'I nằm trên Oy và cách M, N cùng 4 đơn vị.');

  lesson(15, 4, 'Tọa độ của vectơ', 'Lấy tọa độ điểm cuối trừ tọa độ điểm đầu, kể cả khi điểm đầu có tọa độ âm.',
    r`<p>Với \(A(x_A;y_A), B(x_B;y_B)\), ta có</p>\[\overrightarrow{AB}=(x_B-x_A;y_B-y_A).\]<p>Nếu hiệu là \((u;v)\), định lí Pythagore cho \(AB=\sqrt{u^2+v^2}\).</p>`,
    r`Cho \(A(-1;2)\), \(B(2;-2)\). Tìm tọa độ và độ dài của \(\overrightarrow{AB}\).`,
    'Ghi hai phép trừ trên hai dòng. Đặt số âm trong ngoặc trước khi trừ.', [
      r`Hoành độ tăng \(2-(-1)=3\), tung độ thay đổi \(-2-2=-4\). Vậy \(\overrightarrow{AB}=(3;-4)\).`,
      r`Độ dài bằng \(\sqrt{3^2+(-4)^2}=5\).`
    ], 'Từ A đi sang phải 3 rồi xuống 4 sẽ tới B. Đổi chiều đi chỉ đổi dấu tọa độ, không đổi độ dài.');

  lesson(16, 4, 'Biểu thức tọa độ của phép toán vectơ', 'Tách đẳng thức vectơ thành hai đẳng thức số để tìm thành phần chưa biết.',
    r`<p>Cho \(\vec u=(a;b)\), \(\vec v=(c;d)\). Khi đó \(\vec u+\vec v=(a+c;b+d)\), \(\vec u-\vec v=(a-c;b-d)\) và \(k\vec u=(ka;kb)\). Nếu cho các điểm đầu, cuối, phải tìm tọa độ vectơ trước.</p>`,
    r`Với \(\vec u=(5;-3),\ \vec v=(2;1)\), tìm \(\vec w\) sao cho \(\vec w+2\vec v=\vec u\).`,
    'Trừ cùng một vectơ ở cả hai vế. Hệ số 2 nhân với mấy tọa độ?', [
      r`\(2\vec v=(4;2)\), do đó \(\vec w=\vec u-2\vec v\).`,
      r`Trừ từng thành phần: \((5-4;-3-2)=(1;-5)\).`
    ], r`\((1;-5)+(4;2)=(5;-3)\).`);

  lesson(17, 5, 'Giá trị lượng giác của một góc từ 0° đến 180°', 'Trên nửa đường tròn đơn vị, hoành độ là côsin, tung độ là sin.',
    r`<p>Điểm ứng với góc \(\alpha\) có tọa độ \((\cos\alpha;\sin\alpha)\), nên \(\sin^2\alpha+\cos^2\alpha=1\). Hai góc bù nhau có sin bằng nhau và côsin đối nhau.</p><p>\(\tan\alpha=\sin\alpha/\cos\alpha\) khi côsin khác 0; \(\cot\alpha=\cos\alpha/\sin\alpha\) khi sin khác 0.</p>`,
    r`Biết \(\sin\alpha=3/5\), \(90^\circ<\alpha<180^\circ\). Tính \(\cos\alpha\).`,
    'Đẳng thức lượng giác chỉ cho bình phương. Tìm dấu bằng cách nhìn vị trí của điểm trên đường tròn.', [
      r`\(\cos^2\alpha=1-9/25=16/25\), nên \(|\cos\alpha|=4/5\).`,
      r`Góc tù ứng với điểm bên trái Oy. Hoành độ âm nên \(\cos\alpha=-4/5\).`
    ], 'Bình phương rồi cộng: 16/25 + 9/25 = 1. Dấu âm là do góc tù, không phải do phép khai căn.');

  lesson(18, 5, 'Tích vô hướng của hai vectơ', 'Hai vectơ cho ra một số. Số đó đo mức độ hai hướng đi cùng nhau.',
    r`<p>Trong hệ trục vuông góc, với \(\vec u=(a;b)\), \(\vec v=(c;d)\), ta có \(\vec u\cdot\vec v=ac+bd\). Với hai vectơ khác 0, tích còn bằng \(|\vec u|\,|\vec v|\cos\alpha\), trong đó \(\alpha\) là góc giữa chúng.</p>
      <p>Tích bằng 0 cho góc vuông nếu cả hai vectơ khác 0. Tích dương ứng với góc nhỏ hơn 90° (kể cả 0°); tích âm ứng với góc lớn hơn 90° (kể cả 180°).</p>`,
    r`Tìm k để \((2;-3)\) vuông góc với \((k;4)\).`,
    'Nhân các thành phần cùng vị trí, cộng rồi đặt kết quả bằng 0.', [
      r`Cả hai vectơ đều khác 0. Ta cần \(2k+(-3)\cdot4=0\).`,
      r`Suy ra \(2k=12\), tức \(k=6\).`
    ], 'Tích 2 × 6 + (−3) × 4 bằng 0. Hai tích riêng không cần bằng 0.');

  lesson(19, 5, 'Ứng dụng tích vô hướng vào tính độ dài và góc', 'Đưa hai vectơ về cùng gốc, dùng tích vô hướng để tìm góc hoặc hợp lực.',
    r`<p>\(\vec u\cdot\vec u=|\vec u|^2\). Khai triển bình phương độ dài tổng:</p>\[\begin{aligned}|\vec u+\vec v|^2&=|\vec u|^2+|\vec v|^2\\&\quad+2\vec u\cdot\vec v.\end{aligned}\]<p>Với hai vectơ khác 0, chia tích vô hướng cho tích hai độ dài sẽ được côsin của góc giữa chúng.</p>`,
    'Hai lực đều có độ lớn 10 N, tạo với nhau góc 60°. Lực thứ ba phải như thế nào để vật cân bằng?',
    'Lực thứ ba phải triệt tiêu tổng hai lực đầu. Bình phương độ lớn tổng để dùng tích vô hướng.', [
      r`Tích vô hướng bằng \(10\cdot10\cos60^\circ=50\).`,
      r`Bình phương độ lớn hợp lực là \(100+2\cdot50+100=300\).`,
      r`Lực thứ ba có độ lớn \(10\sqrt3\) N và ngược hướng hợp lực.`
    ], 'Kết quả nhỏ hơn 20 N: chỉ khi hai lực cùng hướng mới cộng thẳng hai độ lớn.');

  lesson(20, 5, 'Các hệ thức lượng trong tam giác', 'Gắn mỗi cạnh với góc đối diện trước khi chọn định lí sin hay côsin.',
    r`<p>Trong tam giác ABC, đặt \(a=BC,b=CA,c=AB\). Biết hai cạnh và góc xen giữa thì dùng \(a^2=b^2+c^2-2bc\cos A\). Diện tích \(S=bc\sin A/2\).</p>
      <p>Biết một cặp cạnh và góc đối diện, có thể dùng định lí sin với bán kính ngoại tiếp R:</p>\[\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R.\]`,
    r`Từ hai mốc B và C cách nhau 12 m nhìn tới A. Góc B bằng 30°, góc C bằng 45°. Tính AC.`,
    'Trong ba cạnh, cạnh nào nằm đối diện góc 30°? Góc đối diện cạnh 12 m là bao nhiêu?', [
      r`\(A=180^\circ-30^\circ-45^\circ=105^\circ\).`,
      r`AC đối diện B. Lập tỉ số \(AC/\sin30^\circ=12/\sin105^\circ\).`,
      r`Vậy \(AC=6/\sin105^\circ\approx6{,}21\) m.`
    ], 'Góc B nhỏ nhất nên AC phải ngắn hơn BC. Đặt máy tính ở chế độ độ (DEG).');

  lesson(21, 7, 'Đường tròn trong mặt phẳng tọa độ', 'Đọc tâm và bán kính bằng cách đưa phương trình về tổng hai bình phương.',
    r`<p>Điểm \(M(x;y)\) trên đường tròn tâm \(I(a;b)\), bán kính \(R>0\), khi và chỉ khi \(IM=R\), tức \((x-a)^2+(y-b)^2=R^2\). Tiếp tuyến tại M vuông góc với IM.</p>`,
    r`Tìm tâm và bán kính của đường tròn \(x^2+y^2-4x+6y-12=0\).`,
    'Gom từng biến. Muốn tạo bình phương của một hiệu, hãy lấy nửa hệ số bậc nhất.', [
      r`\(x^2-4x=(x-2)^2-4\), còn \(y^2+6y=(y+3)^2-9\).`,
      r`Suy ra \((x-2)^2+(y+3)^2=25\). Tâm \(I(2;-3)\), bán kính 5.`
    ], 'Từ tâm đi sang phải 5 đơn vị được (7; −3). Thay lại: 49 + 9 − 28 − 18 − 12 = 0.');

  lesson(22, 7, 'Ba đường conic', 'Phân biệt tổng khoảng cách, trị tuyệt đối của hiệu khoảng cách và khoảng cách tới đường chuẩn.',
    r`<p><strong>Elip:</strong> tổng khoảng cách đến hai tiêu điểm cố định bằng \(2a\), lớn hơn khoảng cách hai tiêu điểm. Dạng chính tắc \(x^2/a^2+y^2/b^2=1\), \(a>b>0\); \(c^2=a^2-b^2\).</p>
      <p><strong>Hypebol:</strong> trị tuyệt đối của hiệu hai khoảng cách bằng \(2a\), nhỏ hơn khoảng cách hai tiêu điểm. Với \(x^2/a^2-y^2/b^2=1\), \(a,b>0\), ta có \(c^2=a^2+b^2\). Trong cả hai dạng trên, tiêu điểm là \((\pm c;0)\).</p>
      <p><strong>Parabol:</strong> mỗi điểm cách đều một tiêu điểm và một đường chuẩn. Với \(y^2=2px\), \(p>0\), tiêu điểm là \((p/2;0)\), đường chuẩn là \(x=-p/2\).</p>`,
    r`Tìm khoảng cách giữa hai tiêu điểm của elip \(x^2/25+y^2/9=1\).`,
    'Đọc a² và b². Cần tìm c hay 2c?', [
      r`\(a=5,b=3\). Elip dùng hiệu: \(c^2=25-9=16\), nên \(c=4\).`,
      'Hai tiêu điểm (−4; 0) và (4; 0) cách nhau 8 đơn vị.'
    ], 'Tại đỉnh (5; 0), tổng hai khoảng cách là 9 + 1 = 10, đúng bằng 2a.');

  lesson(23, 8, 'Quy tắc cộng và quy tắc nhân', 'Cộng các trường hợp rời nhau, nhân số lựa chọn của các bước liên tiếp.',
    r`<p>Nếu mỗi kết quả thuộc đúng một trong hai nhóm có m và n phần tử, tổng là \(m+n\). Nếu mỗi lựa chọn trong m cách ở bước đầu có đúng n cách tiếp theo, số đường đi trên cây là \(mn\). Khi số nhánh con khác nhau, đếm theo từng nhánh rồi cộng.</p>`,
    'Quán có 2 loại bánh, mỗi loại có 3 vị nhân, và 4 loại trái cây. Chọn đúng một bánh có nhân hoặc một loại trái cây. Có mấy cách?',
    'Tách nhánh bánh và nhánh trái cây. Chọn bánh mới cần chọn nhân.', [
      'Nhánh bánh có 2 × 3 = 6 cách vì phải chọn cả loại và nhân.',
      'Nhánh trái cây có 4 cách, không trùng với bánh. Có 6 + 4 = 10 cách.'
    ], 'Nếu yêu cầu một bánh kèm một loại trái cây, đáp số đổi thành 6 × 4 = 24.');

  lesson(24, 8, 'Hoán vị, chỉnh hợp', 'Khi đổi chỗ hai người làm thay đổi kết quả, phải tính thứ tự.',
    r`<p>Xếp n phần tử phân biệt vào n vị trí được \(P_n=n!\) hoán vị. Chọn và xếp k phần tử khác nhau từ n phần tử được \(A_n^k=n!/(n-k)!\), với \(0\le k\le n\). Quy ước \(0!=1\).</p>`,
    'Năm bạn dự thi, không đồng hạng. Có bao nhiêu cách trao ba giải nhất, nhì, ba?',
    'Sau khi trao giải nhất, có được trao giải nhì cho chính bạn ấy không?', [
      'Có 5 cách trao giải nhất, 4 cách trao giải nhì và 3 cách trao giải ba.',
      r`Vậy có \(A_5^3=5\cdot4\cdot3=60\) cách.`
    ], 'Nếu xếp đủ 5 người có 120 cách. Hai người không nhận giải đổi chỗ không tạo ra bộ giải mới, nên chia 2.');

  lesson(25, 8, 'Tổ hợp', 'Một nhóm không đổi khi đổi thứ tự kể tên các thành viên.',
    r`<p>Chọn k phần tử khác nhau từ n phần tử, không xét thứ tự. Mỗi nhóm sinh ra \(k!\) cách sắp nên số tổ hợp là</p>\[C_n^k=\frac{A_n^k}{k!}=\frac{n!}{k!(n-k)!}.\]<p>Chọn k bạn tương đương chỉ ra \(n-k\) bạn còn lại, do đó \(C_n^k=C_n^{n-k}\).</p>`,
    'Có 5 bạn nữ và 4 bạn nam. Chọn nhóm 3 bạn có đúng 2 nữ. Có bao nhiêu nhóm?',
    'Chọn riêng theo từng nhóm rồi ghép. Có cần chỉ định thứ tự cho hai bạn nữ không?', [
      r`Chọn 2 trong 5 bạn nữ có \(C_5^2=10\) cách.`,
      'Mỗi cặp nữ ghép được với 4 bạn nam khác nhau. Tổng cộng 10 × 4 = 40 nhóm.'
    ], 'Nếu chọn lần lượt hai bạn nữ theo thứ tự, 5 × 4 × 4 = 80 đã đếm mỗi nhóm hai lần.');

  lesson(26, 9, 'Số gần đúng và sai số', 'Phân biệt giá trị đo, độ chính xác và sai số thực sự của phép đo.',
    r`<p>Với giá trị đúng t và số gần đúng a, sai số tuyệt đối là \(|t-a|\). Viết \(a\pm d\) khi ta biết sai số không quá d. Với \(a\ne0\), tỉ số \(|t-a|/|a|\) là sai số tương đối của số gần đúng.</p><p>Quy tròn đến hàng nào thì nhìn chữ số ngay sau hàng ấy. Làm tròn một lần từ số ban đầu.</p>`,
    'Đo chiều dài được 12,4 ± 0,2 m. Nếu chiều dài đúng là 12,35 m, sai số tuyệt đối là bao nhiêu? Có vượt giới hạn không?',
    '0,2 m là cận trên, chưa chắc là độ lệch thực tế.', [
      'Khoảng cho phép là từ 12,2 đến 12,6 m.',
      'Sai số thực tế bằng |12,35 − 12,4| = 0,05 m. Giá trị này nhỏ hơn 0,2 m.'
    ], 'Đổi cùng đơn vị: 5 cm nhỏ hơn 20 cm.');

  lesson(27, 9, 'Các số đặc trưng đo xu thế trung tâm', 'Sắp xếp mẫu để tìm trung vị và tứ phân vị; so sánh với trung bình và mốt.',
    r`<p>Trung bình bằng tổng các giá trị chia cho số quan sát. Mốt là giá trị xuất hiện nhiều nhất; có thể có nhiều mốt. Trung vị \(Q_2\) là số ở giữa mẫu đã sắp hoặc trung bình hai số giữa khi cỡ mẫu chẵn.</p><p>Để tìm \(Q_1,Q_3\), chia mẫu đã sắp thành hai nửa, bỏ số chính giữa khi cỡ mẫu lẻ. Tìm trung vị của mỗi nửa.</p>`,
    'Thời gian chờ (phút): 4, 2, 20, 5, 3, 4, 4. Tìm các tứ phân vị và giải thích vì sao trung bình cao hơn trung vị.',
    'Xếp tăng dần và khoanh số thứ tư. Số 20 ảnh hưởng thế nào tới tổng?', [
      'Dãy tăng: 2, 3, 4, 4, 4, 5, 20. Trung vị là 4, cũng là mốt.',
      'Bỏ số thứ tư. Hai nửa là 2, 3, 4 và 4, 5, 20. Vậy Q₁ = 3, Q₃ = 5.',
      'Tổng là 42 nên trung bình bằng 6. Lần chờ 20 phút kéo trung bình lên.'
    ], 'Thay 20 bằng 90 thì trung vị không đổi, còn trung bình tăng 70 : 7 = 10 phút.');

  lesson(28, 9, 'Các số đặc trưng đo độ phân tán', 'Hai nhóm có thể cùng trung bình nhưng khác mức độ ổn định.',
    r`<p>Khoảng biến thiên R là giá trị lớn nhất trừ nhỏ nhất. Khoảng tứ phân vị là \(\Delta_Q=Q_3-Q_1\). Giá trị bên ngoài đoạn từ \(Q_1-1{,}5\Delta_Q\) tới \(Q_3+1{,}5\Delta_Q\) được xem là giá trị ngoại lệ theo quy tắc này.</p>
      <p>Với n số liệu, <strong>phương sai của mẫu số liệu trong Toán 10 chia cho n</strong>:</p>
      \[s^2=\frac1n\sum_{i=1}^{n}(x_i-\bar x)^2.\]
      <p>Độ lệch chuẩn \(s=\sqrt{s^2}\) cùng đơn vị với dữ liệu. Trên máy tính chọn kết quả chia cho n, thường kí hiệu \(\sigma_x\), không dùng phương sai hiệu chỉnh chia cho \(n-1\).</p>`,
    'So sánh hai mẫu A: 2, 4, 6 và B: 3, 4, 5. Mẫu nào tập trung quanh trung bình hơn?',
    'Tính trung bình mỗi mẫu. Nếu chỉ cộng các độ lệch có dấu, chúng sẽ triệt tiêu.', [
      'Cả hai đều có trung bình 4. Các độ lệch của A là −2, 0, 2; của B là −1, 0, 1.',
      r`Bình phương rồi lấy trung bình: \(s_A^2=(4+0+4)/3=8/3\), còn \(s_B^2=2/3\).`,
      r`B tập trung hơn: \(s_B\approx0{,}82\), nhỏ hơn \(s_A\approx1{,}63\).`
    ], r`Tính lại bằng \(s^2=\frac1n\sum x_i^2-\bar x^2\). Với A được \(56/3-16=8/3\).`);

  lesson(29, 10, 'Xác suất của biến cố trong trò chơi đơn giản', 'Liệt kê các kết quả đồng khả năng trước khi đếm trường hợp thuận lợi.',
    r`<p>Không gian mẫu \(\Omega\) gồm tất cả kết quả có thể xảy ra. Biến cố A là một tập con của \(\Omega\). Khi không gian mẫu hữu hạn, khác rỗng và các kết quả đồng khả năng, \(P(A)=|A|/|\Omega|\).</p>`,
    'Tung một đồng xu cân đối hai lần độc lập. Có đúng một lần ngửa với xác suất bao nhiêu?',
    'Kí hiệu S là sấp, N là ngửa. Hai kết quả SN và NS có cùng thứ tự không?', [
      'Liệt kê theo thứ tự: SS, SN, NS, NN. Mỗi kết quả có xác suất 1/4.',
      'Hai kết quả SN và NS đều thuận lợi. Xác suất bằng 2/4 = 1/2.'
    ], 'Không thể coi các khả năng có 0, 1, 2 lần ngửa là ba kết quả đồng khả năng.');

  lesson(30, 10, 'Xác suất của biến cố', 'Dùng biến cố đối khi đếm trường hợp không xảy ra dễ hơn.',
    r`<p>Biến cố đối \(\overline A\) gồm các kết quả không thuộc A. Hai phần này không trùng và phủ hết không gian mẫu, nên \(P(\overline A)=1-P(A)\).</p><p>Khi đếm “A hoặc B”, nếu hai nhóm có phần chung thì trừ phần đã đếm hai lần.</p>`,
    'Hộp có 3 viên bi đỏ và 2 viên xanh. Rút ngẫu nhiên cùng lúc hai viên. Tính xác suất có ít nhất một viên đỏ.',
    'Hãy mô tả trường hợp không có viên đỏ nào. Coi các viên là phân biệt.', [
      r`Có \(C_5^2=10\) cặp đồng khả năng. Không có viên đỏ nghĩa là rút cả hai viên xanh.`,
      r`Chỉ có \(C_2^2=1\) cặp như vậy. Xác suất cần tìm bằng \(1-1/10=9/10\).`
    ], 'Đếm trực tiếp: 3 cặp hai đỏ và 3 × 2 = 6 cặp một đỏ một xanh, tổng cộng 9 cặp.');

  lesson(31, 2, 'Bất phương trình bậc nhất hai ẩn', 'Dùng một điểm thử để chọn nửa mặt phẳng. Dấu bằng quyết định có lấy đường biên hay không.',
    r`<p>Với a và b không đồng thời bằng 0, đường \(ax+by=c\) chia mặt phẳng thành hai phía. Ở mỗi phía, biểu thức \(ax+by-c\) có dấu không đổi. Vẽ biên nét liền nếu có dấu bằng; nét đứt nếu không lấy biên.</p>`,
    r`Biểu diễn miền nghiệm của \(x+2y\le4\). Hai điểm \(O(0;0)\), \(M(2;1)\) có thuộc miền đó không?`,
    'Cho x hoặc y bằng 0 để tìm hai giao điểm với các trục. Điểm thử phải nằm ngoài đường biên.', [
      'Biên đi qua (4; 0) và (0; 2). Vẽ đường thẳng liền qua hai điểm ấy.',
      'Tại O, vế trái bằng 0 nhỏ hơn 4. Chọn nửa mặt phẳng chứa O, kể cả biên.',
      'Tại M, vế trái bằng 2 + 2 = 4. M nằm trên biên nên cũng là nghiệm.'
    ], 'Nếu thay ≤ bằng &lt; thì phía chọn không đổi nhưng M bị loại. Nếu biên qua O, dùng điểm thử khác.');

  lesson(32, 2, 'Hệ bất phương trình và bài toán tối ưu', 'Xét phần giao của các miền nghiệm rồi tìm phương án tốt nhất trong phần giao ấy.',
    r`<p>Mỗi điều kiện là một bộ lọc. Chỉ giữ các điểm qua <strong>tất cả</strong> bộ lọc. Khi miền nghiệm là một đa giác kín, bị chặn, giá trị lớn nhất và nhỏ nhất của \(ax+by\) đạt tại đỉnh. Nếu hai đỉnh kề cùng tối ưu thì cả cạnh nối chúng cũng tối ưu.</p><p>Vì sao? Các đường \(ax+by=k\) song song khi thay đổi k (với a, b không cùng bằng 0). Dịch đường này đến lần chạm cuối cùng với đa giác: chỗ tiếp xúc là một đỉnh hoặc một cạnh.</p>`,
    r`Mỗi ngày làm x hộp A và y hộp B. Có \(x,y\ge0\), \(x+y\le6\), \(2x+y\le8\). Tìm giá trị lớn nhất của \(P=3x+2y\).`,
    'Tìm giao hai đường giới hạn trước. Trên mỗi trục phải chọn giới hạn chặt hơn.', [
      'Trừ hai phương trình biên cho nhau được x = 2, rồi y = 4. Trên Ox chỉ đi tới 4, trên Oy chỉ đi tới 6.',
      'Các đỉnh (0; 0), (4; 0), (2; 4), (0; 6) cho P lần lượt 0, 12, 14, 12.',
      'Giá trị lớn nhất là 14, đạt với 2 hộp A và 4 hộp B. Cả hai số đều nguyên như yêu cầu thực tế.'
    ], r`Không cần dựa vào hình: \(P=(x+y)+(2x+y)\le6+8=14\). Tại (2; 4), cả hai dấu bằng cùng xảy ra.`);

  lesson(33, 3, 'Hàm số và tập xác định', 'Mỗi đầu vào hợp lệ phải có đúng một đầu ra. Kiểm tra điều kiện trước khi tính.',
    r`<p>Hàm số gán mỗi \(x\) trong tập xác định D cho đúng một \(y=f(x)\). Tập giá trị gồm các y nhận được. Một đường thẳng đứng không thể cắt đồ thị hàm số tại hai điểm khác nhau.</p><p>Trên một khoảng, nếu \(x_1\lt x_2\) luôn kéo theo \(f(x_1)\lt f(x_2)\) thì hàm đồng biến. Đảo chiều bất đẳng thức của hai giá trị hàm thì hàm nghịch biến.</p>`,
    r`Tìm tập xác định của \(f(x)=\dfrac{\sqrt{x+1}}{x-2}\) và tính \(f(3)\).`,
    'Căn thức và mẫu số đặt ra hai điều kiện khác nhau. Phải thỏa cả hai.', [
      r`Cần \(x+1\ge0\) và \(x-2\ne0\). Vậy \(D=[-1;2)\cup(2;+\infty)\).`,
      r`Vì \(3\in D\), tính được \(f(3)=\sqrt4/1=2\).`
    ], '−1 được nhận vì căn bằng 0. Số 2 bị loại vì mẫu bằng 0.');

  lesson(34, 3, 'Phương trình chứa căn quy về bậc hai', 'Bình phương giúp bỏ dấu căn nhưng có thể tạo thêm nghiệm ngoại lai.',
    r`<p>Với \(\sqrt{f(x)}=g(x)\), giữ điều kiện \(g(x)\ge0\) và giải \(f(x)=g(x)^2\). Khi đó f tự động không âm. Với hai vế đều là căn bậc hai, cho hai biểu thức dưới căn bằng nhau và kiểm tra giá trị chung không âm.</p>`,
    r`Giải \(\sqrt{x+2}=x\).`,
    'Vế trái không âm. Những giá trị nào của vế phải bị loại trước khi bình phương?', [
      r`Phải có \(x\ge0\). Bình phương được \(x+2=x^2\).`,
      r`Viết \((x-2)(x+1)=0\), có hai ứng viên 2 và −1. Loại −1 vì âm.`,
      r`Thử \(x=2\): \(\sqrt4=2\). Vậy nghiệm duy nhất là 2.`
    ], 'Thay −1 vào phương trình ban đầu cho 1 = −1, sai dù hai bình phương bằng nhau.');

  lesson(35, 6, 'Phương trình tham số và tổng quát của đường thẳng', 'Dùng vectơ chỉ phương để di chuyển dọc đường, dùng vectơ pháp tuyến để kiểm tra vuông góc.',
    r`<p>Đường qua \(A(x_0;y_0)\) với vectơ chỉ phương \((u;v)\ne(0;0)\) có phương trình tham số</p>\[\begin{cases}x=x_0+ut\\y=y_0+vt\end{cases}\quad(t\in\mathbb R).\]
      <p>Chọn pháp tuyến \((a;b)=(-v;u)\). Từ tích vô hướng bằng 0 được \(a(x-x_0)+b(y-y_0)=0\). Khai triển cho dạng tổng quát \(ax+by+c=0\).</p>`,
    r`Viết hai dạng phương trình của đường thẳng qua \(A(1;2), B(4;4)\).`,
    'Lấy B trừ A. Muốn có vectơ vuông góc, đổi chỗ hai tọa độ rồi đổi dấu một tọa độ.', [
      r`Chỉ phương \(\overrightarrow{AB}=(3;2)\). Dạng tham số: \(x=1+3t, y=2+2t\).`,
      r`Pháp tuyến \((-2;3)\) vì \(-2\cdot3+3\cdot2=0\).`,
      r`Khai triển \(-2(x-1)+3(y-2)=0\) được \(-2x+3y-4=0\).`
    ], 'Tham số t = 0 cho A, t = 1 cho B. Thay cả A và B vào dạng tổng quát đều được 0.');

  lesson(36, 6, 'Vị trí, góc và khoảng cách đến đường thẳng', 'So sánh hai pháp tuyến, rồi dùng độ dài hình chiếu để tính khoảng cách.',
    r`<p>Với hai đường thẳng có pháp tuyến \(\vec n_1,\vec n_2\), nếu hai pháp tuyến cùng phương thì hai đường song song hoặc trùng nhau. Thử một điểm để phân biệt. Nếu không cùng phương, hai đường cắt nhau.</p>
      <p>Góc giữa hai đường không vượt quá 90°, nên dùng \(\cos\varphi=\dfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}\). Từ \(M(x_0;y_0)\) đến đường \(d:ax+by+c=0\), khoảng cách là</p>\[d(M,d)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.\]`,
    r`Tính khoảng cách từ \(M(1;2)\) đến \(d:3x+4y-1=0\).`,
    'Tử số đo độ lệch theo pháp tuyến. Cần chia cho độ dài pháp tuyến để quy về một đơn vị.', [
      r`Tử số là \(|3+8-1|=10\). Độ dài pháp tuyến là \(\sqrt{3^2+4^2}=5\).`,
      'Khoảng cách bằng 10 : 5 = 2 đơn vị.'
    ], 'Nhân cả phương trình đường thẳng với −2 làm tử và mẫu cùng gấp đôi. Khoảng cách vẫn bằng 2.');

  lesson(37, 8, 'Nhị thức Newton', 'Đếm cách chọn số hạng từ từng ngoặc để tìm hệ số mà không nhân lần lượt.',
    r`<p>Trong tích n ngoặc \((a+b)\), chọn b từ k ngoặc và chọn a từ các ngoặc còn lại. Có \(C_n^k\) cách nên số hạng tương ứng là \(C_n^k a^{n-k}b^k\).</p><p>Với số mũ 4, các hệ số là 1, 4, 6, 4, 1. Với số mũ 5, đó là 1, 5, 10, 10, 5, 1.</p>`,
    r`Tìm hệ số của \(x^3\) trong \((1-2x)^5\).`,
    'Phải chọn −2x từ mấy ngoặc? Đừng bỏ dấu âm khi nâng lũy thừa.', [
      r`Chọn ba ngoặc trong năm ngoặc có \(C_5^3=10\) cách.`,
      r`Mỗi cách cho \((-2x)^3=-8x^3\), nên hệ số là \(10\cdot(-8)=-80\).`
    ], 'Các lũy thừa lẻ của −2x đều có hệ số âm. Thay x = 0 thì chỉ còn hạng tử tự do bằng 1.');

  return items;
})();
