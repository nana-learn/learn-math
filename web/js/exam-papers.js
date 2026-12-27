// Đề và thang điểm gốc: exam-docs/ha-noi/toan/. Nội dung dưới đây là lời giải
// tham khảo của Học Toán. Các câu luyện thêm không thuộc thang điểm của đề.
(function () {
  const course = COURSES.find(c => c.id === 'thi10');
  if (!course || course.lessons.some(l => l.id === 'tv10-hn2026')) return;
  const raw = String.raw;
  const diagram = g9SolutionFigure;
  const points = value => String(value).replace('.', ',');

  function task(label, score, topic, question, hint, solution) {
    const lesson = course.lessons.find(l => l.id === `tv10-${topic}`);
    return `<section class="exam-task" data-points="${score}">
      <h4>${label} · ${points(score)} điểm</h4>
      ${question}
      <details class="hint"><summary>Gợi ý bước đầu</summary><p>${hint}</p></details>
      <details class="check worked-answer"><summary>Lời giải từng bước · ${label}</summary>
        ${solution}
        <p><a href="#/g/thi10/lesson/${lesson.id}">Ôn lại: ${escapeHtml(lesson.title)}</a></p>
      </details>
    </section>`;
  }

  function drill(prompt, solution) {
    return `<details class="check exam-drill"><summary>Tự luyện thêm · không tính điểm</summary>
      <p>${prompt}</p>
      <details class="hint"><summary>Đối chiếu bài tự luyện</summary><p>${solution}</p></details>
    </details>`;
  }

  function group(label, score, content) {
    return `<section class="examq exam-group" data-total="${score}"><h3>Câu ${label} · ${points(score)} điểm</h3>${content}</section>`;
  }

  function paper(year, num, date, pages, body) {
    return {
      id: `tv10-hn${year}`, num, chapter: 8, title: `Hà Nội ${year}`,
      summary: `Đề chính thức ${date} · 120 phút · Gợi ý, lời giải từng ý và 5 bài tự luyện.`,
      paperNote: 'Toán không chuyên · 120 phút · 10 điểm. Làm trên giấy trước. Dưới ảnh đề, em có thể mở gợi ý mà chưa xem lời giải.',
      pages: Array.from({ length: pages }, (_, i) => `de/ha-noi-${year}-${i + 1}.jpg`),
      files: [
        { href: `de/ha-noi-${year}-de.pdf`, label: 'Đề PDF' },
        { href: `de/ha-noi-${year}-dap-an.pdf`, label: 'Đáp án và thang điểm của Sở' },
      ],
      // Diagrams and topic links are only built when the paper is opened.
      get body() {
        return `<h2>Tự chữa đề Hà Nội ${year}</h2>
          <p>Đề thi ngày ${date} của Sở GDĐT Hà Nội. Các câu dưới đây được viết gọn theo đề gốc. Điểm từng ý theo thang điểm của Sở; gợi ý, hình minh họa, lời giải tham khảo và bài luyện thêm do Học Toán biên soạn.</p>
          <p>Thử viết bước đầu trước khi mở lời giải. Nếu sai, tìm dòng đầu tiên khác với bài của em, sửa rồi thử câu luyện thêm.</p>${paperJumpForm()}${body()}`;
      },
      exercises: [],
    };
  }

  function statistics(year) {
    const height = year === 2026;
    return group('I', 1.5,
      task('I.1', 1, 1,
        `<p>${height ? 'Chiều cao của 50 học sinh lớp 6' : 'Thời gian tự học trong một tuần của 300 học sinh lớp 9'}:</p>
        ${hanoiFrequencyTable(year)}
        <p>Tìm tần số và tần số tương đối của nhóm ${height ? '[150; 155)' : '[12; 16)'}.</p>`,
        'Đọc số người trong đúng nhóm. Lấy số đó chia cho tổng số người được khảo sát, không chia cho số nhóm.',
        height ? raw`<p>Nhóm từ 150 cm đến <em>dưới</em> 155 cm có <strong>14</strong> học sinh. Bạn cao đúng 155 cm thuộc nhóm kế tiếp.</p>
          <p>Kiểm tra tổng: \(10+18+14+6+2=50\). Tần số tương đối là \(\dfrac{14}{50}\cdot100\%=28\%\).</p>`
          : raw`<p>Nhóm từ 12 giờ đến <em>dưới</em> 16 giờ có <strong>75</strong> học sinh. Đúng 16 giờ không thuộc nhóm này.</p>
          <p>Kiểm tra tổng: \(17+72+94+75+42=300\). Tần số tương đối là \(\dfrac{75}{300}\cdot100\%=25\%\).</p>`) +
      task('I.2', 0.5, 2,
        height ? '<p>Hộp có 6 quả bóng cùng loại, ghi các số từ 1 đến 6, mỗi số một quả. Lấy ngẫu nhiên một quả. Tính xác suất để số trên bóng là số chẵn.</p>'
          : '<p>Hộp có 8 thẻ cùng loại, ghi các số từ 1 đến 8, mỗi số một thẻ. Rút ngẫu nhiên một thẻ. Tính xác suất để số trên thẻ chia hết cho 3.</p>',
        'Liệt kê các số thật sự có trong hộp, sau đó khoanh những số thỏa điều kiện. Vì sao có thể đếm rồi chia?',
        height ? raw`<p>Vì các quả bóng cùng loại và được lấy ngẫu nhiên, 6 kết quả trong \(\Omega=\{1,2,3,4,5,6\}\) đồng khả năng. Có 3 số chẵn là 2, 4, 6. Do đó \(P(A)=3/6=1/2\).</p>`
          : raw`<p>Vì thẻ cùng loại và được rút ngẫu nhiên, 8 kết quả trong \(\Omega=\{1,2,3,4,5,6,7,8\}\) đồng khả năng. Chỉ có 3 và 6 chia hết cho 3; không có thẻ 9. Vậy \(P(A)=2/8=1/4\).</p>`) +
      (height ? drill('Trong bảng trên, bao nhiêu phần trăm học sinh cao từ 155 cm trở lên?', raw`Hai nhóm cuối có \(6+2=8\) bạn, chiếm \(8/50=16\%\).`)
        : drill('Trong hộp trên, xác suất rút được số chia hết cho 2 hoặc 3 là bao nhiêu?', raw`Các số 2, 3, 4, 6, 8 thỏa mãn. Chỉ đếm 6 một lần nên xác suất là \(5/8\).`)));
  }

  function hanoi2026() {
    return statistics(2026) + group('II', 1.5, raw`
      <p>Cho \(x>0,\ x\ne9\) và</p>
      \[\begin{aligned}A&=\frac{\sqrt x-4}{\sqrt x},\\ B&=\frac4{\sqrt x-3}+\frac{x-7\sqrt x-12}{x-9}.\end{aligned}\]` +
      task('II.1', 0.25, 3, raw`<p>Tính \(A\) khi \(x=25\).</p>`, 'Tính căn trước. Dùng cùng một giá trị ở cả tử và mẫu.',
        raw`<p>25 thỏa điều kiện. Vì \(\sqrt{25}=5\), ta có \(A=(5-4)/5=1/5\).</p>`) +
      task('II.2', 0.75, 3, raw`<p>Chứng minh \(B=\dfrac{\sqrt x}{\sqrt x+3}\).</p>`,
        raw`Đặt \(t=\sqrt x\). Mẫu chung là hiệu hai bình phương \(t^2-9\).`,
        raw`<p>Với \(t=\sqrt x>0\), \(t\ne3\), ta có \(t^2-9=(t-3)(t+3)\). Phân thức đầu thiếu thừa số \(t+3\).</p>
        \[\begin{aligned}B&=\frac{4(t+3)+t^2-7t-12}{(t-3)(t+3)}\\
          &=\frac{t^2-3t}{(t-3)(t+3)}=\frac{t}{t+3}.\end{aligned}\]
        <p>Được phép khử \(t-3\) vì nó khác 0. Thay lại \(t=\sqrt x\) được điều phải chứng minh. <strong>Vẫn loại</strong> \(x=9\).</p>`) +
      task('II.3', 0.5, 3, raw`<p>Tìm mọi \(x\) để \(P=A\cdot B\) là số nguyên.</p>`,
        'Đề yêu cầu tích là số nguyên, không yêu cầu x nguyên. Tách tử thành mẫu trừ đi một hằng số rồi chặn phần phân số.',
        raw`<p>Giữ điều kiện của \(t\) ở trên. Rút gọn:</p>
        \[\begin{aligned}P&=\frac{t-4}{t}\cdot\frac{t}{t+3}\\&=\frac{t-4}{t+3}=1-\frac7{t+3}.\end{aligned}\]
        <p>Vì \(t>0\) nên \(0 < 7/(t+3) < 7/3\). Để \(P\) nguyên, phân số đó phải bằng 1 hoặc 2.</p>
        <ul><li>Bằng 1: \(t+3=7\), nên \(t=4\), \(x=16\).</li>
        <li>Bằng 2: \(t+3=7/2\), nên \(t=1/2\), \(x=1/4\).</li></ul>
        <p>Cả hai thỏa điều kiện, lần lượt cho \(P=0\) và \(P=-1\).</p>`) +
      drill(raw`Với \(t>0\), khi nào \(1-5/(t+2)\) nguyên?`, raw`Vì \(0 < 5/(t+2) < 5/2\), xét hai giá trị 1 và 2. Ta được \(t=3\) hoặc \(t=1/2\).`)) +
    group('III', 2.5,
      task('III.1', 1, 4, '<p>Một tổ dự định may số áo như nhau mỗi ngày. Ba ngày đầu may đúng kế hoạch; 7 ngày tiếp theo, mỗi ngày may hơn kế hoạch 5 chiếc. Sau 10 ngày tổ may 335 chiếc. Hỏi kế hoạch mỗi ngày?</p>',
        'Chỉ 7 ngày có phần vượt kế hoạch. Bỏ phần vượt ấy khỏi tổng thì còn bao nhiêu áo theo kế hoạch?',
        raw`<p>Gọi \(x\) là số áo theo kế hoạch mỗi ngày, \(x\) nguyên dương. Ba ngày đầu có \(3x\) áo, bảy ngày sau có \(7(x+5)\) áo.</p>
        \[\begin{aligned}3x+7(x+5)&=335\\10x+35&=335\\10x&=300.\end{aligned}\]
        <p>Vậy kế hoạch là <strong>30 chiếc/ngày</strong>. Kiểm tra: \(3\cdot30+7\cdot35=335\).</p>`) +
      task('III.2', 1, 4, '<p>Mua 25 bông hoa hồng và hoa cúc hết 180 nghìn đồng. Mỗi bông hồng giá 8 nghìn, mỗi bông cúc giá 6 nghìn. Hỏi số bông mỗi loại?</p>',
        'Thử giả sử tất cả là cúc. Mỗi lần thay một bông cúc bằng một bông hồng thì tổng tiền thay đổi bao nhiêu?',
        raw`<p>Gọi \(x,y\) lần lượt là số bông hồng, cúc (nguyên không âm). Tính theo nghìn đồng:</p>
        \[\begin{cases}x+y=25\\8x+6y=180.\end{cases}\]
        <p>Trừ 6 lần phương trình đầu khỏi phương trình sau: \(2x=180-150=30\). Suy ra \(x=15\), \(y=10\).</p>
        <p>Kiểm tra: <strong>15 hồng, 10 cúc</strong> có giá \(120+60=180\) nghìn đồng.</p>`) +
      task('III.3', 0.5, 5, raw`<p>Phương trình \(x^2-3x+1=0\) có hai nghiệm phân biệt \(x_1,x_2\). Tính</p>
        \[Q=\frac{3x_2-1}{x_1}+\frac{3x_1}{x_2}-x_1.\]`,
        'Dùng Viète. Khi tích hai nghiệm bằng 1, nghịch đảo của mỗi nghiệm bằng gì?',
        raw`<p>Ta có \(x_1+x_2=3\) và \(x_1x_2=1\), nên cả hai khác 0. Thay \(1/x_1=x_2\) và \(1/x_2=x_1\):</p>
        \[\begin{aligned}Q&=(3x_2-1)x_2+3x_1^2-x_1\\
        &=3(x_1^2+x_2^2)-(x_1+x_2).\end{aligned}\]
        <p>Tổng bình phương bằng \(3^2-2\cdot1=7\). Vậy \(Q=3\cdot7-3=18\), không cần tìm riêng từng nghiệm.</p>`) +
      drill(raw`Nếu phương trình là \(x^2-5x+1=0\), tổng bình phương hai nghiệm bằng bao nhiêu?`,raw`Tổng 5, tích 1 nên \(5^2-2\cdot1=23\).`)) +
    group('IV', 4, raw`<p><strong>1.</strong> Xô hình trụ cao 25 cm, bán kính đáy 12 cm. Lấy \(\pi\approx3{,}14\); bỏ qua độ dày đáy xô.</p>` +
      task('IV.1a', 0.5, 6, '<p>Tính diện tích xung quanh của xô.</p>', 'Trải phẳng phần thành xô. Cạnh nào của hình chữ nhật dài bằng chu vi đáy?',
        raw`<p>Chỉ tính phần thành, không cộng đáy. Chiều dài hình chữ nhật là \(2\pi R\), chiều rộng là \(h\).</p>
        \[\begin{aligned}S_{xq}&=2\pi Rh\\&\approx 2\cdot3{,}14\cdot12\cdot25\\&=1\,884\ \text{cm}^2.\end{aligned}\]`) +
      task('IV.1b', 0.5, 6, '<p>Bể 150 lít ban đầu trống. Mỗi lần chỉ múc 80% thể tích xô. Cần ít nhất bao nhiêu lần để đầy bể? Biết 1 lít = 1 000 cm³.</p>',
        'Tính thể tích nước thực múc được mỗi lần. Đổi về cùng đơn vị rồi kiểm tra hai số lần liên tiếp.',
        raw`<p>Thể tích xô xấp xỉ \(3{,}14\cdot12^2\cdot25=11\,304\) cm³. Mỗi lần múc được \(0{,}8\cdot11\,304=9\,043{,}2\) cm³, tức 9,0432 lít.</p>
        <p>16 lần chỉ được 144,6912 lít. 17 lần có thể lấy 153,7344 lít, đủ đổ đầy bể. Cần <strong>ít nhất 17 lần</strong>, không làm tròn xuống.</p>`) +
      raw`<p><strong>2.</strong> Tam giác \(ABC\) vuông tại \(A\), \(AB < AC\), nội tiếp đường tròn tâm \(O\) đường kính \(BC\). Lấy \(H\) trên đoạn \(AB\), \(HB>HA\), \(H\ne A\). Đường thẳng qua \(H\) vuông góc với \(BC\) tại \(D\), cắt đường thẳng \(AC\) tại \(E\).</p>` +
      task('IV.2a', 1, 7, raw`<p>Chứng minh \(A,H,D,C\) cùng thuộc một đường tròn.</p>`, 'Tìm một đoạn mà cả A và D đều nhìn dưới góc vuông.',
        diagram('hn26a','Hai góc vuông ở A và D cùng nhìn đoạn HC. Đường tròn nét đứt khác đường tròn (O).') +
        raw`<p>Vì \(AH\perp AC\) và \(HD\perp DC\) nên \(\widehat{HAC}=\widehat{HDC}=90^\circ\). Vậy \(A,D\) cùng thuộc đường tròn đường kính \(HC\).</p>`) +
      task('IV.2b', 1.5, 7, raw`<p>\(CH\) cắt \((O)\) lần nữa tại \(F\). Đường thẳng qua \(A\) vuông góc với \(ED\) cắt đường thẳng \(DF\) tại \(M\). Chứng minh \(AE\cdot BC=EH\cdot AB\) và \(\widehat{EMH}=90^\circ\).</p>`,
        raw`Đổi tích thành \(AE/EH=AB/BC\). Với phần góc, thử so sánh hai tia \(DA,DF\) qua trục \(DH\).`,
        diagram('hn26b','Nối DA, BF, EM và HM. Hai tia DA và DF đối xứng qua DH.') + raw`
        <p><strong>1. Hai tam giác vuông.</strong> \(AE\perp AB\) và \(EH\perp BC\), nên \(\widehat{AEH}=\widehat{ABC}\) (hai góc nhọn có cạnh tương ứng vuông góc). Do đó \(\triangle AEH\sim\triangle ABC\). Suy ra</p>
        \[\frac{AE}{EH}=\frac{AB}{BC}.\]
        <p>Nhân chéo được \(AE\cdot BC=EH\cdot AB\).</p>
        <p><strong>2. Tìm hai góc bằng nhau tại D.</strong> Vì \(BC\) là đường kính nên \(BF\perp FC\). Vậy \(B,F,H,D\) cùng thuộc đường tròn đường kính \(BH\). Dùng lần lượt đường tròn này, đường tròn \((O)\) và kết quả ý a:</p>
        \[\begin{aligned}\widehat{HDF}&=\widehat{HBF}=\widehat{ABF}\\
          &=\widehat{ACF}=\widehat{HCA}\\&=\widehat{HDA}.\end{aligned}\]
        <p>Ở đây \(C,H,F\) thẳng hàng theo thứ tự đó vì \(H\) ở trong \((O)\). Hai điểm \(F,A\) ở hai phía của \(DH\): tia \(CH\) đi qua \(H\) sang phía \(B\), còn \(A\) nằm phía đối diện \(B\) trên đường thẳng \(AB\).</p>
        <p><strong>3. Đối xứng.</strong> Ảnh của \(A\) qua \(DH\) nằm trên tia \(DF\) và trên đường qua \(A\) vuông góc \(DH\), nên chính là \(M\). Hai điểm \(E,H\) nằm trên trục đối xứng. Do đó \(HM=HA\) và \(\widehat{EMH}=\widehat{EAH}=90^\circ\).</p>`) +
      task('IV.2c', 0.5, 7, raw`<p>Đường thẳng \(BM\) cắt \((O)\) lần nữa tại \(K\). Chứng minh tam giác \(HKM\) cân.</p>`,
        raw`Để chứng minh \(HK=HM\), hãy tìm hình chiếu của \(H\) trên \(BM\) và chứng minh đó là trung điểm \(KM\).`,
        diagram('hn26c','Cách khác với đáp án PDF: X đối xứng với A qua H, N và P lần lượt là hình chiếu của M trên BC và của H trên BM.') + raw`
        <p><strong>1. Dựng thêm một đường vuông góc.</strong> Lấy \(X\) đối xứng với \(A\) qua \(H\). Vì \(BH>HA\), thứ tự là \(B,X,H,A\). Theo ý b, \(HA=HX=HM\), nên \(M\) thuộc đường tròn đường kính \(AX\). Do đó \(MX\perp AM\). Mà \(AM\parallel BC\) nên \(MX\perp BC\). Đặt \(N=MX\cap BC\).</p>
        <p><strong>2. Tính cùng một tích theo hai cách.</strong> \(N\) ở trên tia \(BC\) vì hình chiếu của \(X\) trên \(BC\) nằm giữa \(B,D\). Do \(CK\perp BM\), \(K\) là hình chiếu của \(C\) trên tia \(BM\) (góc \(MBC\) nhọn).</p>
        <ul><li>\(\triangle BNM\sim\triangle BKC\) vì vuông và chung góc tại \(B\), nên \(BM\cdot BK=BN\cdot BC\).</li>
        <li>\(\triangle BNX\sim\triangle BAC\) cũng vì vuông và chung góc tại \(B\), nên \(BN\cdot BC=BX\cdot BA\).</li></ul>
        <p>Mà \(BX=BH-HA\), \(BA=BH+HA\). Suy ra</p>
        \[\begin{aligned}BM\cdot BK&=BH^2-HA^2\\&=BH^2-HM^2.\end{aligned}\]
        <p><strong>3. Nhận ra trung điểm.</strong> Hạ \(HP\perp BM\). Theo Pythagore, \(BH^2-HM^2=BP^2-PM^2>0\). Vì \(BP>PM\), \(P\) phải thuộc tia \(BM\) (ở tia đối thì \(PM=PB+BM\)). Vậy \(PM=|BM-BP|\). Đặt \(p=BP, b=BM\) để khai triển:</p>
        \[\begin{aligned}b\cdot BK&=p^2-(b-p)^2\\&=2bp-b^2.\end{aligned}\]
        <p>Chia cho \(b=BM>0\), được \(BP=(BM+BK)/2\). Vậy \(P\) là trung điểm \(KM\), nên \(HP\) là trung trực của \(KM\). Suy ra \(HK=HM\): tam giác cân tại \(H\).</p>`) +
      drill('Vẫn dùng xô ở trên, nếu mỗi lần múc 75% thể tích thì cần ít nhất bao nhiêu lần cho bể 150 lít?', 'Mỗi lần khoảng 8,478 lít. 17 lần được 144,126 lít, 18 lần được 152,604 lít. Cần 18 lần.')) +
    group('V', 0.5,
      task('V', 0.5, 8, '<p>Cần hoàn thành 1 000 sản phẩm. Tiền thuê kho là 3 triệu đồng mỗi ngày. Mỗi công nhân làm 5 sản phẩm/ngày và được thưởng một lần 1 triệu đồng khi xong việc. Nên dùng bao nhiêu công nhân và thuê bao nhiêu ngày để tổng chi phí nhỏ nhất?</p>',
        'Tính số công-ngày cần thiết. Thử chứng minh không thể hoàn thành với chi phí 48 triệu, rồi tìm cách dùng 49 triệu.',
        raw`<p>Gọi \(n,d\) là số người và số ngày thuê, đều nguyên dương. Cần \(5nd\ge 1\,000\), tức \(nd\ge200\). Dấu “≥” cho phép ngày cuối chưa dùng hết công suất. Chi phí tính bằng triệu đồng là \(C=n+3d\).</p>
        \[\begin{aligned}C^2&=(n-3d)^2+12nd\\&\ge12\cdot200=2\,400>48^2.\end{aligned}\]
        <p>Do \(C\) nguyên, \(C\ge49\). Chọn <strong>25 công nhân, 8 ngày</strong>: làm được đúng \(25\cdot8\cdot5=1\,000\) sản phẩm, chi phí \(25+24=49\) triệu. Vậy đã đạt mức thấp nhất.</p>
        <p>Để kiểm tra tính duy nhất, nếu \(C=49\) thì \((n-3d)^2\le1\). Vì \(n+3d\) lẻ nên \(n-3d=\pm1\). Chỉ \(n-3d=1\) cho \(d\) nguyên.</p>`) +
      drill('Nếu đơn hàng là 960 sản phẩm, các chi phí giữ nguyên, 24 người làm 8 ngày có tối ưu không?', raw`Có. Cần \(nd\ge192\) nên \(C^2\ge12\cdot192=48^2\). Phương án nêu trên đạt đúng 48 triệu đồng.`));
  }

  function hanoi2025() {
    return statistics(2025) + group('II', 1.5, raw`
      <p>Cho \(x>0,\ x\ne4\) và</p>
      \[\begin{aligned}A&=\frac{\sqrt x+2}{\sqrt x-2},\\ B&=\frac{x+\sqrt x-4}{x-2\sqrt x}-\frac1{\sqrt x-2}.\end{aligned}\]` +
      task('II.1', 0.25, 3, raw`<p>Tính \(A\) khi \(x=9\).</p>`, 'Thay căn bậc hai số học của 9, không thay trực tiếp 9 vào chỗ căn.',
        raw`<p>9 thỏa điều kiện. \(\sqrt 9=3\), nên \(A=(3+2)/(3-2)=5\).</p>`) +
      task('II.2', 0.75, 3, raw`<p>Chứng minh \(B=\dfrac{\sqrt x+2}{\sqrt x}\).</p>`,
        raw`Đặt \(t=\sqrt x\), phân tích \(x-2\sqrt x=t(t-2)\). Khi quy đồng nhớ dấu trừ.`,
        raw`<p>Vì \(t>0\), \(t\ne2\), ta có:</p>
        \[\begin{aligned}B&=\frac{t^2+t-4-t}{t(t-2)}\\&=\frac{(t-2)(t+2)}{t(t-2)}=\frac{t+2}t.\end{aligned}\]
        <p>Thay lại \(t=\sqrt x\) được điều phải chứng minh. Đồng thời \(B>0\) nên phép chia ở ý 3 có nghĩa.</p>`) +
      task('II.3', 0.5, 3, raw`<p>Tìm số nguyên dương \(x\) lớn nhất để \(A/B < 1/2\).</p>`,
        'Đừng nhân chéo khi chưa biết dấu mẫu. Chuyển tất cả sang trái rồi xét dấu của một phân thức.',
        raw`<p>Chia cho \(B\) tức là nhân với \(t/(t+2)\). Suy ra:</p>
        \[\begin{aligned}\frac AB-\frac12&=\frac{t}{t-2}-\frac12\\&=\frac{t+2}{2(t-2)}.\end{aligned}\]
        <p>Tử luôn dương, nên biểu thức âm khi \(0 < t < 2\). Vì thế \(0 < x < 4\). Các số nguyên dương thỏa mãn là 1, 2, 3; lớn nhất là <strong>3</strong>.</p>`) +
      drill(raw`Với \(t>0\), khi nào \((t+1)/(t-5) < 0\)?`, raw`Tử dương nên mẫu phải âm: \(0 < t < 5\). Không nhận 5 vì mẫu bằng 0.`)) +
    group('III', 2.5,
      task('III.1', 1, 4, '<p>Ô tô đi từ Hà Nội tới Hải Phòng với vận tốc 60 km/h, về cùng đường với vận tốc 40 km/h. Thời gian đi ít hơn thời gian về 1 giờ. Tính quãng đường một chiều.</p>',
        'Cùng quãng đường, vận tốc nhỏ hơn thì mất nhiều thời gian hơn. Lấy thời gian nào trừ thời gian nào?',
        raw`<p>Gọi quãng đường một chiều là \(s>0\) km. Thời gian đi, về lần lượt là \(s/60\) và \(s/40\) giờ.</p>
        \[\begin{aligned}\frac{s}{40}-\frac{s}{60}&=1\\3s-2s&=120.\end{aligned}\]
        <p>Vậy quãng đường dài <strong>120 km</strong>. Đi 2 giờ, về 3 giờ, đúng chênh 1 giờ.</p>`) +
      task('III.2', 1, 4, '<p>Giá niêm yết một ba lô và một máy tính cầm tay tổng cộng 885 nghìn đồng. Giảm 20% giá ba lô và 25% giá máy tính thì phải trả 682 nghìn đồng. Tìm giá niêm yết mỗi món.</p>',
        'Giảm 20% nghĩa là còn trả 80%. Thử trừ đi 75% tổng giá ban đầu để khử một ẩn.',
        raw`<p>Gọi \(x,y>0\) là giá niêm yết ba lô và máy tính (nghìn đồng). Ta có</p>
        \[\begin{cases}x+y=885\\0{,}8x+0{,}75y=682.\end{cases}\]
        <p>Trừ 0,75 lần dòng đầu khỏi dòng sau: \(0{,}05x=682-663{,}75=18{,}25\). Vậy ba lô giá <strong>365 nghìn</strong>, máy tính giá <strong>520 nghìn</strong>. Kiểm tra: \(292+390=682\).</p>`) +
      task('III.3', 0.5, 5, raw`<p>Cho \(x_1,x_2\) là hai nghiệm của \(x^2+8x-6=0\). Tìm mọi \(m\) thỏa mãn</p>
        \[\frac{70-mx_1^2}{x_2}=x_1+mx_2.\]`,
        raw`Kiểm tra \(x_2\ne0\), rồi nhân hai vế với \(x_2\). Gom hai bình phương về cùng một vế.`,
        raw`<p>Viète cho \(x_1+x_2=-8\), \(x_1x_2=-6\ne0\). Vậy mẫu khác 0. Phương trình tương đương</p>
        \[m(x_1^2+x_2^2)=70-x_1x_2.\]
        <p>Vế phải bằng 76. Tổng bình phương bằng \((-8)^2-2(-6)=76\). Do đó \(76m=76\), tức \(m=1\).</p>`) +
      drill('Một món giảm 20%, khách trả 240 nghìn đồng. Giá niêm yết là bao nhiêu?', '240 nghìn là 80% giá ban đầu, không phải 100%. Giá niêm yết là 240 : 0,8 = 300 nghìn đồng.')) +
    group('IV', 4, raw`<p><strong>1.</strong> Thùng hình trụ bán kính đáy 50 cm, cao 150 cm. Lấy \(\pi\approx3{,}14\); bỏ qua độ dày của thùng.</p>` +
      task('IV.1a', 0.5, 6, '<p>Tính diện tích xung quanh của thùng.</p>', 'Dùng chiều cao của thùng, không cộng hai đáy.',
        raw`<p>Chu vi đáy xấp xỉ \(2\cdot3{,}14\cdot50=314\) cm. Diện tích xung quanh xấp xỉ \(314\cdot150=47\,100\) cm².</p>`) +
      task('IV.1b', 0.5, 6, '<p>Sau khi dùng nước, mực nước thấp hơn ban đầu 40 cm. Tính thể tích nước đã dùng.</p>', 'Chỉ xét lớp nước đã mất. Chiều cao lớp đó không phải 150 cm.',
        raw`<p>Diện tích đáy khoảng \(3{,}14\cdot50^2=7\,850\) cm². Nhân với độ giảm mực nước 40 cm được khoảng \(314\,000\) cm³, tức 314 lít.</p>`) +
      raw`<p><strong>2.</strong> Tam giác nhọn \(ABC\), \(AB < AC\), nội tiếp \((O)\). Đường cao \(AD\) cắt đường tròn lần nữa tại \(E\). Gọi \(K\) là hình chiếu vuông góc của \(E\) trên đường thẳng \(AB\).</p>` +
      task('IV.2a', 1, 7, raw`<p>Chứng minh \(E,D,B,K\) cùng thuộc một đường tròn.</p>`, 'Hai tam giác vuông nào có cùng cạnh huyền?',
        diagram('hn25a','Đường tròn nét đứt có đường kính EB. K thuộc đường thẳng AB, không nhất thiết thuộc đoạn AB.') + raw`
        <p>Vì \(AD\perp BC\) nên \(\widehat{EDB}=90^\circ\). Lại có \(EK\perp AB\) nên \(\widehat{EKB}=90^\circ\). Vậy cả \(D,K\) đều thuộc đường tròn đường kính \(EB\).</p>`) +
      task('IV.2b', 1.5, 7, raw`<p>Đường thẳng \(AO\) cắt \(BC\) tại \(S\). Chứng minh \(EA\) là tia phân giác của góc \(CEK\) và \(AB\cdot AC=AE\cdot AS\).</p>`,
        raw`So sánh hai góc ở E với góc B. Đổi đẳng thức tích thành \(AE/AC=AB/AS\) để tìm hai tam giác đồng dạng.`,
        diagram('hn25b','S nằm trên AO. Nét đứt KD, CH, HK và SI dùng cho ý c.') + raw`
        <p><strong>1. Hai góc tại E.</strong> Đặt \(\beta=\widehat{ABC}\), \(\gamma=\widehat{ACB}\). Trên \((O)\), \(\widehat{CEA}=\beta\) vì cùng chắn cung CA. Mặt khác \(\widehat{CBE}=\widehat{CAE}=90^\circ-\gamma\). Vì \(AB < AC\) nên \(\beta>\gamma\), do đó \(\widehat{ABE}=\beta+90^\circ-\gamma>90^\circ\). Vậy \(K\) nằm trên phần kéo dài của \(AB\) qua \(B\).</p>
        <p>Trong tam giác vuông \(AEK\), \(\widehat{AEK}=90^\circ-\widehat{EAK}=90^\circ-\widehat{DAB}=\beta\). Hai tia \(EC,EK\) nằm hai phía của \(EA\), nên \(EA\) là phân giác.</p>
        <p><strong>2. Ghép hai tam giác.</strong> Vì \(OA=OC\) và \(\widehat{AOC}=2\beta\), ta có \(\widehat{CAS}=90^\circ-\beta=\widehat{EAB}\). Lại có \(\widehat{AEB}=\widehat{ACB}=\widehat{ACS}\). Theo góc – góc, \(\triangle AEB\sim\triangle ACS\), nên</p>
        \[\frac{AE}{AC}=\frac{AB}{AS}.\]
        <p>Nhân chéo được \(AB\cdot AC=AE\cdot AS\).</p>`) +
      task('IV.2c', 0.5, 7, raw`<p>Gọi \(H\) là trực tâm tam giác \(ABC\), \(I\) là trung điểm \(AB\). Chứng minh \(SI\perp HK\).</p>`,
        raw`Chứng minh D là trung điểm HE. Từ đó ghép hai cặp đoạn gấp đôi: \(HE=2DE\) và \(AB=2BI\).`,
        raw`<p><strong>1. Tìm trung điểm thứ hai.</strong> Vì \(CH\perp AB\), ta có \(\widehat{HCD}=90^\circ-\widehat{ABC}\). Mà \(\widehat{ECD}=\widehat{ECB}=\widehat{EAB}\) cũng bằng góc này. Tam giác \(CHE\) có \(CD\) vừa là đường cao vừa là phân giác nên \(DH=DE\), suy ra \(HE=2DE\).</p>
        <p><strong>2. Dùng đường tròn ở ý a.</strong> Vì \(B,D,E,K\) đồng viên, \(\widehat{DKE}=\widehat{DBE}=\widehat{CAE}\). Từ \(\widehat{EAB}=\widehat{CAS}\) ở ý b, trừ hai góc này khỏi góc A được \(\widehat{CAE}=\widehat{SAB}\). Lại có \(\widehat{DEK}=\widehat{SBA}\). Vậy \(\triangle DKE\sim\triangle SAB\).</p>
        \[\frac{DE}{SB}=\frac{KE}{AB}\Rightarrow\frac{HE}{SB}=\frac{KE}{BI}.\]
        <p><strong>3. Đổi tỉ số thành góc.</strong> Hai góc xen giữa \(\widehat{HEK}\) và \(\widehat{SBI}\) cùng bằng góc B. Do đó \(\triangle HEK\sim\triangle SBI\) theo cạnh – góc – cạnh. Suy ra \(\widehat{HKE}=\widehat{SIB}\).</p>
        <p>Vì \(K,B,I\) thẳng hàng theo thứ tự đó và \(KE\perp KI\), ta có \(\widehat{HKI}+\widehat{SIK}=90^\circ\). Hai tia \(KH,IS\) ở cùng phía với nhau so với \(KI\), nên góc tại giao điểm của chúng bằng \(90^\circ\). Vậy \(SI\perp HK\).</p>`) +
      drill('Cùng thùng trên, mực nước giảm 10 cm thì đã dùng bao nhiêu lít?', 'Độ giảm bằng 1/4 của 40 cm nên thể tích cũng bằng 1/4: khoảng 78,5 lít.')) +
    group('V', 0.5,
      task('V', 0.5, 8, '<p>Đội có 35 xe, mỗi xe lãi 1 triệu đồng/ngày. Mỗi khi thêm 1 xe, lãi trung bình của <em>mỗi xe trong đội</em> giảm 20 nghìn đồng/ngày. Thêm bao nhiêu xe để tổng lãi mỗi ngày lớn nhất?</p>',
        'Số xe phải nguyên. Nếu đỉnh nằm giữa hai số nguyên, hãy kiểm tra cả hai. Đừng chỉ tính tiền lãi của xe mới.',
        raw`<p>Gọi \(x\) là số xe thêm, nguyên không âm. Tính theo nghìn đồng mỗi ngày, tổng lãi là</p>
        \[\begin{aligned}P&=(35+x)(1000-20x)\\&=36\,120-20(x-7)(x-8).\end{aligned}\]
        <p>Không có số nguyên nào nằm giữa 7 và 8, nên \((x-7)(x-8)\ge0\). Lãi tối đa là 36 120 nghìn đồng/ngày, đạt khi <strong>thêm 7 hoặc 8 xe</strong>.</p>
        <p>Kiểm tra: \(42\cdot860=43\cdot840=36\,120\). Không trả lời 7,5 xe.</p>`) +
      drill(raw`Với \(x\) nguyên không âm, tìm giá trị lớn nhất của \(100-2(x-3)(x-4)\).`, raw`Tích hai số nguyên liên tiếp không âm. Giá trị lớn nhất là 100, đạt tại \(x=3\) hoặc \(x=4\).`));
  }

  function hanoi2024() {
    return group('I', 2, raw`
      <p>Cho \(x>0,\ x\ne9\) và</p>
      \[\begin{aligned}A&=\frac{x}{\sqrt x-3},\\ B&=\frac{2x-3}{x-3\sqrt x}-\frac1{\sqrt x}.\end{aligned}\]` +
      task('I.1', 0.5, 3, raw`<p>Tính \(A\) khi \(x=16\).</p>`, 'Chỉ có mẫu chứa căn. Tử vẫn là x.',
        raw`<p>16 thỏa điều kiện. Thay vào được \(A=16/(4-3)=16\).</p>`) +
      task('I.2', 1, 3, raw`<p>Chứng minh \(B=\dfrac{2\sqrt x-1}{\sqrt x-3}\).</p>`,
        raw`Đặt \(t=\sqrt x\). Khi quy đồng, phải trừ cả ngoặc \((t-3)\).`,
        raw`<p>Với \(t>0\), \(t\ne3\), ta có \(x-3\sqrt x=t(t-3)\). Do đó</p>
        \[\begin{aligned}B&=\frac{2t^2-3-(t-3)}{t(t-3)}\\
          &=\frac{t(2t-1)}{t(t-3)}=\frac{2t-1}{t-3}.\end{aligned}\]
        <p>Đã khử \(t\ne0\). Thay lại \(t=\sqrt x\) được biểu thức cần chứng minh.</p>`) +
      task('I.3', 0.5, 3, raw`<p>Tìm mọi \(x\) để \(A-B < 0\).</p>`, 'Tử số sau khi trừ là một bình phương. Khi nào nó bằng 0?',
        raw`<p>Hai biểu thức cùng mẫu, nên</p>
        \[\begin{aligned}A-B&=\frac{t^2-2t+1}{t-3}\\&=\frac{(t-1)^2}{t-3}.\end{aligned}\]
        <p>Để phân thức âm, cần tử dương và mẫu âm. Vậy \(0 < t < 3\), \(t\ne1\). Bình phương trên miền dương được <strong>\(0 < x < 9\), \(x\ne1\)</strong>. Nếu \(x=1\) thì hiệu bằng 0, không thỏa dấu nhỏ hơn nghiêm ngặt.</p>`) +
      drill(raw`Nếu thay dấu \(<\) bằng \(\le\) ở ý 3 thì tập nghiệm đổi thế nào?`,raw`Nhận thêm \(x=1\) vì khi đó tử bằng 0. Được \(0 < x < 9\); mẫu vẫn không được bằng 0.`)) +
    group('II', 2,
      task('II.1', 1.5, 4, '<p>Đội dự định dùng xe nhỏ chở 15 tấn hàng, thực tế dùng toàn xe lớn và giảm 2 xe. Mỗi xe lớn chở hơn mỗi xe nhỏ 2 tấn. Các xe cùng loại chở như nhau. Lập phương trình hoặc hệ để tìm số xe lớn thực dùng.</p>',
        'Đặt ẩn là số xe lớn. Kế hoạch có nhiều xe hơn, nên số xe nhỏ phải cộng thêm 2.',
        raw`<p>Gọi \(n\) là số xe lớn, nguyên dương. Mỗi xe lớn chở \(15/n\) tấn, mỗi xe nhỏ chở \(15/(n+2)\) tấn. Theo đề:</p>
        \[\begin{aligned}\frac{15}{n}-\frac{15}{n+2}&=2\\
          30&=2n(n+2)\\(n-3)(n+5)&=0.\end{aligned}\]
        <p>Loại \(-5\), nhận <strong>3 xe lớn</strong>. Kiểm tra: \(15:3-15:5=2\) tấn.</p>`) +
      task('II.2', 0.5, 6, raw`<p>Bình hình trụ bán kính đáy 4 cm, cao 25 cm. Tính diện tích xung quanh với \(\pi\approx3{,}14\).</p>`,
        'Trải phần xung quanh thành hình chữ nhật, không tính hai đáy.',raw`<p>Chu vi đáy nhân chiều cao: \(S_{xq}=2\pi\cdot4\cdot25=200\pi\) cm², xấp xỉ <strong>628 cm²</strong>.</p>`) +
      drill('Vẫn bán kính ấy, nếu tăng chiều cao gấp đôi thì diện tích xung quanh thay đổi thế nào?', 'Tỉ lệ thuận với chiều cao nên diện tích gấp đôi, xấp xỉ 1 256 cm².')) +
    group('III', 2.5,
      task('III.1', 1, 4, raw`<p>Giải hệ phương trình:</p>\[\begin{cases}\sqrt{3x+1}+2y=4\\3\sqrt{3x+1}-y=5.\end{cases}\]`,
        'Đặt cả biểu thức căn làm ẩn mới. Nhân phương trình thứ hai với 2 để khử y.',
        raw`<p>Điều kiện \(x\ge-1/3\). Đặt \(u=\sqrt{3x+1}\ge0\). Cộng phương trình đầu với 2 lần phương trình sau:</p>
        \[\begin{aligned}(u+2y)+2(3u-y)&=4+10\\7u&=14\\u&=2.\end{aligned}\]
        <p>Vậy \(y=(4-2)/2=1\). Từ \(3x+1=4\) có \(x=1\). Thử lại: \(2+2=4\), \(6-1=5\). Nghiệm là \((1;1)\).</p>`) +
      raw`<p><strong>2.</strong> Cho parabol \(y=x^2\) và đường thẳng \(y=(m-2)x+5\).</p>` +
      task('III.2a', 0.75, 5, '<p>Chứng minh hai đồ thị luôn có hai giao điểm phân biệt.</p>', 'Tại giao điểm, hai giá trị y bằng nhau. Xét biệt thức theo m.',
        raw`<p>Hoành độ giao điểm thỏa \(x^2-(m-2)x-5=0\). Ta có \(\Delta=(m-2)^2+20\ge20>0\) với mọi \(m\). Hai nghiệm phân biệt cho hai hoành độ khác nhau, nên có hai giao điểm phân biệt.</p>`) +
      task('III.2b', 0.75, 5, raw`<p>Gọi \(x_1,x_2\) là hoành độ hai giao điểm. Tìm mọi \(m\) để \(x_1+5x_2=0\).</p>`,
        'Tích hai nghiệm không phụ thuộc tham số. Hãy dùng tích trước rồi mới dùng tổng.',
        raw`<p>Viète: \(x_1x_2=-5\), \(x_1+x_2=m-2\). Thế \(x_1=-5x_2\) vào tích được \(-5x_2^2=-5\), tức \(x_2=\pm1\).</p>
        <ul><li>Nếu \(x_2=1\) thì \(x_1=-5\), nên \(m=2-4=-2\).</li>
        <li>Nếu \(x_2=-1\) thì \(x_1=5\), nên \(m=2+4=6\).</li></ul>
        <p>Cả hai cặp đều có tổng và tích đúng, nên nhận cả \(-2\) và 6.</p>`) +
      drill(raw`Nếu hai giao điểm có hoành độ đối nhau, \(m\) bằng bao nhiêu?`,raw`Tổng bằng 0 nên \(m-2=0\), suy ra \(m=2\). Khi đó hai hoành độ là \(\pm\sqrt5\).`)) +
    group('IV', 3,raw`<p>Từ \(A\) ngoài đường tròn \((O)\) kẻ hai tiếp tuyến \(AB,AC\) với các tiếp điểm \(B,C\).</p>` +
      task('IV.1', 1, 7, raw`<p>Chứng minh tứ giác \(ABOC\) nội tiếp.</p>`, 'Bán kính tại tiếp điểm vuông góc với tiếp tuyến. Tìm đường kính chung.',
        raw`<p>Vì \(OB\perp AB\) và \(OC\perp AC\), hai góc \(ABO,ACO\) đều vuông. Vậy \(B,C\) cùng thuộc đường tròn đường kính \(AO\).</p>`) +
      task('IV.2', 1.5, 7, raw`<p>Vẽ đường kính \(BD\). Đường thẳng \(AD\) cắt \((O)\) lần nữa tại \(E\). Gọi \(H=BC\cap AO\). Chứng minh \(AB^2=AE\cdot AD=AH\cdot AO\) và \(\widehat{HDO}=\widehat{HBE}\).</p>`,
        'Tìm hai tam giác vuông có chung cạnh AB. Để so góc, thử biến tích có chứa AH thành tích có chứa OH.',
        diagram('hn24a','Đường tròn nét đứt có đường kính AO. Hai đường cao cần dùng là BE và BH.') + raw`
        <p><strong>1. Hai hình chiếu.</strong> Do \(BD\) là đường kính nên \(BE\perp AD\). Tam giác \(ABD\) vuông tại B có đường cao \(BE\), nên \(AB^2=AE\cdot AD\).</p>
        <p>Vì \(AB=AC\), \(OB=OC\) nên \(AO\) là trung trực của \(BC\). Trong tam giác vuông \(ABO\), đường cao \(BH\) cho \(AB^2=AH\cdot AO\) và \(OB^2=OH\cdot OA\).</p>
        <p><strong>2. Nối hai góc qua góc tại A.</strong> Vì \(OH\cdot OA=OD^2\) nên \(OD/OA=OH/OD\). Hai tam giác \(ODH,OAD\) có góc tại O chung và hai cặp cạnh kề tỉ lệ, nên đồng dạng. Suy ra \(\widehat{HDO}=\widehat{DAO}\).</p>
        <p>Hai góc \(AHB,AEB\) vuông nên \(A,B,H,E\) cùng thuộc đường tròn đường kính \(AB\). Do đó \(\widehat{DAO}=\widehat{EAH}=\widehat{EBH}\), hoàn tất chứng minh.</p>`) +
      task('IV.3', 0.5, 7, raw`<p>Lấy \(M\) thuộc tia đối của tia \(CB\). Gọi \(N\) là hình chiếu của \(M\) trên đường thẳng \(AB\). Chứng minh \(BE\) đi qua trung điểm của \(MN\).</p>`,
        'Thay vì tìm giao điểm rồi chứng minh nó là trung điểm, hãy gọi trung điểm là J. Dùng ý 2 để chứng minh hai tia BJ và BE trùng nhau.',
        diagram('hn24b','Lấy J là trung điểm MN. Nối BJ rồi so sánh góc MBJ với góc HBE.') + raw`
        <p><strong>1. Tạo tỉ lệ.</strong> Vì \(MN\perp AB\) và \(BD\perp AB\) nên \(MN\parallel BD\). Hai tam giác vuông \(BCD,MNB\) đồng dạng vì \(\widehat{CBD}=\widehat{BMN}\). Suy ra \(BC/MN=BD/BM\).</p>
        <p>Ta đã có \(BH=BC/2\). Gọi \(J\) là trung điểm \(MN\), nên \(MJ=MN/2\). Khi đó \(BH/MJ=BD/BM\).</p>
        <p><strong>2. Dùng góc đã chứng minh.</strong> Hai góc xen giữa \(HBD,JMB\) bằng nhau, nên \(\triangle BHD\sim\triangle MJB\). Do đó</p>
        \[\begin{aligned}\widehat{MBJ}&=\widehat{BDH}\\&=\widehat{HDO}=\widehat{HBE}.\end{aligned}\]
        <p>Hai tia \(BM,BH\) trùng nhau. Cả \(J,E\) ở cùng phía với \(A\) đối với \(BC\): \(N\) thuộc tia \(BA\) vì góc \(ABM\) nhọn; còn \(AD\) cắt đoạn \(BC\) ở trong hình tròn nên đi qua \(E\) trước khi tới \(BC\). Vậy \(BJ\) trùng \(BE\), tức \(BE\) đi qua trung điểm cần tìm.</p>`) +
      drill(raw`Nếu \(AO=10\) cm, \(OB=6\) cm, hãy tính \(AB\) và \(AH\).`,raw`Pythagore cho \(AB=\sqrt{100-36}=8\) cm. Vậy \(AH=64/10=6{,}4\) cm.`)) +
    group('V', 0.5,
      task('V', 0.5, 8,raw`<p>Với \(x,y>0\), \(x+y+xy=3\), tìm giá trị nhỏ nhất của \(P=\dfrac3{x+y}-xy\).</p>`,
        raw`Đặt \(s=x+y\), thay \(xy=3-s\). Dùng \((x-y)^2\ge0\) để chặn s, sau đó so P với giá trị tại \(x=y=1\).`,
        raw`<p>Vì \(s>0\) và \(s^2\ge4xy=4(3-s)\), ta có \((s-2)(s+6)\ge0\), nên \(s\ge2\).</p>
        <p>Khi \(x=y=1\), ta có \(P=1/2\). Chứng minh không thể thấp hơn:</p>
        \[\begin{aligned}P-\frac12&=s+\frac3s-\frac72\\&=\frac{(s-2)(2s-3)}{2s}\ge0.\end{aligned}\]
        <p>Dấu bằng khi \(s=2\). Khi ấy \(xy=1\), \((x-y)^2=0\), nên \(x=y=1\). Vậy giá trị nhỏ nhất là <strong>\(1/2\)</strong>.</p>`) +
      drill(raw`Vẫn với điều kiện trên, tìm giá trị lớn nhất của \(xy\).`,raw`Vì \(s\ge2\) nên \(xy=3-s\le1\). Giá trị 1 đạt tại \(x=y=1\).`));
  }

  course.chapters.push({ id: 8, label: 'Đề', title: 'Đề chính thức Hà Nội', intro: 'Mỗi đề có thang điểm, gợi ý riêng từng ý, lời giải tham khảo và bài luyện thêm.' });
  course.lessons.push(
    paper(2026, 13, '31/5/2026', 2, hanoi2026),
    paper(2025, 14, '8/6/2025', 2, hanoi2025),
    paper(2024, 15, '9/6/2024', 1, hanoi2024),
  );
})();

// Like the official papers, build the diagram only when the lesson is rendered.
function myDinh2021Solution() {
  return String.raw`
    <h2>Lời giải tham khảo · Mỹ Đình 2, năm 2021</h2>
    <p>Không có đáp án của trường kèm theo. Dưới đây là cách giải của Học Toán.</p>
    <details class="check"><summary>Bài 1 · Điều kiện và dấu của phân thức</summary>
      <p>Khi \(x=2\) thì \(A=4/(2\sqrt2-2)\). Rút gọn rồi nhân cả tử và mẫu với \(\sqrt2+1\) được \(A=2(\sqrt2+1)\).</p>
      <p>Để rút gọn trong trường hợp tổng quát, đặt \(t=\sqrt x>0\), \(t\ne2\).</p>
      <p>Ta có \(A=-4/[t(t-2)]\). Quy đồng B được tử \(t-4+3t=4(t-1)\), mẫu \(t(t-2)\), nên \(P=B:A=1-t\).</p>
      <p>Vậy \(M=(1-t)^2/(t-3)\), phải loại thêm \(t=3\). Khi \(t<3\), chỉ nhận \(t=1\) để tử bằng 0. Khi \(t>3\) luôn nhận. Kết luận: \(x=1\) hoặc \(x>9\).</p>
    </details>
    <details class="check"><summary>Bài 2 · Vận tốc và hình trụ</summary>
      <p>Gọi vận tốc xe máy, xe đạp là \(u,v\) (km/h), \(u>v>0\). Ngược chiều: \(u+v=30:(2/3)=45\). Cùng chiều: \(u-v=30:2=15\). Cộng hai đẳng thức được \(u=30\), suy ra \(v=15\).</p>
      <p>Với \(h=2R\), diện tích toàn phần là \(2\pi Rh+2\pi R^2=6\pi R^2=48\pi\). Vậy \(R=2\sqrt2\) cm, \(V=2\pi R^3=32\pi\sqrt2\) cm³.</p>
    </details>
    <details class="check"><summary>Bài 3 · Hệ và giao điểm</summary>
      <p>Đặt \(u=1/(x-2y)\), \(v=\sqrt{y-1}\), với \(x\ne2y\), \(y\ge1\). Từ \(2u+v=3\), \(3u-2v=1\) suy ra \(7u=7\), rồi \(v=1\). Vậy \(y=2\), \(x=5\), thỏa điều kiện.</p>
      <p>Hoành độ giao điểm thỏa \(x^2-2(m+1)x+2m=0\), có \(\Delta=4(m^2+1)>0\). Để hai căn có nghĩa cần hai nghiệm không âm, nên tích \(2m\ge0\).</p>
      <p>Bình phương tổng hai căn được \(2(m+1)+2\sqrt{2m}=2\). Vì \(m\ge0\), chỉ có \(m=0\). Thử lại hai nghiệm 0 và 2 thỏa mãn.</p>
    </details>
    <details class="check"><summary>Bài 4 · Từ góc vuông đến tiếp tuyến và cực trị</summary>
      ${g9SolutionFigure('md21', 'Nửa đường tròn ban đầu có đường kính BC. Đường tròn nét đứt có đường kính AH và tâm J. I là trung điểm AK.')}
      <p><strong>a)</strong> Vì \(BC\) là đường kính, \(BD\perp AC\), \(CE\perp AB\). Vậy \(\widehat{ADH}=\widehat{AEH}=90^\circ\), nên D và E cùng thuộc đường tròn đường kính \(AH\).</p>
      <p><strong>b)</strong> Gọi \(J\) là trung điểm \(AH\), tức tâm đường tròn vừa tìm. Cần chứng minh \(JD\perp OD\). Vì \(H\) là trực tâm tam giác \(ABC\), ta có \(AH\perp BC\).</p>
      <ul><li>Trong tam giác cân \(OBD\), \(\widehat{ODH}=\widehat{OBD}=\widehat{CBD}\).</li>
      <li>Vì \(JD=JH\), ta có \(\widehat{JDH}=\widehat{DHJ}=90^\circ-\widehat{CBD}\).</li></ul>
      <p>Hai điểm \(O,J\) nằm hai phía của \(BD\) (về phía \(C,A\) tương ứng). Vậy \(\widehat{ODJ}=90^\circ\), tức \(OD\) là tiếp tuyến tại \(D\).</p>
      <p><strong>c)</strong> Góc tạo bởi hai cát tuyến tại A bằng nửa hiệu số đo hai cung BC và ED, tức \((180^\circ-90^\circ)/2=45^\circ\). Vì \(AB\perp BK\), \(AC\perp CK\), nên A, B, K, C cùng thuộc đường tròn đường kính AK. Tâm I là trung điểm AK, vì thế \(\widehat{BIC}=2\widehat{BAC}=90^\circ\).</p>
      <p><strong>d)</strong> Đặt \(u=AB, v=AC\). Tam giác ABD vuông cân tại D nên \(AD=BD=u/\sqrt2\). Pythagore trong tam giác BDC cho</p>
      \[\begin{aligned}4R^2&=BD^2+(v-AD)^2\\&=u^2+v^2-\sqrt2uv\\&=(u+v)^2-(2+\sqrt2)uv.\end{aligned}\]
      <p>Vì \(uv\le(u+v)^2/4\), suy ra \((2-\sqrt2)(u+v)^2\le16R^2\). Tổng lớn nhất là \(4R/\sqrt{2-\sqrt2}\) khi \(AB=AC\). Khi đó D và E đối xứng qua trung trực của BC, tức các cung nhỏ CD và BE đều bằng \(45^\circ\). Ngược lại cách đặt đối xứng này đạt dấu bằng.</p>
    </details>
    <details class="check"><summary>Bài 5 · Chặn bằng bình phương</summary>
      <p>Để chặn cả hai phía của \(M\), xét bình phương. Nhân giả thiết với 3 rồi trừ \(2M^2\):</p>
      \[\begin{aligned}18-2M^2&=3(x^2+2xy+3y^2)\\&\quad-2(x+2y)^2\\&=(x-y)^2\ge0.\end{aligned}\]
      <p>Vậy \(-3\le M\le3\). Dấu bằng đòi hỏi \(x=y\), từ giả thiết suy ra \(6x^2=6\). Giá trị lớn nhất là 3 tại \((1;1)\), nhỏ nhất là −3 tại \((-1;-1)\).</p>
    </details>`;
}
