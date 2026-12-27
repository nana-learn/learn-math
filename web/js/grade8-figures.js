// Three layers per diagram. The same calculation supplies both the still
// image and the live version when a student moves a slider.
const {g8Figure, g8Diagonals, g8Section, g8Product, g8Square, g8Bars, g8Draws, g8Hole, g8Lines, g8Scale, g8Pyramid} = (() => {
  const blue='#62d5ef', green='#a4dc8e', gold='#ffca75', ink='#eee';
  const path=(d,c=ink,fill='none',dashed=false)=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}" fill-opacity=".19"${dashed?' stroke-dasharray="6 4"':''}/>`;
  const text=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
  const labels=(...rows)=>rows.map(row=>text(...row)).join('');
  const centre=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${ink}"/>`;
  function figure(n,height,caption,parts) {
    return `<figure class="figure" data-animation="g8-b${n}">
      <svg viewBox="0 0 320 ${height}" role="img" font-size="15" aria-label="${caption}">
        ${parts.map((part,i)=>`<g class="g8s${i+1}">${part}</g>`).join('')}
      </svg><figcaption>${caption}</figcaption></figure>`;
  }
  function rows(n,caption,a,b,c) {
    return figure(n,145,caption,[text(160,28,a,blue),text(160,72,b,gold),text(160,116,c,green)]);
  }
  const figures={
    1:figure(1,159,'Nhân phần số, cộng số mũ của từng biến rồi ghép các kết quả.',[
      text(160,26,'(−3x²y) × (2xy²)')+path('M160 35V46H58V57 M160 46V57 M160 46H262V57'),
      labels([58,80,'−3 × 2',gold],[160,80,'x² × x',blue],[262,80,'y × y²',green]),
      labels([58,106,'−6',gold],[160,106,'x³',blue],[262,106,'y³',green],[160,144,'−6x³y³']),
    ]),
    2:figure(2,157,'Hai hạng tử bậc 4 triệt tiêu. Chỉ xét bậc sau khi bỏ chúng.',[
      labels([53,35,'5x⁴',gold],[139,35,'+ 3x²',blue],[222,35,'− 5x⁴',gold],[282,35,'+ 7']),
      path('M33 40L74 21M193 40L251 21M53 47V60H222V47',gold)+text(137,81,'5x⁴ − 5x⁴ = 0',gold),
      text(160,128,'3x² + 7   →   bậc 2',green),
    ]),
    3:figure(3,170,'Phép trừ là cộng với đa thức đối. Cả ba hạng tử ở hàng thứ hai đều đổi dấu.',[
      labels([160,26,'(4x² − 2x + 5) − (x² − 3x − 1)'],[86,66,'4x²',blue],[162,66,'−2x',blue],[239,66,'+5',blue]),
      labels([35,103,'+'],[86,103,'−x²',gold],[162,103,'+3x',gold],[239,103,'+1',gold])+path('M49 117H269'),
      labels([86,146,'3x²',green],[162,146,'+x',green],[239,146,'+6',green]),
    ]),
    5:rows(5,'Cùng chia cho 3xy. Nhân thương với 3xy để xem có thu lại đủ hai hạng tử không.',
      '(9x²y − 6xy²) : (3xy)','9x²y : (3xy) − 6xy² : (3xy)','3x − 2y'),
    7:figure(7,171,'Ba cách chọn b từ ba ngoặc tạo ba tích giống nhau, mỗi tích bằng a²b.',[
      text(160,27,'(a + b)(a + b)(a + b)'),
      labels([61,67,'b · a · a',gold],[160,67,'a · b · a',gold],[259,67,'a · a · b',gold])
        +labels([61,96,'a²b',blue],[160,96,'a²b',blue],[259,96,'a²b',blue]),
      path('M61 108V119H259V108 M160 119V130',green)+text(160,152,'3a²b',green),
    ]),
    8:rows(8,'Nhóm để tạo ra cùng một ngoặc. Đọc từ dưới lên là phép nhân kiểm tra.',
      'ax + ay + bx + by','a(x + y) + b(x + y)','(a + b)(x + y)'),
    9:figure(9,201,'Kẻ AC. Mỗi góc tại A và C được tách thành hai phần, không mất góc nào.',[
      path('M53 62L217 28 273 132 82 158Z')+labels([40,59,'A'],[223,21,'B'],[286,140,'C'],[76,177,'D']),
      path('M53 62L217 28 273 132Z',blue,blue)+text(177,70,'180°',blue),
      path('M53 62L273 132 82 158Z',gold,gold)+text(139,130,'180°',gold)+text(176,189,'180° + 180° = 360°',green),
    ]),
    10:figure(10,203,'Gấp theo đường nét đứt: A trùng B, D trùng C. Hai đường chéo cũng chồng khít.',[
      path('M104 39H216L278 144H42Z')+labels([94,31,'A'],[226,31,'B'],[293,151,'C'],[27,151,'D']),
      path('M160 12V162',ink,'none',true)+path('M68 144A26 26 0 0 0 55.22 121.61 M252 144A26 26 0 0 1 264.78 121.61',green),
      path('M104 39L278 144',blue)+path('M216 39L42 144',gold)+text(160,188,'AD = BC    ·    AC = BD',green),
    ]),
    11:figure(11,201,'Hai đường chéo cắt nhau ở O. Dấu một vạch và hai vạch chỉ hai cặp đoạn bằng nhau khác nhau.',[
      path('M101 35H281L219 147H39Z')+labels([93,26,'A'],[288,27,'B'],[228,161,'C'],[27,161,'D']),
      path('M101 35L219 147 M126 67l8 -8 M186 123l8 -8',blue)+text(88,186,'OA = OC',blue),
      path('M281 35L39 147 M216 59l5 11 M221 57l5 11 M94 115l5 11 M99 113l5 11',gold)+centre(160,91)+labels([159,74,'O'],[232,186,'OB = OD',gold]),
    ]),
  };
  const signed=n=>n<0?`−${-n}`:String(n);
  const term=(n,variable='')=>n===0?'':` ${n<0?'−':'+'} ${Math.abs(n)===1 && variable?'':Math.abs(n)}${variable}`;
  function product(k) {
    const result=`2x²${term(8+k,'x')}${term(4*k)}`;
    const kx=k===0?'0':k===1?'x':k===-1?'−x':`${signed(k)}x`;
    const parts=[
      path('M27 48H293V169H27Z M27 88H293 M27 128H293 M109 48V169 M201 48V169')
        +labels([68,73,'×'],[155,73,'x',blue],[247,73,'4',blue],[68,113,'2x',gold]),
      labels([160,28,`(2x${term(k)})(x + 4)`],[68,154,signed(k),gold],[155,113,'2x²'],[247,113,'8x',green],[155,154,kx,green],[247,154,signed(4*k)]),
      text(160,202,result,green),
    ];
    return {parts,readout:`k = ${signed(k)}. Hai ô xanh lá cho hệ số của x là 8 + (${signed(k)}) = ${signed(8+k)}. Tích thu gọn: ${result}.`};
  }
  function square(b) {
    const width=16*b, end=160+width, bottom=123+width;
    const box=(x,y,w,h,c)=>path(`M${x} ${y}h${w}v${h}h${-w}Z`,c,c);
    const parts=[
      box(64,27,96,96,blue)+labels([112,19,'6'],[48,80,'6'],[112,80,'36',blue]),
      box(160,27,width,96,gold)+box(64,123,96,width,gold)
        +labels([(160+end)/2,19,b],[48,(123+bottom)/2+5,b],[(160+end)/2,80,6*b,gold],[112,(123+bottom)/2+5,6*b,gold]),
      box(160,123,width,width,green)+text((160+end)/2,(123+bottom)/2+5,b*b,green)
        +text(160,246,`(6 + ${b})² = 36 + ${12*b} + ${b*b}`),
    ];
    return {parts,readout:`b = ${b}. Hai hình chữ nhật màu vàng có tổng diện tích ${6*b} + ${6*b} = ${12*b}. Cả hình vuông có diện tích ${(6+b)**2} đơn vị vuông.`};
  }
  const algebra={4:product,6:square};
  for (const [n,h,caption,label,min,max] of [
    [4,222,'Đổi k trong (2x + k)(x + 4). Khi nào hai ô xanh lá triệt tiêu nhau?','Số hạng k',-9,4],
    [6,262,'Giữ a = 6. Tìm hai phần có diện tích bằng nhau trong hình vuông cạnh a + b.','Độ dài b',2,6],
  ]) {
    const state=algebra[n](2);
    figures[n]=figure(n,h,caption,state.parts)+`<div class="study-lab" data-g8-algebra="${n}">
      <label>${label}<input type="range" min="${min}" max="${max}" value="2"></label>
      <output aria-live="polite">${state.readout}</output></div>`;
  }
  // Fractions of AB and AC measured from A in tenths. In the converse
  // activity the student moves only E, so an almost-parallel line can fail.
  const triangle=path('M150 31L40 181H270Z')+labels([150,21,'A'],[28,194,'B'],[282,194,'C']);
  function section(left,right) {
    const D=[150-11*left,31+15*left], E=[150+12*right,31+15*right];
    const parallel=left===right;
    return {
      parts:[triangle,
        path(`M${D}L150 31 ${E}`,blue)+centre(...D)+centre(...E)+labels([D[0]-15,D[1]+4,'D'],[E[0]+15,E[1]+4,'E']),
        path(`M${D}L${E}`,gold)+text(160,218,`AD/AB = ${left}/10    ·    AE/AC = ${right}/10`,blue)+text(160,244,parallel?'DE ∥ BC':'DE không song song BC',gold)],
      readout:`AD/AB = ${left}/10, AE/AC = ${right}/10. `+(parallel?`DE song song BC, DE/BC = ${left}/10.`:'Hai tỉ số khác nhau nên DE không song song BC.'),
    };
  }
  for (const n of [12,15]) {
    const same=n===12, value=same?5:3;
    const caption=same?'D và E di chuyển cùng tỉ lệ từ A. Hãy xem độ dài DE thay đổi thế nào.':'Giữ D cố định. Di chuyển E đến khi DE song song BC.';
    const state=section(same?value:6,value);
    figures[n]=figure(n,260,caption,state.parts)+`<div class="study-lab" data-g8-section="${n}">
      <label>${same?'Vị trí D và E':'Vị trí E'} · số phần mười tính từ A<input type="range" min="2" max="8" value="${value}"></label>
      <output aria-live="polite">${state.readout}</output></div>`;
  }
  figures[13]=figure(13,231,'Đường chéo AC chia EF thành hai đoạn. EK ứng với đáy CD, còn KF ứng với đáy AB.',[
    path('M96 36H224L288 180H32Z')+labels([85,29,'A'],[235,29,'B'],[300,192,'C'],[20,192,'D'],[160,26,'8'],[160,204,'16']),
    path('M96 36L288 180',ink,'none',true)+centre(168,90)+text(177,79,'K'),
    path('M72 90H168',blue)+path('M168 90H248',gold)+labels([57,96,'E'],[262,96,'F'],[117,110,'EK',blue],[213,110,'KF',gold]),
  ]);
  figures[16]=figure(16,229,'M, N là hai trung điểm. Đáy BC dài gấp đôi MN.',[
    triangle,
    path('M95 106H210',gold)+centre(95,106)+centre(210,106)+labels([79,111,'M'],[226,111,'N'],[153,97,'18 m',gold]),
    path('M126 72l-8 -6 M71 147l-8 -6 M173 72l9 -7 M177 77l9 -7 M233 147l9 -7 M237 152l9 -7',blue)+text(155,205,'BC = ? m',green),
  ]);
  // AB = 6, AC = 9 and BC = 10 at 24 units/cm. The two feet are
  // orthogonal projections of D onto AB and AC, not visual estimates.
  const apex=[106,174-24*Math.sqrt(36-2.75**2)];
  function perpendicular(x) {
    const u=x-apex[0], v=174-apex[1];
    const t=((136-apex[0])*u+v*v)/(u*u+v*v);
    const a=apex[0]+t*u, b=apex[1]+t*v;
    const scale=8/Math.hypot(u,v), sign=x===40?-1:1;
    const dx=u*scale,dy=v*scale;
    return path(`M136 174L${a} ${b}l${dx} ${dy} ${-sign*dy} ${sign*dx} ${-dx} ${-dy}`,green);
  }
  figures[17]=figure(17,231,'AD là phân giác. Hai nét xanh lá là hai chiều cao bằng nhau kẻ từ D xuống AB và AC.',[
    path(`M40 174L${apex} 280 174Z`)+labels([106,32,'A'],[26,184,'B'],[294,184,'C'],[54,106,'6'],[211,105,'9']),
    path(`M${apex}L136 174`,gold)+labels([136,196,'D',gold],[84,196,'?'],[208,196,'?']),
    perpendicular(40)+perpendicular(280)+text(160,220,'BC = 10 cm',green),
  ]);
  const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  const paper=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="${green}"/>`;
  figures[14]=figure(14,206,'Khối lượng giấy thu gom. Các tổ 1, 2, 3 có lần lượt 4, 5, 3 hình tròn. Mỗi hình tròn ứng với 2 kg.',[
    labels([160,24,'Giấy thu gom'],[54,65,'Tổ 1'],[54,105,'Tổ 2'],[54,145,'Tổ 3']),
    [4,5,3].map((n,row)=>repeat(n,i=>paper(104+40*i,60+40*row))).join(''),
    paper(123,181)+text(177,187,'= 2 kg',green),
  ]);
  figures[18]=figure(18,190,'Ba lớp 8A, 8B, 8C có 40, 30, 30 học sinh. Mỗi hàng được chia làm năm phần bằng nhau. Chọn ngẫu nhiên một phần năm số bạn trong từng lớp.',[
    labels([38,44,'8A'],[38,90,'8B'],[38,136,'8C'],[268,44,'40 bạn'],[268,90,'30 bạn'],[268,136,'30 bạn']),
    [32,24,24].map((size,j)=>repeat(5,i=>path(`M${69+size*i} ${24+46*j}h${size}v28h${-size}Z`,blue,blue))).join(''),
    [32,24,24].map((size,j)=>path(`M69 ${24+46*j}h${size}v28h${-size}Z`,gold,gold)).join('')+text(160,173,'Tỉ lệ chọn: 1/5 mỗi lớp',gold),
  ]);
  function bar(x,y,w,height,c) {
    return `<rect x="${x}" y="${y-height}" width="${w}" height="${height}" fill="${c}" fill-opacity=".7"/>`;
  }
  // Keep the grid visible without drawing it through a number above a bar.
  const barLabel=(...args)=>`<g stroke="#333" stroke-width="3" paint-order="stroke">${text(...args)}</g>`;
  function group(values,x,c) {
    return values.map((v,i)=>bar(x+79*i,192,25,6*v,c)+barLabel(x+12+79*i,185-6*v,v,c)).join('');
  }
  figures[19]=figure(19,240,'Số sách mượn theo tuần. Trong mỗi cặp, cột trái là lớp 8A, cột phải là lớp 8B. Số liệu ghi trong bảng trên.',[
    path('M39 42V192H301')+labels([45,25,'Cuốn'],[23,197,'0'],[23,137,'10'],[23,77,'20'],[89,219,'Tuần 1'],[168,219,'Tuần 2'],[247,219,'Tuần 3'])+path('M39 132H301 M39 72H301','#777','none',true),
    group([12,16,20],61,blue)+text(139,25,'Trái: 8A',blue),
    group([8,20,12],92,gold)+text(246,25,'Phải: 8B',gold),
  ]);
  // The top tick stays at 60. Use one scale for both columns, even when
  // the student deliberately changes the baseline to a misleading value.
  function bars(base) {
    const scale=144/(60-base);
    const parts=[
      path('M44 40V184H298')+labels([160,20,'Số lượt mượn'],[115,207,'Tuần trước'],[232,207,'Tuần sau'],[25,46,'60']),
      text(25,118,(60+base)/2)+path('M44 112H298','#777','none',true)+text(25,190,base,base?gold:ink)
        +[48,52].map((value,i)=>bar(82+117*i,184,66,(value-base)*scale,i?gold:blue)+barLabel(115+117*i,177-(value-base)*scale,value)).join(''),
      text(160,236,base?`Trục bị cắt tại ${base}`:'Trục bắt đầu từ 0',base?gold:green),
    ];
    const readout=`Mốc ${base}. Hai phần cột nhìn thấy ứng với ${48-base} và ${52-base} đơn vị. Số liệu vẫn là 48 và 52 lượt, chênh nhau 4 lượt.`;
    return {parts,readout};
  }
  const chart=bars(0);
  figures[20]=figure(20,250,'Dữ liệu mô phỏng: tuần trước 48 lượt mượn, tuần sau 52 lượt. Kéo mốc dưới của trục đến 46 rồi trở về 0 để so sánh.',chart.parts)
    +`<div class="study-lab" data-g8-bars><label>Mốc dưới của trục đứng<input type="range" min="0" max="46" step="2" value="0"></label>
      <output aria-live="polite">${chart.readout}</output></div>`;
  figures[21]=figure(21,147,'Mẫu x² − 4 bằng 0 ở hai điểm trống trên trục số. Phải loại cả hai.',[
    text(160,27,'x² − 4 = (x − 2)(x + 2)',blue),
    path('M17 74H303l-8 -5m8 5-8 5')+repeat(7,i=>path(`M${40+40*i} 70v8`)+text(40+40*i,102,signed(i-3))),
    [80,240].map(x=>`<circle cx="${x}" cy="74" r="6" fill="#333" stroke="${gold}" stroke-width="3"/>`).join('')+text(160,134,'x ≠ −2 và x ≠ 2',gold),
  ]);
  figures[23]=rows(23,'Đưa về cùng mẫu x(x + 1). Nhân cả tử và mẫu với nhân tử còn thiếu, x khác 0 và −1.',
    '1/x + 1/(x + 1)','Tử mới: (x + 1) + x','(2x + 1) / [x(x + 1)]');
  figures[24]=rows(24,'Đảo phân thức làm số chia, không đảo phân thức đầu. B, C và D đều phải khác 0.',
    'A/B : C/D','A/B × D/C','AD / BC');
  figures[25]=figure(25,184,'Ở mỗi dòng, làm cùng một phép tính ở hai vế để giữ nguyên tập nghiệm.',[
    labels([79,30,'3x + 4'],[160,30,'='],[240,30,'19']),
    labels([79,62,'− 4',gold],[240,62,'− 4',gold],[79,98,'3x'],[160,98,'='],[240,98,'15']),
    labels([79,128,': 3',blue],[240,128,': 3',blue],[79,162,'x',green],[160,162,'=',green],[240,162,'5',green]),
  ]);
  figures[26]=figure(26,202,'Phần tăng gồm hai dải rộng 2 m và một ô vuông cạnh 2 m. Hình minh họa không theo tỉ lệ.',[
    path('M36 37H231V136H36Z',blue,blue)+labels([134,24,'x + 10'],[18,92,'x'],[134,92,'Diện tích cũ',blue]),
    path('M231 37H276V136H231Z M36 136H231V181H36Z',gold,gold)+labels([254,92,'2x',gold],[134,163,'2(x + 10)',gold]),
    path('M231 136H276V181H231Z',green,green)+labels([254,163,'4',green],[296,162,'2'],[254,24,'2']),
  ]);
  // One grid unit = 20 SVG units on both axes. Clip analytically to the
  // visible window so steep lines never run through the caption or legend.
  const xy=(x,y)=>[160+20*x,120-20*y];
  const grid=`<g stroke="#555" stroke-width="1">${repeat(13,i=>`<path d="M${40+20*i} 20V220"/>`)}${repeat(11,i=>`<path d="M40 ${20+20*i}H280"/>`)}</g>`
    +path('M29 120H293l-7 -4m7 4-7 4 M160 226V10l-4 7m4-7 4 7')
    +labels([306,125,'x'],[177,18,'y'])
    +[[-4,0],[4,0],[0,-4],[0,4]].map(([x,y])=>barLabel(160+20*x-(x?0:15),120-20*y+(x?17:5),signed(x||y))).join('');
  function line(a,b,c,dash=false) {
    const limits=a===0?[-6,6]:[(-5-b)/a,(5-b)/a].sort((u,v)=>u-v);
    const x=Math.max(-6,limits[0]), y=Math.min(6,limits[1]);
    return path(`M${xy(x,a*x+b)}L${xy(y,a*y+b)}`,c,'none',dash);
  }
  function point(x,y,c,open=false) {
    const [u,v]=xy(x,y);
    return `<circle cx="${u}" cy="${v}" r="5" fill="${open?'#333':c}" stroke="${c}" stroke-width="2.5"/>`;
  }
  function hole(x) {
    const missing=x===2;
    const readout=missing?'x = 2: mẫu bằng 0 nên phân thức không xác định. Điểm (2; 4) bị loại.':`x = ${signed(x)}: mẫu bằng ${signed(x-2)}. Giá trị phân thức là ${signed(x+2)}.`;
    return {readout,parts:[grid,line(1,2,blue)+point(2,4,gold,true),
      (missing?'':point(x,x+2,green))+text(160,251,missing?'(2; 4) không thuộc đồ thị':`(${signed(x)}; ${signed(x+2)})`,missing?gold:green)]};
  }
  const probe=hole(1);
  figures[22]=figure(22,267,'Mỗi ô là một đơn vị. Trên đường y = x + 2, bỏ điểm (2; 4) để biểu diễn phân thức (x² − 4)/(x − 2).',probe.parts)
    +`<div class="study-lab" data-g8-hole><label>Thử giá trị x<input type="range" min="-4" max="3" value="1"></label><output aria-live="polite">${probe.readout}</output></div>`;
  figures[27]=figure(27,267,'Với x chỉ nhận −2, −1, 0, 1, 2, đồ thị y = x² − 1 gồm năm điểm rời nhau. Hai đầu vào có thể cho cùng một đầu ra.',[
    grid,
    [-2,-1,0,1,2].map(x=>point(x,x*x-1,blue)).join(''),
    point(-2,3,gold)+point(2,3,gold)+text(160,251,'f(−2) = f(2) = 3',gold),
  ]);
  figures[28]=figure(28,267,'A(0; 4) và B(2; 0) là hai giao điểm với trục. Điểm (1; 2) dùng để kiểm tra.',[
    grid,
    point(0,4,gold)+point(2,0,gold)+labels([177,37,'A',gold],[213,110,'B',gold]),
    line(-2,4,blue)+point(1,2,green)+text(160,251,'y = −2x + 4',blue),
  ]);
  function lines(a,b) {
    const relation=a!==1?'cắt nhau':b===1?'trùng nhau':'song song';
    const x=a!==1?(1-b)/(a-1):null;
    const formula=a===0?signed(b):`${a===1?'':a===-1?'−':signed(a)}x${term(b)}`;
    const readout=`a = ${signed(a)}, b = ${signed(b)}. Hai đường ${relation}. `+(a===0?'Đường vàng nằm ngang, hàm số là hằng số.':a!==1?'Hai hệ số góc khác nhau.':b===1?'Cả hệ số góc và tung độ gốc đều bằng nhau.':'Cùng hệ số góc, khác tung độ gốc.');
    return {readout,parts:[grid,line(1,1,blue)+text(78,251,'y = x + 1',blue),
      line(a,b,gold,true)+text(231,251,`y = ${formula}`,gold)+(x===null?'':point(x,x+1,green))]};
  }
  const pair=lines(-1,1);
  figures[29]=figure(29,267,'Đường xanh liền y = x + 1 cố định. Đổi a và b của đường vàng nét đứt y = ax + b. Chấm xanh lá chỉ giao điểm duy nhất nếu có.',pair.parts)
    +`<div class="study-lab" data-g8-lines><label>Hệ số góc a<input type="range" name="slope" min="-3" max="3" value="-1"></label>
      <label>Tung độ gốc b<input type="range" name="intercept" min="-2" max="2" value="1"></label><output aria-live="polite">${pair.readout}</output></div>`;
  figures[30]=figure(30,214,'Tung hai lần. Lần đầu sấp cho SS, SN. Lần đầu ngửa cho NS, NN. Mỗi đường từ trái sang phải là một kết quả.',[
    labels([45,22,'Bắt đầu'],[132,22,'Lần 1'],[254,22,'Hai lần'])+centre(44,118),
    path('M44 118L114 68 M44 118L114 168',blue)+labels([131,74,'S',blue],[131,174,'N',blue]),
    path('M148 68L222 43 M148 68L222 93 M148 168L222 143 M148 168L222 193',gold)
      +labels([250,49,'SS'],[250,99,'SN'],[250,149,'NS'],[250,199,'NN']),
  ]);
  function marble(i) {
    const x=47+45*i;
    return `<circle cx="${x}" cy="65" r="18" fill="${i<2?'#ff907d':blue}"/>`+text(x,70,i+1,'#222');
  }
  figures[31]=figure(31,157,'Sáu viên đồng khả năng. Viên 1 và 2 màu đỏ, bốn viên còn lại màu xanh.',[
    text(160,27,'Rút ngẫu nhiên 1 viên'),repeat(6,marble),
    path('M28 94V104H111V94 M118 94V104H291V94')+labels([69,130,'Đỏ: 2','#ff907d'],[204,130,'Xanh: 4',blue]),
  ]);
  // One bounded list per visible lab, discarded with the page. Store the
  // cumulative count at every draw so each plotted point is reproducible.
  const experiments=new WeakMap();
  function draws(previous,count,random=Math.random) {
    const series=count?previous.slice():[];
    for (let i=0;i<count && series.length<1000;i++) {
      const red=Math.floor(random()*6)<2;
      series.push((series.at(-1)??0)+(red?1:0));
    }
    const n=series.length, hits=series.at(-1)??0;
    const x=i=>48+244*i/Math.max(10,n);
    const y=i=>179-144*series[i-1]/i;
    const trace=n?path('M'+series.map((_,j)=>`${x(j+1)} ${y(j+1)}`).join('L'),gold)
      +`<circle cx="${x(n)}" cy="${y(n)}" r="4" fill="${gold}"/>`:text(170,93,'Chưa rút viên nào',gold);
    const readout=n ? `Lần cuối: ${hits>(series[n-2]??0)?'đỏ':'xanh'}. Số lần đỏ: ${hits}/${n}. Tỉ lệ: ${(100*hits/n).toFixed(1).replace('.',',')}%.${n===1000?' Đã đủ 1 000 lần. Chọn “Làm lại” để thử tiếp.':''}`
      : 'Chưa có xác suất thực nghiệm. Chọn số lần rút để bắt đầu.';
    return {series,readout,parts:[
      path('M48 35V179H292')+labels([168,21,'Tỉ lệ đỏ'],[23,40,'1'],[23,184,'0'],[52,201,'0'],[172,222,'Số lần rút']),
      path('M48 131H292',blue,'none',true)+text(23,136,'1/3',blue),
      trace+text(285,201,Math.max(10,n)),
    ]};
  }
  const initial=draws([],0);
  figures[32]=figure(32,236,'Nét đứt xanh: xác suất đỏ theo mô hình là 1/3. Đường vàng: tỉ lệ đỏ thực nghiệm. Mỗi lần rút xong đều trả lại viên bi.',initial.parts)
    +`<div class="study-lab" data-g8-experiment><strong>Rút bi có hoàn lại</strong>
      <div class="actions">${[1,10,100].map(n=>`<button type="button" class="btn" data-g8-draw="${n}">Rút ${n} lần</button>`).join('')}
        <button type="button" class="btn ghost" data-g8-draw="0">Làm lại</button></div>
      <output aria-live="polite">${initial.readout}</output></div>`;
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-g8-draw]');
    if (!button) return;
    const lab=button.closest('[data-g8-experiment]');
    const state=draws(experiments.get(lab)??[],Number(button.dataset.g8Draw));
    experiments.set(lab,state.series);
    for (const b of lab.querySelectorAll('button[data-g8-draw]')) {
      const count=Number(b.dataset.g8Draw);
      b.disabled=count>1000-state.series.length;
    }
    update(lab,state);
  });
  figures[33]=figure(33,221,'ABC có ba cạnh 3, 4, 5; DEF có các cạnh tương ứng 6, 8, 10. Cạnh dài nhất luôn ứng với cạnh dài nhất.',[
    path('M33 158V104L105 158Z M33 149H42V158',blue)+labels([24,174,'A'],[28,94,'B'],[110,174,'C'],[17,136,'3'],[67,179,'4'],[78,120,'5']),
    path('M144 158V50L288 158Z M144 149H153V158',gold)+labels([136,174,'D'],[139,39,'E'],[295,174,'F'],[130,109,'6'],[216,180,'8'],[230,98,'10']),
    text(160,207,'3/6 = 4/8 = 5/10',green),
  ]);
  figures[34]=figure(34,201,'Hai góc đánh dấu nằm giữa các cạnh có độ dài 3 và 4, 6 và 8. Các cặp cạnh tỉ lệ và góc xen giữa bằng nhau.',[
    path('M28 148H100L55 101.235Z',blue)+labels([19,162,'A'],[108,162,'B'],[52,90,'C'],[63,168,'4'],[27,121,'3']),
    path('M143 148H287L197 54.469Z',gold)+labels([136,162,'M'],[294,162,'N'],[197,44,'P'],[214,168,'8'],[154,91,'6']),
    path('M46 148A18 18 0 0 0 37 132.412 M165 148A22 22 0 0 0 154 128.947',green)+text(160,192,'3/6 = 4/8',green),
  ]);
  figures[35]=figure(35,272,'Bốn tam giác vuông bằng nhau bao quanh hình vuông cạnh c. Cạnh hình vuông ngoài dài a + b.',[
    path('M55 32H265V242H55Z')+labels([100,23,'a'],[205,23,'b'],[280,81,'a'],[280,187,'b']),
    path('M55 32H145L55 152Z M265 32V122L145 32Z M265 242H175L265 122Z M55 242V152L175 242Z',blue,blue),
    path('M145 32L265 122 175 242 55 152Z',gold,gold)+labels([160,142,'c²',gold],[212,70,'c',gold]),
  ]);
  figures[36]=figure(36,214,'Cọc và cây thẳng đứng, cùng thời điểm trên nền ngang. Hai tia nắng song song nên các góc ở đầu bóng bằng nhau.',[
    path('M14 163H306')+path('M28 163V133 M28 156H35V163',blue)+labels([29,123,'1,5 m'],[48,185,'2 m']),
    path('M133 163V43 M133 151H145V163',green)+labels([133,30,'? m'],[214,185,'8 m']),
    path('M28 133L68 163 M133 43L293 163',gold)+path('M53 163A15 15 0 0 1 56 154 M273 163A20 20 0 0 1 277 151',gold),
  ]);
  const fmt=n=>String(n).replace('.',',');
  // Every corner moves along a fixed ray from O. The original 5 by 3
  // rectangle stays as a reference, even if the image lies inside it.
  function scale(k) {
    const rect=(factor,c,dashed)=>path(`M${24+64*factor} ${170-67*factor}h${60*factor}v${36*factor}h${-60*factor}Z`,c,c,dashed);
    const readout=`k = ${fmt(k)}. Kích thước mới: ${fmt(5*k)} × ${fmt(3*k)}. Chu vi mới: ${fmt(16*k)}. Diện tích mới: ${fmt(15*k*k)}, bằng ${fmt(k*k)} lần ban đầu.`;
    return {readout,parts:[
      rect(1,blue,false)+centre(24,170)+text(19,192,'O'),
      path('M24 170L168 19.25 M24 170L303 19.25 M24 170L303 100.25 M24 170L168 100.25','#aaa','none',true),
      rect(k,gold,true)+text(160,207,`k = ${fmt(k)}   ·   k² = ${fmt(k*k)}`,gold),
    ]};
  }
  const enlarged=scale(2);
  figures[37]=figure(37,225,'Hình xanh 5 × 3 là hình gốc. Hình vàng nét đứt thay đổi theo k. Các đỉnh tương ứng nằm trên cùng tia gốc O.',enlarged.parts)
    +`<div class="study-lab" data-g8-scale><label>Tỉ số độ dài k<input type="range" min="0.5" max="2.25" step="0.25" value="2"></label>
      <output aria-live="polite">${enlarged.readout}</output></div>`;
  figures[38]=figure(38,262,'Một hình khai triển đặc biệt: bốn tam giác đều bằng nhau. Giữ đáy ABC và gấp ba mặt bên theo nét đứt. Ba chữ S sẽ trùng nhau.',[
    path('M104 120H216L160 217Z',blue,blue,true)+labels([91,117,'A'],[229,117,'B'],[160,236,'C'],[160,158,'Đáy',blue]),
    path('M104 120L160 23 216 120 M104 120L48 217H160 M160 217H272L216 120',gold)+labels([160,16,'S'],[37,226,'S'],[285,226,'S']),
    path('M160 23V120 M151 120V111H160',green)+labels([177,85,'d',green],[173,137,'M']),
  ]);
  function pyramid(h) {
    const apex=183-15*h, d=Math.sqrt(h*h+9);
    const show=n=>Number.isInteger(n)?`= ${n}`:`≈ ${n.toFixed(2).replace('.',',')}`;
    const readout=`SO = ${h} cm. SM ${show(d)} cm. Diện tích xung quanh ${show(12*d)} cm². Thể tích = ${12*h} cm³.`;
    return {readout,parts:[
      path('M40 200H192L280 166',blue)+path('M40 200L128 166H280 M40 200L280 166 M128 166L192 200','#aaa','none',true)
        +labels([29,212,'A'],[202,216,'B'],[292,171,'C'],[116,221,'M']),
      path(`M40 200L160 ${apex} 192 200 M160 ${apex}L280 166`)+path(`M128 166L160 ${apex}`,'#aaa','none',true)
        +path(`M160 ${apex}V183L116 200`,blue,'none',true)+centre(160,183)+text(160,apex-10,'S'),
      path(`M160 ${apex}L116 200`,gold)+centre(116,200)+barLabel(111,184,'D')+barLabel(168,200,'O')
        +labels([97,251,`SO = ${h} cm`,blue],[224,251,`SM ${show(d)} cm`,gold]),
    ]};
  }
  const tent=pyramid(5);
  figures[39]=figure(39,277,'Đáy vuông cạnh 6 cm, O là tâm đáy, M là trung điểm AB. Chiều cao SO nét đứt xanh; trung đoạn SM màu vàng. Hình chiếu không bảo toàn góc.',tent.parts)
    +`<div class="study-lab" data-g8-pyramid><label>Chiều cao SO (cm)<input type="range" min="3" max="10" value="5"></label>
      <output aria-live="polite">${tent.readout}</output></div>`;
  // The common midpoint O is fixed. B and D are opposite for every setting.
  function diagonals(length,angle) {
    const radians=angle*Math.PI/180;
    // 12 SVG units per cm. Leave room for vertex labels at both extremes.
    const dx=6*length*Math.cos(radians), dy=6*length*Math.sin(radians);
    const B=[160+dx,124-dy], D=[160-dx,124+dy];
    const equal=length===12, right=angle===90;
    const shape=equal && right?'hình vuông':equal?'hình chữ nhật':right?'hình thoi':'hình bình hành';
    const parts=[
      path('M88 124H232',blue)+labels([73,129,'A',blue],[247,129,'C',blue])+path('M124 118v12 M196 118v12',blue),
      path(`M${B}L${D}`,gold)+labels([B[0],B[1]-10,'B',gold],[D[0],D[1]+19,'D',gold])+centre(160,124)
        +text(160+(angle<90?13:-13),140,'O')+(right?path('M160 113H171V124',green):''),
      path(`M88 124L${B} 232 124 ${D}Z`,green,green)+text(160,262,`AC = 12 cm   ·   BD = ${length} cm`),
    ];
    const readout=`BD = ${length} cm, góc BOC = ${angle}°. Hai đường chéo ${equal?'bằng nhau':'khác độ dài'} và ${right?'vuông góc':'không vuông góc'}. Tên cụ thể nhất: ${shape}.`;
    return {parts,readout};
  }
  const controls={
    40:[12,65,'O chia đôi cả hai đường chéo bằng nhau. Thử thay đổi góc giữa các tia OB và OC.'],
    41:[8,90,'O chia đôi cả hai đường chéo vuông góc. Thử thay đổi độ dài BD.'],
    42:[9,70,'Tìm cách biến hình bình hành thành hình vuông. O luôn là trung điểm của cả AC và BD.'],
  };
  for (const [id,[length,angle,caption]] of Object.entries(controls)) {
    const state=diagonals(length,angle);
    figures[id]=figure(id,276,caption,state.parts)+`<div class="study-lab" data-g8-diagonals>
      ${id==='40'?'':`<label>Độ dài BD (cm)<input type="range" name="length" min="6" max="16" step="1" value="${length}"></label>`}
      ${id==='41'?'':`<label>Góc BOC (độ)<input type="range" name="angle" min="45" max="135" step="5" value="${angle}"></label>`}
      <output aria-live="polite">${state.readout}</output></div>`;
  }
  document.addEventListener('input',event=>{
    const lab=event.target.closest?.('.study-lab');
    if (!lab) return;
    const {g8Section:n,g8Algebra:a}=lab.dataset;
    const value=event.target.valueAsNumber;
    const param=name=>lab.querySelector(`[name="${name}"]`)?.valueAsNumber;
    let state;
    if (lab.hasAttribute('data-g8-scale')) state=scale(value);
    else if (lab.hasAttribute('data-g8-pyramid')) state=pyramid(value);
    else if (lab.hasAttribute('data-g8-bars')) state=bars(value);
    else if (lab.hasAttribute('data-g8-hole')) state=hole(value);
    else if (lab.hasAttribute('data-g8-lines')) state=lines(param('slope'),param('intercept'));
    else if (a) state=algebra[a](value);
    else if (n) state=section(n==='12'?value:6,value);
    else if (lab.hasAttribute('data-g8-diagonals')) state=diagonals(param('length')??12,param('angle')??90);
    else return;
    update(lab,state);
  });
  function update(lab,state) {
    const diagram=lab.previousElementSibling;
    const animation=AnimationManager.animations[diagram.dataset.animation];
    if (animation && animation.currentStep<animation.steps.length) animation.goToStep(animation.steps.length);
    diagram.querySelector('.g8s2').innerHTML=state.parts[1];
    diagram.querySelector('.g8s3').innerHTML=state.parts[2];
    lab.querySelector('output').textContent=state.readout;
  }
  return {g8Figure:n=>figures[n],g8Diagonals:diagonals,g8Section:section,g8Product:product,g8Square:square,g8Bars:bars,g8Draws:draws,g8Hole:hole,g8Lines:lines,g8Scale:scale,g8Pyramid:pyramid};
})();
