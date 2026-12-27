// Nationwide #20 · Trần Quang Khải, T9 – 01. The source is one scanned page.
function g9Horizon(h) {
  const d=3.57*Math.sqrt(h);
  return `Cao ${h} m: chân trời cách khoảng ${d.toFixed(2).replace('.',',')} km. ${d>=25?'Đạt ít nhất 25 km.':'Chưa đạt 25 km.'}`;
}
document.addEventListener('input',event=>{
  const input=event.target;
  if (!input.matches?.('input[data-horizon]')) return;
  input.closest('.study-lab').querySelector('output').textContent=g9Horizon(input.valueAsNumber);
});

const G9_TRAN_QUANG_KHAI = (()=>{
  const r=String.raw, s=Math.sqrt(3)/2;
  const text=(x,y,label)=>`<text x="${x}" y="${y}" text-anchor="middle">${label}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  const circle=(x,y,radius,c)=>`<circle cx="${x}" cy="${y}" r="${radius}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function river() {
    const x=88+150/Math.tan(50*Math.PI/180);
    return diagram(227,'BC nằm dọc theo bờ sông. AB vuông góc với bờ, AC là đường thuyền đi. Góc 50° ở C, không phải ở A.',
      `<rect x="18" y="39" width="284" height="150" fill="#e6f4f6"/>`
      +path('M18 39H302 M18 189H302 M88 39V189 M100 39V51H88')
      +path(`M88 189L${x} 39`,'#096f70')+path(`M${x-32} 39a32 32 0 0 0 ${32*(1-Math.cos(50*Math.PI/180))} ${32*Math.sin(50*Math.PI/180)}`,'#9b451c')
      +text(85,210,'A')+text(86,28,'B')+text(x,28,'C')+text(53,114,'600 m')+text(x-54,67,'50°'));
  }
  function construction(step) {
    // Use one triangle throughout; figures a and b do not need the angle
    // hypothesis from c. The final crop omits A to make the segment visible.
    const p={A:[-.5,-s],B:[-s,.5],C:[s,.5],O:[0,0],M:[0,.5],I:[0,1],D:[0,2],K:[-.5*.5/(1+s),.5],H:[s/2,1.25]};
    const foot=(X,U,V)=>{
      const x=V[0]-U[0],y=V[1]-U[1];
      const k=((X[0]-U[0])*x+(X[1]-U[1])*y)/(x*x+y*y);
      return [U[0]+k*x,U[1]+k*y];
    };
    p.E=foot(p.B,p.A,p.C);p.F=foot(p.C,p.A,p.B);
    const [ox,oy,scale,h]=[[160,124,99,286],[160,104,84,301],[160,52,120,322]][step];
    const at=n=>[ox+scale*p[n][0],oy+scale*p[n][1]];
    const line=names=>'M'+[...names].map(at).join('L');
    const labels=[
      {A:[101,29],B:[62,188],C:[259,188],O:[147,118],M:[160,194],E:[172,80],F:[71,126]},
      {A:[106,23],B:[73,155],C:[246,155],O:[175,101],M:[173,142],I:[175,201],D:[160,291],K:[133,138]},
      {O:[145,49],M:[146,129],B:[42,111],C:[279,108],D:[160,313],H:[226,216]},
    ][step];
    const captions=[
      'Hai đường cao BE, CF tạo góc vuông tại E, F. Đường tròn màu xanh có tâm M và đường kính BC, khác đường tròn tâm O.',
      'Tia OM gặp đường tròn tâm O tại I và gặp tiếp tuyến tại D. K là giao điểm AI với BC; đừng nhầm K với M.',
      'Phần tô màu là viên phân nhỏ giữa dây CH và cung nhỏ CH trên đường tròn tâm M. Bán kính của đường tròn này là MC, không phải R.',
    ];
    let drawing='';
    if (step<2) drawing=circle(ox,oy,scale,'#73898e')+path(line('ABCA'))+path(line('BOC'),'#096f70');
    if (step===0) {
      drawing+=circle(...at('M'),scale*s,'#096f70')+path(line('BE')+' '+line('CF')+' '+line('OM'),'#9b451c');
    } else if (step===1) {
      drawing+=path(line('BDC')+' '+line('OD'))+path(line('AI')+' '+line('BI')+' '+line('IC'),'#9b451c');
    } else {
      const [cx,cy]=at('C'),radius=scale*s;
      drawing=path(`M${cx} ${cy}A${radius} ${radius} 0 0 1 ${at('H')}Z`,'#9b451c','#ffcc89')
        +circle(...at('M'),radius,'#096f70')+path(line('BOC')+' '+line('BC')+' '+line('OD')+' '+line('BDC'))
        +path(line('MH'),'#9b451c');
    }
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=at(name);
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>`+text(u,v,name);
    }
    return diagram(h,captions[step],drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',4,'Phương trình tích',
        'Mỗi ngoặc có thể bằng 0. Tách hai trường hợp trước khi chia hoặc chuyển vế.',
        r`<p>Từ \((x+5)(3x-2)=0\), ta có \(x+5=0\) hoặc \(3x-2=0\). Ngoặc thứ nhất cho x = −5, ngoặc thứ hai cho \(x=2/3\).</p><p>Tập nghiệm là <strong>\(S=\{-5;\frac23\}\)</strong>. Nếu chia ngay cho x + 5 thì mất nghiệm −5.</p>`),
      q('1b',4,'Phân tích mẫu và kiểm tra điều kiện',
        'Viết x² − 4 dưới dạng tích. Sau khi khử mẫu, nhớ nhân cả ngoặc với hệ số âm ở phân thức đầu.',
        r`<p>Mẫu chung \((x+2)(x-2)\) khác 0 khi x khác −2 và 2. Nhân hai vế với mẫu chung:</p>
          \[\begin{aligned}-5(x-2)+3(x+2)&=2x+4,\\-2x+16&=2x+4,\\12&=4x.\end{aligned}\]
          <p>Vậy <strong>x = 3</strong> thỏa điều kiện. Thử vào phương trình đầu: vế trái là −1 + 3 = 2, vế phải là 10/5 = 2.</p>`),
    ]],
    ['2',1,[
      q('2',6,'Khử mẫu bất phương trình',
        'Nhân cả hai vế với bội chung dương của 2, 3, 6. Chuyển các hạng tử chứa x sang phải để hệ số cuối cùng dương.',
        r`<p>Nhân với 6 dương không làm đổi chiều dấu:</p>
          \[\begin{aligned}3(-2x+5)&\le2(x-6)+x,\\-6x+15&\le3x-12,\\27&\le9x.\end{aligned}\]
          <p>Chia hai vế cho 9, được <strong>\(x\ge3\)</strong>. Tại x = 3, hai vế ban đầu cùng bằng −1/2 nên điểm biên được nhận.</p>`),
    ]],
    ['3',2,[
      q('3a',7,'Bỏ giá trị tuyệt đối đúng dấu',
        'Căn bậc hai số học của một bình phương là giá trị tuyệt đối. So từng số dương với 5 bằng cách so các bình phương.',
        r`<p>Ta có \((4\sqrt3)^2=48&gt;25\) nhưng \((\sqrt{12})^2=12\lt25\). Vì vậy \(4\sqrt3-5\) dương, còn \(\sqrt{12}-5\) âm.</p>
          \[\begin{aligned}A&=|4\sqrt3-5|+|\sqrt{12}-5|\\&=4\sqrt3-5+5-2\sqrt3\\&=\boxed{2\sqrt3}.\end{aligned}\]
          <p>Bỏ cả hai dấu giá trị tuyệt đối mà giữ nguyên hai hiệu sẽ làm sai dấu của căn thứ hai.</p>`),
      q('3b',9,'Bình phương của hiệu và biểu thức liên hợp',
        'Tìm hai số dương có tổng 24, tích 80. Khử căn ở mẫu thứ nhất bằng cách nhân với 4 + √5.',
        r`<p>Vì \(4\sqrt{20}=2\sqrt{80}\) và \(20+4=24\), biểu thức dưới căn là \((\sqrt{20}-2)^2\). Lấy căn được \(2\sqrt5-2\), do \(\sqrt{20}&gt;2\).</p>
          <p>Hai phân số được biến đổi riêng:</p>
          \[\begin{aligned}\frac{22}{4-\sqrt5}&=\frac{22(4+\sqrt5)}{16-5}\\&=8+2\sqrt5,\\\frac{20}{\sqrt5}&=4\sqrt5.\end{aligned}\]
          <p>Vậy hệ số của √5 là 2 + 2 − 4 = 0. Còn lại <strong>B = −2 + 8 = 6</strong>.</p>`),
    ]],
    ['4',1,[
      q('4',3,'Giá vé trước khi tăng, giảm',
        'Tổng mới nhiều hơn dự định, không phải giảm đi. Đổi sang nghìn đồng và giữ đúng số lượng từng loại vé.',
        r`<p>Gọi x và y là giá gốc một vé người lớn và một vé trẻ em, đơn vị nghìn đồng, đều dương. Giá mới lần lượt là 0,8x và 1,1y. Tổng mới là 3.100 + 130 = 3.230.</p>
          \[\begin{cases}3x+25y=3100,\\2{,}4x+27{,}5y=3230.\end{cases}\]
          <p>Nhân phương trình đầu với 0,8 được \(2{,}4x+20y=2480\). Lấy phương trình sau trừ đi, còn 7,5y = 750 nên y = 100. Từ 3x = 3.100 − 2.500 = 600, được x = 200.</p>
          <p>Giá ban đầu: <strong>200.000 đồng/vé người lớn</strong> và <strong>100.000 đồng/vé trẻ em</strong>. Kiểm tra: giảm 3 × 40.000 nhưng tăng 25 × 10.000, tổng tăng đúng 130.000 đồng.</p>`),
    ]],
    ['5',.5,[
      q('5a',7,'Từ độ cao đến chân trời',
        'Công thức đã quy định h tính bằng mét và d tính bằng kilômét. Chỉ h nằm dưới dấu căn.',
        r`<p>Thay h = 380 vào công thức đề cho:</p>
          \[d=3{,}57\sqrt{380}\approx69{,}5921.\]
          <p>Làm tròn đến kilômét, khoảng cách là <strong>70 km</strong>. Kiểm tra: √380 nằm giữa 19 và 20, nên d nằm giữa 67,83 và 71,4 km.</p>`),
      q('5b',7,'Từ khoảng cách tìm lại độ cao',
        'Chia hai vế cho 3,57 rồi bình phương cả thương. Phân biệt làm tròn theo yêu cầu và tìm số mét nguyên nhỏ nhất đủ tầm nhìn.',
        r`<p>Từ \(25=3{,}57\sqrt h\), suy ra:</p>
          \[h=\left(\frac{25}{3{,}57}\right)^2\approx49{,}0392.\]
          <p>Làm tròn theo yêu cầu của đề được <strong>49 m</strong>. Đây là số đo gần đúng. Nếu đổi câu hỏi thành “chọn độ cao nguyên mét nhỏ nhất để tầm nhìn ít nhất 25 km”, thì 49 m chỉ cho 24,99 km và phải chọn 50 m.</p>
          <div class="study-lab"><label>Thử độ cao nguyên (m)<input type="range" min="45" max="55" value="49" data-horizon></label>
            <output aria-live="polite">${g9Horizon(49)}</output></div>`),
    ]],
    ['6',1,[
      q('6a',11,'Quãng đường thuyền đi chéo',
        'Xác định vị trí góc 50°. Chiều rộng sông là cạnh đối diện góc đó, còn đường thuyền đi là cạnh huyền.',
        r`${river()}<p>Tam giác ABC vuông tại B. Ta có \(\sin50^\circ=AB/AC\). Đặt máy ở chế độ độ (DEG):</p>
          \[AC=\frac{600}{\sin50^\circ}\approx783{,}2444.\]
          <p>Làm tròn đến phần mười, được <strong>783,2 m</strong>. Quãng đường phải lớn hơn 600 m vì thuyền không đi vuông góc với bờ.</p>`),
      q('6b',12,'Thời gian tính theo giây',
        'Đề yêu cầu dùng chính độ dài đã làm tròn ở ý a. Đổi vận tốc từ kilômét mỗi giờ sang mét mỗi giây trước khi chia.',
        r`<p>Dùng AC = 783,2 m như đề yêu cầu. Vì một giờ có 3.600 giây nên \(15\text{ km/h}=\frac{15000}{3600}\text{ m/s}\).</p>
          \[t=783{,}2\cdot\frac{3600}{15000}=187{,}968.\]
          <p>Làm tròn đến giây, được <strong>188 giây</strong>, tức 3 phút 8 giây. Không dùng 600 m thay cho quãng đường thuyền đã đi.</p>`),
    ]],
    ['7',2.5,[
      q('7a',14,'Hai tam giác vuông chung cạnh huyền',
        'Đường cao tạo ra góc vuông ở đâu? Xét vai trò của M trong hai tam giác vuông cùng có cạnh huyền BC.',
        r`${construction(0)}<p>Vì BE vuông góc AC và CF vuông góc AB, hai tam giác BEC và BFC đều vuông, có chung cạnh huyền BC. M là trung điểm BC nên các trung tuyến ứng với cạnh huyền cho:</p>
          \[\begin{aligned}ME&=MB=BC/2,\\ MF&=MC=BC/2.\end{aligned}\]
          <p>Vậy <strong>B, F, E, C cùng thuộc đường tròn tâm M</strong>. Không nhầm với đường tròn tâm O đi qua A, B, C.</p>
          <p>Trong tam giác OBC cân tại O, OM là trung tuyến nên cũng là phân giác góc BOC. Đồng thời OM vuông góc BC. Tam giác ABC nhọn nên BC không phải đường kính và O khác M.</p>`),
      q('7b',16,'Tiếp tuyến còn lại và hệ thức tích',
        'D nằm trên đường trung trực của BC. Sau khi chứng minh tiếp tuyến, hãy dùng I là trung điểm cung nhỏ BC và ghép hai tam giác ABK, AIC.',
        r`${construction(1)}<p><strong>Tiếp tuyến.</strong> Vì D thuộc đường trung trực BC nên DB = DC. Hai tam giác OBD và OCD bằng nhau theo cạnh – cạnh – cạnh: OD chung, OB = OC và DB = DC. Mà góc OBD vuông nên góc OCD cũng vuông. Vậy <strong>DC là tiếp tuyến tại C</strong>.</p>
          <p><strong>Tích hai đoạn.</strong> Tia OM đi về phía dây BC nên gặp cung nhỏ BC tại I. OM là phân giác góc BOC, suy ra hai cung BI và IC bằng nhau. Vì tam giác ABC nhọn, A nằm trên cung lớn BC. Đường AI cắt BC ở K và là phân giác góc BAC.</p>
          <ul><li>\(\angle BAK=\angle IAC\) vì hai góc chắn hai cung bằng nhau.</li>
          <li>\(\angle ABK=\angle ABC=\angle AIC\) vì B, I cùng phía đối với dây AC và hai góc cùng chắn cung AC.</li></ul>
          <p>Do đó \(\triangle ABK\sim\triangle AIC\) theo góc – góc. Ghép đúng thứ tự: \(AB/AI=AK/AC\). Nhân chéo được <strong>\(AB\cdot AC=AK\cdot AI\)</strong>. <a href="#/g/9/lesson/c9-b27">Ôn góc nội tiếp</a>.</p>`),
      q('7c',15,'Diện tích viên phân trên đường tròn tâm M',
        'H là giao điểm thứ hai, khác C. Tìm MC theo R trước. Góc giữa MC và tiếp tuyến CD giúp xác định tam giác MCH.',
        r`${construction(2)}<p><strong>1. Bán kính cần dùng.</strong> Góc BAC bằng 60° nên góc ở tâm BOC chắn cùng cung nhỏ BC bằng 120°. OM chia đôi góc này. Trong tam giác vuông OMC, góc MOC bằng 60°, nên:</p>
          \[MC=R\sin60^\circ=\frac{\sqrt3}2R.\]
          <p><strong>2. Góc của hình quạt nhỏ.</strong> Góc MCO bằng 30°. CD vuông góc OC và tia CM nằm trong góc OCD. Vì vậy góc MCD bằng 60°. Đường CD đi vào hình tròn tâm M từ C và gặp lại đường tròn tại H. Suy ra góc MCH bằng 60°. Lại có MC = MH nên tam giác MCH đều và góc CMH bằng 60°.</p>
          <p><strong>3. Trừ diện tích tam giác.</strong> Đặt \(r=MC\). Quạt MCH chiếm 1/6 diện tích hình tròn tâm M. Tam giác đều cạnh r có đường cao \(r\sqrt3/2\), nên:</p>
          \[\begin{aligned}S&=\frac{\pi r^2}{6}-\frac{\sqrt3 r^2}{4}\\&=\left(\frac{\pi}{8}-\frac{3\sqrt3}{16}\right)R^2.\end{aligned}\]
          <p>Kiểm tra: diện tích xấp xỉ 0,06794R², dương và nhỏ hơn diện tích hình quạt. Dùng ngay R thay cho r sẽ cho phần tô màu quá lớn.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu ban đầu mua 4 vé người lớn và 20 vé trẻ em theo các đơn giá ở Bài 4, sau đợt điều chỉnh tổng tiền thay đổi bao nhiêu?', 'Tiền vé người lớn giảm 4 × 40.000 = 160.000 đồng. Tiền vé trẻ em tăng 20 × 10.000 = 200.000 đồng. Tổng tăng 40.000 đồng.'],
    ['Giữ công thức ở Bài 5. Nếu độ cao tăng gấp bốn thì khoảng cách đến chân trời tăng gấp mấy lần?', 'Căn bậc hai của 4h bằng 2√h với h không âm. Khoảng cách tăng gấp đôi nếu độ cao ban đầu dương.'],
    ['Nếu R = 4 cm ở Bài 7c, diện tích viên phân nhỏ bằng bao nhiêu?', r`Thay \(R^2=16\) vào biểu thức được \(2\pi-3\sqrt3\) cm², xấp xỉ 1,09 cm².`],
  ];
  return {groups,drills};
})();
