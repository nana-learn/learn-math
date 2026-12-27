// Nationwide #35. In B.5 the ladder has fixed length, not fixed footing.
function g9Ladder(drop) {
  const h=6-drop/100,base=Math.sqrt(48-h*h),angle=Math.asin(h/Math.sqrt(48))*180/Math.PI;
  const fmt=v=>v.toFixed(2).replace('.',',');
  const p={A:[235,261],B:[235,45],C:[235-72*Math.sqrt(3),261],H:[235,261-36*h],D:[235-36*base,261]};
  const labels={A:[250,277],B:[238,29],C:[p.C[0]+7,285]};
  const readout=`Hạ ${drop} cm. Độ cao ${fmt(h)} m, chân thang cách tường ${fmt(base)} m. Góc với mặt đất ≈ ${fmt(angle)}°.`;
  if(drop) Object.assign(labels,{H:[256,p.H[1]+6],D:[p.D[0]-10,281]});
  const caption=drop?'Thang ban đầu BC nét đứt. Thang sau khi hạ là HD nét liền. Hai đoạn dài bằng nhau.':'A là chân tường, B là đỉnh tường, C là chân thang. AB = 6 m, góc ACB bằng 60°.';
  const html=g9PaperFigure(302,caption,p,labels,
    `<path class="edge" d="M18 261H235V45 M222 261v-13h13"/>
    <path d="M${p.B}L${p.C}" stroke="#627787" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M${p.H}L${p.D}" stroke="#096f70" stroke-width="3"/>
    <text x="273" y="195" text-anchor="middle">${Number(h.toFixed(2)).toString().replace('.',',')} m</text>
    ${drop?'':'<text x="151" y="242" text-anchor="middle">60°</text>'}`);
  return {html,readout,base,angle};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-ladder]')) return;
  const lab=slider.closest('.study-lab');
  const {html,readout}=g9Ladder(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_LAM_SON = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`;
  function triangle() {
    return g9PaperFigure(234,'Nối N với P để thấy cạnh huyền 10 cm. Cạnh kề góc P là PM, còn cạnh đối là MN.',
      {M:[68,182],N:[68,38],P:[260,182]}, {M:[52,198],N:[62,25],P:[275,191]},
      path('M68 38V182H260 M68 170h12v12')+path('M68 38L260 182','#096f70')
      +text(36,111,'6 cm')+text(166,205,'8 cm')+text(194,104,'10 cm'));
  }
  function games() {
    const at=(i,r)=>[160+r*Math.sin(2*i*Math.PI/5),137-r*Math.cos(2*i*Math.PI/5)];
    const p={},labels={};let drawing='';
    for(const [i,name] of [...'ABCDE'].entries()) {
      p[name]=at(i,95);labels[name]=at(i,115);labels[name][1]+=5;
      for(let j=0;j<i;j++) drawing+=path(`M${at(j,95)}L${p[name]}`,j===0?'#096f70':'#687783',j===0?2.5:1.5);
    }
    return g9PaperFigure(261,'Mỗi đoạn nối hai đội biểu diễn một trận. Bốn đoạn màu đậm là bốn trận của đội A.',p,labels,drawing);
  }
  function rectangle() {
    const a=35*Math.PI/180,x=62+230*Math.cos(a),y=180-230*Math.sin(a);
    const p={A:[62,y],B:[62,180],C:[x,180],D:[x,y]};
    return g9PaperFigure(219,'AC là đường chéo. Với góc ACB, cạnh đối là AB và cạnh kề là BC.',p,
      {A:[49,y-9],B:[48,197],C:[x+14,196],D:[x+14,y-9]},
      path(`M62 ${y}H${x}V180H62Z M62 168h12v12`)+path(`M${p.A}L${p.C}`,'#096f70')
      +text(174,100,'15 cm')+text(x-55,167,'35°'));
  }
  function circle(step) {
    const p=g9TwiceRadiusTangents();
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    const labels={O:[100,108],A:[158,29],B:[170,201],H:[169,105],M:[298,119]};
    let drawing='<circle class="edge" cx="114" cy="113" r="84"/>';
    if(step==='a') {
      drawing+='<circle class="guide" cx="198" cy="113" r="84"/>'+path(line('OAMBO'))+path(line('OM')+' '+line('AB'),'#096f70');
    } else {
      Object.assign(labels,{C:[57,200],P:[156,254]});
      if(step==='b') {
        labels.I=[120,155];
        drawing+=path(line('MA')+' '+line('OP'),'#096f70');
      } else {
        Object.assign(labels,{D:[205,162],E:[145,146]});
        drawing+=path(line('CEP')+'Z','#096f70',2,'#c7ebe6')+path(line('CB'),'#9b451c',2.5);
      }
      drawing+=path(line('AC')+' '+line('AP')+' '+line('OM')+' '+line('MC')+' M156 123h10v-10')+path(line('PC'),'#096f70');
    }
    const captions={a:'Đường tròn nét đứt có đường kính OM, khác đường tròn tâm O ban đầu. Cả hai cùng đi qua A và B.',
      b:'OI vuông góc MC. So sánh hai tam giác vuông OHP và OIM để tìm tích OI × OP.',
      c:'Chọn EP làm đáy của tam giác CEP. Vì B nằm giữa E và P, đoạn CB vuông góc với EP là đường cao tương ứng.'};
    return g9PaperFigure(step==='a'?224:273,captions[step],p,labels,drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const mc=(n,lesson,topic,hint,key,reason,drawing='')=>q(`A.${n}`,lesson,topic,hint,`${drawing}<p><strong>${key}.</strong> ${reason}</p>`);
  const ladder=g9Ladder(30);
  const groups=[
    ['A',2,[
      mc(1,1,'Phương trình bậc nhất hai ẩn','Một hệ số có thể là phân số. Phân biệt x chia cho 3 với 1 chia cho y.',
        'B','Phương trình x/3 − y = 2025 có hai hệ số 1/3 và −1. A có cả hai hệ số bằng 0, C có ẩn ở mẫu và D có x².'),
      mc(2,5,'Đọc đúng giới hạn 10 tấn','Đề cấm xe có khối lượng toàn bộ vượt quá 10 tấn. Xe đúng 10 tấn có vượt quá không?',
        'C','Theo điều kiện của biển trong đề, cả xe và hàng phải có tổng khối lượng m ≤ 10 tấn. Dấu bằng cho phép đúng 10 tấn.'),
      mc(3,6,'Chọn một giá trị thỏa bất phương trình','Trừ 10 rồi chia hai vế cho 2. So sánh các lựa chọn với cận tìm được.',
        'D','2x + 10 ≥ 25 tương đương 2x ≥ 15, tức x ≥ 7,5. Trong bốn số chỉ có 8 thỏa. Thử lại: 2 × 8 + 10 = 26 ≥ 25.'),
      mc(4,7,'Phân biệt hai căn với căn số học','Đề hỏi những số có bình phương bằng 121 chứ không chỉ hỏi giá trị √121.',
        'B','11² = 121 và (−11)² = 121. Hai căn bậc hai là 11 và −11. Chỉ căn bậc hai số học mới lấy riêng 11.'),
      mc(5,7,'Điều kiện của căn có hệ số âm','Đặt −3x không âm rồi xét chiều bất đẳng thức khi chia cho −3.',
        'D','Để căn có nghĩa cần −3x ≥ 0. Chia cho −3 thì đổi chiều, được x ≤ 0. Thử x = −1 cho √3 có nghĩa.'),
      mc(6,10,'Cạnh khối lập phương','Tính cạnh từ thể tích, không từ diện tích một mặt. Cần lấy căn bậc mấy?',
        'C','Cạnh a thỏa a³ = 216. Vì 6 × 6 × 6 = 216 nên cạnh dài 6 cm, không phải 6 cm³.'),
      mc(7,11,'Tìm khẳng định sai trong tam giác MNP','Đề hỏi câu sai. Viết riêng tan P và cot P rồi kiểm tra hai góc phụ nhau.',
        'C','Ta có sin N = cos P = 8/10 = 4/5 và tan N = 8/6 = 4/3. Còn cot P = MP/MN = 8/6 = 4/3. Con số 3/4 trong C là tan P.',triangle()),
      mc(8,17,'Phân biệt tiếp xúc trong và ngoài','So khoảng cách hai tâm với cả tổng và độ chênh hai bán kính.',
        'D','OO′ = 4 cm bằng 7 − 3, nên hai đường tròn tiếp xúc trong. Tiếp xúc ngoài đòi hỏi OO′ = 7 + 3 = 10 cm.'),
    ],'A · Trắc nghiệm'],
    ['1',2,[
      q('B.1a',4,'Phương trình tích','Xét riêng hai thừa số. Để giải phương trình chứa x/2, nhân hai vế với 2.',
        r`<p>Vì tích bằng 0 nên 2x − 1 = 0 hoặc x/2 + 2 = 0. Dòng đầu cho 2x = 1. Dòng sau cho x/2 = −2.</p>
          <p>Vậy <strong>x = 1/2 hoặc x = −4</strong>. Mỗi nghiệm làm một trong hai thừa số bằng 0.</p>`),
      q('B.1b',2,'Thế y theo x','Hệ số y ở dòng đầu bằng 1. Rút y từ đó rồi thay vào dòng còn lại.',
        r`<p>Từ 3x + y = 0 được y = −3x. Thế vào x + 2y = 5 ta có x − 6x = 5 nên −5x = 5, tức x = −1. Suy ra y = 3.</p>
          <p>Cặp <strong>(−1; 3)</strong> cho −3 + 3 = 0 và −1 + 6 = 5, đúng cả hai dòng.</p>`),
      q('B.1c',6,'Khử hai mẫu và giữ số hạng tự do','Nhân mọi số hạng với 6, kể cả số 1 đứng riêng ở vế phải.',
        r`<p>Vì 6 dương nên khi nhân hai vế, chiều so sánh không đổi:</p>
          \[\begin{aligned}2(x-1)&\ge3(1+2x)+6,\\2x-2&\ge6x+9,\\-4x&\ge11.\end{aligned}\]
          <p>Chia cho −4 phải đổi chiều: <strong>\(x\le-11/4\)</strong>. Ở biên, cả hai vế ban đầu bằng −5/4.</p>`),
    ],'B · Câu 1 · Phương trình, hệ và bất phương trình'],
    ['2',1,[
      q('B.2a',25,'Đếm các cặp đội không lặp','Đội A có 4 đối thủ. Khi đếm đến đội B thì trận AB đã được tính chưa?',
        r`${games()}<p>Mỗi đội đấu 4 trận nên có 5 × 4 = 20 lượt đội ra sân. Một trận có hai đội, vậy có <strong>10 trận</strong>.</p>
          <p>Cũng có thể đếm: A gặp 4 đội, B còn 3 đối thủ chưa tính, C còn 2, D còn 1. Tổng 4 + 3 + 2 + 1 = 10.</p>`),
      q('B.2b',3,'Đội nào đã hòa nhau?','Một trận phân thắng bại cấp tổng cộng 3 điểm. Một trận hòa cấp bao nhiêu? Đội không hòa trận nào phải có điểm chia hết cho mấy?',
        r`<p>Tổng điểm là 10 + 9 + 7 + 3 + 0 = 29. Nếu cả 10 trận phân thắng bại, tổng là 30 điểm. Mỗi trận hòa chỉ cấp 2 điểm thay vì 3, nên có đúng <strong>một trận hòa</strong>.</p>
          <p>Đội không hòa chỉ nhận điểm theo từng nhóm 3. Hai đội có điểm chia 3 dư 1 là A (10) và C (7). Vậy <strong>A hòa C</strong>.</p>
          <p>Kiểm tra một lịch phù hợp: A thắng B, D, E; B thắng C, D, E; C thắng D, E; D thắng E. Thêm trận hòa A–C, đủ 10 trận và đúng bảng điểm.</p>
          <p>Thử so sánh với <a href="#/g/9/lesson/g9-hk1-2025-2026-vinh-yen-868">Vĩnh Yên · Câu 17</a>, nơi đề chỉ cho điểm của một đội.</p>`),
    ],'B · Câu 2 · Giải bóng đá'],
    ['3',1,[
      q('B.3a',8,'Cộng trừ các căn cùng loại','Viết 27, 12 và 75 thành 3 nhân một số chính phương. Giữ nguyên hệ số bên ngoài mỗi căn.',
        r`<p>Ta có \(\sqrt{27}=3\sqrt3\), \(\sqrt{12}=2\sqrt3\) và \(\sqrt{75}=5\sqrt3\). Hệ số của √3 trong tổng là</p>
          \[3+2\cdot2-\frac35\cdot5=4.\]
          <p>Kết quả là <strong>\(4\sqrt3\)</strong>.</p>`),
      q('B.3b',9,'Liên hợp và giá trị tuyệt đối','So sánh 5 với 3√3 bằng bình phương. Phải biết dấu của hiệu trước khi bỏ căn của bình phương.',
        r`<p>Vì 5² = 25 và \((3\sqrt3)^2=27\), ta có \(5\lt3\sqrt3\). Vì vậy</p>
          \[\sqrt{(5-3\sqrt3)^2}=3\sqrt3-5.\]
          <p>Nhân tử và mẫu của phân thức đầu với \(2-\sqrt3\). Mẫu mới là 4 − 3 = 1 nên phân thức bằng \(2-\sqrt3\). Hạng tử cuối có \(6/\sqrt3=2\sqrt3\).</p>
          <p>Tổng phần chứa √3 có hệ số −1 + 3 − 2 = 0. Phần còn lại là 2 − 5 = <strong>−3</strong>.</p>`),
    ],'B · Câu 3 · Rút gọn căn thức'],
    ['4',1,[
      q('B.4',12,'Các cạnh hình chữ nhật','Xét tam giác ABC vuông tại B. AC là cạnh huyền. Với góc C, cạnh nào đối diện, cạnh nào kề?',
        r`${rectangle()}<p>Vì sin 35° = AB/AC và cos 35° = BC/AC nên</p>
          \[\begin{aligned}AB=CD&=15\sin35^\circ,\\BC=AD&=15\cos35^\circ.\end{aligned}\]
          <p>Đề không yêu cầu làm tròn. Các độ dài trên tính theo cm, gần bằng <strong>8,60 cm và 12,29 cm</strong>. Kiểm tra: tổng bình phương hai cạnh kề bằng 15², nhờ sin² 35° + cos² 35° = 1.</p>`),
    ],'B · Câu 4 · Đường chéo và hai cạnh'],
    ['5',1,[
      q('B.5a',12,'Khoảng cách từ chân thang tới tường','Với góc 60° ở chân thang, chiều cao tường là cạnh đối. Tỉ số nào liên hệ cạnh đối và cạnh kề?',
        r`${g9Ladder(0).html}<p>Vì tam giác ABC vuông tại A, ta có tan 60° = AB/AC. Vậy khoảng cách cần tìm là</p>
          \[AC=\frac6{\sqrt3}=2\sqrt3\ \text{m}.\]
          <p>Độ dài xấp xỉ 3,464 m, làm tròn đến phần mười là <strong>3,5 m</strong>. Khi tính tiếp, giữ nguyên giá trị 2√3 m.</p>`),
      q('B.5b',12,'Góc sau khi hạ đầu thang','Đổi 30 cm ra mét. Chiều dài thang giữ nguyên, không phải khoảng cách từ chân thang đến tường.',
        r`<p>Ban đầu thang dài \(BC=6/\sin60^\circ=4\sqrt3\) m. Hạ đầu thang 0,3 m, chiều cao mới là AH = 5,7 m. Chân thang dịch từ C đến D, còn HD = BC.</p>
          <p>Gọi góc HDA là β. Khi đó \(\sin\beta=5{,}7/(4\sqrt3)\). Dùng phép sin ngược ở chế độ độ, ta được <strong>β ≈ 55,36°</strong>, nhỏ hơn 60°.</p>
          <div class="study-lab"><label>Độ hạ đầu thang (cm)<input type="range" min="0" max="180" step="10" value="30" data-g9-ladder></label>
            ${ladder.html}<output aria-live="polite">${ladder.readout}</output></div>
          <p>Đề gốc hạ 30 cm. Khi hạ thêm, chân thang đi xa tường hơn. Kiểm tra bằng \(AD^2+AH^2=48\) ở mọi vị trí.</p>`),
    ],'B · Câu 5 · Chiếc thang'],
    ['6',2,[
      q('B.6a',29,'Đồng viên và đường trung trực','Dùng hai góc vuông để nhận ra một đường kính. Sau đó tìm hai điểm cùng cách đều A và B.',
        r`${circle('a')}<p>Do MA và MB là tiếp tuyến, các góc OAM và OBM đều vuông. Trung điểm OM cách đều O, A, M, B, nên bốn điểm cùng thuộc <strong>đường tròn đường kính OM</strong>.</p>
          <p>Mặt khác OA = OB là hai bán kính, MA = MB là hai đoạn tiếp tuyến xuất phát từ M. Vì O và M cùng cách đều A, B nên OM là đường trung trực của AB. Vậy <strong>OM vuông góc AB</strong> tại H và HA = HB.</p>`),
      q('B.6b',16,'Chứng minh PC là tiếp tuyến','Thử chứng minh OI × OP bằng OC². Dùng hai tam giác vuông OHP, OIM và tính chất đường cao trong tam giác OAM.',
        r`${circle('b')}<ol>
          <li>H là chân đường cao từ A trong tam giác OAM vuông tại A nên H nằm giữa O và M. Hai tam giác OHA và OAM đồng dạng nên \(OH\cdot OM=OA^2\).</li>
          <li>Góc POM nhọn vì H là hình chiếu của P trên tia OM. Góc IOM cũng nhọn vì OI vuông góc MC tại I. Do P, O, I thẳng hàng, hai tia OP và OI trùng nhau.</li>
          <li>Hai tam giác OHP và OIM vuông tại H và I, có góc tại O bằng nhau nên đồng dạng. Từ OH/OI = OP/OM suy ra \(OI\cdot OP=OH\cdot OM=OC^2\).</li>
          <li>Vậy OI/OC = OC/OP. Hai tam giác OIC và OCP đồng dạng theo cạnh – góc – cạnh vì góc IOC bằng góc COP. Góc OCP tương ứng với góc OIC vuông.</li></ol>
          <p>Do C thuộc đường tròn và OC vuông góc PC, <strong>PC là tiếp tuyến tại C</strong>.</p>
          <p>Đối chiếu <a href="#/g/9/lesson/g9-hk1-2025-2026-vinh-yen-868">Vĩnh Yên · 16c</a>. Chứng minh này không cần OM = 2R; dữ kiện ấy dùng ở ý c.</p>`),
      q('B.6c',14,'Diện tích tam giác CEP theo R','Chọn EP làm đáy. Vì AC là đường kính, BC vuông góc AB. Tính BC, dùng đường cao CB trong tam giác ACP để tìm BP, rồi tìm BE bằng hai tam giác đồng dạng.',
        r`${circle('c')}<p><strong>1. Tính chiều cao CB.</strong> Từ ý b, \(OH=R^2/OM=R/2\), nên HM = 3R/2. Tam giác OHA vuông tại H cho</p>
          \[AH=HB=\frac{\sqrt3}2R.\]
          <p>O, H lần lượt là trung điểm AC, AB nên OH là đường trung bình của tam giác ABC. Do đó BC = 2OH = R và BC song song HM.</p>
          <p><strong>2. Tính BP.</strong> PC vuông góc AC theo ý b. Vì góc ABC chắn đường kính AC, CB vuông góc AP. B là chân đường cao trong tam giác vuông ACP, nằm giữa A và P. Từ hai tam giác BCA và BPC đồng dạng, \(BC^2=BA\cdot BP\), nên</p>
          \[BP=\frac{R^2}{\sqrt3R}=\frac{\sqrt3}3R.\]
          <p><strong>3. Tính BE.</strong> Hai đầu C và M ở hai phía đường AB, có hình chiếu trên AB là B và H. Vì vậy E nằm giữa B và H. Hai tam giác EBC và EHM đồng dạng vì BC song song HM.</p>
          \[\frac{EB}{EH}=\frac{BC}{HM}=\frac23.\]
          <p>Vậy \(EB=2HB/5=\sqrt3R/5\). Do E, B, P theo thứ tự đó, \(EP=EB+BP=8\sqrt3R/15\).</p>
          <p><strong>4. Ghép lại.</strong> Đáy EP có chiều cao CB = R, nên</p>
          \[S_{CEP}=\frac{EP\cdot CB}2=\boxed{\frac{4\sqrt3}{15}R^2}.\]
          <p>Điểm D xác định thêm giao điểm của MC với đường tròn, nhưng cách tính này không cần độ dài liên quan đến D.</p>`),
    ],'B · Câu 6 · Tiếp tuyến và diện tích'],
  ];
  const drills=[
    ['Nếu có 6 đội đấu vòng tròn một lượt, tổng điểm cả giải là 42, có bao nhiêu trận hòa?', 'Có 6 × 5/2 = 15 trận. Nếu không hòa thì có 45 điểm, mỗi trận hòa bớt 1 điểm nên có 3 trận hòa.'],
    ['Hạ đầu thang từ độ cao 6 m xuống 2√3 m, vẫn dùng chiếc thang ban đầu. Góc mới bằng bao nhiêu?', 'Sin của góc mới là 2√3/(4√3) = 1/2 nên góc bằng 30°.'],
    ['Nếu R = 5 cm thì diện tích tam giác CEP bằng bao nhiêu?',r`Thay vào công thức: \(4\sqrt3\cdot25/15=20\sqrt3/3\) cm².`],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
