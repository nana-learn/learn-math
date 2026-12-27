// Đề cuối kỳ I THCS Đức Giang, Toán 7. Đề ở trang 1, đáp án từ trang 2.
function g7DucGiangWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đức Giang</h2>
    <p>Em hãy làm đề trước. Khi chữa, đọc khung <strong>Bắt đầu từ đâu?</strong> rồi thử tự viết dòng tiếp theo. Ở bài tính diện tích, hãy đếm các mặt cần phủ; ở bài tìm giá trị nhỏ nhất, hãy kiểm tra có đạt được cận dưới không.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>A.</strong> \(5^2=25\) và \(5&gt;0\), nên căn bậc hai dương của 25 là 5. \(-5\) có cùng bình phương nhưng không dương.</li>
        <li><strong>D.</strong> Tỉ lệ nghịch theo hệ số 10 nghĩa là \(xy=10\). Khi \(x=-5\), ta có \(y=10:(-5)=-2\). Thử lại: \((-5)(-2)=10\).</li>
        <li><strong>A.</strong> Giữ đến hàng phần trăm (chữ số 8). Hàng phần nghìn là 7 nên tăng 8 lên 9: \(2{,}587\) làm tròn thành \(2{,}59\).</li>
        <li><strong>A.</strong> Từ \(7x=5y\) suy ra \(x/5=y/7\). Đặt \(x=5k\), \(y=7k\); khi đó \(x-y=-2k=-20\) nên \(k=10\) và \(x=50\). Thử với \(y=70\): \(50-70=-20\) và \(7\cdot50=5\cdot70\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>D.</strong> Cùng một công việc, năng suất mỗi công nhân như nhau nên số công nhân và thời gian tỉ lệ nghịch. Gọi \(t\) là số giờ cần với 30 công nhân: \(30t=20\cdot6\), nên \(t=4\) giờ. Thêm người thì thời gian phải ngắn hơn 6 giờ.</li>
        <li><strong>C.</strong> Hai góc kề bù có tổng \(180^\circ\), nên \(\angle yOz=180^\circ-70^\circ=110^\circ\).</li>
        <li><strong>D.</strong> Tia phân giác Ay chia góc \(mAn\) thành hai góc bằng nhau, nên \(\angle nAy=80^\circ:2=40^\circ\).</li>
        <li><strong>B.</strong> Tổng ba góc trong tam giác là \(180^\circ\). Vì vậy \(\angle C=180^\circ-75^\circ-55^\circ=50^\circ\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Nhóm các hạng tử để tính gọn</h3>
      <h4>a) Đặt thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai tích cùng có \(\frac9{13}\); cộng hai phân số mẫu 11 sau khi đã đưa thừa số đó ra ngoài.</p></div>
      \[\begin{aligned}&\frac9{13}\left(-\frac5{11}-\frac6{11}\right)-\frac4{13}\\&=-\frac9{13}-\frac4{13}=-1.\end{aligned}\]
      <h4>b) Dấu trừ trước ngoặc làm đổi dấu mọi hạng tử</h4>
      <p>Khi bỏ ngoặc thứ hai, \(1{,}75\) mang dấu trừ, \(-\frac25\) thành \(+\frac25\), và \(+\frac{16}{23}\) thành \(-\frac{16}{23}\). Ghép các phân số cùng mẫu:</p>
      \[\begin{aligned}&\frac{3+2}{5}-\frac{7+16}{23}-1{,}75\\&=1-1-1{,}75=-1{,}75.\end{aligned}\]
      <p>Hai nhóm phân số triệt tiêu nhau. Nếu còn một phân số lẻ, hãy kiểm tra lại dấu lúc bỏ ngoặc.</p>
      <h4>c) Tính căn và lũy thừa trước</h4>
      <p>\(\sqrt{\frac{64}{49}}=\frac87\), \(|-0{,}5|=\frac12\), và \(\left(-\frac18\right)^2=\frac1{64}\). Do đó tích bị trừ bằng \(\frac{64}{7}\cdot\frac1{64}=\frac17\).</p>
      \[\frac87+\frac12-\frac17=1+\frac12=\frac32.\]
    </section>

    <section>
      <h3>Bài 2 · Cô lập phần chứa x</h3>
      <h4>a) Rút gọn tỉ lệ thức</h4>
      <p>\(\frac x{10}=\frac48=\frac12\). Nhân hai vế với 10 được <strong>\(x=5\)</strong>; thử lại \(5/10=1/2\).</p>
      <h4>b) Tách hai trường hợp cho giá trị tuyệt đối</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trừ \(\frac15\) ở cả hai vế trước. Khi biết giá trị tuyệt đối, phải xét cả hai dấu của biểu thức ở bên trong.</p></div>
      \[\left|-2x+\frac12\right|=\frac13-\frac15=\frac2{15}.\]
      <ul>
        <li>Nếu \(-2x+\frac12=\frac2{15}\), thì \(-2x=\frac4{30}-\frac{15}{30}=-\frac{11}{30}\), nên \(x=\frac{11}{60}\).</li>
        <li>Nếu \(-2x+\frac12=-\frac2{15}\), thì \(-2x=-\frac4{30}-\frac{15}{30}=-\frac{19}{30}\), nên \(x=\frac{19}{60}\).</li>
      </ul>
      <p><strong>Thử lại:</strong> Thay hai nghiệm vào biểu thức trong dấu giá trị tuyệt đối, lần lượt được \(\frac2{15}\) và \(-\frac2{15}\); cộng giá trị tuyệt đối với \(\frac15\) đều được \(\frac13\).</p>
      <h4>c) Tìm căn trước rồi mới bình phương</h4>
      <p>Điều kiện là \(x\ge0\). Nhân cả hai vế của \(\frac54-\frac14\sqrt x=-1\) với 4: \(5-\sqrt x=-4\). Do đó \(\sqrt x=9\) và <strong>\(x=81\)</strong>.</p>
      <p>Thử lại: 81 thỏa điều kiện và \(\frac54-\frac94=-1\). Phương trình yêu cầu căn số học bằng 9, không lấy căn bằng \(-9\).</p>
    </section>

    <section>
      <h3>Bài 3 · Chia 210 quyển theo số học sinh từng lớp</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Số vở tỉ lệ thuận với số học sinh, nên số vở chia cho sĩ số là cùng một số ở cả ba lớp. Hãy cộng sĩ số trước để tìm tỉ số chung.</p></div>
      <p>Gọi số vở của 7A, 7B, 7C lần lượt là \(35k,36k,34k\). Tổng là \(105k=210\), nên \(k=2\).</p>
      <p>Vậy 7A góp <strong>70 quyển</strong>, 7B <strong>72 quyển</strong>, 7C <strong>68 quyển</strong>. Kiểm tra: \(70+72+68=210\), và chia từng số cho 2 thu được \(35:36:34\). Tỉ số chung không có nghĩa là đề khẳng định từng bạn đều góp đúng hai quyển.</p>
    </section>

    <section>
      <h3>Bài 4.1 · Tính thể tích rồi đếm các mặt cần phủ</h3>
      <h4>a) Thể tích: diện tích mặt tam giác nhân chiều dài trại</h4>
      <p>Trại là một lăng trụ đứng tam giác. Trên mặt cắt tam giác, hai cạnh góc vuông có cùng vạch dấu nên mỗi cạnh dài 5 m. Dùng ngay chúng làm cặp đáy – đường cao của tam giác:</p>
      \[S_{\text{tam giác}}=5\cdot5:2=12{,}5\ \text{m}^2.\]
      <p>Hai mặt tam giác cách nhau 10 m, nên \(V=12{,}5\cdot10=\mathbf{125\ \text{m}^3}\). Ở đây 10 m là chiều dài của cả trại, không phải chiều cao trong mặt tam giác.</p>
      <h4>b) Tiền bạt: hai mái, một đáy và một mặt sau</h4>
      <figure class="exam-diagram">
        <svg viewBox="0 0 293 224" role="img" aria-label="Hình trải bạt: hai mái rộng 5 m và đáy rộng 7,1 m, cả ba dài 10 m. Chỉ có một mặt tam giác ở phía sau">
          <path d="M23 72H143V192H23Z" fill="#dfefed"/>
          <path d="M143 72H228.2V192H143Z" fill="#e8eef6"/>
          <path d="M143 72 185.6 29.4 228.2 72Z" fill="#fae7db"/>
          <path d="M23 72H143L185.6 29.4 228.2 72V192H23Z M83 72V192 M143 72V192 M143 72H228.2" fill="none" stroke="#334d5b" stroke-width="1.8"/>
          <path d="M179.6 35.4 185.6 41.4 191.6 35.4" fill="none" stroke="#9b451c" stroke-width="1.4"/>
          <g font-size="14" fill="#183541" text-anchor="middle">
            <text x="53" y="136">Mái 1</text><text x="113" y="136">Mái 2</text><text x="185.6" y="136">Đáy</text>
            <text x="185.6" y="64">Mặt sau</text><text x="254" y="136">10 m</text>
            <text x="53" y="211">5 m</text><text x="113" y="211">5 m</text><text x="185.6" y="211">7,1 m</text>
          </g>
        </svg>
        <figcaption>Hình trải chỉ gồm bốn mặt được phủ. Mặt tam giác phía trước để hở, không mua bạt cho mặt đó.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai mái và đáy là ba hình chữ nhật có cùng chiều dài 10 m. Sau khi cộng ba hình chữ nhật, chỉ cộng thêm <em>một</em> tam giác ở mặt sau.</p></div>
      <p>Diện tích ba hình chữ nhật là \((5+5+7{,}1)\cdot10=171\ \text{m}^2\). Mặt sau có diện tích \(12{,}5\ \text{m}^2\), nên tổng diện tích bạt là \(171+12{,}5=183{,}5\ \text{m}^2\).</p>
      \[183{,}5\cdot20\,000=3\,670\,000\ \text{(đồng)}.\]
      <p class="note"><strong>Đối chiếu đề và hướng dẫn chấm:</strong> Số đo 7,1 m trên hình phù hợp với cạnh huyền của tam giác vuông cân có cạnh góc vuông 5 m khi làm tròn đến hàng phần mười. Khi tính bạt, dùng 7,1 m như đề cho. Hướng dẫn chấm ghi nhầm thừa số 196 ở dòng tính tiền. Diện tích đúng để nhân là 183,5 m²; số tiền cuối của hướng dẫn vẫn đúng.</p>
    </section>

    <section>
      <h3>Bài 4.2 · Dùng đúng đường cắt cho từng cặp góc</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 328 174" role="img" aria-label="d1, d2, d3 lần lượt đi qua A, B, C và cùng vuông góc với d. A1 và B1 ở phía trên các đường ngang, bên phải AB; góc BCF bằng 140 độ">
          <path d="M25 42H294 M25 90H294 M25 140H294 M248 15V162 M80 90 169 15 M80 90 166 162" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M248 31h11v11 M248 79h11v11 M248 129h11v11" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M160 42A23 23 0 0 0 154.6 27.2 M166.7 140A27 27 0 0 0 119 122.6" fill="none" stroke="#9b451c" stroke-width="1.6"/>
          <path d="M80 90H248" fill="none" stroke="#096f70" stroke-width="2.3"/>
          <g font-size="14" fill="#183541">
            <text x="120" y="37">A</text><text x="64" y="85">B</text><text x="132" y="155">C</text><text x="232" y="37">D</text><text x="232" y="85">E</text><text x="232" y="136">F</text>
            <text x="256" y="18">d</text><text x="297" y="40">d₁</text><text x="297" y="88">d₂</text><text x="297" y="138">d₃</text>
            <text x="106" y="57">A₂</text><text x="143" y="38">A₁</text><text x="101" y="83" fill="#096f70">B₁</text>
            <text x="166" y="32" fill="#9b451c">40°</text><text x="175" y="122" fill="#9b451c">140°</text>
          </g>
          <g fill="#183541"><circle cx="137" cy="42" r="3"/><circle cx="80" cy="90" r="3"/><circle cx="139.7" cy="140" r="3"/><circle cx="248" cy="42" r="3"/><circle cx="248" cy="90" r="3"/><circle cx="248" cy="140" r="3"/></g>
        </svg>
        <figcaption>Dùng AB để tìm góc ABE, rồi đổi sang BC để tìm góc EBC. Không dùng cùng một đường cắt cho cả hai góc.</figcaption>
      </figure>
      <h4>a) Chứng minh ba đường song song</h4>
      <p>Ba dấu vuông cho biết \(d_1,d_2,d_3\) đều vuông góc với d. Hai đường thẳng phân biệt cùng vuông góc với một đường thứ ba thì song song, nên <strong>\(d_1\parallel d_2\parallel d_3\)</strong>.</p>
      <h4>b) Nhận diện góc đối đỉnh và đồng vị</h4>
      <p>\(A_2\) đối đỉnh với \(A_1\) tại A, nên \(A_2=40^\circ\). Đường AB cắt \(d_1\) và \(d_2\) song song; \(B_1\) đồng vị với \(A_1\), nên <strong>\(B_1=40^\circ\)</strong>.</p>
      <h4>c) Chứng minh BE chia góc ABC thành hai góc bằng nhau</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\angle ABE\) là \(B_1\), đã bằng \(40^\circ\). Để tính \(\angle EBC\), dùng đường cắt BC và góc BCF đã cho.</p></div>
      <p>Vì \(d_2\parallel d_3\), hai góc EBC và BCF là hai góc trong cùng phía qua BC. Do đó \(\angle EBC=180^\circ-140^\circ=40^\circ\).</p>
      <p>Tia BE nằm trong góc ABC: BA hướng lên phải và BC hướng xuống phải như hình. Mà \(\angle ABE=\angle EBC=40^\circ\), nên <strong>BE là tia phân giác của góc ABC</strong>. Kiểm tra: hai góc nhỏ cộng lại được \(80^\circ\).</p>
    </section>

    <section>
      <h3>Bài 5 · Tìm cận dưới rồi chứng minh đạt được</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ba số mũ 2010, 2020, 2030 đều chẵn. Mỗi lũy thừa không âm, nên \(M\ge2025\). Nhưng chỉ được kết luận đây là giá trị nhỏ nhất khi tìm được bộ \(x,y,z\) làm <em>cả ba</em> cơ số bằng 0.</p></div>
      <p><strong>Bước 1. Biến hai điều kiện đầu thành tỉ lệ.</strong> Từ \(7x-5y=0\) suy ra \(x/5=y/7\); từ \(2z-3x=0\) suy ra \(x/2=z/3\). Quy hai mẫu của x về 10:</p>
      \[\frac x{10}=\frac y{14}=\frac z{15}=k.\]
      <p><strong>Bước 2. Dùng điều kiện còn lại.</strong> Thay \(x=10k\), \(y=14k\), \(z=15k\) vào \(xy+yz+zx=2000\):</p>
      \[\begin{aligned}(140+210+150)k^2&=2000,\\500k^2&=2000,\\k^2&=4.\end{aligned}\]
      <p>Vậy \(k=2\) hoặc \(k=-2\), cho hai bộ \((20,28,30)\) và \((-20,-28,-30)\).</p>
      <p><strong>Bước 3. Kiểm tra dấu bằng.</strong> Với bộ dương, \(7\cdot20=5\cdot28=140\), \(2\cdot30=3\cdot20=60\), và \(20\cdot28+28\cdot30+30\cdot20=2000\). Đổi dấu cả ba số vẫn giữ hai đẳng thức đầu và không đổi các tích. Cả hai bộ đều làm ba lũy thừa bằng 0, nên <strong>giá trị nhỏ nhất của M là 2025</strong>.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm \(x\) nếu \(\frac14+\left|x-\frac12\right|=\frac34\).</li>
        <li>Giữ mặt cắt của trại ở Bài 4.1 nhưng giảm chiều dài trại còn 8 m. Cần bao nhiêu mét vuông bạt nếu vẫn không phủ mặt trước?</li>
        <li>Giữ biểu thức ở Bài 5 nhưng thay 2000 bằng 500. Cận dưới còn đạt được không? Tìm các bộ làm nó đạt được.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(\left|x-\frac12\right|=\frac12\), nên \(x=0\) hoặc \(x=1\).</li>
          <li>Ba hình chữ nhật có tổng diện tích \((5+5+7{,}1)\cdot8=136{,}8\ \text{m}^2\). Cộng thêm một tam giác: \(136{,}8+12{,}5=149{,}3\ \text{m}^2\).</li>
          <li>Có. Hai đẳng thức đầu vẫn cho \((x,y,z)=(10k,14k,15k)\). Điều kiện thứ ba thành \(500k^2=500\), nên \(k=\pm1\). Hai bộ \((10,14,15)\) và \((-10,-14,-15)\) đều cho giá trị 2025.</li>
        </ol>
      </details>
    </section>
  `;
}
