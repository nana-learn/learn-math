// Nationwide #18. The single page is labelled “ĐỀ CHÍNH THỨC - 1”.
// No key or second edition is included in this PDF.
const G9_PHAN_BOI_CHAU = (() => {
  const r=String.raw;
  const root=Math.sqrt(3);
  const text=(x,y,label)=>`<text x="${x}" y="${y}" text-anchor="middle">${label}</text>`;
  function diagram(h,caption,points,labels,lines) {
    const path=(names,css='edge')=>`<path class="${css}" d="M${[...names].map(n=>points[n].join(' ')).join('L')}"/>`;
    const dots=Object.entries(labels).map(([name,[u,v]])=>{
      const [x,y]=points[name];
      return `<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.4"/>${text(u,v,name)}`;
    }).join('');
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${lines(path)}${dots}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function bridge() {
    // Draw the two cable angles to scale, before rounding either leg.
    const run=a=>108/Math.tan(a*Math.PI/180);
    const x=24+run(48), end=x+run(32);
    const points={A:[24,147],B:[end,147],C:[x,39],D:[x,147]};
    return diagram(188,'Chỉ vẽ hai dây ngoài cùng. D nằm giữa A và B. Trụ CD là cạnh đối diện góc 48° ở A và góc 32° ở B.',points,
      {A:[19,168],B:[end+3,168],C:[x,26],D:[x,168]},path=>path('ACBA')+path('CD')
        +`<path d="M${x} 137h10v10" class="edge"/>`+text(76,132,'48°')+text(233,133,'32°')+text(x+24,94,'6 m'));
  }
  // Reuse the tangent configuration for the area proof. Coordinates in the
  // first drawing are illustrative only; its proof does not assume OA = 2R.
  function tangents(area) {
    const v=42*root;
    const points={O:[112,118],A:[280,118],K:[154,118],B:[154,118-v],C:[154,118+v]};
    const labels={O:[97,124],A:[295,124],B:[154,30],C:[154,213]};
    if (!area) labels.K=[166,111];
    const caption=area?'Tô phần cần tính: nằm giữa hai tiếp tuyến và cung nhỏ BC, ở ngoài đường tròn. Phần quạt BOC không được tô.':'Hai bán kính OB, OC bằng nhau. Hai tiếp tuyến từ A cũng bằng nhau. Đường OA cắt dây BC tại K.';
    return diagram(232,caption,points,labels,path=>{
      const shade=`<path d="M${points.B}L${points.A} ${points.C}A84 84 0 0 0 ${points.B}Z" fill="#ffdb9c"/>`;
      return (area?shade:'')+`<circle cx="112" cy="118" r="84" fill="none" stroke="#096f70" stroke-width="2"/>`
        +path('OBACO')+path('OA','guide')+(area?'':path('BC')+`<path d="M154 128h10v-10" class="edge"/>`);
    });
  }
  function midpoints() {
    // Rotate the construction to put the tangent BN on the horizontal axis.
    const r=63, t=r*root;
    const points={B:[78,177],O:[78,114],E:[78,51],A:[78+t,177],N:[78+2*t,177],
      H:[78,82.5],C:[78+t/2,82.5],I:[78+t/4,82.5]};
    return diagram(218,'Xoay hình để BN nằm ngang. Trong tam giác EBN, OA song song EN. Đoạn HC song song BN và gặp EA tại I.',points,
      {B:[69,197],O:[62,120],E:[71,36],A:[78+t,197],N:[298,197],H:[64,87],C:[145,79],I:[103,72]},
      path=>`<circle cx="78" cy="114" r="63" fill="none" stroke="#73898e" stroke-width="1.7"/>`
        +path('EBNE')+path('BC')+path('CA')+path('EA','guide')+path('OA','guide')
        +`<path d="M78 82.5H${points.C[0]}" stroke="#9b451c" stroke-width="2.5"/><path class="edge" d="M78 91.5h9v-9 M78 166h11v11"/>`);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2.5,[
      q('1a',4,'Phương trình có mẫu chứa x',
        'Ghi hai giá trị làm mẫu bằng 0. Khi nhân với mẫu chung, giữ dấu trừ trước cả tích thứ hai.',
        r`<p>Điều kiện: \(x\ne-1\), \(x\ne3\). Nhân hai vế với \((x+1)(x-3)\) khác 0, vế trái trở thành:</p>
          \[\begin{aligned}&2x(x-3)-x(x+1)\\&=2x^2-6x-x^2-x\\&=x^2-7x.\end{aligned}\]
          <p>Vế phải chỉ còn \(x^2+x+16\). Hai vế cùng có x², nên trừ x² ở cả hai vế được \(-7x=x+16\). Vậy \(-8x=16\), tức <strong>\(x=-2\)</strong>, thỏa điều kiện.</p>
          <p>Kiểm tra: vế trái bằng \(4-2/5=18/5\); vế phải bằng \((4-2+16)/5=18/5\).</p>`),
      q('1b',3,'Đặt áo lớp sau hai mức giảm giá',
        'Mỗi bạn mua đúng một áo. Hãy tính riêng hai đơn giá sau giảm, cùng tính theo nghìn đồng, rồi lập phương trình về tổng tiền.',
        r`<p>Gọi x và y lần lượt là số bạn nam và nữ của lớp 9A1. Hai ẩn là số nguyên không âm. Giá áo nam sau giảm là 220 × 0,95 = 209; giá áo nữ là 200 × 0,93 = 186 (nghìn đồng).</p>
          \[\begin{cases}x+y=47,\\209x+186y=9248.\end{cases}\]
          <p>Nhân phương trình đầu với 186 rồi lấy phương trình sau trừ đi. Hệ số y bị khử, còn \(23x=9248-8742=506\). Suy ra x = 22 và y = 47 − 22 = 25.</p>
          <p>Lớp có <strong>22 bạn nam, 25 bạn nữ</strong>. Kiểm tra: 22 × 209 = 4.598 và 25 × 186 = 4.650. Tổng đúng 9.248 nghìn đồng.</p>`),
    ]],
    ['2',1,[
      q('2',6,'Biến đổi bất phương trình',
        'Tìm một bội chung dương của 5, 4 và 20 để khử các mẫu. Ghi rõ số nhân với từng tử.',
        r`<p>Nhân hai vế với 20 dương nên giữ nguyên chiều. Vế trái sau khi khử mẫu là:</p>
          \[\begin{aligned}&4(5x+3)+5(7-2x)\\&=20x+12+35-10x\\&=10x+47.\end{aligned}\]
          <p>Do đó \(10x+47\le2x+1\), tức \(8x\le-46\). Chia cho 8 dương được <strong>\(x\le-\frac{23}4\)</strong>.</p>
          <p>Kiểm tra biên: tại \(x=-23/4\), cả hai vế sau khi nhân với 20 đều bằng −10,5. Dấu bằng cho phép nhận giá trị này.</p>`),
    ]],
    ['3',2,[
      q('3a',8,'Tách thừa số chính phương',
        'Cả ba số dưới dấu căn đều là 3 nhân với một số chính phương. Đừng bỏ các hệ số đứng trước căn.',
        r`<p>Vì \(48=16\cdot3\), \(27=9\cdot3\) và \(243=81\cdot3\), các căn lần lượt là \(4\sqrt3\), \(3\sqrt3\), \(9\sqrt3\).</p>
          <p>Hệ số chung của \(\sqrt3\) sau khi thu gọn là \(-4-2\cdot3+4\cdot9=26\). Kết quả: <strong>\(26\sqrt3\)</strong>.</p>`),
      q('3b',9,'Căn lồng nhau và mẫu liên hợp',
        'Tách 14 thành tổng của hai số để khi bình phương một tổng, hạng tử giữa là 6√5. Với mẫu 2 − √5, hãy dự đoán dấu trước khi khử căn.',
        r`<p>Ta có \(14=9+5\) và \(6\sqrt5=2\cdot3\sqrt5\). Vậy \(14+6\sqrt5=(3+\sqrt5)^2\). Lấy căn số học được \(3+\sqrt5\) vì tổng này dương.</p>
          <p>Nhân với liên hợp, chú ý mẫu mới âm:</p>
          \[\begin{aligned}\frac2{2-\sqrt5}&=\frac{2(2+\sqrt5)}{4-5}\\&=-4-2\sqrt5.\end{aligned}\]
          <p>Cộng hai phần: \((3-4)+(1-2)\sqrt5\), được <strong>\(-1-\sqrt5\)</strong>. Kết quả âm phù hợp vì phân số âm có độ lớn vượt căn ban đầu.</p>`),
    ]],
    ['4',.75,[
      q('4',7,'Thay độ cao vào mô hình trong đề',
        'Dấu căn bao trùm cả phân số. Thay d bằng số mét đã cho và không làm tròn trước khi khai căn.',
        r`<p>Theo đúng công thức đề bài, với d = 95 m:</p>
          \[t=\sqrt{\frac{5\cdot95}{9{,}8}}=\sqrt{\frac{475}{9{,}8}}.\]
          <p>Máy tính cho \(t\approx6{,}96199596\) giây. Chữ số hàng phần nghìn là 1 nên làm tròn được <strong>6,96 giây</strong>.</p>
          <p>Kiểm tra nhanh: số dưới căn giữa 48 và 49 nên t phải nhỏ hơn 7 giây. Đây là kết quả của mô hình đã cho, không phải dự báo cho mọi cú nhảy thực tế.</p>`),
    ]],
    ['5',1,[
      q('5',12,'Đo hai nhịp cầu bằng tang',
        'Vẽ trụ CD vuông góc AB, D nằm giữa A và B. Trong mỗi tam giác vuông, cạnh đối đã biết còn cạnh kề cần tìm. Chọn tỉ số lượng giác nào?',
        r`${bridge()}<p>Vẽ lại hai tam giác ACD, BCD như yêu cầu của đề. Cùng cạnh đối CD = 6 m, nhưng hai cạnh kề AD và BD khác nhau:</p>
          \[\begin{aligned}\tan48^\circ&=\frac6{AD},\\\tan32^\circ&=\frac6{BD}.\end{aligned}\]
          <p>Chọn chế độ độ (DEG). Tính được AD ≈ 5,402424 m và BD ≈ 9,602007 m. Cộng bằng các giá trị chưa làm tròn:</p>
          \[AB=\frac6{\tan48^\circ}+\frac6{\tan32^\circ}.\]
          <p>Vậy \(AB\approx15{,}004431\) m. Viết đến hàng phần trăm là <strong>15,00 m</strong>. Cùng chiều cao, góc nhỏ hơn cho nhịp dài hơn, đúng với BD lớn hơn AD.</p>`),
    ]],
    ['6',2.75,[
      q('6a',16,'Đường tâm và dây tiếp điểm',
        'Tìm hai điểm khác nhau cùng cách đều B và C. Đường thẳng đi qua hai điểm ấy có vai trò gì đối với BC?',
        r`${tangents(false)}<p>OB = OC vì cùng là bán kính. AB = AC vì là hai tiếp tuyến xuất phát từ cùng một điểm A. Vậy O và A đều thuộc đường trung trực của BC.</p>
          <p>Do A ở ngoài đường tròn nên A khác O. Đường thẳng qua hai điểm đó chính là đường trung trực của BC. Suy ra <strong>\(OA\perp BC\)</strong> và K là trung điểm BC.</p>`),
      q('6b',14,'Hai trung điểm liên tiếp',
        'Dùng đường kính BE để tìm một đường song song với OA. Trong tam giác EBN, hãy nhìn vị trí O trên EB. Sau đó xét đoạn HC song song với BN.',
        r`${midpoints()}<p><strong>1. Chứng minh A là trung điểm BN.</strong> Vì BE là đường kính, \(\angle BCE=90^\circ\). Thật vậy, nối OC: hai tam giác OBC và OCE cân tại O, nên hai góc ở C cộng lại bằng tổng hai góc còn lại của tam giác BCE.</p>
          <p>CE và OA cùng vuông góc BC nên song song. Vì E, C, N thẳng hàng, \(OA\parallel EN\). Trong tam giác EBN, O là trung điểm EB. Đường qua O song song EN cắt BN ở trung điểm của BN. Giao điểm đó là A, nên <strong>BA = AN</strong> và A nằm giữa B, N.</p>
          <p><strong>2. Chứng minh IH = IC.</strong> BA là tiếp tuyến tại B nên \(BA\perp BE\). Theo cách dựng, \(CH\perp BE\), suy ra \(CH\parallel BN\). C nằm giữa E và N vì C là chân đường cao từ góc vuông B xuống cạnh huyền EN. Do đó H nằm trên EB và I nằm trên EA.</p>
          <p>Áp dụng Thalès trong các tam giác EBA và EBN:</p>
          \[\frac{HI}{BA}=\frac{EH}{EB}=\frac{HC}{BN}.\]
          <p>Vì BN = 2BA nên HI = HC/2. I nằm giữa H và C, do đó <strong>IH = IC</strong>. <a href="#/g/8/lesson/g8-b16">Ôn cách nhận ra trung điểm</a>.</p>`),
      q('6c',15,'Phần ngoài đường tròn giữa hai tiếp tuyến',
        'Nối OB, OC. Phần cần tính cộng với hình quạt nhỏ BOC tạo thành tứ giác nào? Chỉ dùng số liệu OA và R ở ý này.',
        r`${tangents(true)}<ol>
          <li>AB vuông góc OB. Theo Pythagore, \(AB=\sqrt{8^2-4^2}=4\sqrt3\) cm. Tương tự AC = AB.</li>
          <li>Hai tam giác vuông ABO và ACO bằng nhau theo cạnh huyền – cạnh góc vuông. Vì \(\cos\angle BOA=OB/OA=1/2\), góc BOA bằng 60°. Góc AOC cũng bằng 60°. Góc ở tâm chắn cung nhỏ BC là 120°.</li>
          <li>Tứ giác ABOC gồm hai tam giác vuông, có diện tích \(AB\cdot OB=16\sqrt3\) cm². Hình quạt BOC chiếm 120/360 của hình tròn bán kính 4, tức \(16\pi/3\) cm².</li></ol>
          <p>Trừ <em>hình quạt</em> khỏi tứ giác, không chỉ trừ tam giác BOC:</p>
          \[S=16\sqrt3-\frac{16\pi}3.\]
          <p>Dùng phím π, kết quả khoảng 10,957652 cm². Làm tròn đến hàng phần trăm: <strong>10,96 cm²</strong>.</p>`),
    ]],
  ];
  const drills=[
    ['Vẫn hai đơn giá đã giảm, nếu lớp có 47 bạn và tổng là 9.271 nghìn đồng thì có mấy bạn nam?', 'Tổng tăng 23 nghìn, vừa đúng chênh lệch hai đơn giá. Thay một áo nữ bằng áo nam: 23 bạn nam, 24 bạn nữ.'],
    ['Nếu hai dây ngoài cùng đều tạo góc 45° với mặt cầu và CD = 6 m, AB dài bao nhiêu?', 'Hai tam giác vuông cân nên mỗi nhịp dài 6 m. Cả hai nhịp dài 12 m.'],
    ['Ở Bài 6c, giảm đồng thời OA và R còn một nửa. Tính diện tích mới đến hàng phần trăm.', r`Tỉ lệ diện tích là 1/4. Chia kết quả chính xác cho 4: \(4\sqrt3-4\pi/3\approx2{,}74\) cm².`],
  ];
  return {groups,drills};
})();
