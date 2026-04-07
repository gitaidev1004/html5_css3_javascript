# 홍길동 포트폴리오

![포트폴리오 미리보기](images/og-cover.jpg)

## 🔗 Links
- **Live Demo**: https://honggildong.github.io/portfolio/
- **GitHub**: https://github.com/honggildong/portfolio

## 📌 프로젝트 소개
HTML5·CSS3·JavaScript만으로 제작한 반응형 개인 포트폴리오 사이트입니다.
프레임워크 없이 순수 웹 기술의 가능성을 보여주는 것이 목표였습니다.

## 🛠 기술 스택
| 분류 | 기술 |
|------|------|
| HTML | HTML5, 시맨틱 마크업, Web Accessibility |
| CSS  | CSS3, Flexbox, Grid, CSS Variables, 반응형 |
| JS   | Vanilla JS (ES2022), IntersectionObserver, localStorage |
| 도구 | Git, GitHub Pages, VS Code, Figma |

## ✨ 주요 기능
- 🌙 라이트/다크 모드 전환 (localStorage 유지)
- 📱 완전 반응형 레이아웃 (320px ~ 2560px)
- 🎯 CSS 커스텀 속성 기반 테마 시스템
- 🎨 IntersectionObserver 스크롤 등장 애니메이션
- ⌨️ 타이핑 애니메이션
- 🔍 프로젝트 카테고리 필터 탭
- ✅ 클라이언트 사이드 폼 유효성 검사
- ♿ WCAG AA 접근성 준수 (axe DevTools 검증)

## 🚀 Lighthouse 점수
| 항목 | 점수 |
|------|------|
| Performance  | 96 |
| Accessibility| 98 |
| Best Practices| 100 |
| SEO          | 100 |

## 💡 기술적 도전과 해결
**문제**: 프로젝트 카드 필터 전환 시 레이아웃 이동(CLS) 발생
**해결**: `grid-template-rows` 애니메이션 대신 `opacity + scale` 전환 사용으로 CLS 0.01 달성

**문제**: 다크 모드 전환 시 깜빡임(FOUC) 발생
**해결**: `<head>` 내 인라인 스크립트로 localStorage 테마를 HTML 파싱 전에 적용

## 📁 폴더 구조
```
portfolio/
├── index.html
├── css/            # 역할별 분리된 스타일시트
├── js/             # 기능별 분리된 스크립트
└── images/         # WebP 최적화 이미지
```

## 🔧 로컬 실행
```bash
git clone https://github.com/honggildong/portfolio.git
cd portfolio
# 서버 없이 index.html을 브라우저로 직접 열거나:
npx serve .    # 또는 VS Code Live Server 확장
```

## 📝 라이선스
MIT License — 학습 목적으로 자유롭게 참고하세요.

---
*Designed & Built by 홍길동*