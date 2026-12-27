// Nationwide #26 · Kim Đồng, An Đông. One printed page, no answer guide.
const G9_KIM_DONG = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function garden() {
    return diagram(206,'Bỏ dải ngang cao 2 m trên cả chiều dài cũ rồi thêm dải dọc rộng 4 m theo chiều rộng mới. Hình minh họa không theo tỉ lệ.',
      path('M60 35H230V164H60Z')+path('M60 35H230V65H60Z','#9b451c','#ffdb9c')
      +path('M230 65H276V164H230Z','#096f70','#c7ebe6')
      +text(143,24,'x + 8')+text(146,56,'Bỏ đi')+text(253,120,'Thêm')
      +text(40,55,'2')+text(28,119,'x − 2')+text(253,184,'4')+text(144,118,'Giữ lại'));
  }
  function quarter() {
    return diagram(237,'AmB là cung nhỏ có số đo 90°. Vùng tô là phần còn lại của một phần tư hình tròn sau khi bỏ tam giác vuông AOB.',
      `<circle cx="145" cy="120" r="93" fill="none" stroke="#73898e" stroke-width="1.7"/>`
      +path('M145 27A93 93 0 0 1 238 120Z','#9b451c','#ffdb9c')
      +path('M145 27V120H238 M145 109H156V120','#096f70')
      +text(145,18,'A')+text(251,126,'B')+text(134,137,'O')+text(222,50,'m')+text(191,142,'2 cm')+text(172,101,'90°'));
  }
  function geometry(step) {
    const R=89,h=R*Math.sqrt(3)/2;
    const p={A:[30,125],O:[208,125],B:[163.5,125-h],C:[163.5,125+h],I:[119,125],E:[252.5,125-h]};
    // D is the foot of the perpendicular from C to the line AE.
    const dx=p.E[0]-p.A[0],dy=p.E[1]-p.A[1];
    const k=((p.C[0]-p.A[0])*dx+(p.C[1]-p.A[1])*dy)/(dx*dx+dy*dy);
    p.D=[p.A[0]+k*dx,p.A[1]+k*dy];
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const labels={O:[220,138],A:[16,131],B:[159,33],C:[159,222]};
    let drawing=`<circle cx="208" cy="125" r="89" stroke="#6a7d86" stroke-width="1.6" fill="none"/>`;
    if (step===0) {
      labels.I=[119,144];
      drawing+=`<circle class="guide" cx="119" cy="125" r="89"/>`+path(line('ABOCA')+' '+line('OA'));
    } else {
      Object.assign(labels,{D:[112,84],E:[264,37]});
      if (step===1) drawing+=path(line('ACD')+'Z','#096f70','#d6eee7')+path(line('ABD')+'Z','#9b451c','#ffdb9c');
      else drawing+=path(line('EBOE')+'Z','#096f70','#d6eee7')+path(line('OA')+' '+line('OC'));
      drawing+=path(line('ABEC')+' '+line('CA')+' '+line('AE')+' '+line('BDC')+' '+line('BC'));
    }
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>`+text(u,v,name);
    }
    const caption=[
      'Hai tiếp điểm B và C nhìn đoạn AO dưới góc vuông. I là trung điểm AO, tâm đường tròn nét đứt.',
      'D là chân đường cao từ C xuống AE. Dùng tích AD nhân AE để so sánh hai tam giác ADB và ABE.',
      'E đối diện C qua O. Tam giác tô màu OBE cho biết BE. Dùng lại cặp tam giác đồng dạng ở ý b để tính BD.',
    ][step];
    return diagram(246,caption,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',8,'Tách căn và cộng hệ số',
        'Đưa 27 và 75 về tích của 3 với một số chính phương. Nhân cả hệ số bên ngoài mỗi căn.',
        r`<p>\(\sqrt{27}=3\sqrt3\) và \(\sqrt{75}=5\sqrt3\). Thay lại, ta được:</p>
          \[\begin{aligned}&\sqrt3+9\sqrt3-10\sqrt3\\&=(1+9-10)\sqrt3=\boxed{0}.\end{aligned}\]
          <p>Đừng quên hệ số 1 của căn đầu tiên. Hai hạng tử dương cộng lại đúng bằng độ lớn của hạng tử âm.</p>`),
      q('1b',9,'Dấu của hai hiệu dưới căn',
        'Tách 23 thành 20 + 3. So sánh 2√5 với √3, rồi kiểm tra dấu trừ đứng trước cả căn thứ hai.',
        r`<p>Vì \(\sqrt5&gt;\sqrt3\), căn đầu bằng \(\sqrt5-\sqrt3\). Với căn sau:</p>
          \[\begin{aligned}23-4\sqrt{15}&=20+3-4\sqrt{15}\\&=(2\sqrt5-\sqrt3)^2.\end{aligned}\]
          <p>Hiệu trong ngoặc dương, nên căn sau bằng \(2\sqrt5-\sqrt3\). Trừ cả ngoặc:</p>
          \[\begin{aligned}&\sqrt5-\sqrt3-(2\sqrt5-\sqrt3)\\&=\boxed{-\sqrt5}.\end{aligned}\]`),
    ]],
    ['2',3,[
      q('2a',6,'Bất phương trình bậc nhất',
        'Cộng 4 vào hai vế. Số dùng để chia ở bước tiếp theo là số dương hay âm?',
        r`<p>\(6x-4&gt;8\) tương đương \(6x&gt;12\). Chia cho 6 dương được <strong>x &gt; 2</strong>. Tại x = 2, vế trái bằng 8 nên không được nhận.</p>`),
      q('2b',4,'Thay đổi hai kích thước khu vườn',
        'Gọi chiều rộng cũ là x. Viết diện tích mới trừ diện tích cũ; cùng một hạng tử x² xuất hiện ở cả hai diện tích.',
        r`${garden()}<p>Đặt chiều rộng ban đầu là x mét, x &gt; 2. Chiều dài cũ là x + 8, hai cạnh mới là x − 2 và x + 12. Phần tăng tính theo m²:</p>
          \[\begin{aligned}&(x-2)(x+12)-x(x+8)\\&=x^2+10x-24-(x^2+8x)\\&=2x-24.\end{aligned}\]
          <p>Giải 2x − 24 = 6 được x = 15. Chiều dài cũ là 23 m. Chu vi lúc đầu bằng <strong>2 × (15 + 23) = 76 m</strong>.</p>
          <p>Kiểm tra trực tiếp: diện tích mới 13 × 27 = 351 m², diện tích cũ 15 × 23 = 345 m². Phần tăng là 6 m².</p>`),
      q('2c',6,'Số ngày tiết kiệm ít nhất',
        'Tính số tiền còn thiếu theo nghìn đồng. Số ngày phải nguyên, nên kiểm tra ngày ngay trước khi đủ tiền.',
        r`<p>Gọi n là số ngày, n nguyên không âm. Tiền hiện có và tiền dành thêm phải đạt ít nhất 4.280 nghìn đồng:</p>
          \[\begin{aligned}2800+30n&\ge4280,\\30n&\ge1480,\\n&\ge49\tfrac13.\end{aligned}\]
          <p>Vậy cần ít nhất <strong>50 ngày</strong>. Sau 49 ngày có 4.270.000 đồng, thiếu 10.000 đồng. Sau 50 ngày có 4.300.000 đồng, đủ mua xe.</p>`),
    ]],
    ['3',1,[
      q('3',2,'Tách phí cố định và cước mỗi phút',
        'Thay từng cặp số phút và tổng tiền vào y = ax + b. Trừ hai hóa đơn cho nhau thì phần nào biến mất?',
        r`<p>Với x tính bằng phút và y tính bằng nghìn đồng, hai hóa đơn cho:</p>
          \[\begin{cases}100a+b=40,\\40a+b=28.\end{cases}\]
          <p>Trừ dòng sau khỏi dòng đầu: 60a = 12 nên <strong>a = 0,2</strong>. Thay vào dòng sau: b = 28 − 40 × 0,2 = 20, tức <strong>b = 20</strong>.</p>
          <p>Hàm số là \(y=0{,}2x+20\). Trong mô hình, phí cố định là 20.000 đồng, mỗi phút gọi thêm 200 đồng. Với 100 phút, tiền cước là 40.000 đồng. <a href="#/g/8/lesson/g8-b29">Ôn ý nghĩa của hệ số góc</a>.</p>`),
    ]],
    ['4',1,[
      q('4a',15,'Độ dài cung AmB',
        'Góc ở tâm 90° tương ứng với bao nhiêu phần của cả vòng tròn? Bán kính nằm trên hình.',
        r`<p>Bán kính OB = 2 cm. Chu vi là \(2\pi\cdot2=4\pi\) cm. Cung AmB chiếm 90/360 = 1/4 vòng tròn, nên dài <strong>\(\pi\) cm</strong>, xấp xỉ 3,14 cm.</p>`),
      q('4b',15,'Diện tích viên phân',
        'Phần gạch chéo có một biên thẳng là dây AB. Lấy diện tích quạt AOB trừ diện tích tam giác nào?',
        r`${quarter()}<p>Hình quạt AOB có diện tích \(\pi\cdot2^2/4=\pi\) cm². Tam giác AOB vuông tại O có diện tích \(2\cdot2/2=2\) cm².</p>
          <p>Vậy diện tích viên phân là \((\pi-2)\) cm², làm tròn được <strong>1,14 cm²</strong>. Độ dài cung và diện tích quạt ở đây vô tình có cùng số đo π, nhưng khác đơn vị.</p>`),
    ]],
    ['5',.5,[
      q('5',5,'Giá vốn, giá bán và giá niêm yết',
        'Mức lãi tính theo vốn, còn 3/4 là tỉ số giữa giá bán và giá niêm yết. Tìm vốn trước khi tính giá mới.',
        r`<p>Giá bán hiện tại là 300.000 × 3/4 = 225.000 đồng. Mức lãi 25% so với vốn nghĩa là giá bán bằng 125% vốn, nên giá vốn bằng 225.000 : 1,25 = 180.000 đồng.</p>
          <p>Muốn lãi 40%, cần thu về 180.000 × 1,4 = <strong>252.000 đồng</strong>. Nếu tiếp tục bán bằng 3/4 giá niêm yết như ban đầu, giá cần niêm yết là:</p>
          \[252\,000:\frac34=336\,000\ \text{đồng}.\]
          <p>Kiểm tra: 3/4 của 336.000 là 252.000 đồng, lãi 72.000 đồng đúng bằng 40% vốn.</p>
          <p><strong>Điều kiện cần nêu:</strong> Kết quả <strong>336.000 đồng</strong> dùng cùng chính sách giảm giá. Nếu bán đúng giá niêm yết mới, không giảm nữa, giá đó là 252.000 đồng. Nếu không quy định cách giảm, chỉ giá bán thực tế được xác định duy nhất.</p>`),
    ]],
    ['6',2.5,[
      q('6a',13,'Xác định đường tròn qua hai tiếp điểm',
        'Nối OB và OC. Xét trung điểm cạnh huyền chung của hai tam giác vuông.',
        r`${geometry(0)}<p>AB và AC là tiếp tuyến nên góc ABO và ACO cùng bằng 90°. Gọi I là trung điểm AO. Trong hai tam giác vuông ABO và ACO, các trung tuyến IB, IC đều bằng nửa AO.</p>
          <p>Suy ra \(IA=IB=IO=IC\). Bốn điểm cùng thuộc <strong>đường tròn tâm I, đường kính AO</strong>.</p>
          <p>Hai tam giác ABO và ACO bằng nhau theo cạnh huyền – cạnh góc vuông. Vậy OA là phân giác góc BOC, mỗi nửa bằng 60°. Do \(\cos60^\circ=OB/OA\), có OA = 6 cm. Bán kính đường tròn mới là 3 cm, bằng bán kính cũ nhưng khác tâm.</p>`),
      q('6b',16,'Tích đoạn thẳng và hai góc bằng nhau',
        'CE là đường kính, nên CD có vai trò gì trong tam giác ACE? Dùng AB = AC để biến tích vừa chứng minh thành một tỉ số cho hai tam giác có góc chung ở A.',
        r`${geometry(1)}<p><strong>Tích hai đoạn.</strong> AC vuông góc CE vì là tiếp tuyến tại C. Góc CDE chắn đường kính CE nên bằng 90°. Vậy D là chân đường cao từ C xuống cạnh huyền AE trong tam giác vuông ACE. Hai tam giác ADC và ACE cho:</p>
          \[\frac{AD}{AC}=\cos\angle CAE=\frac{AC}{AE}.\]
          <p>Nhân chéo được <strong>\(AC^2=AD\cdot AE\)</strong>.</p>
          <p><strong>Đổi tích thành đồng dạng.</strong> Hai tiếp tuyến từ A bằng nhau, nên \(AB^2=AD\cdot AE\). Chia cho AB × AE được \(AD/AB=AB/AE\). Vì D nằm giữa A và E, góc DAB bằng góc BAE. Vậy \(\triangle ADB\sim\triangle ABE\) theo cạnh – góc – cạnh.</p>
          <p>Do đó \(\angle ABD=\angle AEB=\angle DEB\). Hai góc ở B và C của tứ giác ABOC vuông, góc O bằng 120°, nên góc BAC bằng 60°. Vì AB = AC nên tam giác ABC đều, góc ACB cũng bằng 60°.</p>
          <p>Vì AC vuông góc CE và góc ACB nhọn, B cùng phía với A đối với đường thẳng CE. D cũng ở phía ấy vì nằm trong đoạn AE. Vậy B và D thuộc cùng một nửa đường tròn có đường kính CE.</p>
          <p>Hai góc nội tiếp DEB và DCB cùng chắn cung DB không chứa C, E. Suy ra <strong>\(\angle ABD=\angle DCB\)</strong>.</p>`),
      q('6c',14,'Tìm dây BD từ tỉ số đồng dạng',
        'Tính BE bằng góc ở tâm BOE, rồi xác định BD ứng với cạnh nào trong hai tam giác ở ý b.',
        r`${geometry(2)}<p>Vì CE là đường kính, góc BOE bằng 180° − 120° = 60°. Tam giác OBE có OB = OE = 3 cm nên đều, suy ra BE = 3 cm.</p>
          <p>Trong tam giác vuông ABO, \(AB^2=6^2-3^2=27\), nên \(AB=AC=3\sqrt3\) cm. Trong tam giác ACE vuông tại C, \(AE^2=27+6^2=63\), nên \(AE=3\sqrt7\) cm.</p>
          <p>Vì hai tam giác ADB và ABE đồng dạng, \(BD/BE=AB/AE\). Do đó:</p>
          \[\begin{aligned}BD&=3\cdot\frac{3\sqrt3}{3\sqrt7}\\&=\boxed{\frac{3\sqrt{21}}7\ \text{cm}}.\end{aligned}\]
          <p>Kiểm tra: AB ngắn hơn AE, nên BD phải ngắn hơn BE. Kết quả xấp xỉ 1,96 cm thỏa điều đó.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu Nga tiết kiệm 40.000 đồng mỗi ngày thay vì 30.000 đồng, cần ít nhất bao nhiêu ngày?', 'Cần thêm 1.480.000 đồng. Chia cho 40.000 được đúng 37 ngày.'],
    ['Với biểu thức cước ở Bài 3, gọi 75 phút thì cần trả bao nhiêu?', '0,2 × 75 + 20 = 35 nghìn đồng, tức 35.000 đồng.'],
    ['Giữ góc ở tâm 90° nhưng tăng bán kính lên 4 cm. Diện tích viên phân bằng bao nhiêu?', r`Diện tích gấp bốn: \(4(\pi-2)\) cm², xấp xỉ 4,57 cm². Chỉ làm tròn ở cuối.`],
  ];
  return {groups,drills};
})();
