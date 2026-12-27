// Nationwide #36. Start the comparison at the end of the shared first 15 km.
function g9Motorbikes(minutes) {
  const fast=Math.min(135,15+6*minutes/5),slow=15+4*minutes/5;
  const status=minutes===150?'Xe 2 vừa đến B.':minutes>=100?'Xe 1 đã đến B.':'Cả hai còn đang đi.';
  const readout=`Sau ${minutes} phút kể từ lúc tăng tốc: xe 1 ở km ${fast}, xe 2 ở km ${slow}. ${status}`;
  function row(y,name,km,color) {
    return `<text x="160" y="${y-21}">${name}: km ${km}</text>
      <path d="M25 ${y}H295" stroke="#ccd8da" stroke-width="5"/>
      <path d="M25 ${y}H55" stroke="#61737b" stroke-width="6"/>
      <path d="M55 ${y}H${25+2*km}" stroke="${color}" stroke-width="6"/>
      <circle cx="${25+2*km}" cy="${y}" r="7" fill="${color}"/>`;
  }
  const svg=`<svg viewBox="0 0 320 201" role="img" aria-label="${readout}" text-anchor="middle">
    ${row(54,'Xe 1',fast,'#096f70')}${row(125,'Xe 2',slow,'#a63f1c')}
    <path d="M55 36V155" stroke="#334d5b" stroke-dasharray="4 4"/>
    <text x="25" y="155">A</text><text x="295" y="155">B</text>
    <text x="55" y="184">15 km</text><text x="271" y="184">135 km</text></svg>`;
  return {svg,readout};
}

function g9GymBill(x) {
  const before=280+20*x,tax=before/10,total=before+tax;
  const balance=total<660?`Còn ${660-total} nghìn.`:total===660?'Vừa đủ ngân sách.':`Vượt ${total-660} nghìn.`;
  return `${x} buổi zumba: ${before} nghìn trước thuế + ${tax} nghìn VAT = ${total} nghìn đồng. ${balance}`;
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-sg]')) return;
  const lab=slider.closest('.study-lab');
  if(slider.dataset.g9Sg==='bill') {
    lab.querySelector('output').textContent=g9GymBill(slider.valueAsNumber);
  } else {
    const {svg,readout}=g9Motorbikes(slider.valueAsNumber);
    lab.querySelector('.exam-diagram').innerHTML=svg;
    lab.querySelector('output').textContent=readout;
  }
});

const G9_THUC_HANH_SAI_GON = (()=>{
  const r=String.raw;
  const path=(d,c='#334d5b',w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function cut(full) {
    const d=72/Math.sqrt(2);
    const p={A:[40,32],B:[280,32],C:[280,272],D:[40,272],O:[160,152],M:[160-d,152+d],N:[160+d,152+d]};
    const labels={A:[26,25],B:[294,25],C:[294,288],D:[26,288],O:[160,138],M:[93,202],N:[228,202]};
    const caption=full?'Phần cần cắt gồm hình quạt lớn màu xanh và tam giác ODC màu vàng. Hai phần chỉ chung hai đoạn biên OM, ON.':
      'M nằm trên OD, N nằm trên OC. Góc MON bằng 90°. Phần tô là hình quạt lớn, không phải quạt 90° phía dưới.';
    return g9PaperFigure(302,caption,p,labels,
      '<path class="guide" d="M40 32H280V272H40Z M40 32L280 272 M40 272L280 32"/>'
      +(full?path('M160 152L40 272H280Z','#9b451c',2,'#ffe4a6'):'<circle class="edge" cx="160" cy="152" r="72"/>')
      +path(`M160 152L${p.M}A72 72 0 1 1 ${p.N}Z`,'#096f70',2,'#c7ebe6')
      +path('M150 162l10 10 10 -10')+text(160,112,'270°')+text(160,295,'20 cm'));
  }
  function geometry(step) {
    const {O,M:A,A:B,B:C,H,C:D,P:E,E:K,I}=g9TwiceRadiusTangents();
    const ratio=(O[0]-A[0])*(E[0]-A[0])/((E[0]-A[0])**2+(E[1]-A[1])**2);
    const J=A.map((x,i)=>x+ratio*(E[i]-x));
    const p={O,A,B,C,H,D,E,K,I,J};
    const line=names=>'M'+[...names].map(n=>p[n]).join('L');
    const labels={O:[100,107],A:[297,119],H:[169,106]};
    let drawing=path(line('OA')+' M156 123h10v-10');
    if(step==='altitudes') {
      Object.assign(labels,{K:[181,164],E:[150,255],J:[211,209]});
      drawing+=path(line('HE')+' '+line('AK'),'#096f70')+path(line('EA'))
        +path(line('OE')+' '+line('OJ'),'#9b451c',2.5);
    } else {
      drawing+='<circle class="edge" cx="114" cy="113" r="84"/>';
      if(step==='a') {
        Object.assign(labels,{B:[158,29],C:[158,206]});
        drawing+='<circle class="guide" cx="198" cy="113" r="84"/>'+path(line('OBACO'))+path(line('BC'),'#096f70');
      } else if(step==='b') {
        Object.assign(labels,{B:[158,29],C:[158,206],D:[55,197]});
        drawing+=path(line('BC')+' '+line('BD')+' '+line('AC')+' '+line('OC'))
          +path(line('ADC'),'#096f70')+path(line('DH'),'#9b451c');
      } else {
        Object.assign(labels,{D:[54,198],I:[119,153],E:[156,255],K:[177,141]});
        drawing+=path(line('ODE')+' '+line('HE'))+path(line('AD'),'#096f70')+path(line('OE'),'#9b451c');
      }
    }
    const captions={a:'Hai góc vuông tại B và C cùng chắn đường kính AO của đường tròn nét đứt.',
      b:'Nối DH. So sánh hai tam giác DOH và AOD. D, O, B thẳng hàng và DC song song OA.',
      perpendicular:'Gọi I là hình chiếu của D lên OE. Chứng minh A, I, D thẳng hàng để thấy OE vuông góc AD.',
      altitudes:'Bỏ bớt đường tròn để thấy tam giác AEK. Các đường cao qua A và E gặp nhau tại O. Đường cao qua K đi qua O và cắt AE tại J.'};
    return g9PaperFigure(step==='a'||step==='b'?228:274,captions[step],p,labels,drawing);
  }
  const travel=g9Motorbikes(100);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',2,[
      q('1a',6,'Bất phương trình có x ở cả hai vế','Trừ 3x ở hai vế rồi cộng 6. Xác định dấu của hệ số x còn lại.',
        r`<p>Từ 10x − 6 > 3x − 20 suy ra 7x − 6 > −20, tức 7x > −14. Chia cho 7 dương nên <strong>x > −2</strong>.</p>
          <p>Thử x = −2: cả hai vế là −26 nên phải loại điểm đó. Thử x = 0: −6 > −20 là đúng.</p>`),
      q('1b',2,'Chọn hệ số để khử y','Hệ số của y là 3 và −2. Nhân hai dòng với những số nào để được 6 và −6?',
        r`<p>Nhân toàn bộ dòng thứ nhất với 2 và dòng thứ hai với 3:</p>
          \[\begin{cases}8x+6y=50,\\15x-6y=42.\end{cases}\]
          <p>Cộng hai dòng: 23x = 92 nên x = 4. Thế vào phương trình thứ nhất được 16 + 3y = 25 nên y = 3. Kiểm tra <strong>(4; 3)</strong> ở dòng sau: 20 − 6 = 14.</p>`),
    ]],
    ['2',2.5,[
      q('2a',9,'Thu gọn bốn căn cùng loại','Đưa 25, 9, 4 và 16 ra khỏi các dấu căn dưới dạng căn bậc hai. Ghi riêng các hệ số kèm dấu.',
        r`<p>Ta có \(\sqrt{125}=5\sqrt5\), \(\sqrt{45}=3\sqrt5\), \(\sqrt{20}=2\sqrt5\), \(\sqrt{80}=4\sqrt5\).</p>
          <p>Hệ số chung của √5 sau khi cộng trừ là 5 − 4 × 3 + 3 × 2 − 4 = −5. Vậy kết quả bằng <strong>\(-5\sqrt5\)</strong>.</p>`),
      q('2b',9,'Trục căn và xác định dấu của hiệu','Nhân với liên hợp của 2 − √6. Trong căn của bình phương, so sánh √6 với 3 trước.',
        r`<p>Hạng đầu bằng \(3\sqrt{2/3}=\sqrt6\). Với phân thức, mẫu sau khi nhân liên hợp bằng 4 − 6 = −2:</p>
          \[\begin{aligned}\frac4{2-\sqrt6}&=\frac{4(2+\sqrt6)}{-2}\\&=-4-2\sqrt6.\end{aligned}\]
          <p>Vì 6 nhỏ hơn 9 nên \(\sqrt6-3\) âm. Căn cuối là \(|\sqrt6-3|=3-\sqrt6\). Đề trừ cả cụm này, nên hệ số của √6 là 1 − 2 + 1 = 0. Phần còn lại: −4 − 3 = <strong>−7</strong>.</p>`),
    ]],
    ['3',1,[
      q('3',4,'Hai xe đi cùng 15 km rồi đổi tốc độ','Hai xe mất cùng thời gian trên đoạn đầu, nên chênh lệch chỉ do 120 km cuối. Đổi 50 phút ra giờ trước khi lập phương trình.',
        r`<p>Gọi vận tốc ban đầu của mỗi xe là v km/h, v > 0. Từ km 15 đến B còn 135 − 15 = 120 km. Xe thứ hai đi mất 120/v giờ, xe thứ nhất chỉ mất \(120/(1{,}5v)=80/v\) giờ.</p>
          <p>Xe thứ nhất đến trước 50 phút, tức 5/6 giờ, nên</p>
          \[\begin{aligned}\frac{120}v-\frac{80}v&=\frac56,\\240&=5v.\end{aligned}\]
          <p><strong>Vận tốc ban đầu là 48 km/h</strong>. Sau đó xe thứ nhất đi 72 km/h. Kiểm tra: đoạn cuối mất 100 phút và 150 phút, chênh đúng 50 phút.</p>
          <div class="study-lab"><label>Số phút từ lúc qua km 15<input type="range" min="0" max="150" step="5" value="100" data-g9-sg="ride"></label>
            <div class="exam-diagram">${travel.svg}</div><output aria-live="polite">${travel.readout}</output></div>
          <p>Khi xe 1 tới B, xe 2 còn 40 km. Đi 40 km với vận tốc 48 km/h mất đúng 5/6 giờ. Không áp dụng tốc độ mới cho 15 km đầu.</p>`),
    ]],
    ['4',1,[
      q('4a',6,'Tách phí cố định và phí từng buổi','Tính theo nghìn đồng. Gom phí hội viên và 8 buổi yoga trước. Phí nào phải chịu thuế?',
        r`<p>Gọi x là số buổi zumba, x nguyên không âm. Phí cố định và yoga là 80 + 8 × 25 = 280 nghìn. Trước thuế, tổng tiền là 280 + 20x nghìn.</p>
          <p>Vì <em>tất cả</em> khoản phí đều chịu VAT 10%, ta nhân cả tổng với 1,1:</p>
          \[\begin{aligned}T&=1{,}1(280+20x)\\&=308+22x.\end{aligned}\]
          <p>Tính bằng đồng, <strong>T = 308.000 + 22.000x</strong>. Khi x = 0 vẫn phải trả tiền yoga và phí hội viên đã tính thuế.</p>`),
      q('4b',6,'Số buổi zumba tối đa','“Không vượt quá” có lấy trường hợp bằng 660 nghìn không? So sánh chi phí của hai số buổi liên tiếp.',
        r`<p>Trong đơn vị nghìn đồng, cần 308 + 22x ≤ 660. Trừ 308 rồi chia 22 dương, ta có x ≤ 352/22 = 16.</p>
          <p>Vậy tối đa <strong>16 buổi zumba</strong>. Khi đó tổng tiền vừa đúng 660.000 đồng. Thêm một buổi phải trả 682.000 đồng, vượt 22.000 đồng.</p>
          <div class="study-lab"><label>Thử số buổi zumba<input type="range" min="0" max="24" value="16" data-g9-sg="bill"></label>
          <output aria-live="polite">${g9GymBill(16)}</output></div>`),
    ]],
    ['5',1,[
      q('5a',15,'Tính diện tích quạt ứng với cung lớn','Hai đường chéo hình vuông vuông góc với nhau. Góc MON cho cung nhỏ hay cung lớn? Đọc yêu cầu làm tròn ở đầu trang 2.',
        r`${cut(false)}<p>M, N lần lượt trên OD, OC nên góc MON bằng 90°. Cung lớn MN có số đo 360° − 90° = 270°, chiếm 3/4 vòng tròn.</p>
          \[S_{\text{quạt}}=\frac34\pi\cdot6^2=27\pi.\]
          <p>Làm tròn đến hàng phần mười: <strong>84,8 cm²</strong>. Giữ 27π cho ý sau.</p>`),
      q('5b',15,'Ghép hình cắt từ hai phần không chồng nhau','Nối O với D và C. Phần tam giác nào đã chứa cả quạt nhỏ MON?',
        r`${cut(true)}<p>Tam giác ODC có đáy DC = 20 cm và chiều cao bằng nửa cạnh hình vuông, tức 10 cm. Diện tích tam giác là 20 × 10/2 = 100 cm².</p>
          <p>Ghép tam giác này với quạt lớn ở ý a được đúng hình cần cắt. Tổng diện tích bằng \(100+27\pi\), xấp xỉ <strong>184,8 cm²</strong>.</p>
          <p>Không cộng cả hình tròn vào tam giác: làm vậy sẽ tính quạt nhỏ MON hai lần. Quạt thừa có diện tích 9π cm².</p>`),
    ]],
    ['6',2.5,[
      q('6a',16,'Trung trực và đường tròn qua bốn điểm','So sánh khoảng cách từ A và O tới B, C. Sau đó xác định hai góc vuông cùng nhìn đoạn AO.',
        r`${geometry('a')}<p>AB = AC vì là hai đoạn tiếp tuyến xuất phát từ A. OB = OC vì cùng là bán kính. Cả A lẫn O thuộc trung trực BC, nên <strong>OA vuông góc BC</strong> tại H.</p>
          <p>Các góc ABO và ACO vuông vì bán kính vuông góc với tiếp tuyến tại tiếp điểm. Trung điểm AO cách đều bốn điểm A, B, O, C, nên chúng cùng nằm trên <strong>đường tròn đường kính AO</strong>.</p>`),
      q('6b',14,'Biến một tích thành tỉ số để so sánh góc','Dùng đường cao CH của tam giác vuông OCA. Sau đó thay OC bằng OD để so sánh hai tam giác có chung góc tại O.',
        r`${geometry('b')}<ol>
          <li>Tam giác OCA vuông tại C, CH vuông góc OA. Hai tam giác OHC và OCA đồng dạng (góc O chung, hai góc vuông). Vì vậy OH/OC = OC/OA, tức <strong>OC² = OH × OA</strong>.</li>
          <li>Thay OC bằng OD được OH/OD = OD/OA. Vì H nằm trên tia OA, góc DOH bằng góc AOD. Theo cạnh – góc – cạnh, tam giác DOH đồng dạng với AOD. Suy ra góc ODH bằng góc OAD.</li>
          <li>Tia DB trùng tia DO, nên góc BDH bằng góc ODH. Mặt khác, góc BCD chắn đường kính BD nên DC vuông góc BC. Do đó DC song song OA, góc OAD bằng góc ADC (so le trong).</li></ol>
          <p>Ghép lại được <strong>góc BDH bằng góc ADC</strong>.</p>`),
      q('6c',16,'Tìm hai đường cao để chứng minh OK vuông góc AE','Trong tam giác AEK, AO đã vuông góc EK. Nếu chứng minh thêm EO vuông góc AD thì O có vai trò gì? Hạ DI vuông góc OE và dùng kết quả ý b.',
        r`<p><strong>Bước 1. Chứng minh OE vuông góc AD.</strong></p>
          ${geometry('perpendicular')}<p>Gọi I là chân đường vuông góc từ D xuống OE. Vì DE là tiếp tuyến nên tam giác ODE vuông tại D. Hai tam giác OID và ODE đồng dạng (cùng góc O, có một góc vuông), cho \(OI\cdot OE=OD^2\). Kết hợp ý b:</p>
          \[OI\cdot OE=OH\cdot OA.\]
          <p>Suy ra OH/OI = OE/OA. Hai tia OH, OA trùng nhau, hai tia OI, OE cũng trùng nhau. Hai tam giác OHE và OIA đồng dạng theo cạnh – góc – cạnh.</p>
          <p>Góc OIA bằng góc OHE, tức 90°. Vậy IA và ID đều vuông góc OE tại I, nên A, I, D thẳng hàng. Suy ra OE vuông góc AD.</p>
          <p><strong>Bước 2. Nhìn lại tam giác AEK.</strong></p>
          ${geometry('altitudes')}<p>Vì E và K thuộc BC nên AO vuông góc EK. Vì K thuộc AD nên EO vuông góc AK. Hai đường cao qua A và E gặp nhau ở O, tức O là trực tâm của tam giác AEK.</p>
          <p>Đường cao thứ ba qua K cũng đi qua O, nên <strong>OK vuông góc AE</strong>. Trực tâm có thể nằm ngoài tam giác, như trên hình.</p>
          <p>So sánh <a href="#/g/9/lesson/g9-hk1-2025-2026-vinh-yen-868">Vĩnh Yên · Câu 16c</a>: ở đó đã biết đường qua O vuông góc AD và cần chứng minh tiếp xúc tại D. Ở đây ta đi theo chiều ngược lại.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu hai xe vẫn đi 48 và 72 km/h sau khi tăng tốc nhưng chỉ còn 90 km thì chênh lệch lúc đến là bao nhiêu phút?', '90/48 − 90/72 = 5/8 giờ, tức 37,5 phút.'],
    ['Nếu ngân sách chỉ còn 650 nghìn, vẫn học 8 buổi yoga, tối đa bao nhiêu buổi zumba?', '15 buổi tốn 638 nghìn, còn 16 buổi cần 660 nghìn. Chọn 15.'],
    ['Vẫn hình vuông cạnh 20 cm, thay bán kính bằng 4 cm. Diện tích hình cắt mới đến hàng phần mười?', 'Tam giác vẫn có diện tích 100 cm². Quạt lớn có diện tích 3π × 16/4 = 12π cm². Tổng khoảng 137,7 cm².'],
  ];
  return {groups,drills,questionWord:'Câu'};
})();
