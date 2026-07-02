# 🎓 가천대학교 공지사항 크롤러 (Gachon Notice Crawler)

> 안티그래비티(Antigravity) AI 에이전트와 하네스 프레임워크를 활용하여 구축한 **가천대학교 전체공지 실시간 크롤링 및 모니터링 웹 서비스**입니다.

---

## ✨ 주요 기능
- **실시간 크롤링:** 가천대학교 공식 홈페이지의 전체공지 게시판 데이터를 파싱하여 최신 공지사항을 수집합니다.
- **웹 대시보드:** Next.js와 Tailwind CSS를 활용하여 가천대 공지사항을 깔끔하고 직관적인 UI로 제공합니다.
- **자동화 하네스 연동:** 구글 안티그래비티 환경 내에서 에이전트가 직접 데이터 소스를 제어하고 워크플로우를 관리할 수 있도록 설계되었습니다.

## 🛠️ 기술 스택
- **Frontend / Backend:** Next.js (React), TypeScript
- **Styling:** Tailwind CSS
- **AI Agent Env:** Google Antigravity & Agent Harness Framework
- **Package Manager:** npm

---

## 🚀 로컬 구동 방법

이 프로젝트를 로컬 컴퓨터에서 직접 실행하려면 아래 단계를 따르세요.

### 1. 저장소 복제 및 디렉터리 이동
$git clone [https://github.com/IIsabelllee/gachon_crawling.git$](https://github.com/IIsabelllee/gachon_crawling.git$) cd gachon_crawling

### 2. 패키지 설치
$ npm install

### 3. 개발 서버 실행
$ npm run dev

### 4. 브라우저 접속
서버가 켜지면 브라우저를 열고 아래 주소로 접속합니다:
http://localhost:3000

---

## 📂 폴더 구조 주요 안내
- src/: 웹사이트의 핵심 UI 컴포넌트 및 크롤링 API 로직 포함
- tailwind.config.ts / postcss.config.js: 디자인 및 스타일시트 설정
- .env.local: API 연동 및 환경 변수 관리 파일 (보안을 위해 로컬에서 직접 생성 필요)
