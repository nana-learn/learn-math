// TH&THCS Tây Hồ, Grade 8 midterm, 2026–2027. Scan p.1, marking guide pp.2–3.
// The paper and the marking guide differ in 1c and 5. Preserve both originals.
function g8TayHoGarden(x) {
  const y=24-2*x;
  const fmt=n=>String(n).replace('.',',');
  const left=150-5*y, right=150+5*y, bottom=38+10*x;
  const readout=`Hai cạnh bên: ${fmt(x)} m mỗi cạnh. Cạnh song song với tường: ${fmt(y)} m. Tổng rào: ${fmt(x)} + ${fmt(y)} + ${fmt(x)} = 24 m. Diện tích: ${fmt(x*y)} m².`;
  const svg=`<svg viewBox="0 0 300 190" role="img" aria-label="${readout}">
    <path d="M20 35H280" stroke="#9b451c" stroke-width="6"/>
    <path d="M${left} 38V${bottom}H${right}V38" fill="#e1f1eb" stroke="#096f70" stroke-width="2.5"/>
    <g text-anchor="middle"><text x="150" y="22">Tường · không rào</text>
      <text x="${left-15}" y="${(38+bottom)/2+7}">x</text><text x="${right+15}" y="${(38+bottom)/2+7}">x</text>
      <text x="150" y="${bottom+23}">y = ${fmt(y)} m</text></g></svg>`;
  return {svg,readout};
}

function g8TayHoLab() {
  const {svg,readout}=g8TayHoGarden(4);
  return `<details class="check garden-experiment"><summary>Thử rào vườn trước khi xem đáp án</summary>
    <p>Giữ nguyên ngân sách. Khi tăng mỗi cạnh bên thêm nửa mét, em phải bớt bao nhiêu ở cạnh còn lại? So sánh diện tích khi x lần lượt là 5, 6 và 7 m.</p>
    <div class="study-lab"><div class="exam-diagram">${svg}</div>
      <label>Độ dài mỗi cạnh bên x (m)<input type="range" min="0.5" max="11.5" step="0.5" value="4" data-garden-width></label>
      <output aria-live="polite">${readout}</output></div>
    <p>Thanh trượt chỉ thử từng nửa mét. Muốn chứng minh giá trị lớn nhất với mọi kích thước, hãy dùng một bình phương không âm.</p>
  </details>`;
}

document.addEventListener('input',event=>{
  const input=event.target;
  if (!input.matches?.('input[data-garden-width]')) return;
  const lab=input.closest('.study-lab');
  const {svg,readout}=g8TayHoGarden(input.valueAsNumber);
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});

// Draw only the construction required for the selected part. For 4.2c
// the outer triangle is BFC and G is at the intersection of BA and FM.
function g8TayHoDiagram(part) {
  const last=part==='c', withK=part==='b';
  const points=last ? {B:[155,24],F:[25,124],C:[285,124],A:[155,124],D:[155,74],M:[220,74],H:[90,74],G:[155,90+2/3]}
    : {A:[90,124],B:[90,24],C:[220,124],D:[90,74],E:[155,124],M:[155,74],...(withK?{K:[25,124]}:{})};
  const labels=last ? {B:[150,18],F:[19,144],C:[291,129],A:[149,144],D:[142,68],M:[224,71],H:[79,68],G:[160,107]}
    : {A:[85,144],B:[85,18],C:[225,129],D:[77,68],E:[151,144],M:[160,71],K:[20,144]};
  const caption=last?'Trong tam giác BFC, hai trung tuyến BA và FM gặp nhau tại G. Nét đứt CH là đường cần chứng minh đi qua G.'
    :withK?'K, A, E thẳng hàng và AK = AE. Nét đứt đánh dấu hai cạnh đối KD và AM của DMAK.'
    :'Từ trung điểm M của BC, hạ MD vuông góc AB và ME vuông góc AC. Chú ý ba góc vuông tại A, D, E.';
  const line=names=>'M'+[...names].map(name=>points[name].join(' ')).join('L');
  return `<figure class="exam-diagram"><svg viewBox="0 0 ${last?314:249} 154" role="img" aria-label="${caption}">
    ${last?`<path d="${line('FBCF')} ${line('HM')}" class="edge"/>
      <path d="${line('BA')} ${line('FM')}" stroke="#096f70" stroke-width="2" fill="none"/>
      <path d="${line('HC')}" stroke="#9b451c" stroke-width="1.7" stroke-dasharray="5 3"/>`
    :`<path d="${line('ADME')}Z" fill="#e1f1eb"/>
      <path d="${line('ABCA')} ${line('DME')} ${withK?line('KA'):''}" class="edge"/>
      <path d="M90 115H99V124 M90 74H97V81H90 M148 124V117H155" class="edge"/>
      ${withK?`<path d="${line('KD')} ${line('AM')}" class="guide"/>`:''}`}
    ${Object.entries(points).map(([name,[x,y]])=>`<circle class="dot" cx="${x}" cy="${y}" r="2.4"/><text x="${labels[name][0]}" y="${labels[name][1]}">${name}</text>`).join('')}
  </svg><figcaption>${caption}</figcaption></figure>`;
}

// Label, lesson, skill, points, first step, complete explanation. Keeping the
// mapping here also generates the lesson-to-paper links in grade8-exam-papers.
const G8_TAY_HO = (()=>{
  const r=String.raw;
  function part(label,lesson,topic,points,hint,answer) {
    return {label,lesson,topic,points,hint,answer};
  }
  return [
    part('1a',1,'Nhân hai đơn thức',.5,
      'Nhóm riêng các số, các lũy thừa của x và các lũy thừa của y. Biến không ghi số mũ có số mũ là bao nhiêu?',
      r`<p>Nhân hệ số: \(2\cdot3=6\). Với cùng cơ số ta cộng số mũ: \(x^3x^2=x^5\), \(y\cdot y^2=y^3\). Kết quả là <strong>\(6x^5y^3\)</strong>.</p><p>Kiểm tra bậc: hai đơn thức ban đầu đều bậc 4, tích bậc 8, đúng bằng 5 + 3.</p>`),
    part('1b',4,'Phân phối vào hai hạng tử',.5,
      r`Vẽ hai mũi tên từ \(xy^2\) đến từng hạng tử trong ngoặc.`,
      r`<p>Hai tích lần lượt là \(xy^2\cdot6x^3y=6x^4y^3\) và \(xy^2\cdot2xy=2x^2y^3\). Cộng lại được <strong>\(6x^4y^3+2x^2y^3\)</strong>. Hai hạng tử có số mũ của x khác nhau nên không đồng dạng.</p>`),
    part('1c',5,'Chia từng hạng tử cho đơn thức',.75,
      r`Đọc hệ số đầu ngay trong ảnh đề. Chia cả ba hạng tử cho \(4xy\), kể cả hạng tử cuối.`,
      r`<p>Chia riêng phần số và phần biến, giữ dấu trừ ở hạng tử thứ hai.</p>
        \[\frac{10}{4}x-\frac84y+\frac14.\]
        <p>Rút gọn các hệ số, được <strong>\(\frac52x-2y+\frac14\)</strong>.</p>
        <p>Nhân ngược với \(4xy\) thu lại \(10x^2y-8xy^2+xy\). Nếu tính giá trị của phép chia ban đầu thì cần \(xy\ne0\).</p>
        <p><strong>Đối chiếu trang 2:</strong> Bản chấm chép hệ số đầu là 12, nhưng kết quả \(\frac52x\) tương ứng với 10 như trong đề.</p>`),
    part('1d',3,'Cộng hai đa thức',.75,
      'Bỏ ngoặc sau dấu cộng, rồi đánh dấu ba nhóm: x², xy và số tự do.',
      r`<p>Hệ số của \(x^2\) là \(5+4=9\); hệ số của \(xy\) là \(-2-10=-12\). Hai số tự do cộng được \(3+7=10\).</p><p>Kết quả: <strong>\(9x^2-12xy+10\)</strong>. Thay x = 0 vào cả đề và kết quả đều được 10.</p>`),
    part('2a',2,'Tính giá trị của M',.75,
      'Ý này chỉ cần M, chưa cần khai triển N. Thay x vào cả hai vị trí chứa biến.',
      r`<p>Với \(x=2\), ta có \(x^2=4\) và \(-4x=-8\). Do đó \(M=4-8-5=\boxed{-9}\).</p>`),
    part('2b',6,'Rút gọn N rồi tính C',.75,
      'Dùng bình phương của tổng và hiệu hai bình phương. Đặt ngoặc quanh toàn bộ tích bị trừ.',
      r`<p>Ta có \((x+1)^2=x^2+2x+1\) và \((x-2)(x+2)=x^2-4\). Dấu trừ bên ngoài đổi cả dấu của số −4:</p>
        \[\begin{aligned}N&=x^2+2x+1-x^2+4\\&=2x+5.\end{aligned}\]
        <p>Cộng M và N, hai số tự do triệt tiêu. Còn lại <strong>\(C=x^2-2x\)</strong>. Thử x = 2 thì M = −9, N = 9 và C = 0.</p>`),
    part('2c',8,'Tìm đủ các giá trị của x',.5,
      'Dùng C vừa rút gọn. Sau khi triệt tiêu hai hạng tử bậc nhất, đưa về hiệu hai bình phương.',
      r`<p>Từ \(x^2-2x=-2x+1\), cộng \(2x\) vào hai vế được \(x^2=1\). Vậy \((x-1)(x+1)=0\), tức <strong>\(x=1\) hoặc \(x=-1\)</strong>.</p><p>Thử vào hai vế: tại 1 cùng được −1, tại −1 cùng được 3. Bỏ nghiệm âm sẽ thiếu một giá trị.</p>`),
    part('3a',4,'Biểu diễn quãng đường',.5,
      'Mỗi chặng có một vận tốc và một thời gian riêng. Chỉ cộng sau khi đã đổi cả hai chặng thành kilômét.',
      r`<p>Dùng \(s=vt\). Xe buýt đi \(45(x+1)\) km; xe máy đi \(40(x-\frac12)\) km. Tổng quãng đường là:</p>
        \[45(x+1)+40(x-\tfrac12)\quad\text{(km)}.\]
        <p>Để cả hai thời gian đều dương, cần \(x&gt;\frac12\).</p>`),
    part('3b',3,'Thu gọn rồi thay số',.5,
      'Tách hai tích, chú ý dấu của nửa giờ trong thời gian xe máy đi. Thử tính riêng từng chặng để kiểm tra.',
      r`<p>Gộp \(45x+45+40x-20\) thành \(85x+25\) (km). Tại \(x=\frac32\), tổng là \(85\cdot\frac32+25=\boxed{152{,}5\text{ km}}\).</p>
        <p>Kiểm tra: xe buýt đi 2,5 giờ được 112,5 km, xe máy đi 1 giờ được 40 km. Tổng đúng 152,5 km.</p>`),
    part('4.1',10,'Tính hai góc của hình thang cân',1,
      'Xét hai góc kề đáy AB trước. Sau đó lần theo cạnh BC đến đáy CD.',
      r`<p>Hai góc kề đáy AB bằng nhau nên \(\angle B=\angle A=120^\circ\). Vì \(AB\parallel CD\), hai góc trong cùng phía theo cạnh BC bù nhau. Vậy \(\angle C=180^\circ-120^\circ=60^\circ\).</p><p>Mỗi góc được 0,5 điểm khi có giải thích. Kiểm tra: D cũng bằng 60°, tổng bốn góc là 360°.</p>`),
    part('4.2a',40,'Dựng hình và nhận dạng ADME',1,
      'Tìm một góc vuông có sẵn và hai góc vuông do cách dựng. Chưa cần dùng M là trung điểm.',
      r`${g8TayHoDiagram('a')}<p>Góc DAE vuông vì ABC vuông tại A. Hai góc ADM và AEM vuông vì \(MD\perp AB\), \(ME\perp AC\). Tứ giác có ba góc vuông thì góc còn lại cũng vuông. Vậy <strong>ADME là hình chữ nhật</strong>.</p><p>Trong 1 điểm của phần này có 0,25 điểm cho hình vẽ đúng đến ý a.</p>`),
    part('4.2b',11,'Từ song song đến hình thang cân',1.5,
      'Tìm cặp cạnh đối vừa song song, vừa bằng nhau trong DMAK. Sau đó dùng trung tuyến ứng với cạnh huyền BC.',
      r`${g8TayHoDiagram('b')}
        <p><strong>Chứng minh KD ∥ AM (0,75 điểm).</strong> Trong hình chữ nhật ADME, \(DM\parallel AE\) và \(DM=AE\). A là trung điểm KE, nên \(AK=AE\). Vậy DM và KA song song, bằng nhau. Chúng là hai cạnh đối của DMAK, nên DMAK là hình bình hành và \(KD\parallel AM\).</p>
        <p><strong>Chứng minh DMCK cân (0,75 điểm).</strong> Vì \(DM\parallel KC\), DMCK là hình thang. Từ \(KD\parallel AM\) có \(\angle DKC=\angle MAC\). M là trung điểm cạnh huyền BC nên \(MA=MC\), suy ra \(\angle MAC=\angle MCA\). Hai tia CA và CK trùng nhau, nên \(\angle MCA=\angle MCK\). Hai góc kề đáy KC bằng nhau, vậy <strong>DMCK là hình thang cân</strong>.</p>`),
    part('4.2c',16,'Tìm trung điểm để dựng trung tuyến',.5,
      'Xét tam giác lớn BFC. M đã là trung điểm BC. Muốn có ba trung tuyến, cần chứng minh gì về A và H?',
      r`${g8TayHoDiagram('c')}<ol>
        <li>Vì \(ME\parallel AB\) và M là trung điểm BC nên E là trung điểm AC. Dựng F trên tia AK, khác A như trong hình của bản chấm. K nằm giữa A và F, nên \(AF=2AK=2AE=AC\). Vậy A là trung điểm FC.</li>
        <li>Hai trung tuyến BA và FM cắt nhau ở G, nên G là trọng tâm tam giác BFC.</li>
        <li>Vì \(MD\parallel AC\), D là trung điểm BA. Trong tam giác BAF, đường qua D song song AF cắt BF ở H, nên H là trung điểm BF. Vậy CH là trung tuyến thứ ba và đi qua G. Suy ra <strong>C, G, H thẳng hàng</strong>.</li></ol>
        <p><strong>Lưu ý cách đọc đề:</strong> Nếu cho phép F trùng A thì \(AK=KF\) vẫn đúng, nhưng \(G=A\), \(H=D\) và kết luận sai. Hình hướng dẫn chấm dùng điểm F nằm sau K.</p>`),
    part('5',6,'Tối ưu diện tích vườn',.5,
      'Đổi ngân sách thành số mét hàng rào. Vẽ một nét cho mỗi cạnh cần trả tiền. Có mấy cạnh vuông góc với tường?',
      r`<p>Với giá 125.000 đồng/mét, bác An mua được \(3\,000\,000:125\,000=24\) m rào. Gọi x là độ dài mỗi cạnh vuông góc với tường và y là độ dài cạnh rào song song với tường (mét).</p>
        <p>Chỉ rào ba cạnh: \(2x+y=24\), tức \(y=24-2x\), với \(0\lt x\lt12\).</p>
        \[\begin{aligned}S&=x(24-2x)\\&=-2(x^2-12x+36)+72\\&=72-2(x-6)^2\le72.\end{aligned}\]
        <p>Vì bình phương không âm nên không thể vượt 72. Tại \(x=6\) m, \(y=12\) m, ta dùng đúng \(2\cdot6+12=24\) m rào và đạt <strong>72 m²</strong>.</p>
        <p><strong>Đối chiếu trang 3:</strong> Bản chấm viết đúng \(2x+y=24\) nhưng chuyển thành \(y=24-x\), bỏ sót một cạnh. Vườn 12 m × 12 m cần 36 m rào, giá 4.500.000 đồng, vượt ngân sách 1.500.000 đồng.</p>
        <details class="check"><summary>Cách khác: chia đều lượng rào, không chia đều hai cạnh</summary>
          <p>Gộp hai cạnh bên thành \(2x\). Hai phần \(2x\) và \(y\) có tổng 24. Dùng hiệu hai bình phương:</p>
          \[\begin{aligned}8xy&=(2x+y)^2\\&\quad -(2x-y)^2.\end{aligned}\]
          <p>Vế phải không vượt \(24^2\), nên \(xy\le72\). Đạt dấu bằng khi \(2x=y\), tức mỗi <em>phần hàng rào</em> dài 12 m, không phải mỗi cạnh đều dài 12 m.</p>
        </details>`),
  ];
})();

function g8TayHoWalkthrough() {
  return String.raw`<h2>Chữa đề từng bước · TH&THCS Tây Hồ</h2>
    <p>Thang điểm 10 theo trang 2–3 của PDF. Mỗi ý có gợi ý riêng. Mở lời giải sau khi thử trên giấy; trang không tự cộng điểm.</p>
    ${G8_TAY_HO.map(({label,topic,points,hint,answer,lesson})=>`<section class="exam-task" data-part="${label}" data-points="${points}">
      <h4>Bài ${label} · ${topic} · ${String(points).replace('.',',')} điểm</h4>
      <details class="hint"><summary>Gợi ý bước đầu</summary><p>${hint}</p></details>
      ${label==='5'?g8TayHoLab():''}
      <details class="check worked-answer"><summary>Xem cách giải · ${label}</summary>${answer}
        <p><a href="#/g/8/lesson/g8-b${lesson}">Ôn bài ${lesson} · ${topic}</a></p>
      </details></section>`).join('')}
    <section><h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Thu gọn \((x+2)^2-(x-3)(x+3)\).</li>
        <li>Hình thang cân ABCD có \(AB\parallel CD\), góc A bằng \(112^\circ\). Tính góc C.</li>
        <li>Giữ hình Bài 4.2(c). Nếu BA dài 15 cm, BG dài bao nhiêu?</li>
        <li>Nếu có 32 m hàng rào để rào ba cạnh theo Bài 5, diện tích lớn nhất là bao nhiêu?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 4 câu tự luyện</summary>
        <ol>
          <li>\(x^2+4x+4-(x^2-9)=4x+13\).</li>
          <li>Góc B bằng \(112^\circ\); góc C bằng \(180^\circ-112^\circ=68^\circ\).</li>
          <li>G là trọng tâm tam giác BFC và BA là trung tuyến xuất phát từ B, nên \(BG=\frac23 BA=10\) cm.</li>
          <li>Chia 32 m rào thành hai phần bằng nhau, tức \(2x=y=16\) m. Hai cạnh là 8 m và 16 m, cho diện tích lớn nhất \(128\text{ m}^2\). Kiểm tra: \(8+8+16=32\) m rào.</li>
        </ol>
      </details>
    </section>`;
}
