# Portfolio

이규재 포트폴리오. Vite + React 정적 한 페이지.

```bash
npm install
npm run dev   # http://localhost:5173
```

- 내용: `src/content.jsx` (한글 ko / 영어 en 두 벌, 프로젝트 배열)
- 언어: `?lang=ko` 또는 `?lang=en`, 없으면 브라우저 언어. `npm test`로 규칙 확인
- 우측 사진: `public/photo.jpg` 파일을 넣으면 나온다. 없으면 빈 칸 (세로형. 칸 크기가 화면에 따라 변하고 사진은 칸에 맞게 잘려 보임)
- 스타일: `src/index.css`. 항상 다크(먹색) 화면 하나
- 배포: `main`에 push하면 GitHub Actions가 GitHub Pages(https://leekuejea.github.io)에 올린다
