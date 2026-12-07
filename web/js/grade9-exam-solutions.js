// Đề Newton – Pascal: lời giải dùng như một bài học. Chỉ hiển thị sau ảnh đề.
function g9NewtonPascalWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · Newton – Pascal</h2>
    <p>Làm đề trước khi mở phần này. Khi chữa, đọc <strong>Bắt đầu từ đâu?</strong>, rồi thử tự viết dòng tiếp theo. Nếu kết quả khác, tìm dòng đầu tiên em làm khác và nói rõ phép biến đổi nào cần xem lại.</p>

    <section>
      <h3>Câu I.a · Thay đúng giá trị của căn bậc hai</h3>
      <p>Giá trị \(x=25\) thỏa \(x\ge0,\ x\ne9\). Căn bậc hai số học là \(\sqrt{25}=5\), không phải 25 hay \(-5\):</p>
      \[Q(25)=\frac{5-3}{2}=1.\]
    </section>

    <section>
      <h3>Câu I.b · Quy đồng P rồi mới nhân với Q</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Nhìn hai mẫu \(\sqrt{x}-3\) và \(x-9\). Đặt \(t=\sqrt{x}\), ta thấy mẫu thứ hai là \(t^2-9=(t-3)(t+3)\). Mẫu đầu chỉ thiếu \(t+3\).</p></div>
      <p><strong>Bước 1. Ghi điều kiện và quy đồng.</strong> \(t\ge0,\ t\ne3\). Nhân cả tử và mẫu của phân thức đầu với \(t+3\):</p>
      \[P=\frac{t+3}{(t-3)(t+3)}+\frac{t+15}{(t-3)(t+3)}=\frac{2(t+9)}{(t-3)(t+3)}.\]
      <p><strong>Bước 2. Nhân với Q rồi khử nhân tử.</strong> \(Q=(t-3)/2\). Vì \(t-3\ne0\), được khử nó trong tích:</p>
      \[M=\frac{2(t+9)}{(t-3)(t+3)}\cdot\frac{t-3}{2}=\frac{t+9}{t+3}=\frac{\sqrt{x}+9}{\sqrt{x}+3}.\]
      <p><strong>Tự kiểm tra:</strong> Với \(x=25\), đề gốc cho \(P=1/2+20/16=7/4\) và \(Q=1\); biểu thức mới cũng cho \(M=14/8=7/4\). Không nhận lại \(x=9\) chỉ vì mẫu đã được khử.</p>
    </section>

    <section>
      <h3>Câu I.c · Tách phần cố định để thấy giá trị lớn nhất</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Trong \((t+9)/(t+3)\), cả tử và mẫu đều thay đổi. Viết \(t+9=(t+3)+6\) để chỉ còn mẫu của một phân thức thay đổi.</p></div>
      <p>Ta có \(M=1+6/(t+3)\). Tử 6 cố định và dương; mẫu càng lớn thì phân thức càng nhỏ. Vì \(t\ge0\), mẫu nhỏ nhất là 3, nên:</p>
      \[M=1+\frac{6}{t+3}\le1+\frac63=3.\]
      <p>Dấu bằng đạt khi \(t=0\), tức \(x=0\), được phép theo điều kiện. Vậy <strong>giá trị lớn nhất là 3 tại x = 0</strong>. Với bài cực trị, chứng minh có cận chưa đủ: phải nêu giá trị thật sự đạt cận.</p>
    </section>

    <section>
      <h3>Câu II.a · Thay tham số rồi tìm hai nhân tử</h3>
      <p><strong>Bước 1. Thay m = 5 vào cả hai vị trí.</strong> Hệ số x là \(2(5-3)=4\); hằng số là \(-2\cdot5+5=-5\). Phương trình trở thành \(x^2+4x-5=0\).</p>
      <p><strong>Bước 2. Tìm hai số có tổng 4 và tích −5.</strong> Đó là \(-1\) và 5, nên \(x^2+4x-5=(x-1)(x+5)\). Tích bằng 0 khi ít nhất một thừa số bằng 0. Vậy <strong>\(x=1\) hoặc \(x=-5\)</strong>.</p>
    </section>

    <section>
      <h3>Câu II.b · Nghiệm kép tương ứng với biệt thức bằng 0</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hệ số \(x^2\) luôn bằng 1, nên không cần tách trường hợp phương trình mất bậc. Hệ số x có sẵn thừa số 2; dùng biệt thức thu gọn để tính ngắn hơn.</p></div>
      <p><strong>Bước 1. Xác định đúng hệ số.</strong> \(a=1\), \(b'=m-3\), \(c=5-2m\). Phương trình có nghiệm kép đúng khi \(\Delta'=0\):</p>
      \[\begin{aligned}
      \Delta'&=(m-3)^2-(5-2m)\\
             &=m^2-6m+9-5+2m\\
             &=m^2-4m+4=(m-2)^2.
      \end{aligned}\]
      <p><strong>Bước 2. Cho bình phương bằng 0 và thử lại.</strong> Chỉ có \(m=2\). Khi đó phương trình trở thành \(x^2-2x+1=(x-1)^2=0\), đúng là có nghiệm kép \(x=1\). Đề hỏi giá trị tham số, nên đáp số là <strong>m = 2</strong>.</p>
    </section>

    <section>
      <h3>Câu III.1 · Tách tổng số đơn khỏi tổng thời gian</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 70 là số đơn; 8 giờ là thời gian. Viết mỗi dữ kiện thành một phương trình. Vì thời gian một đơn tính theo phút, đổi \(8\cdot60=480\) phút trước.</p></div>
      <p><strong>Bước 1. Đặt ẩn và lập hệ.</strong> Gọi \(a,b\) lần lượt là số đơn của ứng dụng A và B, nguyên không âm. Theo mô hình đề bài, thời gian giao tương ứng là \(6a\) và \(9b\) phút:</p>
      \[\begin{cases}a+b=70,\\6a+9b=480.\end{cases}\]
      <p><strong>Bước 2. Khử a.</strong> Nhân phương trình đầu với 6, được \(6a+6b=420\); trừ khỏi phương trình thời gian, còn \(3b=60\). Hiểu theo lời văn: nếu cả 70 đơn đều giao trong 6 phút/đơn thì chỉ mất 420 phút. Mỗi đơn B thêm 3 phút, nên 60 phút thêm ứng với 20 đơn B.</p>
      <p><strong>Bước 3. Trả lời và thử.</strong> \(b=20\), \(a=50\). Kiểm tra \(50+20=70\) và \(6\cdot50+9\cdot20=480\). Vậy <strong>A có 50 đơn, B có 20 đơn</strong>.</p>
    </section>

    <section>
      <h3>Câu III.2 · Mua nhiều nhất nhưng không vượt ngân sách</h3>
      <p><strong>Bước 1. Tính giá phải trả.</strong> Giảm 20% hóa đơn nghĩa là trả 80% giá gốc. Vì các hộp cùng giá, sau giảm mỗi hộp tính tương đương \(35\,000\cdot0{,}8=28\,000\) đồng.</p>
      <p><strong>Bước 2. Dịch “không quá ngân sách” thành bất phương trình.</strong> Gọi \(n\) là số hộp nguyên không âm. Ta cần:</p>
      \[28\,000n\le500\,000\quad\Rightarrow\quad n\le\frac{125}{7}\approx17{,}86.\]
      <p><strong>Bước 3. Chọn số nguyên lớn nhất không vượt mốc.</strong> 17 hộp giá 476 000 đồng; 18 hộp giá 504 000 đồng, vượt ngân sách. Vì vậy mua được nhiều nhất <strong>17 hộp</strong>. Không làm tròn lên 18 dù 17,86 gần 18 hơn.</p>
    </section>

    <section>
      <h3>Câu IV.1 · Tìm bán kính khăn rồi mới tính diện tích và tiền</h3>
      ${g9SolutionFigure("newtonTablecloth", "OU là bán kính bàn 0,7 m; UV là phần khăn rủ 0,15 m. Câu hỏi tính diện tích cả khăn, tức toàn bộ hình tròn bán kính OV.")}
      <h4>a) Thống nhất đơn vị trước khi cộng</h4>
      <p>Đường kính bàn \(1{,}4\) m cho bán kính \(0{,}7\) m. Phần khăn rủ 15 cm bằng \(0{,}15\) m. Khi trải phẳng, phần rủ làm tăng bán kính thêm đúng đoạn này. Vậy bán kính khăn là \(0{,}7+0{,}15=0{,}85\) m, và diện tích cả khăn là:</p>
      \[S=\pi(0{,}85)^2=0{,}7225\pi\;\text{m}^2\approx2{,}27\;\text{m}^2.\]
      <p>Không trừ diện tích bàn: câu hỏi cần diện tích <em>cả khăn</em>, không chỉ phần rủ.</p>
      <h4>b) Giữ giá trị chưa làm tròn để tính giá tiền</h4>
      <p>Lấy diện tích nhân với 45 000 đồng/m², rồi mới làm tròn đến đồng:</p>
      \[45\,000\cdot0{,}7225\pi=32\,512{,}5\pi\approx102\,141{,}03\text{ đồng}.\]
      <p>Vậy cần trả <strong>102 141 đồng</strong>. Số \(2{,}27\) là đáp số đã làm tròn của ý a; dùng lại nó sẽ làm sai lệch kết quả tới hàng đơn vị.</p>
    </section>

    <section>
      <h3>Câu IV.2 · Tách hình lớn thành các tam giác nhỏ</h3>
      <h4>a) Tìm đường kính của đường tròn qua A, C, M, O</h4>
      ${g9SolutionFigure("newtonCyclic", "Hai góc vuông tại A và M cùng nhìn đoạn OC. Đường tròn nét đứt có đường kính OC, khác với đường tròn tâm O ban đầu.")}
      <p>CA và CM là hai tiếp tuyến tại A, M. Bán kính vuông góc tiếp tuyến nên \(\angle OAC=\angle OMC=90^\circ\). Cả A và M nhìn đoạn OC dưới góc vuông, vì vậy cùng thuộc đường tròn đường kính OC. Hai đầu C và O cũng thuộc đường tròn này, nên tứ giác ACMO nội tiếp.</p>
      <h4>b) Hai hệ thức tích, hai cách chọn tam giác đồng dạng</h4>
      ${g9SolutionFigure("newtonSecants", "P nằm ở giao điểm của hai đường: AB đi qua A và O, tiếp tuyến CD đi qua C và M. Để chứng minh hai tích, lần theo hai tia từ P và đánh dấu hai cạnh song song AC, BD.")}
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Muốn chứng minh \(PA\cdot PO=PC\cdot PM\), thử viết thành \(PA/PM=PC/PO\). Hãy tìm hai tam giác có các cạnh đó và chung góc ở P.</p></div>
      <p><strong>Tích thứ nhất.</strong> Xét \(\triangle PAC\) và \(\triangle PMO\). Góc tại A vuông vì PA nằm trên AB và AC là tiếp tuyến tại A; góc tại M vuông vì PM là đường tiếp tuyến tại M. Hai tam giác có cùng góc tại P trên hai đường cắt nhau. Vì vậy \(\triangle PAC\sim\triangle PMO\) theo thứ tự \(P\leftrightarrow P,\ A\leftrightarrow M,\ C\leftrightarrow O\):</p>
      \[\frac{PA}{PM}=\frac{PC}{PO}\quad\Rightarrow\quad PA\cdot PO=PC\cdot PM.\]
      <p><strong>Tích thứ hai.</strong> Viết lại mục tiêu thành \(PC/PD=CM/DM\). Vì AC và BD cùng vuông góc AB, chúng song song. Hai tam giác PCA, PDB đồng dạng (góc P chung, hai cạnh tương ứng AC và BD song song). Từ đó:</p>
      \[\frac{PC}{PD}=\frac{AC}{BD}=\frac{CM}{DM}.\]
      <p>Đẳng thức cuối dùng \(AC=CM\) (hai tiếp tuyến từ C) và \(BD=DM\) (hai tiếp tuyến từ D). Nhân chéo được <strong>\(CM\cdot DP=CP\cdot DM\)</strong>.</p>
      <h4>c) Từ hai trung điểm đến ba điểm thẳng hàng</h4>
      ${g9SolutionFigure("newton", "A, C, F thẳng hàng; B, D, E thẳng hàng. Khi biết C và D là trung điểm, AF và BE gấp đôi hai đoạn tương ứng AC, BD.")}
      <p><strong>Bước 1. Chứng minh C là trung điểm AF.</strong> Do AB là đường kính, \(AM\perp BM\). F nằm trên đường BM, nên tam giác AMF vuông tại M. Trung điểm cạnh huyền AF cách đều A và M. C cũng nằm trên đường AF và \(CA=CM\), nên C là chính trung điểm đó (đường trung trực AM cắt AF ở một điểm). Vì vậy \(AF=2AC\).</p>
      <p><strong>Bước 2. Lặp lại cho D.</strong> E nằm trên AM và BD. Tam giác BME vuông tại M; D nằm trên cạnh BE và \(DB=DM\). Vậy D là trung điểm BE, nên \(BE=2BD\).</p>
      <p><strong>Bước 3. Dùng kết quả ý b, rồi so hướng từ P.</strong> Hai tam giác PCA, PDB ở ý b cho \(AC/BD=PA/PB\). Suy ra:</p>
      \[\frac{AF}{BE}=\frac{2AC}{2BD}=\frac{PA}{PB}.\]
      <p>Hai tam giác PAF và PBE vuông tại A và B có hai cặp cạnh góc vuông tỉ lệ nên đồng dạng. Do P nằm ngoài đoạn AB, PA và PB là cùng một tia. F và E nằm cùng phía đối với AB; từ P hai tia PF và PE tạo cùng góc với tia PA trên cùng phía, nên trùng nhau. Vậy <strong>E, F, P thẳng hàng</strong>.</p>
      <div class="warn"><p><strong>Lưu ý cấu hình:</strong> Nếu M là trung điểm cung AB thì CD song song AB và không có giao điểm P. Hai ý b và c xét trường hợp P tồn tại; hình minh họa P ở phía A, còn lập luận cũng đúng khi P ở phía B.</p></div>
    </section>

    <section>
      <h3>Câu V · Ghép hai yêu cầu để chứng minh chi phí nhỏ nhất</h3>
      <p><strong>Bước 1. Viết riêng sức chở người, sức chở hàng và chi phí.</strong> Gọi \(a,b\) là số xe A, B; chúng nguyên, \(0\le a\le10\) và \(0\le b\le9\). Đủ chỗ cho 28 người nghĩa là \(4a+2b\ge28\). Đủ chỗ cho 9 tấn nghĩa là \(0{,}6a+1{,}5b\ge9\). Chia điều kiện đầu cho 2 và điều kiện sau cho \(0{,}3\):</p>
      \[2a+b\ge14,\qquad 2a+5b\ge30.\]
      <p>Chi phí cần làm nhỏ nhất là \(C=4a+3b\) triệu đồng.</p>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Cả hai yêu cầu đều chứa \(2a\), nhưng hệ số của b khác nhau. Hãy nhân mỗi điều kiện với một số dương sao cho cộng lại được đúng biểu thức chi phí, rồi dùng hai vế phải để chặn chi phí.</p></div>
      <p><strong>Bước 2. Tìm hệ số nhân, không đoán.</strong> Gọi \(u,v\) là hệ số của điều kiện người và điều kiện hàng. Muốn có \(u(2a+b)+v(2a+5b)=4a+3b\), phải có \(u+v=2\) và \(u+5v=3\). Lấy hai phương trình trừ nhau: \(4v=1\), nên \(v=1/4\), \(u=7/4\). Cả hai đều dương, vì vậy nhân rồi cộng không làm đổi chiều:</p>
      \[C=\tfrac74(2a+b)+\tfrac14(2a+5b)\ge\tfrac74\cdot14+\tfrac14\cdot30=32.\]
      <p><strong>Bước 3. Kiểm tra cận 32 có đạt được hay không.</strong> Hai hệ số đều dương nên đạt dấu bằng khi cả hai yêu cầu vừa đủ. Trừ \(2a+b=14\) khỏi \(2a+5b=30\), được \(b=4\), rồi \(a=5\). Cả hai là số nguyên trong giới hạn. Kiểm tra: \(4\cdot5+2\cdot4=28\) người; \(0{,}6\cdot5+1{,}5\cdot4=9\) tấn.</p>
      <div class="memory"><p><strong>Kết luận:</strong> Thuê <strong>5 xe loại A và 4 xe loại B</strong>, chi phí nhỏ nhất <strong>32 triệu đồng</strong>. Nếu cặp ra từ dấu bằng không nguyên hoặc vượt số xe có sẵn, chỉ có cận dưới thôi chưa đủ để kết luận.</p></div>
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm giá trị lớn nhất của \(2+8/(t+4)\) với \(t\ge0\). Nêu cả giá trị t đạt được.</li>
        <li>Mỗi hộp giá 28 000 đồng, em có 200 000 đồng. Mua tối đa mấy hộp và vì sao không làm tròn lên?</li>
        <li>Nếu \(2a+b\ge10\) và \(2a+5b\ge18\), dùng lại hai hệ số trong Câu V để tìm cận dưới của \(4a+3b\).</li>
      </ol>
      <details class="check">
        <summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Mẫu dương nhỏ nhất là 4 tại \(t=0\), nên giá trị lớn nhất là \(2+8/4=4\).</li>
          <li>Mua 7 hộp vì hết 196 000 đồng; 8 hộp hết 224 000 đồng, vượt ngân sách.</li>
          <li>Nhân lần lượt với \(7/4\) và \(1/4\) rồi cộng, được \(4a+3b\ge(7\cdot10+18)/4=22\). Đây là cận dưới; muốn nói “nhỏ nhất” còn phải kiểm tra đạt cận theo các điều kiện của bài.</li>
        </ol>
      </details>
    </section>
  `;
}
