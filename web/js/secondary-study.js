// Shared worked examples. All content is authored locally; no student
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
        ${this.extra?.length ? `<section class="example"><h3>Tự luyện trên giấy</h3>
          <ol>${this.extra.map(([prompt])=>`<li>${prompt}</li>`).join('')}</ol>
          <details class="check"><summary>Đối chiếu câu tự luyện</summary>
            <ol>${this.extra.map(([,answer])=>`<li>${answer}</li>`).join('')}</ol>
          </details></section>` : ''}
        ${studyExamLinks(grade, this.examExamples)}`;
    },
  };
}

function studyExamLinks(grade, examples) {
  if (!examples.length) return '';
  const first = examples[0];
  const sharedSchool = examples.every(e => e.school === first.school && e.code);
  const intro = sharedSchool ? `${first.school} · Tìm đúng mã và số câu trong ảnh đề.` : 'Tìm đúng trường và số câu trong ảnh đề.';
  const links = examples.map(e => {
    const source = [!sharedSchool && e.school, e.edition || (e.code && `Mã ${e.code}`)].filter(Boolean).join(' · ');
    return `<li><a href="#/g/${grade}/lesson/${e.id}">${source} · ${e.label}${e.topic ? ` · ${e.topic}` : ''}</a></li>`;
  });
  return `<details class="check exam-examples"><summary>Thử sức với đề ${first.session || 'cuối kỳ I'}</summary>
    <p>${intro} Hãy thử làm trước khi mở gợi ý.</p><ul>${links.join('')}</ul>
  </details>`;
}

// The original Grade 7 and 8 walkthroughs use literal, non-nested <section>
// boundaries. Keep each fragment intact, including all diagrams and marking
// notes. Refuse mismatched headings instead of silently shifting the hints.
function guidedSchoolPaper(plan,source,slug,code) {
  const groups=source.split('<section>');
  const [title,notes]=groups.shift().split('</h2>');
  const practice=groups.pop();
  if (!notes || !practice?.includes('Che lời giải rồi thử lại') || plan?.length!==groups.length) {
    throw new Error(`Unexpected walkthrough sections: ${slug} ${code??''}`);
  }
  const tasks=groups.map((group,i)=>{
    const [label,firstStep]=plan[i];
    const hint=typeof firstStep==='string'?firstStep:firstStep[code];
    const heading=group.trimStart().split('</h3>')[0];
    const prefix=`<h3>${label}`;
    if (!hint || !(heading===prefix || heading.startsWith(prefix+' ·') || heading.startsWith(prefix+':'))) {
      throw new Error(`Missing or misplaced hint: ${slug} ${code??''} ${label}`);
    }
    return `<section class="exam-task guided-group"><h4>${label}</h4>
      <details class="hint"><summary>Gợi ý bước đầu · ${label}</summary><p>${hint}</p></details>
      <details class="worked-answer"><summary>Xem cách giải · ${label}</summary>
        <section>${group}
      </details></section>`;
  });
  return `${title}</h2><p>Chọn gợi ý cho câu đang làm. Mở cách giải khi muốn đối chiếu; các câu khác vẫn được che.</p>
    ${tasks.join('')}
    <details class="check marking-note"><summary>Lưu ý khi đối chiếu đề</summary>${notes}</details>
    <section>${practice}`;
}

function schoolReviewMenu(links) {
  return `<details class="check exam-review"><summary>Ôn theo câu trong đề</summary>
    <p>Chọn một bài để xem lại cách làm mà chưa cần mở đáp án của đề này.</p><ul>${links.join('')}</ul></details>`;
}

function addPhungKhacKhoanFinals(grade, editions, pageCount, questionsFor, practice) {
  addSchoolFinals({grade, editions, pageCount, questionsFor, practice,
    school:'THPT Phùng Khắc Khoan', place:'Thạch Thất, Hà Nội', slug:'phung-khac-khoan', sections:'bốn'});
}

// Physical PDF pages are specified per code. A label such as II.1a can be
// supplied for a subquestion; otherwise number the questions within a group.
function addSchoolFinals({grade, editions, pageCount, questionsFor, practice, school, place, slug, sections}) {
  const course = COURSES.find(c => c.id === String(grade));
  const lessons = new Map(course.lessons.filter(l => l.examExamples).map(l => [l.num, l]));
  const base = `de/hk1-toan${grade}-2025-2026/${slug}`;
  function walkthrough(p, groups) {
    return `<h2>Lời giải tham khảo · Mã ${p.code}</h2>
      <p>Giữ bài làm bên cạnh. Mở gợi ý nếu em chưa tìm được bước đầu. Đáp số và phép tính nằm trong mục riêng của từng câu.</p>
      ${groups.map(([roman, title, questions]) => `<section><h3>Phần ${roman} · ${title}</h3>
        ${questions.map(({ lesson, topic, hint, answer, explanation, label, points }) => {
          const review = lessons.get(lesson);
          const score = points == null ? '' : ` · ${String(points).replace('.',',')} điểm`;
          return `<section class="exam-task" data-part="${label}"${points == null ? '' : ` data-points="${points}"`}><h4>${label} · ${topic}${score}</h4>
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
  course.chapters.push({id:11, label:'Đề thi', title:`Đề cuối học kỳ I Toán ${grade}`, intro:`${school} – ${place}. Chọn đúng mã trên đầu trang đề. Mỗi mã có lời giải và tiến độ riêng.`});
  for (const [i, p] of editions.entries()) {
    const id = `g${grade}-hk1-2025-2026-${slug}-${p.code}`;
    const groups = questionsFor(p).map(([roman,title,questions]) => [roman,title,
      questions.map((question,j) => ({label:`${roman}.${j+1}`, ...question}))]);
    // One example per topic, even when the school reorders it in other codes.
    for (const [, , questions] of groups) {
      questions.forEach(({lesson, topic, label}) => {
        const examples = lessons.get(lesson).examExamples;
        if (!examples.some(e => e.school === school && e.topic === topic)) {
          examples.push({id, school, code:p.code, label, topic});
        }
      });
    }
    course.lessons.push({
      id, num: `Đ${i+1}`, chapter: course.examChapterId,
      title: `Đề cuối kỳ I – ${school} · Mã ${p.code}`,
      summary: `${place} · 2025–2026 · 90 phút · ${pageCount} trang đề`,
      paperNote: `Toán ${grade} · Mã ${p.code} · 90 phút. Làm cả ${sections} phần trên giấy. Ảnh đề và PDF gốc được giữ nguyên.`,
      files: [{label:'Mở PDF gốc', href:`${base}.pdf#page=${p.page}`}],
      pages: Array.from({length:pageCount}, (_, n) => `${base}-${p.page+n}.jpg`),
      solutionPDF: `${base}.pdf#page=${p.key}`,
      solutionPDFNote: p.keyNote,
      body: '', exercises: [], walkthrough: () => walkthrough(p, groups),
    });
  }
}
