// Nationwide #24, Xuân Hòa. The multiple-choice block restarts numbering
// in Part II. In II.5b the scan requests rounding to tens of metres.
const G9_LE_QUY_DON = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,p,labels,drawing) {
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>${text(u,v,name)}`;
    }
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function towers() {
    const left=Math.tan(25*Math.PI/180),right=Math.tan(55*Math.PI/180);
    const ae=248*right/(left+right),top=138-ae*left;
    const p={A:[36,138],B:[284,138],C:[36,top],D:[284,top],E:[36+ae,138]};
    return diagram(201,'E ở giữa hai chân trụ A và B. Cùng chiều cao, trụ nhìn dưới góc 25° cách E xa hơn trụ nhìn dưới góc 55°.',p,
      {A:[29,157],B:[292,157],C:[34,top-12],D:[285,top-12],E:[p.E[0],158]},
      path(`M${p.C}V138H284V${top} M36 127H47V138 M273 138V127H284`)+path(`M${p.C}L${p.E} ${p.D}`,'#096f70')
      +text(160,122,'25°')+text(257,122,'55°')+text(21,95,'h')+text(300,95,'h')
      +path('M36 162V172H284V162','#9b451c')+text(160,192,'120 m'));
  }
  function construction(step) {
    // Deliberately do not assume AO = 2R in the final proof. Compute Q by
    // intersecting the line MI with the circle, not by assuming Q lies on PH.
    const k=step==='b'?2:1.7, R=85, h=R/k, m=Math.sqrt(R*R-h*h);
    const p={O:[105,125],A:[105+k*R,125],M:[105+h,125-m],H:[105+h,125],N:[105+h,125+m],P:[105-h,125+m],I:[105+(k*R+h)/2,125]};
    const dx=p.I[0]-p.M[0],t=2*(m*m-h*dx)/(dx*dx+m*m);
    p.Q=[p.M[0]+t*dx,p.M[1]+t*m];
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const labels={O:[89,119],A:[p.A[0]+14,130],M:[p.M[0]+6,p.M[1]-14],N:[p.N[0]+4,p.N[1]+21],H:[p.H[0]-13,143]};
    const captions={
      a:'Đường OA đi qua tâm và vuông góc dây MN, nên M và N đối xứng nhau qua OA.',
      b:'Chỉ ở ý b lấy AO = 2R. Đoạn AH là đường cao ứng với đáy MN của tam giác tô màu.',
      c:'I là trung điểm AH. Kẻ thêm PN. Đường nét đứt PQ minh họa kết luận cần chứng minh, không dùng làm giả thiết.',
    };
    let drawing=`<circle cx="105" cy="125" r="85" stroke="#73898e" stroke-width="1.7" fill="none"/>`;
    if (step==='b') drawing+=path(line('AMN')+'Z','#096f70','#d5eee5');
    drawing+=path(line('OA')+' '+line('MN')+' '+line('OMA'))+path(`M${p.H}v-10h10v10`);
    if (step!=='c') drawing+=path(line('ONA'),'#096f70');
    else {
      Object.assign(labels,{P:[44,207],I:[211,143],Q:[200,94]});
      drawing+=path(line('MPN'),'#096f70')+path(line('MI'),'#9b451c')+`<path d="${line('PQ')}" class="guide"/>`;
    }
    return diagram(238,captions[step],p,labels,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const choice=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',2,[
      choice(1,4,'Phương trình bậc nhất một ẩn',
        'Đưa về dạng ax + b = 0. Kiểm tra hệ số của x trước khi kết luận.',
        'B',r`\(2026x-2025=0\) có hệ số x khác 0, không có lũy thừa bậc cao hơn. A có hệ số 0, còn C và D chứa lũy thừa bậc lớn hơn 1.`),
      choice(2,1,'Phương trình bậc nhất hai ẩn',
        'Hai hệ số không được đồng thời bằng 0. Xem x, y có nằm trong căn hoặc có số mũ khác 1 không.',
        'A',r`\(2025x-2026y=1\) có đúng dạng yêu cầu. B có hai hệ số đều bằng 0, C chứa y², D có x dưới căn.`),
      choice(3,7,'Tìm phát biểu sai về căn bậc hai',
        'Bình phương một số thực âm cho số âm hay số dương?',
        'C','Mọi bình phương thực đều không âm. Số âm không có căn bậc hai trong tập số thực; không thể nói căn bậc hai của nó là một số âm.'),
      choice(4,10,'Căn bậc ba của một lập phương',
        'Tìm một số có lập phương bằng 5³. Liệu đổi dấu số đó có giữ nguyên lập phương?',
        'C',r`\(\sqrt[3]{5^3}=5\). Không nhận −5 vì lập phương của −5 là −125, không phải 125.`),
      choice(5,7,'Phân biệt số và biểu thức chứa căn',
        'A ở đây là biểu thức đại số. Đề hỏi tên của dạng biểu thức có dấu căn chứ không hỏi một giá trị cụ thể.',
        'D',r`Với A là biểu thức đại số, \(\sqrt A\) được gọi là căn thức bậc hai của A. Khi thay biến cần kiểm tra giá trị của A không âm.`),
      choice(6,17,'Vị trí hai đường tròn',
        'Quan sát số điểm chung, sau đó xem điểm chung nằm giữa hai tâm hay ở ngoài đoạn nối hai tâm.',
        'C',r`Chỉ có một điểm chung A nằm giữa O và O′. Khoảng cách hai tâm là tổng hai bán kính, nên hai đường tròn tiếp xúc ngoài.`),
      choice(7,14,'Góc ở tâm',
        'Xác định đỉnh của góc được đánh dấu. Đỉnh phải trùng tâm chứ không chỉ ở bên trong hình tròn.',
        'A','Ở hình a, hai cạnh góc là các tia OA, OB chung gốc O. Hình b và c có đỉnh trên đường tròn; hình d có đỉnh B khác O.'),
      choice(8,15,'Công thức độ dài cung',
        'Kiểm tra công thức bằng cách thay n = 360. Lúc ấy phải thu được cả chu vi.',
        'B',r`Cung n độ chiếm n/360 của vòng tròn. Độ dài là \(2\pi R\cdot n/360=\pi Rn/180\). Công thức có R² cho đơn vị diện tích, không phải độ dài.`),
    ],'Phần I · Trắc nghiệm'],
    ['1',1.25,[
      q('II.1a',10,'Căn bậc hai và căn bậc ba',
        'Xét dấu từng căn, rồi mới xử lí dấu trừ đứng giữa chúng.',
        r`<p>\(\sqrt{45^2}=|45|=45\), còn \(\sqrt[3]{-5^3}=-5\). Trừ một số âm là cộng số đối, nên kết quả bằng <strong>45 − (−5) = 50</strong>.</p>`),
      q('II.1b',8,'Đưa về cùng căn bậc hai',
        'Viết 48 thành 16 × 3. Đưa căn 3 ở mẫu lên tử bằng cách nhân cả tử và mẫu với căn 3.',
        r`<p>Đổi từng phần trước:</p>
          \[\begin{aligned}3\sqrt{48}&=12\sqrt3,\\\frac{12}{\sqrt3}&=4\sqrt3,\\6\sqrt{\frac13}&=\frac6{\sqrt3}=2\sqrt3.\end{aligned}\]
          <p>Giữ dấu trừ trước phần thứ hai: \((12-4+2)\sqrt3=\boxed{10\sqrt3}\).</p>`),
      q('II.1c',9,'Dấu giá trị tuyệt đối và mẫu âm',
        'So sánh √3 với 2√2 bằng cách bình phương. Sau đó nhân với liên hợp, chú ý dấu trừ trước phân số.',
        r`<p>Vì 3 &lt; 8 nên \(\sqrt3\lt2\sqrt2\). Phần đầu là \(2|\sqrt3-2\sqrt2|=4\sqrt2-2\sqrt3\).</p>
          <p>Mẫu liên hợp cho hiệu 2 − 3 = −1:</p>
          \[\begin{aligned}-\frac2{\sqrt2-\sqrt3}&=-\frac{2(\sqrt2+\sqrt3)}{2-3}\\&=2\sqrt2+2\sqrt3.\end{aligned}\]
          <p>Hai hạng tử chứa √3 triệt tiêu. Kết quả là <strong>\(6\sqrt2\)</strong>.</p>`),
    ]],
    ['2',1.5,[
      q('II.2a',7,'Miền xác định',
        'Căn không nằm ở mẫu. Có cần loại trường hợp biểu thức dưới căn bằng 0 không?',
        r`<p>\(\sqrt{x-2026}\) xác định khi \(x-2026\ge0\), tức <strong>\(x\ge2026\)</strong>. Tại x = 2026, căn bằng 0 nên vẫn nhận.</p>`),
      q('II.2b',7,'Dùng giả thiết x ≥ 1',
        'Sắp xếp tam thức dưới căn đầu theo lũy thừa giảm dần. Viết cả hai căn dưới dạng giá trị tuyệt đối.',
        r`<p>Vì \(1-2x+x^2=(x-1)^2\), ta có \(B=|x-1|-|x|\). Khi x ≥ 1, cả x − 1 và x không âm. Vậy \(B=x-1-x=\boxed{-1}\).</p>
          <p>Thử tại biên x = 1: 0 − 1 = −1. Hiệu hai căn không nhất thiết không âm.</p>`),
      q('II.2c',7,'Diện tích và hàng rào',
        'Chiều dài cạnh là nghiệm dương của phương trình diện tích. Hàng rào đo theo chu vi, không đo theo mét vuông.',
        r`<p>Gọi a là độ dài một cạnh tính theo mét. Vì a dương và a² = 400, ta có \(a=\sqrt{400}=20\). Vậy <strong>mỗi cạnh dài 20 m</strong>, cần <strong>80 m hàng rào</strong> để quây đủ bốn cạnh.</p>`),
    ]],
    ['3',1,[
      q('II.3',3,'Bài toán cổ chia hồng',
        'Viết hai cách đếm cùng số trái. Lần đầu còn dư trái; lần sau bớt đi một người được nhận.',
        r`<p>Gọi x là số em và y là số trái hồng, đều nguyên dương. Chia mỗi em 5 trái rồi còn dư 5 cho y = 5x + 5. Chia mỗi em 6 trái nhưng một em không nhận thì chỉ có x − 1 em nhận đủ:</p>
          \[\begin{cases}y=5x+5,\\y=6(x-1).\end{cases}\]
          <p>Do đó 5x + 5 = 6x − 6, suy ra x = 11 và y = 60. Vậy có <strong>11 em và 60 trái hồng</strong>.</p>
          <p>Thử lại: 11 em nhận 5 trái hết 55, còn 5; nếu chia 6 trái thì vừa hết cho 10 em và còn một em chưa nhận.</p>`),
    ]],
    ['4',1,[
      q('II.4a',6,'Bất phương trình có ngoặc',
        'Phân phối 5 vào cả hai hạng tử. Chuyển phần chứa x sang phải để tránh chia cho hệ số âm.',
        r`<p>Từ \(2x-5\lt5x+10\), trừ 2x và trừ 10 ở cả hai vế được \(-15\lt3x\). Chia cho 3 suy ra <strong>\(x&gt;-5\)</strong>.</p>
          <p>Không nhận −5 vì tại đó hai vế cùng bằng −15 mà đề dùng dấu nhỏ hơn nghiêm ngặt.</p>`),
      q('II.4b',6,'Chi phí cố định và khoản dự phòng',
        'Tính 7% của cả ngân sách trước khi trừ phí chuẩn bị. Muốn chứng minh tối đa, thử thêm một món.',
        r`<p>Tính theo nghìn đồng. Phải giữ lại 7% × 500 = 35, nên chỉ được chi 465. Với n là số món trang trí nguyên không âm:</p>
          \[\begin{aligned}83+18n&\le465,\\18n&\le382.\end{aligned}\]
          <p>Vì 382 : 18 = 21 dư 4, lớp làm tối đa <strong>21 món</strong>. Khi đó chi 461 nghìn, còn 39 nghìn. Làm 22 món sẽ chi 479 nghìn, chỉ còn 21 nghìn, không đủ khoản dự phòng.</p>`),
    ]],
    ['5',1,[
      q('II.5a',11,'Góc phụ nhau và góc đặc biệt',
        'So sánh cos 35° và sin 55° trước khi dùng máy tính. Dấu nhân với −1 ảnh hưởng thế nào đến tổng?',
        r`<p>Vì \(\cos35^\circ=\sin55^\circ\), hai bình phương đầu trái dấu nên triệt tiêu. Còn lại:</p>
          \[-\frac{\tan45^\circ}{\cot60^\circ}=-\frac{1}{1/\sqrt3}=\boxed{-\sqrt3}.\]
          <p>Dấu trừ trước thương vẫn còn vì cả hai tỉ số lượng giác đều dương.</p>`),
      q('II.5b',12,'Hai trụ điện cao bằng nhau',
        'Đặt chiều cao chung là h. Biểu diễn EA và EB theo h. E nằm giữa hai chân trụ nên hai khoảng cách có tổng bằng bao nhiêu?',
        r`${towers()}<p>Gọi AC = BD = h (m). Từ hai tam giác vuông, ta có \(EA=h/\tan25^\circ\), \(EB=h/\tan55^\circ\). Vì E ở giữa A, B:</p>
          \[h(\cot25^\circ+\cot55^\circ)=120.\]
          <p>Chia 120 cho tổng hai cotang, được h ≈ 42,18350 m. Đề yêu cầu làm tròn đến <em>hàng chục</em>, không phải hàng phần mười, nên chiều cao mỗi trụ khoảng <strong>40 m</strong>.</p>
          <p>Kiểm tra với h chưa làm tròn: EA ≈ 90,46 m, EB ≈ 29,54 m, tổng 120 m.</p>`),
    ]],
    ['6',2.25,[
      q('II.6a',16,'Đối xứng qua đường tâm',
        'OA vuông góc dây MN. Dùng điều đó để so sánh hai tam giác có cạnh chung AO.',
        r`${construction('a')}<p>OA đi qua tâm O và vuông góc dây MN tại H, nên H là trung điểm MN. A nằm trên đường trung trực của MN, do đó AM = AN.</p>
          <p>Hai tam giác AOM và AON có AO chung, OM = ON = R và AM = AN, nên bằng nhau theo cạnh – cạnh – cạnh. Suy ra <strong>\(\angle AOM=\angle AON\)</strong>.</p>
          <p>Vì AM là tiếp tuyến nên góc AMO vuông. Góc ANO tương ứng cũng vuông. N nằm trên đường tròn và AN vuông góc ON tại N nên <strong>AN là tiếp tuyến</strong>.</p>`),
      q('II.6b',12,'Độ dài dây và diện tích tam giác',
        'Viết cos của góc AOM theo OM và OA. Trong tam giác vuông OHM, tìm OH và HM. Đoạn nào là chiều cao của tam giác AMN?',
        r`${construction('b')}<p>Riêng ý này AO = 2R, nên \(\cos\angle AOM=OM/OA=1/2\). Vậy góc AOM bằng 60°. Vì H nằm giữa O và A, trong tam giác OHM vuông tại H:</p>
          \[OH=\frac R2,\qquad HM=\frac{R\sqrt3}{2}.\]
          <p>Do H là trung điểm MN nên <strong>\(MN=R\sqrt3\)</strong>. Chiều cao từ A đến MN là \(AH=2R-R/2=3R/2\), không phải OH.</p>
          \[S_{AMN}=\frac{MN\cdot AH}2=\boxed{\frac{3\sqrt3}{4}R^2}.\]`),
      q('II.6c',14,'Chứng minh Q, H, P thẳng hàng',
        'Vì MP là đường kính, PQ vuông góc MI. Muốn chứng minh PH cũng vuông góc MI, hãy so hai tam giác vuông MHI và PNH. Không cần dùng AO = 2R.',
        r`${construction('c')}<p><strong>1. Ghép hai trung điểm.</strong> Trong tam giác MNP, H là trung điểm MN, O là trung điểm MP. Do đó \(PN\parallel OH\) và \(PN=2OH\). Theo đề, \(HI=AH/2\).</p>
          <p><strong>2. Tìm hai cặp cạnh tỉ lệ.</strong> Trong tam giác AMO vuông tại M, MH là đường cao tới cạnh huyền. Hai tam giác MHA và OHM đồng dạng vì cùng vuông tại H và góc MAH bằng góc OMH (cùng phụ với góc AMH). Vậy \(MH^2=AH\cdot OH\).</p>
          <p>Do HN = HM, ta có:</p>
          \[\begin{aligned}HI\cdot PN&=\tfrac{AH}{2}\cdot 2OH\\&=MH\cdot HN.\end{aligned}\]
          <p>Suy ra \(MH/PN=HI/NH\). Hai tam giác MHI và PNH vuông lần lượt ở H, N nên đồng dạng theo cạnh – góc – cạnh. Vì thế \(\angle HMI=\angle NPH\).</p>
          <p><strong>3. Chuyển sang vuông góc.</strong> Kéo dài PH qua H, cắt MI tại X. Tia HX nằm trong góc vuông MHI vì P ở phía đối diện M qua AO và phía đối diện I qua MN. Do \(HI\parallel PN\), ta có \(\angle IHX=\angle NPH=\angle HMI\). Trong tam giác MHX, hai góc ở M và H có tổng 90°, nên \(PH\perp MI\).</p>
          <p>Mặt khác, Q thuộc đường tròn đường kính MP nên \(MQ\perp PQ\). Vì M, I, Q thẳng hàng, hai đường PH và PQ cùng đi qua P và cùng vuông góc MI. Chúng trùng nhau. Vậy <strong>Q, H, P thẳng hàng</strong>.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu công viên hình vuông có diện tích 625 m² và dành lối vào 3 m không rào, cần bao nhiêu mét rào?', 'Cạnh dài 25 m nên chu vi là 100 m. Trừ lối vào còn 97 m.'],
    ['Giữ 500 nghìn và phí 83 nghìn nhưng phải dự phòng 10%. Tối đa làm mấy món giá 18 nghìn?', 'Còn 450 − 83 = 367 nghìn để làm đồ. 20 món cần 360 nghìn, 21 món cần 378 nghìn, nên tối đa 20 món.'],
    ['Vẫn AO = 2R, lấy R = 4 cm. Tính độ dài MN và diện tích AMN.',r`Thay R = 4 được \(MN=4\sqrt3\) cm, \(AH=6\) cm, diện tích \(12\sqrt3\) cm².`],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
