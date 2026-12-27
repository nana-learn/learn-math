// Each lesson diagram is complete without playback. The replay control reveals
// three authored layers: givens, construction, conclusion. All coordinates are SVG units.
const g11LessonFigure = (() => {
  const blue='#62d5ef', green='#a4dc8e', gold='#ffca75', red='#ff907d', ink='#eee';
  const text=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}">${s}</text>`;
  const dot=(x,y,c=gold)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`;
  const path=(d,c=ink,dash=false)=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none" ${dash?'stroke-dasharray="5 4"':''}/>`;
  const dash=d=>path(d,'#aaa',true);
  const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".2" stroke="${c}"/>`;
  const labels=(...entries)=>entries.map(a=>text(...a)).join('');
  const figures={};
  function add(n,h,caption,setup,construction,result) {
    figures[n]=`<figure class="figure" data-animation="g11-b${n}"><svg viewBox="0 0 320 ${h}" font-size="15" role="img" aria-label="${caption}">
      <g class="g11s1">${setup}</g><g class="g11s2">${construction}</g><g class="g11s3">${result}</g>
      </svg><figcaption>${caption}</figcaption></figure>`;
  }
  const axes=path('M38 105H282M160 10V200','#aaa');
  const unit=axes+`<circle cx="160" cy="105" r="80" stroke="${ink}" fill="none" stroke-width="1.5"/>`;
  const cube=path('M40 66H212L278 22H106L40 66V171H212V66M278 22V127L212 171')+dash('M40 171L106 127H278M106 22V127');
  const corners=labels([30,188,'A'],[218,188,'B'],[292,132,'C'],[98,119,'D'],[25,62,'A′'],[207,56,'B′'],[293,24,'C′'],[97,16,'D′']);
  const tetra=path('M132 22L36 135L163 186L282 135L132 22L163 186')+dash('M36 135H282')+
    labels([132,16,'S'],[23,141,'A'],[163,204,'B'],[295,141,'C']);
  function bars(counts,labelsX,scale) {
    const width=252/counts.length;
    return counts.map((v,i)=>box(34+i*width,145-v*scale,width-2,v*scale,blue)+text(33+(i+.5)*width,137-v*scale,v)+text(33+(i+.5)*width,165,labelsX[i])).join('');
  }
  function graph(f,from,to,x0,y0,sx,sy,c) {
    const pts=Array.from({length:81},(_,i)=>{const x=from+(to-from)*i/80;return `${(x0+sx*x).toFixed(2)},${(y0-sy*f(x)).toFixed(2)}`;});
    return path('M'+pts.join('L'),c);
  }
  add(1,210,'Trên đường tròn đơn vị, điểm ở góc phần tư II có côsin âm và sin dương.',unit,
    path('M160 105L112 41',blue)+dash('M112 105V41H160')+dot(112,41),
    labels([99,35,'M',gold],[109,124,'−3/5',red],[183,45,'4/5',green],[174,122,'O']));
  add(2,210,'Hai góc đối nhau π/6 và −π/6 có cùng côsin. Dịch mỗi góc thêm π/4 để tìm x.',unit,
    path('M229.28 65L160 105L229.28 145',blue)+dash('M229.28 65V145'),
    dot(229.28,65)+dot(229.28,145)+labels([259,62,'π/6',gold],[262,155,'−π/6',gold],[143,124,'O']));
  add(3,134,'Nếu không phân vai, hai thứ tự An – Bình và Bình – An cho cùng một nhóm.',
    box(16,12,116,39,blue)+text(74,37,'An → Bình')+box(16,80,116,39,blue)+text(74,105,'Bình → An'),
    path('M132 32L184 65L132 100',gold),box(184,45,120,40,green)+text(244,71,'{An, Bình}',green));
  add(4,112,'Một cách chọn x từ hai trong năm ngoặc. Ba ngoặc còn lại cho ba thừa số −2.',
    [0,1,2,3,4].map(i=>box(17+59*i,15,49,39,i===0||i===2?blue:gold)).join(''),
    ['x','−2','x','−2','−2'].map((v,i)=>text(41+59*i,41,v)).join(''),text(160,90,'x² · (−2)³ = −8x²',green));
  add(5,166,'Dãy 3 + 1/n giảm về 3. Các điểm rời nhau vì chỉ số là số nguyên dương.',
    path('M30 9V141H308')+labels([16,30,'4'],[16,130,'3']),
    Array.from({length:9},(_,i)=>dot(49+30*i,125-100/(i+1),blue)+text(49+30*i,159,i+1)).join(''),
    dash('M30 125H305')+text(242,87,'uₙ > 3',green));
  add(6,132,'Ghép các số hạng cách đều hai đầu của cấp số cộng 2, 5, 8, 11. Mỗi cột có tổng 13.',
    [2,5,8,11].map((v,i)=>text(61+66*i,25,v,blue)).join(''),
    [11,8,5,2].map((v,i)=>text(61+66*i,63,v,gold)).join('')+path('M29 81H290'),
    [0,1,2,3].map(i=>text(61+66*i,109,'13',green)).join(''));
  add(7,157,'Khi n tăng, các số hạng tiến gần đường ngang có độ cao 1,5.',
    path('M35 13V128H306')+dash('M35 30H306')+text(16,35,'1,5'),
    [1,2,3,4,5,6,7,8].map((n,i)=>dot(55+33*i,128-(3*n*n-2)/(2*n*n+n)*98/1.5,blue)+text(55+33*i,147,n)).join(''),
    text(218,100,'(3n² − 2)/(2n² + n)',green));
  add(8,176,'Đồ thị của thương trùng đường y = x + 2 trừ điểm trống (2; 4).',
    path('M69 12V149H297')+text(56,69,'4')+text(157,168,'2'),
    path('M36 122.125L254 15.60',blue)+dash('M69 63H157V149'),
    `<circle cx="157" cy="63" r="5" fill="#333" stroke="${gold}" stroke-width="2.5"/>`+text(209,83,'(2; 4)',gold));
  add(9,187,'Dây cung qua hai điểm của y = x² tiến gần tiếp tuyến tại điểm (2; 4) khi h tiến về 0.',
    path('M44 9V158H300')+graph(x=>x*x,0,3.4,44,158,67,12,blue),
    path('M111 170L279 19.55',gold)+dot(178,110)+dot(245,50)+text(265,69,'h = 1',gold),
    path('M111 158L279 37.64',green)+text(183,133,'(2; 4)',green));
  add(10,197,'Quay ngược chiều kim đồng hồ 90°: (3; 1) thành (−1; 3). Sau đó tịnh tiến tới (1; 2).',
    path('M30 143H293M122 12V186')+path('M122 143L236 105',blue)+text(251,105,'A',blue),
    path('M236 105A120.17 120.17 0 0 0 84 29M84 29L122 143',gold)+text(65,28,'A′',gold),
    path('M84 29L160 67',green)+dot(160,67,green)+text(180,72,'A″',green)+text(107,162,'O'));
  add(11,120,'Vị tự tỉ số −2: hai điểm ở hai phía của O, khoảng cách tới O gấp đôi.',
    path('M15 60H305')+dot(190,60)+text(190,88,'O'),
    path('M190 60H265',blue)+dot(265,60,blue)+text(265,42,'M',blue),
    path('M190 60H40',green)+dot(40,60,green)+text(40,42,'M′',green)+text(114,98,'2 · OM',green));
  add(12,171,'Nhìn riêng mặt SAC. Hai đường EF và SC gặp nhau tại I ngoài tam giác.',
    path('M30 108L60 24L180 108Z')+labels([18,115,'A'],[60,17,'S'],[192,105,'C']),
    path('M40 80L130 108',blue)+dot(40,80)+dot(130,108)+labels([28,76,'E'],[129,129,'F']),
    path('M130 108L220 136L180 108',green)+dot(220,136)+text(232,152,'I',green));
  add(13,196,'AB và CD cùng thuộc đáy. AB và CC′ không đồng phẳng.',cube+corners,
    path('M40 171H212M106 127H278',blue),path('M278 127V22',gold));
  add(14,196,'Cộng theo đường đi A → B → C. Vectơ tổng nối thẳng A tới C.',cube+corners,
    path('M40 171H212L278 127',blue),path('M40 171L278 127',green));
  add(15,196,'Đưa hướng CC′ về B bằng BB′. Hai cạnh AB và BB′ vuông góc.',cube+corners,
    path('M40 171H212M278 127V22',blue),path('M212 171V66M200 171V159H212',gold));
  add(16,212,'M, N, P là ba trung điểm trên các cạnh xuất phát từ S. Mặt cắt song song đáy.',tetra,
    labels([67,79,'M'],[162,113,'N'],[222,78,'P'])+dot(84,78.5)+dot(147.5,104)+dot(207,78.5),
    path('M84 78.5L147.5 104L207 78.5Z',green));
  add(17,171,'Ba đường chiếu song song giữ tỉ số 2 : 3 khi đoạn thẳng không bị thu về một điểm.',
    path('M39 52L239 22',blue)+labels([29,43,'A'],[118,29,'M'],[248,18,'B']),
    dash('M39 52L82 134M119 40L162 122M239 22L282 104'),
    path('M82 134L282 104',green)+dot(162,122)+labels([74,154,'A′'],[164,144,'M′'],[290,124,'B′']));
  add(18,196,'Từ O đi theo ba cạnh OA, AB, BB′. Đường chéo OB′ cho cùng điểm cuối.',
    cube+labels([25,181,'O'],[218,188,'A'],[292,132,'B'],[97,119,'C'],[25,59,'O′'],[217,55,'A′'],[292,24,'B′'],[97,15,'C′']),
    path('M40 171H212L278 127V22',blue),path('M40 171L278 22',green));
  add(19,196,'Hai mặt kề có giao tuyến BB′. Cắt bởi mặt đáy, góc phẳng tương ứng là ABC.',cube+corners,
    path('M212 171V66',gold),path('M40 171H212L278 127',green));
  add(20,196,'Đoạn A′A vuông góc đáy ngắn hơn đoạn xiên A′C.',cube+corners,
    path('M40 66L278 127L40 171',blue),path('M40 66V171',gold));
  add(21,152,'Chỉ nghiệm của phương trình theo t nằm trong đoạn [−1; 1] mới có thể là sin x.',
    path('M15 71H304')+[-1,0,1,2].map(a=>text(102+80*a,94,a)).join(''),
    box(22,54,160,34,green)+text(103,131,'−1 ≤ sin x ≤ 1',green),
    dot(142,71,green)+dot(262,71,red)+labels([142,38,'1/2',green],[262,38,'2: loại',red]));
  add(22,166,'Dịch góc vào trong hàm sin: phương trình 2 sin(x + π/6) = 1 có hai nghiệm trong một vòng.',
    path('M31 80H301M40 10V147')+text(40,161,'0')+text(280,161,'2π'),
    graph(x=>2*Math.sin(x+Math.PI/6),0,2*Math.PI,40,80,120/Math.PI,32,blue),
    path('M31 48H301',green)+dot(40,48)+dot(120,48)+labels([137,32,'2π/3'],[282,40,'y = 1',green]));
  add(23,159,'Đồ thị y = 1 − cos x chạm trục hoành nhưng không xuống dưới. Các điểm chạm chỉ bị loại khi căn nằm ở mẫu.',
    path('M10 121H309M160 7V143')+labels([26,148,'−2π'],[175,146,'0'],[294,148,'2π']),
    graph(x=>1-Math.cos(x),-2*Math.PI,2*Math.PI,160,121,66/Math.PI,50,blue),
    [28,160,292].map(x=>dot(x,121,gold)).join(''));
  add(24,211,'Chiều kim đồng hồ là âm. Quay −300° có cùng tia cuối với góc 60°.',
    path('M160 105H289M160 105L212.5 14.07')+labels([151,95,'O'],[295,111,'u'],[225,18,'v']),
    path('M240 105A80 80 0 1 1 200 35.72L189 36M200 35.72L194 26',gold),
    text(211,86,'60°',green)+text(99,195,'−300°',gold));
  add(25,145,'Cộng hai dòng: hai tích màu cam trái dấu nên triệt tiêu.',
    labels([93,28,'cos a cos b',blue],[222,28,'+ sin a sin b',gold]),
    labels([93,69,'cos a cos b',blue],[222,69,'− sin a sin b',gold])+path('M31 87H288'),
    text(160,121,'2 cos a cos b',green));
  add(26,170,'Các bội của 2 và 3 từ 1 tới 12. Số 6 và 12 chỉ được đếm một lần trong hợp.',
    `<circle cx="112" cy="85" r="76" fill="${blue}" fill-opacity=".15" stroke="${blue}"/>`+text(82,50,'A',blue),
    `<circle cx="208" cy="85" r="76" fill="${gold}" fill-opacity=".15" stroke="${gold}"/>`+text(237,50,'B',gold),
    labels([86,86,'2, 4'],[86,110,'8, 10'],[160,80,'6',green],[160,106,'12',green],[233,96,'3, 9']));
  add(27,181,'Hai lần sút độc lập. Chỉ đường đi trượt – trượt nằm ngoài biến cố có ít nhất một bàn.',
    path('M15 91L83 45M15 91L83 137')+labels([109,51,'Vào'],[109,143,'Trượt']),
    path('M137 45L207 22M137 45L207 68M137 137L207 114',green)+labels([256,27,'Vào'],[256,73,'Trượt'],[256,119,'Vào']),
    path('M137 137L207 160',red)+text(256,165,'Trượt',red));
  add(28,160,'Mỗi năm giữ 90% của năm trước. Mức giảm tuyệt đối nhỏ dần.',
    path('M13 125H307'),[500,450].map((v,i)=>box(24+72*i,125-v/5,51,v/5,blue)+text(49+72*i,119-v/5,v)+text(49+72*i,146,`Năm ${i}`)).join(''),
    [405,364.5].map((v,i)=>box(168+72*i,125-v/5,51,v/5,green)+text(193+72*i,119-v/5,String(v).replace('.',','))+text(193+72*i,146,`Năm ${i+2}`)).join(''));
  add(29,168,'Hai nhánh cùng tiến tới 1 khi x tiến về 0. Điểm đặc cho biết f(0) = 1.',
    path('M20 115H298M150 10V157')+labels([134,134,'O'],[136,74,'1']),
    path('M22 142L150 70',gold),graph(x=>x*x+x+1,0,.68,150,115,80,45,blue)+dot(150,70));
  add(30,123,'Hàm hợp: tác động của mỗi bước được nhân vào đạo hàm.',
    box(12,25,54,40,blue)+text(39,51,'x'),text(86,51,'→')+box(107,25,65,40,green)+text(140,51,'3x')+text(89,100,'× 3',green),
    text(193,51,'→')+box(214,25,95,40,gold)+text(261,51,'sin(3x)')+text(216,100,'× cos(3x)',gold));
  add(31,137,'Hai lần lấy đạo hàm: từ vị trí sang vận tốc, rồi từ vận tốc sang gia tốc.',
    box(10,42,84,48,blue)+labels([52,27,'Vị trí'],[52,72,'t³ − 3t',blue],[52,116,'m']),
    text(106,72,'→')+box(118,42,84,48,green)+labels([160,27,'Vận tốc'],[160,72,'3t² − 3',green],[160,116,'m/s']),
    text(214,72,'→')+box(226,42,84,48,gold)+labels([268,27,'Gia tốc'],[268,72,'6t',gold],[268,116,'m/s²']));
  add(32,212,'MN là đường trung bình của tam giác SBC. MN song song với BC nhưng không nằm trong đáy.',tetra,
    dot(147.5,104)+dot(207,78.5)+labels([132,103,'M'],[221,77,'N']),
    path('M147.5 104L207 78.5M163 186L282 135',green));
  add(33,174,'Xét riêng mặt SAB: AB là hình chiếu của SB xuống đáy, nên góc cần tìm ở B.',
    path('M71 20V146H239Z')+labels([64,15,'S'],[55,159,'A'],[255,153,'B']),
    path('M71 20V146H239M71 134H83V146',blue)+labels([52,91,'3'],[151,166,'4']),
    path('M198 146A41 41 0 0 1 206.2 121.4',gold)+text(163,127,'α',gold));
  add(34,210,'Trong chóp có đỉnh nằm thẳng trên tâm O của đáy, SO là chiều cao, SA là cạnh bên.',
    path('M37 182H211L283 118L160 19L37 182M160 19L211 182')+dash('M37 182L109 118H283M109 118L160 19')+labels([160,14,'S'],[24,196,'A']),
    dash('M37 182L283 118M109 118L211 182')+text(177,145,'O'),
    path('M160 19L160 150L37 182',green)+dot(160,150));
  add(35,126,'Lũy thừa và lôgarit là hai thao tác ngược nhau.',
    text(44,72,'3',green)+text(276,72,'8',blue),path('M61 52H260L250 46M260 52L250 58',blue)+text(160,30,'2³ = 8',blue),
    path('M260 83H61L71 77M61 83L71 89',green)+text(160,111,'log₂ 8 = 3',green));
  add(36,210,'Đồ thị y = 2ˣ và y = log₂ x đối xứng qua đường y = x. Hai điểm (1; 2) và (2; 1) đổi chỗ.',
    path('M47 146H277M116 14V198')+dash('M64 198L248 14')+text(148,48,'2ˣ',blue),
    graph(x=>2**x,-1.7,1.78,116,146,38,38,blue)+dot(154,70),
    graph(x=>Math.log2(x),.4,3.4,116,146,38,38,green)+dot(192,108)+text(262,94,'log₂ x',green));
  add(37,118,'Đối số dương loại x = 1. Cơ số dưới 1 đảo chiều so sánh; đầu mút 5 được lấy.',
    path('M15 49H302')+labels([65,79,'1'],[245,79,'5']),
    path('M65 49H245',green)+`<circle cx="65" cy="49" r="5" stroke="${green}" stroke-width="2" fill="#333"/>`+dot(245,49,green),
    text(156,29,'1 &lt; x ≤ 5',green));
  add(38,195,'Thời gian chờ theo nhóm: mỗi cột ghi số người, không phải số phút.',
    path('M27 12V145H303')+text(63,18,'Số người'),bars([2,5,3],['[0; 4)','[4; 8)','[8; 12)'],23),text(160,188,'Thời gian (phút)',green));
  add(39,193,'Tần số tích lũy tại các biên là 0, 4, 14, 20. Đường ngang qua 10 cho trung vị 16.',
    path('M40 14V160H302')+labels([40,181,'0'],[120,181,'10'],[200,181,'20'],[280,181,'30'],[19,26,'20']),
    path('M40 160L120 132L200 62L280 20',blue)+dot(120,132)+dot(200,62),
    dash('M40 90H168V160')+dot(168,90,green)+text(19,95,'10',green)+text(168,181,'16',green));
  add(40,117,'Chia đôi phần còn lại liên tiếp: tổng 1/2 + 1/4 + 1/8 + … tiến đến 1.',
    box(16,28,288,53,ink),box(16,28,144,53,blue)+text(88,60,'1/2'),
    box(160,28,72,53,green)+text(196,60,'1/4')+box(232,28,36,53,gold)+text(250,60,'1/8')+text(286,60,'…'));
  return n=>figures[n];
})();
