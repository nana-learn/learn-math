// Nationwide #46. In 4c, angle AOB=45° makes C, I, K and N coincide.
// Find both intersections from the printed construction, not from IN ⟂ AO.
function g9MarieCuriePoints(deg) {
  const a=deg*Math.PI/180,dx=84*Math.cos(a),dy=84*Math.sin(a);
  const O=[114,114],A=[114+84/Math.cos(a),114],H=[114+dx,114];
  const B=[114+dx,114-dy],C=[114+dx,114+dy],D=[114-dx,114+dy];
  const perpendicular=[114+dy,114+dx];
  const sub=(p,q)=>p.map((v,i)=>v-q[i]);
  const cross=([x,y],[u,v])=>x*v-y*u;
  function meet(p,q,s,t) {
    const u=sub(q,p),v=sub(t,s),k=cross(sub(s,p),v)/cross(u,v);
    return p.map((x,i)=>x+k*u[i]);
  }
  const N=meet(O,perpendicular,A,C),K=meet(O,perpendicular,D,C),I=meet(A,K,O,C);
  return {O,A,H,B,C,D,K,N,I};
}

function g9MarieCurieView(deg) {
  const p=g9MarieCuriePoints(deg);
  const same=Math.hypot(p.I[0]-p.N[0],p.I[1]-p.N[1])<1e-8;
  const labels={O:[100,110],A:[p.A[0]+15,112]};
  const line=names=>'M'+[...names].map(n=>p[n]).join('L');
  let drawing=`<path class="edge" d="${line('OANO')}"/>`;
  if(same) labels.C=[p.C[0]+14,p.C[1]+13];
  else {
    labels.I=[p.I[0]-15,p.I[1]+10];
    labels.N=[p.N[0]+17,p.N[1]+9];
    drawing+=`<path d="${line('OI')} ${line('AI')}" stroke="#096f70" fill="none" stroke-width="2"/>
      <path d="${line('IN')}" stroke="#a63f1c" stroke-width="3"/>`;
  }
  const caption=same?'Tại 45°, I, N và K đều trùng C. Tam giác AON vuông tại N.':
    'Chỉ giữ tam giác AON và các đường cao qua A và O. I là giao hai đường cao này, IN nằm trên đường cao thứ ba.';
  const readout=`Góc AOB = ${deg}°. `+(same?'I = N = K = C. Hai điểm trùng nhau không xác định một đường thẳng.':'I khác N. Đường IN vuông góc AO.');
  return {html:g9PaperFigure(286,caption,p,labels,drawing),readout};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-marie]')) return;
  const lab=slider.closest('.study-lab');
  const {html,readout}=g9MarieCurieView(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_MARIE_CURIE = (()=>{
  const r=String.raw;
  const path=(d,c='#334d5b',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function ladder() {
    const a=65*Math.PI/180,x=218-210*Math.cos(a),y=228-210*Math.sin(a);
    return g9PaperFigure(265,'Xét theo dữ kiện toán học 65° của đề. Đoạn AC là thang, BC là khoảng cách cần tìm từ chân thang tới tường.',
      {A:[218,y],B:[218,228],C:[x,228]},{A:[228,25],B:[231,240],C:[x-15,240]},
      path(`M${x} 228H218V${y} M205 228v-13h13`)+path(`M${x} 228L218 ${y}`,'#096f70',3)
      +text(144,125,'3 m')+text(166,210,'65°')+text(173,250,'?'));
  }
  function tangents(step) {
    const p=g9MarieCuriePoints(60);
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    const labels={A:[298,119],B:[158,29],O:[100,108],C:[158,207]};
    let drawing='<circle class="edge" cx="114" cy="114" r="84"/>';
    if(step==='a') drawing+='<circle class="guide" cx="198" cy="114" r="84"/>';
    if(step!=='c') {
      drawing+=path(line('OBACO')+' '+line('OA'));
      if(step==='b') {
        labels.H=[170,108];
        drawing+=path(line('BC')+' M156 124h10v-10','#096f70');
      }
    } else {
      Object.assign(labels,{D:[56,202],K:[253,202],N:[202,157]});
      drawing+=path(line('BAODK')+' '+line('BC')+' '+line('CA'))
        +path(line('BD')+' '+line('AK'),'#096f70',2.5)+path(line('OK'),'#a63f1c',2.5);
    }
    const caption={a:'Hai tiếp điểm B và C cùng nằm trên đường tròn đường kính AO, vẽ bằng nét đứt.',
      b:'H là chân đường cao từ B trong tam giác OBA vuông tại B. So sánh hai tam giác OHB và OBA.',
      c:'Qua A kẻ đường song song BD đến DC. Chứng minh giao điểm đó chính là K nhờ hai hình bình hành.'};
    return g9PaperFigure(225,caption[step],p,labels,drawing);
  }
  function satellite() {
    const radius=32,d=42186/200,dx=radius**2/d,y=113-Math.sqrt(radius**2-dx**2);
    const p={O:[63,113],S:[63+d,113],T:[63+dx,y]};
    return g9PaperFigure(201,'Mặt cắt qua O, vệ tinh S và điểm nhận xa nhất T. ST tiếp xúc với Trái Đất nên OT vuông góc ST.',p,
      {O:[56,132],S:[290,118],T:[68,y-14]},
      '<circle cx="63" cy="113" r="32" stroke="#096f70" stroke-width="2" fill="#c7ebe6"/>'
      +path(`M${p.O}L${p.T} ${p.S} ${p.O}`)+text(179,139,'42 186 km')+text(175,77,'ST = ?'));
  }
  const lab=g9MarieCurieView(60);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',9,'Bốn căn cùng loại',
        'Viết 20, 45, 80 và 125 dưới dạng 5 nhân với một số chính phương. Đừng bỏ các hệ số −2, −3 ngoài căn.',
        r`<p>Bốn căn lần lượt là \(2\sqrt5,3\sqrt5,4\sqrt5,5\sqrt5\). Hệ số của √5 trong biểu thức là</p>
          \[2-2\cdot3-3\cdot4+5=-11.\]
          <p>Vậy kết quả <strong>\(-11\sqrt5\)</strong>. Từng căn đều không âm nhưng hiệu của chúng có thể âm.</p>`),
      q('1b',7,'Giải phương trình có ba dấu căn',
        'Tách 4x + 4 và 9x + 9 thành tích có nhân tử x + 1. So sánh các hệ số khi đưa về cùng căn.',
        r`<p>Điều kiện x ≥ −1. Đặt \(t=\sqrt{x+1}\), t ≥ 0. Khi đó hai căn còn lại là 2t và 3t. Phương trình trở thành</p>
          \[2t-\tfrac14\cdot2t+\tfrac12\cdot3t=6.\]
          <p>Vế trái bằng 3t nên t = 2. Suy ra x + 1 = 4, tức <strong>x = 3</strong>. Thử lại: 4 − 1 + 3 = 6.</p>`),
      q('1c',6,'Bất phương trình chứa các phân số',
        'Nhân với 6, nhớ giữ ngoặc quanh 2x − 1 và nhân cả số 4 ở vế phải.',
        r`<p>Vì 6 dương nên khi khử mẫu ta giữ chiều:</p>
          \[\begin{aligned}4x-(2x-1)&\ge24+3x,\\2x+1&\ge24+3x,\\-23&\ge x.\end{aligned}\]
          <p>Vậy <strong>x ≤ −23</strong>. Thử ở biên: hai vế đều bằng −15/2. Nếu phân phối sai dấu trừ, hai vế sẽ không khớp.</p>`),
    ]],
    ['2',2,[
      q('2a',7,'Đọc dữ kiện thay vào A',
        'Ảnh in “khi = 25”, thiếu tên biến. A chỉ phụ thuộc vào x. Thử đọc là x = 25 rồi kiểm tra điều kiện.',
        r`<p><strong>Lưu ý bản in:</strong> lời giải hiểu chỗ trống là x vì đây là biến duy nhất. Với x = 25, điều kiện x > 0, x ≠ 9 được thỏa.</p>
          <p>Thay √25 = 5, ta được \(A=(5-1)/5=\) <strong>4/5</strong>.</p>`),
      q('2b',9,'Chú ý mẫu 9 − x',
        'Đặt t = √x. Khi chọn mẫu chung (t − 3)(t + 3), mẫu của phân thức cuối ngược dấu với mẫu chung.',
        r`<p>Với t > 0, t ≠ 3, viết \(9-x=-(t-3)(t+3)\). Tử sau khi quy đồng:</p>
          \[\begin{aligned}&2t(t-3)+t(t+3)-2t^2\\&=t^2-3t=t(t-3).\end{aligned}\]
          <p>Khử t − 3 khác 0, được <strong>\(B=\sqrt x/(\sqrt x+3)\)</strong>, vẫn cần x > 0 và x ≠ 9. Thử x = 1: dạng gốc cho 1/2 − 1/2 + 1/4 = 1/4.</p>`),
      q('2c',6,'Tìm các số nguyên x thỏa P nhỏ hơn 1/3',
        'Nhân hai phân thức đã đơn giản. Xét dấu của mẫu trước khi nhân chéo. Đề yêu cầu x nguyên chứ không bắt √x nguyên.',
        r`<p>Đặt t = √x > 0, t ≠ 3. Ta có</p>
          \[P=\frac{t-1}t\cdot\frac{t}{t+3}=\frac{t-1}{t+3}.\]
          <p>Mẫu t + 3 dương nên \(P\lt1/3\) tương đương \(3(t-1)\lt t+3\), tức \(2t\lt6\). Vậy \(0\lt t\lt3\), suy ra \(0\lt x\lt9\).</p>
          <p>Nhận <strong>x = 1, 2, 3, 4, 5, 6, 7, 8</strong>. Không nhận 0 vì A có mẫu √x; không nhận 9 vì B ban đầu mất nghĩa.</p>`),
    ]],
    ['3',2.5,[
      q('3.1',3,'Sản lượng gạo năm ngoái',
        'Đặt hai ẩn theo sản lượng năm ngoái. Nếu cả hai đơn vị cùng tăng 13%, sản lượng năm nay còn thiếu bao nhiêu so với thực tế?',
        r`<p>Gọi x và y lần lượt là số tấn gạo hai đơn vị làm ra năm ngoái, đều dương. Theo hai tổng sản lượng:</p>
          \[\begin{cases}x+y=740,\\1{,}15x+1{,}13y=845.\end{cases}\]
          <p>Trừ 1,13 lần dòng đầu khỏi dòng sau: 0,02x = 845 − 836,2 = 8,8. Do đó x = 440 và y = 740 − 440 = 300.</p>
          <p>Năm ngoái <strong>đơn vị thứ nhất 440 tấn, đơn vị thứ hai 300 tấn</strong>. Năm nay lần lượt là 506 và 339 tấn, tổng 845 tấn. Đề hỏi năm ngoái nên không lấy hai số sau làm đáp số.</p>`),
      q('3.2',12,'Khoảng cách từ chân thang đến chân tường',
        'Cạnh huyền đã biết. Với góc giữa thang và mặt đất, khoảng cách trên mặt đất là cạnh đối hay cạnh kề?',
        r`${ladder()}<p>Trong tam giác ABC vuông tại B, cos 65° = BC/AC. Vậy \(BC=3\cos65^\circ\approx1{,}26785\) m. Đến hàng phần mười, khoảng cách là <strong>1,3 m</strong>.</p>
          <p>65° là dữ kiện của bài toán hình học, không phải quy tắc an toàn chung cho mọi loại thang.</p>`),
    ]],
    ['4',3,[
      q('4a',29,'Hai tiếp điểm và một đường kính',
        'Nối OB và OC. Tìm hai góc vuông có cùng hai đầu mút A, O.',
        r`${tangents('a')}<p>AB, AC là các tiếp tuyến tại B, C nên góc ABO và góc ACO cùng bằng 90°. Hai tam giác vuông ABO và ACO có cùng cạnh huyền AO.</p>
          <p>Trung điểm AO cách đều A, B, O, C. Do đó bốn điểm cùng thuộc <strong>đường tròn đường kính AO</strong>.</p>`),
      q('4b',16,'Đường trung trực và hình chiếu trên cạnh huyền',
        'O và A đều cách đều B và C. Trong tam giác OBA vuông ở B, cạnh OB có hình chiếu nào trên OA?',
        r`${tangents('b')}<p>OB = OC do cùng bán kính. AB = AC vì là hai đoạn tiếp tuyến xuất phát từ A. Vậy OA là trung trực của BC, suy ra <strong>OA vuông góc BC</strong> tại H.</p>
          <p>Hai tam giác OHB và OBA có góc tại O chung, góc OHB và góc OBA cùng vuông. Do đó chúng đồng dạng:</p>
          \[\frac{OH}{OB}=\frac{OB}{OA}.\]
          <p>Nhân chéo và thay OB = R cho <strong>\(OH\cdot OA=R^2\)</strong>.</p>`),
      q('4c',16,'Tìm trực tâm và kiểm tra trường hợp hai điểm trùng nhau',
        'Trong tam giác AON, OC đã vuông góc AN. Muốn AK là đường cao thứ hai, hãy chứng minh AK song song với BD. Dùng hai hình bình hành liên tiếp.',
        r`<p><strong>1. Dựng lại K.</strong> Vì BD là đường kính, góc BCD vuông. Theo ý b, DC và OA cùng vuông góc BC nên song song.</p>
          ${tangents('c')}<p>Qua A kẻ đường song song với BD, cắt đường DC tại X. Khi đó OAXD là hình bình hành vì OA song song DX và AX song song OD.</p>
          <p>Do đó XA song song và bằng DO. Mà DO và OB cùng hướng, cùng độ dài nên OBAX cũng là hình bình hành. Suy ra OX song song BA. Vì BA vuông góc BD nên OX vuông góc BD. Vậy X chính là K theo cách dựng của đề.</p>
          <p><strong>2. Hai đường cao.</strong> Do AK song song BD và ON vuông góc BD, ta có AK vuông góc ON. Mặt khác OC vuông góc AC, mà A, C, N thẳng hàng, nên OC vuông góc AN.</p>
          <p>Trong tam giác AON, hai đường cao AK và OC gặp nhau tại I. Vậy I là trực tâm. <strong>Khi I khác N, IN vuông góc AO</strong> vì là đường cao thứ ba.</p>
          <div class="study-lab"><label>Đổi góc AOB (độ)<input type="range" min="30" max="60" step="5" value="60" data-g9-marie></label>
            ${lab.html}<output aria-live="polite">${lab.readout}</output></div>
          <p><strong>Trường hợp đề chưa loại.</strong> Thử góc AOB bằng 45°. OA là phân giác góc BOC nên góc BOC vuông. Khi đó đường qua O vuông góc BD chính là OC, cắt cả DC và AC tại C. Vì vậy K = N = C và I cũng trùng C.</p>
          <p>Ngược lại, nếu I trùng N thì N thuộc cả AC và OC nên N = C, dẫn đến OC vuông góc OB. Đúng lúc này tam giác vuông OBA có góc AOB bằng 45°, tức \(OA=R\sqrt2\). Lúc đó vẫn có đường cao qua N nhưng hai điểm trùng nhau không xác định đường IN. Muốn phát biểu về đường IN, cần thêm điều kiện \(OA\ne R\sqrt2\).</p>`),
    ]],
    ['5',.5,[
      q('5.1',5,'Lựa chọn 1 · Tổng ba căn',
        'Dùng a + b + c = 1 để viết c + ab thành (a + c)(b + c). Với u, v không âm, khai triển bình phương của √u − √v.',
        r`<p><strong>Bước 1.</strong> Vì a, b, c dương, mọi mẫu sau đều dương. Dùng tổng bằng 1:</p>
          \[\begin{aligned}c+ab&=c(a+b+c)+ab\\&=(a+c)(b+c).\end{aligned}\]
          <p><strong>Bước 2.</strong> Từ \((\sqrt u-\sqrt v)^2\ge0\) suy ra \(2\sqrt{uv}\le u+v\). Thay \(u=a/(a+c)\) và \(v=b/(b+c)\), ta có</p>
          \[2\sqrt{\frac{ab}{c+ab}}\le\frac a{a+c}+\frac b{b+c}.\]
          <p>Đổi vai a, b, c cho hai căn còn lại. Hai lần căn thứ hai không vượt \(b/(a+b)+c/(a+c)\); hai lần căn thứ ba không vượt \(c/(b+c)+a/(a+b)\).</p>
          <p><strong>Bước 3.</strong> Cộng ba dòng, ghép các phân số có cùng mẫu. Chẳng hạn \(a/(a+c)+c/(a+c)=1\). Có ba cặp như thế, nên hai lần tổng cần xét không vượt 3. Vậy tổng <strong>không vượt 3/2</strong>.</p>
          <p>Dấu bằng ở dòng đầu cần a/(a+c) = b/(b+c), tức c(a − b) = 0 nên a = b. Tương tự b = c. Vậy dấu bằng xảy ra đúng khi <strong>a = b = c = 1/3</strong>.</p>`),
      q('5.2',16,'Lựa chọn 2 · Khoảng cách từ vệ tinh đến chân trời',
        'Tìm khoảng cách từ vệ tinh đến tâm Trái Đất trước. Đường truyền xa nhất mà không xuyên qua Trái Đất có vị trí gì so với đường tròn?',
        r`${satellite()}<p>Gọi S là vệ tinh, O là tâm Trái Đất. Theo đề OS = 35 786 + 6 400 = 42 186 km. Tín hiệu đi thẳng, không xuyên qua phần bên trong Trái Đất.</p>
          <p>Nếu đường truyền cắt đường tròn tại hai điểm, chỉ điểm gần S hơn nhận được tín hiệu trực tiếp. Gọi điểm đó là P, điểm xa hơn là Q. Kẻ OH vuông góc PQ. Do H là trung điểm dây, ta có SH = SP + PH. Theo Pythagore:</p>
          \[\begin{aligned}OS^2-OP^2&=SH^2-PH^2\\&=SP^2+2SP\cdot PH\\&>SP^2.\end{aligned}\]
          <p>Với tiếp tuyến ST, OT vuông góc ST nên \(ST^2=OS^2-OT^2\). Vì OP = OT, khoảng cách ST lớn hơn mọi SP ở trên. Đây là khoảng cách lớn nhất.</p>
          \[ST=\sqrt{42186^2-6400^2}.\]
          <p>Tính được khoảng 41 697,705 km. Làm tròn đến kilômét: <strong>41 698 km</strong>. Đó là độ dài đoạn thẳng tới vệ tinh, không phải độ dài cung trên mặt đất.</p>`),
    ],'Bài 5 · Chỉ chọn một trong hai ý'],
  ];
  const drills=[
    ['Trong bài 2, nếu thay điều kiện P nhỏ hơn 1/3 bằng P ≤ 1/3, có thêm x = 9 không?', 'Không. x = 9 vẫn làm mẫu trong B ban đầu bằng 0.'],
    ['Cùng chiếc thang 3 m, theo mô hình nếu góc với mặt đất là 60° thì chân thang cách tường bao xa?', 'Khoảng cách bằng 3 cos 60° = 1,5 m.'],
    ['Ở lựa chọn 5.1, khi a = b = c = 1/3, mỗi căn bằng bao nhiêu?', 'Tử bằng 1/9, mẫu bằng 1/3 + 1/9 = 4/9, nên mỗi căn bằng √(1/4) = 1/2. Tổng bằng 3/2.'],
  ];
  return {groups,drills};
})();
