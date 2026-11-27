# 스터디 잉크

갤럭시 탭과 S펜으로 공부하려고 만든 개인용 필기 앱입니다.

- 필압 펜 4종(볼펜, 만년필, 연필, 붓), 형광펜, 지우개, 올가미, 텍스트
- A4 페이지, 종이 모양 10가지, 종이 색과 바탕색
- 긁어서 지우기, 펜을 멈추면 도형 보정, S펜 버튼 동작 바꾸기
- PDF·사진 불러와서 필기하기
- 페이지별 암기카드(앞뒷면 필기·타이핑), 외우기 모드
- AI: 손글씨를 텍스트로, 필기에 대해 질문하기, 카드 자동 만들기

## 구조

| 경로 | 내용 |
|---|---|
| `src/app.html` | 앱 본체 (HTML·CSS·JS 한 파일) |
| `web/` | 앱 아이콘, `manifest.webmanifest`, 오프라인용 `sw.js` |
| `scripts/build.mjs` | `src/app.html`을 완성된 웹 페이지로 묶어 `dist/`에 만듦 |
| `.github/workflows/pages.yml` | `main`에 올라오면 빌드해서 GitHub Pages에 배포 |

## 배포와 업데이트

`main` 브랜치에 커밋이 올라오면 GitHub Actions가 자동으로 빌드해서 GitHub Pages에 올립니다.
앱은 켤 때마다 최신 버전을 먼저 받아 오고, 인터넷이 없으면 마지막으로 받은 버전으로 열립니다.

처음 한 번만 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔 주세요.

## AI 기능

claude.ai 안(아티팩트)에서 열면 Claude 앱의 AI를 그대로 씁니다.
그 밖(웹 주소, 안드로이드 앱)에서는 홈 화면 **⋯ → AI 설정**에 Anthropic API 키를 넣어야 합니다.
키는 그 기기에만 저장되고 이 저장소에는 올라가지 않습니다.

## 로컬에서 확인

```bash
node scripts/build.mjs
```

```bash
python3 -m http.server 8000 --directory dist
```
