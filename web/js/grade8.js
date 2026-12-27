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
