// Nationwide #45. The square can turn in either direction about the
// midpoint position; the four offsets are measured in perimeter order.
function g9FlowerGarden(x) {
  const offset=216*x/30;
  const p={A:[52,44],B:[268,44],C:[268,260],D:[52,260],
    E:[52+offset,44],F:[268,44+offset],G:[268-offset,260],H:[52,260-offset]};
  const labels={A:[30,27],B:[290,27],C:[290,285],D:[30,285],
    E:[p.E[0],28],F:[289,p.F[1]+5],G:[p.G[0],285],H:[30,p.H[1]+5]};
  const area=x*x+(30-x)**2;
  const number=v=>String(v).replace('.',',');
  const readout=`AE = ${number(x)} m, EB = ${number(30-x)} m. Diện tích ${number(area)} m². `+
    (x===15?'Nhỏ nhất khi E là trung điểm AB.':`Lớn hơn mức nhỏ nhất ${number(area-450)} m².`);
  const html=g9PaperFigure(304,'Vườn hoa là hình vuông EFGH tô màu. Bốn tam giác ở các góc nằm ngoài vườn.',p,labels,
    `<rect class="edge" x="52" y="44" width="216" height="216"/>
    <polygon points="${p.E} ${p.F} ${p.G} ${p.H}" fill="#c7ebe6" stroke="#096f70" stroke-width="2.5"/>
    <path d="M${p.E}L${p.F}" stroke="#a63f1c" stroke-width="3"/>
    <text x="160" y="159" text-anchor="middle">${number(area)} m²</text>`);
  return {html,readout,area};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-flower-garden]')) return;
  const lab=slider.closest('.study-lab');
  const {html,readout}=g9FlowerGarden(slider.valueAsNumber);
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_TA_QUANG_BUU = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  function tree() {
    const top=184-165*Math.tan(40*Math.PI/180);
    const p={A:[72,top],B:[72,236.8],C:[72,184],M:[237,184],D:[237,236.8]};
    return g9PaperFigure(276,'M là mắt người quan sát. Kẻ MC ngang tới thân cây. Chỉ đoạn AC ở trên tầm mắt nằm trong tam giác vuông AMC.',p,
      {A:[59,top-12],B:[57,250],C:[56,189],M:[251,180],D:[252,248]},
      path(`M${p.A}L${p.B} ${p.D} ${p.M} ${p.A} M72 172h12v12`)
      +path('M72 184H237','#096f70')+text(155,259,'5 m')+text(271,216,'1,6 m')+text(193,170,'40°'));
  }
  function proof(step) {
    // Use OM=2R only to draw an example. The slope/angle proof is general.
    const {O,A,B,M,H,C:D,D:C}=g9TwiceRadiusTangents();
    const p={O,A,B,M,H,C,D},labels={O:[100,108],M:[297,117],B:[163,207]};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    let drawing='<circle class="edge" cx="114" cy="113" r="84"/>';
    if(step==='a') {
      labels.A=[156,29];
      drawing+='<circle class="guide" cx="198" cy="113" r="84"/>'+path(line('OAMBO')+' '+line('OM'));
    } else {
      Object.assign(labels,{H:[168,106],D:[57,201],C:[204,158]});
      drawing+=path(line('MO')+' '+line('MD')+' M156 123h10v-10');
      if(step==='b') {
        labels.A=[156,29];
        drawing+=path(line('MAD')+' '+line('AB'))+path(line('AC'),'#096f70');
      } else {
        drawing+=path(line('COD'))+path(line('CHD'),'#096f70',2.5)+path(line('HB'),'#a63f1c',3);
      }
    }
    const captions={a:'Hai tiếp điểm A, B cùng nằm trên đường tròn đường kính MO vẽ bằng nét đứt.',
      b:'MA là cạnh chung của hai tam giác vuông MAO và MAD. Hạ AH và AC xuống hai cạnh huyền.',
      c:'Từ H, xét lần lượt các tia HM, HC, HB, HD. Tia HB vuông góc HM và nằm giữa HC, HD.'};
    return g9PaperFigure(229,captions[step],p,labels,drawing);
  }
  const garden=g9FlowerGarden(10);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['I',1.5,[
      q('I.1a',8,'Tìm nhân tử chung trong hai hiệu căn',
        'Viết √20 thành √10 nhân √2 và √8 thành 2 nhân √2. Sau khi đặt nhân tử chung, hãy kiểm tra nó khác 0.',
        r`<p>Tử số là \(\sqrt{10}(1-\sqrt2)\); mẫu số là \(2(1-\sqrt2)\). Vì √2 khác 1 nên khử được nhân tử chung:</p>
          \[\frac{\sqrt{10}-\sqrt{20}}{\sqrt4-\sqrt8}=\boxed{\frac{\sqrt{10}}2}.\]
          <p>Hai hiệu ban đầu đều âm nên thương dương, phù hợp với kết quả.</p>`),
      q('I.1b',9,'Dấu của hiệu trong căn bậc hai',
        'Dùng giá trị tuyệt đối. Số 1 − √3 có dấu gì? Viết cả hai hạng tử còn lại theo √3.',
        r`<p>Vì √3 > 1 nên \(\sqrt{(1-\sqrt3)^2}=\sqrt3-1\). Mặt khác \(\sqrt{48}=4\sqrt3\) và \(9/\sqrt3=3\sqrt3\).</p>
          <p>Hệ số của √3 là 1 − 4 + 3 = 0. Còn lại <strong>−1</strong>.</p>`),
      q('I.2',7,'Đưa ba căn về cùng một biểu thức',
        'Tách 4x − 4 và (18x − 18)/2 thành tích chứa x − 1. Đọc kĩ vạch căn cuối phủ cả phân số.',
        r`<p>Điều kiện x ≥ 1. Đặt \(t=\sqrt{x-1}\), t ≥ 0. Khi đó căn thứ hai bằng 2t và căn cuối bằng \(\sqrt{9(x-1)}=3t\).</p>
          <p>Phương trình trở thành \(t+\tfrac32\cdot2t-3t=5\), tức t = 5. Suy ra x − 1 = 25 nên <strong>x = 26</strong>. Kiểm tra: 5 + 15 − 15 = 5.</p>`),
    ]],
    ['II',2,[
      q('II',3,'Vé tham quan có cùng mức giảm giá',
        'Mọi vé đều giảm 5% nên có thể khôi phục tổng giá gốc bằng một phép chia. Sau đó lập một dòng đếm người, một dòng tính tiền.',
        r`<p>Đơn vị tiền là nghìn đồng. Số tiền thực trả bằng 95% tổng giá gốc nên trước giảm giá đoàn phải trả 14 535 : 0,95 = 15 300.</p>
          <p>Gọi x là số giáo viên và y là số học sinh, đều nguyên dương. Ta có</p>
          \[\begin{cases}x+y=250,\\80x+60y=15300.\end{cases}\]
          <p>Trừ 60 lần dòng đầu khỏi dòng sau: 20x = 15 300 − 15 000 = 300. Suy ra <strong>15 giáo viên và 235 học sinh</strong>.</p>
          <p>Giá vé sau giảm lần lượt là 76 và 57 nghìn. Thử lại: 15 × 76 + 235 × 57 = 1 140 + 13 395 = 14 535 nghìn đồng.</p>`),
    ]],
    ['III',2,[
      q('III.1',7,'Tính A khi x = 16',
        'Tử dùng x còn mẫu dùng √x. Không thay cả hai bằng 4.',
        r`<p>16 dương và khác 4 nên thỏa điều kiện. Thay x = 16, √x = 4 được \(A=(16+3)/(4-2)=\) <strong>19/2</strong>.</p>`),
      q('III.2',9,'Rút gọn B bằng hiệu hai bình phương',
        'Đặt t = √x. Tử 3t + 6 và mẫu t² − 4 của phân thức thứ hai có chung thừa số nào?',
        r`<p>Với t > 0, t ≠ 2 thì \(3t+6=3(t+2)\) và \(t^2-4=(t-2)(t+2)\). Khử t + 2 dương trong phân thức thứ hai:</p>
          \[B=\frac{t+3}{t-2}-\frac3{t-2}=\frac t{t-2}.\]
          <p>Do đó <strong>\(B=\sqrt x/(\sqrt x-2)\)</strong>, với x > 0, x ≠ 4. Tử dương, mẫu khác 0 nên B khác 0, dùng được làm số chia.</p>`),
      q('III.3',5,'Chứng minh thương luôn lớn hơn 2',
        'Mẫu √x − 2 có thể âm. Hãy rút gọn thương trước. Xét hiệu với 2 rồi hoàn thành bình phương.',
        r`<p>Đặt t = √x > 0, t ≠ 2. Vì B khác 0, ta có</p>
          \[\frac AB=\frac{t^2+3}{t-2}\cdot\frac{t-2}t=\frac{t^2+3}t.\]
          <p>Trừ 2 và biến đổi tử số:</p>
          \[\frac AB-2=\frac{(t-1)^2+2}t.\]
          <p>Tử ít nhất bằng 2, mẫu dương nên hiệu luôn dương. Vậy <strong>A/B > 2</strong>. Không có trường hợp bằng, kể cả khi t = 1.</p>`),
    ]],
    ['IV',4,[
      q('IV.1',12,'Chiều cao cây so với tầm mắt',
        'Kẻ đường ngang qua mắt đến thân cây. Tỉ số tang tính ra toàn bộ chiều cao hay phần cao hơn tầm mắt?',
        r`${tree()}<p>Hai đoạn thẳng đứng CB và MD bằng 1,6 m. Khoảng cách ngang MC bằng 5 m. Từ tam giác vuông AMC có \(AC=5\tan40^\circ\) m.</p>
          <p>Chiều cao cây là \(AB=5\tan40^\circ+1{,}6\approx5{,}7955\) m. Đến phần mười, được <strong>5,8 m</strong>. Nếu quên cộng độ cao mắt thì chỉ tìm được AC.</p>`),
      q('IV.2a',29,'Đường tròn qua M, A, O, B',
        'Nối hai bán kính đến tiếp điểm và tìm cạnh huyền chung của hai tam giác vuông.',
        r`${proof('a')}<p>Tiếp tuyến tại A và B cho OA vuông góc MA, OB vuông góc MB. Hai tam giác MAO và MBO vuông, cùng cạnh huyền MO.</p>
          <p>Trung điểm MO cách đều M, A, O, B. Do đó bốn điểm cùng thuộc <strong>đường tròn đường kính MO</strong>, không phải đường tròn tâm O ban đầu.</p>`),
      q('IV.2b',16,'Đường trung trực và hai hệ thức hình chiếu',
        'Tìm hai điểm cách đều A và B. Sau khi chứng minh vuông góc, so sánh cả hai tích với MA².',
        r`${proof('b')}<ol>
          <li>OA = OB vì là bán kính, MA = MB vì là hai đoạn tiếp tuyến từ M. Vậy OM là trung trực của AB, nên <strong>AB vuông góc OM</strong> tại H.</li>
          <li>Trong tam giác MAO vuông ở A, AH là đường cao. Hai tam giác MHA và MAO đồng dạng (góc M chung và hai góc vuông), do đó MH/MA = MA/MO, hay \(MH\cdot MO=MA^2\).</li>
          <li>AD là đường kính nên góc ACD vuông, tức AC vuông góc MD. Vì MA vuông góc AD, tam giác MAD vuông ở A có đường cao AC. Tương tự, tam giác MCA đồng dạng với MAD, nên \(MC\cdot MD=MA^2\).</li></ol>
          <p>Từ đó <strong>\(MH\cdot MO=MC\cdot MD\)</strong>.</p>`),
      q('IV.2c',14,'Vì sao HB chia đôi góc CHD?',
        'Đổi đẳng thức tích ở ý b thành hai tỉ số khác nhau để chứng minh hai cặp tam giác đồng dạng. Mục tiêu là hai góc MHC và MHD bù nhau.',
        r`${proof('c')}<p><strong>1. So sánh góc bằng đồng dạng.</strong> M, H, O thẳng hàng theo thứ tự đó và M, C, D cũng vậy. Từ ý b:</p>
          <ul><li>MH/MD = MC/MO. Góc HMC bằng góc DMO, nên tam giác MHC đồng dạng với MDO theo cạnh – góc – cạnh. Suy ra góc MHC bằng góc MDO.</li>
          <li>MH/MC = MD/MO. Cũng với góc xen giữa tại M, tam giác MHD đồng dạng với MCO. Suy ra góc MHD bằng góc MCO.</li></ul>
          <p><strong>2. Tìm hai góc bù.</strong> OC = OD nên góc CDO bằng góc DCO. Tia DM trùng DC, còn CM và CD đối nhau. Vậy góc MDO và góc MCO bù nhau, dẫn tới</p>
          \[\widehat{MHC}+\widehat{MHD}=180^\circ.\]
          <p><strong>3. Đặt đúng tia phân giác.</strong> D đối diện A qua O, B đối diện A qua H. Do đó B, C, D cùng phía đối với OM (C nằm trong đoạn MD). Góc MHC bằng góc đáy CDO của tam giác cân nên nhọn; góc MHD tù. Tia HB vuông góc HM nên nằm giữa HC và HD.</p>
          <p>Vì thế góc CHB bằng 90° trừ góc MHC, còn góc BHD bằng góc MHD trừ 90°. Hai hiệu bằng nhau, nên <strong>HB là phân giác góc CHD</strong>.</p>`),
    ]],
    ['V',.5,[
      q('V',5,'Vị trí đỉnh E để vườn hoa nhỏ nhất',
        'Đặt AE = x. So sánh hai tam giác vuông AEH và BFE để tìm BF. Sau đó dùng diện tích hình vuông bằng bình phương cạnh EF.',
        r`<p>Đặt AE = x mét, 0 ≤ x ≤ 30, nên EB = 30 − x. Vì EFGH là hình vuông nên EH = EF và EH vuông góc EF.</p>
          <p>Hai góc AEH và BFE bằng nhau vì cùng phụ với góc BEF. Hai tam giác vuông AEH và BFE bằng nhau theo cạnh huyền – góc nhọn. Do đó BF = AE = x.</p>
          <p>Dùng tam giác vuông EBF, diện tích vườn tính theo m² là</p>
          \[\begin{aligned}S=EF^2&=x^2+(30-x)^2\\&=2x^2-60x+900\\&=2(x-15)^2+450.\end{aligned}\]
          <p>Bình phương không âm nên diện tích nhỏ nhất là <strong>450 m²</strong> khi x = 15, tức <strong>E là trung điểm AB</strong>. Nếu E ở đầu mút, hai hình vuông trùng nhau và diện tích là 900 m².</p>
          <div class="study-lab"><label>Di chuyển E theo độ dài AE (m)<input type="range" min="0" max="30" step="0.5" value="10" data-flower-garden></label>
            ${garden.html}<output aria-live="polite">${garden.readout}</output></div>
          <p>Thử AE = 10 và 20 m. Hai diện tích đều là 500 m² vì khoảng cách từ E đến trung điểm bằng nhau. Thanh trượt chỉ minh họa; phép biến đổi bình phương đúng cho mọi vị trí.</p>`),
    ]],
  ];
  const drills=[
    ['Trong bài II, nếu chỉ giảm 3% thay vì 5%, tổng tiền vé cho cùng đoàn là bao nhiêu?', 'Tổng giá gốc 15.300.000 đồng nhân 0,97 được 14.841.000 đồng.'],
    ['Ở III.3, khi x = 1 thì thương A/B bằng bao nhiêu?', 'A = −4, B = −1 nên thương bằng 4. Cả tử lẫn mẫu đều âm nhưng thương vẫn lớn hơn 2.'],
    ['Đổi cạnh mảnh đất thành 40 m. Diện tích vườn nhỏ nhất bằng bao nhiêu?', 'x² + (40 − x)² = 2(x − 20)² + 800. Diện tích nhỏ nhất là 800 m², vẫn bằng nửa diện tích mảnh đất.'],
  ];
  return {groups,drills};
})();
