// Nationwide #34. Page 2 prints 2/3 of a tank, not the plain “2” in the web excerpt.
function g9Football(wins) {
  const draws=41-3*wins,losses=20-wins-draws;
  if(draws<0) return `${wins} trận thắng đã cho ${3*wins} điểm, vượt 41 điểm.`;
  if(losses<0) return `${wins} thắng cần thêm ${draws} hòa: tổng ${wins+draws} trận, vượt 20 trận.`;
  const parity=wins%2?'Số trận thắng lẻ nên loại.':'Số trận thắng chẵn, thỏa cả ba điều kiện.';
  return `${wins} thắng, ${draws} hòa, ${losses} thua: 20 trận, 41 điểm. ${parity}`;
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-football]')) return;
  slider.closest('.study-lab').querySelector('output').textContent=g9Football(slider.valueAsNumber);
});

const G9_VINH_YEN = (()=>{
  const r=String.raw;
  const path=(d,c='#334d5b',w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function majorArc() {
    const p={A:[150+52*Math.sqrt(3),76],B:[254,128],O:[150,128]};
    return g9PaperFigure(254,'Cung lớn AnB tô đậm là phần còn lại sau khi bỏ cung nhỏ AmB. Hình dựng theo số đo 30° ghi trong đề.',
      p,{A:[248,61],B:[271,133],O:[138,145]},
      '<circle class="edge" cx="150" cy="128" r="104"/>'
      +path(`M${p.A}L${p.O} ${p.B}`)+path(`M${p.B}A104 104 0 1 1 ${p.A}`,'#096f70',5)
      +text(218,117,'30°')+text(272,100,'m')+text(26,158,'n'));
  }
  function mountain() {
    const slope=degrees=>Math.tan(degrees*Math.PI/180);
    const height=250*slope(32),bx=278-height/slope(40);
    const p={A:[28,202],B:[bx,202],C:[278,202],D:[278,202-height]};
    return g9PaperFigure(251,'A ở xa, B ở gần chân núi C hơn. Chiều cao CD là cạnh đối chung của hai góc nâng.',p,
      {A:[17,219],B:[bx,221],C:[290,220],D:[286,32]},
      path(`M${p.A}L${p.D} ${p.C}Z M266 202v-12h12`)+path(`M${p.B}L${p.D}`,'#096f70')
      +text(67,192,'32°')+text(bx+40,189,'40°')+text(62,240,'1 000 m')+text(294,131,'h'));
  }
  function sector() {
    const end=[204,128-48*Math.sqrt(3)];
    return g9PaperFigure(245,'Hai bán kính dài 10 cm tạo góc 60°. Phần tô chiếm đúng một phần sáu hình tròn.',{}, {},
      '<circle class="edge" cx="156" cy="128" r="96"/>'
      +path(`M156 128L${end}A96 96 0 0 1 252 128Z`,'#096f70',2,'#c7ebe6')
      +text(213,107,'60°')+text(206,151,'10 cm'));
  }
  function taps() {
    const cells=Array.from({length:15},(_,i)=>`<rect x="${25+18*i}" y="45" width="18" height="42" stroke="#334d5b" fill="${i<6?'#a1e2d9':i<10?'#ffd4a5':'#fff'}"/>`).join('');
    return g9PaperFigure(132,'Một bể chia thành 15 phần bằng nhau. Vòi thứ nhất góp 6 phần, vòi thứ hai góp 4 phần, còn 5 phần trống.',{}, {},
      cells+text(79,32,'3 giờ')+text(169,32,'4 giờ')+text(79,111,'6/15')+text(169,111,'4/15')+text(250,111,'5/15'));
  }
  function tangent(step) {
    const {O,M:A,A:B,B:C,H,C:D,D:E,I:K,P:F}=g9TwiceRadiusTangents();
    const p={O,A,B,C,H,D,E,K,F};
    const labels={O:[100,108],A:[298,119],B:[158,29],H:[169,105]};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    let drawing='<circle class="edge" cx="114" cy="113" r="84"/>'
      +path(line('OA')+' '+line('BC')+' M156 123h10v-10');
    if(step==='a') {
      labels.C=[160,207];
      drawing+=path(line('OBACO'),'#096f70');
    } else {
      labels.D=[57,200];
      drawing+=path(line('BD')+' '+line('DA')+' '+line('AB'));
      if(step==='b') {
        labels.E=[204,159];
        drawing+=path(line('BE')+' '+line('BH'),'#096f70');
      } else {
        Object.assign(labels,{K:[120,155],F:[156,254],C:[169,201]});
        drawing+=path(line('OF')+' '+line('HF'),'#096f70')+path(line('DF'),'#9b451c');
      }
    }
    const captions={a:'O và A đều cách đều B và C. Đường qua hai điểm ấy là trung trực của BC.',
      b:'So sánh hai tam giác vuông có cạnh góc vuông AB: hạ BE xuống AD và BH xuống AO.',
      c:'Đường OK gặp BC kéo dài tại F. Dùng hai tam giác vuông OHF và OKA trước khi xét đoạn FD màu nâu.'};
    return g9PaperFigure(step==='c'?273:226,captions[step],p,labels,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason,drawing='')=>q(`I.${n}`,lesson,topic,hint,`${drawing}<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',3,[
      mc(1,10,'Căn bậc ba của −27','Tìm số có lập phương bằng −27. Dấu âm có mất đi khi nâng lên lũy thừa bậc ba không?',
        'B','Vì (−3) × (−3) × (−3) = −27, căn bậc ba của −27 bằng −3.'),
      mc(2,1,'Nhận diện hệ bậc nhất hai ẩn','Cả hai dòng đều phải có dạng ax + by = c với a, b không cùng bằng 0.',
        'A','Hai phương trình x + 3y = 7 và 2x − y = 2 thỏa điều kiện. Các lựa chọn khác lần lượt có ẩn ở mẫu, ẩn bình phương và ẩn dưới dấu căn.'),
      mc(3,11,'Xác định cạnh kề và cạnh huyền','Góc vuông tại D. Khi nhìn từ E, cạnh nào nằm sát góc E mà không phải cạnh huyền?',
        'D','EF đối diện góc vuông nên là cạnh huyền. Với góc E, cạnh kề là DE. Do đó cos E = DE/EF. Còn tan E = DF/DE, không chia cho EF.'),
      mc(4,7,'Miền xác định của căn thức','Cho cả biểu thức 6 − 2x không âm, kể cả khi nó bằng 0.',
        'C','6 − 2x ≥ 0 tương đương 2x ≤ 6, tức x ≤ 3. Tại x = 3, căn bằng 0 nên không loại điểm này.'),
      mc(5,5,'Cộng cùng một số vào bất đẳng thức','So sánh phép biến đổi ở hai vế. Với mỗi phương án nghi ngờ, thử a = 0 và b = −1.',
        'A','Từ a > b, cộng 2 vào hai vế vẫn giữ chiều: a + 2 > b + 2. Với a = 0, b = −1 thì B và C đều sai, còn ở D hai vế cùng bằng −3.'),
      mc(6,1,'Nhận biết phương trình bậc nhất','Loại các phương trình có tích hai ẩn hoặc lũy thừa bậc cao của ẩn.',
        'D','2x − 3y = 4 có hệ số 2 và −3. A có y², B có x³, C có xy, đều không phải bậc nhất hai ẩn.'),
      mc(7,1,'Thử cặp (1; −1) vào cả hệ','Mỗi hệ đều cần thỏa cả hai dòng. Đặc biệt chú ý tích của hai số âm.',
        'D','Ở D, dòng đầu cho 2 − 1 = 1 và dòng sau cho 1 − 3 × (−1) = 4. Ở A, B, C, dòng thứ hai lần lượt có vế trái là −3, 1, 5, khác giá trị yêu cầu.'),
      q('I.8',4,'Phân tích mẫu là tổng hai lập phương',
        'Tách x³ + 1 thành tích. Mẫu bậc hai luôn dương; giá trị nào vẫn cần loại?',
        r`<p><strong>B.</strong> Ta có \(x^3+1=(x+1)(x^2-x+1)\). Thừa số bậc hai bằng \((x-1/2)^2+3/4\), luôn dương. Điều kiện x ≠ −1.</p>
          <p>Nhân cả hai vế với x³ + 1:</p>
          \[\begin{aligned}(x^2-x+1)&+(2x^2-5)\\&=4(x+1),\\3x^2-5x-8&=0,\\(x+1)(3x-8)&=0.\end{aligned}\]
          <p>Loại −1 do mẫu bằng 0. Còn <strong>x = 8/3</strong>.</p>`),
      mc(9,9,'Đưa hệ số âm vào dấu căn','Căn bậc hai số học không âm. Muốn giữ dấu của a√7 khi a âm, đặt dấu trừ ở đâu?',
        'B',r`Vì \(a\lt0\), ta có \(\sqrt{7a^2}=|a|\sqrt7=-a\sqrt7\). Vậy \(a\sqrt7=-\sqrt{7a^2}\).`),
      mc(10,11,'Giá trị tang góc đặc biệt','Xét nửa tam giác đều cạnh 2. Góc 30° đối diện cạnh nào?',
        'C',r`Cạnh đối dài 1, cạnh kề dài \(\sqrt{2^2-1^2}=\sqrt3\). Vì vậy \(\tan30^\circ=1/\sqrt3\).`),
      mc(11,15,'Diện tích hình tròn','Đề cho bán kính chứ không phải đường kính. Phân biệt đơn vị cm và cm².',
        'B','Diện tích bằng π × 12² = 144π cm². Giá trị 24π cm là chu vi, không phải diện tích.'),
      mc(12,14,'Cung lớn AnB qua hình ở trang 2','Số ghi trên hình là số đo góc ở tâm chắn cung nhỏ. Hai cung cùng hai đầu mút cộng lại thành bao nhiêu độ?',
        'B','Cung AmB bằng 30°. Cung lớn AnB có số đo 360° − 30° = 330°. Dùng số cho trên hình, không đo góc bằng thước trên ảnh.',majorArc()),
    ],'Phần I · Trắc nghiệm'],
    ['13',1.5,[
      q('13a',4,'Hiệu hai phân thức','Viết điều kiện trước khi khử mẫu. Sau đó dùng hiệu hai bình phương thay vì khai triển cả hai ngoặc.',
        r`<p>Điều kiện x ≠ 1 và x ≠ −1. Nhân hai vế với \((x-1)(x+1)\):</p>
          \[\begin{aligned}(x+1)^2-(x-1)^2&=16,\\2\cdot2x&=16.\end{aligned}\]
          <p>Vậy <strong>x = 4</strong>, thỏa điều kiện. Kiểm tra: 5/3 − 3/5 = 16/15, bằng vế phải.</p>`),
      q('13b',6,'Bất phương trình chứa phân số','Nhân hai vế với 6 dương. Dấu trừ trước x + 1 tác động lên cả ngoặc.',
        r`<p>Khử mẫu mà không đổi chiều:</p>
          \[\begin{aligned}3(2x-1)&-(x+1)\\&\ge2(4x-5),\\5x-4&\ge8x-10,\\6&\ge3x.\end{aligned}\]
          <p>Chia cho 3 dương nên <strong>x ≤ 2</strong>. Tại x = 2, hai vế ban đầu cùng bằng 1.</p>`),
      q('13c',2,'Giải hệ bằng phép thế','Rút x từ dòng đầu. Khi thay vào 3x, nhớ nhân 3 với cả biểu thức.',
        r`<p>Từ x + 3y = 4 suy ra x = 4 − 3y. Thế vào dòng sau: 3(4 − 3y) − 4y = −1 nên 12 − 13y = −1. Vậy y = 1, x = 1.</p>
          <p>Thử <strong>(1; 1)</strong>: 1 + 3 = 4 và 3 − 4 = −1, đúng.</p>`),
    ]],
    ['14',1.5,[
      q('14a',9,'Quy đồng ba phân thức trong B','Đặt t = √x. Chuyển mẫu 2 − t thành −(t − 2). Chọn mẫu chung (t − 2)(t + 2).',
        r`<p>Ta có t > 0, t ≠ 2. Tử số sau khi quy đồng là</p>
          \[\begin{aligned}&(t-2)-t(t+2)\\&\quad+2t^2-t+2\\&=t^2-2t=t(t-2).\end{aligned}\]
          <p>Khử t − 2 vì nó khác 0, được <strong>\(B=\sqrt x/(\sqrt x+2)\)</strong>, với x > 0, x ≠ 4. Tại x = 1, biểu thức gốc cho 1/3 + 1 − 1 = 1/3.</p>`),
      q('14b',9,'Khi nào x và tích P cùng nguyên?','Tách riêng trường hợp tử của P bằng 0. Nếu P là số nguyên khác 0, thử biểu diễn √x qua x và P. Đừng giả sử x nguyên thì √x cũng nguyên.',
        r`<p>Nhân A và B đã rút gọn được \(P=(x-7)/(\sqrt x+2)\), với x nguyên dương, x ≠ 4.</p>
          <ol><li>Nếu P = 0 thì x = 7, thỏa mãn dù √7 không nguyên.</li>
          <li>Nếu P là số nguyên khác 0 thì \(\sqrt x=(x-7)/P-2\) là số hữu tỉ. Vì x nguyên nên √x phải là số nguyên: nếu viết thành phân số tối giản, bình phương của nó vẫn tối giản, nên mẫu phải bằng 1.</li>
          <li>Đặt t = √x nguyên dương. Chia tử cho mẫu:</li></ol>
          \[\frac{t^2-7}{t+2}=t-2-\frac3{t+2}.\]
          <p>Muốn P nguyên, t + 2 phải là ước của 3. Vì t + 2 ≥ 3 nên t + 2 = 3, tức t = 1 và x = 1.</p>
          <p>Vậy <strong>x = 1 hoặc x = 7</strong>. Thử lại: P lần lượt bằng −2 và 0.</p>`),
    ]],
    ['15.1',.75,[
      q('15.1a',12,'Đo chiều cao núi từ hai góc nâng','Đặt h = CD. Viết AC và BC theo h bằng hai tỉ số tang. Hai điểm ở cùng phía chân núi nên lấy hiệu hai khoảng cách.',
        r`${mountain()}<p>Theo hình, từ A nhìn lên góc 32°, từ B góc 40°. Với CD = h mét:</p>
          \[AC=\frac h{\tan32^\circ},\quad BC=\frac h{\tan40^\circ}.\]
          <p>Do AC − BC = AB = 1 000 m nên</p>
          \[h=\frac{1000}{\cot32^\circ-\cot40^\circ}.\]
          <p>Giữ nguyên các giá trị lượng giác đến cuối, máy ở chế độ độ cho h ≈ 2 447,495 m. Làm tròn đến phần mười: <strong>2 447,5 m</strong>. Kiểm tra: AC khoảng 3 916,8 m, BC khoảng 2 916,8 m, chênh đúng 1 000 m.</p>`),
      q('15.1b',15,'Diện tích quạt 60°','So sánh góc 60° với một vòng tròn. Lấy đúng phần đó của diện tích hình tròn bán kính 10 cm.',
        r`${sector()}<p>Góc 60° chiếm 1/6 vòng. Hình tròn có diện tích \(100\pi\) cm² nên hình quạt có diện tích \(100\pi/6=50\pi/3\) cm².</p>
          <p>Dùng phím π rồi làm tròn đến hàng phần trăm được <strong>52,36 cm²</strong>.</p>`),
    ]],
    ['15.2',.75,[
      q('15.2',3,'Hai vòi nước chảy trong các khoảng khác nhau','Gọi ẩn là phần bể mỗi vòi chảy được trong một giờ. Ảnh đề trang 2 ghi phân số 2/3. Đừng cộng thời gian để thay cho lượng nước.',
        r`<p>Gọi u, v là phần bể hai vòi lần lượt chảy được trong một giờ, đều dương. Mở chung thì sau 5 giờ đầy bể. Trong lần thử kia, vòi thứ nhất chảy 3 giờ và vòi thứ hai chảy 4 giờ. Theo ảnh gốc:</p>
          \[\begin{cases}u+v=1/5,\\3u+4v=2/3.\end{cases}\]
          <p>Trừ ba lần dòng đầu khỏi dòng sau, được v = 2/3 − 3/5 = 1/15. Suy ra u = 1/5 − 1/15 = 2/15.</p>
          ${taps()}<p>Mỗi vòi chảy riêng cần thời gian bằng 1 chia cho phần bể mỗi giờ. <strong>Vòi thứ nhất: 7 giờ 30 phút; vòi thứ hai: 15 giờ.</strong></p>
          <p>Thử lại: 3 × 2/15 + 4 × 1/15 = 10/15 = 2/3 bể. Phần trích dẫn trên trang nguồn bị mất mẫu số 3; dùng số trong bản PDF.</p>`),
    ]],
    ['16',2,[
      q('16a',16,'Đường nối tâm với giao điểm hai tiếp tuyến','Tìm hai điểm cùng cách đều B và C. Qua hai điểm phân biệt ấy có bao nhiêu đường thẳng?',
        r`${tangent('a')}<p>Hai tiếp tuyến từ A cho AB = AC. Hai bán kính cho OB = OC. Vậy A và O cùng thuộc đường trung trực của BC.</p>
          <p>Do A khác O, đường thẳng AO chính là đường trung trực. Suy ra <strong>OA vuông góc BC</strong> tại H, đồng thời HB = HC.</p>`),
      q('16b',16,'Hai tích cùng bằng một bình phương','BD là đường kính nên BE vuông góc AD. Hãy xem AB là cạnh góc vuông chung của hai tam giác vuông nào.',
        r`${tangent('b')}<ol>
          <li>AB vuông góc OB nên cũng vuông góc BD. Tam giác ABD vuông tại B. Góc BED chắn đường kính BD nên bằng 90°. Vì A, E, D thẳng hàng, BE là đường cao xuống AD.</li>
          <li>Tam giác AEB đồng dạng với ABD (góc A chung, hai góc vuông), do đó AE/AB = AB/AD. Suy ra \(AE\cdot AD=AB^2\).</li>
          <li>Trong tam giác ABO vuông tại B, BH vuông góc AO theo ý a. Tương tự, tam giác AHB đồng dạng với ABO nên \(AH\cdot AO=AB^2\).</li></ol>
          <p>So sánh hai kết quả: <strong>\(AE\cdot AD=AH\cdot AO\)</strong>.</p>`),
      q('16c',16,'Chứng minh FD là tiếp tuyến tại D','Chứng minh OK × OF bằng bình phương bán kính. Có thể bắt đầu từ hai tam giác vuông OHF và OKA, rồi dùng đường cao BH của tam giác ABO.',
        r`${tangent('c')}<p>Cần chứng minh OD vuông góc FD. Ta chưa được phép dùng tính chất tiếp tuyến tại D.</p>
          <ol><li>H nằm giữa O và A. H là hình chiếu của F lên OA nên góc FOA nhọn. Góc KOA cũng nhọn vì OK vuông góc AD tại K. Do O, K, F thẳng hàng, hai tia OK và OF trùng nhau.</li>
          <li>Tam giác OHF và OKA vuông ở H và K, có góc tại O bằng nhau nên đồng dạng. Từ OH/OK = OF/OA suy ra \(OK\cdot OF=OH\cdot OA\).</li>
          <li>Trong tam giác vuông OBA, đường cao BH cho \(OH\cdot OA=OB^2\) (hai tam giác OHB và OBA đồng dạng). Mà OB = OD nên \(OK\cdot OF=OD^2\).</li>
          <li>Do đó OK/OD = OD/OF. Hai tam giác OKD và ODF có góc xen giữa bằng nhau tại O, nên đồng dạng theo cạnh – góc – cạnh.</li></ol>
          <p>Góc ODF bằng góc OKD, tức 90°. Vậy <strong>FD là tiếp tuyến tại D</strong> vì D thuộc đường tròn và FD vuông góc OD.</p>
          <p>Thử <a href="#/g/9/lesson/g9-hk1-2025-2026-lam-son">Lam Sơn · B.6b,c</a>: hình tương tự với tên điểm khác và khoảng cách từ điểm ngoài đến tâm bằng hai lần bán kính.</p>`),
    ]],
    ['17',.5,[
      q('17',6,'Từ số điểm đến số trận thắng chẵn','Gọi số trận thắng là w. Từ 41 điểm suy ra số trận hòa, rồi lấy 20 trừ số trận thắng và hòa. Cả hai số vừa tìm phải không âm.',
        r`<p>Với w trận thắng, đội có 41 − 3w trận hòa. Số trận thua là 20 − w − (41 − 3w) = 2w − 21.</p>
          <p>Không thể có số trận âm, nên</p>
          \[\begin{aligned}41-3w\ge0&\Rightarrow w\le41/3,\\2w-21\ge0&\Rightarrow w\ge21/2.\end{aligned}\]
          <p>Số nguyên w chỉ có thể là 11, 12 hoặc 13. Điều kiện chẵn chỉ giữ lại 12. Vậy đội có <strong>12 thắng, 5 hòa, 3 thua</strong>. Kiểm tra: 12 + 5 + 3 = 20 và 3 × 12 + 5 = 41.</p>
          <div class="study-lab"><label>Thử số trận thắng từ 0 đến 20<input type="range" min="0" max="20" value="11" data-g9-football></label>
            <output aria-live="polite">${g9Football(11)}</output></div>`),
    ]],
  ];
  const drills=[
    ['Ở câu 14, nếu bắt buộc P nguyên và khác 0, giá trị x nào còn lại?', 'Chỉ còn x = 1 vì x = 7 cho P = 0.'],
    ['Vẫn hai vòi trên, mở riêng vòi thứ nhất 4 giờ, rồi riêng vòi thứ hai 2 giờ. Được bao nhiêu phần bể?', '4 × 2/15 + 2 × 1/15 = 10/15 = 2/3 bể. Một giờ của vòi thứ nhất cho lượng nước bằng hai giờ của vòi thứ hai.'],
    ['Nếu bỏ điều kiện số trận thắng chẵn ở câu 17 thì có thêm những khả năng nào?', 'Có thêm 11 thắng, 8 hòa, 1 thua hoặc 13 thắng, 2 hòa, 5 thua. Mỗi trường hợp đều đủ 20 trận và 41 điểm.'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
