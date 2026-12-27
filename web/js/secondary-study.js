// Grades 10–11 share this structure. All content is authored locally; no student
// input is interpolated. The exam index is attached after the course registry.
function studyLesson(grade, exercises, figure, num, chapter, title, summary, concept, question, hint, steps, check) {
  return {
    id: `g${grade}-b${num}`, num, chapter, title, summary, exercises, examExamples: [],
    get body() {
      return `<p>${summary}</p>
        <div class="definition">${concept}</div>
        ${figure(num)}
        <section class="example worked-example">
          <h2>Thử giải trên giấy</h2><p>${question}</p>
          <details class="hint"><summary>Bắt đầu từ đâu?</summary><p>${hint}</p></details>
          <details class="check"><summary>Xem lời giải từng bước</summary>
            <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
            <p><strong>Kiểm tra lại.</strong> ${check}</p>
          </details>
        </section>
        ${this.examExamples.length ? `<details class="check exam-examples"><summary>Thử sức với đề cuối kỳ I</summary>
          <p>THPT Phùng Khắc Khoan · Tìm đúng mã và số câu trong ảnh đề. Hãy thử làm trước khi mở gợi ý.</p>
          <ul>${this.examExamples.map(e => `<li><a href="#/g/${grade}/lesson/${e.id}">Mã ${e.code} · ${e.label} · ${e.topic}</a></li>`).join('')}</ul>
        </details>` : ''}`;
    },
  };
}

// The two grades have the same four-section final but different page counts,
// codes and keys. Only the original scans and PDF are shown before the reveal.
function addPhungKhacKhoanFinals(grade, editions, pageCount, questionsFor, practice) {
  const course = COURSES.find(c => c.id === String(grade));
  const lessons = new Map(course.lessons.filter(l => l.examExamples).map(l => [l.num, l]));
  const base = `de/hk1-toan${grade}-2025-2026/phung-khac-khoan`;
  function walkthrough(p, groups) {
    return `<h2>Lời giải tham khảo · Mã ${p.code}</h2>
      <p>Giữ bài làm bên cạnh. Mở gợi ý nếu em chưa tìm được bước đầu. Đáp số và phép tính nằm trong mục riêng của từng câu.</p>
      ${groups.map(([roman, title, questions]) => `<section><h3>Phần ${roman} · ${title}</h3>
        ${questions.map(({ lesson, topic, hint, answer, explanation }, i) => {
          const label = `${roman}.${i+1}`;
          const review = lessons.get(lesson);
          return `<section class="exam-task" data-part="${label}"><h4>${label} · ${topic}</h4>
            <details class="hint"><summary>Gợi ý bước đầu</summary><p>${hint}</p></details>
            <details class="check worked-answer"><summary>Xem cách giải · ${label}</summary>
              <p><strong>${answer}</strong></p>${explanation}
              <p><a href="#/g/${grade}/lesson/${review.id}">Ôn bài ${lesson}: ${review.title}</a></p>
            </details></section>`;
        }).join('')}</section>`).join('')}
      ${practice}
      ${p.written ? `<div class="paper-links"><a class="btn ghost" href="${base}.pdf#page=${p.written}" target="_blank" rel="noopener">Hướng dẫn chấm phần IV · trang ${p.written}</a></div>` : ''}`;
  }
  course.examChapterId = 11;
  course.chapters.push({id:11, label:'Đề thi', title:`Đề cuối học kỳ I Toán ${grade}`, intro:'THPT Phùng Khắc Khoan – Thạch Thất, Hà Nội. Chọn đúng mã trên đầu trang đề. Mỗi mã có lời giải và tiến độ riêng.'});
  for (const [i, p] of editions.entries()) {
    const id = `g${grade}-hk1-2025-2026-phung-khac-khoan-${p.code}`;
    const groups = questionsFor(p);
    // One example per topic, even when the school reorders it in other codes.
    for (const [roman, , questions] of groups) {
      questions.forEach(({lesson, topic}, j) => {
        const examples = lessons.get(lesson).examExamples;
        if (!examples.some(e => e.topic === topic)) {
          examples.push({id, code: p.code, label: `${roman}.${j+1}`, topic});
        }
      });
    }
    course.lessons.push({
      id, num: `Đ${i+1}`, chapter: course.examChapterId,
      title: `Đề cuối kỳ I – THPT Phùng Khắc Khoan · Mã ${p.code}`,
      summary: `Thạch Thất, Hà Nội · 2025–2026 · 90 phút · ${pageCount} trang đề`,
      paperNote: `Toán ${grade} · Mã ${p.code} · 90 phút. Làm cả bốn phần trên giấy. Ảnh đề và PDF gốc được giữ nguyên.`,
      files: [{label:'Mở PDF gốc', href:`${base}.pdf#page=${p.page}`}],
      pages: Array.from({length:pageCount}, (_, n) => `${base}-${p.page+n}.jpg`),
      solutionPDF: `${base}.pdf#page=${p.key}`,
      solutionPDFNote: p.keyNote,
      body: '', exercises: [], walkthrough: () => walkthrough(p, groups),
    });
  }
}
