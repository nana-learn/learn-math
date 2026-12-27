// THCS Phú Diễn (Phân hiệu 2, Hà Nội) · Giữa kỳ I Toán 8 · 2026–2027.
function g8PhuDienWalkthrough() {
  return String.raw`
    <h2>Chữa đề từng bước · THCS Phú Diễn (Phân hiệu 2)</h2>
    <p>Làm đề trước rồi đối chiếu. Ở Bài 2.1(b), hãy thay nghiệm tìm được vào phương trình gốc để phát hiện dòng kết luận in nhầm. Ở Bài 4(c), góc vuông cần chứng minh xuất hiện sau khi dùng chung một trung điểm cho hai tam giác.</p>

    <section>
      <h3>Bài 1 · Thu gọn trước khi tìm bậc và tính tổng</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Với A, thay số và giữ ngoặc quanh \(-1\) khi bình phương. Với B, làm phép nhân và phép chia riêng rồi mới cộng.</p></div>
      <h4>a) Tính A tại \(x=-1\), \(y=2\)</h4>
      <p>Hạng tử \(x^2y\) cho \((-1)^2\cdot2=2\); hạng tử \(5xy\) cho \(5\cdot(-1)\cdot2=-10\). Còn hằng số \(-1\), nên <strong>\(A=2-10-1=-9\)</strong>.</p>
      <h4>b) Rút gọn B rồi xác định bậc</h4>
      <p>Phân phối được \(2xy(y+2)=2xy^2+4xy\). Chia riêng ba hạng tử trong ngoặc thứ hai cho \(3xy\):</p>
      \[\begin{aligned}
      3x^2y^2:(3xy)&=xy,\\
      -6x^2y^3:(3xy)&=-2xy^2,\\
      -12xy:(3xy)&=-4.
      \end{aligned}\]
      <p>Hai hạng tử \(2xy^2\) và \(-2xy^2\) triệt tiêu; \(4xy+xy=5xy\). Vậy <strong>\(B=5xy-4\)</strong>, có <strong>bậc 2</strong> vì hạng tử bậc cao nhất còn lại là \(5xy\), bậc \(1+1\). Nếu thay số vào phép chia ban đầu thì cần \(xy\ne0\).</p>
      <h4>c) Tính \(M=2A+B\)</h4>
      <p>Nhân 2 với <em>từng hạng tử</em> của A được \(2x^2y+10xy-2\). Cộng \(5xy-4\) rồi gộp:</p>
      \[M=\boxed{2x^2y+15xy-6}.\]
      <p>Kiểm tra tại \(x=-1\), \(y=2\): \(B=-14\), nên \(2A+B=2(-9)-14=-32\). Dạng thu gọn cũng cho \(4-30-6=-32\).</p>
    </section>

    <section>
      <h3>Bài 2 · Khai triển để tìm nghiệm và tách thừa số 5</h3>
      <h4>1a) Gom các hạng tử chứa x</h4>
      <p>Vế trái là \(15x+25+8x-12=23x+13\), vế phải là \(5x+6x+15=11x+15\). Trừ \(11x+13\) ở cả hai vế được \(12x=2\), nên <strong>\(x=\frac16\)</strong>. Thay vào hai vế đã thu gọn đều được \(\frac{101}{6}\).</p>
      <h4>1b) Dùng hiệu hai bình phương</h4>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hai nhị thức \(x-3\) và \(x+3\) chỉ khác dấu trước số 3. Dùng hiệu hai bình phương để tính tích, rồi nhớ đổi dấu cả \(x^2-9\) vì đang trừ tích này.</p></div>
      \[x^2+4x+4-(x^2-9)=4x+13.\]
      <p>Do đó \(4x+13=-3\), suy ra \(4x=-16\) và <strong>\(x=-4\)</strong>. Thay vào đề gốc: \((-2)^2-(-7)(-1)=4-7=-3\).</p>
      <p><strong>Đối chiếu hướng dẫn chấm:</strong> Bước \(x=-4\) là đúng; dòng cuối in nhầm \(x=-8\). Với \(x=-8\), vế trái bằng \(4(-8)+13=-19\), không bằng \(-3\).</p>
      <h4>2) Viết B thành 5 nhân với một số nguyên</h4>
      <p>Tách tích đầu thành \(2(n^2-3n+1)-n(n^2-3n+1)\). Hai phần này lần lượt cho \(2n^2-6n+2\) và \(-n^3+3n^2-n\). Còn \(n(n^2+12)=n^3+12n\), nên các hạng tử bậc ba triệt tiêu.</p>
      \[\begin{aligned}B&=5n^2+5n+10\\&=5(n^2+n+2).\end{aligned}\]
      <p>Với mọi số nguyên n, \(n^2+n+2\) là số nguyên. Vì vậy <strong>B chia hết cho 5</strong>. Chẳng hạn, \(n=0\) cho \(B=10\) trong cả đề gốc và dạng đã thu gọn.</p>
    </section>

    <section>
      <h3>Bài 3 · Tính tiền giảm theo số lượng từng món</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> 30 nghìn đồng là mức giảm cho <em>mỗi thùng</em> sữa; 15 nghìn đồng là cho <em>mỗi gói</em> ngũ cốc. Tính giá mới của một món trước khi nhân số lượng.</p></div>
      <p><strong>a)</strong> Một thùng sữa có giá \(x-30\), một gói ngũ cốc có giá \(y-15\), tính theo nghìn đồng. Hai thùng và ba gói có tổng giá:</p>
      \[\begin{aligned}
      A&=2(x-30)+3(y-15)\\
       &=\boxed{2x+3y-105}.
      \end{aligned}\]
      <p><strong>b)</strong> Với \(x=375\), \(y=90\), giá mới là 345 nghìn đồng một thùng và 75 nghìn đồng một gói. Tổng tiền là \(2\cdot345+3\cdot75=690+225=915\) nghìn đồng, tức <strong>915 000 đồng</strong>.</p>
      <p>Kiểm tra: giá niêm yết cả giỏ là \(2\cdot375+3\cdot90=1020\) nghìn đồng; mức giảm cả giỏ là \(2\cdot30+3\cdot15=105\) nghìn đồng. Hiệu vẫn là 915 nghìn đồng.</p>
    </section>

    <section>
      <h3>Bài 4(a–b) · Dùng cạnh đối của hình chữ nhật</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 240 173" role="img" aria-label="Tam giác ABC vuông tại A, có đường cao AH và hình chữ nhật AFHE. Trên đường thẳng FH, F nằm giữa M và H, FM bằng FH.">
          <path d="M110 144V100.8H167.6V144Z" fill="#d5eee5"/>
          <path d="M110 24V144H200Z M110 144 167.6 100.8V144 M52.4 100.8H167.6" fill="none" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M110 144 52.4 100.8 M167.6 144 110 100.8" fill="none" stroke="#096f70" stroke-width="1.5" stroke-dasharray="4 3"/>
          <path d="M110 136H118V144 M110 108.8H118V100.8 M159.6 144V136H167.6 M81.2 96.8V104.8 M138.8 96.8V104.8" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="104" y="162">A</text><text x="202" y="159">B</text><text x="103" y="16">C</text><text x="160" y="161">E</text><text x="96" y="96">F</text><text x="174" y="99">H</text><text x="36" y="99">M</text></g>
          <g fill="#183541"><circle cx="110" cy="144" r="2.3"/><circle cx="200" cy="144" r="2.3"/><circle cx="110" cy="24" r="2.3"/><circle cx="167.6" cy="144" r="2.3"/><circle cx="110" cy="100.8" r="2.3"/><circle cx="167.6" cy="100.8" r="2.3"/><circle cx="52.4" cy="100.8" r="2.3"/></g>
        </svg>
        <figcaption>Hình tô màu là AFHE. Hai đoạn FM và FH có cùng dấu gạch; M và H ở hai phía của F.</figcaption>
      </figure>
      <p><strong>a)</strong> \(\angle FAE=90^\circ\) vì ABC vuông tại A. \(\angle AFH=90^\circ\) vì \(HF\perp AC\), và \(\angle HEA=90^\circ\) vì \(HE\perp AB\). Tứ giác có ba góc vuông là hình chữ nhật, nên <strong>AFHE là hình chữ nhật</strong>.</p>
      <p><strong>b)</strong> Muốn chứng minh AEFM là hình bình hành, hãy xét hai cạnh đối AE và FM. Trong hình chữ nhật AFHE có \(AE\parallel FH\) và \(AE=FH\). Do F, H, M thẳng hàng và \(FM=FH\), ta có \(AE\parallel FM\) và \(AE=FM\). Vậy <strong>AEFM là hình bình hành</strong>.</p>
    </section>

    <section>
      <h3>Bài 4(c) · Chuyển trung tuyến từ tam giác AHD sang tam giác GHK</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 246 173" role="img" aria-label="Hình chữ nhật AKDG có hai đường chéo AD và GK cắt nhau ở O. H ở trên BC, AH vuông góc HD. Hai đoạn HG và HK là hai cạnh màu xanh cần chứng minh vuông góc.">
          <path d="M110 144H183.8V122.4H110Z" fill="#d5eee5"/>
          <path d="M110 24V144H200Z M110 122.4H183.8V144 M110 144 167.6 100.8" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M110 144 183.8 122.4 M110 122.4 183.8 144 M167.6 100.8 146.9 133.2" fill="none" stroke="#526a75" stroke-width="1.4" stroke-dasharray="3 2"/>
          <path d="M110 122.4 167.6 100.8 183.8 144" fill="none" stroke="#096f70" stroke-width="1.9"/>
          <path d="M162.8 104.4 166.4 109.2 171.2 105.6" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="103" y="161">A</text><text x="204" y="153">B</text><text x="103" y="16">C</text><text x="190" y="122">D</text><text x="93" y="126">G</text><text x="173" y="97">H</text><text x="179" y="162">K</text><text x="140" y="159">O</text></g>
          <path d="M145.5 145.5 146.7 136.5" fill="none" stroke="#526a75" stroke-width="1"/>
          <g fill="#183541"><circle cx="110" cy="144" r="2.3"/><circle cx="200" cy="144" r="2.3"/><circle cx="110" cy="24" r="2.3"/><circle cx="183.8" cy="122.4" r="2.3"/><circle cx="110" cy="122.4" r="2.3"/><circle cx="167.6" cy="100.8" r="2.3"/><circle cx="183.8" cy="144" r="2.3"/><circle cx="146.9" cy="133.2" r="2.4"/></g>
        </svg>
        <figcaption>Chỉ giữ các đoạn cần cho ý c. Dấu góc vuông đã cho ở H nằm giữa HA và HD; góc cần chứng minh nằm giữa HG và HK.</figcaption>
      </figure>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ta đã biết \(AH\perp HD\) vì H và D thuộc BC. Tìm cách nối hai tam giác AHD và GHK qua một trung điểm chung, thay vì cố đọc số đo góc trên hình.</p></div>
      <ol>
        <li><strong>Tạo hình chữ nhật AKDG.</strong> \(\angle KAG\), \(\angle AKD\) và \(\angle AGD\) đều vuông do \(AB\perp AF\), \(DK\perp AB\), \(DG\perp AF\). Gọi O là giao điểm AD và GK. Hai đường chéo của hình chữ nhật bằng nhau và cắt nhau tại trung điểm mỗi đường, nên \(AD=GK\) và O là trung điểm của cả hai.</li>
        <li><strong>Dùng tam giác vuông AHD.</strong> Vì \(AH\perp HD\), AD là cạnh huyền. Trung tuyến HO ứng với cạnh huyền có độ dài \(HO=AD/2=GK/2\).</li>
        <li><strong>Đổi sang tam giác GHK.</strong> O là trung điểm GK, nên HO là trung tuyến và bằng nửa cạnh GK. Theo tính chất đảo của trung tuyến ứng với cạnh huyền, tam giác GHK vuông tại H. Vậy <strong>\(HG\perp HK\)</strong>.</li>
      </ol>
      <p>Có thể thấy bước cuối qua \(OG=OH=OK\): hai tam giác GOH và KOH cân, nên \(\angle HGO=\angle GHO\) và \(\angle HKO=\angle OHK\). Cộng hai đẳng thức, tổng góc ở G và K bằng góc ở H; do tổng ba góc bằng \(180^\circ\), góc ở H bằng \(90^\circ\).</p>
    </section>

    <section>
      <h3>Bài 5 · Gom thành tổng bình phương rồi dùng tính nguyên</h3>
      <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Hạng tử \(-4xy\) khớp với hạng tử chéo của \(2(x-y)^2\). Tách bình phương này ra để chặn ngay giá trị của x.</p></div>
      \[3x^2-4xy+2y^2=x^2+2(x-y)^2.\]
      <p>Từ \(x^2+2(x-y)^2=3\) suy ra \(x^2\le3\). Vì x là số nguyên dương, chỉ có \(x=1\). Khi đó \((1-y)^2=1\), nên \(y=0\) hoặc \(y=2\). Loại 0 theo điều kiện nguyên dương. Thử lại \(x=1\), \(y=2\) vào đề được \(3-8+8=3\).</p>
      <p>Cả hai cơ số sau khi thay đều bằng \(-1\). Số mũ 2025 lẻ, còn 2026 chẵn, nên:</p>
      \[\begin{aligned}A&=(-1)^{2025}+(-1)^{2026}\\&=-1+1=\boxed{0}.\end{aligned}\]
    </section>

    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Tìm x biết \((x+1)^2-(x-2)(x+2)=3\).</li>
        <li>Giữ hình Bài 4(c). Nếu \(AD=12\) cm, tính GK và HO.</li>
        <li>Tìm hai số nguyên dương x, y biết \(x^2+2(x-y)^2=6\).</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>Vế trái thu gọn thành \(2x+5\). Giải \(2x+5=3\) được \(x=-1\).</li>
          <li>Hai đường chéo của hình chữ nhật bằng nhau nên \(GK=12\) cm; HO là trung tuyến ứng với cạnh huyền AD nên \(HO=6\) cm.</li>
          <li>Vì \(x^2\le6\), thử \(x=1\) và \(x=2\). Với \(x=1\), \((1-y)^2=5/2\) không là số nguyên. Với \(x=2\), \((2-y)^2=1\), nên \(y=1\) hoặc \(y=3\). Cả hai cặp đều thỏa mãn.</li>
        </ol>
      </details>
    </section>
  `;
}
