// Nationwide #38. Use AB as a horizontal diameter, with NB/R = u. Moving
// the tangent changes C. Compute J from AK ∩ EF, not from the conclusion OM.
function g9TangentMeeting(u) {
  const mid=(a,b)=>a.map((x,i)=>(x+b[i])/2);
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const meet=(a,b,c,d)=>{
    const v=sub(b,a),w=sub(d,c),t=cross(sub(c,a),w)/cross(v,w);
    return a.map((x,i)=>x+t*v[i]);
  };
  const O=[160,182],R=94,A=[66,182],B=[254,182],M=[66,182-R/u],N=[254,182-R*u];
  // Second intersection with the unit circle of the line y=t(x+1)
  // through A. AC is parallel to ON, while AD lies on AN.
  const onCircle=t=>[O[0]+R*(1-t*t)/(1+t*t),O[1]-R*2*t/(1+t*t)];
  const C=onCircle(u),D=onCircle(u/2),F=sub([2*O[0],2*O[1]],D);
  const I=mid(A,C),K=mid(B,C),E=mid(A,D),G=meet(E,F,A,B),J=meet(E,F,A,K);
  return {A,B,C,D,E,F,G,I,J,K,M,N,O};
}

function g9TangentMeetingFigure(u,step) {
  const p=g9TangentMeeting(u);
  const line=names=>'M'+[...names].map(n=>p[n]).join('L');
  const path=(d,c='#334d5b',w=1.8)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const names={A:[51,195],B:[269,195],C:[p.C[0]-2,p.C[1]-13],D:[194,82],E:[119,136],F:[101,282],
    G:[115,203],I:[88,145],J:[p.J[0]-18,p.J[1]-3],K:[p.K[0]+(step==='last'?10:23),p.K[1]+(step==='last'?-8:5)],M:[50,p.M[1]-1],N:[270,p.N[1]],O:[162,203]};
  const base='<circle class="edge" cx="160" cy="182" r="94"/>';
  let drawing=base+path(line('AB')),visible,caption;
  switch(step) {
    case 'a':
      visible='ABCKMNO';
      drawing+=path(line('AMNB')+' '+line('OC'))+path(line('ON')+' '+line('BC'),'#096f70',2.5);
      caption='Hai tiếp tuyến NB, NC xuất phát từ N. Cả O và N đều cách đều B và C.';
      break;
    case 'b':
      visible='ABCDKNO';
      drawing+=path(line('ANBO')+' '+line('ON'))+path(line('BD')+' '+line('BC'),'#096f70',2.5);
      caption='Từ B hạ hai đường cao: BD xuống NA và BK xuống NO. Cả hai tam giác vuông đều có cạnh NB.';
      break;
    case 'mid':
      visible='ABCIKMNO';
      drawing+=path(line('AMNB')+' '+line('ACB')+' '+line('MON'))+path(line('IK'),'#9b451c',3);
      caption='I và K là hai trung điểm trên AC và BC. Nối IK để có đường trung bình của tam giác ABC.';
      break;
    case 'angles':
      visible='ABCDEFNO';
      drawing+=path(line('ANB')+' '+line('BDFA')+' '+line('BC')+' '+line('ON'))+path(line('FE'),'#9b451c',3)+path(line('EC'),'#096f70',3);
      caption='So sánh góc AFE và góc AFC qua góc ABC. Hai đoạn FE và EC được tô khác màu để theo dõi bước chứng minh thẳng hàng.';
      break;
    case 'centroid':
      visible='ADEFGO';
      drawing+=path(line('ADFA'))+path(line('FE')+' '+line('AO'),'#096f70',3);
      caption='Trong tam giác ADF, hai trung tuyến FE và AO cắt nhau tại trọng tâm G.';
      break;
    default:
      visible='ABCGJKMO';
      drawing=path(line('AB')+' '+line('BC')+' '+line('AK'))+path(line('MO'),'#096f70',2.5)+path(line('CG'),'#9b451c',2.5);
      caption='Bỏ đường tròn để thấy hai tam giác ABK và GBC. Đường qua O song song với BC cắt AK và CG tại cùng một điểm.';
  }
  const labels=Object.fromEntries([...visible].map(name=>[name,names[name]]));
  return g9PaperFigure(step==='last'?227:303,caption,p,labels,drawing);
}

function g9MeetingReadout(u) {
  return `NB = ${String(u).replace('.',',')}R. Khi C thay đổi, J vẫn nằm trên OM và AJ = JK.`;
}

document.addEventListener('input',event=>{
  const slider=event.target;
  if(!slider.matches?.('input[data-g9-meeting]')) return;
  const lab=slider.closest('.study-lab'),u=slider.valueAsNumber;
  lab.querySelector('.exam-diagram').outerHTML=g9TangentMeetingFigure(u,'last');
  lab.querySelector('output').textContent=g9MeetingReadout(u);
});

const G9_TANG_NHON_PHU_B = (()=>{
  const r=String.raw;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
  const circle=(x,y,r,c='#334d5b')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
  const path=(d,c='#334d5b')=>`<path d="${d}" stroke="${c}" stroke-width="2" fill="none"/>`;
  function angles() {
    const a=44/Math.sqrt(2);
    return g9PaperFigure(159,'Ở c), đỉnh nằm trên đường tròn. Ở d), đỉnh trùng với tâm O.',{}, {},
      circle(82,67,44)+circle(238,67,44)+path(`M${82-a} ${67-a}L82 111L${82+a} ${67-a} M${238-a} ${67-a}L238 67L${238+a} ${67-a}`,'#096f70')
      +'<circle cx="82" cy="111" r="4" fill="#a63f1c"/><circle cx="238" cy="67" r="4" fill="#a63f1c"/>'
      +text(238,89,'O')+text(82,140,'c) Nội tiếp')+text(238,140,'d) Ở tâm'));
  }
  function positions() {
    return g9PaperFigure(165,'Một điểm chung A ở hình a; hai điểm chung A, B ở hình b.',{}, {},
      circle(78,78,48)+circle(78,62,32,'#096f70')+circle(207,78,50)+circle(263,78,30,'#096f70')
      +'<circle cx="78" cy="30" r="3" fill="#a63f1c"/>'+text(78,20,'A')+text(78,152,'a)')+text(230,152,'b)')
      +[1,-1].map(sign=>{const x=(50**2-30**2+56**2)/112,y=78+sign*Math.sqrt(50**2-x*x);
        return `<circle cx="${207+x}" cy="${y}" r="3" fill="#a63f1c"/>`+text(261,y+(sign===1?19:-9),sign===1?'A':'B');}).join(''));
  }
  function tower() {
    const y=238-116*Math.sqrt(3);
    return g9PaperFigure(276,'B là chân tháp, C là đầu bóng. Chiều cao AB đối diện góc 60° ở C.',
      {A:[218,y],B:[218,238],C:[102,238]}, {A:[219,y-13],B:[232,250],C:[88,250]},
      path(`M102 238H218V${y}Z M206 238v-12h12`)+text(158,262,'5,8 m')+text(143,220,'60°')+text(240,146,'h'));
  }
  const diagram=step=>g9TangentMeetingFigure(1.2,step);
  const q=(label,lesson,topic,hint,answer)=>({label,lesson,topic,hint,answer});
  const groups=[
    ['1',1,[
      q('1a',7,'Căn bậc hai của số thập phân','Viết 0,49 thành phân số có cả tử và mẫu là số chính phương.',
        r`<p>Vì 0,49 = 49/100, căn bậc hai số học là 7/10 = <strong>0,7</strong>. Kiểm tra: 0,7² = 0,49 và 0,7 không âm.</p>`),
      q('1b',10,'Căn bậc ba của số âm','Tìm một số âm có lập phương bằng −64.',
        r`<p>(−4)³ = −64 nên căn bậc ba là <strong>−4</strong>. Không nhận thêm 4 vì 4³ dương.</p>`),
      q('1c',9,'Đưa thừa số vào căn','Viết 8 dưới dạng căn bậc hai số học. Nhân hai căn của các số không âm.',
        r`<p>Vì 8 dương nên \(8\sqrt{11}=\sqrt{8^2\cdot11}\). Tính 64 × 11 = 704, ta được <strong>\(\sqrt{704}\)</strong>.</p>`),
      q('1d',7,'Làm tròn đến phần nghìn','Nhập 7 nhân căn của 23. Giữ đủ chữ số của √23 trước khi nhân, sau đó xem chữ số thứ tư sau dấu phẩy.',
        r`<p>Máy cho \(7\sqrt{23}\approx33{,}57082066\). Chữ số thứ tư sau dấu phẩy là 8 nên tăng hàng phần nghìn từ 0 lên 1. Kết quả <strong>33,571</strong>.</p>`),
    ]],
    ['2',1,[
      q('2a',7,'Điều kiện xác định của căn','Đưa 7x sang vế phải để tránh chia cho số âm.',
        r`<p>Cần 3 − 7x ≥ 0, tức 7x ≤ 3. Chia 7 dương được <strong>\(x\le3/7\)</strong>. Ở biên, biểu thức dưới căn bằng 0 nên vẫn có nghĩa.</p>`),
      q('2b',7,'Tìm đủ các căn bậc hai','Đề hỏi tất cả các số có bình phương bằng 144, khác với tính √144.',
        r`<p>Vì 12² = 144 và (−12)² = 144, hai căn bậc hai là <strong>12 và −12</strong>. Chỉ khi hỏi căn bậc hai số học ta mới lấy riêng 12.</p>`),
    ]],
    ['3',1,[
      q('3a',27,'Nhìn vị trí đỉnh góc','Đánh dấu điểm chung của hai tia. So sánh nó với tâm O và với đường tròn, không chỉ nhìn hai đầu mút.',
        r`${angles()}<p><strong>Hình c) là góc nội tiếp</strong> vì đỉnh trên đường tròn, hai cạnh chứa hai dây. <strong>Hình d) là góc ở tâm</strong> vì đỉnh là O.</p>
          <p>Đỉnh ở a) nằm ngoài đường tròn; đỉnh ở b) nằm bên trong nhưng không phải O. Hai hình ấy không thuộc hai loại được hỏi.</p>`),
      q('3b',17,'Nhận biết vị trí hai đường tròn','Đếm điểm chung của hai đường biên. Khi có một điểm chung, xét xem vòng nhỏ nằm trong hay ngoài vòng lớn.',
        r`${positions()}<p>Ở hình a), đường tròn tâm I ở trong đường tròn tâm O và chỉ chạm tại A: <strong>tiếp xúc trong</strong>. Ở hình b), hai đường tròn <strong>cắt nhau tại A và B</strong>.</p>`),
    ]],
    ['4',1,[
      q('4a',6,'Chuyển các hạng tử chứa x về cùng một vế','Trừ x rồi cộng 7 vào cả hai vế. Có cần đổi chiều khi chia không?',
        r`<p>\(10x-7\lt-9+x\) tương đương \(9x\lt-2\). Chia cho 9 dương nên <strong>\(x\lt-2/9\)</strong>. Dấu nhỏ hơn không lấy điểm biên.</p>`),
      q('4b',4,'Đặt thừa số chung 8x − 3','Không chia ngay cho 8x − 3. Viết cả vế trái thành một tích rồi xét hai khả năng.',
        r`<p>Ta có \((8x-3)(2x+9)=0\). Nếu 8x − 3 = 0 thì x = 3/8. Nếu 2x + 9 = 0 thì x = −9/2.</p>
          <p>Vậy <strong>x = 3/8 hoặc x = −9/2</strong>. Chia cho 8x − 3 ngay từ đầu sẽ mất nghiệm thứ nhất.</p>`),
    ]],
    ['5',1.5,[
      q('5a',9,'Cộng các căn đồng dạng','Viết 8, 50 và 18 thành 2 nhân một số chính phương.',
        r`<p>\(\sqrt8=2\sqrt2\), \(\sqrt{50}=5\sqrt2\), \(\sqrt{18}=3\sqrt2\). Hệ số sau khi thu gọn là 2 + 2 × 5 − 3 × 3 = 3. Kết quả <strong>\(3\sqrt2\)</strong>.</p>`),
      q('5b',7,'Giá trị tuyệt đối của một hiệu và một tổng','So sánh 2√3 với 3√5 bằng bình phương. Dấu của hiệu quyết định cách bỏ giá trị tuyệt đối.',
        r`<p>Hai số dương có bình phương lần lượt là 12 và 45 nên \(2\sqrt3\lt3\sqrt5\). Dùng \(\sqrt{u^2}=|u|\), căn thứ nhất bằng \(3\sqrt5-2\sqrt3\), căn thứ hai bằng \(2\sqrt3+3\sqrt5\).</p>
          <p>Hai hạng tử chứa √3 triệt tiêu. Tổng bằng <strong>\(6\sqrt5\)</strong>.</p>`),
      q('5c',9,'Cùng một căn xuất hiện ở hai phân thức','Thử nhân mẫu thứ nhất với √33. Với mẫu thứ hai, nhân cả tử và mẫu với 1 + √33.',
        r`<p>Nhận ra ngay thừa số chung:</p>
          \[\begin{aligned}&\sqrt{33}(\sqrt3-\sqrt{11})\\&=3\sqrt{11}-11\sqrt3.\end{aligned}\]
          <p>Vậy phân thức đầu bằng √33. Mẫu thứ hai sau khi nhân liên hợp bằng 1 − 33 = −32 nên</p>
          \[\frac{32}{1-\sqrt{33}}=-(1+\sqrt{33}).\]
          <p>Cộng hai phần: \(\sqrt{33}-1-\sqrt{33}=\) <strong>−1</strong>.</p>`),
    ]],
    ['6',.75,[
      q('6',3,'Chỉ tiêu và lượng giấy thực thu','Đặt hai ẩn cho chỉ tiêu ban đầu. Vượt 20% nghĩa là thực hiện 120% chứ không phải 20% chỉ tiêu.',
        r`<p>Gọi x, y là chỉ tiêu của tổ 1 và tổ 2, đơn vị kg, x và y dương. Tổng chỉ tiêu 33 kg. Hai tổ lần lượt thu 1,2x và 1,25y kg.</p>
          \[\begin{cases}x+y=33,\\1{,}2x+1{,}25y=40{,}5.\end{cases}\]
          <p>Trừ 1,2 lần dòng đầu khỏi dòng sau: 0,05y = 40,5 − 39,6 = 0,9. Vậy y = 18, x = 15.</p>
          <p>Chỉ tiêu <strong>tổ 1 là 15 kg, tổ 2 là 18 kg</strong>. Kiểm tra: thực thu 18 + 22,5 = 40,5 kg. Đừng trả lời bằng hai số thực thu.</p>`),
    ]],
    ['7',.5,[
      q('7',12,'Chiều cao tháp và bóng nắng','Từ góc 60°, xác định cạnh kề và cạnh đối. Không cần độ dài tia nắng.',
        r`${tower()}<p>Tháp vuông góc mặt đất. Từ góc C, ta có tan 60° = AB/BC. Do đó \(AB=5{,}8\sqrt3\) m, xấp xỉ 10,04589 m.</p>
          <p>Chữ số hàng phần nghìn là 5, nên làm tròn đến hàng phần trăm được <strong>10,05 m</strong>.</p>`),
    ]],
    ['8',.5,[
      q('8',4,'Giảm giá mà cả lô vẫn đạt mức lãi','Tính tổng vốn cho cả 700 máy. Mức lãi 20% tính trên vốn của cả lô, không riêng 175 máy bán sau.',
        r`<p>Tính theo triệu đồng, hiểu lãi 20% là lãi so với tổng vốn nhập hàng, không có chi phí khác.</p>
          <ol><li>Vốn là 700 × 18 = 12 600. Cần thu 1,2 × 12 600 = 15 120.</li>
          <li>525 máy đầu thu 525 × 25,2 = 13 230. Còn 175 máy cần thu thêm 15 120 − 13 230 = 1 890.</li>
          <li>Đặt giá mỗi máy còn lại là x. Từ 175x = 1 890 suy ra <strong>10,8 triệu đồng/máy</strong>.</li></ol>
          <p>Dù bán đợt sau thấp hơn giá nhập, cả lô vẫn lãi 15 120 − 12 600 = 2 520 triệu, đúng 20% vốn. Không nhầm với phép tính phần trăm trên doanh thu.</p>`),
    ]],
    ['9',2.75,[
      q('9a',16,'Đường nối tâm và giao điểm hai tiếp tuyến','So sánh NB với NC, rồi OB với OC. Hai điểm N và O cùng thuộc đường nào?',
        r`${diagram('a')}<p>NB = NC vì là hai đoạn tiếp tuyến từ N; OB = OC vì là hai bán kính. Do đó ON là đường trung trực của BC. Vì K là giao điểm, <strong>ON vuông góc BC tại K</strong> và KB = KC.</p>`),
      q('9b',16,'Tìm bình phương chung của hai tích','Tìm hai tam giác vuông có chung cạnh góc vuông NB. Chú ý góc BDA chắn đường kính AB.',
        r`${diagram('b')}<ol>
          <li>NB vuông góc AB. Trong tam giác NBA vuông tại B, BD vuông góc NA vì góc BDA chắn đường kính AB. Hai tam giác NDB và NBA đồng dạng nên \(ND\cdot NA=NB^2\).</li>
          <li>Trong tam giác NBO vuông tại B, BK vuông góc NO theo ý a. Hai tam giác NKB và NBO đồng dạng nên \(NK\cdot NO=NB^2\).</li></ol>
          <p>Vậy <strong>\(ND\cdot NA=NK\cdot NO\)</strong>.</p>`),
      q('9c',14,'Đường trung bình, trọng tâm và ba điểm thẳng hàng','Tìm trung điểm của AC và BC. Để xác định J, thử chứng minh C, E, F thẳng hàng rồi dùng trọng tâm của tam giác ADF.',
        r`<p><strong>1. Tìm IK.</strong> Tương tự ý a, MA = MC và OA = OC nên OM là trung trực của AC. Vậy I là trung điểm AC. K là trung điểm BC nên IK là đường trung bình của tam giác ABC:</p>
          \[\boxed{AB=2IK}.\]
          ${diagram('mid')}<p>Vì góc ACB vuông nên BC vuông góc AC. Do đó OM song song BC. Mục tiêu còn lại là chứng minh J nằm trên đường qua O song song BC.</p>
          <p><strong>2. Vì sao C thuộc EF?</strong> Hai đường kính AB, DF bằng nhau và cắt nhau tại trung điểm O, nên ADBF là hình chữ nhật. Suy ra AF = BD và AF vuông góc AD. Vì E là trung điểm AD:</p>
          \[\begin{aligned}\tan\widehat{AFE}&=\frac{AE}{AF}=\frac{AD}{2BD}\\&=\frac{AB}{2BN}=\frac{OB}{BN}.\end{aligned}\]
          <p>Ở đây AD/BD = AB/BN vì hai tam giác ADB và ABN đồng dạng: cùng góc A và đều vuông. Tỉ số cuối là tang của góc ONB. Hai góc nhọn AFE và ONB do đó bằng nhau.</p>
          ${diagram('angles')}<p>Vì BC vuông góc ON và BA vuông góc BN nên hai góc nhọn ABC và ONB bằng nhau. Còn góc ABC và AFC cùng chắn cung AC không chứa B, F nên cũng bằng nhau.</p>
          <p>Như vậy góc AFE bằng góc AFC. Vì N và C cùng phía đối với AB và D thuộc đoạn AN, C và D ở cùng nửa đường tròn AB. F đối diện D qua O nên thuộc nửa còn lại. Do đó C và D nằm trên cùng cung AF đi qua B. Vì E nằm giữa A và D nên C và E ở cùng phía đối với đường AF. Hai tia FE, FC trùng nhau. Suy ra <strong>C, E, F thẳng hàng</strong>.</p>
          <p><strong>3. Dùng trọng tâm.</strong> Gọi G là giao điểm EF và AB. Trong tam giác ADF, E là trung điểm AD, O là trung điểm DF. Do đó G là giao của hai trung tuyến FE, AO.</p>
          ${diagram('centroid')}<p>Suy ra AG = 2AO/3 = AB/3. Vì AO = AB/2, ta có GO = AB/6 và GB = 2AB/3. Vậy GO/GB = 1/4.</p>
          <p><strong>4. Xác định giao điểm.</strong> Đặt L là giao điểm OM với AK, T là giao điểm OM với GC.</p>
          <ul><li>Trong tam giác ABK, O là trung điểm AB và OL song song BK nên L là trung điểm AK, OL = BK/2 = BC/4.</li>
          <li>Trong tam giác GBC, OT song song BC nên OT/BC = GO/GB = 1/4. Vậy OT = BC/4.</li></ul>
          <p>L và T ở cùng phía với C đối với AB và cùng cách O một khoảng BC/4 trên đường OM, nên trùng nhau. Vì GC là đường EF và L thuộc AK nên điểm chung đó chính là J. Vậy <strong>O, M, J thẳng hàng</strong>.</p>
          <div class="study-lab"><label>Di chuyển N bằng cách đổi tỉ số NB/R<input type="range" min="0.7" max="1.6" step="0.05" value="1.2" data-g9-meeting></label>
            ${diagram('last')}<output aria-live="polite">${g9MeetingReadout(1.2)}</output></div>
          <p>Thanh trượt chỉ minh họa một số vị trí. Lập luận trên không phụ thuộc vào tỉ số NB/R. Nếu C nằm trên nửa đường tròn phía dưới, lật hình qua AB vẫn giữ mọi độ dài và góc.</p>`),
    ]],
  ];
  const drills=[
    ['Nếu chuyển chỉ tiêu 2 kg từ tổ 1 sang tổ 2, vẫn vượt lần lượt 20% và 25%, tổng thực thu thay đổi bao nhiêu?', 'Tăng 2 × (1,25 − 1,20) = 0,1 kg. Tổng mới là 40,6 kg.'],
    ['Cũng lô hàng trên, nếu bán 175 máy cuối giá 18 triệu mỗi máy thì cả lô lãi bao nhiêu phần trăm vốn?', 'Thu 13 230 + 3 150 = 16 380 triệu. Lãi 3 780 triệu, bằng 30% của 12 600 triệu.'],
    ['Nếu BC = 16 cm, khoảng cách OJ trong bài 9 bằng bao nhiêu?', 'OJ = BK/2 = BC/4 = 4 cm.'],
  ];
  return {groups,drills};
})();
