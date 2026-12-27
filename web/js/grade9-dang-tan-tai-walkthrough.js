// Nationwide #37. The root in question 4 covers the whole product d·g.
function g9WaveSpeed(d) {
  const speed=Math.sqrt(9.8*d),reference=Math.sqrt(9.8*1000);
  const fmt=x=>x.toFixed(2).replace('.',',');
  const readout=`Độ sâu ${d} m: tốc độ truyền sóng khoảng ${fmt(speed)} m/s, bằng khoảng ${fmt(speed/reference)} lần tốc độ ở độ sâu 1 000 m.`;
  const row=(y,title,v,color)=>`<text x="160" y="${y-10}">${title}: ${fmt(v)} m/s</text>
    <rect x="24" y="${y}" width="270" height="18" fill="#dae3e6"/>
    <rect x="24" y="${y}" width="${1.2*v}" height="18" fill="${color}"/>`;
  const svg=`<svg viewBox="0 0 320 146" text-anchor="middle" role="img" aria-label="${readout}">
    ${row(38,'1 000 m',reference,'#566b7e')}${row(105,d+' m',speed,'#096f70')}</svg>`;
  return {speed,svg,readout};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-wave-depth]')) return;
  const lab=slider.closest('.study-lab');
  const {svg,readout}=g9WaveSpeed(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});

const G9_DANG_TAN_TAI = (()=>{
  const r=String.raw;
  const path=(d,c='#334d5b',w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function distance() {
    const x=45+46*(Math.sqrt(5)-2);
    return g9PaperFigure(148,'Trên trục số, √5 nằm giữa 2 và 7. Tổng hai khoảng cách bằng độ dài cả đoạn từ 2 đến 7.',{}, {},
      path('M15 79H305')+path(`M45 79H${x}`,'#a63f1c',6)+path(`M${x} 79H275`,'#096f70',6)
      +path(`M45 69v21 M${x} 69V47 M275 69v21`)+text(45,112,'2')+text(x,35,'√5')+text(275,112,'7'));
  }
  function sector() {
    const a=50*Math.PI/180,x=142+104*Math.cos(a),y=126-104*Math.sin(a);
    return g9PaperFigure(249,'Cung tô đậm dài bằng 50/360 chu vi; miền tô nhạt chiếm 50/360 diện tích cả hình tròn.',{}, {},
      '<circle class="edge" cx="142" cy="126" r="104"/>'
      +path(`M142 126L${x} ${y}A104 104 0 0 1 246 126Z`,'#096f70',2,'#c7ebe6')
      +path(`M${x} ${y}A104 104 0 0 1 246 126`,'#9b451c',5)+text(195,110,'50°')+text(197,148,'12 cm'));
  }
  function tangents(step) {
    const {O,M:S,A,B,H,C,D}=g9TwiceRadiusTangents();
    const p={O,S,A,B,H,C,D};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    const labels={O:[100,109],A:[157,29],B:[157,206],S:[298,119]};
    let drawing='<circle class="edge" cx="114" cy="113" r="84"/>';
    if(step==='a') {
      labels.H=[169,106];
      drawing+=path(line('OASBO'))+path(line('AB')+' '+line('OS')+' M156 123h10v-10','#096f70');
    } else if(step==='b') {
      delete labels.B;
      Object.assign(labels,{C:[57,199],D:[204,161]});
      drawing+=path(line('SACS'))+path(line('AD'),'#096f70',3);
    } else {
      drawing+=path(`${line('ASB')}A84 84 0 0 0 ${A}Z`,'#9b451c',2,'#ffdca8')
        +path(line('AOB')+' '+line('OS')+' '+line('AB'))+path(`M${A}A84 84 0 0 1 ${B}`,'#096f70',3);
    }
    const caption={a:'O và S cùng thuộc trung trực của dây AB. H là trung điểm của dây.',
      b:'SAC vuông ở A. Đường cao AD hạ xuống cạnh huyền SC chia nó thành SD và DC.',
      c:'Chỉ giữ phần màu vàng giữa hai tiếp tuyến và cung nhỏ AB. Phần này nằm trong tam giác SAB nhưng ở ngoài đường tròn.'};
    return g9PaperFigure(226,caption[step],p,labels,drawing);
  }
  const wave=g9WaveSpeed(3790);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',3,[
      q('1a',9,'Gom ba căn cùng loại','Viết 20, 80 và 180 dưới dạng 5 nhân với một số chính phương. Giữ cả hệ số ngoài căn.',
        r`<p>\(\sqrt{20}=2\sqrt5\), \(\sqrt{80}=4\sqrt5\), \(\sqrt{180}=6\sqrt5\). Hệ số của √5 là</p>
          \[4\cdot2-\frac12\cdot4+5\cdot6=36.\]
          <p>Kết quả là <strong>\(36\sqrt5\)</strong>. Chú ý hạng tử giữa bằng −2√5 chứ không phải −4√5.</p>`),
      q('1b',7,'Tổng hai giá trị tuyệt đối','Dùng căn của bình phương bằng giá trị tuyệt đối. So sánh √5 với 2 và với 7 trước khi bỏ dấu.',
        r`<p>Vì 4 &lt; 5 &lt; 49 nên \(2\lt\sqrt5\lt7\). Hiệu thứ nhất âm, hiệu thứ hai dương:</p>
          \[\begin{aligned}&|2-\sqrt5|+|7-\sqrt5|\\&=(\sqrt5-2)+(7-\sqrt5)\\&=5.\end{aligned}\]
          ${distance()}`),
      q('1c',9,'Đặt nhân tử chung và dùng liên hợp','Tìm nhân tử chung ở tử của phân thức thứ nhất. Với phân thức thứ hai, số nào nhân với 2 − √3 cho kết quả 1?',
        r`<p>Phân thức đầu có tử là \(3(1+\sqrt2)\) nên rút gọn được 3. Với phân thức còn lại:</p>
          \[\frac1{2-\sqrt3}=\frac{2+\sqrt3}{4-3}=2+\sqrt3.\]
          <p>Cộng lại được <strong>\(5+\sqrt3\)</strong>.</p>`),
      q('1d',9,'Phát hiện hai phân thức triệt tiêu','Đặt t = √a. Phân tích tử và mẫu phân thức cuối, rồi so sánh kết quả với phân thức thứ nhất.',
        r`<p>Với t ≥ 0 và t ≠ 2, ta có</p>
          \[\frac{5t-10}{t^2-4}=\frac{5(t-2)}{(t-2)(t+2)}=\frac5{t+2}.\]
          <p>Phân thức này có dấu trừ ở phía trước nên triệt tiêu với phân thức đầu. Còn lại <strong>\(2/(\sqrt a-2)\)</strong>, với a ≥ 0, a ≠ 4.</p>
          <p>Thử a = 0: biểu thức ban đầu là 5/2 − 1 − 5/2 = −1, đúng bằng kết quả mới.</p>`),
    ]],
    ['2',1,[
      q('2a',6,'Bất phương trình nghiêm','Cộng 6 vào hai vế, sau đó chia cho 3. Thử riêng điểm làm vế trái bằng 0.',
        r`<p>3x − 6 > 0 tương đương 3x > 6. Chia cho 3 dương được <strong>x > 2</strong>. Tại x = 2, vế trái chỉ bằng 0 nên không lấy.</p>`),
      q('2b',6,'Khử mẫu có hệ số dương','Nhân cả hai vế với 6. Tử bên trái được nhân với 3 và tử bên phải được nhân với 2.',
        r`<p>Vì 6 dương, chiều bất phương trình không đổi:</p>
          \[\begin{aligned}3(3x-5)&\le2(2x+1),\\9x-15&\le4x+2,\\5x&\le17.\end{aligned}\]
          <p>Vậy <strong>\(x\le17/5\)</strong>. Thế 17/5 vào hai vế ban đầu đều được 13/5, nhận cả điểm biên.</p>`),
    ]],
    ['3',1,[
      q('3',3,'Hai lớp cùng trồng cây','Viết một phương trình đếm người và một phương trình đếm cây. Nếu cả 68 bạn đều chỉ trồng 2 cây thì còn thiếu bao nhiêu cây?',
        r`<p>Gọi x, y lần lượt là số học sinh lớp 9A và 9B, nguyên dương. Tổng số bạn bằng 68; mỗi bạn 9A góp 3 cây, mỗi bạn 9B góp 2 cây:</p>
          \[\begin{cases}x+y=68,\\3x+2y=169.\end{cases}\]
          <p>Trừ hai lần dòng đầu khỏi dòng sau: x = 169 − 136 = 33. Phần chênh đúng bằng số học sinh 9A vì mỗi bạn lớp này trồng thêm 1 cây so với mức 2 cây. Suy ra y = 68 − 33 = 35.</p>
          <p><strong>9A có 33 học sinh, 9B có 35 học sinh.</strong> Kiểm tra: 3 × 33 + 2 × 35 = 99 + 70 = 169 cây.</p>`),
    ]],
    ['4',1,[
      q('4a',7,'Tốc độ truyền sóng từ độ sâu','Vạch căn phủ cả tích d và g. Nhân trước, lấy căn sau và giữ đủ chữ số đến khi làm tròn.',
        r`<p>Theo mô hình của đề, độ sâu d tính bằng m và g = 9,8 m/s². Với d = 3 790 m:</p>
          \[\begin{aligned}v&=\sqrt{3790\cdot9{,}8}\\&=\sqrt{37142}\\&\approx192{,}7226.\end{aligned}\]
          <p>Đến hàng phần trăm: <strong>192,72 m/s</strong>. Đơn vị của tích dg là m²/s² nên đơn vị sau khi khai căn là m/s.</p>
          <div class="study-lab"><label>Thử độ sâu d (m)<input type="range" min="100" max="5000" step="10" value="3790" data-wave-depth></label>
            <div class="exam-diagram">${wave.svg}</div><output aria-live="polite">${wave.readout}</output></div>
          <p>Thử 1 000 m rồi 4 000 m. Độ sâu gấp 4 thì tốc độ chỉ gấp 2 vì √4 = 2. Đây là mô hình gần đúng về tốc độ truyền sóng, không phải độ cao của sóng.</p>`),
      q('4b',7,'Tìm độ sâu từ tốc độ','Bình phương hai vế của công thức để bỏ căn. Chú ý bình phương v chứ không bình phương g.',
        r`<p>Từ \(v=\sqrt{dg}\) suy ra \(v^2=dg\). Chia cho g = 9,8 ta được</p>
          \[d=\frac{220^2}{9{,}8}=\frac{48400}{9{,}8}.\]
          <p>Theo mô hình, độ sâu xấp xỉ <strong>4 938,78 m</strong>. Kiểm tra: tốc độ 220 m/s lớn hơn ở ý a nên độ sâu tìm được phải lớn hơn 3 790 m.</p>`),
    ]],
    ['5',1,[
      q('5a',15,'Độ dài cung 50°','Lấy tỉ phần 50/360 của chu vi. Đề cho bán kính, không phải đường kính.',
        r`${sector()}<p>Chu vi cả đường tròn bằng \(2\pi\cdot12=24\pi\) cm. Cung 50° dài</p>
          \[l=\frac{50}{360}\cdot24\pi=\frac{10\pi}3.\]
          <p>Dùng phím π rồi làm tròn: <strong>10,47 cm</strong>. Giữ giá trị chính xác 10π/3 cho ý b.</p>`),
      q('5b',15,'Diện tích quạt, không làm tròn giữa chừng','Dùng 50/360 diện tích hình tròn, hoặc dùng nửa tích của bán kính và độ dài cung chính xác.',
        r`<p>Diện tích quạt bằng</p>
          \[S=\frac{50}{360}\cdot\pi\cdot12^2=20\pi.\]
          <p>Kết quả đến hàng phần trăm là <strong>62,83 cm²</strong>. Nếu dùng \(S=Rl/2\), phải thế l = 10π/3. Thế sớm 10,47 sẽ cho 6 × 10,47 = 62,82 cm², lệch 0,01 cm².</p>`),
    ]],
    ['6',3,[
      q('6a',16,'Đường thẳng qua hai điểm cách đều A và B','Tìm hai cặp đoạn bằng nhau: một cặp từ tâm O, một cặp từ giao điểm S của hai tiếp tuyến.',
        r`${tangents('a')}<p>OA = OB vì là hai bán kính, còn SA = SB theo tính chất hai tiếp tuyến cắt nhau. Vậy O và S đều thuộc đường trung trực của AB.</p>
          <p>Do O khác S, đường SO chính là đường trung trực đó. Suy ra <strong>SO vuông góc AB</strong> tại H và HA = HB.</p>`),
      q('6b',16,'Bình phương độ dài tiếp tuyến','Nối A với D. Đường kính AC cho góc vuông nào tại D? Tiếp tuyến SA tạo góc vuông nào tại A?',
        r`${tangents('b')}<p>SA vuông góc OA. Vì AC là đường kính nên SA vuông góc AC, tức tam giác SAC vuông tại A. Góc ADC chắn nửa đường tròn nên vuông. Do đó AD là đường cao xuống cạnh huyền SC.</p>
          <p>Hai tam giác SDA và SAC có góc S chung và góc SDA bằng góc SAC, nên đồng dạng. Hai cặp cạnh tương ứng cho</p>
          \[\frac{SD}{SA}=\frac{SA}{SC}.\]
          <p>Nhân chéo được <strong>\(SA^2=SC\cdot SD\)</strong>. Tích dùng toàn bộ SC và đoạn ngoài SD, không dùng DC thay SC.</p>`),
      q('6c',15,'Phần ngoài đường tròn nhưng trong tam giác SAB','Ghép hai tam giác vuông SOA và SOB. Cần trừ quạt tròn nào để còn đúng miền bên ngoài đường tròn?',
        r`${tangents('c')}<ol>
          <li>Hai tam giác SOA và SOB bằng nhau theo cạnh – cạnh – cạnh. Vì góc SOA bằng 60° nên góc SOB cũng bằng 60°. Quạt nhỏ AOB có góc ở tâm 120°.</li>
          <li>Tam giác SOA vuông tại A. Do đó \(SA=R\tan60^\circ=R\sqrt3\). Tổng diện tích hai tam giác vuông là \(2\cdot\tfrac12 R\cdot R\sqrt3=R^2\sqrt3\).</li>
          <li>Phần trong đường tròn của hai tam giác ghép lại là quạt AOB, có diện tích \(\pi R^2/3\). Tam giác OAB nằm trọn trong quạt nên khi trừ, chỉ còn miền cần tìm bên trong SAB.</li></ol>
          \[\boxed{S=R^2\left(\sqrt3-\frac{\pi}3\right)}.\]
          <p>Kiểm tra: hệ số xấp xỉ 0,685, dương và nhỏ hơn diện tích tam giác SAB tính theo đơn vị R². Không trừ cả quạt từ riêng tam giác SAB.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu thay √5 ở ý 1b bằng số t nằm giữa 2 và 7, tổng hai khoảng cách thay đổi không?', 'Không. Với 2 ≤ t ≤ 7 ta có |2 − t| + |7 − t| = (t − 2) + (7 − t) = 5.'],
    ['Trong mô hình ở bài 4, độ sâu giảm từ 4 000 m xuống 1 000 m thì tốc độ giảm bao nhiêu phần trăm?', 'Độ sâu còn 1/4, tốc độ còn √(1/4) = 1/2 nên giảm 50%.'],
    ['Giữ góc SOA = 60° và tăng bán kính lên gấp ba, diện tích cần tìm ở bài 6c gấp mấy lần?', 'Hệ số trong ngoặc giữ nguyên, còn (3R)² = 9R². Diện tích gấp 9 lần.'],
  ];
  return {groups,drills};
})();
