// Layered Grade 12 diagrams. The two sliders change only their own drawing and
// readout. No route changes, student input or stored progress are involved.
const {figure: g12LessonFigure, labs: G12_LABS} = (() => {
  const blue='#62d5ef', green='#a4dc8e', gold='#ffca75', red='#ff907d', ink='#eee';
  const text=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
  const dot=(x,y,c=gold)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`;
  const path=(d,c=ink,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="${fill}" fill-opacity=".22"/>`;
  const dash=d=>`<path d="${d}" stroke="#bbb" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/>`;
  const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".28" stroke="${c}"/>`;
  const labels=(...rows)=>rows.map(row=>text(...row)).join('');
  const figures={};
  function add(n,h,caption,setup,work,result) {
    figures[n]=`<figure class="figure" data-animation="g12-b${n}"><svg viewBox="0 0 320 ${h}" font-size="15" role="img" aria-label="${caption}">
      <g class="g12s1">${setup}</g><g class="g12s2">${work}</g><g class="g12s3">${result}</g>
      </svg><figcaption>${caption}</figcaption></figure>`;
  }
  function plot(x0,y0,sx,sy) {
    const X=x=>x0+sx*x, Y=y=>y0-sy*y;
    function curve(f,lo,hi,color) {
      const points=Array.from({length:101},(_,i)=>{
        const x=lo+(hi-lo)*i/100;
        return `${X(x).toFixed(2)},${Y(f(x)).toFixed(2)}`;
      });
      return path('M'+points.join('L'),color);
    }
    return {curve,X,Y,point:(x,y,color)=>dot(X(x),Y(y),color)};
  }
  const axes=(x,y,h)=>path(`M14 ${y}H306M${x} 10V${h-10}`,'#aaa');
  const comma=v=>String(v).replace('.',',');
  const cubic=x=>x**3-3*x+1;
  const cubicPlot=plot(160,136,58,20);
  function cubicLab(m) {
    // Bisect on each monotone branch; an extremum shared by two branches
    // must count as a single point. The slider is confined to [-2, 4].
    const roots=new Set();
    for (let [a,b] of [[-2.22,-1],[-1,1],[1,2.22]]) {
      if (cubic(a)===m) roots.add(a);
      else if (cubic(b)===m) roots.add(b);
      else if ((cubic(a)-m)*(cubic(b)-m)<0) {
        const rising=cubic(a)<cubic(b);
        for (let i=0;i<38;i++) {
          const mid=(a+b)/2;
          if ((cubic(mid)<m)===rising) a=mid; else b=mid;
        }
        roots.add((a+b)/2);
      }
    }
    const y=cubicPlot.Y(m);
    return {
      roots:[...roots],
      svg:path(`M15 ${y}H305`,gold)+[...roots].map(x=>cubicPlot.point(x,m,gold)).join(''),
      readout:`m = ${comma(m)}: ${roots.size} nghiệm phân biệt.${roots.size===2?' Đường ngang tiếp xúc tại một điểm cực trị.':''}`,
    };
  }
  function bayesLab(percent) {
    // 1,000 items, 2% defective at A and 5% at B. Each slider step keeps
    // both defect counts integral, even when one supplier makes every item.
    const a=percent/5, b=(100-percent)/2, total=a+b;
    const share=100*a/total;
    return {
      a, b, share,
      svg:box(42,53,4.6*a,24,blue)+box(42,102,4.6*b,24,gold)+
        text(60+4.6*a,71,a,blue)+text(60+4.6*b,120,b,gold)+text(160,161,`${a} / ${total} ≈ ${comma(share.toFixed(1))}%`,green),
      readout:`A làm ${percent}% sản phẩm. Trong ${total} sản phẩm lỗi, ${a} từ A và ${b} từ B. Tỉ lệ từ A: ${comma(share.toFixed(1))}%.`,
    };
  }
  const labs = {6:cubicLab,40:bayesLab};
  function slider(n,label,min,max,step,value,unit='') {
    const id=`lab-12-${n}`;
    figures[n]+= `<div class="study-lab"><label for="${id}">${label}</label>
      <input id="${id}" data-g12-lab="${n}" type="range" min="${min}" max="${max}" step="${step}" value="${value}">
      <div class="ticks" aria-hidden="true"><span>${min}${unit}</span><span>${max}${unit}</span></div>
      <output for="${id}">${labs[n](value).readout}</output></div>`;
  }
  document.addEventListener('input', e => {
    const input=e.target;
    const n=input.dataset?.g12Lab;
    if (!Object.hasOwn(labs,n)) return;
    const lab=input.closest('.study-lab');
    const figure=lab.previousElementSibling;
    const state=labs[n](input.valueAsNumber);
    const animation=AnimationManager.animations[figure.dataset.animation];
    if (animation && animation.currentStep < animation.steps.length) animation.goToStep(animation.steps.length);
    figure.querySelector('.g12s3').innerHTML=state.svg;
    lab.querySelector('output').textContent=state.readout;
  });

  const cube=path('M42 66H211L277 22H108L42 66V171H211V66M277 22V127L211 171')+dash('M42 171L108 127H277M108 22V127');
  const corners=labels([30,188,'A'],[218,188,'B'],[291,132,'C'],[98,119,'D'],[26,62,'A′'],[191,48,'B′'],[292,24,'C′'],[98,16,'D′']);
  const circle=(cx,cy,r,c)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="2"/>`;
  const p=plot(160,102,57,22);
  add(1,205,'Hàm x³ − 3x tăng ở hai phía ngoài, giảm ở giữa. Hai vạch đứt ứng với x = −1 và x = 1.',
    axes(160,102,205)+dash('M103 58V102M217 146V102'),
    p.curve(x=>x**3-3*x,-2.16,-1,green)+p.curve(x=>x**3-3*x,1,2.16,green),
    p.curve(x=>x**3-3*x,-1,1,red)+p.point(-1,2)+p.point(1,-2)+labels([103,46,'(−1; 2)'],[217,169,'(1; −2)']));
  add(2,178,'Cùng có đạo hàm bằng 0 ở gốc. Đồ thị x² đổi chiều, còn x³ đi qua gốc mà không đổi chiều.',
    path('M12 80H148M80 10V147M172 80H308M240 10V147','#aaa'),
    plot(80,80,40,30).curve(x=>x*x,-1.45,1.45,blue)+text(80,166,'y = x²',blue),
    plot(240,80,48,30).curve(x=>x**3,-1.28,1.28,green)+text(240,166,'y = x³',green));
  add(3,192,'Xét đoạn từ −1 tới 4. Điểm thấp nhất nằm trong đoạn, điểm cao nhất ở đầu phải.',
    axes(90,139,192)+dash('M38 139V124M298 139V19'),
    plot(90,139,52,3).curve(x=>x**3-6*x,-1,4,blue),
    dot(38,124)+dot(298,19)+dot(90+52*Math.SQRT2,139+12*Math.SQRT2,red)+labels([45,109,'(−1; 5)'],[260,21,'(4; 40)'],[166,181,'x = √2',red]));
  const hole=plot(170,106,38,44);
  add(4,208,'Đồ thị 1/(x + 2) với một điểm bị bỏ tại x = 2. Đường x = −2 mới là tiệm cận đứng.',
    axes(170,106,208)+dash('M94 10V198')+text(60,25,'x = −2'),
    hole.curve(x=>1/(x+2),-4,-2.5,blue)+hole.curve(x=>1/(x+2),-1.5,3.55,blue),
    '<circle cx="246" cy="95" r="5" fill="#333" stroke="#ffca75" stroke-width="2.5"/>'+text(245,76,'(2; 1/4)',gold));
  add(5,202,'Đồ thị x³ − 3x² + 2 có tâm đối xứng ở trung điểm hai cực trị.',axes(99,100,202),
    plot(99,100,61,21).curve(x=>x**3-3*x*x+2,-1.18,3.18,blue)+dot(99,58)+dot(221,142),
    dash('M99 58L221 142')+dot(160,100,green)+labels([126,41,'(0; 2)'],[225,165,'(2; −2)'],[151,122,'(1; 0)',green]));
  add(6,234,'Đồ thị y = x³ − 3x + 1. Kéo thanh bên dưới để di chuyển đường y = m và đếm các giao điểm màu vàng.',
    axes(160,136,234)+dash('M102 76H160M160 156H218')+labels([91,63,'3'],[220,178,'−1']),
    cubicPlot.curve(cubic,-2.22,2.22,blue),cubicLab(1).svg);
  slider(6,'Thay đổi m · thử −1, 2 và 3',-2,4,0.25,1);
  add(7,119,'Đi sang phải một bước thì nhân 2. Đi sang trái một bước thì chia 2.',
    path('M22 60H299M289 53L299 60L289 67'),
    [-2,-1,0,1,2].map((k,i)=>dot(47+i*56,60,blue)+text(47+i*56,92,`2${['⁻²','⁻¹','⁰','¹','²'][i]}`,blue)).join(''),
    ['1/4','1/2','1','2','4'].map((v,i)=>text(47+i*56,37,v,gold)).join(''));
  add(8,119,'Lấy lôgarit cơ số 2 là tìm lại số mũ khi biết lũy thừa của 2.',
    labels([40,65,'3',green],[279,65,'8',blue]),path('M57 44H258L249 38M258 44L249 50',blue)+text(160,28,'2³ = 8',blue),
    path('M258 79H57L66 73M57 79L66 85',green)+text(160,105,'log₂ 8 = 3',green));
  const exp=plot(105,158,31,31);
  add(9,220,'Qua đường nét đứt y = x, điểm (2; 4) trên đồ thị mũ đổi thành (4; 2) trên đồ thị lôgarit.',
    axes(105,158,220)+dash('M57 206L249 14'),exp.curve(x=>2**x,-2.8,2.23,blue)+exp.point(2,4,blue)+text(134,23,'(2; 4)',blue),
    exp.curve(x=>Math.log2(x),.34,5.9,green)+exp.point(4,2,green)+text(245,118,'(4; 2)',green));
  add(10,128,'Hai nghiệm sau khi gộp lôgarit, nhưng chỉ một điểm thuộc miền x > 1.',
    path('M13 57H304')+text(184,25,'x > 1',green),path('M184 57H304',green)+circle(184,57,5,green)+text(184,82,'1'),
    dot(48,57,red)+dot(252,57,green)+labels([48,85,'−3'],[252,85,'3'],[48,111,'Loại',red],[252,111,'Nhận',green]));
  add(11,110,'Khoảng (−1; 2] không chứa −1 nhưng chứa 2.',path('M14 51H305'),
    path('M77 51H241',green)+text(159,29,'−1 < x ≤ 2',green),
    '<circle cx="77" cy="51" r="5" fill="#333" stroke="#a4dc8e" stroke-width="2"/>'+dot(241,51,green)+labels([77,82,'−1'],[241,82,'2']));
  const anti=plot(160,168,60,22);
  add(12,210,'Ba nguyên hàm của 2x chỉ khác hằng số. Tiếp tuyến tại cùng một hoành độ có cùng độ dốc.',
    axes(160,168,187)+anti.curve(x=>x*x,-2.1,2.1,blue)+text(74,199,'x²',blue),
    anti.curve(x=>x*x+1,-2.1,2.1,green)+text(160,199,'x² + 1',green),
    anti.curve(x=>x*x+2,-2.1,2.1,gold)+text(246,199,'x² + 2',gold));
  add(13,206,'Phần dưới trục đóng góp −1; phần trên đóng góp 4. Tích phân bằng 3.',
    axes(49,127,206)+path('M49 181L277 19',blue),path('M49 127V181L125 127Z',red,red)+text(73,149,'−1',red),
    path('M125 127H277V19Z',green,green)+labels([238,96,'+4',green],[128,149,'1'],[277,149,'3']));
  add(14,183,'Trên đoạn [0; 1], đường thẳng y = x nằm trên parabol y = x². Lát thẳng đứng có chiều cao x − x².',
    axes(58,151,183)+path('M58 151L256 25',blue),path('M58 151Q157 151 256 25',green)+labels([96,86,'y = x',blue],[245,119,'y = x²',green]),
    path('M157 88V119.5',gold)+dash('M256 25V151')+text(256,170,'1'));
  add(15,221,'Hai số liên hợp đối xứng qua trục thực. Khoảng cách từ hai điểm đến O bằng nhau.',
    axes(175,110,221)+labels([280,100,'Thực'],[201,21,'Ảo']),path('M175 110L109 22',blue)+dot(109,22,blue)+text(70,23,'−3 + 4i',blue),
    path('M175 110L109 198',green)+dash('M109 22V198')+dot(109,198,green)+text(70,203,'−3 − 4i',green));
  add(16,163,'Bốn tích khi nhân (2 + i)(3 − i). Góc dưới bên phải là −i², tức +1.',
    labels([135,25,'3'],[224,25,'−i'],[62,63,'2'],[62,105,'i'])+path('M89 33H267M89 76H267M89 118H267M89 33V118M178 33V118M267 33V118'),
    labels([135,61,'6',blue],[224,61,'−2i',green],[135,103,'3i',green],[224,103,'+1',blue]),text(176,149,'7 + i',gold));
  add(17,135,'Nhân cùng một số liên hợp vào tử và mẫu để đưa mẫu về số thực.',
    text(55,40,'3 + i')+path('M23 56H87')+text(55,83,'1 − i'),labels([141,40,'× (1 + i)',gold],[141,83,'× (1 + i)',gold])+path('M99 56H184'),
    text(202,61,'=')+path('M222 56H300')+labels([260,40,'2 + 4i',blue],[260,83,'2',green],[160,122,'1 + 2i']));
  add(18,162,'Hai nghiệm −2 + i và −2 − i có cùng phần thực và phần ảo đối nhau.',
    axes(211,82,162)+text(224,101,'O'),dash('M111 32V132')+text(94,74,'−2'),
    dot(111,32,blue)+dot(111,132,green)+labels([72,28,'−2 + i',blue],[72,148,'−2 − i',green]));
  add(19,184,'Chiếu đoạn AB xuống mặt ngang. Hai độ lệch 3 và 4 cho cạnh dài 5, rồi ghép với độ cao 12.',
    path('M43 149L107 103H257L193 149Z')+labels([29,163,'A'],[119,171,'3'],[241,145,'4']),
    dash('M43 149L257 103')+text(142,118,'5',gold)+path('M257 103V21',green)+text(276,69,'12',green),
    path('M43 149L257 21',blue)+labels([270,18,'B'],[145,68,'13',blue]));
  add(20,176,'Pháp tuyến n vuông góc với mọi hướng nằm trên mặt phẳng. M và X là hai điểm của mặt phẳng.',
    path('M30 147L96 79H292L226 147Z',blue,blue),path('M145 113H227',green)+labels([133,132,'M'],[239,117,'X']),
    path('M145 113V15L139 26M145 15L151 26M145 102H156V113',gold)+text(162,26,'n',gold));
  add(21,147,'Tăng t đều một đơn vị thì điểm di chuyển thêm cùng một vectơ. A, B, C ứng với t = 0, 1, 2.',
    path('M14 130L306 13'),[0,1,2].map(i=>dot(60+100*i,111.57-40.07*i,blue)+text(51+100*i,94-40*i,['A','B','C'][i])).join(''),
    [0,1,2].map(i=>text(77+100*i,135-40*i,`t = ${i}`,gold)).join(''));
  add(22,164,'Hai vectơ vuông góc tạo thành hai cạnh của hình chữ nhật. Đường chéo biểu diễn tổng.',
    path('M58 132H254M58 132V23',blue)+labels([154,151,'u',blue],[38,70,'v',blue]),
    dash('M58 23H254V132')+path('M58 119H71V132'),path('M58 132L254 23',green)+text(140,67,'u + v',green));
  add(23,202,'Cắt chóp ở nửa chiều cao: cạnh đáy nhỏ bằng một nửa, diện tích đáy bằng một phần tư.',
    path('M31 175H219L289 117L160 15L31 175M160 15L219 175')+dash('M31 175L101 117H289M101 117L160 15'),
    path('M95.5 95H189.5L224.5 66H130.5Z',green,green),dash('M160 15V146')+text(175,47,'h/2',gold));
  add(24,166,'Bức tường thay cho cạnh thứ tư. Hai cạnh bên dài x, cạnh đối diện tường dài 40 − 2x.',
    path('M28 34H292')+text(160,22,'Tường'),path('M61 34V126M259 34V126',blue)+labels([43,85,'x',blue],[278,85,'x',blue]),
    path('M61 126H259',green)+text(160,149,'40 − 2x',green));
  const rational=plot(190,130,30,15);
  const f=x=>x+3+4/(x+1);
  add(25,214,'Hai nhánh có hai cực trị khác nhau. Tiệm cận đứng x = −1 và tiệm cận xiên y = x + 3 gặp tại tâm đối xứng.',
    axes(190,130,214)+dash('M160 8V205M13 173.5L307 26.5'),
    rational.curve(f,-5.7,-1.65,blue)+rational.curve(f,-.2,3.65,blue),
    rational.point(-3,-2)+rational.point(1,6)+labels([85,193,'(−3; −2)'],[241,22,'(1; 6)']));
  add(26,179,'Vận tốc âm trong hai giây đầu rồi dương. Khi tính quãng đường lấy cả hai diện tích dương.',
    axes(38,91,179)+text(20,18,'v')+text(304,108,'t'),path('M38 91V139L138 91Z',red,red)+text(65,111,'4',red),
    path('M138 91H288V19Z',green,green)+labels([236,74,'9',green],[138,114,'2'],[286,114,'5']));
  add(27,183,'Một quả cầu vừa khít trong trụ. Bán kính đáy bằng bán kính cầu; chiều cao trụ là 2R.',
    path('M88 25V157M220 25V157')+'<ellipse cx="154" cy="25" rx="66" ry="15" stroke="#eee" fill="none"/><ellipse cx="154" cy="157" rx="66" ry="15" stroke="#eee" fill="none"/>',
    circle(154,91,66,blue)+dot(154,91),path('M154 91H220M249 25V157',gold)+labels([185,82,'R',gold],[267,96,'2R',gold]));
  add(28,199,'E là trung điểm AC, F là trung điểm AC′. Đoạn EF bằng nửa cạnh đứng.',cube+corners,
    dash('M42 171L277 127M42 171L277 22'),path('M159.5 149V96.5',green)+dot(159.5,149)+dot(159.5,96.5)+labels([149,168,'E'],[143,92,'F']));
  add(29,190,'Ba giao điểm khác gốc trên ba trục xác định mặt phẳng. Các tọa độ khác 0 lần lượt là 1, 2, 3.',
    path('M115 123H304M115 123V12M115 123L23 180')+labels([100,112,'O'],[291,113,'y'],[101,22,'z'],[18,172,'x']),
    path('M41 169L245 123L115 31Z',blue,blue),labels([48,154,'A'],[252,144,'B'],[136,30,'C']));
  add(30,165,'Góc giữa đường xiên và mặt phẳng phụ với góc giữa đường xiên và pháp tuyến.',
    path('M20 139H303M72 139V12')+labels([53,29,'n'],[284,129,'(P)']),
    path('M72 139L195 16',blue)+dash('M72 16H195V139'),path('M121 139A49 49 0 0 0 106.65 104.35',gold)+text(145,119,'45°',gold));
  add(31,200,'Mặt cầu và mặt phẳng tiếp xúc tại T. Đoạn IT là bán kính vuông góc với mặt phẳng.',
    circle(160,83,70,blue)+'<ellipse cx="160" cy="83" rx="70" ry="18" stroke="#aaa" fill="none" stroke-dasharray="5 4"/>',
    path('M24 153H296',green)+dot(160,83)+text(144,74,'I'),path('M160 83V153H172V141H160',gold)+labels([142,124,'R',gold],[156,178,'T']));
  add(32,140,'Cùng vận tốc: trong 2 giây tiếp theo, vectơ dịch chuyển bằng một nửa chặng 4 giây trước.',
    path('M37 110L201 62',blue)+labels([25,114,'A'],[196,86,'B'],[106,67,'4 giây',blue]),
    path('M201 62L283 38',gold)+labels([298,41,'C'],[237,27,'2 giây',gold]),dot(37,110)+dot(201,62)+dot(283,38));
  function bars(vals,scale,base,width,offset=0) {
    return vals.map((v,i)=>box(30+i*width+offset,base-v*scale,width-3,v*scale,blue)+text(30+(i+.5)*width+offset,base-v*scale-7,v)).join('');
  }
  add(33,183,'Đường kính cây (cm). Độ rộng toàn bộ năm nhóm là 65 − 40. Các số phía trên cột là tần số.',
    path('M25 14V138H298'),bars([5,20,18,7,3],5.5,138,52),[40,45,50,55,60,65].map((v,i)=>text(30+52*i,161,v,green)).join(''));
  add(34,199,'Đọc tần số tích lũy tại 5 và 15. Hoành độ hai giao điểm cho Q₁ và Q₃ ước lượng.',
    path('M40 11V160H307')+labels([20,24,'20'],[40,183,'0'],[120,183,'10'],[200,183,'20'],[280,183,'30']),
    path('M40 160L120 132L200 62L280 20',blue)+dot(120,132)+dot(200,62),
    dash('M40 125H128V160M40 55H213.33V160')+dot(128,125,green)+dot(213.33,55,green)+labels([20,130,'5'],[20,60,'15'],[151,139,'Q₁',green],[240,79,'Q₃',green]));
  add(35,150,'Mỗi chấm thay cho một quan sát tại trung điểm nhóm. Cả hai nhóm ngoài đều cách trung bình 2 đơn vị.',
    path('M28 103H293')+labels([65,126,'1'],[160,126,'3'],[255,126,'5']),
    [2,4,2].map((f,i)=>Array.from({length:f},(_,j)=>dot(65+95*i,88-15*j,blue)).join('')).join(''),
    path('M65 20H255M65 14V26M160 14V26M255 14V26',green)+labels([111,42,'2',green],[209,42,'2',green]));
  add(36,178,'Cùng các trung điểm 1, 3, 5. A tập trung ở giữa, B có nhiều quan sát ở hai đầu.',
    labels([83,20,'A'],[237,20,'B'])+path('M18 146H147M171 146H302'),
    bars([1,8,1],13,146,40,-7)+bars([4,2,4],13,146,40,146),
    [1,3,5].map((v,i)=>text(43+40*i,166,v,green)+text(196+40*i,166,v,green)).join(''));
  add(37,162,'Chỉ giữ 15 bạn chơi cờ. Trong nhóm này có 9 bạn chơi cả hai, 6 bạn không chơi cầu lông.',
    labels([155,20,'Cầu lông'],[252,20,'Không'],[51,62,'Cờ'],[51,112,'Không'])+path('M101 33H299M101 83H299M101 133H299M101 33V133M201 33V133M299 33V133'),
    labels([151,62,'9'],[250,62,'6'],[151,112,'15'],[250,112,'10']),box(101,33,198,50,green));
  add(38,181,'Hai đường đi khác màu: đỏ rồi xanh hoặc xanh rồi đỏ. Sau lượt đầu chỉ còn bốn viên.',
    path('M16 91L75 46M16 91L75 136')+labels([104,51,'Đ 3/5',red],[104,141,'X 2/5',blue]),
    path('M132 46L205 22M132 136L205 160','#aaa')+labels([243,27,'Đ 2/4',red],[243,165,'X 1/4',blue]),
    path('M132 46L205 70M132 136L205 112',green)+labels([243,75,'X 2/4',blue],[243,117,'Đ 3/4',red]));
  add(39,155,'Tính xác suất lỗi từ hai nguồn: nhân dọc mỗi đường, rồi cộng kết quả từ các đường khác nhau.',
    path('M19 78L88 26M19 78L88 127')+labels([126,31,'A: 60%',blue],[126,132,'B: 40%',gold]),
    labels([226,31,'× 2% = 1,2%',blue],[226,132,'× 5% = 2%',gold]),
    box(120,56,180,43,green)+text(210,83,'Lỗi chung: 3,2%',green));
  add(40,181,'Mô hình 1 000 sản phẩm. Tỉ lệ lỗi tại A là 2%, tại B là 5%. Thay đổi thị phần của A để xem nguồn của các sản phẩm lỗi.',
    text(160,24,'Số sản phẩm lỗi theo nguồn'),labels([23,71,'A',blue],[23,120,'B',gold]),bayesLab(60).svg);
  slider(40,'Tỉ lệ sản phẩm do A sản xuất',0,100,10,60,'%');
  return {figure:n=>figures[n],labs};
})();
