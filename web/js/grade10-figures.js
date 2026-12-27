// Authored coordinates are in mathematical units. Use the same scale on both
// axes, including for the negative-x part of the 1234/6789 exam polygon.
function g10RegionFigure({ caption, bounds, lines, vertices, step = 1, animation }) {
  const [left, right, bottom, top] = bounds;
  const scale = Math.min(256 / (right - left), 204 / (top - bottom));
  const x = a => 160 + (a - (left + right) / 2) * scale;
  const y = b => 30 + (top - b) * scale;
  const point = ([a, b]) => `${x(a)},${y(b)}`;
  const text = (u, v, s) => `<text x="${u}" y="${v}" text-anchor="middle" font-size="14" fill="#DDDDDD">${s}</text>`;
  const line = (a, b, c, d, color, width = 1) => `<line x1="${x(a)}" y1="${y(b)}" x2="${x(c)}" y2="${y(d)}" stroke="${color}" stroke-width="${width}"/>`;
  let grid = '';
  for (let a = Math.ceil(left / step) * step; a <= right; a += step) grid += line(a, bottom, a, top, '#555');
  for (let b = Math.ceil(bottom / step) * step; b <= top; b += step) grid += line(left, b, right, b, '#555');
  return `<figure class="figure"${animation ? ` data-animation="${animation}"` : ''}>
    <svg viewBox="0 0 320 ${y(bottom)+34}" role="img" aria-label="${caption}">
      ${grid}${line(left, 0, right, 0, '#ddd', 1.5)}${line(0, bottom, 0, top, '#ddd', 1.5)}
      ${text(x(right)+12,y(0)+4,'x')}${text(x(0),16,'y')}
      ${lines.map(([a,b,c,d], i) => line(a,b,c,d,['#58C4DD','#FCB05F','#cf9bff'][i],2)).join('')}
      <polygon points="${vertices.map(point).join(' ')}" fill="#83C167" fill-opacity=".36" stroke="#ade694" stroke-width="2"/>
      ${vertices.map(([a,b,name,dx,dy]) => `<circle cx="${x(a)}" cy="${y(b)}" r="3" fill="#fff"/>${text(x(a)+dx,y(b)+dy,name)}`).join('')}
    </svg><figcaption>${caption}</figcaption></figure>`;
}

const g10LessonFigure = (() => {
  const blue = '#58C4DD', red = '#FC6255', green = '#83C167', white = '#DDDDDD';
  const text = (x,y,label,color=white) => `<text x="${x}" y="${y}" fill="${color}" text-anchor="middle">${label}</text>`;
  const dot = (x,y,c=white) => `<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`;
  const line = (x,y,u,v,c=white,extra='') => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="2" ${extra}/>`;
  const guide = (x,y,u,v) => line(x,y,u,v,'#aaa','stroke-dasharray="4 4"');
  const stroke = (d,c) => `<path d="${d}" stroke="${c}" stroke-width="2.5" fill="none"/>`;
  const circle = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="2" fill="${c}" fill-opacity=".12"/>`;
  const box = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" stroke="${c}" fill="${c}" fill-opacity=".15"/>`;
  const arrow = (x,y,u,v,c) => line(x,y,u,v,c,`marker-end="url(#g10-arrow-${c.slice(1)})"`);
  const segment = (x,y,u,c) => line(x,y,u,y,c) + dot(x,y,c) + dot(u,y,c);
  const figures = {};
  function figure(n, name, height, caption, drawing) {
    const markers = [blue,red,green].filter(c => drawing.includes(`url(#g10-arrow-${c.slice(1)})`)).map(c =>
      `<marker id="g10-arrow-${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><polygon points="0,0 10,5 0,10" fill="${c}"/></marker>`).join('');
    figures[n] = `<figure class="figure" data-animation="g10-b${n}-${name}">
      <svg viewBox="0 0 320 ${height}" role="img" aria-label="${caption}" font-size="15"><defs>${markers}</defs>${drawing}</svg>
      <figcaption>${caption}</figcaption></figure>`;
  }

  figure(1,'truth-table',145,'P kéo theo Q chỉ sai khi P đúng mà Q sai. Đ: đúng, S: sai.',
    line(32,31,288,31) + line(104,8,104,134) + line(187,8,187,134) +
    [['P','Q','P ⇒ Q'],['Đ','Đ','Đ'],['Đ','S','S'],['S','Đ','Đ'],['S','S','Đ']].map(([p,q,z],i) =>
      text(67,22+26*i,p) + text(145,22+26*i,q) + text(240,22+26*i,z,i===2?red:green)).join(''));
  figure(2,'sets',145,'Mỗi số chỉ ghi một lần. Số 3 nằm trong cả A và B.',
    circle(114,72,61,green)+circle(206,72,61,red)+text(91,52,'A',green)+text(227,52,'B',red)+
    text(90,88,'1   2')+text(160,77,'3')+text(230,88,'4   5'));
  figure(3,'subset',144,'Tất cả phần tử của A đều ở trong B. Số 5 thuộc B nhưng không thuộc A.',
    circle(160,72,65,red)+circle(141,72,28,green)+text(139,42,'A',green)+text(140,77,'1, 3',green)+text(201,51,'B',red)+text(194,90,'5',red));
  figure(4,'set-operations',133,'Giao chỉ nhận phần chung. Dấu tròn rỗng chỉ đầu mút bị loại.',
    text(25,27,'A',green)+segment(60,22,222,green)+text(25,67,'B',red)+segment(141,62,276,red)+
    text(29,107,'A ∩ B')+segment(141,102,222,blue)+
    [[222,22],[141,62],[141,102],[222,102]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#333" stroke="white" stroke-width="1.5"/>`).join('')+
    [60,141,222,276].map((x,i)=>text(x,128,['−2','1','4','6'][i])).join(''));
  figure(5,'inequality',134,'Lấy số đối là phản chiếu qua 0. Từ 1 nhỏ hơn 3 ta được −1 lớn hơn −3.',
    line(15,35,305,35)+line(15,98,305,98)+guide(160,22,160,103)+text(160,18,'0')+
    [1,3].map((a,i)=>dot(160+40*a,35,blue)+text(160+40*a,22,a,blue)+dot(160-40*a,98,red)+text(160-40*a,122,'−'+a,red)+guide(160+40*a,35,160-40*a,98)).join(''));
  figure(6,'linear-inequality',110,'Cùng biên 2: dấu lớn hơn loại 2, còn lớn hơn hoặc bằng nhận 2.',
    [30,85].map((y,i)=>text(47,y+5,i?'x ≥ 2':'x > 2')+line(92,y,287,y)+arrow(150,y,300,y,blue)+
      `<circle cx="150" cy="${y}" r="5" fill="${i?blue:'#333'}" stroke="${blue}" stroke-width="2"/>`).join('')+text(150,62,'2',blue));
  figure(7,'linear-sign',108,'Nhị thức 6 − 2x có hệ số âm. Qua nghiệm 3, dấu đổi từ dương sang âm.',
    line(24,56,295,56)+dot(160,56)+text(160,84,'3')+text(83,38,'+',blue)+text(160,38,'0')+text(235,38,'−',red));
  figure(8,'quadratic',202,'Cổng cao nhất tại x = 2. Cách trục giữa 1 m về mỗi phía, độ cao còn 3 m.',
    line(24,169,298,169)+line(88,169,88,10)+guide(160,25,160,169)+guide(124,169,124,61)+guide(196,169,196,61)+
    stroke('M88 169 Q160 -119 232 169',blue)+text(196,24,'(2; 4)',blue)+text(68,66,'3',red)+guide(88,61,196,61)+
    [0,1,2,3,4].map(i=>text(88+i*36,191,i)).join(''));
  figure(9,'quadratic-sign',150,'Đồ thị −x² + 4x − 3 nằm phía trên trục hoành giữa hai nghiệm 1 và 3.',
    line(14,72,306,72)+stroke('M74 140.544 Q160 -66.544 246 140.544',blue)+dot(110,72)+dot(210,72)+
    text(123,94,'1')+text(197,94,'3')+text(160,53,'+',blue)+text(54,56,'−',red)+text(266,56,'−',red));
  figure(10,'vector',148,'Hai vectơ AB và DC cùng hướng và cùng độ dài. Đổi DC thành CD sẽ đảo hướng.',
    guide(44,110,95,34)+guide(224,110,275,34)+arrow(44,110,224,110,blue)+arrow(95,34,275,34,red)+
    text(43,133,'A',blue)+text(225,133,'B',blue)+text(96,24,'D',red)+text(276,24,'C',red));
  figure(11,'vector-sum',190,'Từ A qua B đến C: đường đi gồm hai chặng, còn vectơ tổng nối thẳng A với C.',
    arrow(94,159,202,159,blue)+arrow(202,159,202,15,red)+arrow(94,159,202,15,green)+
    text(79,170,'A')+text(216,171,'B')+text(216,19,'C')+text(148,182,'3',blue)+text(223,95,'4',red)+text(131,82,'5',green));
  figure(12,'vector-diff',164,'Cùng điểm đầu A: lấy AB trừ AC thì mũi tên hiệu đi từ C đến B.',
    arrow(80,140,160,20,blue)+arrow(80,140,120,60,red)+arrow(120,60,160,20,green)+
    text(64,150,'A')+text(167,16,'B')+text(105,57,'C')+text(231,82,'AB − AC',green)+text(231,108,'= CB',green));
  figure(13,'scalar-mul',160,'Đặt hai gốc thẳng hàng để so sánh. Nhân với −2 đổi hướng và làm độ dài gấp đôi.',
    arrow(200,40,266,40,blue)+arrow(200,115,68,115,green)+guide(200,40,200,115)+
    text(233,25,'u',blue)+text(133,102,'−2u',green)+dot(200,40)+dot(200,115));
  figure(14,'coordinate-system',158,'Đối xứng qua Oy: hai hoành độ đối nhau, hai tung độ bằng nhau.',
    line(10,55,310,55)+line(160,150,160,8)+text(304,44,'x')+text(177,18,'y')+text(146,46,'O')+
    guide(52,55,52,109)+guide(268,55,268,109)+segment(52,109,268,blue)+dot(160,109,red)+
    text(52,135,'N(−4; −2)')+text(268,135,'M(4; −2)')+text(173,135,'I'));
  figure(15,'vector-coords',180,'Từ A sang phải 3 rồi xuống 4. Độ dài vectơ AB bằng 5.',
    guide(99,28,189,28)+guide(189,28,189,148)+arrow(99,28,189,148,blue)+
    text(79,30,'A')+text(208,155,'B')+text(145,20,'+3')+text(216,94,'−4')+text(124,99,'5',blue));
  figure(16,'vector-expr',166,'Theo từng tọa độ, w + 2v = u. Đi theo mũi tên xanh dương rồi đỏ sẽ tới cùng đích với u.',
    arrow(90,18,116,148,blue)+arrow(116,148,220,96,red)+arrow(90,18,220,96,green)+
    text(80,92,'w',blue)+text(185,140,'2v',red)+text(176,49,'u',green));
  figure(17,'trig-values',160,'Hai góc 60° và 120° có cùng sin. Hai hình chiếu trên trục ngang đối xứng qua O.',
    line(23,125,298,125)+line(160,143,160,8)+stroke('M55 125 A105 105 0 0 1 265 125',white)+
    [107.5,212.5].map((x,i)=>line(160,125,x,34.07,i?blue:red)+guide(x,34.07,x,125)+dot(x,34.07)+text(i?235:80,28,i?'60°':'120°',i?blue:red)+text(x,147,i?'1/2':'−1/2')).join('')+text(145,144,'O'));
  figure(18,'dot-product',160,'Hai vectơ (2; 1) và (−1; 2) vuông góc: tích vô hướng bằng −2 + 2 = 0.',
    arrow(126,127,226,77,blue)+arrow(126,127,76,27,red)+stroke('M120 115L132 109L138 121',white)+
    text(252,68,'(2; 1)',blue)+text(58,18,'(−1; 2)',red)+text(124,150,'O'));
  figure(19,'dot-product-app',178,'Hai lực bằng nhau tạo góc 60°. Đường chéo hình bình hành biểu diễn hợp lực.',
    arrow(57,89,159.19,30,blue)+arrow(57,89,159.19,148,red)+guide(159.19,30,261.38,89)+guide(159.19,148,261.38,89)+
    arrow(57,89,261.38,89,green)+text(151,21,'10 N',blue)+text(151,169,'10 N',red)+text(212,78,'Tổng',green));
  figure(20,'law-of-cosines',138,'Góc B đối diện cạnh AC. Ghi cùng màu cho một cặp góc và cạnh đối diện.',
    '<polygon points="30,108 290,108 194.83,12.83" fill="none" stroke="#ddd" stroke-width="2"/>' +
    text(16,115,'B',blue)+text(304,115,'C')+text(207,15,'A')+text(92,100,'30°',blue)+text(249,100,'45°')+text(261,54,'b',blue)+text(160,130,'12'));
  figure(21,'circle',170,'Điểm tiếp xúc T nằm trên đường tròn. Bán kính IT vuông góc với tiếp tuyến tại T.',
    circle(130,84,66,blue)+dot(130,84)+dot(196,84)+line(130,84,196,84,blue)+line(196,6,196,163,green)+stroke('M185 84V73H196',white)+
    text(115,89,'I',blue)+text(212,89,'T',green)+text(160,73,'R',blue));
  figure(22,'conic',126,'Từ trái sang phải: elip là đường kín, hypebol có hai nhánh, parabol có một nhánh mở.',
    `<ellipse cx="53" cy="58" rx="42" ry="28" fill="none" stroke="${blue}" stroke-width="2"/>`+
    stroke('M120 17 Q178 57 120 97 M200 17 Q142 57 200 97',green)+stroke('M303 17 Q161 57 303 97',red)+
    text(53,119,'Elip')+text(160,119,'Hypebol')+text(268,119,'Parabol'));
  figure(23,'addition-rule',178,'Cây lựa chọn: mỗi loại bánh có ba vị. Đếm theo từng nhánh rồi cộng.',
    dot(25,90)+[48,133].map((y,i)=>line(25,90,98,y)+dot(98,y,blue)+text(83,i?159:23,i?'Loại B':'Loại A')+
      [-24,0,24].map((d,j)=>line(98,y,209,y+d,green)+dot(209,y+d,green)+text(250,y+d+5,`Vị ${j+1}`)).join('')).join(''));
  figure(24,'permutations',118,'Ba vị trí khác nhau. Mỗi lần trao một giải thì bớt một người có thể chọn.',
    [5,4,3].map((v,i)=>box(13+101*i,18,90,79,blue)+text(58+101*i,46,['Nhất','Nhì','Ba'][i])+text(58+101*i,78,`${v} cách`,green)).join(''));
  figure(25,'combinations',135,'Nếu không phân vai thì AB và BA cùng là một nhóm. Ba người tạo được ba cặp.',
    ['A, B','A, C','B, C'].map((pair,i)=>circle(56+104*i,58,43,green)+text(56+104*i,64,pair)).join('')+text(160,126,'3 × 2 : 2 = 3'));
  figure(26,'approximation',107,'Khoảng cho phép của 12,4 ± 0,2 m. Cả hai đầu mút đều được nhận.',
    line(13,57,307,57)+segment(45,57,275,blue)+dot(160,57,red)+guide(160,25,160,57)+text(160,20,'12,4',red)+text(45,84,'12,2',blue)+text(275,84,'12,6',blue));
  figure(27,'mean',112,'Dãy đã sắp: ô chính giữa là trung vị. Một giá trị lớn ở cuối có thể kéo trung bình lên cao.',
    [2,3,4,4,4,5,20].map((v,i)=>box(8+i*44,18,38,42,i===3?green:blue)+text(27+i*44,45,v)).join('')+
    line(159,64,159,79,green)+text(159,98,'Trung vị',green));
  figure(28,'stddev',148,'Hai mẫu cùng trung bình 4. Hàng A trải rộng gấp đôi hàng B quanh vạch giữa.',
    guide(170,8,170,119)+[2,1].map((k,i)=>line(47,37+58*i,292,37+58*i)+text(20,42+58*i,i?'B':'A')+
      [-k,0,k].map(a=>dot(170+50*a,37+58*i,i?green:blue)).join('')).join('')+[2,3,4,5,6].map(a=>text(170+50*(a-4),136,a)).join(''));
  figure(29,'probability-game',183,'Mỗi đường từ trái sang phải là một kết quả có thứ tự. S: sấp, N: ngửa.',
    [48,136].map((y,i)=>line(38,92,111,y)+text(126,y+5,i?'N':'S',blue)+[-22,22].map((d,j)=>line(142,y,222,y+d)+text(249,y+d+5,'SN'[i]+'SN'[j],i===j?blue:red)).join('')).join(''));
  figure(30,'probability',127,'Biến cố A và biến cố đối chia không gian mẫu thành hai phần không chồng lên nhau.',
    box(15,18,190,75,green)+box(205,18,100,75,blue)+text(110,60,'A')+text(255,60,'Không A')+text(160,117,'Tổng xác suất = 1'));

  figure(31,'half-plane',222,'Trong khung hình, miền xanh nằm về phía gốc O của đường x + 2y = 4, kể cả đường biên.',
    '<polygon points="32,57 288,185 288,205 32,205" fill="#83C167" fill-opacity=".25"/>'+
    line(32,161,301,161)+line(80,208,80,10)+line(32,57,288,185,blue)+dot(80,81)+dot(240,161)+dot(160,121,green)+
    text(64,178,'O')+text(64,97,'2')+text(236,183,'4')+text(198,106,'M(2; 1)')+text(296,150,'x')+text(97,20,'y'));
  figures[32] = g10RegionFigure({animation:'g10-b32-system', caption:'Miền xanh thỏa cả bốn điều kiện. Mỗi ô lưới ứng với một đơn vị.',
    bounds:[-1,7,-1,8],lines:[[0,6,6,0],[0,8,4,0]],vertices:[[0,0,'O',-13,18],[4,0,'A',11,18],[2,4,'B',14,-4],[0,6,'C',-15,0]]});
  figure(33,'function',145,'Một đầu vào chỉ có một đầu ra. Hai đầu vào khác nhau vẫn có thể cho cùng kết quả.',
    [-2,0,2].map((a,i)=>text(53,34+44*i,a)+arrow(80,29+44*i,228,i===1?101:46,blue)).join('')+
    text(252,51,'4')+text(252,106,'0')+text(159,18,'x ↦ x²',green));
  figure(34,'radical',132,'Một phép bình phương có thể gộp hai giá trị đối nhau. Thử lại trong phương trình gốc.',
    text(57,32,'−3',red)+text(57,110,'3',blue)+arrow(82,27,219,66,red)+arrow(82,105,219,66,blue)+text(249,71,'9')+text(163,20,'Bình phương'));
  figure(35,'line',175,'Đường qua A và B có hướng (3; 2). Vectơ pháp tuyến (−2; 3) tạo với đường một góc vuông.',
    line(66,160,285,14)+arrow(135,114,234,48,blue)+arrow(135,114,69,15,green)+dot(135,114)+
    text(144,139,'A')+text(251,65,'B')+text(46,45,'n',green)+text(188,66,'u',blue));
  figure(36,'distance',164,'Đo khoảng cách từ M tới đường d bằng đoạn vuông góc MH, không phải một đoạn xiên.',
    line(22,124,295,124)+guide(116,27,247,124)+line(116,27,116,124,blue)+stroke('M116 112H128V124',green)+
    text(114,19,'M')+text(117,146,'H')+text(246,146,'A')+text(296,111,'d'));
  figure(37,'binomial',144,'Hàng hệ số của lũy thừa bậc 5 có được bằng cách cộng hai số ngay phía trên, ngoài cùng là 1.',
    [1,4,6,4,1].map((a,i)=>text(64+i*48,27,a)+line(64+i*48,37,40+i*48,77,blue)+line(64+i*48,37,88+i*48,77,blue)).join('')+
    [1,5,10,10,5,1].map((a,i)=>text(40+i*48,99,a,green)).join('')+text(160,131,'n = 5'));
  return num => figures[num];
})();
