// Nationwide #25, Đoàn Thị Điểm · Nhiêu Lộc. No answer key in the PDF.
const G9_DOAN_THI_DIEM = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function escalator() {
    const height=211*Math.tan(32*Math.PI/180);
    return diagram(218,'AB là chiều dài thang nghiêng, BH là độ chênh hai sàn. Góc giữa thang và mặt sàn tại A là 32°.',
      path(`M38 175H249V${175-height}Z`,'#096f70','#e1f1eb')+path('M236 175V162H249 M76 175A38 38 0 0 0 70.23 154.86')
      +text(28,192,'A')+text(253,175-height-12,'B')+text(254,196,'H')+text(281,115,'6,4 m')+text(105,158,'32°'));
  }
  function circle(step) {
    // Use AO=2R with R=84, and find D as the projection of C onto AE.
    const s=42*Math.sqrt(3);
    const p={O:[111,119],A:[279,119],B:[153,119-s],C:[153,119+s],H:[153,119],E:[69,119-s]};
    const dx=p.E[0]-p.A[0],dy=p.E[1]-p.A[1];
    const ratio=((p.C[0]-p.A[0])*dx+(p.C[1]-p.A[1])*dy)/(dx*dx+dy*dy);
    p.D=[p.A[0]+ratio*dx,p.A[1]+ratio*dy];
    p.I=[139,119-2*s/3];
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const labels={O:[96,131],A:[294,125],B:[158,31],C:[161,214]};
    const caption=[
      'Hai tiếp tuyến AB, AC có độ dài bằng nhau. Điểm H là giao điểm của AO với BC.',
      'Đường kính CE tạo góc vuông CDE. D nằm giữa A và E; đường cao CD hạ xuống cạnh huyền AE của tam giác ACE.',
      'EB song song AO. Hai đường chéo AE và OB của hình thang OABE cắt nhau ở I. So hai tam giác nhỏ có chung đỉnh I.',
    ][step];
    let drawing=`<circle cx="111" cy="119" r="84" fill="none" stroke="#73898e" stroke-width="1.7"/>`;
    if (step===0) {
      labels.H=[165,112];
      drawing+=path(line('ABOCA')+' '+line('OA'))+path(line('BC')+' M153 129H163V119','#096f70');
    } else if (step===1) {
      Object.assign(labels,{D:[203,84],E:[58,37]});
      drawing+=path(line('ACEA')+' '+line('CB')+' '+line('BE'))+path(line('CD')+' '+line('BD'),'#096f70');
    } else {
      Object.assign(labels,{E:[57,38],I:[124,67]});
      drawing+=path(line('OABEOC')+' '+line('AC'))+path(line('OIAO'),'#096f70','#d7eee6')+path(line('EIBE'),'#9b451c','#ffdfb6');
    }
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle data-point="${name}" cx="${x}" cy="${y}" class="dot" r="2.5"/>`+text(u,v,name);
    }
    return diagram(234,caption,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const choice=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',2,[
      choice(1,1,'Loại phương trình không đúng dạng',
        'Đề hỏi “không phải”. Trong phương trình ax + by = c, có được cho cả a và b bằng 0 không?',
        'A','Ở A cả hai hệ số đều bằng 0. Một hệ số bằng 0 như trong C hoặc D vẫn được, miễn hệ số kia khác 0.'),
      choice(2,2,'Kiểm tra một cặp nghiệm',
        'Thay x = −2, y = −3 vào các vế trái. Chú ý dấu trừ đứng trước y.',
        'C','2x − y = −4 + 3 = −1, còn x − 3y = −2 + 9 = 7. Chỉ hệ C thỏa cả hai phương trình; x + 3y bằng −11 chứ không phải 7.'),
      choice(3,10,'Căn bậc ba',
        'Lập phương từng số định chọn. Kết quả nào bằng 27?',
        'A',r`\(3^3=27\), nên \(\sqrt[3]{27}=3\). Căn bậc ba có cùng dấu với số dưới căn.`),
      choice(4,7,'Căn của bình phương một hiệu',
        'Nếu x nằm hai phía của 5 thì x − 5 có luôn không âm không?',
        'C',r`\(\sqrt{(x-5)^2}=|x-5|\). Khi x ≥ 5 thì bằng x − 5; khi x &lt; 5 thì bằng 5 − x. Không có giả thiết để chỉ chọn một trong hai công thức sau.`),
      choice(5,11,'Tỉ số tang của góc C',
        'Tam giác vuông tại A. Gạch chân cạnh huyền rồi tìm hai cạnh góc vuông đối và kề góc C.',
        'B',r`AB đối diện góc C, AC là cạnh kề góc C. Do đó \(\tan C=AB/AC\). Cạnh huyền BC không có trong tỉ số tang.`),
      choice(6,11,'Tỉ số sin của góc N',
        'Cạnh nào đối diện N? Cạnh huyền đối diện đỉnh góc vuông nào?',
        'D',r`MP đối diện N, NP là cạnh huyền. Vậy \(\sin N=MP/NP=8/10=4/5\).`),
      choice(7,17,'Quan sát hai đường tròn',
        'Đếm điểm chung của hai đường tròn được đánh dấu trong ảnh.',
        'C','Cả A và B đều nằm trên hai đường tròn. Hai điểm chung phân biệt cho biết hai đường tròn cắt nhau; tiếp xúc chỉ có một điểm chung.'),
      choice(8,27,'Xác định góc nội tiếp',
        'Đỉnh là O, nhưng chữ O không nhất thiết chỉ tâm. Xem O có nằm ngay trên đường tròn và hai cạnh góc có chứa hai dây không.',
        'D','Chỉ ở hình 4, O nằm trên đường tròn và OA, OB là hai dây. Hình 1 có đỉnh ngoài; các hình 2 và 3 có đỉnh bên trong.'),
    ],'Phần I · Trắc nghiệm'],
    ['1',1,[
      q('II.1a',7,'Điều kiện xác định',
        'Xét cả tổng dưới dấu căn. Giá trị bằng 0 có được nhận không?',
        r`<p>\(\sqrt{x+3}\) xác định khi \(x+3\ge0\), tức <strong>\(x\ge-3\)</strong>. Thay x = −3 được căn của 0 nên nhận điểm biên.</p>`),
      q('II.1b',7,'Rút gọn với biến âm',
        'Viết căn của a² dưới dạng giá trị tuyệt đối. Chỉ sau đó mới dùng a âm.',
        r`<p>Do a &lt; 0 nên \(\sqrt{a^2}=|a|=-a\). Bởi vậy \(3\sqrt{a^2}+6a=-3a+6a=\boxed{3a}\). Thử a = −1, cả hai dạng cùng cho −3.</p>`),
    ]],
    ['2',2,[
      q('II.2a',10,'Hai loại căn khác nhau',
        'Tìm một số có bình phương bằng 25 và một số có lập phương bằng 125.',
        r`<p>\(\sqrt{25}=5\) và \(\sqrt[3]{125}=5\). Cộng hai giá trị được <strong>10</strong>. Không cộng 25 và 125 dưới chung một dấu căn.</p>`),
      q('II.2b',8,'Nhân hệ số vào căn',
        'Tìm một căn chung. Có thể đưa 7 dương vào dấu căn bằng cách nào?',
        r`<p>Vì \(56=4\cdot14\), ta có \(2\sqrt{56}=4\sqrt{14}\). Mặt khác \(7\sqrt{2/7}=\sqrt{49\cdot2/7}=\sqrt{14}\). Hiệu là <strong>\(3\sqrt{14}\)</strong>.</p>`),
      q('II.2c',7,'Xét dấu trước khi khử căn',
        'So sánh √2 với 1 rồi rút gọn căn 18 bằng một thừa số chính phương.',
        r`<p>Vì \(1-\sqrt2\lt0\), căn đầu là \(|1-\sqrt2|=\sqrt2-1\). Lại có \(\sqrt{18}=3\sqrt2\). Kết quả là \(\sqrt2-1-\sqrt2=\boxed{-1}\).</p>`),
      q('II.2d',9,'Dùng nhân tử chung và liên hợp',
        'Viết 5 thành √5 nhân √5 rồi đặt √5 chung ở tử đầu. Với phân số thứ hai, chọn liên hợp của mẫu.',
        r`<p>Ta có \(5-\sqrt5=\sqrt5(\sqrt5-1)\). Mẫu đầu là số đối của ngoặc nên phân số thứ nhất bằng \(-\sqrt5\).</p>
          \[\begin{aligned}\frac8{1+\sqrt5}&=\frac{8(1-\sqrt5)}{1-5}\\&=2\sqrt5-2.\end{aligned}\]
          <p>Vậy tổng là <strong>\(\sqrt5-2\)</strong>. Thử gần đúng được khoảng 0,236, không phải một số âm.</p>`),
    ]],
    ['3',1,[
      q('II.3a',6,'Giải bất phương trình',
        'Cộng 1 rồi nhân 3 vào hai vế. Cả hai bước có làm đổi chiều không?',
        r`<p>Từ \(x/3-1&gt;0\) có \(x/3&gt;1\). Nhân 3 dương nên <strong>\(x&gt;3\)</strong>. Khi x = 3, vế trái bằng 0, không thỏa dấu lớn hơn nghiêm ngặt.</p>`),
      q('II.3b',6,'Số bút tối đa',
        'Trừ tiền sách trước khi chia cho giá một chiếc bút. Đáp số phải là số nguyên và không được vượt ngân sách.',
        r`<p>Gọi n là số bút, n nguyên không âm. Vì tổng tiền không vượt 80.000 đồng:</p>
          \[\begin{aligned}45000+6500n&\le80000,\\6500n&\le35000.\end{aligned}\]
          <p>35.000 : 6.500 = 5 dư 2.500 nên mua được tối đa <strong>5 chiếc bút</strong>. Mua 5 chiếc cùng sách hết 77.500 đồng. Nếu mua 6 chiếc thì hết 84.000 đồng, vượt 4.000 đồng.</p>`),
    ]],
    ['4',.5,[
      q('II.4',12,'Thời gian đi thang cuốn',
        'Thang di chuyển dọc theo AB. BH chỉ là độ chênh giữa hai tầng. Cạnh đối và cạnh huyền liên hệ qua tỉ số nào?',
        r`${escalator()}<p>Trong tam giác ABH vuông tại H, \(\sin32^\circ=BH/AB\), nên \(AB=6{,}4/\sin32^\circ\), khoảng 12,0773 m.</p>
          <p>Thời gian bằng quãng đường chia tốc độ. Dùng độ dài chưa làm tròn:</p>
          \[t=\frac{6{,}4}{1{,}5\sin32^\circ}\approx8{,}0515.\]
          <p>Đến giây gần nhất được <strong>8 giây</strong>. Thử kiểm tra: thang đi 1,5 × 8 = 12 m trong 8 giây, gần với độ dài cần đi.</p>`),
    ]],
    ['5',1,[
      q('II.5',3,'Đếm số tờ và tính tổng tiền',
        'Chọn số tờ 10 nghìn và 20 nghìn làm hai ẩn. Biểu diễn số tờ 50 nghìn theo ẩn thứ nhất. Một điều kiện nói về số tờ, điều kiện kia nói về tiền.',
        r`<p>Gọi x và y lần lượt là số tờ 10 nghìn và 20 nghìn. Số tờ 50 nghìn là x + 1. Số tờ là các số nguyên không âm.</p>
          <ol><li>Tổng số tờ: \(x+y+x+1=61\), hay \(2x+y=60\).</li>
          <li>Chênh lệch tiền, tính theo nghìn đồng: \(50(x+1)-(10x+20y)=770\). Thu gọn được \(40x-20y=720\), tức \(2x-y=36\).</li>
          <li>Cộng hai phương trình: \(4x=96\), nên x = 24, y = 12. Có 25 tờ 50 nghìn.</li></ol>
          <p>Tổng tiền theo nghìn đồng là 240 + 240 + 1.250 = 1.730. Vậy An có <strong>1.730.000 đồng</strong>.</p>
          <p>Kiểm tra: 24 + 12 + 25 = 61 tờ và 1.250 − (240 + 240) = 770 nghìn. Không nhầm 770 nghìn với tổng số tiền.</p>`),
    ]],
    ['6',2.5,[
      q('II.6a',16,'Đường trung trực và góc ở tâm',
        'So sánh hai bán kính và hai tiếp tuyến để tìm đường trung trực BC. Xét cạnh kề góc BOA trong tam giác vuông AOB.',
        r`${circle(0)}<p>Gọi H là giao điểm AO và BC. Vì OA đi qua hai điểm cách đều B và C (OB = OC và AB = AC), OA là đường trung trực của BC. Suy ra <strong>AO vuông góc BC</strong>.</p>
          <p>AB là tiếp tuyến nên góc ABO bằng 90°. Do AO = 2R, ta có \(\cos\angle BOA=OB/OA=1/2\), suy ra <strong>góc BOA bằng 60°</strong>. Theo đối xứng, góc AOC cũng bằng 60°.</p>`),
      q('II.6b',14,'Đường cao trong tam giác vuông và góc chắn cung',
        'CE là đường kính, nên góc CDE bằng bao nhiêu? Viết cos của góc tại A theo hai cặp cạnh, rồi tìm góc nội tiếp nhìn cùng cung CD.',
        r`${circle(1)}<p><strong>Hệ thức tích.</strong> Vì AC là tiếp tuyến tại C nên \(AC\perp CE\). Vì CE là đường kính và D nằm trên đường tròn nên \(CD\perp DE\). Vậy D là chân đường cao từ C xuống cạnh huyền AE của tam giác vuông ACE, nằm giữa A và E.</p>
          <p>Từ hai tam giác ADC và ACE vuông tại D và C:</p>
          \[\frac{AD}{AC}=\cos\angle CAE=\frac{AC}{AE}.\]
          <p>Nhân chéo được <strong>\(AC^2=AD\cdot AE\)</strong>.</p>
          <p><strong>So sánh góc.</strong> Góc ACD và góc CEA cùng phụ với góc CAE. Vì D thuộc AE nên góc CEA bằng góc CED.</p>
          <p>Góc CED và góc CBD cùng chắn cung nhỏ CD. Thật vậy, góc CED nhọn; góc CBD cũng nhọn vì BC vuông góc BE và D cùng phía với C đối với BE (BE song song AO, D nằm giữa A và E). Vậy hai góc nội tiếp này bằng nhau. Suy ra <strong>\(\angle ACD=\angle CBD\)</strong>.</p>`),
      q('II.6c',12,'Chia hai đường chéo theo tỉ lệ',
        'Tìm góc BOE từ góc BOC. Tìm cặp cạnh song song trong OABE, rồi so tam giác IBE với tam giác IOA.',
        r`${circle(2)}<p>Góc BOC bằng 120° theo ý a. Vì OC và OE là hai tia đối nhau nên góc BOE bằng 60°. Tam giác OBE cân ở O và có góc đỉnh 60° nên đều. Do đó BE = R.</p>
          <p>CE là đường kính nên BE vuông góc BC. Từ ý a, suy ra \(BE\parallel AO\). Trong hình thang OABE, hai đường chéo AE và OB cắt nhau tại I. Hai tam giác IBE và IOA đồng dạng theo góc – góc (đối đỉnh và so le trong), nên:</p>
          \[\frac{IB}{IO}=\frac{IE}{IA}=\frac{BE}{OA}=\frac12.\]
          <p>Vì IO + IB = R nên <strong>\(OI=2R/3\)</strong>. Tương tự, AI bằng hai phần ba AE.</p>
          <p>Trong tam giác ACO, \(AC^2=AO^2-OC^2=3R^2\). Tam giác ACE vuông tại C nên \(AE^2=3R^2+4R^2=7R^2\). Do đó <strong>\(AI=2\sqrt7R/3\)</strong>.</p>`),
    ]],
  ];
  const drills=[
    ['Giữ 80.000 đồng và giá sách, nhưng mỗi bút giá 7.000 đồng. Mua tối đa bao nhiêu bút?', 'Còn 35.000 đồng nên mua vừa đủ 5 bút. Dấu bằng trong giới hạn chi tiêu là cần thiết.'],
    ['Nếu tốc độ thang giảm một nửa còn đường đi không đổi, thời gian gần nhất là mấy giây?', 'Thời gian gấp đôi. Dùng giá trị chưa làm tròn: 2 × 8,0515… ≈ 16 giây.'],
    ['Ở Câu 6c, nếu R = 3 cm thì OI và AI dài bao nhiêu?',r`Thay R = 3 cm, được OI = 2 cm và \(AI=2\sqrt7\) cm. Kiểm tra IB = 1 cm, đúng bằng nửa OI.`],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
