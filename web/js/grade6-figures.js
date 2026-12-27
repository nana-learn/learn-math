// Authored SVG layers: setup → action → conclusion. A complete still image is
// shown on entry. Only the controls immediately beside a diagram can change it.
const {figure: g6LessonFigure, labs: G6_LABS} = (() => {
  const blue='#62d5ef', green='#a4dc8e', gold='#ffca75', red='#ff907d', ink='#eee';
  const text=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle">${s}</text>`;
  const dot=(x,y,c=gold,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c=ink,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}" fill-opacity=".22"/>`;
  const dash=d=>`<path d="${d}" stroke="#bbb" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/>`;
  const box=(x,y,w,h,c=blue,opacity=.24)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity="${opacity}" stroke="${c}"/>`;
  const labels=(...rows)=>rows.map(a=>text(...a)).join('');
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const figures={};
  function add(n,h,caption,setup,work,result) {
    figures[n]=`<figure class="figure" data-animation="g6-b${n}">
      <svg viewBox="0 0 320 ${h}" font-size="15" role="img" aria-label="${caption}">
        <g class="g6s1">${setup}</g><g class="g6s2">${work}</g><g class="g6s3">${result}</g>
      </svg><figcaption>${caption}</figcaption></figure>`;
  }
  function strip(y,parts,filled,c=blue,x=32,width=256) {
    return repeat(parts,i=>box(x+i*width/parts,y,width/parts,26,c,i < filled ? .68 : .04));
  }
  function axis(y,first,last) {
    return path(`M14 ${y}H306l-8 -5m8 5-8 5`)+repeat(last-first+1,i=>{
      const x=32+256*i/(last-first);
      return path(`M${x} ${y-4}v8`)+text(x,y+24,first+i);
    });
  }
  function jump(x,y,to,c) {
    if (x===to) return dot(x,y,c);
    const side=to>x?-7:7;
    return path(`M${x} ${y}H${to}l${side} -5M${to} ${y}l${side} 5`,c);
  }
  function rows(n,caption,first,second,third) {
    add(n,136,caption,text(160,28,first,blue),text(160,70,second,gold),text(160,112,third,green));
  }
  const polar=(angle,r)=>[160+r*Math.cos(angle*Math.PI/180),162-r*Math.sin(angle*Math.PI/180)];
  const labs={
    15(delta) {
      const end=32+16*delta, value=-7+delta;
      return {svg:jump(32,54,end,green)+dot(end,85,green)+text(160,139,`−7 + ${delta} = ${value}`,green),
        readout:`Từ −7 đi ${delta} bước sang phải, em tới ${value}. ${value<0?'Chưa tới 0.':value===0?'Hai số đối nhau.':'Đã đi qua 0.'}`};
    },
    31(n) {
      const sign=5*8<n*6?'&lt;':'&gt;';
      return {svg:strip(78,8,n,gold)+text(160,124,`5/6 ${sign} ${n}/8`,gold),
        readout:`Tô ${n} phần tám. Quy đồng: 5/6 = 20/24, còn ${n}/8 = ${3*n}/24. ${3*n>20?'Thanh dưới nhiều hơn.':'Thanh trên nhiều hơn.'}`};
    },
    55(a) {
      const b=10-a, x=32+25.6*a;
      const note=a===b?'M là trung điểm.':`Để tới trung điểm, dịch M ${Math.abs(5-a)} cm về phía ${a<5?'B':'A'}.`;
      return {svg:dot(x,81,gold)+text(x,65,'M',gold)+text(160,148,`AM = ${a} cm     ·     MB = ${b} cm`,gold),
        readout:`AM = ${a} cm, MB = ${b} cm. ${note}`};
    },
    57(deg) {
      const kind=deg===180?'góc bẹt':deg===90?'góc vuông':deg<90?'góc nhọn':'góc tù';
      const ray=polar(deg,142), arc=polar(deg,46);
      return {svg:path(`M160 162L${ray}`,gold)+path(`M206 162A46 46 0 0 0 ${arc}`,gold)+dot(...ray,gold)+dot(160,162)+text(160,197,`${deg}° · ${kind}`,gold)+numbers,
        readout:`Góc mở ${deg}°, là ${kind}. Dãy ngược chiều cho ${180-deg}°. Hãy đọc từ vạch 0° bên phải.`};
    },
    58(heads,tails) {
      const total=heads+tails;
      const width=count=>total?222*count/total:0;
      return {svg:box(74,38,width(heads),24,blue,.65)+box(74,90,width(tails),24,gold,.65)+
        text(160,142,total?`${heads} + ${tails} = ${total} lần`:'Chưa có lần tung nào'),
        readout:total?`Ngửa: ${heads}. Sấp: ${tails}. Xác suất thực nghiệm mặt ngửa: ${heads}/${total}.`:'Chưa có dữ liệu. Tung thử hoặc ghi kết quả đồng xu của em.'};
    },
  };
  function slider(n,label,min,max,value,unit='') {
    const id=`lab-6-${n}`;
    figures[n]+=`<div class="study-lab"><label for="${id}">${label}</label>
      <input id="${id}" data-g6-slider="${n}" type="range" min="${min}" max="${max}" step="1" value="${value}">
      <div class="ticks" aria-hidden="true"><span>${min}${unit}</span><span>${max}${unit}</span></div>
      <output for="${id}">${labs[n](value).readout}</output></div>`;
  }
  function update(lab,state) {
    const figure=lab.previousElementSibling;
    const animation=AnimationManager.animations[figure.dataset.animation];
    if (animation && animation.currentStep<animation.steps.length) animation.goToStep(animation.steps.length);
    figure.querySelector('.g6s3').innerHTML=state.svg;
    lab.querySelector('output').textContent=state.readout;
  }
  document.addEventListener('input',e=>{
    const input=e.target, n=input.dataset?.g6Slider;
    if (Object.hasOwn(labs,n)) update(input.closest('.study-lab'),labs[n](input.valueAsNumber));
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest?.('button[data-coin]');
    if (!button) return;
    const lab=button.closest('.study-lab');
    let heads=Number(lab.dataset.heads), tails=Number(lab.dataset.tails);
    switch (button.dataset.coin) {
      case 'heads': heads++; break;
      case 'tails': tails++; break;
      case 'ten':
        for (let i=0;i<10;i++) {
          if (Math.random()<.5) heads++; else tails++;
        }
        break;
      case 'reset': heads=tails=0; break;
    }
    lab.dataset.heads=heads;
    lab.dataset.tails=tails;
    update(lab,labs[58](heads,tails));
  });

  add(1,151,'Mỗi số trong đường khép kín là một phần tử của A. Số 5 ở bên ngoài.',
    `<ellipse cx="135" cy="75" rx="105" ry="56" stroke="${blue}" fill="none" stroke-width="2"/>`+text(42,22,'A',blue),
    [0,2,4,6,8].map((v,i)=>text(65+35*i,80,v,green)).join(''),text(278,81,'5',red));
  add(2,118,'Tách 2 005 003 thành ba lớp. Số 0 giữ chỗ trong mỗi lớp.',
    ['Triệu','Nghìn','Đơn vị'].map((v,i)=>text(60+100*i,24,v)).join(''),
    repeat(3,i=>box(16+100*i,38,88,56,blue)),labels([60,72,'2'],[160,72,'0 0 5',gold],[260,72,'0 0 3',green]));
  add(3,104,'Các số nguyên lẻ lớn hơn 4 và không vượt 9 là 5, 7 và 9.',axis(59,0,10),
    path('M134.4 38V28H262.4V38',blue),[5,7,9].map(v=>dot(32+25.6*v,59,green)).join(''));
  add(4,132,'Trừ 89 bằng cách trừ 90 rồi cộng lại 1. Sơ đồ chỉ thứ tự bước, không theo tỉ lệ.',
    text(270,50,'215')+text(44,50,'125'),jump(244,46,72,red)+text(160,32,'−90',red),jump(46,70,124,green)+text(85,94,'+1',green)+text(149,75,'126'));
  add(5,134,'23 bánh xếp vào hộp 5 chiếc. Bốn hộp đầy và một hộp còn hai chỗ trống.',
    repeat(5,i=>box(16+i*59,17,50,87,blue)),repeat(20,i=>dot(41+59*Math.floor(i/5),30+15*(i%5),green)),
    repeat(3,i=>dot(277,30+15*i,gold))+text(160,126,'23 = 5 × 4 + 3'));
  rows(6,'Chia hai lũy thừa cùng cơ số: bỏ cùng số thừa số ở tử và mẫu.','4⁵ = 4 × 4 × 4 × 4 × 4','4³ = 4 × 4 × 4','4⁵ : 4³ = 4 × 4');
  rows(7,'Phép nhân được làm trước phép cộng, trừ khi có ngoặc yêu cầu khác.','5 + 3 × 2','5 + 6 = 11','(5 + 3) × 2 = 16');
  add(8,157,'Gộp 6 nhóm và 3 nhóm, mỗi nhóm có 6 chấm. Không có chấm nào lẻ ra.',
    repeat(9,i=>box(18+32*i,25,27,76,i<6?blue:gold)),
    repeat(54,i=>dot(25+32*Math.floor(i/6)+(i%2)*12,40+23*Math.floor((i%6)/2),i<36?blue:gold)),
    text(160,137,'36 + 18 = 6 × (6 + 3)',green));
  rows(9,'Xét chữ số cuối và tổng chữ số của 306. Hai phép kiểm tra trả lời hai câu khác nhau.','3   0   6','6 chẵn → chia hết cho 2','3 + 0 + 6 = 9 → chia hết cho 9');
  add(10,171,'Cây phân tích 60. Dừng khi mọi lá đều là số nguyên tố.',text(160,21,'60')+path('M160 29L86 56M160 29L234 56'),
    labels([86,73,'6',blue],[234,73,'10',blue])+path('M86 81L49 105M86 81L123 105M234 81L197 105M234 81L271 105'),
    labels([49,120,'2',green],[123,120,'3',green],[197,120,'2',green],[271,120,'5',green],[160,156,'60 = 2² × 3 × 5',gold]));
  add(11,134,'12 phần quà giống nhau. Mỗi cột có 2 bút ở trên và 3 vở ở dưới.',
    repeat(12,i=>box(16+24*i,12,22,86,blue,.08)),repeat(24,i=>dot(27+24*(i%12),23+14*Math.floor(i/12),blue)),
    repeat(36,i=>dot(27+24*(i%12),56+15*Math.floor(i/12),gold))+text(160,122,'24 : 12 = 2    ·    36 : 12 = 3'));
  add(12,147,'Chuyến cách 6 phút và chuyến cách 8 phút cùng xuất hiện trở lại sau 24 phút.',
    path('M36 42H281M36 99H281')+labels([18,48,'A'],[18,105,'B']),
    [0,6,12,18,24].map(t=>dot(41+10*t,42,blue)+text(41+10*t,28,t,blue)).join(''),
    [0,8,16,24].map(t=>dot(41+10*t,99,gold)+text(41+10*t,125,t,gold)).join('')+box(264,9,34,126,green));
  add(13,116,'−8 đứng bên trái −3. Hai số cách nhau năm đơn vị.',axis(65,-9,1),dot(57.6,65,blue)+dot(185.6,65,gold),
    jump(57.6,41,185.6,green)+text(122,26,'5 bước',green));
  add(14,134,'Hai lần giảm nhiệt độ: đi sang trái 3 bước, rồi sang trái thêm 5 bước.',axis(88,-9,1),
    jump(262.4,29,185.6,blue)+text(224,19,'−3',blue),jump(185.6,65,57.6,gold)+text(121,54,'−5',gold)+dot(57.6,88));
  add(15,159,'Xuất phát ở −7. Mỗi đơn vị cộng thêm là một bước sang phải.',axis(85,-7,9),dot(32,85,blue)+text(56,24,'Bắt đầu',blue),labs[15](4).svg);
  slider(15,'Cộng thêm bao nhiêu đơn vị?',0,16,4);
  rows(16,'Giữ nguyên dấu của từng số hạng khi ghép hai số đối nhau.','25 + (−17) + (−25)','[25 + (−25)] + (−17)','0 + (−17) = −17');
  add(17,117,'Chênh lệch từ −3 đến 5 gồm 3 bước tới 0 và 5 bước tiếp theo.',axis(78,-4,6),
    jump(57.6,45,134.4,blue)+text(95,29,'3',blue),jump(134.4,45,262.4,green)+text(198,29,'5',green));
  add(18,162,'Bên trái: tam giác cân có hai cạnh bên bằng nhau. Bên phải: tam giác đều có ba trục đối xứng.',
    path('M24 113L82 26L140 113Z',blue)+text(82,147,'Cân',blue),
    path('M177 113L236 10.81L295 113Z',green)+text(236,147,'Đều',green),dash('M236 10.81V113M177 113L265.5 61.905M295 113L206.5 61.905'));
  add(19,199,'Nền phòng dài 6 m, rộng 4 m. Mỗi ô vuông ứng với một viên gạch cạnh 50 cm.',
    box(40,19,240,160,green,.07),repeat(96,i=>box(40+20*(i%12),19+20*Math.floor(i/12),20,20,blue,.15)),
    labels([160,194,'12 viên',gold],[21,103,'8',gold]));
  add(20,163,'Phần tam giác bên trái chuyển sang bên phải. Đáy và chiều cao của hình bình hành không đổi.',
    path('M25 121L75 31H245L195 121Z',blue,blue),path('M25 121L75 31V121Z',gold,gold)+dash('M75 110H86V121'),
    path('M195 121L245 31V121Z',green,green)+labels([154,148,'Đáy'],[105,77,'Cao']));
  const hex=Array.from({length:6},(_,i)=>[160+91*Math.cos(i*Math.PI/3),104+91*Math.sin(i*Math.PI/3)]);
  add(21,208,'Sáu tam giác đều chung đỉnh ở tâm. Mỗi đường chéo chính đi qua hai đỉnh đối diện.',
    path('M'+hex.join('L')+'Z',blue),repeat(3,i=>path(`M${hex[i]}L${hex[i+3]}`,green)),dot(160,104)+path('M69 104H251',gold));
  add(22,166,'Hình chữ nhật không vuông có hai trục. Hình vuông có thêm hai đường chéo làm trục.',
    box(14,48,130,70,blue)+box(176,24,118,118,green),dash('M79 32V132M5 83H153M235 11V155M164 83H306'),
    path('M176 24L294 142M294 24L176 142',gold));
  add(23,161,'Quay nửa vòng quanh O: A và C đổi chỗ, B và D đổi chỗ.',
    path('M28 119H214L292 32H106Z',blue)+labels([16,134,'A'],[220,138,'B'],[301,28,'C'],[98,23,'D']),
    dash('M28 119L292 32M214 119L106 32'),dot(160,75.5)+text(161,101,'O',gold));
  add(24,153,'Cộng số phiếu theo từng loại. Nếu chỉ cho một lựa chọn, tổng phải khớp số bạn.',
    labels([48,30,'Táo'],[122,30,'Cam'],[198,30,'Chuối'],[272,30,'Xoài'])+path('M9 43H309'),
    [5,8,4,4].map((n,i)=>text(48+75*i,75,n,blue)).join(''),text(160,122,'21 lượt chọn ≠ 20 bạn',gold));
  const books=(y,count)=>repeat(count,i=>box(81+52*i,y,42,32,blue,.6));
  add(25,164,'Mỗi biểu tượng đầy là 4 cuốn sách. Nửa biểu tượng là 2 cuốn.',labels([43,43,'6A'],[43,99,'6B']),
    books(21,3)+books(77,2),box(237,21,21,32,blue,.6)+text(160,145,'Một hình = 4 cuốn',green));
  function chart(max,values,names,scale) {
    const pairs=Array.isArray(values[0]), w=252/values.length;
    return [path('M39 16V168H302')+repeat(max/scale+1,i=>text(24,173-i*140*scale/max,i*scale)+dash(`M40 ${168-i*140*scale/max}H302`)),
      values.map((v,i)=>(pairs?v:[v]).map((n,j)=>box(43+w*i+w*(pairs ? .24+.28*j : .22),168-n*140/max,w*(pairs ? .25 : .52),n*140/max,j?gold:blue,.56)).join('')).join(''),
      names.map((s,i)=>text(43+w*(i+.5),191,s)).join('')];
  }
  add(26,202,'Số cây trồng được của ba lớp. Mỗi khoảng trên trục đứng biểu thị 2 cây.',...chart(14,[10,14,8],['6A','6B','6C'],2));
  add(27,202,'So sánh từng cặp: cột trái màu xanh là năm trước, cột phải màu vàng là năm nay.',...chart(20,[[10,16],[14,18]],['6A','6B'],4));
  function strips(n,caption,a,b) {
    add(n,122,caption,strip(12,a[1],a[0],blue),strip(70,b[1],b[0],green),
      text(160,56,`${a[0]}/${a[1]}`,blue)+text(160,115,`${b[0]}/${b[1]}`,green));
  }
  strips(28,'Chia mỗi phần thành ba phần nhỏ hơn. Tô 2/5 hay 6/15 vẫn được cùng một lượng.',[2,5],[6,15]);
  strips(29,'Gộp ba ô nhỏ thành một ô lớn: 9/12 rút gọn thành 3/4.',[9,12],[3,4]);
  add(30,151,'Quy đồng về mẫu 24. Một phần tư, một phần sáu và một phần tám lần lượt chiếm 6, 4 và 3 ô.',
    strip(7,24,6,blue)+text(160,48,'1/4 = 6/24'),strip(56,24,4,green)+text(160,97,'1/6 = 4/24'),strip(105,24,3,gold)+text(160,147,'1/8 = 3/24'));
  add(31,143,'Hai thanh dài như nhau. Dùng thanh trượt để so sánh số phần tám với 5/6.',strip(15,6,5,blue),
    text(160,61,'5/6',blue)+dash('M245.33 8V112'),labs[31](7).svg);
  slider(31,'Chọn tử số của phân số có mẫu 8',0,8,7);
  add(32,120,'Hai đơn vị nguyên và ba phần tư gồm tất cả 11 phần tư.',
    strip(22,4,4,blue,16,88)+strip(22,4,4,blue,116,88),strip(22,4,3,gold,216,88),text(160,92,'4 + 4 + 3 = 11 phần tư',green));
  add(33,136,'Cộng 1/3 với 1/4 bằng cách đếm các phần mười hai không chồng nhau.',strip(19,12,4),
    strip(19,3,3,gold,32+256/3,64),labels([160,77,'4/12 + 3/12'],[160,112,'= 7/12',green]));
  add(34,123,'Lấy 5/8 rồi bỏ 3/8. Phần tô không bị gạch còn 2/8, tức 1/4.',strip(23,8,5),
    repeat(3,i=>path(`M${97+i*32} 49l30 -26`,red)),text(160,91,'5/8 − 3/8 = 2/8',green));
  add(35,179,'Lấy hai hàng trong ba cột trồng rau. Sáu ô vàng chiếm 6/15 vườn.',
    repeat(15,i=>box(35+(i%5)*50,13+Math.floor(i/5)*40,50,40,ink,.02)),
    box(35,13,150,120,blue,.36),box(35,13,150,80,gold,.76)+text(160,161,'3/5 × 2/3 = 6/15 = 2/5',gold));
  add(36,126,'Có 10 phần tư lít. Mỗi bình chứa 5 phần tư, nên rót vừa hai bình.',strip(27,10,10,blue),
    path('M32 66V78H154V66M166 66V78H288V66',gold),labels([93,104,'5/4 lít'],[227,104,'5/4 lít']));
  rows(37,'Phải tính trọn tổng trong ngoặc trước khi lấy nghịch đảo.','4/5 : (1/2 + 1/3)','4/5 : (5/6)','4/5 × 6/5 = 24/25');
  add(38,128,'Giá trị mỗi hàng bên phải bằng một phần mười hàng liền trước. Giữ số 0 ở hàng phần mười.',
    labels([43,28,'Đơn vị'],[119,28,'1/10'],[193,28,'1/100'],[267,28,'1/1000']),repeat(4,i=>box(11+75*i,42,66,50,i?blue:green)),
    [8,0,2,5].map((n,i)=>text(44+75*i,74,n,gold)).join('')+text(160,117,'8,025'));
  rows(39,'Viết thêm số 0 vào cuối phần thập phân, rồi so cùng hàng.','2,3 = 2,300','2,03 = 2,030','2,003 < 2,030 < 2,300');
  rows(40,'Đổi ra xentimét giúp ta trừ hai số tự nhiên.','6,40 m − 2,75 m','640 cm − 275 cm','365 cm = 3,65 m');
  rows(41,'Bỏ một chữ số thập phân ở mỗi thừa số khiến tích tạm gấp 100 lần.','2,5 × 1,2','25 × 12 = 300','300 : 100 = 3');
  rows(42,'Nhân cả hai số với 100 để đổi số chia thành số nguyên.','5,4 : 0,09','540 : 9','60');
  add(43,123,'Giá ban đầu gồm 10 phần. Giảm 2 phần, khách chỉ trả 8 phần.',strip(22,10,8,green),
    strip(22,2,2,red,236.8,51.2),labels([130,77,'Trả 80%',green],[256,77,'Giảm 20%',red],[160,106,'Giá gốc: 100%']));
  rows(44,'Đổi dấu từng số trong ngoặc khi bỏ dấu trừ đứng trước.','125 − (25 − 17) − 17','125 − 25 + 17 − 17','100 + 0 = 100');
  rows(45,'Hai tích phải là hai số đối nhau, vì tổng của chúng bằng 0.','(−3) × [4 + (−4)] = 0','−12 + (−3) × (−4) = 0','(−3) × (−4) = 12');
  rows(46,'Mỗi ước dương có một ước âm tương ứng. Không có ước 0.','1, 2, 3, 4, 6, 12','−1, −2, −3, −4, −6, −12','12 ước nguyên của −12');
  add(47,159,'Ghép hai hình thang bằng nhau thành hình bình hành có đáy 10 + 4 và chiều cao 4.',
    path('M16 115L67 47H135L186 115Z',blue,blue)+labels([100,36,'4'],[103,138,'10']),
    path('M135 47H305L254 115H186Z',gold,gold)+labels([222,36,'10'],[220,138,'4']),
    dash('M67 47V115')+path('M67 105H77V115',green)+text(85,88,'4',green));
  add(48,143,'Ba phần có 18 bạn. Chia đều để biết một phần, rồi nhân lên đủ năm phần.',strip(49,5,3),
    path('M32 40V29H185.6V40',gold)+text(109,20,'18 bạn',gold),
    repeat(5,i=>text(57.6+51.2*i,68,'6'))+text(160,113,'5 × 6 = 30 bạn',green));
  add(49,125,'2,449 ở bên trái mốc giữa 2,45. Làm tròn trực tiếp đến hàng phần mười thì được 2,4.',
    path('M30 74H290M30 66V82M290 66V82')+labels([30,105,'2,4'],[290,105,'2,5']),
    dash('M160 31V85')+text(161,105,'2,45'),dot(157.4,74)+path('M112 32L157.4 74',gold)+text(98,24,'2,449',gold));
  add(50,150,'Bản đồ tỉ lệ 1 : 2 000. Mỗi xentimét trên bản đồ biểu thị 20 m thực tế.',
    strip(34,4,4)+text(160,22,'4 cm',blue),repeat(4,i=>text(64+i*64,88,'20 m',green)),
    path('M32 99V110H288V99',gold)+text(160,132,'80 m',gold));
  add(51,131,'A, B thuộc đường thẳng d. C không thuộc d.',path('M16 77H300')+text(293,62,'d'),
    dot(76,77,blue)+dot(222,77,blue)+labels([76,102,'A'],[222,102,'B']),dot(161,29,red)+text(181,34,'C',red));
  add(52,176,'A, B, C thẳng hàng. Đường BD cắt đường AC tại B.',path('M14 99H306',blue)+labels([58,123,'A'],[264,123,'C']),
    path('M91 159L245 25',green)+dot(222,45,green)+text(242,50,'D'),dot(159.96,99)+text(145,88,'B',gold)+dot(58,99,blue)+dot(264,99,blue));
  add(53,99,'Hai tia OA và OB đối nhau. Tia OC trùng tia OB.',dot(136,47)+text(136,75,'O',gold),
    jump(136,47,19,blue)+dot(62,47,blue)+text(62,32,'A',blue),
    jump(136,47,303,green)+dot(208,47,green)+dot(265,47,green)+labels([208,32,'B',green],[265,32,'C',green]));
  add(54,143,'Thước đặt lệch mốc 0. Lấy hiệu hai vạch để tìm khoảng cách.',box(15,64,290,59,gold,.12),
    repeat(13,i=>path(`M${28+i*22} 64v17`)+text(28+i*22,107,i)),
    path('M72 47H270',blue)+[2,6,11].map((v,i)=>dot(28+22*v,47)+text(28+22*v,31,['A','M','B'][i])).join(''));
  add(55,165,'Dịch M trên đoạn AB dài 10 cm. Dừng ở nơi hai phần dài bằng nhau.',
    path('M32 81H288')+labels([20,99,'A'],[302,99,'B']),repeat(11,i=>path(`M${32+25.6*i} 81v9`)+text(32+25.6*i,110,i)),labs[55](4).svg);
  slider(55,'Dịch M · chọn độ dài AM',0,10,4,' cm');
  add(56,204,'Hai kim lúc 4 giờ đúng cách nhau bốn khoảng. Mỗi khoảng ứng với 30°.',
    `<circle cx="160" cy="101" r="97" stroke="${ink}" fill="none"/>`+repeat(12,i=>text(160+80*Math.sin(i*Math.PI/6),106-80*Math.cos(i*Math.PI/6),i||12)),
    path('M160 37V101L210.23 130',blue)+dot(160,101),path('M160 66A35 35 0 0 1 190.31 118.5',gold)+text(215,78,'120°',gold));
  const ticks=repeat(37,i=>path(`M${polar(i*5,130)}L${polar(i*5,i%6===0?114:i%2?124:119)}`));
  const numbers=repeat(7,i=>{
    const [x,y]=polar(i*30,102),[u,v]=polar(i*30,77);
    const offset=i===0||i===6 ? -7 : 5;
    return `<g stroke="#333" stroke-width="3" paint-order="stroke">${text(x,y+offset,i*30,blue)}${text(u,v+offset,180-i*30,'#ccc')}</g>`;
  });
  add(57,214,'Mốc 0° bên phải thuộc dãy xanh. Tia vàng chỉ số đo của góc, không phải số ở dãy ngược chiều.',
    path('M30 162A130 130 0 0 1 290 162Z')+ticks,
    path('M160 162H307l-8 -5m8 5-8 5',blue)+text(144,181,'O'),labs[57](120).svg);
  slider(57,'Kéo tia vàng để đo góc',1,180,120,'°');
  add(58,158,'Mỗi thanh cho biết tỉ lệ mặt tương ứng trong toàn bộ số lần đã tung.',
    labels([37,56,'Ngửa',blue],[37,108,'Sấp',gold]),box(74,38,222,24,ink,.06)+box(74,90,222,24,ink,.06),labs[58](0,0).svg);
  figures[58]+=`<div class="study-lab" data-heads="0" data-tails="0">
    <strong>Thí nghiệm tung đồng xu</strong>
    <span>Ghi kết quả thật hoặc mô phỏng. Nếu muốn bắt đầu thí nghiệm khác, chọn “Làm lại”.</span>
    <div class="actions"><button type="button" class="btn" data-coin="heads">Ghi ngửa</button>
      <button type="button" class="btn" data-coin="tails">Ghi sấp</button>
      <button type="button" class="btn ghost" data-coin="ten">Mô phỏng 10 lần</button>
      <button type="button" class="btn ghost" data-coin="reset">Làm lại</button></div>
    <output aria-live="polite">${labs[58](0,0).readout}</output>
  </div>`;
  return {figure:n=>figures[n],labs};
})();
