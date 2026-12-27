// Đề cuối kỳ I THCS Lê Ngọc Hân, Toán 7. Đề ở trang 1–2, hướng dẫn chấm từ trang 3.
function g7LeNgocHanWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Lê Ngọc Hân</h2>
    <p>Hãy làm đề trước, rồi thử viết bước tiếp theo trước khi đọc lời giải. Khi đối chiếu hướng dẫn chấm gốc, lưu ý dấu trừ trong Bài 1(c) và lý do chọn trường hợp bằng nhau ở Bài 4.2.</p>

    <section>
      <h3>Trắc nghiệm · Câu 1–4</h3>
      <ol>
        <li><strong>D.</strong> \(\sqrt{16}=4\) vì \(4^2=16\) và \(4\ge0\). Hai số \(\pm4\) đều là nghiệm của \(x^2=16\), nhưng căn bậc hai số học chỉ lấy giá trị không âm.</li>
        <li><strong>B.</strong> Giảm 10% nghĩa là trả 90% giá niêm yết. Giá mới là \(12\cdot0{,}9=10{,}8\) triệu đồng. \(1{,}2\) triệu là số tiền được giảm, không phải giá mới.</li>
        <li><strong>B.</strong> Đổi \(1{,}4\) km thành \(1400\) m, rồi chia cho 3200 bước: \(1400:3200=0{,}4375\) m. Giữ đến hàng phần trăm và xét chữ số 7 ở hàng phần nghìn, được \(0{,}44\) m.</li>
        <li><strong>C.</strong> \(y=0{,}5x\) có dạng \(y=kx\) với \(k=0{,}5\). Nếu biểu diễn ngược lại thì \(x=2y\), không phải \(x=0{,}5y\).</li>
      </ol>
    </section>

    <section>
      <h3>Trắc nghiệm · Câu 5–8</h3>
      <ol start="5">
        <li><strong>B.</strong> Tam giác vuông tại A nên \(\angle B=180^\circ-90^\circ-50^\circ=40^\circ\). Hai góc nhọn cộng đúng \(90^\circ\).</li>
        <li><strong>B.</strong> Trong một tam giác, cạnh lớn hơn đối diện góc lớn hơn. Cạnh NP đối diện M, PM đối diện N, MN đối diện P; vì thế \(\widehat M&gt;\widehat N&gt;\widehat P\).</li>
        <li><strong>A.</strong> Góc A xen giữa AB và AC; góc M xen giữa MP và MN. Đã có \(AC=MN\), nên cần \(AB=MP\) để áp dụng cạnh – góc – cạnh.</li>
        <li><strong>D.</strong> Đọc các vạch dấu: \(AC=DB\), \(CH=BH\), \(AH=DH\). Do đó A ứng với D, C ứng với B, H ứng với H. Viết đúng thứ tự là \(\triangle ACH=\triangle DBH\).</li>
      </ol>
    </section>

    <section>
      <h3>Bài 1 · Tính đúng thứ tự và giữ dấu trừ</h3>
      <h4>a) Tính phép chia và phép nhân trước</h4>
      <p>Chia cho \(-\frac2{27}\) là nhân với \(-\frac{27}{2}\), nên \(\frac19:\left(-\frac2{27}\right)=-\frac32\). Mặt khác, \(\frac14\cdot6=\frac32\). Vậy kết quả là \(-\frac32-\frac32=\boxed{-3}\).</p>
      <h4>b) Đổi phép chia thành nhân để có thừa số chung</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Số nghịch đảo của \(\frac{13}{11}\) là \(\frac{11}{13}\). Sau khi đổi phép chia, cả hai tích có cùng thừa số \(\frac{59}{9}\).</p></div>
      \[\begin{aligned}&\frac{59}{9}\left(-\frac2{13}-\frac{11}{13}\right)\\&=\frac{59}{9}\left(-\frac{13}{13}\right)\\&=\frac{59}{9}(-1)=-\frac{59}{9}.\end{aligned}\]
      <p>Trong ngoặc hai phân số cùng mẫu 13. Dòng đặt thừa số chung trong hướng dẫn chấm ghi nhầm mẫu 11 ở phân số thứ nhất; kết quả cuối \(-59/9\) vẫn đúng.</p>
      <h4>c) Tính riêng hai phần rồi trừ</h4>
      <p><strong>Phần thứ nhất:</strong> \(-3^2=-(3^2)=-9\), \(\sqrt9=3\) và \(\left(-\frac37\right)^0=1\). Vì thế \(\frac{-3^2}{\sqrt9}\cdot\left(-\frac37\right)^0=-3\).</p>
      <p><strong>Phần bị trừ:</strong> \(15^{13}:15^{12}=15\); \(|-15+12{,}5|=|-2{,}5|=2{,}5\). Chia tiếp được \(15:2{,}5=6\).</p>
      <p class="note"><strong>Đối chiếu hướng dẫn chấm:</strong> Hai phần riêng là \(-3\) và 6, nhưng giữa chúng là dấu <em>trừ</em>. Kết quả theo đề in là <strong>\(-3-6=-9\)</strong>, không phải 3.</p>
    </section>

    <section>
      <h3>Bài 2 · Cô lập phần chứa x rồi thử lại</h3>
      <h4>a) Trừ hằng số rồi chia cho hệ số</h4>
      <p>Từ \(0{,}2x+1{,}6=-2\), trừ \(1{,}6\) ở hai vế được \(0{,}2x=-3{,}6\), rồi chia cho \(0{,}2\) được <strong>\(x=-18\)</strong>. Thử lại: \(0{,}2(-18)+1{,}6=-3{,}6+1{,}6=-2\).</p>
      <h4>b) Rút gọn vế phải trước khi khử mẫu</h4>
      <p>\(3{,}5:4{,}2=35:42=\frac56\). Nhân hai vế với 3 được \(2x-1=\frac52\); cộng 1 được \(2x=\frac72\). Vậy <strong>\(x=\frac74\)</strong>. Thay lại: \((2\cdot\tfrac74-1):3=\tfrac56\).</p>
      <h4>c) Đổi căn, lũy thừa và hỗn số về phân số</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> \(\sqrt{4/25}=\frac25\), \(\left(-\frac12\right)^2=\frac14\) và \(1\frac15=\frac65\). Khi đó gom các hạng tử chứa x về một vế.</p></div>
      <p>Từ \(-\frac25+\frac25x=\frac14+\frac65x\) suy ra:</p>
      \[\left(\frac25-\frac65\right)x=\frac14+\frac25=\frac{13}{20}.\]
      <p>Chia cho \(-\frac45\) được <strong>\(x=-\frac{13}{16}\)</strong>. Thử lại: vế trái \(-\frac25-\frac{13}{40}=-\frac{29}{40}\); vế phải \(\frac14-\frac{39}{40}=-\frac{29}{40}\).</p>
    </section>

    <section>
      <h3>Bài 3 · Chia 870 m² theo tỉ lệ 15 : 13 : 2</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tỉ lệ cho số phần của mỗi khu. Tổng 870 m² ứng với \(15+13+2\) phần, không phải 3 phần bằng nhau.</p></div>
      <p>Đặt diện tích khu trồng cây, khu chăn nuôi và lối đi lần lượt là \(15k,13k,2k\). Ta có \(30k=870\), nên mỗi phần là \(k=29\) m².</p>
      <p>Vậy diện tích lần lượt là <strong>435 m², 377 m² và 58 m²</strong>. Kiểm tra: \(435+377+58=870\); chia từng diện tích cho 29 được đúng \(15:13:2\).</p>
    </section>

    <section>
      <h3>Bài 4.1 · So sánh cạnh bằng góc đối diện</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 284 171" role="img" aria-label="Tam giác ABD có góc tại B là 75 độ và góc tại A là 55 độ. Cạnh BD đối diện góc A; AD đối diện góc B">
          <path d="M77 149 207 149" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M77 149 113 15" fill="none" stroke="#096f70" stroke-width="2.5"/>
          <path d="M113 15 207 149" fill="none" stroke="#9b451c" stroke-width="2.5"/>
          <path d="M99 149A22 22 0 0 0 82.7 127.7 M185 149A22 22 0 0 1 194.4 131" fill="none" stroke="#334d5b" stroke-width="1.5"/>
          <g font-size="14" fill="#183541">
            <text x="96" y="19">D</text><text x="63" y="161">B</text><text x="209" y="161">A</text>
            <text x="96" y="137">75°</text><text x="160" y="138">55°</text>
          </g>
        </svg>
        <figcaption>Muốn so sánh BD và AD, nhìn sang hai góc đối diện, lần lượt là BAD và ABD.</figcaption>
      </figure>
      <p>Trong tam giác ABD, \(\angle BAD=55^\circ&lt;75^\circ=\angle ABD\). Cạnh đối diện góc nhỏ hơn ngắn hơn, nên \(BD&lt;AD\). Vậy <strong>bến B gần đảo D hơn</strong>. Không so sánh theo góc nằm ngay cạnh quãng đường.</p>
    </section>

    <section>
      <h3>Bài 4.2(a–b) · Dùng tia phân giác và đường song song</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 228 181" role="img" aria-label="OA nằm trên Ox, OB nằm trên Oy. OE nằm trên phân giác Om, AE song song OB. Hai tam giác có chung OE">
          <path d="M40 160 63 29 M23 160H213 M45 51H204 M40 160 187 36 M151 160 170.3 51" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M40 160 59.3 51 170.3 51Z" fill="#096f70" fill-opacity=".12" stroke="#096f70" stroke-width="1.8"/>
          <path d="M65 160A25 25 0 0 0 59.2 143.9A25 25 0 0 0 44.3 135.4" fill="none" stroke="#9b451c" stroke-width="1.6"/>
          <g font-size="14" fill="#183541">
            <text x="25" y="176">O</text><text x="47" y="45">A</text><text x="148" y="176">B</text><text x="175" y="47">E</text>
            <text x="65" y="30">x</text><text x="215" y="165">y</text><text x="191" y="38">m</text>
          </g>
          <g fill="#183541"><circle cx="40" cy="160" r="2.5"/><circle cx="59.3" cy="51" r="2.5"/><circle cx="151" cy="160" r="2.5"/><circle cx="170.3" cy="51" r="2.5"/></g>
        </svg>
        <figcaption>Vẽ E ở giao điểm của Om với đường qua A song song Oy; B được thêm ở ý b. Nét đậm làm nổi tam giác AOE.</figcaption>
      </figure>
      <p><strong>Giả thiết:</strong> \(\angle xOy=80^\circ\), Om là tia phân giác, \(A\in Ox\), \(E\in Om\), \(AE\parallel Oy\); ở ý b lấy \(B\in Oy\) sao cho \(OA=OB\). <strong>Cần tìm:</strong> Ba góc của tam giác AOE và chứng minh \(\triangle AOE=\triangle BOE\).</p>
      <h4>a) Tính góc ở O trước, rồi chuyển sang góc ở E</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Tia OE chia góc xOy thành hai góc \(40^\circ\). Để chuyển một góc \(40^\circ\) lên E, dùng OE làm đường cắt hai đường song song.</p></div>
      <p>\(\angle AOE=\angle EOy=40^\circ\). Vì \(AE\parallel Oy\), góc AEO và EOy là hai góc so le trong, nên \(\angle AEO=40^\circ\). Tổng ba góc cho \(\angle OAE=180^\circ-40^\circ-40^\circ=100^\circ\).</p>
      <p>Vậy các góc ở <strong>A, O, E</strong> lần lượt là <strong>\(100^\circ,40^\circ,40^\circ\)</strong>.</p>
      <h4>b) Chọn góc xen giữa hai cạnh đã biết</h4>
      <p>Hai tam giác AOE và BOE có \(OA=OB\), cạnh OE chung và \(\angle AOE=\angle BOE\) vì OE là tia phân giác. Hai góc này <em>bằng nhau</em>, không phải cùng một góc. Theo cạnh – góc – cạnh, <strong>\(\triangle AOE=\triangle BOE\)</strong>. Suy ra \(\angle BEO=\angle AEO=40^\circ\), dùng được ở ý c.</p>
    </section>

    <section>
      <h3>Bài 4.2(c) · Hai tam giác bằng nhau tạo hai tia đối</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 228 181" role="img" aria-label="I nằm ở giao điểm của AB và OE. M trên OA, N trên BE, ở hai phía của AB. Đường MN qua I là điều cần chứng minh">
          <path d="M40 160 59.3 51 170.3 51 151 160Z M40 160 170.3 51 M59.3 51 151 160" fill="none" stroke="#334d5b" stroke-width="2"/>
          <path d="M48.3 113.1 105.15 105.5 162 97.9" fill="none" stroke="#096f70" stroke-width="2.5" stroke-dasharray="5 3"/>
          <g font-size="14" fill="#183541">
            <text x="26" y="175">O</text><text x="47" y="44">A</text><text x="149" y="175">B</text><text x="175" y="47">E</text>
            <text x="102" y="123">I</text><text x="31" y="114">M</text><text x="169" y="100">N</text>
          </g>
          <g fill="#183541"><circle cx="40" cy="160" r="2.5"/><circle cx="59.3" cy="51" r="2.5"/><circle cx="151" cy="160" r="2.5"/><circle cx="170.3" cy="51" r="2.5"/><circle cx="105.15" cy="105.5" r="2.5"/><circle cx="48.3" cy="113.1" r="2.5"/><circle cx="162" cy="97.9" r="2.5"/></g>
        </svg>
        <figcaption>Nét đứt biểu thị kết luận cần chứng minh, không phải dữ kiện. I là giao điểm của AB và Om, có trước khi nối M với N.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Để chứng minh M, I, N thẳng hàng, hãy chứng minh IM và IN đối nhau. Hai tam giác MAI và NBI cho ta cặp góc cần so sánh tại I.</p></div>
      <p><strong>Bước 1. Tìm hai cạnh bằng nhau trên AB.</strong> Vì Om cắt đoạn AB tại I, hai tam giác AOI và BOI có \(OA=OB\), OI chung và \(\angle AOI=\angle BOI\). Chúng bằng nhau theo cạnh – góc – cạnh, nên \(AI=BI\).</p>
      <p><strong>Bước 2. Tìm góc xen giữa.</strong> Góc \(AOE=40^\circ\) bằng góc \(BEO\) từ ý b. Hai góc này so le trong theo đường cắt OE, nên \(OA\parallel BE\). Nếu \(M=A\) thì \(AM=BN=0\), suy ra \(N=B\) và kết luận có ngay. Nếu \(M\ne A\), góc MAI và NBI là hai góc so le trong qua AB, nên bằng nhau.</p>
      <p><strong>Bước 3. Áp dụng cạnh – góc – cạnh.</strong> Ta có \(AM=BN\) theo giả thiết, \(AI=BI\) và \(\angle MAI=\angle NBI\). Vậy \(\triangle MAI=\triangle NBI\), suy ra \(\angle MIA=\angle NIB\).</p>
      <p><strong>Bước 4. Kiểm tra hai tia khác phía.</strong> E nằm sau I trên tia Om: đường qua A song song OB không đi qua phần trong tam giác OAB, còn tia Om đi trong tam giác cho tới khi cắt AB tại I. Do đó O và E khác phía đối với AB; trong trường hợp \(M\ne A\), M và N cũng khác phía. Tia đối của IM nằm về phía N và tạo với IB góc bằng \(\angle MIA\). Vì \(\angle NIB=\angle MIA\) và IN ở đúng phía đó, IN chính là tia đối của IM. Vậy <strong>M, I, N thẳng hàng</strong>.</p>
    </section>

    <section>
      <h3>Bài 5 · Kiểm tra tổng trước khi dùng dãy tỉ số</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt ba tỉ số bằng k, rồi nhân với ba mẫu. Cộng các đẳng thức mới sẽ xuất hiện \(S=x+y+z\) ở cả hai vế. Không chia cho S trước khi xét trường hợp S bằng 0.</p></div>
      <p>Ta có \(2z-y=kx\), \(2x-z=ky\), \(2y-x=kz\). Cộng cả ba được \(S=kS\).</p>
      <h4>Trường hợp 1: S khác 0</h4>
      <p>Khi đó \(k=1\). Hai đẳng thức đầu cho \(2z=x+y\) và \(2x=y+z\). Lấy đẳng thức thứ nhất trừ đẳng thức thứ hai, được \(2(z-x)=x-z\), nên \(z=x\). Thay vào \(2z=x+y\) được \(y=x\). Cả ba số bằng nhau và khác 0, nên mỗi phân số trong A bằng 2. Do đó <strong>\(A=6\)</strong>.</p>
      <h4>Trường hợp 2: S bằng 0</h4>
      <p>Khi \(x+y+z=0\), ta có \(2z-y=3z+x\), \(2x-z=3x+y\), \(2y-x=3y+z\). Thay vào dãy tỉ số, bỏ cùng số 1 rồi chia cho 3, thu được:</p>
      \[\frac zx=\frac xy=\frac yz=r.\]
      <p>Nhân ba tỉ số: \(r^3=\frac zx\cdot\frac xy\cdot\frac yz=1\), nên \(r=1\). Suy ra \(x=y=z\); kết hợp \(S=0\) cho \(x=y=z=0\), trái giả thiết. Vì thế trường hợp này không tạo thêm giá trị của A.</p>
      <p><strong>Thử lại:</strong> \(x=y=z=1\) thỏa cả ba tỉ số và cho \(A=2+2+2=6\), nên giá trị tìm được thực sự đạt được.</p>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tính \(\frac15:\left(-\frac2{15}\right)-\frac34\cdot2\). Hai hạng tử cuối cùng mang dấu gì?</li>
        <li>Giữ hình Bài 4.2 nhưng đổi góc xOy thành \(100^\circ\). Tính ba góc của tam giác AOE.</li>
        <li>Ba số khác 0 có \(\frac zx=\frac xy=\frac yz\). Giải thích vì sao cả ba số phải bằng nhau.</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Thương thứ nhất bằng \(-\frac32\); tích \(\frac34\cdot2\) bằng \(\frac32\) nhưng có dấu trừ trước tích. Hai hạng tử đều âm, tổng bằng \(-3\).</li>
          <li>Phân giác cho góc AOE bằng \(50^\circ\); góc AEO bằng \(50^\circ\) theo so le trong. Góc OAE bằng \(180^\circ-2\cdot50^\circ=80^\circ\).</li>
          <li>Gọi tỉ số chung là r. Tích ba phân số bằng 1, nên \(r^3=1\) và \(r=1\). Từ đó \(z=x=y\).</li>
        </ol>
      </details>
    </section>
  `;
}
