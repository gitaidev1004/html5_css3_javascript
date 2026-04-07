# 제3장 HTML5 심화 — 소스코드 패키지

**HTML5 + CSS3 + JavaScript 입문 & 실무** 교재 3장의 전체 예제 코드입니다.  
교재 docx에 수록된 **24개 코드블록**을 실행 가능한 파일로 추출했습니다.

---

## 🚀 빠른 시작

```
Chapter3/index.html 을 브라우저로 열기
```
→ 전체 목차에서 각 예제로 바로 이동 가능

---

## 📁 폴더 구조

```
Chapter3/
├── index.html                            ← 전체 목차 (여기서 시작!)
├── README.md
│
├── ex01-semantic-structure/    3.1 시맨틱 태그
│   ├── index.html              블록01 — header·nav·main·article·aside·footer
│   └── section31_summary.html  블록06 — 3.1 종합 실전 예제
│
├── ex02-head-complete/         3.1 SEO·OG·파비콘·뷰포트
│   ├── ex02_favicon_head.html  블록02 — 파비콘·앱아이콘·webmanifest
│   ├── ex03_seo_head.html      블록03 — SEO 최적화 <head>
│   ├── ex04_opengraph_head.html블록04 — 오픈그래프·Twitter Card
│   └── ex05_meta_viewport.html 블록05 — viewport·theme-color·color-scheme
│
├── ex03-canvas-svg/            3.2 Canvas·SVG
│   ├── ex07_canvas.html        블록07 — Canvas 2D API 전체
│   └── ex09_svg_shapes.html    블록09 — SVG 기본 도형 모음
│
├── ex04-video-player/          3.2 Video API
│   └── ex08_video_player.html  블록08 — 커스텀 비디오 플레이어
│
├── ex05-svg-icons/             3.2 SVG 아이콘
│   └── ex10_svg_icon_system.html 블록10 — symbol+use 아이콘 시스템
│
├── ex06-form-login/            3.3 로그인 폼
│   ├── ex11_login_form.html    블록11 — 로그인 폼 구조
│   ├── ex12_login_complete.html블록12 — 로그인 + 스타일
│   └── ex13_login_full.html    블록13 — 로그인 완성본 (localStorage 인증)
│
├── ex07-form-signup/           3.3 회원가입·폼 심화
│   ├── ex14_input_types.html   블록14 — HTML5 입력 타입 전체
│   ├── ex15_validation_api.html블록15 — Constraint Validation API
│   ├── ex16_form_ux.html       블록16 — UX 개선 기법
│   ├── ex17_form_complete.html 블록17 — 폼 종합 완성
│   └── ex18_signup.html        블록18 — 회원가입 폼 완전 예제
│
├── ex08-form-post/             3.3 글쓰기 폼
│   └── ex19_write_form.html    블록19 — 글쓰기 폼 완전 예제
│
├── ex09-accessibility/         3.4 웹 접근성·ARIA
│   ├── ex20_aria.html          블록20 — ARIA 실전 활용
│   └── ex21_accessibility_design.html 블록21 — 접근성 고려 디자인 CSS
│
└── ex10-cross-browser/         3.4 크로스 브라우징·크로스 미디어
    ├── ex22_cross_browser.html 블록22 — 크로스 브라우징 CSS 기법
    ├── ex23_cross_media.css    블록23 — 크로스 미디어 CSS 종합
    └── ex24_comprehensive.html 블록24 — 3.4 종합 완성 예제
```

---

## 📖 예제 내용 요약

| 파일 | 교재 절 | 핵심 내용 |
|------|---------|-----------|
| ex01 시맨틱 구조 | 3.1 | header·nav·main·article·section·aside·footer 완전 구조 |
| ex02 파비콘 | 3.1 | favicon.ico·SVG·PNG·apple-touch-icon·site.webmanifest |
| ex03 SEO | 3.1 | title·meta description·canonical·robots·JSON-LD |
| ex04 오픈그래프 | 3.1 | og:title·og:image·og:description·Twitter Card 전체 |
| ex05 뷰포트 | 3.1 | viewport·theme-color·color-scheme·format-detection |
| ex06 종합 | 3.1 | 3.1절 시맨틱+SEO+OG+파비콘 통합 완성 |
| ex07 Canvas | 3.2 | 도형·텍스트·이미지·애니메이션·마우스 인터랙션 |
| ex08 Video | 3.2 | HTMLVideoElement API·재생·정지·볼륨·시크 바·전체화면 |
| ex09 SVG 도형 | 3.2 | rect·circle·ellipse·line·polygon·path·텍스트·클리핑 |
| ex10 SVG 아이콘 | 3.2 | symbol+use 재사용·스프라이트·currentColor 활용 |
| ex11~13 로그인 | 3.3 | 로그인 구조 → 스타일 → localStorage 인증 완성 |
| ex14 input 타입 | 3.3 | email·tel·date·range·color·file·search·number |
| ex15 검증 API | 3.3 | validity·setCustomValidity·pattern·reportValidity |
| ex16 폼 UX | 3.3 | 실시간 검증·비밀번호 강도·floating label·자동완성 |
| ex17 폼 완성 | 3.3 | 유효성+UX+접근성 통합 완성 폼 |
| ex18 회원가입 | 3.3 | 이름·이메일·비밀번호 확인·약관 동의 완전 예제 |
| ex19 글쓰기 | 3.3 | 제목·카테고리·태그·에디터·첨부파일 글쓰기 UI |
| ex20 ARIA | 3.4 | role·aria-label·aria-expanded·aria-live·탭·모달 패턴 |
| ex21 접근성 CSS | 3.4 | skip-link·포커스·색상 대비·스크린 리더 스타일 |
| ex22 크로스브라우징 | 3.4 | 벤더 프리픽스·@supports·feature detection |
| ex23 크로스미디어 | 3.4 | print·prefers-color-scheme·prefers-reduced-motion |
| ex24 종합 | 3.4 | 접근성+크로스브라우징+미디어 통합 완성본 |

---

HTML5 + CSS3 + JavaScript 입문 & 실무 — 제3장 소스코드
