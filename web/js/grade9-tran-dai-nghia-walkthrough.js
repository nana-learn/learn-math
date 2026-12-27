// Nationwide #27. The school paper is physical page 1. Pages 2–10 are a
// separately credited reference solution, not nine more exam pages.
const G9_TRAN_DAI_NGHIA = (()=>{
  const r=String.raw;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function diagram(h,caption,p,labels,drawing) {
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>${text(u,v,name)}`;
    }
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function field() {
    return diagram(204,'Khi tăng hai kích thước, phần mới gồm hai dải và một ô góc. Chỉ cộng hai dải sẽ bỏ sót ô 2 m × 3 m.',{}, {},
      path('M60 36H226V136H60Z')+path('M226 36H260V136H226Z M60 136H226V184H60Z','#096f70','#c7ebe6')
      +path('M226 136H260V184H226Z','#9b451c','#ffdb9c')+text(140,24,'x')+text(243,24,'2')+text(41,90,'y')+text(41,166,'3')
      +text(143,90,'xy')+text(243,90,'2y')+text(143,166,'3x')+text(243,166,'6'));
  }
  function mountain() {
    const run=deg=>158/Math.tan(deg*Math.PI/180);
    const p={A:[277-run(33),193],B:[277-run(37),193],C:[277,193],D:[277,35]};
    return diagram(249,'Góc nâng từ A là 33°, từ B là 37°. Cùng nhìn đỉnh D nên hai tam giác vuông dùng chung chiều cao CD.',p,
      {A:[p.A[0]-5,210],B:[p.B[0]+5,210],C:[289,208],D:[279,22]},
      path(`M${p.A}L${p.C} ${p.D}Z M265 193V181H277`)+path(`M${p.B}L${p.D}`,'#096f70')
      +text(63,143,'33°')+text(130,166,'37°')+text(296,117,'h')+text(51,235,'550 m'));
  }
  function construction(step) {
    // An acute triangle with AB:AC=2:3. Construct D and E by projection,
    // then intersect their actual line with BC to position M.
    const p={B:[80,176],C:[280,176],O:[180,176],A:[80+200/7,176-600*Math.sqrt(3)/7]};
    const foot=(X,U,V)=>{
      const dx=V[0]-U[0],dy=V[1]-U[1];
      const t=((X[0]-U[0])*dx+(X[1]-U[1])*dy)/(dx*dx+dy*dy);
      return [U[0]+t*dx,U[1]+t*dy];
    };
    p.D=foot(p.B,p.A,p.C);p.E=foot(p.C,p.A,p.B);
    function atX(U,V,x) {return [x,U[1]+(V[1]-U[1])*(x-U[0])/(V[0]-U[0])];}
    p.H=atX(p.B,p.D,p.A[0]);
    p.M=[p.E[0]+(176-p.E[1])*(p.D[0]-p.E[0])/(p.D[1]-p.E[1]),176];
    p.N=[(p.E[0]+p.D[0])/2,(p.E[1]+p.D[1])/2];
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const labels={A:[103,18],B:[80,197],C:[295,183],D:[178,70],E:[74,134]};
    let drawing=path(line('ABCA'));
    if (step!=='c') {
      drawing+=`<circle cx="180" cy="176" r="100" fill="none" stroke="#73898e" stroke-width="1.6"/>`;
      labels.O=[188,195];
    }
    if (step==='a') {
      labels.H=[122,136];
      drawing+=path(line('BD')+' '+line('CE'),'#096f70')+`<path class="guide" d="${line('AH')}V176"/>`;
    } else if (step==='b') {
      Object.assign(labels,{M:[29,185],N:[115,98]});
      drawing+=path(line('MD')+' '+line('MB'),'#096f70')+path(line('ON')+' '+line('OE'),'#9b451c');
    } else {
      drawing+=path(line('ADEA'),'#096f70','#c7ebe6')+path(line('BD')+' '+line('CE'),'#9b451c')+text(122,67,'60°');
    }
    const caption={
      a:'D và E nằm trên đường tròn đường kính BC. Hai đường cao BD, CE cắt nhau ở H. Nét đứt là đường cao còn lại.',
      b:'N là trung điểm dây DE. Trên hình, M, E, N, D thẳng hàng. Cách dùng hiệu hai bình phương không cần đo hay đoán vị trí M.',
      c:'Tam giác ADE tô màu và tam giác ABC có chung góc A. So hai cạnh kề góc đó theo đúng cặp AD với AB, AE với AC.',
    }[step];
    return diagram(step==='c'?213:290,caption,p,labels,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',9,'Nhận ra liên hợp và bình phương của hiệu',
        'Đặt 2 ra ngoài ở tử phân số đầu. Ở phần cuối, tìm hai số có tổng bình phương bằng 4 và tích bằng √3.',
        r`<ol><li>\(6-2\sqrt2=2(3-\sqrt2)\), nên phân số đầu bằng 2.</li>
          <li>Nhân với liên hợp, được \(1/(2-\sqrt3)=2+\sqrt3\) vì \((2-\sqrt3)(2+\sqrt3)=1\).</li>
          <li>\(4-2\sqrt3=(\sqrt3-1)^2\). Do \(\sqrt3&gt;1\), lấy căn số học được \(\sqrt3-1\).</li></ol>
          <p>Trừ cả hai ngoặc, nhất là dấu trừ đứng trước −1:</p>
          \[\begin{aligned}&2-(2+\sqrt3)-(\sqrt3-1)\\&=\boxed{1-2\sqrt3}.\end{aligned}\]`),
      q('1b',9,'Chia hai biểu thức chứa căn',
        'Đặt t = √x. Chú ý hai nhân tử 3 − t và t − 3 trái dấu. Thu gọn từng ngoặc riêng, kiểm tra số chia rồi mới đảo.',
        r`<p>Điều kiện đề cho là x &gt; 0 và x ≠ 9. Đặt \(t=\sqrt x\) thì t &gt; 0 và t ≠ 3.</p>
          <p><strong>Ngoặc thứ nhất.</strong> Mẫu chung là \((3-t)(3+t)\). Tử sau quy đồng bằng \(t(3-t)+t^2+9=3(t+3)\). Khử t + 3, còn \(3/(3-t)\).</p>
          <p><strong>Ngoặc thứ hai.</strong> Mẫu chung là \(t(t-3)\). Tử bằng \(2t+3-2(t-3)=9\). Ngoặc này không thể bằng 0, nên phép chia thực hiện được.</p>
          \[\begin{aligned}&\frac3{3-t}:\frac9{t(t-3)}\\&=\frac3{3-t}\cdot\frac{t(t-3)}9\\&=-\frac t3=\boxed{-\frac{\sqrt x}3}.\end{aligned}\]
          <p>Giữ nguyên điều kiện ban đầu. Thử x = 1: hai ngoặc cho 3/2 và −9/2, thương bằng −1/3.</p>`),
    ]],
    ['2',1,[
      q('2',6,'Bất phương trình với ba mẫu',
        'Chọn mẫu chung dương của 4, 3 và 2. Khi bỏ ngoặc thứ hai, đừng quên hệ số nhân là số âm.',
        r`<p>Nhân hai vế với 12 dương nên chiều bất phương trình được giữ nguyên:</p>
          \[\begin{aligned}3x-4(2x-1)&\le6(4-3x),\\-5x+4&\le24-18x,\\13x&\le20.\end{aligned}\]
          <p>Chia cho 13, được <strong>\(x\le20/13\)</strong>. Tại x = 0, vế trái là 1/3 còn vế phải là 2, phù hợp với chiều đã tìm.</p>`),
    ]],
    ['3',2,[
      q('3',3,'Thu gom giấy báo: hai bạn góp nhiều hơn',
        'Nếu lớp 9A có x học sinh, có bao nhiêu bạn góp 4 kg? Bạn góp 10 kg đã được tính trong sĩ số.',
        r`<p>Gọi x, y lần lượt là sĩ số 9A và 9B, đều là số nguyên dương. Tổng sĩ số x + y = 86.</p>
          <ul><li>Lớp 9A góp 10 + 4(x − 1) = 4x + 6 kg.</li>
          <li>Lớp 9B góp 14 + 8(y − 1) = 8y + 6 kg.</li></ul>
          <p>Cộng hai lượng, trừ 12 rồi chia cả hai vế cho 4. Hệ trở thành:</p>
          \[\begin{cases}x+y=86,\\x+2y=130.\end{cases}\]
          <p>Trừ hai dòng được y = 44, suy ra x = 42. <strong>9A có 42 học sinh, 9B có 44 học sinh.</strong></p>
          <p>Kiểm tra trực tiếp: 10 + 41 × 4 = 174 kg; 14 + 43 × 8 = 358 kg. Cộng được 532 kg.</p>`),
    ]],
    ['4',2,[
      q('4a',3,'Lập hai phương trình từ hai lần thay đổi diện tích',
        'Cả hai lần đều so với thửa ruộng ban đầu. Lần tăng và lần giảm phải trừ diện tích theo hai thứ tự khác nhau.',
        r`${field()}<p>Gọi chiều dài và chiều rộng ban đầu là x và y (m), x &gt; y &gt; 2. Diện tích cũ là xy.</p>
          <p><strong>Lần tăng:</strong> \((x+2)(y+3)-xy=100\). Khai triển, được 3x + 2y + 6 = 100, tức 3x + 2y = 94.</p>
          <p><strong>Lần giảm:</strong> \(xy-(x-2)(y-2)=68\). Bỏ ngoặc được 2x + 2y − 4 = 68, tức 2x + 2y = 72.</p>
          <p>Trừ phương trình thứ hai khỏi thứ nhất, được x = 22. Thay lại, y = 14. Diện tích ban đầu là <strong>22 × 14 = 308 m²</strong>.</p>
          <p>Kiểm tra cả hai điều kiện: 24 × 17 − 308 = 100; 308 − 20 × 12 = 68.</p>`),
      q('4b',12,'Hai góc nâng cách nhau 4°',
        'Dùng cùng một ẩn cho chiều cao. Tính AC và BC theo ẩn ấy, rồi dùng khoảng cách AB. Đừng làm tròn hai tỉ số lượng giác quá sớm.',
        r`${mountain()}<p>Đặt CD = h mét. A, B, C thẳng hàng theo thứ tự ấy nên góc DAC là 33°. Từ hai tam giác vuông tại C:</p>
          \[\begin{aligned}AC&=h/\tan33^\circ,\\BC&=h/\tan37^\circ.\end{aligned}\]
          <p>Hiệu hai khoảng cách bằng 550 m. Do đó \(h(\cot33^\circ-\cot37^\circ)=550\). Đặt máy ở chế độ độ (DEG), lấy cot bằng nghịch đảo của tan:</p>
          \[h=\frac{550}{\cot33^\circ-\cot37^\circ}.\]
          <p>Được khoảng 2.584,34185 m, làm tròn đến mét là <strong>2.584 m</strong>. Kiểm tra với h chưa làm tròn: AC ≈ 3.979,54 m, BC ≈ 3.429,54 m.</p>`),
    ]],
    ['5',3,[
      q('5a',13,'Góc vuông và trực tâm',
        'BC là đường kính. Cả D lẫn E đều nhìn đoạn BC dưới cùng một góc. Hai đường thẳng nào trở thành hai đường cao?',
        r`${construction('a')}<p>Vì BC là đường kính và D thuộc đường tròn, <strong>\(\angle BDC=90^\circ\)</strong>. Có thể nối OD: trong hai tam giác cân OBD, OCD, hai góc ở D có tổng bằng tổng hai góc còn lại của tam giác BDC.</p>
          <p>Tương tự, góc BEC vuông. Do D nằm trên AC và E nằm trên AB nên BD vuông góc AC, CE vuông góc AB. H là giao điểm hai đường cao nên là trực tâm của ABC. Đường cao thứ ba qua A cũng đi qua H, vậy <strong>AH vuông góc BC</strong>.</p>`),
      q('5b',14,'Hai tích đoạn thẳng bằng cùng một hiệu bình phương',
        'Lấy trung điểm N của dây DE, nối ON. Thử viết tích hai đoạn từ M dưới dạng tổng nhân hiệu. Cách này không cần nhớ định lí hai cát tuyến.',
        r`${construction('b')}<details class="check"><summary>Vì sao giao điểm M tồn tại?</summary>
          <p>Hai tam giác vuông ABD và ACE cho \(AD=AB\cos A\), \(AE=AC\cos A\). Nếu DE song song BC thì \(AD/AC=AE/AB\). Vì góc A nhọn, khử cos A sẽ dẫn đến AB² = AC², trái AB &lt; AC.</p></details>
          <p><strong>1. Xét cát tuyến qua D và E.</strong> D và E nằm cùng phía đối với BC, nên M không nằm giữa D và E. N là trung điểm DE. Hai khoảng cách từ M đến hai đầu dây, không kể thứ tự, là MN − ND và MN + ND. Do đó:</p>
          \[ME\cdot MD=MN^2-ND^2.\]
          <p>Vì ON vuông góc dây DE, theo Pythagore ta có \(MN^2=OM^2-ON^2\) và \(ND^2=R^2-ON^2\). Lấy hiệu được <strong>\(ME\cdot MD=OM^2-R^2\)</strong>.</p>
          <p><strong>2. Xét đường kính BC.</strong> Tích vừa tìm dương, nên OM &gt; R. M nằm ngoài đường tròn. Khoảng cách từ M đến B và C lần lượt là hai số OM − R và OM + R theo một thứ tự nào đó. Tích bằng:</p>
          \[\begin{aligned}&MB\cdot MC\\&=(OM-R)(OM+R)\\&=OM^2-R^2\\&=ME\cdot MD.\end{aligned}\]
          <p>Hai cách đều trừ đi bình phương bán kính. Không cần suy ra thứ tự điểm chỉ từ hình vẽ.</p>`),
      q('5c',12,'Góc 60° và tỉ số diện tích',
        'Dùng cos 60° trong từng tam giác vuông nhỏ. Cẩn thận: AD nằm trên AC nhưng độ dài AD được tính từ cạnh huyền AB.',
        r`${construction('c')}<p>Tam giác ABD vuông tại D, góc BAD bằng 60°. Do \(AD/AB=\cos60^\circ=1/2\), ta có <strong>AB = 2AD</strong>. Tương tự, tam giác ACE vuông tại E cho AE = AC/2.</p>
          <p>Hai tam giác ADE và ABC có góc xen giữa tại A bằng nhau, còn \(AD/AB=AE/AC=1/2\). Chúng đồng dạng theo cạnh – góc – cạnh. Khi độ dài giảm một nửa, diện tích còn một phần tư:</p>
          \[\frac{S_{ADE}}{S_{ABC}}=\left(\frac12\right)^2=\frac14.\]
          <p>Vậy diện tích ABC bằng <strong>4 × 38 = 152 cm²</strong>. Không cần giả sử D và E là trung điểm AC, AB; giả sử ấy sai khi AB khác AC.</p>`),
    ]],
  ];
  const drills=[
    ['Thay x = 4 vào biểu thức ở Bài 1b. Kết quả bằng bao nhiêu?', 'Hai ngoặc lần lượt bằng 3 và −9/2, nên thương bằng −2/3. Công thức rút gọn cũng cho −√4/3 = −2/3.'],
    ['Giữ tổng sĩ số và các mức góp nhưng tổng giấy tăng thêm 8 kg. Tìm hai sĩ số mới.', 'Chuyển một học sinh góp bình thường từ 9A sang 9B làm tổng tăng 4 kg. Cần chuyển hai bạn, nên sĩ số mới là 40 và 46.'],
    ['Ở Bài 5c, nếu góc A bằng 45° thì tỉ số diện tích ADE so với ABC là bao nhiêu?', 'Hai tỉ số cạnh cùng bằng cos 45° = √2/2. Tỉ số diện tích bằng (√2/2)² = 1/2.'],
  ];
  return {groups,drills};
})();
