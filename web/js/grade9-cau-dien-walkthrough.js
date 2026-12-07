// Đề Cầu Diễn: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9CauDienWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Cầu Diễn</h2>
    <p>Thử viết bước đầu của mỗi câu trước khi đọc tiếp. Khi đối chiếu, hãy tìm dòng đầu tiên em làm khác và tự giải thích vì sao. Đề in hai mục đều có tên <strong>Bài 3</strong>; lời giải giữ nguyên thứ tự và thêm tên dạng bài để dễ tìm.</p>

    <section>
      <h3>Bài 1a · Đưa các căn về cùng phần dưới dấu căn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Thử chia 48, 75 và 27 cho 3. Ta được 16, 25 và 9, đều là số chính phương. Vì vậy cả ba căn có thể đưa về cùng \(\sqrt3\).</p></div>
      <p><strong>Bước 1. Tách số chính phương.</strong> \(\sqrt{48}=4\sqrt3\), \(\sqrt{75}=5\sqrt3\), \(\sqrt{27}=3\sqrt3\).</p>
      <p><strong>Bước 2. Nhân các hệ số ngoài căn rồi thu gọn.</strong></p>
      \[2\cdot4\sqrt3-3\cdot5\sqrt3+3\sqrt3
        =(8-15+3)\sqrt3=-4\sqrt3.\]
      <p><strong>Kiểm tra dấu:</strong> Hai hạng dương có tổng hệ số 11; hạng bị trừ có hệ số 15, nên kết quả âm.</p>
    </section>

    <section>
      <h3>Bài 1b · Nhìn mẫu để tìm nhân tử chung ở tử</h3>
      <p><strong>Bước 1. Rút gọn phân thức trước.</strong> Mẫu \(2+\sqrt7\) gợi ý tách \(\sqrt3\) ở tử: \(\sqrt{21}=\sqrt3\sqrt7\). Vậy:</p>
      \[\frac{2\sqrt3+\sqrt{21}}{2+\sqrt7}=\frac{\sqrt3(2+\sqrt7)}{2+\sqrt7}=\sqrt3.\]
      <p>Được khử vì \(2+\sqrt7&gt;0\). Không khử từng số hạng riêng lẻ khi tử vẫn là một tổng.</p>
      <p><strong>Bước 2. Đưa hai hạng còn lại về cùng căn.</strong> \(2\sqrt{48}=8\sqrt3\), còn \(\sqrt{1/3}=1/\sqrt3=\sqrt3/3\). Do đó \(6\sqrt{1/3}=2\sqrt3\). Giữ hai dấu trừ của đề: \(8\sqrt3-2\sqrt3-\sqrt3=5\sqrt3\).</p>
    </section>

    <section>
      <h3>Bài 2a · Đặt căn chung rồi mới giải</h3>
      <p><strong>Bước 1. Tìm điều kiện.</strong> Ba biểu thức dưới căn là \(4(x+1),9(x+1),x+1\). Chúng cùng không âm khi \(x\ge-1\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(u=\sqrt{x+1}\ge0\) để các căn trong đề lần lượt là \(2u,3u,u\). Giải theo u dễ hơn bình phương một tổng nhiều căn.</p></div>
      <p><strong>Bước 2. Giữ hệ số \(-2\) của căn thứ hai.</strong></p>
      \[2u-2\cdot3u=u-15\quad\iff\quad-5u=-15\quad\iff\quad u=3.\]
      <p><strong>Bước 3. Trả về \(x\) và thử.</strong> \(\sqrt{x+1}=3\) nên \(x+1=9\), tức \(x=8\). Giá trị này thỏa điều kiện. Thế lại được vế trái \(6-2\cdot9=-12\), vế phải \(3-15=-12\). Vậy nghiệm duy nhất là \(x=8\).</p>
    </section>

    <section>
      <h3>Bài 2b · Nhân từng hạng ở hai vế, giữ đúng dấu</h3>
      <p><strong>Bước 1. Dùng bội chung 15.</strong> 15 dương nên bỏ được mẫu mà không đổi chiều. Hai hạng đứng ngoài phân thức là 1 và \(x\) cũng phải nhân với 15. Giữ ngoặc sau dấu trừ ở vế phải.</p>
      \[\begin{aligned}
      15+3(x+4)&lt;15x-5(x+3)\\
      27+3x&lt;10x-15\\
      42&lt;7x.
      \end{aligned}\]
      <p><strong>Bước 2. Chia cho 7 dương.</strong> Được \(6&lt;x\), tức <strong>\(x&gt;6\)</strong>. Thử \(x=6\): hai vế đều bằng 3, nên không lấy điểm biên vì đề yêu cầu nhỏ hơn nghiêm ngặt.</p>
    </section>

    <section>
      <h3>Bài 3a · Thay số vào biểu thức A</h3>
      <p>Giá trị \(25\) thỏa \(x\ge0,\ x\ne1\). Vì \(\sqrt{25}=5\), thay 5 vào cả tử và mẫu, không thay 25:</p>
      \[A(25)=\frac{5+2}{5-1}=\frac74.\]
    </section>

    <section>
      <h3>Bài 3b · Quy đồng vừa đủ để khử một nhân tử</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\ge0\), với \(t\ne1\). Khi đó \(x-1=(t-1)(t+1)\). Phân thức có mẫu \(t-1\) chỉ thiếu nhân tử \(t+1\).</p></div>
      <p><strong>Bước 1. Nhân cả tử và mẫu của phân thức thứ hai với \(t+1\).</strong></p>
      \[B=\frac{t^2-3t-4+4(t+1)}{(t-1)(t+1)}.\]
      <p><strong>Bước 2. Gom tử trước khi khử.</strong> \(-4\) và \(+4\) mất đi; tử còn \(t^2+t=t(t+1)\). Vì \(t+1&gt;0\), chia cả tử và mẫu cho \(t+1\), được \(B=t/(t-1)=\sqrt{x}/(\sqrt{x}-1)\).</p>
      <p><strong>Tự kiểm tra:</strong> Tại \(x=0\), đề gốc cho \((-4)/(-1)+4/(-1)=0\); kết quả rút gọn cũng bằng 0. Vẫn loại \(x=1\) theo điều kiện ban đầu.</p>
    </section>

    <section>
      <h3>Bài 3c · Chặn Q bằng số nguyên tố nhỏ nhất</h3>
      <p><strong>Bước 1. Kiểm tra số chia trước khi lấy nghịch đảo.</strong> \(A=(t+2)/(t-1)\) xác định và khác 0 vì \(t\ne1\) và \(t+2&gt;0\). Vậy:</p>
      \[Q=\frac{2t}{t-1}\cdot\frac{t-1}{t+2}=\frac{2t}{t+2}.\]
      <div class="idea"><p><strong>Bắt đầu tìm số nguyên tố từ đâu?</strong> 2 là số nguyên tố nhỏ nhất. Nếu chứng minh được Q luôn nhỏ hơn 2, ta không phải thử từng giá trị x.</p></div>
      <p><strong>Bước 2. Viết Q thành 2 trừ một số dương.</strong> Tử \(2t=2(t+2)-4\), nên \(Q=2-4/(t+2)&lt;2\). Hơn nữa \(Q\ge0\) vì \(t\ge0\). Vậy không có giá trị x nào làm Q là số nguyên tố. Câu hỏi nói <em>Q</em> phải nguyên tố, không phải x.</p>
    </section>

    <section>
      <h3>Bài 3 · Hai đội công nhân: cộng năng suất, không cộng thời gian</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đội làm xong việc trong t giờ thì trong 1 giờ làm được \(1/t\) công việc. Có thể cộng hai phần làm được trong cùng 1 giờ, nhưng không cộng hai số giờ làm riêng.</p></div>
      <p><strong>Bước 1. Chọn ẩn và viết năng suất.</strong> Gọi \(t&gt;0\) là thời gian đội thứ nhất làm riêng. Đội thứ hai chậm hơn 6 giờ nên cần \(t+6\) giờ. Cùng làm 4 giờ xong, nên:</p>
      \[\frac1t+\frac1{t+6}=\frac14.\]
      <p><strong>Bước 2. Bỏ mẫu rồi phân tích thành tích.</strong> Nhân với \(4t(t+6)\ne0\):</p>
      \[\begin{aligned}
      4(t+6)+4t&=t(t+6)\\
      t^2-2t-24&=0\\
      (t-6)(t+4)&=0.
      \end{aligned}\]
      <p><strong>Bước 3. Chọn giá trị hợp lệ và kiểm tra.</strong> Loại \(t=-4\) vì thời gian dương. Đội thứ nhất cần <strong>6 giờ</strong>, đội thứ hai <strong>12 giờ</strong>. Kiểm tra \(1/6+1/12=1/4\) công việc/giờ và hai thời gian chênh đúng 6 giờ.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Nhìn phần khăn rủ khi trải phẳng</h3>
      ${g9SolutionFigure("cauDienTablecloth", "OU là bán kính mặt bàn và OV là bán kính khăn. Khi đặt đồng tâm, phần tô màu ở ngoài mặt bàn là phần khăn rủ.")}
      <h4>a) Chia đôi đường kính</h4>
      <p>Đường kính đi ngang qua tâm và nối hai mép đối diện. Bán kính chỉ đi từ tâm đến một mép. Vì vậy khăn có bán kính \(160/2=80\) cm, bàn có bán kính \(108/2=54\) cm.</p>
      <h4>b) Trừ hai diện tích, không trừ hai bán kính rồi bình phương</h4>
      <p>Phần rủ là diện tích khăn trừ phần phủ mặt bàn. Dùng \(\pi\approx3{,}14\) như đề yêu cầu:</p>
      \[S\approx3{,}14(80^2-54^2)=3{,}14\cdot3484=10\,939{,}76\;\text{cm}^2.\]
      <p>Làm tròn đến một chữ số thập phân: <strong>10 939,8 cm²</strong>. Không lấy \(\pi(80-54)^2\): phần tô màu không phải một hình tròn bán kính 26 cm.</p>
    </section>

    <section>
      <h3>Bài 4.2 · Ba tiếp tuyến và tia phân giác</h3>
      ${g9SolutionFigure("caudien", "C và D nằm trên tiếp tuyến tại M; E nằm trên cả AC và BM. H là chân đường cao từ M xuống đường kính AB.")}
      <h4>a) Thay hai đoạn trên CD bằng hai tiếp tuyến có cùng độ dài</h4>
      <p>Hai tiếp tuyến từ C cho \(CA=CM\); hai tiếp tuyến từ D cho \(DB=DM\). Vì M nằm giữa C và D trên tiếp tuyến, \(CD=CM+MD=AC+BD\). Em có thể nhận ra thứ tự C, M, D vì M nằm giữa hai tiếp tuyến song song tại A và B.</p>
      <h4>b) Tìm hai đường cùng vuông góc rồi nối hai tích qua \(AM^2\)</h4>
      <p><strong>Bước 1. Chứng minh song song.</strong> Từ \(CA=CM\) và \(OA=OM\), C và O đều cách đều A, M, nên OC là đường trung trực AM, tức \(OC\perp AM\). Mặt khác \(\angle AMB=90^\circ\) vì chắn đường kính AB. Vậy \(MB\perp AM\), suy ra \(OC\parallel MB\).</p>
      <p><strong>Bước 2. Nhìn đoạn AM trong hai tam giác khác nhau.</strong> Tam giác EAB vuông tại A (AE là tiếp tuyến tại A). Do \(AM\perp EB\), AM là đường cao xuống cạnh huyền, nên \(ME\cdot MB=AM^2\). Còn tam giác AMB vuông tại M, với MH là đường cao, cho \(AH\cdot AB=AM^2\) theo hệ thức hình chiếu của cạnh AM. Vậy hai tích bằng nhau.</p>
      <h4>c) So sánh hai góc ở H bằng tỉ số tang</h4>
      ${g9SolutionFigure("cauDienBisector", "MH vuông góc AB, còn AC và BD cũng vuông góc AB. So hai góc ngoài CHA và DHB để suy ra hai góc trong CHM và MHD bằng nhau.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cần \(\angle CHM=\angle MHD\). Do \(HM\perp AB\), hai góc ấy lần lượt phụ với \(\angle CHA\) và \(\angle DHB\). Hai góc ngoài nằm trong các tam giác vuông HAC, HBD, nên hãy so \(AC/AH\) với \(BD/HB\).</p></div>
      <p><strong>Bước 1. Biểu diễn AC và BD theo AM, BM.</strong> Vì OC song song MB, tia OC cùng hướng tia BM; tia OA cùng hướng tia BA. Do đó \(\angle AOC=\angle ABM\). Trong các tam giác vuông AOC và AMB:</p>
      \[\frac{AC}{OA}=\tan\angle AOC=\tan\angle ABM=\frac{AM}{BM}.\]
      <p>Tương tự, \(DB=DM\) và \(OB=OM\) cho OD là trung trực BM. Vì \(AM\perp BM\), ta có \(OD\parallel AM\); hai tia OD, AM cùng hướng và \(\angle BOD=\angle BAM\). Suy ra \(BD/OB=BM/AM\). Do \(OA=OB\):</p>
      \[\frac{AC}{BD}=\frac{AM^2}{BM^2}.\]
      <p><strong>Bước 2. Dùng H để đổi về tỉ số cần tìm.</strong> Hệ thức hình chiếu trong tam giác AMB cho \(AM^2=AH\cdot AB\) và \(BM^2=BH\cdot AB\). Chia hai hệ thức, có \(AC/BD=AH/BH\), tức \(AC/AH=BD/BH\).</p>
      <p><strong>Bước 3. Quay lại góc.</strong> Hai tỉ số cuối là \(\tan\angle CHA\) và \(\tan\angle DHB\). Hai góc đều nhọn nên bằng nhau. Lấy hai góc phụ tương ứng: \(\angle CHM=\angle MHD\). Vì tia HM nằm trong góc CHD, <strong>HM là tia phân giác của góc CHD</strong>.</p>
    </section>

    <section>
      <h3>Bài 5 · Chặn chi phí rồi kiểm tra cận có đạt được</h3>
      <p><strong>Bước 1. Tách yêu cầu dinh dưỡng khỏi giới hạn mua.</strong> Gọi \(x,y\) là kg thịt bò và thịt lợn. Ta có \(0\le x\le1{,}6\), \(0\le y\le1{,}1\). “Ít nhất” 900 đơn vị protein và 400 đơn vị lipit cho:</p>
      \[\begin{cases}800x+600y\ge900,\\200x+400y\ge400.\end{cases}\]
      <p>Chi phí tính theo nghìn đồng là \(C=250x+160y\).</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Chưa cần giải cả miền bất phương trình. Từ điều kiện protein, tìm lượng thịt bò ít nhất theo y để có một cận dưới cho chi phí. Sau đó phải thử xem cặp đạt cận có đủ lipit và không vượt giới hạn mua hay không.</p></div>
      <p><strong>Bước 2. Tìm cận dưới.</strong> Từ \(800x+600y\ge900\), suy ra \(x\ge(900-600y)/800\). Nhân với 250 dương rồi cộng \(160y\):</p>
      \[C\ge\frac{250(900-600y)}{800}+160y=281{,}25-27{,}5y.\]
      <p>Hệ số của y âm, nên biểu thức bên phải nhỏ nhất khi y lớn nhất. Từ \(y\le1{,}1\), được \(C\ge281{,}25-27{,}5\cdot1{,}1=251\).</p>
      <p><strong>Bước 3. Kiểm tra phương án đạt cận.</strong> Để đạt dấu bằng, lấy \(y=1{,}1\) và chọn x vừa đủ protein: \(x=(900-600\cdot1{,}1)/800=0{,}3\). Cả hai lượng đều trong giới hạn. Protein là \(240+660=900\); lipit là \(60+440=500\ge400\). Chi phí thật sự bằng 251 nghìn đồng.</p>
      <div class="memory"><p><strong>Kết luận:</strong> Mua <strong>0,3 kg thịt bò và 1,1 kg thịt lợn</strong>, hết ít nhất <strong>251 000 đồng</strong>. Nếu phương án chạm cận không đủ lipit, chỉ có cận dưới thôi thì chưa thể kết luận đó là giá thấp nhất.</p></div>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Vì sao \(3t/(t+1)\) luôn nhỏ hơn 3 khi \(t\ge0\)?</li>
        <li>Hai đội mỗi giờ làm được \(1/8\) và \(1/24\) công việc. Cùng làm thì mất bao lâu?</li>
        <li>Từ một điểm C ngoài đường tròn, kẻ hai tiếp tuyến CA và CM. Nếu CA dài 5 cm, CM dài bao nhiêu và vì sao?</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(3t/(t+1)=3-3/(t+1)\). Vì \(t+1&gt;0\), số bị trừ dương.</li>
          <li>Năng suất chung \(1/8+1/24=1/6\) công việc/giờ, nên cần 6 giờ.</li>
          <li>CM cũng dài 5 cm vì hai tiếp tuyến kẻ từ cùng một điểm ngoài đường tròn có độ dài bằng nhau.</li>
        </ol>
      </details>
    </section>
  `;
}
