// Nationwide #28. A 360 m circuit makes one metre correspond to one degree.
// Time in tenths of a minute keeps lap comparisons exact at 1.5 and 3.6.
function g9Track(tenths) {
  const run=17*tenths, walk=7*tenths;
  const together=tenths>0 && (run-walk)%360===0;
  const opposite=tenths>0 && (run+walk)%360===0;
  const status=tenths===0?'Cùng xuất phát.':together?'Gặp nhau khi cùng chiều.':opposite?'Gặp nhau khi ngược chiều.':'Chưa trùng vị trí ở cả hai hình.';
  const readout=`${String(tenths/10).replace('.',',')} phút: người chạy đi ${run} m, người đi bộ đi ${walk} m. ${status}`;
  function loop(cx,reverse) {
    const point=distance=>{
      const a=distance*Math.PI/180;
      return [cx+57*Math.sin(a),102-57*Math.cos(a)];
    };
    const [x,y]=point(run),[u,v]=point(reverse?-walk:walk);
    return `<text x="${cx}" y="24">${reverse?'Ngược chiều':'Cùng chiều'}</text>
      <circle cx="${cx}" cy="102" r="57" stroke="#627787" stroke-width="2" fill="none"/>
      <path d="M${cx} 34v22" class="edge"/>
      <circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#096f70" stroke-width="3"/>
      <rect x="${u-4}" y="${v-4}" width="8" height="8" fill="#9b451c"/>
      <text x="${cx}" y="107">360 m</text>`;
  }
  return {readout,svg:`<svg viewBox="0 0 320 202" role="img" aria-label="${readout}" text-anchor="middle">
    ${loop(81,true)}${loop(239,false)}
    <circle cx="29" cy="183" r="8" stroke="#096f70" stroke-width="3" fill="none"/><text x="94" y="189">Chạy bộ</text>
    <rect x="182" y="179" width="8" height="8" fill="#9b451c"/><text x="242" y="189">Đi bộ</text></svg>`};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if (!slider.matches?.('input[data-g9-track]')) return;
  const lab=slider.closest('.study-lab');
  const {svg,readout}=g9Track(Math.round(slider.valueAsNumber*10));
  lab.querySelector('.exam-diagram').innerHTML=svg;
  lab.querySelector('output').textContent=readout;
});

const G9_HOANG_QUOC_VIET = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function figure(h,caption,p,labels,drawing) {
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>${text(u,v,name)}`;
    }
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function tree() {
    const height=238*Math.tan(Math.PI/9),y=134-height;
    return figure(184,'A là gốc, B là chỗ gãy, C là ngọn chạm đất. Phải ghép lại AB và BC, không cộng đoạn AC trên mặt đất.',
      {A:[274,134],B:[274,y],C:[36,134]},{A:[287,149],B:[278,y-13],C:[23,149]},
      path('M17 134H301 M262 134V122H274')+path(`M274 134V${y}L36 134`,'#096f70')
        +path('M84 134A48 48 0 0 0 81.105 117.583','#9b451c')+text(119,123,'20°')+text(155,162,'5 m'));
  }
  function arcs() {
    const at=a=>[160+99*Math.cos(a*Math.PI/180),127-99*Math.sin(a*Math.PI/180)];
    const p={A:at(180),C:at(0),D:at(117),E:at(49),O:[160,127]};
    return figure(246,'Cung AD ở bên trái và cung EC ở bên phải được tô đậm. So sánh hai góc cùng nhìn mỗi cung.',p,
      {A:[46,133],C:[274,133],D:[107,25],E:[238,42],O:[160,148]},
      `<circle cx="160" cy="127" r="99" stroke="#73898e" stroke-width="1.5" fill="none"/>`
      +path(`M${p.A}L${p.D} ${p.C} ${p.A} ${p.E} ${p.C} M${p.D}L${p.O} ${p.E}`)
      +`<path d="M${p.A}A99 99 0 0 1 ${p.D} M${p.E}A99 99 0 0 1 ${p.C}" stroke="#096f70" stroke-width="5" fill="none"/>`);
  }
  function tangent(step) {
    const v=42*Math.sqrt(3);
    const p={O:[112,123],A:[280,123],B:[154,123-v],C:[154,123+v],D:[70,123+v],E:[196,123],H:[154,123],M:[238,123-v/3]};
    const line=names=>'M'+[...names].map(n=>p[n].join(' ')).join('L');
    const labels={O:[99,139],B:[154,36],C:[155,216]};
    let drawing=`<circle cx="112" cy="123" r="84" fill="none" stroke="#73898e" stroke-width="1.6"/>`;
    if (step==='a') {
      Object.assign(labels,{A:[294,130],H:[168,118],E:[206,142]});
      drawing+=path(line('ABOCA')+' '+line('OA'))+path(line('BC')+' M154 133h10v-10','#096f70');
    } else if (step==='b') {
      Object.assign(labels,{A:[296,127],M:[243,87],D:[56,210],E:[208,141]});
      drawing+=path(line('ABDM')+' '+line('OA'))+path(line('BE'),'#096f70');
    } else {
      labels.D=[56,210];
      drawing+=path(`M${p.B}A84 84 0 0 1 ${p.C}Z`,'#9b451c','#ffdb9c')+path(line('BDCOB'),'#096f70');
    }
    const caption={
      a:'O và A đều cách đều B và C. Đường OA cắt dây BC tại H.',
      b:'BD là đường kính, BE vuông góc DM. Trong tam giác vuông MBD, E là chân đường cao từ B.',
      c:'Cung nhỏ BC không chứa D. Miền tô màu nằm giữa dây BC và cung nhỏ BC, không bao gồm tam giác OBC.',
    };
    return figure(232,caption[step],p,labels,drawing);
  }
  const track=g9Track(15);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2.5,[
      q('1a',7,'Điều kiện của căn bậc hai',
        'Dấu căn bao trùm 2x − 5. Căn này có nằm ở mẫu hay không?',
        r`<p>Để căn có nghĩa cần \(2x-5\ge0\), tức \(2x\ge5\). Chia cho 2 dương được <strong>\(x\ge5/2\)</strong>. Tại x = 5/2, giá trị căn bằng 0 nên vẫn nhận.</p>`),
      q('1b',8,'Quãng đường ngang của quả bóng',
        'Đọc công thức trên ảnh: cả h và 4,9 đều ở dưới dấu căn. Phân biệt độ cao đánh bóng với chiều cao lưới.',
        r`<p>Độ cao ban đầu là 0,9 m, không phải 0,86 m. Vận tốc ngang là 14 m/s. Theo mô hình đề cho:</p>
         \[\begin{aligned}d&=14\sqrt{\frac{0{,}9}{4{,}9}}\\&=14\sqrt{\frac9{49}}=14\cdot\frac37.\end{aligned}\]
         <p>Vậy bóng đi được <strong>6 m theo phương ngang</strong>. Không cần làm tròn vì 9 và 49 đều là số chính phương.</p>`),
      q('1c',9,'Khử căn ở mẫu và xét dấu',
        'Dùng liên hợp của √7 − 2. Căn còn lại cho giá trị tuyệt đối của một hiệu, hãy so 3 với √7.',
        r`<p>Nhân cả tử và mẫu với \(\sqrt7+2\). Mẫu mới là 7 − 4 = 3, nên phân số bằng \(\sqrt7+2\).</p>
          <p>Vì 9 &gt; 7, ta có \(3-\sqrt7&gt;0\). Do đó \(\sqrt{(3-\sqrt7)^2}=3-\sqrt7\). Tổng hai phần bằng <strong>5</strong>.</p>`),
    ]],
    ['2',1.5,[
      q('2',12,'Phục dựng chiều cao cây trước khi gãy',
        'Từ góc ở C, AC là cạnh kề. Tìm cạnh huyền BC bằng cos và cạnh đối AB bằng tang.',
        r`${tree()}<p>Tam giác ABC vuông tại A, có AC = 5 m và góc C bằng 20°. Chọn chế độ độ (DEG):</p>
          \[\begin{aligned}BC&=5/\cos20^\circ\approx5{,}3209,\\AB&=5\tan20^\circ\approx1{,}8199.\end{aligned}\]
          <p>Đoạn gãy <strong>BC ≈ 5,3 m</strong>, thân còn lại <strong>AB ≈ 1,8 m</strong>. Ghép hai đoạn lại, cây ban đầu cao khoảng <strong>7,1 m</strong>.</p>
          <p>Kiểm tra: BC là cạnh huyền nên dài hơn AC. Nếu ra BC nhỏ hơn 5 m, có thể em đã nhân thay vì chia cho cos.</p>`),
    ]],
    ['3',.5,[
      q('3',3,'Số sách ủng hộ của hai nhóm',
        'Đọc liền cuối trang 1 và đầu trang 2. Gọi số học sinh hai nhóm là x, y. Điều kiện nào đếm người, điều kiện nào đếm sách?',
        r`<p>Gọi x là số bạn tặng 3 quyển, y là số bạn tặng 5 quyển. Mỗi bạn thuộc đúng một nhóm nên:</p>
          \[\begin{cases}x+y=42,\\3x+5y=146.\end{cases}\]
          <p>Trừ 3 lần dòng đầu khỏi dòng sau, được 2y = 146 − 126 = 20, tức y = 10. Còn lại x = 32.</p>
          <p>Vậy <strong>32 bạn tặng 3 quyển, 10 bạn tặng 5 quyển</strong>. Tổng số sách là 96 + 50 = 146 quyển.</p>`),
    ]],
    ['4',.5,[
      q('4',6,'Giải bất phương trình có ngoặc',
        'Nhân hệ số vào từng hạng tử, rồi đưa các hạng tử chứa x về một vế.',
        r`<p>Vế trái \(3(2x-7)+x=7x-21\), vế phải \(4(x-3)=4x-12\). Ta có \(7x-21\le4x-12\), nên \(3x\le9\). Chia 3 dương, được <strong>\(x\le3\)</strong>.</p>
          <p>Kiểm tra tại x = 3, hai vế ban đầu cùng bằng 0 nên nhận điểm biên.</p>`),
    ]],
    ['5',1,[
      q('5',14,'Góc ở tâm, góc nội tiếp và cung bị chắn',
        'Chữ giữa tên góc là đỉnh. Để ghép hai góc cùng chắn một cung, giữ hai đầu mút, đổi đỉnh từ tâm sang một điểm trên đường tròn.',
        r`${arcs()}<p>Một cách chọn dùng đúng các đoạn đã vẽ:</p>
          <ul><li>Góc ở tâm <strong>AOD</strong> và góc nội tiếp <strong>ACD</strong> cùng chắn cung nhỏ AD.</li>
          <li>Góc ở tâm <strong>EOC</strong> và góc nội tiếp <strong>EAC</strong> cùng chắn cung nhỏ EC.</li></ul>
          <p>Hai góc ở tâm đã chọn đều không bẹt. Với góc nội tiếp ACD, phải lấy cung AD không chứa C. Tương tự, cung EC bị chắn bởi góc EAC không chứa A.</p>`),
    ]],
    ['6',1,[
      q('6',3,'Gặp nhau trên đường chạy vòng tròn',
        'Hiểu thời gian đề cho là lần gặp đầu tiên sau khi xuất phát. Khi đi ngược chiều, tổng hai quãng đường bằng một vòng. Khi cùng chiều thì đại lượng nào bằng một vòng?',
        r`<p>Gọi x là vận tốc người chạy, y là vận tốc người đi bộ, đơn vị m/phút, x &gt; y &gt; 0. Mỗi người giữ cùng vận tốc trong hai trường hợp.</p>
          <ol><li>Ngược chiều: hai người cùng khép khoảng cách 360 m trong 1,5 phút nên x + y = 360 : 1,5 = 240.</li>
          <li>Cùng chiều: người chạy hơn người đi bộ đúng 360 m sau 18/5 phút nên \(x-y=360:\frac{18}5=100\).</li>
          <li>Cộng hai phương trình: 2x = 340, nên x = 170 và y = 70.</li></ol>
          <p><strong>Người chạy 170 m/phút, người đi bộ 70 m/phút</strong>, tương ứng 10,2 km/h và 4,2 km/h.</p>
          <div class="study-lab"><strong>Thử lại hai kiểu gặp nhau</strong><div class="exam-diagram">${track.svg}</div>
            <label>Thời gian (phút)<input type="range" min="0" max="3.6" step="0.1" value="1.5" data-g9-track></label>
            <output aria-live="polite">${track.readout}</output></div>
          <p>Kiểm tra: sau 1,5 phút, tổng đường đi 255 + 105 = 360 m. Sau 3,6 phút, hiệu đường đi 612 − 252 = 360 m. Hai hình đều xuất phát ở vạch trên cùng.</p>`),
    ]],
    ['7',3,[
      q('7a',16,'Đường trung trực của dây tiếp điểm',
        'Tìm hai điểm khác nhau cùng cách đều B và C. Không cần số đo bán kính để chứng minh vuông góc.',
        r`${tangent('a')}<p>AB = AC vì là hai tiếp tuyến từ A. OB = OC vì cùng là bán kính. Hai điểm phân biệt A, O cùng nằm trên đường trung trực của BC.</p>
          <p>Vậy <strong>OA vuông góc BC tại H</strong>, đồng thời HB = HC. H là trung điểm dây BC, còn E nằm trên đường tròn.</p>`),
      q('7b',14,'Góc chắn đường kính và hệ thức cạnh góc vuông',
        'Góc BED chắn đường kính nào? Tiếp tuyến tại B tạo với BD một góc bao nhiêu? Viết cos của góc ở M trong hai tam giác.',
        r`${tangent('b')}<p>BD là đường kính, E thuộc đường tròn nên \(\angle BED=90^\circ\). Vậy <strong>tam giác BED vuông tại E</strong>.</p>
          <p>MB nằm trên tiếp tuyến tại B nên \(MB\perp BD\). Tam giác MBD vuông tại B. Vì D, E, M thẳng hàng và BE vuông góc DM, E là chân đường cao từ B xuống cạnh huyền MD.</p>
          <p>Góc BME cũng là góc BMD. Do đó:</p>
          \[\frac{ME}{MB}=\cos\angle BMD=\frac{MB}{MD}.\]
          <p>Nhân chéo cho <strong>\(MB^2=MD\cdot ME\)</strong>. Phải dùng cả MD, không thay bằng đoạn DE.</p>`),
      q('7c',15,'Từ góc nội tiếp đến diện tích viên phân',
        'Góc CDB là góc nội tiếp, không phải góc ở tâm. Để tính viên phân nhỏ, trừ diện tích tam giác OBC khỏi diện tích quạt BOC.',
        r`${tangent('c')}<p>Góc CDB bằng 60° nên cung BC không chứa D có số đo 120°. Đây là cung nhỏ. Diện tích quạt BOC bán kính 3 cm là \(120/360\cdot9\pi=3\pi\) cm².</p>
          <p>Vì tam giác OBC cân ở O nên OH chia đôi góc BOC. Từ góc BOH bằng 60°, ta có \(OH=3/2\) cm, \(BH=3\sqrt3/2\) cm. Suy ra \(BC=3\sqrt3\) cm.</p>
          \[S_{OBC}=\tfrac12 BC\cdot OH=\frac{9\sqrt3}{4}.\]
          <p>Diện tích viên phân bằng \(3\pi-9\sqrt3/4\), khoảng 5,52766 cm². Làm tròn đến phần mười, được <strong>5,5 cm²</strong>.</p>`),
    ]],
  ];
  const drills=[
    ['Theo mô hình Bài 1b, giữ vận tốc và tăng độ cao gấp bốn. Bóng đi ngang bao xa?', 'Khoảng cách nhân √4 = 2 nên bằng 12 m.'],
    ['Nếu 42 học sinh tặng 150 quyển với hai mức như Bài 3, có mấy bạn tặng 5 quyển?', 'Giả sử mỗi bạn đều tặng 3 quyển thì còn thiếu 24. Mỗi bạn đổi sang mức 5 thêm 2 quyển nên có 12 bạn.'],
    ['Vẫn hai vận tốc ở Bài 6, đổi sang đường chạy dài 480 m. Khi đi cùng chiều, lần đầu gặp lại sau bao lâu?', 'Hiệu vận tốc 100 m/phút. Tính 480 : 100 = 4,8 phút, tức 4 phút 48 giây.'],
  ];
  return {groups,drills};
})();
