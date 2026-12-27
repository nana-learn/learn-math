// Nationwide #19: Đặng Trần Côn. Two scanned pages, no marking guide.
// In 7b, AB < AC does not exclude AB = BC, in which case H and F coincide.
const G9_DANG_TRAN_CON = (()=>{
  const r=String.raw, root=Math.sqrt(3);
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function garden() {
    return diagram(256,'Bồn tròn tiếp xúc cạnh trái và cạnh dưới như trong hình đề. Chiều rộng vườn gồm một đường kính và khoảng trống phía trên.',
      path('M45 37H266.6V221H45Z','#096f70','#e1f1eb')+`<circle cx="125" cy="141" r="80" fill="#fff" stroke="#9b451c" stroke-width="2"/>`
      +path('M125 37V61M119 37H131M119 61H131M45 141H125')+`<circle cx="125" cy="141" r="3" fill="#334d5b"/>`
      +text(156,23,'1,57x + 12 (m)')+text(151,54,'3 m')+text(87,131,'x')+text(14,133,'2x')
      +text(34,34,'A')+text(34,238,'B')+text(278,238,'C')+text(278,34,'D')+path('M39 61H29V221H39'));
  }
  function mountain() {
    const top=167-228/root;
    return diagram(207,'Trong mô hình của đề, AC nằm ngang, AB là chiều cao. Tia BC tạo với mặt đất góc 30° tại C.',
      path(`M51 167V${top}L279 167Z`,'#096f70','#e1f1eb')+path('M51 154H64V167 M242 167A37 37 0 0 1 246.96 148.5')
      +text(40,182,'A')+text(45,24,'B')+text(291,181,'C')+text(165,190,'1 707 m')+text(219,156,'30°')+text(30,104,'? m'));
  }
  function geometry(step) {
    // Unit radius, B=(0,0), D=(0,2). Choose A and C giving angles
    // A=60°, B=75°, C=45°. Parts a and b are proved for general acute ABC.
    const area=step==='area', R=area?60:105, ox=area?82:154, oy=area?180:251;
    const points={A:[-1,1],B:[0,0],C:[root/2,1.5],D:[0,2],O:[0,1],F:[0,1.5],T:[2*root,0]};
    function foot(P,U,V) {
      const x=V[0]-U[0],y=V[1]-U[1];
      const ratio=((P[0]-U[0])*x+(P[1]-U[1])*y)/(x*x+y*y);
      return [U[0]+x*ratio,U[1]+y*ratio];
    }
    const {A,B,C}=points;
    const H=foot(B,A,C);
    Object.assign(points,{H,J:foot(H,A,B),K:foot(C,A,B),I:[root/2-1,.5]});
    const pix=name=>[ox+R*points[name][0],oy-R*points[name][1]];
    const line=names=>'M'+[...names].map(pix).join('L');
    const circle=`<circle cx="${ox}" cy="${oy-R}" r="${R}" stroke="#627787" stroke-width="1.5" fill="none"/>`;
    const captions={
      a:'B, O, D thẳng hàng. BH vuông góc AC. So hai tam giác vuông BHA và BCD qua góc A và góc D.',
      b:'Kẻ HJ vuông góc AB tại J. Nét đứt JF là đường cần chứng minh đi qua H. Hình minh họa trường hợp H khác F.',
      c:'I là giao điểm của hai đường cao BH và CK. Nối AI, AD và CD để so sánh hai cạnh đối của AICD.',
      area:'Phần tô màu có biên BT, TC và cung nhỏ CB. Tứ giác OBTC gồm hai tam giác OBT và OCT; bỏ đi quạt tròn BOC.',
    };
    let drawing=circle;
    let labels={A:[35,150],B:[154,272],C:[261,93],D:[154,27],O:[168,151],H:[108,116]};
    if (area) {
      drawing=path(`${line('BTC')}A60 60 0 0 1 ${pix('B')}Z`,'#096f70','#ffdb9c')+circle
        +path(line('DBTD'))+path(line('CO')+' '+line('OT'),'#096f70')+path('M82 170H92V180');
      labels={B:[73,199],O:[68,125],D:[82,45],C:[143,79],T:[302,190]};
    } else {
      drawing+=path(line('ABCA'))+path(line('BD')+' '+line('CD'))+path(line('BH'),'#096f70');
      if (step==='a') drawing+=path(line('OA')+' '+line('OC'),'#9b451c');
      if (step==='b') {
        drawing+=path(line('AD')+' '+line('CF')+' '+line('HJ'),'#096f70')
          +`<path d="${line('JF')}" class="guide"/>`+path('M154 104H164V93.5');
        Object.assign(labels,{J:[62,186],F:[160,83]});
      }
      if (step==='c') {
        drawing+=path(line('AICDA')+'Z','#9b451c','rgba(255,215,146,.22)')+path(line('CK'),'#096f70');
        Object.assign(labels,{I:[130,188],K:[109,231]});
      }
    }
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=pix(name);
      drawing+=`<circle data-point="${name}" cx="${x}" cy="${y}" class="dot" r="2.5"/>`+text(u,v,name);
    }
    return diagram(area?214:284,captions[step],drawing);
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',4,'Phương trình có hai mẫu khác nhau',
        'Viết điều kiện trước. Mỗi phân thức bên trái thiếu nhân tử nào để có cùng mẫu với vế phải?',
        r`<p>Điều kiện: x khác 2 và −1. Nhân cả hai vế với \((x-2)(x+1)\) khác 0, ta được:</p>
         \[\begin{aligned}3(x+1)+5(x-2)&=x+2,\\8x-7&=x+2,\\7x&=9.\end{aligned}\]
         <p>Vậy <strong>\(x=9/7\)</strong>, thỏa điều kiện. Kiểm tra: \(x-2=-5/7\), \(x+1=16/7\). Thay lại, vế trái là \(-21/5+35/16=-161/80\), đúng bằng vế phải.</p>`),
      q('1b',2,'Giải hệ bằng cách khử x',
        'Nhân phương trình thứ hai với 2 để x có cùng hệ số ở hai dòng. Khi trừ, đặt ngoặc quanh cả vế bị trừ.',
        r`<p>Ta có \(2x-5y=17\) và \(2x+4y=-10\). Lấy dòng đầu trừ dòng sau:</p>
         \[-9y=17-(-10)=27.\]
         <p>Do đó y = −3. Thay vào \(x+2y=-5\) được \(x-6=-5\), tức x = 1. Nghiệm là <strong>(1; −3)</strong>.</p>
         <p>Thử lại: 2 − 5 × (−3) = 17 và 1 + 2 × (−3) = −5.</p>`),
    ]],
    ['2',1.75,[
      q('2a',8,'Tách căn cùng loại',
        'Viết 125 và 45 thành tích của 5 với một số chính phương. Giữ hệ số phân số trước căn cuối.',
        r`<p>\(\sqrt{125}=5\sqrt5\) và \(\sqrt{45}=3\sqrt5\). Khi đó:</p>
          \[\begin{aligned}A&=3\sqrt5+10\sqrt5-2\sqrt5\\&=\boxed{11\sqrt5}.\end{aligned}\]
          <p>Ở hạng tử cuối, hệ số là \(-\frac23\cdot3=-2\), không phải −6.</p>`),
      q('2b',9,'Biến căn lồng thành tổng hai căn',
        'Đưa 4√40 về dạng 2√(uv) với u + v = 28. Sau đó dùng liên hợp để làm mất căn ở mẫu.',
        r`<p>Vì \(4\sqrt{40}=2\sqrt{160}\), ta tìm hai số có tổng 28, tích 160. Chọn 20 và 8:</p>
          \[28+4\sqrt{40}=(\sqrt{20}+\sqrt8)^2.\]
          <p>Tổng trong ngoặc dương, nên căn đầu bằng \(2\sqrt5+2\sqrt2\). Với hai phân số:</p>
          \[\begin{aligned}\frac{15}{\sqrt5-\sqrt2}&=\frac{15(\sqrt5+\sqrt2)}{5-2}\\&=5\sqrt5+5\sqrt2,\\\frac6{\sqrt2}&=3\sqrt2.\end{aligned}\]
          <p>Trừ <em>cả hai</em> hạng tử của thương thứ nhất. Hệ số của √2 là 2 − 5 + 3 = 0, hệ số của √5 là 2 − 5 = −3. Vậy <strong>\(B=-3\sqrt5\)</strong>.</p>`),
    ]],
    ['3',1,[
      q('3',3,'Loại phần đã biết trước khi lập hệ',
        'Tách 9 quyển tập khỏi cả số sản phẩm lẫn số tiền. Lúc này chỉ còn hai loại hàng chưa biết số lượng.',
        r`<p>Tính theo nghìn đồng. Chín quyển tập hết 9 × 12 = 108. Còn 29 − 9 = 20 sản phẩm với tổng tiền 288 − 108 = 180.</p>
          <p>Gọi x là số bút, y là số móc khóa (số nguyên dương). Ta có:</p>
          \[\begin{cases}x+y=20,\\7x+15y=180.\end{cases}\]
          <p>Trừ đi 7 lần phương trình thứ nhất khỏi phương trình thứ hai được 8y = 40, nên y = 5 và x = 15. Khách mua <strong>15 cây bút và 5 móc khóa</strong>.</p>
          <p>Kiểm tra: 9 + 15 + 5 = 29; tiền hàng là 108 + 105 + 75 = 288 nghìn đồng.</p>`),
    ]],
    ['4',.75,[
      q('4',6,'Tối đa số phần quà trong ngân sách',
        'Nếu có x bộ dụng cụ thì còn bao nhiêu phần bánh kẹo? “Không vượt quá” có cho phép dùng đúng 500 nghìn đồng không?',
        r`<p>Gọi x là số bộ dụng cụ. Vì cần đủ hai loại nên x nguyên, từ 1 đến 31. Số phần bánh kẹo là 32 − x. Tính theo nghìn đồng:</p>
          \[\begin{aligned}18x+12(32-x)&\le500,\\6x+384&\le500,\\6x&\le116.\end{aligned}\]
          <p>Vậy \(x\le19\frac13\). Số nguyên lớn nhất có thể chọn là <strong>19 bộ dụng cụ</strong>, kèm 13 phần bánh kẹo.</p>
          <p>Kiểm tra hai mốc: 19 bộ hết tổng cộng 498 nghìn; chuyển thêm một phần bánh kẹo thành bộ dụng cụ sẽ tốn thêm 6 nghìn, thành 504 nghìn, vượt ngân sách.</p>`),
    ]],
    ['5',1,[
      q('5a',4,'Diện tích vườn trừ diện tích bồn hoa',
        'Dọc theo chiều rộng, bồn chiếm trọn một đường kính chứ không phải một bán kính. Phần nào còn cách mép vườn 3 m?',
        r`${garden()}<p>Đáy bồn chạm BC theo hình. Từ AD tới BC, đi qua khoảng trống 3 m rồi qua đường kính 2x, nên chiều rộng là 2x + 3. Dùng π ≈ 3,14 như đề, tính theo m²:</p>
          \[\begin{aligned}S&=(1{,}57x+12)(2x+3)\\&\quad-3{,}14x^2\\&=3{,}14x^2+4{,}71x+24x\\&\quad+36-3{,}14x^2\\&=\boxed{28{,}71x+36}.\end{aligned}\]
          <p>Số hạng bậc hai mất đi vì \(1{,}57\cdot2=3{,}14\). Nếu thay bằng giá trị π trên máy, phép triệt tiêu này không còn chính xác.</p>`),
      q('5b',4,'Tìm bán kính rồi kiểm tra bồn có vừa vườn',
        'Thay diện tích còn lại vào kết quả ý a. Sau khi tìm x, so đường kính với cả hai cạnh khu vườn.',
        r`<p>Từ \(28{,}71x+36=323{,}1\) được \(28{,}71x=287{,}1\). Vậy <strong>x = 10 m</strong>.</p>
          <p>Đường kính 20 m vừa với hai cạnh 27,7 m và 23 m, cách AD đúng 3 m. Tính lại: 27,7 × 23 − 3,14 × 10² = 637,1 − 314 = 323,1 m².</p>`),
    ]],
    ['6',.5,[
      q('6',12,'Ước lượng chiều cao núi Bà Đen',
        'Đứng ở góc C, cạnh nào đối diện và cạnh nào kề? Độ dài 1.707 m nằm trên mặt đất, không phải trên tia nắng.',
        r`${mountain()}<p>Trong tam giác ABC vuông tại A, \(\tan30^\circ=AB/AC\). Suy ra:</p>
          \[\begin{aligned}AB&=1707\cdot\frac{\sqrt3}3\\&=569\sqrt3\approx985{,}54\ \text{m}.\end{aligned}\]
          <p>Làm tròn đến mét, được <strong>986 m</strong> theo mô hình của đề. Đây là độ cao so với đường ngang AC, không phải một phép đo trực tiếp so với mực nước biển.</p>`),
    ]],
    ['7',3,[
      q('7a',11,'Góc chắn đường kính và tích hai đoạn',
        'Tìm góc vuông trong tam giác BCD. Viết sin của hai góc cùng chắn dây BC trong hai tam giác vuông khác nhau.',
        r`${geometry('a')}<p>BD là đường kính nên \(\angle BCD=90^\circ\), tức <strong>CD vuông góc BC</strong>. Có thể thấy điều này từ hai tam giác cân OBC và OCD: hai góc tại C cộng lại bằng tổng hai góc tại B và D của tam giác BCD.</p>
          <p>Ta có \(\angle BAC=\angle BDC\) vì hai <a href="#/g/9/lesson/c9-b27">góc nội tiếp</a> cùng chắn cung nhỏ BC. Tam giác ABC nhọn nên A nằm trên cung lớn BC; D đối diện B qua tâm nên cũng nằm trên cung lớn.</p>
          <details class="check"><summary>Nếu chưa học góc nội tiếp</summary>
            <p>O nằm trong tam giác nhọn ABC. Nối OA, OB, OC. Ba tam giác cân ở O cho \(\angle BAO=\angle ABO\), \(\angle OAC=\angle OCA\) và \(\angle OBC=\angle OCB\). Cộng các góc của ABC được \(2\angle BAC+2\angle OBC=180^\circ\). Vậy góc BAC phụ với góc OBC, cũng như góc BDC.</p>
          </details>
          <p>Trong tam giác ABH và DBC vuông lần lượt tại H và C:</p>
          \[\frac{BH}{AB}=\sin\angle BAC=\frac{BC}{BD}.\]
          <p>Nhân chéo được <strong>\(HB\cdot DB=AB\cdot BC\)</strong>.</p>`),
      q('7b',12,'Hình chiếu và đường song song',
        'Tính cos của góc CBD trong hai tam giác vuông. Với phần song song, kẻ thêm HJ vuông góc AB rồi so BJ/BA với BF/BD.',
        r`${geometry('b')}<p><strong>Hệ thức về BF.</strong> Trong tam giác BCF và BCD, cùng xét góc tại B. Ta có \(BF/BC=BC/BD\) nên <strong>\(BC^2=BF\cdot BD\)</strong>.</p>
          <p><strong>Chứng minh song song khi H khác F.</strong> Gọi J là chân đường vuông góc từ H xuống AB. Trong tam giác vuông BHA, J nằm giữa B và A. Lấy cos góc HBA trong hai tam giác BHJ và BHA, được \(BJ/BH=BH/BA\), nên \(BJ\cdot BA=BH^2\).</p>
          <p>Từ đó và ý a:</p>
          \[\begin{aligned}\frac{BJ}{BA}&=\left(\frac{BH}{BA}\right)^2\\&=\left(\frac{BC}{BD}\right)^2=\frac{BF}{BD}.\end{aligned}\]
          <p>Trong tam giác BAD, định lí Thalès đảo cho \(JF\parallel AD\). Mà \(AD\perp AB\) vì BD là đường kính, nên JF và JH cùng vuông góc AB tại J. Vậy J, H, F thẳng hàng, do đó <strong>HF ∥ AD</strong> khi H và F phân biệt.</p>
          <p><strong>Trường hợp đề chưa loại:</strong> một tam giác có góc A và C cùng 50°, góc B bằng 80° vẫn nhọn và có AB &lt; AC. Khi ấy AB = BC, nên BH là đường trung trực của AC và đi qua O. Do đó BH nằm trên BD, còn CH vuông góc BD. Suy ra H trùng F, không xác định được đường thẳng HF. Hệ thức về BF vẫn đúng.</p>`),
      q('7c',15,'Tìm AI và diện tích giới hạn bởi tiếp tuyến, cát tuyến và cung nhỏ',
        'I là giao điểm hai đường cao. Hãy dùng đường cao thứ ba để tìm một hình bình hành. Khi tính diện tích, nối OT và trừ đúng phần quạt tròn.',
        r`${geometry('c')}<p><strong>1. Tính AI.</strong> I là trực tâm của ABC nên AI vuông góc BC. Theo a, CD cũng vuông góc BC, vậy \(AI\parallel CD\). Vì \(CI\perp AB\) và \(AD\perp AB\) nên \(CI\parallel AD\). Do đó AICD là hình bình hành, suy ra AI = CD.</p>
          <p>Theo a, \(\angle BDC=\angle BAC=60^\circ\). Trong tam giác vuông BCD, \(CD=BD\cos60^\circ=2R\cdot\frac12=R\). Vậy <strong>AI = R</strong>.</p>
          ${geometry('area')}<p><strong>2. Xác định các đoạn.</strong> BT là tiếp tuyến nên BT vuông góc BD. Tam giác DBT vuông tại B, có góc D bằng 60°. Vì thế \(BT=BD\tan60^\circ=2\sqrt3R\), \(DT=BD/\cos60^\circ=4R\). T nằm trên tia DC và DT lớn hơn DC, do đó CT = DT − DC = 3R.</p>
          <p><strong>3. Tính phần tô màu.</strong> Tam giác OCD đều vì OD = OC = CD = R. Vậy góc BOC bằng 120°. Tứ giác OBTC gồm hai tam giác:</p>
          <ul><li>OBT vuông tại B nên \(S_{OBT}=OB\cdot BT/2=\sqrt3R^2\).</li>
          <li>OCT và OCD có cùng đường cao từ O tới DT. Vì CT = 3CD nên \(S_{OCT}=3S_{OCD}=3\sqrt3R^2/4\).</li></ul>
          <p>Trừ diện tích quạt BOC bằng \(\pi R^2/3\). Kết quả theo R là:</p>
          \[\boxed{S=\left(\frac{7\sqrt3}{4}-\frac{\pi}{3}\right)R^2}.\]
          <p>Kiểm tra đơn vị: AI tỉ lệ với R, còn diện tích tỉ lệ với R². Không được thay cung nhỏ BC bằng dây BC.</p>`),
    ]],
  ];
  const drills=[
    ['Vẫn mua 29 món, 9 quyển tập và giữ ba đơn giá. Nếu tổng tăng thêm 16.000 đồng, số móc khóa mới là bao nhiêu?', 'Đổi một bút thành một móc khóa làm tăng 8.000 đồng. Đổi hai bút thì có 7 móc khóa và 13 bút.'],
    ['Nếu cô Hồng mang đủ 504.000 đồng, tối đa mua được mấy bộ dụng cụ trong 32 phần quà?', '384 + 6x ≤ 504 cho x ≤ 20. Chọn 20 bộ và 12 phần bánh kẹo vừa hết 504.000 đồng.'],
    ['Trong Câu 7c, nếu bán kính tăng gấp 3 còn các góc giữ nguyên, AI và diện tích thay đổi thế nào?', 'AI gấp 3 lần vì AI = R. Diện tích gấp 9 lần vì tất cả hạng tử đều chứa R².'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
