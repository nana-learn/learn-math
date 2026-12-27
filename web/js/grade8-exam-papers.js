// Đề giữa kỳ I · 20 PDF trên trang đầu của danh mục TOANMATH (2026–2027).
// Mỗi mã đề có trang riêng. Số trang là vị trí vật lý trong PDF gốc.
{
  const course = COURSES.find(c => c.id === "8");
  const chapter = 11;
  const year = "2026-2027";
  course.examChapterId = chapter;
  course.chapters.push({
    id: chapter,
    label: "Đề thi",
    title: "Đề giữa học kỳ I Toán 8",
    intro: "Đề năm học 2026–2027 từ các trường trên toàn quốc. Chọn trường và mã đề để xem bản gốc. Hãy làm đề trước khi mở lời giải hoặc hướng dẫn chấm.",
  });

  const papers = [
    { slug: "trinh-the-xuong", school: "THCS Trịnh Thế Xương", place: "Hà Nội", variants: [{ pages: [4, 5], key: 10, walkthrough: g8TrinhTheXuongWalkthrough }] },
    { slug: "thach-khe", school: "THCS Thạch Khê", place: "Hà Tĩnh", variants: [
      { code: "01", pages: [1, 2], key: 5, walkthrough: g8ThachKhe01Walkthrough },
      { code: "02", pages: [3, 4], key: 5, walkthrough: g8ThachKhe02Walkthrough },
    ] },
    { slug: "thu-lam", school: "TH&THCS Thư Lâm", place: "Hà Nội", reference: true, variants: [{ code: "2", pages: [1, 2], key: 3, walkthrough: g8ThuLamWalkthrough }] },
    { slug: "truong-chinh", school: "THCS Trường Chinh", place: "TP. Hồ Chí Minh", minutes: 60, reference: true, variants: [{ code: "B", pages: [1, 2], key: 3, walkthrough: g8TruongChinhWalkthrough }] },
    { slug: "hoai-nhon-bac", school: "THCS Hoài Nhơn Bắc", place: "Gia Lai", variants: [
      { code: "1", pages: [1, 2, 3], key: 7, walkthrough: g8HoaiNhonBac1Walkthrough },
      { code: "2", pages: [4, 5, 6], key: 7, walkthrough: g8HoaiNhonBac2Walkthrough },
    ] },
    { slug: "dong-hy", school: "THCS Đồng Hỷ", place: "Thái Nguyên", variants: [{ pages: [1, 2], key: 3, walkthrough: g8DongHyWalkthrough }] },
    { slug: "chu-van-an", school: "THCS Chu Văn An", place: "Hà Nội", variants: [
      { code: "01", pages: [1, 2], key: 5, walkthrough: g8ChuVanAn01Walkthrough },
      { code: "02", pages: [3, 4], key: 5, walkthrough: g8ChuVanAn02Walkthrough },
    ] },
    { slug: "tay-ho", school: "TH&THCS Tây Hồ", place: "Hà Nội", variants: [{ pages: [1], key: 2, walkthrough: g8TayHoWalkthrough }] },
    { slug: "lam-son", school: "THCS Lam Sơn", place: "Lâm Đồng", minutes: 70, variants: [
      { code: "826", pages: [1, 2], key: 5, walkthrough: g8LamSon826Walkthrough },
      { code: "827", pages: [3, 4], key: 6, walkthrough: g8LamSon827Walkthrough },
    ] },
    { slug: "dinh-tien-hoang", school: "THCS Đinh Tiên Hoàng", place: "Ninh Bình", variants: [{ pages: [4, 5], key: 6, walkthrough: g8DinhTienHoangWalkthrough }] },
    { slug: "doi-ngo", school: "THCS Đồi Ngô", place: "Bắc Ninh", variants: [{ pages: [1, 2], key: 3, walkthrough: g8DoiNgoWalkthrough }] },
    { slug: "tien-duong", school: "TH&THCS Tiên Dương", place: "Hà Nội", variants: [{ code: "02", pages: [1], key: 2, walkthrough: g8TienDuongWalkthrough }] },
    { slug: "le-quy-don", school: "THCS Lê Quý Đôn", place: "Bắc Ninh", variants: [
      { code: "801", pages: [1, 2], key: 5, walkthrough: g8LeQuyDon801Walkthrough },
      { code: "802", pages: [3, 4], key: 5, walkthrough: g8LeQuyDon802Walkthrough },
    ] },
    { slug: "da-phuoc", school: "THCS Đa Phước", place: "TP. Hồ Chí Minh", variants: [{ pages: [5, 6], key: 7, walkthrough: g8DaPhuocWalkthrough }] },
    { slug: "thien-loc", school: "THCS Thiên Lộc", place: "Hà Nội", variants: [{ pages: [1], key: 2, walkthrough: g8ThienLocWalkthrough }] },
    { slug: "phu-dien", school: "THCS Phú Diễn (Phân hiệu 2)", place: "Hà Nội", variants: [{ pages: [1], key: 3, walkthrough: g8PhuDienWalkthrough }] },
    { slug: "phuoc-buu", school: "THCS Phước Bửu", place: "TP. Hồ Chí Minh", variants: [
      { code: "1", pages: [1, 2], key: 3, walkthrough: g8PhuocBuu1Walkthrough },
      { code: "2", pages: [6, 7], key: 8, walkthrough: g8PhuocBuu2Walkthrough },
    ] },
    { slug: "tan-binh", school: "THCS Tân Bình", place: "Hải Phòng", variants: [
      { code: "01", pages: [1], key: 2, walkthrough: g8TanBinh01Walkthrough },
      { code: "02", pages: [5], key: 6, walkthrough: g8TanBinh02Walkthrough },
    ] },
    { slug: "tien-du-1", school: "THCS Tiên Du 1", place: "Bắc Ninh", variants: [{ pages: [1, 2], key: 3, walkthrough: g8TienDu1Walkthrough }] },
    { slug: "long-xuyen", school: "THCS Long Xuyên", place: "Hải Phòng", variants: [{ code: "1", pages: [1], key: 2, walkthrough: g8LongXuyenWalkthrough }] },
  ];

  // Use the labels printed on each paper, not the physical PDF page numbers.
  // Each mapping feeds both the review list and the example on the lesson.
  const studies = {
    'trinh-the-xuong': [
      ['I.7',11,'Phân biệt tính chất với dấu hiệu'], ['II.1a',6,'Hiệu hai bình phương của hai nhị thức'],
      ['II.2a',25,'Đưa về phương trình bậc nhất'], ['II.4a',10,'Từ một góc tìm ba góc còn lại'],
      ['II.4b–c',11,'Dùng trung điểm chung của hai đường chéo'], ['II.5',6,'Tách thành tổng các bình phương'],
    ],
    'thach-khe': [
      ['15',6,'Nhân tổng với hiệu'], ['16',4,'Diện tích khu vườn còn lại'], ['17',10,'Góc trong hình thang cân'],
      ['19a',5,'Chia cho đơn thức âm'], ['19b',6,'Khử hai hạng tử bậc hai'], ['20a',11,'Tìm hai đường chéo chia đôi nhau'],
    ],
    'thu-lam': [
      ['I.5',6,'Bình phương độ dài cạnh'], ['I.8',42,'Kiểm tra điều kiện về đường chéo'],
      ['II.1a',5,'Chia hai đơn thức'], ['II.1b',4,'Nhân đủ bốn tích'], ['II.2b',2,'Tìm bậc sau khi thu gọn'],
      ['II.6a',40,'Từ hai trung điểm đến hình chữ nhật'], ['II.6c',10,'Nhận biết hình thang cân'],
    ],
    'truong-chinh': [
      ['1a',1,'Thu gọn tích'], ['1b',5,'Chia từng hạng tử'], ['1c',6,'Hai ngoặc chỉ khác dấu'],
      ['2',2,'Thu gọn trước khi thay số'], ['3',4,'Lập biểu thức diện tích'], ['4a–b',40,'Trung tuyến và ba góc vuông'],
      ['4c',11,'Hai cặp cạnh đối song song'], ['5',16,'Đo khoảng cách qua hồ'],
    ],
    'hoai-nhon-bac': [
      ['14',11,'Kiểm tra các khẳng định từ hai trung điểm'], ['15–16',2,'Thay số và kiểm tra bậc'],
      ['17',11,'Dùng tổng và hiệu hai góc kề'], ['18',41,'Từ đường chéo đến chu vi'],
      ['20',6,'Nhân hai nhị thức liên hợp'], ['21',11,'Chọn đúng đường chéo'],
    ],
    'dong-hy': [
      ['13a–b',4,'Nhân đơn thức và nhị thức'], ['13c',5,'Chia đa thức'], ['14b',4,'Đổi cả hai kích thước'],
      ['15',3,'Tổng và hiệu hai đa thức'], ['16',41,'Từ góc đối đến hai cạnh kề'], ['17a–b',40,'Đường chéo và trung tuyến'],
      ['18',6,'Tổng các bình phương bằng 0'],
    ],
    'chu-van-an': [
      ['Bài 1.3',5,'Thực hiện phép chia trong biểu thức'], ['Bài 2b',2,'Thay số sau khi đổi đơn giá'],
      ['Bài 3',25,'Phương trình sau khi triệt tiêu bậc hai'], ['Bài 4.1',40,'So sánh hai nửa đường chéo'],
      ['Bài 4.2a',41,'Kiểm tra cặp cạnh kề bằng nhau'],
    ],
    'dinh-tien-hoang': [
      ['Bài 1',1,'Hệ số, bậc và thay số âm'], ['Bài 2a',4,'Nhân một đơn thức với ba hạng tử'], ['Bài 2c',5,'Chia cho một tích'],
      ['Bài 4a',10,'Hai góc kề đáy'], ['Bài 4b–c',11,'Tìm hai hình bình hành'], ['Bài 5',6,'Ba bình phương không âm'],
    ],
    'le-quy-don': [
      [{801:'I.4',802:'I.16'},5,'Chia ba hạng tử'], ['I.7',7,'Thử giá trị trong lập phương của tổng'],
      ['I.8',41,'Đọc các dấu trên hai đường chéo'], ['I.9',9,'Tổng bốn góc'], [{801:'I.10',802:'I.15'},11,'Đoạn nào bằng nửa AC?'],
      ['II.1.2',3,'Tìm đa thức chưa biết'], ['II.3.1',10,'Dùng góc kề đáy'], ['II.4',6,'Dùng điều kiện tổng bình phương'],
    ],
    'da-phuoc': [
      ['Phần 2 · 1a',1,'Thu gọn tích có hệ số phân số'], ['Phần 2 · 2a',3,'Cộng đa thức'],
      ['Phần 2 · 3',11,'Xác định đường chéo theo thứ tự đỉnh'], ['Phần 2 · 4a',40,'Ba góc vuông'],
      ['Phần 2 · 5',6,'Tính diện tích sau khi trừ lối đi'],
    ],
    'phuoc-buu': [
      ['II.1a',1,'Tách hệ số và phần biến'], ['II.1b',2,'Bậc của đa thức nhiều biến'], ['II.2a',3,'Cộng các hạng tử đồng dạng'],
      ['II.3a',4,'Dùng tính phân phối'], ['II.3b',5,'Nhận ra hạng tử cho thương 1'], ['II.4b',6,'Tính nhanh hiệu hai bình phương'],
      ['II.5b',11,'Từ hai trung điểm đến cặp cạnh đối'], ['II.5c',40,'Tìm góc vuông'], ['II.6',7,'Hiệu hai lập phương và diện tích'],
    ],
    'tien-du-1': [
      ['17',41,'Kiểm tra dấu hiệu của hình thoi'], ['18',42,'Kết hợp điều kiện về cạnh và góc'], ['21',3,'Gộp những hạng tử cùng phần biến'],
      ['22a',5,'Chia đơn thức nhiều biến'], ['22b',8,'Đặt nhân tử chung sau khi đổi dấu'], ['23',11,'Kiểm tra tên tứ giác và cặp cạnh đối'],
      ['24',6,'Xác định chiều của bất đẳng thức'],
    ],
    'long-xuyen': [
      ['1',1,'Nhận biết đơn thức và hệ số'], ['2',2,'Tìm bậc sau khi triệt tiêu'], ['3',6,'So sánh hai hằng đẳng thức'],
      ['5a',3,'Cộng hai đa thức'], ['6a',40,'Dùng trung điểm và góc vuông'], ['6b',11,'Ghép các đoạn bằng nhau'],
      ['7',4,'Diện tích ngoài phần trồng rau'],
    ],
    'tay-ho': G8_TAY_HO.map(p=>[p.label,p.lesson,p.topic]),
    'doi-ngo': [
      ['I.1–2',1,'Hệ số và bậc của đơn thức'], ['I.3',3,'Tìm đa thức chưa biết'], ['I.4–5',2,'Bậc và giá trị của đa thức'],
      ['I.6–7',4,'Phân phối từng tích'], ['I.8–9',5,'Kiểm tra phép chia hết'], ['I.10',4,'Chỉ tìm hệ số của x²'],
      ['I.11',6,'Dấu của hạng tử giữa'], ['I.12',7,'Khai triển rồi triệt tiêu'],
      ['I.13',9,'Góc còn thiếu'], ['I.14–15',10,'Nhận biết hình thang cân'], ['I.16',11,'Tìm mệnh đề sai'],
      ['I.17–18',40,'Tính nửa đường chéo'], ['I.19',42,'Tính chất hai đường chéo'], ['I.20',41,'Phân giác góc ở B'],
      ['II.3b',40,'Nhận biết hình chữ nhật'], ['II.3c',42,'Chứng minh cả hai chiều'], ['II.4',6,'Đưa về tổng các bình phương'],
    ],
    'lam-son': [['II.2',11,'Hai góc kề'], ['II.3',41,'Chứng minh hai góc bằng nhau']],
    'tien-duong': [
      ['1a',4,'Nhân một đơn thức với một tổng'], ['1b',6,'Hiệu hai bình phương'], ['1c',5,'Chia hai hạng tử'], ['2a–b',3,'So sánh tổng và hiệu'],
      ['5a',40,'Hai đường chéo bằng nhau'], ['5b',16,'Từ song song đến trung điểm'], ['5c',10,'Nhận biết hình thang cân'],
    ],
    'thien-loc': [
      ['1.1',1,'Thu gọn tích nhiều biến'], ['1.2a',2,'Khử hai hạng tử bậc cao'], ['1.2b',3,'Tìm số hạng còn thiếu'],
      ['2.1a',5,'Chia cho đơn thức'], ['2.1b',7,'Tổng hai lập phương'],
      ['4.1',40,'Trung tuyến ứng với cạnh huyền'], ['4.2a',40,'Chứng minh ba góc vuông'], ['4.2b',16,'Cách khác để tìm trung điểm'], ['4.2c',11,'Giao điểm hai đường chéo'],
      ['5b',6,'Diện tích lớn nhất khi rào bốn cạnh'],
    ],
    'phu-dien': [
      ['1a',2,'Thay số âm vào đa thức'], ['1b',5,'Chia trước khi thu gọn'], ['1c',3,'Cộng sau khi nhân với 2'], ['2.1b',6,'Phân biệt hai hằng đẳng thức'],
      ['4a',40,'Nhận ra hình chữ nhật'], ['4b',11,'Ghép một cặp cạnh đối'], ['4c',40,'Liên hệ trung tuyến và đường chéo'],
    ],
    'tan-binh': [['5.1',9,'Tách góc trong tứ giác'], ['5.2a',40,'Ba góc vuông'], ['5.2b',41,'Hai đường chéo vuông góc và chia đôi nhau']],
  };
  const lessons = new Map(course.lessons.map(l => [l.num,l]));
  function reviewLinks(slug, id, school, code) {
    const links = studies[slug].map(([part,n,topic]) => {
      const label = typeof part === 'string' ? part : part[code];
      const lesson = lessons.get(n);
      lesson.examExamples.push({id, school, code, label, topic, session:'giữa kỳ I'});
      return `<li>${label} · ${topic}: <a href="#/g/8/lesson/${lesson.id}">Bài ${n} · ${lesson.title}</a></li>`;
    });
    return `<details class="check exam-review"><summary>Ôn theo câu trong đề</summary>
      <p>Chọn một bài để xem lại cách làm mà chưa cần mở đáp án của đề này.</p><ul>${links.join('')}</ul></details>`;
  }

  let number = 0;
  for (const { slug, school, place, minutes = 90, reference, variants } of papers) {
    const prefix = `de/gk1-toan8-${year}/${slug}`;
    for (const { code, pages, key, walkthrough } of variants) {
      const answerNote = walkthrough ? "Có lời giải từng bước" : reference ? "Có lời giải tham khảo" : "Có hướng dẫn chấm";
      const id = `g8-gk1-${year}-${slug}${code ? "-" + code.toLowerCase() : ""}`;
      const review = reviewLinks(slug, id, school, code);
      course.lessons.push({
        id,
        num: `Đ${++number}`, chapter,
        title: `Đề giữa kỳ I – ${school}${code ? " · Mã " + code : ""}`,
        summary: `${place} · ${minutes} phút · ${pages.length} trang đề · ${answerNote}`,
        paperNote: `Toán 8 · ${place} · Năm học 2026–2027 · ${minutes} phút. Bấm vào ảnh để xem lớn.`,
        pages: pages.map(n => `${prefix}-${n}.jpg`),
        files: [{ label: "Mở PDF gốc", href: `${prefix}.pdf#page=${pages[0]}` }],
        solutionPDF: `${prefix}.pdf#page=${key}`,
        ...(reference ? {
          solutionPDFHeading: "Xem lời giải tham khảo",
          solutionPDFNote: "Lời giải tham khảo do AI và TOANMATH biên soạn, không phải hướng dẫn chấm của trường.",
        } : {}),
        // Tây Hồ already has a separate scored disclosure for each part.
        walkthrough: slug==='tay-ho' ? walkthrough : () => g8GuidedPaper(slug,code,walkthrough()),
        body: review,
        exercises: [],
      });
    }
  }
}
