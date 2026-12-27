// Mỗi mã đề có trang riêng. Số trang là số trang vật lý trong PDF.
{
  const course = COURSES.find(c => c.id === "7");
  const chapter = 11;
  const year = "2025-2026";
  course.examChapterId = chapter;
  course.chapters.push({
    id: chapter,
    label: "Đề thi",
    title: "Đề cuối học kỳ I Toán 7 – Hà Nội",
    intro: "Chọn trường và mã đề để xem đề gốc. Hãy làm đề trước khi mở lời giải hoặc hướng dẫn chấm nếu có.",
  });

  const papers = [
    { slug: "ly-son", school: "THCS Lý Sơn", code: "T701", pages: [1, 2], walkthrough: g7LySonWalkthrough },
    { slug: "ngo-gia-tu", school: "THCS Ngô Gia Tự", code: "01", pages: [1, 2], key: 3, walkthrough: g7NgoGiaTuWalkthrough },
    { slug: "hat-mon", school: "THCS Hát Môn", pages: [8, 9, 10], key: 11, walkthrough: g7HatMonWalkthrough },
    { slug: "nguyen-binh-khiem", school: "THCS Nguyễn Bỉnh Khiêm", code: "701", pages: [1, 2], walkthrough: g7NguyenBinhKhiemWalkthrough },
    { slug: "giang-bien", school: "THCS Giang Biên", code: "1", pages: [12, 13], key: 14, walkthrough: g7GiangBien1Walkthrough },
    { slug: "giang-bien", school: "THCS Giang Biên", code: "2", pages: [18, 19], key: 20, walkthrough: g7GiangBien2Walkthrough },
    { slug: "do-ngoc-du", school: "THCS Đỗ Ngọc Du", pages: [3, 4], key: 5, walkthrough: g7DoNgocDuWalkthrough },
    { slug: "duc-giang", school: "THCS Đức Giang", pages: [1], key: 2, walkthrough: g7DucGiangWalkthrough },
    { slug: "ai-mo", school: "THCS Ái Mộ", code: "701", pages: [1, 2], key: 5, walkthrough: g7AiMo701Walkthrough },
    { slug: "ai-mo", school: "THCS Ái Mộ", code: "702", pages: [3, 4], key: 8, walkthrough: g7AiMo702Walkthrough },
    { slug: "ngoc-thuy", school: "THCS Ngọc Thụy", code: "T7-CK1-711", pages: [1], walkthrough: g7NgocThuyWalkthrough },
    { slug: "phuc-dong", school: "THCS Phúc Đồng", code: "701", pages: [1, 2], walkthrough: g7PhucDong701Walkthrough },
    { slug: "phuc-dong", school: "THCS Phúc Đồng", code: "702", pages: [3, 4], walkthrough: g7PhucDong702Walkthrough },
    { slug: "phuc-dong", school: "THCS Phúc Đồng", code: "703", pages: [5, 6], walkthrough: g7PhucDong703Walkthrough },
    { slug: "le-ngoc-han", school: "THCS Lê Ngọc Hân", pages: [1, 2], key: 3, walkthrough: g7LeNgocHanWalkthrough },
    { slug: "ngoc-lam", school: "THCS Ngọc Lâm", code: "701", pages: [1, 2], walkthrough: g7NgocLam701Walkthrough },
    { slug: "ngoc-lam", school: "THCS Ngọc Lâm", code: "702", pages: [3, 4], walkthrough: g7NgocLam702Walkthrough },
    { slug: "tan-trieu", school: "THCS Tân Triều", pages: [1, 2], key: 3, walkthrough: g7TanTrieuWalkthrough },
    { slug: "thai-thinh", school: "THCS Thái Thịnh", pages: [1, 2], walkthrough: g7ThaiThinhWalkthrough },
    { slug: "thanh-cong", school: "THCS Thành Công", pages: [1, 2], walkthrough: g7ThanhCongWalkthrough },
  ];

  const lessons = new Map(course.lessons.filter(l => !l.activityLabel).map(l => [l.num,l]));
  const examples = new Map();
  for (const [i, { slug, school, code, pages, key, walkthrough }] of papers.entries()) {
    const prefix = `de/hk1-toan7-${year}/${slug}`;
    const pdf = `${prefix}.pdf`;
    const id = `g7-hk1-${year}-${slug}${code ? "-" + code.toLowerCase() : ""}`;
    const plan = grade7Guide(slug,code);
    const review = plan.map(([label,,n]) => {
      const lesson = lessons.get(n);
      if (!examples.has(lesson)) examples.set(lesson,[]);
      examples.get(lesson).push({id, school, code, label});
      return `<li>${label}: <a href="#/g/7/lesson/${lesson.id}">Bài ${n} · ${lesson.title}</a></li>`;
    });
    course.lessons.push({
      id,
      num: `Đ${i + 1}`, chapter,
      title: `Đề cuối kỳ I – ${school}${code ? " · Mã " + code : ""}`,
      summary: `Hà Nội · 2025–2026 · 90 phút · ${pages.length} trang đề${walkthrough ? " · Có lời giải từng bước" : ""}`,
      paperNote: "Toán 7 · Năm học 2025–2026 · 90 phút. Bấm vào ảnh để xem lớn.",
      pages: pages.map(n => `${prefix}-${n}.jpg`),
      files: [{ label: "Mở PDF gốc", href: `${pdf}#page=${pages[0]}` }],
      solutionPDF: key ? `${pdf}#page=${key}` : null,
      walkthrough: () => guidedSchoolPaper(plan,walkthrough(),slug,code),
      body: schoolReviewMenu(review),
      exercises: [],
    });
  }
  for (const [lesson,refs] of examples) lesson.body += studyExamLinks(7,refs);
}
