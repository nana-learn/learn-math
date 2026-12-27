// One self-contained, three-step picture per numbered lesson. Each picture is
// complete without playback; AnimationManager only hides layers for a replay.
const g9LessonFigure = (()=>{
  const white='#f0f3f5',blue='#6dd9ef',green='#aee79b',red='#ff9289',gold='#ffe172',grey='#b4c3ce';
  const text=(x,y,s,color=white,size=18)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle">${s}</text>`;
  const path=(d,c=white,w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round"/>`;
  const line=(a,b,c,w)=>path(`M${a}L${b}`,c,w);
  const circle=(x,y,r,c=white,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
  const dot=(x,y,c=gold)=>circle(x,y,4,c,c);
  const rect=(x,y,w,h,c,fill='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const polar=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y+r*Math.sin(a*Math.PI/180)];
  const ring=(x,y,r,from,to,c,width=3)=>path(`M${polar(x,y,r,from)}A${r} ${r} 0 ${to-from>180?1:0} 1 ${polar(x,y,r,to)}`,c,width);
  const axes=(x,y)=>path(`M16 ${y}H337l-7 -4m7 4l-7 4 M${x} 222V18l-4 7m4 -7l4 7`,grey,1.6)
    +text(345,y-9,'x')+text(x+16,20,'y')+text(x-13,y+20,'O',grey,15);
  const pictures={};
  function add(n,caption,setup,construction,result,h=230) {
    const layers=[setup,construction,result].map((s,i)=>`<g class="g9s${i+1}">${s}</g>`).join('');
    pictures[n]=`<figure class="figure" data-animation="g9-b${n}">
      <svg viewBox="0 0 360 ${h}" width="360" role="img" aria-label="${caption}" font-family="sans-serif">${layers}</svg>
      <figcaption>${caption}</figcaption></figure>`;
  }

  // I · A point, a common point, then the two constraints of a word problem.
  add(1,'Trên đường x + 2y = 3, tăng x thêm 2 thì y giảm 1. Mỗi chấm là một cặp nghiệm.',
    axes(90,145)+repeat(7,i=>path(`M${50+40*i} 141v8`,grey,1))+repeat(4,i=>path(`M86 ${65+40*i}h8`,grey,1)),
    line([26,53],[332,206],blue,3)+text(229,40,'x + 2y = 3',blue,21),
    dot(50,65)+text(43,44,'(−1; 2)',gold)+dot(130,105)+text(152,92,'(1; 1)',gold)
    +dot(210,145)+text(201,170,'(3; 0)',gold)+dot(290,185)+text(279,213,'(5; −1)',gold));
  add(2,'Hai đường cắt nhau tại (2; 1). Thử lại: 2 × 2 − 1 = 3 và 2 + 2 × 1 = 4.',
    axes(70,165)+line([113,208],[199,36],blue,3)+text(254,39,'2x − y = 3',blue),
    line([24,56],[318,203],red,3)+text(250,110,'x + 2y = 4',red),
    path('M70 122H156V165',gold,1.5)+text(54,128,'1',gold)+text(156,187,'2',gold)+dot(156,122)+text(127,83,'(2; 1)',gold));
  add(3,'Mỗi con có ít nhất hai chân. Còn 8 chân, đủ thêm hai chân cho 4 con thỏ. Sáu con còn lại là gà.',
    text(180,26,'10 con, 28 chân')+repeat(10,i=>circle(36+i*32,55,11,grey)+path(`M${31+i*32} 70v20m10 -20v20`,blue,3)),
    text(115,136,'10 × 2 = 20 chân',blue)+repeat(4,i=>path(`M${223+32*i} 134v20m10 -20v20`,gold,3)),
    rect(19,38,194,61,green)+rect(213,38,128,124,gold)+text(113,189,'6 gà',green,21)+text(277,189,'4 thỏ',gold,21),207);

  // II · Distinguish the two branches of a product, reflection and endpoints.
  add(4,'Tích bằng 0 khi ít nhất một thừa số bằng 0. Mỗi nhánh cho một nghiệm; không chia mất một nhánh.',
    text(180,30,'(2x + 1)(3x − 1) = 0',white,22),
    path('M135 44L91 78m-2 -10l2 10 10 -1',blue)+text(91,106,'2x + 1 = 0',blue)+text(91,145,'x = −1/2',blue,21),
    path('M225 44L269 78m2 -10l-2 10 -10 -1',green)+text(269,106,'3x − 1 = 0',green)+text(269,145,'x = 1/3',green,21)+text(180,108,'hoặc',grey,16),170);
  add(5,'Nhân với −1 là lấy số đối. Hai điểm đổi thứ tự qua mốc 0 nên −2 nhỏ hơn 5 trở thành 2 lớn hơn −5.',
    path('M17 53H343M17 162H343M180 44V171',grey,1.5)+text(180,34,'0')+text(180,192,'0'),
    dot(128,53,blue)+text(128,34,'−2',blue)+dot(310,53,green)+text(310,34,'5',green),
    line([128,53],[232,162],blue)+line([310,53],[50,162],green)+dot(232,162,blue)+text(232,192,'2',blue)+dot(50,162,green)+text(50,192,'−5',green),210);
  add(6,'Cùng tô bên trái số 2. Chấm rỗng loại điểm 2, chấm đặc lấy cả điểm 2.',
    path('M23 60H337M23 151H337',grey)+text(232,90,'2')+text(232,181,'2'),
    path('M232 60H24l12 -7m-12 7l12 7',blue,4)+circle(232,60,8,blue,'#333')+text(116,34,'x &lt; 2',blue,22),
    path('M232 151H24l12 -7m-12 7l12 7',green,4)+circle(232,151,7,green,green)+text(116,127,'x ≤ 2',green,22),199);

  // III · Read a square root as a length, and a cube root as an inverse.
  function tiles(n,count,area,side,caption) {
    const d=154/count;
    add(n,caption,rect(22,27,154,154,blue,'#213d47')+text(265,53,'Diện tích')+text(265,81,`${area*count**2} m²`,blue),
      repeat(count-1,i=>path(`M${22+d*(i+1)} 27v154 M22 ${27+d*(i+1)}h154`,grey,1.5))
        +rect(22,27,d,d,gold,'#594e30')+text(22+d/2,33+d/2,area,gold,16)+text(265,126,'Cạnh mỗi ô')+text(265,155,`${side} m`,gold,22),
      path('M22 188v8h154v-8',green)+text(99,220,`${count} × ${side}`,green));
  }
  tiles(7,7,1,'1','49 ô vuông, mỗi ô 1 m², xếp thành 7 hàng và 7 cột. Cạnh hình vuông lớn dài 7 m, vì độ dài không âm.');
  tiles(8,2,9,'3','Bốn ô, mỗi ô diện tích 9, ghép thành hình vuông diện tích 4 × 9. Cạnh lớn bằng √4 × √9 = 6.');
  tiles(9,3,2,'√2','Chín ô diện tích 2 ghép thành hình vuông diện tích 18. Mỗi hàng có ba cạnh nhỏ nên √18 = 3√2.');
  add(10,'Lập phương giữ dấu. Căn bậc ba đi ngược lại: ∛(−27) = −3, không phải 3.',
    rect(36,68,85,72,blue)+text(78,112,'−3',blue,27)+rect(239,68,85,72,red)+text(281,112,'−27',red,27),
    path('M80 60V40H281V60l-6 -9m6 9l6 -9',green)+text(180,27,'Lập phương',green),
    path('M281 148V168H80V148l-6 9m6 -9l6 9',gold)+text(180,199,'Lấy căn bậc ba',gold),214);

  // IV · Keep A at the right angle and B at the observed angle.
  for (const n of [11,12]) {
    const names=n===11, x=46+120*Math.sqrt(3);
    add(n,names?'Nhìn từ B: AC đối diện, AB kề góc B. BC đối diện góc vuông A nên luôn là cạnh huyền.':'Với góc B bằng 30°, b = a × sin 30° = a/2. Cạnh kề c = a × cos 30°.',
      path(`M46 166H${x}V46Z M${x-13} 166v-13h13`)+text(31,184,'B')+text(x+15,185,'A')+text(x+13,36,'C'),
      ring(46,166,45,-30,0,gold)+text(118,155,names?'α':'30°',gold)+line([46,166],[x,166],blue,3)+text(155,191,names?'Cạnh kề':'c',blue),
      line([x,166],[x,46],green,3)+text(302,111,names?'Cạnh đối':'b',green)
      +line([46,166],[x,46],red,3)+text(115,84,names?'Cạnh huyền':'a',red),207);
  }

  // V · Distances, chords, arcs and tangency.
  add(13,'Cách tâm O một khoảng bằng R thì A ở trên đường tròn. C ở trong, còn B ở ngoài.',
    circle(133,114,92)+dot(133,114)+text(116,135,'O'),
    line([133,114],[225,114],blue,3)+dot(225,114,blue)+text(240,110,'A',blue)+text(179,103,'R',blue),
    dot(91,77,green)+text(108,75,'C',green)+dot(283,55,red)+text(299,51,'B',red));
  const arcX=90*Math.sqrt(3)/2;
  add(14,'Đoạn thẳng CD là dây. Đường cong từ C đến D phía trên là cung nhỏ 120°. Cung lớn còn lại là 240°.',
    circle(180,130,90)+path('M90 130H270',grey)+dot(180,130)+text(180,154,'O')+text(73,136,'A')+text(286,136,'B'),
    path(`M${180-arcX} 85L180 130L${180+arcX} 85`,blue)+text(180,112,'120°',blue)+text(84,78,'C')+text(275,78,'D'),
    line([180-arcX,85],[180+arcX,85],gold,3)+ring(180,130,90,210,330,green,5)+text(180,26,'Cung nhỏ CD',green),238);
  add(15,'Hình quạt bên trái chiếm một phần tư hình tròn. Vành khuyên bên phải là phần nằm giữa hai đường tròn đồng tâm.',
    circle(91,97,70)+circle(269,97,70),
    path('M91 97V27A70 70 0 0 1 161 97Z',blue,2,'#27586b')+text(121,79,'90°')+text(91,196,'Quạt tròn',blue),
    `<circle cx="269" cy="97" r="53" fill="none" stroke="#416547" stroke-width="34"/>`+circle(269,97,36,green)
      +path('M269 61V97H339',green)+text(255,83,'r',green)+text(319,119,'R',green)+text(269,196,'Vành khuyên',green),215);
  function linePosition(x,d,label,description) {
    const y=77+d,dx=Math.sqrt(Math.max(0,44**2-d**2));
    return circle(x,77,44)+dot(x,77)+path(`M${x} 77V${y}`,grey)+path(`M${x-51} ${y}h102`,blue,3)
      +(d>44?'':dot(x-dx,y,red)+(dx?dot(x+dx,y,red):''))+text(x,170,label,blue)+text(x,198,description,white,16);
  }
  add(16,'So sánh khoảng cách d từ tâm đến đường thẳng với bán kính R. Số giao điểm lần lượt là 2, 1, 0.',
    linePosition(62,23,'d &lt; R','Cắt nhau'),linePosition(180,44,'d = R','Tiếp xúc'),linePosition(298,59,'d &gt; R','Không cắt'),216);
  function circles(x,y,d,label) {
    const left=x-d/2+7;
    return circle(left,y,33,blue)+circle(left+d,y,19,green)+text(x,y+58,label,white,16);
  }
  add(17,'Khi hai tâm xa dần, so sánh d với hiệu rồi tổng bán kính. Hai vòng chỉ cắt tại hai điểm khi hiệu nhỏ hơn d và d nhỏ hơn tổng.',
    circles(62,47,8,'Đựng nhau')+circles(180,47,14,'Tiếp xúc trong'),
    circles(298,47,40,'Cắt nhau'),circles(104,161,52,'Tiếp xúc ngoài')+circles(255,161,69,'Ngoài nhau'),237);

  // VI · Exact parabolas: quadratic Bézier control points enforce symmetry.
  add(18,'Hai đồ thị có chung đỉnh O và trục đối xứng Oy. Đổi dấu hệ số a thì đồ thị lật qua trục Ox.',
    axes(180,115),path('M100 19Q180 211 260 19',blue,3)+text(64,55,'y = x²',blue),
    path('M100 211Q180 19 260 211',red,3)+text(66,192,'y = −x²',red));
  add(19,'Nghiệm của x² − 4 = 0 là hoành độ hai giao điểm của parabol với trục Ox. Đỉnh nằm dưới trục, không phải một nghiệm.',
    axes(180,123),path('M36 23Q180 383 324 23',blue,3)+text(111,44,'y = x² − 4',blue),
    dot(84,123)+dot(276,123)+text(66,148,'−2',gold)+text(295,148,'2',gold)+dot(180,203,red)+text(211,218,'−4',red));
  add(20,'Hai nghiệm 2 và 5 có tổng 7 và tích 10. Khai triển (x − 2)(x − 5) cho x² − 7x + 10.',
    text(180,25,'x² − 7x + 10 = 0',white,21)+circle(114,79,25,blue)+circle(246,79,25,green)+text(114,87,'2',blue,24)+text(246,87,'5',green,24),
    path('M94 99L79 138M224 97L89 138',gold)+text(79,170,'2 + 5 = 7',gold,21)+text(79,199,'Tổng = −b/a',gold),
    path('M136 97L271 138M266 99L281 138',red)+text(281,170,'2 × 5 = 10',red,21)+text(281,199,'Tích = c/a',red),216);
  add(21,'Diện tích sân bằng x² + 30x = 1800. Hai nghiệm là 30 và −60. Chỉ nhận chiều rộng 30 m, chiều dài 60 m.',
    rect(40,42,256,128,grey)+text(168,25,'(x + 30) m')+text(318,113,'x'),
    rect(40,42,128,128,blue,'#213d47')+text(104,114,'x²',blue,23),
    rect(168,42,128,128,green,'#304633')+text(232,114,'30x',green,23)+text(104,197,'x',blue)+text(232,197,'30',green),215);

  // VII · Compute heights before rounding the displayed percentages.
  function bars(n,labels,values,unit,scale,caption) {
    const grouped=n===24, w=310/values.length;
    const columns=values.map((v,i)=>{
      const x=35+i*w,h=v*scale, padding=grouped?0:10;
      return rect(x+padding,180-h,w-2*padding,h,'#333',i===values.indexOf(Math.max(...values))?green:blue);
    }).join('');
    const label=(v,i)=>text(35+w*(i+.5),171-v*scale,String(+v.toFixed(1)).replace('.',',')+unit,gold,16);
    const ticks=labels.map((s,i)=>text(35+w*(i+(grouped?0:.5)),205,s,white,16)).join('');
    const step=unit?10:2;
    const axis=repeat(5,i=>path(`M35 ${180-i*step*scale}H345`,'#697079',1)+text(17,186-i*step*scale,i*step,grey,14));
    add(n,caption,axis+ticks,columns,values.map(label).join(''),221);
  }
  bars(22,[36,37,38,39,40],[5,4,8,2,3],'',18,'Tần số theo cỡ giày: 5 + 4 + 8 + 2 + 3 = 22 bạn. Cỡ 38 có 8 bạn, nhiều nhất.');
  bars(23,['Tốt','TB','Kém','Xấu'],[8,13,5,4].map(v=>100*v/30),'%',3.35,'Trong 30 ngày có 13 ngày ở mức trung bình (TB). Tần số tương đối là 13/30, khoảng 43,3%.');
  bars(24,[155,158,161,164,167],[12.5,30,37.5,20],'%',3.6,'Chiều cao tính bằng cm. Nhóm từ 161 đến dưới 164 chiếm 37,5%. Bạn cao đúng 164 cm thuộc nhóm kế tiếp.');

  // VIII · List all outcomes, then count a union without repeating six.
  const cells=(y,face,color)=>repeat(6,i=>rect(56+49*i,y,49,43,grey)+text(80+49*i,y+28,`${i+1}${face}`,color,19));
  add(25,'Gieo một xúc xắc và tung một đồng xu. Mỗi số có thể đi cùng sấp (S) hoặc ngửa (N), nên có 12 kết quả.',
    text(200,24,'Số chấm trên xúc xắc')+repeat(6,i=>text(80+i*49,56,i+1)),
    text(28,96,'S',blue)+cells(68,'S',blue),text(28,139,'N',green)+cells(111,'N',green)+text(180,191,'6 × 2 = 12',gold,22),207);
  add(26,'Gieo một xúc xắc cân đối. Chẵn hoặc lớn hơn 4 gồm 2, 4, 5, 6. Số 6 ở cả hai nhóm nhưng chỉ được đếm một lần.',
    rect(12,13,336,180,grey)+text(39,180,'1')+text(320,180,'3'),
    circle(133,108,66,blue)+text(110,34,'Chẵn',blue)+text(108,93,'2',blue,22)+text(108,140,'4',blue,22)+text(180,116,'6',gold,22),
    circle(227,108,66,green)+text(251,34,'Lớn hơn 4',green)+text(253,116,'5',green,22)+text(180,220,'P = 4/6 = 2/3',gold,20),237);

  // IX · Coordinates use a common radius; the inscribed angles are not
  // inferred from an approximate drawing.
  const center=[180,137],radius=101;
  const at=a=>polar(...center,radius,a);
  const outline=circle(...center,radius,grey)+dot(...center)+text(163,132,'O');
  const point=(angle,name)=>dot(...at(angle),blue)+text(...polar(180,143,120,angle),name,blue);
  add(27,'Hai góc cùng chắn cung nhỏ BC. Góc BAC có đỉnh trên đường tròn nên bằng nửa góc ở tâm BOC: 60° và 120°.',
    outline+point(-90,'A')+point(150,'B')+point(30,'C')+ring(...center,radius,30,150,gold,5),
    path(`M${at(150)}L${center} ${at(30)}`,green)+ring(...center,28,30,150,green)+text(180,191,'120°',green),
    path(`M${at(150)}L${at(-90)} ${at(30)}`,blue)+ring(...at(-90),31,60,120,blue)+text(180,101,'60°',blue),260);
  add(28,'Tam giác vuông 3–4–5: tâm ngoại tiếp O là trung điểm cạnh huyền. Tâm nội tiếp I cách đều cả ba cạnh.',
    path('M100 195V75L260 195Z M100 181h14v14')+text(87,215,'A')+text(89,66,'B')+text(275,211,'C'),
    circle(180,135,100,blue)+dot(180,135,blue)+text(192,121,'O',blue),
    circle(140,155,40,green)+dot(140,155,green)+path('M100 155H140V195M140 155L164 123',green)+text(126,176,'I',green),260);
  add(29,'Tứ giác nội tiếp: góc A chắn cung BCD bằng 200°, góc C chắn cung BAD bằng 160°. Hai góc đối cộng lại bằng 180°.',
    outline+[-90,-30,90,170].map((a,i)=>point(a,'ABCD'[i])).join(''),
    path(`M${at(-90)}L${at(-30)} ${at(90)} ${at(170)}Z`,blue)+text(185,88,'100°',gold),
    text(183,202,'80°',green)+ring(...center,radius,-30,170,gold,4)+ring(...center,radius,170,330,green,4),271);
  add(30,'Lục giác đều chia một vòng thành sáu góc 60°. Hai bán kính và một cạnh tạo tam giác đều, nên cạnh bằng bán kính R.',
    outline+repeat(6,i=>line(center,at(60*i),grey,1.4)),
    path(`M${at(0)}L${repeat(5,i=>at(60*i+60)+' ')}Z`,green,3)+repeat(6,i=>dot(...at(60*i),green)),
    path(`M${at(-60)}L${center} ${at(0)}`,blue,3)+ring(...center,32,-60,0,gold)+text(232,116,'60°',gold)
      +text(198,81,'R',blue)+text(232,159,'R',blue)+text(278,85,'R',green),256);

  // X · Construction lines are in the axial plane, not the foreshortened rim.
  const base=x=>`<ellipse cx="${x}" cy="171" rx="60" ry="17" fill="none" stroke="${grey}" stroke-width="2"/>`;
  add(31,'Hình trụ và hình nón cùng bán kính đáy 3, chiều cao 4. Đường sinh của nón là cạnh huyền của tam giác vuông 3–4–5.',
    base(83)+base(257)+path('M23 171V91M143 171V91')+'<ellipse cx="83" cy="91" rx="60" ry="17" stroke="#f0f3f5" fill="none" stroke-width="2"/>'
      +path('M197 171L257 91L317 171')+text(83,42,'Hình trụ')+text(257,42,'Hình nón')+text(257,79,'S'),
    path('M83 91V171H143M257 91V171H317M257 160h11v11',blue,2.5)+text(61,137,'4',blue)+text(239,149,'4',blue)
      +text(114,143,'3',blue)+text(288,211,'3',blue)+text(257,210,'O')+text(333,185,'A'),
    path('M257 91L317 171',gold,3)+text(310,126,'5',gold,22)+text(180,243,'3² + 4² = 5²',gold,21),258);
  add(32,'Nhìn ngang qua tâm O: mặt cắt cách tâm d = 3, bán kính cầu R = 5. Bán kính mặt cắt r = √(25 − 9) = 4.',
    circle(180,126,105,grey)+dot(180,126)+text(162,147,'O'),
    path('M96 63H264',blue,3)+path('M180 126V63h12v12h-12',green)+text(150,101,'d = 3',green)+text(218,52,'r',blue)+text(280,54,'P'),
    path('M180 126L264 63',gold,3)+dot(264,63,gold)+text(244,119,'R = 5',gold)+text(180,204,'r² + d² = R²',white,20),250);
  return n=>pictures[n];
})();
