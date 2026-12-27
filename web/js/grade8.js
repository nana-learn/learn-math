// Grade 8 authoring helpers. Keep lesson numbers independent of curriculum
// order: bookmarks and progress use g8-bN, not the position in the chapter.
const G8 = {
  mc(prompt,choices,correct,hint,explain) {
    return {type:'mc',prompt,choices,correct,hint,explain};
  },
  num(prompt,answer,hint,explain) {
    return {type:'num',prompt,answer,hint,explain};
  },
  chapter(ch) {
    return (n,title,summary,concept,question,hint,steps,check,extra,exercises) => {
      const lesson=studyLesson(8,exercises,g8Figure,n,ch,title,summary,concept,question,hint,steps,check);
      lesson.extra=extra;
      return lesson;
    };
  },
};

// Called by lessons.js once all four subject modules are available. The
// midterm catalogue attaches its own chapter after the course is registered.
function grade8Course() {
  const titles = [
    'Đa thức', 'Hằng đẳng thức đáng nhớ và ứng dụng', 'Tứ giác', 'Định lí Thalès',
    'Dữ liệu và biểu đồ', 'Phân thức đại số', 'Phương trình bậc nhất và hàm số bậc nhất',
    'Mở đầu về tính xác suất của biến cố', 'Tam giác đồng dạng', 'Một số hình khối trong thực tiễn',
  ];
  const lessons = [...G8_ALGEBRA, ...G8_GEOMETRY, ...G8_DATA, ...G8_FUNCTIONS, ...grade8Checks];
  return {
    id:'8', grade:8, title:'Toán 8', level:'THCS',
    subtitle:'Tập 1 & Tập 2 · Kết nối tri thức với cuộc sống',
    blurb:'10 chương · 42 bài học và 10 bài kiểm tra chương. Thử dựng tứ giác bằng hai đường chéo ở Bài 40–42.',
    chapters:titles.map((title,i)=>({id:i+1,title})),
    lessons:lessons.sort((a,b)=>a.chapter-b.chapter || a.num-b.num),
  };
}
