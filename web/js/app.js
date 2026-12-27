const STORE_NAME = "htoan";
const OLD_STORE = "htoan9";

function isProgressMap(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function loadState() {
  try {
    const state = JSON.parse(localStorage.getItem(STORE_NAME));
    return isProgressMap(state) ? state : {};
  } catch {
    return {};
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORE_NAME, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function getState() {
  const s = loadState();
  if (!isProgressMap(s.progress)) {
    s.progress = {};
  }
  const first = Object.keys(s.progress)[0];
  if (
    first &&
    !s.progress["9"] &&
    s.progress[first] &&
    typeof s.progress[first].score === "number"
  ) {
    s.progress = { "9": s.progress };
    saveState(s);
  }
  try {
    const old = JSON.parse(localStorage.getItem(OLD_STORE) || "null");
    if (isProgressMap(old?.progress) && Object.keys(s.progress["9"] || {}).length === 0) {
      const p = old.progress;
      s.progress["9"] = isProgressMap(p["9"]) && p["9"].score == null ? p["9"] : p;
      saveState(s);
    }
  } catch {
    /* ignore */
  }
  return s;
}

function progressFor(courseId) {
  const progress = getState().progress[courseId];
  return isProgressMap(progress) ? progress : {};
}

// Quizzes store a score, self-checked papers store only { done: true }. Null undoes a mark.
function saveLessonProgress(courseId, id, result) {
  const s = getState();
  if (!isProgressMap(s.progress[courseId])) s.progress[courseId] = {};
  if (result === null) delete s.progress[courseId][id];
  else s.progress[courseId][id] = { ...result, at: Date.now() };
  return saveState(s);
}

function lessonDone(lesson, progress) {
  const entry = progress[lesson.id];
  if (!lesson.exercises.length) return entry?.done === true;
  return Number.isInteger(entry?.score) && Number.isInteger(entry.total) &&
    entry.total > 0 && entry.score >= 0 && entry.score <= entry.total;
}

function countDone(lessons, progress) {
  return lessons.filter(l => lessonDone(l, progress)).length;
}

function courseProgress(course) {
  const progress = progressFor(course.id);
  // Chapter 0 is direct-link practice. Neither it nor retired IDs count toward the syllabus.
  const listed = course.lessons.filter(l => l.chapter !== 0);
  return { progress, n: listed.length, done: countDone(listed, progress) };
}

function chapterProgress(course, ch, items, progress) {
  if (!items.length) return "Chưa có bài học";
  const unit = ch.id === course.examChapterId ? "đề" : "bài";
  return `${countDone(items, progress)}/${items.length} ${unit} đã làm`;
}

function courseById(id) {
  return COURSES.find((c) => c.id === String(id));
}

function typeset(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
  }
}

function youtubeIdFor(lesson) {
  const raw =
    (typeof VIDEOS !== "undefined" && VIDEOS[lesson.id]) || lesson.youtube || "";
  const id = String(raw).trim();
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
}

function chapterVideoBlock(ch) {
  if (!ch?.chapterVideo) return "";
  const { title, path, sections } = ch.chapterVideo;
  const buttons = sections.map(([seconds, label]) => {
    const time = `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
    return `<button type="button" data-start="${seconds}">${time} · ${escapeHtml(label)}</button>`;
  }).join("");
  return `<section class="watch chapter-video" aria-label="Video bài giảng">
    <h2>${escapeHtml(title)}</h2>
    <video controls playsinline preload="none" poster="${path}/poster.jpg" src="${path}/lesson.mp4" aria-label="${escapeHtml(title)}">
      <track kind="captions" src="${path}/vi.vtt" srclang="vi" label="Tiếng Việt">
    </video>
    <div class="actions">${buttons}</div>
    <p class="video-info">Thuyết minh và phụ đề tiếng Việt · <a href="${path}/lesson.mp4" download>Tải video</a></p>
  </section>`;
}

function youtubeEmbedUrl(id) {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&playsinline=1`;
}

function videoBlock(lesson) {
  const override = youtubeIdFor(lesson);
  const episodes = override || typeof VTV7_BY_LESSON === "undefined"
    ? []
    : VTV7_BY_LESSON[lesson.id] || [];
  const first = episodes.length ? VTV7_TOAN2[episodes[0]] : null;
  if (!override && !first) return "";
  const id = override || first.id;
  const title = first ? `VTV7 · ${first.title}` : `Video bài ${lesson.num}`;
  const choices = episodes.length > 1
    ? `<div class="actions episode-list" role="group" aria-label="Chọn video">
        ${episodes.map((n, i) => `
          <button type="button" data-episode="${n}" aria-pressed="${i === 0}">${escapeHtml(VTV7_TOAN2[n].title)}</button>`).join("")}
      </div>`
    : first ? `<p>${escapeHtml(first.title)}</p>` : "";
  return `
    <section class="watch youtube-lesson">
      <h2>${first ? "Học cùng VTV7" : "Xem giải thích"}</h2>
      ${choices}
      <div class="video">
        <iframe
          src="${escapeHtml(youtubeEmbedUrl(id))}"
          title="${escapeHtml(title)}"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
      <p class="video-info">
        <a class="youtube-link" href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}" target="_blank" rel="noopener noreferrer">Mở trên YouTube</a>
        ${first ? ` · <a href="${VTV7_PLAYLIST}" target="_blank" rel="noopener noreferrer">Danh sách Toán 2 của VTV7</a>` : ""}
      </p>
    </section>`;
}

function setChrome(course) {
  document.title = course ? `${course.title} · Học Toán` : "Học Toán";
  const nav = document.getElementById("main-nav");
  if (!nav) return;
  nav.innerHTML = course
    ? `<a href="#/">Các lớp</a><a href="#/g/${course.id}/lessons">Bài học</a>`
    : `<a href="#/">Các lớp</a>`;
}

function gradeCard(course) {
  const { n, done } = courseProgress(course);
  const inner = `
    <span class="stamp">${escapeHtml(course.level)}</span>
    <p class="grade-num">${course.grade}</p>
    <h3>${escapeHtml(course.title)}</h3>
    <p>${n ? `${done}/${n} bài` : "Sắp có bài học"}</p>`;
  if (!n) return `<article class="card soon">${inner}</article>`;
  return `<a class="card" href="#/g/${course.id}">${inner}</a>`;
}

function examCard() {
  const course = COURSES.find((c) => c.id === "thi10");
  if (!course) return "";
  const { n, done } = courseProgress(course);
  return `
    <a class="card" href="#/g/${course.id}">
      <span class="stamp">Toán · Hà Nội</span>
      <h3>${escapeHtml(course.title)}</h3>
      <p>${n ? `${done}/${n} bài · đề không chuyên` : "Sắp có bài"}</p>
    </a>`;
}

function chapterStamp(ch) {
  return ch.label || `Chương ${ch.id}`;
}

function chapterHeading(ch) {
  const name = escapeHtml(ch.title);
  return ch.label ? `${escapeHtml(ch.label)}. ${name}` : `Chương ${ch.id}. ${name}`;
}

function homeView() {
  const th = COURSES.filter((c) => c.level === "Tiểu học");
  const thcs = COURSES.filter((c) => c.level === "THCS");
  const thpt = COURSES.filter((c) => c.level === "THPT");
  const thSection = th.length
    ? `<p class="section-label">Tiểu học</p>
    <div class="grid grades">${th.map(gradeCard).join("")}</div>`
    : "";
  return `
    <section class="hero">
      <h1>Xin chào, cùng học Toán.</h1>
      <p class="lede">
        Bài học theo chương trình GDPT 2018, bám sát SGK Kết nối tri thức.
        Chọn lớp để vào bài. Làm xong, trang nhớ chỗ em đã tới trên máy này.
      </p>
    </section>
    <p class="section-label">Thi vào 10</p>
    <div class="grid">${examCard()}</div>
    ${thSection}
    <p class="section-label">Trung học cơ sở</p>
    <div class="grid grades">${thcs.map(gradeCard).join("")}</div>
    <p class="section-label">Trung học phổ thông</p>
    <div class="grid grades">${thpt.map(gradeCard).join("")}</div>
  `;
}

function paperLinks(items) {
  if (!items || !items.length) return "";
  return `<div class="paper-links">${items
    .map(
      (p) =>
        `<a class="btn ghost" href="${escapeHtml(p.href)}" target="_blank" rel="noopener">${escapeHtml(p.label)}</a>`
    )
    .join("")}</div>`;
}

function paperView(lesson) {
  const pages = lesson.pages || [];
  const files = lesson.files || [];
  if (!pages.length && !files.length) return "";
  const imgs = pages
    .map(
      (src, i) =>
        `<a href="${escapeHtml(src)}" target="_blank" rel="noopener"><img src="${escapeHtml(src)}" alt="${escapeHtml(lesson.title)} · Trang đề gốc ${i + 1}/${pages.length}"></a>`
    )
    .join("");
  return `
    <p class="note">${escapeHtml(lesson.paperNote || "Đề gốc ở ngay dưới. Phần chữ là câu hỏi. Mở “Đáp án” sau khi đã tự làm.")}</p>
    ${paperLinks(files)}
    ${imgs ? `<div class="paper-pages">${imgs}</div>` : ""}
  `;
}

function examLessonsBlock(course, progress) {
  const exams = course.lessons.filter((l) => l.pages && l.pages.length);
  if (!exams.length) return "";
  const order = ["tv10-hn2026", "tv10-hn2025", "tv10-hn2024", "tv10-10", "tv10-12"];
  exams.sort((a, b) => {
    const ia = order.indexOf(a.id);
    const ib = order.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  const rows = exams
    .map(
      (l) => `
      <a class="lesson-row" href="#/g/${course.id}/lesson/${l.id}">
        <div class="meta"><span>Đề</span>${lessonMark(l, progress)}</div>
        <strong>${escapeHtml(l.title)}</strong>
        <p>${escapeHtml(l.summary)}</p>
      </a>`
    )
    .join("");
  return `<section>
    <h2>Đề</h2>
    <p class="note">${escapeHtml(course.examListNote || "Bấm tên đề để xem câu hỏi. Đáp án nằm trong bài và đang đóng.")}</p>
    <div class="lesson-list">${rows}</div>
  </section>`;
}

function papersBlock(course) {
  const papers = course.papers || [];
  if (!papers.length) return "";
  const cards = papers
    .map((p) => {
      const page = (p.pages && p.pages[0]) || "";
      const thumb = page
        ? `<img src="${escapeHtml(page)}" alt="${escapeHtml(p.title)}">`
        : "";
      const lessonHref = p.lessonId ? `#/g/${course.id}/lesson/${p.lessonId}` : "";
      const heading = lessonHref
        ? `<a href="${lessonHref}"><h3>${escapeHtml(p.title)}</h3></a>`
        : `<h3>${escapeHtml(p.title)}</h3>`;
      return `<article class="card">
        ${lessonHref ? `<a href="${lessonHref}">${thumb}</a>` : thumb}
        ${heading}
        <p>${escapeHtml(p.note || "")}</p>
        ${paperLinks(p.files)}
      </article>`;
    })
    .join("");
  return `<section>
    <h2>File gốc</h2>
    <p class="note">Ảnh và PDF. Bấm tên đề để vào bài có câu hỏi và đáp án.</p>
    <div class="grid">${cards}</div>
  </section>`;
}

function parentGuideBlock(course, progress) {
  const guide = course.parentGuide;
  if (!guide) return "";
  const chapters = course.chapters || [];
  let focusCh = null;
  let focusNote = "";
  for (const ch of chapters) {
    const items = course.lessons.filter((l) => l.chapter === ch.id);
    if (!items.length) continue;
    const done = countDone(items, progress);
    if (done < items.length) {
      focusCh = ch;
      focusNote =
        done === 0
          ? `Con chưa làm chủ đề này — nên bắt đầu từ đây nếu đang học đúng tiến độ lớp.`
          : `Con đã làm ${done}/${items.length} bài trong chủ đề này — nên hoàn thành nốt trước khi sang chủ đề mới.`;
      break;
    }
  }
  if (!focusCh && chapters.length) {
    focusCh = chapters[chapters.length - 1];
    focusNote = "Con đã chạm mọi chủ đề trên máy này. Có thể ôn Mini đề hoặc bài còn điểm thấp.";
  }
  const tips = (guide.tips || [])
    .map((t) => `<li>${escapeHtml(t)}</li>`)
    .join("");
  const focusMeta =
    guide.chapterFocus && focusCh
      ? guide.chapterFocus.find((c) => c.id === focusCh.id)
      : null;
  return `
    <section class="parent-guide">
      <h2>Gợi ý cho phụ huynh</h2>
      <p>${escapeHtml(guide.intro || "")}</p>
      ${
        focusCh
          ? `<p class="note"><strong>Gợi ý hôm nay:</strong> Chủ đề ${focusCh.id}. ${escapeHtml(
              focusCh.title
            )}${focusMeta ? ` · ${escapeHtml(focusMeta.focus)}` : ""}. ${escapeHtml(
              focusNote
            )} <a href="#/g/${course.id}/ch/${focusCh.id}">Mở chủ đề</a></p>`
          : ""
      }
      <details>
        <summary>Xem thêm mẹo ôn</summary>
        <ul>${tips}</ul>
      </details>
    </section>`;
}

function courseView(course) {
  const { progress, n, done } = courseProgress(course);
  const first = course.lessons.find(l => l.num === 1);
  const featured = course.lessons.find((l) => l.id === course.featuredLessonId);
  return `
    <p class="back"><a href="#/">← Các lớp</a></p>
    <section class="hero">
      <span class="stamp">${escapeHtml(course.level)}</span>
      <h1>${escapeHtml(course.title)}</h1>
      <p class="lede">${escapeHtml(course.subtitle || course.blurb)}</p>
      ${
        n
          ? `<div class="actions">
              ${course.examChapterId ? `<a class="btn" href="#/g/${course.id}/ch/${course.examChapterId}">Đề thi</a>` : ""}
              <a class="btn" href="#/g/${course.id}/lessons">Vào bài học</a>
              ${first ? `<a class="btn ghost" href="#/g/${course.id}/lesson/${first.id}">Bắt đầu từ Bài 1</a>` : ""}
            </div>
            <p class="note">Đã hoàn thành ${done}/${n} bài.</p>`
          : `<p class="note">${escapeHtml(course.blurb)}</p>`
      }
    </section>
    ${featured ? `<section aria-label="Học từng bước">
      <h2>Học từng bước</h2>
      ${lessonLink(course, featured, progress)}
    </section>` : ""}
    ${parentGuideBlock(course, progress)}
    ${course.examChapterId ? "" : examLessonsBlock(course, progress)}
    ${papersBlock(course)}
    ${
      n
        ? `<div class="grid">
        ${course.chapters
          .map(
            (ch) => `
          <a class="card" href="#/g/${course.id}/ch/${ch.id}">
            <span class="stamp">${escapeHtml(chapterStamp(ch))}</span>
            <h3>${escapeHtml(ch.title)}</h3>
            <p>${chapterProgress(course, ch, course.lessons.filter(l => l.chapter === ch.id), progress)}</p>
          </a>`
          )
          .join("")}
      </div>`
        : ""
    }
  `;
}

function lessonMark(lesson, progress, kid = false) {
  if (!lessonDone(lesson, progress)) return kid ? `<span class="todo">Chưa làm</span>` : "";
  if (!lesson.exercises.length) return `<span class="done">Đã làm</span>`;
  const { score, total } = progress[lesson.id];
  return `<span class="done">${kid ? "Xong" : "Đã làm"} ${score}/${total}</span>`;
}

function lessonLink(course, lesson, progress) {
  const kid = course.id === "2" || course.level === "Tiểu học";
  const heading = kid ? lesson.summary || lesson.title : lesson.title;
  const sub = kid ? lesson.title : lesson.summary;
  const label = lesson.chapter === course.examChapterId
    ? `Đề ${String(lesson.num).replace(/^Đ/, '')}`
    : lesson.activityLabel || `Bài ${lesson.num}`;
  return `
    <a class="lesson-row" href="#/g/${course.id}/lesson/${lesson.id}">
      <div class="meta"><span>${escapeHtml(label)}</span>${lessonMark(lesson, progress, kid)}</div>
      <strong>${escapeHtml(heading)}</strong>
      ${kid ? "" : `<p>${escapeHtml(sub)}</p>`}
    </a>`;
}

function lessonsView(course) {
  const progress = progressFor(course.id);
  const blocks = course.chapters
    .map((ch) => {
      const items = course.lessons.filter((l) => l.chapter === ch.id);
      if (!items.length) return "";
      return `
      <section>
        <h2>${chapterHeading(ch)}</h2>
        <div class="lesson-list">
          ${items.map((l) => lessonLink(course, l, progress)).join("")}
        </div>
      </section>`;
    })
    .join("");
  return `<p class="back"><a href="#/g/${course.id}">← ${escapeHtml(course.title)}</a></p>${blocks || `<p class="note">${escapeHtml(course.blurb)}</p>`}`;
}

// Keep the last filter per grade across hash navigation, never in the saved
// progress record or URL. The search field is populated through .value only.
const paperFilters = new Map();

function paperSearchText(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

function paperYear(summary) {
  const match = summary.match(/\b(\d{4})\s*[-–]\s*(\d{4})\b/);
  return match ? `${match[1]}–${match[2]}` : '';
}

function paperSearchIndex(title, summary) {
  const text = paperSearchText(`${title} ${summary}`);
  const aliases = [];
  if (text.includes('ho chi minh')) aliases.push('tphcm', 'hcm');
  if (text.includes('ha noi')) aliases.push('hn');
  // Accept T9-01 as T901 too, but do not match a search for 01 to 901.
  const code = title.split(' · Mã ')[1];
  if (code) aliases.push(paperSearchText(code).replaceAll(' ', ''));
  // Page counts, durations and a compact spelling such as T901 must not
  // turn a search for code 1 or 901 into a match for the wrong paper.
  const numbers = new Set([...(title.match(/\d+/g) || []), ...(summary.match(/\b\d{4}\b/g) || [])]);
  // Read the edition at the end of the title, never the I in “kỳ I”.
  const roman = title.match(/ · (?:Đề|Mã) ([IVX]+)$/)?.[1].toLowerCase();
  if (roman) aliases.push('ma');
  return { searchable: [text, ...aliases].join(' '), numbers, roman, year: paperYear(summary) };
}

function paperMatches(index, terms, year = '') {
  if (year && year !== index.year) return false;
  return terms.every((term, i) => {
    if (/^\d+$/.test(term)) return index.numbers.has(term);
    // “Đề II” is a code, not a prefix of III. Keep “kỳ I” searchable
    // and don't interpret arbitrary syllables in school names as codes.
    const previous = terms[i - 1];
    const edition = index.roman || previous === 'de' || previous === 'ma';
    if (edition && previous !== 'ky' && previous !== 'ki' && /^(?:i{1,3}|iv|vi{0,3}|ix|x)$/.test(term)) {
      return index.roman === term;
    }
    return index.searchable.includes(term);
  });
}

function paperFilterBlock(items) {
  const years = [...new Set(items.map(l => paperYear(l.summary)).filter(Boolean))].sort().reverse();
  const year = years.length > 1 ? `<label class="paper-year">Năm học
    <select id="paper-year" aria-controls="paper-list"><option value="">Tất cả</option>
      ${years.map(y => `<option>${y}</option>`).join('')}
    </select></label>` : '';
  return `<form class="paper-filter" role="search" aria-label="Lọc đề thi" autocomplete="off">
    <label for="paper-query">Tìm theo trường, địa phương hoặc mã đề</label>
    <input id="paper-query" type="search" aria-controls="paper-list" placeholder="Có thể gõ không dấu" spellcheck="false">
    <div class="paper-filter-actions">
      ${year}
      <label><input id="paper-todo" type="checkbox" aria-controls="paper-list"> Chỉ đề chưa làm</label>
      <button type="button" class="btn ghost">Xóa bộ lọc</button>
    </div>
    <p role="status" aria-atomic="true">Hiện ${items.length}/${items.length} đề.</p>
  </form>`;
}

function bindPaperFilter(app, course) {
  const form = app.querySelector('.paper-filter');
  if (!form) return;
  const query = form.querySelector('#paper-query');
  const year = form.querySelector('#paper-year');
  const todo = form.querySelector('#paper-todo');
  const status = form.querySelector('[role="status"]');
  // Rebuild completion flags after returning from marking or unmarking a paper.
  const rows = [...app.querySelectorAll('#paper-list .lesson-row')].map(row => ({
    row, done: !!row.querySelector('.done'),
    index: paperSearchIndex(row.querySelector('strong').textContent, row.querySelector('p').textContent),
  }));
  const saved = paperFilters.get(course.id);
  query.value = saved?.query ?? '';
  if (year) year.value = saved?.year ?? '';
  todo.checked = saved?.todo ?? false;
  function update() {
    const terms = paperSearchText(query.value).split(' ').filter(Boolean);
    const selectedYear = year?.value ?? '';
    let shown = 0;
    for (const {row, done, index} of rows) {
      row.hidden = (todo.checked && done) || !paperMatches(index, terms, selectedYear);
      if (!row.hidden) shown++;
    }
    status.textContent = shown ? `Hiện ${shown}/${rows.length} đề.`
      : todo.checked && !terms.length ? (selectedYear ? `Em đã làm hết đề năm học ${selectedYear}.` : 'Em đã làm hết đề trong danh sách.')
      : 'Không tìm thấy đề phù hợp. Hãy thử từ khóa khác hoặc xóa bộ lọc.';
    paperFilters.set(course.id, { query: query.value, year: selectedYear, todo: todo.checked });
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', update);
  form.querySelector('button').addEventListener('click', () => {
    query.value = '';
    if (year) year.value = '';
    todo.checked = false;
    update();
    query.focus();
  });
  update();
}

function chapterView(course, chapterId) {
  const ch = course.chapters.find((c) => String(c.id) === String(chapterId));
  if (!ch) {
    return `<p>Không tìm thấy chương.</p><p><a href="#/g/${course.id}">← ${escapeHtml(course.title)}</a></p>`;
  }
  const items = course.lessons.filter((l) => String(l.chapter) === String(ch.id));
  const progress = progressFor(course.id);
  const rows = items.map((l) => lessonLink(course, l, progress)).join("");
  const exams = ch.id === course.examChapterId;
  const kid = course.id === "2" || course.level === "Tiểu học";
  const next = kid && items.length ? items.find(l => !lessonDone(l, progress)) || items[0] : null;
  return `
    <p class="back"><a href="#/g/${course.id}">← ${escapeHtml(course.title)}</a></p>
    <section class="${kid ? "grade-2" : ""}">
      <span class="stamp">${escapeHtml(kid ? "Toán lớp 2" : chapterStamp(ch))}</span>
      <h2>${escapeHtml(ch.title)}</h2>
      ${ch.intro ? `<p class="lede kid-today">${escapeHtml(ch.intro)}</p>` : ""}
      ${chapterVideoBlock(ch)}
      <p class="quiz-lead">${chapterProgress(course, ch, items, progress)}.</p>
      ${next ? `<p class="actions" style="margin:0.6rem 0 1rem"><a class="btn" href="#/g/${course.id}/lesson/${next.id}">Học tiếp: Bài ${next.num}</a></p>` : ""}
      ${
        ch.pairs && ch.pairs.length
          ? `<div class="pair-board">
              <p><strong>Cặp đủ 10.</strong> Thuộc các cặp này rồi hãy làm bài.</p>
              <div class="pair-row">${ch.pairs
                .map((p) => `<span class="pair-chip">${p.a} + ${p.b}</span>`)
                .join("")}</div>
              ${
                ch.line
                  ? `<p class="quiz-lead">Đếm đến 20</p><div class="pair-row">${ch.line
                      .map((n) => `<span class="pair-chip line">${n}</span>`)
                      .join("")}</div>`
                  : ""
              }
            </div>`
          : ""
      }
      ${
        ch.samples && ch.samples.length
          ? `<div class="ch-samples">${ch.samples
              .map(
                (s) => `<article class="ch-sample">
                  <p class="stamp">${escapeHtml(s.title)}</p>
                  <p class="ch-sample-q">${escapeHtml(s.q)}</p>
                  <p>${escapeHtml(s.how)}</p>
                  <p class="ch-sample-a">Đáp: ${escapeHtml(s.a)}</p>
                </article>`
              )
              .join("")}</div>`
          : ""
      }
      ${
        ch.tips && ch.tips.length
          ? `<ul class="ch-tips">${ch.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
          : ""
      }
      ${
        ch.checks && ch.checks.length
          ? `<form id="ch-check" class="ch-check">
              <h3 class="ch-group">Thử 3 câu</h3>
              <p class="quiz-lead">Nhìn cặp đủ 10. Đọc từ trong câu, rồi chọn.</p>
              ${ch.checks
                .map((q, i) => {
                  const choices = q.choices
                    .map(
                      (c, j) =>
                        `<label><input type="radio" name="c${i}" value="${j}"> <span>${escapeHtml(c)}</span></label>`
                    )
                    .join("");
                  return `<div class="q" data-i="${i}"><p><strong>Câu ${i + 1}.</strong> ${escapeHtml(q.prompt)}</p><div class="choices">${choices}</div><div class="feedback" hidden></div></div>`;
                })
                .join("")}
              <button class="btn" type="submit">Xem đúng chưa</button>
            </form>`
          : ""
      }
      ${
        ch.groups && ch.groups.length
          ? ch.groups
              .map((g) => {
                const part = items.filter((l) => l.num >= g.from && l.num <= g.to);
                if (!part.length) return "";
                return `<h3 class="ch-group">${escapeHtml(g.title)}</h3>
                ${g.tip ? `<p class="quiz-lead">${escapeHtml(g.tip)}</p>` : ""}
                <div class="lesson-list">${part.map((l) => lessonLink(course, l, progress)).join("")}</div>`;
              })
              .join("")
          : rows
            ? `${exams ? paperFilterBlock(items) : ''}<div class="lesson-list"${exams ? ' id="paper-list"' : ''}>${rows}</div>`
            : `<p class="note">Chương này chưa có bài học.</p>`
      }
    </section>`;
}

function examSolutionGuide(solution) {
  const asList = items => `<ol>${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
  const sections = solution.trim().split(/^# /m).filter(Boolean).map(section => {
    const [heading, ...lines] = section.trim().split("\n");
    const questions = [], answers = [];
    const explanation = lines.map(line => {
      const text = line.trim();
      if (!text) return "";
      const diagram = /^@figure ([a-z0-9]+) (.+)$/.exec(text);
      if (diagram) return g9SolutionFigure(diagram[1], diagram[2]);
      if (text.startsWith("## ")) return `<h4>${escapeHtml(text.slice(3))}</h4>`;
      if (text.startsWith("> ")) return `<div class="idea"><p><strong>Bắt đầu từ đâu?</strong> ${escapeHtml(text.slice(2))}</p></div>`;
      if (text.startsWith("! ")) return `<div class="memory"><p>${escapeHtml(text.slice(2))}</p></div>`;
      if (text.startsWith("= ")) return `<p class="exam-calculation">${escapeHtml(text.slice(2))}</p>`;
      if (text.startsWith("? ")) { questions.push(text.slice(2)); return ""; }
      if (text.startsWith(": ")) { answers.push(text.slice(2)); return ""; }
      return `<p>${escapeHtml(text)}</p>`;
    }).join("\n");
    const practice = questions.length ? `<p>Che lời giải ở trên, thử từng câu trên giấy rồi kiểm tra.</p>
      ${asList(questions)}
      <details class="check"><summary>Đối chiếu 3 câu tự luyện</summary>${asList(answers)}</details>` : "";
    return `<section><h3>${escapeHtml(heading)}</h3>${explanation}${practice}</section>`;
  }).join("\n");
  return `<h2>Chữa đề từng bước</h2>
    <p>Đặt bài làm của em cạnh lời giải. Trước khi đọc các phép tính, hãy thử viết bước đầu trên giấy. Nếu kết quả khác, tìm dòng đầu tiên em làm khác và tự giải thích vì sao.</p>
    ${sections}`;
}

function paperJumpForm() {
  return `<form class="exam-jump" hidden>
    <label for="paper-target">Chọn câu trong đề</label>
    <div><select id="paper-target"></select><button type="submit" class="btn">Đi tới</button></div>
  </form>`;
}

// The hash belongs to the course router. Move focus within the existing
// walkthrough instead of navigating, rebuilding the page or opening answers.
function bindPaperJump(app) {
  const form = app.querySelector('.exam-jump');
  if (!form) return;
  // School papers nest tasks in .exam-solution. Hà Nội papers show the
  // questions directly, with separate hidden hints and answers.
  const headings = [...form.closest('.body').querySelectorAll('.exam-task > h4')];
  if (headings.length < 2) return;
  const select = form.querySelector('select');
  headings.forEach((heading, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = heading.textContent.trim();
    select.append(option);
  });
  form.hidden = false;

  function go(target, block = target) {
    // The sticky bar can wrap when using large text or a narrow viewport.
    const height = document.querySelector('.top')?.getBoundingClientRect().height || 0;
    block.style.scrollMarginTop = `${Math.ceil(height) + 14}px`;
    target.focus({ preventScroll: true });
    block.scrollIntoView({ block: 'start' });
  }
  // Keep a single return button, after the selected task's disclosures.
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'btn ghost exam-jump-back';
  back.textContent = '↑ Chọn câu khác';
  back.addEventListener('click', () => go(select, form));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const heading = headings[select.selectedIndex];
    if (!heading) return;
    heading.tabIndex = -1;
    heading.parentElement.append(back);
    go(heading);
  });
}

function examSolutionBlock(lesson) {
  const hasWalkthrough = Boolean(lesson.walkthrough || lesson.solution);
  if (!hasWalkthrough && !lesson.solutionPDF) return "";
  const content = lesson.walkthrough ? lesson.walkthrough() : lesson.solution ? examSolutionGuide(lesson.solution) : "";
  const heading = hasWalkthrough ? "Xem lời giải từng bước" : (lesson.solutionPDFHeading || "Xem hướng dẫn chấm");
  const jump = content.includes('class="exam-task') ? paperJumpForm() : '';
  return `<details class="check exam-solution"><summary>${escapeHtml(heading)}</summary>
    ${jump}${content}
    ${lesson.solutionPDFNote ? `<p class="note">${escapeHtml(lesson.solutionPDFNote)}</p>` : ""}
    ${lesson.solutionPDF ? paperLinks([{ href: lesson.solutionPDF, label: lesson.solutionPDFLabel || lesson.solutionPDFHeading || "Đối chiếu với đáp án trong PDF" }]) : ""}
  </details>`;
}

function paperProgressNote(done) {
  return done
    ? "Đã lưu trên máy này. Bỏ chọn để hoàn tác."
    : "Tự đánh dấu sau khi làm xong. Trang chỉ lưu tiến độ trên máy này, không chấm điểm.";
}

function paperProgress(course, lesson) {
  const done = lessonDone(lesson, progressFor(course.id));
  return `<div class="paper-progress">
    <label><input type="checkbox" id="paper-done" aria-describedby="paper-status"${done ? " checked" : ""}> Đã làm đề này</label>
    <p id="paper-status" role="status">${paperProgressNote(done)}</p>
  </div>`;
}

function lessonView(course, id) {
  const lesson = course.lessons.find((l) => l.id === id);
  if (!lesson) {
    return `<p>Không tìm thấy bài.</p><p><a href="#/g/${course.id}/lessons">Về danh sách</a></p>`;
  }
  const ch = course.chapters.find((c) => c.id === lesson.chapter);
  // Direct-only enrichment is not part of the course's next/previous path.
  const sequence = course.lessons.filter(l => l.chapter !== 0);
  const idx = sequence.indexOf(lesson);
  const prev = sequence[idx - 1];
  const next = idx < 0 ? undefined : sequence[idx + 1];
  const kid = course.id === "2" || course.level === "Tiểu học";
  const exercises = lesson.exercises
    .map((ex, i) => {
      const hint = ex.hint
        ? `<details class="hint"><summary>${kid ? "Cần gợi ý?" : "Gợi ý"}</summary>${ex.hint}</details>`
        : "";
      const qLabel = `Câu ${i + 1}`;
      if (ex.type === "mc") {
        const choices = ex.choices
          .map(
            (c, j) =>
              `<label><input type="radio" name="q${i}" value="${j}"> <span>${c}</span></label>`
          )
          .join("");
        return `<div class="q" data-i="${i}" data-type="mc">
          <p><strong>${qLabel}.</strong> ${ex.prompt}</p>
          <div class="choices">${choices}</div>
          ${hint}
          <div class="feedback" hidden></div>
          <div class="explain" hidden>${ex.explain}</div>
        </div>`;
      }
      return `<div class="q" data-i="${i}" data-type="${ex.type}">
        <p><strong>${qLabel}.</strong> ${ex.prompt}</p>
        <input type="text" name="q${i}" inputmode="${quizInputMode(ex)}" placeholder="${kid ? "Viết đáp án ở đây" : "Đáp án"}">
        ${hint}
        <div class="feedback" hidden></div>
        <div class="explain" hidden>${ex.explain}</div>
      </div>`;
    })
    .join("");
  return `
    <p class="back">${course.examChapterId && course.examChapterId === lesson.chapter
      ? `<a href="#/g/${course.id}/ch/${course.examChapterId}">← Danh sách đề thi</a>`
      : `<a href="#/g/${course.id}/lessons">${kid ? "← Các bài học" : "← Tất cả bài học"}</a>`}</p>
    <article class="article${kid ? " grade-2" : ""}">
      <span class="stamp">${escapeHtml(kid ? 'Toán lớp 2' : course.title)} · ${escapeHtml(!ch ? 'Mở rộng' : kid ? `Chủ đề ${ch.id}` : chapterStamp(ch))}</span>
      <h1>${escapeHtml(lesson.title)}</h1>
      <p class="lede">${escapeHtml(ch ? ch.title : "")}</p>
      ${paperView(lesson)}
      <div class="body">${lesson.body}${examSolutionBlock(lesson)}</div>
      ${chapterVideoBlock(ch)}
      ${videoBlock(lesson)}
      ${
        lesson.exercises.length
          ? `<section class="quiz">
        <h2>${kid ? "Làm bài nào!" : "Luyện tập"}</h2>
        ${kid ? `<p class="quiz-lead">Em làm từng câu. Không biết thì bấm “Cần gợi ý?”.</p>` : ""}
        <form id="quiz-form">${exercises}
          <button class="btn" type="submit">${kid ? "Xem đúng chưa" : "Kiểm tra"}</button>
          <p class="quiz-result" role="status"></p>
        </form>
      </section>`
          : paperProgress(course, lesson)
      }
      <p class="actions" style="margin-top:1.2rem">
        ${prev ? `<a class="btn ghost" href="#/g/${course.id}/lesson/${prev.id}">${kid ? "← Bài trước" : "Bài trước"}</a>` : ""}
        ${next ? `<a class="btn" href="#/g/${course.id}/lesson/${next.id}">${kid ? "Bài tiếp →" : "Bài tiếp"}</a>` : ""}
      </p>
    </article>
  `;
}

function quizAnswerKeys(ex) {
  return [ex.answer, ...(ex.accept || [])].filter(key => key != null);
}

// Compare decimal spellings exactly, without turning blanks into 0 or rounding a near miss.
function quizDecimal(value) {
  const s = String(value).trim().replace("−", "-").replace(",", ".");
  if (!/^[+-]?(?:(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)) return null;
  const [mantissa, exponent = "0"] = s.replace(/^[+-]/, "").replace(/\s/g, "").toLowerCase().split("e");
  const [whole, fraction = ""] = mantissa.split(".");
  const digits = (whole + fraction).replace(/^0+/, "");
  if (!digits) return "0";
  // 1.20 and 12e-1 both have coefficient 12 and power -1.
  const coefficient = digits.replace(/0+$/, "");
  const power = Number(exponent) - fraction.length + (digits.length - coefficient.length);
  return Number.isSafeInteger(power) ? `${s.startsWith("-") ? "-" : ""}${coefficient}e${power}` : null;
}

function hasScalarQuizAnswer(ex) {
  // Some legacy 'num' keys are words, fractions in a required form, or pairs like '8,5'.
  // Only a number or a dot-decimal key denotes a scalar; a comma in student input is fine.
  return ex.type === "num" && !String(ex.answer).includes(",") && quizDecimal(ex.answer) !== null;
}

function quizInputMode(ex) {
  // Some mobile decimal keyboards omit the minus key. Never require a key
  // the student cannot type (negative numbers, fractions, ordered pairs).
  const decimal = hasScalarQuizAnswer(ex) && quizAnswerKeys(ex).every(key => {
    const number = quizDecimal(key);
    return number !== null && !number.startsWith('-');
  });
  return decimal ? "decimal" : "text";
}

function foldQuizText(value) {
  // Remove Vietnamese accents, not mathematical marks such as the stroke in ≠.
  return String(value).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u0303\u0306\u0309\u031b\u0323]/g, "")
    .replace(/đ/g, "d").replace(/−/g, "-").replace(/\s+/g, " ").replace(/\s*([,;/])\s*/g, "$1");
}

// null = not attempted, false = attempted but incorrect.
function checkQuizAnswer(ex, value) {
  const input = String(value ?? "").trim();
  if (!input) return null;
  if (ex.type === "mc") return input === String(ex.correct);
  const keys = quizAnswerKeys(ex);
  if (hasScalarQuizAnswer(ex)) {
    const number = quizDecimal(input);
    if (number !== null && keys.some(key => quizDecimal(key) === number)) return true;
  }
  const text = foldQuizText(input);
  return keys.some(key => foldQuizText(key) === text);
}

function gradeQuiz(courseId, id) {
  const course = courseById(courseId);
  const lesson = course.lessons.find((l) => l.id === id);
  const form = document.getElementById("quiz-form");
  let score = 0, missing = 0;
  lesson.exercises.forEach((ex, i) => {
    const box = form.querySelector(`.q[data-i="${i}"]`);
    const fb = box.querySelector(".feedback");
    const explain = box.querySelector(".explain");
    const ok = checkQuizAnswer(ex, form.elements.namedItem(`q${i}`).value);
    fb.hidden = false;
    explain.hidden = ok === null;
    if (ok === null) {
      missing++;
      fb.className = "feedback";
      fb.textContent = ex.type === "mc" ? "Em chưa chọn đáp án." : "Em chưa nhập đáp án.";
      return;
    }
    fb.className = "feedback " + (ok ? "ok" : "bad");
    const kid = courseId === "2";
    fb.textContent = ok
      ? kid
        ? "Đúng rồi, giỏi lắm!"
        : "Đúng."
      : kid
        ? "Chưa đúng. Xem gợi ý rồi thử lại nhé."
        : "Chưa đúng.";
    if (ok) score += 1;
  });
  const total = lesson.exercises.length;
  const result = form.querySelector(".quiz-result");
  result.textContent = missing
    ? `Đã trả lời ${total - missing}/${total} câu. Còn ${missing} câu chưa làm; hãy làm tiếp rồi kiểm tra lại.`
    : `Đúng ${score}/${total} câu.`;
  if (!missing && !saveLessonProgress(courseId, id, { score, total })) {
    result.textContent += " Không lưu được tiến độ trên máy này.";
  }
}

function playGrade2Figures() {
  document.querySelectorAll(".figure-controls").forEach((el) => {
    const fig = el.closest(".figure");
    const id = fig && fig.getAttribute("data-animation");
    if (id && id.startsWith("g2-")) el.remove();
  });
  document.querySelectorAll('.figure[data-animation^="g2-"] svg').forEach((svg) => {
    const grouped = svg.querySelector(":scope > .g2s1");
    const parts = grouped
      ? [...svg.querySelectorAll(":scope > .g2s1, :scope > .g2s2, :scope > .g2s3, :scope > .g2s4")]
      : [...svg.children];
    const gap = parts.length > 6 ? 0.16 : 0.42;
    parts.forEach((el, i) => {
      if (el.classList && el.classList.contains("g2-hand")) return;
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = `g2in 0.5s ease ${i * gap}s both`;
    });
  });
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  const app = document.getElementById("app");
  const hash = location.hash.slice(1) || "/";

  if (hash === "/lessons") {
    location.replace("#/g/9/lessons");
    return;
  }
  const oldLesson = hash.match(/^\/lesson\/([^/]+)/);
  if (oldLesson) {
    location.replace(`#/g/9/lesson/${oldLesson[1]}`);
    return;
  }

  const lessonMatch = hash.match(/^\/g\/([^/]+)\/lesson\/([^/]+)/);
  const listMatch = hash.match(/^\/g\/([^/]+)\/lessons\/?$/);
  const chapterMatch = hash.match(/^\/g\/([^/]+)\/ch\/([^/]+)\/?$/);
  const courseMatch = hash.match(/^\/g\/([^/]+)\/?$/);

  let course = null;
  if (lessonMatch) {
    course = courseById(lessonMatch[1]);
    app.innerHTML = course
      ? lessonView(course, lessonMatch[2])
      : `<p>Không tìm thấy lớp.</p><p><a href="#/">Về trang chủ</a></p>`;
  } else if (listMatch) {
    course = courseById(listMatch[1]);
    app.innerHTML = course
      ? lessonsView(course)
      : `<p>Không tìm thấy lớp.</p><p><a href="#/">Về trang chủ</a></p>`;
  } else if (chapterMatch) {
    course = courseById(chapterMatch[1]);
    app.innerHTML = course
      ? chapterView(course, chapterMatch[2])
      : `<p>Không tìm thấy lớp.</p><p><a href="#/">Về trang chủ</a></p>`;
  } else if (courseMatch) {
    course = courseById(courseMatch[1]);
    app.innerHTML = course
      ? courseView(course)
      : `<p>Không tìm thấy lớp.</p><p><a href="#/">Về trang chủ</a></p>`;
  } else {
    app.innerHTML = homeView();
  }

  setChrome(course);
  if (chapterMatch && course) bindPaperFilter(app, course);
  if (lessonMatch) bindPaperJump(app);
  typeset(app);

  if (typeof AnimationManager !== "undefined" && AnimationManager.init) {
    AnimationManager.init();
  }
  playGrade2Figures();

  const youtube = app.querySelector(".youtube-lesson");
  if (youtube) {
    const buttons = youtube.querySelectorAll("[data-episode]");
    for (const button of buttons) {
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") === "true") return;
        const video = VTV7_TOAN2[button.dataset.episode];
        const oldFrame = youtube.querySelector("iframe");
        // Stop the old video without adding an iframe navigation to browser history.
        const frame = oldFrame.cloneNode(false);
        frame.title = `VTV7 · ${video.title}`;
        frame.src = youtubeEmbedUrl(video.id);
        oldFrame.replaceWith(frame);
        youtube.querySelector(".youtube-link").href = `https://www.youtube.com/watch?v=${video.id}`;
        for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
      });
    }
  }

  const player = app.querySelector(".chapter-video video");
  if (player) {
    for (const button of app.querySelectorAll(".chapter-video [data-start]")) {
      button.addEventListener("click", () => {
        player.currentTime = Number(button.dataset.start);
        player.play().catch(error => {
          if (error.name !== "AbortError") {
            app.querySelector(".video-info").firstChild.textContent = "Không phát được video. Hãy thử tải về. ";
          }
        });
      });
    }
  }

  const checkForm = document.getElementById("ch-check");
  if (checkForm && course && chapterMatch) {
    const ch = course.chapters.find((c) => String(c.id) === String(chapterMatch[2]));
    checkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!ch || !ch.checks) return;
      let ok = 0;
      ch.checks.forEach((q, i) => {
        const picked = checkForm.querySelector(`input[name="c${i}"]:checked`);
        const box = checkForm.querySelector(`.q[data-i="${i}"] .feedback`);
        const good = picked && Number(picked.value) === q.correct;
        if (good) ok += 1;
        box.hidden = false;
        box.className = good ? "feedback ok" : "feedback bad";
        box.textContent = !picked
          ? "Em chọn một đáp án đã."
          : good
            ? "Đúng rồi."
            : `Chưa đúng. Đáp án là ${q.choices[q.correct]}.`;
      });
      let sum = checkForm.querySelector(".ch-check-sum");
      if (!sum) {
        sum = document.createElement("p");
        sum.className = "ch-check-sum quiz-lead";
        checkForm.appendChild(sum);
      }
      sum.textContent = ok === ch.checks.length ? "Giỏi lắm. Em làm tiếp bài học." : `Đúng ${ok}/${ch.checks.length}. Xem lại cặp đủ 10 rồi thử lại.`;
    });
  }

  const paper = document.getElementById("paper-done");
  if (paper && lessonMatch) {
    const status = document.getElementById("paper-status");
    paper.addEventListener("change", () => {
      const saved = saveLessonProgress(lessonMatch[1], lessonMatch[2], paper.checked ? { done: true } : null);
      if (!saved) paper.checked = !paper.checked;
      status.textContent = saved ? paperProgressNote(paper.checked) : "Không lưu được tiến độ trên máy này. Hãy thử lại.";
    });
  }

  const quiz = document.getElementById("quiz-form");
  if (quiz && lessonMatch) {
    const courseId = lessonMatch[1];
    const id = lessonMatch[2];
    quiz.addEventListener("submit", (e) => {
      e.preventDefault();
      gradeQuiz(courseId, id);
    });
  }
}

window.addEventListener("hashchange", () => {
  render();
  // A review link deep in a long solution should lead to the lesson heading,
  // not to the same scroll offset halfway through its quiz.
  window.scrollTo(0, 0);
});
window.addEventListener("load", render);
