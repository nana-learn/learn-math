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

  let number = 0;
  for (const { slug, school, place, minutes = 90, reference, variants } of papers) {
    const prefix = `de/gk1-toan8-${year}/${slug}`;
    for (const { code, pages, key, walkthrough } of variants) {
      const answerNote = walkthrough ? "Có lời giải từng bước" : reference ? "Có lời giải tham khảo" : "Có hướng dẫn chấm";
      course.lessons.push({
        id: `g8-gk1-${year}-${slug}${code ? "-" + code.toLowerCase() : ""}`,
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
        walkthrough,
        body: "",
        exercises: [],
      });
    }
  }
}
