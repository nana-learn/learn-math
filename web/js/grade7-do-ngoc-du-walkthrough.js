// Đề cuối kỳ I THCS Đỗ Ngọc Du, Toán 7. Đề ở trang 3–4, hướng dẫn chấm từ trang 5.
function g7DoNgocDuWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Đỗ Ngọc Du</h2>
    <p>Em hãy làm đề trước rồi đối chiếu. Khi đọc khung <strong>Bắt đầu từ đâu?</strong>, hãy thử tự viết dòng tiếp theo. Ở Bài 4, nhớ ghép đúng các đỉnh tương ứng trước khi dùng kết quả hai tam giác bằng nhau.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>B.</strong> Số \(-5{,}348\) được viết với ba chữ số sau dấu phẩy và không có phần tiếp tục. Trong C và D, các chữ số đặt trong ngoặc lặp lại mãi. Ở A, dấu ba chấm không cho biết phần sau kết thúc ở đâu; B là phương án viết rõ một số thập phân hữu hạn.</li>
        <li><strong>D.</strong> \(\sqrt5\) là số vô tỉ, nhưng vẫn thuộc tập số thực \(\mathbb R\). \(\sqrt{13}\) vô tỉ nên không thuộc \(\mathbb Q\); \(1{,}(3)\) không phải số tự nhiên; \(-3{,}456\) không phải số nguyên.</li>
        <li><strong>D.</strong> \(|x|=7\) nghĩa là \(x\) cách 0 đúng 7 đơn vị. Hai điểm thỏa mãn là \(x=7\) và \(x=-7\).</li>
        <li><strong>C.</strong> \(\sqrt{16}=4\) vì \(4^2=16\) và 4 không âm. \(-4\) cũng có bình phương bằng 16, nhưng căn bậc hai <em>số học</em> chỉ lấy giá trị không âm.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>A.</strong> Góc A xen giữa AB và AC, góc D xen giữa DE và DF. Đã có \(AB=DE\) và \(\angle A=\angle D\), nên cần thêm \(AC=DF\) để dùng cạnh – góc – cạnh. Cạnh BC không kề góc A.</li>
        <li><strong>B.</strong> Hai đường thẳng <em>phân biệt</em> cùng vuông góc với một đường thẳng thứ ba thì song song với nhau. Chữ “phân biệt” loại trường hợp hai đường trùng nhau.</li>
        <li><strong>A.</strong> \(\angle A=180^\circ-45^\circ-38^\circ=97^\circ\). Cộng lại \(97^\circ+45^\circ+38^\circ=180^\circ\).</li>
        <li><strong>C.</strong> Các vạch dấu cho biết \(AB=AE\), \(AC=AD\) và \(BC=ED\). Theo cạnh – cạnh – cạnh, \(\triangle ABC=\triangle AED\). Thứ tự đúng là A ứng với A, B ứng với E và C ứng với D.</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Tính từng phần rồi mới cộng, trừ</h3>
      <h4>a) Đặt thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai tích đều có \(\frac57\). Đưa thừa số này ra ngoài, rồi cộng hai phân số cùng mẫu 11.</p></div>
      \[\frac57\left(-\frac3{11}-\frac8{11}\right)=\frac57\cdot(-1)=-\frac57.\]
      <p>Kiểm tra dấu: cả hai tích trong đề đều âm nên tổng phải âm.</p>
      <h4>b) Tính hai căn và lũy thừa trước</h4>
      <p>\(\sqrt{64}=8\), \(\sqrt{\frac4{25}}=\frac25\) và \(1^{2017}=1\). Giữ dấu trừ trước căn thứ hai:</p>
      \[\frac25\cdot8-\frac25+1=\frac{16-2+5}{5}=\frac{19}{5}.\]
      <h4>c) Dấu trừ bên ngoài giá trị tuyệt đối vẫn còn</h4>
      <ul>
        <li>\(-0{,}2=-\frac15\), nên \(25\cdot(-0{,}2)^3=25\cdot\left(-\frac1{125}\right)=-\frac15\).</li>
        <li>\(\left|-\frac35\cdot\frac52\right|=\left|-\frac32\right|=\frac32\). Trong biểu thức gốc phải <em>trừ</em> giá trị này.</li>
        <li>Đổi hỗn số \(2\frac14=\frac94\) trước khi lấy căn: \(\sqrt{\frac94}=\frac32\).</li>
      </ul>
      \[-\frac15-\frac32-\frac32=-\frac15-3=-\frac{16}{5}.\]
      <p>Tự kiểm tra: hai số bị trừ cuối cộng thành 3; đáp số phải nhỏ hơn \(-3\).</p>
    </section>

    <section>
      <h3>Bài 2 · Nhìn dạng phương trình để chọn bước đầu</h3>
      <h4>a) Cộng cùng một số vào hai vế</h4>
      <p>Cộng \(\frac16\) vào hai vế: \(x=\frac34+\frac16=\frac{9+2}{12}=\frac{11}{12}\). Thử lại: \(\frac{11}{12}-\frac16=\frac9{12}=\frac34\).</p>
      <h4>b) Cô lập giá trị tuyệt đối</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trừ \(\frac74\) trước rồi mới chia cho 2. Khi một giá trị tuyệt đối bằng số dương, phải xét cả hai dấu.</p></div>
      <p>Ta có \(2\left|x-\frac13\right|=\frac94-\frac74=\frac12\). Chia hai vế cho 2 được \(\left|x-\frac13\right|=\frac14\).</p>
      <ul>
        <li>\(x-\frac13=\frac14\) cho \(x=\frac7{12}\).</li>
        <li>\(x-\frac13=-\frac14\) cho \(x=\frac1{12}\).</li>
      </ul>
      <p>Thử lại: ở cả hai nghiệm, \(2\cdot\frac14+\frac74=\frac94\).</p>
      <h4>c) Tích bằng 0: xét từng thừa số</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không khai triển, cũng không chia cho một thừa số chứa x vì có thể làm mất nghiệm. Một tích bằng 0 khi ít nhất một thừa số bằng 0.</p></div>
      <ul>
        <li>\(2x-\sqrt{\frac1{16}}=0\) cho \(2x=\frac14\), nên \(x=\frac18\).</li>
        <li>\(9x^2-4=0\) cho \(x^2=\frac49\), hay \(|x|=\frac23\). Suy ra \(x=\frac23\) hoặc \(x=-\frac23\).</li>
      </ul>
      <p>Vậy có <strong>ba nghiệm: \(\frac18,\ \frac23,\ -\frac23\)</strong>. Thay \(\frac18\) làm thừa số đầu bằng 0; thay mỗi số \(\pm\frac23\) làm thừa số sau bằng 0.</p>
    </section>

    <section>
      <h3>Bài 3 · Đọc tỉ lệ rồi đổi sang số học sinh</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ý a chỉ cần đọc nhãn trên hình quạt. Ý b hỏi số học sinh, nên lấy tỉ lệ của nước cam nhân với sĩ số 50.</p></div>
      <p><strong>a)</strong> Quạt “Trà sữa” ghi <strong>40%</strong>.</p>
      <p><strong>b)</strong> Quạt “Nước cam” ghi 22%. Số học sinh là \(50\cdot\frac{22}{100}=\boxed{11}\). Kiểm tra: \(\frac{11}{50}=\frac{22}{100}\), đúng với nhãn trên hình.</p>
      <p class="note"><strong>Khi đọc biểu đồ:</strong> Hai tỉ lệ được hỏi cho số học sinh nguyên. Nếu coi tất cả nhãn là chính xác, 25% và 13% của 50 lại cho 12,5 và 6,5 học sinh. Đề không hỏi hai số đó, nên không tự làm tròn hay sửa nhãn.</p>
    </section>

    <section>
      <h3>Bài 4a–b · Dùng tia phân giác để ghép hai tam giác</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 304 163" role="img" aria-label="D nằm trên BC, E nằm trên AC; AD chia góc BAC thành hai góc bằng nhau. Hai tam giác ABD và AED cùng dùng cạnh AD">
          <path d="M152 19 101.6 82 152 104.5Z" fill="#dfefed"/>
          <path d="M152 19 202.4 82 152 104.5Z" fill="#fae7db"/>
          <path d="M101.6 82 258.4 152 152 19Z" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M202.4 82 152 104.5V19" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M137.6 37A23 23 0 0 0 152 42A23 23 0 0 0 166.4 37 M121 56l8 6 M175 62l8 -6" fill="none" stroke="#9b451c" stroke-width="1.7"/>
          <g fill="#183541" font-size="14">
            <text x="146" y="15">A</text><text x="83" y="85">B</text><text x="261" y="153">C</text><text x="143" y="123">D</text><text x="210" y="83">E</text>
          </g>
          <g fill="#183541"><circle cx="152" cy="104.5" r="2.5"/><circle cx="202.4" cy="82" r="2.5"/></g>
        </svg>
        <figcaption>So sánh hai cạnh kề góc ở A: AB ứng với AE, còn AD là cạnh chung. Chưa cần dựng F và H.</figcaption>
      </figure>
      <h4>a) Chứng minh hai tam giác bằng nhau</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> E nằm trên tia AC. Vì thế tia phân giác AD cho ngay \(\angle BAD=\angle DAE\). Tìm hai cặp cạnh kề hai góc ấy.</p></div>
      <p>Xét \(\triangle ABD\) và \(\triangle AED\): \(AB=AE\) theo cách lấy E, \(\angle BAD=\angle DAE\), và AD là cạnh chung. Góc ở A xen giữa hai cạnh đã xét trong mỗi tam giác, nên <strong>\(\triangle ABD=\triangle AED\)</strong> theo cạnh – góc – cạnh.</p>
      <h4>b) Lấy đúng cặp cạnh tương ứng</h4>
      <p>B tương ứng với E, D tương ứng với D, nên <strong>\(DB=DE\)</strong>. Ta cũng có \(\angle DBA=\angle DEA\), là cặp góc tương ứng sẽ dùng ở ý c.</p>
    </section>

    <section>
      <h3>Bài 4c–d · Từ hai góc bằng nhau đến đường thẳng qua trung điểm</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 304 180" role="img" aria-label="A, B, F thẳng hàng và A, E, C thẳng hàng. B, D, C nằm trên một đường; E, D, F nằm trên đường kia. H là trung điểm FC">
          <path d="M45.6 152 152 19 258.4 152Z" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M101.6 82 258.4 152 M202.4 82 45.6 152" fill="none" stroke="#096f70" stroke-width="2"/>
          <path d="M152 19V104.5" fill="none" stroke="#9b451c" stroke-width="1.8"/>
          <path d="M152 104.5V152" fill="none" stroke="#9b451c" stroke-width="1.8" stroke-dasharray="4 4"/>
          <path d="M99 147V157 M205 147V157" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <g fill="#183541" font-size="14">
            <text x="146" y="15">A</text><text x="84" y="82">B</text><text x="262" y="156">C</text><text x="157" y="101">D</text>
            <text x="209" y="82">E</text><text x="32" y="156">F</text><text x="147" y="171">H</text>
          </g>
          <g fill="#183541"><circle cx="101.6" cy="82" r="2.5"/><circle cx="202.4" cy="82" r="2.5"/><circle cx="152" cy="104.5" r="2.5"/><circle cx="152" cy="152" r="2.5"/></g>
        </svg>
        <figcaption>Nét đứt DH chỉ điều cần chứng minh, không phải dữ kiện được phép dùng lúc đầu.</figcaption>
      </figure>
      <h4>c) Tạo một cặp góc kề bù và một cặp góc đối đỉnh</h4>
      <p><strong>Xác định thứ tự các điểm.</strong> Đường ED đi qua tam giác ABC từ cạnh AC tại E đến cạnh BC tại D. Kéo dài qua E thì ra ngoài qua AC; kéo dài qua D thì ra ngoài qua BC. Vì vậy đường này không cắt đoạn AB. Điểm F thuộc tia AB nên nằm sau B. E và F ở hai phía của BC, do đó D nằm giữa E và F.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đã biết \(DB=DE\). Muốn dùng góc – cạnh – góc, hãy tìm hai góc ở hai đầu mỗi cạnh: tại B và D của tam giác DBF, tại E và D của tam giác DEC.</p></div>
      <ul>
        <li>\(\angle DBF=\angle DEC\) vì chúng lần lượt bù với \(\angle DBA\) và \(\angle DEA\), hai góc đã bằng nhau ở ý b.</li>
        <li>\(\angle BDF=\angle EDC\) vì là hai góc đối đỉnh tại giao điểm của BC và EF.</li>
        <li>\(DB=DE\), là hai cạnh xen giữa các góc tương ứng vừa xét.</li>
      </ul>
      <p>Vậy <strong>\(\triangle DBF=\triangle DEC\)</strong> theo <em>góc – cạnh – góc</em> (hướng dẫn chấm ghi nhầm tên trường hợp). Suy ra \(BF=EC\).</p>
      <h4>d) Chứng minh AD và AH là cùng một tia</h4>
      <p>Vì B nằm giữa A và F, còn E nằm giữa A và C, ta có \(AF=AB+BF=AE+EC=AC\). Đến đây tam giác AFC cân tại A.</p>
      <p>Xét \(\triangle AFH\) và \(\triangle ACH\): \(AF=AC\), \(FH=CH\) vì H là trung điểm FC, và AH là cạnh chung. Hai tam giác bằng nhau theo cạnh – cạnh – cạnh nên \(\angle FAH=\angle HAC\). H nằm trên đoạn FC, do đó AH nằm trong góc FAC và là tia phân giác.</p>
      <p>Tia AF trùng tia AB nên AD cũng là tia phân giác của góc FAC. Mỗi góc chỉ có một tia phân giác, vì vậy hai tia AD và AH trùng nhau. Suy ra <strong>A, D, H thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài 5 · Hai phần trăm lấy theo hai mức giá khác nhau</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Khoản lãi 100 000 đồng bằng 20% <em>giá nhập</em>. Tìm giá nhập trước; sau đó dùng giá bán đã giảm để tìm giá niêm yết.</p></div>
      <ol>
        <li><strong>Giá nhập:</strong> \(100\,000:0{,}20=500\,000\) đồng.</li>
        <li><strong>Giá bán thực tế:</strong> \(500\,000+100\,000=600\,000\) đồng.</li>
        <li><strong>Giá niêm yết:</strong> Giảm 25% nghĩa là bán bằng 75% giá niêm yết. Vậy giá niêm yết là \(600\,000:0{,}75=800\,000\) đồng.</li>
      </ol>
      <p><strong>Kiểm tra cả hai điều kiện:</strong> \(800\,000\cdot0{,}75=600\,000\), và \((600\,000-500\,000):500\,000=0{,}20\). Vậy <strong>giá nhập 500 000 đồng, giá niêm yết 800 000 đồng</strong>. Dòng cuối của phép giải trong hướng dẫn chấm lặp nhầm kí hiệu giá niêm yết; 500 000 đồng là giá nhập.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm tất cả \(x\) để \((3x-1)(4x^2-1)=0\).</li>
        <li>Giữ hình Bài 4; biết thêm \(AB=8\) cm, \(BF=5\) cm. Tính \(AE, EC\) và \(AC\).</li>
        <li>Ở Bài 5, giữ hai tỉ lệ nhưng đổi tiền lãi thành 120 000 đồng. Tính giá nhập và giá niêm yết.</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(3x=1\) hoặc \(4x^2=1\), nên \(x=\frac13\) hoặc \(x=\pm\frac12\).</li>
          <li>\(AE=AB=8\) cm và \(EC=BF=5\) cm theo ý c. Vậy \(AC=AE+EC=13\) cm.</li>
          <li>Giá nhập \(120\,000:0{,}20=600\,000\) đồng. Giá bán là 720 000 đồng, nên giá niêm yết \(720\,000:0{,}75=960\,000\) đồng.</li>
        </ol>
      </details>
    </section>
  `;
}
