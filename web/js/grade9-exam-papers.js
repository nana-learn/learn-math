// Mỗi mã đề là một bài riêng, kể cả khi nhiều mã dùng chung một PDF.
{
  const course = COURSES.find(c => c.id === "9");
  const chapter = 11;
  course.examChapterId = chapter;
  course.chapters.push({ id: chapter, label: "Đề thi", title: "Đề giữa kỳ I và cuối kỳ I Toán 9 – Hà Nội",
    intro: "Chọn đề giữa kỳ I hoặc cuối kỳ I theo trường và mã đề. Mỗi đề có trang riêng để xem đề gốc và lời giải từng bước." });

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
    { slug: "trinh-the-xuong", school: "THCS Trịnh Thế Xương", term: "gk1", year: "2026-2027", pages: [1, 2], key: 3, walkthrough: g9TrinhTheXuongWalkthrough },
  ];
  for (const [i, paper] of papers.entries()) {
    const { slug, school, code, term = "hk1", year = "2025-2026", minutes = 90, pages, key } = paper;
    const termLabel = term === "gk1" ? "giữa kỳ I" : "cuối kỳ I";
    const prefix = `de/${term}-toan9-${year}/${slug}`;
    const pdf = `${prefix}.pdf`;
    course.lessons.push({
      id: `g9-${term}-${year}-${slug}${code ? "-" + code.toLowerCase() : ""}`,
      num: `Đ${i + 1}`, chapter,
      title: `Đề ${termLabel} – ${school}${code ? " · Mã " + code : ""}`,
      summary: `${year.replace("-", "–")} · ${minutes} phút · ${pages.length} trang đề`,
      paperNote: `Toán 9 · Năm học ${year.replace("-", "–")} · ${minutes} phút. Bấm vào ảnh để xem lớn.`,
      pages: pages.map(n => `${prefix}-${n}.jpg`),
      files: [{ label: "Mở PDF gốc", href: `${pdf}#page=${pages[0]}` }],
      walkthrough: paper.walkthrough,
      solutionPDF: key ? `${pdf}#page=${key}` : null,
      body: "",
      exercises: [],
    });
  }
}
