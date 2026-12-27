// Mỗi mã đề là một bài riêng, kể cả khi nhiều mã dùng chung một PDF.
{
  const course = COURSES.find(c => c.id === "9");
  const chapter = 11;
  course.examChapterId = chapter;
  course.chapters.push({ id: chapter, label: "Đề thi", title: "Đề cuối học kỳ I Toán 9",
    intro: "Chọn trường và mã đề. Mỗi đề có trang riêng để xem đề gốc và lời giải từng bước." });

  // Số trang dưới đây là số trang vật lý trong PDF, không phải số trang in trên đề.
  const papers = [
    { slug: "ngo-gia-tu", school: "THCS Ngô Gia Tự", code: "01", pages: [5], key: 6, walkthrough: g9NgoGiaTuWalkthrough },
    { slug: "ai-mo", school: "THCS Ái Mộ", code: "902", pages: [1], key: 2, walkthrough: g9AiMoWalkthrough },
    { slug: "ngoc-thuy", school: "THCS Ngọc Thụy", code: "T9-G1-901", pages: [1], walkthrough: g9NgocThuyWalkthrough },
    { slug: "phuc-dong", school: "THCS Phúc Đồng", code: "901", pages: [1, 2], walkthrough: g9PhucDong901Walkthrough },
    { slug: "phuc-dong", school: "THCS Phúc Đồng", code: "902", pages: [3, 4], walkthrough: g9PhucDong902Walkthrough },
    { slug: "phuc-dong", school: "THCS Phúc Đồng", code: "903", pages: [5, 6], walkthrough: g9PhucDong903Walkthrough },
    { slug: "ngoc-lam", school: "THCS Ngọc Lâm", code: "901", pages: [1], walkthrough: g9NgocLam901Walkthrough },
    { slug: "ngoc-lam", school: "THCS Ngọc Lâm", code: "902", pages: [2], walkthrough: g9NgocLam902Walkthrough },
    { slug: "trung-vuong", school: "THCS Trưng Vương", pages: [1, 2], key: 3, walkthrough: g9TrungVuongWalkthrough },
    { slug: "ha-dong", school: "Phường Hà Đông", pages: [1, 2], walkthrough: g9HaDongWalkthrough },
    { slug: "cau-dien", school: "THCS Cầu Diễn", pages: [1], walkthrough: g9CauDienWalkthrough },
    { slug: "newton-pascal", school: "Newton – Pascal", year: "2026-2027", minutes: 120, pages: [1, 2], key: 3, walkthrough: g9NewtonPascalWalkthrough },
    { slug: "chu-van-an", school: "THCS Chu Văn An", place: "Tây Hồ, Hà Nội", pages: [1], walkthrough: g9ChuVanAnWalkthrough },
    { slug: "dich-vong", school: "THCS Dịch Vọng", pages: [1, 2], walkthrough: g9DichVongWalkthrough },
    { slug: "ly-son", school: "THCS Lý Sơn", code: "901", pages: [1, 2], walkthrough: g9LySonWalkthrough },
    { slug: "hat-mon", school: "THCS Hát Môn", pages: [5], key: 6, walkthrough: g9HatMonWalkthrough },
    { slug: "nguyen-binh-khiem", school: "THCS Nguyễn Bỉnh Khiêm", code: "901", pages: [1, 2], walkthrough: g9NguyenBinhKhiemWalkthrough },
    { slug: "giang-bien", school: "THCS Giang Biên", code: "01", pages: [6, 7], key: 8, walkthrough: g9GiangBien01Walkthrough },
    { slug: "giang-bien", school: "THCS Giang Biên", code: "02", pages: [13, 14], key: 15, walkthrough: g9GiangBien02Walkthrough },
    { slug: "duc-giang", school: "THCS Đức Giang", pages: [1], key: 2, walkthrough: g9DucGiangWalkthrough },
    { slug: "tan-trieu", school: "THCS Tân Triều", pages: [1], walkthrough: g9TanTrieuWalkthrough },
    { slug: "nguyen-du", school: "THCS Nguyễn Du", pages: [1], walkthrough: g9NguyenDuWalkthrough },
    { slug: "nguyen-truong-to", school: "THCS Nguyễn Trường Tộ", minutes: 120, pages: [1], walkthrough: g9NguyenTruongToWalkthrough },
    { slug: "ngo-si-lien", school: "THCS Ngô Sĩ Liên", pages: [1, 2], key: 3, walkthrough: g9NgoSiLienWalkthrough },
    { slug: "hoang-liet", school: "THCS Hoàng Liệt", pages: [1, 2], walkthrough: g9HoangLietWalkthrough },
    { slug: "nhat-tan", school: "THCS Nhật Tân", pages: [1], walkthrough: g9NhatTanWalkthrough },
    { slug: "huynh-thuc-khang-da-nang", school: "THCS Huỳnh Thúc Kháng", place: "Đà Nẵng", code: "1", pages: [6, 7], key: 10, walkthrough: g9HuynhThucKhang1Walkthrough },
    { slug: "huynh-thuc-khang-da-nang", school: "THCS Huỳnh Thúc Kháng", place: "Đà Nẵng", code: "2", pages: [8, 9], key: 13, walkthrough: g9HuynhThucKhang2Walkthrough },
    { slug: "tuong-binh-hiep", school: "THCS Tương Bình Hiệp", place: "TP. Hồ Chí Minh", pages: [1, 2], key: 3, walkthrough: g9TuongBinhHiepWalkthrough },
    { slug: "ly-thanh-tong", school: "THCS Lý Thánh Tông", place: "TP. Hồ Chí Minh", pages: [1, 2], walkthrough: g9LyThanhTongWalkthrough },
    { slug: "quan-toan", school: "THCS Quán Toan", place: "Hải Phòng", code: "901", pages: [1, 2], key: 5, walkthrough: g9QuanToan901Walkthrough },
    { slug: "quan-toan", school: "THCS Quán Toan", place: "Hải Phòng", code: "903", pages: [3, 4], key: 5, walkthrough: g9QuanToan903Walkthrough },
    { slug: "phu-an", school: "THCS Phú An", place: "TP. Hồ Chí Minh", pages: [1, 2], key: 3, walkthrough: g9PhuAnWalkthrough },
    { slug: "an-dien", school: "THCS An Điền", place: "TP. Hồ Chí Minh", pages: [1], key: 2, walkthrough: g9AnDienWalkthrough },
    { slug: "pham-huu-lau", school: "THCS Phạm Hữu Lầu", place: "TP. Hồ Chí Minh", pages: [1, 2], walkthrough: g9PhamHuuLauWalkthrough },
    { slug: "tran-quy-cap", school: "THCS Trần Quý Cáp", place: "Đà Nẵng", pages: [1, 2], key: 3, walkthrough: g9TranQuyCapWalkthrough },
    { slug: "thai-nien", school: "PTDTBT THCS Thái Niên", place: "Lào Cai", code: "1", edition: "Đề 1", pages: [13, 14, 15], key: 20, walkthrough: g9ThaiNien1Walkthrough },
    { slug: "thai-nien", school: "PTDTBT THCS Thái Niên", place: "Lào Cai", code: "2", edition: "Đề 2", pages: [17, 18, 19], key: 20, walkthrough: g9ThaiNien2Walkthrough },
    { slug: "thai-nien", school: "PTDTBT THCS Thái Niên", place: "Lào Cai", code: "hskt", edition: "Dành cho học sinh khuyết tật", pages: [22, 23], key: 24, walkthrough: g9ThaiNienHsktWalkthrough },
    { slug: "pham-dinh-ho", school: "THCS Phạm Đình Hổ", place: "TP. Hồ Chí Minh", pages: [5, 6], key: 7, walkthrough: g9PhamDinhHoWalkthrough },
    { slug: "luong-the-vinh", school: "THPT Lương Thế Vinh", place: "TP. Hồ Chí Minh", code: "le", edition: "Đề lẻ", pages: [1, 2], key: 3, walkthrough: g9LuongTheVinhWalkthrough },
    { slug: "vo-truong-toan", school: "THCS Võ Trường Toản", place: "TP. Hồ Chí Minh", pages: [1, 2], key: 3, walkthrough: g9VoTruongToanWalkthrough },
    { slug: "long-toan", school: "THCS Long Toàn", place: "TP. Hồ Chí Minh", pages: [5, 6], walkthrough: g9LongToanWalkthrough },
    { slug: "nghia-an", school: "THCS Nghĩa An", place: "Nghệ An", code: "101", pages: [1, 2], key: 5, walkthrough: g9NghiaAn101Walkthrough },
    { slug: "nghia-an", school: "THCS Nghĩa An", place: "Nghệ An", code: "102", pages: [3, 4], key: 5, walkthrough: g9NghiaAn102Walkthrough },
    { slug: "phuoc-buu", school: "THCS Phước Bửu", place: "TP. Hồ Chí Minh", code: "1", edition: "Đề 1", pages: [1, 2], key: 5, walkthrough: g9PhuocBuu1Walkthrough },
    { slug: "phuoc-buu", school: "THCS Phước Bửu", place: "TP. Hồ Chí Minh", code: "2", edition: "Đề 2", pages: [3, 4], key: 7, walkthrough: g9PhuocBuu2Walkthrough },
    { slug: "kien-thiet", school: "THCS Kiến Thiết", place: "TP. Hồ Chí Minh", pages: [1, 2], walkthrough: g9KienThietWalkthrough },
    { slug: "hoang-hoa-tham", school: "THCS Hoàng Hoa Thám", place: "Tân Bình, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_HOANG_HOA_THAM },
    { slug: "phan-boi-chau", school: "THCS Phan Bội Châu", place: "Phú Thọ Hòa, TP. Hồ Chí Minh", code: "1", edition: "Đề chính thức 1", pages: [1], guide: G9_PHAN_BOI_CHAU },
    { slug: "dang-tran-con", school: "THCS Đặng Trần Côn", place: "Tân Sơn Nhì, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_DANG_TRAN_CON },
    { slug: "tran-quang-khai", school: "THCS Trần Quang Khải", place: "Tân Sơn Nhì, TP. Hồ Chí Minh", code: "T9-01", pages: [1], guide: G9_TRAN_QUANG_KHAI },
    { slug: "minh-khai", school: "THCS Minh Khai", place: "Hạc Thành, Thanh Hóa", code: "chan", edition: "Đề chẵn", pages: [1, 2], guide: G9_MINH_KHAI },
    { slug: "nguyen-huu-tho", school: "THCS Nguyễn Hữu Thọ", place: "Tân Hưng, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_NGUYEN_HUU_THO },
    { slug: "chu-van-an-tp-hcm", school: "THCS Chu Văn An – TP. Hồ Chí Minh", place: "Cầu Ông Lãnh, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_CHU_VAN_AN_HCM },
    { slug: "le-quy-don", school: "THCS Lê Quý Đôn", place: "Xuân Hòa, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_LE_QUY_DON },
    { slug: "doan-thi-diem", school: "THCS Đoàn Thị Điểm", place: "Nhiêu Lộc, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_DOAN_THI_DIEM },
    { slug: "kim-dong", school: "THCS Kim Đồng", place: "An Đông, TP. Hồ Chí Minh", pages: [1], guide: G9_KIM_DONG },
    { slug: "tran-dai-nghia", school: "THPT chuyên Trần Đại Nghĩa", place: "TP. Hồ Chí Minh", pages: [1], key: 2, guide: G9_TRAN_DAI_NGHIA,
      reference: "Trang 2–10 của PDF là lời giải tham khảo ghi tên Mai Thành Luân, không phải hướng dẫn chấm chính thức của trường." },
    { slug: "hoang-quoc-viet", school: "THCS Hoàng Quốc Việt", place: "Tân Mỹ, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_HOANG_QUOC_VIET },
    { slug: "thong-nhat", school: "THCS Thống Nhất", place: "Trấn Biên, Đồng Nai", pages: [1, 2], guide: G9_THONG_NHAT },
    { slug: "dong-giang", school: "TH&THCS Đông Giang", place: "Bắc Đông Quan, Hưng Yên", code: "000", pages: [1, 2, 3, 4], guide: G9_DONG_GIANG },
    { slug: "ly-thuong-kiet", school: "THCS Lý Thường Kiệt", place: "Hòa Cường, Đà Nẵng", pages: [1, 2], guide: G9_LY_THUONG_KIET },
    { slug: "tay-son", school: "THCS Tây Sơn", place: "Hòa Cường, Đà Nẵng", pages: [1, 2], guide: G9_TAY_SON },
    { slug: "nguyen-van-troi", school: "THCS Nguyễn Văn Trỗi", place: "Bình Minh, Tây Ninh", pages: [8, 9], key: 10, guide: G9_NGUYEN_VAN_TROI,
      keyNote: "PDF: trang 1–7 là ma trận và bản đặc tả; trang 8–9 là đề. Hướng dẫn chấm ở trang 10–12, gồm điểm từng ý." },
    { slug: "vinh-yen", school: "THCS Vĩnh Yên", place: "Vĩnh Phúc, Phú Thọ", code: "868", pages: [1, 2, 3], guide: G9_VINH_YEN },
    { slug: "lam-son", school: "THCS Lam Sơn", place: "Bình Phú, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_LAM_SON },
    { slug: "thuc-hanh-sai-gon", school: "Trung học Thực hành Sài Gòn", place: "TP. Hồ Chí Minh", pages: [1, 2], guide: G9_THUC_HANH_SAI_GON },
    { slug: "dang-tan-tai", school: "THCS Đặng Tấn Tài", place: "Phước Long, TP. Hồ Chí Minh", pages: [1], guide: G9_DANG_TAN_TAI },
    { slug: "tang-nhon-phu-b", school: "THCS Tăng Nhơn Phú B", place: "Tăng Nhơn Phú, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_TANG_NHON_PHU_B },
    { slug: "nguyen-thi-minh-khai", school: "THCS Nguyễn Thị Minh Khai", place: "Thanh Khê, Đà Nẵng", pages: [1, 2], guide: G9_NGUYEN_THI_MINH_KHAI },
    { slug: "chu-van-an-da-nang", school: "THCS Chu Văn An – Đà Nẵng", place: "Thanh Khê, Đà Nẵng", pages: [1, 2], guide: G9_CHU_VAN_AN_DN },
    { slug: "do-dang-tuyen", school: "THCS Đỗ Đăng Tuyển", place: "Đà Nẵng", pages: [1, 2], guide: G9_DO_DANG_TUYEN },
    { slug: "pham-ngoc-thach", school: "THCS Phạm Ngọc Thạch", place: "Tân Hòa, TP. Hồ Chí Minh", pages: [1, 2], guide: G9_PHAM_NGOC_THACH },
    { slug: "ha-noi-amsterdam", school: "THPT chuyên Hà Nội – Amsterdam", minutes: 120, pages: [1], key: 2, guide: G9_HANOI_AMSTERDAM,
      reference: "Trang 1 là đề của trường. Trang 2–11 của PDF là lời giải tham khảo ghi tên Mai Thành Luân, không phải hướng dẫn chấm chính thức của trường." },
    { slug: "dong-da", school: "THCS Đống Đa", pages: [1], guide: G9_DONG_DA },
    { slug: "ta-quang-buu", school: "THCS và THPT Tạ Quang Bửu", pages: [1], guide: G9_TA_QUANG_BUU },
    { slug: "marie-curie", school: "THCS Marie Curie", pages: [1], guide: G9_MARIE_CURIE },
    ...G9_THANG_LOI,
  ];

  // Structured papers retain the printed marks at problem level. Only
  // authored explanations are shown when the source has no marking guide.
  const lessons = new Map(course.lessons.filter(l => Number.isInteger(l.num)).map(l => [l.num,l]));
  const examples = new Map();
  function studyPaper(paper,id) {
    const {school,code,edition=code ? `Mã ${code}` : '',guide:{groups,drills,questionWord='Bài'}} = paper;
    const links = [];
    const sections = groups.map(([number,points,parts,heading]) => {
      const tasks = parts.map(({label,lesson,topic,hint,answer,points:partPoints}) => {
        const target = lessons.get(lesson);
        const href = `#/g/9/lesson/${target.id}`;
        links.push(`<li>${label} · ${topic}: <a href="${href}">Bài ${lesson} · ${target.title}</a></li>`);
        if (!examples.has(target)) examples.set(target,[]);
        const source = paper.year ? `${school} · ${paper.year.replace('-', '–')}` : school;
        examples.get(target).push({id, school: source, code, edition, label, topic});
        const score = partPoints == null ? '' : ` · <small data-points="${partPoints}">${String(partPoints).replace('.',',')} điểm</small>`;
        return `<section class="exam-task" data-part="${label}"><h4>${label} · ${topic}${score}</h4>
          <details class="hint"><summary>Gợi ý bước đầu · ${label}</summary><p>${hint}</p></details>
          <details class="worked-answer"><summary>Xem cách giải · ${label}</summary>${answer}
            <p><a href="${href}">Ôn bài ${lesson}: ${target.title}</a></p>
          </details></section>`;
      }).join('');
      // null means that the paper does not print a score for this group.
      const total = points === null ? '' : ` data-total="${points}"`;
      const mark = points === null ? '' : ` · ${String(points).replace('.',',')} điểm`;
      return `<section class="exam-group"${total}><h3>${heading ?? `${questionWord} ${number}`}${mark}</h3>${tasks}</section>`;
    }).join('');
    const practice = drills.map(([prompt,answer],i)=>`<li>${prompt}
      <details class="check exam-drill"><summary>Đối chiếu câu ${i+1}</summary><p>${answer}</p></details></li>`).join('');
    return {
      body: schoolReviewMenu(links),
      walkthrough: () => `<h2>Chữa đề từng bước · ${school}${edition ? ' · '+edition : ''}</h2>
        <p>${groups.every(([,points])=>points===null) ? 'Đề không ghi điểm từng phần.' : 'Điểm ghi theo từng bài trong ảnh đề.'} ${paper.key?'':'PDF không kèm hướng dẫn chấm. '}Lời giải dưới đây do Học Toán biên soạn để tham khảo.</p>
        ${sections}<section><h3>Che lời giải rồi thử lại</h3><ol>${practice}</ol></section>`,
    };
  }
  for (const [i, paper] of papers.entries()) {
    // The original Hà Nội collection predates the nationwide place field.
    const { slug, school, place = 'Hà Nội', code, edition = code ? `Mã ${code}` : "", year = "2025-2026", minutes = 90, pages, key } = paper;
    const prefix = `de/hk1-toan9-${year}/${slug}`;
    const pdf = `${prefix}.pdf`;
    const id = `g9-hk1-${year}-${slug}${code ? "-" + code.toLowerCase() : ""}`;
    course.lessons.push({
      id,
      num: `Đ${i + 1}`, chapter,
      title: `Đề cuối kỳ I – ${school}${edition ? " · " + edition : ""}`,
      summary: `${place ? place + " · " : ""}${year.replace("-", "–")} · ${minutes} phút · ${pages.length} trang đề`,
      paperNote: `Toán 9 · ${place ? place + " · " : ""}Năm học ${year.replace("-", "–")} · ${minutes} phút. ${paper.note ? paper.note + ' ' : ''}Bấm vào ảnh để xem lớn.`,
      pages: pages.map(n => `${prefix}-${n}.jpg`),
      files: [
        { label: "Mở PDF gốc", href: `${pdf}#page=${pages[0]}` },
        ...(paper.masterPage ? [{label: 'Bản gộp · Đề gốc', href: `${pdf}#page=${paper.masterPage}`}] : []),
      ],
      ...(paper.guide ? studyPaper(paper,id) : { walkthrough: paper.walkthrough, body: '' }),
      solutionPDF: key ? `${pdf}#page=${key}` : null,
      ...(paper.keyNote ? { solutionPDFNote: paper.keyNote } : {}),
      ...(paper.reference ? { solutionPDFNote: paper.reference, solutionPDFLabel: `Xem lời giải tham khảo · trang ${key}` } : {}),
      exercises: [],
    });
  }
  for (const [lesson,refs] of examples) lesson.body += studyExamLinks(9,refs);
}
