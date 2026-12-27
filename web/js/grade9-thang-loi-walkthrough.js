// Nationwide #47. Each objective sheet has its own printed order. All four
// use the same written page (14). The last sheet says VI, the key says IV.
function g9ThangLoiRatio(m) {
  const x=(3*m+4)/(m*m+1),y=(3-4*m)/(m*m+1);
  const fmt=v=>String(Math.round(v*1000)/1000).replace('.',',');
  const ratio=y===0?null:x/y;
  const result=ratio===null?'y = 0 nên không có tỉ số x/y.':m===0?'Đúng tỉ số 4/3.':'Không thỏa 3x = 4y.';
  return {x,y,ratio,readout:`m = ${fmt(m)}. Nghiệm (làm tròn nếu cần): (${fmt(x)}; ${fmt(y)}). ${result}`};
}

document.addEventListener('input',event=>{
  const input=event.target;
  if(!input.matches?.('input[data-thang-loi]')) return;
  input.closest('.study-lab').querySelector('output').textContent=g9ThangLoiRatio(input.valueAsNumber).readout;
});

const G9_THANG_LOI = (()=>{
  const r=String.raw;
  const path=(d,c='#334d5b')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function tower() {
    const y=234-137*Math.tan(55*Math.PI/180);
    return g9PaperFigure(273,'Chân tháp B, đỉnh A, đầu bóng C. Cạnh kề góc 55° dài 15 m, cạnh đối là AB.',
      {A:[226,y],B:[226,234],C:[89,234]},{A:[239,y-11],B:[240,248],C:[75,247]},
      path(`M89 234H226V${y}Z M214 234v-12h12`)+text(130,216,'55°')+text(161,258,'15 m')+text(249,148,'h'));
  }
  function contact() {
    return g9PaperFigure(235,'Tâm C cách đường thẳng AB một khoảng CA = 4 cm. Dấu vuông ở A cho biết CA vuông góc AB.',
      {A:[87,118],B:[87,49],C:[179,118]},{A:[69,126],B:[69,54],C:[190,136]},
      '<circle class="edge" cx="179" cy="118" r="92"/>'+path('M87 18V216 M87 106h12v12')
      +path('M87 118H179L87 49','#096f70')+text(133,143,'4 cm')+text(156,77,'5 cm'));
  }
  function angles() {
    const x=47*Math.sqrt(3),p={A:[160-x,172],B:[160+x,172],O:[160,125],C:[160,31]};
    return g9PaperFigure(238,'Góc ở C và góc ở O cùng chắn cung nhỏ AB, không chứa C.',p,
      {A:[63,182],B:[257,182],C:[160,20],O:[146,119]},
      '<circle class="edge" cx="160" cy="125" r="94"/>'+path(`M${p.A}L${p.C} ${p.B} M${p.A}L${p.O} ${p.B}`)
      +path(`M${p.B}A94 94 0 0 1 ${p.A}`,'#096f70')+text(160,88,'60°')+text(160,167,'?'));
  }
  function chord() {
    const p={A:[266,135],O:[158,135],I:[212,135],C:[93.2,48.6],B:[179.6,91.8]};
    return g9PaperFigure(260,'B là giao điểm thứ hai của AC với đường tròn nhỏ. OA là bán kính đường tròn lớn và là đường kính đường tròn nhỏ.',p,
      {A:[283,141],O:[143,153],I:[212,155],C:[83,35],B:[178,76]},
      '<circle class="edge" cx="158" cy="135" r="108"/><circle class="guide" cx="212" cy="135" r="54"/>'
      +path(`M${p.O}L${p.A} ${p.C} ${p.O}Z`)+path(`M${p.O}L${p.B} M188.6 96.3l-4.5 9 -9 -4.5`,'#096f70'));
  }
  const q=(label,lesson,topic,hint,answer,points)=>({label,lesson,topic,hint,answer,points});
  // Index by the question number on the two-page master. A different letter
  // can refer to the same mathematical expression in another edition.
  const bank=[null,
    [6,'Dạng bất phương trình bậc nhất',
      'Kiểm tra hệ số của x có khác 0 không. Phân biệt dạng đã có vế phải bằng 0 với dạng còn phải chuyển vế.',
      'Theo bảng chấm, chọn 2x + 5 > 0 vì đã ở dạng ax + b > 0 với a ≠ 0. <strong>Lưu ý:</strong> lựa chọn 3x + 2 &lt; −1 cũng là bất phương trình bậc nhất sau khi chuyển vế thành 3x + 3 &lt; 0. Nếu không đòi hỏi dạng viết sẵn, câu này không có lựa chọn duy nhất.'],
    [5,'Nhân hai vế với số âm',
      'Nhân riêng từng vế với −3. So sánh dấu của tích ở vế trái và chiều mới của bất đẳng thức.',
      'Từ −2m > 3, nhân với −3 phải đảo chiều. Vế trái thành 6m, vế phải thành −9. Kết quả 6m &lt; −9.'],
    [11,'Tỉ số tang của góc ACB',
      'Đỉnh góc được xét là C. Tìm hai cạnh góc vuông, không dùng cạnh huyền.',
      'Tam giác vuông tại A có cạnh đối của góc C là AB và cạnh kề là AC. Vậy tan ACB = AB/AC.'],
    [12,'Chiều cao tháp từ độ dài bóng',
      'Bóng 15 m là cạnh kề của góc 55°. Tính cạnh đối rồi làm tròn đúng một chữ số sau dấu phẩy.',
      r`Đặt máy ở chế độ độ. Vì tan 55° = h/15 nên \(h=15\tan55^\circ\approx21{,}4222\) m. Đề này yêu cầu phần mười, nên chọn <strong>21,4 m</strong>. Với cùng số liệu, <a href="#/g/9/lesson/g9-hk1-2025-2026-nguyen-van-troi">Nguyễn Văn Trỗi · 2.5</a> lại yêu cầu phần trăm.`,tower()],
    [7,'Các căn bậc hai của 9',
      'Xét cả số âm lẫn số dương có bình phương bằng 9.',
      '3² = 9 và (−3)² = 9. Hai căn là 3 và −3. Chỉ khi hỏi căn bậc hai số học mới lấy riêng 3.'],
    [7,'Nhận diện căn thức bậc hai',
      'Nhìn phép toán ngoài cùng: khai căn bậc hai, khai căn bậc ba hay bình phương cả ngoặc?',
      r`\(\sqrt{2x+1}\) có dạng √A. Biểu thức \((\sqrt x+1)^2\) có chứa căn nhưng phép toán ngoài cùng là bình phương; hai phương án còn lại mang chỉ số căn 3.`],
    [10,'Căn bậc ba của số âm',
      'Tìm một số có lập phương bằng −27. Dấu âm có mất đi khi lập phương không?',
      'Vì (−3)³ = −27, căn bậc ba thực duy nhất là −3. Không thêm 3 vì 3³ dương.'],
    [7,'Căn bậc hai số học của 16',
      'Từ “số học” giúp chọn một trong hai số đối nhau có bình phương bằng 16.',
      'Cả 4 lẫn −4 đều bình phương thành 16, nhưng chỉ 4 không âm nên √16 = 4.'],
    [7,'Điều kiện của căn bậc hai',
      'Bình phương của một số thực có thể âm không? Kiểm tra thêm trường hợp bằng 0.',
      'Cần A có nghĩa và A ≥ 0. Khi A = 0 thì √A = 0 vẫn xác định.'],
    [10,'Nhận diện căn thức bậc ba',
      'Phân biệt chỉ số 3 nhỏ bên trái dấu căn với số mũ 3 trong hoặc ngoài căn.',
      r`\(\sqrt[3]{x+1}\) có phép toán ngoài cùng là khai căn bậc ba. Không nhầm với lập phương một biểu thức có căn bậc hai.`],
    [10,'Miền xác định của căn bậc ba',
      'Thử A = −8, A = 0 và A = 8. Dấu căn bậc ba có đặt thêm điều kiện về dấu không?',
      'Bảng chấm chọn điều kiện xác định của A. Căn bậc ba nhận mọi giá trị thực của A nên không thêm điều kiện về dấu. <strong>Về cách viết:</strong> điều kiện của A³ cũng tương đương nếu giữ nguyên miền của A; phương án nhắc lại chính ∛A không giúp tìm điều kiện.'],
    [7,'Định nghĩa căn bậc hai',
      'Chuyển câu “x là căn bậc hai của a” thành một phương trình.',
      'Với a ≥ 0, một số thực x là căn bậc hai của a khi x² = a. Kí hiệu √a chỉ riêng căn không âm.'],
  ];
  const statements={
    three:[17,'Phân loại hai đường tròn','Đếm theo số điểm chung, chưa tách trường hợp tiếp xúc trong và ngoài.','Đúng','Hai đường tròn phân biệt có ba vị trí theo số điểm chung: cắt nhau (2), tiếp xúc (1), không giao nhau (0).'],
    four:[17,'Phân loại hai đường tròn','Chia nhóm theo số điểm chung: 0, 1 hoặc 2.','Sai','Có ba nhóm chính, không phải bốn. Tiếp xúc trong và ngoài đều thuộc nhóm có đúng một điểm chung.'],
    axes:[13,'Tâm và trục đối xứng','Thử gấp đường tròn theo hai đường kính khác nhau.','Sai','Đề đã đảo số lượng. Đường tròn có một tâm đối xứng và vô số trục đối xứng đi qua tâm.'],
    center:[13,'Tâm và trục đối xứng','Tìm ảnh của một điểm qua tâm O rồi qua một đường kính.','Đúng','Tâm O là tâm đối xứng duy nhất. Mỗi đường thẳng qua O đều là trục đối xứng nên có vô số trục.'],
    one:[16,'Đường thẳng và đường tròn có một điểm chung','Phân biệt tiếp tuyến và cát tuyến bằng số giao điểm.','Sai','Đúng một điểm chung là tiếp xúc. Khi nói đường thẳng và đường tròn cắt nhau, phải có hai điểm chung.'],
    two:[16,'Hai điểm chung của đường thẳng và đường tròn','So sánh cách gọi khi có một và hai giao điểm.','Đúng','Có hai điểm chung phân biệt thì đường thẳng cắt đường tròn. Một điểm chung mới là tiếp xúc.'],
    touch:[16,'Dấu hiệu tiếp xúc','Đếm số điểm chung của tiếp tuyến với đường tròn.','Đúng','Đường thẳng tiếp xúc đường tròn khi có đúng một điểm chung. Điểm đó là tiếp điểm.'],
    none:[16,'Điều kiện không giao nhau','Không giao nhau nghĩa là có bao nhiêu điểm chung?','Sai','Không giao nhau nghĩa là không có điểm chung. Nếu có một điểm chung thì đường thẳng tiếp xúc đường tròn.'],
    arc:[14,'Số đo cung nhỏ','Xác định góc ở tâm chắn chính cung được xét.','Đúng','Số đo cung nhỏ bằng số đo góc ở tâm chắn cung ấy. Ví dụ góc ở tâm 70° cho cung nhỏ 70°.'],
    missing:[14,'Cung và góc ở tâm trong câu in','Đọc kĩ xem đề có nói góc ở tâm phải chắn chính cung này không.','Sai','Bảng chấm đề II ghi S. Câu in thiếu quan hệ “chắn cung đó”. Không thể ghép tùy ý một cung 70° với một góc ở tâm 40°. Nếu hiểu ngầm góc ở tâm chắn chính cung nhỏ đang xét thì mệnh đề đúng.'],
    half:[27,'Cung và góc nội tiếp','Nhớ hệ số trong định lí góc nội tiếp.','Sai','Góc nội tiếp bằng nửa số đo cung bị chắn, không bằng cả cung. Ví dụ cung 80° cho góc nội tiếp 40°.'],
  };
  const words={
    center:[14,'Góc có đỉnh trùng tâm','Xét vị trí đỉnh góc so với tâm đường tròn.','Góc ở tâm','Đỉnh góc trùng với tâm O. Hai cạnh của góc đi qua hai điểm trên đường tròn.'],
    rim:[27,'Góc có hai cạnh chứa dây','Tìm tên góc có đỉnh nằm trên đường tròn, không ở tâm.','Góc nội tiếp','Đỉnh thuộc đường tròn và hai cạnh chứa hai dây của đường tròn ấy.'],
    base:[16,'Tiếp tuyến tại chân đường cao','Điểm H thuộc đường tròn tâm A bán kính AH. Đường nào đi qua H và vuông góc với AH?','BC','Vì AH là đường cao nên AH vuông góc BC tại H. BC vuông góc bán kính qua H, do đó tiếp xúc với đường tròn tại H.'],
    tangent:[16,'Vị trí của AB với đường tròn tâm C','So sánh khoảng cách từ C đến AB với bán kính 4 cm.','Tiếp xúc nhau','CA vuông góc AB và CA = 4 cm, đúng bằng bán kính. Vậy AB tiếp xúc đường tròn tại A.',contact()],
  };
  const written=[
    ['15',1.5,[
      q('15a',10,'Thay x = 0 vào căn bậc ba','Vạch căn phủ cả phân số. Thay x trước, rồi tìm số có lập phương bằng phân số nhận được.',
        r`<p>Khi x = 0, biểu thức dưới dấu căn bằng (0³ − 1)/8 = −1/8. Vì \((-1/2)^3=-1/8\), giá trị cần tìm là <strong>−1/2</strong>.</p>`,.5),
      q('15b',7,'Điều kiện của căn chứa x','Cho x − 6 không âm. Có phải loại điểm làm nó bằng 0 không?',
        r`<p>\(\sqrt{x-6}\) có nghĩa khi x − 6 ≥ 0, tương đương <strong>x ≥ 6</strong>. Tại x = 6, căn bằng 0 nên nhận.</p>`,.5),
      q('15c',7,'So sánh không cần làm tròn','Hai số đều không âm. Hãy bình phương chúng rồi so sánh.',
        r`<p>0,7² = 0,49 còn \((\sqrt{0{,}48})^2=0{,}48\). Bình phương giữ thứ tự trên các số không âm, nên <strong>\(0{,}7&gt;\sqrt{0{,}48}\)</strong>.</p>`,.5),
    ]],
    ['16',.5,[
      q('16',9,'Khai căn một bình phương có hiệu âm','So sánh 1 với √3. Cẩn thận dấu trừ đứng ngay trước căn cuối.',
        r`<p>\(\sqrt{27}=3\sqrt3\), \(\sqrt{12}=2\sqrt3\). Căn cuối là \(|1-\sqrt3|=\sqrt3-1\) vì √3 lớn hơn 1.</p>
          <p>Trừ cả ngoặc: \(A=3\sqrt3-2\sqrt3-(\sqrt3-1)\). Các căn triệt tiêu, còn <strong>A = 1</strong>.</p>`),
    ]],
    ['17',.5,[
      q('17',4,'Phương trình có ẩn ở mẫu','Ghi điều kiện của mẫu x − 2 rồi nhân hai vế với 5(x − 2).',
        r`<p>Cần x ≠ 2. Khử mẫu được 5(x + 2) = x − 2, nên 5x + 10 = x − 2, tức 4x = −12. Vậy <strong>x = −3</strong>.</p>
          <p>Thử lại: (−3 + 2)/(−3 − 2) = (−1)/(−5) = 1/5, đúng.</p>`),
    ]],
    ['18',.5,[
      q('18',27,'Từ góc ở C đến góc ở O','C và O ở hai vị trí khác nhau. Hai góc cùng chắn cung AB nào?',
        r`${angles()}<p>Góc ACB là góc nội tiếp 60°, chắn cung nhỏ AB. Góc AOB là góc ở tâm chắn cùng cung nên bằng hai lần góc ACB, tức <strong>120°</strong>.</p>`),
    ]],
    ['19',1,[
      q('19',14,'Hai đường tròn và trung điểm của dây',
        'Đường tròn nhỏ cho một góc vuông chắn đường kính OA. Ở đường tròn lớn, xét tam giác cân OAC.',
        r`${chord()}<ol>
          <li>Vì B nằm trên đường tròn tâm I có đường kính OA, góc OBA vuông. A, B, C thẳng hàng nên OB vuông góc AC.</li>
          <li>Ở đường tròn tâm O, hai bán kính OA và OC bằng nhau. Tam giác OAC cân ở O nên đường cao OB cũng là trung tuyến.</li>
          <li>Vậy B là trung điểm AC, do đó <strong>AB = 4 cm</strong>. Kiểm tra: AB + BC = 4 + 4 = 8 cm.</li></ol>`),
    ]],
    ['20',1,[
      q('20',2,'Tìm m khi biết tỉ số của nghiệm','Đặt x = 4t, y = 3t với t khác 0. Chọn hệ số nhân để làm cho hai vế phải bằng nhau.',
        r`<p>Vì x/y = 4/3 nên y khác 0. Đặt x = 4t và y = 3t với t ≠ 0. Thế vào hệ:</p>
          \[\begin{cases}(4m+3)t=3,\\(4-3m)t=4.\end{cases}\]
          <p>Nhân dòng đầu với 4 và dòng sau với 3. Hai vế phải bằng 12. Trừ hai dòng mới cho \((16m+12-12+9m)t=0\), tức 25mt = 0. Do t khác 0 nên <strong>m = 0</strong>.</p>
          <p>Thử vào hệ gốc: y = 3, x = 4, đúng tỉ số cần tìm. Khác với cách rút x, y theo m trong PDF, cách này không phải chia cho biểu thức chứa m.</p>
          <div class="study-lab"><label>Thử m từ −2 đến 2, bước 0,25<input type="range" min="-2" max="2" step="0.25" value="0.75" data-thang-loi></label>
            <output aria-live="polite">${g9ThangLoiRatio(.75).readout}</output></div>
          <p>Mô hình dùng \(x=(3m+4)/(m^2+1)\), \(y=(3-4m)/(m^2+1)\), nhận được bằng cách thế x = 4 + my vào dòng đầu. Với m = 3/4, hệ vẫn có nghiệm nhưng y = 0 nên không được lập tỉ số.</p>`),
    ]],
  ];
  const drills=[
    ['Cột cờ có bóng dài 15 m, góc nâng giảm còn 45°. Chiều cao là bao nhiêu?', '15 × tan 45° = 15 m.'],
    ['Trong câu 19, nếu AC dài 12 cm thì AB dài bao nhiêu?', 'OB vẫn vuông góc AC tại B, nên AB bằng nửa dây AC, tức 6 cm.'],
    ['Trong câu 20, nếu m = 1 thì x/y bằng bao nhiêu?', 'Hệ thành x + y = 3 và x − y = 4. Cộng hai dòng cho x = 3,5; y = −0,5. Vậy x/y = −7.'],
  ];
  const formats=[
    // Each entry pairs the master item number with the letter on this sheet.
    ['I',  6,'1B 2A 3A 4B 5D 6B 7A 8B 9A 10C 11C 12A','three axes one arc','center rim base tangent'],
    ['II', 8,'3C 7A 8A 1A 9C 4C 6A 5C 11C 2A 12D 10C','two axes three missing','rim center base tangent'],
    ['III',10,'6A 11C 7B 1C 3C 10B 4D 9D 12A 8D 2B 5D','four center touch half','base tangent center rim'],
    ['VI',12,'10A 8B 5C 12C 3C 6C 9D 1D 2B 11C 4B 7D','three axes none arc','base center rim tangent'],
  ];
  function answer(label,[lesson,topic,hint,reason,drawing=''],key) {
    return q(label,lesson,topic,hint,`${drawing}<p><strong>${key}.</strong> ${reason}</p>`,.25);
  }
  function table(n,order,items) {
    return order.split(' ').map((name,i)=>{
      const [lesson,topic,hint,key,reason,drawing]=items[name];
      return answer(`${n}${'abcd'[i]}`,[lesson,topic,hint,reason,drawing],key);
    });
  }
  return formats.map(([code,page,order,checks,blanks])=>{
    const choices=order.split(' ').map((item,i)=>answer(String(i+1),bank[Number(item.slice(0,-1))],item.at(-1)));
    const objective=[...choices,...table(13,checks,statements),...table(14,blanks,words)];
    const groups=[['I',5,objective,'I · Trắc nghiệm · 45 phút'],...written];
    const printed=code==='VI'?'Bìa trắc nghiệm in “Đề VI”, nhưng bảng đáp án ghi “IV”. Đối chiếu theo nội dung từng câu; không có trang đề IV riêng.':
      `Đối chiếu trắc nghiệm theo dòng ${code} của bảng đáp án.`;
    return {slug:'thang-loi',year:'2024-2025',school:'TH & THCS Thắng Lợi',place:'Kon Tum',
      code,edition:`Đề ${code}`,pages:[page,page+1,14],key:15,
      note:`Trắc nghiệm: trang ${page}–${page+1} của PDF. Tự luận chung: trang 14. Mỗi phần 45 phút. ${printed}${code==='I'?' Bản gộp ở trang 4–5 có cùng nội dung.':''}`,
      keyNote:`${printed} Hướng dẫn chấm tự luận ở trang 15–16.`,
      ...(code==='I'?{masterPage:4}:{}),guide:{groups,drills,questionWord:'Câu'}};
  });
})();
