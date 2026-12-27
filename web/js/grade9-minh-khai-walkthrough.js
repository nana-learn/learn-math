// Nationwide #21. Minh Khai, Đề chẵn, 29/12/2025. No marking key attached.
const G9_MINH_KHAI = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function tower() {
    const angle=n=>n*Math.PI/180;
    const P=[93,159],Q=[93,237.4];
    const gap=(Q[1]-P[1])*Math.tan(angle(55));
    const T=[P[0]+gap,P[1]], H=[T[0],Q[1]], A=[T[0],T[1]-gap*Math.tan(angle(50))];
    const rays=`M${A}L${P} ${H}`;
    return diagram(269,'P là điểm quan sát trên tòa nhà, Q là chân tòa nhà. Góc 55° tính từ phương thẳng đứng PQ, còn 50° tính từ phương ngang PT.',
      path(`M38 ${Q[1]}V159H93V${Q[1]}Z`,'#74828c','#eff5f5')+path(`M24 ${H[1]}H278 M${A}L${H}`)
      +path(rays,'#096f70')+`<path d="M${P}L${T}" class="guide"/>`
      +path(`M${P[0]+22} 159A22 22 0 0 0 ${P[0]+22*Math.cos(angle(50))} ${P[1]-22*Math.sin(angle(50))} M93 181A22 22 0 0 0 ${93+22*Math.sin(angle(55))} ${159+22*Math.cos(angle(55))}`,'#9b451c')
      +path(`M93 ${Q[1]-10}h10v10 M${T[0]-10} 159v-10h10`)
      +text(80,149,'P')+text(91,256,'Q')+text(H[0],256,'H')+text(A[0]+14,A[1]+4,'A')+text(T[0]+15,164,'T')
      +text(64,204,'28 m')+text(140,142,'50°')+text(114,205,'55°'));
  }
  function geometry(step) {
    const radius=94, distance=172, theta=20*Math.PI/180;
    const mn=distance*Math.cos(theta), on=distance*Math.sin(theta);
    const half=Math.sqrt(radius*radius-on*on);
    const ray=t=>[20+t*Math.cos(theta),138-t*Math.sin(theta)];
    const x=192-radius*radius/distance, y=radius*Math.sqrt(1-(radius/distance)**2);
    const p={M:[20,138],O:[192,138],A:[x,138-y],B:[x,138+y],H:[x,138],P:[106,138],C:ray(mn-half),D:ray(mn+half),N:ray(mn)};
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const labels=[
      {M:[11,159],O:[207,145],A:[137,43],B:[137,240],P:[106,160]},
      {M:[11,159],O:[207,155],A:[135,42],B:[139,240],H:[145,158],C:[97,99],D:[252,47],N:[172,68]},
      {M:[11,159],O:[207,153],H:[139,158],C:[99,94],D:[252,47]},
    ][step];
    const caption=[
      'Đường tròn nét đứt có đường kính MO và tâm P. Đường tròn ban đầu có tâm O và đi qua hai tiếp điểm A, B.',
      'H là giao điểm MO với AB. N là trung điểm CD; trên cát tuyến, các điểm theo thứ tự M, C, N, D.',
      'Hai tam giác MHC và MDO có chung góc ở M. Đọc thứ tự đỉnh tương ứng M với M, H với D và C với O.',
    ][step];
    let drawing=`<circle cx="192" cy="138" r="94" fill="none" stroke="#697c8a" stroke-width="1.6"/>`;
    if (step===0) drawing+=`<circle cx="106" cy="138" r="86" class="guide"/>`+path(line('MAOBM')+' '+line('MO'));
    if (step===1) drawing+=path(line('MAOBM')+' '+line('MO')+' '+line('AB'))+path(line('MD'),'#096f70')
      +path(line('ON')+' '+line('OC'),'#9b451c')+path(`M${x} 149h11v-11`);
    if (step===2) drawing+=path(line('MDO')+'Z','#096f70','#e1f1eb')+path(line('MHC')+'Z','#9b451c','#ffe1b8');
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [cx,cy]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${cx}" cy="${cy}" r="2.5"/>`+text(u,v,name);
    }
    return diagram(255,caption,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const choice=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',3,[
      choice(1,1,'Nhận biết một nghiệm',
        'Thay số thứ nhất vào x và số thứ hai vào y. Giữ dấu âm khi nhân.',
        'D',r`Tại \((4;-3)\), ta có \(5\cdot4+4(-3)=20-12=8\). Ba cặp A, B, C lần lượt cho −6, −5 và 19,5 nên không thỏa.`),
      choice(2,2,'Trừ hai phương trình',
        'Hai hệ số của x có gì giống nhau? Phép trừ phải thực hiện ở cả hai vế.',
        'D',r`Trừ (2) khỏi (1): \((2x-2x)+(3y-2y)=7-4\). Do đó y = 3. Nếu giải tiếp thì x = −1; thay lại thỏa cả hai dòng.`),
      choice(3,6,'Xác định điểm biên',
        'Chuyển các hạng tử chứa x về phải để không phải chia cho số âm. Viết điểm biên ở dạng tối giản.',
        'A',r`Từ \(-x-3&gt;-10+2x\) suy ra \(7&gt;3x\), tức \(x\lt7/3\). Theo quy ước phân số tối giản, mẫu dương, \(a+b=7+3=10\). Đề không nói rõ quy ước này; nếu cho phép 14/6 thì tổng tử và mẫu sẽ thay đổi.`),
      choice(4,7,'Từ căn bậc hai tìm số ban đầu',
        'Cần tìm số có hai căn đã cho. Thử bình phương từng căn.',
        'A',r`Cả \((2/3)^2\) và \((-2/3)^2\) đều bằng 4/9. Phân biệt hai căn bậc hai với căn bậc hai số học không âm.`),
      choice(5,7,'Điều kiện của căn ở mẫu',
        'Điều kiện để khai căn đã đủ để thực hiện phép chia chưa? Kiểm tra x = 1.',
        'B',r`\(\sqrt{x-1}\) có nghĩa khi \(x-1\ge0\), nhưng nằm ở mẫu nên còn phải khác 0. Vì thế \(x&gt;1\), không nhận x = 1.`),
      choice(6,8,'Nhân hai căn',
        'Đưa tích hai số dưới cùng một dấu căn trước. Hệ số 2 vẫn ở ngoài.',
        'B',r`\(2\sqrt3\sqrt{12}-\sqrt{64}=2\sqrt{36}-8=12-8=4\).`),
      choice(7,7,'Dấu của a − 5',
        'Căn của một bình phương cho giá trị tuyệt đối. Dùng giả thiết a không vượt quá 5.',
        'A',r`\(\sqrt{a^4}=a^2\), còn \(\sqrt{(a-5)^2}=|a-5|=5-a\) vì \(a\le5\). Tích là \(a^2(5-a)\), luôn không âm.`),
      choice(8,9,'Khử mẫu dưới căn',
        'Nhân cả tử và mẫu dưới căn với 5 để mẫu thành một số chính phương.',
        'A',r`\(\sqrt{9/5}=\sqrt{45/25}=3\sqrt5/5\). Bình phương kết quả thu lại 9/5.`),
      choice(9,11,'Cạnh kề và cạnh đối',
        'Tam giác vuông tại B. Với góc A, xác định vai trò của a = BC và c = AB.',
        'C',r`BC đối diện góc A, AB là cạnh kề. Do đó \(\tan43^\circ=a/c\), suy ra \(a=c\tan43^\circ\).`),
      choice(10,11,'Tìm cạnh còn thiếu trước khi tính tang',
        'Vì góc A vuông, BC là cạnh huyền. Tính AB bằng định lí Pythagore.',
        'D',r`\(AB=\sqrt{9^2-5^2}=\sqrt{56}\) cm. Suy ra \(\tan C=AB/AC=\sqrt{56}/5\approx1{,}49666\). Đến một chữ số thập phân được 1,5.`),
      q('I.11',12,'Chiều cao cột điện',
        'Đọc góc 55° sát phương thẳng đứng của nhà. Cần tìm khoảng cách ngang trước rồi cộng chiều cao phần cột phía trên với 28 m.',
        r`${tower()}<p><strong>B.</strong> Gọi P, Q, T như hình. Tứ giác PQHT là hình chữ nhật, nên QH = PT và TH = PQ = 28 m.</p>
          <p>Trong tam giác PQH vuông tại Q, \(\tan55^\circ=QH/PQ\). Vậy khoảng cách ngang là \(PT=28\tan55^\circ\). Trong tam giác PTA vuông tại T, \(AT=PT\tan50^\circ\).</p>
          \[\begin{aligned}AH&=28+AT\\&=28+28\tan55^\circ\tan50^\circ\\&\approx75{,}6560\ \text{m}.\end{aligned}\]
          <p>Đến hàng phần trăm được <strong>75,66 m</strong>. Kết quả 47,66 m chỉ là AT, chưa tính phần dưới đường ngang.</p>`),
      choice(12,16,'Đường thẳng và đường tròn',
        'So sánh khoảng cách vuông góc từ tâm tới đường thẳng với bán kính.',
        'B',r`Khoảng cách OH = 5 cm lớn hơn bán kính 3 cm. Ngay cả điểm gần O nhất trên đường thẳng cũng ở ngoài đường tròn, nên không có điểm chung.`),
    ],'Phần I · Trắc nghiệm'],
    ['13',1.5,[
      q('13.1',2,'Giải hệ phương trình',
        'Hai phương trình có cùng 3x. Trừ dòng thứ hai khỏi dòng thứ nhất, lưu ý phải trừ cả số âm.',
        r`<p>Từ \(3x+6y=-9\) và \(3x+4y=-5\) được \(2y=-9-(-5)=-4\), suy ra y = −2. Thế vào dòng thứ hai: \(3x-8=-5\), nên x = 1.</p>
          <p>Vậy nghiệm là <strong>(1; −2)</strong>. Hai vế trái khi thay số lần lượt là 3 − 12 = −9 và 3 − 8 = −5.</p>`),
      q('13.2a',4,'Đưa về phương trình tích',
        'Hai hạng tử cuối có thể viết thành số đối của ngoặc nào? Không cần khai triển số 2026.',
        r`<p>Vì \(-x+2026=-(x-2026)\), đặt nhân tử chung được \((x-2026)(2x-1)=0\). Một trong hai nhân tử phải bằng 0, nên <strong>\(x=2026\) hoặc \(x=1/2\)</strong>.</p>`),
      q('13.2b',4,'Điều kiện và mẫu chung',
        'Nhân thử hai mẫu bậc nhất rồi so với mẫu đầu tiên. Ghi điều kiện trước khi khử mẫu.',
        r`<p>\(2x^2-3x-14=(2x-7)(x+2)\). Loại x = 7/2 và x = −2. Nhân hai vế với mẫu chung:</p>
          \[\begin{aligned}1-3(x+2)&=4(2x-7),\\-3x-5&=8x-28,\\11x&=23.\end{aligned}\]
          <p>Vậy <strong>\(x=23/11\)</strong>. Giá trị này không làm mẫu nào bằng 0 và cho hai vế sau khử mẫu cùng bằng −124/11.</p>`),
    ]],
    ['14',1.5,[
      q('14.1',9,'Đặt ẩn phụ rồi quy đồng',
        'Đặt t = √x. Mẫu của phân thức thứ ba là tích của hai mẫu trước. Xử lí cả ngoặc trước khi thực hiện phép chia.',
        r`<p>Đặt \(t=\sqrt x\), với \(t\ge0\), \(t\ne1\). Ta có \(t^2+t-2=(t-1)(t+2)\). Số chia \((t+1)/(t+3)\) dương, nên được phép đảo.</p>
          <p>Quy đồng ba phân thức trong ngoặc. Tử chung là:</p>
          \[\begin{aligned}&t(t+2)+(t-1)-3t\\&=t^2-1=(t-1)(t+1).\end{aligned}\]
          <p>Khử t − 1 còn (t + 1)/(t + 2). Nhân với nghịch đảo của số chia:</p>
          \[A=\frac{t+1}{t+2}\cdot\frac{t+3}{t+1}=\frac{t+3}{t+2}.\]
          <p>Vậy <strong>\(A=\frac{\sqrt x+3}{\sqrt x+2}\)</strong> với điều kiện ban đầu x ≥ 0, x ≠ 1. Thử x = 0 cho 3/2 ở cả hai dạng.</p>`),
      q('14.2',7,'Thay giá trị có căn lồng nhau',
        'Viết 9 thành 5 + 4. Khi lấy căn của bình phương, so sánh √5 với 2 trước.',
        r`<p>\(9-4\sqrt5=(\sqrt5-2)^2\) và \(2\lt\sqrt5\lt3\), nên \(\sqrt x=\sqrt5-2\) nằm giữa 0 và 1. Giá trị x thỏa điều kiện.</p>
          <p>Thay vào biểu thức đã rút gọn:</p>
          \[A=\frac{\sqrt5+1}{\sqrt5}=\boxed{1+\frac{\sqrt5}{5}}.\]`),
    ]],
    ['15',1,[
      q('15',4,'Hai người làm chung một công việc',
        'Cộng phần việc làm trong một giờ, không cộng hai thời gian làm riêng. Chọn thời gian ngắn hơn làm ẩn.',
        r`<p>Gọi x là số giờ người thứ nhất làm một mình. Người thứ hai cần x + 6 giờ. Cả hai cùng làm nhanh hơn từng người nên x &gt; 4. Trong một giờ, hai người làm chung được 1/4 công việc:</p>
          \[\frac1x+\frac1{x+6}=\frac14.\]
          <p>Nhân cả hai vế với \(4x(x+6)\):</p>
          \[\begin{aligned}4(x+6)+4x&=x(x+6),\\x^2-2x-24&=0,\\(x-6)(x+4)&=0.\end{aligned}\]
          <p>Loại −4, nhận x = 6. Người thứ nhất cần <strong>6 giờ</strong>, người thứ hai cần <strong>12 giờ</strong>. Trong 4 giờ họ làm được 4/6 và 4/12 công việc, tổng đúng bằng 1.</p>`),
    ]],
    ['16',2.5,[
      q('16.1',13,'Xác định tâm và bán kính của đường tròn mới',
        'Nối O với hai tiếp điểm. Hai tam giác vuông có cùng cạnh huyền nào? Lấy trung điểm của cạnh đó.',
        r`${geometry(0)}<p>MA, MB là tiếp tuyến nên \(OA\perp MA\), \(OB\perp MB\). Gọi P là trung điểm MO. Trong hai tam giác vuông MAO, MBO, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền.</p>
          <p>Do đó \(PA=PB=PM=PO=MO/2\). Bốn điểm M, A, O, B cùng thuộc đường tròn <strong>tâm P, bán kính MO/2</strong>.</p>`),
      q('16.2',16,'Đường trung trực và tích hai đoạn cát tuyến',
        'Dùng hai điểm cách đều A và B. Với tích MC nhân MD, viết hai độ dài dưới dạng MN trừ và cộng cùng một đoạn.',
        r`${geometry(1)}<p>Vì MA = MB theo tính chất hai tiếp tuyến và OA = OB = R, M và O cùng nằm trên đường trung trực của AB. Vậy <strong>MO vuông góc AB tại H</strong>.</p>
          <p>N là trung điểm dây CD nên ON vuông góc CD. Theo thứ tự M, C, N, D và NC = ND, ta có:</p>
          \[\begin{aligned}MC\cdot MD&=(MN-NC)\\&\quad\cdot(MN+NC)\\&=MN^2-NC^2.\end{aligned}\]
          <p>Áp dụng Pythagore trong MON và CON: \(MN^2=MO^2-ON^2\), \(NC^2=R^2-ON^2\). Lấy hiệu được \(MO^2-R^2\). Trong tam giác MAO vuông ở A, hiệu đó chính là MA². Vậy <strong>\(MA^2=MC\cdot MD\)</strong>.</p>`),
      q('16.3',11,'Ghép các tỉ số để so sánh hai góc',
        'Viết cos của góc AMO trong hai tam giác vuông. Hãy biến tích ở ý trước thành tỉ số hai cặp cạnh kề góc M.',
        r`${geometry(2)}<p>Vì H là hình chiếu của A lên cạnh huyền MO trong tam giác MAO, H nằm giữa M và O. Hai tam giác vuông MHA và MAO cho:</p>
          \[\frac{MH}{MA}=\cos\angle AMO=\frac{MA}{MO}.\]
          <p>Suy ra \(MH\cdot MO=MA^2=MC\cdot MD\). Chia hai vế cho MD × MO, được \(MH/MD=MC/MO\).</p>
          <p>Hai góc HMC và DMO bằng nhau vì MH cùng tia MO, MC cùng tia MD. Suy ra \(\triangle MHC\sim\triangle MDO\) theo cạnh – góc – cạnh. Hai đỉnh H và D tương ứng nên <strong>\(\angle MHC=\angle MDO\)</strong>.</p>`),
    ]],
    ['17',.5,[
      q('17',5,'Tìm cận dưới cho từng căn',
        'Vì x + y + z cố định, thử chặn căn thứ nhất bằng một bội của x + y. Tại x = y, bội nào cho dấu bằng?',
        r`<p>Đặt \(P=2x^2+xy+2y^2\). Khi x = y &gt; 0, căn thứ nhất bằng \(\sqrt5 x\), gợi ý so sánh với \(\frac{\sqrt5}{2}(x+y)\).</p>
          <p>Để kiểm tra, khai triển hiệu:</p>
          \[\begin{aligned}&4P-5(x+y)^2\\&=3x^2-6xy+3y^2\\&=3(x-y)^2\ge0.\end{aligned}\]
          <p>Hai vế cần so sánh đều không âm, nên \(\sqrt P\ge\frac{\sqrt5}{2}(x+y)\). Làm tương tự cho cặp y, z và cặp z, x.</p>
          <p>Khi cộng ba cận dưới, mỗi biến xuất hiện hai lần. Tổng ba căn vì thế không nhỏ hơn \(\sqrt5(x+y+z)=\sqrt5\).</p>
          <p>Dấu bằng khi và chỉ khi x = y = z. Tổng bằng 1 nên <strong>x = y = z = 1/3</strong>. Khi đó mỗi căn đúng bằng √5/3.</p>`),
    ]],
  ];
  const drills=[
    ['Giữ A ở Câu 14. Tính A tại x = 4 và giải thích vì sao không thay x = 1.', 'Khi x = 4, A = 5/4. Tại 1, mẫu √x − 1 trong biểu thức gốc bằng 0, dù dạng thu gọn vẫn có giá trị.'],
    ['Hai người làm riêng trong 8 giờ và 12 giờ. Làm chung mất bao lâu?', 'Mỗi giờ làm 1/8 + 1/12 = 5/24 công việc. Thời gian là 24/5 giờ, tức 4 giờ 48 phút.'],
    ['Ở Câu 16, biết MO = 10 cm, R = 6 cm, MC = 5 cm. Tìm MD.', 'MA² = 10² − 6² = 64 cm². Từ MC × MD = 64, được MD = 64 : 5 = 12,8 cm. Kiểm tra MD lớn hơn MC.'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
