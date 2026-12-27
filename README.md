# Học Toán

Public static site for learning **Vietnamese math** (GDPT 2018, Kết nối tri thức). Students can choose **Toán 2**, **Toán 6–12**, or **Thi vào 10** (the Hanoi grade-10 entrance exam). Grades 6–12 also have school exam catalogs.

**Live:** https://nana-learn.github.io/learn-math/

## Publishing

The site is a hash-routed SPA in `web/` (no server, no build step). Push to `main` and GitHub Pages deploys `web/` automatically via `.github/workflows/pages.yml`.

Before pushing, run `node scripts/check-site.mjs` (no install needed). It renders the home, course, chapter and lesson views, checks their internal route links, verifies that the linked local exam scans and PDFs exist, and checks that the grader accepts each quiz answer key and its declared alternatives. The Pages workflow runs the same check before uploading `web/`.

One-time setup (already done): repo **Settings → Pages → Source: GitHub Actions**.

Hash routes (`#/…`) are used deliberately so Pages needs no server-side rewrites. Progress is stored in the browser (`localStorage`), per grade; there is no login. Only lessons listed in a chapter count toward course totals. Removed lessons and direct-link practice (chapter 0) do not affect those totals.

- **Quizzes** save a score only after all questions have been attempted. Checking a partial attempt neither reveals skipped answers nor overwrites a completed score.
- **Papers without a quiz** have a reversible **Đã làm đề này** checkbox. Opening the paper or its solution does not mark it done. The checkbox saves completion, not a score, separately for each paper or exam code.

On **Đề thi** pages, search for a school, location, year or exam code, with or without Vietnamese accents. Try `phuc dong 902`, `chu van an tphcm`, or `thang loi de II`. Printed Roman numerals are exact edition identifiers, not prefixes. **Năm học** appears for catalogs spanning multiple academic years; select it to distinguish 2024–2025 from 2025–2026. **Chỉ đề chưa làm** excludes marked papers. Search and filter choices survive navigation within a grade, but not a reload; they never change a score or write search terms to storage. **Xóa bộ lọc** restores the full list.

Routes: `#/` grades · `#/g/thi10` Hanoi grade-10 exam · `#/g/{grade}` course · `#/g/{grade}/ch/{n}` chapter lessons · `#/g/{grade}/lessons` · `#/g/{grade}/lesson/{id}`.

## Finding a question in a walkthrough

Open **Xem lời giải từng bước** below the original pages (for the Hà Nội entrance exams go to **Tự chữa đề**), choose a question in **Chọn câu trong đề**, then press **Đi tới**. The heading receives focus; hints and answers stay closed until requested. **↑ Chọn câu khác** returns to the picker. This does not navigate away, mark a paper complete, or reset other open sections. Structured walkthroughs use the direct `h4` inside each `.exam-task` for these labels. Keep those headings unique and free of answers.

## Lesson and exam sources

- **Toán 6:** [GDPT 2018 Grade 6 objectives](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-6.pdf) · [Ái Mộ semester I papers and marking notes](exam-docs/grade-6/semester-1/). The 43 original lesson IDs and eight review IDs retain their quiz sizes. Lessons 44–58 fill gaps including integer operations, geometry and experimental probability. `grade6-practice.js` contains the original lessons’ quizzes and extra paper practice; `grade6-reviews.js` adds the new questions and chapter reviews. Try the [protractor](https://nana-learn.github.io/learn-math/#/g/6/lesson/g6-b57) and [coin experiment](https://nana-learn.github.io/learn-math/#/g/6/lesson/g6-b58). Experiments do not change saved scores.
- **Toán 7:** compare each activity with the [GDPT 2018 Grade 7 learning objectives](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-7.pdf) and the lesson topic, not just its number. `g7Try` in `web/js/grade7.js` gives students a separate first-step hint, worked solution and check. `grade7-reviews.js` preserves the old eight-question quiz IDs independently of chapter numbering. The optional transformations quiz `g7-ch2-quiz` stays accessible by direct URL but is excluded from next/previous navigation and course completion. `grade7-hints.js` links 165 question groups across all 20 semester I papers with a lesson and a first-step hint. Answers, diagrams and marking notes stay hidden until requested.
- **Toán 8:** [GDPT 2018 Grade 8 objectives](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf) · [midterm sources and marking notes](exam-docs/grade-8/semester-1/midterm/). `grade8Course()` in `web/js/grade8.js` assembles 42 worked lessons, 10 self-checks and 291 graded questions. Site lessons 40–42 follow lesson 11 in Chapter III. The previous 39 lessons and nine tests retain their IDs and score totals. `chapter-checks.js` also contains the two Grade 7 chapter tests. `grade8-exam-papers.js` attaches 27 papers with 186 two-way study links. Open **Ôn theo câu trong đề** beneath the scans without revealing the solution. When a school reorders its questions, use a code-to-label map, e.g. `{801:'I.4',802:'I.16'}` for the same division problem in the Lê Quý Đôn papers.
  - **Walkthroughs:** Tây Hồ has 14 individually scored parts. The other 26 papers use `grade8-hints.js` for 204 independent hint/answer groups. Keep each original group in one non-nested `<section>` with its printed question label first in `<h3>`, and the final practice section last. A mismatched hint or changed label fails the site check.
  - **Chapters I–II:** [signed multiplication table](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b4) and [area model](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b6). Write full expansions on paper; quizzes check values, coefficients or choices rather than a single spelling of a polynomial.
  - **III–IV:** [diagonals with a fixed midpoint](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b42), [Thalès](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b12) and [its converse](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b15). Lesson 13 extends the argument to a trapezoid.
  - **V–VIII:** [misleading chart scales](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b20), [excluded inputs](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b22), [line intersections](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b29) and [1,000 draws with replacement](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b32). Resetting an experiment does not touch quiz scores.
  - **IX–X:** [scale length versus area](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b37) and [compare the two heights of a pyramid](https://nana-learn.github.io/learn-math/#/g/8/lesson/g8-b39).
- **Toán 9:** [nationwide archive and publication notes](exam-docs/grade-9/semester-1/toanmath-nationwide/). The 32 numbered lessons use `grade9-figures.js` for complete, replayable three-step diagrams. Keep one animation per lesson, distinct from its permanent route ID. `scripts/check-grade9-lessons.mjs` verifies the figure boundaries, layers, data and quiz totals. See [linear systems](https://nana-learn.github.io/learn-math/#/g/9/lesson/c1-b2), [intersecting circles](https://nana-learn.github.io/learn-math/#/g/9/lesson/c5-b17) and [grouped frequencies](https://nana-learn.github.io/learn-math/#/g/9/lesson/c7-b24).
  - **Chapter I:** [whole-fruit purchases](https://nana-learn.github.io/learn-math/#/g/9/lesson/c1-b1), [changing the second equation](https://nana-learn.github.io/learn-math/#/g/9/lesson/c1-b2) and [two departure times](https://nana-learn.github.io/learn-math/#/g/9/lesson/c1-b3). The models distinguish real from feasible solutions and parallel from coincident lines. Compare [Grade 9 objectives, p. 58](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-9.pdf#page=2) and the [Thầy Trò study notes for Bài 3](https://www.thaytro.vn/sgk/toan-9/bai-3-giai-bai-toan-bang-cach-lap-he-phuong-trinh). `grade9-motion.js` also powers a separate journey in the [Lý Thường Kiệt final, II.2b](https://nana-learn.github.io/learn-math/#/g/9/lesson/g9-hk1-2025-2026-ly-thuong-kiet).
  - **Chapter II:** try the [excluded solution](https://nana-learn.github.io/learn-math/#/g/9/lesson/c2-b4), [zero and negative factors](https://nana-learn.github.io/learn-math/#/g/9/lesson/c2-b5) and [open and closed endpoints](https://nana-learn.github.io/learn-math/#/g/9/lesson/c2-b6). The number-line models in `grade9-inequalities.js` use the same values as the text readouts. See [Grade 9 objectives, pp. 58–59](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-9.pdf#page=2).
  - **Chapter IX:** [move the vertex of an inscribed angle](https://nana-learn.github.io/learn-math/#/g/9/lesson/c9-b27), compare the [triangle](https://nana-learn.github.io/learn-math/#/g/9/lesson/c9-b28) and [rectangle](https://nana-learn.github.io/learn-math/#/g/9/lesson/c9-b29) radii and [rotate regular polygons](https://nana-learn.github.io/learn-math/#/g/9/lesson/c9-b30). Lesson 29 keeps intersecting chords and external secants as optional practice rather than testing them in place of circumcircles. See [Grade 9 objectives, pp. 61–62](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-9.pdf#page=5).
  - **Chapter X:** [unfold a cone](https://nana-learn.github.io/learn-math/#/g/9/lesson/c10-b31) and [move a cutting plane](https://nana-learn.github.io/learn-math/#/g/9/lesson/c10-b32). `grade9-solids.js` distinguishes the circle on the spherical surface from the disk in the solid, tangency and a disjoint plane. See [Grade 9 objectives, p. 59](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-9.pdf#page=3) and [Kết nối tri thức, Bài 32](https://sgkvn.com/lop-9-12/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-x-mot-so-hinh-khoi-trong-thuc-tien-2237/bai-32-hinh-cau-7633.html).
  - **Papers:** The [Hoàng Hoa Thám final](https://nana-learn.github.io/learn-math/#/g/9/lesson/g9-hk1-2025-2026-hoang-hoa-tham) uses the printed problem totals. The original PDF contains no marking scheme. The school's scans come first; hints, explanations and practice answers open independently.
- **Toán 10:** [GDPT 2018 Grade 10 objectives](https://navi.edu.vn/thu-vien/tai-lieu/chuong-trinh-moi-gdpt-2018-mon-toan-lop-10/) · [semester I papers and marking notes](exam-docs/grade-10/semester-1/). This course is separate from the entrance exam. `web/js/grade10.js` is the single source for the course, with `grade10-practice.js` and `grade10-figures.js` keyed by stable lesson number. All three load before `lessons.js`; `grade10-exam-papers.js` adds the school papers after the course registry exists. The site numbers are not textbook page numbers. Keep IDs 1–30 stable when adding topics.
- **Toán 11:** [GDPT 2018 Grade 11 objectives](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-11.pdf) · [semester I papers and marking notes](exam-docs/grade-11/semester-1/). Lessons 1–23 and the nine existing reviews retain their IDs and quiz sizes. Lessons 24–40 add missing topics. Transformations and spatial vectors are marked as enrichment. `grade11-figures.js` supplies three replayable stages per lesson.
- **Toán 12:** [GDPT 2018 Grade 12 objectives](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-12.pdf) · [semester I papers and marking notes](exam-docs/grade-12/semester-1/). The 23 earlier lesson IDs and 11 review IDs keep their original quiz sizes. Lessons 24–40 extend the course, including grouped statistics, conditional probability and Bayes. Complex numbers are optional enrichment. Try the sliders in [lesson 6](https://nana-learn.github.io/learn-math/#/g/12/lesson/g12-b6) (count intersections) and [lesson 40](https://nana-learn.github.io/learn-math/#/g/12/lesson/g12-b40) (change the supplier mix). `scripts/check-grade12.mjs` verifies every slider position offline.
- **Thi vào 10:** the [Hà Nội archive](exam-docs/README.md) links the 2024–2026 papers and official marking guides. `web/js/exam-papers.js` supplies original explanations, topic links and ungraded extra practice. Keep the point allocations in `scripts/check-site.mjs` tied to the published guides. The two Mỹ Đình 2 mock exams have reference solutions, not official keys.

`web/js/secondary-study.js` renders worked examples and school papers for Grade 6 and Grades 10–12. Each question specifies its review lesson; the same mapping generates practice links back to the papers. Keep exam codes as strings (including `0123`) and use physical PDF pages for both the answer table and the written marking guide. The offline checks in `scripts/check-grade6.mjs` and `scripts/check-school-final.mjs` compare these papers with independently transcribed keys.

## Adding a grade

Put chapters and lessons on the matching object in `COURSES` inside `web/js/lessons.js` (see the Toán 9 entry; `web/js/grade7.js` is another example — it attaches lessons to the stub at the bottom of the file). Cards on the home page light up once `lessons.length > 0`.

For quizzes, use `type: "num"` with a numeric `answer` (e.g. `0.5` accepts `0,5`), `type: "text"` for words, ordered pairs or a required fraction form, and `type: "mc"` with a zero-based `correct` choice index. Each item in `accept` is an alternative **complete** answer, not one part of a multi-part answer.

## Math rendering

Equations use a [local copy of KaTeX and its fonts](web/vendor/katex-0.16.21/README.md). Lessons served from GitHub Pages or a local static server do not need a separate connection to a math CDN. The pre-deployment check verifies the font files and parses the marked formulas on each route, including hidden answers. Use `\(…\)` for inline math and `\[…\]` for display math in the resulting HTML; `$…$` and `$$…$$` do not render here. This also applies to quiz prompts, choices, hints and explanations. Write backslashes once in a JavaScript `String.raw` template or double them in an ordinary string, not both. For example, ``prompt: String.raw`Rút gọn \(\frac{6}{9}\).` `` displays a fraction, while `answer: "2/3"` stays plain text for grading. The checker flags control characters from broken JS escapes and common signs of TeX left outside the supported delimiters.

## Videos

**Grade 2**

[TOÁN 2 by VTV7](https://www.youtube.com/playlist?list=PLmQ5jM-TsmbwfK51UU6feMq2BGSs0-eHH) is embedded from YouTube, not hosted locally. `web/js/videos.js` maps site lesson IDs to VTV7 episodes **by topic**, not by lesson number. The first match is the default; buttons switch topics and review lessons reuse relevant episodes. The playlist has no dedicated video for lesson 56 (Vietnamese currency).

Original animations for Grades 7 and 9 include Vietnamese synthetic narration and captions.

**Grade 7**

- Chapter I: [Rational numbers](web/media/toan7-ch1/lesson.mp4) · [captions](web/media/toan7-ch1/vi.vtt)
- Chapter II: [Repeating decimals, square roots and real numbers](web/media/toan7-ch2/lesson.mp4) · [captions](web/media/toan7-ch2/vi.vtt)
- Chapter III: [Angles and parallel lines](web/media/toan7-ch3/lesson.mp4) · [captions](web/media/toan7-ch3/vi.vtt)
- Chapter IV: [Triangle congruence and perpendicular bisectors](web/media/toan7-ch4/lesson.mp4) · [captions](web/media/toan7-ch4/vi.vtt)
- Chapter V: [Collecting data, pie charts and line graphs](web/media/toan7-ch5/lesson.mp4) · [captions](web/media/toan7-ch5/vi.vtt)
- Chapter VI: [Proportions and direct and inverse variation](web/media/toan7-ch6/lesson.mp4) · [captions](web/media/toan7-ch6/vi.vtt)
- Chapter VII: [Algebraic expressions and polynomials in one variable](web/media/toan7-ch7/lesson.mp4) · [captions](web/media/toan7-ch7/vi.vtt)
- Chapter VIII: [Events and probability](web/media/toan7-ch8/lesson.mp4) · [captions](web/media/toan7-ch8/vi.vtt)
- Chapter IX: [Triangle inequalities, distances and the four triangle centers](web/media/toan7-ch9/lesson.mp4) · [captions](web/media/toan7-ch9/vi.vtt)
- Chapter X: [Surface area and volume of boxes, cubes and right prisms](web/media/toan7-ch10/lesson.mp4) · [captions](web/media/toan7-ch10/vi.vtt)

**Grade 9**

- Chapter I: [Linear systems](web/media/toan9-ch1/lesson.mp4) · [captions](web/media/toan9-ch1/vi.vtt)
- Chapter II: [Equations and inequalities on the number line](web/media/toan9-ch2/lesson.mp4) · [captions](web/media/toan9-ch2/vi.vtt)
- Chapter III: [Square roots and cube roots](web/media/toan9-ch3/lesson.mp4) · [captions](web/media/toan9-ch3/vi.vtt)
- Chapter IV: [Right-triangle trigonometry and measuring heights](web/media/toan9-ch4/lesson.mp4) · [captions](web/media/toan9-ch4/vi.vtt)
- Chapter V: [Circles, arcs, sectors and tangency](web/media/toan9-ch5/lesson.mp4) · [captions](web/media/toan9-ch5/vi.vtt)
- Chapter VI: [Parabolas, quadratic equations and Viète’s theorem](web/media/toan9-ch6/lesson.mp4) · [captions](web/media/toan9-ch6/vi.vtt)
- Chapter VII: [Frequency, relative frequency and grouped data](web/media/toan9-ch7/lesson.mp4) · [captions](web/media/toan9-ch7/vi.vtt)
- Chapter VIII: [Sample spaces and probability with coins and dice](web/media/toan9-ch8/lesson.mp4) · [captions](web/media/toan9-ch8/vi.vtt)
- Chapter IX: [Inscribed angles, triangle centers and regular polygons](web/media/toan9-ch9/lesson.mp4) · [captions](web/media/toan9-ch9/vi.vtt)
- Chapter X: [Cylinders, cones and spheres](web/media/toan9-ch10/lesson.mp4) · [captions](web/media/toan9-ch10/vi.vtt)

A `chapterVideo` entry in `web/js/grade7.js` or `web/js/lessons.js` shares the local player and chapter timestamps across the chapter and its lessons. Narration: [Supertone Supertonic 3](https://huggingface.co/Supertone/supertonic-3) ([OpenRAIL-M](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE)) via sherpa-onnx 2.0.4, language `vi`, speaker 3. The Vietnamese narration and captions are timed to the original animation.

To override a lesson with a single YouTube video, put its ID in `VIDEOS` in `web/js/videos.js` (e.g. `"c1-b1": "xxxxxxxxxxx"`). YouTube embeds require an internet connection.

## What is not in git

Textbook PDF and page images (`sgk/`, `images/`, `*.pdf` outside `exam-docs/` and `web/de/`) stay on the machine that built the lessons. They are gitignored — do not publish copyrighted SGK material.
