// Nationwide #23 · Cầu Ông Lãnh, TP.HCM, 24/12/2025. Not the Tây Hồ exam.
const G9_CHU_VAN_AN_HCM = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,p,labels,drawing) {
    const points=Object.entries(labels).map(([name,[u,v]])=>{
      const [x,y]=p[name];
      return `<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>${text(u,v,name)}`;
    }).join('');
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}${points}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function mountain() {
    const run=n=>155/Math.tan(n*Math.PI/180);
    const p={A:[277,187],B:[277,32],C:[277-run(40),187],D:[277-run(32),187]};
    return diagram(239,'C nằm giữa D và A. Hai tam giác vuông chung chiều cao AB nhưng hai cạnh nằm ngang hơn kém nhau 1.000 m.',p,
      {A:[290,198],B:[280,20],C:[p.C[0],205],D:[p.D[0],205]},
      path(`M${p.D}L${p.A} ${p.B}Z M265 187V175H277`)+path(`M${p.C}L${p.B}`,'#096f70')
      +text(73,175,'32°')+text(140,173,'40°')+text(299,112,'h')+text(60,225,'1 000 m'));
  }
  function geometry(step) {
    const radius=75, distance=190, ox=94, oy=132;
    const theta=Math.acos(radius/distance);
    const polar=t=>[ox+radius*Math.cos(t),oy+radius*Math.sin(t)];
    const p={O:[ox,oy],A:[ox+distance,oy],I:[ox+distance/2,oy],B:polar(-theta),C:polar(theta),
      H:[ox+radius**2/distance,oy],E:polar(-theta+Math.PI/3)};
    const labels={O:[80,147],A:[300,139],B:[127,48],C:[126,222]};
    let drawing=`<circle cx="94" cy="132" r="75" stroke="#627787" stroke-width="1.6" fill="none"/>`;
    if (step==='a') {
      labels.I=[190,152];
      drawing+=`<circle class="guide" cx="189" cy="132" r="95"/>`;
    } else if (step==='b') {
      labels.H=[136,124];
      drawing+=path(`M${p.B}L${p.C} M${p.H}v10h10v-10`,'#096f70');
    } else {
      labels.E=[182,115];
      drawing+=path(`M${p.B}A75 75 0 0 1 ${p.E}Z`,'#9b451c','#ffcc89')+path(`M${p.O}L${p.E}`,'#096f70');
    }
    drawing+=path(`M${p.O}L${p.B} ${p.A} ${p.C} ${p.O} M${p.O}L${p.A}`);
    const captions={
      a:'Hai tam giác ABO và ACO cùng có cạnh huyền AO. Đường tròn nét đứt tâm I có đường kính AO, khác đường tròn tâm O.',
      b:'H là chân đường cao kẻ từ C xuống cạnh huyền AO. Xét hai tam giác vuông AHC và ACO có chung góc A.',
      c:'Đoạn BE dài bằng bán kính. Phần tô màu là viên phân nhỏ giới hạn bởi dây BE và cung nhỏ BE, không phải toàn bộ quạt BOE.',
    };
    return diagram(248,captions[step],p,labels,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const choice=(n,lesson,topic,hint,key,reason)=>q(`A.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['A',2,[
      choice(1,7,'Điều kiện của căn bậc hai',
        'Để một số thực có căn bậc hai số học, số đó có được bằng 0 không?',
        'C',r`Cần \(A\ge0\), vì bình phương của một số thực luôn không âm. Giá trị 0 vẫn hợp lệ: \(\sqrt0=0\).`),
      choice(2,7,'Nhận biết căn thức',
        'Phân biệt dấu căn không ghi chỉ số với dấu căn có chỉ số 3.',
        'C',r`\(\sqrt{2x+5}\) có dạng căn bậc hai của một biểu thức. B và D là căn bậc ba, A là đa thức không có dấu căn.`),
      choice(3,10,'Căn bậc ba của số âm',
        'Tìm một số khi nhân với chính nó ba thừa số thì cho −125. Kiểm tra dấu của tích.',
        'B',r`\((-5)^3=-125\) nên \(\sqrt[3]{-125}=-5\). Căn bậc ba của số âm vẫn là một số thực âm.`),
      choice(4,5,'Phân biệt sai với chưa đủ dữ kiện',
        'Cộng 5 vào hai vế. Phương án nào không thể xảy ra dù chọn cặp x, y nào thỏa giả thiết?',
        'B',r`Ta luôn có \(x\ge y\), nên \(x\lt y\) là khẳng định chắc chắn sai. Hai trường hợp x = y và x &gt; y đều có thể xảy ra, chẳng hạn (2; 2) và (3; 2). C và D không phải hệ quả bắt buộc, nhưng cũng không luôn sai. Đây là cách đọc “chọn khẳng định sai” theo nghĩa trái với giả thiết.`),
      choice(5,1,'Phương trình bậc nhất hai ẩn',
        'Xét từng dòng của mỗi hệ. Ngoài số mũ của biến, cần kiểm tra điều kiện nào đối với hai hệ số?',
        'A',r`Cả hai dòng đều có dạng \(ax+by=c\) với a và b không đồng thời bằng 0. B và C có biến bình phương; D có dòng \(0x+0y=9\) không thỏa điều kiện hệ số.`),
      choice(6,11,'Hai góc phụ nhau',
        'Vẽ một tam giác vuông có hai góc nhọn α và β. Cạnh kề góc α là cạnh gì đối với góc β?',
        'D',r`Cạnh kề α là cạnh đối diện β; mẫu chung là cạnh huyền. Do đó \(\cos\alpha=\sin\beta\). Không thêm dấu âm vì hai tỉ số đều dương.`),
      choice(7,27,'Hai cung bằng nhau và cùng một cung',
        'Đề hỏi câu sai. Hai góc cùng số đo có nhất thiết nhìn cùng một cặp đầu mút không?',
        'D',r`Trong cùng một đường tròn, hai góc nội tiếp bằng nhau chắn hai cung có số đo bằng nhau, nhưng các cung có thể ở hai vị trí khác nhau. Ví dụ trong hình vuông ABCD nội tiếp, góc ACB chắn cung AB và góc BDC chắn cung BC. Cả hai bằng 45° nhưng không chắn cùng một cung.`),
      choice(8,15,'Độ dài cung 30°',
        'Tìm phần của một vòng tròn mà cung chiếm rồi nhân với chu vi, không nhân với diện tích.',
        'B',r`Cả đường tròn dài \(2\pi\cdot4=8\pi\) dm. Cung 30° dài \(8\pi\cdot30/360=2\pi/3\) dm.`),
    ],'Phần A · Trắc nghiệm'],
    ['1',2,[
      q('B.1a',4,'Tách phương trình tích',
        'Nhóm hai hạng tử cuối rồi tìm một ngoặc xuất hiện hai lần. Không chia cho ngoặc có chứa biến.',
        r`<p>Viết \(2025x-2025=2025(x-1)\). Vế trái có nhân tử chung x − 1:</p>
         \[(x-1)(5x+2025)=0.\]
         <p>Vậy <strong>x = 1 hoặc x = −405</strong>. Mỗi nghiệm làm một trong hai nhân tử bằng 0.</p>`),
      q('B.1b',2,'Giải hệ bằng phép thế',
        'Ở dòng đầu, hệ số của x bằng 1. Biểu diễn x theo y rồi thay vào dòng thứ hai.',
        r`<p>Từ \(x-2y=11\) suy ra \(x=11+2y\). Thay vào \(5x+3y=3\):</p>
          \[\begin{aligned}5(11+2y)+3y&=3,\\13y&=-52,\\y&=-4.\end{aligned}\]
          <p>Vậy x = 11 − 8 = 3. Nghiệm <strong>(3; −4)</strong> cho hai vế trái bằng 3 + 8 = 11 và 15 − 12 = 3.</p>`),
      q('B.1c',6,'Đổi chiều khi chia cho số âm',
        'Khai triển ngoặc ở vế trái rồi triệt tiêu hạng tử bậc hai. Hệ số còn lại của x mang dấu gì?',
        r`<p>Ta có \(6x^2-15x\ge6x^2+12\). Trừ cả hai vế cho \(6x^2\) được \(-15x\ge12\). Chia cho −15 phải đổi chiều, nên <strong>\(x\le-4/5\)</strong>.</p>
          <p>Kiểm tra: x = −1 cho 15 ≥ 12, x = 0 cho 0 ≥ 12 là sai. Miền nghiệm nằm về phía âm.</p>`),
    ]],
    ['2',1.5,[
      q('B.2a',7,'Điều kiện để T có nghĩa',
        'Tìm toàn bộ biểu thức nằm dưới dấu căn. Ở đây căn không ở mẫu.',
        r`<p>Điều kiện là \(5x-2\ge0\), tức \(5x\ge2\). Chia cho 5 dương được <strong>\(x\ge2/5\)</strong>. Tại x = 2/5, T bằng 0 nên vẫn xác định.</p>`),
      q('B.2b',7,'Thay số âm vào biểu thức có căn',
        'Dùng ngoặc quanh −1 khi tính x². Cộng ba hạng tử trước khi lấy căn.',
        r`<p>Với x = −1 và y = 1, phần dưới căn bằng \(2(-1)^2-5\cdot1+3=2-5+3=0\). Do đó <strong>P = 0</strong>. Không được tách căn của một tổng thành tổng các căn.</p>`),
    ]],
    ['3',1,[
      q('B.3',3,'Phát sách theo từng cặp',
        'Số sách ban đầu có thể khác nhau. Sau khi lấy một phần mỗi loại, hai số lượng nào phải bằng nhau?',
        r`<p>Gọi x và y lần lượt là số sách Tiếng Anh và Toán được tặng ban đầu, cả hai là số nguyên dương. Mỗi em nhận một cuốn mỗi loại, nên số sách đã phát của hai loại bằng nhau:</p>
          \[\begin{cases}x+y=490,\\x/2=2y/3.\end{cases}\]
          <p>Nhân phương trình sau với 6, được 3x = 4y. Đặt x = 4k, y = 3k. Tổng 7k = 490 cho k = 70.</p>
          <p>Vậy có <strong>280 sách Tiếng Anh và 210 sách Toán</strong>. Kiểm tra: một nửa của 280 và hai phần ba của 210 đều bằng 140. Đó là số em nhận sách, không phải tổng số cuốn ban đầu.</p>`),
    ]],
    ['4',1,[
      q('B.4',12,'Hai góc nâng cùng phía',
        'Đặt chiều cao là h. Viết AD và AC theo h bằng hai tỉ số tang. Hai điểm quan sát nằm cùng phía đối với chân núi nên cần cộng hay trừ hai đoạn?',
        r`${mountain()}<p>Gọi AB = h mét. Hai tam giác vuông tại A có cùng cạnh đối h nên:</p>
          \[AC=\frac h{\tan40^\circ},\quad AD=\frac h{\tan32^\circ}.\]
          <p>Vì C ở giữa D và A nên AD − AC = 1.000. Thay vào:</p>
          \[h(\cot32^\circ-\cot40^\circ)=1000.\]
          <p>Để máy ở chế độ độ, tính cot bằng nghịch đảo của tan và giữ nguyên các chữ số trung gian. Ta được h ≈ 2.447,49549 m. Đến hàng phần mười, chiều cao là <strong>2.447,5 m</strong>.</p>
          <p>Kiểm tra: AC ≈ 2.916,81 m, AD ≈ 3.916,81 m. Hai đoạn chênh nhau đúng khoảng 1.000 m. Điểm gần hơn có góc nâng lớn hơn.</p>`),
    ]],
    ['5',2.5,[
      q('B.5a',13,'Xác định đường tròn đi qua bốn điểm',
        'Nối O với hai tiếp điểm. Hai tam giác vuông có chung cạnh huyền nào? Dùng trung điểm I của cạnh đó.',
        r`${geometry('a')}<p>Do AB và AC là tiếp tuyến nên \(OB\perp AB\) và \(OC\perp AC\). Các tam giác ABO và ACO đều vuông, cùng cạnh huyền AO.</p>
          <p>Trung tuyến ứng với cạnh huyền bằng nửa cạnh đó nên \(IB=IC=IA=IO=AO/2\). Suy ra bốn điểm <strong>A, B, O, C cùng thuộc đường tròn tâm I, bán kính AO/2</strong>.</p>`),
      q('B.5b',16,'Tích hai đoạn trên đường tâm',
        'Vì sao cả A và O đều cách đều B và C? Sau khi xác định góc vuông tại H, viết cos của góc A trong hai tam giác.',
        r`${geometry('b')}<p>AB = AC theo tính chất hai tiếp tuyến và OB = OC = R. Vậy AO là đường trung trực của BC. H là chân đường cao từ C xuống cạnh huyền AO của tam giác vuông ACO.</p>
          <p>Trong hai tam giác vuông AHC và ACO, góc ở A bằng nhau. Do đó:</p>
          \[\frac{AH}{AC}=\cos\angle CAO=\frac{AC}{AO}.\]
          <p>Nhân chéo được <strong>\(AC^2=AH\cdot AO\)</strong>. Hai vế đều có đơn vị diện tích.</p>`),
      q('B.5c',15,'Phân biệt hình quạt và hình viên phân',
        'Nối O với E. So sánh ba cạnh của tam giác OBE. Diện tích viên phân là phần nào của quạt tròn sau khi bỏ tam giác?',
        r`${geometry('c')}<p>OB = OE = R vì cùng là bán kính. Lại có BE = R, nên tam giác OBE đều và góc BOE bằng 60°.</p>
          <p>Điều kiện OA &gt; 2R phù hợp với cách lấy E: \(\cos\angle BOA=R/OA\lt1/2\) nên góc BOA lớn hơn 60°. Từ B đi 60° về phía tia OA vẫn ở trên cung nhỏ BC.</p>
          <p>Quạt BOE chiếm 1/6 hình tròn. Tam giác OBE có đường cao \(R\sqrt3/2\). Lấy diện tích quạt trừ diện tích tam giác:</p>
          \[\begin{aligned}S&=\frac{\pi R^2}6-\frac{\sqrt3 R^2}4\\&=\boxed{\frac{2\pi-3\sqrt3}{12}R^2}.\end{aligned}\]
          <p>Hệ số khoảng 0,09059, dương và nhỏ hơn π/6. Không dùng bán kính AO/2 của đường tròn ở ý a.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu nửa số sách Tiếng Anh bằng hai phần ba số sách Toán nhưng tổng là 350 cuốn, có bao nhiêu cuốn mỗi loại?', 'Tỉ lệ vẫn là 4 : 3. Một phần bằng 350 : 7 = 50, nên có 200 sách Tiếng Anh và 150 sách Toán.'],
    ['Giữ hai góc nâng nhưng đổi khoảng cách hai điểm quan sát thành 500 m. Chiều cao thay đổi thế nào?', 'Hiệu hai cotang không đổi. Vế phải giảm một nửa nên chiều cao giảm một nửa, khoảng 1.223,7 m nếu dùng giá trị chưa làm tròn.'],
    ['Nếu R = 6 cm, diện tích viên phân ở Bài 5c bằng bao nhiêu?', r`Thay \(R^2=36\), được \(6\pi-9\sqrt3\) cm², xấp xỉ 3,26 cm².`],
  ];
  return {groups,drills};
})();
