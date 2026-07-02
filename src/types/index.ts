export interface Notice {
  id: string;      // 상세 조회를 위한 고유 번호 (예: '121812')
  num: string;     // 목록상의 순번 (예: '16588' 또는 '공지')
  title: string;   // 공지사항 제목
  author: string;  // 작성 부서 (예: '학사지원팀')
  date: string;    // 작성일 (예: '2026.07.02')
  views: number;   // 조회수
  files: number;   // 첨부파일 개수
  link: string;    // 실제 공지사항 상세조회 URL
}
