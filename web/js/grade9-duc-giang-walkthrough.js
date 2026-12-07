// Trang 1 là đề Đức Giang; hướng dẫn chấm bắt đầu từ trang 2 của PDF.
function g9DucGiangWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đức Giang</h2>
    <p>Làm đề trước khi xem lời giải. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong>, thử viết bước tiếp theo rồi đối chiếu. Với bài cực trị, nhớ kiểm tra cả cận lẫn trường hợp đạt cận.</p>

    <section>
      <h3>Bài I.1 · Đưa về phương trình tích mà không làm mất nghiệm</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vế trái là hiệu hai bình phương: \(9x^2-1=(3x+1)(3x-1)\). Cả hai vế có nhân tử chung \(3x+1\), nhưng không được chia ngay cho nhân tử này vì nó có thể bằng 0.</p></div>
      \[\begin{aligned}
      (3x+1)(3x-1)&=(3x+1)(3x-5)\\
      (3x+1)\big[(3x-1)-(3x-5)\big]&=0\\
      4(3x+1)&=0.
      \end{aligned}\]
      <p>Vậy <strong>\(x=-1/3\)</strong>. Thử lại: hai vế đều bằng 0.</p>
    </section>

    <section>
      <h3>Bài I.2 · Lấy căn của bình phương phải dùng giá trị tuyệt đối</h3>
      <p>Vì \(x^2-6x+9=(x-3)^2\ge0\), căn xác định với mọi x thực. Dùng \(\sqrt{(x-3)^2}=|x-3|\), không thay trực tiếp bằng \(x-3\):</p>
      \[2|x-3|-1=5\iff |x-3|=3.\]
      <p>Khoảng cách từ x đến 3 bằng 3, nên \(x-3=3\) hoặc \(x-3=-3\). Vậy <strong>\(x=6\) hoặc \(x=0\)</strong>. Cả hai đều cho căn bằng 3, nên vế trái bằng 5.</p>
    </section>

    <section>
      <h3>Bài I.3 · Đổi chiều khi chia cho số âm</h3>
      <p>Trừ \(7x\) rồi cộng 7 ở cả hai vế: \(4x-7\le7x+1\iff -3x\le8\). Chia hai vế cho \(-3\) phải <em>đổi chiều</em>, nên <strong>\(x\ge-8/3\)</strong>.</p>
      <p><strong>Tự kiểm tra:</strong> \(x=0\) nằm trong tập nghiệm và cho \(-7\le1\). Tại \(-8/3\), hai vế bằng nhau nên lấy cả mốc.</p>
    </section>

    <section>
      <h3>Bài II.1 · Thay giá trị của căn ở cả tử lẫn mẫu</h3>
      <p>\(x=25\) thỏa \(x\ge0,\ x\ne9\). Dùng \(\sqrt{25}=5\) ở cả tử và mẫu:</p>
      \[A(25)=\frac{5+3}{5+1}=\frac{8}{6}=\frac43.\]
    </section>

    <section>
      <h3>Bài II.2 · Quy đồng rồi tìm nhân tử chung cần khử</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\) với \(t\ge0,\ t\ne3\). Mẫu \(x-9=(t-3)(t+3)\) đã chứa luôn hai mẫu còn lại.</p></div>
      <p>Khi quy đồng, giữ dấu trừ trước cả tích \(4(t+3)\):</p>
      \[\begin{aligned}
      B&=\frac{t^2+15+(t-3)-4(t+3)}{(t-3)(t+3)}\\
       &=\frac{t^2-3t}{(t-3)(t+3)}=\frac{t}{t+3}.
      \end{aligned}\]
      <p>Ở dòng cuối, viết tử thành \(t(t-3)\) rồi khử \(t-3\ne0\). Vậy <strong>\(B=\sqrt{x}/(\sqrt{x}+3)\)</strong>. Điều kiện \(x\ne9\) vẫn giữ nguyên.</p>
    </section>

    <section>
      <h3>Bài II.3 · Giải trên số thực trước, rồi mới chọn số nguyên</h3>
      <p>Nhân A với B vừa rút gọn, khử \(t+3&gt;0\): \(P=t/(t+1)\). Vì \(5(t+1)&gt;0\), có thể nhân chéo mà không đổi chiều:</p>
      \[\frac{t}{t+1}&lt;\frac35\iff 5t&lt;3(t+1)\iff t&lt;\frac32.\]
      <p>Vì \(t=\sqrt{x}\ge0\), ta được \(0\le x&lt;9/4\). Các số nguyên thỏa mãn là 0, 1, 2; tất cả đều khác 9. Vậy số nguyên lớn nhất là <strong>2</strong>. Mốc \(9/4\) không được lấy vì cho đúng \(P=3/5\).</p>
    </section>

    <section>
      <h3>Bài III.1 · Cộng năng suất, không cộng số ngày</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Coi cả công việc là 1. Gọi \(u,v&gt;0\) là phần công việc đội I, II làm được trong một ngày. Sau khi tìm năng suất, lấy nghịch đảo để ra số ngày làm riêng.</p></div>
      <p><strong>Bước 1. Lập hai phương trình.</strong> Cùng làm xong sau 18 ngày nên \(u+v=1/18\). Đội I làm 6 ngày, đội II làm 8 ngày, được 40% công việc nên \(6u+8v=2/5\).</p>
      <p><strong>Bước 2. Khử u bằng sáu lần phương trình đầu.</strong> Ta có \(6u+6v=1/3\). Lấy phương trình thứ hai trừ đi:</p>
      \[2v=\frac25-\frac13=\frac1{15},\qquad v=\frac1{30},\qquad u=\frac1{18}-\frac1{30}=\frac1{45}.\]
      <p><strong>Bước 3. Đổi về số ngày và kiểm tra.</strong> Đội I cần <strong>45 ngày</strong>, đội II cần <strong>30 ngày</strong>. Cả hai đều lâu hơn 18 ngày; \(6/45+8/30=2/5\), đúng dữ kiện còn lại.</p>
    </section>

    <section>
      <h3>Bài III.2 · Tách vận tốc riêng khỏi vận tốc xuôi dòng</h3>
      <p><strong>Bước 1. Tính vận tốc ngược dòng.</strong> Số 30 km/h đã bao gồm dòng nước. Vận tốc riêng là \(30-3=27\) km/h; khi ngược dòng thì còn \(27-3=24\) km/h.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cùng một quãng đường, đi ngược dòng chậm hơn nên mất nhiều thời gian hơn. Lấy thời gian ngược trừ thời gian xuôi, và đổi 30 phút thành \(1/2\) giờ.</p></div>
      <p><strong>Bước 2. Đặt chiều dài khúc sông là \(s&gt;0\) km.</strong></p>
      \[\frac{s}{24}-\frac{s}{30}=\frac12\iff \frac{s}{120}=\frac12\iff s=60.\]
      <p><strong>Thử lại:</strong> Xuôi dòng mất 2 giờ, ngược dòng mất 2,5 giờ. Chênh đúng 30 phút, nên khúc sông dài <strong>60 km</strong>.</p>
    </section>

    <section>
      <h3>Bài IV.1 · Lấy nửa hình tròn trừ phần tam giác bên trong</h3>
      ${g9SolutionFigure('ducGiangSegments', 'Hai hình viên phân nằm ngoài tam giác ABC nhưng trong nửa hình tròn: một phần giữa dây CA và cung CA, một phần giữa dây CB và cung CB.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai viên phân cộng với tam giác ABC lấp đầy nửa hình tròn. Không cần tính riêng từng viên phân.</p></div>
      <p>Nửa hình tròn có diện tích \(\pi R^2/2\). Tam giác có đáy \(AB=16\) cm và chiều cao \(CO=8\) cm vì \(OC\perp AB\). Vậy:</p>
      \[S=\tfrac12\cdot3{,}14\cdot8^2-\tfrac12\cdot16\cdot8
        =100{,}48-64=36{,}48\ \text{cm}^2.\]
      <p>Làm tròn đến hàng phần mười được <strong>36,5 cm²</strong>. Đơn vị phải là cm² vì đây là diện tích.</p>
    </section>

    <section>
      <h3>Bài IV.2a · Ba góc vuông cùng nhìn đoạn EO</h3>
      ${g9SolutionFigure('ducGiangCyclic', 'Đường tròn nét đứt có đường kính EO. Các góc vuông tại H, M và N đều chắn đoạn EO.')}
      <p>Vì \(EH\perp OH\) và hai tiếp tuyến vuông góc với bán kính tại tiếp điểm, ta có \(\angle EHO=\angle EMO=\angle ENO=90^\circ\). Mỗi điểm H, M, N nhìn đoạn EO dưới một góc vuông, nên đều thuộc đường tròn đường kính EO. Hai đầu E, O cũng thuộc đường tròn đó.</p>
      <p>Vậy <strong>E, H, N, M, O cùng nằm trên một đường tròn</strong>. Việc đổi tên hai tiếp điểm không làm thay đổi lập luận.</p>
    </section>

    <section>
      <h3>Bài IV.2b · Từ đường trung trực đến hệ thức tích</h3>
      ${g9SolutionFigure('ducGiangProjection', 'Tam giác OIK vuông tại I, còn OHE vuông tại H. Hai tam giác có cùng góc tại O; I nằm trên OE và K nằm trên OH.')}
      <p><strong>Bước 1. Tìm đường trung trực của MN.</strong> Hai bán kính \(OM=ON\) và hai tiếp tuyến từ E có \(EM=EN\). Do đó O và E cùng cách đều M, N. Đường OE là trung trực của MN, nên \(OE\perp MN\) tại I, đồng thời I là trung điểm MN.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Viết mục tiêu thành \(OI/OH=OK/OE\). Cặp tỉ số này gợi ý hai tam giác vuông có O là đỉnh chung.</p></div>
      <p><strong>Bước 2. So góc và cạnh tương ứng.</strong> \(\angle OIK=\angle OHE=90^\circ\) và \(\angle IOK=\angle HOE\). Vậy \(\triangle OIK\sim\triangle OHE\), với \(I\leftrightarrow H\) và \(K\leftrightarrow E\). Do đó:</p>
      \[\frac{OI}{OH}=\frac{OK}{OE}\quad\Longrightarrow\quad OI\cdot OE=OK\cdot OH.\]
    </section>

    <section>
      <h3>Bài IV.2c · Phần 1: bình phương dây MN từ đường cao MI</h3>
      ${g9SolutionFigure('ducGiangChord', 'Tam giác OME vuông tại M, đường cao MI chia cạnh huyền OE thành OI và IE. I cũng là trung điểm MN.')}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Vì \(MN=2MI\), chỉ cần chứng minh \(MI^2=OI\cdot IE\). Đây là hệ thức đường cao trong tam giác vuông.</p></div>
      <p>Xét tam giác OME vuông tại M. MI vuông góc OE tại I, nên \(\triangle OIM\sim\triangle MIE\): cả hai vuông tại I và \(\angle IOM=\angle IME\) (cùng phụ với \(\angle OEM\)). Suy ra:</p>
      \[\frac{OI}{MI}=\frac{MI}{IE}\quad\Longrightarrow\quad MI^2=OI\cdot IE.\]
      <p>Nhân với 4, được <strong>\(MN^2=4OI\cdot IE\)</strong>. Ở dòng trung gian của hướng dẫn chấm, tích đi với \(MI^2\) phải là \(OI\cdot IE\), không phải \(OI\cdot OE\).</p>
      <p><strong>Giữ lại một hệ thức cho phần sau:</strong> Trong cùng tam giác vuông, \(\triangle OIM\sim\triangle OME\) vì có góc O chung, nên \(OI\cdot OE=OM^2=R^2\). Tích này đi với bình phương <em>cạnh góc vuông OM</em>, không phải với đường cao MI.</p>
    </section>

    <section>
      <h3>Bài IV.2c · Phần 2: cố định đáy, rồi tối ưu chiều cao</h3>
      ${g9SolutionFigure('ducGiangArea', 'Chọn OK làm đáy tam giác OIK. Hạ IJ vuông góc OH để thấy chiều cao IJ. Hình minh họa trường hợp đạt cận HE = HO.')}
      <p><strong>Bước 1. Tách độ dài cố định khỏi độ dài thay đổi.</strong> Đặt \(a=OH\) và \(t=HE\). H cố định, E thay đổi trên d, nên \(a&gt;R\) cố định còn \(t&gt;R\) thay đổi. Hai ý trước cho:</p>
      \[OK\cdot a=OI\cdot OE=R^2\quad\Longrightarrow\quad OK=\frac{R^2}{a}.\]
      <p><strong>Bước 2. Tính chiều cao IJ theo t.</strong> Gọi J là hình chiếu của I lên OH. Vì \(IJ\parallel HE\), hai tam giác OJI và OHE đồng dạng, nên \(IJ/HE=OI/OE\). Mà \(OI=R^2/OE\) và \(OE^2=a^2+t^2\), do đó:</p>
      \[IJ=\frac{R^2t}{a^2+t^2},\qquad S_{OIK}=\frac12 OK\cdot IJ=\frac{R^4}{2a}\cdot\frac{t}{a^2+t^2}.\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong phân thức cuối, tử chứa t. Thử chặn mẫu bằng một biểu thức cũng chứa t: \((t-a)^2\ge0\) cho \(a^2+t^2\ge2at\).</p></div>
      <p><strong>Bước 3. Tìm dấu bằng và kiểm tra điều kiện.</strong></p>
      \[S_{OIK}\le\frac{R^4}{2a}\cdot\frac{t}{2at}=\frac{R^4}{4a^2}.\]
      <p>Dấu bằng xảy ra đúng khi \(t=a\), tức <strong>HE = HO</strong>. Điều này thỏa \(HE&gt;R\) vì H nằm ngoài đoạn AB về phía A nên \(HO&gt;R\). Trên cả đường thẳng d có hai vị trí đối xứng qua H; nếu vẽ E ở một phía của AB thì lấy vị trí thuộc phía đó.</p>
    </section>

    <section>
      <h3>Bài V · Chỉ tối ưu diện tích những mặt được mạ</h3>
      ${g9SolutionFigure('ducGiangBox', 'MNPQ là đáy vuông, AM là chiều cao. Mạ mặt trên ABCD và bốn mặt bên; không mạ mặt đáy dưới MNPQ.')}
      <p><strong>Bước 1. Dùng thể tích để viết chiều cao theo cạnh đáy.</strong> Đặt \(x=MN&gt;0\), \(y=AM&gt;0\) (dm). Thể tích \(x^2y=4\) cho \(y=4/x^2\). Diện tích cần mạ là một mặt vuông và bốn mặt chữ nhật:</p>
      \[S=x^2+4xy=x^2+\frac{16}{x}.\]
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tách \(16/x\) thành hai phần \(8/x\). Khi \(x^2=8/x\), cả ba phần bằng nhau và \(x=2\). Đây là điểm cần thử; sau đó chứng minh không có x nào cho diện tích nhỏ hơn.</p></div>
      <p><strong>Bước 2. Chứng minh cận và dấu bằng.</strong> Khi \(x=2\), \(S=12\). Với mọi \(x&gt;0\), ta có:</p>
      \[S-12=\frac{x^3-12x+16}{x}=\frac{(x-2)^2(x+4)}{x}\ge0.\]
      <p>Dấu bằng chỉ xảy ra khi \(x=2\); khi đó \(y=4/2^2=1\). Vậy chọn <strong>MN = 2 dm và AM = 1 dm</strong>. Thử lại: thể tích \(2^2\cdot1=4\) dm³ và diện tích mạ \(4+4\cdot2\cdot1=12\) dm².</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \(\sqrt{(x-3)^2}=2\). Vì sao có hai nghiệm?</li>
        <li>Giữ cấu hình Bài IV.2 và cho \(OH=12\) cm, \(R=5\) cm. Phải đặt E cách H bao xa để diện tích lớn nhất? Điều kiện \(HE&gt;R\) có thỏa không?</li>
        <li>Nếu hộp ở Bài V có thể tích 32 dm³ và vẫn mạ năm mặt như cũ, hãy tìm kích thước tối ưu.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(|x-3|=2\) cho \(x-3=2\) hoặc \(x-3=-2\), tức \(x=5\) hoặc \(x=1\).</li>
          <li>Cần \(HE=OH=12\) cm, thỏa \(12&gt;5\). Nếu E được chọn trên cả d, có hai điểm như vậy.</li>
          <li>\(y=32/x^2\), nên \(S=x^2+128/x\). Ta có \(S-48=(x-4)^2(x+8)/x\ge0\), dấu bằng tại \(x=4\). Khi đó chiều cao \(y=2\) dm.</li>
        </ol>
      </details>
    </section>
  `;
}
