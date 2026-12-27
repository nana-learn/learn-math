// Nationwide #30, code 000. The original specifies no point allocations.
function g9Rope(x) {
  const y=150-x, loss=(x-75)**2;
  const readout=`${x} m × ${y} m: ${x*y} m². ${loss ? `Kém hình vuông ${loss} m².` : 'Lớn nhất khi hai cạnh bằng nhau.'}`;
  const svg=`<svg viewBox="0 0 320 300" role="img" aria-label="${readout}" text-anchor="middle">
    <rect data-land x="${160-.8*x}" y="${150-.8*y}" width="${1.6*x}" height="${1.6*y}" fill="#c7ebe6" stroke="#096f70" stroke-width="2"/>
    <rect x="100" y="90" width="120" height="120" stroke="#9b451c" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
    <text x="160" y="${141-.8*y}">${x} m</text><text x="160" y="294">Cạnh kia: ${y} m</text>
  </svg>`;
  return {svg,readout};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if (!slider.matches?.('input[data-g9-rope]')) return;
  const lab=slider.closest('.study-lab');
  const {svg,readout}=g9Rope(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});

const G9_DONG_GIANG = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
  const circle=(cx,cy,r)=>`<circle class="edge" cx="${cx}" cy="${cy}" r="${r}"/>`;
  function triangle() {
    const x=106+162/Math.sqrt(3);
    return g9PaperFigure(231,'Góc 60° ở C: cạnh đối là AB, cạnh kề là AC. Dùng cùng một đơn vị cho hai cạnh.',
      {A:[106,194],B:[106,32],C:[x,194]},{A:[92,208],B:[98,23],C:[x+14,208]},
      path(`M106 194V32L${x} 194Z M106 182h12v12`)+path(`M106 194H${x}`,'#096f70')
      +text(72,113,'30 cm')+text(155,215,'?')+text(x-42,176,'60°'));
  }
  function chord(pair) {
    const x=pair?96:128, h=x+64;
    const p={O:[x,107],A:[h,59],B:[h,155],H:[h,107]};
    const labels={O:[x-11,123],A:[h,46],B:[h,177],H:[h-(pair?30:12),126]};
    let drawing=circle(x,107,80)+path(`M${x} 107L${h} 59V155Z M${h-10} 107v-10h10`)
      +path(`M${x} 107H${pair?224:h}`,'#096f70')+text(x+24,76,'5');
    if (pair) {
      p['O′']=[224,107]; labels['O′']=[239,123];
      drawing+=circle(224,107,80)+path('M160 59L224 107L160 155')+text(200,76,'5');
    }
    return g9PaperFigure(214,pair?'Hai đường tròn bằng nhau. H là trung điểm của cả AB lẫn OO′.':'Hạ OH vuông góc AB. Dây dài 6 cm nhưng cạnh AH của tam giác vuông chỉ dài 3 cm.',p,labels,drawing);
  }
  function tangents() {
    return g9PaperFigure(276,'Miền tô màu nằm trong hình vuông OAMB nhưng ở ngoài hình tròn. Biên cong của nó là cung nhỏ AB.',
      {O:[151,142],A:[151,40],M:[253,40],B:[253,142]},{O:[137,158],A:[151,27],M:[266,34],B:[270,151]},
      path('M151 40H253V142A102 102 0 0 0 151 40Z','#096f70','#c7ebe6')
      +circle(151,142,102)+path('M151 40V142H253 M151 52h12v-12 M241 142v-12h12 M241 40v12h12')
      +text(122,99,'5 cm')+text(199,164,'5 cm'));
  }
  function brace() {
    const a=40*Math.PI/180, x=92+190*Math.sin(a), y=201-190*Math.cos(a);
    return g9PaperFigure(239,'Nhìn ngang: H là hình chiếu của B lên tường. Cạnh đối diện góc 40° là HB, không phải đoạn AH trên tường.',
      {A:[92,201],B:[x,y],H:[92,y]},{A:[77,213],B:[x+15,y+4],H:[76,y-3]},
      path(`M92 25V220 M92 ${y}H${x}L92 201 M92 ${y+12}h12v-12`)
      +path(`M92 ${y}H${x}`,'#096f70')+text(154,43,'?')+text(118,147,'40°')+text(188,151,'2,5 m'));
  }
  function apex() {
    const a=40*Math.PI/180, dx=70*Math.cos(a), y=222-70*Math.sin(a);
    const p={A:[160,222-70/Math.tan(a/2)],B:[90,222],C:[230,222],O:[160,222],I:[160-dx,y],K:[160+dx,y]};
    return g9PaperFigure(310,'Nối O với I và K. Hai tam giác OBI và OCK cân vì mỗi tam giác có hai cạnh là bán kính.',p,
      {A:[160,20],B:[75,233],C:[245,233],O:[160,243],I:[92,y-5],K:[228,y-5]},
      circle(160,222,70)+path(`M${p.B}L${p.A} ${p.C}Z`)+path(`M${p.I}L${p.O} ${p.K}`,'#096f70')+text(160,101,'40°'));
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const tf=(id,lesson,topic,hint,truth,reason)=>q(`II.${id}`,lesson,topic,hint,`<p><strong>${truth?'Đúng':'Sai'}.</strong> ${reason}</p>`);
  const rope=g9Rope(50);
  const groups=[
    ['I',null,[
      mc(1,4,'Điều kiện của phương trình chứa mẫu',
        'Đừng vội nhân hai vế. Giá trị nào làm mẫu số ở cả hai vế bằng 0?',
        'B','Phải có x − 2 ≠ 0, tức x ≠ 2. Giá trị 3 chỉ làm tử ở vế phải bằng 0, không làm mất nghĩa phân thức.'),
      mc(2,4,'Hai thừa số trong phương trình tích',
        'Cho từng thừa số bằng 0. Không chia cho thừa số chứa x vì có thể làm mất nghiệm.',
        'C','Từ 4 − 2x = 0 được x = 2; từ x + 1 = 0 được x = −1. Thay từng số vào tích đều được 0. B và D liệt kê cùng một cặp số sai theo hai thứ tự.'),
      mc(3,1,'Nhận diện bậc của phương trình',
        'Tìm phương án không có tích hai ẩn hoặc lũy thừa bậc cao của ẩn.',
        'D','2x − 3y = 4 có dạng ax + by = c với a = 2 và b = −3. Ba phương án kia lần lượt chứa y², x³ và xy.'),
      mc(4,1,'Viết đầy đủ nghiệm tổng quát',
        'Hệ số của y bằng 0. Khi đổi y, vế trái có thay đổi không?',
        'B','Từ 4x + 0y = 4 suy ra x = 1, còn y tùy ý. Mọi nghiệm có dạng (1; t) với t là số thực. B nêu rõ cả hai tọa độ.'),
      mc(5,1,'Thử các cặp số vào 4x + 3y',
        'Thế số đứng trước dấu chấm phẩy vào x, số đứng sau vào y. Nhớ giữ dấu âm.',
        'A','Với (−1; 2), vế trái là 4 × (−1) + 3 × 2 = 2. Với B, C, D, ta lần lượt được 14, 3 và 6, đều khác 2.'),
      mc(6,2,'Khử ẩn có cùng hệ số',
        'Hai phương trình cùng có 2x. Lấy dòng dưới trừ dòng trên.',
        'D','Hiệu hai dòng cho 2y = 2, nên y = 1. Dòng đầu cho 2x = 3 − 1 = 2, tức x = 1. Thử dòng sau: 2 + 3 = 5.'),
      mc(7,3,'Đếm nguyên tử để tìm hệ số',
        'Mỗi phân tử sản phẩm có 2 nguyên tử Al và 3 nguyên tử O. Đếm Al trước vì đã biết hệ số ở vế trái.',
        'B','Bảo toàn Al cho 2y = 4 nên y = 2. Vế phải có 3y = 6 nguyên tử O. Vế trái cần 2x = 6 nên x = 3. Đọc theo thứ tự (x; y) được (3; 2).'),
      mc(8,5,'Diễn đạt “ít nhất”',
        'Theo phát biểu trong đề, người vừa tròn 18 tuổi có đạt điều kiện về tuổi không?',
        'B','Tuổi x có thể bằng 18 hoặc lớn hơn 18. Vậy x ≥ 18, không phải x > 18.'),
      mc(9,6,'Dạng bất phương trình bậc nhất một ẩn',
        'Kiểm tra dấu so sánh, số ẩn và hệ số của ẩn.',
        'B','Dạng ax + b ≥ 0 với a ≠ 0 là một trong bốn dạng bất phương trình bậc nhất một ẩn. A là phương trình; C và D viết cả x lẫn y.'),
      mc(10,5,'Giữ thứ tự khi biến đổi hai vế',
        'Tìm phép biến đổi làm giống nhau ở hai vế. Thử a và b rất gần nhau để kiểm tra các đáp án khác.',
        'C','Nhân a > b với 5 dương, rồi cộng 3 vào hai vế: 5a + 3 > 5b + 3. Chẳng hạn a = 1,1 và b = 1 làm cả A, B và D đều sai.'),
      mc(11,6,'Tập nghiệm và điểm biên',
        'Cộng 3x rồi cộng 1 vào cả hai vế để hệ số của x dương.',
        'C','Từ 9 − 3x ≥ 2x − 1 được 10 ≥ 5x, tức x ≤ 2. Khi x = 2 hai vế cùng bằng 3. Giá trị x = 0 cũng thỏa, nên không chỉ có một nghiệm.'),
      mc(12,5,'Khi nào một tam thức có thể âm?',
        'Xem các lựa chọn ở đầu trang 2. Hoàn thành bình phương rồi xét phần còn lại.',
        'B',r`Ta có \(a^2+a+\tfrac15=(a+\tfrac12)^2-\tfrac1{20}\). Chọn a = −1/2 được −1/20. A và D là bình phương của a − 1 và a + 1. C bằng \((a-\tfrac12)^2+\tfrac34\), luôn dương.`),
      mc(13,7,'Căn bậc hai số học',
        'Trong hai số có bình phương bằng 9, số nào không âm?',
        'A','Cả 3 và −3 đều có bình phương là 9, nhưng chỉ 3 không âm nên √9 = 3.'),
      mc(14,7,'Điều kiện của căn bậc hai',
        'Cho 9 − 3x không âm. Có thể chuyển 3x sang phải để tránh chia cho số âm.',
        'A','9 − 3x ≥ 0 tương đương 9 ≥ 3x nên x ≤ 3. Lấy cả x = 3 vì căn của 0 có nghĩa.'),
      mc(15,7,'Căn của một bình phương',
        'Tính số trong ngoặc trước. Khi khai căn một bình phương, kết quả phải có dấu gì?',
        'C',r`Trong ngoặc là −5. Dùng \(\sqrt{u^2}=|u|\), ta có \(5+\sqrt{(-5)^2}=5+5=10\).`),
      mc(16,9,'Nhận ra hai bình phương dưới dấu căn',
        'Tách 6 thành 4 + 2 và 19 thành 18 + 1. Xét dấu của từng hiệu trước khi bỏ căn.',
        'D',r`Hai biểu thức dưới căn lần lượt là \((2-\sqrt2)^2\) và \((3\sqrt2-1)^2\). Cả hai hiệu trong ngoặc đều dương. Cộng lại được \(2-\sqrt2+3\sqrt2-1=1+2\sqrt2\).`),
      mc(17,11,'Đọc cạnh đối theo góc B',
        'Góc vuông ở A. Xác định cạnh huyền trước khi xét góc B.',
        'B','Cạnh đối góc B là AC = b, cạnh huyền là BC = a. Vì sin bằng đối chia huyền nên sin B = b/a.'),
      mc(18,11,'Hai góc phụ nhau',
        'Trong tam giác vuông, cạnh đối của góc nhọn này là cạnh gì của góc nhọn kia?',
        'C','Hai góc α và 90° − α đổi vai trò cạnh đối và cạnh kề, giữ nguyên cạnh huyền. Do đó sin α = cos(90° − α). Chỉ thử 45° sẽ không loại được hết các phương án sai.'),
      mc(19,11,'Đọc tang từ hình tam giác',
        'Góc α ở C. Chỉ cần xét hai cạnh góc vuông, không cần tính BC.',
        'A','AB = 5 cm là cạnh đối, AC = 6 cm là cạnh kề. Vậy tan α = AB/AC = 5/6. Tỉ số không mang đơn vị.'),
      q('I.20',12,'Tìm cạnh kề và đối chiếu đơn vị',
        'Dùng tang góc C để liên hệ AB với AC. Đổi tất cả phương án về xăng-ti-mét rồi mới chọn.',
        r`${triangle()}<p><strong>A và B.</strong> Vì \(\tan 60^\circ=AB/AC\) nên</p>
          \[AC=\frac{30}{\sqrt3}=10\sqrt3\ \text{cm}.\]
          <p>Đó là A. Một đề-xi-mét bằng 10 cm, do đó \(\sqrt3\ \text{dm}=10\sqrt3\ \text{cm}\) cũng là độ dài ấy. <strong>Đề in có hai phương án đúng</strong> dù lời dẫn chỉ yêu cầu một.</p>`),
      mc(21,11,'Tính sin và cos từ hai cạnh góc vuông',
        'C là đỉnh góc vuông. Tìm AB bằng Pythagore rồi xét cạnh đối và cạnh kề của B.',
        'A',r`\(AB=\sqrt{1{,}2^2+0{,}9^2}=1{,}5\) cm. Suy ra sin B = 0,9/1,5 = 0,6 và cos B = 1,2/1,5 = 0,8. Kiểm tra: 0,6² + 0,8² = 1.`),
      mc(22,13,'Trục đối xứng của đường tròn',
        'Đọc tiếp C và D ở đầu trang 3. Thử gấp đường tròn theo những đường kính khác nhau.',
        'D','Đối xứng qua bất kì đường thẳng nào đi qua tâm đều giữ nguyên tâm và khoảng cách tới tâm. Mọi đường kính đều xác định một trục đối xứng nên có vô số trục.'),
      mc(23,17,'So sánh khoảng cách hai tâm với hai bán kính',
        'Tính cả tổng và hiệu hai bán kính. Khoảng cách 2 cm bằng đại lượng nào?',
        'A','OO′ = 2 cm đúng bằng 7 − 5 = 2 cm. Đường tròn nhỏ nằm trong đường tròn lớn và có đúng một điểm chung với nó: tiếp xúc trong.'),
      mc(24,15,'Diện tích hình quạt 36°',
        'Góc này chiếm mấy phần một vòng? Nhân tỉ phần đó với diện tích cả hình tròn.',
        'D',r`Vì 36/360 = 1/10 nên diện tích bằng \(\tfrac1{10}\pi\cdot5^2=\tfrac52\pi\) cm². Không bỏ thừa số π.`),
      q('I.25',14,'Khoảng cách từ tâm đến dây',
        'Hạ đường vuông góc từ tâm xuống dây. Trong tam giác vuông, ta dùng cả dây hay một nửa dây?',
        r`${chord(false)}<p><strong>A.</strong> Tam giác OAB cân ở O nên đường cao OH đồng thời là trung tuyến. AH = 6/2 = 3 cm. Vì OA = 5 cm nên \(OH=\sqrt{5^2-3^2}=4\) cm.</p>`),
      q('I.26',17,'Tìm độ dài dây chung',
        'So với câu trước, lần này đã biết khoảng cách giữa hai tâm. Dùng cả hai cặp bán kính bằng nhau để tìm trung điểm.',
        r`${chord(true)}<p><strong>C.</strong> O và O′ cùng cách đều A, B nên OO′ là trung trực của AB. Ngược lại, vì hai bán kính cùng bằng 5, cả A lẫn B đều cách đều O và O′. Do đó AB cũng là trung trực của OO′.</p>
          <p>Gọi H là giao điểm. Khi ấy OH = 8/2 = 4 và \(AH=\sqrt{5^2-4^2}=3\). Cả dây AB dài 2 × 3 = 6.</p>`),
    ],'Phần I · Chọn đáp án'],
    ['II.1',null,[
      tf('1a',7,'Miền xác định của riêng P',
        'Đọc đúng tên biểu thức được hỏi. Thử x = 0 vào từng mẫu của P trước khi xét Q.',
        false,'P cần x ≥ 0 và √x ≠ 3, tức x ≠ 9. Khi x = 0, P = 1/3 − 1/3 = 0 vẫn có nghĩa. Chỉ khi tính thêm Q hoặc M mới phải loại 0 vì Q có mẫu √x.'),
      tf('1b',7,'Tính Q tại x = 36',
        'Tính √36 một lần rồi thay cùng một giá trị vào tử và mẫu.',
        true,'√36 = 6. Ta được Q = (3 + 6)/6 = 9/6 = 3/2, đúng như phát biểu.'),
      q('II.1c',9,'Rút gọn tích P và Q',
        'Đặt t = √x. Viết hiệu hai phân thức trong P về mẫu (3 − t)(3 + t). Chú ý dấu trừ trước ngoặc.',
        r`<p><strong>Sai.</strong> Với t > 0, t ≠ 3, tử của P sau khi quy đồng là (3 + t) − (3 − t) = 2t. Bởi vậy</p>
          \[\begin{aligned}M&=\frac{2t}{(3-t)(3+t)}\cdot\frac{3+t}{t}\\&=\frac2{3-t}.\end{aligned}\]
          <p>Thừa số 3 + t đã bị khử, mẫu còn lại là <strong>3 − √x</strong>. Ví dụ x = 1 cho M = 1 chứ không phải 1/2.</p>`),
      tf('1d',6,'Đếm số nguyên thỏa bất phương trình',
        'Xét dấu mẫu của M trước khi nhân chéo. Tách hai trường hợp 0 &lt; x &lt; 9 và x > 9.',
        true,r`Ta có \(M=2/(3-\sqrt x)\), với x > 0, x ≠ 9. Nếu x > 9 thì M âm nên loại. Khi \(0\lt x\lt9\) thì \(0\lt3-\sqrt x\lt3\), vì vậy M > 2/3 > 1/2. Các số nguyên từ 1 đến 8 đều thỏa, vừa đủ 8 giá trị.`),
    ],'Phần II · Câu 1 · Đúng hay sai về biểu thức chứa căn?'],
    ['II.2',null,[
      tf('2a',16,'Góc tại tiếp điểm',
        'Phân biệt hai góc ở A, B với góc giữa hai tiếp tuyến tại M.',
        true,'Bán kính đi qua tiếp điểm vuông góc với tiếp tuyến. Do đó OA vuông góc MA và OB vuông góc MB, kể cả khi chưa biết góc tại M.'),
      tf('2b',16,'Đường trung trực của dây AB',
        'Tìm hai điểm phân biệt cùng cách đều A và B. Với M, dùng tính chất hai tiếp tuyến xuất phát từ một điểm.',
        true,'OA = OB vì là bán kính. MA = MB vì là hai đoạn tiếp tuyến từ M. Cả O và M thuộc trung trực của AB nên đường thẳng MO chính là đường trung trực ấy.'),
      tf('2c',16,'Độ dài từ tâm đến giao điểm hai tiếp tuyến',
        'Đếm các góc vuông trong tứ giác OAMB. So sánh hai cạnh kề cùng là bán kính.',
        true,r`Các góc tại A, B vuông do tiếp xúc; góc M vuông theo giả thiết. OAMB là hình chữ nhật có OA = OB = 5 cm nên là hình vuông. Đường chéo \(MO=\sqrt{5^2+5^2}=5\sqrt2\) cm.`),
      q('II.2d',15,'Phần diện tích giữa hai tiếp tuyến và cung nhỏ',
        'Tô phần cần tính trong hình vuông OAMB. Phần bị bỏ đi chiếm bao nhiêu phần hình tròn?',
        r`${tangents()}<p><strong>Đúng.</strong> OAMB có ba góc vuông và OA = OB, nên là hình vuông cạnh 5 cm. Góc AOB bằng 90°. Phần nằm trong hình tròn là hình quạt chiếm 1/4 hình tròn.</p>
          \[S=5^2-\frac{\pi\cdot5^2}4=25-\frac{25\pi}4.\]
          <p>Kết quả khoảng 5,37 cm², nhỏ hơn một phần tư diện tích hình vuông, phù hợp với miền tô.</p>`),
    ],'Phần II · Câu 2 · Đúng hay sai về hai tiếp tuyến?'],
    ['III',null,[
      q('III.1',2,'Tổng hai tọa độ của nghiệm',
        'Từ phương trình (2), biểu diễn x theo y. Đề yêu cầu tổng, không phải chỉ một trong hai ẩn.',
        r`<p>Thay x = 5 + 3y vào dòng đầu được 4(5 + 3y) + 5y = 3. Vậy 17y = −17 nên y = −1 và x = 2.</p>
          <p>Thử lại: 8 − 5 = 3 và 2 + 3 = 5. Kết quả phải ghi là <strong>x + y = 1</strong>.</p>`),
      q('III.2',7,'Dấu của thương chứa căn',
        'Nhận ra bình phương ở tử. Với x nhỏ hơn 3, x − 3 cùng hay trái dấu với giá trị tuyệt đối của nó?',
        r`<p>Tử bằng \(\sqrt{(x-3)^2}=|x-3|\). Vì \(x\lt3\), tử là 3 − x, đối của mẫu x − 3 khác 0. Thương bằng <strong>−1</strong>. Thử x = 2 cho 1 chia −1.</p>`),
      q('III.3',9,'Tính căn nhờ bình phương một hiệu',
        'Nhóm căn lớn thành bình phương của một hiệu. Tính riêng tích a√10 thay vì tính a².',
        r`<p>Biểu thức trong căn là \((a\sqrt{10}-2)^2\), nên \(A=|a\sqrt{10}-2|\).</p>
          \[\begin{aligned}a\sqrt{10}&=\sqrt{10\cdot\tfrac25}+\sqrt{10\cdot\tfrac52}\\&=2+5=7.\end{aligned}\]
          <p>Vậy A = |7 − 2| = <strong>5</strong>.</p>`),
      q('III.4',12,'Khoảng cách từ đầu thanh chống đến tường',
        'Hạ từ B một đoạn vuông góc với tường. Đối với góc giữa thanh và tường, đoạn này là cạnh đối hay cạnh kề?',
        r`${brace()}<p>Trong tam giác AHB vuông tại H, thanh AB dài 2,5 m là cạnh huyền. Vì sin 40° = HB/AB nên</p>
          \[HB=2{,}5\sin40^\circ\approx1{,}607\ \text{m}.\]
          <p>Đến hàng phần mười, khoảng cách là <strong>1,6 m</strong>. Dùng cos 40° sẽ tính ra AH, tức độ cao dọc tường.</p>`),
      q('III.5',14,'Tìm góc ở tâm giữa hai giao điểm',
        'Tính hai góc đáy của ABC. Nối OI và OK rồi tìm hai góc kề với góc IOK trên góc bẹt BOC.',
        r`${apex()}<p>Tam giác ABC cân tại A nên hai góc đáy đều bằng (180° − 40°)/2 = 70°.</p>
          <p>Vì OB = OI nên hai góc ở B và I của tam giác OBI cùng bằng 70°. Góc BOI còn lại bằng 40°. Tương tự, OC = OK cho góc KOC bằng 40°.</p>
          <p>Ba góc ghép thành góc bẹt BOC. Do đó góc IOK bằng 180° − 40° − 40° = <strong>100°</strong>.</p>`),
      q('III.6',5,'Hình chữ nhật có chu vi không đổi',
        'Chia đôi độ dài sợi dây. Nếu một cạnh là x thì cạnh kia bằng bao nhiêu? Viết tích hai cạnh thành một hằng số trừ một bình phương.',
        r`<p>Hai cạnh kề có tổng 300/2 = 150 m. Gọi một cạnh là x mét, với \(0\lt x\lt150\). Diện tích tính theo mét vuông là</p>
          \[\begin{aligned}S&=x(150-x)\\&=75^2-(x-75)^2.\end{aligned}\]
          <p>Bình phương luôn không âm nên S không vượt 75². Khi x = 75 thì phần bị trừ bằng 0. Hình vuông cạnh 75 m dùng đúng 4 × 75 = 300 m dây và đạt <strong>5625 m²</strong>.</p>
          <div class="study-lab"><label>Thay đổi một cạnh (m)<input type="range" min="1" max="149" value="50" data-g9-rope></label>
            <div class="exam-diagram">${rope.svg}</div><output aria-live="polite">${rope.readout}</output></div>
          <p>Nét đứt là hình vuông cạnh 75 m. Thử 65 m và 85 m: hai cạnh đổi chỗ, diện tích cùng giảm 10² = 100 m². Thanh trượt chỉ thử các số nguyên; lập luận bình phương đúng cho mọi độ dài hợp lệ.</p>`),
    ],'Phần III · Trả lời ngắn'],
  ];
  const drills=[
    ['Hai đường tròn cùng bán kính 13 cm có hai tâm cách nhau 10 cm. Dây chung dài bao nhiêu?', 'Từ tâm đến dây là 5 cm. Nửa dây dài √(169 − 25) = 12 cm, nên cả dây dài 24 cm.'],
    ['Giữ P và Q như phần II. Khi x = 16, M dương hay âm?', '√16 = 4 nên M = 2/(3 − 4) = −2. Mẫu âm, không thể nhân hai vế bất phương trình với mẫu mà giữ chiều.'],
    ['Dây dài 200 m. Nếu một cạnh dài 47 m thì diện tích kém mức lớn nhất bao nhiêu?', 'Hình vuông tối ưu có cạnh 50 m. Phần giảm là (47 − 50)² = 9 m². Kiểm lại: 50² − 47 × 53 = 9.'],
  ];
  return {groups,drills};
})();
