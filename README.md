# 명언 웹앱 (React + Vite)

HTML, CSS, JavaScript로 만들었던 **명언 웹앱**을 **React**와 **Vite**로 다시 구성한 학습용 프로젝트입니다.  
과제 제출이나 GitHub 포트폴리오에 올려도 되도록 구조와 실행 방법을 정리해 두었습니다.

---

## 1. 프로젝트 소개

브라우저에서 **무작위 명언**을 보고, **직접 명언을 추가**할 수 있는 작은 웹 애플리케이션입니다.  
원본은 `reference` 폴더의 정적 HTML/CSS/JavaScript 버전이며, 이 저장소의 메인 코드는 그 기능을 **컴포넌트·상태·이벤트** 중심으로 옮긴 React 버전입니다.

- 데이터(명언 목록)와 테마 설정은 **localStorage**에 저장되어 새로고침 후에도 유지됩니다.
- UI와 동작은 원본과 같은 흐름을 목표로 했습니다.

---

## 2. 주요 기능

| 기능 | 설명 |
|------|------|
| 오늘의 명언 | 저장된 명언 중 하나를 무작위로 표시합니다. |
| 새 명언 보기 | 버튼으로 다른 명언을 다시 뽑습니다. |
| 명언 추가 | 명언·저자를 입력해 목록에 추가하고, 저장 후 폼이 비워집니다. |
| 다크 모드 | 라이트/다크 테마 전환. 선택 값은 브라우저에 저장됩니다. |
| 접근성 | 명언 영역에 `aria-live="polite"`를 두어 스크린 리더 사용자에게 변경을 알립니다. |

---

## 3. 사용 기술

- **React** — UI를 컴포넌트와 상태(`useState`, `useEffect`)로 구성
- **Vite** — 개발 서버, HMR(핫 모듈 교체), 프로덕션 빌드
- **JavaScript (JSX)** — 별도 TypeScript 없이 JSX로 작성
- **CSS** — 전역 스타일(`styles.css`), CSS 변수로 라이트/다크 테마
- **Web Storage API** — `localStorage`로 명언 목록·테마 유지
- **ESLint** — 코드 스타일·흔한 실수 검사 (`npm run lint`)

---

## 4. 프로젝트 구조

```
quote-react-project/
├── index.html          # 진입 HTML (루트에 #root)
├── package.json
├── vite.config.js      # Vite 설정 (템플릿 기본)
├── eslint.config.js
├── public/             # 정적 파일 (파비콘 등)
├── reference/          # 원본 HTML/CSS/JS (참고용, 빌드에 포함되지 않음)
└── src/
    ├── main.jsx        # React 앱 마운트
    ├── App.jsx         # 명언 앱 화면·로직
    ├── styles.css      # 명언 앱 레이아웃·테마 스타일
    └── index.css       # #root 등 최소 보조 스타일
```

실제 서비스에 배포할 때는 `npm run build` 결과물인 **`dist/`** 폴더를 정적 호스팅에 올리면 됩니다.

---

## 5. 실행 방법 (개발 서버)

1. **Node.js**가 설치되어 있어야 합니다. (LTS 버전 권장)
2. 프로젝트 폴더에서 의존성을 설치합니다.

   ```bash
   npm install
   ```

3. 개발 서버를 실행합니다.

   ```bash
   npm run dev
   ```

4. 터미널에 표시되는 주소(보통 `http://localhost:5173`)를 브라우저에서 엽니다.

코드를 저장하면 Vite가 자동으로 반영(HMR)해 주므로, 화면을 새로고침하지 않고도 대부분의 변경을 바로 확인할 수 있습니다.

---

## 6. build 방법

프로덕션용 정적 파일을 만들려면 다음을 실행합니다.

```bash
npm run build
```

- 결과물은 **`dist/`** 디렉터리에 생성됩니다.
- 로컬에서 빌드 결과만 미리 보려면:

  ```bash
  npm run preview
  ```

GitHub Pages, Netlify, Vercel 등에 **`dist`** 내용을 배포하거나, 각 플랫폼의 “Vite/React 빌드” 가이드에 맞게 연결하면 됩니다.


