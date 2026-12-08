// Đề cuối kỳ I THCS Thái Thịnh, Toán 7. PDF gốc gồm hai trang đề, không kèm hướng dẫn chấm.
function g7ThaiThinhWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Thái Thịnh</h2>
    <p>Em hãy làm đề trước rồi đối chiếu. Khi đọc khung <strong>Bắt đầu từ đâu?</strong>, thử tự viết dòng tiếp theo. Ở câu hình học, hãy ghi đúng thứ tự các đỉnh tương ứng; ở bài cuối, phải thử cả số vở chọn được và số vở nhiều hơn một quyển.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>C.</strong> \(\mathbb R\) kí hiệu tập hợp số thực, chứa cả số hữu tỉ và số vô tỉ. \(\mathbb N,\mathbb Z,\mathbb Q\) lần lượt là tập số tự nhiên, số nguyên và số hữu tỉ.</li>
        <li><strong>C.</strong> Trong \(2025{,}2627\), chữ số hàng phần mười là 2, hàng phần trăm là 6. Vì \(6\ge5\), tăng 2 lên 3 rồi bỏ các chữ số sau, được \(2025{,}3\).</li>
        <li><strong>A.</strong> \(\sqrt{x}=8\) nên \(x=8^2=64\). Thử lại \(\sqrt{64}=8\). Không nhận \(-64\) vì căn bậc hai số học chỉ xác định với \(x\ge0\).</li>
        <li><strong>B.</strong> Nơi sinh được ghi bằng tên địa phương, không phải số đo hay số đếm. Chiều cao, số học sinh giỏi và cân nặng đều là số liệu.</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>D.</strong> Đọc theo thứ tự \(\triangle ABC=\triangle MNI\): A ứng với M, B ứng với N, C ứng với I. Vậy \(\angle A=\angle M\). Chẳng hạn cạnh AC ứng với MI, không phải MN.</li>
        <li><strong>A.</strong> Đề hỏi khẳng định <em>sai</em>. Tam giác vuông tại A nên \(\angle A=90^\circ\); B và C là hai góc nhọn có tổng \(90^\circ\). Do đó \(\angle B=90^\circ\) là sai. BC đối diện góc vuông nên là cạnh huyền.</li>
        <li><strong>B.</strong> Qua một điểm ở ngoài một đường thẳng, <em>chỉ có một</em> đường thẳng song song với đường thẳng đó. Chú ý điều kiện điểm nằm ngoài đường thẳng đã cho.</li>
        <li><strong>A.</strong> Cân tại A nghĩa là \(AB=AC\), do đó góc ở hai đầu đáy BC bằng nhau: \(\angle B=\angle C=30^\circ\). Số \(120^\circ\) là góc đỉnh A, không phải góc B.</li>
      </ol>
    </section>

    <section>
      <h3>Câu I · Tính gọn theo cấu trúc biểu thức</h3>
      <h4>1) Ghép hai phân số cùng mẫu</h4>
      <p>Đổi chỗ nhưng giữ dấu trừ trước \(\frac2{13}\). Hai phân số mẫu 13 cho hiệu đúng bằng 1:</p>
      \[\left(\frac{15}{13}-\frac2{13}\right)+\frac73=1+\frac73=\frac{10}{3}.\]
      <h4>2) Cùng cơ số thì trừ số mũ khi chia</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Không tính các lũy thừa có số mũ rất lớn. Thương có cùng cơ số khác 0, nên chỉ cần lấy số mũ 2026 trừ 2025.</p></div>
      <p>Thương hai lũy thừa bằng \(\left(\frac16\right)^{2026-2025}=\frac16\); giá trị tuyệt đối bằng \(\left|-\frac23\right|=\frac23\). Kết quả là \(\frac23-\frac16=\frac{4-1}{6}=\boxed{\frac12}\).</p>
      <h4>3) Tách tích đầu, thương sau và số hạng cuối</h4>
      <ul>
        <li>Vì \(0{,}16=\frac4{25}\), tích đầu bằng \(\left(-\frac54\right)^2\cdot\frac4{25}=\frac{25}{16}\cdot\frac4{25}=\frac14\).</li>
        <li>\(\sqrt{\frac4{81}}=\frac29\), nên \(\frac29:\frac{16}{9}=\frac29\cdot\frac9{16}=\frac18\). Giữ dấu trừ trước thương.</li>
        <li>\(2026^0=1\) vì cơ số khác 0.</li>
      </ul>
      \[\frac14-\frac18+1=\frac{2-1+8}{8}=\frac98.\]
      <p>Kiểm tra nhanh: tích đầu lớn hơn thương đúng \(\frac18\), nên tổng phải lớn hơn 1 đúng \(\frac18\).</p>
    </section>

    <section>
      <h3>Câu II · Tìm ẩn rồi thay lại</h3>
      <h4>1) Trừ \(\frac23\) ở hai vế</h4>
      <p>\(x=\frac7{12}-\frac23=\frac{7-8}{12}=-\frac1{12}\). Thử lại: \(\frac8{12}-\frac1{12}=\frac7{12}\).</p>
      <h4>2) Cô lập bình phương rồi xét hai dấu</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Thêm \(\frac{25}{2}\) vào cả hai vế rồi chia cho 2 để còn \(x^2\). Đề tìm mọi x, không chỉ căn số học.</p></div>
      <p>\(2x^2=\frac{25}{2}\) nên \(x^2=\frac{25}{4}\), tức \(|x|=\frac52\). Vậy <strong>\(x=\frac52\) hoặc \(x=-\frac52\)</strong>. Với mỗi nghiệm, \(2x^2=\frac{25}{2}\), nên vế trái bằng 0.</p>
      <h4>3) Đưa giá trị tuyệt đối đứng riêng</h4>
      <p>Cộng \(\frac12\) ở hai vế, được \(\left|x-\frac25\right|=1\). Có hai trường hợp:</p>
      <ul>
        <li>\(x-\frac25=1\), nên \(x=\frac75\).</li>
        <li>\(x-\frac25=-1\), nên \(x=-\frac35\).</li>
      </ul>
      <p>Thử lại: phần bên trong có thể bằng 1 hoặc \(-1\), nhưng sau khi lấy giá trị tuyệt đối rồi trừ \(\frac12\) đều được \(\frac12\).</p>
    </section>

    <section>
      <h3>Câu III · Đọc từng điểm trước khi cộng</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 333 193" role="img" aria-label="Năm mùa từ 2016–2017 đến 2020–2021 lần lượt có 54, 45, 51, 31 và 38 bàn thắng">
          <path d="M42 30H311 M42 70H311 M42 110H311" fill="none" stroke="#c8d4d8" stroke-width="1"/>
          <path d="M42 27V150H311 M67 150v5 M122 150v5 M177 150v5 M232 150v5 M287 150v5" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <path d="M67 42 122 60 177 48 232 88 287 74" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <g fill="#096f70"><circle cx="67" cy="42" r="3.3"/><circle cx="122" cy="60" r="3.3"/><circle cx="177" cy="48" r="3.3"/><circle cx="232" cy="88" r="3.3"/><circle cx="287" cy="74" r="3.3"/></g>
          <g fill="#183541" font-size="12">
            <text x="12" y="18">Bàn thắng</text><text x="20" y="34">60</text><text x="20" y="74">40</text><text x="20" y="114">20</text><text x="27" y="154">0</text>
            <text x="51" y="172">16–17</text><text x="106" y="172">17–18</text><text x="161" y="172">18–19</text><text x="216" y="172">19–20</text><text x="271" y="172">20–21</text><text x="258" y="188">Mùa giải</text>
            <text x="61" y="34">54</text><text x="115" y="51">45</text><text x="170" y="39">51</text><text x="226" y="104">31</text><text x="281" y="65">38</text>
          </g>
        </svg>
        <figcaption>Dữ liệu trong đề: số bàn Messi ghi cho Barcelona qua năm mùa. “16–17” là mùa 2016–2017; các nhãn còn lại viết tắt tương tự.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trục ngang chỉ mùa giải, trục dọc chỉ số bàn. Mỗi điểm ghi một mùa riêng, không phải tổng cộng dồn.</p></div>
      <ol>
        <li>Biểu đồ cho biết số bàn thắng Messi ghi cho Barcelona trong từng mùa từ 2016–2017 đến 2020–2021.</li>
        <li>Dóng từ mùa 2018–2019 đến điểm thứ ba và đọc nhãn: <strong>51 bàn</strong>.</li>
        <li>Cộng đủ năm giá trị: \((54+45+51)+(31+38)=150+69=\boxed{219}\) bàn thắng.</li>
      </ol>
    </section>

    <section>
      <h3>Câu IV(1–2) · Từ hai tam giác bằng nhau đến góc vuông mới</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 284 155" role="img" aria-label="Tam giác ABC vuông tại A; D nằm trên BC và E trên AC. BE chia góc ABC thành hai góc bằng nhau, đi qua trung điểm H của AD">
          <path d="M66 22V134H254Z M162.2 79.3 129.6 134" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M66 22 129.6 134" fill="none" stroke="#096f70" stroke-width="2.2"/>
          <path d="M66 134 162.2 79.3" fill="none" stroke="#9b451c" stroke-width="1.7" stroke-dasharray="4 4"/>
          <path d="M66 124H76V134 M154.5 74.7 149.9 82.4 157.6 87" fill="none" stroke="#334d5b" stroke-width="1.4"/>
          <g fill="#183541" font-size="14"><text x="51" y="138">A</text><text x="54" y="18">B</text><text x="260" y="137">C</text><text x="166" y="77">D</text><text x="124" y="151">E</text><text x="118" y="119">H</text></g>
          <g fill="#183541"><circle cx="66" cy="22" r="2.5"/><circle cx="66" cy="134" r="2.5"/><circle cx="254" cy="134" r="2.5"/><circle cx="162.2" cy="79.3" r="2.5"/><circle cx="129.6" cy="134" r="2.5"/><circle cx="114.1" cy="106.65" r="2.5"/></g>
        </svg>
        <figcaption>Vẽ ABC vuông tại A, lấy D trên BC sao cho BD = BA. Sau đó vẽ phân giác BE. Dấu vuông ở D và việc H nằm trên BE là các kết luận phải chứng minh.</figcaption>
      </figure>
      <h4>1) So sánh tam giác ABE và DBE</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai tam giác nhỏ có chung BE và đề đã cho \(BA=BD\). Hãy tìm góc xen giữa hai cạnh đó ở B.</p></div>
      <p>Vì BE là phân giác của góc ABC và D nằm trên BC, \(\angle ABE=\angle DBE\). Kết hợp \(BA=BD\) và BE chung, theo cạnh – góc – cạnh ta có <strong>\(\triangle ABE=\triangle DBE\)</strong>. Ghép đúng đỉnh: A ứng với D, B với B, E với E.</p>
      <h4>2) Dùng hai tam giác vuông có cùng góc tại C</h4>
      <p>Từ hai tam giác bằng nhau, \(\angle BDE=\angle BAE=90^\circ\), vì E nằm trên AC và \(BA\perp AC\). Hai tia DB và DC đối nhau, nên \(\angle CDE=180^\circ-90^\circ=90^\circ\).</p>
      <p>Vì CD nằm trên tia CB và CE nằm trên tia CA, \(\angle DCE=\angle BCA\). Trong tam giác vuông CDE, \(\angle CED=90^\circ-\angle DCE\); trong tam giác vuông ABC, \(\angle CBA=90^\circ-\angle BCA\). Vì cùng phụ với một góc nên <strong>\(\angle CED=\angle CBA\)</strong>.</p>
    </section>

    <section>
      <h3>Câu IV(3) · Hai tia phân giác của cùng một góc phải trùng nhau</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> H là trung điểm của AD nên \(AH=DH\). Ghép hai tam giác có cạnh chung BH để chứng minh BH cũng chia đôi góc tại B. Không lấy việc H nằm trên BE từ hình vẽ.</p></div>
      <p>Xét hai tam giác ABH và DBH: \(AB=DB\), \(AH=DH\), BH chung. Theo cạnh – cạnh – cạnh, \(\triangle ABH=\triangle DBH\), nên \(\angle ABH=\angle DBH\).</p>
      <p>H nằm giữa A và D, nên tia BH ở trong góc ABD. Hai góc vừa chứng minh bằng nhau cho thấy BH là phân giác của góc ABD. Nhưng tia BD trùng tia BC, nên đó chính là góc ABC. Tia BE đã là phân giác của góc này; bởi tia phân giác là duy nhất, BH và BE trùng nhau. Vậy <strong>B, H, E thẳng hàng</strong>.</p>
      <p><strong>Cách khác để kiểm tra:</strong> Từ ý 1 có \(EA=ED\), còn \(BA=BD\) theo đề. Vậy B và E cùng nằm trên đường trung trực của AD; H là trung điểm AD nên cũng nằm trên đường thẳng đó.</p>
    </section>

    <section>
      <h3>Câu V · Tính số vở lớn nhất mà không vượt giới hạn</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Giới hạn áp dụng cho <em>cả chiếc cặp sau khi thêm vở</em>. Trừ 3,5 kg khỏi giới hạn rồi đổi phần còn lại sang gam để chia cho 160.</p></div>
      <p>Theo đề, cặp không vượt quá \(46\cdot10\%=4{,}6\) kg. Khối lượng có thể thêm là \(4{,}6-3{,}5=1{,}1\) kg, tức 1100 g.</p>
      <p>Với n quyển vở, cần \(160n\le1100\). So sánh hai số nguyên gần giới hạn:</p>
      <ul>
        <li>6 quyển nặng \(960\) g, không vượt 1100 g. Cặp nặng tổng cộng \(3500+960=4460\) g.</li>
        <li>7 quyển nặng \(1120\) g, đã vượt 1100 g. Cặp nặng \(4620\) g, vượt giới hạn 4600 g.</li>
      </ul>
      <p>Vậy Việt mang thêm được <strong>nhiều nhất 6 quyển vở</strong>. Đây là chọn số nguyên không vượt giới hạn, không phải làm tròn lên.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \(2x^2-\frac92=0\).</li>
        <li>Giữ hình Câu IV. Nếu góc BCA bằng \(36^\circ\), góc CED bằng bao nhiêu?</li>
        <li>Giữ giới hạn 4,6 kg và mỗi quyển vở 160 g, nhưng cặp ban đầu nặng 3,3 kg. Mang thêm được nhiều nhất bao nhiêu quyển?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(x^2=\frac94\) nên \(x=\frac32\) hoặc \(x=-\frac32\).</li>
          <li>Tam giác CDE vuông tại D, góc DCE bằng góc BCA, nên \(\angle CED=90^\circ-36^\circ=54^\circ\).</li>
          <li>Còn 1300 g. Tám quyển nặng 1280 g, chín quyển nặng 1440 g. Vậy tối đa 8 quyển.</li>
        </ol>
      </details>
    </section>
  `;
}
