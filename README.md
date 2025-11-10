# Dashboard App - Flashcards

플래시카드 기능이 있는 대시보드 웹 애플리케이션입니다.

## 기능

- 플래시카드 생성 및 관리
- 탭 기반 네비게이션
- 반응형 웹 디자인

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 서버 실행
npm start
```

## 기술 스택

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **개발 도구**: Browser-sync, Jest, Puppeteer

## 프로젝트 구조

```
dashboard_app/
├── public/          # 정적 파일들
├── data/           # 데이터 파일들
├── e2e/            # E2E 테스트
├── app.js          # Express 앱 설정
├── server.js       # 서버 진입점
└── package.json    # 프로젝트 설정
```

## 테스트

```bash
# 전체 테스트 실행
npm test

# 특정 테스트 실행
npm run test:flashcardspage
npm run test:tab
npm run test:display
npm run test:toggle
```