import assert from 'node:assert/strict';

export function checkCatalog(site, courses) {
  for (const c of courses) {
    for (const chapter of c.chapters) {
      const page = site.chapterView(c, chapter.id);
      assert.equal(page.includes('id="paper-query"'), chapter.id === c.examChapterId, `${c.id}/${chapter.id}`);
      if (chapter.id !== c.examChapterId) continue;
      assert(page.includes('role="status"') && page.includes('for="paper-query"'));
      assert.doesNotMatch(page,/Bài Đ\d/);
      assert.match(page,/Đề 1<\/span>/);
      assert(page.includes('aria-controls="paper-list"') && page.includes('id="paper-list"'));
      const papers=c.lessons.filter(l => l.chapter === chapter.id);
      assert.equal(page.match(/class="lesson-row"/g)?.length, papers.length);
      const years=new Set(papers.map(l=>site.paperYear(l.summary)));
      assert(!years.has(''),`${c.id}: missing year in catalog`);
      assert.equal(page.includes('id="paper-year"'),years.size>1);
      if(years.size>1) for(const year of years) assert(page.includes(`<option>${year}</option>`));
    }
  }
  const matches = (grade, query, year='') => {
    const c = site.courseById(grade);
    const terms = site.paperSearchText(query).split(' ').filter(Boolean);
    return Array.from(c.lessons.filter(l => l.chapter === c.examChapterId &&
      site.paperMatches(site.paperSearchIndex(l.title, l.summary), terms, year)), l => l.id);
  };
  for (const [grade, query, id] of [
    ['6', 'AI MO 602', 'g6-hk1-2025-2026-ai-mo-602'],
    ['7', 'HÀ NỘI  702  phuc dong', 'g7-hk1-2025-2026-phuc-dong-702'],
    ['8', 'lê-quý-đôn 802', 'g8-gk1-2026-2027-le-quy-don-802'],
    ['9', 'Chu Văn An tphcm', 'g9-hk1-2025-2026-chu-van-an-tp-hcm'],
    ['9', 'chu van an ha noi', 'g9-hk1-2025-2026-chu-van-an'],
    ['9', 'chu van an da nang', 'g9-hk1-2025-2026-chu-van-an-da-nang'],
    ['9', 'minh khai thanh khe', 'g9-hk1-2025-2026-nguyen-thi-minh-khai'],
    ['9', 'dong 902 phuc', 'g9-hk1-2025-2026-phuc-dong-902'],
    ['9', 'dong giang 000', 'g9-hk1-2025-2026-dong-giang-000'],
    ['9', 'thang loi I', 'g9-hk1-2024-2025-thang-loi-i'],
    ['9', 'II thang loi kon tum', 'g9-hk1-2024-2025-thang-loi-ii'],
    ['9', 'THẮNG LỢI đề ii', 'g9-hk1-2024-2025-thang-loi-ii'],
    ['9', 'thang loi ma III', 'g9-hk1-2024-2025-thang-loi-iii'],
    ['9', 'Đề VI thang loi', 'g9-hk1-2024-2025-thang-loi-vi'],
    ['9', 'T9 – 01', 'g9-hk1-2025-2026-tran-quang-khai-t9-01'],
    ['9', 't901', 'g9-hk1-2025-2026-tran-quang-khai-t9-01'],
    ['9', '2026-2027 Newton', 'g9-hk1-2026-2027-newton-pascal'],
    ['11', '0123', 'g11-hk1-2025-2026-phung-khac-khoan-0123'],
  ]) assert.deepEqual(matches(grade, query), [id], query);
  assert.deepEqual(matches('9','TP.HCM'), matches('9','Hồ Chí Minh'));
  assert.equal(matches('9','hoang hoa tham').length,1);
  assert.deepEqual(matches('9','thang loi 2024-2025'),['i','ii','iii','vi'].map(code=>`g9-hk1-2024-2025-thang-loi-${code}`));
  assert.deepEqual(matches('9','thang loi 2025-2026'),[]);
  assert.deepEqual(matches('9','thang loi de iv'),[]);
  assert.deepEqual(matches('9','thang loi ky i'),matches('9','thang loi'));
  assert.deepEqual(matches('9','thang loi', '2025–2026'),[]);
  assert.deepEqual(matches('9','thang loi II','2024–2025'),['g9-hk1-2024-2025-thang-loi-ii']);
  assert.deepEqual(matches('8','2026-2027'),matches('8',''));
  assert.deepEqual(matches('9','Newton', '2026–2027'),['g9-hk1-2026-2027-newton-pascal']);
  for (const query of ['phuc dong 01','tran quang khai 901','ngoc lam 1','dong giang 0','khong co truong nay']) {
    assert.deepEqual(matches('9',query),[],query);
  }
}
