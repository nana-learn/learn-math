// PTDTBT THCS Thái Niên (Lào Cai) · Khảo sát học kỳ I Toán 9 · 2025–2026.
function g9ThaiNienChoices(second) {
  const notes = [
    second ? String.raw`Chuyển vế \(1-3x>6x+7\) được \(-9x>6\), có một ẩn và hệ số của x khác 0.` : String.raw`Chuyển vế \(15-6x>3x+5\) được \(-9x>-10\), có một ẩn và hệ số của x khác 0. Tích ở B khi khai triển có \(x^2\).`,
    second ? String.raw`Chỉ \(\frac{x-2}{2x}=0\) có mẫu chứa x. Vì vậy phải loại \(x=0\) trước khi giải.` : String.raw`Chỉ \(\frac{x+2}{x}=0\) có x ở mẫu, nên phải loại \(x=0\). Có x ở tử không phải là có ẩn ở mẫu.`,
    String.raw`Trừ ${second ? 2 : 3} ở cả hai vế của \(m>n\) thì giữ chiều, được \(m-${second ? 2 : 3}>n-${second ? 2 : 3}\).`,
    second ? String.raw`\(3x-4>8\) cho \(3x>12\), nên \(x>4\) vì chia cho số dương.` : String.raw`\(2x+3>7\) cho \(2x>4\), nên \(x>2\). Điểm biên không được lấy vì dấu lớn hơn là nghiêm ngặt.`,
    String.raw`\(\sqrt{x-${second ? 3 : 1}}\) có nghĩa khi \(x-${second ? 3 : 1}\ge0\), tức \(x\ge${second ? 3 : 1}\). Lấy cả điểm biên vì khi đó căn bằng 0.`,
    String.raw`Cần \(${second ? "2x" : "x"}\ge0\) để căn bậc hai xác định. Điều này tương đương \(x\ge0\).`,
    String.raw`\(\sqrt[3]{${second ? 27 : 8}}=${second ? 3 : 2}\) vì \(${second ? 3 : 2}^3=${second ? 27 : 8}\).`,
    String.raw`\(\sqrt{${second ? 81 : 100}}=${second ? 9 : 10}\) là căn bậc hai số học nên không âm.`,
    String.raw`Đường tròn có đúng một tâm đối xứng, là tâm đường tròn. Mỗi điểm được biến thành đầu kia của đường kính qua nó.`,
    String.raw`Mọi đường thẳng qua tâm là trục đối xứng, nên có vô số trục.`,
    second ? String.raw`Hai đường tròn có hai điểm chung là hai đường tròn cắt nhau; tiếp xúc thì chỉ có một điểm chung.` : String.raw`Hai đường tròn chỉ có một điểm chung thì tiếp xúc nhau, có thể tiếp xúc trong hoặc ngoài.`,
    second ? String.raw`\(OO'>R+R'\), nên hai đường tròn ở ngoài nhau và có 0 điểm chung.` : String.raw`Nếu ngầm quy ước \(R\ge R'\), điều kiện in trong đề cho hai đường tròn cắt nhau tại 2 điểm, tức C như bản chấm. Nếu không quy ước, cần \(|R-R'|\lt OO'\lt R+R'\). Chẳng hạn \(R=2,R'=6,OO'=1\) vẫn thỏa bất đẳng thức in, nhưng hai đường tròn không có điểm chung.`,
  ];
  return [0,6].map(start => String.raw`
    <section>
      <h3>Phần I · Câu ${start+1}–${start+6}</h3>
      <ol start="${start+1}">${notes.slice(start,start+6).map((text,i) => `<li><strong>${start+i===11&&!second ? "C theo quy ước bán kính." : "CAABADDABDBC"[start+i]+"."}</strong> ${text}</li>`).join("\n        ")}</ol>
    </section>
  `).join("");
}

function g9ThaiNienTriangle(second, accessible) {
  return String.raw`
    <section>
      <h3>Phần II · Câu ${accessible ? 2 : 3}: Đổi sang tam giác AHC khi tính đường cao</h3>
      <figure class="exam-diagram">
        <svg viewBox="0 0 249 162" role="img" aria-label="Tam giác ABC vuông tại A, góc B bằng 60 độ, góc C bằng 30 độ. AH vuông góc BC tại H, AC dài 4 cm.">
          <path d="M34 130 81 48.594 222 130Z" fill="#eef5f2" stroke="#334d5b" stroke-width="1.7"/>
          <path d="M81 48.594V130" stroke="#096f70" stroke-width="1.8"/>
          <path d="M81 121H90V130 M76.5 56.388 84.29 60.888 88.79 53.094" fill="none" stroke="#334d5b" stroke-width="1.2"/>
          <g fill="#183541" font-size="14"><text x="75" y="39">A</text><text x="21" y="147">B</text><text x="224" y="147">C</text><text x="76" y="148">H</text><text x="52" y="124">60°</text><text x="142" y="80">4 cm</text></g>
        </svg>
        <figcaption>Tam giác ABC có cạnh huyền BC; trong tam giác AHC, cạnh huyền lại là AC.</figcaption>
      </figure>
      <p>Hai góc nhọn có tổng \(90^\circ\), nên góc C bằng \(30^\circ\). Chọn cạnh đối, kề và huyền theo <em>từng tam giác</em>.</p>
      <ol type="a">
        <li><strong>Đúng.</strong> ${second ? String.raw`Trong ABC, AC là cạnh đối với góc B, nên \(\sin B=AC/BC\).` : String.raw`Trong ABC, AB là cạnh kề góc B, nên \(\cos B=AB/BC\).`}</li>
        <li><strong>Sai.</strong> \(\cos C=\cos30^\circ=\sqrt3/2\), không phải \(1/2\).</li>
        <li><strong>Sai.</strong> \(\cos60^\circ=1/2\), còn \(\sqrt3/2\) là sin của góc \(60^\circ\).${second ? " Do góc B bằng 60°, kết luận cũng áp dụng cho cos B." : ""}</li>
        <li><strong>Đúng.</strong> Trong tam giác AHC vuông tại H, ${second ? String.raw`\(HC=AC\cos30^\circ=4\cdot\sqrt3/2=2\sqrt3\) cm.` : String.raw`\(AH=AC\sin30^\circ=4\cdot1/2=2\) cm.`}</li>
      </ol>
      ${accessible ? "<p><strong>Đối chiếu bản chấm riêng:</strong> Dòng Câu 2 in Sai – Đúng – Sai – Sai. Tính theo hình của đề này phải là Đúng – Sai – Sai – Đúng.</p>" : ""}
    </section>
  `;
}

function g9ThaiNienCircle(second) {
  const [top,bottom,right,left,foot] = second ? ["C","D","A","B","K"] : ["A","B","C","D","H"];
  return String.raw`
    <section>
      <h3>Phần II · Câu 4: Phân biệt dây và đường kính</h3>
      ${second ? "<p><strong>Lỗi ký hiệu trong đề:</strong> AB không thể vuông góc với chính AB. Hình và lời giải dưới đây theo cách dựng hợp lý: đường kính AB vuông góc với dây CD tại K. Xét riêng theo chữ in thì không dựng được hình.</p>" : ""}
      <figure class="exam-diagram">
        <svg viewBox="0 0 205 171" role="img" aria-label="Đường kính ${left}${right} vuông góc với dây ${top}${bottom} tại ${foot}. Dây không đi qua tâm O.">
          <circle cx="110" cy="85" r="58" fill="none" stroke="#526a75" stroke-width="1.5"/>
          <path d="M52 85H168 M136 33.154V136.846 M136 33.154 168 85 136 136.846" fill="none" stroke="#334d5b" stroke-width="1.6"/>
          <path d="M128 85V77H136" fill="none" stroke="#096f70" stroke-width="1.3"/>
          <g fill="#183541" font-size="14"><text x="133" y="24">${top}</text><text x="133" y="153">${bottom}</text><text x="174" y="90">${right}</text><text x="37" y="90">${left}</text><text x="103" y="103">O</text><text x="128" y="104">${foot}</text></g>
          <g fill="#183541"><circle cx="110" cy="85" r="2.3"/><circle cx="136" cy="85" r="2.3"/></g>
        </svg>
        <figcaption>Đường kính vuông góc với dây thì đi qua trung điểm của dây, nên hai đầu dây đối xứng qua đường kính.</figcaption>
      </figure>
      <ol type="a">
        <li><strong>Đúng.</strong> Dây ${top}${bottom} không qua tâm nên ngắn hơn đường kính ${right}${left}. Nếu nối hai đầu dây với O, bất đẳng thức tam giác cho độ dài dây nhỏ hơn \(2R\).</li>
        <li><strong>Sai.</strong> Phát biểu này đảo chiều so sánh ở ý a.</li>
        <li><strong>Sai.</strong> ${right} nằm trên đường trung trực của ${top}${bottom}, nên \(${right}${top}=${right}${bottom}\), không có bất đẳng thức nghiêm ngặt.</li>
        <li><strong>Đúng.</strong> \(\angle ${second ? "ADB" : "CAD"}=90^\circ\) vì là góc nội tiếp chắn đường kính ${right}${left}. Bản chấm đánh dấu Sai ở ý này; theo định lý góc nội tiếp chắn nửa đường tròn, kết luận phải là Đúng${second ? " khi dùng cách dựng vừa nêu" : ""}.</li>
      </ol>
    </section>
  `;
}

function g9ThaiNienWalkthrough(version) {
  const second=version===2, accessible=version===3;
  const bound=second ? 4 : 5;
  const radius=second ? 10 : 5;
  const title=accessible ? "Dành cho học sinh khuyết tật" : `Đề ${version}`;
  return String.raw`
    <h2>Chữa đề từng bước · PTDTBT THCS Thái Niên · ${title}</h2>
    <p>Làm đề trước rồi đối chiếu. PDF gốc ghi “Đề khảo sát chất lượng học kỳ I”. Bản chấm có một số ý không khớp với đề; các ghi chú dưới đây phân biệt kết quả theo đề in và cách chấm của nguồn.</p>
    ${accessible ? "<p>Đề riêng in hướng dẫn chung nhiều câu hơn số câu thực tế. Lời giải theo đúng nội dung hai trang: 12 câu chọn đáp án, 2 câu đúng/sai và 4 câu trả lời ngắn.</p>" : ""}
    <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Ở phần chọn đáp án, xác định mình đang xét điều kiện của căn, vị trí của ẩn hay vị trí của hai đường tròn. Ở phần đúng/sai, tìm kết quả chung trước rồi đối chiếu lần lượt từng ý a–d.</p></div>
    ${g9ThaiNienChoices(second)}
    <section>
      <h3>Phần II · Câu 1: Kiểm tra điểm biên của tập nghiệm</h3>
      <p>${second ? String.raw`\(3x-5\ge7\) tương đương \(3x\ge12\). Chia cho 3 dương` : String.raw`\(2x-4\ge6\) tương đương \(2x\ge10\). Chia cho 2 dương`} giữ chiều, được \(x\ge${bound}\).</p>
      <ol type="a">
        <li><strong>Đúng.</strong> Tập nghiệm gồm tất cả \(x\ge${bound}\).</li>
        <li><strong>Sai.</strong> Các giá trị nhỏ hơn ${bound} không thỏa mãn.</li>
        <li><strong>Đúng theo cách hiểu của bản chấm.</strong> “Giá trị nhỏ nhất” ở đây nên gọi là <em>nghiệm nhỏ nhất</em>, tức ${bound}. Tại điểm biên, hai vế bằng nhau.</li>
        <li><strong>Sai.</strong> ${second ? 7 : 6} là một nghiệm, nhưng lớn hơn nghiệm nhỏ nhất ${bound}.</li>
      </ol>
    </section>
    ${accessible ? "" : String.raw`
      <section>
        <h3>Phần II · Câu 2: Tìm điều kiện trước khi quy đồng</h3>
        <div class="idea"><p><strong>Bắt đầu từ đâu?</strong> Đặt \(t=\sqrt{x}\ge0\). Mẫu \(t+1\) luôn dương; mẫu \(t-1\) khác 0 khi \(x\ne1\). Mẫu chung là \((t-1)(t+1)=x-1\).</p></div>
        ${second ? String.raw`
          \[B=\frac{(t+1)+(t-1)}{x-1}=\frac{2\sqrt{x}}{x-1}.\]
          <ol type="a">
            <li><strong>Sai.</strong> Cần \(x\ge0\) và \(x\ne1\), không chỉ loại \(\pm1\). Chẳng hạn \(x=-2\) làm căn không xác định.</li>
            <li><strong>Đúng.</strong> Tổng hai tử sau quy đồng bằng \(2t=2\sqrt{x}\).</li>
            <li><strong>Sai.</strong> Không có dấu trừ trước \(2\sqrt{x}\).</li>
            <li><strong>Sai.</strong> Với \(x=0\), B bằng 0; khi \(x>0\), tử dương nên cần mẫu dương. Vậy \(B>0\) khi và chỉ khi \(x>1\). Ví dụ, \(x=4\) đã cho \(B=4/3>0\), không cần \(x>5\).</li>
          </ol>` : String.raw`
          \[B=\frac{(t-1)-(t+1)}{x-1}=\frac{-2}{x-1}.\]
          <ol type="a">
            <li><strong>Đúng.</strong> Điều kiện chính xác là \(x\ge0,\ x\ne1\), như đề nêu. Bản chấm ghi Sai ở ý này.</li>
            <li><strong>Đúng.</strong> Tử số sau quy đồng là \(-2\).</li>
            <li><strong>Sai.</strong> Tử là \(-2\), không phải 2. Có thể thử \(x=0\) để kiểm tra dấu: đề gốc cho \(1-(-1)=2\).</li>
            <li><strong>Sai.</strong> Tử âm nên để B dương cần \(x-1\lt0\). Kết hợp điều kiện, ta được \(0\le x\lt1\), không phải \(x>1\).</li>
          </ol>`}
      </section>`}
    ${g9ThaiNienTriangle(second, accessible)}
    ${accessible ? "" : g9ThaiNienCircle(second)}
    <section>
      <h3>Phần III · Trả lời ngắn</h3>
      <ol>
        <li>Ở dạng \(ax+by=c\), a đứng trước x, nên <strong>\(a=${second ? 4 : 3}\)</strong>.</li>
        <li>Thay hoành độ ${second ? 2 : 1} của A vào \(x+y=3\) được \(${second ? 2 : 1}+b=3\), suy ra <strong>\(b=${second ? 1 : 2}\)</strong>.</li>
        ${accessible ? "" : `<li>${second ? String.raw`Phân phối \(\sqrt2\) vào cả ba hạng tử. Các tích lần lượt là \(\sqrt{16}=4\), \(\sqrt9=3\) và 2. Còn <strong>\(4-3+2=3\)</strong>.` : String.raw`Phân phối \(\sqrt3\) vào cả ba hạng tử. Các tích lần lượt là \(\sqrt{49}=7\), \(\sqrt{25}=5\) và 3. Còn <strong>\(7-5+3=5\)</strong>.`}</li>`}
        <li>Chu vi bằng \(2\pi R\). Với \(R=${radius}\) cm, chu vi là <strong>\(${2*radius}\pi\) cm</strong>, xấp xỉ ${second ? "62,8" : "31,4"} cm khi lấy \(\pi\approx3{,}14\).</li>
        ${accessible ? "" : `<li>Đề hỏi lấy khoảng cách từ tâm đến đường thẳng trừ bán kính. Kết quả là <strong>${second ? "6 − 3 = 3 cm" : "8 − 6 = 2 cm"}</strong>.</li>`}
        <li>${second ? "Khoảng cách từ tâm đến d bằng bán kính (7 cm), nên d tiếp xúc đường tròn. Có <strong>1 điểm chung</strong>." : "Khoảng cách từ tâm đến d là 3 cm, nhỏ hơn bán kính 5 cm, nên d cắt đường tròn tại <strong>2 điểm</strong>."}</li>
      </ol>
    </section>
    <section>
      <h3>Che lời giải rồi thử lại</h3>
      <ol>
        <li>Giải \(4x-8\ge12\) và tìm nghiệm nhỏ nhất.</li>
        <li>Tìm điều kiện để \(1/(\sqrt{x}-2)\) xác định.</li>
        <li>Đường tròn bán kính 6 cm. Đường thẳng cách tâm lần lượt 4 cm, 6 cm và 8 cm. Mỗi trường hợp có mấy điểm chung?</li>
      </ol>
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>
        <ol>
          <li>\(4x\ge20\) nên \(x\ge5\). Nghiệm nhỏ nhất là 5.</li>
          <li>Cần \(x\ge0\) và \(\sqrt{x}\ne2\), tức \(x\ge0,\ x\ne4\).</li>
          <li>So sánh khoảng cách với bán kính: nhỏ hơn cho 2 điểm, bằng cho 1 điểm, lớn hơn cho 0 điểm.</li>
        </ol>
      </details>
    </section>
  `;
}

function g9ThaiNien1Walkthrough() { return g9ThaiNienWalkthrough(1); }
function g9ThaiNien2Walkthrough() { return g9ThaiNienWalkthrough(2); }
function g9ThaiNienHsktWalkthrough() { return g9ThaiNienWalkthrough(3); }
