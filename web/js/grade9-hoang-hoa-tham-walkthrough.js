// Nationwide #17. The PDF has two image-only question pages and no key.
// Marks belong to whole problems. Do not assign invented subpart scores.
const G9_HOANG_HOA_THAM = (() => {
  const r=String.raw;
  const shape=(d,stroke='#334d5b',fill='none')=>`<path d="${d}" stroke="${stroke}" stroke-width="1.7" fill="${fill}"/>`;
  const label=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function fan() {
    const ray=(t,R)=>[160+R*Math.cos(t*Math.PI/180),156+R*Math.sin(t*Math.PI/180)];
    const sector=R=>`M160 156L${ray(205,R)}A${R} ${R} 0 0 1 ${ray(335,R)}Z`;
    return diagram(188,'Hình quạt gồm cả phần từ tâm O đến cung AB. Hai bán kính tạo góc 130°, không phải góc bẹt.',
      shape(sector(133),'#096f70','#e1f1eb')+shape(sector(31),'#9b451c','#fae9d8')
      +label(29,111,'A')+label(291,111,'B')+label(160,177,'O')+label(160,113,'130°')+label(86,102,'30 cm'));
  }
  // In centimetres A=(0,0), C=(6,0). BH is the vertical chord line.
  // Use exact coordinates throughout, including the intersection beyond K.
  function construction(step) {
    const h=4*Math.SQRT2/3;
    const [ox,oy,scale,height]=[[33,115,42,158],[91,107,34,214],[126,127,50,253]][step];
    const scene={A:[0,0],B:[2/3,h],H:[2/3,0],C:[6,0],D:[2/3,-h],K:[2,0],E:[-2/3,h],M:[10/3,h]};
    const points=Object.fromEntries(Object.entries(scene).map(([name,[x,y]])=>[name,[ox+scale*x,oy-scale*y]]));
    const line=names=>'M'+[...names].map(name=>points[name].join(' ')).join('L');
    const labels=[
      {A:[24,131],B:[60,23],C:[296,127],H:[61,138]},
      {A:[79,124],B:[119,28],C:[306,112],D:[119,196],H:[127,99],K:[166,126]},
      {A:[113,145],B:[169,21],D:[160,244],E:[84,22],H:[172,120],K:[239,142],M:[303,30]},
    ][step];
    const circle=`<circle cx="${ox}" cy="${oy}" r="${2*scale}" fill="none" stroke="#627787" stroke-width="1.5"/>`;
    const rightH=shape(`M${points.H}v-9h9v9`);
    const rightB=shape(`M${points.B}l${-10/3} ${10*h/2} ${10*h/2} ${10/3} ${10/3} ${-10*h/2}`);
    const caption=[
      'AC là cạnh huyền. BH vuông góc AC tại H. Hai tam giác ABC và ABH đều có góc A.',
      'A là tâm. AC vuông góc với dây BD tại H, nên hai điểm B, D đối xứng qua AC. Điểm K nằm trên đoạn AC.',
      'Phóng to hình gần A. D, H, B thẳng hàng; D, K, M thẳng hàng. Phần tô màu là hình thang BHKM, hai đáy HK và BM.',
    ][step];
    let drawing='';
    if (step===0) {
      drawing=shape(line('ABCA'))+shape(line('BH'),'#096f70')+rightB+rightH+label(24,70,'2 cm')+label(172,138,'6 cm');
    } else if (step===1) {
      drawing=circle+shape(line('ABCDA'))+shape(line('AC'),'#096f70')+shape(line('BD'),'#9b451c')+rightB+rightH;
    } else {
      drawing=shape(line('BHKM')+'Z','#096f70','#d6eee7')+circle+shape(line('BDE'))+shape(line('EM'),'#096f70')
        +shape(line('AK'),'#096f70')+shape(line('DM'),'#9b451c')+rightH;
    }
    for (const [name,[x,y]] of Object.entries(labels)) {
      const [cx,cy]=points[name];
      drawing+=`<circle data-point="${name}" cx="${cx}" cy="${cy}" r="2.6" class="dot"/>`+label(x,y,name);
    }
    return diagram(height,caption,drawing);
  }
  function garden() {
    return diagram(207,'Kẻ đường cao từ đầu mút đáy nhỏ. Phần I là hình chữ nhật; phần II là tam giác vuông có cạnh đáy bằng hiệu hai đáy.',
      shape('M43 40H193V160H43Z','#096f70','#e1f1eb')+shape('M193 40L268 160H193Z','#9b451c','#fae9d8')
      +shape('M43 149H54V160 M193 149H204V160')+label(118,27,'x')+label(24,105,'h')+label(118,106,'I · nhà')
      +label(219,133,'II')+label(118,184,'x')+label(231,184,'5 m'));
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',1.75,[
      q('1a',7,'Căn của một bình phương',
        'Viết căn của bình phương thành giá trị tuyệt đối. So sánh √5 với 2 trước khi bỏ hai dấu gạch.',
        r`<p>Vì \(5&gt;4\) nên \(\sqrt5&gt;2\). Do đó:</p>
          \[\sqrt{(\sqrt5-2)^2}=|\sqrt5-2|=\sqrt5-2.\]
          <p>Phần còn lại là \(\sqrt{20}=2\sqrt5\). Cộng các căn cùng loại được <strong>\(3\sqrt5-2\)</strong>.</p>
          <p>Nếu trong ngoặc là \(2-\sqrt5\) thì phải đổi dấu khi bỏ giá trị tuyệt đối. Căn bậc hai số học không âm.</p>`),
      q('1b',9,'Tách căn chung và dùng biểu thức liên hợp',
        '30 và 42 cùng chia hết cho số nào để sau khi tách căn, tử số xuất hiện đúng hiệu ở mẫu? Phân số cuối cần nhân với liên hợp.',
        r`<ol><li>Ta có \(\sqrt{30}=\sqrt6\sqrt5\), \(\sqrt{42}=\sqrt6\sqrt7\). Tách \(\sqrt6\) ra ngoài rồi khử \(\sqrt5-\sqrt7\ne0\). Phân số đầu bằng \(\sqrt6\).</li>
          <li>Hạng tử giữa là \(4\sqrt{\frac32}=4\cdot\frac{\sqrt6}2=2\sqrt6\).</li>
          <li>Nhân cả tử và mẫu của phân số cuối với \(\sqrt6+2\). Mẫu mới là \(6-4=2\), nên phân số đó bằng \(3(\sqrt6+2)\).</li></ol>
          <p>Giữ dấu trừ trước <em>cả</em> ngoặc:</p>
          \[\begin{aligned}&\sqrt6+2\sqrt6-3(\sqrt6+2)\\&=3\sqrt6-3\sqrt6-6=\boxed{-6}.\end{aligned}\]`),
    ]],
    ['2',1.75,[
      q('2a',4,'Phương trình tích',
        'Một tích bằng 0 khi ít nhất một thừa số bằng 0. Đừng chia cả hai vế cho một thừa số chứa x.',
        r`<p>Từ \((2x+10)(8x-12)=0\), xét hai trường hợp:</p>
         <ul><li>\(2x+10=0\) cho \(x=-5\).</li><li>\(8x-12=0\) cho \(x=12/8=3/2\).</li></ul>
         <p>Vậy \(S=\{-5;\frac32\}\). Mỗi giá trị làm một trong hai thừa số bằng 0.</p>`),
      q('2b',4,'Giữ điều kiện trước khi khử mẫu',
        'Đặt x ra ngoài ở mẫu vế phải. Liệt kê các giá trị bị loại, sau đó nhân từng phân thức với mẫu chung.',
        r`<p>Vì \(x^2-5x=x(x-5)\), cần \(x\ne0\) và \(x\ne5\). Nhân hai vế với \(x(x-5)\) khác 0:</p>
          \[\begin{aligned}3(x-5)+2x&=2x-3,\\3x-15&=-3,\\3x&=12.\end{aligned}\]
          <p><strong>x = 4</strong> thỏa điều kiện. Thử lại: vế trái bằng \(3/4-2=-5/4\), vế phải bằng \(5/(16-20)=-5/4\).</p>`),
      q('2c',6,'Bất phương trình có hai vế chứa x',
        'Trừ 5x ở cả hai vế để hệ số của x còn lại là số dương. Có cần lấy cả điểm biên không?',
        r`<p>Từ \(5x-5&gt;9x-13\), trừ \(5x\) rồi cộng 13 vào cả hai vế được \(8&gt;4x\). Chia cho 4 dương, giữ chiều: <strong>\(x\lt2\)</strong>.</p>
         <p>Tại x = 2 cả hai vế cùng bằng 5 nên không nhận. Tại x = 1, ta có \(0&gt;-4\), đúng với miền nghiệm.</p>`),
    ]],
    ['3',1,[
      q('3',3,'Sĩ số và số tiền quyên góp',
        'Dùng đơn vị nghìn đồng. Lấy sĩ số lớp có ít học sinh hơn làm ẩn, rồi biểu diễn sĩ số lớp còn lại.',
        r`<p>Gọi x và y lần lượt là số học sinh 9A, 9B, đều là số nguyên dương. Lớp 9A nhiều hơn 3 bạn, nên \(x=y+3\). Tổng tiền của mỗi lớp bằng mức trung bình nhân sĩ số.</p>
          \[\begin{aligned}25x+30y&=2550,\\25(y+3)+30y&=2550,\\55y&=2475,\\y&=45.\end{aligned}\]
          <p>Vậy x = 48. Đổi lại sang đồng:</p>
          <ul><li><strong>9A: 48 bạn</strong>, góp 48 × 25.000 = <strong>1.200.000 đồng</strong>.</li>
          <li><strong>9B: 45 bạn</strong>, góp 45 × 30.000 = <strong>1.350.000 đồng</strong>.</li></ul>
          <p>Kiểm tra: 48 − 45 = 3 và tổng đúng 2.550.000 đồng. Lớp ít học sinh hơn vẫn góp nhiều hơn vì mức trung bình cao hơn.</p>`),
    ]],
    ['4',1,[
      q('4',15,'Diện tích quạt giấy',
        'Một vòng tròn ứng với 360°. Hãy lấy đúng phần diện tích ứng với góc ở tâm, không dùng công thức độ dài cung.',
        r`${fan()}<p>Đề cho bán kính 30 cm, không phải đường kính. Cả hình tròn có diện tích \(900\pi\) cm². Hình quạt chiếm \(130/360\) của hình tròn đó.</p>
          \[\begin{aligned}S&=\frac{130}{360}\cdot900\pi\\&=325\pi\ \text{cm}^2.\end{aligned}\]
          <p>Giữ π đến bước cuối: \(325\pi\approx1021{,}0176\). Làm tròn đến hàng phần trăm được <strong>1.021,02 cm²</strong>. Góc 130° nhỏ hơn 180° nên diện tích phải nhỏ hơn nửa hình tròn.</p>`),
    ]],
    ['5',1,[
      q('5a',5,'Giá ba ti vi ở cửa hàng A',
        'Hai chiếc đầu chỉ được giảm một lần. Chiếc thứ ba được giảm tiếp trên số tiền nào?',
        r`<p>Mỗi chiếc sau lần giảm đầu còn 88% giá niêm yết: 18.500.000 × 0,88 = 16.280.000 đồng.</p>
          <p>Chỉ chiếc thứ ba được giảm tiếp 5%: 16.280.000 × 0,95 = 15.466.000 đồng. Tổng tiền:</p>
          \[\begin{aligned}&2\cdot16\,280\,000+15\,466\,000\\&=48\,026\,000\ \text{đồng}.\end{aligned}\]
          <p>Mức giảm thực của chiếc thứ ba là \(1-0{,}88\cdot0{,}95=0{,}164\), tức 16,4%, không phải 17%. <a href="#/g/6/lesson/g6-b43">Ôn cách tính phần trăm</a>.</p>`),
      q('5b',5,'So sánh hai hóa đơn',
        'Ở B, mua đủ ba chiếc thì ưu đãi áp dụng cho cả đơn hàng. So tổng tiền thay vì chỉ so giá chiếc thứ ba.',
        r`<p>Tại B, mỗi chiếc còn 85% giá: 18.500.000 × 0,85 = 15.725.000 đồng. Ba chiếc hết <strong>47.175.000 đồng</strong>.</p>
          <p>Ở A phải trả 48.026.000 đồng. Hiệu hai hóa đơn là 48.026.000 − 47.175.000 = 851.000 đồng. Anh Minh nên <strong>chọn B, tiết kiệm 851.000 đồng</strong>.</p>
          <p>Kiểm tra: hai chiếc đầu ở B mỗi chiếc rẻ hơn 555.000 đồng, chiếc cuối đắt hơn 259.000 đồng. Lợi tổng cộng 2 × 555.000 − 259.000 = 851.000 đồng.</p>`),
    ]],
    ['6',3,[
      q('6a',11,'Góc đến phút và đường cao đến phần mười',
        'Ở tam giác ABC, dùng cạnh kề và cạnh huyền của góc A. Đổi phần lẻ của độ sang phút bằng phép nhân 60. Dùng số đo chưa làm tròn khi tính độ dài.',
        r`${construction(0)}<p>Tam giác ABC vuông tại B. Ta có \(\cos A=AB/AC=2/6=1/3\). Chọn chế độ độ (DEG) trên máy tính:</p>
          \[A=\arccos(1/3)\approx70{,}528779^\circ.\]
          <p>Phần lẻ là \(0{,}528779\ldots\cdot60\approx31{,}73\) phút. Suy ra <strong>\(\angle BAC\approx70^\circ32'\)</strong>.</p>
          <p>Không làm tròn giữa chừng. Theo Pythagore, \(BC=\sqrt{6^2-2^2}=4\sqrt2\). Tính diện tích ABC theo hai đáy cho \(AB\cdot BC=AC\cdot BH\).</p>
          \[BH=\frac{2\cdot4\sqrt2}{6}=\frac{4\sqrt2}3.\]
          <p>Vậy <strong>BH ≈ 1,9 cm</strong>, nhỏ hơn cạnh huyền AB của tam giác ABH như mong đợi.</p>`),
      q('6b',16,'Phân giác và tiếp tuyến tại D',
        'BD là một dây. Đường qua tâm A vuông góc BD tại H cho ta điều gì về H? Thử gấp hình theo AC.',
        r`${construction(1)}<ol>
          <li>B và D nằm trên đường tròn tâm A nên AB = AD. Lại có \(AH\perp BD\). Đường vuông góc từ tâm tới dây chia đôi dây nên HB = HD.</li>
          <li>Hai tam giác ABH và ADH bằng nhau theo cạnh – cạnh – cạnh: AB = AD, BH = DH và AH chung. Do H nằm trên đoạn BD, tia AH nằm giữa AB và AD. Vậy \(\angle BAH=\angle HAD\); tia AC chính là <strong>phân giác góc BAD</strong>.</li>
          <li>C nằm trên đường trung trực AC của BD nên CB = CD. Hai tam giác ABC và ADC có ba cặp cạnh tương ứng bằng nhau. Suy ra \(\angle ADC=\angle ABC=90^\circ\).</li>
          </ol><p>CD vuông góc với bán kính AD tại D thuộc đường tròn, nên <strong>CD là tiếp tuyến tại D</strong>. Việc CD chỉ trông như chạm đường tròn trên hình chưa phải chứng minh.</p>`),
      q('6c',14,'Diện tích BHKM bằng hai đường trung bình',
        'Trong tam giác DBE, hãy nối hai trung điểm A và H. Chuyển kết quả song song sang tam giác DBM để tìm quan hệ giữa HK và BM.',
        r`${construction(2)}<p><strong>1. Tìm HK.</strong> Trong tam giác ABH vuông tại H, \(AH=AB\cos A=2/3\) cm. Vì AK = AB = 2 cm, thứ tự là A, H, K, C. Vậy \(HK=2-2/3=4/3\) cm.</p>
          <p><strong>2. Tìm đáy còn lại.</strong> A là trung điểm DE vì DE là đường kính, H là trung điểm DB theo ý b. Trong tam giác DBE, AH là đường trung bình nên \(AH\parallel EB\). Vì A, H, K thẳng hàng và E, B, M thẳng hàng, \(HK\parallel BM\).</p>
          <p>Trong tam giác DBM, đường qua trung điểm H song song BM cắt DM ở trung điểm. Giao điểm đó là K vì D, K, M thẳng hàng. Suy ra \(BM=2HK=8/3\) cm. <a href="#/g/8/lesson/g8-b16">Ôn đường trung bình của tam giác</a>.</p>
          <p><strong>3. Tính diện tích.</strong> BHKM là hình thang có đáy HK, BM và chiều cao BH. Dùng BH chính xác ở ý a:</p>
          \[\begin{aligned}S_{BHKM}&=\frac{HK+BM}2\cdot BH\\&=\frac{4/3+8/3}2\cdot\frac{4\sqrt2}3\\&=\boxed{\frac{8\sqrt2}3\ \text{cm}^2}.\end{aligned}\]
          <p>Kiểm tra bằng phép trừ: tam giác DHK có đáy và chiều cao bằng nửa của DBM nên chiếm 1/4 diện tích. Phần tô màu phải chiếm 3/4 diện tích DBM.</p>`),
    ]],
    ['7',.5,[
      q('7',4,'Diện tích sân và hai đáy lô đất',
        'Đặt chiều cao hình thang là h. Phần sân và cả lô có chung chiều cao. Tính tỉ số hai diện tích trước khi tìm x.',
        r`${garden()}<p>Theo cách chia vuông vức trong hình, kẻ đường phân cách vuông góc với hai đáy. Mép dưới của sân dài \((x+5)-x=5\) m. Gọi h là chiều cao tính bằng mét, với h và x dương.</p>
          <p>Diện tích sân là \(5h/2\), diện tích cả lô là \((2x+5)h/2\). Cùng một thừa số h/2 nên có thể khử:</p>
          \[\begin{aligned}\frac5{2x+5}&=\frac15,\\2x+5&=25,\\x&=10.\end{aligned}\]
          <p><strong>Đáy nhỏ 10 m, đáy lớn 15 m.</strong> Thử lại: tỉ lệ là 5/(10 + 15) = 1/5. Không cần giả sử chiều cao bằng đáy nhỏ hay đo độ dài trên hình.</p>`),
    ]],
  ];
  const drills=[
    ['Đổi 130° thành 120° và giữ bán kính 30 cm. Tính diện tích chính xác.',r`Góc chiếm 1/3 vòng tròn nên diện tích là \(900\pi/3=300\pi\) cm².`],
    ['Cùng giá và ưu đãi, nếu mua 4 ti vi thì cửa hàng nào rẻ hơn?', 'A: 2 × 16.280.000 + 2 × 15.466.000 = 63.492.000 đồng. B: 4 × 15.725.000 = 62.900.000 đồng. B rẻ hơn 592.000 đồng.'],
    ['Giữ hình Bài 6 nhưng tăng đồng thời AB và AC lên gấp đôi. Diện tích BHKM thay đổi thế nào?',r`Tỉ số AB/AC không đổi, mọi độ dài gấp đôi. Diện tích gấp bốn, bằng \(32\sqrt2/3\) cm².`],
  ];
  return {groups,drills};
})();
