// Nationwide #29. In I.3 both B and D follow from the printed hypothesis.
function g9Basketball(hits) {
  const misses=15-hits, score=2*hits-misses;
  return `${hits} quả vào, ${misses} quả trượt: 2 × ${hits} − ${misses} = ${score} điểm. ${score>=15?'Đạt mức tuyển.':'Chưa đủ điểm.'}`;
}
document.addEventListener('input',event=>{
  const input=event.target;
  if (!input.matches?.('input[data-basketball]')) return;
  input.closest('.study-lab').querySelector('output').textContent=g9Basketball(input.valueAsNumber);
});

const G9_THONG_NHAT = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const path=(d,c='#334d5b',fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="1.7" fill="${fill}"/>`;
  function diagram(h,caption,drawing) {
    return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${h}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  function circle(tangents) {
    const v=42*Math.sqrt(3);
    const p={A:[28,118],O:[112,118],B:[196,118],C:[154,118-v],D:[154,118+v],H:[154,118],E:[280,118]};
    const line=names=>'M'+[...names].map(name=>p[name].join(' ')).join('L');
    const labels={A:[16,133],O:[108,137],B:[207,132],C:[158,31],D:[158,211],H:[144,137]};
    let drawing=`<circle cx="112" cy="118" r="84" stroke="#73898e" stroke-width="1.6" fill="none"/>`
      +path(line('AB')+' '+line('CD')+' M154 108h10v10 M133 113v10 M175 113v10');
    if (tangents) {
      labels.E=[294,123];
      drawing+=path(line('BE')+' '+line('OCE'),'#096f70')+path(line('ODE'),'#9b451c');
    } else drawing+=path(line('ACBOC'),'#096f70');
    const caption=tangents?'H là trung điểm OB. Đường thẳng OE vuông góc dây CD. So sánh hai tam giác OCE và ODE.':'C nằm trên đường tròn đường kính AB. Nối OC để nhận ra hai tam giác cân ở O.';
    for (const [name,[u,v]] of Object.entries(labels)) {
      const [x,y]=p[name];
      drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/>${text(u,v,name)}`;
    }
    return diagram(229,caption,drawing);
  }
  function ring() {
    const end=radius=>[150+radius/2,125+radius*Math.sqrt(3)/2];
    return diagram(252,'Một bồn chiếm góc 60° của vành khuyên, nằm ngoài hình tròn bán kính 3 m và trong hình tròn bán kính 8 m.',
      `<circle cx="150" cy="125" r="104" stroke="#73898e" stroke-width="1.6" fill="none"/>
       <circle cx="150" cy="125" r="39" stroke="#73898e" stroke-width="1.6" fill="none"/>`
      +path(`M189 125H254A104 104 0 0 1 ${end(104)}L${end(39)}A39 39 0 0 0 189 125Z`,'#096f70','#c7ebe6')
      +path(`M46 125H189 M150 125L${end(39)} M150 125V86`)
      +text(97,116,'8 m')+text(174,100,'3 m')+text(176,143,'60°')+text(141,145,'O'));
  }
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const choice=(n,lesson,topic,hint,key,reason)=>q(`I.${n}`,lesson,topic,hint,`<p><strong>${key}.</strong> ${reason}</p>`);
  const groups=[
    ['I',3,[
      choice(1,2,'Kiểm tra cặp nghiệm của hệ',
        'Cộng hai phương trình để triệt tiêu hai hạng tử chứa y. Thế x trở lại một dòng.',
        'A','Hai phương trình cộng lại cho 3x = 6 nên x = 2. Thay vào x + 3y = 11 được y = 3. Thử dòng đầu: 4 − 9 = −5.'),
      choice(2,1,'Phương trình bậc nhất hai ẩn',
        'Khoanh chữ “không phải”. Kiểm tra hai hệ số có cùng bằng 0 không.',
        'B','Phương trình 0x − 0y = 5 có cả hai hệ số bằng 0 nên không phải phương trình bậc nhất hai ẩn. Chỉ một hệ số bằng 0 vẫn được.'),
      choice(3,5,'So sánh khi nhân với số âm hoặc số dương',
        'Kiểm tra từng phương án riêng. Một bất đẳng thức nghiêm ngặt có kéo theo bất đẳng thức không nghiêm ngặt cùng chiều không?',
        'B và D',r`Từ \(a\lt b\), nhân với −3 phải đổi chiều; cộng 5 được \(-3a+5&gt;-3b+5\). Vậy B đúng. Nhân với 2 dương được \(2a\lt2b\), do đó \(2a\le2b\) cũng đúng. A và C đều đảo chiều sai. <strong>Đề in có hai phương án đúng</strong> dù lời dẫn yêu cầu chọn một chữ cái.`),
      choice(4,10,'Căn bậc ba của số âm',
        'Tìm một số mà lập phương của nó bằng −125.',
        'C',r`\((-5)^3=-125\) nên căn bậc ba là −5. Không nhận thêm 5 vì 5³ dương.`),
      choice(5,7,'Hai căn bậc hai của 9',
        'Đề hỏi các căn bậc hai, không chỉ hỏi giá trị của kí hiệu √9.',
        'A','3² = 9 và (−3)² = 9. Hai căn là 3 và −3. Còn căn bậc hai số học chỉ là 3.'),
      choice(6,10,'Làm tròn căn bậc ba',
        'Xác định dấu trước, sau đó xem chữ số thứ ba sau dấu phẩy của độ lớn.',
        'D',r`\(\sqrt[3]{-2{,}7}\approx-1{,}39247665\). Chữ số hàng phần nghìn là 2, nên kết quả đến hàng phần trăm là −1,39.`),
      choice(7,5,'Chia hai vế cho số âm',
        'Cộng 2 vào hai vế rồi kiểm tra dấu của số dùng để chia.',
        'B',r`Ta được \(-5x\lt-5y\). Chia cho −5 phải đổi chiều thành \(x&gt;y\).`),
      choice(8,2,'Giải hệ rồi tính biểu thức',
        'Nhân phương trình đầu với 2. Trừ hai dòng để tìm y trước khi thay vào biểu thức A.',
        'C',r`Ta có \(2x-10y=12\) và \(2x+7y=-5\). Trừ hai dòng được \(-17y=17\), nên y = −1 và x = 1. Vậy \(2x-11y=2+11=13\).`),
      choice(9,11,'Tính tang đến hàng phần mười',
        'AC là cạnh huyền. Tìm AB bằng Pythagore rồi viết tỉ số đối trên kề theo góc A.',
        'A',r`\(AB=\sqrt{9^2-6^2}=\sqrt{45}\). Vậy \(\tan A=6/\sqrt{45}\approx0{,}8944\). Đề yêu cầu một chữ số sau dấu phẩy nên chọn 0,9, không phải 0,89.`),
      choice(10,16,'Khoảng cách từ tâm đến đường thẳng',
        'Đường cao AH cho biết khoảng cách nào? So sánh với bán kính.',
        'C','Tâm là A, khoảng cách đến BC là 4 cm, lớn hơn bán kính 3 cm. Đường BC không có điểm chung với đường tròn.'),
      choice(11,14,'Số đo cung lớn',
        'Góc ở tâm 100° cho cung nhỏ. Hai cung cùng hai đầu mút ghép lại thành bao nhiêu độ?',
        'D','Cung lớn AB có số đo 360° − 100° = 260°. Kết quả phải lớn hơn 180°.'),
      choice(12,27,'Hai góc nội tiếp trong Hình 1',
        'Xét hai đầu mút của cung bị chắn bởi góc ACB và góc ADB. Cả hai đỉnh nằm cùng phía đối với dây nào?',
        'B','C và D nằm cùng phía đối với AB. Hai góc nội tiếp ACB và ADB cùng chắn cung AB không chứa C và D, nên cùng bằng 53°. Không nhân đôi vì cả hai đều là góc nội tiếp.'),
    ],'Phần I · Trắc nghiệm'],
    ['1',1,[
      q('II.1a',1,'Thử hai cặp số',
        'Một cặp số phải thỏa đồng thời hai phương trình. Có thể loại ngay khi không thỏa một dòng.',
        r`<p>Với (2; 1), vế trái dòng đầu bằng −2 + 1 = −1, khác 1. Loại.</p>
          <p>Với (−3; −2), dòng đầu cho 3 − 2 = 1; dòng sau cho 2 × (−3) − 3 × (−2) = 0. Vậy <strong>(−3; −2)</strong> là nghiệm.</p>`),
      q('II.1b',1,'Nhận dạng hệ hai phương trình bậc nhất',
        'Viết 2y = 4 thành 0x + 2y = 4. Kiểm tra số ẩn và hệ số của từng dòng.',
        r`<p><strong>Hệ thứ nhất và hệ thứ ba</strong> thỏa mãn. Ở hệ ba, phương trình 2y = 4 vẫn là phương trình bậc nhất hai ẩn với hệ số x bằng 0.</p>
          <p>Hệ thứ hai bị loại vì dòng đầu có cả hai hệ số bằng 0. Hệ thứ tư chứa thêm z, không phải hệ chỉ có hai ẩn x, y.</p>`),
    ]],
    ['2',2,[
      q('II.2a',7,'Điều kiện của căn',
        'Cho biểu thức dưới dấu căn không âm. Có cần loại điểm làm nó bằng 0 không?',
        r`<p>\(3x+9\ge0\) tương đương \(3x\ge-9\). Chia 3 dương nên <strong>\(x\ge-3\)</strong>. Ở biên, căn bằng 0 và vẫn có nghĩa.</p>`),
      q('II.2b',8,'Cộng các căn cùng loại',
        'Viết 48, 75 và 147 thành 3 nhân một số chính phương.',
        r`<p>Ta có \(\sqrt{48}=4\sqrt3\), \(\sqrt{75}=5\sqrt3\), \(\sqrt{147}=7\sqrt3\). Hệ số của √3 là \(4/2+2\cdot5-7=5\), nên kết quả là <strong>\(5\sqrt3\)</strong>.</p>`),
      q('II.2c',10,'Lũy thừa bậc ba và căn bậc ba',
        'Dấu trừ bên ngoài ngoặc còn nguyên sau khi khử căn với lũy thừa. Số dưới căn thứ hai đã mang dấu gì?',
        r`<p>Vì 8³ = 512, phần đầu là 2 × 8. Với mọi số thực a, \((\sqrt[3]a)^3=a\), nên:</p>
          \[M=16-(-5)+7=\boxed{28}.\]`),
      q('II.2d',9,'Quy đồng ba phân thức chứa căn',
        'Đặt t = √x. Mẫu cuối là hiệu hai bình phương. Phải trừ cả hai hạng tử của tử cuối.',
        r`<p>Với t = √x, có t ≥ 0 và t ≠ 3. Mẫu chung là \((t-3)(t+3)\). Tử sau khi quy đồng:</p>
          \[\begin{aligned}&2(t-3)+3(t+3)\\&\quad-(2t+12)\\&=3t-9=3(t-3).\end{aligned}\]
          <p>Khử t − 3, được <strong>\(B=\frac3{\sqrt x+3}\)</strong>, vẫn cần x ≥ 0 và x ≠ 9. Thử x = 0: biểu thức gốc cho 2/3 − 1 + 4/3 = 1, dạng mới cũng bằng 1.</p>`),
    ]],
    ['3',1,[
      q('II.3',6,'Ngưỡng điểm tuyển bóng rổ',
        'Gọi số lần trúng là x. Số lần trượt là bao nhiêu? Mỗi lần trượt còn bị trừ điểm chứ không chỉ mất cơ hội ghi điểm.',
        r`<p>Với x nguyên từ 0 đến 15, có 15 − x quả trượt. Muốn đạt ít nhất 15 điểm cần:</p>
          \[\begin{aligned}2x-(15-x)&\ge15,\\3x-15&\ge15,\\x&\ge10.\end{aligned}\]
          <p>Vậy cần ít nhất <strong>10 quả vào rổ</strong>. Với 9 quả trúng, điểm là 18 − 6 = 12. Với 10 quả trúng, điểm là 20 − 5 = 15, vừa đạt.</p>
          <div class="study-lab"><label>Thử số quả vào rổ<input type="range" min="0" max="15" value="9" data-basketball></label>
            <output aria-live="polite">${g9Basketball(9)}</output></div>
          <p>Đổi một quả trượt thành một quả trúng làm tổng điểm tăng 3: vừa tránh bị trừ 1, vừa được cộng 2.</p>`),
    ]],
    ['4',2,[
      q('II.4a',13,'Tam giác có cạnh là đường kính',
        'Nối OC. Hai tam giác nào có hai cạnh cùng là bán kính?',
        r`${circle(false)}<p>Vì OA = OC, tam giác AOC cân nên góc OAC bằng góc ACO. Tương tự, OC = OB cho góc CBO bằng góc OCB.</p>
          <p>Vì O nằm trên AB, hai góc ở A và B của tam giác ACB cộng lại bằng chính góc ACB. Tổng ba góc là 180° nên <strong>góc ACB bằng 90°</strong>. Có thể nhận ra ngay bằng tính chất góc nội tiếp chắn nửa đường tròn.</p>`),
      q('II.4b',16,'Chứng minh tiếp tuyến thứ hai',
        'Muốn ED là tiếp tuyến, cần chứng minh góc ODE vuông. Hãy giải thích vì sao E cách đều C và D trước khi so sánh hai tam giác.',
        r`${circle(true)}<ol>
          <li>Gọi H là trung điểm OB. Theo cách dựng, CD vuông góc OB tại H. Đường OB qua tâm O và vuông góc dây CD nên H cũng là trung điểm CD.</li>
          <li>E thuộc đường OB, tức đường trung trực của CD, nên EC = ED. Hai tam giác OCE và ODE có OE chung, OC = OD và EC = ED nên bằng nhau theo cạnh – cạnh – cạnh.</li>
          <li>Góc OCE vuông do EC là tiếp tuyến. Góc ODE tương ứng cũng vuông. Vì D thuộc đường tròn, <strong>ED là tiếp tuyến tại D</strong>.</li></ol>
          <p>Không được dùng ngay tính chất hai tiếp tuyến để khẳng định EC = ED, vì chính ED là tiếp tuyến hay không còn phải chứng minh.</p>`),
    ]],
    ['5',1,[
      q('II.5',15,'Diện tích một bồn hoa hình quạt vành khuyên',
        'Hình 2b tô một phần của vành khuyên. Trừ hai diện tích hình tròn rồi chọn đúng phần ứng với góc 60°.',
        r`${ring()}<p>Diện tích toàn bộ vành khuyên bằng \(\pi(8^2-3^2)=55\pi\) m². Bồn hoa chỉ chiếm \(60/360=1/6\) vành khuyên.</p>
          \[S=\frac{55\pi}6\approx28{,}79793\ \text{m}^2.\]
          <p>Đến hàng phần mười, được <strong>28,8 m²</strong>. Không dùng (8 − 3)²: hiệu hai diện tích cần hiệu hai bình phương bán kính.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu a nhỏ hơn b thì −2a + 3 và −2b + 3 có quan hệ gì?', 'Nhân với −2 đổi chiều, cộng 3 giữ chiều, nên −2a + 3 lớn hơn −2b + 3.'],
    ['Vẫn 15 lần ném và cách tính điểm đó, muốn đạt ít nhất 19 điểm thì cần bao nhiêu quả trúng?', '3x − 15 ≥ 19 nên 3x ≥ 34. Cần 12 quả: 11 quả cho 18 điểm, 12 quả cho 21 điểm.'],
    ['Nếu bồn chiếm 90° với hai bán kính không đổi, diện tích đến phần mười là bao nhiêu?', r`Một phần tư vành khuyên là \(55\pi/4\), khoảng 43,2 m².`],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
