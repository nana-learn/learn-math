// Nationwide #22, Nguyễn Hữu Thọ. Follow the year variable and the shaded
// region as printed. No official solutions accompany the two images.
const G9_NGUYEN_HUU_THO = (() => {
  const r=String.raw;
  const text=(x,y,label)=>`<text x="${x}" y="${y}" text-anchor="middle">${label}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function ornament() {
    const corners=[[60,40],[260,40],[260,240],[60,240]];
    return diagram(274,'Bốn cung nối các trung điểm kề nhau. Mỗi góc trắng là một phần tư hình tròn tâm ở đỉnh hình vuông, bán kính bằng nửa cạnh.',
      path('M60 40H260V240H60Z')
      +path('M160 40A100 100 0 0 0 260 140A100 100 0 0 0 160 240A100 100 0 0 0 60 140A100 100 0 0 0 160 40Z','#096f70','#c7ebe6')
      +corners.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" class="dot"/>`).join('')
      +path('M60 40H160 M60 40V140','#9b451c')+text(110,27,'15 cm')+text(31,96,'15 cm')+text(160,262,'30 cm')+text(160,145,'Hoa văn'));
  }
  function flag() {
    const top=167-180*Math.tan(Math.PI/5);
    return diagram(238,'O là điểm ngắm, B cùng độ cao với O. Đoạn AB chỉ là phần cột phía trên giác kế, còn AD mới là chiều cao toàn cột.',
      path(`M23 197H299 M67 197V167L247 ${top}V197`)+`<path class="guide" d="M67 167H247"/>`
      +path(`M247 ${top}l31 10-31 10Z`,'#9b451c','#ffdb9c')+path('M235 167V155H247 M99 167A32 32 0 0 0 92.889 148.191','#096f70')
      +text(52,163,'O')+text(67,218,'C')+text(247,218,'D')+text(260,171,'B')+text(243,top-12,'A')+text(122,153,'36°')+text(156,218,'9 m')+text(38,187,'1,5 m'));
  }
  function construction(step) {
    const p={A:[104,213],S:[104,33],C:[194,123],I:[176,177],B:[284,213],O:[194,213],P:[104,123]};
    const labels={A:[91,230],B:[299,221],S:[100,21],I:[162,190],C:[209,115],O:[205,232]};
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const captions=[
      'Đường tròn tâm O có đường kính AB. Nét đứt là đường tròn thứ hai, tâm P, đường kính AS. Hai góc ACS và AIS cùng vuông.',
      'SA = AB. Trong tam giác vuông cân SAB, AC vừa là đường cao vừa là trung tuyến, nên C là trung điểm SB.',
      'Hai tam giác SIC và SOC có chung đường cao từ C tới SO. Diện tích phần vàng so với toàn tam giác SOC bằng SI/SO.',
    ];
    let drawing=`<circle cx="194" cy="213" r="90" fill="none" stroke="#73898e" stroke-width="1.6"/>`;
    if (!step) {
      labels.P=[88,129];
      drawing+=`<circle cx="104" cy="123" r="90" class="guide"/>`;
    }
    if (step===2) drawing+=path(line('SOCS'),'#096f70','#d6eee7')+path(line('SICS'),'#9b451c','#ffdb9c');
    drawing+=path(line('ASBA')+' '+line('SO'))+path(line('AC')+' '+line('AI'),'#096f70')
      +path('M104 201H116V213 M186 131L194 139 202 131 M171 167l-10 5 5 10');
    if (step===1) drawing+=path('M143 84l12 -12 M233 174l12 -12','#9b451c');
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>`+text(u,v,name);
    }
    return diagram(318,captions[step],drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',4,'Phương trình tích',
        'Mỗi ngoặc có thể bằng 0. Tách hai trường hợp trước khi chia.',
        r`<p>Vì \((2x-5)(x+4)=0\), ta có \(2x-5=0\) hoặc \(x+4=0\). Do đó <strong>\(x=5/2\) hoặc \(x=-4\)</strong>.</p><p>Thay từng nghiệm: lần lượt ngoặc đầu và ngoặc sau bằng 0. Không chia cho x + 4 vì sẽ mất nghiệm −4.</p>`),
      q('1b',6,'Bất phương trình với hai mẫu số',
        'Nhân cả hai vế với 6, kể cả số 1 đứng riêng. Vì sao không phải đổi chiều bất phương trình?',
        r`<p>Vì 6 dương, ta giữ chiều dấu. Khử mẫu được:</p>
          \[\begin{aligned}2(4x-1)+6&\le3(3x+1),\\8x+4&\le9x+3,\\1&\le x.\end{aligned}\]
          <p>Vậy <strong>\(x\ge1\)</strong>. Tại x = 1, hai vế ban đầu cùng bằng 2, nên nhận điểm biên.</p>`),
    ]],
    ['2',2,[
      q('2a',9,'Nhận ra hai bình phương',
        'Viết 21 thành 16 + 5. Hạng tử −8√5 là âm hai lần tích của hai số nào?',
        r`<p>Vì \(21-8\sqrt5=(4-\sqrt5)^2\), căn đầu là \(|4-\sqrt5|\). Căn sau là \(|\sqrt5-1|\).</p>
          <p>Ta có \(1\lt\sqrt5\lt4\), nên cả hai biểu thức trong dấu giá trị tuyệt đối đều dương. Tổng bằng \(4-\sqrt5+\sqrt5-1=\boxed{3}\).</p>`),
      q('2b',7,'Thay đúng biến năm trong công thức',
        'Đọc lại khoảng giá trị của x trong ảnh. x là năm theo lịch hay số năm đã trôi qua kể từ mốc 1980?',
        r`<p>Đề in x chạy từ 1980 đến 2000, nên dùng x = 1990 trong mô hình:</p>
          \[\begin{aligned}y&=\sqrt{22\cdot1990+180}\\&=\sqrt{43\,960}\\&\approx209{,}67.\end{aligned}\]
          <p>Theo công thức, trung bình mỗi người tiêu thụ <strong>\(\sqrt{43\,960}\) pound táo</strong> trong năm đó. Đề không yêu cầu làm tròn, nên giữ được dạng căn.</p>
          <p><strong>Vì sao không thay 10?</strong> Nếu gọi t là số năm kể từ 1980 thì x = 1980 + t. Phải thay cả biểu thức ấy vào công thức; t = 10 vẫn ứng với x = 1990.</p>`),
    ]],
    ['3',1,[
      q('3',3,'Đếm thí sinh và số tờ giấy',
        'Tách nhóm đã biết số thí sinh ra trước. Khi bỏ nhóm này phải trừ bao nhiêu người và bao nhiêu tờ?',
        r`<p>Hiểu câu cuối là có đúng 3 thí sinh dùng 3 tờ mỗi người, không ai dùng nhiều hơn. Nhóm này dùng 9 tờ. Còn 21 thí sinh và 33 tờ.</p>
          <p>Gọi x, y lần lượt là số thí sinh dùng một tờ, hai tờ. Hai số nguyên không âm thỏa:</p>
          \[\begin{cases}x+y=21,\\x+2y=33.\end{cases}\]
          <p>Trừ dòng đầu khỏi dòng sau, được y = 12. Suy ra x = 9. Vậy <strong>9 thí sinh dùng 1 tờ, 12 thí sinh dùng 2 tờ</strong>.</p>
          <p>Kiểm tra: 9 + 12 + 3 = 24 thí sinh, và 9 + 24 + 9 = 42 tờ. Nếu chỉ biết mỗi người dùng tối đa 3 tờ, không biết số người dùng đúng 3 tờ, thì không đủ dữ kiện để xác định duy nhất hai nhóm.</p>`),
    ]],
    ['4',1,[
      q('4',15,'Tách phần hoa văn khỏi bốn góc',
        'Nhìn hai đầu của từng cung. Từ đỉnh hình vuông tới hai trung điểm kề đỉnh đó có những độ dài và góc nào?',
        r`${ornament()}<p>Theo vùng tô trong hình, bốn trung điểm là các <em>đầu mút cung</em>. Tâm của mỗi phần tư hình tròn trắng là một đỉnh hình vuông, vì hai đoạn từ đỉnh đó tới hai trung điểm đều dài 15 cm và vuông góc nhau.</p>
          <p>Bốn góc trắng ghép thành một hình tròn bán kính 15 cm. Lấy diện tích hình vuông trừ phần trắng, dùng π ≈ 3,14 như đề:</p>
          \[\begin{aligned}S&=30^2-\pi\cdot15^2\\&\approx900-3{,}14\cdot225\\&=193{,}5\ \text{cm}^2.\end{aligned}\]
          <p>Vậy cần khoảng <strong>193,5 cm²</strong> kim loại cho phần tô màu. Nếu lấy trung điểm làm tâm thì các cung không tạo ra vùng tô như trong ảnh đề.</p>`),
    ]],
    ['5',1,[
      q('5',12,'Chiều cao cột cờ',
        'Kẻ đường ngang qua điểm ngắm O. Tỉ số tang giúp tìm phần cột nào? Còn đoạn nào từ tầm mắt xuống mặt đất?',
        r`${flag()}<p>Trên nền ngang, OB = CD = 9 m và BD = OC = 1,5 m. Tam giác OBA vuông tại B nên \(\tan36^\circ=AB/OB\).</p>
          \[\begin{aligned}AD&=AB+BD\\&=9\tan36^\circ+1{,}5\\&\approx8{,}03888\ \text{m}.\end{aligned}\]
          <p>Làm tròn đến hàng phần trăm, cột cờ cao <strong>8,04 m</strong>. Kết quả khoảng 6,54 m chỉ là phần AB phía trên đường ngắm ngang.</p>`),
    ]],
    ['6',3,[
      q('6a',13,'Nhận ra hai đường tròn khác nhau',
        'C nằm trên đường tròn đường kính AB. Hãy tìm thêm hai góc vuông cùng nhìn đoạn AS, một góc ở C và một góc ở I.',
        r`${construction(0)}<p>Hiểu C là giao điểm thứ hai của SB với đường tròn, khác B. Vì AB là đường kính, \(\angle ACB=90^\circ\). Có thể nối OC và dùng hai tam giác cân OAC, OBC: hai góc tại C cộng lại bằng tổng hai góc tại A và B. Vậy <strong>ABC vuông tại C</strong>.</p>
          <p>S, C, B thẳng hàng nên \(AC\perp SC\). Mặt khác \(AI\perp SI\) theo giả thiết. Hai tam giác ACS và AIS đều vuông, có chung cạnh huyền AS.</p>
          <p>Gọi P là trung điểm AS. Tính chất trung tuyến ứng với cạnh huyền cho \(PA=PS=PC=PI=AS/2\). Do đó <strong>A, S, C, I cùng thuộc đường tròn tâm P, bán kính R</strong>. Tâm là P chứ không phải O.</p>`),
      q('6b',16,'Tích hai đoạn và hai góc bằng nhau',
        'Dùng SA = AB để nhận dạng tam giác SAB. Trong tam giác này, đường cao AC có đồng thời là trung tuyến và tia phân giác không?',
        r`${construction(1)}<p>SA là tiếp tuyến tại A nên \(SA\perp AB\). Lại có SA = 2R = AB. Vậy tam giác SAB vuông cân tại A. Đường cao AC xuống SB cũng là trung tuyến và phân giác.</p>
          <p><strong>Tích hai đoạn.</strong> Vì \(SC=SB/2\) và \(SB^2=SA^2+AB^2=2SA^2\), ta có:</p>
          \[SB\cdot SC=\frac{SB^2}{2}=SA^2.\]
          <p><strong>So sánh góc.</strong> I nằm trên đoạn SO trong tam giác SAB nên I và A ở cùng phía đối với đường thẳng SC. Trên đường tròn đường kính AS, hai góc SIC và SAC cùng chắn cung SC. Do AC chia đôi góc vuông SAB nên góc SAC bằng 45°. Góc ABC cũng bằng 45° vì C nằm trên BS. Vậy <strong>\(\angle SIC=\angle ABC\)</strong>.</p>`),
      q('6c',12,'So diện tích thay vì tính trực tiếp IC',
        'Bắt đầu từ tam giác SOB. Vì C là trung điểm SB, có thể tính phần diện tích nào ngay? Tiếp theo, so SI với SO.',
        r`${construction(2)}<p><strong>1. Diện tích tam giác SOC.</strong> Đáy OB = R. Chiều cao từ S tới đường thẳng OB bằng SA = 2R, dù chân A nằm ngoài đoạn OB. Vậy diện tích SOB bằng R². C là trung điểm SB, nên tam giác SOC có diện tích R²/2.</p>
          <p><strong>2. Tìm tỉ số hai đáy.</strong> Tam giác SAO vuông ở A, có \(SO^2=SA^2+AO^2=5R^2\). Viết cos của góc ASO trong các tam giác SIA và SAO:</p>
          \[\frac{SI}{SA}=\frac{SA}{SO}.\]
          <p>Suy ra \(SI/SO=SA^2/SO^2=4/5\).</p>
          <p><strong>3. Cùng chiều cao từ C.</strong> Hai đáy SI, SO nằm trên cùng đường thẳng. Diện tích thay đổi theo tỉ số đáy:</p>
          \[S_{SIC}=\frac45\cdot\frac{R^2}2=\boxed{\frac{2R^2}{5}}.\]
          <p>Phần vàng nhỏ hơn tam giác SOC và có đơn vị diện tích, đúng như hình.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu vẫn có 24 thí sinh, đúng 3 bạn dùng 3 tờ và tổng thu được 44 tờ, mấy bạn dùng 2 tờ?', 'Còn 21 bạn dùng 35 tờ. Sau khi mỗi bạn nhận một tờ, có 14 tờ bổ sung, tức 14 bạn dùng 2 tờ.'],
    ['Khung vuông cạnh 20 cm có hoa văn tương tự. Dùng π ≈ 3,14, phần tô rộng bao nhiêu?', '400 − 3,14 × 10² = 86 cm². Tỉ số diện tích bằng (20/30)² = 4/9 so với hình gốc.'],
    ['Ở Bài 6, nếu R = 5 cm thì diện tích SIC và phần còn lại của tam giác SOC là bao nhiêu?', 'SIC bằng 2 × 25 : 5 = 10 cm². SOC bằng 12,5 cm², còn lại 2,5 cm².'],
  ];
  return {groups,drills};
})();
