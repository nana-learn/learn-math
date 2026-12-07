// Hai mã đề Giang Biên có cùng cấu hình hình học nhưng khác tên điểm.
function g9GiangBienCircle(code, S, V, H, D, E) {
  const fig = (part, caption) => g9SolutionFigure(`giang${code}${part}`, caption);
  return String.raw`
    <section>
      <h3>Bài 4.2a · Tìm đường kính từ hai góc vuông</h3>
      ${fig('Cyclic', `Đường tròn nét đứt có đường kính O${S}. Hai góc vuông tại B và ${V} cùng nhìn đoạn O${S}.`)}
      ${code === '01' ? '<div class="warn"><p>Đề 01 in “A, B là các tiếp điểm”, nhưng A là điểm ngoài đường tròn, còn AB và AC là hai tiếp tuyến. Vì vậy lời giải dùng <strong>B, C</strong> làm hai tiếp điểm.</p></div>' : ''}
      <p>Vì \(${S}B\) và \(${S}${V}\) là các tiếp tuyến, \(OB\perp ${S}B\) và \(O${V}\perp ${S}${V}\). Vì thế B và ${V} đều nhìn đoạn \(O${S}\) dưới góc vuông, nên nằm trên đường tròn đường kính \(O${S}\). Cùng với hai đầu đường kính, ta có bốn điểm <strong>O, ${S}, B, ${V} cùng thuộc một đường tròn</strong>.</p>
    </section>

    <section>
      <h3>Bài 4.2b · Dùng đường trung trực để nhận ra hình chiếu</h3>
      ${fig('Projection', `O và ${S} đều cách đều B và ${V}. Giao điểm ${H} là trung điểm B${V} và là chân đường cao từ B trong tam giác vuông OB${S}.`)}
      <p><strong>Bước 1. Tìm đường trung trực.</strong> Hai bán kính \(OB=O${V}\) và hai tiếp tuyến \(${S}B=${S}${V}\). Vậy O và ${S} đều cách đều B và ${V}; đường \(O${S}\) là trung trực của \(B${V}\). Suy ra \(O${S}\perp B${V}\) tại trung điểm ${H}.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh \(O${H}\cdot O${S}=R^2\), hãy thay \(R\) bằng \(OB\), rồi viết mục tiêu thành \(O${H}/OB=OB/O${S}\).</p></div>
      <p><strong>Bước 2. Chọn hai tam giác theo đúng tỉ số.</strong> Trong tam giác \(OB${S}\) vuông tại B, ${H} là chân đường cao từ B xuống cạnh huyền. Hai tam giác \(O${H}B\) và \(OB${S}\) có góc O chung và hai góc vuông tương ứng. Do đó:</p>
      \[\triangle O${H}B\sim\triangle OB${S}\quad\Longrightarrow\quad
      \frac{O${H}}{OB}=\frac{OB}{O${S}}\quad\Longrightarrow\quad O${H}\cdot O${S}=OB^2=R^2.\]
    </section>

    <section>
      <h3>Bài 4.2c · Tạo hình bình hành để tìm điểm đồng quy</h3>
      ${fig('Concurrency', `Xét tứ giác B${E}${V}${D}. Nếu B${E} và ${D}${V} là hai cạnh đối song song và bằng nhau, hai đường chéo B${V} và ${D}${E} sẽ cắt nhau tại trung điểm ${H}.`)}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai đường \(O${S}\) và \(B${V}\) đã cắt nhau tại ${H}. Ta chỉ cần đưa ${H} lên \(${D}${E}\). Vì ${H} là trung điểm \(B${V}\), hãy tìm một hình bình hành nhận \(B${V}\) và \(${D}${E}\) làm hai đường chéo.</p></div>
      <p><strong>Bước 1. Tìm hai cạnh đối song song.</strong> Xét điểm ${D} khác ${V} như trong cấu hình của đề. Theo giả thiết \(B${D}=B${V}\), còn \(O${D}=O${V}\) vì đều là bán kính. Vậy OB là đường trung trực của \(${D}${V}\), tức \(OB\perp ${D}${V}\). Lại có \(OB\perp B${E}\) vì \(B${E}\) nằm trên tiếp tuyến, nên \(B${E}\parallel ${D}${V}\).</p>
      <p><strong>Bước 2. Kiểm tra vị trí trước khi dùng dấu hiệu hình bình hành.</strong> ${V} và ${S} cùng phía đối với OB: ${H} nằm giữa B và ${V}, đồng thời nằm trên tia \(O${S}\). Vì OB là trung trực của \(${D}${V}\), hướng từ ${D} đến ${V} cùng hướng với tia \(B${S}\), tức từ B đến ${E}. Kết hợp \(B${E}=${D}${V}\), tứ giác \(B${E}${V}${D}\) có một cặp cạnh đối vừa song song vừa bằng nhau, nên là hình bình hành.</p>
      <p><strong>Bước 3. Dùng tính chất đường chéo.</strong> Hai đường chéo \(B${V}\) và \(${D}${E}\) cắt nhau tại trung điểm mỗi đường. Vì ${H} là trung điểm \(B${V}\), nên ${H} thuộc \(${D}${E}\). Vậy <strong>\(O${S},\ B${V},\ ${D}${E}\) đồng quy tại ${H}</strong>.</p>
      <p>Nếu chọn trùng \(${D}=${V}\) thì \(${E}=B\) và \(${D}${E}\) trùng \(B${V}\); ba đường vẫn có điểm chung ${H}, nhưng không còn hình bình hành không suy biến.</p>
    </section>`;
}

function g9GiangBienTank({ratio, volume, heightFactor, perimeter, sideTerm, width, length, height, area, cost, note = ''}) {
  return String.raw`
    <section>
      <h3>Bài 5 · Tối ưu diện tích xây, rồi đổi sang tiền công</h3>
      ${g9SolutionFigure('tank', `Bể không nắp: chỉ tính đáy và bốn mặt bên. Nếu đáy rộng x thì chiều dài là ${ratio}x; chiều cao h được xác định từ thể tích.`)}
      <p><strong>Bước 1. Dùng thể tích để giảm còn một ẩn.</strong> Gọi \(x&gt;0\) là chiều rộng đáy (m); chiều dài là \(${ratio}x\). Vì \(${ratio}x^2h=${volume}\), độ cao \(h=${heightFactor}/x^2\).</p>
      <p><strong>Bước 2. Lập biểu thức diện tích.</strong> Diện tích xây bằng đáy cộng chu vi đáy nhân chiều cao, không cộng nắp:</p>
      \[S=${ratio}x^2+${perimeter}xh=${ratio}x^2+\frac{${sideTerm}}{x}.\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hãy tách phần \(${sideTerm}/x\) thành hai hạng tử bằng nhau. Nhân ba hạng tử dương lại thì \(x^2\) triệt tiêu với hai thừa số \(1/x\). Ta tìm điểm cân bằng bằng cách cho \(${ratio}x^2=${sideTerm/2}/x\), được \(x=${width}\); sau đó phải chứng minh đây thật sự là điểm nhỏ nhất.</p></div>
      <p><strong>Bước 3. Chứng minh cận dưới.</strong> Tại \(x=${width}\), diện tích là ${area} m². Với mọi \(x&gt;0\), quy đồng hiệu với giá trị này và phân tích tử:</p>
      \[S-${area}=\frac{${ratio}x^3-${area}x+${sideTerm}}{x}
        =\frac{${ratio}(x-${width})^2(x+${2*width})}{x}\ge0.\]
      <p>Vì \(x+${2*width}&gt;0\), dấu bằng chỉ xảy ra khi \(x=${width}\). Bể rộng ${width} m, dài ${length} m, cao ${height} m; thể tích đúng \(${width}\cdot${length}\cdot${height}=${volume}\) m³.</p>
      <p><strong>Kết luận:</strong> Với 0,5 triệu đồng/m², chi phí nhỏ nhất là \(${area}\cdot0{,}5=\mathbf{${cost}}\) <strong>triệu đồng</strong>.</p>
      ${note}
    </section>`;
}

function g9GiangBienPractice(questions) {
  const list = items => `<ol>${items.map(text => `<li>${text}</li>`).join('')}</ol>`;
  return `<section><h3>Che lời giải rồi thử lại</h3>${list(questions.map(q => q[0]))}
    <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>${list(questions.map(q => q[1]))}</details></section>`;
}

function g9GiangBien01Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Giang Biên · Đề 01</h2>
    <p>Làm đề trước khi xem lời giải. Đọc <strong>Bắt đầu từ đâu?</strong>, thử viết bước tiếp theo, rồi kiểm tra điều kiện và đơn vị ở đáp số.</p>

    <section>
      <h3>Câu 1.1a · Gom căn theo từng phép tính</h3>
      <p>Nhân hoặc chia trước khi trừ. Dùng \(\sqrt a\sqrt b=\sqrt{ab}\) và \(\sqrt a:\sqrt b=\sqrt{a/b}\) với \(b&gt;0\):</p>
      \[\sqrt2\cdot\sqrt{50}-\sqrt{128}:\sqrt8=\sqrt{100}-\sqrt{16}=10-4=6.\]
    </section>
    <section>
      <h3>Câu 1.1b · Giữ giá trị tuyệt đối khi lấy căn của bình phương</h3>
      <p>Vì \(1-\sqrt3&lt;0\), \(\sqrt{(1-\sqrt3)^2}=|1-\sqrt3|=\sqrt3-1\). Đưa các căn còn lại về cùng dạng: \(\sqrt{48}=4\sqrt3\), và \(9/\sqrt3=3\sqrt3\).</p>
      \[(\sqrt3-1)-4\sqrt3+3\sqrt3=-1.\]
      <p>Các hệ số của \(\sqrt3\) triệt tiêu; không được thay căn đầu bằng số âm \(1-\sqrt3\).</p>
    </section>
    <section>
      <h3>Câu 1.2a · Nhân với mẫu chung dương</h3>
      <p>Nhân cả hai vế với 6, kể cả hạng tử \(-1\) ở vế phải. Vì 6 dương nên không đổi chiều:</p>
      \[\frac{x+2}{3}-\frac12\ge-1\iff 2(x+2)-3\ge-6
        \iff 2x\ge-7\iff x\ge-\frac72.\]
      <p>Ở \(x=-7/2\), vế trái đúng bằng \(-1\), nên lấy cả điểm mốc.</p>
    </section>
    <section>
      <h3>Câu 1.2b · Thu ba căn về một căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(4x+8=4(x+2)\) và \(16x+32=16(x+2)\). Cả ba căn xác định khi \(x\ge-2\) và đều đưa về bội của \(\sqrt{x+2}\).</p></div>
      \[2\sqrt{x+2}-\sqrt{x+2}+\tfrac32\cdot4\sqrt{x+2}=14
        \iff 7\sqrt{x+2}=14.\]
      <p>Suy ra \(\sqrt{x+2}=2\), nên \(x+2=4\), tức <strong>\(x=2\)</strong>. Thử vào đề: \(4-2+\tfrac32\cdot8=14\).</p>
    </section>
    <section>
      <h3>Câu 2.a · Thay 8 vào từng vị trí có căn của x</h3>
      <p>\(x=64\) thỏa \(x\ge0,\ x\ne25\). Vì \(\sqrt{64}=8\), ta có \(A=3\cdot8/(8+4)=\mathbf{2}\).</p>
    </section>
    <section>
      <h3>Câu 2.b · Quy đồng rồi nhận ra nhân tử t − 5</h3>
      <p>Đặt \(t=\sqrt{x}\), \(t\ge0,\ t\ne5\). Mẫu \(x-25=(t-5)(t+5)\), nên nhân tử số và mẫu của phân thức đầu với \(t+5\):</p>
      \[B=\frac{t(t+5)-(6t+20)}{(t-5)(t+5)}
        =\frac{t^2-t-20}{(t-5)(t+5)}.\]
      <p>Tử bằng \((t-5)(t+4)\) vì \(-5+4=-1\) và \((-5)\cdot4=-20\). Khử \(t-5\ne0\), được <strong>\(B=(t+4)/(t+5)\)</strong>.</p>
    </section>
    <section>
      <h3>Câu 2.c · Bổ sung điều kiện từ vế phải trước khi nhân chéo</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế phải \(4/\sqrt{x}\) loại thêm \(x=0\). Do đó \(t&gt;0\), \(t\ne5\), và cả \(t\) lẫn \(t+5\) đều khác 0.</p></div>
      <p>Nhân A và B, khử \(t+4&gt;0\), rồi nhân chéo:</p>
      \[\frac{3t}{t+5}=\frac4t\iff 3t^2-4t-20=0
        \iff (3t-10)(t+2)=0.\]
      <p>Để phân tích tử, tách \(-4t=6t-10t\) rồi nhóm. Loại \(t=-2\) vì t là căn bậc hai số học; nhận \(t=10/3\ne5\). Vậy <strong>\(x=100/9\)</strong>. Tại đó, cả hai vế đều bằng \(6/5\).</p>
    </section>
    <section>
      <h3>Câu 3.a · Đếm xe và tính tải bằng hai phương trình</h3>
      <p>Gọi a, b là số xe loại 10 tấn và 5 tấn, nguyên không âm. Có \(a+b=20\); mỗi xe chở đủ tải nên \(10a+5b=140\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nếu cả 20 xe đều là loại nhỏ, chỉ chở được 100 tấn. Mỗi lần thay một xe nhỏ bằng xe lớn thì tăng 5 tấn. Vì thế ta lấy phương trình tải trừ năm lần phương trình đếm xe.</p></div>
      <p>Thu được \(5a=140-100=40\), nên \(a=8\), \(b=12\). Thử lại: \(8+12=20\) và \(80+60=140\). Vậy có <strong>8 xe lớn, 12 xe nhỏ</strong>.</p>
    </section>
    <section>
      <h3>Câu 3.b · “Ít nhất” là làm tròn số tháng lên</h3>
      <p>Đặt n là số tháng nguyên không âm. Căn hộ giá 790 triệu, đã có 300 triệu và trả thêm 20 triệu/tháng, không lãi suất. Do đó:</p>
      \[300+20n\ge790\iff 20n\ge490\iff n\ge24{,}5.\]
      <p>24 tháng mới có 780 triệu, còn 25 tháng đủ 790 triệu (tháng cuối chỉ cần trả phần còn thiếu). Vậy cần ít nhất <strong>25 tháng</strong>. Hướng dẫn chấm có dòng in \(2n\), nhưng mức trả đúng theo đề là \(20n\) triệu.</p>
    </section>
    <section>
      <h3>Câu 4.1 · Tính cạnh đối từ cạnh huyền</h3>
      ${g9SolutionFigure('nbkCable', 'AB = 16 m là tay cẩu, BC là dây cáp thẳng đứng và góc A bằng 42°.')}
      <p>Tam giác ABC vuông tại C. Nhìn từ góc A, BC là cạnh đối, AB là cạnh huyền; vì vậy dùng sin:</p>
      \[BC=16\sin42^\circ\approx10{,}706\text{ m}.\]
      <p>Bấm máy ở chế độ độ (DEG); làm tròn đến hàng phần mười được <strong>10,7 m</strong>.</p>
    </section>
    ${g9GiangBienCircle('01','A','C','H','D','E')}
    ${g9GiangBienTank({ratio:4,volume:400,heightFactor:100,perimeter:10,sideTerm:1000,width:5,length:20,height:4,area:300,cost:150,note:'<div class="warn"><p><strong>Đối chiếu hướng dẫn chấm:</strong> Ở trang 12, phép nhân ra đúng 150 000 000 đồng nhưng dòng kết luận ghi 15 triệu đồng. Đổi đúng đơn vị được <strong>150 triệu đồng</strong>.</p></div>'})}
    ${g9GiangBienPractice([
      [String.raw`Tính \(\sqrt{(2-\sqrt7)^2}\).`, String.raw`Vì \(2-\sqrt7&lt;0\), căn số học bằng \(|2-\sqrt7|=\sqrt7-2\).`],
      ['Nếu đã có 300 triệu, mỗi tháng trả 20 triệu và căn hộ giá 800 triệu, cần ít nhất bao nhiêu tháng?', String.raw`\(300+20n\ge800\) cho \(n\ge25\). Cần đúng 25 tháng, không làm tròn lên 26.`],
      ['Giữ nguyên bể của Bài 5 nhưng giá nhân công là 600 000 đồng/m². Chi phí nhỏ nhất là bao nhiêu?', 'Diện tích nhỏ nhất vẫn là 300 m² vì đơn giá cố định và dương. Chi phí là 180 triệu đồng.'],
    ])}`;
}

function g9GiangBien02Walkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Giang Biên · Đề 02</h2>
    <p>Làm đề trước khi xem lời giải. Đọc <strong>Bắt đầu từ đâu?</strong>, thử viết bước kế tiếp, và phân biệt điều đề cho với giả thiết bổ sung.</p>

    <section>
      <h3>Bài 1.1a · Thực hiện nhân và chia căn trước phép trừ</h3>
      <p>Gom các số dưới căn theo từng phép nhân hoặc phép chia:</p>
      \[\sqrt8\cdot\sqrt{50}-\sqrt{432}:\sqrt{12}
        =\sqrt{400}-\sqrt{36}=20-6=14.\]
    </section>
    <section>
      <h3>Bài 1.1b · Chọn dấu của giá trị tuyệt đối trước khi gom căn</h3>
      <p>Vì \(\sqrt5&gt;2\), nên \(\sqrt{(2-\sqrt5)^2}=\sqrt5-2\). Ngoài ra \(\sqrt{45}=3\sqrt5\) và \(10/\sqrt5=2\sqrt5\). Thay vào được:</p>
      \[(\sqrt5-2)-3\sqrt5+2\sqrt5=-2.\]
      <p>Kết quả chung có thể âm, nhưng giá trị của từng căn bậc hai số học không âm.</p>
    </section>
    <section>
      <h3>Bài 1.2a · Khử mẫu mà vẫn giữ dấu ≥</h3>
      <p>Nhân với 6 dương, rồi gom hạng tử chứa x:</p>
      \[\frac{x+3}{2}-\frac13\ge-1\iff 3(x+3)-2\ge-6
        \iff 3x\ge-13\iff x\ge-\frac{13}{3}.\]
      <p>Thử mốc \(-13/3\): phân thức đầu bằng \(-2/3\); trừ thêm \(1/3\) thì đúng bằng \(-1\), nên mốc được nhận.</p>
    </section>
    <section>
      <h3>Bài 1.2b · Đặt chung nhân tử trong ba dấu căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(25x+50=25(x+2)\) và \(9x+18=9(x+2)\), nên điều kiện là \(x\ge-2\) và hai căn này lần lượt bằng \(5\sqrt{x+2}\), \(3\sqrt{x+2}\).</p></div>
      \[5\sqrt{x+2}+3\sqrt{x+2}-\tfrac23\cdot3\sqrt{x+2}=12
        \iff 6\sqrt{x+2}=12.\]
      <p>Vậy \(\sqrt{x+2}=2\), suy ra <strong>\(x=2\)</strong>. Thử lại: \(10+6-4=12\).</p>
    </section>
    <section>
      <h3>Bài 2.a · Thay căn vào cả tử lẫn mẫu</h3>
      <p>\(x=9\) thỏa \(x&gt;0,\ x\ne1\). Với \(\sqrt9=3\) ta có \(A=(3+1)/(3+3)=\mathbf{2/3}\).</p>
    </section>
    <section>
      <h3>Bài 2.b · Quy đồng để làm xuất hiện t − 1</h3>
      <p>Đặt \(t=\sqrt{x}&gt;0\), \(t\ne1\). Vì \(x-1=(t-1)(t+1)\), ta nhân tử và mẫu của phân thức đầu với \(t+1\):</p>
      \[B=\frac{(2t-3)(t+1)+3-t}{(t-1)(t+1)}
        =\frac{2t^2-2t}{(t-1)(t+1)}.\]
      <p>Viết tử thành \(2t(t-1)\) rồi khử \(t-1\ne0\), được <strong>\(B=2t/(t+1)\)</strong>. Biểu thức gốc vẫn không xác định tại \(x=1\).</p>
    </section>
    <section>
      <h3>Bài 2.c · Rút gọn tích trước khi giải phương trình</h3>
      <p>Vì \(t+1&gt;0\), tích \(AB\) rút gọn thành \(2t/(t+3)\). Giải trên điều kiện \(t&gt;0,\ t\ne1\):</p>
      \[\frac{2t}{t+3}=\frac1t\iff 2t^2-t-3=0\iff(2t-3)(t+1)=0.\]
      <p>Tách \(-t=2t-3t\) để nhóm hai cặp. Loại \(t=-1\), nhận \(t=3/2\), nên <strong>\(x=9/4\)</strong>. Thử lại: \(2t/(t+3)=3/4{,}5=2/3=1/t\).</p>
    </section>
    <section>
      <h3>Bài 3.a · Đủ ghế không có nghĩa là vừa đủ ghế</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Điều “mỗi đại biểu chỉ ngồi một chỗ” không nói “không còn chỗ trống”. Ta giải theo cách hiểu của hướng dẫn chấm, rồi xem kết luận thay đổi thế nào nếu còn ghế trống.</p></div>
      <p><strong>Nếu tất cả ghế đều có người ngồi:</strong> Gọi a, b là số xe 45 chỗ và 30 chỗ. Lập hệ \(a+b=12,\ 45a+30b=465\). Lấy phương trình ghế trừ \(30(a+b)=360\), được \(15a=105\). Suy ra <strong>7 xe 45 chỗ và 5 xe 30 chỗ</strong>; kiểm tra \(315+150=465\) ghế.</p>
      <p><strong>Nếu chỉ cần đủ ghế như đề in:</strong> Khi đó \(45a+30b\ge465\), tức \(360+15a\ge465\), hay \(a\ge7\). Nếu có cả hai loại, \(a\) có thể từ 7 đến 11 và \(b=12-a\). Chẳng hạn 8 xe lớn và 4 xe nhỏ có 480 ghế, vẫn chở đủ 465 người. Vì vậy không có đáp số duy nhất nếu không thêm điều kiện vừa đủ ghế (hoặc yêu cầu dùng ít xe lớn nhất).</p>
    </section>
    <section>
      <h3>Bài 3.b · Kiểm tra cả số thùng tối đa và số kế tiếp</h3>
      <p>Gọi n là số thùng nguyên không âm. Tải gồm cả người giao hàng, nên \(60+35n\le800\), tức \(n\le740/35=148/7\approx21{,}14\).</p>
      <p>Chọn <strong>21 thùng</strong>: tổng tải 795 kg; tăng lên 22 thùng thì tải 830 kg, vượt giới hạn. Không làm tròn lên vì bài hỏi số thùng nhiều nhất <em>không vượt tải</em>.</p>
    </section>
    <section>
      <h3>Bài 4.1 · Dùng tang của góc giữa tia nắng và mặt đất</h3>
      ${g9SolutionFigure('giangBienTower', 'AB là tháp, AC = 8,6 m là bóng, góc C = 34°. Đứng ở C, AB là cạnh đối và AC là cạnh kề.')}
      <p>Tam giác ABC vuông tại A nên \(\tan34^\circ=AB/AC\). Vậy:</p>
      \[AB=8{,}6\tan34^\circ\approx5{,}80077\text{ m}.\]
      <p>Ở chế độ độ (DEG), làm tròn đến hàng phần mười được <strong>5,8 m</strong>. Góc nhỏ hơn 45° nên chiều cao nhỏ hơn chiều dài bóng, hợp lý.</p>
    </section>
    ${g9GiangBienCircle('02','M','A','I','N','P')}
    ${g9GiangBienTank({ratio:2,volume:36,heightFactor:18,perimeter:6,sideTerm:108,width:3,length:6,height:2,area:54,cost:27})}
    ${g9GiangBienPractice([
      [String.raw`Tính \(\sqrt{(3-\sqrt7)^2}\).`, String.raw`Vì \(\sqrt7&lt;3\), căn số học bằng \(3-\sqrt7\).`],
      ['Thang máy tải tối đa 800 kg, có người 60 kg. Nếu mỗi thùng nặng 40 kg thì chở được nhiều nhất bao nhiêu thùng?', String.raw`\(40n\le740\) nên \(n\le18{,}5\). Lấy 18 thùng; 19 thùng cùng người sẽ nặng 820 kg.`],
      ['Nếu giữ bể của Bài 5 và giá nhân công là 400 000 đồng/m², chi phí nhỏ nhất là bao nhiêu?', 'Diện tích nhỏ nhất vẫn là 54 m². Nhân với 0,4 triệu đồng/m² được 21,6 triệu đồng.'],
    ])}`;
}
