// Nationwide #44. Draw OP as the diagonal of APNO, then use the two
// altitudes in OPJ. Compute every intersection from its defining lines.
function g9DongDaPoints(t) {
  const R=90,A=[70,190],O=[160,190],B=[250,190],P=[70,190-R*t];
  const M=[160+R*(t*t-1)/(t*t+1),190-2*R*t/(t*t+1)];
  const cross=([x,y],[a,b])=>x*b-y*a;
  const minus=(p,q)=>p.map((x,i)=>x-q[i]);
  function meet(p,q,a,b) {
    const v=minus(q,p),w=minus(b,a);
    const fraction=cross(minus(a,p),w)/cross(v,w);
    return p.map((x,i)=>x+fraction*v[i]);
  }
  const N=meet(B,M,O,[160,0]),K=meet(A,N,O,P),I=meet(P,M,O,N),J=meet(P,N,O,M);
  return {A,B,O,P,M,N,K,I,J};
}

function g9DongDaFigure(t,step) {
  const p=g9DongDaPoints(t);
  const line=names=>'M'+[...names].map(k=>p[k]).join('L');
  const path=(d,c='#334d5b',w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const labels={O:[160,211],P:[55,p.P[1]-4],A:[58,204],B:[262,204],M:[p.M[0]+15,p.M[1]+12],
    K:[p.K[0]-16,p.K[1]+9],I:[144,p.I[1]+15],N:[151,p.N[1]-10],J:[p.J[0]+14,p.J[1]-4]};
  const outer='<circle class="edge" cx="160" cy="190" r="90"/>';
  let drawing,names,caption;
  if(step==='a') {
    const radius=Math.hypot(90,90*t)/2;
    names='ABOPM';
    drawing=outer+`<circle class="guide" cx="115" cy="${190-45*t}" r="${radius}"/>`
      +path(line('BAPMO')+' '+line('OP')+' M70 178h12v12');
    caption='Hai tiếp điểm A và M nằm trên đường tròn nét đứt có đường kính OP.';
  } else if(step==='b') {
    names='ABOPM';
    drawing=outer+path(line('BAPM')+' '+line('AM'))+path(line('OP')+' '+line('BM'),'#096f70',2.5);
    caption='OP và MB cùng vuông góc AM. Đường MB đi qua B, còn OP đi qua trung điểm O của AB.';
  } else if(step==='rectangle') {
    names='ABOPMNKI';
    labels.I=[176,83];
    labels.K=[93,120];
    labels.M=[p.M[0]+17,p.M[1]-5];
    drawing=outer+path(line('ABN')+' '+line('PM'))+path(line('APNOA'),'#096f70')+path(line('AN')+' '+line('PO'),'#a63f1c');
    caption='APNO là hình chữ nhật. Hai đường chéo AN và OP gặp nhau tại K. Điểm I nằm trên ON và PM.';
  } else {
    names='OPMNKIJ';
    labels.I=[145,p.I[1]+29];
    drawing=path(line('OPJO'))+path(line('ON')+' '+line('PM'),'#096f70')+path(line('KJ'),'#a63f1c',2.5);
    caption='Trong tam giác OPJ, ON và PM là hai đường cao. Đường cao từ J đi qua I và cắt OP tại K.';
  }
  const html=g9PaperFigure(step==='altitudes'?233:301,caption,p,Object.fromEntries([...names].map(k=>[k,labels[k]])),drawing);
  const readout=`AP = ${String(t).replace('.',',')}R. Ba giao điểm K, I, J vẫn nằm trên đường vuông góc OP tại K.`;
  return {html,readout};
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-dongda]')) return;
  const lab=slider.closest('.study-lab');
  const {html,readout}=g9DongDaFigure(slider.valueAsNumber,'altitudes');
  lab.querySelector('.exam-diagram').outerHTML=html;
  lab.querySelector('output').textContent=readout;
});

const G9_DONG_DA = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  function tower() {
    const y=173-240*325/600;
    return g9PaperFigure(218,'Theo số liệu đề: AH cao 325 m, bóng BH dài 600 m. Góc cần tìm ở B, không phải góc ở A.',
      {A:[267,y],H:[267,173],B:[27,173]}, {A:[275,31],H:[280,192],B:[17,190]},
      `<path class="edge" d="M27 173H267V${y}Z M255 173v-12h12"/>`
        +text(148,199,'600 m')+text(294,114,'325 m')+text(79,162,'α'));
  }
  const proof=step=>g9DongDaFigure(1.5,step).html;
  const lab=g9DongDaFigure(1.5,'altitudes');
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['I',1.5,[
      q('I.1',4,'Phương trình tích',
        'Tích bằng 0 nên ít nhất một trong hai thừa số bằng 0. Xét đủ hai nhánh.',
        r`<p>Từ x + 1 = 0 được x = −1. Từ 2x − 3 = 0 được 2x = 3, tức x = 3/2. Vậy <strong>x = −1 hoặc x = 3/2</strong>. Mỗi giá trị làm một thừa số bằng 0.</p>`),
      q('I.2',2,'Dùng tổng và hiệu làm ẩn phụ',
        'Hai cụm x + y và x − y đều xuất hiện ở cả hai dòng. Đặt tên cho từng cụm. Nhân dòng đầu với 2 rồi so sánh với dòng sau.',
        r`<p>Đặt u = x + y, v = x − y, ta có</p>
          \[\begin{cases}u+2v=0,\\2u+3v=2.\end{cases}\]
          <p>Gấp đôi dòng đầu rồi trừ dòng sau: v = 0 − 2 = −2. Suy ra u = −2v = 4.</p>
          <p>Trở lại x + y = 4 và x − y = −2. Cộng hai dòng: 2x = 2, nên x = 1, y = 3. Thử <strong>(1; 3)</strong>: 4 + 2 × (−2) = 0 và 8 + 3 × (−2) = 2.</p>`),
      q('I.3',6,'Giữ dấu trừ khi khử mẫu',
        'Nhân cả hai vế với 12. Dấu trừ phải tác động lên toàn bộ tử 2x − 1.',
        r`<p>Nhân với 12 dương không làm đổi chiều:</p>
          \[\begin{aligned}6(x-3)-4(2x-1)&>3x,\\-2x-14&>3x,\\-14&>5x.\end{aligned}\]
          <p>Chia cho 5, được <strong>\(x\lt-14/5\)</strong>. Thử x = −3: vế trái là −2/3, lớn hơn vế phải −3/4. Điểm biên bị loại vì dấu nghiêm ngặt.</p>`),
    ]],
    ['II',2.5,[
      q('II.1',7,'Thay giá trị vào A',
        'Kiểm tra 16 có thuộc miền xác định không. Tính √16 trước khi thay vào cả hai chỗ.',
        r`<p>16 ≥ 0, khác 9 nên được phép thay. Vì √16 = 4, ta có A = (4 + 1)/(4 − 3) = 5/1. Vậy <strong>A = 5</strong>.</p>`),
      q('II.2',9,'Quy đồng và rút gọn B',
        'Đặt t = √x. Viết x − 9 thành tích. Tử thứ hai phải nhân thêm t − 3, không phải t + 3.',
        r`<p>Với t ≥ 0, t ≠ 3, mẫu chung là (t − 3)(t + 3). Khi đó</p>
          \[\begin{aligned}B&=\frac{t^2+9+3(t-3)}{(t-3)(t+3)}\\&=\frac{t(t+3)}{(t-3)(t+3)}=\frac{t}{t-3}.\end{aligned}\]
          <p>Vì t + 3 dương nên phép khử hợp lệ. Vậy <strong>\(B=\sqrt x/(\sqrt x-3)\)</strong> với x ≥ 0, x ≠ 9. Tại x = 0, hai dạng đều cho B = 0.</p>`),
      q('II.3',6,'Khi nào hiệu B − A dương?',
        'Hai phân thức đã cùng mẫu. Trừ cả tử của A rồi xét dấu mẫu trước khi nghĩ tới nhân chéo.',
        r`<p>Đặt t = √x, t ≥ 0 và t ≠ 3. Dùng kết quả ý 2:</p>
          \[P=\frac{t-(t+1)}{t-3}=\frac{-1}{t-3}.\]
          <p>Tử âm nên muốn P > 0 phải có mẫu âm. Vậy \(0\le t\lt3\), tương đương <strong>\(0\le x\lt9\)</strong>.</p>
          <p>Kiểm tra hai đầu: x = 0 cho P = 1/3 dương; x = 9 làm mẫu bằng 0 nên không nhận.</p>`),
    ]],
    ['III',2,[
      q('III',3,'Chia vốn cho hai khoản lãi suất khác nhau',
        '845 triệu đã gồm vốn. Trừ tiền gốc để biết riêng tiền lãi. Nếu cả hai khoản cùng hưởng 5% thì lãi bao nhiêu?',
        r`<p>Gọi x, y là số triệu đồng đầu tư ở mức 5% và 6%, đều dương. Tổng vốn là 800, tiền lãi là 845 − 800 = 45. Do đó</p>
          \[\begin{cases}x+y=800,\\0{,}05x+0{,}06y=45.\end{cases}\]
          <p>Trừ 0,05 lần dòng đầu khỏi dòng sau: 0,01y = 45 − 40 = 5. Suy ra y = 500 và x = 300.</p>
          <p>Vậy <strong>300 triệu ở mức 5% và 500 triệu ở mức 6%</strong>. Kiểm tra: 300 × 5% = 15, 500 × 6% = 30. Cộng lại với 800 triệu vốn được 845 triệu đồng.</p>`),
    ]],
    ['IV',3.5,[
      q('IV.1',12,'Góc nắng theo chiều dài bóng tháp Eiffel',
        'Góc ở đầu bóng có cạnh đối là chiều cao, cạnh kề là chiều dài bóng. Dùng tỉ số nào và máy ở chế độ gì?',
        r`${tower()}<p>Dùng chiều cao 325 m ghi trong bài toán. Tam giác AHB vuông tại H nên \(\tan\alpha=325/600=13/24\).</p>
          <p>Ở chế độ DEG, dùng hàm ngược của tang cho α ≈ 28,443°. Làm tròn đến độ: <strong>28°</strong>. Chiều cao nhỏ hơn bóng nên góc nhỏ hơn 45°, phù hợp.</p>`),
      q('IV.2a',29,'Đường tròn qua bốn điểm A, P, M, O',
        'Nối OA, OM và OP. Hai góc vuông tại hai tiếp điểm có chung hai đầu mút nào?',
        r`${proof('a')}<p>Vì PA và PM là hai tiếp tuyến nên OA vuông góc PA và OM vuông góc PM. Hai tam giác OAP và OMP vuông, có chung cạnh huyền OP.</p>
          <p>Trung điểm OP cách đều cả bốn đỉnh. Vậy <strong>A, P, M, O cùng nằm trên đường tròn đường kính OP</strong>.</p>`),
      q('IV.2b',16,'Từ trung trực đến hai đường song song',
        'So sánh OA với OM, PA với PM. Sau đó nhìn dây AM trong tam giác AMB có đường kính AB.',
        r`${proof('b')}<ol><li>OA = OM là hai bán kính; PA = PM là hai đoạn tiếp tuyến từ P. O và P cùng thuộc trung trực của AM nên <strong>OP vuông góc AM</strong>.</li>
          <li>Góc AMB chắn đường kính AB, nên MB vuông góc AM. Hai đường OP, MB phân biệt và cùng vuông góc AM, do đó <strong>OP song song MB</strong>.</li></ol>`),
      q('IV.2c',16,'Chứng minh I, J, K thẳng hàng',
        'Tìm hình chữ nhật APNO để xác định K. So sánh IP và IO qua hai góc bằng nhau. Cuối cùng, trong tam giác OPJ, hai đường cao nào đi qua I?',
        r`<p><strong>1. K là trung điểm OP.</strong></p>${proof('rectangle')}
          <p>Vì ON và AP cùng vuông góc AB nên ON song song AP. Theo ý b, BN song song OP. Hai tam giác BON và OAP có góc tại O và A tương ứng bằng 90°, góc OBN bằng góc AOP và BO = OA nên bằng nhau. Do đó ON = AP.</p>
          <p>Hai đoạn AP, ON song song, bằng nhau và P, N cùng phía với M đối với AB. Vì vậy APNO là hình chữ nhật. Hai đường chéo AN, OP cắt nhau tại trung điểm K của mỗi đường.</p>
          <p><strong>2. IK vuông góc OP.</strong> Vì ON = AP > R, N ở ngoài đường tròn. Trên tia BM, M nằm giữa B và N. Do đó PM cắt cạnh ON của hình chữ nhật tại I.</p>
          <p>OP là phân giác góc APM do PA, PM là hai tiếp tuyến. Vì PI nằm trên tia PM và OI song song AP, ta có</p>
          \[\widehat{IPO}=\widehat{APO}=\widehat{POI}.\]
          <p>Suy ra tam giác IPO cân tại I. Đường trung tuyến IK ứng với đáy OP cũng là đường cao nên IK vuông góc OP.</p>
          <p><strong>3. Nhận ra trực tâm.</strong></p>
          <div class="study-lab"><label>Thử thay đổi tỉ số AP/R<input type="range" min="1.25" max="1.75" step="0.05" value="1.5" data-dongda></label>
            ${lab.html}<output aria-live="polite">${lab.readout}</output></div>
          <p>Trong tam giác OPJ, ON vuông góc PJ vì PN song song AB. Đồng thời PM vuông góc OJ do PM tiếp xúc tại M. Hai đường cao ON và PM gặp nhau tại I nên I là trực tâm.</p>
          <p>Đường cao thứ ba JI vuông góc OP. Mà qua I chỉ có một đường vuông góc OP và đó là IK theo bước 2. Vậy <strong>I, J, K thẳng hàng</strong>.</p>`),
    ]],
    ['V',.5,[
      q('V',5,'Tối ưu chi phí sản xuất bóng tennis',
        'Dùng n máy thì mỗi giờ sản xuất 40n quả. Chỉ một người giám sát tất cả các máy. Hãy đưa chi phí về dạng hằng số cộng một bình phương chia cho n.',
        r`<p>Gọi n là số máy, nguyên dương. Các máy hoạt động đồng thời, tiền giám sát tính theo thời gian thực tế. Làm 9 000 quả cần 9 000/(40n) = 225/n giờ.</p>
          <p>Tính theo nghìn đồng, lắp đặt hết 180n. Người giám sát nhận 320 × 225/n = 72 000/n. Vì 72 000 = 180 × 20² nên tổng chi phí là</p>
          \[\begin{aligned}C&=180\left(n+\frac{400}n\right)\\&=7200+\frac{180(n-20)^2}n.\end{aligned}\]
          <p>Với n > 0, số hạng sau không âm. Nó bằng 0 khi và chỉ khi n = 20. Vậy cần <strong>20 máy</strong> để đạt mức thấp nhất <strong>7.200.000 đồng</strong>.</p>
          ${g9ProductionLab('tennis')}
          <p>Kiểm tra: mỗi máy làm 450 quả trong 11 giờ 15 phút. Chi phí lắp đặt và giám sát cùng bằng 3,6 triệu đồng.</p>
          <p>Đổi sang <a href="#/g/9/lesson/g9-hk1-2025-2026-ha-noi-amsterdam">Hà Nội – Amsterdam · Câu 5</a>, thử tìm hai hệ số mới khi có hai người giám sát và xưởng làm bánh.</p>`),
    ]],
  ];
  const drills=[
    ['Với A, B ở bài II, tìm x khi B − A = 1.', '−1/(√x − 3) = 1 cho √x = 2, tức x = 4. Mẫu khác 0, nhận.'],
    ['Tổng vốn vẫn là 800 triệu. Nếu lãi cả năm là 44 triệu, bao nhiêu tiền hưởng 6%?', 'Nếu tất cả hưởng 5%, lãi 40 triệu. Phần tăng 4 triệu là 1% khoản thứ hai, nên có 400 triệu hưởng 6%.'],
    ['Nếu đặt 2 250 quả, giữ nguyên các mức phí và năng suất, cần mấy máy để rẻ nhất?', 'Chi phí nghìn đồng bằng 180n + 18000/n = 3600 + 180(n − 10)²/n. Dùng 10 máy.'],
  ];
  return {groups,drills};
})();
