// Four actual papers in one PDF. The order of the questions and the letters of
// the choices both vary. Page 17 is the common key; pages 18–19 cover part IV.
(() => {
  const r = String.raw;
  const item = (lesson, topic, hint, explanation, answer) => ({lesson, topic, hint, explanation, answer});
  const diagram = (caption, drawing) => `<figure class="exam-diagram">
    <svg role="img" aria-label="${caption}" viewBox="0 0 320 205">${drawing}</svg>
    <figcaption>${caption}</figcaption></figure>`;

  const continuity = double => item(29, 'Liên tục tại 0', 'Tính giới hạn từ mỗi phía của 0. Nhánh có dấu bằng cho giá trị f(0).', r`
    <p>Nhánh phải \(x^2+x+1\) nhận x = 0 nên \(f(0)=1\), cũng là giới hạn phải. Từ bên trái, \(x+${double?'2':''}m\) tiến về \(${double?'2':''}m\).</p>
    <p>Liên tục khi cả ba giá trị bằng nhau. ${double?r`Cần \(2m=1\), suy ra \(m=1/2\).`:'Vậy m = 1.'} Thử lại: hai nhánh cùng tiến tới 1.</p>`);
  const rotation = angle => item(24, `Góc quay có tia cuối ở ${angle}°`, 'Nhìn đầu mũi tên trên cung, không chỉ nhìn con số ghi ở góc nhỏ.', r`
    <p>Khởi đầu từ tia Ou, quay theo chiều kim đồng hồ nên góc âm. Cung đã đi là một vòng trừ phần góc nhỏ ${angle}°.</p>
    <p>Góc cần tìm là \(${angle}^\circ-360^\circ=${angle-360}^\circ\). Cộng lại 360° cho cùng tia cuối, nhưng không còn mô tả đúng lượt quay đã vẽ.</p>`);
  const term = plus => item(5, 'Tính số hạng thứ 10', 'Thay cùng chỉ số 10 vào cả hai chỗ có n. Kiểm tra dấu trước 2n.', r`
    <p>Đề cho công thức trực tiếp, không phải truy hồi. Ta có \(u_{10}=10^2${plus?'+':'-'}2\cdot10=${plus?'120':'80'}\). Không cộng mười số hạng đầu.</p>`);
  const scores = limit => item(38, `Đếm học sinh dưới ${limit} điểm`, 'Nhóm bắt đầu đúng ở ngưỡng có được tính không?', r`
    <p>Cần số điểm nhỏ hơn ${limit}, không tính điểm bằng ${limit}. Lấy các nhóm [3; 4), [4; 5)${limit===6?' và [5; 6)':''}. Nhóm bắt đầu tại ${limit} bị loại.</p>
    <p>Cộng các tần số: ${limit===6?'2 + 3 + 3 = 8':'2 + 3 = 5'} học sinh. Không lấy trung điểm nhóm vì đề chỉ hỏi số người.</p>`);
  const limit = (a,b) => item(7, 'Giới hạn dãy phân thức', 'Chia tử và mẫu cho n, chú ý dấu của hệ số bậc nhất.', r`
    <p>Với n nguyên dương, \(\dfrac{1-${a}n}{${b}n}=\dfrac1{${b}n}-\dfrac{${a}}{${b}}\). Số hạng đầu tiến về 0, nên giới hạn bằng \(-${a}/${b}\). Dấu âm phù hợp vì tử âm còn mẫu dương.</p>`);
  const projection = ab => item(17, `Chiếu cạnh ${ab?'AB':'BC'} của hình hộp`, 'Chiếu riêng hai đầu mút. Bốn cạnh bên của hình hộp cùng phương.', r`
    <p>Phương chiếu ${ab?'CC′':'AA′'} song song với các cạnh bên còn lại. Trên mặt phẳng (A′B′C′D′), ${ab?'A chiếu tới A′, B tới B′':'B chiếu tới B′, C tới C′'}.</p>
    <p>Vậy ảnh là đoạn ${ab?'A′B′':'B′C′'}. Không chọn đường chéo chỉ vì trên hình các nét có vẻ gần nhau.</p>`);
  const parallelPlanes = item(16, 'Hai mặt phẳng chéo của hình hộp', 'Tìm hai cặp đường song song. Hai đường dùng trong mỗi mặt phải cắt nhau.', r`
    <p>Xét hai mặt phẳng (ACD′) và (A′C′B). Hai đáy là ảnh tịnh tiến của nhau nên \(AC\parallel A'C'\). Trên hai mặt đối song song, \(CD'\parallel BA'\), vì dịch mặt ABB′A′ theo vectơ AD đưa BA′ tới CD′.</p>
    <p>AC và CD′ cắt nhau tại C; A′C′ và BA′ cắt nhau tại A′. Hai mặt phẳng phân biệt vì mặt thứ nhất cắt đáy theo AC, không chứa B. Vậy chúng song song. Viết (BA′C′) hay (A′C′B) vẫn là cùng một mặt phẳng.</p>`);
  const sine = item(25,'Công thức sin của một tổng','Trong công thức sin, hai tích là tích chéo. Thử cho a hoặc b bằng 0 để kiểm tra dấu.',r`
    <p>Ta có \(\sin(a+b)=\sin a\cos b+\cos a\sin b\). Nếu cho a = 0 thì phải thu được sin b, không phải −sin b. Hai tích cùng loại là dấu hiệu của công thức côsin.</p>`);
  const cosine = item(25,'Công thức côsin của một hiệu','Thử a = b. Vế phải phải bằng 1 với mọi góc a.',r`
    <p>Thay b bởi −b trong công thức côsin của tổng, dùng tính chẵn của côsin và tính lẻ của sin. Suy ra \(\cos(a-b)=\cos a\cos b+\sin a\sin b\). Tại a = b, tổng hai bình phương bằng 1.</p>`);
  const intersection = item(12, 'Giao của SC với mặt phẳng (BEF)', 'Tìm hai điểm chung của (SAC) và (BEF). Đừng nhầm SE/SA với AE/AS.', r`
    <p>Đường SC nằm trong (SAC). Hai điểm E và F cùng thuộc cả (SAC) lẫn (BEF), nên giao tuyến của hai mặt phẳng này là EF.</p>
    <p>Có \(AE/AS=1-2/3=1/3\), còn \(AF/AC=2/3\). Hai tỉ số khác nhau nên EF không song song với SC. Trong (SAC), kéo dài hai đường tới giao điểm. Vậy cần lấy \(SC\cap EF\), không nhất thiết nằm trên đoạn SC.</p>`);
  const baseIntersection = item(12, 'Giao của AD với (MBC)', 'AD nằm trong đáy. Mặt phẳng (MBC) có hai điểm nào chung với đáy?', r`
    <p>M là trung điểm SD nên ở ngoài đáy. Mặt phẳng (MBC) cắt đáy theo BC. Vì AD nằm trong đáy, điểm cần tìm là \(AD\cap BC\).</p>
    <p>Đề cho các cạnh đối của đáy không song song, nên hai đường thẳng AD và BC thật sự có giao điểm, có thể ở ngoài tứ giác.</p>`);
  const tetraPoint = item(12,'Điểm I không thuộc mặt nào của tứ diện?', 'Ghi các đường đi qua I, rồi liệt kê mặt phẳng chứa từng đường ấy.', r`
    <p>Vì \(I\in MN\) nên I thuộc (CMN). Vì \(I\in BD\) nên I thuộc (ABD) và (BCD).</p><p>Đường BD chỉ gặp (ACD) tại D, còn I khác D theo hình. Do đó I không thuộc <strong>(ACD)</strong>.</p>`);
  const pyramidPoint = item(12,'Điểm I trên đường thẳng AB', 'Kể cả khi I nằm ngoài đoạn AB, nó vẫn thuộc mọi mặt phẳng chứa đường thẳng AB.', r`
    <p>I thuộc AB nên thuộc cả (ABC) và (SAB). I thuộc MN nên cũng thuộc (CMN).</p><p>AB chỉ cắt (SAC) tại A. Vì I khác A theo hình, I không thuộc <strong>(SAC)</strong>.</p>`);
  const midline = item(32,'Đường trung bình MN của tam giác SBC', 'M và N là trung điểm của hai cạnh nào? Loại mặt phẳng chứa luôn MN.', r`
    <p>Trong tam giác SBC, M và N là trung điểm SB, SC, nên \(MN\parallel BC\). M không thuộc đáy, vì vậy MN không nằm trong đáy.</p>
    <p>BC nằm trong (ABC), suy ra \(MN\parallel(ABC)\). Mặt phẳng (SBC) chứa MN; hai mặt bên còn lại lần lượt gặp MN ở M, N.</p>`);
  const midlineEF = item(32,'Đường trung bình EF của tam giác SAB', 'E nằm trên AB, F nằm trên SB. Xét tam giác có hai cạnh ấy.', r`
    <p>E và F là trung điểm AB và SB nên \(EF\parallel AS\). Vì E khác A và AB gặp (SAC) tại A nên E ở ngoài (SAC).</p>
    <p>Do AS nằm trong (SAC), suy ra \(EF\parallel(SAC)\). Không chọn (SAB) vì EF nằm trong mặt phẳng đó.</p>`);
  const skew = item(13,'Đếm mệnh đề đúng về hai đường chéo nhau', 'Hai đường thẳng không song song có thể cắt nhau hay không?', r`
    <p>(1) Đúng: hai đường cắt nhau xác định một mặt phẳng. (2) Sai: hai đường cắt nhau không song song nhưng cũng không chéo nhau.</p><p>(3) và (4) đều đúng: hai đường chéo nhau không đồng phẳng, do đó không thể có điểm chung. Vậy có 3 mệnh đề đúng.</p>`);
  const coplanar = item(13,'Đếm mệnh đề đúng về sự đồng phẳng', 'Dùng một cặp cạnh đối của tứ diện làm ví dụ cho hai đường chéo nhau.', r`
    <p>(1) Đúng: hai đường song song thì đồng phẳng. (2) Sai: không song song vẫn có thể chéo nhau. (3) Đúng: chéo nhau thì không có điểm chung. (4) Sai: hai đường cắt nhau luôn đồng phẳng. Có 2 mệnh đề đúng.</p>`);

  const cosEquation = item(2,'Phương trình côsin có góc dịch','Giải theo u = x − π/4. Khi trở lại x, cộng π/4 cho cả hai họ nghiệm.',r`
    <p><strong>a) Đúng.</strong> \(\cos(\pi/6)=\sqrt3/2\).</p>
    <p><strong>b) Sai.</strong> Ta có \(x-\pi/4=\pm\pi/6+2k\pi\), với \(k\in\mathbb Z\). Vì \(\pi/4-\pi/6=\pi/12\), hai họ là</p>
    <p>\(x=\pi/12+2k\pi\) hoặc \(x=5\pi/12+2k\pi\).</p>
    <p>Đề ghi dấu âm ở nghiệm thứ nhất.</p>
    <p><strong>c) Sai.</strong> Với k = 0 cả hai nghiệm dương, còn k âm cho nghiệm âm. Nghiệm dương nhỏ nhất là \(\pi/12\).</p>
    <p><strong>d) Đúng.</strong> Trong \((0;\pi)\) chỉ có hai nghiệm ứng với k = 0, tổng là \(6\pi/12=\pi/2\).</p>`, 'Đ · S · S · Đ');
  const sinEquation = item(2,'Phương trình sin có góc dịch','Đừng nhầm góc dịch π/3 với góc có sin bằng 1/2.',r`
    <p><strong>a) Sai.</strong> \(1/2=\sin(\pi/6)\), không phải \(\sin(\pi/3)\).</p>
    <p><strong>b) Đúng.</strong> Góc \(x-\pi/3\) bằng \(\pi/6\) hoặc \(5\pi/6\) cộng một bội của \(2\pi\). Cộng lại \(\pi/3\), ta được \(x=\pi/2+2k\pi\) hoặc \(x=7\pi/6+2k\pi\), với \(k\in\mathbb Z\).</p>
    <p><strong>c) Sai.</strong> Nghiệm dương nhỏ nhất là \(\pi/2\), nhỏ hơn \(7\pi/6\).</p>
    <p><strong>d) Đúng.</strong> Trong \((0;2\pi)\) có đúng hai nghiệm trên với k = 0. Tổng là \(3\pi/6+7\pi/6=5\pi/3\).</p>`, 'S · Đ · S · Đ');
  const increasing = item(6,'Cấp số cộng có u₂ = 2, u₃ = 6','Từ u₂ đến u₃ chỉ có một bước. Tìm d rồi lùi về u₁.',r`
    <p><strong>a) Sai.</strong> Công sai \(d=u_3-u_2=6-2=4\), không phải 3.</p>
    <p><strong>b) Đúng.</strong> \(u_1=2-4=-2\).</p>
    <p><strong>c) Đúng.</strong> \(u_n=-2+4(n-1)=4n-6\). Thay n = 2 và 3 thu lại hai số đã cho.</p>
    <p><strong>d) Đúng.</strong> \(u_{20}=74\). Ghép 20 số thành 10 cặp có tổng bằng nhau, \(S_{20}=10(-2+74)=720\).</p>`, 'S · Đ · Đ · Đ');
  const decreasing = item(6,'Cấp số cộng có u₂ = 6, u₃ = 2','Dãy đang giảm nên d phải âm. Trừ một số âm để lùi lại.',r`
    <p><strong>a) Đúng.</strong> \(d=u_3-u_2=2-6=-4\).</p>
    <p><strong>b) Đúng.</strong> \(u_1=6-(-4)=10\).</p>
    <p><strong>c) Sai.</strong> \(u_n=10-4(n-1)=14-4n\), không phải \(6-4n\). Kiểm tra n = 1 cho ngay sự khác biệt.</p>
    <p><strong>d) Đúng.</strong> \(u_{15}=14-60=-46\), nên \(S_{15}=15(10-46)/2=-270\). Tổng âm dù hai số đầu dương.</p>`, 'Đ · Đ · S · Đ');

  const cosSum = item(25,'Tổng hai côsin','Khai triển cos(a − α) và cos(a + α). Xem hai tích nào trái dấu.',r`
    <p>Đặt \(a=2\pi/3\). Khi cộng hai khai triển, các số hạng chứa \(\sin a\sin\alpha\) triệt tiêu.</p>
    <p>Còn \(A=2\cos a\cos\alpha\). Do \(\cos a=-1/2\), suy ra \(A=-\cos\alpha\), nên \(k=-1\).</p>`, '−1');
  const sinDifference = item(25,'Hiệu hai sin','Khai triển từng sin, rồi đổi dấu toàn bộ khai triển thứ hai.',r`
    <p>Đặt \(a=2\pi/3\). Trong hiệu \(\sin(a-\alpha)-\sin(a+\alpha)\), hai tích \(\sin a\cos\alpha\) bị khử. Hai tích còn lại đều có dấu trừ.</p>
    <p>Vậy \(A=-2\cos a\sin\alpha\). Vì \(\cos a=-1/2\), ta được \(A=\sin\alpha\) và \(k=1\).</p>`, '1');
  function spring(seconds) {
    const last=seconds===5 ? 15 : 25;
    return item(23, `Hai biên của dao động trong ${seconds} giây`, 'Xa vị trí cân bằng nhất có nghĩa là khoảng cách lớn nhất, không chỉ là tọa độ lớn nhất. Đề có tính t = 0 không?', r`
      <p><strong>1. Xét cả hai phía.</strong> Dùng \(\sin(u+\pi/2)=\cos u\), suy ra \(s=10\cos(10t)\) cm. Khoảng cách đến O là \(|s|\), lớn nhất bằng 10 cm khi côsin bằng 1 hoặc −1.</p>
      <p><strong>2. Liệt kê theo bước.</strong> Hai trường hợp gộp thành \(10t=k\pi\), tức \(t=k\pi/10\), với k nguyên. Hai biên luân phiên cách nhau nửa chu kì.</p>
      <p><strong>3. Đếm cả thời điểm đầu.</strong> Từ \(0\le t\le ${seconds}\), suy ra \(0\le k\le ${10*seconds}/\pi\). Vì \(${last}\pi < ${10*seconds} < ${last+1}\pi\), k chạy từ 0 tới ${last}. Có ${last+1} thời điểm, kể cả lúc buông tay.</p>`, String(last+1));
  }
  function revenue(long) {
    const counts = long ? [3,7,9,4,2] : [2,7,7,3,1];
    const n = counts.reduce((a,b)=>a+b,0);
    const rows = counts.map((f,i)=>({f, x:(long?8:6)+2*i}));
    const total = rows.reduce((s,{x,f})=>s+x*f,0);
    const mean = String(total/n).replace('.',',');
    return item(38, `Doanh thu trong ${n} ngày`, 'Lấy trung điểm từng khoảng làm doanh thu đại diện. Mỗi mức đó được lặp lại bao nhiêu ngày?', `
      <p>Với dữ liệu ghép nhóm, dùng trung điểm x của mỗi lớp và nhân với số ngày f. Đơn vị tiền là triệu đồng.</p>
      <table><thead><tr><th scope="col">Nhóm</th><th scope="col">x</th><th scope="col">f</th><th scope="col">xf</th></tr></thead>
        <tbody>${rows.map(({x,f})=>`<tr><th scope="row">[${x-1}; ${x+1})</th><td>${x}</td><td>${f}</td><td>${x*f}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">Tổng</th><td>—</td><td>${n}</td><td>${total}</td></tr></tfoot></table>
      <p>Trung bình ghép nhóm là ${total} : ${n} = <strong>${mean} triệu đồng/ngày</strong>. Đây là ước lượng từ bảng nhóm, không phải số trung bình chính xác của các hóa đơn gốc.</p>`, mean);
  }
  function sectionRatio(wholeSide) {
    return item(32, wholeSide?'Mặt cắt và tỉ số SE/SA':'Mặt cắt và tỉ số SE/EA', 'Tìm hai điểm chung của (MNP) với mặt chéo (SAC). Hãy dùng giao hai đường chéo đáy và các đường trung bình.', r`
      <p><strong>1. Trong đáy.</strong> Gọi \(O=AC\cap BD\). O là trung điểm của AC và BD. Trong tam giác SBD, MN nối hai trung điểm nên song song BD. Qua P kẻ đường song song MN; đường này nằm trong cả (MNP) lẫn mặt đáy. Gọi K là giao của nó với AC.</p>
      <p>Trong tam giác CBO, P là trung điểm BC và \(PK\parallel BO\), nên K là trung điểm CO. Vì vậy \(CK=CA/4\).</p>
      ${diagram('Nhìn từ đáy: đường qua P song song BD cắt CO tại trung điểm K.', `
        <path class="edge" d="M24 152L81 44H281L224 152ZM24 152L281 44M81 44L224 152"/>
        <path class="guide" d="M181 44L252.5 98"/>
        <circle class="dot" cx="216.75" cy="71" r="3"/><circle class="dot" cx="181" cy="44" r="3"/>
        <text x="9" y="169">A</text><text x="68" y="34">B</text><text x="286" y="41">C</text><text x="224" y="171">D</text>
        <text x="147" y="119">O</text><text x="176" y="34">P</text><text x="215" y="62">K</text>`)}
      <p><strong>2. Trong mặt chéo.</strong> Gọi \(G=MN\cap SO\). Phép thu nhỏ tam giác SBD tâm S, tỉ số 1/2 đưa BD thành MN và O thành G. Vậy G là trung điểm SO. Vì G, K cùng nằm trong (MNP) và (SAC), giao tuyến hai mặt là GK. Do đó \(E=GK\cap SA\).</p>
      ${diagram('Trong tam giác SOC, G và K là trung điểm nên GK song song SC. Kéo dài KG đến E trên SA.', `
        <path class="edge" d="M24 177L120 17L296 177ZM120 17L160 177"/>
        <path class="guide" d="M96 57L228 177"/>
        <circle class="dot" cx="140" cy="97" r="3"/><circle class="dot" cx="96" cy="57" r="3"/>
        <text x="9" y="191">A</text><text x="101" y="19">S</text><text x="298" y="191">C</text><text x="154" y="196">O</text>
        <text x="73" y="59">E</text><text x="144" y="91">G</text><text x="224" y="196">K</text>`)}
      <p><strong>3. Chọn đúng mẫu số.</strong> Trong tam giác SOC, GK là đường trung bình. Do \(EK\parallel SC\), hai tam giác AEK và ASC đồng dạng:</p>
      \[\frac{AE}{AS}=\frac{AK}{AC}=\frac34.\]
      <p>Chia SA thành 4 phần bằng nhau: SE chiếm 1 phần, EA chiếm 3 phần. ${wholeSide ? r`Đề hỏi \(SE/SA=1/4\) nên \(2m+n=2+4=6\).` : r`Đề hỏi \(SE/EA=1/3\), không phải tỉ số với cả cạnh. Vậy \(2m+n=2+3=5\).`}</p>`, wholeSide?'6':'5');
  }

  const population = item(28,'Tăng dân số từ 2020 tới 2030','Đổi phần trăm thành số thập phân. Đếm số khoảng thời gian giữa hai mốc, không đếm cả hai năm đầu và cuối.',r`
    <p>Mỗi năm dân số mới bằng dân số cũ nhân với \(1+0{,}91/100=1{,}0091\). Gọi \(P_n\) là dân số sau n năm, tính bằng triệu người, với \(P_0=97\).</p>
    <p>Từ 2020 đến 2030 có 10 lần tăng. Do đó:</p>
    \[\begin{aligned}P_{10}&=97\cdot1{,}0091^{10}\\&\approx106{,}1974.\end{aligned}\]
    <p>Làm tròn đến hàng phần mười được 106,2 triệu người. Nếu đặt năm 2020 ứng với số hạng thứ nhất thì năm 2030 là số hạng thứ 11, số mũ vẫn là 10.</p>`, '106,2 triệu người');
  const machine = item(28,'Giá trị máy sau 10 năm','Giảm 10% của năm trước khác với giảm đều 10% của giá mua ban đầu.',r`
    <p>Giá trị mỗi năm còn 90% năm trước. Gọi \(V_n\) là giá trị sau n năm, đơn vị triệu đồng. Ban đầu \(V_0=800\); sau một năm \(V_1=720\).</p>
    <p>Dãy có công bội 0,9. Tính đủ 10 lần giảm, không làm tròn mỗi năm:</p>
    \[V_{10}=800\cdot0{,}9^{10}\approx278{,}9428.\]
    <p>Vậy máy còn khoảng 278,9 triệu đồng. Kết quả dương và nhỏ hơn giá ban đầu.</p>`, '278,9 triệu đồng');
  const atThree = item(29,'Giới hạn hữu hạn tại 3','Nhánh phải có dạng 0/0. Nhân liên hợp ở mẫu, rồi so hai giới hạn một phía.',r`
    <p><strong>1. Từ bên phải.</strong> Khi \(x>3\), tử bằng \((x-3)(x-2)\). Nhân cả tử và mẫu với \(x+\sqrt{4x-3}\). Mẫu mới là</p>
    \[x^2-4x+3=(x-3)(x-1).\]
    <p>Khử \(x-3\ne0\), còn</p>
    \[\frac{(x-2)(x+\sqrt{4x-3})}{x-1}.\]
    <p>Khi x tiến về 3 từ bên phải, giới hạn bằng \(1\cdot(3+3)/2=3\).</p>
    <p><strong>2. Từ bên trái.</strong> Dùng nhánh \(a^2x-1\), giới hạn là \(3a^2-1\).</p>
    <p><strong>3. Ghép hai phía.</strong> Cần và đủ \(3a^2-1=3\), tức \(a^2=4/3\). Nhận cả hai dấu, vì biểu thức chỉ phụ thuộc vào bình phương của a.</p>`, r`\(a=\pm\dfrac{2\sqrt3}{3}\)`);
  const atMinusTwo = item(29,'Giới hạn hữu hạn tại −2','Nhánh chứa căn lần này ở bên trái. Nhân liên hợp của tử, không phải mẫu.',r`
    <p><strong>1. Từ bên trái.</strong> Với \(x < -2\), nhân cả tử và mẫu với \(x-\sqrt{2-x}\). Tử mới là</p>
    \[x^2-(2-x)=(x+2)(x-1).\]
    <p>Vì \(x^2-x-6=(x-3)(x+2)\), khử \(x+2\ne0\), còn</p>
    \[\frac{x-1}{(x-3)(x-\sqrt{2-x})}.\]
    <p>Tại giới hạn, tử tiến tới −3, hai thừa số ở mẫu tiến tới −5 và −4. Vậy giới hạn trái là \(-3/20\).</p>
    <p><strong>2. Từ bên phải.</strong> Dùng nhánh \(m^2x+1\) được \(1-2m^2\).</p>
    <p><strong>3. Ghép hai phía.</strong> \(1-2m^2=-3/20\) cho \(m^2=23/40\). Lấy hai căn đối nhau. Thử lại: \(1-2\cdot23/40=-3/20\).</p>`, r`\(m=\pm\dfrac{\sqrt{230}}{20}\)`);

  function diagonalCut(first) {
    // The school changes the letters between the two versions, not just the lengths.
    const [X,T,U,V,ab,ad] = first ? ['M','H','E','F',7,4] : ['E','I','H','M',8,5];
    const segment = first?'EF':'MH';
    const square = ab*ab+ad*ad;
    return item(32,`Mặt cắt song song BD · tìm ${segment}`,'Tách bài toán thành hai hình phẳng SAC và SBD. Giao tuyến của chúng là SO, với O là tâm hình chữ nhật.',r`
      <p><strong>1. Xác định đường cắt.</strong> Gọi \(O=AC\cap BD\), \(G=A${X}\cap SO\). Vì G thuộc cả mặt phẳng (P) lẫn (SBD), còn (P) song song BD, giao tuyến của hai mặt phẳng là đường qua G song song BD. Đường này cắt SD tại ${U}, SB tại ${V}.</p>
      <p><strong>2. Tính tỉ số trên SO.</strong> ${first?r`Vì \(SM=2SC/3\) nên \(CM=SC/3\).` : r`Đề cho trực tiếp \(CE=SC/3\).`} Trong (SAC), kẻ \(${X}${T}\parallel SO\) với ${T} thuộc AC.</p>
      ${diagram(`Mặt SAC: ${X}${T} song song SO. Điểm G là giao của A${X} với SO.`, `
        <path class="edge" d="M24 177L120 17L294 177ZM120 17L159 177M24 177L236 123.667"/>
        <path class="guide" d="M236 123.667L249 177"/>
        <circle class="dot" cx="151.2" cy="145" r="3"/><circle class="dot" cx="236" cy="123.667" r="3"/>
        <text x="8" y="192">A</text><text x="102" y="19">S</text><text x="297" y="191">C</text><text x="153" y="196">O</text>
        <text x="133" y="139">G</text><text x="240" y="116">${X}</text><text x="244" y="196">${T}</text>`)}
      <p>Hai tam giác \(C${X}${T}\) và CSO đồng dạng. Vậy</p>
      \[\frac{C${T}}{CO}=\frac{${X}${T}}{SO}=\frac{C${X}}{CS}=\frac13.\]
      <p>Do \(CO=CA/2\), ta có \(C${T}=CA/6\), suy ra \(A${T}=5CA/6\). Dùng tiếp hai tam giác đồng dạng AOG và A${T}${X}:</p>
      \[\frac{OG}{${X}${T}}=\frac{AO}{A${T}}=\frac35.\]
      <p>Vì \(${X}${T}=SO/3\), được \(OG=SO/5\), nên \(SG=4SO/5\).</p>
      ${diagram(`Mặt SBD: đoạn ${segment} song song BD và đi qua G.`, `
        <path class="edge" d="M32 175L160 15L288 175ZM160 15V175"/>
        <path class="guide" d="M57.6 143H262.4"/>
        <circle class="dot" cx="160" cy="143" r="3"/>
        <text x="15" y="189">B</text><text x="294" y="189">D</text><text x="142" y="18">S</text><text x="155" y="195">O</text>
        <text x="167" y="138">G</text><text x="38" y="140">${V}</text><text x="271" y="140">${U}</text>`)}
      <p><strong>3. Đổi tỉ số thành độ dài.</strong> Trong (SBD), phép vị tự tâm S tỉ số \(SG/SO=4/5\) đưa BD thành ${segment}. Đáy chữ nhật cho \(BD=\sqrt{${ab}^2+${ad}^2}=\sqrt{${square}}\). Vì thế</p>
      \[${segment}=\tfrac45 BD=\frac{4\sqrt{${square}}}{5}.\]
      <p>Đoạn cắt ngắn hơn đường chéo đáy, phù hợp với vị trí G nằm giữa S và O.</p>`,r`\(${segment}=\dfrac{4\sqrt{${square}}}{5}\)`);
  }

  // Each entry specifies the printed choice letter alongside the mathematical
  // question. The two papers in a pair shuffle both rows and answer choices.
  const common = {
    join:continuity(true), angle:rotation(60), cross:intersection, term:term(false), project:projection(true),
    planes:parallelPlanes, formula:sine, point:tetraPoint, score:scores(5), limit:limit(4,5), parallel:midline, lines:skew,
  };
  const other = {
    join:continuity(false), angle:rotation(45), cross:baseIntersection, term:term(true), project:projection(false),
    planes:parallelPlanes, formula:cosine, point:pyramidPoint, score:scores(6), limit:limit(2,3), parallel:midlineEF, lines:coplanar,
  };
  const editions = [
    {code:'0123',page:1,written:18,order:'join:A angle:C cross:B term:B project:A planes:C formula:C point:B score:A limit:D parallel:D lines:D'},
    {code:'2345',page:5,written:19,order:'score:B angle:B term:D point:C join:A project:B limit:C cross:A formula:D lines:C parallel:A planes:D'},
    {code:'4567',page:9,written:18,swap:true,order:'angle:C score:A planes:C join:B parallel:B project:A term:C point:B formula:D limit:D lines:D cross:A'},
    {code:'6789',page:13,written:19,swap:true,order:'project:C limit:D lines:C point:C term:B join:B cross:A parallel:A formula:B score:D planes:D angle:A'},
  ];
  function questionsFor(p) {
    const first = p.written===18;
    const bank = first ? common : other;
    const choices = p.order.split(' ').map(entry => {
      const [name,answer] = entry.split(':');
      return {...bank[name],answer};
    });
    const pair = (a,b) => p.swap ? [b,a] : [a,b];
    return [
      ['I','Trắc nghiệm nhiều lựa chọn',choices],
      ['II','Đúng hay sai theo thứ tự a, b, c, d',pair(first?cosEquation:sinEquation,first?increasing:decreasing)],
      ['III','Trả lời ngắn',[
        ...pair(first?cosSum:sinDifference,spring(first?5:8)),
        ...pair(revenue(!first),sectionRatio(first)),
      ]],
      ['IV','Tự luận',[first?population:machine,first?atThree:atMinusTwo,diagonalCut(first)]],
    ];
  }
  const practice = r`<section><h3>Tự luyện thêm · không tính điểm</h3>
    <ol><li>Một vật có tọa độ \(s=4\cos(\pi t)\). Trong \(0\le t\le 4\), có bao nhiêu thời điểm vật cách gốc 4 đơn vị?</li>
    <li>Một tài sản giá 250 triệu đồng giảm mỗi năm 8% so với năm trước. Sau hai năm còn bao nhiêu triệu đồng?</li>
    <li>Trong hình IV.3, nếu đáy có hai cạnh 6 và 8, giữ nguyên tỉ lệ chia cạnh SC, đoạn cắt song song BD dài bao nhiêu?</li></ol>
    <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary><ol>
      <li>Cần \(|\cos(\pi t)|=1\), nên t nguyên. Có 5 mốc 0, 1, 2, 3, 4.</li>
      <li>Mỗi năm giữ 92%, nên còn \(250\cdot0{,}92^2=211{,}6\) triệu đồng.</li>
      <li>Đường chéo dài 10, tỉ số vẫn là 4/5. Đoạn cần tìm dài 8.</li>
    </ol></details></section>`;
  for (const p of editions) {
    p.key=17;
    p.keyNote=`Bảng đáp án chung ở trang 17: đọc đúng cột ${p.code}. Hướng dẫn chấm tự luận của mã này ở trang ${p.written}.`;
  }
  addPhungKhacKhoanFinals(11, editions, 4, questionsFor, practice);
})();
